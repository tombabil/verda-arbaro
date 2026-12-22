// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Feinerschließung (Rückegassen) als Eigenschaft des Bestands: bestand.erschliessung = { abstand, breite, anteil,
// achse, jahr }. Der befahrene Anteil a = Breite/Abstand ist unbestockt; Bäume und Verjüngung stehen nur auf 1 − a
// (Wirkung im Jahresschritt: schritt.js, sa-erschliessung-flaeche). Die Anlage entnimmt die Bäume auf den Gassen
// (sa-gassen-lage). Regelwerke (PEFC, FSC, KWM, Thüringer Staatswald, Förderschwerpunkt) lassen sich prüfen.
// Zahlen: Parametersatz (rueckegasse_*, befahrungsanteil_fsc_*), Spielannahmen in annahmen.json.

import { wert, annahme } from './zahlen.js';
import { volumen } from './modell.js';

/** Befahrener Flächenanteil (0..1) bei Gassenbreite b und Abstand a (Mitte zu Mitte): b/a (Wissenseintrag Feinerschließung). */
export function befahrungsanteil(abstand, breite = wert('rueckegasse_breite')) {
  if (!(abstand > 0) || !(breite > 0)) throw new Error('befahrungsanteil: Abstand und Breite müssen positiv sein');
  if (breite >= abstand) throw new Error('befahrungsanteil: Gassenbreite muss kleiner als der Abstand sein');
  return breite / abstand;
}

/** Liegt die Koordinate u (m) auf einer Gasse? Gassenmitten bei a/2 + k·a (sa-gassen-lage). */
export function aufGasse(u, abstand, breite) {
  const r = (((u - abstand / 2) % abstand) + abstand) % abstand; // Abstand zur letzten Gassenmitte, 0..a
  return r <= breite / 2 || r >= abstand - breite / 2;
}

/**
 * Legt Rückegassen an: setzt bestand.erschliessung und entnimmt die Bäume auf den Gassen (Stammfuß im Streifen).
 * Datensätze mit mehr als einem wirklichen Baum verlieren den Anteil a ihrer Stämme. Die Verjüngungsschicht auf
 * den Gassen verliert ebenfalls den Anteil a (die Gasse wird befahren und freigehalten).
 * @param {object} bestand
 * @param {object} o { abstand (m, Pflicht), breite (m, Standard rueckegasse_breite), achse: 'x' | 'y' (Standard 'x') }
 * @returns {object[]} entnommene Bäume (Kopien mit n und Volumen je Stamm, wie bei einem Eingriff)
 */
export function legeRueckegassenAn(bestand, o = {}) {
  if (bestand.erschliessung) throw new Error('legeRueckegassenAn: der Bestand hat schon eine Feinerschließung');
  const abstand = o.abstand;
  const breite = o.breite ?? wert('rueckegasse_breite');
  const anteil = befahrungsanteil(abstand, breite);
  const achse = o.achse ?? 'x';
  annahme('sa-gassen-lage');
  const einzel = 1 / bestand.flaeche + 1e-9;
  const weg = [];
  const bleiben = [];
  for (const b of bestand.baeume) {
    if (b.n > einzel) {
      const nWeg = b.n * anteil;
      weg.push({ ...b, n: nWeg, volumen: volumen(b.art, b.bhd, b.hoehe) });
      b.n -= nWeg;
      bleiben.push(b);
    } else if (aufGasse(achse === 'x' ? b.x : b.y, abstand, breite)) {
      weg.push({ ...b, volumen: volumen(b.art, b.bhd, b.hoehe) });
    } else bleiben.push(b);
  }
  bestand.baeume = bleiben;
  for (const klassen of Object.values(bestand.verjuengung)) for (const kl of klassen) kl.n *= 1 - anteil;
  if (Array.isArray(bestand.kulturen)) for (const k of bestand.kulturen) k.nJeHa *= 1 - anteil;
  if (weg.length) bestand.letzteNutzung = bestand.jahr;
  bestand.erschliessung = { abstand, breite, anteil, achse, jahr: bestand.jahr };
  return weg;
}

/**
 * Übernimmt eine schon vorhandene Feinerschließung, ohne Bäume zu entnehmen (für Startbestände, deren Baumliste
 * die Gassen bereits enthält, also je ha Bestandesfläche schon um den Gassenanteil gelichtet ist).
 */
export function setzeErschliessung(bestand, o = {}) {
  const abstand = o.abstand;
  const breite = o.breite ?? wert('rueckegasse_breite');
  bestand.erschliessung = { abstand, breite, anteil: befahrungsanteil(abstand, breite), achse: o.achse ?? 'x', jahr: bestand.jahr };
  return bestand.erschliessung;
}

/**
 * Prüft eine Feinerschließung gegen Regelwerke. Gibt je Regelwerk { erfuellt, regel, wert, grenze } zurück.
 * Regelwerke: 'pefc' (Abstand ≥ rueckegasse_abstand_pefc_min), 'fsc' (Anteil ≤ befahrungsanteil_fsc_max; Ziel
 * befahrungsanteil_fsc_ziel als Hinweis), 'kwm' (Abstand ≥ rueckegasse_abstand_kwm_min), 'staatswald_th' (Abstand
 * = 20 m oder ein Vielfaches, rueckegasse_abstand_staatswald_th), 'foerderschwerpunkt_th'
 * (Abstand ≥ rueckegasse_abstand_foerderschwerpunkt_th; Förderauftrag, keine Pflicht).
 * @param {{ abstand, breite, anteil }} e bestand.erschliessung
 * @param {string[]} [regelwerke] Standard: alle
 */
export function pruefeErschliessung(e, regelwerke = ['pefc', 'fsc', 'kwm', 'staatswald_th', 'foerderschwerpunkt_th']) {
  if (!e) throw new Error('pruefeErschliessung: keine Feinerschließung');
  const out = {};
  for (const r of regelwerke) {
    switch (r) {
      case 'pefc': {
        const g = wert('rueckegasse_abstand_pefc_min');
        out[r] = { erfuellt: e.abstand >= g, regel: 'Gassenabstand mindestens', wert: e.abstand, grenze: g };
        break;
      }
      case 'fsc': {
        const g = wert('befahrungsanteil_fsc_max') / 100;
        const z = wert('befahrungsanteil_fsc_ziel') / 100;
        out[r] = { erfuellt: e.anteil <= g + 1e-12, zielErreicht: e.anteil <= z + 1e-12, regel: 'befahrener Anteil höchstens', wert: e.anteil, grenze: g, ziel: z };
        break;
      }
      case 'kwm': {
        const g = wert('rueckegasse_abstand_kwm_min');
        out[r] = { erfuellt: e.abstand >= g, regel: 'Gassenabstand mindestens', wert: e.abstand, grenze: g };
        break;
      }
      case 'staatswald_th': {
        const g = wert('rueckegasse_abstand_staatswald_th');
        const k = e.abstand / g;
        out[r] = { erfuellt: Math.abs(k - Math.round(k)) < 1e-9 && k >= 1, regel: 'Arbeitsfeld 20 m oder ein Vielfaches', wert: e.abstand, grenze: g };
        break;
      }
      case 'foerderschwerpunkt_th': {
        const g = wert('rueckegasse_abstand_foerderschwerpunkt_th');
        out[r] = { erfuellt: e.abstand >= g, regel: 'Gassenabstand mindestens (Förderschwerpunkt, keine Pflicht)', wert: e.abstand, grenze: g };
        break;
      }
      default:
        throw new Error(`pruefeErschliessung: unbekanntes Regelwerk ${r}`);
    }
  }
  return out;
}
