// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Geländeregel für Kaltluftseen nach Lundquist u. a. (2008), als zusätzliche, wahlweise Größe neben der
// Kaltluftlage des Moduls (`kaltluftlage`, Spielannahme `sa-kaltluft`). Die Standardrechnung des Moduls bleibt
// unverändert; diese Regel ist eine Vergleichsgröße, solange ihre Übertragung auf Thüringer Mulden und Hochflächen
// ungeprüft ist (Wissenseintrag „Standort aus dem Relief“, Abschnitt Kaltluft).
//
// Regel je Zelle (belegt: sr-kaltluft-max-neigung, sr-kaltluft-perzentil-eben):
//   kein Kaltluftsee, wenn Neigung > Höchstneigung oder Lage konvex;
//   sonst Kaltluftsee, wenn Höhenperzentil im Quadrat mit Radius r < Perzentilgrenze · (1 − Neigung / Höchstneigung).
// Die Grenzlinie „−Neigung/60 + 0,5“ der Quelle ist genau diese Gerade (0,5 in der Ebene, 0 bei 30°).
// Nicht abgebildet: die Talachsen-Korrektur (topographischer Verstärkungsfaktor), die in der Quelle von Auge
// beurteilt wurde. Ohne sie lag die Trefferquote niedriger (Anmerkung zu sr-kaltluft-trefferquote-gelaenderegel).

import { pruefeRaster } from './raster.js';
import { tpi } from './relief.js';
import { wert, annahme, herkunft } from './zahlen.js';

/**
 * Kaltluftsee-Maske nach der Geländeregel.
 * @param {object} r Höhenraster (am besten vergröbert; die Quelle fand 10–100 m Zellweite gut)
 * @param {Float32Array} neigung Neigung in Grad je Zelle (aus `neigungExposition` desselben Rasters)
 * @param {object} [o] { radius_m } Radius des Umkreises; Standard Spielannahme `sa-kaltluftsee-regel`
 * @returns {{ see: Uint8Array, perzentil: Float32Array, konkav: Uint8Array, radius_m: number, herkunft: object[] }}
 */
export function kaltluftseeRegel(r, neigung, o = {}) {
  pruefeRaster(r);
  const a = annahme('sa-kaltluftsee-regel');
  const radius_m = o.radius_m ?? a.radius_m;
  const smax = wert('sr-kaltluft-max-neigung');
  const p0 = wert('sr-kaltluft-perzentil-eben');
  const { breite: B, hoehe: H, zelle_m: d, werte: z } = r;
  const R = Math.max(1, Math.round(radius_m / d));
  // Krümmung über den Abstand r: als Vorzeichen des Lageindex im selben Radius (Spielannahme, siehe annahmen.json)
  const t = tpi(r, radius_m);
  const perzentil = new Float32Array(B * H);
  const konkav = new Uint8Array(B * H);
  const see = new Uint8Array(B * H);
  for (let j = 0; j < H; j++) {
    for (let i = 0; i < B; i++) {
      const p = j * B + i, v = z[p], s = neigung[p];
      if (!(v === v) || !(s === s)) { perzentil[p] = NaN; continue; }
      let tiefer = 0, n = 0;
      const j0 = Math.max(0, j - R), j1 = Math.min(H - 1, j + R), i0 = Math.max(0, i - R), i1 = Math.min(B - 1, i + R);
      for (let jj = j0; jj <= j1; jj++) {
        for (let ii = i0; ii <= i1; ii++) {
          const w = z[jj * B + ii];
          if (!(w === w)) continue;
          n++;
          if (w < v) tiefer++;
        }
      }
      const q = tiefer / n;
      perzentil[p] = q;
      konkav[p] = t[p] <= 0 ? 1 : 0;
      if (s > smax || !konkav[p]) continue;
      if (q < p0 * (1 - s / smax)) see[p] = 1;
    }
  }
  return {
    see, perzentil, konkav, radius_m,
    herkunft: ['sr-kaltluft-max-neigung', 'sr-kaltluft-perzentil-eben', 'sa-kaltluftsee-regel'].map(herkunft),
  };
}
