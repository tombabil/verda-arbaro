// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Zusatzmodule des Wirtschaftsmoduls: übernommene fremde Modelle und Daten, jedes in einem eigenen Ordner unter zusatz/
// und nur über eine feste Schnittstelle angesprochen (Übersicht: simulation/ZUSATZMODULE.md). Vorgabe: alle aus. Fehlt ein
// Ordner oder ist das Modul nicht eingeschaltet, rechnet der eigene Weg.
//
//   const zusatz = await ladeZusatzmodule();                         // was vorhanden ist
//   aktiviereZusatzmodule({ zahlen, kern }, zusatz);                 // einschalten; das Volumen bleibt das des Kerns
//   aktiviereZusatzmodule({ zahlen, kern });                         // alles wieder aus

/** Aufgabe → Datei des Zusatzmoduls. */
export const ZUSATZMODULE = {
  schaftform: './zusatz/schaftform-tapes/index.js',
  erntezeit: './zusatz/erntezeit-hepromo/index.js',
  kalamitaet: './zusatz/kalamitaet-woodvaluationde/index.js',
};

/**
 * Lädt die Zusatzmodule, die vorhanden sind. Fehlende werden ausgelassen, nicht gemeldet; prüfen lässt sich das an den
 * Schlüsseln des Ergebnisses.
 * @param {string[]} [aufgaben] Vorgabe: alle
 * @returns {Promise<object>} { schaftform?, erntezeit?, kalamitaet? }
 */
export async function ladeZusatzmodule(aufgaben = Object.keys(ZUSATZMODULE)) {
  const out = {};
  for (const a of aufgaben) {
    if (!ZUSATZMODULE[a]) throw new Error(`Wirtschaftsmodul: unbekanntes Zusatzmodul „${a}“ (erlaubt: ${Object.keys(ZUSATZMODULE).join(', ')}).`);
    try {
      out[a] = await import(ZUSATZMODULE[a]);
    } catch (fehler) {
      // Nur ein fehlender Ordner führt zum Rückfall (Node: ERR_MODULE_NOT_FOUND, Browser: Abruf des Moduls gescheitert).
      if (fehler?.code !== 'ERR_MODULE_NOT_FOUND' && !/(fetch|load|import).*module/i.test(fehler?.message ?? '')) throw fehler;
    }
  }
  return out;
}

/**
 * Schaltet Zusatzmodule ein (oder ohne Angabe alle aus). Die Schaftform verteilt nur das Volumen des Kerns auf den Stamm
 * (schaftFuer); es bleibt bei der Volumenfunktion des Kerns. Seit 23.12.2026: Bis dahin ersetzte das Modul auch das
 * Volumen im Kern. Wird der Kern übergeben, stellt der Aufruf dort die eigene Volumenfunktion her.
 * @param {{ zahlen: object, kern?: { setzeVolumenmodell: Function } }} ziel
 * @param {object} [zusatz] Ergebnis von ladeZusatzmodule() oder ein Teil davon
 */
export function aktiviereZusatzmodule({ zahlen, kern = null }, zusatz = {}) {
  zahlen.setzeZusatz(zusatz);
  if (kern) kern.setzeVolumenmodell(null);
}
