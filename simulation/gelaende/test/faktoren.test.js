// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Standortfaktoren: Regeln der Bonität, Sturm, Disposition, Spätfrost, Ernte; Herkunftsangaben.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../index.js';
import { nah } from './hilfen.js';

const f = (art, hangklasse, expositionsklasse = 'eben', neigung = 0, gruendigkeitGetrennt = false) =>
  G.bonitaetFaktor({ art, hangklasse, expositionsklasse, neigung, gruendigkeitGetrennt });

test('Bezug: Mittelhang und Ebene ohne Neigung haben Faktor 1', () => {
  for (const art of G.ARTEN) {
    nah(f(art, 'ebene').faktor, 1, 1e-12, art);
    nah(f(art, 'mittelhang').faktor, 1, 1e-12, art);
  }
});

test('Gesicherte Thüringer Effekte zählen voll (Rücken Buche = Plateau −14,5 %)', () => {
  const e = f('buche', 'ruecken');
  nah(e.faktor, 1 - 0.145, 1e-9);
  assert.ok(e.glieder[0].gesichert);
  assert.ok(e.herkunft.some((h) => h.kennung === 'sr-bwi-th-buche-plateau'));
  // Tallage Kiefer gesichert +13,4 %
  nah(f('kiefer', 'tal').faktor, 1.134, 1e-9);
});

test('Unsichere Effekte: halb bei passender Richtung, null gegen die Richtung', () => {
  // Buche Tallage +2,9 % (Bereich schließt null ein) → halb auf logarithmischer Skala
  nah(f('buche', 'tal').faktor, Math.sqrt(1.029), 1e-9);
  // Lärche Sonnhang +7,2 % (Bereich bis 0,0) gegen die Richtung → null
  nah(f('laerche', 'ebene', 'sonnhang').faktor, 1, 1e-12);
  // Buche Schatthang +6,1 % gesichert → voll
  nah(f('buche', 'ebene', 'schatthang').faktor, 1.061, 1e-9);
  // Fichte Neigung −0,4 % je 10° unsicher, Richtung passt → halb
  nah(f('fichte', 'mittelhang', 'eben', 20).faktor, Math.exp(0.5 * Math.log(0.996) * 2), 1e-9);
});

test('Oberhang und Unterhang: halber Plateau- bzw. Talwert, begrenzt durch die Fichtenfaktoren', () => {
  nah(f('buche', 'oberhang').faktor, Math.sqrt(0.855), 1e-9);
  // Edellaubholz: halber Plateauwert wäre 0,879 < 0,91 → begrenzt auf 0,91 (sr-fichte-oberhang-faktor)
  const e = f('alh', 'oberhang');
  nah(e.faktor, 0.91, 1e-9);
  assert.ok(e.glieder[0].begrenzt);
  assert.ok(e.herkunft.some((h) => h.kennung === 'sr-fichte-oberhang-faktor'));
  nah(f('alh', 'unterhang').faktor, Math.sqrt(1.147), 1e-9);
});

test('Deckel und Schalter „Gründigkeit getrennt“', () => {
  // Edellaubholz Rücken −22,8 % → gedeckelt auf 0,8
  const e = f('alh', 'ruecken');
  nah(e.ungedeckelt, 0.772, 1e-9);
  nah(e.faktor, 0.8, 1e-12);
  // getrennt: halber Reliefanteil, Deckel ±10 %
  const g = f('alh', 'ruecken', 'eben', 0, true);
  nah(g.faktor, 0.9, 1e-12);
  nah(g.ungedeckelt, Math.sqrt(0.772), 1e-9);
  const b = f('buche', 'ruecken', 'schatthang', 10, true);
  const v = f('buche', 'ruecken', 'schatthang', 10, false);
  assert.ok(Math.abs(Math.log(b.faktor)) < Math.abs(Math.log(v.faktor)));
  // Neigung über 30° wird nicht fortgeschrieben
  nah(f('buche', 'mittelhang', 'eben', 45).faktor, f('buche', 'mittelhang', 'eben', 30).faktor, 1e-12);
  // jede Artengruppe innerhalb des Deckels, für jede Kombination
  for (const art of G.ARTEN) for (const hk of G.HANGKLASSEN) for (const ek of G.EXPOSITIONSKLASSEN) for (const s of [0, 10, 40]) {
    const x = f(art, hk, ek, s).faktor;
    assert.ok(x >= 0.8 - 1e-12 && x <= 1.15 + 1e-12, `${art} ${hk} ${ek} ${s}: ${x}`);
  }
});

test('Sturmfaktor: Richtung (freier = höher), Kappung 0,5–2, Bezug = 1', () => {
  nah(G.sturmFaktor(3, 3).faktor, 1, 1e-12);
  assert.ok(G.sturmFaktor(-5, 0).faktor > 1);
  assert.ok(G.sturmFaktor(5, 0).faktor < 1);
  nah(G.sturmFaktor(-100, 0).faktor, 2, 1e-12);
  nah(G.sturmFaktor(100, 0).faktor, 0.5, 1e-12);
  const h = G.sturmFaktor(0, 0).herkunft.map((x) => x.kennung);
  assert.ok(h.includes('sa-sturm-topex-steigung'));
  assert.ok(!h.includes('rs-sturm-topex-koeffizient-luv'), 'der Lothar-Koeffizient wird nicht verwendet');
});

test('Käfer- und Dürredisposition: Nordhang 1, Südhang und Kuppe höher, höchstens 1,5', () => {
  const nord = G.dispositionsFaktoren({ waerme: G.relativeEinstrahlung(25, 0), exposition: 0, hangklasse: 'mittelhang' });
  assert.equal(nord.kaefer, 1);
  assert.equal(nord.duerre, 1);
  const sued = G.dispositionsFaktoren({ waerme: G.relativeEinstrahlung(28, 200), exposition: 200, hangklasse: 'mittelhang' });
  assert.ok(sued.kaefer > 1.2 && sued.duerre > 1.2);
  // Südosthang mit gleicher Einstrahlung zählt nicht (Sektor Süd bis West)
  assert.equal(G.dispositionsFaktoren({ waerme: G.relativeEinstrahlung(28, 140), exposition: 140, hangklasse: 'mittelhang' }).kaefer, 1);
  const kuppe = G.dispositionsFaktoren({ waerme: 1, exposition: NaN, hangklasse: 'ruecken' });
  assert.ok(kuppe.duerre > 1 && kuppe.kaefer > 1);
  const alles = G.dispositionsFaktoren({ waerme: 1.3, exposition: 220, hangklasse: 'ruecken' });
  assert.ok(alles.kaefer <= 1.5 && alles.duerre <= 1.5);
  nah(alles.duerre, 1.5, 1e-12);
});

test('Spätfrostlage aus der Kaltluftstufe', () => {
  assert.equal(G.spaetfrostLage(0).gefaehrdet, false);
  assert.equal(G.spaetfrostLage(1).gefaehrdet, true);
  nah(G.spaetfrostLage(2).kaelterK, G.wert('sr-spaetfrost-mulde-gegen-hang-30cm'), 1e-12);
  nah(G.spaetfrostLage(1).kaelterK, G.wert('sr-spaetfrost-mulde-gegen-hang-30cm') / 2, 1e-12);
});

test('Erntetechnik nach den belegten Hangneigungsgrenzen', () => {
  const grad = (prozent) => Math.atan(prozent / 100) * 180 / Math.PI;
  assert.equal(G.ernteTechnik(grad(20)).klasse, 'gassen');
  assert.equal(G.ernteTechnik(grad(25)).klasse, 'gassen');
  assert.equal(G.ernteTechnik(grad(27)).klasse, 'radmaschine_grenze');
  assert.equal(G.ernteTechnik(grad(38)).klasse, 'traktionsbaender');
  assert.equal(G.ernteTechnik(grad(45)).klasse, 'traktionshilfswinde');
  assert.equal(G.ernteTechnik(grad(55)).klasse, 'seilkran');
  assert.equal(G.ernteTechnik(grad(65)).klasse, 'seilkran_ohne_rueckewege');
  nah(G.ernteTechnik(grad(42)).hangneigungProzent, 42, 1e-9);
  const s = G.ernteSchwellen();
  assert.deepEqual(s, { gassen: 25, radmaschinen: 30, traktionsbaender: 40, seilkran: 50, rueckewegeEnde: 60 });
});
