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
// Zwei Reihen (Spielannahme kaefer-einschlag-vergleich): Stehendbefall im Befallsjahr und amtlich erfasster
// Insekten-Schadholzeinschlag der Fichtengruppe im Aufarbeitungsjahr.
export function beobachtungKaefer() {
  const lang = reihe('em-buchdrucker-stehendbefall-reihe-th'); // Mio. Fm, aus Grafik abgelesen
  const anteil = wert('em-buchdrucker-befall-anteil-jan-sep-th');
  const einschlag = {};
  for (const [j, v] of reihe(annahme('kaefer-einschlag-vergleich').einschlag)) einschlag[j] = v / 1000; // 1.000 m³ → Mio. m³
  return {
    befall: { // Mio. m³ befallenes Holz (Befallsjahr)
      2002: wert('buchdrucker-befall-2002-th') / 1e6,
      2004: lang.get(2004),
      2005: lang.get(2005),
      2018: wert('em-buchdrucker-befall-2018-gb-th') / 1e6,
      2019: wert('em-buchdrucker-befall-2019-gb-th') / 1e6,
      2020: wert('em-buchdrucker-befall-2020-th'),
      2021: wert('em-buchdrucker-befall-2021-th'),
      2022: wert('em-buchdrucker-befall-2022-th'),
      2023: wert('em-buchdrucker-befall-2023-th'),
      2024: wert('em-buchdrucker-befall-2024-th'),
    },
    // 2003 umstritten (Grafik 0,33 gegen 0,473 Mio.): jeder Wert dazwischen gilt als Treffer
    befallSpanne: { 2003: [wert('em-buchdrucker-befall-2003-grafik-th'), wert('buchdrucker-befall-2003-th') / 1e6] },
    // Teiljahre auf das Jahr hochgerechnet (Anteil Januar–September; für 2026 Januar–Oktober gleich behandelt)
    teiljahr: {
      2025: wert('em-buchdrucker-befall-2025-jan-sep-th') / anteil,
      2026: wert('buchdrucker-befall-jan-okt-2026-th') / 1e6 / anteil,
    },
    einschlag,
    ueberlebend: wert('em-wze-fichte-ueberlebend-2017-2025-th'),
  };
}

/**
 * Verzug und Verhältnis zwischen Befall und eingeschlagenem Insektenholz, geschätzt aus der Überlappung
 * der beobachteten Reihen: E_t = ε·((1 − φ)·B_t + φ·B_{t−1}), kleinste Quadrate der Logarithmen über φ = 0…1.
 */
export function einschlagVerzug(B = beobachtungKaefer()) {
  const [von, bis] = annahme('kaefer-einschlag-vergleich').ueberlappung;
  const bef = { ...B.befall, 2017: wert('em-buchdrucker-befall-2017-th') / 1e6 };
  let best = null;
  for (let i = 0; i <= 100; i++) {
    const phi = i / 100;
    const r = [];
    for (let j = von; j <= bis; j++) r.push(Math.log(B.einschlag[j]) - Math.log((1 - phi) * bef[j] + phi * bef[j - 1]));
    const le = r.reduce((x, y) => x + y, 0) / r.length;
    const f = r.reduce((x, y) => x + (y - le) ** 2, 0);
    if (!best || f < best.f - 1e-12) best = { verzug: phi, faktor: Math.exp(le), f };
  }
  return { verzug: best.verzug, faktor: rund(best.faktor, 4) };
}

/** Insekten-Schadholzeinschlag eines Jahres aus dem Modellbefall. */
export function schadholzAusBefall(befall, j, ez = null) {
  if (!ez) return (1 - annahme('kaefer-ernteverzug')) * befall[j] + annahme('kaefer-ernteverzug') * befall[j - 1];
  return ez.faktor * ((1 - ez.verzug) * befall[j] + ez.verzug * befall[j - 1]);
}

export const KAEFER_FREI = ['H0', 'rS', 'rg', 'lambda', 'm', 'omega', 'rD'];

function lauf(P) {
  const { verlauf } = regionAusGeschichte(2026, { abJahr: 1995, p: { kaefer: { r0: 0, delta: 0, ...P }, duerre: { theta: 0, mu: 0, q: 0 } } });
  const befall = {};
  const stufen = {};
  const H = {};
  for (const v of verlauf) { befall[v.jahr] = v.kaefer.befallMioM3; stufen[v.jahr] = v.kaefer.stufen; H[v.jahr] = v.kaefer.H; }
  return { befall, stufen, H };
}

/** Fehlermaß (Summe quadrierter Log-Abweichungen); jahre = nur diese Jahre verwenden (Vorhersageprüfung). */
export function kaeferFehler(P, B = beobachtungKaefer(), ez = einschlagVerzug(B), jahre = null) {
  const Hmax = wert('em-fichtenvorrat-th-2022') * 1.2;
  if (!(P.H0 > 5 && P.H0 < Hmax) || P.rS < 0 || P.rg < 1 || P.rg > 30 || P.lambda < 0 || P.lambda >= 1
    || P.m < 0 || P.m > 1 || P.omega < 0 || P.omega > 1 || P.rD < 0) return 1e9;
  const l = lauf(P);
  const o = l.befall;
  const mit = (j) => !jahre || jahre.includes(+j);
  const lg = (x) => Math.log(Math.max(1e-9, x));
  let f = 0;
  for (const [j, v] of Object.entries(B.befall)) if (mit(j)) f += (lg(o[j]) - lg(v)) ** 2;
  for (const [j, [u, w]] of Object.entries(B.befallSpanne)) if (mit(j)) f += Math.max(0, lg(u) - lg(o[j]), lg(o[j]) - lg(w)) ** 2;
  for (const [j, v] of Object.entries(B.teiljahr)) if (mit(j)) f += (lg(o[j]) - lg(v)) ** 2;
  // ruhige Jahre vor 2018 halb gewichtet: dort ist das Insektenholz klein und enthält Fremdanteile
  for (const [j, v] of Object.entries(B.einschlag)) if (mit(j)) f += (+j < 2018 ? 0.5 : 1) * (lg(schadholzAusBefall(o, +j, ez)) - lg(v)) ** 2;
  // WZE: 35 % der Fichten von 2017 lebten 2025 noch (alle Ursachen) – der befallsfähige Vorrat darf durch
  // Käfer und Sturm allein nicht unter diesen Anteil fallen (untere Schranke)
  if (B.ueberlebend != null && mit(2025)) f += (B.ueberlebendGewicht ?? 1) * Math.max(0, lg(B.ueberlebend) - lg(l.H[2025] / l.H[2017])) ** 2;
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

export function kalibriereKaefer({ jahre = null } = {}) {
  const B = beobachtungKaefer();
  const ez = einschlagVerzug(B);
  const zuP = (q) => Object.fromEntries(KAEFER_FREI.map((n, i) => [n, q[i]]));
  const f = (q) => kaeferFehler(zuP(q), B, ez, jahre);
  let best = null;
  for (const H0 of [30, 60]) for (const rg of [1.5, 3]) for (const lambda of [0.5, 0.85]) {
    let r = nelderMead(f, [H0, 0.2, rg, lambda, 0.5, 0.5, 5]);
    r = nelderMead(f, r[0]);
    if (!best || r[1] < best[1]) best = r;
  }
  const P = zuP(best[0]);
  const { befall: o, stufen } = lauf(P);
  const vergleich = {};
  for (let j = 2000; j <= 2026; j++) {
    const v = { befall: rund(o[j], 4) };
    if (B.befall[j] != null) v.befall_beobachtet = rund(B.befall[j], 4);
    if (B.befallSpanne[j] != null) v.befall_beobachtet_spanne = B.befallSpanne[j].map((x) => rund(x, 4));
    if (B.teiljahr[j] != null) v.befall_hochgerechnet = rund(B.teiljahr[j], 4);
    if (B.einschlag[j] != null) { v.einschlag = rund(schadholzAusBefall(o, j, ez), 4); v.einschlag_beobachtet = rund(B.einschlag[j], 4); }
    v.stufen = Object.fromEntries(Object.entries(stufen[j]).map(([k, s]) => [k, rund(s.befallMioM3, 4)]));
    vergleich[j] = v;
  }
  return {
    H0: rund(P.H0, 4), r0: 0, rS: rund(P.rS, 5), rg: rund(P.rg, 4), delta: 0, lambda: rund(P.lambda, 4),
    m: rund(P.m, 4), omega: rund(P.omega, 4), rD: rund(P.rD, 4),
    einschlag: ez,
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
  // mittlere Schadwirkung der Hainich-Periode für den Zuschlag unterdrückter Bäume (duerre-unterdrueckte)
  const [pv, pb] = annahme('duerre-unterdrueckte').periode;
  let sD = 0;
  for (let j = pv; j <= pb; j++) sD += D[j];
  return { theta: best.theta, mu: best.mu, q: rund(best.q, 4), mittelD: rund(sD / (pb - pv + 1), 5), fehler: rund(best.f, 4), vergleich };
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
