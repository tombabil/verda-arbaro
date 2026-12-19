// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Buchdrucker: Nachrechnung Thüringen 2018–2025 (offen dokumentiert in PRUEFBERICHT.md), Kopplung Sturm → Käfer,
// Spieleraktionen, Höhenlage.

import test from 'node:test';
import assert from 'node:assert/strict';
import { regionAusGeschichte, bestandJahr } from '../index.js';
import { beobachtungKaefer, schadholzAusBefall, einschlagVerzug } from '../werkzeug/kalibriere.mjs';
import { bestandAus, zufallAus } from './hilfen.js';

const { verlauf } = regionAusGeschichte(2026);
const befall = Object.fromEntries(verlauf.map((v) => [v.jahr, v.kaefer.befallMioM3]));
const B = beobachtungKaefer();
// Stand 2: Befall 2018–2024 belegt, 2025 aus Januar–September hochgerechnet
const beobachtet = (j) => (B.befall[j] ?? B.teiljahr[j]);
const modell = (j) => befall[j];

test('Nachrechnung 2018–2022: Summe innerhalb Faktor 1,6 der Beobachtung', () => {
  let m = 0;
  let o = 0;
  for (let j = 2018; j <= 2022; j++) { m += modell(j); o += beobachtet(j); }
  assert.ok(m / o > 1 / 1.6 && m / o < 1.6, `Modell ${m.toFixed(2)} gegen ${o.toFixed(2)} Mio. m³`);
});

test('Nachrechnung 2018–2025: Summe innerhalb Faktor 1,3, jedes Jahr innerhalb Faktor 5', () => {
  let m = 0;
  let o = 0;
  for (let j = 2018; j <= 2025; j++) {
    m += modell(j);
    o += beobachtet(j);
    const q = modell(j) / beobachtet(j);
    assert.ok(q > 1 / 5 && q < 5, `${j}: ${modell(j).toFixed(2)} gegen ${beobachtet(j)}`);
  }
  assert.ok(m / o > 1 / 1.3 && m / o < 1.3, `Modell ${m.toFixed(2)} gegen ${o.toFixed(2)} Mio. m³`);
});

test('Nachrechnung: 2003 und 2026 in der richtigen Größenordnung, ruhige Jahre 2010–2017 unter dem Befall 2018', () => {
  const [u2003, o2003] = B.befallSpanne[2003]; // umstritten: Grafik gegen Waldschutzinformation
  assert.ok(befall[2003] > 0.5 * u2003 && befall[2003] < 2 * o2003);
  assert.ok(befall[2026] / B.teiljahr[2026] > 1 / 10 && befall[2026] / B.teiljahr[2026] < 10);
  for (let j = 2010; j <= 2017; j++) assert.ok(befall[j] < B.befall[2018], String(j));
  assert.ok(befall[2002] < 0.1);
});

const fichten = () => bestandAus([['fichte', 35, 28, 350]], { hoehenstufe: 'submontan' });
const info2019 = verlauf.find((v) => v.jahr === 2019);
const info2010 = verlauf.find((v) => v.jahr === 2010);

function kaeferAnteil({ info = info2019, kontext = {}, aktionen = {}, bestand = fichten(), zustand = {} } = {}) {
  const e = bestandJahr({ bestand, info: { ...info, grosssturm: null, grossschnee: null }, kontext, aktionen, zustand, zufall: zufallAus(1) });
  return e.ereignisse.kaefer.befallsanteil;
}

test('Kopplung Sturm → Käfer: liegendes Fichtenholz erhöht den Befall, Aufarbeitung senkt ihn', () => {
  const b = fichten();
  const ohne = kaeferAnteil({ bestand: b, info: info2010 });
  // Sturmholz im Bestand erzwingen: Großsturm, der den Bestand sicher trifft
  const info = { ...info2010, grosssturm: { name: 'Prüfsturm', schadholzMioFm: 3, flaechenanteil: 10, sturmholzFichteMioM3: 0 } };
  const mit = bestandJahr({ bestand: b, info, zufall: zufallAus(1) });
  const aufgearbeitet = bestandJahr({ bestand: b, info, aktionen: { sturmholzAufarbeitung: 1 }, zufall: zufallAus(1) });
  assert.ok(mit.ereignisse.liegendFichte > 0);
  assert.ok(mit.ereignisse.kaefer.befallsanteil > ohne * 1.5, `${mit.ereignisse.kaefer.befallsanteil} gegen ${ohne}`);
  assert.equal(aufgearbeitet.ereignisse.liegendFichte, 0);
  assert.ok(aufgearbeitet.ereignisse.kaefer.befallsanteil < mit.ereignisse.kaefer.befallsanteil);
});

// Stand 2: Nach Sturm steigt der Befall meist erst im Folgejahr (em-befall-nach-sturm-verzoegerung-th;
// Langzeitreihe 2007: 0,14, 2008: 0,37 Mio. Fm). Stand 1 prüfte den Anstieg noch im Sturmjahr.
test('Kopplung in der Region: Kyrill 2007 hebt den Befall im Folgejahr 2008 an', () => {
  assert.ok(befall[2008] > 2 * befall[2007], `${befall[2008]} gegen ${befall[2007]}`);
  assert.ok(befall[2008] > 2 * befall[2006]);
});

test('Einschlagsstatistik 2018–2025: Summe innerhalb Faktor 1,3, jedes Jahr innerhalb Faktor 2', () => {
  const ez = einschlagVerzug(B);
  let m = 0;
  let o = 0;
  for (let j = 2018; j <= 2025; j++) {
    const e = schadholzAusBefall(befall, j, ez);
    m += e;
    o += B.einschlag[j];
    assert.ok(e / B.einschlag[j] > 1 / 2 && e / B.einschlag[j] < 2, `${j}: ${e.toFixed(2)} gegen ${B.einschlag[j]}`);
  }
  assert.ok(m / o > 1 / 1.3 && m / o < 1.3, `Modell ${m.toFixed(2)} gegen ${o.toFixed(2)} Mio. m³`);
});

test('Höhenstufen: Kalamität beginnt unten und wandert nach oben (Gipfeljahr planar ≤ submontan ≤ montan)', () => {
  const gipfel = (k) => verlauf.filter((v) => v.jahr >= 2018).reduce((b, v) => (v.kaefer.stufen[k].befallMioM3 > b.v ? { j: v.jahr, v: v.kaefer.stufen[k].befallMioM3 } : b), { j: 0, v: -1 }).j;
  const [p, s, m] = ['planar_kollin', 'submontan', 'montan'].map(gipfel);
  assert.ok(p <= s && s <= m && p < m, `${p} ${s} ${m}`);
  // Summen der Stufen = Landeswert
  for (const v of verlauf) {
    const summe = Object.values(v.kaefer.stufen).reduce((x, st) => x + st.befallMioM3, 0);
    assert.ok(Math.abs(summe - v.kaefer.befallMioM3) < 1e-9);
  }
});

test('Saubere Waldwirtschaft (Sanierung) dämpft, Nachbarbefall verstärkt den Befall', () => {
  const zustand = { kaefer: { aVorjahr: 0.05 } };
  const mittel = kaeferAnteil({ zustand });
  const sauber = kaeferAnteil({ zustand, aktionen: { sanierung: 0.95 } });
  const nachlaessig = kaeferAnteil({ zustand, aktionen: { sanierung: 0 } });
  assert.ok(sauber < mittel && mittel < nachlaessig);
  assert.ok(kaeferAnteil({ kontext: { nachbarBefall: 0.2 } }) > kaeferAnteil({ kontext: { nachbarBefall: 0 } }));
});

test('Höhenlage: montan weniger Befall als planar-kollin; junge Fichten und andere Arten nicht befallen', () => {
  const planar = bestandAus([['fichte', 35, 28, 350]], { hoehenstufe: 'planar_kollin' });
  const montan = bestandAus([['fichte', 35, 28, 350]], { hoehenstufe: 'montan' });
  assert.ok(kaeferAnteil({ bestand: montan }) < kaeferAnteil({ bestand: planar }));
  const jung = bestandAus([['fichte', 12, 11, 2000], ['kiefer', 35, 28, 300]]);
  const e = bestandJahr({ bestand: jung, info: info2019, zufall: zufallAus(2) });
  assert.equal(e.abgaenge.filter((a) => a.ursache === 'borkenkaefer').length, 0);
});
