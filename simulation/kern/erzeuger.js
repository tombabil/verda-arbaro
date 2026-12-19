// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Bestandeserzeuger: aus Ertragstafelwerten (gleichaltrig) und aus einer Stammzahl-Durchmesser-Verteilung.

import { erzeugeBestand, pflanzeBaum, seitenlaenge, oberhoehe } from './bestand.js';
import { hoehenkurve, konkurrenz, bonitaetVon, DERBHOLZSCHWELLE_CM } from './modell.js';

/** Quantilfunktion der Standardnormalverteilung (rationale Näherung nach Acklam, relativer Fehler etwa 1e-9). */
export function normalQuantil(p) {
  const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239];
  const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
  const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
  const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
  const pl = 0.02425;
  if (p < pl) {
    const q = Math.sqrt(-2 * Math.log(p));
    return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  }
  if (p > 1 - pl) return -normalQuantil(1 - p);
  const q = p - 0.5;
  const r = q * q;
  return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
}

/** Dichte der Standardnormalverteilung. */
function phi(z) {
  return Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
}

/**
 * Mittelwert und Streuung einer Normalverteilung der BHD aus Dg (Grundflächenmittelstamm) und
 * Weise-Durchmesser (Mittel der 20 % stärksten Stämme): Dg² = μ² + σ², Dw = μ + σ·φ(z0,8)/0,2.
 */
export function normalAusDgDw(dg, dw) {
  const k = phi(normalQuantil(0.8)) / 0.2;
  // μ = dw - kσ; (dw - kσ)² + σ² = dg²
  const A = k * k + 1;
  const B = -2 * dw * k;
  const C = dw * dw - dg * dg;
  const disk = B * B - 4 * A * C;
  if (disk < 0) return { mu: dg, sigma: 0 };
  const sigma = (-B - Math.sqrt(disk)) / (2 * A);
  return { mu: dw - k * sigma, sigma: Math.max(0, sigma) };
}

/**
 * Gleichaltriger Reinbestand aus Ertragstafelwerten.
 * @param {object} o { art, flaeche, alter, N (Stück/ha), dg (cm), dweise (cm), oberhoehe (m),
 *   mittelhoehe (m, Höhe des Grundflächenmittelstamms, freiwillig), standort, zufall }
 * Die BHD folgen einer Normalverteilung (Quantile, ab 7 cm abgeschnitten), danach auf Dg skaliert;
 * die Höhen folgen der Höhenkurve und werden auf Tafel-Oberhöhe (und, falls angegeben, Mittelhöhe) gebracht.
 */
export function ausErtragstafel(o) {
  const { art, flaeche, alter, N, dg, dweise, standort = {}, zufall } = o;
  const bestand = erzeugeBestand({ flaeche, standort, jahr: o.jahr ?? 0 });
  const anzahl = Math.max(1, Math.round(N * flaeche));
  const { mu, sigma } = normalAusDgDw(dg, dweise);
  const pMin = sigma > 0 ? Math.max(0, Math.min(0.999, 0.5 * (1 + erf((DERBHOLZSCHWELLE_CM - mu) / (sigma * Math.SQRT2))))) : 0;
  let d = [];
  for (let i = 0; i < anzahl; i++) {
    const p = pMin + ((1 - pMin) * (i + 0.5)) / anzahl;
    d.push(Math.max(DERBHOLZSCHWELLE_CM, mu + sigma * normalQuantil(p)));
  }
  const dq = Math.sqrt(d.reduce((s, x) => s + x * x, 0) / anzahl);
  d = d.map((x) => Math.max(DERBHOLZSCHWELLE_CM, (x * dg) / dq));
  const L = seitenlaenge(bestand);
  for (const di of d) {
    pflanzeBaum(bestand, { art, bhd: di, hoehe: 0, alter, x: zufall() * L, y: zufall() * L });
  }
  setzeHoehen(bestand, o.oberhoehe, o.mittelhoehe ?? null);
  return bestand;
}

/** Fehlerfunktion (Näherung nach Abramowitz und Stegun 7.1.26). */
function erf(x) {
  const s = Math.sign(x);
  const t = 1 / (1 + 0.3275911 * Math.abs(x));
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return s * y;
}

/**
 * Höhen aller Bäume aus der Höhenkurve; optional auf eine vorgegebene Oberhöhe gestreckt
 * (H' = 1,3 + (H - 1,3)·s) oder, wenn auch die Mittelhöhe Hg vorgegeben ist, linear so verschoben
 * und gestreckt, dass Oberhöhe und Höhe am Dg beide stimmen (mindestens 1,3 m + 10 % der Kurvenhöhe).
 */
export function setzeHoehen(bestand, zielOberhoehe = null, zielMittelhoehe = null) {
  const kon = konkurrenz(bestand.baeume);
  const kurve = (b, d) => hoehenkurve(b.art, d, { G: kon.G, Dq: kon.Dq, bonitaet: bonitaetVon(bestand.standort, b.art) });
  for (const b of bestand.baeume) b.hoehe = kurve(b, b.bhd) ?? 1.3;
  if (zielOberhoehe == null) return;
  const ho = oberhoehe(bestand.baeume);
  if (!(ho > 1.3)) return;
  if (zielMittelhoehe != null && bestand.baeume.length > 0) {
    const hgKurve = kurve(bestand.baeume[0], kon.Dq);
    if (hgKurve != null && ho - hgKurve > 0.1) {
      const s = (zielOberhoehe - zielMittelhoehe) / (ho - hgKurve);
      for (const b of bestand.baeume) {
        b.hoehe = Math.max(1.3 + 0.1 * (b.hoehe - 1.3), zielMittelhoehe + (b.hoehe - hgKurve) * s);
      }
      return;
    }
  }
  const s = (zielOberhoehe - 1.3) / (ho - 1.3);
  for (const b of bestand.baeume) b.hoehe = 1.3 + (b.hoehe - 1.3) * s;
}

/**
 * Bestand aus einer Stammzahl-Durchmesser-Verteilung (z. B. Plenterwald).
 * @param {object} o { flaeche, standort, zufall, klassen: [{ von, bis, n (Stück/ha), art | anteile: { art: Anteil } }],
 *   alter: null (unbekannt) }
 * Innerhalb einer Klasse werden die BHD gleichmäßig verteilt. Bruchteile von Bäumen werden über die
 * Klassen hinweg aufgerundet bzw. abgerundet (kumuliert), damit die Gesamtzahl stimmt.
 */
export function ausVerteilung(o) {
  const { flaeche, standort = {}, zufall, klassen } = o;
  const bestand = erzeugeBestand({ flaeche, standort, jahr: o.jahr ?? 0 });
  const L = seitenlaenge(bestand);
  let rest = 0;
  for (const k of klassen) {
    const anteile = k.anteile ?? { [k.art]: 1 };
    for (const [art, p] of Object.entries(anteile)) {
      const soll = k.n * p * flaeche + rest;
      const anzahl = Math.floor(soll + 1e-9);
      rest = soll - anzahl;
      for (let i = 0; i < anzahl; i++) {
        const d = k.von + ((k.bis - k.von) * (i + 0.5)) / anzahl;
        pflanzeBaum(bestand, { art, bhd: d, hoehe: 0, alter: o.alter ?? null, x: zufall() * L, y: zufall() * L });
      }
    }
  }
  setzeHoehen(bestand, o.oberhoehe ?? null);
  return bestand;
}

/** Klassen nach der Stammzahlkurve N = a·d^(-4/3) je 1-cm-Klasse von 7 cm bis unter den Zieldurchmesser. */
export function plenterKlassen(a, zieldurchmesser, art, breite = 1) {
  const klassen = [];
  for (let d = 7; d < zieldurchmesser; d += breite) {
    let n = 0;
    for (let x = d; x < d + breite && x < zieldurchmesser; x++) n += a * (x + 0.5) ** (-4 / 3);
    klassen.push({ von: d, bis: Math.min(d + breite, zieldurchmesser), n, art });
  }
  return klassen;
}
