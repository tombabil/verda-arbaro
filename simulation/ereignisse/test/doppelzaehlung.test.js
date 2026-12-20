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
import { bestandAus, zufallAus, bekannteAbweichung, fichteLandesmittel } from './hilfen.js';
import { reihe, annahme } from '../kennzahlen.js';
import { fichtenvorratEfm } from '../kaefer.js';
import { beobachtungKaefer } from '../werkzeug/kalibriere.mjs';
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

// Stand 3: Welche Größe ist mit welcher vergleichbar (Prüfbericht Stand 3, Abschnitt 7.2)?
//  - Die BWI-Raten der Teilperioden zählen Probebäume der Winkelzählprobe (Gewicht ∝ Grundfläche) aller Fichten ab
//    7 cm im ganzen Land, als Periodenrate (Abgang ÷ Bäume am Periodenanfang ÷ Jahre).
//  - Vergleichbar ist deshalb nicht ein einzelner submontaner Bestand (Stand 2: 12,2 %/a, Stammzahl, jedes Jahr
//    vom vollen Bestand gerechnet), sondern das Landesmittel über viele Bestände mit eigener Disposition und über die
//    Höhenstufen, grundflächengewichtet, mit abnehmendem Bestand (fichteLandesmittel).
//  - Dieselbe Größe folgt modellfrei aus den Reihen: (Befall + Wind-Schadholz der Fichtengruppe) ÷ Fichtenvorrat
//    (Efm o. R.) ÷ Jahre. Gegen diese Größe besteht das Modell. Die BWI-Formel (zusätzliche Nutzung gegenüber
//    2012–2017) liegt um den Faktor 2,5 unter dieser datenimplizierten Rate; rechnet man ein, dass die reguläre
//    Nutzung 2018–2022 auf 58 % des ruhigen Mittels zurückging (Verdrängung durch Schadholz), noch um den Faktor 1,7.
//    Das Modell folgt den Reihen; gegen die BWI ist das eine bekannte Abweichung mit dokumentiertem Wert, im Kern ein
//    Widerspruch zwischen den Quellen.
const PHI = annahme('kaefer-fichtenanteil-hoehenstufe');
const VERLAUF26 = regionAusGeschichte(2026).verlauf;
const LM1822 = fichteLandesmittel({ von: 2018, bis: 2022, verlauf: VERLAUF26, phi: PHI });
const LM1322 = fichteLandesmittel({ von: 2013, bis: 2022, verlauf: VERLAUF26, phi: PHI });

/** Modellfreie Periodenrate 2018–2022 aus Befall und Wind-Schadholz der Fichtengruppe (Anteil des Vorrats je Jahr). */
function datenRate1822() {
  // 20.12.2026: Befall wie das Kalibrierziel (Borkenkäfer an Fichte gesamt, Buchdrucker und Kupferstecher)
  const B = beobachtungKaefer().befall;
  let befall = 0;
  for (let j = 2018; j <= 2022; j++) befall += B[j];
  const w = reihe('hs-schadholz-wind-fichte-th-reihe');
  let wind = 0;
  for (let j = 2018; j <= 2022; j++) wind += w.get(j) / 1000;
  return (befall + wind) / fichtenvorratEfm() / 5;
}

function pruefeArt(art) {
  const m = TP[art].rate_2012_2017 + E1822[art];
  const o = beobachtet(art, '2017_2022');
  assert.ok(m / o > 1 / 2.5 && m / o < 2.5, `${art}: Modell ${(m * 100).toFixed(2)} gegen ${(o * 100).toFixed(2)} %/a`);
}

test('2017–2022: Kern + Ereignisse ≈ beobachteter Gesamtverlust je Art (Faktor 2,5), ohne Fichte', () => {
  for (const art of ARTEN) if (art !== 'fichte') pruefeArt(art);
});

test('2018–2022: Fichte im Landesmittel gegen die Befalls- und Sturmholzreihe (Faktor 1,6 wie die Summe 2018–2022)', () => {
  const m = TP.fichte.rate_2012_2017 + LM1822.kumuliert;
  const o = TP.fichte.rate_2012_2017 + datenRate1822();
  assert.ok(m / o > 1 / 1.6 && m / o < 1.6, `Modell ${(m * 100).toFixed(2)} gegen ${(o * 100).toFixed(2)} %/a`);
});

test('2017–2022: Fichte im Landesmittel gegen BWI (Faktor 2,5) – bekannte Abweichung', () => {
  const m = TP.fichte.rate_2012_2017 + LM1822.kumuliert;
  const o = beobachtet('fichte', '2017_2022');
  // dokumentiert: Verhältnis 3,85 (Prüfbericht Stand 3, 7.2); die Reihen selbst liegen 2,4-fach über der BWI-Formel
  bekannteAbweichung(m / o, [1 / 2.5, 2.5], [3.3, 4.4], 'Fichte Landesmittel ÷ BWI 2017–2022');
  const daten = (TP.fichte.rate_2012_2017 + datenRate1822()) / o;
  assert.ok(daten > 2, `Reihen ÷ BWI ${daten.toFixed(2)}: der Widerspruch der Quellen ist kleiner geworden – Prüfbericht prüfen`);
});

test('2018–2022: Fichte im Landesmittel gegen die WZE-Ausfallrate des Kronendachs (Faktor 2,5)', () => {
  const r = reihe('em-wze-ausfallrate-fichte-reihe-th');
  let o = 0;
  for (let j = 2018; j <= 2022; j++) o += r.get(j) / 100 / 5;
  const m = TP.fichte.rate_2012_2017 + LM1822.jahresrate;
  assert.ok(m / o > 1 / 2.5 && m / o < 2.5, `Modell ${(m * 100).toFixed(2)} gegen ${(o * 100).toFixed(2)} %/a`);
});

test('2018–2025: Überleben der befallsfähigen Fichten (Käfer, Sturm, Schnee) im WZE-Band', async () => {
  const { wzeBand } = await import('../werkzeug/kalibriere.mjs');
  const { unten, oben } = wzeBand();
  const lm = fichteLandesmittel({ von: 2018, bis: 2025, verlauf: VERLAUF26, phi: PHI, nurUrsachen: ['borkenkaefer', 'sturm', 'schneebruch'] });
  assert.ok(lm.ueberleben >= unten && lm.ueberleben <= oben, `Überleben ${lm.ueberleben.toFixed(3)} gegen [${unten}, ${oben}]`);
});

function gewichtet(arten) {
  let m = 0;
  let o = 0;
  let n = 0;
  for (const art of arten) {
    // Stand 3: Fichte als Landesmittel (siehe oben), die übrigen Arten im Testbestand
    const e = art === 'fichte' ? LM1322.kumuliert : E1322[art];
    m += (TP[art].rate_2012_2017 + e) * TP[art].baeume;
    o += beobachtet(art, '2012_2022') * TP[art].baeume;
    n += TP[art].baeume;
  }
  m /= n;
  o /= n;
  return m / o;
}

test('2012–2022 (alle Arten, gewichtet nach Probebäumen): Kern + Ereignisse gegen BWI (Faktor 2) – bekannte Abweichung', () => {
  // dokumentiert: Verhältnis 2,9 (Prüfbericht Stand 3, 7.2), getragen von der Fichte (siehe oben)
  bekannteAbweichung(gewichtet(ARTEN), [1 / 2, 2], [2.4, 3.4], 'alle Arten gewichtet ÷ BWI 2012–2022');
});

test('2012–2022 (alle Arten außer Fichte, gewichtet nach Probebäumen): Kern + Ereignisse ≈ beobachteter Gesamtverlust (Faktor 2)', () => {
  const q = gewichtet(ARTEN.filter((a) => a !== 'fichte'));
  assert.ok(q > 1 / 2 && q < 2, `Verhältnis ${q.toFixed(2)}`);
});

test('ruhige Jahre 2013–2017: Ereignisse klein gegen die Kalamität (keine zweite Grundsterblichkeit)', () => {
  for (const art of ARTEN) {
    assert.ok(E1317[art] < 0.35 * E1822[art], `${art}: ${E1317[art]} gegen ${E1822[art]}`);
    assert.ok(E1317[art] < 0.005, art);
  }
});
