// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Witterungsjahr: Schnittstelle für einen Klimapfad, historische DWD-Reihe und einfacher Generator.
//
// Witterungsjahr (Eingabe aller Ereignisse):
//   { jahr, niederschlagSommer /* mm, Juni–August, Flächenmittel Thüringen */,
//     temperaturSommer /* °C, Juni–August */, hti? /* Hitze-Trocken-Index, wird sonst berechnet */,
//     gradtage? /* Wärmesumme über 8,3 °C ab 1. April, für PHENIPS */ }
// Wer nur einen Trockenheitsindex hat, übergibt { jahr, hti } (Sommertemperatur dann = Mittel 1991–2020).

import { reihe, wert, annahme } from './kennzahlen.js';

const NIEDERSCHLAG = reihe('em-dwd-th-niederschlag-sommer-reihe');
const TEMPERATUR = reihe('em-dwd-th-temperatur-sommer-reihe');

function mittelUndSd(map, von, bis) {
  const w = [];
  for (let j = von; j <= bis; j++) w.push(map.get(j));
  const m = w.reduce((s, x) => s + x, 0) / w.length;
  const sd = Math.sqrt(w.reduce((s, x) => s + (x - m) ** 2, 0) / (w.length - 1));
  return { m, sd };
}

/** Bezugswerte 1991–2020 (aus der DWD-Reihe berechnet). */
export const BEZUG = (() => {
  const p = mittelUndSd(NIEDERSCHLAG, 1991, 2020);
  const t = mittelUndSd(TEMPERATUR, 1991, 2020);
  return {
    niederschlagSommer: p.m, niederschlagSommerSd: p.sd, temperaturSommer: t.m, temperaturSommerSd: t.sd,
    niederschlagSommer1961: mittelUndSd(NIEDERSCHLAG, 1961, 1990).m,
    temperaturSommer1961: mittelUndSd(TEMPERATUR, 1961, 1990).m,
  };
})();

/** Erstes und letztes Jahr der historischen Reihe. */
export const REIHE_JAHRE = [Math.min(...NIEDERSCHLAG.keys()), Math.max(...NIEDERSCHLAG.keys())];

/**
 * Hitze-Trocken-Index: max(0, −zN) + max(0, zT), z-Werte gegen 1991–2020 (Spielannahme hti-gewichte).
 * 0 = normal oder feucht-kühl; die Dürresommer 2003, 2018, 2019, 2022 liegen über 3.
 */
export function hti(niederschlagSommer, temperaturSommer) {
  const [gN, gT] = annahme('hti-gewichte');
  const zN = (niederschlagSommer - BEZUG.niederschlagSommer) / BEZUG.niederschlagSommerSd;
  const zT = (temperaturSommer - BEZUG.temperaturSommer) / BEZUG.temperaturSommerSd;
  return gN * Math.max(0, -zN) + gT * Math.max(0, zT);
}

/** Größter HTI der beobachteten DWD-Reihe (eigene Rechnung aus der Reihe; 2018). */
export const HTI_HISTORISCH_MAX = (() => {
  let m = 0;
  for (const j of NIEDERSCHLAG.keys()) m = Math.max(m, hti(NIEDERSCHLAG.get(j), TEMPERATUR.get(j)));
  return m;
})();

/**
 * HTI für die Gefahrenmodelle (Käfer, Dürre, Brand): nach Spielannahme gefahren-hti-deckel auf das
 * beobachtete Maximum begrenzt, damit Zukunftsszenarien nicht über den Kalibrierbereich hinaus extrapolieren.
 */
export function htiGefahr(h) {
  return annahme('gefahren-hti-deckel') === 'historisches-maximum' ? Math.min(h, HTI_HISTORISCH_MAX) : h;
}

/** Beobachtetes Witterungsjahr aus der DWD-Reihe (1961 bis zum letzten Sommer der Reihe). */
export function witterungHistorisch(jahr) {
  if (!NIEDERSCHLAG.has(jahr)) throw new Error(`Kein DWD-Sommer für ${jahr} in der Reihe`);
  const n = NIEDERSCHLAG.get(jahr);
  const t = TEMPERATUR.get(jahr);
  return { jahr, niederschlagSommer: n, temperaturSommer: t, hti: hti(n, t), herkunft: `DWD ${jahr}` };
}

/** Ergänzt ein Witterungsjahr um fehlende Größen (HTI, Sommertemperatur). */
export function normalisiereWitterung(w) {
  if (!w || typeof w !== 'object') throw new Error('Witterungsjahr fehlt');
  const out = { ...w };
  if (out.temperaturSommer == null) out.temperaturSommer = BEZUG.temperaturSommer;
  if (out.hti == null) {
    if (out.niederschlagSommer == null) throw new Error('Witterungsjahr braucht hti oder niederschlagSommer');
    out.hti = hti(out.niederschlagSommer, out.temperaturSommer);
  }
  if (!(out.hti >= 0)) throw new Error('HTI muss ≥ 0 sein');
  return out;
}

/** Temperaturabstand der Höhenstufe zum Landesmittel (K), Spielannahme temperatur-offset-hoehenstufe. */
export function temperaturOffset(hoehenstufe = 'planar_kollin') {
  const z = annahme('temperatur-offset-hoehenstufe')[hoehenstufe];
  if (z === undefined) throw new Error(`unbekannte Höhenstufe: ${hoehenstufe}`);
  if (z === null) return 0;
  return wert(z.kennung) - wert(z.bezug);
}

/**
 * Buchdrucker-Generationen eines Jahres. Mit Gradtagen nach PHENIPS (Befallsbeginn und Generation),
 * sonst aus der Sommertemperatur (Spielannahme generationen-bezug). Begrenzt auf 1 bis 3.
 */
export function generationen(witterung, offsetK = 0) {
  const [gMin, gMax] = [1, 3];
  let g;
  if (witterung.gradtage != null) {
    g = (witterung.gradtage - wert('buchdrucker-gradtage-befallsbeginn')) / wert('buchdrucker-gradtage-generation');
  } else {
    const b = annahme('generationen-bezug');
    const t3 = TEMPERATUR.get(b.jahr_mit_drei_generationen);
    const t = witterung.temperaturSommer + offsetK;
    g = b.generationen_bei_mittel_1991_2020 + (t - BEZUG.temperaturSommer) / (t3 - BEZUG.temperaturSommer);
  }
  return Math.min(gMax, Math.max(gMin, g));
}

/**
 * Witterungsgenerator: zieht einen beobachteten Sommer der Periode des Schwierigkeitsgrads (mit Zurücklegen)
 * und verschiebt ihn im Pfad Klimakrise nach der RCP8.5-Projektion (linear wachsend, Spielannahmen
 * witterung-perioden, klimakrise-rampe, klima-sommerdelta-aus-jahresdelta).
 * @param {number} jahr Spieljahr
 * @param {object} grad Schwierigkeitsgrad (siehe schwierigkeit.js)
 * @param {() => number} zufall
 */
export function erzeugeWitterung(jahr, grad, zufall) {
  if (typeof zufall !== 'function') throw new Error('erzeugeWitterung braucht eine Zufallsfunktion');
  const [von, bis] = annahme('witterung-perioden')[grad.klima];
  const j = von + Math.min(bis - von, Math.floor(zufall() * (bis - von + 1)));
  let n = NIEDERSCHLAG.get(j);
  let t = TEMPERATUR.get(j);
  if (grad.klimaVerschiebung) {
    const [r0, r1] = annahme('klimakrise-rampe');
    const anteil = Math.min(1, Math.max(0, (jahr - r0) / (r1 - r0)));
    // Ziel: Mittel 1961–1990 plus Projektion; die gezogenen Sommer behalten ihre Abweichung vom Mittel ihrer Periode.
    const zielT = BEZUG.temperaturSommer1961 + wert('geo-proj-mdl-rcp85-temp-2071-2100') * annahme('klima-sommerdelta-aus-jahresdelta');
    const zielN = BEZUG.niederschlagSommer1961 * (1 + wert('geo-proj-mdl-rcp85-nieder-sommer-2071-2100') / 100);
    t += anteil * (zielT - BEZUG.temperaturSommer);
    n *= 1 + anteil * (zielN / BEZUG.niederschlagSommer - 1);
  }
  return { jahr, niederschlagSommer: n, temperaturSommer: t, hti: hti(n, t), herkunft: `Sommer ${j}${grad.klimaVerschiebung ? ' verschoben' : ''}` };
}
