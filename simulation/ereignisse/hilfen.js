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
