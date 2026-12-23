// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Derbholzvolumen eines Stamms aus BHD und Höhe: V = f·g·H (m³ mit Rinde), g Kreisfläche in Brusthöhe.
// Eigene Nachbildung der veröffentlichten Formzahlgleichungen der NW-FVA (Bergel 1973, 1974, 1987; Birke: Gerold) aus den
// TreeGrOSS-Modelleinstellungen Nordwestdeutschland, S. Sprauer und J. Nagel, Fassung 19.12.2019, CC BY 4.0,
// https://nw-fva.de/TgRest/api.html; Änderung: auf die Formzahl umgeschrieben, bei niedrigen Bäumen begrenzt.
// Koeffizienten, Zuordnung der Artengruppen und Höhengrenze: koeffizienten.json → volumen.

import { KOEFFIZIENTEN as K } from './arten.js';

// Formzahl f(d, h, ln d) je Gleichung; b = Koeffizienten der Gleichung.
const GLEICHUNG = {
  buche: (b) => (d, h) => b.konstante + b.h * h + b['1/h'] / h + b['1/d3'] / (d * d * d) + b.d2 * d * d,
  eiche: (b) => (d, h) => b.konstante + b['1/d'] / d + b['1/h'] / h + b['1/(d·h2)'] / (d * h * h),
  fichte: (b) => (d, h) => b.konstante + b['1/d2'] / (d * d) + b['1/ln(d)'] / Math.log(d) + (b['h/d'] * h) / d,
  douglasie: (b) => (d, h) => {
    const ln = Math.log(d);
    return b.konstante + b['1/(h·d2)'] / (h * d * d) + b['1/d'] / d + b['ln(d)2'] * ln * ln + b['1/(h·d)'] / (h * d);
  },
  kiefer: (b) => (d, h) => b.konstante + b['1/(h·d2)'] / (h * d * d) + b['1/(h·d)'] / (h * d) + b['1/d2'] / (d * d),
  laerche: (b) => (d, h) => b.konstante + b['1/h2'] / (h * h) + b['1/(h·d)'] / (h * d) + b['lg(d)'] * Math.log10(d)
    + b['lg(h)'] * Math.log10(h) + b['1/(d·h2)'] / (d * h * h),
  birke: (b) => (d, h) => b.konstante + b['1/h'] / h + (b['(d-12)/(1,8·d-10)'] * (d - 12)) / (1.8 * d - 10),
};

const JE_ART = {};
for (const [art, name] of Object.entries(K.volumen.zuordnung)) {
  JE_ART[art] = { f: GLEICHUNG[name](K.volumen.funktionen[name].b), hMin: K.volumen.hoehe_min_m[art] };
}

/**
 * Derbholzformzahl f(BHD cm, Höhe m). Unter der kleinsten Mittelhöhe der Ertragstafel rechnet f mit dieser Höhe, weil
 * einzelne Gleichungen bei dünnen, niedrigen Bäumen negativ werden (sa-volumen-hoehengrenze).
 */
export function formzahl(art, d, h) {
  const v = JE_ART[art];
  return Math.max(0, v.f(d, Math.max(h, v.hMin)));
}
