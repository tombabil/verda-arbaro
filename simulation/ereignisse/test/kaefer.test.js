// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Buchdrucker: Nachrechnung Thüringen 2018–2025 (offen dokumentiert in PRUEFBERICHT.md), Kopplung Sturm → Käfer,
// Spieleraktionen, Höhenlage.

import test from 'node:test';
import assert from 'node:assert/strict';
import { regionAusGeschichte, bestandJahr } from '../index.js';
import { beobachtungKaefer, schadholzAusBefall } from '../werkzeug/kalibriere.mjs';
import { bestandAus, zufallAus } from './hilfen.js';

const { verlauf } = regionAusGeschichte(2026);
const befall = Object.fromEntries(verlauf.map((v) => [v.jahr, v.kaefer.befallMioM3]));
const B = beobachtungKaefer();
const beobachtet = (j) => (B.befall[j] ?? B.schadholz[j]);
const modell = (j) => (B.befall[j] != null ? befall[j] : schadholzAusBefall(befall, j));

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
  assert.ok(befall[2003] / B.befall[2003] > 0.5 && befall[2003] / B.befall[2003] < 2);
  assert.ok(befall[2026] / B.befall[2026] > 1 / 10 && befall[2026] / B.befall[2026] < 10);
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

test('Kopplung in der Region: Kyrill 2007 hebt den Befall gegenüber 2006 an', () => {
  assert.ok(befall[2007] > 2 * befall[2006]);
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
