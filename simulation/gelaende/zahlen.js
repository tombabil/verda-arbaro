// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Zahlenzugriff des Geländemoduls. Jede Zahl wird über ihre Kennung geholt, wie im Wirtschaftsmodul:
//   - Kennzahlen der Wissensbasis (wissen/zahlen/*.json)         → Herkunft „kennzahl“
//   - Spielannahmen (Kennungen `sa-…`) nur aus annahmen.json      → Herkunft „spielannahme“
// Fehlt eine Kennung, bricht der Zugriff mit einer Meldung ab. Jeder Zugriff wird protokolliert, damit jedes
// Ergebnis seine Herkunft mitliefern kann.

import standortRelief from '../../wissen/zahlen/standort-relief.json' with { type: 'json' };
import reliefStoerungen from '../../wissen/zahlen/relief-stoerungen.json' with { type: 'json' };
import verfahrenErnte from '../../wissen/zahlen/verfahren-ernte.json' with { type: 'json' };
// Flächenarten neben dem Wald (flaechenarten.js)
import kzOffenland from '../../wissen/zahlen/offenland.json' with { type: 'json' };
import kzOffenlandGruenland from '../../wissen/zahlen/offenland-gruenland.json' with { type: 'json' };
import kzOffenlandMagerrasen from '../../wissen/zahlen/offenland-magerrasen.json' with { type: 'json' };
import kzOffenlandGehoelzeSaeume from '../../wissen/zahlen/offenland-gehoelze-saeume.json' with { type: 'json' };
import kzOffenlandFels from '../../wissen/zahlen/offenland-fels.json' with { type: 'json' };
import kzGewaesserStill from '../../wissen/zahlen/gewaesser-still.json' with { type: 'json' };
import kzGewaesserFeucht from '../../wissen/zahlen/gewaesser-feucht.json' with { type: 'json' };
import kzGewaesserFliess from '../../wissen/zahlen/gewaesser-fliess.json' with { type: 'json' };
import kzWasserLandschaft from '../../wissen/zahlen/wasser-landschaft.json' with { type: 'json' };
import kzWeidetiereArtenBesatz from '../../wissen/zahlen/weidetiere-arten-besatz.json' with { type: 'json' };
import kzVerbissVerjuengung from '../../wissen/zahlen/verbiss-verjuengung.json' with { type: 'json' };
import kzZeigerartenAmphibienReptilien from '../../wissen/zahlen/zeigerarten-amphibien-reptilien.json' with { type: 'json' };
import kzZeigerartenInsekten from '../../wissen/zahlen/zeigerarten-insekten.json' with { type: 'json' };
import kzZeigerartenVoegel from '../../wissen/zahlen/zeigerarten-voegel.json' with { type: 'json' };
import kzZeigerartenFledermaeuseFische from '../../wissen/zahlen/zeigerarten-fledermaeuse-fische.json' with { type: 'json' };
import kzZeigerartenPflanzen from '../../wissen/zahlen/zeigerarten-pflanzen.json' with { type: 'json' };
import annahmenDatei from './annahmen.json' with { type: 'json' };

export const KENNZAHLENDATEIEN = {
  'standort-relief.json': standortRelief,
  'relief-stoerungen.json': reliefStoerungen,
  'verfahren-ernte.json': verfahrenErnte,
  'offenland.json': kzOffenland,
  'offenland-gruenland.json': kzOffenlandGruenland,
  'offenland-magerrasen.json': kzOffenlandMagerrasen,
  'offenland-gehoelze-saeume.json': kzOffenlandGehoelzeSaeume,
  'offenland-fels.json': kzOffenlandFels,
  'gewaesser-still.json': kzGewaesserStill,
  'gewaesser-feucht.json': kzGewaesserFeucht,
  'gewaesser-fliess.json': kzGewaesserFliess,
  'wasser-landschaft.json': kzWasserLandschaft,
  'weidetiere-arten-besatz.json': kzWeidetiereArtenBesatz,
  'verbiss-verjuengung.json': kzVerbissVerjuengung,
  'zeigerarten-amphibien-reptilien.json': kzZeigerartenAmphibienReptilien,
  'zeigerarten-insekten.json': kzZeigerartenInsekten,
  'zeigerarten-voegel.json': kzZeigerartenVoegel,
  'zeigerarten-fledermaeuse-fische.json': kzZeigerartenFledermaeuseFische,
  'zeigerarten-pflanzen.json': kzZeigerartenPflanzen,
};

export const ANNAHMEN = annahmenDatei;

export class FehlendeZahl extends Error {
  constructor(kennung, wo) {
    super(`Geländemodul: Zahl „${kennung}“ fehlt (${wo}). Bitte in wissen/zahlen/ oder in simulation/gelaende/annahmen.json ergänzen.`);
    this.name = 'FehlendeZahl';
    this.kennung = kennung;
  }
}

const KZ = new Map();
for (const liste of Object.values(KENNZAHLENDATEIEN)) for (const e of liste) if (e && e.id) KZ.set(e.id, e);
const SA = new Map();
for (const e of ANNAHMEN) if (e && e.id) SA.set(e.id, e);

/** Protokoll aller Zugriffe: Kennung → 'kennzahl' | 'spielannahme'. */
export const PROTOKOLL = new Map();

/** Vollständiger Eintrag einer Kennzahl oder Spielannahme. */
export function eintrag(kennung) {
  if (kennung.startsWith('sa-')) {
    const e = SA.get(kennung);
    if (!e) throw new FehlendeZahl(kennung, 'annahmen.json');
    PROTOKOLL.set(kennung, 'spielannahme');
    return e;
  }
  const e = KZ.get(kennung);
  if (!e) throw new FehlendeZahl(kennung, 'Kennzahlen der Wissensbasis');
  PROTOKOLL.set(kennung, 'kennzahl');
  return e;
}

/** Zahlenwert; bei reiner Spanne die Mitte (Spielannahme sa-spanne-mitte). */
export function wert(kennung) {
  const e = eintrag(kennung);
  if (typeof e.wert === 'number') return e.wert;
  if (Array.isArray(e.spanne) && e.spanne.length === 2) {
    eintrag('sa-spanne-mitte');
    return (e.spanne[0] + e.spanne[1]) / 2;
  }
  throw new FehlendeZahl(kennung, 'Eintrag ohne Zahlenwert');
}

/** Spanne [von, bis]; ohne Spanne [Wert, Wert]. */
export function spanne(kennung) {
  const e = eintrag(kennung);
  if (Array.isArray(e.spanne) && e.spanne.length === 2) return e.spanne;
  if (typeof e.wert === 'number') return [e.wert, e.wert];
  throw new FehlendeZahl(kennung, 'Eintrag ohne Spanne');
}

/** Wert einer Spielannahme (Zahl, Liste oder Objekt). */
export function annahme(kennung) {
  if (!kennung.startsWith('sa-')) throw new Error(`Spielannahmen tragen die Kennung sa-…: ${kennung}`);
  const e = eintrag(kennung);
  if (!('wert' in e)) throw new FehlendeZahl(kennung, 'Spielannahme ohne Feld „wert“');
  return e.wert;
}

/** Gibt es die Kennung? (ohne Protokoll) */
export function hat(kennung) {
  return kennung.startsWith('sa-') ? SA.has(kennung) : KZ.has(kennung);
}

/** Herkunftsangabe einer Kennung für Ergebnisse: { kennung, art, status, quelle? }. */
export function herkunft(kennung) {
  const e = eintrag(kennung);
  if (kennung.startsWith('sa-')) return { kennung, art: 'spielannahme', status: e.status };
  return { kennung, art: 'kennzahl', status: e.status, quelle: e.quelle };
}
