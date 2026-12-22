// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Prüfungen der Ergänzungen vom 22.12.2026: Mastregel, Kulturen (Pflanzung, Saat, Ausfälle), Feinerschließung,
// Betriebsformen (Nieder-, Mittelwald, Teilflächen).

import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as S from '../index.js';
import { wert as kz } from './hilfen.js';
import { wert as par, spanne as parSpanne } from '../zahlen.js';
import annahmen from '../annahmen.json' with { type: 'json' };

const nah = (a, b, rel, msg) => assert.ok(Math.abs(a - b) <= rel * Math.abs(b), `${msg}: ${a} gegen ${b}`);

function buchenbestand(startwert = 1, flaeche = 1) {
  const zufall = S.erzeugeZufall(startwert);
  const b = S.ausErtragstafel({
    art: 'buche', flaeche, alter: 60, N: 721, dg: 19.1, dweise: 27.8, oberhoehe: 23.1, mittelhoehe: 20.7,
    standort: { bonitaet: 32.5 }, zufall,
  });
  S.verjuengungInsGleichgewicht(b);
  return { b, zufall };
}

function kahlflaeche(o = {}) {
  return S.erzeugeBestand({ flaeche: 1, standort: { ansamung: 0, ...o }, jahr: 2025 });
}

const summeArt = (b, art) => b.verjuengung[art].reduce((s, k) => s + k.n, 0);

test('Spielannahmen des Kerns: jede mit Regel, Begründung und Status', () => {
  const ids = new Set();
  for (const a of annahmen) {
    assert.ok(/^sa-[a-z0-9-]+$/.test(a.id), a.id);
    assert.ok(!ids.has(a.id), `doppelt: ${a.id}`);
    ids.add(a.id);
    assert.ok(a.regel && a.begruendung, a.id);
    assert.equal(a.status, 'spielannahme');
  }
});

test('Parameter des Kerns stimmen mit den Kennzahlen überein', () => {
  assert.equal(par('mast_buche_intervall_heute'), kz('lw-mast-buche-intervall-1991-2024').wert);
  assert.deepEqual(parSpanne('mast_eiche_intervall'), kz('lw-mast-eiche-intervall-europa').spanne);
  assert.equal(par('pflanzung_ausfallrate_jahr1_2_th'), kz('rn-anwuchs-oldisleben-gefaehrdung-jahr1-2').wert);
  assert.equal(par('saat_buche_keimfaehige_eckern'), kz('ve-saat-buche-eckern').wert);
  assert.equal(par('rueckegasse_breite'), kz('ve-fe-gassenbreite').wert);
});

// --- Mast ------------------------------------------------------------------------------------

test('Mast: Häufigkeit 1/T, nie zwei Mastjahre hintereinander, Zweijahrestakt bei T = 2', () => {
  for (const T of [2, 2.89, 3.3, 5.2, 7.1]) nah(S.mastAnteil(T), 1 / T, 1e-12, `Anteil bei T = ${T}`);
  assert.equal(S.mastAbstand('buche'), 2);
  const z = S.erzeugeZufall(7);
  let zustand = { buche: false, eiche: false };
  let nBuche = 0;
  let nEiche = 0;
  const jahre = 4000;
  for (let t = 0; t < jahre; t++) {
    const neu = S.zieheMast(zustand, z);
    if (zustand.buche) assert.equal(neu.buche, false, 'Buche: keine Mast nach Mast');
    if (zustand.eiche) assert.equal(neu.eiche, false, 'Eiche: keine Mast nach Mast');
    if (!zustand.buche) assert.equal(neu.buche, true, 'Buche heute: strenger Zweijahrestakt');
    nBuche += neu.buche ? 1 : 0;
    nEiche += neu.eiche ? 1 : 0;
    zustand = neu;
  }
  nah(nBuche / jahre, 0.5, 0.01, 'Buche Mastanteil');
  nah(nEiche / jahre, 1 / S.mastAbstand('eiche'), 0.05, 'Eiche Mastanteil');
  // historisches Regime: seltener
  let n = 0;
  zustand = {};
  for (let t = 0; t < jahre; t++) {
    zustand = S.zieheMast(zustand, z, { regime: { buche: 'historisch' } });
    n += zustand.buche ? 1 : 0;
  }
  nah(n / jahre, 1 / S.mastAbstand('buche', 'historisch'), 0.08, 'Buche historisch');
});

test('Mast: Ansamungsfaktoren (Mastfolgejahr T_Bezug, Fehljahr 0, übrige Arten 1, ohne Angabe 1)', () => {
  const f = S.mastAnsamungsfaktoren({ buche: true, eiche: false }, S.ARTEN);
  assert.equal(f.buche, 2);
  assert.equal(f.eiche, 0);
  assert.equal(f.fichte, 1);
  assert.equal(f.tanne, 1);
  const ohne = S.mastAnsamungsfaktoren(null, S.ARTEN);
  for (const a of S.ARTEN) assert.equal(ohne[a], 1);
});

test('Mast: im Zweijahrestakt bleibt die mittlere Ansamung der Buche erhalten', () => {
  const A = kahlflaeche({ ansamung: 1000 });
  const B = kahlflaeche({ ansamung: 1000 });
  const zA = S.erzeugeZufall(3);
  const zB = S.erzeugeZufall(3);
  // Vor dem ersten Einwuchs (Freifläche: ab etwa dem 9. Jahr) ist die Schicht linear in der Ansamung, das Mittel
  // bleibt genau erhalten. Danach koppeln die eingewachsenen Bäume über ihre Artenanteile an der Grundfläche
  // (örtlicher Anteil der Ansamung) zurück; dieser Rückkopplungseffekt ist gewollt und nur grob begrenzt.
  for (let t = 0; t < 20; t++) {
    S.schritt(A, 2026 + t, zA);
    S.schritt(B, 2026 + t, zB, { mast: { buche: t % 2 === 0, eiche: false } });
    if (t === 7) nah(summeArt(B, 'buche'), summeArt(A, 'buche'), 0.02, 'Buche nach 8 Jahren (vor dem Einwuchs)');
  }
  nah(summeArt(B, 'buche'), summeArt(A, 'buche'), 0.15, 'Buche nach 20 Jahren (mit Rückkopplung über den Einwuchs)');
  // ohne Rückkopplung (Ansamung nur Buche): auch nach 20 Jahren genau erhalten
  const C = kahlflaeche({ ansamung: 1000, ansamungHintergrund: { buche: 1 } });
  const D = kahlflaeche({ ansamung: 1000, ansamungHintergrund: { buche: 1 } });
  const zC = S.erzeugeZufall(3);
  const zD = S.erzeugeZufall(3);
  for (let t = 0; t < 20; t++) {
    S.schritt(C, 2026 + t, zC);
    S.schritt(D, 2026 + t, zD, { mast: { buche: t % 2 === 0, eiche: false } });
  }
  nah(summeArt(D, 'buche'), summeArt(C, 'buche'), 0.02, 'Buche nach 20 Jahren, Ansamung nur Buche');
  assert.equal(summeArt(B, 'eiche'), 0, 'Eiche ohne Mast: keine Ansamung');
  // Fichte nur über die gemeinsame Belegung der Schicht (Ausdünnung) berührt
  nah(summeArt(B, 'fichte'), summeArt(A, 'fichte'), 0.03, 'Fichte fast unverändert');
});

test('Ohne neue Optionen rechnet der Schritt genau wie vorher (mast: null, keine Kulturen, keine Gassen)', () => {
  const { b: A, zufall: zA } = buchenbestand(5);
  const { b: B, zufall: zB } = buchenbestand(5);
  for (let t = 0; t < 5; t++) {
    S.schritt(A, 61 + t, zA);
    S.schritt(B, 61 + t, zB, { mast: null });
  }
  assert.deepEqual(S.kenngroessen(A), S.kenngroessen(B));
  assert.equal(S.dichtefaktor(A), 1);
});

// --- Kulturen ----------------------------------------------------------------------------------

test('Pflanzung: Anwuchsausfall der Versuchspflanzung in den ersten vier Jahren, danach Lichtrate', () => {
  const b = kahlflaeche();
  const k = S.pflanze(b, { art: 'eiche', stueckJeHa: 8000, hoehenklasse: 1, jahr: 2026 });
  assert.equal(k.nJeHa, 8000);
  const z = S.erzeugeZufall(1);
  for (let t = 0; t < 4; t++) S.schritt(b, 2026 + t, z);
  const r12 = par('pflanzung_ausfallrate_jahr1_2_th');
  const r34 = par('pflanzung_ausfallrate_jahr3_4_th');
  const soll = 8000 * (1 - r12) ** 2 * (1 - r34) ** 2;
  nah(summeArt(b, 'eiche'), soll, 1e-3, 'Eiche nach vier Jahren (Rest: Ausdünnung bei voller Belegung)');
  // mit der Versuchspflanzung vereinbar (Weibull-Anpassung, Überleben nach vier Jahren 0,652)
  nah(summeArt(b, 'eiche') / 8000, par('pflanzung_ueberleben_4_jahre_th'), 0.1, 'Überleben nach vier Jahren');
  assert.equal(b.kulturen.length, 0, 'Kultur nach vier Jahren beendet');
  const vor = summeArt(b, 'eiche');
  S.schritt(b, 2030, z);
  const m0 = S.KOEFFIZIENTEN.verjuengung.sterben_bei_vollem_licht_je_jahr;
  nah(summeArt(b, 'eiche'), vor * (1 - m0), 1e-3, 'fünftes Jahr: Sterben bei vollem Licht');
});

test('Pflanzung: mit Rückegassen wird die Pflanzenzahl je ha um den Gassenanteil gekürzt', () => {
  const b = kahlflaeche();
  S.setzeErschliessung(b, { abstand: 20 });
  const k = S.pflanze(b, { art: 'buche', stueckJeHa: 5000, hoehenklasse: 1 });
  nah(k.nJeHa, 4000, 1e-12, 'Buche je ha Bestandesfläche');
  assert.throws(() => S.pflanze(b, { art: 'buche', stueckJeHa: 10 }), /hoehenklasse/);
});

test('Saat: nur Buche; Saaterfolg aus dem Versuch; sieben Jahre ohne zusätzliche Lichtsterblichkeit', () => {
  const b = kahlflaeche();
  assert.throws(() => S.saeen(b, { art: 'fichte' }), /nur für buche/);
  const k = S.saeen(b, { art: 'buche', jahr: 2026 });
  const [lo, hi] = kz('ve-saat-buche-pflanzen-7j').spanne;
  nah(k.nJeHa, (lo + hi) / 2, 1e-12, 'Mitte der Spanne ohne Zufall');
  const z = S.erzeugeZufall(2);
  for (let t = 0; t < 7; t++) S.schritt(b, 2026 + t, z);
  nah(summeArt(b, 'buche'), k.nJeHa, 1e-9, 'nach sieben Jahren');
  const k2 = S.saeen(kahlflaeche(), { art: 'buche', zufall: () => 0 });
  nah(k2.nJeHa, lo, 1e-12, 'untere Grenze mit Zufall 0');
});

test('Ausfall in der Verjüngung (Spätfrost, Mäuse) kürzt Schicht und Kulturen', () => {
  const b = kahlflaeche();
  S.pflanze(b, { art: 'buche', stueckJeHa: 4000, hoehenklasse: 1, jahr: 2026 });
  const weg = S.wendeVerjuengungsausfallAn(b, { buche: 0.25 });
  nah(weg.buche, 1000, 1e-12, 'ausgefallen');
  nah(summeArt(b, 'buche'), 3000, 1e-12, 'verbleibend');
  nah(b.kulturen[0].nJeHa, 3000, 1e-12, 'Kultur');
});

// --- Feinerschließung ----------------------------------------------------------------------------

test('Feinerschließung: befahrener Anteil wie in den Richtlinien (20 m: 20 %, 40 m: 10 %)', () => {
  nah(S.befahrungsanteil(20) * 100, kz('fer-bw-flaechenanteil-20m').wert, 1e-12, '20 m');
  nah(S.befahrungsanteil(40) * 100, kz('fer-bw-flaechenanteil-40m').wert, 1e-12, '40 m');
  const p20 = S.pruefeErschliessung({ abstand: 20, breite: 4, anteil: 0.2 });
  assert.equal(p20.pefc.erfuellt, true);
  assert.equal(p20.fsc.erfuellt, false);
  assert.equal(p20.kwm.erfuellt, false);
  assert.equal(p20.staatswald_th.erfuellt, true);
  const p40 = S.pruefeErschliessung({ abstand: 40, breite: 4, anteil: 0.1 });
  for (const r of Object.values(p40)) assert.equal(r.erfuellt, true);
  assert.equal(p40.fsc.zielErreicht, true);
  assert.equal(S.pruefeErschliessung({ abstand: 30, breite: 4, anteil: 4 / 30 }).staatswald_th.erfuellt, false);
});

test('Feinerschließung: Anlage entnimmt etwa den Gassenanteil, Konkurrenz bleibt je ha bestockter Fläche', () => {
  const { b } = buchenbestand(11, 4);
  const G0 = S.kenngroessen(b).G;
  const n0 = b.baeume.length;
  const weg = S.legeRueckegassenAn(b, { abstand: 20 });
  nah(weg.length / n0, 0.2, 0.15, 'entnommene Stämme');
  nah(S.kenngroessen(b).G / G0, 0.8, 0.05, 'Grundfläche je ha Bestandesfläche');
  nah(S.konkurrenzBestockt(b.baeume, S.dichtefaktor(b)).G, G0, 0.05, 'Grundfläche je ha bestockter Fläche');
  assert.throws(() => S.legeRueckegassenAn(b, { abstand: 40 }), /schon/);
});

test('Feinerschließung: Zuwachs je ha Bestandesfläche sinkt etwa um den Gassenanteil (kein Randausgleich)', () => {
  const { b: A, zufall: zA } = buchenbestand(21, 4);
  const { b: B, zufall: zB } = buchenbestand(21, 4);
  S.legeRueckegassenAn(B, { abstand: 20 });
  let zA5 = 0;
  let zB5 = 0;
  for (let t = 0; t < 5; t++) {
    zA5 += S.schritt(A, 61 + t, zA).zuwachsV;
    zB5 += S.schritt(B, 61 + t, zB).zuwachsV;
  }
  const q = zB5 / zA5;
  assert.ok(q > 0.7 && q < 0.9, `Zuwachsverhältnis ${q}`);
});

// --- Betriebsformen ---------------------------------------------------------------------------

test('Ausschlagfähigkeit: voll bis 35 Jahre, linear bis 40, danach gemindert', () => {
  assert.equal(S.ausschlagfaehigkeit(null), 1);
  assert.equal(S.ausschlagfaehigkeit(30), 1);
  assert.equal(S.ausschlagfaehigkeit(35), 1);
  nah(S.ausschlagfaehigkeit(37.5), 0.75, 1e-12, '37,5 Jahre');
  assert.equal(S.ausschlagfaehigkeit(60), 0.5);
});

test('Niederwaldhieb: alle Bäume entnommen, Laubholz schlägt in die Klasse 1,3–3 m aus', () => {
  const { b } = buchenbestand(31);
  const nStaemme = b.baeume.reduce((s, x) => s + x.n, 0);
  const vor = b.verjuengung.buche[2].n;
  const r = S.niederwaldhieb(b);
  assert.equal(b.baeume.length, 0);
  // Buchen im Alter 60: über dem Grenzalter, Ausschlag gemindert
  nah(r.ausschlag.buche, nStaemme * S.ausschlagfaehigkeit(60), 1e-9, 'Ausschlag Buche');
  nah(b.verjuengung.buche[2].n, vor + r.ausschlag.buche, 1e-9, 'Klasse 1,3–3 m');
});

test('Mittelwaldhieb: Oberholz (Mitte 30–60 je ha) und Lassreitel bleiben, Hauschicht geht', () => {
  const { b } = buchenbestand(41);
  const r = S.mittelwaldhieb(b, { lassreitelJeHa: 20 });
  const n = b.baeume.reduce((s, x) => s + x.n, 0);
  nah(n, par('mittelwald_oberholz_stammzahl') + 20, 0.03, 'verbleibende Stämme je ha');
  assert.equal(par('mittelwald_oberholz_stammzahl'), 45);
  const minOber = Math.min(...b.baeume.filter((x) => r.oberholz.includes(x.id)).map((x) => x.bhd));
  const maxHau = Math.max(...r.entnommen.map((x) => x.bhd));
  assert.ok(minOber >= maxHau, 'Oberholz sind die stärksten Bäume');
  assert.ok(r.ausschlag.buche > 0);
});

test('Teilflächen: Femel als eigener Bestand, Stämme und Fläche bleiben erhalten', () => {
  const { b } = buchenbestand(51, 2);
  const stamm0 = b.baeume.length;
  const verj0 = summeArt(b, 'buche');
  const teil = S.femelTeil(b, 2);
  const r = S.teileBestand(b, teil);
  nah(r.teil.flaeche + r.rest.flaeche, 2, 1e-12, 'Fläche');
  assert.equal(r.teil.baeume.length + r.rest.baeume.length, stamm0);
  nah(r.teil.baeume.reduce((s, x) => s + x.n, 0) * r.teil.flaeche, r.teil.baeume.length, 1e-9, 'n = 1/Fläche im Teil');
  nah(summeArt(r.teil, 'buche'), verj0, 1e-12, 'Verjüngung je ha im Teil');
  const ho = S.oberhoehe(r.rest.baeume);
  assert.ok(ho > 0);
  // Fläche eines Kreises mit dem Durchmesser zweier Baumlängen (bei Oberhöhe vor der Teilung)
  assert.ok(r.anteil > 0 && r.anteil < 0.5);
  const kahl = S.kahlhieb(r.teil);
  assert.ok(kahl.length > 0);
  const p = S.pruefeHiebsflaeche(r.teil.flaeche);
  assert.equal(typeof p.fsc.erfuellt, 'boolean');
});

// ---------------------------------------------------------------- Verzahnung 22.12.2026: Sukzessionsbestand

test('Sukzessionsbestand: ohne Derbholzbäume, Verjüngung im Gleichgewicht, wächst in 20 Jahren ein', () => {
  const b = S.sukzessionsbestand({ flaeche: 1, standort: { hoehenstufe: 'submontan' }, jahr: 2040, ereignis: { gehoelz: 72, ursprung: 'C6' } });
  assert.equal(b.baeume.length, 0);
  assert.deepEqual(b.sukzession, { jahr: 2040, gehoelz: 72, ursprung: 'C6' });
  const n = Object.values(b.verjuengung).flat().reduce((s, k) => s + k.n, 0);
  assert.ok(n > 0, 'Verjüngung vorhanden');
  const z = S.erzeugeZufall(4);
  for (let t = 1; t <= 20; t++) S.schritt(b, 2040 + t, z);
  const k = S.kenngroessen(b);
  assert.ok(k.N > 0 && k.V >= 0 && Number.isFinite(k.V), `nach 20 Jahren ${k.N.toFixed(0)} Bäume/ha, ${k.V.toFixed(1)} m³/ha`);
  assert.ok(annahmen.some((a) => a.id === 'sa-sukzession-bestand'));
  assert.throws(() => S.sukzessionsbestand({}), /Fläche/);
});
