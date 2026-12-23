// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Jahresablauf: einmal je Jahr die Region (Großereignisse, Käferdynamik, Dürre-Gedächtnis), dann je Bestand
// die Abgangsliste. Reihenfolge im Jahr: Sturm (Winter) → Schneebruch (Winter) → Buchdrucker (Sommer, nutzt
// das frische Sturm- und Bruchholz) → Dürre → Waldbrand → Eschentriebsterben.
// Käfer, Dürre und Brand sehen den gedeckelten HTI (htiGefahr, Spielannahme gefahren-hti-deckel).

import { normalisiereWitterung, witterungHistorisch, generationen, htiGefahr, REIHE_JAHRE } from './klima.js';
import { schwierigkeit } from './schwierigkeit.js';
import { grosssturm, sturmBestand, inMioFm, sturmAusMenge } from './sturm.js';
import { schneeBestand } from './weitere.js';
import { grossschnee, mittelsturm, grundlastFaktor, nonneJahr, nonneBestand, spaetfrostJahr } from './grossereignisse.js';
import { escheBestand } from './weitere.js';
import { regionKaeferStart, regionKaeferJahr, grundlastSturmholzRegion, kaeferBestand } from './kaefer.js';
import { duerreStress, duerreBestand, zuwachsfaktor } from './duerre.js';
import { brandBestand, brandzahlAusWitterung } from './brand.js';
import { sortiert, restListe, volumenFunktion } from './hilfen.js';
import { annahme } from './kennzahlen.js';

/** Dokumentierte Thüringer Stürme mit Fichtensturmholz (Mio. m³) für die Nachrechnung der Region. */
export function dokumentierteStuerme() {
  return {
    1990: { name: 'Vivian/Wiebke 1990', mioFm: inMioFm('sturm-1990-schadholz-th') },
    2007: { name: 'Kyrill 2007', mioFm: inMioFm('sturm-2007-kyrill-schadholz-th') },
    2018: { name: 'Friederike 2018', mioFm: inMioFm('sturm-2018-friederike-schadholz-th') },
    2022: { name: 'Ylenia/Zeynep/Antonia 2022', mioFm: inMioFm('sturm-2022-februar-schadholz-th') },
  };
}

/**
 * Neuer Regionalzustand vor dem ersten Jahr (endemische Lage, kein Dürre-Gedächtnis).
 * @param {object} [p] { kaefer (Parameter statt der Kalibrierung), witterung (Witterungsjahr, wählt den Käfersatz) }
 */
export function regionStart(jahr, p = {}) {
  return { jahr: jahr - 1, kaefer: regionKaeferStart(p.kaefer, p.witterung), duerre: { D: 0, htiVorjahr: 0 }, nonne: { phase: null, jahre: 0 } };
}

/**
 * Ein Jahr der Region.
 * @param {object} region Zustand aus regionStart oder dem Vorjahr (wird nicht verändert)
 * @param {object} witterung Witterungsjahr (siehe klima.js)
 * @param {object|string} grad Schwierigkeitsgrad
 * @param {() => number} zufall
 * @param {object} [o] { grosssturm, grossschnee, mittelsturm, nonne, spaetfrost }: vorgegebene Ereignisse
 *   (null = keines, undefined = würfeln). Stand 5: Über diese Vorgaben lassen sich die Ereignisse später aus
 *   Tageswerten auslösen statt aus Jahreswahrscheinlichkeiten (ausloeser.js, ereignisseAusTageswerten).
 *   mittelsturm === false: Sturm-Grundlast ohne Zerlegung (Faktor 1, für die beobachtete Geschichte);
 *   { kaefer, duerre }: Parameter statt der Kalibrierung (nur für die Kalibrierung selbst)
 */
export function regionJahr(region, witterung, grad, zufall, o = {}) {
  const g = schwierigkeit(grad);
  const w = normalisiereWitterung(witterung);
  const jahr = w.jahr ?? region.jahr + 1;
  const gs = o.grosssturm !== undefined ? o.grosssturm : grosssturm(g, zufall);
  const gsch = o.grossschnee !== undefined ? o.grossschnee : grossschnee(g, zufall);
  // Stand 5: neue Ereignistypen (grossereignisse.js); Ziehungen nach den bisherigen, damit Großsturm und
  // Großschnee bei gleichem Zufallsstrom gleich bleiben
  const ms = o.mittelsturm !== undefined ? o.mittelsturm : mittelsturm(g, zufall);
  const nonne = o.nonne !== undefined ? o.nonne : nonneJahr(region.nonne, g, zufall);
  const sf = o.spaetfrost !== undefined ? o.spaetfrost : spaetfrostJahr(g, zufall);
  const gen = generationen(w);
  const k = regionKaeferJahr(region.kaefer, {
    hti: w.hti, g: gen, witterung: w, sturmholzFichte: gs ? gs.sturmholzFichteMioM3 : 0, grundlast: grundlastSturmholzRegion(g.raten),
  }, o.kaefer);
  const D = duerreStress(region.duerre.D, region.duerre.htiVorjahr, o.duerre);
  const neu = { jahr, kaefer: k.zustand, duerre: { D, htiVorjahr: htiGefahr(w.hti) }, nonne: nonne ?? { phase: null, jahre: 0 } };
  return {
    region: neu,
    info: {
      jahr, witterung: w, grad: g.id, grosssturm: gs, grossschnee: gsch, generationen: gen, htiGefahr: htiGefahr(w.hti),
      mittelsturm: ms || null, sturmGrundlastFaktor: ms === false ? 1 : grundlastFaktor(g, ms || null),
      nonne: nonne ?? { phase: null, jahre: 0 }, spaetfrost: sf,
      klimapfad: w.klimapfad ?? null, klimaDelta: w.klimaDelta ?? null,
      kaefer: {
        dichteVorjahr: region.kaefer.dichte ?? region.kaefer.a, L: k.L, S: k.S, a: k.a, dichte: k.dichte, befallMioM3: k.V, H: k.zustand.H,
        stufen: k.stufen, dichteLand: k.dichteLand,
      },
      duerre: { D, htiAusloeser: region.duerre.htiVorjahr },
    },
  };
}

/**
 * Regionalzustand nach der beobachteten Geschichte (DWD-Sommer, dokumentierte Stürme), etwa als Start
 * eines Spiels nach 2026. Deterministisch, ohne Zufall. `witterung`: Funktion Jahr → Witterungsjahr; mit
 * witterungHistorischTageswetter (kaeferTageswetter.js) rechnet der Käfer mit Generationen aus Tageswerten.
 */
export function regionAusGeschichte(bisJahr, { abJahr = 1995, p = {}, witterung = witterungHistorisch } = {}) {
  if (bisJahr > REIHE_JAHRE[1]) throw new Error(`DWD-Reihe endet ${REIHE_JAHRE[1]}`);
  const st = dokumentierteStuerme();
  let region = regionStart(abJahr, { ...p, witterung: witterung(abJahr) });
  const verlauf = [];
  for (let j = abJahr; j <= bisJahr; j++) {
    const s = st[j] ? sturmAusMenge(st[j].name, st[j].mioFm) : null;
    const r = regionJahr(region, witterung(j), 'realistisch', () => 0.5, { grosssturm: s, grossschnee: null, mittelsturm: false, nonne: null, spaetfrost: null, kaefer: p.kaefer, duerre: p.duerre });
    region = r.region;
    verlauf.push(r.info);
  }
  return { region, verlauf };
}

const ARTEN = () => Object.keys(annahme('sturm-artgruppen'));

/**
 * Schadereignisse eines Bestands in einem Jahr. Verändert den Bestand nicht.
 * @param {object} o
 * @param {object} o.bestand Bestand des Kerns { flaeche, standort, baeume: [{ id, art, bhd, hoehe, alter, n, baumart? }] }
 * @param {object} o.info   info aus regionJahr für dieses Jahr
 * @param {object} [o.kontext] Lage: { hoehenstufe, hoeheUeberNN, vernaesst, randlage, jahreSeitEingriff,
 *   entnommenerGrundflaechenanteil, exposition, kuppe, hangneigung (%), swb, nachbarBefall, temperaturOffset, kaeferDisposition,
 *   nutzung ('bewirtschaftet'), nonneBekaempft }
 * @param {object} [o.zustand] Zustand des Bestands aus dem Vorjahr (Rückgabe zustand)
 * @param {object} [o.aktionen] { sanierung, sturmholzAufarbeitung }: Anteile 0..1, null = Landesmittel
 * @param {() => number} o.zufall
 * @param {object} [o.optionen] { volumen(art, bhd, hoehe) } Volumenfunktion des Kerns; { nester: true } Käferabgänge der
 *   Einzelbäume mit Koordinaten x, y [m] in Nestern (nester.js)
 */
export function bestandJahr({ bestand, info, kontext = {}, zustand = {}, aktionen = {}, zufall, optionen = {} }) {
  if (typeof zufall !== 'function') throw new Error('bestandJahr braucht eine Zufallsfunktion');
  // Stand 6: Winter- und Sommerteil getrennt (bestandWinter, bestandSommer); in einem Aufruf hintereinander, auf
  // demselben Bestand und demselben Zufallsstrom, ergibt das genau die bisherige Rechnung.
  const w = bestandWinter({ bestand, info, kontext, zufall, optionen });
  const s = bestandSommer({ bestand, winter: w, info, kontext, zustand, aktionen, zufall, optionen });
  const abgaenge = [...w.abgaenge, ...s.abgaenge];
  return { ...s, abgaenge, summe: summeJeUrsache(abgaenge) };
}

function summeJeUrsache(abgaenge) {
  const summe = {};
  for (const a of abgaenge) {
    const s = summe[a.ursache] || (summe[a.ursache] = { n: 0, volumen: 0 });
    s.n += a.n;
    s.volumen += a.volumen;
  }
  return summe;
}

function gemeinsames(bestand, info, kontext, zufall, optionen) {
  const g = schwierigkeit(info.grad);
  const vol = volumenFunktion(optionen);
  const F = bestand.flaeche;
  const ktx = { hoehenstufe: bestand.standort?.hoehenstufe ?? 'planar_kollin', ...kontext };
  const baeume = sortiert(bestand.baeume);
  const rest = restListe(baeume);
  return { g, ktx, gemein: { baeume, rest, flaeche: F, zufall, vol } };
}

/**
 * Winterteil eines Bestandsjahres (Stand 6): Sturm und Schneebruch. Verändert den Bestand nicht. Der Sommerteil
 * (bestandSommer) setzt denselben Zufallsstrom fort und braucht den Bestand im Stand vor dem Winterteil; dazwischen
 * darf der Aufrufer die Winterabgänge anwenden und über die Aufarbeitung entscheiden.
 * @param {object} o wie bestandJahr ohne zustand und aktionen
 * @returns {{ jahr, abgaenge: object[], summe, sturmholzFichte: number, getroffen: { sturm, schnee } }}
 *   abgaenge: Sturm (Ursache sturm), danach Schneebruch (Ursache schneebruch); reine Daten (JSON)
 */
export function bestandWinter({ bestand, info, kontext = {}, zufall, optionen = {} }) {
  if (typeof zufall !== 'function') throw new Error('bestandWinter braucht eine Zufallsfunktion');
  const { g, ktx, gemein } = gemeinsames(bestand, info, kontext, zufall, optionen);
  const sturm = sturmBestand({ ...gemein, kontext: ktx, grossereignis: info.grosssturm, grundlastFaktor: info.sturmGrundlastFaktor ?? 1, grad: g });
  const schnee = schneeBestand({ ...gemein, kontext: ktx, grossereignis: info.grossschnee, grad: g });
  const abgaenge = [...sturm.abgaenge, ...schnee.abgaenge];
  return {
    jahr: info.jahr,
    abgaenge,
    summe: summeJeUrsache(abgaenge),
    sturmholzFichte: sturm.sturmholzFichte,
    getroffen: { sturm: sturm.getroffen, schnee: schnee.getroffen },
  };
}

/**
 * Sommerteil eines Bestandsjahres (Stand 6): Buchdrucker (mit dem frischen Sturm- und Bruchholz des Winterteils),
 * Dürre, Waldbrand, Eschentriebsterben, Nonne. Verändert den Bestand nicht.
 * @param {object} o wie bestandJahr, dazu
 * @param {object} o.bestand Bestand im Stand vor dem Winterteil (dieselben Bäume mit denselben Stammzahlen)
 * @param {object} o.winter Rückgabe von bestandWinter für diesen Bestand und dieses Jahr
 * @param {() => number} o.zufall derselbe Strom wie beim Winterteil, dort fortgesetzt
 * @returns wie bestandJahr, aber abgaenge und summe nur des Sommerteils
 */
export function bestandSommer({ bestand, winter, info, kontext = {}, zustand = {}, aktionen = {}, zufall, optionen = {} }) {
  if (typeof zufall !== 'function') throw new Error('bestandSommer braucht eine Zufallsfunktion');
  if (!winter || !Array.isArray(winter.abgaenge)) throw new Error('bestandSommer braucht den Winterteil (bestandWinter)');
  const { g, ktx, gemein } = gemeinsames(bestand, info, kontext, zufall, optionen);
  const { baeume, rest } = gemein;
  // Restliste wie nach dem Winterteil: dieselben Subtraktionen in derselben Reihenfolge wie in abgang()
  for (const a of winter.abgaenge) rest.set(a.id, (rest.get(a.id) ?? 0) - a.n);
  const sturmAbgaenge = winter.abgaenge.filter((a) => a.ursache === 'sturm');
  const schneeAbgaenge = winter.abgaenge.filter((a) => a.ursache !== 'sturm');
  const sRef = annahme('kaefer-sanierung-referenz');
  const auf = aktionen.sturmholzAufarbeitung == null ? sRef : aktionen.sturmholzAufarbeitung;
  const schneeFichte = schneeAbgaenge.filter((a) => a.art === 'fichte').reduce((s, a) => s + a.volumen, 0);
  const liegendFichte = (winter.sturmholzFichte + schneeFichte) * (1 - auf);
  // Stand 4: Befallsnester (nur mit optionen.nester und Baumkoordinaten); Quellen sind auch die frisch geworfenen Fichten
  const nester = !!optionen.nester;
  const lage = new Map(baeume.map((b) => [b.id, b]));
  const bruchFichte = nester && auf < 1
    ? [...sturmAbgaenge, ...schneeAbgaenge].filter((a) => a.art === 'fichte').map((a) => lage.get(a.id))
      .filter((b) => b && Number.isFinite(b.x) && Number.isFinite(b.y)).map((b) => ({ x: b.x, y: b.y, n: 1 - auf }))
    : [];
  const kaefer = kaeferBestand({
    ...gemein, region: info.kaefer, witterung: info.witterung, kontext: ktx, zustand: zustand.kaefer ?? {},
    liegendFichte, sanierung: aktionen.sanierung ?? null, nester, bruchFichte,
  });
  const duerre = duerreBestand({ ...gemein, D: info.duerre.D, htiAusloeser: info.duerre.htiAusloeser ?? null, kontext: ktx });
  const brand = brandBestand({ ...gemein, hti: info.htiGefahr ?? htiGefahr(info.witterung.hti), jeTausendHa: brandzahlAusWitterung(info.witterung, ktx.hoehenstufe) });
  const esche = escheBestand({ ...gemein, kontext: ktx });
  const nonne = nonneBestand({ ...gemein, lage: info.nonne ?? null, kontext: ktx });

  const abgaenge = [...kaefer.abgaenge, ...duerre.abgaenge, ...brand.abgaenge, ...esche.abgaenge, ...nonne.abgaenge];
  const zf = {};
  for (const a of ARTEN()) zf[a] = zuwachsfaktor(a, info.witterung.hti);
  return {
    jahr: info.jahr,
    abgaenge,
    summe: summeJeUrsache(abgaenge),
    zuwachsfaktor: zf,
    ereignisse: {
      grosssturm: info.grosssturm ? { name: info.grosssturm.name, getroffen: winter.getroffen.sturm } : null,
      grossschnee: info.grossschnee ? { name: info.grossschnee.name, typ: info.grossschnee.typ ?? null, getroffen: winter.getroffen.schnee } : null,
      mittelsturm: info.mittelsturm ? { name: info.mittelsturm.name } : null,
      nonne: info.nonne?.phase ? { phase: info.nonne.phase, frass: nonne.frass, kahlfrass: nonne.kahlfrass } : null,
      spaetfrost: info.spaetfrost ?? null,
      brand: brand.brand,
      kaefer: {
        druck: kaefer.druck, befallsanteil: kaefer.befallsanteil, generationen: kaefer.generationen, disposition: kaefer.disposition,
        // Stand 4: für Nachbarschaft (nester.js → nachbarBefall) und Darstellung
        befallen: kaefer.befallen, vorratBefallsfaehig: kaefer.vorratBefallsfaehig, nester: kaefer.nester,
      },
      liegendFichte,
    },
    zustand: { kaefer: kaefer.zustand },
  };
}

/** Bequemlichkeit für einen einzelnen Bestand: Region und Bestand in einem Aufruf. */
export function ereignisseJahr({ region, witterung, grad = 'realistisch', zufall, ...rest }) {
  const r = regionJahr(region, witterung, grad, zufall);
  const b = bestandJahr({ ...rest, info: r.info, zufall });
  return { ...b, region: r.region, info: r.info };
}
