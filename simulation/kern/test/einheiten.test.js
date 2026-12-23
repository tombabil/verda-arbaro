// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Einheitentests des Simulationskerns.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as S from '../index.js';
import { ARTEN, KOEFFIZIENTEN as K, gmax, zielstaerke } from '../arten.js';
import { baumKontext, neuerBhd } from '../modell.js';

const kontext = (o = {}) => ({ G: 30, Dq: 30, bal: 15, bonitaet: 30, hoehenstufe: 'planar_kollin', niveau2012: false, ...o });

test('Zufallsfunktion ist reproduzierbar und liegt in [0, 1)', () => {
  const a = S.erzeugeZufall(42);
  const b = S.erzeugeZufall(42);
  for (let i = 0; i < 1000; i++) {
    const x = a();
    assert.equal(x, b());
    assert.ok(x >= 0 && x < 1);
  }
  assert.notEqual(S.erzeugeZufall(1)(), S.erzeugeZufall(2)());
});

test('Kern nutzt weder Math.random noch Date', () => {
  const ordner = new URL('../', import.meta.url);
  for (const datei of fs.readdirSync(ordner).filter((d) => d.endsWith('.js'))) {
    const text = fs.readFileSync(new URL(datei, ordner), 'utf8');
    assert.ok(!/Math\.random\(|Date\.now\(|new Date\(/.test(text), datei);
  }
});

test('Jede Quelldatei trägt Lizenz- und Urheberzeile', () => {
  for (const ordner of [new URL('../', import.meta.url), new URL('./', import.meta.url)]) {
    for (const datei of fs.readdirSync(ordner).filter((d) => d.endsWith('.js'))) {
      const text = fs.readFileSync(new URL(datei, ordner), 'utf8');
      assert.ok(text.startsWith('// SPDX-License-Identifier: AGPL-3.0-only\n// Copyright (C) 2026 Tom Bombadil'), datei);
    }
  }
});

test('Koeffizientendatei nennt Lizenz und Namensnennung', () => {
  assert.match(K._lizenz, /CC BY-SA 4\.0/);
  assert.match(K._namensnennung, /Thünen-Institut/);
  for (const a of ARTEN) assert.ok(K.hoehe.arten[a] || a === 'tanne', a);
});

test('Kreisfläche und Durchmesserzuwachs', () => {
  assert.ok(Math.abs(S.kreisflaeche(100) - Math.PI / 4) < 1e-12);
  // ig = π/4·(d1² - d0²)
  const d1 = neuerBhd(30, 50);
  assert.ok(Math.abs((Math.PI / 4) * (d1 * d1 - 900) - 50) < 1e-9);
});

test('Konkurrenz: BAL zählt nur stärkere Bäume, G ist die Summe', () => {
  const baeume = [
    { id: 1, art: 'buche', bhd: 40, n: 10 },
    { id: 2, art: 'buche', bhd: 30, n: 10 },
    { id: 3, art: 'fichte', bhd: 30, n: 10 },
    { id: 4, art: 'buche', bhd: 10, n: 100 },
  ];
  const k = S.konkurrenz(baeume);
  const g = (d, n) => S.kreisflaeche(d) * n;
  assert.ok(Math.abs(k.G - (g(40, 10) + 2 * g(30, 10) + g(10, 100))) < 1e-12);
  assert.equal(k.bal.get(1), 0);
  assert.ok(Math.abs(k.bal.get(2) - g(40, 10)) < 1e-12);
  assert.equal(k.bal.get(2), k.bal.get(3)); // gleich starke Bäume zählen nicht gegenseitig
  assert.ok(Math.abs(k.bal.get(4) - (g(40, 10) + 2 * g(30, 10))) < 1e-12);
  assert.ok(Math.abs(k.anteile.buche + k.anteile.fichte - 1) < 1e-12);
});

test('Zuwachs: positiv, steigt mit dem BHD, fällt mit dem BAL', () => {
  for (const art of ARTEN) {
    const klein = S.grundflaechenzuwachs({ art, bhd: 15 }, kontext());
    const gross = S.grundflaechenzuwachs({ art, bhd: 45 }, kontext());
    assert.ok(klein > 0 && gross > klein, `${art}: ${klein} ${gross}`);
    const frei = S.grundflaechenzuwachs({ art, bhd: 25 }, kontext({ bal: 0 }));
    const bedraengt = S.grundflaechenzuwachs({ art, bhd: 25 }, kontext({ bal: 40 }));
    assert.ok(bedraengt < frei, `${art}: BAL ohne Wirkung`);
  }
});

test('Unterdrückte Buche wächst langsam, aber nicht null', () => {
  // Buche 12 cm unter dichtem Schirm (G 40, BAL 38) gegen herrschende Buche 50 cm (BAL 2)
  const unter = S.grundflaechenzuwachs({ art: 'buche', bhd: 12 }, kontext({ G: 40, bal: 38, Dq: 35 }));
  const herrschend = S.grundflaechenzuwachs({ art: 'buche', bhd: 50 }, kontext({ G: 40, bal: 2, Dq: 35 }));
  const idUnter = (neuerBhd(12, unter) - 12) * 10; // mm/a
  assert.ok(idUnter > 0.3, `Durchmesserzuwachs ${idUnter.toFixed(2)} mm/a`);
  assert.ok(idUnter < 3, `Durchmesserzuwachs ${idUnter.toFixed(2)} mm/a`);
  assert.ok(unter < 0.25 * herrschend);
});

test('Höhenkurve steigt mit dem BHD und mit der Bonität', () => {
  for (const art of ARTEN) {
    let vorher = 0;
    for (let d = 7; d <= 90; d += 1) {
      const h = S.hoehenkurve(art, d, kontext());
      assert.ok(h != null && h > vorher, `${art} bei ${d} cm`);
      vorher = h;
    }
    assert.ok(S.hoehenkurve(art, 40, kontext({ bonitaet: 34 })) > S.hoehenkurve(art, 40, kontext({ bonitaet: 26 })), art);
  }
});

test('Sterbewahrscheinlichkeit liegt in (0, 0,2) und steigt mit dem BAL', () => {
  for (const art of ARTEN) {
    for (const d of [8, 20, 40, 70]) {
      const p = S.sterbewahrscheinlichkeit({ art, bhd: d }, kontext());
      assert.ok(p > 0 && p < 0.2, `${art} ${d}: ${p}`);
    }
    assert.ok(S.sterbewahrscheinlichkeit({ art, bhd: 20 }, kontext({ bal: 40 })) > S.sterbewahrscheinlichkeit({ art, bhd: 20 }, kontext({ bal: 0 })));
  }
});

test('Formzahl plausibel im Gültigkeitsbereich der Tafeln', () => {
  for (const art of ARTEN) {
    for (const d of [8, 15, 30, 50, 70]) {
      const h = S.hoehenkurve(art, d, kontext());
      const f = S.formzahl(art, d, h);
      assert.ok(f > 0.25 && f < 0.75, `${art} d=${d} h=${h.toFixed(1)}: f=${f.toFixed(3)}`);
    }
  }
  assert.equal(S.volumen('buche', 6.9, 8), 0); // unter der Derbholzschwelle
});

test('Volumen: nie negativ, wächst mit BHD und Höhe, auch bei dünnen und niedrigen Bäumen', () => {
  for (const art of ARTEN) {
    for (const h of [2, 5, 8, 12, 20, 30, 40]) {
      let vorher = -1e-9;
      for (let d = 7; d <= 100; d += 1) {
        const v = S.volumen(art, d, h);
        assert.ok(v >= 0 && v >= vorher, `${art} d=${d} h=${h}: ${v} nach ${vorher}`);
        vorher = v;
      }
    }
    for (const d of [10, 30, 60]) {
      for (let h = 3; h <= 45; h += 1) assert.ok(S.volumen(art, d, h) >= S.volumen(art, d, h - 1), `${art} d=${d} h=${h}`);
    }
  }
});

test('Maximale Grundfläche und Zielstärke aus den Kennzahlen', () => {
  assert.equal(gmax('buche', 30), 42.7);
  assert.equal(gmax('buche', 20), 39.4);
  assert.equal(gmax('buche', 35), 42.7);
  assert.equal(zielstaerke('buche', 32.5), 60);
  assert.equal(zielstaerke('fichte', 35), 45);
});

function kleinerBestand(startwert = 3) {
  const zufall = S.erzeugeZufall(startwert);
  const b = S.ausVerteilung({
    flaeche: 0.5, zufall, standort: { bonitaet: 30 },
    klassen: [
      { von: 7, bis: 20, n: 300, anteile: { buche: 0.7, fichte: 0.3 } },
      { von: 20, bis: 40, n: 150, anteile: { buche: 0.5, eiche: 0.5 } },
      { von: 40, bis: 75, n: 60, art: 'buche' },
    ],
  });
  return { b, zufall };
}

test('Jahresschritt ist mit gleicher Zufallsfunktion reproduzierbar', () => {
  const lauf = () => {
    const { b, zufall } = kleinerBestand();
    S.simuliere(b, 20, zufall);
    return JSON.stringify(b);
  };
  assert.equal(lauf(), lauf());
});

test('Lage der Bäume bleibt fest, auch bei entnommenen Bäumen', () => {
  const { b, zufall } = kleinerBestand();
  const lage = new Map(b.baeume.map((x) => [x.id, [x.x, x.y]]));
  S.simuliere(b, 10, zufall);
  for (const x of b.baeume) if (lage.has(x.id)) assert.deepEqual([x.x, x.y], lage.get(x.id));
  const weg = S.hochdurchforstung(b);
  assert.ok(weg.length > 0);
  for (const x of weg) if (lage.has(x.id)) assert.deepEqual([x.x, x.y], lage.get(x.id));
});

test('Jahresschritt: Bäume wachsen, Höhen fallen nicht, Alter steigt', () => {
  const { b, zufall } = kleinerBestand();
  const vorher = new Map(b.baeume.map((x) => [x.id, { ...x }]));
  const r = S.schritt(b, 1, zufall);
  for (const x of b.baeume) {
    const v = vorher.get(x.id);
    if (!v) continue;
    assert.ok(x.bhd > v.bhd);
    assert.ok(x.hoehe >= v.hoehe);
  }
  assert.ok(r.zuwachsV > 0);
  assert.equal(b.jahr, 1);
});

test('Eingriffe geben die entnommenen Bäume zurück', () => {
  const { b } = kleinerBestand();
  const n0 = b.baeume.length;
  const zs = S.zielstaerkennutzung(b, { zielstaerke: 60 });
  assert.ok(zs.every((x) => x.bhd >= 60) && b.baeume.every((x) => x.bhd < 60));
  const nd = S.niederdurchforstung(b, { staerke: 0.1 });
  assert.ok(nd.length > 0 && Math.max(...nd.map((x) => x.bhd)) <= Math.min(...b.baeume.map((x) => x.bhd)) + 1e-9);
  const hd = S.hochdurchforstung(b, { staerke: 0.1 });
  assert.ok(hd.every((x) => !x.z));
  assert.ok(b.baeume.some((x) => x.z));
  const ph = S.plenterhieb(b, { zieldurchmesser: 65 });
  assert.ok(Array.isArray(ph));
  const kh = S.kahlhieb(b);
  assert.equal(b.baeume.length, 0);
  assert.equal(zs.length + nd.length + hd.length + ph.length + kh.length, n0);
  const summe = S.entnahmeSumme(kh);
  assert.ok(summe.V > 0 && summe.N > 0);
});

test('Erzeuger aus Ertragstafelwerten trifft Stammzahl, Dg und Oberhöhe', () => {
  const b = S.ausErtragstafel({
    art: 'buche', flaeche: 1, alter: 80, N: 391, dg: 28.2, dweise: 39.6, oberhoehe: 28.6, mittelhoehe: 26.9,
    standort: { bonitaet: 32.5 }, zufall: S.erzeugeZufall(1),
  });
  const k = S.kenngroessen(b);
  assert.equal(Math.round(k.N), 391);
  assert.ok(Math.abs(k.Dg - 28.2) < 0.05);
  assert.ok(Math.abs(k.oberhoehe - 28.6) < 0.05);
});

test('Erzeuger aus Stammzahlverteilung und Kenngrößen', () => {
  const b = S.ausVerteilung({
    flaeche: 1, zufall: S.erzeugeZufall(1), klassen: S.plenterKlassen(473.91, 65, 'buche'),
  });
  const k = S.kenngroessen(b);
  assert.ok(Math.abs(k.N - 409) < 25, `N ${k.N}`);
  const sch = k.schichtung;
  assert.ok(Math.abs(sch.ober.n + sch.mittel.n + sch.unter.n - k.N) < 1e-9);
  const dv = k.durchmesserverteilung;
  assert.ok(Math.abs(dv.reduce((s, x) => s + x.n, 0) - k.N) < 1e-9);
});
