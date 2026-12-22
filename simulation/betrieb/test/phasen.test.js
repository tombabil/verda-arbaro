// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Phasen des Betriebsjahres (22.12.2026): Die Phasen einzeln aufgerufen, so wie ein Aufrufer mit laufender Zeit es
// tut (Schäden je Ursache an eigenen Tagen, Zwischenstand als JSON gespeichert und wieder geladen), ergeben über
// mehrere Jahre und Szenarien genau denselben Endzustand wie jahr() in einem Stück. Dazu Ursache je Baum,
// Regionsvorschau, Ereignistermine, Eingriff nach dem Winterwurf, Aufarbeitung nach dem Schaden, Reihenfolgefehler.

import test from 'node:test';
import assert from 'node:assert/strict';
import * as B from '../index.js';
import { SZENARIEN } from '../szenarien/index.js';
import { planFuerJahr } from '../szenarien/index.js';
import * as K from '../../kern/index.js';
import * as E from '../../ereignisse/index.js';
import { PRUEFBETRIEB, pruefplan } from './verzahnung-betrieb.js';

const text = (x) => JSON.stringify(x, (_k, v) => (typeof v === 'number' && !Number.isFinite(v) ? `#${v}` : typeof v === 'function' ? '#fn' : v));
const json = (x) => JSON.parse(JSON.stringify(x));

/**
 * Ein Jahr in Einzelphasen wie ein Aufrufer mit laufender Zeit: jede Ursache einzeln angewandt, Betrieb und Lauf
 * zwischendurch über JSON gespeichert und geladen, Frühjahr erst nach dem Sommerschaden.
 */
function jahrInPhasen(betrieb0, plan, zufall) {
  let betrieb = betrieb0;
  let lauf = B.beginneJahr(betrieb, plan, zufall);
  const speichern = () => {
    const s = json({ betrieb, lauf });
    betrieb = s.betrieb;
    lauf = s.lauf;
    lauf.plan = plan; // der Plan bleibt beim Aufrufer
  };
  const baeume = [];
  B.hiebe(betrieb, lauf);
  speichern();
  B.winterwurf(betrieb, lauf);
  baeume.push(...B.schaeden(betrieb, lauf, { ursachen: ['sturm'] }));
  speichern();
  baeume.push(...B.schaeden(betrieb, lauf, { ursachen: ['schneebruch'] }));
  B.aufarbeitung(betrieb, lauf);
  speichern();
  B.sommerwurf(betrieb, lauf);
  speichern();
  for (const u of ['borkenkaefer', 'duerre']) baeume.push(...B.schaeden(betrieb, lauf, { ursachen: [u] }));
  speichern();
  baeume.push(...B.schaeden(betrieb, lauf));
  B.aufarbeitung(betrieb, lauf);
  B.fruehjahr(betrieb, lauf);
  speichern();
  B.wachstum(betrieb, lauf);
  speichern();
  const p = B.abschluss(betrieb, lauf);
  return { betrieb, p, baeume };
}

function vergleiche(name, def, planFuer, jahre, startwert) {
  const zA = K.erzeugeZufall(startwert);
  const a = B.erzeugeBetrieb(def, zA);
  const zB = K.erzeugeZufall(startwert);
  let b = B.erzeugeBetrieb(def, zB);
  assert.equal(text(a), text(b));
  let schaden = 0;
  let baeume = 0;
  for (let t = 1; t <= jahre; t++) {
    const pa = B.jahr(a, planFuer(t), zA);
    const r = jahrInPhasen(b, planFuer(t), zB);
    b = r.betrieb;
    assert.equal(text(r.p), text(pa), `${name}, Jahr ${t}: Protokoll gleich`);
    assert.equal(text(b), text(a), `${name}, Jahr ${t}: Betrieb gleich`);
    // Ursache je Baum: Summen je Ursache gleich den Schäden des Protokolls
    const je = {};
    for (const x of r.baeume) {
      assert.ok(E.URSACHEN.includes(x.ursache), `bekannte Ursache ${x.ursache}`);
      assert.ok(x.bestand && Number.isFinite(x.id) && x.stueck > 0 && x.volumen >= 0);
      je[x.ursache] = (je[x.ursache] ?? 0) + x.volumen * x.stueck;
    }
    for (const [u, s] of Object.entries(pa.schadenJeUrsache)) {
      assert.ok(Math.abs((je[u] ?? 0) - s.volumen) <= 1e-9 * Math.max(1, s.volumen), `${name} ${t} ${u}: ${je[u]} gegen ${s.volumen}`);
    }
    schaden += pa.volumenbilanz.schaeden;
    baeume += r.baeume.length;
  }
  return { schaden, baeume };
}

test('Phasen einzeln (mit Speichern und Laden) gleich jahr() in einem Stück: Prüfbetrieb, 8 Jahre, zwei Startwerte', () => {
  for (const s of [3, 4]) {
    const r = vergleiche(`Prüfbetrieb s${s}`, PRUEFBETRIEB, pruefplan, 8, s);
    assert.ok(r.baeume > 0, 'es gab Schäden');
  }
});

test('Phasen gleich jahr(): Klimakrise ohne Aufarbeitung, mit Nonnenbekämpfung (Käfer, Dürre, Brand)', () => {
  const def = { ...PRUEFBETRIEB, grad: 'klimakrise' };
  const r = vergleiche('Klimakrise', def, (t) => ({ ...pruefplan(t), aufarbeitung: false, nonneBekaempfung: true }), 8, 11);
  assert.ok(r.schaden > 0);
});

test('Phasen gleich jahr(): Szenarien wenige-hektar und kleine-eigenjagd', () => {
  const s1 = SZENARIEN['wenige-hektar'];
  vergleiche('wenige-hektar/fichtenumbau_zaun', s1.betrieb, (t) => planFuerJahr(s1.plaene.fichtenumbau_zaun, t), 6, 2);
  const s2 = SZENARIEN['kleine-eigenjagd'];
  const r = vergleiche('kleine-eigenjagd/plenterwald', s2.betrieb, (t) => planFuerJahr(s2.plaene.plenterwald, t), 5, 1);
  assert.ok(r.baeume > 0);
});

test('vorschauRegion: dasselbe Regionsjahr wie jahr(), Betrieb unverändert', () => {
  const z = K.erzeugeZufall(5);
  const b = B.erzeugeBetrieb(PRUEFBETRIEB, z);
  for (let t = 1; t <= 4; t++) {
    const vorher = text(b);
    const strom = () => K.erzeugeZufall(B.ableiten(5, `jahr:${t}`));
    const v = B.vorschauRegion(b, strom());
    assert.equal(text(b), vorher, 'Vorschau ändert den Betrieb nicht');
    assert.equal(v.jahr, b.jahr + 1);
    const lauf = B.beginneJahr(b, pruefplan(t), strom());
    assert.equal(text(v.info), text(lauf.info), 'Vorschau gleich Regionsjahr des Laufs');
    assert.equal(text(v.region), text(b.region));
    B.beendeJahr(b, lauf);
  }
});

test('ereignistermine: ein Tag je Ursache in ihrer Phase, feste Zahl von Ziehungen, deterministisch', () => {
  const b = B.erzeugeBetrieb(PRUEFBETRIEB, K.erzeugeZufall(1));
  const lauf = B.beginneJahr(b, {}, K.erzeugeZufall(2));
  let n = 0;
  const z0 = K.erzeugeZufall(9);
  const t1 = B.ereignistermine(lauf, () => { n++; return z0(); });
  assert.equal(n, B.SCHADENSURSACHEN.length);
  assert.deepEqual(t1, B.ereignistermine(lauf, K.erzeugeZufall(9)));
  assert.deepEqual(t1.map((t) => t.ursache).sort(), [...B.SCHADENSURSACHEN].sort());
  for (const t of t1) {
    assert.equal(B.arbeitskalender.phaseAm(t.datum), t.phase, `${t.ursache} ${t.datum} in ${t.phase}`);
    assert.equal(t.phase, B.schadensphase(t.ursache, lauf.info));
  }
  for (let i = 1; i < t1.length; i++) assert.ok(t1[i - 1].jahr * 400 + t1[i - 1].tagImJahr <= t1[i].jahr * 400 + t1[i].tagImJahr, 'nach Datum sortiert');
  assert.equal(B.schadensphase('sturm'), 'winter');
  assert.equal(B.schadensphase('borkenkaefer'), 'sommer');
  assert.equal(B.schadensphase('schneebruch', { grossschnee: { typ: 'spaetfruehjahr' } }), 'fruehjahr');
  assert.equal(B.schadensphase('schneebruch', { grossschnee: { typ: 'fruehwinter' } }), 'winter');
  // Winter des Betriebsjahres J beginnt im Dezember J−1
  const sturm = t1.find((t) => t.ursache === 'sturm');
  assert.ok(sturm.jahr === lauf.jahr - 1 ? sturm.datum.slice(5, 7) === '12' : sturm.jahr === lauf.jahr);
});

test('Eingriff nach dem Winterwurf: gefällte Bäume entfallen aus den offenen Abgängen, Bilanzen gehen auf', () => {
  // Großsturm erzwingen: Region des Laufs mit Großsturm, Hieb nach dem Wurf, vor dem Anwenden
  let gefunden = false;
  for (let s = 1; s <= 40 && !gefunden; s++) {
    const b = B.erzeugeBetrieb({ ...PRUEFBETRIEB, grad: 'klimakrise' }, K.erzeugeZufall(s));
    const lauf = B.beginneJahr(b, { aufarbeitung: true }, K.erzeugeZufall(100 + s));
    B.hiebe(b, lauf);
    B.winterwurf(b, lauf);
    const LB = lauf.bestaende.find((x) => x.id === 'fichte');
    const offen = new Set(LB.offen.map((a) => a.id));
    if (!offen.size) continue;
    gefunden = true;
    const weg = B.eingriff(b, lauf, { bestand: 'fichte', regel: 'kahlhieb' });
    assert.ok(weg.length > 0);
    assert.ok(weg.some((x) => offen.has(x.id)), 'der Kahlhieb trifft Bäume mit offenem Abgang');
    const schad = B.schaeden(b, lauf, { bestaende: ['fichte'] });
    for (const x of schad) assert.ok(!weg.some((w) => w.id === x.id && w.n >= x.n), 'kein Baum fällt zweimal');
    const p = B.beendeJahr(b, lauf);
    const pb = p.bestaende.find((x) => x.id === 'fichte');
    for (const n of ['volumenbilanz', 'stammzahlbilanz', 'totholzbilanz']) {
      assert.ok(Math.abs(pb[n].rest) <= 1e-6 * Math.max(1, Math.abs(pb[n].ende)), `${n}: Rest ${pb[n].rest}`);
    }
    assert.equal(b.bestaende.find((x) => x.id === 'fichte').letzterEingriff.jahr, lauf.jahr);
  }
  assert.ok(gefunden, 'ein Lauf mit Sturmabgängen im Fichtenbestand');
});

test('Aufarbeitung nach dem Schaden entschieden: liegen lassen → Totholz, kein Schadholzverkauf', () => {
  for (const auf of [true, false]) {
    const b = B.erzeugeBetrieb({ ...PRUEFBETRIEB, grad: 'klimakrise' }, K.erzeugeZufall(7));
    const plan = { aufarbeitung: true };
    const lauf = B.beginneJahr(b, plan, K.erzeugeZufall(70));
    B.winterwurf(b, lauf);
    const liste = B.schaeden(b, lauf);
    assert.ok(liste.every((x) => x.aufgearbeitet === null), 'vor der Verbuchung offen');
    plan.aufarbeitung = auf; // Entscheidung nach dem Schadenstag
    const s = B.aufarbeitung(b, lauf);
    const p = B.beendeJahr(b, lauf);
    const schadholzHiebe = p.hiebe.filter((h) => h.schadholz);
    if (!auf) {
      assert.equal(s.schadholz, 0);
      assert.equal(schadholzHiebe.length, 0);
      assert.ok(p.totholzbilanz.eintragSchaden > 0);
    } else {
      assert.equal(s.totholz, 0);
    }
  }
});

test('Reihenfolge: Fehler bei falscher Phase, Lauf eines anderen Jahres, doppeltem Wurf', () => {
  const b = B.erzeugeBetrieb(PRUEFBETRIEB, K.erzeugeZufall(1));
  const lauf = B.beginneJahr(b, {}, K.erzeugeZufall(2));
  assert.throws(() => B.sommerwurf(b, lauf), /Winterwurf/);
  assert.throws(() => B.wachstum(b, lauf), /Winterwurf, Sommerwurf oder Frühjahr/);
  B.winterwurf(b, lauf);
  assert.throws(() => B.winterwurf(b, lauf), /schon gerechnet/);
  B.sommerwurf(b, lauf);
  B.fruehjahr(b, lauf);
  if (lauf.bestaende.some((LB) => LB.offen.length)) assert.throws(() => B.wachstum(b, lauf), /Schäden anzuwenden/);
  B.schaeden(b, lauf);
  if (lauf.bestaende.some((LB) => LB.verbucht < LB.schaden.length)) assert.throws(() => B.wachstum(b, lauf), /Aufarbeitung/);
  B.aufarbeitung(b, lauf);
  B.wachstum(b, lauf);
  assert.throws(() => B.eingriff(b, lauf, { bestand: 'buche', regel: 'hochdurchforstung' }), /nach dem Wachstum/);
  B.abschluss(b, lauf);
  assert.throws(() => B.schaeden(b, lauf), /Lauf gehört zum Jahr|abgeschlossen/);
});
