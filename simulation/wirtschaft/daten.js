// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Standarddaten: Parametersatz Thüringen, die benötigten Kennzahlendateien der Wissensbasis und die
// Spielannahmen. Die Dateien werden als JSON-Module geladen (Node ab 22 und aktuelle Browser).
// Wer andere Daten nutzen will, ruft erzeugeZahlen() aus zahlen.js direkt auf.

import parametersatz from '../parameter/thueringen.json' with { type: 'json' };
import annahmen from './annahmen.json' with { type: 'json' };
import wirtschaftsmodul from '../../wissen/zahlen/wirtschaftsmodul.json' with { type: 'json' };
import oekonomie from '../../wissen/zahlen/oekonomie.json' with { type: 'json' };
import verfahrenErnte from '../../wissen/zahlen/verfahren-ernte.json' with { type: 'json' };
import alltag from '../../wissen/zahlen/alltag.json' with { type: 'json' };
import thueringenAlltag from '../../wissen/zahlen/thueringen-zahlen-alltag.json' with { type: 'json' };
import preiseKosten from '../../wissen/zahlen/preise-kosten-nachtrag.json' with { type: 'json' };
import risikoNebenkosten from '../../wissen/zahlen/risikoraten-nebenkosten.json' with { type: 'json' };
import einzelbaummodell from '../../wissen/zahlen/einzelbaummodell.json' with { type: 'json' };
import thueringenforst from '../../wissen/zahlen/thueringenforst-downloads.json' with { type: 'json' };
import betriebsformen from '../../wissen/zahlen/betriebsformen-versicherung-einnahmen.json' with { type: 'json' };
import bodenrichtwerte from '../../wissen/zahlen/bodenrichtwerte.json' with { type: 'json' };
import pefcThueringen from '../../wissen/zahlen/pefc-thueringen-2015.json' with { type: 'json' };
import holzerntekosten from '../../wissen/zahlen/holzerntekosten.json' with { type: 'json' };
import { erzeugeZahlen } from './zahlen.js';

export const KENNZAHLENDATEIEN = {
  'wirtschaftsmodul.json': wirtschaftsmodul,
  'oekonomie.json': oekonomie,
  'verfahren-ernte.json': verfahrenErnte,
  'alltag.json': alltag,
  'thueringen-zahlen-alltag.json': thueringenAlltag,
  'preise-kosten-nachtrag.json': preiseKosten,
  'risikoraten-nebenkosten.json': risikoNebenkosten,
  'einzelbaummodell.json': einzelbaummodell,
  'thueringenforst-downloads.json': thueringenforst,
  'betriebsformen-versicherung-einnahmen.json': betriebsformen,
  'bodenrichtwerte.json': bodenrichtwerte,
  'pefc-thueringen-2015.json': pefcThueringen,
  'holzerntekosten.json': holzerntekosten,
};

/** Zahlenzugriff mit Parametersatz Thüringen, Kennzahlen und Spielannahmen. */
export function standardZahlen() {
  const kennzahlen = Object.values(KENNZAHLENDATEIEN).flat();
  return erzeugeZahlen({ parametersatz, kennzahlen, annahmen });
}

export { parametersatz, annahmen };
