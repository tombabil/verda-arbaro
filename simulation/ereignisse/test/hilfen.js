// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Hilfen für die Prüfungen: Zufallsgenerator, synthetische Bestände, Langzeitläufe.

import { regionStart, regionJahr, bestandJahr, erzeugeWitterung, schwierigkeit, regionAusGeschichte } from '../index.js';
import { volumenFunktion } from '../hilfen.js';

/** mulberry32, wie im Kern (deterministisch, Werte in [0, 1)). */
export function zufallAus(startwert) {
  let a = startwert >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Bestand mit Kohorten (Datensätze mit vielen Stämmen je ha) einer oder mehrerer Arten.
 * @param {Array<[string, number, number, number]>} kohorten [art, bhd, hoehe, n je ha]
 */
export function bestandAus(kohorten, { flaeche = 1, hoehenstufe = 'submontan' } = {}) {
  return {
    flaeche,
    standort: { hoehenstufe },
    baeume: kohorten.map(([art, bhd, hoehe, n], i) => ({ id: i + 1, art, bhd, hoehe, alter: 80, n, x: 0, y: 0, z: false })),
  };
}

/** Einzelbaum-Bestand (je Datensatz ein Baum auf 1 ha). */
export function einzelbaumBestand(art, anzahl, bhd, hoehe) {
  return {
    flaeche: 1,
    standort: { hoehenstufe: 'submontan' },
    baeume: Array.from({ length: anzahl }, (_, i) => ({ id: anzahl - i, art, bhd, hoehe, alter: 80, n: 1, x: 0, y: 0, z: false })),
  };
}

export const VOL = volumenFunktion({});

/** Vorrat eines Bestands (m³/ha; n ist je ha) mit der Ersatz-Volumenfunktion. */
export function vorrat(b) {
  return b.baeume.reduce((s, t) => s + VOL(t.art, t.bhd, t.hoehe) * t.n, 0);
}

/**
 * Langzeitlauf mit gleichbleibendem Bestand (die Abgänge werden nicht angewandt): mittlerer jährlicher
 * Abgangsanteil (Volumen) je Ursache. Region beginnt nach der beobachteten Geschichte 1995–2017 (ruhige Lage)
 * oder endemisch.
 */
export function langzeitRaten(bestand, { jahre = 400, grad = 'realistisch', startwert = 1, kontext = {}, aktionen = {}, abGeschichte = false } = {}) {
  const z = zufallAus(startwert);
  const g = schwierigkeit(grad);
  let region = abGeschichte ? regionAusGeschichte(2017).region : regionStart(2027);
  let zustand = {};
  const V = vorrat(bestand);
  const summe = {};
  let gesamt = 0;
  for (let t = 0; t < jahre; t++) {
    const jahr = 2027 + t;
    const w = erzeugeWitterung(jahr, g, z);
    const r = regionJahr(region, w, g, z);
    region = r.region;
    const e = bestandJahr({ bestand, info: r.info, kontext, zustand, aktionen, zufall: z });
    zustand = e.zustand;
    for (const [u, s] of Object.entries(e.summe)) { summe[u] = (summe[u] || 0) + s.volumen; gesamt += s.volumen; }
  }
  const raten = {};
  for (const [u, s] of Object.entries(summe)) raten[u] = s / jahre / V;
  return { raten, gesamt: gesamt / jahre / V };
}
