// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Stand 8 (Prüfbericht Abschnitt 14): Annahmen nach der Auswertung der Bundeswaldinventur 2012–2022.

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { wert, spanne, annahme } from '../kennzahlen.js';
import { neigungsfaktorBuche, lagefaktorBuche, duerreRate } from '../index.js';
import { hoehenfaktor, standortfaktor } from '../sturm.js';

const prozent = (grad) => 100 * Math.tan((grad * Math.PI) / 180);
const nahe = (a, b, e = 1e-9) => Math.abs(a - b) <= e;

test('Sturm: Laubholzbeimischung ohne Wirkung, Auflichtung 1,35 innerhalb der Spanne der BWI', () => {
  assert.equal(annahme('sturm-faktor-laubholzbeimischung'), 1);
  const f = annahme('sturm-faktor-auflichtung');
  assert.equal(f, 1.35);
  const [u, o] = spanne('rs-bwi-sturm-fichte-entnahme-or');
  assert.ok(f > u && f < o);
  assert.ok(nahe(standortfaktor({ randlage: true }) / standortfaktor({}), f));
});

test('Sturm: Höhenfaktor steigt von 20 auf 30 m wie das Chancenverhältnis der BWI (1,44 je 10 m, 1,17–1,76)', () => {
  // Der gemessene Exponent auf die Höhenfunktion des Moduls schließt 1 ein; die Funktion bleibt darum unverändert
  const [u, o] = spanne('rs-bwi-sturm-fichte-hoehenfunktion-exponent');
  assert.ok(u < 1 && o > 1);
  assert.equal(hoehenfaktor(15), 0.5);
  assert.equal(hoehenfaktor(35), 1);
});

test('Buche: Neigungsfaktor 1 bei der Bezugsneigung, 1,31 je 10 Grad, oberhalb der Höchstneigung gleich', () => {
  const bezug = wert('rs-bwi-buche-neigung-bezug-th');
  const oben = wert('rs-bwi-buche-neigung-p99-th');
  assert.equal(neigungsfaktorBuche(), 1);
  assert.ok(nahe(neigungsfaktorBuche(prozent(bezug)), 1));
  assert.ok(nahe(neigungsfaktorBuche(prozent(bezug + 10)), wert('rs-bwi-buche-tot-neigung-or')));
  assert.ok(neigungsfaktorBuche(0) < 1 && neigungsfaktorBuche(0) > 0.6);
  assert.ok(nahe(neigungsfaktorBuche(prozent(60)), neigungsfaktorBuche(prozent(oben))));
  assert.throws(() => neigungsfaktorBuche(-5));
  assert.throws(() => neigungsfaktorBuche(NaN));
});

test('Buche: Exposition, Kuppe und Rand ändern die Dürrerate nicht mehr; Hangneigung wirkt nur auf die Buche', () => {
  for (const k of [{ exposition: 'sued' }, { kuppe: true }, { randlage: true }, { kuppe: true, exposition: 'west', extremjahr: true }]) {
    assert.equal(lagefaktorBuche(k), 1);
    assert.equal(duerreRate('buche', 0.3, k), duerreRate('buche', 0.3, {}));
  }
  assert.ok(duerreRate('buche', 0.3, { hangneigung: 50 }) > duerreRate('buche', 0.3, {}));
  assert.equal(duerreRate('eiche', 0.3, { hangneigung: 50 }), duerreRate('eiche', 0.3, {}));
});

test('Käfer: Fichtenanteile der Höhenstufen ergeben 1; Ausbreitung nutzt die 253 m nicht', () => {
  const phi = annahme('kaefer-fichtenanteil-hoehenstufe');
  assert.deepEqual(phi, { planar_kollin: 0.02, submontan: 0.4, montan: 0.58 });
  assert.ok(nahe(Object.values(phi).reduce((a, b) => a + b, 0), 1));
  const daten = fs.readFileSync(fileURLToPath(new URL('../kennzahlen.json', import.meta.url)), 'utf8');
  assert.ok(!daten.includes('rs-kaefer-neubefall-distanz-95'));
});
