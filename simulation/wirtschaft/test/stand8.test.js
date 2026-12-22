// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Stand 8 (22.12.2026): Preislücke bei Stammholz ohne Absatz. Schadholz der Kernart aln (Erle, Birke) wurde auf die
// Güten C/D abgestuft, für die die Birkentabelle keinen Preis hat; preis() warf, der Jahresabschluss brach ab.
// Neu: Güten C und D ohne Stammholzabsatz werden Raumholz (sa-guete-ohne-stammholzabsatz).

import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as W from '../index.js';
import { KERN, KERN_GRUND, hoehe } from './hilfen.js';

const z = W.standardZahlen();
const opt = KERN ? {} : { skip: KERN_GRUND };
const ARTEN = Object.keys(z.eintrag('sa-artzuordnung').wert);
const KLASSEN_ALLE = [...W.KLASSEN, '8'];

/** Alle Gütewirkungen, die sa-schadholz-guete für eine Art liefern kann (jede Ursache, jedes Stadium, jede Schadform). */
function wirkungen(art) {
  const tafel = z.eintrag('sa-schadholz-guete').wert;
  const out = [{ name: 'ohne Schaden', w: null }];
  for (const ursache of [...Object.keys(tafel), 'unbekannt']) {
    for (const kaeferstadium of [undefined, 'frisch', 'fortgeschritten', 'trocken']) {
      for (const schadform of [undefined, 'bruch', 'wurf']) {
        const w = W.schadwirkung(z, { art, ursache, kaeferstadium, schadform });
        out.push({ name: `${ursache}/${kaeferstadium ?? '-'}/${schadform ?? '-'}`, w });
      }
    }
  }
  // Obermenge: jede denkbare Abstufung und Obergrenze, falls die Tafel später erweitert wird
  for (const stufen of [1, 2, 3]) out.push({ name: `stufen ${stufen}`, w: { hoechstens: null, stufen, regel: 'test' } });
  for (const h of ['B', 'C', 'D']) out.push({ name: `höchstens ${h}`, w: { hoechstens: h, stufen: 0, regel: 'test' } });
  return out;
}

function klassenAb(min) {
  return KLASSEN_ALLE.slice(KLASSEN_ALLE.indexOf(min));
}

test('Nachstellung: Erlen-/Birken-Schadholz (aln) ließ hiebAuswerten an „kein Preis für aln C/D“ abbrechen; jetzt Raumholz', opt, () => {
  for (const [ursache, extra] of [['sturm', { schadform: 'bruch' }], ['borkenkaefer', {}], ['duerre', {}], ['waldbrand', {}], ['schneebruch', {}]]) {
    const baeume = [20, 30, 40, 50].map((bhd, i) => {
      const h = hoehe('aln', bhd, 30);
      return { id: `aln-${i}`, art: 'aln', bhd, hoehe: h, n: 20, volumen: KERN.volumen('aln', bhd, h), ursache, ...extra };
    });
    const r = W.hiebAuswerten(z, { bestand: 'erle', flaeche: 1, entnommen: baeume });
    assert.ok(r.erloes.summe > 0, `${ursache}: Erlös`);
    assert.ok(r.erloes.zeilen.every((p) => p.sortiment !== 'stammholz' || p.guete === 'B'), `${ursache}: Stammholz nur in Güte B (mit Preis)`);
    assert.ok(r.mengen.raumholzOhneStammholzabsatz > 0, `${ursache}: C/D-Anteil wird Raumholz`);
    const s = r.mengen;
    assert.ok(Math.abs(s.verkauf + s.verlust - s.derbholz) <= 1e-9 * s.derbholz, `${ursache}: Volumenerhaltung`);
  }
  assert.equal(z.protokoll.get('sa-guete-ohne-stammholzabsatz'), 'spielannahme');
  // Ein direkter Preisaufruf für eine Güte ohne Verkauf bleibt ein Fehler (die Sortierung erzeugt sie nicht mehr).
  assert.throws(() => W.preis(z, { art: 'aln', sortiment: 'stammholz', guete: 'C', klasse: '3a' }), /kein Preis für aln C 3a/);
});

test('Jahresabschluss mit aufgearbeitetem Erlen-Schadholz bricht nicht mehr ab', opt, () => {
  const baeume = [25, 35, 45].map((bhd, i) => {
    const h = hoehe('aln', bhd, 35);
    return { id: `e${i}`, art: 'aln', bhd, hoehe: h, n: 15, volumen: KERN.volumen('aln', bhd, h), ursache: 'duerre' };
  });
  const r = W.jahresabschluss(z, { name: 'T', flaeche: 10, wuchsgebiet: 35 }, { jahr: 2027, hiebe: [{ bestand: 'b', flaeche: 2, entnommen: baeume }] });
  assert.ok(r.einnahmen.holz > 0);
  assert.ok(Number.isFinite(r.kasse.ende));
});

test('Preisabfrage wirft für keine Kombination aus Art, Sorte, Güte und Klasse, die Sortierung oder Schadholz erzeugen können', () => {
  let geprueft = 0;
  const gefunden = new Set();
  for (const art of ARTEN) {
    for (const sortiment of ['industrieholz', 'energieholz']) {
      assert.doesNotThrow(() => W.preis(z, { art, sortiment, guete: null, klasse: null }), `${art} ${sortiment}`);
    }
    for (const klasse of klassenAb(W.mindestklasse(z, art))) {
      for (const { name, w } of wirkungen(art)) {
        const { anteile, ohneAbsatz, gueten } = W.abschnittsgueten(z, art, klasse, w);
        const summe = Object.values(anteile).reduce((a, b) => a + b, 0);
        assert.ok(Math.abs(summe - 1) < 1e-12, `${art} ${klasse} ${name}: Güteanteile summieren 1`);
        for (const guete of gueten) {
          const p = W.preis(z, { art, sortiment: 'stammholz', guete, klasse }); // darf nicht werfen
          assert.ok(p.preis > 0, `${art} ${guete} ${klasse} (${name}): Preis ${p.preis}`);
          gefunden.add(`${art}|${guete}|${klasse}`);
          geprueft++;
        }
        if (art !== 'aln') assert.equal(ohneAbsatz, 0, `${art} ${klasse} ${name}: Regel greift nur bei ALN`);
        else if (w == null) assert.equal(ohneAbsatz, 0, 'ungeschädigtes ALN-Holz (100 % B) bleibt unberührt');
      }
    }
  }
  assert.ok(geprueft > 1000, `${geprueft} Prüfungen`);
  // Güte A ohne Preis (Fichte/Tanne, Buche, Birke) entsteht nicht.
  for (const art of ['fichte', 'tanne', 'buche', 'aln']) for (const k of KLASSEN_ALLE) assert.ok(!gefunden.has(`${art}|A|${k}`), `${art} A ${k}`);
  // Die Güten der Regel im Code und in der Spielannahme stimmen überein.
  assert.deepEqual(z.eintrag('sa-guete-ohne-stammholzabsatz').wert, W.GUETEN_OHNE_ABSATZ);
});

test('Ganze Bäume: jede Art × jede Schadwirkung × BHD 10–90 cm sortiert und bepreist ohne Fehler, Volumen bleibt erhalten', opt, () => {
  const tafel = z.eintrag('sa-schadholz-guete').wert;
  const merkmale = [{}];
  for (const ursache of Object.keys(tafel)) {
    for (const kaeferstadium of [undefined, 'frisch', 'fortgeschritten', 'trocken']) {
      for (const schadform of [undefined, 'bruch', 'wurf']) merkmale.push({ ursache, kaeferstadium, schadform });
    }
  }
  merkmale.push({ rotfaul: true });
  let n = 0;
  for (const art of ARTEN) {
    for (let bhd = 10; bhd <= 90; bhd += 4) {
      const h = hoehe(art, bhd, bhd);
      const v = KERN.volumen(art, bhd, h);
      if (!(v > 0)) continue;
      for (const m of merkmale) {
        const baum = { art, bhd, hoehe: h, volumen: v, ...m };
        if (m.kaeferstadium === undefined) delete baum.kaeferstadium;
        if (m.schadform === undefined) delete baum.schadform;
        const e = W.sortiereBaum(baum, { zahlen: z });
        const r = W.erloese(e.posten, { zahlen: z }); // darf nicht werfen
        assert.ok(Number.isFinite(r.summe));
        const s = W.summen(e);
        assert.ok(Math.abs(s.verkauf + s.verlust - s.derbholz) <= 1e-9 * Math.max(1, s.derbholz), `${art} ${bhd} cm: Volumenerhaltung`);
        if (art !== 'aln') assert.equal(e.raumholzOhneStammholzabsatz, 0);
        n++;
      }
    }
  }
  assert.ok(n > 3000, `${n} Bäume`);
});

test('Wirkung der Regel bei ALN-Schadholz: Raumholz statt C/D, Erlös zu belegten Raumholzpreisen', opt, () => {
  const bhd = 40;
  const h = hoehe('aln', bhd, bhd);
  const v = KERN.volumen('aln', bhd, h);
  const gesund = W.sortiereBaum({ art: 'aln', bhd, hoehe: h, volumen: v }, { zahlen: z });
  const duerr = W.sortiereBaum({ art: 'aln', bhd, hoehe: h, volumen: v, ursache: 'duerre' }, { zahlen: z });
  const sg = W.summen(gesund);
  const sd = W.summen(duerr);
  assert.ok(sg.stammholz > 0);
  assert.equal(sd.stammholz, 0, 'Dürre → Güte D → ohne Stammholzabsatz');
  // Das gesamte stammholztaugliche Holz (Stammholz + Längenübermaß des gesunden Baums) ist beim Dürrebaum Raumholz.
  const tauglich = sg.stammholz / (1 - z.wert('wm-avzb-laengenuebermass') / 100);
  assert.ok(Math.abs(sd.raumholzOhneStammholzabsatz - tauglich) < 1e-9);
  const pIs = W.preis(z, { art: 'aln', sortiment: 'industrieholz' }).preis;
  const pEh = W.preis(z, { art: 'aln', sortiment: 'energieholz' }).preis;
  assert.equal(pIs, 46);
  assert.equal(pEh, 55);
  const erl = W.erloese(duerr.posten, { zahlen: z });
  assert.ok(erl.jeFm >= pIs - 1e-9 && erl.jeFm <= pEh + 1e-9, `Erlös je Fm ${erl.jeFm} zwischen Industrie- und Energieholzpreis`);
});
