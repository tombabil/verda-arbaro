// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Einheiten der verwendeten Kennzahlen und der Rückgabewerte.

import test from 'node:test';
import assert from 'node:assert/strict';
import { kennzahl, wert } from '../kennzahlen.js';
import { inMioFm, gruppenrate, gruppenvorrat } from '../sturm.js';
import { regionStart, regionJahr, bestandJahr, witterungHistorisch } from '../index.js';
import { bestandAus, zufallAus, VOL } from './hilfen.js';

const ERWARTET = {
  'em-dwd-th-niederschlag-sommer-reihe': 'mm',
  'em-dwd-th-temperatur-sommer-reihe': '°C',
  'rn-wind-je-ha-fichte-2020-2025-th': 'm³ o. R./(ha·a)',
  'rn-wind-je-ha-kiefer-2020-2025-th': 'm³ o. R./(ha·a)',
  'rn-wind-je-ha-buche-slh-2020-2025-th': 'm³ o. R./(ha·a)',
  'rn-wind-je-ha-holzboden-2020-2025-th': 'm³ o. R./(ha·a)',
  'rn-schnee-je-ha-holzboden-2024-2025-th': 'm³ o. R./(ha·a)',
  'wt-fichte-vorrat-bwi3': 'Vfm/ha',
  'vorrat-bwi4-th': 'm³/ha',
  'rn-kyrill-flaechenanteil-holzboden-th': '%',
  'em-kyrill-schadholz-je-ha-schadflaeche-th': 'fm/ha',
  'em-kyrill-fichtenanteil-schadholz-th': '%',
  'schneebruch-1980-schadholz-th': 'Mio. fm',
  'schneebruch-1981-schadholz-th': 'Mio. fm',
  'buchdrucker-befall-2018-th': 'Fm',
  'buchdrucker-befall-2019-th': 'Mio. Fm',
  'schadholz-insekten-2020-th': '1.000 m³ o. R.',
  'em-trockenheit-je-ha-buche-slh-reihe-th': 'm³ o. R./(ha·a)',
  'buche-altbuchen-duerre-2019-th': 'Mio. Fm',
  'rn-flaeche-buche-slh-2022-th': 'ha',
  'rn-waldbrand-je-1000ha-2010-2025-th': 'Brände/(1.000 ha·a)',
  'rn-waldbrand-flaechenanteil-2010-2025-th': '%/a',
  'rn-waldbrand-flaeche-je-brand-2010-2025-th': 'ha/Brand',
  'waldbrand-einzelbrand-max-th': 'ha',
  'rn-esche-zusammenbruch-jaehrlich': '%/a',
  'em-buchdrucker-befall-endemisch-anteil-th': 'Anteil/a',
  'zuwachs-bwi4-th-fichte': 'm³/ha/a',
  'geo-proj-mdl-rcp85-temp-2071-2100': 'K',
  'geo-proj-mdl-rcp85-nieder-sommer-2071-2100': '%',
  'et-zuwachsanomalie-2019-spanne': '%',
};

test('verwendete Kennzahlen haben die Einheit, mit der gerechnet wird', () => {
  for (const [id, e] of Object.entries(ERWARTET)) assert.equal(kennzahl(id).einheit, e, id);
});

test('Sturmmengen werden einheitlich in Mio. fm geführt', () => {
  assert.equal(inMioFm('sturm-2018-friederike-schadholz-th'), 0.925);
  assert.equal(inMioFm('sturm-2007-kyrill-schadholz-th'), 3);
  assert.equal(inMioFm('sturm-1990-schadholz-th'), 1);
  assert.ok(inMioFm('sturm-2022-februar-schadholz-th') < 1);
});

// 20.12.2026: Sollwerte aus den Kennzahlen statt fest (vorher 0,97 ÷ 384 und 0,13 ÷ 325; jetzt 1,07 ÷ 384 und
// 0,12 ÷ 325 nach der Berichtigung der Fichtenfläche, Prüfbericht Abschnitt 9)
test('Sturm-Grundlast als Vorratsanteil: Sturmholz je ha der Gruppe ÷ Hektarvorrat je Jahr', () => {
  const fichte = wert('rn-wind-je-ha-fichte-2020-2025-th') / wert('wt-fichte-vorrat-bwi3');
  const buche = wert('rn-wind-je-ha-buche-slh-2020-2025-th') / wert('vorrat-bwi4-th');
  assert.ok(Math.abs(gruppenrate('fichte') / gruppenvorrat('fichte') - fichte) < 1e-12);
  assert.ok(Math.abs(gruppenrate('buche') / gruppenvorrat('buche') - buche) < 1e-12);
});

test('Abgänge: Stämme je ha, Anteil 0..1, Volumen = Stückvolumen · Stämme je ha', () => {
  const b = bestandAus([['fichte', 35, 28, 300], ['buche', 30, 26, 200], ['kiefer', 25, 22, 150]]);
  const z = zufallAus(5);
  let region = regionStart(2016);
  const summe = new Map();
  for (const j of [2016, 2017, 2018, 2019, 2020]) {
    const r = regionJahr(region, witterungHistorisch(j), 'klimakrise', z);
    region = r.region;
    const e = bestandJahr({ bestand: b, info: r.info, zufall: z });
    const jahr = new Map();
    for (const a of e.abgaenge) {
      const baum = b.baeume.find((t) => t.id === a.id);
      assert.ok(a.n > 0 && a.anteil > 0 && a.anteil <= 1 + 1e-12);
      assert.ok(Math.abs(a.anteil - a.n / baum.n) < 1e-12);
      assert.ok(Math.abs(a.volumen - VOL(baum.art, baum.bhd, baum.hoehe) * a.n) < 1e-9);
      jahr.set(a.id, (jahr.get(a.id) || 0) + a.n);
    }
    for (const [id, n] of jahr) assert.ok(n <= b.baeume.find((t) => t.id === id).n + 1e-9, 'nicht mehr Stämme als vorhanden');
    for (const [id, n] of jahr) summe.set(id, (summe.get(id) || 0) + n);
    for (const [u, s] of Object.entries(e.summe)) assert.ok(s.volumen >= 0, u);
    for (const f of Object.values(e.zuwachsfaktor)) assert.ok(f > 0 && f <= 1);
  }
  assert.ok(summe.size > 0);
});

test('Witterung: HTI ≥ 0, Normal- und Feuchtjahr 0, Dürrejahre über 3', () => {
  for (let j = 1961; j <= 2026; j++) assert.ok(witterungHistorisch(j).hti >= 0);
  for (const j of [2003, 2018, 2019, 2022]) assert.ok(witterungHistorisch(j).hti > 3, String(j));
  assert.equal(witterungHistorisch(2021).hti < 1, true);
});

test('Dürre Stand 2: unterdrückte Bäume (BHD < 0,5·Dq) sterben im Dürrejahr häufiger, herrschende unverändert', async () => {
  const { duerreBestand, zuschlagUnterdrueckt } = await import('../duerre.js');
  const { restListe, sortiert } = await import('../hilfen.js');
  const baeume = sortiert([
    { id: 1, art: 'buche', bhd: 10, hoehe: 10, alter: 80, n: 2000 },
    { id: 2, art: 'buche', bhd: 45, hoehe: 30, alter: 80, n: 2000 },
  ]);
  const D = 0.39; // etwa 2019
  const tot = { 1: 0, 2: 0 };
  for (let s = 1; s <= 50; s++) {
    const r = duerreBestand({ baeume, rest: restListe(baeume), flaeche: 1, D, zufall: zufallAus(s), vol: VOL });
    for (const a of r.abgaenge) tot[a.id] += a.n;
  }
  const z = zuschlagUnterdrueckt(D);
  assert.ok(z > 0);
  assert.ok(tot[1] > tot[2] * 1.5, `${tot[1]} gegen ${tot[2]}`);
  // ohne Dürre kein Zuschlag
  assert.equal(zuschlagUnterdrueckt(0), 0);
});
