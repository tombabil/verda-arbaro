// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Arbeitswetter: ob ein Tageswetter eine Arbeit zulässt (Arbeitsruhe nach Unfallverhütungsvorschriften,
// Befahrbarkeit nach Regen und Frost, Pflanzwetter). Grundlage: wissen/verfahren/arbeitswetter-befahrbarkeit-
// pflanzwetter.md und die Kennzahlen tw-as-*, tw-bef-*, tw-pfl-* in wissen/zahlen/tageswetter-schwellen.json.
// Wo die Wissensbasis keine Zahl hat (forstliche Windschwelle, „mittelstarker“ Regen, Tageslicht), erwartet die
// Abfrage eine Ja/Nein-Angabe des Wettermodells statt einer erfundenen Schwelle.

import { wertVon, spanneVon, kennzahl, spielannahme } from './kalenderdaten.js';

/**
 * Tageswetter, wie es der Kalender versteht (alle Angaben freiwillig; fehlende Angaben gelten als „unbekannt“):
 * @typedef {object} Tageswetter
 * @property {number} [tmin] [tmax] [tmittel] Lufttemperatur °C
 * @property {number} [niederschlag] mm am Tag
 * @property {number} [schneehoehe] cm
 * @property {number} [boeBft] stärkste Böe in Beaufort
 * @property {boolean} [gewitter]
 * @property {boolean} [sichtbehinderung] Nebel, Schneetreiben, starker Regen, Rauch, Dämmerung im Fallbereich
 * @property {boolean} [glatteis] [raureif] [eisanhang] [schneebelag] Kronen- oder Bodenzustand
 * @property {boolean} [starkregen] [schneefall]
 * @property {boolean} [bodenfrost] Oberboden gefroren
 * @property {number} [frosttiefe] cm Bodenfrost
 * @property {number} [saugspannung] cbar im Oberboden (Befahrbarkeit; größer = trockener)
 * @property {number} [einsinktiefe] cm Einsinken der bebänderten Maschine (Rückmeldung aus dem Einsatz)
 * @property {number} [spurtiefe] cm Spurtiefe nach Überfahrt
 * @property {number} [tageSeitRegen] Tage seit dem letzten mittelstarken Niederschlag (Schwelle legt das Wettermodell fest)
 * @property {number} [saugspannung15cm] hPa in 15 cm Tiefe (negativ; Trockentag der Pflanzung)
 * @property {boolean} [trockenperiode] laufende Trockenperiode nach dem Wettermodell
 * @property {boolean} [sonnig] volle Sonne
 * @property {number} [wbi] amtliche Waldbrandgefahrenstufe 1–5
 */

/** Bodenarten der Wartezeiten nach Regen (Kennzahlen tw-bef-wartezeit-*). */
export const BODENARTEN = {
  sand: 'tw-bef-wartezeit-sand',
  lehm_schluff: 'tw-bef-wartezeit-lehm-schluff',
  ton: 'tw-bef-wartezeit-ton',
  braunerde: 'tw-bef-wartezeit-braunerde',
};
const BINDIG = new Set(['lehm_schluff', 'ton']);

const istZahl = (x) => typeof x === 'number' && Number.isFinite(x);
const statusBindung = (id) => (kennzahl(id).status === 'belegt' ? 'wetter' : 'schaetzung');

/**
 * Befahrbarkeit eines Tages für Rücke- und Erntemaschinen.
 * Reihenfolge: tragfähiger Frost oder Schnee → Saugspannung → Wartezeit nach Regen je Bodenart → unbestimmt.
 * @param {Tageswetter} w
 * @param {{ bodenart?: string }} [boden]
 * @returns {{ zustand: 'befahrbar'|'mit_vorsicht'|'gesperrt'|'unbestimmt', gruende: object[] }}
 */
export function befahrbarkeit(w = {}, boden = {}) {
  const gruende = [];
  const abbruchId = 'tw-bef-abbruch-einsinktiefe-th';
  if (istZahl(w.einsinktiefe) && w.einsinktiefe > wertVon(abbruchId)) {
    gruende.push({ art: 'sperre', bindung: 'fachlich', kennung: abbruchId,
      text: `Maschine sinkt trotz Bändern ${w.einsinktiefe} cm ein: Abbruch ab ${wertVon(abbruchId)} cm (Praxis ThüringenForst, keine veröffentlichte Dienstanweisung); auf Frost warten oder Seilkran.` });
    return { zustand: 'gesperrt', gruende };
  }
  const spurId = 'tw-bef-spurtyp3-mindesttiefe';
  if (istZahl(w.spurtiefe) && w.spurtiefe >= wertVon(spurId)) {
    gruende.push({ art: 'hinweis', bindung: statusBindung(spurId), kennung: spurId,
      text: `Spuren ab ${wertVon(spurId)} cm mit Bodenfließen (Spurtyp 3): Arbeit unterbrechen, wenn sie über mehrere Fahrzeuglängen auftreten.` });
  }
  const frostId = 'tw-bef-frost-tiefe-tragfaehig';
  const schneeId = 'tw-bef-schnee-tragfaehig';
  const isoliertId = 'tw-bef-schnee-isoliert-th';
  if (istZahl(w.schneehoehe) && w.schneehoehe >= wertVon(isoliertId) && !(istZahl(w.frosttiefe) && w.frosttiefe >= wertVon(frostId))) {
    gruende.push({ art: 'hinweis', bindung: statusBindung(isoliertId), kennung: isoliertId,
      text: `Ab ${wertVon(isoliertId)} cm Schnee dringt der Frost in aufgeweichten Boden nicht mehr ein.` });
  }
  if (istZahl(w.frosttiefe) && w.frosttiefe >= wertVon(frostId)) {
    gruende.push({ art: 'hinweis', bindung: statusBindung(frostId), kennung: frostId,
      text: `Boden ${w.frosttiefe} cm tief gefroren: tragfähig ab ${wertVon(frostId)} cm.` });
    return { zustand: 'befahrbar', gruende };
  }
  if (istZahl(w.schneehoehe) && w.schneehoehe >= wertVon(schneeId)) {
    gruende.push({ art: 'hinweis', bindung: statusBindung(schneeId), kennung: schneeId,
      text: `${w.schneehoehe} cm Schnee tragen Erntemaschinen (ab ${wertVon(schneeId)} cm).` });
    return { zustand: 'befahrbar', gruende };
  }
  if (istZahl(w.saugspannung)) {
    const trocken = wertVon('tw-bef-saugspannung-trocken');
    const nicht = wertVon('tw-bef-saugspannung-nicht-befahren');
    if (w.saugspannung >= trocken) {
      gruende.push({ art: 'hinweis', bindung: 'schaetzung', kennung: 'tw-bef-saugspannung-trocken', text: `Boden trocken (≥ ${trocken} cbar).` });
      return { zustand: 'befahrbar', gruende };
    }
    if (w.saugspannung < nicht) {
      gruende.push({ art: 'sperre', bindung: 'schaetzung', kennung: 'tw-bef-saugspannung-nicht-befahren',
        text: `Boden zu nass zum Befahren (unter ${nicht} cbar).` });
      return { zustand: 'gesperrt', gruende };
    }
    gruende.push({ art: 'hinweis', bindung: 'schaetzung', kennung: 'tw-bef-saugspannung-feucht',
      text: `Boden feucht (${nicht}–${trocken} cbar): nur mit Vorsicht befahren, Spuren beobachten, Bänder erwägen.` });
    return { zustand: 'mit_vorsicht', gruende };
  }
  const art = boden.bodenart;
  if (istZahl(w.tageSeitRegen) && art) {
    const id = BODENARTEN[art];
    if (!id) throw new Error(`Kalender: unbekannte Bodenart ${art} (erlaubt: ${Object.keys(BODENARTEN).join(', ')})`);
    const warten = wertVon(id);
    if (w.tageSeitRegen < warten) {
      gruende.push({ art: 'sperre', bindung: 'schaetzung', kennung: id,
        text: `Nach mittelstarkem Regen auf ${art.replace('_', '/')} ${warten} Tage warten (erst ${w.tageSeitRegen}).` });
      return { zustand: 'gesperrt', gruende };
    }
    gruende.push({ art: 'hinweis', bindung: 'schaetzung', kennung: id, text: `Wartezeit nach Regen (${warten} Tage) abgelaufen.` });
    return { zustand: 'befahrbar', gruende };
  }
  gruende.push({ art: 'fehlt', bindung: 'schaetzung', kennung: null,
    text: 'Befahrbarkeit unbestimmt: weder Frost, Schnee, Saugspannung noch Regenpause mit Bodenart angegeben. Befahrbare Tage je Monat und Höhenstufe sind nicht belegt.' });
  return { zustand: 'unbestimmt', gruende };
}

/** Prüfregeln je Wettergruppe; jede liefert Gründe (sperre/hinweis/fehlt). */
const REGELN = {
  /** Für jede Arbeit im Freien. */
  alle(w) {
    const g = [];
    if (w.gewitter) {
      g.push({ art: 'sperre', bindung: 'wetter', quelle: 'dguv-2014-information-214-046-sichere-waldarbeiten', kennung: 'tw-as-gewitter-wartezeit-min',
        text: `Gewitter: sicheren Ort aufsuchen; frühestens ${wertVon('tw-as-gewitter-wartezeit-min')} Minuten nach dem letzten Donner weiterarbeiten.` });
    }
    const sa = spielannahme('sa-kalender-wind-alle-arbeit');
    const grenze = spanneVon(sa.wert)[0];
    if (istZahl(w.boeBft) && w.boeBft >= grenze) {
      g.push({ art: 'sperre', bindung: 'spielannahme', kennung: 'sa-kalender-wind-alle-arbeit',
        text: `Sturm (Böen ${w.boeBft} Bft, ab ${grenze} Bft): alle Waldarbeit ruht; danach erst Gefährdung beurteilen.` });
    }
    const sperrId = 'tw-waldsperrung-ab-wbi-stufe-th';
    if (istZahl(w.wbi) && w.wbi >= wertVon(sperrId)) {
      g.push({ art: 'hinweis', bindung: 'recht', kennung: sperrId,
        text: `Waldbrandgefahrenstufe ${w.wbi}: gefährdete Waldgebiete können gesperrt werden.` });
    }
    return g;
  },
  /** Fällarbeiten (VSG 4.3 § 5 Abs. 1). */
  faellen(w) {
    const g = [];
    if (w.sichtbehinderung) {
      g.push({ art: 'sperre', bindung: 'wetter', quelle: 'svlfg-2017-vsg-4-3', kennung: null,
        text: 'Sichtbehinderung im Fallbereich: keine Fällarbeit.' });
    }
    const id = 'tw-as-wind-faellstopp-bft';
    if (istZahl(w.boeBft) && w.boeBft >= wertVon(id)) {
      g.push({ art: 'sperre', bindung: statusBindung(id), kennung: id,
        text: `Starker Wind (Böen ${w.boeBft} Bft): Fällarbeit ruht ab ${wertVon(id)} Bft (Schätzung; keine forstliche Vorschrift nennt eine Zahl).` });
    }
    if (w.glatteis || w.bodenfrost || w.raureif) {
      g.push({ art: 'hinweis', bindung: 'wetter', quelle: 'svlfg-2017-vsg-4-3', kennung: null,
        text: 'Glatteis, gefrorener oder bereifter Boden: nur fällen, wenn ein sicherer Stand gewährleistet ist.' });
    }
    return g;
  },
  /** Bäume besteigen, Leiterarbeit (VSG 4.3 § 7 Abs. 1; DGUV 214-046). */
  besteigen(w) {
    const g = [];
    const id = 'tw-as-wind-faellstopp-bft';
    const gruende = [];
    if (w.sichtbehinderung) gruende.push('Sichtbehinderung');
    if (istZahl(w.boeBft) && w.boeBft >= wertVon(id)) gruende.push(`starker Wind (${w.boeBft} Bft)`);
    for (const [k, t] of [['raureif', 'Raureif'], ['schneebelag', 'Schneebelag'], ['eisanhang', 'Eisanhang'], ['glatteis', 'Glätte'], ['starkregen', 'starker Regen'], ['schneefall', 'Schneefall']]) {
      if (w[k]) gruende.push(t);
    }
    if (gruende.length) {
      g.push({ art: 'sperre', bindung: 'wetter', quelle: 'svlfg-2017-vsg-4-3', kennung: istZahl(w.boeBft) && w.boeBft >= wertVon(id) ? id : null,
        text: `Gefahrbringende Witterung (${gruende.join(', ')}): keine Bäume besteigen, keine Leiterarbeit.` });
    }
    return g;
  },
  /** Befahren mit Rücke- und Erntemaschinen. */
  befahren(w, k) {
    const b = befahrbarkeit(w, k);
    return b.gruende;
  },
  /** Pflanztag (StMELF 2024, LWF-Merkblätter). */
  pflanzen(w, k) {
    const g = [];
    if (w.bodenfrost || (istZahl(w.frosttiefe) && w.frosttiefe > 0)) {
      g.push({ art: 'sperre', bindung: 'fachlich', quelle: 'stmelf-2024-wegweiser-kulturbegruendung', kennung: null,
        text: 'Boden gefroren: nicht pflanzen.' });
    }
    const nassId = 'tw-bef-saugspannung-gesaettigt';
    if (istZahl(w.saugspannung) && w.saugspannung < wertVon(nassId) && BINDIG.has(k.bodenart)) {
      spielannahme('sa-kalender-pflanzen-nass');
      g.push({ art: 'sperre', bindung: 'spielannahme', kennung: 'sa-kalender-pflanzen-nass',
        text: `Bindiger Boden wassergesättigt (unter ${wertVon(nassId)} cbar): Pflanzlöcher verschmieren, nicht pflanzen.` });
    }
    if (w.trockenperiode) {
      g.push({ art: 'sperre', bindung: 'fachlich', quelle: 'stmelf-2024-wegweiser-kulturbegruendung', kennung: null,
        text: 'Laufende Trockenperiode: nicht pflanzen.' });
    }
    const trId = 'tw-pfl-saugspannung-schwelle-trockentag';
    if (istZahl(w.saugspannung15cm) && w.saugspannung15cm < wertVon(trId)) {
      g.push({ art: 'hinweis', bindung: 'wetter', kennung: trId,
        text: `Oberboden trocken (unter ${wertVon(trId)} hPa in 15 cm): mehr Ausfall frischer Pflanzungen.` });
    }
    if (w.sonnig) {
      g.push({ art: 'hinweis', bindung: 'fachlich', kennung: 'tw-pfl-einschlag-entnahme-max',
        text: `Volle Sonne: nur so viele Pflanzen aus dem Einschlag nehmen, wie du in ${wertVon('tw-pfl-einschlag-entnahme-max')} Minuten pflanzt; Wurzeln nie offen liegen lassen.` });
    }
    return g;
  },
  /** Einzeljagd (Ansitz, Pirsch). */
  jagd(w) {
    const g = [];
    if (w.sichtbehinderung) {
      g.push({ art: 'hinweis', bindung: 'wetter', quelle: 'svlfg-2024-vsg-4-4-jagd', kennung: null, text: 'Schlechte Sicht: nur schießen, wenn das Ziel sicher angesprochen ist.' });
    }
    if (w.bodenfrost) {
      g.push({ art: 'hinweis', bindung: 'wetter', quelle: 'svlfg-2024-vsg-4-4-jagd', kennung: null, text: 'Gefrorener Boden: Abprallgefahr.' });
    }
    return g;
  },
  /** Gesellschaftsjagd (VSG 4.4 § 4 Abs. 13). */
  gesellschaftsjagd(w) {
    const g = [];
    if (w.sichtbehinderung) {
      g.push({ art: 'sperre', bindung: 'wetter', quelle: 'svlfg-2024-vsg-4-4-jagd', kennung: null,
        text: 'Schlechte Sicht: der Jagdleiter muss die Jagd einstellen.' });
    }
    if (w.bodenfrost) {
      g.push({ art: 'hinweis', bindung: 'wetter', quelle: 'svlfg-2024-vsg-4-4-jagd', kennung: null, text: 'Gefrorener Boden: Abprallgefahr.' });
    }
    return g;
  },
};

/** Namen der Wettergruppen. */
export const WETTERGRUPPEN = Object.keys(REGELN);

/**
 * Prüft ein Tageswetter für eine Liste von Wettergruppen.
 * @param {string[]} gruppen z. B. ['alle', 'faellen', 'befahren']
 * @param {Tageswetter} wetter
 * @param {{ bodenart?: string }} [kontext]
 * @returns {object[]} Gründe
 */
export function pruefeWetter(gruppen, wetter, kontext = {}) {
  const out = [];
  for (const g of gruppen) {
    const r = REGELN[g];
    if (!r) throw new Error(`Kalender: unbekannte Wettergruppe ${g}`);
    out.push(...r(wetter || {}, kontext || {}));
  }
  return out;
}
