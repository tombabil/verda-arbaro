// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Wildbestand je Art auf Revierebene: Dichte (Stück je 100 ha) im Frühjahr, getrennt nach
// weiblichen und männlichen Stücken (feiner tragen die belegten Zuwachsraten nicht).
// Jagdjahr 1. April bis 31. März. Reihenfolge je Jahr:
//   1. Zuwachs Z = r · W · k(N/K)                       (r Verordnung, k Kapazitätsdämpfung)
//   2. Abschuss je Klasse nach Abschussgliederung       (Eingabe, Stück im Revier)
//   3. Fallwild, sonstige Sterblichkeit, Prädation       (Anteile des Restbestands)
//   4. Austausch mit dem Umland: D ← D + e·(D_Umland − D), e = 1 − (1 − A_s/(A_s + A))(1 − e_Abw)
//      A_s Streifgebiet (Kernel 95 %) je Geschlecht, e_Abw Abwanderung junger Rehe (sa-austausch-abwanderung)
// Das Modul verändert keine Bäume; es liefert Zahlen für Verbiss, Schäle und Wirtschaft.

import { PARAMETER, WILDARTEN, ROTWILDGEBIETE } from './parameter.js';
import { jagdrecht } from './jagd.js';
import { praedationsraten } from './praedation.js';

/** Landschaften für das Reh-Streifgebiet (sa-austauschflaeche-reh-landschaft). */
export const LANDSCHAFTEN = ['misch', 'waldgebiet'];

/** Streifgebiet (Kernel 95 %, ha), das den Austausch einer Art und eines Geschlechts bestimmt. */
export function austauschflaeche(art, P = PARAMETER, o = {}) {
  const a = P.arten[art];
  const landschaft = o.landschaft ?? P.raum.landschaftStandard;
  if (!LANDSCHAFTEN.includes(landschaft)) throw new Error(`Wildmodul: unbekannte Landschaft ${landschaft}`);
  if (art === 'reh' && landschaft === 'waldgebiet') return a.austauschflaecheWaldgebiet;
  return o.geschlecht === 'm' ? a.austauschflaeche.maennlich : a.austauschflaeche.weiblich;
}

/**
 * Austauschanteil je Jahr mit dem Umland über die Streifgebiete, e_Raum = A_s / (A_s + A).
 * @param {object} [o] { geschlecht: 'w'|'m' (Standard 'w'), landschaft: 'misch'|'waldgebiet' }
 */
export function austauschanteil(art, flaecheHa, P = PARAMETER, o = {}) {
  const As = austauschflaeche(art, P, o);
  return As / (As + Math.max(flaecheHa, 1e-9));
}

/**
 * Anteil der Abwanderer, die ein Revier der Fläche A verlassen: exp(−(√A/2)/d), d mittlere Distanz
 * (rn-reh-abwanderung-distanz), √A Seitenlänge in km (sa-austausch-abwanderung).
 */
export function abwandererVerlassen(flaecheHa, P = PARAMETER) {
  const seiteKm = Math.sqrt(Math.max(flaecheHa, 0) / 100);
  return Math.exp(-(seiteKm / 2) / P.raum.rehAbwanderung.distanzKm);
}

/**
 * Abwanderungsanteil des Bestands im Jahr (nur Reh belegt): Anteil Abwanderer × Jungtieranteil ×
 * Anteil, der das Revier verlässt (sa-austausch-abwanderung).
 */
export function abwanderungsanteil(art, flaecheHa, jungAnteil, P = PARAMETER, o = {}) {
  if (art !== 'reh') return 0;
  const landschaft = o.landschaft ?? P.raum.landschaftStandard;
  const a = P.raum.rehAbwanderung.anteil[landschaft];
  return a * Math.max(0, Math.min(1, jungAnteil)) * abwandererVerlassen(flaecheHa, P);
}

/** Kommt die Art im Revier vor (Rotwild nur in Einstandsgebieten, Muffel nur mit Vorkommen)? */
export function artVorhanden(art, revier) {
  if (art === 'rot') return revier.rotwildgebiet != null;
  if (art === 'muffel') return !!revier.muffelvorkommen;
  if (art === 'dam') return !!revier.damwildvorkommen;
  return true;
}

/** Landesübliche Frühjahrsdichte (Stück/100 ha) einer Art im Umland des Reviers. */
export function standardDichte(art, revier, P = PARAMETER) {
  if (!artVorhanden(art, revier)) return 0;
  const d = P.arten[art].referenzdichte;
  if (d == null) return 0; // Dam- und Muffelwild: keine belegte Dichte, nur mit Vorgabe
  return d;
}

/**
 * Erzeugt ein Revier.
 * @param {object} o
 * @param {number} o.flaeche_ha Fläche, für die die Wilddichte gilt (Waldfläche des Spielers)
 * @param {number} [o.zusammenhaengend_ha] zusammenhängende Eigentumsfläche (Jagdrecht); Standard flaeche_ha
 * @param {string|null} [o.rotwildgebiet] Schlüssel eines Einstandsgebiets oder null
 * @param {boolean} [o.muffelvorkommen] Revier liegt in einem Muffelwild-Einstandsgebiet
 * @param {boolean} [o.damwildvorkommen] Revier liegt in einem Damwild-Einstandsgebiet
 * @param {object} [o.dichte] Frühjahrsdichte je Art (Stück/100 ha); Standard = Umland
 * @param {object} [o.umland] Dichte im Umland je Art; Standard landesüblich
 * @param {object} [o.aesungsindex] Lebensraum: 1 = landesüblich (Spielregler), skaliert die Kapazität
 * @param {'misch'|'waldgebiet'} [o.landschaft] Landschaft für das Reh-Streifgebiet (Standard misch)
 */
export function erzeugeRevier(o, P = PARAMETER) {
  if (!(o.flaeche_ha > 0)) throw new Error('Wildmodul: flaeche_ha muss positiv sein');
  if (o.landschaft != null && !LANDSCHAFTEN.includes(o.landschaft)) throw new Error(`Wildmodul: unbekannte Landschaft ${o.landschaft}`);
  if (o.rotwildgebiet != null && !ROTWILDGEBIETE[o.rotwildgebiet]) {
    throw new Error(`Wildmodul: unbekanntes Rotwild-Einstandsgebiet ${o.rotwildgebiet}`);
  }
  const revier = {
    flaeche_ha: o.flaeche_ha,
    zusammenhaengend_ha: o.zusammenhaengend_ha ?? o.flaeche_ha,
    rotwildgebiet: o.rotwildgebiet ?? null,
    muffelvorkommen: !!o.muffelvorkommen,
    damwildvorkommen: !!o.damwildvorkommen,
    aesungsindex: o.aesungsindex ?? 1,
    landschaft: o.landschaft ?? P.raum.landschaftStandard,
    jahr: o.jahr ?? 0,
    wild: {},
    umland: {},
    protokoll: [],
  };
  revier.jagdrecht = jagdrecht(revier.zusammenhaengend_ha, P);
  for (const a of WILDARTEN) {
    const u = o.umland?.[a] ?? standardDichte(a, revier, P);
    revier.umland[a] = artVorhanden(a, revier) ? u : 0;
    const d = artVorhanden(a, revier) ? (o.dichte?.[a] ?? revier.umland[a]) : 0;
    const w = P.population.weibchenanteilZuwachs;
    revier.wild[a] = { w: d * w, m: d * (1 - w) };
  }
  return revier;
}

/** Frühjahrsdichte (Stück/100 ha) je Art. */
export function dichten(revier) {
  const d = {};
  for (const a of WILDARTEN) d[a] = revier.wild[a].w + revier.wild[a].m;
  return d;
}

/** Lebensraumkapazität (Stück/100 ha): Vielfaches der Referenzdichte × Äsungsindex. */
export function kapazitaet(art, revier, P = PARAMETER) {
  const ref = P.arten[art].referenzdichte ?? (revier.umland[art] || 0);
  return P.population.kapazitaetVielfaches * ref * revier.aesungsindex;
}

/** Dämpfung des Zuwachses k = max(0, 1 − (N/K)^θ). */
export function kapazitaetsfaktor(n, K, P = PARAMETER) {
  if (!(K > 0)) return n > 0 ? 0 : 1;
  return Math.max(0, 1 - Math.pow(n / K, P.population.kapazitaetExponent));
}

/**
 * Abschuss, der eine Dichte d (Stück/100 ha, ausgeglichenes Geschlechterverhältnis) ohne Austausch
 * stabil hält, in Stück je 100 ha und Jahr (ohne Fallwild).
 */
export function gleichgewichtsAbschuss(art, d, P = PARAMETER, aesungsindex = 1) {
  // Stabil: N = (N + Z − A)(1 − φ)(1 − m)  →  A = N + Z − N / ((1 − φ)(1 − m))
  const a = P.arten[art];
  const w = P.population.weibchenanteilZuwachs;
  const K = P.population.kapazitaetVielfaches * (a.referenzdichte ?? d) * aesungsindex;
  const zuwachs = a.zuwachsrate * w * d * kapazitaetsfaktor(d, K, P);
  return Math.max(0, d + zuwachs - d / ((1 - a.fallwildRate) * (1 - a.sterblichkeit)));
}

/**
 * Prädationsrate je Art aus der Eingabe (Zahl für alle Arten wie bisher, Objekt je Art oder Stufe).
 * Wolf und Luchs zusammen höchstens 0,9.
 */
export function praedationJeArt(eingabe, revier, P = PARAMETER) {
  const d = dichten(revier);
  const stufen = {};
  const je = {};
  for (const tier of ['wolf', 'luchs']) {
    const x = eingabe?.[tier];
    if (typeof x === 'string') stufen[tier] = x;
    else je[tier] = x;
  }
  const aus = (stufen.wolf || stufen.luchs) ? praedationsraten({ dichte: d, ...stufen }, P) : null;
  const wert = (tier, art) => {
    if (stufen[tier]) return aus[tier][art];
    const x = je[tier];
    if (typeof x === 'number') return x;
    if (x && typeof x === 'object') return x[art] || 0;
    return 0;
  };
  return Object.fromEntries(WILDARTEN.map((art) => [art, Math.min(0.9, wert('wolf', art) + wert('luchs', art))]));
}

// Poisson-Ziehung mit übergebener Zufallsfunktion (Knuth bis 30, darüber Normalnäherung).
function poisson(mittel, zufall) {
  if (mittel <= 0) return 0;
  if (mittel > 30) {
    const u1 = Math.max(zufall(), 1e-12);
    const u2 = zufall();
    const n = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    return Math.max(0, Math.round(mittel + Math.sqrt(mittel) * n));
  }
  const L = Math.exp(-mittel);
  let k = 0;
  let p = 1;
  do { k += 1; p *= zufall(); } while (p > L);
  return k - 1;
}

/**
 * Ein Jagdjahr für alle Wildarten. Verändert `revier.wild` und hängt einen Protokolleintrag an.
 * @param {object} revier
 * @param {object} [e] Eingaben
 * @param {object} [e.abschuss] Abschuss je Art in Stück im Revier (Zahl oder { jung, weiblich, maennlich });
 *   nur bei Eigenjagd wirksam
 * @param {object} [e.abschussGenossenschaft] Abschuss je Art in Stück, den der Gemeinschaftsjagdbezirk
 *   auf der Fläche erbringt; Standard: landesüblicher Gleichgewichtsabschuss
 * @param {object} [e.praedation] { wolf, luchs }: je Tier entweder eine Zahl (zusätzliche Sterblichkeit je Jahr
 *   für alle Arten, wie bisher), ein Objekt je Art { reh: …, rot: … } oder eine Stufe 'keine'|'niedrig'|'mittel'|'hoch'
 *   (wählbare Annahme, praedation.js; Raten aus der Frühjahrsdichte)
 * @param {object} [e.rehbestand] Zusatzmodul Altersklassen Rehwild (REHKLASSEN aus zusatz/rehbestand/index.js); ohne
 *   diese Eingabe rechnet das Rehwild wie bisher
 * @param {object} [e.umland] neue Umlanddichten je Art (sonst unverändert)
 * @param {boolean} [e.stochastisch] Zuwachs und Fallwild als Poisson-Ziehung ganzer Stücke
 * @param {function} [zufall] Zufallsfunktion in [0, 1); Pflicht bei stochastisch
 */
export function wildJahr(revier, e = {}, zufall = null, P = PARAMETER) {
  if (e.stochastisch && typeof zufall !== 'function') throw new Error('Wildmodul: stochastisch braucht zufall');
  if (e.umland) Object.assign(revier.umland, e.umland);
  const A = revier.flaeche_ha;
  const je100 = 100 / A;
  const ergebnis = { jahr: revier.jahr, jagdrecht: revier.jagdrecht, arten: {} };
  const praed = praedationJeArt(e.praedation, revier, P);

  for (const art of WILDARTEN) {
    const a = P.arten[art];
    const s = revier.wild[art];
    const vorher = s.w + s.m;
    const r = { dichteVorher: vorher };

    // 1. Zuwachs
    const K = kapazitaet(art, revier, P);
    let zuwachs = a.zuwachsrate * s.w * kapazitaetsfaktor(vorher, K, P);
    // Zusatzmodul Altersklassen Rehwild (zusatz/rehbestand), nur wenn der Aufrufer es übergibt
    const klassen = art === 'reh' && e.rehbestand ? e.rehbestand.beginne({ revier, w: s.w, m: s.m, K, winter: e.winter }, P) : null;
    if (klassen) zuwachs = klassen.zuwachs;
    if (e.stochastisch) zuwachs = poisson(zuwachs / je100, zufall) * je100;

    // 2. Abschuss (Stück im Revier → je 100 ha). Eingabe als Zahl (Verteilung nach der Richtwert-
    //    Gliederung der Verordnung) oder als { jung, weiblich, maennlich }. Ohne Eingabe: landesüblicher,
    //    bestandserhaltender Abschuss mit gleichem Anteil beider Geschlechter am Altwild (siehe README).
    let quelle;
    let eingabe;
    if (revier.jagdrecht === 'eigenjagd') {
      quelle = 'spieler';
      eingabe = e.abschuss?.[art];
    } else {
      quelle = 'jagdgenossenschaft';
      eingabe = e.abschussGenossenschaft?.[art];
    }
    if (klassen) eingabe = klassen.abschuss(eingabe);
    let soll;
    let g;
    if (eingabe == null) {
      soll = gleichgewichtsAbschuss(art, revier.umland[art], P, revier.aesungsindex) / je100;
      const gj = a.gliederung.jung;
      g = { jung: gj, weiblich: (1 - gj) / 2, maennlich: (1 - gj) / 2 };
    } else if (typeof eingabe === 'number') {
      soll = eingabe;
      g = a.gliederung;
    } else {
      soll = (eingabe.jung || 0) + (eingabe.weiblich || 0) + (eingabe.maennlich || 0);
      g = soll > 0
        ? { jung: (eingabe.jung || 0) / soll, weiblich: (eingabe.weiblich || 0) / soll, maennlich: (eingabe.maennlich || 0) / soll }
        : a.gliederung;
    }
    const soll100 = Math.max(0, soll) * je100;
    const verfuegbar = { jung: zuwachs, weiblich: s.w, maennlich: s.m };
    const ist = {};
    let fehlt = 0;
    for (const k of ['jung', 'weiblich', 'maennlich']) {
      ist[k] = Math.min(verfuegbar[k], soll100 * g[k]);
      fehlt += soll100 * g[k] - ist[k];
    }
    // Was in einer Klasse fehlt, wird aus den anderen Klassen nach Verfügbarkeit genommen.
    if (fehlt > 1e-12) {
      const rest = { jung: verfuegbar.jung - ist.jung, weiblich: verfuegbar.weiblich - ist.weiblich, maennlich: verfuegbar.maennlich - ist.maennlich };
      const summeRest = rest.jung + rest.weiblich + rest.maennlich;
      const nehmen = Math.min(fehlt, summeRest);
      for (const k of Object.keys(rest)) if (summeRest > 0) ist[k] += nehmen * rest[k] / summeRest;
      fehlt -= nehmen;
    }
    const abschuss100 = ist.jung + ist.weiblich + ist.maennlich;

    // 3. Restbestand bis zum nächsten Frühjahr
    const wj = P.population.weibchenanteilZuwachs;
    let w = s.w - ist.weiblich + (zuwachs - ist.jung) * wj;
    let m = s.m - ist.maennlich + (zuwachs - ist.jung) * (1 - wj);
    const rest = w + m;
    // Fallwild (Teil der Strecke): feste Rate φ des Restbestands, aus dem Fallwildanteil der Strecke
    // im Referenzgleichgewicht abgeleitet (parameter.js).
    let fallwild = a.fallwildRate * rest;
    if (e.stochastisch) fallwild = Math.min(rest, poisson(fallwild / je100, zufall) * je100);
    const ueberleben = rest > 0 ? Math.max(0, (rest - fallwild) / rest) * (1 - a.sterblichkeit) * (1 - praed[art]) : 0;
    const praedationVerlust = rest > 0 ? Math.max(0, rest - fallwild) * (1 - a.sterblichkeit) * praed[art] : 0;
    w *= ueberleben;
    m *= ueberleben;

    if (klassen) ({ w, m } = klassen.nachJagd({ zuwachs, ist, ueberleben }));

    // 4. Austausch mit dem Umland (je Geschlecht, Umland mit ausgeglichenem Verhältnis): Streifgebiete
    //    (Kernel 95 % je Geschlecht) und beim Reh die Abwanderung der Jungtiere
    const opt = { landschaft: revier.landschaft };
    const jungAnteil = rest > 0 ? Math.max(0, zuwachs - ist.jung) / rest : 0;
    const eAbw = artVorhanden(art, revier) ? abwanderungsanteil(art, A, jungAnteil, P, opt) : 0;
    const exW = artVorhanden(art, revier) ? 1 - (1 - austauschanteil(art, A, P, { ...opt, geschlecht: 'w' })) * (1 - eAbw) : 0;
    const exM = artVorhanden(art, revier) ? 1 - (1 - austauschanteil(art, A, P, { ...opt, geschlecht: 'm' })) * (1 - eAbw) : 0;
    const uw = revier.umland[art] * wj;
    const um = revier.umland[art] * (1 - wj);
    w += exW * (uw - w);
    m += exM * (um - m);
    revier.wild[art] = { w: Math.max(0, w), m: Math.max(0, m) };
    if (klassen) r.klassen = klassen.schliesse(revier);

    r.zuwachs = zuwachs;
    r.abschussQuelle = quelle;
    r.abschussSoll = soll; // Stück im Revier
    r.abschuss = abschuss100 / je100; // Stück im Revier
    r.abschussKlassen = { jung: ist.jung / je100, weiblich: ist.weiblich / je100, maennlich: ist.maennlich / je100 };
    r.nichtErfuellt = fehlt / je100;
    r.fallwild = fallwild / je100;
    r.strecke = r.abschuss + r.fallwild;
    r.streckeJe100ha = abschuss100 + fallwild;
    // Wildbret aufgebrochen, nur erlegte Stücke (Fallwild zählt nicht)
    r.wildbretKg = (ist.jung * a.wildbret.jung + ist.weiblich * a.wildbret.weiblich + ist.maennlich * a.wildbret.maennlich) / je100;
    r.austauschanteil = (exW + exM) / 2;
    r.austauschanteilKlassen = { weiblich: exW, maennlich: exM, abwanderung: eAbw };
    r.praedation = praed[art];
    r.praedationVerlust = praedationVerlust / je100; // Stück im Revier
    r.dichteNachher = revier.wild[art].w + revier.wild[art].m;
    ergebnis.arten[art] = r;
  }
  revier.protokoll.push({ jahr: revier.jahr, dichte: dichten(revier), strecke: Object.fromEntries(WILDARTEN.map((x) => [x, ergebnis.arten[x].strecke])) });
  revier.jahr += 1;
  return ergebnis;
}
