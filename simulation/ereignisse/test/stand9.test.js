// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Stand 9: Nassschnee bis +1,0 °C, Spätfrostschwelle der Buche an der Lufttemperatur in 2 m.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ereignisseAusTageswerten, nassschneeBereich, spaetfrostMessgroesse, spaetfrostSchwelle } from '../ausloeser.js';
import { wert } from '../kennzahlen.js';

const jahr = (aendern) => {
  const t = Array.from({ length: 365 }, (_, i) => ({ tag: i + 1, tmittel: 8, tmin: 4, niederschlag: 0 }));
  for (const [tag, w] of Object.entries(aendern)) Object.assign(t[tag - 1], w);
  return t;
};

test('Nassschnee: die Lage vom 23./24. April 1980 (0,5 und 0,7 °C, zusammen 59 mm) wird erkannt', () => {
  assert.deepEqual(nassschneeBereich(), [-3, 1]);
  const r = ereignisseAusTageswerten(jahr({ 114: { tmittel: 0.5, niederschlag: 22 }, 115: { tmittel: 0.7, niederschlag: 37 } })).nassschnee;
  assert.equal(r.maxSumme, 59);
  assert.equal(r.klasse, 'maessig');
  assert.equal(ereignisseAusTageswerten(jahr({ 114: { tmittel: 1.1, niederschlag: 80 } })).nassschnee.klasse, null);
});

test('Spätfrost der Buche: Schwelle für 2 m, Bodenfrost allein zählt nicht; übrige Arten am Boden', () => {
  assert.equal(spaetfrostSchwelle('buche'), wert('spaetfrost-buche-schwelle-lufttemperatur-2m'));
  assert.equal(spaetfrostMessgroesse('buche'), 'luft');
  assert.equal(spaetfrostMessgroesse('alh'), 'boden');
  const o = { austrieb: { buche: 125, alh: 125 } };
  const boden = ereignisseAusTageswerten(jahr({ 125: { tmin: -1, tminBoden: -5 } }), o).spaetfrost;
  assert.equal(boden.buche.schaden, false);
  assert.equal(boden.buche.minimum, -1);
  assert.equal(boden.alh.schaden, true);
  assert.equal(ereignisseAusTageswerten(jahr({ 125: { tmin: -2, tminBoden: -5 } }), o).spaetfrost.buche.schaden, true);
  assert.equal(ereignisseAusTageswerten(jahr({ 131: { tmin: -2 } }), o).spaetfrost.buche.schaden, false, 'außerhalb des Fensters');
});
