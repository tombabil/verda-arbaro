// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Plausibilitätsprüfungen gegen belegte Vergleichswerte. Die Toleranzen sind bewusst weit und in
// PRUEFBERICHT.md begründet; die Ist-Werte werden als Diagnose ausgegeben (node --test zeigt sie an).

import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as W from '../index.js';
import { KERN, KERN_GRUND, pruefbestand } from './hilfen.js';

const z = W.standardZahlen();
const opt = KERN ? {} : { skip: KERN_GRUND };

// Typische Hiebe: Durchforstung und Endnutzung je Art, gleiche Stammzahl je ha (mittlere BHD in cm).
const HIEBE = { fichte: [22, 38], kiefer: [20, 35], buche: [25, 50], eiche: [28, 55] };

function hiebsmix(art) {
  const [dd, de] = HIEBE[art];
  const a = W.hiebAuswerten(z, { bestand: 'df', flaeche: 1, entnommen: pruefbestand(art, dd) });
  const b = W.hiebAuswerten(z, { bestand: 'en', flaeche: 1, entnommen: pruefbestand(art, de) });
  const fm = a.mengen.verkauf + b.mengen.verkauf;
  return {
    erloes: (a.erloes.summe + b.erloes.summe) / fm,
    kosten: (a.erntekosten.summe + b.erntekosten.summe) / fm,
    efmVfm: fm / (a.mengen.derbholz + b.mengen.derbholz),
  };
}

test('Stammholzanteil gegen Bestandessortentafeln an den Stützstellen (Soll: ±30 Prozentpunkte ab 30 cm, steigend mit BHD, Rückgang höchstens 3 Punkte)', opt, (t) => {
  const zeilen = [];
  let maxAbw = 0;
  for (const art of ['fichte', 'kiefer', 'laerche', 'buche', 'eiche']) {
    const tafel = z.eintrag(`wm-sortentafel-${art}`).tabelle.zeilen;
    let alt = -1;
    for (const r of tafel) {
      const dm = r[0];
      const m = W.hiebAuswerten(z, { bestand: 'x', flaeche: 1, entnommen: pruefbestand(art, dm) }).mengen;
      const ist = (100 * m.stammholz) / m.verkauf;
      const soll = r[1];
      zeilen.push(`${art} ${dm} cm: Modell ${ist.toFixed(0)} %, Tafel ${soll} %`);
      // Toleranz 3 Punkte: Bei Buche über 50 cm sinkt der Kronenansatz relativ zur Höhe (Sharma-Modell).
      assert.ok(ist >= alt - 3, `${art}: Stammholzanteil fällt bei ${dm} cm`);
      alt = ist;
      if (dm >= 30) {
        maxAbw = Math.max(maxAbw, Math.abs(ist - soll));
        assert.ok(Math.abs(ist - soll) <= 30, `${art} ${dm} cm: ${ist.toFixed(0)} % gegen ${soll} %`);
      }
    }
  }
  t.diagnostic(zeilen.join('; '));
  t.diagnostic(`größte Abweichung ab 30 cm: ${maxAbw.toFixed(0)} Prozentpunkte`);
});

test('Erlös je Fm gegen Mittelerlös Sachsen-Anhalt 2022–2024 (Soll: Faktor 0,8–1,4)', opt, (t) => {
  for (const art of Object.keys(HIEBE)) {
    const m = hiebsmix(art);
    const soll = z.eintrag(`wm-holzverkauf-st-${art}`).tabelle.preis_gesamt;
    t.diagnostic(`${art}: Modell ${m.erloes.toFixed(2)} €/Fm, Sachsen-Anhalt ${soll} €/Fm, Faktor ${(m.erloes / soll).toFixed(2)}`);
    assert.ok(m.erloes / soll >= 0.8 && m.erloes / soll <= 1.4, art);
  }
});

test('Erntekostenfreier Erlös gegen Thüringer Staatswald 2024 (Soll: 1- bis 3,5-fach des Landeswerts)', opt, (t) => {
  const db1 = z.wert('th-db1-staatswald-2024');
  for (const art of Object.keys(HIEBE)) {
    const m = hiebsmix(art);
    const ekf = m.erloes - m.kosten;
    t.diagnostic(`${art}: Erlös ${m.erloes.toFixed(2)}, Erntekosten ${m.kosten.toFixed(2)}, erntekostenfrei ${ekf.toFixed(2)} €/Fm; Thüringen ${db1} €/Fm (Faktor ${(ekf / db1).toFixed(2)})`);
    assert.ok(ekf >= db1 && ekf <= 3.5 * db1, art);
  }
});

test('Erntemaß gegen Vorratsmaß (Soll: Efm/Vfm 0,8 ± 0,1)', opt, (t) => {
  const soll = z.wert('wm-efm-vfm-verhaeltnis');
  for (const art of Object.keys(HIEBE)) {
    const { efmVfm } = hiebsmix(art);
    t.diagnostic(`${art}: ${efmVfm.toFixed(3)}`);
    assert.ok(Math.abs(efmVfm - soll) <= 0.1, art);
  }
});

test('Harvesterkosten bei 0,47 Fm Stückvolumen gegen FVA-Matrix 2025 (Soll: 1- bis 1,5-fach)', (t) => {
  const ist = W.harvesterkosten(z, 0.47).satz;
  const fva = z.wert('erntekosten-fva-harvester-mittelblock');
  t.diagnostic(`Modell ${ist.toFixed(2)} €/Fm, FVA ${fva} €/Fm (mit Vorrücken ${z.wert('erntekosten-fva-harvester-mit-vorruecken')} €/Fm)`);
  assert.ok(ist >= fva && ist <= 1.5 * fva);
});

test('Berufsgenossenschaft 50 ha gegen SVLFG-Beispiel (Soll: ±20 %)', (t) => {
  const ist = W.berufsgenossenschaft(z, 50);
  const soll = z.wert('alltag-svlfg-beitrag-beispiel-50ha');
  t.diagnostic(`Modell ${ist.toFixed(0)} €, Beispiel ${soll} €`);
  assert.ok(Math.abs(ist / soll - 1) <= 0.2);
});
