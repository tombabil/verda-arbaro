// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Prüfungen Stand 4: Stammholzausbeute. Die Ausbeute je Holzartengruppe ist an der Thüringer Einschlagsstatistik
// 2013–2022 eingestellt (Einstellung), angewandt auf die Durchmesserverteilung der in der BWI 2012–2022 genutzten
// Thüringer Probebäume. Diese Datei prüft (1) die Einstellung mit der verdichteten Verteilung (keine unabhängige
// Prüfung), (2) als zurückgehaltene Prüfung den Thüringer Privatwald in Normaljahren und (3) die Mechanik.
// Unabhängige Prüfungen gegen TBN und Staatswald stehen in betriebsebene.test.js, stand3.test.js, plausibilitaet.test.js.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as W from '../index.js';
import { KERN, KERN_GRUND, hoehe } from './hilfen.js';
import { parametersatz, annahmen } from '../daten.js';

const z = W.standardZahlen();
const opt = KERN ? {} : { skip: KERN_GRUND };
const GRUPPEN = ['fichte', 'kiefer', 'buche', 'eiche'];
// Stand 5: Die Ausbeute steht in der Spielannahme sa-stammholzausbeute (ausbeute_prozent), nicht mehr in den Kennzahlen
// wm-th-stammholzausbeute-* (veraltet laut Gegenprüfung 20.12.2026); „ohne Ausbeute“ setzt daher die Annahme auf 100 %.
const ohneAusbeute = W.erzeugeZahlen({
  parametersatz,
  kennzahlen: Object.values(W.KENNZAHLENDATEIEN).flat(),
  annahmen: annahmen.map((e) => (e.id === 'sa-stammholzausbeute' ? { ...e, ausbeute_prozent: Object.fromEntries(Object.keys(e.ausbeute_prozent).map((g) => [g, 100])) } : e)),
});

/** Stammholzanteil am Verkauf für die BWI-Nutzungsverteilung einer Gruppe (ein Baum je Klasse und Art, Klassenmitte). */
function nutzungsmix(zahlen, gruppe) {
  const t = z.eintrag('wm-bwi-th-nutzung-bhd-verteilung').tabelle;
  let st = 0;
  let ve = 0;
  for (const [art, aAnteil] of Object.entries(t.artenanteil_volumen_prozent[gruppe])) {
    t.klassen_cm.forEach(([lo, hi], i) => {
      const anteil = (aAnteil / 100) * t.anteil_volumen_prozent[gruppe][i];
      if (!(anteil > 0)) return;
      const bhd = hi == null ? lo + 5 : (lo + hi) / 2;
      if (bhd <= 7.5) return;
      const h = hoehe(art, bhd, bhd);
      const v = KERN.volumen(art, bhd, h);
      const s = W.summen(W.sortiereBaum({ art, bhd, hoehe: h, volumen: v }, { zahlen, anzahl: anteil / v }));
      st += s.stammholz;
      ve += s.verkauf;
    });
  }
  return (100 * st) / ve;
}

// (1) Einstellung, verdichtet: Stand 4 stellte die Ausbeute an den Einzelbäumen ein, Stand 5 an dieser verdichteten
// Verteilung (Klassenmitten; die Einzelbäume liegen nicht im Repository). Toleranz unverändert ±5 Punkte. Keine
// unabhängige Prüfung. Eiche: Ziel auch mit 100 % Ausbeute nicht exakt erreichbar (33,75 gegen 34,1 %).
test('Einstellung: BWI-Nutzungsmix Thüringen gegen Einschlagsstatistik Thüringen 2013–2022 (Soll ±5 Punkte, nicht unabhängig)', opt, (t) => {
  for (const g of GRUPPEN) {
    const ist = nutzungsmix(z, g);
    const ohne = nutzungsmix(ohneAusbeute, g);
    const soll = z.wert(`wm-th-stammholzanteil-${g}-2013-2022`);
    t.diagnostic(`${g}: Modell ${ist.toFixed(1)} % (ohne Ausbeute ${ohne.toFixed(1)} %), Statistik ${soll} %, Ausbeute ${(100 * W.stammholzausbeute(z, g)).toFixed(1)} %`);
    assert.ok(Math.abs(ist - soll) <= 5, `${g}: ${ist.toFixed(1)} gegen ${soll}`);
  }
});

// (2) Zurückgehalten: Thüringer Privatwald in Normaljahren (Schadholzanteil am Thüringer Einschlag unter 15 %). Gleiche Erhebung, aber
// andere Besitzart und Jahre ohne Kalamität. Soll ±10 Punkte wie die Prüfung gegen die bundesweite Statistik (Stand 3).
// Der Nutzungsmix ist der aller Besitzarten 2012–2022 (Einschränkung: Normaljahre haben weniger Starkholz aus Schadholz).
const PW_BEKANNT = {}; // Stand 4: keine

test('Zurückgehalten: BWI-Nutzungsmix gegen Stammholzanteil Thüringer Privatwald in Normaljahren (Soll ±10 Punkte)', opt, (t) => {
  for (const g of GRUPPEN) {
    const ist = nutzungsmix(z, g);
    const soll = z.wert(`wm-th-pw-stammholzanteil-${g}-normaljahre`);
    t.diagnostic(`${g}: Modell ${ist.toFixed(1)} %, Statistik Privatwald Normaljahre ${soll} %`);
    if (PW_BEKANNT[g]) assert.ok(ist >= PW_BEKANNT[g][0] && ist <= PW_BEKANNT[g][1]);
    else assert.ok(Math.abs(ist - soll) <= 10, `${g}: ${ist.toFixed(1)} gegen ${soll}`);
  }
});

// (3) Mechanik: Volumen bleibt erhalten; Stammholz sinkt genau um den Ausbeuteanteil; Güteanteile des Stammholzes bleiben.
test('Stammholzausbeute: Stammholz = Ausbeute × maßgerechtes Stammholz, Rest Raumholz, Volumen und Güteanteile erhalten', opt, () => {
  for (const art of ['fichte', 'kiefer', 'buche', 'eiche', 'douglasie', 'laerche', 'alh', 'aln', 'tanne']) {
    const bhd = 45;
    const h = hoehe(art, bhd, bhd);
    const baum = { art, bhd, hoehe: h, volumen: KERN.volumen(art, bhd, h) };
    const mit = W.sortiereBaum(baum, { zahlen: z });
    const ohne = W.sortiereBaum(baum, { zahlen: ohneAusbeute });
    const s = W.summen(mit);
    const s0 = W.summen(ohne);
    const a = W.stammholzausbeute(z, art);
    assert.ok(Math.abs(s.verkauf + s.verlust - s.derbholz) < 1e-9, `${art}: Volumenerhaltung`);
    assert.ok(Math.abs(s.stammholz - a * s0.stammholz) < 1e-9, `${art}: Stammholz × Ausbeute`);
    // Stand 5: Eiche hat die Ausbeute 100 % (sa-stammholzausbeute); dann bleibt das Raumholz gleich statt größer.
    if (a < 1) assert.ok(s.industrieholz + s.energieholz > s0.industrieholz + s0.energieholz, `${art}: mehr Raumholz`);
    else assert.ok(Math.abs(s.industrieholz + s.energieholz - (s0.industrieholz + s0.energieholz)) < 1e-12, `${art}: Raumholz gleich bei Ausbeute 100 %`);
    for (const g of ['A', 'B', 'C', 'D']) {
      const anteil = (x) => x.posten.filter((p) => p.sortiment === 'stammholz' && p.guete === g).reduce((q, p) => q + p.volumen, 0) / W.summen(x).stammholz;
      if (s.stammholz > 0) assert.ok(Math.abs(anteil(mit) - anteil(ohne)) < 1e-9, `${art}: Güteanteil ${g}`);
    }
  }
  assert.throws(() => W.stammholzausbeute(z, 'unbekannt'));
});
