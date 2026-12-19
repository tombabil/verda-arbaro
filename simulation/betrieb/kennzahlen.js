// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Kennzahlen je Spielziel: Naturschutz (Totholz, Altbäume, Baumarten- und Strukturvielfalt),
// Vermögen (Kasse, Vorratswert, Boden), Jagd (Strecke, Wildbret, Verbiss). Dazu der Vorratswert über
// Stellvertreterbäume (Spielannahme sa-vorratswert-stellvertreter).

import * as K from '../kern/index.js';
import * as WI from '../wirtschaft/index.js';
import { zahl, annahme } from './daten.js';

function shannon(werte) {
  const s = werte.reduce((a, b) => a + b, 0);
  if (!(s > 0)) return 0;
  let h = 0;
  for (const w of werte) if (w > 0) h -= (w / s) * Math.log(w / s);
  return h;
}

/**
 * Bestandesgrößen des ganzen Betriebs (absolute Summen und flächengewichtete Mittel je ha).
 * @param {object[]} bestaende Liste { id, bestand } (Kern-Bestände)
 */
export function betriebsgroessen(bestaende) {
  let F = 0;
  let N = 0;
  let G = 0;
  let V = 0;
  let T = 0;
  let alt = 0;
  const gArt = {};
  const vArt = {};
  const gKlasse = new Map();
  const verj = {};
  const schwelle = zahl(annahme('sa-altbaum-schwelle'));
  const jeBestand = [];
  for (const { id, bestand: b } of bestaende) {
    const f = b.flaeche;
    const k = K.kenngroessen(b);
    F += f;
    N += k.N * f;
    G += k.G * f;
    V += k.V * f;
    T += k.totholz * f;
    for (const [a, e] of Object.entries(k.jeArt)) {
      gArt[a] = (gArt[a] || 0) + e.G * f;
      vArt[a] = (vArt[a] || 0) + e.V * f;
    }
    // Grundfläche je 5-cm-Klasse aus den Bäumen (die Durchmesserverteilung des Kerns enthält nur Stammzahlen)
    for (const t of b.baeume) {
      const kl = 7 + Math.floor((t.bhd - 7) / 5) * 5;
      gKlasse.set(kl, (gKlasse.get(kl) || 0) + K.kreisflaeche(t.bhd) * t.n * f);
      if (t.bhd >= schwelle) alt += t.n * f;
    }
    for (const [a, n] of Object.entries(k.verjuengung)) verj[a] = (verj[a] || 0) + n * f;
    jeBestand.push({
      id, flaeche: f, N: k.N, G: k.G, V: k.V, Dg: k.Dg, oberhoehe: k.oberhoehe, totholz: k.totholz,
      anteileG: Object.fromEntries(Object.entries(k.jeArt).map(([a, e]) => [a, k.G > 0 ? e.G / k.G : 0])),
      verjuengung: k.verjuengung,
    });
  }
  const anteileG = Object.fromEntries(Object.entries(gArt).map(([a, g]) => [a, G > 0 ? g / G : 0]));
  return {
    flaeche: F,
    N, G, V, totholz: T, altbaeume: alt,
    jeHa: { N: N / F, G: G / F, V: V / F, totholz: T / F, altbaeume: alt / F },
    anteileG,
    vorratJeArt: vArt,
    verjuengungJeHa: Object.fromEntries(Object.entries(verj).map(([a, n]) => [a, n / F])),
    baumartenShannon: shannon(Object.values(gArt)),
    artenzahl: Object.values(gArt).filter((g) => g > 0).length,
    strukturShannon: shannon([...gKlasse.values()]),
    jeBestand,
  };
}

/**
 * Vorratswert (Abtriebswert des Wirtschaftsmoduls) über Stellvertreterbäume je Art und Durchmesserklasse
 * des ganzen Betriebs.
 */
export function vorratswert(bestaende, wirtschaftsZahlen, stammdaten = {}) {
  const breite = annahme('sa-vorratswert-stellvertreter');
  let F = 0;
  const gruppen = new Map();
  for (const { bestand: b } of bestaende) {
    F += b.flaeche;
    for (const t of b.baeume) {
      const key = `${t.art}|${Math.floor(t.bhd / breite)}`;
      const g = gruppen.get(key) || { art: t.art, n: 0, d: 0, h: 0 };
      const n = t.n * b.flaeche;
      g.n += n;
      g.d += n * t.bhd;
      g.h += n * t.hoehe;
      gruppen.set(key, g);
    }
  }
  const baeume = [...gruppen.values()].map((g) => {
    const bhd = g.d / g.n;
    const hoehe = g.h / g.n;
    return { art: g.art, bhd, hoehe, n: g.n / F, volumen: K.volumen(g.art, bhd, hoehe) };
  });
  const v = WI.vermoegen(wirtschaftsZahlen, { flaeche: F, kasse: 0, bestaende: [{ id: 'betrieb', flaeche: F, baeume, gelaende: stammdaten.gelaende }] });
  return { holzvorrat: v.holzvorrat, boden: v.boden, stellvertreter: baeume.length };
}

/** Kennzahlen je Ziel aus den Betriebsgrößen, dem Gutachten und der Jagd des Jahres. */
export function zielKennzahlen({ groessen, kasse, wert, verbiss, jagd }) {
  return {
    naturschutz: {
      totholzM3Ha: groessen.jeHa.totholz,
      altbaeumeJeHa: groessen.jeHa.altbaeume,
      baumartenShannon: groessen.baumartenShannon,
      artenzahl: groessen.artenzahl,
      strukturShannon: groessen.strukturShannon,
    },
    vermoegen: {
      kasse,
      vorratswert: wert ? wert.holzvorrat : null,
      boden: wert ? wert.boden : null,
      summe: wert ? kasse + wert.holzvorrat + wert.boden : null,
    },
    jagd: {
      strecke: jagd.strecke,
      streckeJe100ha: jagd.streckeJe100ha,
      wildbretKg: jagd.wildbretKg,
      verbissMischbaumartenProzent: verbiss.mischbaumartenProzent,
      verbissZielErreicht: verbiss.zielErreicht,
    },
  };
}
