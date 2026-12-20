// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Buchdrucker: räumliche Bündelung im Bestand (Befallsnester) und Nachbarschaft zwischen Beständen.
//
// Das Modul bestimmt weiter, WIE VIELE Fichten ein Bestand in einem Jahr an den Käfer verliert (kaefer.js). Dieser
// Teil bestimmt nur, WELCHE Einzelbäume es sind – und auch das nur, wenn der Aufrufer es verlangt
// (optionen.nester) und die Bäume Koordinaten x, y in Metern tragen. Ohne Koordinaten sterben Einzelbäume wie
// bisher unabhängig voneinander.
//
// Nester: Die Zahl M der sterbenden Einzelbäume kommt aus denselben Einzelwahrscheinlichkeiten wie ohne Nester
// (Erwartungswert unverändert). Die M Bäume werden dann in Nester gelegt:
//   1. Nestgröße aus der Verteilung kaefer-nestgroesse (Spielannahme mit Belegen, siehe annahmen.json);
//   2. Keimbaum: mit Anteil kaefer-nest-anteil-nahe-quelle (Neubefall innerhalb 500 m vom Vorjahresbefall) in der
//      Nähe einer Befallsquelle (Nester des Vorjahrs, liegende Fichten aus Sturm und Schneebruch dieses und des
//      Vorjahrs), Abstand aus dem Ringkern kaefer-ausbreitung-kern (Anteile innerhalb 100 und 500 m), Richtung
//      gleichverteilt, der nächste befallsfähige Baum zum Zielpunkt; sonst ein befallsfähiger Baum nach
//      Befallsbereitschaft gewichtet (Fernflug, Zuflug von außen);
//   3. Nest = Keimbaum und seine nächsten befallsfähigen Nachbarn.
// Nachbarschaft zwischen Beständen: nachbarBefall() rechnet aus Lage, Fläche, befallsfähigem Vorrat und Befall der
// Bestände eines Reviers den Wert für kontext.nachbarBefall, mit demselben Kern und der Befallsdichte der Höhenstufe
// als Hintergrund für den Teil des Kerns, den das Revier nicht abdeckt.

import { wert, annahme } from './kennzahlen.js';
import { normalQuantil } from './hilfen.js';

/**
 * Ausbreitungskern als Ringe (kaefer-ausbreitung-kern): Anteil des Neubefalls innerhalb 100 m und innerhalb 500 m
 * vom Vorjahresbefall (Kautz et al. 2011, NP Bayerischer Wald), Rest bis zur größten gemessenen Flugdistanz; in jedem
 * Ring gleichmäßig über die Fläche verteilt (Form innerhalb der Ringe: Spielannahme).
 * @returns {{ r: number[], p: number[] }} Ringgrenzen [m] und kumulierte Anteile (letzter = 1)
 */
export function kernRinge() {
  const k = annahme('kaefer-ausbreitung-kern');
  const zahl = (x) => (typeof x === 'string' ? wert(x) : x);
  return { r: k.ringe.map((x) => zahl(x.radius)), p: [...k.ringe.slice(0, -1).map((x) => zahl(x.anteil) / 100), 1] };
}

/** Mittlere Distanz des Kerns [m] (zur Beschreibung). */
export function kernMittel() {
  const { r, p } = kernRinge();
  let m = 0;
  let r0 = 0;
  let p0 = 0;
  for (let i = 0; i < r.length; i++) {
    // flächengleichmäßig im Ring r0..r1: mittlere Distanz 2/3·(r1³ − r0³)/(r1² − r0²)
    m += (p[i] - p0) * (2 / 3) * (r[i] ** 3 - r0 ** 3) / (r[i] ** 2 - r0 ** 2);
    r0 = r[i]; p0 = p[i];
  }
  return m;
}

/** Gewicht des Kerns je m² im Abstand d [m] (Integral über die Ebene = 1). */
export function kernDichte(d, ringe = kernRinge()) {
  const { r, p } = ringe;
  let r0 = 0;
  let p0 = 0;
  for (let i = 0; i < r.length; i++) {
    if (d < r[i]) return (p[i] - p0) / (Math.PI * (r[i] ** 2 - r0 ** 2));
    r0 = r[i]; p0 = p[i];
  }
  return 0;
}

/** Abstand zur Quelle [m] aus dem Kern, Wert u in [0, 1) (Quantil). */
export function kernAbstand(u, ringe = kernRinge()) {
  const { r, p } = ringe;
  let r0 = 0;
  let p0 = 0;
  for (let i = 0; i < r.length; i++) {
    if (u < p[i] || i === r.length - 1) return Math.sqrt(r0 ** 2 + Math.min(1, (u - p0) / (p[i] - p0)) * (r[i] ** 2 - r0 ** 2));
    r0 = r[i]; p0 = p[i];
  }
  return r[r.length - 1];
}

/** Nestgröße (Bäume) aus der Verteilung kaefer-nestgroesse, eine Zufallszahl. */
export function nestgroesse(u) {
  const v = annahme('kaefer-nestgroesse');
  const n = Math.exp(Math.log(v.median) + v.sigma * normalQuantil(u));
  return Math.max(1, Math.min(v.maximum, Math.round(n)));
}

/** Haben alle Kandidaten Koordinaten? */
export function hatKoordinaten(baeume) {
  return baeume.length > 0 && baeume.every((b) => Number.isFinite(b.x) && Number.isFinite(b.y));
}

function naechster(liste, x, y) {
  let best = -1;
  let dmin = Infinity;
  for (let i = 0; i < liste.length; i++) {
    const d = (liste[i].baum.x - x) ** 2 + (liste[i].baum.y - y) ** 2;
    if (d < dmin) { dmin = d; best = i; }
  }
  return best;
}

/**
 * Legt M sterbende Einzelbäume in Nester.
 * @param {object} o
 * @param {Array<{baum, w}>} o.kandidaten lebende befallsfähige Einzelbäume (nach id sortiert), w = Befallsbereitschaft
 * @param {number} o.anzahl M
 * @param {Array<{x, y, n}>} o.quellen Befallsquellen (Nester des Vorjahrs, liegende Fichten)
 * @param {() => number} o.zufall
 * @returns {Array<{ x, y, baeume: object[], quelle: boolean }>} Nester mit ihren Bäumen
 */
export function legeNester({ kandidaten, anzahl, quellen = [], zufall }) {
  const frei = [...kandidaten];
  const nester = [];
  const q = annahme('kaefer-nest-anteil-nahe-quelle');
  const ringe = kernRinge();
  const qWert = typeof q === 'string' ? wert(q) / 100 : q;
  const nQ = quellen.reduce((s, x) => s + (x.n ?? 1), 0);
  let rest = Math.min(anzahl, frei.length);
  while (rest > 0 && frei.length > 0) {
    const groesse = Math.min(rest, nestgroesse(zufall()));
    let keim;
    let ausQuelle = false;
    if (nQ > 0 && zufall() < qWert) {
      // Quelle nach Gewicht n, Abstand aus dem Kern bis zur Ringgrenze des Anteils q, Richtung gleichverteilt
      let u = zufall() * nQ;
      let qq = quellen[quellen.length - 1];
      for (const x of quellen) { u -= x.n ?? 1; if (u <= 0) { qq = x; break; } }
      const r = kernAbstand(zufall() * qWert, ringe);
      const phi = 2 * Math.PI * zufall();
      keim = naechster(frei, qq.x + r * Math.cos(phi), qq.y + r * Math.sin(phi));
      ausQuelle = true;
    } else {
      const sw = frei.reduce((s, k) => s + k.w, 0);
      let u = zufall() * sw;
      keim = frei.length - 1;
      for (let i = 0; i < frei.length; i++) { u -= frei[i].w; if (u <= 0) { keim = i; break; } }
    }
    const k0 = frei[keim].baum;
    const nachDistanz = frei.map((k, i) => ({ i, d: (k.baum.x - k0.x) ** 2 + (k.baum.y - k0.y) ** 2, id: k.baum.id }))
      .sort((a, b) => a.d - b.d || a.id - b.id).slice(0, groesse);
    const weg = new Set(nachDistanz.map((x) => x.i));
    const bm = nachDistanz.map((x) => frei[x.i].baum);
    for (let i = frei.length - 1; i >= 0; i--) if (weg.has(i)) frei.splice(i, 1);
    nester.push({
      x: bm.reduce((s, b) => s + b.x, 0) / bm.length, y: bm.reduce((s, b) => s + b.y, 0) / bm.length, baeume: bm, quelle: ausQuelle,
    });
    rest -= bm.length;
  }
  return nester;
}

/**
 * Nachbarbefall je Bestand für kontext.nachbarBefall (Befall des Vorjahrs ÷ befallsfähiger Vorrat der Nachbarschaft).
 * Gewicht eines Nachbarn j für Bestand i: Fläche_j · Kern(Abstand der Mittelpunkte). Der Anteil c_i des Kerns, den
 * die übergebenen Nachbarn abdecken (höchstens 1), wird aus ihnen gerechnet, der Rest mit der Befallsdichte der
 * Höhenstufe des Bestands aus der Region (info.kaefer.stufen[k].befallDichte) aufgefüllt:
 *   nachbarBefall_i = Σ_j g_ij·befallen_j / Σ_j g_ij·vorrat_j · c_i + befallDichte_k · (1 − c_i)
 * Der Bestand selbst zählt nicht mit (sein eigener Befall wirkt über die Disposition und das eigene Holz).
 * @param {Array<{ id, x, y, flaeche, vorrat, befallen, hoehenstufe? }>} bestaende x, y Mittelpunkt [m]; flaeche [ha];
 *   vorrat = befallsfähiger Fichtenvorrat zu Beginn des Vorjahrs [m³/ha]; befallen = im Vorjahr befallen [m³/ha]
 *   (beides z. B. aus ereignisse.kaefer.vorratBefallsfaehig und ereignisse.kaefer.befallen des Vorjahrs)
 * @param {object} [info] info aus regionJahr des laufenden Jahres (für den Hintergrund); ohne info gilt Hintergrund 0
 * @returns {Map<any, { nachbarBefall: number, abdeckung: number }>}
 */
export function nachbarBefall(bestaende, info = null) {
  const ringe = kernRinge();
  const out = new Map();
  for (const bi of bestaende) {
    let c = 0;
    let sb = 0;
    let sv = 0;
    for (const bj of bestaende) {
      if (bj === bi) continue;
      const d = Math.hypot(bj.x - bi.x, bj.y - bi.y);
      const g = (bj.flaeche ?? 0) * 1e4 * kernDichte(d, ringe);
      c += g;
      sb += g * (bj.befallen ?? 0);
      sv += g * (bj.vorrat ?? 0);
    }
    c = Math.min(1, c);
    const lokal = sv > 0 ? Math.min(1, sb / sv) : 0;
    const k = bi.hoehenstufe ?? 'planar_kollin';
    const hinter = info?.kaefer?.stufen?.[k]?.befallDichte ?? info?.kaefer?.dichteVorjahr ?? 0;
    out.set(bi.id, { nachbarBefall: c * lokal + (1 - c) * hinter, abdeckung: c });
  }
  return out;
}
