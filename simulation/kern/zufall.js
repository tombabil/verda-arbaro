// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Reproduzierbarer Zufallszahlengenerator für den Simulationskern.
// Der Kern selbst ruft nie Math.random oder Date auf; jede Zufallsentscheidung
// läuft über eine Funktion, die der Aufrufer übergibt. Diese Datei liefert eine
// einfache, gut verteilte Standardwahl (32-Bit-Generator nach dem bekannten
// "mulberry32"-Verfahren, gemeinfrei veröffentlicht).

/**
 * Erzeugt eine Zufallsfunktion, die bei gleichem Startwert dieselbe Folge liefert.
 * @param {number} startwert ganze Zahl
 * @returns {() => number} Funktion mit Werten in [0, 1)
 */
export function erzeugeZufall(startwert) {
  let a = startwert >>> 0;
  return function zufall() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
