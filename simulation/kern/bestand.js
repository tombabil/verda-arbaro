// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Zustand eines Bestands und seine Kenngrößen.

import { ARTEN } from './arten.js';
import { kreisflaeche, volumen } from './modell.js';
import { leereVerjuengung, verjuengungSumme, verjuengungReferenzAesung } from './verjuengung.js';

/**
 * Neuer, leerer Bestand.
 * @param {object} o
 * @param {number} o.flaeche Fläche in ha
 * @param {object} [o.standort] { hoehenstufe: 'planar_kollin'|'submontan'|'montan',
 *   bonitaet: Zahl (H100 in m für alle Arten) oder { art: H100 }, zuwachsniveau: '2002-2012'|'2012-2022',
 *   ansamungHintergrund: { art: Anteil } (Artenmischung der Samen aus der Umgebung),
 *   ansamung: Pflanzen/ha/a (fest) oder ansamungQuelle: 'buchen_dauerwald' (Exploratorien-Wert) }
 * @param {number} [o.jahr]
 */
export function erzeugeBestand({ flaeche, standort = {}, jahr = 0 }) {
  if (!(flaeche > 0)) throw new Error('Fläche muss positiv sein');
  const totholz = {};
  for (const a of ARTEN) totholz[a] = 0;
  const einwuchsSpeicher = {};
  for (const a of ARTEN) einwuchsSpeicher[a] = 0;
  return {
    flaeche,
    standort: { hoehenstufe: 'planar_kollin', zuwachsniveau: '2002-2012', ...standort },
    jahr,
    baeume: [],
    naechsteId: 1,
    verjuengung: leereVerjuengung(),
    totholz,
    einwuchsSpeicher,
    protokoll: [],
    // Stand 4: Jahr der letzten Entnahme durch einen Eingriff; ein Startbestand gilt als zuletzt im Startjahr
    // genutzt (Wirtschaftswald), außer standort.nutzung = 'ungenutzt' (siehe ungenutzt() in schritt.js)
    letzteNutzung: jahr,
  };
}

/**
 * Fügt einen Baum hinzu. n = Stammzahl je ha, die der Datensatz vertritt
 * (Standard: ein wirklicher Baum, also 1/Fläche). Die Lage (x, y in m) bleibt
 * lebenslang fest und wird auch beim Entnehmen nicht verändert.
 */
export function pflanzeBaum(bestand, { art, bhd, hoehe, alter = null, n = null, x = 0, y = 0, z = false }) {
  if (!ARTEN.includes(art)) throw new Error(`unbekannte Art: ${art}`);
  const baum = {
    id: bestand.naechsteId++,
    art,
    bhd,
    hoehe,
    alter,
    n: n == null ? 1 / bestand.flaeche : n,
    x,
    y,
    z,
  };
  bestand.baeume.push(baum);
  return baum;
}

/** Seitenlänge (m) der quadratisch gedachten Fläche für die Lage der Bäume. */
export function seitenlaenge(bestand) {
  return Math.sqrt(bestand.flaeche * 10000);
}

/** Oberhöhe (m): mittlere Höhe der 100 stärksten Stämme je ha (wie in den Ertragstafeln). */
export function oberhoehe(baeume, anzahl = 100) {
  const s = [...baeume].sort((a, b) => b.bhd - a.bhd || a.id - b.id);
  let n = 0;
  let h = 0;
  for (const b of s) {
    const teil = Math.min(b.n, anzahl - n);
    if (teil <= 0) break;
    n += teil;
    h += teil * b.hoehe;
  }
  return n > 0 ? h / n : 0;
}

/** Durchmesserverteilung: Stammzahl je ha in Klassen der Breite `breite` cm ab 7 cm. */
export function durchmesserverteilung(baeume, breite = 5, start = 7) {
  const klassen = new Map();
  for (const b of baeume) {
    const k = start + Math.floor((b.bhd - start) / breite) * breite;
    klassen.set(k, (klassen.get(k) || 0) + b.n);
  }
  return [...klassen.entries()].sort((a, b) => a[0] - b[0]).map(([von, n]) => ({ von, bis: von + breite, n }));
}

/**
 * Schichtung nach Baumhöhe relativ zur Oberhöhe: Oberschicht ≥ 2/3, Mittelschicht 1/3–2/3,
 * Unterschicht < 1/3 der Oberhöhe (übliche Dreiteilung nach den IUFRO-Baumklassen).
 * Liefert Stammzahl- und Grundflächenanteile.
 */
export function schichtung(baeume) {
  const ho = oberhoehe(baeume);
  const s = { ober: { n: 0, g: 0 }, mittel: { n: 0, g: 0 }, unter: { n: 0, g: 0 } };
  for (const b of baeume) {
    const k = b.hoehe >= (2 / 3) * ho ? 'ober' : b.hoehe >= ho / 3 ? 'mittel' : 'unter';
    s[k].n += b.n;
    s[k].g += kreisflaeche(b.bhd) * b.n;
  }
  return s;
}

/** Kenngrößen des Bestands (je ha). */
export function kenngroessen(bestand) {
  const bs = bestand.baeume;
  let N = 0;
  let G = 0;
  let V = 0;
  let d2 = 0;
  const jeArt = {};
  for (const b of bs) {
    const g = kreisflaeche(b.bhd) * b.n;
    const v = volumen(b.art, b.bhd, b.hoehe) * b.n;
    N += b.n;
    G += g;
    V += v;
    d2 += b.n * b.bhd * b.bhd;
    const e = jeArt[b.art] || (jeArt[b.art] = { N: 0, G: 0, V: 0 });
    e.N += b.n;
    e.G += g;
    e.V += v;
  }
  const letzter = bestand.protokoll[bestand.protokoll.length - 1] || null;
  let totholz = 0;
  for (const a of ARTEN) totholz += bestand.totholz[a];
  return {
    jahr: bestand.jahr,
    N,
    G,
    V,
    Dg: N > 0 ? Math.sqrt(d2 / N) : 0,
    oberhoehe: oberhoehe(bs),
    jeArt,
    durchmesserverteilung: durchmesserverteilung(bs),
    schichtung: schichtung(bs),
    zuwachs: letzter ? { V: letzter.zuwachsV, G: letzter.zuwachsG, einwuchsN: letzter.einwuchsN } : null,
    totholz,
    verjuengung: verjuengungSumme(bestand.verjuengung),
    // Bezugsgröße für den Angebotsfaktor (Verdünnung) des Wildmoduls, Pflanzen/ha in 0,1–1,3 m
    verjuengungReferenzAesung: verjuengungReferenzAesung(bestand.standort),
  };
}
