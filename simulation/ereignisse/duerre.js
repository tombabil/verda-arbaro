// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Dürre und Hitze: zusätzliche Sterblichkeit je Art und Standort, Zuwachsfaktor für den Kern.
//
//   D_t = max(0, HTI_{t−1} − θ) + μ·D_{t−1}        Schadwirkung folgt im Folgejahr (Buche reagiert zeitversetzt)
//   p_Baum = q·D_t / V_Bezug · w_Art · f_SWB · f_Exposition
// θ, μ, q: Kalibrierung am Thüringer Trockenheits-Schadholz der Gruppe Buche/sonstiges Laubholz 2020–2025
// und den abgestorbenen Altbuchen 2019; w_Art aus den Thüringer BWI-Teilperioden (Spielannahme duerre-artgewichte).
// Fichte: Trockenschaden läuft über den Buchdrucker (w = 0).

import { wert, wahl, annahme, kalibriert } from './kennzahlen.js';
import { abgang } from './hilfen.js';
import { witterungHistorisch } from './klima.js';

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

/** Zusätzliche jährliche Absterbewahrscheinlichkeit eines Baums der Art bei Schadwirkung D. */
export function duerreRate(art, D, kontext = {}, p = null) {
  const P = duerreParameter(p);
  const w = annahme('duerre-artgewichte')[art] ?? 0;
  let f = annahme('duerre-swb-faktoren')[swbKlasse(art, kontext.swb)];
  if (art === 'buche' && (kontext.exposition === 'sued' || kontext.kuppe || kontext.randlage || kontext.aufgelichtet)) {
    f *= annahme('duerre-faktor-exposition-buche');
  }
  return (P.q * D / wert(annahme('vorrat-bezug-nicht-fichte'))) * w * f;
}

export function duerreBestand({ baeume, rest, flaeche, D, kontext = {}, zufall, vol, p = null }) {
  const abgaenge = [];
  if (!(D > 0)) return { abgaenge };
  for (const b of baeume) {
    const r = duerreRate(b.art, D, kontext, p);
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
