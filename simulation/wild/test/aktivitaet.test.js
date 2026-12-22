// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Prüfungen der Aktivitäts- und Ansitzschicht (aktivitaet.js).

import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as W from '../index.js';
import { eintrag } from '../parameter.js';

const nah = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol, `${a} ≠ ${b}`);
const SONNE = { sonnenaufgang: 6, sonnenuntergang: 20 };
const k = (id) => eintrag(id).wert;
const mitte = (id) => { const e = eintrag(id); return e.spanne ? (e.spanne[0] + e.spanne[1]) / 2 : e.wert; };

test('Monatsfaktor Reh aus den Kennzahlen, Jahresmittel rund 1; andere Arten neutral', () => {
  const m = [];
  for (let i = 1; i <= 12; i++) m.push(W.aktMonatsfaktor('reh', i).wert);
  nah(m[3], k('ja-sicht-reh-monatsfaktor-apr'));
  nah(m.reduce((s, x) => s + x, 0) / 12, 1, 0.03);
  assert.equal(W.aktMonatsfaktor('reh', 4).art, 'belegt');
  assert.deepEqual(W.aktMonatsfaktor('reh', 4).status, ['schaetzung']);
  const s = W.aktMonatsfaktor('schwarz', 4);
  assert.equal(s.wert, 1);
  assert.equal(s.art, 'neutral');
  assert.throws(() => W.aktMonatsfaktor('reh', 13));
});

test('Kitzscheu: Oktober 0,7, Januar 0,45 (Kennzahl), dazwischen fallend, sonst 1', () => {
  const f = (m) => W.aktMonatsfaktor('reh', m, { ziel: 'kitz' }).wert / W.aktMonatsfaktor('reh', m).wert;
  nah(f(10), 0.7);
  nah(f(1), k('ja-sicht-kitze-nach-jagdbeginn-jan'));
  assert.ok(f(11) < f(10) && f(12) < f(11) && f(1) < f(12));
  nah(f(9), 1);
  assert.equal(W.aktMonatsfaktor('reh', 1, { ziel: 'kitz' }).art, 'teilweise');
});

test('Tagesgang Reh: Dämmerungsanteil 60 %, Integral 1, Mittel 1', () => {
  for (const o of [{}, { stoerung: 'gestoert' }, { jagdzeit: true }, { luchs: true }, { tagesindexBezug: 'anteil' }]) {
    const x = { ...SONNE, ...o };
    nah(W.aktAnteilZeitraum('reh', 0, 24, x).anteil, 1);
    const d = W.aktAnteilZeitraum('reh', 5, 7, x).anteil + W.aktAnteilZeitraum('reh', 19, 21, x).anteil;
    nah(d, k('wi-aktivitaet-reh-daemmerungsanteil'));
  }
  // Mittel über 24 Stundenwerte (halbe Stunden als Stützstellen) = 1
  let s = 0;
  for (let h = 0; h < 24; h++) s += W.aktTagesgang('reh', h + 0.5, SONNE).wert;
  nah(s / 24, 1, 1e-9);
  assert.equal(W.aktTagesgang('reh', 20, SONNE).phase, 'abenddaemmerung');
  assert.ok(W.aktTagesgang('reh', 20, SONNE).wert > 3 * W.aktTagesgang('reh', 12, SONNE).wert);
});

test('Tagesindex Reh: ruhig 0,51, gestört 0,33, Jagdzeit ÷ 1,2, Luchs × 1,2 nur in der Schonzeit', () => {
  nah(W.aktRehTagesindex().wert, k('wi-aktivitaet-reh-tagesindex-ruhig'));
  nah(W.aktRehTagesindex({ stoerung: 'gestoert' }).wert, k('wi-aktivitaet-reh-tagesindex-gestoert'));
  nah(W.aktRehTagesindex({ jagdzeit: true }).wert, 0.51 / 1.2);
  nah(W.aktRehTagesindex({ luchs: true }).wert, 0.51 * 1.2);
  nah(W.aktRehTagesindex({ luchs: true, jagdzeit: true }).wert, 0.51 / 1.2);
  assert.equal(W.aktRehTagesindex({ stoerung: 0.5 }).art, 'teilweise');
  // Störung verschiebt Aktivität vom Tag in die Nacht
  const ruhig = W.aktAnteilZeitraum('reh', 7, 19, SONNE).anteil;
  const gest = W.aktAnteilZeitraum('reh', 7, 19, { ...SONNE, stoerung: 1 }).anteil;
  assert.ok(gest < ruhig);
  // Index als Stundenrate: Tag-/Nachtrate im Verhältnis I/(1−I)
  const p = W.aktTagesphasen('reh', SONNE).phasen;
  const tag = p.find((q) => q.name === 'tag').dichte;
  const nacht = p.find((q) => q.name === 'nacht').dichte;
  nah(tag / (tag + nacht), 0.51);
});

test('Schwarzwild: 12,1 % der Aktivität bei Tageslicht; aktiver Tagesanteil getrennt geführt', () => {
  nah(W.aktAnteilZeitraum('schwarz', 6, 20, SONNE).anteil, k('wi-aktivitaet-schwarzwild-tagaktivitaet-mv'));
  const t = W.aktTagesanteile('schwarz');
  nah(t.aktiverTagesanteil.wert, k('wi-aktivitaet-schwarzwild-tagesanteil'));
  nah(t.tageslichtanteil.wert, 0.121);
  assert.notEqual(t.aktiverTagesanteil.kennungen[0], t.tageslichtanteil.kennungen[0]);
  assert.deepEqual(t.aktivitaetsdauer.spanne, eintrag('rn-sw-aktivitaetsdauer').spanne);
  // andere Arten ohne Tagesgang: neutral
  assert.equal(W.aktTagesgang('rot', 12, SONNE).art, 'neutral');
  nah(W.aktAnteilZeitraum('dam', 0, 6, SONNE).anteil, 0.25);
});

test('Zeitraum über Mitternacht und Eingabeprüfung', () => {
  const a = W.aktAnteilZeitraum('schwarz', 22, 26, SONNE).anteil;
  const b = W.aktAnteilZeitraum('schwarz', 22, 24, SONNE).anteil + W.aktAnteilZeitraum('schwarz', 0, 2, SONNE).anteil;
  nah(a, b);
  assert.throws(() => W.aktTagesgang('reh', 12, { sonnenaufgang: 6 }));
  assert.throws(() => W.aktTagesgang('reh', 12, { sonnenaufgang: 12, sonnenuntergang: 13 }));
});

test('Wetter Reh: Jahreszeiten, Temperatur je Grad, Regen, Grenzen; Frühjahr ohne Faktor', () => {
  assert.equal(W.aktWetterJahreszeit(6, 10), 'sommer');
  assert.equal(W.aktWetterJahreszeit(10, 15), 'herbst');
  assert.equal(W.aktWetterJahreszeit(10, 16), 'winter');
  assert.equal(W.aktWetterJahreszeit(1, 15), 'winter');
  assert.equal(W.aktWetterJahreszeit(3, 1), null);
  const w = W.aktWetterfaktor('reh', { monat: 7, tag: 1, temperatur: 22, temperaturMonatsmittel: 20 });
  nah(w.wert, k('tw-reh-ansitz-rr-temperatur-sommer') ** 2);
  nah(W.aktWetterfaktor('reh', { monat: 7, regenstunden: 3 }).wert, 0.98 ** 3);
  nah(W.aktWetterfaktor('reh', { monat: 7, windAbweichung: 2 }).wert, 0.9 ** 2);
  nah(W.aktWetterfaktor('reh', { monat: 7, temperaturAbweichung: -40 }).wert, 2);
  nah(W.aktWetterfaktor('reh', { monat: 3, temperaturAbweichung: 5 }).wert, 1);
  // Winter: Wind neutral (umstritten), Schnee am Ansitz ohne Faktor
  nah(W.aktWetterfaktor('reh', { monat: 12, windAbweichung: 5, schneehoehe: 30 }).wert, 1);
  // Bewegungsjagd: Schnee 0,92 je cm
  nah(W.aktWetterfaktor('reh', { monat: 12, jagdart: 'bewegungsjagd', schneehoehe: 2 }).wert, 0.92 ** 2);
  nah(W.aktWetterfaktor('reh', { monat: 7, windAufWechsel: true }).wert, 0.5);
  assert.equal(W.aktWetterfaktor('muffel', {}).art, 'neutral');
});

test('Wetter Schwarzwild: hohe Aktivität bis 17 °C, Hitze dämpft, Regen hebt Dämpfung auf; Mond standardmäßig neutral', () => {
  nah(W.aktSchwarzwildTemperatur(17).wert, 1);
  assert.ok(W.aktSchwarzwildTemperatur(25).wert < 1);
  nah(W.aktSchwarzwildTemperatur(35).wert, 0.6);
  nah(W.aktSchwarzwildTemperatur(30, true).wert, 1);
  nah(W.aktSchwarzwildMond(4).wert, 1);
  nah(W.aktSchwarzwildMond(4, 0.5).wert, 0.5);
  nah(W.aktSchwarzwildMond(2.5, 0.9).wert, 1);
  assert.throws(() => W.aktSchwarzwildMond(4, 1));
  assert.equal(W.aktSchwarzwildMond(4).art, 'teilweise');
});

test('Wetter Rotwild: Mondzuschlag nur spät in der Jagdzeit', () => {
  nah(W.aktWetterfaktor('rot', { monat: 11, mondanteil: 1 }).wert, 1 + k('tw-rot-strecke-vollmond-spaet') / 100);
  nah(W.aktWetterfaktor('rot', { monat: 9, mondanteil: 1 }).wert, 1);
});

test('Ansitz Reh: im Eichzustand Anblick 42,5 % und 7,25 Ansitze je Stück (Prüfwerte 4,2–9,3)', () => {
  const D0 = W.PARAMETER.arten.reh.referenzdichte;
  const tB = k('jv-ansitz-dauer-mittel');
  const r = W.aktAnsitzErfolg({ art: 'reh', ...SONNE, beginn: 21 - tB, dauer: tB, dichte: D0 });
  nah(r.pAnblick, mitte('jv-ansitz-anblick-reh-nrw'), 1e-9);
  nah(1 / r.pErlegung, mitte('jv-ansitz-ansitze-je-reh-nrw'), 1e-9);
  assert.ok(1 / r.pErlegung >= 4.2 && 1 / r.pErlegung <= 9.3);
  assert.ok(r.belegt.length + r.teilweiseBelegt.length > 0);
  assert.ok(r.teilweiseBelegt.includes('dichte'));
  for (const f of r.faktoren) assert.ok(['belegt', 'teilweise', 'annahme', 'neutral'].includes(f.art), f.name);
});

test('Ansitz Sau an der Kirrung: Eichzustand 20 % Anblick, 9 Ansitze je Sau', () => {
  const D0 = W.PARAMETER.arten.schwarz.referenzdichte;
  const tB = k('jv-ansitz-dauer-mittel');
  const r = W.aktAnsitzErfolg({ art: 'schwarz', ...SONNE, beginn: 20, dauer: tB, dichte: D0 });
  nah(r.pAnblick, k('jv-ansitz-anblick-schwarzwild'), 1e-9);
  nah(1 / r.pErlegung, k('jv-ansitz-kirrung-ansitze-je-sau'), 1e-9);
  const feld = W.aktAnsitzErfolg({ art: 'schwarz', ...SONNE, beginn: 20, dauer: tB, dichte: D0, ort: 'feldkante' });
  assert.ok(feld.pErlegung < r.pErlegung);
});

test('Ansitz: Richtungen der Faktoren', () => {
  const D0 = W.PARAMETER.arten.reh.referenzdichte;
  const basis = { art: 'reh', ...SONNE, beginn: 17.7, dauer: 3.3, dichte: D0, monat: 5 };
  const p = (o) => W.aktAnsitzErfolg({ ...basis, ...o }).pErlegung;
  assert.ok(p({ dichte: D0 / 2 }) < p({}));
  assert.ok(p({ monat: 4 }) > p({ monat: 6 }));
  assert.ok(p({ beginn: 11, dauer: 3.3 }) < p({})); // Mittag gegen Abenddämmerung
  assert.ok(p({ entfernung: 200 }) < p({}));
  assert.ok(p({ lage: ['freihaendig', 'zeitdruck'] }) < p({}));
  assert.ok(p({ bestand: 'nadelwald' }) < p({ bestand: 'offenland' }));
  assert.ok(p({ jagddruck: { stoerungen: 10 } }) < p({ jagddruck: { stoerungen: 0 } }));
  assert.ok(p({ jagddruck: { tageSeitBewegungsjagd: 1 } }) < p({}));
  assert.ok(p({ ort: 'drueckjagdstand' }) < p({}));
  assert.ok(p({ ort: 'aesungsflaeche' }) > p({}));
  assert.ok(p({ wetter: { temperaturAbweichung: 5 } }) < p({}));
  // Schusszeit: nur ein Teil erlaubt → weniger; keine Überschneidung → 0
  assert.ok(p({ schusszeit: [0, 20] }) < p({}));
  assert.equal(p({ schusszeit: [0, 10] }), 0);
  // Jagddruck wie im Eichrevier = 1
  nah(W.aktJagddruck({}).wert, 1);
  assert.throws(() => W.aktAnsitzErfolg({ ...basis, art: 'rot' }));
  assert.throws(() => W.aktAnsitzErfolg({ ...basis, ort: 'turm' }));
});

test('Treffer und Flucht aus den Kennzahlen; Flucht ändert die Erfolgswahrscheinlichkeit nicht', () => {
  nah(W.aktTrefferwahrscheinlichkeit(50), 57 / (57 + Math.exp(0.5)));
  assert.ok(W.aktTrefferwahrscheinlichkeit(100) > 0.94 && W.aktTrefferwahrscheinlichkeit(100) < 0.96);
  const r = W.aktAnsitzErfolg({ art: 'reh', ...SONNE, beginn: 17.7, dauer: 3.3, dichte: 10 });
  const M = k('wi-koerpermasse-weiblich-alt-reh');
  nah(r.flucht.erwartetM, k('ja-flucht-lungenschuss-koeffizient') * M ** 0.73);
  assert.ok(r.flucht.hoechstM > r.flucht.erwartetM);
  assert.deepEqual(r.flucht.anteilLiegt, eintrag('ja-flucht-liegt-anteil-reh').spanne);
});

test('Zusatzschicht: Ansitzfunktionen ändern das Revier nicht', () => {
  const rev = W.erzeugeRevier({ flaeche_ha: 200 });
  const vorher = JSON.stringify(rev);
  W.aktAnsitzErfolg({ art: 'reh', ...SONNE, beginn: 17.7, dauer: 3.3, dichte: W.dichten(rev).reh });
  assert.equal(JSON.stringify(rev), vorher);
});

// Verzahnung 22.12.2026: Wolf-Aktivität sauber aus der Kennzahl kl-laut-wolf-aktivitaet-anteil (Klanglandschaft)
test('Wolf: aktiver Tagesanteil 45,2 % aus der Kennzahl, mit Herkunftshinweis', () => {
  const a = W.aktTagesanteile('wolf').aktiverTagesanteil;
  assert.ok(Math.abs(a.wert - eintrag('kl-laut-wolf-aktivitaet-anteil').wert / 100) < 1e-12);
  assert.ok(Math.abs(a.wert - 0.452) < 1e-12);
  assert.deepEqual(a.kennungen, ['kl-laut-wolf-aktivitaet-anteil']);
});
