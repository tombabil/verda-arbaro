// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Keine Doppelzählung mit der Grundsterblichkeit des Kerns.
// Der Kern ist auf die Absterberate 2012–2017 gestellt (BWI-Teilperiode, Stammzahl, ohne genutzte Bäume).
// Beobachteter Gesamtverlust einer Periode = abgestorbene Bäume + zusätzlich genutzte Bäume gegenüber 2012–2017
// (Schadholz wird eingeschlagen und erscheint in der BWI als genutzt, nicht als abgestorben).
// Prüfung: Kern (2012–2017) + Ereignisse (Stammzahl-Anteil) ≈ beobachteter Gesamtverlust.

import test from 'node:test';
import assert from 'node:assert/strict';
import { regionAusGeschichte, bestandJahr } from '../index.js';
import { bestandAus, zufallAus } from './hilfen.js';
import KERN from '../../kern/koeffizienten.json' with { type: 'json' };

const TP = KERN.mortalitaet.teilperioden_ci2017;
const ARTEN = ['fichte', 'kiefer', 'buche', 'eiche', 'laerche', 'alh', 'aln'];
const { verlauf } = regionAusGeschichte(2022);

/** Mittlerer jährlicher Ereignis-Abgang (Stammzahl-Anteil) je Art in einem Bestand mit drei Durchmesserstufen je Art. */
function ereignisraten(von, bis, hoehenstufe = 'submontan', laeufe = 200) {
  const koh = [];
  for (const a of ARTEN) for (const [d, h] of [[15, 15], [30, 25], [45, 30]]) koh.push([a, d, h, 100]);
  const b = bestandAus(koh, { hoehenstufe });
  const tot = {};
  for (let s = 1; s <= laeufe; s++) {
    const z = zufallAus(s);
    let zustand = {};
    for (const info of verlauf) {
      if (info.jahr < von || info.jahr > bis) continue;
      const e = bestandJahr({ bestand: b, info, zustand, zufall: z });
      zustand = e.zustand;
      for (const a of e.abgaenge) tot[a.art] = (tot[a.art] || 0) + a.n;
    }
  }
  const r = {};
  for (const a of ARTEN) r[a] = (tot[a] || 0) / laeufe / (bis - von + 1) / 300;
  return r;
}

/** Beobachteter Gesamtverlust je Jahr (Anteil): abgestorben + zusätzlich genutzt gegenüber 2012–2017. */
function beobachtet(art, periode) {
  const t = TP[art];
  const mehrNutzung = Math.max(0, t.genutzt_2017_2022 - t.genutzt_2012_2017) / t.baeume / 5;
  if (periode === '2017_2022') return t.rate_2017_2022 + mehrNutzung;
  return t.rate_2012_2022 + mehrNutzung / 2;
}

const E1822 = ereignisraten(2018, 2022);
const E1322 = ereignisraten(2013, 2022);
const E1317 = ereignisraten(2013, 2017);

test('2017–2022: Kern + Ereignisse ≈ beobachteter Gesamtverlust je Art (Faktor 2,5)', () => {
  for (const art of ARTEN) {
    const m = TP[art].rate_2012_2017 + E1822[art];
    const o = beobachtet(art, '2017_2022');
    assert.ok(m / o > 1 / 2.5 && m / o < 2.5, `${art}: Modell ${(m * 100).toFixed(2)} gegen ${(o * 100).toFixed(2)} %/a`);
  }
});

test('2012–2022 (alle Arten, gewichtet nach Probebäumen): Kern + Ereignisse ≈ beobachteter Gesamtverlust (Faktor 2)', () => {
  let m = 0;
  let o = 0;
  let n = 0;
  for (const art of ARTEN) {
    m += (TP[art].rate_2012_2017 + E1322[art]) * TP[art].baeume;
    o += beobachtet(art, '2012_2022') * TP[art].baeume;
    n += TP[art].baeume;
  }
  m /= n;
  o /= n;
  assert.ok(m / o > 1 / 2 && m / o < 2, `Modell ${(m * 100).toFixed(2)} gegen ${(o * 100).toFixed(2)} %/a`);
});

test('ruhige Jahre 2013–2017: Ereignisse klein gegen die Kalamität (keine zweite Grundsterblichkeit)', () => {
  for (const art of ARTEN) {
    assert.ok(E1317[art] < 0.35 * E1822[art], `${art}: ${E1317[art]} gegen ${E1822[art]}`);
    assert.ok(E1317[art] < 0.005, art);
  }
});
