// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Gesamtablauf: Geländegrößen eines Rasters, Standortfaktoren je Zelle, Werte je Bestand für die übrigen Module.

import { pruefeRaster, vergroebern, quantil, statistik } from './raster.js';
import {
  neigungExposition, expositionsklassen, lageindex, topex, luvRichtungen, senkentiefe, kaltluftlage, feuchteindex,
  EXPOSITIONSKLASSEN, HANGKLASSEN, KALTLUFTSTUFEN,
} from './relief.js';
import { waermebelastung, strahlungsOptionen } from './strahlung.js';
import {
  bonitaetFaktor, spaetfrostLage, sturmFaktor, dispositionsFaktoren, ernteTechnik, besonnungsBezug, ARTEN, ERNTEKLASSEN,
} from './faktoren.js';
import { annahme, herkunft, wert } from './zahlen.js';

/**
 * Berechnet alle Geländegrößen.
 * @param {object} raster Höhenraster { breite, hoehe, zelle_m, werte: Float32Array }
 * @param {object} [o]
 * @param {number|null} [o.zelle_m] Zielzellweite zum Vergröbern (Standard sa-zellweite; null = nicht vergröbern)
 * @param {number[]} [o.radien] TPI-Radien in m (Standard sa-tpi-radien)
 * @param {number} [o.hauptwind] Hauptwindrichtung in Grad (Standard sa-sturm-hauptwindrichtung)
 * @param {number} [o.grenzdistanz_m] Topex-Grenzdistanz (Standard rs-sturm-topex-grenzdistanz)
 * @param {object} [o.strahlung] Optionen der Wärmebelastung (siehe strahlung.js), z. B. { breiteGrad, horizont: true }
 * @param {boolean} [o.feuchte] Feuchteindex rechnen (Standard true)
 */
export function berechneGelaende(raster, o = {}) {
  pruefeRaster(raster);
  const zelle = o.zelle_m === undefined ? annahme('sa-zellweite') : o.zelle_m;
  const r = zelle && zelle !== raster.zelle_m ? vergroebern(raster, zelle) : raster;
  const zeiten = {};
  let t = performance.now();
  const takt = (name) => { const n = performance.now(); zeiten[name] = n - t; t = n; };

  const ne = neigungExposition(r); takt('neigung');
  const expoKlasse = expositionsklassen(ne.neigung, ne.exposition); takt('exposition');
  const lage = lageindex(r, ne.neigung, o.radien ?? annahme('sa-tpi-radien')); takt('tpi');
  const richtungen = luvRichtungen(o.hauptwind ?? annahme('sa-sturm-hauptwindrichtung'));
  const tx = topex(r, { richtungen, grenzdistanz_m: o.grenzdistanz_m ?? wert('rs-sturm-topex-grenzdistanz'), art: 'summe' }); takt('topex');
  const waerme = waermebelastung(r, { ...(o.strahlung ?? {}), neigung: ne.neigung, exposition: ne.exposition }); takt('strahlung');
  const tiefe = senkentiefe(r); takt('senken');
  const kaltluft = kaltluftlage(lage.klasseTal, ne.neigung, tiefe); takt('kaltluft');
  const feuchte = o.feuchte === false ? null : feuchteindex(r, ne.neigung); takt('feuchte');

  return {
    raster: r, neigung: ne.neigung, exposition: ne.exposition, expositionsklasse: expoKlasse,
    lage, hangklasse: lage.klasse, topexLuv: tx, waerme, senkentiefe: tiefe, kaltluft, feuchte,
    strahlungsOptionen: strahlungsOptionen(o.strahlung ?? {}),
    zeitenMs: zeiten,
    herkunft: [
      'sr-ebene-max-neigung', 'sr-sonnhang-azimut', 'sr-tpi-ebene-max-neigung', 'sa-tpi-schwellen', 'sa-tpi-kombination',
      ...(o.zelle_m === undefined ? ['sa-zellweite'] : []), ...(o.radien ? [] : ['sa-tpi-radien']),
      ...(o.hauptwind == null ? ['sa-sturm-hauptwindrichtung'] : []), 'sa-sturm-luv-fenster',
      ...(o.grenzdistanz_m == null ? ['rs-sturm-topex-grenzdistanz'] : []),
      'sa-strahlung', 'sa-strahlung-astronomie', ...(o.strahlung?.horizont ? ['sa-strahlung-horizont'] : []),
      'sa-kaltluft', ...(o.feuchte === false ? [] : ['sa-twi']),
    ].map(herkunft),
  };
}

/** Hangklasse für die Bonität: mit Schalter hochflaeche werden ebene Zellen über der Schwelle zur „hochflaeche“. */
function bonitaetsKlasse(g, p, hochflaeche) {
  const k = HANGKLASSEN[g.hangklasse[p]];
  if (!hochflaeche || k !== 'ebene') return k;
  return g.lage.zGross[p] > annahme('sa-bonitaet-hochflaeche').z_gross_mindest ? 'hochflaeche' : k;
}

/**
 * Standortfaktoren je Zelle als Raster.
 * @param {object} g Ergebnis von berechneGelaende
 * @param {object} [o] { arten, gruendigkeitGetrennt, hochflaeche, topexBezug }
 */
export function standortfaktoren(g, o = {}) {
  const n = g.neigung.length;
  const arten = o.arten ?? ARTEN;
  const bezug = o.topexBezug ?? quantil(g.topexLuv.werte, 0.5);
  const bonitaet = {};
  for (const art of arten) bonitaet[art] = new Float32Array(n).fill(NaN);
  const sturm = new Float32Array(n), kaefer = new Float32Array(n), duerre = new Float32Array(n);
  const spaetfrost = new Uint8Array(n), ernte = new Uint8Array(n).fill(255);
  const bBezug = besonnungsBezug(g.strahlungsOptionen);
  const speicher = new Map();
  const ids = new Set();
  for (let p = 0; p < n; p++) {
    const s = g.neigung[p];
    const hk = g.hangklasse[p], ek = g.expositionsklasse[p];
    if (!(s === s) || hk === 255 || ek === 255) {
      sturm[p] = kaefer[p] = duerre[p] = NaN;
      continue;
    }
    // Bonität hängt nur von Hangklasse, Expositionsklasse und (gerundeter) Neigung ab: Zwischenspeicher
    const sGerundet = Math.round(s * 10) / 10;
    const bk = bonitaetsKlasse(g, p, o.hochflaeche);
    for (const art of arten) {
      const key = `${art}|${bk}|${ek}|${sGerundet}`;
      let b = speicher.get(key);
      if (b === undefined) {
        const e = bonitaetFaktor({ art, hangklasse: bk, expositionsklasse: EXPOSITIONSKLASSEN[ek], neigung: sGerundet, gruendigkeitGetrennt: !!o.gruendigkeitGetrennt });
        for (const h of e.herkunft) ids.add(h.kennung);
        b = e.faktor;
        speicher.set(key, b);
      }
      bonitaet[art][p] = b;
    }
    sturm[p] = sturmFaktor(g.topexLuv.werte[p], bezug).faktor;
    const d = dispositionsFaktoren({ waerme: g.waerme[p], exposition: g.exposition[p], hangklasse: HANGKLASSEN[hk], bezug: bBezug });
    kaefer[p] = d.kaefer;
    duerre[p] = d.duerre;
    spaetfrost[p] = g.kaltluft[p];
    ernte[p] = ERNTEKLASSEN.indexOf(ernteTechnik(s).klasse);
  }
  if (o.hochflaeche) ids.add('sa-bonitaet-hochflaeche');
  for (const e of [sturmFaktor(0, 0), dispositionsFaktoren({ waerme: 1, exposition: 180, hangklasse: 'ebene', bezug: bBezug }), spaetfrostLage(0), ernteTechnik(0)]) {
    for (const h of e.herkunft) ids.add(h.kennung);
  }
  return {
    bonitaet, sturm, kaefer, duerre, spaetfrost, ernte, topexBezug: bezug,
    herkunft: [...ids].sort().map(herkunft),
  };
}

/**
 * Alle Werte einer Zelle mit Herkunft je Wert.
 * @param {object} g Ergebnis von berechneGelaende
 * @param {number} p Zellindex (Zeile · breite + Spalte)
 * @param {object} [o] { arten, gruendigkeitGetrennt, hochflaeche, topexBezug }
 */
export function standortAnZelle(g, p, o = {}) {
  const arten = o.arten ?? ARTEN;
  const hk = HANGKLASSEN[g.hangklasse[p]] ?? null, ek = EXPOSITIONSKLASSEN[g.expositionsklasse[p]] ?? null;
  const bezug = o.topexBezug ?? quantil(g.topexLuv.werte, 0.5);
  const s = g.neigung[p];
  const bonitaet = {};
  const bk = hk ? bonitaetsKlasse(g, p, o.hochflaeche) : null;
  if (hk && ek) for (const art of arten) bonitaet[art] = bonitaetFaktor({ art, hangklasse: bk, expositionsklasse: ek, neigung: s, gruendigkeitGetrennt: !!o.gruendigkeitGetrennt });
  return {
    index: p,
    hoehe: g.raster.werte[p],
    neigung: s, exposition: g.exposition[p], expositionsklasse: ek,
    tpi: { klein: g.lage.klein[p], gross: g.lage.gross[p], z: g.lage.z[p] }, hangklasse: hk,
    topexLuv: g.topexLuv.werte[p], topexReichweite: g.topexLuv.reichweite[p],
    waermebelastung: g.waerme[p], senkentiefe: g.senkentiefe[p], kaltluft: KALTLUFTSTUFEN[g.kaltluft[p]],
    feuchteRang: g.feuchte ? g.feuchte.rang[p] : null,
    bonitaet,
    spaetfrost: spaetfrostLage(g.kaltluft[p]),
    sturm: sturmFaktor(g.topexLuv.werte[p], bezug),
    disposition: dispositionsFaktoren({ waerme: g.waerme[p], exposition: g.exposition[p], hangklasse: hk, bezug: besonnungsBezug(g.strahlungsOptionen) }),
    ernte: ernteTechnik(s),
  };
}

/**
 * Werte je Bestand, zugeschnitten auf die Schnittstellen der übrigen Module (siehe README).
 * @param {object} g Ergebnis von berechneGelaende
 * @param {object} f Ergebnis von standortfaktoren
 * @param {Iterable<number>|Uint8Array} zellen Zellindizes des Bestands oder Maske (1 = gehört dazu) der Länge breite·hoehe
 */
export function bestandWerte(g, f, zellen) {
  const n = g.neigung.length;
  let idx;
  if (zellen instanceof Uint8Array && zellen.length === n) { idx = []; for (let p = 0; p < n; p++) if (zellen[p]) idx.push(p); }
  else idx = [...zellen];
  idx = idx.filter((p) => g.neigung[p] === g.neigung[p] && g.hangklasse[p] !== 255);
  if (!idx.length) throw new Error('bestandWerte: keine gültigen Zellen');
  const mehrheit = annahme('sa-bestand-mehrheit');
  const anteil = (bed) => idx.filter(bed).length / idx.length;
  const mittel = (a) => idx.reduce((s, p) => s + a[p], 0) / idx.length;
  const geoMittel = (a) => Math.exp(idx.reduce((s, p) => s + Math.log(a[p]), 0) / idx.length);
  const hangAnteile = Object.fromEntries(HANGKLASSEN.map((k, c) => [k, anteil((p) => g.hangklasse[p] === c)]));
  const anteilKuppe = hangAnteile.ruecken + hangAnteile.oberhang;
  const anteilSonnhang = anteil((p) => g.expositionsklasse[p] === 2);
  const neigungProzent = idx.reduce((s, p) => s + Math.tan(g.neigung[p] * Math.PI / 180) * 100, 0) / idx.length;
  const bonitaet = {};
  for (const art of Object.keys(f.bonitaet)) bonitaet[art] = geoMittel(f.bonitaet[art]);
  const spaetAnteil = anteil((p) => f.spaetfrost[p] >= 1);
  return {
    zellen: idx.length,
    flaeche_ha: idx.length * g.raster.zelle_m ** 2 / 10000,
    hoeheUeberNN: mittel(g.raster.werte),
    hangAnteile, anteilKuppe, anteilSonnhang,
    // Kontext des Ereignismoduls (Ja/Nein-Merkmale, Mehrheitsregel sa-bestand-mehrheit; hangneigung in %, seit dessen
    // Stand 8 der Lagefaktor der Buche bei Dürre)
    kontext: {
      kuppe: anteilKuppe >= mehrheit,
      exposition: anteilSonnhang >= mehrheit ? 'sued' : undefined,
      hoeheUeberNN: mittel(g.raster.werte),
      hangneigung: neigungProzent,
    },
    // Faktoren, für die die übrigen Module noch keinen Eingang haben (siehe README)
    bonitaetFaktor: bonitaet,
    sturmFaktor: mittel(f.sturm),
    kaeferFaktor: mittel(f.kaefer),
    duerreFaktor: mittel(f.duerre),
    spaetfrost: { anteilGefaehrdet: spaetAnteil, anteilStark: anteil((p) => f.spaetfrost[p] === 2) },
    // Gelände für das Wirtschaftsmodul: hiebAuswerten(..., { gelaende: { hangneigung } })
    gelaende: { hangneigung: neigungProzent },
    feuchteRang: g.feuchte ? mittel(g.feuchte.rang) : null,
    herkunft: ['sa-bestand-mehrheit'].map(herkunft),
  };
}

export { statistik };
