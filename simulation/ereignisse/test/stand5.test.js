// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Stand 5: Klimapfade, Buchdrucker-Phänologie aus Tageswerten, Lagefaktor der Buche bei Dürre, neue Ereignistypen
// und Auslöseschwellen aus Tageswerten.

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { wert, spanne, kennzahl, annahme } from '../kennzahlen.js';
import {
  regionStart, regionJahr, regionAusGeschichte, ereignisseJahr, witterungHistorisch, erzeugeWitterung, generationen,
  SCHWIERIGKEITSGRADE, mitKlimapfad, klimapfadDelta, KLIMAPFADE, buchdruckerPhaenologie, tageslaenge,
  ereigniskatalog, nassschneeEreignis, szenarioNachkrieg, grundlastFaktor, nonneRaten, ereignisseAusTageswerten,
  AUSLOESESCHWELLEN, lagefaktorBuche, duerreRate, URSACHEN, BEZUG,
} from '../index.js';
import { brutwaerme } from '../phaenologie.js';
import { gericsKreise } from '../klimapfade.js';
import { periodenMittel } from '../klima.js';
import { htiExtremSchwelle, duerreBestand, zuschlagUnterdrueckt } from '../duerre.js';
import { nonneJahr, nonneBestand, mittelsturm, spaetfrostJahr } from '../grossereignisse.js';
import { schneeBestand } from '../weitere.js';
import { restListe, sortiert } from '../hilfen.js';
import { bestandAus, zufallAus } from './hilfen.js';

const nahe = (a, b, eps) => Math.abs(a - b) <= eps;

// --- Klimapfade --------------------------------------------------------------------------------

test('Klimapfade: Ankerwerte wie in der Wissensbasis (schwach/mittel GERICS, stark CMIP6), keiner = 0', () => {
  assert.deepEqual(KLIMAPFADE, ['keiner', 'schwach', 'mittel', 'stark']);
  assert.equal(gericsKreise().length, 22);
  // Tabelle „Pfade schwach und mittel“ in klimaprojektionen-naturraeume-thueringen.md (gerundet auf 0,1 K bzw. 1 %)
  assert.ok(nahe(klimapfadDelta('schwach', 2050.5).temperatur, 0.5, 0.05));
  assert.ok(nahe(klimapfadDelta('schwach', 2083.5).temperatur, 0.4, 0.05));
  assert.ok(nahe(klimapfadDelta('schwach', 2083.5).niederschlagSommer, 2, 0.5));
  assert.ok(nahe(klimapfadDelta('mittel', 2050.5).temperatur, 0.8, 0.05));
  assert.ok(nahe(klimapfadDelta('mittel', 2083.5).temperatur, 1.2, 0.06));
  assert.ok(nahe(klimapfadDelta('mittel', 2083.5).niederschlagSommer, 0, 0.5));
  assert.equal(klimapfadDelta('stark', 2085).temperatur, wert('klp-pfad-ssp370-th-temp-jahr-2080er'));
  assert.equal(klimapfadDelta('stark', 2005).temperatur, 0);
  assert.equal(klimapfadDelta('keiner', 2085).temperatur, 0);
  assert.throws(() => klimapfadDelta('rcp85', 2050));
});

test('Klimapfade: Fortschreibung nach den Regeln (schwach konstant, mittel halber Trend, stark bis 2100)', () => {
  assert.equal(klimapfadDelta('schwach', 2120).temperatur, klimapfadDelta('schwach', 2083.5).temperatur);
  const m0 = klimapfadDelta('mittel', 2083.5).temperatur;
  const trendMittel = (m0 - klimapfadDelta('mittel', 2050.5).temperatur) / 33;
  assert.ok(nahe(klimapfadDelta('mittel', 2093.5).temperatur - m0, 0.5 * trendMittel * 10, 1e-9));
  const s2100 = klimapfadDelta('stark', 2100).temperatur;
  assert.ok(nahe(s2100, 3.2, 0.05), `stark 2100: ${s2100}`); // Wissensbasis: etwa +3,0 K in den 2090ern
  assert.equal(klimapfadDelta('stark', 2150).temperatur, s2100);
});

test('Klimapfade: Lage im Ensemble (oben = warm und trocken, unten = kühl und feucht)', () => {
  for (const p of ['schwach', 'mittel', 'stark']) {
    for (const j of [2040, 2070, 2085]) {
      const [u, w, o] = ['unten', 'wert', 'oben'].map((l) => klimapfadDelta(p, j, l));
      assert.ok(u.temperatur <= w.temperatur && w.temperatur <= o.temperatur, `${p} ${j}`);
      assert.ok(u.niederschlagSommer >= w.niederschlagSommer && w.niederschlagSommer >= o.niederschlagSommer, `${p} ${j}`);
    }
  }
});

test('Klimakrise (stark, oben) bleibt beim Sommerniederschlag innerhalb des oberen Prüfwerts (MDK, RCP8.5)', () => {
  const d = klimapfadDelta('stark', 2085, 'oben');
  // MDK −25 % gegenüber 1961–1990, umgerechnet auf 1991–2020
  const mdk = (BEZUG.niederschlagSommer1961 * (1 + wert('geo-proj-mdl-rcp85-nieder-sommer-2071-2100') / 100)) / BEZUG.niederschlagSommer - 1;
  assert.ok(d.niederschlagSommer / 100 > mdk, `${d.niederschlagSommer} % gegen ${(mdk * 100).toFixed(1)} %`);
  // und unter der MDK-Erwärmung zuzüglich der Spanne der Jahrzehnte (keine Übertreibung über den Prüfwert hinaus)
  assert.ok(d.temperatur <= wert('geo-proj-mdl-rcp85-temp-2071-2100'));
});

test('Witterungsgenerator: Pfad als eigene Rahmenbedingung; Voreinstellung je Grad wie bisher bei Lehrjahre/Realistisch', () => {
  assert.equal(SCHWIERIGKEITSGRADE.realistisch.klimapfad, 'keiner');
  assert.equal(SCHWIERIGKEITSGRADE.klimakrise.klimapfad, 'stark');
  const z1 = zufallAus(7);
  const z2 = zufallAus(7);
  for (let i = 0; i < 20; i++) {
    const a = erzeugeWitterung(2060, 'realistisch', z1);
    const b = erzeugeWitterung(2060, SCHWIERIGKEITSGRADE.realistisch, z2);
    assert.equal(a.temperaturSommer, b.temperaturSommer);
    assert.ok(/^Sommer \d{4}$/.test(a.herkunft));
  }
  const N = 3000;
  const mittel = (g) => {
    const z = zufallAus(3);
    let t = 0;
    for (let i = 0; i < N; i++) t += erzeugeWitterung(2085, g, z).temperaturSommer;
    return t / N;
  };
  const r = mittel('realistisch');
  const m = mittel(mitKlimapfad('realistisch', 'mittel'));
  const s = mittel(mitKlimapfad('realistisch', 'stark'));
  assert.ok(m > r && s > m, `${r} ${m} ${s}`);
  // Mittel der verschobenen Sommer ≈ Mittel 1991–2020 + Pfadänderung (Stichprobe aus 1990–2026)
  const ziel = BEZUG.temperaturSommer + klimapfadDelta('stark', 2085, 'wert').temperatur;
  assert.ok(nahe(s, ziel, 0.1), `${s} gegen ${ziel}`);
  const w = erzeugeWitterung(2085, mitKlimapfad('lehrjahre', 'schwach'), zufallAus(1));
  assert.equal(w.klimapfad, 'schwach');
  assert.ok(w.klimaDelta && w.klimaDelta.lage === 'unten');
  assert.ok(periodenMittel(1961, 1990).temperaturSommer < BEZUG.temperaturSommer);
  assert.throws(() => mitKlimapfad('realistisch', 'rcp85'));
});

test('Herabstufung: die ReKIS-Kreiswerte zu Sommerniederschlag und heißen Tagen 2071–2100 sind umstritten, die übrigen nicht', () => {
  const datei = fileURLToPath(new URL('../../../wissen/zahlen/geodaten-standort.json', import.meta.url));
  const daten = JSON.parse(fs.readFileSync(datei, 'utf8'));
  const kreise = ['ilm-kreis', 'saalfeld-rudolstadt', 'unstrut-hainich', 'saale-holzland', 'gotha', 'schmalkalden-meiningen'];
  const umstritten = new Set(kreise.flatMap((k) => [`geo-proj-${k}-nieder-sommer-2071-2100`, `geo-proj-${k}-heisse-tage-2071-2100`]));
  let n = 0;
  for (const e of daten) {
    if (!e.id.startsWith('geo-proj-')) continue;
    if (umstritten.has(e.id)) { assert.equal(e.status, 'umstritten', e.id); n++; } else if (e.id !== 'geo-proj-th-titelseite-2050-widerspruch') assert.equal(e.status, 'belegt', e.id);
  }
  assert.equal(n, 12);
  // Der Parameter mit dem MDK-Sommerniederschlag ist jetzt Güte C
  assert.equal(kennzahl('geo-proj-mdl-rcp85-nieder-sommer-2071-2100').guete, 'C');
});

// --- Buchdrucker-Phänologie ---------------------------------------------------------------------

function sinusjahr(mittel, amplitude = 9, tmaxPlus = 6) {
  const tage = [];
  for (let t = 1; t <= 365; t++) {
    const tm = mittel + amplitude * Math.sin(2 * Math.PI * (t - 110) / 365);
    tage.push({ tag: t, tmittel: tm, tmax: tm + tmaxPlus });
  }
  return tage;
}

test('Tageslänge: 1. April knapp 12,9 h, 14 h um den 19. April, Sommersonnenwende über 16 h', () => {
  assert.ok(nahe(tageslaenge(91), 12.85, 0.1));
  assert.ok(nahe(tageslaenge(109), 14, 0.1));
  assert.ok(tageslaenge(172) > 16);
});

test('Phänologie: Schwärmbeginn vor Befallsbeginn, beide erst über der Flugschwelle; keine Tageslängenbedingung im Frühjahr', () => {
  const r = buchdruckerPhaenologie(sinusjahr(9.5));
  assert.ok(r.schwaermbeginn != null && r.befallsbeginn != null && r.schwaermbeginn <= r.befallsbeginn);
  // ohne Flug (Höchstwerte unter 16,5 °C) kein Befall, obwohl die Wärmesumme reicht
  const kalt = sinusjahr(9.5, 3, 0).map((d) => ({ ...d, tmax: Math.min(d.tmittel, wert('buchdrucker-flugschwelle') - 0.1) }));
  const k = buchdruckerPhaenologie(kalt);
  assert.ok(kalt.reduce((s, d) => s + (d.tag < 91 ? 0 : Math.max(0, d.tmax - 8.3)), 0) > wert('buchdrucker-gradtage-befallsbeginn'));
  assert.equal(k.befallsbeginn, null);
  // Frühjahr: mit 13 h Tageslänge (unter der Diapauseschwelle) ist der Schwärmbeginn nicht verhindert
  const kurz = sinusjahr(9.5).map((d) => ({ ...d, tageslaenge: d.tag < 150 ? 13 : 16 }));
  assert.ok(buchdruckerPhaenologie(kurz).schwaermbeginn != null);
});

test('Phänologie: ohne Winterruhe gleich (Gradtage − Gradtage bis Befall) ÷ 557; Winterruhe kürzt, im Tiefland früher als im Bergland', () => {
  const lang = sinusjahr(9.5).map((d) => ({ ...d, tageslaenge: 24 }));
  const r = buchdruckerPhaenologie(lang);
  // Die Brut entwickelt sich nach dem Tagesmittel; bis zum Befallsbeginn (140,3 Gradtage der Tageshöchstwerte)
  // sind davon erst gradtageBefall aufgelaufen
  assert.ok(r.gradtageBefall < wert('buchdrucker-gradtage-befallsbeginn'));
  const alt = (r.gradtage - r.gradtageBefall) / wert('buchdrucker-gradtage-generation');
  assert.ok(Math.abs(r.generationen.wirksam - alt) < 0.03, `${r.generationen.wirksam} gegen ${alt}`);
  const warm = sinusjahr(11);
  const tief = buchdruckerPhaenologie(warm, { hoehenstufe: 'planar_kollin' });
  const berg = buchdruckerPhaenologie(warm, { hoehenstufe: 'montan' });
  assert.ok(tief.diapauseTag < berg.diapauseTag);
  assert.ok(tief.generationen.wirksam <= buchdruckerPhaenologie(warm.map((d) => ({ ...d, tageslaenge: 24 }))).generationen.wirksam);
  assert.ok(tief.generationen.vollstaendig <= tief.generationen.angelegt);
  assert.ok(tief.geschwisterbruten >= 1);
});

test('Phänologie: Schwärm- und Befallsbeginn aus der Summe der Tageshöchstwerte (Baier u. a. 2007, Gl. A.8)', () => {
  // konstante 18,3/10 °C: 10 Gradtage je Tag im Maximum, 1,7 im Mittel → Schwärmen am 7. Tag, Befall am 15. Tag ab 1. April
  const tage = Array.from({ length: 365 }, (_, i) => ({ tag: i + 1, tmittel: 10, tmax: 18.3 }));
  const r = buchdruckerPhaenologie(tage);
  assert.equal(r.schwaermbeginn, 97);
  assert.equal(r.befallsbeginn, 105);
  assert.equal(buchdruckerPhaenologie(tage.map(({ tag, tmittel }) => ({ tag, tmittel }))).tmaxFehlt, true);
});

test('Phänologie: neue Bruten warten auf Flugwetter und enden mit der Winterruhe (Gl. A.10–A.12)', () => {
  const warm = sinusjahr(11);
  const frei = buchdruckerPhaenologie(warm, { hoehenstufe: 'montan' });
  // nach der ersten Generation 30 Tage ohne Flugwetter: die zweite beginnt erst danach
  const t2 = frei.generationsbeginn[1];
  const kuehl = warm.map((d) => (d.tag >= t2 && d.tag < t2 + 30 ? { ...d, tmax: 16 } : d));
  const r = buchdruckerPhaenologie(kuehl, { hoehenstufe: 'montan' });
  assert.equal(r.generationsbeginn[1], t2 + 30);
  assert.ok(r.generationen.wirksam <= frei.generationen.wirksam);
  // bleibt es bis zur Winterruhe kühl, beginnt keine zweite Generation
  const nie = buchdruckerPhaenologie(warm.map((d) => (d.tag >= t2 ? { ...d, tmax: 16 } : d)), { hoehenstufe: 'montan' });
  assert.equal(nie.generationsbeginn.length, 1);
});

test('Phänologie: Rindenwege – im Bestand langsamer, besonnt schneller als Luft, über dem Optimum gebremst', () => {
  const tage = sinusjahr(10).map((d) => ({ ...d, strahlung: 18 }));
  const g = (rinde) => buchdruckerPhaenologie(tage, { hoehenstufe: 'montan', rinde }).generationen.wirksam;
  assert.ok(g('bestand') < g('luft') && g('luft') < g('besonnt'));
  // Gl. A.3/A.4: 20/28 °C und 5.000 Wh/m² → Mittel 25,17 °C, Maximum 46,15 °C, Abzug 5,52 Gradtage
  assert.ok(nahe(brutwaerme({ tmittel: 20, tmax: 28, strahlung: 18 }, 'besonnt'), 25.166 - 8.3 - (-310.667 + 9.603 * 46.154) / 24, 0.01));
  assert.throws(() => brutwaerme({ tmittel: 20, tmax: 28 }, 'besonnt'), /Strahlung/);
});

test('Phänologie: Wärmesummen der Höhenstufen 2011–2024 ergeben Becken mehr Generationen als Kammlage', () => {
  // synthetische Jahre mit Wärmesummen in den Spannen des Jahreslaufs (Becken 1.413–1.451, Kammlage 780–976 Gradtage)
  const gt = (tage) => tage.filter((d) => d.tag >= 91 && d.tag <= 273).reduce((s, d) => s + Math.max(0, d.tmittel - 8.3), 0);
  const becken = sinusjahr(10.8);
  const kamm = sinusjahr(7.6);
  assert.ok(gt(becken) > 1380 && gt(becken) < 1480, `${gt(becken)}`);
  assert.ok(gt(kamm) > 760 && gt(kamm) < 1000, `${gt(kamm)}`);
  const b = buchdruckerPhaenologie(becken, { hoehenstufe: 'planar_kollin' }).generationen.wirksam;
  const k = buchdruckerPhaenologie(kamm, { hoehenstufe: 'montan' }).generationen.wirksam;
  assert.ok(b > k && b <= 2.5 + 1e-9 && k >= 1 && k <= 1.8, `${b} ${k}`);
});

test('generationen(): Tageswerte vor Gradtagen vor Sommertemperatur', () => {
  const tage = sinusjahr(9.5);
  const g = generationen({ temperaturSommer: 30, gradtage: 0, tage });
  assert.ok(nahe(g, Math.max(1, buchdruckerPhaenologie(tage).generationen.wirksam), 1e-12));
  assert.ok(nahe(generationen({ temperaturSommer: 30, gradtage: annahme('gradtage-tagesmittel-bis-befall') + 557 * 1.5 }), 1.5, 1e-9));
});

// --- Dürre ------------------------------------------------------------------------------------

test('Lagefaktor Buche: Hangposition und Einstrahlung zusammen höchstens der Gesamtfaktor (seit Stand 8: 1), Rand nicht zusätzlich', () => {
  const max = annahme('duerre-faktor-exposition-buche');
  assert.equal(lagefaktorBuche({}), 1);
  assert.ok(nahe(lagefaktorBuche({ exposition: 'sued' }), Math.sqrt(max), 1e-12));
  assert.ok(nahe(lagefaktorBuche({ exposition: 'west' }), Math.sqrt(max), 1e-12));
  assert.equal(lagefaktorBuche({ exposition: 'nord' }), 1);
  assert.ok(nahe(lagefaktorBuche({ kuppe: true, exposition: 'suedwest', randlage: true, aufgelichtet: true }), max, 1e-12));
  assert.ok(nahe(lagefaktorBuche({ exposition: 'sued', randlage: true }), Math.sqrt(max), 1e-12));
  assert.ok(nahe(lagefaktorBuche({ kuppe: true, exposition: 'sued', extremjahr: true }), 1 + (max - 1) / 2, 1e-12));
  // andere Arten unberührt
  assert.equal(duerreRate('eiche', 0.3, { kuppe: true, exposition: 'sued' }), duerreRate('eiche', 0.3, {}));
});

test('Extremjahr = oberstes HTI-Zehntel 1991–2020; Dürrejahre 2003, 2018 liegen darüber', () => {
  const s = htiExtremSchwelle();
  assert.ok(s > 0 && s < witterungHistorisch(2003).hti && s < witterungHistorisch(2018).hti);
  let ueber = 0;
  for (let j = 1991; j <= 2020; j++) if (witterungHistorisch(j).hti >= s) ueber++;
  assert.ok(ueber >= 3 && ueber <= 4, `${ueber}`);
});

test('Zuschlag für unterdrückte Bäume entfällt im bewirtschafteten Bestand', () => {
  const b = bestandAus([['buche', 40, 30, 200], ['buche', 10, 12, 200]]);
  const baeume = sortiert(b.baeume);
  const lauf = (nutzung) => {
    const rest = restListe(baeume);
    const r = duerreBestand({ baeume, rest, flaeche: b.flaeche, D: 0.4, kontext: { nutzung }, zufall: () => 0.5, vol: () => 1 });
    return r.abgaenge.filter((a) => a.id === baeume[1].id).reduce((s, a) => s + a.n, 0);
  };
  assert.ok(zuschlagUnterdrueckt(0.4) > 0);
  assert.ok(lauf('bewirtschaftet') < lauf(undefined));
});

test('Dürrerate nach 2018 je Art in der Größenordnung der Absterberaten Sachsen-Anhalts', () => {
  // Schadwirkung 2019 aus dem HTI 2018; Buche ≤ Rate 2020 (2 %/a), Kiefer ≤ Höchstwert 2021 (1,7 %/a)
  const r = regionJahr(regionJahr(regionStart(2018), witterungHistorisch(2018), 'realistisch', () => 0.5, { grosssturm: null, grossschnee: null }).region,
    witterungHistorisch(2019), 'realistisch', () => 0.5, { grosssturm: null, grossschnee: null });
  const D = r.info.duerre.D;
  assert.ok(D > 0);
  const buche = duerreRate('buche', D) * 100;
  const kiefer = duerreRate('kiefer', D) * 100;
  assert.ok(buche > wert('rn-absterberate-buche-max-bis-2019-st') && buche <= wert('rn-absterberate-buche-2020-st'), `${buche}`);
  assert.ok(kiefer <= wert('rn-absterberate-kiefer-max-2021-st'), `${kiefer}`);
  assert.equal(duerreRate('fichte', D), 0);
});

// --- Neue Ereignistypen -----------------------------------------------------------------------

test('Katalog: jeder Typ mit Kennung und Status; Schätzungen bleiben als solche gekennzeichnet', () => {
  const kat = ereigniskatalog();
  const ids = kat.map((e) => e.id);
  for (const id of ['grosssturm', 'mittelsturm', 'nassschnee-fruehjahr', 'nassschnee-fruehwinter', 'nonne', 'spaetfrost-extrem', 'waldbrand', 'nachkrieg-1946', 'immissionen-1989']) assert.ok(ids.includes(id), id);
  for (const e of kat) {
    if (e.haeufigkeit) assert.ok(e.haeufigkeit.status, e.id);
    if (e.ursache) assert.ok(URSACHEN.includes(e.ursache), e.id);
  }
  assert.equal(kat.find((e) => e.id === 'mittelsturm').haeufigkeit.status, 'schaetzung');
  assert.equal(kat.find((e) => e.id === 'nachkrieg-1946').mechanik, 'szenario');
});

test('Nassschnee: zwei getrennte Typen mit eigener Menge und Lage; 1981 nach Schwierigkeitsgrad in der umstrittenen Spanne', () => {
  const f = nassschneeEreignis('nassschnee-fruehjahr');
  const w = nassschneeEreignis('nassschnee-fruehwinter');
  assert.equal(f.schadholzMioFm, wert('schneebruch-1980-schadholz-th'));
  assert.equal(w.schadholzMioFm, wert('schneebruch-1981-schadholz-th'));
  assert.deepEqual([nassschneeEreignis('nassschnee-fruehwinter', { raten: 'unten' }).schadholzMioFm, nassschneeEreignis('nassschnee-fruehwinter', { raten: 'oben' }).schadholzMioFm], spanne('schneebruch-1981-schadholz-th-spanne'));
  assert.equal(f.lage, 'alle');
  assert.equal(w.lage, 'schneelage');
  assert.equal(w.schadholzJeHaGetroffen, wert('schneebruch-1981-stirnberg-schadholz-je-ha'));
  // Landesmittel je ha Holzboden wie in der Wissensbasis (5 Mio. fm ÷ Holzboden ≈ 9,4 fm/ha)
  assert.ok(nahe(w.schadholzMioFm * 1e6 / wert('em-holzboden-th'), wert('schneebruch-1981-schadholz-je-ha-holzboden-th'), 0.2));
});

test('Nassschnee: Typ Spätfrühjahr trifft auch das Hügelland, Typ Frühwinter nur die Schneelage', () => {
  const b = bestandAus([['kiefer', 14, 12, 800]], { hoehenstufe: 'planar_kollin' });
  const lauf = (typ) => {
    const baeume = sortiert(b.baeume);
    const rest = restListe(baeume);
    const ev = { ...nassschneeEreignis(typ), flaechenanteilGefaehrdet: 1 };
    return schneeBestand({ baeume, rest, flaeche: b.flaeche, kontext: { hoehenstufe: 'planar_kollin' }, grossereignis: ev, grad: { raten: 'wert' }, zufall: () => 0, vol: () => 0.3 }).getroffen;
  };
  assert.equal(lauf('nassschnee-fruehjahr'), true);
  assert.equal(lauf('nassschnee-fruehwinter'), false);
});

test('Mittelstarker Sturm: Grundlast im Mittel unverändert, im Sturmjahr erhöht', () => {
  for (const raten of ['unten', 'wert', 'oben']) {
    const g = { raten };
    const [a, b] = spanne('gx-mittelsturm-spanne-2010-2020-th');
    const p = raten === 'wert' ? wert('gx-mittelsturm-haeufigkeit-2010-2020-th') : spanne('gx-mittelsturm-haeufigkeit-2010-2020-th')[raten === 'unten' ? 0 : 1];
    const erwartet = (1 - p) * grundlastFaktor(g, null) + p * grundlastFaktor(g, { schadholzMioFm: (a + b) / 2 });
    assert.ok(nahe(erwartet, 1, 1e-9), `${raten}: ${erwartet}`);
    assert.ok(grundlastFaktor(g, null) < 1 && grundlastFaktor(g, { schadholzMioFm: a }) > 1);
  }
  const ms = mittelsturm({ raten: 'wert' }, zufallAus(1));
  if (ms) assert.ok(ms.schadholzMioFm >= 0.13 && ms.schadholzMioFm <= 0.29);
  // Vorgaben in regionJahr: mittelsturm false = keine Zerlegung (beobachtete Geschichte)
  const r0 = regionJahr(regionStart(2030), { jahr: 2030, hti: 0 }, 'realistisch', zufallAus(1), { mittelsturm: false });
  assert.equal(r0.info.sturmGrundlastFaktor, 1);
  const r1 = regionJahr(regionStart(2030), { jahr: 2030, hti: 0 }, 'realistisch', zufallAus(1), { mittelsturm: { name: 'Test', schadholzMioFm: 0.2 } });
  assert.ok(r1.info.sturmGrundlastFaktor > 1);
  const { verlauf } = regionAusGeschichte(2000, { abJahr: 1996 });
  for (const v of verlauf) assert.equal(v.sturmGrundlastFaktor, 1);
});

test('Nonne: Warnjahre, dann Fraßjahr; Kahlfraß tötet die Fichten reiner Bestände, Mischbestand und Bekämpfung schützen', () => {
  const g = { raten: 'wert' };
  let z = nonneJahr(null, g, () => 0); // Start
  assert.equal(z.phase, 'warnung');
  z = nonneJahr(z, g, () => 0.9);
  assert.equal(z.phase, 'warnung');
  z = nonneJahr(z, g, () => 0.9);
  assert.equal(z.phase, 'frass');
  assert.equal(nonneJahr(z, g, () => 0.9).phase, null);
  assert.equal(nonneJahr(null, g, () => 0.9).phase, null);
  const r = nonneRaten();
  assert.ok(nahe(r.kahlfrassImFrass, wert('nonne-1994-kahlfrass-th') / wert('nonne-1994-frassflaeche-fichte-th'), 1e-12));
  const lauf = (kohorten, kontext = {}) => {
    const b = bestandAus(kohorten);
    b.baeume.forEach((x) => { x.alter = 60; });
    const baeume = sortiert(b.baeume);
    return nonneBestand({ baeume, rest: restListe(baeume), flaeche: b.flaeche, lage: { phase: 'frass' }, kontext, zufall: () => 0, vol: () => 1 });
  };
  const rein = lauf([['fichte', 30, 25, 400]]);
  assert.ok(rein.kahlfrass && rein.abgaenge.length > 0 && rein.abgaenge.every((a) => a.ursache === 'nonne'));
  assert.equal(lauf([['fichte', 30, 25, 200], ['buche', 30, 25, 200]]).frass, false);
  const bek = lauf([['fichte', 30, 25, 400]], { nonneBekaempft: true });
  assert.ok(bek.frass && !bek.kahlfrass && bek.abgaenge.length === 0);
});

test('Spätfrost-Extremjahr und Lehrszenario 1946', () => {
  assert.equal(spaetfrostJahr({ raten: 'wert' }, () => 0.9), null);
  const s = spaetfrostJahr({ raten: 'wert' }, () => 0);
  assert.ok(nahe(s.anteilLaubholz, 0.88, 1e-12));
  const n = szenarioNachkrieg();
  assert.equal(n.grosssturm.schadholzMioFm, wert('gx-1946-sturmwurf-juni-thw'));
  const b = bestandAus([['fichte', 30, 25, 400]]);
  const e = ereignisseJahr({ bestand: b, region: regionStart(2030), witterung: { jahr: 2030, hti: 0 }, zufall: zufallAus(2), o: {} });
  assert.ok('nonne' in e.ereignisse && 'mittelsturm' in e.ereignisse && 'spaetfrost' in e.ereignisse);
});

// --- Auslöseschwellen aus Tageswerten ---------------------------------------------------------

test('Auslöseschwellen: Daten mit Kennung und Status, Schätzungen gekennzeichnet', () => {
  assert.equal(AUSLOESESCHWELLEN.waldbrand.feuerverbotAbStufe.wert, 4);
  assert.equal(AUSLOESESCHWELLEN.nassschnee.summe5TageSchwer.wert, 60);
  assert.equal(AUSLOESESCHWELLEN.nassschnee.schneelastSchadenNadelholz.status, 'schaetzung');
  assert.equal(AUSLOESESCHWELLEN.spaetfrost.buche.wert, -1.65);
  assert.equal(AUSLOESESCHWELLEN.nassschnee.obergrenze.wert, 1);
  assert.ok(AUSLOESESCHWELLEN.sturm.einzelwurfAbBoee.spanne[0] < AUSLOESESCHWELLEN.sturm.flaechenschadenAbBoee.spanne[0]);
});

test('Auslöser aus Tageswerten: Böenklasse, Nassschnee über fünf Tage, Spätfrost nach Austrieb, Brandtage', () => {
  const tage = [];
  for (let t = 1; t <= 365; t++) tage.push({ tag: t, tmittel: 8, tmin: 4, niederschlag: 0, boe: 10, wbi: 1 });
  tage[39].boe = 26; // Tag 40
  tage[339] = { ...tage[339], tmittel: 0, niederschlag: 25 }; // Tage 340, 341: 50 mm in Schneelage
  tage[340] = { ...tage[340], tmittel: -1, niederschlag: 25 };
  tage[119] = { ...tage[119], tmin: -5 }; // Tag 120
  for (let t = 200; t < 210; t++) tage[t].wbi = 4;
  tage[205].wbi = 5;
  let r = ereignisseAusTageswerten(tage, { austrieb: { buche: 118, eiche: 140, fichte: 130 } });
  assert.equal(r.sturm.klasse, 'einzelwurf');
  assert.equal(r.nassschnee.klasse, 'maessig');
  assert.equal(r.nassschnee.beginnTag, 340);
  assert.equal(r.spaetfrost.buche.schaden, true);
  assert.equal(r.spaetfrost.eiche.schaden, false);
  assert.equal(r.spaetfrost.fichte, null);
  assert.equal(r.waldbrand.tageFeuerverbot, 10);
  assert.equal(r.waldbrand.tageWaldsperrung, 1);
  tage[39].boe = 30;
  tage[341] = { ...tage[341], tmittel: 0.5, niederschlag: 15 };
  r = ereignisseAusTageswerten(tage);
  assert.equal(r.sturm.klasse, 'flaechenschaden');
  assert.equal(r.nassschnee.klasse, 'schwer');
});
