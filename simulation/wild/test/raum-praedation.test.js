// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Stand 22.12.2026: Streifgebiete und Abwanderung, Wolf und Luchs als wählbare Annahme, flache
// Dichte-Verbiss-Beziehung, artweiser Höhenverlust und Zusatzsterben, Schäle an Nebenbaumarten.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as W from '../index.js';
import { eintrag, erzeugeParameter } from '../parameter.js';

const P = W.PARAMETER;
const kz = (id) => eintrag(id);
const nah = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol, `${a} ≠ ${b}`);
const zwischen = (x, [a, b], text) => assert.ok(x >= a && x <= b, `${text}: ${x} nicht in [${a}, ${b}]`);
const LANDESMITTEL = { reh: P.arten.reh.referenzdichte, rot: P.population.anteilRotwildgebiete * P.arten.rot.referenzdichte };
const RWG = { reh: P.arten.reh.referenzdichte, rot: P.arten.rot.referenzdichte };

test('Streifgebiete: einheitlich Kernel 95 %, keine MCP-Werte im Rechenweg', () => {
  assert.equal(W.austauschflaeche('reh'), kz('rn-reh-streifgebiet-kde95').wert);
  assert.equal(W.austauschflaeche('reh', P, { landschaft: 'waldgebiet' }), kz('wi-streifgebiet-reh-sommer').wert);
  assert.deepEqual([W.austauschflaeche('rot'), W.austauschflaeche('rot', P, { geschlecht: 'm' })], kz('wi-streifgebiet-rothirsch-jahr').spanne);
  assert.equal(W.austauschflaeche('schwarz'), kz('rn-sw-streifgebiet-kde95-mv').wert);
  assert.equal(W.austauschflaeche('muffel'), kz('wa-muffel-aktionsraum-kernel95').wert);
  // Prüfstein Thüringen (MCP über die ganze Laufzeit): größer als die Kernel-Werte, wie bei Reh und Muffel
  assert.ok(kz('rn-rot-streifgebiet-alttier-th').wert > W.austauschflaeche('rot'));
  assert.ok(kz('rn-rot-streifgebiet-hirsch-th').wert > W.austauschflaeche('rot', P, { geschlecht: 'm' }));
  assert.ok(kz('rn-reh-streifgebiet-mcp95').wert > W.austauschflaeche('reh'));
  assert.ok(kz('wa-muffel-aktionsraum-mcp').wert > W.austauschflaeche('muffel'));
});

test('Abwanderung junger Rehe: nimmt mit der Reviergröße langsam ab und hält große Reviere offen', () => {
  assert.ok(W.abwandererVerlassen(100) > 0.95 && W.abwandererVerlassen(10000) < W.abwandererVerlassen(1000));
  nah(W.abwandererVerlassen(10000), Math.exp(-5 / kz('rn-reh-abwanderung-distanz').wert));
  assert.equal(W.abwanderungsanteil('rot', 1000, 0.3), 0); // nur beim Reh belegt
  const r = W.erzeugeRevier({ flaeche_ha: 1000 });
  const e = W.wildJahr(r);
  const k = e.arten.reh.austauschanteilKlassen;
  assert.ok(k.abwanderung > 0.05 && k.weiblich > W.austauschanteil('reh', 1000));
  // Waldgebiet: kleinerer Abwanderungsanteil (rn-reh-abwanderung-anteil, Spanne[0])
  assert.ok(W.abwanderungsanteil('reh', 1000, 0.3, P, { landschaft: 'waldgebiet' }) < W.abwanderungsanteil('reh', 1000, 0.3));
});

test('Wolf und Luchs: Standard keine Wirkung; Zahl wirkt wie bisher auf alle Arten', () => {
  const a = W.erzeugeRevier({ flaeche_ha: 500, rotwildgebiet: 'harz' });
  const b = W.erzeugeRevier({ flaeche_ha: 500, rotwildgebiet: 'harz' });
  const ea = W.wildJahr(a);
  const eb = W.wildJahr(b, { praedation: { wolf: 'keine', luchs: 'keine' } });
  nah(ea.arten.reh.dichteNachher, eb.arten.reh.dichteNachher);
  const z = W.praedationJeArt({ wolf: 0.05, luchs: 0.03 }, a);
  for (const art of W.WILDARTEN) nah(z[art], 0.08);
});

test('Wolf: Stufen mit Spanne; Prüfsteine Lausitz (rund 10 % der Sterblichkeit) und Italien (Jagd 8–9 : 1)', () => {
  const d = RWG;
  const strecke = { reh: P.arten.reh.streckendichte, rot: P.arten.rot.streckendichte, schwarz: P.arten.schwarz.streckendichte };
  const st = (s) => W.wolfPruefsteine(W.praedationsraten({ dichte: { ...d, schwarz: P.arten.schwarz.referenzdichte }, wolf: s }).risse.wolf, strecke);
  const n = st('niedrig'); const m = st('mittel'); const h = st('hoch');
  assert.ok(n.anteilWolfAnSterblichkeit < m.anteilWolfAnSterblichkeit && m.anteilWolfAnSterblichkeit < h.anteilWolfAnSterblichkeit);
  // Lausitz: Größenordnung 10 % (Schätzung) – die Spanne niedrig–hoch soll sie einschließen
  assert.ok(n.anteilWolfAnSterblichkeit < m.sollAnteil && h.anteilWolfAnSterblichkeit > m.sollAnteil);
  zwischen(m.anteilWolfAnSterblichkeit, [0.5 * m.sollAnteil, 2 * m.sollAnteil], 'Wolfsanteil mittel');
  // Italien 8–9 : 1 beim Reh: nur die Stufe „niedrig“ erreicht es; „mittel“ liegt darunter (PRUEFBERICHT 10.2)
  zwischen(n.jagdZuWolf.reh, [m.sollJagdZuWolf[0], 1.5 * m.sollJagdZuWolf[1]], 'Jagd zu Wolf Reh niedrig');
  // Stückanteile: Reh vorn, ohne Dam/Muffel keine Anteile für sie
  const s = W.wolfStueckanteile({ reh: true, rot: true, schwarz: true });
  nah(s.reh + s.rot + s.schwarz, 1);
  assert.ok(s.reh > s.schwarz && s.schwarz > s.rot && s.dam === 0);
  const s2 = W.wolfStueckanteile({ reh: true, rot: true, schwarz: true, muffel: true });
  assert.ok(s2.muffel > 0);
});

test('Luchs: Rate auf Reh in der Größenordnung Schwedens (11 %/a), nur Reh', () => {
  const r = W.praedationsraten({ dichte: { reh: P.arten.reh.referenzdichte, rot: 3 }, luchs: 'hoch' });
  zwischen(r.luchs.reh, [P.praedation.luchs.rateSchweden / 1.5, P.praedation.luchs.rateSchweden * 1.5], 'Luchs hoch');
  assert.equal(r.luchs.rot, 0);
  assert.ok(r.spanne.luchs.reh[0] < r.spanne.luchs.reh[1]);
  assert.equal(r.status, 'spielannahme');
});

test('Wolf im Jahreslauf: senkt die Dichte gegenüber ohne Wolf, Verlust wird ausgewiesen', () => {
  const lauf = (wolf) => {
    const r = W.erzeugeRevier({ flaeche_ha: 2000, zusammenhaengend_ha: 2000, rotwildgebiet: 'thueringer-wald' });
    let e;
    for (let i = 0; i < 5; i++) e = W.wildJahr(r, { praedation: { wolf } });
    return { d: W.dichten(r), e };
  };
  const ohne = lauf('keine'); const mit = lauf('mittel');
  assert.ok(mit.d.reh < ohne.d.reh && mit.d.rot < ohne.d.rot);
  assert.ok(mit.e.arten.reh.praedationVerlust > 0 && ohne.e.arten.reh.praedationVerlust === 0);
});

test('Wolf: Verlagerung des Verbisses nur als Wahl (Białowieża-Verhältnis)', () => {
  const r = Math.log(1 - P.praedation.wolf.verbissKerngebiet) / Math.log(1 - P.praedation.wolf.verbissTerritoriumUebrig);
  nah(W.wolfVerbissFaktor('kerngebiet'), r);
  nah(W.wolfVerbissFaktor('ausweichgebiet'), 1 / r);
  const v0 = W.verbiss({ dichte: LANDESMITTEL });
  const vk = W.verbiss({ dichte: LANDESMITTEL, wolfLage: 'kerngebiet' });
  assert.ok(vk.arten.eiche[0].verbiss < v0.arten.eiche[0].verbiss);
  assert.throws(() => W.wolfVerbissFaktor('irgendwo'));
});

test('Dichte-Verbiss flach: Eichung bei Druck 1 unverändert, Rotwild-Zuschlag mindestens 10 %, ε = 1 ergibt die alte Form', () => {
  const v = W.verbiss({ dichte: LANDESMITTEL });
  nah(v.druckGesamt, 1);
  nah(v.arten.alh[0].verbiss, P.verbiss.referenz.alh, 1e-9);
  // Zuschlag bei Anwesenheit von Rotwild (vb-dw-zuschlag-rot-gams: mindestens 10 %)
  const reh = W.verbiss({ dichte: { reh: P.arten.reh.referenzdichte } }).arten.alh[0].verbiss;
  const rot = W.verbiss({ dichte: RWG }).arten.alh[0].verbiss;
  assert.ok(rot / reh - 1 >= kz('vb-dw-zuschlag-rot-gams').wert / 100);
  // Im häufigen Dichtebereich (über der Untergrenze) flach: doppelte Rehdichte, Elastizität im Bereich der Spanne
  const doppelt = W.verbiss({ dichte: { reh: 2 * P.arten.reh.referenzdichte } }).arten.alh[0].verbiss;
  const el = Math.log(doppelt / reh) / Math.log(2);
  zwischen(el, [0.5 * P.verbiss.dichteExponentSpanne[0], P.verbiss.dichteExponentSpanne[1]], 'Elastizität');
  // Unter der Untergrenze linear bis null: fast kein Wild, fast kein Verbiss
  nah(P.verbiss.dichteUntergrenze, kz('sa-verbiss-dichte-untergrenze').wert / kz('wi-streckendichte-rehwild-th-gesamt-2022').wert);
  assert.ok(W.verbiss({ dichte: { reh: 0.1 } }).arten.alh[0].verbiss < 0.02);
  // ε = 1: frühere Form p = 1 − exp(−λ_ref · B_k)
  const alt = erzeugeParameter({ verbiss: { dichteExponent: 1 } });
  const va = W.verbiss({ dichte: RWG }, alt);
  nah(va.arten.eiche[0].verbiss, 1 - Math.exp(Math.log(1 - P.verbiss.referenz.eiche) * va.druck[0]), 1e-12);
});

test('Höhenverlust und Zusatzsterben artweise', () => {
  assert.equal(W.hoehenverlustJahre('buche'), 0.5);
  assert.equal(W.hoehenverlustJahre('fichte'), 0.3);
  assert.equal(W.hoehenverlustJahre('tanne'), 2);
  assert.equal(W.hoehenverlustJahre('eiche'), 1);
  nah(P.verbiss.sterbeFaktor.buche, kz('vb-dw-ueberleben-minus-einmalschnitt-buche').wert / kz('vb-dw-ueberleben-minus-einmalschnitt-ahorn').wert);
  const v = W.verbiss({ dichte: RWG }).arten;
  nah(v.buche[0].zusatzsterberate, P.verbiss.mehrfachSterben * P.verbiss.sterbeFaktor.buche * v.buche[0].verbiss ** 2);
  nah(v.buche[0].zuwachsfaktor, 1 - 0.5 * v.buche[0].verbiss);
});

test('[unabhängig] Schäle im Landesmittel gegen Neuschäle der BWI 2022 Thüringen (Fichte)', () => {
  const s = W.schaele({ dichte: LANDESMITTEL });
  const bwi = P.schaele.bwiNeuschaeleFichte2022;
  // verschiedene BHD-Bereiche (4–20 cm gegen ab 7 cm): Faktor 1,5 Toleranz
  zwischen(s.arten.fichte.anteilNeuJeJahr / bwi, [1 / 1.5, 1.5], 'Fichte Modell/BWI');
  assert.ok(s.arten.kiefer.anteilNeuJeJahr > 0 && s.arten.kiefer.anteilNeuJeJahr < 0.1 * s.arten.fichte.anteilNeuJeJahr);
});
