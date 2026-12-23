// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Arbeitszeit eines Hiebs. Mit Zusatzmodul „erntezeit“ (HeProMo der WSL) aus dessen Zeitmodellen, ohne aus den
// Leistungszahlen der Wissensbasis (Bayern, Baden-Württemberg). Verfahren, für die es keine Zahl gibt, werden als Menge
// ohne Zeit ausgewiesen, nicht geschätzt. Die Erntekosten des Moduls (kosten.js) bleiben davon unberührt; kostenVergleich
// ist nur eine Auskunft.

import { artInfo, summen } from './sortierung.js';
import { waehleVerfahren, harvesterPreisanpassung } from './kosten.js';

const NADEL = 'nadel';

/** Stützstellen linear, an den Rändern konstant. */
function linear(punkte, x) {
  if (x <= punkte[0][0]) return punkte[0][1];
  for (let i = 1; i < punkte.length; i++) {
    const [x0, y0] = punkte[i - 1];
    const [x1, y1] = punkte[i];
    if (x <= x1) return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
  }
  return punkte[punkte.length - 1][1];
}

/** Stundensätze (€/h) für den Kostenvergleich mit den Zeiten des Zusatzmoduls (sa-erntezeit). */
export function erntezeitSaetze(zahlen) {
  const a = zahlen.eintrag('sa-erntezeit').wert;
  const zuschlag = 1 + zahlen.wert('ve-hf-unternehmerzuschlag') / 100;
  return {
    harvester: zahlen.wert('wm-hf-dienstleistungssatz-harvester-2023'),
    forwarder: zahlen.wert('hk-hf-systemkosten-tragschlepper-2011') * zuschlag * harvesterPreisanpassung(zahlen).faktor,
    waldarbeit: zahlen.wert('hk-lwf-gesamtlohnkosten-koerperschaftswald-bayern-2024'),
    schlepper: zahlen.wert('hk-cremer-stundensatz-forstspezialschlepper-2008') * zahlen.wert(a.schlepper_index),
  };
}

/** Arbeitsgänge eines Baums mit dem Zusatzmodul: [{ gang, stunden, maschinen, kosten }] je Fm. */
function mitZusatz(zahlen, mod, v, e, gelaende, menge, flaeche, a) {
  const { gruppe } = artInfo(zahlen, e.art);
  const laubanteil = gruppe === NADEL ? 0 : 1;
  const hangneigung = gelaende.hangneigung ?? 0;
  const entfernung = gelaende.rueckeentfernung ?? zahlen.eintrag('sa-erntekosten-zuschlaege').wert.bezugsentfernung_m;
  const saetze = erntezeitSaetze(zahlen);
  const rechne = (gang, o, s) => {
    const r = mod.erntezeit(gang, { hangneigung, laubanteil, ...o, saetze: s });
    return { gang, stunden: r.stunden_je_m3, maschinen: r.maschinenstunden_je_m3, kosten: r.kosten_je_m3 };
  };
  if (v === 'harvester') {
    return [
      rechne('harvester', { bhd_cm: Math.min(75, Math.max(12, e.bhd)), hangneigung: Math.min(60, hangneigung) }, { person: 0, harvester: saetze.harvester }),
      rechne('forwarder', { bhd_cm: e.bhd, entfernung_m: entfernung }, { person: 0, forwarder: saetze.forwarder }),
    ];
  }
  if (v === 'motormanuell') {
    return [
      rechne('motormanuell', { bhd_cm: Math.min(100, Math.max(15, e.bhd)), kieferanteil: e.art === 'kiefer' ? 1 : 0 }, { person: saetze.waldarbeit, motorsaege: 0 }),
      rechne('schlepper', { stueckmasse_m3: Math.max(0.05, e.stueckmasse), entfernung_m: entfernung }, { person: 0, schlepper: saetze.schlepper }),
    ];
  }
  if (v === 'seilkran') {
    const s = a.seillinie;
    const o = { menge_m3: menge, linienlaenge_m: s.laenge_m, stuetzen: s.stuetzen, aufstellungen: Math.max(1, Math.ceil(flaeche / s.flaeche_ha)) };
    return [rechne('kombiseilgeraet', o, null)];
  }
  return null;
}

/** Arbeitsgänge eines Baums aus den Leistungszahlen der Wissensbasis. */
function ausTafel(zahlen, v, e, a) {
  if (v === 'harvester') {
    const tafel = (m) => ['0-13', '0-31', '0-47', '0-77', '1-2'].map((k) => [Number(k.replace('-', '.')), zahlen.wert(`ve-hf-leistung-${m}-sv-${k}`)]);
    const gang = (m) => {
      const h = 1 / linear(tafel(m), e.stueckmasse);
      return { gang: m, stunden: h * a.lohnstunden_je_mas[m], maschinen: { [m]: h }, kosten: null };
    };
    return [gang('harvester'), gang('forwarder')];
  }
  if (v === 'motormanuell') {
    const h = 1 / linear([15, 20, 25, 30, 35].map((d) => [d, zahlen.wert(`ve-mm-leistung-schlepper-bhd-${d}`)]), e.bhd);
    return [
      { gang: 'motormanuell', stunden: 1 / zahlen.wert('ve-mm-leistung-aufarbeitung-hgt'), maschinen: {}, kosten: null },
      { gang: 'schlepper', stunden: h, maschinen: { schlepper: h }, kosten: null },
    ];
  }
  if (v === 'gebirgsharvester') return [{ gang: 'gebirgsharvester', stunden: 1 / zahlen.wert('ve-fva-produktivitaet-gebirgsharvester'), maschinen: {}, kosten: null }];
  return null;
}

/**
 * Arbeitszeit für sortierte Bäume (Ergebnisse von sortiereBaum).
 * @param {object[]} sortiert
 * @param {{ zahlen, verfahren?: string|null, gelaende?: object, flaeche?: number }} o
 * @returns {{ quelle: string, stunden: number, jeFm: number|null, menge: number, mengeOhneZeit: number, maschinenstunden: object,
 *   jeVerfahren: object, kostenVergleich: number|null, hinweise: string[] }}
 *   stunden: Arbeitsstunden aller Personen; jeFm bezogen auf die Menge mit Zeitangabe; kostenVergleich: Stunden × Sätze in €
 */
export function erntezeitHieb(sortiert, { zahlen, verfahren = null, gelaende = {}, flaeche = 1 }) {
  const mod = zahlen.zusatzmodul('erntezeit');
  const a = zahlen.eintrag('sa-erntezeit').wert;
  const liste = sortiert.map((e) => ({ e, v: verfahren || waehleVerfahren(zahlen, e.art, gelaende), vk: summen(e).verkauf }));
  const mengen = {};
  for (const { v, vk } of liste) mengen[v] = (mengen[v] || 0) + vk;
  const out = { quelle: mod ? mod.FASSUNG : 'wissensbasis', stunden: 0, jeFm: null, menge: 0, mengeOhneZeit: 0, maschinenstunden: {}, jeVerfahren: {}, kostenVergleich: 0, hinweise: [] };
  for (const { e, v, vk } of liste) {
    if (!(vk > 0)) continue;
    const gaenge = (mod && mitZusatz(zahlen, mod, v, e, gelaende, mengen[v], flaeche, a)) || ausTafel(zahlen, v, e, a);
    const j = (out.jeVerfahren[v] ??= { menge: 0, stunden: 0, zeit: gaenge != null });
    j.menge += vk;
    if (!gaenge) {
      out.mengeOhneZeit += vk;
      out.kostenVergleich = null;
      continue;
    }
    out.menge += vk;
    for (const g of gaenge) {
      out.stunden += vk * g.stunden;
      j.stunden += vk * g.stunden;
      for (const [m, h] of Object.entries(g.maschinen)) out.maschinenstunden[m] = (out.maschinenstunden[m] || 0) + vk * h;
      out.kostenVergleich = out.kostenVergleich == null || g.kosten == null ? null : out.kostenVergleich + vk * g.kosten;
    }
  }
  if (out.menge > 0) out.jeFm = out.stunden / out.menge;
  else out.kostenVergleich = null;
  if (mod) out.hinweise.push('Richtwerte aus deutschen und Schweizer Betrieben, nicht aus Thüringen; dein Hieb kann deutlich davon abweichen.');
  for (const [v, j] of Object.entries(out.jeVerfahren)) if (!j.zeit) out.hinweise.push(`Für das Verfahren ${v} liegt keine Zeitangabe vor.`);
  return out;
}
