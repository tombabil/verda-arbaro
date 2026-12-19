// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Szenarien als Daten (JSON) und ihre Auslegung: Stammdaten des Betriebs und Pläne als Liste von Aktionen
// mit den Jahren, in denen sie gelten (Liste [1, 8], oder { ab, alle, bis }).

import wenigeHektar from './wenige-hektar.json' with { type: 'json' };
import kleineEigenjagd from './kleine-eigenjagd.json' with { type: 'json' };
import { lauf } from '../index.js';

export const SZENARIEN = {
  [wenigeHektar.id]: wenigeHektar,
  [kleineEigenjagd.id]: kleineEigenjagd,
};

/** Aktionsschlüssel der Szenariodaten → Feld des Jahresplans. */
const FELDER = {
  eingriff: 'eingriffe',
  pflanzung: 'pflanzungen',
  zaun: 'zaun',
  zaunAbbau: 'zaunAbbau',
  einzelschutz: 'einzelschutz',
  massnahme: 'massnahmen',
  foerderantrag: 'foerderantraege',
};

/** Gilt eine Jahresangabe im Laufjahr t (1 = erstes Jahr)? */
export function giltIn(jahre, t) {
  if (Array.isArray(jahre)) return jahre.includes(t);
  if (typeof jahre === 'number') return jahre === t;
  if (jahre && typeof jahre === 'object') {
    const ab = jahre.ab ?? 1;
    if (t < ab || (jahre.bis != null && t > jahre.bis)) return false;
    return (t - ab) % (jahre.alle ?? 1) === 0;
  }
  return false;
}

/** Jahresplan für das Laufjahr t aus den Plandaten. */
export function planFuerJahr(planDaten, t) {
  const plan = { aufarbeitung: planDaten.aufarbeitung ?? false };
  if (planDaten.abschuss) plan.abschuss = planDaten.abschuss;
  for (const a of planDaten.aktionen || []) {
    if (!giltIn(a.jahre, t)) continue;
    for (const [k, feld] of Object.entries(FELDER)) {
      if (a[k]) (plan[feld] ??= []).push(a[k]);
    }
    if (a.abschuss) plan.abschuss = a.abschuss;
  }
  return plan;
}

/**
 * Lauf eines Szenarios mit einem Plan.
 * @param {string} id Szenario
 * @param {string} planName Schlüssel unter plaene
 * @param {{ startwert?: number, jahre?: number, optionen?: object }} [o]
 */
export function laufSzenario(id, planName, o = {}) {
  const s = SZENARIEN[id];
  if (!s) throw new Error(`unbekanntes Szenario ${id}`);
  const p = s.plaene[planName];
  if (!p) throw new Error(`Szenario ${id}: unbekannter Plan ${planName}`);
  const def = { ...s.betrieb, optionen: { ...(s.betrieb.optionen || {}), ...(o.optionen || {}) } };
  return lauf(def, (t) => planFuerJahr(p, t), { jahre: o.jahre ?? s.jahre, startwert: o.startwert ?? 1 });
}
