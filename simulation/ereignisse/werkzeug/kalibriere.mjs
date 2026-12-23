// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Kalibrierung des Ereignismoduls an den Thüringer Beobachtungen. Schreibt kalibrierung.json.
//   node simulation/ereignisse/werkzeug/kalibriere.mjs            schreiben
//   node simulation/ereignisse/werkzeug/kalibriere.mjs --pruefen  nur prüfen, ob die Datei aktuell ist
// Mit --tageswetter zusätzlich: eigener Käfersatz für Witterungsjahre mit Generationen aus Tageswerten
// (kalibrierung-tageswetter.json); Beobachtungen, Gewichte und Verfahren sind dieselben.
// Mit --brandwetter: Niveau der Brandzahl aus dem Brandwetter (kalibrierung-brandwetter.json), aus dem
// Tageswetter-Generator mit festen Startwerten; braucht keine Rohdaten.
// Deterministisch (feste Startwerte, kein Zufall).

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { wert, wahl, reihe, annahme, kalibriert } from '../kennzahlen.js';
import { witterungHistorisch } from '../klima.js';
import { regionAusGeschichte } from '../jahr.js';
import { duerreStress } from '../duerre.js';
import { fichtenvorratEfm } from '../kaefer.js';
import { brandRaten } from '../brand.js';
import { htiGefahr } from '../klima.js';

const HIER = dirname(fileURLToPath(import.meta.url));
const ZIEL = join(HIER, '..', 'kalibrierung.json');
const ZIEL_BRANDWETTER = join(HIER, '..', 'kalibrierung-brandwetter.json');
const ZIEL_TAGESWETTER = join(HIER, '..', 'kalibrierung-tageswetter.json');

// ---------- Beobachtungen ----------
// Zwei Reihen (Spielannahme kaefer-einschlag-vergleich): Stehendbefall im Befallsjahr und amtlich erfasster
// Insekten-Schadholzeinschlag der Fichtengruppe im Aufarbeitungsjahr. Beide in Efm o. R. (kaefer-befall-einheit).
export function beobachtungKaefer() {
  const lang = reihe('em-buchdrucker-stehendbefall-reihe-th'); // Mio. Fm, aus Grafik abgelesen
  const anteil = wert('em-buchdrucker-befall-anteil-jan-sep-th');
  const einschlag = {};
  for (const [j, v] of reihe(annahme('kaefer-einschlag-vergleich').einschlag)) einschlag[j] = v / 1000; // 1.000 m³ → Mio. m³
  // Stand 3: ruhige Jahre und Kyrill-Folge aus der Langzeitgrafik (2006–2017), halb gewichtet (Ableseunsicherheit)
  const grafik = {};
  for (let j = 2006; j <= 2017; j++) if (lang.has(j)) grafik[j] = lang.get(j);
  // 20.12.2026: Die Kalamitätsjahre 2018–2024 sind einheitlich „Borkenkäfer an Fichte gesamt“ (Buchdrucker und
  // Kupferstecher). 2021–2024 (em-buchdrucker-befall-*) sind laut Gegenprüfung so abgegrenzt; 2018–2020 kommen
  // deshalb aus der gleich abgegrenzten Reihe em-borkenkaefer-fichte-schadholz-reihe-th (vorher 2018/2019 Buchdrucker
  // allein). Kein Abschlag; ruhige Jahre, 2025 und 2026 bleiben Buchdrucker-Meldungen.
  const gesamt = reihe('em-borkenkaefer-fichte-schadholz-reihe-th'); // Fm
  return {
    befall: { // Mio. m³ befallenes Holz (Befallsjahr)
      2002: wert('buchdrucker-befall-2002-th') / 1e6,
      2004: lang.get(2004),
      2005: lang.get(2005),
      2018: gesamt.get(2018) / 1e6,
      2019: gesamt.get(2019) / 1e6,
      2020: gesamt.get(2020) / 1e6,
      2021: wert('em-buchdrucker-befall-2021-th'),
      2022: wert('em-buchdrucker-befall-2022-th'),
      2023: wert('em-buchdrucker-befall-2023-th'),
      2024: wert('em-buchdrucker-befall-2024-th'),
    },
    befallGrafik: grafik,
    // 2003 umstritten (Grafik 0,33 gegen 0,473 Mio.): jeder Wert dazwischen gilt als Treffer
    befallSpanne: { 2003: [wert('em-buchdrucker-befall-2003-grafik-th'), wert('buchdrucker-befall-2003-th') / 1e6] },
    // Teiljahre auf das Jahr hochgerechnet (Anteil Januar–September; für 2026 Januar–Oktober gleich behandelt)
    teiljahr: {
      2025: wert('em-buchdrucker-befall-2025-jan-sep-th') / anteil,
      2026: wert('buchdrucker-befall-jan-okt-2026-th') / 1e6 / anteil,
    },
    einschlag,
    ueberlebend: wert('em-wze-fichte-ueberlebend-2017-2025-th'),
    ueberlebendBand: wzeBand(),
    ueberlebendGewicht: annahme('kaefer-wze-band').gewicht,
  };
}

/**
 * Was die Waldzustandserhebung für Käfer und Sturm allein zulässt (Stand 3). 35 % der WZE-Fichten von 2017 lebten
 * 2025 noch, nach allen Abgängen einschließlich der regulären Nutzung. Die reguläre Nutzung der Fichtengruppe
 * 2018–2025 (Gesamteinschlag − Schadholzeinschlag) ist ein Anteil u des Fichtenvorrats (Efm o. R.); mit dem
 * Erfassungsgrad der amtlichen Statistik ist sie höchstens u ÷ Erfassungsgrad. Überleben durch Käfer und Sturm
 * allein: zwischen 0,35 und 0,35 ÷ (1 − u ÷ Erfassungsgrad).
 */
export function wzeBand() {
  // Kontrolle der Kennzahl em-fichte-regulaere-nutzung-2018-2025-th an den Reihen, aus denen sie gerechnet ist
  const ges = reihe('hs-gesamteinschlag-fichte-th-reihe');
  const schad = reihe('hs-schadholz-gesamt-fichte-th-reihe');
  let regulaer = 0;
  for (let j = 2018; j <= 2025; j++) regulaer += ges.get(j) - schad.get(j);
  if (Math.abs(regulaer - wert('em-fichte-regulaere-nutzung-2018-2025-th')) > 1) throw new Error('reguläre Nutzung passt nicht zu den Reihen');
  const u = wert('em-fichte-regulaere-nutzung-2018-2025-th') / 1000 / fichtenvorratEfm();
  const ue = wert('em-wze-fichte-ueberlebend-2017-2025-th');
  const uMax = u / (wert('hs-amtliche-statistik-erfassungsgrad-de') / 100);
  return { unten: ue, oben: rund(ue / (1 - uMax), 4), nutzungsanteil: rund(u, 4), nutzungsanteilMax: rund(uMax, 4) };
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

// κ wird im Logarithmus gesucht (positiv, weiter Bereich)
export const KAEFER_FREI = ['H0', 'r0', 'rS', 'rg', 'lambda', 'm', 'omega', 'rD', 'kappa'];

export function laufKaefer(P, witterung = witterungHistorisch) {
  const { verlauf } = regionAusGeschichte(2026, { abJahr: 1995, witterung, p: { kaefer: { delta: 0, ...P }, duerre: { theta: 0, mu: 0, q: 0 } } });
  const befall = {};
  const stufen = {};
  const H = {};
  for (const v of verlauf) { befall[v.jahr] = v.kaefer.befallMioM3; stufen[v.jahr] = v.kaefer.stufen; H[v.jahr] = v.kaefer.H; }
  return { befall, stufen, H };
}

/** Überleben des befallsfähigen Vorrats 2017 → 2025 durch Käfer und Sturm (ohne Wiederaufbau: τ = 30 Jahre). */
export function ueberleben2017bis2025(l) {
  return l.H[2025] / l.H[2017];
}

/**
 * Fehlermaß (Summe quadrierter Log-Abweichungen); jahre = nur diese Jahre verwenden (Vorhersageprüfung);
 * band = WZE-Band auch dann werten, wenn 2017 oder 2025 fehlt; rgMax = Obergrenze der Vermehrung je Generation.
 */
export function kaeferFehler(P, B = beobachtungKaefer(), ez = einschlagVerzug(B), jahre = null, witterung = witterungHistorisch, band = false, rgMax = 30) {
  const Hmax = fichtenvorratEfm() * 1.2;
  if (!(P.H0 > 5 && P.H0 < Hmax) || P.r0 < 0 || P.rS < 0 || P.rg < 1 || P.rg > rgMax || P.lambda < 0 || P.lambda >= 1
    || P.m < 0 || P.m > 1 || P.omega < 0 || P.omega > 1 || P.rD < 0 || !(P.kappa >= 0.05 && (P.kappa <= 1000 || P.kappa === Infinity))) return 1e9;
  const l = laufKaefer(P, witterung);
  const o = l.befall;
  const mit = (j) => !jahre || jahre.includes(+j);
  const lg = (x) => Math.log(Math.max(1e-9, x));
  let f = 0;
  for (const [j, v] of Object.entries(B.befall)) if (mit(j)) f += (lg(o[j]) - lg(v)) ** 2;
  for (const [j, v] of Object.entries(B.befallGrafik ?? {})) if (mit(j)) f += 0.5 * (lg(o[j]) - lg(v)) ** 2;
  for (const [j, [u, w]] of Object.entries(B.befallSpanne)) if (mit(j)) f += Math.max(0, lg(u) - lg(o[j]), lg(o[j]) - lg(w)) ** 2;
  for (const [j, v] of Object.entries(B.teiljahr)) if (mit(j)) f += (lg(o[j]) - lg(v)) ** 2;
  // ruhige Jahre vor 2018 halb gewichtet (zusammen mit der Grafik oben volles Gewicht)
  for (const [j, v] of Object.entries(B.einschlag)) if (mit(j)) f += (+j < 2018 ? 0.5 : 1) * (lg(schadholzAusBefall(o, +j, ez)) - lg(v)) ** 2;
  // WZE (Stand 3): Überleben durch Käfer und Sturm 2017 → 2025 im Band [0,35; 0,35 ÷ (1 − Nutzungsanteil)]
  if (B.ueberlebendBand && (band || (mit(2025) && mit(2017)))) {
    const s = ueberleben2017bis2025(l);
    const { unten, oben } = B.ueberlebendBand;
    f += (B.ueberlebendGewicht ?? 1) * Math.max(0, lg(unten) - lg(s), lg(s) - lg(oben)) ** 2;
  }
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

const zuP = (q) => Object.fromEntries(KAEFER_FREI.map((n, i) => [n, n === 'kappa' ? Math.exp(q[i]) : q[i]]));

/**
 * Käferkalibrierung. jahre: nur diese Jahre im Fehlermaß (Vorhersageprüfung); fest: Parameter festhalten
 * (z. B. { kappa: Infinity } für das Mittelfeldmodell zum Vergleich); B: Beobachtungen (veränderbar für Prüfungen);
 * witterung: Funktion Jahr → Witterungsjahr; band, rgMax: siehe kaeferFehler.
 */
export function kalibriereKaefer({ jahre = null, fest = {}, B = beobachtungKaefer(), starts = null, witterung = witterungHistorisch, band = false, rgMax = 30 } = {}) {
  const ez = einschlagVerzug(B);
  const f = (q) => kaeferFehler({ ...zuP(q), ...fest }, B, ez, jahre, witterung, band, rgMax);
  let best = null;
  const S0 = starts ?? (() => {
    const s = [];
    for (const H0 of [35, 55]) for (const rg of [2, 4]) for (const lk of [Math.log(0.5), Math.log(3)]) s.push([H0, 0.02, 0.4, rg, 0.75, 0.8, 0.3, 15, lk]);
    return s;
  })();
  for (const x0 of S0) {
    let r = nelderMead(f, x0);
    r = nelderMead(f, r[0]);
    if (!best || r[1] < best[1]) best = r;
  }
  const P = { ...zuP(best[0]), ...fest };
  const l = laufKaefer(P, witterung);
  const { befall: o, stufen } = l;
  const vergleich = {};
  for (let j = 2000; j <= 2026; j++) {
    const v = { befall: rund(o[j], 4) };
    if (B.befall[j] != null) v.befall_beobachtet = rund(B.befall[j], 4);
    if (B.befallGrafik?.[j] != null) v.befall_grafik = rund(B.befallGrafik[j], 4);
    if (B.befallSpanne[j] != null) v.befall_beobachtet_spanne = B.befallSpanne[j].map((x) => rund(x, 4));
    if (B.teiljahr[j] != null) v.befall_hochgerechnet = rund(B.teiljahr[j], 4);
    if (B.einschlag[j] != null) { v.einschlag = rund(schadholzAusBefall(o, j, ez), 4); v.einschlag_beobachtet = rund(B.einschlag[j], 4); }
    v.stufen = Object.fromEntries(Object.entries(stufen[j]).map(([k, s]) => [k, rund(s.befallMioM3, 4)]));
    v.vorrat = rund(l.H[j], 3);
    vergleich[j] = v;
  }
  return {
    H0: Math.min(rund(P.H0, 4), Math.floor(fichtenvorratEfm() * 1.2 * 1e4 - 1) / 1e4), // Rundung darf die Obergrenze nicht überschreiten
    r0: rund(P.r0, 5), rS: rund(P.rS, 5), rg: rund(P.rg, 4), delta: 0, lambda: rund(P.lambda, 4),
    m: rund(P.m, 4), omega: rund(P.omega, 4), rD: rund(P.rD, 4), kappa: Number.isFinite(P.kappa) ? rund(P.kappa, 4) : null,
    rho: rund(P.rho ?? annahme('kaefer-dispositionserneuerung'), 4), // Spielannahme, nicht kalibriert
    einschlag: ez,
    ueberleben_2017_2025: { modell: rund(ueberleben2017bis2025(l), 4), wze_band: B.ueberlebendBand },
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

/**
 * Vorgaben gegen Überanpassung für den Käfersatz mit Tageswetter (Spielannahme kaefer-tageswetter-eichung): Klumpung κ
 * wie im bisherigen Satz festgehalten, Vermehrung je Generation höchstens wie im Labor.
 */
export function eichvorgabeTageswetter() {
  const a = annahme('kaefer-tageswetter-eichung');
  return { fest: { kappa: kalibriert(a.kappa) }, rgMax: wert(a.rg_max) };
}

/** Startwerte der Suche (κ ist fest und steht nur der Form halber dabei). */
export function startwerteTageswetter() {
  const s = [];
  for (const H0 of [40, 58]) for (const rg of [2, 6]) for (const m of [0.2, 0.8]) s.push([H0, 0.03, 0.4, rg, 0.7, m, 0.3, 15, 0]);
  return s;
}

/** Käfersatz für Generationen aus Tageswerten (Zusatzmodul zusatz/tageswetter-dwd/). */
export async function kalibriereTageswetter() {
  await import('../zusatz/tageswetter-dwd/index.js');
  const { witterungHistorischTageswetter } = await import('../kaeferTageswetter.js');
  return {
    _hinweis: 'Erzeugt von werkzeug/kalibriere.mjs --tageswetter; nicht von Hand ändern. Käferparameter für Witterungsjahre mit generationenJeStufe; κ festgehalten, rg begrenzt (Spielannahme kaefer-tageswetter-eichung).',
    _lizenz: 'CC BY-SA 4.0',
    kaefer: kalibriereKaefer({ witterung: witterungHistorischTageswetter, starts: startwerteTageswetter(), ...eichvorgabeTageswetter() }),
  };
}

/** Landesmittel der Brände je 1.000 ha aus dem Brandwetter eines Witterungsjahrs, Mittel über `laeufe` Wetterverläufe. */
export async function brandzahlLand(witterung, { laeufe = 40, faktor = 1, gewichte = annahme('brandzahl-landesgewichte') } = {}) {
  await import('../zusatz/tageswetter-dwd/index.js');
  const { tageswetter } = await import('../tageswetter.js');
  const { brandwetter } = await import('../brandwetter.js');
  const { braendeAusStufen } = await import('../brandzahl.js');
  const { erzeugeZufall } = await import('../../kern/zufall.js');
  const [fo, fu] = [wert('wbg-waldflaeche-ost'), wert('wbg-waldflaeche-uebrig')];
  const anteil = { bergland: fo / (fo + fu) };
  for (const [r, g] of Object.entries(gewichte)) anteil[r] = g * fu / (fo + fu);
  const je = Object.fromEntries(Object.keys(anteil).map((r) => [r, 0]));
  let s = 0;
  for (let i = 0; i < laeufe; i++) {
    for (const [r, a] of Object.entries(anteil)) {
      const n = braendeAusStufen(brandwetter(tageswetter(witterung.jahr, r, erzeugeZufall(1000 * witterung.jahr + i), { witterung }), { region: r }), r, faktor) / laeufe;
      je[r] += n;
      s += a * n;
    }
  }
  return { land: s, je };
}

/** Abgleich des Niveaus: Landesmittel der Sommer 2010–2025 wie im Jahresmodell (rn-waldbrand-je-1000ha-2010-2025-th). */
export async function kalibriereBrandwetter() {
  const roh = {};
  for (let j = 2010; j <= 2025; j++) roh[j] = await brandzahlLand(witterungHistorisch(j));
  const jahre = Object.keys(roh);
  const faktor = rund(wert('rn-waldbrand-je-1000ha-2010-2025-th') / (jahre.reduce((s, j) => s + roh[j].land, 0) / jahre.length), 4);
  return {
    _hinweis: 'Erzeugt von werkzeug/kalibriere.mjs --brandwetter; nicht von Hand ändern. faktor: Abgleich der Brandzahl aus den Gefahrenstufen auf das Landesmittel 2010–2025 des Jahresmodells.',
    _lizenz: 'CC BY-SA 4.0',
    faktor,
    je_1000_ha: Object.fromEntries(jahre.map((j) => [j, {
      brandwetter: rund(faktor * roh[j].land, 4), jahresmodell: rund(brandRaten(htiGefahr(witterungHistorisch(+j).hti)).jeTausendHa, 4),
      ...Object.fromEntries(Object.entries(roh[j].je).map(([r, n]) => [r, rund(faktor * n, 4)])),
    }])),
  };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1] && process.argv.includes('--brandwetter')) {
  const text = JSON.stringify(await kalibriereBrandwetter(), null, 1) + '\n';
  if (process.argv.includes('--pruefen')) {
    if (readFileSync(ZIEL_BRANDWETTER, 'utf8') !== text) { console.error('kalibrierung-brandwetter.json ist nicht aktuell'); process.exit(1); }
    console.log('kalibrierung-brandwetter.json ist aktuell');
  } else {
    writeFileSync(ZIEL_BRANDWETTER, text);
    console.log(`kalibrierung-brandwetter.json geschrieben (Faktor ${JSON.parse(text).faktor})`);
  }
} else if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1] && process.argv.includes('--tageswetter')) {
  const text = JSON.stringify(await kalibriereTageswetter(), null, 1) + '\n';
  if (process.argv.includes('--pruefen')) {
    if (readFileSync(ZIEL_TAGESWETTER, 'utf8') !== text) { console.error('kalibrierung-tageswetter.json ist nicht aktuell'); process.exit(1); }
    console.log('kalibrierung-tageswetter.json ist aktuell');
  } else {
    writeFileSync(ZIEL_TAGESWETTER, text);
    console.log(`kalibrierung-tageswetter.json geschrieben (Käfer-Fehler ${JSON.parse(text).kaefer.fehler})`);
  }
} else if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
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
