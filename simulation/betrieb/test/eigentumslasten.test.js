// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// 24.12.2026: Offenflächen und Nutzungssatz gehen in Grundsteuer und Berufsgenossenschaft des Jahresabschlusses.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../kern/index.js';
import * as G from '../../gelaende/index.js';
import * as WI from '../../wirtschaft/index.js';
import { erzeugeBetrieb, jahr, nichtwaldflaechen, wz } from '../index.js';
import { PRUEFBETRIEB } from './verzahnung-betrieb.js';

const nah = (a, b, tol = 1e-6) => assert.ok(Math.abs(a - b) <= tol, `${a} ≠ ${b}`);
const offen = (art, flaeche) => ({ id: art, flaeche, zustand: { art } });

test('Jede Flächenart hat eine Grundsteuerart; Waldwiese und Waldweg sind Forstfläche', () => {
  for (const art of Object.keys(G.FLAECHENARTEN)) {
    const [n] = nichtwaldflaechen([offen(art, 1)]);
    assert.ok(WI.NICHTWALD.includes(n.art), art);
  }
  const art = (a) => nichtwaldflaechen([offen(a, 1)])[0].art;
  assert.deepEqual(['A1', 'D5', 'A3', 'F5', 'B1', 'C2', 'F16', 'E1', 'S7', 'Q7', 'D1'].map(art),
    ['forst', 'forst', 'gruenland', 'gruenland', 'geringstland', 'geringstland', 'geringstland', 'unland', 'wasser', 'wasser', 'acker']);
  assert.deepEqual(nichtwaldflaechen([offen('A3', 1), offen('A2', 2)]), [{ art: 'gruenland', flaeche: 3 }]);
  assert.deepEqual(nichtwaldflaechen([]), []);
});

/** Fixkosten des ersten Jahres und der Betrieb danach. */
const fix = (def) => {
  const zufall = K.erzeugeZufall(3);
  const b = erzeugeBetrieb({ mast: false, ...def }, zufall);
  return { betrag: jahr(b, {}, zufall).ausgaben.fixkosten, b };
};

test('Jahresabschluss: Grundsteuer mit Offenflächen, eigene Angabe geht vor', () => {
  const mit = fix(PRUEFBETRIEB);
  const ohne = fix({ ...PRUEFBETRIEB, fixkosten: { ...PRUEFBETRIEB.fixkosten, nichtwald: [] } });
  const nichtwald = nichtwaldflaechen(mit.b.offenflaechen);
  assert.ok(nichtwald.length > 0);
  const steuer = (n) => WI.grundsteuer(wz(), { flaeche: mit.b.flaeche, wuchsgebiet: PRUEFBETRIEB.wuchsgebiet, nichtwald: n });
  assert.ok(steuer(nichtwald) > steuer([]));
  nah(mit.betrag - ohne.betrag, steuer(nichtwald) - steuer([]));
});

test('Jahresabschluss: Nutzungssatz wirkt über 100 ha auf den Beitrag zur Berufsgenossenschaft', () => {
  const gross = (o) => ({ ...PRUEFBETRIEB, offenflaechen: [], bestaende: PRUEFBETRIEB.bestaende.slice(0, 1).map((x) => ({ ...x, flaeche: 120 })), ...o });
  const [ohne, acht] = [fix(gross({})), fix(gross({ nutzungssatz: 8 }))];
  const bg = (ns) => WI.berufsgenossenschaft(wz(), 120, ns);
  assert.ok(bg(8) > bg(null));
  nah(acht.betrag - ohne.betrag, bg(8) - bg(null));
  assert.throws(() => erzeugeBetrieb(gross({ nutzungssatz: -1 }), K.erzeugeZufall(1)), /Nutzungssatz/);
});
