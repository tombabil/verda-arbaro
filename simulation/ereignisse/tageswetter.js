// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Tageswetter: eigener Wettergenerator für ein Spieljahr je Region.
//
// Aufbau: Acht Größen (Tagesmittel als Abweichung vom Jahresgang, Abstand zum Höchst- und Tiefstwert, Niederschlag,
// Sonnenscheinanteil, Feuchte, Wind, Böe) hängen an acht normalverteilten Hilfsgrößen. Jede Hilfsgröße ist die Summe
// eines schnellen Anteils (gekoppelte Erhaltungsneigung von Tag zu Tag, Jahreszeiten getrennt) und eines langsamen
// (rund einen Monat Gedächtnis). Der langsame Anteil erzeugt trockene und nasse Monate, die einer einfachen
// Markow-Kette fehlen (tageswetter-thueringen.md). Monatliche Quantile übersetzen die Hilfsgrößen in Messgrößen.
//
// Die Parameter (Quantile, Zusammenhänge) sind verdichtete eigene Auswertungen von DWD-Tageswerten 1991–2020. Sie
// liegen im Zusatzmodul zusatz/tageswetter-dwd/ und melden sich beim Laden hier an. Ohne Zusatzmodul liefert
// tageswetterVerfuegbar() false, und die Kopplung (kaeferTageswetter.js) lässt das Witterungsjahr unverändert.
//
// Verhältnis zu den Jahresgrößen: Das Tageswetter zieht kein eigenes Dürre- oder Sturmjahr. Gibt der Aufrufer das
// Witterungsjahr mit (o.witterung), trifft es dessen Sommertemperatur und -niederschlag (als Abstand zum Mittel
// 1991–2020); den Klimapfad übernimmt es als Verschiebung. Stürme und Großschnee kommen nur aus o.ereignisse.

import { annahme, wert, spanne } from './kennzahlen.js';
import { BEZUG } from './klima.js';
import { himmelsstrahlung, globalstrahlung } from './wasserbilanz.js';
import { schneedecke } from './schnee.js';
import { nassschneeBereich } from './ausloeser.js';

let DATEN = null;

/** Meldet einen Parametersatz an (vom Zusatzmodul beim Laden aufgerufen); null meldet ab. */
export function meldeTageswetterAn(daten) {
  DATEN = daten;
}

export function tageswetterVerfuegbar() {
  return DATEN != null;
}

/** Wetterregionen des angemeldeten Parametersatzes: { kennung: { name, station, hoehe_m, hoehenstufe } }. */
export function wetterregionen() {
  if (!DATEN) return {};
  const h = annahme('tageswetter-regionen');
  return Object.fromEntries(Object.entries(DATEN.regionen).map(([k, r]) => [k, { name: r.name, station: r.station, hoehe_m: r.hoehe_m, hoehenstufe: h[k] ?? null }]));
}

export const GROESSEN = ['tmittel', 'auf', 'ab', 'nass', 'sonne', 'feuchte', 'wind', 'boe'];
const N = GROESSEN.length;
const NASS = 3;
const MONATSTAGE = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const JAHRESZEIT = [0, 0, 1, 1, 1, 2, 2, 2, 3, 3, 3, 0]; // Winter, Frühjahr, Sommer, Herbst

export function istSchaltjahr(j) {
  return (j % 4 === 0 && j % 100 !== 0) || j % 400 === 0;
}

/** Monat (1–12) und Tag im Monat zu einem Tag im Jahr. */
export function kalendertag(tag, jahr) {
  let t = tag;
  for (let m = 0; m < 12; m++) {
    const n = MONATSTAGE[m] + (m === 1 && istSchaltjahr(jahr) ? 1 : 0);
    if (t <= n) return { monat: m + 1, monatstag: t };
    t -= n;
  }
  throw new Error(`Tag ${tag} liegt nicht im Jahr ${jahr}`);
}

/** Zwei normalverteilte Zahlen aus zwei Zufallszahlen (Box-Muller): fester Verbrauch des Zufallsstroms. */
function normalpaar(zufall) {
  const r = Math.sqrt(-2 * Math.log(1 - zufall()));
  const w = 2 * Math.PI * zufall();
  return [r * Math.cos(w), r * Math.sin(w)];
}

/** Stückweise lineare Übersetzung einer Hilfsgröße z in eine Messgröße; außen mit der letzten Steigung weiter. */
export function ausQuantilen(z, knoten, w) {
  const n = knoten.length;
  let i = 1;
  while (i < n - 1 && z > knoten[i]) i++;
  const f = (z - knoten[i - 1]) / (knoten[i] - knoten[i - 1]);
  return w[i - 1] + f * (w[i] - w[i - 1]);
}

/** Niederschlag (mm) aus der Hilfsgröße: trocken unter der Schwelle, darüber Mengen (logarithmisch zwischen den Knoten). */
function mengeAus(z, q) {
  if (z <= q.schwelle) return 0;
  const n = q.menge.length;
  const x = Math.min(n - 1, (z - q.schwelle) / (q.oben - q.schwelle) * (n - 1));
  const i = Math.min(n - 2, Math.floor(x));
  return Math.exp(q.menge[i] + (x - i) * (q.menge[i + 1] - q.menge[i]));
}

/** Jahresgang des Tagesmittels (°C). */
export function jahresgang(k, tag) {
  let s = k[0];
  for (let h = 1; 2 * h <= k.length - 1; h++) {
    const w = 2 * Math.PI * h * (tag - 0.5) / 365.25;
    s += k[2 * h - 1] * Math.cos(w) + k[2 * h] * Math.sin(w);
  }
  return s;
}

/** Nachbarmonate und Gewicht für die Mitte-zu-Mitte-Interpolation der Monatsquantile. */
function monatsgewicht(tag, jahr) {
  const { monat, monatstag } = kalendertag(tag, jahr);
  const x = (monatstag - 0.5) / MONATSTAGE[monat - 1] - 0.5;
  const a = monat - 1;
  return x >= 0 ? [a, (a + 1) % 12, x] : [a, (a + 11) % 12, -x];
}

/** Übersetzt die Hilfsgrößen eines Tages in Messwerte. */
function messwerte(R, knoten, z, tag, jahr) {
  const [a, b, g] = monatsgewicht(tag, jahr);
  const mische = (x, y) => x + g * (y - x);
  const v = {};
  for (let i = 0; i < N; i++) {
    if (i === NASS) {
      v.niederschlag = mengeAus(z[i], {
        schwelle: mische(R.nass[a].schwelle, R.nass[b].schwelle), oben: knoten.at(-1),
        menge: R.nass[a].menge.map((m, k) => mische(m, R.nass[b].menge[k])),
      });
    } else {
      const q = R.quantile[GROESSEN[i]];
      v[GROESSEN[i]] = mische(ausQuantilen(z[i], knoten, q[a]), ausQuantilen(z[i], knoten, q[b]));
    }
  }
  v.tmittel += jahresgang(R.jahresgang, tag);
  return v;
}

const matMal = (M, v) => M.map((r) => r.reduce((s, x, j) => s + x * v[j], 0));

/** Gewicht der Sommeranpassung: 1 von Juni bis August, davor und danach linear auslaufend. */
function sommergewicht(tag, schalt) {
  const a = 152 + schalt;
  const e = 243 + schalt;
  const r = annahme('tageswetter-sommerrampe');
  if (tag < a) return Math.max(0, 1 - (a - tag) / r);
  if (tag > e) return Math.max(0, 1 - (tag - e) / r);
  return 1;
}

/**
 * Tageswetter eines Jahres für eine Region.
 * @param {number} jahr Spieljahr (bestimmt Schaltjahr)
 * @param {string} region 'becken' | 'huegelland' | 'bergland' | 'kammlage'
 * @param {() => number} zufall eigener Strom; gleicher Startwert für alle Regionen ergibt gleichzeitiges Wetter
 * @param {object} [o] { witterung (Witterungsjahr aus klima.js), ereignisse: { grosssturm, mittelsturm, grossschnee }
 *   (Wahrheitswerte oder { tag }), zustand (Eigenschaft `zustand` des Vorjahrs), breite }
 * @returns {Array<{ tag, monat, monatstag, tmittel, tmax, tmin, niederschlag, sonne, strahlung, feuchte, wind, boe, schnee }>}
 *   °C, mm, h, MJ/m², %, m/s, cm; Eigenschaft `zustand` (nicht aufzählbar) für das Folgejahr
 */
export function tageswetter(jahr, region, zufall, o = {}) {
  if (!DATEN) throw new Error('Tageswetter: kein Parametersatz geladen (zusatz/tageswetter-dwd/index.js einbinden)');
  if (typeof zufall !== 'function') throw new Error('tageswetter braucht eine Zufallsfunktion');
  const R = DATEN.regionen[region];
  if (!R) throw new Error(`unbekannte Wetterregion: ${region}`);
  const knoten = DATEN.knoten;
  const schalt = istSchaltjahr(jahr) ? 1 : 0;
  const tageImJahr = 365 + schalt;
  const vorlauf = annahme('tageswetter-vorlauf');
  const rho = DATEN.rho;
  const c = Math.sqrt(1 - rho * rho);

  // Hilfsgrößen: gleich viele Zufallszahlen in jedem Jahr und jeder Region, auch wenn der Zustand mitkommt
  let x = o.zustand?.x ? [...o.zustand.x] : Array(N).fill(0);
  let g = o.zustand?.g ? [...o.zustand.g] : null;
  const Z = [];
  const vorTage = [];
  for (let i = -vorlauf; i < 366; i++) {
    const e = [];
    const u = [];
    for (let k = 0; k < N; k++) { const [p, q] = normalpaar(zufall); e.push(p); u.push(q); }
    if (i >= tageImJahr || (i < 0 && o.zustand)) continue;
    const tag = i < 0 ? 365 + i + 1 : i + 1;
    const J = i < 0 ? 2001 : jahr; // Vorlauf in einem Gemeinjahr
    const A = R.zusammenhang[JAHRESZEIT[kalendertag(tag, J).monat - 1]];
    g = g ? g.map((v, k) => rho * v + c * u[k]) : u;
    const ax = matMal(A.erhaltung, x);
    x = matMal(A.anstoss, e).map((v, k) => v + ax[k]);
    const ls = matMal(A.langsam, g);
    const z = x.map((v, k) => v + ls[k]);
    if (i < 0) vorTage.push(messwerte(R, knoten, z, tag, J)); else Z.push(z);
  }

  const w = o.witterung ?? null;
  const delta = w?.klimaDelta?.temperatur ?? 0;
  const gewicht = Z.map((_, i) => sommergewicht(i + 1, schalt));
  const juni = 151 + schalt;
  const august = 243 + schalt;
  const rechne = (d) => Z.map((z, i) => messwerte(R, knoten, d && gewicht[i] > 0 ? z.map((v, k) => v + gewicht[i] * d[k]) : z, i + 1, jahr));
  let tage;
  if (w && w.temperaturSommer != null && w.niederschlagSommer != null) {
    // Zielwerte der Region: Abstand der Temperatur und Verhältnis des Niederschlags wie im Landesmittel, ohne den
    // Anteil des Klimapfads (der kommt unten als Verschiebung dazu)
    const nPfad = 1 + (w.klimaDelta?.niederschlagSommer ?? 0) / 100;
    const zielT = R.sommer.temperatur + (w.temperaturSommer - BEZUG.temperaturSommer) - delta;
    const zielN = R.sommer.niederschlag * w.niederschlagSommer / BEZUG.niederschlagSommer / nPfad;
    // Verschiebung aller Hilfsgrößen, wie sie zu einem warmen/trockenen langsamen Anteil gehört (bedingte Erwartung)
    const S = R.zusammenhang[2].mitziehen; // Spalten: Wirkung von 1 Einheit Temperatur bzw. Nässe auf alle Größen
    const versuch = (a, b) => S.map((r) => r[0] * a + r[1] * b);
    const sommer = (a, b) => {
      const d = versuch(a, b);
      let t = 0; let n = 0;
      for (let i = juni; i < august; i++) {
        const m = messwerte(R, knoten, Z[i].map((v, k) => v + d[k]), i + 1, jahr);
        t += m.tmittel; n += m.niederschlag;
      }
      return [t / (august - juni) - zielT, Math.log(Math.max(1, n) / zielN)];
    };
    let a = 0; let b = 0;
    for (let k = 0; k < 6; k++) {
      const [ft, fn] = sommer(a, b);
      if (Math.abs(ft) < 0.05 && Math.abs(fn) < 0.03) break;
      const h = 0.05;
      const [ta, na] = sommer(a + h, b);
      const [tb, nb] = sommer(a, b + h);
      const [m11, m21, m12, m22] = [(ta - ft) / h, (na - fn) / h, (tb - ft) / h, (nb - fn) / h];
      const det = m11 * m22 - m12 * m21;
      if (!(Math.abs(det) > 1e-9)) break;
      const grenze = (v) => Math.min(3, Math.max(-3, v));
      a = grenze(a - (m22 * ft - m12 * fn) / det);
      b = grenze(b - (m11 * fn - m21 * ft) / det);
    }
    tage = rechne(versuch(a, b));
    // Rest genau einstellen: Temperatur verschieben, Niederschlag vervielfachen
    let t = 0; let n = 0;
    for (let i = juni; i < august; i++) { t += tage[i].tmittel; n += tage[i].niederschlag; }
    const dt = zielT - t / (august - juni);
    const fn = n > 0 ? zielN * nPfad / n : 1;
    tage.forEach((d, i) => { d.tmittel += gewicht[i] * dt; d.niederschlag *= 1 + gewicht[i] * (fn - 1); });
  } else tage = rechne(null);

  const anteilMin = annahme('tageswetter-klimapfad-tmin-winter');
  const fertig = (d, tag, J) => {
    const { monat, monatstag } = kalendertag(tag, J);
    const { tageslaenge } = himmelsstrahlung(tag, o.breite);
    const winter = monat >= 10 || monat <= 3;
    const sonne = Math.min(1, Math.max(0, d.sonne)) * tageslaenge;
    const wind = Math.max(0, d.wind);
    return {
      tag, monat, monatstag,
      tmittel: d.tmittel + delta, tmax: d.tmittel + Math.max(0, d.auf) + delta,
      tmin: d.tmittel - Math.max(0, d.ab) + delta * (winter ? anteilMin : 1),
      niederschlag: d.niederschlag, sonne, strahlung: globalstrahlung(sonne, tag, o.breite),
      feuchte: Math.min(100, Math.max(1, d.feuchte)), wind, boe: Math.max(wind, d.boe),
    };
  };
  const aus = tage.map((d, i) => fertig(d, i + 1, jahr));
  ereignistage(aus, o.ereignisse ?? {});
  let schneezustand = o.zustand?.schnee;
  if (!o.zustand) schneezustand = schneedecke(vorTage.map((d) => ({ tmittel: d.tmittel + delta, niederschlag: d.niederschlag }))).zustand;
  const s = schneedecke(aus, null, { zustand: schneezustand });
  aus.forEach((d, i) => { d.schnee = s[i]; });
  Object.defineProperty(aus, 'zustand', { value: { x, g, schnee: s.zustand }, enumerable: false });
  return aus;
}

/** Hält Stürme und Nassschnee unter den Auslöseschwellen oder hebt sie bei gemeldetem Ereignis darüber (siehe Kopf). */
function ereignistage(tage, e) {
  const p = annahme('tageswetter-ereignistage');
  const grenze = spanne('tw-dwd-warn-orkanartige-boeen')[0];
  for (const d of tage) d.boe = Math.min(d.boe, grenze - 0.1);
  const hebe = (ereignis, boe) => {
    if (!ereignis) return;
    let ziel = Number.isInteger(ereignis.tag) ? tage[ereignis.tag - 1] : null;
    if (!ziel) for (const d of tage) if (p.sturm_monate.includes(d.monat) && d.boe < grenze && (!ziel || d.boe > ziel.boe)) ziel = d;
    ziel.boe = boe;
    ziel.wind = Math.max(ziel.wind, boe / p.boeenfaktor);
  };
  hebe(e.grosssturm, p.grosssturm_boee);
  hebe(e.mittelsturm, p.mittelsturm_boee);

  // Nassschnee: Summe über fünf Tage im Akkumulationsbereich, wie in ausloeser.js
  const [t0, t1] = nassschneeBereich();
  const schwelle = wert('tw-schnee-niederschlag-schwer');
  const zaehlt = (d) => d.niederschlag > 0 && d.tmittel >= t0 && d.tmittel <= t1;
  const summe = (i) => { let s = 0; for (let j = i; j < Math.min(tage.length, i + p.schnee_tage); j++) if (zaehlt(tage[j])) s += tage[j].niederschlag; return s; };
  if (e.grossschnee) {
    let i = Number.isInteger(e.grossschnee.tag) ? e.grossschnee.tag - 1 : null;
    if (i == null) {
      let best = -1;
      tage.forEach((d, k) => { if (p.schnee_monate.includes(d.monat) && k + p.schnee_tage <= tage.length && summe(k) > best) { best = summe(k); i = k; } });
    }
    const block = tage.slice(i, i + p.schnee_tage);
    const s = block.reduce((x, d) => x + d.niederschlag, 0);
    const mitte = (t0 + t1) / 2;
    for (const d of block) {
      const dt = d.tmittel < t0 || d.tmittel > t1 ? mitte - d.tmittel : 0;
      d.tmittel += dt; d.tmax += dt; d.tmin += dt;
      d.niederschlag = s > 0 ? d.niederschlag * Math.max(1, schwelle * p.schnee_zuschlag / s) : schwelle * p.schnee_zuschlag / block.length;
    }
  } else {
    for (let i = 0; i < tage.length; i++) {
      const s = summe(i);
      if (zaehlt(tage[i]) && s >= schwelle) for (let j = i; j < Math.min(tage.length, i + p.schnee_tage); j++) if (zaehlt(tage[j])) tage[j].niederschlag *= 0.99 * schwelle / s;
    }
  }
}
