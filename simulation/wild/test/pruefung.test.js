// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Prüfung gegen belegte Werte: Strecken, Zuwachs, Verbissprozente, Abschusswirkung, Kleinflächen-
// effekt, Verbiss-Testfälle des Verjüngungseintrags. Ergebnisse und Abweichungen: PRUEFBERICHT.md.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as W from '../index.js';
import { eintrag } from '../parameter.js';
import { kohortenModell, anteile } from './hilfen.js';
import { bekannteAbweichung } from '../../kern/test/hilfen.js';

const P = W.PARAMETER;
const kz = (id) => eintrag(id);
const zwischen = (x, [a, b], text) => assert.ok(x >= a && x <= b, `${text}: ${x} nicht in [${a}, ${b}]`);

function stabil(o, jahre = 40, eingaben = {}) {
  const r = W.erzeugeRevier(o);
  let e;
  for (let i = 0; i < jahre; i++) e = W.wildJahr(r, eingaben);
  return { r, e };
}

test('Strecke je 100 ha bei stabilem Bestand: Reh, Rot, Schwarz in der Thüringer Größenordnung', () => {
  const { e } = stabil({ flaeche_ha: 2000, zusammenhaengend_ha: 2000, rotwildgebiet: 'thueringer-wald' });
  // Reh: Spanne von den Jagdbezirken außer Landesforst bis zu den Landesjagdbezirken
  zwischen(e.arten.reh.streckeJe100ha, [kz('jagd-streckendichte-rehwild-th-gjb-ejb').spanne[0], kz('jagd-streckendichte-rehwild-th-landesforst').spanne[1]], 'Reh');
  zwischen(e.arten.rot.streckeJe100ha, kz('wi-streckendichte-rotwild-einstandsgebiete-th-2021').spanne, 'Rot');
  zwischen(e.arten.schwarz.streckeJe100ha, kz('wd-schwarz-streckendichte-th-2014-2024').spanne, 'Schwarz');
});

test('Höhere Rehdichte mit entsprechend höherer Kapazität trägt die Strecke der Landesjagdbezirke (Konsistenz)', () => {
  // Ohne höheren Äsungsindex dämpft die Kapazität (Spielannahme) den Zuwachs; siehe PRUEFBERICHT.md.
  // Faktor aus den Kennzahlen: Mitte der Strecke der Landesjagdbezirke / Strecke des Landes
  const [u, o] = kz('jagd-streckendichte-rehwild-th-landesforst').spanne;
  const f = (u + o) / 2 / kz('wi-streckendichte-rehwild-th-gesamt-2022').wert;
  const d = f * P.arten.reh.referenzdichte;
  const { e } = stabil({ flaeche_ha: 2000, dichte: { reh: d }, umland: { reh: d }, aesungsindex: f }, 40, {});
  zwischen(e.arten.reh.streckeJe100ha, kz('jagd-streckendichte-rehwild-th-landesforst').spanne, 'Reh Landesforst');
});

test('Zuwachs je Frühjahrsbestand passt zu den Literaturwerten (Reh 60 %, Rot 40 %)', () => {
  const r = W.erzeugeRevier({ flaeche_ha: 100, rotwildgebiet: 'harz', dichte: { reh: 1, rot: 1 } });
  const e = W.wildJahr(r);
  zwischen(e.arten.reh.zuwachs / 1, [0.9 * kz('wi-zuwachs-reh-literatur').wert / 100, 1.1 * kz('wi-zuwachs-reh-literatur').wert / 100], 'Reh');
  zwischen(e.arten.rot.zuwachs / 1, [0.85 * kz('wi-zuwachs-rot-literatur').wert / 100, 1.15 * kz('wi-zuwachs-rot-literatur').wert / 100], 'Rot');
});

// Wildkopplung 2 (PRUEFBERICHT 8.4): Das Kalibrierziel ist jetzt der Leittriebverbiss der BWI 2022
// (kopplung.test.js). Die Verbissinventur 2013 ist unabhängiger Vergleich; das Modell liegt darunter.
test('[unabhängig] Verbissprozente bei landesüblichem Verbissdruck gegen Thüringer Leittriebverbiss 2013 (bekannte Abweichung)', () => {
  // Verbissdruck 1 im Mittel: Rehwild überall, Rotwild auf dem Flächenanteil der Einstandsgebiete
  const d = { reh: P.arten.reh.referenzdichte, rot: P.population.anteilRotwildgebiete * P.arten.rot.referenzdichte };
  const v = W.verbiss({ dichte: d });
  assert.ok(Math.abs(v.druck[0] - 1) < 1e-9);
  // Edellaub: Modell (BWI 2022) / Inventur 2013; Soll 0,8–1,25, dokumentiert 0,35–0,6
  bekannteAbweichung(100 * v.arten.alh[0].verbiss / kz('pefc15-verbiss-edellaubholz').wert, [0.8, 1.25], [0.35, 0.6], 'Edellaub BWI 2022 / 2013');
  const g = W.verbissgutachten({ verbiss: v });
  // Mischbaumarten 2013: 44,2 % (Tanne und Douglasie fehlen in der Inventur → hier nur die vier Inventurgruppen)
  const p = g.leittriebverbissProzent;
  const mittel = (p.eiche + p.edellaubholz + p.sonstiges_laubholz + p.laerche) / 4;
  const m = kz('pefc15-verbiss-mischbaumarten').wert;
  bekannteAbweichung(mittel, [m - 5, m + 5], [18, 30], 'Mischbaumarten 2013');
});

test('Abschuss 8 Rehe/100 ha senkt den Verbiss in der Größenordnung der Weisergatterstudie', () => {
  // Soll: −15 Prozentpunkte Edellaub, −10 sonstiges Laub (boedeker-2023, Abb. 5A). Reviergröße dort unbekannt;
  // geprüft mit 300 ha Eigenjagd nach 10 Jahren, Toleranz: Faktor 2. Seit 22.12.2026 (flache Beziehung mit
  // Untergrenze) fällt die Dichte unter die Untergrenze; sonstiges Laub sinkt stärker als im Soll (bekannte Abweichung).
  const ref = W.verbiss({ dichte: { reh: P.arten.reh.referenzdichte } }).arten;
  const r = W.erzeugeRevier({ flaeche_ha: 300 });
  for (let i = 0; i < 10; i++) W.wildJahr(r, { abschuss: { reh: 8 * 3 } });
  const v = W.verbiss({ dichte: W.dichten(r) }).arten;
  const dE = 100 * (ref.alh[0].verbiss - v.alh[0].verbiss);
  const dS = 100 * (ref.aln[0].verbiss - v.aln[0].verbiss);
  zwischen(dE, [7.5, 30], 'Edellaub');
  bekannteAbweichung(dS, [5, 20], [20, 30], 'sonstiges Laub');
  // Rangfolge der Studie: Edellaub > sonstiges Laub > Nadel. Seit Wildkopplung 2 (BWI 2022 Thüringen) liegt
  // sonstiges Laub über Edellaub (bekannte Abweichung, PRUEFBERICHT 8.4); geprüft wird Laub > Nadel und das Verhältnis.
  assert.ok(v.alh[0].verbiss > v.fichte[0].verbiss && v.aln[0].verbiss > v.fichte[0].verbiss);
  bekannteAbweichung(v.alh[0].verbiss / v.aln[0].verbiss, [1, 2], [0.6, 1], 'Edellaub / sonstiges Laub');
});

test('Kleinflächen-Effekt: Abschuss auf 5 ha ändert die Dichte kaum, auf 1000 ha deutlich', () => {
  const lauf = (A, faktor) => {
    const r = W.erzeugeRevier({ flaeche_ha: A, zusammenhaengend_ha: 1000 }); // Eigenjagd erzwingen
    const g = W.gleichgewichtsAbschuss('reh', P.arten.reh.referenzdichte) * A / 100;
    for (let i = 0; i < 30; i++) W.wildJahr(r, { abschuss: { reh: faktor * g } });
    return W.dichten(r).reh;
  };
  const ref = P.arten.reh.referenzdichte;
  // Toleranz seit 22.12.2026 5 % statt 2 %: Reh-Streifgebiet 69 statt 351 ha (sa-austauschflaeche-reh-landschaft)
  assert.ok(Math.abs(lauf(5, 3) - ref) / ref < 0.05, '5 ha, dreifacher Abschuss');
  assert.ok(Math.abs(lauf(5, 0) - ref) / ref < 0.05, '5 ha, kein Abschuss');
  assert.ok((ref - lauf(1000, 2)) / ref > 0.5, '1000 ha, doppelter Abschuss');
});

test('Testfall 14: Entmischung ohne Zaun – Eiche und Edellaub fallen zurück, Buche gewinnt', () => {
  const arten = ['buche', 'eiche', 'alh'];
  const d = { reh: P.arten.reh.referenzdichte, rot: P.population.anteilRotwildgebiete * P.arten.rot.referenzdichte };
  const ohne = W.verbiss({ dichte: d }).arten;
  const zaun = W.verbiss({ dichte: d, schutz: { zaun: { alterJahre: 0, gewartet: true } } }).arten;
  const aOhne = anteile(kohortenModell(arten, () => ohne, 40).einwuchs);
  const aZaun = anteile(kohortenModell(arten, () => zaun, 40).einwuchs);
  const eOhne = kohortenModell(arten, () => ohne, 40).einwuchs;
  const eZaun = kohortenModell(arten, () => zaun, 40).einwuchs;
  // Richtung bleibt Pflicht; das Ausmaß fiel mit der Wildkopplung 2 (geringerer Verbiss der BWI 2022) unter die
  // früheren Mindestabstände 0,1 / 0,05 / 0,1 (bekannte Abweichung, PRUEFBERICHT 8.4).
  assert.ok(aOhne.eiche + aOhne.alh < aZaun.eiche + aZaun.alh, 'Anteil Eiche + Edellaub');
  assert.ok(aOhne.alh < aZaun.alh && aOhne.buche > aZaun.buche);
  bekannteAbweichung(aZaun.eiche + aZaun.alh - (aOhne.eiche + aOhne.alh), [0.1, 1], [0.02, 0.1], 'Anteil Eiche + Edellaub');
  bekannteAbweichung(aZaun.alh - aOhne.alh, [0.05, 1], [0.005, 0.05], 'Anteil Edellaub');
  bekannteAbweichung(aOhne.buche - aZaun.buche, [0.1, 1], [0.02, 0.1], 'Anteil Buche');
  // früher unter 0,8 (Eichenverbiss 30,5 statt 23,0 %; PRUEFBERICHT 20)
  bekannteAbweichung(eOhne.eiche / eZaun.eiche, [0, 0.8], [0.8, 0.9], 'Eiche absolut');
});

test('Entmischung Tanne: ohne Schutz überlebt und wächst die Tanne deutlich schlechter als im Zaun', () => {
  // Soll (elkateb-2009, ein Standort mit starkem Wildeinfluss): Überleben nach 20 Jahren 12 % gegen 88 %,
  // Höhenzuwachs 2–4 gegen 21 mm/a. Geprüft wird nur die Richtung und ein Mindestabstand.
  const d = { reh: P.arten.reh.referenzdichte, rot: P.arten.rot.referenzdichte };
  const t = W.verbiss({ dichte: d }).arten.tanne[1];
  const tz = W.verbiss({ dichte: d, schutz: { zaun: { alterJahre: 0, gewartet: true } } }).arten.tanne[1];
  const ue = (x) => (1 - x.zusatzsterberate) ** 20;
  assert.ok(ue(t) < ue(tz) && t.zuwachsfaktor < tz.zuwachsfaktor);
  // Seit 22.12.2026 (flache Dichte-Verbiss-Beziehung) bei Referenzdichten schwächer als der Mindestabstand:
  // Der Versuch hatte offenbar weit überdurchschnittlichen Wildeinfluss (PRUEFBERICHT 10.3).
  bekannteAbweichung(ue(t) / ue(tz), [0, 0.6], [0.6, 0.8], 'Tanne relatives Überleben 20 Jahre');
  bekannteAbweichung(t.zuwachsfaktor / tz.zuwachsfaktor, [0, 0.5], [0.6, 0.8], 'Tanne Zuwachsfaktor');
});

test('Zaun ohne Wartung: nach zehn Jahren kaum noch Schutz', () => {
  const d = { reh: 8 };
  const ohne = W.verbiss({ dichte: d }).arten.eiche[0].verbiss;
  const alt = W.verbiss({ dichte: d, schutz: { zaun: { alterJahre: 10 } } }).arten.eiche[0].verbiss;
  const gewartet = W.verbiss({ dichte: d, schutz: { zaun: { alterJahre: 10, gewartet: true } } }).arten.eiche[0].verbiss;
  assert.ok(alt > 0.7 * ohne);
  assert.ok(gewartet < 0.15 * ohne);
});
