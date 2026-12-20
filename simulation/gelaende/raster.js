// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Höhenraster: Aufbau, Prüfung, Vergröbern, Drehen, einfache Statistik.
//
// Ein Raster ist { breite, hoehe, zelle_m, werte: Float32Array }:
//   - breite = Zahl der Spalten (Ost-Richtung), hoehe = Zahl der Zeilen (Süd-Richtung),
//   - werte zeilenweise, Zeile 0 ist der Nordrand, Spalte 0 der Westrand (wie bei üblichen Geländemodellen),
//   - zelle_m = Kantenlänge einer Zelle in m (quadratische Zellen),
//   - NaN = keine Angabe.

/** Prüft ein Raster und gibt es zurück. */
export function pruefeRaster(r) {
  if (!r || !Number.isInteger(r.breite) || !Number.isInteger(r.hoehe) || r.breite < 1 || r.hoehe < 1) {
    throw new Error('Raster: breite und hoehe müssen positive ganze Zahlen sein');
  }
  if (!(r.zelle_m > 0)) throw new Error('Raster: zelle_m muss positiv sein');
  if (!(r.werte instanceof Float32Array) || r.werte.length !== r.breite * r.hoehe) {
    throw new Error('Raster: werte muss ein Float32Array der Länge breite·hoehe sein');
  }
  return r;
}

/** Erzeugt ein Raster aus einer Funktion f(x, y) mit x nach Osten, y nach Norden (m, Zellmitte, Ursprung Südwestecke). */
export function rasterAusFunktion(breite, hoehe, zelle_m, f) {
  const werte = new Float32Array(breite * hoehe);
  for (let j = 0; j < hoehe; j++) {
    const y = (hoehe - 1 - j + 0.5) * zelle_m;
    for (let i = 0; i < breite; i++) werte[j * breite + i] = f((i + 0.5) * zelle_m, y);
  }
  return { breite, hoehe, zelle_m, werte };
}

/**
 * Vergröbert auf die Zellweite zielZelle_m (Mittelwert der Blöcke). Das Verhältnis muss ganzzahlig sein.
 * Zellen am Ost- und Südrand, die keinen vollen Block füllen, fallen weg. NaN-Zellen zählen nicht mit;
 * ein Block nur aus NaN bleibt NaN.
 */
export function vergroebern(r, zielZelle_m) {
  pruefeRaster(r);
  const k = Math.round(zielZelle_m / r.zelle_m);
  if (k < 1 || Math.abs(k * r.zelle_m - zielZelle_m) > 1e-9 * zielZelle_m) {
    throw new Error(`vergroebern: ${zielZelle_m} m ist kein ganzzahliges Vielfaches von ${r.zelle_m} m`);
  }
  if (k === 1) return { ...r, werte: new Float32Array(r.werte) };
  const B = Math.floor(r.breite / k), H = Math.floor(r.hoehe / k);
  if (B < 1 || H < 1) throw new Error('vergroebern: Raster kleiner als ein Block');
  const werte = new Float32Array(B * H);
  for (let J = 0; J < H; J++) {
    for (let I = 0; I < B; I++) {
      let s = 0, n = 0;
      for (let dj = 0; dj < k; dj++) {
        const zeile = (J * k + dj) * r.breite + I * k;
        for (let di = 0; di < k; di++) {
          const v = r.werte[zeile + di];
          if (v === v) { s += v; n++; }
        }
      }
      werte[J * B + I] = n ? s / n : NaN;
    }
  }
  return { breite: B, hoehe: H, zelle_m: k * r.zelle_m, werte };
}

/** Schneidet ein Teilraster aus (Spalten i0 … i0+breite−1, Zeilen j0 … j0+hoehe−1). */
export function ausschnitt(r, i0, j0, breite, hoehe) {
  pruefeRaster(r);
  if (i0 < 0 || j0 < 0 || i0 + breite > r.breite || j0 + hoehe > r.hoehe) throw new Error('ausschnitt: außerhalb des Rasters');
  const werte = new Float32Array(breite * hoehe);
  for (let j = 0; j < hoehe; j++) werte.set(r.werte.subarray((j0 + j) * r.breite + i0, (j0 + j) * r.breite + i0 + breite), j * breite);
  return { breite, hoehe, zelle_m: r.zelle_m, werte };
}

/**
 * Dreht ein Raster (oder ein gleich großes Wertefeld mit breite/hoehe) um 90° im Uhrzeigersinn:
 * Der alte Nordrand wird zum Ostrand. Eine Exposition α wird dabei zu α + 90°.
 */
export function drehe90(r) {
  const { breite: B, hoehe: H } = r;
  const werte = new r.werte.constructor(B * H);
  // neues Raster: breite H, hoehe B; neue Zelle (i', j') = alte Zelle (i = j', j = H − 1 − i')
  for (let jn = 0; jn < B; jn++) {
    for (let in_ = 0; in_ < H; in_++) werte[jn * H + in_] = r.werte[(H - 1 - in_) * B + jn];
  }
  return { ...r, breite: H, hoehe: B, werte };
}

/** Mittelwert, Standardabweichung, Anzahl der gültigen Werte. */
export function statistik(werte) {
  let s = 0, q = 0, n = 0;
  for (let i = 0; i < werte.length; i++) {
    const v = werte[i];
    if (v === v) { s += v; q += v * v; n++; }
  }
  if (!n) return { mittel: NaN, sd: NaN, n: 0 };
  const mittel = s / n;
  return { mittel, sd: Math.sqrt(Math.max(0, q / n - mittel * mittel)), n };
}

/** Quantil (0..1) der gültigen Werte, lineare Interpolation. */
export function quantil(werte, p) {
  const a = [];
  for (let i = 0; i < werte.length; i++) if (werte[i] === werte[i]) a.push(werte[i]);
  if (!a.length) return NaN;
  a.sort((x, y) => x - y);
  const t = p * (a.length - 1);
  const u = Math.floor(t), o = Math.min(a.length - 1, u + 1);
  return a[u] + (a[o] - a[u]) * (t - u);
}
