// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Stand 10 (22.12.2026): Beitrag zur landwirtschaftlichen Berufsgenossenschaft nach der Satzungsformel (5–100 ha),
// Nutzungssatz über 100 ha (23.12.2026), Grundbeitrag über 87,5 BER; Personalkosten großer Betriebe aus dem Testbetriebsnetz
// (Kennzahldatei betrieb-organisation.json zusätzlich geladen).

import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as W from '../index.js';

const z = W.standardZahlen();
const nah = (ist, soll, tol, text) => assert.ok(Math.abs(ist - soll) <= tol, `${text ?? ''} ist ${ist}, soll ${soll} ± ${tol}`);

test('SVLFG: Koeffizienten der Spielannahme stimmen mit dem Wortlaut der Satzungsformel in der Kennzahl überein', () => {
  const f = z.eintrag('sa-svlfg-ber-formel').wert;
  const text = z.eintrag('alltag-svlfg-ber-je-ha-spanne').anmerkung;
  const zahl = (x) => String(x).replace('.', ',');
  const soll = `((${zahl(f.a)}+${zahl(f.b)}*(ha+${f.verschiebung_ha})^${zahl(f.exponent)}*(ha-${f.bis_ha}))*${zahl(f.faktor1)})*${zahl(f.faktor2)}`;
  assert.ok(text.replace(/\s/g, '').includes(soll), `Anmerkung „${text}“ enthält nicht ${soll}`);
  assert.match(text, new RegExp(`${f.bis_ha}–${f.formel_bis_ha} ha`));
});

test('SVLFG: Formel schließt bei 5 ha stetig an den Satz bis 5 ha an und bleibt bis 1.000 ha in der belegten Spanne', () => {
  const bis5 = z.wert('alltag-svlfg-ber-je-ha-bis-5');
  nah(W.svlfgBer(z, 5).ber, 5 * bis5, 1e-9, '5 ha');
  nah(W.svlfgBer(z, 5.0001).ber, 5 * bis5, 1e-3, 'knapp über 5 ha');
  const [lo, hi] = z.spanne('alltag-svlfg-ber-je-ha-spanne');
  let vorher = Infinity;
  for (const ha of [5.5, 10, 20, 50, 75, 100, 200, 500, 1000]) {
    const jeHa = W.svlfgBer(z, ha).ber / ha;
    assert.ok(jeHa >= lo && jeHa <= hi, `${ha} ha: ${jeHa} BER/ha außerhalb ${lo}–${hi}`);
    assert.ok(jeHa < vorher, `${ha} ha: Satz je ha sinkt nicht`);
    vorher = jeHa;
  }
  assert.equal(W.svlfgBer(z, 50).bereich, 'formel');
  assert.equal(W.svlfgBer(z, 1000).bereich, 'ueber-100ha');
  nah(W.svlfgBer(z, 1600).ber, 1.6 * W.svlfgBer(z, 1000).ber, 1e-9, '1.600 ha: Satz je ha wie bei 1.000 ha (nhb-svlfg-degression-ende)');
});

test('SVLFG: Beitragsbeispiele der Wissensbasis (1, 10, 50 ha) und Tabelle des Eintrags (3, 5, 20 ha) auf 1 € genau', () => {
  nah(W.berufsgenossenschaft(z, 1), z.wert('alltag-svlfg-beitrag-beispiel-1ha'), 1, '1 ha');
  nah(W.berufsgenossenschaft(z, 10), z.wert('alltag-svlfg-beitrag-beispiel-10ha'), 1, '10 ha');
  nah(W.berufsgenossenschaft(z, 50), z.wert('alltag-svlfg-beitrag-beispiel-50ha'), 1, '50 ha');
  // Tabelle „Rechenbeispiele Umlagejahr 2025“ in wissen/alltag/unfallversicherung-svlfg.md (nach Bundesmitteln)
  for (const [ha, euro, ber] of [[3, 185, 1.05], [5, 243, 1.74], [20, 544, 6.63], [50, 1094, 14.81]]) {
    nah(W.berufsgenossenschaft(z, ha), euro, 1, `${ha} ha`);
    nah(W.svlfgBer(z, ha).ber, ber, 0.006, `${ha} ha BER`);
  }
  assert.equal(W.berufsgenossenschaft(z, 0.25), 0, 'bis 0,25 ha befreit');
});

test('SVLFG: Bundesmittel erst über 305 €, Grundbeitrag aus Hebesatz × Faktor zwischen Mindest- und Höchstbetrag', () => {
  const g = z.eintrag('sa-svlfg-grundbeitrag').wert;
  const heb = z.wert('alltag-svlfg-hebesatz-2025');
  nah(g.ber_min * heb * g.faktor, z.wert('alltag-svlfg-grundbeitrag-min-2025'), 0.01, 'Mindestgrundbeitrag');
  nah(g.ber_max * heb * g.faktor, z.wert('alltag-svlfg-grundbeitrag-max-2025'), 0.01, 'Höchstgrundbeitrag');
  const t5 = W.berufsgenossenschaftTeile(z, 5);
  assert.equal(t5.bundesmittel, 0, '5 ha: Beitrag unter 305 €, keine Bundesmittel');
  const t50 = W.berufsgenossenschaftTeile(z, 50);
  nah(t50.bundesmittel, t50.risikobeitrag * z.wert('alltag-svlfg-bundesmittel-quote-2025') / 100, 1e-9, '50 ha Bundesmittel');
  const t1000 = W.berufsgenossenschaftTeile(z, 1000);
  assert.ok(t1000.ber > g.ber_min);
  nah(t1000.grundbeitrag, t1000.ber * heb * g.faktor, 1e-9, '1.000 ha Grundbeitrag über dem Mindestbetrag');
  assert.ok(t1000.spanne[0] < t1000.betrag && t1000.betrag < t1000.spanne[1], 'Spanne über 100 ha');
  assert.ok(t1000.kennungen.includes('sa-svlfg-ber-ueber-100ha'));
  assert.ok(!W.berufsgenossenschaftTeile(z, 50).kennungen.includes('sa-svlfg-ber-ueber-100ha'));
});

test('SVLFG: Altwert sa-svlfg-ber-ueber-5ha wird nicht mehr gelesen; fixkosten bucht den neuen Beitrag mit Kennungen', () => {
  const zz = W.standardZahlen();
  const p = W.fixkosten(zz, { flaeche: 92.75, wuchsgebiet: 35 });
  const bg = p.find((x) => x.unterart === 'berufsgenossenschaft');
  nah(bg.betrag, 1723.78, 0.01, '92,75 ha');
  assert.ok(bg.kennungen.includes('sa-svlfg-ber-formel'));
  assert.equal(zz.protokoll.has('sa-svlfg-ber-ueber-5ha'), false);
});

test('Personalkosten: Klassen des Testbetriebsnetzes, Lohnstunden × Stundensatz, Gehaltsanteil × Aufwand', () => {
  assert.ok(W.KENNZAHLENDATEIEN['betrieb-organisation.json']);
  assert.throws(() => W.personalkosten(z, 100), /ab 200 ha/);
  const p = W.personalkosten(z, 1000);
  assert.equal(p.klasse, 'ab-1000');
  nah(p.stunden, 1000 * z.wert('bt-akh-pw-ab-1000'), 1e-9);
  nah(p.lohnkosten.betrag, 2600 * 28.95, 1e-6, 'Lohnkosten 1.000 ha (Mitte 27,4–30,5 €/h)');
  nah(p.gehaelter.betrag, 1000 * 0.184 * 401, 1e-6, 'Gehälter 1.000 ha');
  assert.deepEqual(p.spanne.map(Math.round), [Math.round(2600 * 27.4 + 73784), Math.round(2600 * 30.5 + 73784)]);
  assert.equal(p.preisstand, 2024);
  assert.equal(W.personalkosten(z, 499).klasse, '200-500');
  assert.equal(W.personalkosten(z, 500).klasse, '500-1000');
  assert.equal(p.vergleich.vakJeBetrieb.wert, 2);
  assert.ok(!('vak' in p) && !('arbeitskraefte' in p), 'keine Vollarbeitskräfte aus Stunden');
});
