// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Zahlenzugriff für die Teile des Kerns, die nicht aus der Kalibrierung (koeffizienten.json) kommen:
// Mastregel, Kulturen (Pflanzung, Saat), Feinerschließung und Betriebsformen.
//   - Parametersatz Thüringen (simulation/parameter/thueringen.json), Zugriff über den Schlüssel
//   - Spielannahmen des Kerns (Kennungen `sa-…`) nur aus annahmen.json
// Fehlt ein Eintrag, bricht der Zugriff mit einer Meldung ab. Jeder Zugriff wird protokolliert.

import parametersatz from '../parameter/thueringen.json' with { type: 'json' };
import annahmen from './annahmen.json' with { type: 'json' };

const PARAMETER = new Map();
for (const block of Object.values(parametersatz.bloecke)) for (const p of block.parameter) PARAMETER.set(p.schluessel, p);
const ANNAHMEN = new Map(annahmen.map((a) => [a.id, a]));

/** Protokoll der Zugriffe: Schlüssel bzw. Kennung → 'parameter' | 'spielannahme'. */
export const HERKUNFT = new Map();

/** Vollständiger Eintrag eines Parameters (Parametersatz Thüringen) über den Schlüssel. */
export function parameter(schluessel) {
  const p = PARAMETER.get(schluessel);
  if (!p) throw new Error(`Kern: Parameter „${schluessel}“ fehlt im Parametersatz (simulation/parameter/auswahl-thueringen.json)`);
  HERKUNFT.set(schluessel, 'parameter');
  return p;
}

/** Zahlenwert eines Parameters; bei reiner Spanne die Mitte (Spielannahme sa-spanne-mitte). */
export function wert(schluessel) {
  const p = parameter(schluessel);
  if (typeof p.wert === 'number') return p.wert;
  if (Array.isArray(p.spanne)) {
    annahme('sa-spanne-mitte');
    return (p.spanne[0] + p.spanne[1]) / 2;
  }
  throw new Error(`Kern: Parameter „${schluessel}“ hat keinen Zahlenwert`);
}

/** Spanne [von, bis] eines Parameters; ohne Spanne [wert, wert]. */
export function spanne(schluessel) {
  const p = parameter(schluessel);
  if (Array.isArray(p.spanne)) return p.spanne;
  return [p.wert, p.wert];
}

/** Eintrag einer Spielannahme des Kerns. */
export function annahmeEintrag(kennung) {
  const a = ANNAHMEN.get(kennung);
  if (!a) throw new Error(`Kern: Spielannahme „${kennung}“ fehlt in simulation/kern/annahmen.json`);
  HERKUNFT.set(kennung, 'spielannahme');
  return a;
}

/** Wert einer Spielannahme des Kerns (beliebiger Typ). */
export function annahme(kennung) {
  return annahmeEintrag(kennung).wert;
}

export { annahmen as ANNAHMEN };
