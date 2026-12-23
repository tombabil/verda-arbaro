// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Gemeinsame Hilfen für die Prüfläufe: Ertragstafeln aus der Wissensbasis lesen,
// tafelkonforme Durchforstung, Plenterwald-Startbestände.

import fs from 'node:fs';
import * as S from '../index.js';
import { literatur } from '../arten.js';

const WISSEN = new URL('../../../wissen/zahlen/', import.meta.url);

let kennzahlen = null;
/** Alle Kennzahlen der Wissensbasis nach Kennung. */
export function kz() {
  if (!kennzahlen) {
    kennzahlen = new Map();
    for (const datei of fs.readdirSync(WISSEN)) {
      if (!datei.endsWith('.json')) continue;
      const inhalt = JSON.parse(fs.readFileSync(new URL(datei, WISSEN), 'utf8'));
      const liste = Array.isArray(inhalt) ? inhalt : inhalt.kennzahlen || [];
      for (const e of liste) if (e && e.id) kennzahlen.set(e.id, e);
    }
  }
  return kennzahlen;
}

export function wert(id) {
  const e = kz().get(id);
  if (!e) throw new Error(`Kennzahl fehlt: ${id}`);
  return e;
}

/** Ertragstafelreihe als Map Alter → Wert. */
export function reihe(id) {
  return new Map(wert(id).reihe);
}

/** Tafeln für den Vergleich: Artengruppe, Tafelkürzel, Bonitätskennung, H100 (m). */
export const TAFELN = [
  { art: 'buche', t: 'bu', h: 'h325', h100: 32.5 },
  { art: 'fichte', t: 'fi', h: 'h35', h100: 35 },
  { art: 'eiche', t: 'ei', h: 'h27', h100: 27 },
  { art: 'kiefer', t: 'ki', h: 'h29', h100: 29 },
  { art: 'douglasie', t: 'dgl', h: 'h45', h100: 45 },
];

/**
 * Verhältnis der Volumenfunktion des Kerns zum Vorrat der Tafel im Alter a: Bestand mit Stammzahl, Durchmessern und Höhen
 * der Tafel, sein Vorrat je Grundfläche durch den der Tafel. Das Wachstum des Modells geht nicht ein.
 */
export function volumenverhaeltnis({ art, t, h, h100 }, a) {
  const g = (x) => reihe(`et-${t}-${h}-${x}`).get(a);
  const b = S.ausErtragstafel({
    art, flaeche: 1, alter: a, jahr: a, N: g('stammzahl'), dg: g('dg'), dweise: g('dweise'),
    oberhoehe: g('oberhoehe'), mittelhoehe: g('mittelhoehe'), standort: { bonitaet: h100, ansamung: 0 }, zufall: S.erzeugeZufall(1),
  });
  const k = S.kenngroessen(b);
  return (k.V / k.G) / (g('vorrat') / g('grundflaeche'));
}

/**
 * Stammvolumen im Maß der Ertragstafel (Anpassung an Vorrat, Grundfläche und Höhe der Tafeln, koeffizienten.json →
 * volumen.tafelformzahl). Nur für die Auslese der Durchforstung: Die Tafel nennt das mittlere Volumen der entnommenen
 * Stämme in ihrem Maß. So bleiben Grundfläche und Höhe des Laufs von der Volumenfunktion des Kerns unabhängig.
 */
function tafelvolumen(t, d, h) {
  const { b, gueltigkeit: { dg_cm: [d0, d1], hg_m: [h0, h1] } } = S.KOEFFIZIENTEN.volumen.tafelformzahl[t];
  const dd = Math.min(Math.max(d, d0), d1);
  const hh = Math.min(Math.max(h, h0), h1);
  return (b[0] + b[1] / dd + b[2] / hh + (b[3] * dd) / hh) * S.kreisflaeche(d) * h;
}

/**
 * Lauf eines gleichaltrigen Reinbestands mit tafelkonformer Durchforstung.
 * Start im ersten Tafelalter mit Dg ≥ 15 cm (Tafelwerte gelten für Derbholzstämme ab 7 cm; bei
 * kleinerem Dg schneidet die Kluppschwelle die Verteilung stark ab). Alle 5 Jahre wird auf die
 * Tafelstammzahl des verbleibenden Bestands durchforstet; entnommen wird die zusammenhängende
 * BHD-Gruppe, deren mittleres Stammvolumen dem der Tafelentnahme (aus-vorrat/aus-stammzahl) am
 * nächsten kommt (Stammvolumen im Maß der Tafel, tafelvolumen). Die Modellmortalität zählt auf die Stammzahlabsenkung an. Kein Einwuchs
 * (die Tafeln enthalten keinen).
 */
export function tafelLauf({ art, t, h, h100 }, { jahre = 100, flaeche = 1, startwert = 1, zuwachsniveau = '2002-2012' } = {}) {
  const g = (x) => reihe(`et-${t}-${h}-${x}`);
  const N = g('stammzahl');
  const dg = g('dg');
  const dw = g('dweise');
  const ho = g('oberhoehe');
  const hg = g('mittelhoehe');
  const G = g('grundflaeche');
  const V = g('vorrat');
  const iv = g('lfd-zuwachs');
  const ausN = g('aus-stammzahl');
  const ausV = g('aus-vorrat');
  const alter = [...dg.keys()].sort((a, b) => a - b);
  const a0 = alter.find((a) => dg.get(a) >= 15);
  const aEnde = Math.min(a0 + jahre, alter[alter.length - 1]);
  const zufall = S.erzeugeZufall(startwert);
  const b = S.ausErtragstafel({
    art, flaeche, alter: a0, jahr: a0, N: N.get(a0), dg: dg.get(a0), dweise: dw.get(a0),
    oberhoehe: ho.get(a0), mittelhoehe: hg.get(a0), standort: { bonitaet: h100, ansamung: 0, zuwachsniveau }, zufall,
  });
  const zeilen = [];
  let summeZuwachs = 0;
  for (let a = a0 + 1; a <= aEnde; a++) {
    const r = S.schritt(b, a, zufall);
    summeZuwachs += r.zuwachsV;
    if (a % 5 !== 0 || !N.has(a)) continue;
    const k = S.kenngroessen(b);
    const weg = Math.round((k.N - N.get(a)) * flaeche);
    if (weg > 0) {
      const vZiel = ausN.get(a) > 0 ? ausV.get(a) / ausN.get(a) : 0;
      const s = [...b.baeume].sort((x, y) => x.bhd - y.bhd || x.id - y.id);
      const vol = s.map((x) => tafelvolumen(t, x.bhd, x.hoehe));
      const pre = [0];
      for (const v of vol) pre.push(pre[pre.length - 1] + v);
      let best = 0;
      let bestAbw = Infinity;
      for (let i = 0; i + weg <= s.length; i++) {
        const abw = Math.abs((pre[i + weg] - pre[i]) / weg - vZiel);
        if (abw < bestAbw) { bestAbw = abw; best = i; }
      }
      const ids = new Set(s.slice(best, best + weg).map((x) => x.id));
      b.baeume = b.baeume.filter((x) => !ids.has(x.id));
    }
    const k2 = S.kenngroessen(b);
    zeilen.push({
      alter: a,
      modell: { ho: k2.oberhoehe, G: k2.G, V: k2.V, iv: summeZuwachs / 5, N: k2.N },
      tafel: { ho: ho.get(a), G: G.get(a), V: V.get(a), iv: iv.get(a), N: N.get(a) },
    });
    summeZuwachs = 0;
  }
  return { a0, zeilen };
}

export function abweichung(m, t) {
  return t ? (100 * (m - t)) / t : null;
}

/** Plenterwald-Startbestand (Buche) nach der Stammzahlkurve; Verjüngung im Gleichgewicht. */
export function plenterStart({ flaeche = 4, startwert = 7, zieldurchmesser = 65, standort = {}, skalierung = 1 } = {}) {
  const a = literatur(`stammzahlkurve-parameter-a-zd${zieldurchmesser}-th`).wert * skalierung;
  const zufall = S.erzeugeZufall(startwert);
  const b = S.ausVerteilung({
    flaeche, zufall, klassen: S.plenterKlassen(a, zieldurchmesser, 'buche'),
    standort: { ansamungHintergrund: { buche: 1 }, ansamungQuelle: 'buchen_dauerwald', ...standort },
  });
  S.verjuengungInsGleichgewicht(b);
  return { b, zufall };
}

/** Stammzahl je ha in den Hessenmöller-Klassen 7–24, 25–49, ab 50 cm. */
export function klassenN(baeume) {
  const k = [0, 0, 0];
  for (const x of baeume) k[x.bhd < 25 ? 0 : x.bhd < 50 ? 1 : 2] += x.n;
  return k;
}

/**
 * Hainich-Gleichgewicht: Buchenplenterwald nach der Zielkurve (Zieldurchmesser 65 cm), Plenterhieb
 * im Turnus der Kennzahl eingriffsturnus-buchenplenterwald-hainich, Mittel über `jahre`.
 */
export function hainichLauf({ standort = {}, jahre = 50 } = {}) {
  const turnus = literatur('eingriffsturnus-buchenplenterwald-hainich').wert;
  const { b, zufall } = plenterStart({ standort });
  const k0 = S.kenngroessen(b);
  let zuwachs = 0;
  let einwuchs = 0;
  let toteN = 0;
  let nJahre = 0;
  let nutzungV = 0;
  let nutzungKlassen = [0, 0, 0];
  for (let j = 1; j <= jahre; j++) {
    nJahre += S.kenngroessen(b).N;
    const r = S.schritt(b, j, zufall);
    zuwachs += r.zuwachsV;
    einwuchs += r.einwuchs.reduce((s, x) => s + x.n, 0);
    toteN += r.tote.reduce((s, x) => s + x.n, 0);
    if (j % turnus === 0) {
      const e = S.plenterhieb(b, { zieldurchmesser: 65 });
      const kn = klassenN(e);
      nutzungKlassen = nutzungKlassen.map((v, i) => v + kn[i]);
      nutzungV += S.entnahmeSumme(e).V;
    }
  }
  const k1 = S.kenngroessen(b);
  return {
    start: { N: k0.N, V: k0.V, G: k0.G },
    ende: { N: k1.N, V: k1.V, G: k1.G },
    zuwachs: zuwachs / jahre,
    einwuchs: einwuchs / jahre,
    mortalitaetProzent: (100 * toteN) / nJahre,
    mortalitaetN: toteN / jahre,
    nutzungV: nutzungV / jahre,
    nutzungKlassenJeJahrzehnt: nutzungKlassen.map((v) => (v * 10) / jahre),
  };
}

/**
 * Startbestand Keula 1957 (296 m³/ha, 324 Bäume je ha): Form der Verteilung wie die Thüringer
 * Zielkurve N ∝ d^(-4/3); a wird so gesetzt, dass N = 324, und der größte BHD (in ganzen cm) so
 * gewählt, dass der Vorrat 296 m³/ha am nächsten kommt (Rekonstruktion, die Originalverteilung
 * ist nicht veröffentlicht).
 */
export function keulaStart({ startwert = 11, nutzung = null } = {}) {
  let best = null;
  for (let zd = 40; zd <= 100; zd++) {
    const n1 = S.plenterKlassen(1, zd, 'buche').reduce((s, k) => s + k.n, 0);
    const a = 324 / n1;
    const b = S.ausVerteilung({ flaeche: 4, zufall: S.erzeugeZufall(startwert), klassen: S.plenterKlassen(a, zd, 'buche') });
    const V = S.kenngroessen(b).V;
    if (!best || Math.abs(V - 296) < Math.abs(best.V - 296)) best = { zd, a, V };
  }
  const zufall = S.erzeugeZufall(startwert);
  const b = S.ausVerteilung({
    flaeche: 4, zufall, klassen: S.plenterKlassen(best.a, best.zd, 'buche'),
    standort: { ansamungHintergrund: { buche: 1 }, ansamungQuelle: 'buchen_dauerwald', ...(nutzung ? { nutzung } : {}) },
  });
  S.verjuengungInsGleichgewicht(b);
  return { b, zufall, rekonstruktion: best };
}

/**
 * Keula-Lauf ohne oder mit Plenternutzung (Turnus 5 Jahre, Zielkurve 65 cm). Stand 4: Ohne Nutzung gilt der Bestand
 * von Anfang an als ungenutzt (Keula ist seit 1957 ungenutzt), mit Nutzung als genutzt.
 */
export function keulaLauf({ nutzung, jahre }) {
  const { b, zufall, rekonstruktion } = keulaStart({ nutzung: nutzung ? 'genutzt' : 'ungenutzt' });
  const k0 = S.kenngroessen(b);
  const einwuchs = [];
  const verlauf = [];
  let toteN = 0;
  let nJahre = 0;
  for (let j = 1; j <= jahre; j++) {
    nJahre += S.kenngroessen(b).N;
    const r = S.schritt(b, j, zufall);
    einwuchs.push(r.einwuchs.reduce((s, x) => s + x.n, 0));
    toteN += r.tote.reduce((s, x) => s + x.n, 0);
    if (nutzung && j % 5 === 0) S.plenterhieb(b, { zieldurchmesser: 65 });
    if (j % 5 === 0) {
      const k = S.kenngroessen(b);
      verlauf.push({ jahr: j, N: k.N, V: k.V, G: k.G, N7bis24: klassenN(b.baeume)[0], einwuchs5: einwuchs.slice(-5).reduce((s, x) => s + x, 0) / 5 });
    }
  }
  const k1 = S.kenngroessen(b);
  return {
    rekonstruktion, start: { N: k0.N, V: k0.V }, ende: { N: k1.N, V: k1.V, G: k1.G }, verlauf,
    mortalitaetProzent: (100 * toteN) / nJahre,
  };
}

/**
 * Bekannte Abweichung (Stand 3): Der Sollbereich bleibt der ursprüngliche. Der Test erwartet, dass das Modell
 * in der dokumentierten Höhe abweicht (PRUEFBERICHT.md, Stand 3, Abschnitt "Bekannte Abweichungen"), und schlägt an,
 * wenn der Wert schlechter wird (außerhalb des dokumentierten Bands) oder sich unbemerkt ändert (Band verlassen
 * oder Sollbereich erreicht: dann ist die Abweichung behoben und der Eintrag aufzuheben).
 * @param {number} x Modellwert
 * @param {[number, number]} soll ursprünglicher Sollbereich
 * @param {[number, number]} dokumentiert Band der dokumentierten Abweichung (außerhalb des Sollbereichs)
 */
export function bekannteAbweichung(x, soll, dokumentiert, text) {
  if (x >= soll[0] && x <= soll[1]) {
    throw new Error(`${text}: ${x.toFixed(3)} liegt jetzt im Sollbereich [${soll[0]}, ${soll[1]}] – bekannte Abweichung im Prüfbericht aufheben`);
  }
  if (!(x >= dokumentiert[0] && x <= dokumentiert[1])) {
    throw new Error(`${text}: ${x.toFixed(3)} außerhalb der dokumentierten Abweichung [${dokumentiert[0]}, ${dokumentiert[1]}] (Soll [${soll[0]}, ${soll[1]}])`);
  }
}
