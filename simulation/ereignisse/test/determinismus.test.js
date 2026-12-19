// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Determinismus: gleiche Zufallsfolge, gleiche Ergebnisse; kein Math.random, kein Date; Bestand bleibt unverändert.

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { regionStart, regionJahr, bestandJahr, erzeugeWitterung, schwierigkeit } from '../index.js';
import { bestandAus, einzelbaumBestand, zufallAus } from './hilfen.js';

function lauf(bestand, startwert, grad = 'klimakrise', jahre = 40) {
  const z = zufallAus(startwert);
  const g = schwierigkeit(grad);
  let region = regionStart(2027);
  let zustand = {};
  const out = [];
  for (let t = 0; t < jahre; t++) {
    const r = regionJahr(region, erzeugeWitterung(2027 + t, g, z), g, z);
    region = r.region;
    const e = bestandJahr({ bestand, info: r.info, zustand, zufall: z });
    zustand = e.zustand;
    out.push(e);
  }
  return JSON.stringify(out);
}

test('gleicher Startwert liefert dieselben Abgangslisten', () => {
  const b = einzelbaumBestand('fichte', 300, 35, 28);
  assert.equal(lauf(b, 42), lauf(b, 42));
  assert.notEqual(lauf(b, 42), lauf(b, 43));
});

test('Reihenfolge der Bäume im Bestand ist ohne Einfluss', () => {
  const b = einzelbaumBestand('fichte', 200, 35, 28);
  const umgedreht = { ...b, baeume: [...b.baeume].reverse() };
  assert.equal(lauf(b, 7), lauf(umgedreht, 7));
});

test('der Bestand wird nicht verändert', () => {
  const b = bestandAus([['fichte', 35, 28, 300], ['buche', 30, 26, 200]]);
  const vorher = JSON.stringify(b);
  lauf(b, 3);
  assert.equal(JSON.stringify(b), vorher);
});

test('Quelltexte nutzen weder Math.random noch Date und tragen den Lizenzkopf', () => {
  const ordner = new URL('../', import.meta.url);
  const dateien = [
    ...fs.readdirSync(ordner).filter((d) => d.endsWith('.js')).map((d) => new URL(d, ordner)),
    ...fs.readdirSync(new URL('werkzeug/', ordner)).filter((d) => d.endsWith('.mjs')).map((d) => new URL(`werkzeug/${d}`, ordner)),
    ...fs.readdirSync(new URL('test/', ordner)).filter((d) => d.endsWith('.js')).map((d) => new URL(`test/${d}`, ordner)),
  ];
  for (const d of dateien) {
    const text = fs.readFileSync(d, 'utf8');
    assert.ok(text.startsWith('// SPDX-License-Identifier: AGPL-3.0-only\n// Copyright (C) 2026 Tom Bombadil\n'), d.pathname);
    if (d.pathname.includes('/test/determinismus')) continue;
    assert.ok(!/Math\.random|new Date|Date\.now/.test(text), d.pathname);
  }
});
