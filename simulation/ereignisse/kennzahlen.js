// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Zugriff auf alle Zahlen des Ereignismoduls. Vier Quellen, nichts ist im Code fest verdrahtet:
//  - kennzahlen.json   Kennzahlen aus Parametersatz und Wissensbasis (erzeugt, Kennung je Wert)
//  - annahmen.json     Spielannahmen mit Begründung (wo die Wissensbasis keine Zahl liefert)
//  - formeln.json      Festwerte veröffentlichter Gleichungen (Steckbrief und Gleichungsnummer je Eintrag)
//  - kalibrierung.json an Thüringer Reihen angepasste Modellparameter (erzeugt von werkzeug/kalibriere.mjs)

import KZ from './kennzahlen.json' with { type: 'json' };
import AN from './annahmen.json' with { type: 'json' };
import FO from './formeln.json' with { type: 'json' };
import KAL from './kalibrierung.json' with { type: 'json' };

export const KENNZAHLEN = KZ.kennzahlen;
export const ANNAHMEN = AN.annahmen;
export const KALIBRIERUNG = KAL;
export const FORMELN = FO.formeln;

/** Vollständiger Eintrag einer Kennzahl. */
export function kennzahl(id) {
  const e = KENNZAHLEN[id];
  if (!e) throw new Error(`Kennzahl fehlt in kennzahlen.json: ${id}`);
  return e;
}

/** Wert einer Kennzahl; ohne Wert die Mitte der Spanne. */
export function wert(id) {
  const e = kennzahl(id);
  if (e.wert != null) return e.wert;
  if (e.spanne) return (e.spanne[0] + e.spanne[1]) / 2;
  throw new Error(`Kennzahl ohne Wert und Spanne: ${id}`);
}

/** Spanne [von, bis]; ohne Spanne [Wert, Wert]. */
export function spanne(id) {
  const e = kennzahl(id);
  if (e.spanne) return e.spanne;
  return [e.wert, e.wert];
}

/**
 * Wert nach Wahl des Schwierigkeitsgrads: 'unten' = Spannenuntergrenze, 'wert' = Wert (sonst Mitte),
 * 'oben' = Spannenobergrenze.
 */
export function wahl(id, w = 'wert') {
  if (w === 'unten') return spanne(id)[0];
  if (w === 'oben') return spanne(id)[1];
  return wert(id);
}

/** Reihe [[x, y], …] einer Kennzahl als Map. */
export function reihe(id) {
  const e = kennzahl(id);
  if (!e.reihe) throw new Error(`Kennzahl ohne Reihe: ${id}`);
  return new Map(e.reihe.map(([x, y]) => [x, y]));
}

/** Wert einer Spielannahme. */
export function annahme(id) {
  const e = ANNAHMEN[id];
  if (!e) throw new Error(`Spielannahme fehlt in annahmen.json: ${id}`);
  return e.wert;
}

/** Kalibrierter Parameter (Pfad wie 'kaefer.rS'). */
export function kalibriert(pfad) {
  let v = KALIBRIERUNG;
  for (const t of pfad.split('.')) {
    v = v?.[t];
  }
  if (v == null) throw new Error(`Kalibrierwert fehlt in kalibrierung.json: ${pfad}`);
  return v;
}

/** Festwerte einer veröffentlichten Gleichung (formeln.json). */
export function formel(id) {
  const e = FORMELN[id];
  if (!e) throw new Error(`Formel fehlt in formeln.json: ${id}`);
  return e.wert;
}
