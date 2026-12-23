// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Liest Tageswerte des DWD (Datensatz „Tägliche Stationsbeobachtungen“ KL, CC BY 4.0) aus einem Ordner mit den
// entpackten Produktdateien produkt_klima_tag_<von>_<bis>_<Station>.txt. Die Rohdaten liegen nicht im Repository.

import fs from 'node:fs';
import path from 'node:path';

const FELDER = {
  boe: 'FX', wind: 'FM', niederschlag: 'RSK', sonne: 'SDK', schnee: 'SHK_TAG', dampfdruck: 'VPM', tmittel: 'TMK',
  feuchte: 'UPM', tmax: 'TXK', tmin: 'TNK', tminBoden: 'TGK',
};

/** Tag im Jahr (1–366). */
export function tagImJahr(j, m, t) {
  return Math.round((Date.UTC(j, m - 1, t) - Date.UTC(j, 0, 1)) / 86400000) + 1;
}

/** Alle Tage einer Station (fünfstellige Kennung), nach Datum; mehrere Ordner (historisch, laufend) werden vereinigt. */
export function liesStation(ordner, kennung) {
  const tage = new Map();
  for (const o of [].concat(ordner)) {
    for (const f of fs.readdirSync(o).filter((x) => x.startsWith('produkt_klima_tag_') && x.endsWith(`_${kennung}.txt`))) {
      const [kopf, ...zeilen] = fs.readFileSync(path.join(o, f), 'latin1').split('\n').filter(Boolean).map((z) => z.split(';').map((x) => x.trim()));
      const sp = Object.fromEntries(Object.entries(FELDER).map(([k, v]) => [k, kopf.indexOf(v)]));
      for (const z of zeilen) {
        const dat = z[1];
        if (tage.has(dat)) continue; // historisch (geprüft) vor laufend
        const jahr = +dat.slice(0, 4);
        const monat = +dat.slice(4, 6);
        const d = { jahr, monat, tag: tagImJahr(jahr, monat, +dat.slice(6, 8)) };
        for (const [k, i] of Object.entries(sp)) d[k] = i < 0 || +z[i] <= -900 ? null : +z[i];
        tage.set(dat, d);
      }
    }
  }
  return [...tage.entries()].sort((a, b) => (a[0] < b[0] ? -1 : 1)).map((x) => x[1]);
}
