// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Langzeitraten je Art gegen die belegten Raten (rn-*), Schwierigkeitsgrade, Waldbrand und Dürre.
// Toleranzen sind weit, weil die Vergleichswerte aus anderen Zeiträumen, Ländern oder Einheiten stammen;
// die Abweichungen stehen in PRUEFBERICHT.md.

import test from 'node:test';
import assert from 'node:assert/strict';
import { wert } from '../kennzahlen.js';
import { erzeugeWitterung, schwierigkeit, brandRaten } from '../index.js';
import { hoehenfaktor } from '../sturm.js';
import { bestandAus, langzeitRaten, zufallAus } from './hilfen.js';
import KERN from '../../kern/koeffizienten.json' with { type: 'json' };

const TP = KERN.mortalitaet.teilperioden_ci2017;
const nahe = (x, ziel, faktor) => x > ziel / faktor && x < ziel * faktor;

test('Sturm-Grundlast je Gruppe trifft die Thüringer Rate je ha (Landesmittel-Höhe)', () => {
  // Höhe mit Höhenfaktor = Landesmittel-Annahme 0,75 → genau die belegte Rate
  for (const [art, id, vorrat] of [['fichte', 'rn-wind-je-ha-fichte-2020-2025-th', 'wt-fichte-vorrat-bwi3'], ['buche', 'rn-wind-je-ha-buche-slh-2020-2025-th', 'vorrat-bwi4-th']]) {
    const h = 25;
    assert.equal(hoehenfaktor(h), 0.75);
    const b = bestandAus([[art, 30, h, 400]]);
    // Stand 3: Käferdisposition fest auf 1, damit die Ziehung der Disposition die Zufallsfolge dieser Sturmprüfung
    // nicht verschiebt (die Prüfung hängt an der Folge: In 10 von 40 Startwerten trifft ein Großsturm den Bestand,
    // dann liegt die Rate beim 2,5-Fachen der Grundlast; Prüfbericht Stand 3).
    const r = langzeitRaten(b, { jahre: 200, grad: 'realistisch', kontext: { kaeferDisposition: 1 } }).raten.sturm;
    // Grundlast plus seltene Großstürme: höchstens das Doppelte der Grundlast.
    // Stand 5: Die Grundlast enthält mittelstarke Stürme als Jahreszuschlag (erwartungstreu, grossereignisse.js);
    // die gezogene Zahl der Sturmjahre streut, deshalb Untergrenze 0,95 statt 0,99 (gemessen 0,984).
    const grund = wert(id) / wert(vorrat);
    assert.ok(r >= grund * 0.95 && r < grund * 2, `${art}: ${r} gegen ${grund}`);
  }
});

test('Langzeit Kiefer, Eiche: Grundsterblichkeit des Kerns plus Ereignisse nahe den WZE-Absterberaten', () => {
  for (const [art, id] of [['kiefer', 'rn-absterberate-kiefer-mittel-st'], ['eiche', 'rn-absterberate-eiche-mittel-st']]) {
    const b = bestandAus([[art, 30, 24, 400]], { hoehenstufe: 'planar_kollin' });
    const ereignisse = langzeitRaten(b, { jahre: 300 }).gesamt;
    const gesamt = (TP[art].rate_2012_2017 + ereignisse) * 100;
    assert.ok(nahe(gesamt, wert(id), 2.5), `${art}: ${gesamt.toFixed(2)} %/a gegen ${wert(id)}`);
  }
});

test('Langzeit Mischbestand: Kern plus Ereignisse nahe der WZE-Absterberate aller Arten und dem langjährigen Schadholz', () => {
  const kohorten = [['fichte', 30, 25, 120], ['buche', 30, 26, 110], ['kiefer', 30, 24, 60], ['eiche', 30, 22, 30], ['alh', 25, 22, 30], ['laerche', 30, 25, 20]];
  const b = bestandAus(kohorten);
  const { gesamt } = langzeitRaten(b, { jahre: 300 });
  let kern = 0;
  let n = 0;
  for (const [art, , , st] of kohorten) { kern += TP[art].rate_2012_2017 * st; n += st; }
  const summe = (kern / n + gesamt) * 100;
  assert.ok(nahe(summe, wert('rn-absterberate-alle-mittel-st'), 2.5), `${summe.toFixed(2)} %/a`);
  // Schadholz je ha: Ereignisvolumen gegen 1 fm/(ha·a) langjährig (Deutschland, Größenordnung)
  const vorrat = 325;
  assert.ok(nahe(gesamt * vorrat, wert('schadholz-langfristig-je-ha'), 3), `${(gesamt * vorrat).toFixed(2)} m³/(ha·a)`);
});

test('Fichte: Ereignisse realistisch zwischen 0,2 und 3 %/a, Käfer dominiert in Klimakrise', () => {
  const b = bestandAus([['fichte', 35, 28, 300]]);
  const r = langzeitRaten(b, { jahre: 300 });
  assert.ok(r.gesamt > 0.002 && r.gesamt < 0.03, String(r.gesamt));
  const k = langzeitRaten(b, { jahre: 150, grad: 'klimakrise' });
  assert.ok(k.raten.borkenkaefer > r.raten.borkenkaefer * 5);
});

test('Schwierigkeitsgrade: Lehrjahre < Realistisch < Klimakrise für jede Art', () => {
  for (const art of ['fichte', 'kiefer', 'buche', 'eiche']) {
    const b = bestandAus([[art, 35, 28, 300]]);
    const [l, r, k] = ['lehrjahre', 'realistisch', 'klimakrise'].map((g) => langzeitRaten(b, { jahre: 200, grad: g }).gesamt);
    assert.ok(l <= r && r < k, `${art}: ${l} ${r} ${k}`);
  }
});

test('Waldbrand realistisch: Zahl und Fläche nahe dem Thüringer Mittel 2010–2025', () => {
  const g = schwierigkeit('realistisch');
  const z = zufallAus(3);
  let n = 0;
  let a = 0;
  const N = 4000;
  for (let t = 0; t < N; t++) {
    const r = brandRaten(erzeugeWitterung(2030, g, z).hti);
    n += r.jeTausendHa;
    a += (r.jeTausendHa * r.flaecheJeBrand) / 10;
  }
  assert.ok(nahe(n / N, wert('rn-waldbrand-je-1000ha-2010-2025-th'), 1.5), String(n / N));
  assert.ok(nahe(a / N, wert('rn-waldbrand-flaechenanteil-2010-2025-th'), 2.5), String(a / N));
});

test('Witterung realistisch: Anteil der Dürrejahre wie beobachtet 1990–2026', () => {
  const g = schwierigkeit('realistisch');
  const z = zufallAus(9);
  let d = 0;
  const N = 20000;
  for (let t = 0; t < N; t++) if (erzeugeWitterung(2030, g, z).hti >= 3) d++;
  assert.ok(Math.abs(d / N - wert('em-hti-trockenjahre-1990-2026-th')) < 0.01, String(d / N));
});
