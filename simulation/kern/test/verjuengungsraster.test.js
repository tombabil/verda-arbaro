// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Verjüngung in Lücken und auf Freiflächen (optionen.verjuengungsraster) gegen belegte Spannen, dazu Zustand und
// Abwärtsverträglichkeit.

import test from 'node:test';
import assert from 'node:assert/strict';
import * as S from '../index.js';
import { sichtkarte, ansamungsgang } from '../verjuengungsraster.js';
import { reihe, wert, plenterStart } from './hilfen.js';

const AN = { verjuengungsraster: true };
const innen = (x, lo, hi, text) => assert.ok(x >= lo && x <= hi, `${text}: ${x} nicht in [${lo}, ${hi}]`);

function tafelbestand(art, t, h, h100, a, zufall) {
  const g = (x) => reihe(`et-${t}-${h}-${x}`).get(a);
  return S.ausErtragstafel({
    art, flaeche: 1, alter: a, N: g('stammzahl'), dg: g('dg'), dweise: g('dweise'), oberhoehe: g('oberhoehe'),
    mittelhoehe: g('mittelhoehe'), standort: { bonitaet: h100 }, zufall,
  });
}

/** 1 ha Buche (120 Jahre) und Fichte (80 Jahre), je jeder zweite Baum der Ertragstafelbestände; ein Schritt Vorlauf. */
function mischbestand(startwert, standort = {}, optionen = AN) {
  const zufall = S.erzeugeZufall(startwert);
  const teile = [tafelbestand('buche', 'bu', 'h325', 32.5, 120, zufall), tafelbestand('fichte', 'fi', 'h35', 35, 80, zufall)];
  const b = S.erzeugeBestand({ flaeche: 1, standort: { bonitaet: 33, ...standort } });
  for (const t of teile) t.baeume.forEach((x, i) => { if (i % 2) S.pflanzeBaum(b, { ...x, n: null }); });
  S.verjuengungInsGleichgewicht(b);
  S.schritt(b, 1, zufall, optionen);
  return { b, zufall };
}

const raeume = (b, r = Infinity) => S.entnehme(b, new Set(b.baeume.filter((x) => Math.hypot(x.x - 50, x.y - 50) <= r).map((x) => x.id)));

function laufe(b, zufall, jahre, optionen = AN) {
  const je = [];
  let n = 0;
  let stark = null;
  for (let j = 1; j <= jahre; j++) {
    n += S.schritt(b, b.jahr + 1, zufall, optionen).einwuchs.length;
    if (stark == null && n / b.flaeche >= 100) stark = j;
    je.push(S.verjuengungAmOrt(b).teile);
  }
  return { je, stark, einwuchs: n };
}

/** Flächengewichtetes Mittel über die offenen Teile. */
function offen(teile) {
  const o = teile.filter((t) => t.offen);
  const F = o.reduce((s, t) => s + t.flaeche, 0);
  const m = (f) => o.reduce((s, t) => s + t.flaeche * f(t), 0) / F;
  const n = m((t) => t.n);
  return { flaeche: F, n, hoehe: m((t) => t.n * t.hoehe) / n, licht: m((t) => t.licht), ueber13: m((t) => t.klassen.slice(2).reduce((s, x) => s + x, 0)), n1: m((t) => t.klassen.slice(1).reduce((s, x) => s + x, 0)), art: (a) => m((t) => t.arten[a]?.n ?? 0), ab: (h) => m((t) => S.pflanzenAb(t, h).n) };
}

const mittel = (xs) => xs.reduce((s, x) => s + x, 0) / xs.length;
const SAMEN = [1, 2, 3, 4, 5];

test('Himmelssicht: Mitte runder Lücken im 25 m hohen Bestand gegen Mihók u. a. (15 % und 30–36 %)', () => {
  const ring = (d) => Array.from({ length: 72 }, (_, i) => ({ x: 500 + (d / 2 + 3) * Math.cos((i * Math.PI) / 36), y: 500 + (d / 2 + 3) * Math.sin((i * Math.PI) / 36), h: 25, r: 3 }));
  const licht = (d) => 100 * S.himmelssicht(ring(d), 500, 500, 1000);
  // ohne Schirmlicht; unter dem Schirm maß die Studie 5–10 %
  innen(licht(12.5) + 7.5 * (1 - licht(12.5) / 100), 10, wert('lvb-licht-luecke-klein-diffus-mitte').wert * 1.1, 'kleine Lücke');
  const [lo, hi] = wert('lvb-licht-luecke-gross-diffus-mitte').spanne;
  innen(licht(37.5), lo, hi * 1.1, 'große Lücke');
});

test('Lücke von 0,1 ha im Buchen-Fichten-Bestand: Dichte und Höhe nach 1, 3, 5 und 10 Jahren', () => {
  const l = SAMEN.map((s) => {
    const { b, zufall } = mischbestand(s);
    raeume(b, 17.8);
    const r = laufe(b, zufall, 10);
    return [1, 3, 5, 10].map((j) => offen(r.je[j - 1]));
  });
  const m = (i, f) => mittel(l.map((x) => f(x[i])));
  innen(m(0, (o) => o.flaeche), 0.05, 0.15, 'offene Fläche (ha)');
  innen(m(0, (o) => o.licht), 13, 33, 'Licht (%)');
  // 1. Jahr: nur Vorausverjüngung, kaum etwas über 1,3 m (Vilhar u. a.: keine Pflanze über 0,5 m)
  innen(m(0, (o) => o.n), 1000, wert('vlf-luecke-saemlinge-jahr1').wert, 'Dichte Jahr 1');
  innen(m(0, (o) => o.hoehe), 0.2, 0.6, 'Höhe Jahr 1');
  assert.ok(m(1, (o) => o.n) > 2 * m(0, (o) => o.n), 'nach drei Jahren mehr als doppelt so viele wie im ersten');
  // 5. Jahr: Bayerischer Wald, Lücke 625 m² (Mittel und eine Standardabweichung)
  innen(m(2, (o) => o.n), wert('vlf-buche-luecke-5j').wert, wert('vlf-buche-luecke-5j').wert + 4300, 'Dichte Jahr 5');
  innen(m(2, (o) => o.hoehe), 0.4, 1.3, 'Höhe Jahr 5');
  assert.ok(m(2, (o) => o.ueber13 / o.n) < 0.2, 'nach fünf Jahren sind die meisten unter 1,3 m');
  innen(m(3, (o) => o.n), 2000, 12000, 'Dichte Jahr 10');
  innen(m(3, (o) => o.hoehe), 1, 2.5, 'Höhe Jahr 10');
  // Bundeswaldinventur Thüringen: Punkte, die in höchstens zehn Jahren geöffnet oder aufgelichtet wurden (vlf-bwi-th-*).
  // Ihr Alter ist unbekannt. Die Lücke bleibt am unteren Rand: nach zehn Jahren unter den vier Mitteln ab 20 und ab 50 cm,
  // aber über der Untergrenze des 95-%-Bereichs der Punkte von 2022 (Anmerkung der Kennzahlen; PRUEFBERICHT 23).
  const bwi = (h) => ['offen', 'licht'].flatMap((o) => [2012, 2022].map((j) => wert(`vlf-bwi-th-${o}-ab${h}-${j}`).wert));
  const modell = (h) => [2, 3].map((i) => m(i, (o) => o.ab(h / 100)));
  for (const [h, unten] of [[20, 5013], [50, 3159], [130, 1196]]) {
    const [j5, j10] = modell(h);
    assert.ok(wert(`vlf-bwi-th-offen-ab${h}-2022`).anmerkung.includes(unten.toLocaleString('de-DE')));
    assert.ok(j5 < Math.max(...bwi(h)) && j10 > unten, `ab ${h} cm: ${j5} und ${j10} gegen ${bwi(h)}`);
  }
  // Anteil über 1,3 m an den Pflanzen ab 20 cm: Der Bereich der Inventur liegt zwischen fünftem und zehntem Jahr
  const anteil = bwi(130).map((x, i) => x / bwi(20)[i]);
  assert.ok(modell(130)[0] / modell(20)[0] < Math.max(...anteil) && modell(130)[1] / modell(20)[1] > Math.min(...anteil));
});

test('Freifläche von 1 ha mit Samenbäumen in der Nähe: Dichte, Pioniere und Einwuchs', () => {
  const { b, zufall } = mischbestand(1);
  raeume(b);
  const { je, stark } = laufe(b, zufall, 20);
  const o = (j) => offen(je[j - 1]);
  assert.ok(Math.abs(o(1).flaeche - 1) < 1e-9);
  assert.ok(o(1).n < 1500 && o(1).hoehe < 0.6, 'im ersten Jahr nur Vorausverjüngung');
  innen(o(2).n, ...wert('vlf-dichte-jahr2-lothar').spanne, 'Dichte Jahr 2');
  // Mittel 10.786 ab 20 cm, ± 2 Standardfehler
  innen(o(10).n, 10786 - 2 * 2207, 10786 + 2 * 2207, 'Dichte Jahr 10');
  innen(o(10).hoehe, 2, 3.5, 'mittlere Höhe Jahr 10');
  const pion = ['birke', 'weide', 'vogelbeere', 'aspe'].reduce((s, a) => s + wert(`vlf-lothar-${a}-10j`).wert, 0);
  innen(o(10).art('aln') / pion, 0.8, 1.2, 'Pioniere Jahr 10 / Lothar');
  innen(stark, 8, 12, 'erstes Jahr mit 100 eingewachsenen Bäumen je ha (Pionierwald 10–12 Jahre)');
});

test('Freifläche ohne Samenbäume in der Nähe: weniger Pioniere, nur Weide und Aspe', () => {
  const lauf = (standort) => {
    const { b, zufall } = mischbestand(1, standort);
    raeume(b);
    return offen(laufe(b, zufall, 10).je[9]);
  };
  const nah = lauf({});
  const fern = lauf({ samenbaumAbstand: { birke: 500, eberesche: 500 } });
  innen(fern.art('aln') / nah.art('aln'), 0.3, 0.45, 'Pioniere fern / nah');
  assert.ok(fern.art('aln') / fern.n < nah.art('aln') / nah.n);
  const p = S.pionierAnsamung({ samenbaumAbstand: { birke: 100, eberesche: 500 } });
  assert.equal(p.arten.eberesche, 0);
  innen(p.arten.birke / S.pionierAnsamung({}).arten.birke, 0.43, 0.45, 'Birke bei 100 m');
  assert.equal(p.arten.weide, S.pionierAnsamung({}).arten.weide);
});

test('Freifläche in Kammlagen: Pioniere acht Jahre nach der Räumung wie auf Kyrill-Flächen (4.200–11.700 je ha)', () => {
  const { b, zufall } = mischbestand(1, { hoehenstufe: 'montan' });
  raeume(b);
  innen(offen(laufe(b, zufall, 8).je[7]).art('aln'), ...wert('vlf-kyrill-thw-pioniere-8j').spanne, 'Pioniere Jahr 8');
});

test('Adlerfarn über halber Deckung lässt nur einen kleinen Teil der Ansamung zu', () => {
  const lauf = (standort) => {
    const { b, zufall } = mischbestand(1, standort);
    raeume(b);
    return offen(laufe(b, zufall, 5).je[4]).n;
  };
  assert.ok(lauf({ adlerfarnDeckung: 0.8 }) < 0.35 * lauf({}));
});

test('Geschlossener Bestand: keine Verjüngungswelle, Ergebnis gleich wie ohne Raster', () => {
  for (const s of SAMEN) {
    const ohne = mischbestand(s, {}, {});
    const mit = mischbestand(s);
    laufe(ohne.b, ohne.zufall, 5, {});
    const { je } = laufe(mit.b, mit.zufall, 5);
    assert.equal(je[4].length, 1);
    assert.equal(je[4][0].offen, false);
    assert.deepEqual(mit.b.verjuengung, ohne.b.verjuengung);
    assert.deepEqual(mit.b.baeume, ohne.b.baeume);
  }
});

test('Plenterwald: das Raster ändert Vorrat und Stammzahl über 30 Jahre kaum', () => {
  const lauf = (o) => {
    const { b, zufall } = plenterStart({ flaeche: 2 });
    for (let j = 1; j <= 30; j++) {
      S.schritt(b, j, zufall, o);
      if (j % 5 === 0) S.plenterhieb(b, { zieldurchmesser: 65 });
    }
    return S.kenngroessen(b);
  };
  const ohne = lauf({});
  const mit = lauf(AN);
  innen(mit.V / ohne.V, 0.95, 1.05, 'Vorrat');
  innen(mit.N / ohne.N, 0.93, 1.1, 'Stammzahl');
});

test('Zustand: JSON-tauglich, deterministisch, Flächenmittel stimmt', () => {
  const a = mischbestand(2);
  raeume(a.b, 17.8);
  const z1 = S.erzeugeZufall(5);
  laufe(a.b, z1, 4);
  const kopie = JSON.parse(JSON.stringify(a.b));
  assert.deepEqual(kopie, a.b);
  laufe(a.b, S.erzeugeZufall(6), 8);
  laufe(kopie, S.erzeugeZufall(6), 8);
  assert.deepEqual(kopie, a.b);
  const { teile } = S.verjuengungAmOrt(a.b);
  const summe = Object.values(S.verjuengungSumme(a.b.verjuengung)).reduce((s, x) => s + x, 0);
  assert.ok(Math.abs(teile.reduce((s, t) => s + t.n * t.flaeche, 0) / a.b.flaeche - summe) < 1e-6 * summe);
});

test('Alte Zustände ohne Raster laufen weiter; vorhandene Lichtungen lösen keine Welle aus, neue schon', () => {
  const { b, zufall } = mischbestand(3, {}, {});
  raeume(b, 17.8);
  assert.equal(b.verjuengungsraster, undefined);
  laufe(b, zufall, 2, {});
  const alt = JSON.parse(JSON.stringify(b));
  const r = laufe(alt, zufall, 3);
  assert.equal(r.je[2].length, 1, 'bekannte Lichtung');
  S.entnehme(alt, new Set(alt.baeume.map((x) => x.id)));
  assert.equal(laufe(alt, zufall, 1).je[0].filter((t) => t.offen).reduce((s, t) => s + t.flaeche, 0), 1);
  // vor dem Laden geräumter Bestand
  const leer = mischbestand(4, {}, {}).b;
  raeume(leer);
  assert.ok(offen(laufe(leer, zufall, 4).je[3]).n > 1000);
});

test('Änderungen von außen an bestand.verjuengung wirken im Raster fort', () => {
  const { b, zufall } = mischbestand(2);
  raeume(b, 17.8);
  laufe(b, zufall, 3);
  const c = JSON.parse(JSON.stringify(b));
  S.wendeVerjuengungsausfallAn(c, { buche: 0.5, fichte: 0.5, alh: 0.5 });
  c.verjuengung.eiche[1].n += 500;
  const vorher = S.verjuengungAmOrt(b).teile;
  laufe(b, S.erzeugeZufall(1), 1);
  laufe(c, S.erzeugeZufall(1), 1);
  const [ob, oc] = [b, c].map((x) => offen(S.verjuengungAmOrt(x).teile));
  assert.ok(vorher.some((t) => t.offen));
  assert.ok(oc.art('buche') < 0.85 * ob.art('buche'), 'Ausfall wirkt in der Lücke');
  assert.ok(oc.art('eiche') > ob.art('eiche') + 400 / oc.flaeche, 'Pflanzung steht in der Lücke');
});

test('Teilbestand ohne Raster und Bäume ohne Lage: kein Raster, der Schritt läuft wie bisher', () => {
  const { b, zufall } = mischbestand(2, {}, {});
  const { teil, rest } = S.teileBestand(b, S.kreisTeil(50, 50, 20));
  for (const x of [teil, rest]) assert.deepEqual([x.verjuengungsraster, x.umriss], [undefined, undefined]);
  laufe(rest, zufall, 2, {});
  const ohneLage = S.erzeugeBestand({ flaeche: 1 });
  for (let i = 0; i < 50; i++) S.pflanzeBaum(ohneLage, { art: 'buche', bhd: 40, hoehe: 28 });
  laufe(ohneLage, zufall, 2);
  assert.equal(ohneLage.verjuengungsraster, undefined);
});

/** Mehrere Bestände Jahr für Jahr mit gemeinsamer Umgebung. */
function laufeAlle(liste, zufall, jahre) {
  for (let j = 0; j < jahre; j++) {
    const umgebung = S.baumumgebung(liste);
    const jahr = liste[0].jahr + 1;
    for (const b of liste) S.schritt(b, jahr, zufall, { ...AN, umgebung });
  }
  return offen(liste.flatMap((b) => S.verjuengungAmOrt(b).teile));
}

/** Zerlegt einen Bestand von 100 m × 100 m in Streifen in Kartenkoordinaten, Ecke bei (403, 703), Gitter von 10 m. */
function streifen(b, anzahl) {
  const breite = 100 / anzahl;
  const ueber = (a, c, d, e) => Math.max(0, Math.min(c, e) - Math.max(a, d));
  return Array.from({ length: anzahl }, (_, k) => {
    const t = S.erzeugeBestand({ flaeche: 1 / anzahl, standort: { ...b.standort }, jahr: b.jahr });
    const zellen = [];
    const gewicht = [];
    for (let i = 0; i < 1e4; i++) {
      const [x, y] = [(i % 100) * 10, Math.floor(i / 100) * 10];
      const w = ueber(x, x + 10, 403 + breite * k, 403 + breite * (k + 1)) * ueber(y, y + 10, 703, 803);
      if (w > 0) { zellen.push(i); gewicht.push(w); }
    }
    for (const x of b.baeume) if (Math.min(anzahl - 1, Math.floor(x.x / breite)) === k) S.pflanzeBaum(t, { ...x, n: null, x: x.x + 403, y: x.y + 703 });
    t.verjuengung = structuredClone(b.verjuengung);
    return S.setzeUmriss(t, { x0: 0, y0: 0, seite: 10, spalten: 100, zellen, gewicht, karte: 'k' });
  });
}

test('Loch von 0,1 ha als Teilfläche: gleiches Licht und gleiche Verjüngung wie im ungeteilten Bestand', () => {
  const je = SAMEN.map((s) => {
    const a = mischbestand(s);
    S.lochhieb(a.b, { x: 50, y: 50, r: 17.84 });
    const c = mischbestand(s);
    const { teil, rest } = S.teileBestand(c.b, S.kreisTeil(50, 50, 17.84));
    assert.ok(teil.verjuengungsraster.umriss && rest.verjuengungsraster.umriss, 'beide behalten ein Raster');
    const summe = (u) => u.gewicht.reduce((x, g) => x + g, 0);
    assert.ok(Math.abs(summe(teil.umriss) / 1e4 - teil.flaeche) < 1e-6 && Math.abs(summe(rest.umriss) / 1e4 - rest.flaeche) < 1e-6);
    S.kahlhieb(teil);
    return [laufeAlle([a.b], a.zufall, 5), laufeAlle([teil, rest], c.zufall, 5)];
  });
  for (const [f, tol, name] of [[(o) => o.flaeche, 0.05, 'Fläche'], [(o) => o.licht, 0.1, 'Licht'], [(o) => o.n, 0.1, 'Dichte'], [(o) => o.hoehe, 0.1, 'Höhe']]) {
    const [ganz, geteilt] = [0, 1].map((i) => mittel(je.map((x) => f(x[i]))));
    assert.ok(Math.abs(geteilt / ganz - 1) < tol, `${name}: ungeteilt ${ganz}, geteilt ${geteilt}`);
  }
  innen(mittel(je.map((x) => x[1].licht)), 13, 25, 'Licht im Loch (%)');
});

test('Teilung mit offenen Flecken: Verjüngung, Kulturen und Flecken bleiben in der Summe erhalten', () => {
  const { b, zufall } = mischbestand(3);
  S.lochhieb(b, { x: 40, y: 50, r: 20 });
  S.oeffneVerjuengungsraster(b, b.jahr + 1);
  S.pflanze(b, { art: 'eiche', stueck: 500, hoehenklasse: 1 });
  laufe(b, zufall, 2);
  const summe = (x) => Object.values(x.verjuengung).flat().reduce((t, k) => t + k.n, 0) * x.flaeche;
  const kultur = (x) => x.kulturen.reduce((t, k) => t + k.nJeHa, 0) * x.flaeche;
  const vorher = [summe(b), kultur(b)];
  const { teil, rest } = S.teileBestand(b, S.saumTeil(b, 45, 'west'));
  innen((summe(teil) + summe(rest)) / vorher[0], 0.999, 1.001, 'Pflanzen');
  innen((kultur(teil) + kultur(rest)) / vorher[1], 0.999, 1.001, 'Kulturpflanzen');
  assert.ok(teil.verjuengungsraster.flecken.length && rest.verjuengungsraster.flecken.length);
  const kopie = JSON.parse(JSON.stringify([teil, rest]));
  laufeAlle([teil, rest], S.erzeugeZufall(4), 3);
  laufeAlle(kopie, S.erzeugeZufall(4), 3);
  assert.deepEqual(kopie, JSON.parse(JSON.stringify([teil, rest])), 'Zustand läuft nach dem Speichern gleich weiter');
});

test('Umriss in Kartenkoordinaten: Lücke über vier Streifen wie im ungeteilten Bestand, Nachbarn beschatten', () => {
  const je = SAMEN.map((s) => {
    const a = mischbestand(s);
    const l = streifen(a.b, 4);
    const u = S.baumumgebung(l);
    for (const t of l) {
      assert.equal(S.lageBekannt(t), true);
      S.legeVerjuengungsrasterAn(t, u);
      S.lochhieb(t, { x: 453, y: 753, r: 17.84 });
    }
    const allein = structuredClone(l[1]);
    S.lochhieb(a.b, { x: 50, y: 50, r: 17.84 });
    return [laufeAlle([a.b], a.zufall, 5), laufeAlle(l, S.erzeugeZufall(s), 5), laufeAlle([allein], S.erzeugeZufall(s), 1)];
  });
  const m = (i, f) => mittel(je.map((x) => f(x[i])));
  for (const [f, tol] of [[(o) => o.flaeche, 0.12], [(o) => o.licht, 0.15], [(o) => o.n, 0.1], [(o) => o.hoehe, 0.12]]) assert.ok(Math.abs(m(1, f) / m(0, f) - 1) < tol, `${m(0, f)} gegen ${m(1, f)}`);
  assert.ok(m(2, (o) => o.licht) > 1.5 * m(1, (o) => o.licht), 'ohne Nachbarn käme mehr Licht herein');
});

test('Umriss: Reihenfolge der Bestände gleichgültig, Einwuchs in den eigenen Zellen, Angaben geprüft', () => {
  const lauf = (umgekehrt) => {
    const { b } = mischbestand(2);
    const l = streifen(b, 4);
    const u = S.baumumgebung(l);
    for (const t of l) S.legeVerjuengungsrasterAn(t, u);
    for (const t of l) S.lochhieb(t, { x: 453, y: 753, r: 25 });
    const z = l.map((_, k) => S.erzeugeZufall(k + 1));
    for (let j = 0; j < 15; j++) {
      const umgebung = S.baumumgebung(l);
      const folge = l.map((_, k) => k);
      if (umgekehrt) folge.reverse();
      for (const k of folge) {
        for (const x of S.schritt(l[k], l[k].jahr + 1, z[k], { ...AN, umgebung }).einwuchs) {
          assert.ok(l[k].umriss.zellen.includes(Math.floor(x.y / 10) * 100 + Math.floor(x.x / 10)), 'Einwuchs im eigenen Umriss');
        }
      }
    }
    return l;
  };
  assert.deepEqual(lauf(false), lauf(true));
  const b = S.erzeugeBestand({ flaeche: 1 });
  const gut = { x0: 0, y0: 0, seite: 10, spalten: 10, zellen: [0, 1], gewicht: [100, 50], karte: null };
  assert.throws(() => S.setzeUmriss(b, { ...gut, gewicht: [100] }));
  assert.throws(() => S.setzeUmriss(b, { ...gut, gewicht: [100, 0] }));
  assert.throws(() => S.setzeUmriss(b, { ...gut, seite: 0 }));
  S.setzeUmriss(b, gut);
  assert.equal(S.zelleVon(b, 95, 95), 1, 'Lage neben den eigenen Zellen zählt zur nächsten');
  assert.equal(S.setzeUmriss(b, null).umriss, undefined);
  assert.throws(() => S.lochhieb(b, { x: 1, y: 1 }));
});

test('Umriss: gemerkte geschlossene Zellen ändern kein Ergebnis (Vergleich mit frisch geladenem Zustand je Jahr)', () => {
  for (const saat of [1, 2]) {
    const { b } = mischbestand(saat);
    let l = streifen(b, 4);
    let frisch = structuredClone(l); // neue Umriss-Objekte: Für sie ist nie etwas gemerkt
    for (const x of [l, frisch]) {
      const u = S.baumumgebung(x);
      for (const t of x) S.legeVerjuengungsrasterAn(t, u);
    }
    const wahl = S.erzeugeZufall(saat + 20);
    let offeneFlecken = 0;
    for (let j = 0; j < 12; j++) {
      // Bäume fallen vor und nach dem Bau der Umgebung, einzeln und als Loch
      const [mx, my, r, k0] = [400 + 100 * wahl(), 700 + 100 * wahl(), j % 3 === 0 ? 14 : 5, Math.floor(4 * wahl())];
      const saaten = l.map(() => Math.floor(1e6 * wahl()));
      const jahr = (x) => {
        for (const t of x) S.entnehme(t, new Set(t.baeume.filter((y) => Math.hypot(y.x - mx, y.y - my) < r).map((y) => y.id)));
        const nur = S.baumumgebung(x, [x[k0]]);
        S.oeffneVerjuengungsraster(x[k0], x[k0].jahr + 1, nur);
        const umgebung = S.baumumgebung(x);
        const t1 = x[(k0 + 1) % 4];
        S.entnehme(t1, new Set(t1.baeume.slice(0, 2).map((y) => y.id)));
        x.forEach((t, k) => S.schritt(t, t.jahr + 1, S.erzeugeZufall(saaten[k]), { ...AN, umgebung }));
      };
      jahr(l);
      frisch = structuredClone(frisch);
      jahr(frisch);
      assert.deepEqual(l, frisch, `Jahr ${j + 1}`);
      offeneFlecken += l.reduce((s, t) => s + t.verjuengungsraster.flecken.length, 0);
    }
    assert.ok(offeneFlecken > 12);
  }
});

test('Ansamungsgang: Summe eins bei jedem Licht, auf der Freifläche früh, im Schatten gleichmäßig', () => {
  const jahre = Array.from({ length: 12 }, (_, i) => i + 1);
  for (const licht of [0, 20, 100]) assert.ok(Math.abs(jahre.reduce((s, t) => s + ansamungsgang(t, licht), 0) - 1) < 1e-12);
  const frueh = (licht) => [1, 2, 3, 4].reduce((s, t) => s + ansamungsgang(t, licht), 0);
  assert.ok(Math.abs(frueh(100) - wert('vlf-ansamung-anteil-jahr1-4').wert / 100) < 1e-12);
  assert.ok(Math.abs(frueh(0) - 1 / 3) < 1e-12);
  assert.ok(frueh(20) < frueh(60));
});

test('Zählschwelle: Pflanzen ab 20 cm und ihre Höhe aus den Klassen', () => {
  const teil = { arten: { buche: { klassen: [400, 80, 0, 0, 0] }, aln: { klassen: [0, 0, 10, 0, 0] } } };
  assert.deepEqual(S.pflanzenAb(teil, 0.1).n, 490);
  assert.ok(Math.abs(S.pflanzenAb(teil, 0.2).n - (300 + 80 + 10)) < 1e-9);
  assert.ok(Math.abs(S.pflanzenAb(teil, 0.2, ['buche']).hoehe - (300 * 0.35 + 80 * 0.9) / 380) < 1e-9);
  assert.deepEqual(S.pflanzenAb(teil, 6), { n: 0, hoehe: null });
  // Die oberste Klasse hat keine Obergrenze und zählt trotzdem mit
  assert.equal(S.pflanzenAb({ arten: { fichte: { klassen: [0, 0, 0, 0, 7] } } }, 0.2).n, 7);
});

test('Mast: Buchen kommen auch in der Öffnung nur nach Mastjahren neu dazu', () => {
  const lauf = (mast) => {
    const { b, zufall } = mischbestand(1);
    raeume(b, 17.8);
    laufe(b, zufall, 1, { ...AN, mast: { buche: false, eiche: false } });
    return offen(laufe(b, zufall, 1, { ...AN, mast: { buche: mast, eiche: false } }).je[0]).art('buche');
  };
  assert.ok(lauf(true) > lauf(false) + 200, `${lauf(true)} gegen ${lauf(false)}`);
});

test('Hainich-Plenterwald: die Option verschiebt den Vorrat im Mittel um weniger als 1 %', () => {
  // Ein einzelner Lauf liegt schon ohne Option in 10 von 24 Reihen über der Grenze 1,1 (Prüfbericht 22.4), deshalb das Mittel.
  const lauf = (startwert, optionen) => {
    const { b, zufall } = plenterStart({ startwert });
    const v0 = S.kenngroessen(b).V;
    for (let j = 1; j <= 50; j++) {
      S.schritt(b, j, zufall, optionen);
      if (j % 5 === 0) S.plenterhieb(b, { zieldurchmesser: 65 });
    }
    return S.kenngroessen(b).V / v0;
  };
  const reihen = Array.from({ length: 12 }, (_, i) => i + 1);
  const [ohne, mit] = [{}, AN].map((o) => mittel(reihen.map((s) => lauf(s, o))));
  assert.ok(Math.abs(mit - ohne) < 0.01, `${mit} gegen ${ohne}`);
  innen(mit, 0.9, 1.11, 'Vorrat Ende/Start');
});

test('Einwuchs steht in der Öffnung, in der er aufgewachsen ist', () => {
  const { b, zufall } = mischbestand(1);
  raeume(b, 17.8);
  laufe(b, zufall, 1);
  const zellen = new Set(b.verjuengungsraster.flecken.flatMap((f) => f.zellen));
  const vor = b.naechsteId;
  laufe(b, zufall, 19);
  const neu = b.baeume.filter((x) => x.id >= vor);
  assert.ok(neu.length > 10);
  assert.ok(neu.filter((x) => zellen.has(S.zelleVon(b, x.x, x.y))).length / neu.length > 0.9);
});

test('Himmelssicht aller Zellen: die schnelle Ringsuche liefert bitgleich die Einzelrechnung', () => {
  const zufall = S.erzeugeZufall(9);
  const par = (k) => S.kernParameter(k).wert;
  let offene = 0;
  for (let t = 0; t < 60; t++) {
    const flaeche = 0.02 + 4 * zufall() ** 2;
    const L = Math.sqrt(flaeche * 1e4);
    const b = S.erzeugeBestand({ flaeche });
    const [mx, my, r] = [zufall() * L, zufall() * L, (zufall() * L) / 2];
    for (let i = 0; i < 400 * flaeche * zufall(); i++) {
      // auch Lagen genau auf Zellgrenzen und am Flächenrand
      const x = t % 5 === 0 ? Math.min(L, Math.round(zufall() * 10) * (L / 10)) : zufall() * L;
      const y = zufall() * L;
      if (Math.hypot(x - mx, y - my) >= r) S.pflanzeBaum(b, { art: zufall() < 0.5 ? 'buche' : 'fichte', bhd: 10 + 60 * zufall(), hoehe: 5 + 35 * zufall(), x, y });
    }
    const schirm = b.baeume.filter((x) => x.hoehe >= 10).map((x) => ({
      x: x.x, y: x.y, h: x.hoehe, r: par(`kronenradius_${x.art}_steigung`) * x.bhd + par(`kronenradius_${x.art}_achse`),
    }));
    const n = Math.max(1, Math.round(L / 10));
    const einzeln = Array.from({ length: n * n }, (_, i) => S.himmelssicht(schirm, (((i % n) + 0.5) * L) / n, ((Math.floor(i / n) + 0.5) * L) / n, L));
    assert.deepEqual(sichtkarte(b, n), einzeln);
    offene += einzeln.filter((v) => v >= 0.1).length;
  }
  assert.ok(offene > 100);
});

test('Himmelssicht: Bäume genau auf der Grenze zweier Himmelsachtel melden keine Zelle fälschlich als geschlossen', () => {
  // Alle Bäume stehen auf Zellmitten, also von jeder Zellmitte aus oft genau waagrecht, senkrecht oder diagonal
  const zufall = S.erzeugeZufall(12);
  const par = (k) => S.kernParameter(k).wert;
  const { offen: auf, geschlossen: zu } = S.kernAnnahme('sa-raster-oeffnung');
  let knapp = 0;
  for (let t = 0; t < 40; t++) {
    const b = S.erzeugeBestand({ flaeche: 1 });
    for (let i = 0; i < 100; i++) {
      if (zufall() < 0.25) S.pflanzeBaum(b, { art: 'fichte', bhd: 10 + 40 * zufall(), hoehe: 12 + 25 * zufall(), x: 10 * (i % 10) + 5, y: 10 * Math.floor(i / 10) + 5 });
    }
    const schirm = b.baeume.map((x) => ({ x: x.x, y: x.y, h: x.hoehe, r: par('kronenradius_fichte_steigung') * x.bhd + par('kronenradius_fichte_achse') }));
    for (const genug of [zu, auf]) {
      sichtkarte(b, 10, () => genug).forEach((v, i) => {
        const genau = S.himmelssicht(schirm, 10 * (i % 10) + 5, 10 * Math.floor(i / 10) + 5, 100);
        if (genau >= genug) assert.equal(v, genau);
        else assert.ok(v < genug, `${v} statt ${genau}`);
        if (genau >= genug && genau < 3 * genug) knapp += 1;
      });
    }
  }
  assert.ok(knapp > 50);
});

test('Pflanzung in frischer Lücke: nach oeffneVerjuengungsraster stehen die Pflanzen in der Öffnung und sterben mit deren Licht', () => {
  const { b, zufall } = mischbestand(1);
  raeume(b, 17.8);
  S.oeffneVerjuengungsraster(b, b.jahr + 1);
  const zweimal = JSON.parse(JSON.stringify(b));
  S.oeffneVerjuengungsraster(zweimal, b.jahr + 1);
  assert.deepEqual(zweimal, b, 'zweiter Aufruf ändert nichts');
  S.pflanze(b, { art: 'eiche', stueck: 600, hoehenklasse: 1 });
  const { je } = laufe(b, zufall, 2);
  const o = offen(je[1]);
  const ausfall = S.kernParameter('pflanzung_ausfallrate_jahr1_2_th').wert;
  innen((o.art('eiche') * o.flaeche) / 600, (1 - ausfall) ** 2, 1.1, 'Eichen in der Lücke nach zwei Jahren');
  assert.ok((je[1].find((t) => !t.offen).arten.eiche?.n ?? 0) < 20, 'keine unter dem Schirm');
  innen(b.kulturen[0].nJeHa / 600, (1 - ausfall) ** 2 - 1e-9, (1 - ausfall) ** 2 + 1e-9, 'Kultur mit Anwuchsrate fortgeschrieben');
});

test('Pflanzung auf der Freifläche: Überleben wie ohne Raster; was fehlt, ist über die Derbholzschwelle gewachsen', () => {
  const lauf = (o) => {
    const b = S.erzeugeBestand({ flaeche: 1, standort: { ansamung: 0 }, jahr: 2025 });
    S.pflanze(b, { art: 'eiche', stueckJeHa: 8000, hoehenklasse: 1, jahr: 2026 });
    let ein = 0;
    for (let t = 0; t < 4; t++) ein += S.schritt(b, 2026 + t, () => 0.5, o).einwuchs.length;
    return b.verjuengung.eiche.reduce((s, k) => s + k.n, 0) + ein + b.einwuchsSpeicher.eiche + (b.verjuengungsraster?.flecken[0].speicher.eiche ?? 0);
  };
  const [ohne, mit] = [lauf({}), lauf(AN)];
  innen(mit / ohne, 1 - 1e-3, 1 + 1e-3, 'Eichen einschließlich Einwuchs');
});

test('Brombeere: Faktor der Eiche wie gemessen, Buche übertragen, andere Arten und fehlende Angabe ohne Wirkung', () => {
  const frueh = wert('vlf-brombeere-eiche-dichte-frueh').wert;
  const spaet = wert('vlf-brombeere-eiche-dichte-spaet').wert;
  const [d1, d5] = ['j1', 'j5'].map((j) => wert(`vlf-brombeere-deckung-${j}`).wert / 100);
  // Mit der Deckung des Versuchs genau dessen Faktoren im 1. und im 5. Jahr
  assert.ok(Math.abs(S.brombeerfaktor('eiche', d5, 1) - Math.exp(frueh * d1)) < 1e-12);
  assert.ok(Math.abs(S.brombeerfaktor('eiche', d5, 5) - Math.exp(spaet * d5)) < 1e-12);
  assert.equal(S.brombeerfaktor('eiche', d5, 9), S.brombeerfaktor('eiche', d5, 5));
  assert.equal(S.brombeerfaktor('buche', d5, 5), S.brombeerfaktor('eiche', d5, 5));
  for (const a of ['alh', 'aln', 'fichte', 'tanne']) assert.equal(S.brombeerfaktor(a, 1, 5), 1);
  const lauf = (standort) => {
    const { b, zufall } = mischbestand(1, standort);
    raeume(b);
    return offen(laufe(b, zufall, 5).je[4]);
  };
  const [ohne, mit] = [lauf({}), lauf({ brombeerDeckung: 0.8 })];
  assert.equal(lauf({ brombeerDeckung: 0 }).n, ohne.n);
  innen(mit.art('buche') / ohne.art('buche'), 0.5, 0.9, 'Buche mit 80 % Brombeere, Vorausverjüngung bleibt');
  assert.ok(Math.abs(mit.art('aln') / ohne.art('aln') - 1) < 0.02);
});

test('Birkenabstand aus der Karte: Stufe je Zelle, unbekanntes Land außerhalb der Umrisse zählt höchstens bis zum Rand', () => {
  const spalten = 100;
  /** Bestand als Rechteck in Zellen von 10 m auf einer Karte von 1 km × 1 km. */
  const rechteck = (x0, y0, x1, y1, baeume, standort = {}) => {
    const zellen = [];
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) zellen.push(y * spalten + x);
    const b = S.erzeugeBestand({ flaeche: zellen.length / 100, standort: { hoehenstufe: 'submontan', ...standort } });
    for (const [x, y, art] of baeume) S.pflanzeBaum(b, { art, bhd: 30, hoehe: 25, x, y });
    return S.setzeUmriss(b, { x0: 0, y0: 0, seite: 10, spalten, zellen, gewicht: zellen.map(() => 100), karte: 'k' });
  };
  // offener Bestand in der Kartenmitte (500–510 m), Birke im Nachbarbestand östlich; vier Eckbestände spannen die Karte auf
  const pioniere = (birkeX, standort, ecken = true) => {
    const schirm = [];
    for (let x = 452.5; x < 550; x += 5) for (let y = 452.5; y < 550; y += 5) schirm.push([x, y, 'buche']);
    const b = rechteck(45, 45, 55, 55, schirm, standort);
    const nachbar = rechteck(55, 45, 95, 55, birkeX ? [[birkeX, 505, 'aln']] : [[900, 505, 'buche']]);
    const rand = ecken ? [rechteck(0, 0, 1, 1, []), rechteck(99, 99, 100, 100, [])] : [];
    const alle = [b, nachbar, ...rand];
    const zufall = S.erzeugeZufall(1);
    S.schritt(b, 1, zufall, { ...AN, umgebung: S.baumumgebung(alle) });
    S.entnehme(b, new Set(b.baeume.filter((x) => Math.hypot(x.x - 505, x.y - 505) <= 18).map((x) => x.id)));
    for (let j = 2; j <= 6; j++) S.schritt(b, j, zufall, { ...AN, umgebung: S.baumumgebung(alle) });
    return offen(S.verjuengungAmOrt(b).teile).art('aln');
  };
  const U = { samenbaumAbstand: { birke: 'umgebung' } };
  const fest = (birke) => pioniere(null, { samenbaumAbstand: { birke } });
  const gleich = (x, y, text) => assert.ok(Math.abs(x / y - 1) < 1e-9, `${text}: ${x} gegen ${y}`);
  gleich(pioniere(null, U), fest(300), 'keine Birke auf der Karte, Rand weit weg');
  gleich(pioniere(660, U), fest(150), 'Birke in 135–175 m');
  gleich(pioniere(null, U, false), fest(0), 'Rand aller Umrisse in unter 60 m: unbekannt gilt als nah');
  innen(pioniere(565, U) / fest(0), 0.6, 1, 'Birke am Rand der ersten Stufe: Mittel über die Zellen');
  assert.ok(fest(0) > fest(100) && fest(100) > fest(150) && fest(150) > fest(300));
  // ohne Karte bleibt die Birke nah
  gleich(S.pionierAnsamung(U).summe, S.pionierAnsamung({}).summe, 'ohne Umgebung');
});
