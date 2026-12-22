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

test('Gesellschaftsjagd: Bezugsjagden werden getroffen (polnische Treiben, Pfälzer Strecke je 100 ha)', () => {
  const B = eintrag('sa-gj-bezug-bobek').wert;
  const flaeche = (B.flaeche_ha[0] + B.flaeche_ha[1]) / 2;
  const schuetzen = (B.schuetzen[0] + B.schuetzen[1]) / 2;
  const hunde = mitte('jv-drueckjagd-hunde-je-100ha-oesterreich') * flaeche / 100;
  const sau = (d) => W.gesellschaftsjagdStrecke({ flaeche_ha: flaeche, dichte: { schwarz: d }, schuetzen, hunde, arten: ['schwarz'] }).arten.schwarz.erwartet;
  nah(sau((B.dichte_je_km2[0] + B.dichte_je_km2[1]) / 2), mitte('ja-aufwand-sauen-je-treiben-polen'), 1e-9);
  for (const d of B.dichte_je_km2) zwischen(sau(d), sp('ja-aufwand-sauen-je-treiben-polen'), `Sauen je Treiben bei ${d}/km²`);
  // Reh und Rotwild: Strecke je 100 ha bei Referenzdichte, Richtwert-Standdichte und Bezugsdauer
  const s = mitte('jv-drueckjagd-staende-je-100ha-richtwert');
  for (const art of ['reh', 'rot']) {
    const r = W.gesellschaftsjagdStrecke({ flaeche_ha: 100, dichte: { [art]: P.arten[art].referenzdichte }, schuetzen: s, arten: [art] });
    zwischen(r.arten[art].erwartet, sp(`jv-drueckjagd-strecke-100ha-${art}-rlp`), `${art} je 100 ha`);
  }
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
  nah(r.aufwand.stunden, k('ja-bj-vorbereitung-jagdleitung') + JAGD.schuetzen * k('ja-bj-standkontrolle-je-stand') / 60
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

test('Gesellschaftsjagd: Plausibilität gegen Thüringer und Böblinger Werte (bekannte Abweichungen)', () => {
  // Typische Thüringer Jagd: 500 ha, Richtwert-Standdichte, Referenzdichten; Oberhof 14,9 Stück je Jagd
  // (Fläche dort unbekannt) → Toleranz Faktor 3
  const s = mitte('jv-drueckjagd-staende-je-100ha-richtwert') * 5;
  const th = W.gesellschaftsjagdStrecke({ flaeche_ha: 500, dichte: DICHTE, schuetzen: s, hunde: 22, treiber: 10 });
  const oberhof = k('jagd-drueckjagd-strecke-oberhof');
  zwischen(th.summe.erwartet, [oberhof / 3, oberhof * 3], 'Strecke je Jagd gegen Oberhof');
  // Böblinger Jagd (21 Schützen, 9 Treiber, 7 Hunde; Fläche unbekannt, hier 140 ha = Richtwert-Standdichte)
  // bei mittlerer Dichte der polnischen Treiben: Strecke je Schütze unter dem Schätzwert 0,1–0,5
  const B = eintrag('sa-gj-bezug-bobek').wert;
  const sau = W.gesellschaftsjagdStrecke({ flaeche_ha: 140, dichte: { schwarz: (B.dichte_je_km2[0] + B.dichte_je_km2[1]) / 2 },
    schuetzen: k('jv-drueckjagd-schuetzen-je-jagd-boeblingen'), treiber: 9, hunde: 7, arten: ['schwarz'] });
  bekannteAbweichung(sau.summe.erwartet / k('jv-drueckjagd-schuetzen-je-jagd-boeblingen'), sp('ja-bj-strecke-je-schuetze'), [0.05, 0.1],
    'Sauen je Schütze (Böblingen)');
  bekannteAbweichung(sau.stundenJeStueck, [k('jv-drueckjagd-stunden-je-sau-bw-befragung'), k('jv-drueckjagd-stunden-je-sau-boeblingen')], [60, 120],
    'Stunden je Sau (Böblingen)');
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
