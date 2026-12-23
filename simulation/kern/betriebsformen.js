// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Betriebsformen als Eingriffsmuster, soweit die Kennzahlen der Wissensbasis reichen:
//  - Niederwald: Auf-den-Stock-Setzen aller Bäume; Laubholz schlägt aus (sa-ausschlag-*).
//  - Mittelwald: Hieb der Hauschicht; Oberholz und Lassreitel bleiben (sa-mittelwald-oberholz); Ausschlag wie oben.
//  - Femel-, Loch- und Saumhieb: Teilflächen nach der Lage der Stammfüße als eigene Bestände (teileBestand,
//    sa-teilflaeche); auf dem Teilbestand wirkt dann ein gewöhnlicher Eingriff (kahlhieb, schirmhieb …).
// Ausschlag und Wuchs der Stockausschläge sind in der Wissensbasis nicht beziffert; die Annahmen stehen in
// annahmen.json. Zahlen: Parametersatz (mittelwald_*, niederwald_*, stockausschlag_grenzalter, lochhieb_*,
// hiebsgroesse_max_fsc).

import { ARTEN } from './arten.js';
import { kreisflaeche } from './modell.js';
import { erzeugeBestand, seitenlaenge, oberhoehe } from './bestand.js';
import { entnehme } from './eingriffe.js';
import { gassenanteil } from './kultur.js';
import { lageBekannt, teileRaster, umrissAusRaster, umrissRahmen } from './verjuengungsraster.js';
import { wert, annahme } from './zahlen.js';

/**
 * Ausschlagfähigkeit (0..1) eines Stocks nach seinem Alter (sa-ausschlag-staerke): 1 bis niederwald_schwelle_ueberaltert,
 * linear bis stockausschlag_grenzalter auf den Annahmewert, darüber dieser Wert; Alter unbekannt (null): 1.
 */
export function ausschlagfaehigkeit(stockalter) {
  if (stockalter == null) return 1;
  const a0 = wert('niederwald_schwelle_ueberaltert');
  const a1 = wert('stockausschlag_grenzalter');
  const rest = annahme('sa-ausschlag-staerke');
  if (stockalter <= a0) return 1;
  if (stockalter >= a1) return rest;
  return 1 - ((1 - rest) * (stockalter - a0)) / (a1 - a0);
}

/**
 * Bringt die Stockausschläge der entnommenen Bäume in die Verjüngungsschicht (sa-ausschlag-arten, sa-ausschlag-je-stock).
 * @returns {{ [art]: number }} Ausschlag je Art (Pflanzen je ha)
 */
export function setzeAusschlag(bestand, entnommen) {
  const arten = annahme('sa-ausschlag-arten');
  const { pflanzen_je_stock: jeStock, hoehenklasse } = annahme('sa-ausschlag-je-stock');
  const neu = {};
  for (const b of entnommen) {
    if (!arten.includes(b.art)) continue;
    neu[b.art] = (neu[b.art] || 0) + b.n * jeStock * ausschlagfaehigkeit(b.alter);
  }
  for (const [art, n] of Object.entries(neu)) {
    const kl = bestand.verjuengung[art][hoehenklasse];
    const summe = kl.n + n;
    kl.alter = summe > 0 ? (kl.n * kl.alter) / summe : 0;
    kl.n = summe;
  }
  return neu;
}

/**
 * Niederwaldhieb: alle Bäume auf den Stock setzen; ausschlagfähige Stöcke treiben aus (Standard: ausschlag = true).
 * Rechtlich ist das flächige Auf-den-Stock-Setzen in Thüringen nach dem Wortlaut ein Kahlschlag (Wissenseintrag
 * Niederwald und Mittelwald, Lesart); die Genehmigung prüft der Kern nicht.
 * @returns {{ entnommen: object[], ausschlag: object }}
 */
export function niederwaldhieb(bestand, o = {}) {
  const entnommen = entnehme(bestand, new Set(bestand.baeume.map((b) => b.id)));
  const ausschlag = o.ausschlag === false ? {} : setzeAusschlag(bestand, entnommen);
  return { entnommen, ausschlag };
}

/**
 * Mittelwaldhieb: entnimmt die Hauschicht. Stehen bleiben die stärksten Bäume der Oberholzarten bis oberholzJeHa
 * (Standard Mitte von mittelwald_oberholz_stammzahl) und danach die nächststärkeren bis lassreitelJeHa (Standard 0).
 * @param {object} [o] { oberholzJeHa, lassreitelJeHa, oberholzArten (Standard ['eiche', 'buche', 'alh']), ausschlag }
 * @returns {{ entnommen: object[], ausschlag: object, oberholz: number[], lassreitel: number[] }}
 */
export function mittelwaldhieb(bestand, o = {}) {
  annahme('sa-mittelwald-oberholz');
  const ziel = o.oberholzJeHa ?? wert('mittelwald_oberholz_stammzahl');
  const lass = o.lassreitelJeHa ?? 0;
  const arten = o.oberholzArten ?? ['eiche', 'buche', 'alh'];
  for (const a of arten) if (!ARTEN.includes(a)) throw new Error(`mittelwaldhieb: unbekannte Art ${a}`);
  const kand = bestand.baeume.filter((b) => arten.includes(b.art)).sort((x, y) => y.bhd - x.bhd || x.id - y.id);
  const ober = [];
  const reitel = [];
  let n = 0;
  for (const b of kand) {
    if (n + b.n <= ziel + 1e-9) {
      ober.push(b.id);
      n += b.n;
    } else if (n + b.n <= ziel + lass + 1e-9) {
      reitel.push(b.id);
      n += b.n;
    } else break;
  }
  const bleibt = new Set([...ober, ...reitel]);
  const entnommen = entnehme(bestand, new Set(bestand.baeume.filter((b) => !bleibt.has(b.id)).map((b) => b.id)));
  const ausschlag = o.ausschlag === false ? {} : setzeAusschlag(bestand, entnommen);
  return { entnommen, ausschlag, oberholz: ober, lassreitel: reitel };
}

// --- Teilflächen (Femel, Loch, Saum) -------------------------------------------------------------

/** Kreisfläche als Teilfläche: Mittelpunkt (x, y) in m, Radius r in m. */
export function kreisTeil(x, y, r) {
  return (px, py) => (px - x) ** 2 + (py - y) ** 2 <= r * r;
}

/**
 * Femel bzw. Loch mit einem Durchmesser von `baumlaengen` Oberhöhen (Femel: meist ein bis zwei Baumlängen,
 * Wissenseintrag Altersklassenwald und schlagweise Verfahren); Mittelpunkt Standard Mitte der Fläche, mit
 * Umriss die eigene Zelle, die dem Schwerpunkt des Bestands am nächsten liegt.
 */
export function femelTeil(bestand, baumlaengen, x = null, y = null) {
  const ho = oberhoehe(bestand.baeume);
  if (!(ho > 0)) throw new Error('femelTeil: Bestand ohne Oberhöhe');
  const mitte = bestand.umriss ? mitteDesUmrisses(bestand.umriss) : [seitenlaenge(bestand) / 2, seitenlaenge(bestand) / 2];
  return kreisTeil(x ?? mitte[0], y ?? mitte[1], (baumlaengen * ho) / 2);
}

/** Mittelpunkt der eigenen Zelle, die dem Flächenschwerpunkt am nächsten liegt. */
function mitteDesUmrisses(u) {
  const ort = (i) => [u.x0 + ((i % u.spalten) + 0.5) * u.seite, u.y0 + (Math.floor(i / u.spalten) + 0.5) * u.seite];
  const summe = u.gewicht.reduce((a, g) => a + g, 0);
  const [mx, my] = [0, 1].map((k) => u.zellen.reduce((a, i, j) => a + ort(i)[k] * u.gewicht[j], 0) / summe);
  const abstand = (i) => { const [x, y] = ort(i); return Math.hypot(x - mx, y - my); };
  return ort(u.zellen.reduce((a, i) => (abstand(i) < abstand(a) - 1e-9 ? i : a)));
}

/** Saumstreifen der Breite b (m) vom Rand her: rand 'nord' | 'sued' | 'west' | 'ost' (kleinstes y ist der Nordrand). */
export function saumTeil(bestand, breite, rand = 'nord') {
  const L = seitenlaenge(bestand);
  const r = bestand.umriss ? umrissRahmen(bestand.umriss) : { x0: 0, y0: 0, x1: L, y1: L };
  switch (rand) {
    case 'nord': return (_x, y) => y <= r.y0 + breite;
    case 'sued': return (_x, y) => y >= r.y1 - breite;
    case 'west': return (x) => x <= r.x0 + breite;
    case 'ost': return (x) => x >= r.x1 - breite;
    default: throw new Error(`saumTeil: unbekannter Rand ${rand}`);
  }
}

/** Flächenanteil (0..1) einer Teilfläche am Bestand, auf einem Raster ausgezählt (sa-teilflaeche). */
export function teilflaechenanteil(bestand, teil) {
  if (bestand.umriss) {
    const anteil = zellanteile(bestand.umriss, teil);
    const { zellen, gewicht } = bestand.umriss;
    return zellen.reduce((s, i, k) => s + anteil(i) * gewicht[k], 0) / gewicht.reduce((s, g) => s + g, 0);
  }
  const L = seitenlaenge(bestand);
  const z = annahme('sa-teilflaeche');
  const d = L / z;
  let innen = 0;
  for (let i = 0; i < z; i++) for (let j = 0; j < z; j++) if (teil((i + 0.5) * d, (j + 0.5) * d)) innen++;
  return innen / (z * z);
}

/** Anteil (0..1) der Teilfläche je Zelle eines Umrisses, mit gleich vielen Punkten je Bestand wie sa-teilflaeche ausgezählt. */
function zellanteile(u, teil) {
  const jeZelle = Math.max(1, Math.ceil(annahme('sa-teilflaeche') / Math.sqrt(u.zellen.length)));
  const d = u.seite / jeZelle;
  const anteil = new Map();
  return (i) => {
    if (!anteil.has(i)) {
      const x = u.x0 + (i % u.spalten) * u.seite;
      const y = u.y0 + Math.floor(i / u.spalten) * u.seite;
      let innen = 0;
      for (let a = 0; a < jeZelle; a++) for (let b = 0; b < jeZelle; b++) if (teil(x + (a + 0.5) * d, y + (b + 0.5) * d)) innen++;
      anteil.set(i, innen / jeZelle ** 2);
    }
    return anteil.get(i);
  };
}

/**
 * Teilt einen Bestand: die Teilfläche wird ein eigener Bestand (sa-teilflaeche). Bäume nach der Lage ihres
 * Stammfußes; Verjüngung, Totholz, Kulturen und Erschließung je ha wie im Ausgangsbestand; Bäume behalten Lage
 * und Merkmale, erhalten aber im neuen Bestand neue Kennungen (altId gibt die alte an).
 * Datensätze mit mehr als einem wirklichen Baum werden nach dem Flächenanteil aufgeteilt.
 * Mit Verjüngung am Ort erhalten beide den Umriss ihrer Fläche im Koordinatensystem des Ausgangsbestands und ihren Teil
 * des Rasters. Damit sie einander beschatten, braucht jeder Schritt baumumgebung([teil, rest]) (optionen.umgebung).
 * @param {object} [o] { karte: Kennung des gemeinsamen Koordinatensystems, wenn der Bestand noch keinen Umriss hat }
 * @returns {{ teil: object, rest: object, anteil: number }} beide Bestände (rest ist der veränderte Ausgangsbestand)
 */
export function teileBestand(bestand, teil, o = {}) {
  const mitRaster = !!bestand.verjuengungsraster && lageBekannt(bestand);
  const umriss = bestand.umriss ?? (mitRaster ? { ...umrissAusRaster(bestand), karte: o.karte ?? 'teilung' } : null);
  const anteil = umriss ? teilflaechenanteil({ umriss }, teil) : teilflaechenanteil(bestand, teil);
  if (!(anteil > 0 && anteil < 1)) throw new Error('teileBestand: die Teilfläche muss einen Teil des Bestands umfassen');
  const F = bestand.flaeche;
  const Ft = F * anteil;
  const Fr = F - Ft;
  const neu = erzeugeBestand({ flaeche: Ft, standort: { ...bestand.standort }, jahr: bestand.jahr });
  neu.letzteNutzung = bestand.letzteNutzung;
  for (const a of ARTEN) {
    neu.totholz[a] = bestand.totholz[a];
    neu.verjuengung[a] = bestand.verjuengung[a].map((k) => ({ ...k }));
    neu.einwuchsSpeicher[a] = bestand.einwuchsSpeicher[a] * anteil;
    bestand.einwuchsSpeicher[a] *= 1 - anteil;
  }
  if (Array.isArray(bestand.kulturen)) neu.kulturen = bestand.kulturen.map((k) => ({ ...k }));
  if (bestand.erschliessung) neu.erschliessung = { ...bestand.erschliessung };
  if (mitRaster) {
    // Beide Teile behalten Zellen, Flecken und Vorbestand; das Licht kommt weiter aus dem ganzen Bestand (sa-raster-umriss)
    const r = teileRaster(bestand, umriss, zellanteile(umriss, teil));
    for (const [b, x] of [[neu, r.teil], [bestand, r.rest]]) {
      Object.assign(b, { umriss: x.umriss, verjuengungsraster: x.raster, verjuengung: x.verjuengung });
      if (x.kulturen) b.kulturen = x.kulturen;
    }
  } else {
    delete bestand.verjuengungsraster;
    if (umriss) {
      const innen = zellanteile(umriss, teil);
      const schneide = (f) => {
        const gewicht = umriss.gewicht.map((g, k) => g * f(umriss.zellen[k]));
        return { ...umriss, zellen: umriss.zellen.filter((_, k) => gewicht[k] > 0), gewicht: gewicht.filter((g) => g > 0) };
      };
      neu.umriss = schneide(innen);
      bestand.umriss = schneide((i) => 1 - innen(i));
    }
  }
  const einzel = 1 / F + 1e-9;
  const bleiben = [];
  for (const b of bestand.baeume) {
    if (b.n > einzel) {
      // aufgeteilter Datensatz: Stämme je ha bleiben in beiden Teilen gleich
      neu.baeume.push({ ...b, id: neu.naechsteId++, altId: b.id });
      bleiben.push(b);
    } else if (teil(b.x, b.y)) {
      neu.baeume.push({ ...b, id: neu.naechsteId++, altId: b.id, n: 1 / Ft });
    } else {
      b.n = 1 / Fr;
      bleiben.push(b);
    }
  }
  bestand.baeume = bleiben;
  bestand.flaeche = Fr;
  return { teil: neu, rest: bestand, anteil };
}

/**
 * Prüft die Größe einer Hiebsfläche (ha) gegen die belegten Grenzen: Mindestgröße eines Lochhiebs zur
 * Eichenverjüngung (lochhieb_eiche_min_flaeche) und Höchstgröße in FSC-Betrieben (hiebsgroesse_max_fsc).
 */
export function pruefeHiebsflaeche(flaecheHa) {
  const minEiche = wert('lochhieb_eiche_min_flaeche');
  const maxFsc = wert('hiebsgroesse_max_fsc');
  return {
    eicheLochhieb: { erfuellt: flaecheHa >= minEiche, grenze: minEiche },
    fsc: { erfuellt: flaecheHa <= maxFsc, grenze: maxFsc },
  };
}

/** Grundfläche (m²/ha Bestandesfläche) der Bäume einer Liste; Hilfe für Berichte. */
export function grundflaecheVon(baeume) {
  return baeume.reduce((s, b) => s + kreisflaeche(b.bhd) * b.n, 0);
}

export { gassenanteil };
