// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Prüfungen der Jagdarten (jagdarten.js) und der Kirrungsregeln (jagd.js): Randfälle, Monotonie,
// Determinismus mit Startwert, Plausibilität gegen die Kennzahlen.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as W from '../index.js';
import { eintrag } from '../parameter.js';
import { bekannteAbweichung } from '../../kern/test/hilfen.js';

const nah = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol, `${a} ≠ ${b}`);
const zwischen = (x, [a, b], text) => assert.ok(x >= a && x <= b, `${text}: ${x} nicht in [${a}, ${b}]`);
const k = (id) => eintrag(id).wert;
const sp = (id) => eintrag(id).spanne;
const mitte = (id) => { const e = eintrag(id); return e.spanne ? (e.spanne[0] + e.spanne[1]) / 2 : e.wert; };
const DU = /\b(du|Du|dein|deine)\b/;

// Gleicher Generator wie im Kern (mulberry32), lokal wie in determinismus.test.js
function zufallAus(startwert) {
  let a = startwert >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const P = W.PARAMETER;
const ABEND = { beginn: 18, dauer: 3, sonnenaufgang: 6, sonnenuntergang: 20, monat: 6, tag: 15 };

// --- Pirsch ------------------------------------------------------------------------------------------

test('Pirsch: mit neutralen Annahmen genau der Ansitz am Bezugsort', () => {
  for (const art of ['reh', 'schwarz']) {
    const e = { ...ABEND, art, dichte: P.arten[art].referenzdichte };
    const a = W.aktAnsitzErfolg(e);
    const p = W.pirschErfolg(e, { anblick: 1, erlegung: 1 });
    nah(p.pErlegung, a.pErlegung, 1e-12);
    nah(p.pAnblick, a.pAnblick, 1e-12);
  }
});

test('Pirsch: Standard bringt je Gang weniger als der Kirrungs- bzw. Kanzelansitz, Annahmen sind gekennzeichnet', () => {
  for (const art of ['reh', 'schwarz']) {
    const e = { ...ABEND, art, dichte: P.arten[art].referenzdichte };
    const a = W.aktAnsitzErfolg(e);
    const p = W.pirschErfolg(e);
    assert.ok(p.pErlegung < a.pErlegung, art);
    assert.ok(p.pAnblick > a.pAnblick, `${art}: mehr Anblick als am Ansitz`);
    assert.equal(p.jagdart, 'pirsch');
    for (const n of ['ort', 'uebertragung', 'erlegungNachAnblick']) assert.ok(p.angenommen.includes(n), n);
  }
  nah(W.JAGDARTEN_PARAMETER.pirsch.anblick, mitte('sa-pirsch-anblickfaktor'));
  nah(W.JAGDARTEN_PARAMETER.pirsch.erlegung, mitte('sa-pirsch-erlegung-nach-anblick'));
});

test('Pirsch: Randfälle und Monotonie in der Dichte', () => {
  const e = { ...ABEND, art: 'reh' };
  assert.equal(W.pirschErfolg({ ...e, dichte: 0 }).pErlegung, 0);
  assert.throws(() => W.pirschErfolg({ ...e, dichte: 5, dauer: 0 }));
  assert.throws(() => W.pirschErfolg({ ...e, dichte: 5, ort: 'kanzel' }));
  assert.throws(() => W.pirschErfolg({ ...e, art: 'rot', dichte: 5 }));
  let vorher = -1;
  for (const d of [0, 1, 3, 6, 12, 30]) {
    const p = W.pirschErfolg({ ...e, dichte: d }).pErlegung;
    assert.ok(p >= vorher && p <= 1);
    vorher = p;
  }
});

test('Pirsch: Störung zählt als mehrere Ansitze im Jagddruck', () => {
  const s = W.pirschErfolg({ ...ABEND, art: 'reh', dichte: 6 }).stoerungAlsAnsitze;
  nah(s, mitte('sa-pirsch-stoerung'));
  assert.ok(s > 1);
  assert.ok(W.aktJagddruck({ stoerungen: s }).wert < W.aktJagddruck({ stoerungen: 1 }).wert);
});

// --- Gesellschaftsjagd: Recht ------------------------------------------------------------------------

const jaeger = (n, o = {}) => Array.from({ length: n }, (_, i) => ({ name: `Jäger ${i + 1}`, schiessnachweisAlterJahre: 0.5, ...o }));
const GUT = { teilnehmer: jaeger(8), form: 'drueckjagd', wildarten: ['reh', 'schwarz'], hunde: { anzahl: 4, brauchbar: 4 } };

test('Gesellschaftsjagd erst ab mehr als vier Jägern', () => {
  const n = k('go-gesellschaftsjagd-min-teilnehmer');
  assert.equal(n, 5);
  const vier = W.gesellschaftsjagdPruefen({ ...GUT, teilnehmer: jaeger(n - 1, { schiessnachweisAlterJahre: null }), hunde: {} });
  assert.equal(vier.gesellschaftsjagd, false);
  assert.equal(vier.zulaessig, true);
  const fuenf = W.gesellschaftsjagdPruefen({ ...GUT, teilnehmer: jaeger(n) });
  assert.equal(fuenf.gesellschaftsjagd, true);
  assert.equal(fuenf.zulaessig, true, JSON.stringify(fuenf.gruende));
});

test('Gesellschaftsjagd: Schießnachweis, Jugendjagdschein, Haftpflicht', () => {
  const t = jaeger(6);
  t[0].schiessnachweisAlterJahre = null;
  t[1].schiessnachweisAlterJahre = k('go-schiessnachweis-max-alter') + 0.5;
  t[2].alter = sp('go-jugendjagdschein-alter')[0];
  t[3].haftpflichtPerson = k('go-haftpflicht-personen-min') - 1;
  const r = W.gesellschaftsjagdPruefen({ ...GUT, teilnehmer: t });
  assert.equal(r.zulaessig, false);
  const regeln = r.gruende.map((g) => g.regel);
  assert.equal(regeln.filter((x) => x === 'schiessnachweis').length, 2);
  assert.ok(regeln.includes('jugendjagdschein'));
  assert.ok(regeln.includes('haftpflicht'));
  assert.ok(r.gruende.find((g) => g.regel === 'schiessnachweis').text.includes('Jäger 1'));
  // Schießnachweis nur, wenn Wild gezielt in Bewegung gebracht wird; Schießnachweis ist keine Ordnungswidrigkeit
  const ruhig = W.gesellschaftsjagdPruefen({ ...GUT, teilnehmer: jaeger(6, { schiessnachweisAlterJahre: null }), wildInBewegung: false });
  assert.ok(!ruhig.gruende.some((g) => g.regel === 'schiessnachweis'));
  assert.equal(r.gruende.find((g) => g.regel === 'schiessnachweis').ordnungswidrigkeit, false);
});

test('Gesellschaftsjagd: Treibjagd auf Schalenwild nur auf Schwarzwild; Hunde; Überjagen; Du-Form', () => {
  const treib = W.gesellschaftsjagdPruefen({ ...GUT, form: 'treibjagd', wildarten: ['reh', 'schwarz'] });
  const g = treib.gruende.find((x) => x.regel === 'treibjagd-schalenwild');
  assert.ok(g && g.ordnungswidrigkeit && g.bussgeldMax === k('go-bussgeld-max-thjg'));
  assert.equal(W.gesellschaftsjagdPruefen({ ...GUT, form: 'treibjagd', wildarten: ['schwarz'] }).zulaessig, true);
  // auch mit wenigen Jägern verboten
  assert.equal(W.gesellschaftsjagdPruefen({ ...GUT, teilnehmer: jaeger(3), form: 'treibjagd', wildarten: ['rot'] }).zulaessig, false);
  const ohneHund = W.gesellschaftsjagdPruefen({ ...GUT, hunde: { anzahl: 2, brauchbar: 0 } });
  assert.ok(ohneHund.gruende.some((x) => x.regel === 'hunde' && x.ordnungswidrigkeit));
  const frist = k('go-ueberjagen-anzeige-vorlauf');
  const spaet = W.gesellschaftsjagdPruefen({ ...GUT, ueberjagen: { moeglich: true, anzeigeTageVorher: frist - 2, jagdenImJahr: 1 } });
  assert.ok(spaet.gruende.some((x) => x.regel === 'ueberjagen-anzeige'));
  const dritte = W.gesellschaftsjagdPruefen({ ...GUT, ueberjagen: { moeglich: true, anzeigeTageVorher: frist, jagdenImJahr: k('go-ueberjagen-max-jagden-jahr') + 1 } });
  assert.deepEqual(dritte.gruende.map((x) => x.regel), ['ueberjagen-zahl']);
  const vereinbart = W.gesellschaftsjagdPruefen({ ...GUT, ueberjagen: { moeglich: true, anzeigeTageVorher: frist, jagdenImJahr: 5, vereinbarung: true } });
  assert.equal(vereinbart.zulaessig, true);
  const ohneLeiter = W.gesellschaftsjagdPruefen({ ...GUT, jagdleiter: false });
  for (const r of [treib, ohneHund, spaet, ohneLeiter]) {
    for (const x of r.gruende) {
      assert.ok(x.text.length > 20 && x.beleg, x.regel);
      assert.match(x.text, DU, x.regel);
    }
  }
  assert.throws(() => W.gesellschaftsjagdPruefen({ ...GUT, form: 'kesseljagd' }));
});

// --- Gesellschaftsjagd: Strecke ----------------------------------------------------------------------

const DICHTE = { reh: P.arten.reh.referenzdichte, rot: P.arten.rot.referenzdichte, schwarz: P.arten.schwarz.referenzdichte };
const JAGD = { flaeche_ha: 400, dichte: DICHTE, schuetzen: 60, hunde: 18, treiber: 8 };

test('Gesellschaftsjagd: Randfälle', () => {
  assert.throws(() => W.gesellschaftsjagdStrecke({ ...JAGD, flaeche_ha: 0 }));
  assert.throws(() => W.gesellschaftsjagdStrecke({ ...JAGD, schuetzen: -1 }));
  assert.throws(() => W.gesellschaftsjagdStrecke({ ...JAGD, dichte: { reh: -1 } }));
  assert.throws(() => W.gesellschaftsjagdStrecke(JAGD, 42));
  assert.equal(W.gesellschaftsjagdStrecke({ ...JAGD, dichte: {} }).summe.erwartet, 0);
  assert.equal(W.gesellschaftsjagdStrecke({ ...JAGD, schuetzen: 0, hunde: 100 }).summe.erwartet, 0);
  assert.equal(W.gesellschaftsjagdStrecke({ ...JAGD, dauer: 0 }).summe.erwartet, 0);
  // sehr viele Schützen und Hunde: nie mehr Strecke als Wild auf der Fläche
  const viel = W.gesellschaftsjagdStrecke({ ...JAGD, schuetzen: 5000, hunde: 5000, dauer: 10 });
  for (const [art, r] of Object.entries(viel.arten)) assert.ok(r.erwartet <= r.bestand + 1e-9, art);
  // schlechte Sicht: Abbruch, keine Strecke, Grund in der Du-Form
  const nebel = W.gesellschaftsjagdStrecke({ ...JAGD, wetter: { sichtSchlecht: true } });
  assert.equal(nebel.abgebrochen, true);
  assert.equal(nebel.summe.erwartet, 0);
  assert.match(nebel.gruende[0].text, DU);
  // Damwild ohne Bezugswert: nicht gerechnet, Hinweis
  const dam = W.gesellschaftsjagdStrecke({ ...JAGD, dichte: { dam: 5 } });
  assert.equal(dam.arten.dam, undefined);
  assert.ok(dam.hinweise.some((h) => h.includes('Damwild')));
});

test('Gesellschaftsjagd: mehr Wild, Schützen, Hunde, Zeit oder Ruhe – nie weniger Strecke', () => {
  const E = (o) => W.gesellschaftsjagdStrecke({ ...JAGD, ...o }).summe.erwartet;
  const reihe = (werte, f) => {
    let vorher = -Infinity;
    for (const x of werte) {
      const y = f(x);
      assert.ok(y >= vorher - 1e-12, `${x}: ${y} < ${vorher}`);
      vorher = y;
    }
  };
  reihe([0, 0.5, 1, 2, 4, 8], (m) => E({ dichte: { reh: DICHTE.reh * m, rot: DICHTE.rot * m, schwarz: DICHTE.schwarz * m } }));
  reihe([1, 5, 20, 40, 80, 200, 1000], (s) => E({ schuetzen: s }));
  reihe([0, 4, 10, 20, 40, 100], (h) => E({ hunde: h }));
  reihe([0.5, 1, 1.5, 2, 3, 4], (t) => E({ dauer: t }));
  reihe([0, 3, 7, 14, 28, 60], (d) => E({ tageSeitLetzterJagd: d }));
  // Hunde wirken nur auf Sauen
  const ohneSau = { dichte: { reh: DICHTE.reh } };
  nah(E({ ...ohneSau, hunde: 0 }), E({ ...ohneSau, hunde: 50 }));
  // starker Regen mindert die Sauenstrecke
  assert.ok(W.gesellschaftsjagdStrecke({ ...JAGD, wetter: { starkregen: true } }).arten.schwarz.erwartet < W.gesellschaftsjagdStrecke(JAGD).arten.schwarz.erwartet);
  // Schnee mindert die Rehstrecke im Winter (Bewegungsjagdmodell)
  const winter = { monat: 12, tag: 10 };
  assert.ok(W.gesellschaftsjagdStrecke({ ...JAGD, ...winter, wetter: { schneehoehe: 10 } }).arten.reh.erwartet
    < W.gesellschaftsjagdStrecke({ ...JAGD, ...winter, wetter: { schneehoehe: 0 } }).arten.reh.erwartet);
});

test('Gesellschaftsjagd: gleicher Startwert, gleiche Strecke; Mittel der Ziehungen nahe am Erwartungswert', () => {
  const a = W.gesellschaftsjagdStrecke(JAGD, zufallAus(7));
  const b = W.gesellschaftsjagdStrecke(JAGD, zufallAus(7));
  assert.deepEqual(a, b);
  const ohne = W.gesellschaftsjagdStrecke(JAGD);
  assert.equal(ohne.summe.gezogen, undefined);
  let summe = 0;
  const n = 400;
  const z = zufallAus(11);
  for (let i = 0; i < n; i++) {
    const r = W.gesellschaftsjagdStrecke(JAGD, z);
    for (const x of Object.values(r.arten)) {
      assert.ok(Number.isInteger(x.gezogen) && x.gezogen <= Math.round(x.bestand) && x.gezogenJung <= x.gezogen);
    }
    summe += r.summe.gezogen;
  }
  zwischen(summe / n, [ohne.summe.erwartet * 0.9, ohne.summe.erwartet * 1.1], 'Mittel der Ziehungen');
});

test('Gesellschaftsjagd: Pfälzer Bezugsjagden mit gemessener Dichte werden getroffen (Eichpunkt)', () => {
  // 100 ha, Pfälzer Schützendichte, Richtwert-Hunde, Bezugsdauer, gemessene Dichten je 100 ha Wald
  const s = k('bjs-pfalz-schuetzendichte');
  const hunde = mitte('jv-drueckjagd-hunde-je-100ha-oesterreich');
  const fall = { reh: [k('bjs-pfalz-dichte-reh-2011'), sp('jv-drueckjagd-strecke-100ha-reh-rlp')],
    rot: [mitte('bjs-pfalz-dichte-rot'), sp('jv-drueckjagd-strecke-100ha-rot-rlp')],
    schwarz: [k('bjs-pfalz-dichte-schwarz-2008'), sp('bjs-pfalz-entnahme-je-jagd-schwarz').map((x) => x * k('bjs-pfalz-dichte-schwarz-2008'))] };
  for (const [art, [d, soll]] of Object.entries(fall)) {
    const r = W.gesellschaftsjagdStrecke({ flaeche_ha: 100, dichte: { [art]: d }, schuetzen: s, hunde, arten: [art] }).arten[art];
    zwischen(r.erwartet, soll, `${art} je 100 ha`);
    nah(r.erwartet / d, k(`bjs-pfalz-entnahme-je-jagd-${art}`), art === 'schwarz' ? 0.01 : 1e-9);
  }
  nah(W.gesellschaftsjagdBezug('schwarz').p, k('bjs-pfalz-entnahme-je-jagd-schwarz'));
  assert.equal(W.gesellschaftsjagdBezug('dam'), null);
});

test('Gesellschaftsjagd: Hunde mindern die Strecke nie, über Fläche und Hundezahl', () => {
  const sau = (A, hunde, s = 21) => W.gesellschaftsjagdStrecke({ flaeche_ha: A, dichte: { schwarz: 5 }, schuetzen: s, hunde, arten: ['schwarz'] }).arten.schwarz.erwartet;
  const flaechen = [50, 100, 200, 400, 600, 1000, 1700, 3000];
  for (const s of [8, 21, 60]) {
    let vorherA = -Infinity;
    for (const A of flaechen) {
      // mehr Hunde → nie weniger; mit Hunden nie weniger als ohne
      let vorherH = -Infinity;
      for (const h of [0, 1, 2, 4, 7, 10, 20, 50, 200]) {
        const x = sau(A, h, s);
        assert.ok(x >= vorherH - 1e-12, `${A} ha, ${s} Schützen, ${h} Hunde: ${x} < ${vorherH}`);
        assert.ok(x >= sau(A, 0, s) - 1e-12);
        vorherH = x;
      }
      // mehr Fläche bei gleicher Hunde- und Schützenzahl → nie weniger (früher ab rund 600 ha null)
      const x = sau(A, 7, s);
      assert.ok(x > 0 && x >= vorherA - 1e-12, `${A} ha: ${x} < ${vorherA}`);
      vorherA = x;
    }
  }
  // Beispiel des Eintrags: 21 Schützen, 7 Hunde, 5 Sauen je 100 ha
  assert.ok(sau(1000, 7) > sau(400, 7) && sau(400, 7) > sau(100, 7));
  // Obergrenze der wirksamen Hundedichte: darüber kein Zuwachs
  nah(sau(100, k('jv-hund-hunde-je-100ha-vogesen')), sau(100, 100));
  // Rehwild in der Drückjagd: Hunde ohne Wirkung; Rotwild auch in der Stöberjagd ohne Wirkung
  const reh = (o) => W.gesellschaftsjagdStrecke({ flaeche_ha: 200, dichte: { reh: 6, rot: 4 }, schuetzen: 24, ...o }).arten;
  nah(reh({ hunde: 0 }).reh.erwartet, reh({ hunde: 40 }).reh.erwartet);
  nah(reh({ hunde: 0, jagdform: 'stoeberjagd' }).rot.erwartet, reh({ hunde: 40, jagdform: 'stoeberjagd' }).rot.erwartet);
});

test('Gesellschaftsjagd: Stöberjagd auf Rehwild an Kastl geschätzt, mit Spanne; nie weniger als die Drückjagd', () => {
  const K = eintrag('sa-gj-reh-stoeberjagd').wert;
  const m = (x) => (x[0] + x[1]) / 2;
  const kastl = (d, jagdform = 'stoeberjagd') => W.gesellschaftsjagdStrecke({ flaeche_ha: m(K.flaeche_ha), dichte: { reh: d }, schuetzen: m(K.schuetzen),
    hunde: m(K.hunde), dauer: K.dauer_h, arten: ['reh'], jagdform }).arten.reh;
  const je100 = (x) => x / (m(K.flaeche_ha) / 100);
  // Mitte der geschätzten Dichte: Kastler Strecke je 100 ha genau (Eichpunkt), Spanne aus den Dichteenden
  const r = kastl(m(K.dichte_je_100ha));
  nah(je100(r.erwartet), k('bjs-kastl-rehe-je-100ha'), 1e-9);
  assert.ok(r.erwartetSpanne[0] < r.erwartet && r.erwartet < r.erwartetSpanne[1]);
  zwischen(r.erwartet, sp('bjs-kastl-rehe-je-jagd'), 'Rehe je Jagd Kastl');
  // an den Enden der Dichtespanne trifft das passende Ende der Spanne die Kastler Strecke
  nah(je100(kastl(K.dichte_je_100ha[0]).erwartetSpanne[1]), k('bjs-kastl-rehe-je-100ha'), 1e-9);
  nah(je100(kastl(K.dichte_je_100ha[1]).erwartetSpanne[0]), k('bjs-kastl-rehe-je-100ha'), 1e-9);
  // als Drückjagd gerechnet: rund zehnfach zu wenig (Befund des Eintrags, bleibt für diese Jagdform)
  bekannteAbweichung(kastl(m(K.dichte_je_100ha), 'drueckjagd').erwartet, sp('bjs-kastl-rehe-je-jagd'), [3, 6], 'Kastl als Drückjagd');
  // Stöberjagd nie unter der Drückjagd, mehr Hunde nie weniger, über der Kastler Hundedichte kein Zuwachs
  const st = (A, h) => W.gesellschaftsjagdStrecke({ flaeche_ha: A, dichte: { reh: 6 }, schuetzen: 12, hunde: h, jagdform: 'stoeberjagd' }).arten.reh.erwartet;
  const dr = (A, h) => W.gesellschaftsjagdStrecke({ flaeche_ha: A, dichte: { reh: 6 }, schuetzen: 12, hunde: h }).arten.reh.erwartet;
  for (const A of [50, 75, 100, 150, 300, 600]) {
    let vorher = -Infinity;
    for (const h of [0, 1, 2, 4, 8, 20]) {
      const x = st(A, h);
      assert.ok(x >= vorher - 1e-12 && x >= dr(A, h) - 1e-12, `${A} ha, ${h} Hunde`);
      vorher = x;
    }
    nah(st(A, 0), dr(A, 0));
  }
  nah(st(100, 20), st(100, 50));
  // Schätzung ist gekennzeichnet; unbekannte Jagdform wirft
  const h = W.gesellschaftsjagdStrecke({ flaeche_ha: 100, dichte: { reh: 6 }, schuetzen: 12, hunde: 2, jagdform: 'stoeberjagd' });
  assert.equal(h.jagdform, 'stoeberjagd');
  assert.ok(h.hinweise.some((x) => x.includes('Kastl') && x.includes('Spanne')));
  assert.ok(h.hinweise.some((x) => x.includes('kleineren Flächen')));
  assert.ok(h.arten.reh.faktoren.find((x) => x.name === 'hunde').kennungen.includes('sa-gj-reh-stoeberjagd'));
  assert.equal(W.gesellschaftsjagdStrecke({ flaeche_ha: 100, dichte: { reh: 6 }, schuetzen: 12 }).arten.reh.erwartetSpanne, undefined);
  assert.throws(() => W.gesellschaftsjagdStrecke({ flaeche_ha: 100, dichte: { reh: 6 }, schuetzen: 12, jagdform: 'kesseltreiben' }));
  assert.throws(() => W.gesellschaftsjagdStrecke({ flaeche_ha: 100, dichte: { reh: 6 }, schuetzen: 12, hunde: -1 }));
});

test('Gesellschaftsjagd: Prüfpunkte Niederösterreich und polnisches Treiben', () => {
  // Niederösterreich: Standschnaller-Jagd = Drückjagd; beim Mindestbestand darf das Modell nicht über der Strecke liegen
  for (const [A, s, h, d, ist] of [[318, 25, 8, 6.0, 1], [374, 26, 10, 6.7, 3]]) {
    const x = W.gesellschaftsjagdStrecke({ flaeche_ha: A, dichte: { reh: d }, schuetzen: s, hunde: h, arten: ['reh'] }).arten.reh.erwartet;
    zwischen(x, [ist / 4, ist], `Niederösterreich ${A} ha`);
  }
  // Polen: Bezug je Jagd (3 h), Bobeks Treiben ist ein einzelnes Treiben; Mitte im Bereich, Ende darüber
  const B = W.JAGDARTEN_PARAMETER.gesellschaftsjagd.pruefTreibenPolen;
  const hunde = mitte('jv-drueckjagd-hunde-je-100ha-oesterreich') * B.flaeche / 100;
  const sau = (o) => W.gesellschaftsjagdStrecke({ flaeche_ha: B.flaeche, dichte: { schwarz: B.dichte }, schuetzen: B.schuetzen, hunde, arten: ['schwarz'], ...o }).arten.schwarz.erwartet;
  zwischen(sau({}), sp('ja-aufwand-sauen-je-treiben-polen'), 'Sauen je Treiben, Mitte');
  const bb = eintrag('sa-gj-bezug-bobek').wert;
  bekannteAbweichung(W.gesellschaftsjagdStrecke({ flaeche_ha: bb.flaeche_ha[1], dichte: { schwarz: bb.dichte_je_km2[1] }, schuetzen: bb.schuetzen[1],
    hunde, arten: ['schwarz'] }).arten.schwarz.erwartet, sp('ja-aufwand-sauen-je-treiben-polen'), [2, 3.5], 'Sauen je Treiben, oberes Ende');
  assert.ok(sau({ dauer: 1.5 }) < sau({}));
});

test('Gesellschaftsjagd: Streckenverlauf, Jungtieranteil und Aufwand aus den Kennzahlen', () => {
  nah(W.gesellschaftsjagdDaueranteil(k('go-jagdzeit-max') / 2), k('ja-bj-streckenanteil-erste-haelfte'), 1e-12);
  nah(W.gesellschaftsjagdDaueranteil(k('go-jagdzeit-max')), 1, 1e-12);
  // zweiter Beleg (90 % der Schüsse in den ersten 2 h) auf 5 Prozentpunkte getroffen
  zwischen(W.gesellschaftsjagdDaueranteil(2), [k('jv-drueckjagd-schussanteil-erste-2h') - 0.05, k('jv-drueckjagd-schussanteil-erste-2h')], 'Anteil nach 2 h');
  nah(W.gesellschaftsjagdErholung(0), eintrag('sa-akt-jagddruck').wert.nachBewegungsjagd);
  nah(W.gesellschaftsjagdErholung(k('go-abstand-jagden-min') * 7), 1);
  const r = W.gesellschaftsjagdStrecke(JAGD);
  nah(r.arten.reh.jung / r.arten.reh.erwartet, k('jv-drueckjagd-reh-kitzanteil-baysf'));
  nah(r.arten.schwarz.jung / r.arten.schwarz.erwartet, k('jv-drueckjagd-schwarz-frischlingsanteil-baysf'));
  assert.equal(r.aufwand.teilnehmer, JAGD.schuetzen + JAGD.treiber);
  nah(r.aufwand.stunden, k('nhb-bj-jagdleitung-ohne-standkontrolle') + JAGD.schuetzen * k('ja-bj-standkontrolle-je-stand') / 60
    + (JAGD.schuetzen + JAGD.treiber) * (k('go-anstellen-dauer') / 60 + k('go-jagdzeit-max')));
  nah(r.risiken.hundVerletzungen, JAGD.hunde * k('jv-hund-verletzung-je-einsatz-sw'));
  nah(r.risiken.schuesse, r.summe.erwartet * k('jv-drueckjagd-schuesse-je-stueck'));
  assert.equal(r.stoerung.jagddruck.tageSeitBewegungsjagd, 0);
  nah(r.stoerung.flucht.schwarz.rueckkehrH, k('wi-flucht-schwarzwild-drueckjagd-rueckkehr'));
  assert.equal(W.gesellschaftsjagdStrecke({ ...JAGD, dichte: { reh: 5 } }).risiken.hundVerletzungen, 0);
  // nach der Jagd sinkt der Ansitzerfolg (Kopplung über aktJagddruck)
  const e = { ...ABEND, art: 'reh', dichte: 6 };
  assert.ok(W.aktAnsitzErfolg({ ...e, jagddruck: r.stoerung.jagddruck }).pErlegung < W.aktAnsitzErfolg(e).pErlegung);
});

test('Gesellschaftsjagd: Plausibilität gegen Thüringer und Böblinger Werte', () => {
  // Typische Thüringer Jagd: 500 ha, Richtwert-Standdichte, Referenzdichten; Oberhof 14,9 Stück je Jagd
  // (Fläche dort unbekannt) → Toleranz Faktor 3
  const s = mitte('jv-drueckjagd-staende-je-100ha-richtwert') * 5;
  const th = W.gesellschaftsjagdStrecke({ flaeche_ha: 500, dichte: DICHTE, schuetzen: s, hunde: 22, treiber: 10 });
  const oberhof = k('jagd-drueckjagd-strecke-oberhof');
  zwischen(th.summe.erwartet, [oberhof / 3, oberhof * 3], 'Strecke je Jagd gegen Oberhof');
  // Böblinger Jagden: 400–1.700 ha, 21 Schützen, 9 Treiber, 7 Hunde, 5 Sauen (bjs-boeblingen-sauen-je-schuetze);
  // Dichte nicht gemessen. Bei der Mitte der polnischen Dichten Faktor 2 um den Messwert, bei Pfälzer Dichte darunter.
  const n = k('jv-drueckjagd-schuetzen-je-jagd-boeblingen');
  const soll = k('bjs-boeblingen-sauen-je-schuetze');
  const B = W.JAGDARTEN_PARAMETER.gesellschaftsjagd.pruefTreibenPolen;
  const boe = (A, d) => W.gesellschaftsjagdStrecke({ flaeche_ha: A, dichte: { schwarz: d }, schuetzen: n, treiber: 9, hunde: 7, arten: ['schwarz'] });
  for (const A of [400, 1000, 1700]) {
    zwischen(boe(A, B.dichte).summe.erwartet / n, [soll / 2, soll * 2], `Sauen je Schütze bei ${A} ha`);
    bekannteAbweichung(boe(A, k('bjs-pfalz-dichte-schwarz-2008')).summe.erwartet / n, [soll / 2, soll * 2], [0.07, 0.12], `Sauen je Schütze bei ${A} ha, Pfälzer Dichte`);
  }
  // Stunden je Sau (Vorbereitung 35 h voll eingerechnet): über den Böblinger Werten
  bekannteAbweichung(boe(1000, B.dichte).stundenJeStueck, [k('jv-drueckjagd-stunden-je-sau-bw-befragung'), k('jv-drueckjagd-stunden-je-sau-boeblingen')], [21, 60],
    'Stunden je Sau (Böblingen, 1.000 ha)');
});

// --- Niederwild-Treibjagd ----------------------------------------------------------------------------

const TH2024 = { fruehjahr: k('wa-feldhase-dichte-referenz-th-fruehjahr-2024'), herbst: k('wa-feldhase-dichte-referenz-th-herbst-2024') };

test('Feldhase: Thüringer Beispielrechnung 2024 nach den drei Regeln', () => {
  zwischen(W.feldhaseHoechststrecke(TH2024, 'hessen').grenze, [k('tn-th-hessenregel-2024') - 0.05, k('tn-th-hessenregel-2024') + 0.05], 'Hessenregel');
  for (const regel of ['niedersachsen', 'wissenschaft']) {
    const r = W.feldhaseHoechststrecke(TH2024, regel);
    assert.equal(r.grenze, 0, regel);
    assert.equal(r.bejagbar, false, regel);
    assert.match(r.text, DU, regel);
  }
  assert.throws(() => W.feldhaseHoechststrecke(TH2024, 'bayern'));
  assert.throws(() => W.feldhaseHoechststrecke({ fruehjahr: -1, herbst: 3 }));
});

test('Feldhase: Stufen der Regeln', () => {
  const sb = (f) => W.feldhaseHoechststrecke({ fruehjahr: f, herbst: 2 * f }, 'wissenschaft').grenze / (2 * f);
  nah(sb(k('tn-sb-schwelle-fruehjahr')), k('tn-sb-entnahme-5'));
  nah(sb(k('tn-sb-entnahme-10-dichte')), eintrag('sa-tn-sb-stufen').wert.stufen[0]);
  nah(sb(k('tn-sb-entnahme-15-dichte')), eintrag('sa-tn-sb-stufen').wert.stufen[1]);
  assert.equal(W.feldhaseHoechststrecke({ fruehjahr: 5, herbst: k('tn-he-schwelle-herbst') - 0.1 }, 'hessen').grenze, 0);
  nah(W.feldhaseHoechststrecke({ fruehjahr: 4, herbst: 8 }, 'hessen').grenze, 4 * k('tn-he-entnahme-3-10-zuwachs'));
  nah(W.feldhaseHoechststrecke({ fruehjahr: 30, herbst: 20 }, 'hessen').grenze, 20 * k('tn-he-entnahme-ueber10-ohne-zuwachs'));
  nah(W.feldhaseHoechststrecke({ fruehjahr: 20, herbst: 40 }, 'niedersachsen').grenze, 40 - 20 - 40 * k('tn-ljn-wintersterblichkeit'));
});

test('Niederwild-Treibjagd: nicht verboten, aber als nicht nachhaltig gekennzeichnet', () => {
  const r = W.treibjagdNiederwild({ offenland_ha: 300, feldhase: TH2024, schuetzen: 12 });
  assert.ok(r.feldhase.erwartet > 0);
  assert.equal(r.feldhase.nachhaltig, false);
  assert.equal(r.feldhase.bejagbar, false);
  assert.match(r.feldhase.text, DU);
  // bei hohem Besatz und wenigen Schützen nachhaltig
  const gut = W.treibjagdNiederwild({ offenland_ha: 300, feldhase: { fruehjahr: 50, herbst: 80 }, schuetzen: 3 });
  assert.equal(gut.feldhase.nachhaltig, true);
  // Rebhuhn in Thüringen unter der Schwelle
  const rh = W.treibjagdNiederwild({ offenland_ha: 300, feldhase: TH2024, schuetzen: 12, rebhuhn: { paareFruehjahr: k('wa-rebhuhn-paardichte-th-2021') } });
  assert.equal(rh.rebhuhn.bejagbar, false);
  assert.match(rh.rebhuhn.text, /Rebhuhn/);
});

test('Niederwild-Treibjagd: Monotonie, Deckel, Kessel, Determinismus, Randfälle', () => {
  const E = (o) => W.treibjagdNiederwild({ offenland_ha: 300, feldhase: { fruehjahr: 20, herbst: 35 }, schuetzen: 10, ...o }).feldhase.erwartet;
  let vorher = -1;
  for (const s of [0, 1, 5, 10, 20, 50, 500]) { const x = E({ schuetzen: s }); assert.ok(x >= vorher); vorher = x; }
  vorher = -1;
  for (const h of [0, 5, 20, 40, 100]) { const x = E({ feldhase: { fruehjahr: h / 2, herbst: h } }); assert.ok(x >= vorher); vorher = x; }
  // nie mehr Strecke als Hasen da sind
  const r = W.treibjagdNiederwild({ offenland_ha: 300, feldhase: { fruehjahr: 20, herbst: 35 }, schuetzen: 500 });
  nah(r.feldhase.erwartet, r.feldhase.besatz);
  // Bezugsdichte: 2 Stück je Schütze
  nah(E({ feldhase: { fruehjahr: 20, herbst: k('tn-he-hase-herbst-2024') }, schuetzen: 1 }), k('tn-strecke-je-gast'));
  // Kessel: rund 79 ha, Hinweis auf zu wenige Teilnehmer
  const kessel = W.treibjagdNiederwild({ offenland_ha: 300, feldhase: TH2024, schuetzen: 20, treiber: 10, form: 'kessel' });
  zwischen(kessel.feldhase.flaeche_ha, [78, 79], 'Kesselfläche');
  assert.ok(kessel.hinweise.some((h) => h.includes(String(k('tn-gross-treiben-teilnehmer')))));
  // Determinismus
  const e = { offenland_ha: 300, feldhase: { fruehjahr: 20, herbst: 35 }, schuetzen: 10 };
  assert.deepEqual(W.treibjagdNiederwild(e, zufallAus(3)), W.treibjagdNiederwild(e, zufallAus(3)));
  assert.ok(W.treibjagdNiederwild(e, zufallAus(3)).feldhase.gezogen <= Math.round(r.feldhase.besatz));
  assert.throws(() => W.treibjagdNiederwild({ ...e, offenland_ha: 0 }));
  assert.throws(() => W.treibjagdNiederwild({ ...e, form: 'boehmisch' }));
  assert.throws(() => W.treibjagdNiederwild({ ...e, regel: 'bayern' }));
});

// --- Kirrung -----------------------------------------------------------------------------------------

test('Kirrung: Höchstzahl, Abstand, Mengen, Schutzgebiete', () => {
  const n = k('jv-kirrung-anzahl-erste-150ha');
  assert.equal(W.kirrungenZulaessig(0), 0);
  assert.equal(W.kirrungenZulaessig(10), n);
  assert.equal(W.kirrungenZulaessig(150), n);
  assert.equal(W.kirrungenZulaessig(299), n);
  assert.equal(W.kirrungenZulaessig(300), n + 1);
  assert.equal(W.kirrungenZulaessig(450), n + 2);
  assert.equal(W.pruefeKirrung({ flaeche_ha: 300, anzahl: 3, abstaendeGrenzeM: [150, 300, 100], getreideKgTag: 1 }).zulaessig, true);
  const r = W.pruefeKirrung({ flaeche_ha: 200, anzahl: 3, abstaendeGrenzeM: [k('jv-kirrung-abstand-grenze') - 1], getreideKgTag: 2,
    andereKg: k('jv-kirrung-andere-max') + 1, schutzgebiet: true });
  assert.deepEqual(r.gruende.map((g) => g.regel), ['anzahl', 'abstand', 'getreide', 'menge', 'schutzgebiet']);
  for (const g of r.gruende.filter((x) => x.regel !== 'abstand' && x.regel !== 'menge')) assert.match(g.text, DU, g.regel);
});
