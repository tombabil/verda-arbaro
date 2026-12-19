// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Schwierigkeitsgrade. Keiner skaliert Raten mit frei gewählten Faktoren; jeder wählt aus den Belegen:
//  - klima:   Periode der DWD-Sommer, aus der der Witterungsgenerator zieht (annahmen.json, witterung-perioden)
//  - klimaVerschiebung: RCP8.5-Projektion für Mitteldeutschland zuschalten (nur Klimakrise)
//  - raten:   welcher Wert einer belegten Spanne gilt ('unten', 'wert', 'oben')
// Realistisch = beobachtete Sommer 1990–2026 und die Werte der Kennzahlen, also dokumentierte Häufigkeiten.

export const SCHWIERIGKEITSGRADE = {
  lehrjahre: {
    id: 'lehrjahre', name: 'Lehrjahre', klima: 'lehrjahre', klimaVerschiebung: false, raten: 'unten',
    begruendung: 'Sommer der Referenzperiode 1961–1990 (seltener heiß und trocken) und die Untergrenzen der belegten Spannen.',
  },
  realistisch: {
    id: 'realistisch', name: 'Realistisch', klima: 'realistisch', klimaVerschiebung: false, raten: 'wert',
    begruendung: 'Beobachtete Thüringer Sommer 1990–2026 und die Werte der Kennzahlen (dokumentierte Häufigkeiten).',
  },
  klimakrise: {
    id: 'klimakrise', name: 'Klimakrise', klima: 'klimakrise', klimaVerschiebung: true, raten: 'oben',
    begruendung: 'Sommer 1991–2026, bis 2085 linear verschoben nach der RCP8.5-Projektion für Mitteldeutschland (+4,3 K, −25 % Sommerniederschlag gegenüber 1961–1990), und die Obergrenzen der belegten Spannen.',
  },
};

export function schwierigkeit(id = 'realistisch') {
  const g = typeof id === 'object' ? id : SCHWIERIGKEITSGRADE[id];
  if (!g) throw new Error(`unbekannter Schwierigkeitsgrad: ${id}`);
  return g;
}
