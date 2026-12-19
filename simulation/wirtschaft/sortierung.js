// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Aushaltung eines gefällten Baums in Sortimente nach RVR (vereinfachte Spielregel):
//
//   Derbholz m. R.  =  Stock (m. R.)
//                   +  Rinde der übrigen Stücke
//                   +  Stammholz o. R.  (Abschnitte, Güte A–D, Stärkeklasse nach Mittendurchmesser o. R.)
//                   +  Industrieholz o. R. + Energieholz o. R.
//                   +  Übermaß (Längenübermaß Stammholz, Raumübermaß Industrie-/Energieholz)
//
// Verkauft und bezahlt werden Stamm-, Industrie- und Energieholz nach Abzug des Übermaßes; Stock, Rinde
// und Übermaß bilden den Ernteverlust („X-Holz“ im weiteren Sinn). Die Summe aller Teile ist gleich dem
// Derbholzvolumen des Kerns (Volumenerhaltung, geprüft in den Tests).

import { passeSchaftform, volumenOhneRinde } from './schaftform.js';

export const KLASSEN = ['1a', '1b', '2a', '2b', '3a', '3b', '4', '5', '6', '7'];
const GUETEN = ['A', 'B', 'C', 'D'];

/** Artenzuordnung (Spielannahme sa-artzuordnung). */
export function artInfo(zahlen, art) {
  const z = zahlen.eintrag('sa-artzuordnung').wert;
  const info = z[art];
  if (!info) throw new Error(`Wirtschaftsmodul: Baumart „${art}“ ist in sa-artzuordnung nicht zugeordnet.`);
  return info;
}

/** Stärkeklasse nach RVR zum Mittendurchmesser o. R. (cm, auf volle cm abgerundet). */
export function staerkeklasse(zahlen, dOhneRinde) {
  const d = Math.floor(dOhneRinde);
  for (const k of KLASSEN) {
    const [lo, hi] = zahlen.spanne(`rvr-staerkeklasse-${k}`);
    if (d >= lo && d <= hi) return k;
  }
  const [, hi7] = zahlen.spanne('rvr-staerkeklasse-7');
  if (d > hi7) return '8';
  return null; // unter 1a
}

function rang(k) {
  return k === '8' ? KLASSEN.length : KLASSEN.indexOf(k);
}

/** Verkaufstabelle Sachsen-Anhalt der Artengruppe. */
export function verkaufstabelle(zahlen, art) {
  return zahlen.eintrag(`wm-holzverkauf-st-${artInfo(zahlen, art).preistabelle}`).tabelle;
}

/** Doppelte Rindenstärke (cm) zum Durchmesser mit Rinde, AVZB-Tabelle (wm-avzb-rindenabzug). */
export function rindenabzugFunktion(zahlen, art) {
  const gruppe = zahlen.eintrag('wm-avzb-rindenabzug').tabelle.gruppen[artInfo(zahlen, art).rinde];
  if (!gruppe) throw new Error(`Wirtschaftsmodul: Rindengruppe für „${art}“ fehlt in wm-avzb-rindenabzug.`);
  const abzugFuerKlasse = (k) => {
    if (!k) return gruppe[0][gruppe[0].length - 1]; // unter 1a: Wert der schwächsten Stufe
    const r = rang(k);
    for (const regel of gruppe) {
      const cm = regel[regel.length - 1];
      if (regel[0] === 'bis' && r <= rang(regel[1])) return cm;
      if (regel[0] === 'von' && r >= rang(regel[1]) && r <= rang(regel[2])) return cm;
      if (regel[0] === 'ab' && r >= rang(regel[1])) return cm;
    }
    throw new Error(`Wirtschaftsmodul: Rindenabzug für Klasse ${k} nicht bestimmbar.`);
  };
  // Die Stärkeklasse richtet sich nach dem Durchmesser ohne Rinde; zweimal einsetzen genügt.
  return (dmr) => {
    const r1 = abzugFuerKlasse(staerkeklasse(zahlen, dmr));
    return abzugFuerKlasse(staerkeklasse(zahlen, dmr - r1));
  };
}

/** Schwächste Stammholzklasse der Artengruppe (Spielannahme sa-stammholz-mindestklasse). */
export function mindestklasse(zahlen, art) {
  const k = zahlen.eintrag('sa-stammholz-mindestklasse').wert[artInfo(zahlen, art).preistabelle];
  if (!k) throw new Error(`Wirtschaftsmodul: keine Stammholz-Mindestklasse für „${art}“ in sa-stammholz-mindestklasse.`);
  return k;
}

/**
 * Güteanteile eines Stammholzabschnitts: Mengenanteile der Güten am Stammholz der Artengruppe
 * (wm-holzverkauf-st-*, Spielannahme sa-gueteanteile-verkaufsmengen). Gleich für alle Stärkeklassen;
 * auf Summe 1 normiert, weil die Prozentwerte gerundet sind.
 */
export function gueteanteile(zahlen, art) {
  zahlen.eintrag('sa-gueteanteile-verkaufsmengen');
  const a = verkaufstabelle(zahlen, art).anteil_guete_stammholz_prozent;
  const summe = GUETEN.reduce((s, g) => s + (a[g] || 0), 0);
  return Object.fromEntries(GUETEN.map((g) => [g, (a[g] || 0) / summe]));
}

/** Anteil Energieholz am Derbholz oberhalb des Stammholzes (sa-energieholzanteil-verkaufsmengen). */
export function energieholzanteil(zahlen, art) {
  zahlen.eintrag('sa-energieholzanteil-verkaufsmengen');
  const a = verkaufstabelle(zahlen, art).anteil_sortiment_prozent;
  return a.energieholz / (a.industrieholz + a.energieholz);
}

/** Kronenansatzhöhe nach Sharma u. a. (2017), Koeffizienten aus ebm-sharma-kronenansatz-*. */
export function kronenansatz(zahlen, art, bhd, hoehe, kontext = {}) {
  const id = artInfo(zahlen, art).gruppe === 'laub' ? 'ebm-sharma-kronenansatz-buche' : 'ebm-sharma-kronenansatz-fichte';
  const c = zahlen.eintrag(id).koeffizienten;
  if (kontext.bal == null || kontext.hdom == null || kontext.anteil == null) zahlen.eintrag('sa-kronenansatz-standardkontext');
  const bal = kontext.bal ?? 0;
  const hdom = kontext.hdom ?? hoehe;
  const anteil = kontext.anteil ?? 1;
  return hoehe / (1 + Math.exp(c.b1 + c.b2 * bhd + c.b3 * hoehe + c.b4 * hdom + c.b5 * bal + c.b6 * anteil));
}

/**
 * Sortiert einen Baum. Volumen je Stamm; Stückzahl über `anzahl`.
 * @param {{ art: string, bhd: number, hoehe: number, volumen: number }} baum
 * @param {{ zahlen: object, kontext?: object, anzahl?: number }} o
 */
export function sortiereBaum(baum, { zahlen, kontext = {}, anzahl = 1 }) {
  const { art, bhd, hoehe, volumen } = baum;
  const info = artInfo(zahlen, art);
  const schaft = passeSchaftform(bhd, hoehe, volumen);
  const rinde = rindenabzugFunktion(zahlen, art);
  const hStock = Math.min(zahlen.wert('sa-stockhoehe'), schaft.derbholzhoehe);
  const h7 = schaft.derbholzhoehe;
  const laenge = zahlen.wert('sa-abschnittslaenge');
  const mindestlaenge = zahlen.wert('sa-mindestlaenge-stammholz');
  const laengenuebermass = zahlen.wert('wm-avzb-laengenuebermass') / 100;
  const raumuebermass = zahlen.wert('avzb-raumuebermass') / 100;
  const minKlasse = mindestklasse(zahlen, art);

  let zoneOben = h7;
  let hKrone = null;
  if (info.gruppe === 'laub') {
    zahlen.eintrag('sa-laub-stammholz-bis-kronenansatz');
    hKrone = kronenansatz(zahlen, art, bhd, hoehe, kontext);
    zoneOben = Math.min(h7, hKrone);
  }

  const posten = [];
  const verlust = { stock: schaft.volumen(0, hStock), rinde: 0, uebermass: 0 };
  let h = hStock;
  if (minKlasse) {
    while (h + mindestlaenge <= zoneOben + 1e-9) {
      const l = Math.min(laenge, zoneOben - h);
      if (l < mindestlaenge) break;
      const dMitte = schaft.d(h + l / 2);
      const k = staerkeklasse(zahlen, dMitte - rinde(dMitte));
      if (!k || rang(k) < rang(minKlasse)) break;
      const vmr = schaft.volumen(h, h + l);
      const vor = volumenOhneRinde(schaft, h, h + l, rinde);
      verlust.rinde += vmr - vor;
      verlust.uebermass += vor * laengenuebermass;
      const verkauf = vor * (1 - laengenuebermass);
      const anteile = gueteanteile(zahlen, art);
      for (const g of GUETEN) {
        if (anteile[g] > 0) posten.push({ art, sortiment: 'stammholz', guete: g, klasse: k, volumen: verkauf * anteile[g] });
      }
      h += l;
    }
  }
  const hStamm = h;
  // Rest bis zur Derbholzgrenze: Industrie- und Energieholz
  if (h7 > h) {
    const vmr = schaft.volumen(h, h7);
    const vor = volumenOhneRinde(schaft, h, h7, rinde);
    verlust.rinde += vmr - vor;
    verlust.uebermass += vor * raumuebermass;
    const verkauf = vor * (1 - raumuebermass);
    const e = energieholzanteil(zahlen, art);
    posten.push({ art, sortiment: 'industrieholz', guete: null, klasse: null, volumen: verkauf * (1 - e) });
    posten.push({ art, sortiment: 'energieholz', guete: null, klasse: null, volumen: verkauf * e });
  }
  for (const p of posten) p.volumen *= anzahl;
  for (const key of Object.keys(verlust)) verlust[key] *= anzahl;
  return {
    art,
    anzahl,
    derbholz: volumen * anzahl,
    stueckmasse: volumen,
    bhd,
    hoehe,
    posten,
    verlust,
    schaft: { p: schaft.p, angepasst: schaft.angepasst, stammholzBis: hStamm, kronenansatz: hKrone, derbholzhoehe: h7 },
  };
}

/** Summen eines Sortierergebnisses (oder einer Liste davon). */
export function summen(ergebnisse) {
  const liste = Array.isArray(ergebnisse) ? ergebnisse : [ergebnisse];
  const s = { derbholz: 0, stammholz: 0, industrieholz: 0, energieholz: 0, verkauf: 0, stock: 0, rinde: 0, uebermass: 0, verlust: 0 };
  for (const e of liste) {
    s.derbholz += e.derbholz;
    for (const p of e.posten) {
      s[p.sortiment] += p.volumen;
      s.verkauf += p.volumen;
    }
    for (const [k, v] of Object.entries(e.verlust)) {
      s[k] += v;
      s.verlust += v;
    }
  }
  return s;
}

/** Posten gleicher Art, Sortiment, Güte und Klasse zusammenfassen. */
export function fasseZusammen(ergebnisse) {
  const m = new Map();
  for (const e of ergebnisse) {
    for (const p of e.posten) {
      const key = [p.art, p.sortiment, p.guete, p.klasse].join('|');
      const alt = m.get(key);
      if (alt) alt.volumen += p.volumen;
      else m.set(key, { ...p });
    }
  }
  return [...m.values()];
}
