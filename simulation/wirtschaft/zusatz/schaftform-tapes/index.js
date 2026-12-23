// SPDX-License-Identifier: AGPL-3.0-only AND BSD-2-Clause
// Copyright (C) 2026 Tom Bombadil
// Copyright (C) 2025 Forstliche Versuchs- und Forschungsanstalt Baden-Württemberg (Parameter und Rechenregeln aus TapeS)
//
// Zusatzmodul Schaftform, Rinde und Derbholz nach TapeS 0.14.1 (FVA Baden-Württemberg, BSD-2-Clause; HERKUNFT.md).
//
// Eigener Code nach der veröffentlichten Gleichung (Kublin, Breidenbach, Kändler 2013, doi 10.1007/s10342-013-0715-0):
//
//   d(x) = X(x)·β + Z(x)·b,   x = h/H,   X, Z kubische B-Spline-Basen (letzte Funktion entfällt, damit d(1) = 0)
//   b    = K·Zm'·V⁻¹·(dm − Xm·β),   V = Zm·K·Zm' + σ²·I            (bestes lineares unverzerrtes Schätzverfahren)
//
// mit den gemessenen Durchmessern dm (hier nur der BHD in 1,3 m). Die B-Splines sind nach der Lehrbuchformel (Cox und
// de Boor) je Knotenabschnitt als Polynome ausgeschrieben; das macht d(h), Volumen und Umkehrung schnell und genau.
// Aus TapeS (BSD-2) stammen die Parameter und drei Rechenregeln: Artzuordnung, Rindengleichung je Stammdrittel,
// zusätzlicher Stützdurchmesser bei 1 % der Höhe, wenn die Kurve am Stammfuß sonst nach oben dicker würde; dazu die
// Volumenregel (2-m-Abschnitte mit Mittendurchmesser, Erwartungswert von d² = d² + Varianz der Schätzung).

import P from './parameter.json' with { type: 'json' };

export const NAME = 'schaftform-tapes';
export const FASSUNG = 'TapeS 0.14.1';
export const LIZENZ = 'BSD-2-Clause';

const DERBHOLZGRENZE_CM = 7;
const BRUSTHOEHE_M = 1.3;
const ABSCHNITT_M = 2; // Länge der Volumenabschnitte (Vorgabe in TapeS::tprVolume)

// ---------------------------------------------------------------- Polynome (Koeffizienten aufsteigend)

function pMal(a, b) {
  const r = new Array(a.length + b.length - 1).fill(0);
  for (let i = 0; i < a.length; i++) for (let j = 0; j < b.length; j++) r[i + j] += a[i] * b[j];
  return r;
}

function pPlus(a, b, f = 1) {
  const r = new Array(Math.max(a.length, b.length)).fill(0);
  for (let i = 0; i < a.length; i++) r[i] += a[i];
  for (let i = 0; i < b.length; i++) r[i] += f * b[i];
  return r;
}

function wert(p, x) {
  let s = 0;
  for (let i = p.length - 1; i >= 0; i--) s = s * x + p[i];
  return s;
}

/** B-Spline-Basis (Cox und de Boor) der Ordnung `ord` als Polynome im Abschnitt [u, v]; letzte Funktion entfällt. */
function basisPolynome(innen, ord, u, v) {
  const kn = [...Array(ord - 1).fill(innen[0]), ...innen, ...Array(ord - 1).fill(innen[innen.length - 1])];
  const mitte = (u + v) / 2;
  let N = [];
  for (let i = 0; i < kn.length - 1; i++) N.push(mitte >= kn[i] && mitte < kn[i + 1] ? [1] : [0]);
  for (let k = 2; k <= ord; k++) {
    const M = [];
    for (let i = 0; i < kn.length - k; i++) {
      const a = kn[i + k - 1] - kn[i];
      const c = kn[i + k] - kn[i + 1];
      let s = [0];
      if (a > 0) s = pPlus(s, pMal([-kn[i] / a, 1 / a], N[i]));
      if (c > 0) s = pPlus(s, pMal([kn[i + k] / c, -1 / c], N[i + 1]));
      M.push(s);
    }
    N = M;
  }
  return N.slice(0, N.length - 1);
}

/** Quadratische Form a·M·a' aus Polynomvektoren als Polynom. */
function formPolynom(a, M) {
  let s = [0];
  for (let i = 0; i < a.length; i++) for (let j = 0; j < a.length; j++) s = pPlus(s, pMal(a[i], a[j]), M[i][j]);
  return s;
}

/** Modell je Schaftform vorbereitet: Abschnitte zwischen den Knoten mit allen Polynomen. */
function bereiteVor(m) {
  const grenzen = [...new Set([...m.knoten_x, ...m.knoten_z])].sort((a, b) => a - b);
  const abschnitte = [];
  for (let i = 0; i < grenzen.length - 1; i++) {
    const [von, bis] = [grenzen[i], grenzen[i + 1]];
    const X = basisPolynome(m.knoten_x, m.ordnung, von, bis);
    const Z = basisPolynome(m.knoten_z, m.ordnung, von, bis);
    let fest = [0];
    X.forEach((p, j) => { fest = pPlus(fest, p, m.b_fest[j]); });
    abschnitte.push({ von, bis, X, Z, fest, varFest: formPolynom(X, m.kov_fest), varZufall: formPolynom(Z, m.kov_zufall) });
  }
  return { ...m, abschnitte };
}

const MODELLE = new Map(Object.entries(P.modelle).map(([k, m]) => [Number(k), bereiteVor(m)]));

/** Arten des Zusatzmoduls (Artengruppen des Simulationskerns, dazu Roteiche). */
export const ARTEN = Object.keys(P.arten);

function artEintrag(art) {
  const a = P.arten[art];
  if (!a) throw new Error(`Zusatzmodul ${NAME}: Baumart „${art}“ ist nicht zugeordnet (erlaubt: ${ARTEN.join(', ')}).`);
  return a;
}

function abschnittBei(M, x) {
  const A = M.abschnitte;
  for (let i = 0; i < A.length - 1; i++) if (x < A[i].bis) return A[i];
  return A[A.length - 1];
}

// ---------------------------------------------------------------- Kurve eines Baums

const mal = (M, z) => M.map((zeile) => zeile.reduce((s, v, i) => s + v * z[i], 0));

/** Summe f[i]·P[i] kubischer Polynome (Koeffizienten aufsteigend, Länge 4). */
function summeKubisch(P4, f, start = null) {
  let [c0, c1, c2, c3] = start ?? [0, 0, 0, 0];
  for (let i = 0; i < P4.length; i++) {
    const p = P4[i];
    const g = f[i];
    c0 += g * p[0];
    c1 += g * p[1];
    c2 += g * p[2];
    c3 += g * p[3];
  }
  return [c0, c1, c2, c3];
}

/** Größen eines Messorts x, die nicht vom gemessenen Durchmesser abhängen. */
function messort(M, x) {
  const A = abschnittBei(M, x);
  const Xm = A.X.map((p) => wert(p, x));
  const Zm = A.Z.map((p) => wert(p, x));
  return { Xm, Zm, kz: mal(M.kov_zufall, Zm), mittel: wert(A.fest, x) };
}

/**
 * Schaftkurve zu gemessenen Durchmessern d in den Messorten: Polynome d(x) je Abschnitt und, was die Varianz braucht.
 * Ein oder zwei Messwerte (V ist dann eine 1×1- oder 2×2-Matrix).
 */
function kurve(M, H, orte, d) {
  const n = orte.length;
  const V = [];
  for (let i = 0; i < n; i++) {
    V.push([]);
    for (let j = 0; j < n; j++) {
      let v = i === j ? M.residualvarianz : 0;
      for (let q = 0; q < orte[i].Zm.length; q++) v += orte[i].Zm[q] * orte[j].kz[q];
      V[i].push(v);
    }
  }
  let Vi;
  if (n === 1) Vi = [[1 / V[0][0]]];
  else {
    const det = V[0][0] * V[1][1] - V[0][1] * V[1][0];
    Vi = [[V[1][1] / det, -V[0][1] / det], [-V[1][0] / det, V[0][0] / det]];
  }
  const g = mal(Vi, orte.map((o, i) => d[i] - o.mittel));
  const b = orte[0].kz.map((_, q) => orte.reduce((s, o, i) => s + o.kz[q] * g[i], 0));
  return { M, H, orte, V, Vi, poly: M.abschnitte.map((A) => summeKubisch(A.Z, b, A.fest)) };
}

/** Durchmesser in cm mit Rinde bei relativer Höhe x. */
function dRel(k, x) {
  const A = k.M.abschnitte;
  let i = 0;
  while (i < A.length - 1 && x >= A[i].bis) i++;
  const p = k.poly[i];
  return ((p[3] * x + p[2]) * x + p[1]) * x + p[0];
}

/**
 * Varianz der geschätzten Schaftkurve (Mittelwert) als Funktion (Abschnitt, x):
 *   C = Z·K·Zm'·V⁻¹,   var = Z·K·Z' − C·V·C' + (X − C·Xm)·F·(X − C·Xm)'      (F = Kovarianz der festen Koeffizienten)
 * Ausmultipliziert; die nur von x abhängigen Teile sind je Modell vorbereitet.
 */
function varianz(k) {
  const { M, orte, V, Vi } = k;
  const n = orte.length;
  const FX = orte.map((o) => mal(M.kov_fest, o.Xm));
  const G = orte.map((o) => FX.map((f) => o.Xm.reduce((s, v, i) => s + v * f[i], 0)));
  const teile = M.abschnitte.map(() => null);
  return (a, x) => {
    const A = M.abschnitte[a];
    teile[a] ??= { zk: orte.map((o) => summeKubisch(A.Z, o.kz)), xf: FX.map((f) => summeKubisch(A.X, f)) };
    const t = teile[a];
    const z0 = wert(t.zk[0], x);
    const z1 = n > 1 ? wert(t.zk[1], x) : 0;
    let v = wert(A.varZufall, x) + wert(A.varFest, x);
    for (let i = 0; i < n; i++) {
      const ci = z0 * Vi[0][i] + (n > 1 ? z1 * Vi[1][i] : 0);
      v -= 2 * ci * wert(t.xf[i], x);
      for (let j = 0; j < n; j++) v += ci * (z0 * Vi[0][j] + (n > 1 ? z1 * Vi[1][j] : 0)) * (G[i][j] - V[i][j]);
    }
    return v;
  };
}

/** Kurve eines Baums mit BHD (cm) und Höhe (m); bei nach oben dicker werdendem Stammfuß mit Stützdurchmesser. */
function kurveFuer(M, bhd, H) {
  const brusthoehe = messort(M, BRUSTHOEHE_M / H);
  const k = kurve(M, H, [brusthoehe], [bhd]);
  let vor = Infinity;
  let faellt = true;
  for (let i = 0; i <= 30; i++) {
    const d = dRel(k, i * 0.01);
    if (d > vor) { faellt = false; break; }
    vor = d;
  }
  if (faellt) return k;
  const d5 = dRel(k, 0.05);
  return kurve(M, H, [messort(M, 0.01), brusthoehe], [d5 * M.stuetz_verhaeltnis_1_zu_5_prozent, bhd]);
}

/** Höhe (m), in der der Schaft den Durchmesser d (cm mit Rinde) hat; 0, wenn er überall dünner ist. */
function hoeheBei(k, d) {
  if (d <= 0) return k.H;
  const A = k.M.abschnitte;
  if (dRel(k, 0) <= d) {
    // Der Schaft kann am Fuß dünner sein als etwas darüber; dann zählt die obere Schnittstelle.
    let ueber = false;
    for (let i = 1; i <= 30 && !ueber; i++) ueber = dRel(k, i * 0.01) > d;
    if (!ueber) return 0;
  }
  let i = A.length - 1;
  while (i > 0 && dRel(k, A[i].von) <= d) i--;
  let lo = i === 0 && dRel(k, 0) <= d ? 0.01 : A[i].von;
  let hi = A[i].bis;
  const p = k.poly[i];
  if (i === 0) while (wert(p, lo) <= d) lo += 0.01;
  for (let s = 0; s < 45; s++) {
    const m = (lo + hi) / 2;
    if (wert(p, m) > d) lo = m;
    else hi = m;
  }
  return ((lo + hi) / 2) * k.H;
}

/** Derbholz (m³ mit Rinde, ab Boden bis 7 cm) nach der Volumenregel von TapeS. */
function derbholz(k) {
  const h7 = hoeheBei(k, DERBHOLZGRENZE_CM);
  if (!(h7 > 0)) return 0;
  const varianzBei = varianz(k);
  const A = k.M.abschnitte;
  const n = Math.floor(h7 / ABSCHNITT_M);
  let v = 0;
  for (let i = 0; i <= n; i++) {
    const u = i * ABSCHNITT_M;
    const l = Math.min(ABSCHNITT_M, h7 - u);
    if (!(l > 0)) continue;
    const x = (u + l / 2) / k.H;
    let a = 0;
    while (a < A.length - 1 && x >= A[a].bis) a++;
    v += (wert(k.poly[a], x) ** 2 + varianzBei(a, x)) * l;
  }
  return (Math.PI / 4) * 1e-4 * v;
}

/** Volumen (m³ mit Rinde) zwischen zwei Höhen als genaues Integral über d² (ohne Varianzglied). */
function abschnittsvolumen(k, h1, h2) {
  const A = k.M.abschnitte;
  const [a, b] = [Math.max(0, h1) / k.H, Math.min(k.H, h2) / k.H];
  let s = 0;
  for (let i = 0; i < A.length; i++) {
    const [u, v] = [Math.max(a, A[i].von), Math.min(b, A[i].bis)];
    if (!(v > u)) continue;
    if (!k.stamm) k.stamm = k.poly.map((p) => [0, ...pMal(p, p).map((c, j) => c / (j + 1))]);
    s += wert(k.stamm[i], v) - wert(k.stamm[i], u);
  }
  return (Math.PI / 4) * 1e-4 * s * k.H;
}

/** Doppelte Rindenstärke (cm) nach den Rindengleichungen je Stammabschnitt (untere 30 %, mittlere 30 %, obere 40 %). */
function rinde(gleichung, dmr, x) {
  const oben = 1 - x;
  const [a, b, c] = P.rinde[gleichung][oben <= 0.4 ? 2 : oben <= 0.7 ? 1 : 0];
  return Math.min(Math.max(0, 0.1 * (a + b * dmr + c * dmr * dmr)), Math.max(0, dmr));
}

/**
 * Schaftform eines Baums.
 * @param {string} art Artengruppe des Kerns (fichte, tanne, douglasie, kiefer, laerche, buche, eiche, alh, aln) oder roteiche
 * @param {number} bhd_cm Brusthöhendurchmesser mit Rinde (cm)
 * @param {number} hoehe_m Baumhöhe (m), über 1,3
 * @returns {{ durchmesser: (h_m: number) => number, rinde: (h_m: number) => number, hoeheBei: (d_cm: number) => number,
 *   volumen: (h1_m: number, h2_m: number) => number, derbholz_m3: number, modell: string }}
 *   durchmesser mit Rinde (cm), rinde = doppelte Rindenstärke (cm), hoeheBei = Höhe (m) eines Durchmessers mit Rinde,
 *   volumen = Abschnitt mit Rinde (m³), derbholz_m3 = ab Boden bis 7 cm mit Rinde.
 */
export function schaftform(art, bhd_cm, hoehe_m) {
  const a = artEintrag(art);
  if (!(bhd_cm > 0)) throw new Error(`Zusatzmodul ${NAME}: BHD ${bhd_cm} cm ist nicht positiv.`);
  if (!(hoehe_m > BRUSTHOEHE_M)) throw new Error(`Zusatzmodul ${NAME}: Höhe ${hoehe_m} m muss über 1,3 m liegen.`);
  const k = kurveFuer(MODELLE.get(a.schaftmodell), bhd_cm, hoehe_m);
  const d = (h) => (h >= hoehe_m ? 0 : Math.max(0, dRel(k, Math.max(0, h) / hoehe_m)));
  let vD = null;
  return {
    durchmesser: d,
    rinde: (h) => rinde(a.rindengleichung, d(h), Math.max(0, h) / hoehe_m),
    hoeheBei: (dx) => hoeheBei(k, dx),
    volumen: (h1, h2) => abschnittsvolumen(k, h1, h2),
    get derbholz_m3() {
      vD ??= derbholz(k);
      return vD;
    },
    modell: FASSUNG,
  };
}

/** Derbholzvolumen (m³ mit Rinde) eines Stamms, Baum für Baum gerechnet (Bezug für das Raster). */
export function derbholzvolumenGenau(art, bhd_cm, hoehe_m) {
  if (bhd_cm < DERBHOLZGRENZE_CM || hoehe_m <= BRUSTHOEHE_M) return 0;
  return derbholz(kurveFuer(MODELLE.get(artEintrag(art).schaftmodell), bhd_cm, hoehe_m));
}

// Raster für den Simulationskern, der das Volumen vieler Bäume in jedem Jahr braucht: Formzahl V/(BHD²·H) an Stützstellen,
// dazwischen in BHD und Höhe linear. Stützstellen werden erst bei Bedarf gerechnet; das Ergebnis hängt nicht von der
// Reihenfolge ab. Außerhalb des Rasters und neben der Brusthöhe wird genau gerechnet.
const RASTER = { bhd: 0.5, hoehe: 0.5, bhdMax: 160, hoeheMax: 60 };
const NH = RASTER.hoeheMax / RASTER.hoehe + 1;
const raster = new Map();

function stuetzstelle(feld, art, i, j) {
  const q = i * NH + j;
  let f = feld[q];
  if (f !== f) {
    const d = i * RASTER.bhd;
    const h = j * RASTER.hoehe;
    f = derbholzvolumenGenau(art, d, h) / (d * d * h);
    feld[q] = f;
  }
  return f;
}

/** Derbholzvolumen (m³ mit Rinde) eines Stamms aus dem Raster; gleiche Signatur wie volumen() des Simulationskerns. */
export function derbholzvolumen(art, bhd_cm, hoehe_m) {
  if (bhd_cm < DERBHOLZGRENZE_CM || hoehe_m <= BRUSTHOEHE_M) return 0;
  const x = bhd_cm / RASTER.bhd;
  const y = hoehe_m / RASTER.hoehe;
  const i = Math.floor(x);
  const j = Math.floor(y);
  if (j * RASTER.hoehe <= BRUSTHOEHE_M || bhd_cm >= RASTER.bhdMax || hoehe_m >= RASTER.hoeheMax) return derbholzvolumenGenau(art, bhd_cm, hoehe_m);
  let feld = raster.get(art);
  if (!feld) {
    artEintrag(art);
    feld = new Float64Array((RASTER.bhdMax / RASTER.bhd + 1) * NH).fill(NaN);
    raster.set(art, feld);
  }
  const a = x - i;
  const b = y - j;
  const unten = (1 - b) * stuetzstelle(feld, art, i, j) + b * stuetzstelle(feld, art, i, j + 1);
  const oben = (1 - b) * stuetzstelle(feld, art, i + 1, j) + b * stuetzstelle(feld, art, i + 1, j + 1);
  return ((1 - a) * unten + a * oben) * bhd_cm * bhd_cm * hoehe_m;
}
