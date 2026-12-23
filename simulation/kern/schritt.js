// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Ein Jahresschritt: Konkurrenz → Zuwachs → Höhe → Mortalität (→ Totholz) → Verjüngung/Einwuchs.
// Deterministisch bei gleicher Zufallsfunktion; kein Math.random, kein Date.
// Kopplung (alles freiwillig, ohne Angabe rechnet der Schritt genau wie zuvor):
//   optionen.wild           Wildfaktoren je Art und Höhenklasse für die Verjüngung (simulation/wild/KOPPLUNG.md)
//   optionen.zuwachsfaktor  Faktor je Art auf den Grundflächenzuwachs (Dürre, simulation/ereignisse);
//                           nur beim Zuwachsniveau 2002–2012 zulässig, sonst Fehler (keine Doppelzählung)
//   optionen.mast           Mast des Vorjahrs je Art ({ buche: bool, eiche: bool }, mast.js → zieheMast); mit Angabe
//                           kommt die Ansamung von Buche und Eiche nur aus Mastjahren (sa-mast-ansamung)
//   optionen.verjuengungsraster  true: Lücken und Freiflächen erhalten eine eigene Verjüngung am Ort
//                           (verjuengungsraster.js); ohne offene Stelle rechnet der Schritt wie zuvor
//   optionen.wildOeffnung   Wildfaktoren in offenen Flecken der Verjüngung am Ort (ohne Angabe wie optionen.wild); auch als
//                           Funktion, die nur gerufen wird, wenn es offene Flecken gibt
//   optionen.umgebung       Bäume der Nachbarbestände (baumumgebung); nur mit Umriss und Verjüngung am Ort
// Bestandeseigenschaften (ohne sie rechnet der Schritt wie zuvor):
//   bestand.erschliessung   Rückegassen (erschliessung.js): Konkurrenz und Licht je ha bestockter Fläche, Ansamung
//                           nur auf der bestockbaren Fläche (sa-erschliessung-flaeche)
//   bestand.kulturen        Pflanzungen und Saaten (kultur.js): belegte Anwuchsraten statt Lichtsterblichkeit

import { KOEFFIZIENTEN as K, ARTEN, gmax, totholzK, hoechstalter } from './arten.js';
import {
  konkurrenz, baumKontext, grundflaechenzuwachs, neuerBhd, hoehenkurve, hoehenkurveVorbereitet, sterbewahrscheinlichkeit,
  volumen, kreisflaeche, bodenlicht, bonitaetVon, DERBHOLZSCHWELLE_CM,
} from './modell.js';
import { oberhoehe, seitenlaenge, pflanzeBaum } from './bestand.js';
import { verjuengungsJahr, ansamungsanteile, verjuengungGleichgewicht, ansamungsrate, sterberate } from './verjuengung.js';
import { mastAnsamungsfaktoren } from './mast.js';
import { rasterJahr, lageInZellen } from './verjuengungsraster.js';
import { kulturMischung, kulturenFortschreiben, gassenanteil } from './kultur.js';

export { ansamungsrate, verjuengungReferenzAesung } from './verjuengung.js';

const EINZELBAUM = 1 + 1e-9;

/**
 * Dichtefaktor der Feinerschließung: 1/(1 − a) mit dem Gassenanteil a (sa-erschliessung-flaeche); 1 ohne Gassen.
 */
export function dichtefaktor(bestand) {
  const a = gassenanteil(bestand);
  return a > 0 ? 1 / (1 - a) : 1;
}

/** Konkurrenzgrößen je ha bestockter Fläche: G, N und BAL mal dem Dichtefaktor f (f = 1: unverändert). */
export function konkurrenzBestockt(baeume, f = 1) {
  const k = konkurrenz(baeume);
  if (f === 1) return k;
  k.G *= f;
  k.N *= f;
  for (const [id, v] of k.bal) k.bal.set(id, v * f);
  return k;
}

/** Maximale Grundfläche (m²/ha) des Bestands: grundflächengewichtetes Mittel von gmax je Art bei der Oberhöhe. */
export function dichtegrenze(kon, ho) {
  let g = 0;
  for (const a of Object.keys(kon.anteile)) g += kon.anteile[a] * gmax(a, ho);
  return g;
}

/**
 * Stand 4: Gilt der Bestand im Jahr `jahr` als ungenutzt? standort.nutzung = 'ungenutzt' oder 'genutzt' legt es fest;
 * sonst ungenutzt, wenn seit der letzten Entnahme durch einen Eingriff (bestand.letzteNutzung, beim Erzeugen das
 * Startjahr) mehr als mortalitaet.buche_dick.ruhe_jahre Jahre vergangen sind (Spielannahme). Ohne Nutzungsgeschichte:
 * genutzt (Wirtschaftswald, Gültigkeitsbereich des Kerns).
 */
export function ungenutzt(bestand, jahr) {
  const n = bestand.standort?.nutzung;
  if (n === 'ungenutzt') return true;
  if (n === 'genutzt') return false;
  const ruhe = K.mortalitaet.buche_dick?.ruhe_jahre;
  if (ruhe == null || bestand.letzteNutzung == null) return false;
  return jahr - bestand.letzteNutzung > ruhe;
}

/**
 * Korrekturfaktor der Höhenfortschreibung (Stand 3, koeffizienten.json → hoehe.zuwachskorrektur): stückweise
 * linear in der Höhe der Höhenkurve am Jahresanfang (h) zwischen den Stützstellen, außerhalb konstant; ohne Angabe
 * oder mit `aktiv: false` (Stand 3, siehe Prüfbericht) 1.
 */
export function hoehenFaktor(art, h) {
  if (!K.hoehe.zuwachskorrektur?.aktiv) return 1;
  const k = K.hoehe.zuwachskorrektur.arten?.[art];
  if (!k) return 1;
  const x = k.stuetz_hoehe_m;
  const y = k.faktor;
  if (h <= x[0]) return y[0];
  for (let i = 1; i < x.length; i++) {
    if (h <= x[i]) return y[i - 1] + ((y[i] - y[i - 1]) * (h - x[i - 1])) / (x[i] - x[i - 1]);
  }
  return y[y.length - 1];
}

/**
 * Führt ein Jahr aus und verändert den Bestand.
 * @param {object} bestand
 * @param {number} jahr Kalenderjahr des Schritts (nach dem Schritt gilt bestand.jahr = jahr)
 * @param {() => number} zufall Zufallsfunktion mit Werten in [0, 1)
 * @param {object} [optionen] { wild: { art: [{ zuwachsfaktor, zusatzsterberate }, … je Höhenklasse] },
 *   zuwachsfaktor: { art: Faktor } } – beides freiwillig
 * @returns {{ tote: object[], einwuchs: object[], zuwachsV: number, zuwachsG: number, licht: number, einwuchsV: number,
 *   totholzAbbau: number }} zuwachsV enthält wie bisher das Volumen der eingewachsenen Bäume; einwuchsV weist es
 *   getrennt aus; totholzAbbau ist der Totholzabbau des Jahres (m³/ha).
 */
export function schritt(bestand, jahr, zufall, optionen = {}) {
  if (typeof zufall !== 'function') throw new Error('schritt braucht eine Zufallsfunktion');
  const F = bestand.flaeche;
  const st = bestand.standort;
  const zf = optionen.zuwachsfaktor ?? null;
  if (zf && st.zuwachsniveau !== '2002-2012') {
    throw new Error('schritt: zuwachsfaktor (Dürre) nur mit dem Zuwachsniveau 2002–2012; das Niveau 2012–2022 enthält die Trockenjahre schon');
  }
  const fD = dichtefaktor(bestand);
  const kon = konkurrenzBestockt(bestand.baeume, fD);
  kon.gmax = dichtegrenze(kon, oberhoehe(bestand.baeume));
  kon.ungenutzt = ungenutzt(bestand, jahr);

  // --- Zuwachs und Höhe --------------------------------------------------------------
  let zuwachsV = 0;
  let zuwachsG = 0;
  const vorher = new Map();
  for (const b of bestand.baeume) {
    const ctx = baumKontext(b, kon, st);
    const d0 = b.bhd;
    let ig = grundflaechenzuwachs(b, ctx);
    if (zf && zf[b.art] != null) ig *= zf[b.art];
    vorher.set(b.id, { d0, d1: neuerBhd(d0, ig), ctx, v0: volumen(b.art, d0, b.hoehe) });
  }
  // Höhe: jeder Baum folgt der Verschiebung der Höhenkurve zwischen Jahresanfang (alter BHD, alte
  // Bestandeswerte G, Dq) und Jahresende (neuer BHD, neue Bestandeswerte).
  const kon1 = konkurrenzBestockt(bestand.baeume.map((b) => ({ ...b, bhd: vorher.get(b.id).d1 })), fD);
  // Höhenkurven je Art und Bonität für dieses Jahr vorbereitet (Jahresanfang und Jahresende).
  const kurven = new Map();
  const kurve = (art, ctx) => {
    const k = `${art}|${ctx.bonitaet}`;
    let c = kurven.get(k);
    if (!c) {
      c = [hoehenkurveVorbereitet(art, ctx), hoehenkurveVorbereitet(art, { ...ctx, G: kon1.G, Dq: kon1.Dq })];
      kurven.set(k, c);
    }
    return c;
  };
  for (const b of bestand.baeume) {
    const { d0, d1, ctx, v0 } = vorher.get(b.id);
    const [k0, k1] = kurve(b.art, ctx);
    const h0k = k0(d0);
    const h1k = k1(d1);
    if (h0k != null && h1k != null) b.hoehe += Math.max(0, h1k - h0k) * hoehenFaktor(b.art, h0k);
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

  // Dichteobergrenze als Sicherung: über sicherung_faktor · G_max (Stand 3; ohne Stand 3 über G_max) sterben die
  // schwächsten Bäume. Bis dahin wirkt das stetige Dichtesterben in sterbewahrscheinlichkeit.
  const ho = oberhoehe(bestand.baeume);
  const nVorDichte = bestand.baeume.length;
  const kon2 = konkurrenzBestockt(bestand.baeume, fD);
  const gGrenze = dichtegrenze(kon2, ho) * (K.mortalitaet.dichtesterben?.sicherung_faktor ?? 1);
  if (kon2.G > gGrenze && gGrenze > 0) {
    const schwach = [...bestand.baeume].sort((a, b) => a.bhd - b.bhd || a.id - b.id);
    let g = kon2.G;
    const weg = new Set();
    for (const b of schwach) {
      if (g <= gGrenze) break;
      weg.add(b.id);
      g -= kreisflaeche(b.bhd) * b.n * fD;
      tote.push({ ...b, ursache: 'dichte' });
    }
    bestand.baeume = bestand.baeume.filter((b) => !weg.has(b.id));
  }

  // --- Totholz ---------------------------------------------------------------------
  let totholzAbbau = 0;
  for (const a of ARTEN) {
    const vorAbbau = bestand.totholz[a];
    bestand.totholz[a] *= Math.exp(-totholzK(a));
    totholzAbbau += vorAbbau - bestand.totholz[a];
  }
  let toteV = 0;
  for (const t of tote) {
    const v = volumen(t.art, t.bhd, t.hoehe) * t.n;
    bestand.totholz[t.art] += v;
    toteV += v;
  }

  // --- Verjüngung und Einwuchs --------------------------------------------------------
  const kon3 = konkurrenzBestockt(bestand.baeume, fD);
  const licht = bodenlicht(kon3);
  const anteile = ansamungsanteile(kon3.anteile, st.ansamungHintergrund);
  const ansamung = ansamungsrate(st) / fD;
  const rateLicht = (art) => sterberate(art, licht);
  const extra = {};
  if (optionen.mast) extra.ansamungsfaktor = mastAnsamungsfaktoren(optionen.mast, ARTEN);
  const mischung = kulturMischung(bestand, jahr, rateLicht);
  if (mischung) extra.kultur = mischung;
  const extraOderNull = Object.keys(extra).length ? extra : null;
  const wild = optionen.wild ?? null;
  const L = seitenlaenge(bestand);
  const raster = optionen.verjuengungsraster ? rasterJahr(bestand, { jahr, wild, wildOeffnung: optionen.wildOeffnung, extra: extraOderNull, dichte: fD, umgebung: optionen.umgebung, konkurrenz: fD === 1 ? kon3 : null, oberhoehe: bestand.baeume.length === nVorDichte ? ho : null }) : null;
  const teile = raster?.teile ?? [{
    fluss: verjuengungsJahr(bestand.verjuengung, licht, anteile, ansamung, wild, extraOderNull),
    flaeche: F, zellen: null, speicher: bestand.einwuchsSpeicher,
  }];
  kulturenFortschreiben(bestand, jahr, raster ? (art, k) => raster.kulturRate(art, k) ?? rateLicht(art) : rateLicht, wild);
  const einwuchs = [];
  let einwuchsV = 0;
  for (const { fluss, flaeche, zellen, speicher } of teile) {
    for (const a of ARTEN) {
      speicher[a] = (speicher[a] ?? 0) + fluss[a].n * flaeche;
      while (speicher[a] >= 1) {
        speicher[a] -= 1;
        const ctx = { G: kon3.G, Dq: kon3.Dq || DERBHOLZSCHWELLE_CM, bal: kon3.G, bonitaet: bonitaetVon(st, a) };
        const h = hoehenkurve(a, DERBHOLZSCHWELLE_CM, ctx)
          ?? K.verjuengung.ansamung_kalibrierung.hoehe_derbholzschwelle_m_annahme;
        const lage = zellen || bestand.umriss ? lageInZellen(bestand, zellen, zufall) : { x: zufall() * L, y: zufall() * L };
        const baum = pflanzeBaum(bestand, {
          art: a, bhd: DERBHOLZSCHWELLE_CM, hoehe: h, alter: Math.round(fluss[a].alter), ...lage,
        });
        einwuchs.push(baum);
        const vE = volumen(a, baum.bhd, baum.hoehe) * baum.n;
        zuwachsV += vE;
        einwuchsV += vE;
        zuwachsG += kreisflaeche(baum.bhd) * baum.n;
      }
    }
  }

  const eintrag = {
    jahr, zuwachsV, zuwachsG, toteV, toteN: tote.reduce((s, t) => s + t.n, 0),
    einwuchsN: einwuchs.reduce((s, b) => s + b.n, 0), licht,
  };
  bestand.protokoll.push(eintrag);
  bestand.jahr = jahr;
  return { tote, einwuchs, zuwachsV, zuwachsG, licht, einwuchsV, totholzAbbau };
}

/** Mehrere Jahre hintereinander; gibt die Schrittergebnisse zurück. */
export function simuliere(bestand, jahre, zufall, optionen = {}) {
  const erg = [];
  for (let i = 0; i < jahre; i++) erg.push(schritt(bestand, bestand.jahr + 1, zufall, optionen));
  return erg;
}

/**
 * Füllt die Verjüngungsschicht mit ihrem Gleichgewichtszustand unter dem jetzigen Kronendach
 * (für Startbestände ohne bekannte Verjüngung).
 */
export function verjuengungInsGleichgewicht(bestand, optionen = {}) {
  const fD = dichtefaktor(bestand);
  const kon = konkurrenzBestockt(bestand.baeume, fD);
  const st = bestand.standort;
  const ansamung = ansamungsrate(st) / fD;
  verjuengungGleichgewicht(bestand.verjuengung, bodenlicht(kon), ansamungsanteile(kon.anteile, st.ansamungHintergrund), ansamung, optionen.wild ?? null);
  return bestand;
}
