// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Zusatzmodul: Rehbestand in Altersklassen. Aufbau (Klassen, getrennte Sterbeursachen, sättigender Luchsriss) nach
// Carpentier u. a. 2026 (CC BY 4.0), Sterberaten nach Melis u. a. 2013 (CC BY 4.0); Code eigenständig (HERKUNFT.md).
//
// Zählung am 1. April. Klassen in Stück je Flächeneinheit:
//   schmalreh  weiblich, knapp ein Jahr      jaehrling  männlich, knapp ein Jahr
//   geissErst  Geiß vor dem ersten Setzen    bock       männlich ab zwei Jahren
//   geiss      ältere Geiß
// Ablauf: Setzen → Verluste bis zur Jagdzeit → Abschuss je Klasse → Verluste und Luchs bis zum Frühjahr → Altern.
//
// Zwei Sätze: 'thueringen' (auf Strecke und Zuwachs des Wildmoduls geeicht, Standard) und 'norwegen' (gemessene
// Raten, nur als Prüfstein). Ohne Übergabe an wildJahr({ rehbestand: REHKLASSEN }) ändert sich am Wildmodul nichts.

import { PARAMETER, kennwert, kenneintrag } from '../../parameter.js';
import FC from '../../../../wissen/zahlen/faktencheck.json' with { type: 'json' };
import SA from './annahmen.json' with { type: 'json' };

const annahme = (id) => {
  const a = SA.annahmen.find((x) => x.id === id);
  if (!a) throw new Error(`Rehbestand: unbekannte Annahme ${id}`);
  return a.wert;
};
export const KLASSEN = ['schmalreh', 'geissErst', 'geiss', 'jaehrling', 'bock'];
export const ABSCHUSSKLASSEN = ['kitz', 'schmalreh', 'geiss', 'jaehrling', 'bock'];

const WURF = {
  erst: kennwert('wd-reh-fruchtbar-schmalreh') / 100 * FC.find((z) => z.id === 'fc-d-reh-gelbkoerper-schmalreh').wert,
  alt: kennwert('wd-reh-fruchtbar-geiss') / 100 * kennwert('wd-reh-gelbkoerper-geiss'),
};

// Jahresanteile je Ursache (konkurrierend) → Einzelrisiko p = 1 − exp(−h), h = −ln(1 − Σm)·m/Σm
function risiken(klasse) {
  const m = {};
  for (const u of ['uebrige', 'luchs', 'jagd', ...(klasse.startsWith('kitz') ? ['fuchs'] : [])]) m[u] = kennwert(`wd-reh-sterben-${klasse}-${u}`);
  const summe = Object.values(m).reduce((s, x) => s + x, 0);
  const h = -Math.log(1 - summe) / summe;
  return Object.fromEntries(Object.entries(m).map(([u, x]) => [u, 1 - Math.exp(-h * x)]));
}
/** Gemessene Einzelrisiken Südostnorwegen je Klasse (Melis u. a. 2013, Tab. 2). */
export const NORWEGEN = Object.fromEntries(['kitz-w', 'kitz-m', 'schmalreh', 'jaehrling', 'geiss', 'bock'].map((k) => [k, risiken(k)]));

const LUCHS = {
  risseJahr: 365 / (kenneintrag('rn-luchs-rissintervall-reh').spanne.reduce((s, x) => s + x, 0) / 2),
  halb: annahme('za-reh-luchs-halbsaettigung'),
  kitz: annahme('za-reh-luchs-kitzgewicht'),
};
const WINTER = { mild: 0, normal: 0, streng: annahme('za-reh-winter-streng') };
const HALB = annahme('za-reh-halbjahr');
const TEILUNG = { schmalreh: kennwert('jagd-abschussgliederung-rehwild-schmalreh-th'), geiss: kennwert('jagd-abschussgliederung-rehwild-ricke-th') };

const summe = (k) => KLASSEN.reduce((s, x) => s + (k[x] || 0), 0);

/**
 * Eichung des Satzes Thüringen: Klassenaufbau im Gleichgewicht bei Referenzdichte und landesüblichem Abschuss sowie das
 * Kitzüberleben bis zur Jagdzeit, mit dem der Zuwachs genau dem des Wildmoduls entspricht.
 */
export function eichung(P = PARAMETER) {
  const a = P.arten.reh;
  const N = a.referenzdichte;
  const wj = P.population.weibchenanteilZuwachs;
  const k0 = 1 - Math.pow(1 / P.population.kapazitaetVielfaches, P.population.kapazitaetExponent);
  const Z = a.zuwachsrate * wj * N * k0;
  const s = (1 - a.fallwildRate) * (1 - a.sterblichkeit);
  const H = N + Z - N / s;
  const gj = a.gliederung.jung;
  const gw = (1 - gj) / 2;
  const S = (Z - gj * H) * wj * s;
  const E = (S - gw * H * TEILUNG.schmalreh / (TEILUNG.schmalreh + TEILUNG.geiss)) * s;
  const G = N * wj - S - E;
  const kitzueberleben = Z / (E * WURF.erst + G * WURF.alt);
  return { N, k0, abschuss: H, zuwachs: Z, kitzueberleben,
    aufbau: { schmalreh: S, geissErst: E, geiss: G, jaehrling: S, bock: N * (1 - wj) - S } };
}

/** Verteilt w weibliche und m männliche Stücke nach dem Klassenaufbau der Eichung. */
export function klassenAusBestand(w, m, P = PARAMETER) {
  const { aufbau: k } = eichung(P);
  const sw = k.schmalreh + k.geissErst + k.geiss;
  const sm = k.jaehrling + k.bock;
  return { schmalreh: w * k.schmalreh / sw, geissErst: w * k.geissErst / sw, geiss: w * k.geiss / sw,
    jaehrling: m * k.jaehrling / sm, bock: m * k.bock / sm };
}

/** Risse je Luchs und Jahr bei einer Rehdichte (Stück/km²): Sättigung nach Holling Typ II. */
export function risseJeLuchs(dichte) {
  return dichte > 0 ? LUCHS.risseJahr * dichte / (LUCHS.halb + dichte) : 0;
}

/** Gesetzte Kitze einer Klassenverteilung. */
export function gesetzteKitze(k) { return k.geissErst * WURF.erst + k.geiss * WURF.alt; }

// Nimmt `soll` aus zwei Klassen desselben Geschlechts; Fehlendes aus der jeweils anderen.
function nimm(soll, bestand) {
  const [a, b] = Object.keys(bestand);
  const ist = { [a]: Math.min(soll[a], bestand[a]), [b]: Math.min(soll[b], bestand[b]) };
  const fa = soll[a] - ist[a];
  const fb = soll[b] - ist[b];
  ist[b] += Math.min(fa, bestand[b] - ist[b]);
  ist[a] += Math.min(fb, bestand[a] - ist[a]);
  return ist;
}

function pruefe(o, namen, was) {
  for (const [k, x] of Object.entries(o)) {
    if (!namen.includes(k)) throw new Error(`Rehbestand: ${was} ${k} unbekannt`);
    if (!(x >= 0)) throw new Error(`Rehbestand: ${was} ${k} muss eine Zahl ab 0 sein`);
  }
}

/**
 * Ein Jagdjahr des Rehbestands.
 * @param {object} klassen Frühjahrsbestand je Klasse (KLASSEN), Stück auf der Fläche
 * @param {object} [abschuss] Freigabe je Klasse (ABSCHUSSKLASSEN), Stück auf der Fläche
 * @param {number|{dichte:number}} [luchs] Luchse je 100 km² (0 = keiner)
 * @param {'mild'|'normal'|'streng'} [winter]
 * @param {{satz?: 'thueringen'|'norwegen', flaecheHa?: number}} [opt] Fläche, auf die sich die Stücke beziehen (Standard 100 ha)
 * @returns {{klassen, bestand, kitze: {gesetzt, zurJagdzeit}, erlegt, nichtErfuellt, verluste: {vorJagd, uebrige, winter, luchs}, hinweise}}
 */
export function rehbestand(klassen, abschuss = {}, luchs = 0, winter = 'normal', opt = {}, P = PARAMETER) {
  pruefe(klassen, KLASSEN, 'Klasse');
  pruefe(abschuss, ABSCHUSSKLASSEN, 'Abschussklasse');
  if (!(winter in WINTER)) throw new Error(`Rehbestand: unbekannter Winter ${winter}`);
  const satz = opt.satz ?? 'thueringen';
  if (!['thueringen', 'norwegen'].includes(satz)) throw new Error(`Rehbestand: unbekannter Satz ${satz}`);
  const km2 = (opt.flaecheHa ?? 100) / 100;
  if (!(km2 > 0)) throw new Error('Rehbestand: flaecheHa muss positiv sein');
  const luchsdichte = typeof luchs === 'object' && luchs ? luchs.dichte : luchs;
  if (!(luchsdichte >= 0)) throw new Error('Rehbestand: Luchsdichte muss eine Zahl ab 0 sein');
  const n = Object.fromEntries(KLASSEN.map((k) => [k, klassen[k] || 0]));
  const N = summe(n);
  const th = satz === 'thueringen';
  const E = th ? eichung(P) : null;
  const wj = P.population.weibchenanteilZuwachs;

  // 1. Setzen und Verluste bis zur Jagdzeit
  const gesetzt = gesetzteKitze(n);
  let k = th ? E.kitzueberleben * dichtefaktor(N / km2, E, P) : null;
  const quelle = { schmalreh: 'schmalreh', geissErst: 'geiss', geiss: 'geiss', jaehrling: 'jaehrling', bock: 'bock' };
  const vor = (r) => (th ? 1 : Math.pow(1 - r.uebrige, HALB) * (1 - (r.fuchs || 0)));
  const nach = (r) => (th ? (1 - P.arten.reh.fallwildRate) * (1 - P.arten.reh.sterblichkeit) : Math.pow(1 - r.uebrige, 1 - HALB));
  const b = { kitzW: gesetzt * wj * (k ?? vor(NORWEGEN['kitz-w'])), kitzM: gesetzt * (1 - wj) * (k ?? vor(NORWEGEN['kitz-m'])) };
  k = b.kitzW + b.kitzM;
  for (const c of KLASSEN) b[c] = n[c] * vor(NORWEGEN[quelle[c]]);
  const vorJagd = N + gesetzt - Object.values(b).reduce((s, x) => s + x, 0);

  // 2. Abschuss je Klasse, begrenzt durch den Bestand der Klasse
  const erlegt = { kitz: Math.min(abschuss.kitz || 0, k), schmalreh: Math.min(abschuss.schmalreh || 0, b.schmalreh),
    geiss: Math.min(abschuss.geiss || 0, b.geissErst + b.geiss), jaehrling: Math.min(abschuss.jaehrling || 0, b.jaehrling),
    bock: Math.min(abschuss.bock || 0, b.bock) };
  const anteil = (x, y) => (y > 0 ? 1 - x / y : 1);
  const uk = anteil(erlegt.kitz, k);
  const ug = anteil(erlegt.geiss, b.geissErst + b.geiss);
  b.kitzW *= uk; b.kitzM *= uk; b.geissErst *= ug; b.geiss *= ug;
  for (const c of ['schmalreh', 'jaehrling', 'bock']) b[c] = Math.max(0, b[c] - erlegt[c]);
  const nichtErfuellt = Object.fromEntries(ABSCHUSSKLASSEN.map((c) => [c, (abschuss[c] || 0) - erlegt[c]]));

  // 3. Übrige Verluste und strenger Winter
  const verluste = { vorJagd, uebrige: 0, winter: 0, luchs: 0 };
  for (const c of Object.keys(b)) {
    const u = nach(NORWEGEN[c === 'kitzW' ? 'kitz-w' : c === 'kitzM' ? 'kitz-m' : quelle[c]]);
    verluste.uebrige += b[c] * (1 - u);
    b[c] *= u;
    if (c.startsWith('kitz')) { verluste.winter += b[c] * WINTER[winter]; b[c] *= 1 - WINTER[winter]; }
  }

  // 4. Luchs: Risse nach der Rehdichte, Kitze mit geringerem Gewicht; höchstens 90 % je Klasse
  const lebend = Object.values(b).reduce((s, x) => s + x, 0);
  const risse = luchsdichte / 100 * km2 * risseJeLuchs(lebend / km2);
  const gewicht = (c) => (c.startsWith('kitz') ? LUCHS.kitz : 1);
  const G = Object.keys(b).reduce((s, c) => s + b[c] * gewicht(c), 0);
  for (const c of Object.keys(b)) {
    const v = G > 0 ? b[c] * Math.min(0.9, risse * gewicht(c) / G) : 0;
    verluste.luchs += v;
    b[c] -= v;
  }

  // 5. Altern: am 1. April rückt jede Klasse auf
  const neu = { schmalreh: b.kitzW, geissErst: b.schmalreh, geiss: b.geissErst + b.geiss, jaehrling: b.kitzM, bock: b.jaehrling + b.bock };
  const hinweise = [];
  if (Object.values(nichtErfuellt).some((x) => x > 1e-9)) hinweise.push('In mindestens einer Klasse gab es weniger Rehe, als du freigegeben hast.');
  if (!th) hinweise.push('Satz Norwegen: gemessene Raten aus Südostnorwegen, nur zum Vergleich. Für Thüringen sind sie nicht belegt.');
  return { klassen: neu, bestand: summe(neu), kitze: { gesetzt, zurJagdzeit: k }, erlegt, nichtErfuellt, verluste, hinweise };
}

// Dichteabhängigkeit wie im Wildmodul, auf 1 bei Referenzdichte gesetzt (die Eichung enthält k0 schon)
function dichtefaktor(N, E, P, K = P.population.kapazitaetVielfaches * E.N) {
  if (!(K > 0)) return 0;
  return Math.max(0, 1 - Math.pow(N / K, P.population.kapazitaetExponent)) / E.k0;
}

/**
 * Kopplung an das Wildmodul: `wildJahr(revier, { rehbestand: REHKLASSEN, … })` oder `jahr(…)`.
 * Der Klassenbestand steht in `revier.rehklassen` (Stück/100 ha) und wird beim ersten Jahr aus w und m angelegt.
 * Abschuss Reh: Zahl, { jung, weiblich, maennlich } wie bisher oder je Klasse { kitz, schmalreh, geiss, jaehrling, bock }.
 * Fallwild, Wolf, Luchs (Stufen) und Austausch rechnet weiter das Wildmodul, gleich für alle Klassen.
 */
export const REHKLASSEN = {
  beginne({ revier, w, m, K, winter }, P = PARAMETER) {
    // Weicht der Bestand vom letzten Klassenstand ab (Schalter war aus), wird je Geschlecht skaliert
    const alt = revier.rehklassen ?? klassenAusBestand(w, m, P);
    const n = skaliere(alt, w, m, P);
    const E = eichung(P);
    const zuwachs = gesetzteKitze(n) * E.kitzueberleben * dichtefaktor(w + m, E, P, K);
    let teil = null;
    let nachher = null;
    return {
      zuwachs,
      abschuss(e) {
        if (!e || typeof e !== 'object' || !ABSCHUSSKLASSEN.some((c) => c in e)) return e;
        pruefe(e, ABSCHUSSKLASSEN, 'Abschussklasse');
        teil = e;
        return { jung: e.kitz || 0, weiblich: (e.schmalreh || 0) + (e.geiss || 0), maennlich: (e.jaehrling || 0) + (e.bock || 0) };
      },
      nachJagd({ zuwachs: z, ist, ueberleben }) {
        const wj = P.population.weibchenanteilZuwachs;
        const geiss = n.geissErst + n.geiss;
        const tw = teil && (teil.schmalreh || 0) + (teil.geiss || 0) > 0 ? { schmalreh: teil.schmalreh || 0, geiss: teil.geiss || 0 } : TEILUNG;
        const tm = teil && (teil.jaehrling || 0) + (teil.bock || 0) > 0 ? { jaehrling: teil.jaehrling || 0, bock: teil.bock || 0 } : { jaehrling: n.jaehrling, bock: n.bock };
        const teile = (x, t) => { const s = Object.values(t).reduce((p, q) => p + q, 0); return Object.fromEntries(Object.entries(t).map(([c, y]) => [c, s > 0 ? x * y / s : 0])); };
        const ew = nimm(teile(ist.weiblich, tw), { schmalreh: n.schmalreh, geiss });
        const em = nimm(teile(ist.maennlich, tm), { jaehrling: n.jaehrling, bock: n.bock });
        const kitze = Math.max(0, z - ist.jung) * ueberleben * (1 - (WINTER[winter ?? 'normal'] ?? 0));
        nachher = {
          schmalreh: kitze * wj,
          geissErst: Math.max(0, n.schmalreh - ew.schmalreh) * ueberleben,
          geiss: Math.max(0, geiss - ew.geiss) * ueberleben,
          jaehrling: kitze * (1 - wj),
          bock: Math.max(0, n.jaehrling + n.bock - em.jaehrling - em.bock) * ueberleben,
        };
        return { w: nachher.schmalreh + nachher.geissErst + nachher.geiss, m: nachher.jaehrling + nachher.bock };
      },
      schliesse(r) {
        r.rehklassen = skaliere(nachher, r.wild.reh.w, r.wild.reh.m, P);
        return { ...r.rehklassen };
      },
    };
  },
};

// Bringt einen Klassenstand auf w weibliche und m männliche Stücke; leere Geschlechter nach der Eichung.
function skaliere(k, w, m, P) {
  const sw = k.schmalreh + k.geissErst + k.geiss;
  const sm = k.jaehrling + k.bock;
  const std = klassenAusBestand(w, m, P);
  return { schmalreh: sw > 0 ? k.schmalreh * w / sw : std.schmalreh, geissErst: sw > 0 ? k.geissErst * w / sw : std.geissErst,
    geiss: sw > 0 ? k.geiss * w / sw : std.geiss, jaehrling: sm > 0 ? k.jaehrling * m / sm : std.jaehrling, bock: sm > 0 ? k.bock * m / sm : std.bock };
}
