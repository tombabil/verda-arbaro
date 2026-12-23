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

import KT from './kalibrierung-tageswetter.json' with { type: 'json' };
import { wert, wahl, annahme, KALIBRIERUNG } from './kennzahlen.js';
import { generationen, temperaturOffset, htiGefahr } from './klima.js';
import { abgang, begrenze, gammaQuantil, EINZELBAUM } from './hilfen.js';
import { legeNester, hatKoordinaten } from './nester.js';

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

/**
 * Käferparameter: übergeben (Kalibrierung) oder aus kalibrierung.json; fehlendes κ = Mittelfeld (∞). Die Erneuerung
 * der Disposition ρ ist Spielannahme (kaefer-dispositionserneuerung), nicht kalibriert; übergebene Parameter dürfen
 * sie überschreiben (Prüfungen, Vergleich mit Stand 3: rho 0). Bringt das Witterungsjahr Generationen aus dem
 * Tageswetter mit (generationenJeStufe), gilt der dafür geeichte Satz aus kalibrierung-tageswetter.json.
 */
export function kaeferParameter(p = null, witterung = null) {
  let P = p;
  if (!P) {
    const satz = witterung?.generationenJeStufe && KT.kaefer ? KT.kaefer : KALIBRIERUNG.kaefer;
    P = {};
    for (const n of FREI) if (satz?.[n] != null) P[n] = satz[n];
    if (P.H0 == null) throw new Error('Kalibrierwert fehlt in kalibrierung.json: kaefer.H0');
  }
  return { r0: 0, delta: 0, m: 1, omega: 0, rD: 0, kappa: Infinity, rho: annahme('kaefer-dispositionserneuerung'), ...P };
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

/**
 * Fasst die Mischungskomponenten zusammen: gleiche Λ vereinigt, höchstens KOMP_MAX Komponenten (die beiden mit dem
 * kleinsten Abstand der mittleren Disposition werden mit erhaltenem Mittel vereinigt). Gewichte summieren zu 1.
 */
const KOMP_MAX = 24;
export function fasseZusammen(komp, kappa) {
  let k = komp.filter((c) => c.w > 1e-12).map((c) => ({ ...c }));
  const sw = k.reduce((x, c) => x + c.w, 0);
  k.forEach((c) => { c.w /= sw; });
  k.sort((a, b) => a.Lam - b.Lam);
  const zm = (c) => kappa / (kappa + c.Lam);
  while (k.length > KOMP_MAX) {
    let best = 0;
    let dmin = Infinity;
    for (let i = 0; i + 1 < k.length; i++) { const dd = zm(k[i]) - zm(k[i + 1]); if (dd < dmin) { dmin = dd; best = i; } }
    const a = k[best]; const b = k[best + 1];
    const w = a.w + b.w;
    const z = (a.w * zm(a) + b.w * zm(b)) / w;
    k.splice(best, 2, { w, Lam: kappa / z - kappa });
  }
  return k;
}

/** Mittlere Disposition der überlebenden Fichten nach dem aufsummierten Druck Λ. */
export function mittlereDisposition(kappa, Lam = 0) {
  return Number.isFinite(kappa) ? kappa / (kappa + Lam) : 1;
}

export function regionKaeferStart(p = null, witterung = null) {
  const P = kaeferParameter(p, witterung);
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
  const P = kaeferParameter(p, witterung);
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
    // Stand 4: Dispositionsverteilung der Überlebenden als Mischung von Gammaverteilungen Gamma(κ, κ + Λ_c) mit
    // Vorratsanteilen w_c (Erneuerung und Wiederaufbau bringen Vorrat mit Λ = 0 hinzu). Ohne Mischung (ältere
    // Zustände) eine Komponente mit Λ.
    const komp0 = st.komp ?? [{ w: 1, Lam: Lam0 }];
    const gk = witterung ? generationen(witterung, temperaturOffset(k), k) : g;
    const G = P.omega * (st.gv ?? gk) + (1 - P.omega) * gk;
    const d = B[k] / st.H0;
    const R = vermehrung(P, S, G, d, dm);
    const X = R * ((1 - P.m) * d + P.m * dm);
    const ueb = komp0.map((c) => ueberlebenGeklumpt(X, P.kappa, c.Lam));
    const uebMittel = komp0.reduce((x, c, i) => x + c.w * ueb[i], 0);
    const a = 1 - Math.exp(-e0) * uebMittel;
    const Vk = a * st.H;
    const verlust = Math.min(st.H, Vk + L[k]);
    let H = st.H - verlust;
    let komp = komp0.map((c, i) => ({ w: uebMittel > 0 ? c.w * ueb[i] / uebMittel : c.w, Lam: c.Lam + X }));
    if ((P.rho ?? 0) > 0 && Number.isFinite(P.kappa)) {
      // Erneuerung der Disposition: Anteil 1 − exp(−ρ) des Vorrats erhält eine neue Disposition aus Gamma(κ, κ)
      const r = 1 - Math.exp(-P.rho);
      komp = komp.map((c) => ({ w: c.w * (1 - r), Lam: c.Lam }));
      komp.push({ w: r, Lam: 0 });
    }
    const verluste = [...st.verluste, verlust];
    let Gw = st.G;
    while (verluste.length > tau) Gw += verluste.shift();
    const zuwachs = Math.max(0, Math.min(Gw, kW * Gw, st.H0 - H));
    if (zuwachs > 0 && Number.isFinite(P.kappa)) {
      // nachwachsender Vorrat mit mittlerer Disposition 1 (Λ = 0)
      const q = H / (H + zuwachs);
      komp = komp.map((c) => ({ w: c.w * q, Lam: c.Lam }));
      komp.push({ w: 1 - q, Lam: 0 });
    }
    komp = Number.isFinite(P.kappa) ? fasseZusammen(komp, P.kappa) : [{ w: 1, Lam: 0 }];
    const zq = komp.reduce((x, c) => x + c.w * mittlereDisposition(P.kappa, c.Lam), 0);
    const Lam = Number.isFinite(P.kappa) ? P.kappa / zq - P.kappa : Lam0 + X;
    H = Math.max(1e-6, H + zuwachs);
    Gw -= zuwachs;
    stufen[k] = { H, H0: st.H0, V: Vk, Lv: L[k], gv: gk, verluste, G: Gw, Lam, komp };
    info[k] = {
      a, befallMioM3: Vk, H, H0: st.H0, R, X, generationen: G, gVorjahr: st.gv ?? gk,
      befallDichte: (1 - P.m) * st.V / st.H0 + P.m * dmBefall,
      holzDichte: (1 - P.m) * Bholz[k] / st.H0 + P.m * dmHolz,
      dichte: d,
      // Stand 3: Klumpung (Form κ, aufsummierter Druck vor und nach diesem Jahr; Λ als gleichwertige Einzelverteilung)
      kappa: P.kappa, LamVorher: Lam0, Lam,
      // Stand 4: Mischung vor diesem Jahr (für neu gezogene Bestandsdispositionen)
      kompVorher: komp0,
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
 * Stand 4: Mit ρ > 0 erneuert sich die Disposition eines Bestands mit Wahrscheinlichkeit 1 − exp(−ρ) je Jahr und wird
 * neu aus Gamma(κ, κ) gezogen (Herde wandern, neue Ränder, Vorschwächung wechselt); dafür eine Zufallszahl je Jahr
 * (ist sie kleiner als 1 − exp(−ρ), dient sie geteilt durch diesen Wert als Quantil). Die Region rechnet dasselbe im
 * Mittel (regionKaeferJahr).
 */
export function disposition({ kontext = {}, zustand = {}, st = null, zufall, rho = 0 }) {
  if (kontext.kaeferDisposition != null) return Math.max(0, kontext.kaeferDisposition);
  const kappa = st?.kappa ?? Infinity;
  if (zustand.disposition != null) {
    if (!(rho > 0) || !Number.isFinite(kappa)) return zustand.disposition;
    const r = 1 - Math.exp(-rho);
    const v = zufall();
    return v < r ? gammaQuantil(v / r, kappa, kappa) : zustand.disposition;
  }
  if (!Number.isFinite(kappa)) return 1;
  const u = zufall();
  const komp = st.kompVorher ?? [{ w: 1, Lam: st.LamVorher ?? 0 }];
  // eine Zufallszahl: Komponente nach Vorratsanteil, Rest des Werts als Quantil in der Komponente
  let unten = 0;
  for (let i = 0; i < komp.length; i++) {
    const c = komp[i];
    if (u < unten + c.w || i === komp.length - 1) return gammaQuantil(begrenze((u - unten) / c.w, 0, 1), kappa, kappa + c.Lam);
    unten += c.w;
  }
  return 1;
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
 * @param {boolean} [o.nester] Einzelbäume mit Koordinaten in Nestern abgehen lassen (nester.js)
 * @param {Array<{x, y}>} [o.bruchFichte] Lage der Fichten, die dieses Jahr durch Sturm oder Schnee fielen (Quellen)
 */
export function kaeferBestand({ baeume, rest, flaeche, region, witterung, kontext = {}, zustand = {}, liegendFichte = 0,
  sanierung = null, zufall, vol, p = null, nester = false, bruchFichte = [] }) {
  const P = kaeferParameter(p, witterung);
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
  const gOrt = generationen(witterung, offset, kontext.hoehenstufe ?? 'planar_kollin');
  const st = region.stufen?.[kontext.hoehenstufe ?? 'planar_kollin'];
  const z = disposition({ kontext, zustand, st, zufall, rho: P.rho });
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
  // Stand 4: Nester nur auf Wunsch und nur für Einzelbäume mit Koordinaten (nester.js)
  const einzel = (b) => b.n * flaeche <= EINZELBAUM;
  const kandidaten = [];
  if (pUeber > 0) {
    for (const b of baeume) {
      const w = befallsbereitschaft(b);
      if (w <= 0) continue;
      if (nester && einzel(b) && (rest.get(b.id) ?? 0) > 0 && Number.isFinite(b.x) && Number.isFinite(b.y)) {
        kandidaten.push({ baum: b, w, stirbt: zufall() < pUeber * w });
        continue;
      }
      const ab = abgang({ baum: b, p: pUeber * w, flaeche, zufall, rest, ursache: 'borkenkaefer', schadform: 'befall', vol });
      if (ab) { abgaenge.push(ab); vBefallen += ab.volumen; }
    }
  }
  let nestListe = null;
  if (nester) {
    nestListe = [];
    const M = kandidaten.filter((k) => k.stirbt).length;
    if (M > 0 && hatKoordinaten(kandidaten.map((k) => k.baum))) {
      const quellen = [...(zustand.nester ?? []), ...(zustand.bruchVorjahr ?? []),
        ...bruchFichte.map((q) => ({ x: q.x, y: q.y, n: q.n ?? 1 }))];
      const gelegt = legeNester({ kandidaten, anzahl: M, quellen, zufall });
      gelegt.forEach((nest, i) => {
        for (const b of nest.baeume) {
          const n = rest.get(b.id);
          rest.set(b.id, 0);
          const v = vol(b.art, b.bhd, b.hoehe) * n;
          abgaenge.push({ id: b.id, art: b.art, n, anteil: n / b.n, ganz: true, ursache: 'borkenkaefer', schadform: 'befall', volumen: v, nest: i });
          vBefallen += v;
        }
        nestListe.push({ x: nest.x, y: nest.y, n: nest.baeume.length, ids: nest.baeume.map((b) => b.id), ausQuelle: nest.quelle });
      });
      abgaenge.sort((x, y) => x.id - y.id);
    }
  }
  return {
    abgaenge,
    druck: X,
    befallsanteil: a,
    generationen: gOrt,
    disposition: z,
    befallen: vBefallen,
    vorratBefallsfaehig: vBefallsfaehig,
    nester: nestListe,
    zustand: {
      aVorjahr: vBefallsfaehig > 0 ? vBefallen / vBefallsfaehig + e0 : aUmgebung, gVorjahr: gOrt,
      disposition: z, liegendVorjahr: liegendFichte,
      ...(nester ? { nester: (nestListe ?? []).map((q) => ({ x: q.x, y: q.y, n: q.n })), bruchVorjahr: bruchFichte.map((q) => ({ x: q.x, y: q.y, n: q.n ?? 1 })) } : {}),
    },
  };
}
