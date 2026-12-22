// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Holzerlöse. Preise je Sortiment (EUR/Fm o. R., Mittel 2022–2024, Bezugsjahr 2024):
//   1. Parametersatz, wenn dort für das Sortiment eine Kennzahl `holzpreis-st-…` gewählt ist,
//   2. sonst die verdichtete Verkaufsauswertung Sachsen-Anhalt (wm-holzverkauf-st-*): Preis je Güte
//      und Stärkegruppe (1a–2a, 2b–3b, 4–6), Industrie- und Energieholz.
// Schwankungen, Kalamitätsabschläge und die Fortschreibung mit dem Preisindex kommen als Faktor von
// außen (`preisFaktor`, Zahl oder Funktion des Postens); das Modul würfelt nicht.

import { artInfo, verkaufstabelle, staerkegruppe } from './sortierung.js';

export { staerkegruppe };

export const PREISJAHR = 2024;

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
    // Stand 8: Die Sortierung erzeugt keine Güte ohne Preis mehr (C/D ohne Absatz werden Raumholz, sa-guete-ohne-stammholzabsatz;
    // A hat in allen Tabellen ohne A-Preis den Güteanteil 0). Ein direkter Aufruf mit einer solchen Güte bleibt ein Fehler.
    if (!t) throw new Error(`Wirtschaftsmodul: kein Preis für ${posten.art} ${posten.guete} ${posten.klasse} (${tabKennung} weist für Güte ${posten.guete} keinen Verkauf aus).`);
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

// ---------------------------------------------------------------- Marktzustand

/** Indexsorte (Erzeugerpreisindex Staatsforsten) je Sortiment und Artengruppe (sa-marktindex-sorten). */
export function indexsorte(zahlen, posten) {
  const z = zahlen.eintrag('sa-marktindex-sorten').wert;
  const tab = artInfo(zahlen, posten.art).preistabelle;
  const zeile = z[posten.sortiment];
  if (!zeile) throw new Error(`Wirtschaftsmodul: keine Indexsorte für Sortiment „${posten.sortiment}“.`);
  const s = zeile[tab] ?? zeile[artInfo(zahlen, posten.art).gruppe];
  if (!s) throw new Error(`Wirtschaftsmodul: keine Indexsorte für ${posten.art} ${posten.sortiment}.`);
  return s;
}

/** Erzeugerpreisindex einer Sorte in einem Jahr (2015 = 100). */
export function preisindex(zahlen, sorte, jahr) {
  if (jahr === 2015) return 100; // Basisjahr des Index
  for (const id of [`holzpreisindex-${sorte}-${jahr}`, `pk-holzpreisindex-${sorte}-${jahr}`]) if (zahlen.hat(id)) return zahlen.wert(id);
  throw new Error(`Wirtschaftsmodul: kein Preisindex ${sorte} für ${jahr} in der Wissensbasis.`);
}

/**
 * Faktor des Marktzustands für einen Posten: Index der Sorte im Marktjahr ÷ mittlerer Index derselben Sorte
 * im Preiszeitraum der Grundpreise (2022–2024). Marktzustand: { jahr } oder { stufe: 'normal' | 'kalamitaet' }
 * (Kalamität = Jahr sa-marktzustand-kalamitaetsjahr) oder eine Zahl (Faktor direkt). Ohne Marktzustand: 1.
 */
export function marktfaktor(zahlen, marktzustand, posten) {
  if (marktzustand == null) return 1;
  if (typeof marktzustand === 'number') return marktzustand;
  let jahr = marktzustand.jahr ?? null;
  if (jahr == null && marktzustand.stufe) {
    if (marktzustand.stufe === 'normal') return 1;
    if (marktzustand.stufe !== 'kalamitaet') throw new Error(`Wirtschaftsmodul: Marktstufe „${marktzustand.stufe}“ unbekannt.`);
    jahr = zahlen.wert('sa-marktzustand-kalamitaetsjahr');
  }
  if (jahr == null) throw new Error('Wirtschaftsmodul: Marktzustand braucht jahr oder stufe.');
  const sorte = indexsorte(zahlen, posten);
  const basis = [2022, 2023, 2024].map((j) => preisindex(zahlen, sorte, j));
  return preisindex(zahlen, sorte, jahr) / (basis.reduce((a, b) => a + b, 0) / basis.length);
}

/**
 * Erlöse einer Postenliste.
 * @param {object[]} posten Sortierposten (Volumen in Fm o. R., verkaufte Menge)
 * @param {{ zahlen, preisFaktor?: number|((p) => number), marktzustand?: object|number }} o
 *   preisFaktor: Schnittstelle von außen (unverändert); marktzustand: zusätzlich, siehe marktfaktor().
 */
export function erloese(posten, { zahlen, preisFaktor = 1, marktzustand = null }) {
  const zeilen = [];
  let summe = 0;
  let volumen = 0;
  for (const p of posten) {
    const pr = preis(zahlen, p);
    const fMarkt = marktfaktor(zahlen, marktzustand, p);
    const f = (typeof preisFaktor === 'function' ? preisFaktor(p) : preisFaktor) * fMarkt;
    const betrag = p.volumen * pr.preis * f;
    zeilen.push({ ...p, preis: pr.preis, faktor: f, marktfaktor: fMarkt, betrag, kennung: pr.kennung, herkunft: pr.herkunft, hinweis: pr.hinweis });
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

// ---------------------------------------------------------------- Stockverkauf (Stand 7)

/**
 * Stockpreis (Holz auf dem Stock, der Käufer erntet selbst; Spielannahme sa-stockverkauf):
 * Wert von außen in EUR/Fm (z. B. Angebot eines Käufers im Spiel) oder, seit der Verzahnung 22.12.2026, das Verhältnis
 * des Privatwald-Erlöses für Selbstwerberholz zum Erlös für selbst aufgearbeitetes Holz (Testbetriebsnetz 2024:
 * 40,7 gegen 68,3 €/m³, nl-tbn-pw-stockpreis-verhaeltnis-2024 = 0,6), angewandt auf den Erlös jedes Postens bei eigener
 * Aufarbeitung. Bis Stand 7: einheitlich 47,9 €/m³ (wm-tbn-pw-gemischt-erloes-selbstwerber-2024, Betriebe mit gemischter
 * führender Baumart).
 * @returns {{ preis: number|null, verhaeltnis: number|null, kennung: string|null, herkunft: string, preisjahr: number|null, kennungen: string[] }}
 */
export function stockpreis(zahlen, vonAussen = null) {
  zahlen.eintrag('sa-stockverkauf');
  if (vonAussen != null) {
    if (!(vonAussen >= 0)) throw new Error(`Wirtschaftsmodul: Stockpreis ${vonAussen} ungültig (EUR/Fm, nicht negativ).`);
    return { preis: vonAussen, verhaeltnis: null, kennung: null, herkunft: 'von_aussen', preisjahr: null, kennungen: [] };
  }
  const id = 'nl-tbn-pw-stockpreis-verhaeltnis-2024';
  const pruef = 'nl-tbn-pw-erloes-selbstwerber-2024';
  zahlen.eintrag(pruef);
  return {
    preis: null, verhaeltnis: zahlen.wert(id), spanne: zahlen.eintrag(id).spanne ?? null, kennung: id,
    herkunft: zahlen.imSatz(id) ? 'parametersatz' : 'kennzahl', preisjahr: Number(zahlen.eintrag(id).bezugsjahr), kennungen: [id, pruef],
  };
}

/**
 * Erlöse beim Stockverkauf: Stockpreis von außen × Postenmenge × Preisfaktor, sonst Verhältnis × Erlös des Postens bei
 * eigener Aufarbeitung (mit Preisfaktor, ohne Marktzustand: kein Index für Stockpreise).
 */
export function stockerloese(posten, { zahlen, stockpreis: vonAussen = null, preisFaktor = 1 }) {
  const sp = stockpreis(zahlen, vonAussen);
  const auf = sp.verhaeltnis != null ? erloese(posten, { zahlen, preisFaktor, marktzustand: null }).zeilen : null;
  const zeilen = [];
  let summe = 0;
  let volumen = 0;
  posten.forEach((p, i) => {
    let betrag;
    let preisJeFm;
    let f;
    if (auf) {
      f = auf[i].faktor;
      preisJeFm = auf[i].preis * sp.verhaeltnis;
      betrag = auf[i].betrag * sp.verhaeltnis;
    } else {
      f = typeof preisFaktor === 'function' ? preisFaktor(p) : preisFaktor;
      preisJeFm = sp.preis;
      betrag = p.volumen * sp.preis * f;
    }
    zeilen.push({ ...p, preis: preisJeFm, faktor: f, marktfaktor: 1, betrag, kennung: sp.kennung ?? 'stockpreis-von-aussen', herkunft: sp.herkunft, hinweis: 'Stockverkauf' });
    summe += betrag;
    volumen += p.volumen;
  });
  return { zeilen, summe, volumen, jeFm: volumen > 0 ? summe / volumen : 0, preisjahr: sp.preisjahr, stockpreis: sp };
}

/**
 * Auskunft zu Stockpreisen in Thüringen (nur Hinweis, das Modul rechnet nicht damit): Brennholz am Lagerplatz des
 * Forstamts (4-m-Abschnitte, Selbstabholung, €/Rm) und die höchstens mögliche Ersparnis bei Selbstwerbung im Bestand;
 * daraus die Untergrenze des Selbstwerberpreises je Rm. Eine Umrechnung in Fm ist für 4-m-Abschnitte nicht belegt.
 */
export function stockpreisAuskunft(zahlen) {
  const ersparnis = zahlen.wert('pk-brennholz-th-selbstwerbung-ersparnis') / 100;
  const zeile = (art, id) => {
    const platz = zahlen.wert(id);
    return { art, lagerplatzJeRm: platz, selbstwerbungMindestensJeRm: platz * (1 - ersparnis), kennung: id };
  };
  return {
    brennholz: [zeile('buche', 'pk-brennholz-th-buche-rm-2026'), zeile('fichte', 'pk-brennholz-th-fichte-rm-2026')],
    ersparnisHoechstens: ersparnis,
    stockpreisTbn: zahlen.wert('wm-tbn-pw-gemischt-erloes-selbstwerber-2024'),
    // Verzahnung 22.12.2026: Privatwald 2024 je Baumartengruppe frei Stock (nl-tbn-pw-erloes-selbstwerber-*), Preisstand 2024
    stockpreisPrivatwald2024: {
      mittel: zahlen.wert('nl-tbn-pw-erloes-selbstwerber-2024'),
      eiche: zahlen.wert('nl-tbn-pw-erloes-selbstwerber-eiche-2024'),
      buche: zahlen.wert('nl-tbn-pw-erloes-selbstwerber-buche-2024'),
      fichteTanne: zahlen.wert('nl-tbn-pw-erloes-selbstwerber-fichte-tanne-2024'),
      kiefer: zahlen.wert('nl-tbn-pw-erloes-selbstwerber-kiefer-2024'),
    },
    stockverkaufsanteilTbn: zahlen.wert('wm-tbn-pw-gemischt-stockverkauf-2024') / 100,
    kennungen: ['pk-brennholz-th-buche-rm-2026', 'pk-brennholz-th-fichte-rm-2026', 'pk-brennholz-th-selbstwerbung-ersparnis', 'wm-tbn-pw-gemischt-erloes-selbstwerber-2024', 'wm-tbn-pw-gemischt-stockverkauf-2024', 'nl-tbn-pw-erloes-selbstwerber-2024', 'nl-tbn-pw-erloes-selbstwerber-eiche-2024', 'nl-tbn-pw-erloes-selbstwerber-buche-2024', 'nl-tbn-pw-erloes-selbstwerber-fichte-tanne-2024', 'nl-tbn-pw-erloes-selbstwerber-kiefer-2024'],
    hinweis: 'Stockpreise werden in Thüringen nicht veröffentlicht. Vergleiche Angebote mehrerer Käufer für dieselbe Partie.',
  };
}
