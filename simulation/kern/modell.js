// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Gleichungen des Einzelbaummodells (abstandsunabhängig, Jahresschritt).
// Koeffizienten: koeffizienten.json (siehe README.md, Abschnitt "Gleichungen").

import {
  KOEFFIZIENTEN as K, zuwachsArt, hoehenArt, tafel, bonitaetMittel, ARTEN,
} from './arten.js';

export const DERBHOLZSCHWELLE_CM = 7; // BWI-Kluppschwelle für Probebäume (Derbholz ab 7 cm BHD)

/** Kreisfläche (m²) eines Stamms mit BHD d (cm). */
export function kreisflaeche(d) {
  return (Math.PI / 4) * (d / 100) ** 2;
}

/** Oberhöhenbonität H100 (m) einer Art am Standort. */
export function bonitaetVon(standort, art) {
  const b = standort && standort.bonitaet;
  if (b && typeof b === 'object' && b[art] != null) return b[art];
  if (typeof b === 'number') return b;
  return bonitaetMittel(art);
}

/**
 * Konkurrenzgrößen des Bestands: Grundfläche G (m²/ha), quadratischer Mitteldurchmesser Dq (cm),
 * Grundflächenanteile je Art und BAL (Grundfläche der stärkeren Bäume, m²/ha) je Baum.
 * BAL zählt nur Bäume mit größerem BHD (wie die Winkelzählprobe der BWI: Zahl stärkerer Probebäume × Zählfaktor).
 */
export function konkurrenz(baeume) {
  const sortiert = [...baeume].sort((a, b) => b.bhd - a.bhd || a.id - b.id);
  const bal = new Map();
  let summe = 0;
  let i = 0;
  while (i < sortiert.length) {
    let j = i;
    let gruppe = 0;
    while (j < sortiert.length && sortiert[j].bhd === sortiert[i].bhd) {
      gruppe += kreisflaeche(sortiert[j].bhd) * sortiert[j].n;
      j++;
    }
    for (let k = i; k < j; k++) bal.set(sortiert[k].id, summe);
    summe += gruppe;
    i = j;
  }
  let n = 0;
  let d2 = 0;
  const gArt = {};
  for (const b of baeume) {
    n += b.n;
    d2 += b.n * b.bhd * b.bhd;
    gArt[b.art] = (gArt[b.art] || 0) + kreisflaeche(b.bhd) * b.n;
  }
  const anteile = {};
  for (const a of Object.keys(gArt)) anteile[a] = summe > 0 ? gArt[a] / summe : 0;
  return { G: summe, N: n, Dq: n > 0 ? Math.sqrt(d2 / n) : 0, bal, anteile };
}

/** Nur G und anteile aus konkurrenz(), bitgleich, ohne die Reihe der Bäume zu ordnen; für viele kleine Teilflächen. */
export function grundflaeche(baeume) {
  const n = baeume.length ? baeume[0].n : 0;
  if (baeume.some((b) => b.n !== n)) {
    const { G, anteile } = konkurrenz(baeume);
    return { G, anteile };
  }
  const bhd = Float64Array.from(baeume, (b) => b.bhd).sort();
  let summe = 0;
  // vom stärksten zum schwächsten, gleiche Durchmesser zuerst unter sich: dieselbe Reihenfolge der Summe
  for (let i = bhd.length - 1; i >= 0;) {
    let gruppe = 0;
    let j = i;
    for (; j >= 0 && bhd[j] === bhd[i]; j--) gruppe += kreisflaeche(bhd[j]) * n;
    summe += gruppe;
    i = j;
  }
  const gArt = {};
  for (const b of baeume) gArt[b.art] = (gArt[b.art] || 0) + kreisflaeche(b.bhd) * b.n;
  const anteile = {};
  for (const a of Object.keys(gArt)) anteile[a] = summe > 0 ? gArt[a] / summe : 0;
  return { G: summe, anteile };
}

function hoehenstufe(standort) {
  const s = (standort && standort.hoehenstufe) || 'planar_kollin';
  if (!['planar_kollin', 'submontan', 'montan'].includes(s)) throw new Error(`unbekannte Höhenstufe: ${s}`);
  return s;
}

/** Wert einer Einflussgröße der Zuwachsgleichung (Definition wie in der Kalibrierung). */
function zuwachsMerkmal(name, baum, kontext, bezug) {
  const d = baum.bhd;
  switch (name) {
    case 'konstante': return 1;
    case 'ln_bhd': return Math.log(d);
    case 'bhd2': return d * d;
    case 'bal': return kontext.bal;
    case 'g': return kontext.G;
    case 'bonitaet': return kontext.bonitaet - bezug;
    case 'submontan': return kontext.hoehenstufe === 'submontan' ? 1 : 0;
    case 'montan': return kontext.hoehenstufe === 'montan' ? 1 : 0;
    case 'periode_2012_2022': return kontext.niveau2012 ? 1 : 0;
    case 'ln_rel_bhd': return Math.log(d / kontext.Dq);
    case 'bal_je_ln_bhd': return kontext.bal / Math.log(d + 1);
    default: throw new Error(`unbekannte Einflussgröße ${name}`);
  }
}

/**
 * Erwarteter Grundflächenzuwachs (cm²/a) eines Baums.
 * ig = exp(Σ b_i·x_i), geschätzt als Quasi-Poisson-PML (keine Rücktransformation nötig).
 * Der Exponent ist wie in der Kalibrierung bei 8 gekappt (ig ≤ 2981 cm²/a), nur als Überlaufschutz.
 */
export function grundflaechenzuwachs(baum, kontext) {
  const za = zuwachsArt(baum.art);
  const z = K.zuwachs.arten[za];
  let eta = 0;
  for (const name of z.variablen) eta += z.b[name] * zuwachsMerkmal(name, baum, kontext, z.bonitaet_bezug_m);
  const ud = K.zuwachs.unterdrueckung;
  const gamma = ud?.gamma?.[za];
  if (gamma) eta += gamma * Math.max(0, unterdrueckung(baum.bhd, kontext.bal, kontext.G) - (ud.schwelle_u ?? 0));
  return Math.exp(Math.min(8, eta));
}

/**
 * Maß der starken Unterdrückung (Stand 3): u = max(0, (BAL/G − 0,7)/0,3) · 7/BHD; 0 für herrschende und
 * dicke Bäume, 1 für den dünnsten Baum an der Derbholzschwelle unter vollem Schirm. Wirkt als
 * Faktor exp(γ·u) auf den Grundflächenzuwachs (γ je Art an BWI-Daten, koeffizienten.json → zuwachs.unterdrueckung).
 * Stand 4: Faktor exp(γ·max(0, u − u0)) mit der Schwelle u0 = zuwachs.unterdrueckung.schwelle_u (Formwahl an der BWI,
 * Prüfbericht Stand 4); ohne Angabe u0 = 0 (Form von Stand 3).
 */
export function unterdrueckung(d, bal, G) {
  if (!(G > 0)) return 0;
  return (Math.max(0, (bal / G - 0.7) / 0.3) * 7) / d;
}

/** Neuer BHD (cm) nach einem Jahr mit Grundflächenzuwachs ig (cm²/a). */
export function neuerBhd(d, ig) {
  return Math.sqrt(d * d + (4 / Math.PI) * ig);
}

/**
 * Höhenkurve (m): H = 1,3 + (BHD/(a + b·BHD))^p mit a, b linear in 1, Bonität, G, ln(BHD/Dq).
 * Liefert null, wenn der Nenner nicht positiv ist (außerhalb des Gültigkeitsbereichs).
 */
export function hoehenkurve(art, d, kontext) {
  return hoehenkurveVorbereitet(art, kontext)(d);
}

// Zerlegte Koeffizienten je Höhenart: Terme in der Reihenfolge der Datei, damit die vorbereitete
// Kurve dieselben Gleitkommaschritte macht wie die direkte Summe (gleiches Ergebnis bis aufs Bit).
const ZERLEGT = new Map();
function zerlegt(hArt) {
  let z = ZERLEGT.get(hArt);
  if (z && z.quelle === K.hoehe.arten[hArt]) return z;
  const h = K.hoehe.arten[hArt];
  const terme = Object.entries(h.b).map(([name, wert]) => {
    const [teil, ...rest] = name.split('_');
    return { teil, x: rest.join('_'), wert };
  });
  z = { quelle: h, terme, p: h.exponent_p, bezug: h.bonitaet_bezug_m };
  ZERLEGT.set(hArt, z);
  return z;
}

/**
 * Höhenkurve einer Art für feste Bestandeswerte (Bonität, G, Dq) vorbereitet: liefert d → H (m) oder
 * null. Die bestandsbezogenen Teile von a und b werden einmal summiert; je Baum bleibt nur der Term
 * mit ln(BHD/Dq). Ergebnis gleich `hoehenkurve` (gleiche Summationsreihenfolge).
 */
export function hoehenkurveVorbereitet(art, kontext) {
  const z = zerlegt(hoehenArt(art));
  const fest = { 0: 1, bonitaet: kontext.bonitaet - z.bezug, g: kontext.G };
  const Dq = kontext.Dq;
  // a und b als Folge: Vorsumme bis zum ln-Term, ln-Koeffizient, danach die übrigen Terme.
  const teil = (t) => {
    let vor = 0;
    let ln = null;
    const nach = [];
    for (const term of z.terme) {
      if (term.teil !== t) continue;
      if (term.x === 'ln_rel_bhd') { ln = term.wert; continue; }
      const w = term.wert * fest[term.x];
      if (ln == null) vor += w;
      else nach.push(w);
    }
    return { vor, ln, nach };
  };
  const A = teil('a');
  const B = teil('b');
  const p = z.p;
  const summe = (S, lnx) => {
    let s = S.vor;
    if (S.ln != null) s += S.ln * lnx;
    for (const w of S.nach) s += w;
    return s;
  };
  return (d) => {
    const lnx = Dq > 0 ? Math.log(d / Dq) : 0;
    const a = summe(A, lnx);
    const b = summe(B, lnx);
    const nenner = a + b * d;
    if (!(nenner > 0)) return null;
    return 1.3 + (d / nenner) ** p;
  };
}

/** Direkte Form der Höhenkurve (Bezug für die Prüfung der vorbereiteten Kurve). */
export function hoehenkurveDirekt(art, d, kontext) {
  const h = K.hoehe.arten[hoehenArt(art)];
  const x = {
    0: 1,
    bonitaet: kontext.bonitaet - h.bonitaet_bezug_m,
    g: kontext.G,
    ln_rel_bhd: kontext.Dq > 0 ? Math.log(d / kontext.Dq) : 0,
  };
  let a = 0;
  let b = 0;
  for (const [name, wert] of Object.entries(h.b)) {
    const [teil, ...rest] = name.split('_');
    const v = x[rest.join('_')];
    if (teil === 'a') a += wert * v;
    else b += wert * v;
  }
  const nenner = a + b * d;
  if (!(nenner > 0)) return null;
  return 1.3 + (d / nenner) ** h.exponent_p;
}

/** Jährliche Sterbewahrscheinlichkeit (Grundsterblichkeit ohne Kalamitäten), siehe README. */
export function sterbewahrscheinlichkeit(baum, kontext) {
  const m = K.mortalitaet;
  const b = m.b;
  const eta = b[`art_${baum.art}`]
    + b.ln_bhd * Math.log(baum.bhd)
    + b.bhd_10 * (baum.bhd / 10)
    + b.bal_10 * (kontext.bal / 10)
    + b.g_10 * (kontext.G / 10);
  let lambda = Math.exp(eta) * m.faktor_grundsterblichkeit;
  const zus = m.zusatz_exploratorien;
  if (zus && zus.aktiv) lambda += Math.exp(zusatzEta(zus, baum, kontext));
  // Stand 3: Bruch und Wurf dicker Buchen (eigene log-lineare Form an slp-holzwarth-buche-sterben-*); Stand 4: nur
  // in ungenutzten Beständen (kontext.ungenutzt), weil das BWI-Grundmodell genutzte dicke Buchen schon trifft
  const dick = m.buche_dick;
  if (dick && baum.art === 'buche' && (!dick.nur_ungenutzt || kontext.ungenutzt)) lambda += Math.exp(dick.a + (dick.b * (baum.bhd - 80)) / 10);
  // Stand 3: stetiges Dichtesterben der Unterschicht, wenn der Kontext die Dichtegrenze kennt
  const dichte = m.dichtesterben;
  if (dichte && kontext.gmax > 0 && kontext.G > 0) {
    lambda += dichte.lambda_max * (kontext.bal / kontext.G) * Math.exp(dichte.q * (kontext.G / kontext.gmax - 1));
  }
  return 1 - Math.exp(-lambda);
}

/**
 * Konkurrenzbedingtes Zusatzrisiko aus den Exploratorien (Stand 2), additiv zum BWI-Grundmodell;
 * nur wirksam, wenn koeffizienten.json es als aktiv führt.
 */
function zusatzEta(zus, baum, kontext) {
  const laub = baum.art === 'alh' || baum.art === 'aln' || baum.art === 'eiche';
  const z = {
    konstante: 1,
    bal_10: kontext.bal / 10,
    g_10: kontext.G / 10,
    ln_rel_d: Math.log(baum.bhd / (kontext.Dq || baum.bhd)),
    bal_rel: kontext.G > 0 ? kontext.bal / kontext.G : 0,
    ln_bhd: Math.log(baum.bhd),
    art_laub: laub ? 1 : 0,
    art_nadel: !laub && baum.art !== 'buche' ? 1 : 0,
  };
  return zus.variablen.reduce((s, n) => s + zus.gamma[n] * z[n], 0);
}

/**
 * Derbholzformzahl f(BHD, H) aus den NW-FVA-Ertragstafeln; V = f·g·H (m³ Derbholz mit Rinde).
 * BHD und Höhe werden auf den Gültigkeitsbereich der Anpassung (Dg- und Hg-Spanne der Tafeln)
 * begrenzt, damit die Gleichung nicht extrapoliert.
 */
export function formzahl(art, d, h) {
  const v = K.volumen[tafel(art)];
  const b = v.b;
  const dd = Math.min(Math.max(d, v.gueltigkeit.dg_cm[0]), v.gueltigkeit.dg_cm[1]);
  const hh = Math.min(Math.max(h, v.gueltigkeit.hg_m[0]), v.gueltigkeit.hg_m[1]);
  return b[0] + b[1] / dd + b[2] / hh + (b[3] * dd) / hh;
}

// Anschluss für ein Zusatzmodul (simulation/ZUSATZMODULE.md): Volumenfunktion (art, BHD cm, Höhe m) → m³ oder null.
let volumenmodell = null;

/** Setzt eine andere Volumenfunktion für volumen(); null = eigene Formzahlgleichung (Vorgabe). Gibt die vorige zurück. */
export function setzeVolumenmodell(funktion = null) {
  const vorher = volumenmodell;
  volumenmodell = funktion;
  return vorher;
}

/** Derbholzvolumen (m³ mit Rinde) eines Stamms. */
export function volumen(art, d, h) {
  if (d < DERBHOLZSCHWELLE_CM || h <= 1.3) return 0;
  if (volumenmodell) return volumenmodell(art, d, h);
  return Math.max(0, formzahl(art, d, h)) * kreisflaeche(d) * h;
}

/**
 * Relativer Lichtgenuss am Boden (%) nach T = exp(-c·G), c als grundflächengewichtetes Mittel der Arten.
 * Stand 3/4: unter Laubholz nicht unter der Restlicht-Untergrenze (koeffizienten.json →
 * einwuchs.licht_untergrenze_prozent, anteilig nach dem Laubholzanteil). Stand 5: keine Untergrenze
 * (licht_untergrenze_prozent null), nur die feste numerische Sicherung einwuchs.licht_sicherung_prozent für jede
 * Mischung. Fehlt ein Feld, gilt 0.
 * Stand 6 (weiche Untergrenze, einwuchs.licht_untergrenze_abnahme = c2 > 0): Oberhalb der Grundfläche G*, an der
 * 100·exp(-c·G) die Untergrenze F erreicht, sinkt das Licht weiter mit F·exp(-c2·(G − G*)); darunter wie Stand 4.
 */
export function bodenlicht(kon) {
  const c = mischC(kon.anteile);
  const exp = 100 * Math.exp(-c * kon.G);
  const F = lichtUntergrenze(kon.anteile);
  const c2 = K.einwuchs.licht_untergrenze_abnahme ?? 0;
  let unten = F;
  if (F > 0 && c2 > 0 && c > 0) {
    const gStern = Math.log(100 / F) / c;
    unten = F * Math.exp(-c2 * Math.max(0, kon.G - gStern));
  }
  return Math.max(unten, K.einwuchs.licht_sicherung_prozent ?? 0, exp);
}

/** Restlicht-Untergrenze (%): Wert aus koeffizienten.json × Grundflächenanteil der Laubbaumarten (Stand 3; sonst 0). */
function lichtUntergrenze(anteile) {
  const u = K.einwuchs.licht_untergrenze_prozent;
  if (!u) return 0;
  let laub = 0;
  let summe = 0;
  for (const a of ARTEN) {
    const p = anteile[a] || 0;
    summe += p;
    if (K.einwuchs.licht_untergrenze_arten.includes(a)) laub += p;
  }
  return u * (summe > 0 ? laub / summe : 1);
}

export function mischC(anteile) {
  const cArt = K.einwuchs.licht_c_je_art;
  let c = 0;
  let summe = 0;
  for (const a of ARTEN) {
    const p = anteile[a] || 0;
    c += p * cArt[a];
    summe += p;
  }
  // ohne Bäume: Mittel der Thüringer Artenmischung (aus der Kalibrierung)
  return summe > 0 ? c / summe : K.verjuengung.ansamung_kalibrierung.c_mischung;
}

/** Kontext eines Baums für die Gleichungen. */
export function baumKontext(baum, kon, standort) {
  return {
    G: kon.G,
    Dq: kon.Dq,
    bal: kon.bal.get(baum.id) || 0,
    bonitaet: bonitaetVon(standort, baum.art),
    hoehenstufe: hoehenstufe(standort),
    niveau2012: standort && standort.zuwachsniveau === '2012-2022',
    gmax: kon.gmax ?? 0,
    ungenutzt: kon.ungenutzt ?? (standort?.nutzung === 'ungenutzt'),
  };
}
