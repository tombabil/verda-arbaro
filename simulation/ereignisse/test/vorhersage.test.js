// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Vorhersageprüfung des Käfermodells (Prüfbericht Stand 3, Abschnitt 7.5): Kalibrierung auf einem Teil der Jahre,
// Rest vorhergesagt. Beide Fälle sind bekannte Abweichungen mit dokumentiertem Wert; die Prüfung schlägt an, wenn
// sich die Vorhersage ändert. Dauert einige Sekunden (zwei Kalibrierungen).

import test from 'node:test';
import assert from 'node:assert/strict';
import { kalibriereKaefer, beobachtungKaefer } from '../werkzeug/kalibriere.mjs';
import { bekannteAbweichung } from './hilfen.js';

const B = beobachtungKaefer();
const soll = (j) => B.befall[j] ?? B.teiljahr[j];
const ALLE = Array.from({ length: 27 }, (_, i) => 2000 + i);

test('Vorhersage: kalibriert bis 2022, vorhergesagt 2023–2026', () => {
  const k = kalibriereKaefer({ jahre: ALLE.filter((j) => j <= 2022) });
  const q = (j) => k.vergleich[j].befall / soll(j);
  // Soll: Faktor 2 je Jahr; dokumentiert 2023 0,46, 2024 0,39, 2026 15,4 (Stand 3)
  // 20.12.2026 (Prüfbericht Abschnitt 9): 2023 0,36, 2024 0,39, 2026 16,1; dokumentierter Bereich 2023 nachgeführt
  bekannteAbweichung(q(2023), [0.5, 2], [0.3, 0.45], 'Vorhersage 2023');
  bekannteAbweichung(q(2024), [0.5, 2], [0.3, 0.48], 'Vorhersage 2024');
  assert.ok(q(2025) > 0.5 && q(2025) < 2, `2025: ${q(2025).toFixed(2)}`);
  bekannteAbweichung(q(2026), [0.5, 2], [11, 20], 'Vorhersage 2026');
});

test('Vorhersage: kalibriert ohne 2018–2022, vorhergesagt 2018–2022', () => {
  const k = kalibriereKaefer({ jahre: ALLE.filter((j) => j < 2018 || j > 2022) });
  let max = 0;
  let summeM = 0;
  let summeO = 0;
  for (let j = 2019; j <= 2022; j++) {
    const q = k.vergleich[j].befall / soll(j);
    max = Math.max(max, q);
    summeM += k.vergleich[j].befall;
    summeO += soll(j);
  }
  assert.ok(k.vergleich[2018].befall / soll(2018) > 0.5 && k.vergleich[2018].befall / soll(2018) < 2);
  // Soll: Faktor 2 je Jahr; dokumentiert höchstens 2,13 (2020), Summe 2019–2022 1,96 (Prüfbericht Stand 3, 7.5)
  // 20.12.2026 (Abschnitt 9): höchstens 1,95 (2020), Summe 1,72 – knapp im Sollbereich, bekannte Abweichung aufgehoben
  assert.ok(max > 0.5 && max < 2, `Vorhersage ohne 2018–2022, größtes Verhältnis 2019–2022 ${max.toFixed(2)}`);
  assert.ok(summeM / summeO > 1 / 2.5 && summeM / summeO < 2.5, `Summe ${summeM.toFixed(2)} gegen ${summeO.toFixed(2)}`);
});
