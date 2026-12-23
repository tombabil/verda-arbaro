// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Stand 9 (22.12.2026): Jagdkosten. Kennungen im Kostenblock `jagd` ergänzt (Kirrfutter, Stöberhunde, Drückjagdbock,
// Teilnehmerbeitrag Niederwild), zwei Kennzahldateien zusätzlich geladen, Rechnung jagdkosten() für Einrichtungen,
// Kirrung, Gesellschaftsjagd und Niederwild-Treibjagd.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as W from '../index.js';

const z = W.standardZahlen();
const nah = (a, b, eps = 1e-9) => Math.abs(a - b) <= eps * Math.max(1, Math.abs(b));

test('Kostenblock jagd: neue Kennungen abrufbar, als Schätzung gekennzeichnet, mit Preisstand', () => {
  const b = W.kostenblock(z, 'jagd');
  for (const id of ['re-kirr-futterkosten-jahr-th-max', 'jv-hund-meute-tagessatz', 'go-bock-kaufpreis', 'tn-teilnehmerbeitrag']) {
    const p = b.posten.find((x) => x.kennung === id);
    assert.ok(p, id);
    assert.equal(p.schaetzung, true, id);
    assert.ok(p.preisstand >= 2017, id);
  }
  assert.deepEqual(b.posten.find((x) => x.kennung === 're-kirr-futterkosten-jahr-th-max').spanne, [60, 113]);
  assert.deepEqual(b.posten.find((x) => x.kennung === 'jv-hund-meute-tagessatz').spanne, [25, 30]);
  assert.deepEqual(b.posten.find((x) => x.kennung === 'go-bock-kaufpreis').spanne, [100, 150]);
  assert.equal(b.posten.find((x) => x.kennung === 'tn-teilnehmerbeitrag').wert, 10);
  assert.ok(W.KENNZAHLENDATEIEN['gesellschaftsjagd-organisation.json'] && W.KENNZAHLENDATEIEN['treibjagd-niederwild.json']);
});

test('Kanzel- und Sitzpreise sind im Block bauwerke abrufbar (Befund „kein Preis für Kanzeln“ überholt)', () => {
  const b = W.kostenblock(z, 'bauwerke');
  for (const id of ['bw-kanzel-holz-herstellerpreis', 'bw-kanzel-stahl-herstellerpreis', 'bw-kanzel-faustpreis', 'bw-kanzel-fahrbar-preis',
    'bw-offener-sitz-faustpreis', 'bw-leiter-faustpreis', 'bw-kanzel-montage', 'bw-kanzel-holz-afa', 'bw-kanzel-stahl-afa',
    'bw-drueckjagdbock-eigenbau-material', 'bw-ansitz-erstausstattung-lampertheim', 'bw-ansitz-kontrolle-lampertheim', 're-ansitz-kombisitz-material']) {
    assert.ok(b.posten.some((p) => p.kennung === id), id);
  }
});

test('Keine Kennungskollision zwischen den geladenen Kennzahldateien', () => {
  const gesehen = new Map();
  for (const [datei, liste] of Object.entries(W.KENNZAHLENDATEIEN)) {
    for (const e of liste) {
      assert.ok(!gesehen.has(e.id), `${e.id} in ${datei} und ${gesehen.get(e.id)}`);
      gesehen.set(e.id, datei);
    }
  }
});

test('Jagdeinrichtungen: Preis je Bauart aus der Kennzahl, Spanne, Preisstand, Nutzungsdauer nur wo belegt', () => {
  for (const [typ, d] of Object.entries(W.JAGDEINRICHTUNGEN)) {
    const r = W.jagdkosten(z, { art: 'einrichtung', typ, stueck: 2 });
    assert.ok(nah(r.betrag, 2 * z.wert(d.kennung)), typ);
    assert.ok(r.spanne[0] <= r.betrag && r.betrag <= r.spanne[1], typ);
    assert.ok(r.kennungen.includes(d.kennung), typ);
    assert.equal(r.schaetzung, true, typ);
    assert.ok(r.posten[0].preisstand != null, typ);
    assert.equal(r.einnahmen.betrag, 0);
  }
  assert.equal(W.jagdkosten(z, { art: 'einrichtung', typ: 'kanzel' }).betrag, 1000);
  assert.equal(W.jagdkosten(z, { art: 'einrichtung', typ: 'kanzel' }).nutzungsdauer, undefined, 'Faustpreis ohne Bauart: keine AfA-Dauer');
  assert.equal(W.jagdkosten(z, { art: 'einrichtung', typ: 'kanzel_holz' }).nutzungsdauer.jahre, 5);
  assert.equal(W.jagdkosten(z, { art: 'einrichtung', typ: 'kanzel_stahl' }).nutzungsdauer.jahre, 10);
  assert.equal(W.jagdkosten(z, { art: 'einrichtung', typ: 'kombisitz' }).betrag, 50);
  const bock = W.jagdkosten(z, { art: 'einrichtung', typ: 'drueckjagdbock' });
  assert.equal(bock.betrag, 110);
  assert.deepEqual(bock.spanne, [100, 150], 'Spanne über ja-bj- und go-Kennzahl');
  assert.ok(bock.kennungen.includes('sa-jagdkosten-bock-spanne'));
  assert.throws(() => W.jagdkosten(z, { art: 'einrichtung', typ: 'klettersitz' }), /unbekannte Jagdeinrichtung/);
  assert.throws(() => W.jagdkosten(z, { art: 'einrichtung', typ: 'kanzel', stueck: -1 }), /ab 0/);
});

test('Kirrung: Futter = Anzahl × Jahreswert × 81/365 kg × Tage/365; oben die volle Tageshöchstmenge (113 €)', () => {
  // 23.12.2026: übliche Menge 81 kg je Kirrung und Jahr (nhb-kirrmenge-je-kirrung) statt 365 kg
  const m = z.wert('nhb-kirrmenge-je-kirrung') / 365;
  const r = W.jagdkosten(z, { art: 'kirrung', anzahl: 2 });
  assert.ok(nah(r.betrag, 2 * 86.5 * m));
  assert.ok(nah(r.spanne[0], 120 * m) && nah(r.spanne[1], 226));
  const halb = W.jagdkosten(z, { art: 'kirrung', anzahl: 1, tage: 73 });
  assert.ok(nah(halb.betrag, (86.5 * m) / 5));
  assert.equal(W.jagdkosten(z, { art: 'kirrung', anzahl: 0 }).betrag, 0);
  assert.ok(r.kennungen.includes('sa-jagdkosten-kirrung-tage'));
});

test('Gesellschaftsjagd: Hundegeld und Böcke als Ausgaben, Beiträge durchlaufend, Schützengeld nur auf Eingabe', () => {
  const r = W.jagdkosten(z, { art: 'gesellschaftsjagd', hunde: 6, boeckeKauf: 4, boeckeEigenbau: 2, schuetzen: 15 });
  assert.ok(nah(r.betrag, 6 * 27.5 + 4 * 110 + 2 * 50));
  assert.deepEqual(r.spanne, [6 * 25 + 4 * 100 + 2 * 50, 6 * 30 + 4 * 150 + 2 * 50]);
  assert.equal(r.einnahmen.betrag, 0, 'ohne Festsetzung kein Schützengeld');
  assert.equal(r.durchlaufend[0].betrag, 15 * 20);
  assert.ok(r.durchlaufend[0].kennungen.includes('jv-drueckjagd-teilnehmerbeitrag-nrw'));
  assert.equal(r.vergleich[0].betrag, 1700);
  const mit = W.jagdkosten(z, { art: 'gesellschaftsjagd', schuetzen: 10, schuetzengeld: 30 });
  assert.equal(mit.einnahmen.betrag, 300);
  assert.equal(mit.betrag, 0);
  assert.ok(!mit.hinweise.some((h) => h.includes('außerhalb')));
  assert.ok(W.jagdkosten(z, { art: 'gesellschaftsjagd', schuetzen: 10, schuetzengeld: 500 }).hinweise.some((h) => h.includes('außerhalb')));
  assert.equal(W.jagdkosten(z, { art: 'gesellschaftsjagd' }).betrag, 0);
});

test('Niederwild-Treibjagd: nur der Teilnehmerbeitrag, durchlaufend; unbekannter Vorgang wirft', () => {
  const r = W.jagdkosten(z, { art: 'treibjagd_niederwild', schuetzen: 12 });
  assert.equal(r.betrag, 0);
  assert.equal(r.durchlaufend[0].betrag, 120);
  assert.equal(r.durchlaufend[0].kennungen[0], 'tn-teilnehmerbeitrag');
  assert.throws(() => W.jagdkosten(z, { art: 'lotto' }), /unbekannter Jagdvorgang/);
});
