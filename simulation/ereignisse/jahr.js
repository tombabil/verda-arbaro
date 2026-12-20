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
import { grossschnee, schneeBestand } from './weitere.js';
import { escheBestand } from './weitere.js';
import { regionKaeferStart, regionKaeferJahr, grundlastSturmholzRegion, kaeferBestand } from './kaefer.js';
import { duerreStress, duerreBestand, zuwachsfaktor } from './duerre.js';
import { brandBestand } from './brand.js';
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

/** Neuer Regionalzustand vor dem ersten Jahr (endemische Lage, kein Dürre-Gedächtnis). */
export function regionStart(jahr, p = {}) {
  return { jahr: jahr - 1, kaefer: regionKaeferStart(p.kaefer), duerre: { D: 0, htiVorjahr: 0 } };
}

/**
 * Ein Jahr der Region.
 * @param {object} region Zustand aus regionStart oder dem Vorjahr (wird nicht verändert)
 * @param {object} witterung Witterungsjahr (siehe klima.js)
 * @param {object|string} grad Schwierigkeitsgrad
 * @param {() => number} zufall
 * @param {object} [o] { grosssturm, grossschnee }: vorgegebene Ereignisse (null = keines, undefined = würfeln);
 *   { kaefer, duerre }: Parameter statt der Kalibrierung (nur für die Kalibrierung selbst)
 */
export function regionJahr(region, witterung, grad, zufall, o = {}) {
  const g = schwierigkeit(grad);
  const w = normalisiereWitterung(witterung);
  const jahr = w.jahr ?? region.jahr + 1;
  const gs = o.grosssturm !== undefined ? o.grosssturm : grosssturm(g, zufall);
  const gsch = o.grossschnee !== undefined ? o.grossschnee : grossschnee(g, zufall);
  const gen = generationen(w);
  const k = regionKaeferJahr(region.kaefer, {
    hti: w.hti, g: gen, witterung: w, sturmholzFichte: gs ? gs.sturmholzFichteMioM3 : 0, grundlast: grundlastSturmholzRegion(g.raten),
  }, o.kaefer);
  const D = duerreStress(region.duerre.D, region.duerre.htiVorjahr, o.duerre);
  const neu = { jahr, kaefer: k.zustand, duerre: { D, htiVorjahr: htiGefahr(w.hti) } };
  return {
    region: neu,
    info: {
      jahr, witterung: w, grad: g.id, grosssturm: gs, grossschnee: gsch, generationen: gen, htiGefahr: htiGefahr(w.hti),
      kaefer: {
        dichteVorjahr: region.kaefer.dichte ?? region.kaefer.a, L: k.L, S: k.S, a: k.a, dichte: k.dichte, befallMioM3: k.V, H: k.zustand.H,
        stufen: k.stufen, dichteLand: k.dichteLand,
      },
      duerre: { D },
    },
  };
}

/**
 * Regionalzustand nach der beobachteten Geschichte (DWD-Sommer, dokumentierte Stürme), etwa als Start
 * eines Spiels nach 2026. Deterministisch, ohne Zufall.
 */
export function regionAusGeschichte(bisJahr, { abJahr = 1995, p = {} } = {}) {
  if (bisJahr > REIHE_JAHRE[1]) throw new Error(`DWD-Reihe endet ${REIHE_JAHRE[1]}`);
  const st = dokumentierteStuerme();
  let region = regionStart(abJahr, p);
  const verlauf = [];
  for (let j = abJahr; j <= bisJahr; j++) {
    const s = st[j] ? sturmAusMenge(st[j].name, st[j].mioFm) : null;
    const r = regionJahr(region, witterungHistorisch(j), 'realistisch', () => 0.5, { grosssturm: s, grossschnee: null, kaefer: p.kaefer, duerre: p.duerre });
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
 *   entnommenerGrundflaechenanteil, exposition, kuppe, swb, nachbarBefall, temperaturOffset, kaeferDisposition }
 * @param {object} [o.zustand] Zustand des Bestands aus dem Vorjahr (Rückgabe zustand)
 * @param {object} [o.aktionen] { sanierung, sturmholzAufarbeitung }: Anteile 0..1, null = Landesmittel
 * @param {() => number} o.zufall
 * @param {object} [o.optionen] { volumen(art, bhd, hoehe) } Volumenfunktion des Kerns; { nester: true } Käferabgänge der
 *   Einzelbäume mit Koordinaten x, y [m] in Nestern (nester.js)
 */
export function bestandJahr({ bestand, info, kontext = {}, zustand = {}, aktionen = {}, zufall, optionen = {} }) {
  if (typeof zufall !== 'function') throw new Error('bestandJahr braucht eine Zufallsfunktion');
  const g = schwierigkeit(info.grad);
  const vol = volumenFunktion(optionen);
  const F = bestand.flaeche;
  const ktx = { hoehenstufe: bestand.standort?.hoehenstufe ?? 'planar_kollin', ...kontext };
  const baeume = sortiert(bestand.baeume);
  const rest = restListe(baeume);
  const gemein = { baeume, rest, flaeche: F, zufall, vol };

  const sturm = sturmBestand({ ...gemein, kontext: ktx, grossereignis: info.grosssturm, grad: g });
  const schnee = schneeBestand({ ...gemein, kontext: ktx, grossereignis: info.grossschnee, grad: g });
  const sRef = annahme('kaefer-sanierung-referenz');
  const auf = aktionen.sturmholzAufarbeitung == null ? sRef : aktionen.sturmholzAufarbeitung;
  const schneeFichte = schnee.abgaenge.filter((a) => a.art === 'fichte').reduce((s, a) => s + a.volumen, 0);
  const liegendFichte = (sturm.sturmholzFichte + schneeFichte) * (1 - auf);
  // Stand 4: Befallsnester (nur mit optionen.nester und Baumkoordinaten); Quellen sind auch die frisch geworfenen Fichten
  const nester = !!optionen.nester;
  const lage = new Map(baeume.map((b) => [b.id, b]));
  const bruchFichte = nester && auf < 1
    ? [...sturm.abgaenge, ...schnee.abgaenge].filter((a) => a.art === 'fichte').map((a) => lage.get(a.id))
      .filter((b) => b && Number.isFinite(b.x) && Number.isFinite(b.y)).map((b) => ({ x: b.x, y: b.y, n: 1 - auf }))
    : [];
  const kaefer = kaeferBestand({
    ...gemein, region: info.kaefer, witterung: info.witterung, kontext: ktx, zustand: zustand.kaefer ?? {},
    liegendFichte, sanierung: aktionen.sanierung ?? null, nester, bruchFichte,
  });
  const duerre = duerreBestand({ ...gemein, D: info.duerre.D, kontext: ktx });
  const brand = brandBestand({ ...gemein, hti: info.htiGefahr ?? htiGefahr(info.witterung.hti) });
  const esche = escheBestand({ ...gemein, kontext: ktx });

  const abgaenge = [...sturm.abgaenge, ...schnee.abgaenge, ...kaefer.abgaenge, ...duerre.abgaenge, ...brand.abgaenge, ...esche.abgaenge];
  const summe = {};
  for (const a of abgaenge) {
    const s = summe[a.ursache] || (summe[a.ursache] = { n: 0, volumen: 0 });
    s.n += a.n;
    s.volumen += a.volumen;
  }
  const zf = {};
  for (const a of ARTEN()) zf[a] = zuwachsfaktor(a, info.witterung.hti);
  return {
    jahr: info.jahr,
    abgaenge,
    summe,
    zuwachsfaktor: zf,
    ereignisse: {
      grosssturm: info.grosssturm ? { name: info.grosssturm.name, getroffen: sturm.getroffen } : null,
      grossschnee: info.grossschnee ? { name: info.grossschnee.name, getroffen: schnee.getroffen } : null,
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
