// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Schnittstelle zum Kern und Einzelereignisse (Schnee, Esche, Spätfrost, Zuwachsfaktor, Witterungsgenerator).

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  regionStart, regionJahr, ereignisseJahr, witterungHistorisch, erzeugeWitterung, schwierigkeit,
  zuwachsfaktor, spaetfrost, escheRate, temperaturOffset, generationen, URSACHEN, SCHWIERIGKEITSGRADE,
} from '../index.js';
import { annahme } from '../kennzahlen.js';
import { bestandAus, zufallAus } from './hilfen.js';

test('ereignisseJahr liefert Abgänge, Summen, Zuwachsfaktor, Region und Zustand', () => {
  const b = bestandAus([['fichte', 35, 28, 300], ['buche', 30, 26, 200]]);
  const e = ereignisseJahr({ bestand: b, region: regionStart(2019), witterung: witterungHistorisch(2019), grad: 'realistisch', zufall: zufallAus(1) });
  assert.ok(Array.isArray(e.abgaenge));
  for (const a of e.abgaenge) {
    assert.ok(URSACHEN.includes(a.ursache));
    for (const k of ['id', 'art', 'n', 'anteil', 'ursache', 'volumen']) assert.ok(k in a, k);
  }
  assert.ok(e.zuwachsfaktor.fichte < 1 && e.zuwachsfaktor.fichte > 0.5);
  assert.equal(e.region.jahr, 2019);
  assert.ok(e.zustand.kaefer);
});

test('Witterung nur mit HTI genügt; fehlende Angaben werden gemeldet', () => {
  const r = regionJahr(regionStart(2030), { jahr: 2030, hti: 2 }, 'realistisch', zufallAus(1));
  assert.equal(r.info.witterung.hti, 2);
  assert.throws(() => regionJahr(regionStart(2030), { jahr: 2030 }, 'realistisch', zufallAus(1)));
  assert.throws(() => schwierigkeit('unbekannt'));
});

test('Zuwachsfaktor: 1 im Normaljahr, 2019 Mitte der Jahrringanomalie, Douglasie 2022 −66 %', () => {
  assert.equal(zuwachsfaktor('buche', 0), 1);
  assert.ok(Math.abs(zuwachsfaktor('buche', witterungHistorisch(2019).hti) - (1 - 0.315)) < 1e-9);
  assert.ok(zuwachsfaktor('buche', 50) >= 1 - 0.42 - 1e-12);
  assert.ok(Math.abs(zuwachsfaktor('douglasie', witterungHistorisch(2022).hti) - 0.34) < 1e-9);
});

test('Generationen: 2 beim Mittel, 3 im Jahr 2018, 1 bis 3; PHENIPS mit Gradtagen; montan kühler', () => {
  assert.ok(Math.abs(generationen(witterungHistorisch(2018)) - 3) < 1e-9);
  assert.ok(generationen({ temperaturSommer: 10 }) === 1);
  assert.ok(Math.abs(generationen({ gradtage: annahme('gradtage-tagesmittel-bis-befall') + 2 * 557 }) - 2) < 1e-9);
  assert.ok(temperaturOffset('montan') < temperaturOffset('submontan') && temperaturOffset('submontan') < 0);
  assert.equal(temperaturOffset('planar_kollin'), 0);
});

test('Witterungsgenerator: Klimakrise wird wärmer und trockener, Lehrjahre ohne Verschiebung', () => {
  const z = zufallAus(4);
  let tK = 0;
  let tR = 0;
  for (let i = 0; i < 2000; i++) {
    tK += erzeugeWitterung(2085, SCHWIERIGKEITSGRADE.klimakrise, z).temperaturSommer;
    tR += erzeugeWitterung(2085, SCHWIERIGKEITSGRADE.realistisch, z).temperaturSommer;
  }
  assert.ok(tK / 2000 > tR / 2000 + 2);
  const w = erzeugeWitterung(2030, SCHWIERIGKEITSGRADE.lehrjahre, zufallAus(1));
  assert.ok(/^Sommer (196\d|197\d|198\d|1990)$/.test(w.herkunft), w.herkunft);
});

test('Esche: Ausfallrate 4,3 %/a abzüglich ALH-Grundsterblichkeit, nur Bäume mit baumart esche', () => {
  assert.ok(Math.abs(escheRate() - (0.043 - 0.0035)) < 1e-12);
  assert.ok(escheRate({ vernaesst: true }) > escheRate());
  const b = bestandAus([['alh', 30, 25, 100], ['alh', 30, 25, 100]]);
  b.baeume[0].baumart = 'esche';
  const e = ereignisseJahr({ bestand: b, region: regionStart(2010), witterung: witterungHistorisch(2010), zufall: zufallAus(1) });
  const esche = e.abgaenge.filter((a) => a.ursache === 'eschentriebsterben');
  assert.equal(esche.length, 1);
  assert.equal(esche[0].id, 1);
});

test('Spätfrost: nur Schnittstelle, ohne Ereignis kein Schaden', () => {
  assert.equal(spaetfrost().buche, 0);
  const s = spaetfrost({ schadanteilLaub: 0.4, schadanteilNadel: 0.1 });
  assert.equal(s.buche, 0.4);
  assert.equal(s.fichte, 0.1);
});

test('Schneebruch nur mit Höhenlage: planar-kollin deutlich weniger als montan', () => {
  const sum = (hs) => {
    const b = bestandAus([['fichte', 18, 14, 1000]], { hoehenstufe: hs });
    const e = ereignisseJahr({ bestand: b, region: regionStart(2010), witterung: witterungHistorisch(2010), zufall: zufallAus(1) });
    return e.summe.schneebruch?.volumen ?? 0;
  };
  assert.ok(sum('montan') > 5 * sum('planar_kollin'));
});

test('Kern-Bestand und Kern-Volumenfunktion lassen sich direkt übergeben', async (t) => {
  let kern;
  try {
    kern = { ...(await import('../../kern/bestand.js')), ...(await import('../../kern/modell.js')) };
  } catch (fehler) {
    t.skip(`Kern nicht ladbar: ${fehler.message}`);
    return;
  }
  const b = kern.erzeugeBestand({ flaeche: 0.5, standort: { hoehenstufe: 'montan' } });
  kern.pflanzeBaum(b, { art: 'fichte', bhd: 35, hoehe: 28, n: 300 });
  kern.pflanzeBaum(b, { art: 'buche', bhd: 30, hoehe: 26, n: 100 });
  const e = ereignisseJahr({ bestand: b, region: regionStart(2019), witterung: witterungHistorisch(2019), zufall: zufallAus(1), optionen: { volumen: kern.volumen } });
  for (const a of e.abgaenge) assert.ok(a.volumen >= 0 && a.n > 0);
});
