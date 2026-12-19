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
  zwischen(e.arten.schwarz.streckeJe100ha, [0.5 * 1.49, 2 * 1.49], 'Schwarz');
});

test('Höhere Rehdichte mit entsprechend höherer Kapazität trägt die Strecke der Landesjagdbezirke (Konsistenz)', () => {
  // Ohne höheren Äsungsindex dämpft die Kapazität (Spielannahme) den Zuwachs; siehe PRUEFBERICHT.md.
  const f = 6.0 / 3.35;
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

test('Verbissprozente bei landesüblichem Verbissdruck = Thüringer Leittriebverbiss 2013', () => {
  // Verbissdruck 1 im Mittel: Rehwild überall, Rotwild auf dem Flächenanteil der Einstandsgebiete
  const d = { reh: P.arten.reh.referenzdichte, rot: P.population.anteilRotwildgebiete * P.arten.rot.referenzdichte };
  const v = W.verbiss({ dichte: d });
  assert.ok(Math.abs(v.druck[0] - 1) < 1e-9);
  const soll = { fichte: 'pefc15-verbiss-fichte', kiefer: 'pefc15-verbiss-kiefer', buche: 'pefc15-verbiss-buche', eiche: 'pefc15-verbiss-eiche', alh: 'pefc15-verbiss-edellaubholz', laerche: 'wi-leittriebverbiss-th-2013-laerche', aln: 'wi-leittriebverbiss-th-2013-sonstiges-laubholz' };
  for (const [art, id] of Object.entries(soll)) {
    assert.ok(Math.abs(100 * v.arten[art][0].verbiss - kz(id).wert) < 1e-6, art);
  }
  const g = W.verbissgutachten({ verbiss: v });
  // Mischbaumarten 2013: 44,2 % (Tanne und Douglasie fehlen in der Inventur → hier nur die vier Inventurgruppen)
  const p = g.leittriebverbissProzent;
  const mittel = (p.eiche + p.edellaubholz + p.sonstiges_laubholz + p.laerche) / 4;
  zwischen(mittel, [kz('pefc15-verbiss-mischbaumarten').wert - 5, kz('pefc15-verbiss-mischbaumarten').wert + 5], 'Mischbaumarten');
});

test('Abschuss 8 Rehe/100 ha senkt den Verbiss in der Größenordnung der Weisergatterstudie', () => {
  // Soll: −15 Prozentpunkte Edellaub, −10 sonstiges Laub (boedeker-2023, Abb. 5A). Reviergröße dort unbekannt;
  // geprüft mit 300 ha Eigenjagd nach 10 Jahren, Toleranz: Faktor 2.
  const ref = W.verbiss({ dichte: { reh: P.arten.reh.referenzdichte } }).arten;
  const r = W.erzeugeRevier({ flaeche_ha: 300 });
  for (let i = 0; i < 10; i++) W.wildJahr(r, { abschuss: { reh: 8 * 3 } });
  const v = W.verbiss({ dichte: W.dichten(r) }).arten;
  const dE = 100 * (ref.alh[0].verbiss - v.alh[0].verbiss);
  const dS = 100 * (ref.aln[0].verbiss - v.aln[0].verbiss);
  zwischen(dE, [7.5, 30], 'Edellaub');
  zwischen(dS, [5, 20], 'sonstiges Laub');
  // Rangfolge wie in der Studie: Edellaub > sonstiges Laub > Nadel
  assert.ok(v.alh[0].verbiss > v.aln[0].verbiss && v.aln[0].verbiss > v.fichte[0].verbiss);
});

test('Kleinflächen-Effekt: Abschuss auf 5 ha ändert die Dichte kaum, auf 1000 ha deutlich', () => {
  const lauf = (A, faktor) => {
    const r = W.erzeugeRevier({ flaeche_ha: A, zusammenhaengend_ha: 1000 }); // Eigenjagd erzwingen
    const g = W.gleichgewichtsAbschuss('reh', P.arten.reh.referenzdichte) * A / 100;
    for (let i = 0; i < 30; i++) W.wildJahr(r, { abschuss: { reh: faktor * g } });
    return W.dichten(r).reh;
  };
  const ref = P.arten.reh.referenzdichte;
  assert.ok(Math.abs(lauf(5, 3) - ref) / ref < 0.02, '5 ha, dreifacher Abschuss');
  assert.ok(Math.abs(lauf(5, 0) - ref) / ref < 0.02, '5 ha, kein Abschuss');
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
  assert.ok(aOhne.eiche + aOhne.alh < aZaun.eiche + aZaun.alh - 0.1, 'Anteil Eiche + Edellaub');
  assert.ok(aOhne.alh < aZaun.alh - 0.05, `ALH ${aOhne.alh} vs ${aZaun.alh}`);
  assert.ok(aOhne.buche > aZaun.buche + 0.1, `Buche ${aOhne.buche} vs ${aZaun.buche}`);
  assert.ok(eOhne.eiche < 0.8 * eZaun.eiche, 'Eiche absolut');
});

test('Entmischung Tanne: ohne Schutz überlebt und wächst die Tanne deutlich schlechter als im Zaun', () => {
  // Soll (elkateb-2009, ein Standort mit starkem Wildeinfluss): Überleben nach 20 Jahren 12 % gegen 88 %,
  // Höhenzuwachs 2–4 gegen 21 mm/a. Geprüft wird nur die Richtung und ein Mindestabstand.
  const d = { reh: P.arten.reh.referenzdichte, rot: P.arten.rot.referenzdichte };
  const t = W.verbiss({ dichte: d }).arten.tanne[1];
  const tz = W.verbiss({ dichte: d, schutz: { zaun: { alterJahre: 0, gewartet: true } } }).arten.tanne[1];
  const ue = (x) => (1 - x.zusatzsterberate) ** 20;
  assert.ok(ue(t) / ue(tz) < 0.6);
  assert.ok(t.zuwachsfaktor < 0.5 * tz.zuwachsfaktor);
});

test('Zaun ohne Wartung: nach zehn Jahren kaum noch Schutz', () => {
  const d = { reh: 8 };
  const ohne = W.verbiss({ dichte: d }).arten.eiche[0].verbiss;
  const alt = W.verbiss({ dichte: d, schutz: { zaun: { alterJahre: 10 } } }).arten.eiche[0].verbiss;
  const gewartet = W.verbiss({ dichte: d, schutz: { zaun: { alterJahre: 10, gewartet: true } } }).arten.eiche[0].verbiss;
  assert.ok(alt > 0.7 * ohne);
  assert.ok(gewartet < 0.15 * ohne);
});
