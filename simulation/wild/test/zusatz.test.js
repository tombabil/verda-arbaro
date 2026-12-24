// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Zusatzmodule unter zusatz/ und Stand der Schwarzwildzahlen (PRUEFBERICHT 17). Fehlt ein Ordner, entfallen seine
// Prüfungen; das Wildmodul selbst darf dann nicht brechen (Test Rückfall).

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import * as W from '../index.js';

const P = W.PARAMETER;
const kz = (id) => W.eintrag(id);
const nah = (x, y, e = 1e-9) => assert.ok(Math.abs(x - y) <= e, `${x} gegen ${y}`);
const ordner = new URL('../zusatz/', import.meta.url);
const lade = async (name) => (fs.existsSync(new URL(`${name}/index.js`, ordner)) ? import(new URL(`${name}/index.js`, ordner)) : null);
const [R, S, D] = await Promise.all(['rehbestand', 'wahrnehmung', 'wilddichte-enetwild'].map(lade));

function lauf(Q, e = {}) {
  const aus = [];
  for (const [f, rot] of [[60, null], [400, 'thueringer-wald'], [1500, 'harz']]) {
    const r = W.erzeugeRevier({ flaeche_ha: f, rotwildgebiet: rot }, Q);
    for (let i = 0; i < 12; i++) {
      aus.push(W.jahr(r, { abschuss: { reh: 0.02 * f, rot: 0.01 * f, schwarz: 0.01 * f }, praedation: { luchs: i % 2 ? 'mittel' : 'keine' }, ...e }, null, Q));
    }
    aus.push(r);
  }
  return createHash('sha256').update(JSON.stringify(aus)).digest('hex');
}

// Prüfsummen der Fassungen vor der jeweiligen Änderung. Sie dürfen nicht angepasst werden: Alte Spielstände hängen daran.
test('Ältere Stände rechnen bitgleich wie die Fassung, mit der die Spielstände angelegt sind', () => {
  assert.equal(lauf(W.erzeugeParameter({}, { schwarzwildStand: '2013' })), '03c08299cb8081602ba13708f3d22922be6cb171d4871df02bba9962d3ce3d56');
  assert.equal(lauf(W.erzeugeParameter({}, { schwarzwildStand: '2024-alt' })), '98a0b6ba32bf3fd8189db52fc13372acdba70e683301b7ec44c40d804358f7a0');
  assert.throws(() => W.erzeugeParameter({}, { schwarzwildStand: '1990' }));
});

test('Vorgabe bitgleich: Die Zuwachsfassung ändert ohne Schalter nichts', () => {
  // Prüfsumme der Fassung vor dem Einbau der Zuwachsfassungen (PRUEFBERICHT 21); ändert sich nur mit den Kennzahlen der Vorgabe
  // 24.12.2026: Wertverlust je geschältem Baum 0,15 statt 0,25; mit dem alten Wert gilt die alte Prüfsumme weiter
  assert.equal(lauf(W.erzeugeParameter({ schaele: { wertverlustAnteil: 0.25 } })), '36f02bfbb64acba68b0f991406901b08c4901d4e82775ef3b678857f114abfe8');
  assert.equal(lauf(P), '6143bd2d0e736ee78953f33c5b7da2da5b5aecd655480fa3ac553420d1fc0b03');
  assert.deepEqual(W.erzeugeParameter({}, { zuwachsfassung: 'verordnung' }), P);
});

const gemessen = (unbemerkteVerluste) => W.erzeugeParameter({}, { zuwachsfassung: 'gemessen', ...(unbemerkteVerluste ? { unbemerkteVerluste } : {}) });

test('Zuwachsfassung gemessen: gleiche Strecke, stabiler Bestand, jeder Todesfall genau einmal', () => {
  for (const u of W.VERLUSTSTUFEN) {
    const Q = gemessen(u);
    for (const art of ['reh', 'rot', 'schwarz']) {
      const a = Q.arten[art];
      nah(a.streckendichte, P.arten[art].streckendichte);
      const r = W.erzeugeRevier({ flaeche_ha: 100, rotwildgebiet: 'harz' }, Q);
      const e = W.wildJahr(r, {}, null, Q).arten[art];
      nah(e.streckeJe100ha, a.streckendichte, 1e-9);
      nah(e.dichteNachher, a.referenzdichte, 1e-9);
      nah(e.fallwild / e.strecke, a.fallwildAnteil, 1e-9);
      // Zuwachs = Strecke + unbemerkte Verluste; deren Anteil an allen Todesfällen ist der Regler
      const unbemerkt = a.referenzdichte * a.sterblichkeit / (1 - a.sterblichkeit);
      nah(e.zuwachs, e.streckeJe100ha + unbemerkt, 1e-9);
      const { wert, spanne } = kz(a.kennungen.unbemerkt);
      nah(unbemerkt / e.zuwachs, { niedrig: spanne[0], mittel: wert, hoch: spanne[1] }[u], 1e-9);
      nah(a.nutzbarerZuwachs, a.streckendichte / a.referenzdichte, 1e-9);
    }
  }
});

test('Zuwachsfassung gemessen: Zuwachs, Bestand und Schwarzwildumsatz in den belegten Bereichen', () => {
  const Q = gemessen();
  const [n, m, h] = W.VERLUSTSTUFEN.map((u) => gemessen(u).arten);
  assert.ok(n.reh.referenzdichte < m.reh.referenzdichte && m.reh.referenzdichte < h.reh.referenzdichte);
  assert.ok(n.rot.referenzdichte < m.rot.referenzdichte && m.rot.referenzdichte < h.rot.referenzdichte);
  // Zuwachs je weibliches Stück bei Referenzdichte = Messwert, nicht noch einmal gedämpft
  const k0 = 1 - (1 / P.population.kapazitaetVielfaches) ** P.population.kapazitaetExponent;
  nah(Q.arten.reh.zuwachsrate * k0, kz('sa-fassung-zuwachs-reh').wert / 100);
  nah(Q.arten.rot.zuwachsrate * k0, kz('wd-rot-zuwachs-nutzbar-th').wert / 100);
  const [zu, zo] = [kz('wd-reh-zuwachs-zielonka').wert / 100, kz('wd-reh-kitze-je-weibchen-borgerhau').wert];
  assert.ok(kz('sa-fassung-zuwachs-reh').wert / 100 > zu && kz('sa-fassung-zuwachs-reh').wert / 100 < zo);
  // Schwarzwild: Der Messwert ist netto; Dichte wie in der Vorgabe, Bruttozuwachs in der Spanne des möglichen
  for (const x of [n, m, h]) nah(x.schwarz.referenzdichte, P.arten.schwarz.referenzdichte);
  const [bu, bo] = kz('wd-schwarz-zuwachs-potenzial-niedersachsen').spanne;
  const brutto = 100 * Q.arten.schwarz.zuwachsrate * P.population.weibchenanteilZuwachs;
  assert.ok(brutto > bu && brutto < bo, `${brutto}`);
  for (const a of ['dam', 'muffel']) assert.deepEqual(Q.arten[a], P.arten[a]);
  // Verbiss, Schäle und Prädation: Rechenwerte unverändert, nur der Bezug auf den Bestand verschiebt sich
  for (const b of ['verbiss', 'schaele', 'praedation', 'population', 'schutz', 'recht']) assert.deepEqual(Q[b], P[b]);
});

test('Zuwachsfassung gemessen: Regler, Kombinationen und falsche Eingaben', () => {
  const eigen = gemessen({ reh: 0.25 });
  assert.ok(eigen.arten.reh.referenzdichte > gemessen().arten.reh.referenzdichte);
  assert.deepEqual(eigen.arten.rot, gemessen().arten.rot);
  for (const o of [
    { zuwachsfassung: 'geschätzt' }, { zuwachsfassung: 'gemessen', schwarzwildStand: '2013' }, { unbemerkteVerluste: 'mittel' },
    { zuwachsfassung: 'gemessen', unbemerkteVerluste: 'egal' }, { zuwachsfassung: 'gemessen', unbemerkteVerluste: { reh: 0.6 } },
    { zuwachsfassung: 'gemessen', unbemerkteVerluste: { dam: 0.1 } }, { zuwachsfassung: 'gemessen', unbemerkteVerluste: { reh: NaN } },
  ]) assert.throws(() => W.erzeugeParameter({}, o), /Wildmodul/, JSON.stringify(o));
});

test('Zuwachsfassung gemessen: Die Streckenrückrechnung trifft den Bestand und nennt ihre Kennzahlen', () => {
  const Q = gemessen();
  for (const art of ['reh', 'rot', 'schwarz']) {
    const r = W.zaehlStreckenrueckrechnung({ art, strecken: [10 * Q.arten[art].streckendichte], flaeche_ha: 1000 }, Q);
    nah(r.messwert, Q.arten[art].referenzdichte, 1e-9);
    for (const id of [Q.arten[art].kennungen.zuwachs, Q.arten[art].kennungen.unbemerkt]) assert.ok(r.kennungen.some((k) => k.id === id), id);
  }
});

test('Zuwachsfassung gemessen: Das Zusatzmodul rehbestand kommt mit gemessenem Kitzüberleben aus', { skip: !R }, () => {
  const bereich = [1 - kz('wd-reh-kitzverlust-norwegen-jagdzeit').wert / 100, kz('wd-reh-kitzueberleben-borgerhau-markiert').wert / 100];
  assert.ok(R.eichung(P).kitzueberleben > bereich[1]); // Vorgabe: zu hoch
  for (const u of W.VERLUSTSTUFEN) {
    const Q = gemessen(u);
    const k = R.eichung(Q).kitzueberleben;
    assert.ok(k > bereich[0] && k < bereich[1], `${u} ${k}`);
    const r = W.erzeugeRevier({ flaeche_ha: 200 }, Q);
    for (let i = 0; i < 10; i++) W.wildJahr(r, { rehbestand: R.REHKLASSEN }, null, Q);
    nah(W.dichten(r).reh, Q.arten.reh.referenzdichte, 0.02 * Q.arten.reh.referenzdichte);
  }
});

test('Jagdfläche und Streckendichten passen zusammen (Strecke / Fläche)', () => {
  const A = kz('wi-jagdflaeche-th-summe-drs-7-8489');
  // Fläche unabhängig: Summe aller Jagdbezirke der amtlichen Liste, höchstens 5 % daneben
  assert.ok(Math.abs(A.wert / kz('wi-jagdflaeche-th-jagdbezirke-2022').wert - 1) < 0.05);
  nah(P.arten.reh.streckendichte, 100 * kz('wi-strecke-th-djv-rehwild-2022').wert / A.wert, 0.005);
  // Landesmittel = flächengewichtetes Mittel aus Landeswald und übrigen Jagdbezirken; schließt eine Doppelzählung aus
  const mitte = (id) => kz(id).spanne.reduce((s, x) => s + x, 0) / 2;
  const w = 188141 / kz('wi-jagdflaeche-th-jagdbezirke-2022').wert;
  const mittel = w * mitte('jagd-streckendichte-rehwild-th-landesforst') + (1 - w) * mitte('jagd-streckendichte-rehwild-th-gjb-ejb');
  assert.ok(Math.abs(P.arten.reh.streckendichte / mittel - 1) < 0.05, `${mittel}`);
});

test('Schwarzwild: Dichte in der begründeten Spanne, Rot-, Dam- und Muffelwild unverändert', () => {
  const alt = W.erzeugeParameter({}, { schwarzwildStand: '2013' });
  const [u, o] = kz('sa-schwarz-stand').spanne;
  const d = P.arten.schwarz.referenzdichte;
  assert.ok(d > u && d < o, `${d}`);
  // Rückrechnung von Hand: Strecke / (Zuwachs · Dämpfung + 1 − 1/(1 − m))
  const m = P.arten.schwarz.sterblichkeit;
  const k0 = 1 - (1 / P.population.kapazitaetVielfaches) ** P.population.kapazitaetExponent;
  nah(d, kz('wd-schwarz-streckendichte-th-2014-2024').wert / (kz('wd-schwarz-nettozuwachs-polen').wert / 100 * k0 + 1 - 1 / (1 - m)));
  // eingefrorene Stände: feste Werte, weil gespeicherte Umlanddichten daran erkannt werden
  nah(alt.arten.schwarz.referenzdichte, 0.838125);
  nah(alt.arten.reh.referenzdichte, 6.28125);
  const frueh = W.erzeugeParameter({}, { schwarzwildStand: '2024-alt' });
  nah(frueh.arten.schwarz.referenzdichte, 2.08984375);
  nah(frueh.arten.reh.referenzdichte, 6.28125);
  for (const a of ['rot', 'dam', 'muffel']) assert.deepEqual(P.arten[a], alt.arten[a]);
  // unabhängig: vier deutsche Gebiete mit Kamerafallen, Raster als oberer Rahmen
  const eow = kz('wd-schwarz-dichte-eow-deutschland').spanne;
  assert.ok(d > 0.6 * eow[0] && d < eow[1]);
  assert.ok(d < kz('wd-raster-th-schwarz').wert);
  // Wachstum ohne Jagd liegt über dem Modellwert guter Jahre: Der Zuwachs zählt nur bis zur Jagdzeit
  assert.ok(1 + kz('wd-schwarz-nettozuwachs-polen').wert / 100 > kz('wd-schwarz-wachstum-vetter').spanne[1]);
});

test('Streckenrückrechnung nennt die Zuwachszahl des gewählten Schwarzwildstands', () => {
  const e = { art: 'schwarz', strecken: [200, 220], flaeche_ha: 10000 };
  const hat = (r, id) => r.kennungen.some((k) => k.id === id);
  assert.ok(hat(W.zaehlStreckenrueckrechnung(e), 'wd-schwarz-nettozuwachs-polen'));
  assert.ok(hat(W.zaehlStreckenrueckrechnung(e, W.erzeugeParameter({}, { schwarzwildStand: '2013' })), 'wi-zuwachs-schwarzwild-gesamtbestand'));
});

test('Rückfall: Das Wildmodul bindet kein Zusatzmodul fest ein', () => {
  const quelle = new URL('../', import.meta.url);
  for (const f of fs.readdirSync(quelle).filter((x) => x.endsWith('.js'))) {
    assert.ok(!/(from|import\()\s*['"][^'"]*zusatz\//.test(fs.readFileSync(new URL(f, quelle), 'utf8')), f);
  }
});

test('Annahmen der Zusatzmodule sind vollständig beschrieben', () => {
  for (const n of fs.existsSync(ordner) ? fs.readdirSync(ordner) : []) {
    const f = new URL(`${n}/annahmen.json`, ordner);
    if (!fs.existsSync(f)) continue;
    for (const a of JSON.parse(fs.readFileSync(f, 'utf8')).annahmen) {
      for (const k of ['id', 'groesse', 'einheit', 'begruendung', 'ersetzen_durch']) assert.ok(a[k], `${a.id} ${k}`);
      assert.equal(a.status, 'spielannahme');
      assert.notEqual(a.wert, undefined);
    }
  }
});

const mit = (m) => ({ skip: m ? false : 'Zusatzmodul nicht vorhanden' });
const summe = (o) => Object.values(o).reduce((s, x) => s + x, 0);
const mittlererAbschuss = (E) => {
  const m = E.aufbau.jaehrling + E.aufbau.bock;
  const H = E.abschuss;
  return { kitz: 0.3 * H, schmalreh: 0.15 * H, geiss: 0.2 * H, jaehrling: 0.35 * H * E.aufbau.jaehrling / m, bock: 0.35 * H * E.aufbau.bock / m };
};

test('Rehbestand: Eichung trägt Strecke und Dichte des Wildmoduls', mit(R), () => {
  const E = R.eichung();
  nah(summe(E.aufbau), P.arten.reh.referenzdichte);
  assert.ok(E.kitzueberleben > 0 && E.kitzueberleben < 1);
  let k = E.aufbau;
  for (let i = 0; i < 30; i++) k = R.rehbestand(k, mittlererAbschuss(E)).klassen;
  for (const c of R.KLASSEN) nah(k[c], E.aufbau[c], 1e-6);
  // Strecke (Abschuss und Fallwild) = Streckendichte des Moduls
  const j = R.rehbestand(k, mittlererAbschuss(E));
  nah(summe(j.erlegt) + j.verluste.uebrige, P.arten.reh.streckendichte, 1e-6);
});

test('Rehbestand: Stückbilanz geht auf, in beiden Sätzen', mit(R), () => {
  const k = { schmalreh: 1, geissErst: 0.8, geiss: 1.5, jaehrling: 0.9, bock: 1.2 };
  for (const satz of ['thueringen', 'norwegen']) {
    const r = R.rehbestand(k, { kitz: 0.4, geiss: 0.3, bock: 5 }, 1, 'streng', { satz });
    nah(summe(k) + r.kitze.gesetzt, r.bestand + summe(r.erlegt) + summe(r.verluste));
    assert.ok(r.nichtErfuellt.bock > 0 && r.hinweise.length > 0);
    assert.ok(Object.values(r.klassen).every((x) => x >= 0));
  }
});

test('Rehbestand: Einzelrisiken ergeben zusammen das gemessene Überleben (Melis u. a. 2013)', mit(R), () => {
  for (const [k, soll] of [['geiss', 0.54], ['bock', 0.455], ['schmalreh', 0.305], ['jaehrling', 0.448], ['kitz-w', 0.266], ['kitz-m', 0.248]]) {
    nah(Object.values(R.NORWEGEN[k]).reduce((p, x) => p * (1 - x), 1), soll, 0.002);
  }
});

test('Rehbestand: Abschuss wirkt je Klasse, Luchs und strenger Winter mindern', mit(R), () => {
  const E = R.eichung();
  const nach5 = (a, l = 0, w = 'normal') => { let k = E.aufbau; let r; for (let i = 0; i < 5; i++) { r = R.rehbestand(k, a, l, w); k = r.klassen; } return r.bestand; };
  assert.ok(nach5({ geiss: 1 }) < nach5({ schmalreh: 1 }));
  assert.ok(nach5({ schmalreh: 1 }) < nach5({ bock: 1 }));
  assert.ok(nach5({}, 1) < nach5({}));
  assert.ok(nach5({}, 0, 'streng') < nach5({}));
  // Luchs bei Thüringer Dichte: Rate in der Größenordnung des Wildmoduls (7–10 % bei 0,8 Luchsen/100 km²)
  const rate = R.rehbestand(E.aufbau, mittlererAbschuss(E), 100 / P.praedation.luchs.flaecheJeTierKm2).verluste.luchs / E.N;
  assert.ok(rate > 0.05 && rate < 0.11, `${rate}`);
  assert.ok(R.risseJeLuchs(0.5) < 0.6 * R.risseJeLuchs(6));
  assert.throws(() => R.rehbestand({ hirsch: 1 }));
  assert.throws(() => R.rehbestand(E.aufbau, { kitz: -1 }));
});

test('Rehbestand gekoppelt: gleicher Bestand bei landesüblicher Jagd, Klassen im Revier, andere Arten bitgleich', mit(R), () => {
  const a = W.erzeugeRevier({ flaeche_ha: 300, rotwildgebiet: 'harz' });
  const b = W.erzeugeRevier({ flaeche_ha: 300, rotwildgebiet: 'harz' });
  for (let i = 0; i < 20; i++) { W.wildJahr(a, {}); W.wildJahr(b, { rehbestand: R.REHKLASSEN }); }
  nah(W.dichten(a).reh, W.dichten(b).reh, 1e-6);
  nah(summe(b.rehklassen), W.dichten(b).reh);
  assert.equal(a.rehklassen, undefined);
  for (const x of ['rot', 'schwarz']) assert.deepEqual(a.wild[x], b.wild[x]);
  // Schalter aus und wieder an: Klassen folgen dem Bestand
  W.wildJahr(b, { abschuss: { reh: 0 } });
  W.wildJahr(b, { rehbestand: R.REHKLASSEN, abschuss: { reh: { kitz: 3, geiss: 2, bock: 2 } } });
  nah(summe(b.rehklassen), W.dichten(b).reh);
});

const lage = (d, j = {}) => [{ x: 0, y: d }, { x: 0, y: 0, ...j }];
const wind = (aus) => ({ wind: { aus, ms: 3 } });

test('Wahrnehmung: mittlere Bemerkdistanz trifft die gemessenen Fluchtdistanzen nach Wind', mit(S), () => {
  // Mittel der Verteilung = Integral der Wahrscheinlichkeit über die Entfernung (Trapez, 1 m bis 20 km)
  const mittel = (art, u) => {
    let s = 1;
    let v = S.wahrnehmung(art, ...lage(1), u).bemerkt;
    for (let d = 1; d < 20000; d += d < 500 ? 0.5 : 10) {
      const h = d < 500 ? 0.5 : 10;
      const n = S.wahrnehmung(art, ...lage(d + h), u).bemerkt;
      s += h * (v + n) / 2;
      v = n;
    }
    return s;
  };
  nah(mittel('reh', {}), 44.2, 0.3);
  nah(mittel('reh', wind(180)), 64.7, 0.4);
  nah(mittel('reh', wind(0)), 41.7, 0.3);
  nah(mittel('rot', {}), 57, 0.4);
});

test('Wahrnehmung: Entfernung, Deckung, Licht, Lärm, Bewegung und Wind wirken in die erwartete Richtung', mit(S), () => {
  const b = (art, d, j, u) => S.wahrnehmung(art, ...lage(d, j), u).bemerkt;
  for (const art of ['reh', 'rot', 'dam', 'muffel', 'schwarz']) {
    assert.ok(b(art, 30) > b(art, 60) && b(art, 60) > b(art, 200));
    assert.ok(b(art, 60, {}, wind(180)) > b(art, 60) && b(art, 60) > b(art, 60, {}, wind(0)));
    assert.ok(b(art, 60, { bewegung: 'still' }) < b(art, 60, { bewegung: 'pirschend' }));
    assert.ok(b(art, 60, {}, { deckung: 1 }) < b(art, 60, {}, { deckung: 0 }));
    assert.ok(b(art, 60, {}, { licht: 0 }) < b(art, 60) && b(art, 60, {}, { laerm: 1 }) < b(art, 60));
  }
  // Wind aus Süd weht nach Norden, zum Tier hin; Drehen der ganzen Lage ändert nichts
  assert.ok(S.wahrnehmung('reh', ...lage(60), wind(180)).windZumTier > 0.99);
  nah(S.wahrnehmung('reh', { x: 60, y: 0 }, { x: 0, y: 0 }, wind(270)).bemerkt, b('reh', 60, {}, wind(180)), 1e-12);
  assert.equal(S.wahrnehmung('reh', ...lage(60, { bewegung: 'still' }), wind(180)).leitsinn, 'wittern');
  assert.ok(S.wahrnehmung('reh', ...lage(0), {}).bemerkt <= 1);
  nah(S.zuwachs(0.2, 0.6), 0.5);
  assert.equal(S.zuwachs(0.6, 0.2), 0);
  assert.throws(() => S.wahrnehmung('elch', ...lage(10)));
  assert.throws(() => S.wahrnehmung('reh', ...lage(10), { deckung: 2 }));
});

test('Wilddichte je Region: Verhältnis zum Landesmittel, Niveau bleibt die Referenzdichte', mit(D), () => {
  assert.ok(Object.keys(D.REGIONEN).length > 25);
  const u = D.umlandDichten('landschaft-thueringer-wald');
  assert.deepEqual(Object.keys(u), ['reh']);
  assert.ok(u.reh > 0.8 * P.arten.reh.referenzdichte && u.reh < P.arten.reh.referenzdichte);
  for (const r of Object.keys(D.REGIONEN)) {
    for (const a of ['reh', 'rot', 'schwarz']) {
      const w = D.wilddichteUmland(r, a);
      assert.ok(w.unten <= w.mittel && w.mittel <= w.oben, `${r} ${a}`);
    }
  }
  const rev = W.erzeugeRevier({ flaeche_ha: 100, umland: u });
  nah(W.dichten(rev).reh, u.reh);
  nah(W.dichten(rev).schwarz, P.arten.schwarz.referenzdichte);
  assert.throws(() => D.umlandDichten('atlantis'));
  assert.throws(() => D.umlandDichten('landschaft-rhoen', { arten: ['rot'] }));
});
