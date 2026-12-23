// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Einheitentests des Wildmoduls.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as W from '../index.js';
import { BENUTZT, eintrag, herkunft } from '../parameter.js';
import SA from '../annahmen.json' with { type: 'json' };

const P = W.PARAMETER;
const nah = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol, `${a} ≠ ${b}`);

test('Jede Quelldatei trägt Lizenz- und Urheberzeile', () => {
  for (const ordner of [new URL('../', import.meta.url), new URL('./', import.meta.url)]) {
    for (const datei of fs.readdirSync(ordner).filter((d) => d.endsWith('.js'))) {
      const text = fs.readFileSync(new URL(datei, ordner), 'utf8');
      assert.ok(text.startsWith('// SPDX-License-Identifier: AGPL-3.0-only\n// Copyright (C) 2026 Tom Bombadil'), datei);
    }
  }
});

test('Modul nutzt weder Math.random noch Date', () => {
  const ordner = new URL('../', import.meta.url);
  for (const datei of fs.readdirSync(ordner).filter((d) => d.endsWith('.js'))) {
    const text = fs.readFileSync(new URL(datei, ordner), 'utf8');
    assert.ok(!/Math\.random\(|Date\.now\(|new Date\(/.test(text), datei);
  }
});

test('Jede benutzte Kennung ist auflösbar; Spielannahmen sind vollständig beschrieben', () => {
  assert.ok(BENUTZT.size > 60);
  for (const id of BENUTZT) assert.ok(herkunft(id), id);
  const ids = new Set();
  for (const a of SA.annahmen) {
    assert.match(a.id, /^sa-[a-z0-9-]+$/);
    assert.ok(!ids.has(a.id), `doppelt: ${a.id}`);
    ids.add(a.id);
    assert.equal(a.status, 'spielannahme');
    assert.ok(a.begruendung && a.begruendung.length > 20, a.id);
    assert.ok(a.ersetzen_durch, a.id);
    assert.ok('wert' in a || 'spanne' in a, a.id);
  }
  // jede Spielannahme wird benutzt
  for (const id of ids) assert.ok(BENUTZT.has(id), `unbenutzt: ${id}`);
});

test('Zahlen stammen unverändert aus Parametersatz und Kennzahlen', () => {
  nah(P.arten.reh.zuwachsrate, eintrag('jagd-zuwachsrate-reh-th').wert / 100);
  nah(P.arten.rot.zuwachsrate, 0.75);
  nah(P.recht.eigenjagdMindestgroesse, 75);
  // Wildkopplung 2: Rechenweg mit BWI 2022 (Kalibrierziel), Verbissinventur 2013 nur noch als Vergleichswert
  nah(P.verbiss.referenz2013.eiche, 0.414);
  nah(P.verbiss.referenz2013.alh, 0.566);
  nah(P.verbiss.referenz.eiche, eintrag('wi-bwi2022-leittriebverbiss-th-eiche').wert / 100);
  nah(P.verbiss.referenz.tanne, eintrag('wi-bwi2022-leittriebverbiss-6l-tanne').wert / 100);
  nah(P.verbiss.verduennungExponent, -eintrag('wi-bwi2022-verbiss-elastizitaet-pflanzenzahl').wert);
  nah(P.schaele.referenz.fichte, 0.052);
  assert.equal(herkunft('jagd-eigenjagd-mindestgroesse-th'), 'parametersatz');
  assert.equal(herkunft('wi-streifgebiet-reh-sommer'), 'kennzahl');
  const g = P.arten.reh.gliederung;
  nah(g.jung + g.weiblich + g.maennlich, 1);
  for (const a of W.WILDARTEN) {
    const x = P.arten[a].gliederung;
    nah(x.jung + x.weiblich + x.maennlich, 1, 1e-9);
  }
});

test('Jagdrecht: Eigenjagd ab 75 ha zusammenhängender Fläche', () => {
  assert.equal(W.jagdrecht(74.9), 'jagdgenossenschaft');
  assert.equal(W.jagdrecht(75), 'eigenjagd');
  const klein = W.erzeugeRevier({ flaeche_ha: 5 });
  assert.equal(klein.jagdrecht, 'jagdgenossenschaft');
  assert.equal(W.abschussBestimmung(klein).bestimmtSelbst, false);
  // In der Jagdgenossenschaft wirkt der Abschusswunsch des Spielers nicht
  const a = W.erzeugeRevier({ flaeche_ha: 5 });
  const b = W.erzeugeRevier({ flaeche_ha: 5 });
  const ea = W.wildJahr(a, { abschuss: { reh: 10 } });
  const eb = W.wildJahr(b, {});
  assert.equal(ea.arten.reh.abschussQuelle, 'jagdgenossenschaft');
  nah(ea.arten.reh.abschuss, eb.arten.reh.abschuss);
});

test('Planart: Schwarzwild ohne Plan, Reh Mindestabschuss, Rot außerhalb Einstandsgebiet ohne Zahl 1 : 4', () => {
  const r = W.erzeugeRevier({ flaeche_ha: 100 });
  assert.equal(W.planart('schwarz', r).art, 'ohne_plan');
  assert.equal(W.planart('reh', r).art, 'mindestabschuss');
  assert.deepEqual(W.planart('rot', r), { art: 'ohne_zahl', maennlichJeWeiblichOderJung: 0.25 });
  const rw = W.erzeugeRevier({ flaeche_ha: 100, rotwildgebiet: 'harz' });
  assert.equal(W.planart('rot', rw).art, 'abschussplan');
});

test('Abschussplan: Jahresdrittel ±30 %, Mindestabschuss ohne Obergrenze', () => {
  const p = W.pruefeAbschussplan(30, [10, 13.5, 6.5]);
  assert.equal(p.jahresziel, 10);
  assert.deepEqual(p.jahre.map((j) => j.imRahmen), [true, false, false]);
  assert.equal(p.erfuellt, true);
  const m = W.pruefeAbschussplan(30, [20], true);
  assert.equal(m.jahre[0].imRahmen, true);
  assert.equal(m.erfuellt, null);
});

test('Rotwild nur in Einstandsgebieten, Dam- und Muffelwild nur mit Vorkommen', () => {
  const r = W.erzeugeRevier({ flaeche_ha: 100 });
  assert.equal(W.dichten(r).rot, 0);
  assert.equal(W.dichten(r).dam, 0);
  assert.throws(() => W.erzeugeRevier({ flaeche_ha: 1, rotwildgebiet: 'rhoen' }));
  const rw = W.erzeugeRevier({ flaeche_ha: 100, rotwildgebiet: 'thueringer-wald' });
  nah(W.dichten(rw).rot, P.arten.rot.referenzdichte);
  const dw = W.erzeugeRevier({ flaeche_ha: 100, damwildvorkommen: true, dichte: { dam: 3 }, umland: { dam: 3 } });
  nah(W.dichten(dw).dam, 3);
  W.wildJahr(dw);
  assert.ok(W.dichten(dw).dam > 0);
});

test('Austausch: kleine Fläche folgt dem Umland, große kaum', () => {
  // Stand 22.12.2026: Reh-Streifgebiet 69 ha (Kernel 95, Mischlandschaft) statt 351 ha; vorher > 0,95 bei 5 ha
  assert.ok(W.austauschanteil('reh', 5) > 0.9);
  assert.ok(W.austauschanteil('reh', 5000) < 0.1);
  assert.ok(W.austauschanteil('rot', 300) > W.austauschanteil('reh', 300));
  // Waldgebiet mit geringer Dichte: 351 ha; Rotwild je Geschlecht (Kernel 95, Schwarzwald)
  assert.ok(W.austauschanteil('reh', 100, P, { landschaft: 'waldgebiet' }) > W.austauschanteil('reh', 100));
  assert.ok(W.austauschanteil('rot', 300, P, { geschlecht: 'm' }) > W.austauschanteil('rot', 300, P, { geschlecht: 'w' }));
  assert.equal(W.austauschflaeche('schwarz'), eintrag('rn-sw-streifgebiet-kde95-mv').wert);
  assert.equal(W.austauschflaeche('muffel'), eintrag('wa-muffel-aktionsraum-kernel95').wert);
  assert.throws(() => W.erzeugeRevier({ flaeche_ha: 10, landschaft: 'wueste' }));
});

test('Kapazität dämpft den Zuwachs nur nahe der Obergrenze', () => {
  nah(W.kapazitaetsfaktor(0, 10), 1);
  nah(W.kapazitaetsfaktor(10, 10), 0);
  assert.ok(W.kapazitaetsfaktor(3.33, 10) > 0.88);
  // Unbejagt wächst der Bestand und bleibt unter der Kapazität
  const r = W.erzeugeRevier({ flaeche_ha: 100000 });
  for (let i = 0; i < 60; i++) W.wildJahr(r, { abschuss: { reh: 0, schwarz: 0 } });
  const K = W.kapazitaet('reh', r);
  assert.ok(W.dichten(r).reh > 2 * P.arten.reh.referenzdichte);
  assert.ok(W.dichten(r).reh < K);
});

test('Prädation (Schnittstelle) senkt den Bestand', () => {
  const a = W.erzeugeRevier({ flaeche_ha: 5000 });
  const b = W.erzeugeRevier({ flaeche_ha: 5000 });
  for (let i = 0; i < 10; i++) {
    W.wildJahr(a, { abschuss: { reh: 128 } });
    W.wildJahr(b, { abschuss: { reh: 128 }, praedation: { luchs: eintrag('wi-luchs-praedationsrate-reh').wert / 100 } });
  }
  assert.ok(W.dichten(b).reh < W.dichten(a).reh);
});

test('Wildbret: Strecke × Gewicht je Klasse, Fallwild zählt nicht', () => {
  const kg = W.wildbret({ reh: { jung: 1, weiblich: 0, maennlich: 0 } });
  nah(kg.reh, eintrag('wi-wildbret-reh-kitz').wert);
  const r = W.erzeugeRevier({ flaeche_ha: 1000 });
  const e = W.wildJahr(r);
  const x = e.arten.reh;
  assert.ok(x.fallwild > 0);
  nah(x.wildbretKg, W.wildbret({ reh: x.abschussKlassen }).reh, 1e-9);
  assert.ok(x.wildbretKg / x.abschuss > 8 && x.wildbretKg / x.abschuss < 14);
});

test('Verbiss: steigt mit der Dichte, Schwarzwild verbeißt nicht, über Äserhöhe kein Verbiss', () => {
  const lo = W.verbiss({ dichte: { reh: 3 } });
  const hi = W.verbiss({ dichte: { reh: 12 } });
  for (const a of W.BAUMARTEN) assert.ok(hi.arten[a][0].verbiss > lo.arten[a][0].verbiss, a);
  const s = W.verbiss({ dichte: { schwarz: 50 } });
  assert.equal(s.arten.eiche[0].verbiss, 0);
  const r = W.verbiss({ dichte: { reh: 10 } });
  assert.equal(r.arten.eiche[2].verbiss, 0); // 1,3–3 m: Reh erreicht nicht
  const rot = W.verbiss({ dichte: { rot: 5 } });
  assert.ok(rot.arten.eiche[2].verbiss > 0 && rot.arten.eiche[3].verbiss === 0);
});

// Wildkopplung 2 (PRUEFBERICHT 8.4): vorher „Edellaub > Eiche > Tanne/Buche > Fichte“ nach der Verbissinventur 2013
// und dem bayerischen Verhältnis Tanne/Buche. Die BWI 2022 misst in Thüringen sonstiges Laubholz > Eiche > Edellaub
// > Buche ≈ Tanne > Fichte; die Prüfung folgt jetzt dem Kalibrierziel.
test('[Kalibrierziel] Verbiss: Präferenz sonstiges Laubholz > Eiche ≈ Edellaub > Buche ≈ Tanne > Fichte (BWI 2022)', () => {
  const v = W.verbiss({ dichte: { reh: P.arten.reh.referenzdichte } }).arten;
  const p = (a) => v[a][0].verbiss;
  // Eiche und Edellaub liegen seit der flächengewichteten Auswertung gleichauf (23,0 und 23,4 %; ungewichtet 30,5 und 25,7)
  assert.ok(p('aln') > Math.max(p('eiche'), p('alh')) && Math.min(p('eiche'), p('alh')) > p('buche') && p('buche') > p('fichte'));
  assert.ok(Math.abs(p('eiche') - p('alh')) < 0.02);
  // Tanne aus sechs Ländern 14,5 %, Buche Thüringen 11,1 % (vorher 14,1 und 11,9; Grenze war 0,03)
  assert.ok(Math.abs(p('tanne') - p('buche')) < 0.04 && p('tanne') > p('fichte'));
});

test('[unabhängig] Leittriebverbiss der eigenen BWI-Auswertung gleich der amtlichen Tabelle (ungezäunt, ohne Einzelschutz)', () => {
  // Nur mit der Fläche des Probekreises gewichtet treffen die Rohdaten die Ergebnisdatenbank (vb-th-bwi2022-terminal-ungeschuetzt-*)
  for (const a of ['eiche', 'buche']) nah(eintrag(`wi-bwi2022-leittriebverbiss-th-${a}`).wert, eintrag(`vb-th-bwi2022-terminal-ungeschuetzt-${a}`).wert, 0.05);
});

test('Verdünnung, Winter, Schwerpunktbejagung wirken in die erwartete Richtung', () => {
  const d = { reh: 6 };
  const p = (o) => W.verbiss({ dichte: d, ...o }).arten.eiche[0].verbiss;
  assert.ok(p({ angebotsfaktor: 4 }) < p({}) && p({ angebotsfaktor: 0.25 }) > p({}));
  assert.ok(p({ winter: 'streng' }) > p({}) && p({ winter: 'mild' }) < p({}));
  assert.ok(p({ schutz: { schwerpunktbejagung: true } }) < p({}));
  assert.throws(() => W.verbiss({ dichte: d, winter: 'eiszeit' }));
});

test('Zaun: neu fast dicht, wird ohne Wartung undicht; Einzelschutz bis Schutzhöhe', () => {
  nah(W.zaunWirksamkeit(0), 0.955);
  nah(W.zaunWirksamkeit(5), eintrag('wi-zaun-wirksamkeit-bwi3').wert, 1e-9);
  assert.ok(W.zaunWirksamkeit(5, true) > 0.9);
  const d = { reh: 6 };
  const ohne = W.verbiss({ dichte: d }).arten.eiche;
  const zaun = W.verbiss({ dichte: d, schutz: { zaun: { alterJahre: 0 } } }).arten.eiche;
  assert.ok(zaun[0].verbiss < 0.1 * ohne[0].verbiss);
  const einzel = W.verbiss({ dichte: d, schutz: { einzelschutz: { eiche: 1 } } }).arten.eiche;
  assert.ok(einzel[0].verbiss < 0.1 * ohne[0].verbiss);
  assert.ok(einzel[1].verbiss < ohne[1].verbiss); // 0,5–1,3 m: zu 7/8 geschützt
});

test('Wirkung: Zuwachsfaktor und Zusatzsterben; Tanne verliert zwei Jahre', () => {
  const v = W.verbiss({ dichte: { reh: 6 } }).arten;
  const t = v.tanne[0];
  nah(t.zuwachsfaktor, Math.max(0, 1 - 2 * t.verbiss));
  nah(v.eiche[0].zuwachsfaktor, 1 - v.eiche[0].verbiss);
  // Eichung des Zusatzsterbens am Elkateb-Versuch: c · 0,71² = 9,5 %/a
  nah(P.verbiss.mehrfachSterben * 0.71 ** 2, 0.095, 1e-9);
  assert.equal(v.fichte[0].fegen, 0); // Fichte steht nicht auf der Fegeliste
  assert.ok(v.laerche[1].fegen > 0);
});

test('Schäle: nur mit Rot-, Dam- oder Muffelwild; Bereich 4–20 cm BHD; Folgen für die Wirtschaft', () => {
  assert.equal(W.schaele({ dichte: { reh: 20 } }).arten.fichte.anteilNeuJeJahr, 0);
  const s = W.schaele({ dichte: { rot: P.arten.rot.referenzdichte } });
  nah(s.arten.fichte.anteilNeuJeJahr, 0.052, 1e-9);
  assert.deepEqual([s.arten.fichte.bhdVon, s.arten.fichte.bhdBis], [4, 20]);
  // Stand 22.12.2026: Eiche, Kiefer, Lärche nicht mehr null, sondern Fichte × Verhältnis BWI 2022 (sa-schaele-nebenbaumarten)
  assert.ok(s.arten.eiche.anteilNeuJeJahr > 0 && s.arten.eiche.anteilNeuJeJahr < s.arten.kiefer.anteilNeuJeJahr);
  assert.ok(s.arten.kiefer.anteilNeuJeJahr < s.arten.laerche.anteilNeuJeJahr && s.arten.laerche.anteilNeuJeJahr < 0.01);
  assert.equal(s.arten.eiche.toleranz, null);
  assert.ok(s.arten.fichte.ueberToleranz);
  nah(s.arten.fichte.folge.faeuleAnteil, 0.68);
  const w = W.schaelwahrscheinlichkeiten([{ id: 1, art: 'fichte', bhd: 12 }, { id: 2, art: 'fichte', bhd: 30 }], s);
  assert.ok(w[0].p > 0 && w[1].p === 0);
});

test('Verbissgutachten: Gruppen, Mischbaumarten, Ziel 25 %', () => {
  const v = W.verbiss({ dichte: { reh: 1 } });
  const g = W.verbissgutachten({ verbiss: v });
  assert.equal(g.zielProzent, 25);
  assert.equal(g.zielErreicht, true);
  // Seit 22.12.2026 flache Dichte-Verbiss-Beziehung: 20 Rehe/100 ha allein verfehlen das Ziel nicht mehr sicher;
  // geprüft mit strengem Winter (vorher reh: 20, Winter normal). Seit der Berichtigung der BWI-Prozente 24,6 % bei 20 Rehen,
  // deshalb jetzt mit 34 Rehen (26,3 %)
  const hoch = W.verbissgutachten({ verbiss: W.verbiss({ dichte: { reh: 34 }, winter: 'streng' }) });
  assert.equal(hoch.zielErreicht, false);
  assert.ok(hoch.leittriebverbissProzent.edellaubholz > hoch.leittriebverbissProzent.fichte);
});

test('jahr(): liefert Bestand, Verbiss, Schäle und Gutachten', () => {
  const r = W.erzeugeRevier({ flaeche_ha: 200, zusammenhaengend_ha: 200, rotwildgebiet: 'harz' });
  const e = W.jahr(r, { abschuss: { reh: 6, rot: 3, schwarz: 3 } });
  assert.ok(e.population && e.verbiss && e.schaele && e.gutachten);
  assert.equal(r.jahr, 1);
  assert.equal(r.protokoll.length, 1);
});
