// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Betriebsjahr in Phasen (Stand 22.12.2026). jahr() in betrieb.js ist die Abfolge dieser Phasen in fester
// Reihenfolge (sa-jahreszeiten); ein Aufrufer mit laufender Zeit kann sie einzeln an ihren Tagen aufrufen, z. B. den
// Sturmschaden am Sturmtag (sa-phasen). Der Zwischenstand eines Jahres („Lauf“) ist ein reines Datenobjekt (JSON):
// Zufallsströme stehen darin als Startwert und Zahl der schon gezogenen Werte, nicht als Funktion.
//
// Phasen:
//   beginneJahr  Teilflächen, Startwerte aus dem Hauptstrom, Witterung, Regionsjahr, Mast, Kalenderprüfung
//   hiebe        Rückegassen und Eingriffe des Plans (Winter); eingriff() für einzelne Hiebe zu beliebiger Zeit
//   winterwurf   Ereignismodul, Winterteil je Bestand: Sturm, Schneebruch (nur bestimmen)
//   sommerwurf   Ereignismodul, Sommerteil je Bestand: Käfer, Dürre, Brand, Eschentriebsterben, Nonne (nur bestimmen)
//   schaeden     bestimmte Abgänge anwenden, auf Wunsch nur einzelne Ursachen; liefert die Bäume mit Ursache
//   aufarbeitung angewandte Abgänge nach der Planangabe aufarbeitung als Schadholz oder Totholz verbuchen
//   fruehjahr    Pflanzung, Saat, Zaun, Einzelschutz, Ausfälle der Verjüngung, Verbiss
//   wachstum     Jahresschritt des Kerns, Schäle, Verbissgutachten, Protokoll je Bestand
//   abschluss    Offenflächen, Jagdjahr, Jahresabschluss, Kennzahlen; liefert das Jahresprotokoll
//   beendeJahr   alle noch offenen Phasen in der Reihenfolge von jahr()

import * as K from '../kern/index.js';
import * as E from '../ereignisse/index.js';
import * as W from '../wild/index.js';
import * as WI from '../wirtschaft/index.js';
import * as G from '../gelaende/index.js';
import { zahl, annahme } from './daten.js';
import { betriebsgroessen, vorratswert, zielKennzahlen } from './kennzahlen.js';
import { pruefePlan, tageDerPhase } from './kalender.js';
import {
  ableiten, aesungsindexAusOffenland, nichtwaldflaechen, pflegeKostenkennung, wz, fuehreEingriffAusVoll, schadholzPreisfaktor,
  WINTERURSACHEN, regionsmeldungen, mitRaster, legeRasterAn, baumumgebung, rehklassenFuer, wildParameter,
} from './betrieb.js';

/** Schadursachen mit Termin im Jahr, in der festen Reihenfolge der Terminziehung (ereignistermine). */
export const SCHADENSURSACHEN = ['sturm', 'schneebruch', 'spaetfrost', 'borkenkaefer', 'duerre', 'waldbrand', 'eschentriebsterben', 'nonne'];

/** Namen der Ursachen in der Du-Form-Ansprache (für Meldungen der Aufrufer). */
export const URSACHENNAMEN = {
  sturm: 'Sturm', schneebruch: 'Schneebruch', spaetfrost: 'Spätfrost', borkenkaefer: 'Buchdrucker', duerre: 'Dürre',
  waldbrand: 'Waldbrand', eschentriebsterben: 'Eschentriebsterben', nonne: 'Nonne',
};

// --- Hilfen (unverändert aus jahr() übernommen) ----------------------------------------------------------------

/** Bestandsobjekt des Betriebs aus einem Kern-Bestand. */
function neuerBetriebsbestand(id, name, bestand, kontext = {}) {
  return { id, name: name ?? id, bestand, kontext, schutz: { zaun: null, einzelschutz: {} }, ereignisZustand: {}, letzterEingriff: null };
}

/**
 * Förderangabe mit den Betriebsvorgaben ergänzen (programm, laufendeVerpflichtung, besitzflaeche, bedingungen); ohne
 * Antrag undefined. Das Programm der Vorgabe gilt nur für Maßnahmen, die es in diesem Programm gibt (sonst Richtlinie).
 */
function mitFoerdervorgaben(betrieb, f, massnahme = null) {
  if (!f) return undefined;
  const v = betrieb.foerderung;
  if (!v) return f;
  const out = { ...f };
  const art = f.massnahme ?? massnahme;
  if (out.programm == null && v.programm != null && (art == null || WI.REGELN.some((r) => r.massnahme === art && (r.programm ?? 'frl') === v.programm))) out.programm = v.programm;
  if (out.besitzflaeche == null && v.besitzflaeche != null) out.besitzflaeche = v.besitzflaeche;
  if (out.laufendeVerpflichtung == null && v.laufendeVerpflichtung != null) out.laufendeVerpflichtung = v.laufendeVerpflichtung;
  if (v.bedingungen) out.bedingungen = { ...v.bedingungen, ...(f.bedingungen || {}) };
  return out;
}

/** Teilfläche eines Bestands aus der Planangabe (kreis | femel | saum). */
function teilflaeche(b, t) {
  if (t.form === 'kreis') return K.kreisTeil(t.x, t.y, t.r);
  if (t.form === 'femel') return K.femelTeil(b, t.baumlaengen ?? 1, t.x ?? null, t.y ?? null);
  if (t.form === 'saum') return K.saumTeil(b, t.breite, t.rand ?? 'nord');
  throw new Error(`Betrieb: unbekannte Teilflächenform ${t.form}`);
}

function aufarbeitungFuer(plan, id) {
  const a = plan.aufarbeitung;
  if (a && typeof a === 'object') return !!a[id];
  return !!a;
}

/** Ausmaß des Schadens aus dem Plan, ein Wert für alle Bestände oder je Bestand; ohne Angabe kein Feld. */
function ausmassFuer(plan, id) {
  const a = plan.schadausmass;
  const wert = a && typeof a === 'object' ? a[id] : a;
  return wert == null ? {} : { schadausmass: wert };
}

function gesamtG(baeume) {
  return baeume.reduce((s, b) => s + K.kreisflaeche(b.bhd) * b.n, 0);
}

function summeVN(liste, F) {
  let v = 0;
  let n = 0;
  for (const b of liste) {
    v += (b.volumen ?? K.volumen(b.art, b.bhd, b.hoehe)) * b.n * F;
    n += b.n * F;
  }
  return { volumen: v, stueck: n };
}

/** Hiebe für das Wirtschaftsmodul, getrennt nach geschälten und ungeschälten Bäumen (sa-schaele-erloes). */
function hiebeFuer(B, liste, { verfahren = null, schadholz = false, absatz = null, stockpreis = null, schadausmass = null } = {}) {
  if (!liste.length) return [];
  const wertverlust = W.PARAMETER.schaele.wertverlustAnteil;
  const teile = [liste.filter((b) => b.geschaelt == null), liste.filter((b) => b.geschaelt != null)];
  const out = [];
  teile.forEach((t, i) => {
    if (!t.length) return;
    const fSchaele = i === 1 ? 1 - wertverlust : 1;
    const preisFaktor = schadholz ? (p) => schadholzPreisfaktor(p.art) * fSchaele : fSchaele;
    const h = { bestand: B.id, flaeche: B.bestand.flaeche, entnommen: t, verfahren, preisFaktor, schadholz, geschaelt: i === 1 };
    // Verzahnung 22.12.2026: Absatzweg je Hieb (Stockverkauf, Wirtschaftsmodul Stand 7); ohne Angabe wie bisher
    if (absatz) h.absatz = absatz;
    if (stockpreis != null) h.stockpreis = stockpreis;
    // 23.12.2026: Ausmaß des Schadens für das Zusatzmodul Kalamität; ohne Angabe gilt dessen Vorgabe
    if (schadausmass != null) h.schadausmass = schadausmass;
    out.push(h);
  });
  return out;
}

/**
 * Pflanzt über den Kern (K.pflanze) in die Verjüngungsschicht (sa-pflanzung-hoehenklasse). Seit 22.12.2026 legt der
 * Kern dabei eine Kultur an: in den ersten vier Vegetationsperioden gelten die Anwuchsausfälle der Versuchspflanzung
 * (Kern, sa-kultur-anwuchs). Die Stückzahl ist absolut, also schon um eine Feinerschließung gekürzt.
 */
function pflanze(bestand, baumart, stueck) {
  K.pflanze(bestand, { art: baumart, stueck, hoehenklasse: annahme('sa-pflanzung-hoehenklasse') });
}

/** Stückzahl einer Pflanzung: stueck, oder stueckJeHa (Zahl oder { kennung }) × bepflanzte Fläche. */
function stueckzahl(p, B) {
  if (p.stueck != null) return p.stueck;
  const jeHa = typeof p.stueckJeHa === 'object' ? zahl(p.stueckJeHa.kennung) : p.stueckJeHa;
  return jeHa * (p.flaeche ?? B.bestand.flaeche);
}

const fuer = (liste, id) => (liste || []).filter((x) => x.bestand === id);

/** Zufallsstrom aus Startwert, der mitzählt, wie viele Werte gezogen wurden; vorgespult um `gezogen` Werte. */
function strom(saat, gezogen = 0) {
  const z = K.erzeugeZufall(saat);
  for (let k = 0; k < gezogen; k++) z();
  const f = () => {
    f.gezogen++;
    return z();
  };
  f.gezogen = gezogen;
  return f;
}

function gradDes(betrieb) {
  return betrieb.klimapfad ? E.mitKlimapfad(betrieb.grad, betrieb.klimapfad) : E.schwierigkeit(betrieb.grad);
}

/** Witterung und Regionsjahr aus den ersten zwei Startwerten des Hauptstroms (verändert den Betrieb nicht). */
function regionsjahr(betrieb, s0, s1, witterungVorgabe) {
  const J = betrieb.jahr + 1;
  const grad = gradDes(betrieb);
  let witterung = witterungVorgabe ?? E.erzeugeWitterung(J, grad, K.erzeugeZufall(s0));
  // Käfergenerationen aus dem Tageswetter (optionen.kaeferTageswetter): eigener Strom, die Ziehungen bleiben gleich
  if (betrieb.optionen?.kaeferTageswetter === true && !witterung.generationenJeStufe) {
    annahme('sa-kaefer-tageswetter');
    witterung = E.witterungMitTageswetter(witterung, () => K.erzeugeZufall(ableiten(s0, `tageswetter:${J}`)));
  }
  return E.regionJahr(betrieb.region, witterung, betrieb.klimapfad ? grad : betrieb.grad, K.erzeugeZufall(s1));
}

function pruefeLauf(betrieb, lauf, phase) {
  if (!lauf || lauf.art !== 'betriebsjahr') throw new Error(`Betrieb: ${phase} braucht den Lauf aus beginneJahr`);
  if (lauf.jahr !== betrieb.jahr + 1) throw new Error(`Betrieb: Der Lauf gehört zum Jahr ${lauf.jahr}, der Betrieb steht vor ${betrieb.jahr + 1}`);
  if (lauf.erledigt.abschluss) throw new Error(`Betrieb: Das Jahr ${lauf.jahr} ist schon abgeschlossen`);
}

function bestandDes(betrieb, LB) {
  const B = betrieb.bestaende[LB.index];
  if (!B || B.id !== LB.id) throw new Error(`Betrieb: Bestand ${LB.id} passt nicht zum Lauf`);
  return B;
}

function kontextFuer(B, lauf) {
  const kontext = { ...B.kontext };
  if (B.letzterEingriff) {
    kontext.jahreSeitEingriff = lauf.jahr - B.letzterEingriff.jahr;
    kontext.entnommenerGrundflaechenanteil = B.letzterEingriff.anteil;
  }
  const nb = lauf.plan.nonneBekaempfung;
  if (nb && typeof nb === 'object' ? !!nb[B.id] : !!nb) kontext.nonneBekaempft = true;
  return kontext;
}

// --- Vorschau und Termine ---------------------------------------------------------------------------------------

/**
 * Regionsjahr des nächsten Betriebsjahres vorrechnen, ohne den Betrieb zu ändern. Zieht aus `zufall` genau die
 * ersten zwei Werte, die auch jahr() und beginneJahr() ziehen; mit demselben Strom ergibt sich also dasselbe
 * Regionsjahr (Witterung, Großsturm, Nassschnee, Mittelsturm, Nonne, Spätfrost, Käferbefall, Dürre).
 * @param {object} betrieb
 * @param {() => number} zufall Strom des Jahres (wird um zwei Werte weitergezogen)
 * @param {{ witterung? }} [o] vorgegebenes Witterungsjahr wie plan.witterung
 * @returns {{ jahr: number, info: object, region: object }}
 */
export function vorschauRegion(betrieb, zufall, o = {}) {
  if (typeof zufall !== 'function') throw new Error('vorschauRegion braucht eine Zufallsfunktion');
  const s0 = Math.floor(zufall() * 4294967296);
  const s1 = Math.floor(zufall() * 4294967296);
  const r = regionsjahr(betrieb, s0, s1, o.witterung);
  return { jahr: betrieb.jahr + 1, info: r.info, region: r.region };
}

/**
 * Phase, in der eine Ursache wirkt (sa-jahreszeiten, sa-ereignistermin): Sturm und Schneebruch im Winter
 * (Nassschnee des Typs Spätfrühjahr im Frühjahr), Spätfrost im Frühjahr, alle übrigen im Sommer.
 */
export function schadensphase(ursache, info = null) {
  if (ursache === 'schneebruch') return info?.grossschnee?.typ === 'spaetfruehjahr' ? 'fruehjahr' : 'winter';
  if (ursache === 'spaetfrost') return 'fruehjahr';
  return WINTERURSACHEN.has(ursache) ? 'winter' : 'sommer';
}

/**
 * Ereignistermine eines Betriebsjahres: je Ursache ein Tag in ihrer Phase (sa-ereignistermin). Zieht genau einen
 * Wert je Ursache in der Reihenfolge SCHADENSURSACHEN, unabhängig davon, ob die Ursache in diesem Jahr Schaden
 * bringt; die Termine hängen so nicht von der Schadenslage ab.
 * @param {{ jahr: number, info: object }} lauf Lauf aus beginneJahr oder Rückgabe von vorschauRegion
 * @param {() => number} zufall eigener Strom des Aufrufers (nicht der Jahresstrom)
 * @returns {Array<{ ursache, phase, wurf: 'winter'|'sommer'|null, datum: 'JJJJ-MM-TT', jahr, tagImJahr, regional }>}
 *   nach Datum sortiert. wurf: welcher Teil des Ereignismoduls die Abgänge liefert (Spätfrost: keiner, er wirkt
 *   in fruehjahr() auf die Verjüngung). regional: Regionsereignis des Jahres zu dieser Ursache oder null.
 */
export function ereignistermine(lauf, zufall) {
  if (typeof zufall !== 'function') throw new Error('ereignistermine braucht eine Zufallsfunktion');
  annahme('sa-ereignistermin');
  const info = lauf.info;
  const regional = {
    sturm: info.grosssturm ? { art: 'grosssturm', name: info.grosssturm.name } : info.mittelsturm ? { art: 'mittelsturm', name: info.mittelsturm.name ?? null } : null,
    schneebruch: info.grossschnee ? { art: 'nassschnee', name: info.grossschnee.name, typ: info.grossschnee.typ ?? null } : null,
    spaetfrost: info.spaetfrost ? { art: 'spaetfrost', name: info.spaetfrost.name ?? null } : null,
    borkenkaefer: { art: 'befall', befallMioM3: info.kaefer?.befallMioM3 ?? null },
    duerre: { art: 'duerre', D: info.duerre?.D ?? null },
    waldbrand: null,
    eschentriebsterben: null,
    nonne: info.nonne?.phase ? { art: 'nonne', phase: info.nonne.phase } : null,
  };
  const out = SCHADENSURSACHEN.map((u) => {
    const phase = schadensphase(u, info);
    const tage = tageDerPhase(phase, lauf.jahr);
    const d = tage[Math.min(tage.length - 1, Math.floor(zufall() * tage.length))];
    const wurf = u === 'spaetfrost' ? null : WINTERURSACHEN.has(u) ? 'winter' : 'sommer';
    return { ursache: u, phase, wurf, datum: `${d.jahr}-${d.mmtt}`, jahr: d.jahr, tagImJahr: d.tagImJahr, regional: regional[u] };
  });
  return out.sort((a, b) => a.jahr - b.jahr || a.tagImJahr - b.tagImJahr || SCHADENSURSACHEN.indexOf(a.ursache) - SCHADENSURSACHEN.indexOf(b.ursache));
}

// --- Phasen -------------------------------------------------------------------------------------------------------

/**
 * Beginn eines Betriebsjahres: Teilflächen des Plans, feste Ziehungen aus dem Hauptstrom, Witterung, Regionsjahr,
 * Mast, Kalenderprüfung, Äsungsindex, Wilddichte. Verändert den Betrieb (Teilflächen, Region) und liefert den Lauf.
 * Der Plan wird nicht kopiert: Ändert der Aufrufer lauf.plan zwischen den Phasen, gilt in jeder Phase der Stand beim
 * Aufruf (z. B. aufarbeitung bei aufarbeitung() und sommerwurf(), pflanzungen bei fruehjahr()).
 * @param {object} betrieb
 * @param {object} [plan] wie bei jahr()
 * @param {() => number} zufall Hauptstrom
 * @returns {object} Lauf (JSON)
 */
export function beginneJahr(betrieb, plan = {}, zufall) {
  if (typeof zufall !== 'function') throw new Error('beginneJahr braucht eine Zufallsfunktion');
  const J = betrieb.jahr + 1;
  const meldungen = [];

  // Verjüngung am Ort (nur mit Schalter): Raster vor dem ersten Eingriff, auch für neue Bestände und alte Zustände
  legeRasterAn(betrieb);

  // --- Vor dem Winter: Teilflächen (Femel, Loch, Saum) als eigene Bestände (Kern teileBestand, sa-teilflaeche) ---
  const teilEingriffe = [];
  for (const t of plan.teilflaechen || []) {
    annahme('sa-teilflaeche-betrieb');
    const B = betrieb.bestaende.find((x) => x.id === t.bestand);
    if (!B) throw new Error(`Betrieb: unbekannter Bestand ${t.bestand}`);
    const neuId = t.neu ?? `${t.bestand}-t${J}`;
    if (betrieb.bestaende.some((x) => x.id === neuId)) throw new Error(`Betrieb: Bestand ${neuId} gibt es schon`);
    const r = K.teileBestand(B.bestand, teilflaeche(B.bestand, t), { karte: `bestand:${B.id}` });
    const NB = neuerBetriebsbestand(neuId, t.name, r.teil, { ...B.kontext });
    NB.schutz = structuredClone(B.schutz);
    NB.letzterEingriff = B.letzterEingriff ? { ...B.letzterEingriff } : null;
    NB.ereignisZustand = structuredClone(B.ereignisZustand);
    betrieb.bestaende.push(NB);
    const hf = K.pruefeHiebsflaeche(r.teil.flaeche);
    meldungen.push(`Teilfläche ${neuId}: ${r.teil.flaeche.toFixed(2)} ha aus ${B.id} abgeteilt.`);
    if (!hf.fsc.erfuellt) meldungen.push(`Teilfläche ${neuId}: größer als die FSC-Höchstfläche eines Hiebs (${hf.fsc.grenze} ha).`);
    if (t.eingriff) teilEingriffe.push({ ...t.eingriff, bestand: neuId });
  }

  const nB = betrieb.bestaende.length;
  // Feste Zahl von Ziehungen aus dem Hauptstrom je Jahr: Witterung und Großereignisse hängen so nicht vom Plan ab.
  // Seit der Verzahnung: Bestände, die nach dem Start entstehen (Teilflächen, Wiederbewaldung), ziehen aus abgeleiteten
  // Strömen (sa-zufall-abgeleitet), damit die Zahl der Ziehungen gleich bleibt.
  const nFest = Math.min(betrieb.zufallsplaetze ?? nB, nB);
  if (nFest < nB) annahme('sa-zufall-abgeleitet');
  const saat = [];
  for (let i = 0; i < 2 + 2 * nFest; i++) saat.push(Math.floor(zufall() * 4294967296));

  // Klimapfad als eigene Rahmenbedingung (Ereignismodul Stand 5); ohne Angabe die Voreinstellung des Grads wie bisher
  const reg = regionsjahr(betrieb, saat[0], saat[1], plan.witterung);
  betrieb.region = reg.region;
  const info = reg.info;

  // Mast (Kern, sa-mast-markov): regional einheitlich, eigener Strom (sa-mast-zufallsstrom); wirkt im Folgejahr
  let mastJahr = null;
  let mastVorjahr = null;
  if (betrieb.mast) {
    annahme('sa-mast-zufallsstrom');
    const zM = K.erzeugeZufall(ableiten(saat[1], `mast:${J}`));
    const o = { regime: betrieb.mast.regime };
    if (betrieb.mast.vorjahr == null) betrieb.mast.vorjahr = K.zieheMast(null, zM, o);
    mastVorjahr = betrieb.mast.vorjahr;
    mastJahr = K.zieheMast(mastVorjahr, zM, o);
  }

  // Arbeitskalender: geplante Arbeiten gegen Sperr- und Fenstertage prüfen (nur Hinweis, kein Abbruch)
  let kalender = [];
  if (betrieb.optionen.kalenderpruefung !== false) {
    const kontext = {};
    for (const B of betrieb.bestaende) kontext[B.id] = { ...B.kontext, bodenart: B.kontext.bodenart ?? B.bestand.standort.bodenart };
    kalender = pruefePlan({ ...plan, eingriffe: [...(plan.eingriffe || []), ...teilEingriffe] }, betrieb, { jahr: J, kontext }).filter((k) => k.bewertung !== 'frei');
    for (const k of kalender) meldungen.push(`Arbeitskalender: ${k.text}`);
  }

  // Äsungsindex aus dem Offenlandanteil nachführen (Flächenarten ändern sich durch Sukzession und Pflege)
  if (betrieb.aesungAbgeleitet) betrieb.revier.aesungsindex = aesungsindexAusOffenland(betrieb.flaeche, betrieb.offenflaechen);

  const dichte = W.dichten(betrieb.revier); // Frühjahrsdichte des Jagdjahres
  const bestaende = betrieb.bestaende.map((B, i) => {
    const b = B.bestand;
    const F = b.flaeche;
    const k0 = K.kenngroessen(b);
    return {
      id: B.id, index: i, flaeche: F,
      saatE: i < nFest ? saat[2 + i] : ableiten(saat[0], `${B.id}:ereignisse:${J}`), gezogenE: 0,
      saatK: i < nFest ? saat[2 + nFest + i] : ableiten(saat[1], `${B.id}:kern:${J}`),
      anfang: { V: k0.V * F, N: k0.N * F, totholz: k0.totholz * F },
      idsVorher: betrieb.optionen.idListen ? b.baeume.map((x) => x.id) : null,
      gVor: gesamtG(b.baeume),
      entnommen: [], holz: [], ausschlag: null, erschliessung: null,
      winter: null, vorWinter: {}, sommer: null, offen: [], schaden: [], verbucht: 0, totholzVerbucht: [],
      massnahmen: [], gepflanzt: 0, gesaet: 0, ausfall: [], angebot: null, verbiss: null, gutachten: null, p: null,
    };
  });

  return {
    art: 'betriebsjahr', jahr: J, plan, teilEingriffe, nFest, info, mastJahr, mastVorjahr, meldungen, kalender,
    dichte, schaele: W.schaele({ dichte }), bestaende,
    erledigt: { hiebe: false, winterwurf: false, sommerwurf: false, fruehjahr: false, wachstum: false, abschluss: false },
  };
}

function eingriffAusfuehren(betrieb, lauf, LB, e) {
  const B = bestandDes(betrieb, LB);
  const b = B.bestand;
  const F = b.flaeche;
  const r = fuehreEingriffAusVoll(b, e);
  LB.entnommen.push(...r.entnommen);
  if (r.ausschlag) {
    LB.ausschlag ??= {};
    for (const [a, n] of Object.entries(r.ausschlag)) LB.ausschlag[a] = (LB.ausschlag[a] || 0) + n * F;
  }
  LB.holz.push({ entnommen: r.entnommen, verfahren: e.verfahren ?? null, absatz: e.absatz ?? null, stockpreis: e.stockpreis ?? null });
  return r.entnommen;
}

function merkeEingriff(B, lauf, LB) {
  if (LB.entnommen.length) B.letzterEingriff = { jahr: lauf.jahr, anteil: LB.gVor > 0 ? gesamtG(LB.entnommen) / LB.gVor : 0 };
}

/** Winter: Rückegassen und Eingriffe des Plans (einschließlich der Eingriffe auf neuen Teilflächen), je einmal. */
export function hiebe(betrieb, lauf) {
  pruefeLauf(betrieb, lauf, 'hiebe');
  if (lauf.erledigt.hiebe) return [];
  if (lauf.erledigt.wachstum) throw new Error('Betrieb: Hiebe nach dem Wachstum sind in diesem Jahr nicht mehr möglich');
  const plan = lauf.plan;
  const eingriffe = [...(plan.eingriffe || []), ...lauf.teilEingriffe];
  const out = [];
  for (const LB of lauf.bestaende) {
    const B = bestandDes(betrieb, LB);
    const b = B.bestand;
    const vorher = LB.entnommen.length;
    for (const g of fuer(plan.rueckegassen, B.id)) {
      const weg = K.legeRueckegassenAn(b, { abstand: g.abstand, breite: g.breite, achse: g.achse });
      LB.entnommen.push(...weg);
      LB.holz.push({ entnommen: weg, verfahren: g.verfahren ?? null, absatz: g.absatz ?? null, stockpreis: g.stockpreis ?? null });
      LB.erschliessung = { ...b.erschliessung, pruefung: K.pruefeErschliessung(b.erschliessung) };
    }
    for (const e of fuer(eingriffe, B.id)) eingriffAusfuehren(betrieb, lauf, LB, e);
    merkeEingriff(B, lauf, LB);
    for (const x of LB.entnommen.slice(vorher)) out.push({ bestand: B.id, ...x, stueck: x.n * LB.flaeche });
  }
  lauf.erledigt.hiebe = true;
  return out;
}

/**
 * Ein einzelner Eingriff zu beliebiger Zeit vor dem Wachstum (z. B. am Tag, an dem ein Hiebsauftrag fertig ist). Er
 * wirkt auf den Bestand, wie er an diesem Tag ist; vor dem Winterwurf zählt er für das Sturmrisiko dieses Jahres
 * (jahreSeitEingriff 0), danach erst im Folgejahr. Bäume, die er fällt, entfallen aus noch nicht angewandten
 * Abgangslisten (sa-phasen).
 * @param {object} e { bestand, regel, optionen?, nurArten?, verfahren?, absatz?, stockpreis? }
 * @returns {object[]} gefällte Bäume (Kopien mit bestand, n Stämme/ha, stueck)
 */
export function eingriff(betrieb, lauf, e) {
  pruefeLauf(betrieb, lauf, 'eingriff');
  if (lauf.erledigt.wachstum) throw new Error('Betrieb: Hiebe nach dem Wachstum sind in diesem Jahr nicht mehr möglich');
  const LB = lauf.bestaende.find((x) => x.id === e.bestand);
  if (!LB) throw new Error(`Betrieb: unbekannter Bestand ${e.bestand}`);
  const B = bestandDes(betrieb, LB);
  if (lauf.erledigt.winterwurf) annahme('sa-phasen');
  const weg = eingriffAusfuehren(betrieb, lauf, LB, e);
  merkeEingriff(B, lauf, LB);
  return weg.map((x) => ({ bestand: B.id, ...x, stueck: x.n * LB.flaeche }));
}

/**
 * Winterwurf: Ereignismodul (bestandWinter) je Bestand mit dem Kontext des letzten Eingriffs. Bestimmt die Abgänge
 * durch Sturm und Schneebruch, wendet sie aber noch nicht an (schaeden()).
 * @returns {{ ursache: { stueck, volumen } }} Summen je Ursache über den Betrieb (noch nicht angewandt)
 */
export function winterwurf(betrieb, lauf) {
  pruefeLauf(betrieb, lauf, 'winterwurf');
  if (lauf.erledigt.winterwurf) throw new Error('Betrieb: Der Winterwurf dieses Jahres ist schon gerechnet');
  for (const LB of lauf.bestaende) {
    const B = bestandDes(betrieb, LB);
    const z = strom(LB.saatE, LB.gezogenE);
    const w = E.bestandWinter({ bestand: B.bestand, info: lauf.info, kontext: kontextFuer(B, lauf), zufall: z, optionen: { volumen: K.volumen } });
    LB.gezogenE = z.gezogen;
    LB.winter = w;
    LB.offen.push(...w.abgaenge);
  }
  lauf.erledigt.winterwurf = true;
  return offeneSummen(lauf, ['sturm', 'schneebruch']);
}

/** Bestand im Stand vor dem Winterwurf: angewandte Winterabgänge über die gemerkten Originale zurückgenommen. */
function bestandVorWinter(b, LB) {
  const orig = LB.vorWinter;
  const ids = Object.keys(orig);
  if (!ids.length) return b;
  const da = new Set(b.baeume.map((x) => x.id));
  const baeume = b.baeume.map((x) => orig[x.id] ?? x);
  for (const k of ids) if (!da.has(orig[k].id)) baeume.push(orig[k]);
  return { ...b, baeume };
}

/**
 * Sommerwurf: Ereignismodul (bestandSommer) je Bestand. Setzt den Zufallsstrom des Winterwurfs fort und rechnet auf
 * dem Bestand vor dem Winterschaden; Sanierung und Sturmholzaufarbeitung folgen der Planangabe aufarbeitung zum
 * Zeitpunkt des Aufrufs, die Nonnenbekämpfung der Planangabe nonneBekaempfung.
 */
export function sommerwurf(betrieb, lauf) {
  pruefeLauf(betrieb, lauf, 'sommerwurf');
  if (!lauf.erledigt.winterwurf) throw new Error('Betrieb: Der Sommerwurf braucht den Winterwurf');
  if (lauf.erledigt.sommerwurf) throw new Error('Betrieb: Der Sommerwurf dieses Jahres ist schon gerechnet');
  for (const LB of lauf.bestaende) {
    const B = bestandDes(betrieb, LB);
    const auf = aufarbeitungFuer(lauf.plan, B.id);
    const anteil = annahme('sa-aufarbeitung-anteil')[auf ? 'ja' : 'nein'];
    const z = strom(LB.saatE, LB.gezogenE);
    const s = E.bestandSommer({
      bestand: bestandVorWinter(B.bestand, LB), winter: LB.winter, info: lauf.info, kontext: kontextFuer(B, lauf),
      zustand: B.ereignisZustand, aktionen: { sanierung: anteil, sturmholzAufarbeitung: anteil }, zufall: z, optionen: { volumen: K.volumen },
    });
    LB.gezogenE = z.gezogen;
    B.ereignisZustand = s.zustand;
    LB.sommer = { zuwachsfaktor: s.zuwachsfaktor, ereignisse: s.ereignisse };
    LB.offen.push(...s.abgaenge);
    LB.vorWinter = {};
  }
  lauf.erledigt.sommerwurf = true;
  return offeneSummen(lauf, ['borkenkaefer', 'duerre', 'waldbrand', 'eschentriebsterben', 'nonne']);
}

function offeneSummen(lauf, ursachen) {
  const s = {};
  for (const LB of lauf.bestaende) {
    for (const a of LB.offen) {
      if (!ursachen.includes(a.ursache)) continue;
      const t = s[a.ursache] || (s[a.ursache] = { stueck: 0, volumen: 0 });
      t.stueck += a.n * LB.flaeche;
      t.volumen += a.volumen * LB.flaeche;
    }
  }
  return s;
}

/**
 * Bestimmte, noch nicht angewandte Abgänge anwenden (Kern wendeAbgaengeAn). Die Bäume verlassen den Bestand sofort;
 * ob sie Schadholz oder Totholz werden, entscheidet erst aufarbeitung().
 * @param {object} [o] { ursachen?: string[] (Standard alle), bestaende?: string[] }
 * @returns {object[]} je Abgang eine Kopie des Baums mit bestand, ursache, schadform, n (Stämme/ha), stueck,
 *   volumen (m³ je Stamm), ganz (Datensatz ganz abgegangen) und aufgearbeitet: null (noch offen)
 */
export function schaeden(betrieb, lauf, o = {}) {
  pruefeLauf(betrieb, lauf, 'schaeden');
  const ursachen = o.ursachen ?? null;
  const out = [];
  for (const LB of lauf.bestaende) {
    if (o.bestaende && !o.bestaende.includes(LB.id)) continue;
    const anwenden = LB.offen.filter((a) => !ursachen || ursachen.includes(a.ursache));
    if (!anwenden.length) continue;
    const B = bestandDes(betrieb, LB);
    const b = B.bestand;
    const raus = new Set(anwenden);
    LB.offen = LB.offen.filter((a) => !raus.has(a));
    const da = new Map(b.baeume.map((x) => [x.id, x]));
    // Bäume, die seit dem Wurf ein Hieb dieses Jahres ganz entnommen hat, entfallen (sa-phasen)
    let liste = anwenden;
    if (LB.entnommen.length) {
      const gefaellt = new Set(LB.entnommen.map((x) => x.id));
      liste = anwenden.filter((a) => da.has(a.id) || !gefaellt.has(a.id));
    }
    if (!liste.length) continue;
    // Bestand vor dem Winterschaden für den Sommerwurf merken (nur die betroffenen Bäume, Kopien)
    if (!lauf.erledigt.sommerwurf) {
      for (const a of liste) if (!(a.id in LB.vorWinter) && da.has(a.id)) LB.vorWinter[a.id] = { ...da.get(a.id) };
    }
    const r = K.wendeAbgaengeAn(b, liste, { aufarbeiten: true });
    for (const e of r.entfernt) e.aufgearbeitet = null;
    LB.schaden.push(...r.entfernt);
    const bleibt = new Set(b.baeume.map((x) => x.id));
    for (const e of r.entfernt) out.push({ bestand: B.id, ...e, stueck: e.n * LB.flaeche, ganz: !bleibt.has(e.id) });
  }
  return out;
}

/**
 * Angewandte, noch offene Abgänge verbuchen: mit Aufarbeitung (Planangabe aufarbeitung, je Bestand) als Schadholz
 * für den Jahresabschluss, sonst als Totholz des Bestands (wie Kern wendeAbgaengeAn).
 * @returns {{ schadholz: number, totholz: number }} m³ des Betriebs aus dieser Verbuchung
 */
export function aufarbeitung(betrieb, lauf) {
  pruefeLauf(betrieb, lauf, 'aufarbeitung');
  const s = { schadholz: 0, totholz: 0 };
  for (const LB of lauf.bestaende) {
    if (LB.verbucht >= LB.schaden.length) continue;
    const B = bestandDes(betrieb, LB);
    const b = B.bestand;
    const auf = aufarbeitungFuer(lauf.plan, B.id);
    // Eine laufende Summe je Verbuchung, in der Reihenfolge der Anwendung (wie Kern wendeAbgaengeAn)
    let t = 0;
    for (let k = LB.verbucht; k < LB.schaden.length; k++) {
      const e = LB.schaden[k];
      e.aufgearbeitet = auf;
      if (auf) s.schadholz += e.volumen * e.n * LB.flaeche;
      else {
        b.totholz[e.art] += e.volumen * e.n;
        t += e.volumen * e.n;
      }
    }
    LB.verbucht = LB.schaden.length;
    LB.totholzVerbucht.push(t);
    s.totholz += t * LB.flaeche;
  }
  return s;
}

/** Frühjahr: Pflanzung, Saat, Zaun, Einzelschutz, Ausfälle der Verjüngung (Spätfrost, Plan), Verbiss. */
export function fruehjahr(betrieb, lauf) {
  pruefeLauf(betrieb, lauf, 'fruehjahr');
  if (lauf.erledigt.fruehjahr) throw new Error('Betrieb: Das Frühjahr dieses Jahres ist schon gerechnet');
  const J = lauf.jahr;
  const plan = lauf.plan;
  const info = lauf.info;
  const mitKultur = (id) => fuer(plan.pflanzungen, id).length + fuer(plan.saaten, id).length > 0;
  const zuOeffnen = (LB) => mitKultur(LB.id) || LB.entnommen.length > 0 || LB.schaden.length > 0;
  let umgebung;
  const oeffne = (b) => K.oeffneVerjuengungsraster(b, J, umgebung ??= baumumgebung(betrieb, lauf.bestaende.filter(zuOeffnen).map((LB) => bestandDes(betrieb, LB).bestand)));
  for (const LB of lauf.bestaende) {
    const B = bestandDes(betrieb, LB);
    const b = B.bestand;
    const F = b.flaeche;
    const massnahmen = LB.massnahmen;
    const kulturen = mitKultur(B.id);
    // Verjüngung am Ort: Hiebe und Schäden seit dem letzten Jahr öffnen ihre Zellen, bevor gepflanzt wird
    if (mitRaster(betrieb) && zuOeffnen(LB)) oeffne(b);
    let gepflanzt = 0;
    for (const pf of fuer(plan.pflanzungen, B.id)) {
      const stueck = stueckzahl(pf, B);
      pflanze(b, pf.baumart, stueck);
      gepflanzt += stueck;
      massnahmen.push({ art: 'pflanzung', baumart: pf.baumart, stueck, wurzel: pf.wurzel, bestand: B.id, foerderung: mitFoerdervorgaben(betrieb, pf.foerderung, 'pflanzung') });
    }
    let gesaet = 0;
    for (const sa of fuer(plan.saaten, B.id)) {
      // Saaterfolg: Mitte der belegten Spanne (Kern, sa-saat-erfolg, ohne Zufallsfunktion), damit der Plan keine Zufallszahl verbraucht
      const k = K.saeen(b, { art: sa.baumart, samenJeHa: sa.samenJeHa });
      gesaet += k.nJeHa * F;
      const m = { art: 'saat', baumart: sa.baumart, flaeche: sa.flaeche ?? F, bestand: B.id, foerderung: mitFoerdervorgaben(betrieb, sa.foerderung, 'saat') };
      if (sa.kg != null) m.kg = sa.kg;
      massnahmen.push(m);
    }
    for (const z of fuer(plan.zaun, B.id)) {
      const fl = z.flaeche ?? F;
      B.schutz.zaun = { baujahr: J, gewartet: !!z.gewartet };
      if (z.abbauSpaeter) Object.assign(B.schutz.zaun, { abbauSpaeter: true, flaeche: fl, lfm: z.lfm ?? null, rotwild: !!z.rotwild });
      const foerderung = z.foerderung ? mitFoerdervorgaben(betrieb, { rotwild: betrieb.revier.rotwildgebiet != null || !!z.rotwild, ...z.foerderung }, 'zaun') : undefined;
      const m = { art: 'zaun', flaeche: fl, bestand: B.id, foerderung };
      if (z.lfm != null) m.lfm = z.lfm;
      if (z.abbauSpaeter) m.abbauSpaeter = true;
      if (z.rotwild) m.rotwild = true;
      massnahmen.push(m);
    }
    for (const _ of fuer(plan.zaunAbbau, B.id)) {
      // Abbau als eigene Maßnahme nur, wenn er beim Bau nicht schon mitbezahlt wurde (Wirtschaftsmodul, sa-zaun-kosten)
      const z = B.schutz.zaun;
      if (z && z.abbauSpaeter) {
        const m = { art: 'zaunabbau', flaeche: z.flaeche, bestand: B.id };
        if (z.lfm != null) m.lfm = z.lfm;
        massnahmen.push(m);
      }
      B.schutz.zaun = null;
    }
    for (const s of fuer(plan.einzelschutz, B.id)) {
      B.schutz.einzelschutz[s.baumart] = s.anteil;
      const m = { art: 'einzelschutz', stueck: s.stueck, hoehe: s.hoehe, bestand: B.id, foerderung: mitFoerdervorgaben(betrieb, s.foerderung, 'einzelschutz') };
      if (s.material != null) m.material = s.material;
      if (s.abbau != null) m.abbau = s.abbau;
      massnahmen.push(m);
    }
    // Zugänge erst auf die Zellen legen, damit Ausfälle danach Öffnung und übrige Fläche gleich treffen
    if (mitRaster(betrieb) && kulturen) oeffne(b);
    const ausfall = [];
    if (info.spaetfrost && betrieb.spaetfrost) {
      // Spätfrost-Extremjahr: Schadanteile der Verjüngung sind nicht beziffert und kommen als Betriebseinstellung (sa-spaetfrost-verjuengung)
      annahme('sa-spaetfrost-verjuengung');
      const sf = betrieb.spaetfrost;
      const weg = K.wendeVerjuengungsausfallAn(b, E.spaetfrost({ schadanteilLaub: sf.schadanteilLaub, schadanteilNadel: sf.schadanteilNadel }), sf.klassen ?? null);
      ausfall.push({ ursache: 'spaetfrost', weg: Object.fromEntries(Object.entries(weg).map(([a, n]) => [a, n * F])) });
    }
    for (const v of fuer(plan.verjuengungsausfall, B.id)) {
      const weg = K.wendeVerjuengungsausfallAn(b, v.anteile, v.klassen ?? null);
      ausfall.push({ ursache: v.ursache ?? 'sonstige', weg: Object.fromEntries(Object.entries(weg).map(([a, n]) => [a, n * F])) });
    }
    const angebot = W.angebotsfaktorAusVerjuengung(b.verjuengung, K.verjuengungReferenzAesung(b.standort));
    const zaun = B.schutz.zaun ? { alterJahre: J - B.schutz.zaun.baujahr, gewartet: B.schutz.zaun.gewartet } : null;
    const vEingabe = { dichte: lauf.dichte, winter: annahme('sa-wild-winter'), angebotsfaktor: angebot, schutz: { zaun, einzelschutz: B.schutz.einzelschutz } };
    if (betrieb.wolfLage) vEingabe.wolfLage = betrieb.wolfLage;
    LB.verbiss = W.verbiss(vEingabe);
    if (mitRaster(betrieb)) LB.verbissEingabe = vEingabe; // für den Verbiss in offenen Flecken, falls es welche gibt (wachstum)
    LB.angebot = angebot;
    LB.gepflanzt = gepflanzt;
    LB.gesaet = gesaet;
    LB.ausfall = ausfall;
  }
  lauf.erledigt.fruehjahr = true;
}

/** Verbiss des Bestands für das Gutachten: mit offenen Flecken je Art und Höhenklasse nach Pflanzen gewichtet (sa-raster-verbiss). */
function verbissAmOrt(LB, b) {
  const offen = LB.verbissOeffnung && b.verjuengungsraster?.flecken.length ? K.verjuengungAmOrt(b).teile.filter((t) => t.offen) : [];
  if (!offen.length) return LB.verbiss;
  const arten = Object.fromEntries(Object.entries(LB.verbiss.arten).map(([a, klassen]) => [a, klassen.map((kl, k) => {
    const alle = b.verjuengung[a][k].n;
    const dort = offen.reduce((s, t) => s + (t.arten[a]?.klassen[k] ?? 0) * t.flaeche, 0) / b.flaeche;
    const w = alle > 0 ? Math.min(1, dort / alle) : 0;
    return { ...kl, verbiss: (1 - w) * kl.verbiss + w * LB.verbissOeffnung.arten[a][k].verbiss };
  })]));
  return { ...LB.verbiss, arten };
}

/**
 * Sommer: Jahresschritt des Kerns (Wachstum, Sterben, Einwuchs) mit Wildfaktoren und Dürre-Zuwachsfaktor, Schäle,
 * Verbissgutachten, Protokoll je Bestand. Verlangt Winter- und Sommerwurf, angewandte und verbuchte Schäden und das
 * Frühjahr.
 */
export function wachstum(betrieb, lauf) {
  pruefeLauf(betrieb, lauf, 'wachstum');
  const e = lauf.erledigt;
  if (e.wachstum) throw new Error('Betrieb: Das Wachstum dieses Jahres ist schon gerechnet');
  if (!e.winterwurf || !e.sommerwurf || !e.fruehjahr) throw new Error('Betrieb: Vor dem Wachstum fehlen Winterwurf, Sommerwurf oder Frühjahr');
  if (lauf.bestaende.some((LB) => LB.offen.length)) throw new Error('Betrieb: Vor dem Wachstum sind noch Schäden anzuwenden (schaeden)');
  if (lauf.bestaende.some((LB) => LB.verbucht < LB.schaden.length)) throw new Error('Betrieb: Vor dem Wachstum ist die Aufarbeitung zu verbuchen (aufarbeitung)');
  const J = lauf.jahr;
  const plan = lauf.plan;
  // Nachbarn mit dem Stand vor dem Wachstum, damit die Reihenfolge der Bestände gleichgültig ist
  const umgebung = mitRaster(betrieb) ? baumumgebung(betrieb) : null;
  for (const LB of lauf.bestaende) {
    const B = bestandDes(betrieb, LB);
    const b = B.bestand;
    const F = b.flaeche;
    const p = { id: B.id, flaeche: F };
    p.anfang = LB.anfang;
    if (LB.erschliessung) p.erschliessung = LB.erschliessung;
    p.nutzung = summeVN(LB.entnommen, F);

    const optionen = { wild: LB.verbiss.arten };
    if (b.standort.zuwachsniveau === '2002-2012') optionen.zuwachsfaktor = LB.sommer.zuwachsfaktor;
    if (lauf.mastVorjahr) optionen.mast = lauf.mastVorjahr;
    if (mitRaster(betrieb)) {
      annahme('sa-raster-verbiss');
      optionen.verjuengungsraster = true;
      // Die Eingabe fehlt in Jahresläufen, die ein älterer Stand begonnen hat; dann gilt überall der Wert des Bestands
      if (LB.verbissEingabe) optionen.wildOeffnung = () => (LB.verbissOeffnung = W.verbiss({ ...LB.verbissEingabe, ort: 'oeffnung' })).arten;
      if (umgebung) optionen.umgebung = umgebung;
    }
    const zK = K.erzeugeZufall(LB.saatK);
    const r = K.schritt(b, J, zK, optionen);
    const neuGeschaelt = lauf.schaele.druck > 0
      ? K.markiereSchaele(b, W.schaelwahrscheinlichkeiten(b.baeume, lauf.schaele), J, zK)
      : [];
    const schaden = LB.schaden;
    const schadholz = schaden.filter((x) => x.aufgearbeitet);
    if (schadholz.length) LB.holz.push({ entnommen: schadholz, verfahren: plan.schadholzVerfahren ?? null, schadholz: true, ...ausmassFuer(plan, B.id) });

    // --- Herbst: Verbissbilanz des Bestands -------------------------------------------
    const g = W.verbissgutachten({ verbiss: verbissAmOrt(LB, b), verjuengung: b.verjuengung, schaele: lauf.schaele });
    LB.gutachten = { id: B.id, flaeche: F, ...g };

    // --- Protokoll und Bilanzen des Bestands ------------------------------------------
    const k1 = K.kenngroessen(b);
    const tote = summeVN(r.tote, F);
    const schadenJeUrsache = {};
    for (const x of schaden) {
      const s = schadenJeUrsache[x.ursache] || (schadenJeUrsache[x.ursache] = { volumen: 0, stueck: 0, aufgearbeitet: 0 });
      s.volumen += x.volumen * x.n * F;
      s.stueck += x.n * F;
      if (x.aufgearbeitet) s.aufgearbeitet += x.volumen * x.n * F;
    }
    p.schaden = summeVN(schaden, F);
    p.schadenJeUrsache = schadenJeUrsache;
    p.schadholz = summeVN(schadholz, F);
    p.mortalitaet = tote;
    p.einwuchs = { volumen: r.einwuchsV * F, stueck: r.einwuchs.reduce((s, x) => s + x.n, 0) * F };
    p.zuwachs = { volumen: (r.zuwachsV - r.einwuchsV) * F };
    p.ende = { V: k1.V * F, N: k1.N * F, totholz: k1.totholz * F };
    p.volumenbilanz = {
      anfang: p.anfang.V, zuwachs: p.zuwachs.volumen, einwuchs: p.einwuchs.volumen, nutzung: p.nutzung.volumen,
      mortalitaet: tote.volumen, schaeden: p.schaden.volumen, ende: p.ende.V,
      rest: p.ende.V - (p.anfang.V + p.zuwachs.volumen + p.einwuchs.volumen - p.nutzung.volumen - tote.volumen - p.schaden.volumen),
    };
    p.stammzahlbilanz = {
      anfang: p.anfang.N, einwuchs: p.einwuchs.stueck, entnommen: p.nutzung.stueck, gestorben: tote.stueck,
      schaden: p.schaden.stueck, ende: p.ende.N,
      rest: p.ende.N - (p.anfang.N + p.einwuchs.stueck - p.nutzung.stueck - tote.stueck - p.schaden.stueck),
    };
    let tSchaden = 0;
    for (const t of LB.totholzVerbucht) tSchaden += t;
    const totholzEintragSchaden = tSchaden * F;
    p.totholzbilanz = {
      anfang: p.anfang.totholz, eintragSchaden: totholzEintragSchaden, eintragKern: tote.volumen, abbau: r.totholzAbbau * F,
      ende: p.ende.totholz,
      rest: p.ende.totholz - (p.anfang.totholz + totholzEintragSchaden + tote.volumen - r.totholzAbbau * F),
    };
    if (LB.idsVorher) {
      const nachher = new Set(b.baeume.map((x) => x.id));
      p.ids = {
        // Datensätze, die im Jahr ganz verschwunden sind (mehrstämmige Datensätze können anteilig abgehen)
        weg: [...LB.idsVorher, ...r.einwuchs.map((x) => x.id)].filter((id) => !nachher.has(id)),
        entnommen: LB.entnommen.map((x) => x.id),
        gestorben: r.tote.map((x) => x.id),
        schaden: schaden.map((x) => x.id),
        einwuchs: r.einwuchs.map((x) => x.id),
      };
    }
    p.wild = { angebotsfaktor: LB.angebot, zaunWirksamkeit: LB.verbiss.zaunWirksamkeit, neuGeschaelt: neuGeschaelt.length, verbissMischProzent: g.mischbaumartenProzent };
    p.gepflanzt = LB.gepflanzt;
    if (LB.gesaet) p.gesaet = LB.gesaet;
    if (LB.ausschlag) p.ausschlag = LB.ausschlag;
    if (LB.ausfall.length) p.verjuengungsausfall = LB.ausfall;
    p.ereignisse = { ...LB.sommer.ereignisse, zuwachsfaktor: optionen.zuwachsfaktor ?? null };
    p.licht = r.licht;
    LB.p = p;
  }
  e.wachstum = true;
}

/**
 * Herbst und Jahresende: Offenflächen (Geländemodul), Jagdjahr, Jahresabschluss des Wirtschaftsmoduls, Kennzahlen.
 * Setzt betrieb.jahr auf das Jahr des Laufs. Liefert das Jahresprotokoll wie jahr().
 */
export function abschluss(betrieb, lauf) {
  pruefeLauf(betrieb, lauf, 'abschluss');
  if (!lauf.erledigt.wachstum) throw new Error('Betrieb: Der Abschluss braucht das Wachstum');
  const J = lauf.jahr;
  const plan = lauf.plan;
  const info = lauf.info;
  const meldungen = [...lauf.meldungen];
  const hiebeListe = [];
  const massnahmen = [...(plan.massnahmen || [])];
  for (const LB of lauf.bestaende) {
    const B = bestandDes(betrieb, LB);
    for (const h of LB.holz) hiebeListe.push(...hiebeFuer(B, h.entnommen, h));
    massnahmen.push(...LB.massnahmen);
  }
  const sonstigeEinnahmen = [];
  const jb = lauf.bestaende.map((LB) => LB.p);
  const gutachten = lauf.bestaende.map((LB) => LB.gutachten);

  // --- Sommer/Herbst: Offenflächen (Geländemodul), Pflegekosten, Wiederbewaldung ------------
  const offenland = [];
  for (const O of [...betrieb.offenflaechen]) {
    const ms = (plan.offenland || []).filter((m) => m.flaeche === O.id);
    const r = G.jahrNichtwald(O.zustand, O.standort, ms);
    O.zustand = r.zustand;
    for (const v of r.durchgefuehrt) {
      const m = ms.find((x) => x.verfahren === v);
      const kennung = m.kennung ?? pflegeKostenkennung(v);
      if (!kennung) {
        meldungen.push(`Offenfläche ${O.id}: Für „${G.PFLEGEVERFAHREN[v].name}“ liegt kein flächenbezogener Kostensatz vor; nichts gebucht.`);
        continue;
      }
      massnahmen.push({ art: 'offenlandpflege', verfahren: v, kennung, flaeche: O.flaeche, anzahl: m.anzahl ?? 1, bestand: O.id });
    }
    for (const h of r.hinweise) meldungen.push(`Offenfläche ${O.id}: ${h}`);
    const eintrag = { id: O.id, flaeche: O.flaeche, art: O.zustand.art, gehoelz: O.zustand.gehoelz, ereignisse: r.ereignisse, durchgefuehrt: r.durchgefuehrt };
    for (const e of r.ereignisse) {
      if (e.art === 'uebergang') meldungen.push(`Offenfläche ${O.id}: wird zu „${G.FLAECHENARTEN[e.nach]?.name ?? e.nach}“.`);
      if (e.art === 'rechtlich-wald') meldungen.push(`Offenfläche ${O.id}: ${e.hinweis}`);
    }
    const wb = r.ereignisse.find((e) => e.art === 'wiederbewaldung');
    if (wb) {
      // Eingang des Kerns: Sukzessionsbestand (sa-sukzession-bestand); die Fläche zählt ab jetzt als Wald
      const standort = O.kernStandort ?? { ...betrieb.bestaende[0].bestand.standort };
      const kb = K.sukzessionsbestand({ flaeche: O.flaeche, standort, jahr: J, ereignis: wb });
      betrieb.bestaende.push(neuerBetriebsbestand(O.id, O.name, kb, { ...(betrieb.bestaende[0]?.kontext || {}) }));
      betrieb.offenflaechen = betrieb.offenflaechen.filter((x) => x !== O);
      betrieb.flaeche += O.flaeche;
      eintrag.wiederbewaldung = true;
      meldungen.push(`Offenfläche ${O.id}: Der Vorwald ist geschlossen; die Fläche wird ab dem nächsten Jahr als Waldbestand geführt.`);
    }
    offenland.push(eintrag);
  }

  // --- Herbst: Jagdjahr ------------------------------------------------------------
  const jagd = W.wildJahr(betrieb.revier, { abschuss: plan.abschuss, abschussGenossenschaft: plan.abschussGenossenschaft, praedation: plan.praedation ?? betrieb.praedation ?? undefined, rehbestand: rehklassenFuer(betrieb) }, null, wildParameter(betrieb));
  let strecke = 0;
  let wildbretKg = 0;
  let streckeJe100 = 0;
  for (const a of Object.values(jagd.arten)) {
    strecke += a.strecke;
    streckeJe100 += a.streckeJe100ha;
    wildbretKg += a.wildbretKg;
  }
  if (betrieb.revier.jagdrecht === 'eigenjagd') {
    const preise = annahme('sa-wildbret-preise');
    let betrag = 0;
    for (const [art, a] of Object.entries(jagd.arten)) if (a.wildbretKg > 0) betrag += a.wildbretKg * zahl(preise[art]);
    if (betrag > 0) sonstigeEinnahmen.push({ unterart: 'wildbret', betrag, kennungen: Object.values(preise) });
  } else {
    const id = annahme('sa-jagdpacht-genossenschaft');
    sonstigeEinnahmen.push({ unterart: 'jagdpacht', betrag: betrieb.flaeche * zahl(id), kennungen: [id] });
  }

  // --- Jahresende: Abschluss, Kennzahlen ---------------------------------------------
  const kasseAnfang = betrieb.kasse;
  const ab = WI.jahresabschluss(wz(), { nichtwald: nichtwaldflaechen(betrieb.offenflaechen), ...betrieb.stammdaten, flaeche: betrieb.flaeche, kasse: kasseAnfang }, {
    jahr: J, hiebe: hiebeListe, massnahmen, sonstigeEinnahmen, foerderantraege: (plan.foerderantraege || []).map((f) => mitFoerdervorgaben(betrieb, f)),
  });
  betrieb.kasse = ab.kasse.ende;
  betrieb.jahr = J;
  if (betrieb.mast) betrieb.mast.vorjahr = lauf.mastJahr;
  lauf.erledigt.abschluss = true;

  const groessen = betriebsgroessen(betrieb.bestaende);
  const alle = betrieb.optionen.vorratswertAlle;
  const wert = alle && (J - betrieb.startjahr) % alle === 0 ? vorratswert(betrieb.bestaende, wz(), betrieb.stammdaten) : null;
  let mn = 0;
  let mv = 0;
  for (const g of gutachten) {
    if (g.mischbaumartenProzent == null) continue;
    mn += g.flaeche;
    mv += g.mischbaumartenProzent * g.flaeche;
  }
  const verbissBetrieb = { mischbaumartenProzent: mn > 0 ? mv / mn : null };
  verbissBetrieb.zielErreicht = verbissBetrieb.mischbaumartenProzent == null ? null : verbissBetrieb.mischbaumartenProzent < gutachten[0].zielProzent;
  const summe = (f) => jb.reduce((s, p) => s + f(p), 0);
  const schadenJeUrsache = {};
  for (const p of jb) {
    for (const [u, s] of Object.entries(p.schadenJeUrsache)) {
      const t = schadenJeUrsache[u] || (schadenJeUrsache[u] = { volumen: 0, stueck: 0, aufgearbeitet: 0 });
      t.volumen += s.volumen;
      t.stueck += s.stueck;
      t.aufgearbeitet += s.aufgearbeitet;
    }
  }
  const bilanz = (name) => {
    const o = {};
    for (const key of Object.keys(jb[0][name])) o[key] = summe((p) => p[name][key]);
    return o;
  };

  meldungen.unshift(...regionsmeldungen(info, lauf.mastJahr, { spaetfrost: betrieb.spaetfrost }));

  return {
    jahr: J,
    witterung: { hti: info.witterung.hti, herkunft: info.witterung.herkunft ?? null },
    region: {
      grosssturm: info.grosssturm ? info.grosssturm.name : null, grossschnee: info.grossschnee ? info.grossschnee.name : null, kaeferBefallMioM3: info.kaefer.befallMioM3, duerreD: info.duerre.D,
      // Verzahnung 22.12.2026: Regionsereignisse aus Stand 5 des Ereignismoduls
      mittelsturm: info.mittelsturm ? info.mittelsturm.name ?? true : null,
      grossschneeTyp: info.grossschnee ? info.grossschnee.typ ?? null : null,
      nonne: info.nonne?.phase ?? null,
      spaetfrost: info.spaetfrost ? info.spaetfrost.name : null,
      klimapfad: info.klimapfad ?? null,
      klimaDelta: info.klimaDelta ?? null,
      mast: lauf.mastJahr,
    },
    bestaende: jb,
    volumenbilanz: bilanz('volumenbilanz'),
    stammzahlbilanz: bilanz('stammzahlbilanz'),
    totholzbilanz: bilanz('totholzbilanz'),
    schadenJeUrsache,
    kasse: { anfang: kasseAnfang, einnahmen: ab.einnahmen.summe, ausgaben: ab.ausgaben.summe, ende: ab.kasse.ende },
    einnahmen: ab.einnahmen,
    ausgaben: ab.ausgaben,
    hiebe: ab.hiebe.map((h, i) => ({ bestand: h.bestand, schadholz: hiebeListe[i].schadholz, geschaelt: hiebeListe[i].geschaelt, absatz: h.absatz, verkaufFm: h.mengen.verkauf, erloes: h.erloes.summe, erntekosten: h.erntekosten.summe, ...(h.erntezeit ? { erntezeit: h.erntezeit } : {}) })),
    foerderung: ab.foerderung ? ab.foerderung.summe : 0,
    hinweise: ab.hinweise,
    meldungen,
    kalender: lauf.kalender,
    offenland,
    jagd: {
      jagdrecht: betrieb.revier.jagdrecht, strecke, streckeJe100ha: streckeJe100, wildbretKg,
      dichte: lauf.dichte, arten: Object.fromEntries(Object.entries(jagd.arten).map(([a, x]) => [a, { strecke: x.strecke, abschuss: x.abschuss, abschussQuelle: x.abschussQuelle, dichteNachher: x.dichteNachher, praedationVerlust: x.praedationVerlust ?? 0, ...(x.klassen ? { klassen: x.klassen } : {}) }])),
    },
    verbiss: { ...verbissBetrieb, jeBestand: gutachten.map((g) => ({ id: g.id, mischbaumartenProzent: g.mischbaumartenProzent, leittriebverbissProzent: g.leittriebverbissProzent })) },
    groessen,
    vorratswert: wert,
    kennzahlen: zielKennzahlen({ groessen, kasse: betrieb.kasse, wert, verbiss: verbissBetrieb, jagd: { strecke, streckeJe100ha: streckeJe100, wildbretKg } }),
  };
}

/**
 * Alle noch offenen Phasen in der Reihenfolge von jahr(): Hiebe, Winterwurf, Winterschäden anwenden und verbuchen,
 * Frühjahr, Sommerwurf, Sommerschäden anwenden und verbuchen, Wachstum, Abschluss. Was der Aufrufer schon erledigt
 * hat, wird übersprungen; noch nicht angewandte Schäden werden angewandt.
 * @returns {object} Jahresprotokoll wie jahr()
 */
export function beendeJahr(betrieb, lauf) {
  pruefeLauf(betrieb, lauf, 'beendeJahr');
  const e = lauf.erledigt;
  if (!e.hiebe) hiebe(betrieb, lauf);
  if (!e.winterwurf) winterwurf(betrieb, lauf);
  if (!e.sommerwurf) {
    schaeden(betrieb, lauf, { ursachen: [...WINTERURSACHEN] });
    aufarbeitung(betrieb, lauf);
  }
  if (!e.fruehjahr) fruehjahr(betrieb, lauf);
  if (!e.sommerwurf) sommerwurf(betrieb, lauf);
  schaeden(betrieb, lauf);
  aufarbeitung(betrieb, lauf);
  if (!e.wachstum) wachstum(betrieb, lauf);
  return abschluss(betrieb, lauf);
}
