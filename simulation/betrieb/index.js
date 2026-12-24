// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Betriebsmodul von Verda Arbaro: ein Forstbetrieb über die Jahre. Öffentliche Schnittstelle.
// Ohne Abhängigkeiten außer den Nachbarmodulen; läuft in Node und im Browser. Siehe README.md.

import { erzeugeZufall } from '../kern/index.js';
import { erzeugeBetrieb, jahr } from './betrieb.js';
import { betriebsgroessen } from './kennzahlen.js';

export { erzeugeBetrieb, jahr, fuehreEingriffAus, fuehreEingriffAusVoll, schadholzPreisfaktor, REGELN, WINTERURSACHEN, wz, ableiten, aesungsindexAusOffenland, nichtwaldflaechen, pflegeKostenkennung, regionsmeldungen, verjuengungAmOrt, schalteVerjuengungsraster, meldeRehbestandAn } from './betrieb.js';
export {
  beginneJahr, hiebe, eingriff, winterwurf, sommerwurf, schaeden, aufarbeitung, fruehjahr, wachstum, abschluss, beendeJahr,
  vorschauRegion, ereignistermine, schadensphase, SCHADENSURSACHEN, URSACHENNAMEN,
} from './phasen.js';
export { startbestand, tafelwerte, standortAus } from './erzeuger.js';
export { betriebsgroessen, vorratswert, zielKennzahlen } from './kennzahlen.js';
export { ZAHLEN, ANNAHMEN, zahl, annahme } from './daten.js';
export * as arbeitskalender from './kalender.js';
export { darfArbeit, dauerArbeit, tagesuebersicht, arbeitenAm, naechstesFenster, pruefePlan, befahrbarkeit } from './kalender.js';

/** Kurze Zeile der Zeitreihe aus einem Jahresprotokoll. */
export function zeitreihenzeile(p, t) {
  const g = p.groessen;
  const summe = (f) => p.bestaende.reduce((s, b) => s + f(b), 0);
  return {
    t,
    jahr: p.jahr,
    hti: p.witterung.hti,
    V: g.jeHa.V,
    N: g.jeHa.N,
    G: g.jeHa.G,
    anteileG: g.anteileG,
    totholz: g.jeHa.totholz,
    altbaeume: g.jeHa.altbaeume,
    baumartenShannon: g.baumartenShannon,
    strukturShannon: g.strukturShannon,
    verjuengungJeHa: g.verjuengungJeHa,
    kasse: p.kasse.ende,
    einnahmen: p.kasse.einnahmen,
    ausgaben: p.kasse.ausgaben,
    nutzungM3: summe((b) => b.nutzung.volumen),
    schadenM3: summe((b) => b.schaden.volumen),
    schadholzM3: summe((b) => b.schadholz.volumen),
    mortalitaetM3: summe((b) => b.mortalitaet.volumen),
    zuwachsM3: summe((b) => b.zuwachs.volumen),
    einwuchsStueck: summe((b) => b.einwuchs.stueck),
    schadenJeUrsache: Object.fromEntries(Object.entries(p.schadenJeUrsache).map(([u, s]) => [u, s.volumen])),
    verbissMisch: p.verbiss.mischbaumartenProzent,
    strecke: p.jagd.strecke,
    vorratswert: p.vorratswert ? p.vorratswert.holzvorrat : null,
    jeBestand: g.jeBestand.map((b) => ({ id: b.id, V: b.V, N: b.N, G: b.G, anteileG: b.anteileG, totholz: b.totholz })),
  };
}

/**
 * Lauf über mehrere Jahre.
 * @param {object} def Stammdaten für erzeugeBetrieb
 * @param {(t: number, betrieb: object) => object} planFuer Plan des Jahres t (1 = erstes Jahr)
 * @param {{ jahre: number, startwert: number }} o
 * @returns {{ betrieb, protokolle: object[], zeitreihe: object[], start: object }}
 */
export function lauf(def, planFuer, { jahre, startwert = 1 } = {}) {
  const zufall = erzeugeZufall(startwert);
  const betrieb = erzeugeBetrieb(def, zufall);
  const start = startzustand(betrieb);
  const protokolle = [];
  const zeitreihe = [];
  for (let t = 1; t <= jahre; t++) {
    const p = jahr(betrieb, planFuer(t, betrieb) || {}, zufall);
    protokolle.push(p);
    zeitreihe.push(zeitreihenzeile(p, t));
  }
  return { betrieb, protokolle, zeitreihe, start };
}

/** Zustand vor dem ersten Jahr (für Zeitreihe und Bilanzen). */
export function startzustand(betrieb) {
  const ids = new Set();
  for (const B of betrieb.bestaende) for (const b of B.bestand.baeume) ids.add(`${B.id}:${b.id}`);
  return { jahr: betrieb.jahr, kasse: betrieb.kasse, ids, groessen: betriebsgroessen(betrieb.bestaende) };
}
