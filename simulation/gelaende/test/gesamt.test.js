// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Gesamtablauf auf einem künstlichen Gelände: Ergebnisse vollständig, Herkunft je Wert, Werte je Bestand.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../index.js';
import { nah, plateau, zelleBei } from './hilfen.js';
import { duerreBestand, duerreRate, neigungsfaktorBuche } from '../../ereignisse/duerre.js';

// Hochfläche mit Böschung, auf 1 m angelegt und im Ablauf auf 5 m vergröbert
const fein = plateau(300, 0.4, 50, 1000, 1000, 1);
const g = G.berechneGelaende(fein, { strahlung: { breiteGrad: 51 } });
const f = G.standortfaktoren(g);

test('Vergröbern im Ablauf (Standard sa-zellweite) und alle Größen vorhanden', () => {
  assert.equal(g.raster.zelle_m, G.annahme('sa-zellweite'));
  assert.equal(g.raster.breite, 200);
  for (const k of ['neigung', 'exposition', 'expositionsklasse', 'hangklasse', 'waerme', 'senkentiefe', 'kaltluft']) {
    assert.equal(g[k].length, 200 * 200, k);
  }
  assert.equal(g.topexLuv.werte.length, 200 * 200);
  assert.ok(g.feuchte.rang.length === 200 * 200);
  for (const art of G.ARTEN) assert.equal(f.bonitaet[art].length, 200 * 200);
});

test('Jeder Wert einer Zelle nennt seine Herkunft, nur bekannte Kennungen', () => {
  const p = zelleBei(g.raster, 500 + 300, 500);
  const z = G.standortAnZelle(g, p);
  for (const teil of [z.spaetfrost, z.sturm, z.disposition, z.ernte, ...Object.values(z.bonitaet)]) {
    assert.ok(Array.isArray(teil.herkunft) && teil.herkunft.length > 0);
    for (const h of teil.herkunft) assert.ok(G.hat(h.kennung), h.kennung);
  }
  for (const h of [...g.herkunft, ...f.herkunft]) {
    assert.ok(G.hat(h.kennung), h.kennung);
    assert.ok(['kennzahl', 'spielannahme'].includes(h.art));
  }
  assert.ok(['oberhang', 'ruecken'].includes(z.hangklasse));
  assert.ok(z.bonitaet.buche.faktor < 1, 'Kante schlechter');
});

test('Böschungsfuß: Unterhang oder Tal, Bonität besser oder gleich; Kante schlechter', () => {
  const fuss = zelleBei(g.raster, 500 + 430, 500);
  assert.ok(['unterhang', 'tal'].includes(G.HANGKLASSEN[g.hangklasse[fuss]]));
  assert.ok(f.bonitaet.kiefer[fuss] > 1);
  const kante = zelleBei(g.raster, 500 + 300, 500);
  assert.ok(f.bonitaet.buche[kante] < 1);
});

test('Sturm: Westkante der Hochfläche freier als ihr Lee und als der Fuß im Osten', () => {
  const west = zelleBei(g.raster, 500 - 300, 500), ostFuss = zelleBei(g.raster, 500 + 440, 500);
  assert.ok(f.sturm[west] > f.sturm[ostFuss]);
  nah(G.quantil(f.sturm, 0.5), 1, 0.05, 'Median etwa 1');
});

test('Werte je Bestand: Mehrheitsregel, Mittel, Gelände für das Wirtschaftsmodul', () => {
  // Bestand = Zellen der Südböschung
  const zellen = [];
  for (let p = 0; p < g.neigung.length; p++) if (g.expositionsklasse[p] === 2 && g.neigung[p] > 15) zellen.push(p);
  const b = G.bestandWerte(g, f, zellen);
  assert.equal(b.kontext.exposition, 'sued');
  assert.equal(b.kontext.kuppe, false);
  nah(b.gelaende.hangneigung, 40, 1.5, 'Hangneigung in Prozent');
  assert.ok(b.kaeferFaktor > 1 && b.duerreFaktor > 1);
  assert.ok(b.bonitaetFaktor.buche > 0.8 && b.bonitaetFaktor.buche < 1.15);
  // Maske statt Liste
  const maske = new Uint8Array(g.neigung.length);
  for (const p of zellen) maske[p] = 1;
  nah(G.bestandWerte(g, f, maske).sturmFaktor, b.sturmFaktor, 1e-12);
  assert.throws(() => G.bestandWerte(g, f, []));
});

test('Hangneigung im Kontext: Dürre der Buche im Ereignismodul folgt der Neigung des Bestands', () => {
  const bestand = (bed) => {
    const zellen = [];
    for (let p = 0; p < g.neigung.length; p++) if (bed(p)) zellen.push(p);
    return G.bestandWerte(g, f, zellen);
  };
  const steil = bestand((p) => g.neigung[p] > 15);
  const flach = bestand((p) => g.neigung[p] < 1);
  assert.equal(steil.kontext.hangneigung, steil.gelaende.hangneigung);
  // der Kontext geht unverändert an das Ereignismodul: % hinein, Grad erst dort
  const erwartet = neigungsfaktorBuche(steil.kontext.hangneigung) / neigungsfaktorBuche(flach.kontext.hangneigung);
  assert.ok(erwartet > 1.5, `steiler Hang gegen Ebene ${erwartet}`);
  nah(duerreRate('buche', 0.3, steil.kontext) / duerreRate('buche', 0.3, flach.kontext), erwartet, 1e-9);
  assert.equal(duerreRate('eiche', 0.3, steil.kontext), duerreRate('eiche', 0.3, flach.kontext));
  // ganzer Weg über die Abgangsliste: derselbe Bestand, derselbe Zufall, mehr tote Buchen am Steilhang
  const tote = (kontext) => {
    const baeume = Array.from({ length: 50 }, (_, i) => ({ id: i + 1, art: 'buche', bhd: 40, hoehe: 28, alter: 120, n: 5 }));
    const rest = new Map(baeume.map((b) => [b.id, b.n]));
    const { abgaenge } = duerreBestand({ baeume, rest, flaeche: 1, D: 0.3, kontext: { ...kontext, nutzung: 'bewirtschaftet' }, zufall: () => 0.5, vol: () => 1 });
    return abgaenge.reduce((s, a) => s + a.n, 0);
  };
  nah(tote(steil.kontext) / tote(flach.kontext), erwartet, 1e-6);
});

test('Schalter Hochfläche: ebene Zellen der Hochfläche erhalten einen gedämpften Abschlag', () => {
  const mitte = zelleBei(g.raster, 500, 500);
  assert.equal(G.HANGKLASSEN[g.hangklasse[mitte]], 'ebene');
  nah(f.bonitaet.buche[mitte], 1, 1e-6);
  const h = G.standortfaktoren(g, { hochflaeche: true });
  if (g.lage.zGross[mitte] > 0) nah(h.bonitaet.buche[mitte], Math.sqrt(0.855), 1e-6);
  assert.ok(h.herkunft.some((x) => x.kennung === 'sa-bonitaet-hochflaeche'));
});

test('Ergebnis hängt nicht vom Zufall ab (zweimal gerechnet = gleich)', () => {
  const g2 = G.berechneGelaende(fein, { strahlung: { breiteGrad: 51 } });
  assert.deepEqual(g2.hangklasse, g.hangklasse);
  assert.deepEqual(G.standortfaktoren(g2).sturm, f.sturm);
});
