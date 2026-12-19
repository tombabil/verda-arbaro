// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Durchgerechnetes Beispieljahr eines 10-ha-Betriebs im Thüringer Gebirge (Wuchsgebiet 53) und
// Kopplung an den Simulationskern.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as W from '../index.js';
import { KERN, KERN_GRUND, pruefbestand, hoehe } from './hilfen.js';

const z = W.standardZahlen();
const opt = KERN ? {} : { skip: KERN_GRUND };
const nah = (ist, soll, tol, text) => assert.ok(Math.abs(ist - soll) <= tol, `${text ?? ''} ist ${ist}, soll ${soll} ± ${tol}`);

const betrieb = {
  name: 'Beispielbetrieb 10 ha',
  flaeche: 10,
  wuchsgebiet: 53,
  kasse: 5000,
  betreuung: true,
  fbg: true,
  versicherung: { haftpflicht: true, waldbrand: true },
  zertifizierung: 'pefc',
  wegeunterhalt: true,
};

function beispieljahr() {
  return {
    jahr: 2026,
    hiebe: [
      // Bestand A: 4 ha Fichte, Durchforstung (60 Stämme/ha um 28 cm)
      { bestand: 'A', flaeche: 4, entnommen: pruefbestand('fichte', 28, 60) },
      // Bestand B: 4 ha Buche, Zielstärkennutzung (8 Stämme/ha um 55 cm)
      { bestand: 'B', flaeche: 4, entnommen: pruefbestand('buche', 55, 8), provisionProzent: 5 },
    ],
    massnahmen: [
      // Bestand C: 2 ha Schadfläche, Wiederbewaldung mit Buche und Eiche hinter Zaun
      { bestand: 'C', art: 'pflanzung', baumart: 'buche', stueck: 3000, foerderung: { antragVorBeginn: true, flaeche: 2, bedingungen: { anteile: { buche: 60, eiche: 40 } } } },
      { bestand: 'C', art: 'pflanzung', baumart: 'eiche', stueck: 2000, foerderung: { antragVorBeginn: true, flaeche: 2, bedingungen: { anteile: { buche: 60, eiche: 40 } } } },
      { bestand: 'C', art: 'zaun', flaeche: 2, foerderung: { antragVorBeginn: true } },
      { bestand: 'C', art: 'kulturpflege', flaeche: 2, foerderung: { massnahme: 'kultursicherung', kulturjahr: 1, antragVorBeginn: true } },
    ],
  };
}

test('Beispieljahr 10 ha: Buchungen, Gruppen, Deckungsbeiträge und Kasse sind stimmig', opt, (t) => {
  const r = W.jahresabschluss(z, betrieb, beispieljahr());
  const e = r.buchungen.filter((b) => b.art === 'einnahme').reduce((s, b) => s + b.betrag, 0);
  const a = r.buchungen.filter((b) => b.art === 'ausgabe').reduce((s, b) => s + b.betrag, 0);
  nah(r.einnahmen.summe, e, 1e-6);
  nah(r.ausgaben.summe, a, 1e-6);
  nah(r.kasse.ende, r.kasse.anfang + e - a, 1e-6);
  const fix = r.ausgaben.fixkosten;
  const dbSumme = Object.values(r.deckungsbeitraege).reduce((s, d) => s + d.deckungsbeitrag, 0);
  nah(dbSumme - fix, r.ergebnis, 1e-6, 'Summe Deckungsbeiträge minus Fixkosten = Ergebnis');
  for (const b of r.buchungen) assert.ok(Number.isFinite(b.betrag) && b.betrag >= 0, b.unterart);
  // Belegte Einzelposten
  const grundsteuer = r.buchungen.find((b) => b.unterart === 'grundsteuer').betrag;
  nah(grundsteuer, z.wert('rn-kosten-grundsteuer-a-beispiel-10ha-thueringer-gebirge'), 0.1);
  const bg = r.buchungen.find((b) => b.unterart === 'berufsgenossenschaft').betrag;
  nah(bg, z.wert('alltag-svlfg-beitrag-beispiel-10ha'), 7);
  // Förderung: Pflanzung 5000 × 0,47, Zaun 4·√20000 m × 5,40, Kultursicherung 2 ha × 550
  const f = r.buchungen.filter((b) => b.gruppe === 'foerderung');
  nah(f.find((b) => b.unterart === 'zaun').betrag, 4 * Math.sqrt(20000) * 5.4, 1e-6);
  nah(f.filter((b) => b.unterart === 'pflanzung').reduce((s, b) => s + b.betrag, 0), 5000 * 0.47, 1e-6);
  nah(f.find((b) => b.unterart === 'kultursicherung').betrag, 1100, 1e-6);
  assert.ok(r.deckungsbeitraege.A.deckungsbeitrag > 0);
  assert.ok(r.deckungsbeitraege.C.deckungsbeitrag < 0, 'Kulturfläche kostet trotz Förderung');
  assert.ok(Object.values(r.verwendeteZahlen).includes('spielannahme'));
  assert.match(r.steuern, /Steuern/);
  t.diagnostic(
    `Einnahmen ${r.einnahmen.summe.toFixed(0)} € (Holz ${r.einnahmen.holz.toFixed(0)}, Förderung ${r.einnahmen.foerderung.toFixed(0)}); ` +
      `Ausgaben ${r.ausgaben.summe.toFixed(0)} € (Ernte ${r.ausgaben.holzernte.toFixed(0)}, Vermarktung ${r.ausgaben.vermarktung.toFixed(0)}, Kultur ${r.ausgaben.kultur.toFixed(0)}, ` +
      `Schutz ${r.ausgaben.schutz.toFixed(0)}, Pflege ${r.ausgaben.pflege.toFixed(0)}, Fixkosten ${fix.toFixed(0)}); Ergebnis ${r.ergebnis.toFixed(0)} € = ${r.ergebnisJeHa.toFixed(0)} €/ha; ` +
      `Kasse ${r.kasse.anfang} → ${r.kasse.ende.toFixed(0)} €`,
  );
  t.diagnostic(`Hiebe: ${r.hiebe.map((h) => `${h.bestand} ${h.mengen.verkauf.toFixed(0)} Fm, ${h.erloes.jeFm.toFixed(2)} €/Fm, Ernte ${h.erntekosten.jeFm.toFixed(2)} €/Fm`).join('; ')}`);
});

test('Beispieljahr: ohne Antrag keine Förderung, aber Hinweis', opt, () => {
  const j = beispieljahr();
  for (const m of j.massnahmen) m.foerderung.antragVorBeginn = false;
  const r = W.jahresabschluss(z, betrieb, j);
  assert.equal(r.einnahmen.foerderung, 0);
  assert.ok(r.hinweise.some((h) => h.includes('vor Beginn')));
});

test('Vermögensübersicht: Boden nach Bodenrichtwert, Holzvorrat zum Abtriebswert', opt, (t) => {
  const v = W.vermoegen(
    z,
    { ...betrieb, bestaende: [{ id: 'A', flaeche: 4, baeume: pruefbestand('fichte', 30, 500) }, { id: 'C', flaeche: 2, baeume: [] }] },
    { volumen: KERN.volumen },
  );
  nah(v.boden, 10 * 10000 * z.wert('brw-forst-th-2026-median'), 1e-6);
  assert.ok(v.holzvorrat > 0);
  nah(v.summe, v.boden + v.holzvorrat + v.kasse, 1e-6);
  t.diagnostic(`Boden ${v.boden.toFixed(0)} €, Holz ${v.holzvorrat.toFixed(0)} € (${v.bestaende[0].jeHa.toFixed(0)} €/ha Fichte 30 cm, 500 Stämme/ha, ${(v.bestaende[0].vorratVfm / 4).toFixed(0)} Vfm/ha)`);
  assert.throws(() => W.vermoegen(z, { flaeche: 1, bestaende: [{ id: 'x', flaeche: 1, baeume: [{ art: 'fichte', bhd: 30, hoehe: 25, n: 1 }] }] }));
});

test('Kopplung an den Kern: Kahlhieb eines Kernbestands, Volumen bleibt erhalten', opt, (t) => {
  if (typeof KERN.erzeugeBestand !== 'function' || typeof KERN.pflanzeBaum !== 'function' || typeof KERN.kahlhieb !== 'function') {
    t.skip('Kern ohne erzeugeBestand/pflanzeBaum/kahlhieb');
    return;
  }
  const bestand = KERN.erzeugeBestand({ flaeche: 0.5 });
  for (let i = 0; i < 40; i++) {
    const art = i % 2 ? 'fichte' : 'buche';
    const bhd = 18 + i;
    KERN.pflanzeBaum(bestand, { art, bhd, hoehe: hoehe(art, bhd, 35), x: i, y: i });
  }
  const entnommen = KERN.kahlhieb(bestand);
  const vSoll = entnommen.reduce((s, b) => s + b.volumen * b.n * 0.5, 0);
  const h = W.hiebAuswerten(z, { bestand: 'kern', flaeche: 0.5, entnommen });
  nah(h.mengen.derbholz, vSoll, 1e-9 * vSoll);
  nah(h.mengen.verkauf + h.mengen.verlust, vSoll, 1e-9 * vSoll);
  assert.equal(bestand.baeume.length, 0);
});
