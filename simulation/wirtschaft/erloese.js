// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Holzerlöse. Preise je Sortiment (EUR/Fm o. R., Mittel 2022–2024, Bezugsjahr 2024):
//   1. Parametersatz, wenn dort für das Sortiment eine Kennzahl `holzpreis-st-…` gewählt ist,
//   2. sonst die verdichtete Verkaufsauswertung Sachsen-Anhalt (wm-holzverkauf-st-*): Preis je Güte
//      und Stärkegruppe (1a–2a, 2b–3b, 4–6), Industrie- und Energieholz.
// Schwankungen, Kalamitätsabschläge und die Fortschreibung mit dem Preisindex kommen als Faktor von
// außen (`preisFaktor`, Zahl oder Funktion des Postens); das Modul würfelt nicht.

import { artInfo, verkaufstabelle } from './sortierung.js';

export const PREISJAHR = 2024;

/** Stärkegruppe der Preistabelle zu einer RVR-Klasse; Klasse 7 und stärker zählt zu 4–6. */
export function staerkegruppe(tabelle, klasse) {
  const k = ['7', '8'].includes(klasse) ? '6' : klasse;
  const g = Object.entries(tabelle.staerkegruppen).find(([, kl]) => kl.includes(k));
  if (!g) throw new Error(`Wirtschaftsmodul: Stärkeklasse ${klasse} keiner Stärkegruppe zugeordnet.`);
  return g[0];
}

function tabellenpreisStammholz(tabelle, guete, klasse) {
  const gruppen = Object.keys(tabelle.staerkegruppen);
  const gr = staerkegruppe(tabelle, klasse);
  const zeile = tabelle.preis_stammholz[guete] || {};
  if (zeile[gr] != null) return { preis: zeile[gr], ersatz: null };
  // Kein Verkauf dieser Güte in der Stärkegruppe: nächstliegende Stärkegruppe mit Preis.
  const i = gruppen.indexOf(gr);
  for (let d = 1; d < gruppen.length; d++) {
    for (const j of [i - d, i + d]) {
      if (j >= 0 && j < gruppen.length && zeile[gruppen[j]] != null) {
        return { preis: zeile[gruppen[j]], ersatz: `Güte ${guete} ohne Verkauf in ${gr}: Preis aus ${gruppen[j]}` };
      }
    }
  }
  return null;
}

/**
 * Preis eines Sortierpostens in EUR/Fm o. R. mit Herkunft.
 * @returns {{ preis: number, kennung: string, herkunft: string, hinweis: string|null }}
 */
export function preis(zahlen, posten) {
  const tab = artInfo(zahlen, posten.art).preistabelle;
  const tabelle = verkaufstabelle(zahlen, posten.art);
  const tabKennung = `wm-holzverkauf-st-${tab}`;
  if (posten.sortiment === 'stammholz') {
    const id = `holzpreis-st-${tab}-${posten.guete.toLowerCase()}-${posten.klasse}-2022-2024`;
    if (zahlen.imSatz(id)) return { preis: zahlen.wert(id), kennung: id, herkunft: 'parametersatz', hinweis: null };
    const t = tabellenpreisStammholz(tabelle, posten.guete, posten.klasse);
    if (!t) throw new Error(`Wirtschaftsmodul: kein Preis für ${posten.art} ${posten.guete} ${posten.klasse}.`);
    return { preis: t.preis, kennung: tabKennung, herkunft: 'kennzahl', hinweis: t.ersatz };
  }
  if (posten.sortiment === 'industrieholz') {
    const id = `holzpreis-st-${tab}-is-2022-2024`;
    if (zahlen.imSatz(id)) return { preis: zahlen.wert(id), kennung: id, herkunft: 'parametersatz', hinweis: null };
    return { preis: tabelle.preis_industrieholz, kennung: tabKennung, herkunft: 'kennzahl', hinweis: 'Industrieholz lang und kurz' };
  }
  if (posten.sortiment === 'energieholz') {
    const id = `holzpreis-st-${tab}-energieholz-2022-2024`;
    if (zahlen.imSatz(id)) return { preis: zahlen.wert(id), kennung: id, herkunft: 'parametersatz', hinweis: null };
    return { preis: tabelle.preis_energieholz, kennung: tabKennung, herkunft: 'kennzahl', hinweis: 'Energieholz (HSR, BR)' };
  }
  throw new Error(`Wirtschaftsmodul: unbekanntes Sortiment „${posten.sortiment}“.`);
}

/**
 * Erlöse einer Postenliste.
 * @param {object[]} posten Sortierposten (Volumen in Fm o. R., verkaufte Menge)
 * @param {{ zahlen, preisFaktor?: number|((p) => number) }} o
 */
export function erloese(posten, { zahlen, preisFaktor = 1 }) {
  const zeilen = [];
  let summe = 0;
  let volumen = 0;
  for (const p of posten) {
    const pr = preis(zahlen, p);
    const f = typeof preisFaktor === 'function' ? preisFaktor(p) : preisFaktor;
    const betrag = p.volumen * pr.preis * f;
    zeilen.push({ ...p, preis: pr.preis, faktor: f, betrag, kennung: pr.kennung, herkunft: pr.herkunft, hinweis: pr.hinweis });
    summe += betrag;
    volumen += p.volumen;
  }
  return { zeilen, summe, volumen, jeFm: volumen > 0 ? summe / volumen : 0, preisjahr: PREISJAHR };
}

/**
 * Vergleichsfaktor zum Thüringer Mittelerlös (Staatswald 2024): Thüringer Mittel ÷ errechneter Erlös je Fm.
 * Nur Auskunft; das Modul wendet ihn nicht selbst an.
 */
export function kalibrierfaktorThueringen(zahlen, erloesJeFm) {
  return zahlen.wert('th-holzerloes-staatswald-2024') / erloesJeFm;
}
