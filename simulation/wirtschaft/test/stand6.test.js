// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Prüfungen Stand 6 (belegte Holzerntekosten, 20.12.2026): Kostenindex je Verfahren aus den Kennzahlen, Lohnkosten des
// Tragschleppers aus der Kennzahl, Harvester-Preisanpassung mit Spanne, Rückeentfernungszuschlag nach Geländeklasse,
// Kostenstand und Spanne je Verfahren. Reine Mechanik- und Herkunftsprüfungen; die Wirkung auf die Vergleichswerte
// steht in den übrigen Prüfdateien (Toleranzen unverändert) und in PRUEFBERICHT.md.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as W from '../index.js';
import { annahmen } from '../daten.js';
import { KERN, KERN_GRUND, pruefbestand } from './hilfen.js';

const z = W.standardZahlen();
const opt = KERN ? {} : { skip: KERN_GRUND };
const nah = (ist, soll, tol, text) => assert.ok(Math.abs(ist - soll) <= tol, `${text ?? ''} ist ${ist}, soll ${soll} ± ${tol}`);

test('Kostenindex je Verfahren: Faktor und Spanne aus den Kennzahlen hk-kostenindex-holzernte-*, Bezugsjahr passt zum FVA-Satz', () => {
  assert.equal(W.KOSTENSTAND, 2023);
  for (const [satz, index] of Object.entries(W.KOSTENINDEX)) {
    const r = W.fvaKostenstand(z, satz);
    assert.equal(r.index, index);
    assert.equal(r.faktor, z.wert(index), `${satz}: Faktor aus der Kennzahl`);
    assert.deepEqual(r.spanne, z.spanne(index), `${satz}: Spanne aus der Kennzahl`);
    assert.ok(r.spanne[0] <= r.faktor && r.faktor <= r.spanne[1]);
    assert.ok(index.endsWith(`-${r.bezugsjahr}-2023`), `${index} beginnt beim Kostenstand ${r.bezugsjahr} von ${satz}`);
    assert.equal(z.protokoll.get(index), 'kennzahl');
    nah(W.fvaSatz(z, satz), z.wert(satz) * r.faktor, 1e-12);
    const [lo, hi] = W.fvaSatzSpanne(z, satz);
    nah(lo, z.wert(satz) * r.spanne[0], 1e-12);
    nah(hi, z.wert(satz) * r.spanne[1], 1e-12);
  }
  // Motormanuelle Sätze einschließlich Schwachholz mit demselben Index (laut Kennzahl auch für Schwachholz)
  const mm = new Set(['erntekosten-fva-motormanuell-nadelholz', 'erntekosten-fva-motormanuell-laubholz', 'erntekosten-fva-motormanuell-schwachholz'].map((k) => W.KOSTENINDEX[k]));
  assert.equal(mm.size, 1);
  // Die frühere Spielannahme ist gestrichen
  assert.equal(z.hat('sa-fva-kostenstand'), false);
  assert.throws(() => W.fvaKostenstand(z, 'erntekosten-fva-seilkran'), /kein Kostenindex/);
  // Passt das Bezugsjahr des Satzes nicht zum Index, bricht die Rechnung ab (Probe mit einer Kopie der Kennzahl)
  const probe = W.erzeugeZahlen({
    parametersatz: { bloecke: {} },
    kennzahlen: Object.values(W.KENNZAHLENDATEIEN).flat().map((e) => (e.id === 'erntekosten-fva-motormanuell-nadelholz' ? { ...e, bezugsjahr: 2005 } : e)),
    annahmen,
  });
  assert.throws(() => W.fvaSatz(probe, 'erntekosten-fva-motormanuell-nadelholz'), /passt nicht/);
});

test('Lohnkosten Tragschlepper aus der Kennzahl hk-hf-lohnkosten-je-mas-tragschlepper-2011; Spielannahme gestrichen', () => {
  assert.equal(W.lohnkostenJeMas(z, 'forwarder'), z.wert('hk-hf-lohnkosten-je-mas-tragschlepper-2011'));
  assert.equal(z.protokoll.get('hk-hf-lohnkosten-je-mas-tragschlepper-2011'), 'kennzahl');
  assert.equal(z.hat('sa-hf-lohnkosten-tragschlepper'), false);
  // Systemkosten 2011 (Maschine + Lohn + Umsetzen) wie in der Wissensbasis
  nah(z.wert('ve-hf-maschinenkosten-forwarder') + W.lohnkostenJeMas(z, 'forwarder'), z.wert('hk-hf-systemkosten-tragschlepper-2011'), 0.005);
  nah(z.wert('ve-hf-maschinenkosten-harvester') + W.lohnkostenJeMas(z, 'harvester'), z.wert('hk-hf-systemkosten-harvester-2011'), 0.005);
});

test('Harvester-Preisanpassung: Untergrenze Marktbeleg aus Kennzahlen, Obergrenze Index (Spielannahme), Faktor = Mitte', () => {
  const pa = W.harvesterPreisanpassung(z);
  nah(pa.spanne[0], (pa.markt[0] + pa.markt[1]) / 2, 1e-12, 'Untergrenze = bisheriger Faktor (Stand 5)');
  assert.equal(pa.spanne[1], z.eintrag('sa-harvester-preisanpassung').wert.obergrenze_index_2011_2023);
  nah(pa.faktor, (pa.spanne[0] + pa.spanne[1]) / 2, 1e-12);
  // Harvesterkosten in der Tafel: Spanne mit den Grenzen der Preisanpassung
  const r = W.harvesterkosten(z, 0.47);
  const tafel = z.wert('wm-hf-gesamtkosten-sv-0-47') * (1 + z.wert('ve-hf-unternehmerzuschlag') / 100);
  nah(r.satz, tafel * pa.faktor, 1e-9);
  nah(r.spanne[0], tafel * pa.spanne[0], 1e-9);
  assert.ok(r.spanne[1] >= tafel * pa.spanne[1], 'oben seit 23.12.2026 mindestens die Maschinenzeiten der Erhebungen (stand11)');
  // 24.12.2026: schwaches Holz mit der Spanne des Unternehmerpreises (stand12), nie über der Tafel mit dem Index
  assert.ok(W.harvesterkosten(z, 0.13).spanne[1] < z.wert('wm-hf-gesamtkosten-sv-0-13') * 1.2 * pa.spanne[1]);
  // Schwachholzdeckel und Starkholzverfahren mit den Spannen ihrer Kostenindizes
  assert.deepEqual(W.harvesterkosten(z, 0.02).spanne, W.fvaSatzSpanne(z, 'erntekosten-fva-motormanuell-schwachholz'));
  assert.equal(W.harvesterkosten(z, 2).spanne[0], W.fvaSatzSpanne(z, 'erntekosten-fva-koenigsbronner-harvester')[0]);
});

test('Rückeentfernung: Mehrkosten je 100 m über 150 m nach Geländeklasse (eben aus der Kennzahl, Hang, steil)', () => {
  const a = z.eintrag('sa-erntekosten-zuschlaege').wert;
  const k = a.klassen_hangneigung_prozent;
  const eben = W.rueckeMehrkostenJe100m(z, 0);
  assert.equal(eben.klasse, 'eben');
  assert.equal(eben.anteil, z.wert('hk-rueck-forwarder-mehrkosten-je-100m-ebene') / 100);
  assert.deepEqual(eben.spanne, z.spanne('hk-rueck-forwarder-mehrkosten-je-100m-ebene').map((x) => x / 100));
  assert.equal(W.rueckeMehrkostenJe100m(z, k.eben_bis).klasse, 'eben');
  const hang = W.rueckeMehrkostenJe100m(z, k.eben_bis + 1);
  assert.equal(hang.klasse, 'hang');
  assert.equal(hang.anteil, a.hang_mehr_je_100m_prozent / 100);
  const steil = W.rueckeMehrkostenJe100m(z, k.hang_bis + 1);
  assert.equal(steil.klasse, 'steil');
  assert.equal(steil.anteil, a.steil_mehr_je_100m_prozent / 100);
  assert.ok(steil.spanne[1] === z.wert('hk-rueck-forwarder-mehrzeit-je-100m-steil-2007') / 100 && steil.anteil <= steil.spanne[1], 'steil höchstens die Mehrzeit');
  assert.ok(eben.anteil < hang.anteil && hang.anteil < steil.anteil);
  // Wirkung auf den Satz: Faktor 1 + Rückeanteil · Anteil · (Entfernung − 150)/100, für Harvester und motormanuell
  const b = { art: 'fichte', bhd: 30, stueckmasse: 0.5 };
  for (const [neigung, r] of [[0, eben], [15, hang], [25, steil]]) {
    const ohne = W.erntekostensatz(z, 'harvester', b, { hangneigung: neigung }).satz;
    const mit = W.erntekostensatz(z, 'harvester', b, { hangneigung: neigung, rueckeentfernung: 350 }).satz;
    nah(mit / ohne, 1 + W.rueckeanteil(z, 0.5) * r.anteil * 2, 1e-12, `Hangneigung ${neigung} %`);
    assert.equal(W.erntekostensatz(z, 'harvester', b, { hangneigung: neigung, rueckeentfernung: 150 }).satz, ohne);
  }
  const bu = { art: 'buche', bhd: 40, stueckmasse: 1.5 };
  nah(W.erntekostensatz(z, 'motormanuell', bu, { rueckeentfernung: 250 }).satz / W.erntekostensatz(z, 'motormanuell', bu).satz, 1 + W.rueckeanteil(z, 1.5) * eben.anteil, 1e-12);
  // Seilkran, Gebirgsharvester, Pferd: kein Entfernungszuschlag
  for (const v of ['seilkran', 'gebirgsharvester', 'pferd']) {
    assert.equal(W.erntekostensatz(z, v, b, { rueckeentfernung: 600 }).satz, W.erntekostensatz(z, v, b).satz, v);
  }
});

test('Kostenstand und Spanne je Verfahren', () => {
  const b = { art: 'fichte', bhd: 30, stueckmasse: 0.5 };
  const stand = Object.fromEntries(W.VERFAHREN.map((v) => [v, W.erntekostensatz(z, v, b).kostenstand]));
  assert.deepEqual(stand, { harvester: 2023, motormanuell: 2023, seilkran: 2023, gebirgsharvester: 2025, pferd: 2023 });
  for (const v of W.VERFAHREN) {
    for (const baum of [b, { art: 'buche', bhd: 15, stueckmasse: 0.1 }, { art: 'eiche', bhd: 60, stueckmasse: 2.5 }]) {
      const s = W.erntekostensatz(z, v, baum, { hangneigung: 20, rueckeentfernung: 300 });
      assert.ok(s.spanne[0] <= s.satz + 1e-9 && s.satz <= s.spanne[1] + 1e-9, `${v} ${baum.art} ${baum.bhd}: ${s.satz} in [${s.spanne}]`);
    }
  }
  assert.equal(W.erntekostensatz(z, 'seilkran', b).satz, z.wert('pk-erntekosten-th-seilkran-gebirgsharvester-2023-mittel'));
  assert.equal(W.erntekostensatz(z, 'gebirgsharvester', b).satz, z.wert('pk-erntekosten-th-gebirgsharvester-2025'));
  const pferd = W.erntekostensatz(z, 'pferd', b);
  assert.equal(pferd.satz, z.eintrag('sa-pferd-kostenstand').wert);
  assert.deepEqual(pferd.spanne, [z.wert('th-pferd-gesamtverfahren-runkel'), z.wert('th-pferd-mittelblock-brieger')]);
});

test('Erntekosten eines Hiebs: Summe zwischen den Summen mit unteren und oberen Sätzen', opt, () => {
  for (const art of ['fichte', 'buche']) {
    const h = W.hiebAuswerten(z, { bestand: 'x', flaeche: 1, entnommen: pruefbestand(art, 30) });
    const e = h.erntekosten;
    assert.ok(e.menge > 0);
    assert.ok(e.spanne[0] < e.summe && e.summe < e.spanne[1], `${art}: ${e.summe} in [${e.spanne}]`);
  }
});
