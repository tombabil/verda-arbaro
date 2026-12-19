// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Öffentliche Schnittstelle des Wildmoduls (Schalenwild und Verbiss, erste Stufe: Zahlenmodell).

import { PARAMETER } from './parameter.js';
import { wildJahr, dichten } from './population.js';
import { verbiss } from './verbiss.js';
import { schaele } from './schaele.js';
import { verbissgutachten } from './gutachten.js';

export { PARAMETER, erzeugeParameter, eintrag, herkunft, zahl, BAUMARTEN, WILDARTEN, ROTWILDGEBIETE } from './parameter.js';
export {
  erzeugeRevier, wildJahr, dichten, austauschanteil, artVorhanden, standardDichte, kapazitaet, kapazitaetsfaktor,
  gleichgewichtsAbschuss,
} from './population.js';
export {
  HOEHENKLASSEN, verbiss, verbissdruck, verbissgewicht, referenzDruck, erreichbarerAnteil, verduennung, zaunWirksamkeit,
  angebotsfaktorAusVerjuengung, fegedruck,
} from './verbiss.js';
export { schaele, schaeldruck, schaelwahrscheinlichkeiten } from './schaele.js';
export { jagdrecht, abschussBestimmung, planart, abschussGliederung, pruefeAbschussplan, wildbret } from './jagd.js';
export { verbissgutachten } from './gutachten.js';

/**
 * Ein Jahr des Wildmoduls: Bestand fortschreiben, dann Verbiss, Schäle und Gutachten aus der
 * Frühjahrsdichte des Jahres berechnen. Gibt alles zurück, was Kern und Wirtschaft brauchen.
 * @param {object} revier aus erzeugeRevier()
 * @param {object} [e] Eingaben: abschuss, abschussGenossenschaft, praedation, umland, stochastisch,
 *   winter, angebotsfaktor, schutz, verjuengung (Kernschicht, nur als Gewicht im Gutachten), stichprobe
 * @param {function} [zufall]
 */
export function jahr(revier, e = {}, zufall = null, P = PARAMETER) {
  const d = dichten(revier); // Frühjahrsdichte: wirkt auf die Verjüngung dieses Jahres
  const v = verbiss({ dichte: d, winter: e.winter, angebotsfaktor: e.angebotsfaktor, schutz: e.schutz }, P);
  const s = schaele({ dichte: d }, P);
  const g = verbissgutachten({ verbiss: v, verjuengung: e.verjuengung, schaele: s, stichprobe: e.stichprobe }, zufall, P);
  const pop = wildJahr(revier, e, zufall, P);
  return { dichte: d, population: pop, verbiss: v, schaele: s, gutachten: g };
}
