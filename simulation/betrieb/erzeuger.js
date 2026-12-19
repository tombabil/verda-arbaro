// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Startbestände aus Szenariodaten. Alle Zahlen kommen aus der Wissensbasis (Ertragstafeln, Stammzahlkurve)
// oder aus koeffizienten.json des Kerns; das Szenario nennt nur Kennungen, Alter, Fläche und Mischungsanteile.

import * as K from '../kern/index.js';
import { reihe } from './daten.js';

/** Löst Verweise der Form { kern: 'pfad.im.koeffizienten' } auf. */
function aufloesen(x) {
  if (x && typeof x === 'object' && typeof x.kern === 'string') {
    let v = K.KOEFFIZIENTEN;
    for (const t of x.kern.split('.')) {
      v = v?.[t];
      if (v === undefined) throw new Error(`Betrieb: ${x.kern} fehlt in koeffizienten.json`);
    }
    return v;
  }
  return x;
}

/** Standort eines Bestands aus den Szenariodaten (Verweise aufgelöst). */
export function standortAus(def = {}) {
  const st = { ...def };
  if (st.ansamungHintergrund) st.ansamungHintergrund = aufloesen(st.ansamungHintergrund);
  return st;
}

/** Tafelwerte einer Ertragstafel (Kürzel wie 'fi-h31') in einem Alter; H100 = Oberhöhe im Alter 100. */
export function tafelwerte(tafel, alter) {
  const g = (x) => {
    const r = reihe(`et-${tafel}-${x}`);
    if (!r.has(alter)) throw new Error(`Betrieb: Ertragstafel ${tafel} hat kein Alter ${alter}`);
    return r.get(alter);
  };
  return {
    N: g('stammzahl'), dg: g('dg'), dweise: g('dweise'), oberhoehe: g('oberhoehe'), mittelhoehe: g('mittelhoehe'),
    h100: reihe(`et-${tafel}-oberhoehe`).get(100),
  };
}

/**
 * Erzeugt einen Kern-Bestand.
 * @param {object} def { flaeche, standort, start: { typ: 'ertragstafel', alter, teile: [{ art, tafel, anteil }] }
 *   | { typ: 'plenter', art, zieldurchmesser } }
 * @param {() => number} zufall
 */
export function startbestand(def, zufall) {
  const standort = standortAus(def.standort);
  const s = def.start;
  let b;
  if (s.typ === 'ertragstafel') {
    const bonitaet = { ...(typeof standort.bonitaet === 'object' ? standort.bonitaet : {}) };
    const teile = s.teile.map((t) => ({ ...t, w: tafelwerte(t.tafel, s.alter) }));
    for (const t of teile) if (bonitaet[t.art] == null) bonitaet[t.art] = t.w.h100;
    const st = { ...standort, bonitaet };
    b = K.erzeugeBestand({ flaeche: def.flaeche, standort: st, jahr: def.jahr ?? 0 });
    for (const t of teile) {
      const teil = K.ausErtragstafel({
        art: t.art, flaeche: def.flaeche, alter: s.alter, N: t.w.N * (t.anteil ?? 1), dg: t.w.dg, dweise: t.w.dweise,
        oberhoehe: t.w.oberhoehe, mittelhoehe: t.w.mittelhoehe, standort: st, zufall,
      });
      for (const x of teil.baeume) {
        K.pflanzeBaum(b, { art: x.art, bhd: x.bhd, hoehe: x.hoehe, alter: x.alter, n: x.n, x: x.x, y: x.y });
      }
    }
  } else if (s.typ === 'plenter') {
    const zd = s.zieldurchmesser;
    const a = K.KOEFFIZIENTEN.literatur[`stammzahlkurve-parameter-a-zd${zd}-th`].wert;
    b = K.ausVerteilung({ flaeche: def.flaeche, zufall, klassen: K.plenterKlassen(a, zd, s.art), standort, jahr: def.jahr ?? 0 });
  } else {
    throw new Error(`Betrieb: unbekannter Starttyp ${s.typ}`);
  }
  K.verjuengungInsGleichgewicht(b);
  return b;
}
