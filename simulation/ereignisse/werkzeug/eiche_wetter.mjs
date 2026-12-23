// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Eichung und Prüfung der wettergetriebenen Zusätze an DWD-Daten (CC BY 4.0; nicht im Repository):
//   node simulation/ereignisse/werkzeug/eiche_wetter.mjs <Ordner KL> <Ordner WBI, entpackt> [--schreiben]
// 1. Gefahrenstufen des Feuerwetterindex an den Waldbrandgefahrenindex des DWD (Nachberechnung v2-3--0, Wald):
//    Schwellen so, dass über alle Stationen in den geraden Jahren 1992–2024 gleich viele Tage je Stufe erreicht
//    werden; Prüfung an den ungeraden Jahren 1991–2025.
// 2. Schneedecke an den gemessenen Schneehöhen: Suche 1991–2005 (Erfurt-Weimar, Neuhaus, Schmücke), Prüfung 2006–2020.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { liesStation, tagImJahr } from './dwd_lesen.mjs';
import { brandwetter, gefahrenstufe } from '../brandwetter.js';
import { schneedecke } from '../schnee.js';
import { annahme } from '../kennzahlen.js';

const ZIEL = fileURLToPath(new URL('../kalibrierung-wetter.json', import.meta.url));
const WBI = { '00198': 'Artern', '01270': 'Erfurt-Weimar', '03231': 'Meiningen', '04501': 'Schmücke' };
const SCHNEE = { '00198': 'Artern', '01270': 'Erfurt-Weimar', '03231': 'Meiningen', '03034': 'Bad Lobenstein', '03513': 'Neuhaus', '04501': 'Schmücke' };
const rund = (x, s) => +x.toFixed(s);
const mittel = (a) => a.reduce((x, y) => x + y, 0) / a.length;

function rangkorrelation(x, y) {
  const rang = (a) => { const o = [...a.keys()].sort((i, j) => a[i] - a[j]); const r = Array(a.length); for (let i = 0; i < o.length;) { let j = i; while (j < o.length && a[o[j]] === a[o[i]]) j++; for (let k = i; k < j; k++) r[o[k]] = (i + j - 1) / 2; i = j; } return r; };
  const [a, b] = [rang(x), rang(y)]; const [ma, mb] = [mittel(a), mittel(b)];
  let s = 0; let sa = 0; let sb = 0;
  for (let i = 0; i < a.length; i++) { s += (a[i] - ma) * (b[i] - mb); sa += (a[i] - ma) ** 2; sb += (b[i] - mb) ** 2; }
  return s / Math.sqrt(sa * sb);
}

/** Tagespaare FWI/WBI einer Station (Saison). */
function paare(klOrdner, wbiOrdner, kennung) {
  const datei = fs.readdirSync(wbiOrdner).find((f) => f.includes(`historical_${+kennung}_`) && f.endsWith('.csv'));
  const wbi = new Map(fs.readFileSync(path.join(wbiOrdner, datei), 'utf8').split('\n').slice(1).map((z) => z.trim().split(';')).filter((z) => z.length >= 3).map((z) => { const d = z[1].replace(/-/g, '').slice(0, 8); return [`${+d.slice(0, 4)}-${tagImJahr(+d.slice(0, 4), +d.slice(4, 6), +d.slice(6, 8))}`, +z[2]]; }));
  const alle = liesStation(klOrdner, kennung);
  const [von, bis] = annahme('brandwetter-saison');
  const aus = [];
  for (let j = 1991; j <= 2025; j++) {
    const t = alle.filter((d) => d.jahr === j).map((d) => ({ ...d, wind: d.wind ?? 3, niederschlag: d.niederschlag ?? 0 }));
    if (t.length < 365 || t.some((d) => d.tmittel == null || d.tmax == null || d.feuchte == null)) continue;
    for (const b of brandwetter(t)) { const w = wbi.get(`${j}-${b.tag}`); if (b.tag >= von && b.tag <= bis && w >= 1) aus.push({ jahr: j, tag: b.tag, fwi: b.fwi, wbi: w }); }
  }
  return aus;
}

function eicheBrand(kl, wbi) {
  const p = Object.fromEntries(Object.keys(WBI).map((k) => [k, paare(kl, wbi, k)]));
  const eich = Object.values(p).flat().filter((x) => x.jahr % 2 === 0);
  const s = eich.map((x) => x.fwi).sort((a, b) => b - a);
  const schwellen = [2, 3, 4, 5].map((g) => rund(s[eich.filter((x) => x.wbi >= g).length], 1));
  console.log(`Schwellen FWI für Stufe 2–5: ${schwellen.join(' / ')} (geeicht an den geraden Jahren 1992–2024)`);
  console.log('| Station, ungerade Jahre 1991–2025 | Rangkorrelation FWI–WBI | Tage ≥ 4 je Jahr WBI / FWI | Treffer Stufe ≥ 4 | Stufe gleich | Stufe höchstens ±1 |\n|---|---|---|---|---|---|');
  const pruefung = {};
  for (const [k, n] of Object.entries(WBI)) {
    const x = p[k].filter((d) => d.jahr % 2 === 1);
    const jahre = new Set(x.map((d) => d.jahr)).size;
    const st = x.map((d) => gefahrenstufe(d.fwi, schwellen));
    const hoch = x.filter((d) => d.wbi >= 4).length;
    const e = {
      rang: rund(rangkorrelation(x.map((d) => d.fwi), x.map((d) => d.wbi)), 2), wbi4: rund(hoch / jahre, 1), fwi4: rund(st.filter((v) => v >= 4).length / jahre, 1),
      treffer: hoch ? rund(x.filter((d, i) => d.wbi >= 4 && st[i] >= 4).length / hoch, 2) : null,
      gleich: rund(x.filter((d, i) => d.wbi === st[i]).length / x.length, 2), nah: rund(x.filter((d, i) => Math.abs(d.wbi - st[i]) <= 1).length / x.length, 2),
    };
    pruefung[n] = e;
    console.log(`| ${n} | ${e.rang} | ${e.wbi4} / ${e.fwi4} | ${e.treffer} | ${e.gleich} | ${e.nah} |`);
  }
  return { schwellen, eichung: 'gerade Jahre 1992–2024', pruefung_ungerade_jahre: pruefung };
}

function guete(t, cm, von, bis) {
  const jahre = new Set();
  let so = 0; let sm = 0; let ok = 0; let n = 0; let q = 0; let mo = 0;
  t.forEach((d, i) => {
    if (d.jahr < von || d.jahr > bis || d.schnee == null) return;
    jahre.add(d.jahr);
    const m = Math.round(cm[i]);
    so += d.schnee >= 1; sm += m >= 1;
    if (d.monat <= 3 || d.monat >= 11) { n++; ok += (d.schnee >= 1) === (m >= 1); q += (d.schnee - m) ** 2; mo += d.schnee; }
  });
  return { tageMess: so / jahre.size, tageModell: sm / jahre.size, richtig: ok / n, fehler: Math.sqrt(q / n), mittel: mo / n };
}

function eicheSchnee(kl) {
  const t = Object.fromEntries(Object.keys(SCHNEE).map((k) => [k, liesStation(kl, k).filter((d) => d.jahr >= 1990 && d.jahr <= 2020).map((d) => ({ ...d, tmittel: d.tmittel ?? 0, niederschlag: d.niederschlag ?? 0 }))]));
  const basis = annahme('schneedecke-verfahren');
  let best = null;
  for (const grenze_c of [0.5, 1, 1.5]) for (const schmelze_mm_je_k of [2, 3, 4, 5]) for (const dichte_max of [300, 350, 400]) for (const setzung of [0.02, 0.05, 0.1]) {
    const P = { ...basis, grenze_c, schmelze_mm_je_k, dichte_max, setzung };
    let e = 0;
    for (const k of ['01270', '03513', '04501']) { const g = guete(t[k], schneedecke(t[k], null, { parameter: P }), 1991, 2005); e += Math.abs(g.tageMess - g.tageModell) / g.tageMess + g.fehler / Math.max(3, g.mittel); }
    if (!best || e < best.e - 1e-12) best = { e, grenze_c, schmelze_mm_je_k, dichte_max, setzung };
  }
  console.log(`Schnee, beste Werte 1991–2005: ${JSON.stringify(best)}; verwendet: ${JSON.stringify(basis)}`);
  console.log('| Station, 2006–2020 | Schneedeckentage gemessen / gerechnet | Tage richtig (Nov–März) | mittlerer Fehler cm |\n|---|---|---|---|');
  for (const [k, n] of Object.entries(SCHNEE)) { const g = guete(t[k], schneedecke(t[k]), 2006, 2020); console.log(`| ${n} | ${g.tageMess.toFixed(0)} / ${g.tageModell.toFixed(0)} | ${(100 * g.richtig).toFixed(0)} % | ${g.fehler.toFixed(1)} |`); }
}

const [kl, wbi] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
if (!kl || !wbi) { console.error('Ordner mit KL-Tageswerten und WBI-Dateien angeben'); process.exit(2); }
const brand = eicheBrand(kl, wbi);
eicheSchnee(kl);
if (process.argv.includes('--schreiben')) {
  fs.writeFileSync(ZIEL, `${JSON.stringify({
    _hinweis: 'Erzeugt von werkzeug/eiche_wetter.mjs; nicht von Hand ändern.',
    _quelle: 'Datenbasis: Deutscher Wetterdienst (Tageswerte KL v24.3; Waldbrandgefahrenindex, Nachberechnung v2-3--0), CC BY 4.0, eigene Auswertung', _lizenz: 'CC BY 4.0',
    brandwetter: brand,
  }, null, 1)}\n`);
  console.log('kalibrierung-wetter.json geschrieben');
}
