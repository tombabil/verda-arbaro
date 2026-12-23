// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Öffentliche Schnittstelle des Simulationskerns.

export { erzeugeZufall } from './zufall.js';
export { ARTEN, KOEFFIZIENTEN, artName } from './arten.js';
export { erzeugeBestand, pflanzeBaum, kenngroessen, oberhoehe, durchmesserverteilung, schichtung } from './bestand.js';
export {
  konkurrenz, grundflaechenzuwachs, hoehenkurve, sterbewahrscheinlichkeit, volumen, bodenlicht, kreisflaeche,
  unterdrueckung, mischC, baumKontext, neuerBhd, hoehenkurveVorbereitet,
} from './modell.js';
export { setzeVolumenmodell } from './modell.js';
export { formzahl } from './volumen.js';
export { schritt, simuliere, verjuengungInsGleichgewicht, ansamungsrate, verjuengungReferenzAesung } from './schritt.js';
export { wendeAbgaengeAn, markiereSchaele } from './kopplung.js';
export { HOEHENKLASSEN, verjuengungSumme, belegung } from './verjuengung.js';
export {
  legeVerjuengungsrasterAn, oeffneVerjuengungsraster, verjuengungAmOrt, pflanzenAb, pionierAnsamung, brombeerfaktor, himmelssicht, zelleVon, lageBekannt,
  setzeUmriss, umrissRahmen, baumumgebung,
} from './verjuengungsraster.js';
export { hoehenFaktor, dichtegrenze, ungenutzt, dichtefaktor, konkurrenzBestockt } from './schritt.js';
export {
  zielstaerkennutzung, hochdurchforstung, niederdurchforstung, plenterhieb, kahlhieb, lochhieb, schirmhieb, waehleZBaeume,
  entnahmeSumme, entnehme,
} from './eingriffe.js';
export {
  mastArten, mastAbstand, mastBezugsabstand, mastWahrscheinlichkeit, mastAnteil, zieheMast, mastAnsamungsfaktoren,
} from './mast.js';
export { pflanze, saeen, kulturRate, wendeVerjuengungsausfallAn, gassenanteil } from './kultur.js';
export { befahrungsanteil, legeRueckegassenAn, setzeErschliessung, pruefeErschliessung } from './erschliessung.js';
export {
  ausschlagfaehigkeit, setzeAusschlag, niederwaldhieb, mittelwaldhieb, kreisTeil, femelTeil, saumTeil, teilflaechenanteil,
  teileBestand, pruefeHiebsflaeche,
} from './betriebsformen.js';
export { sukzessionsbestand } from './sukzession.js';
export { parameter as kernParameter, annahme as kernAnnahme, HERKUNFT as KERN_HERKUNFT } from './zahlen.js';
export { ausErtragstafel, ausVerteilung, plenterKlassen, setzeHoehen } from './erzeuger.js';
