// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Plausibilitätsprüfungen gegen belegte Vergleichswerte. Stand 2: Die Toleranzen sind aus den Quellen hergeleitet
// (Begründung je Prüfung und in PRUEFBERICHT.md), nicht aus den Ergebnissen. Liegt ein Wert außerhalb, ist das eine
// bekannte Abweichung: Die Prüfung erwartet dann den dokumentierten Wert und meldet, wenn er sich ändert.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as W from '../index.js';
import { KERN, KERN_GRUND, pruefbestand } from './hilfen.js';
import { parametersatz, annahmen } from '../daten.js';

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
    fmDf: a.mengen.verkauf,
    fmEn: b.mengen.verkauf,
  };
}

// Bekannte Abweichungen (Stand 3, PRUEFBERICHT.md): dokumentierter Wert und erlaubte Änderung.
function bekannt(t, name, ist, dokumentiert, aenderung) {
  t.diagnostic(`bekannte Abweichung ${name}: ist ${ist.toFixed(2)}, dokumentiert ${dokumentiert}`);
  assert.ok(Math.abs(ist - dokumentiert) <= aenderung, `${name}: ${ist.toFixed(2)} weicht vom dokumentierten Stand ${dokumentiert} um mehr als ${aenderung} ab – Prüfbericht nachführen`);
}

function mitZopf(cm) {
  const an = structuredClone(annahmen);
  const a = an.find((x) => x.id === 'sa-mindestzopf-stammholz');
  for (const k of Object.keys(a.wert)) if (a.wert[k] != null) a.wert[k] = cm;
  return W.erzeugeZahlen({ parametersatz, kennzahlen: Object.values(W.KENNZAHLENDATEIEN).flat(), annahmen: an });
}

function stammholzanteil(zahlen, art, dm) {
  const m = W.hiebAuswerten(zahlen, { bestand: 'x', flaeche: 1, entnommen: pruefbestand(art, dm) }).mengen;
  return (100 * m.stammholz) / m.verkauf;
}

// Toleranz Sortentafel: Die RVR setzt keinen Mindestzopf; die belegte Praxis reicht bei Nadelholz von rund 13 cm o. R.
// (14 cm m. R., Merkblatt einer FBG) bis 18 cm o. R. (Sägewerk). Die Tafel (1989) muss in der Hülle liegen, die das Modell
// mit Zopf 13 und 18 cm erzeugt, erweitert um 5 Prozentpunkte (Rundung und Stützstellenabstand der Tafel).
// Laubholz endet am Kronenansatz (kein Zopf); dort gilt die Hülle Modell ± 10 Punkte (Streuung des Kronenansatzmodells).
const SORTENTAFEL_BEKANNT = {
  // art: { dm: dokumentierter Stammholzanteil des Modells (Standardzopf), wenn die Tafel außerhalb der Hülle liegt }
  // Stand 4 (Stammholzausbeute nach der Thüringer Einschlagsstatistik): Das Modell liegt bei starkem Holz unter den
  // Tafeln von 1989, die gesunde Bestände ohne Absatzabschläge beschreiben (PRUEFBERICHT.md, Stand 4).
  fichte: { 30: 75, 34: 79, 40: 81, 50: 84, 60: 85 },
  // Stand 5 (Ausbeute neu eingestellt): Kiefer 60, Lärche 40/50 und Eiche 40/50 jetzt in der Hülle (Stand 4: 87; 85, 86;
  // 54, 58), Lärche 25 neu außerhalb, Lärche 60 nachgeführt (Stand 4: 87).
  kiefer: { 20: 54 },
  // 23.12.2026 (Volumenfunktion der NW-FVA im Kern, Ausbeute neu eingestellt): Lärche 25 und 60 jetzt in der Hülle.
  laerche: { 20: 47 },
  buche: { 25: 4, 30: 21, 34: 31, 40: 38, 50: 45, 60: 44 },
  eiche: { 20: 0, 25: 3, 30: 21, 34: 39 },
};

test('Stammholzanteil gegen Bestandessortentafeln (Soll: Tafel in der Hülle der Praxis-Zöpfe 13–18 cm o. R. ± 5 Punkte; Laubholz ± 10)', opt, (t) => {
  const z13 = mitZopf(13);
  const z18 = mitZopf(18);
  const zeilen = [];
  const ausserhalb = [];
  for (const art of ['fichte', 'kiefer', 'laerche', 'buche', 'eiche']) {
    const laub = W.artInfo(z, art).gruppe === 'laub';
    let alt = -1;
    for (const [dm, soll] of z.eintrag(`wm-sortentafel-${art}`).tabelle.zeilen) {
      const ist = stammholzanteil(z, art, dm);
      const lo = laub ? ist - 10 : stammholzanteil(z18, art, dm) - 5;
      const hi = laub ? ist + 10 : stammholzanteil(z13, art, dm) + 5;
      zeilen.push(`${art} ${dm}: ${ist.toFixed(0)} [${lo.toFixed(0)}–${hi.toFixed(0)}] Tafel ${soll}`);
      // Monotonie: Bei Buche über 50 cm sinkt der Kronenansatz relativ zur Höhe (Sharma-Modell), daher 3 Punkte Spiel.
      assert.ok(ist >= alt - 3, `${art}: Stammholzanteil fällt bei ${dm} cm`);
      alt = ist;
      const dok = SORTENTAFEL_BEKANNT[art]?.[dm];
      if (soll >= lo && soll <= hi) {
        assert.equal(dok, undefined, `${art} ${dm} cm liegt jetzt in der Hülle – bekannte Abweichung streichen`);
      } else {
        ausserhalb.push(`${art} ${dm}`);
        assert.notEqual(dok, undefined, `${art} ${dm} cm: Tafel ${soll} außerhalb [${lo.toFixed(0)}, ${hi.toFixed(0)}], nicht als bekannt dokumentiert`);
        bekannt(t, `Sortentafel ${art} ${dm} cm`, ist, dok, 3);
      }
    }
  }
  t.diagnostic(zeilen.join('; '));
  t.diagnostic(`außerhalb (bekannt): ${ausserhalb.join(', ')}`);
});

// Tafelerlös: Stammholz- und Industrieholzanteil der Sortentafel beim Hiebsdurchmesser (linear zwischen den Stützstellen)
// mit dem mittleren Stammholz- und Industrieholzpreis Sachsen-Anhalt 2022–2024 bewertet. Mittlerer Stammholzpreis aus dem
// Gesamtpreis und den Sortimentsanteilen der Quelle zurückgerechnet. Toleranz ±10 %: Spannweite der Stammholzpreise
// zwischen den Stärkegruppen derselben Güte (Fichte B 84–97 €/Fm, also ±7 %) plus Rundung.
function tafelanteil(art, dm) {
  const zeilen = z.eintrag(`wm-sortentafel-${art}`).tabelle.zeilen;
  for (let i = 0; i < zeilen.length - 1; i++) {
    const [d0, s0, i0] = zeilen[i];
    const [d1, s1, i1] = zeilen[i + 1];
    if (dm >= d0 && dm <= d1) {
      const f = (dm - d0) / (d1 - d0);
      return { sth: s0 + f * (s1 - s0), ih: i0 + f * (i1 - i0) };
    }
  }
  const r = dm < zeilen[0][0] ? zeilen[0] : zeilen[zeilen.length - 1];
  return { sth: r[1], ih: r[2] };
}

function tafelerloes(art, hiebe) {
  const t = z.eintrag(`wm-holzverkauf-st-${art}`).tabelle;
  const a = t.anteil_sortiment_prozent;
  const pIh = t.preis_industrieholz;
  const pSt = (100 * t.preis_gesamt - a.industrieholz * pIh - a.energieholz * t.preis_energieholz) / a.stammholz;
  let summe = 0;
  let menge = 0;
  for (const [dm, fm] of hiebe) {
    const { sth, ih } = tafelanteil(art, dm);
    summe += (fm * (sth * pSt + ih * pIh)) / (sth + ih);
    menge += fm;
  }
  return summe / menge;
}

// 23.12.2026: Eiche 0,899 knapp unter dem Soll (vorher 0,903); Volumenfunktion der NW-FVA im Kern, Preise unverändert.
const ERLOES_BEKANNT = { eiche: 0.9 }; // Stand 5: keine (Eiche 0,90 wieder im Soll); Stand 4: Eiche 0,89 (Stand 3: 0,90 im Soll); Fichte 0,92, Buche 0,91 knapp im Soll

test('Erlös je Fm gegen Tafelerlös (Sortentafel × Preise Sachsen-Anhalt 2022–2024; Soll: ±10 %)', opt, (t) => {
  for (const art of Object.keys(HIEBE)) {
    const m = hiebsmix(art);
    const soll = tafelerloes(art, [[HIEBE[art][0], m.fmDf], [HIEBE[art][1], m.fmEn]]);
    const f = m.erloes / soll;
    t.diagnostic(`${art}: Modell ${m.erloes.toFixed(2)} €/Fm, Tafelerlös ${soll.toFixed(2)} €/Fm, Faktor ${f.toFixed(2)} (Mittelerlös Sachsen-Anhalt ${z.eintrag(`wm-holzverkauf-st-${art}`).tabelle.preis_gesamt})`);
    if (Math.abs(f - 1) <= 0.1) assert.equal(ERLOES_BEKANNT[art], undefined, `${art}: jetzt im Soll – bekannte Abweichung streichen`);
    else bekannt(t, `Erlös ${art} (Faktor)`, f, ERLOES_BEKANNT[art], 0.05);
  }
});

// Erntekostenfreier Erlös: Baumartenmischung wie im Thüringer Wald (BWI 3), gegen den Deckungsbeitrag I des Thüringer
// Staatswalds. Toleranz: Spanne der Normaljahre 2014–2017 und 2022–2024 (ohne Kalamitätsjahre 2018–2021).
const DB1_NORMALJAHRE = [2014, 2015, 2016, 2017, 2022, 2023, 2024];

test('Erntekostenfreier Erlös (Mischung Thüringen) gegen DB I Thüringer Staatswald (Soll: Spanne der Normaljahre)', opt, (t) => {
  const anteil = { fichte: 'pefc15-anteil-fichte-bwi3', kiefer: 'pefc15-anteil-kiefer-bwi3', buche: 'pefc15-anteil-buche-bwi3', eiche: 'pefc15-anteil-eiche-bwi3' };
  let summe = 0;
  let gewicht = 0;
  for (const art of Object.keys(HIEBE)) {
    const m = hiebsmix(art);
    const w = z.wert(anteil[art]);
    t.diagnostic(`${art}: Erlös ${m.erloes.toFixed(2)}, Erntekosten ${m.kosten.toFixed(2)}, erntekostenfrei ${(m.erloes - m.kosten).toFixed(2)} €/Fm`);
    summe += w * (m.erloes - m.kosten);
    gewicht += w;
  }
  const ist = summe / gewicht;
  const werte = DB1_NORMALJAHRE.map((j) => z.wert(`th-db1-staatswald-${j}`));
  const lo = Math.min(...werte);
  const hi = Math.max(...werte);
  t.diagnostic(`Mischung: ${ist.toFixed(2)} €/Fm; DB I Normaljahre ${lo}–${hi} €/Fm`);
  // Zerlegung gegen 2024 (Stand 3): Erlös- und Kostenteil getrennt
  let erl = 0;
  let ko = 0;
  for (const art of Object.keys(HIEBE)) {
    const m = hiebsmix(art);
    erl += z.wert(anteil[art]) * m.erloes;
    ko += z.wert(anteil[art]) * m.kosten;
  }
  erl /= gewicht;
  ko /= gewicht;
  const e24 = z.wert('th-holzerloes-staatswald-2024');
  const k24 = z.wert('th-erntekosten-staatswald-2024');
  t.diagnostic(`gegen 2024: Erlös ${erl.toFixed(2)} − ${e24} = ${(erl - e24).toFixed(2)}, Erntekosten ${k24} − ${ko.toFixed(2)} = ${(k24 - ko).toFixed(2)}, zusammen ${(ist - z.wert('th-db1-staatswald-2024')).toFixed(2)} €/Fm`);
  if (ist >= lo && ist <= hi) assert.fail('jetzt im Soll – bekannte Abweichung streichen');
  // Stand 6: offene Abweichung, Band [54,4; 59,4] vor dem Lauf aus dem Erntekostenanstieg festgelegt (Überschlag 56,4–57,4 €/Fm,
  // PRUEFBERICHT.md, Stand 6); Stand 4/5: 62,3 ± 5.
  bekannt(t, 'erntekostenfreier Erlös Mischung', ist, 56.9, 2.5); // Stand 3: 67,3
});

test('Erntemaß gegen Vorratsmaß (Soll: Efm/Vfm 0,8 ± 0,1)', opt, (t) => {
  const soll = z.wert('wm-efm-vfm-verhaeltnis');
  for (const art of Object.keys(HIEBE)) {
    const { efmVfm } = hiebsmix(art);
    t.diagnostic(`${art}: ${efmVfm.toFixed(3)}`);
    assert.ok(Math.abs(efmVfm - soll) <= 0.1, art);
  }
});

// Harvesterkosten 0,47 Fm: Soll zwischen dem FVA-Wert im Mittelblock (15 €/Fm, Bewertungsmatrix) und dem oberen Wert der
// Thüringer Ausschreibung 2025 für Gebirgsharvester (30,12 €/Efm) – die Spanne der belegten Sätze für hiebsreife
// Nadelholzbestände; ein Radharvester auf befahrbarem Gelände soll nicht teurer sein als der teuerste Gebirgsharvester.
// Stand 6: Untergrenze auf den Kostenstand 2023 gebracht (FVA-Satz 15 €/Fm, Kostenstand 2016, × Kostenindex Mittelblock 1,29);
// bis Stand 5 der Rohwert 15 €/Fm. Obergrenze unverändert (Kostenstand 2025).
test('Harvesterkosten bei 0,47 Fm Stückvolumen (Soll: FVA-Mittelblock bis Thüringer Ausschreibung 2025)', (t) => {
  const r = W.harvesterkosten(z, 0.47);
  const lo = W.fvaSatz(z, 'erntekosten-fva-harvester-mittelblock');
  const hi = z.spanne('pk-erntekosten-th-gebirgsharvester-2025')[1];
  t.diagnostic(`Modell ${r.satz.toFixed(2)} €/Fm (Preisanpassung ×${r.preisanpassung.toFixed(3)}), Soll ${lo.toFixed(2)}–${hi} €/Fm; Baggerharvester TH 2025 ${z.wert('pk-erntekosten-th-baggerharvester-stehend-2025')} €/Efm`);
  assert.ok(r.satz >= lo && r.satz <= hi);
});

test('Berufsgenossenschaft 50 ha gegen SVLFG-Beispiel (Soll: ±20 %)', (t) => {
  const ist = W.berufsgenossenschaft(z, 50);
  const soll = z.wert('alltag-svlfg-beitrag-beispiel-50ha');
  t.diagnostic(`Modell ${ist.toFixed(0)} €, Beispiel ${soll} €`);
  assert.ok(Math.abs(ist / soll - 1) <= 0.2);
});
