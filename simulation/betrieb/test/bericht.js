// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Bericht zu den Szenarien: Zeitreihen an Stichjahren je Plan, Streuung über Startwerte, Laufzeit und
// Speicher, Prüfung der Stellvertreter-Bewertung. Kein Test (dauert einige Minuten).
//   node simulation/betrieb/test/bericht.js [--ergebnis datei.json] [--gross] [--startwerte 5]
// --ergebnis schreibt die Ergebnisprotokolle (Zeitreihen aller Läufe mit Startwert 1) als JSON.
// --gross misst zusätzlich ein Jahr für 1 000 ha (125 Abteilungen Dauerwald zu 8 ha).

import fs from 'node:fs';
import * as K from '../../kern/index.js';
import * as WI from '../../wirtschaft/index.js';
import { SZENARIEN, laufSzenario, planFuerJahr } from '../szenarien/index.js';
import { erzeugeBetrieb, jahr, vorratswert, wz } from '../index.js';

const arg = process.argv.slice(2);
const wert = (n) => { const i = arg.indexOf(n); return i >= 0 ? arg[i + 1] : null; };
const STARTWERTE = Number(wert('--startwerte') ?? 5);
const f = (x, d = 0) => (x == null || Number.isNaN(x) ? '–' : x.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d }));
const anteil = (a, art) => f(100 * (a[art] ?? 0));

function tabelle(id, plan, r) {
  const s = r.start.groessen;
  const fl = r.betrieb.flaeche;
  console.log(`\n### ${SZENARIEN[id].name} – ${SZENARIEN[id].plaene[plan].name} (Startwert 1)\n`);
  console.log('| Jahr | Vorrat m³/ha | N/ha | G m²/ha | Bu % | Fi % | Ta % | ALH % | Totholz m³/ha | Kasse € | Nutzung m³ (kum.) | Schäden m³ (kum.) | Verbiss Misch % |');
  console.log('|---|---|---|---|---|---|---|---|---|---|---|---|---|');
  console.log(`| Start | ${f(s.jeHa.V)} | ${f(s.jeHa.N)} | ${f(s.jeHa.G, 1)} | ${anteil(s.anteileG, 'buche')} | ${anteil(s.anteileG, 'fichte')} | ${anteil(s.anteileG, 'tanne')} | ${anteil(s.anteileG, 'alh')} | ${f(s.jeHa.totholz, 1)} | ${f(r.start.kasse)} | – | – | – |`);
  let nutz = 0;
  let schad = 0;
  const n = r.zeitreihe.length;
  const stich = new Set([1, 5, 10, 15, 20, 25, 30, 40, 50].filter((t) => t <= n));
  for (const z of r.zeitreihe) {
    nutz += z.nutzungM3;
    schad += z.schadenM3;
    if (!stich.has(z.t)) continue;
    console.log(`| ${z.jahr} | ${f(z.V)} | ${f(z.N)} | ${f(z.G, 1)} | ${anteil(z.anteileG, 'buche')} | ${anteil(z.anteileG, 'fichte')} | ${anteil(z.anteileG, 'tanne')} | ${anteil(z.anteileG, 'alh')} | ${f(z.totholz, 1)} | ${f(z.kasse)} | ${f(nutz)} | ${f(schad)} | ${f(z.verbissMisch, 1)} |`);
  }
  const ursachen = {};
  for (const z of r.zeitreihe) for (const [u, v] of Object.entries(z.schadenJeUrsache)) ursachen[u] = (ursachen[u] ?? 0) + v;
  console.log(`\nSchäden nach Ursache (m³ über ${n} Jahre, ${f(fl)} ha): ${Object.entries(ursachen).map(([u, v]) => `${u} ${f(v)}`).join(', ') || 'keine'}`);
  const ein = r.protokolle.reduce((t, p) => t + p.kasse.einnahmen, 0);
  const aus = r.protokolle.reduce((t, p) => t + p.kasse.ausgaben, 0);
  console.log(`Kasse: Anfang ${f(r.start.kasse)} + Einnahmen ${f(ein)} − Ausgaben ${f(aus)} = ${f(r.start.kasse + ein - aus)} (Ende ${f(r.zeitreihe.at(-1).kasse)})`);
  const vb = (k) => r.protokolle.reduce((t, p) => t + p.volumenbilanz[k], 0);
  const v0 = r.protokolle[0].volumenbilanz.anfang;
  const v1 = r.protokolle.at(-1).volumenbilanz.ende;
  console.log(`Volumen (m³): ${f(v0)} + Zuwachs ${f(vb('zuwachs'))} + Einwuchs ${f(vb('einwuchs'))} − Nutzung ${f(vb('nutzung'))} − Mortalität ${f(vb('mortalitaet'))} − Schäden ${f(vb('schaeden'))} = ${f(v0 + vb('zuwachs') + vb('einwuchs') - vb('nutzung') - vb('mortalitaet') - vb('schaeden'))} (Ende ${f(v1)}; Rest ${(v1 - (v0 + vb('zuwachs') + vb('einwuchs') - vb('nutzung') - vb('mortalitaet') - vb('schaeden'))).toExponential(1)})`);
}

function streuung(id, plan, startwerte, o = {}) {
  const ende = [];
  for (let s = 1; s <= startwerte; s++) {
    const r = laufSzenario(id, plan, { startwert: s, optionen: { vorratswertAlle: 0 }, ...o });
    const z = r.zeitreihe.at(-1);
    ende.push({ V: z.V, totholz: z.totholz, kasse: z.kasse, schaden: r.zeitreihe.reduce((t, x) => t + x.schadenM3, 0), fichte: 100 * (z.anteileG.fichte ?? 0) });
  }
  const zeile = (k, d = 0) => {
    const w = ende.map((e) => e[k]);
    const m = w.reduce((a, b) => a + b, 0) / w.length;
    return `${f(m, d)} (${f(Math.min(...w), d)} … ${f(Math.max(...w), d)})`;
  };
  console.log(`| ${SZENARIEN[id].plaene[plan].name} | ${startwerte} | ${zeile('V')} | ${zeile('totholz', 1)} | ${zeile('kasse')} | ${zeile('schaden')} | ${zeile('fichte')} |`);
}

function messeJahr(def, planFuer, jahre = 3) {
  global.gc?.();
  const h0 = process.memoryUsage().heapUsed;
  const t0 = performance.now();
  const betrieb = erzeugeBetrieb(def, K.erzeugeZufall(1));
  const tErz = performance.now() - t0;
  const h1 = process.memoryUsage().heapUsed;
  const baeume = betrieb.bestaende.reduce((t, B) => t + B.bestand.baeume.length, 0);
  const z = K.erzeugeZufall(2);
  const zeiten = [];
  for (let t = 1; t <= jahre; t++) {
    const a = performance.now();
    jahr(betrieb, planFuer(t), z);
    zeiten.push(performance.now() - a);
  }
  const tw = performance.now();
  vorratswert(betrieb.bestaende, wz(), betrieb.stammdaten);
  const tWert = performance.now() - tw;
  return { baeume, tErz, msJahr: zeiten.reduce((a, b) => a + b, 0) / jahre, tWert, heapMB: (process.memoryUsage().heapUsed - h0) / 1e6, heapBetriebMB: (h1 - h0) / 1e6 };
}

const ergebnis = {};
for (const [id, s] of Object.entries(SZENARIEN)) {
  for (const plan of Object.keys(s.plaene)) {
    const r = laufSzenario(id, plan, { optionen: { vorratswertAlle: 5 } });
    tabelle(id, plan, r);
    ergebnis[`${id}/${plan}`] = { start: { groessen: r.start.groessen, kasse: r.start.kasse }, zeitreihe: r.zeitreihe };
  }
}

console.log(`\n### Streuung über Startwerte (Mittel, Min … Max am Laufende)\n`);
console.log('| Plan | Läufe | Vorrat m³/ha | Totholz m³/ha | Kasse € | Schäden m³ (kum.) | Fichte % G |');
console.log('|---|---|---|---|---|---|---|');
for (const plan of Object.keys(SZENARIEN['wenige-hektar'].plaene)) streuung('wenige-hektar', plan, STARTWERTE);
for (const plan of Object.keys(SZENARIEN['kleine-eigenjagd'].plaene)) streuung('kleine-eigenjagd', plan, Math.min(3, STARTWERTE));

console.log('\n### Laufzeit und Speicher (ein Jahr, Mittel über 3 Jahre mit Hieb)\n');
const wh = SZENARIEN['wenige-hektar'];
const kej = SZENARIEN['kleine-eigenjagd'];
const umbau = (t) => planFuerJahr(wh.plaene.fichtenumbau_ohne_zaun, t === 1 ? 1 : t + 1);
const plenter = (t) => ({ ...planFuerJahr(kej.plaene.plenterwald, t), aufarbeitung: true });
const m5 = messeJahr({ ...wh.betrieb, optionen: { vorratswertAlle: 0 } }, umbau);
const m80 = messeJahr({ ...kej.betrieb, optionen: { vorratswertAlle: 0 } }, plenter);
console.log('| Betrieb | Bäume (Datensätze) | Erzeugen ms | ms je Jahr | Vorratswert ms | Heap MB |');
console.log('|---|---|---|---|---|---|');
console.log(`| 5 ha | ${f(m5.baeume)} | ${f(m5.tErz)} | ${f(m5.msJahr)} | ${f(m5.tWert)} | ${f(m5.heapMB, 1)} |`);
console.log(`| 80 ha | ${f(m80.baeume)} | ${f(m80.tErz)} | ${f(m80.msJahr)} | ${f(m80.tWert)} | ${f(m80.heapMB, 1)} |`);
console.log(`| 1 000 ha (hochgerechnet aus 80 ha) | ${f(m80.baeume * 12.5)} | ${f(m80.tErz * 12.5)} | ${f(m80.msJahr * 12.5)} | – | ${f(m80.heapMB * 12.5)} |`);
if (arg.includes('--gross')) {
  const bestaende = [];
  for (let i = 0; i < 125; i++) bestaende.push({ ...kej.betrieb.bestaende[0], id: `abt-${i}` });
  const plan = (t) => ({ aufarbeitung: true, eingriffe: bestaende.filter((_, i) => i % 10 === (t - 1) % 10).map((b) => ({ bestand: b.id, regel: 'plenterhieb', optionen: { zieldurchmesser: 65 } })) });
  const m1000 = messeJahr({ ...kej.betrieb, bestaende, optionen: { vorratswertAlle: 0 } }, plan, 2);
  console.log(`| 1 000 ha (gemessen) | ${f(m1000.baeume)} | ${f(m1000.tErz)} | ${f(m1000.msJahr)} | ${f(m1000.tWert)} | ${f(m1000.heapMB, 1)} |`);
}

console.log('\n### Stellvertreter-Bewertung gegen Einzelbaumbewertung (Startzustand)\n');
for (const [id, nB] of [['wenige-hektar', 2], ['kleine-eigenjagd', 1]]) {
  const def = { ...SZENARIEN[id].betrieb, bestaende: SZENARIEN[id].betrieb.bestaende.slice(0, nB) };
  const b = erzeugeBetrieb(def, K.erzeugeZufall(1));
  const t0 = performance.now();
  const s = vorratswert(b.bestaende, wz(), b.stammdaten);
  const t1 = performance.now();
  let exakt = 0;
  for (const B of b.bestaende) {
    exakt += WI.vermoegen(wz(), { flaeche: B.bestand.flaeche, bestaende: [{ id: B.id, flaeche: B.bestand.flaeche, baeume: B.bestand.baeume }] }, { volumen: K.volumen }).holzvorrat;
  }
  const t2 = performance.now();
  const n = b.bestaende.reduce((t, B) => t + B.bestand.baeume.length, 0);
  console.log(`- ${id} (${n} Bäume): Stellvertreter ${f(s.holzvorrat)} € (${s.stellvertreter} Klassen, ${f(t1 - t0)} ms), Einzelbäume ${f(exakt)} € (${f(t2 - t1)} ms), Abweichung ${f(100 * (s.holzvorrat / exakt - 1), 2)} %`);
}

const datei = wert('--ergebnis');
if (datei) {
  fs.writeFileSync(datei, JSON.stringify(ergebnis, null, 1));
  console.log(`\nErgebnisprotokolle geschrieben: ${datei}`);
}
