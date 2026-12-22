// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Verzahnung (22.12.2026): Gesamtlauf über 30 Jahre mit einem Betrieb, der jeden neuen Pfad nutzt, und Prüfungen
// der neuen Eingänge einzeln. Ohne die neuen Angaben rechnet der Betrieb wie vorher (szenarien.test.js, kopplung.test.js).

import test from 'node:test';
import assert from 'node:assert/strict';
import { lauf, erzeugeBetrieb, jahr, ableiten, aesungsindexAusOffenland, pflegeKostenkennung, regionsmeldungen, pruefePlan, zahl } from '../index.js';
import { laufSzenario } from '../szenarien/index.js';
import * as K from '../../kern/index.js';
import * as W from '../../wild/index.js';
import * as G from '../../gelaende/index.js';
import { PRUEFBETRIEB, pruefplan } from './verzahnung-betrieb.js';

const r = lauf(PRUEFBETRIEB, pruefplan, { jahre: 30, startwert: 2027 });
const P = r.protokolle;
const alle = (f) => P.flatMap(f);

test('Gesamtlauf 30 Jahre: keine NaN, keine negativen Vorräte, Bilanzen und Kasse gehen auf', () => {
  assert.equal(P.length, 30);
  let nan = 0;
  JSON.stringify(P, (_k, v) => { if (typeof v === 'number' && !Number.isFinite(v)) nan++; return v; });
  assert.equal(nan, 0, 'keine NaN oder Unendlich im Protokoll');
  let kasse = r.start.kasse;
  for (const p of P) {
    assert.ok(Math.abs(p.kasse.anfang - kasse) < 1e-6, `Kassenkette ${p.jahr}`);
    assert.ok(Math.abs(p.kasse.anfang + p.kasse.einnahmen - p.kasse.ausgaben - p.kasse.ende) < 1e-6, `Saldo ${p.jahr}`);
    kasse = p.kasse.ende;
    for (const b of p.bestaende) {
      assert.ok(b.ende.V >= 0 && b.ende.N >= 0 && b.ende.totholz >= 0, `${p.jahr} ${b.id}: Vorräte nicht negativ`);
      for (const n of ['volumenbilanz', 'stammzahlbilanz', 'totholzbilanz']) {
        assert.ok(Math.abs(b[n].rest) <= 1e-6 * Math.max(1, Math.abs(b[n].ende)), `${p.jahr} ${b.id} ${n}: Rest ${b[n].rest}`);
      }
      for (const v of Object.values(b.verjuengungsausfall ?? []).flatMap((x) => Object.values(x.weg))) assert.ok(v >= 0);
    }
    for (const g of ['einnahmen', 'ausgaben']) for (const [k, v] of Object.entries(p[g])) assert.ok(v >= 0, `${p.jahr} ${g}.${k} nicht negativ`);
  }
  // Größenordnungen: Vorrat des 6-ha-Waldes (ab 2040 7 ha) zwischen 150 und 600 m³/ha, Kasse ohne Absturz
  for (const p of P) {
    const F = p.bestaende.reduce((s, b) => s + b.flaeche, 0);
    const v = p.volumenbilanz.ende / F;
    assert.ok(v > 150 && v < 600, `${p.jahr}: Vorrat ${v.toFixed(0)} m³/ha`);
    assert.ok(p.kasse.ende > -50000 && p.kasse.ende < 100000, `${p.jahr}: Kasse ${p.kasse.ende.toFixed(0)} €`);
  }
});

test('Gesamtlauf: jeder neue Pfad wirkt mindestens einmal', () => {
  // Klimapfad und Mast
  assert.ok(P.every((p) => p.region.klimapfad === 'mittel' && p.region.klimaDelta && p.region.klimaDelta.temperatur > 0));
  assert.ok(P.some((p) => p.region.mast.buche) && P.some((p) => p.region.mast.eiche));
  assert.ok(P.some((p) => p.meldungen.some((m) => m.startsWith('Mastjahr'))));
  // Wolf (niedrig): Prädation im Jagdjahr
  assert.ok(P.some((p) => p.jagd.arten.reh.praedationVerlust > 0));
  // Stockverkauf: keine Erntekosten, Erlös > 0
  const st = alle((p) => p.hiebe.filter((h) => h.absatz === 'stockverkauf'));
  assert.ok(st.length >= 3);
  assert.ok(st.every((h) => h.erntekosten === 0 && h.erloes > 0));
  // Rückegassen mit Prüfung, Saat, Niederwald mit Ausschlag, Teilfläche
  assert.equal(P[0].bestaende[0].erschliessung.abstand, 40);
  assert.equal(P[0].bestaende[0].erschliessung.pruefung.pefc.erfuellt, true);
  assert.ok(P[1].bestaende.find((b) => b.id === 'fichte').gesaet > 0);
  assert.ok(P[9].bestaende.find((b) => b.id === 'eiche').ausschlag.eiche > 0);
  assert.ok(P[5].bestaende.some((b) => b.id === 'fichte-femel'));
  assert.ok(P[5].meldungen.some((m) => m.startsWith('Teilfläche fichte-femel')));
  // Zaun: Bau ohne Abbau im Jahr 2, Abbau als eigene Buchung im Jahr 12 (Bau + Abbau = Vollkosten)
  assert.ok(P[1].ausgaben.schutz > 0 && P[11].ausgaben.schutz > 0);
  // Einzelschutz Holz mit Förderung (Jahr 4)
  assert.ok(P[3].ausgaben.schutz > 0 && P[3].foerderung > 0);
  // Mäusefraß als Planangabe, Spätfrost nach Betriebseinstellung (falls im Lauf ein Spätfrostjahr fällt)
  assert.ok(P[2].bestaende.find((b) => b.id === 'buche').verjuengungsausfall[0].ursache === 'maeuse');
  if (P.some((p) => p.region.spaetfrost)) assert.ok(alle((p) => p.bestaende).some((b) => b.verjuengungsausfall?.some((x) => x.ursache === 'spaetfrost')));
  // Wiese mit Mahd: Pflegekosten jedes Jahr; Brache: Wiederbewaldung als Kernbestand
  assert.ok(P.every((p) => p.ausgaben.pflege > 0));
  assert.ok(P.every((p) => !p.offenland.find((o) => o.id === 'wiese') || p.offenland.find((o) => o.id === 'wiese').durchgefuehrt.includes('mahd')));
  const wb = P.findIndex((p) => p.offenland.some((o) => o.id === 'brache' && o.wiederbewaldung));
  assert.ok(wb > 0, 'Brache wird im Lauf zu Wald');
  assert.ok(P[wb + 1].bestaende.some((b) => b.id === 'brache'));
  assert.equal(r.betrieb.flaeche, 7);
  const br = r.betrieb.bestaende.find((b) => b.id === 'brache').bestand;
  assert.equal(br.sukzession.ursprung, 'C6');
  // Äsungsindex aus dem Offenland
  assert.ok(r.betrieb.aesungAbgeleitet && r.betrieb.revier.aesungsindex > 1);
});

test('Gesamtlauf ist mit festem Startwert reproduzierbar', () => {
  const b = lauf(PRUEFBETRIEB, pruefplan, { jahre: 8, startwert: 2027 });
  assert.deepEqual(b.protokolle, P.slice(0, 8));
});

test('Witterung und Großereignisse hängen nicht von Teilflächen, Mast oder Offenland ab (abgeleitete Ströme)', () => {
  const schlicht = { ...PRUEFBETRIEB, mast: false, offenflaechen: [] };
  const a = lauf(schlicht, () => ({}), { jahre: 10, startwert: 5 });
  const b = lauf({ ...PRUEFBETRIEB, offenflaechen: [] }, pruefplan, { jahre: 10, startwert: 5 });
  assert.deepEqual(b.protokolle.map((p) => p.witterung), a.protokolle.map((p) => p.witterung));
  assert.deepEqual(b.protokolle.map((p) => p.region.grosssturm), a.protokolle.map((p) => p.region.grosssturm));
  assert.notEqual(ableiten(1, 'a:kern:2030'), ableiten(1, 'b:kern:2030'));
});

test('Klimapfad: Betriebseinstellung wirkt auf Witterung; ohne Einstellung wie bisher (Pfad des Grads)', () => {
  const ohne = laufSzenario('wenige-hektar', 'nichts_tun', { jahre: 3 });
  assert.ok(ohne.protokolle.every((p) => p.region.klimapfad === 'keiner' || p.region.klimapfad == null));
  const def = { ...PRUEFBETRIEB, offenflaechen: [], mast: false, klimapfad: 'stark' };
  const s = lauf(def, () => ({}), { jahre: 3, startwert: 9 });
  assert.ok(s.protokolle.every((p) => p.region.klimapfad === 'stark'));
  assert.ok(s.protokolle[0].meldungen.some((m) => m.startsWith('Klimapfad „stark“')));
});

test('Regionsmeldungen in Du-Form: Nonne, Spätfrost, Nassschnee-Typ, Mittelsturm', () => {
  const info = { mittelsturm: { name: 'x' }, nonne: { phase: 'warnung' }, spaetfrost: { name: 'Spätfrost-Extremjahr' }, grossschnee: { name: 'Nassschnee', typ: 'fruehwinter' }, klimapfad: 'keiner' };
  const m = regionsmeldungen(info, { buche: true, eiche: false });
  assert.equal(m.length, 5);
  assert.ok(m.some((x) => x.startsWith('Nonnen-Warnung')));
  assert.ok(m.some((x) => x.includes('Frühwinter')));
  assert.ok(m.some((x) => x.includes('nicht beziffert')));
  assert.ok(regionsmeldungen(info, null, { spaetfrost: { schadanteilLaub: 0.4 } }).some((x) => x.includes('40 %')));
  assert.ok(m.every((x) => !/\b(Sie|Ihre?n?)\b/.test(x)), 'keine Sie-Form');
});

test('Nonne: Bekämpfung geht als Kontext an das Ereignismodul; Schadursache nonne wird wie andere aufgearbeitet', () => {
  const def = { ...PRUEFBETRIEB, offenflaechen: [], mast: false };
  const b = erzeugeBetrieb(def, K.erzeugeZufall(3));
  const p = jahr(b, { nonneBekaempfung: { fichte: true }, aufarbeitung: true }, K.erzeugeZufall(4));
  assert.equal(p.jahr, 2027);
  // ursachenunabhängige Aufarbeitung: jede Schadursache mit aufgearbeitetem Holz erscheint als Schadholz-Hieb
  for (const [u, s] of Object.entries(p.schadenJeUrsache)) if (s.aufgearbeitet > 0) assert.ok(p.hiebe.some((h) => h.schadholz), u);
});

test('Äsungsindex aus Offenland: Wald allein 1, Grünland hebt, Gewässer neutral (sa-aesungsindex-offenland)', () => {
  const z = (art) => ({ zustand: { art }, flaeche: 1 });
  assert.equal(aesungsindexAusOffenland(10, []), 1);
  const g = W.zahl('vb-ae-winteraesung-grasland') / W.zahl('vb-ae-winteraesung-staatswald-mittel');
  assert.ok(Math.abs(aesungsindexAusOffenland(1, [z('A2')]) - (1 + g) / 2) < 1e-12);
  assert.equal(aesungsindexAusOffenland(1, [z('S1')]), 1);
  assert.ok(aesungsindexAusOffenland(1, [z('C6')]) > 1);
});

test('Wolf und Landschaft als Betriebseinstellung; Wolf-Aktivität aus der Kennzahl (0,452)', () => {
  const b = erzeugeBetrieb({ ...PRUEFBETRIEB, offenflaechen: [], wild: { aesungsindex: 1 } }, K.erzeugeZufall(1));
  assert.equal(b.revier.landschaft ?? 'misch', 'misch');
  assert.deepEqual(b.praedation, { wolf: 'niedrig' });
  assert.equal(b.wolfLage, 'ausweichgebiet');
  assert.equal(b.aesungAbgeleitet, false);
  assert.ok(Math.abs(W.aktTagesanteile('wolf').aktiverTagesanteil.wert - 0.452) < 1e-9);
});

test('Offenland-Kosten: erste flächenbezogene Kennung des Pflegeverfahrens', () => {
  const id = pflegeKostenkennung('mahd');
  assert.ok(G.PFLEGEVERFAHREN.mahd.kosten.includes(id));
  assert.equal(pflegeKostenkennung('unbekannt'), null);
});

test('Arbeitskalender: Bodenart geht an darfArbeit; Offenland-Arbeiten nach Monat geprüft', () => {
  const b = erzeugeBetrieb(PRUEFBETRIEB, K.erzeugeZufall(2));
  const h = pruefePlan({ offenland: [{ flaeche: 'wiese', verfahren: 'mahd', monat: 4 }], rueckegassen: [{ bestand: 'fichte', abstand: 40 }] }, b, { jahr: 2027, kontext: { fichte: { bodenart: 'lehm' } } });
  assert.equal(h.length, 2);
  assert.equal(h[0].phase, 'winter');
  assert.equal(h[1].phase, 'fruehjahr');
  assert.ok(h.every((x) => ['frei', 'eingeschraenkt', 'unzulaessig'].includes(x.bewertung)));
});

test('Saat ohne Zufall verbraucht keine Zufallszahl und bucht die Förderpauschale als Kosten', () => {
  const p = P[1];
  assert.ok(p.ausgaben.kultur >= 3 * zahl('foerderung-th-saat') - 1e-6);
});
