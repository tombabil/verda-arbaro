// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Hilfen für die Prüfungen: Zufallsgenerator, synthetische Bestände, Langzeitläufe.

import { regionStart, regionJahr, bestandJahr, erzeugeWitterung, schwierigkeit, regionAusGeschichte } from '../index.js';
import { volumenFunktion } from '../hilfen.js';

/** mulberry32, wie im Kern (deterministisch, Werte in [0, 1)). */
export function zufallAus(startwert) {
  let a = startwert >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Bestand mit Kohorten (Datensätze mit vielen Stämmen je ha) einer oder mehrerer Arten.
 * @param {Array<[string, number, number, number]>} kohorten [art, bhd, hoehe, n je ha]
 */
export function bestandAus(kohorten, { flaeche = 1, hoehenstufe = 'submontan' } = {}) {
  return {
    flaeche,
    standort: { hoehenstufe },
    baeume: kohorten.map(([art, bhd, hoehe, n], i) => ({ id: i + 1, art, bhd, hoehe, alter: 80, n, x: 0, y: 0, z: false })),
  };
}

/** Einzelbaum-Bestand (je Datensatz ein Baum auf 1 ha). */
export function einzelbaumBestand(art, anzahl, bhd, hoehe) {
  return {
    flaeche: 1,
    standort: { hoehenstufe: 'submontan' },
    baeume: Array.from({ length: anzahl }, (_, i) => ({ id: anzahl - i, art, bhd, hoehe, alter: 80, n: 1, x: 0, y: 0, z: false })),
  };
}

export const VOL = volumenFunktion({});

/** Vorrat eines Bestands (m³/ha; n ist je ha) mit der Ersatz-Volumenfunktion. */
export function vorrat(b) {
  return b.baeume.reduce((s, t) => s + VOL(t.art, t.bhd, t.hoehe) * t.n, 0);
}

/**
 * Langzeitlauf mit gleichbleibendem Bestand (die Abgänge werden nicht angewandt): mittlerer jährlicher
 * Abgangsanteil (Volumen) je Ursache. Region beginnt nach der beobachteten Geschichte 1995–2017 (ruhige Lage)
 * oder endemisch.
 */
export function langzeitRaten(bestand, { jahre = 400, grad = 'realistisch', startwert = 1, kontext = {}, aktionen = {}, abGeschichte = false } = {}) {
  const z = zufallAus(startwert);
  const g = schwierigkeit(grad);
  let region = abGeschichte ? regionAusGeschichte(2017).region : regionStart(2027);
  let zustand = {};
  const V = vorrat(bestand);
  const summe = {};
  let gesamt = 0;
  for (let t = 0; t < jahre; t++) {
    const jahr = 2027 + t;
    const w = erzeugeWitterung(jahr, g, z);
    const r = regionJahr(region, w, g, z);
    region = r.region;
    const e = bestandJahr({ bestand, info: r.info, kontext, zustand, aktionen, zufall: z });
    zustand = e.zustand;
    for (const [u, s] of Object.entries(e.summe)) { summe[u] = (summe[u] || 0) + s.volumen; gesamt += s.volumen; }
  }
  const raten = {};
  for (const [u, s] of Object.entries(summe)) raten[u] = s / jahre / V;
  return { raten, gesamt: gesamt / jahre / V };
}

/**
 * Bekannte Abweichung (Muster wie simulation/kern/test/hilfen.js): Der Wert x liegt außerhalb des Sollbereichs, aber
 * im dokumentierten Bereich (Prüfbericht). Die Prüfung schlägt an, wenn x in den Sollbereich kommt (dann ist die
 * Abweichung aufzuheben) oder den dokumentierten Bereich verlässt (dann ist der Prüfbericht zu aktualisieren).
 */
export function bekannteAbweichung(x, soll, dokumentiert, text) {
  if (x >= soll[0] && x <= soll[1]) {
    throw new Error(`${text}: ${x.toFixed(3)} liegt jetzt im Sollbereich [${soll[0]}, ${soll[1]}] – bekannte Abweichung im Prüfbericht aufheben`);
  }
  if (!(x >= dokumentiert[0] && x <= dokumentiert[1])) {
    throw new Error(`${text}: ${x.toFixed(3)} außerhalb der dokumentierten Abweichung [${dokumentiert[0]}, ${dokumentiert[1]}] (Soll [${soll[0]}, ${soll[1]}])`);
  }
}

/**
 * Fichte im Landesmittel (Stand 3): viele Bestände je Höhenstufe, jeder mit eigener Käferdisposition, Abgänge
 * angewandt, Stufen nach kaefer-fichtenanteil-hoehenstufe gewichtet. Kohorten 15/30/45 cm mit je 100 Stämmen/ha.
 * Liefert für die Jahre von…bis:
 *  - kumuliert: Anteil der Grundfläche von Anfang (Gewicht wie die Probebäume der Winkelzählprobe der BWI), der durch
 *    Ereignisse abgeht, geteilt durch die Zahl der Jahre (wie eine Periodenrate der BWI);
 *  - jahresrate: Ereignisabgang je Jahr bezogen auf die lebenden befallsfähigen Stämme (30 und 45 cm) zu
 *    Jahresbeginn (wie die Ausfallrate der Waldzustandserhebung);
 *  - ueberleben: Anteil der befallsfähigen Stämme, der am Ende noch steht (Käfer, Sturm, Schnee).
 */
export function fichteLandesmittel({ von, bis, bestaende = 300, verlauf, phi, nurUrsachen = null }) {
  const KOH = [[15, 15], [30, 25], [45, 30]];
  let kum = 0;
  let rate = 0;
  let ueb = 0;
  for (const [st, w] of Object.entries(phi)) {
    let sk = 0;
    let sl = 0;
    let sa = 0;
    let su = 0;
    for (let k = 1; k <= bestaende; k++) {
      const b = bestandAus(KOH.map(([d, h]) => ['fichte', d, h, 100]), { hoehenstufe: st });
      const z = zufallAus(1000 + k);
      const ba = b.baeume.map((t) => t.bhd ** 2);
      const BA = ba.reduce((a, c) => a + c, 0);
      let zustand = {};
      let verlust = 0;
      for (const info of verlauf) {
        if (info.jahr < von || info.jahr > bis) continue;
        const lebend = b.baeume[1].n + b.baeume[2].n;
        const e = bestandJahr({ bestand: b, info, zustand, zufall: z });
        zustand = e.zustand;
        let weg = 0;
        for (const a of e.abgaenge) {
          if (nurUrsachen && !nurUrsachen.includes(a.ursache)) continue;
          const i = b.baeume.findIndex((t) => t.id === a.id);
          verlust += (a.n / 100) * ba[i] / BA;
          if (i > 0) weg += a.n;
          b.baeume[i].n -= a.n;
        }
        sl += weg;
        sa += lebend;
      }
      sk += verlust / (bis - von + 1);
      su += (b.baeume[1].n + b.baeume[2].n) / 200;
    }
    kum += w * sk / bestaende;
    rate += w * (sa > 0 ? sl / sa : 0);
    ueb += w * su / bestaende;
  }
  const s = Object.values(phi).reduce((a, c) => a + c, 0);
  return { kumuliert: kum / s, jahresrate: rate / s, ueberleben: ueb / s };
}
