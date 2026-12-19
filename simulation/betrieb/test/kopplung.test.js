// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Kopplung Kern ↔ Wild ↔ Ereignisse: ohne die neuen optionalen Angaben rechnet der Kern wie bisher;
// mit ihnen wirken sie in der vorgesehenen Richtung; Abgangslisten und Schäle werden genau einmal angewandt.

import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../kern/index.js';
import * as W from '../../wild/index.js';
import { startbestand } from '../index.js';

function dauerwald(flaeche = 1, zuwachsniveau) {
  const standort = {
    hoehenstufe: 'submontan', ansamungQuelle: 'buchen_dauerwald',
    ansamungHintergrund: { kern: 'exploratorien.einwuchs.artenanteile_einwuchs' },
  };
  if (zuwachsniveau) standort.zuwachsniveau = zuwachsniveau;
  return startbestand({ flaeche, standort, start: { typ: 'plenter', art: 'buche', zieldurchmesser: 65 } }, K.erzeugeZufall(7));
}

function fichte(flaeche = 1, zuwachsniveau) {
  const standort = { hoehenstufe: 'submontan' };
  if (zuwachsniveau) standort.zuwachsniveau = zuwachsniveau;
  return startbestand({ flaeche, standort, start: { typ: 'ertragstafel', alter: 60, teile: [{ art: 'fichte', tafel: 'fi-h31', anteil: 1 }] } }, K.erzeugeZufall(3));
}

const kopie = (b) => structuredClone(b);

function laufe(b, jahre, optionen) {
  const z = K.erzeugeZufall(11);
  const out = [];
  for (let t = 0; t < jahre; t++) out.push(optionen === undefined ? K.schritt(b, 2027 + t, z) : K.schritt(b, 2027 + t, z, optionen));
  return out;
}

/** Wildangabe, die nichts bewirkt (Faktor 1, keine Zusatzsterblichkeit). */
function neutralesWild() {
  const w = {};
  for (const art of Object.keys(K.ARTEN)) w[art] = K.HOEHENKLASSEN.map(() => ({ zuwachsfaktor: 1, zusatzsterberate: 0 }));
  return w;
}

test('ohne neue Angaben rechnet der Kern unverändert (leere Optionen, wild: null, neutrales Wild)', () => {
  const basis = dauerwald();
  const a = kopie(basis);
  const ra = laufe(a, 5);
  for (const opt of [{}, { wild: null }, { wild: neutralesWild() }]) {
    const b = kopie(basis);
    const rb = laufe(b, 5, opt);
    assert.deepEqual(b, a, `Bestand weicht ab mit ${JSON.stringify(Object.keys(opt))}`);
    assert.deepEqual(rb, ra);
  }
});

test('Zuwachsfaktor 1 aus den Ereignissen ändert nichts; Faktor < 1 senkt nur den Zuwachs', () => {
  const basis = fichte(1, '2002-2012');
  const a = kopie(basis);
  const ra = laufe(a, 3);
  const b = kopie(basis);
  const rb = laufe(b, 3, { zuwachsfaktor: { fichte: 1 } });
  assert.deepEqual(b, a);
  assert.deepEqual(rb, ra);
  const c = kopie(basis);
  const rc = laufe(c, 1, { zuwachsfaktor: { fichte: 0.5 } });
  const rA = ra[0];
  assert.ok(rc[0].zuwachsG < 0.6 * rA.zuwachsG && rc[0].zuwachsG > 0.4 * rA.zuwachsG, `zuwachsG ${rc[0].zuwachsG} gegen ${rA.zuwachsG}`);
});

test('Dürre-Zuwachsfaktor wird beim Zuwachsniveau 2012–2022 abgewiesen (keine Doppelzählung)', () => {
  const b = fichte(1, '2012-2022');
  assert.throws(() => K.schritt(b, 2027, K.erzeugeZufall(1), { zuwachsfaktor: { fichte: 0.8 } }), /nur mit dem Zuwachsniveau 2002–2012/);
});

test('Wild: Zusatzsterblichkeit und Zuwachsverlust der Verjüngung wirken in der richtigen Richtung', () => {
  const basis = dauerwald();
  const a = kopie(basis);
  laufe(a, 10);
  const stark = neutralesWild();
  stark.buche = K.HOEHENKLASSEN.map(() => ({ zuwachsfaktor: 0.5, zusatzsterberate: 0.3 }));
  const b = kopie(basis);
  const rb = laufe(b, 10, { wild: stark });
  const s = (x) => K.verjuengungSumme(x.verjuengung).buche;
  assert.ok(s(b) < 0.8 * s(a), `Buchenverjüngung ${s(b)} nicht deutlich unter ${s(a)}`);
  const ew = (x, r) => r.reduce((t, y) => t + y.einwuchs.filter((e) => e.art === 'buche').length, 0);
  assert.ok(ew(b, rb) <= ew(a, laufe(kopie(basis), 10)), 'Einwuchs der Buche steigt trotz Verbiss');
});

test('Wildmodul liefert je Art genau eine Angabe je Höhenklasse des Kerns', () => {
  const b = dauerwald();
  const v = W.verbiss({ dichte: W.dichten(W.erzeugeRevier({ flaeche_ha: 100 })), winter: 'normal',
    angebotsfaktor: W.angebotsfaktorAusVerjuengung(b.verjuengung, K.verjuengungReferenzAesung(b.standort)) });
  for (const [art, liste] of Object.entries(v.arten)) {
    assert.equal(liste.length, K.HOEHENKLASSEN.length, art);
    for (const x of liste) {
      assert.ok(x.zuwachsfaktor > 0 && x.zuwachsfaktor <= 1);
      assert.ok(x.zusatzsterberate >= 0 && x.zusatzsterberate < 1);
    }
  }
  const r = K.verjuengungReferenzAesung(b.standort);
  assert.ok(Number.isFinite(r) && r > 0);
  assert.equal(K.kenngroessen(b).verjuengungReferenzAesung, r);
});

test('Abgangslisten: ganze und anteilige Abgänge, Schadholz oder Totholz, jeder Baum genau einmal', () => {
  const b = fichte(2);
  const vorher = kopie(b);
  const [g1, g2, t3] = b.baeume.slice(0, 3);
  const halb = g2.n / 2;
  const tot0 = b.totholz.fichte ?? 0;
  const r = K.wendeAbgaengeAn(b, [
    { id: g1.id, art: 'fichte', n: g1.n, ganz: true, ursache: 'sturm', schadform: 'wurf' },
    { id: g2.id, art: 'fichte', n: halb, ganz: false, ursache: 'borkenkaefer', schadform: 'stehend' },
    { id: t3.id, art: 'fichte', n: t3.n, ganz: true, ursache: 'borkenkaefer', schadform: 'stehend' },
  ], { aufarbeiten: { sturm: true, borkenkaefer: false } });
  assert.equal(r.entfernt.length, 3);
  assert.equal(b.baeume.length, vorher.baeume.length - 2);
  assert.ok(!b.baeume.some((x) => x.id === g1.id || x.id === t3.id));
  assert.ok(Math.abs(b.baeume.find((x) => x.id === g2.id).n - halb) < 1e-12);
  const vol = (x) => K.volumen(x.art, x.bhd, x.hoehe);
  assert.ok(Math.abs(r.volumen.schadholz - vol(g1) * g1.n) < 1e-9);
  assert.ok(Math.abs(r.volumen.totholz - (vol(g2) * halb + vol(t3) * t3.n)) < 1e-9);
  assert.ok(Math.abs((b.totholz.fichte ?? 0) - tot0 - r.volumen.totholz) < 1e-9);
  assert.deepEqual(r.entfernt.map((x) => x.aufgearbeitet), [true, false, false]);
  for (let i = 1; i < b.baeume.length; i++) assert.ok(b.baeume[i - 1].id < b.baeume[i].id);
  assert.throws(() => K.wendeAbgaengeAn(b, [{ id: g1.id, n: 1, ganz: true, ursache: 'sturm' }]), /nicht \(mehr\) im Bestand/);
});

test('Schäle: markiert nur Bäume mit p > 0, jeden höchstens einmal, deterministisch', () => {
  const b = dauerwald();
  const ids = b.baeume.map((x) => x.id);
  const p = ids.map((id, i) => ({ id, p: i % 3 === 0 ? 1 : 0 }));
  const a = kopie(b);
  const neu = K.markiereSchaele(b, p, 2030, K.erzeugeZufall(5));
  const neuA = K.markiereSchaele(a, p, 2030, K.erzeugeZufall(5));
  assert.deepEqual(neu, neuA);
  assert.deepEqual(neu, ids.filter((_, i) => i % 3 === 0));
  assert.ok(b.baeume.every((x, i) => (i % 3 === 0 ? x.geschaelt === 2030 : x.geschaelt === undefined)));
  assert.deepEqual(K.markiereSchaele(b, p, 2031, K.erzeugeZufall(6)), []);
});
