// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Szenarien „Wenige Hektar“ (30 Jahre) und „Kleine Eigenjagd“ (50 Jahre): Bilanzen (Bäume, Volumen,
// Totholz, Kasse), Plausibilitätsgrenzen, Determinismus und mehrere Startwerte.
// Die Grenzen sind bewusst weit: Sie fangen Fehler der Kopplung (Doppelzählung, verlorene Bäume,
// falsche Vorzeichen), nicht Feinheiten der Module. Begründung je Grenze im Prüfbericht.

import test from 'node:test';
import assert from 'node:assert/strict';
import { laufSzenario, SZENARIEN } from '../szenarien/index.js';
import { zahl, reihe } from '../daten.js';
import { kennzahl as kennzahlEreignisse, wert as wertEreignisse } from '../../ereignisse/kennzahlen.js';

const laeufe = new Map();
function lauf(id, plan, o = {}) {
  const k = JSON.stringify([id, plan, o]);
  if (!laeufe.has(k)) laeufe.set(k, laufSzenario(id, plan, o));
  return laeufe.get(k);
}

const EPS = 1e-6;

/** Prüft alle Bilanzen eines Laufs. */
function pruefeBilanzen(r, name) {
  const s = r.start;
  let kasse = s.kasse;
  // Datensätze je Bestand: Start + Einwuchs = Ende + verschwunden, jeder genau einmal
  const vorhanden = new Map(r.betrieb.bestaende.map((B) => [B.id, new Set()]));
  for (const key of s.ids) {
    const [bid, id] = key.split(':');
    vorhanden.get(bid).add(Number(id));
  }
  const jeVerschwunden = new Map();
  for (const p of r.protokolle) {
    for (const [nameB, b] of [['volumenbilanz', p.volumenbilanz], ['stammzahlbilanz', p.stammzahlbilanz], ['totholzbilanz', p.totholzbilanz]]) {
      assert.ok(Math.abs(b.rest) < EPS * Math.max(1, b.anfang), `${name} ${p.jahr} ${nameB} Rest ${b.rest}`);
    }
    // Kasse: Anfang + Einnahmen − Ausgaben, Anfang = Ende des Vorjahres
    assert.ok(Math.abs(p.kasse.anfang - kasse) < EPS, `${name} ${p.jahr} Kassenanfang`);
    assert.ok(Math.abs(p.kasse.ende - (p.kasse.anfang + p.kasse.einnahmen - p.kasse.ausgaben)) < EPS, `${name} ${p.jahr} Kasse`);
    kasse = p.kasse.ende;
    for (const b of p.bestaende) {
      const da = vorhanden.get(b.id);
      const abgaenge = new Set([...b.ids.entnommen, ...b.ids.gestorben, ...b.ids.schaden]);
      for (const id of abgaenge) assert.ok(da.has(id), `${name} ${p.jahr} ${b.id}: Abgang ${id} war nicht im Bestand`);
      for (const id of b.ids.einwuchs) {
        assert.ok(!da.has(id) && !jeVerschwunden.has(`${b.id}:${id}`), `${name} ${p.jahr}: Einwuchs-Kennung ${id} doppelt`);
        da.add(id);
      }
      for (const id of b.ids.weg) {
        const k = `${b.id}:${id}`;
        assert.ok(!jeVerschwunden.has(k), `${name}: ${k} zweimal abgegangen`);
        assert.ok(abgaenge.has(id), `${name} ${p.jahr}: ${k} verschwunden ohne Abgangsursache`);
        jeVerschwunden.set(k, p.jahr);
        da.delete(id);
      }
      // Volumen- und Stammzahlbilanz des Bestands
      assert.ok(Math.abs(b.volumenbilanz.rest) < EPS * Math.max(1, b.volumenbilanz.anfang));
      assert.ok(Math.abs(b.stammzahlbilanz.rest) < EPS * Math.max(1, b.stammzahlbilanz.anfang));
    }
  }
  for (const B of r.betrieb.bestaende) {
    const ende = new Set(B.bestand.baeume.map((b) => b.id));
    assert.deepEqual([...vorhanden.get(B.id)].sort((a, b) => a - b), [...ende].sort((a, b) => a - b), `${name} ${B.id}: Endbestand passt nicht zur Kette`);
  }
  // Volumenbilanz über den ganzen Lauf (Summe der Jahre)
  const sum = (f) => r.protokolle.reduce((t, p) => t + f(p.volumenbilanz), 0);
  const v0 = r.protokolle[0].volumenbilanz.anfang;
  const v1 = r.protokolle.at(-1).volumenbilanz.ende;
  const rest = v1 - (v0 + sum((b) => b.zuwachs) + sum((b) => b.einwuchs) - sum((b) => b.nutzung) - sum((b) => b.mortalitaet) - sum((b) => b.schaeden));
  assert.ok(Math.abs(rest) < 1e-6 * v0, `${name}: Volumenbilanz über den Lauf ${rest}`);
}

const letzte = (r) => r.zeitreihe.at(-1);
const nadel = (a) => (a.fichte ?? 0) + (a.kiefer ?? 0) + (a.laerche ?? 0) + (a.douglasie ?? 0);

test('Wenige Hektar: Bilanzen aller drei Pläne über 30 Jahre', () => {
  for (const plan of Object.keys(SZENARIEN['wenige-hektar'].plaene)) pruefeBilanzen(lauf('wenige-hektar', plan), plan);
});

test('Wenige Hektar: Plausibilität', () => {
  const nichts = lauf('wenige-hektar', 'nichts_tun');
  const zaun = lauf('wenige-hektar', 'fichtenumbau_zaun');
  const ohne = lauf('wenige-hektar', 'fichtenumbau_ohne_zaun');
  const s = nichts.start.groessen.jeHa;
  assert.ok(s.V > 300 && s.V < 500, `Startvorrat ${s.V}`);
  for (const r of [nichts, zaun, ohne]) {
    for (const z of r.zeitreihe) {
      const zuwachsJeHa = (z.zuwachsM3 + 0) / 5;
      assert.ok(zuwachsJeHa > 2 && zuwachsJeHa < 20, `${z.jahr} Zuwachs ${zuwachsJeHa} m³/ha`);
      assert.ok(z.V > 50 && z.V < 900, `${z.jahr} Vorrat ${z.V}`);
    }
  }
  // Nichtstun: Totholz steigt, die Kasse sinkt um die Fixkosten, die Fichte bleibt (Vorrat: eigene Prüfung unten)
  assert.ok(letzte(nichts).totholz > 10);
  assert.ok(letzte(nichts).kasse < 0 && letzte(nichts).kasse > -20000, `Kasse ${letzte(nichts).kasse}`);
  assert.ok(nichts.zeitreihe.every((z) => z.nutzungM3 === 0));
  assert.ok(letzte(nichts).anteileG.fichte > 0.5);
  // Umbau: Fichte geräumt, Buche und Tanne im Bestand, Kasse positiv
  for (const r of [zaun, ohne]) {
    const a = letzte(r).anteileG;
    assert.ok(nadel(a) < 0.1, `Nadelholzanteil ${nadel(a)}`);
    assert.ok((a.buche ?? 0) + (a.tanne ?? 0) > 0.6, `Buche+Tanne ${JSON.stringify(a)}`);
    assert.ok((a.tanne ?? 0) > 0.05, 'Tanne nicht eingewachsen');
    assert.ok(letzte(r).kasse > 0);
    const gepflanzt = r.protokolle[0].bestaende.find((b) => b.id === 'fichte').gepflanzt;
    assert.equal(gepflanzt, 3 * 1500 + 3 * 1250);
  }
  // Zaun: weniger Verbiss der Mischbaumarten im Fichtenbestand, solange er steht; kostet Geld
  const verbFichte = (r, t) => r.protokolle[t - 1].bestaende.find((b) => b.id === 'fichte').wild.verbissMischProzent;
  for (let t = 1; t <= 10; t++) assert.ok(verbFichte(zaun, t) < verbFichte(ohne, t), `Jahr ${t}`);
  assert.ok(letzte(zaun).kasse < letzte(ohne).kasse);
  // Gleiche Witterung und Großereignisse unabhängig vom Plan
  assert.deepEqual(nichts.zeitreihe.map((z) => z.hti), zaun.zeitreihe.map((z) => z.hti));
});

// Stand 4 (Prüfbericht 13.2): ersetzt „Endvorrat Nichtstun > Startvorrat + 100 m³/ha“ (ein Lauf, ohne Beleg).
// Der Fichten-Altbestand (fi-h31, Alter 80 → 110) wird gegen die Ertragstafel und gegen das Thüringer
// Fichten-Schadholz geprüft, über zehn Startwerte (Median), weil ein einzelner Lauf vom Zufall der Großereignisse abhängt.
const STARTWERTE_NICHTS = Array.from({ length: 10 }, (_, i) => i + 1);

/** Summe des laufenden Tafelzuwachses (5-Jahres-Mittel) von Alter a0 bis a1, m³/ha. */
function tafelZuwachs(tafel, a0, a1) {
  const z = reihe(`et-${tafel}-lfd-zuwachs`);
  let s = 0;
  for (let a = a0 + 5; a <= a1; a += 5) s += 5 * z.get(a);
  return s;
}

/** Mittleres Fichten-Schadholz Thüringens 2006–2017 in Vfm m. R. je ha Fichtenfläche und Jahr. */
function schadholzFichteJeHa() {
  const r = new Map(kennzahlEreignisse('hs-schadholz-gesamt-fichte-th-reihe').reihe);
  let s = 0;
  for (let j = 2006; j <= 2017; j++) s += r.get(j);
  return (s / 12) * 1000 / zahl('rn-flaeche-fichtengruppe-2022-th') / wertEreignisse('wm-efm-vfm-verhaeltnis');
}

const median = (a) => { const b = [...a].sort((x, y) => x - y); const n = b.length; return n % 2 ? b[(n - 1) / 2] : (b[n / 2 - 1] + b[n / 2]) / 2; };

test('Wenige Hektar, Nichtstun: Fichten-Altbestand gegen Ertragstafel und Thüringer Schadholz (10 Startwerte)', () => {
  const alter0 = SZENARIEN['wenige-hektar'].betrieb.bestaende.find((b) => b.id === 'fichte').start.alter;
  const jahre = SZENARIEN['wenige-hektar'].jahre;
  const zTafel = tafelZuwachs('fi-h31', alter0, alter0 + jahre);
  const vTafelEnde = reihe('et-fi-h31-vorrat').get(alter0 + jahre);
  const sollSchaden = schadholzFichteJeHa();
  const werte = STARTWERTE_NICHTS.map((startwert) => {
    const r = lauf('wenige-hektar', 'nichts_tun', { startwert });
    const jahrB = r.protokolle.map((p) => p.bestaende.find((b) => b.id === 'fichte'));
    const F = jahrB[0].flaeche;
    const summe = (f) => jahrB.reduce((t, b) => t + f(b), 0) / F;
    return {
      startwert,
      v0: jahrB[0].anfang.V / F,
      v1: jahrB.at(-1).ende.V / F,
      zuwachs: summe((b) => b.zuwachs.volumen + b.einwuchs.volumen),
      schaden: summe((b) => b.schaden.volumen),
      betriebV: letzte(r).V,
      betriebV0: r.start.groessen.jeHa.V,
    };
  });
  // Zuwachs und Vorrat ohne Schäden im Median der Startwerte (geändert mit Kern Stand 4: vorher je Startwert).
  // Grund: Wirft ein Großsturm den Bestand früh, fehlt dem einzelnen Lauf der Zuwachs des Altbestands; die Tafel
  // beschreibt den ungestörten Bestand. Je Startwert bleibt die Obergrenze (kein Zuwachs über 1,3 × Tafel).
  const zMed = median(werte.map((w) => w.zuwachs));
  assert.ok(zMed > zTafel / 1.3 && zMed < zTafel * 1.3, `Zuwachs Median ${zMed.toFixed(0)} gegen Tafel ${zTafel.toFixed(0)} m³/ha`);
  const oMed = median(werte.map((w) => w.v1 + w.schaden));
  assert.ok(oMed > vTafelEnde, `Vorrat ohne Schäden Median ${oMed.toFixed(0)} (Tafel ${vTafelEnde})`);
  for (const w of werte) {
    assert.ok(w.zuwachs < zTafel * 1.3, `Startwert ${w.startwert}: Zuwachs ${w.zuwachs.toFixed(0)} gegen Tafel ${zTafel.toFixed(0)} m³/ha`);
    assert.ok(w.v1 + w.schaden < w.v0 + 1.3 * zTafel, `Startwert ${w.startwert}: Vorrat ohne Schäden über der Obergrenze`);
  }
  // Tafelzuwachs (≈ 12,8 m³/ha·a) übersteigt das mittlere Schadholz (≈ 4 m³/ha·a): ohne Nutzung wächst der
  // Betriebsvorrat in der Mehrzahl der Läufe (mindestens 8 von 10; einzelne Läufe mit Großsturm dürfen sinken)
  const gewachsen = werte.filter((w) => w.betriebV > w.betriebV0).length;
  assert.ok(gewachsen >= 0.8 * werte.length, `Betriebsvorrat gewachsen in ${gewachsen} von ${werte.length} Läufen`);
  // Schäden im Median der Startwerte innerhalb Faktor 2 des Thüringer Fichten-Schadholzes 2006–2017 (mit Kyrill)
  const m = median(werte.map((w) => w.schaden / jahre));
  assert.ok(m > sollSchaden / 2 && m < sollSchaden * 2, `Schäden Median ${m.toFixed(2)} gegen ${sollSchaden.toFixed(2)} m³/ha·a`);
});

test('Wenige Hektar: deterministisch bei gleichem Startwert', () => {
  const a = laufSzenario('wenige-hektar', 'fichtenumbau_ohne_zaun', { jahre: 8, startwert: 3 });
  const b = laufSzenario('wenige-hektar', 'fichtenumbau_ohne_zaun', { jahre: 8, startwert: 3 });
  assert.deepEqual(a.protokolle, b.protokolle);
  assert.deepEqual(a.betrieb.bestaende, b.betrieb.bestaende);
  const c = laufSzenario('wenige-hektar', 'fichtenumbau_ohne_zaun', { jahre: 8, startwert: 4 });
  assert.notDeepEqual(a.zeitreihe.map((z) => z.hti), c.zeitreihe.map((z) => z.hti));
});

test('Wenige Hektar: Bilanzen und Grenzen bei weiteren Startwerten', () => {
  for (const startwert of [2, 3, 4]) {
    const r = lauf('wenige-hektar', 'nichts_tun', { startwert });
    pruefeBilanzen(r, `nichts_tun/${startwert}`);
    // Untergrenze weit: Ein Großsturm der Kyrill-Klasse wirft im getroffenen Fichtenbestand rund 270 m³/ha;
    // der Käfer folgt seit Stand 4 erst im Folgejahr und schwächer (Prüfbericht 6.3 und 13.4).
    assert.ok(letzte(r).V > 150 && letzte(r).V < 900, `Startwert ${startwert}: Vorrat ${letzte(r).V}`);
    const r2 = lauf('wenige-hektar', 'fichtenumbau_ohne_zaun', { startwert });
    pruefeBilanzen(r2, `umbau/${startwert}`);
    assert.ok(nadel(letzte(r2).anteileG) < 0.1);
  }
});

test('Kleine Eigenjagd: Plenterwald und Stilllegung über 50 Jahre', () => {
  const o = { optionen: { vorratswertAlle: 10 } };
  const pl = lauf('kleine-eigenjagd', 'plenterwald', o);
  const st = lauf('kleine-eigenjagd', 'stilllegung', o);
  pruefeBilanzen(pl, 'plenterwald');
  pruefeBilanzen(st, 'stilllegung');
  const s = pl.start.groessen.jeHa;
  // Plenterwald: Struktur bleibt (Stammzahl und Vorrat in einem Band), Nutzung im Rahmen des Zuwachses
  for (const z of pl.zeitreihe) {
    assert.ok(z.N > 0.75 * s.N && z.N < 1.25 * s.N, `${z.jahr} N ${z.N}`);
    assert.ok(z.V > 250 && z.V < 450, `${z.jahr} V ${z.V}`);
  }
  const nutzungJeHa = pl.zeitreihe.reduce((t, z) => t + z.nutzungM3, 0) / 80 / 50;
  assert.ok(nutzungJeHa > 3 && nutzungJeHa < 10, `Nutzung ${nutzungJeHa} m³/ha·a`);
  assert.ok(letzte(pl).kasse > 0);
  // Stilllegung: Vorrat wächst, mehr Totholz, Einwuchs geht unter dichtem Schirm zurück, Kasse sinkt
  assert.ok(letzte(st).V > s.V + 150);
  assert.ok(letzte(st).totholz > letzte(pl).totholz);
  assert.ok(letzte(st).einwuchsStueck < st.zeitreihe[0].einwuchsStueck);
  assert.ok(letzte(st).kasse < 0);
  assert.ok(st.zeitreihe.every((z) => z.nutzungM3 === 0));
  // Eigenjagd: Strecke und Wildbret
  for (const p of pl.protokolle) {
    assert.equal(p.jagd.jagdrecht, 'eigenjagd');
    assert.ok(p.jagd.strecke > 0);
  }
  assert.ok(pl.protokolle[0].einnahmen.sonstige > 0);
  assert.deepEqual(pl.zeitreihe.map((z) => z.hti), st.zeitreihe.map((z) => z.hti));
});
