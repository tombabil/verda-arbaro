// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Zusatzmodul: Unterschiede der Wilddichte zwischen Thüringer Regionen nach dem ENETWILD-Raster (Daten CC BY 4.0,
// HERKUNFT.md). Das Raster gibt nur das Verhältnis zum Landesmittel; das Niveau bleibt die Referenzdichte des Moduls.
//
// Standard ist nur das Reh. Beim Schwarzwild nennen die Verfasser die Werte für Deutschland uneinheitlich, beim Reh fehlt
// ihnen eine tragfähige Eichung. Rotwild geht nicht ein: Das Raster kennt die Einstandsgebiete nicht.

import { PARAMETER } from '../../parameter.js';
import D from './regionen.json' with { type: 'json' };

const ARTEN = ['reh', 'schwarz', 'rot'];

/** Schlüssel und Namen aller Regionen. */
export const REGIONEN = Object.fromEntries(Object.entries(D.regionen).map(([k, v]) => [k, v.name]));

/** Rasterwert einer Region: { mittel, unten, oben } in Stück/100 ha und Verhältnis zum Landesmittel. */
export function wilddichteUmland(region, art) {
  if (!(region in D.regionen)) throw new Error(`Wilddichte: unbekannte Region ${region}`);
  if (!ARTEN.includes(art)) throw new Error(`Wilddichte: keine Rasterwerte für ${art}`);
  const [mittel, unten, oben] = D.regionen[region][art];
  return { mittel, unten, oben, verhaeltnis: mittel / D.land[art][0], quelle: D.herkunft.find((h) => h.arten.includes(art)).quelle };
}

/**
 * Umlanddichten für erzeugeRevier({ umland }) oder wildJahr({ umland }): Referenzdichte × Verhältnis der Region.
 * @param {string} region Schlüssel aus REGIONEN
 * @param {{arten?: Array<'reh'|'schwarz'>}} [o] Standard ['reh']
 */
export function umlandDichten(region, o = {}, P = PARAMETER) {
  const aus = {};
  for (const art of o.arten ?? ['reh']) {
    if (art === 'rot') throw new Error('Wilddichte: Rotwild bleibt bei der Dichte der Einstandsgebiete');
    aus[art] = P.arten[art].referenzdichte * wilddichteUmland(region, art).verhaeltnis;
  }
  return aus;
}
