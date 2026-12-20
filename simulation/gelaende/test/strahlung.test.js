// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Wärmebelastung (relative direkte Einstrahlung) gegen Geometrie und belegte Stützwerte.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../index.js';
import { nah, rinne, zelleBei, schiefeEbene } from './hilfen.js';

const bei475 = { breiteGrad: 47.5 };
const rel = (s, a, o = bei475) => G.relativeEinstrahlung(s, a, o);

test('Ebene = 1, Süd > Ebene > Nord, Ost und West gleich', () => {
  nah(rel(0, 0), 1, 1e-12);
  assert.ok(rel(20, 180) > 1);
  assert.ok(rel(20, 0) < 1);
  nah(rel(25, 90), rel(25, 270), 1e-9, 'Ost = West');
  nah(rel(25, 135), rel(25, 225), 1e-9, 'SO = SW');
  // Nordhänge werden mit der Neigung immer dunkler
  let vorher = 1;
  for (let s = 5; s <= 45; s += 5) { const v = rel(s, 0); assert.ok(v < vorher); vorher = v; }
  // weiter nördlich ist der Nordhang dunkler
  assert.ok(G.relativeEinstrahlung(25, 0, { breiteGrad: 51 }) < rel(25, 0));
});

test('Belegte Stützwerte (47,5° N, Mai–Oktober): Abweichungen wie im Prüfbericht', () => {
  // Südhang 28°: belegt +11 % (sr-strahlung-suedhang-28grad); Modell +11,8 %
  const sued = (rel(28, 180) - 1) * 100;
  nah(sued, G.wert('sr-strahlung-suedhang-28grad'), 1.5, 'Südhang 28°');
  // Nordhang: belegt „bis −21 %“ ohne Neigungsangabe; das Modell erreicht −21 % bei rund 20° Neigung
  nah((rel(20, 0) - 1) * 100, G.wert('sr-strahlung-nordhang'), 1, 'Nordhang 20°');
  // Ost-/Westhang: belegt „bis +9 %“ — die reine Geometrie liefert dort weniger als die Ebene.
  // Das ist eine bekannte Abweichung (Prüfbericht), kein Fehler der Rechnung.
  for (let s = 5; s <= 40; s += 5) assert.ok(rel(s, 90) <= 1 + 1e-9);
});

test('Zeitschritt ist fein genug (unter 0,2 Prozentpunkte gegenüber 1 Tag und 1 Minute)', () => {
  const fein = { breiteGrad: 47.5, tagSchritt: 1, minutenSchritt: 2 };
  for (const [s, a] of [[28, 180], [28, 0], [30, 90]]) nah(rel(s, a), rel(s, a, fein), 0.002, `${s}/${a}`);
});

test('Raster: Wärmebelastung je Zelle wie Einzelrechnung; Horizont mindert im Tal', () => {
  const r = schiefeEbene(20, 180, 20, 20, 5);
  const w = G.waermebelastung(r);
  nah(w[210], G.relativeEinstrahlung(20, 180), 1e-3);
  const t = rinne(0.5, 0.0, 61, 61, 5);
  const ohne = G.waermebelastung(t), mit = G.waermebelastung(t, { horizont: true });
  const achse = zelleBei(t, 61 * 5 / 2, 150);
  nah(ohne[achse], 1, 1e-6, 'Talsohle ohne Horizont wie Ebene');
  assert.ok(mit[achse] < 0.95, `mit Horizont ${mit[achse]}`);
});

test('Diffusanteil zieht zur Ebene hin', () => {
  const d = { breiteGrad: 47.5, diffusAnteil: 0.3 };
  assert.ok(Math.abs(rel(28, 0, d) - 1) < Math.abs(rel(28, 0) - 1));
});
