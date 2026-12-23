// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Verjüngung am Ort: Lücken und Freiflächen (freiwillig, optionen.verjuengungsraster).
//
// Ohne Öffnung rechnet die Verjüngungsschicht weiter als ein Bestandesmittel (Kalibrierung unverändert). Entsteht nach
// dem Anlegen des Rasters eine Lücke, werden ihre Zellen (rund 10 m) zu einem Flecken mit eigener Schicht. Das Licht
// folgt dort aus der Himmelssicht zwischen den Kronenrändern; Vorausverjüngung, Ansamung (Pioniere nach Abstand zum
// Samenbaum) und Höhenzuwachs folgen den Werten der Sturmflächen-Inventuren (wissen/zahlen/verjuengung-luecke-freiflaeche.json).
//
// Zustand bestand.verjuengungsraster (JSON-tauglich):
//   { zellen (je Seite), vorbestand: { anteile, oberhoehe } | null, alt: { Zellindex: Himmelssicht },
//     flecken: [{ seit, stufe, zellen: [Index], vorlicht, licht, schicht, speicher }], rest: Schicht | null }
// bestand.verjuengung bleibt das Flächenmittel je ha und darf wie bisher von außen verändert werden.
//
// Umriss (freiwillig, bestand.umriss, JSON-tauglich): Lage des Bestands in einem gemeinsamen Koordinatensystem (m).
//   { x0, y0, seite, spalten, zellen: [Index], gewicht: [m² je Zelle], karte, periode? }
//   Zelle i hat ihre Ecke bei x0 + (i mod spalten)·seite, y0 + ⌊i/spalten⌋·seite; gewicht ist die Fläche des Bestands in
//   der Zelle. Bestände mit gleicher karte haben dasselbe Gitter (x0, y0, seite, spalten) und beschatten einander
//   (baumumgebung). periode (m): Das Gebiet setzt sich mit dieser Seitenlänge gleich fort (Teilflächen eines Bestands
//   ohne Karte). Ohne Umriss gelten die Lagen in der quadratisch gedachten Fläche, alle Zellen sind gleich groß.

import { ARTEN, KOEFFIZIENTEN as K } from './arten.js';
import { bodenlicht, konkurrenz, grundflaeche } from './modell.js';
import { seitenlaenge, oberhoehe } from './bestand.js';
import { HOEHENKLASSEN, leereVerjuengung, verjuengungsJahr, ansamungsanteile, ansamungsrate, sterberate } from './verjuengung.js';
import { kulturMischung } from './kultur.js';
import { wert, annahme } from './zahlen.js';

const NADEL = new Set(['fichte', 'kiefer', 'laerche', 'douglasie', 'tanne']);
const H_SCHWELLE = K.verjuengung.ansamung_kalibrierung.hoehe_derbholzschwelle_m_annahme;
const kopie = (v) => Object.fromEntries(ARTEN.map((a) => [a, v[a].map((k) => ({ ...k }))]));

/** Kronenradius (m) aus dem BHD (cm): Laubholz wie Buche, Nadelholz wie Fichte (sa-raster-kronenrand). */
let radien = null;
function kronenradien() {
  if (radien) return radien;
  const [f, b] = ['fichte', 'buche'].map((a) => [wert(`kronenradius_${a}_steigung`), wert(`kronenradius_${a}_achse`)]);
  const je = Object.fromEntries(ARTEN.map((a) => [a, NADEL.has(a) ? f : b]));
  radien = (t) => { const k = je[t.art]; return k[0] * t.bhd + k[1]; };
  return radien;
}

// --- Umriss ---------------------------------------------------------------------------------------

const UMRISSE = new WeakMap(); // abgeleitete Größen je Umriss-Objekt, nie Teil des Zustands

function umrissDaten(u) {
  let d = UMRISSE.get(u);
  if (d) return d;
  const gewicht = new Map();
  let alle = 0;
  let [sx, sy, sx1, sy1] = [Infinity, Infinity, -Infinity, -Infinity];
  u.zellen.forEach((i, k) => {
    gewicht.set(i, u.gewicht[k]);
    alle += u.gewicht[k];
    const zx = i % u.spalten;
    const zy = Math.floor(i / u.spalten);
    sx = Math.min(sx, zx); sx1 = Math.max(sx1, zx + 1);
    sy = Math.min(sy, zy); sy1 = Math.max(sy1, zy + 1);
  });
  d = {
    gewicht, alle, naechste: new Map(),
    rahmen: { x0: u.x0 + sx * u.seite, y0: u.y0 + sy * u.seite, x1: u.x0 + sx1 * u.seite, y1: u.y0 + sy1 * u.seite },
  };
  UMRISSE.set(u, d);
  return d;
}

/** Umschließendes Rechteck der Zellen eines Umrisses (m). */
export const umrissRahmen = (umriss) => umrissDaten(umriss).rahmen;

/**
 * Gibt einem Bestand seinen Umriss (Aufbau siehe Kopf der Datei) oder nimmt ihn (null). Ein vorhandenes Raster verfällt,
 * weil seine Zellen zum alten Umriss gehören; der nächste Schritt mit Raster legt es neu an.
 */
export function setzeUmriss(bestand, umriss) {
  delete bestand.verjuengungsraster;
  if (!umriss) {
    delete bestand.umriss;
    return bestand;
  }
  const { x0, y0, seite, spalten, zellen, gewicht } = umriss;
  if (![x0, y0].every(Number.isFinite) || !(seite > 0) || !Number.isInteger(spalten) || spalten < 1) throw new Error('setzeUmriss: x0, y0, seite und spalten fehlen');
  if (!zellen?.length || zellen.length !== gewicht?.length || new Set(zellen).size !== zellen.length) throw new Error('setzeUmriss: zellen und gewicht müssen gleich lang, nicht leer und ohne Doppelte sein');
  if (zellen.some((i) => !Number.isInteger(i) || i < 0) || gewicht.some((g) => !(g > 0))) throw new Error('setzeUmriss: Zellindex ab 0 und Fläche über 0 nötig');
  bestand.umriss = umriss;
  return bestand;
}

/** Zellen des Bestands: Liste der Indizes, Fläche einer Zelle und Summe aller (ohne Umriss zählt jede Zelle 1). */
function gitter(bestand, R) {
  if (bestand.umriss) {
    const { gewicht, alle } = umrissDaten(bestand.umriss);
    return { indizes: bestand.umriss.zellen, alle, von: (zellen) => zellen.reduce((s, i) => s + gewicht.get(i), 0), gewicht: (i) => gewicht.get(i) };
  }
  const alle = R.zellen * R.zellen;
  return { indizes: Array.from({ length: alle }, (_, i) => i), alle, von: (zellen) => zellen.length, gewicht: () => 1 };
}
const offeneFlaeche = (g, R) => R.flecken.reduce((s, f) => s + g.von(f.zellen), 0);
/** Fläche außerhalb der Flecken; Rundungsreste der Flächensummen zählen nicht. */
const restFlaeche = (g, R) => { const rest = g.alle - offeneFlaeche(g, R); return rest > 1e-9 * g.alle ? rest : 0; };

/**
 * Bäume aller Bestände mit Umriss als Umgebung für das Licht am Bestandesrand (sa-raster-umriss). Einmal vor einem
 * Durchgang über alle Bestände bauen und jedem Schritt mitgeben (optionen.umgebung): Dann sieht jeder Bestand den
 * Zustand der Nachbarn vor dem Durchgang, und die Reihenfolge ist gleichgültig. Eigene Bäume nimmt der Bestand immer
 * aus sich selbst.
 * @param {object[]} [fuer] nur diese Bestände werden die Umgebung nutzen: Was außerhalb ihrer Reichweite steht, fehlt dann
 *   (gleiches Ergebnis, weniger Aufwand); ohne Angabe für alle
 */
export function baumumgebung(bestaende, fuer = null) {
  const hMin = annahme('sa-raster-licht').schirmhoehe_m;
  const radius = kronenradien();
  const karten = new Map();
  const nummer = new Map();
  const jeKarte = new Map();
  const reichweite = annahme('sa-raster-umriss').reichweite_m;
  const blicke = fuer?.filter((b) => b.umriss).map((b) => ({ karte: b.umriss.karte, ...umrissRahmen(b.umriss) }));
  bestaende.forEach((bestand, nr) => {
    const u = bestand.umriss;
    if (!u || u.karte == null) return;
    if (blicke) {
      // Bäume dürfen eine Zelle neben dem Umriss stehen, der Blick reicht in ganzen Zellen
      const a = reichweite + 3 * u.seite;
      const w = umrissRahmen(u);
      if (!blicke.some((v) => v.karte === u.karte && w.x0 <= v.x1 + a && w.x1 >= v.x0 - a && w.y0 <= v.y1 + a && w.y1 >= v.y0 - a)) return;
    }
    nummer.set(bestand, nr);
    if (!jeKarte.has(u.karte)) jeKarte.set(u.karte, []);
    jeKarte.get(u.karte).push([bestand, nr]);
  });
  for (const [name, liste] of jeKarte) {
    const g = liste[0][0].umriss;
    const k = feld(liste.map(([b]) => b.umriss));
    // Dieselben Umrisse wie beim letzten Bau: dasselbe Feld, dann genügt den Merkern ein Blick darauf
    const zuletzt = merkerVon(g).umrisse;
    if (zuletzt && gleicheListe(zuletzt, k.umrisse)) k.umrisse = zuletzt;
    k.bau = ++bauNummer;
    // Ein gemeinsamer Speicher für alle neu gelesenen Bäume, erst angelegt, wenn sich welche geändert haben
    let platz = null;
    let belegt = 0;
    for (const [{ umriss: u, baeume }, nr] of liste) {
      if (g.x0 !== u.x0 || g.y0 !== u.y0 || g.seite !== u.seite || g.spalten !== u.spalten) throw new Error(`baumumgebung: Umrisse der Karte ${name} haben verschiedene Gitter`);
      const merker = merkerVon(u);
      let { stand } = merker;
      if (!stand || !sindGleich(stand, baeume, hMin, radius)) {
        platz ??= new Float64Array(liste.reduce((s, [b]) => s + 5 * b.baeume.length, 0));
        stand = schirmbaeume(baeume, hMin, radius, platz.subarray(belegt, belegt + 5 * baeume.length));
        belegt += 5 * baeume.length;
        if (merker.stand) for (const w of verschwunden(merker.stand, stand)) merker.abgaenge.push(w);
        merker.stand = stand;
        stand.abgaenge = merker.abgaenge.length;
      }
      k.gelesen.set(u, stand.abgaenge);
      k.stand.set(nr, stand);
      k.wartet.push({ nr, u, stand });
      k.hMax = Math.max(k.hMax, stand.hMax);
      k.rMax = Math.max(k.rMax, stand.rMax);
    }
    karten.set(name, k);
  }
  const birken = (fuer ?? bestaende).some((b) => b.umriss?.karte != null && b.standort?.samenbaumAbstand?.birke === 'umgebung') ? birkenJeKarte(bestaende, hMin) : null;
  return { karten, nummer, birken };
}

/** Mögliche Samenbäume der Birke (Gruppe aln ab Schirmhöhe) und Rahmen aller Umrisse je Karte (sa-raster-pioniere). */
function birkenJeKarte(bestaende, hMin) {
  const je = new Map();
  for (const { umriss: u, baeume } of bestaende) {
    if (!u || u.karte == null) continue;
    let k = je.get(u.karte);
    if (!k) je.set(u.karte, k = { baeume: [], x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity });
    const r = umrissRahmen(u);
    k.x0 = Math.min(k.x0, r.x0); k.y0 = Math.min(k.y0, r.y0); k.x1 = Math.max(k.x1, r.x1); k.y1 = Math.max(k.y1, r.y1);
    for (const b of baeume) if (b.art === 'aln' && b.hoehe >= hMin) k.baeume.push([b.x, b.y]);
  }
  return je;
}

/** Kann ein Baum des Umrisses w vom Umriss u aus zu sehen sein? Bäume dürfen eine Zelle daneben stehen, der Blick reicht in ganzen Zellen. */
function inReichweite(u, w) {
  const a = annahme('sa-raster-umriss').reichweite_m + 3 * u.seite;
  const v = umrissRahmen(u);
  const x = umrissRahmen(w);
  return x.x0 <= v.x1 + a && x.x1 >= v.x0 - a && x.y0 <= v.y1 + a && x.y1 >= v.y0 - a;
}

/** Reiht die Bäume der Bestände, die von u aus zu sehen sein können, in die Fächer der Umgebung ein, soweit noch nicht geschehen. */
function sortiereEin(k, u) {
  if (!k.wartet.length) return;
  if (!k.daten.length) {
    const platz = k.wartet.reduce((s, w) => s + w.stand.ende, 0); // reicht für alle
    Object.assign(k, { daten: new Float64Array(platz), naechster: new Int32Array(platz / 5), von: new Int32Array(platz / 5) });
  }
  k.wartet = k.wartet.filter((w) => {
    if (!k.n && !inReichweite(u, w.u)) return true;
    const { daten, ende } = w.stand;
    const ab = k.baeume;
    k.daten.set(daten.subarray(0, ende), 5 * ab);
    k.baeume += ende / 5;
    k.von.fill(w.nr, ab, k.baeume);
    reiheEin(k, w.u, k.daten, ab, k.baeume, k.kopf, k.naechster, k.hoch);
    return false;
  });
}

// --- Merker für sicher geschlossene Zellen (nur Tempo, ändert kein Ergebnis) ---
// Bäume werden höher und breiter, nie kleiner: Eine Zelle, deren Sicht unter einem Maß lag, bleibt darunter, solange kein
// Baum fehlt, der sie verdeckt hat. Der Merker hält je Zelle fest, bis zu welcher Entfernung solche Bäume standen. Was
// seit dem letzten Blick verschwand oder kleiner wurde, stellt ein Vergleich der Baumlisten fest; angenommen wird nichts.
// Er hängt am Umriss-Objekt und nie am Zustand: Nach dem Laden rechnet der erste Blick alles neu.

const MERKER = new WeakMap(); // Umriss → Merker
let bauNummer = 0;

function merkerVon(u) {
  let m = MERKER.get(u);
  if (!m) {
    const { x0, y0, x1, y1 } = umrissRahmen(u);
    const [sx, sy, bx, by] = [(x0 - u.x0) / u.seite, (y0 - u.y0) / u.seite, (x1 - x0) / u.seite, (y1 - y0) / u.seite].map(Math.round);
    m = {
      sx, sy, bx, by, mass: new Float64Array(bx * by).fill(NaN), weit: new Float64Array(bx * by), weiteste: 0,
      // beim letzten Blick: eigene Bäume, Umrisse der Umgebung, davon in Reichweite und wie weit deren Abgänge gelesen sind
      eigene: null, umrisse: null, nah: [], gelesen: [], bau: 0,
      platz: Int32Array.from(u.zellen, (i) => (Math.floor(i / u.spalten) - sy) * bx + (i % u.spalten) - sx), // Platz jeder Zelle in mass und weit
      stand: null, abgaenge: [], // Bäume beim letzten Bau einer Umgebung; was seitdem fehlt: [x, y, …]
    };
    MERKER.set(u, m);
  }
  return m;
}

/** Lagen [x, y, …] der Bäume aus alt (schirmbaeume), die in neu fehlen, versetzt oder kleiner sind. */
function verschwunden(alt, neu) {
  const weg = [];
  const [a, b] = [alt.daten, neu.daten];
  const [na, nb] = [alt.ende, neu.ende];
  let j = 0;
  for (let i = 0; i < na; i += 5) {
    while (j < nb && b[j] < a[i]) j += 5;
    if (!(j < nb && b[j] === a[i] && b[j + 1] === a[i + 1] && b[j + 2] === a[i + 2] && b[j + 3] >= a[i + 3] && b[j + 4] >= a[i + 4])) weg.push(a[i + 1], a[i + 2]);
  }
  return weg;
}

/** Löscht die Merker aller Zellen, zu deren verdeckenden Bäumen einer der Abgänge gehört haben kann. */
function vergiss(m, u, weg, ab = 0, bis = weg.length) {
  const { seite } = u;
  const w = m.weiteste + 1e-6;
  const rand = w / seite + 1;
  for (let q = ab; q < bis; q += 2) {
    const zx = (weg[q] - u.x0) / seite - m.sx;
    const zy = (weg[q + 1] - u.y0) / seite - m.sy;
    if (zx < -rand || zy < -rand || zx > m.bx + rand || zy > m.by + rand) continue;
    for (let y = Math.max(0, Math.floor(zy - w / seite - 1)); y <= Math.min(m.by - 1, zy + w / seite + 1); y++) {
      for (let x = Math.max(0, Math.floor(zx - w / seite - 1)); x <= Math.min(m.bx - 1, zx + w / seite + 1); x++) {
        const i = y * m.bx + x;
        const [dx, dy, weit] = [(x + 0.5 - zx) * seite, (y + 0.5 - zy) * seite, m.weit[i] + 1e-6];
        if (dx * dx + dy * dy <= weit * weit) m.mass[i] = NaN;
      }
    }
  }
}

const gleicheListe = (a, b) => a === b || (a.length === b.length && a.every((x, i) => x === b[i]));

/** Bringt die Merker eines Bestands auf den Stand dieses Blicks: eigene Bäume jetzt, Nachbarn wie in der Umgebung k. */
function pruefeMerker(u, k, eigene) {
  const m = merkerVon(u);
  const gleich = m.umrisse != null && gleicheListe(m.umrisse, k.umrisse);
  const nah = gleich ? m.nah : k.umrisse.filter((x) => x !== u && inReichweite(u, x));
  // Ältere Umgebung als zuletzt oder ein Nachbar, der jetzt fehlt: nichts davon gilt mehr
  if (!m.eigene || k.bau < m.bau || (!gleich && m.nah.some((x) => !nah.includes(x)))) m.mass.fill(NaN);
  else {
    // Beide Male die Bäume vom Bau der Umgebung: Ihr Unterschied ist schon festgestellt
    if (eigene.abgaenge !== undefined && m.eigene.abgaenge !== undefined) vergiss(m, u, m.abgaenge, m.eigene.abgaenge, eigene.abgaenge);
    else vergiss(m, u, verschwunden(m.eigene, eigene));
    m.nah.forEach((x, i) => vergiss(m, u, MERKER.get(x).abgaenge, m.gelesen[i]));
  }
  m.eigene = eigene;
  m.umrisse = k.umrisse;
  m.nah = nah;
  m.gelesen = nah.map((x) => k.gelesen.get(x));
  m.bau = k.bau;
  return m;
}

/** Leeres Feld über die Zellen mehrerer Umrisse und den Umkreis, den ein Blick daraus erreicht. */
function feld(umrisse) {
  const { seite, periode } = umrisse[0];
  const n = periode ? Math.round(periode / seite) : 0;
  const m = n ? 0 : Math.ceil(annahme('sa-raster-umriss').reichweite_m / seite) + 1; // Bäume dürfen eine Zelle daneben stehen
  const zeilen = n || Math.max(...umrisse.map((u) => Math.round((umrissRahmen(u).y1 - u.y0) / seite)));
  const breite = (n || umrisse[0].spalten) + 2 * m;
  const hoehe = zeilen + 2 * m;
  const leer = () => new Int32Array(breite * hoehe).fill(-1);
  return {
    n, m, breite, hoehe, umrisse, hMax: 0, rMax: 0,
    bau: 0, gelesen: new Map(), stand: new Map(), // für die Merker; stand: Bäume je Bestand beim Bau
    wartet: [], // Bestände, deren Bäume noch nicht eingereiht sind
    // Bäume der Bestände [id, x, y, h, r, …] und Nummer ihres Bestands; je Fach verkettet: erster Baum, je Baum der nächste (-1: Ende)
    baeume: 0, daten: new Float64Array(0), von: new Int32Array(0), naechster: new Int32Array(0), kopf: leer(), hoch: new Float64Array(breite * hoehe),
    eigenKopf: leer(), eigenHoch: new Float64Array(breite * hoehe), // Fächer des Bestands, der gerade schaut; danach wieder leer
  };
}

/** Schirmbäume eines Bestands mit Lage in seiner Reihenfolge: daten (freiwillig vorgegebener Platz) [id, x, y, h, r, …] bis ende, größte Höhe und Kronenbreite. */
function schirmbaeume(baeume, hMin, radius, daten = new Float64Array(5 * baeume.length)) {
  let ende = 0;
  let hMax = 0;
  let rMax = 0;
  for (const b of baeume) {
    const { hoehe, x, y } = b;
    if (hoehe < hMin || !Number.isFinite(x) || !Number.isFinite(y)) continue;
    const r = radius(b);
    daten[ende] = b.id;
    daten[ende + 1] = x;
    daten[ende + 2] = y;
    daten[ende + 3] = hoehe;
    daten[ende + 4] = r;
    ende += 5;
    if (hoehe > hMax) hMax = hoehe;
    if (r > rMax) rMax = r;
  }
  return { daten, ende, hMax, rMax };
}

/** Sind das (noch) genau diese Schirmbäume? */
function sindGleich({ daten, ende }, baeume, hMin, radius) {
  let q = 0;
  for (const b of baeume) {
    const { hoehe, x, y } = b;
    if (hoehe < hMin || !Number.isFinite(x) || !Number.isFinite(y)) continue;
    if (q >= ende || daten[q] !== b.id || daten[q + 1] !== x || daten[q + 2] !== y || daten[q + 3] !== hoehe || daten[q + 4] !== radius(b)) return false;
    q += 5;
  }
  return q === ende;
}

/** Fach des Baums t einer Baumliste; Bäume außerhalb zählen zum Randfach. */
function fach(k, u, daten, t) {
  const sx = Math.min(k.breite - 1, Math.max(0, Math.floor((daten[5 * t + 1] - u.x0) / u.seite) + k.m));
  const sy = Math.min(k.hoehe - 1, Math.max(0, Math.floor((daten[5 * t + 2] - u.y0) / u.seite) + k.m));
  return sy * k.breite + sx;
}

/** Verkettet die Bäume ab … bis in ihren Fächern und führt je Fach die größte Höhe nach. */
function reiheEin(k, u, daten, ab, bis, kopf, naechster, hoch) {
  for (let t = ab; t < bis; t++) {
    const f = fach(k, u, daten, t);
    naechster[t] = kopf[f];
    kopf[f] = t;
    if (daten[5 * t + 3] > hoch[f]) hoch[f] = daten[5 * t + 3];
  }
}

/**
 * Ist die Lage der Bäume brauchbar? Datensätze mit mehreren Stämmen, lauter gleiche Lagen und Lagen außerhalb der
 * quadratisch gedachten Fläche haben keinen Ort. Mit Umriss gelten Lagen im Rechteck um seine Zellen (und eine Zelle
 * darüber hinaus; Bäume neben den eigenen Zellen zählen zur nächsten).
 */
export function lageBekannt(bestand) {
  const bs = bestand.baeume;
  if (bestand.umriss) {
    const { x0, y0, x1, y1 } = umrissRahmen(bestand.umriss);
    const s = bestand.umriss.seite;
    const { flaeche } = bestand;
    for (const { n, x, y } of bs) if (n * flaeche > 1 + 1e-6 || !(x >= x0 - s && x <= x1 + s && y >= y0 - s && y <= y1 + s)) return false;
    return bs.length < 2 || bs.some((b) => b.x !== bs[0].x || b.y !== bs[0].y);
  }
  const L = seitenlaenge(bestand) + 1e-6;
  if (bs.some((b) => b.n * bestand.flaeche > 1 + 1e-6 || !(b.x >= 0 && b.x <= L && b.y >= 0 && b.y <= L))) return false;
  return bs.length < 2 || bs.some((b) => b.x !== bs[0].x || b.y !== bs[0].y);
}

/**
 * Himmelssicht (0..1) am Ort: Mittel über acht Richtungen von 1/(1 + (h/d)²), dem Anteil des gleichmäßig hellen
 * Himmels über dem höchsten Kronenrand der Richtung (h Baumhöhe, d Abstand zum Kronenrand). Der Bestand setzt
 * sich über den Flächenrand hinaus gleich fort (sa-raster-licht).
 */
export function himmelssicht(baeume, x, y, L) {
  const sek = annahme('sa-raster-licht').richtungen;
  const steil = new Array(sek).fill(0);
  let flachste = 0;
  for (const b of baeume) {
    let dx = b.x - x;
    let dy = b.y - y;
    dx -= L * Math.round(dx / L);
    dy -= L * Math.round(dy / L);
    const d = Math.hypot(dx, dy);
    if (d <= b.r) return 0;
    const s = b.h / (d - b.r);
    if (s <= flachste) continue;
    const richtung = Math.atan2(dy, dx) + Math.PI;
    const halb = Math.max(Math.asin(b.r / d), Math.PI / sek);
    for (let i = 0; i < sek; i++) {
      let dw = Math.abs(richtung - ((i + 0.5) * 2 * Math.PI) / sek);
      if (dw > Math.PI) dw = 2 * Math.PI - dw;
      if (dw <= halb && s > steil[i]) steil[i] = s;
    }
    flachste = Math.min(...steil);
  }
  return steil.reduce((t, s) => t + 1 / (1 + s * s), 0) / sek;
}

const jeSeite = (bestand) => Math.max(1, Math.round(seitenlaenge(bestand) / annahme('sa-raster-zelle')));

const mod = (a, n) => ((a % n) + n) % n;

/** Nummer der Achtelrichtung eines Versatzes, gezählt wie atan2 + π. */
function achtel(dx, dy) {
  const quer = Math.abs(dy) > Math.abs(dx);
  if (dy < 0) return dx < 0 ? (quer ? 1 : 0) : quer ? 2 : 3;
  return dx >= 0 ? (quer ? 5 : 4) : quer ? 6 : 7;
}

/**
 * Himmelssicht am Mittelpunkt einer Zelle. Gleiche Werte wie himmelssicht(), aber die Bäume werden nach Entfernung in
 * Ringen von Zellen abgesucht, bis kein weiterer Baum einen Kronenrand mehr heben kann.
 * @param {object} o { ringe: je Ring Versätze [dx, dy, …] in Zellen, w: Zellbreite, hMax, rMax: größte Höhe und Krone,
 *   L: Länge der gleichen Fortsetzung (0: keine), ort(zx, zy): Fach einer Zelle, eigene und andere: Bäume
 *   { daten, kopf, naechster, hoch } nach Fächern verkettet (feld), eines davon kann fehlen; bei den anderen zählen die mit von = nr nicht,
 *   Die Suche nimmt je Zelle ein Maß „genug“: Liegt der Wert darunter, ist er gleichgültig und kann kleiner ausfallen (0: immer genau);
 *   blick: aus blickwinkel(); damit fallen Zellen weg, die keinen Kronenrand heben (nur ohne L) }
 */
function sichtsuche({ ringe, w, hMax, rMax, L, ort, eigene, andere = null, nr = -1, blick = null }) {
  const eKopf = eigene?.kopf;
  const eHoch = eigene?.hoch;
  const aKopf = andere?.kopf;
  const aHoch = andere?.hoch;
  const von = andere?.von;
  const sek = annahme('sa-raster-licht').richtungen;
  const RAND = 1 - 1e-9; // Vorauswahl nur, wo der Abstand sicher reicht; sonst entscheidet die genaue Rechnung
  const steil = new Float64Array(sek);
  const mitten = Float64Array.from({ length: sek }, (_, i) => ((i + 0.5) * 2 * Math.PI) / sek);
  // Vorauswahl ohne Winkelrechnung: Bei acht Richtungen trifft ein Baum mit Krone unter 0,9 seines Abstands höchstens
  // die eigene Richtung und ihre beiden Nachbarn; ringsum ist die flachste dieser drei.
  const ringsum = sek === 8 ? new Float64Array(8) : null;
  const anteil = () => {
    let summe = 0;
    for (let i = 0; i < sek; i++) summe += 1 / (1 + steil[i] * steil[i]);
    return summe / sek;
  };
  // Untergrenze der Kronenränder je Richtung aus der Vorprüfung; ein Baum darunter hebt keinen
  const vor = new Float64Array(sek);
  const mindest = (i) => (steil[i] > vor[i] ? steil[i] : vor[i]);
  let flachste = 0;
  const merke = () => {
    flachste = mindest(0);
    for (let i = 1; i < sek; i++) flachste = Math.min(flachste, mindest(i));
    if (ringsum) for (let i = 0; i < 8; i++) ringsum[i] = Math.min(mindest((i + 7) % 8), mindest(i), mindest((i + 1) % 8));
  };
  /**
   * Rasche Vorprüfung der nächsten drei Ringe ohne Winkelrechnung: Jeder Baum verdeckt mindestens das Achtel, in dem
   * er steht. Reicht das schon für eine Sicht unter „genug“, liegt auch der genaue Wert darunter.
   */
  let weit = 0; // Entfernung des fernsten Baums, auf den sich die Vorprüfung stützt
  const sicherZu = (zx, zy, x, y, genug) => {
    steil.fill(0);
    weit = 0;
    for (let k = 0; k < Math.min(ringe.length, 3); k++) {
      const ring = ringe[k];
      for (let v = 0; v < ring.length; v += 2) {
        const f = ort(zx + ring[v], zy + ring[v + 1]);
        for (let teil = andere ? 0 : 1; teil < (eigene ? 2 : 1); teil++) {
          const { daten, naechster } = teil ? eigene : andere;
          for (let b = teil ? eKopf[f] : aKopf[f]; b >= 0; b = naechster[b]) {
            if (!teil && von[b] === nr) continue;
            const q = 5 * b;
            let dx = daten[q + 1] - x;
            let dy = daten[q + 2] - y;
            if (L) {
              dx -= L * Math.round(dx / L);
              dy -= L * Math.round(dy / L);
            }
            const d = Math.sqrt(dx * dx + dy * dy);
            const frei = d - daten[q + 4];
            if (frei < -1e-9) {
              weit = d;
              return true;
            }
            if (frei < 1e-9) continue; // Kronenrand genau über der Zellmitte: entscheidet die genaue Rechnung
            // Auf der Grenze zweier Achtel entscheidet die Rundung, welches der Baum verdeckt: auch das nur genau
            const [ax, ay] = [Math.abs(dx), Math.abs(dy)];
            if (ax < 1e-9 * d || ay < 1e-9 * d || Math.abs(ax - ay) < 1e-9 * d) continue;
            const i = achtel(dx, dy);
            if (daten[q + 3] > steil[i] * frei) {
              steil[i] = daten[q + 3] / frei;
              if (d > weit) weit = d;
            }
          }
        }
      }
      if (k > 0 && anteil() < genug * RAND) return true;
    }
    return false;
  };
  /** Entfernung, aus der ohne genaue Rechnung schon „unter genug“ folgte; NaN, wenn genau gerechnet wurde. */
  const weite = () => weit;
  // vorab: Vorprüfung versuchen; bei schon lichten Zellen führt sie fast nie zum Ziel
  const sicht = (zx, zy, x, y, genug = 0, vorab = true) => {
    weit = NaN;
    vor.fill(0);
    if (vorab && sek === 8) {
      if (sicherZu(zx, zy, x, y, genug)) return 0;
      weit = NaN;
      for (let i = 0; i < 8; i++) vor[i] = steil[i] * RAND;
    }
    steil.fill(0);
    merke();
    for (let k = 0; k < ringe.length; k++) {
      const nah = (k - 0.5) * w - rMax;
      if (nah > 0 && hMax <= flachste * nah * RAND) break;
      if (genug && flachste > 0 && anteil() < genug) break; // weitere Bäume könnten die Sicht nur verringern
      const ring = ringe[k];
      for (let v = 0; v < ring.length; v += 2) {
        const f = ort(zx + ring[v], zy + ring[v + 1]);
        const hZelle = !eigene || (andere && aHoch[f] > eHoch[f]) ? aHoch[f] : eHoch[f];
        if (hZelle === 0) continue;
        if (blick && ringsum && hZelle <= ringsum[blick.achtel[k][v / 2]] * blick.nah[k][v / 2] * RAND) continue;
        for (let teil = andere ? 0 : 1; teil < (eigene ? 2 : 1); teil++) {
          const { daten, naechster } = teil ? eigene : andere;
          for (let b = teil ? eKopf[f] : aKopf[f]; b >= 0; b = naechster[b]) {
            if (!teil && von[b] === nr) continue;
            const q = 5 * b;
            let dx = daten[q + 1] - x;
            let dy = daten[q + 2] - y;
            if (L) {
              dx -= L * Math.round(dx / L);
              dy -= L * Math.round(dy / L);
            }
            const h = daten[q + 3];
            const r = daten[q + 4];
            const grob = Math.sqrt(dx * dx + dy * dy) - r;
            if (grob > 1e-6 && h <= flachste * grob * RAND) continue;
            if (ringsum && grob > 0.12 * r && h <= ringsum[achtel(dx, dy)] * grob * RAND) continue;
            const d = Math.hypot(dx, dy);
            if (d <= r) return 0;
            const s = h / (d - r);
            if (s <= flachste) continue;
            const richtung = Math.atan2(dy, dx) + Math.PI;
            const halb = Math.max(Math.asin(r / d), Math.PI / sek);
            for (let i = 0; i < sek; i++) {
              let dw = Math.abs(richtung - mitten[i]);
              if (dw > Math.PI) dw = 2 * Math.PI - dw;
              if (dw <= halb && s > steil[i]) steil[i] = s;
            }
            merke();
          }
        }
      }
    }
    return anteil();
  };
  return { sicht, weite };
}

/**
 * Je Versatz der kleinste Abstand, den ein Kronenrand dort zur Zellmitte haben kann, und die Achtelrichtung. Abstand 0,
 * wo Bäume der Zelle mehr als diese Richtung und ihre beiden Nachbarn treffen könnten: Dann zählt jeder Baum einzeln.
 */
function blickwinkel(ringe, w, rMax) {
  const halb = (w * Math.SQRT2) / 2 + 1e-6;
  const paare = (ring, f) => Array.from({ length: ring.length / 2 }, (_, i) => f(ring[2 * i], ring[2 * i + 1]));
  return {
    achtel: ringe.map((ring) => Uint8Array.from(paare(ring, achtel))),
    nah: ringe.map((ring) => Float64Array.from(paare(ring, (dx, dy) => {
      const d = Math.hypot(dx, dy) * w;
      const nah = d - halb - rMax;
      if (!(nah > 0)) return 0;
      const breite = Math.asin(halb / d) + Math.max(Math.asin(rMax / (d - halb)), Math.PI / 8);
      return breite < Math.PI / 4 ? nah : 0;
    }))),
  };
}

/** Versätze einer gleichen Fortsetzung über n Zellen, nach Ringen; jede Zelle genau einmal. */
function ringePeriodisch(n) {
  const ringe = [];
  for (let dy = -Math.floor((n - 1) / 2); dy <= Math.floor(n / 2); dy++) {
    for (let dx = -Math.floor((n - 1) / 2); dx <= Math.floor(n / 2); dx++) (ringe[Math.max(Math.abs(dx), Math.abs(dy))] ??= []).push(dx, dy);
  }
  return ringe;
}

/** Versätze im Umkreis von m Zellen, nach Ringen. */
function ringeUmkreis(m) {
  const ringe = [];
  for (let dy = -m; dy <= m; dy++) {
    for (let dx = -m; dx <= m; dx++) if (dx * dx + dy * dy <= m * m) (ringe[Math.max(Math.abs(dx), Math.abs(dy))] ??= []).push(dx, dy);
  }
  return ringe;
}

let umkreis = null; // zuletzt benutzter Umkreis; er hängt nur von Zellweite, Reichweite und Kronengröße ab
function umkreisFuer(m, w, rMax) {
  const r = Math.ceil(rMax * 2) / 2; // aufgerundet, damit er für viele Bestände gilt
  if (umkreis?.m !== m || umkreis.w !== w || umkreis.r !== r) {
    const ringe = ringeUmkreis(m);
    umkreis = { m, w, r, ringe, blick: blickwinkel(ringe, w, r) };
  }
  return umkreis;
}

/**
 * Himmelssicht aller Zellen der quadratisch gedachten Fläche, zeilenweise; der Bestand setzt sich über den Rand fort.
 * genug(i): Unter diesem Maß ist der Wert der Zelle i nur als „kleiner“ zu lesen (ohne Angabe immer genau).
 */
export function sichtkarte(bestand, n, genug = () => 0) {
  const L = seitenlaenge(bestand);
  const hMin = annahme('sa-raster-licht').schirmhoehe_m;
  const w = L / n;
  const zelle = (v) => Math.min(n - 1, Math.max(0, Math.floor(v / w)));
  const { daten, ende, hMax, rMax } = schirmbaeume(bestand.baeume, hMin, kronenradien());
  const eigene = { daten, naechster: new Int32Array(ende / 5), kopf: new Int32Array(n * n).fill(-1), hoch: new Float64Array(n * n) };
  for (let t = 0; t < ende / 5; t++) {
    const f = zelle(daten[5 * t + 2]) * n + zelle(daten[5 * t + 1]);
    eigene.naechster[t] = eigene.kopf[f];
    eigene.kopf[f] = t;
    eigene.hoch[f] = Math.max(eigene.hoch[f], daten[5 * t + 3]);
  }
  const { sicht } = sichtsuche({ ringe: ringePeriodisch(n), w, hMax, rMax, L, eigene, ort: (zx, zy) => ((zy + n) % n) * n + ((zx + n) % n) });
  const karte = new Array(n * n);
  for (let i = 0; i < n * n; i++) karte[i] = sicht(i % n, Math.floor(i / n), (((i % n) + 0.5) * L) / n, ((Math.floor(i / n) + 0.5) * L) / n, genug(i));
  return karte;
}

/**
 * Himmelssicht der Zellen eines Umrisses als Feld nach Zellindex. Schatten werfen die eigenen Bäume und die
 * der Umgebung (baumumgebung) bis zur Reichweite; was dahinter oder außerhalb der Karte steht, ist nicht bekannt und
 * gilt als offen. Mit periode setzt sich das Gebiet gleich fort (sa-raster-umriss).
 */
function sichtkarteUmriss(bestand, umgebung, genug) {
  const u = bestand.umriss;
  const nr = umgebung?.nummer.get(bestand);
  const nachbarn = u.karte != null ? umgebung?.karten.get(u.karte) : null;
  if (nachbarn && nr === undefined) throw new Error('Kern: Die Umgebung (baumumgebung) muss den Bestand selbst enthalten');
  const k = nachbarn ?? feld([u]);
  const { n, m, breite, hoehe } = k;
  const hMin = annahme('sa-raster-licht').schirmhoehe_m;
  // Meist stehen die eigenen Bäume noch so da wie beim Bau der Umgebung; dann genügt deren Liste
  const stand = nachbarn?.stand.get(nr);
  const unveraendert = stand && sindGleich(stand, bestand.baeume, hMin, kronenradien());
  const jetzt = unveraendert ? stand : schirmbaeume(bestand.baeume, hMin, kronenradien());
  const hMax = Math.max(k.hMax, jetzt.hMax);
  const rMax = Math.max(k.rMax, jetzt.rMax);
  // Ein Feld für alle Bestände einer Karte: Es gilt bis zum nächsten Blick, gelesen werden nur die eigenen Zellen
  const karte = (k.karte ??= new Float64Array(u.spalten * hoehe));
  const merker = n ? null : pruefeMerker(u, k, jetzt);
  const suchzellen = []; // Zellen ohne gültigen Merker
  for (let q = 0; q < u.zellen.length; q++) {
    const i = u.zellen[q];
    if (merker && merker.mass[merker.platz[q]] <= genug(i)) karte[i] = 0;
    else suchzellen.push(i);
  }
  if (!suchzellen.length) return karte;
  sortiereEin(k, u);
  // Sonst zählen die eigenen Bäume, wie der Bestand sie jetzt führt, nicht wie sie in der Umgebung stehen
  let eigene = null;
  if (!unveraendert) {
    eigene = { daten: jetzt.daten, naechster: new Int32Array(jetzt.ende / 5), kopf: k.eigenKopf, hoch: k.eigenHoch };
    reiheEin(k, u, jetzt.daten, 0, jetzt.ende / 5, eigene.kopf, eigene.naechster, eigene.hoch);
  }
  const suche = { w: u.seite, hMax, rMax, eigene, andere: nachbarn ? k : null, nr: unveraendert ? -1 : nr };
  let suchen;
  if (n) suchen = sichtsuche({ ...suche, ringe: ringePeriodisch(n), L: u.periode, ort: (zx, zy) => mod(zy, n) * n + mod(zx, n) });
  else {
    const { ringe, blick } = umkreisFuer(m - 1, u.seite, rMax);
    suchen = sichtsuche({ ...suche, ringe, blick, L: 0, ort: (zx, zy) => (zy + m) * breite + zx + m });
  }
  const { sicht, weite } = suchen;
  const { offen } = annahme('sa-raster-oeffnung');
  for (const i of suchzellen) {
    const zx = i % u.spalten;
    const zy = Math.floor(i / u.spalten);
    const mass = genug(i);
    karte[i] = sicht(zx, zy, u.x0 + (zx + 0.5) * u.seite, u.y0 + (zy + 0.5) * u.seite, mass, mass >= offen);
    if (merker && weite() >= 0) {
      const z = (zy - merker.sy) * merker.bx + zx - merker.sx;
      merker.mass[z] = mass;
      merker.weit[z] = weite();
      if (weite() > merker.weiteste) merker.weiteste = weite();
    }
  }
  if (eigene) {
    // Nur die benutzten Fächer leeren
    for (let t = 0; t < jetzt.ende / 5; t++) {
      const f = fach(k, u, jetzt.daten, t);
      k.eigenKopf[f] = -1;
      k.eigenHoch[f] = 0;
    }
  }
  return karte;
}

/**
 * Himmelssicht je Zelle, so genau wie nötig: Wo weder ein Flecken noch eine bekannte Lichtung steht, zählt nur, ob die
 * Schwelle zum Öffnen erreicht ist; sonst auch die zum Schließen. Werte darüber sind immer genau.
 */
function sichtJeZelle(bestand, R, umgebung) {
  const { offen, geschlossen } = annahme('sa-raster-oeffnung');
  const belegt = new Set(R.flecken.flatMap((f) => f.zellen));
  const genug = (i) => (belegt.has(i) || R.alt[i] != null ? geschlossen : offen);
  return bestand.umriss ? sichtkarteUmriss(bestand, umgebung, genug) : sichtkarte(bestand, R.zellen, genug);
}

function merkeVorbestand(bestand, R, kon = null, ho = null) {
  if (!bestand.baeume.length) return;
  const h = ho ?? oberhoehe(bestand.baeume);
  // Der Vorbestand ist der letzte Schirm, der Samen tragen konnte; junger Nachwuchs ersetzt ihn nicht.
  if (R.vorbestand && h < annahme('sa-raster-vorausverjuengung').oberhoehe_m) return;
  R.vorbestand = { anteile: (kon ?? konkurrenz(bestand.baeume)).anteile, oberhoehe: h };
}

/**
 * Legt das Raster an (einmal, am besten beim Laden, jedenfalls vor dem ersten Eingriff). Schon vorhandene lichte Stellen
 * gelten als bekannt und lösen keine Verjüngungswelle aus. Ein Bestand ohne Bäume, der nicht aus der Sukzession einer
 * Offenfläche stammt, gilt als seit bestand.letzteNutzung geräumt.
 * @param {object} [umgebung] Bäume der Nachbarbestände (baumumgebung), nur mit Umriss
 * @returns {object|null} bestand.verjuengungsraster oder null, wenn die Bäume keine brauchbare Lage haben
 */
export function legeVerjuengungsrasterAn(bestand, umgebung = null) {
  const da = bestand.verjuengungsraster;
  if (da && !!da.umriss === !!bestand.umriss) return da;
  if (!lageBekannt(bestand)) return null;
  const n = bestand.umriss ? null : jeSeite(bestand);
  const R = { zellen: n, ...(bestand.umriss ? { umriss: true } : {}), vorbestand: null, alt: {}, flecken: [], rest: null };
  merkeVorbestand(bestand, R);
  const offen = annahme('sa-raster-oeffnung').offen;
  if (bestand.baeume.length || bestand.sukzession) {
    const karte = sichtJeZelle(bestand, R, umgebung);
    for (const i of gitter(bestand, R).indizes) if (karte[i] >= offen) R.alt[i] = karte[i];
  } else R.geraeumt = (bestand.letzteNutzung ?? bestand.jahr) + 1;
  // Licht unter dem Schirm vor der ersten Öffnung; ohne Umriss wie bisher erst aus dem ersten Schritt
  if (bestand.umriss && bestand.baeume.length) R.lichtSchirm = bodenlicht(konkurrenz(bestand.baeume));
  bestand.verjuengungsraster = R;
  return R;
}

function mische(ziel, nZ, quelle, nQ) {
  for (const a of ARTEN) {
    ziel[a].forEach((z, k) => {
      const q = quelle[a][k];
      const mz = z.n * nZ;
      const mq = q.n * nQ;
      z.alter = mz + mq > 0 ? (mz * z.alter + mq * q.alter) / (mz + mq) : 0;
      z.n = (mz + mq) / (nZ + nQ);
    });
  }
}

/** Flächenmittel aus Rest und Flecken. */
function mittel(bestand, R) {
  const g = gitter(bestand, R);
  const v = leereVerjuengung();
  let n = 0;
  const rest = restFlaeche(g, R);
  if (rest > 0) { mische(v, 0, R.rest, rest); n = rest; }
  for (const f of R.flecken) { const w = g.von(f.zellen); mische(v, n, f.schicht, w); n += w; }
  return v;
}

/**
 * Überträgt Änderungen, die andere Teile an bestand.verjuengung vorgenommen haben (Ausfall, Pflanzung, Stockausschlag):
 * Abgänge treffen Flecken und Rest im selben Verhältnis, Zugänge kommen auf die offenen Flecken (sa-raster-abgleich).
 */
function gleicheAb(bestand, R) {
  if (!R.flecken.length) return;
  const soll = mittel(bestand, R);
  const g = gitter(bestand, R);
  const { alle } = g;
  const offen = offeneFlaeche(g, R);
  for (const a of ARTEN) {
    for (let k = 0; k < HOEHENKLASSEN.length; k++) {
      const ist = bestand.verjuengung[a][k];
      const s = soll[a][k].n;
      const d = ist.n - s;
      if (Math.abs(d) <= 1e-9 * Math.max(1, s)) continue;
      if (d < 0) {
        const f = Math.max(0, ist.n / s);
        for (const t of R.flecken) t.schicht[a][k].n *= f;
        if (R.rest) R.rest[a][k].n *= f;
      } else {
        const alterZu = Math.max(0, (ist.n * ist.alter - s * soll[a][k].alter) / d);
        for (const t of R.flecken) {
          const z = t.schicht[a][k];
          const zu = (d * alle) / offen;
          z.alter = (z.n * z.alter + zu * alterZu) / (z.n + zu);
          z.n += zu;
        }
      }
    }
  }
}

/** Vorausverjüngung je ha beim Öffnen, je Art; ergänzt nur, was die Schicht unter 1,3 m nicht schon führt. */
function ergaenzeVorausverjuengung(schicht, R, standort) {
  const vb = R.vorbestand;
  if (standort.ansamung === 0 || !vb || vb.oberhoehe < annahme('sa-raster-vorausverjuengung').oberhoehe_m) return;
  let nadel = 0;
  for (const a of ARTEN) if (NADEL.has(a)) nadel += vb.anteile[a] || 0;
  const n = nadel > 0.5 ? wert('luecke_vorausverjuengung_nadel') : wert('luecke_vorausverjuengung_laub');
  for (const a of ARTEN) {
    const fehlt = n * (vb.anteile[a] || 0) - schicht[a][0].n - schicht[a][1].n;
    if (fehlt > 0) schicht[a][0].n += fehlt;
  }
}

/** Minderung des Birkenanflugs mit dem Abstand (m) zum nächsten Samenbaum. */
function birkenfaktor(abstand) {
  if (!Number.isFinite(abstand)) return 1; // 'umgebung' ohne Karte: unbekannt, gilt wie ohne Angabe als nah
  if (abstand <= 60) return 1;
  if (abstand <= 120) return wert('luecke_birke_abstand_60_120');
  return abstand <= wert('luecke_birke_reichweite') ? wert('luecke_birke_abstand_ueber_120') : 0;
}

/**
 * Anteil der Birkenansamung auf Zellen einer Karte: Mittel der Abstandsstufe über die Zellen. Was außerhalb des Rahmens
 * aller Umrisse steht, ist unbekannt; dort könnten Birken stehen, also zählt höchstens der Abstand zum Rahmen.
 */
function birkenfaktorAmOrt(birken, u, zellen, von) {
  let summe = 0;
  for (const i of zellen) {
    const x = u.x0 + ((i % u.spalten) + 0.5) * u.seite;
    const y = u.y0 + (Math.floor(i / u.spalten) + 0.5) * u.seite;
    let d = Math.min(x - birken.x0, birken.x1 - x, y - birken.y0, birken.y1 - y);
    for (const [bx, by] of birken.baeume) if (Math.abs(bx - x) < d) d = Math.min(d, Math.hypot(bx - x, by - y));
    summe += birkenfaktor(d) * von([i]);
  }
  return summe / von(zellen);
}

/**
 * Pionierbaumarten auf voller Freifläche: Pflanzen je ha über zehn Jahre und ihr mittlerer Höhenzuwachs (m/a).
 * @param {number} [birkenanteil] Anteil der Birkenansamung statt der Stufe aus standort.samenbaumAbstand.birke
 */
export function pionierAnsamung(standort = {}, samenbaumImBestand = false, birkenanteil = null) {
  const m = standort.hoehenstufe === 'montan' ? '_montan' : '';
  const ab = standort.samenbaumAbstand ?? {};
  const birke = samenbaumImBestand ? 0 : ab.birke ?? 0;
  const eberesche = samenbaumImBestand ? 0 : ab.eberesche ?? 0;
  const n = {
    birke: wert(`luecke_pionier_birke${m}`) * (birkenanteil ?? birkenfaktor(birke)),
    weide: wert(`luecke_pionier_weide${m}`),
    aspe: wert(`luecke_pionier_aspe${m}`),
    eberesche: eberesche <= annahme('sa-raster-pioniere').eberesche_reichweite_m ? wert(`luecke_pionier_vogelbeere${m}`) : 0,
  };
  const summe = n.birke + n.weide + n.aspe + n.eberesche;
  const schnell = wert('luecke_hoehenzuwachs_ahorn_weide_aspe');
  const z = ((summe - n.eberesche) * schnell + n.eberesche * wert('luecke_hoehenzuwachs_vogelbeere')) / summe / 100;
  return { arten: n, summe, zuwachs: z };
}

/**
 * Anteil der Ansamung einer Art, der unter Brombeere ankommt: exp(−k(t) · Deckung(t)), t Jahre nach der Öffnung
 * (sa-raster-adlerfarn). deckung ist die Deckung (0–1) ab dem fünften Jahr; bis dahin wächst sie wie im Versuch zu.
 */
export function brombeerfaktor(art, deckung, t) {
  if (!(deckung > 0) || !annahme('sa-raster-adlerfarn').brombeere_arten.includes(art)) return 1;
  const w = Math.max(0, Math.min(1, (t - 1) / 4));
  const zuwachs = wert('luecke_brombeere_deckung_j1') / wert('luecke_brombeere_deckung_j5');
  const k = wert('luecke_brombeere_dichte_frueh') + (wert('luecke_brombeere_dichte_spaet') - wert('luecke_brombeere_dichte_frueh')) * w;
  return Math.exp(k * Math.min(1, deckung) * (zuwachs + (1 - zuwachs) * w));
}

/** Anteil der Zehnjahressumme, der im Jahr t nach der Öffnung bei diesem Licht (%) 0,1 m Höhe erreicht (sa-raster-ansamung). */
export function ansamungsgang(t, licht = 100) {
  if (t < 2 || t > 10) return 0;
  // Auf der Freifläche kommt der größte Teil früh, im Schatten verteilt er sich gleichmäßig auf die neun Jahre
  const frueh = 1 / 3 + (wert('luecke_ansamung_anteil_jahr1_4') / 100 - 1 / 3) * (licht / 100);
  return t <= 4 ? frueh / 3 : (1 - frueh) / 6;
}

function schliesse(bestand, R, zellen) {
  // Zellen eines Fleckens kehren mit ihrer Schicht in den Rest zurück.
  const g = gitter(bestand, R);
  for (const f of R.flecken) {
    const zu = f.zellen.filter((i) => zellen.has(i));
    if (!zu.length) continue;
    const rest = restFlaeche(g, R);
    if (!R.rest) R.rest = leereVerjuengung();
    mische(R.rest, rest, f.schicht, g.von(zu));
    f.zellen = f.zellen.filter((i) => !zellen.has(i));
  }
  R.flecken = R.flecken.filter((f) => f.zellen.length);
}

/** Öffnet und schließt Zellen nach dem jetzigen Kronendach; liefert die Himmelssicht je Zelle. */
function aktualisiere(bestand, R, jahr, vorlicht, umgebung) {
  const { offen, geschlossen, zuwachs_alt: mehr, lichtstufen } = annahme('sa-raster-oeffnung');
  const karte = sichtJeZelle(bestand, R, umgebung);
  gleicheAb(bestand, R);
  const { indizes } = gitter(bestand, R);
  if (R.flecken.length) schliesse(bestand, R, new Set(R.flecken.flatMap((f) => f.zellen).filter((i) => karte[i] < geschlossen)));
  const belegt = new Set(R.flecken.flatMap((f) => f.zellen));
  const seit = R.geraeumt ?? jahr;
  delete R.geraeumt;
  const neu = new Map();
  for (const i of indizes) {
    const v = karte[i];
    if (R.alt[i] != null) {
      if (v < geschlossen) delete R.alt[i];
      else if (v < R.alt[i] + mehr) continue;
      else delete R.alt[i];
    }
    if (belegt.has(i) || v < offen) continue;
    const stufe = lichtstufen.filter((s) => v >= s).length;
    if (!neu.has(stufe)) neu.set(stufe, []);
    neu.get(stufe).push(i);
  }
  if (neu.size) {
    const rest = R.rest ?? kopie(bestand.verjuengung);
    for (const [stufe, zellen] of [...neu].sort((a, b) => a[0] - b[0])) {
      const schicht = kopie(rest);
      ergaenzeVorausverjuengung(schicht, R, bestand.standort);
      R.flecken.push({ seit, stufe, zellen, vorlicht, licht: null, schicht, speicher: {} });
    }
    R.rest = rest;
  }
  if (!R.flecken.length) R.rest = null;
  else if (R.flecken.reduce((s, f) => s + f.zellen.length, 0) === (bestand.umriss?.zellen.length ?? R.zellen * R.zellen)) R.rest = null;
  return karte;
}

/**
 * Bringt das Raster auf den Stand des jetzigen Kronendachs, ohne ein Jahr zu rechnen: Frisch entstandene Öffnungen
 * erhalten ihre Zellen und ihre Vorausverjüngung, bestand.verjuengung wird das neue Flächenmittel. Vor einer Pflanzung
 * oder Saat im selben Jahr aufrufen, sonst verteilen sich die Pflanzen auf den ganzen Bestand statt auf die Öffnung.
 * Mehrfacher Aufruf ohne Änderung am Bestand ändert nichts.
 * @param {number} jahr Kalenderjahr des nächsten Schritts
 * @param {object} [umgebung] Bäume der Nachbarbestände (baumumgebung), nur mit Umriss
 * @returns {object|null} bestand.verjuengungsraster oder null ohne brauchbare Lage der Bäume
 */
export function oeffneVerjuengungsraster(bestand, jahr, umgebung = null) {
  if (!lageBekannt(bestand)) return null;
  const R = legeVerjuengungsrasterAn(bestand, umgebung);
  aktualisiere(bestand, R, jahr, R.lichtSchirm ?? bodenlicht(konkurrenz(bestand.baeume)), umgebung);
  if (R.flecken.length) bestand.verjuengung = mittel(bestand, R);
  return R;
}

/** Offene Flecken, in denen eine Kultur steht: gepflanzt bei offenem Raster und seitdem nicht geschlossen; sonst []. */
const kulturflecken = (R, k) => (k.oeffnung ? R.flecken.filter((f) => f.seit <= k.jahr) : []);

/**
 * Wie kulturMischung(), aber am Ort: Dichte der Kultur auf der Teilfläche und Überleben bei ihrem Licht
 * (sa-raster-kultur). flecken null = übrige Fläche.
 */
function mischungAmOrt(bestand, R, flecken, schicht, licht, jahr) {
  if (!bestand.kulturen?.length) return null;
  const g = gitter(bestand, R);
  const kulturen = bestand.kulturen.map((k) => {
    const orte = kulturflecken(R, k);
    if (!orte.length) return k;
    const zellen = orte.reduce((s, f) => s + g.von(f.zellen), 0);
    return { ...k, nJeHa: orte.includes(flecken) ? (k.nJeHa * g.alle) / zellen : 0 };
  });
  return kulturMischung({ kulturen, verjuengung: schicht }, jahr, (a) => sterberate(a, licht));
}

/** Zelle eines Baums; mit Umriss bei Lagen neben den eigenen Zellen die nächste eigene. */
export function zelleVon(bestand, x, y) {
  if (bestand.umriss) {
    const u = bestand.umriss;
    const d = umrissDaten(u);
    const [zx, zy] = [Math.floor((x - u.x0) / u.seite), Math.floor((y - u.y0) / u.seite)];
    const i = zy * u.spalten + zx;
    if (zx >= 0 && zx < u.spalten && zy >= 0 && d.gewicht.has(i)) return i;
    const f = `${zx} ${zy}`;
    if (!d.naechste.has(f)) {
      const abstand = (j) => ((j % u.spalten) - zx) ** 2 + (Math.floor(j / u.spalten) - zy) ** 2;
      d.naechste.set(f, u.zellen.reduce((a, j) => (abstand(j) < abstand(a) ? j : a)));
    }
    return d.naechste.get(f);
  }
  const n = bestand.verjuengungsraster?.zellen ?? jeSeite(bestand);
  const L = seitenlaenge(bestand);
  const g = (w) => Math.min(n - 1, Math.max(0, Math.floor((w / L) * n)));
  return g(y) * n + g(x);
}

/**
 * Ein Jahr Verjüngung mit Raster. Gibt null zurück, solange der Bestand keine offene Stelle hat (dann rechnet der Schritt wie
 * ohne Raster), sonst { teile, kulturRate }: teile sind die Einwuchsflüsse je Flecken und Rest [{ fluss, flaeche (ha), zellen,
 * speicher }], kulturRate(art, kultur) die Sterberate beim Licht am Ort der Kultur (null: Rate des Bestandesmittels).
 * @param {object} o { jahr, wild, wildOeffnung (in offenen Flecken, sonst wild; Wert oder Funktion, die ihn bei Bedarf liefert), extra, dichte, umgebung } wie im Jahresschritt; konkurrenz und oberhoehe der jetzigen
 *   Bäume, wenn der Schritt sie schon kennt
 */
export function rasterJahr(bestand, o) {
  if (!lageBekannt(bestand)) {
    // Ohne Ort gilt wieder das Flächenmittel, das bestand.verjuengung schon führt.
    delete bestand.verjuengungsraster;
    return null;
  }
  const R = legeVerjuengungsrasterAn(bestand, o.umgebung);
  const ganz = o.konkurrenz ?? konkurrenz(bestand.baeume);
  const karte = aktualisiere(bestand, R, o.jahr, R.lichtSchirm ?? bodenlicht(ganz), o.umgebung);
  merkeVorbestand(bestand, R, ganz, o.oberhoehe);
  if (!R.flecken.length) {
    R.lichtSchirm = bodenlicht(ganz);
    return null;
  }
  const F = bestand.flaeche;
  const g = gitter(bestand, R);
  const { alle } = g;
  const je = new Map();
  for (const b of bestand.baeume) {
    const i = zelleVon(bestand, b.x, b.y);
    const liste = je.get(i);
    if (liste) liste.push(b);
    else je.set(i, [b]);
  }
  const auswahl = (zellen, unter = Infinity) => {
    const liste = [];
    for (const i of zellen) for (const b of je.get(i) ?? []) if (b.hoehe < unter) liste.push(b);
    const kon = grundflaeche(liste);
    kon.G *= (alle / g.von(zellen)) * o.dichte;
    return kon;
  };
  const erg = [];
  const st = bestand.standort;
  const belegt = new Set(R.flecken.flatMap((f) => f.zellen));
  const restZellen = g.indizes.filter((i) => !belegt.has(i));
  const vorAnteile = R.vorbestand?.anteile ?? {};
  const { kultur: _, ...allgemein } = o.extra ?? {};
  const extraFuer = (flecken, schicht, licht) => {
    const kultur = mischungAmOrt(bestand, R, flecken, schicht, licht, o.jahr);
    return kultur ? { ...allgemein, kultur } : allgemein;
  };

  // Rest: wie bisher, mit dem Licht unter dem verbliebenen Schirm
  let lichtRest = null;
  if (restZellen.length) {
    const kon = auswahl(restZellen);
    lichtRest = bodenlicht(kon);
    // Überwiegen die Öffnungen, sagen die Randzellen eines Umrisses nichts über den Schirm ringsum (sa-raster-umriss)
    if (bestand.umriss && g.von(restZellen) < alle / 2) lichtRest = Math.min(lichtRest, R.lichtSchirm ?? lichtRest);
    R.lichtSchirm = lichtRest;
    const anteile = ansamungsanteile(Object.keys(kon.anteile).length ? kon.anteile : vorAnteile, st.ansamungHintergrund);
    erg.push({
      fluss: verjuengungsJahr(R.rest, lichtRest, anteile, ansamungsrate(st) / o.dichte, o.wild, extraFuer(null, R.rest, lichtRest)),
      flaeche: (F * g.von(restZellen)) / alle, zellen: restZellen, speicher: bestand.einwuchsSpeicher,
    });
  }

  // Flecken
  const hMin = annahme('sa-raster-licht').schirmhoehe_m;
  const samenbaum = bestand.baeume.some((b) => b.art === 'aln' && b.hoehe >= hMin) || (vorAnteile.aln || 0) > 0;
  const birken = !samenbaum && st.samenbaumAbstand?.birke === 'umgebung' && bestand.umriss?.karte != null ? o.umgebung?.birken?.get(bestand.umriss.karte) : null;
  const pioniereUeberall = pionierAnsamung(st, samenbaum);
  const farn = (st.adlerfarnDeckung ?? 0) > 0.5 ? wert('luecke_adlerfarn_dichte_ueber_50') / wert('luecke_adlerfarn_dichte_unter_50') : 1;
  const summeP0 = pionierAnsamung({ hoehenstufe: 'submontan' }).summe;
  const schluss = wert('luecke_ansamung_10j') - summeP0;
  const misch = ansamungsanteile(vorAnteile, st.ansamungHintergrund);
  const ohnePionier = 1 - misch.aln;
  const lag = wert('luecke_verzoegerung_hoehenreaktion');
  const z = {
    buche: wert('luecke_hoehenzuwachs_buche') / 100,
    eiche: wert('luecke_hoehenzuwachs_eiche') / 100,
    fichte: wert('luecke_hoehenzuwachs_fichte_tanne') / 100,
    tanne: wert('luecke_hoehenzuwachs_fichte_tanne') / 100,
    alh: wert('luecke_hoehenzuwachs_ahorn_weide_aspe') / 100,
    aln: pioniereUeberall.zuwachs,
  };
  const { ab_m: mindestAb, faktor: mittelFaktor } = annahme('sa-raster-hoehenzuwachs');
  const wildOffen = (typeof o.wildOeffnung === 'function' ? o.wildOeffnung() : o.wildOeffnung) ?? o.wild;
  for (const f of R.flecken) {
    const t = o.jahr - f.seit + 1;
    const v = f.zellen.reduce((s, i) => s + karte[i] * g.gewicht(i), 0) / g.von(f.zellen);
    // Himmelslicht der Lücke + Schirmlicht; darin Schatten der eingewachsenen Bäume unter der Schirmhöhe
    const oben = 100 * v + (1 - v) * (lichtRest ?? f.vorlicht);
    f.licht = (oben * bodenlicht(auswahl(f.zellen, hMin))) / 100;
    const gang = st.ansamung === 0 ? 0 : ansamungsgang(t, f.licht) * farn;
    const pioniere = birken ? pionierAnsamung(st, false, birkenfaktorAmOrt(birken, bestand.umriss, f.zellen, g.von)) : pioniereUeberall;
    z.aln = pioniere.zuwachs;
    const rate = {};
    for (const a of ARTEN) {
      rate[a] = t >= 2 && t <= 10
        ? (a === 'aln' ? (pioniere.summe * f.licht) / 100 : ohnePionier > 0 ? (schluss * misch[a]) / ohnePionier : 0) * gang * brombeerfaktor(a, st.brombeerDeckung, t)
        : ansamungsrate(st) * misch[a];
    }
    // Höhenreaktion mit Verzögerung: bis lag Jahre nach der Öffnung wirkt noch das frühere Licht
    const reaktion = Math.max(0, Math.min(1, t - lag));
    const hLicht = f.vorlicht + (f.licht - f.vorlicht) * reaktion;
    const freiland = Object.fromEntries(Object.entries(z).map(([a, w]) => [a, (w * (a === 'aln' ? 1 : mittelFaktor) * f.licht * reaktion) / 100]));
    erg.push({
      fluss: verjuengungsJahr(f.schicht, f.licht, rate, 1 / o.dichte, wildOffen, { ...extraFuer(f, f.schicht, f.licht), lichtHoehe: hLicht, mindestzuwachs: freiland, mindestAb }),
      flaeche: (F * g.von(f.zellen)) / alle, zellen: f.zellen, speicher: f.speicher,
    });
  }
  bestand.verjuengung = mittel(bestand, R);
  const kulturRate = (art, k) => {
    const orte = kulturflecken(R, k);
    if (!orte.length) return null;
    const n = orte.reduce((s, f) => s + g.von(f.zellen), 0);
    return sterberate(art, orte.reduce((s, f) => s + f.licht * g.von(f.zellen), 0) / n);
  };
  return { teile: erg, kulturRate };
}

/**
 * Zufällige Lage in einer der Zellen (null: im ganzen Umriss). Mit Umriss sind es genau zwei Ziehungen wie ohne Raster,
 * und jede Zelle kommt nach ihrer Fläche dran.
 */
export function lageInZellen(bestand, zellen, zufall) {
  if (bestand.umriss) {
    const u = bestand.umriss;
    const d = umrissDaten(u);
    const wahl = zellen ?? u.zellen;
    let rest = zufall() * wahl.reduce((s, i) => s + d.gewicht.get(i), 0);
    let k = 0;
    while (k < wahl.length - 1 && rest >= d.gewicht.get(wahl[k])) rest -= d.gewicht.get(wahl[k++]);
    const i = wahl[k];
    return { x: u.x0 + ((i % u.spalten) + Math.min(1, rest / d.gewicht.get(i))) * u.seite, y: u.y0 + (Math.floor(i / u.spalten) + zufall()) * u.seite };
  }
  const n = bestand.verjuengungsraster.zellen;
  const s = seitenlaenge(bestand) / n;
  const i = zellen[Math.floor(zufall() * zellen.length)];
  return { x: ((i % n) + zufall()) * s, y: (Math.floor(i / n) + zufall()) * s };
}

/** Pflanzen je ha und mittlere Höhe einer Schicht (Klassenmitten). */
function beschreibe(schicht) {
  const arten = {};
  const klassen = HOEHENKLASSEN.map(() => 0);
  let n = 0;
  let h = 0;
  for (const a of ARTEN) {
    let na = 0;
    let ha = 0;
    schicht[a].forEach((k, i) => {
      const [lo, hi] = HOEHENKLASSEN[i];
      const m = (lo + (hi ?? H_SCHWELLE)) / 2;
      na += k.n;
      ha += k.n * m;
      klassen[i] += k.n;
    });
    if (na > 0) arten[a] = { n: na, hoehe: ha / na, klassen: schicht[a].map((k) => k.n) };
    n += na;
    h += ha;
  }
  return { n, hoehe: n > 0 ? h / n : null, arten, klassen };
}

/**
 * Verjüngung am Ort für die Anzeige. Ohne Raster oder ohne Öffnung hat die Liste genau einen Eintrag (ganze Fläche).
 * @returns {{ zellenJeSeite: number, seite: number, teile: { offen: boolean, seit: number|null, jahre: number, licht: number|null,
 *   flaeche: number, zellen: number[]|null, n: number, hoehe: number|null, arten: object, klassen: number[] }[] }}
 *   zellen: Index zeilenweise (x = Index mod zellenJeSeite); n in Pflanzen je ha der Teilfläche ab 0,1 m Höhe;
 *   hoehe in m als Mittel der Klassenmitten; zellen null heißt: überall sonst. Mit Umriss zählt zellenJeSeite die Spalten
 *   des gemeinsamen Gitters, und ursprung { x, y } ist seine Ecke.
 */
export function verjuengungAmOrt(bestand) {
  const R = bestand.verjuengungsraster;
  const u = bestand.umriss;
  const n = u ? u.spalten : R?.zellen ?? jeSeite(bestand);
  const kopf = u ? { zellenJeSeite: n, seite: u.seite, ursprung: { x: u.x0, y: u.y0 } } : { zellenJeSeite: n, seite: seitenlaenge(bestand) / n };
  if (!R?.flecken.length || !!R.umriss !== !!u) {
    return { ...kopf, teile: [{ offen: false, seit: null, jahre: 0, licht: null, flaeche: bestand.flaeche, zellen: null, ...beschreibe(bestand.verjuengung) }] };
  }
  const g = gitter(bestand, R);
  const teile = R.flecken.map((f) => ({
    offen: true, seit: f.seit, jahre: Math.max(0, bestand.jahr - f.seit + 1), licht: f.licht,
    flaeche: (bestand.flaeche * g.von(f.zellen)) / g.alle, zellen: [...f.zellen], ...beschreibe(f.schicht),
  }));
  if (R.rest && restFlaeche(g, R) > 0) {
    teile.push({ offen: false, seit: null, jahre: 0, licht: R.lichtSchirm ?? null, flaeche: bestand.flaeche * (1 - offeneFlaeche(g, R) / g.alle), zellen: null, ...beschreibe(R.rest) });
  }
  return { ...kopf, teile };
}

/**
 * Pflanzen eines Teils aus verjuengungAmOrt ab einer Zählschwelle (m), wie sie Aufnahmen verwenden (meist 0,2 oder 0,5).
 * Innerhalb einer Höhenklasse gelten die Pflanzen als gleichmäßig verteilt.
 * @param {string[]} [arten] nur diese Arten
 * @returns {{ n: number, hoehe: number|null }} Pflanzen je ha und ihre mittlere Höhe
 */
export function pflanzenAb(teil, schwelle, arten = Object.keys(teil.arten)) {
  let n = 0;
  let h = 0;
  for (const a of arten) {
    (teil.arten[a]?.klassen ?? []).forEach((k, i) => {
      const [lo, hiRoh] = HOEHENKLASSEN[i];
      const hi = hiRoh ?? H_SCHWELLE;
      if (schwelle >= hi) return;
      const u = Math.max(lo, schwelle);
      const z = (k * (hi - u)) / (hi - lo);
      n += z;
      h += (z * (u + hi)) / 2;
    });
  }
  return { n, hoehe: n > 0 ? h / n : null };
}

// --- Teilung eines Bestands (teileBestand) ----------------------------------------------------------

/**
 * Teilt Umriss und Raster eines Bestands auf Teilfläche und Rest auf (sa-raster-umriss). Beide behalten die Zellen, Lagen
 * und Flecken des Ausgangsbestands und gehören zu derselben Karte, so dass sie einander beschatten (baumumgebung).
 * Vor der Änderung von Fläche und Bäumen aufrufen.
 * @param {(i: number) => number} anteilInnen Flächenanteil der Zelle i (0..1), der zur Teilfläche gehört
 * @returns {{ teil: object, rest: object }} je { umriss, raster, verjuengung, kulturen }
 */
export function teileRaster(bestand, umriss, anteilInnen) {
  const R = bestand.verjuengungsraster;
  gleicheAb(bestand, R);
  const g = gitter(bestand, R);
  const anteile = new Map(umriss.zellen.map((i) => [i, anteilInnen(i)]));
  const offenVorher = (k) => kulturflecken(R, k).reduce((s, f) => s + g.von(f.zellen), 0) / g.alle;
  const baue = (anteil) => {
    const zellen = [];
    const gewicht = [];
    umriss.zellen.forEach((i, k) => {
      const w = umriss.gewicht[k] * anteil(i);
      if (w > 0) { zellen.push(i); gewicht.push(w); }
    });
    const u = { ...umriss, zellen, gewicht };
    const eigen = umrissDaten(u).gewicht;
    const flecken = R.flecken.map((f) => {
      const z = f.zellen.filter((i) => eigen.has(i));
      const alt = f.zellen.reduce((s, i) => s + umrissDaten(umriss).gewicht.get(i), 0);
      const teil = z.reduce((s, i) => s + eigen.get(i), 0) / alt;
      return { ...f, zellen: z, schicht: kopie(f.schicht), speicher: Object.fromEntries(Object.entries(f.speicher).map(([a, n]) => [a, n * teil])) };
    }).filter((f) => f.zellen.length);
    const raster = {
      ...R, zellen: null, umriss: true, alt: Object.fromEntries(Object.entries(R.alt).filter(([i]) => eigen.has(+i))), flecken,
      rest: flecken.length ? kopie(R.rest ?? leereVerjuengung()) : null,
      lichtSchirm: R.lichtSchirm ?? bodenlicht(konkurrenz(bestand.baeume)),
    };
    const ort = { umriss: u, verjuengungsraster: raster };
    const neu = { umriss: u, raster, verjuengung: flecken.length ? mittel(ort, raster) : kopie(R.rest ?? bestand.verjuengung), kulturen: null };
    if (Array.isArray(bestand.kulturen)) {
      const gn = gitter(ort, raster);
      neu.kulturen = bestand.kulturen.flatMap((k) => {
        const vorher = offenVorher(k);
        if (!vorher) return [{ ...k }];
        const jetzt = kulturflecken(raster, k).reduce((s, f) => s + gn.von(f.zellen), 0) / gn.alle;
        return jetzt > 0 ? [{ ...k, nJeHa: (k.nJeHa * jetzt) / vorher }] : [];
      });
    }
    return neu;
  };
  return { teil: baue((i) => anteile.get(i)), rest: baue((i) => 1 - anteile.get(i)) };
}

/** Umriss der quadratisch gedachten Fläche eines Bestands mit Raster; setzt sich wie bisher gleich fort. */
export function umrissAusRaster(bestand) {
  const n = bestand.verjuengungsraster.zellen;
  const L = seitenlaenge(bestand);
  const zellen = Array.from({ length: n * n }, (_, i) => i);
  return { x0: 0, y0: 0, seite: L / n, spalten: n, zellen, gewicht: zellen.map(() => (L / n) ** 2), karte: null, periode: L };
}
