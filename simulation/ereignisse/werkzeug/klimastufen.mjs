// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Klimastufen-Tabellen (Prüfbericht Stand 3, Abschnitt 7.6): reiner Fichtenbestand (350 Stämme/ha, 35 cm, 28 m,
// ohne Kern-Wachstum, Abgänge angewandt) über 50 Jahre je Höhenstufe und Schwierigkeitsgrad. Die Region startet
// nach der beobachteten Geschichte bis 2026 (oder endemisch mit --endemisch). Je Regionallauf (Witterung und
// Großereignisse) werden viele Bestände mit eigener Käferdisposition gerechnet:
//  - Erwartungswert: mittlerer Anteil verbleibender Stämme über alle Bestände;
//  - Verteilung: Anteil der Bestände verschont (≥ 90 % der Stämme stehen), teilweise, ganz gefallen (< 10 %);
//    zusätzlich nur für den Käfer (Käferverlust < 10 %, 10–90 %, ≥ 90 % der Ausgangsstämme).
//   node simulation/ereignisse/werkzeug/klimastufen.mjs [--laeufe 20] [--bestaende 50] [--endemisch]
// Deterministisch (feste Startwerte).

import { regionAusGeschichte, regionStart, regionJahr, bestandJahr, erzeugeWitterung, schwierigkeit } from '../index.js';

/** mulberry32 wie im Kern. */
function zufallAus(startwert) {
  let a = startwert >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const STUFEN = ['planar_kollin', 'submontan', 'montan'];
const STICH = [10, 20, 30, 40, 50];

/**
 * @returns {{ [stufe]: { mittel: {t: Anteil}, verteilung: {t: {verschont, teilweise, ganz}}, ursachen: {ursache: Anteil} } }}
 */
export function klimastufen({ grad = 'realistisch', laeufe = 20, bestaende = 50, jahre = 50, endemisch = false, start = 2027 } = {}) {
  const g = schwierigkeit(grad);
  const ergebnis = {};
  const basis = endemisch ? regionStart(start) : regionAusGeschichte(start - 1).region;
  for (const st of STUFEN) {
    const rest = Object.fromEntries(STICH.map((t) => [t, []]));
    const kaefer = Object.fromEntries(STICH.map((t) => [t, []]));
    const ursachen = {};
    let n0Summe = 0;
    for (let l = 1; l <= laeufe; l++) {
      const zr = zufallAus(9000 + l);
      let region = basis;
      const bs = [];
      for (let k = 0; k < bestaende; k++) {
        bs.push({
          bestand: { flaeche: 1, standort: { hoehenstufe: st }, baeume: [{ id: 1, art: 'fichte', bhd: 35, hoehe: 28, alter: 80, n: 350 }] },
          zustand: {}, zufall: zufallAus(100000 * l + k + 1), kaefer: 0,
        });
      }
      for (let t = 1; t <= jahre; t++) {
        const w = erzeugeWitterung(start + t - 1, g, zr);
        const r = regionJahr(region, w, g, zr);
        region = r.region;
        for (const b of bs) {
          if (b.bestand.baeume[0].n <= 1e-9) continue;
          const e = bestandJahr({ bestand: b.bestand, info: r.info, zustand: b.zustand, zufall: b.zufall });
          b.zustand = e.zustand;
          for (const a of e.abgaenge) {
            b.bestand.baeume[0].n -= a.n;
            if (a.ursache === 'borkenkaefer') b.kaefer += a.n / 350;
            ursachen[a.ursache] = (ursachen[a.ursache] ?? 0) + a.n;
          }
        }
        if (rest[t]) for (const b of bs) { rest[t].push(Math.max(0, b.bestand.baeume[0].n) / 350); kaefer[t].push(b.kaefer); }
      }
      n0Summe += 350 * bestaende;
    }
    const mittel = {};
    const verteilung = {};
    for (const t of STICH) {
      const r = rest[t];
      mittel[t] = r.reduce((x, y) => x + y, 0) / r.length;
      const sorted = [...r].sort((x, y) => x - y);
      verteilung[t] = {
        verschont: r.filter((x) => x >= 0.9).length / r.length,
        teilweise: r.filter((x) => x >= 0.1 && x < 0.9).length / r.length,
        ganz: r.filter((x) => x < 0.1).length / r.length,
        median: sorted[Math.floor(sorted.length / 2)],
        // nur Käfer: verschont = Käferverlust unter 10 % der Ausgangsstämme, ganz = mindestens 90 %
        kaeferVerschont: kaefer[t].filter((x) => x < 0.1).length / r.length,
        kaeferTeilweise: kaefer[t].filter((x) => x >= 0.1 && x < 0.9).length / r.length,
        kaeferGanz: kaefer[t].filter((x) => x >= 0.9).length / r.length,
      };
    }
    ergebnis[st] = { mittel, verteilung, ursachen: Object.fromEntries(Object.entries(ursachen).map(([u, v]) => [u, v / n0Summe])) };
  }
  return ergebnis;
}

const NAMEN = { planar_kollin: 'planar-kollin', submontan: 'submontan', montan: 'montan' };
const p = (x) => Math.round(100 * x);

export function markdown(e) {
  const z = [];
  z.push('| Stufe | 10 | 20 | 30 | 40 | 50 | Median 50 | Ursachen nach 50 J. |');
  z.push('|---|---|---|---|---|---|---|---|');
  for (const st of STUFEN) {
    const m = e[st].mittel;
    const u = Object.entries(e[st].ursachen).filter(([, v]) => v >= 0.005).sort((a, b) => b[1] - a[1])
      .map(([k, v]) => `${k === 'borkenkaefer' ? 'Käfer' : k[0].toUpperCase() + k.slice(1)} ${p(v)}`).join(', ');
    z.push(`| ${NAMEN[st]} | ${STICH.map((t) => p(m[t])).join(' | ')} | ${p(e[st].verteilung[50].median)} | ${u} |`);
  }
  z.push('');
  z.push('| Stufe | verschont / teilweise / ganz gefallen nach 10 J. | nach 30 J. | nach 50 J. |');
  z.push('|---|---|---|---|');
  for (const st of STUFEN) {
    const v = e[st].verteilung;
    z.push(`| ${NAMEN[st]} | ${[10, 30, 50].map((t) => `${p(v[t].verschont)} / ${p(v[t].teilweise)} / ${p(v[t].ganz)}`).join(' | ')} |`);
  }
  z.push('');
  z.push('| Stufe | nur Käfer: verschont (< 10 %) / teilweise / ganz (≥ 90 %) nach 10 J. | nach 30 J. | nach 50 J. |');
  z.push('|---|---|---|---|');
  for (const st of STUFEN) {
    const v = e[st].verteilung;
    z.push(`| ${NAMEN[st]} | ${[10, 30, 50].map((t) => `${p(v[t].kaeferVerschont)} / ${p(v[t].kaeferTeilweise)} / ${p(v[t].kaeferGanz)}`).join(' | ')} |`);
  }
  return z.join('\n');
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  const arg = process.argv.slice(2);
  const zahl = (n, d) => { const i = arg.indexOf(n); return i >= 0 ? Number(arg[i + 1]) : d; };
  const o = { laeufe: zahl('--laeufe', 20), bestaende: zahl('--bestaende', 50), endemisch: arg.includes('--endemisch') };
  for (const grad of ['lehrjahre', 'realistisch', 'klimakrise']) {
    console.log(`\n**${grad}**${o.endemisch ? ' (endemischer Start)' : ''} – verbleibende Stämme in % (Mittel über ${o.laeufe} × ${o.bestaende} Bestände)\n`);
    console.log(markdown(klimastufen({ grad, ...o })));
  }
}
