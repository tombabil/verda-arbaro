// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Zusatzmodule (zusatz.js, simulation/ZUSATZMODULE.md): Nachweis gegen die Prüfwerte der Originale, Schalter, Rückfall;
// dazu Alterswertfaktoren und Bestandeswert.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as W from '../index.js';
import * as K from '../../kern/index.js';

const lies = (d) => JSON.parse(fs.readFileSync(new URL(`../zusatz/${d}`, import.meta.url), 'utf8'));
const alle = await W.ladeZusatzmodule();
const fehlt = (a) => ({ skip: alle[a] ? false : `Zusatzmodul ${a} nicht vorhanden` });
const nah = (ist, soll, tol, text) => assert.ok(Math.abs(ist - soll) <= tol, `${text}: ist ${ist}, soll ${soll} ± ${tol}`);

/** Probehieb: Mischung der Hauptarten in mehreren Stärken mit Volumen aus dem Kern. */
function hieb(o = {}) {
  const entnommen = [];
  for (const art of ['fichte', 'kiefer', 'buche', 'eiche']) {
    for (const bhd of [14, 24, 36, 52]) {
      const hoehe = K.hoehenkurve(art, bhd, { bonitaet: 28, G: 30, Dq: bhd });
      entnommen.push({ art, bhd, hoehe, volumen: K.volumen(art, bhd, hoehe), n: 12 });
    }
  }
  return { bestand: 'probe', flaeche: 1, entnommen, ...o };
}

// ---------------------------------------------------------------- Schalter und Rückfall

test('Schalter: Vorgabe aus; ein- und wieder ausgeschaltet rechnet das Modul Bit für Bit wie zuvor', () => {
  const z = W.standardZahlen();
  for (const a of Object.keys(W.ZUSATZMODULE)) assert.equal(z.zusatzmodul(a), null);
  const rechne = () => JSON.stringify(W.hiebAuswerten(z, hieb({ schadholz: true, schadursache: 'borkenkaefer' })));
  const vorher = rechne();
  try {
    W.aktiviereZusatzmodule({ zahlen: z, kern: K }, alle);
    if (Object.keys(alle).length) assert.notEqual(rechne(), vorher);
  } finally {
    W.aktiviereZusatzmodule({ zahlen: z, kern: K });
  }
  assert.equal(rechne(), vorher);
});

test('Rückfall: fehlende Ordner werden ausgelassen, der eigene Weg rechnet weiter; unbekannte Aufgaben sind ein Fehler', async () => {
  const original = { ...W.ZUSATZMODULE };
  const z = W.standardZahlen();
  const vorher = JSON.stringify(W.hiebAuswerten(z, hieb()));
  try {
    for (const a of Object.keys(original)) W.ZUSATZMODULE[a] = `./zusatz/nicht-vorhanden-${a}/index.js`;
    const nichts = await W.ladeZusatzmodule();
    assert.deepEqual(nichts, {});
    W.aktiviereZusatzmodule({ zahlen: z, kern: K }, nichts);
    assert.equal(JSON.stringify(W.hiebAuswerten(z, hieb())), vorher);
  } finally {
    Object.assign(W.ZUSATZMODULE, original);
    W.aktiviereZusatzmodule({ zahlen: z, kern: K });
  }
  await assert.rejects(W.ladeZusatzmodule(['gibtsnicht']), /unbekanntes Zusatzmodul/);
});

// ---------------------------------------------------------------- Schaftform (TapeS)

test('Schaftform: Durchmesser, Rinde, Höhen und Volumen wie TapeS 0.14.1', fehlt('schaftform'), (t) => {
  const p = lies('schaftform-tapes/pruefwerte.json');
  const max = { d: 0, rinde: 0, h: 0, v: 0 };
  for (const s of p.baeume) {
    const f = alle.schaftform.schaftform(s.art, s.bhd, s.hoehe);
    p.hoehen_relativ.forEach((x, i) => {
      max.d = Math.max(max.d, Math.abs(f.durchmesser(x * s.hoehe) - s.d[i]));
      max.rinde = Math.max(max.rinde, Math.abs(f.rinde(x * s.hoehe) - s.rinde[i]));
    });
    max.h = Math.max(max.h, Math.abs(f.hoeheBei(7) - s.h7), Math.abs(f.hoeheBei(s.bhd / 2) - s.h_halb));
    max.v = Math.max(max.v, Math.abs(f.derbholz_m3 - s.v));
  }
  t.diagnostic(`${p.baeume.length} Bäume; größte Abweichung d ${max.d.toExponential(1)} cm, Rinde ${max.rinde.toExponential(1)} cm, Höhe ${max.h.toExponential(1)} m, Volumen ${max.v.toExponential(1)} m³`);
  assert.equal(new Set(p.baeume.map((s) => s.art)).size, alle.schaftform.ARTEN.length);
  assert.ok(max.d < 1e-6 && max.rinde < 1e-6 && max.h < 1e-4 && max.v < 1e-7, JSON.stringify(max));
});

test('Schaftform: Raster für den Kern weicht ab 15 cm BHD höchstens 3 %, ab 20 cm höchstens 0,1 % von der Einzelrechnung ab', fehlt('schaftform'), () => {
  const { derbholzvolumen, derbholzvolumenGenau, ARTEN } = alle.schaftform;
  for (const art of ARTEN) {
    for (let d = 15.13; d < 90; d += 3.37) {
      const h = Math.min(45, d * 0.8 + 2.2);
      const g = derbholzvolumenGenau(art, d, h);
      assert.ok(Math.abs(derbholzvolumen(art, d, h) / g - 1) <= (d < 20 ? 0.03 : 0.001), `${art} ${d}`);
    }
    assert.equal(derbholzvolumen(art, 6.9, 8), 0);
  }
});

test('Schaftform: das Volumen bleibt das des Kerns, auch bei der Sortierung', fehlt('schaftform'), () => {
  const z = W.standardZahlen();
  const probe = [];
  for (const art of ['fichte', 'kiefer', 'buche', 'eiche', 'douglasie', 'tanne', 'laerche', 'alh', 'aln']) {
    for (const bhd of [9, 20, 45, 75]) {
      const hoehe = K.hoehenkurve(art, bhd, { bonitaet: 28, G: 30, Dq: bhd });
      probe.push({ art, bhd, hoehe, volumen: K.volumen(art, bhd, hoehe) });
    }
  }
  W.aktiviereZusatzmodule({ zahlen: z, kern: K }, { schaftform: alle.schaftform });
  for (const b of probe) {
    assert.equal(K.volumen(b.art, b.bhd, b.hoehe), b.volumen, 'Kern unverändert');
    nah(W.summen(W.sortiereBaum(b, { zahlen: z })).derbholz, b.volumen, 1e-6 * b.volumen, `${b.art} ${b.bhd}`);
    // Die Schaftkurve wird auf das Volumen des Kerns skaliert; ab 20 cm bleibt der Faktor nahe 1 (Tanne, ALN am weitesten).
    const s = W.schaftFuer(z, b.art, b.bhd, b.hoehe, b.volumen).skalierung;
    if (b.bhd >= 20) assert.ok(s > 0.8 && s < 1.12, `${b.art} ${b.bhd}: Faktor ${s.toFixed(3)}`);
  }
});

test('Schaftform: Ausbeute neu eingestellt – Stammholzanteil der Thüringer Nutzung wie Einschlagsstatistik (Eiche: Modellgrenze)', fehlt('schaftform'), (t) => {
  const z = W.standardZahlen({ zusatz: { schaftform: alle.schaftform } });
  const tafel = z.eintrag('wm-bwi-th-nutzung-bhd-verteilung').tabelle;
  for (const g of ['fichte', 'kiefer', 'buche', 'eiche']) {
    let st = 0;
    let ve = 0;
    for (const [art, anteil] of Object.entries(tafel.artenanteil_volumen_prozent[g])) {
      tafel.klassen_cm.forEach(([lo, hi], i) => {
        const w = anteil * tafel.anteil_volumen_prozent[g][i];
        const bhd = hi == null ? lo + 5 : (lo + hi) / 2;
        if (!(w > 0) || bhd <= 7.5) return;
        const hoehe = K.hoehenkurve(art, bhd, { bonitaet: 28, G: 30, Dq: bhd });
        const volumen = K.volumen(art, bhd, hoehe);
        const s = W.summen(W.sortiereBaum({ art, bhd, hoehe, volumen }, { zahlen: z, anzahl: w / volumen }));
        st += s.stammholz;
        ve += s.verkauf;
      });
    }
    const soll = z.wert(`wm-th-stammholzanteil-${g}-2013-2022`);
    t.diagnostic(`${g}: ${((100 * st) / ve).toFixed(1)} %, Statistik ${soll} %`);
    // Eiche: auch ohne Ausbeuteabzug nur 31 % – die Kurve ist schlanker, mehr als alles Maßgerechte geht nicht.
    nah((100 * st) / ve, soll, g === 'eiche' ? 5 : 0.2, g);
  }
});

// ---------------------------------------------------------------- Erntezeit (HeProMo)

test('Erntezeit: Testfälle des Originals HeProMo', fehlt('erntezeit'), (t) => {
  const { faelle } = lies('erntezeit-hepromo/pruefwerte.json');
  let n = 0;
  for (const f of faelle) {
    const r = alle.erntezeit.erntezeit(f.verfahren, f.o);
    for (const [was, soll] of Object.entries(f.soll)) {
      const h = was === 'person' ? r.stunden_je_m3 : was === 'dauer' ? r.dauer_je_m3 : r.maschinenstunden_je_m3[was];
      nah(h * f.menge * f.korrektur, soll, 0.006 + 2e-4 * soll, `${f.verfahren} ${was} ${JSON.stringify(f.o)}`);
      n++;
    }
  }
  t.diagnostic(`${faelle.length} Fälle, ${n} Zeiten`);
});

test('Erntezeit: Kosten = Stunden × Sätze, fehlender Satz ergibt null, Modellbereich wird geprüft', fehlt('erntezeit'), () => {
  const { erntezeit } = alle.erntezeit;
  const r = erntezeit('harvester', { bhd_cm: 30, saetze: { person: 40, harvester: 150 } });
  nah(r.kosten_je_m3, r.stunden_je_m3 * 40 + r.maschinenstunden_je_m3.harvester * 150, 1e-12, 'Kosten');
  assert.equal(erntezeit('harvester', { bhd_cm: 30, saetze: { person: 40 } }).kosten_je_m3, null);
  assert.throws(() => erntezeit('harvester', { bhd_cm: 8 }), RangeError);
  assert.throws(() => erntezeit('schlepper', { stueckmasse_m3: 0.2, maschine: 'klemmbank' }), RangeError);
  assert.throws(() => erntezeit('pferd', {}), /unbekanntes Verfahren/);
});

test('Erntezeit im Hieb: Feld nur mit Zusatzmodul, Erntekosten unverändert, ohne Modul Leistungszahlen der Wissensbasis', () => {
  const aus = W.standardZahlen();
  const ohne = W.hiebAuswerten(aus, hieb());
  assert.equal(ohne.erntezeit, undefined);
  const s = W.sortiereBaeume(hieb().entnommen, 1, aus);
  const eigen = W.erntezeitHieb(s, { zahlen: aus });
  assert.equal(eigen.quelle, 'wissensbasis');
  assert.ok(eigen.stunden > 0 && eigen.mengeOhneZeit === 0);
  const pferd = W.erntezeitHieb(s, { zahlen: aus, verfahren: 'pferd' });
  assert.equal(pferd.jeFm, null);
  assert.equal(pferd.menge, 0);
  if (!alle.erntezeit) return;
  const an = W.hiebAuswerten(W.standardZahlen({ zusatz: { erntezeit: alle.erntezeit } }), hieb());
  assert.deepEqual(an.erntekosten, ohne.erntekosten);
  nah(an.erntezeit.menge, an.mengen.verkauf, 1e-9 * an.mengen.verkauf, 'Menge');
  // Zeiten beider Wege in derselben Größenordnung (Faktor 2)
  assert.ok(an.erntezeit.jeFm / eigen.jeFm > 0.5 && an.erntezeit.jeFm / eigen.jeFm < 2, `${an.erntezeit.jeFm} gegen ${eigen.jeFm}`);
});

// ---------------------------------------------------------------- Kalamität (woodValuationDE)

test('Kalamität: Faktoren und Quellen, keine erfundenen Werte', fehlt('kalamitaet'), () => {
  const { kalamitaet, FAKTOREN } = alle.kalamitaet;
  assert.equal(Object.keys(FAKTOREN).length, 12);
  for (const [k, f] of Object.entries(FAKTOREN)) if (k !== 'none') assert.match(f.quelle, /doi 10\./, k);
  const p = (a, u, m) => { const r = kalamitaet(a, u, m); return r && [r.erloesFaktor, r.kostenFaktor, r.kostenZuschlag_je_m3]; };
  assert.deepEqual(p('fichte', 'sturm', 'gross'), [0.85, 1.1, 0]);
  assert.deepEqual(p('buche', 'sturm', 'klein'), [0.79, 1.24, 0]);
  assert.deepEqual(p('fichte', 'borkenkaefer', 'gross'), [0.67, 1, 2.5]);
  assert.deepEqual(p('fichte', 'borkenkaefer', 'rechtzeitig'), [0.88, 1, 7.5]);
  assert.deepEqual(p('kiefer', 'borkenkaefer', 'gross'), [0.78, null, 0]);
  assert.deepEqual(p('fichte', null, 'ueberregional'), [0.46, 1.25, 0]);
  assert.equal(p('buche', 'waldbrand', 'gross'), null);
  assert.equal(p('fichte', 'schneebruch', 'gross'), null);
  assert.throws(() => kalamitaet('fichte', 'sturm', 'riesig'), /Ausmaß/);
});

test('Kalamität im Hieb: nur Schadholz wird teurer, der Erlös bleibt', fehlt('kalamitaet'), () => {
  const an = W.standardZahlen({ zusatz: { kalamitaet: alle.kalamitaet } });
  const aus = W.standardZahlen();
  const ruhig = W.hiebAuswerten(an, hieb());
  assert.equal(ruhig.erntekosten.summe, W.hiebAuswerten(aus, hieb()).erntekosten.summe);
  const s0 = W.hiebAuswerten(aus, hieb({ schadholz: true }));
  const s1 = W.hiebAuswerten(an, hieb({ schadholz: true }));
  nah(s1.erntekosten.summe / s0.erntekosten.summe, 1.15, 1e-9, 'Kostenfaktor');
  assert.equal(s1.erloes.summe, s0.erloes.summe);
  // Mehrkosten in der Größe der Belege: 3–4 €/fm (Thüringen 2018), 10–24 % bei Sturm (Befragung)
  nah(s1.erntekosten.jeFm - s0.erntekosten.jeFm, 4, 1.5, 'Mehrkosten €/Fm');
});

// ---------------------------------------------------------------- Alterswertfaktoren und Bestandeswert

test('Alterswertfaktor: Näherungen treffen die belegten Tafelwerte beider Reihen (± 0,006), 0 bei Alter 0 und 1 zur Umtriebszeit', () => {
  const z = W.standardZahlen();
  for (const [datei, muster, reihe] of [
    ['nachrecherche-holz-bewertung.json', /^nhb-awf2019-(\w+)-u(\d+)-a(\d+)$/, '2019'],
    ['kauf.json', /^kauf-alterswertfaktor-(\w+)-u(\d+)-a(\d+)$/, '1999'],
  ]) {
    let n = 0;
    const inhalt = JSON.parse(fs.readFileSync(new URL(`../../../wissen/zahlen/${datei}`, import.meta.url), 'utf8'));
    for (const e of Array.isArray(inhalt) ? inhalt : inhalt.kennzahlen) {
      const m = muster.exec(e.id);
      if (!m) continue;
      nah(W.alterswertfaktor(z, m[1], Number(m[3]), Number(m[2]), reihe), e.wert, 0.006, e.id);
      n++;
    }
    assert.ok(n >= 12, `${reihe}: ${n}`);
  }
  assert.equal(W.alterswertfaktor(z, 'fichte', 60, 100), W.alterswertfaktor(z, 'fichte', 60, 100, 2019), 'Vorgabe 2019');
  assert.throws(() => W.alterswertfaktor(z, 'fichte', 60, 100, '2005'), /unbekannte Reihe/);
  for (const art of ['fichte', 'kiefer', 'buche', 'eiche']) {
    assert.equal(W.alterswertfaktor(z, art, 0, 120), 0);
    nah(W.alterswertfaktor(z, art, 120, 120), 1, 1e-9, art);
    let alt = 0;
    for (let a = 1; a <= 120; a++) { const f = W.alterswertfaktor(z, art, a, 120); assert.ok(f > alt || f > 0.995, `${art} ${a}`); alt = f; }
    assert.equal(W.alterswertfaktor(z, art, 121, 120), null);
  }
});

test('Bestandeswert: Rechenbeispiel der Richtlinie (Fichte 55 Jahre, U 100: 19.622 DM/ha) ± 0,5 %', () => {
  const z = W.standardZahlen();
  const b = { art: 'fichte', alter: 55, umtriebszeit: 100, abtriebswertUmtrieb: 36200, kulturkosten: 5500, bestockung: 0.9 };
  nah(W.bestandeswert(z, { ...b, reihe: '1999' }).jeHa, 19622, 98, 'Beispiel mit der Reihe, für die es gerechnet ist');
  assert.ok(W.bestandeswert(z, b).jeHa > 19622, 'Reihe 2019 bewertet mittelalte Fichte höher');
  assert.deepEqual([W.bestandeswert(z, { ...b, abtriebswert: 25000 }).jeHa, W.bestandeswert(z, { ...b, abtriebswert: 25000 }).verfahren], [25000, 'abtriebswert']);
  assert.equal(W.bestandeswert(z, { ...b, alter: 110, abtriebswert: 30000 }).jeHa, 30000);
});
