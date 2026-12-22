// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Mastregel (Buche, Eiche). Mast ist ein regional einheitliches Zufallsereignis je Art (sa-mast-markov):
// nach einer Mast im Folgejahr keine erneute Mast, sonst die Wahrscheinlichkeit q = 1/(T − 1) mit dem mittleren
// Mastabstand T. Die Mast eines Herbstes wirkt im folgenden Jahresschritt auf die Ansamung (sa-mast-folgejahr):
// Faktor T_Bezug im Jahr nach einer Mast, sonst 0 (sa-mast-ansamung). Ohne Mastangabe rechnet der Kern wie bisher
// mit der mittleren Ansamung.
// Zahlen: Parametersatz (mast_buche_intervall_heute, mast_buche_intervall_historisch, mast_eiche_intervall),
// Spielannahmen in annahmen.json.

import { wert, spanne, annahme } from './zahlen.js';

/** Artengruppen mit Mastregel (sa-mast-arten). */
export function mastArten() {
  return annahme('sa-mast-arten');
}

/**
 * Mittlerer Mastabstand T (Jahre) einer Art im gewählten Regime.
 * Buche: 'heute' (Standard, Sachsen-Anhalt 1991–2024), 'historisch' (1839–1987, Mitte der Spanne) oder eine Zahl.
 * Eiche: Europa-Mittel (Mitte der Spanne) oder eine Zahl.
 */
export function mastAbstand(art, regime = 'heute') {
  if (typeof regime === 'number') {
    if (!(regime >= 1)) throw new Error('mastAbstand: Abstand muss mindestens 1 Jahr sein');
    return regime;
  }
  if (art === 'buche') {
    if (regime === 'heute') return wert('mast_buche_intervall_heute');
    if (regime === 'historisch') return wert('mast_buche_intervall_historisch');
    throw new Error(`mastAbstand: unbekanntes Regime ${regime}`);
  }
  if (art === 'eiche') return wert('mast_eiche_intervall');
  throw new Error(`mastAbstand: keine Mastregel für ${art}`);
}

/** Bezugsabstand der Kalibrierung (heutiges Regime), aus dem der Ansamungsfaktor im Mastfolgejahr folgt. */
export function mastBezugsabstand(art) {
  return mastAbstand(art, 'heute');
}

/**
 * Wahrscheinlichkeit einer Mast im Jahr t, wenn im Vorjahr (vorjahrMast) Mast war oder nicht (sa-mast-markov).
 * @param {number} T mittlerer Mastabstand (Jahre)
 */
export function mastWahrscheinlichkeit(T, vorjahrMast) {
  if (vorjahrMast) return annahme('sa-mast-markov');
  return T <= 2 ? 1 : 1 / (T - 1);
}

/** Langjähriger Anteil der Mastjahre bei Abstand T (= 1/T bei der Form aus sa-mast-markov mit 0 nach Mast). */
export function mastAnteil(T) {
  const p0 = mastWahrscheinlichkeit(T, false);
  const p1 = mastWahrscheinlichkeit(T, true);
  return p0 / (1 + p0 - p1);
}

/**
 * Zieht die Mast eines Jahres für alle Mastarten (regional einheitlich, also einmal je Region und Jahr aufrufen).
 * @param {object} zustand { buche: bool, eiche: bool } Mast des Vorjahrs (fehlt sie: keine Mast)
 * @param {() => number} zufall Zufallsfunktion mit Werten in [0, 1); je Art genau ein Zufallswert
 * @param {object} [o] { regime: { buche: 'heute' | 'historisch' | Zahl, eiche: Zahl } }
 * @returns {{ [art]: boolean }} Mast in diesem Jahr je Art
 */
export function zieheMast(zustand, zufall, o = {}) {
  if (typeof zufall !== 'function') throw new Error('zieheMast braucht eine Zufallsfunktion');
  const out = {};
  for (const art of mastArten()) {
    const T = mastAbstand(art, o.regime?.[art] ?? 'heute');
    const p = mastWahrscheinlichkeit(T, !!zustand?.[art]);
    out[art] = zufall() < p;
  }
  return out;
}

/**
 * Faktoren je Art auf die Ansamung im Jahr nach der übergebenen Mast (sa-mast-ansamung):
 * Mastarten T_Bezug bei Mast, sonst 0; Arten ohne Mastregel 1. Ohne Mastangabe (null) alle 1.
 * @param {{ [art]: boolean } | null} mastVorjahr
 */
export function mastAnsamungsfaktoren(mastVorjahr, arten) {
  const f = {};
  for (const a of arten) f[a] = 1;
  if (!mastVorjahr) return f;
  for (const a of mastArten()) {
    if (!(a in f)) continue;
    f[a] = mastVorjahr[a] ? mastBezugsabstand(a) : 0;
  }
  return f;
}

/** Spanne des Mastabstands (für Anzeigen und Prüfungen). */
export function mastAbstandSpanne(art) {
  if (art === 'buche') return spanne('mast_buche_intervall_historisch');
  if (art === 'eiche') return spanne('mast_eiche_intervall');
  throw new Error(`mastAbstandSpanne: keine Mastregel für ${art}`);
}
