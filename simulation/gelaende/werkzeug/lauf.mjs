// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Lauf des Geländemoduls auf einem echten Höhenraster: Verteilungen, Rechenzeit, auf Wunsch Bilder (PNG).
//
// Aufruf:
//   node simulation/gelaende/werkzeug/lauf.mjs RASTER.f32 [--zelle 5] [--fenster i0,j0,breite,hoehe] [--bilder ORDNER]
//        [--bestaende ORDNER_ODER_-] [--horizont]
// RASTER.f32: Float32 little endian, Zeilen von Nord nach Süd; daneben RASTER.f32.json mit { breite, hoehe, zelle_m }.
// Das Höhenraster gehört nicht ins Repository; die Lizenz der Höhendaten gilt für die Bilder.

import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import * as G from '../index.js';

const args = process.argv.slice(2);
if (!args.length) {
  console.error('Aufruf: node lauf.mjs RASTER.f32 [--zelle 5] [--fenster i0,j0,breite,hoehe] [--bilder ORDNER] [--horizont]');
  process.exit(1);
}
const opt = { datei: args[0] };
for (let k = 1; k < args.length; k++) {
  if (args[k] === '--zelle') opt.zelle = Number(args[++k]);
  else if (args[k] === '--fenster') opt.fenster = args[++k].split(',').map(Number);
  else if (args[k] === '--bilder') opt.bilder = args[++k];
  else if (args[k] === '--horizont') opt.horizont = true;
  else if (args[k] === '--teil') opt.teil = args[++k].split(',').map(Number);
  else if (args[k] === '--grenzdistanz') opt.grenzdistanz = Number(args[++k]);
}

const meta = JSON.parse(fs.readFileSync(opt.datei + '.json', 'utf8'));
const buf = fs.readFileSync(opt.datei);
const werte = new Float32Array(buf.buffer, buf.byteOffset, meta.breite * meta.hoehe).slice();
let raster = { breite: meta.breite, hoehe: meta.hoehe, zelle_m: meta.zelle_m, werte };
if (opt.fenster) raster = G.ausschnitt(raster, ...opt.fenster);

const t0 = performance.now();
const g = G.berechneGelaende(raster, { zelle_m: opt.zelle ?? undefined, strahlung: { horizont: !!opt.horizont }, ...(opt.grenzdistanz ? { grenzdistanz_m: opt.grenzdistanz } : {}) });
const t1 = performance.now();
const f = G.standortfaktoren(g);
const t2 = performance.now();

const r = g.raster;
// --teil i0,j0,breite,hoehe (in Zellen des Ausgangsrasters): Verteilungen nur über diesen Teil (gerechnet wird auf dem ganzen Raster)
let imTeil = () => true;
if (opt.teil) {
  const k = r.zelle_m / raster.zelle_m;
  const [a, b, c, d] = opt.teil.map((v) => Math.round(v / k));
  imTeil = (p) => { const i = p % r.breite, j = (p - i) / r.breite; return i >= a && i < a + c && j >= b && j < b + d; };
  console.log(`Verteilungen nur im Teil ${opt.teil.join(',')} (Zellen ${a}–${a + c - 1} × ${b}–${b + d - 1} des Rechenrasters)`);
}
const teil = (a) => { const o = []; for (let p = 0; p < a.length; p++) if (imTeil(p)) o.push(a[p]); return a instanceof Uint8Array ? Uint8Array.from(o) : Float32Array.from(o); };
const pct = (x) => (100 * x).toFixed(1).replace('.', ',');
const zahl = (x, n = 2) => (x === x ? x.toFixed(n).replace('.', ',') : '–');
function verteilung(name, a) {
  a = teil(a);
  const q = [0.05, 0.25, 0.5, 0.75, 0.95].map((p) => G.quantil(a, p));
  const s = G.statistik(a);
  console.log(`${name.padEnd(28)} Mittel ${zahl(s.mittel)}  SD ${zahl(s.sd)}  Q05 ${zahl(q[0])}  Q25 ${zahl(q[1])}  Median ${zahl(q[2])}  Q75 ${zahl(q[3])}  Q95 ${zahl(q[4])}`);
}
function klassen(name, a, namen) {
  a = teil(a);
  const z = new Array(namen.length).fill(0);
  let n = 0;
  for (const v of a) if (v !== 255) { z[v]++; n++; }
  console.log(`${name.padEnd(28)} ` + namen.map((k, i) => `${k} ${pct(z[i] / n)} %`).join(' · '));
}

console.log(`Raster ${raster.breite} × ${raster.hoehe} zu ${raster.zelle_m} m → ${r.breite} × ${r.hoehe} zu ${r.zelle_m} m (${(r.breite * r.hoehe).toLocaleString('de-DE')} Zellen)`);
console.log(`Rechenzeit Geländegrößen ${(t1 - t0).toFixed(0)} ms, Faktoren ${(t2 - t1).toFixed(0)} ms; je Schritt:`, Object.fromEntries(Object.entries(g.zeitenMs).map(([k, v]) => [k, Math.round(v)])));
verteilung('Höhe (m)', r.werte);
verteilung('Neigung (Grad)', g.neigung);
klassen('Expositionsklasse', g.expositionsklasse, G.EXPOSITIONSKLASSEN);
klassen('Hangklasse (kombiniert)', g.hangklasse, G.HANGKLASSEN);
klassen(`Hangklasse (r = ${g.lage.radien[0]} m)`, g.lage.klasseKlein, G.HANGKLASSEN);
klassen(`Hangklasse (r = ${g.lage.radien[1]} m)`, g.lage.klasseGross, G.HANGKLASSEN);
verteilung('TPI klein (m)', g.lage.klein);
verteilung('TPI groß (m)', g.lage.gross);
verteilung('Luv-Topex (Grad, Summe)', g.topexLuv.werte);
let kurz = 0; for (const v of teil(g.topexLuv.reichweite)) if (v < g.topexLuv.grenzdistanz_m) kurz++;
console.log(`${'Topex: Strahl gekürzt'.padEnd(28)} ${pct(kurz / teil(g.topexLuv.reichweite).length)} % der Zellen (Rand in Luv)`);
verteilung('Wärmebelastung (rel.)', g.waerme);
verteilung('Senkentiefe (m)', g.senkentiefe);
klassen('Kaltluftlage', g.kaltluft, G.KALTLUFTSTUFEN);
if (g.feuchte) verteilung('TWI', g.feuchte.twi);
for (const art of ['buche', 'fichte', 'eiche', 'alh']) verteilung(`Bonitätsfaktor ${art}`, f.bonitaet[art]);
verteilung('Sturmfaktor', f.sturm);
verteilung('Käferfaktor', f.kaefer);
verteilung('Dürrefaktor', f.duerre);
klassen('Erntetechnik', f.ernte, G.ERNTEKLASSEN);
console.log('Topex-Bezug (Median):', zahl(f.topexBezug));
const g1 = G.standortfaktoren(g, { gruendigkeitGetrennt: true });
for (const art of ['buche', 'alh']) verteilung(`Bonität ${art} (Boden getrennt)`, g1.bonitaet[art]);
// Anteil gedeckelter Zellen
for (const art of ['buche', 'alh']) {
  let u = 0, o = 0, n = 0;
  for (const v of teil(f.bonitaet[art])) { if (v !== v) continue; n++; if (v <= 0.8 + 1e-6) u++; if (v >= 1.15 - 1e-6) o++; }
  console.log(`Deckel ${art}: unten ${pct(u / n)} %, oben ${pct(o / n)} %`);
}

// Plausibilität: Tiefenlinien (Einzugsfläche ab 6 ha, nur zur Prüfung) sollten Tal oder Unterhang sein
if (g.feuchte) {
  const z = new Array(6).fill(0); let n = 0;
  for (let p = 0; p < g.hangklasse.length; p++) {
    if (imTeil(p) && g.feuchte.einzugsflaeche[p] >= 60000 && g.hangklasse[p] !== 255) { z[g.hangklasse[p]]++; n++; }
  }
  console.log(`Tiefenlinien ab 6 ha (${n} Zellen): ` + G.HANGKLASSEN.map((k, i) => `${k} ${pct(z[i] / n)} %`).join(' · '));
  let kl = 0; for (let p = 0; p < g.kaltluft.length; p++) if (imTeil(p) && g.feuchte.einzugsflaeche[p] >= 60000 && g.kaltluft[p] >= 1) kl++;
  console.log(`Tiefenlinien mit Kaltluftlage: ${pct(kl / n)} %`);
}
const fh = G.standortfaktoren(g, { hochflaeche: true });
for (const art of ['buche', 'alh']) verteilung(`Bonität ${art} (Hochfläche an)`, fh.bonitaet[art]);

// --- Bilder ---------------------------------------------------------------------------------------------------
if (opt.bilder) {
  fs.mkdirSync(opt.bilder, { recursive: true });
  const crcTab = new Int32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c; });
  const crc = (b) => { let c = -1; for (const x of b) c = crcTab[(c ^ x) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
  const chunk = (typ, daten) => {
    const l = Buffer.alloc(4); l.writeUInt32BE(daten.length);
    const td = Buffer.concat([Buffer.from(typ), daten]);
    const c = Buffer.alloc(4); c.writeUInt32BE(crc(td));
    return Buffer.concat([l, td, c]);
  };
  function png(name, B, H, farbe) {
    const roh = Buffer.alloc((B * 3 + 1) * H);
    for (let j = 0; j < H; j++) for (let i = 0; i < B; i++) {
      const [rr, gg, bb] = farbe(j * B + i);
      const o = j * (B * 3 + 1) + 1 + i * 3;
      roh[o] = rr; roh[o + 1] = gg; roh[o + 2] = bb;
    }
    const kopf = Buffer.alloc(13); kopf.writeUInt32BE(B, 0); kopf.writeUInt32BE(H, 4); kopf[8] = 8; kopf[9] = 2;
    fs.writeFileSync(path.join(opt.bilder, name + '.png'), Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', kopf), chunk('IDAT', zlib.deflateSync(roh)), chunk('IEND', Buffer.alloc(0))]));
  }
  const B = r.breite, H = r.hoehe;
  // Schummerung als Grundlage
  const schum = new Float32Array(B * H);
  for (let p = 0; p < B * H; p++) {
    const s = g.neigung[p] * Math.PI / 180, e = (g.exposition[p] === g.exposition[p] ? g.exposition[p] : 0) * Math.PI / 180;
    const az = 315 * Math.PI / 180, alt = 45 * Math.PI / 180;
    schum[p] = Math.max(0, Math.cos(alt) * Math.sin(s) * Math.cos(az - e) + Math.sin(alt) * Math.cos(s));
  }
  const mische = (c, p, w = 0.55) => c.map((x) => Math.round(x * (1 - w + w * schum[p])));
  const rampe = (v, a, b, c0, c1) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return c0.map((x, k) => x + (c1[k] - x) * t); };
  const div = (v, a, m, b) => v < m ? rampe(v, a, m, [40, 90, 200], [245, 245, 245]) : rampe(v, m, b, [245, 245, 245], [200, 50, 40]);
  const KL = { hang: [[40, 70, 160], [110, 160, 220], [200, 200, 170], [235, 225, 150], [235, 160, 80], [190, 50, 40]] };
  const h01 = G.quantil(r.werte, 0.01), h99 = G.quantil(r.werte, 0.99);
  png('hoehe', B, H, (p) => mische(rampe(r.werte[p], h01, h99, [60, 120, 60], [230, 220, 190]), p));
  png('hangklasse', B, H, (p) => mische(KL.hang[g.hangklasse[p]] ?? [0, 0, 0], p));
  png('hangklasse_r50', B, H, (p) => mische(KL.hang[g.lage.klasseKlein[p]] ?? [0, 0, 0], p));
  png('hangklasse_r250', B, H, (p) => mische(KL.hang[g.lage.klasseGross[p]] ?? [0, 0, 0], p));
  png('exposition', B, H, (p) => mische([[200, 200, 200], [80, 120, 200], [230, 150, 60]][g.expositionsklasse[p]] ?? [0, 0, 0], p));
  png('waerme', B, H, (p) => mische(div(g.waerme[p], 0.7, 1, 1.15), p, 0.3));
  png('topex_luv', B, H, (p) => mische(div(-g.topexLuv.werte[p], -20, -f.topexBezug, 10), p, 0.3));
  png('sturm', B, H, (p) => mische(div(Math.log2(f.sturm[p]), -1, 0, 1), p, 0.3));
  png('kaltluft', B, H, (p) => mische([[235, 235, 235], [140, 190, 240], [40, 90, 210]][g.kaltluft[p]], p));
  if (g.feuchte) png('feuchte_rang', B, H, (p) => mische(rampe(g.feuchte.rang[p], 0, 1, [230, 210, 160], [30, 80, 200]), p, 0.3));
  png('bonitaet_buche', B, H, (p) => mische(div(f.bonitaet.buche[p], 0.8, 1, 1.15), p, 0.3));
  png('bonitaet_alh', B, H, (p) => mische(div(f.bonitaet.alh[p], 0.8, 1, 1.15), p, 0.3));
  png('kaefer', B, H, (p) => mische(rampe(f.kaefer[p], 1, 1.5, [245, 245, 245], [190, 60, 30]), p, 0.3));
  png('ernte', B, H, (p) => mische([[230, 240, 220], [250, 230, 150], [245, 190, 110], [230, 130, 70], [190, 60, 60], [120, 30, 60]][f.ernte[p]] ?? [0, 0, 0], p));
  console.log('Bilder geschrieben:', fs.readdirSync(opt.bilder).filter((d) => d.endsWith('.png')).length);
}
