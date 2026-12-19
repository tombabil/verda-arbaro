// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Ein Jahresschritt: Konkurrenz → Zuwachs → Höhe → Mortalität (→ Totholz) → Verjüngung/Einwuchs.
// Deterministisch bei gleicher Zufallsfunktion; kein Math.random, kein Date.

import { KOEFFIZIENTEN as K, ARTEN, gmax, totholzK, hoechstalter } from './arten.js';
import {
  konkurrenz, baumKontext, grundflaechenzuwachs, neuerBhd, hoehenkurve, sterbewahrscheinlichkeit,
  volumen, kreisflaeche, bodenlicht, bonitaetVon, DERBHOLZSCHWELLE_CM,
} from './modell.js';
import { oberhoehe, seitenlaenge, pflanzeBaum } from './bestand.js';
import { verjuengungsJahr, ansamungsanteile, verjuengungGleichgewicht } from './verjuengung.js';

const EINZELBAUM = 1 + 1e-9;

/**
 * Führt ein Jahr aus und verändert den Bestand.
 * @param {object} bestand
 * @param {number} jahr Kalenderjahr des Schritts (nach dem Schritt gilt bestand.jahr = jahr)
 * @param {() => number} zufall Zufallsfunktion mit Werten in [0, 1)
 * @returns {{ tote: object[], einwuchs: object[], zuwachsV: number, zuwachsG: number }}
 */
export function schritt(bestand, jahr, zufall) {
  if (typeof zufall !== 'function') throw new Error('schritt braucht eine Zufallsfunktion');
  const F = bestand.flaeche;
  const st = bestand.standort;
  const kon = konkurrenz(bestand.baeume);

  // --- Zuwachs und Höhe --------------------------------------------------------------
  let zuwachsV = 0;
  let zuwachsG = 0;
  const vorher = new Map();
  for (const b of bestand.baeume) {
    const ctx = baumKontext(b, kon, st);
    const d0 = b.bhd;
    const ig = grundflaechenzuwachs(b, ctx);
    vorher.set(b.id, { d0, d1: neuerBhd(d0, ig), ctx, v0: volumen(b.art, d0, b.hoehe) });
  }
  // Höhe: jeder Baum folgt der Verschiebung der Höhenkurve zwischen Jahresanfang (alter BHD, alte
  // Bestandeswerte G, Dq) und Jahresende (neuer BHD, neue Bestandeswerte).
  const kon1 = konkurrenz(bestand.baeume.map((b) => ({ ...b, bhd: vorher.get(b.id).d1 })));
  for (const b of bestand.baeume) {
    const { d0, d1, ctx, v0 } = vorher.get(b.id);
    const ctx1 = { ...ctx, G: kon1.G, Dq: kon1.Dq };
    const h0k = hoehenkurve(b.art, d0, ctx);
    const h1k = hoehenkurve(b.art, d1, ctx1);
    if (h0k != null && h1k != null) b.hoehe += Math.max(0, h1k - h0k);
    b.bhd = d1;
    if (b.alter != null) b.alter += 1;
    zuwachsV += (volumen(b.art, d1, b.hoehe) - v0) * b.n;
    zuwachsG += (kreisflaeche(d1) - kreisflaeche(d0)) * b.n;
  }

  // --- Mortalität ------------------------------------------------------------------
  const tote = [];
  const ueberlebende = [];
  for (const b of bestand.baeume) {
    const { d0, ctx } = vorher.get(b.id);
    if (b.alter != null && b.alter > hoechstalter(b.art)) {
      tote.push({ ...b, ursache: 'hoechstalter' });
      continue;
    }
    const p = sterbewahrscheinlichkeit({ ...b, bhd: d0 }, ctx);
    if (b.n * F <= EINZELBAUM) {
      if (zufall() < p) tote.push({ ...b, ursache: 'grundsterblichkeit' });
      else ueberlebende.push(b);
    } else {
      const nTot = b.n * p;
      if (nTot > 0) tote.push({ ...b, n: nTot, ursache: 'grundsterblichkeit' });
      b.n -= nTot;
      ueberlebende.push(b);
    }
  }
  bestand.baeume = ueberlebende;

  // Dichteobergrenze: über der maximalen Grundfläche sterben die schwächsten Bäume.
  const ho = oberhoehe(bestand.baeume);
  const kon2 = konkurrenz(bestand.baeume);
  let gGrenze = 0;
  for (const a of Object.keys(kon2.anteile)) gGrenze += kon2.anteile[a] * gmax(a, ho);
  if (kon2.G > gGrenze && gGrenze > 0) {
    const schwach = [...bestand.baeume].sort((a, b) => a.bhd - b.bhd || a.id - b.id);
    let g = kon2.G;
    const weg = new Set();
    for (const b of schwach) {
      if (g <= gGrenze) break;
      weg.add(b.id);
      g -= kreisflaeche(b.bhd) * b.n;
      tote.push({ ...b, ursache: 'dichte' });
    }
    bestand.baeume = bestand.baeume.filter((b) => !weg.has(b.id));
  }

  // --- Totholz ---------------------------------------------------------------------
  for (const a of ARTEN) bestand.totholz[a] *= Math.exp(-totholzK(a));
  let toteV = 0;
  for (const t of tote) {
    const v = volumen(t.art, t.bhd, t.hoehe) * t.n;
    bestand.totholz[t.art] += v;
    toteV += v;
  }

  // --- Verjüngung und Einwuchs --------------------------------------------------------
  const kon3 = konkurrenz(bestand.baeume);
  const licht = bodenlicht(kon3);
  const anteile = ansamungsanteile(kon3.anteile, st.ansamungHintergrund);
  const ansamung = ansamungsrate(st);
  const fluss = verjuengungsJahr(bestand.verjuengung, licht, anteile, ansamung);
  const einwuchs = [];
  const L = seitenlaenge(bestand);
  for (const a of ARTEN) {
    bestand.einwuchsSpeicher[a] += fluss[a].n * F;
    while (bestand.einwuchsSpeicher[a] >= 1) {
      bestand.einwuchsSpeicher[a] -= 1;
      const ctx = { G: kon3.G, Dq: kon3.Dq || DERBHOLZSCHWELLE_CM, bal: kon3.G, bonitaet: bonitaetVon(st, a) };
      const h = hoehenkurve(a, DERBHOLZSCHWELLE_CM, ctx)
        ?? K.verjuengung.ansamung_kalibrierung.hoehe_derbholzschwelle_m_annahme;
      const baum = pflanzeBaum(bestand, {
        art: a, bhd: DERBHOLZSCHWELLE_CM, hoehe: h, alter: Math.round(fluss[a].alter), x: zufall() * L, y: zufall() * L,
      });
      einwuchs.push(baum);
      zuwachsV += volumen(a, baum.bhd, baum.hoehe) * baum.n;
      zuwachsG += kreisflaeche(baum.bhd) * baum.n;
    }
  }

  const eintrag = {
    jahr, zuwachsV, zuwachsG, toteV, toteN: tote.reduce((s, t) => s + t.n, 0),
    einwuchsN: einwuchs.reduce((s, b) => s + b.n, 0), licht,
  };
  bestand.protokoll.push(eintrag);
  bestand.jahr = jahr;
  return { tote, einwuchs, zuwachsV, zuwachsG, licht };
}

/**
 * Ansamung (Pflanzen/ha/a): fester Wert standort.ansamung; sonst bei standort.ansamungQuelle =
 * 'buchen_dauerwald' der an den Exploratorien kalibrierte Wert für buchendominierte Bestände
 * (falls in koeffizienten.json vorhanden); sonst der BWI-Wert.
 */
export function ansamungsrate(st) {
  if (st.ansamung != null) return st.ansamung;
  const bd = K.verjuengung.ansamung_buchen_dauerwald;
  if (st.ansamungQuelle === 'buchen_dauerwald' && bd) return bd.ansamung_pflanzen_ha_a;
  return K.verjuengung.ansamung_pflanzen_ha_a;
}

/** Mehrere Jahre hintereinander; gibt die Schrittergebnisse zurück. */
export function simuliere(bestand, jahre, zufall) {
  const erg = [];
  for (let i = 0; i < jahre; i++) erg.push(schritt(bestand, bestand.jahr + 1, zufall));
  return erg;
}

/**
 * Füllt die Verjüngungsschicht mit ihrem Gleichgewichtszustand unter dem jetzigen Kronendach
 * (für Startbestände ohne bekannte Verjüngung).
 */
export function verjuengungInsGleichgewicht(bestand) {
  const kon = konkurrenz(bestand.baeume);
  const st = bestand.standort;
  const ansamung = ansamungsrate(st);
  verjuengungGleichgewicht(bestand.verjuengung, bodenlicht(kon), ansamungsanteile(kon.anteile, st.ansamungHintergrund), ansamung);
  return bestand;
}
