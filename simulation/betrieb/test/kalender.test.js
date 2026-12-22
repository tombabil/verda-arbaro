// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Arbeitskalender: Kalenderrechnung, Fenster und Sperren nach Höhenstufe, Jagdzeiten, Fristen, Arbeitswetter,
// Dauer der Arbeiten mit Herkunft, Planprüfung. Erwartete Termine werden aus der Kalendertabelle gelesen, nicht
// abgeschrieben.

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as KA from '../kalender.js';
import { ARBEITEN, JAGDZEITEN } from '../arbeiten.js';
import { kennzahl, gibtEs, wertVon, spanneVon } from '../kalenderdaten.js';
import ANNAHMEN from '../annahmen.json' with { type: 'json' };
import { darfArbeit as ausIndex, arbeitskalender } from '../index.js';

const sperren = (r) => r.gruende.filter((g) => g.art === 'sperre');
const hat = (r, kennung) => r.gruende.some((g) => g.kennung === kennung || (g.kennungen || []).includes(kennung));

test('Kalenderrechnung: Schaltjahre, Tag im Jahr, Jahreswechsel', () => {
  assert.equal(KA.istSchaltjahr(2024), true);
  assert.equal(KA.istSchaltjahr(2027), false);
  assert.equal(KA.istSchaltjahr(1900), false);
  assert.equal(KA.istSchaltjahr(2000), true);
  assert.equal(KA.tageImJahr(2028), 366);
  assert.equal(KA.tageImJahr(null), 365);
  assert.equal(KA.datum('03-01').tagImJahr, 60);
  assert.equal(KA.datum('2028-03-01').tagImJahr, 61);
  assert.deepEqual(KA.datum(60, 2028), { jahr: 2028, monat: 2, tag: 29, tagImJahr: 60, mmtt: '02-29' });
  assert.equal(KA.datum(365, 2027).mmtt, '12-31');
  assert.equal(KA.datum({ jahr: 2027, monat: 12, tag: 31 }).tagImJahr, 365);
  assert.equal(KA.naechsterTag('2028-02-28').mmtt, '02-29');
  assert.equal(KA.naechsterTag('2027-02-28').mmtt, '03-01');
  const neu = KA.naechsterTag('2027-12-31');
  assert.equal(neu.jahr, 2028);
  assert.equal(neu.tagImJahr, 1);
  assert.equal(KA.naechsterTag('12-31').jahr, null);
  assert.throws(() => KA.datum('2027-02-29'));
  assert.throws(() => KA.datum(366, 2027));
  // Rundreise über ein Schaltjahr
  for (let t = 1; t <= 366; t++) assert.equal(KA.datum(KA.datum(t, 2028).mmtt, 2028).tagImJahr, t);
});

test('Kalendertabelle zählt im Normaljahr; frueh/spaet und ueber_jahreswechsel stimmen', () => {
  assert.deepEqual(KA.pruefeKalendertabelle(), []);
});

test('Fenster über den Jahreswechsel und Monatsende im Schaltjahr', () => {
  const f = { von: '10-01', bis: '02-28' };
  assert.equal(KA.imFenster(f, '12-24'), true);
  assert.equal(KA.imFenster(f, '01-15'), true);
  assert.equal(KA.imFenster(f, '2028-02-29'), true);
  assert.equal(KA.imFenster(f, '03-01'), false);
  assert.equal(KA.imFenster({ von: '03-01', bis: '09-30' }, '09-30'), true);
  assert.equal(KA.imFenster({ von: '03-01', bis: '09-30' }, '10-01'), false);
});

test('Höhenstufen: Kern, Kalender und Meter', () => {
  assert.equal(KA.kalenderstufe('planar_kollin'), 'becken');
  assert.equal(KA.kalenderstufe('submontan'), 'huegelland');
  assert.equal(KA.kalenderstufe('montan'), 'kammlage');
  assert.equal(KA.kalenderstufe('kammlage'), 'kammlage');
  assert.equal(KA.kalenderstufe(170), 'becken');
  assert.equal(KA.kalenderstufe(450), 'huegelland');
  assert.equal(KA.kalenderstufe(845), 'kammlage');
  assert.throws(() => KA.kalenderstufe('alpin'));
});

test('Pflanzung wurzelnackt: Fenster fachlich, Frost und Trockenheit sperren, Natur nur Hinweis', () => {
  const sommer = KA.darfArbeit('pflanzung_wurzelnackt', '07-01', 'submontan');
  assert.equal(sommer.erlaubt, false);
  assert.equal(sperren(sommer)[0].bindung, 'fachlich');
  assert.equal(KA.darfArbeit('pflanzung_wurzelnackt', '03-15', 'submontan').erlaubt, true);
  assert.equal(KA.darfArbeit('pflanzung_wurzelnackt', '11-02', 'submontan').erlaubt, true);
  const frost = KA.darfArbeit('pflanzung_wurzelnackt', '2027-03-15', 'montan', { bodenfrost: true });
  assert.equal(frost.erlaubt, false);
  assert.equal(KA.darfArbeit('pflanzung_wurzelnackt', '03-15', 'submontan', { trockenperiode: true }).erlaubt, false);
  // Schneedecke in der Kammlage bis in den Mai möglich: nur Hinweis
  const schnee = KA.darfArbeit('pflanzung_wurzelnackt', '04-20', 'montan', {});
  assert.equal(schnee.erlaubt, true);
  assert.ok(hat(schnee, 'kal-schneedecke-kammlage'));
  assert.ok(!hat(KA.darfArbeit('pflanzung_wurzelnackt', '04-20', 'planar_kollin', {}), 'kal-schneedecke-becken'));
  // nasser bindiger Boden
  const nass = KA.darfArbeit('pflanzung_wurzelnackt', '03-15', 'submontan', { saugspannung: wertVon('tw-bef-saugspannung-gesaettigt') - 1 }, { bodenart: 'ton' });
  assert.equal(nass.erlaubt, false);
  const nassSand = KA.darfArbeit('pflanzung_wurzelnackt', '03-15', 'submontan', { saugspannung: wertVon('tw-bef-saugspannung-gesaettigt') - 1 }, { bodenart: 'sand' });
  assert.equal(nassSand.erlaubt, true);
});

test('Container: Fenster nur Empfehlung', () => {
  const r = KA.darfArbeit('pflanzung_container', '03-15', 'submontan');
  assert.equal(r.erlaubt, true);
  assert.ok(r.gruende.some((g) => g.bindung === 'empfehlung'));
});

test('Horstschutz: Zeit und Radius nach Art, Freistellverbot ganzjährig', () => {
  const ss = KA.zeile('kal-horstschutz-wanderfalke-schwarzstorch-kranich');
  const r300 = wertVon('rth-natg-horst-stoerradius-adler-schwarzstorch');
  const r100 = wertVon('rth-natg-horst-stoerradius');
  const tagIn = ss.frueh;
  assert.equal(KA.darfArbeit('holzernte_motormanuell', tagIn, 'submontan', null, { horste: [{ art: 'schwarzstorch', abstand: r300 - 50 }] }).erlaubt, false);
  assert.equal(KA.darfArbeit('holzernte_motormanuell', tagIn, 'submontan', null, { horste: [{ art: 'schwarzstorch', abstand: r300 + 50 }] }).erlaubt, true);
  assert.equal(KA.darfArbeit('holzernte_motormanuell', '05-01', 'submontan', null, { horste: [{ art: 'rotmilan', abstand: r100 + 50 }] }).erlaubt, true);
  assert.equal(KA.darfArbeit('holzernte_motormanuell', '05-01', 'submontan', null, { horste: [{ art: 'rotmilan', abstand: r100 - 50 }] }).erlaubt, false);
  // außerhalb der Schutzzeit erlaubt, aber nicht freistellen
  assert.equal(KA.darfArbeit('holzernte_motormanuell', '11-15', 'submontan', null, { horste: [{ art: 'schwarzstorch', abstand: 50 }] }).erlaubt, true);
  const frei = KA.darfArbeit('holzernte_motormanuell', '11-15', 'submontan', null, { horste: [{ art: 'schwarzstorch', abstand: 50 }], freistellung: true });
  assert.equal(frei.erlaubt, false);
  assert.ok(hat(frei, 'rth-natg-horst-freistellverbot-radius'));
});

test('Gehölzschnitt außerhalb des Waldes (§ 39 Abs. 5 BNatSchG)', () => {
  const z = KA.zeile('kal-verbot-gehoelzschnitt');
  assert.equal(KA.darfArbeit('hecke_auf_stock', z.frueh, 'planar_kollin').erlaubt, false);
  assert.equal(KA.darfArbeit('hecke_auf_stock', z.spaet, 'planar_kollin').erlaubt, false);
  assert.equal(KA.darfArbeit('hecke_auf_stock', '2028-02-29', 'planar_kollin').erlaubt, true);
  assert.equal(KA.darfArbeit('hecke_auf_stock', '10-01', 'planar_kollin').erlaubt, true);
  assert.equal(KA.darfArbeit('roehricht_schneiden', '06-01', 'planar_kollin').erlaubt, false);
});

test('Natura 2000 und Staatswald: Verjüngungsnutzung gesperrt, Staatswald nur Hinweis', () => {
  const k = { vogelschutzgebiet: true, verjuengungsnutzung: true };
  assert.equal(KA.darfArbeit('holzernte_motormanuell', '04-01', 'submontan', null, k).erlaubt, false);
  assert.equal(KA.darfArbeit('holzernte_motormanuell', '04-01', 'submontan', null, { vogelschutzgebiet: true }).erlaubt, true);
  const sw = KA.darfArbeit('holzernte_motormanuell', '04-01', 'submontan', null, { vogelschutzgebiet: true, staatswald: true });
  assert.equal(sw.erlaubt, true);
  assert.ok(hat(sw, 'kal-staatswald-vsg-holzernte'));
});

test('Jagdzeiten: befristete Rehwildregel, Gesellschaftsjagd, ganzjährig, Notzeit', () => {
  assert.equal(KA.darfArbeit('jagd', '2026-04-10', 'submontan', null, { wildart: 'rehbock' }).erlaubt, true);
  assert.equal(KA.darfArbeit('jagd', '2027-04-10', 'submontan', null, { wildart: 'rehbock' }).erlaubt, false);
  assert.equal(KA.darfArbeit('jagd', '04-10', 'submontan', null, { wildart: 'rehbock' }).erlaubt, false);
  assert.equal(KA.darfArbeit('jagd', '05-01', 'submontan', null, { wildart: 'rehbock' }).erlaubt, true);
  assert.equal(KA.darfArbeit('jagd', '12-01', 'submontan', null, { wildart: 'rehbock' }).erlaubt, false);
  assert.equal(KA.darfArbeit('bewegungsjagd', '12-01', 'submontan', null, { wildart: 'rehbock' }).erlaubt, true);
  assert.equal(KA.darfArbeit('jagd', '06-01', 'submontan', null, { wildart: 'schwarzwild_uebrige' }).erlaubt, true);
  assert.equal(KA.darfArbeit('jagd', '06-01', 'submontan', null, { wildart: 'bache' }).erlaubt, false);
  assert.equal(KA.darfArbeit('jagd', '12-01', 'submontan', null, { wildart: 'rotwild', notzeit: true }).erlaubt, false);
  const setz = KA.darfArbeit('jagd', '06-01', 'submontan', null, { wildart: 'rotwild_schmal' });
  assert.equal(setz.erlaubt, false); // Schmaltiere erst ab 16.6.
  const setz2 = KA.darfArbeit('jagd', '06-05', 'submontan', null, { wildart: 'reh_ricke_kitz' });
  assert.ok(hat(setz2, 'kal-setzzeit-rehwild'));
  assert.equal(KA.darfArbeit('fuetterung_rotwild', '02-01', 'montan').erlaubt, true);
  assert.equal(KA.darfArbeit('fuetterung_rotwild', '12-10', 'montan').erlaubt, false);
  assert.equal(KA.darfArbeit('fuetterung_rotwild', '12-10', 'montan', null, { notzeit: true }).erlaubt, true);
  assert.equal(KA.darfArbeit('jagd', '12-01', 'submontan').gruende[0].art, 'fehlt');
});

test('Befahrbarkeit: Frost, Schnee, Saugspannung, Wartezeit nach Regen, unbestimmt', () => {
  const frost = wertVon('tw-bef-frost-tiefe-tragfaehig');
  const schnee = wertVon('tw-bef-schnee-tragfaehig');
  assert.equal(KA.befahrbarkeit({ frosttiefe: frost }).zustand, 'befahrbar');
  assert.equal(KA.befahrbarkeit({ frosttiefe: frost - 1, saugspannung: 5 }).zustand, 'gesperrt');
  assert.equal(KA.befahrbarkeit({ schneehoehe: schnee }).zustand, 'befahrbar');
  assert.equal(KA.befahrbarkeit({ saugspannung: wertVon('tw-bef-saugspannung-trocken') }).zustand, 'befahrbar');
  assert.equal(KA.befahrbarkeit({ saugspannung: 15 }).zustand, 'mit_vorsicht');
  assert.equal(KA.befahrbarkeit({ saugspannung: wertVon('tw-bef-saugspannung-nicht-befahren') - 1 }).zustand, 'gesperrt');
  const sand = wertVon('tw-bef-wartezeit-sand');
  assert.equal(KA.befahrbarkeit({ tageSeitRegen: sand - 1 }, { bodenart: 'sand' }).zustand, 'gesperrt');
  assert.equal(KA.befahrbarkeit({ tageSeitRegen: sand }, { bodenart: 'sand' }).zustand, 'befahrbar');
  const lehm = spanneVon('tw-bef-wartezeit-lehm-schluff');
  assert.equal(KA.befahrbarkeit({ tageSeitRegen: lehm[0] }, { bodenart: 'lehm_schluff' }).zustand, 'gesperrt'); // Mitte der Spanne
  assert.equal(KA.befahrbarkeit({}).zustand, 'unbestimmt');
  assert.equal(KA.befahrbarkeit({ frosttiefe: frost, einsinktiefe: wertVon('tw-bef-abbruch-einsinktiefe-th') + 1 }).zustand, 'gesperrt');
  assert.ok(KA.befahrbarkeit({ saugspannung: 30, spurtiefe: wertVon('tw-bef-spurtyp3-mindesttiefe') }).gruende.some((g) => g.kennung === 'tw-bef-spurtyp3-mindesttiefe'));
  assert.throws(() => KA.befahrbarkeit({ tageSeitRegen: 3 }, { bodenart: 'moor' }));
  // Schnee isoliert: Hinweis
  const iso = KA.befahrbarkeit({ schneehoehe: wertVon('tw-bef-schnee-isoliert-th'), frosttiefe: 0 });
  assert.ok(iso.gruende.some((g) => g.kennung === 'tw-bef-schnee-isoliert-th'));
  // über darfArbeit
  const h = KA.darfArbeit('holzernte_harvester', '01-15', 'submontan', { saugspannung: 5 });
  assert.equal(h.erlaubt, false);
  assert.equal(KA.darfArbeit('holzernte_harvester', '01-15', 'submontan', { frosttiefe: frost + 5 }).erlaubt, true);
});

test('Arbeitsruhe: Wind, Sicht, Gewitter, Besteigen', () => {
  const fs6 = wertVon('tw-as-wind-faellstopp-bft');
  assert.equal(KA.darfArbeit('holzernte_motormanuell', '01-15', 'submontan', { boeBft: fs6 - 1 }).erlaubt, true);
  const wind = KA.darfArbeit('holzernte_motormanuell', '01-15', 'submontan', { boeBft: fs6 });
  assert.equal(wind.erlaubt, false);
  assert.equal(sperren(wind)[0].bindung, 'schaetzung');
  // Harvester: Fällregel nicht, aber Sturm ab Stufe II
  assert.equal(KA.darfArbeit('holzernte_harvester', '01-15', 'submontan', { boeBft: fs6, frosttiefe: 30 }).erlaubt, true);
  assert.equal(KA.darfArbeit('holzernte_harvester', '01-15', 'submontan', { boeBft: spanneVon('tw-as-wind-asr-stufe-2-bft')[0], frosttiefe: 30 }).erlaubt, false);
  assert.equal(KA.darfArbeit('holzernte_motormanuell', '01-15', 'submontan', { sichtbehinderung: true }).erlaubt, false);
  assert.equal(KA.darfArbeit('auszeichnen', '01-15', 'submontan', { gewitter: true }).erlaubt, false);
  assert.equal(KA.darfArbeit('wertaestung_nadelholz', '01-15', 'submontan', { raureif: true }).erlaubt, false);
  assert.equal(KA.darfArbeit('bewegungsjagd', '2027-11-15', 'submontan', { sichtbehinderung: true }, { wildart: 'reh_ricke_kitz' }).erlaubt, false);
  assert.equal(KA.darfArbeit('jagd', '2027-11-15', 'submontan', { sichtbehinderung: true }, { wildart: 'reh_ricke_kitz' }).erlaubt, true);
  const wbi = KA.darfArbeit('auszeichnen', '07-15', 'submontan', { wbi: wertVon('tw-waldsperrung-ab-wbi-stufe-th') });
  assert.ok(hat(wbi, 'tw-waldsperrung-ab-wbi-stufe-th'));
});

test('Käferkontrolle beginnt je Höhenstufe am frühesten Schwärmbeginn', () => {
  for (const [kern, stufe] of [['planar_kollin', 'becken'], ['submontan', 'huegelland'], ['montan', 'kammlage']]) {
    const r = KA.naechstesFenster('kaeferkontrolle', '2027-01-01', kern, {}, { imFenster: true });
    assert.equal(r.von.mmtt, KA.zeile(`kal-buchdrucker-schwaermbeginn-${stufe}`).frueh);
    assert.equal(r.bis.mmtt, KA.zeile('kal-arbeit-kaeferkontrolle').spaet);
  }
});

test('Nächstes Fenster: wurzelnackt im Herbst, über den Jahreswechsel, ganzjährig', () => {
  const r = KA.naechstesFenster('pflanzung_wurzelnackt', '2027-06-01', 'montan');
  assert.equal(r.von.mmtt, KA.zeile('kal-arbeit-pflanzung-herbst-wurzelnackt').frueh);
  assert.equal(r.bis.mmtt, KA.zeile('kal-arbeit-pflanzung-herbst-wurzelnackt').spaet);
  const w = KA.naechstesFenster('pflanzung_wurzelnackt', '2027-12-01', 'montan');
  assert.equal(w.von.jahr, 2028);
  assert.equal(w.von.mmtt, '03-01');
  const g = KA.naechstesFenster('auszeichnen', '2027-06-01', 'montan');
  assert.equal(g.ganzjaehrig, true);
  const hecke = KA.naechstesFenster('hecke_auf_stock', '2028-05-01', 'becken');
  assert.equal(hecke.von.mmtt, '10-01');
  assert.equal(hecke.bis.jahr, 2029);
  assert.equal(hecke.bis.mmtt, '02-28');
});

test('Dauer der Arbeiten mit Herkunft; fehlende Werte als fehlt', () => {
  const p = KA.dauerArbeit('pflanzung_wurzelnackt', 2700, 'submontan');
  const [lo, hi] = spanneVon('jl-pflanzleistung-tag');
  assert.equal(p.tage, 2700 / ((lo + hi) / 2));
  assert.deepEqual(p.tageSpanne, [2700 / hi, 2700 / lo]);
  assert.equal(p.stunden, null);
  assert.ok(p.kennungen.includes('jl-pflanzleistung-tag'));
  assert.equal(KA.dauerArbeit('pflanzung_wurzelnackt', 2700, 'submontan', { kraefte: 3 }).tage, p.tage / 3);
  const hohl = KA.dauerArbeit('pflanzung_wurzelnackt', 500, 'submontan', { variante: 'hohlspaten_klemm', stundenJeTag: 8 });
  assert.equal(hohl.stunden, 500 / wertVon('ve-pfl-hohlspaten-klemm'));
  assert.equal(hohl.tage, hohl.stunden / 8);
  const hv = KA.dauerArbeit('holzernte_harvester', 300, 'submontan', { stueckvolumen: 0.47 });
  assert.equal(hv.stunden, 300 / wertVon('ve-hf-leistung-harvester-sv-0-47'));
  const zw = KA.dauerArbeit('holzernte_harvester', 300, 'submontan', { stueckvolumen: 0.4 });
  assert.ok(zw.stunden < 300 / wertVon('ve-hf-leistung-harvester-sv-0-31') && zw.stunden > hv.stunden);
  const gross = KA.dauerArbeit('holzernte_harvester', 300, 'submontan', { stueckvolumen: 2 });
  assert.equal(gross.stunden, 300 / wertVon('ve-hf-leistung-harvester-sv-1-2'));
  assert.ok(gross.hinweise.some((h) => h.includes('Randwert')));
  const zaun = KA.dauerArbeit('zaunbau', 400, 'submontan', { variante: 'reh_schere' });
  assert.equal(zaun.stunden, 4 * wertVon('vb-sm-zaun-bauzeit-reh-schere') / 60);
  assert.equal(zaun.herkunft[0].status, kennzahl('vb-sm-zaun-bauzeit-reh-schere').status);
  const jp = KA.dauerArbeit('jungbestandspflege', 2, 'montan');
  assert.equal(jp.stunden, 2 * kennzahl('ve-jp-zeitbedarf').wert);
  assert.deepEqual(jp.stundenSpanne, kennzahl('ve-jp-zeitbedarf').spanne.map((x) => 2 * x));
  for (const a of ['kulturpflege', 'zaunkontrolle', 'zaunabbau', 'inventur', 'holzaufnahme', 'wegebau_grader']) {
    const r = KA.dauerArbeit(a, 1, 'submontan');
    assert.equal(r.stunden, null);
    assert.ok(r.fehlt, a);
  }
  assert.throws(() => KA.dauerArbeit('zaunbau', 100, 'submontan'));
  assert.throws(() => KA.dauerArbeit('zaunbau', 100, 'submontan', { variante: 'stacheldraht' }));
  assert.throws(() => KA.dauerArbeit('holzernte_harvester', 100, 'submontan'));
});

test('Fristen: nächste und laufende', () => {
  const n = KA.naechsteFristen('2027-04-02', 2);
  assert.equal(n[0].kennung, 'kal-frist-jahresstreckenliste');
  assert.equal(n[0].datum.mmtt, KA.zeile('kal-frist-jahresstreckenliste').frueh);
  const lauf = KA.fristenZwischen('2027-07-20', '2027-07-20');
  assert.ok(lauf.some((f) => f.kennung === 'kal-frist-kwm-folgeantrag'));
  const jahr = KA.fristenZwischen('2027-01-01', '2027-12-31');
  assert.equal(new Set(jahr.map((f) => f.kennung)).size, 24);
  assert.ok(jahr.find((f) => f.kennung === 'kal-frist-foerderung-frl-forst-1').anmerkung.includes('aufgehoben'));
});

test('Tagesübersicht und Phasen', () => {
  const t = KA.tagesuebersicht('2027-10-20', 'submontan');
  assert.ok(t.arbeiten.some((a) => a.arbeit === 'pflanzung_wurzelnackt'));
  assert.ok(t.gesperrt.some((a) => a.arbeit === 'fuetterung_rotwild'));
  assert.ok(t.sperrzeiten.some((s) => s.kennung === 'kal-jagdzeit-rotwild'));
  assert.deepEqual(KA.arbeitenAm('2027-10-20', 'submontan'), t.arbeiten);
  assert.equal(KA.phaseAm('07-15'), 'sommer');
  assert.equal(KA.phaseAm('2028-02-29'), 'winter');
  assert.equal(KA.tageDerPhase('winter', 2028).length, 91);
  assert.equal(KA.tageDerPhase('winter', 2027).length, 90);
  assert.equal(KA.tageDerPhase('winter', 2028)[0].jahr, 2027);
  const summe = ['winter', 'fruehjahr', 'sommer', 'herbst'].reduce((s, p) => s + KA.tageDerPhase(p, 2027).length, 0);
  assert.equal(summe, 365);
});

test('Planprüfung: nur Hinweise, Plan und Betrieb bleiben unverändert', () => {
  const betrieb = { jahr: 2026, bestaende: [{ id: 'a', bestand: { standort: { hoehenstufe: 'submontan' } } }] };
  const plan = {
    eingriffe: [{ bestand: 'a', regel: 'kahlhieb', nurArten: ['fichte'] }],
    pflanzungen: [{ bestand: 'a', baumart: 'tanne', stueck: 500 }, { bestand: 'a', baumart: 'buche', stueck: 200, wurzel: 'container' }],
    zaun: [{ bestand: 'a' }],
    abschuss: { reh: 5 },
  };
  const vorher = structuredClone({ plan, betrieb });
  const ohne = KA.pruefePlan(plan, betrieb);
  const pfl = ohne.find((h) => h.arbeit === 'pflanzung_wurzelnackt');
  assert.equal(pfl.bewertung, 'eingeschraenkt');
  assert.equal(pfl.tageInPhase, 92);
  assert.equal(pfl.erlaubteTage, KA.datum('04-30').tagImJahr - KA.datum('03-01').tagImJahr + 1);
  assert.equal(ohne.find((h) => h.arbeit === 'pflanzung_container').bewertung, 'frei');
  assert.equal(ohne.find((h) => h.arbeit === 'holzernte_motormanuell').bewertung, 'frei');
  assert.ok(ohne.filter((h) => h.arbeit === 'jagd').some((h) => h.bewertung !== 'unzulaessig'));
  const mitHorst = KA.pruefePlan(plan, betrieb, { kontext: { a: { horste: [{ art: 'schwarzstorch', abstand: 50 }] } } });
  assert.equal(mitHorst.find((h) => h.arbeit === 'holzernte_motormanuell').bewertung, 'unzulaessig');
  assert.deepEqual({ plan, betrieb }, vorher);
});

test('Daten: alle Verweise der Arbeiten, Jagdzeiten und Annahmen sind auflösbar', () => {
  const sa = new Set(ANNAHMEN.map((a) => a.id));
  for (const [key, a] of Object.entries(ARBEITEN)) {
    for (const f of a.fenster) {
      assert.ok(KA.zeile(f.zeile), `${key}: ${f.zeile}`);
      if (f.beginnAbStufe) for (const s of KA.KALENDERSTUFEN) assert.ok(gibtEs(`${f.beginnAbStufe}-${s}`), `${key}: ${f.beginnAbStufe}-${s}`);
    }
    for (const b of a.natur || []) for (const s of KA.KALENDERSTUFEN) assert.ok(KA.zeileFuerStufe(b, s), `${key}: ${b}`);
    const L = a.leistung;
    if (L.varianten) for (const id of Object.values(L.varianten)) assert.ok(gibtEs(id), `${key}: ${id}`);
    if (L.reihe) for (const k of ['0-13', '0-31', '0-47', '0-77', '1-2']) assert.ok(gibtEs(`${L.reihe}-${k}`));
    assert.ok(L.fehlt || L.typ, key);
  }
  for (const j of Object.values(JAGDZEITEN)) {
    if (j.zeile) assert.ok(KA.zeile(j.zeile));
    if (j.setzzeit) assert.ok(KA.zeile(j.setzzeit));
  }
  for (const h of Object.values(KA.HORSTARTEN)) {
    assert.ok(KA.zeile(h.zeile));
    assert.equal(kennzahl(h.radius).einheit, 'm');
  }
  for (const id of ['sa-kalender-hoehenstufen', 'sa-kalender-normaljahr', 'sa-kalender-monatsende', 'sa-kalender-phasen',
    'sa-kalender-wind-alle-arbeit', 'sa-kalender-pflanzen-nass', 'sa-kalender-leistung-interpolation',
    'sa-kalender-verjuengungsnutzung', 'sa-kalender-natur-als-hinweis', 'sa-kalender-schwaermbeginn-frueh']) {
    assert.ok(sa.has(id), id);
  }
  for (const id of ['sa-kalender-wind-alle-arbeit', 'sa-kalender-pflanzen-nass']) {
    assert.ok(gibtEs(ANNAHMEN.find((a) => a.id === id).wert));
  }
});

test('Kalender ohne Date und über die Modulschnittstelle erreichbar', () => {
  for (const f of ['kalender.js', 'arbeiten.js', 'arbeitswetter.js', 'kalenderdaten.js']) {
    const text = fs.readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
    assert.ok(!/new Date|Date\.(now|parse|UTC)|\bDate\(/.test(text), `${f} nutzt Date`);
    assert.ok(text.startsWith('// SPDX-License-Identifier: AGPL-3.0-only\n// Copyright (C) 2026 Tom Bombadil'));
  }
  assert.equal(ausIndex, KA.darfArbeit);
  assert.equal(arbeitskalender.dauerArbeit, KA.dauerArbeit);
});
