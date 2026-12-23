// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// 23.12.2026, Nachrecherche Holz und Betriebswirtschaft: Beitragsformel mit Nutzungssatz, Maschinen- und Arbeitszeiten aus
// deutschen Erhebungen, Erntekosten im Starkholz, Grundsteuer außerhalb des Waldes, Vollzeitkräfte.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as W from '../index.js';

const z = W.standardZahlen();
const nah = (ist, soll, tol, text) => assert.ok(Math.abs(ist - soll) <= tol, `${text ?? ''} ist ${ist}, soll ${soll} ± ${tol}`);

test('SVLFG: Prüfwerte der Satzung (130 ha mit 6,5 Fm; 100 ha: 1.818 €) und Tafel des Eintrags bis 1.000 ha', () => {
  nah(W.svlfgBer(z, 130, 6.5).ber, z.wert('nhb-svlfg-ber-130ha-6-5'), 0.0005, '130 ha');
  nah(W.berufsgenossenschaft(z, 100), z.wert('nhb-svlfg-beitrag-100ha-2025'), 1, '100 ha');
  // Tafel in wissen/alltag/unfallversicherung-svlfg.md, Nutzungssatz 4 / 5 / 7 Fm je ha
  for (const [ha, ...soll] of [[200, 2833, 2898, 3027], [500, 4849, 5032, 5399], [1000, 7095, 7405, 8026]]) {
    [4, 5, 7].forEach((ns, i) => nah(W.berufsgenossenschaft(z, ha, ns), soll[i], 1, `${ha} ha, ${ns} Fm`));
  }
});

test('SVLFG: Nutzungssatz wirkt nur über 100 ha, mindestens 4 Fm, ab 1.000 ha gleicher Satz je ha', () => {
  assert.equal(W.berufsgenossenschaft(z, 75, 9), W.berufsgenossenschaft(z, 75));
  assert.equal(W.svlfgBer(z, 300, 1).ber, W.svlfgBer(z, 300, 4).ber);
  assert.equal(W.svlfgBer(z, 300).ber, W.svlfgBer(z, 300, 5).ber, 'Vorgabe 5 Fm');
  nah(W.svlfgBer(z, 1600, 7).ber / 1600, W.svlfgBer(z, 1000, 7).ber / 1000, 1e-12, 'Satz je ha');
  nah(W.svlfgBer(z, 100.0001, 7).ber, W.svlfgBer(z, 100).ber, 1e-3, 'kein Knick bei 100 ha');
  const s = W.svlfgBer(z, 1000);
  assert.ok(s.spanne[0] < s.ber && s.ber < s.spanne[1]);
  assert.deepEqual(W.svlfgBer(z, 1000, 6).spanne, [W.svlfgBer(z, 1000, 6).ber, W.svlfgBer(z, 1000, 6).ber], 'eigene Angabe: keine Spanne');
  const posten = (o) => W.fixkosten(z, { flaeche: 1000, wuchsgebiet: 35, ...o }).find((p) => p.unterart === 'berufsgenossenschaft').betrag;
  assert.equal(posten({ nutzungssatz: 7 }), W.berufsgenossenschaft(z, 1000, 7));
  assert.equal(posten({}), W.berufsgenossenschaft(z, 1000));
  assert.throws(() => W.svlfgBer(z, 300, -1), /Nutzungssatz/);
});

test('Maschinenzeiten: schwaches Holz nach Leistungstafel, ab 0,6 Efm deutsche Erhebungen; fallen mit der Stückmasse', () => {
  nah(W.maschinenzeit(z, 'harvester', 0.31), 1 / z.wert('ve-hf-leistung-harvester-sv-0-31'), 1e-12);
  nah(W.maschinenzeit(z, 'harvester', 0.75), (z.wert('nh-harvester-mas-je-fm-tagesaufschriebe-0-6fm') + z.wert('nh-harvester-mas-je-efm-fichte-bhd-30-metaanalyse')) / 2, 1e-12);
  nah(W.maschinenzeit(z, 'forwarder', 1.375), z.wert('nh-forwarder-mas-je-efm-bhd-40-metaanalyse'), 1e-12);
  assert.equal(W.maschinenzeit(z, 'forwarder', 5), W.maschinenzeit(z, 'forwarder', 1.375), 'über den Belegen konstant');
  for (const m of ['harvester', 'forwarder']) {
    let alt = Infinity;
    for (let sv = 0.13; sv < 1.4; sv += 0.05) { const h = W.maschinenzeit(z, m, sv); assert.ok(h < alt, `${m} ${sv}`); alt = h; }
  }
  assert.throws(() => W.maschinenzeit(z, 'seilkran', 1), /unbekannte Maschine/);
});

test('Harvesterkosten: keine Senke und kein Sprung im Starkholz, ab 30 cm im Rahmen der niedersächsischen Ansätze', () => {
  nah(W.harvesterkosten(z, 1.19).satz, W.harvesterkosten(z, 1.21).satz, 1e-9, 'Tafelgrenze');
  for (const [bhd, sv] of [[30, 0.75], [40, 1.42], [50, 2.4]]) {
    const r = W.harvesterkosten(z, sv);
    const nds = W.erntekostenNiedersachsen(z, 'fichte', bhd);
    nah(r.satz / nds, 1, 0.13, `Fichte ${bhd} cm`);
    assert.ok(r.spanne[0] <= r.satz && r.satz <= r.spanne[1] && nds <= r.spanne[1]);
  }
});

test('Motormanuell: starkes Laubholz nach Arbeitszeit, schwächeres und Nadelholz höchstens der bisherige Satz', () => {
  const fva = W.fvaSatz(z, 'erntekosten-fva-motormanuell-laubholz');
  const satz = (art, bhd, stueckmasse) => W.erntekostensatz(z, 'motormanuell', { art, bhd, stueckmasse });
  assert.equal(satz('buche', 25, 0.47).satz, fva);
  const stark = satz('buche', 40, 1.7);
  nah(stark.satz, W.motormanuellZeitkosten(z, { art: 'buche', bhd: 40, stueckmasse: 1.7 }), 1e-12);
  nah(stark.satz / z.wert('nh-erntekosten-nds-buche-bhd-40'), 1, 0.05, 'Buche 40 cm gegen Niedersachsen');
  assert.equal(stark.kennung, 'sa-motormanuell-zeitkosten');
  nah(satz('fichte', 40, 1.5).satz / W.fvaSatz(z, 'erntekosten-fva-motormanuell-nadelholz'), 1, 0.05, 'Nadelholz fast unverändert');
  for (const [art, bhd, sv] of [['buche', 20, 0.24], ['buche', 30, 0.78], ['eiche', 50, 3], ['fichte', 30, 0.7]]) {
    const r = satz(art, bhd, sv);
    assert.ok(r.spanne[0] <= r.satz && r.satz <= r.spanne[1], `${art} ${bhd}`);
  }
});

test('Grundsteuer: Grünland mit Zahl 40 trifft das Rechenbeispiel; Nichtwald kommt zur Waldfläche hinzu', () => {
  const g = (nichtwald, flaeche = 0) => W.grundsteuer(z, { flaeche, wuchsgebiet: 35, nichtwald });
  nah(g([{ art: 'gruenland', flaeche: 1 }]), z.wert('nhb-grst-gruenland-je-ha-gz40'), 0.01, 'Grünland');
  assert.equal(g([{ art: 'gruenland', flaeche: 1, zahl: 40 }]), g([{ art: 'gruenland', flaeche: 1 }]));
  assert.equal(g([{ art: 'unland', flaeche: 3 }]), 0);
  assert.ok(g([{ art: 'geringstland', flaeche: 1 }]) < g([{ art: 'wasser', flaeche: 1 }]));
  nah(g([{ art: 'gruenland', flaeche: 2 }], 10), g([], 10) + 2 * g([{ art: 'gruenland', flaeche: 1 }]), 1e-9);
  assert.throws(() => g([{ art: 'moor', flaeche: 1 }]), /kein Bewertungsfaktor/);
  const p = (o) => W.fixkosten(z, { flaeche: 10, wuchsgebiet: 35, ...o }).find((x) => x.unterart === 'grundsteuer');
  nah(p({ nichtwald: [{ art: 'gruenland', flaeche: 1 }] }).betrag - p({}).betrag, z.wert('nhb-grst-gruenland-je-ha-gz40'), 0.01, 'fixkosten');
  assert.ok(!p({}).kennungen.includes('sa-grundsteuer-nichtwald'));
});

test('Personal: Vollzeitkräfte der Lohnarbeit als Spanne aus belegten Jahresstunden, Vergleich mit der Betriebsklasse', () => {
  const p = W.personalkosten(z, 1000);
  assert.deepEqual(p.vollzeitkraefteLohn.spanne, [2600 / 1819, 2600 / 1548]);
  assert.equal(p.vergleich.akJeBetrieb.wert, z.wert('nhb-ak-je-betrieb-pw-ab-1000'));
  assert.equal(W.personalkosten(z, 300).vergleich.akJeBetrieb.kennung, 'nhb-ak-je-betrieb-pw-200-500');
});
