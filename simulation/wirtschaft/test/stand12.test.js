// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// 24.12.2026: Unternehmerpreis in schwachem Holz, Wegeneubau für Waldbesitzer, nicht anbietbare Förderprogramme.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as W from '../index.js';

const z = W.standardZahlen();
const nah = (a, b, tol = 1e-9, t = '') => assert.ok(Math.abs(a - b) <= tol, `${t} ${a} ≠ ${b}`);

test('Schwaches Holz: 28 €/Fm (19–40) bei 20 cm, darunter steigend, ab 0,47 Vfm unverändert die Tafel', () => {
  const a = z.eintrag('sa-harvester-schwachholz').wert;
  const r = W.harvesterkosten(z, a.stueckmasse_bhd_20);
  assert.deepEqual([r.satz, ...r.spanne], [28, 19, 40]);
  assert.equal(r.verfahren, 'harvester-marktpreis');
  assert.equal(W.harvesterkosten(z, 0.31).satz, 28);
  // Form unter 20 cm: Verhältnis der niedersächsischen Ansätze für 10 und 20 cm
  nah(W.harvesterkosten(z, a.stueckmasse_bhd_10).satz / 28, z.wert('nh-erntekosten-nds-fichte-bhd-10') / z.wert('nh-erntekosten-nds-fichte-bhd-20'));
  assert.equal(W.harvesterkosten(z, 0.47).verfahren, 'harvester');
  let alt = Infinity;
  for (let sv = 0.01; sv < 1.4; sv += 0.01) {
    const k = W.harvesterkosten(z, sv);
    assert.ok(k.satz <= alt + 1e-9, `Senke bei ${sv}`);
    assert.ok(k.spanne[0] <= k.satz && k.satz <= k.spanne[1], `Spanne bei ${sv}`);
    alt = k.satz;
  }
});

test('Schwaches Holz: über den Vergaben anderer Länder, in deren Spanne mit Weichboden', () => {
  assert.ok(28 > z.spanne('n3-unternehmerpreis-schwachholz-hf')[1]);
  assert.ok(28 < z.spanne('n3-unternehmerpreis-schwachholz-weichboden')[0]);
});

test('Wegeneubau: Kalkulationsanhalt für Waldbesitzer 45 €/lfm, Staatswaldsatz 2013 als Untergrenze', () => {
  const k = W.massnahmenkosten(z, { art: 'wegeneubau', laenge: 100 });
  assert.equal(k.betrag, 4500);
  assert.deepEqual(k.spanne, [3000, 5500]);
});

test('Förderung: KWM PLUS und NALAP sind nicht anbietbar, KWM bleibt', () => {
  assert.deepEqual(Object.keys(W.nichtAnbietbar(z)), ['kwm_plus', 'nalap']);
  for (const m of [{ massnahme: 'kwm_plus' }, { massnahme: 'nalap' }, { programm: 'nalap', massnahme: 'mahd' }]) {
    const f = W.foerderbetrag(z, { ...m, flaeche: 10, antragVorBeginn: true });
    assert.equal(f.betrag, 0);
    assert.equal(f.abgelehnt.length, 1);
  }
  assert.ok(W.foerderbetrag(z, { massnahme: 'kwm', flaeche: 10, antragVorBeginn: true }).betrag > 0);
});
