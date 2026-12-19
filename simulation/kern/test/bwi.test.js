// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Bezug zur Kalibrierung an der BWI:
// 1. Der Kern rechnet die Gleichungen genau wie das Kalibrierskript (Prüfwerte in koeffizienten.json).
// 2. Rückvorhersage BWI Thüringen über die Perioden (kalibriert 2002–2012, geprüft 2012–2022 und
//    umgekehrt). Die Rückvorhersage selbst läuft im Kalibrierskript auf den Rohdaten, die nicht im
//    Repository liegen; hier werden ihre Ergebnisse gegen die in PRUEFBERICHT.md dokumentierten
//    Grenzen geprüft.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as S from '../index.js';
import { KOEFFIZIENTEN as K } from '../arten.js';

test('Kern und Kalibrierskript rechnen dieselben Gleichungen (Prüfwerte)', () => {
  assert.ok(K.pruefwerte.length > 0);
  for (const f of K.pruefwerte) {
    const ctx = { G: f.G, Dq: f.Dq, bal: f.bal, bonitaet: f.bonitaet, hoehenstufe: f.hoehenstufe, niveau2012: false };
    if (f.ig != null) {
      const ig = S.grundflaechenzuwachs({ art: f.art, bhd: f.bhd }, ctx);
      assert.ok(Math.abs(ig / f.ig - 1) < 1e-4, `${f.art} ig ${ig} gegen ${f.ig}`);
    }
    if (f.hoehe != null) {
      const h = S.hoehenkurve(f.art, f.bhd, ctx);
      assert.ok(Math.abs(h - f.hoehe) < 1e-3, `${f.art} Höhe ${h} gegen ${f.hoehe}`);
    }
    if (f.p_tod != null) {
      const p = S.sterbewahrscheinlichkeit({ art: f.art, bhd: f.bhd }, ctx);
      assert.ok(Math.abs(p / f.p_tod - 1) < 1e-4, `${f.art} p ${p} gegen ${f.p_tod}`);
    }
  }
});

test('Rückvorhersage Grundflächenzuwachs der Traktecken über die Perioden', () => {
  const rv = K.zuwachs.rueckvorhersage_traktecken_grundflaeche;
  // Mit dem Zuwachsniveau der jeweils anderen Periode: bekannte Abweichung bis ± 25 %
  const a = rv['2012-2022'].g_zuwachs_ueberlebende_m2_ha_10a_niveau_2002_2012;
  const b = rv['2002-2012'].g_zuwachs_ueberlebende_m2_ha_10a_niveau_2012_2022;
  assert.ok(Math.abs(a.bias_prozent) <= 25, `2012–2022 mit Niveau 2002–2012: ${a.bias_prozent} %`);
  assert.ok(Math.abs(b.bias_prozent) <= 25, `2002–2012 mit Niveau 2012–2022: ${b.bias_prozent} %`);
  // Mit dem passenden Niveau: höchstens ± 10 %
  for (const p of ['2002-2012', '2012-2022']) {
    const passend = rv[p][`g_zuwachs_ueberlebende_m2_ha_10a_niveau_${p.replace('-', '_')}`];
    assert.ok(Math.abs(passend.bias_prozent) <= 10, `${p}: ${passend.bias_prozent} %`);
  }
});

test('Rückvorhersage Einzelbaum-Zuwachs über die Perioden (Hauptarten, bekannte Abweichung bis ± 25 %)', () => {
  const rv = K.zuwachs.rueckvorhersage_perioden;
  for (const art of ['buche', 'fichte', 'kiefer', 'eiche']) {
    for (const [richtung, m] of Object.entries(rv[art])) {
      assert.ok(Math.abs(m.ig_cm2_a.bias_prozent) <= 25, `${art} ${richtung}: ${m.ig_cm2_a.bias_prozent} %`);
      assert.ok(Math.abs(m.bhd_ende_cm_jahresschritte.bias_prozent) <= 3, `${art} ${richtung} BHD-Ende`);
    }
  }
});

test('Grundsterblichkeit liegt unter der Sterberate ungenutzter Wälder (vm-mortalitaet-*)', () => {
  // Mittlere jährliche Rate der Kalibrierbäume 2012–2017 (vor den Kalamitäten) gegen 1–2 %/a in Naturwaldreservaten
  const r = K.mortalitaet.teilperioden_ci2017.alle.rate_2012_2017;
  assert.ok(r > 0 && r < K.literatur['vm-mortalitaet-nwr-alle'].wert / 100);
});
