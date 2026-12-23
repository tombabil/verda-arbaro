// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Verjüngung am Ort im Betriebsjahr (Schalter optionen.verjuengungsraster): ohne Schalter unverändert, mit Schalter öffnen
// Hiebe und Schäden Zellen, Pflanzung und Verbiss wirken am Ort, alte Zustände laufen weiter.

import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../kern/index.js';
import * as B from '../index.js';
import { PRUEFBETRIEB, pruefplan } from './verzahnung-betrieb.js';

const AUS = { idListen: false, kalenderpruefung: false, vorratswertAlle: 0 };
const AN = { ...AUS, verjuengungsraster: true };

function betrieb(optionen = AN, o = {}) {
  const z = K.erzeugeZufall(o.saat ?? 1);
  const b = B.erzeugeBetrieb({
    startjahr: 2027, wuchsgebiet: 35, wild: { dichte: { reh: o.reh ?? 0, schwarz: 0 } }, optionen,
    bestaende: [{
      id: 'a', flaeche: 1, standort: { hoehenstufe: 'submontan', ...(o.standort || {}) },
      start: { typ: 'ertragstafel', alter: 100, teile: [{ art: 'buche', tafel: 'bu-h285', anteil: 0.6 }, { art: 'fichte', tafel: 'fi-h31', anteil: 0.4 }] },
    }],
  }, z);
  return { b, z };
}

const kreis = (r) => (x) => Math.hypot(x.x - 50, x.y - 50) <= r;
const LUECKE = kreis(17.84); // 0,1 ha

/** Ein Jahr ohne gewürfelte Schäden; `schaden` { ursache, wo } setzt einen Prüfschaden in der Phase seiner Ursache. */
function jahrMit(b, z, plan = {}, schaden = null) {
  const l = B.beginneJahr(b, { aufarbeitung: true, ...plan }, z);
  const LB = l.bestaende[0];
  const setze = (winter) => {
    LB.offen = [];
    if (schaden && B.WINTERURSACHEN.has(schaden.ursache) === winter) {
      LB.offen = b.bestaende[0].bestand.baeume.filter(schaden.wo).map((x) => ({
        id: x.id, art: x.art, n: x.n, ganz: true, ursache: schaden.ursache, schadform: 'pruefung', volumen: K.volumen(x.art, x.bhd, x.hoehe),
      }));
    }
    B.schaeden(b, l);
    B.aufarbeitung(b, l);
  };
  B.hiebe(b, l);
  B.winterwurf(b, l);
  setze(true);
  B.fruehjahr(b, l);
  const fruehjahr = B.verjuengungAmOrt(b, 'a');
  B.sommerwurf(b, l);
  setze(false);
  B.wachstum(b, l);
  B.abschluss(b, l);
  return { l, fruehjahr, ort: B.verjuengungAmOrt(b, 'a') };
}

function offen(ort) {
  const o = ort.teile.filter((t) => t.offen);
  const flaeche = o.reduce((s, t) => s + t.flaeche, 0);
  const m = (f) => (flaeche > 0 ? o.reduce((s, t) => s + t.flaeche * f(t), 0) / flaeche : 0);
  const n = m((t) => t.n);
  return { flaeche, n, hoehe: n > 0 ? m((t) => t.n * t.hoehe) / n : 0, art: (a) => m((t) => t.arten[a]?.n ?? 0) };
}
const rest = (ort) => ort.teile.find((t) => !t.offen);

test('Schalter aus: kein Raster im Zustand, false rechnet wie ohne Angabe', () => {
  const lauf = (optionen) => B.lauf({ ...PRUEFBETRIEB, optionen }, pruefplan, { jahre: 7, startwert: 1 });
  const ohne = lauf(AUS);
  const falsch = lauf({ ...AUS, verjuengungsraster: false });
  assert.deepEqual(falsch.protokolle, ohne.protokolle);
  assert.ok([...ohne.betrieb.bestaende, ...falsch.betrieb.bestaende].every((x) => x.bestand.verjuengungsraster === undefined));
  const a = B.verjuengungAmOrt(ohne.betrieb, 'buche');
  assert.deepEqual([a.raster, a.teile.length, a.teile[0].offen], [false, 1, false]);
  assert.throws(() => B.verjuengungAmOrt(ohne.betrieb, 'gibt-es-nicht'), /unbekannter Bestand/);
});

test('Schalter an: Raster beim Anlegen, Standortangaben kommen beim Kern an, Bilanzen des Prüfbetriebs gehen auf', () => {
  const { b } = betrieb(AN, { standort: { samenbaumAbstand: { birke: 300, eberesche: 300 } } });
  assert.equal(B.verjuengungAmOrt(b, 'a').raster, true);
  assert.equal(b.bestaende[0].bestand.standort.samenbaumAbstand.birke, 300);
  const r = B.lauf({ ...PRUEFBETRIEB, optionen: AN }, pruefplan, { jahre: 13, startwert: 2 });
  for (const p of r.protokolle) for (const x of ['volumenbilanz', 'stammzahlbilanz', 'totholzbilanz']) assert.ok(Math.abs(p[x].rest) < 1e-6, `${p.jahr} ${x} ${p[x].rest}`);
  for (const x of r.betrieb.bestaende) {
    const { teile } = B.verjuengungAmOrt(r.betrieb, x.id);
    const summe = Object.values(K.verjuengungSumme(x.bestand.verjuengung)).reduce((s, n) => s + n, 0);
    assert.ok(Math.abs(teile.reduce((s, t) => s + t.n * t.flaeche, 0) / x.bestand.flaeche - summe) < 1e-6 * Math.max(1, summe), x.id);
  }
});

test('Schalter an: Phasen einzeln mit Speichern dazwischen ergeben dasselbe wie jahr()', () => {
  const def = { ...PRUEFBETRIEB, optionen: AN };
  const z1 = K.erzeugeZufall(4);
  const z2 = K.erzeugeZufall(4);
  const eins = B.erzeugeBetrieb(def, z1);
  let zwei = B.erzeugeBetrieb(def, z2);
  for (let t = 1; t <= 8; t++) {
    const p1 = B.jahr(eins, pruefplan(t), z1);
    let l = B.beginneJahr(zwei, pruefplan(t), z2);
    const speichern = () => { [zwei, l] = JSON.parse(JSON.stringify([zwei, l])); };
    speichern();
    B.hiebe(zwei, l);
    speichern();
    B.winterwurf(zwei, l);
    B.schaeden(zwei, l);
    B.aufarbeitung(zwei, l);
    speichern();
    B.fruehjahr(zwei, l);
    speichern();
    assert.equal(JSON.stringify(B.beendeJahr(zwei, l)), JSON.stringify(p1), `Jahr ${t}`);
    assert.equal(JSON.stringify(zwei), JSON.stringify(eins), `Betrieb nach Jahr ${t}`);
  }
});

test('Sturm und Käfer öffnen Zellen, liegen gelassen wie geräumt; Kahlhieb öffnet die ganze Fläche', () => {
  for (const ursache of ['sturm', 'borkenkaefer']) {
    const je = [true, false].map((aufarbeitung) => {
      const { b, z } = betrieb();
      const r = jahrMit(b, z, { aufarbeitung }, { ursache, wo: LUECKE });
      // Winterschäden sind schon im Frühjahr offen, Sommerschäden erst nach dem Wachstum
      assert.equal(offen(r.fruehjahr).flaeche > 0, ursache === 'sturm', ursache);
      const o = offen(r.ort);
      assert.ok(o.flaeche >= 0.05 && o.flaeche <= 0.15, `${ursache}: ${o.flaeche} ha`);
      assert.ok(r.ort.teile.filter((t) => t.offen).every((t) => t.seit === 2027 && t.jahre === 1));
      assert.ok(o.n > 1000 && rest(r.ort).n < 600, 'Vorausverjüngung nur in der Öffnung');
      return r.ort;
    });
    assert.deepEqual(je[0], je[1]);
  }
  const { b, z } = betrieb();
  const r = jahrMit(b, z, { eingriffe: [{ bestand: 'a', regel: 'kahlhieb' }] });
  assert.ok(Math.abs(offen(r.ort).flaeche - 1) < 1e-9);
  assert.equal(rest(r.ort), undefined);
});

test('Pflanzung im Jahr der Öffnung steht in der Lücke und stirbt mit deren Licht, nicht mit dem des Schirms', () => {
  const stueck = 500;
  const { b, z } = betrieb();
  const plan = { pflanzungen: [{ bestand: 'a', baumart: 'eiche', stueck }] };
  const r = jahrMit(b, z, plan, { ursache: 'sturm', wo: LUECKE });
  const f = offen(r.fruehjahr);
  assert.ok(Math.abs(f.art('eiche') * f.flaeche - stueck) < 0.02 * stueck, `im Frühjahr ${f.art('eiche') * f.flaeche} Eichen in der Lücke`);
  assert.ok((rest(r.fruehjahr).arten.eiche?.n ?? 0) < 20, 'keine Pflanzung unter dem Schirm');
  assert.equal(b.bestaende[0].bestand.kulturen[0].oeffnung, true);
  let o = r.ort;
  for (let t = 2; t <= 4; t++) o = jahrMit(b, z).ort;
  const da = offen(o).art('eiche') * offen(o).flaeche;
  const ueber = K.kernParameter('pflanzung_ueberleben_4_jahre_th').wert;
  assert.ok(da > 0.85 * ueber * stueck, `nach vier Jahren ${da} von ${stueck}`);
  // Ausfall nach der Pflanzung im selben Frühjahr trifft auch die Pflanzen in der Lücke
  const c = betrieb();
  const ra = jahrMit(c.b, c.z, { ...plan, verjuengungsausfall: [{ bestand: 'a', anteile: { eiche: 0.5 } }] }, { ursache: 'sturm', wo: LUECKE });
  assert.ok(Math.abs(offen(ra.ort).art('eiche') / offen(r.ort).art('eiche') - 0.5) < 0.03);
});

test('Verbiss wirkt am Ort: weniger und niedrigere Verjüngung in Lücke und Freifläche, der Zaun hebt es auf', () => {
  for (const wo of [LUECKE, () => true]) {
    const lauf = (reh, zaun) => {
      const { b, z } = betrieb(AN, { reh });
      const wild = structuredClone(b.revier.wild);
      let ort;
      for (let t = 1; t <= 8; t++) {
        b.revier.wild = structuredClone(wild);
        ({ ort } = jahrMit(b, z, t === 1 && zaun ? { zaun: [{ bestand: 'a', gewartet: true }] } : {}, t === 1 ? { ursache: 'sturm', wo } : null));
      }
      return offen(ort);
    };
    const [ohne, wenig, viel, zaun] = [lauf(0), lauf(3.75), lauf(33.75), lauf(33.75, true)];
    for (const f of [(o) => o.art('alh'), (o) => o.art('aln'), (o) => o.hoehe]) {
      assert.ok(ohne ? f(ohne) > f(wenig) && f(wenig) > f(viel) : false, `${f(ohne)} > ${f(wenig)} > ${f(viel)}`);
      assert.ok(f(zaun) > f(wenig) && f(zaun) <= f(ohne), `Zaun ${f(zaun)}`);
    }
  }
});

test('Freifläche bei üblicher Rehdichte: mittlere Höhe und Dichte ab 20 cm nach zehn Jahren wie auf den Lotharflächen', () => {
  const { b, z } = betrieb(AN, { reh: 12 });
  const wild = structuredClone(b.revier.wild);
  let ort;
  for (let t = 1; t <= 10; t++) {
    b.revier.wild = structuredClone(wild);
    ({ ort } = jahrMit(b, z, {}, t === 1 ? { ursache: 'sturm', wo: () => true } : null));
  }
  const p = K.pflanzenAb(ort.teile[0], 0.2);
  // Kalibrierziel vlf-lothar-hoehe-mittel-10j: 2,3–2,5 m; Dichte 10.786 ± zwei Standardfehler
  assert.ok(p.hoehe > 2.2 && p.hoehe < 2.65, `Höhe ${p.hoehe}`);
  assert.ok(p.n > 10786 - 2 * 2207 && p.n < 10786 + 2 * 2207, `Dichte ${p.n}`);
});

test('Zaunvergleich: Rehwild hält empfindliche Arten unter 1,3 m, Buche und Fichte kaum; die Stückzahl bleibt fast gleich', () => {
  const empfindlich = ['eiche', 'alh', 'aln', 'tanne'];
  for (const wo of [LUECKE, () => true]) {
    const lauf = (zaun) => {
      const { b, z } = betrieb(AN, { reh: 25, standort: { samenbaumAbstand: { birke: 0, eberesche: 0 } } });
      const wild = structuredClone(b.revier.wild);
      let ort;
      for (let t = 1; t <= 5; t++) {
        b.revier.wild = structuredClone(wild);
        ({ ort } = jahrMit(b, z, t === 1 && zaun ? { zaun: [{ bestand: 'a', gewartet: true }] } : {}, t === 1 ? { ursache: 'sturm', wo } : null));
      }
      const o = ort.teile.filter((t) => t.offen);
      const F = o.reduce((s, t) => s + t.flaeche, 0);
      const n = (ab, arten) => o.reduce((s, t) => s + (t.flaeche * K.pflanzenAb(t, ab, arten).n) / F, 0);
      return { alle: n(0.1), hoch: n(1.3, empfindlich), robust: n(1.3, ['buche', 'fichte']) };
    };
    const [ohne, mit] = [lauf(false), lauf(true)];
    const v = (k) => ohne[k] / mit[k];
    // Belegte Spannen ohne / mit Zaun: vb-lf-reh-luecke-*, vb-lf-biowild-ueber130-*
    assert.ok(v('alle') > 0.7 && v('alle') < 1.05, `Stückzahl ${v('alle')}`);
    assert.ok(v('hoch') > 0.1 && v('hoch') < 0.55, `empfindliche über 1,3 m ${v('hoch')}`);
    assert.ok(v('robust') > 0.8, `Buche und Fichte über 1,3 m ${v('robust')}`);
  }
});

test('Alter Zustand ohne Raster: Einschalten legt es an, vorhandene Lichtung bleibt ohne Welle, neue Lücke reagiert', () => {
  const { b, z } = betrieb(AUS);
  jahrMit(b, z, {}, { ursache: 'sturm', wo: LUECKE });
  const wege = [
    (x) => B.schalteVerjuengungsraster(x),
    (x) => { x.optionen.verjuengungsraster = true; return x; }, // Raster entsteht dann in beginneJahr
  ];
  for (const an of wege) {
    const alt = an(JSON.parse(JSON.stringify(b)));
    const z2 = K.erzeugeZufall(7);
    const r1 = jahrMit(alt, z2);
    assert.equal(r1.ort.raster, true);
    assert.equal(offen(r1.ort).flaeche, 0, 'vorhandene Lichtung gilt als alt');
    const r2 = jahrMit(alt, z2, {}, { ursache: 'sturm', wo: (x) => Math.hypot(x.x - 20, x.y - 20) <= 17.84 });
    assert.ok(offen(r2.ort).flaeche > 0.04 && offen(r2.ort).n > 1000);
    B.schalteVerjuengungsraster(alt, false);
    assert.equal(alt.bestaende[0].bestand.verjuengungsraster, undefined);
    jahrMit(alt, z2);
  }
  // vor dem Einschalten ganz geräumt: gilt als seit dem letzten Eingriff offen
  const leer = betrieb(AUS);
  jahrMit(leer.b, leer.z, { eingriffe: [{ bestand: 'a', regel: 'kahlhieb' }] });
  B.schalteVerjuengungsraster(leer.b);
  assert.ok(Math.abs(offen(jahrMit(leer.b, leer.z).ort).flaeche - 1) < 1e-9);
});

test('Baumlagen in Kartenkoordinaten: Abfrage meldet lageBekannt false, das Jahr rechnet im Flächenmittel weiter', () => {
  const { b, z } = betrieb(AUS);
  for (const x of b.bestaende[0].bestand.baeume) { x.x += 400; x.y += 700; }
  B.schalteVerjuengungsraster(b);
  const { ort } = jahrMit(b, z, {}, { ursache: 'sturm', wo: (x) => Math.hypot(x.x - 450, x.y - 750) <= 17.84 });
  assert.deepEqual([ort.raster, ort.lageBekannt, ort.teile.length], [false, false, 1]);
});

/** Umriss einer Fläche von 100 m × 100 m mit Ecke (400, 700) im Kartengitter von 10 m. */
const UMRISS = () => {
  const zellen = Array.from({ length: 100 }, (_, i) => (70 + Math.floor(i / 10)) * 100 + 40 + (i % 10));
  return { x0: 0, y0: 0, seite: 10, spalten: 100, zellen, gewicht: zellen.map(() => 100), karte: 'karte' };
};

test('Umriss in Kartenkoordinaten: Lochhieb öffnet seine Zellen, Einwuchs liegt in Kartenkoordinaten', () => {
  const { b, z } = betrieb(AUS);
  const bestand = b.bestaende[0].bestand;
  for (const x of bestand.baeume) { x.x += 400; x.y += 700; }
  K.setzeUmriss(bestand, UMRISS());
  B.schalteVerjuengungsraster(b);
  const { fruehjahr, ort } = jahrMit(b, z, { eingriffe: [{ bestand: 'a', regel: 'lochhieb', optionen: { x: 450, y: 750, r: 17.84 } }] });
  assert.deepEqual([ort.raster, ort.lageBekannt, ort.zellenJeSeite, ort.ursprung], [true, true, 100, { x: 0, y: 0 }]);
  assert.ok(offen(fruehjahr).flaeche > 0.05, 'schon im Frühjahr offen');
  const o = offen(ort);
  assert.ok(o.flaeche > 0.05 && o.flaeche < 0.16 && o.n > 1000, `${o.flaeche} ha, ${o.n} je ha`);
  for (const t of ort.teile) for (const i of t.zellen ?? []) assert.ok(Math.hypot((i % 100) * 10 + 5 - 450, Math.floor(i / 100) * 10 + 5 - 750) < 32, 'Zelle am Ort des Lochs');
  for (let j = 0; j < 12; j++) jahrMit(b, z);
  assert.ok(bestand.baeume.every((x) => x.x >= 400 && x.x <= 500 && x.y >= 700 && x.y <= 800));
});

test('Lochhieb als Teilfläche: Licht des Bestandesinneren, der Restbestand behält sein Raster', () => {
  const lauf = (plan) => {
    const { b, z } = betrieb();
    const { l } = jahrMit(b, z, plan);
    return { b, l, orte: b.bestaende.map((x) => B.verjuengungAmOrt(b, x.id)) };
  };
  const loch = { x: 50, y: 50, r: 17.84 };
  const ganz = lauf({ eingriffe: [{ bestand: 'a', regel: 'lochhieb', optionen: loch }] });
  const geteilt = lauf({ teilflaechen: [{ bestand: 'a', neu: 'a-loch', form: 'kreis', ...loch, eingriff: { regel: 'kahlhieb' } }] });
  assert.deepEqual(geteilt.orte.map((x) => x.raster), [true, true]);
  const licht = (orte) => { const t = orte.flatMap((x) => x.teile.filter((y) => y.offen)); return t.reduce((s, y) => s + y.licht * y.flaeche, 0) / t.reduce((s, y) => s + y.flaeche, 0); };
  assert.ok(licht(ganz.orte) > 10 && licht(ganz.orte) < 35, `${licht(ganz.orte)} %`);
  assert.ok(Math.abs(licht(geteilt.orte) / licht(ganz.orte) - 1) < 0.15, `${licht(geteilt.orte)} gegen ${licht(ganz.orte)} %`);
});
