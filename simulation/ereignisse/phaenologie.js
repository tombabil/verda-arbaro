// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Buchdrucker-Phänologie aus Tageswerten nach PHENIPS (Baier u. a. 2007). Eigener Nachbau der veröffentlichten
// Gleichungen; Schwellen nach wissen/klima-schaeden/buchdrucker-kupferstecher.md, Festwerte in formeln.json:
//  - Schwärm- und Befallsbeginn: Summe der TAGESHÖCHSTTEMPERATUR der Luft über 8,3 °C
//    (buchdrucker-entwicklung-untergrenze) ab 1. April. Schwärmen ab 60,5 Gradtagen
//    (buchdrucker-gradtage-schwaermbeginn), Befall ab 140,3 (buchdrucker-gradtage-befallsbeginn, Gl. A.8), jeweils an
//    einem Tag über der Flugschwelle 16,5 °C (buchdrucker-flugschwelle). Bis zum 23.12.2026 summierte das Modul hier
//    irrtümlich das Tagesmittel; der Befall begann dadurch drei bis vier Wochen zu spät. Im Frühjahr keine
//    Tageslängenbedingung (PHENIPS, RITY-2);
//  - Entwicklung der Brut: Summe der TAGESMITTELTEMPERATUR über 8,3 °C, höchstens bis 38,9 °C
//    (buchdrucker-entwicklung-obergrenze). Drei Rechenwege für die Temperatur der Brut (Option `rinde`):
//      'luft'     Tagesmittel der Luft (Vorgabe; Spielannahme phenips-tageswerte),
//      'bestand'  Rindentemperatur im geschlossenen Bestand (Ogris u. a. 2020, Gl. 1–6),
//      'besonnt'  Rindentemperatur bei Einstrahlung (Baier u. a. 2007, Gl. A.3, A.4), braucht `strahlung`;
//    bei den beiden Rindenwegen sinkt der Zuwachs, wenn das Rindenmaximum über 30,4 °C liegt (Gl. A.5–A.7);
//  - eine Generation braucht 557 Gradtage (buchdrucker-gradtage-generation); Geschwisterbrut ab 50 % davon
//    (buchdrucker-geschwisterbrut-waermesumme);
//  - neue Bruten (Geschwisterbrut, nächste Generation) nur an Tagen über der Flugschwelle und mit mindestens 14,5 h
//    (Bergland, buchdrucker-diapause-tageslaenge) bzw. 15 h Tageslänge (Tiefland,
//    fc-c-buchdrucker-diapause-krit-tageslaenge-tiefland) (Gl. A.10–A.12); Zuordnung zur Höhenstufe ist Spielannahme
//    (diapause-tageslaenge-hoehenstufe);
//  - überwintern kann nur eine Brut mit mindestens 60 % Entwicklung (buchdrucker-ueberwinterung-mindestentwicklung).
// Zählweise: `vollstaendig` zählt fertige Generationen (557 Gradtage), `angelegt` zusätzlich eine begonnene, die
// 60 % erreicht hat (Zählregel mancher Projektionen, buchdrucker-kupferstecher.md), `begonnen` jede begonnene,
// `wirksam` ist die stetige Zahl für die Vermehrung (fertige Generationen + Anteil der letzten begonnenen).

import { wert, annahme, formel } from './kennzahlen.js';

const RAD = Math.PI / 180;

/**
 * Astronomische Tageslänge (h) am Tag `tag` des Jahres (Spielannahme tageslaenge-astronomisch: Breite,
 * Ekliptikschiefe, Horizontkorrektur für Refraktion und Sonnenradius). Ergibt in 51° N am 1. April knapp 12,9 h
 * und 14 h um den 19. April, wie im Wissenseintrag gerechnet.
 */
export function tageslaenge(tag, breite = null) {
  const a = annahme('tageslaenge-astronomisch');
  const phi = (breite ?? a.breitengrad) * RAD;
  const delta = a.ekliptikschiefe * RAD * Math.sin(2 * Math.PI * (a.tagversatz + tag) / a.tage_im_jahr);
  const h0 = a.horizont_grad * RAD;
  const c = (Math.sin(h0) - Math.sin(phi) * Math.sin(delta)) / (Math.cos(phi) * Math.cos(delta));
  if (c <= -1) return 24;
  if (c >= 1) return 0;
  return (2 * Math.acos(c) / RAD) / 15;
}

/** Kritische Tageslänge (h) für die Winterruhe nach Höhenstufe. */
export function diapauseTageslaenge(hoehenstufe = 'planar_kollin') {
  const z = annahme('diapause-tageslaenge-hoehenstufe')[hoehenstufe];
  if (!z) throw new Error(`unbekannte Höhenstufe: ${hoehenstufe}`);
  return wert(z);
}

/** Alle Schwellen der Phänologie aus den Kennzahlen (für Anzeige und Prüfungen). */
export function phaenologieSchwellen() {
  return {
    entwicklungUntergrenze: wert('buchdrucker-entwicklung-untergrenze'),
    entwicklungObergrenze: wert('buchdrucker-entwicklung-obergrenze'),
    flugschwelle: wert('buchdrucker-flugschwelle'),
    gradtageSchwaermen: wert('buchdrucker-gradtage-schwaermbeginn'),
    gradtageBefall: wert('buchdrucker-gradtage-befallsbeginn'),
    gradtageGeneration: wert('buchdrucker-gradtage-generation'),
    geschwisterbrutAnteil: wert('buchdrucker-geschwisterbrut-waermesumme') / 100,
    ueberwinterungAnteil: wert('buchdrucker-ueberwinterung-mindestentwicklung') / 100,
    rechenbeginnTag: annahme('phenips-rechenbeginn'),
  };
}

export const RINDENWEGE = ['luft', 'bestand', 'besonnt'];

/**
 * Wirksame Wärme eines Tages für die Brut (Gradtage).
 * @param {{ tmittel, tmax, strahlung?, strahlungsanteil? }} d °C; strahlung = Tagessumme der Globalstrahlung (MJ/m²),
 *   strahlungsanteil = Anteil, der den Stamm erreicht (0–1; Baier u. a. nennen ihn Global Site Factor)
 */
export function brutwaerme(d, rinde = 'luft', S = phaenologieSchwellen()) {
  if (rinde === 'luft') return Math.max(0, Math.min(d.tmittel, S.entwicklungObergrenze) - S.entwicklungUntergrenze);
  let mittel;
  let max;
  if (rinde === 'besonnt') {
    if (!Number.isFinite(d.strahlung)) throw new Error("Phänologie: rinde 'besonnt' braucht die Strahlung je Tag");
    const f = formel('rinde-besonnt');
    const si = (d.strahlung * (d.strahlungsanteil ?? 1)) / 0.0036; // MJ/m² → Wh/m²
    mittel = f.mittel[0] + f.mittel[1] * si + f.mittel[2] * d.tmittel;
    max = f.max[0] + f.max[1] * si + f.max[2] * d.tmax + f.max[3] * d.tmax * d.tmax;
  } else if (rinde === 'bestand') {
    const f = formel('rinde-bestand');
    const zwei = (g) => f.rinde[g][0] + f.rinde[g][1] * (f.luft[g][0] + f.luft[g][1] * (g === 'mittel' ? d.tmittel : d.tmax));
    mittel = zwei('mittel');
    max = zwei('max');
  } else throw new Error(`unbekannter Rindenweg: ${rinde}`);
  const o = formel('rinde-optimum');
  const abzug = max > o.optimum ? Math.max(0, (o.a + o.b * max) / o.stunden) : 0;
  return Math.max(0, mittel - S.entwicklungUntergrenze - abzug);
}

/**
 * Phänologie eines Jahres an einem Ort.
 * @param {Array<{ tag: number, tmittel: number, tmax?: number, strahlung?: number, tageslaenge?: number }>} tage
 *   Tageswerte, `tag` = Tag im Jahr (1–366), Temperaturen in °C (Luft, Freiland), Strahlung in MJ/m²; fehlt tmax,
 *   gilt tmittel (dann beginnt der Befall deutlich zu spät, Feld `tmaxFehlt`); fehlt tageslaenge, wird sie
 *   astronomisch gerechnet
 * @param {object} [o] { hoehenstufe, offsetK (Temperaturabstand, K), breite, rinde: 'luft'|'bestand'|'besonnt',
 *   strahlungsanteil (nur 'besonnt'; Vorgabe 1 = freier Rand) }
 */
export function buchdruckerPhaenologie(tage, o = {}) {
  if (!Array.isArray(tage) || !tage.length) throw new Error('buchdruckerPhaenologie braucht Tageswerte');
  const S = phaenologieSchwellen();
  const dK = o.offsetK ?? 0;
  const rinde = o.rinde ?? 'luft';
  const lKrit = diapauseTageslaenge(o.hoehenstufe ?? 'planar_kollin');
  const sortiert = [...tage].sort((a, b) => a.tag - b.tag);
  let gdMax = 0; // Summe der Höchsttemperaturen (Schwärm- und Befallsbeginn)
  let gd = 0; // Summe der Tagesmittel (Auskunft)
  let gdBefall = null; // Tagesmittelsumme bis zum Befallsbeginn (für den Gradtagweg in klima.js)
  let schwaermbeginn = null;
  let befallsbeginn = null;
  let diapauseTag = null;
  let fertig = 0; // fertige Generationen
  let laufend = null; // Gradtage der laufenden Generation seit ihrem Beginn (null = keine begonnen)
  let bereit = false; // Jungkäfer fertig, warten auf Flugwetter
  let geschwister = 0;
  let geschwisterOffen = false;
  let langGesehen = false;
  let tmaxFehlt = false;
  const generationsbeginn = [];
  for (const d of sortiert) {
    if (d.tag < S.rechenbeginnTag) continue;
    if (d.tmax == null) tmaxFehlt = true;
    const tm = d.tmittel + dK;
    const tx = (d.tmax ?? d.tmittel) + dK;
    const zuwachs = brutwaerme({ tmittel: tm, tmax: tx, strahlung: d.strahlung, strahlungsanteil: o.strahlungsanteil }, rinde, S);
    gd += Math.max(0, Math.min(tm, S.entwicklungObergrenze) - S.entwicklungUntergrenze);
    const flug = tx > S.flugschwelle;
    const lang = (d.tageslaenge ?? tageslaenge(d.tag, o.breite)) >= lKrit;
    if (lang) langGesehen = true; // kurze Tage zählen erst nach dem Sommer als Beginn der Winterruhe
    if (!lang && langGesehen && diapauseTag == null && befallsbeginn != null) diapauseTag = d.tag;
    if (befallsbeginn == null) {
      gdMax += Math.max(0, tx - S.entwicklungUntergrenze);
      if (schwaermbeginn == null && gdMax >= S.gradtageSchwaermen && flug) schwaermbeginn = d.tag;
      if (schwaermbeginn != null && gdMax >= S.gradtageBefall && flug) {
        befallsbeginn = d.tag;
        gdBefall = gd;
        generationsbeginn.push(d.tag);
        laufend = 0;
        geschwisterOffen = true;
      }
      continue;
    }
    if (bereit) {
      // fertige Jungkäfer: nächste Generation am ersten Flugtag vor der Winterruhe
      if (!lang && langGesehen) { bereit = false; laufend = null; continue; }
      if (!lang) continue;
      if (!flug) continue;
      bereit = false;
      laufend = 0;
      geschwisterOffen = true;
      generationsbeginn.push(d.tag);
      continue;
    }
    if (laufend == null) continue;
    laufend += zuwachs;
    if (geschwisterOffen && laufend >= S.geschwisterbrutAnteil * S.gradtageGeneration && lang && flug) {
      geschwister += 1;
      geschwisterOffen = false;
    }
    if (laufend >= S.gradtageGeneration) {
      fertig += 1;
      const rest = laufend - S.gradtageGeneration;
      // neue Generation nur bei Flugwetter und ausreichender Tageslänge, sonst warten oder überwintern die Jungkäfer
      if (lang && flug) { laufend = rest; geschwisterOffen = true; generationsbeginn.push(d.tag); } else { laufend = null; bereit = lang || !langGesehen; }
    }
  }
  const anteil = laufend == null ? 0 : laufend / S.gradtageGeneration;
  return {
    gradtage: gd, gradtageBefall: gdBefall,
    schwaermbeginn, befallsbeginn, diapauseTag, generationsbeginn,
    generationen: {
      vollstaendig: fertig,
      angelegt: fertig + (anteil >= S.ueberwinterungAnteil ? 1 : 0),
      begonnen: generationsbeginn.length,
      wirksam: fertig + anteil,
    },
    geschwisterbruten: geschwister,
    // überwinternde Brut der letzten begonnenen Generation (≥ 60 % Entwicklung) oder fertige Jungkäfer
    ueberwintertAnteilLetzteBrut: laufend == null ? 1 : (anteil >= S.ueberwinterungAnteil ? 1 : 0),
    tageslaengeKritisch: lKrit,
    rinde, tmaxFehlt,
  };
}
