// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Datenstand: Kennzahlen und Kalibrierung sind aktuell, jede Spielannahme ist begründet.

import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { KENNZAHLEN, ANNAHMEN } from '../kennzahlen.js';
import { BENOETIGT } from '../werkzeug/baue_kennzahlen.mjs';

const werkzeug = (d) => fileURLToPath(new URL(`../werkzeug/${d}`, import.meta.url));

test('kennzahlen.json entspricht der Wissensbasis und den Parametern', () => {
  const r = spawnSync(process.execPath, [werkzeug('baue_kennzahlen.mjs'), '--pruefen'], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr + r.stdout);
});

test('kalibrierung.json ist reproduzierbar', () => {
  const r = spawnSync(process.execPath, [werkzeug('kalibriere.mjs'), '--pruefen'], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr + r.stdout);
});

test('jede benötigte Kennzahl ist vorhanden und hat Quelle und Status', () => {
  for (const id of Object.values(BENOETIGT).flat()) {
    const k = KENNZAHLEN[id];
    assert.ok(k, id);
    assert.ok(k.quelle && k.status && k.einheit, id);
    assert.ok(k.wert != null || k.spanne, id);
  }
});

test('jede Spielannahme hat Wert, Einheit, Bereich und Begründung', () => {
  for (const [id, a] of Object.entries(ANNAHMEN)) {
    assert.ok(a.wert !== undefined, id);
    assert.ok(a.einheit && a.bereich, id);
    assert.ok(typeof a.begruendung === 'string' && a.begruendung.length > 40, id);
  }
});
