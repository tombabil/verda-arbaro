// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Brandzahl aus dem Brandwetter: Schalter, Niveau, keine Doppelzählung, Gefährdungsregion Ostthüringen.

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
  witterungHistorisch, erzeugeWitterung, regionStart, regionJahr, bestandJahr, brandwetter, stufengrenzen, gefaehrdungsregion,
  tageswetter, meldeTageswetterAn, witterungMitBrandwetter, braendeAusStufen, brandRaten,
} from '../index.js';
import { brandBestand, brandzahlAusWitterung } from '../brand.js';
import { sortiert, restListe } from '../hilfen.js';
import { annahme, wert } from '../kennzahlen.js';
import { bestandAus, zufallAus, VOL } from './hilfen.js';

const pfad = (p) => fileURLToPath(new URL(p, import.meta.url));
const KB = JSON.parse(fs.readFileSync(pfad('../kalibrierung-brandwetter.json'), 'utf8'));
const mittel = (a) => a.reduce((x, y) => x + y, 0) / a.length;

test('Rückfall: ohne Zusatzmodul bleibt das Witterungsjahr unverändert', () => {
  meldeTageswetterAn(null);
  const w = witterungHistorisch(2018);
  assert.equal(witterungMitBrandwetter(w, () => zufallAus(1)), w);
  assert.equal(brandzahlAusWitterung(w, 'montan'), null);
});

const { TAGESWETTER_DWD } = await import('../zusatz/tageswetter-dwd/index.js').catch(() => ({}));
const mit = TAGESWETTER_DWD ? {} : { skip: 'Zusatzmodul tageswetter-dwd nicht vorhanden' };
const an = () => meldeTageswetterAn(TAGESWETTER_DWD);

test('Stufengrenzen: Bergland nach der erschlossenen Ostthüringer Region, sonst und ohne Angabe wie bisher', mit, () => {
  an();
  assert.deepEqual(stufengrenzen('bergland'), [7, 11.5, 19.3, 31.8]);
  assert.deepEqual(stufengrenzen(), stufengrenzen('kammlage'));
  assert.equal(gefaehrdungsregion('bergland'), 'ost');
  assert.throws(() => stufengrenzen('nirgends'), /Wetterregion/);
  let ost = 0; let alt = 0;
  for (let i = 0; i < 35; i++) {
    const t = tageswetter(1991 + i, 'bergland', zufallAus(i), { witterung: witterungHistorisch(1991 + i) });
    const [a, b] = [brandwetter(t, { region: 'bergland' }), brandwetter(t)];
    ost += a.filter((d) => d.stufe >= 4).length / 35;
    alt += b.filter((d) => d.stufe >= 4).length / 35;
    assert.deepEqual(a.map((d) => d.fwi), b.map((d) => d.fwi));
  }
  // DWD in Schleiz: 25,7 Tage ab Stufe 4 je Jahr (Prüfbericht 12.4); mit den Grenzen des übrigen Landes rund 7
  assert.ok(ost > 19 && ost < 31, `${ost}`);
  assert.ok(alt < 10, `${alt}`);
});

test('Brandzahl: Summe der Tagesraten; Niveau 2010–2025 wie Jahresmodell und Statistik', mit, () => {
  const tage = [{ tag: 10, stufe: 5 }, { tag: 100, stufe: 1 }, { tag: 101, stufe: 4 }];
  assert.ok(Math.abs(braendeAusStufen(tage, 'bergland', 1) - (wert('wbg-brandrate-stufe1-ost') + wert('wbg-brandrate-stufe4-ost')) / 1000) < 1e-12);
  const j = Object.values(KB.je_1000_ha);
  assert.equal(j.length, 16);
  const [b, h] = [mittel(j.map((x) => x.brandwetter)), mittel(j.map((x) => x.jahresmodell))];
  assert.ok(Math.abs(b / wert('rn-waldbrand-je-1000ha-2010-2025-th') - 1) < 0.005, `${b}`);
  assert.ok(Math.abs(b / h - 1) < 0.005, `${b} gegen ${h}`);
  // Anteil Ostthüringens 2015–2022: 124 von 216 Bränden; hier aus Raten und Fläche
  const [fo, fu] = [wert('wbg-waldflaeche-ost'), wert('wbg-waldflaeche-uebrig')];
  const z = Object.entries(KB.je_1000_ha).filter(([y]) => y >= 2015 && y <= 2022).map(([, x]) => x);
  const ost = mittel(z.map((x) => x.bergland)) * fo / (fo + fu) / mittel(z.map((x) => x.brandwetter));
  assert.ok(ost > 0.48 && ost < 0.66, `${ost}`);
});

test('Bekannte Schwäche: das Brandwetter unterschätzt das Extremjahr 2022 und hebt ruhige Jahre an', mit, () => {
  const stat = JSON.parse(fs.readFileSync(pfad('../../../wissen/zahlen/klima-schaeden.json'), 'utf8')).find((e) => e.id === 'waldbrand-anzahl-2022-th').wert;
  const reihe = JSON.parse(fs.readFileSync(pfad('../../../wissen/zahlen/risikoraten-nebenkosten.json'), 'utf8')).find((e) => e.id === 'rn-waldbrand-anzahl-mittel-2010-2025-th').wert;
  const verhaeltnis = KB.je_1000_ha[2022].brandwetter / wert('rn-waldbrand-je-1000ha-2010-2025-th');
  assert.ok(verhaeltnis < 0.85 * stat / reihe, `${verhaeltnis} gegen ${stat / reihe}`);
  const spanne = (k) => { const v = Object.values(KB.je_1000_ha).map((x) => x[k]); return Math.max(...v) / Math.min(...v); };
  assert.ok(spanne('brandwetter') < spanne('jahresmodell'));
});

test('kalibrierung-brandwetter.json ist reproduzierbar', mit, () => {
  const r = spawnSync(process.execPath, [pfad('../werkzeug/kalibriere.mjs'), '--brandwetter', '--pruefen'], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr + r.stdout);
});

test('Schalter: die Zahl ersetzt das Jahresmodell, Fläche je Brand und Zufallsverbrauch bleiben', mit, () => {
  an();
  const w0 = witterungHistorisch(2018);
  const w = witterungMitBrandwetter(w0, () => zufallAus(3));
  assert.deepEqual({ ...w, braendeJe1000Ha: undefined }, { ...w0, braendeJe1000Ha: undefined });
  assert.deepEqual(Object.keys(w.braendeJe1000Ha), ['planar_kollin', 'submontan', 'montan']);
  assert.ok(w.braendeJe1000Ha.submontan > w.braendeJe1000Ha.planar_kollin && w.braendeJe1000Ha.planar_kollin > w.braendeJe1000Ha.montan);
  assert.ok(w.braendeJe1000Ha.submontan > 1.5 * witterungMitBrandwetter(witterungHistorisch(2010), () => zufallAus(3)).braendeJe1000Ha.submontan);
  // Becken statt Hügelland wählbar, schon gerechnetes Tageswetter wiederverwendbar
  const t = { bergland: tageswetter(2018, 'bergland', zufallAus(3), { witterung: w0 }) };
  assert.equal(witterungMitBrandwetter(w0, () => zufallAus(3), { tage: t, regionen: { planar_kollin: 'becken' } }).braendeJe1000Ha.submontan, w.braendeJe1000Ha.submontan);

  const b = bestandAus([['kiefer', 30, 24, 400]], { flaeche: 1000 });
  const brand = (jeTausendHa, hti, start) => {
    let n = 0; const z = zufallAus(start); const baeume = sortiert(b.baeume);
    const e = brandBestand({ baeume, rest: restListe(baeume), flaeche: b.flaeche, hti, zufall: () => { n++; return z(); }, vol: VOL, jeTausendHa });
    return { ...e, n };
  };
  // gleiche Zahl → bitgleich; null → Jahresmodell
  const n0 = brandRaten(2).jeTausendHa;
  for (let s = 1; s <= 200; s++) assert.deepEqual(brand(n0, 2, s), brand(null, 2, s));
  // doppelte Zahl: rund doppelt so oft Feuer, brennt es in beiden Fällen, dann gleich groß
  let einfach = 0; let doppelt = 0;
  for (let s = 1; s <= 6000; s++) {
    const [x, y] = [brand(0.05, 2, s), brand(0.1, 2, s)];
    einfach += !!x.brand; doppelt += !!y.brand;
    if (x.brand) assert.equal(x.brand.flaeche, y.brand.flaeche);
  }
  assert.ok(doppelt / einfach > 1.7 && doppelt / einfach < 2.2, `${doppelt / einfach}`);
  assert.equal(annahme('brandzahl-raten').ost.length, 5);
});

test('Schalter im Jahresablauf: nur der Waldbrand ändert sich; fehlende Höhenstufe wird gemeldet', mit, () => {
  an();
  const b = bestandAus([['fichte', 35, 28, 300], ['buche', 30, 25, 100]], { flaeche: 5 });
  const lauf = (feld) => {
    const w = { ...erzeugeWitterung(2027, 'realistisch', zufallAus(4)), ...feld };
    const r = regionJahr(regionStart(2027), w, 'realistisch', zufallAus(5));
    return { r, e: bestandJahr({ bestand: b, info: r.info, zufall: zufallAus(6) }) };
  };
  const [ohne, viel] = [lauf({}), lauf({ braendeJe1000Ha: { submontan: 1e6 } })];
  assert.deepEqual(viel.r.region, ohne.r.region);
  assert.equal(ohne.e.ereignisse.brand, null);
  assert.ok(viel.e.ereignisse.brand.flaeche > 0);
  assert.deepEqual(viel.e.abgaenge.filter((a) => a.ursache === 'borkenkaefer'), ohne.e.abgaenge.filter((a) => a.ursache === 'borkenkaefer'));
  assert.throws(() => lauf({ braendeJe1000Ha: { montan: 1 } }), /submontan/);
});
