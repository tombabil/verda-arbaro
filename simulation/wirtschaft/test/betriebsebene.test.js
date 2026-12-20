// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Gegenprobe auf Betriebsebene: ein typischer Thüringer Privatwaldbetrieb (250 ha, gemischt) im Normaljahr
// gegen die belegten Reinerträge des Testbetriebsnetzes Forst. Nicht kalibriert: Der Test zeigt Soll und Ist
// und zerlegt den Abstand in seine Posten. Er schlägt an, wenn das Ergebnis die Größenordnung verlässt oder
// sich die dokumentierte Abweichung (PRUEFBERICHT.md, Stand 2) deutlich ändert.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as W from '../index.js';
import { KERN, KERN_GRUND, pruefbestand } from './hilfen.js';

const z = W.standardZahlen();
const opt = KERN ? {} : { skip: KERN_GRUND };

// Prüfbetrieb (Testfall, keine Spielannahme): Fläche wie ein Privatwald-Testbetrieb ab 200 ha, Einschlag je ha
// wie im Testbetriebsnetz 2024, Baumartenanteile am Einschlag nach den Flächenanteilen der BWI 3 in Thüringen
// (übrige Laubbäume der Buche, übrige Nadelbäume der Fichte zugeschlagen), je Art halb Durchforstung, halb
// Endnutzung mit den Hiebsdurchmessern der Plausibilitätsprüfung.
export const FLAECHE = 250;
const HIEBE = { fichte: [22, 38], kiefer: [20, 35], buche: [25, 50], eiche: [28, 55] };

export function pruefbetrieb(zahlen = z, hiebOptionen = {}) {
  const anteile = {
    fichte: zahlen.wert('pefc15-anteil-fichte-bwi3'),
    kiefer: zahlen.wert('pefc15-anteil-kiefer-bwi3'),
    buche: zahlen.wert('pefc15-anteil-buche-bwi3'),
    eiche: zahlen.wert('pefc15-anteil-eiche-bwi3'),
  };
  const rest = 100 - Object.values(anteile).reduce((a, b) => a + b, 0);
  anteile.buche += rest / 2;
  anteile.fichte += rest / 2;
  const einschlag = zahlen.wert('tbn-privatwald-einschlag-2024') * FLAECHE; // Fm verkauf
  const hiebe = [];
  for (const [art, [dd, de]] of Object.entries(HIEBE)) {
    for (const [name, dm] of [['df', dd], ['en', de]]) {
      // Stammzahl so, dass die verkaufte Menge dem Einschlagsanteil entspricht (Probe mit 100 Stämmen)
      const probe = W.hiebAuswerten(zahlen, { bestand: 'p', flaeche: 1, entnommen: pruefbestand(art, dm, 100) });
      const ziel = (einschlag * anteile[art]) / 100 / 2;
      const n = (100 * ziel) / probe.mengen.verkauf;
      hiebe.push({ bestand: `${art}-${name}`, flaeche: 1, entnommen: pruefbestand(art, dm, n), provisionProzent: 5, ...hiebOptionen });
    }
  }
  // Übrige Aufwände ohne Eigenlohn aus dem Testbetriebsnetz Kleinprivatwald Bayern 2024 (Ersatzwerte, siehe Prüfbericht)
  const sonstigeAusgaben = ['kultur', 'waldschutz', 'pflege', 'wege'].map((k) => ({
    unterart: k,
    betrag: FLAECHE * zahlen.wert(`kpw-by-aufwand-${k}-2024-ohne-eigenlohn`),
    kennungen: [`kpw-by-aufwand-${k}-2024-ohne-eigenlohn`],
  }));
  const betrieb = { name: 'Prüfbetrieb 250 ha', flaeche: FLAECHE, wuchsgebiet: 53, betreuung: true, fbg: true, versicherung: { haftpflicht: true }, zertifizierung: 'pefc' };
  return { betrieb, jahr: { jahr: 2024, hiebe, sonstigeAusgaben }, einschlag };
}

test('Betriebsebene: Privatwald 250 ha, Normaljahr, Reinertrag I gegen Testbetriebsnetz (Soll: Größenordnung 50–130 €/ha, bekannte Abweichung)', opt, (t) => {
  const { betrieb, jahr, einschlag } = pruefbetrieb();
  const r = W.jahresabschluss(z, betrieb, jahr);
  const ha = (x) => x / FLAECHE;
  const verkauf = r.hiebe.reduce((s, h) => s + h.mengen.verkauf, 0);
  assert.ok(Math.abs(verkauf / einschlag - 1) < 0.01, 'Einschlag getroffen');
  const ist = r.ergebnisJeHa;
  // Soll: Reinertrag I (ohne Förderung) Privatwald ab 200 ha 2024, führende Baumart gemischt bzw. alle Betriebe
  const sollGemischt = z.wert('tbn-reinertrag1-privatwald-gemischt-2024');
  const sollAlle = z.wert('tbn-reinertrag1-privatwald-2024');
  const ertragSoll = z.wert('tbn-privatwald-ertrag-2024');
  const aufwandSoll = z.wert('tbn-privatwald-aufwand-2024');
  const ernteSoll = z.wert('tbn-privatwald-holzernte-2024');
  const erlösFmSoll = z.wert('tbn-holzerloes-privatwald-2024');
  const zeilen = [
    `Reinertrag I: Modell ${ist.toFixed(0)} €/ha; Testbetriebsnetz 2024 gemischt ${sollGemischt}, alle Privatwald ${sollAlle} €/ha`,
    `Holzerlös: Modell ${ha(r.einnahmen.holz).toFixed(0)} €/ha = ${(r.einnahmen.holz / verkauf).toFixed(2)} €/Fm; TBN Ertrag gesamt ${ertragSoll} €/ha, Holzerlös ${erlösFmSoll} €/m³ (≈ ${(erlösFmSoll * z.wert('tbn-privatwald-einschlag-2024')).toFixed(0)} €/ha)`,
    `Holzernte: Modell ${ha(r.ausgaben.holzernte).toFixed(0)} €/ha = ${(r.ausgaben.holzernte / verkauf).toFixed(2)} €/Fm; TBN ${ernteSoll} €/ha = ${(ernteSoll / z.wert('tbn-privatwald-einschlag-2024')).toFixed(2)} €/m³`,
    `Aufwand gesamt: Modell ${ha(r.ausgaben.summe).toFixed(0)} €/ha (Fixkosten ${ha(r.ausgaben.fixkosten).toFixed(0)}, Vermarktung ${ha(r.ausgaben.vermarktung).toFixed(0)}, übrige ${ha(r.ausgaben.sonstige).toFixed(0)}); TBN ${aufwandSoll} €/ha`,
  ];
  // Zerlegung des Abstands zum Reinertrag I aller Privatwaldbetriebe (gleiche Erhebung). Ertrag im TBN enthält die
  // Förderung (Reinertrag II − Reinertrag I); der Rest neben dem Holzerlös sind sonstige Erträge (Jagd, Nebennutzungen).
  const einschlagHa = z.wert('tbn-privatwald-einschlag-2024');
  const foerderungSoll = z.wert('tbn-reinertrag2-privatwald-2024') - sollAlle;
  const holzSoll = erlösFmSoll * einschlagHa;
  const sonstErtrag = ertragSoll - foerderungSoll - holzSoll;
  const teile = {
    holzerloes: ha(r.einnahmen.holz) - holzSoll,
    erntekosten: ernteSoll - ha(r.ausgaben.holzernte),
    uebrigerAufwand: aufwandSoll - ernteSoll - (ha(r.ausgaben.summe) - ha(r.ausgaben.holzernte)),
    sonstigeErtraege: -sonstErtrag,
  };
  const summeTeile = Object.values(teile).reduce((x, y) => x + y, 0);
  zeilen.push(
    `Abstand zu ${sollAlle} €/ha = ${(ist - sollAlle).toFixed(0)}: Holzerlös ${teile.holzerloes.toFixed(0)}, Erntekosten ${teile.erntekosten.toFixed(0)}, ` +
      `übriger Aufwand ${teile.uebrigerAufwand.toFixed(0)}, sonstige Erträge im TBN (nicht modelliert) ${teile.sonstigeErtraege.toFixed(0)} €/ha`,
  );
  for (const l of zeilen) t.diagnostic(l);
  assert.ok(Math.abs(summeTeile - (ist - sollAlle)) < 1e-6, 'Zerlegung geht auf');
  // Prüfung 1: Größenordnung. Toleranz aus der Quelle: Spanne der Reinerträge I im Privatwald 2019–2024 (16–247 €/ha);
  // die Wissensbasis nennt für gemischten Privatwald im Normaljahr 50–130 €/ha.
  assert.ok(ist >= z.wert('tbn-reinertrag1-privatwald-2020') && ist <= z.wert('tbn-reinertrag1-privatwald-2022'), `Reinertrag ${ist.toFixed(0)} €/ha außerhalb der Jahresspanne 2019–2024`);
  // Prüfung 2: bekannte Abweichung (PRUEFBERICHT.md, Stand 2): Modell über dem Soll für gemischte Betriebe (55 €/ha) und über
  // der oberen Grenze 130 €/ha. Der Test meldet, wenn sich das Ergebnis um mehr als 25 €/ha von dem dokumentierten Wert entfernt.
  const DOKUMENTIERT = 177;
  assert.ok(Math.abs(ist - DOKUMENTIERT) <= 25, `Reinertrag ${ist.toFixed(0)} €/ha weicht vom dokumentierten Stand (${DOKUMENTIERT} €/ha) ab – Prüfbericht nachführen`);
});
