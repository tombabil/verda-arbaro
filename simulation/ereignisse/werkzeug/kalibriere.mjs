// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Kalibrierung des Ereignismoduls an den Thüringer Beobachtungen. Schreibt kalibrierung.json.
//   node simulation/ereignisse/werkzeug/kalibriere.mjs            schreiben
//   node simulation/ereignisse/werkzeug/kalibriere.mjs --pruefen  nur prüfen, ob die Datei aktuell ist
// Deterministisch (feste Startwerte, kein Zufall).

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { wert, wahl, reihe, annahme } from '../kennzahlen.js';
import { witterungHistorisch } from '../klima.js';
import { regionAusGeschichte } from '../jahr.js';
import { duerreStress } from '../duerre.js';

const HIER = dirname(fileURLToPath(import.meta.url));
const ZIEL = join(HIER, '..', 'kalibrierung.json');

// ---------- Beobachtungen ----------
export function beobachtungKaefer() {
  return {
    befall: { // Mio. m³ befallenes Holz (Befallsjahr)
      2002: wert('buchdrucker-befall-2002-th') / 1e6,
      2003: wert('buchdrucker-befall-2003-th') / 1e6,
      2018: wert('buchdrucker-befall-2018-th') / 1e6,
      2019: wert('buchdrucker-befall-2019-th'),
      2026: wert('buchdrucker-befall-jan-okt-2026-th') / 1e6,
    },
    schadholz: Object.fromEntries([2020, 2021, 2022, 2023, 2024, 2025].map((j) => [j, wert(`schadholz-insekten-${j}-th`) / 1000])),
    ruhigBis: wert('buchdrucker-befall-2018-th') / 1e6,
  };
}

/** Insekten-Schadholz eines Jahres aus dem Modellbefall (Ernteverzug, Spielannahme kaefer-ernteverzug). */
export function schadholzAusBefall(befall, j) {
  const phi = annahme('kaefer-ernteverzug');
  return (1 - phi) * befall[j] + phi * befall[j - 1];
}

function lauf(q) {
  const [H0, r0, rS, rg, delta, lambda] = q;
  const { verlauf } = regionAusGeschichte(2026, { abJahr: 1995, p: { kaefer: { H0, r0, rS, rg, delta, lambda }, duerre: { theta: 0, mu: 0, q: 0 } } });
  const befall = {};
  for (const v of verlauf) befall[v.jahr] = v.kaefer.befallMioM3;
  return befall;
}

export function kaeferFehler(q, B = beobachtungKaefer()) {
  const [H0, r0, rS, rg, delta, lambda] = q;
  const Hmax = wert('em-fichtenvorrat-th-2022') * 1.2;
  if (!(H0 > 5 && H0 < Hmax) || r0 < 0 || rS < 0 || rg < 1 || rg > 30 || delta < 0 || lambda < 0 || lambda >= 1) return 1e9;
  const o = lauf(q);
  let f = 0;
  for (const [j, v] of Object.entries(B.befall)) f += (Math.log(Math.max(1e-9, o[j])) - Math.log(v)) ** 2;
  for (const [j, v] of Object.entries(B.schadholz)) f += (Math.log(Math.max(1e-9, schadholzAusBefall(o, +j))) - Math.log(v)) ** 2;
  for (let j = 2004; j <= 2017; j++) if (o[j] > B.ruhigBis) f += 4 * Math.log(o[j] / B.ruhigBis) ** 2;
  return f;
}

function nelderMead(f, x0, it = 1500) {
  const n = x0.length;
  let S = [x0];
  for (let i = 0; i < n; i++) { const x = [...x0]; x[i] = x[i] * 1.3 + 0.05; S.push(x); }
  let F = S.map(f);
  for (let k = 0; k < it; k++) {
    const idx = [...S.keys()].sort((a, b) => F[a] - F[b]);
    S = idx.map((i) => S[i]); F = idx.map((i) => F[i]);
    const c = Array(n).fill(0);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) c[j] += S[i][j] / n;
    const xr = c.map((v, j) => v + (v - S[n][j])); const fr = f(xr);
    if (fr < F[0]) {
      const xe = c.map((v, j) => v + 2 * (v - S[n][j])); const fe = f(xe);
      if (fe < fr) { S[n] = xe; F[n] = fe; } else { S[n] = xr; F[n] = fr; }
    } else if (fr < F[n - 1]) { S[n] = xr; F[n] = fr; } else {
      const xc = c.map((v, j) => v + 0.5 * (S[n][j] - v)); const fc = f(xc);
      if (fc < F[n]) { S[n] = xc; F[n] = fc; } else {
        for (let i = 1; i <= n; i++) { S[i] = S[i].map((v, j) => S[0][j] + 0.5 * (v - S[0][j])); F[i] = f(S[i]); }
      }
    }
  }
  return [S[0], F[0]];
}

export function kalibriereKaefer() {
  const B = beobachtungKaefer();
  const f = (q) => kaeferFehler(q, B);
  let best = null;
  for (const H0 of [30, 50]) for (const rg of [1.5, 3]) for (const lambda of [0.5, 0.85]) {
    let r = nelderMead(f, [H0, 0.1, 0.2, rg, 0, lambda]);
    r = nelderMead(f, r[0]);
    if (!best || r[1] < best[1]) best = r;
  }
  const [H0, r0, rS, rg, delta, lambda] = best[0];
  const o = lauf(best[0]);
  const vergleich = {};
  for (let j = 2000; j <= 2026; j++) {
    vergleich[j] = { befall: rund(o[j], 4) };
    if (B.befall[j] != null) vergleich[j].befall_beobachtet = B.befall[j];
    if (B.schadholz[j] != null) { vergleich[j].schadholz = rund(schadholzAusBefall(o, j), 4); vergleich[j].schadholz_beobachtet = B.schadholz[j]; }
  }
  return {
    H0: rund(H0, 4), r0: rund(r0, 5), rS: rund(rS, 5), rg: rund(rg, 4), delta: rund(delta, 4), lambda: rund(lambda, 4),
    fehler: rund(best[1], 4),
    vergleich,
  };
}

// ---------- Dürre ----------
export function beobachtungDuerre() {
  const r = reihe('em-trockenheit-je-ha-buche-slh-reihe-th');
  const ziel = Object.fromEntries([...r.entries()]);
  ziel[2019] = (wert('buche-altbuchen-duerre-2019-th') * 1e6) / wert('rn-flaeche-buche-slh-2022-th');
  return ziel; // m³/ha Buche/sLh
}

function duerreVerlauf(theta, mu, bis = 2026) {
  let D = 0;
  let hv = 0;
  const out = {};
  for (let j = 1995; j <= bis; j++) {
    D = duerreStress(D, hv, { theta, mu, q: 1 });
    out[j] = D;
    hv = witterungHistorisch(j).hti;
  }
  return out;
}

export function kalibriereDuerre() {
  const ziel = beobachtungDuerre();
  let best = null;
  for (let ti = 0; ti <= 50; ti++) for (let mi = 0; mi <= 9; mi++) {
    const theta = ti / 10;
    const mu = mi / 10;
    const D = duerreVerlauf(theta, mu);
    let sxy = 0;
    let sxx = 0;
    for (const [j, y] of Object.entries(ziel)) { sxy += D[j] * y; sxx += D[j] ** 2; }
    if (!(sxx > 0)) continue;
    const q = sxy / sxx;
    let f = 0;
    for (const [j, y] of Object.entries(ziel)) f += (q * D[j] - y) ** 2;
    if (!best || f < best.f - 1e-12) best = { theta, mu, q, f };
  }
  const D = duerreVerlauf(best.theta, best.mu);
  const vergleich = {};
  for (let j = 2015; j <= 2026; j++) {
    vergleich[j] = { m3_je_ha: rund(best.q * D[j], 3) };
    if (ziel[j] != null) vergleich[j].beobachtet = rund(ziel[j], 3);
  }
  return { theta: best.theta, mu: best.mu, q: rund(best.q, 4), fehler: rund(best.f, 4), vergleich };
}

// ---------- Waldbrand ----------
function mittelExp(beta, von, bis) {
  let s = 0;
  for (let j = von; j <= bis; j++) s += Math.exp(beta * witterungHistorisch(j).hti);
  return s / (bis - von + 1);
}

function bisektion(f, a, b) {
  for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (f(a) * f(m) <= 0) b = m; else a = m; }
  return (a + b) / 2;
}

export function kalibriereBrand() {
  const [n1, n2] = [wahl('rn-waldbrand-je-1000ha-2010-2025-th', 'unten'), wahl('rn-waldbrand-je-1000ha-2010-2025-th', 'oben')];
  const [a1, a2] = [wahl('rn-waldbrand-flaechenanteil-2010-2025-th', 'unten'), wahl('rn-waldbrand-flaechenanteil-2010-2025-th', 'oben')];
  // Fläche je Brand der Teilperioden (ha) = Flächenanteil (%) · 10 / Brände je 1.000 ha
  const A1 = (a1 * 10) / n1;
  const A2 = (a2 * 10) / n2;
  const betaN = bisektion((b) => mittelExp(b, 2018, 2025) / mittelExp(b, 2010, 2017) - n2 / n1, 0, 5);
  const cN = wert('rn-waldbrand-je-1000ha-2010-2025-th') / mittelExp(betaN, 2010, 2025);
  const betaA = bisektion((b) => mittelExp(b, 2018, 2025) / mittelExp(b, 2010, 2017) - A2 / A1, 0, 5);
  let s = 0;
  for (let j = 2010; j <= 2025; j++) { const h = witterungHistorisch(j).hti; s += cN * Math.exp(betaN * h) * Math.exp(betaA * h) / 10; }
  const cA = wert('rn-waldbrand-flaechenanteil-2010-2025-th') / (s / 16);
  return { cN: rund(cN, 6), betaN: rund(betaN, 5), cA: rund(cA, 5), betaA: rund(betaA, 5), ziel: { brand_verhaeltnis: rund(n2 / n1, 4), flaeche_je_brand_verhaeltnis: rund(A2 / A1, 4) } };
}

function rund(x, s) {
  return +x.toFixed(s);
}

export function kalibriere() {
  return {
    _hinweis: 'Erzeugt von werkzeug/kalibriere.mjs aus kennzahlen.json und annahmen.json; nicht von Hand ändern.',
    _lizenz: 'CC BY-SA 4.0',
    kaefer: kalibriereKaefer(),
    duerre: kalibriereDuerre(),
    brand: kalibriereBrand(),
  };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const k = kalibriere();
  const text = JSON.stringify(k, null, 1) + '\n';
  if (process.argv.includes('--pruefen')) {
    const alt = readFileSync(ZIEL, 'utf8');
    if (alt !== text) { console.error('kalibrierung.json ist nicht aktuell'); process.exit(1); }
    console.log('kalibrierung.json ist aktuell');
  } else {
    writeFileSync(ZIEL, text);
    console.log(`kalibrierung.json geschrieben (Käfer-Fehler ${k.kaefer.fehler}, Dürre θ=${k.duerre.theta} μ=${k.duerre.mu} q=${k.duerre.q})`);
  }
}
