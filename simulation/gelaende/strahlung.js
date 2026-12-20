// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Wärmebelastung als eigene, physikalisch hergeleitete Größe: potentielle direkte Sonneneinstrahlung auf die
// geneigte Fläche relativ zur Ebene, gemittelt über die Tage eines Zeitraums (Standard Vegetationszeit).
//
// Herleitung (Lehrbuchgeometrie, keine übernommenen Regressionskoeffizienten):
//   Deklination   δ = asin( sin ε · sin(2π · (Tag − Tag_Frühlingsanfang) / Tage_Jahr) )
//   Sonnenvektor  (Ost, Nord, Oben) = (−cos δ · sin ω,  cos φ · sin δ − sin φ · cos δ · cos ω,
//                                     sin φ · sin δ + cos φ · cos δ · cos ω),   ω = Stundenwinkel, φ = Breite
//   Flächennormale (sin β · sin α,  sin β · cos α,  cos β),  β = Neigung, α = Exposition
//   Einstrahlung   Σ max(0, Normale · Sonne) · τ^(1 / sin h)  über alle Zeitschritte mit Sonnenhöhe h > 0
//                  (τ = Durchlässigkeit der klaren Atmosphäre im Zenit; τ = 1 heißt: ohne Atmosphäre)
//   Wärmebelastung = Einstrahlung(β, α) / Einstrahlung(Ebene)
// Mit Horizontabschattung zählt ein Zeitschritt nur, wenn die Sonne höher steht als der Horizontwinkel in ihrer
// Richtung (lineare Interpolation zwischen den berechneten Richtungen). Der Abstand Erde–Sonne, Bewölkung und
// diffuse Strahlung fehlen; ein isotroper Diffusanteil kann über diffusAnteil zugemischt werden.
// Der Heat Load Index nach McCune & Keon wird NICHT nachgebaut.

import { annahme } from './zahlen.js';
import { horizontwinkel, neigungExposition } from './relief.js';
import { pruefeRaster } from './raster.js';

const RAD = Math.PI / 180;

/** Standardeinstellungen aus den Spielannahmen. */
export function strahlungsOptionen(o = {}) {
  const s = annahme('sa-strahlung');
  return {
    breiteGrad: o.breiteGrad ?? s.breite_grad,
    tagVon: o.tagVon ?? s.tag_von,
    tagBis: o.tagBis ?? s.tag_bis,
    tagSchritt: o.tagSchritt ?? s.tag_schritt,
    minutenSchritt: o.minutenSchritt ?? s.minuten_schritt,
    durchlaessigkeit: o.durchlaessigkeit ?? s.durchlaessigkeit,
    diffusAnteil: o.diffusAnteil ?? s.diffus_anteil,
  };
}

/** Liste der Sonnenstände { ost, nord, oben, azimut (Grad), hoehe (Grad), gewicht } über den Zeitraum. */
export function sonnenstaende(o = {}) {
  const opt = strahlungsOptionen(o);
  const astro = annahme('sa-strahlung-astronomie');
  const eps = astro.schiefe_ekliptik_grad * RAD, phi = opt.breiteGrad * RAD;
  const dOmega = (opt.minutenSchritt / astro.minuten_tag) * 2 * Math.PI;
  const liste = [];
  for (let tag = opt.tagVon; tag <= opt.tagBis; tag += opt.tagSchritt) {
    const delta = Math.asin(Math.sin(eps) * Math.sin(2 * Math.PI * (tag - astro.tag_fruehlingsanfang) / astro.tage_jahr));
    for (let omega = -Math.PI + dOmega / 2; omega < Math.PI; omega += dOmega) {
      const oben = Math.sin(phi) * Math.sin(delta) + Math.cos(phi) * Math.cos(delta) * Math.cos(omega);
      if (oben <= 0) continue;
      const ost = -Math.cos(delta) * Math.sin(omega);
      const nord = Math.cos(phi) * Math.sin(delta) - Math.sin(phi) * Math.cos(delta) * Math.cos(omega);
      const gewicht = opt.durchlaessigkeit >= 1 ? 1 : Math.pow(opt.durchlaessigkeit, 1 / oben);
      let az = Math.atan2(ost, nord) / RAD;
      if (az < 0) az += 360;
      liste.push({ ost, nord, oben, azimut: az, hoehe: Math.asin(oben) / RAD, gewicht });
    }
  }
  return liste;
}

function einstrahlung(stand, neigungGrad, expositionGrad) {
  const b = neigungGrad * RAD;
  const a = (expositionGrad === expositionGrad ? expositionGrad : 0) * RAD;
  const nx = Math.sin(b) * Math.sin(a), ny = Math.sin(b) * Math.cos(a), nz = Math.cos(b);
  let s = 0;
  for (let k = 0; k < stand.length; k++) {
    const st = stand[k];
    const c = nx * st.ost + ny * st.nord + nz * st.oben;
    if (c > 0) s += c * st.gewicht;
  }
  return s;
}

/**
 * Wärmebelastung eines Orts: direkte Einstrahlung auf die Fläche (Neigung, Exposition in Grad) relativ zur Ebene.
 * Ohne Horizontabschattung.
 */
export function relativeEinstrahlung(neigungGrad, expositionGrad, o = {}) {
  const opt = strahlungsOptionen(o);
  const stand = o.stand ?? sonnenstaende(opt);
  const eben = einstrahlung(stand, 0, 0);
  const direkt = einstrahlung(stand, neigungGrad, expositionGrad) / eben;
  return mischeDiffus(direkt, neigungGrad, opt.diffusAnteil);
}

function mischeDiffus(direkt, neigungGrad, k) {
  if (!k) return direkt;
  return (1 - k) * direkt + k * (1 + Math.cos(neigungGrad * RAD)) / 2;
}

/**
 * Wärmebelastung je Zelle eines Rasters.
 * @param {object} r Höhenraster
 * @param {object} [o] Strahlungsoptionen; horizont: true schaltet die einfache Horizontabschattung ein
 *   (Richtungen und Distanz aus sa-strahlung-horizont); neigung/exposition können vorberechnet übergeben werden.
 */
export function waermebelastung(r, o = {}) {
  pruefeRaster(r);
  const opt = strahlungsOptionen(o);
  const stand = sonnenstaende(opt);
  const ne = o.neigung && o.exposition ? { neigung: o.neigung, exposition: o.exposition } : neigungExposition(r);
  const n = r.breite * r.hoehe;
  const eben = einstrahlung(stand, 0, 0);
  const out = new Float32Array(n);
  let hor = null, richtungen = null;
  if (o.horizont) {
    const h = annahme('sa-strahlung-horizont');
    richtungen = [];
    for (let k = 0; k < h.richtungen; k++) richtungen.push((360 * k) / h.richtungen);
    hor = richtungen.map((az) => horizontwinkel(r, az, h.distanz_m).winkel);
  }
  // Je Sonnenstand: Nachbarrichtungen und Gewicht der Interpolation (einmal vorab)
  let sektor = null;
  if (hor) {
    const m = richtungen.length;
    sektor = stand.map((st) => {
      const t = (st.azimut / 360) * m;
      const u = Math.floor(t) % m;
      return { u, o: (u + 1) % m, f: t - Math.floor(t) };
    });
  }
  // Ohne Horizont hängt das Ergebnis nur von Neigung und Exposition ab: Zwischenspeicher auf 0,1°.
  const speicher = new Map();
  for (let p = 0; p < n; p++) {
    const s = ne.neigung[p];
    if (!(s === s)) { out[p] = NaN; continue; }
    const e = ne.exposition[p];
    if (!hor) {
      const key = Math.round(s * 10) * 4000 + (e === e ? Math.round(e * 10) : 3999);
      let v = speicher.get(key);
      if (v === undefined) {
        v = mischeDiffus(einstrahlung(stand, Math.round(s * 10) / 10, e === e ? Math.round(e * 10) / 10 : NaN) / eben, s, opt.diffusAnteil);
        speicher.set(key, v);
      }
      out[p] = v;
      continue;
    }
    const b = s * RAD, a = (e === e ? e : 0) * RAD;
    const nx = Math.sin(b) * Math.sin(a), ny = Math.sin(b) * Math.cos(a), nz = Math.cos(b);
    let summe = 0;
    for (let k = 0; k < stand.length; k++) {
      const st = stand[k], sk = sektor[k];
      const hu = hor[sk.u][p], ho = hor[sk.o][p];
      const hw = (hu === hu ? hu : -90) * (1 - sk.f) + (ho === ho ? ho : -90) * sk.f;
      if (st.hoehe <= hw) continue;
      const c = nx * st.ost + ny * st.nord + nz * st.oben;
      if (c > 0) summe += c * st.gewicht;
    }
    out[p] = mischeDiffus(summe / eben, s, opt.diffusAnteil);
  }
  return out;
}
