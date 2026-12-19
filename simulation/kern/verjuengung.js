// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Verjüngungsschicht unterhalb der Derbholzschwelle: Kohorten je Art × Höhenklasse.
// Jedes Jahr: Ansamung in die unterste Klasse, Überleben nach Bodenlicht,
// Aufstieg mit dem Anteil Höhenzuwachs/Klassenbreite, aus der obersten Klasse
// Einwuchs in die Baumliste. Parameter: koeffizienten.json → verjuengung.

import { KOEFFIZIENTEN as K, ARTEN } from './arten.js';

const V = K.verjuengung;
export const HOEHENKLASSEN = V.hoehenklassen_m;
const H_SCHWELLE = V.ansamung_kalibrierung.hoehe_derbholzschwelle_m_annahme;

/** Leere Verjüngungsschicht. */
export function leereVerjuengung() {
  const v = {};
  for (const a of ARTEN) v[a] = HOEHENKLASSEN.map(() => ({ n: 0, alter: 0 }));
  return v;
}

/** Höhenzuwachs (m/a) nach Ligot u. a.: iH = b·√H/(1 + exp(1 - L/c)), H in cm, iH in cm/a. */
export function hoehenzuwachs(art, licht, h) {
  const lz = V.ligot[V.ligot_zuordnung[art]];
  return (lz.b * Math.sqrt(h * 100)) / (1 + Math.exp(1 - licht / lz.c)) / 100;
}

/** Jährliche Sterberate der Verjüngung in Abhängigkeit vom Bodenlicht (%). */
export function sterberate(art, licht) {
  const mS = V.schattensterben_je_jahr[V.schattensterben_zuordnung[art]];
  const komp = V.kompensation_licht_prozent[V.kompensation_zuordnung[art]];
  const voll = V.licht_volle_ueberlebensrate_prozent;
  const m0 = V.sterben_bei_vollem_licht_je_jahr;
  if (licht <= komp) return Math.min(0.5, (mS * komp) / Math.max(licht, komp / 2));
  if (licht >= voll) return m0;
  return mS + ((m0 - mS) * (licht - komp)) / (voll - komp);
}

/** Artenanteile der Ansamung: alpha·örtlicher Grundflächenanteil + (1 - alpha)·Hintergrund. */
export function ansamungsanteile(anteileOrt, hintergrund) {
  const m = K.einwuchs.modelle.artenmischung;
  const q = hintergrund || m.hintergrund_q;
  let summeQ = 0;
  for (const a of ARTEN) summeQ += q[a] || 0;
  let summeOrt = 0;
  for (const a of ARTEN) summeOrt += anteileOrt[a] || 0;
  const alpha = summeOrt > 0 ? m.alpha_oertlich : 0;
  const p = {};
  for (const a of ARTEN) {
    const ort = summeOrt > 0 ? (anteileOrt[a] || 0) / summeOrt : 0;
    p[a] = alpha * ort + (1 - alpha) * ((q[a] || 0) / summeQ);
  }
  return p;
}

/**
 * Ein Jahr Verjüngungsschicht. Gibt die Zahl der Pflanzen je ha und Art zurück,
 * die die Derbholzschwelle erreichen (Einwuchs), mit ihrem mittleren Alter.
 * @param {object} verj Verjüngungsschicht (wird verändert)
 * @param {number} licht Bodenlicht in %
 * @param {object} anteile Artenanteile der Ansamung (Summe 1)
 * @param {number} ansamung Pflanzen je ha und Jahr in die unterste Klasse
 */
export function verjuengungsJahr(verj, licht, anteile, ansamung) {
  const einwuchs = {};
  for (const a of ARTEN) {
    const klassen = verj[a];
    const m = sterberate(a, licht);
    let zufluss = { n: ansamung * (anteile[a] || 0), alter: 0 };
    for (let k = 0; k < klassen.length; k++) {
      const [lo, hiRoh] = HOEHENKLASSEN[k];
      const hi = hiRoh == null ? H_SCHWELLE : hiRoh;
      const kl = klassen[k];
      const ueberlebt = kl.n * (1 - m);
      const auf = Math.min(1, hoehenzuwachs(a, licht, (lo + hi) / 2) / (hi - lo));
      const aufsteiger = ueberlebt * auf;
      const bleiben = ueberlebt - aufsteiger;
      const alterAlt = kl.alter + 1;
      const nNeu = bleiben + zufluss.n;
      kl.alter = nNeu > 0 ? (bleiben * alterAlt + zufluss.n * zufluss.alter) / nNeu : 0;
      kl.n = nNeu;
      zufluss = { n: aufsteiger, alter: alterAlt };
    }
    einwuchs[a] = zufluss;
  }
  return einwuchs;
}

/** Pflanzen je ha und Art in der Verjüngungsschicht (alle Klassen). */
export function verjuengungSumme(verj) {
  const s = {};
  for (const a of ARTEN) s[a] = verj[a].reduce((t, k) => t + k.n, 0);
  return s;
}

/**
 * Setzt die Verjüngungsschicht auf den Gleichgewichtszustand bei gegebenem Licht, Artenanteilen und
 * Ansamung (für Startbestände, deren Verjüngung nicht bekannt ist). Je Klasse gilt im Gleichgewicht
 * n = Zufluss/(1 - (1 - m)(1 - p)); das Alter ist die Summe der mittleren Verweildauern der unteren
 * Klassen plus die halbe Verweildauer der eigenen Klasse.
 */
export function verjuengungGleichgewicht(verj, licht, anteile, ansamung) {
  for (const a of ARTEN) {
    const m = sterberate(a, licht);
    let zufluss = ansamung * (anteile[a] || 0);
    let alter = 0;
    for (let k = 0; k < HOEHENKLASSEN.length; k++) {
      const [lo, hiRoh] = HOEHENKLASSEN[k];
      const hi = hiRoh == null ? H_SCHWELLE : hiRoh;
      const p = Math.min(1, hoehenzuwachs(a, licht, (lo + hi) / 2) / (hi - lo));
      const verweil = 1 / (1 - (1 - m) * (1 - p));
      const n = zufluss * verweil;
      verj[a][k] = { n, alter: alter + verweil / 2 };
      alter += verweil;
      zufluss = n * (1 - m) * p;
    }
  }
  return verj;
}
