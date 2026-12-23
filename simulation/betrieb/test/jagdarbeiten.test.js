// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Jagdarbeiten (22.12.2026): Zeitbedarf der Bewegungsjagd aus dem Wildmodul, Bau, Kontrolle und Vorbereitung von
// Ansitz- und Drückjagdeinrichtungen aus den Kennzahlen re-ansitz-*, bw-kanzel-montage und ja-bj-standkontrolle-je-stand.
// Die Arbeiten ändern jahr() nicht (der Kalender ist ein Datenmodell mit Abfragen).

import test from 'node:test';
import assert from 'node:assert/strict';
import * as KA from '../kalender.js';
import { kennzahl, wertVon, spanneVon } from '../kalenderdaten.js';
import * as W from '../../wild/index.js';
import { erzeugeBetrieb, jahr } from '../index.js';
import { erzeugeZufall } from '../../kern/index.js';
import { SZENARIEN } from '../szenarien/index.js';

const nah = (a, b, eps = 1e-9) => Math.abs(a - b) <= eps * Math.max(1, Math.abs(b));

test('Bewegungsjagd: Stunden = aufwand.stunden aus gesellschaftsjagdStrecke des Wildmoduls', () => {
  const e = { flaeche_ha: 120, dichte: {}, schuetzen: 18, treiber: 6, hundefuehrer: 3, dauer: 2.5 };
  const au = W.gesellschaftsjagdStrecke(e).aufwand;
  const r = KA.dauerArbeit('bewegungsjagd', 18, 'submontan', { flaeche_ha: 120, treiber: 6, hundefuehrer: 3, dauer: 2.5, stundenJeTag: 8 });
  assert.ok(nah(r.stunden, au.stunden));
  assert.deepEqual(r.stundenSpanne, [r.stunden, r.stunden]);
  assert.ok(nah(r.tage, au.stunden / 8));
  assert.equal(r.einheit, 'Stände');
  assert.ok(r.kennungen.includes('nhb-bj-jagdleitung-ohne-standkontrolle'));
  assert.ok(r.kennungen.includes('go-anstellen-dauer'));
  assert.deepEqual(r.aufwand, au);
  // Rechenweg des Wildmoduls nachgerechnet: Vorbereitung + Stände × 20 min + Teilnehmer × (Anstellen + Jagdzeit)
  const soll = wertVon('nhb-bj-jagdleitung-ohne-standkontrolle') + 18 * wertVon('ja-bj-standkontrolle-je-stand') / 60 + (18 + 6 + 3) * (30 / 60 + 2.5);
  assert.ok(nah(r.stunden, soll));
  // fertiger Aufwand wird übernommen, ohne neu zu rechnen
  const g = W.gesellschaftsjagdStrecke({ ...e, dichte: { reh: 8, schwarz: 3 } });
  const r2 = KA.dauerArbeit('bewegungsjagd', 18, 'submontan', { aufwand: g.aufwand });
  assert.ok(nah(r2.stunden, g.aufwand.stunden));
  assert.equal(r2.tage, null);
  assert.throws(() => KA.dauerArbeit('bewegungsjagd', 18, 'submontan'), /Treibfläche/);
  // mehr Stände, mehr Stunden
  assert.ok(KA.dauerArbeit('bewegungsjagd', 30, 'submontan', { flaeche_ha: 120 }).stunden > KA.dauerArbeit('bewegungsjagd', 10, 'submontan', { flaeche_ha: 120 }).stunden);
});

test('Ansitzeinrichtung bauen: Kanzel, Kombisitz, Montage einer Fertigkanzel aus den Kennzahlen', () => {
  const k = KA.dauerArbeit('ansitzeinrichtung_bau', 2, 'submontan', { stundenJeTag: 8 });
  assert.equal(k.variante, 'kanzel');
  assert.equal(k.stunden, 2 * kennzahl('re-ansitz-kanzel-bauzeit').wert);
  assert.equal(k.tage, 2);
  assert.ok(k.hinweise.some((h) => h.includes('je Person oder für die Gruppe')));
  const ks = KA.dauerArbeit('ansitzeinrichtung_bau', 1, 'submontan', { variante: 'kombisitz' });
  assert.deepEqual(ks.stundenSpanne, spanneVon('re-ansitz-kombisitz-arbeitszeit'));
  assert.equal(ks.stunden, 13.5);
  assert.ok(ks.kennungen.includes('sa-spanne-mitte'));
  const m = KA.dauerArbeit('ansitzeinrichtung_bau', 3, 'submontan', { variante: 'kanzel_montage' });
  assert.equal(m.stunden, 3 * 2.5);
  assert.deepEqual(m.stundenSpanne, [6, 9]);
  assert.equal(m.herkunft[0].status, 'schaetzung');
  assert.throws(() => KA.dauerArbeit('ansitzeinrichtung_bau', 1, 'submontan', { variante: 'klettersitz' }));
});

test('Kontrolle der Sitze und Vorbereitung der Drückjagdstände: 20 min je Stück', () => {
  const k = KA.dauerArbeit('ansitzeinrichtung_kontrolle', 30, 'submontan');
  assert.equal(k.stunden, 30 * kennzahl('re-ansitz-kontrolle-zeit').wert / 60);
  assert.equal(k.stunden, 10);
  const d = KA.dauerArbeit('drueckjagdstand_vorbereitung', 30, 'submontan');
  assert.equal(d.stunden, 10);
  assert.equal(KA.dauerArbeit('drueckjagdstand_vorbereitung', 30, 'submontan', { variante: 'jagdablauf' }).stunden, d.stunden, 'beide Kennzahlen 20 min');
  // Fenster: Vorbereitung im empfohlenen Fenster der Bewegungsjagden, außerhalb nur Hinweis
  const sommer = KA.darfArbeit('drueckjagdstand_vorbereitung', '2027-07-01', 'submontan');
  assert.equal(sommer.erlaubt, true);
  assert.ok(sommer.gruende.some((g) => g.kennung === 'kal-arbeit-drueckjagdsaison' && g.art === 'hinweis'));
  // Einzeljagd bleibt ohne Leistungswert (Dauer legt der Jäger fest)
  assert.ok(KA.dauerArbeit('jagd', 1, 'submontan').fehlt);
});

test('jahr() unverändert: ein Jahr mit Abschussplan ist mit und ohne Abfrage der neuen Arbeiten bitgleich', () => {
  const def = SZENARIEN['kleine-eigenjagd'].betrieb;
  const lauf = (fragen) => {
    const z = erzeugeZufall(7);
    const b = erzeugeBetrieb(def, z);
    if (fragen) {
      KA.dauerArbeit('bewegungsjagd', 15, 'submontan', { flaeche_ha: b.flaeche });
      KA.dauerArbeit('ansitzeinrichtung_bau', 1, 'submontan');
    }
    return JSON.stringify(jahr(b, { abschuss: { reh: 3 } }, z));
  };
  assert.equal(lauf(true), lauf(false));
});
