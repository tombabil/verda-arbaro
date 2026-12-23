// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Bestandsschätzung mit Unsicherheit: Zähl- und Weiserverfahren als Messinstrumente.
// Das Modell kennt den wahren Bestand, der Spieler nie. Jedes Instrument liefert
//   Messwert = wahre Dichte × systematischer Faktor × Zufallsrauschen (lognormal, Mittel 1)
// mit belegtem oder ausdrücklich angenommenem Fehler und Aufwand (Euro, Arbeitsstunden, Wartezeit).
// Grundlagen: Einträge bestandsschaetzung-verfahren, wildkameras, weisergatter-und-verbissaufnahme
// (Kennzahlen bs-*, wk-*); Spielannahmen sa-zaehl-* in annahmen.json.
//
// Ohne `zufall` gibt jede Funktion den Erwartungswert mit Streuung (Variationskoeffizient,
// 95-%-Bereich) zurück; mit `zufall` (Werte in [0, 1)) eine gezogene Messung.

import { PARAMETER, kennwert, kenneintrag, vermerke, eintrag, herkunft, BAUMARTEN } from './parameter.js';
import { HOEHENKLASSEN, zaunWirksamkeit } from './verbiss.js';

// 97,5-%-Quantil der Standardnormalverteilung (mathematische Konstante, kein Fachwert).
const Z95 = 1.959963984540054;
const TAGE_JAHR = 365;
const MINUTEN_STUNDE = 60;
const M2_JE_HA = 10000;

// --- Hilfen -----------------------------------------------------------------

/** Kennungen eines Verfahrens getrennt nach Fehler und Aufwand sammeln. */
function satz() {
  const fehler = new Set();
  const aufwand = new Set();
  const w = (s) => (id) => { s.add(id); return kennwert(id); };
  const e = (s) => (id) => { s.add(id); return kenneintrag(id); };
  const v = (s) => (...ids) => { vermerke(...ids); for (const id of ids) s.add(id); };
  return { fw: w(fehler), fe: e(fehler), fv: v(fehler), aw: w(aufwand), ae: e(aufwand), av: v(aufwand), fehler, aufwand };
}

const spanneAus = (e) => (Array.isArray(e.spanne) ? [...e.spanne] : [e.wert, e.wert]);
const mitte = ([a, b]) => (a + b) / 2;
const geomMitte = ([a, b]) => Math.sqrt(a * b);

const statusEintrag = (id) => (herkunft(id) === 'spielannahme' ? 'spielannahme' : eintrag(id).status);

/** 'belegt' | 'angenommen' | 'teilweise belegt' | 'nicht beziffert' aus den Kennungen eines Postens. */
function statusAus(ids) {
  const liste = [...ids];
  if (liste.length === 0) return 'nicht beziffert';
  const belegt = liste.filter((id) => statusEintrag(id) === 'belegt').length;
  if (belegt === liste.length) return 'belegt';
  if (belegt === 0) return 'angenommen';
  return 'teilweise belegt';
}

function kennungsliste(s) {
  const out = [];
  for (const [rolle, ids] of [['fehler', s.fehler], ['aufwand', s.aufwand]]) {
    for (const id of ids) out.push({ id, rolle, herkunft: herkunft(id), status: statusEintrag(id) });
  }
  return out;
}

/** Aufwandsposten mit Wert (Mitte), Spanne, Status und Kennungen. */
function posten(spanne, ids, extra = {}) {
  return { wert: mitte(spanne), spanne, status: statusAus(ids), kennungen: [...ids], ...extra };
}

function pruefeZufall(zufall) {
  if (zufall != null && typeof zufall !== 'function') throw new Error('Wildmodul (Zählung): zufall muss eine Funktion sein');
}

function pruefeFlaeche(F) {
  if (!(F > 0)) throw new Error('Wildmodul (Zählung): flaeche_ha muss positiv sein');
}

function normal(zufall) {
  const u1 = Math.max(zufall(), 1e-12);
  const u2 = zufall();
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}

/** σ der Log-Skala aus einem Variationskoeffizienten (lognormal). */
const sigmaAusCv = (cv) => Math.sqrt(Math.log(1 + cv * cv));
/** Variationskoeffizient unabhängiger multiplikativer Fehler. */
const cvKombiniert = (...cvs) => Math.sqrt(cvs.reduce((p, c) => p * (1 + c * c), 1) - 1);
/** Variationskoeffizient aus σ der Log-Skala. */
const cvAusSigma = (s) => Math.sqrt(Math.exp(s * s) - 1);

function wahreDichte(art, dichte) {
  if (typeof dichte === 'number') return dichte;
  if (dichte && typeof dichte === 'object') {
    if (typeof dichte[art] === 'number') return dichte[art];
    if (typeof dichte.w === 'number' || typeof dichte.m === 'number') return (dichte.w || 0) + (dichte.m || 0);
  }
  throw new Error(`Wildmodul (Zählung): keine Dichte für ${art}`);
}

/**
 * Gemeinsame Rechnung der Dichteverfahren.
 * faktor: { mittel, spanne } systematisch (der Spieler kennt ihn nicht); cv: zufällige Streuung je Durchführung.
 * Mit zufall wird der systematische Faktor log-gleichverteilt in der Spanne gezogen, außer der Aufrufer
 * hält ihn je Revier fest (o.systematischerFaktor).
 */
function dichteMessung({ verfahren, art, wahr, faktor, cv, s, aufwand, hinweise, zufall, o, gueltig = true, extra = {} }) {
  const endlich = Number.isFinite(cv);
  const sigma = endlich ? sigmaAusCv(cv) : Infinity;
  const mu = endlich ? -sigma * sigma / 2 : 0;
  let f = faktor.mittel;
  if (typeof o.systematischerFaktor === 'number') f = o.systematischerFaktor;
  else if (zufall && faktor.spanne[1] > faktor.spanne[0]) {
    const [a, b] = faktor.spanne.map(Math.log);
    f = Math.exp(a + (b - a) * zufall());
  }
  const ok = gueltig && endlich;
  const rauschen = zufall && ok ? Math.exp(mu + sigma * normal(zufall)) : 1;
  const erwartung = wahr * faktor.mittel;
  const messwert = ok ? (zufall ? wahr * f * rauschen : erwartung) : null;
  return {
    verfahren,
    art,
    einheit: 'Stück je 100 ha',
    gueltig: ok,
    messwert,
    erwartung: ok ? erwartung : null,
    cv: endlich ? cv : null,
    // Bereich, den das Verfahren selbst um seinen Messwert angibt (ohne den unbekannten systematischen Fehler)
    vertrauensbereich95: ok ? [messwert * Math.exp(-Z95 * sigma), messwert * Math.exp(Z95 * sigma)] : null,
    // wo der Messwert relativ zur Wahrheit landet (systematisch und zufällig), als Faktor – für Vergleiche
    faktorBereich95: endlich ? [faktor.spanne[0] * Math.exp(mu - Z95 * sigma), faktor.spanne[1] * Math.exp(mu + Z95 * sigma)] : null,
    erfassungsfaktor: { mittel: faktor.mittel, spanne: faktor.spanne, gezogen: zufall ? f : null },
    fehlerStatus: statusAus(s.fehler),
    aufwand,
    aufwandStatus: statusAus(s.aufwand),
    kennungen: kennungsliste(s),
    hinweise,
    ...extra,
  };
}

// --- Parameter (beim Laden gebaut, damit BENUTZT vollständig ist) ----------

const STUNDEN_TAG = kennwert('sa-zaehl-stunden-je-personentag');

// Wildkamera, Random Encounter Model (REM)
const KA = satz();
const KAMERA = {
  cv20: { reh: KA.fw('wk-rem-cv-reh-20kameras'), rot: KA.fw('wk-rem-cv-rothirsch-20kameras'), andere: KA.fw('wk-rem-cv-mittel-20kameras') },
  cvMin: { reh: KA.fw('wk-rem-cv-reh-60kameras'), rot: KA.fw('wk-rem-cv-rothirsch-plateau') },
  bezugStandorte: KA.fw('sa-zaehl-kamera-cv-wurzel'),
  verhalten: KA.fw('wk-verhalten-fehler-max') / 100,
  wechsel: 1 + KA.fw('wk-wechsel-erfassung-hirsch') / 100,
  ausfall: KA.fw('wk-ausfall-kameras') / 100,
  kameratageMin: KA.aw('wk-kameratage-standort-min'),
  preis: { forschung: spanneAus(KA.ae('wk-kamera-preis-forschung')), funk: spanneAus(KA.ae('wk-kamera-preis-funk-handel')) },
  funktarif: spanneAus(KA.ae('wk-funktarif-jahr')),
  batterie: KA.aw('wk-batterie-kosten-jahr'),
  kontrollen: spanneAus(KA.ae('wk-kontrollen-jahr')),
  besuchStunden: spanneAus(KA.ae('sa-zaehl-kamera-besuch-stunden')),
  tierbilder: KA.aw('wk-tierbilder-je-kameratag-bergwald'),
  leer: KA.aw('wk-leerbilder-anteil') / 100,
  sichtungMin: KA.aw('wk-sichtung-min-je-foto'),
  kiEinsparung: KA.aw('wk-ki-vorfilter-einsparung') / 100,
};
KA.fv('sa-zaehl-kamera-cv-andere-arten', 'sa-zaehl-kamera-verhalten', 'sa-zaehl-kamera-wechsel-uebertragung');
KA.av('sa-zaehl-stunden-je-personentag');

// Losungszählung (Eberswalder Räumungszählung)
const LO = satz();
const LOSUNG = {
  rate: {
    reh: LO.fw('bs-losung-defaekation-reh-eberswalde'),
    rot: LO.fw('bs-losung-defaekation-rotwild-eberswalde'),
    dam: LO.fw('bs-losung-defaekation-damwild-eberswalde'),
  },
  rateUk: LO.fw('bs-losung-defaekation-reh-uk'),
  traktflaeche: LO.fw('sa-zaehl-losung-traktflaeche'),
  liegezeit: LO.fw('sa-zaehl-losung-liegezeit'),
  raster: LO.fw('sa-zaehl-losung-raster'),
  genauigkeit: LO.fw('bs-losung-genauigkeit-100-haufen') / 100,
  bezugHaufen: LO.fw('sa-zaehl-losung-genauigkeit-95'),
  sprung: spanneAus(LO.fe('bs-losung-jahresschwankung-rotwild')),
  findrateFreiwillige: LO.fw('bs-losung-freiwillige-findrate') / 100,
  kostenHa: LO.aw('bs-losung-kosten-ha'),
  personentage: spanneAus(LO.ae('bs-losung-aufwand-revier-th')),
};
LOSUNG.rate.muffel = LOSUNG.rate.reh; // Muffel wie Reh (sa-zaehl-losung-ratenfaktor-alle-arten)
LO.fv('sa-zaehl-losung-winterstreuung', 'sa-zaehl-losung-ratenfaktor-alle-arten');
LO.av('sa-zaehl-stunden-je-personentag', 'sa-zaehl-losung-liegezeit');
// Winterfaktor: halbe Log-Spannweite der Sprünge als 95-%-Bereich des Verhältnisses zweier Winter
LOSUNG.sigmaWinter = (Math.log(1 + LOSUNG.sprung[1] / 100) - Math.log(1 + LOSUNG.sprung[0] / 100)) / 2 / Z95 / Math.SQRT2;
LOSUNG.ratenSpanne = [LOSUNG.rate.reh / LOSUNG.rateUk, LOSUNG.rateUk / LOSUNG.rate.reh];

// Scheinwerferzählung (Rotwild)
const SW = satz();
const SCHEINWERFER = {
  kahlwild: SW.fe('bs-scheinwerfer-erfassung-kahlwild'),
  hirsche: SW.fw('bs-scheinwerfer-erfassung-hirsche'),
  nachtVerhaeltnis: SW.fw('bs-scheinwerfer-nacht-abweichung') / 100,
  offenlandMin: SW.fw('sa-zaehl-scheinwerfer-offenland-min'),
  naechte: SW.fw('sa-zaehl-scheinwerfer-naechte'),
  kostenHa: spanneAus(SW.ae('bs-scheinwerfer-kosten-ha')),
  teamFlaeche: spanneAus(SW.ae('bs-scheinwerfer-team-flaeche')),
  stundenTeamNacht: spanneAus(SW.ae('sa-zaehl-scheinwerfer-stunden-team-nacht')),
  wartezeit: SW.aw('sa-zaehl-scheinwerfer-wartezeit'),
};
SW.fv('sa-zaehl-scheinwerfer-nachtstreuung', 'sa-zaehl-scheinwerfer-kahlwild-gleich-weiblich', 'sa-geschlechterverhaeltnis-zuwachs');
SW.av('sa-zaehl-scheinwerfer-naechte');
SCHEINWERFER.sigmaNacht = Math.abs(Math.log(SCHEINWERFER.nachtVerhaeltnis)) / Math.SQRT2;

// Formblattschätzung des Revierinhabers (Standardanzeige ohne Messung)
const FB = satz();
const FORMBLATT = {
  faktor: FB.fe('bs-spiel-formblatt-erfassungsfaktor'),
  streuung: FB.fw('sa-zaehl-formblatt-streuung') / 100,
};

// Kotgenetik (Fang-Wiederfang aus Kotproben), Maßstab der Vergleiche
const KG = satz();
const GENETIK = {
  rotPfaelzerwald: KG.fe('bs-genetik-rotwild-pfaelzerwald'),
  mindestflaecheRot: KG.fw('bs-genetik-mindestflaeche-rotwild'),
  kostenHa: spanneAus(KG.ae('bs-genetik-kosten-ha')),
  kostenProbe: spanneAus(KG.ae('bs-genetik-kosten-probe')),
  wartezeit: spanneAus(KG.ae('sa-zaehl-genetik-wartezeit')),
};
KG.fv('sa-zaehl-genetik-form');
GENETIK.sigma = Math.log(GENETIK.rotPfaelzerwald.spanne[1] / GENETIK.rotPfaelzerwald.spanne[0]) / (2 * Z95);

// Wärmebild vom Fahrzeug mit Distance Sampling (Reh)
const WB = satz();
const WAERMEBILD = {
  gegenGenetik: spanneAus(WB.fe('bs-waermebild-boden-gegen-genetik')).map((x) => x / 100),
  cv: WB.fw('sa-zaehl-waermebild-streuung'),
  kostenHa: spanneAus(WB.ae('bs-waermebild-boden-kosten-ha')),
  wartezeit: spanneAus(WB.ae('sa-zaehl-waermebild-wartezeit')),
};

// Streckenrückrechnung („Strecke = Zuwachs“)
const ST = satz();
const STRECKE = {
  mindestflaeche: ST.fw('bs-kohorte-mindestflaeche'),
  verzug: ST.fw('bs-kohorte-verzug-jahre'),
  zuwachsKennung: {
    reh: 'jagd-zuwachsrate-reh-th', rot: 'jagd-zuwachsrate-rot-th', dam: 'jagd-zuwachsrate-dam-th',
    muffel: 'jagd-zuwachsrate-muffel-th', schwarz: 'wd-schwarz-nettozuwachs-polen', // älterer Stand: P.arten.schwarz.kennungen
  },
};
ST.fv('sa-geschlechterverhaeltnis-zuwachs');
vermerke(...Object.values(STRECKE.zuwachsKennung));

// Weisergatter
const WG = satz();
const WEISERGATTER = {
  pflanzenJeArt: WG.fw('sa-zaehl-wg-pflanzen-je-art'),
  paarfehler: WG.fw('sa-zaehl-wg-paarfehler'),
  paareMittelwert: WG.fw('sa-zaehl-wg-paare-mittelwert'),
  paareGesichert: WG.fw('bs-wg-mindestpaare-statistik'),
  kostenPaar: WG.aw('bs-wg-foerderung-by'),
  bauStunden: spanneAus(WG.ae('bs-wg-bau-personenstunden')),
  aufnahmeMin: spanneAus(WG.ae('bs-wg-aufnahme-minuten')),
  personen: WG.aw('sa-zaehl-wg-personen-aufnahme'),
  intakt: { flachland: WG.aw('bs-wg-intakt-niederoesterreich') / 100, gebirge: WG.aw('bs-wg-intakt-duerrenstein') / 100 },
  ausfallJahre: WG.ae('sa-zaehl-wg-ausfall-jahre').wert,
  aufnahmenBelastbar: WG.aw('sa-zaehl-wg-aufnahmen-belastbar'),
};
WG.fv('sa-gutachten-hoehe-von', 'sa-aeserhoehe-reh', 'wi-zaun-wirksamkeit-versuch', 'sa-zaun-undichtigkeit-jahr-gewartet');
WEISERGATTER.ausfallJahr = {
  flachland: 1 - Math.pow(WEISERGATTER.intakt.flachland, 1 / WEISERGATTER.ausfallJahre.flachland),
  gebirge: 1 - Math.pow(WEISERGATTER.intakt.gebirge, 1 / WEISERGATTER.ausfallJahre.gebirge),
};

// Eigene Verbissaufnahme
const VI = satz();
const VERBISSAUFNAHME = {
  pflanzenJeFlaeche: VI.fw('bs-vi-pflanzen-je-flaeche-by'),
  gutachterlich: VI.fw('sa-zaehl-vi-gutachterlich-faktor'),
  erkennbar: VI.fw('sa-zaehl-vi-erkennbar-form'),
  stundenJeFlaeche: VI.aw('sa-zaehl-vi-stunden-je-flaeche'),
};
VI.fv('sa-gutachten-hoehe-von', 'sa-aeserhoehe-reh', 'bs-vi-stichprobe-5pp', 'bs-vi-stichprobe-8pp', 'bs-vi-stichprobe-15pp');

/** Parameter der Zählverfahren (nur lesen). */
export const ZAEHL_PARAMETER = { KAMERA, LOSUNG, SCHEINWERFER, FORMBLATT, GENETIK, WAERMEBILD, STRECKE, WEISERGATTER, VERBISSAUFNAHME };

// --- Wildkamera --------------------------------------------------------------

/** Variationskoeffizient der REM-Dichte bei n wirksamen Standorten (sa-zaehl-kamera-cv-wurzel). */
export function zaehlKameraCv(art, n) {
  if (!(n > 0)) return Infinity;
  const cv20 = KAMERA.cv20[art] ?? KAMERA.cv20.andere;
  const cvMin = KAMERA.cvMin[art] ?? KAMERA.cvMin.reh;
  return Math.max(cvMin, cv20 * Math.sqrt(KAMERA.bezugStandorte / n));
}

/**
 * Dichteschätzung mit einem Kameranetz (REM).
 * @param {object} o
 * @param {string} o.art reh | rot | dam | muffel | schwarz
 * @param {number|object} o.dichte wahre Frühjahrsdichte (Stück/100 ha): Zahl, { [art]: x } oder { w, m }
 * @param {number} o.kameras Zahl der Standorte
 * @param {number} [o.laufzeitTage] Tage je Standort (Standard: Richtwert wk-kameratage-standort-min)
 * @param {'raster'|'wechsel'} [o.standort] Raster mit Zufallsursprung (unverzerrt) oder Wechsel (Überschätzung)
 * @param {'forschung'|'funk'} [o.kamera] Gerätetyp für die Kosten
 * @param {boolean} [o.kiVorfilter] Bildsichtung mit automatischem Vorfilter
 * @param {number} [o.systematischerFaktor] je Revier festgehaltener Verhaltensfaktor
 * @param {function} [zufall]
 */
export function zaehlWildkamera(o, zufall = null) {
  pruefeZufall(zufall);
  const n = Math.max(0, Math.round(o.kameras || 0));
  const tage = o.laufzeitTage ?? KAMERA.kameratageMin;
  const typ = o.kamera || 'forschung';
  if (!KAMERA.preis[typ]) throw new Error(`Wildmodul (Zählung): unbekannter Kameratyp ${typ}`);
  const standort = o.standort || 'raster';
  if (!['raster', 'wechsel'].includes(standort)) throw new Error(`Wildmodul (Zählung): Standort ${standort} nicht belegt`);
  const hinweise = [];
  // Ausfälle: Erwartung bzw. Ziehung je Kamera
  let wirksam = n * (1 - KAMERA.ausfall);
  if (zufall) { wirksam = 0; for (let i = 0; i < n; i++) if (zufall() >= KAMERA.ausfall) wirksam += 1; }
  const cv = zaehlKameraCv(o.art, wirksam);
  const v = KAMERA.verhalten;
  const w = standort === 'wechsel' ? KAMERA.wechsel : 1;
  const faktor = { mittel: w, spanne: [w * (1 - v), w * (1 + v)] };
  if (standort === 'wechsel') hinweise.push('Kameras am Wechsel sehen mehr Wild als Rasterkameras; die Dichte fällt dadurch zu hoch aus.');
  if (tage < KAMERA.kameratageMin) hinweise.push(`Unter ${KAMERA.kameratageMin} Kameratagen je Standort ist die Dichte nicht belastbar.`);
  if (!(n > 0)) hinweise.push('Ohne Kameras keine Schätzung.');
  hinweise.push(`Plane rund ${Math.round(KAMERA.ausfall * 100)} % Reservekameras ein: So viele fallen je Durchgang aus oder werden gestohlen.`);

  const anteilJahr = tage / TAGE_JAHR;
  const anschaffung = KAMERA.preis[typ].map((p) => n * p);
  const tarif = typ === 'funk' ? KAMERA.funktarif : [0, 0];
  const betrieb = tarif.map((t) => n * (KAMERA.batterie + t) * anteilJahr);
  const besuche = KAMERA.kontrollen.map((k) => 2 + k * anteilJahr); // Aufstellen und Abbau plus Kontrollen
  const kameratage = n * tage;
  const bilder = kameratage * KAMERA.tierbilder / (1 - KAMERA.leer);
  const sichtung = bilder * KAMERA.sichtungMin / MINUTEN_STUNDE * (o.kiVorfilter ? 1 - KAMERA.kiEinsparung : 1);
  const feld = [n * besuche[0] * KAMERA.besuchStunden[0], n * besuche[1] * KAMERA.besuchStunden[1]];
  const preisId = typ === 'funk' ? 'wk-kamera-preis-funk-handel' : 'wk-kamera-preis-forschung';
  const betriebIds = ['wk-batterie-kosten-jahr', ...(typ === 'funk' ? ['wk-funktarif-jahr'] : [])];
  const sichtIds = ['wk-tierbilder-je-kameratag-bergwald', 'wk-leerbilder-anteil', 'wk-sichtung-min-je-foto', ...(o.kiVorfilter ? ['wk-ki-vorfilter-einsparung'] : [])];
  const aufwand = {
    euro: posten([anschaffung[0] + betrieb[0], anschaffung[1] + betrieb[1]], [preisId, ...betriebIds], {
      anschaffung: posten(anschaffung, [preisId]),
      betrieb: posten(betrieb, betriebIds),
      preisstand: eintrag(preisId).bezugsjahr,
    }),
    arbeitsstunden: posten([feld[0] + sichtung, feld[1] + sichtung], ['wk-kontrollen-jahr', 'sa-zaehl-kamera-besuch-stunden', ...sichtIds], {
      feld: posten(feld, ['wk-kontrollen-jahr', 'sa-zaehl-kamera-besuch-stunden']),
      sichtung: posten([sichtung, sichtung], sichtIds),
    }),
    wartezeitTage: posten([tage + sichtung / STUNDEN_TAG, tage + sichtung / STUNDEN_TAG], ['wk-kameratage-standort-min', 'sa-zaehl-stunden-je-personentag', ...sichtIds]),
  };
  return dichteMessung({
    verfahren: 'wildkamera-rem', art: o.art, wahr: wahreDichte(o.art, o.dichte), faktor, cv, s: KA, aufwand, hinweise, zufall, o,
    gueltig: n > 0, extra: { kameras: n, wirksameKameras: wirksam, kameratage, bilder },
  });
}

// --- Losungszählung ----------------------------------------------------------

/**
 * Losungszählung als Räumungszählung (Eberswalder Verfahren).
 * @param {object} o
 * @param {string} o.art reh | rot | dam | muffel (Schwarzwild nicht)
 * @param {number|object} o.dichte wahre Dichte (Stück/100 ha)
 * @param {number} o.flaeche_ha Revierfläche
 * @param {number} [o.trakte] Zahl der Trakte (Standard: Raster sa-zaehl-losung-raster)
 * @param {'fachleute'|'freiwillige'} [o.zaehler]
 * @param {number} [o.systematischerFaktor] je Revier festgehaltener Ratenfaktor (wahre / benutzte Rate)
 * @param {function} [zufall]
 */
export function zaehlLosung(o, zufall = null) {
  pruefeZufall(zufall);
  const F = o.flaeche_ha;
  pruefeFlaeche(F);
  const rate = LOSUNG.rate[o.art];
  const gueltig = rate != null;
  const hinweise = [];
  if (!gueltig) hinweise.push('Für Schwarzwild gibt es kein Losungszählverfahren.');
  const trakte = Math.max(1, Math.round(o.trakte ?? F * M2_JE_HA / (LOSUNG.raster * LOSUNG.raster)));
  const wahr = wahreDichte(o.art, o.dichte);
  const find = o.zaehler === 'freiwillige' ? LOSUNG.findrateFreiwillige : 1;
  // erwartete gefundene Haufen: Dichte je m² × Traktfläche × Trakte × Liegezeit × Rate × Fundrate
  const haufen = gueltig ? wahr / 100 / M2_JE_HA * LOSUNG.traktflaeche * trakte * LOSUNG.liegezeit * rate * find : 0;
  const cvStat = haufen > 0 ? (LOSUNG.genauigkeit / Z95) * Math.sqrt(LOSUNG.bezugHaufen / haufen) : Infinity;
  const cv = cvKombiniert(cvStat, cvAusSigma(LOSUNG.sigmaWinter));
  const faktor = { mittel: geomMitte(LOSUNG.ratenSpanne) * find, spanne: LOSUNG.ratenSpanne.map((x) => x * find) };
  if (o.zaehler === 'freiwillige') hinweise.push(`Freiwillige finden nur etwa ${Math.round(find * 100)} % der Haufen, die Fachleute finden; der Bestand fällt zu niedrig aus.`);
  if (gueltig && haufen < LOSUNG.bezugHaufen) hinweise.push(`Erwartet sind nur ${Math.round(haufen)} Haufen; unter ${LOSUNG.bezugHaufen} wird die Zählung ungenau. Lege mehr Trakte an.`);
  hinweise.push('Gezählt wird nach dem Winter; die Witterung verschiebt das Ergebnis von Jahr zu Jahr stark. Brauchbar vor allem im Nadelwald und über Reihen von mehreren Jahren.');
  hinweise.push('Welche Defäkationsrate stimmt, ist offen; dieser Fehler bleibt im Revier jedes Jahr gleich.');
  const aufwand = {
    euro: posten([F * LOSUNG.kostenHa, F * LOSUNG.kostenHa], ['bs-losung-kosten-ha'], { preisstand: eintrag('bs-losung-kosten-ha').bezugsjahr }),
    arbeitsstunden: posten(LOSUNG.personentage.map((t) => t * STUNDEN_TAG), ['bs-losung-aufwand-revier-th', 'sa-zaehl-stunden-je-personentag']),
    wartezeitTage: posten([LOSUNG.liegezeit, LOSUNG.liegezeit], ['sa-zaehl-losung-liegezeit']),
  };
  return dichteMessung({ verfahren: 'losungszaehlung', art: o.art, wahr, faktor, cv, s: LO, aufwand, hinweise, zufall, o, gueltig, extra: { trakte, haufenErwartet: haufen } });
}

// --- Scheinwerferzählung -----------------------------------------------------

/**
 * Scheinwerferzählung (nur Rotwild, Offenland auf den Routen nötig).
 * @param {object} o
 * @param {string} [o.art] 'rot'
 * @param {number|object} o.dichte wahre Dichte; { w, m } trennt Kahlwild und Hirsche
 * @param {number} o.flaeche_ha
 * @param {number} [o.naechte] Zählnächte (Standard sa-zaehl-scheinwerfer-naechte)
 * @param {number} [o.offenlandAnteil] Offenland auf den Routen (0–1)
 * @param {number} [o.systematischerFaktor] Erfassungsfaktor dieses Jahres
 * @param {function} [zufall]
 */
export function zaehlScheinwerfer(o, zufall = null) {
  pruefeZufall(zufall);
  const art = o.art || 'rot';
  const F = o.flaeche_ha;
  pruefeFlaeche(F);
  const naechte = Math.max(1, Math.round(o.naechte ?? SCHEINWERFER.naechte));
  const hinweise = [];
  let gueltig = art === 'rot';
  if (!gueltig) hinweise.push('Die Scheinwerferzählung taugt nur für Rotwild, nicht für Reh oder Schwarzwild.');
  if (o.offenlandAnteil != null && o.offenlandAnteil < SCHEINWERFER.offenlandMin) {
    gueltig = false;
    hinweise.push(`Auf den Routen braucht es mehr als ${Math.round(SCHEINWERFER.offenlandMin * 100)} % Offenland; im geschlossenen Wald siehst du zu wenig.`);
  }
  const wahr = wahreDichte(art, o.dichte);
  let wAnteil = PARAMETER.population.weibchenanteilZuwachs;
  if (o.dichte && typeof o.dichte === 'object' && typeof o.dichte.w === 'number' && wahr > 0) wAnteil = o.dichte.w / wahr;
  const k = SCHEINWERFER.kahlwild;
  const fh = SCHEINWERFER.hirsche;
  const faktor = {
    mittel: wAnteil * k.wert + (1 - wAnteil) * fh,
    spanne: [wAnteil * k.spanne[0] + (1 - wAnteil) * fh, wAnteil * k.spanne[1] + (1 - wAnteil) * fh],
  };
  const cv = cvAusSigma(SCHEINWERFER.sigmaNacht / Math.sqrt(naechte));
  hinweise.push('Du siehst nur einen Teil des Wildes, Hirsche deutlich seltener als Kahlwild; die Zählung liegt immer unter dem Bestand.');
  const teams = SCHEINWERFER.teamFlaeche.map((a) => Math.max(1, Math.ceil(F / a))).reverse(); // [wenige, viele]
  const aufwand = {
    euro: posten(SCHEINWERFER.kostenHa.map((c) => c * F), ['bs-scheinwerfer-kosten-ha'], { preisstand: eintrag('bs-scheinwerfer-kosten-ha').bezugsjahr }),
    arbeitsstunden: posten([teams[0] * naechte * SCHEINWERFER.stundenTeamNacht[0], teams[1] * naechte * SCHEINWERFER.stundenTeamNacht[1]],
      ['bs-scheinwerfer-team-flaeche', 'sa-zaehl-scheinwerfer-stunden-team-nacht'], { teams }),
    wartezeitTage: posten([naechte + SCHEINWERFER.wartezeit, naechte + SCHEINWERFER.wartezeit], ['sa-zaehl-scheinwerfer-wartezeit', 'sa-zaehl-scheinwerfer-naechte']),
  };
  return dichteMessung({ verfahren: 'scheinwerferzaehlung', art, wahr, faktor, cv, s: SW, aufwand, hinweise, zufall, o, gueltig, extra: { naechte } });
}

// --- Formblattschätzung ------------------------------------------------------

/**
 * Schätzung des Revierinhabers im Formblatt (Standardanzeige ohne Messung, systematisch zu niedrig).
 * @param {object} o { art, dichte, systematischerFaktor? }
 * @param {function} [zufall]
 */
export function zaehlFormblatt(o, zufall = null) {
  pruefeZufall(zufall);
  const e = FORMBLATT.faktor;
  const faktor = { mittel: e.wert, spanne: [...e.spanne] };
  const cv = cvAusSigma(Math.log(1 + FORMBLATT.streuung) / Z95);
  const aufwand = { euro: posten([0, 0], []), arbeitsstunden: posten([0, 0], []), wartezeitTage: posten([0, 0], []) };
  const hinweise = ['Die Bestandszahl im Formblatt ist eine Einschätzung ohne Zählung; nach allen Vergleichen mit Totalabschuss und Genetik liegt sie zu niedrig.'];
  return dichteMessung({ verfahren: 'formblatt', art: o.art, wahr: wahreDichte(o.art, o.dichte), faktor, cv, s: FB, aufwand, hinweise, zufall, o });
}

// --- Kotgenetik ----------------------------------------------------------------

/**
 * Genetische Fang-Wiederfang-Schätzung aus Kotproben (Rot- und Rehwild).
 * @param {object} o { art, dichte, flaeche_ha }
 * @param {function} [zufall]
 */
export function zaehlKotgenetik(o, zufall = null) {
  pruefeZufall(zufall);
  const F = o.flaeche_ha;
  pruefeFlaeche(F);
  const hinweise = [];
  const gueltig = o.art === 'rot' || o.art === 'reh';
  if (o.art === 'dam') hinweise.push('Beim Damwild ist die genetische Vielfalt oft zu gering; im Hainich gelang keine Dichteschätzung.');
  else if (!gueltig) hinweise.push('Für diese Art ist der Fehler der Kotgenetik in der Wissensbasis nicht beziffert.');
  if (o.art === 'rot' && F < GENETIK.mindestflaecheRot) {
    hinweise.push(`Beim Rotwild braucht die Kotgenetik etwa ${GENETIK.mindestflaecheRot} ha; tu dich mit der Hegegemeinschaft zusammen.`);
  }
  hinweise.push('Die Kotgenetik ist der Maßstab, an dem die billigeren Verfahren geeicht werden; sie kostet viel und dauert Monate.');
  const aufwand = {
    euro: posten(GENETIK.kostenHa.map((c) => c * F), ['bs-genetik-kosten-ha'], { preisstand: eintrag('bs-genetik-kosten-ha').bezugsjahr, jeProbe: GENETIK.kostenProbe }),
    arbeitsstunden: null, // Feldaufwand nur als Beispiel im Text, nicht als Kennzahl
    wartezeitTage: posten(GENETIK.wartezeit, ['sa-zaehl-genetik-wartezeit']),
  };
  return dichteMessung({
    verfahren: 'kotgenetik', art: o.art, wahr: wahreDichte(o.art, o.dichte), faktor: { mittel: 1, spanne: [1, 1] },
    cv: cvAusSigma(GENETIK.sigma), s: KG, aufwand, hinweise, zufall, o, gueltig,
  });
}

// --- Wärmebild vom Fahrzeug ----------------------------------------------------

/**
 * Nächtliche Wärmebildzählung vom Fahrzeug mit Distance Sampling (nur Reh).
 * @param {object} o { art, dichte, flaeche_ha, systematischerFaktor? }
 * @param {function} [zufall]
 */
export function zaehlWaermebild(o, zufall = null) {
  pruefeZufall(zufall);
  const F = o.flaeche_ha;
  pruefeFlaeche(F);
  const gueltig = o.art === 'reh';
  const hinweise = [];
  if (!gueltig) hinweise.push('Die Wärmebildzählung vom Fahrzeug ist nur für Rehwild geprüft.');
  hinweise.push('Gezählt wird nur entlang der Wege; liegen die Wege abseits der Einstände, fällt der Bestand zu niedrig aus.');
  const faktor = { mittel: geomMitte(WAERMEBILD.gegenGenetik), spanne: WAERMEBILD.gegenGenetik };
  const aufwand = {
    euro: posten(WAERMEBILD.kostenHa.map((c) => c * F), ['bs-waermebild-boden-kosten-ha'], { preisstand: eintrag('bs-waermebild-boden-kosten-ha').bezugsjahr }),
    arbeitsstunden: null,
    wartezeitTage: posten(WAERMEBILD.wartezeit, ['sa-zaehl-waermebild-wartezeit']),
  };
  return dichteMessung({ verfahren: 'waermebild-fahrzeug', art: o.art, wahr: wahreDichte(o.art, o.dichte), faktor, cv: WAERMEBILD.cv, s: WB, aufwand, hinweise, zufall, o, gueltig });
}

// --- Streckenrückrechnung ----------------------------------------------------

/**
 * Streckenrückrechnung nach der Verordnungslogik „Strecke = Zuwachs“: Frühjahrsbestand = Strecke / (r · w)
 * mit der Zuwachsrate r der Verordnung je weibliches Stück und dem Weibchenanteil w (README Gl. P5 ohne
 * Dämpfung). Der Fehler ist nicht als Zahl angesetzt, er ergibt sich aus dem Modell: Dämpfung des Zuwachses,
 * Prädation, Austausch und nicht erfasste Sterblichkeit machen den Wert zu einem Mindestbestand.
 * In der Zuwachsfassung 'gemessen' teilt die Rechnung durch den nutzbaren Zuwachs, von dem die unbemerkten Verluste schon
 * abgezogen sind (parameter.js, nutzbarerZuwachs).
 * @param {object} o
 * @param {string} o.art
 * @param {number[]} [o.strecken] Strecke (Stück im Revier, mit Fallwild) der letzten Jahre
 * @param {object} [o.revier] alternativ: Revier aus erzeugeRevier() (liest revier.protokoll)
 * @param {number} [o.flaeche_ha] Standard: Fläche des Reviers
 * @param {number} [o.jahre] wie viele der letzten Jahre gemittelt werden (Standard alle)
 */
export function zaehlStreckenrueckrechnung(o, P = PARAMETER) {
  const art = o.art;
  const a = P.arten[art];
  if (!a) throw new Error(`Wildmodul (Zählung): unbekannte Wildart ${art}`);
  let strecken = o.strecken;
  if (!strecken && o.revier) strecken = o.revier.protokoll.map((p) => p.strecke[art]);
  strecken = strecken || [];
  const F = o.flaeche_ha ?? o.revier?.flaeche_ha;
  pruefeFlaeche(F);
  const reihe = strecken.slice(-(o.jahre || strecken.length));
  const hinweise = [];
  const gueltig = reihe.length > 0;
  if (!gueltig) hinweise.push('Ohne Strecke keine Rückrechnung.');
  const zuwachsJeStueck = a.nutzbarerZuwachs ?? a.zuwachsrate * P.population.weibchenanteilZuwachs;
  const mittel = gueltig ? reihe.reduce((s, x) => s + x, 0) / reihe.length : 0;
  const messwert = gueltig ? mittel / (F / 100) / zuwachsJeStueck : null;
  let cvReihe = null;
  if (reihe.length >= 2 && mittel > 0) {
    const v = reihe.reduce((s, x) => s + (x - mittel) ** 2, 0) / (reihe.length - 1);
    cvReihe = Math.sqrt(v) / mittel;
  }
  if (F < STRECKE.mindestflaeche) hinweise.push(`Empfohlen sind etwa ${STRECKE.mindestflaeche} ha; auf kleiner Fläche verfälschen Wechselwild und Zufall die Strecke.`);
  hinweise.push(a.nutzbarerZuwachs == null
    ? 'Die Rechnung „Strecke = Zuwachs“ ergibt einen Mindestbestand: Was nicht in der Strecke erscheint (Prädation, unentdecktes Fallwild, Abwanderung), fehlt.'
    : 'Unbemerkte Verluste sind mit einem Durchschnitt eingerechnet. Risse durch Wolf und Luchs und Abwanderung fehlen.');
  hinweise.push(`Eine Kohortenanalyse mit Altersansprache folgt dem Bestand verlässlich erst etwa ${STRECKE.verzug} Jahre rückwirkend.`);
  const s = { fehler: new Set([...ST.fehler, a.kennungen?.zuwachs ?? STRECKE.zuwachsKennung[art], ...(a.kennungen?.unbemerkt ? [a.kennungen.unbemerkt] : [])]), aufwand: ST.aufwand };
  return {
    verfahren: 'streckenrueckrechnung',
    art,
    einheit: 'Stück je 100 ha',
    gueltig,
    messwert,
    erwartung: messwert,
    cv: null,
    cvStreckenreihe: cvReihe,
    vertrauensbereich95: null,
    faktorBereich95: null,
    erfassungsfaktor: null,
    zuwachsJeStueck,
    jahre: reihe.length,
    fehlerStatus: 'nicht beziffert (ergibt sich aus dem Modell)',
    aufwand: {
      euro: null,
      arbeitsstunden: null,
      wartezeitTage: posten([0, 0], [], { bemerkung: 'nach Abschluss des Jagdjahres; die Strecke liegt dann vor' }),
    },
    aufwandStatus: 'nicht beziffert (gering, die Strecke liegt vor)',
    kennungen: kennungsliste(s),
    hinweise,
  };
}

// --- Verbiss je Baumart aus verbiss() ----------------------------------------

function ueberlappung([lo, hi], von, bis) {
  return Math.max(0, Math.min(bis, hi) - Math.max(von, lo)) / (hi - lo);
}

/** Leittriebverbiss und Zuwachsfaktor je Baumart, gemittelt über 0,2 m bis Äserhöhe Reh (wie das Gutachten). */
function verbissJeArt(v, P) {
  const von = P.gutachten.hoeheVon;
  const bis = P.arten.reh.aeserhoehe;
  const out = {};
  for (const art of BAUMARTEN) {
    const klassen = v.arten?.[art];
    if (!klassen) continue;
    let n = 0; let p = 0; let zf = 0;
    klassen.forEach((kl, k) => {
      const g = ueberlappung(HOEHENKLASSEN[k], von, bis);
      n += g; p += g * kl.verbiss; zf += g * kl.zuwachsfaktor;
    });
    if (n > 0) out[art] = { p: p / n, zuwachsfaktor: zf / n };
  }
  return out;
}

/** Wilson-Bereich (95 %) eines Anteils aus x Treffern bei n Pflanzen. */
function wilson(x, n) {
  if (!(n > 0)) return [0, 1];
  const p = x / n;
  const z2 = Z95 * Z95;
  const m = (p + z2 / (2 * n)) / (1 + z2 / n);
  const h = (Z95 * Math.sqrt(p * (1 - p) / n + z2 / (4 * n * n))) / (1 + z2 / n);
  return [Math.max(0, m - h), Math.min(1, m + h)];
}

function binomial(n, p, zufall) {
  let x = 0;
  for (let i = 0; i < n; i++) if (zufall() < p) x += 1;
  return x;
}

/** Erkennbare Änderung des Verbissprozents (Prozentpunkte) bei n Pflanzen (sa-zaehl-vi-erkennbar-form). */
export function zaehlErkennbareAenderung(n) {
  return n > 0 ? VERBISSAUFNAHME.erkennbar / Math.sqrt(n) : Infinity;
}

/** Pflanzen je Baumart, um eine Änderung von `prozentpunkte` zu erkennen (Umkehrung). */
export function zaehlPflanzenFuerAenderung(prozentpunkte) {
  return Math.ceil((VERBISSAUFNAHME.erkennbar / prozentpunkte) ** 2);
}

// --- Weisergatter --------------------------------------------------------------

/**
 * Weisergatter (gezäunte Fläche und ungezäunte Vergleichsfläche): misst den Wildeinfluss, nicht die Dichte.
 * @param {object} o
 * @param {object} o.verbiss Ergebnis von verbiss() für die Revierfläche (außen)
 * @param {number} o.paare Zahl der Vergleichsflächenpaare
 * @param {number} [o.alterJahre] Alter der Gatter (Wirksamkeit des gewarteten Zauns)
 * @param {boolean} [o.gebirge] Ausfallrisiko wie im Gebirge
 * @param {number} [o.pflanzenJeArt] gemessene Pflanzen je Baumart und Fläche
 * @param {function} [zufall]
 */
export function zaehlWeisergatter(o, zufall = null, P = PARAMETER) {
  pruefeZufall(zufall);
  if (!o.verbiss) throw new Error('Wildmodul (Zählung): verbiss fehlt');
  const m = Math.max(0, Math.round(o.paare || 0));
  const nJe = Math.round(o.pflanzenJeArt ?? WEISERGATTER.pflanzenJeArt);
  const wZaun = zaunWirksamkeit(o.alterJahre || 0, true, P);
  const jeArt = verbissJeArt(o.verbiss, P);
  const cvPaar = m > 0 ? WEISERGATTER.paarfehler / Math.sqrt(m) : null;
  const aussagekraft = m >= WEISERGATTER.paareGesichert ? 'gesichert' : m >= WEISERGATTER.paareMittelwert ? 'mittelwert-mit-spanne' : m > 0 ? 'ampel' : 'keine';
  const arten = {};
  for (const [art, x] of Object.entries(jeArt)) {
    const n = m * nJe;
    const pIn = x.p * (1 - wZaun);
    const L = x.p > 0 ? (1 - x.zuwachsfaktor) / x.p : 0; // Höhenverlust je Verbiss (verbiss.js, V5)
    const zfIn = Math.max(0, 1 - pIn * L);
    const einfluss = zfIn > 0 ? 1 - x.zuwachsfaktor / zfIn : 0; // relativer Höhenzuwachsverlust außen
    let xa = n * x.p; let xi = n * pIn; let einflussM = einfluss;
    if (zufall && n > 0) {
      xa = binomial(n, x.p, zufall); xi = binomial(n, pIn, zufall);
      einflussM = einfluss * (1 + cvPaar * normal(zufall));
    }
    arten[art] = {
      pflanzen: n,
      verbissAussenProzent: n > 0 ? 100 * xa / n : null,
      verbissInnenProzent: n > 0 ? 100 * xi / n : null,
      bereichAussenProzent: n > 0 ? wilson(xa, n).map((q) => 100 * q) : null,
      wildeinfluss: m > 0 ? einflussM : null,
      hoehenverhaeltnis: m > 0 ? 1 - einflussM : null,
      bereichWildeinfluss: m > 0 ? [einflussM - Z95 * cvPaar * einfluss, einflussM + Z95 * cvPaar * einfluss] : null,
    };
  }
  const hinweise = [
    'Das Weisergatter zeigt den Einfluss des Wildes auf die Verjüngung, nicht wie viel Wild im Revier steht.',
    `Ein Befund wird erst nach ${WEISERGATTER.aufnahmenBelastbar} Aufnahmen belastbar; ein beschädigter Zaun entwertet die Reihe, wenn du ihn nicht vorher reparierst.`,
  ];
  if (aussagekraft === 'ampel') hinweise.push(`Mit weniger als ${WEISERGATTER.paareMittelwert} Paaren taugt das Ergebnis nur als Ampel; Fehlpaarung, Hase oder Brombeere können es umdrehen.`);
  if (aussagekraft !== 'gesichert' && m > 0) hinweise.push(`Für eine statistisch gesicherte Aussage braucht es etwa ${WEISERGATTER.paareGesichert} Paare; das erreicht meist erst eine Hegegemeinschaft.`);
  const lage = o.gebirge ? 'gebirge' : 'flachland';
  const aufnahmeStd = WEISERGATTER.aufnahmeMin.map((x) => m * x / MINUTEN_STUNDE * WEISERGATTER.personen);
  const bauStd = WEISERGATTER.bauStunden.map((x) => m * x);
  return {
    verfahren: 'weisergatter',
    einheit: 'Leittriebverbiss in %; Wildeinfluss = Höhenzuwachsverlust außen gegenüber innen (Anteil)',
    gueltig: m > 0,
    paare: m,
    aussagekraft,
    arten,
    cvWildeinfluss: cvPaar,
    zaunWirksamkeit: wZaun,
    ausfallJeJahr: WEISERGATTER.ausfallJahr[lage],
    fehlerStatus: statusAus(WG.fehler),
    aufwand: {
      euro: posten([m * WEISERGATTER.kostenPaar, m * WEISERGATTER.kostenPaar], ['bs-wg-foerderung-by'],
        { bemerkung: 'Förderpauschale Bayern je Weiserfläche als Kostennäherung (fünf Jahre Bindung)', preisstand: eintrag('bs-wg-foerderung-by').bezugsjahr }),
      arbeitsstunden: posten([bauStd[0] + aufnahmeStd[0], bauStd[1] + aufnahmeStd[1]],
        ['bs-wg-bau-personenstunden', 'bs-wg-aufnahme-minuten', 'sa-zaehl-wg-personen-aufnahme'],
        { bau: posten(bauStd, ['bs-wg-bau-personenstunden']), jeAufnahme: posten(aufnahmeStd, ['bs-wg-aufnahme-minuten', 'sa-zaehl-wg-personen-aufnahme']) }),
      wartezeitTage: posten([TAGE_JAHR, WEISERGATTER.aufnahmenBelastbar * TAGE_JAHR], ['sa-zaehl-wg-aufnahmen-belastbar'],
        { bemerkung: 'erste Aussage nach einer Vegetationsperiode, belastbar nach mehreren jährlichen Aufnahmen' }),
    },
    aufwandStatus: statusAus(WG.aufwand),
    kennungen: kennungsliste(WG),
    hinweise,
  };
}

// --- Eigene Verbissaufnahme ----------------------------------------------------

/**
 * Eigene Verbissaufnahme auf Verjüngungsflächen (Leittriebverbiss je Baumart, binomialer Stichprobenfehler).
 * @param {object} o
 * @param {object} o.verbiss Ergebnis von verbiss()
 * @param {number} o.flaechen Zahl der Verjüngungsflächen
 * @param {number} [o.pflanzenJeFlaeche] Standard bs-vi-pflanzen-je-flaeche-by
 * @param {object} [o.anteile] Anteil der Pflanzen je Baumart (Standard: gleich über die vorhandenen Arten)
 * @param {'raster'|'gutachterlich'} [o.auswahl]
 * @param {function} [zufall]
 */
export function zaehlVerbissaufnahme(o, zufall = null, P = PARAMETER) {
  pruefeZufall(zufall);
  if (!o.verbiss) throw new Error('Wildmodul (Zählung): verbiss fehlt');
  const k = Math.max(0, Math.round(o.flaechen || 0));
  const jeArt = verbissJeArt(o.verbiss, P);
  const artenListe = Object.keys(o.anteile || jeArt).filter((a) => jeArt[a]);
  const gewicht = (a) => (o.anteile ? o.anteile[a] : 1);
  const summe = artenListe.reduce((s, a) => s + gewicht(a), 0);
  const gesamt = k * (o.pflanzenJeFlaeche ?? VERBISSAUFNAHME.pflanzenJeFlaeche);
  const auswahl = o.auswahl || 'raster';
  if (!['raster', 'gutachterlich'].includes(auswahl)) throw new Error(`Wildmodul (Zählung): Auswahl ${auswahl} unbekannt`);
  const f = auswahl === 'gutachterlich' ? VERBISSAUFNAHME.gutachterlich : 1;
  const arten = {};
  for (const art of artenListe) {
    const n = summe > 0 ? Math.round(gesamt * gewicht(art) / summe) : 0;
    const p = Math.min(1, jeArt[art].p * f);
    const x = zufall && n > 0 ? binomial(n, p, zufall) : n * p;
    arten[art] = {
      pflanzen: n,
      verbissProzent: n > 0 ? 100 * x / n : null,
      erwartungProzent: 100 * p,
      standardfehlerProzentpunkte: n > 0 ? 100 * Math.sqrt(p * (1 - p) / n) : null,
      vertrauensbereich95Prozent: n > 0 ? wilson(x, n).map((q) => 100 * q) : null,
      erkennbareAenderungProzentpunkte: zaehlErkennbareAenderung(n),
    };
  }
  const hinweise = ['Nimm die Verbissaufnahme im Spätwinter vor dem Austrieb auf.'];
  if (auswahl === 'gutachterlich') hinweise.push('Gutachterlich ausgesuchte Flächen zeigen weniger Verbiss als ein Raster; für Vergleiche über die Jahre taugt nur ein festes Raster.');
  return {
    verfahren: 'verbissaufnahme',
    einheit: 'Leittriebverbiss in %',
    gueltig: k > 0,
    flaechen: k,
    auswahl,
    arten,
    fehlerStatus: statusAus(VI.fehler),
    aufwand: {
      euro: null, // Auftrag an ein Büro: keine Primärangabe
      arbeitsstunden: posten([k * VERBISSAUFNAHME.stundenJeFlaeche, k * VERBISSAUFNAHME.stundenJeFlaeche], ['sa-zaehl-vi-stunden-je-flaeche']),
      wartezeitTage: posten([0, 0], [], { bemerkung: 'Ergebnis mit der Aufnahme, aber nur im Spätwinter möglich' }),
    },
    aufwandStatus: statusAus(VI.aufwand),
    kennungen: kennungsliste(VI),
    hinweise,
  };
}

// --- Vergleich -----------------------------------------------------------------

/**
 * Alle Dichteverfahren für eine Art nebeneinander (Erwartungswerte, ohne Zufall): Kosten gegen Genauigkeit.
 * @param {object} o { art, dichte, flaeche_ha, kameras?, trakte?, naechte?, offenlandAnteil?, strecken?, revier? }
 * @returns {object[]} je Verfahren: verfahren, gueltig, euro, arbeitsstunden, wartezeitTage (je Spanne), cv,
 *   faktorBereich95, fehlerStatus, aufwandStatus
 */
export function zaehlVergleich(o) {
  const liste = [
    zaehlFormblatt(o),
    zaehlWildkamera({ ...o, kameras: o.kameras ?? KAMERA.bezugStandorte }),
    zaehlLosung(o),
    zaehlScheinwerfer(o),
    zaehlWaermebild(o),
    zaehlKotgenetik(o),
  ];
  if (o.strecken || o.revier) liste.push(zaehlStreckenrueckrechnung(o));
  return liste.map((r) => ({
    verfahren: r.verfahren,
    gueltig: r.gueltig,
    euro: r.aufwand.euro ? r.aufwand.euro.spanne : null,
    arbeitsstunden: r.aufwand.arbeitsstunden ? r.aufwand.arbeitsstunden.spanne : null,
    wartezeitTage: r.aufwand.wartezeitTage ? r.aufwand.wartezeitTage.spanne : null,
    cv: r.cv,
    faktorBereich95: r.faktorBereich95,
    fehlerStatus: r.fehlerStatus,
    aufwandStatus: r.aufwandStatus,
  }));
}
