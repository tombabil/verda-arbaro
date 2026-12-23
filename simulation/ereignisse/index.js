// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Schadereignisse für Verda Arbaro: öffentliche Schnittstelle. Beschreibung in README.md.
// Das Modul ist frei von Abhängigkeiten, läuft in Node und im Browser und verändert keinen Bestand:
// Es liefert je Jahr und Bestand eine Abgangsliste mit Ursache, die der Kern anwendet.

export { regionStart, regionJahr, regionAusGeschichte, bestandJahr, bestandWinter, bestandSommer, ereignisseJahr, dokumentierteStuerme } from './jahr.js';
export { witterungHistorisch, erzeugeWitterung, normalisiereWitterung, hti, generationen, temperaturOffset, BEZUG, REIHE_JAHRE } from './klima.js';
export { SCHWIERIGKEITSGRADE, schwierigkeit, mitKlimapfad } from './schwierigkeit.js';
export { KLIMAPFADE, klimapfadDelta } from './klimapfade.js';
export { buchdruckerPhaenologie, brutwaerme, tageslaenge, phaenologieSchwellen, RINDENWEGE } from './phaenologie.js';
export { tageswetter, tageswetterVerfuegbar, wetterregionen, meldeTageswetterAn } from './tageswetter.js';
export { witterungMitTageswetter, witterungHistorischTageswetter, generationenDerLage, meldeGenerationenAn } from './kaeferTageswetter.js';
export { brandwetter, gefahrenstufe, stufengrenzen, gefaehrdungsregion, mitGefahrenstufe, brandtag } from './brandwetter.js';
export { witterungMitBrandwetter, braendeAusStufen } from './brandzahl.js';
export { schneedecke } from './schnee.js';
export { wasserbilanz, referenzverdunstung, globalstrahlung, mittagsfeuchte, mitBodenfeuchte } from './wasserbilanz.js';
export { ereigniskatalog, nassschneeEreignis, szenarioNachkrieg, grundlastFaktor, nonneRaten } from './grossereignisse.js';
export { AUSLOESESCHWELLEN, ausloeseschwellen, ereignisseAusTageswerten } from './ausloeser.js';
export { zuwachsfaktor, duerreRate, lagefaktorBuche, neigungsfaktorBuche } from './duerre.js';
export { brandRaten } from './brand.js';
export { spaetfrost, escheRate } from './weitere.js';
export { KENNZAHLEN, ANNAHMEN, KALIBRIERUNG } from './kennzahlen.js';
export { nachbarBefall, kernMittel, kernDichte, kernRinge, nestgroesse } from './nester.js';

export const URSACHEN = ['sturm', 'schneebruch', 'borkenkaefer', 'duerre', 'waldbrand', 'eschentriebsterben', 'nonne'];
