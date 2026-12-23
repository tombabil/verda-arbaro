// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Sonne und Mond an einem Ort: Auf- und Untergang, Dämmerungen, Höhe, Azimut, Mondphase. Eigener Nachbau
// veröffentlichter Näherungsformeln (Sonne: U.S. Naval Observatory; Mond: Schlyter); Festwerte in himmel.json.
// Einzige Stelle für Uhrzeiten von Sonne und Mond; geprüft gegen amtliche Zeiten (test/himmel.test.js), Genauigkeit
// rund eine Minute. strahlung.js braucht nur Tagesbögen für die Einstrahlung und bleibt davon unabhängig.
//
// Uhrzeiten sind Dezimalstunden der Zonenzeit (zone 1 = MEZ; zone 'berlin' = MEZ/MESZ nach der EU-Regel).
// Ebener Horizont in Höhe des Orts: Berge und Wald verkürzen den sichtbaren Tag.

import H from './himmel.json' with { type: 'json' };

const RAD = Math.PI / 180;
const sin = (x) => Math.sin(x * RAD);
const cos = (x) => Math.cos(x * RAD);
const norm = (x, n = 360) => ((x % n) + n) % n;
/** Tage vom 1. 1. 2000 bis zu einem Tag des gregorianischen Kalenders. */
function tageszahl(jahr, monat, tag) {
  const a = Math.floor((14 - monat) / 12);
  const y = jahr + 4800 - a;
  return tag + Math.floor((153 * (monat + 12 * a - 3) + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045 - 2451545;
}

/** Datum aus 'JJJJ-MM-TT', { jahr, monat, tag }, { jahr, tagImJahr } oder einem Datumsobjekt (UTC-Kalendertag) → { jahr, n } (n: Tage seit 1. 1. 2000). */
function kalender(datum) {
  let [jahr, monat, tag] = [datum?.jahr, datum?.monat, datum?.tag];
  if (typeof datum === 'string') [jahr, monat, tag] = datum.split('-').map(Number);
  else if (typeof datum?.getUTCFullYear === 'function') [jahr, monat, tag] = [datum.getUTCFullYear(), datum.getUTCMonth() + 1, datum.getUTCDate()];
  else if (datum?.tagImJahr != null) [monat, tag] = [1, datum.tagImJahr];
  const n = tageszahl(jahr, monat, tag);
  if (!Number.isFinite(n)) throw new Error('Himmel: Datum nicht lesbar');
  return { jahr, n };
}

/** Sommerzeit am Kalendertag (EU-Regel: letzter Sonntag im März bis letzter Sonntag im Oktober; ganze Tage). */
export function istSommerzeit(datum) {
  const { jahr, n } = kalender(datum);
  const letzterSonntag = (monat) => { const e = tageszahl(jahr, monat, 31); return e - (((e + 6) % 7) + 7) % 7; }; // 1. 1. 2000: Samstag
  return n >= letzterSonntag(3) && n < letzterSonntag(10);
}

function zonenstunden(zone, datum) {
  if (zone === 'berlin') return istSommerzeit(datum) ? 2 : 1;
  if (!Number.isFinite(zone)) throw new Error("Himmel: zone ist eine Stundenzahl oder 'berlin'");
  return zone;
}

/** Sternzeit in Greenwich (Grad). */
const sternzeit = (d) => norm(H.sternzeit.wert[0] + H.sternzeit.wert[1] * d, 24) * 15;

/** Sonne zur Zeit d (Tage seit J2000): Rektaszension, Deklination, ekliptikale Länge (Grad). */
function sonnenort(d) {
  const s = H.sonne;
  const g = s.anomalie[0] + s.anomalie[1] * d;
  const l = s.laenge[0] + s.laenge[1] * d + s.mittelpunkt[0] * sin(g) + s.mittelpunkt[1] * sin(2 * g);
  const e = s.schiefe[0] + s.schiefe[1] * d;
  return { ra: norm(Math.atan2(cos(e) * sin(l), cos(l)) / RAD), dek: Math.asin(sin(e) * sin(l)) / RAD, laenge: norm(l), e };
}

/** Mond zur Zeit d: Ort, Abstand (Erdradien) und Länge/Breite (Grad). */
function mondort(d) {
  const m = H.mond;
  const lin = ([a, b]) => a + b * (d + m.epoche); // Tag 0 der Formeln ist der 31.12.1999, 0 Uhr
  const N = lin(m.knoten);
  const w = lin(m.perigaeum);
  const M = norm(lin(m.anomalie));
  const Ms = norm(lin(m.sonne_anomalie));
  let E = M + m.exzentrizitaet / RAD * sin(M) * (1 + m.exzentrizitaet * cos(M));
  for (let i = 0; i < 5; i++) E -= (E - m.exzentrizitaet / RAD * sin(E) - M) / (1 - m.exzentrizitaet * cos(E));
  const x = m.halbachse * (cos(E) - m.exzentrizitaet);
  const y = m.halbachse * Math.sqrt(1 - m.exzentrizitaet ** 2) * sin(E);
  let r = Math.hypot(x, y);
  const vw = Math.atan2(y, x) / RAD + w;
  let l = Math.atan2(sin(N) * cos(vw) + cos(N) * sin(vw) * cos(m.neigung), cos(N) * cos(vw) - sin(N) * sin(vw) * cos(m.neigung)) / RAD;
  let b = Math.asin(sin(vw) * sin(m.neigung)) / RAD;
  const L = N + w + M;
  const D = L - lin(m.sonne_perihel) - Ms;
  const F = L - N;
  const arg = ([, a, c, s, f]) => a * M + c * D + s * Ms + f * F;
  for (const g of m.laenge) l += g[0] * sin(arg(g));
  for (const g of m.breite) b += g[0] * sin(arg(g));
  for (const g of m.abstand) r += g[0] * cos(arg(g));
  const e = H.sonne.schiefe[0] + H.sonne.schiefe[1] * d;
  const [xe, ye, ze] = [cos(l) * cos(b), sin(l) * cos(b), sin(b)];
  return {
    ra: norm(Math.atan2(ye * cos(e) - ze * sin(e), xe) / RAD), dek: Math.asin(ye * sin(e) + ze * cos(e)) / RAD, abstand: r, laenge: norm(l), breite: b,
  };
}

/** Höhe und Azimut (Grad, Nord 0, Ost 90) ohne Refraktion. */
function ortshimmel({ ra, dek }, d, breite, laenge) {
  const h = sternzeit(d) + laenge - ra;
  return {
    hoehe: Math.asin(sin(breite) * sin(dek) + cos(breite) * cos(dek) * cos(h)) / RAD,
    azimut: norm(Math.atan2(-sin(h) * cos(dek), sin(dek) * cos(breite) - cos(dek) * cos(h) * sin(breite)) / RAD),
  };
}

/** Höhe des Mondes, von der Erdoberfläche gesehen (Parallaxe). */
function mondhoehe(d, breite, laenge) {
  const m = mondort(d);
  const o = ortshimmel(m, d, breite, laenge);
  const p = Math.asin(1 / m.abstand) / RAD;
  return { ...o, hoehe: o.hoehe - p * cos(o.hoehe), parallaxe: p };
}

/** Durchgänge einer Höhenfunktion durch null an einem Kalendertag: Uhrzeiten auf- und absteigend (null = keiner). */
function durchgaenge(f, schritte = 96) {
  let auf = null;
  let unter = null;
  let a = f(0);
  for (let i = 1; i <= schritte; i++) {
    const t1 = 24 * i / schritte;
    const b = f(t1);
    if ((a < 0) !== (b < 0)) {
      let [x, y] = [t1 - 24 / schritte, t1];
      for (let k = 0; k < 22; k++) { const m = (x + y) / 2; if ((f(m) < 0) === (a < 0)) x = m; else y = m; }
      const t = (x + y) / 2;
      if (a < 0) auf ??= t; else unter ??= t;
    }
    a = b;
  }
  return { auf, unter };
}

/**
 * Sonne an einem Tag und Ort.
 * @param {Date|string|{jahr,monat,tag}|{jahr,tagImJahr}} datum
 * @param {number} [breite] Grad Nord, Vorgabe Erfurt
 * @param {number} [laenge] Grad Ost
 * @param {object} [o] { zone: Stunden gegen UTC oder 'berlin' (Vorgabe 1 = MEZ), stunde: Uhrzeit für Höhe/Azimut (Vorgabe 12) }
 * @returns {{ aufgang, untergang, mittag, tageslaenge, buergerlich: { beginn, ende }, nautisch: { beginn, ende }, hoehe, azimut, zone }}
 *   Uhrzeiten in Dezimalstunden; null, wenn die Sonne die Höhe an dem Tag nicht durchläuft (nautisch: helle Nächte)
 */
export function sonne(datum, breite = H.standort.breite, laenge = H.standort.laenge, o = {}) {
  const zone = zonenstunden(o.zone ?? 1, datum);
  const d0 = kalender(datum).n - 0.5 - zone / 24;
  const lage = (t) => { const d = d0 + t / 24; return ortshimmel(sonnenort(d), d, breite, laenge); };
  const zu = (h) => durchgaenge((t) => lage(t).hoehe - h);
  const h = H.horizont;
  const tag = zu(h.auf_unter);
  const b = zu(h.buergerlich);
  const n = zu(h.nautisch);
  // Mittag: Stundenwinkel null
  let mittag = 12;
  for (let i = 0; i < 4; i++) { const d = d0 + mittag / 24; let w = norm(sternzeit(d) + laenge - sonnenort(d).ra); if (w > 180) w -= 360; mittag -= w / 15; }
  const { hoehe, azimut } = lage(o.stunde ?? 12);
  return {
    aufgang: tag.auf, untergang: tag.unter, mittag,
    tageslaenge: tag.auf != null && tag.unter != null ? tag.unter - tag.auf : (lage(mittag).hoehe > h.auf_unter ? 24 : 0),
    buergerlich: { beginn: b.auf, ende: b.unter }, nautisch: { beginn: n.auf, ende: n.unter }, hoehe, azimut, zone,
  };
}

const PHASEN = ['Neumond', 'zunehmende Sichel', 'erstes Viertel', 'zunehmender Mond', 'Vollmond', 'abnehmender Mond', 'letztes Viertel', 'abnehmende Sichel'];

/**
 * Mond an einem Tag und Ort (Parameter wie sonne).
 * @returns {{ phase, name, beleuchtet, aufgang, untergang, hoehe, azimut, abstand }} phase 0–1 (0 Neumond, 0,5
 *   Vollmond) und beleuchteter Anteil (0–1) zur Stunde o.stunde (Vorgabe 12); Auf- oder Untergang null, wenn er an dem
 *   Kalendertag ausfällt; Abstand in Erdradien
 */
export function mond(datum, breite = H.standort.breite, laenge = H.standort.laenge, o = {}) {
  const zone = zonenstunden(o.zone ?? 1, datum);
  const d0 = kalender(datum).n - 0.5 - zone / 24;
  const h = H.horizont;
  const { auf, unter } = durchgaenge((t) => { const m = mondhoehe(d0 + t / 24, breite, laenge); return m.hoehe + h.refraktion + h.mondhalbmesser * m.parallaxe; });
  const d = d0 + (o.stunde ?? 12) / 24;
  const m = mondort(d);
  const s = sonnenort(d);
  const phase = norm(m.laenge - s.laenge) / 360;
  const abstandswinkel = Math.acos(cos(m.laenge - s.laenge) * cos(m.breite)) / RAD;
  const { hoehe, azimut } = mondhoehe(d, breite, laenge);
  return { phase, name: PHASEN[Math.floor(phase * 8 + 0.5) % 8], beleuchtet: (1 - cos(abstandswinkel)) / 2, aufgang: auf, untergang: unter, hoehe, azimut, abstand: m.abstand };
}

/** Dezimalstunde als Uhrzeit „7:05“ (auf Minuten gerundet); null bleibt „–“. */
export function uhrzeit(t) {
  if (t == null) return '–';
  const m = Math.round(t * 60);
  return `${Math.floor(m / 60) % 24}:${String(m % 60).padStart(2, '0')}`;
}
