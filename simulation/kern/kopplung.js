// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Kopplung an die Nachbarmodule, soweit sie Bäume des Bestands verändert:
//  - Schadereignisse (simulation/ereignisse): Abgangslisten anwenden. Die Bäume verlassen den Bestand;
//    je nach Aufarbeitung gehen sie als Schadholz an die Wirtschaft (Rückgabe mit Volumen je Stamm,
//    wie bei einem Eingriff) oder ins Totholz des Bestands.
//  - Wild (simulation/wild): Schäle als Baummerkmal `geschaelt` (Jahr der ersten Schäle).
// Ohne Aufruf dieser Funktionen rechnet der Kern unverändert. Die Lage der Bäume bleibt unberührt.

import { volumen } from './modell.js';

const REST = 1e-12;

function soll(aufarbeiten, ursache, abgang) {
  if (typeof aufarbeiten === 'function') return !!aufarbeiten(ursache, abgang);
  if (aufarbeiten && typeof aufarbeiten === 'object') return !!aufarbeiten[ursache];
  return !!aufarbeiten;
}

/**
 * Wendet eine Abgangsliste des Ereignismoduls an (verändert den Bestand).
 * @param {object} bestand
 * @param {object[]} abgaenge [{ id, n (Stämme/ha), ganz, ursache, schadform }]
 * @param {object} [o]
 * @param {boolean|object|function} [o.aufarbeiten] true/false für alle Ursachen, { ursache: bool } oder
 *   (ursache, abgang) => bool. Aufgearbeitete Bäume sind Schadholz, die übrigen gehen ins Totholz.
 * @returns {{ entfernt: object[], schadholz: object[], totholz: object[], volumen: { schadholz, totholz } }}
 *   Jeder Eintrag ist eine Kopie des Baums mit n = abgegangene Stämme/ha, `volumen` je Stamm (m³, Maße
 *   zum Zeitpunkt des Abgangs), `ursache`, `schadform` und `aufgearbeitet`.
 */
export function wendeAbgaengeAn(bestand, abgaenge, o = {}) {
  const nachId = new Map(bestand.baeume.map((b) => [b.id, b]));
  const weg = new Set();
  const entfernt = [];
  const summe = { schadholz: 0, totholz: 0 };
  for (const a of abgaenge) {
    const b = nachId.get(a.id);
    if (!b || weg.has(a.id)) throw new Error(`wendeAbgaengeAn: Baum ${a.id} ist nicht (mehr) im Bestand`);
    const ganz = a.ganz || b.n - a.n <= REST;
    const n = ganz ? b.n : a.n;
    const v = volumen(b.art, b.bhd, b.hoehe);
    const auf = soll(o.aufarbeiten, a.ursache, a);
    const eintrag = { ...b, n, volumen: v, ursache: a.ursache, schadform: a.schadform ?? null, aufgearbeitet: auf };
    entfernt.push(eintrag);
    if (auf) summe.schadholz += v * n;
    else {
      bestand.totholz[b.art] += v * n;
      summe.totholz += v * n;
    }
    if (ganz) weg.add(b.id);
    else b.n -= n;
  }
  if (weg.size) bestand.baeume = bestand.baeume.filter((b) => !weg.has(b.id));
  return {
    entfernt,
    schadholz: entfernt.filter((e) => e.aufgearbeitet),
    totholz: entfernt.filter((e) => !e.aufgearbeitet),
    volumen: summe,
  };
}

/**
 * Schäle: zieht je Baum mit Wahrscheinlichkeit p, ob er im Jahr neu geschält wird, und setzt dann das
 * Merkmal `geschaelt = jahr`. Bereits geschälte Bäume werden übersprungen (kein Zufallswert). Fehlt das
 * Merkmal, ist der Baum ungeschält. Ein Datensatz mit mehreren Stämmen wird als Ganzes markiert.
 * @param {object} bestand
 * @param {{ id, p }[]} wahrscheinlichkeiten z. B. schaelwahrscheinlichkeiten() des Wildmoduls
 * @param {number} jahr
 * @param {() => number} zufall
 * @returns {number[]} Kennungen der neu geschälten Bäume
 */
export function markiereSchaele(bestand, wahrscheinlichkeiten, jahr, zufall) {
  if (typeof zufall !== 'function') throw new Error('markiereSchaele braucht eine Zufallsfunktion');
  const nachId = new Map(bestand.baeume.map((b) => [b.id, b]));
  const neu = [];
  const liste = [...wahrscheinlichkeiten].filter((w) => w.p > 0).sort((x, y) => x.id - y.id);
  for (const w of liste) {
    const b = nachId.get(w.id);
    if (!b || b.geschaelt != null) continue;
    if (zufall() < w.p) {
      b.geschaelt = jahr;
      neu.push(b.id);
    }
  }
  return neu;
}
