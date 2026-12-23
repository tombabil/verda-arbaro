// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Dürre und Hitze: zusätzliche Sterblichkeit je Art und Standort, Zuwachsfaktor für den Kern.
//
//   D_t = max(0, HTI_{t−1} − θ) + μ·D_{t−1}        Schadwirkung folgt im Folgejahr (Buche reagiert zeitversetzt)
//   p_Baum = q·D_t / V_Bezug · w_Art · f_SWB · f_Lage
// θ, μ, q: Kalibrierung am Thüringer Trockenheits-Schadholz der Gruppe Buche/sonstiges Laubholz 2020–2025
// und den abgestorbenen Altbuchen 2019; w_Art aus den Thüringer BWI-Teilperioden (Spielannahme duerre-artgewichte).
// Fichte: Trockenschaden läuft über den Buchdrucker (w = 0).
// Stand 2: dazu ein Zuschlag für unterdrückte Bäume (BHD < 0,5·Dq) nach dem Übersterben im Hainich 2016–2022
// (Spielannahme duerre-unterdrueckte); die volumenbezogene Rate oben bleibt unverändert.
// Stand 5: Lagefaktor der Buche nach wissen/klima-schaeden/relief-und-stoerungen.md aufgeteilt in Hangposition
// (Rücken/Oberhang = kontext.kuppe) und Einstrahlung (Exposition Süd bis West, besonnter Rand, Auflichtung), zusammen
// höchstens duerre-faktor-exposition-buche; in Extremjahren (oberstes HTI-Zehntel) halbe Differenz. Der Zuschlag
// für unterdrückte Bäume stammt aus ungenutzten Beständen und entfällt bei kontext.nutzung === 'bewirtschaftet'.
// Stand 8: Exposition, Kuppe, Rand und Auflichtung ohne Wirkung (duerre-faktor-exposition-buche = 1, in der
// Bundeswaldinventur nicht nachweisbar); an ihre Stelle tritt die Hangneigung (duerre-neigung-buche).

import { wert, wahl, annahme, kalibriert } from './kennzahlen.js';
import { abgang } from './hilfen.js';
import { witterungHistorisch, REIHE_JAHRE } from './klima.js';

export function duerreParameter(p = null) {
  return p || { theta: kalibriert('duerre.theta'), mu: kalibriert('duerre.mu'), q: kalibriert('duerre.q') };
}

/** Neuer Schadwirkungs-Zustand der Region aus dem HTI des Vorjahrs. */
export function duerreStress(D, htiVorjahr, p = null) {
  const P = duerreParameter(p);
  return Math.max(0, htiVorjahr - P.theta) + P.mu * D;
}

/** Risikoklasse nach Standortswasserbilanz (mm, Vegetationszeit) für eine Art. */
export function swbKlasse(art, swb) {
  if (swb == null) return 'mittel';
  const k = annahme('duerre-swb-artzuordnung')[art];
  const [hoch, gering] = kennSpanne(k);
  if (swb > gering) return 'gering';
  if (swb < hoch) return 'hoch';
  return 'mittel';
}

function kennSpanne(k) {
  // Spanne [hoch-Schwelle, gering-Schwelle] in mm
  return [wahl(`et-trockenstress-swb-schwelle-${k}`, 'unten'), wahl(`et-trockenstress-swb-schwelle-${k}`, 'oben')];
}

const EINSTRAHLUNG = new Set(['sued', 'suedwest', 'west']);
let extremSchwelle = null;

/** HTI-Schwelle des obersten Zehntels der beobachteten Sommer 1991–2020 (Spielannahme duerre-lage-extremjahr). */
export function htiExtremSchwelle() {
  if (extremSchwelle == null) {
    const a = annahme('duerre-lage-extremjahr');
    const [von, bis] = a.periode;
    const h = [];
    for (let j = Math.max(von, REIHE_JAHRE[0]); j <= Math.min(bis, REIHE_JAHRE[1]); j++) h.push(witterungHistorisch(j).hti);
    h.sort((x, y) => x - y);
    // Quantil durch lineare Interpolation der sortierten Werte
    const pos = a.quantil * (h.length - 1);
    const i = Math.floor(pos);
    extremSchwelle = h[i] + (h[Math.min(i + 1, h.length - 1)] - h[i]) * (pos - i);
  }
  return extremSchwelle;
}

/**
 * Neigungsfaktor der Buche bei Dürre (Spielannahme duerre-neigung-buche): Chancenverhältnis je 10 Grad, 1 bei der
 * Bezugsneigung (Mittel des Faktors über die Thüringer Buchen = 1), oberhalb der Höchstneigung gleichbleibend.
 * @param {number|null} [hangneigung] Hangneigung in % (wie gelaende.hangneigung aus bestandWerte); ohne Angabe 1
 */
export function neigungsfaktorBuche(hangneigung = null) {
  if (hangneigung == null) return 1;
  if (!(hangneigung >= 0)) throw new Error(`Hangneigung in % erwartet: ${hangneigung}`);
  const a = annahme('duerre-neigung-buche');
  const grad = Math.min((Math.atan(hangneigung / 100) * 180) / Math.PI, wert(a.hoechstens_grad));
  return wert(a.je_10_grad) ** ((grad - wert(a.bezug_grad)) / 10);
}

/**
 * Lagefaktor der Buche bei Dürre: Neigungsfaktor (kontext.hangneigung) mal dem früheren Merkmalsfaktor, der seit
 * Stand 8 auf 1 steht. Dieser: Zwei Merkmale mit je der Quadratwurzel des Gesamtfaktors, damit beide zusammen
 * höchstens duerre-faktor-exposition-buche ergeben: Hangposition (kuppe) und Einstrahlung (Exposition Süd bis West,
 * randlage oder aufgelichtet; diese zählen zusammen einmal, der Rand wird nicht eigens erhöht). In Extremjahren
 * (kontext.extremjahr) halbiert sich die Differenz zu 1.
 */
export function lagefaktorBuche(kontext = {}) {
  const gesamt = annahme('duerre-faktor-exposition-buche');
  const je = Math.sqrt(gesamt);
  let f = 1;
  if (kontext.kuppe) f *= je;
  if (EINSTRAHLUNG.has(kontext.exposition) || kontext.randlage || kontext.aufgelichtet) f *= je;
  if (kontext.extremjahr) f = 1 + (f - 1) / 2;
  return f * neigungsfaktorBuche(kontext.hangneigung);
}

/** Zusätzliche jährliche Absterbewahrscheinlichkeit eines Baums der Art bei Schadwirkung D. */
export function duerreRate(art, D, kontext = {}, p = null) {
  const P = duerreParameter(p);
  const w = annahme('duerre-artgewichte')[art] ?? 0;
  let f = annahme('duerre-swb-faktoren')[swbKlasse(art, kontext.swb)];
  if (art === 'buche') f *= lagefaktorBuche(kontext);
  return (P.q * D / wert(annahme('vorrat-bezug-nicht-fichte'))) * w * f;
}

/**
 * Dürre-Zuschlag für unterdrückte Bäume (BHD unter grenze·Dq), Spielannahme duerre-unterdrueckte:
 * (Verhältnis Hainich 2016–2022 − 1) × Grundmodellrate der Hainich-Flächen × D ÷ mittleres D 2016–2022.
 */
export function zuschlagUnterdrueckt(D, p = null) {
  const z = annahme('duerre-unterdrueckte');
  const P = duerreParameter(p);
  const mittelD = P.mittelD ?? kalibriert('duerre.mittelD');
  if (!(D > 0) || !(mittelD > 0)) return 0;
  const grund = wert(z.sterberate) / 100 / wert(z.faktor_grundmodell);
  return (wert(z.verhaeltnis) - 1) * grund * (D / mittelD);
}

/** Quadratischer Mitteldurchmesser der verbleibenden Bäume (cm). */
function dq(baeume, rest) {
  let n = 0;
  let s = 0;
  for (const b of baeume) { const r = rest.get(b.id) ?? 0; n += r; s += r * b.bhd * b.bhd; }
  return n > 0 ? Math.sqrt(s / n) : 0;
}

/**
 * @param {object} o  … htiAusloeser: HTI des Sommers, der die Schadwirkung D ausgelöst hat (Vorjahr; für die
 *   Extremjahr-Regel des Lagefaktors), kontext.nutzung: 'bewirtschaftet' schaltet den Zuschlag für unterdrückte
 *   Bäume ab (Herleitung aus ungenutzten Hainich-Flächen)
 */
export function duerreBestand({ baeume, rest, flaeche, D, htiAusloeser = null, kontext = {}, zufall, vol, p = null }) {
  const abgaenge = [];
  if (!(D > 0)) return { abgaenge };
  const ktx = { ...kontext, extremjahr: kontext.extremjahr ?? (htiAusloeser != null && htiAusloeser >= htiExtremSchwelle()) };
  const grenze = annahme('duerre-unterdrueckte').grenze_bhd_zu_dq * dq(baeume, rest);
  const zu = kontext.nutzung === 'bewirtschaftet' ? 0 : zuschlagUnterdrueckt(D, p);
  for (const b of baeume) {
    const r = duerreRate(b.art, D, ktx, p) + (b.bhd < grenze ? zu : 0);
    if (r <= 0) continue;
    const ab = abgang({ baum: b, p: r, flaeche, zufall, rest, ursache: 'duerre', schadform: 'absterben', vol });
    if (ab) abgaenge.push(ab);
  }
  return { abgaenge };
}

/**
 * Zuwachsfaktor je Art für das laufende Jahr (1 = Normaljahr). Nur zusammen mit dem Zuwachsniveau
 * 2002–2012 des Kerns verwenden; das Niveau 2012–2022 enthält die Dürrejahre schon im Mittel.
 */
export function zuwachsfaktor(art, hti) {
  const maxVerlust = -wahl('et-zuwachsanomalie-2019-spanne', 'unten') / 100;
  if (art === 'douglasie') {
    const ref = witterungHistorisch(2022).hti;
    const v = -wert('et-zuwachsanomalie-douglasie-2022') / 100;
    return 1 - Math.min(v, v * hti / ref);
  }
  const ref = witterungHistorisch(2019).hti;
  const mitte = -wert('et-zuwachsanomalie-2019-spanne') / 100;
  return 1 - Math.min(maxVerlust, mitte * hti / ref);
}
