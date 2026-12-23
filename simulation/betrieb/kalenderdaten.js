// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Zahlenzugriff des Arbeitskalenders: Kalendertabelle, Jahreslauf, Tageswetter-Schwellen und Leistungswerte direkt
// aus der Wissensbasis (wissen/zahlen/*.json), dazu die Spielannahmen des Betriebsmoduls (annahmen.json, `sa-…`).
// Jede Zahl, die der Kalender verwendet, wird über eine Kennung geholt; `herkunft()` liefert sie mit Quelle und
// Status zurück, damit Abfragen ihre Zahlen belegen können.

import kalender from '../../wissen/zahlen/jahreslauf-kalender.json' with { type: 'json' };
import jahreslauf from '../../wissen/zahlen/jahreslauf.json' with { type: 'json' };
import tageswetter from '../../wissen/zahlen/tageswetter-schwellen.json' with { type: 'json' };
import verfahrenErnte from '../../wissen/zahlen/verfahren-ernte.json' with { type: 'json' };
import verbissVerjuengung from '../../wissen/zahlen/verbiss-verjuengung.json' with { type: 'json' };
import offenland from '../../wissen/zahlen/offenland-gruenland.json' with { type: 'json' };
import rechtThueringen from '../../wissen/zahlen/recht-thueringen-amtlich.json' with { type: 'json' };
// 22.12.2026 Jagdarbeiten: Bau-, Kontroll- und Vorbereitungszeiten (re-ansitz-*, bw-kanzel-montage, ja-bj-*, go-anstellen-dauer)
import reviereinrichtungen from '../../wissen/zahlen/reviereinrichtungen.json' with { type: 'json' };
import bauwerkeAnlagen from '../../wissen/zahlen/bauwerke-anlagen.json' with { type: 'json' };
import jagdablauf from '../../wissen/zahlen/jagdablauf.json' with { type: 'json' };
import nachrechercheHolzBetrieb from '../../wissen/zahlen/nachrecherche-holz-betrieb.json' with { type: 'json' };
import gesellschaftsjagd from '../../wissen/zahlen/gesellschaftsjagd-organisation.json' with { type: 'json' };
import annahmen from './annahmen.json' with { type: 'json' };

const liste = (d) => (Array.isArray(d) ? d : d.kennzahlen || []);

const DATEIEN = {
  'jahreslauf-kalender.json': kalender,
  'jahreslauf.json': jahreslauf,
  'tageswetter-schwellen.json': tageswetter,
  'verfahren-ernte.json': verfahrenErnte,
  'verbiss-verjuengung.json': verbissVerjuengung,
  'offenland-gruenland.json': offenland,
  'recht-thueringen-amtlich.json': rechtThueringen,
  'reviereinrichtungen.json': reviereinrichtungen,
  'bauwerke-anlagen.json': bauwerkeAnlagen,
  'jagdablauf.json': jagdablauf,
  'nachrecherche-holz-betrieb.json': nachrechercheHolzBetrieb,
  'gesellschaftsjagd-organisation.json': gesellschaftsjagd,
};

const INDEX = new Map();
for (const [datei, inhalt] of Object.entries(DATEIEN)) {
  for (const e of liste(inhalt)) {
    if (!e || !e.id) continue;
    if (INDEX.has(e.id)) throw new Error(`Kalender: Kennung ${e.id} doppelt (${INDEX.get(e.id).datei}, ${datei})`);
    INDEX.set(e.id, { ...e, datei });
  }
}
const ANNAHMEN = new Map(annahmen.map((a) => [a.id, a]));

/** Alle Zeilen der Kalendertabelle (wissen/zahlen/jahreslauf-kalender.json). */
export const KALENDERZEILEN = liste(kalender);

/** Eintrag einer Kennzahl (wirft, wenn die Kennung fehlt). */
export function kennzahl(id) {
  const e = INDEX.get(id);
  if (!e) throw new Error(`Kalender: Kennzahl ${id} fehlt in der Wissensbasis`);
  return e;
}

/** Gibt es die Kennzahl? */
export function gibtEs(id) {
  return INDEX.has(id);
}

/** Spielannahme des Betriebsmoduls (wirft, wenn sie fehlt). */
export function spielannahme(id) {
  const a = ANNAHMEN.get(id);
  if (!a) throw new Error(`Kalender: Spielannahme ${id} fehlt in annahmen.json`);
  return a;
}

/**
 * Zahlenwert einer Kennzahl: `wert`, sonst die Mitte der `spanne` (Spielannahme sa-spanne-mitte).
 * @returns {number}
 */
export function wertVon(id) {
  const e = kennzahl(id);
  if (typeof e.wert === 'number') return e.wert;
  if (Array.isArray(e.spanne) && e.spanne.length === 2) {
    spielannahme('sa-spanne-mitte');
    return (e.spanne[0] + e.spanne[1]) / 2;
  }
  throw new Error(`Kalender: Kennzahl ${id} hat keinen Zahlenwert`);
}

/** Untere und obere Grenze einer Kennzahl ([w, w] bei Einzelwert). */
export function spanneVon(id) {
  const e = kennzahl(id);
  if (Array.isArray(e.spanne) && e.spanne.length === 2) return [e.spanne[0], e.spanne[1]];
  if (typeof e.wert === 'number') return [e.wert, e.wert];
  throw new Error(`Kalender: Kennzahl ${id} hat keinen Zahlenwert`);
}

/** Herkunft einer Kennzahl oder Spielannahme für Abfrageergebnisse. */
export function herkunft(id) {
  if (ANNAHMEN.has(id)) {
    const a = ANNAHMEN.get(id);
    return { kennung: id, wert: a.wert ?? null, status: a.status, quelle: 'annahmen.json (Betriebsmodul)' };
  }
  const e = kennzahl(id);
  const h = { kennung: id, einheit: e.einheit, status: e.status, quelle: e.quelle, datei: e.datei };
  if (e.wert !== undefined) h.wert = e.wert;
  if (e.spanne !== undefined) h.spanne = e.spanne;
  if (e.fundstelle) h.fundstelle = e.fundstelle;
  return h;
}
