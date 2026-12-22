// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Eingang für die Wiederbewaldung aus dem Geländemodul: Erreicht eine Offenfläche dort den Vorwald (C8) oder die
// Stufe „Wald“, meldet jahrNichtwald das Ereignis `wiederbewaldung`. Der Kern übernimmt die Fläche als
// Sukzessionsbestand (sa-sukzession-bestand): ein Bestand ohne Derbholzbäume, dessen Verjüngungsschicht im
// Gleichgewicht unter vollem Licht steht. Die Gehölzdeckung der Offenfläche wird nicht in Stückzahlen umgerechnet,
// weil dafür keine Kennzahl vorliegt; sie wird nur mitgeführt.

import { erzeugeBestand } from './bestand.js';
import { verjuengungInsGleichgewicht } from './schritt.js';
import { annahme } from './zahlen.js';

/**
 * Sukzessionsbestand aus einer Offenfläche.
 * @param {object} o { flaeche (ha, Pflicht), standort (wie bei erzeugeBestand; ansamungHintergrund bestimmt die
 *   Artenmischung), jahr (Kalenderjahr des Übergangs), ereignis (Rückgabe von jahrNichtwald: { gehoelz, ursprung }) }
 * @returns {object} Kern-Bestand mit `sukzession = { jahr, gehoelz, ursprung }`
 */
export function sukzessionsbestand(o = {}) {
  annahme('sa-sukzession-bestand');
  if (!(o.flaeche > 0)) throw new Error('sukzessionsbestand: Fläche fehlt');
  const b = erzeugeBestand({ flaeche: o.flaeche, standort: { ...(o.standort || {}) }, jahr: o.jahr ?? 0 });
  verjuengungInsGleichgewicht(b);
  b.sukzession = { jahr: o.jahr ?? null, gehoelz: o.ereignis?.gehoelz ?? null, ursprung: o.ereignis?.ursprung ?? null };
  return b;
}
