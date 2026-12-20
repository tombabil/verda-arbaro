// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Öffentliche Schnittstelle des Geländemoduls.

export {
  pruefeRaster, rasterAusFunktion, vergroebern, ausschnitt, drehe90, statistik, quantil,
} from './raster.js';
export {
  neigungExposition, expositionsklasse, expositionsklassen, EXPOSITIONSKLASSEN,
  tpi, standardisiere, hangklasse, hangklassen, lageindex, HANGKLASSEN,
  horizontwinkel, topex, luvRichtungen,
  fuelleSenken, senkentiefe, kaltluftlage, KALTLUFTSTUFEN,
  feuchteindex, rang,
} from './relief.js';
export { sonnenstaende, relativeEinstrahlung, waermebelastung, strahlungsOptionen } from './strahlung.js';
export {
  bonitaetFaktor, thueringerGlied, spaetfrostLage, sturmFaktor, besonnung, besonnungsBezug, dispositionsFaktoren,
  ernteTechnik, ernteSchwellen, ARTEN, ERNTEKLASSEN,
} from './faktoren.js';
export { berechneGelaende, standortfaktoren, standortAnZelle, bestandWerte } from './gelaende.js';
export { wert, spanne, annahme, herkunft, hat, PROTOKOLL, ANNAHMEN, KENNZAHLENDATEIEN, FehlendeZahl } from './zahlen.js';
