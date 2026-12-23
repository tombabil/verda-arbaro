// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Vergleicht den Tageswetter-Generator mit den Stationsreihen 1991–2020 (Rohdaten wie bei baue_tageswetter.mjs):
//   node simulation/ereignisse/werkzeug/pruefe_tageswetter.mjs <Ordner> [Jahre]

import { liesStation } from './dwd_lesen.mjs';
import { STATIONEN } from './baue_tageswetter.mjs';
import { tageswetter } from '../tageswetter.js';
import { schneedecke } from '../schnee.js';
import { erzeugeZufall } from '../../kern/zufall.js';
import '../zusatz/tageswetter-dwd/index.js';

const mittel = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const sd = (a) => { const m = mittel(a); return Math.sqrt(a.reduce((s, x) => s + (x - m) ** 2, 0) / (a.length - 1)); };
const quantil = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.round(p * (s.length - 1))]; };

/** Kennwerte einer Folge von Jahren; jedes Jahr ein Array von Tagen. */
export function kennwerte(jahre) {
  const je = (f) => mittel(jahre.map((t) => { const g = t.filter((d) => f(d) != null); return g.length ? g.filter(f).length * t.length / g.length : NaN; }).filter(Number.isFinite));
  const alle = jahre.flat();
  const w = (g, f = () => true) => alle.filter((d) => d[g] != null && f(d)).map((d) => d[g]);
  const folge = (t, f) => { let m = 0; let l = 0; for (const d of t) { l = f(d) ? l + 1 : 0; m = Math.max(m, l); } return m; };
  const monat = (g, summe) => Array.from({ length: 12 }, (_, m) => jahre.map((t) => { const x = t.filter((d) => d.monat === m + 1 && d[g] != null).map((d) => d[g]); return x.length > 25 ? (summe ? x.reduce((a, b) => a + b, 0) : mittel(x)) : null; }).filter((x) => x != null));
  const nN = (d) => (d.niederschlag == null ? null : d.niederschlag >= 1);
  const t = (g, f) => (d) => (d[g] == null ? null : f(d[g]));
  const korr = (a, b) => { const p = alle.filter((d) => d.monat >= 6 && d.monat <= 8 && d[a] != null && d[b] != null); const x = p.map((d) => d[a]); const y = p.map((d) => d[b]); const [mx, my] = [mittel(x), mittel(y)]; return mittel(p.map((d) => (d[a] - mx) * (d[b] - my))) / sd(x) / sd(y); };
  return {
    'Jahresmittel °C': mittel(w('tmittel')),
    'Streuung Monatsmittel K': mittel(monat('tmittel').map(sd)),
    'Höchstwert °C (1 % der Tage darüber)': quantil(w('tmax'), 0.99),
    'Tiefstwert °C (1 % der Tage darunter)': quantil(w('tmin'), 0.01),
    Frosttage: je(t('tmin', (x) => x < 0)), Eistage: je(t('tmax', (x) => x < 0)),
    Sommertage: je(t('tmax', (x) => x >= 25)), 'heiße Tage': je(t('tmax', (x) => x >= 30)),
    'Jahresniederschlag mm': mittel(monat('niederschlag', true).map(mittel)) * 12,
    'nasse Tage (≥ 1 mm)': je(nN),
    'Streuung Monatssummen mm': mittel(monat('niederschlag', true).map(sd)),
    'nasser Tag, 99 %-Wert mm': quantil(w('niederschlag', (d) => d.niederschlag >= 1), 0.99),
    'längste Trockenperiode April–September, Tage': mittel(jahre.map((j) => folge(j.filter((d) => d.monat >= 4 && d.monat <= 9), (d) => d.niederschlag != null && d.niederschlag < 1))),
    'längste Folge heißer Tage': mittel(jahre.map((j) => folge(j, (d) => d.tmax >= 30))),
    'Sonnenschein h/Tag': mittel(w('sonne')), 'relative Feuchte %': mittel(w('feuchte')),
    'Windmittel m/s': mittel(w('wind')), 'Tage Böen ≥ 17,2 m/s': je(t('boe', (x) => x >= 17.2)), 'Tage Böen ≥ 24,5 m/s': je(t('boe', (x) => x >= 24.5)),
    'Schneedeckentage (≥ 1 cm)': je(t('schnee', (x) => Math.round(x) >= 1)), 'Schneehöhe Dez–Feb cm': mittel(w('schnee', (d) => d.monat === 12 || d.monat <= 2)),
    'Zusammenhang Höchstwert–Sonne (Sommer)': korr('tmax', 'sonne'), 'Zusammenhang Höchstwert–Niederschlag (Sommer)': korr('tmax', 'niederschlag'),
  };
}

export function beobachtet(ordner, kennung) {
  const t = liesStation(ordner, kennung).filter((d) => d.jahr >= 1991 && d.jahr <= 2020);
  return Array.from({ length: 30 }, (_, i) => t.filter((d) => d.jahr === 1991 + i)).filter((j) => j.length > 360);
}

if (process.argv[1]?.endsWith('pruefe_tageswetter.mjs')) {
  const ordner = process.argv[2];
  const n = +(process.argv[3] ?? 300);
  const spalten = {};
  for (const [k, S] of Object.entries(STATIONEN)) {
    const jahre = [];
    let zustand;
    for (let j = 0; j < n; j++) { const t = tageswetter(2001 + j, k, erzeugeZufall(1000 + j), { zustand }); zustand = t.zustand; jahre.push(t); }
    spalten[k] = [kennwerte(beobachtet(ordner, S.kennung)), kennwerte(jahre)];
  }
  const z = (x) => (Number.isFinite(x) ? x.toFixed(Math.abs(x) < 10 ? 1 : 0).replace('-', '−').replace('.', ',') : '–');
  console.log(`| Größe | ${Object.values(STATIONEN).map((s) => `${s.station} beob./Gen.`).join(' | ')} |\n|---|${'---|'.repeat(4)}`);
  for (const g of Object.keys(spalten.becken[0])) console.log(`| ${g} | ${Object.values(spalten).map(([a, b]) => `${z(a[g])} / ${z(b[g])}`).join(' | ')} |`);
}
