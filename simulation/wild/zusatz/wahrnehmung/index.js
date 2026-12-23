// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Zusatzmodul: Bemerkt das Wild den Jäger? Sehen, Hören und Wittern mit Windrichtung, für Ansitz und Pirsch.
//
//   P(bemerkt) = 1 − exp(−(s/d)^n · (Sehen + Hören + Wittern))
//
// Bei Windstille, halber Deckung und einem gehenden Menschen ist die Summe der Sinne 1. Dann ist die Bemerkdistanz im
// Mittel die gemessene Fluchtdistanz der Art. Der Anteil des Witterns folgt aus den gemessenen Fluchtdistanzen mit und
// gegen den Wind (de Boer u. a. 2004). Alles Übrige sind gekennzeichnete Annahmen (annahmen.json).
//
// Die Wahrscheinlichkeit gilt für eine Lage, nicht je Sekunde oder Bild. Ändert sich die Lage, liefert `zuwachs` den
// Anteil, der neu dazukommt.

import { kennwert } from '../../parameter.js';
import SA from './annahmen.json' with { type: 'json' };

const annahme = (id) => {
  const a = SA.annahmen.find((x) => x.id === id);
  if (!a) throw new Error(`Wahrnehmung: unbekannte Annahme ${id}`);
  return a.wert;
};

// Gammafunktion (Lanczos, g = 7), Argument über 0
function gamma(x) {
  if (x < 0.5) return Math.PI / (Math.sin(Math.PI * x) * gamma(1 - x));
  const c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059,
    12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  const t = x + 6.5;
  let s = c[0];
  for (let i = 1; i < 9; i++) s += c[i] / (x - 1 + i);
  return Math.sqrt(2 * Math.PI) * Math.pow(t, x - 0.5) * Math.exp(-t) * s;
}
const streuung = (n) => Math.sqrt(gamma(1 - 2 / n) / gamma(1 - 1 / n) ** 2 - 1); // Variationskoeffizient der Fréchet-Verteilung

function exponentAus(cv) {
  let lo = 2.01;
  let hi = 20;
  for (let i = 0; i < 80; i++) { const n = (lo + hi) / 2; if (streuung(n) > cv) lo = n; else hi = n; }
  return (lo + hi) / 2;
}

const N = exponentAus(kennwert('wd-rot-fluchtdistanz-streuung') / kennwert('rn-rot-fid-fussgaenger'));
const STILL = kennwert('wd-reh-dam-fluchtdistanz-windstill');
const GEGEN = Math.pow(kennwert('wd-reh-dam-fluchtdistanz-gegen-wind') / STILL, N);
const MIT = Math.pow(kennwert('wd-reh-dam-fluchtdistanz-mit-wind') / STILL, N);

/** Grundwerte (nur lesen). */
export const SINNE = {
  exponent: N,
  mittelJeSkala: gamma(1 - 1 / N), // mittlere Bemerkdistanz = s · Γ(1 − 1/n)
  fluchtdistanz: { reh: STILL, dam: STILL, rot: kennwert('rn-rot-fid-fussgaenger'), muffel: kennwert('rn-muffel-fid'), schwarz: kennwert('wd-schwarz-fluchtdistanz-boehmerwald') },
  jagdzeit: 1 + kennwert('wd-rot-fluchtdistanz-jagdzeit') / 100,
  ohneWittern: GEGEN,
  wittern: { still: 1 - GEGEN, mitWind: MIT - GEGEN },
  sehanteil: annahme('za-sinn-sehanteil'),
  windkegel: annahme('za-sinn-windkegel'),
  windVoll: annahme('za-sinn-wind-voll'),
  bewegung: annahme('za-sinn-bewegung'),
  hochsitz: annahme('za-sinn-hochsitz'),
  deckung: annahme('za-sinn-deckung'),
  nacht: annahme('za-sinn-licht'),
  laerm: annahme('za-sinn-laerm'),
  fluchtAnteil: { ...annahme('za-sinn-flucht-anteil'), rot: kennwert('wd-rot-flucht-anteil') / 100, schwarz: kennwert('wd-schwarz-flucht-anteil-boehmerwald') / 100 },
  fluchtStill: annahme('za-sinn-flucht-still'),
  fluchtstrecke: { ...annahme('za-sinn-fluchtstrecke'), rot: kennwert('rn-rot-fluchtstrecke-fussgaenger'), schwarz: kennwert('wd-schwarz-fluchtstrecke-boehmerwald') },
};

const HERKUNFT = {
  reh: ['wd-reh-dam-fluchtdistanz-windstill'], dam: ['wd-reh-dam-fluchtdistanz-windstill'], rot: ['rn-rot-fid-fussgaenger', 'wd-rot-flucht-anteil', 'rn-rot-fluchtstrecke-fussgaenger'],
  muffel: ['rn-muffel-fid'], schwarz: ['wd-schwarz-fluchtdistanz-boehmerwald', 'wd-schwarz-flucht-anteil-boehmerwald', 'wd-schwarz-fluchtstrecke-boehmerwald'],
};

function anteil(x, name, standard) {
  const v = x ?? standard;
  if (!(v >= 0 && v <= 1)) throw new Error(`Wahrnehmung: ${name} muss zwischen 0 und 1 liegen`);
  return v;
}

/**
 * Bemerkt ein Tier den Jäger?
 * @param {'reh'|'rot'|'dam'|'muffel'|'schwarz'} art
 * @param {{x:number, y:number, jagdzeit?:boolean}} tier Lage in m (x nach Osten, y nach Norden); jagdzeit: Wild ist bejagt und scheuer
 * @param {{x:number, y:number, bewegung?:'gehend'|'pirschend'|'still', hochsitz?:boolean}} jaeger Standard: gehend, am Boden
 * @param {{wind?:{aus:number, ms:number}, deckung?:number, licht?:number, laerm?:number}} [umgebung]
 *   wind.aus: Richtung, aus der der Wind kommt, in Grad (0 Nord, 90 Ost); ms: Geschwindigkeit in m/s.
 *   deckung 0–1 (Standard 0,5), licht 0 Nacht bis 1 Tag (Standard 1), laerm 0–1 (Standard 0)
 * @returns {{bemerkt:number, reaktion:{flucht:number, sichern:number, fluchtstreckeM:number}, sinne:{sehen:number, hoeren:number, wittern:number},
 *   leitsinn:string|null, entfernungM:number, windZumTier:number, kennungen:string[], hinweis:string}}
 */
export function wahrnehmung(art, tier, jaeger, umgebung = {}) {
  if (!(art in SINNE.fluchtdistanz)) throw new Error(`Wahrnehmung: unbekannte Wildart ${art}`);
  const dx = tier.x - jaeger.x;
  const dy = tier.y - jaeger.y;
  if (!Number.isFinite(dx) || !Number.isFinite(dy)) throw new Error('Wahrnehmung: Lage von Tier und Jäger fehlt');
  const bewegung = jaeger.bewegung ?? 'gehend';
  if (!(bewegung in SINNE.bewegung)) throw new Error(`Wahrnehmung: unbekannte Bewegung ${bewegung}`);
  const deckung = anteil(umgebung.deckung, 'deckung', 0.5);
  const licht = anteil(umgebung.licht, 'licht', 1);
  const laerm = anteil(umgebung.laerm, 'laerm', 0);
  const ms = umgebung.wind?.ms ?? 0;
  const aus = umgebung.wind?.aus ?? 0;
  if (!(ms >= 0) || !Number.isFinite(aus)) throw new Error('Wahrnehmung: Wind braucht aus (Grad) und ms ab 0');
  const d = Math.max(1, Math.hypot(dx, dy));

  // Windvektor zeigt dorthin, wohin der Wind weht; 1 = genau vom Jäger zum Tier
  const b = aus * Math.PI / 180;
  const zumTier = ms > 0 ? (-Math.sin(b) * dx - Math.cos(b) * dy) / d : 0;
  const u = Math.min(1, ms / SINNE.windVoll);
  const reiz = SINNE.bewegung[bewegung];
  const sehen = SINNE.ohneWittern * SINNE.sehanteil[art] * reiz * (1 - SINNE.deckung * deckung) / (1 - SINNE.deckung * 0.5)
    * (SINNE.nacht + (1 - SINNE.nacht) * licht);
  const hoeren = SINNE.ohneWittern * (1 - SINNE.sehanteil[art]) * reiz * (1 - SINNE.laerm * laerm);
  const wittern = ((1 - u) * SINNE.wittern.still + u * SINNE.wittern.mitWind * Math.pow(Math.max(0, zumTier), SINNE.windkegel))
    * (jaeger.hochsitz ? SINNE.hochsitz : 1);
  const summe = sehen + hoeren + wittern;

  const s = SINNE.fluchtdistanz[art] * (tier.jagdzeit ? SINNE.jagdzeit : 1) / SINNE.mittelJeSkala;
  const bemerkt = 1 - Math.exp(-Math.pow(s / d, SINNE.exponent) * summe);
  const sinne = { sehen: summe > 0 ? sehen / summe : 0, hoeren: summe > 0 ? hoeren / summe : 0, wittern: summe > 0 ? wittern / summe : 0 };
  const leitsinn = summe > 0 ? Object.keys(sinne).reduce((a, k) => (sinne[k] > sinne[a] ? k : a)) : null;
  const flucht = SINNE.fluchtAnteil[art] * (bewegung === 'still' && leitsinn !== 'wittern' ? SINNE.fluchtStill : 1);
  return {
    bemerkt,
    reaktion: { flucht, sichern: 1 - flucht, fluchtstreckeM: SINNE.fluchtstrecke[art] },
    sinne,
    leitsinn,
    entfernungM: d,
    windZumTier: zumTier,
    kennungen: [...HERKUNFT[art], 'wd-reh-dam-fluchtdistanz-mit-wind', 'wd-reh-dam-fluchtdistanz-gegen-wind', 'wd-rot-fluchtdistanz-streuung', ...(tier.jagdzeit ? ['wd-rot-fluchtdistanz-jagdzeit'] : [])],
    hinweis: hinweis(leitsinn, zumTier, u),
  };
}

function hinweis(leitsinn, zumTier, u) {
  if (leitsinn === 'wittern' && zumTier > 0.5 && u > 0) return 'Der Wind trägt deine Witterung zum Wild.';
  if (u > 0 && zumTier < -0.5) return 'Der Wind steht gut: Er weht vom Wild zu dir.';
  if (leitsinn === 'hoeren') return 'Am ehesten hört dich das Wild.';
  return 'Am ehesten sieht dich das Wild.';
}

/** Neu hinzukommende Wahrscheinlichkeit, wenn das Tier bisher nichts bemerkt hat und die Lage von `vorher` auf `jetzt` steigt. */
export function zuwachs(vorher, jetzt) {
  return vorher >= 1 || jetzt <= vorher ? 0 : (jetzt - vorher) / (1 - vorher);
}
