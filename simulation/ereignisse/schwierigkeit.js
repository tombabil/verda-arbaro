// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Schwierigkeitsgrade. Keiner skaliert Raten mit frei gewählten Faktoren; jeder wählt aus den Belegen:
//  - klima:   Periode der DWD-Sommer, aus der der Witterungsgenerator zieht (annahmen.json, witterung-perioden)
//  - klimapfad: voreingestellter Klimapfad (klimapfade.js: 'keiner', 'schwach', 'mittel', 'stark'); Stand 5,
//    vorher klimaVerschiebung = RCP8.5-Projektion für Mitteldeutschland (nur Klimakrise). Der Pfad ist eine eigene
//    Rahmenbedingung und lässt sich mit mitKlimapfad() unabhängig vom Grad wählen (Spielannahme klimapfad-grade).
//    klimaVerschiebung bleibt als abgeleitetes Feld (Pfad ≠ 'keiner') für bestehende Aufrufer erhalten.
//  - raten:   welcher Wert einer belegten Spanne gilt ('unten', 'wert', 'oben')
// Realistisch = beobachtete Sommer 1990–2026 und die Werte der Kennzahlen, also dokumentierte Häufigkeiten.

export const SCHWIERIGKEITSGRADE = {
  lehrjahre: {
    id: 'lehrjahre', name: 'Lehrjahre', klima: 'lehrjahre', klimapfad: 'keiner', klimaVerschiebung: false, raten: 'unten',
    begruendung: 'Sommer der Referenzperiode 1961–1990 (seltener heiß und trocken) und die Untergrenzen der belegten Spannen.',
  },
  realistisch: {
    id: 'realistisch', name: 'Realistisch', klima: 'realistisch', klimapfad: 'keiner', klimaVerschiebung: false, raten: 'wert',
    begruendung: 'Beobachtete Thüringer Sommer 1990–2026 und die Werte der Kennzahlen (dokumentierte Häufigkeiten).',
  },
  klimakrise: {
    id: 'klimakrise', name: 'Klimakrise', klima: 'klimakrise', klimapfad: 'stark', klimaVerschiebung: true, raten: 'oben',
    begruendung: 'Sommer 1991–2026, verschoben nach dem Klimapfad „stark“ (CMIP6, SSP3-7.0) am warm-trockenen Rand des Ensembles (2080er etwa +3,6 K Jahresmittel und −15 % Sommerniederschlag gegenüber 1991–2020), und die Obergrenzen der belegten Spannen.',
  },
};

import { KLIMAPFADE } from './klimapfade.js';

/** Schwierigkeitsgrad mit frei gewähltem Klimapfad (z. B. Realistisch mit Pfad „mittel“). */
export function mitKlimapfad(id, klimapfad) {
  if (!KLIMAPFADE.includes(klimapfad)) throw new Error(`unbekannter Klimapfad: ${klimapfad}`);
  const g = schwierigkeit(id);
  return { ...g, klimapfad, klimaVerschiebung: klimapfad !== 'keiner' };
}

export function schwierigkeit(id = 'realistisch') {
  const g = typeof id === 'object' ? id : SCHWIERIGKEITSGRADE[id];
  if (!g) throw new Error(`unbekannter Schwierigkeitsgrad: ${id}`);
  return g;
}
