// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Gleichaltrige Reinbestände mit tafelkonformer Durchforstung gegen die NW-FVA-Ertragstafeln 2024
// (Kennungen et-*). Die Ertragstafeln sind nicht in die Kalibrierung eingegangen, außer über den
// Oberhöhenfächer (Bonität); Grundfläche, Vorrat und laufender Zuwachs sind
// unabhängige Prüfgrößen. Die Toleranzen sind die in PRUEFBERICHT.md dokumentierten bekannten
// Abweichungen (Prozent, Modell gegen Tafel, für jede Fünfjahreszeile des Laufs).

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TAFELN, tafelLauf, abweichung, volumenverhaeltnis, reihe } from './hilfen.js';

// Stand 7 (23.12.2026): Volumenfunktion der NW-FVA statt der an diese Tafeln angepassten Formzahl. Wachstum, Oberhöhe und
// Grundfläche sind unverändert (ihre Toleranzen auch); neu gefasst sind nur V und iv, und zwar nach beiden Seiten:
// weiter bei Buche (V bisher -55, iv -38) und Kiefer (iv bisher [-38, -8]), enger bei Fichte (iv ±32) und
// Douglasie (V [-19, 32], iv [-20, 36]).
export const TOLERANZ = {
  buche: { ho: [-8, 8], G: [-58, 0], V: [-59, 0], iv: [-41, -13] },
  fichte: { ho: [-8, 8], G: [-15, 10], V: [-15, 10], iv: [-22, 24] },
  // Stand 2 hatte Eiche V und iv auf +5 geweitet; Stand 3 setzt beide auf 0 zurück (Aufgabe der Reparatur).
  eiche: { ho: [-5, 5], G: [-18, 0], V: [-15, 0], iv: [-16, 0] },
  kiefer: { ho: [-5, 10], G: [-35, -5], V: [-30, 0], iv: [-30, 11] },
  douglasie: { ho: [-8, 12], G: [-19, 18], V: [-15, 24], iv: [-20, 26] },
};

// Bekannte Abweichungen (PRUEFBERICHT.md, Abschnitte Stand 3 und Stand 4): Zeilen außerhalb der Toleranz müssen
// in diesem Band liegen, und es muss mindestens eine solche Zeile geben (sonst aufheben).
// Buche: Stand 3 brauchte G [-62, 0], V [-60, 0], iv [-42, -13]. Stand 4 (Schwelle der Wachstumsminderung auf der
// Skala der vollständigen Baumliste, Alterssterben dicker Buchen nur ungenutzt) bringt alle Zeilen in die Toleranz
// (schlechteste Zeile G -57, V -54, iv -37 %); der Eintrag ist aufgehoben.
// Eiche: Bis Stand 6 lag der laufende Zuwachs in einer Zeile knapp über der Tafel (bis +1 %); seit Stand 7 nicht mehr
// (höchstens -1 %). Dafür liegt der Vorrat im ersten Vergleichsjahr (Alter 50) um 0,6 % über der Tafel.
export const BEKANNT = {
  eiche: { V: [-15, 1] },
};

// Volumenfunktion und Tafel auf Bestandesebene, ohne Wachstum des Modells: Bestand mit Stammzahl, Durchmessern und Höhen
// der Tafel. Die Funktion der NW-FVA ist nicht an diese Tafeln angepasst. Soll: im Mittel über den Lauf ± 4 %, einzelne
// Alter ± 9 % (Stand 6: Kiefer im Mittel +6 %, Buche +4 %).
for (const t of TAFELN) {
  test(`Volumenfunktion ${t.art}: Vorrat eines Bestands mit den Maßen der Tafel`, (ctx) => {
    const dg = reihe(`et-${t.t}-${t.h}-dg`);
    const u = [...dg.keys()].filter((a) => dg.get(a) >= 15).map((a) => 100 * (volumenverhaeltnis(t, a) - 1));
    const mittel = u.reduce((s, x) => s + x, 0) / u.length;
    ctx.diagnostic(`${t.art}: Mittel ${mittel.toFixed(1)} %, ${Math.min(...u).toFixed(1)} bis ${Math.max(...u).toFixed(1)} %`);
    assert.ok(Math.abs(mittel) <= 4, `${t.art}: Mittel ${mittel.toFixed(1)} %`);
    assert.ok(u.every((x) => Math.abs(x) <= 9), `${t.art}: ${u.map((x) => x.toFixed(1)).join(' ')}`);
  });
}

for (const t of TAFELN) {
  test(`Ertragstafel ${t.art} (H100 ${t.h100} m): Oberhöhe, Grundfläche, Vorrat, laufender Zuwachs`, () => {
    const { a0, zeilen } = tafelLauf(t);
    assert.ok(zeilen.length >= 10, 'mindestens 50 Jahre Vergleich');
    assert.ok(zeilen[zeilen.length - 1].alter - a0 >= 50);
    const tol = TOLERANZ[t.art];
    const bekannt = BEKANNT[t.art] ?? {};
    const genutzt = new Set();
    for (const z of zeilen) {
      for (const g of ['ho', 'G', 'V', 'iv']) {
        const a = abweichung(z.modell[g], z.tafel[g]);
        if (a >= tol[g][0] && a <= tol[g][1]) continue;
        const b = bekannt[g];
        assert.ok(b && a >= b[0] && a <= b[1],
          `${t.art} Alter ${z.alter} ${g}: Modell ${z.modell[g].toFixed(1)}, Tafel ${z.tafel[g]}, ${a.toFixed(1)} % nicht in [${tol[g]}]${b ? ` und nicht im bekannten Band [${b}]` : ''}`);
        genutzt.add(g);
      }
    }
    for (const g of Object.keys(bekannt)) {
      assert.ok(genutzt.has(g), `${t.art} ${g}: alle Zeilen in der Toleranz – bekannte Abweichung im Prüfbericht aufheben`);
    }
  });
}
