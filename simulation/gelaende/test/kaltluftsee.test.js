// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Kaltluftsee-Regel (wahlweise Vergleichsgröße): Senke ja, Kuppe und Steilhang nein; Standardrechnung unverändert.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../index.js';
import { zelleBei, kegel, schiefeEbene, rinne } from './hilfen.js';

test('Kaltluftsee: Talgrund einer flachen Rinne ja, Kegelspitze nein', () => {
  const r = rinne(0.1, 0.01, 81, 121, 5);
  const { neigung } = G.neigungExposition(r);
  const k = G.kaltluftseeRegel(r, neigung, { radius_m: 100 });
  const mitte = zelleBei(r, 40 * 5 + 2.5, 60 * 5 + 2.5);
  assert.equal(k.see[mitte], 1, 'Rinnenachse');
  const kg = kegel(0.05, 81, 81, 5);
  const n2 = G.neigungExposition(kg).neigung;
  const k2 = G.kaltluftseeRegel(kg, n2, { radius_m: 100 });
  assert.equal(k2.see[zelleBei(kg, 40 * 5 + 2.5, 40 * 5 + 2.5)], 0, 'Kegelspitze');
  assert.equal(k2.konkav[zelleBei(kg, 40 * 5 + 2.5, 40 * 5 + 2.5)], 0);
});

test('Kaltluftsee: über der belegten Höchstneigung nie', () => {
  const r = schiefeEbene(G.wert('sr-kaltluft-max-neigung') + 5, 180);
  const { neigung } = G.neigungExposition(r);
  const k = G.kaltluftseeRegel(r, neigung, { radius_m: 50 });
  assert.ok(k.see.every((v) => v === 0));
});

test('Kaltluftsee: Standardradius aus der Spielannahme, Herkunft angegeben', () => {
  const r = rinne(0.1, 0.01, 41, 41, 10);
  const { neigung } = G.neigungExposition(r);
  const k = G.kaltluftseeRegel(r, neigung);
  assert.equal(k.radius_m, G.annahme('sa-kaltluftsee-regel').radius_m);
  assert.ok(k.herkunft.some((h) => h.kennung === 'sr-kaltluft-perzentil-eben'));
});
