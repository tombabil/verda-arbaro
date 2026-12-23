// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Strahlung, Verdunstung und klimatische Wasserbilanz je Tag (eigener Nachbau der Gleichungen aus FAO-56, Allen u. a.
// 1998; Festwerte in formeln.json). Die Referenzverdunstung gilt für eine gut versorgte Grasfläche, nicht für Wald;
// der Index beschreibt das Wetter, nicht den Boden. Für Bodenwasser gibt es eine Anschlussstelle (siehe unten).

import { formel, annahme } from './kennzahlen.js';

const RAD = Math.PI / 180;

/** Außerirdische Strahlung (MJ/m²·Tag) und astronomische Sonnenscheindauer N (h), FAO-56 Gl. 21–25 und 34. */
export function himmelsstrahlung(tag, breite = annahme('tageslaenge-astronomisch').breitengrad) {
  const f = formel('fao-strahlung');
  const j = 2 * Math.PI * tag / 365;
  const phi = breite * RAD;
  const dr = 1 + f.exzentrizitaet * Math.cos(j);
  const delta = f.deklination * Math.sin(j - f.deklination_phase);
  const ws = Math.acos(Math.min(1, Math.max(-1, -Math.tan(phi) * Math.tan(delta))));
  const ra = 24 * 60 / Math.PI * f.solarkonstante * dr * (ws * Math.sin(phi) * Math.sin(delta) + Math.cos(phi) * Math.cos(delta) * Math.sin(ws));
  return { ra, tageslaenge: 24 * ws / Math.PI };
}

/** Globalstrahlung (MJ/m²·Tag) aus der Sonnenscheindauer (h), FAO-56 Gl. 35 (Ångström). */
export function globalstrahlung(sonne, tag, breite) {
  const f = formel('fao-strahlung');
  const { ra, tageslaenge } = himmelsstrahlung(tag, breite);
  return (f.as + f.bs * Math.min(1, Math.max(0, sonne / tageslaenge))) * ra;
}

/** Sättigungsdampfdruck (kPa) bei Lufttemperatur t (°C), FAO-56 Gl. 11. */
export function saettigungsdampfdruck(t) {
  const f = formel('fao-dampfdruck');
  return f.e0 * Math.exp(f.a * t / (t + f.b));
}

/** Relative Feuchte (%) zur wärmsten Tageszeit: Dampfdruck des Tagesmittels, Sättigung bei der Höchsttemperatur. */
export function mittagsfeuchte(d) {
  const e = saettigungsdampfdruck(d.tmittel) * d.feuchte / 100;
  return Math.min(100, Math.max(1, 100 * e / saettigungsdampfdruck(d.tmax)));
}

/**
 * Referenzverdunstung ET0 eines Tages (mm) nach Penman-Monteith, FAO-56 Gl. 6; Bodenwärmestrom 0 (Tagesschritt).
 * @param {{ tag, tmittel, tmax, tmin, feuchte, wind, strahlung?, sonne? }} d °C, %, m/s in 10 m, MJ/m², h
 */
export function referenzverdunstung(d, hoehe_m = 0, breite = undefined) {
  const s = formel('fao-strahlung');
  const v = formel('fao-dampfdruck');
  const f = formel('fao-verdunstung');
  const { ra } = himmelsstrahlung(d.tag, breite);
  const rs = d.strahlung ?? globalstrahlung(d.sonne, d.tag, breite);
  const es = (saettigungsdampfdruck(d.tmax) + saettigungsdampfdruck(d.tmin)) / 2;
  const ea = Math.min(es, es * d.feuchte / 100);
  const steigung = v.steigung * saettigungsdampfdruck(d.tmittel) / (d.tmittel + v.b) ** 2;
  const druck = v.druck * ((v.t0 - v.gradient * hoehe_m) / v.t0) ** v.exponent;
  const gamma = v.psychrometer * druck;
  const rso = (s.klar + s.klar_je_m * hoehe_m) * ra;
  const k4 = ((d.tmax + f.kelvin_ir) ** 4 + (d.tmin + f.kelvin_ir) ** 4) / 2;
  const rnl = f.sigma * k4 * (f.feucht_a - f.feucht_b * Math.sqrt(ea)) * (f.wolken_a * Math.min(1, rs / rso) - f.wolken_b);
  const rn = (1 - f.albedo) * rs - rnl;
  const u2 = d.wind * f.wind_zaehler / Math.log(f.wind_a * annahme('wind-messhoehe') - f.wind_b);
  const zaehler = f.strahlung_mm * steigung * rn + gamma * f.wind / (d.tmittel + f.kelvin) * u2 * (es - ea);
  return Math.max(0, zaehler / (steigung + gamma * (1 + f.nenner * u2)));
}

/**
 * Klimatische Wasserbilanz je Tag: Niederschlag − Referenzverdunstung (mm), dazu die laufende Summe und der Index
 * `defizit` (mm, ≥ 0): aufgelaufener Mangel, den Regen wieder abbaut. Kein Bodenwasser, keine Speicherobergrenze.
 * Anschlussstelle Bodenfeuchte: Ein Bodenwassermodell liefert je Tag { tag, nfk } (% der nutzbaren Feldkapazität);
 * mitBodenfeuchte() hängt es an, ereignisseAusTageswerten (ausloeser.js) wertet `nfk` aus.
 * @returns {Array<{ tag, et0, kwb, summe, defizit }>}
 */
export function wasserbilanz(tage, hoehe_m = 0, o = {}) {
  let summe = 0;
  let defizit = o.defizitStart ?? 0;
  return tage.map((d) => {
    const et0 = referenzverdunstung(d, hoehe_m, o.breite);
    const kwb = d.niederschlag - et0;
    summe += kwb;
    defizit = Math.max(0, defizit - kwb);
    return { tag: d.tag, et0, kwb, summe, defizit };
  });
}

/** Hängt vorberechnete Bodenfeuchte (Array { tag, nfk } oder Funktion tag → nfk) an die Tageswerte an. */
export function mitBodenfeuchte(tage, quelle) {
  const f = typeof quelle === 'function' ? quelle : ((m) => (t) => m.get(t) ?? null)(new Map(quelle.map((x) => [x.tag, x.nfk])));
  return tage.map((d) => ({ ...d, nfk: f(d.tag) }));
}
