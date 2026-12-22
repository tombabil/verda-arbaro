// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Tests der Zähl- und Weiserverfahren (zaehlung.js).

import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as W from '../index.js';
import { eintrag, BENUTZT } from '../parameter.js';

const nah = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol, `${a} ≠ ${b}`);
const wert = (id) => eintrag(id).wert;

function lcg(seed = 7) {
  let x = seed;
  return () => { x = (x * 16807) % 2147483647; return (x - 1) / 2147483646; };
}

test('Kamera-Streuung trifft beide Eichpunkte (20 Kameras, Untergrenze) und fällt mit der Kamerazahl', () => {
  nah(W.zaehlKameraCv('reh', 20), wert('wk-rem-cv-reh-20kameras'));
  nah(W.zaehlKameraCv('rot', 20), wert('wk-rem-cv-rothirsch-20kameras'));
  // 60 Standorte: Wurzelformel 0,42 · √(1/3) = 0,2425 ≈ belegte 0,24
  nah(W.zaehlKameraCv('reh', 60), 0.2425, 0.001);
  assert.ok(Math.abs(W.zaehlKameraCv('reh', 60) - wert('wk-rem-cv-reh-60kameras')) < 0.005);
  nah(W.zaehlKameraCv('rot', 200), wert('wk-rem-cv-rothirsch-plateau'));
  nah(W.zaehlKameraCv('schwarz', 20), wert('wk-rem-cv-mittel-20kameras'));
  assert.ok(W.zaehlKameraCv('reh', 10) > W.zaehlKameraCv('reh', 40));
  assert.equal(W.zaehlKameraCv('reh', 0), Infinity);
});

test('Wildkamera: Erwartungswert unverzerrt im Raster, am Wechsel zu hoch; Ausfälle erhöhen die Streuung', () => {
  const r = W.zaehlWildkamera({ art: 'reh', dichte: 10, kameras: 20 });
  nah(r.erwartung, 10);
  nah(r.messwert, 10);
  nah(r.wirksameKameras, 20 * (1 - wert('wk-ausfall-kameras') / 100));
  assert.ok(r.cv > wert('wk-rem-cv-reh-20kameras'));
  const w = W.zaehlWildkamera({ art: 'reh', dichte: 10, kameras: 20, standort: 'wechsel' });
  nah(w.erwartung, 10 * (1 + wert('wk-wechsel-erfassung-hirsch') / 100));
  assert.throws(() => W.zaehlWildkamera({ art: 'reh', dichte: 10, kameras: 20, standort: 'kirrung' }));
  assert.equal(W.zaehlWildkamera({ art: 'reh', dichte: 10, kameras: 0 }).gueltig, false);
  assert.ok(W.zaehlWildkamera({ art: 'reh', dichte: 10, kameras: 20, laufzeitTage: 10 }).hinweise.some((h) => /nicht belastbar/.test(h)));
});

test('Wildkamera: Kosten aus Gerätepreis, Sichtung mit KI-Vorfilter deutlich kürzer', () => {
  const r = W.zaehlWildkamera({ art: 'rot', dichte: 3, kameras: 20 });
  assert.deepEqual(r.aufwand.euro.anschaffung.spanne, eintrag('wk-kamera-preis-forschung').spanne.map((p) => 20 * p));
  assert.equal(r.aufwand.euro.anschaffung.status, 'belegt');
  const ki = W.zaehlWildkamera({ art: 'rot', dichte: 3, kameras: 20, kiVorfilter: true });
  nah(ki.aufwand.arbeitsstunden.sichtung.wert, r.aufwand.arbeitsstunden.sichtung.wert * (1 - wert('wk-ki-vorfilter-einsparung') / 100));
  assert.ok(ki.aufwand.wartezeitTage.wert < r.aufwand.wartezeitTage.wert);
  assert.equal(r.aufwand.arbeitsstunden.status, 'teilweise belegt'); // Besuchszeit und Bildzahl sind Annahmen/Schätzung
});

test('Zufallsmessungen: deterministisch, streuen wie angegeben um den Erwartungswert', () => {
  const a = W.zaehlWildkamera({ art: 'reh', dichte: 10, kameras: 40 }, lcg(3));
  const b = W.zaehlWildkamera({ art: 'reh', dichte: 10, kameras: 40 }, lcg(3));
  assert.equal(a.messwert, b.messwert);
  const z = lcg(11);
  const werte = [];
  for (let i = 0; i < 4000; i++) werte.push(W.zaehlKotgenetik({ art: 'rot', dichte: 5, flaeche_ha: 12000 }, z).messwert);
  const m = werte.reduce((s, x) => s + x, 0) / werte.length;
  const sd = Math.sqrt(werte.reduce((s, x) => s + (x - m) ** 2, 0) / werte.length);
  const ref = W.zaehlKotgenetik({ art: 'rot', dichte: 5, flaeche_ha: 12000 });
  assert.ok(Math.abs(m / 5 - 1) < 0.02, `Mittel ${m}`);
  assert.ok(Math.abs(sd / m - ref.cv) < 0.02, `CV ${sd / m} gegen ${ref.cv}`);
  // fester systematischer Faktor je Revier
  const f = W.zaehlLosung({ art: 'reh', dichte: 10, flaeche_ha: 1000, systematischerFaktor: 1.2 }, lcg(5));
  assert.equal(f.erfassungsfaktor.gezogen, 1.2);
  assert.throws(() => W.zaehlFormblatt({ art: 'reh', dichte: 5 }, 0.3));
});

test('Losungszählung: Haufen nach Rate und Fläche, Streuung fällt mit der Haufenzahl, Freiwillige finden weniger', () => {
  const klein = W.zaehlLosung({ art: 'rot', dichte: 4, flaeche_ha: 300 });
  const gross = W.zaehlLosung({ art: 'rot', dichte: 4, flaeche_ha: 300, trakte: 200 });
  nah(gross.haufenErwartet, 4 / 100 / 10000 * 100 * 200 * 100 * wert('bs-losung-defaekation-rotwild-eberswalde'));
  assert.ok(gross.cv < klein.cv);
  // Untergrenze der Streuung ist die Winterwitterung (rund 0,25)
  const sehrGross = W.zaehlLosung({ art: 'rot', dichte: 4, flaeche_ha: 300, trakte: 100000 });
  assert.ok(sehrGross.cv > 0.22 && sehrGross.cv < 0.28, `${sehrGross.cv}`);
  const frei = W.zaehlLosung({ art: 'rot', dichte: 4, flaeche_ha: 300, zaehler: 'freiwillige' });
  nah(frei.erwartung, 4 * wert('bs-losung-freiwillige-findrate') / 100);
  // Ratenfaktor 14/20 bis 20/14, Mitte 1
  const r = W.zaehlLosung({ art: 'reh', dichte: 8, flaeche_ha: 500 });
  nah(r.erfassungsfaktor.spanne[0], 0.7);
  nah(r.erfassungsfaktor.mittel, 1);
  assert.equal(W.zaehlLosung({ art: 'schwarz', dichte: 3, flaeche_ha: 500 }).gueltig, false);
  nah(r.aufwand.euro.wert, 500 * wert('bs-losung-kosten-ha'));
});

test('Scheinwerfer: nur Rotwild, Erfassung 45 % bei ausgeglichenem Geschlechterverhältnis, Offenland nötig', () => {
  const r = W.zaehlScheinwerfer({ dichte: 4, flaeche_ha: 3000 });
  nah(r.erwartung, 4 * (0.5 * wert('bs-scheinwerfer-erfassung-kahlwild') + 0.5 * wert('bs-scheinwerfer-erfassung-hirsche')));
  nah(r.erfassungsfaktor.mittel, 0.45, 1e-12); // Hunsrück 2012: 45 % des genetischen Bestands gesehen
  const kahl = W.zaehlScheinwerfer({ dichte: { w: 4, m: 0 }, flaeche_ha: 3000 });
  nah(kahl.erfassungsfaktor.mittel, wert('bs-scheinwerfer-erfassung-kahlwild'));
  assert.ok(W.zaehlScheinwerfer({ dichte: 4, flaeche_ha: 3000, naechte: 1 }).cv > r.cv);
  assert.equal(W.zaehlScheinwerfer({ dichte: 4, flaeche_ha: 3000, offenlandAnteil: 0.3 }).gueltig, false);
  assert.equal(W.zaehlScheinwerfer({ art: 'reh', dichte: 4, flaeche_ha: 3000 }).gueltig, false);
  assert.ok(r.faktorBereich95[1] < 1); // liegt immer unter dem Bestand
});

test('Formblatt, Wärmebild, Kotgenetik: Faktoren und Status aus den Kennzahlen', () => {
  const f = W.zaehlFormblatt({ art: 'reh', dichte: 10 });
  nah(f.erwartung, 10 * wert('bs-spiel-formblatt-erfassungsfaktor'));
  assert.equal(f.fehlerStatus, 'angenommen'); // Kennzahl selbst Status „schaetzung“
  const w = W.zaehlWaermebild({ art: 'reh', dichte: 10, flaeche_ha: 800 });
  assert.ok(w.erwartung < 10 && w.erwartung > 5.8);
  assert.equal(W.zaehlWaermebild({ art: 'rot', dichte: 3, flaeche_ha: 800 }).gueltig, false);
  const g = W.zaehlKotgenetik({ art: 'rot', dichte: 3.3, flaeche_ha: 5000 });
  nah(g.erwartung, 3.3);
  // Vertrauensbereich Pfälzerwald 2,5–4,4 um 3,3 wird reproduziert (Breite auf der Log-Skala)
  const [lo, hi] = g.vertrauensbereich95;
  nah(Math.log(hi / lo), Math.log(4.4 / 2.5), 1e-9);
  assert.ok(g.hinweise.some((h) => /Hegegemeinschaft/.test(h)));
  assert.equal(W.zaehlKotgenetik({ art: 'dam', dichte: 2, flaeche_ha: 5000 }).gueltig, false);
});

test('Streckenrückrechnung: Verordnungslogik ergibt im Gleichgewicht den Mindestbestand (Faktor k0)', () => {
  const r = W.erzeugeRevier({ flaeche_ha: 20000 });
  for (let i = 0; i < 4; i++) W.wildJahr(r);
  const s = W.zaehlStreckenrueckrechnung({ art: 'reh', revier: r });
  const k0 = 1 - Math.pow(1 / W.PARAMETER.population.kapazitaetVielfaches, W.PARAMETER.population.kapazitaetExponent);
  nah(s.messwert / W.dichten(r).reh, k0, 1e-6);
  assert.ok(s.messwert < W.dichten(r).reh);
  // Erzgebirgsformel: Bestand = Strecke ÷ Zuwachsrate × 2 (bei Rotwild mit der Thüringer Rate 0,75)
  const rot = W.zaehlStreckenrueckrechnung({ art: 'rot', strecken: [30, 30], flaeche_ha: 1000 });
  nah(rot.messwert, 3 / 0.75 * 2);
  assert.equal(rot.cvStreckenreihe, 0);
  assert.ok(rot.hinweise.some((h) => /ha/.test(h))); // unter der Mindestfläche
  assert.equal(W.zaehlStreckenrueckrechnung({ art: 'reh', strecken: [], flaeche_ha: 100 }).gueltig, false);
});

test('Weisergatter: Wildeinfluss aus verbiss(), Paarfehler fällt mit der Paarzahl, Aussagekraft in Stufen', () => {
  const v = W.verbiss({ dichte: { reh: 10 } });
  const g1 = W.zaehlWeisergatter({ verbiss: v, paare: 1 });
  const g5 = W.zaehlWeisergatter({ verbiss: v, paare: 5 });
  const g30 = W.zaehlWeisergatter({ verbiss: v, paare: 30 });
  assert.deepEqual([g1.aussagekraft, g5.aussagekraft, g30.aussagekraft], ['ampel', 'mittelwert-mit-spanne', 'gesichert']);
  nah(g5.cvWildeinfluss, 0.3 / Math.sqrt(5));
  const e = g5.arten.eiche;
  assert.ok(e.verbissInnenProzent < 0.1 * e.verbissAussenProzent);
  assert.ok(e.wildeinfluss > 0 && e.hoehenverhaeltnis < 1);
  assert.ok(g5.arten.eiche.wildeinfluss > g5.arten.fichte.wildeinfluss);
  // kein Wild: kein Einfluss; mehr Wild: mehr Einfluss
  const leer = W.zaehlWeisergatter({ verbiss: W.verbiss({ dichte: { reh: 0 } }), paare: 5 });
  assert.equal(leer.arten.eiche.wildeinfluss, 0);
  const viel = W.zaehlWeisergatter({ verbiss: W.verbiss({ dichte: { reh: 20 } }), paare: 5 });
  assert.ok(viel.arten.eiche.wildeinfluss > e.wildeinfluss);
  // Aufwand: Bau und Aufnahme aus den Kennzahlen
  nah(g5.aufwand.arbeitsstunden.bau.spanne[0], 5 * eintrag('bs-wg-bau-personenstunden').spanne[0]);
  nah(g5.aufwand.euro.wert, 5 * wert('bs-wg-foerderung-by'));
  nah(1 - (1 - g5.ausfallJeJahr) ** 10, 1 - wert('bs-wg-intakt-niederoesterreich') / 100, 1e-9);
  const geb = W.zaehlWeisergatter({ verbiss: v, paare: 5, gebirge: true });
  nah((1 - geb.ausfallJeJahr) ** 9, wert('bs-wg-intakt-duerrenstein') / 100, 1e-9);
  // mit Zufall: binomial, reproduzierbar
  const a = W.zaehlWeisergatter({ verbiss: v, paare: 5 }, lcg(2));
  const b = W.zaehlWeisergatter({ verbiss: v, paare: 5 }, lcg(2));
  assert.deepEqual(a.arten, b.arten);
  const treffer = a.arten.eiche.verbissAussenProzent * a.arten.eiche.pflanzen / 100;
  nah(treffer, Math.round(treffer), 1e-9);
});

test('Verbissaufnahme: binomialer Fehler, gutachterliche Auswahl zu niedrig, erkennbare Änderung', () => {
  const v = W.verbiss({ dichte: { reh: 8 } });
  const r = W.zaehlVerbissaufnahme({ verbiss: v, flaechen: 30, anteile: { eiche: 1 } });
  const e = r.arten.eiche;
  assert.equal(e.pflanzen, 30 * wert('bs-vi-pflanzen-je-flaeche-by'));
  const p = e.erwartungProzent / 100;
  nah(e.standardfehlerProzentpunkte, 100 * Math.sqrt(p * (1 - p) / e.pflanzen));
  assert.ok(e.vertrauensbereich95Prozent[0] < e.verbissProzent && e.vertrauensbereich95Prozent[1] > e.verbissProzent);
  const gut = W.zaehlVerbissaufnahme({ verbiss: v, flaechen: 30, anteile: { eiche: 1 }, auswahl: 'gutachterlich' });
  nah(gut.arten.eiche.erwartungProzent, 0.7 * e.erwartungProzent);
  // ±200/√n liegt an allen drei Belegpunkten auf der vorsichtigen Seite
  assert.ok(W.zaehlErkennbareAenderung(wert('bs-vi-stichprobe-15pp')) <= 15);
  assert.ok(W.zaehlErkennbareAenderung(eintrag('bs-vi-stichprobe-8pp').spanne[1]) >= 8);
  assert.ok(W.zaehlErkennbareAenderung(eintrag('bs-vi-stichprobe-5pp').spanne[1]) >= 5);
  assert.ok(W.zaehlPflanzenFuerAenderung(15) <= wert('bs-vi-stichprobe-15pp'));
  nah(r.aufwand.arbeitsstunden.wert, 30);
  assert.equal(r.aufwand.euro, null);
});

test('Vergleich: jedes Verfahren nennt Kosten, Wartezeit, Streuung und Status; Kennungen sind benutzt', () => {
  const liste = W.zaehlVergleich({ art: 'rot', dichte: 4, flaeche_ha: 3000, strecken: [40, 44] });
  const namen = liste.map((x) => x.verfahren);
  for (const v of ['formblatt', 'wildkamera-rem', 'losungszaehlung', 'scheinwerferzaehlung', 'kotgenetik', 'streckenrueckrechnung']) assert.ok(namen.includes(v), v);
  const kg = liste.find((x) => x.verfahren === 'kotgenetik');
  const sw = liste.find((x) => x.verfahren === 'scheinwerferzaehlung');
  assert.ok(kg.euro[0] > sw.euro[1]); // Genetik teurer, aber unverzerrt
  assert.ok(kg.faktorBereich95[0] > sw.faktorBereich95[1] - 0.2);
  for (const r of [W.zaehlWildkamera({ art: 'rot', dichte: 4, kameras: 20 }), W.zaehlLosung({ art: 'rot', dichte: 4, flaeche_ha: 3000 })]) {
    for (const k of r.kennungen) {
      assert.ok(BENUTZT.has(k.id), k.id);
      assert.ok(['fehler', 'aufwand'].includes(k.rolle));
      assert.ok(k.status);
    }
  }
});
