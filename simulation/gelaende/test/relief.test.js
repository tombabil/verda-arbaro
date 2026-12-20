// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Geländegrößen an künstlichen Rastern mit bekanntem Ergebnis und an Eigenschaften.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../index.js';
import { nah, winkelAbstand, zelleBei, schiefeEbene, kegel, rinne, sattel, plateau, wellen, schuessel } from './hilfen.js';

test('Vergröbern erhält die mittlere Höhe und fasst Blöcke zusammen', () => {
  const r = wellen(60, 50, 1);
  const g = G.vergroebern(r, 5);
  assert.equal(g.breite, 12);
  assert.equal(g.hoehe, 10);
  assert.equal(g.zelle_m, 5);
  nah(G.statistik(g.werte).mittel, G.statistik(r.werte).mittel, 1e-3, 'Mittel');
  // erster Block = Mittel der 5×5 Zellen links oben
  let s = 0; for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) s += r.werte[j * 60 + i];
  nah(g.werte[0], s / 25, 1e-3, 'Block');
  // Reste am Rand fallen weg, NaN zählt nicht
  const r2 = { ...r, werte: r.werte.slice() };
  r2.werte[0] = NaN;
  assert.ok(Number.isFinite(G.vergroebern(r2, 5).werte[0]));
  assert.equal(G.vergroebern(wellen(62, 51, 1), 5).breite, 12);
  assert.throws(() => G.vergroebern(r, 2.5));
});

test('Schiefe Ebene: Neigung und Exposition nach Horn exakt, auch am Rand', () => {
  for (const [s, a] of [[10, 0], [20, 90], [5, 180], [30, 270], [15, 135], [25, 315], [12, 200]]) {
    const r = schiefeEbene(s, a);
    const ne = G.neigungExposition(r);
    for (const p of [0, 17, 615, r.breite * r.hoehe - 1]) {
      nah(ne.neigung[p], s, 1e-3, `Neigung ${s}/${a}`);
      assert.ok(winkelAbstand(ne.exposition[p], a) < 1e-3, `Exposition ${ne.exposition[p]} statt ${a}`);
    }
  }
});

test('Ebene bis 3° hat keine Exposition und ist Expositionsklasse eben', () => {
  const ne = G.neigungExposition(schiefeEbene(2.9, 180));
  assert.ok(Number.isNaN(ne.exposition[100]));
  assert.equal(G.expositionsklasse(2.9, 180), 'eben');
  assert.equal(G.expositionsklasse(3.1, 180), 'sonnhang');
  assert.equal(G.expositionsklasse(10, 112.5), 'sonnhang');
  assert.equal(G.expositionsklasse(10, 112.4), 'schatthang');
  assert.equal(G.expositionsklasse(10, 292.4), 'sonnhang');
  assert.equal(G.expositionsklasse(10, 292.5), 'schatthang');
  assert.equal(G.expositionsklasse(10, 0), 'schatthang');
  const k = G.expositionsklassen(ne.neigung, ne.exposition);
  assert.equal(G.EXPOSITIONSKLASSEN[k[100]], 'eben');
});

test('Kegel: Exposition zeigt radial nach außen, Neigung überall gleich, Spitze ist Rücken', () => {
  const r = kegel(0.3);
  const ne = G.neigungExposition(r);
  const c = 81 * 5 / 2;
  for (const [dx, dy, a] of [[0, 100, 0], [100, 0, 90], [0, -100, 180], [-100, 0, 270], [70, 70, 45], [-70, -70, 225]]) {
    const p = zelleBei(r, c + dx, c + dy);
    assert.ok(winkelAbstand(ne.exposition[p], a) < 2, `Exposition ${ne.exposition[p]} statt ${a}`);
    nah(ne.neigung[p], Math.atan(0.3) * 180 / Math.PI, 0.3, 'Neigung');
  }
  const lage = G.lageindex(r, ne.neigung, [50, 150]);
  const spitze = zelleBei(r, c, c);
  assert.equal(G.HANGKLASSEN[lage.klasse[spitze]], 'ruecken');
  // Topex: Spitze frei (negativ), ein Punkt am Fuß in Richtung Spitze geschützt (positiv)
  const tSpitze = G.topex(r, { richtungen: [247.5], grenzdistanz_m: 150 }).werte[spitze];
  assert.ok(tSpitze < -15, `Topex Spitze ${tSpitze}`);
  const fuss = zelleBei(r, c + 150, c);
  assert.ok(G.topex(r, { richtungen: [270], grenzdistanz_m: 300 }).werte[fuss] > 15);
});

test('Rinne: Achse ist Tal und Kaltluftlage, Flanken sind keine Kaltluftlage', () => {
  const r = rinne();
  const ne = G.neigungExposition(r);
  const lage = G.lageindex(r, ne.neigung, [50, 150]);
  const c = 81 * 5 / 2;
  const achse = zelleBei(r, c, 300), flanke = zelleBei(r, c + 120, 300);
  assert.ok(lage.klein[achse] < 0 && lage.gross[achse] < 0, 'TPI in der Achse negativ');
  assert.equal(G.HANGKLASSEN[lage.klasse[achse]], 'tal');
  nah(ne.neigung[achse], Math.atan(0.02) * 180 / Math.PI, 0.05, 'Längsgefälle in der Achse');
  const kl = G.kaltluftlage(lage.klasseTal, ne.neigung, G.senkentiefe(r));
  assert.equal(G.KALTLUFTSTUFEN[kl[achse]], 'stark');
  assert.equal(G.KALTLUFTSTUFEN[kl[flanke]], 'keine');
  // Flanken: Die Ostflanke steigt nach Osten und fällt nach Westen (mit etwas Längsgefälle nach Süden)
  const soll = Math.atan2(-0.25, -0.02) * 180 / Math.PI + 360;
  assert.ok(winkelAbstand(ne.exposition[flanke], soll) < 0.5, `Ostflanke ${ne.exposition[flanke]} statt ${soll}`);
  assert.ok(winkelAbstand(ne.exposition[zelleBei(r, c - 120, 300)], 360 - soll) < 0.5);
  // Feuchteindex: Achse oben in der Rangfolge
  const tw = G.feuchteindex(r, ne.neigung);
  assert.ok(tw.rang[achse] > 0.95, `Rang Achse ${tw.rang[achse]}`);
  assert.ok(tw.rang[flanke] < 0.6);
});

test('Sattel: TPI im Inneren null (Mittelwerteigenschaft), Sattelpunkt eben und ohne Kaltluft', () => {
  const r = sattel();
  const ne = G.neigungExposition(r);
  const t = G.tpi(r, 60);
  const c = 101 * 5 / 2;
  for (const [dx, dy] of [[0, 0], [80, 0], [0, 80], [-60, 50]]) nah(t[zelleBei(r, c + dx, c + dy)], 0, 0.15, 'TPI');
  const mitte = zelleBei(r, c, c);
  assert.ok(ne.neigung[mitte] < 0.5);
  const lage = G.lageindex(r, ne.neigung, [50, 100]);
  const kl = G.kaltluftlage(lage.klasseTal, ne.neigung, G.senkentiefe(r));
  assert.equal(kl[mitte], 0);
});

test('Plateau mit Rand: Inneres eben, Kante oben, Fuß unten, Ebene darunter eben', () => {
  const r = plateau();
  const ne = G.neigungExposition(r);
  const lage = G.lageindex(r, ne.neigung, [50, 250]);
  const c = 1000 / 2;
  const kl = (d) => G.HANGKLASSEN[lage.klasse[zelleBei(r, c + d, c)]];
  assert.equal(kl(0), 'ebene');
  assert.ok(['oberhang', 'ruecken'].includes(kl(300)), `Kante ${kl(300)}`);
  assert.ok(['unterhang', 'tal'].includes(kl(430)), `Fuß ${kl(430)}`);
  assert.equal(kl(365), 'mittelhang');
  // Böschungsneigung exakt
  nah(ne.neigung[zelleBei(r, c + 360, c)], Math.atan(0.4) * 180 / Math.PI, 0.1, 'Böschung');
});

test('Drehung um 90°: Exposition dreht mit, Neigung, TPI und Topex bleiben', () => {
  const r = wellen();
  const d = G.drehe90(r);
  assert.equal(d.breite, r.hoehe);
  const ne = G.neigungExposition(r), nd = G.neigungExposition(d);
  const t = G.tpi(r, 40), td = G.tpi(d, 40);
  const tx = G.topex(r, { richtungen: [200, 250], grenzdistanz_m: 100 }).werte;
  const txd = G.topex(d, { richtungen: [290, 340], grenzdistanz_m: 100 }).werte;
  const H = r.hoehe;
  let geprueft = 0;
  for (let j = 1; j < r.hoehe - 1; j++) for (let i = 1; i < r.breite - 1; i++) {
    const p = j * r.breite + i, q = i * H + (H - 1 - j);
    nah(nd.neigung[q], ne.neigung[p], 1e-3, 'Neigung');
    nah(td[q], t[p], 1e-3, 'TPI');
    nah(txd[q], tx[p], 1e-3, 'Topex');
    if (ne.neigung[p] > 3) { assert.ok(winkelAbstand(nd.exposition[q], ne.exposition[p] + 90) < 1e-3); geprueft++; }
  }
  assert.ok(geprueft > 1000);
});

test('Horizontwinkel auf der schiefen Ebene exakt; Rand verkürzt den Strahl', () => {
  const r = schiefeEbene(10, 90, 100, 20, 5); // Gefälle nach Osten: im Westen steigt das Gelände
  const w = G.horizontwinkel(r, 270, 200), o = G.horizontwinkel(r, 90, 200);
  const p = 10 * 100 + 60;
  nah(w.winkel[p], 10, 1e-3, 'Richtung West');
  nah(o.winkel[p], -10, 1e-3, 'Richtung Ost');
  assert.equal(w.reichweite[p], 200);
  const randnah = 10 * 100 + 5;
  assert.ok(w.reichweite[randnah] < 200);
  assert.ok(Number.isNaN(w.winkel[10 * 100]));
  const t = G.topex(r, { richtungen: [270, 90], grenzdistanz_m: 200 });
  nah(t.werte[p], 0, 1e-3, 'Summe West + Ost');
  nah(G.topex(r, { richtungen: [270, 270], grenzdistanz_m: 200, art: 'mittel' }).werte[p], 10, 1e-3, 'Mittel');
  assert.deepEqual(G.luvRichtungen(247.5), [232.5, 262.5]);
});

test('Senke: Tiefe nach dem Füllen, Kaltluftlage stark', () => {
  const r = schuessel(2, 40);
  const tiefe = G.senkentiefe(r);
  const c = 41 * 5 / 2;
  const mitte = zelleBei(r, c, c);
  assert.ok(tiefe[mitte] > 1.5 && tiefe[mitte] < 2.5, `Tiefe ${tiefe[mitte]}`);
  assert.equal(tiefe[0], 0);
  const ne = G.neigungExposition(r);
  const lage = G.lageindex(r, ne.neigung, [30, 60]);
  assert.equal(G.kaltluftlage(lage.klasseTal, ne.neigung, tiefe)[mitte], 2);
});

test('Rang: gleichmäßig von 0 bis 1, NaN bleibt NaN', () => {
  const rg = G.rang(Float32Array.from([3, 1, NaN, 2, 2]));
  assert.deepEqual([...rg].map((v) => (Number.isNaN(v) ? 'x' : v)), [1, 0, 'x', 0.5, 0.5]);
});
