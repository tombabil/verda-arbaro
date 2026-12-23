// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Zahlenzugriff des Wirtschaftsmoduls. Jede Zahl wird über eine Kennung geholt:
//   1. Kennzahl-Kennung, die im Parametersatz (Feld `kennzahl`) gewählt ist  → Herkunft „parametersatz“
//   2. sonst dieselbe Kennung unter den Kennzahlen der Wissensbasis           → Herkunft „kennzahl“
//   3. Spielannahmen (Kennungen `sa-…`) nur aus annahmen.json                  → Herkunft „spielannahme“
// Fehlt eine Kennung, bricht der Zugriff mit einer Meldung ab. Jeder Zugriff wird protokolliert,
// damit sich die Liste der noch nicht in den Parametersatz übernommenen Zahlen erzeugen lässt.

export class FehlendeZahl extends Error {
  constructor(kennung, wo) {
    super(`Wirtschaftsmodul: Zahl „${kennung}“ fehlt (${wo}). Bitte im Parametersatz, in wissen/zahlen/ oder in simulation/wirtschaft/annahmen.json ergänzen.`);
    this.name = 'FehlendeZahl';
    this.kennung = kennung;
  }
}

/**
 * @param {{ parametersatz: object, kennzahlen?: object[], annahmen?: object[], zusatz?: object }} quellen
 *   zusatz: eingeschaltete Zusatzmodule { schaftform?, erntezeit?, kalamitaet? } (zusatz.js); Vorgabe: keines
 */
export function erzeugeZahlen({ parametersatz, kennzahlen = [], annahmen = [], zusatz = {} }) {
  if (!parametersatz || !parametersatz.bloecke) throw new Error('Wirtschaftsmodul: Parametersatz fehlt oder hat kein Feld „bloecke“.');
  const ausSatz = new Map(); // Kennzahl-Kennung → Parameter
  const nachSchluessel = new Map();
  for (const block of Object.values(parametersatz.bloecke)) {
    for (const p of block.parameter || []) {
      if (p.kennzahl) ausSatz.set(p.kennzahl, p);
      nachSchluessel.set(p.schluessel, p);
    }
  }
  const kz = new Map();
  for (const e of kennzahlen) if (e && e.id) kz.set(e.id, e);
  const sa = new Map();
  for (const e of annahmen) if (e && e.id) sa.set(e.id, e);

  const protokoll = new Map(); // Kennung → Herkunft
  // Zwischenspeicher: Die Quellen ändern sich nach dem Erzeugen nicht mehr. Jeder Treffer wird trotzdem
  // protokolliert, damit `protokoll` auch nach einem Zurücksetzen (protokoll.clear()) vollständig bleibt.
  const speicher = new Map(); // Kennung → { e, herkunft }
  const werte = new Map(); // Kennung → Zahlenwert (wert())

  function eintrag(kennung) {
    const s = speicher.get(kennung);
    if (s) {
      protokoll.set(kennung, s.herkunft);
      return s.e;
    }
    const e = suche(kennung);
    speicher.set(kennung, { e, herkunft: e.herkunft });
    return e;
  }

  function suche(kennung) {
    if (kennung.startsWith('sa-')) {
      const e = sa.get(kennung);
      if (!e) throw new FehlendeZahl(kennung, 'annahmen.json');
      protokoll.set(kennung, 'spielannahme');
      return { ...e, herkunft: 'spielannahme' };
    }
    const p = ausSatz.get(kennung);
    if (p) {
      // Tabellen und Modellkoeffizienten stehen nur in der Kennzahl selbst; der Satz liefert den Wert.
      const k = kz.get(kennung) || {};
      protokoll.set(kennung, 'parametersatz');
      return { ...k, ...p, id: kennung, herkunft: 'parametersatz' };
    }
    const k = kz.get(kennung);
    if (k) {
      protokoll.set(kennung, 'kennzahl');
      return { ...k, herkunft: 'kennzahl' };
    }
    throw new FehlendeZahl(kennung, 'weder im Parametersatz noch unter den Kennzahlen');
  }

  /** Zahlenwert; bei reiner Spanne die Mitte (Spielannahme sa-spanne-mitte). */
  function wert(kennung) {
    const w = werte.get(kennung);
    if (w !== undefined) {
      eintrag(kennung);
      if (w.mitte) eintrag('sa-spanne-mitte');
      return w.zahl;
    }
    const e = eintrag(kennung);
    if (typeof e.wert === 'number') {
      werte.set(kennung, { zahl: e.wert, mitte: false });
      return e.wert;
    }
    if (Array.isArray(e.spanne) && e.spanne.length === 2) {
      eintrag('sa-spanne-mitte');
      const zahl = (e.spanne[0] + e.spanne[1]) / 2;
      werte.set(kennung, { zahl, mitte: true });
      return zahl;
    }
    throw new FehlendeZahl(kennung, 'Eintrag ohne Zahlenwert');
  }

  function spanne(kennung) {
    const e = eintrag(kennung);
    if (Array.isArray(e.spanne)) return e.spanne;
    if (typeof e.wert === 'number') return [e.wert, e.wert];
    throw new FehlendeZahl(kennung, 'Eintrag ohne Spanne');
  }

  function hat(kennung) {
    if (kennung.startsWith('sa-')) return sa.has(kennung);
    return ausSatz.has(kennung) || kz.has(kennung);
  }

  /** Parameter direkt über seinen Schlüssel im Parametersatz (nur für Auskünfte). */
  function parameter(schluessel) {
    const p = nachSchluessel.get(schluessel);
    if (!p) throw new FehlendeZahl(schluessel, 'Schlüssel nicht im Parametersatz');
    if (p.kennzahl) protokoll.set(p.kennzahl, 'parametersatz');
    return p;
  }

  /** Ist die Kennung im Parametersatz gewählt? */
  function imSatz(kennung) {
    return ausSatz.has(kennung);
  }

  // Zusatzmodule (simulation/ZUSATZMODULE.md): eingeschaltet, solange hier eingetragen
  let eingeschaltet = { ...zusatz };
  /** Zusatzmodul einer Aufgabe oder null (dann rechnet der eigene Weg). */
  const zusatzmodul = (aufgabe) => eingeschaltet[aufgabe] ?? null;
  /** Ersetzt die Auswahl der Zusatzmodule; ohne Angabe alle aus. */
  const setzeZusatz = (neu = {}) => { eingeschaltet = { ...neu }; };

  return { eintrag, wert, spanne, hat, imSatz, parameter, protokoll, zusatzmodul, setzeZusatz };
}
