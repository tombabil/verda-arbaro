// SPDX-License-Identifier: AGPL-3.0-only AND Apache-2.0
// Copyright (C) 2026 Tom Bombadil
// Copyright 2020 Stefan Holm (HeProMo, Eidg. Forschungsanstalt WSL; Formeln und Faktoren)
//
// Zusatzmodul Ernte- und Rückezeiten nach HeProMo 2.6.2 (WSL, Apache License 2.0; HERKUNFT.md).
//
// GEÄNDERT gegenüber dem Original: Formeln und Faktoren der Modelle Radharvester 2014, Forwarder 2018, Motormanuell 2014,
// Schlepper 2014, Mobilseilkran 1999 (gesamt) und Kombiseilgerät 2018 (gesamt) aus Java in reine JavaScript-Funktionen
// übertragen; Oberfläche, Druckausgabe, Tragschlepper-Traktionswinde und Mehrwertsteuer weggelassen; feste Klassen durch
// Zahlenwerte (Meter, Prozent) ersetzt, die hier den Klassen zugeordnet werden.
//
// Zeitbegriffe des Originals: PMH15 = Maschinenstunde einschließlich Unterbrechungen bis 15 min, WPPH = Arbeitsstunde einer
// Person einschließlich indirekter Arbeiten, Wegezeiten und Pausen, WPSH = Dauer der Arbeit am Arbeitsplatz.
// Menge: Kubikmeter ohne Rinde. EICHUNG (Holm u. a. 2020, doi 10.1371/journal.pone.0244289, Tab. 2): Harvester,
// Forwarder, Schlepper und Motormanuell aus Betriebsdaten deutscher Forstverwaltungen (Rheinland-Pfalz, Baden-Württemberg,
// Bayern, beim Forwarder auch Thüringen); Mobilseilkran und Kombiseilgerät aus der Schweiz. Rüst-, Wege- und Pausenzeiten
// sind Vorgaben des Schweizer Programms.

export const NAME = 'erntezeit-hepromo';
export const FASSUNG = 'HeProMo 2.6.2 (685a024)';
export const LIZENZ = 'Apache-2.0';
export const VERFAHREN = ['harvester', 'forwarder', 'motormanuell', 'schlepper', 'mobilseilkran', 'kombiseilgeraet'];

const F_0BIS15 = 1.1; // unvermeidbare Verlustzeiten bis 15 min
const F_INDIREKT = 1.1; // indirekte Arbeitszeiten
const F_INDIREKT_MOTORMANUELL = 1.4;
const F_WEGE_FEST = 1.125; // im Modell Motormanuell fest unterstellt

const wege = (o) => {
  const arbeit = o.arbeitszeit_min ?? 540;
  return arbeit / (arbeit - (o.wegzeiten_min ?? 60));
};

/** Wert der ersten Klasse, deren Obergrenze nicht überschritten ist: stufen = [[bis, wert], …, [Infinity, wert]]. */
const stufe = (x, stufen) => stufen.find(([bis]) => x <= bis)[1];

function pflicht(o, feld, lo, hi, verfahren) {
  const x = o[feld];
  if (!(x >= lo && x <= hi)) throw new RangeError(`${verfahren}: ${feld} = ${x} außerhalb des Modellbereichs ${lo}–${hi}.`);
  return x;
}

/** Ergebnis der Einmann-Maschinenmodelle 2014/2018 aus der Leistung in m³ o. R. je PMH15. */
function maschine(name, leistung, o) {
  const h = 1 / leistung;
  const w = h * F_INDIREKT * wege(o);
  return { dauer_h: w, person_h: w, maschinen_h: { [name]: h } };
}

// Rindenfaktor: Das Original rechnet Leistungen, die mit Rinde angegeben sind, mit festem Faktor um; `rindenfaktor`
// ersetzt ihn (Vorgabe: Wert des Originals für den Regelfall).
const rinde = (o, vorgabe, fest) => (o.rindenfaktor ?? vorgabe) / fest;

function harvester(o) {
  const gross = o.maschine === 'gross';
  const bhd = Math.min(pflicht(o, 'bhd_cm', gross ? 15 : 12, 75, 'harvester'), gross ? 60 : 50);
  const hang = o.hangneigung ?? 0;
  if (hang > 60) throw new RangeError(`harvester: hangneigung = ${hang} außerhalb des Modellbereichs 0–60.`);
  const l = Math.log(bhd);
  const laub = (o.laubanteil ?? 0) * 100;
  const zuschlag = 1
    + ({ vollholzig: 0.05, normal: 0, abholzig: -0.05 }[o.form ?? 'normal'])
    + stufe(laub, [[0, 0], [25, -0.025], [50, -0.05], [75, -0.075], [Infinity, -0.1]])
    + (o.liegend ?? 0) // Zuschlag für vorgerücktes (bis +0,25) oder zugefälltes (bis −0,125) Holz
    + stufe(hang, [[30, 0], [40, -0.05], [50, -0.1], [Infinity, -0.15]]);
  const tap = (gross ? -34.4624 - 24.9268 + (14.7029 + 9.5333) * l : -34.4624 + 14.7029 * l) * zuschlag;
  return maschine('harvester', tap * rinde(o, 0.89, 0.9), o);
}

function forwarder(o) {
  const minderung = 1
    - stufe(o.entfernung_m ?? 0, [[200, 0], [400, 0.05], [600, 0.1], [900, 0.15], [1200, 0.175], [Infinity, 0.2]])
    - stufe(o.hangneigung ?? 0, [[15, 0], [25, 0.025], [35, 0.05], [45, 0.1], [Infinity, 0.15]])
    - stufe(o.sortimente ?? 3, [[3, 0], [6, 0.025], [Infinity, 0.05]])
    - ({ keine: 0, maessig: 0.05, stark: 0.1 }[o.erschwernisse ?? 'keine'])
    - stufe(-(o.gassenabstand_m ?? 40), [[-40, 0], [-30, 0.05], [Infinity, 0.15]])
    + (o.maschine === 'gross' ? 0.2 : 0);
  const bhd = pflicht(o, 'bhd_cm', 0, 200, 'forwarder');
  return maschine('forwarder', (4.14 + 0.31 * bhd) * minderung * rinde(o, 0.89, 0.89), o);
}

function motormanuell(o) {
  const huegel = o.region !== 'gebirge';
  const bhd = pflicht(o, 'bhd_cm', 15, 100, 'motormanuell');
  const laub = o.laubanteil ?? 0;
  const kiefer = o.kieferanteil ?? 0;
  if (laub + kiefer > 1) throw new RangeError('motormanuell: Laub- und Kieferanteil zusammen über 1.');
  const l = Math.log(Math.max(35, Math.min(bhd, huegel ? 90 : 75)));
  let tap = -8.8441 + (huegel ? 1.5564 : 0) + 2.7332 * l + 2.5214 * laub - 1.3273 * kiefer
    - (huegel ? 0.1601 * l : 0) - 0.3171 * l * laub + 0.4712 * l * kiefer;
  if (bhd < 35) {
    const [f, k, b] = huegel ? [0.86, 0.94, 1.54] : [0.52, 0.63, 1.18];
    const k15 = f * (1 - kiefer - laub) + k * kiefer + b * laub;
    tap = ((tap - k15) / 20) * (bhd - 15) + k15;
  }
  // tap: m³ o. R. je Arbeitsstunde einer Person bei fest unterstellten Wegezeiten
  const h = 1 / (tap * rinde(o, 0.88, 0.9));
  const person = (h / F_WEGE_FEST) * wege(o);
  const personen = o.personen ?? 1;
  return { dauer_h: person / personen, person_h: person, maschinen_h: { motorsaege: (h / (F_WEGE_FEST * F_INDIREKT_MOTORMANUELL)) * 0.7 } };
}

function schlepper(o) {
  const art = o.maschine ?? 'kran';
  const [c, d] = { seil: [-6.4945, 1.1923], kran: [-3.5725, 3.0337], klemmbank: [0, 8.0771] }[art];
  let v = pflicht(o, 'stueckmasse_m3', art === 'klemmbank' ? 0.36 : 0.05, Infinity, 'schlepper');
  let klein = 1;
  if (v < 0.14) {
    klein = v / 0.14;
    v = 0.14;
  }
  const klasse = stufe(o.entfernung_m ?? 0, [[300, 1], [500, 2], [700, 3], [900, 4], [Infinity, 5]]);
  const beizug = stufe(o.beizug_m ?? 0, [[20, 0], [40, -0.1], [Infinity, -0.2]]);
  const tap = (15.8005 - 1.7838 * Math.log(klasse) + c + d * Math.log(v)) * klein * (1 + beizug);
  return maschine('schlepper', tap * rinde(o, 0.89, 0.9), o);
}

/** Mobilseilkran: Planung, Auf- und Abbau, Seilen und Lagerplatz; ohne Fällen und Aufarbeiten. */
function mobilseilkran(o) {
  const menge = pflicht(o, 'menge_m3', 1e-9, Infinity, 'mobilseilkran'); // m³ o. R. je Linie
  const v = pflicht(o, 'stueckmasse_m3', 1e-9, Infinity, 'mobilseilkran');
  const l = o.linienlaenge_m ?? 300;
  const fd = o.fahrdistanz_m ?? l / 2;
  const dz = o.zuzug_m ?? 15;
  const mehrseil = o.seilsystem === 'mehrseil';
  const nInst = o.personen_aufbau ?? 3;
  const nSeil = o.personen_seilen ?? 2;
  const nLager = (o.personen_lagerplatz ?? 1) * (o.einsatz_lagerplatz ?? 1);
  const w = wege(o);
  // Planung: Abstecken (2 Personen), mit Projekt zusätzlich Profil (2) und Ausarbeitung (1); Stunden PSH15
  const abstecken = (50 + 0.6 * l) / 120;
  const profil = o.projekt ? (0.4 * l) / 120 : 0;
  const ausarbeiten = o.projekt ? (60 + 0.2 * l) / 60 : 0;
  const planung = (abstecken + profil + ausarbeiten) * F_INDIREKT * w;
  const planungPerson = (2 * (abstecken + profil) + ausarbeiten) * F_INDIREKT * w;
  // Auf- und Abbau: Personenminuten, unabhängig von der Holzmenge
  const stuetzen = o.stuetzenhoehen_m ?? [12];
  const min = (mehrseil ? 281 + 2.332 * l : 497 + 0.577 * l)
    + (o.endmast_m === null ? 0 : -1 + 19.57 * (o.endmast_m ?? 8))
    + stuetzen.reduce((s, h) => s + 177 + 10.5 * h, 0)
    + (-17 + 0.149 * Math.max(l, 150))
    - (mehrseil && (o.maschinenstandort ?? 'oben') === 'oben' ? 8 + 0.08 * l : 0);
  const aufbau0 = min / 60 / nInst;
  const aufbau = aufbau0 * F_0BIS15 * 1.5 * w;
  // Seilen: PSH0 je Last, Lastvolumen mit Rinde
  const zuzug = o.zuzug_schwer ? 1.578 + 0.068 * dz : 0.883 + 0.061 * dz;
  const last0 = (0.642 - 0.399 * Math.log(v)) / 60 + zuzug / 60 + 0.0106 + (1.0452 + 0.00934 * fd) / 60 + 0.0151 + (0.266 * v ** -0.69) / 60;
  const seilen0 = (last0 / (0.691 + 0.668 * v + 0.0014 * fd) / (o.rindenfaktor ?? 0.89)) * menge;
  const seilen = seilen0 * F_0BIS15 * w * 1.053;
  const lager = seilen0 * F_0BIS15 * F_INDIREKT * w;
  return {
    dauer_h: (planung + aufbau + seilen) / menge,
    person_h: (planungPerson + aufbau * nInst + seilen * nSeil + lager * nLager) / menge,
    maschinen_h: {
      seilkran: ((aufbau0 * 0.2 + seilen0 * 0.9) * F_0BIS15) / menge,
      kranfahrzeug: (seilen0 * (o.laufzeit_kranfahrzeug ?? 0.75) * F_0BIS15) / menge,
    },
  };
}

/** Kombiseilgerät: Auf- und Abbau, Fällen und Rücken, Verziehen. */
function kombiseilgeraet(o) {
  const menge = pflicht(o, 'menge_m3', 1e-9, Infinity, 'kombiseilgeraet'); // m³ o. R. des Auftrags
  const hang = o.hangneigung ?? 0;
  const schwer = o.erschwernisse && o.erschwernisse !== 'keine' ? 1 : 0;
  const laenge = o.linienlaenge_m ?? 100;
  const stuetzen = o.stuetzen ?? 1;
  const n = o.aufstellungen ?? 1;
  const personen = o.personen ?? 3.5;
  const pph = 4.0613 - 0.015 * hang - 0.4276 * schwer - 0.0097 * (o.laubanteil ?? 0) * 100;
  if (!(pph > 0)) throw new RangeError('kombiseilgeraet: Leistung nicht positiv.');
  // Auf- und Abbau: Die Gerade wird bei kurzen Linien ohne Stützen negativ; hier auf 0 begrenzt (Zusatz gegenüber dem Original).
  const aufbau = (n * Math.max(0, -15.8938 + 0.0573 * laenge + 0.2645 * hang + 9.2746 * stuetzen + 10.9707 * schwer)) / personen;
  const arbeit = menge / pph / personen;
  const dauer = (aufbau + arbeit) * F_INDIREKT * wege(o);
  const geraet = n * (1.5166 + 0.007 * laenge + 1.2922 * stuetzen) + arbeit * 0.8;
  return {
    dauer_h: dauer / menge,
    person_h: (dauer * personen) / menge,
    maschinen_h: {
      kombiseilgeraet: Math.min(geraet, aufbau + arbeit) / menge,
      motorsaege: (arbeit * 0.5) / menge,
      verzugsfahrzeug: (arbeit * 0.8 * (o.einsatz_verzugsfahrzeug ?? 0.5)) / menge,
    },
  };
}

const MODELLE = { harvester, forwarder, motormanuell, schlepper, mobilseilkran, kombiseilgeraet };

/**
 * Ernte- oder Rückezeit je Kubikmeter ohne Rinde und, mit Stundensätzen, die Kosten.
 * @param {string} verfahren eines von VERFAHREN
 * @param {object} o Bedingungen: bhd_cm, stueckmasse_m3, entfernung_m, hangneigung (%), laubanteil und kieferanteil (0–1),
 *   maschine, sortimente, erschwernisse, gassenabstand_m, beizug_m, region; Seilgeräte: menge_m3, linienlaenge_m, stuetzen …
 *   saetze: { person, <maschine> } in Währung je Stunde; Maschinen ohne Lohn, sofern person gesetzt ist
 * @returns {{ stunden_je_m3: number, dauer_je_m3: number, maschinenstunden_je_m3: object, kosten_je_m3: number|null }}
 *   stunden_je_m3: Arbeitsstunden aller Personen; kosten_je_m3: null, wenn ein nötiger Satz fehlt
 */
export function erntezeit(verfahren, o = {}) {
  const modell = MODELLE[verfahren];
  if (!modell) throw new Error(`Erntezeit: unbekanntes Verfahren „${verfahren}“ (erlaubt: ${VERFAHREN.join(', ')}).`);
  const r = modell(o);
  let kosten = null;
  if (o.saetze) {
    const posten = [[r.person_h, o.saetze.person], ...Object.entries(r.maschinen_h).map(([m, h]) => [h, o.saetze[m]])];
    if (posten.every(([, satz]) => satz != null)) kosten = posten.reduce((s, [h, satz]) => s + h * satz, 0);
  }
  return { stunden_je_m3: r.person_h, dauer_je_m3: r.dauer_h, maschinenstunden_je_m3: r.maschinen_h, kosten_je_m3: kosten };
}
