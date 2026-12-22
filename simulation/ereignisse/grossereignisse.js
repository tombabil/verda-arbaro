// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Ereigniskatalog und neue Ereignistypen (Stand 5) nach wissen/ereignisse/ und wissen/klima-schaeden/:
//  - Nassschnee-Großbruch in zwei Formen: Spätfrühjahr (Typ April 1980, Ostthüringen, Hügelland, auch Kiefer)
//    und Frühwinter (Typ Dezember 1981, Thüringer Wald und Schiefergebirge, 400–900 m); gemeinsame Häufigkeit
//    em-grossschnee-haeufigkeit-1946-2025-th (zwei Ereignisse in 80 Jahren, je eines jeder Form);
//  - mittelstarker Sturm (Niklas 2015, Sabine 2020 u. a.): gx-mittelsturm-haeufigkeit-2010-2020-th, Landessumme
//    gx-mittelsturm-spanne-2010-2020-th; Schadbild Einzel- und Nesterwürfe, deshalb als Jahreszuschlag auf die
//    Sturm-Grundlast (sturm.js), deren Erwartungswert gleich bleibt (Spielannahme sturm-grundlast-mittelsturm);
//  - Nonnen-Massenvermehrung an Fichte mit Vorwarnung über Fallenfänge (ereignis-nonne-1994-1996.md);
//  - Spätfrost-Extremjahr (nur Regionsmeldung; Schaden je Bestand bleibt Schnittstelle spaetfrost());
//  - Nachkriegskalamität 1946 als Lehrszenario (kein Zufallsereignis), Immissionsschäden um 1989 als
//    Hintergrundzustand (keine Mechanik).
// Häufigkeiten mit Status Schätzung bleiben im Katalog als solche gekennzeichnet.

import { wert, wahl, spanne, annahme, kennzahl } from './kennzahlen.js';
import { sturmAusMenge } from './sturm.js';
import { abgang, bestandsgroessen } from './hilfen.js';

/** Katalog aller Ereignistypen des Moduls mit Kennungen und Mechanik (für Anzeige, Berater und Prüfungen). */
export function ereigniskatalog() {
  const k = (id) => ({ kennung: id, status: kennzahl(id).status });
  return [
    { id: 'grosssturm', name: 'Großsturm', mechanik: 'zufall', haeufigkeit: k('em-grosssturm-haeufigkeit-1946-2025-th'), ursache: 'sturm' },
    { id: 'mittelsturm', name: 'Mittelstarker Sturm', mechanik: 'zufall', haeufigkeit: k('gx-mittelsturm-haeufigkeit-2010-2020-th'), menge: k('gx-mittelsturm-spanne-2010-2020-th'), ursache: 'sturm' },
    { id: 'nassschnee-fruehjahr', name: 'Nassschnee im Spätfrühjahr (Typ April 1980)', mechanik: 'zufall', haeufigkeit: k('em-grossschnee-haeufigkeit-1946-2025-th'), menge: k('schneebruch-1980-schadholz-th'), ursache: 'schneebruch' },
    { id: 'nassschnee-fruehwinter', name: 'Nassschnee im Frühwinter (Typ Dezember 1981)', mechanik: 'zufall', haeufigkeit: k('em-grossschnee-haeufigkeit-1946-2025-th'), menge: k('schneebruch-1981-schadholz-th-spanne'), ursache: 'schneebruch' },
    { id: 'nonne', name: 'Nonnen-Massenvermehrung an Fichte', mechanik: 'zufall', haeufigkeit: k('nonne-wiederkehr-fichte-th'), menge: k('nonne-1994-frassflaeche-fichte-th'), ursache: 'nonne' },
    { id: 'spaetfrost-extrem', name: 'Spätfrost-Extremjahr', mechanik: 'zufall', haeufigkeit: { kennung: null, status: 'schaetzung', annahme: 'spaetfrost-extremjahr' }, menge: k('spaetfrost-schadflaeche-2020-sn'), ursache: null },
    { id: 'waldbrand', name: 'Waldbrand', mechanik: 'zufall', haeufigkeit: k('rn-waldbrand-je-1000ha-2010-2025-th'), ursache: 'waldbrand' },
    { id: 'nachkrieg-1946', name: 'Nachkriegskalamität 1946 (Lehrszenario)', mechanik: 'szenario', menge: k('gx-1946-sturmwurf-juni-thw'), folge: [k('gx-1946-schadholz-1948-thw'), k('gx-1946-schadflaeche-1954-th')], ursache: 'sturm' },
    { id: 'immissionen-1989', name: 'Immissionsschäden um 1989 (Hintergrund)', mechanik: 'hintergrund', menge: k('gx-ddr-schadflaeche-bez-suhl-1989'), folge: [k('gx-wse-deutlich-th-1992'), k('gx-sulfat-eintrag-thw-1990er')], ursache: null },
  ];
}

// --- Nassschnee-Großbruch ----------------------------------------------------------------------

/**
 * Nassschnee-Großereignis der Region (oder null). Stand 5: die beiden dokumentierten Fälle sind getrennte
 * Ereignistypen mit eigener Lage und Menge (vorher: gleiche Mechanik, nur die Menge verschieden).
 */
export function grossschnee(grad, zufall) {
  if (!(zufall() < wert('em-grossschnee-haeufigkeit-1946-2025-th'))) return null;
  const typen = annahme('nassschnee-typen');
  const ids = Object.keys(typen);
  const id = ids[Math.min(ids.length - 1, Math.floor(zufall() * ids.length))];
  return nassschneeEreignis(id, grad);
}

/** Ereignis eines Nassschnee-Typs; Menge je nach Schwierigkeitsgrad aus der Spanne, sonst der Wert. */
export function nassschneeEreignis(id, grad = { raten: 'wert' }) {
  const t = annahme('nassschnee-typen')[id];
  if (!t) throw new Error(`unbekannter Nassschnee-Typ: ${id}`);
  const mioFm = wahl(t.menge, grad.raten ?? 'wert'); // Mio. fm (Prüfung in test/einheiten.test.js)
  const jeHa = wert(t.je_ha_getroffen);
  const ha = (mioFm * 1e6) / jeHa;
  const holzboden = wert('em-holzboden-th');
  return {
    name: t.name, typ: id, lage: t.lage, monat: t.monat, schadholzMioFm: mioFm, schadholzJeHaGetroffen: jeHa,
    // Anteil an der Fläche, die der Typ treffen kann: ganze Holzbodenfläche (alle Lagen) oder ihr Schneelagen-Anteil
    flaechenanteilGefaehrdet: Math.min(1, ha / (holzboden * (t.lage === 'alle' ? 1 : annahme('schnee-gefaehrdeter-flaechenanteil')))),
  };
}

// --- Mittelstarker Sturm -----------------------------------------------------------------------

/** Mittelstarker Sturm der Region (oder null); Landessumme gleichverteilt in der belegten Spanne. */
export function mittelsturm(grad, zufall) {
  const p = wahl('gx-mittelsturm-haeufigkeit-2010-2020-th', grad.raten);
  if (!(zufall() < p)) return null;
  const [a, b] = spanne('gx-mittelsturm-spanne-2010-2020-th');
  return { name: 'Mittelstarker Sturm', schadholzMioFm: a + (b - a) * zufall() };
}

/**
 * Faktor auf die Sturm-Grundlast in diesem Jahr. Die Grundlast 2020–2025 enthält mittelstarke Stürme (Sabine 2020)
 * schon im Mittel; ihr Erwartungswert wird abgezogen und im Sturmjahr als Zuschlag wieder aufgeschlagen:
 *   f = 1 − E[M]/r + (M_Jahr/r),  E[M] und M als m³ je ha Holzboden, r = rn-wind-je-ha-holzboden-2020-2025-th.
 */
export function grundlastFaktor(grad, ereignis = null) {
  const r = wahl('rn-wind-je-ha-holzboden-2020-2025-th', grad.raten);
  const holzboden = wert('em-holzboden-th');
  const [a, b] = spanne('gx-mittelsturm-spanne-2010-2020-th');
  const erwartet = wahl('gx-mittelsturm-haeufigkeit-2010-2020-th', grad.raten) * ((a + b) / 2) * 1e6 / holzboden;
  const ruhig = Math.max(0, 1 - erwartet / r);
  return ruhig + (ereignis ? (ereignis.schadholzMioFm * 1e6 / holzboden) / r : 0);
}

// --- Nonne ------------------------------------------------------------------------------------

/**
 * Fortschreibung der Nonnenlage der Region. Zustand { phase: null|'warnung'|'frass', jahre }.
 * Start mit 1/nonne-wiederkehr-fichte-th je Jahr; dann Warnjahre (Fallenfänge über nonne-warnschwelle-falter),
 * dann ein Fraßjahr (Spielannahme nonne-ablauf).
 */
export function nonneJahr(zustand, grad, zufall) {
  const a = annahme('nonne-ablauf');
  const z = zustand ?? { phase: null, jahre: 0 };
  if (z.phase === 'warnung') {
    return z.jahre + 1 >= a.warnjahre ? { phase: 'frass', jahre: 0 } : { phase: 'warnung', jahre: z.jahre + 1 };
  }
  if (z.phase === 'frass') {
    return z.jahre + 1 >= a.frassjahre ? { phase: null, jahre: 0 } : { phase: 'frass', jahre: z.jahre + 1 };
  }
  const p = 1 / wert('nonne-wiederkehr-fichte-th');
  return zufall() < p ? { phase: 'warnung', jahre: 0 } : { phase: null, jahre: 0 };
}

/** Ist ein Bestand für die Nonne gefährdet? Fichte fast rein (Mischanteil ≤ 30 %) im gefährdeten Alter. */
export function nonneGefaehrdet(anteile, alter) {
  const fichte = anteile.fichte ?? 0;
  if (fichte < 1 - wert('nonne-gefaehrdete-bestaende-mischanteil-max') / 100) return false;
  const [a0, a1] = spanne('nonne-gefaehrdetes-alter');
  if (alter != null && (alter < a0 || alter > a1)) return false;
  return true;
}

/**
 * Wahrscheinlichkeiten im Fraßjahr für einen gefährdeten Bestand: Fraß (Anteil der Fraßfläche 1994 an der
 * Fichtenfläche, Spielannahme nonne-ablauf.anteil_gefaehrdet) und Kahlfraß innerhalb der Fraßfläche.
 */
export function nonneRaten() {
  const a = annahme('nonne-ablauf');
  const fichtenflaeche = wert('rn-flaeche-fichtengruppe-2022-th') * a.anteil_gefaehrdet;
  return {
    frass: Math.min(1, wert('nonne-1994-frassflaeche-fichte-th') / fichtenflaeche),
    kahlfrassImFrass: wert('nonne-1994-kahlfrass-th') / wert('nonne-1994-frassflaeche-fichte-th'),
  };
}

/**
 * Nonnenfraß in einem Bestand. Im Fraßjahr wird ein gefährdeter Bestand mit nonneRaten().frass befressen; mit
 * kahlfrassImFrass ist es Kahlfraß, und alle Fichten sterben (Totalverlust, ursache 'nonne'). Lichtfraß bleibt ohne
 * Abgang (Zuwachsverlust nicht beziffert). kontext.nonneBekaempft verhindert den Kahlfraß (rechtzeitige
 * Bekämpfung, ereignis-nonne-1994-1996.md).
 */
export function nonneBestand({ baeume, rest, flaeche, lage = null, kontext = {}, zufall, vol }) {
  const abgaenge = [];
  if (!lage || lage.phase !== 'frass') return { abgaenge, frass: false, kahlfrass: false };
  const lebend = baeume.filter((b) => (rest.get(b.id) ?? 0) > 0);
  const { anteile } = bestandsgroessen(lebend);
  const fi = lebend.filter((b) => b.art === 'fichte');
  const alter = fi.length ? fi.reduce((s, b) => s + (b.alter ?? 0), 0) / fi.length : null;
  if (!nonneGefaehrdet(anteile, alter)) return { abgaenge, frass: false, kahlfrass: false };
  const r = nonneRaten();
  if (!(zufall() < r.frass)) return { abgaenge, frass: false, kahlfrass: false };
  const kahl = !kontext.nonneBekaempft && zufall() < r.kahlfrassImFrass;
  if (kahl) {
    for (const b of fi) {
      const ab = abgang({ baum: b, p: 1, flaeche, zufall, rest, ursache: 'nonne', schadform: 'kahlfrass', vol });
      if (ab) abgaenge.push(ab);
    }
  }
  return { abgaenge, frass: true, kahlfrass: kahl };
}

// --- Spätfrost-Extremjahr ---------------------------------------------------------------------

/** Spätfrost-Extremjahr der Region (Typ Sachsen 2020) oder null. Nur Meldung, kein Abgang im Altbestand. */
export function spaetfrostJahr(grad, zufall) {
  if (!(zufall() < annahme('spaetfrost-extremjahr'))) return null;
  return { name: 'Spätfrost-Extremjahr', anteilLaubholz: wert('spaetfrost-anteil-laubholz-2020-sn') / 100, schadflaecheVergleichHa: wert('spaetfrost-schadflaeche-2020-sn') };
}

// --- Lehrszenario 1946 ------------------------------------------------------------------------

/**
 * Nachkriegskalamität als vorgegebenes Ereignis: Sommersturm Juni 1946 (gx-1946-sturmwurf-juni-thw) als
 * grosssturm-Vorgabe für regionJahr; Folgeschäden entstehen über Käfer und eingeschränkte Aufarbeitung im
 * Betriebsmodul. Zum Vergleich die belegten Folgewerte.
 */
export function szenarioNachkrieg() {
  return {
    grosssturm: sturmAusMenge('Sommersturm Juni 1946', wert('gx-1946-sturmwurf-juni-thw')),
    vergleich: { schadholz1948MioFm: wert('gx-1946-schadholz-1948-thw'), kahlflaeche1954Ha: wert('gx-1946-schadflaeche-1954-th') },
  };
}
