// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Buchdrucker (und Kupferstecher) an Fichte: Kalamitätsdynamik der Region und Befall je Bestand.
//
// Region (Thüringen, mittleres Feld), je Jahr t:
//   S_t = max(HTI_t, λ·S_{t−1})                         Trockenstress mit Gedächtnis (Vorschwächung)
//   R_t = (r0 + rS·S_t) · rg^(g_t − 2)                 Vermehrung (enthält den mittleren nicht entfernten Anteil)
//   L_t = (Sturmholz Fichte_t + Grundlast_t) / H0       frisches liegendes Fichtenholz als Anteil des Ausgangsvorrats
//   X_t = e + R_t · (a_{t−1} + L_t) · exp(−δ·a_{t−1})   Befallsdruck
//   a_t = 1 − exp(−X_t)                                Anteil des befallsfähigen Vorrats, der befallen wird
//   H_{t+1} = H_t − a_t·H_t − L_t·H_t + k·G_t           befallsfähiger Vorrat
//   G: Verluste, die älter als τ Jahre sind (nachgewachsene Fichten werden befallsfähig), k = Zuwachs ÷ Vorrat
// e: endemischer Befall (2002); r0, rS, rg, δ, λ, H0: Kalibrierung an 2002/2003 und 2018–2026.
// τ und k sind Spielannahmen (kaefer-wiederaufbau-*); wegen τ > 9 Jahre berühren sie die Kalibrierung kaum.
//
// Bestand: gleiche Vermehrung mit örtlicher Generationenzahl; der Druck stammt zu (1 − κ) aus der Umgebung
// (Käferdichte der Region = Befall des Vorjahrs ÷ H0, oder Nachbarbefall) und zu κ aus eigenen befallenen Fichten und eigenem liegendem Holz,
// gewichtet mit dem nicht entfernten Anteil (1 − s) gegenüber dem Landesmittel (1 − s_ref).
// Gemeldet wird nur der Befall über dem endemischen Niveau e (das steckt in der Grundsterblichkeit des Kerns).

import { wert, wahl, annahme, kalibriert } from './kennzahlen.js';
import { generationen, temperaturOffset } from './klima.js';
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

export function kaeferParameter(p = null) {
  if (p) return p;
  return {
    H0: kalibriert('kaefer.H0'), r0: kalibriert('kaefer.r0'), rS: kalibriert('kaefer.rS'),
    rg: kalibriert('kaefer.rg'), delta: kalibriert('kaefer.delta'), lambda: kalibriert('kaefer.lambda'),
  };
}

export function regionKaeferStart(p = null) {
  const P = kaeferParameter(p);
  return { H: P.H0, a: endemisch(), S: 0, dichte: endemisch(), verluste: [], G: 0 };
}

/** Vermehrungsfaktor R bei Trockenstress S und Generationenzahl g. */
export function vermehrung(P, S, g) {
  return (P.r0 + P.rS * S) * P.rg ** (g - 2);
}

/**
 * Ein Jahr der Regionaldynamik.
 * @param {object} z Zustand { H (Mio. m³), a, S, dichte, verluste, G }
 * @param {object} e { hti, g, sturmholzFichte (Mio. m³ aus Großstürmen), grundlast (Mio. m³) }
 */
export function regionKaeferJahr(z, { hti, g, sturmholzFichte = 0, grundlast = 0 }, p = null) {
  const P = kaeferParameter(p);
  const e0 = endemisch();
  const S = Math.max(hti, P.lambda * z.S);
  const R = vermehrung(P, S, g);
  const L = (sturmholzFichte + grundlast) / P.H0;
  const X = e0 + R * (z.a + L) * Math.exp(-P.delta * z.a);
  const a = 1 - Math.exp(-X);
  const V = a * z.H;
  const verlust = Math.min(z.H, V + Math.min(L, 1) * z.H);
  let H = z.H - verlust;
  const tau = annahme('kaefer-wiederaufbau-wartezeit');
  const verluste = [...(z.verluste ?? []), verlust];
  let G = z.G ?? 0;
  while (verluste.length > tau) G += verluste.shift();
  const zuwachs = Math.min(G, wiederaufbaurate() * G, P.H0 - H);
  H = Math.max(1e-6, H + Math.max(0, zuwachs));
  G -= Math.max(0, zuwachs);
  return { zustand: { H, a, S, dichte: V / P.H0, verluste, G }, a, V, L, R, S, X, dichte: V / P.H0 };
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
  const R = vermehrung(P, region.S, gOrt);
  const aUmgebung = kontext.nachbarBefall != null ? begrenze(kontext.nachbarBefall, 0, 1) : region.dichteVorjahr;
  const umgebung = aUmgebung + region.L;
  const lEigen = vBefallsfaehig > 0 ? (liegendFichte * annahme('kaefer-sturmholz-brutwert')) / vBefallsfaehig : 0;
  const eigen = ((zustand.aVorjahr ?? aUmgebung) + lEigen) * ((1 - s) / (1 - sRef));
  const X = e0 + R * ((1 - kappa) * umgebung + kappa * eigen) * Math.exp(-P.delta * aUmgebung);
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
    zustand: { aVorjahr: vBefallsfaehig > 0 ? vBefallen / vBefallsfaehig + e0 : aUmgebung },
  };
}
