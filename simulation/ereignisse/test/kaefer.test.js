// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Buchdrucker: Nachrechnung Thüringen 2018–2025 (offen dokumentiert in PRUEFBERICHT.md), Kopplung Sturm → Käfer,
// Spieleraktionen, Höhenlage.

import test from 'node:test';
import assert from 'node:assert/strict';
import { regionAusGeschichte, bestandJahr } from '../index.js';
import { beobachtungKaefer, schadholzAusBefall, einschlagVerzug } from '../werkzeug/kalibriere.mjs';
import { bestandAus, zufallAus, bekannteAbweichung } from './hilfen.js';

const { verlauf } = regionAusGeschichte(2026);
const befall = Object.fromEntries(verlauf.map((v) => [v.jahr, v.kaefer.befallMioM3]));
const B = beobachtungKaefer();
// Stand 2: Befall 2018–2024 belegt, 2025 aus Januar–September hochgerechnet
const beobachtet = (j) => (B.befall[j] ?? B.teiljahr[j]);
const modell = (j) => befall[j];

test('Nachrechnung 2018–2022: Summe innerhalb Faktor 1,6 der Beobachtung', () => {
  let m = 0;
  let o = 0;
  for (let j = 2018; j <= 2022; j++) { m += modell(j); o += beobachtet(j); }
  assert.ok(m / o > 1 / 1.6 && m / o < 1.6, `Modell ${m.toFixed(2)} gegen ${o.toFixed(2)} Mio. m³`);
});

test('Nachrechnung 2018–2025: Summe innerhalb Faktor 1,3, jedes Jahr innerhalb Faktor 5', () => {
  let m = 0;
  let o = 0;
  for (let j = 2018; j <= 2025; j++) {
    m += modell(j);
    o += beobachtet(j);
    const q = modell(j) / beobachtet(j);
    assert.ok(q > 1 / 5 && q < 5, `${j}: ${modell(j).toFixed(2)} gegen ${beobachtet(j)}`);
  }
  assert.ok(m / o > 1 / 1.3 && m / o < 1.3, `Modell ${m.toFixed(2)} gegen ${o.toFixed(2)} Mio. m³`);
});

test('Nachrechnung: 2003 und 2026 in der richtigen Größenordnung, ruhige Jahre 2010–2017 unter dem Befall 2018', () => {
  const [u2003, o2003] = B.befallSpanne[2003]; // umstritten: Grafik gegen Waldschutzinformation
  assert.ok(befall[2003] > 0.5 * u2003 && befall[2003] < 2 * o2003);
  assert.ok(befall[2026] / B.teiljahr[2026] > 1 / 10 && befall[2026] / B.teiljahr[2026] < 10);
  for (let j = 2010; j <= 2017; j++) assert.ok(befall[j] < B.befall[2018], String(j));
  assert.ok(befall[2002] < 0.1);
});

const fichten = () => bestandAus([['fichte', 35, 28, 350]], { hoehenstufe: 'submontan' });
const info2019 = verlauf.find((v) => v.jahr === 2019);
const info2010 = verlauf.find((v) => v.jahr === 2010);

function kaeferAnteil({ info = info2019, kontext = {}, aktionen = {}, bestand = fichten(), zustand = {} } = {}) {
  const e = bestandJahr({ bestand, info: { ...info, grosssturm: null, grossschnee: null }, kontext, aktionen, zustand, zufall: zufallAus(1) });
  return e.ereignisse.kaefer.befallsanteil;
}

// Stand 3: Auch im Bestand gilt die Verzugsregel der Region (kaefer-sturmholz-brut-sofortanteil, ψ = 0,25): Ein
// Viertel des liegenden Holzes wirkt im Sturmjahr, der Rest im Folgejahr. Stand 2 prüfte den vollen Anstieg schon im
// Sturmjahr; der Befall im Folgejahr wird jetzt mit dem mitgeführten Bestandszustand geprüft.
test('Kopplung Sturm → Käfer: liegendes Fichtenholz erhöht den Befall (vor allem im Folgejahr), Aufarbeitung senkt ihn', () => {
  const b = fichten();
  const kontext = { kaeferDisposition: 1 };
  const ohne = bestandJahr({ bestand: b, info: { ...info2010, grosssturm: null, grossschnee: null }, kontext, zufall: zufallAus(1) });
  // Sturmholz im Bestand erzwingen: Großsturm, der den Bestand sicher trifft
  const info = { ...info2010, grosssturm: { name: 'Prüfsturm', schadholzMioFm: 3, flaechenanteil: 10, sturmholzFichteMioM3: 0 } };
  const mit = bestandJahr({ bestand: b, info, kontext, zufall: zufallAus(1) });
  const aufgearbeitet = bestandJahr({ bestand: b, info, kontext, aktionen: { sturmholzAufarbeitung: 1 }, zufall: zufallAus(1) });
  assert.ok(mit.ereignisse.liegendFichte > 0);
  assert.equal(aufgearbeitet.ereignisse.liegendFichte, 0);
  const a0 = ohne.ereignisse.kaefer.befallsanteil;
  const a1 = mit.ereignisse.kaefer.befallsanteil;
  assert.ok(a1 > a0, `Sturmjahr ${a1} gegen ${a0}`);
  assert.ok(aufgearbeitet.ereignisse.kaefer.befallsanteil < a1);
  // Folgejahr ohne neuen Sturm: der größere Teil des Holzes wird brutwirksam
  const folge = (z) => bestandJahr({ bestand: b, info: { ...info2010, grosssturm: null, grossschnee: null }, kontext, zustand: z, zufall: zufallAus(2) }).ereignisse.kaefer.befallsanteil;
  const f1 = folge(mit.zustand);
  const f0 = folge(ohne.zustand);
  assert.ok(f1 > f0 * 1.5, `Folgejahr ${f1} gegen ${f0}`);
  assert.ok(f1 - f0 > a1 - a0, `Anstieg im Folgejahr ${f1 - f0} gegen Sturmjahr ${a1 - a0}`);
  assert.ok(folge(aufgearbeitet.zustand) < f1);
});

// Stand 2: Nach Sturm steigt der Befall meist erst im Folgejahr (em-befall-nach-sturm-verzoegerung-th;
// Langzeitreihe 2007: 0,14, 2008: 0,37 Mio. Fm). Stand 1 prüfte den Anstieg noch im Sturmjahr.
test('Kopplung in der Region: Kyrill 2007 hebt den Befall im Folgejahr 2008 an', () => {
  assert.ok(befall[2008] > 2 * befall[2007], `${befall[2008]} gegen ${befall[2007]}`);
  assert.ok(befall[2008] > 2 * befall[2006]);
});

test('Einschlagsstatistik 2018–2025: Summe innerhalb Faktor 1,3, jedes Jahr innerhalb Faktor 2', () => {
  const ez = einschlagVerzug(B);
  let m = 0;
  let o = 0;
  for (let j = 2018; j <= 2025; j++) {
    const e = schadholzAusBefall(befall, j, ez);
    m += e;
    o += B.einschlag[j];
    assert.ok(e / B.einschlag[j] > 1 / 2 && e / B.einschlag[j] < 2, `${j}: ${e.toFixed(2)} gegen ${B.einschlag[j]}`);
  }
  assert.ok(m / o > 1 / 1.3 && m / o < 1.3, `Modell ${m.toFixed(2)} gegen ${o.toFixed(2)} Mio. m³`);
});

test('Höhenstufen: Kalamität beginnt unten und wandert nach oben (Gipfeljahr planar ≤ submontan ≤ montan)', () => {
  const gipfel = (k) => verlauf.filter((v) => v.jahr >= 2018).reduce((b, v) => (v.kaefer.stufen[k].befallMioM3 > b.v ? { j: v.jahr, v: v.kaefer.stufen[k].befallMioM3 } : b), { j: 0, v: -1 }).j;
  const [p, s, m] = ['planar_kollin', 'submontan', 'montan'].map(gipfel);
  assert.ok(p <= s && s <= m && p < m, `${p} ${s} ${m}`);
  // Summen der Stufen = Landeswert
  for (const v of verlauf) {
    const summe = Object.values(v.kaefer.stufen).reduce((x, st) => x + st.befallMioM3, 0);
    assert.ok(Math.abs(summe - v.kaefer.befallMioM3) < 1e-9);
  }
});

test('Saubere Waldwirtschaft (Sanierung) dämpft, Nachbarbefall verstärkt den Befall', () => {
  const zustand = { kaefer: { aVorjahr: 0.05 } };
  const mittel = kaeferAnteil({ zustand });
  const sauber = kaeferAnteil({ zustand, aktionen: { sanierung: 0.95 } });
  const nachlaessig = kaeferAnteil({ zustand, aktionen: { sanierung: 0 } });
  assert.ok(sauber < mittel && mittel < nachlaessig);
  assert.ok(kaeferAnteil({ kontext: { nachbarBefall: 0.2 } }) > kaeferAnteil({ kontext: { nachbarBefall: 0 } }));
});

test('Höhenlage: montan weniger Befall als planar-kollin; junge Fichten und andere Arten nicht befallen', () => {
  const planar = bestandAus([['fichte', 35, 28, 350]], { hoehenstufe: 'planar_kollin' });
  const montan = bestandAus([['fichte', 35, 28, 350]], { hoehenstufe: 'montan' });
  assert.ok(kaeferAnteil({ bestand: montan }) < kaeferAnteil({ bestand: planar }));
  const jung = bestandAus([['fichte', 12, 11, 2000], ['kiefer', 35, 28, 300]]);
  const e = bestandJahr({ bestand: jung, info: info2019, zufall: zufallAus(2) });
  assert.equal(e.abgaenge.filter((a) => a.ursache === 'borkenkaefer').length, 0);
});

// Stand 3: Klumpung. Jeder Bestand hat eine feste Disposition z; im Mittel über viele Bestände ergibt sich der
// Befallsanteil der Region (Erwartungswert = Landesreihe), einzelne Bestände fallen ganz, andere bleiben weitgehend stehen.
function ensemble(stufe, n = 400) {
  const rec = [];
  for (let s = 1; s <= n; s++) {
    const b = bestandAus([['fichte', 35, 28, 350]], { hoehenstufe: stufe });
    const z = zufallAus(7000 + s);
    let zustand = {};
    const r = { verlust: {}, lebend: {}, kaefer: 0 };
    for (const info of verlauf.filter((v) => v.jahr >= 2018 && v.jahr <= 2025)) {
      r.lebend[info.jahr] = b.baeume[0].n;
      const e = bestandJahr({ bestand: b, info, zustand, zufall: z });
      zustand = e.zustand;
      let k = 0;
      for (const a of e.abgaenge) { b.baeume[0].n -= a.n; if (a.ursache === 'borkenkaefer') k += a.n; }
      r.verlust[info.jahr] = k;
      r.kaefer += k / 350;
    }
    rec.push(r);
  }
  return rec;
}

test('Klumpung: Mittel über viele Bestände = Befallsanteil der Region je Stufe und Jahr (± 15 %, 2019–2025)', () => {
  for (const st of ['planar_kollin', 'submontan', 'montan']) {
    // Stand 8: stärkere Klumpung (κ 0,79 statt 1,42) streut mehr; 400 Bestände reichten nicht (2025 planar 0,75), bei
    // 6.400 Beständen liegt das Verhältnis zwischen 0,90 und 1,03 (Prüfbericht 14.4)
    const rec = ensemble(st, 1600);
    for (let j = 2019; j <= 2025; j++) {
      const m = rec.reduce((x, r) => x + r.verlust[j], 0) / rec.reduce((x, r) => x + r.lebend[j], 0);
      const reg = verlauf.find((v) => v.jahr === j).kaefer.stufen[st].a;
      assert.ok(Math.abs(m / reg - 1) < 0.15, `${st} ${j}: Bestände ${m.toFixed(4)} gegen Region ${reg.toFixed(4)}`);
    }
  }
});

test('Klumpung: Bestände unterscheiden sich – 2018–2025 fallen manche ganz, andere verlieren weniger als die Hälfte', () => {
  // Werte (Prüfbericht Stand 3, 7.4): planar 60 % ganz, 10 % unter der Hälfte; submontan 21 % ganz, 29 % unter der Hälfte
  for (const [st, ganzMin, wenigMin] of [['planar_kollin', 0.3, 0.05], ['submontan', 0.1, 0.1]]) {
    const rec = ensemble(st);
    const ganz = rec.filter((r) => r.kaefer >= 0.9).length / rec.length;
    const wenig = rec.filter((r) => r.kaefer < 0.5).length / rec.length;
    assert.ok(ganz > ganzMin && ganz < 0.9, `${st}: ganz gefallen ${ganz}`);
    assert.ok(wenig > wenigMin, `${st}: weniger als die Hälfte verloren ${wenig}`);
  }
  // dieselbe Disposition bleibt dem Bestand über die Jahre
  const b = bestandAus([['fichte', 35, 28, 350]], { hoehenstufe: 'submontan' });
  const e1 = bestandJahr({ bestand: b, info: info2019, zufall: zufallAus(5) });
  const e2 = bestandJahr({ bestand: b, info: verlauf.find((v) => v.jahr === 2020), zustand: e1.zustand, zufall: zufallAus(6) });
  assert.equal(e1.ereignisse.kaefer.disposition, e2.ereignisse.kaefer.disposition);
  // vorgegebene Disposition: z = 0 → nur endemischer Befall
  const e0 = bestandJahr({ bestand: b, info: info2019, kontext: { kaeferDisposition: 0 }, zufall: zufallAus(5) });
  assert.equal(e0.abgaenge.filter((a) => a.ursache === 'borkenkaefer').length, 0);
});

test('Ruhige Jahre 2012–2017: Einschlag im Modell zu klein – bekannte Abweichung', () => {
  const ez = einschlagVerzug(B);
  let m = 0;
  let o = 0;
  for (let j = 2012; j <= 2017; j++) { m += schadholzAusBefall(befall, j, ez); o += B.einschlag[j]; }
  // Soll Faktor 2 wie die Einzeljahre 2018–2025; dokumentiert 0,46 (Prüfbericht Stand 3, 7.3)
  bekannteAbweichung(m / o, [0.5, 2], [0.38, 0.5], 'Einschlag 2012–2017 Modell ÷ amtlich');
});
