// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Niederwild und Raubwild: Fuchs, Dachs, Waschbär, Feldhase, Rebhuhn als eigenes Teilmodul.
// Einfache Bestandsgleichungen je Jahr nach dem Eintrag „Prädatorenbejagung und Niederwild“
// (wissen/wild-jagd/praedatorenbejagung-wirkung.md, Bedeutung für die Simulation). Das Teilmodul hat
// einen eigenen Revierzustand und berührt das Schalenwild (population.js) nicht.
//
// Jeder Wert trägt Kennung und Status mit (belegt, schaetzung, spielannahme …), damit die Trennung von
// belegten Werten und Spielannahmen in jeder Rückgabe sichtbar bleibt. Die Wirkung der Fuchsbejagung auf
// Bodenbrüter ist streitig; sie läuft über die wählbare Annahme `fuchswirkung` (Standard vorsichtig).
//
// Dazu eine Datentabelle zur Störung des Wilds durch Besucher (nur Daten, keine Wirkung im Modell).

import { kennwert, kenneintrag } from './parameter.js';

/** Arten dieses Teilmoduls. */
export const NIEDERWILD_ARTEN = Object.freeze(['fuchs', 'dachs', 'waschbaer', 'feldhase', 'rebhuhn']);

// Wert mit Kennung und Status (aus dem Datensatz der Wissensbasis bzw. annahmen.json).
function kw(id, wert) {
  const e = kenneintrag(id);
  const zahlhaft = typeof e.wert === 'number' || Array.isArray(e.spanne);
  const w = wert !== undefined ? wert : (zahlhaft ? kennwert(id) : e.wert); // Formannahmen tragen Text
  return Object.freeze({
    kennung: id,
    groesse: e.groesse,
    wert: w,
    spanne: Array.isArray(e.spanne) ? Object.freeze([...e.spanne]) : null,
    einheit: e.einheit,
    status: e.status,
  });
}

// --- Parameter (beim Laden gebaut, damit BENUTZT vollständig ist) ---------------------------------

function baueNiederwildParameter() {
  // Fuchs (Gleichung 1)
  const lambdaMax = kw('wa-fuchs-lambda-max-frankreich');
  const fuchs = {
    zuwachs: Object.freeze({ ...lambdaMax, wert: lambdaMax.wert - 1, einheit: 'Anteil je Jahr', hinweis: 'λmax − 1 einschließlich Zuwanderung' }),
    kapazitaet: kw('sa-nw-fuchs-kapazitaet'),
    start: kw('wa-fuchs-altfuechse-je-100ha-th-schaetzung'),
    untergrenze: kw('sa-nw-fuchs-untergrenze'),
    kopplungVollflaeche: kw('sa-nw-fuchs-kopplung-vollflaeche'),
    // Entnahme Februar–Juni bis zum nächsten Februar voll ausgeglichen, Juli–Januar wirksam (Anmerkung der Kennzahl)
    saisonKompensation: kw('wa-fuchs-entnahme-erhalt-frankreich'),
    vergleichTragfaehigkeitFrankreich: kw('wa-fuchs-tragfaehigkeit-frankreich'),
    streckeThueringen: kw('wa-fuchs-strecke-je-100ha-th-2024-25'),
  };
  // Dachs (Gleichung 2, seit 24.12.2026 mit gemessenem Zuwachs; Herleitung sa-nw-dachs-gleichgewicht):
  //   N' = N + b·N − s·N·(N/N0) − Strecke. b: Geburten (Hakel). s: sonstige Verluste (Alttiere, Verkehr) beim Bestand N0,
  //   so gewählt, dass die Thüringer Jagdstrecke ohne Fallwild den Bestand N0 hält.
  const geheckeDachs = kw('wa-dachs-gehecke-th-2019');
  const jeGeheck = kw('sa-nw-dachs-altdachse-je-geheck');
  const zuwachsDachs = kw('nr3-dachs-zuwachs-hakel');
  const b = zuwachsDachs.wert / 100;
  const n0 = geheckeDachs.wert * jeGeheck.wert;
  const fallwildDachs = kw('wa-fallwild-dachs-anteil-bund');
  const gleichgewicht = kw('sa-nw-dachs-gleichgewicht');
  const jagdstrecke = kennwert('wa-dachs-strecke-th-2024-25') * (1 - fallwildDachs.wert) * 100 / kennwert('wa-jagdbezirksflaeche-th');
  const s = b - jagdstrecke / n0;
  const abgeleitet = (groesse, wert, einheit) => Object.freeze({ kennung: gleichgewicht.kennung, groesse, wert, spanne: null, einheit, status: 'spielannahme' });
  const dachs = {
    zuwachs: Object.freeze({ ...zuwachsDachs, wert: b, spanne: Object.freeze(zuwachsDachs.spanne.map((x) => x / 100)), einheit: 'Anteil je Jahr' }),
    sonstigeVerluste: abgeleitet('Sonstige Verluste (Alttiere, Fall- und Unfallwild) beim Startbestand', s, 'Anteil je Jahr'),
    kapazitaet: abgeleitet('Bestand ohne Jagd (Geburten = sonstige Verluste)', n0 * b / s, 'Dachse je 100 ha'),
    jagdstreckeThueringen: Object.freeze({
      kennung: 'wa-dachs-strecke-th-2024-25 × (1 − wa-fallwild-dachs-anteil-bund) ÷ wa-jagdbezirksflaeche-th',
      groesse: 'Jagdstrecke Dachs ohne Fallwild', wert: jagdstrecke, spanne: null, einheit: 'Dachse je 100 ha Jagdbezirksfläche', status: 'schaetzung',
    }),
    start: Object.freeze({
      kennung: `${geheckeDachs.kennung} × ${jeGeheck.kennung}`,
      groesse: 'Startdichte Altdachse (Geheckdichte × Altdachse je Geheck)',
      wert: geheckeDachs.wert * jeGeheck.wert,
      spanne: null,
      einheit: 'Dachse je 100 ha',
      status: 'schaetzung',
    }),
    gehecke: geheckeDachs,
    jeGeheck,
    fallwildAnteil: fallwildDachs,
    streckeThueringen: kw('wa-dachs-strecke-je-100ha-th-2024-25'),
  };
  // Waschbär (Gleichung 3); Müritz-Dichte in Tieren je km² = je 100 ha
  const waschbaer = {
    zuwachs: Object.freeze({ ...kw('wa-waschbaer-zuwachs-unbejagt-mueritz'), wert: kennwert('wa-waschbaer-zuwachs-unbejagt-mueritz') / 100, einheit: 'Anteil je Jahr' }),
    kapazitaetMueritz: kw('wa-waschbaer-dichte-mueritz'),
    kapazitaetTrocken: kw('sa-nw-waschbaer-kapazitaet-trocken'),
    start: kw('sa-nw-waschbaer-start'),
    streifgebietFloater: kw('wa-waschbaer-streifgebiet-floater-max'),
    jagdKopplung: kw('sa-nw-waschbaer-jagd-kopplung'),
    fangAnteilBund: kw('wa-waschbaer-fangjagd-anteil-bund'),
    hoehlenbrueter: kw('wa-waschbaer-praedation-jungvoegel-anteil'),
    hoehlenbrueterForm: kw('sa-nw-waschbaer-hoehlenbrueter-form'),
  };
  // Feldhase (Gleichung 5): Nettozuwachs z0 aus der Thüringer Reihe der Referenzgebiete
  const jahre = [2020, 2021, 2022, 2023, 2024];
  const reihe = jahre.map((j) => {
    const fr = kw(`wa-feldhase-dichte-referenz-th-fruehjahr-${j}`);
    const he = kw(`wa-feldhase-dichte-referenz-th-herbst-${j}`);
    return Object.freeze({ jahr: j, fruehjahr: fr.wert, herbst: he.wert, z: he.wert / fr.wert - 1 });
  });
  const mittel = (xs) => xs.reduce((s, x) => s + x, 0) / xs.length;
  const feldhase = {
    reihe: Object.freeze(reihe),
    z0: Object.freeze({
      kennung: 'wa-feldhase-dichte-referenz-th-{fruehjahr,herbst}-2020…2024',
      groesse: 'Nettozuwachs Frühjahr–Herbst, Mittel der Thüringer Referenzgebiete 2020–2024 (eigene Rechnung)',
      wert: mittel(reihe.map((r) => r.z)),
      spanne: Object.freeze([Math.min(...reihe.map((r) => r.z)), Math.max(...reihe.map((r) => r.z))]),
      einheit: 'Anteil',
      status: 'belegt',
    }),
    start: Object.freeze({
      kennung: 'wa-feldhase-dichte-referenz-th-fruehjahr-2020…2024',
      groesse: 'Startdichte Frühjahr, Mittel der Thüringer Referenzgebiete 2020–2024 (eigene Rechnung)',
      wert: mittel(reihe.map((r) => r.fruehjahr)),
      spanne: null,
      einheit: 'Hasen je 100 ha Offenland',
      status: 'belegt',
    }),
    winterueberleben: kw('sa-nw-feldhase-winterueberleben'),
    koeffBlueh: kw('sa-nw-feldhase-koeff-blueh'),
    koeffWald: kw('sa-nw-feldhase-koeff-wald'),
    obergrenze: kw('sa-nw-feldhase-obergrenze'),
    junghasenUeberleben: kw('wa-junghasen-ueberleben-1-monat'),
  };
  // Rebhuhn (Gleichung 6) und Wirkung auf Bodenbrüter
  const stufen = kenneintrag('sa-nw-rebhuhn-lambda-stufen');
  const rebhuhn = {
    start: kw('wa-rebhuhn-paardichte-th-2021'),
    lambdaStufen: Object.freeze({
      kennung: stufen.id, groesse: stufen.groesse, status: stufen.status, einheit: stufen.einheit, spanne: null,
      wert: Object.freeze(Object.entries(stufen.wert).map(([p, l]) => Object.freeze([Number(p), l])).sort((a, b) => a[0] - b[0])),
    }),
    obergrenze: kw('sa-nw-rebhuhn-obergrenze'),
    zuschlag: kw('sa-nw-rebhuhn-praedatorenzuschlag'),
    zuschlagSchwelle: kw('sa-nw-rebhuhn-zuschlag-schwelle'),
    zuschlagJahre: kw('sa-nw-rebhuhn-zuschlag-jahre'),
    nestueberlebenBluehflaeche: kw('wa-rebhuhn-nestueberleben-bluehflaeche'),
    nestueberlebenRain: kw('wa-rebhuhn-nestueberleben-hecke-rain'),
  };
  const kiebitzAussen = kw('wa-zaun-kiebitz-schlupf-aussen');
  const kiebitzHavelland = kw('wa-kiebitz-schlupf-havelland');
  const bodenbrueter = {
    fuchswirkung: kw('sa-nw-fuchswirkung-bodenbrueter'),
    fuchsanteil: kw('sa-nw-nestverlust-fuchsanteil'),
    // Grundverlust p0 je Lebensraum: Bergwald = Kunstnester in 21 Tagen; Offenland = Kiebitzgelege ohne Zaun
    p0: Object.freeze({
      bergwald: kw('wa-kunstnest-raub-schwarzwald'),
      offenland: Object.freeze({
        kennung: `1 − ${kiebitzAussen.kennung}`,
        groesse: 'Gelegeverlust Kiebitz außerhalb Zaun (alle Ursachen)',
        wert: 1 - kiebitzAussen.wert,
        spanne: Object.freeze([1 - kiebitzAussen.wert, 1 - kiebitzHavelland.wert]),
        einheit: 'Anteil',
        status: kiebitzAussen.status,
      }),
    }),
    zaunSchlupf: kw('wa-zaun-kiebitz-schlupf-innen'),
  };
  return Object.freeze({ fuchs, dachs, waschbaer, feldhase, rebhuhn, bodenbrueter });
}

/** Parameter des Teilmoduls; jeder Wert mit Kennung und Status. */
export const NIEDERWILD_PARAMETER = baueNiederwildParameter();

// --- Hilfsfunktionen ------------------------------------------------------------------------------

const P = NIEDERWILD_PARAMETER;
const zwischen = (x, a, b) => Math.min(b, Math.max(a, x));

function pruefeZufall(zufall) {
  if (zufall == null) return null;
  if (typeof zufall !== 'function') throw new Error('Niederwild: zufall muss eine Funktion sein');
  return () => {
    const u = zufall();
    if (!(u >= 0 && u < 1)) throw new Error(`Niederwild: Zufallswert ${u} nicht in [0, 1)`);
    return u;
  };
}

/** Entnahme einer Art als { abschuss, fang, februarBisJuni } in Stück; eine Zahl gilt als Abschuss Juli–Januar. */
function entnahmeLesen(x) {
  if (x == null) return { abschuss: 0, fang: 0, februarBisJuni: 0, summe: 0 };
  if (typeof x === 'number') x = { abschuss: x };
  const abschuss = Math.max(0, x.abschuss || 0);
  const fang = Math.max(0, x.fang || 0);
  const summe = abschuss + fang;
  const februarBisJuni = zwischen(x.februarBisJuni || 0, 0, summe);
  return { abschuss, fang, februarBisJuni, summe };
}

/**
 * Revierkopplung der Fuchsentnahme: Anteil, der auf den örtlichen Bestand wirkt (Spielannahme).
 * @param {number} koordiniert_ha koordiniert bejagte Fläche (eigenes Revier plus mitziehende Nachbarn)
 */
export function niederwildFuchsKopplung(koordiniert_ha) {
  return zwischen(koordiniert_ha / P.fuchs.kopplungVollflaeche.wert, 0, 1);
}

/**
 * Wirksamer Anteil der Waschbärentnahme (Spielannahme): an einer Insel 1, sonst Fläche / größtes
 * Streifgebiet nicht etablierter Rüden (sie füllen frei gewordene Reviere auf).
 */
export function niederwildWaschbaerKopplung(koordiniert_ha, insel = false) {
  if (insel) return 1;
  return zwischen(koordiniert_ha / P.waschbaer.streifgebietFloater.wert, 0, 1);
}

/** Tragfähigkeit Waschbär je 100 ha; `gewaesser` 0 = trockener Mittelgebirgswald, 1 = gewässerreicher Laubwald. */
export function niederwildWaschbaerKapazitaet(gewaesser = 0) {
  const g = zwischen(gewaesser, 0, 1);
  const f = P.waschbaer.kapazitaetTrocken.wert;
  return P.waschbaer.kapazitaetMueritz.wert * (f + (1 - f) * g);
}

/** Grundfaktor λ des Rebhuhns aus dem Blüh- und Bracheanteil (Prozent), Stützstellen linear verbunden. */
export function niederwildRebhuhnLambda(bluehBracheProzent) {
  const s = P.rebhuhn.lambdaStufen.wert;
  const x = Math.max(0, bluehBracheProzent);
  if (x <= s[0][0]) return s[0][1];
  for (let i = 1; i < s.length; i++) {
    if (x <= s[i][0]) {
      const [x0, y0] = s[i - 1];
      const [x1, y1] = s[i];
      return y0 + (y1 - y0) * (x - x0) / (x1 - x0);
    }
  }
  return s[s.length - 1][1];
}

/** Nettozuwachs z des Feldhasen (Frühjahr → Herbst) für Lebensraum und Grundwert z0. */
export function niederwildFeldhaseZuwachs(lebensraum = {}, z0 = P.feldhase.z0.wert) {
  return z0 + P.feldhase.koeffBlueh.wert * (lebensraum.bluehBracheProzent || 0)
    - P.feldhase.koeffWald.wert * (lebensraum.waldProzent || 0);
}

/**
 * Nestverlust von Bodenbrütern (Anteil). Bei voller Fuchswirkung (a = 1) gilt die Formel des Eintrags
 * p = p0 · (0,43 · N/K + 0,57); allgemein p = p0 · (1 − 0,43 · a · (1 − N/K)).
 * @param {object} o { fuchsdichte, lebensraum: 'bergwald' | 'offenland', fuchswirkung, zaun }
 */
export function niederwildNestverlust(o = {}) {
  const art = o.lebensraum || 'offenland';
  const p0e = P.bodenbrueter.p0[art];
  if (!p0e) throw new Error(`Niederwild: unbekannter Lebensraum ${art}`);
  if (o.zaun) {
    return { anteil: 1 - P.bodenbrueter.zaunSchlupf.wert, grundlage: [P.bodenbrueter.zaunSchlupf], status: 'belegt' };
  }
  const a = zwischen(o.fuchswirkung ?? P.bodenbrueter.fuchswirkung.wert, 0, 1);
  const n = o.fuchsdichte ?? P.fuchs.start.wert;
  const rel = zwischen(n / P.fuchs.kapazitaet.wert, 0, 1);
  const anteil = p0e.wert * (1 - P.bodenbrueter.fuchsanteil.wert * a * (1 - rel));
  return {
    anteil,
    grundverlust: p0e.wert,
    fuchswirkung: a,
    grundlage: [p0e, P.bodenbrueter.fuchsanteil, P.bodenbrueter.fuchswirkung, P.fuchs.kapazitaet],
    status: 'umstritten',
  };
}

// --- Revier und Jahresschritt ----------------------------------------------------------------------

/**
 * Eigener Revierzustand des Niederwilds (unabhängig vom Schalenwildrevier).
 * @param {object} o flaeche_ha, offenland_ha (Standard Fläche × (1 − Waldanteil)), lebensraum
 *   { waldProzent (Standard 100), bluehBracheProzent (am Offenland), gewaesser 0–1, insel },
 *   koordiniert_ha (Standard: eigene Fläche), dichte (Startwerte je 100 ha), fuchswirkung (0–1)
 */
export function erzeugeNiederwildRevier(o = {}) {
  const flaeche_ha = o.flaeche_ha;
  if (!(flaeche_ha > 0)) throw new Error('Niederwild: flaeche_ha fehlt');
  const lebensraum = {
    waldProzent: 100, bluehBracheProzent: 0, gewaesser: 0, insel: false, ...(o.lebensraum || {}),
  };
  const offenland_ha = o.offenland_ha ?? flaeche_ha * (1 - zwischen(lebensraum.waldProzent, 0, 100) / 100);
  const startWb = P.waschbaer.start.wert * niederwildWaschbaerKapazitaet(lebensraum.gewaesser);
  const d = o.dichte || {};
  return {
    flaeche_ha,
    offenland_ha,
    koordiniert_ha: o.koordiniert_ha ?? flaeche_ha,
    lebensraum,
    fuchswirkung: o.fuchswirkung ?? P.bodenbrueter.fuchswirkung.wert,
    dichte: {
      fuchs: d.fuchs ?? P.fuchs.start.wert,
      dachs: d.dachs ?? P.dachs.start.wert,
      waschbaer: d.waschbaer ?? startWb,
      feldhase: offenland_ha > 0 ? (d.feldhase ?? P.feldhase.start.wert) : 0,
      rebhuhn: offenland_ha > 0 ? (d.rebhuhn ?? P.rebhuhn.start.wert) : 0,
    },
    zuschlagJahre: 0,
    jahr: 0,
    protokoll: [],
  };
}

/** Aktuelle Dichten (Frühjahr) des Niederwildreviers, je 100 ha. */
export function niederwildDichten(revier) {
  return { ...revier.dichte };
}

function streckeAngabe(e, flaeche, extra = {}) {
  return {
    stueck: e.summe,
    je100ha: flaeche > 0 ? e.summe * 100 / flaeche : 0,
    abschuss: e.abschuss,
    fang: e.fang,
    fangAnteil: e.summe > 0 ? e.fang / e.summe : 0,
    ...extra,
  };
}

function fuchsSchritt(N, e, flaeche, kopplung, seuche) {
  const r = P.fuchs.zuwachs.wert;
  const K = P.fuchs.kapazitaet.wert;
  const zu = r * N * (1 - N / K);
  const je100 = (x) => x * 100 / flaeche;
  const wirksamRoh = kopplung * je100(e.summe - e.februarBisJuni); // Februar–Juni: w = 0
  const ohneJagd = N + zu;
  const boden = P.fuchs.untergrenze.wert * K;
  const nachJagd = Math.max(ohneJagd - wirksamRoh, Math.min(ohneJagd, boden));
  const wirksam = ohneJagd - nachJagd;
  const nachher = Math.max(0, nachJagd * (1 - seuche));
  return {
    dichteVorher: N,
    dichteNachher: nachher,
    einheit: 'Füchse je 100 ha (Frühjahr)',
    zuwachs: zu,
    strecke: streckeAngabe(e, flaeche, { februarBisJuni: e.februarBisJuni }),
    kopplung,
    wirksameEntnahmeJe100ha: wirksam,
    kompensiertJe100ha: je100(e.summe) - wirksam,
    untergrenzeErreicht: wirksamRoh > wirksam + 1e-12,
    seuche,
    grundlage: [P.fuchs.zuwachs, P.fuchs.kapazitaet, P.fuchs.untergrenze, P.fuchs.kopplungVollflaeche, P.fuchs.saisonKompensation],
  };
}

function dachsSchritt(N, e, flaeche, seuche) {
  const b = P.dachs.zuwachs.wert;
  const K = P.dachs.kapazitaet.wert;
  const geburten = b * N;
  const sonstige = geburten * N / K; // = s · N · (N/N0)
  const zu = geburten - sonstige;
  const E = e.summe * 100 / flaeche;
  const real = Math.min(E, Math.max(0, N + zu));
  const nachher = Math.max(0, (N + zu - real) * (1 - seuche));
  const f = P.dachs.fallwildAnteil.wert;
  return {
    dichteVorher: N,
    dichteNachher: nachher,
    einheit: 'Dachse je 100 ha (Frühjahr)',
    zuwachs: zu, // netto: Geburten − sonstige Verluste
    geburten,
    sonstigeVerluste: sonstige,
    strecke: streckeAngabe(e, flaeche, {
      erfuellt: E > 0 ? real / E : 1,
      // Hochrechnung der Gesamtstrecke mit Fall- und Unfallwild nach dem Bundesanteil (nur Angabe)
      mitFallwildStueck: { wert: (real * flaeche / 100) / (1 - f), status: 'schaetzung', kennung: P.dachs.fallwildAnteil.kennung },
    }),
    nachhaltigHoechstensJe100ha: b * K / 4,
    seuche,
    grundlage: [P.dachs.zuwachs, P.dachs.sonstigeVerluste, P.dachs.kapazitaet, P.dachs.start, P.dachs.fallwildAnteil],
  };
}

function waschbaerSchritt(N, e, flaeche, lebensraum, koordiniert_ha, seuche) {
  const r = P.waschbaer.zuwachs.wert;
  const K = niederwildWaschbaerKapazitaet(lebensraum.gewaesser);
  const zu = r * N * (1 - N / K);
  const kopplung = niederwildWaschbaerKopplung(koordiniert_ha, lebensraum.insel);
  const E = e.summe * 100 / flaeche;
  const wirksam = Math.min(kopplung * E, Math.max(0, N + zu));
  const nachher = Math.max(0, (N + zu - wirksam) * (1 - seuche));
  const [lo, hi] = P.waschbaer.hoehlenbrueter.spanne;
  const rel = N / P.waschbaer.kapazitaetMueritz.wert;
  return {
    dichteVorher: N,
    dichteNachher: nachher,
    einheit: 'Waschbären je 100 ha',
    kapazitaet: K,
    zuwachs: zu,
    strecke: streckeAngabe(e, flaeche),
    kopplung,
    wirksameEntnahmeJe100ha: wirksam,
    kompensiertJe100ha: E - wirksam,
    wirkung: {
      hoehlenbrueterJungvogelverlustProzent: { spanne: [lo * rel, hi * rel], status: 'spielannahme', kennung: P.waschbaer.hoehlenbrueterForm.kennung },
    },
    seuche,
    grundlage: [P.waschbaer.zuwachs, P.waschbaer.kapazitaetMueritz, P.waschbaer.kapazitaetTrocken, P.waschbaer.jagdKopplung, P.waschbaer.streifgebietFloater, P.waschbaer.hoehlenbrueter],
  };
}

function feldhaseSchritt(N, e, offenland, lebensraum, zufall, seuche) {
  if (!(offenland > 0)) return null;
  let z0 = P.feldhase.z0.wert;
  let z0Jahr = null;
  if (zufall) {
    const reihe = P.feldhase.reihe;
    const i = Math.min(reihe.length - 1, Math.floor(zufall() * reihe.length));
    z0 = reihe[i].z;
    z0Jahr = reihe[i].jahr;
  }
  const z = niederwildFeldhaseZuwachs(lebensraum, z0);
  const herbst = Math.max(0, N * (1 + z) * (1 - seuche));
  const S = e.summe * 100 / offenland;
  const real = Math.min(S, herbst * P.feldhase.winterueberleben.wert);
  const fr = Math.min(P.feldhase.obergrenze.wert, Math.max(0, herbst * P.feldhase.winterueberleben.wert - real));
  return {
    dichteVorher: N,
    herbst,
    dichteNachher: fr,
    einheit: 'Hasen je 100 ha Offenland',
    nettozuwachs: z,
    z0,
    z0Jahr,
    strecke: streckeAngabe(e, offenland, { erfuellt: S > 0 ? real / S : 1 }),
    wirkungPraedatoren: {
      wert: null,
      status: 'offen',
      hinweis: 'Keine belegte Größe für die Wirkung von Fuchs und Waschbär auf den Feldhasen; laut Ministerium ist die Bejagung nur ein Baustein, entscheidend sind Lebensraum und Witterung.',
    },
    seuche,
    grundlage: [P.feldhase.z0, P.feldhase.koeffBlueh, P.feldhase.koeffWald, P.feldhase.winterueberleben, P.feldhase.obergrenze],
  };
}

function rebhuhnSchritt(Pn, e, offenland, lebensraum, fuchsdichte, fuchswirkung, zuschlagJahre, seuche) {
  if (!(offenland > 0)) return { ergebnis: null, zuschlagJahre: 0 };
  const lambda0 = niederwildRebhuhnLambda(lebensraum.bluehBracheProzent || 0);
  const unterSchwelle = fuchsdichte < P.rebhuhn.zuschlagSchwelle.wert * P.fuchs.kapazitaet.wert;
  const jahre = unterSchwelle ? zuschlagJahre + 1 : 0;
  const greift = unterSchwelle && jahre <= P.rebhuhn.zuschlagJahre.wert;
  const zuschlag = greift ? 1 + fuchswirkung * (P.rebhuhn.zuschlag.wert - 1) : 1;
  const lambda = lambda0 * zuschlag;
  const grenze = P.rebhuhn.obergrenze.wert * (lebensraum.bluehBracheProzent || 0) / 100;
  const gewachsen = Math.min(Pn * lambda, Math.max(Pn, grenze));
  const S = e.summe * 100 / offenland; // Vögel je 100 ha
  const realVoegel = Math.min(S, 2 * gewachsen); // ein Paar = zwei Vögel
  const nachher = Math.max(0, (gewachsen - realVoegel / 2) * (1 - seuche));
  const nest = (lebensraum.bluehBracheProzent || 0) > 0 ? P.rebhuhn.nestueberlebenBluehflaeche : P.rebhuhn.nestueberlebenRain;
  return {
    zuschlagJahre: jahre,
    ergebnis: {
      dichteVorher: Pn,
      dichteNachher: nachher,
      einheit: 'Paare je 100 ha Offenland',
      lambdaGrund: lambda0,
      praedatorenzuschlag: {
        faktor: zuschlag,
        greift,
        fuchsUnterSchwelle: unterSchwelle,
        jahreInFolge: jahre,
        fuchswirkung,
        status: 'umstritten',
        hinweis: 'Zuschlag nach britischen Kontrollversuchen (nur aus zweiter Hand); wirkt nur mit dem gewählten Anteil der Fuchswirkung.',
      },
      nestueberleben: nest,
      strecke: streckeAngabe(e, offenland, { erfuellt: S > 0 ? realVoegel / S : 1 }),
      seuche,
      grundlage: [P.rebhuhn.lambdaStufen, P.rebhuhn.obergrenze, P.rebhuhn.zuschlag, P.rebhuhn.zuschlagSchwelle, P.rebhuhn.zuschlagJahre, P.bodenbrueter.fuchswirkung],
    },
  };
}

/**
 * Ein Jagdjahr des Niederwilds (Frühjahr zu Frühjahr). Verändert nur den übergebenen Niederwildrevier.
 * @param {object} revier aus erzeugeNiederwildRevier()
 * @param {object} [e] entnahme { fuchs, dachs, waschbaer, feldhase, rebhuhn } in Stück im Revier
 *   (Zahl = Abschuss Juli–Januar, oder { abschuss, fang, februarBisJuni }); koordiniert_ha; lebensraum
 *   (überschreibt Felder für dieses Jahr); fuchswirkung (0–1, wählbare Annahme); seuche { art: Anteil Verlust };
 *   zaunGelege (Nestverlust im Zaun)
 * @param {function} [zufall] optional, Werte in [0, 1): zieht den Feldhasenzuwachs aus einem Jahr der Thüringer Reihe
 */
export function niederwildJahr(revier, e = {}, zufall = null) {
  const z = pruefeZufall(zufall);
  const lr = { ...revier.lebensraum, ...(e.lebensraum || {}) };
  const ent = e.entnahme || {};
  const seuche = (art) => zwischen((e.seuche || {})[art] || 0, 0, 1);
  const koordiniert = e.koordiniert_ha ?? revier.koordiniert_ha;
  const a = zwischen(e.fuchswirkung ?? revier.fuchswirkung, 0, 1);
  const d = revier.dichte;

  // Brutzeit mit der Fuchsdichte des Frühjahrs
  const nest = {
    offenland: niederwildNestverlust({ fuchsdichte: d.fuchs, lebensraum: 'offenland', fuchswirkung: a, zaun: e.zaunGelege }),
    bergwald: niederwildNestverlust({ fuchsdichte: d.fuchs, lebensraum: 'bergwald', fuchswirkung: a, zaun: e.zaunGelege }),
  };
  const fuchs = fuchsSchritt(d.fuchs, entnahmeLesen(ent.fuchs), revier.flaeche_ha, niederwildFuchsKopplung(koordiniert), seuche('fuchs'));
  const dachs = dachsSchritt(d.dachs, entnahmeLesen(ent.dachs), revier.flaeche_ha, seuche('dachs'));
  const waschbaer = waschbaerSchritt(d.waschbaer, entnahmeLesen(ent.waschbaer), revier.flaeche_ha, lr, koordiniert, seuche('waschbaer'));
  const feldhase = feldhaseSchritt(d.feldhase, entnahmeLesen(ent.feldhase), revier.offenland_ha, lr, z, seuche('feldhase'));
  const rb = rebhuhnSchritt(d.rebhuhn, entnahmeLesen(ent.rebhuhn), revier.offenland_ha, lr, d.fuchs, a, revier.zuschlagJahre, seuche('rebhuhn'));

  revier.dichte = {
    fuchs: fuchs.dichteNachher,
    dachs: dachs.dichteNachher,
    waschbaer: waschbaer.dichteNachher,
    feldhase: feldhase ? feldhase.dichteNachher : 0,
    rebhuhn: rb.ergebnis ? rb.ergebnis.dichteNachher : 0,
  };
  revier.zuschlagJahre = rb.zuschlagJahre;
  revier.jahr += 1;
  const ergebnis = {
    jahr: revier.jahr,
    arten: { fuchs, dachs, waschbaer, feldhase, rebhuhn: rb.ergebnis },
    wirkung: {
      nestverlustBodenbrueter: nest,
      feldhase: feldhase ? feldhase.wirkungPraedatoren : null,
      rebhuhn: rb.ergebnis ? rb.ergebnis.praedatorenzuschlag : null,
    },
    streitig: {
      fuchswirkungBodenbrueter: {
        gewaehlt: a,
        standard: P.bodenbrueter.fuchswirkung.wert,
        spanne: P.bodenbrueter.fuchswirkung.spanne,
        kennung: P.bodenbrueter.fuchswirkung.kennung,
        lager: [
          'Bejagung wirkt, wenn intensiv, großflächig und professionell (britische Versuche, nur aus zweiter Hand).',
          'Revier- und Prämienjagd bringt nichts, Lebensraum und Zäune zuerst (Messungen Schwarzwald, Frankreich, Jura).',
        ],
        hinweis: 'Fuchsjagd im eigenen Revier wird durch Zuwanderung weitgehend ausgeglichen. Was davon bei Bodenbrütern ankommt, ist streitig; du wählst den Anteil.',
      },
    },
  };
  revier.protokoll.push({ jahr: revier.jahr, dichte: { ...revier.dichte } });
  return ergebnis;
}

/**
 * Trennung belegt / geschätzt / Spielannahme über alle Parameter des Teilmoduls.
 * @returns {{ belegt: object[], schaetzung: object[], spielannahme: object[], sonstige: object[] }}
 */
export function niederwildGrundlagen() {
  const alle = [];
  const sammeln = (o) => {
    for (const v of Object.values(o)) {
      if (v && typeof v === 'object' && 'kennung' in v && 'status' in v) alle.push(v);
      else if (v && typeof v === 'object' && !Array.isArray(v)) sammeln(v);
    }
  };
  sammeln(P);
  const nach = (s) => alle.filter((x) => x.status === s);
  return {
    belegt: nach('belegt'),
    schaetzung: nach('schaetzung'),
    spielannahme: nach('spielannahme'),
    sonstige: alle.filter((x) => !['belegt', 'schaetzung', 'spielannahme'].includes(x.status)),
  };
}

// --- Besucher und Wild: nur Datentabelle, keine Wirkung im Modell ----------------------------------
// Auswahl nach wissen/alltag/besucher-zahlen-und-wirkung.md, „Bedeutung für die Simulation“ (Punkte 1–6).
// Nicht belegt sind laut Nachrecherche die Fluchtdistanz des Rehs in Mitteleuropa und ein direkter
// Nachweis, dass Erholung den Verbiss erhöht.

const BESUCHER_AUSWAHL = [
  ['stoerschwelle', 'bes-schwelle-saeuger-median'],
  ['stoerschwelle', 'bes-schwelle-saeuger-wandern-median'],
  ['stoerschwelle', 'bes-schwelle-voegel-median'],
  ['meidung', 'bes-rotwild-abstand-weg-belebt'],
  ['meidung', 'bes-rotwild-meidung-weg-mindestabstand'],
  ['aktivitaetsverschiebung', 'bes-rotwild-nachweise-ruhig-belebt-faktor'],
  ['fluchtdistanz', 'bes-wildschwein-fluchtdistanz-stadt'],
  ['fluchtdistanz', 'bes-wildschwein-fluchtdistanz-land'],
  ['meidung', 'bes-auerhuhn-meidung-mtb-sommer'],
  ['meidung', 'bes-auerhuhn-meidung-winterinfrastruktur'],
  ['meidung', 'bes-auerhuhn-stoerflaechenanteil-schwelle'],
  ['stoerung', 'bes-hund-voegel-abundanzrueckgang'],
  ['stoerung', 'bes-birkhuhn-stresshormon-anstieg-tag'],
  ['stoerung', 'bes-birkhuhn-balzende-stoerung'],
  ['lebensraum', 'bes-wegedichte-lebensraumblockade'],
  ['lebensraum', 'bes-gestoerte-flaeche-anteil-wintertal'],
  ['lebensraum', 'bes-wildschutzgebiet-mindestflaeche-mtb-projekt'],
  ['verhalten-besucher', 'bes-wegeverlassen-eifel'],
  ['verhalten-besucher', 'bes-leine-eifel'],
  ['verhalten-besucher', 'bes-leine-missachtung-wildruhezone'],
  ['verhalten-besucher', 'bes-leinenverstoesse-jagdbehoerden-th'],
  ['besucherarten', 'bes-aktivitaet-hund-sn-2024'],
  ['besucherarten', 'bes-aktivitaet-rad-sn-2024'],
  ['tageszeit', 'bes-tagesgang-mittag-anteil-nlp-eifel'],
  ['tageszeit', 'bes-anteil-nacht-greifswald'],
  ['aufkommen', 'bes-zugang-besuche-tag-spanne-nlp-eifel'],
  ['aufkommen', 'bes-nebeneingang-besuche-tag-nlp-eifel'],
  ['aufkommen', 'bes-stadtwald-zugang-besuche-tag-greifswald'],
  ['aufkommen', 'bes-buendelung-hauptziel-nlp'],
  ['aufkommen', 'bes-faktor-sonntag-werktag-nlp-bw'],
  ['aufkommen', 'bes-faktor-sonntag-werktag-nlp-eifel'],
  ['aufkommen', 'bes-monatsgang-nlp-bw-2023'],
];

/**
 * Störung des Wilds durch Besucher: eingefrorene Datentabelle aus besucher.json. Nur Daten; das Modell
 * rechnet damit keine Wirkung (wirkungImModell = false).
 */
export const BESUCHER_WILD_STOERUNG = Object.freeze(BESUCHER_AUSWAHL.map(([thema, id]) => {
  const e = kenneintrag(id);
  return Object.freeze({
    thema,
    groesse: e.groesse,
    wert: typeof e.wert === 'number' ? e.wert : null,
    spanne: Array.isArray(e.spanne) ? Object.freeze([...e.spanne]) : null,
    einheit: e.einheit,
    kennung: id,
    status: e.status,
    geltung: e.geltung,
    wirkungImModell: false,
  });
}));
