// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Prüfungen des Teilmoduls Niederwild und Raubwild.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as N from '../niederwild.js';
import * as W from '../index.js';
import { eintrag } from '../parameter.js';

const P = N.NIEDERWILD_PARAMETER;
const nah = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol, `${a} ≠ ${b}`);
const feld = (o = {}) => N.erzeugeNiederwildRevier({ flaeche_ha: 400, lebensraum: { waldProzent: 50, bluehBracheProzent: 0, ...o } });

test('Niederwild: Zahlen kommen über Kennungen, Status bleibt sichtbar', () => {
  nah(P.fuchs.zuwachs.wert, eintrag('wa-fuchs-lambda-max-frankreich').wert - 1);
  assert.equal(P.fuchs.zuwachs.status, 'belegt');
  assert.equal(P.fuchs.kapazitaet.status, 'spielannahme');
  assert.equal(P.fuchs.start.status, 'schaetzung'); // 1,8 Altfüchse: eigene Rechnung, Mindestwert
  nah(P.fuchs.start.wert, 1.8);
  nah(P.waschbaer.zuwachs.wert, 0.2);
  nah(P.dachs.start.wert, eintrag('wa-dachs-gehecke-th-2019').wert * 2);
  const g = N.niederwildGrundlagen();
  assert.ok(g.belegt.length >= 10 && g.spielannahme.length >= 15 && g.schaetzung.length >= 2);
  for (const x of [...g.belegt, ...g.schaetzung, ...g.spielannahme, ...g.sonstige]) {
    assert.ok(x.kennung && x.status && 'wert' in x, JSON.stringify(x));
  }
  // jede Rückgabe einer Art nennt ihre Grundlagen mit Status
  const e = N.niederwildJahr(feld());
  for (const art of N.NIEDERWILD_ARTEN) {
    for (const x of e.arten[art].grundlage) assert.ok(x.kennung && x.status, `${art}: ${x.kennung}`);
  }
});

test('Feldhase: Nettozuwachs der Thüringer Reihe 2020–2024 (Mittel +0,15, Spanne −0,24 bis +0,37)', () => {
  nah(P.feldhase.z0.wert, 0.151, 0.002);
  nah(P.feldhase.z0.spanne[0], -0.238, 0.002);
  nah(P.feldhase.z0.spanne[1], 0.374, 0.002);
  // ohne Strecke, ohne Lebensraumzuschlag rund 0,98 je Jahr (Spielannahme Winterüberleben 0,85)
  nah((1 + P.feldhase.z0.wert) * P.feldhase.winterueberleben.wert, 0.98, 0.005);
  const z = (lr) => N.niederwildFeldhaseZuwachs(lr);
  assert.ok(z({ bluehBracheProzent: 3 }) > z({}));
  assert.ok(z({ waldProzent: 60 }) < z({}));
});

test('Feldhase: Strecke senkt den Bestand, Obergrenze bremst, Zufall wählt ein Jahr der Reihe', () => {
  const a = feld();
  const b = feld();
  N.niederwildJahr(a);
  N.niederwildJahr(b, { entnahme: { feldhase: 5 } });
  assert.ok(N.niederwildDichten(b).feldhase < N.niederwildDichten(a).feldhase);
  const viel = feld({ bluehBracheProzent: 10, waldProzent: 0 });
  for (let i = 0; i < 30; i++) N.niederwildJahr(viel);
  assert.ok(N.niederwildDichten(viel).feldhase <= P.feldhase.obergrenze.wert + 1e-9);
  const zuf = N.niederwildJahr(feld(), {}, () => 0.99);
  assert.equal(zuf.arten.feldhase.z0Jahr, 2024);
  nah(zuf.arten.feldhase.z0, P.feldhase.reihe[4].z);
  assert.throws(() => N.niederwildJahr(feld(), {}, () => 1));
  // reines Waldrevier: kein Feldhase, kein Rebhuhn
  const wald = N.erzeugeNiederwildRevier({ flaeche_ha: 200 });
  const ew = N.niederwildJahr(wald);
  assert.equal(ew.arten.feldhase, null);
  assert.equal(ew.arten.rebhuhn, null);
});

test('Fuchs: wächst ohne Jagd gegen K, bleibt darunter', () => {
  const r = feld();
  for (let i = 0; i < 40; i++) N.niederwildJahr(r);
  const n = N.niederwildDichten(r).fuchs;
  assert.ok(n > P.fuchs.start.wert && n <= P.fuchs.kapazitaet.wert + 1e-9);
});

test('Fuchs: Kompensation – Frühjahrsentnahme wirkt nicht, Einzelrevier kaum, Untergrenze 0,28 K', () => {
  const ohne = N.niederwildJahr(feld()).arten.fuchs.dichteNachher;
  const fruehjahr = N.niederwildJahr(feld(), { entnahme: { fuchs: { abschuss: 8, februarBisJuni: 8 } } }).arten.fuchs;
  nah(fruehjahr.dichteNachher, ohne);
  nah(fruehjahr.kompensiertJe100ha, 2);
  // 100 ha allein: Kopplung 0,2; koordiniert über 500 ha: 1
  nah(N.niederwildFuchsKopplung(100), 0.2);
  nah(N.niederwildFuchsKopplung(800), 1);
  const einzel = N.erzeugeNiederwildRevier({ flaeche_ha: 100 });
  const koord = N.erzeugeNiederwildRevier({ flaeche_ha: 100, koordiniert_ha: 600 });
  const ee = N.niederwildJahr(einzel, { entnahme: { fuchs: 1 } }).arten.fuchs;
  const ek = N.niederwildJahr(koord, { entnahme: { fuchs: 1 } }).arten.fuchs;
  assert.ok(ek.dichteNachher < ee.dichteNachher);
  nah(ee.wirksameEntnahmeJe100ha, 0.2);
  // Dauerhaft hohe, koordinierte Entnahme: nie unter die Untergrenze
  const hart = N.erzeugeNiederwildRevier({ flaeche_ha: 1000, koordiniert_ha: 1000 });
  let e;
  for (let i = 0; i < 10; i++) e = N.niederwildJahr(hart, { entnahme: { fuchs: 50 } });
  nah(N.niederwildDichten(hart).fuchs, P.fuchs.untergrenze.wert * P.fuchs.kapazitaet.wert, 1e-9);
  assert.equal(e.arten.fuchs.untergrenzeErreicht, true);
  assert.ok(e.arten.fuchs.kompensiertJe100ha > 0);
});

test('Dachs und Waschbär: Bestandsgleichungen, Insel und Gewässer', () => {
  const r = feld();
  const e = N.niederwildJahr(r, { entnahme: { dachs: 1 } }).arten.dachs;
  nah(e.dichteNachher, e.dichteVorher + e.zuwachs - 0.25);
  nah(N.niederwildWaschbaerKapazitaet(0), 0.5 * N.niederwildWaschbaerKapazitaet(1));
  nah(N.niederwildWaschbaerKapazitaet(1), 4.75);
  // unter der Kapazität 20 % Zuwachs (Müritz)
  const w = N.erzeugeNiederwildRevier({ flaeche_ha: 400, dichte: { waschbaer: 0.01 } });
  const ew = N.niederwildJahr(w).arten.waschbaer;
  nah(ew.dichteNachher / ew.dichteVorher, 1.2, 0.001);
  // Insel: volle Wirkung; Fläche: Anteil Fläche / größtes Streifgebiet nicht etablierter Rüden
  const flaechig = N.niederwildJahr(N.erzeugeNiederwildRevier({ flaeche_ha: 100 }), { entnahme: { waschbaer: 2 } }).arten.waschbaer;
  const insel = N.niederwildJahr(N.erzeugeNiederwildRevier({ flaeche_ha: 100, lebensraum: { insel: true } }), { entnahme: { waschbaer: 2 } }).arten.waschbaer;
  assert.ok(insel.dichteNachher < flaechig.dichteNachher);
  nah(flaechig.kopplung, 100 / eintrag('wa-waschbaer-streifgebiet-floater-max').wert);
  const fang = N.niederwildJahr(feld(), { entnahme: { waschbaer: { abschuss: 3, fang: 2 } } }).arten.waschbaer.strecke;
  nah(fang.fangAnteil, 0.4);
});

test('Dachs: gemessener Zuwachs, Startbestand hält die Thüringer Jagdstrecke, stärkere Jagd nicht', () => {
  const [lo, hi] = eintrag('nr3-dachs-zuwachs-hakel').spanne;
  nah(P.dachs.zuwachs.wert, (lo + hi) / 200);
  const strecke = P.dachs.jagdstreckeThueringen.wert;
  nah(strecke, 0.1318, 0.0001); // 2.625 Stück × 0,72 auf 1.434.169 ha
  const lauf = (dachs, jahre) => {
    const r = feld();
    let e;
    for (let i = 0; i < jahre; i++) e = N.niederwildJahr(r, { entnahme: { dachs } }).arten.dachs;
    return e;
  };
  const e = lauf(4 * strecke, 30);
  nah(e.dichteNachher, P.dachs.start.wert, 1e-6);
  nah(e.geburten - e.sonstigeVerluste, e.zuwachs);
  assert.ok(e.nachhaltigHoechstensJe100ha > strecke);
  // Geburten beim Startbestand in der Thüringer Schätzung (0,25–0,34 je 100 ha)
  const [a, b] = eintrag('nr3-dachs-zuwachs-je-100ha-th-schaetzung').spanne;
  assert.ok(e.geburten >= a && e.geburten <= b);
  // ohne Jagd gegen den Bestand ohne Jagd, am oberen Rand der Dichten auf dem Kontinent (1,52 je 100 ha)
  nah(lauf(0, 100).dichteNachher, P.dachs.kapazitaet.wert, 1e-3);
  nah(P.dachs.kapazitaet.wert, 1.52, 0.01);
  // Grenze des Modells: Die Reserve ist klein, 0,16 je 100 ha und Jahr senken den Bestand
  assert.ok(lauf(4 * 0.16, 10).dichteNachher < 0.75 * P.dachs.start.wert);
});

test('Rebhuhn: λ nach Blüh- und Bracheanteil, Obergrenze, Strecke in Paaren', () => {
  nah(N.niederwildRebhuhnLambda(0), 1);
  nah(N.niederwildRebhuhnLambda(4), 1.2);
  nah(N.niederwildRebhuhnLambda(2), 1.1);
  nah(N.niederwildRebhuhnLambda(7), 2.1);
  nah(N.niederwildRebhuhnLambda(12), 2.1);
  assert.ok(N.niederwildRebhuhnLambda(7) ** 3 > 9); // „bis zum Zehnfachen in drei Jahren“
  const r = feld({ bluehBracheProzent: 7 });
  for (let i = 0; i < 20; i++) N.niederwildJahr(r);
  nah(N.niederwildDichten(r).rebhuhn, P.rebhuhn.obergrenze.wert * 0.07, 1e-9);
  const s = feld();
  const vor = N.niederwildDichten(s).rebhuhn;
  N.niederwildJahr(s, { entnahme: { rebhuhn: 0.4 } }); // 0,4 Vögel auf 200 ha Offenland = 0,1 Paare/100 ha
  nah(N.niederwildDichten(s).rebhuhn, vor - 0.1);
});

test('Streitig: Fuchswirkung auf Bodenbrüter ist wählbar, Standard vorsichtig', () => {
  assert.equal(P.bodenbrueter.fuchswirkung.wert, 0.25);
  assert.deepEqual([...P.bodenbrueter.fuchswirkung.spanne], [0, 1]);
  // Nestverlust: bei a = 1 die Formel des Eintrags p0 · (0,43 · N/K + 0,57)
  const K = P.fuchs.kapazitaet.wert;
  const p0 = P.bodenbrueter.p0.bergwald.wert;
  const voll = N.niederwildNestverlust({ fuchsdichte: 1, lebensraum: 'bergwald', fuchswirkung: 1 });
  nah(voll.anteil, p0 * (0.432 * (1 / K) + 0.568));
  assert.equal(voll.status, 'umstritten');
  const null0 = N.niederwildNestverlust({ fuchsdichte: 1, lebensraum: 'bergwald', fuchswirkung: 0 });
  nah(null0.anteil, p0);
  const zaun = N.niederwildNestverlust({ zaun: true });
  nah(zaun.anteil, 1 - eintrag('wa-zaun-kiebitz-schlupf-innen').wert);
  // Rebhuhnzuschlag nur, wenn der Fuchs wirklich unter 0,6 K sinkt, höchstens drei Jahre, skaliert mit a
  const mk = (a) => N.erzeugeNiederwildRevier({
    flaeche_ha: 1000, koordiniert_ha: 1000, fuchswirkung: a,
    lebensraum: { waldProzent: 50, bluehBracheProzent: 4 }, dichte: { fuchs: 1 },
  });
  const jahre = (a) => {
    const r = mk(a);
    return Array.from({ length: 5 }, () => N.niederwildJahr(r, { entnahme: { fuchs: 30 } }).arten.rebhuhn.praedatorenzuschlag);
  };
  const std = jahre(0.25);
  nah(std[0].faktor, 1 + 0.25 * 0.4);
  assert.deepEqual(std.map((z) => z.greift), [true, true, true, false, false]);
  nah(jahre(1)[0].faktor, 1.4);
  nah(jahre(0)[0].faktor, 1);
  // Strecke ohne Dichtesenkung (Einzelrevier) bringt keinen Zuschlag
  const einzel = N.erzeugeNiederwildRevier({ flaeche_ha: 100, fuchswirkung: 1, lebensraum: { waldProzent: 50, bluehBracheProzent: 4 } });
  assert.equal(N.niederwildJahr(einzel, { entnahme: { fuchs: 2 } }).arten.rebhuhn.praedatorenzuschlag.greift, false);
  // Feldhase: keine belegte Prädatorenwirkung
  assert.equal(N.niederwildJahr(feld()).wirkung.feldhase.status, 'offen');
});

test('Getrennt vom Schalenwild: Niederwild ändert population.js-Ergebnisse nicht', () => {
  const a = W.erzeugeRevier({ flaeche_ha: 300 });
  const b = W.erzeugeRevier({ flaeche_ha: 300 });
  const nw = N.erzeugeNiederwildRevier({ flaeche_ha: 300 });
  for (let i = 0; i < 5; i++) {
    const ea = W.wildJahr(a, { abschuss: { reh: 10 } });
    N.niederwildJahr(nw, { entnahme: { fuchs: 5, waschbaer: 3 } });
    const eb = W.wildJahr(b, { abschuss: { reh: 10 } });
    assert.deepEqual(ea, eb);
  }
  assert.equal(nw.jahr, 5);
  assert.equal(a.jahr, 5);
});

test('Deterministisch ohne Zufall, reproduzierbar mit Zufall', () => {
  const lauf = (z) => {
    const r = feld({ bluehBracheProzent: 2 });
    let x = 0.3;
    const f = z ? () => { x = (x * 9301 + 49297) % 233280 / 233280; return x; } : null;
    for (let i = 0; i < 8; i++) N.niederwildJahr(r, { entnahme: { fuchs: 3, feldhase: 2 } }, f);
    return N.niederwildDichten(r);
  };
  assert.deepEqual(lauf(false), lauf(false));
  assert.deepEqual(lauf(true), lauf(true));
});

test('Besucher: wildbezogene Datentabelle aus besucher.json, eingefroren, ohne Wirkung', () => {
  const t = N.BESUCHER_WILD_STOERUNG;
  assert.ok(Object.isFrozen(t) && t.length >= 20);
  for (const z of t) {
    assert.ok(Object.isFrozen(z));
    assert.match(z.kennung, /^bes-/);
    for (const f of ['groesse', 'einheit', 'status', 'geltung', 'thema']) assert.ok(z[f], `${z.kennung}: ${f}`);
    assert.ok(z.wert !== null || z.spanne !== null, z.kennung);
    assert.equal(z.wirkungImModell, false);
    const e = eintrag(z.kennung);
    assert.equal(z.wert, typeof e.wert === 'number' ? e.wert : null);
  }
  const ids = t.map((z) => z.kennung);
  for (const id of ['bes-rotwild-abstand-weg-belebt', 'bes-wildschwein-fluchtdistanz-land', 'bes-schwelle-saeuger-median']) assert.ok(ids.includes(id));
  assert.throws(() => { t[0].wert = 1; });
});
