// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Schälschäden durch Rotwild (auch Muffelwild, tlt-2023-drs-7-8217-wiwaldi, S. 2).
//   Schäldruck  B = (D_Rot + Σ_{Muffel,Dam} D_a · g_a / g_Rot) / D_Rot,ref
//   Rate        p = 1 − exp(−(−ln(1 − p_ref,Art)) · B)   neu geschälte Bäume je Jahr im BHD-Bereich
// Rückgabe für Kern und Wirtschaftsmodul: Anteil neu geschälter Bäume je Art und BHD-Bereich,
// Folge Fäule und Wertverlust als Anteile. Das Modul verändert keine Bäume.

import { PARAMETER, BAUMARTEN } from './parameter.js';
import { verbissgewicht } from './verbiss.js';

/** Schäldruck relativ zur Rotwild-Referenzdichte. */
export function schaeldruck(dichte, P = PARAMETER) {
  const ref = P.arten.rot.referenzdichte;
  const gr = verbissgewicht('rot', P);
  // Muffel- und Damwild schälen ebenfalls (tlt-2023-drs-7-8217-wiwaldi, S. 2); gewichtet wie im Verbissdruck.
  const weitere = ['muffel', 'dam'].reduce((s, a) => s + (dichte[a] || 0) * (gr > 0 ? verbissgewicht(a, P) / gr : 0), 0);
  return ((dichte.rot || 0) + weitere) / ref;
}

/**
 * Schälschäden je Baumart.
 * @param {object} o { dichte: { rot, muffel }, schutz?: { schwerpunktbejagung } }
 */
export function schaele(o, P = PARAMETER) {
  const B = schaeldruck(o.dichte || {}, P);
  const [von, bis] = P.schaele.bhdBereich;
  const arten = {};
  for (const art of BAUMARTEN) {
    const gruppe = P.schaele.zuordnung[art];
    const faktor = P.schaele.faktor?.[art];
    // Eiche, Kiefer, Lärche: Fichtenrate × Verhältnis der Schälanteile BWI 2022 (sa-schaele-nebenbaumarten)
    const pref = gruppe ? P.schaele.referenz[gruppe] : faktor != null ? 1 - Math.exp(Math.log(1 - P.schaele.referenz.fichte) * faktor) : 0;
    const p = pref > 0 ? 1 - Math.exp(Math.log(1 - pref) * B) : 0;
    arten[art] = {
      gruppe: gruppe || (faktor != null ? 'fichte-bwi-verhaeltnis' : null),
      bhdVon: von,
      bhdBis: bis,
      anteilNeuJeJahr: p,
      toleranz: gruppe ? P.schaele.toleranz[gruppe] : null,
      ueberToleranz: gruppe ? p > P.schaele.toleranz[gruppe] : false,
      folge: { faeuleAnteil: P.schaele.faeuleAnteil, wertverlustAnteil: P.schaele.wertverlustAnteil },
    };
  }
  return { druck: B, arten };
}

/**
 * Wahrscheinlichkeit je Baum, im Jahr neu geschält zu werden (Bäume im Kernformat { id, art, bhd }).
 * Ob ein Baum tatsächlich geschält wird, entscheidet der Aufrufer mit seiner Zufallsfunktion.
 */
export function schaelwahrscheinlichkeiten(baeume, ergebnis) {
  return baeume.map((b) => {
    const a = ergebnis.arten[b.art];
    const imBereich = a && b.bhd >= a.bhdVon && b.bhd < a.bhdBis;
    return { id: b.id, p: imBereich ? a.anteilNeuJeJahr : 0 };
  });
}
