// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Weitere Ereignisse: Schnee-/Eisbruch, Eschentriebsterben, Spätfrost (nur Schnittstelle).

import { wert, wahl, annahme } from './kennzahlen.js';
import { abgang, begrenze } from './hilfen.js';

const NADEL = new Set(['fichte', 'tanne', 'douglasie', 'kiefer', 'laerche']);

// --- Schneebruch ----------------------------------------------------------------------------
// Grundlast: Thüringer Schnee-/Duftbruchholz je ha Holzboden (2024–2025) als Vorratsanteil, verteilt nach
// Gefährdung der Bäume (Lage 350–900 m, Baumhöhe 6–15 m, h/d-Wert, Nadelholz). Großereignis mit
// em-grossschnee-haeufigkeit (1980, 1981 dokumentiert), Schwere aus einem der beiden Fälle.

/** Liegt der Bestand in der schneebruchgefährdeten Höhenlage? */
export function inSchneelage(kontext = {}) {
  if (kontext.hoeheUeberNN != null) {
    const [a, b] = spanneVon('schneebruch-hoehenlage');
    return kontext.hoeheUeberNN >= a && kontext.hoeheUeberNN <= b;
  }
  return kontext.hoehenstufe === 'submontan' || kontext.hoehenstufe === 'montan';
}

function spanneVon(id) {
  return [wahl(id, 'unten'), wahl(id, 'oben')];
}

/** Relatives Schneebruchgewicht eines Baums (1 = höchste Gefährdung). */
export function schneegewicht(b) {
  const [h0, h1] = spanneVon('schneebruch-gefaehrdete-baumhoehe');
  const fh = b.hoehe >= h0 && b.hoehe <= h1 ? 1 : annahme('schnee-hoehenfaktor-ausserhalb');
  const fa = NADEL.has(b.art) ? 1 : annahme('schnee-artfaktor-laub');
  const hd = (b.hoehe * 100) / b.bhd;
  const fhd = Math.min(1, hd / annahme('schnee-hd-plateau'));
  return fh * fa * fhd;
}

export function grossschnee(grad, zufall) {
  if (!(zufall() < wert('em-grossschnee-haeufigkeit-1946-2025-th'))) return null;
  const faelle = [['Schneebruch April 1980', 'schneebruch-1980-schadholz-th'], ['Schneebruch Dezember 1981', 'schneebruch-1981-schadholz-th']];
  const [name, k] = faelle[Math.min(1, Math.floor(zufall() * 2))];
  const mioFm = wert(k); // Einheit Mio. fm (Prüfung in test/einheiten.test.js)
  // geschädigte Fläche: gleiche Holzmenge je ha wie Kyrill, bezogen auf den gefährdeten Teil des Holzbodens
  const ha = (mioFm * 1e6) / wert('em-kyrill-schadholz-je-ha-schadflaeche-th');
  const holzboden = wert('em-holzboden-th');
  return { name, schadholzMioFm: mioFm, flaechenanteilGefaehrdet: Math.min(1, ha / (holzboden * annahme('schnee-gefaehrdeter-flaechenanteil'))) };
}

export function schneeBestand({ baeume, rest, flaeche, kontext = {}, grossereignis = null, grad, zufall, vol }) {
  const abgaenge = [];
  const fl = inSchneelage(kontext) ? 1 : annahme('schnee-lagefaktor-ausserhalb');
  // Grundlast als Vorratsanteil; das Landesmittel der Baumgewichte ist eine Spielannahme (schnee-gewicht-landesmittel)
  const gm = annahme('schnee-gewicht-landesmittel');
  const anteil = wahl('rn-schnee-je-ha-holzboden-2024-2025-th', grad.raten) / wert(annahme('vorrat-bezug-nicht-fichte'));
  for (const b of baeume) {
    const p = anteil * fl * schneegewicht(b) / gm;
    const ab = abgang({ baum: b, p, flaeche, zufall, rest, ursache: 'schneebruch', schadform: 'bruch', vol });
    if (ab) abgaenge.push(ab);
  }
  let getroffen = false;
  if (grossereignis && inSchneelage(kontext)) {
    let V = 0;
    let M = 0;
    for (const b of baeume) {
      const v = vol(b.art, b.bhd, b.hoehe) * (rest.get(b.id) ?? 0);
      V += v;
      M += v * schneegewicht(b);
    }
    const m = V > 0 ? M / V : 0;
    if (V > 0 && zufall() < begrenze(grossereignis.flaechenanteilGefaehrdet * m / gm, 0, 1)) {
      getroffen = true;
      const verlust = Math.min(1, wert('em-kyrill-schadholz-je-ha-schadflaeche-th') / V);
      for (const b of baeume) {
        const ab = abgang({ baum: b, p: verlust * schneegewicht(b) / m, flaeche, zufall, rest, ursache: 'schneebruch', schadform: 'bruch', vol });
        if (ab) { ab.ereignis = grossereignis.name; abgaenge.push(ab); }
      }
    }
  }
  return { abgaenge, getroffen };
}

// --- Eschentriebsterben ---------------------------------------------------------------------
// Bäume mit baumart === 'esche' (Unterart innerhalb der Artengruppe ALH) brechen mit 4,3 %/a zusammen
// (rn-esche-zusammenbruch-jaehrlich), abzüglich der ALH-Grundsterblichkeit des Kerns; auf vernässten Standorten höher.

export function escheRate(kontext = {}) {
  let r = wert('rn-esche-zusammenbruch-jaehrlich') / 100 - annahme('esche-abzug-grundsterblichkeit');
  if (kontext.vernaesst) r *= annahme('esche-faktor-vernaesst');
  return Math.max(0, r);
}

export function escheBestand({ baeume, rest, flaeche, kontext = {}, zufall, vol }) {
  const abgaenge = [];
  const r = escheRate(kontext);
  for (const b of baeume) {
    if (b.baumart !== 'esche') continue;
    const ab = abgang({ baum: b, p: r, flaeche, zufall, rest, ursache: 'eschentriebsterben', schadform: 'zusammenbruch', vol });
    if (ab) abgaenge.push(ab);
  }
  return { abgaenge };
}

// --- Spätfrost (nur Schnittstelle) ----------------------------------------------------------
// Die Wissensbasis enthält Schadflächen einzelner Jahre (Sachsen 2020: 7.500 ha, 88 % Laubholz), aber keine
// Eintrittswahrscheinlichkeit und keinen Schadanteil je Bestand. Der Aufrufer gibt ein Ereignis vor.

/**
 * @param {object} ereignis { schadanteilLaub, schadanteilNadel } Anteil der Verjüngungspflanzen, die ausfallen (0..1)
 * @returns {{ art: Anteil }} Ausfallanteil je Artengruppe der Verjüngung
 */
export function spaetfrost(ereignis = null) {
  const out = {};
  for (const a of ['buche', 'eiche', 'alh', 'aln', 'fichte', 'tanne', 'douglasie', 'kiefer', 'laerche']) {
    out[a] = ereignis ? begrenze(NADEL.has(a) ? (ereignis.schadanteilNadel ?? 0) : (ereignis.schadanteilLaub ?? 0), 0, 1) : 0;
  }
  return out;
}
