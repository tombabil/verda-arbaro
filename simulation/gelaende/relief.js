// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Geländegrößen aus einem Höhenraster (reine Funktionen, eigene Umsetzung der beschriebenen Verfahren):
//   - Neigung und Exposition nach Horn (gewichtete 3×3-Differenzen),
//   - Expositionsklasse nach der Kartierregel (Sonnhang, Schatthang, eben),
//   - topographischer Lageindex (TPI) und Hangposition nach Weiss,
//   - Horizontwinkel und Topex,
//   - Senkenfüllung (Priority-Flood mit kleinem Gefälle), Senkentiefe, Kaltluftlage,
//   - Feuchteindex (TWI) mit Mehrfach-Fließrichtungen, nur als Rangfolge.
// Rasterformat siehe raster.js. Grad: Neigung 0–90, Exposition 0–360 (0 = Nord, 90 = Ost), NaN = eben/keine Angabe.

import { pruefeRaster, statistik } from './raster.js';
import { wert, spanne, annahme } from './zahlen.js';

const GRAD = 180 / Math.PI;
const RAD = Math.PI / 180;

// ---------------------------------------------------------------------------------------------------------------
// Neigung und Exposition (Horn)

/**
 * Neigung (Grad) und Exposition (Grad, Richtung des stärksten Gefälles, 0 = Nord, im Uhrzeigersinn) nach Horn.
 * Am Rand werden einseitige Differenzen über die tatsächlich vorhandenen Nachbarn genommen (für Ebenen exakt).
 * Fehlt ein Nachbar (NaN), ist das Ergebnis NaN. Die Exposition ist NaN, wenn die Neigung höchstens
 * `ebenBis` Grad beträgt (Standard sr-ebene-max-neigung, 3°).
 * Zusätzlich: dzdx (Ost) und dzdy (Nord) als Steigungen (m/m).
 */
export function neigungExposition(r, { ebenBis = wert('sr-ebene-max-neigung') } = {}) {
  pruefeRaster(r);
  const { breite: B, hoehe: H, zelle_m: d, werte: z } = r;
  const n = B * H;
  const neigung = new Float32Array(n), exposition = new Float32Array(n);
  const dzdxA = new Float32Array(n), dzdyA = new Float32Array(n);
  for (let j = 0; j < H; j++) {
    const jn = Math.max(0, j - 1), js = Math.min(H - 1, j + 1); // Nord-, Südzeile
    for (let i = 0; i < B; i++) {
      const iw = Math.max(0, i - 1), io = Math.min(B - 1, i + 1); // West-, Ostspalte
      const a = z[jn * B + iw], b = z[jn * B + i], c = z[jn * B + io];
      const dd = z[j * B + iw], f = z[j * B + io];
      const g = z[js * B + iw], h = z[js * B + i], k = z[js * B + io];
      const p = j * B + i;
      if (!(a === a && b === b && c === c && dd === dd && f === f && g === g && h === h && k === k) || io === iw || js === jn) {
        neigung[p] = exposition[p] = dzdxA[p] = dzdyA[p] = NaN;
        continue;
      }
      // Gewichte 1-2-1 (Horn); Abstand über die tatsächlich verwendeten Spalten bzw. Zeilen
      const dzdx = ((c + 2 * f + k) - (a + 2 * dd + g)) / (4 * (io - iw) * d);
      const dzdy = ((a + 2 * b + c) - (g + 2 * h + k)) / (4 * (js - jn) * d); // Nord minus Süd
      const s = Math.atan(Math.hypot(dzdx, dzdy)) * GRAD;
      neigung[p] = s;
      dzdxA[p] = dzdx;
      dzdyA[p] = dzdy;
      if (s <= ebenBis) exposition[p] = NaN;
      else {
        let e = Math.atan2(-dzdx, -dzdy) * GRAD; // Gefällerichtung (Ost, Nord) als Azimut
        if (e < 0) e += 360;
        exposition[p] = e >= 360 ? 0 : e;
      }
    }
  }
  return { neigung, exposition, dzdx: dzdxA, dzdy: dzdyA };
}

// ---------------------------------------------------------------------------------------------------------------
// Expositionsklasse

export const EXPOSITIONSKLASSEN = ['eben', 'schatthang', 'sonnhang']; // Code 0, 1, 2

/** Expositionsklasse einer Zelle: 'eben' bis sr-ebene-max-neigung, 'sonnhang' im Bereich sr-sonnhang-azimut, sonst 'schatthang'. */
export function expositionsklasse(neigungGrad, expositionGrad) {
  if (!(neigungGrad === neigungGrad)) return null;
  if (neigungGrad <= wert('sr-ebene-max-neigung') || !(expositionGrad === expositionGrad)) return 'eben';
  const [von, bis] = spanneSonnhang();
  return expositionGrad >= von && expositionGrad < bis ? 'sonnhang' : 'schatthang';
}

function spanneSonnhang() { return spanne('sr-sonnhang-azimut'); }

/** Expositionsklassen als Uint8-Raster (Codes nach EXPOSITIONSKLASSEN, 255 = keine Angabe). */
export function expositionsklassen(neigung, exposition) {
  const out = new Uint8Array(neigung.length);
  const eben = wert('sr-ebene-max-neigung');
  const [von, bis] = spanneSonnhang();
  for (let p = 0; p < neigung.length; p++) {
    const s = neigung[p], e = exposition[p];
    if (!(s === s)) out[p] = 255;
    else if (s <= eben || !(e === e)) out[p] = 0;
    else out[p] = e >= von && e < bis ? 2 : 1;
  }
  return out;
}

// ---------------------------------------------------------------------------------------------------------------
// Topographischer Lageindex (TPI) und Hangposition nach Weiss

/**
 * TPI = Höhe minus mittlere Höhe im Kreis mit Radius radius_m (Zellmitten innerhalb des Kreises, die Zelle selbst
 * eingeschlossen). Am Rand zählt nur der Teil des Kreises im Raster; NaN-Zellen zählen nicht.
 */
export function tpi(r, radius_m) {
  pruefeRaster(r);
  const { breite: B, hoehe: H, zelle_m: d, werte: z } = r;
  const R = Math.max(1, Math.round(radius_m / d));
  // Zeilenweise Präfixsummen der Werte und der gültigen Zellen
  const S = new Float64Array(H * (B + 1)), N = new Float64Array(H * (B + 1));
  for (let j = 0; j < H; j++) {
    let s = 0, n = 0;
    for (let i = 0; i < B; i++) {
      const v = z[j * B + i];
      if (v === v) { s += v; n++; }
      S[j * (B + 1) + i + 1] = s;
      N[j * (B + 1) + i + 1] = n;
    }
  }
  const halb = new Int32Array(R + 1);
  for (let dy = 0; dy <= R; dy++) halb[dy] = Math.floor(Math.sqrt(R * R - dy * dy));
  const out = new Float32Array(B * H);
  for (let j = 0; j < H; j++) {
    for (let i = 0; i < B; i++) {
      const v = z[j * B + i];
      if (!(v === v)) { out[j * B + i] = NaN; continue; }
      let s = 0, n = 0;
      const j0 = Math.max(0, j - R), j1 = Math.min(H - 1, j + R);
      for (let jj = j0; jj <= j1; jj++) {
        const w = halb[Math.abs(jj - j)];
        const a = Math.max(0, i - w), b = Math.min(B - 1, i + w);
        const o = jj * (B + 1);
        s += S[o + b + 1] - S[o + a];
        n += N[o + b + 1] - N[o + a];
      }
      out[j * B + i] = v - s / n;
    }
  }
  return out;
}

/** Standardisiert ein Feld über alle gültigen Zellen: (x − Mittel) / SD. */
export function standardisiere(werte) {
  const { mittel, sd } = statistik(werte);
  const out = new Float32Array(werte.length);
  for (let p = 0; p < werte.length; p++) out[p] = sd > 0 ? (werte[p] - mittel) / sd : 0 * werte[p];
  return out;
}

export const HANGKLASSEN = ['tal', 'unterhang', 'ebene', 'mittelhang', 'oberhang', 'ruecken']; // Code 0 … 5

/** Hangposition nach Weiss aus standardisiertem TPI z und Neigung (Grad). Schwellen ±0,5 und ±1 SD, Ebene bis sr-tpi-ebene-max-neigung. */
export function hangklasse(z, neigungGrad) {
  if (!(z === z) || !(neigungGrad === neigungGrad)) return null;
  const s = annahme('sa-tpi-schwellen');
  if (z > s.ruecken) return 'ruecken';
  if (z > s.oberhang) return 'oberhang';
  if (z < s.tal) return 'tal';
  if (z < s.unterhang) return 'unterhang';
  return neigungGrad <= wert('sr-tpi-ebene-max-neigung') ? 'ebene' : 'mittelhang';
}

/** Hangklassen als Uint8-Raster (Codes nach HANGKLASSEN, 255 = keine Angabe). */
export function hangklassen(z, neigung) {
  const s = annahme('sa-tpi-schwellen');
  const eben = wert('sr-tpi-ebene-max-neigung');
  const out = new Uint8Array(z.length);
  for (let p = 0; p < z.length; p++) {
    const v = z[p], g = neigung[p];
    if (!(v === v) || !(g === g)) out[p] = 255;
    else if (v > s.ruecken) out[p] = 5;
    else if (v > s.oberhang) out[p] = 4;
    else if (v < s.tal) out[p] = 0;
    else if (v < s.unterhang) out[p] = 1;
    else out[p] = g <= eben ? 2 : 3;
  }
  return out;
}

/**
 * TPI mit zwei Radien. Liefert die Rohwerte, die standardisierten Werte je Radius, die Verbindung beider
 * (Spielannahme sa-tpi-kombination: Mittel der standardisierten Werte) und den „talseitigen“ Wert
 * (Minimum beider, für die Kaltluftlage).
 */
export function lageindex(r, neigung, radien = annahme('sa-tpi-radien')) {
  const [rk, rg] = radien;
  const klein = tpi(r, rk), gross = tpi(r, rg);
  const zKlein = standardisiere(klein), zGross = standardisiere(gross);
  const n = klein.length;
  const z = new Float32Array(n), zTal = new Float32Array(n);
  const komb = annahme('sa-tpi-kombination');
  for (let p = 0; p < n; p++) {
    z[p] = komb === 'mittel' ? (zKlein[p] + zGross[p]) / 2 : (Math.abs(zKlein[p]) >= Math.abs(zGross[p]) ? zKlein[p] : zGross[p]);
    zTal[p] = Math.min(zKlein[p], zGross[p]);
  }
  return {
    radien: [rk, rg], klein, gross, zKlein, zGross, z, zTal,
    klasse: hangklassen(z, neigung), klasseKlein: hangklassen(zKlein, neigung), klasseGross: hangklassen(zGross, neigung),
    klasseTal: hangklassen(zTal, neigung),
  };
}

// ---------------------------------------------------------------------------------------------------------------
// Horizontwinkel und Topex

function bilinear(z, B, H, x, y) {
  // x, y in Zellkoordinaten (Spalte, Zeile), Zellmitte bei ganzen Zahlen
  const i = Math.floor(x), j = Math.floor(y);
  if (i < 0 || j < 0 || i >= B - 1 || j >= H - 1) {
    if (x < -0.5 || y < -0.5 || x > B - 0.5 || y > H - 0.5) return NaN;
    return z[Math.min(H - 1, Math.max(0, Math.round(y))) * B + Math.min(B - 1, Math.max(0, Math.round(x)))];
  }
  const fx = x - i, fy = y - j;
  const p = j * B + i;
  return (z[p] * (1 - fx) + z[p + 1] * fx) * (1 - fy) + (z[p + B] * (1 - fx) + z[p + B + 1] * fx) * fy;
}

/**
 * Horizontwinkel (Grad) in Richtung azimut (0 = Nord) bis zur Grenzdistanz: größter Winkel zwischen der
 * Horizontalen und der Verbindung zu einem Geländepunkt auf dem Strahl (Schrittweite eine Zelle, bilinear).
 * Negativ, wenn das Gelände in dieser Richtung überall tiefer liegt (Kuppe).
 * Randbehandlung: Der Strahl endet am Rasterrand. `reichweite` gibt die tatsächlich abgesuchte Strecke (m) an;
 * ist sie kürzer als die Grenzdistanz, kann der Winkel zu klein (die Lage zu frei) sein. Liegt schon der erste
 * Schritt außerhalb, ist der Winkel NaN.
 */
export function horizontwinkel(r, azimutGrad, grenzdistanz_m) {
  pruefeRaster(r);
  const { breite: B, hoehe: H, zelle_m: d, werte: z } = r;
  const sx = Math.sin(azimutGrad * RAD), sy = -Math.cos(azimutGrad * RAD); // Zeilen zählen nach Süden
  const schritte = Math.max(1, Math.floor(grenzdistanz_m / d));
  const winkel = new Float32Array(B * H), reichweite = new Float32Array(B * H);
  for (let j = 0; j < H; j++) {
    for (let i = 0; i < B; i++) {
      const p = j * B + i, z0 = z[p];
      if (!(z0 === z0)) { winkel[p] = NaN; reichweite[p] = 0; continue; }
      let best = -Infinity, k = 1;
      for (; k <= schritte; k++) {
        const zz = bilinear(z, B, H, i + sx * k, j + sy * k);
        if (!(zz === zz)) break;
        const t = (zz - z0) / (k * d);
        if (t > best) best = t;
      }
      reichweite[p] = (k - 1) * d;
      winkel[p] = best === -Infinity ? NaN : Math.atan(best) * GRAD;
    }
  }
  return { winkel, reichweite };
}

/**
 * Topex: Summe (art 'summe') oder Mittel (art 'mittel') der Horizontwinkel in den gegebenen Richtungen bis zur
 * Grenzdistanz (Standard rs-sturm-topex-grenzdistanz, 1.000 m). Positiv = geschützt (Tal), negativ = frei (Kuppe).
 * `reichweite` ist das Minimum der abgesuchten Strecke über die Richtungen (Randbehandlung siehe horizontwinkel).
 */
export function topex(r, { richtungen, grenzdistanz_m = wert('rs-sturm-topex-grenzdistanz'), art = 'summe' } = {}) {
  if (!Array.isArray(richtungen) || !richtungen.length) throw new Error('topex: richtungen (Azimute in Grad) fehlen');
  const n = r.breite * r.hoehe;
  const werte = new Float32Array(n), reichweite = new Float32Array(n).fill(Infinity);
  for (const az of richtungen) {
    const h = horizontwinkel(r, az, grenzdistanz_m);
    for (let p = 0; p < n; p++) {
      werte[p] += h.winkel[p];
      if (h.reichweite[p] < reichweite[p]) reichweite[p] = h.reichweite[p];
    }
  }
  if (art === 'mittel') for (let p = 0; p < n; p++) werte[p] /= richtungen.length;
  else if (art !== 'summe') throw new Error(`topex: art „${art}“ unbekannt (summe | mittel)`);
  return { werte, reichweite, richtungen: [...richtungen], grenzdistanz_m, art };
}

/** Luvrichtungen um die Hauptwindrichtung (Spielannahmen sa-sturm-hauptwindrichtung, sa-sturm-luv-fenster). */
export function luvRichtungen(hauptwind = annahme('sa-sturm-hauptwindrichtung')) {
  const f = annahme('sa-sturm-luv-fenster');
  return [((hauptwind - f) % 360 + 360) % 360, ((hauptwind + f) % 360 + 360) % 360];
}

// ---------------------------------------------------------------------------------------------------------------
// Senkenfüllung, Senkentiefe, Kaltluftlage

class Halde {
  // kleinster Wert zuerst; Gleichstand nach Einfügereihenfolge (deterministisch)
  constructor() { this.k = []; this.v = []; this.o = []; this.zaehler = 0; }
  get leer() { return this.k.length === 0; }
  rein(schluessel, wert) {
    const k = this.k, v = this.v, o = this.o;
    let i = k.length;
    k.push(schluessel); v.push(wert); o.push(this.zaehler++);
    while (i > 0) {
      const e = (i - 1) >> 1;
      if (k[e] < k[i] || (k[e] === k[i] && o[e] < o[i])) break;
      [k[e], k[i]] = [k[i], k[e]]; [v[e], v[i]] = [v[i], v[e]]; [o[e], o[i]] = [o[i], o[e]];
      i = e;
    }
  }
  raus() {
    const k = this.k, v = this.v, o = this.o;
    const ergebnis = v[0];
    const lk = k.pop(), lv = v.pop(), lo = o.pop();
    if (k.length) {
      k[0] = lk; v[0] = lv; o[0] = lo;
      let i = 0;
      for (;;) {
        const a = 2 * i + 1, b = a + 1;
        let m = i;
        if (a < k.length && (k[a] < k[m] || (k[a] === k[m] && o[a] < o[m]))) m = a;
        if (b < k.length && (k[b] < k[m] || (k[b] === k[m] && o[b] < o[m]))) m = b;
        if (m === i) break;
        [k[m], k[i]] = [k[i], k[m]]; [v[m], v[i]] = [v[i], v[m]]; [o[m], o[i]] = [o[i], o[m]];
        i = m;
      }
    }
    return ergebnis;
  }
}

const NB_DI = [-1, 0, 1, -1, 1, -1, 0, 1];
const NB_DJ = [-1, -1, -1, 0, 0, 1, 1, 1];

/**
 * Füllt geschlossene Senken (Priority-Flood): Der Rand des Rasters und Zellen neben NaN gelten als Abfluss.
 * Mit gefaelle > 0 erhalten aufgefüllte Flächen ein winziges Gefälle zum Abfluss hin, damit Wasser sie
 * überquert (Senkentiefe davon unberührt, siehe senkentiefe). Ergebnis als Float64Array.
 */
export function fuelleSenken(r, gefaelle = 0) {
  pruefeRaster(r);
  const { breite: B, hoehe: H, werte: z } = r;
  const n = B * H;
  const voll = new Float64Array(n);
  const besucht = new Uint8Array(n);
  const q = new Halde();
  for (let j = 0; j < H; j++) {
    for (let i = 0; i < B; i++) {
      const p = j * B + i;
      if (!(z[p] === z[p])) { voll[p] = NaN; besucht[p] = 1; continue; }
      let rand = i === 0 || j === 0 || i === B - 1 || j === H - 1;
      if (!rand) for (let t = 0; t < 8; t++) { const v = z[p + NB_DJ[t] * B + NB_DI[t]]; if (!(v === v)) { rand = true; break; } }
      if (rand) { voll[p] = z[p]; besucht[p] = 1; q.rein(z[p], p); }
    }
  }
  while (!q.leer) {
    const p = q.raus();
    const i = p % B, j = (p - i) / B;
    for (let t = 0; t < 8; t++) {
      const ii = i + NB_DI[t], jj = j + NB_DJ[t];
      if (ii < 0 || jj < 0 || ii >= B || jj >= H) continue;
      const nb = jj * B + ii;
      if (besucht[nb]) continue;
      besucht[nb] = 1;
      voll[nb] = Math.max(z[nb], voll[p] + gefaelle);
      q.rein(voll[nb], nb);
    }
  }
  return voll;
}

/** Senkentiefe (m): gefüllte Höhe ohne Gefälle minus Geländehöhe. */
export function senkentiefe(r) {
  const voll = fuelleSenken(r, 0);
  const out = new Float32Array(voll.length);
  for (let p = 0; p < out.length; p++) out[p] = voll[p] - r.werte[p];
  return out;
}

export const KALTLUFTSTUFEN = ['keine', 'maessig', 'stark']; // Code 0, 1, 2

/**
 * Kaltluftlage je Zelle (Uint8: 0 keine, 1 mäßig, 2 stark). Alle Schwellen sind Spielannahmen (sa-kaltluft),
 * weil keine belegten Schwellen vorliegen; die Hangregel „Kaltluft fließt ab und sammelt sich in Mulden“ ist belegt.
 *   stark:  geschlossene Senke ab Mindesttiefe, oder Tal (talseitiger TPI) bei Neigung bis neigung_stark_grad
 *   mäßig:  Tal bei Neigung bis neigung_schwach_grad, oder Unterhang bei Neigung bis neigung_stark_grad
 * @param {Uint8Array} klasseTal Hangklassen aus dem talseitigen TPI (lageindex().klasseTal)
 */
export function kaltluftlage(klasseTal, neigung, tiefe) {
  const a = annahme('sa-kaltluft');
  const out = new Uint8Array(neigung.length);
  for (let p = 0; p < out.length; p++) {
    const k = klasseTal[p], s = neigung[p];
    if (!(s === s) || k === 255) { out[p] = 0; continue; }
    if ((tiefe && tiefe[p] >= a.senke_mindesttiefe_m) || (k === 0 && s <= a.neigung_stark_grad)) out[p] = 2;
    else if ((k === 0 && s <= a.neigung_schwach_grad) || (k === 1 && s <= a.neigung_stark_grad)) out[p] = 1;
    else out[p] = 0;
  }
  return out;
}

// ---------------------------------------------------------------------------------------------------------------
// Feuchteindex (TWI) mit Mehrfach-Fließrichtungen

/**
 * TWI = ln(a / tan β) mit spezifischer Einzugsfläche a (m²/m) aus Mehrfach-Fließrichtungen: Abfluss an alle
 * tieferen Nachbarn, Anteil ∝ (Gefälle)^p · Konturlänge (Konturlänge ½ Zelle orthogonal, √2/4 Zelle diagonal).
 * Vorher werden Senken mit kleinem Gefälle gefüllt. tan β aus der Neigung (Horn), unten begrenzt.
 * Exponent p, Mindestneigung und Füllgefälle: Spielannahme sa-twi.
 * NUR ALS RANGFOLGE innerhalb eines Gebiets gedacht; auf verkarstetem Kalk ungeprüft.
 * Liefert { twi, rang (0..1, Anteil der Zellen mit kleinerem TWI), einzugsflaeche (m²) }.
 */
export function feuchteindex(r, neigung) {
  pruefeRaster(r);
  const a = annahme('sa-twi');
  const { breite: B, hoehe: H, zelle_m: d } = r;
  const n = B * H;
  const voll = fuelleSenken(r, a.fuellgefaelle_m);
  const flaeche = new Float64Array(n);
  const ordnung = [];
  for (let p = 0; p < n; p++) if (voll[p] === voll[p]) { flaeche[p] = d * d; ordnung.push(p); }
  ordnung.sort((x, y) => voll[y] - voll[x] || x - y);
  const kontur = [Math.SQRT2 / 4, 0.5, Math.SQRT2 / 4, 0.5, 0.5, Math.SQRT2 / 4, 0.5, Math.SQRT2 / 4];
  const abstand = [Math.SQRT2, 1, Math.SQRT2, 1, 1, Math.SQRT2, 1, Math.SQRT2];
  const gew = new Float64Array(8);
  for (const p of ordnung) {
    const i = p % B, j = (p - i) / B;
    let summe = 0;
    for (let t = 0; t < 8; t++) {
      gew[t] = 0;
      const ii = i + NB_DI[t], jj = j + NB_DJ[t];
      if (ii < 0 || jj < 0 || ii >= B || jj >= H) continue;
      const nb = jj * B + ii;
      const dz = voll[p] - voll[nb];
      if (!(dz > 0)) continue;
      const w = Math.pow(dz / (abstand[t] * d), a.exponent) * kontur[t];
      gew[t] = w;
      summe += w;
    }
    if (summe <= 0) continue; // Abfluss über den Rand
    for (let t = 0; t < 8; t++) if (gew[t] > 0) flaeche[(j + NB_DJ[t]) * B + i + NB_DI[t]] += flaeche[p] * gew[t] / summe;
  }
  const tanMin = Math.tan(a.mindestneigung_grad * RAD);
  const twi = new Float32Array(n);
  for (let p = 0; p < n; p++) {
    if (!(voll[p] === voll[p]) || !(neigung[p] === neigung[p])) { twi[p] = NaN; continue; }
    twi[p] = Math.log((flaeche[p] / d) / Math.max(tanMin, Math.tan(neigung[p] * RAD)));
  }
  return { twi, rang: rang(twi), einzugsflaeche: Float32Array.from(flaeche) };
}

/** Rang 0..1 jeder Zelle (Anteil der gültigen Zellen mit kleinerem Wert; Gleichstand: Mittel). */
export function rang(werte) {
  const idx = [];
  for (let p = 0; p < werte.length; p++) if (werte[p] === werte[p]) idx.push(p);
  idx.sort((x, y) => werte[x] - werte[y]);
  const out = new Float32Array(werte.length).fill(NaN);
  const m = idx.length;
  let s = 0;
  while (s < m) {
    let e = s;
    while (e + 1 < m && werte[idx[e + 1]] === werte[idx[s]]) e++;
    const r = m > 1 ? ((s + e) / 2) / (m - 1) : 0.5;
    for (let t = s; t <= e; t++) out[idx[t]] = r;
    s = e + 1;
  }
  return out;
}
