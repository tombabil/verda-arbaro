// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Öffentliche Schnittstelle des Simulationskerns.

export { erzeugeZufall } from './zufall.js';
export { ARTEN, KOEFFIZIENTEN, artName } from './arten.js';
export { erzeugeBestand, pflanzeBaum, kenngroessen, oberhoehe, durchmesserverteilung, schichtung } from './bestand.js';
export {
  konkurrenz, grundflaechenzuwachs, hoehenkurve, sterbewahrscheinlichkeit, volumen, formzahl, bodenlicht, kreisflaeche,
} from './modell.js';
export { schritt, simuliere, verjuengungInsGleichgewicht, ansamungsrate } from './schritt.js';
export {
  zielstaerkennutzung, hochdurchforstung, niederdurchforstung, plenterhieb, kahlhieb, waehleZBaeume, entnahmeSumme,
} from './eingriffe.js';
export { ausErtragstafel, ausVerteilung, plenterKlassen, setzeHoehen } from './erzeuger.js';
