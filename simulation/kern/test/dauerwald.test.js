// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Testfälle aus wissen/waldbau/verjuengung-und-mortalitaet-im-einzelbaummodell.md
// (Abschnitt "Testfälle für das Modell"). Sollwerte sind Kennzahlen der Wissensbasis.
// Wo das Modell abweicht, prüft der Test gegen die in PRUEFBERICHT.md dokumentierte
// bekannte Abweichung (Toleranz), nicht gegen eine stillschweigend gelockerte Grenze.
// Seit Stand 3 prüft `bekannteAbweichung` beides: Der Sollbereich bleibt stehen, das Modell muss im
// dokumentierten Band liegen, und der Test schlägt an, sobald die Abweichung verschwindet.
// Kennzeichnung je Test: [unabhängig] Sollwert nicht in der Kalibrierung verwendet; [bedingt unabhängig]
// Sollwert nicht verwendet, aber dieselbe Datenreihe oder Region steckt in einer Kalibriergröße;
// [Kalibrierziel] Sollwert ist Ziel der Kalibrierung, der Test prüft nur die Rechenkette.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as S from '../index.js';
import { KOEFFIZIENTEN as K, totholzK } from '../arten.js';
import { hoehenzuwachs, sterberate, leereVerjuengung, verjuengungGleichgewicht } from '../verjuengung.js';
import { wert, hainichLauf, keulaLauf, reihe, bekannteAbweichung } from './hilfen.js';
import { literatur } from '../arten.js';

const innen = (x, lo, hi, text) => assert.ok(x >= lo && x <= hi, `${text}: ${x.toFixed(2)} nicht in [${lo}, ${hi}]`);

const hainich = hainichLauf();

test('1 Hainich-Gleichgewicht: Zuwachs (Soll 7,2 m³/ha/a, Spanne 6,7–7,7; bekannte Abweichung bis +25 %) [unabhängig]', () => {
  const soll = wert('zuwachs-buchenplenterwald-modell-th');
  assert.equal(soll.wert, 7.2);
  innen(hainich.zuwachs, soll.spanne[0], soll.wert * 1.25, 'Zuwachs');
});

test('1 Hainich-Gleichgewicht: Vorrat und Stammzahl stabil (± 10 % über 50 Jahre) [unabhängig]', () => {
  // Stand 2 hatte die Vorratsgrenze auf 1,12 geweitet; Stand 3 setzte sie auf den Sollwert zurück (1,098).
  // Stand 4: Das Alterssterben dicker Buchen gilt nur ungenutzt; der genutzte Plenterwald erreichte 1,108
  // (bekannte Abweichung 1,10–1,13). 20.12.2026 (Lichtkoeffizient Buche 0,146): 1,088, wieder im Sollbereich;
  // die bekannte Abweichung ist aufgehoben (Prüfbericht Abschnitt 16).
  innen(hainich.ende.V / hainich.start.V, 0.9, 1.1, 'Vorrat Ende/Start');
  innen(hainich.ende.N / hainich.start.N, 0.9, 1.1, 'Stammzahl Ende/Start');
});

test('1 Hainich-Gleichgewicht: Einwuchs in der Bilanzspanne (Soll 4 bis Nutzung + Sterben, etwa 17/ha/a) [bedingt unabhängig]', () => {
  // Der Sollwert "etwa 60" ist umstritten (Wissensbasis, Testfall 1): Er passt nicht zur Nutzung derselben
  // Tabelle. Geprüft wird die belegbare Spanne: unten das Langula-Gleichgewicht (slp-schuetz-einwuchs-abgeleitet),
  // oben die Massenbilanz der Nutzung (slp-einwuchs-massenbilanz-hessenmoeller) plus das Sterben im Lauf.
  // Bedingt unabhängig: Die Ansamung ist an Hainich-Flächen der Exploratorien und am Verjüngungsvorrat des
  // Thüringer Buchenplenterwalds kalibriert (nächster Test), nicht am Einwuchs dieses Falls.
  const unten = wert('slp-schuetz-einwuchs-abgeleitet').spanne[0];
  const oben = wert('slp-einwuchs-massenbilanz-hessenmoeller').wert + hainich.mortalitaetN;
  innen(hainich.einwuchs, unten, oben, 'Einwuchs');
});

test('1 Hainich: Verjüngungsvorrat über 3 m im Gleichgewicht (Soll 890/ha bei 23,8 m²/ha) [Kalibrierziel]', () => {
  // Ziel der Kalibrierung von Höhenzuwachsfaktor über 3 m und Ansamung (koeffizienten.json →
  // verjuengung.kalibrierung_stand3); prüft nur, dass der Kern dieselbe Rechnung macht.
  const soll = wert('verjuengung-buchenplenterwald-th').wert;
  const g = wert('grundflaeche-buchenplenterwald-ziel-th').spanne;
  const G = (g[0] + g[1]) / 2;
  const verj = leereVerjuengung();
  const licht = S.bodenlicht({ G, anteile: { buche: 1 } });
  verjuengungGleichgewicht(verj, licht, { buche: 1 }, S.ansamungsrate({ ansamungQuelle: 'buchen_dauerwald' }));
  const ueber3 = S.HOEHENKLASSEN.reduce((t, [lo], k) => t + (lo >= 3 ? verj.buche[k].n : 0), 0);
  innen(ueber3 / soll, 0.98, 1.02, 'Pflanzen über 3 m / Soll');
});

const ohne = keulaLauf({ nutzung: false, jahre: 45 });

test('2 Keula ohne Nutzung: Vorrat nach 45 Jahren (Soll 775 m³/ha ± 10 %; bekannte Abweichung Stand 3: −30 … −20 %) [unabhängig]', () => {
  // Stand 1/2: Band −25 … +10 %. Stand 3: stetiges Dichtesterben ab etwa 35 m²/ha und das Alterssterben
  // dicker Buchen senken den Vorrat auf etwa 580 (Prüfbericht Stand 3, Abschnitt Sterben).
  const soll = wert('vorrat-keula-ungenutzt-2008').wert;
  bekannteAbweichung(ohne.ende.V / soll, [0.9, 1.1], [0.7, 0.8], 'Vorrat/Soll');
});

test('2 Keula ohne Nutzung: Einwuchs bricht ein (Soll unter 25 % des Anfangs; bekannte Abweichung seit 22.12.2026: 25–50 %) [unabhängig]', () => {
  // Mechanismus: Restlicht-Untergrenze unter Laubholz (vm-licht-tiefschatten-urwald) hält die Schicht am
  // Leben; die Exploratorien zeigen bei G über 35 m²/ha noch etwa 3,7 Einwüchse je ha und Jahr.
  // Stand 3/4: Band 25–50 % (0,42). 20.12.2026: Mit c Buche 0,146 liegt reine Buche schon ab G = 23,8 m²/ha
  // auf der Untergrenze (3,1 %); Keula startet bei 23,4 m²/ha, der Einwuchs hängt danach kaum noch von G ab
  // (0,66). Verschlechterung, Sollbereich unverändert (Prüfbericht Abschnitt 16).
  // 22.12.2026 (Stand 6, weiche Untergrenze, Prüfbericht Abschnitt 20): über der Untergrenze sinkt das Licht mit
  // G weiter (c2 = 0,02 je m²/ha); Verhältnis 0,43, wieder im Band von Stand 3/4. Sollbereich unverändert.
  const erst = ohne.verlauf[0].einwuchs5;
  const letzt = ohne.verlauf[ohne.verlauf.length - 1].einwuchs5;
  bekannteAbweichung(letzt / erst, [0, 0.25], [0.25, 0.5], `Einwuchs ${erst.toFixed(1)} → ${letzt.toFixed(1)}, Verhältnis`);
});

test('2 Keula ohne Nutzung: Stammzahl (Soll 232/ha; bekannte Abweichung: Modell deutlich höher, höchstens 3fach)', () => {
  innen(ohne.ende.N, 232, 3 * 232, 'Stammzahl');
});

test('3 Keula mit Plenternutzung 1957–2011: Vorrat (Soll 377 m³/ha, ± 15 %)', () => {
  const r = keulaLauf({ nutzung: true, jahre: 54 });
  innen(r.ende.V, 377 * 0.85, 377 * 1.15, 'Vorrat');
  // Stammzahl Soll 262/ha: bekannte Abweichung, das Modell hält die Zielkurve von 409 Stämmen je ha
  innen(r.ende.N, 262, 2.2 * 262, 'Stammzahl');
});

test('7 Strukturverlust ohne Nutzung nach 20–50 Jahren (Maß: Einwuchs unter 25 % des Ausgangswerts; bekannte Abweichung: kein Verlust in 45 Jahren, kleinstes Verhältnis seit 22.12.2026 25–50 %) [unabhängig]', () => {
  // Gleicher Mechanismus wie Testfall 2 (Einwuchs). Geprüft wird das kleinste Verhältnis zum Anfang.
  // Band Stand 3/4: 25–50 %; 20.12.2026 (c Buche 0,146): 50–80 %; 22.12.2026 (Stand 6): 25–50 %, siehe Testfall 2.
  const s = wert('strukturverlust-ohne-nutzung-plenter-ch').spanne;
  const erst = ohne.verlauf[0].einwuchs5;
  const jahr = ohne.verlauf.find((v) => v.einwuchs5 < 0.25 * erst)?.jahr;
  if (jahr != null) {
    innen(jahr, s[0], s[1], 'Jahr des Strukturverlusts');
    throw new Error(`Strukturverlust im Jahr ${jahr} – bekannte Abweichung im Prüfbericht aufheben`);
  }
  const kleinst = Math.min(...ohne.verlauf.map((v) => v.einwuchs5)) / erst;
  bekannteAbweichung(kleinst, [0, 0.25], [0.25, 0.5], 'kleinstes Einwuchsverhältnis');
});

test('Totholz im ungenutzten Buchenwald: Netto-Anreicherung über 50 Jahre bis zum oberen Quartil der Reservate [unabhängig]', () => {
  // Der Zugang folgt aus dem Sterben und steigt mit dem Alter; ein fester Zugang ist nirgends gesetzt (Prüfbericht 23).
  const r = (q) => new Map(wert(`et-bu-h325-${q}`).reihe).get(120);
  let summe = 0;
  const jahre = 50;
  for (const startwert of [501, 502, 503]) {
    const zufall = S.erzeugeZufall(startwert);
    const b = S.ausErtragstafel({
      art: 'buche', flaeche: 1, alter: 120, N: r('stammzahl'), dg: r('dg'), dweise: r('dg') * 1.12,
      standort: { hoehenstufe: 'submontan', bonitaet: { buche: 32.5 }, nutzung: 'ungenutzt' }, zufall,
    });
    for (let j = 1; j <= jahre; j++) S.schritt(b, j, zufall);
    summe += S.kenngroessen(b).totholz / 3;
  }
  innen(summe / jahre, wert('nr3-struktur-totholz-anreicherung-netto-median').spanne[0],
    wert('nr3-struktur-totholz-anreicherung-oberes-quartil-mitteleuropa').wert, 'Netto-Anreicherung m³/ha/a');
  innen(summe, ...wert('totholz-urwald-uholka').spanne, 'Vorrat m³/ha');
});

test('8 Hintergrundsterblichkeit ungenutzt (Soll 1,0–2,0 %/a; bekannte Abweichung: 0,4–1,0 %/a) [unabhängig]', () => {
  // Stand 1 lag mit 1,35 %/a nur deshalb im Sollbereich, weil die Dichteobergrenze in den Jahren
  // 41–45 schlagartig etwa 230 Bäume je ha entnahm (Schwelleneffekt, PRUEFBERICHT.md Stand 2).
  // Stand 2 hatte die Untergrenze auf 0,3 geweitet; Stand 3 setzt den Sollbereich zurück und führt die
  // Lücke als bekannte Abweichung: Die Exploratorien (Hainich, ungenutzt, G 22–44, 2009–2016) zeigen selbst
  // nur 0,26 %/a (kk-sterberate-hainich-ungenutzt-2009-2016), Etzold und Hülsmann 1,0–2,0 %/a (Widerspruch
  // der Quellen, Prüfbericht Stand 3).
  bekannteAbweichung(ohne.mortalitaetProzent, [1.0, 2.0], [0.4, 1.0], 'Sterberate %/a');
});

test('9 Dichtegrenze Buche ≈ 43 m²/ha, Fichte ≈ 60 m²/ha [Kalibrierziel: Modellregel]', () => {
  // Stand 3 ersetzt die harte Grenze durch stetiges Dichtesterben; die harte Grenze greift nur noch als
  // Sicherung beim sicherung_faktor · Gmax. Die Prüfung "nicht dauerhaft über der Grenze" lautet deshalb:
  // Höchstwert unter der Sicherung, Mittel der Jahre ab 30 m Oberhöhe höchstens 3 % über der Grenze.
  const sich = K.mortalitaet.dichtesterben?.sicherung_faktor ?? 1;
  for (const [art, t, h, h100, grenze] of [['buche', 'bu', 'h325', 32.5, 42.7], ['fichte', 'fi', 'h35', 35, 60.1]]) {
    const g = (x) => reihe(`et-${t}-${h}-${x}`);
    const zufall = S.erzeugeZufall(5);
    const b = S.ausErtragstafel({
      art, flaeche: 1, alter: 60, N: g('stammzahl').get(60), dg: g('dg').get(60), dweise: g('dweise').get(60),
      oberhoehe: g('oberhoehe').get(60), mittelhoehe: g('mittelhoehe').get(60), standort: { bonitaet: h100 }, zufall,
    });
    let maxG = 0;
    let summe = 0;
    let n = 0;
    for (let j = 1; j <= 100; j++) {
      S.schritt(b, 60 + j, zufall);
      const k = S.kenngroessen(b);
      if (k.oberhoehe >= 30) { maxG = Math.max(maxG, k.G); summe += k.G; n += 1; }
    }
    assert.ok(maxG > 0.9 * grenze && maxG <= sich * grenze, `${art}: Höchstwert ${maxG.toFixed(1)}`);
    assert.ok(summe / n <= 1.03 * grenze, `${art}: Mittel ${(summe / n).toFixed(1)}`);
  }
});

test('10 Verjüngung im tiefen Schatten (Buche 3,7 %/a, Ahorn 12–14 %/a; bekannte Abweichung bis Faktor 1,5)', () => {
  const buche = sterberate('buche', 2.5);
  const ahorn = sterberate('alh', 2.5); // ALH nutzt die Ahorn-Sterberate
  innen(buche, 0.037, 0.037 * 1.5, 'Buche');
  innen(ahorn, 0.12, 0.14 * 1.5, 'Ahorn');
});

test('11 Licht und Höhenzuwachs: Buche 50 cm bei vollem Licht etwa 20 cm/a; Buche schneller als Eiche', () => {
  innen(hoehenzuwachs('buche', 100, 0.5) * 100, 15, 25, 'Buche cm/a');
  for (const l of [5, 12, 30]) assert.ok(hoehenzuwachs('buche', l, 0.5) > hoehenzuwachs('eiche', l, 0.5));
  // 90 % des Höchstzuwachses: Buche bei etwa 12 % Licht
  const anteil = (art, l) => hoehenzuwachs(art, l, 0.5) / hoehenzuwachs(art, 100, 0.5);
  innen(anteil('buche', 12), 0.85, 0.95, 'Buche Anteil bei 12 %');
});

test('11b Tanne im Zaun unter Schirm: 20 Jahre ab 26 cm (El Kateb: Mittel 21 mm/a, die 100 höchsten je ha bis 236 cm) [bedingt unabhängig]', () => {
  // Stand 4: Die Tanne hat eine eigene Licht-Höhen-Beziehung (kk-hoehe-licht-tanne-*, Ardennen); bis Stand 3 lieh
  // sie die der Buche und wuchs bei 5 % Licht in 20 Jahren 2,9 m. Prüfstein ist der Zaunversuch im Bergmischwald
  // (Überschirmung 63 %, Licht nicht gemessen): Eine mittlere Tanne bei 5 % Licht soll mehr als das Mittel der
  // Fläche (0,42 m, Schäden eingeschlossen) und weniger als die 100 höchsten (2,10 m) zulegen.
  const zuwachs20 = (art, licht) => {
    let h = 0.26;
    for (let t = 0; t < 20; t++) h += hoehenzuwachs(art, licht, h);
    return h - 0.26;
  };
  innen(zuwachs20('tanne', 5), 0.021 * 20, 2.36 - 0.26, 'Tanne 5 % Licht, m in 20 Jahren');
  for (const l of [3, 5, 10]) assert.ok(zuwachs20('tanne', l) < zuwachs20('buche', l), `Tanne langsamer als Buche bei ${l} %`);
});

test('12 Lichtdurchlass: Eiche 15 / 35 m²/ha etwa 29 / 8 %; Buche mittlerer Dichte unter 5 %', () => {
  const licht = (art, G) => S.bodenlicht({ G, anteile: { [art]: 1 } });
  innen(licht('eiche', 15), 24, 34, 'Eiche 15 m²/ha');
  innen(licht('eiche', 35), 5, 11, 'Eiche 35 m²/ha');
  assert.ok(licht('buche', 28) < 5);
});

test('13 Totholz-Halbwertszeiten 13 / 21 / 22 Jahre (Buche, Fichte, Kiefer)', () => {
  for (const [art, id] of [['buche', 'vm-totholz-halbwert-buche'], ['fichte', 'vm-totholz-halbwert-fichte'], ['kiefer', 'vm-totholz-halbwert-kiefer']]) {
    const soll = wert(id).wert;
    const b = S.erzeugeBestand({ flaeche: 1, standort: { ansamung: 0 } });
    b.totholz[art] = 100;
    const zufall = S.erzeugeZufall(1);
    let jahr = 0;
    while (b.totholz[art] > 50) S.schritt(b, ++jahr, zufall);
    assert.ok(Math.abs(jahr - soll) <= 1, `${art}: ${jahr} Jahre, k = ${totholzK(art)}`);
  }
});

// --- Testfälle 15–18 (Stand 3) ----------------------------------------------------------------

/** Ungenutzter Buchenbestand mit breiter Durchmesserverteilung, auf die Grundfläche g skaliert. */
function breiterBuchenbestand(g) {
  const a0 = literatur('stammzahlkurve-parameter-a-zd65-th').wert;
  const erzeuge = (sk) => S.ausVerteilung({ flaeche: 4, zufall: S.erzeugeZufall(11), klassen: S.plenterKlassen(a0 * sk, 105, 'buche') });
  let lo = 0.2;
  let hi = 3;
  for (let i = 0; i < 30; i++) {
    const mi = (lo + hi) / 2;
    if (S.kenngroessen(erzeuge(mi)).G < g) lo = mi;
    else hi = mi;
  }
  return erzeuge((lo + hi) / 2);
}

test('15 U-Kurve des Sterbens im ungenutzten Buchenwald (Holzwarth, G etwa 36 m²/ha)', async (t) => {
  const g = wert('slp-holzwarth-grundflaeche-1999').wert;
  const b = breiterBuchenbestand(g);
  // Stand 4: Das Alterssterben dicker Buchen gilt nur ungenutzt; Holzwarths Fläche ist seit 1997 ungenutzt.
  b.standort.nutzung = 'ungenutzt';
  const kon = S.konkurrenz(b.baeume);
  kon.gmax = K.mortalitaet.dichtesterben ? S.dichtegrenze(kon, S.oberhoehe(b.baeume)) : 0;
  const rate = (d0, d1) => {
    let s = 0;
    let n = 0;
    for (const x of b.baeume) {
      if (x.bhd < d0 || x.bhd >= d1) continue;
      s += 100 * S.sterbewahrscheinlichkeit(x, S.baumKontext(x, kon, b.standort)) * x.n;
      n += x.n;
    }
    return s / n;
  };
  const r = (d) => rate(d - 2.5, d + 2.5);
  await t.test('80 und 100 cm (Soll 0,9 / 2,4 %/a ± 25 %) [Kalibrierziel]', () => {
    // Form exp(a + b·(BHD − 80)/10) an 60/80/100 cm über dem BWI-Grundmodell kalibriert.
    for (const d of [80, 100]) {
      const soll = wert(`slp-holzwarth-buche-sterben-bhd${String(d).padStart(3, '0')}`).wert;
      innen(r(d) / soll, 0.75, 1.25, `${d} cm (${r(d).toFixed(2)} %/a)`);
    }
  });
  await t.test('30–50 cm am niedrigsten, etwa 0,2 %/a (Faktor 2) [unabhängig]', () => {
    const soll = wert('slp-holzwarth-buche-sterben-bhd040').wert;
    innen(r(40) / soll, 0.5, 2, `40 cm (${r(40).toFixed(2)} %/a)`);
    assert.ok(r(40) < r(10) && r(40) < r(80), 'Minimum nicht bei 30–50 cm');
  });
  await t.test('10 cm (Soll 1,2 %/a, Faktor 1,5) [unabhängig]', () => {
    // Widerspruch der Quellen: Holzwarth (Weberstedter Holz) 1,2 %/a bei 10 cm, die ungenutzten
    // Exploratorien-Flächen im Hainich 0,47 %/a bei 7–12 cm (kk-sterberate-hainich-buche-7-12cm).
    const soll = wert('slp-holzwarth-buche-sterben-bhd010').wert;
    // Das Modell liegt am unteren Rand (Prüfbericht Stand 3).
    innen(r(10), soll / 1.5, soll * 1.5, '10 cm %/a');
  });
});

test('16 Gleichgewicht Buchen-Plenterwald Langula (Schütz, G 22 m²/ha, Zieldurchmesser über 80 cm)', async (t) => {
  // Langula gehört zum Genossenschaftswald, den Hessenmöller als "Hainich" führt (Wissensbasis):
  // bedingt unabhängig zum Kalibrierziel Verjüngungsvorrat (Testfall 1).
  const zd = 80;
  const gSoll = wert('slp-schuetz-gleichgewicht-grundflaeche').wert;
  const a0 = literatur('stammzahlkurve-parameter-a-zd65-th').wert;
  let best = null;
  for (let sk = 0.5; sk <= 1.2 + 1e-9; sk += 0.01) {
    const g = S.kenngroessen(S.ausVerteilung({ flaeche: 4, zufall: S.erzeugeZufall(7), klassen: S.plenterKlassen(a0 * sk, zd, 'buche') })).G;
    if (!best || Math.abs(g - gSoll) < Math.abs(best.g - gSoll)) best = { sk, g };
  }
  const a = a0 * best.sk;
  // Start nach der Thüringer Zielkurve, auf die Langula-Grundfläche skaliert
  const zuf = S.erzeugeZufall(7);
  const st = S.ausVerteilung({ flaeche: 4, zufall: zuf, klassen: S.plenterKlassen(a, zd, 'buche'), standort: { ansamungHintergrund: { buche: 1 }, ansamungQuelle: 'buchen_dauerwald' } });
  S.verjuengungInsGleichgewicht(st);
  const turnus = literatur('eingriffsturnus-buchenplenterwald-hainich').wert;
  const n812 = () => st.baeume.filter((x) => x.bhd >= 8 && x.bhd < 12).reduce((s, x) => s + x.n, 0);
  const k0 = S.kenngroessen(st);
  let zuw = 0;
  let ein = 0;
  let n812s = 0;
  for (let j = 1; j <= 50; j++) {
    const r = S.schritt(st, j, zuf);
    zuw += r.zuwachsV;
    ein += r.einwuchs.reduce((s, x) => s + x.n, 0);
    n812s += n812();
    if (j % turnus === 0) S.plenterhieb(st, { zieldurchmesser: zd, a });
  }
  const k1 = S.kenngroessen(st);
  await t.test('stabil über 50 Jahre (G und N ± 10 %) [bedingt unabhängig]', () => {
    innen(k1.G / k0.G, 0.9, 1.1, 'G Ende/Start');
    innen(k1.N / k0.N, 0.9, 1.1, 'N Ende/Start');
  });
  await t.test('Bäume in 8–12 cm (Soll 99/ha ± 25 %; bekannte Abweichung: 50–75) [bedingt unabhängig]', () => {
    const soll = wert('slp-schuetz-gleichgewicht-n-8-12').wert;
    bekannteAbweichung(n812s / 50, [0.75 * soll, 1.25 * soll], [50, 75], 'N 8–12 cm');
  });
  await t.test('Zuwachs (Soll 8,1 m³/ha/a Schaftholz, Derbholz etwa 21 % mehr; bekannte Abweichung: 5,5–7,5) [unabhängig]', () => {
    const soll = wert('slp-schuetz-gleichgewicht-zuwachs').wert;
    bekannteAbweichung(zuw / 50, [0.9 * soll, 1.21 * 1.1 * soll], [5.5, 7.5], 'Zuwachs m³/ha/a');
  });
  await t.test('Einwuchs (Soll 4–6/ha/a, eigene Rechnung; bekannte Abweichung: 8–15) [bedingt unabhängig]', () => {
    const soll = wert('slp-schuetz-einwuchs-abgeleitet').spanne;
    bekannteAbweichung(ein / 50, soll, [8, 15], 'Einwuchs');
  });
});

test('17 Kippschwelle des Nachwuchses: 10-cm-Buche bei 20 / 22 / 25 / 27 m²/ha (Schütz)', async (t) => {
  const bon = K.arten.buche.bonitaet_mittel_thueringen_m;
  const mm = (G) => {
    // Plenterwald: ein 10-cm-Baum steht unter fast der ganzen Grundfläche (BAL = G).
    const ig = S.grundflaechenzuwachs({ art: 'buche', bhd: 10 }, { G, Dq: 30, bal: G, bonitaet: bon, hoehenstufe: 'planar_kollin', niveau2012: false });
    return (S.neuerBhd(10, ig) - 10) * 10;
  };
  await t.test('20 und 22 m²/ha (Soll 2,2 / 1,7 mm/a ± 30 %; bekannte Abweichung 20 m²/ha: 1,2–1,5 mm/a) [unabhängig]', () => {
    // Stand 4: Die Wachstumsminderung folgt den stark unterdrückten Buchen der BWI (u ab 0,4: beobachtet 3,54,
    // Modell 3,49 cm²/a; Stand 3: 4,07). Bei BAL = G = 20 m²/ha ergibt das 1,38 statt 2,2 mm/a (Prüfbericht Stand 4).
    const s20 = wert('slp-schuetz-zuwachs-bhd10-g20').wert;
    bekannteAbweichung(mm(20), [0.7 * s20, 1.3 * s20], [1.2, 1.5], '20 m²/ha mm/a');
    innen(mm(22) / wert('slp-schuetz-zuwachs-bhd10-g22').wert, 0.7, 1.3, `22 m²/ha (${mm(22).toFixed(2)} mm/a)`);
    assert.ok(mm(20) > mm(22) && mm(22) > mm(25) && mm(25) > mm(27), 'nicht fallend');
  });
  await t.test('25 und 27 m²/ha (Soll 0,8 / nahe 0 mm/a; bekannte Abweichung: 1,2–2,0 mm/a) [unabhängig]', () => {
    // Die BWI (Thüringen) stützt keine scharfe Schwelle: stark unterdrückte 10-cm-Buchen wachsen dort bei
    // 32–40 m²/ha noch etwa 1,2 mm/a. Das Modell folgt der BWI (Prüfbericht Stand 3, Abschnitt Sterben 3c).
    const s25 = wert('slp-schuetz-zuwachs-bhd10-g25').wert;
    bekannteAbweichung(mm(25), [0.7 * s25, 1.3 * s25], [1.2, 2.0], '25 m²/ha mm/a');
    bekannteAbweichung(mm(wert('slp-schuetz-zuwachs-null-bhd10').wert), [0, 0.3], [1.2, 2.0], '27 m²/ha mm/a');
  });
});

test('18 Licht unter Nadelholz bei 20 und 40 m²/ha (Sonohat)', async (t) => {
  const licht = (art, G) => S.bodenlicht({ G, anteile: { [art]: 1 } });
  const soll = (b, G) => 100 * Math.exp(-wert(b).wert * G);
  await t.test('Fichte, Douglasie, Lärche (± 1,5 Prozentpunkte) [Kalibrierziel: Koeffizient übernommen]', () => {
    for (const art of ['fichte', 'douglasie', 'laerche']) {
      for (const G of [20, 40]) {
        const s = soll(`slp-sonohat-b-${art}`, G);
        assert.ok(Math.abs(licht(art, G) - s) <= 1.5, `${art} ${G}: ${licht(art, G).toFixed(1)} statt ${s.toFixed(1)}`);
      }
    }
  });
  await t.test('Kiefer (Soll 39 / 15 % ± 5 Prozentpunkte; bekannte Abweichung: 45–55 / 20–30 %) [unabhängig]', () => {
    // Der Kern nutzt für Kiefer vm-licht-grundflaeche-koeff-kiefer (0,034). Sonohat misst in 20–35 Jahre
    // alten Beständen 0,048, in 60–100 Jahre alten 0,041–0,023 (slp-sonohat-3s-kiefer-alter60-100): Der
    // Kernwert gilt für ältere Kiefern, eine Altersabhängigkeit fehlt im Kern.
    const s20 = soll('slp-sonohat-b-kiefer', 20);
    const s40 = soll('slp-sonohat-b-kiefer', 40);
    bekannteAbweichung(licht('kiefer', 20), [s20 - 5, s20 + 5], [45, 55], 'Kiefer 20 m²/ha');
    bekannteAbweichung(licht('kiefer', 40), [s40 - 5, s40 + 5], [20, 30], 'Kiefer 40 m²/ha');
  });
});
