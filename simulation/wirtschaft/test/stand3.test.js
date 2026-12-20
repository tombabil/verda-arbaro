// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Prüfungen Stand 3: nicht verwertetes Derbholz (NVD), erntekostenfreier Erlös je Baumart gegen das
// Testbetriebsnetz Forst 2024 und Sortimentsanteile je Baumart gegen die amtliche Einschlagsstatistik.
// Verbleibende Abweichungen sind als bekannt geführt (PRUEFBERICHT.md, Stand 3).

import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as W from '../index.js';
import { KERN, KERN_GRUND, pruefbestand, hoehe, bekannteAbweichung } from './hilfen.js';
import { parametersatz, annahmen } from '../daten.js';

const z = W.standardZahlen();
const opt = KERN ? {} : { skip: KERN_GRUND };
const ohneNvd = W.erzeugeZahlen({
  parametersatz,
  kennzahlen: Object.values(W.KENNZAHLENDATEIEN).flat().map((e) => (e.id?.startsWith('wm-destatis-nvd-anteil-raumholz-') ? { ...e, wert: 0 } : e)),
  annahmen,
});
const HIEBE = { fichte: [22, 38], kiefer: [20, 35], buche: [25, 50], eiche: [28, 55] };

/** Hiebsmix wie im Prüfbetrieb: Durchforstung und Endnutzung mit gleicher verkaufter Menge. */
function mix(art) {
  const [dd, de] = HIEBE[art];
  const r = [dd, de].map((dm) => W.hiebAuswerten(z, { bestand: 'x', flaeche: 1, entnommen: pruefbestand(art, dm, 100) }));
  const je = (h, f) => f(h) / h.mengen.verkauf; // je Fm, dann gleich gewichtet
  const mittel = (f) => (je(r[0], f) + je(r[1], f)) / 2;
  return {
    erloes: mittel((h) => h.erloes.summe),
    kosten: mittel((h) => h.erntekosten.summe),
    stammholz: 100 * mittel((h) => h.mengen.stammholz),
    nvd: mittel((h) => h.mengen.nvd),
  };
}

test('NVD: Anteil am Raumholz wie in der Einschlagsstatistik, Stammholz unverändert, Volumen bleibt erhalten', opt, () => {
  for (const [art, gruppe] of [['fichte', 'fichte'], ['kiefer', 'kiefer'], ['buche', 'buche'], ['eiche', 'eiche'], ['douglasie', 'fichte'], ['alh', 'buche']]) {
    const bhd = 35;
    const h = hoehe(art, bhd, bhd);
    const e = W.sortiereBaum({ art, bhd, hoehe: h, volumen: KERN.volumen(art, bhd, h) }, { zahlen: z });
    const s = W.summen(e);
    assert.ok(Math.abs(s.verkauf + s.verlust - s.derbholz) < 1e-9, `${art}: Volumenerhaltung`);
    // Raumholz o. R. vor Übermaß = Industrie- und Energieholz ÷ (1 − Raumübermaß) + NVD
    const raum = (s.industrieholz + s.energieholz) / (1 - z.wert('avzb-raumuebermass') / 100);
    const a = s.nvd / (raum + s.nvd);
    assert.ok(Math.abs(a - z.wert(`wm-destatis-nvd-anteil-raumholz-${gruppe}`) / 100) < 1e-9, `${art}: NVD-Anteil ${a}`);
    assert.equal(W.nvdAnteil(z, art), z.wert(`wm-destatis-nvd-anteil-raumholz-${gruppe}`) / 100);
    // Stammholz unverändert gegenüber einer Rechnung ohne NVD
    const ohne = W.sortiereBaum({ art, bhd, hoehe: h, volumen: KERN.volumen(art, bhd, h) }, { zahlen: ohneNvd });
    assert.ok(Math.abs(W.summen(ohne).stammholz - s.stammholz) < 1e-12, `${art}: Stammholz unverändert`);
  }
  assert.throws(() => W.nvdAnteil(z, 'unbekannt'));
});

// Erntekostenfreier Erlös je Baumart gegen Privatwaldbetriebe mit dieser führenden Baumart (TBN 2024, Tabellenteil Tab. 4:
// „Erntekostenfr. Holzerl. (Berichtsj., nur verwertb. Holz)“, wm-tbn-pw-*-erntekostenfrei-2024). Toleranz unverändert ±10 % des
// Verkaufserlöses (Jahresbewegung 2023→2024: −12 %). Stand 4: Soll berichtigt. Stand 3 rechnete Verkaufserlös o. SW − Aufwand
// Holzernte ÷ gesamter Einschlag; der Einschlag enthält aber Stockverkauf (bis 45 %) ohne Ernteaufwand des Betriebs, der
// Ernteaufwand je m³ war damit zu niedrig (die alte Rechnung steht weiter in der Diagnose).
const ERNTEKOSTENFREI_BEKANNT = {}; // Modell − TBN in €/Fm; Stand 4: keine

test('Erntekostenfreier Erlös je Baumart gegen TBN-Betriebsgruppen (Soll: TBN ± 10 % des Erlöses)', opt, (t) => {
  const gruppen = {
    fichte: { arten: { fichte: 1 }, tbn: 'wm-tbn-pw-fichte' },
    kiefer: { arten: { kiefer: 1 }, tbn: 'wm-tbn-pw-kiefer' },
    'buche-eiche': { arten: { buche: z.wert('wm-tbn-pw-buche-eiche-anteil-buche-2024'), eiche: z.wert('wm-tbn-pw-buche-eiche-anteil-eiche-2024') }, tbn: 'wm-tbn-pw-buche-eiche' },
  };
  for (const [g, { arten, tbn }] of Object.entries(gruppen)) {
    const w = (k) => z.wert(`${tbn}-${k}-2024`);
    const sollAlt = w('erloes') - w('holzernte') / w('einschlag');
    const soll = w('erntekostenfrei');
    let ist = 0;
    let erl = 0;
    let ko = 0;
    let summe = 0;
    for (const [art, anteil] of Object.entries(arten)) {
      const m = mix(art);
      ist += anteil * (m.erloes - m.kosten);
      erl += anteil * m.erloes;
      ko += anteil * m.kosten;
      summe += anteil;
    }
    ist /= summe;
    const tol = 0.1 * w('erloes');
    t.diagnostic(`${g}: Modell Erlös ${(erl / summe).toFixed(2)} − Ernte ${(ko / summe).toFixed(2)} = ${ist.toFixed(2)} €/Fm; TBN ${soll.toFixed(2)} €/m³ (± ${tol.toFixed(1)}); Stand-3-Rechnung ${w('erloes')} − ${(w('holzernte') / w('einschlag')).toFixed(2)} = ${sollAlt.toFixed(2)}`);
    const band = ERNTEKOSTENFREI_BEKANNT[g];
    if (band) bekannteAbweichung(ist - soll, [-tol, tol], band, `erntekostenfreier Erlös ${g} (Modell − TBN)`);
    else assert.ok(Math.abs(ist - soll) <= tol, `${g}: ${ist.toFixed(2)} gegen ${soll.toFixed(2)} ± ${tol.toFixed(1)}`);
  }
});

// Sortimentsanteile im Prüfbetrieb-Hiebsmix gegen die bundesweite Einschlagsstatistik 2024/2025 (Stammholz am verwerteten
// Einschlag). Soll ±10 Punkte: Die Statistik mischt alle Hiebsarten, Besitzarten und Schadholz; der Hiebsmix ist eine
// Testannahme. Bekannt (Stand 4): Kiefer liefert mehr Stammholz als die bundesweite Statistik (Thüringen: 69 %, siehe
// stand4.test.js). Die Stammholzausbeute ist an der Thüringer Statistik eingestellt; diese Prüfung ist dafür nicht ganz
// unabhängig (gleiche Erhebung, anderes Gebiet und andere Jahre).
const STAMMHOLZ_BEKANNT = { kiefer: [63, 73] }; // Stand 4; Stand 3: fichte [78, 86], kiefer [72, 82], buche [36, 46]

test('Stammholzanteil Hiebsmix gegen Einschlagsstatistik (Soll: Statistik ± 10 Punkte)', opt, (t) => {
  for (const art of Object.keys(HIEBE)) {
    const m = mix(art);
    const soll = z.wert(`wm-destatis-stammholzanteil-${art}`);
    t.diagnostic(`${art}: Modell ${m.stammholz.toFixed(1)} %, Statistik ${soll} %, NVD ${(100 * m.nvd).toFixed(1)} % des Verkaufs`);
    const band = STAMMHOLZ_BEKANNT[art];
    if (band) bekannteAbweichung(m.stammholz, [soll - 10, soll + 10], band, `Stammholzanteil ${art}`);
    else assert.ok(Math.abs(m.stammholz - soll) <= 10, `${art}: ${m.stammholz.toFixed(1)} gegen ${soll}`);
  }
});
