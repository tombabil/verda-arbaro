// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Wildkopplung 2: Kalibrierziele (BWI 2022) und unabhängige Prüfsteine (Zaunversuche, Kontrollzaun, BWI-Zaun)
// im gekoppelten Lauf mit dem echten Kern. Kennzeichnung im Titel: [Kalibrierziel], [unabhängig],
// [bedingt unabhängig]. Bekannte Abweichungen: bekannteAbweichung(x, soll, dokumentiert) schlägt an, sobald die
// Abweichung verschwindet oder das dokumentierte Band verlässt. Ergebnisse: PRUEFBERICHT.md, Abschnitt 8.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../kern/index.js';
import * as W from '../index.js';
import { eintrag } from '../parameter.js';
import { bekannteAbweichung } from '../../kern/test/hilfen.js';
import { buchenLauf, einzelversuch, wenigeHektar } from './kopplungslauf.js';

const P = W.PARAMETER;
const kz = (id) => eintrag(id).wert;
const zwischen = (x, [a, b], text) => assert.ok(x >= a && x <= b, `${text}: ${x} nicht in [${a}, ${b}]`);
const REH = { reh: P.arten.reh.referenzdichte };
const REH_ROT = { reh: P.arten.reh.referenzdichte, rot: P.arten.rot.referenzdichte };

test('[Kalibrierziel] Leittriebverbiss bei Verbissdruck 1 und Angebot 1 = BWI 2022 (Thüringen, Tanne/Lärche/Douglasie sechs Länder)', () => {
  const d = { reh: P.arten.reh.referenzdichte, rot: P.population.anteilRotwildgebiete * P.arten.rot.referenzdichte };
  const v = W.verbiss({ dichte: d, angebotsfaktor: 1 }).arten;
  const soll = {
    buche: 'wi-bwi2022-leittriebverbiss-th-buche', fichte: 'wi-bwi2022-leittriebverbiss-th-fichte', kiefer: 'wi-bwi2022-leittriebverbiss-th-kiefer',
    eiche: 'wi-bwi2022-leittriebverbiss-th-eiche', alh: 'wi-bwi2022-leittriebverbiss-th-alh', aln: 'wi-bwi2022-leittriebverbiss-th-aln',
    tanne: 'wi-bwi2022-leittriebverbiss-6l-tanne', laerche: 'wi-bwi2022-leittriebverbiss-6l-laerche', douglasie: 'wi-bwi2022-leittriebverbiss-6l-douglasie',
  };
  for (const [art, id] of Object.entries(soll)) assert.ok(Math.abs(100 * v[art][0].verbiss - kz(id)) < 1e-6, art);
});

test('[Kalibrierziel] Verdünnung: Elastizität aus der BWI; eine Pflanzung von 2 750/ha senkt den Verbiss um weniger als 10 %', () => {
  assert.ok(Math.abs(P.verbiss.verduennungExponent + kz('wi-bwi2022-verbiss-elastizitaet-pflanzenzahl')) < 1e-12);
  const b = K.erzeugeBestand({ flaeche: 1, standort: {} });
  const ref = K.verjuengungReferenzAesung(b.standort);
  K.verjuengungInsGleichgewicht(b);
  const vorher = W.angebotsfaktorAusVerjuengung(b.verjuengung, ref);
  b.verjuengung.tanne[1].n += 2750;
  const nachher = W.angebotsfaktorAusVerjuengung(b.verjuengung, ref);
  zwischen(nachher, [1.2, 2], 'Angebot nach Pflanzung');
  const p = (a) => W.verbiss({ dichte: REH, angebotsfaktor: a }).arten.tanne[1].verbiss;
  assert.ok(p(nachher) / p(vorher) > 0.9, `Verdünnung ${p(nachher) / p(vorher)}`);
  // Sättigung erst bei sehr hohen Pflanzenzahlen: das Hundertfache des Angebots senkt den Verbiss um weniger als die Hälfte
  assert.ok(p(100) / p(1) > 0.5);
});

test('[bedingt unabhängig] BWI 2022: Verbiss hängt kaum von der Pflanzenzahl ab (Querschnitt, gleiche Daten wie die Elastizität)', () => {
  // BWI 2022, sechs Länder: Elastizität −0,119 ± 0,024; Thüringen allein nicht von 0 verschieden (−0,066 ± 0,073).
  const e = kz('wi-bwi2022-verbiss-elastizitaet-pflanzenzahl');
  zwischen(e, [-0.25, 0], 'Elastizität Pflanzenzahl');
  const p = (n) => W.verbiss({ dichte: REH, angebotsfaktor: n / kz('wi-bwi2022-aesungspflanzen-th') }).arten.eiche[0].verbiss;
  zwischen(p(50000) / p(2000), [0.6, 1], 'Verbiss bei 50 000 gegen 2 000 Pflanzen/ha');
});

test('[unabhängig] BWI 2022: Zäune im Mittel nur teilweise wirksam – Modell (Zaun 5 Jahre, ungewartet) gegen gezäunte Traktecken', () => {
  // Verhältnis Leittriebverbiss gezäunt / ungezäunt, Mittel über Buche, Eiche, Edellaub, sonstiges Laub (sechs Länder)
  const arten = ['buche', 'eiche', 'alh', 'aln'];
  const bwi = arten.reduce((s, a) => s + kz(`wi-bwi2022-leittriebverbiss-zaun-6l-${a}`) / kz(`wi-bwi2022-leittriebverbiss-6l-${a}`), 0) / arten.length;
  const ohne = W.verbiss({ dichte: REH }).arten;
  const zaun = W.verbiss({ dichte: REH, schutz: { zaun: { alterJahre: 5 } } }).arten;
  const modell = arten.reduce((s, a) => s + zaun[a][0].verbiss / ohne[a][0].verbiss, 0) / arten.length;
  zwischen(bwi, [0.4, 0.95], 'BWI gezäunt/ungezäunt');
  zwischen(modell, [bwi - 0.25, bwi + 0.25], `Modell ${modell.toFixed(2)} gegen BWI ${bwi.toFixed(2)}`);
});

test('[unabhängig] Zaunversuch Bergmischwald (Elkateb): Tanne ohne Schutz relatives Überleben 0,14 nach 20 Jahren (bekannte Abweichung)', () => {
  // Gekoppelter Einzelversuch: Fichtenschirm 5 % Licht, Reh und Rotwild bei Referenzdichte, gewarteter Zaun.
  const o = { arten: ['tanne', 'buche'], licht: 5, dichte: REH_ROT, jahre: 20 };
  const a = einzelversuch({ ...o, zaun: false });
  const z = einzelversuch({ ...o, zaun: true });
  const soll = kz('wi-tanne-ueberleben-20j-ohne-schutz') / kz('wi-tanne-ueberleben-20j-zaun');
  bekannteAbweichung(a.tanne.leben / z.tanne.leben, [soll / 2, soll * 2], [0.6, 0.9], 'Tanne relatives Überleben');
  // Buche: im Versuch kein Unterschied zwischen den Varianten (elkateb-2009, S. 18). Seit 22.12.2026 im Soll
  // (Artfaktor 0,2 auf das Zusatzsterben der Buche, sa-zusatzsterben-artfaktor); vorher bekannte Abweichung 0,75–0,9.
  zwischen(a.buche.leben / z.buche.leben, [0.9, 1.1], 'Buche relatives Überleben');
  // Höhe: im Versuch 2–4 gegen 21 mm/a (Faktor 0,1–0,2); im Modell wächst die Tanne auch im Zaun viel schneller
  assert.ok(a.tanne.hoehe < z.tanne.hoehe);
  // Band nachgeführt mit Kern Stand 4 (eigene Licht-Höhen-Beziehung der Tanne): vorher [2, 4]
  bekannteAbweichung(z.tanne.hoehe, [0.2, 0.8], [1.0, 1.6], 'Tanne mittlere Höhe im Zaun nach 20 Jahren (m)');
});

test('[unabhängig] Kontrollzaunverfahren Brandenburg: ohne Zaun 36 % weniger Pflanzen nach sechs Jahren (bekannte Abweichung bei Rehwild allein)', () => {
  const o = { arten: ['buche', 'eiche', 'alh', 'tanne'], licht: 15, dichte: REH, jahre: 6 };
  const a = einzelversuch({ ...o, zaun: false });
  const z = einzelversuch({ ...o, zaun: true });
  const s = (x) => Object.values(x).reduce((t, y) => t + y.leben, 0);
  const soll = 1 - kz('wi-kontrollzaun-bb-pflanzen-ohne-zaun-minus') / 100; // 0,64
  bekannteAbweichung(s(a) / s(z), [soll - 0.1, soll + 0.1], [0.85, 1], 'Pflanzen ohne/mit Zaun nach 6 Jahren');
  // mit Rotwild bei Referenzdichte liegt das Modell in der Größenordnung
  const a2 = einzelversuch({ ...o, dichte: REH_ROT, zaun: false });
  const z2 = einzelversuch({ ...o, dichte: REH_ROT, zaun: true });
  zwischen(s(a2) / s(z2), [soll, 0.95], 'mit Rotwild');
});

test('[unabhängig] Entmischung im gekoppelten Buchen-Altbestand: ohne Zaun weniger Eiche und Edellaub über 1,3 m, Buche gewinnt Anteil', () => {
  const ohne = buchenLauf({ zaun: false, abschussFaktor: 1, stichjahre: [10] }).stich[10].arten;
  const mit = buchenLauf({ zaun: true, abschussFaktor: 1, stichjahre: [10] }).stich[10].arten;
  assert.ok(ohne.eiche.ueber13 < 0.85 * mit.eiche.ueber13, `Eiche ${ohne.eiche.ueber13} gegen ${mit.eiche.ueber13}`);
  assert.ok(ohne.alh.ueber13 < 0.95 * mit.alh.ueber13, 'Edellaub');
  assert.ok(ohne.buche.anteilUeber13 > mit.buche.anteilUeber13, 'Buchenanteil');
  // Rangfolge der Verluste: Buche am schwächsten. Bis 23.12.2026 verlor die Eiche am meisten; mit dem berichtigten
  // Eichenverbiss (23,0 statt 30,5 %) liegt sie zwischen Tanne und Edellaub (0,76 gegen 0,70 und 0,82).
  // Geändert mit Kern Stand 4: Die Reihenfolge von Edellaub und Tanne wird nicht mehr verlangt. Der Verlust folgt
  // aus Verbissprozent mal Verweildauer in Äserhöhe; die Tanne wird seltener verbissen als das Edellaub, bleibt
  // im Schatten aber länger im Äser. Welche der beiden mehr verliert, legt keine Quelle fest.
  const r = (a) => ohne[a].ueber13 / mit[a].ueber13;
  assert.ok(r('eiche') < r('alh') && Math.max(r('alh'), r('tanne')) <= r('buche'));
});

test('[bedingt unabhängig] Bejagung auf 1 000 ha: doppelter Abschuss senkt den Eichenverbiss auf weniger als die Hälfte, halber erhöht ihn', () => {
  const v = (af) => buchenLauf({ abschussFaktor: af, stichjahre: [10] }).stich[10];
  const halb = v(0.5); const eins = v(1); const zwei = v(2);
  // Seit 22.12.2026 flach im häufigen Dichtebereich, darunter linear (sa-verbiss-dichte-exponent,
  // sa-verbiss-dichte-untergrenze): doppelter Abschuss führt unter die Untergrenze und wirkt stark; halber Abschuss
  // hebt die Dichte im flachen Bereich und erhöht den Verbiss nur wenig (vorher Soll > 1,3-fach).
  assert.ok(zwei.verbiss.eiche < 0.5 * eins.verbiss.eiche && halb.verbiss.eiche > eins.verbiss.eiche);
  bekannteAbweichung(halb.verbiss.eiche / eins.verbiss.eiche, [1.3, Infinity], [1, 1.3], 'Eichenverbiss halber/einfacher Abschuss');
  // Wirkung auf die Eiche über 1,3 m nach 10 Jahren in derselben Richtung
  assert.ok(zwei.arten.eiche.ueber13 > eins.arten.eiche.ueber13 && eins.arten.eiche.ueber13 > halb.arten.eiche.ueber13);
});

test('[bedingt unabhängig] Szenario „Wenige Hektar“: Zaun wirkt auf die Tanne nur schwach (Befund; Sollbereich ist ein Spielziel, kein Beleg)', async () => {
  const mit = await wenigeHektar('fichtenumbau_zaun', [10]);
  const ohne = await wenigeHektar('fichtenumbau_ohne_zaun', [10]);
  const r = (ohne[10].tanne.n + ohne[10].tanne.einwuchsBaeume) / (mit[10].tanne.n + mit[10].tanne.einwuchsBaeume);
  assert.ok(r < 1);
  // Kein belegter Sollwert für diesen Bestand; geprüft wird, dass der Befund des Prüfberichts (8.3) unverändert ist.
  bekannteAbweichung(r, [0, 0.9], [0.95, 1], 'Tanne ohne/mit Zaun nach 10 Jahren');
});

test('Verbiss in der Öffnung: Aufschlag innerhalb der BWI-Bereiche und unter dem der Käferflächen, ohne Aufschlag wie im Bestand', () => {
  const eingabe = { dichte: { reh: 12 }, angebotsfaktor: 1 };
  const bestand = W.verbiss(eingabe);
  const offen = W.verbiss({ ...eingabe, ort: 'oeffnung' });
  const rate = (v, a) => -Math.log(1 - v.arten[a][1].verbiss);
  const soll = eintrag('sa-verbiss-oeffnung').wert;
  for (const a of Object.keys(bestand.arten)) assert.ok(Math.abs(rate(offen, a) / rate(bestand, a) - soll[a]) < 1e-9, a);
  // BWI offen gegen geschlossen: Der Aufschlag liegt in beiden Inventuren im 95-%-Bereich (Anmerkung der Kennzahl)
  for (const [a, id] of [['buche', 'buche'], ['alh', 'edellaub'], ['eiche', 'eiche']]) {
    for (const j of [2012, 2022]) {
      const [u, o] = eintrag(`vb-lf-bwi-offen-dicht-${id}-${j}`).anmerkung.match(/Bereich (\d,\d+)–(\d,\d+)/).slice(1).map((x) => Number(x.replace(',', '.')));
      assert.ok(soll[a] >= u && soll[a] <= o, `${a} ${j}: ${soll[a]} nicht in ${u}–${o}`);
    }
    assert.ok(offen.arten[a][1].zuwachsfaktor < bestand.arten[a][1].zuwachsfaktor, a);
  }
  for (const [a, id] of [['buche', 'buche'], ['alh', 'bergahorn'], ['aln', 'eberesche'], ['tanne', 'tanne']]) assert.ok(soll[a] < eintrag(`vb-lf-kaeferflaeche-verbiss-${id}`).wert, a);
  for (const a of ['fichte', 'kiefer', 'laerche', 'douglasie', 'aln']) assert.deepEqual(offen.arten[a], bestand.arten[a]);
  assert.throws(() => W.verbiss({ ...eingabe, ort: 'lichtung' }));
});
