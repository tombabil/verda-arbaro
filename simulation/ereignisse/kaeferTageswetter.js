// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Kopplung Tageswetter → Käfer: Generationen je Höhenstufe aus dem Tageswetter des Jahres. In das Witterungsjahr
// kommen nur drei Zahlen (generationenJeStufe); Tageswerte bleiben außerhalb des Spielstands. Mit diesem Feld gilt der
// eigene Käfersatz in kalibrierung-tageswetter.json. Ohne Zusatzmodul zusatz/tageswetter-dwd/ bleibt alles wie bisher.

import { annahme } from './kennzahlen.js';
import { buchdruckerPhaenologie } from './phaenologie.js';
import { witterungHistorisch } from './klima.js';
import { tageswetter, tageswetterVerfuegbar } from './tageswetter.js';

let GENERATIONEN = null;

/** Meldet die Generationen der beobachteten Jahre an (vom Zusatzmodul beim Laden aufgerufen); null meldet ab. */
export function meldeGenerationenAn(tabelle) {
  GENERATIONEN = tabelle;
}

/** Wirksame Generationen einer Höhenstufe: Mittel über schattige bis besonnte, kühlere bis wärmere Lagen. */
export function generationenDerLage(tage, hoehenstufe) {
  const { weg, strahlungsanteil, abstand_k } = annahme('kaefer-tageswetter-rinde');
  let s = 0;
  for (const a of strahlungsanteil) {
    for (const k of abstand_k) s += buchdruckerPhaenologie(tage, { hoehenstufe, rinde: weg, strahlungsanteil: a, offsetK: k }).generationen.wirksam;
  }
  return s / (strahlungsanteil.length * abstand_k.length);
}

/**
 * Ergänzt ein Witterungsjahr um die Generationen je Höhenstufe.
 * @param {object} witterung Witterungsjahr mit `jahr` (erzeugeWitterung oder witterungHistorisch)
 * @param {() => (() => number)} neuerStrom liefert je Aufruf einen neuen Zufallsstrom mit demselben Startwert, damit
 *   das Wetter der Höhenstufen zusammenpasst, z. B. () => erzeugeZufall(startwert)
 * @returns {object} neues Witterungsjahr; ohne Zusatzmodul das unveränderte
 */
export function witterungMitTageswetter(witterung, neuerStrom, o = {}) {
  if (!tageswetterVerfuegbar()) return witterung;
  const g = {};
  for (const [stufe, region] of Object.entries(annahme('tageswetter-stufenregion'))) {
    const tage = o.tage?.[region] ?? tageswetter(witterung.jahr, region, neuerStrom(), { witterung });
    g[stufe] = Math.round(1000 * generationenDerLage(tage, stufe)) / 1000;
  }
  return { ...witterung, generationenJeStufe: g };
}

/** Beobachtetes Witterungsjahr mit Generationen aus gemessenen Tageswerten (1995–2026), sonst ohne. */
export function witterungHistorischTageswetter(jahr) {
  const w = witterungHistorisch(jahr);
  const g = GENERATIONEN?.[jahr];
  return g ? { ...w, generationenJeStufe: { ...g } } : w;
}
