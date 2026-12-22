// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Stand 6: Winter- und Sommerteil eines Bestandsjahres (bestandWinter, bestandSommer). Hintereinander auf demselben
// Zufallsstrom ergeben sie bestandJahr; der Sommerteil braucht nur den Bestand vor dem Winterteil (als Kopie) und die
// Rückgabe des Winterteils (reine Daten), nicht dessen Zwischenzustand.

import test from 'node:test';
import assert from 'node:assert/strict';
import { regionAusGeschichte, bestandJahr, bestandWinter, bestandSommer } from '../index.js';
import { zufallAus, bestandAus } from './hilfen.js';

const { verlauf } = regionAusGeschichte(2026);
const infoVon = (j) => verlauf.find((v) => v.jahr === j);

/** Fichten-Einzelbäume mit Koordinaten (Nester) und einige Kohorten mit vielen Stämmen (anteilige Abgänge). */
function gemischt() {
  const baeume = [];
  let id = 1;
  for (let i = 0; i < 20; i++) for (let j = 0; j < 20; j++) {
    baeume.push({ id: id++, art: 'fichte', bhd: 30 + ((i * 7 + j * 3) % 15), hoehe: 26 + ((i + j) % 6), alter: 80, n: 1, x: i * 5, y: j * 5 });
  }
  const k = bestandAus([['buche', 40, 30, 120], ['kiefer', 32, 24, 90], ['alh', 28, 22, 60]]).baeume;
  for (const b of k) baeume.push({ ...b, id: id++ });
  return { flaeche: 1, standort: { hoehenstufe: 'submontan' }, baeume };
}

/** Wendet Abgänge auf eine Kopie an, so wie der Kern es täte (Bestand verändert sich zwischen den Teilen). */
function wendeAn(bestand, abgaenge) {
  const b = structuredClone(bestand);
  const nachId = new Map(b.baeume.map((x) => [x.id, x]));
  const weg = new Set();
  for (const a of abgaenge) {
    const t = nachId.get(a.id);
    if (a.ganz || t.n - a.n <= 1e-12) weg.add(a.id);
    else t.n -= a.n;
  }
  b.baeume = b.baeume.filter((x) => !weg.has(x.id));
  return b;
}

const text = (x) => JSON.stringify(x);

test('bestandWinter + bestandSommer = bestandJahr (Großsturm, Nester, Sanierung), Sommerteil auf Kopie und JSON', () => {
  const faelle = [
    { jahr: 2007, aktionen: {}, optionen: {} },
    { jahr: 2007, aktionen: { sanierung: 0, sturmholzAufarbeitung: 0 }, optionen: { nester: true } },
    { jahr: 2018, aktionen: { sanierung: 1, sturmholzAufarbeitung: 1 }, optionen: {} },
    { jahr: 2019, aktionen: { sanierung: 0.5, sturmholzAufarbeitung: 0 }, optionen: { nester: true } },
  ];
  let winterAbgaenge = 0;
  for (const f of faelle) {
    for (let s = 1; s <= 6; s++) {
      const info = infoVon(f.jahr);
      const bestand = gemischt();
      const kontext = { kaeferDisposition: 1.5, jahreSeitEingriff: 1, entnommenerGrundflaechenanteil: 0.2 };
      const ganz = bestandJahr({ bestand, info, kontext, aktionen: f.aktionen, zufall: zufallAus(s), optionen: f.optionen });

      let gezogen = 0;
      const z0 = zufallAus(s);
      const z = () => { gezogen++; return z0(); };
      const vorher = structuredClone(bestand);
      const w = JSON.parse(JSON.stringify(bestandWinter({ bestand, info, kontext, zufall: z, optionen: f.optionen })));
      const nachWinter = gezogen;
      winterAbgaenge += w.abgaenge.length;
      assert.ok(w.abgaenge.every((a) => a.ursache === 'sturm' || a.ursache === 'schneebruch'));
      // Der Aufrufer wendet die Winterabgänge an; der Sommerteil bekommt den Bestand vor dem Winter als Kopie
      const nach = wendeAn(bestand, w.abgaenge);
      assert.ok(nach.baeume.length <= bestand.baeume.length);
      const so = bestandSommer({ bestand: vorher, winter: w, info, kontext, aktionen: f.aktionen, zufall: z, optionen: f.optionen });
      assert.ok(so.abgaenge.every((a) => !['sturm', 'schneebruch'].includes(a.ursache)));
      assert.equal(text([...w.abgaenge, ...so.abgaenge]), text(ganz.abgaenge), `${f.jahr} s${s}: Abgänge gleich`);
      assert.equal(text(so.ereignisse), text(ganz.ereignisse), `${f.jahr} s${s}: Ereignisse gleich`);
      assert.equal(text(so.zustand), text(ganz.zustand));
      assert.equal(text(so.zuwachsfaktor), text(ganz.zuwachsfaktor));
      // Zahl der Ziehungen: Sommerteil setzt genau dort fort, wo der Winterteil aufhörte
      const zz = zufallAus(s);
      for (let k = 0; k < nachWinter; k++) zz();
      const so2 = bestandSommer({ bestand: vorher, winter: w, info, kontext, aktionen: f.aktionen, zufall: zz, optionen: f.optionen });
      assert.equal(text(so2.abgaenge), text(so.abgaenge));
    }
  }
  assert.ok(winterAbgaenge > 0, 'die Fälle enthalten Sturm- oder Schneeabgänge');
});

test('bestandSommer ohne Winterteil: Fehler', () => {
  assert.throws(() => bestandSommer({ bestand: gemischt(), info: infoVon(2007), zufall: zufallAus(1) }), /Winterteil/);
  assert.throws(() => bestandWinter({ bestand: gemischt(), info: infoVon(2007) }), /Zufallsfunktion/);
});
