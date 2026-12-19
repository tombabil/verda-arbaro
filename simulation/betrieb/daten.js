// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Zahlenzugriff des Betriebsmoduls. Wie im Wirtschaftsmodul: Parametersatz Thüringen (Vorrang) →
// Kennzahl der Wissensbasis → Spielannahme (`sa-…`, nur aus annahmen.json). Der Zugriff nutzt die
// öffentliche Funktion erzeugeZahlen des Wirtschaftsmoduls mit eigenen Dateien.

import parametersatz from '../parameter/thueringen.json' with { type: 'json' };
import annahmen from './annahmen.json' with { type: 'json' };
import ertragstafeln from '../../wissen/zahlen/ertragstafeln-wachstum.json' with { type: 'json' };
import waldbauvorgaben from '../../wissen/zahlen/waldbauvorgaben-thueringen.json' with { type: 'json' };
import oekonomie from '../../wissen/zahlen/oekonomie.json' with { type: 'json' };
import thueringenforst from '../../wissen/zahlen/thueringenforst-downloads.json' with { type: 'json' };
import betriebsformen from '../../wissen/zahlen/betriebsformen-versicherung-einnahmen.json' with { type: 'json' };
import risikoNebenkosten from '../../wissen/zahlen/risikoraten-nebenkosten.json' with { type: 'json' };
import { erzeugeZahlen } from '../wirtschaft/index.js';

const liste = (d) => (Array.isArray(d) ? d : d.kennzahlen || []);

export const ZAHLEN = erzeugeZahlen({
  parametersatz,
  kennzahlen: [ertragstafeln, waldbauvorgaben, oekonomie, thueringenforst, betriebsformen, risikoNebenkosten].flatMap(liste),
  annahmen,
});

/** Zahlenwert einer Kennung (bei Spanne die Mitte, Spielannahme sa-spanne-mitte). */
export function zahl(kennung) {
  return ZAHLEN.wert(kennung);
}

/** Wert einer Spielannahme des Betriebsmoduls (beliebiger Typ). */
export function annahme(kennung) {
  return ZAHLEN.eintrag(kennung).wert;
}

/** Tabellenreihe [[x, y], …] einer Kennzahl als Map. */
export function reihe(kennung) {
  const e = ZAHLEN.eintrag(kennung);
  if (!Array.isArray(e.reihe)) throw new Error(`Betrieb: Kennzahl ${kennung} hat keine Reihe`);
  return new Map(e.reihe);
}

export const ANNAHMEN = annahmen;
