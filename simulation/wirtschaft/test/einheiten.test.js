// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Einheitentests: Zahlenzugriff, Schaftform, Sortierung, Kosten, Förderung.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as W from '../index.js';
import { parametersatz, annahmen } from '../daten.js';

const z = W.standardZahlen();
const nah = (ist, soll, tol, text) => assert.ok(Math.abs(ist - soll) <= tol, `${text ?? ''} ist ${ist}, soll ${soll} ± ${tol}`);

const LOKAL = new RegExp(['/ho' + 'me/', '/t' + 'mp/', 'C:' + '\\\\'].join('|'));

test('Jede Quelldatei trägt Lizenz- und Urheberzeile und keine lokalen Pfade', () => {
  for (const ordner of [new URL('../', import.meta.url), new URL('./', import.meta.url)]) {
    for (const datei of fs.readdirSync(ordner).filter((d) => d.endsWith('.js'))) {
      const text = fs.readFileSync(new URL(datei, ordner), 'utf8');
      assert.ok(text.startsWith('// SPDX-License-Identifier: AGPL-3.0-only\n// Copyright (C) 2026 Tom Bombadil'), datei);
      assert.ok(!LOKAL.test(text), `${datei} enthält einen lokalen Pfad`);
    }
  }
});

test('Modul nutzt weder Zufall noch Uhrzeit', () => {
  const ordner = new URL('../', import.meta.url);
  for (const datei of fs.readdirSync(ordner).filter((d) => d.endsWith('.js'))) {
    const text = fs.readFileSync(new URL(datei, ordner), 'utf8');
    assert.ok(!/Math\.random\(|Date\.now\(|new Date\(/.test(text), datei);
  }
});

test('Spielannahmen haben Kennung sa-…, Begründung und Status', () => {
  const ids = new Set();
  for (const a of annahmen) {
    assert.match(a.id, /^sa-[a-z0-9-]+$/);
    assert.ok(!ids.has(a.id), `doppelt: ${a.id}`);
    ids.add(a.id);
    assert.ok(typeof a.begruendung === 'string' && a.begruendung.length > 30, a.id);
    assert.equal(a.status, 'spielannahme');
    assert.ok('wert' in a || 'regel' in a, a.id);
  }
});

test('Zahlenzugriff: Parametersatz vor Kennzahl, Fehler bei fehlender Zahl', () => {
  assert.equal(z.eintrag('foerderung-th-pflanzung').herkunft, 'parametersatz');
  assert.equal(z.eintrag('wm-avzb-laengenuebermass').herkunft, 'kennzahl');
  assert.equal(z.eintrag('sa-stockhoehe').herkunft, 'spielannahme');
  assert.throws(() => z.wert('gibt-es-nicht'), W.FehlendeZahl);
  assert.throws(() => z.wert('sa-gibt-es-nicht'), W.FehlendeZahl);
  // Ein geänderter Parametersatz wirkt sofort.
  const kopie = structuredClone(parametersatz);
  for (const b of Object.values(kopie.bloecke)) for (const p of b.parameter) if (p.kennzahl === 'foerderung-th-pflanzung') p.wert = 1;
  const z2 = W.erzeugeZahlen({ parametersatz: kopie, kennzahlen: Object.values(W.KENNZAHLENDATEIEN).flat(), annahmen });
  assert.equal(z2.wert('foerderung-th-pflanzung'), 1);
  assert.throws(() => W.erzeugeZahlen({ parametersatz: null }));
});

test('Schaftform trifft das vorgegebene Derbholzvolumen und ist monoton', () => {
  for (const [bhd, h, v] of [[30, 28, 0.9], [15, 15, 0.12], [60, 35, 4.2], [45, 25, 1.8]]) {
    const s = W.passeSchaftform(bhd, h, v);
    nah(s.volumen(0, s.derbholzhoehe), v, 1e-9, 'Derbholz');
    nah(s.d(1.3), bhd, 1e-9, 'BHD');
    nah(s.d(s.derbholzhoehe), 7, 1e-6, 'Zopf 7 cm');
    for (let x = 0; x < h; x += 1) assert.ok(s.d(x + 1) <= s.d(x));
  }
  assert.throws(() => W.passeSchaftform(6, 10, 0.01));
  assert.throws(() => W.passeSchaftform(20, 1, 0.1));
});

test('Stärkeklassen nach RVR und Rindenabzug nach AVZB', () => {
  assert.equal(W.staerkeklasse(z, 12.9), '1a');
  assert.equal(W.staerkeklasse(z, 15), '1b');
  assert.equal(W.staerkeklasse(z, 29.99), '2b');
  assert.equal(W.staerkeklasse(z, 30), '3a');
  assert.equal(W.staerkeklasse(z, 45), '4');
  assert.equal(W.staerkeklasse(z, 65), '6');
  assert.equal(W.staerkeklasse(z, 9), null);
  const rf = W.rindenabzugFunktion(z, 'fichte');
  const rb = W.rindenabzugFunktion(z, 'buche');
  const re = W.rindenabzugFunktion(z, 'eiche');
  for (const d of [12, 25, 40, 60]) {
    assert.ok(rf(d) > 0 && rb(d) > 0 && re(d) > 0);
    assert.ok(re(d) >= rb(d), 'Eiche hat dickere Rinde als Buche');
  }
});

test('Sortierung: Volumenerhaltung exakt für alle Artengruppen', () => {
  for (const art of ['fichte', 'tanne', 'douglasie', 'kiefer', 'laerche', 'buche', 'eiche', 'alh', 'aln']) {
    for (const [bhd, h] of [[9, 9], [14, 14], [22, 20], [35, 28], [55, 33], [80, 38]]) {
      const s = W.passeSchaftform(bhd, h, 0.42 * Math.PI / 4 * (bhd / 100) ** 2 * h);
      const vol = s.volumen(0, s.derbholzhoehe);
      const e = W.sortiereBaum({ art, bhd, hoehe: h, volumen: vol }, { zahlen: z, anzahl: 3 });
      const su = W.summen(e);
      nah(su.verkauf + su.verlust, 3 * vol, 1e-9 * vol + 1e-12, `${art} ${bhd}`);
      for (const p of e.posten) assert.ok(p.volumen >= 0);
      assert.ok(su.verlust > 0);
    }
  }
});

test('Sortierung: Stammholz nur ab Mindestklasse, Laubholz-Stammholz endet am Kronenansatz', () => {
  const e = W.sortiereBaum({ art: 'buche', bhd: 50, hoehe: 32, volumen: 2.9 }, { zahlen: z });
  assert.ok(e.schaft.kronenansatz > 5 && e.schaft.kronenansatz < 32);
  assert.ok(e.schaft.stammholzBis <= e.schaft.kronenansatz + 1e-9);
  const klein = W.sortiereBaum({ art: 'buche', bhd: 20, hoehe: 20, volumen: 0.3 }, { zahlen: z });
  assert.equal(W.summen(klein).stammholz, 0, 'Buche 20 cm liefert kein Stammholz (Mindestklasse 3a)');
  const mk = { fichte: W.mindestklasse(z, 'fichte'), buche: W.mindestklasse(z, 'buche') };
  assert.ok(W.KLASSEN.indexOf(mk.fichte) < W.KLASSEN.indexOf(mk.buche));
});

test('Güteanteile summieren sich zu 1', () => {
  for (const art of ['fichte', 'kiefer', 'buche', 'eiche', 'alh', 'aln', 'douglasie', 'laerche']) {
    const a = W.gueteanteile(z, art);
    nah(Object.values(a).reduce((x, y) => x + y, 0), 1, 1e-12, art);
  }
});

test('Erlöse: Preise aus Parametersatz bzw. Kennzahl, Preisfaktor wirkt linear', () => {
  const p1 = W.preis(z, { art: 'fichte', sortiment: 'stammholz', guete: 'B', klasse: '2b' });
  assert.equal(p1.herkunft, 'parametersatz');
  assert.equal(p1.preis, z.wert('holzpreis-st-fichte-b-2b-2022-2024'));
  const p2 = W.preis(z, { art: 'fichte', sortiment: 'stammholz', guete: 'B', klasse: '4' });
  assert.equal(p2.herkunft, 'kennzahl');
  const posten = [{ art: 'buche', sortiment: 'industrieholz', volumen: 10 }];
  const a = W.erloese(posten, { zahlen: z });
  const b = W.erloese(posten, { zahlen: z, preisFaktor: 0.7 });
  nah(b.summe, 0.7 * a.summe, 1e-9);
  assert.equal(a.preisjahr, 2024);
});

test('Harvesterkosten fallen mit der Stückmasse bis zum Satz des Starkholzverfahrens; Verfahrenswahl nach Gelände', () => {
  let alt = Infinity;
  const boden = W.fvaSatz(z, 'erntekosten-fva-koenigsbronner-harvester'); // Untergrenze sa-harvester-untergrenze (23.12.2026)
  for (const sv of [0.13, 0.2, 0.31, 0.47, 0.77, 1.2]) {
    const k = W.harvesterkosten(z, sv).satz;
    assert.ok(k < alt || k === boden);
    assert.ok(k >= boden);
    alt = k;
  }
  // Tafelwert 0,47 Fm (18,17 €/Fm) + 20 % Unternehmergewinn, mal Preisanpassung auf heute
  const pa = W.harvesterPreisanpassung(z);
  nah(W.harvesterkosten(z, 0.47).satz, 18.17 * 1.2 * pa.faktor, 1e-9);
  nah(pa.faktor, (pa.spanne[0] + pa.spanne[1]) / 2, 1e-12);
  assert.equal(W.waehleVerfahren(z, 'fichte', { hangneigung: 10 }), 'harvester');
  assert.equal(W.waehleVerfahren(z, 'buche', { hangneigung: 10 }), 'motormanuell');
  assert.equal(W.waehleVerfahren(z, 'fichte', { hangneigung: 40 }), 'gebirgsharvester');
  assert.equal(W.waehleVerfahren(z, 'fichte', { hangneigung: 60 }), 'seilkran');
  assert.ok(W.pruefeVerfahren(z, 'pferd', {}, 40).length === 1);
  assert.ok(W.pruefeVerfahren(z, 'harvester', { hangneigung: 45 }).length === 1);
  assert.throws(() => W.erntekostensatz(z, 'hubschrauber', { art: 'fichte', bhd: 30, stueckmasse: 1 }));
});

test('Fixkosten: Grundsteuer und Berufsgenossenschaft treffen die belegten Rechenbeispiele', () => {
  nah(W.grundsteuer(z, { flaeche: 10, wuchsgebiet: 53 }), z.wert('rn-kosten-grundsteuer-a-beispiel-10ha-thueringer-gebirge'), 0.1, 'Grundsteuer 10 ha WG 53');
  nah(W.berufsgenossenschaft(z, 1), z.wert('alltag-svlfg-beitrag-beispiel-1ha'), 1, 'SVLFG 1 ha');
  nah(W.berufsgenossenschaft(z, 10), z.wert('alltag-svlfg-beitrag-beispiel-10ha'), 0.02 * 330, 'SVLFG 10 ha');
  assert.equal(W.berufsgenossenschaft(z, 0.2), 0);
  assert.equal(W.betreuung(z, 0.4), 0);
  assert.equal(W.betreuung(z, 2), z.wert('alltag-befoersterung-betrieb-0-5-3ha'));
  nah(W.betreuung(z, 10), 10 * z.wert('alltag-befoersterung-betrieb-3-10ha'), 1e-9);
  nah(W.betreuung(z, 10, true), 10 * z.wert('alltag-befoersterung-betrieb-3-10ha') * 0.7, 1e-9);
  assert.match(W.steuerhinweis(), /nicht berechnet/);
});

test('Kultur- und Pflegekosten', () => {
  const p = W.massnahmenkosten(z, { art: 'pflanzung', baumart: 'buche', stueck: 1000 });
  nah(p.betrag, 1000 * z.wert('pk-foerderung-sn-pflanze-buche-wurzelnackt'), 1e-9);
  nah(W.zaunlaenge(z, 1), 400, 1e-9);
  const jp = W.massnahmenkosten(z, { art: 'jungbestandspflege', flaeche: 2 });
  nah(jp.betrag, 2 * 27 * z.wert('kpw-by-eigenlohn-satz'), 1e-9);
  assert.throws(() => W.massnahmenkosten(z, { art: 'saat', baumart: 'eiche' }));
  assert.throws(() => W.massnahmenkosten(z, { art: 'zauberei' }));
});

test('Förderung: Antragspflicht, Bedingungen, Fristen, Bagatellgrenze', () => {
  const ohneAntrag = W.foerderbetrag(z, { massnahme: 'pflanzung', stueck: 2000 });
  assert.equal(ohneAntrag.betrag, 0);
  assert.ok(ohneAntrag.moeglich > 0);
  const ok = W.foerderbetrag(z, { massnahme: 'pflanzung', stueck: 2000, flaeche: 0.5, antragVorBeginn: true, bedingungen: { anteile: { buche: 100 } } });
  nah(ok.betrag, 2000 * 0.47, 1e-9);
  assert.equal(ok.frist.art, 'abnahme');
  assert.equal(ok.frist.jahre, 5);
  assert.equal(ok.rechtsanspruch, false);
  const nadel = W.foerderbetrag(z, { massnahme: 'pflanzung', stueck: 2000, flaeche: 2, antragVorBeginn: true, bedingungen: { anteile: { fichte: 80, buche: 20 } } });
  assert.equal(nadel.betrag, 0);
  assert.ok(nadel.abgelehnt.length >= 2);
  const weg = W.foerderbetrag(z, { massnahme: 'wegebau', ausgaben: 10000, antragVorBeginn: true });
  nah(weg.betrag, 7000, 1e-9);
  assert.equal(weg.frist.jahre, 12);
  nah(W.foerderbetrag(z, { massnahme: 'wegebau', ausgaben: 10000, strukturschwach: true, antragVorBeginn: true }).betrag, 9000, 1e-9);
  const nv = W.foerderbetrag(z, { massnahme: 'naturverjuengung', flaeche: 30, antragVorBeginn: true });
  nah(nv.betrag, 25 * 1120, 1e-9);
  const spaet = W.foerderbetrag(z, { massnahme: 'ruecken_bodenschonend', fm: 100, ausgaben: 3000, jahr: 2027, antragVorBeginn: true });
  assert.equal(spaet.betrag, 0);
  const gedeckelt = W.foerderbetrag(z, { massnahme: 'ruecken_bodenschonend', fm: 100, ausgaben: 1000, jahr: 2026, antragVorBeginn: true });
  nah(gedeckelt.betrag, 650, 1e-9);
  const klein = W.antrag(z, [{ massnahme: 'pflanzung', stueck: 500, antragVorBeginn: true }]);
  assert.equal(klein.summe, 0, '235 € liegt unter der Bagatellgrenze 700 €');
  assert.equal(W.foerderbetrag(z, { massnahme: 'einzelschutz', stueck: 10, hoehe: 180, antragVorBeginn: true }).betrag, 45);
  assert.equal(W.foerderbetrag(z, { massnahme: 'einzelschutz', stueck: 10, hoehe: 150, antragVorBeginn: true, bedingungen: { einzelschutzKunststoff: true } }).betrag, 0);
});
