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
// Stand 7: Zaun und Einzelschutz, Förderfristen, Kostenblöcke (kostenbloecke.js)
import verbissVerjuengung from '../../wissen/zahlen/verbiss-verjuengung.json' with { type: 'json' };
import jahreslaufKalender from '../../wissen/zahlen/jahreslauf-kalender.json' with { type: 'json' };
import bauwerkeAnlagen from '../../wissen/zahlen/bauwerke-anlagen.json' with { type: 'json' };
import reviereinrichtungen from '../../wissen/zahlen/reviereinrichtungen.json' with { type: 'json' };
import versicherungRechtsschutz from '../../wissen/zahlen/versicherung-rechtsschutz.json' with { type: 'json' };
import jagdablauf from '../../wissen/zahlen/jagdablauf.json' with { type: 'json' };
import wildJagd from '../../wissen/zahlen/wild-jagd.json' with { type: 'json' };
import wildartenThueringen from '../../wissen/zahlen/wildarten-thueringen.json' with { type: 'json' };
import weidehaltung from '../../wissen/zahlen/weidehaltung-pflichten-kosten.json' with { type: 'json' };
import nebennutzungen from '../../wissen/zahlen/nebennutzungen.json' with { type: 'json' };
// Verzahnung 22.12.2026: Kosten der Offenlandpflege (Kennungen aus PFLEGEVERFAHREN des Geländemoduls)
import offenland from '../../wissen/zahlen/offenland.json' with { type: 'json' };
import offenlandGruenland from '../../wissen/zahlen/offenland-gruenland.json' with { type: 'json' };
import offenlandMagerrasen from '../../wissen/zahlen/offenland-magerrasen.json' with { type: 'json' };
import offenlandGehoelze from '../../wissen/zahlen/offenland-gehoelze-saeume.json' with { type: 'json' };
import offenlandFels from '../../wissen/zahlen/offenland-fels.json' with { type: 'json' };
import wasserLandschaft from '../../wissen/zahlen/wasser-landschaft.json' with { type: 'json' };
import gewaesserStill from '../../wissen/zahlen/gewaesser-still.json' with { type: 'json' };
// Verzahnung 22.12.2026: Nachtrag Ökonomie (Stockpreis Privatwald, Rotwildzaun, Seilkran, Pferd; Präfix nl-)
import nachtragOekonomie from '../../wissen/zahlen/nachtrag-oekonomie-luecken.json' with { type: 'json' };
// Stand 9: Jagdkosten (Drückjagdbock go-bock-kaufpreis, Teilnehmerbeitrag Niederwildjagd tn-teilnehmerbeitrag; jagdkosten.js)
import gesellschaftsjagdOrganisation from '../../wissen/zahlen/gesellschaftsjagd-organisation.json' with { type: 'json' };
import treibjagdNiederwild from '../../wissen/zahlen/treibjagd-niederwild.json' with { type: 'json' };
// Stand 10: Personalkosten großer Betriebe (Testbetriebsnetz, Präfix bt-; personalkosten() in kosten.js)
import betriebOrganisation from '../../wissen/zahlen/betrieb-organisation.json' with { type: 'json' };
// 23.12.2026: Nachrecherche Holz und Betriebswirtschaft (Präfixe nh-, nhb-, nhv-): Erntezeiten und -kosten, Beitragsformel,
// Grundsteuer für Nichtwald, Alterswertfaktoren 2019, Weichlaubholz
import nachrechercheErnte from '../../wissen/zahlen/nachrecherche-holz-ernte.json' with { type: 'json' };
import nachrechercheBetrieb from '../../wissen/zahlen/nachrecherche-holz-betrieb.json' with { type: 'json' };
import nachrechercheBewertung from '../../wissen/zahlen/nachrecherche-holz-bewertung.json' with { type: 'json' };
import nachrechercheVolumen from '../../wissen/zahlen/nachrecherche-holz-volumen.json' with { type: 'json' };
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
  'verbiss-verjuengung.json': verbissVerjuengung,
  'jahreslauf-kalender.json': jahreslaufKalender,
  'bauwerke-anlagen.json': bauwerkeAnlagen,
  'reviereinrichtungen.json': reviereinrichtungen,
  'versicherung-rechtsschutz.json': versicherungRechtsschutz,
  'jagdablauf.json': jagdablauf,
  'wild-jagd.json': wildJagd,
  'wildarten-thueringen.json': wildartenThueringen,
  'weidehaltung-pflichten-kosten.json': weidehaltung,
  'nebennutzungen.json': nebennutzungen,
  'offenland.json': offenland,
  'offenland-gruenland.json': offenlandGruenland,
  'offenland-magerrasen.json': offenlandMagerrasen,
  'offenland-gehoelze-saeume.json': offenlandGehoelze,
  'offenland-fels.json': offenlandFels,
  'wasser-landschaft.json': wasserLandschaft,
  'gewaesser-still.json': gewaesserStill,
  'nachtrag-oekonomie-luecken.json': nachtragOekonomie,
  'gesellschaftsjagd-organisation.json': gesellschaftsjagdOrganisation,
  'treibjagd-niederwild.json': treibjagdNiederwild,
  'betrieb-organisation.json': betriebOrganisation,
  'nachrecherche-holz-ernte.json': nachrechercheErnte,
  'nachrecherche-holz-betrieb.json': nachrechercheBetrieb,
  'nachrecherche-holz-bewertung.json': nachrechercheBewertung,
  'nachrecherche-holz-volumen.json': nachrechercheVolumen,
};

/** Zahlenzugriff mit Parametersatz Thüringen, Kennzahlen und Spielannahmen; `zusatz` siehe zusatz.js (Vorgabe: keines). */
export function standardZahlen({ zusatz = {} } = {}) {
  const kennzahlen = Object.values(KENNZAHLENDATEIEN).flat();
  return erzeugeZahlen({ parametersatz, kennzahlen, annahmen, zusatz });
}

export { parametersatz, annahmen };
