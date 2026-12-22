// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Nichtwald-Flächenarten: Jahresschritt (Sukzession, Pflege), Abfragen (drohender Übergang, Zeigerarten).
// Reine, deterministische Funktionen. Zufall kommt nur über eine übergebene Funktion `zufall()` (Werte in [0, 1))
// hinein, wie im Kern. Jede Zahl kommt über ihre Kennung (zahlen.js); die Daten stehen in flaechenarten-daten.js.
//
// Kopplungen (nur beschrieben, hier nicht verdrahtet):
//   Kern      Erreicht eine Fläche den Vorwald (C8) oder die Stufe „Wald“ (KERN), meldet `jahrNichtwald` das
//             Ereignis „wiederbewaldung“; der Kern übernimmt die Fläche als Sukzessionsbestand.
//   Wild      Die Winteräsung offener Flächen (vb-ae-winteraesung-grasland, -schlagflur) und die Gehölzdeckung sind
//             Eingaben für das Wildmodul; Verbiss bremst die Verbuschung bisher nicht (keine Rate belegt).
//   Betrieb   Kosten, Erträge, Förderung und Arbeitszeit der Pflege stehen als Kennungen in PFLEGEVERFAHREN; die
//             Rechnung gehört ins Wirtschaftsmodul.

import { FLAECHENARTEN, PFADE, RUECKWEGE, PFLEGEVERFAHREN, WEIDETIERE, ZIELBESATZ, ZEIGERARTEN, STREITPUNKTE, KERN } from './flaechenarten-daten.js';
import { wert, spanne, annahme, eintrag, herkunft, hat } from './zahlen.js';

export { FLAECHENARTEN, PFADE, RUECKWEGE, PFLEGEVERFAHREN, WEIDETIERE, ZIELBESATZ, ZEIGERARTEN, STREITPUNKTE, KERN };

const GEHOELZARTEN = new Set(['C4', 'C8', 'B9', 'F12']);
const OFFENE_RUECKFALLART = Object.freeze({ F12: 'F10', C4: 'C6', C8: 'C6', B9: 'B1' });

/** Flächenart nach Kennung; wirft bei unbekannter Kennung. */
export function flaechenart(k) {
  const f = FLAECHENARTEN[k];
  if (!f) throw new Error(`Unbekannte Flächenart „${k}“`);
  return f;
}

// ---------------------------------------------------------------------------------------------------------------
// Zahlen aus Kennungen
// ---------------------------------------------------------------------------------------------------------------

function stufen() { return annahme('sa-ofl-deckungsstufen'); }

/** Wert innerhalb einer Spanne an der Lage q (0 = untere, 1 = obere Grenze). */
function lage(lo, hi, q) { return lo + (hi - lo) * q; }

function kennwert(k, q) {
  const e = eintrag(k);
  if (Array.isArray(e.spanne) && e.spanne.length === 2) return lage(e.spanne[0], e.spanne[1], q);
  return wert(k);
}

function annahmewert(id, teil, q) {
  let a = annahme(id);
  if (teil) a = a[teil];
  if (typeof a === 'number') return a;
  if (a && typeof a.von === 'number') return lage(a.von, a.bis, q);
  if (a && typeof a.jahre === 'number') return a.jahre;
  throw new Error(`Spielannahme ${id}${teil ? '.' + teil : ''} hat keinen Zahlenwert`);
}

/** Leutratal-Rate: Gehölzzunahme je Jahr auf flachgründigem Wellenkalk (Prozentpunkte/a). */
function leutraRate(q) {
  const a = eintrag('olm-leutra-gehoelz-1972'), b = eintrag('olm-leutra-gehoelz-2008');
  return (kennwert('olm-leutra-gehoelz-2008', q) - wert('olm-leutra-gehoelz-1972')) / (b.bezugsjahr - a.bezugsjahr);
}

/** Zeitpunkt (Jahre) einer Stufe nach ihrer Zeitangabe. */
function zeitpunkt(z, q, opt = {}) {
  if (z.summe) return z.summe.reduce((s, t) => s + zeitpunkt(t, q, opt), 0);
  if (z.kennung) return kennwert(z.kennung, q);
  if (z.annahme) return annahmewert(z.annahme, z.teil, q);
  if (z.tuempel) {
    return opt.tuempelVerlandung === 'verfahren' ? annahmewert('sa-ofl-tuempel-verlandung-verfahren', null, q)
      : kennwert('gw-st-tuempel-verlandung-spiel', q);
  }
  if (z.rechnung === 'leutra') {
    const a = eintrag('olm-leutra-gehoelz-1972'), b = eintrag('olm-leutra-gehoelz-2008');
    return (b.bezugsjahr - a.bezugsjahr) + kennwert('olm-leutra-kiefernwald-prognose', q);
  }
  throw new Error('Unbekannte Zeitangabe einer Stufe');
}

function zieldeckung(ziel) {
  if (ziel === 'pionierwald') return wert('ols-ackerbrache-pionierwald-baumdeckung');
  return stufen()[ziel];
}

function samenquelleNah(standort) {
  return typeof standort.samenquelle_m === 'number' && standort.samenquelle_m <= annahme('sa-ofl-gehoelz-samenquelle').m;
}

// Fehlt eine Standortangabe, gilt die mittlere Ausprägung (keine Zahl, nur Klassenwahl; README).
const STANDORT_STANDARD = Object.freeze({ naehrstoff: 'mittel', gruendigkeit: 'mittel' });

function passt(wenn, standort) {
  if (!wenn) return true;
  for (const [g, liste] of Object.entries(wenn)) {
    const v = standort[g] ?? STANDORT_STANDARD[g] ?? null;
    if (!liste.includes(v)) return false;
  }
  return true;
}

// ---------------------------------------------------------------------------------------------------------------
// Zustand
// ---------------------------------------------------------------------------------------------------------------

function stufeFuer(pfad, art, ursprung) {
  if (!pfad) return 0;
  const st = PFADE[pfad].stufen;
  if (art === ursprung) return 0;
  let k = 0;
  st.forEach((s, i) => { if (s.nach === art) k = i + 1; });
  return k;
}

/**
 * Neuer Zustand einer Nichtwaldfläche.
 * @param {string} art Kennung der Flächenart
 * @param {object} o { zufall: () => [0,1) (Pflicht, legt die Lage der Fläche in belegten Spannen fest),
 *   ursprung?: Kennung, brachejahre?: Jahre seit letzter Nutzung, gehoelz?: Gehölzdeckung in %, entwaessert?: bool }
 */
export function neuerZustand(art, o = {}) {
  const f = flaechenart(art);
  if (typeof o.zufall !== 'function') throw new Error('neuerZustand: Zufallsfunktion fehlt');
  const ursprung = o.ursprung ?? art;
  const pfad = FLAECHENARTEN[ursprung]?.pfad ?? f.pfad;
  // Spielannahme sa-ofl-streuung: jede Fläche liegt einmalig an einer festen Stelle der belegten Spannen
  const quantil = annahme('sa-ofl-streuung').verteilung === 'gleich' ? o.zufall() : 0.5;
  return {
    art, ursprung, pfad, stufe: stufeFuer(pfad, art, ursprung), quantil,
    jahre: o.brachejahre ?? 0, gehoelz: o.gehoelz ?? 0, gehoelzBeiPflege: o.gehoelz ?? 0,
    alter: 0, entwaessert: !!o.entwaessert,
    zaehler: { seitPflege: o.brachejahre ?? 0, entwaessert: 0, vernaesst: 0, pflege: 0, nachpflege: 0, aufwuchsJahre: 0, waldJahre: 0, brennen: 0, seitSoemmerung: 0 },
    bracheBeiWiederaufnahme: null, wiederaufwuchs: null, rechtlichWald: f.rechtsstatus === 'wald', schlamm_cm: o.schlamm_cm ?? null,
    duengung: false, ueberbeweidet: false,
  };
}

// ---------------------------------------------------------------------------------------------------------------
// Jahresschritt
// ---------------------------------------------------------------------------------------------------------------

function imSperrzeitraum(monat) {
  if (typeof monat !== 'number') return false;
  const s = annahme('sa-ofl-schnittsperre');
  return monat >= s.von && monat <= s.bis;
}

function gehoelzrateOhnePflege(z, standort, opt) {
  const pfad = z.pfad ? PFADE[z.pfad] : null;
  if (!pfad) return 0;
  if (pfad.rate) {
    if (standort.gruendigkeit === 'flach' && pfad.rate.flach) return leutraRate(z.quantil);
    return kennwert(pfad.rate.sonst.kennung, z.quantil);
  }
  // Spielannahme sa-ofl-gehoelz-linear: linear auf die Zieldeckung der nächsten Stufe
  if (annahme('sa-ofl-gehoelz-linear').regel !== 'linear') return 0;
  const naechste = naechsteStufen(z, standort, opt).find((s) => s.ziel && s.zeit);
  if (!naechste) return 0;
  const rest = zeitpunkt(naechste.zeit, z.quantil, opt) - z.jahre;
  const ziel = zieldeckung(naechste.ziel);
  if (rest <= 0) return Math.max(0, ziel - z.gehoelz);
  return Math.max(0, (ziel - z.gehoelz) / rest);
}

function naechsteStufen(z, standort, opt) {
  if (!z.pfad) return [];
  return PFADE[z.pfad].stufen.slice(z.stufe).map((s, i) => ({ ...s, index: z.stufe + i }))
    .filter((s) => s.nach !== z.art && passt(s.wenn, standort) && (!s.samenquelle || samenquelleNah(standort)) && (!s.nur || s.nur.includes(z.art)));
}

/** Zeitpunkt, zu dem die aktuelle Flächenart auf dem Pfad erreicht wurde (0 am Pfadbeginn oder bei Deckungsstufen). */
function stufeStart(z, opt) {
  if (!z.pfad || z.art === z.ursprung) return 0;
  const st = PFADE[z.pfad].stufen;
  for (let i = Math.min(z.stufe, st.length) - 1; i >= 0; i--) {
    if (st[i].nach === z.art) return st[i].zeit && !st[i].zaehler ? stufeZeit(st[i], z, opt) : 0;
  }
  return 0;
}

function stufeZeit(s, z, opt) {
  let t = zeitpunkt(s.zeit, z.quantil, opt);
  if (s.mindestens) t = Math.max(t, wert(s.mindestens));
  return t;
}

function stufeErreicht(s, z, opt) {
  if (s.gehoelz) return z.gehoelz >= stufen()[s.gehoelz];
  const zaehlt = s.zaehler ? z.zaehler[s.zaehler] : z.jahre;
  return zaehlt >= stufeZeit(s, z, opt);
}

function weidewirkung(m, z, f, hinweise) {
  const gruppe = f.weidegruppe ?? 'maessig';
  const ziel = wert(ZIELBESATZ[gruppe]);
  const sw = annahme('sa-ofl-beweidung-schwellen');
  const besatz = m.besatz_gve;
  if (typeof besatz !== 'number') throw new Error('beweidung: besatz_gve fehlt');
  const [oerLo, oerHi] = spanne('wt-ab-oer4-spanne');
  if (besatz < oerLo || besatz > oerHi) hinweise.push('Der Besatz liegt außerhalb der Spanne der Öko-Regelung 4; die Förderung entfällt.');
  if (f.kennung === 'A3') hinweise.push(f.hinweis);
  let stufe = 'angemessen';
  if (besatz < ziel * sw.unter_anteil) stufe = 'unter';
  else if (besatz > ziel * sw.ueber_anteil) stufe = 'ueber';
  const tier = WEIDETIERE[m.tierart];
  if (!tier) throw new Error(`beweidung: unbekannte Tierart „${m.tierart}“`);
  const q = z.quantil;
  let rate = null;
  const quelle = (tier.rate[m.zeitraum] ?? tier.rate.sonst);
  if (quelle.kennung) rate = kennwert(quelle.kennung, q);
  else rate = annahmewert(quelle.annahme, quelle.teil, q);
  if (tier.grenze && z.gehoelz > wert(tier.grenze)) {
    hinweise.push('Die Fläche ist zu stark verbuscht: Ziegen übernutzen hier die Krautschicht. Erst mechanisch vorpflegen.');
    rate = 0;
  }
  return { stufe, rate, ziel };
}

/**
 * Ein Jahr einer Nichtwaldfläche.
 * @param {object} zustand aus `neuerZustand` (wird nicht verändert)
 * @param {object} standort { naehrstoff: 'arm'|'mittel'|'reich', kalk: bool, gruendigkeit: 'flach'|'mittel'|'tief',
 *   samenquelle_m: Abstand zu Samenbäumen/-sträuchern, artenreicheWieseNah: bool, entwaessert: bool }
 * @param {object[]} massnahmen [{ verfahren, anzahl?, monat?, tierart?, besatz_gve?, zeitraum? }]
 * @param {object} [optionen] { tuempelVerlandung: 'spanne'|'verfahren' }
 * @returns {{ zustand: object, ereignisse: object[], hinweise: string[], herkunft: object[], durchgefuehrt: string[] }}
 *   durchgefuehrt (Verzahnung 22.12.2026): Pflegeverfahren, die in diesem Jahr wirklich ausgeführt wurden (für Kosten im
 *   Betriebsmodul); abgewiesene (nicht vorgesehen, gesperrt, zu dicht) fehlen.
 */
export function jahrNichtwald(zustand, standort = {}, massnahmen = [], optionen = {}) {
  const z = structuredClone(zustand);
  const ereignisse = [], hinweise = [];
  if (z.art === KERN) return { zustand: z, ereignisse, hinweise: ['Die Fläche ist Wald und gehört zum Kern.'], herkunft: [], durchgefuehrt: [] };
  const f = flaechenart(z.art);
  const st = stufen();
  z.alter += 1;
  z.duengung = false;
  z.ueberbeweidet = false;

  let haelt = false, faktor = 1, gehoelzAenderung = null, schnitte = 0, zurueck = false;
  const genutzt = new Set();
  const ausgefuehrt = new Set();
  for (const m of massnahmen) {
    const v = m.verfahren;
    if (!PFLEGEVERFAHREN[v]) {
      if (v) genutzt.add(v);
      continue;
    }
    if (!f.pflege.includes(v)) { hinweise.push(`${PFLEGEVERFAHREN[v].name} ist auf „${f.name}“ nicht vorgesehen.`); continue; }
    const schnitt = ['roden', 'entbuschen', 'stockhieb', 'roehrichtschnitt'].includes(v);
    if (schnitt && f.rechtsstatus !== 'wald' && imSperrzeitraum(m.monat)) {
      hinweise.push(`${PFLEGEVERFAHREN[v].name}: vom 1. März bis 30. September gesperrt.`);
      continue;
    }
    genutzt.add(v);
    ausgefuehrt.add(v);
    if (v === 'mahd' || v === 'mulchen') {
      haelt = true; schnitte += m.anzahl ?? 1;
      const intervall = standort.kalk && f.gruppe === 'magerrasen' ? annahme('sa-ofl-schlehe-mulchintervall').jahre : wert('ols-mulchen-max-intervall-gehoelzfrei');
      if (z.zaehler.seitPflege <= intervall) gehoelzAenderung = 'jungwuchs-weg';
      else hinweise.push('Seit dem letzten Schnitt sind zu viele Jahre vergangen; die Gehölze sind zu alt für Mahd oder Mulchen.');
    } else if (v === 'brennen') {
      haelt = true; z.zaehler.brennen += 1;
      if (standort.kalk && z.zaehler.brennen > wert('ols-brennen-schlehe-wirkdauer')) hinweise.push('Die Schlehe dringt trotz jährlichen Brennens ein.');
      else gehoelzAenderung = 'jungwuchs-weg';
      if (z.zaehler.brennen > wert('olm-brennen-gehoelzfrei')) hinweise.push('Über die beobachtete Dauer des Brennens hinaus ist die Wirkung nicht belegt.');
    } else if (v === 'beweidung') {
      const w = weidewirkung(m, z, f, hinweise);
      if (w.stufe === 'unter') { faktor = annahme('sa-ofl-unterbeweidung').anteil; hinweise.push('Unterbeweidung: Die Fläche versaumt langsam.'); }
      else haelt = true;
      if (w.stufe === 'ueber') {
        z.ueberbeweidet = true;
        hinweise.push(`Überbeweidung: Weiderest unter ${wert('wt-ab-weiderest-min')} %, offener Boden über ${wert('wt-ab-ueberbeweidung-offenboden')} % drohen.`);
      }
      z.gehoelz = Math.min(100, Math.max(0, z.gehoelz + w.rate));
    } else if (v === 'entbuschen' || v === 'roden') {
      if (v === 'entbuschen' && z.gehoelz > st.entbuschbar) {
        hinweise.push('Zu dicht für den Freischneider: geschlossenes Gebüsch muss gerodet werden.');
        ausgefuehrt.delete(v);
        continue;
      }
      if (z.rechtlichWald && f.rechtsstatus !== 'wald') hinweise.push('Der Aufwuchs gilt inzwischen als Wald; Roden braucht eine Genehmigung zur Waldumwandlung.');
      z.wiederaufwuchs = { ziel: z.gehoelz };
      z.gehoelz = 0; z.gehoelzBeiPflege = 0; z.zaehler.nachpflege = 0; z.zaehler.aufwuchsJahre = 0;
      zurueck = true;
      if (GEHOELZARTEN.has(z.art)) {
        const neu = FLAECHENARTEN[z.ursprung] && !GEHOELZARTEN.has(z.ursprung) ? z.ursprung : OFFENE_RUECKFALLART[z.art];
        ereignisse.push({ art: 'uebergang', von: z.art, nach: neu, grund: v });
        z.art = neu;
      }
    } else if (v === 'stockhieb') {
      zurueck = true;
      if (z.pfad === 'trasse') { z.gehoelz = 0; z.gehoelzBeiPflege = 0; }
    } else if (v === 'tuempelpflege') {
      zurueck = true; haelt = true;
      if (z.art === 'F1' && z.pfad === 'tuempel') { ereignisse.push({ art: 'uebergang', von: z.art, nach: z.ursprung, grund: v }); z.art = z.ursprung; }
    } else if (v === 'teichwirtschaft' || v === 'roehrichtschnitt' || v === 'ackerbau') {
      haelt = true;
    } else if (v === 'winterung') {
      if (z.schlamm_cm != null) z.schlamm_cm *= 1 - kennwert('gw-st-winterung-schlammrueckgang', z.quantil) / 100;
    } else if (v === 'soemmerung') {
      z.zaehler.seitSoemmerung = 0;
    } else if (v === 'grabenverschluss') {
      z.entwaessert = false;
    } else if (v === 'duengung') {
      z.duengung = true;
    }
  }
  if (!genutzt.has('brennen')) z.zaehler.brennen = 0;

  // Teich: Schlamm und Sömmerung
  if (z.pfad === 'teich' || z.art === 'S10') {
    if (genutzt.has('teichwirtschaft') && !genutzt.has('winterung') && z.schlamm_cm != null) z.schlamm_cm += kennwert('gw-st-teich-verschlammung-spiel', z.quantil);
    z.zaehler.seitSoemmerung += genutzt.has('soemmerung') ? 0 : 1;
    if (z.zaehler.seitSoemmerung > wert('gw-st-soemmerung-intervall')) hinweise.push('Der Teich wurde zu lange nicht gesömmert; die Teichbodenflora verschwindet.');
  }

  // Moor: Entwässerung und Vernässung zählen
  const entw = standort.entwaessert ?? z.entwaessert;
  z.entwaessert = genutzt.has('grabenverschluss') ? false : entw;
  if (z.entwaessert) { z.zaehler.entwaessert += 1; z.zaehler.vernaesst = 0; } else { z.zaehler.vernaesst += 1; z.zaehler.entwaessert = 0; }

  // Gehölze
  if (gehoelzAenderung === 'jungwuchs-weg') z.gehoelz = z.gehoelzBeiPflege;
  else if (!haelt && !zurueck) z.gehoelz = Math.min(100, z.gehoelz + faktor * gehoelzrateOhnePflege(z, standort, optionen));
  // Nachpflege nach Entbuschen/Roden; sonst Wiederaufwuchs (Spielannahme sa-ofl-wiederaufwuchs-linear)
  if (z.wiederaufwuchs && !zurueck) {
    const np = annahme('sa-ofl-nachpflege');
    if (schnitte >= np.schnitte_je_jahr) {
      z.zaehler.nachpflege += 1;
      if (z.zaehler.nachpflege >= kennwert('olg-pflege-rueckfuehrung-gebuesch', z.quantil)) {
        z.wiederaufwuchs = null;
        ereignisse.push({ art: 'grasnarbe-geschlossen' });
      }
    } else {
      z.zaehler.aufwuchsJahre += 1;
      const dauer = wert('zg-pfl-wiederaufwuchs-nach-entbuschung');
      if (annahme('sa-ofl-wiederaufwuchs-linear').regel === 'linear') z.gehoelz = Math.min(100, z.gehoelz + z.wiederaufwuchs.ziel / dauer);
      if (z.zaehler.aufwuchsJahre >= dauer) z.wiederaufwuchs = null;
      hinweise.push('Ohne Nachpflege schlagen die Gehölze wieder aus.');
    }
  }
  if (haelt || zurueck) z.gehoelzBeiPflege = z.gehoelz;

  // Brachezähler und Rückwege
  if (haelt || zurueck) {
    if (z.bracheBeiWiederaufnahme == null) z.bracheBeiWiederaufnahme = z.jahre;
    z.stufe = stufeFuer(z.pfad, z.art, z.ursprung);
    z.jahre = stufeStart(z, optionen);
    z.zaehler.seitPflege = 0;
  } else {
    z.jahre += faktor;
    z.zaehler.seitPflege += faktor;
    z.bracheBeiWiederaufnahme = null;
    z.zaehler.pflege = 0;
  }
  if (haelt) {
    const rw = RUECKWEGE.find((r) => r.von === z.art && genutzt.has(r.pflege));
    if (rw && (!rw.wennUrsprung || rw.wennUrsprung.includes(z.ursprung))) {
      const ok = (!rw.mahdAnzahl || schnitte >= annahme('sa-ofl-nachpflege').schnitte_je_jahr)
        && (!rw.ohneDuengung || !z.duengung) && (!rw.samenquelle || standort.artenreicheWieseNah)
        && (!rw.hoechstensBrache || (z.bracheBeiWiederaufnahme ?? 0) <= wert(rw.hoechstensBrache));
      if (ok) {
        z.zaehler.pflege += 1;
        if (z.zaehler.pflege >= zeitpunkt(rw.zeit, z.quantil, optionen)) {
          const nach = rw.nach === 'ursprung' ? z.ursprung : rw.nach;
          ereignisse.push({ art: 'uebergang', von: z.art, nach, grund: 'rueckweg', hinweis: rw.hinweis });
          z.art = nach; z.zaehler.pflege = 0; z.stufe = stufeFuer(z.pfad, z.art, z.ursprung); z.jahre = 0;
        }
      } else z.zaehler.pflege = 0;
    }
  }

  // Sukzession: weiteste erreichte Stufe
  const kandidaten = naechsteStufen(z, standort, optionen).filter((s) => stufeErreicht(s, z, optionen));
  for (const s of kandidaten.filter((k) => k.ereignis)) ereignisse.push({ art: s.ereignis, hinweis: s.hinweis });
  const sprung = kandidaten.filter((k) => k.nach).pop();
  const weiter = kandidaten.length ? kandidaten[kandidaten.length - 1].index + 1 : z.stufe;
  if (sprung) {
    let nach = sprung.nach;
    if (nach === 'ursprung') nach = ['F13', 'F15', 'F16'].includes(z.ursprung) ? z.ursprung : 'F15';
    ereignisse.push({ art: 'uebergang', von: z.art, nach, grund: 'sukzession', hinweis: sprung.hinweis });
    z.art = nach;
  }
  z.stufe = sprung && z.art === z.ursprung ? 0 : Math.max(z.stufe, weiter);
  if (z.art === 'C8' || z.art === KERN) {
    if (!ereignisse.some((e) => e.art === 'wiederbewaldung') && (sprung || z.art === KERN)) {
      ereignisse.push({ art: 'wiederbewaldung', an: 'kern', gehoelz: z.gehoelz, ursprung: z.ursprung });
    }
  }

  // Rechtlich Wald (§ 2 ThürWaldG): Gehölzaufwuchs über die Frist auf aufgegebener Fläche
  if (FLAECHENARTEN[z.art]?.rechtsstatus !== 'wald' && z.art !== KERN) {
    if (!haelt && z.gehoelz >= st.verbuscht) z.zaehler.waldJahre += 1; else if (haelt) z.zaehler.waldJahre = 0;
    if (!z.rechtlichWald && z.zaehler.waldJahre >= wert('olr-thuerwaldg-sukzession-wald-jahre')) {
      z.rechtlichWald = true;
      ereignisse.push({ art: 'rechtlich-wald', hinweis: 'Der Gehölzaufwuchs gilt in der Regel als Wald nach dem Thüringer Waldgesetz.' });
    }
  }
  return { zustand: z, ereignisse, hinweise, herkunft: herkunftListe(z, genutzt, kandidaten), durchgefuehrt: [...ausgefuehrt] };
}

function kennungenIn(obj) {
  return [...JSON.stringify(obj).matchAll(/"((?:ol[a-z]|gw|wt|zg|wl|vb|sa)-[a-z0-9-]+)"/g)].map((m) => m[1]);
}

function herkunftListe(z, genutzt, stufenListe) {
  const k = new Set();
  if (z.pfad) for (const x of kennungenIn(PFADE[z.pfad].rate ?? {})) k.add(x);
  for (const s of stufenListe) for (const x of kennungenIn(s)) k.add(x);
  for (const v of genutzt) if (PFLEGEVERFAHREN[v]) for (const x of PFLEGEVERFAHREN[v].kennungen) k.add(x);
  return [...k].filter(hat).map((x) => herkunft(x));
}

// ---------------------------------------------------------------------------------------------------------------
// Abfragen
// ---------------------------------------------------------------------------------------------------------------

/**
 * Welcher Übergang droht ohne Pflege als nächster, und wann?
 * @returns {{ nach: string|null, ereignis: string|null, inJahren: number|null, ausloeser: string, hinweis: string|null,
 *   rechtlichWaldInJahren: number|null }}
 */
export function drohenderUebergang(zustand, standort = {}, optionen = {}) {
  const z = zustand;
  const st = stufen();
  let best = null;
  for (const s of naechsteStufen(z, standort, optionen)) {
    let t;
    if (s.gehoelz) {
      const rate = gehoelzrateOhnePflege(z, standort, optionen);
      if (z.gehoelz >= st[s.gehoelz]) t = 0;
      else if (rate > 0) t = Math.ceil((st[s.gehoelz] - z.gehoelz) / rate);
      else continue;
    } else {
      const zaehlt = s.zaehler ? z.zaehler[s.zaehler] : z.jahre;
      if (s.zaehler === 'entwaessert' && !(standort.entwaessert ?? z.entwaessert)) continue;
      if (s.zaehler === 'vernaesst' && (standort.entwaessert ?? z.entwaessert)) continue;
      t = Math.max(0, Math.ceil(stufeZeit(s, z, optionen) - zaehlt));
    }
    if (!best || t < best.inJahren) best = { nach: s.nach ?? null, ereignis: s.ereignis ?? null, inJahren: t, ausloeser: s.gehoelz ? 'gehoelzdeckung' : 'zeit', hinweis: s.hinweis ?? null };
  }
  let rw = null;
  const fa = FLAECHENARTEN[z.art];
  if (fa && fa.rechtsstatus !== 'wald' && !z.rechtlichWald) {
    const rest = wert('olr-thuerwaldg-sukzession-wald-jahre') - z.zaehler.waldJahre;
    const rate = gehoelzrateOhnePflege(z, standort, optionen);
    if (z.gehoelz >= st.verbuscht) rw = Math.max(0, rest);
    else if (rate > 0) rw = Math.ceil((st.verbuscht - z.gehoelz) / rate) + rest;
  }
  return { ...(best ?? { nach: null, ereignis: null, inJahren: null, ausloeser: 'keiner', hinweis: null }), rechtlichWaldInJahren: rw };
}

// ---------------------------------------------------------------------------------------------------------------
// Zeigerarten
// ---------------------------------------------------------------------------------------------------------------

function schwelle(b, opt) {
  if (b.streitig === 'gelbbauchunke-wasserdauer' && opt.gelbbauchunkeWasserdauer === 'verfahren') return spanne('wl-tuempel-gelbbauchunke-wasserdauer')[0];
  if (b.k) {
    if (b.teil === 'unten') return spanne(b.k)[0];
    if (b.teil === 'oben') return spanne(b.k)[1];
    return wert(b.k);
  }
  if (b.a) return annahme(b.a)[b.teil];
  return b.v;
}

function vergleiche(ist, op, soll) {
  switch (op) {
    case '>=': return ist >= soll;
    case '<=': return ist <= soll;
    case '<': return ist < soll;
    case '>': return ist > soll;
    case '==': return ist === soll;
    default: throw new Error(`Unbekannter Vergleich ${op}`);
  }
}

function giltFuer(b, werte) {
  if (!b.wenn) return true;
  return Object.entries(b.wenn).every(([g, v]) => (Array.isArray(v) ? v.includes(werte[g]) : werte[g] === v));
}

/**
 * Eignung E einer Zeigerart (Rechenmodell des Wissenseintrags): 1 (alle Kriterien Stufe B), 0,5 (ein Kriterium nur
 * Stufe C), 0 (Ausschluss). Fehlende Größen werden nicht entschieden, sondern in `fehlend` gemeldet.
 * @param {string} id Zeigerart
 * @param {string|null} art Flächenart (null: Rolle nicht prüfen)
 * @param {object} werte Größen der Fläche (gehoelz, brachejahre, erste_mahd_tag, fische, …)
 * @param {object} [optionen] { gelbbauchunkeWasserdauer: 'streng'|'verfahren' }
 */
export function zeigerEignung(id, art, werte = {}, optionen = {}) {
  const za = ZEIGERARTEN[id];
  if (!za) throw new Error(`Unbekannte Zeigerart „${id}“`);
  const rolle = art ? za.rollen[art] ?? null : null;
  const gruende = [], fehlend = [];
  if (art && !rolle) return { id, rolle, E: 0, stufe: 'aus', gruende: [{ grund: 'keine Rolle auf dieser Flächenart' }], fehlend, sofort: false };
  if (rolle === 'V') {
    const erwartet = (za.erwartetWenn ?? []).some((b) => werte[b.g] !== undefined && vergleiche(werte[b.g], b.op, schwelle(b, optionen)));
    return { id, rolle, E: erwartet ? 1 : 0, stufe: erwartet ? 'verfall' : 'aus', gruende, fehlend, sofort: false };
  }
  let E = 1, sofort = false;
  for (const b of za.bedingungen) {
    if (!giltFuer(b, werte)) continue;
    const ist = werte[b.g];
    if (ist === undefined || ist === null) { fehlend.push(b.g); continue; }
    const soll = schwelle(b, optionen);
    const ok = vergleiche(ist, b.op, soll);
    gruende.push({ g: b.g, op: b.op, soll, ist, erfuellt: ok, kennung: b.k ?? b.a ?? null });
    if (!ok) {
      if (b.stufe === 'aus') { E = 0; if (b.sofort) sofort = true; } else E = Math.min(E, annahme('sa-zeiger-b-c-grenze').eignung_c);
    }
  }
  return { id, rolle, E, stufe: E === 1 ? 'B' : E > 0 ? 'C' : 'aus', gruende, fehlend, sofort };
}

/** Größen, die sich aus dem Zustand ergeben (vom Aufrufer übersteuerbar). */
function werteAusZustand(z, standort, massnahmen) {
  const w = { flaechenart: z.art, gehoelz: z.gehoelz, brachejahre: z.zaehler.seitPflege, entwaessert: !!(standort.entwaessert ?? z.entwaessert), duengung: !!z.duengung };
  for (const m of massnahmen) {
    if (m.verfahren === 'duengung') w.duengung = true;
    if (m.verfahren === 'mahd' && typeof m.tag === 'number') w.erste_mahd_tag = Math.min(w.erste_mahd_tag ?? m.tag, m.tag);
    if (m.verfahren === 'beweidung') { if (m.tierart === 'schaf') w.schafweide = true; if (m.tierart === 'ziege') w.ziegenweide = true; }
  }
  if (w.schafweide && w.ziegenweide === undefined) w.ziegenweide = false;
  return w;
}

/**
 * Zeigerarten, die auf der Fläche zu erwarten sind, mit Eignung.
 * @param {object} umfeld zusätzliche Größen (Mahdtag, Fische, Abstand zum Wald, Höhe …); übersteuern den Zustand
 */
export function zeigerErwartet(zustand, standort = {}, umfeld = {}, optionen = {}, massnahmen = []) {
  const werte = { ...werteAusZustand(zustand, standort, massnahmen), ...umfeld };
  const out = [];
  for (const za of Object.values(ZEIGERARTEN)) {
    if (!za.rollen[zustand.art]) continue;
    const e = zeigerEignung(za.id, zustand.art, werte, optionen);
    out.push({ ...e, name: za.name, sichtbar: za.sichtbar ? spanne(za.sichtbar) : null, schutz: za.schutz });
  }
  return out;
}

/**
 * Zeigerarten, die durch die geplanten Maßnahmen oder den nächsten Übergang gefährdet sind.
 * Vergleicht die Eignung heute mit der Eignung nach einem Jahr mit diesen Maßnahmen und prüft Handlungen gegen
 * Fortpflanzungsstätten (z. B. „verfuellen“, „aufforsten“, „mahd_brutzeit“ als Maßnahmen ohne Pflegeverfahren).
 */
export function zeigerGefaehrdet(zustand, standort = {}, umfeld = {}, massnahmen = [], optionen = {}) {
  const jetzt = new Map(zeigerErwartet(zustand, standort, umfeld, optionen, massnahmen).map((e) => [e.id, e]));
  const r = jahrNichtwald(zustand, standort, massnahmen, optionen);
  const danach = r.zustand.art === KERN ? new Map() : new Map(zeigerErwartet(r.zustand, standort, umfeld, optionen, massnahmen).map((e) => [e.id, e]));
  const drohend = drohenderUebergang(r.zustand, standort, optionen);
  const handlungen = new Set(massnahmen.map((m) => m.verfahren));
  const out = [];
  for (const [id, e] of jetzt) {
    if (e.rolle === 'V') continue;
    const za = ZEIGERARTEN[id];
    const gruende = [];
    const d = danach.get(id);
    if (!d) gruende.push('Die Flächenart wechselt; die Art hat dort keine Rolle.');
    else if (d.E < e.E) gruende.push(`Eignung sinkt von ${e.E} auf ${d.E}.`);
    for (const h of za.fortpflanzungsstaette) if (handlungen.has(h)) gruende.push(`Die Handlung „${h}“ trifft Fortpflanzungs- oder Ruhestätten.`);
    if (drohend.nach && drohend.nach !== KERN && !za.rollen[drohend.nach] && drohend.inJahren !== null) gruende.push(`In etwa ${drohend.inJahren} Jahren droht der Übergang zu ${drohend.nach}.`);
    if (gruende.length) out.push({ id, name: za.name, jetzt: e.E, danach: d ? d.E : 0, schutz: za.schutz, gruende });
  }
  return out;
}

function verschwindensjahre(za) {
  if (za.verschwinden?.k) return wert(za.verschwinden.k);
  if (za.verschwinden?.a) return annahmewert(za.verschwinden.a, za.verschwinden.teil, annahme('sa-zeiger-verschwinden').lage);
  return annahme('sa-zeiger-verschwinden')[za.lebensdauer];
}

/**
 * Ausbreitungsdistanz einer Zeigerart in Metern (oder null, wenn nicht belegt).
 */
export function ausbreitung_m(id) {
  const za = ZEIGERARTEN[id];
  if (!za?.ausbreitung) return null;
  const e = eintrag(za.ausbreitung.k);
  const v = za.ausbreitung.teil === 'oben' ? spanne(za.ausbreitung.k)[1] : za.ausbreitung.teil === 'unten' ? spanne(za.ausbreitung.k)[0] : wert(za.ausbreitung.k);
  return String(e.einheit).startsWith('km') ? v * annahme('sa-einheit-km').m : v;
}

/**
 * Ein Jahr der Zeigerarten einer Fläche: Besiedlung (p × E innerhalb der Ausbreitungsdistanz), Verschwinden (sofort bei
 * Ereignissen, sonst nach n Jahren mit E = 0).
 * @param {object} vorkommen { [id]: { da: bool, jahreOhneEignung: number } }
 * @param {object[]} eignungen Ergebnis von `zeigerErwartet`
 * @param {object} umfeld { abstand_m: { [id]: Meter zum nächsten Vorkommen } }
 * @param {() => number} zufall Pflicht
 */
export function zeigerJahr(vorkommen, eignungen, umfeld = {}, zufall) {
  if (typeof zufall !== 'function') throw new Error('zeigerJahr: Zufallsfunktion fehlt');
  const neu = {}, ereignisse = [];
  for (const e of eignungen) {
    const za = ZEIGERARTEN[e.id];
    const alt = vorkommen[e.id] ?? { da: false, jahreOhneEignung: 0 };
    const v = { ...alt };
    if (v.da) {
      if (e.E === 0 && e.sofort) { v.da = false; v.jahreOhneEignung = 0; ereignisse.push({ art: 'verschwunden', id: e.id, sofort: true }); }
      else if (e.E === 0) {
        v.jahreOhneEignung += 1;
        if (v.jahreOhneEignung >= verschwindensjahre(za)) { v.da = false; v.jahreOhneEignung = 0; ereignisse.push({ art: 'verschwunden', id: e.id, sofort: false }); }
      } else v.jahreOhneEignung = 0;
    } else if (e.E > 0) {
      const d = umfeld.abstand_m?.[e.id];
      const reichweite = ausbreitung_m(e.id);
      const erreichbar = typeof d === 'number' && (reichweite === null || d <= reichweite);
      if (erreichbar) {
        const p = za.besiedlung ? wert(za.besiedlung) : annahmewert('sa-zeiger-besiedlung-p', null, annahme('sa-zeiger-besiedlung-p').lage);
        if (zufall() < p * e.E) { v.da = true; v.jahreOhneEignung = 0; ereignisse.push({ art: 'besiedelt', id: e.id }); }
      }
    }
    neu[e.id] = v;
  }
  return { vorkommen: neu, ereignisse };
}

/** Prüft, ob alle Kennungen der Daten auflösbar sind (für Tests und Werkzeuge). */
export function fehlendeKennungen() {
  const fehlt = [];
  for (const k of kennungenIn({ FLAECHENARTEN, PFADE, RUECKWEGE, PFLEGEVERFAHREN, WEIDETIERE, ZIELBESATZ, ZEIGERARTEN, STREITPUNKTE })) if (!hat(k)) fehlt.push(k);
  return [...new Set(fehlt)];
}
