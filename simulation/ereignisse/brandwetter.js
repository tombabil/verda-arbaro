// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Brandwetter: kanadischer Feuerwetterindex (FWI), eigener Nachbau der veröffentlichten Gleichungen (Van Wagner und
// Pickett 1985; Aufbau und Herleitung Van Wagner 1987). Festwerte in formeln.json, Gleichungsnummern unten.
// Die Gefahrenstufen 1–5 sind an den Waldbrandgefahrenindex des DWD angepasst (kalibrierung-wetter.json). Er ist ein
// eigenes, aufwendigeres Modell; die Stufe hier ist eine Schätzung, keine amtliche Stufe.
//
// Zahl der Brände: In der Vorgabe kommt sie aus dem Hitze-Trocken-Index (brand.js). Mit witterungMitBrandwetter()
// (brandzahl.js) ersetzt die Summe der Gefahrentage diese Zahl; die Fläche je Brand bleibt beim Jahresmodell.
// brandtag() legt nur den Kalendertag fest.

import { formel, annahme, wert } from './kennzahlen.js';
import { mittagsfeuchte } from './wasserbilanz.js';
import KW from './kalibrierung-wetter.json' with { type: 'json' };

/** Streufeuchte-Kennzahl des Tages (Gl. 1–10). T °C, H %, W km/h, r mm. */
export function ffmc(T, H, W, r, vortag) {
  const f = formel('fwi-ffmc');
  let m = f.a * (f.b - vortag) / (f.c + vortag);
  if (r > f.regen_ab) {
    const rf = r - f.regen_ab;
    const [c, d, e, g] = f.regen;
    let mr = m + c * rf * Math.exp(-d / (e - m)) * (1 - Math.exp(-g / rf));
    if (m > f.regen_nass[1]) mr += f.regen_nass[0] * (m - f.regen_nass[1]) ** 2 * Math.sqrt(rf);
    m = Math.min(f.max, mr);
  }
  const zusatz = f.temperatur[0] * (f.temperatur[1] - T) * (1 - Math.exp(-f.temperatur[2] * H));
  const gleich = ([a, b, c]) => a * H ** b + c * Math.exp((H - 100) / 10) + zusatz;
  const rate = (x) => (f.rate[0] * (1 - x ** f.rate[1]) + f.rate[2] * Math.sqrt(W) * (1 - x ** f.rate[3])) * f.rate_t[0] * Math.exp(f.rate_t[1] * T);
  const ed = gleich(f.trocknen);
  if (m > ed) m = ed + (m - ed) * 10 ** -rate(H / 100);
  else {
    const ew = gleich(f.befeuchten);
    if (m < ew) m = ew - (ew - m) * 10 ** -rate((100 - H) / 100);
  }
  return f.c * (f.max - m) / (f.a + m);
}

/** Humusfeuchte-Kennzahl des Tages (Gl. 11–17). */
export function dmc(T, H, r, monat, vortag) {
  const f = formel('fwi-dmc');
  let p = vortag;
  if (r > f.regen_ab) {
    const re = f.regen[0] * r - f.regen[1];
    const mo = f.feuchte[0] + Math.exp(f.feuchte[1] - p / f.feuchte[2]);
    const [k1, k2, k3] = f.b;
    const b = p <= k1[0] ? k1[1] / (k1[2] + k1[3] * p) : p <= k2[0] ? k2[1] - k2[2] * Math.log(p) : k3[0] * Math.log(p) - k3[1];
    const mr = mo + f.wirkung[0] * re / (f.wirkung[1] + b * re);
    p = Math.max(0, f.rueck - f.feuchte[2] * Math.log(mr - f.feuchte[0]));
  }
  const t = Math.max(-f.rate[1], T);
  return p + 100 * f.rate[0] * (t + f.rate[1]) * (100 - H) * f.tageslaenge[monat - 1] * f.rate[2];
}

/** Dürre-Kennzahl des Tages (Gl. 18–23). */
export function dc(T, r, monat, vortag) {
  const f = formel('fwi-dc');
  let d = vortag;
  if (r > f.regen_ab) {
    const rd = f.regen[0] * r - f.regen[1];
    const q = f.skala[0] * Math.exp(-d / f.skala[1]) + f.wirkung * rd;
    d = Math.max(0, f.skala[1] * Math.log(f.skala[0] / q));
  }
  const v = Math.max(0, f.verdunstung[0] * (Math.max(-f.verdunstung[1], T) + f.verdunstung[1]) + f.tageslaenge[monat - 1]);
  return d + f.halb * v;
}

/** Ausbreitung, Aufbau, Feuerwetterindex und Tagesschwere (Gl. 24–31). */
export function feuerindex(F, P, D, W) {
  const a = formel('fwi-ffmc');
  const f = formel('fwi-index');
  const m = a.a * (a.b - F) / (a.c + F);
  const isi = f.isi * Math.exp(f.wind * W) * f.feuchte[0] * Math.exp(-f.feuchte[1] * m) * (1 + m ** f.feuchte[2] / f.feuchte[3]);
  const [k, g, u1, u2, u3] = f.bui;
  const n = P + g * D;
  const anteil = n > 0 ? k * D / n : 0;
  const bui = P <= g * D ? P * anteil : Math.max(0, P - (1 - anteil) * (u1 + (u2 * P) ** u3));
  const x = f.fd;
  const fD = bui <= x[0] ? x[1] * bui ** x[2] + x[3] : x[4] / (x[5] + x[6] * Math.exp(-x[7] * bui));
  const b = f.b * isi * fD;
  const fwi = b > 1 ? Math.exp(f.s[0] * (f.s[1] * Math.log(b)) ** f.s[2]) : b;
  return { isi, bui, fwi, dsr: f.dsr[0] * fwi ** f.dsr[1] };
}

/**
 * Untergrenzen des FWI für die Stufen 2–5 einer Wetterregion. Das Bergland (Schleiz) liegt in Ostthüringen; dort
 * vergibt der DWD dieselbe Stufe schon bei niedrigerem FWI. Diese eigene Gefährdungsregion ist aus den Tagesstufen
 * erschlossen, keine amtliche Karte (Spielannahme brandwetter-gefaehrdungsregion).
 * @param {string|null} [region] 'becken' | 'huegelland' | 'bergland' | 'kammlage'; ohne Angabe gelten die Grenzen des
 *   übrigen Landes
 */
export function stufengrenzen(region = null) {
  return gefaehrdungsregion(region) === 'ost' ? [2, 3, 4, 5].map((s) => wert(`wbg-fwi-grenze-stufe${s}-ost`)) : KW.brandwetter.schwellen;
}

/** Gefährdungsregion einer Wetterregion: 'ost' oder 'uebrig'. */
export function gefaehrdungsregion(region = null) {
  if (region == null) return 'uebrig';
  const g = annahme('brandwetter-gefaehrdungsregion')[region];
  if (!g) throw new Error(`unbekannte Wetterregion: ${region}`);
  return g;
}

/** Gefahrenstufe 1–5 zu einem FWI (Schwellen aus kalibrierung-wetter.json). */
export function gefahrenstufe(fwi, schwellen = KW.brandwetter.schwellen) {
  let s = 1;
  for (const x of schwellen) if (fwi >= x) s += 1;
  return s;
}

/**
 * Brandwetter eines Jahres.
 * @param {Array<object>} tage Tageswetter eines Jahres { tag, monat, tmittel, tmax, feuchte, wind, niederschlag, schnee? }
 * @param {{ region?: string }} [o] Wetterregion der Tage; wählt die Stufengrenzen (stufengrenzen). Ohne Angabe wie
 *   bisher die Grenzen des übrigen Landes, auch für das Bergland
 * @returns {Array<{ tag, fwi, stufe, ffmc, dmc, dc, isi, bui }>} außerhalb der Saison (März–Oktober) und bei
 *   Schneedecke FWI 0 und Stufe 1
 */
export function brandwetter(tage, o = {}) {
  const grenzen = stufengrenzen(o.region);
  const [von, bis] = annahme('brandwetter-saison');
  const start = formel('fwi-start');
  let k = { ...start };
  return tage.map((d) => {
    if (d.tag < von || d.tag > bis || (d.schnee ?? 0) >= 1) {
      k = { ...start };
      return { tag: d.tag, fwi: 0, stufe: 1, ...k, isi: 0, bui: 0 };
    }
    const H = mittagsfeuchte(d);
    const W = d.wind * 3.6;
    const r = d.niederschlag;
    k = { ffmc: ffmc(d.tmax, H, W, r, k.ffmc), dmc: dmc(d.tmax, H, r, d.monat, k.dmc), dc: dc(d.tmax, r, d.monat, k.dc) };
    const { isi, bui, fwi } = feuerindex(k.ffmc, k.dmc, k.dc, W);
    return { tag: d.tag, fwi, stufe: gefahrenstufe(fwi, grenzen), ...k, isi, bui };
  });
}

/** Hängt die Gefahrenstufe als `wbi` an die Tageswerte (Feld für ereignisseAusTageswerten und das Arbeitswetter). */
export function mitGefahrenstufe(tage, b = brandwetter(tage)) {
  return tage.map((d, i) => ({ ...d, wbi: b[i].stufe }));
}

/**
 * Kalendertag eines Brandes, den das Jahresmodell gemeldet hat: gezogen nach dem FWI der Tage (Gewicht = Tagesschwere).
 * @param {Array<{ tag, fwi }>} b Ergebnis von brandwetter()
 * @param {number} u Zufallszahl aus einem eigenen Strom (0–1)
 */
export function brandtag(b, u) {
  const [c, e] = formel('fwi-index').dsr;
  const g = b.map((d) => c * d.fwi ** e);
  const summe = g.reduce((x, y) => x + y, 0);
  if (!(summe > 0)) return null;
  let x = u * summe;
  for (let i = 0; i < b.length; i++) { x -= g[i]; if (x < 0) return b[i].tag; }
  return b.at(-1).tag;
}
