// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Schätzt die Parameter des Tageswetter-Generators (tageswetter.js) aus DWD-Tageswerten 1991–2020 und schreibt
// zusatz/tageswetter-dwd/parameter.json. Die Rohdaten (CC BY 4.0) lädt man selbst vom Climate Data Center,
// observations_germany/climate/daily/kl/historical, Stationen 198, 1270, 4464 und 3513, und entpackt sie.
//   node simulation/ereignisse/werkzeug/baue_tageswetter.mjs <Ordner mit produkt_klima_tag_*.txt> [--pruefen]

import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { liesStation } from './dwd_lesen.mjs';
import { GROESSEN, jahresgang } from '../tageswetter.js';
import { erzeugeZufall } from '../../kern/zufall.js';
import { himmelsstrahlung } from '../wasserbilanz.js';

const ZIEL = fileURLToPath(new URL('../zusatz/tageswetter-dwd/parameter.json', import.meta.url));
export const STATIONEN = {
  becken: { kennung: '00198', station: 'Artern', name: 'Thüringer Becken', hoehe_m: 164 },
  huegelland: { kennung: '01270', station: 'Erfurt-Weimar', name: 'Hügelland', hoehe_m: 317 },
  bergland: { kennung: '04464', station: 'Schleiz', name: 'Schiefergebirge', hoehe_m: 501 },
  kammlage: { kennung: '03513', station: 'Neuhaus am Rennweg', name: 'Kammlage Thüringer Wald', hoehe_m: 845 },
};
const [VON, BIS] = [1991, 2020];
const N = GROESSEN.length;
const NASS = GROESSEN.indexOf('nass');
const KNOTEN = [-3.2, -2.5, -2, -1.5, -1, -0.6, -0.3, 0, 0.3, 0.6, 1, 1.5, 2, 2.5, 3.2];
const MENGENKNOTEN = 11;
const TAU = 30; // Gedächtnis des langsamen Anteils (Tage)

const STREU = 80; // Zufallsanteil (Punkte Feuchte) beim Reihen trockener Tage, an Monatssummen und Trockenperioden angepasst
const RHO = Math.exp(-1 / TAU);
const VERZUG = [8, 25]; // Verzüge (Tage), aus denen der langsame Anteil geschätzt wird
const rund = (x, s = 3) => +x.toFixed(s);

/** Verteilungsfunktion der Normalverteilung (Reihe bzw. Kettenbruch genügen hier: numerische Integration). */
function phi(z) {
  const n = 400;
  const h = z / n;
  let s = 0;
  for (let i = 0; i < n; i++) s += Math.exp(-0.5 * ((i + 0.5) * h) ** 2);
  return 0.5 + s * h / Math.sqrt(2 * Math.PI);
}
function phiUmkehr(p) {
  let a = -6; let b = 6;
  for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (phi(m) < p) a = m; else b = m; }
  return (a + b) / 2;
}
const PHI = KNOTEN.map(phi);
const umkehrTafel = Array.from({ length: 2001 }, (_, i) => phiUmkehr(Math.min(0.9999, Math.max(0.0001, i / 2000))));
const zVonRang = (p) => { const x = p * 2000; const i = Math.min(1999, Math.floor(x)); return umkehrTafel[i] + (x - i) * (umkehrTafel[i + 1] - umkehrTafel[i]); };

function quantil(sortiert, p) {
  const x = Math.min(1, Math.max(0, p)) * (sortiert.length - 1);
  const i = Math.floor(x);
  return i + 1 < sortiert.length ? sortiert[i] + (x - i) * (sortiert[i + 1] - sortiert[i]) : sortiert[i];
}

// kleine Matrizenrechnung
const mal = (A, B) => A.map((r) => B[0].map((_, j) => r.reduce((s, x, k) => s + x * B[k][j], 0)));
const T = (A) => A[0].map((_, j) => A.map((r) => r[j]));
const lin = (A, B, f) => A.map((r, i) => r.map((x, j) => x + f * B[i][j]));
function loese(A, B) { // A X = B
  const n = A.length;
  const M = A.map((r, i) => [...r, ...B[i]]);
  for (let i = 0; i < n; i++) {
    let p = i;
    for (let k = i + 1; k < n; k++) if (Math.abs(M[k][i]) > Math.abs(M[p][i])) p = k;
    [M[i], M[p]] = [M[p], M[i]];
    for (let k = 0; k < n; k++) if (k !== i) { const f = M[k][i] / M[i][i]; for (let j = i; j < M[k].length; j++) M[k][j] -= f * M[i][j]; }
  }
  return M.map((r, i) => r.slice(n).map((x) => x / r[i]));
}
/** Nächste positiv definite Matrix: Eigenwerte (Jacobi) nach unten begrenzt. */
function positiv(A, min = 1e-3) {
  const n = A.length;
  let D = A.map((r, i) => r.map((x, j) => (x + A[j][i]) / 2));
  let V = A.map((_, i) => A.map((__, j) => +(i === j)));
  for (let s = 0; s < 60; s++) for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
    if (Math.abs(D[p][q]) < 1e-12) continue;
    const t = 0.5 * Math.atan2(2 * D[p][q], D[q][q] - D[p][p]);
    const c = Math.cos(t); const si = Math.sin(t);
    const G = A.map((_, i) => A.map((__, j) => +(i === j)));
    G[p][p] = c; G[q][q] = c; G[p][q] = si; G[q][p] = -si;
    D = mal(T(G), mal(D, G)); V = mal(V, G);
  }
  const L = D.map((r, i) => r.map((_, j) => (i === j ? Math.max(min, D[i][i]) : 0)));
  return mal(V, mal(L, T(V)));
}
function cholesky(A) {
  const n = A.length;
  const L = A.map(() => Array(n).fill(0));
  for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) {
    let s = A[i][j];
    for (let k = 0; k < j; k++) s -= L[i][k] * L[j][k];
    L[i][j] = i === j ? Math.sqrt(Math.max(1e-9, s)) : s / L[j][j];
  }
  return L;
}

function schaetze(ordner, S) {
  const roh = liesStation(ordner, S.kennung).filter((d) => d.jahr >= VON - 1 && d.jahr <= BIS);
  // Jahresgang des Tagesmittels: Mittel und zwei Oberschwingungen (kleinste Quadrate)
  const gut = roh.filter((d) => d.jahr >= VON && d.tmittel != null);
  const X = gut.map((d) => { const w = 2 * Math.PI * (d.tag - 0.5) / 365.25; return [1, Math.cos(w), Math.sin(w), Math.cos(2 * w), Math.sin(2 * w)]; });
  const XtX = X[0].map((_, i) => X[0].map((__, j) => X.reduce((s, r) => s + r[i] * r[j], 0)));
  const gang = loese(XtX, X[0].map((_, i) => [X.reduce((s, r, k) => s + r[i] * gut[k].tmittel, 0)])).map((r) => rund(r[0], 4));

  const zufall = erzeugeZufall(1);
  const tage = roh.filter((d) => d.jahr >= VON).map((d) => {
    const w = {
      tmittel: d.tmittel == null ? null : d.tmittel - jahresgang(gang, d.tag),
      auf: d.tmax == null || d.tmittel == null ? null : Math.max(0, d.tmax - d.tmittel),
      ab: d.tmin == null || d.tmittel == null ? null : Math.max(0, d.tmittel - d.tmin),
      nass: d.niederschlag, sonne: d.sonne == null ? null : Math.min(1, d.sonne / himmelsstrahlung(d.tag).tageslaenge),
      feuchte: d.feuchte, wind: d.wind, boe: d.boe,
    };
    return { ...d, w, streu: zufall() - 0.5, z: Array(N).fill(null) };
  });
  const quantile = Object.fromEntries(GROESSEN.filter((g) => g !== 'nass').map((g) => [g, []]));
  const nass = [];
  for (let m = 1; m <= 12; m++) {
    const M = tage.filter((d) => d.monat === m);
    for (let i = 0; i < N; i++) {
      const g = GROESSEN[i];
      const da = M.filter((d) => d.w[g] != null);
      // trockene Tage untereinander nach Feuchte mit Zufallsanteil reihen: So wird die Hilfsgröße der Nässe stetig,
      // ohne dass die Erhaltungsneigung der Feuchte Trockenperioden und Monatssummen übertreibt
      const schluessel = (d) => (i === NASS ? d.w.nass + ((d.w.feuchte ?? 75) + STREU * d.streu) * 1e-5 : d.w[g]);
      const s = [...da].sort((a, b) => schluessel(a) - schluessel(b));
      s.forEach((d, k) => { d.z[i] = zVonRang((k + 0.5) / s.length); });
      if (i === NASS) {
        const trocken = s.filter((d) => d.w.nass <= 0).length;
        const schwelle = zVonRang(trocken / s.length);
        const mm = s.slice(trocken).map((d) => d.w.nass);
        const menge = [];
        for (let k = 0; k < MENGENKNOTEN; k++) {
          const z = schwelle + (KNOTEN.at(-1) - schwelle) * k / (MENGENKNOTEN - 1);
          menge.push(rund(Math.log(quantil(mm, (phi(z) * s.length - trocken) / (s.length - trocken))), 3));
        }
        // Mittel treffen: logarithmisch zwischen den Knoten gerechnet fehlen sonst einige Prozent der Menge
        const soll = mm.reduce((a, b) => a + b, 0) / s.length;
        let ist = 0;
        for (let z = schwelle + 0.005; z < 4.5; z += 0.01) {
          const x = Math.min(MENGENKNOTEN - 1, (z - schwelle) / (KNOTEN.at(-1) - schwelle) * (MENGENKNOTEN - 1));
          const i0 = Math.min(MENGENKNOTEN - 2, Math.floor(x));
          ist += Math.exp(menge[i0] + (x - i0) * (menge[i0 + 1] - menge[i0])) * Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI) * 0.01;
        }
        menge.forEach((v, k) => { menge[k] = rund(v + Math.log(soll / ist)); });
        nass.push({ schwelle: rund(schwelle), menge });
      } else {
        const v = s.map((d) => d.w[g]);
        quantile[g].push(PHI.map((p) => rund(quantil(v, (p * v.length - 0.5) / (v.length - 1)), g === 'sonne' ? 3 : 2)));
      }
    }
  }
  // Zusammenhang je Jahreszeit
  const zeit = [0, 0, 1, 1, 1, 2, 2, 2, 3, 3, 3, 0];
  const cov = (q, k) => {
    const C = Array.from({ length: N }, () => Array(N).fill(0));
    const n = Array.from({ length: N }, () => Array(N).fill(0));
    for (let t = k; t < tage.length; t++) {
      if (zeit[tage[t].monat - 1] !== q) continue;
      const a = tage[t].z; const b = tage[t - k].z;
      for (let i = 0; i < N; i++) if (a[i] != null) for (let j = 0; j < N; j++) if (b[j] != null) { C[i][j] += a[i] * b[j]; n[i][j]++; }
    }
    return C.map((r, i) => r.map((x, j) => x / Math.max(1, n[i][j])));
  };
  const zusammenhang = [0, 1, 2, 3].map((q) => {
    const C0 = cov(q, 0);
    const C1 = cov(q, 1);
    let Sl = C0.map((r) => r.map(() => 0));
    let gewicht = 0;
    for (let k = VERZUG[0]; k <= VERZUG[1]; k++) { const C = cov(q, k); const f = RHO ** k; Sl = lin(Sl, lin(C, T(C), 1).map((r) => r.map((x) => x / 2)), f); gewicht += f * f; }
    Sl = positiv(Sl.map((r) => r.map((x) => x / gewicht)), 0.005);
    const F0 = positiv(lin(C0, Sl, -1), 0.02);
    const F1 = lin(C1, Sl, -RHO);
    const A = T(loese(F0, T(F1)));
    // Stabilität: größter Betrag der Eigenwerte (Potenzverfahren) muss klar unter 1 liegen
    let P = A; for (let k = 0; k < 6; k++) P = mal(P, P);
    const radius = Math.sqrt(P.flat().reduce((x, y) => x + y * y, 0)) ** (1 / 64);
    if (!(radius < 0.96)) throw new Error(`${S.station}, Jahreszeit ${q}: Erhaltungsneigung nicht stabil (${radius})`);
    const Q = positiv(lin(F0, mal(A, mal(F0, T(A))), -1), 0.002);
    const I = [0, NASS];
    const SII = I.map((i) => I.map((j) => Sl[i][j]));
    const mit = T(loese(SII, T(Sl.map((r) => I.map((j) => r[j])))));
    const rm = (M) => M.map((r) => r.map((x) => rund(x)));
    return { erhaltung: rm(A), anstoss: rm(cholesky(Q)), langsam: rm(cholesky(Sl)), ...(q === 2 ? { mitziehen: rm(mit) } : {}) };
  });
  const sommer = tage.filter((d) => d.monat >= 6 && d.monat <= 8);
  const mittel = (f) => { const v = sommer.map(f).filter((x) => x != null); return v.reduce((a, b) => a + b, 0) / v.length; };
  return {
    name: S.name, station: S.station, hoehe_m: S.hoehe_m, jahresgang: gang,
    sommer: { temperatur: rund(mittel((d) => d.tmittel), 2), niederschlag: rund(mittel((d) => d.niederschlag) * 92, 1) },
    quantile, nass, zusammenhang,
  };
}

export function baueParameter(ordner) {
  return {
    _hinweis: 'Erzeugt von werkzeug/baue_tageswetter.mjs; nicht von Hand ändern. Verdichtete eigene Auswertung, keine Messwerte einzelner Tage.',
    _quelle: 'Datenbasis: Deutscher Wetterdienst, Climate Data Center, Tägliche Stationsbeobachtungen (KL) v24.3, 1991–2020, eigene Auswertung (Quantile, Zusammenhänge)',
    _lizenz: 'CC BY 4.0',
    zeitraum: [VON, BIS], knoten: KNOTEN, rho: rund(RHO, 5),
    regionen: Object.fromEntries(Object.entries(STATIONEN).map(([k, S]) => [k, schaetze(ordner, S)])),
  };
}

/** Kompakte, lesbare Ausgabe: kurze Zahlenreihen in einer Zeile. */
function text(x) {
  return `${JSON.stringify(x, null, 1).replace(/\[\s+((?:-?[\d.e-]+,?\s*)+)\]/g, (_, s) => `[${s.trim().replace(/\s+/g, ' ')}]`)}\n`;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const ordner = process.argv.slice(2).find((a) => !a.startsWith('--'));
  if (!ordner) { console.error('Ordner mit den DWD-Produktdateien angeben'); process.exit(2); }
  const t = text(baueParameter(ordner));
  if (process.argv.includes('--pruefen')) {
    if (fs.readFileSync(ZIEL, 'utf8') !== t) { console.error('parameter.json ist nicht aktuell'); process.exit(1); }
    console.log('parameter.json ist aktuell');
  } else { fs.writeFileSync(ZIEL, t); console.log(`parameter.json geschrieben (${Math.round(t.length / 1024)} kB)`); }
}
