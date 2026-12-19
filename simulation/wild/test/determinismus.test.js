// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Determinismus: ohne Zufall gleiche Erwartungswerte, mit Zufall gleiche Folge bei gleichem Startwert.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as W from '../index.js';

// Gleicher Generator wie im Kern (mulberry32), hier lokal, damit das Modul unabhängig bleibt.
function zufallAus(startwert) {
  let a = startwert >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function lauf(startwert, stochastisch) {
  const z = startwert == null ? null : zufallAus(startwert);
  const r = W.erzeugeRevier({ flaeche_ha: 150, zusammenhaengend_ha: 150, rotwildgebiet: 'thueringer-wald' });
  const aus = [];
  for (let i = 0; i < 15; i++) {
    const e = W.jahr(r, { abschuss: { reh: 5, rot: 2, schwarz: 2 }, stochastisch, stichprobe: stochastisch ? 200 : undefined }, z);
    aus.push([e.dichte, e.population.arten.reh.strecke, e.gutachten.leittriebverbissProzent.eiche]);
  }
  return JSON.stringify(aus);
}

test('ohne Zufall: zwei Läufe gleich', () => {
  assert.equal(lauf(null, false), lauf(null, false));
});

test('mit Zufall: gleicher Startwert gleich, anderer Startwert verschieden', () => {
  assert.equal(lauf(7, true), lauf(7, true));
  assert.notEqual(lauf(7, true), lauf(8, true));
});

test('stochastisch ohne Zufallsfunktion ist ein Fehler', () => {
  const r = W.erzeugeRevier({ flaeche_ha: 10 });
  assert.throws(() => W.wildJahr(r, { stochastisch: true }));
});

test('stochastischer Mittelwert liegt nahe am Erwartungswert', () => {
  const z = zufallAus(3);
  let summe = 0;
  const n = 300;
  for (let i = 0; i < n; i++) {
    const r = W.erzeugeRevier({ flaeche_ha: 1000 });
    summe += W.wildJahr(r, { stochastisch: true }, z).arten.reh.zuwachs;
  }
  const r = W.erzeugeRevier({ flaeche_ha: 1000 });
  const erwartet = W.wildJahr(r).arten.reh.zuwachs;
  assert.ok(Math.abs(summe / n - erwartet) / erwartet < 0.05);
});
