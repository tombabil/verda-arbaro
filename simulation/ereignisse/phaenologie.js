// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Buchdrucker-Phänologie aus Tageswerten (Stand 5), vereinfachtes PHENIPS mit Tagesmitteln statt Stundenwerten
// (Spielannahme phenips-tageswerte). Schwellen nach wissen/klima-schaeden/buchdrucker-kupferstecher.md:
//  - Wärmesumme ab 1. April über 8,3 °C (buchdrucker-entwicklung-untergrenze), höchstens bis 38,9 °C
//    (buchdrucker-entwicklung-obergrenze);
//  - Schwärmbeginn: 60,5 Gradtage (buchdrucker-gradtage-schwaermbeginn) und Tageshöchsttemperatur über der
//    Flugschwelle 16,5 °C (buchdrucker-flugschwelle); Befallsbeginn: 140,3 Gradtage (buchdrucker-gradtage-befallsbeginn)
//    und dieselbe Flugschwelle. Im Frühjahr keine Tageslängenbedingung (PHENIPS, RITY-2; der Faktencheck hat die
//    14-Stunden-Bedingung für den Schwärmflug als Übertragung der Diapauseschwelle eingeordnet);
//  - eine Generation braucht 557 Gradtage (buchdrucker-gradtage-generation); Geschwisterbrut ab 50 % davon
//    (buchdrucker-geschwisterbrut-waermesumme);
//  - neue Bruten nur, solange der Tag mindestens 14,5 h (Bergland, buchdrucker-diapause-tageslaenge) bzw. 15 h
//    (Tiefland, fc-c-buchdrucker-diapause-krit-tageslaenge-tiefland) lang ist; Zuordnung zur Höhenstufe ist
//    Spielannahme (diapause-tageslaenge-hoehenstufe);
//  - überwintern kann nur eine Brut mit mindestens 60 % Entwicklung (buchdrucker-ueberwinterung-mindestentwicklung).
// Zählweise: `vollstaendig` zählt fertige Generationen (557 Gradtage), `angelegt` zusätzlich eine begonnene, die
// 60 % erreicht hat (Zählregel mancher Projektionen, buchdrucker-kupferstecher.md), `wirksam` ist die stetige
// Zahl für die Vermehrung (fertige Generationen + Anteil der letzten begonnenen), wie bisher (Gradtage − 140,3)/557,
// aber mit Diapause. Ein Befall vor dem Schwärmbeginn ist ausgeschlossen.

import { wert, annahme } from './kennzahlen.js';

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

/**
 * Phänologie eines Jahres an einem Ort.
 * @param {Array<{ tag: number, tmittel: number, tmax?: number, tageslaenge?: number }>} tage Tageswerte, `tag` =
 *   Tag im Jahr (1–366), Temperaturen in °C (Luft); fehlt tmax, gilt tmittel; fehlt tageslaenge, wird sie
 *   astronomisch gerechnet
 * @param {object} [o] { hoehenstufe, offsetK (Temperaturabstand, K), breite }
 */
export function buchdruckerPhaenologie(tage, o = {}) {
  if (!Array.isArray(tage) || !tage.length) throw new Error('buchdruckerPhaenologie braucht Tageswerte');
  const S = phaenologieSchwellen();
  const dK = o.offsetK ?? 0;
  const lKrit = diapauseTageslaenge(o.hoehenstufe ?? 'planar_kollin');
  const sortiert = [...tage].sort((a, b) => a.tag - b.tag);
  let gd = 0;
  let schwaermbeginn = null;
  let befallsbeginn = null;
  let diapauseTag = null;
  let fertig = 0; // fertige Generationen
  let laufend = null; // Gradtage der laufenden Generation seit ihrem Beginn (null = keine begonnen)
  let geschwister = 0;
  let geschwisterOffen = false;
  for (const d of sortiert) {
    if (d.tag < S.rechenbeginnTag) continue;
    const tm = d.tmittel + dK;
    const tx = (d.tmax ?? d.tmittel) + dK;
    const zuwachs = Math.max(0, Math.min(tm, S.entwicklungObergrenze) - S.entwicklungUntergrenze);
    gd += zuwachs;
    const flug = tx > S.flugschwelle;
    if (schwaermbeginn == null && gd >= S.gradtageSchwaermen && flug) schwaermbeginn = d.tag;
    const lang = (d.tageslaenge ?? tageslaenge(d.tag, o.breite)) >= lKrit;
    if (!lang && diapauseTag == null && befallsbeginn != null) diapauseTag = d.tag;
    if (befallsbeginn == null) {
      if (schwaermbeginn != null && gd >= S.gradtageBefall && flug && lang) {
        befallsbeginn = d.tag;
        laufend = 0;
        geschwisterOffen = true;
      }
      continue;
    }
    if (laufend == null) continue;
    laufend += zuwachs;
    if (geschwisterOffen && laufend >= S.geschwisterbrutAnteil * S.gradtageGeneration && lang) {
      geschwister += 1;
      geschwisterOffen = false;
    }
    if (laufend >= S.gradtageGeneration) {
      fertig += 1;
      const rest = laufend - S.gradtageGeneration;
      // neue Generation nur bei ausreichender Tageslänge (Winterruhe), sonst überwintern die Jungkäfer
      if (lang) { laufend = rest; geschwisterOffen = true; } else { laufend = null; }
    }
  }
  const anteil = laufend == null ? 0 : laufend / S.gradtageGeneration;
  return {
    gradtage: gd,
    schwaermbeginn, befallsbeginn, diapauseTag,
    generationen: {
      vollstaendig: fertig,
      angelegt: fertig + (anteil >= S.ueberwinterungAnteil ? 1 : 0),
      wirksam: fertig + anteil,
    },
    geschwisterbruten: geschwister,
    // überwinternde Brut der letzten begonnenen Generation (≥ 60 % Entwicklung) oder fertige Jungkäfer
    ueberwintertAnteilLetzteBrut: laufend == null ? 1 : (anteil >= S.ueberwinterungAnteil ? 1 : 0),
    tageslaengeKritisch: lKrit,
  };
}
