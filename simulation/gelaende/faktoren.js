// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Standortfaktoren je Ort aus den Geländegrößen. Jede Funktion liefert neben dem Wert die Herkunft
// (Kennungen der Kennzahlen und Spielannahmen), aus denen er entstanden ist.

import { wert, spanne, annahme, herkunft } from './zahlen.js';
import { relativeEinstrahlung, strahlungsOptionen } from './strahlung.js';

const RAD = Math.PI / 180;
const begrenze = (x, a, b) => Math.min(b, Math.max(a, x));
const HERK = new Map();
/** Herkunftsliste zu Kennungen (zwischengespeichert; ins Protokoll beim ersten Aufruf). */
const herk = (ids) => {
  const key = ids.join('|');
  let h = HERK.get(key);
  if (!h) { h = [...new Set(ids)].map(herkunft); HERK.set(key, h); }
  return h;
};

export const ARTEN = ['buche', 'fichte', 'kiefer', 'eiche', 'laerche', 'douglasie', 'tanne', 'alh', 'aln'];

// ---------------------------------------------------------------------------------------------------------------
// Bonität

/**
 * Ein Glied der Thüringer Prüfung (sr-bwi-th-<gruppe>-<glied>) als Beitrag auf logarithmischer Skala.
 * Gesichert (95-%-Bereich schließt null aus) → voll; sonst halb bei passender Richtung, sonst null
 * (sa-bonitaet-gewichtung, sa-bonitaet-richtungen).
 */
export function thueringerGlied(gruppe, glied) {
  const kennung = `sr-bwi-th-${gruppe}-${glied}`;
  const p = wert(kennung);
  const [lo, hi] = spanne(kennung);
  const gesichert = lo > 0 || hi < 0;
  const g = annahme('sa-bonitaet-gewichtung');
  const richtung = annahme('sa-bonitaet-richtungen')[glied];
  const gewicht = gesichert ? g.gesichert : (Math.sign(p) === richtung ? g.unsicher_gleiche_richtung : g.unsicher_gegenrichtung);
  return { kennung, prozent: p, gesichert, gewicht, log: gewicht * Math.log(1 + p / 100) };
}

/**
 * Bonitätsfaktor (Faktor auf H100) einer Artengruppe des Kerns an einem Ort.
 * @param {object} o
 * @param {string} o.art Artengruppe des Kerns
 * @param {string} o.hangklasse 'tal' | 'unterhang' | 'ebene' | 'mittelhang' | 'oberhang' | 'ruecken'
 * @param {string} o.expositionsklasse 'eben' | 'schatthang' | 'sonnhang'
 * @param {number} o.neigung Grad
 * @param {boolean} [o.gruendigkeitGetrennt] true, wenn die Gründigkeit getrennt (z. B. aus der Standortskarte) eingeht
 * @returns {{ faktor, ungedeckelt, glieder: object[], deckel: number[], herkunft: object[] }}
 */
export function bonitaetFaktor({ art, hangklasse, expositionsklasse, neigung, gruendigkeitGetrennt = false }) {
  const ids = ['sa-bonitaet-artzuordnung', 'sa-bonitaet-gewichtung', 'sa-bonitaet-richtungen'];
  const gruppe = annahme('sa-bonitaet-artzuordnung')[art];
  if (!gruppe) throw new Error(`bonitaetFaktor: Artengruppe „${art}“ unbekannt`);
  const glieder = [];
  const boden = gruendigkeitGetrennt ? annahme('sa-bonitaet-boden-getrennt') : null;
  if (boden) ids.push('sa-bonitaet-boden-getrennt');
  const reliefAnteil = boden ? boden.anteil_relief : 1;

  // Hangposition
  const zuordnung = annahme('sa-bonitaet-hangklassen');
  ids.push('sa-bonitaet-hangklassen');
  const z = zuordnung[hangklasse];
  if (z === undefined) throw new Error(`bonitaetFaktor: Hangklasse „${hangklasse}“ unbekannt`);
  if (z) {
    const t = thueringerGlied(gruppe, z.glied);
    ids.push(t.kennung);
    let log = t.log * z.anteil;
    let begrenzt = false;
    if (z.grenze) {
      ids.push(z.grenze);
      const [lo, hi] = spanne(z.grenze);
      const grenzLog = z.glied === 'plateau' ? Math.log(lo) : Math.log(hi);
      if (z.glied === 'plateau' && log < grenzLog) { log = grenzLog; begrenzt = true; }
      if (z.glied === 'tal' && log > grenzLog) { log = grenzLog; begrenzt = true; }
    }
    log *= reliefAnteil;
    glieder.push({ glied: 'hangposition', klasse: hangklasse, ...t, anteil: z.anteil, begrenzt, reliefAnteil, log });
  }

  // Exposition (Bezug: ebene Lage)
  if (expositionsklasse === 'sonnhang' || expositionsklasse === 'schatthang') {
    const t = thueringerGlied(gruppe, expositionsklasse);
    ids.push(t.kennung);
    glieder.push({ glied: 'exposition', klasse: expositionsklasse, ...t });
  }

  // Neigung (linear je 10°, oben begrenzt)
  if (neigung === neigung && neigung > 0) {
    const t = thueringerGlied(gruppe, 'neigung');
    const obergrenze = annahme('sa-bonitaet-neigung-obergrenze');
    ids.push(t.kennung, 'sa-bonitaet-neigung-obergrenze');
    const zehntel = Math.min(neigung, obergrenze) / 10;
    glieder.push({ glied: 'neigung', grad: neigung, ...t, reliefAnteil, log: t.log * zehntel * reliefAnteil });
  }

  const summe = glieder.reduce((s, g) => s + g.log, 0);
  const deckel = boden ? boden.deckel : annahme('sa-bonitaet-deckel');
  if (!boden) ids.push('sa-bonitaet-deckel');
  const ungedeckelt = Math.exp(summe);
  return { faktor: begrenze(ungedeckelt, deckel[0], deckel[1]), ungedeckelt, glieder, deckel, herkunft: herk(ids) };
}

// ---------------------------------------------------------------------------------------------------------------
// Spätfrost

/** Spätfrostlage aus der Kaltluftstufe (0 keine, 1 mäßig, 2 stark). */
export function spaetfrostLage(kaltluftstufe) {
  const voll = wert('sr-spaetfrost-mulde-gegen-hang-30cm');
  const a = annahme('sa-spaetfrost-stufen');
  const kaelterK = kaltluftstufe >= 2 ? voll : kaltluftstufe === 1 ? voll * a.maessig_anteil : 0;
  return {
    stufe: kaltluftstufe, gefaehrdet: kaltluftstufe >= 1, kaelterK,
    herkunft: herk(['sa-kaltluft', 'sa-spaetfrost-stufen', 'sr-spaetfrost-mulde-gegen-hang-30cm']),
  };
}

// ---------------------------------------------------------------------------------------------------------------
// Sturm

/**
 * Gelände-Sturmfaktor aus dem Luv-Topex (Summe der Horizontwinkel in den beiden Luvrichtungen, Grad):
 * f = exp(−k · (T_luv − T_bezug)), gekappt. Richtung belegt, Stärke und Kappung Spielannahmen.
 */
export function sturmFaktor(topexLuv, topexBezug) {
  const k = annahme('sa-sturm-topex-steigung');
  const [lo, hi] = annahme('sa-sturm-kappung');
  const f = topexLuv === topexLuv ? begrenze(Math.exp(-k * (topexLuv - topexBezug)), lo, hi) : NaN;
  return {
    faktor: f, topexLuv, topexBezug,
    herkunft: herk(['sa-sturm-topex-steigung', 'sa-sturm-kappung', 'sa-sturm-topex-bezug', 'sa-sturm-hauptwindrichtung', 'sa-sturm-luv-fenster', 'rs-sturm-topex-grenzdistanz']),
  };
}

// ---------------------------------------------------------------------------------------------------------------
// Käfer- und Dürredisposition

let besonnungsBezugSpeicher = null;
/** Wärmebelastung des Bezugshangs (28° Süd), mit denselben Strahlungsoptionen gerechnet. */
export function besonnungsBezug(o = {}) {
  const opt = strahlungsOptionen(o);
  const key = JSON.stringify(opt);
  if (besonnungsBezugSpeicher && besonnungsBezugSpeicher.key === key) return besonnungsBezugSpeicher.wert;
  const b = annahme('sa-disposition-besonnung');
  const w = relativeEinstrahlung(b.neigung_grad, b.azimut_grad, opt);
  besonnungsBezugSpeicher = { key, wert: w };
  return w;
}

/** Besonnungsgrad 0..1 aus Wärmebelastung und Exposition. */
export function besonnung(waerme, expositionGrad, bezug = besonnungsBezug()) {
  const b = annahme('sa-disposition-besonnung');
  if (!(waerme === waerme) || !(expositionGrad === expositionGrad)) return 0;
  if (expositionGrad < b.sektor_grad[0] || expositionGrad > b.sektor_grad[1]) return 0;
  return begrenze((waerme - 1) / (bezug - 1), 0, 1);
}

/**
 * Käfer- und Dürredisposition: Faktor = min(Deckel, 1 + a_s · s + a_k · k), s Besonnungsgrad, k Kuppenanteil
 * (1 Rücken, oberhang_anteil am Oberhang). Nur die Richtung ist belegt.
 */
export function dispositionsFaktoren({ waerme, exposition, hangklasse, bezug }) {
  const st = annahme('sa-disposition-staerken');
  const s = besonnung(waerme, exposition, bezug);
  const k = hangklasse === 'ruecken' ? 1 : hangklasse === 'oberhang' ? st.oberhang_anteil : 0;
  const ids = ['sa-disposition-besonnung', 'sa-disposition-staerken', 'sa-strahlung', 'sr-strahlung-suedhang-28grad'];
  wert('sr-strahlung-suedhang-28grad');
  return {
    kaefer: Math.min(st.deckel, 1 + st.kaefer.besonnung * s + st.kaefer.kuppe * k),
    duerre: Math.min(st.deckel, 1 + st.duerre.besonnung * s + st.duerre.kuppe * k),
    besonnung: s, kuppe: k, herkunft: herk(ids),
  };
}

// ---------------------------------------------------------------------------------------------------------------
// Erntetechnik

export const ERNTEKLASSEN = ['gassen', 'radmaschine_grenze', 'traktionsbaender', 'traktionshilfswinde', 'seilkran', 'seilkran_ohne_rueckewege'];

function grenze(kennung) {
  const w = annahme('sa-ernte-spannenwahl');
  const [lo, hi] = spanne(kennung);
  return w === 'oben' ? hi : w === 'mitte' ? (lo + hi) / 2 : lo;
}

/** Schwellen der Erntetechnik in % Hangneigung (aus den Kennzahlen ve-…). */
export function ernteSchwellen() {
  return {
    gassen: grenze('ve-fe-gassen-hangneigung-max'),
    radmaschinen: grenze('ve-hang-grenze-radmaschinen'),
    traktionsbaender: wert('ve-hang-grenze-traktionsbaender'),
    seilkran: wert('ve-seil-einsatz-hangneigung'),
    rueckewegeEnde: wert('ve-fe-rueckewege-ende'),
  };
}

/**
 * Erntetechnik nach Hangneigung (Grad). Klassen:
 *   gassen                    bis zur Gassengrenze: Rückegassen in der Falllinie, Radmaschinen
 *   radmaschine_grenze        bis zur Grenze der Radmaschinen ohne Hilfsmittel
 *   traktionsbaender          bis zur Grenze mit Traktionsbändern
 *   traktionshilfswinde       bis zum Seilkran-Standard
 *   seilkran                  darüber
 *   seilkran_ohne_rueckewege  ab der Neigung, ab der keine Rückewege mehr gebaut werden
 */
export function ernteTechnik(neigungGrad) {
  const prozent = Math.tan(neigungGrad * RAD) * 100;
  const s = ernteSchwellen();
  let klasse;
  if (!(prozent === prozent)) klasse = null;
  else if (prozent <= s.gassen) klasse = 'gassen';
  else if (prozent <= s.radmaschinen) klasse = 'radmaschine_grenze';
  else if (prozent <= s.traktionsbaender) klasse = 'traktionsbaender';
  else if (prozent <= s.seilkran) klasse = 'traktionshilfswinde';
  else if (prozent < s.rueckewegeEnde) klasse = 'seilkran';
  else klasse = 'seilkran_ohne_rueckewege';
  return {
    klasse, hangneigungProzent: prozent, schwellen: s,
    herkunft: herk(['ve-fe-gassen-hangneigung-max', 've-hang-grenze-radmaschinen', 've-hang-grenze-traktionsbaender', 've-seil-einsatz-hangneigung', 've-fe-rueckewege-ende', 'sa-ernte-spannenwahl']),
  };
}
