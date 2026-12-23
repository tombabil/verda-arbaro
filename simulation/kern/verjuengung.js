// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Verjüngungsschicht unterhalb der Derbholzschwelle: Kohorten je Art × Höhenklasse.
// Jedes Jahr: Ansamung in die unterste Klasse, Überleben nach Bodenlicht,
// Aufstieg mit dem Anteil Höhenzuwachs/Klassenbreite, aus der obersten Klasse
// Einwuchs in die Baumliste. Parameter: koeffizienten.json → verjuengung.
// Optional wirkt Wild (Verbiss, Fegen) je Art und Höhenklasse über Faktoren aus dem Wildmodul
// (simulation/wild/KOPPLUNG.md): Überleben × (1 − zusatzsterberate), Höhenzuwachs × zuwachsfaktor.
// Ohne Wildangabe rechnet die Schicht genau wie zuvor.
// Einheit (Stand 3): wirkliche Pflanzen je ha ab 0,1 m Höhe; gepflanzte Pflanzen zählen in derselben Einheit.

import { KOEFFIZIENTEN as K, ARTEN } from './arten.js';

const V = K.verjuengung;
export const HOEHENKLASSEN = V.hoehenklassen_m;
const H_SCHWELLE = V.ansamung_kalibrierung.hoehe_derbholzschwelle_m_annahme;

/** Leere Verjüngungsschicht. */
export function leereVerjuengung() {
  const v = {};
  for (const a of ARTEN) v[a] = HOEHENKLASSEN.map(() => ({ n: 0, alter: 0 }));
  return v;
}

/**
 * Höhenzuwachs (m/a) nach Ligot u. a.: iH = b·√H/(1 + exp(1 - L/c)), H in cm, iH in cm/a. Stand 4: Arten mit eigener
 * Licht-Höhen-Beziehung (hoehenzuwachs_stand4, bisher Tanne) rechnen iH = b·H^e·L/(L + k).
 */
export function hoehenzuwachs(art, licht, h) {
  const s4 = V.hoehenzuwachs_stand4?.arten?.[art];
  if (s4) return (s4.b * (h * 100) ** s4.e * licht) / (licht + s4.k) / 100;
  const lz = V.ligot[V.ligot_zuordnung[art]];
  return (lz.b * Math.sqrt(h * 100)) / (1 + Math.exp(1 - licht / lz.c)) / 100;
}

/**
 * Höhenzuwachs (m/a) der Klasse k (Klassenmitte); ab der Klassenuntergrenze hoehenzuwachs_faktor_ab_m mit dem
 * kalibrierten Faktor hoehenzuwachs_faktor_ueber_3m (Stand 3; ohne Angabe 1).
 */
function klassenZuwachs(art, licht, k) {
  const [lo, hiRoh] = HOEHENKLASSEN[k];
  const hi = hiRoh == null ? H_SCHWELLE : hiRoh;
  const f = V.hoehenzuwachs_faktor_ueber_3m != null && lo >= V.hoehenzuwachs_faktor_ab_m ? V.hoehenzuwachs_faktor_ueber_3m : 1;
  return hoehenzuwachs(art, licht, (lo + hi) / 2) * f;
}

/**
 * Belegung der Schicht für die Selbstausdünnung (Stand 3): D = Σ n / N_max(Klassenmitte) über Arten und Klassen,
 * N_max(h) = n_max_bei_h0 · (h/h0)^(−exponent). Ohne Angabe 0 (keine Ausdünnung).
 */
export function belegung(verj) {
  const sd = V.selbstduennung;
  if (!sd) return 0;
  let d = 0;
  for (let k = 0; k < HOEHENKLASSEN.length; k++) {
    const [lo, hiRoh] = HOEHENKLASSEN[k];
    const hm = (lo + (hiRoh == null ? H_SCHWELLE : hiRoh)) / 2;
    const nMax = sd.n_max_bei_h0 * (hm / sd.h0_m) ** -sd.exponent;
    let n = 0;
    for (const a of ARTEN) n += verj[a][k].n;
    d += n / nMax;
  }
  return d;
}

/**
 * Wildfaktoren einer Art und Höhenklasse aus der Rückgabe `verbiss.arten` des Wildmoduls
 * ({ art: [{ zuwachsfaktor, zusatzsterberate }, … je Höhenklasse] }); null, wenn nichts angegeben ist.
 */
function wildFaktor(wild, art, k) {
  if (!wild) return null;
  const w = wild[art]?.[k];
  if (!w) return null;
  return { zuwachs: w.zuwachsfaktor ?? 1, sterben: w.zusatzsterberate ?? 0 };
}

/** Jährliche Sterberate der Verjüngung in Abhängigkeit vom Bodenlicht (%). */
export function sterberate(art, licht) {
  const mS = V.schattensterben_je_jahr[V.schattensterben_zuordnung[art]];
  const komp = V.kompensation_licht_prozent[V.kompensation_zuordnung[art]];
  const voll = V.licht_volle_ueberlebensrate_prozent;
  const m0 = V.sterben_bei_vollem_licht_je_jahr;
  if (licht <= komp) return Math.min(0.5, (mS * komp) / Math.max(licht, komp / 2));
  if (licht >= voll) return m0;
  return mS + ((m0 - mS) * (licht - komp)) / (voll - komp);
}

/** Artenanteile der Ansamung: alpha·örtlicher Grundflächenanteil + (1 - alpha)·Hintergrund. */
export function ansamungsanteile(anteileOrt, hintergrund) {
  const m = K.einwuchs.modelle.artenmischung;
  const q = hintergrund || m.hintergrund_q;
  let summeQ = 0;
  for (const a of ARTEN) summeQ += q[a] || 0;
  let summeOrt = 0;
  for (const a of ARTEN) summeOrt += anteileOrt[a] || 0;
  const alpha = summeOrt > 0 ? m.alpha_oertlich : 0;
  const p = {};
  for (const a of ARTEN) {
    const ort = summeOrt > 0 ? (anteileOrt[a] || 0) / summeOrt : 0;
    p[a] = alpha * ort + (1 - alpha) * ((q[a] || 0) / summeQ);
  }
  return p;
}

/**
 * Mindestzuwachs einer Klasse, wenn er erst ab extra.mindestAb (m) gilt: Darunter wächst die Pflanze nach der
 * Lichtgleichung, die Zeiten beider Strecken zählen zusammen (sa-raster-hoehenzuwachs). Nie kleiner als iH.
 */
function abHoehe(art, extra, k, mindest, iH) {
  const [lo, hi] = HOEHENKLASSEN[k];
  const ab = extra.mindestAb;
  if (!(ab > lo)) return mindest;
  const unten = hoehenzuwachs(art, extra.lichtHoehe, (lo + ab) / 2);
  return Math.max(iH, (hi - lo) / ((ab - lo) / unten + (hi - ab) / mindest));
}

/**
 * Ein Jahr Verjüngungsschicht. Gibt die Zahl der Pflanzen je ha und Art zurück,
 * die die Derbholzschwelle erreichen (Einwuchs), mit ihrem mittleren Alter.
 * @param {object} verj Verjüngungsschicht (wird verändert)
 * @param {number} licht Bodenlicht in %
 * @param {object} anteile Artenanteile der Ansamung (Summe 1)
 * @param {number} ansamung Pflanzen je ha und Jahr in die unterste Klasse
 * @param {object} [wild] Wildfaktoren je Art und Höhenklasse (Rückgabe `verbiss.arten` des Wildmoduls);
 *   fehlt die Angabe, gilt Zuwachsfaktor 1 und Zusatzsterben 0
 * @param {object} [extra] freiwillig: { ansamungsfaktor: { art: Faktor } (Mastregel, mast.js),
 *   kultur: { art: { anteil, ueberleben } } (Kulturen, kultur.js → kulturMischung), lichtHoehe: Licht (%) nur für den
 *   Höhenzuwachs, mindestzuwachs: { art: m/a }, mindestAb: Höhe (m), ab der er gilt (alle aus verjuengungsraster.js) }; ohne Angabe wie bisher
 */
export function verjuengungsJahr(verj, licht, anteile, ansamung, wild = null, extra = null) {
  const einwuchs = {};
  const D = belegung(verj);
  const ausduennung = D > 1 ? 1 / D : 1;
  for (const a of ARTEN) {
    const klassen = verj[a];
    const m = sterberate(a, licht);
    const ku = extra?.kultur?.[a];
    const ueberlebensanteil = ku ? ku.anteil * ku.ueberleben + (1 - ku.anteil) * (1 - m) : 1 - m;
    const fA = extra?.ansamungsfaktor?.[a] ?? 1;
    let zufluss = { n: ansamung * (anteile[a] || 0) * fA, alter: 0 };
    for (let k = 0; k < klassen.length; k++) {
      const [lo, hiRoh] = HOEHENKLASSEN[k];
      const hi = hiRoh == null ? H_SCHWELLE : hiRoh;
      const kl = klassen[k];
      const w = wildFaktor(wild, a, k);
      let ueberlebt = kl.n * ueberlebensanteil * ausduennung;
      let iH = klassenZuwachs(a, extra?.lichtHoehe ?? licht, k);
      if (extra?.mindestzuwachs?.[a] > iH) iH = abHoehe(a, extra, k, extra.mindestzuwachs[a], iH);
      if (w) {
        ueberlebt *= 1 - w.sterben;
        iH *= w.zuwachs;
      }
      const auf = Math.min(1, iH / (hi - lo));
      const aufsteiger = ueberlebt * auf;
      const bleiben = ueberlebt - aufsteiger;
      const alterAlt = kl.alter + 1;
      const nNeu = bleiben + zufluss.n;
      kl.alter = nNeu > 0 ? (bleiben * alterAlt + zufluss.n * zufluss.alter) / nNeu : 0;
      kl.n = nNeu;
      zufluss = { n: aufsteiger, alter: alterAlt };
    }
    einwuchs[a] = zufluss;
  }
  return einwuchs;
}

/** Pflanzen je ha und Art in der Verjüngungsschicht (alle Klassen). */
export function verjuengungSumme(verj) {
  const s = {};
  for (const a of ARTEN) s[a] = verj[a].reduce((t, k) => t + k.n, 0);
  return s;
}

/**
 * Setzt die Verjüngungsschicht auf den Gleichgewichtszustand bei gegebenem Licht, Artenanteilen und
 * Ansamung (für Startbestände, deren Verjüngung nicht bekannt ist). Je Klasse gilt im Gleichgewicht
 * n = Zufluss/(1 - (1 - m)(1 - p)); das Alter ist die Summe der mittleren Verweildauern der unteren
 * Klassen plus die halbe Verweildauer der eigenen Klasse. Mit `wild` (wie bei verjuengungsJahr) gilt das
 * Gleichgewicht unter Wildeinfluss: Überleben (1 − m)(1 − Zusatzsterben), Aufstieg mit dem gekürzten Höhenzuwachs.
 */
export function verjuengungGleichgewicht(verj, licht, anteile, ansamung, wild = null) {
  for (const a of ARTEN) {
    const m0 = sterberate(a, licht);
    let zufluss = ansamung * (anteile[a] || 0);
    let alter = 0;
    for (let k = 0; k < HOEHENKLASSEN.length; k++) {
      const [lo, hiRoh] = HOEHENKLASSEN[k];
      const hi = hiRoh == null ? H_SCHWELLE : hiRoh;
      const w = wildFaktor(wild, a, k);
      let iH = klassenZuwachs(a, licht, k);
      let ueberleben = 1 - m0;
      if (w) {
        iH *= w.zuwachs;
        ueberleben *= 1 - w.sterben;
      }
      const p = Math.min(1, iH / (hi - lo));
      const verweil = 1 / (1 - ueberleben * (1 - p));
      const n = zufluss * verweil;
      verj[a][k] = { n, alter: alter + verweil / 2 };
      alter += verweil;
      zufluss = n * ueberleben * p;
    }
  }
  return verj;
}

/**
 * Ansamung (Pflanzen/ha/a): fester Wert standort.ansamung; sonst bei standort.ansamungQuelle =
 * 'buchen_dauerwald' der an den Exploratorien kalibrierte Wert für buchendominierte Bestände
 * (falls in koeffizienten.json vorhanden); sonst der BWI-Wert.
 */
export function ansamungsrate(st) {
  if (st.ansamung != null) return st.ansamung;
  const bd = V.ansamung_buchen_dauerwald;
  if (st.ansamungQuelle === 'buchen_dauerwald' && bd) return bd.ansamung_pflanzen_ha_a;
  return V.ansamung_pflanzen_ha_a;
}

/**
 * Bezugsgröße für die Verdünnung im Wildmodul (KOPPLUNG.md, Punkt 4): Pflanzen je ha in den Höhenklassen 1–2
 * (0,1–1,3 m, Äserhöhe) der Gleichgewichtsschicht im Kalibrierzustand der Ansamung (mittlere Thüringer
 * Grundfläche und Artenmischung, `verjuengung.ansamung_kalibrierung`), mit der Ansamung und dem
 * Samenhintergrund dieses Standorts. Einheit wie die Schicht: ab Stand 3 wirkliche Pflanzen je ha.
 * Seit der Wildkopplung 2 ist das nicht mehr der Nenner des Angebots: Das Wildmodul zieht sie von der gemessenen
 * Pflanzenzahl in Äserhöhe (BWI 2022) ab, um die Pflanzen zu schätzen, die die Schicht nicht führt (wild/KOPPLUNG.md).
 */
export function verjuengungReferenzAesung(standort = {}) {
  const kal = V.ansamung_kalibrierung;
  const verj = leereVerjuengung();
  verjuengungGleichgewicht(verj, kal.licht_prozent, ansamungsanteile(kal.artenanteile_mittel, standort.ansamungHintergrund), ansamungsrate(standort));
  let s = 0;
  for (const a of ARTEN) s += verj[a][0].n + verj[a][1].n;
  return s;
}
