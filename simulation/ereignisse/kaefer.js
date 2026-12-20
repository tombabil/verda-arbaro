// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Buchdrucker (und Kupferstecher) an Fichte: Kalamitätsdynamik der Region und Befall je Bestand.
//
// Stand 3 (Klumpung). Region (Thüringen) in drei Höhenstufen k (planar-kollin, submontan, montan), je Jahr t:
//   S_t   = max(min(HTI_t, HTI_max), λ·S_{t−1})              Trockenstress mit Gedächtnis, HTI gedeckelt (gefahren-hti-deckel)
//   L_k,t = Fichtensturmholz_t·H_k/ΣH + Grundlast·φ_k        frisches liegendes Fichtenholz (Mio. m³)
//   B_k,t = V_k,t−1 + (1 − s)·[ψ·L_k,t + (1 − ψ)·L_k,t−1]     Brutpool: Vorjahresbefall + nicht aufgearbeitetes Holz,
//                                                             zu ψ im Sturmjahr, sonst im Folgejahr brutwirksam
//   d_k   = B_k/H0_k,  d̄ = ΣB/ΣH0                             Käferdichte je Stufe und im Land
//   G_k   = ω·g_k,t−1 + (1 − ω)·g_k,t                         wirksame Generationen (Vorjahr prägt die Ausgangspopulation)
//   R_k   = (r0 + rS·S + rD·d_k) · rg^(G_k − 2) · exp(−δ·d̄)  Vermehrung; rD: Massenbefall überwindet die Abwehr
//   X_k   = R_k·[(1 − m)·d_k + m·d̄]                           Befallsdruck auf einen Bestand mittlerer Disposition (z = 1)
// Klumpung: Jeder Bestand hat eine feste Befallsdisposition z (Lage zu Befallsherden, Vorschwächung), über die
// Bestände gammaverteilt mit Mittel 1 und Form κ (kalibriert). Ein Bestand mit z erleidet den Druck z·X_k. Die
// überlebenden Fichten einer Stufe nach dem aufsummierten Druck Λ_k haben z ~ Gamma(κ, Rate κ + Λ_k), also
//   a_k   = 1 − exp(−e)·[(κ + Λ_k)/(κ + Λ_k + X_k)]^κ,  V_k = a_k·H_k,  Λ_k ← Λ_k + X_k
// (e: endemischer Befall, unabhängig von z). κ → ∞ ergibt das Mittelfeldmodell von Stand 2. Die stark
// disponierten Bestände fallen zuerst ganz; der Rest ist weniger disponiert, der Befall bricht ein, ohne dass der
// Vorrat erschöpft sein muss.
//   H_k   ← H_k − V_k − L_k + Wiederaufbau (nach τ Jahren, Rate Zuwachs ÷ Vorrat, höchstens bis H0_k; der
//           nachwachsende Vorrat hat wieder die mittlere Disposition 1)
// Einheit aller Mengen: Fm wie die Befallsmeldungen, nach Spielannahme kaefer-befall-einheit Efm o. R.
// φ_k: kaefer-fichtenanteil-hoehenstufe; ψ: kaefer-sturmholz-brut-sofortanteil; s: kaefer-sanierung-referenz;
// g_k aus der Sommertemperatur mit dem Temperaturabstand der Stufe. Kalibriert: H0, r0, rS, rg, λ, m, ω, rD, κ
// an Befallsreihe, Einschlagsstatistik und Waldzustandserhebung (werkzeug/kalibriere.mjs).
//
// Bestand: Disposition z einmal gezogen (aus der Verteilung der Überlebenden seiner Stufe, oder kontext.kaeferDisposition),
// Druck z·R·[(1 − κ_e)·Umgebung + κ_e·Eigen] mit örtlicher Generationenzahl. Umgebung = Käfer- und Holzdichte der
// eigenen Höhenstufe (oder Nachbarbefall); Eigen = Umgebungsbefall + eigenes liegendes Fichtenholz (zu ψ im
// Sturmjahr, Rest im Folgejahr), gewichtet mit (1 − s) gegenüber dem Landesmittel (1 − s_ref). Im Mittel über viele
// Bestände mit Landesmittel-Aktionen ergibt das den Befallsanteil der Region.
// Gemeldet wird nur der Befall über dem endemischen Niveau e (das steckt in der Grundsterblichkeit des Kerns).

import { wert, wahl, annahme, KALIBRIERUNG } from './kennzahlen.js';
import { generationen, temperaturOffset, htiGefahr } from './klima.js';
import { abgang, begrenze, gammaQuantil } from './hilfen.js';

/**
 * Endemischer Befallsanteil je Jahr: Befall des ruhigsten Jahres (2002) ÷ Fichtenvorrat, beide in Efm o. R.
 * (Spielannahme kaefer-befall-einheit: Befallsmeldungen in Efm o. R.; Vorrat in Vfm m. R. × Efm/Vfm).
 */
export function endemisch() {
  return wert('buchdrucker-befall-2002-th') / (wert('em-fichtenvorrat-th-2022') * 1e6 * wert('wm-efm-vfm-verhaeltnis'));
}

/** Fichtenvorrat Thüringens in der Einheit der Befallsmeldungen (Mio. Efm o. R.). */
export function fichtenvorratEfm() {
  return wert('em-fichtenvorrat-th-2022') * wert('wm-efm-vfm-verhaeltnis');
}

/** Jährliche Wiederaufbaurate des befallsfähigen Vorrats nach der Wartezeit (Zuwachs ÷ Vorrat der Fichte). */
export function wiederaufbaurate() {
  const z = annahme('kaefer-wiederaufbau-befallsfaehiger-vorrat');
  return wert(z.zuwachs) / wert(z.vorrat);
}

/** Jährliche Grundlast an Fichtensturmholz der Region (Mio. m³), Rate je ha × Fläche der Fichtengruppe. */
export function grundlastSturmholzRegion(ratenWahl = 'wert') {
  return (wahl('rn-wind-je-ha-fichte-2020-2025-th', ratenWahl) * wert('rn-flaeche-fichtengruppe-2022-th')) / 1e6;
}

export const STUFEN = ['planar_kollin', 'submontan', 'montan'];

const FREI = ['H0', 'r0', 'rS', 'rg', 'delta', 'lambda', 'm', 'omega', 'rD', 'kappa'];

/** Käferparameter: übergeben (Kalibrierung) oder aus kalibrierung.json; fehlendes κ = Mittelfeld (∞). */
export function kaeferParameter(p = null) {
  let P = p;
  if (!P) {
    P = {};
    for (const n of FREI) if (KALIBRIERUNG.kaefer?.[n] != null) P[n] = KALIBRIERUNG.kaefer[n];
    if (P.H0 == null) throw new Error('Kalibrierwert fehlt in kalibrierung.json: kaefer.H0');
  }
  return { r0: 0, delta: 0, m: 1, omega: 0, rD: 0, kappa: Infinity, ...P };
}

function anteile() {
  const f = annahme('kaefer-fichtenanteil-hoehenstufe');
  const s = STUFEN.reduce((x, k) => x + f[k], 0);
  return Object.fromEntries(STUFEN.map((k) => [k, f[k] / s]));
}

/** Anteil der Fichten mit Disposition z ~ Gamma(κ, κ + Λ), die den Druck X überleben: E[exp(−z·X)]. */
export function ueberlebenGeklumpt(X, kappa, Lam = 0) {
  if (!(X > 0)) return 1;
  if (!Number.isFinite(kappa)) return Math.exp(-X);
  return Math.exp(-kappa * Math.log1p(X / (kappa + Lam)));
}

/** Mittlere Disposition der überlebenden Fichten nach dem aufsummierten Druck Λ. */
export function mittlereDisposition(kappa, Lam = 0) {
  return Number.isFinite(kappa) ? kappa / (kappa + Lam) : 1;
}

export function regionKaeferStart(p = null) {
  const P = kaeferParameter(p);
  const e0 = endemisch();
  const f = anteile();
  const stufen = Object.fromEntries(STUFEN.map((k) => [k, {
    H: P.H0 * f[k], H0: P.H0 * f[k], V: e0 * P.H0 * f[k], Lv: 0, gv: null, verluste: [], G: 0, Lam: 0,
  }]));
  return { H: P.H0, a: e0, S: 0, dichte: e0, verluste: [], G: 0, stufen };
}

/** Vermehrungsfaktor R bei Trockenstress S, wirksamer Generationenzahl g, Dichte der Stufe d und Landesdichte dm. */
export function vermehrung(P, S, g, d = 0, dm = 0) {
  return (P.r0 + P.rS * S + (P.rD ?? 0) * d) * P.rg ** (g - 2) * Math.exp(-(P.delta ?? 0) * dm);
}

/**
 * Ein Jahr der Regionaldynamik.
 * @param {object} z Zustand aus regionKaeferStart oder dem Vorjahr
 * @param {object} e { hti, g (Landesmittel), witterung (für g je Stufe), sturmholzFichte (Mio. m³ aus Großstürmen), grundlast (Mio. m³) }
 */
export function regionKaeferJahr(z, { hti, g, witterung = null, sturmholzFichte = 0, grundlast = 0 }, p = null) {
  const P = kaeferParameter(p);
  const e0 = endemisch();
  const f = anteile();
  const sRef = annahme('kaefer-sanierung-referenz');
  const psi = annahme('kaefer-sturmholz-brut-sofortanteil');
  const tau = annahme('kaefer-wiederaufbau-wartezeit');
  const kW = wiederaufbaurate();
  const S = Math.max(htiGefahr(hti), P.lambda * z.S);
  const alt = z.stufen;
  const Hsum = STUFEN.reduce((x, k) => x + alt[k].H, 0);
  const H0sum = STUFEN.reduce((x, k) => x + alt[k].H0, 0);
  const L = {}; const B = {}; const Bholz = {};
  for (const k of STUFEN) {
    L[k] = sturmholzFichte * (Hsum > 0 ? alt[k].H / Hsum : f[k]) + grundlast * f[k];
    Bholz[k] = (1 - sRef) * (psi * L[k] + (1 - psi) * alt[k].Lv);
    B[k] = alt[k].V + Bholz[k];
  }
  const dm = STUFEN.reduce((x, k) => x + B[k], 0) / H0sum;
  const dmBefall = STUFEN.reduce((x, k) => x + alt[k].V, 0) / H0sum;
  const dmHolz = STUFEN.reduce((x, k) => x + Bholz[k], 0) / H0sum;
  const stufen = {}; const info = {};
  let V = 0; let Lsum = 0; let Rw = 0; let Xw = 0; let Hneu = 0; let verlustSumme = 0;
  for (const k of STUFEN) {
    const st = alt[k];
    const Lam0 = st.Lam ?? 0;
    const gk = witterung ? generationen(witterung, temperaturOffset(k)) : g;
    const G = P.omega * (st.gv ?? gk) + (1 - P.omega) * gk;
    const d = B[k] / st.H0;
    const R = vermehrung(P, S, G, d, dm);
    const X = R * ((1 - P.m) * d + P.m * dm);
    const a = 1 - Math.exp(-e0) * ueberlebenGeklumpt(X, P.kappa, Lam0);
    const Vk = a * st.H;
    const verlust = Math.min(st.H, Vk + L[k]);
    let H = st.H - verlust;
    let Lam = Lam0 + X;
    const verluste = [...st.verluste, verlust];
    let Gw = st.G;
    while (verluste.length > tau) Gw += verluste.shift();
    const zuwachs = Math.max(0, Math.min(Gw, kW * Gw, st.H0 - H));
    if (zuwachs > 0 && Number.isFinite(P.kappa)) {
      // nachwachsender Vorrat mit mittlerer Disposition 1: Mittel der Mischung, als Gammaverteilung fortgeschrieben
      const zq = (H * mittlereDisposition(P.kappa, Lam) + zuwachs) / (H + zuwachs);
      Lam = P.kappa / zq - P.kappa;
    }
    H = Math.max(1e-6, H + zuwachs);
    Gw -= zuwachs;
    stufen[k] = { H, H0: st.H0, V: Vk, Lv: L[k], gv: gk, verluste, G: Gw, Lam };
    info[k] = {
      a, befallMioM3: Vk, H, H0: st.H0, R, X, generationen: G, gVorjahr: st.gv ?? gk,
      befallDichte: (1 - P.m) * st.V / st.H0 + P.m * dmBefall,
      holzDichte: (1 - P.m) * Bholz[k] / st.H0 + P.m * dmHolz,
      dichte: d,
      // Stand 3: Klumpung (Form κ, aufsummierter Druck vor und nach diesem Jahr)
      kappa: P.kappa, LamVorher: Lam0, Lam,
    };
    V += Vk; Lsum += L[k]; Rw += R * st.H; Xw += X * st.H; Hneu += H; verlustSumme += verlust;
  }
  const a = Hsum > 0 ? V / Hsum : 0;
  return {
    zustand: { H: Hneu, a, S, dichte: V / H0sum, verluste: z.verluste ?? [], G: z.G ?? 0, stufen },
    a, V, L: Lsum / H0sum, R: Hsum > 0 ? Rw / Hsum : 0, S, X: Hsum > 0 ? Xw / Hsum : 0, dichte: V / H0sum,
    stufen: info, verlust: verlustSumme, dichteLand: dm,
  };
}

/** Befallsbereitschaft einer Fichte nach BHD (Spielannahme kaefer-bhd-befallsfaehig). */
export function befallsbereitschaft(baum) {
  if (!annahme('kaefer-arten').includes(baum.art)) return 0;
  const [d0, d1] = annahme('kaefer-bhd-befallsfaehig');
  return begrenze((baum.bhd - d0) / (d1 - d0), 0, 1);
}

/**
 * Befallsdisposition eines Bestands: aus kontext.kaeferDisposition, aus dem Zustand des Vorjahrs oder neu gezogen
 * aus der Verteilung der überlebenden Fichten seiner Stufe, Gamma(κ, κ + Λ) (eine Zufallszahl).
 */
export function disposition({ kontext = {}, zustand = {}, st = null, zufall }) {
  if (kontext.kaeferDisposition != null) return Math.max(0, kontext.kaeferDisposition);
  if (zustand.disposition != null) return zustand.disposition;
  const kappa = st?.kappa ?? Infinity;
  if (!Number.isFinite(kappa)) return 1;
  return gammaQuantil(zufall(), kappa, kappa + (st.LamVorher ?? 0));
}

/**
 * Befall in einem Bestand.
 * @param {object} o
 * @param {object[]} o.baeume nach id sortiert
 * @param {Map} o.rest verbleibende Stämme/ha
 * @param {object} o.region Ergebnis der Region für dieses Jahr: { dichteVorjahr, L, S, stufen }
 * @param {object} o.witterung normalisiertes Witterungsjahr
 * @param {object} o.kontext { hoehenstufe, temperaturOffset?, nachbarBefall?, kaeferDisposition? }
 * @param {object} o.zustand { disposition, liegendVorjahr } aus dem Vorjahr
 * @param {number} o.liegendFichte frisches liegendes Fichtenholz dieses Jahres im Bestand (m³/ha, nach Aufarbeitung)
 * @param {number|null} o.sanierung Anteil befallener Bäume, die vor dem Ausflug entfernt werden (null = Landesmittel)
 */
export function kaeferBestand({ baeume, rest, flaeche, region, witterung, kontext = {}, zustand = {}, liegendFichte = 0,
  sanierung = null, zufall, vol, p = null }) {
  const P = kaeferParameter(p);
  const e0 = endemisch();
  const sRef = annahme('kaefer-sanierung-referenz');
  const kappaE = annahme('kaefer-anteil-eigenpopulation');
  const psi = annahme('kaefer-sturmholz-brut-sofortanteil');
  const s = sanierung == null ? sRef : begrenze(sanierung, 0, 1);

  let vBefallsfaehig = 0;
  for (const b of baeume) {
    const w = befallsbereitschaft(b);
    if (w > 0) vBefallsfaehig += w * vol(b.art, b.bhd, b.hoehe) * (rest.get(b.id) ?? 0);
  }
  const offset = kontext.temperaturOffset ?? temperaturOffset(kontext.hoehenstufe);
  const gOrt = generationen(witterung, offset);
  const st = region.stufen?.[kontext.hoehenstufe ?? 'planar_kollin'];
  const z = disposition({ kontext, zustand, st, zufall });
  let umgebung; let aUmgebung; let R;
  if (st) {
    // Dichte der eigenen Höhenstufe; Generationen mit Vorjahresgewicht ω
    const gV = zustand.gVorjahr ?? st.gVorjahr;
    const G = P.omega * gV + (1 - P.omega) * gOrt;
    aUmgebung = kontext.nachbarBefall != null ? begrenze(kontext.nachbarBefall, 0, 1) : st.befallDichte;
    umgebung = aUmgebung + st.holzDichte;
    R = vermehrung(P, region.S, G, st.dichte, region.dichteLand ?? 0);
  } else {
    aUmgebung = kontext.nachbarBefall != null ? begrenze(kontext.nachbarBefall, 0, 1) : region.dichteVorjahr;
    umgebung = aUmgebung + region.L;
    R = vermehrung(P, region.S, gOrt);
  }
  // eigenes liegendes Holz nach der Verzugsregel der Region: zu ψ im Sturmjahr, der Rest im Folgejahr brutwirksam
  const liegendWirksam = psi * liegendFichte + (1 - psi) * (zustand.liegendVorjahr ?? 0);
  const lEigen = vBefallsfaehig > 0 ? (liegendWirksam * annahme('kaefer-sturmholz-brutwert')) / vBefallsfaehig : 0;
  const eigen = (aUmgebung + lEigen) * ((1 - s) / (1 - sRef));
  const X = e0 + z * R * ((1 - kappaE) * umgebung + kappaE * eigen);
  const a = 1 - Math.exp(-X);
  const pUeber = Math.max(0, a - e0);

  const abgaenge = [];
  let vBefallen = 0;
  if (pUeber > 0) {
    for (const b of baeume) {
      const w = befallsbereitschaft(b);
      if (w <= 0) continue;
      const ab = abgang({ baum: b, p: pUeber * w, flaeche, zufall, rest, ursache: 'borkenkaefer', schadform: 'befall', vol });
      if (ab) { abgaenge.push(ab); vBefallen += ab.volumen; }
    }
  }
  return {
    abgaenge,
    druck: X,
    befallsanteil: a,
    generationen: gOrt,
    disposition: z,
    zustand: {
      aVorjahr: vBefallsfaehig > 0 ? vBefallen / vBefallsfaehig + e0 : aUmgebung, gVorjahr: gOrt,
      disposition: z, liegendVorjahr: liegendFichte,
    },
  };
}
