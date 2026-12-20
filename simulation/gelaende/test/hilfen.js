// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Künstliche Raster mit bekanntem Ergebnis für die Prüfungen.

import assert from 'node:assert/strict';
import { rasterAusFunktion } from '../raster.js';

export const nah = (ist, soll, tol, text = '') => assert.ok(Math.abs(ist - soll) <= tol, `${text} ist ${ist}, soll ${soll} ± ${tol}`);

/** Winkelabstand zweier Azimute (Grad, 0..180). */
export const winkelAbstand = (a, b) => { const d = Math.abs(((a - b) % 360 + 360) % 360); return Math.min(d, 360 - d); };

/** Index der Zelle, deren Mitte dem Punkt (x nach Osten, y nach Norden, m ab Südwestecke) am nächsten liegt. */
export function zelleBei(r, x, y) {
  const i = Math.round(x / r.zelle_m - 0.5), j = r.hoehe - 1 - Math.round(y / r.zelle_m - 0.5);
  return j * r.breite + i;
}

/** Schiefe Ebene: Neigung (Grad) mit Gefälle in Richtung exposition (Grad). */
export function schiefeEbene(neigungGrad, expositionGrad, breite = 40, hoehe = 30, zelle = 5) {
  const t = Math.tan(neigungGrad * Math.PI / 180), a = expositionGrad * Math.PI / 180;
  // Höhe nimmt in Richtung (sin a, cos a) ab
  return rasterAusFunktion(breite, hoehe, zelle, (x, y) => 300 - t * (x * Math.sin(a) + y * Math.cos(a)));
}

/** Kegel mit Spitze in der Mitte, Gefälle steigung (m/m) nach allen Seiten. */
export function kegel(steigung = 0.3, breite = 81, hoehe = 81, zelle = 5) {
  const cx = breite * zelle / 2, cy = hoehe * zelle / 2;
  return rasterAusFunktion(breite, hoehe, zelle, (x, y) => 400 - steigung * Math.hypot(x - cx, y - cy));
}

/** Rinne (V-Tal) in Nord-Süd-Richtung mit Achse in der Mitte, Flanken mit flanke (m/m), Längsgefälle nach Süden. */
export function rinne(flanke = 0.25, laengs = 0.02, breite = 81, hoehe = 121, zelle = 5) {
  const cx = breite * zelle / 2;
  return rasterAusFunktion(breite, hoehe, zelle, (x, y) => 200 + flanke * Math.abs(x - cx) + laengs * y);
}

/** Sattel z = c · (x² − y²) um die Mitte (harmonische Fläche: Kreismittel = Mittelpunktswert). */
export function sattel(c = 0.0005, breite = 101, hoehe = 101, zelle = 5) {
  const cx = breite * zelle / 2, cy = hoehe * zelle / 2;
  return rasterAusFunktion(breite, hoehe, zelle, (x, y) => 300 + c * ((x - cx) ** 2 - (y - cy) ** 2));
}

/** Kreisrundes Plateau (Radius rp) mit Böschung (Gefälle s) zur Ebene darunter (Höhenunterschied dh). */
export function plateau(rp = 300, s = 0.4, dh = 50, breite = 200, hoehe = 200, zelle = 5) {
  const cx = breite * zelle / 2, cy = hoehe * zelle / 2;
  return rasterAusFunktion(breite, hoehe, zelle, (x, y) => {
    const d = Math.hypot(x - cx, y - cy);
    return 100 + Math.max(0, Math.min(dh, dh - s * (d - rp)));
  });
}

/** Unregelmäßige, glatte Fläche aus Wellen (für Eigenschaftsprüfungen). */
export function wellen(breite = 60, hoehe = 50, zelle = 5) {
  return rasterAusFunktion(breite, hoehe, zelle, (x, y) => 300 + 12 * Math.sin(x / 47) * Math.cos(y / 61) + 6 * Math.sin((x + 2 * y) / 33) + 0.05 * x);
}

/** Schüssel (geschlossene Senke) in einer Ebene. */
export function schuessel(tiefe = 2, radius = 40, breite = 41, hoehe = 41, zelle = 5) {
  const cx = breite * zelle / 2, cy = hoehe * zelle / 2;
  return rasterAusFunktion(breite, hoehe, zelle, (x, y) => {
    const d = Math.hypot(x - cx, y - cy);
    return 100 + 0.01 * x - (d < radius ? tiefe * (1 - (d / radius) ** 2) : 0);
  });
}
