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
 * Wissenseintrag Altersklassenwald und schlagweise Verfahren); Mittelpunkt Standard Mitte der Fläche.
 */
export function femelTeil(bestand, baumlaengen, x = null, y = null) {
  const L = seitenlaenge(bestand);
  const ho = oberhoehe(bestand.baeume);
  if (!(ho > 0)) throw new Error('femelTeil: Bestand ohne Oberhöhe');
  return kreisTeil(x ?? L / 2, y ?? L / 2, (baumlaengen * ho) / 2);
}

/** Saumstreifen der Breite b (m) vom Rand her: rand 'nord' | 'sued' | 'west' | 'ost' (y = 0 ist der Nordrand). */
export function saumTeil(bestand, breite, rand = 'nord') {
  const L = seitenlaenge(bestand);
  switch (rand) {
    case 'nord': return (_x, y) => y <= breite;
    case 'sued': return (_x, y) => y >= L - breite;
    case 'west': return (x) => x <= breite;
    case 'ost': return (x) => x >= L - breite;
    default: throw new Error(`saumTeil: unbekannter Rand ${rand}`);
  }
}

/** Flächenanteil (0..1) einer Teilfläche am Bestand, auf einem Raster ausgezählt (sa-teilflaeche). */
export function teilflaechenanteil(bestand, teil) {
  const L = seitenlaenge(bestand);
  const z = annahme('sa-teilflaeche');
  const d = L / z;
  let innen = 0;
  for (let i = 0; i < z; i++) for (let j = 0; j < z; j++) if (teil((i + 0.5) * d, (j + 0.5) * d)) innen++;
  return innen / (z * z);
}

/**
 * Teilt einen Bestand: die Teilfläche wird ein eigener Bestand (sa-teilflaeche). Bäume nach der Lage ihres
 * Stammfußes; Verjüngung, Totholz, Kulturen und Erschließung je ha wie im Ausgangsbestand; Bäume behalten Lage
 * und Merkmale, erhalten aber im neuen Bestand neue Kennungen (altId gibt die alte an).
 * Datensätze mit mehr als einem wirklichen Baum werden nach dem Flächenanteil aufgeteilt.
 * @returns {{ teil: object, rest: object, anteil: number }} beide Bestände (rest ist der veränderte Ausgangsbestand)
 */
export function teileBestand(bestand, teil) {
  const anteil = teilflaechenanteil(bestand, teil);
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
  if (bestand.verjuengungsraster) {
    // Der Teil kennt den Vorbestand weiter (Vorausverjüngung nach Räumung); Zellen gelten nur für die ganze Fläche.
    const { vorbestand, lichtSchirm } = bestand.verjuengungsraster;
    neu.verjuengungsraster = {
      zellen: Math.max(1, Math.round(seitenlaenge(neu) / annahme('sa-raster-zelle'))), vorbestand, alt: {}, flecken: [], rest: null,
      ...(lichtSchirm != null ? { lichtSchirm } : {}),
    };
    delete bestand.verjuengungsraster;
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
