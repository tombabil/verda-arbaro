// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Verbissgutachten als Auswertung: Leittriebverbiss in Prozent je Baumartengruppe, wie ihn die
// Thüringer Verbiss- und Schälinventur ausweist (pefc-thueringen-2015-waldbericht, Tab. 4.38–4.40),
// mit dem Landesziel „Mischbaumarten unter 25 %“ und den tolerierbaren neuen Schälschäden.
// Das genaue Aufnahmeverfahren (Höhenbereich, Stichprobe) steht nicht in der Wissensbasis;
// Höhenbereich und Gruppenbildung sind Spielannahmen (annahmen.json).

import { PARAMETER } from './parameter.js';
import { HOEHENKLASSEN } from './verbiss.js';

function anteilImBereich([lo, hi], von, bis) {
  const o = Math.max(0, Math.min(bis, hi) - Math.max(von, lo));
  return o / (hi - lo);
}

/**
 * @param {object} o
 * @param {object} o.verbiss Ergebnis von verbiss()
 * @param {object} [o.verjuengung] Verjüngungsschicht des Kerns ({ art: [{ n }, …] }) als Gewichte
 * @param {object} [o.schaele] Ergebnis von schaele()
 * @param {number} [o.stichprobe] Pflanzen je Gruppe; mit `zufall` wird binomial gezogen
 * @param {function} [zufall]
 */
export function verbissgutachten(o, zufall = null, P = PARAMETER) {
  const von = P.gutachten.hoeheVon;
  const bis = P.arten.reh.aeserhoehe;
  const summe = {};
  for (const [art, gruppe] of Object.entries(P.gutachten.gruppen)) {
    const klassen = o.verbiss.arten[art];
    if (!klassen) continue;
    summe[gruppe] ??= { n: 0, v: 0 };
    klassen.forEach((kl, k) => {
      const w = anteilImBereich(HOEHENKLASSEN[k], von, bis) * (o.verjuengung ? (o.verjuengung[art]?.[k]?.n || 0) : 1);
      summe[gruppe].n += w;
      summe[gruppe].v += w * kl.verbiss;
    });
  }
  const gruppen = {};
  for (const [g, s] of Object.entries(summe)) {
    let p = s.n > 0 ? s.v / s.n : null;
    if (p != null && o.stichprobe && zufall) {
      let treffer = 0;
      for (let i = 0; i < o.stichprobe; i++) if (zufall() < p) treffer += 1;
      p = treffer / o.stichprobe;
    }
    gruppen[g] = p == null ? null : 100 * p;
  }
  let mn = 0;
  let mv = 0;
  for (const g of P.gutachten.mischbaumarten) {
    if (!summe[g] || summe[g].n <= 0) continue;
    mn += summe[g].n;
    mv += (gruppen[g] / 100) * summe[g].n;
  }
  const misch = mn > 0 ? (100 * mv) / mn : null;
  const ergebnis = {
    leittriebverbissProzent: gruppen,
    mischbaumartenProzent: misch,
    zielProzent: 100 * P.gutachten.zielMischbaumarten,
    zielErreicht: misch == null ? null : misch < 100 * P.gutachten.zielMischbaumarten,
    hoehenbereich_m: [von, bis],
  };
  if (o.schaele) {
    ergebnis.schaeleNeuProzent = {};
    for (const [art, s] of Object.entries(o.schaele.arten)) {
      if (s.gruppe && !(s.gruppe in ergebnis.schaeleNeuProzent)) {
        ergebnis.schaeleNeuProzent[s.gruppe] = { wert: 100 * s.anteilNeuJeJahr, tolerierbar: 100 * s.toleranz, ueberToleranz: s.ueberToleranz, art };
      }
    }
  }
  return ergebnis;
}
