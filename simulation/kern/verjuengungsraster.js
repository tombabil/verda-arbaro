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
import { bodenlicht, konkurrenz } from './modell.js';
import { seitenlaenge, oberhoehe } from './bestand.js';
import { HOEHENKLASSEN, leereVerjuengung, verjuengungsJahr, ansamungsanteile, ansamungsrate, sterberate } from './verjuengung.js';
import { kulturMischung } from './kultur.js';
import { wert, annahme } from './zahlen.js';

const NADEL = new Set(['fichte', 'kiefer', 'laerche', 'douglasie', 'tanne']);
const H_SCHWELLE = K.verjuengung.ansamung_kalibrierung.hoehe_derbholzschwelle_m_annahme;
const kopie = (v) => Object.fromEntries(ARTEN.map((a) => [a, v[a].map((k) => ({ ...k }))]));

/** Kronenradius (m) aus dem BHD (cm): Laubholz wie Buche, Nadelholz wie Fichte (sa-raster-kronenrand). */
function kronenradien() {
  const [f, b] = ['fichte', 'buche'].map((a) => [wert(`kronenradius_${a}_steigung`), wert(`kronenradius_${a}_achse`)]);
  return (t) => { const k = NADEL.has(t.art) ? f : b; return k[0] * t.bhd + k[1]; };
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
 */
export function baumumgebung(bestaende) {
  const hMin = annahme('sa-raster-licht').schirmhoehe_m;
  const radius = kronenradien();
  const karten = new Map();
  const nummer = new Map();
  const jeKarte = new Map();
  bestaende.forEach((bestand, nr) => {
    const u = bestand.umriss;
    if (!u || u.karte == null) return;
    nummer.set(bestand, nr);
    if (!jeKarte.has(u.karte)) jeKarte.set(u.karte, []);
    jeKarte.get(u.karte).push([bestand, nr]);
  });
  for (const [name, liste] of jeKarte) {
    const g = liste[0][0].umriss;
    const k = { ...feld(liste.map(([b]) => b.umriss)), jeBestand: new Map(), hMax: 0, rMax: 0 };
    for (const [{ umriss: u, baeume }, nr] of liste) {
      if (g.x0 !== u.x0 || g.y0 !== u.y0 || g.seite !== u.seite || g.spalten !== u.spalten) throw new Error(`baumumgebung: Umrisse der Karte ${name} haben verschiedene Gitter`);
      const eigene = faecherVon(k, u, baeume, hMin, radius);
      k.jeBestand.set(nr, new Set(eigene.faecher.keys()));
      k.hMax = Math.max(k.hMax, eigene.hMax);
      k.rMax = Math.max(k.rMax, eigene.rMax);
      for (const [f, l] of eigene.faecher) {
        (k.teile[f] ??= []).push({ nr, liste: l });
        k.listen[f] = k.listen[f] ? k.listen[f].concat(l) : l;
        k.hoch[f] = Math.max(k.hoch[f], hoechster(l));
      }
    }
    karten.set(name, k);
  }
  return { karten, nummer };
}

/** Leeres Feld über die Zellen mehrerer Umrisse und den Umkreis, den ein Blick daraus erreicht. */
function feld(umrisse) {
  const { seite, periode } = umrisse[0];
  const n = periode ? Math.round(periode / seite) : 0;
  const m = n ? 0 : Math.ceil(annahme('sa-raster-umriss').reichweite_m / seite) + 1; // Bäume dürfen eine Zelle daneben stehen
  const zeilen = n || Math.max(...umrisse.map((u) => Math.round((umrissRahmen(u).y1 - u.y0) / seite)));
  const breite = (n || umrisse[0].spalten) + 2 * m;
  const hoehe = zeilen + 2 * m;
  const leer = () => new Array(breite * hoehe).fill(null);
  // je Fach: Bäume nach Beständen, alle Bäume, Höhe des höchsten
  return { n, m, breite, hoehe, teile: leer(), listen: leer(), hoch: new Float64Array(breite * hoehe) };
}

/** Schirmbäume [x, y, h, r, …] je Fach eines Felds; Bäume außerhalb zählen zum Randfach. */
function faecherVon(k, u, baeume, hMin, radius) {
  const faecher = new Map();
  let hMax = 0;
  let rMax = 0;
  for (const b of baeume) {
    if (b.hoehe < hMin || !Number.isFinite(b.x) || !Number.isFinite(b.y)) continue;
    const r = radius(b);
    const sx = Math.min(k.breite - 1, Math.max(0, Math.floor((b.x - u.x0) / u.seite) + k.m));
    const sy = Math.min(k.hoehe - 1, Math.max(0, Math.floor((b.y - u.y0) / u.seite) + k.m));
    const f = sy * k.breite + sx;
    if (!faecher.has(f)) faecher.set(f, []);
    faecher.get(f).push(b.x, b.y, b.hoehe, r);
    if (b.hoehe > hMax) hMax = b.hoehe;
    if (r > rMax) rMax = r;
  }
  return { faecher, hMax, rMax };
}

/** Größte Höhe einer Baumliste [x, y, h, r, …]. */
function hoechster(liste) {
  let h = 0;
  for (let q = 2; q < liste.length; q += 4) if (liste[q] > h) h = liste[q];
  return h;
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
    if (bs.some((b) => b.n * bestand.flaeche > 1 + 1e-6 || !(b.x >= x0 - s && b.x <= x1 + s && b.y >= y0 - s && b.y <= y1 + s))) return false;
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
 *   L: Länge der gleichen Fortsetzung (0: keine), ort(zx, zy): Fach einer Zelle, listen: Bäume je Fach [x, y, h, r, …],
 *   hoch: Höhe des höchsten Baums je Fach (0: keiner),
 *   genug: darunter ist der genaue Wert gleichgültig, die Suche hört auf (Standard 0: immer genau),
 *   blick: aus blickwinkel(); damit fallen Zellen weg, die keinen Kronenrand heben (nur ohne L) }
 */
function sichtsuche({ ringe, w, hMax, rMax, L, ort, listen, hoch, genug = 0, blick = null }) {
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
  return (zx, zy, x, y) => {
    steil.fill(0);
    if (ringsum) ringsum.fill(0);
    let flachste = 0;
    for (let k = 0; k < ringe.length; k++) {
      const nah = (k - 0.5) * w - rMax;
      if (nah > 0 && hMax <= flachste * nah * RAND) break;
      if (genug && flachste > 0 && anteil() < genug) break; // weitere Bäume könnten die Sicht nur verringern
      const ring = ringe[k];
      for (let v = 0; v < ring.length; v += 2) {
        const f = ort(zx + ring[v], zy + ring[v + 1]);
        const hZelle = hoch[f];
        if (hZelle === 0) continue;
        if (blick && ringsum && hZelle <= ringsum[blick.achtel[k][v / 2]] * blick.nah[k][v / 2] * RAND) continue;
        const liste = listen[f];
        for (let q = 0; q < liste.length; q += 4) {
          let dx = liste[q] - x;
          let dy = liste[q + 1] - y;
          if (L) {
            dx -= L * Math.round(dx / L);
            dy -= L * Math.round(dy / L);
          }
          const h = liste[q + 2];
          const r = liste[q + 3];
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
          flachste = steil[0];
          for (let i = 1; i < sek; i++) if (steil[i] < flachste) flachste = steil[i];
          if (ringsum) for (let i = 0; i < 8; i++) ringsum[i] = Math.min(steil[(i + 7) % 8], steil[i], steil[(i + 1) % 8]);
        }
      }
    }
    return anteil();
  };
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

/** Himmelssicht aller Zellen der quadratisch gedachten Fläche, zeilenweise; der Bestand setzt sich über den Rand fort. */
export function sichtkarte(bestand, n) {
  const L = seitenlaenge(bestand);
  const hMin = annahme('sa-raster-licht').schirmhoehe_m;
  const radius = kronenradien();
  const w = L / n;
  const zelle = (v) => Math.min(n - 1, Math.max(0, Math.floor(v / w)));
  const listen = Array.from({ length: n * n }, () => []);
  let hMax = 0;
  let rMax = 0;
  for (const b of bestand.baeume) {
    if (b.hoehe < hMin) continue;
    const r = radius(b);
    listen[zelle(b.y) * n + zelle(b.x)].push(b.x, b.y, b.hoehe, r);
    if (b.hoehe > hMax) hMax = b.hoehe;
    if (r > rMax) rMax = r;
  }
  const sicht = sichtsuche({ ringe: ringePeriodisch(n), w, hMax, rMax, L, listen, hoch: Float64Array.from(listen, hoechster), ort: (zx, zy) => ((zy + n) % n) * n + ((zx + n) % n) });
  const karte = new Array(n * n);
  for (let i = 0; i < n * n; i++) karte[i] = sicht(i % n, Math.floor(i / n), (((i % n) + 0.5) * L) / n, ((Math.floor(i / n) + 0.5) * L) / n);
  return karte;
}

/**
 * Himmelssicht der Zellen eines Umrisses als lückenhaftes Feld nach Zellindex. Schatten werfen die eigenen Bäume und die
 * der Umgebung (baumumgebung) bis zur Reichweite; was dahinter oder außerhalb der Karte steht, ist nicht bekannt und
 * gilt als offen. Mit periode setzt sich das Gebiet gleich fort (sa-raster-umriss).
 */
function sichtkarteUmriss(bestand, umgebung) {
  const u = bestand.umriss;
  const nr = umgebung?.nummer.get(bestand);
  const nachbarn = u.karte != null ? umgebung?.karten.get(u.karte) : null;
  if (nachbarn && nr === undefined) throw new Error('Kern: Die Umgebung (baumumgebung) muss den Bestand selbst enthalten');
  const k = nachbarn ?? { ...feld([u]), jeBestand: new Map(), hMax: 0, rMax: 0 };
  const eigene = faecherVon(k, u, bestand.baeume, annahme('sa-raster-licht').schirmhoehe_m, kronenradien());
  const hMax = Math.max(k.hMax, eigene.hMax);
  const rMax = Math.max(k.rMax, eigene.rMax);
  // Für diesen Blick stehen die eigenen Bäume so in der Umgebung, wie der Bestand sie jetzt führt; danach wieder zurück
  const vorher = new Map();
  for (const f of new Set([...eigene.faecher.keys(), ...(k.jeBestand.get(nr) ?? [])])) {
    vorher.set(f, [k.listen[f], k.hoch[f]]);
    const liste = [...(eigene.faecher.get(f) ?? [])];
    for (const t of k.teile[f] ?? []) if (t.nr !== nr) liste.push(...t.liste);
    k.listen[f] = liste;
    k.hoch[f] = hoechster(liste);
  }
  const { n, m, breite, listen, hoch } = k;
  const suche = { w: u.seite, hMax, rMax, listen, hoch, genug: annahme('sa-raster-oeffnung').geschlossen };
  let sicht;
  if (n) sicht = sichtsuche({ ...suche, ringe: ringePeriodisch(n), L: u.periode, ort: (zx, zy) => mod(zy, n) * n + mod(zx, n) });
  else {
    const { ringe, blick } = umkreisFuer(m - 1, u.seite, rMax);
    sicht = sichtsuche({ ...suche, ringe, blick, L: 0, ort: (zx, zy) => (zy + m) * breite + zx + m });
  }
  const karte = [];
  for (const i of u.zellen) {
    const zx = i % u.spalten;
    const zy = Math.floor(i / u.spalten);
    karte[i] = sicht(zx, zy, u.x0 + (zx + 0.5) * u.seite, u.y0 + (zy + 0.5) * u.seite);
  }
  for (const [f, [l, h]] of vorher) { k.listen[f] = l; k.hoch[f] = h; }
  return karte;
}

const sichtJeZelle = (bestand, n, umgebung) => (bestand.umriss ? sichtkarteUmriss(bestand, umgebung) : sichtkarte(bestand, n));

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
    const karte = sichtJeZelle(bestand, n, umgebung);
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
  if (abstand <= 60) return 1;
  if (abstand <= 120) return wert('luecke_birke_abstand_60_120');
  return abstand <= wert('luecke_birke_reichweite') ? wert('luecke_birke_abstand_ueber_120') : 0;
}

/** Pionierbaumarten auf voller Freifläche: Pflanzen je ha über zehn Jahre und ihr mittlerer Höhenzuwachs (m/a). */
export function pionierAnsamung(standort = {}, samenbaumImBestand = false) {
  const m = standort.hoehenstufe === 'montan' ? '_montan' : '';
  const ab = standort.samenbaumAbstand ?? {};
  const birke = samenbaumImBestand ? 0 : ab.birke ?? 0;
  const eberesche = samenbaumImBestand ? 0 : ab.eberesche ?? 0;
  const n = {
    birke: wert(`luecke_pionier_birke${m}`) * birkenfaktor(birke),
    weide: wert(`luecke_pionier_weide${m}`),
    aspe: wert(`luecke_pionier_aspe${m}`),
    eberesche: eberesche <= annahme('sa-raster-pioniere').eberesche_reichweite_m ? wert(`luecke_pionier_vogelbeere${m}`) : 0,
  };
  const summe = n.birke + n.weide + n.aspe + n.eberesche;
  const schnell = wert('luecke_hoehenzuwachs_ahorn_weide_aspe');
  const z = ((summe - n.eberesche) * schnell + n.eberesche * wert('luecke_hoehenzuwachs_vogelbeere')) / summe / 100;
  return { arten: n, summe, zuwachs: z };
}

/** Anteil der Zehnjahressumme, der im Jahr t nach der Öffnung 0,1 m Höhe erreicht (sa-raster-ansamung). */
export function ansamungsgang(t) {
  if (t < 2 || t > 10) return 0;
  const frueh = wert('luecke_ansamung_anteil_jahr1_4') / 100;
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
  const karte = sichtJeZelle(bestand, R.zellen, umgebung);
  gleicheAb(bestand, R);
  const { indizes } = gitter(bestand, R);
  schliesse(bestand, R, new Set(indizes.filter((i) => karte[i] < geschlossen)));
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
 * @param {object} o { jahr, wild, extra, dichte, umgebung } wie im Jahresschritt; konkurrenz und oberhoehe der jetzigen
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
    if (!je.has(i)) je.set(i, []);
    je.get(i).push(b);
  }
  const auswahl = (zellen, nur = () => true) => {
    const kon = konkurrenz(zellen.flatMap((i) => (je.get(i) ?? []).filter(nur)));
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
  const pioniere = pionierAnsamung(st, bestand.baeume.some((b) => b.art === 'aln' && b.hoehe >= hMin) || (vorAnteile.aln || 0) > 0);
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
    aln: pioniere.zuwachs,
  };
  for (const f of R.flecken) {
    const t = o.jahr - f.seit + 1;
    const v = f.zellen.reduce((s, i) => s + karte[i] * g.gewicht(i), 0) / g.von(f.zellen);
    // Himmelslicht der Lücke + Schirmlicht; darin Schatten der eingewachsenen Bäume unter der Schirmhöhe
    const oben = 100 * v + (1 - v) * (lichtRest ?? f.vorlicht);
    f.licht = (oben * bodenlicht(auswahl(f.zellen, (b) => b.hoehe < hMin))) / 100;
    const gang = st.ansamung === 0 ? 0 : ansamungsgang(t) * farn;
    const rate = {};
    for (const a of ARTEN) {
      rate[a] = t >= 2 && t <= 10
        ? (a === 'aln' ? (pioniere.summe * f.licht) / 100 : ohnePionier > 0 ? (schluss * misch[a]) / ohnePionier : 0) * gang
        : ansamungsrate(st) * misch[a];
    }
    // Höhenreaktion mit Verzögerung: bis lag Jahre nach der Öffnung wirkt noch das frühere Licht
    const reaktion = Math.max(0, Math.min(1, t - lag));
    const hLicht = f.vorlicht + (f.licht - f.vorlicht) * reaktion;
    const freiland = Object.fromEntries(Object.entries(z).map(([a, w]) => [a, (w * f.licht * reaktion) / 100]));
    erg.push({
      fluss: verjuengungsJahr(f.schicht, f.licht, rate, 1 / o.dichte, o.wild, { ...extraFuer(f, f.schicht, f.licht), lichtHoehe: hLicht, mindestzuwachs: freiland }),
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
