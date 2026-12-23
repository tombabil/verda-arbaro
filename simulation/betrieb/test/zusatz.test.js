// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Zusatzmodule im Betriebsjahr (23.12.2026): Erntezeit und Kalamitätszuschlag je Hieb, Rehwild in Altersklassen,
// Schwarzwildstand, Tageswetter im Witterungsjahr. Alles freiwillig; ohne Schalter bleibt das Jahr gleich.

import test from 'node:test';
import assert from 'node:assert/strict';
import * as B from '../index.js';
import { SZENARIEN, planFuerJahr } from '../szenarien/index.js';
import * as K from '../../kern/index.js';
import * as E from '../../ereignisse/index.js';
import { ladeZusatzmodule, aktiviereZusatzmodule } from '../../wirtschaft/index.js';
import { REHKLASSEN } from '../../wild/zusatz/rehbestand/index.js';
import { TAGESWETTER_DWD } from '../../ereignisse/zusatz/tageswetter-dwd/index.js';
import { PRUEFBETRIEB, pruefplan } from './verzahnung-betrieb.js';

E.meldeTageswetterAn(null); // Grundzustand: nur die Tests, die es brauchen, schalten es ein
const zusatz = await ladeZusatzmodule(['erntezeit', 'kalamitaet']);
const schalte = (z = {}) => aktiviereZusatzmodule({ zahlen: B.wz() }, z);
const text = (x) => JSON.stringify(x);
const json = (x) => JSON.parse(JSON.stringify(x));

function laufe({ jahre = 3, optionen = {}, planZusatz = () => ({}), startwert = 1, def = PRUEFBETRIEB } = {}) {
  const zufall = K.erzeugeZufall(startwert);
  const betrieb = B.erzeugeBetrieb({ ...def, optionen: { ...def.optionen, ...optionen } }, zufall);
  const protokolle = [];
  for (let t = 1; t <= jahre; t++) protokolle.push(B.jahr(betrieb, { ...pruefplan(t), aufarbeitung: true, ...planZusatz(t, betrieb) }, zufall));
  return { betrieb, protokolle };
}

/** Betriebsjahr mit Schadholz: der erste Startwert, in dem in drei Jahren welches anfällt. */
const mitSchadholz = (() => {
  for (let s = 1; s < 40; s++) if (laufe({ startwert: s }).protokolle.some((p) => p.hiebe.some((h) => h.schadholz))) return s;
  throw new Error('kein Startwert mit Schadholz');
})();

test('Erntezeit steht im Protokoll je Hieb, ändert aber keine Buchung', () => {
  const ohne = laufe({ startwert: mitSchadholz });
  assert.ok(ohne.protokolle.every((p) => p.hiebe.every((h) => !('erntezeit' in h))));
  schalte({ erntezeit: zusatz.erntezeit });
  const mit = laufe({ startwert: mitSchadholz });
  schalte();
  const hiebe = mit.protokolle.flatMap((p) => p.hiebe).filter((h) => h.absatz !== 'stockverkauf');
  assert.ok(hiebe.length > 0 && hiebe.some((h) => h.erntezeit?.stunden > 0));
  assert.equal(text(mit.betrieb), text(ohne.betrieb));
  const p = json(mit.protokolle);
  for (const x of p) for (const h of x.hiebe) delete h.erntezeit;
  assert.equal(text(p), text(ohne.protokolle));
});

test('Kalamitätszuschlag nur auf Schadholz, Ausmaß aus dem Plan (ein Wert oder je Bestand)', () => {
  const kosten = (r, schadholz) => r.protokolle.flatMap((p) => p.hiebe).filter((h) => h.schadholz === schadholz).reduce((s, h) => s + h.erntekosten, 0);
  const ohne = laufe({ startwert: mitSchadholz });
  schalte({ kalamitaet: zusatz.kalamitaet });
  const bestand = laufe({ startwert: mitSchadholz });
  const weit = laufe({ startwert: mitSchadholz, planZusatz: () => ({ schadausmass: 'ueberregional' }) });
  const je = laufe({ startwert: mitSchadholz, planZusatz: (_t, b) => ({ schadausmass: Object.fromEntries(b.bestaende.map((x) => [x.id, 'ueberregional'])) }) });
  assert.throws(() => laufe({ startwert: mitSchadholz, planZusatz: () => ({ schadausmass: 'riesig' }) }), /Ausmaß/);
  schalte();
  assert.ok(kosten(ohne, true) > 0);
  assert.equal(kosten(bestand, false), kosten(ohne, false));
  assert.ok(Math.abs(kosten(bestand, true) / kosten(ohne, true) - 1.15) < 1e-9);
  assert.ok(kosten(weit, true) > kosten(bestand, true));
  assert.equal(text(je.betrieb), text(weit.betrieb));
});

test('Rehwild in Altersklassen: nur mit Anmeldung und Schalter, speicherbar', () => {
  const ohne = laufe();
  const nurSchalter = laufe({ optionen: { rehklassen: true } });
  assert.equal(text(nurSchalter.protokolle), text(ohne.protokolle), 'ohne Anmeldung wie bisher');
  B.meldeRehbestandAn(REHKLASSEN);
  const nurAnmeldung = laufe();
  assert.equal(text(nurAnmeldung.protokolle), text(ohne.protokolle), 'ohne Schalter wie bisher');
  const mit = laufe({ optionen: { rehklassen: true } });
  B.meldeRehbestandAn(null);
  assert.ok(mit.betrieb.revier.rehklassen.geiss > 0);
  assert.ok(mit.protokolle[0].jagd.arten.reh.klassen.bock > 0);
  assert.deepEqual(json(mit.betrieb), mit.betrieb);
});

test('Schwarzwildstand: „2013“ rechnet mit den alten Zahlen, ohne Angabe gilt der Standard', () => {
  const standard = laufe();
  const neu = laufe({ optionen: { schwarzwildStand: '2024' } });
  const alt = laufe({ optionen: { schwarzwildStand: '2013' } });
  assert.equal(text(neu.protokolle), text(standard.protokolle));
  assert.ok(alt.protokolle[0].jagd.dichte.schwarz < standard.protokolle[0].jagd.dichte.schwarz);
  assert.throws(() => laufe({ optionen: { schwarzwildStand: '1999' } }), /Schwarzwildstand/);
});

test('Tageswetter: Schalter, vorgegebenes Witterungsjahr und Vorschau stimmen überein; andere Ziehungen bleiben', () => {
  const ohne = laufe();
  assert.equal(text(laufe({ optionen: { kaeferTageswetter: true } }).protokolle), text(ohne.protokolle), 'ohne Zusatzmodul wie bisher');
  E.meldeTageswetterAn(TAGESWETTER_DWD);
  try {
    const zufall = K.erzeugeZufall(5);
    const betrieb = B.erzeugeBetrieb({ ...PRUEFBETRIEB, optionen: { kaeferTageswetter: true } }, zufall);
    const lauf = B.beginneJahr(json(betrieb), {}, K.erzeugeZufall(9));
    const g = lauf.info.witterung.generationenJeStufe;
    assert.ok(g && Object.values(g).every((x) => x >= 0 && x < 5));
    assert.deepEqual(json(lauf), lauf);
    const ohneSchalter = json(betrieb);
    ohneSchalter.optionen.kaeferTageswetter = false;
    const nackt = B.beginneJahr(json(ohneSchalter), {}, K.erzeugeZufall(9));
    assert.equal(nackt.info.witterung.generationenJeStufe, undefined);
    assert.deepEqual({ ...lauf.info.witterung, generationenJeStufe: undefined }, { ...nackt.info.witterung, generationenJeStufe: undefined });
    assert.deepEqual(lauf.bestaende.map((b) => [b.saatE, b.saatK]), nackt.bestaende.map((b) => [b.saatE, b.saatK]));
    // dieselbe Witterung als Planangabe
    const plan = { witterung: lauf.info.witterung };
    const vorgegeben = B.beginneJahr(json(ohneSchalter), plan, K.erzeugeZufall(9));
    assert.equal(text(vorgegeben.info), text(lauf.info));
    const p = B.jahr(json(ohneSchalter), plan, K.erzeugeZufall(9));
    assert.equal(p.witterung.hti, lauf.info.witterung.hti);
    const v = B.vorschauRegion(ohneSchalter, K.erzeugeZufall(9), plan);
    assert.equal(text(v.witterung ?? v.info?.witterung), text(lauf.info.witterung));
  } finally { E.meldeTageswetterAn(null); }
});

test('Mit allen Schaltern laufen die Szenarien', () => {
  schalte(zusatz);
  B.meldeRehbestandAn(REHKLASSEN);
  E.meldeTageswetterAn(TAGESWETTER_DWD);
  try {
    for (const s of Object.values(SZENARIEN)) {
      const zufall = K.erzeugeZufall(3);
      const def = s.betrieb ?? s.def ?? s;
      const betrieb = B.erzeugeBetrieb({ ...def, optionen: { ...def.optionen, rehklassen: true, kaeferTageswetter: true } }, zufall);
      const name = Object.keys(s.plaene ?? {})[0];
      for (let t = 1; t <= 2; t++) assert.ok(Number.isFinite(B.jahr(betrieb, planFuerJahr(s.plaene[name], t), zufall).kasse.ende));
    }
  } finally { schalte(); B.meldeRehbestandAn(null); E.meldeTageswetterAn(null); }
});
