// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Käfer aus dem Tageswetter (Stand 7): Rinde = Luft, Schranken der Eichung, dritte Generationen, Klumpung der Bestände.

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { regionAusGeschichte, bestandJahr, witterungHistorischTageswetter, generationenDerLage, buchdruckerPhaenologie } from '../index.js';
import { KALIBRIERUNG, annahme, wert } from '../kennzahlen.js';
import { kalibriereKaefer, kaeferFehler, KAEFER_FREI } from '../werkzeug/kalibriere.mjs';
import { bestandAus, zufallAus } from './hilfen.js';

const pfad = (p) => fileURLToPath(new URL(p, import.meta.url));
const { TAGESWETTER_DWD } = await import('../zusatz/tageswetter-dwd/index.js').catch(() => ({}));
const mit = TAGESWETTER_DWD ? {} : { skip: 'Zusatzmodul tageswetter-dwd nicht vorhanden' };
const KT = JSON.parse(fs.readFileSync(pfad('../kalibrierung-tageswetter.json'), 'utf8')).kaefer;

test('Generationen der Lage: Rinde = Luft, Mittel über vier Temperaturabstände, ohne Strahlung', () => {
  const tage = Array.from({ length: 245 }, (_, i) => { const t = 9 + 9 * Math.sin((i - 20) / 78); return { tag: 60 + i, tmittel: t, tmax: t + 6 }; });
  const a = annahme('kaefer-tageswetter-rinde');
  assert.equal(a.weg, 'luft');
  const einzeln = a.abstand_k.map((k) => buchdruckerPhaenologie(tage, { hoehenstufe: 'montan', offsetK: k }).generationen.wirksam);
  assert.ok(Math.abs(generationenDerLage(tage, 'montan') - einzeln.reduce((x, y) => x + y, 0) / 4) < 1e-12);
  // der frühere Weg bleibt für Vergleiche rechenbar und ergibt mehr Generationen
  const sonnig = tage.map((d) => ({ ...d, strahlung: 18 }));
  assert.ok(generationenDerLage(sonnig, 'montan', { weg: 'besonnt', strahlungsanteil: [0, 0.5, 1], abstand_k: a.abstand_k }) > generationenDerLage(sonnig, 'montan'));
});

test('Eichung: Klumpung wie im bisherigen Satz, Vermehrung je Generation höchstens wie im Labor', () => {
  assert.equal(KT.kappa, KALIBRIERUNG.kaefer.kappa);
  assert.ok(KT.rg <= wert('buchdrucker-netto-reproduktion-25c'));
  // an den Eichjahren schlechter als der Weg über die Sommertemperatur: bis Stand 7 um 4 %, seit den Fichtenanteilen der
  // Höhenstufen nach der BWI um 29 % (Prüfbericht 14.4); ändert sich das, dort neu urteilen
  assert.ok(KT.fehler > KALIBRIERUNG.kaefer.fehler && KT.fehler < 1.35 * KALIBRIERUNG.kaefer.fehler, `${KT.fehler}`);
});

test('kalibrierung-tageswetter.json ist reproduzierbar', mit, () => {
  const r = spawnSync(process.execPath, [pfad('../werkzeug/kalibriere.mjs'), '--tageswetter', '--pruefen'], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr + r.stdout);
});

test('Eichung mit H0 an der Obergrenze: gerundete Parameter bleiben zulässig', () => {
  // ohne diese Vorkehrung lag der gerundete Wert knapp über der Grenze, und jede Prüfung ergab den Strafwert
  const jahre = Array.from({ length: 21 }, (_, i) => 2002 + i);
  const k = kalibriereKaefer({ jahre, starts: [[61, 0.03, 0.4, 3, 0.7, 0.8, 0.2, 18, Math.log(1.42)]] });
  assert.ok(kaeferFehler(Object.fromEntries(KAEFER_FREI.map((n) => [n, k[n]]))) < 1e3);
});

test('Dritte Generation: 2018 im Hügel- und Bergland, 2021, 2024 und 2025 nirgends; Kammlage 2018 verfehlt', mit, () => {
  const g = JSON.parse(fs.readFileSync(pfad('../zusatz/tageswetter-dwd/generationen.json'), 'utf8')).generationen;
  assert.ok(g[2018].planar_kollin > 2.3 && g[2018].submontan > 2.3);
  for (const j of [2021, 2024, 2025]) assert.ok(Math.max(...Object.values(g[j])) <= 2, String(j));
  // gemeldet: 2018 fast überall eine dritte Generation; gerechnet bleibt die Kammlage unter zwei (bekannte Abweichung)
  assert.ok(g[2018].montan > 1.7 && g[2018].montan < 2, `${g[2018].montan}`);
});

test('Klumpung bleibt: manche Bestände fallen 2018–2025 ganz, andere verlieren weniger als die Hälfte', mit, () => {
  const verlauf = regionAusGeschichte(2026, { witterung: witterungHistorischTageswetter }).verlauf.filter((v) => v.jahr >= 2018 && v.jahr <= 2025);
  let ganz = 0; let wenig = 0;
  for (let s = 1; s <= 300; s++) {
    const b = bestandAus([['fichte', 35, 28, 350]], { hoehenstufe: 'submontan' });
    const z = zufallAus(7000 + s);
    let zustand = {}; let k = 0;
    for (const info of verlauf) {
      const e = bestandJahr({ bestand: b, info, zustand, zufall: z });
      zustand = e.zustand;
      for (const a of e.abgaenge) { b.baeume[0].n -= a.n; if (a.ursache === 'borkenkaefer') k += a.n / 350; }
    }
    ganz += k >= 0.9; wenig += k < 0.5;
  }
  assert.ok(ganz / 300 > 0.1 && wenig / 300 > 0.1, `${ganz / 300} ${wenig / 300}`);
});
