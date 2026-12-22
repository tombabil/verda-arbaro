// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Wolf und Luchs als wählbare Annahme (sa-praedation-stufen). Die Wirkung großer Beutegreifer auf das
// Schalenwild ist für Thüringen nicht untersucht und teils umstritten; das Modul rechnet sie deshalb nur,
// wenn das Spiel eine Stufe wählt, und gibt immer die Spanne niedrig–hoch mit zurück.
//
//   Wolf:  Risse je 100 ha und Jahr  R = d_Wolf/100 · r · s_a       (d Wölfe je 100 km², r Risse je Wolf)
//          Stückanteil s_a ∝ Biomasseanteil_a / Körpermasse_a      (sa-praedation-wolf-stueckanteil)
//   Luchs: Risse je 100 ha und Jahr  R = 100 / (F · 100) · 365 / t   (F Fläche je Luchs in km², t Tage je Reh)
//   Rate je Art  π_a = min(0,9; R_a / D_a)                          (D Frühjahrsdichte, Stück je 100 ha)
//
// Die Raten gehen als `praedation: { wolf: {art: π}, luchs: {art: π} }` in wildJahr ein.

import { PARAMETER, WILDARTEN } from './parameter.js';

/** Wählbare Stufen (Index in die Spanne: niedrig = Untergrenze, mittel = Mitte, hoch = Obergrenze). */
export const PRAEDATIONSSTUFEN = ['keine', 'niedrig', 'mittel', 'hoch'];

const OBERGRENZE = 0.9; // wie in wildJahr: Prädation höchstens 90 % je Jahr

function ausSpanne([lo, hi], stufe) {
  if (stufe === 'niedrig') return lo;
  if (stufe === 'hoch') return hi;
  if (stufe === 'mittel') return (lo + hi) / 2;
  throw new Error(`Wildmodul: unbekannte Prädationsstufe ${stufe}`);
}

/**
 * Stückanteile der Wolfsrisse je Wildart für die vorhandenen Arten (Summe 1).
 * @param {object} vorhanden { art: boolean }
 */
export function wolfStueckanteile(vorhanden = {}, P = PARAMETER) {
  const w = P.praedation.wolf;
  const bio = { ...w.biomasse };
  const rest = Math.max(0, w.huftieranteil - (bio.reh + bio.schwarz + bio.rot));
  const weitere = ['dam', 'muffel'].filter((a) => vorhanden[a]);
  for (const a of weitere) bio[a] = rest / weitere.length;
  const roh = {};
  let summe = 0;
  for (const a of WILDARTEN) {
    if (!vorhanden[a] || !(bio[a] > 0)) continue;
    roh[a] = bio[a] / P.arten[a].koerpermasse;
    summe += roh[a];
  }
  const s = {};
  for (const a of WILDARTEN) s[a] = summe > 0 && roh[a] ? roh[a] / summe : 0;
  return s;
}

/** Wolfsrisse je 100 ha und Jahr je Art für eine Stufe. */
export function wolfRisse(stufe, vorhanden, P = PARAMETER) {
  const out = Object.fromEntries(WILDARTEN.map((a) => [a, 0]));
  if (!stufe || stufe === 'keine') return out;
  const w = P.praedation.wolf;
  const woelfeJe100ha = ausSpanne(w.dichte, stufe) / 100; // 100 km² = 10 000 ha
  const anteile = wolfStueckanteile(vorhanden, P);
  for (const a of WILDARTEN) out[a] = woelfeJe100ha * w.rissrateJahr * anteile[a];
  return out;
}

/** Luchsrisse je 100 ha und Jahr (nur Reh belegt) für eine Stufe. */
export function luchsRisse(stufe, P = PARAMETER) {
  const out = Object.fromEntries(WILDARTEN.map((a) => [a, 0]));
  if (!stufe || stufe === 'keine') return out;
  const l = P.praedation.luchs;
  const [kurz, lang] = l.rissintervallReh;
  const tage = stufe === 'niedrig' ? lang : stufe === 'hoch' ? kurz : ausSpanne([kurz, lang], 'mittel');
  const luchseJe100ha = 1 / l.flaecheJeTierKm2; // 1 km² = 100 ha
  out.reh = luchseJe100ha * 365 / tage;
  return out;
}

/**
 * Prädationsraten je Art aus Stufen und Dichten.
 * @param {object} o
 * @param {'keine'|'niedrig'|'mittel'|'hoch'} [o.wolf]
 * @param {'keine'|'niedrig'|'mittel'|'hoch'} [o.luchs]
 * @param {object} o.dichte Frühjahrsdichte je Art (Stück/100 ha)
 * @returns {{ wolf: object, luchs: object, risse: object, spanne: object, status: string, kennungen: string[] }}
 */
export function praedationsraten(o, P = PARAMETER) {
  const d = o.dichte || {};
  const vorhanden = Object.fromEntries(WILDARTEN.map((a) => [a, (d[a] || 0) > 0]));
  const rate = (risse) => Object.fromEntries(WILDARTEN.map((a) => [a, (d[a] || 0) > 0 ? Math.min(OBERGRENZE, risse[a] / d[a]) : 0]));
  const rw = wolfRisse(o.wolf, vorhanden, P);
  const rl = luchsRisse(o.luchs, P);
  const spanne = {};
  for (const [tier, f] of [['wolf', (s) => wolfRisse(s, vorhanden, P)], ['luchs', (s) => luchsRisse(s, P)]]) {
    const lo = rate(f('niedrig'));
    const hi = rate(f('hoch'));
    spanne[tier] = Object.fromEntries(WILDARTEN.map((a) => [a, [lo[a], hi[a]]]));
  }
  return {
    wolf: rate(rw),
    luchs: rate(rl),
    risse: { wolf: rw, luchs: rl },
    spanne,
    status: 'spielannahme',
    kennungen: ['sa-praedation-stufen', 'sa-praedation-wolf-stueckanteil', 'sa-praedation-luchs-flaeche-je-tier',
      'wo-eu-dichte', 'wo-oeko-rissrate-jahr', 'rn-luchs-rissintervall-reh'],
  };
}

/**
 * Prüfsteine der Wolfsprädation: Anteil des Wolfs an der Sterblichkeit (Lausitz rund 10 %) und Verhältnis
 * Jagd- zu Wolfsverlusten (Italien 8–9 : 1) aus Strecken und Rissen je 100 ha.
 */
export function wolfPruefsteine(risse, strecke, P = PARAMETER) {
  const sr = Object.values(risse).reduce((s, x) => s + x, 0);
  const ss = Object.values(strecke).reduce((s, x) => s + x, 0);
  const verhaeltnis = {};
  for (const a of WILDARTEN) verhaeltnis[a] = risse[a] > 0 ? (strecke[a] || 0) / risse[a] : null;
  return {
    anteilWolfAnSterblichkeit: sr + ss > 0 ? sr / (sr + ss) : 0,
    sollAnteil: P.praedation.wolf.anteilMortalitaetLausitz,
    jagdZuWolf: verhaeltnis,
    sollJagdZuWolf: P.praedation.wolf.jagdZuWolf,
  };
}

/** Faktor auf die Verbissrate durch räumliche Verlagerung im Wolfsterritorium (sa-praedation-wolf-verbiss-verlagerung). */
export function wolfVerbissFaktor(lage, P = PARAMETER) {
  if (!lage || lage === 'keine') return 1;
  const w = P.praedation.wolf;
  const r = Math.log(1 - w.verbissKerngebiet) / Math.log(1 - w.verbissTerritoriumUebrig);
  if (lage === 'kerngebiet') return r;
  if (lage === 'ausweichgebiet') return 1 / r;
  throw new Error(`Wildmodul: unbekannte Wolfslage ${lage}`);
}
