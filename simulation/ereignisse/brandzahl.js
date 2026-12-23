// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Kopplung Brandwetter → Zahl der Brände (wahlweise). Jeder Tag trägt mit seiner Gefahrenstufe zur erwarteten Zahl bei:
//   n = f · Σ_Tage r(Stufe)        Brände je 1.000 ha Wald und Jahr
// r sind die Brände je Million Hektar und Tag aus 216 Thüringer Einzelbränden (wbg-brandrate-*), getrennt für
// Ostthüringen und das übrige Land. f gleicht das Niveau so ab, dass das Landesmittel der Sommer 2010–2025 dieselbe
// Brandzahl ergibt wie das Jahresmodell (kalibrierung-brandwetter.json).
// Die Zahl ERSETZT die Zahl aus dem Hitze-Trocken-Index, sie kommt nicht dazu: Das Tageswetter trägt den Dürresommer
// schon in sich. Die Fläche je Brand kommt weiter aus dem Hitze-Trocken-Index (brand.js), weil sie der Stufe nicht folgt.
// Schalter ist das Feld braendeJe1000Ha im Witterungsjahr; ohne das Feld rechnet brand.js wie bisher.

import { wert, annahme } from './kennzahlen.js';
import { brandwetter, gefaehrdungsregion } from './brandwetter.js';
import { tageswetter, tageswetterVerfuegbar } from './tageswetter.js';
import KB from './kalibrierung-brandwetter.json' with { type: 'json' };

/** Erwartete Brände je 1.000 ha Wald und Jahr aus den Gefahrenstufen eines Jahres. */
export function braendeAusStufen(brand, region, faktor = KB.faktor) {
  const raten = annahme('brandzahl-raten')[gefaehrdungsregion(region)].map(wert);
  let s = 0;
  const [von, bis] = annahme('brandwetter-saison');
  for (const d of brand) if (d.tag >= von && d.tag <= bis) s += raten[d.stufe - 1];
  return faktor * s / 1000; // je Mio. ha → je 1.000 ha
}

/**
 * Ergänzt ein Witterungsjahr um die Brandzahl je Höhenstufe aus dem Brandwetter.
 * @param {object} witterung Witterungsjahr mit `jahr`
 * @param {() => (() => number)} neuerStrom wie bei witterungMitTageswetter: je Aufruf ein neuer Strom mit demselben
 *   Startwert
 * @param {{ tage?: object, regionen?: object }} [o] tage: schon gerechnetes Tageswetter je Wetterregion; regionen:
 *   Höhenstufe → Wetterregion statt der Spielannahme tageswetter-stufenregion, z. B. { planar_kollin: 'becken' }
 * @returns {object} neues Witterungsjahr; ohne Zusatzmodul das unveränderte
 */
export function witterungMitBrandwetter(witterung, neuerStrom, o = {}) {
  if (!tageswetterVerfuegbar()) return witterung;
  const n = {};
  for (const [stufe, region] of Object.entries({ ...annahme('tageswetter-stufenregion'), ...o.regionen })) {
    const tage = o.tage?.[region] ?? tageswetter(witterung.jahr, region, neuerStrom(), { witterung });
    n[stufe] = Math.round(1e6 * braendeAusStufen(brandwetter(tage, { region }), region)) / 1e6;
  }
  return { ...witterung, braendeJe1000Ha: n };
}
