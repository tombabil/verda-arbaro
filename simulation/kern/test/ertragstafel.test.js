// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Gleichaltrige Reinbestände mit tafelkonformer Durchforstung gegen die NW-FVA-Ertragstafeln 2024
// (Kennungen et-*). Die Ertragstafeln sind nicht in die Kalibrierung eingegangen, außer über den
// Oberhöhenfächer (Bonität) und die Formzahl; Grundfläche, Vorrat und laufender Zuwachs sind
// unabhängige Prüfgrößen. Die Toleranzen sind die in PRUEFBERICHT.md dokumentierten bekannten
// Abweichungen (Prozent, Modell gegen Tafel, für jede Fünfjahreszeile des Laufs).

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TAFELN, tafelLauf, abweichung } from './hilfen.js';

export const TOLERANZ = {
  buche: { ho: [-8, 8], G: [-58, 0], V: [-55, 0], iv: [-38, -13] },
  fichte: { ho: [-8, 8], G: [-15, 10], V: [-20, 10], iv: [-32, 32] },
  eiche: { ho: [-5, 5], G: [-18, 0], V: [-15, 5], iv: [-16, 5] },
  kiefer: { ho: [-5, 10], G: [-35, -5], V: [-35, 0], iv: [-38, -8] },
  douglasie: { ho: [-8, 12], G: [-19, 18], V: [-19, 32], iv: [-20, 36] },
};

for (const t of TAFELN) {
  test(`Ertragstafel ${t.art} (H100 ${t.h100} m): Oberhöhe, Grundfläche, Vorrat, laufender Zuwachs`, () => {
    const { a0, zeilen } = tafelLauf(t);
    assert.ok(zeilen.length >= 10, 'mindestens 50 Jahre Vergleich');
    assert.ok(zeilen[zeilen.length - 1].alter - a0 >= 50);
    const tol = TOLERANZ[t.art];
    for (const z of zeilen) {
      for (const g of ['ho', 'G', 'V', 'iv']) {
        const a = abweichung(z.modell[g], z.tafel[g]);
        assert.ok(a >= tol[g][0] && a <= tol[g][1],
          `${t.art} Alter ${z.alter} ${g}: Modell ${z.modell[g].toFixed(1)}, Tafel ${z.tafel[g]}, ${a.toFixed(1)} % nicht in [${tol[g]}]`);
      }
    }
  });
}
