// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Prüfhilfen. `kohortenModell` ist eine Attrappe der Kopplung (KOPPLUNG.md): eine Verjüngungsschicht
// mit gleichem Grundwachstum für alle Arten, auf die die Faktoren des Wildmoduls so wirken, wie der
// Kern sie anwenden soll (Aufstieg × Zuwachsfaktor, Überleben × (1 − Zusatzsterben)). Die Grundraten
// sind Prüfwerte ohne Anspruch auf Realität; sie isolieren die Wirkung des Wildes.

export const GRUND = { aufstieg: 0.3, sterben: 0.02, ansamung: 100 };

/**
 * @param {string[]} arten
 * @param {(jahr:number) => object} faktoren liefert je Jahr verbiss(...).arten
 * @param {number} jahre
 * @returns {{ einwuchs: object, bestand: object }} Summe der Pflanzen, die die oberste Klasse verlassen
 */
export function kohortenModell(arten, faktoren, jahre, grund = GRUND) {
  const n = Object.fromEntries(arten.map((a) => [a, [0, 0, 0, 0, 0]]));
  const einwuchs = Object.fromEntries(arten.map((a) => [a, 0]));
  for (let j = 0; j < jahre; j++) {
    const f = faktoren(j);
    for (const a of arten) {
      let zufluss = grund.ansamung;
      for (let k = 0; k < 5; k++) {
        const kl = f[a][k];
        const ueberlebt = n[a][k] * (1 - grund.sterben) * (1 - kl.zusatzsterberate);
        const auf = ueberlebt * Math.min(1, grund.aufstieg * kl.zuwachsfaktor);
        n[a][k] = ueberlebt - auf + zufluss;
        zufluss = auf;
      }
      einwuchs[a] += zufluss;
    }
  }
  return { einwuchs, bestand: n };
}

export function anteile(o) {
  const s = Object.values(o).reduce((t, x) => t + x, 0);
  return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, s > 0 ? v / s : 0]));
}
