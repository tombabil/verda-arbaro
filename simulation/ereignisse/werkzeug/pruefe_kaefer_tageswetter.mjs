// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Güte des Käfermodells außerhalb der Eichjahre: Generationen aus dem Tageswetter gegen den Weg über die
// Sommertemperatur. Jeder Lauf eicht ohne die zurückgehaltenen Jahre und misst dort den Fehler (dasselbe Fehlermaß wie
// kalibriere.mjs). Beide Wege mit gleicher Klumpung κ, gleicher Obergrenze der Vermehrung und gleichen Startwerten; das
// WZE-Band gilt immer. Schreibt nichts, braucht keine Rohdaten, dauert je nach Rechner 10 bis 30 Minuten:
//   node simulation/ereignisse/werkzeug/pruefe_kaefer_tageswetter.mjs [--schnell]     (--schnell: nur Blöcke, vorwärts)

import { Worker, isMainThread, parentPort } from 'node:worker_threads';
import { availableParallelism } from 'node:os';
import { fileURLToPath } from 'node:url';
import '../zusatz/tageswetter-dwd/index.js';
import { kalibriereKaefer, kaeferFehler, beobachtungKaefer, einschlagVerzug, eichvorgabeTageswetter, startwerteTageswetter, KAEFER_FREI } from './kalibriere.mjs';
import { witterungHistorisch } from '../klima.js';
import { witterungHistorischTageswetter } from '../kaeferTageswetter.js';

const folge = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const ALLE = folge(2002, 2026);
const WEGE = { sommertemperatur: witterungHistorisch, tageswetter: witterungHistorischTageswetter };

function rechne({ weg, name, aus }) {
  const witterung = WEGE[weg];
  const { fest, rgMax } = eichvorgabeTageswetter();
  const r = kalibriereKaefer({ witterung, fest, rgMax, band: true, starts: startwerteTageswetter(), jahre: aus.length ? ALLE.filter((j) => !aus.includes(j)) : null });
  const P = Object.fromEntries(KAEFER_FREI.map((n) => [n, r[n]]));
  const B = beobachtungKaefer();
  const ez = einschlagVerzug(B);
  return { weg, name, eichfehler: r.fehler, aussen: aus.reduce((s, j) => s + kaeferFehler(P, B, ez, [j], witterung), 0) };
}

if (!isMainThread) {
  parentPort.on('message', (a) => parentPort.postMessage(rechne(a)));
} else if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const faelle = [['alle', []]];
  if (!process.argv.includes('--schnell')) for (const j of ALLE) faelle.push([`ohne ${j}`, [j]]);
  for (const [a, b] of [[2002, 2005], [2006, 2009], [2010, 2013], [2014, 2017], [2018, 2019], [2020, 2021], [2022, 2023], [2024, 2026]]) faelle.push([`ohne ${a}–${b}`, folge(a, b)]);
  for (const v of [2019, 2021, 2022]) faelle.push([`nur bis ${v}`, folge(v + 1, 2026)]);
  const offen = faelle.flatMap(([name, aus]) => Object.keys(WEGE).map((weg) => ({ weg, name, aus })));
  const fertig = [];
  await Promise.all(Array.from({ length: Math.min(8, availableParallelism()) }, () => new Promise((gut, schlecht) => {
    const w = new Worker(new URL(import.meta.url));
    const weiter = () => { if (offen.length) w.postMessage(offen.shift()); else { w.terminate(); gut(); } };
    w.on('message', (m) => { fertig.push(m); weiter(); });
    w.on('error', schlecht);
    weiter();
  })));
  const zahl = (x) => x.toFixed(2);
  console.log('| Fall | Fehler außerhalb: Sommertemperatur | Tageswetter |\n|---|---|---|');
  const summe = {};
  for (const [name, aus] of faelle) {
    const [t, l] = ['sommertemperatur', 'tageswetter'].map((weg) => fertig.find((f) => f.weg === weg && f.name === name));
    if (!aus.length) { console.log(`| Eichfehler, alle Jahre | ${zahl(t.eichfehler)} | ${zahl(l.eichfehler)} |`); continue; }
    console.log(`| ${name} | ${zahl(t.aussen)} | ${zahl(l.aussen)} |`);
    const art = name.startsWith('nur') ? null : aus.length === 1 ? 'Einzeljahre' : 'Blöcke';
    if (art) { summe[art] ??= [0, 0]; summe[art][0] += t.aussen; summe[art][1] += l.aussen; }
  }
  for (const [art, [t, l]] of Object.entries(summe)) console.log(`| **Summe ${art}** | ${zahl(t)} | ${zahl(l)} |`);
}
