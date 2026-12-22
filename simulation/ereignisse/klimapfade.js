// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Klimapfade als wählbare Rahmenbedingung (Stand 5). Ein Pfad liefert je Jahr eine Änderung der
// Jahresmitteltemperatur und des Sommerniederschlags gegenüber 1991–2020. Der Witterungsgenerator
// (klima.js) verschiebt damit die gezogenen Sommer; über HTI und Generationenzahl wirkt der Pfad auf
// Buchdrucker, Dürre und Waldbrand.
//
//   keiner  beobachtete Sommer ohne Verschiebung (bisheriges Verhalten von Lehrjahre und Realistisch)
//   schwach GERICS RCP2.6, Mittel der 22 Kreismediane (CMIP5)           klp-gerics-<kreis>-rcp26-*
//   mittel  GERICS RCP4.5, Mittel der 22 Kreismediane (CMIP5)           klp-gerics-<kreis>-rcp45-*
//   stark   DWD-Referenz-Ensemble v2026, SSP3-7.0, je Jahrzehnt (CMIP6)  klp-pfad-ssp370-th-*
// Herleitung und Regeln: wissen/geodaten/klimaprojektionen-naturraeume-thueringen.md, Abschnitt „Bedeutung für
// die Simulation“ (Status Schätzung). Zwischen den Ankerpunkten linear, Nullpunkt um 2005 (Mitte 1991–2020).
// Die GERICS-Temperaturen beziehen sich auf 1971–2000 und werden um die beobachtete Erwärmung bis 1991–2020
// vermindert (Spielannahme klimapfad-umrechnung-1971-2000); ihr Niederschlag bleibt auf 1971–2000 bezogen.
// Lage im Ensemble: 'wert' = Mitte, 'oben' = warm und trocken (P85 Temperatur, P15 Niederschlag), 'unten' =
// kühl und feucht. Der Schwierigkeitsgrad wählt die Lage wie bei allen anderen Spannen.

import { KENNZAHLEN, wert, spanne, annahme } from './kennzahlen.js';

export const KLIMAPFADE = ['keiner', 'schwach', 'mittel', 'stark'];

const JAHRZEHNTE = ['2020er', '2030er', '2040er', '2050er', '2060er', '2070er', '2080er'];

/** Kreise mit GERICS-Klimaausblick (aus den Kennungen klp-gerics-<kreis>-rcp26-temp-2036-2065). */
export function gericsKreise() {
  const k = [];
  for (const id of Object.keys(KENNZAHLEN)) {
    const m = id.match(/^klp-gerics-(.+)-rcp26-temp-2036-2065$/);
    if (m) k.push(m[1]);
  }
  return k.sort();
}

function lageWert(id, lage, warmTrocken) {
  // warmTrocken: +1, wenn 'oben' die obere Spannengrenze meint (Temperatur), −1 für Niederschlag
  if (lage === 'wert') return wert(id);
  const [a, b] = spanne(id);
  const oben = (lage === 'oben') === (warmTrocken > 0);
  return oben ? b : a;
}

function kreismittel(rcp, groesse, zeitraum, lage, warmTrocken) {
  const kreise = gericsKreise();
  if (!kreise.length) throw new Error('keine GERICS-Kreiswerte in kennzahlen.json');
  let s = 0;
  for (const k of kreise) s += lageWert(`klp-gerics-${k}-${rcp}-${groesse}-${zeitraum}`, lage, warmTrocken);
  return s / kreise.length;
}

/** Stützpunkte [jahr, Wert] eines Pfads für Temperatur (K) und Sommerniederschlag (%), gegenüber 1991–2020. */
export function stuetzpunkte(pfad, lage = 'wert') {
  const j0 = annahme('klimapfad-nullpunkt');
  if (pfad === 'keiner') return { temperatur: [[j0, 0]], niederschlagSommer: [[j0, 0]] };
  if (pfad === 'stark') {
    const t = JAHRZEHNTE.map((d, i) => [2025 + 10 * i, lageWert(`klp-pfad-ssp370-th-temp-jahr-${d}`, lage, +1)]);
    const roh = JAHRZEHNTE.map((d) => lageWert(`klp-pfad-ssp370-th-niederschlag-sommer-${d}`, lage, -1));
    // Glättung über drei Jahrzehnte (Spielannahme klimapfad-niederschlag-glaettung); am Rand über zwei
    const n = roh.map((_, i) => {
      const f = roh.slice(Math.max(0, i - 1), i + 2);
      return [2025 + 10 * i, f.reduce((x, y) => x + y, 0) / f.length];
    });
    return { temperatur: [[j0, 0], ...t], niederschlagSommer: [[j0, 0], ...n] };
  }
  const rcp = { schwach: 'rcp26', mittel: 'rcp45' }[pfad];
  if (!rcp) throw new Error(`unbekannter Klimapfad: ${pfad}`);
  const dU = annahme('klimapfad-umrechnung-1971-2000');
  const t1 = kreismittel(rcp, 'temp', '2036-2065', lage, +1) - dU;
  const t2 = kreismittel(rcp, 'temp', '2069-2098', lage, +1) - dU;
  const n2 = kreismittel(rcp, 'nieder-sommer', '2069-2098', lage, -1);
  return { temperatur: [[j0, 0], [2050.5, t1], [2083.5, t2]], niederschlagSommer: [[j0, 0], [2083.5, n2]] };
}

function interpoliere(punkte, jahr, fortschreibung) {
  if (jahr <= punkte[0][0]) return punkte[0][1];
  for (let i = 1; i < punkte.length; i++) {
    const [x0, y0] = punkte[i - 1];
    const [x1, y1] = punkte[i];
    if (jahr <= x1) return y0 + (y1 - y0) * (jahr - x0) / (x1 - x0);
  }
  // nach dem letzten Stützpunkt (Spielannahme klimapfad-fortschreibung): Steigung je Jahr bis `bis`
  const [xl, yl] = punkte[punkte.length - 1];
  if (!fortschreibung || !fortschreibung.steigung) return yl;
  return yl + fortschreibung.steigung * Math.max(0, Math.min(jahr, fortschreibung.bis) - xl);
}

function letzteSteigung(punkte) {
  const n = punkte.length;
  if (n < 2) return 0;
  const [xv, yv] = punkte[n - 2];
  const [xl, yl] = punkte[n - 1];
  return (yl - yv) / (xl - xv);
}

/**
 * Änderung gegenüber 1991–2020 im Jahr `jahr`. Nach dem letzten Stützpunkt wird für jede Lage mit dem Trend der
 * Pfadmitte fortgeschrieben (die Wissensbasis gibt die Regel nur für die Mitte an; der Trend der Perzentile wäre
 * steiler und ist nicht belegt).
 * @returns {{ pfad, lage, temperatur: number, niederschlagSommer: number }} K (Jahresmittel) und %
 */
export function klimapfadDelta(pfad = 'keiner', jahr, lage = 'wert') {
  if (!KLIMAPFADE.includes(pfad)) throw new Error(`unbekannter Klimapfad: ${pfad}`);
  const s = stuetzpunkte(pfad, lage);
  const f = annahme('klimapfad-fortschreibung')[pfad] ?? null;
  const steigung = f ? f.temperatur_trend * letzteSteigung(stuetzpunkte(pfad, 'wert').temperatur) : 0;
  return {
    pfad, lage,
    temperatur: interpoliere(s.temperatur, jahr, f && { steigung, bis: f.bis }),
    niederschlagSommer: interpoliere(s.niederschlagSommer, jahr, null),
  };
}
