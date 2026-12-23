// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Sonne und Mond in Erfurt an zwölf Stichtagen 2027 gegen die amtlichen Zeiten des U.S. Naval Observatory
// (Astronomical Applications Department, 50,98° N, 11,03° O, MEZ ohne Sommerzeit; auf Minuten gerundet).

import test from 'node:test';
import assert from 'node:assert/strict';
import { sonne, mond, istSommerzeit, uhrzeit } from '../index.js';

// [Datum, bürgerliche Dämmerung Beginn, Aufgang, Untergang, Dämmerung Ende, Mondaufgang, Monduntergang, beleuchtet %]
const AMTLICH = [
  ['2027-01-15', '07:35', '08:13', '16:38', '17:16', '10:44', '00:09', 46],
  ['2027-02-15', '06:55', '07:29', '17:32', '18:06', '10:33', '03:18', 63],
  ['2027-03-15', '05:58', '06:31', '18:20', '18:53', '09:22', '02:21', 48],
  ['2027-04-15', '04:47', '05:22', '19:11', '19:46', '12:29', '03:10', 67],
  ['2027-05-15', '03:46', '04:27', '19:59', '20:40', '14:25', '02:07', 74],
  ['2027-06-15', '03:15', '04:01', '20:32', '21:18', '17:27', '01:17', 88],
  ['2027-07-15', '03:35', '04:19', '20:24', '21:08', '18:40', '00:50', 91],
  ['2027-08-15', '04:25', '05:02', '19:37', '20:14', '18:57', '02:44', 97],
  ['2027-09-15', '05:17', '05:51', '18:31', '19:04', '18:01', '05:14', 100],
  ['2027-10-15', '06:05', '06:39', '17:24', '17:57', '16:50', '06:35', 100],
  ['2027-11-15', '06:55', '07:31', '16:29', '17:05', '16:51', '09:27', 98],
  ['2027-12-15', '07:33', '08:12', '16:09', '16:49', '18:08', '10:03', 96],
];
const stunde = (s) => { const [h, m] = s.split(':').map(Number); return h + m / 60; };
const minuten = (a, b, max, text) => { if (b == null) assert.equal(a, null, text); else assert.ok(a != null && Math.abs(a - stunde(b)) * 60 <= max, `${text}: ${uhrzeit(a)} gegen ${b}`); };

test('Sonne: Auf-/Untergang und bürgerliche Dämmerung auf eine Minute genau', () => {
  for (const [d, db, a, u, de] of AMTLICH) {
    const s = sonne(d);
    minuten(s.aufgang, a, 1, `${d} Aufgang`);
    minuten(s.untergang, u, 1, `${d} Untergang`);
    minuten(s.buergerlich.beginn, db, 1, `${d} Dämmerung Beginn`);
    minuten(s.buergerlich.ende, de, 1, `${d} Dämmerung Ende`);
    assert.ok(s.nautisch.beginn < s.buergerlich.beginn && s.nautisch.ende > s.buergerlich.ende);
  }
});

test('Mond: Auf-/Untergang auf anderthalb Minuten, Beleuchtung auf einen Prozentpunkt genau', () => {
  for (const [d, , , , , a, u, hell] of AMTLICH) {
    const m = mond(d);
    minuten(m.aufgang, a, 1.5, `${d} Mondaufgang`);
    minuten(m.untergang, u, 1.5, `${d} Monduntergang`);
    assert.ok(Math.abs(100 * m.beleuchtet - hell) <= 1.1, `${d}: ${m.beleuchtet}`);
  }
});

test('Zone, Sommerzeit, Datumsformen, Höhe und Azimut', () => {
  assert.equal(istSommerzeit('2027-03-27'), false);
  assert.equal(istSommerzeit('2027-03-28'), true);
  assert.equal(istSommerzeit('2027-10-30'), true);
  assert.equal(istSommerzeit('2027-10-31'), false);
  const mez = sonne('2027-06-15');
  const mesz = sonne({ jahr: 2027, monat: 6, tag: 15 }, undefined, undefined, { zone: 'berlin' });
  assert.ok(Math.abs(mesz.aufgang - mez.aufgang - 1) < 1e-3);
  assert.deepEqual(sonne({ jahr: 2027, tagImJahr: 166 }), mez);
  assert.deepEqual(sonne(new Date(Date.UTC(2027, 5, 15))), mez);
  const s = sonne('2027-06-21', 50.98, 11.03, { stunde: sonne('2027-06-21').mittag });
  assert.ok(Math.abs(s.azimut - 180) < 0.5);
  assert.ok(Math.abs(s.hoehe - (90 - 50.98 + 23.44)) < 0.1);
  assert.ok(sonne('2027-06-21').aufgang < 4.1 && Math.abs(sonne('2027-06-21', 70).tageslaenge - 24) < 1e-9);
  assert.equal(sonne('2027-06-21', 58).nautisch.beginn, null);
  assert.throws(() => sonne('x'), /Datum/);
});
