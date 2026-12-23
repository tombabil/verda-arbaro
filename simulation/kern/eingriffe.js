// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Eingriffe. Jeder Eingriff verändert den Bestand und gibt die entnommenen Bäume zurück
// (mit unveränderter Lage x, y: der Stock bleibt, wo der Baum stand).
// Das Modell ist abstandsunabhängig: Die Auswahl richtet sich nach BHD und Art; nur der Lochhieb wählt nach der Lage.

import { literatur, zielstaerke as zielstaerkeTafel, zBaumZahl } from './arten.js';
import { kreisflaeche, volumen, bonitaetVon, konkurrenz, mischC } from './modell.js';

function mitVolumen(b) {
  return { ...b, volumen: volumen(b.art, b.bhd, b.hoehe) };
}

function entferne(bestand, ids) {
  const weg = [];
  if (ids.size) bestand.letzteNutzung = bestand.jahr; // Stand 4: Nutzungsgeschichte für ungenutzt()
  bestand.baeume = bestand.baeume.filter((b) => {
    if (ids.has(b.id)) {
      weg.push(mitVolumen(b));
      return false;
    }
    return true;
  });
  return weg;
}

/** Entnimmt die Bäume mit den Kennungen `ids` (Set) wie ein Eingriff; für Betriebsformen und Teilflächen. */
export function entnehme(bestand, ids) {
  return entferne(bestand, ids);
}

/**
 * Zielstärkennutzung: alle Bäume ab der Zielstärke ihrer Art.
 * @param {object} [o] { zielstaerke: Zahl oder { art: cm } } Standard: et-zielstaerke-* bei der Standortbonität
 */
export function zielstaerkennutzung(bestand, o = {}) {
  const zs = (art) => {
    if (typeof o.zielstaerke === 'number') return o.zielstaerke;
    if (o.zielstaerke && o.zielstaerke[art] != null) return o.zielstaerke[art];
    return zielstaerkeTafel(art, bonitaetVon(bestand.standort, art));
  };
  const ids = new Set(bestand.baeume.filter((b) => b.bhd >= zs(b.art)).map((b) => b.id));
  return entferne(bestand, ids);
}

/** Wählt Z-Bäume (die stärksten Bäume, Zahl je ha nach et-z-baum-zahl-* oder vorgegeben), falls noch keine markiert sind. */
export function waehleZBaeume(bestand, zahlJeHa = null) {
  if (bestand.baeume.some((b) => b.z)) return bestand.baeume.filter((b) => b.z);
  const kon = konkurrenz(bestand.baeume);
  let haupt = null;
  let best = -1;
  for (const [a, p] of Object.entries(kon.anteile)) if (p > best) { best = p; haupt = a; }
  if (!haupt) return [];
  const ziel = zahlJeHa ?? zBaumZahl(haupt, bonitaetVon(bestand.standort, haupt));
  const s = [...bestand.baeume].sort((a, b) => b.bhd - a.bhd || a.id - b.id);
  let n = 0;
  const gewaehlt = [];
  for (const b of s) {
    if (n + b.n > ziel + 1e-9) break;
    b.z = true;
    n += b.n;
    gewaehlt.push(b);
  }
  return gewaehlt;
}

/**
 * Hochdurchforstung / Z-Baum-Freistellung (abstandsunabhängig): entnommen werden die stärksten
 * Nicht-Z-Bäume, bis der Anteil `staerke` der Grundfläche erreicht ist.
 * Standardstärke 0,2 = höchste Absenkung des Bestockungsgrads je Eingriff im zweiten Höhenfenster
 * (et-bestockungsgrad-absenkung-max-hf2, hier als Anteil der Grundfläche gelesen: Spielannahme).
 */
export function hochdurchforstung(bestand, o = {}) {
  const staerke = o.staerke ?? 0.2;
  waehleZBaeume(bestand, o.zBaeumeJeHa ?? null);
  const G = bestand.baeume.reduce((s, b) => s + kreisflaeche(b.bhd) * b.n, 0);
  const ziel = staerke * G;
  const kandidaten = bestand.baeume.filter((b) => !b.z).sort((a, b) => b.bhd - a.bhd || a.id - b.id);
  const ids = new Set();
  let g = 0;
  for (const b of kandidaten) {
    if (g >= ziel) break;
    ids.add(b.id);
    g += kreisflaeche(b.bhd) * b.n;
  }
  return entferne(bestand, ids);
}

/** Niederdurchforstung: entnommen werden die schwächsten Bäume bis zum Anteil `staerke` der Grundfläche. */
export function niederdurchforstung(bestand, o = {}) {
  const staerke = o.staerke ?? 0.2;
  const G = bestand.baeume.reduce((s, b) => s + kreisflaeche(b.bhd) * b.n, 0);
  const ziel = staerke * G;
  const s = [...bestand.baeume].filter((b) => !b.z).sort((a, b) => a.bhd - b.bhd || a.id - b.id);
  const ids = new Set();
  let g = 0;
  for (const b of s) {
    if (g >= ziel) break;
    ids.add(b.id);
    g += kreisflaeche(b.bhd) * b.n;
  }
  return entferne(bestand, ids);
}

/**
 * Ziel-Stammzahl je ha in der 1-cm-Klasse um d nach der Stammzahlkurve N = a·d^(-4/3)
 * (stammzahlkurve-parameter-a-zd65-th bzw. -zd70-th).
 */
export function zielStammzahl(d, a) {
  return a * d ** (-4 / 3);
}

/**
 * Plenterhieb auf eine Zielverteilung: alle Bäume ab dem Zieldurchmesser werden entnommen,
 * in jeder Durchmesserklasse (Breite `klassenbreite` cm) der Überschuss über die Zielstammzahl.
 * Innerhalb einer Klasse werden die schwächsten Bäume zuerst entnommen.
 * @param {object} [o] { zieldurchmesser: 65|70, a: Parameter der Stammzahlkurve, klassenbreite: 5, ziel: (d) => N je 1-cm-Klasse }
 */
export function plenterhieb(bestand, o = {}) {
  const zd = o.zieldurchmesser ?? 65;
  const a = o.a ?? literatur(`stammzahlkurve-parameter-a-zd${zd}-th`).wert;
  const ziel = o.ziel ?? ((d) => zielStammzahl(d, a));
  const breite = o.klassenbreite ?? 5;
  const ids = new Set();
  const klassen = new Map();
  for (const b of bestand.baeume) {
    if (b.bhd >= zd) {
      ids.add(b.id);
      continue;
    }
    const k = 7 + Math.floor((b.bhd - 7) / breite) * breite;
    if (!klassen.has(k)) klassen.set(k, []);
    klassen.get(k).push(b);
  }
  for (const [k, liste] of klassen) {
    let soll = 0;
    for (let d = k; d < Math.min(k + breite, zd); d++) soll += ziel(d + 0.5);
    let ist = liste.reduce((s, b) => s + b.n, 0);
    liste.sort((x, y) => x.bhd - y.bhd || x.id - y.id);
    for (const b of liste) {
      if (ist - b.n < soll - 1e-9) break;
      ids.add(b.id);
      ist -= b.n;
    }
  }
  return entferne(bestand, ids);
}

/**
 * Schirmhieb (Schirmstellung, Schirmlichtung): senkt die Grundfläche auf eine Zielgrundfläche oder auf die
 * Grundfläche, bei der das Bodenlicht nach T = exp(−c·G) (c der aktuellen Artenmischung, wie bodenlicht)
 * den Ziel-Lichtwert erreicht. Entnommen wird gleichmäßig über die Durchmesserverteilung (in jeder
 * BHD-Lage etwa derselbe Anteil der Grundfläche), damit ein geschlossener Schirm aus allen Stärken bleibt;
 * markierte Z-Bäume bleiben stehen. Mit von: 'unten' werden stattdessen die schwächsten Bäume zuerst entnommen.
 * Liegt der Bestand schon unter dem Ziel, wird nichts entnommen.
 * @param {object} o { zielG: m²/ha } oder { zielLicht: % des Freilands }; { von: 'gleichmaessig' | 'unten' }
 */
export function schirmhieb(bestand, o = {}) {
  const kon = konkurrenz(bestand.baeume);
  let zielG;
  if (o.zielG != null) zielG = o.zielG;
  else if (o.zielLicht != null) {
    if (!(o.zielLicht > 0 && o.zielLicht < 100)) throw new Error('schirmhieb: zielLicht muss zwischen 0 und 100 % liegen');
    zielG = -Math.log(o.zielLicht / 100) / mischC(kon.anteile);
    // Mit Feinerschließung gilt das Licht für die bestockte Fläche (sa-erschliessung-flaeche): Ziel je ha Bestandesfläche
    const a = bestand.erschliessung?.anteil > 0 ? bestand.erschliessung.anteil : 0;
    zielG *= 1 - a;
  } else throw new Error('schirmhieb braucht zielG oder zielLicht');
  if (!(kon.G > zielG)) return [];
  const kandidaten = bestand.baeume.filter((b) => !b.z).sort((a, b) => a.bhd - b.bhd || a.id - b.id);
  const gKand = kandidaten.reduce((s, b) => s + kreisflaeche(b.bhd) * b.n, 0);
  const wegG = Math.min(kon.G - zielG, gKand);
  const ids = new Set();
  if (o.von === 'unten') {
    let g = 0;
    for (const b of kandidaten) {
      if (g >= wegG) break;
      ids.add(b.id);
      g += kreisflaeche(b.bhd) * b.n;
    }
  } else {
    const anteil = gKand > 0 ? wegG / gKand : 0;
    let schuld = 0;
    for (const b of kandidaten) {
      const g = kreisflaeche(b.bhd) * b.n;
      schuld += anteil * g;
      if (schuld >= g / 2) {
        ids.add(b.id);
        schuld -= g;
      }
    }
  }
  return entferne(bestand, ids);
}

/** Kahlhieb: alle Bäume der Derbholzschicht. Die Verjüngungsschicht bleibt erhalten. */
export function kahlhieb(bestand) {
  return entferne(bestand, new Set(bestand.baeume.map((b) => b.id)));
}

/**
 * Lochhieb: alle Bäume, deren Stammfuß im Kreis um (x, y) mit Radius r liegt (m, Koordinaten der Baumlagen). Der Bestand
 * bleibt ungeteilt; die Verjüngung im Loch führt das Raster (verjuengungsraster.js). Als eigener Bestand: teileBestand.
 */
export function lochhieb(bestand, o = {}) {
  if (![o.x, o.y].every(Number.isFinite) || !(o.r > 0)) throw new Error('lochhieb: Mittelpunkt x, y und Radius r (m) fehlen');
  return entferne(bestand, new Set(bestand.baeume.filter((b) => (b.x - o.x) ** 2 + (b.y - o.y) ** 2 <= o.r * o.r).map((b) => b.id)));
}

/** Summen der entnommenen Bäume je ha. */
export function entnahmeSumme(entnommen) {
  let N = 0;
  let G = 0;
  let V = 0;
  for (const b of entnommen) {
    N += b.n;
    G += kreisflaeche(b.bhd) * b.n;
    V += (b.volumen ?? volumen(b.art, b.bhd, b.hoehe)) * b.n;
  }
  return { N, G, V };
}
