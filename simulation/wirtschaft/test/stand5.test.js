// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Prüfungen Stand 5 (Nachführung auf die Gegenprüfung vom 20.12.2026): Lohnkosten je Maschine getrennt und Kostenstand
// der FVA-Sätze. Reine Mechanik- und Herkunftsprüfungen; die Wirkung auf die Vergleichswerte steht in den übrigen
// Prüfdateien (Toleranzen unverändert) und in PRUEFBERICHT.md. Stand 6 umgestellt (PRUEFBERICHT.md, Stand 6, Abschnitt 5):
// Tragschlepper-Lohn aus der Kennzahl hk-hf-lohnkosten-je-mas-tragschlepper-2011 statt sa-hf-lohnkosten-tragschlepper;
// Kostenstandfaktor aus den Kostenindizes (stand6.test.js) statt aus der Harvester-Preisanpassung; Pferd 39 statt 36 €/Efm.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as W from '../index.js';
import { annahmen } from '../daten.js';

const z = W.standardZahlen();
const nah = (ist, soll, tol, text) => assert.ok(Math.abs(ist - soll) <= tol, `${text ?? ''} ist ${ist}, soll ${soll} ± ${tol}`);
const SV = ['0-13', '0-31', '0-47', '0-77', '1-2'];

test('Lohnkosten je Maschine: Harvester 46,35 und Tragschlepper 39,22 €/MAS reproduzieren die Gesamtkosten der Leistungstafel', () => {
  const lH = W.lohnkostenJeMas(z, 'harvester');
  const lF = W.lohnkostenJeMas(z, 'forwarder');
  assert.equal(lH, z.wert('wm-hf-lohnkosten-je-mas-2011'));
  assert.equal(lF, z.wert('hk-hf-lohnkosten-je-mas-tragschlepper-2011')); // Stand 6; Stand 5: sa-hf-lohnkosten-tragschlepper
  nah(lH, 40.3 + 6.05, 1e-9, 'Harvester = Lohn + Umsetzen (Anmerkung der Kennzahl)');
  nah(lF, 34.1 + 5.12, 1e-9, 'Tragschlepper = Lohn + Umsetzen (Anmerkung der Kennzahl)');
  for (const s of SV) {
    const k = (z.wert('ve-hf-maschinenkosten-harvester') + lH) / z.wert(`ve-hf-leistung-harvester-sv-${s}`) + (z.wert('ve-hf-maschinenkosten-forwarder') + lF) / z.wert(`ve-hf-leistung-forwarder-sv-${s}`);
    nah(k, z.wert(`wm-hf-gesamtkosten-sv-${s}`), 0.01, `Tafel ${s}`);
  }
  // Rückeanteil mit getrennten Sätzen
  // 23.12.2026: Zeiten aus maschinenzeit (sa-maschinenleistung) statt der Leistungstafel
  const sv = 0.47;
  const kH = (z.wert('ve-hf-maschinenkosten-harvester') + lH) * W.maschinenzeit(z, 'harvester', sv);
  const kF = (z.wert('ve-hf-maschinenkosten-forwarder') + lF) * W.maschinenzeit(z, 'forwarder', sv);
  nah(W.rueckeanteil(z, sv), kF / (kH + kF), 1e-12);
  // Preisanpassung nur mit dem Harvestersatz (Stand 6: Marktbeleg = Untergrenze der Preisanpassung, Feld markt)
  const pa = W.harvesterPreisanpassung(z);
  nah(pa.markt[1], z.wert('wm-hf-dienstleistungssatz-harvester-2023') / (z.wert('ve-hf-maschinenkosten-harvester') + lH), 1e-12);
  assert.throws(() => W.lohnkostenJeMas(z, 'seilkran'));
});

test('Kostenstand FVA: Bezugsjahre laut Kennzahl; motormanuelle Sätze und Zuschläge umgerechnet (Faktor seit Stand 6 aus dem Kostenindex)', () => {
  const jahre = {
    'erntekosten-fva-motormanuell-nadelholz': 2004,
    'erntekosten-fva-motormanuell-laubholz': 2004,
    'erntekosten-fva-motormanuell-schwachholz': 2004,
    'erntekosten-fva-koenigsbronner-harvester': 2007,
    've-fva-kosten-hangvollernter': 2008,
    'erntekosten-fva-starkholz-hang-motormanuell': 2012,
    'erntekosten-fva-harvester-mittelblock': 2016,
  };
  for (const [k, j] of Object.entries(jahre)) {
    const r = W.fvaKostenstand(z, k);
    assert.equal(r.bezugsjahr, j, `${k}: Bezugsjahr laut Kennzahl`);
    assert.equal(r.zieljahr, 2023);
    nah(W.fvaSatz(z, k), z.wert(k) * r.faktor, 1e-12, k);
  }
  // Verwendung im Verfahren
  nah(W.erntekostensatz(z, 'motormanuell', { art: 'fichte', bhd: 30, stueckmasse: 0.8 }).satz, W.fvaSatz(z, 'erntekosten-fva-motormanuell-nadelholz'), 1e-12);
  nah(W.erntekostensatz(z, 'motormanuell', { art: 'buche', bhd: 25, stueckmasse: 0.47 }).satz, W.fvaSatz(z, 'erntekosten-fva-motormanuell-laubholz'), 1e-12); // starkes Laubholz seit 23.12.2026: stand11
  nah(W.erntekostensatz(z, 'motormanuell', { art: 'buche', bhd: 15, stueckmasse: 0.1 }).satz, W.fvaSatz(z, 'erntekosten-fva-motormanuell-schwachholz'), 1e-12);
  const b = { art: 'buche', bhd: 40, stueckmasse: 1.5 };
  nah(W.erntekostensatz(z, 'motormanuell', b, { hangneigung: 33 }).satz, W.fvaSatz(z, 'erntekosten-fva-starkholz-hang-motormanuell'), 1e-12, 'Hang = Starkholz am Hang');
  // Thüringer Vergabesatz Seilkran unverändert; Pferd seit Stand 6 auf Kostenstand 2023 (sa-pferd-kostenstand, Stand 5: Kennzahl 36 €/Efm)
  assert.equal(W.erntekostensatz(z, 'seilkran', b).satz, z.wert('pk-erntekosten-th-seilkran-gebirgsharvester-2023-mittel'));
  assert.equal(W.erntekostensatz(z, 'pferd', b).satz, z.eintrag('sa-pferd-kostenstand').wert);
});
