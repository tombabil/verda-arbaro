// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Kulturen (Pflanzung, Saat) und Ausfälle in der Verjüngungsschicht.
// Gepflanzte und gesäte Pflanzen gehen in die Schicht des Kerns (wirkliche Pflanzen je ha). Zusätzlich führt der
// Bestand je Kultur die Zahl ihrer verbliebenen Pflanzen (bestand.kulturen), damit in den ersten Jahren die
// belegten Anwuchsraten statt der Lichtsterblichkeit gelten (sa-kultur-anwuchs, sa-saat-erfolg). Der Anteil der
// Kultur an der Schicht ihrer Art mischt das Überleben (sa-kultur-anteil).
// Zahlen: Parametersatz (pflanzung_ausfallrate_jahr1_2_th, pflanzung_ausfallrate_jahr3_4_th,
// saat_buche_keimfaehige_eckern, saat_buche_pflanzen_nach_7_jahren), Spielannahmen in annahmen.json.

import { ARTEN } from './arten.js';
import { HOEHENKLASSEN } from './verjuengung.js';
import { wert, spanne, annahme } from './zahlen.js';

/** Anteil der befahrenen Fläche (Rückegassen) des Bestands; 0 ohne Feinerschließung. */
export function gassenanteil(bestand) {
  const e = bestand.erschliessung;
  return e && e.anteil > 0 ? e.anteil : 0;
}

function kulturenListe(bestand) {
  if (!Array.isArray(bestand.kulturen)) bestand.kulturen = [];
  return bestand.kulturen;
}

function fuegeEin(bestand, art, klasse, n) {
  const kl = bestand.verjuengung[art]?.[klasse];
  if (!kl) throw new Error(`Kern: keine Verjüngungsklasse ${klasse} für ${art}`);
  const neu = kl.n + n;
  kl.alter = neu > 0 ? (kl.n * kl.alter) / neu : 0; // neue Pflanzen zählen mit Alter 0 (wie bisher im Betriebsmodul)
  kl.n = neu;
}

/**
 * Pflanzung: bringt Pflanzen in die Verjüngungsschicht und legt eine Kultur an.
 * @param {object} bestand
 * @param {object} o { art, stueck (absolut) | stueckJeHa (je ha Bestandesfläche), hoehenklasse (Index, Pflicht),
 *   jahr (Kalenderjahr der Pflanzung = erste Vegetationsperiode; Standard bestand.jahr + 1) }
 *   Mit Feinerschließung wird stueckJeHa um den Gassenanteil gekürzt (DO Waldbau, Anlage 8; sa-erschliessung-flaeche);
 *   eine absolute Stückzahl gilt als schon gekürzt.
 * @returns {{ art, nJeHa, jahr, typ: 'pflanzung' }} die angelegte Kultur
 */
export function pflanze(bestand, o) {
  const { art } = o;
  if (!ARTEN.includes(art)) throw new Error(`pflanze: unbekannte Art ${art}`);
  if (!Number.isInteger(o.hoehenklasse) || !HOEHENKLASSEN[o.hoehenklasse]) throw new Error('pflanze: hoehenklasse (Index der Verjüngungsklasse) fehlt');
  let nJeHa;
  if (o.stueck != null) nJeHa = o.stueck / bestand.flaeche;
  else if (o.stueckJeHa != null) nJeHa = o.stueckJeHa * (1 - gassenanteil(bestand));
  else throw new Error('pflanze: stueck oder stueckJeHa fehlt');
  if (!(nJeHa >= 0)) throw new Error('pflanze: Stückzahl muss ≥ 0 sein');
  fuegeEin(bestand, art, o.hoehenklasse, nJeHa);
  const k = { typ: 'pflanzung', art, nJeHa, jahr: o.jahr ?? bestand.jahr + 1 };
  // Verjüngung am Ort: Die Pflanzen kommen auf die offenen Flecken (sa-raster-abgleich), also gilt dort ihr Licht
  if (bestand.verjuengungsraster?.flecken.length) k.oeffnung = true;
  if (nJeHa > 0) kulturenListe(bestand).push(k);
  return k;
}

/**
 * Saat (nur Arten aus sa-saat-arten): keimfähige Samen × Saaterfolg in die unterste Höhenklasse (sa-saat-erfolg).
 * @param {object} bestand
 * @param {object} o { art, samenJeHa (keimfähige Samen je ha Bestandesfläche; Standard wie im Versuch),
 *   zufall (freiwillig; ohne Zufall die Mitte der Spanne), jahr (erste Vegetationsperiode; Standard bestand.jahr + 1) }
 * @returns {{ art, nJeHa, jahr, typ: 'saat', saaterfolg }}
 */
export function saeen(bestand, o) {
  const { art } = o;
  const erlaubt = annahme('sa-saat-arten');
  if (!erlaubt.includes(art)) throw new Error(`saeen: Saat ist nur für ${erlaubt.join(', ')} belegt (sa-saat-arten)`);
  const eckern = wert('saat_buche_keimfaehige_eckern');
  const [lo, hi] = spanne('saat_buche_pflanzen_nach_7_jahren');
  const u = typeof o.zufall === 'function' ? o.zufall() : 0.5;
  const erfolg = (lo + (hi - lo) * u) / eckern;
  const samen = o.samenJeHa ?? eckern;
  const nJeHa = samen * erfolg * (1 - gassenanteil(bestand));
  fuegeEin(bestand, art, 0, nJeHa);
  const k = { typ: 'saat', art, nJeHa, jahr: o.jahr ?? bestand.jahr + 1, saaterfolg: erfolg };
  // Verjüngung am Ort: Die Pflanzen kommen auf die offenen Flecken (sa-raster-abgleich), also gilt dort ihr Licht
  if (bestand.verjuengungsraster?.flecken.length) k.oeffnung = true;
  if (nJeHa > 0) kulturenListe(bestand).push(k);
  return k;
}

/**
 * Jährliche Sterberate einer Kultur im Alter a (1 = erste Vegetationsperiode) oder null, wenn die Kultur keine
 * eigene Rate mehr hat. Pflanzung: Raten der Versuchspflanzung (sa-kultur-anwuchs), gelten nur, wenn sie höher sind
 * als die Lichtrate m. Saat: 0 bis zum Ende der Saatzeit (sa-saat-erfolg), die Verluste stecken im Saaterfolg.
 */
export function kulturRate(kultur, a, m) {
  if (kultur.typ === 'pflanzung') {
    if (a <= 2) return Math.max(m, wert('pflanzung_ausfallrate_jahr1_2_th'));
    if (a <= 4) return Math.max(m, wert('pflanzung_ausfallrate_jahr3_4_th'));
    return null;
  }
  if (kultur.typ === 'saat') {
    if (a <= annahme('sa-saat-erfolg')) return 0;
    return null;
  }
  throw new Error(`kulturRate: unbekannter Kulturtyp ${kultur.typ}`);
}

/**
 * Überlebensanteile je Art für den Jahresschritt `jahr`, gemischt aus Kulturen und übriger Schicht
 * (sa-kultur-anteil). Rückgabe { art: { anteil, ueberleben } } nur für Arten mit laufender Kultur; die Schicht
 * nutzt dann für die Art das Überleben anteil·ueberleben + (1 − anteil)·(1 − m). Verändert nichts.
 * @param {object} bestand
 * @param {number} jahr Kalenderjahr des Schritts
 * @param {(art: string) => number} rate lichtabhängige Sterberate der Schicht je Art
 */
export function kulturMischung(bestand, jahr, rate) {
  const ks = bestand.kulturen;
  if (!Array.isArray(ks) || !ks.length) return null;
  const out = {};
  for (const art of ARTEN) {
    const eigene = ks.filter((k) => k.art === art);
    if (!eigene.length) continue;
    const m = rate(art);
    let nK = 0;
    let nUeber = 0;
    for (const k of eigene) {
      const r = kulturRate(k, jahr - k.jahr + 1, m);
      if (r == null || jahr < k.jahr) continue;
      nK += k.nJeHa;
      nUeber += k.nJeHa * (1 - r);
    }
    if (!(nK > 0)) continue;
    const gesamt = bestand.verjuengung[art].reduce((s, kl) => s + kl.n, 0);
    if (!(gesamt > 0)) continue;
    out[art] = { anteil: Math.min(1, nK / gesamt), ueberleben: nUeber / nK };
  }
  return Object.keys(out).length ? out : null;
}

/**
 * Schreibt die Kulturen nach dem Jahresschritt fort: Pflanzenzahl × Kulturüberleben × Wildüberleben der Art
 * (mittleres Zusatzsterben über die Klassen, freiwillig) und begrenzt sie auf die Pflanzen der Art in der Schicht.
 * Kulturen nach ihrer Zeit fallen weg (ihre Pflanzen bleiben als gewöhnliche Verjüngung).
 * rate(art, kultur) ist die lichtabhängige Sterberate; mit Verjüngung am Ort hängt sie vom Ort der Kultur ab.
 */
export function kulturenFortschreiben(bestand, jahr, rate, wild = null) {
  const ks = bestand.kulturen;
  if (!Array.isArray(ks) || !ks.length) return;
  const bleiben = [];
  for (const k of ks) {
    if (jahr < k.jahr) {
      bleiben.push(k);
      continue;
    }
    const a = jahr - k.jahr + 1;
    const r = kulturRate(k, a, rate(k.art, k));
    if (r == null) continue;
    let w = 1;
    const wa = wild?.[k.art];
    if (Array.isArray(wa) && wa.length) w = 1 - wa.reduce((s, x) => s + (x?.zusatzsterberate ?? 0), 0) / wa.length;
    k.nJeHa *= (1 - r) * w;
    const gesamt = bestand.verjuengung[k.art].reduce((s, kl) => s + kl.n, 0);
    k.nJeHa = Math.min(k.nJeHa, gesamt);
    if (kulturRate(k, a + 1, 0) != null && k.nJeHa > 0) bleiben.push(k);
  }
  bestand.kulturen = bleiben;
}

/**
 * Ausfall in der Verjüngungsschicht, etwa nach Spätfrost (Rückgabe von spaetfrost() im Ereignismodul) oder nach
 * Mäusefraß: entfernt je Art den Anteil der Pflanzen in den angegebenen Höhenklassen (Standard alle) und kürzt
 * laufende Kulturen der Art im selben Verhältnis.
 * @param {object} bestand
 * @param {{ [art]: number }} anteile Ausfallanteil je Art (0..1)
 * @param {number[]} [klassen] Indizes der betroffenen Höhenklassen
 * @returns {{ [art]: number }} ausgefallene Pflanzen je ha und Art
 */
export function wendeVerjuengungsausfallAn(bestand, anteile, klassen = null) {
  const weg = {};
  for (const [art, p] of Object.entries(anteile || {})) {
    if (!bestand.verjuengung[art]) throw new Error(`wendeVerjuengungsausfallAn: unbekannte Art ${art}`);
    const q = Math.min(1, Math.max(0, p || 0));
    if (!q) continue;
    let vorher = 0;
    let summe = 0;
    bestand.verjuengung[art].forEach((kl, i) => {
      vorher += kl.n;
      if (klassen && !klassen.includes(i)) return;
      summe += kl.n * q;
      kl.n *= 1 - q;
    });
    weg[art] = summe;
    if (vorher > 0 && Array.isArray(bestand.kulturen)) {
      const f = 1 - summe / vorher;
      for (const k of bestand.kulturen) if (k.art === art) k.nJeHa *= f;
    }
  }
  return weg;
}
