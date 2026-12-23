// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Witterungsjahr: Schnittstelle für einen Klimapfad, historische DWD-Reihe und einfacher Generator.
//
// Witterungsjahr (Eingabe aller Ereignisse):
//   { jahr, niederschlagSommer /* mm, Juni–August, Flächenmittel Thüringen */,
//     temperaturSommer /* °C, Juni–August */, hti? /* Hitze-Trocken-Index, wird sonst berechnet */,
//     gradtage? /* Wärmesumme des Tagesmittels über 8,3 °C ab 1. April, für PHENIPS */,
//     generationenJeStufe? /* fertig gerechnete Generationen je Höhenstufe aus Tageswetter (tageswetter.js) */,
//     braendeJe1000Ha? /* Zahl der Brände je Höhenstufe aus dem Brandwetter (brandzahl.js) */ }
// Wer nur einen Trockenheitsindex hat, übergibt { jahr, hti } (Sommertemperatur dann = Mittel 1991–2020).

import { reihe, wert, annahme } from './kennzahlen.js';
import { klimapfadDelta } from './klimapfade.js';
import { schwierigkeit } from './schwierigkeit.js';
import { buchdruckerPhaenologie } from './phaenologie.js';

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
 * Buchdrucker-Generationen eines Jahres, vier Wege nach Genauigkeit:
 *  0. witterung.generationenJeStufe: vorab aus dem Tageswetter jeder Höhenstufe gerechnet (käferseitig nur Zahlen, so
 *     bleiben Spielstände klein); ohne Höhenstufe oder mit eigenem Temperaturabstand linear zwischen den Stufen;
 *  1. witterung.tage (Tageswerte, Stand 5): vereinfachtes PHENIPS mit Schwärm- und Befallsschwelle, Flugschwelle,
 *     Geschwisterbrut und Winterruhe nach Tageslänge (phaenologie.js); zählt `wirksam` (fertige + begonnene);
 *  2. witterung.gradtage (Tagesmittel): (Gradtage − Tagesmittelsumme bis zum Befallsbeginn) ÷ Gradtage je Generation
 *     (PHENIPS, ohne Winterruhe). Die Schwelle 140,3 gilt für Tageshöchstwerte; bis dahin sind in Tagesmitteln erst
 *     rund 45 Gradtage aufgelaufen (Spielannahme gradtage-tagesmittel-bis-befall);
 *  3. sonst aus der Sommertemperatur (Spielannahme generationen-bezug).
 * Begrenzt auf 1 bis 3.
 */
export function generationen(witterung, offsetK = 0, hoehenstufe = null) {
  const [gMin, gMax] = [1, 3];
  let g;
  if (witterung.generationenJeStufe) {
    g = generationenDerStufe(witterung.generationenJeStufe, offsetK, hoehenstufe);
  } else if (Array.isArray(witterung.tage) && witterung.tage.length) {
    g = buchdruckerPhaenologie(witterung.tage, { offsetK, hoehenstufe: hoehenstufe ?? 'planar_kollin' }).generationen.wirksam;
  } else if (witterung.gradtage != null) {
    g = (witterung.gradtage - annahme('gradtage-tagesmittel-bis-befall')) / wert('buchdrucker-gradtage-generation');
  } else {
    const b = annahme('generationen-bezug');
    const t3 = TEMPERATUR.get(b.jahr_mit_drei_generationen);
    const t = witterung.temperaturSommer + offsetK;
    g = b.generationen_bei_mittel_1991_2020 + (t - BEZUG.temperaturSommer) / (t3 - BEZUG.temperaturSommer);
  }
  return Math.min(gMax, Math.max(gMin, g));
}

const STUFENFOLGE = ['planar_kollin', 'submontan', 'montan'];

/** Generationen aus den Stufenwerten: genau die Stufe, sonst linear über den Temperaturabstand der Stufen. */
function generationenDerStufe(gs, offsetK, hoehenstufe) {
  if (hoehenstufe && gs[hoehenstufe] != null && Math.abs(offsetK - temperaturOffset(hoehenstufe)) < 1e-9) return gs[hoehenstufe];
  const p = STUFENFOLGE.filter((k) => gs[k] != null).map((k) => [temperaturOffset(k), gs[k]]).sort((a, b) => a[0] - b[0]);
  if (!p.length) throw new Error('generationenJeStufe ohne Stufenwerte');
  if (offsetK <= p[0][0]) return p[0][1];
  for (let i = 1; i < p.length; i++) {
    if (offsetK <= p[i][0]) return p[i - 1][1] + (p[i][1] - p[i - 1][1]) * (offsetK - p[i - 1][0]) / (p[i][0] - p[i - 1][0]);
  }
  return p.at(-1)[1];
}

/** Mittel von Sommertemperatur und -niederschlag einer Periode der DWD-Reihe. */
export function periodenMittel(von, bis) {
  return { temperaturSommer: mittelUndSd(TEMPERATUR, von, bis).m, niederschlagSommer: mittelUndSd(NIEDERSCHLAG, von, bis).m };
}

/**
 * Witterungsgenerator: zieht einen beobachteten Sommer der Periode des Schwierigkeitsgrads (mit Zurücklegen)
 * und verschiebt ihn nach dem Klimapfad (klimapfade.js). Stand 5: Der Pfad ist eine eigene Rahmenbedingung;
 * ohne Angabe gilt der Pfad des Schwierigkeitsgrads (Spielannahme klimapfad-grade: Lehrjahre und Realistisch
 * „keiner“, Klimakrise „stark“). Ziel ist das Mittel 1991–2020 plus Pfadänderung; der gezogene Sommer behält
 * seine Abweichung vom Mittel seiner Periode (Temperatur additiv, Niederschlag als Verhältnis). Vorher (bis
 * Stand 4) verschob nur Klimakrise, linear 2026 → 2085 auf Mittel 1961–1990 + 4,3 K und −25 % Sommerniederschlag
 * (MDK, RCP8.5; nach der Wissensbasis umstritten und nur noch oberer Prüfwert).
 * @param {number} jahr Spieljahr
 * @param {object|string} grad Schwierigkeitsgrad (siehe schwierigkeit.js)
 * @param {() => number} zufall
 * @param {object} [o] { klimapfad: 'keiner'|'schwach'|'mittel'|'stark', lage: 'unten'|'wert'|'oben' }
 */
export function erzeugeWitterung(jahr, grad, zufall, o = {}) {
  if (typeof zufall !== 'function') throw new Error('erzeugeWitterung braucht eine Zufallsfunktion');
  const g = schwierigkeit(grad);
  const [von, bis] = annahme('witterung-perioden')[g.klima];
  const j = von + Math.min(bis - von, Math.floor(zufall() * (bis - von + 1)));
  let n = NIEDERSCHLAG.get(j);
  let t = TEMPERATUR.get(j);
  const pfad = o.klimapfad ?? g.klimapfad ?? 'keiner';
  const lage = o.lage ?? g.raten ?? 'wert';
  let delta = null;
  if (pfad !== 'keiner') {
    delta = klimapfadDelta(pfad, jahr, lage);
    const p = periodenMittel(von, bis);
    const zielT = BEZUG.temperaturSommer + delta.temperatur * annahme('klima-sommerdelta-aus-jahresdelta');
    const zielN = BEZUG.niederschlagSommer * (1 + delta.niederschlagSommer / 100);
    t += zielT - p.temperaturSommer;
    n *= zielN / p.niederschlagSommer;
  }
  return {
    jahr, niederschlagSommer: n, temperaturSommer: t, hti: hti(n, t), klimapfad: pfad,
    ...(delta ? { klimaDelta: { temperatur: delta.temperatur, niederschlagSommer: delta.niederschlagSommer, lage } } : {}),
    herkunft: `Sommer ${j}${delta ? ` verschoben (Pfad ${pfad})` : ''}`,
  };
}
