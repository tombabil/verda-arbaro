// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Gemeinsame Hilfen: Volumen, Abgangsliste, Bestandesgrößen. Das Modul verändert den Bestand nie;
// es führt eine Liste "rest" (verbleibende Stämme/ha je Baumdatensatz), damit mehrere Ursachen
// im selben Jahr nicht mehr Stämme entnehmen, als vorhanden sind.

import { annahme } from './kennzahlen.js';

export const EINZELBAUM = 1 + 1e-9;

export function kreisflaeche(d) {
  return (Math.PI / 4) * (d / 100) ** 2;
}

/** Volumenfunktion: vom Aufrufer (Kern) oder Notbehelf mit Formzahl-Ersatz (Spielannahme). */
export function volumenFunktion(optionen = {}) {
  if (typeof optionen.volumen === 'function') return optionen.volumen;
  const f = annahme('formzahl-ersatz');
  return (art, d, h) => (d >= 7 && h > 1.3 ? f * kreisflaeche(d) * h : 0);
}

/** Baumliste stabil nach id sortiert (Determinismus unabhängig von der Reihenfolge im Bestand). */
export function sortiert(baeume) {
  return [...baeume].sort((a, b) => a.id - b.id);
}

/** Neue Restliste { id: n }. */
export function restListe(baeume) {
  const r = new Map();
  for (const b of baeume) r.set(b.id, b.n);
  return r;
}

/**
 * Entscheidet über einen Abgang mit Wahrscheinlichkeit p. Einzelbaum-Datensätze (n·F ≤ 1) sterben ganz
 * oder gar nicht (ein Zufallswert), Datensätze mit mehr Stämmen anteilig (kein Zufallswert), wie im Kern.
 * Gibt den Abgang zurück oder null und verringert rest.
 */
export function abgang({ baum, p, flaeche, zufall, rest, ursache, schadform = null, vol }) {
  const n0 = rest.get(baum.id) ?? 0;
  if (n0 <= 0) return null;
  const pp = Math.min(1, Math.max(0, p));
  let n = 0;
  if (baum.n * flaeche <= EINZELBAUM) {
    const u = zufall();
    if (pp > 0 && u < pp) n = n0;
  } else {
    n = n0 * pp;
  }
  if (!(n > 0)) return null;
  rest.set(baum.id, n0 - n);
  const v = vol(baum.art, baum.bhd, baum.hoehe);
  return {
    id: baum.id, art: baum.art, n, anteil: n / baum.n, ganz: n0 - n <= 1e-12,
    ursache, schadform, volumen: v * n,
  };
}

/** Grundflächenanteile je Art und Oberhöhe (100 stärkste Stämme je ha). */
export function bestandsgroessen(baeume) {
  let G = 0;
  const gArt = {};
  for (const b of baeume) {
    const g = kreisflaeche(b.bhd) * b.n;
    G += g;
    gArt[b.art] = (gArt[b.art] || 0) + g;
  }
  const anteile = {};
  for (const a of Object.keys(gArt)) anteile[a] = G > 0 ? gArt[a] / G : 0;
  const s = [...baeume].sort((a, b) => b.bhd - a.bhd || a.id - b.id);
  let n = 0;
  let h = 0;
  for (const b of s) {
    const t = Math.min(b.n, 100 - n);
    if (t <= 0) break;
    n += t;
    h += t * b.hoehe;
  }
  return { G, anteile, oberhoehe: n > 0 ? h / n : 0 };
}

export function begrenze(x, a, b) {
  return Math.min(b, Math.max(a, x));
}

function lnGamma(x) {
  // Lanczos-Näherung (g = 7, n = 9)
  const c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059,
    12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  if (x < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * x)) - lnGamma(1 - x);
  const y = x - 1;
  let a = c[0];
  const t = y + 7.5;
  for (let i = 1; i < 9; i++) a += c[i] / (y + i);
  return 0.5 * Math.log(2 * Math.PI) + (y + 0.5) * Math.log(t) - t + Math.log(a);
}

/** Regularisierte untere unvollständige Gammafunktion P(k, x). */
export function gammaP(k, x) {
  if (x <= 0) return 0;
  const lg = lnGamma(k);
  if (x < k + 1) {
    let s = 1 / k;
    let t = s;
    for (let n = 1; n < 500; n++) { t *= x / (k + n); s += t; if (Math.abs(t) < Math.abs(s) * 1e-14) break; }
    return Math.min(1, s * Math.exp(-x + k * Math.log(x) - lg));
  }
  // Kettenbruch für Q (Lentz)
  let b = x + 1 - k;
  let c = 1e300;
  let d = 1 / b;
  let h = d;
  for (let i = 1; i < 500; i++) {
    const an = -i * (i - k);
    b += 2;
    d = an * d + b; if (Math.abs(d) < 1e-300) d = 1e-300;
    c = b + an / c; if (Math.abs(c) < 1e-300) c = 1e-300;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < 1e-14) break;
  }
  return Math.max(0, 1 - Math.exp(-x + k * Math.log(x) - lg) * h);
}

/**
 * Quantil der Gammaverteilung mit Form k und Rate r (Mittel k/r) zum Wahrscheinlichkeitswert u (0..1).
 * Eine Zufallszahl je Ziehung (Inversion), damit die Zahl der Ziehungen fest bleibt.
 */
export function gammaQuantil(u, k, r = 1) {
  const p = begrenze(u, 1e-12, 1 - 1e-12);
  let lo = 0;
  let hi = Math.max(1, k) * 4;
  while (gammaP(k, hi) < p) hi *= 2;
  for (let i = 0; i < 100; i++) {
    const m = (lo + hi) / 2;
    if (gammaP(k, m) < p) lo = m; else hi = m;
    if (hi - lo < 1e-12 * Math.max(1, hi)) break;
  }
  return (lo + hi) / 2 / r;
}
