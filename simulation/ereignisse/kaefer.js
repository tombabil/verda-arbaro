// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Buchdrucker (und Kupferstecher) an Fichte: Kalamitätsdynamik der Region und Befall je Bestand.
//
// Stand 2. Region (Thüringen) in drei Höhenstufen k (planar-kollin, submontan, montan), je Jahr t:
//   S_t   = max(min(HTI_t, HTI_max), λ·S_{t−1})              Trockenstress mit Gedächtnis, HTI gedeckelt (gefahren-hti-deckel)
//   L_k,t = Fichtensturmholz_t·H_k/ΣH + Grundlast·φ_k        frisches liegendes Fichtenholz (Mio. m³)
//   B_k,t = V_k,t−1 + (1 − s)·[ψ·L_k,t + (1 − ψ)·L_k,t−1]     Brutpool: Vorjahresbefall + nicht aufgearbeitetes Holz,
//                                                             zu ψ im Sturmjahr, sonst im Folgejahr brutwirksam
//   d_k   = B_k/H0_k,  d̄ = ΣB/ΣH0                             Käferdichte je Stufe und im Land
//   G_k   = ω·g_k,t−1 + (1 − ω)·g_k,t                         wirksame Generationen (Vorjahr prägt die Ausgangspopulation)
//   R_k   = (r0 + rS·S + rD·d_k) · rg^(G_k − 2) · exp(−δ·d̄)  Vermehrung; rD: Massenbefall überwindet die Abwehr
//   X_k   = e + R_k·[(1 − m)·d_k + m·d̄],  a_k = 1 − exp(−X_k), V_k = a_k·H_k
//   H_k   ← H_k − V_k − L_k + Wiederaufbau (nach τ Jahren, Rate k = Zuwachs ÷ Vorrat, höchstens bis H0_k)
// φ_k: kaefer-fichtenanteil-hoehenstufe; ψ: kaefer-sturmholz-brut-sofortanteil; s: kaefer-sanierung-referenz;
// g_k aus der Sommertemperatur mit dem Temperaturabstand der Stufe. Kalibriert: H0, rS, rg, λ, m, ω, rD
// (r0 und δ liefen schon in Stand 1 an die Grenze 0 und sind fest 0) an Befallsreihe und Einschlagsstatistik.
//
// Bestand: gleiche Vermehrung mit örtlicher Generationenzahl; der Druck stammt zu (1 − κ) aus der Umgebung
// (Käferdichte der eigenen Höhenstufe, oder Nachbarbefall, plus Holzdichte der Stufe) und zu κ aus eigenen
// befallenen Fichten und eigenem liegendem Holz, gewichtet mit (1 − s) gegenüber dem Landesmittel (1 − s_ref).
// Gemeldet wird nur der Befall über dem endemischen Niveau e (das steckt in der Grundsterblichkeit des Kerns).

import { wert, wahl, annahme, kalibriert } from './kennzahlen.js';
import { generationen, temperaturOffset, htiGefahr } from './klima.js';
import { abgang, begrenze } from './hilfen.js';

export function endemisch() {
  return wert('em-buchdrucker-befall-endemisch-anteil-th');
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

export function kaeferParameter(p = null) {
  const P = p ?? {
    H0: kalibriert('kaefer.H0'), r0: kalibriert('kaefer.r0'), rS: kalibriert('kaefer.rS'),
    rg: kalibriert('kaefer.rg'), delta: kalibriert('kaefer.delta'), lambda: kalibriert('kaefer.lambda'),
    m: kalibriert('kaefer.m'), omega: kalibriert('kaefer.omega'), rD: kalibriert('kaefer.rD'),
  };
  return { r0: 0, delta: 0, m: 1, omega: 0, rD: 0, ...P };
}

function anteile() {
  const f = annahme('kaefer-fichtenanteil-hoehenstufe');
  const s = STUFEN.reduce((x, k) => x + f[k], 0);
  return Object.fromEntries(STUFEN.map((k) => [k, f[k] / s]));
}

export function regionKaeferStart(p = null) {
  const P = kaeferParameter(p);
  const e0 = endemisch();
  const f = anteile();
  const stufen = Object.fromEntries(STUFEN.map((k) => [k, {
    H: P.H0 * f[k], H0: P.H0 * f[k], V: e0 * P.H0 * f[k], Lv: 0, gv: null, verluste: [], G: 0,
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
    const gk = witterung ? generationen(witterung, temperaturOffset(k)) : g;
    const G = P.omega * (st.gv ?? gk) + (1 - P.omega) * gk;
    const d = B[k] / st.H0;
    const R = vermehrung(P, S, G, d, dm);
    const X = e0 + R * ((1 - P.m) * d + P.m * dm);
    const a = 1 - Math.exp(-X);
    const Vk = a * st.H;
    const verlust = Math.min(st.H, Vk + L[k]);
    let H = st.H - verlust;
    const verluste = [...st.verluste, verlust];
    let Gw = st.G;
    while (verluste.length > tau) Gw += verluste.shift();
    const zuwachs = Math.max(0, Math.min(Gw, kW * Gw, st.H0 - H));
    H = Math.max(1e-6, H + zuwachs);
    Gw -= zuwachs;
    stufen[k] = { H, H0: st.H0, V: Vk, Lv: L[k], gv: gk, verluste, G: Gw };
    info[k] = {
      a, befallMioM3: Vk, H, H0: st.H0, R, X, generationen: G, gVorjahr: st.gv ?? gk,
      befallDichte: (1 - P.m) * st.V / st.H0 + P.m * dmBefall,
      holzDichte: (1 - P.m) * Bholz[k] / st.H0 + P.m * dmHolz,
      dichte: d,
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
 * Befall in einem Bestand.
 * @param {object} o
 * @param {object[]} o.baeume nach id sortiert
 * @param {Map} o.rest verbleibende Stämme/ha
 * @param {object} o.region Ergebnis der Region für dieses Jahr: { dichteVorjahr, L, S }
 * @param {object} o.witterung normalisiertes Witterungsjahr
 * @param {object} o.kontext { hoehenstufe, temperaturOffset?, nachbarBefall? }
 * @param {object} o.zustand { aVorjahr } Befallsanteil des eigenen befallsfähigen Vorrats im Vorjahr
 * @param {number} o.liegendFichte frisches liegendes Fichtenholz dieses Jahres im Bestand (m³/ha, nach Aufarbeitung)
 * @param {number|null} o.sanierung Anteil befallener Bäume, die vor dem Ausflug entfernt werden (null = Landesmittel)
 */
export function kaeferBestand({ baeume, rest, flaeche, region, witterung, kontext = {}, zustand = {}, liegendFichte = 0,
  sanierung = null, zufall, vol, p = null }) {
  const P = kaeferParameter(p);
  const e0 = endemisch();
  const sRef = annahme('kaefer-sanierung-referenz');
  const kappa = annahme('kaefer-anteil-eigenpopulation');
  const s = sanierung == null ? sRef : begrenze(sanierung, 0, 1);

  let vBefallsfaehig = 0;
  for (const b of baeume) {
    const w = befallsbereitschaft(b);
    if (w > 0) vBefallsfaehig += w * vol(b.art, b.bhd, b.hoehe) * (rest.get(b.id) ?? 0);
  }
  const offset = kontext.temperaturOffset ?? temperaturOffset(kontext.hoehenstufe);
  const gOrt = generationen(witterung, offset);
  const st = region.stufen?.[kontext.hoehenstufe ?? 'planar_kollin'];
  let umgebung; let aUmgebung; let R;
  if (st) {
    // Stand 2: Dichte der eigenen Höhenstufe; Generationen mit Vorjahresgewicht ω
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
  const lEigen = vBefallsfaehig > 0 ? (liegendFichte * annahme('kaefer-sturmholz-brutwert')) / vBefallsfaehig : 0;
  const eigen = ((zustand.aVorjahr ?? aUmgebung) + lEigen) * ((1 - s) / (1 - sRef));
  const X = e0 + R * ((1 - kappa) * umgebung + kappa * eigen);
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
    zustand: { aVorjahr: vBefallsfaehig > 0 ? vBefallen / vBefallsfaehig + e0 : aUmgebung, gVorjahr: gOrt },
  };
}
