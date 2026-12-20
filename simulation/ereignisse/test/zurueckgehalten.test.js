// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Stand 4: Prüfung an zurückgehaltenen Beobachtungen (Prüfbericht, Abschnitt 8.0). Die Toleranzen sind vor der
// Änderung des Modells festgelegt worden. Wo das Modell sie verfehlt, steht der Wert als bekannte Abweichung mit
// dokumentiertem Bereich (Prüfbericht 8.x); der Sollbereich bleibt der vorab festgelegte.

import test from 'node:test';
import assert from 'node:assert/strict';
import { kalibriereKaefer, beobachtungKaefer } from '../werkzeug/kalibriere.mjs';
import { regionAusGeschichte, regionStart, regionJahr, erzeugeWitterung, schwierigkeit } from '../index.js';
import { reihe } from '../kennzahlen.js';
import { zufallAus, bekannteAbweichung } from './hilfen.js';

const B = beobachtungKaefer();
const SCHWELLE = 0.002; // Befall ≥ 0,2 % des befallsfähigen Vorrats (Prüfbericht 8.0, Punkt 3)

/** Beobachteter Wert eines Jahres der früheren Welle (2003 als Spanne). */
function soll(j) {
  if (B.befallSpanne[j]) return B.befallSpanne[j];
  const v = B.befall[j] ?? B.befallGrafik?.[j];
  return [v, v];
}
const faktor = (m, [u, o]) => (m < u ? u / m : m > o ? m / o : 1);

test('Zurückgehalten 1: frühere Welle 2003–2009, Kalibrierung nur 2010–2026', () => {
  const k = kalibriereKaefer({ jahre: Array.from({ length: 17 }, (_, i) => 2010 + i) });
  let sm = 0;
  let so = 0;
  let fmax = 1;
  for (let j = 2003; j <= 2009; j++) {
    const m = k.vergleich[j].befall;
    const [u, o] = soll(j);
    sm += m;
    so += (u + o) / 2;
    fmax = Math.max(fmax, faktor(m, [u, o]));
  }
  // Soll: Summe innerhalb Faktor 2; jedes Jahr innerhalb Faktor 3; Kyrill-Folge 2008 > 1,5 × 2007
  // Summe: Stand 4 verfehlte Faktor 2 knapp (2,04, Prüfbericht 8.3). 20.12.2026 (Abschnitt 9): 1,98, knapp innerhalb;
  // die bekannte Abweichung ist aufgehoben (ihr eigener Test meldete den Eintritt in den Sollbereich).
  assert.ok(sm / so > 0.5 && sm / so < 2, `frühere Welle: Summe 2003–2009 ${sm.toFixed(2)} gegen ${so.toFixed(2)}`);
  bekannteAbweichung(fmax, [1, 3], [3, 6.5], 'frühere Welle: größter Jahresfaktor 2003–2009');
  assert.ok(k.vergleich[2008].befall > 1.5 * k.vergleich[2007].befall, 'Kyrill-Folge');
});

test('Zurückgehalten 2: Sturm 1990 – Befall 1992 (Lauf ab 1980, Kalibrierung ohne diese Jahre)', () => {
  const { verlauf } = regionAusGeschichte(1994, { abJahr: 1980 });
  const b = Object.fromEntries(verlauf.map((v) => [v.jahr, v.kaefer.befallMioM3]));
  const grafik = reihe('em-buchdrucker-stehendbefall-reihe-th').get(1992);
  const f = faktor(b[1992], [grafik, grafik]);
  assert.ok(b[1992] > b[1990], `1992 ${b[1992]} gegen 1990 ${b[1990]}`);
  assert.ok(f <= 3, `1992: Modell ${b[1992].toFixed(3)} gegen ${grafik} Mio. Fm`);
});

function laeufe({ endemisch, laeufe, jahre, grad = 'realistisch' }) {
  const g = schwierigkeit(grad);
  const basis = endemisch ? regionStart(2027) : regionAusGeschichte(2026).region;
  const out = [];
  for (let l = 1; l <= laeufe; l++) {
    const z = zufallAus(9000 + l);
    let r = basis;
    const a = [];
    for (let t = 1; t <= jahre; t++) {
      const o = regionJahr(r, erzeugeWitterung(2026 + t, g, z), g, z);
      r = o.region;
      a.push(o.info.kaefer.a);
    }
    out.push(a);
  }
  return out;
}

test('Zurückgehalten 3: Wiederkehr – Anteil der Befallsjahre und längste ruhige Folge (Realistisch, endemischer Start)', () => {
  const L = laeufe({ endemisch: true, laeufe: 3, jahre: 300 });
  const alle = L.flat();
  const anteil = alle.filter((a) => a >= SCHWELLE).length / alle.length;
  const ruhe = L.map((a) => {
    let m = 0;
    let r = 0;
    for (const x of a) { if (x < SCHWELLE) { r++; m = Math.max(m, r); } else r = 0; }
    return m;
  }).sort((x, y) => x - y)[1];
  // beobachtet 1976–2017: 0,26 und zehn Jahre (Prüfbericht 8.0)
  assert.ok(anteil >= 0.1 && anteil <= 0.5, `Anteil Befallsjahre ${anteil.toFixed(3)}`);
  assert.ok(ruhe >= 4 && ruhe <= 30, `längste ruhige Folge (Median) ${ruhe}`);
});

test('Zurückgehalten 4: neue Welle nach der Kalamität (Realistisch, Start nach der Geschichte bis 2026)', () => {
  const L = laeufe({ endemisch: false, laeufe: 20, jahre: 50 });
  // neue Welle = ein Befallsjahr, nachdem der Befall mindestens ein Jahr unter der Schwelle lag
  const mit = L.filter((a) => {
    const i = a.findIndex((x) => x < SCHWELLE);
    return i >= 0 && a.slice(i).some((x) => x >= SCHWELLE);
  }).length / L.length;
  assert.ok(mit >= 0.5, `Anteil der Läufe mit neuer Welle ${mit}`);
});
