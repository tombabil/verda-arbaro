// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Tageswetter, Schnee, Brandwetter, Wasserbilanz und die Kopplung an Witterungsjahr und Käfermodell.

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import {
  tageswetter, tageswetterVerfuegbar, wetterregionen, meldeTageswetterAn, meldeGenerationenAn, witterungMitTageswetter,
  witterungHistorischTageswetter, witterungHistorisch, erzeugeWitterung, generationen, regionStart, regionJahr, regionAusGeschichte,
  ereignisseJahr, ereignisseAusTageswerten, brandwetter, mitGefahrenstufe, brandtag, gefahrenstufe, schneedecke, wasserbilanz,
  referenzverdunstung, mitBodenfeuchte, temperaturOffset, BEZUG,
} from '../index.js';
import { kaeferParameter } from '../kaefer.js';
import { ffmc, dmc, dc, feuerindex } from '../brandwetter.js';
import { FORMELN, KALIBRIERUNG } from '../kennzahlen.js';
import { bestandAus, zufallAus } from './hilfen.js';

const nahe = (a, b, eps, text = '') => assert.ok(Math.abs(a - b) <= eps, `${text} ${a} gegen ${b} (±${eps})`);
const mittel = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const lies = (p) => JSON.parse(fs.readFileSync(fileURLToPath(new URL(p, import.meta.url)), 'utf8'));

test('Rückfall: ohne Zusatzmodul bleibt das Witterungsjahr unverändert, tageswetter() meldet den fehlenden Satz', () => {
  meldeTageswetterAn(null);
  meldeGenerationenAn(null);
  assert.equal(tageswetterVerfuegbar(), false);
  assert.deepEqual(wetterregionen(), {});
  const w = witterungHistorisch(2018);
  assert.equal(witterungMitTageswetter(w, () => zufallAus(1)), w);
  assert.deepEqual(witterungHistorischTageswetter(2018), w);
  assert.throws(() => tageswetter(2027, 'becken', zufallAus(1)), /Parametersatz/);
});

const { TAGESWETTER_DWD } = await import('../zusatz/tageswetter-dwd/index.js').catch(() => ({}));
const mit = TAGESWETTER_DWD ? {} : { skip: 'Zusatzmodul tageswetter-dwd nicht vorhanden' };
const GEN = TAGESWETTER_DWD ? lies('../zusatz/tageswetter-dwd/generationen.json').generationen : null;
const an = () => { meldeTageswetterAn(TAGESWETTER_DWD); meldeGenerationenAn(GEN); };
const REGIONEN = ['becken', 'huegelland', 'bergland', 'kammlage'];

test('Tageswetter: 365/366 Tage, wiederholbar, plausible Grenzen', mit, () => {
  an();
  for (const r of REGIONEN) {
    const a = tageswetter(2027, r, zufallAus(5));
    assert.equal(a.length, 365);
    assert.equal(tageswetter(2028, r, zufallAus(5)).length, 366);
    assert.deepEqual(a, tageswetter(2027, r, zufallAus(5)));
    for (const d of a) {
      assert.ok(d.tmin <= d.tmittel && d.tmittel <= d.tmax, `Tag ${d.tag}`);
      assert.ok(d.niederschlag >= 0 && d.sonne >= 0 && d.sonne < 17 && d.feuchte > 0 && d.feuchte <= 100 && d.boe >= d.wind && d.schnee >= 0);
      assert.ok(Object.values(d).every(Number.isFinite));
    }
    assert.equal(a[58].monat, 2); assert.equal(a[59].monat, 3); assert.equal(a[364].monatstag, 31);
  }
});

test('Tageswetter: gleicher Zufallsverbrauch in jeder Region, gleichzeitiges Wetter', mit, () => {
  const zaehler = (r, o) => { let n = 0; const z = zufallAus(9); tageswetter(2027, r, () => { n++; return z(); }, o); return n; };
  const n = zaehler('becken');
  const zustand = tageswetter(2026, 'becken', zufallAus(8)).zustand;
  assert.equal(zaehler('kammlage'), n);
  assert.equal(zaehler('becken', { zustand }), n);
  assert.equal(zaehler('becken', { witterung: witterungHistorisch(2018) }), n);
  const [a, b] = ['huegelland', 'kammlage'].map((r) => tageswetter(2027, r, zufallAus(3)).filter((d) => d.monat === 7).map((d) => d.tmittel));
  const [ma, mb] = [mittel(a), mittel(b)];
  const r = mittel(a.map((x, i) => (x - ma) * (b[i] - mb))) / Math.sqrt(mittel(a.map((x) => (x - ma) ** 2)) * mittel(b.map((x) => (x - mb) ** 2)));
  assert.ok(r > 0.8, `${r}`);
});

test('Tageswetter: Statistik wie die Stationsauswertung 1991–2020 (wissen/zahlen/tageswetter-dwd-stationen.json)', mit, () => {
  const kz = new Map(lies('../../../wissen/zahlen/tageswetter-dwd-stationen.json').map((z) => [z.id, z.wert]));
  // Toleranz: relativ oder absolut, je nachdem, was größer ist
  const pruefe = (ist, soll, rel, abs, text) => nahe(ist, soll, Math.max(abs, rel * soll), text);
  for (const [r, s] of [['becken', 'artern'], ['huegelland', 'erfurt'], ['kammlage', 'neuhaus']]) {
    const j = Array.from({ length: 80 }, (_, i) => tageswetter(2001 + i, r, zufallAus(100 + i)));
    const je = (f) => mittel(j.map((t) => t.filter(f).length));
    const k = (g) => { const v = kz.get(`tw-${s}-1991-2020-${g}`); assert.ok(v != null, g); return v; };
    pruefe(mittel(j.flat().map((d) => d.tmittel)), k('tmk'), 0, 0.3, `${s} Temperatur`);
    pruefe(mittel(j.map((t) => t.reduce((x, d) => x + d.niederschlag, 0))), k('rr-summe'), 0.06, 0, `${s} Niederschlag`);
    pruefe(je((d) => d.tmin < 0), k('frosttage'), 0.12, 0, `${s} Frosttage`);
    pruefe(je((d) => d.tmax < 0), k('eistage'), 0.2, 0, `${s} Eistage`);
    pruefe(je((d) => d.tmax >= 25), k('sommertage'), 0.15, 2, `${s} Sommertage`);
    pruefe(je((d) => d.tmax >= 30), k('heisse-tage'), 0.25, 0.6, `${s} heiße Tage`);
    pruefe(je((d) => d.boe >= 17.2), k('boe8'), 0.15, 0, `${s} Böentage`);
    pruefe(je((d) => d.schnee >= 1), k('schnee1'), 0.25, 0, `${s} Schneedeckentage`);
    pruefe(mittel(j.flat().map((d) => d.sonne)), k('sonne'), 0.05, 0, `${s} Sonnenschein`);
    pruefe(mittel(j.map((t) => { let m = 0; let l = 0; for (const d of t) { if (d.monat < 4 || d.monat > 9) continue; l = d.niederschlag < 1 ? l + 1 : 0; m = Math.max(m, l); } return m; })), k('laengste-trockenperiode'), 0.2, 0, `${s} Trockenperiode`);
  }
});

test('Tageswetter trifft das gezogene Witterungsjahr: kein zweites Dürrejahr', mit, () => {
  for (const jahr of [2002, 2010, 2018, 2021]) {
    const w = witterungHistorisch(jahr);
    for (const r of REGIONEN) {
      const s = tageswetter(jahr, r, zufallAus(jahr), { witterung: w }).filter((d) => d.monat >= 6 && d.monat <= 8);
      const R = TAGESWETTER_DWD.regionen[r].sommer;
      nahe(mittel(s.map((d) => d.tmittel)) - R.temperatur, w.temperaturSommer - BEZUG.temperaturSommer, 1e-6);
      // Obergrenze des Nassschnees kann im Sommer nichts kappen; der Niederschlag stimmt daher genau
      nahe(s.reduce((x, d) => x + d.niederschlag, 0) / R.niederschlag, w.niederschlagSommer / BEZUG.niederschlagSommer, 1e-6);
    }
  }
  const heiss = (j) => mittel(Array.from({ length: 10 }, (_, i) => tageswetter(j, 'becken', zufallAus(i), { witterung: witterungHistorisch(j) }).filter((d) => d.tmax >= 30).length));
  assert.ok(heiss(2018) > heiss(2010) + 5);
});

test('Tageswetter: Klimapfad verschiebt das Jahr, Tiefstwerte im Winter schwächer', mit, () => {
  const w = erzeugeWitterung(2085, 'realistisch', zufallAus(2), { klimapfad: 'stark' });
  const ohne = { ...w, klimaDelta: undefined, temperaturSommer: w.temperaturSommer - w.klimaDelta.temperatur, niederschlagSommer: w.niederschlagSommer / (1 + w.klimaDelta.niederschlagSommer / 100) };
  const a = tageswetter(2085, 'bergland', zufallAus(4), { witterung: ohne });
  const b = tageswetter(2085, 'bergland', zufallAus(4), { witterung: w });
  nahe(b[10].tmax - a[10].tmax, w.klimaDelta.temperatur, 1e-9);
  nahe(b[10].tmin - a[10].tmin, 0.675 * w.klimaDelta.temperatur, 1e-9);
  nahe(b[200].tmittel - a[200].tmittel, w.klimaDelta.temperatur, 1e-6);
});

test('Tageswetter würfelt keine Stürme oder Schneebrüche; gemeldete Ereignisse erscheinen im Wetter', mit, () => {
  for (let i = 0; i < 40; i++) {
    const e = ereignisseAusTageswerten(tageswetter(2027, 'kammlage', zufallAus(i)));
    assert.notEqual(e.sturm.klasse, 'flaechenschaden');
    assert.notEqual(e.nassschnee.klasse, 'schwer');
  }
  const g = tageswetter(2027, 'kammlage', zufallAus(1), { ereignisse: { grosssturm: { name: 'x' }, grossschnee: { name: 'y' } } });
  const e = ereignisseAusTageswerten(g);
  assert.equal(e.sturm.klasse, 'flaechenschaden');
  assert.equal(e.nassschnee.klasse, 'schwer');
  assert.ok(g.every((d) => d.tmin <= d.tmittel && d.tmittel <= d.tmax));
  const t = tageswetter(2027, 'kammlage', zufallAus(1), { ereignisse: { mittelsturm: { tag: 20 } } });
  assert.ok(t[19].boe > 29);
});

test('Schneedecke: baut auf, setzt sich, taut; höhere Lage hat mehr; Zustand läuft weiter', () => {
  const tage = [...Array(5).fill({ tmittel: -4, niederschlag: 10 }), ...Array(10).fill({ tmittel: -2, niederschlag: 0 }), ...Array(20).fill({ tmittel: 4, niederschlag: 0 })];
  const s = schneedecke(tage);
  assert.ok(s[4] > 25 && s[4] <= 50, `${s[4]}`);
  assert.ok(s[14] < s[4] && s[14] > 0);
  assert.equal(s.at(-1), 0);
  const mild = Array(10).fill({ tmittel: 2, niederschlag: 10 });
  assert.equal(schneedecke(mild, 300, { bezugshoehe_m: 300 }).at(-1), 0);
  assert.ok(schneedecke(mild, 1000, { bezugshoehe_m: 300 }).at(-1) > 10);
  const a = schneedecke(tage.slice(0, 8));
  assert.deepEqual([...a, ...schneedecke(tage.slice(8), null, { zustand: a.zustand })], [...s]);
});

test('Feuerwetterindex: Rechenbeispiel der Originalveröffentlichung (Van Wagner und Pickett 1985, S. 16–17)', () => {
  // Das gedruckte Programm rundet zwei Beiwerte des DMC (280 und 0,023 statt e^5,6348 und 1/43,43): dort ±0,1
  // T °C, H %, W km/h, Regen mm → FFMC, DMC, DC, ISI, BUI, FWI (13.–23. April)
  const beispiel = [
    [17, 42, 25, 0, 87.7, 8.5, 19.0, 10.9, 8.5, 10.1], [20, 21, 25, 2.4, 86.2, 10.4, 23.6, 8.8, 10.4, 9.3],
    [8.5, 40, 17, 0, 87.0, 11.8, 26.1, 6.5, 11.7, 7.6], [6.5, 25, 6, 0, 88.8, 13.2, 28.2, 4.9, 13.1, 6.2],
    [13, 34, 24, 0, 89.1, 15.4, 31.5, 12.6, 15.3, 14.8], [6, 40, 22, 0.4, 88.7, 16.5, 33.5, 10.7, 16.4, 13.5],
    [5.5, 52, 6, 0, 87.4, 17.2, 35.4, 4.0, 17.1, 5.9], [8.5, 46, 16, 0, 87.4, 18.5, 37.9, 6.6, 18.4, 9.7],
    [9.5, 54, 20, 0, 86.8, 19.7, 40.6, 7.4, 19.6, 11.0], [7, 93, 14, 9, 29.9, 10.1, 29.5, 0.0, 10.9, 0.0],
    [6.5, 71, 17, 1, 49.4, 10.7, 31.6, 0.4, 11.6, 0.2],
  ];
  let [F, P, D] = [85, 6, 15];
  for (const [T, H, W, r, ...soll] of beispiel) {
    F = ffmc(T, H, W, r, F); P = dmc(T, H, r, 4, P); D = dc(T, r, 4, D);
    const x = feuerindex(F, P, D, W);
    [F, P, D, x.isi, x.bui, x.fwi].forEach((v, i) => nahe(v, soll[i], i === 1 ? 0.11 : 0.0601, `${T} °C, Größe ${i}`));
  }
});

test('Brandwetter: Stufen 1–5, Saison, Schnee; hohe Gefahr folgt dem Dürresommer', mit, () => {
  const n = (j) => mittel(Array.from({ length: 8 }, (_, i) => brandwetter(tageswetter(j, 'huegelland', zufallAus(i), { witterung: witterungHistorisch(j) })).filter((d) => d.stufe >= 4).length));
  assert.ok(n(2018) > 3 * n(2010), `${n(2018)} ${n(2010)}`);
  const t = tageswetter(2027, 'becken', zufallAus(1));
  const b = brandwetter(t);
  assert.equal(b.length, 365);
  assert.ok(b.every((d) => d.stufe >= 1 && d.stufe <= 5 && d.fwi >= 0));
  assert.ok(b.filter((d) => d.tag < 60 || d.tag > 304).every((d) => d.fwi === 0 && d.stufe === 1));
  assert.equal(brandwetter(t.map((d) => ({ ...d, schnee: 5 }))).some((d) => d.fwi > 0), false);
  assert.deepEqual([0, 7, 14, 30, 60].map((f) => gefahrenstufe(f)), [1, 2, 3, 4, 5]);
  assert.equal(ereignisseAusTageswerten(mitGefahrenstufe(t, b)).waldbrand.tageFeuerverbot, b.filter((d) => d.stufe >= 4).length);
  const tag = brandtag(b, 0.5);
  assert.ok(tag >= 60 && tag <= 304 && b[tag - 1].fwi > 0);
  assert.equal(brandtag(b.map((d) => ({ ...d, fwi: 0 })), 0.5), null);
});

test('Wasserbilanz: FAO-56 Beispiel 18 (Brüssel, 6. Juli) ergibt 3,9 mm; Bilanz und Anschluss Bodenfeuchte', mit, () => {
  const es = 1.997; // kPa, aus dem Beispiel; Dampfdruck 1,409 kPa, Wind 10 km/h in 10 m
  nahe(referenzverdunstung({ tag: 187, tmittel: 16.9, tmax: 21.5, tmin: 12.3, feuchte: 100 * 1.409 / es, wind: 10 / 3.6, sonne: 9.25 }, 100, 50.8), 3.9, 0.05);
  const t = tageswetter(2027, 'huegelland', zufallAus(1));
  const w = wasserbilanz(t, 317);
  const et0 = w.reduce((s, d) => s + d.et0, 0);
  assert.ok(et0 > 550 && et0 < 850, `${et0}`);
  nahe(w.at(-1).summe, t.reduce((s, d) => s + d.niederschlag, 0) - et0, 1e-6);
  assert.ok(w.every((d) => d.defizit >= 0));
  assert.equal(ereignisseAusTageswerten(mitBodenfeuchte(t, (tag) => (tag > 180 && tag <= 200 ? 25 : 80))).duerre.tageUnterStress, 20);
});

test('Käfer mit Tageswetter: Generationen je Höhenstufe, eigener Käfersatz, nur Zahlen im Zustand', mit, () => {
  an();
  const w = witterungMitTageswetter(witterungHistorisch(2018), () => zufallAus(7));
  assert.deepEqual(Object.keys(w.generationenJeStufe), ['planar_kollin', 'submontan', 'montan']);
  assert.equal(JSON.stringify(w).includes('tmax'), false);
  const g = w.generationenJeStufe;
  assert.equal(generationen(w, temperaturOffset('montan'), 'montan'), g.montan);
  assert.equal(generationen(w), g.planar_kollin);
  const zw = generationen(w, (temperaturOffset('submontan') + temperaturOffset('montan')) / 2, 'montan');
  nahe(zw, (g.submontan + g.montan) / 2, 1e-9);
  assert.ok(g.planar_kollin > g.montan && g.montan >= 1);
  // Parametersatz: nur mit Generationen aus Tageswetter der neue, sonst genau der bisherige
  assert.equal(kaeferParameter().H0, KALIBRIERUNG.kaefer.H0);
  assert.equal(kaeferParameter(null, witterungHistorisch(2018)).H0, KALIBRIERUNG.kaefer.H0);
  assert.notEqual(kaeferParameter(null, w).H0, KALIBRIERUNG.kaefer.H0);
  // ein mit dem bisherigen Weg begonnener Regionszustand läuft weiter
  const alt = regionAusGeschichte(2026).region;
  const r = regionJahr(alt, { ...w, jahr: 2027 }, 'realistisch', zufallAus(3));
  assert.ok(Number.isFinite(r.info.kaefer.befallMioM3) && r.info.kaefer.befallMioM3 >= 0);
  const b = bestandAus([['fichte', 35, 28, 300]]);
  assert.ok(Array.isArray(ereignisseJahr({ bestand: b, region: regionStart(2018), witterung: w, grad: 'realistisch', zufall: zufallAus(1) }).abgaenge));
  // Geschichte mit gemessenen Generationen: Befall 2018–2024 in der Größenordnung der bisherigen Rechnung
  const summe = (o) => regionAusGeschichte(2026, o).verlauf.filter((v) => v.jahr >= 2018 && v.jahr <= 2024).reduce((s, v) => s + v.kaefer.befallMioM3, 0);
  const v = summe({ witterung: witterungHistorischTageswetter }) / summe({});
  assert.ok(v > 0.7 && v < 1.4, `${v}`);
});

test('Festwerte der Gleichungen nennen Steckbrief und Gleichung', () => {
  for (const [id, f] of Object.entries(FORMELN)) {
    assert.ok(f.gleichung && f.bedeutung && f.wert, id);
    assert.ok(fs.existsSync(fileURLToPath(new URL(`../../../quellen/${f.quelle}.md`, import.meta.url))), `${id}: ${f.quelle}`);
  }
});
