// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Verjüngung in Lücken und auf Freiflächen (optionen.verjuengungsraster) gegen belegte Spannen, dazu Zustand und
// Abwärtsverträglichkeit.

import test from 'node:test';
import assert from 'node:assert/strict';
import * as S from '../index.js';
import { sichtkarte } from '../verjuengungsraster.js';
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
  return { flaeche: F, n, hoehe: m((t) => t.n * t.hoehe) / n, licht: m((t) => t.licht), ueber13: m((t) => t.klassen.slice(2).reduce((s, x) => s + x, 0)), n1: m((t) => t.klassen.slice(1).reduce((s, x) => s + x, 0)), art: (a) => m((t) => t.arten[a]?.n ?? 0) };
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

test('Teilbestand und Bäume ohne Lage: kein Raster, der Schritt läuft wie bisher', () => {
  const { b, zufall } = mischbestand(2);
  const { teil, rest } = S.teileBestand(b, S.kreisTeil(50, 50, 20));
  assert.equal(rest.verjuengungsraster, undefined);
  S.entnehme(teil, new Set(teil.baeume.map((x) => x.id)));
  const o = offen(laufe(teil, zufall, 1).je[0]);
  assert.ok(o.n > 1000, 'geräumter Teil kennt den Vorbestand');
  laufe(rest, zufall, 2);
  const ohneLage = S.erzeugeBestand({ flaeche: 1 });
  for (let i = 0; i < 50; i++) S.pflanzeBaum(ohneLage, { art: 'buche', bhd: 40, hoehe: 28 });
  laufe(ohneLage, zufall, 2);
  assert.equal(ohneLage.verjuengungsraster, undefined);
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
