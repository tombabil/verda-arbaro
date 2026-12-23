// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Waldbrand: Zahl der Brände je 1.000 ha und Fläche je Brand, beide abhängig vom HTI des Jahres,
// gewichtet nach Nadel-/Laubholzanteil.
//   n_t = c_n·exp(β_n·HTI_t)  Brände je 1.000 ha und Jahr
//   A_t = c_a·exp(β_a·HTI_t)  mittlere Fläche je Brand (ha)
// β und c sind so bestimmt, dass die Periodenmittel 2010–2017 und 2018–2025 die Thüringer Werte treffen
// (rn-waldbrand-je-1000ha-2010-2025-th und rn-waldbrand-flaechenanteil-2010-2025-th, Spannen).
// Je Bestand: P(Brand) = 1 − exp(−n_t·F/1000·w), w = Σ Grundflächenanteil · Gewicht Nadel/Laub;
// Brandfläche exponentialverteilt (Mittel A_t), höchstens größter Thüringer Brand und Bestandesfläche;
// innerhalb der Brandfläche Vollschaden (Spielannahmen).
// Wahlweise ersetzt die Zahl aus dem Brandwetter n_t (brandzahl.js, Feld braendeJe1000Ha im Witterungsjahr).

import { wert, annahme, kalibriert } from './kennzahlen.js';
import { abgang, bestandsgroessen, begrenze } from './hilfen.js';

const NADEL = new Set(['fichte', 'tanne', 'douglasie', 'kiefer', 'laerche']);

export function brandGewichte() {
  const [kBrand, kHolzboden] = annahme('brand-nadel-laub-gewicht').nadel;
  const nb = wert(kBrand) / 100;
  const nh = wert(kHolzboden) / 100;
  return { nadel: nb / nh, laub: (1 - nb) / (1 - nh) };
}

export function brandParameter(p = null) {
  return p || { cN: kalibriert('brand.cN'), betaN: kalibriert('brand.betaN'), cA: kalibriert('brand.cA'), betaA: kalibriert('brand.betaA') };
}

/** Brände je 1.000 ha und mittlere Fläche je Brand im Jahr mit HTI h. */
export function brandRaten(h, p = null) {
  const P = brandParameter(p);
  return { jeTausendHa: P.cN * Math.exp(P.betaN * h), flaecheJeBrand: P.cA * Math.exp(P.betaA * h) };
}

/** Brände je 1.000 ha einer Höhenstufe aus dem Brandwetter des Witterungsjahrs (brandzahl.js); null = Jahresmodell. */
export function brandzahlAusWitterung(witterung, hoehenstufe) {
  const n = witterung?.braendeJe1000Ha;
  if (!n) return null;
  if (!(n[hoehenstufe] >= 0)) throw new Error(`braendeJe1000Ha ohne Wert für ${hoehenstufe}`);
  return n[hoehenstufe];
}

/** jeTausendHa: Zahl der Brände je 1.000 ha statt der Zahl aus dem HTI; die Fläche je Brand folgt immer dem HTI. */
export function brandBestand({ baeume, rest, flaeche, hti, zufall, vol, p = null, jeTausendHa = null }) {
  const { anteile } = bestandsgroessen(baeume.filter((b) => (rest.get(b.id) ?? 0) > 0));
  const gw = brandGewichte();
  let w = 0;
  for (const [a, x] of Object.entries(anteile)) w += x * (NADEL.has(a) ? gw.nadel : gw.laub);
  const r = brandRaten(hti, p);
  const lambda = ((jeTausendHa ?? r.jeTausendHa) * flaeche / 1000) * w;
  const abgaenge = [];
  if (!(zufall() < 1 - Math.exp(-lambda))) return { abgaenge, brand: null };
  const u = zufall();
  const flaecheBrand = Math.min(-Math.log(1 - u) * r.flaecheJeBrand, wert('waldbrand-einzelbrand-max-th'), flaeche);
  const anteil = begrenze(flaecheBrand / flaeche, 0, 1) * annahme('brand-vollschaden');
  for (const b of baeume) {
    const ab = abgang({ baum: b, p: anteil, flaeche, zufall, rest, ursache: 'waldbrand', schadform: 'brand', vol });
    if (ab) abgaenge.push(ab);
  }
  return { abgaenge, brand: { flaeche: flaecheBrand, anteil } };
}
