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

/**
 * Ist die Lage der Bäume brauchbar? Datensätze mit mehreren Stämmen, lauter gleiche Lagen und Lagen außerhalb der
 * quadratisch gedachten Fläche (Teilbestände aus teileBestand) haben keinen Ort.
 */
export function lageBekannt(bestand) {
  const bs = bestand.baeume;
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

/**
 * Himmelssicht aller Zellen (Mittelpunkte), zeilenweise. Gleiche Werte wie himmelssicht() je Zelle, aber die Bäume
 * werden nach Entfernung in Ringen von Zellen abgesucht, bis kein weiterer Baum einen Kronenrand mehr heben kann.
 */
export function sichtkarte(bestand, n) {
  const L = seitenlaenge(bestand);
  const { schirmhoehe_m: hMin, richtungen: sek } = annahme('sa-raster-licht');
  const radius = kronenradien();
  const w = L / n;
  const fach = (v) => Math.min(n - 1, Math.max(0, Math.floor(v / w)));
  const faecher = Array.from({ length: n * n }, () => []);
  let hMax = 0;
  let rMax = 0;
  for (const b of bestand.baeume) {
    if (b.hoehe < hMin) continue;
    const r = radius(b);
    faecher[fach(b.y) * n + fach(b.x)].push(b.x, b.y, b.hoehe, r);
    if (b.hoehe > hMax) hMax = b.hoehe;
    if (r > rMax) rMax = r;
  }
  // Versätze (dx, dy) in Zellen nach Ringen; jede Zelle genau einmal, der Bestand setzt sich über den Rand fort
  const ringe = [];
  for (let dy = -Math.floor((n - 1) / 2); dy <= Math.floor(n / 2); dy++) {
    for (let dx = -Math.floor((n - 1) / 2); dx <= Math.floor(n / 2); dx++) (ringe[Math.max(Math.abs(dx), Math.abs(dy))] ??= []).push(dx, dy);
  }
  const RAND = 1 - 1e-9; // Vorauswahl nur, wo der Abstand sicher reicht; sonst entscheidet die genaue Rechnung
  const steil = new Float64Array(sek);
  const mitten = Float64Array.from({ length: sek }, (_, i) => ((i + 0.5) * 2 * Math.PI) / sek);
  const sicht = (zx, zy) => {
    const x = ((zx + 0.5) * L) / n;
    const y = ((zy + 0.5) * L) / n;
    steil.fill(0);
    let flachste = 0;
    for (let k = 0; k < ringe.length; k++) {
      const nah = (k - 0.5) * w - rMax;
      if (nah > 0 && hMax <= flachste * nah * RAND) break;
      const ring = ringe[k];
      for (let v = 0; v < ring.length; v += 2) {
        const liste = faecher[((zy + ring[v + 1] + n) % n) * n + ((zx + ring[v] + n) % n)];
        for (let q = 0; q < liste.length; q += 4) {
          let dx = liste[q] - x;
          let dy = liste[q + 1] - y;
          dx -= L * Math.round(dx / L);
          dy -= L * Math.round(dy / L);
          const h = liste[q + 2];
          const r = liste[q + 3];
          const grob = Math.sqrt(dx * dx + dy * dy) - r;
          if (grob > 1e-6 && h <= flachste * grob * RAND) continue;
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
        }
      }
    }
    let summe = 0;
    for (let i = 0; i < sek; i++) summe += 1 / (1 + steil[i] * steil[i]);
    return summe / sek;
  };
  const karte = new Array(n * n);
  for (let i = 0; i < n * n; i++) karte[i] = sicht(i % n, Math.floor(i / n));
  return karte;
}

function merkeVorbestand(bestand, R) {
  if (!bestand.baeume.length) return;
  const h = oberhoehe(bestand.baeume);
  // Der Vorbestand ist der letzte Schirm, der Samen tragen konnte; junger Nachwuchs ersetzt ihn nicht.
  if (R.vorbestand && h < annahme('sa-raster-vorausverjuengung').oberhoehe_m) return;
  R.vorbestand = { anteile: konkurrenz(bestand.baeume).anteile, oberhoehe: h };
}

/**
 * Legt das Raster an (einmal, am besten beim Laden, jedenfalls vor dem ersten Eingriff). Schon vorhandene lichte Stellen
 * gelten als bekannt und lösen keine Verjüngungswelle aus. Ein Bestand ohne Bäume, der nicht aus der Sukzession einer
 * Offenfläche stammt, gilt als seit bestand.letzteNutzung geräumt.
 * @returns {object|null} bestand.verjuengungsraster oder null, wenn die Bäume keine brauchbare Lage haben
 */
export function legeVerjuengungsrasterAn(bestand) {
  if (bestand.verjuengungsraster) return bestand.verjuengungsraster;
  if (!lageBekannt(bestand)) return null;
  const n = jeSeite(bestand);
  const R = { zellen: n, vorbestand: null, alt: {}, flecken: [], rest: null };
  merkeVorbestand(bestand, R);
  const offen = annahme('sa-raster-oeffnung').offen;
  if (bestand.baeume.length || bestand.sukzession) sichtkarte(bestand, n).forEach((v, i) => { if (v >= offen) R.alt[i] = v; });
  else R.geraeumt = (bestand.letzteNutzung ?? bestand.jahr) + 1;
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
function mittel(R) {
  const v = leereVerjuengung();
  let n = 0;
  const offen = R.flecken.reduce((s, f) => s + f.zellen.length, 0);
  const rest = R.zellen * R.zellen - offen;
  if (rest > 0) { mische(v, 0, R.rest, rest); n = rest; }
  for (const f of R.flecken) { mische(v, n, f.schicht, f.zellen.length); n += f.zellen.length; }
  return v;
}

/**
 * Überträgt Änderungen, die andere Teile an bestand.verjuengung vorgenommen haben (Ausfall, Pflanzung, Stockausschlag):
 * Abgänge treffen Flecken und Rest im selben Verhältnis, Zugänge kommen auf die offenen Flecken (sa-raster-abgleich).
 */
function gleicheAb(bestand, R) {
  if (!R.flecken.length) return;
  const soll = mittel(R);
  const alle = R.zellen * R.zellen;
  const offen = R.flecken.reduce((s, f) => s + f.zellen.length, 0);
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

function schliesse(R, zellen) {
  // Zellen eines Fleckens kehren mit ihrer Schicht in den Rest zurück.
  const alle = R.zellen * R.zellen;
  for (const f of R.flecken) {
    const zu = f.zellen.filter((i) => zellen.has(i));
    if (!zu.length) continue;
    const rest = alle - R.flecken.reduce((s, g) => s + g.zellen.length, 0);
    if (!R.rest) R.rest = leereVerjuengung();
    mische(R.rest, rest, f.schicht, zu.length);
    f.zellen = f.zellen.filter((i) => !zellen.has(i));
  }
  R.flecken = R.flecken.filter((f) => f.zellen.length);
}

/** Öffnet und schließt Zellen nach dem jetzigen Kronendach; liefert die Himmelssicht je Zelle. */
function aktualisiere(bestand, R, jahr, vorlicht) {
  const { offen, geschlossen, zuwachs_alt: mehr, lichtstufen } = annahme('sa-raster-oeffnung');
  const karte = sichtkarte(bestand, R.zellen);
  gleicheAb(bestand, R);
  schliesse(R, new Set(karte.flatMap((v, i) => (v < geschlossen ? [i] : []))));
  const belegt = new Set(R.flecken.flatMap((f) => f.zellen));
  const seit = R.geraeumt ?? jahr;
  delete R.geraeumt;
  const neu = new Map();
  karte.forEach((v, i) => {
    if (R.alt[i] != null) {
      if (v < geschlossen) delete R.alt[i];
      else if (v < R.alt[i] + mehr) return;
      else delete R.alt[i];
    }
    if (belegt.has(i) || v < offen) return;
    const stufe = lichtstufen.filter((s) => v >= s).length;
    if (!neu.has(stufe)) neu.set(stufe, []);
    neu.get(stufe).push(i);
  });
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
  else if (R.flecken.reduce((s, f) => s + f.zellen.length, 0) === R.zellen * R.zellen) R.rest = null;
  return karte;
}

/**
 * Bringt das Raster auf den Stand des jetzigen Kronendachs, ohne ein Jahr zu rechnen: Frisch entstandene Öffnungen
 * erhalten ihre Zellen und ihre Vorausverjüngung, bestand.verjuengung wird das neue Flächenmittel. Vor einer Pflanzung
 * oder Saat im selben Jahr aufrufen, sonst verteilen sich die Pflanzen auf den ganzen Bestand statt auf die Öffnung.
 * Mehrfacher Aufruf ohne Änderung am Bestand ändert nichts.
 * @param {number} jahr Kalenderjahr des nächsten Schritts
 * @returns {object|null} bestand.verjuengungsraster oder null ohne brauchbare Lage der Bäume
 */
export function oeffneVerjuengungsraster(bestand, jahr) {
  if (!lageBekannt(bestand)) return null;
  const R = legeVerjuengungsrasterAn(bestand);
  aktualisiere(bestand, R, jahr, R.lichtSchirm ?? bodenlicht(konkurrenz(bestand.baeume)));
  if (R.flecken.length) bestand.verjuengung = mittel(R);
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
  const alle = R.zellen * R.zellen;
  const kulturen = bestand.kulturen.map((k) => {
    const orte = kulturflecken(R, k);
    if (!orte.length) return k;
    const zellen = orte.reduce((s, f) => s + f.zellen.length, 0);
    return { ...k, nJeHa: orte.includes(flecken) ? (k.nJeHa * alle) / zellen : 0 };
  });
  return kulturMischung({ kulturen, verjuengung: schicht }, jahr, (a) => sterberate(a, licht));
}

/** Zelle eines Baums. */
export function zelleVon(bestand, x, y) {
  const n = bestand.verjuengungsraster?.zellen ?? jeSeite(bestand);
  const L = seitenlaenge(bestand);
  const g = (w) => Math.min(n - 1, Math.max(0, Math.floor((w / L) * n)));
  return g(y) * n + g(x);
}

/**
 * Ein Jahr Verjüngung mit Raster. Gibt null zurück, solange der Bestand keine offene Stelle hat (dann rechnet der Schritt wie
 * ohne Raster), sonst { teile, kulturRate }: teile sind die Einwuchsflüsse je Flecken und Rest [{ fluss, flaeche (ha), zellen,
 * speicher }], kulturRate(art, kultur) die Sterberate beim Licht am Ort der Kultur (null: Rate des Bestandesmittels).
 * @param {object} o { jahr, zufluss: { anteile, ansamung }, wild, extra, dichte } wie im Jahresschritt
 */
export function rasterJahr(bestand, o) {
  if (!lageBekannt(bestand)) {
    // Ohne Ort gilt wieder das Flächenmittel, das bestand.verjuengung schon führt.
    delete bestand.verjuengungsraster;
    return null;
  }
  const R = legeVerjuengungsrasterAn(bestand);
  const alle = R.zellen * R.zellen;
  const ganz = konkurrenz(bestand.baeume);
  const karte = aktualisiere(bestand, R, o.jahr, R.lichtSchirm ?? bodenlicht(ganz));
  merkeVorbestand(bestand, R);
  if (!R.flecken.length) {
    R.lichtSchirm = bodenlicht(ganz);
    return null;
  }
  const F = bestand.flaeche;
  const je = new Map();
  for (const b of bestand.baeume) {
    const i = zelleVon(bestand, b.x, b.y);
    if (!je.has(i)) je.set(i, []);
    je.get(i).push(b);
  }
  const auswahl = (zellen, nur = () => true) => {
    const kon = konkurrenz(zellen.flatMap((i) => (je.get(i) ?? []).filter(nur)));
    kon.G *= (alle / zellen.length) * o.dichte;
    return kon;
  };
  const erg = [];
  const st = bestand.standort;
  const belegt = new Set(R.flecken.flatMap((f) => f.zellen));
  const restZellen = [];
  for (let i = 0; i < alle; i++) if (!belegt.has(i)) restZellen.push(i);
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
    R.lichtSchirm = lichtRest;
    const anteile = ansamungsanteile(Object.keys(kon.anteile).length ? kon.anteile : vorAnteile, st.ansamungHintergrund);
    erg.push({
      fluss: verjuengungsJahr(R.rest, lichtRest, anteile, ansamungsrate(st) / o.dichte, o.wild, extraFuer(null, R.rest, lichtRest)),
      flaeche: (F * restZellen.length) / alle, zellen: restZellen, speicher: bestand.einwuchsSpeicher,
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
    const v = f.zellen.reduce((s, i) => s + karte[i], 0) / f.zellen.length;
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
      flaeche: (F * f.zellen.length) / alle, zellen: f.zellen, speicher: f.speicher,
    });
  }
  bestand.verjuengung = mittel(R);
  const kulturRate = (art, k) => {
    const orte = kulturflecken(R, k);
    if (!orte.length) return null;
    const n = orte.reduce((s, f) => s + f.zellen.length, 0);
    return sterberate(art, orte.reduce((s, f) => s + f.licht * f.zellen.length, 0) / n);
  };
  return { teile: erg, kulturRate };
}

/** Zufällige Lage in einer der Zellen. */
export function lageInZellen(bestand, zellen, zufall) {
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
    if (na > 0) arten[a] = { n: na, hoehe: ha / na };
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
 *   hoehe in m als Mittel der Klassenmitten; zellen null heißt: überall sonst
 */
export function verjuengungAmOrt(bestand) {
  const R = bestand.verjuengungsraster;
  const n = R?.zellen ?? jeSeite(bestand);
  const seite = seitenlaenge(bestand) / n;
  if (!R?.flecken.length) {
    return { zellenJeSeite: n, seite, teile: [{ offen: false, seit: null, jahre: 0, licht: null, flaeche: bestand.flaeche, zellen: null, ...beschreibe(bestand.verjuengung) }] };
  }
  const offen = R.flecken.reduce((s, f) => s + f.zellen.length, 0);
  const teile = R.flecken.map((f) => ({
    offen: true, seit: f.seit, jahre: Math.max(0, bestand.jahr - f.seit + 1), licht: f.licht,
    flaeche: (bestand.flaeche * f.zellen.length) / (n * n), zellen: [...f.zellen], ...beschreibe(f.schicht),
  }));
  if (R.rest && offen < n * n) {
    teile.push({ offen: false, seit: null, jahre: 0, licht: R.lichtSchirm ?? null, flaeche: bestand.flaeche * (1 - offen / (n * n)), zellen: null, ...beschreibe(R.rest) });
  }
  return { zellenJeSeite: n, seite, teile };
}
