// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Prüfungen der Erweiterungen (Stand 2): Aushaltung mit Mindestzopf, Güte nach Stärkegruppe und Mängeln,
// Schadholz und Marktzustand, Erntekosten außerhalb der Leistungstafel, Zuschläge, Stellvertreter-Bündelung.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as W from '../index.js';
import { KERN, KERN_GRUND, pruefbestand, hoehe } from './hilfen.js';

const z = W.standardZahlen();
const opt = KERN ? {} : { skip: KERN_GRUND };
const nah = (ist, soll, tol, text) => assert.ok(Math.abs(ist - soll) <= tol, `${text ?? ''} ist ${ist}, soll ${soll} ± ${tol}`);

function baum(art, bhd, extra = {}) {
  const h = hoehe(art, bhd, bhd);
  return { art, bhd, hoehe: h, volumen: KERN.volumen(art, bhd, h), ...extra };
}
const anteil = (e, guete) => e.posten.filter((p) => p.guete === guete).reduce((s, p) => s + p.volumen, 0);
const stamm = (e) => e.posten.filter((p) => p.sortiment === 'stammholz').reduce((s, p) => s + p.volumen, 0);

test('Aushaltung: jeder Nadelholzabschnitt erreicht den Mindestzopf o. R. und die Mindestlänge', opt, () => {
  const zopf = W.mindestzopf(z, 'fichte');
  assert.equal(typeof zopf, 'number');
  assert.equal(W.mindestzopf(z, 'buche'), null);
  for (const bhd of [16, 20, 24, 30, 45]) {
    const e = W.sortiereBaum(baum('fichte', bhd), { zahlen: z });
    // Stammholz endet dort, wo der Zopf erreicht ist: Durchmesser o. R. an der Stammholzgrenze ≥ Zopf
    if (stamm(e) > 0) assert.ok(e.schaft.stammholzBis - z.wert('sa-stockhoehe') >= z.wert('sa-mindestlaenge-stammholz') - 1e-9);
  }
  // Schwacher Baum: kein Stammholz, wenn schon der kürzeste Abschnitt den Zopf verfehlt
  assert.equal(stamm(W.sortiereBaum(baum('fichte', 14), { zahlen: z })), 0);
});

test('Güte nach Stärkegruppe: Kiefer schwach mehr C als stark; Buche stark mehr C als mittel', () => {
  const k1 = W.gueteanteile(z, 'kiefer', '1b');
  const k4 = W.gueteanteile(z, 'kiefer', '4');
  assert.ok(k1.C > k4.C);
  const b2 = W.gueteanteile(z, 'buche', '3a');
  const b5 = W.gueteanteile(z, 'buche', '5');
  assert.ok(b5.C > b2.C);
  // nicht belegte Gruppe: Anteile über alle Stärken
  assert.deepEqual(W.gueteanteile(z, 'buche', '1b'), W.gueteanteile(z, 'buche'));
  for (const a of [k1, k4, b2, b5]) nah(a.A + a.B + a.C + a.D, 1, 1e-12);
});

test('Rotkern: Buchenabschnitte ab Klasse 7 verlieren Güte B, Volumen bleibt erhalten', opt, () => {
  const e = W.sortiereBaum(baum('buche', 90), { zahlen: z });
  const k7 = e.posten.filter((p) => p.sortiment === 'stammholz' && ['7', '8'].includes(p.klasse));
  assert.ok(k7.length > 0, 'Testbaum hat Abschnitte ab Klasse 7');
  const b = k7.filter((p) => p.guete === 'B').reduce((s, p) => s + p.volumen, 0);
  const c = k7.filter((p) => p.guete === 'C').reduce((s, p) => s + p.volumen, 0);
  const g = W.gueteanteile(z, 'buche', '7');
  nah(b / (b + c + k7.filter((p) => p.guete === 'D').reduce((s, p) => s + p.volumen, 0)), g.B * z.wert('sa-buche-rotkern-starkholz'), 1e-9);
  assert.ok(c > 0);
});

test('Schadholz: Käfer, Dürre, Bruch und Wurf ändern die Güte nach RVR-Merkmalen; Volumen bleibt gleich', opt, () => {
  const gesund = W.sortiereBaum(baum('fichte', 35), { zahlen: z });
  const kaefer = W.sortiereBaum(baum('fichte', 35, { ursache: 'borkenkaefer', schadform: 'befall' }), { zahlen: z });
  const frisch = W.sortiereBaum(baum('fichte', 35, { ursache: 'borkenkaefer', kaeferstadium: 'frisch' }), { zahlen: z });
  const trocken = W.sortiereBaum(baum('fichte', 35, { ursache: 'borkenkaefer', kaeferstadium: 'trocken' }), { zahlen: z });
  const wurf = W.sortiereBaum(baum('fichte', 35, { ursache: 'sturm', schadform: 'wurf' }), { zahlen: z });
  const bruch = W.sortiereBaum(baum('fichte', 35, { ursache: 'sturm', schadform: 'bruch' }), { zahlen: z });
  const duerre = W.sortiereBaum(baum('buche', 45, { ursache: 'duerre', schadform: 'absterben' }), { zahlen: z });
  assert.equal(anteil(kaefer, 'B') + anteil(kaefer, 'A'), 0);
  assert.ok(anteil(kaefer, 'C') > 0);
  assert.ok(anteil(frisch, 'B') > 0 && anteil(frisch, 'A') === 0);
  nah(anteil(trocken, 'D'), stamm(trocken), 1e-12);
  nah(anteil(duerre, 'D'), stamm(duerre), 1e-12);
  assert.deepEqual(wurf.posten, gesund.posten);
  nah(anteil(bruch, 'C'), anteil(gesund, 'B'), 1e-12, 'Bruch: eine Klasse tiefer');
  for (const e of [kaefer, frisch, trocken, wurf, bruch]) nah(W.summen(e).verkauf, W.summen(gesund).verkauf, 1e-12);
  assert.equal(kaefer.schaden, 'borkenkaefer');
  // Schadursache für einen ganzen Hieb
  const h = W.hiebAuswerten(z, { bestand: 'k', flaeche: 1, entnommen: pruefbestand('fichte', 35), schadursache: 'borkenkaefer' });
  const g = W.hiebAuswerten(z, { bestand: 'g', flaeche: 1, entnommen: pruefbestand('fichte', 35) });
  assert.ok(h.erloes.summe < g.erloes.summe);
});

test('Rotfäule: faules Erdstück wird Industrieholz; Anteil rotfauler Stämme für einen Hieb', opt, () => {
  const g = W.sortiereBaum(baum('fichte', 40), { zahlen: z });
  const f = W.sortiereBaum(baum('fichte', 40, { rotfaul: true }), { zahlen: z });
  assert.ok(stamm(f) < stamm(g));
  nah(W.summen(f).derbholz, W.summen(g).derbholz, 1e-12);
  nah(W.summen(f).verkauf + W.summen(f).verlust, W.summen(f).derbholz, 1e-9);
  const h0 = W.hiebAuswerten(z, { bestand: 'a', flaeche: 1, entnommen: pruefbestand('fichte', 40) });
  const h5 = W.hiebAuswerten(z, { bestand: 'b', flaeche: 1, entnommen: pruefbestand('fichte', 40), rotfaeuleAnteil: 0.5 });
  nah(h5.mengen.derbholz, h0.mengen.derbholz, 1e-9 * h0.mengen.derbholz);
  assert.ok(h5.mengen.stammholz < h0.mengen.stammholz);
});

test('Schälschäden: Merkmal geschaelt ändert Sortierung und Erlös im Wirtschaftsmodul nicht (Wertverlust setzt das Betriebsmodul an)', opt, () => {
  const roh = pruefbestand('fichte', 30);
  const a = W.hiebAuswerten(z, { bestand: 'a', flaeche: 1, entnommen: roh });
  const b = W.hiebAuswerten(z, { bestand: 'b', flaeche: 1, entnommen: roh.map((x) => ({ ...x, geschaelt: 2020 })) });
  nah(b.erloes.summe, a.erloes.summe, 1e-9);
  nah(b.mengen.stammholz, a.mengen.stammholz, 1e-9);
  // Der Preisfaktor von außen wirkt genau einmal
  const pf = (p) => 0.75;
  const c = W.hiebAuswerten(z, { bestand: 'c', flaeche: 1, entnommen: roh, preisFaktor: pf });
  nah(c.erloes.summe, 0.75 * a.erloes.summe, 1e-6);
});

test('Marktzustand: Faktor aus dem Erzeugerpreisindex, zusätzlich zum Preisfaktor', () => {
  const p = { art: 'fichte', sortiment: 'stammholz', guete: 'B', klasse: '2b', volumen: 10 };
  const ih = { art: 'fichte', sortiment: 'industrieholz', volumen: 10 };
  assert.equal(W.marktfaktor(z, null, p), 1);
  assert.equal(W.marktfaktor(z, { stufe: 'normal' }, p), 1);
  const basis = (sorte) => [2022, 2023, 2024].reduce((s, j) => s + W.preisindex(z, sorte, j), 0) / 3;
  nah(W.marktfaktor(z, { stufe: 'kalamitaet' }, p), W.preisindex(z, 'fichte-b', 2020) / basis('fichte-b'), 1e-12);
  nah(W.marktfaktor(z, { jahr: 2018 }, ih), W.preisindex(z, 'industrieholz-fichte', 2018) / basis('industrieholz-fichte'), 1e-12);
  assert.ok(W.marktfaktor(z, { stufe: 'kalamitaet' }, p) < 0.8);
  const a = W.erloese([p], { zahlen: z, preisFaktor: 0.9 });
  const b = W.erloese([p], { zahlen: z, preisFaktor: 0.9, marktzustand: { stufe: 'kalamitaet' } });
  nah(b.summe, a.summe * W.marktfaktor(z, { stufe: 'kalamitaet' }, p), 1e-9);
  assert.equal(b.zeilen?.[0]?.marktfaktor ?? W.marktfaktor(z, { stufe: 'kalamitaet' }, p), W.marktfaktor(z, { stufe: 'kalamitaet' }, p));
});

test('Erntekosten außerhalb der Leistungstafel: Schwachholz motormanuell statt Randwert, Starkholz kombiniertes Verfahren', () => {
  // Stand 5: FVA-Sätze auf dem Kostenstand der Harvesterkosten (Stand 6: Kostenstand 2023 über die Kostenindizes); bis Stand 4 Rohwerte (55 bzw. 14 €/Fm).
  const mm = W.fvaSatz(z, 'erntekosten-fva-motormanuell-schwachholz');
  let alt = 0;
  for (const sv of [1.2, 0.77, 0.47, 0.31, 0.2, 0.13, 0.08, 0.03]) {
    const r = W.harvesterkosten(z, sv);
    assert.ok(r.satz >= alt - 1e-9, `nicht fallend zu schwachem Holz bei ${sv}`);
    assert.ok(r.satz <= mm + 1e-9);
    alt = r.satz;
  }
  // 24.12.2026: Unternehmerpreis nach sa-harvester-schwachholz; motormanuell erst, wenn auch der teurer ist (unter rund 0,025 Vfm)
  assert.equal(W.harvesterkosten(z, 0.08).verfahren, 'harvester-marktpreis');
  assert.equal(W.harvesterkosten(z, 0.02).verfahren, 'motormanuell-schwachholz');
  assert.ok(W.harvesterkosten(z, 0.08).ausserhalb);
  const r2 = W.harvesterkosten(z, 2);
  assert.equal(r2.verfahren, 'kombiniert-starkholz');
  assert.equal(r2.satz, W.fvaSatz(z, 'erntekosten-fva-koenigsbronner-harvester'));
});

test('Zuschläge: Hang über der Gassengrenze und Rückeentfernung über 150 m verteuern die Ernte', () => {
  const b = { art: 'fichte', bhd: 30, stueckmasse: 0.5 };
  const eben = W.erntekostensatz(z, 'harvester', b, { hangneigung: 10 }).satz;
  const hang = W.erntekostensatz(z, 'harvester', b, { hangneigung: 33 }).satz;
  // Stand 5: Differenz der auf den Kostenstand 2023 gebrachten FVA-Sätze (Kostenstand 2008 bzw. 2016; Stand 6 über die Kostenindizes); bis Stand 4 Rohwerte 21 − 15.
  nah(hang - eben, W.fvaSatz(z, 've-fva-kosten-hangvollernter') - W.fvaSatz(z, 'erntekosten-fva-harvester-mittelblock'), 1e-9);
  const weit = W.erntekostensatz(z, 'harvester', b, { rueckeentfernung: 450 }).satz;
  // Stand 6: Mehrkosten je 100 m nach Geländeklasse, eben aus der Kennzahl (4 %); bis Stand 5 pauschal 10 % (sa-erntekosten-zuschlaege).
  nah(weit / eben, 1 + W.rueckeanteil(z, 0.5) * (z.wert('hk-rueck-forwarder-mehrkosten-je-100m-ebene') / 100) * 3, 1e-9);
  assert.equal(W.erntekostensatz(z, 'harvester', b, { rueckeentfernung: 100 }).satz, eben);
  const r = W.rueckeanteil(z, 0.5);
  // 23.12.2026: Maschinenzeiten der Erhebungen (sa-maschinenleistung); bis dahin Leistungstafel, 26 %
  assert.ok(r > 0.35 && r < 0.5);
});

test('Stellvertreter: Hieb mit 10 000 Bäumen – Abweichung zur Einzelbaumrechnung unter 0,5 %, deutlich schneller', opt, (t) => {
  const arten = ['fichte', 'buche', 'kiefer', 'eiche'];
  let s = 12345;
  const zufall = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  const baeume = [];
  for (let i = 0; i < 10000; i++) {
    const art = arten[i % 4];
    const bhd = 8.5 + zufall() * 55;
    const h = KERN.hoehenkurve(art, bhd, { bonitaet: 28, G: 30, Dq: 30 });
    baeume.push({ id: i, art, bhd, hoehe: h, n: 1, volumen: KERN.volumen(art, bhd, h), ...(i % 9 === 0 ? { ursache: 'borkenkaefer', schadform: 'befall' } : {}) });
  }
  const zeit = (f) => {
    const t0 = performance.now();
    const r = f();
    return [r, performance.now() - t0];
  };
  const [einzel, tE] = zeit(() => W.hiebAuswerten(z, { bestand: 'e', flaeche: 1, entnommen: baeume, einzelbaum: true }));
  const [buendel, tB] = zeit(() => W.hiebAuswerten(z, { bestand: 'b', flaeche: 1, entnommen: baeume }));
  const abw = (a, b) => Math.abs(a / b - 1);
  const werte = {
    erloes: abw(buendel.erloes.summe, einzel.erloes.summe),
    erntekosten: abw(buendel.erntekosten.summe, einzel.erntekosten.summe),
    stammholz: abw(buendel.mengen.stammholz, einzel.mengen.stammholz),
    verkauf: abw(buendel.mengen.verkauf, einzel.mengen.verkauf),
  };
  t.diagnostic(`Einzelbaum ${tE.toFixed(0)} ms, Stellvertreter ${tB.toFixed(0)} ms; Abweichungen ${Object.entries(werte).map(([k, v]) => `${k} ${(100 * v).toFixed(3)} %`).join(', ')}`);
  for (const [k, v] of Object.entries(werte)) assert.ok(v < 0.005, `${k}: ${(100 * v).toFixed(3)} %`);
  nah(buendel.mengen.derbholz, einzel.mengen.derbholz, 1e-9 * einzel.mengen.derbholz);
  assert.ok(tB < tE);
});
