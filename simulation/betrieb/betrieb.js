// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Forstbetrieb: Zustand und Betriebsjahr. Verbindet Kern (Bäume, Verjüngung), Ereignisse (Schäden, Witterung),
// Wild (Verbiss, Schäle, Jagd) und Wirtschaft (Erlöse, Kosten, Förderung, Kasse). Reihenfolge der Jahreszeiten:
// Spielannahme sa-jahreszeiten (README). Deterministisch: Zufall nur über die übergebene Funktion.

import * as K from '../kern/index.js';
import * as E from '../ereignisse/index.js';
import * as W from '../wild/index.js';
import * as WI from '../wirtschaft/index.js';
import * as G from '../gelaende/index.js';
import { zahl, annahme, ZAHLEN } from './daten.js';
import { startbestand } from './erzeuger.js';
import { betriebsgroessen, vorratswert, zielKennzahlen } from './kennzahlen.js';
import { pruefePlan } from './kalender.js';

/** Ursachen, die im Winter wirken (Sturm, Schneebruch); alle übrigen wirken im Sommer. */
export const WINTERURSACHEN = new Set(['sturm', 'schneebruch']);

export const REGELN = {
  zielstaerkennutzung: K.zielstaerkennutzung,
  hochdurchforstung: K.hochdurchforstung,
  niederdurchforstung: K.niederdurchforstung,
  plenterhieb: K.plenterhieb,
  kahlhieb: K.kahlhieb,
  schirmhieb: K.schirmhieb,
  // Verzahnung 22.12.2026: Betriebsformen des Kerns (Rückgabe { entnommen, ausschlag, … }, siehe fuehreEingriffAus)
  niederwaldhieb: K.niederwaldhieb,
  mittelwaldhieb: K.mittelwaldhieb,
};

/**
 * Leitet aus einem Zufallswert des Hauptstroms und einem Schlüssel einen eigenen Startwert ab (FNV-1a über den Schlüssel,
 * mit dem Zufallswert verknüpft; Spielannahme sa-zufall-abgeleitet). So ziehen Mast und neu entstandene Bestände aus
 * eigenen Strömen, ohne die Zahl der Ziehungen aus dem Hauptstrom zu ändern.
 */
export function ableiten(saat, schluessel) {
  let h = 0x811c9dc5;
  const t = String(schluessel);
  for (let i = 0; i < t.length; i++) {
    h ^= t.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return (h ^ (saat >>> 0)) >>> 0;
}

/** Klassen der Offenflächen für den Äsungsindex (sa-aesungsindex-offenland). */
function aesungsklasse(art) {
  const f = G.FLAECHENARTEN[art];
  if (!f) return null;
  const a = annahme('sa-aesungsindex-offenland');
  if (a.grasland.includes(f.gruppe)) return 'grasland';
  if (a.schlagflur.includes(f.gruppe)) return 'schlagflur';
  return null;
}

/**
 * Äsungsindex des Reviers aus dem Offenlandanteil (sa-aesungsindex-offenland): flächengewichtetes Mittel mit Wald = 1
 * (Waldmittel), Grünland, Magerrasen, Acker = Winteräsung Grasland ÷ Waldmittel, Gehölz/Saum/Brache = Schlagflur ÷
 * Waldmittel, übrige Offenflächen neutral 1 (vb-ae-winteraesung-*; alle Status Schätzung).
 */
export function aesungsindexAusOffenland(waldHa, offenflaechen) {
  const mittel = W.zahl('vb-ae-winteraesung-staatswald-mittel');
  const wert = { grasland: W.zahl('vb-ae-winteraesung-grasland') / mittel, schlagflur: W.zahl('vb-ae-winteraesung-schlagflur') / mittel };
  let F = waldHa;
  let s = waldHa;
  for (const o of offenflaechen) {
    const k = aesungsklasse(o.zustand.art);
    F += o.flaeche;
    s += o.flaeche * (k ? wert[k] : 1);
  }
  return F > 0 ? s / F : 1;
}

/** Erste flächenbezogene Kostenkennung eines Pflegeverfahrens (sa-offenlandpflege-kosten im Wirtschaftsmodul). */
export function pflegeKostenkennung(verfahren) {
  const p = G.PFLEGEVERFAHREN[verfahren];
  if (!p) return null;
  for (const id of p.kosten) {
    const e = wz().eintrag(id);
    const einheit = String(e.einheit ?? '').replace('€', 'EUR');
    if (['EUR/ha', 'EUR/(ha·a)', 'EUR/m²'].includes(einheit) && wz().wert(id) >= 0) return id;
  }
  return null;
}


let wirtschaftsZahlen = null;
/** Zahlenzugriff des Wirtschaftsmoduls (einmal je Laufzeit erzeugt). */
export function wz() {
  if (!wirtschaftsZahlen) wirtschaftsZahlen = WI.standardZahlen();
  return wirtschaftsZahlen;
}

/**
 * Erzeugt einen Betrieb aus Stammdaten.
 * @param {object} def { name, startjahr, grad, kasse, wuchsgebiet, zusammenhaengend_ha?, rotwildgebiet?, wild?,
 *   fixkosten?: { betreuung, fbg, wbv, versicherung, zertifizierung, wegeunterhalt, hebesatz },
 *   bestaende: [{ id, name?, flaeche, standort, kontext?, start }] }
 * @param {() => number} zufall
 */
export function erzeugeBetrieb(def, zufall) {
  if (typeof zufall !== 'function') throw new Error('erzeugeBetrieb braucht eine Zufallsfunktion');
  const start = def.startjahr;
  const bestaende = def.bestaende.map((d) => {
    const bestand = startbestand({ ...d, jahr: start - 1 }, zufall);
    if (bestand.standort.zuwachsniveau !== '2002-2012' && bestand.standort.zuwachsniveau !== '2012-2022') {
      throw new Error(`Betrieb: unbekanntes Zuwachsniveau in Bestand ${d.id}`);
    }
    return {
      id: d.id, name: d.name ?? d.id, bestand, kontext: d.kontext ?? {},
      schutz: { zaun: null, einzelschutz: {} }, ereignisZustand: {}, letzterEingriff: null,
    };
  });
  const flaeche = bestaende.reduce((s, b) => s + b.bestand.flaeche, 0);
  // Verzahnung 22.12.2026: Offenflächen (Geländemodul); ihre Lage in den belegten Spannen wird einmal gezogen
  const offenflaechen = (def.offenflaechen || []).map((o) => ({
    id: o.id, name: o.name ?? o.id, flaeche: o.flaeche, standort: o.standort ?? {}, hoehenstufe: o.hoehenstufe ?? null,
    kernStandort: o.kernStandort ?? null,
    zustand: G.neuerZustand(o.art, { zufall, brachejahre: o.brachejahre, gehoelz: o.gehoelz, ursprung: o.ursprung, entwaessert: o.entwaessert }),
  }));
  const offenHa = offenflaechen.reduce((s, o) => s + o.flaeche, 0);
  const wildDef = { ...(def.wild || {}) };
  if (def.landschaft && wildDef.landschaft == null) wildDef.landschaft = def.landschaft;
  const aesungAbgeleitet = offenflaechen.length > 0 && wildDef.aesungsindex == null;
  if (aesungAbgeleitet) wildDef.aesungsindex = aesungsindexAusOffenland(flaeche, offenflaechen);
  const revier = W.erzeugeRevier({
    flaeche_ha: flaeche + offenHa,
    zusammenhaengend_ha: def.zusammenhaengend_ha ?? flaeche + offenHa,
    rotwildgebiet: def.rotwildgebiet ?? null,
    ...wildDef,
  });
  const vorjahr = start - 1;
  const geschichte = annahme('sa-region-start') === 'geschichte' && vorjahr >= 1995 && vorjahr <= E.REIHE_JAHRE[1];
  const region = geschichte ? E.regionAusGeschichte(vorjahr).region : E.regionStart(start);
  return {
    name: def.name ?? null,
    startjahr: start,
    jahr: vorjahr,
    grad: def.grad ?? 'realistisch',
    flaeche,
    stammdaten: { wuchsgebiet: def.wuchsgebiet, ...(def.fixkosten || {}) },
    kasse: def.kasse ?? 0,
    bestaende,
    revier,
    region,
    regionHerkunft: geschichte ? `Geschichte bis ${vorjahr}` : 'endemisch',
    optionen: { vorratswertAlle: 1, idListen: true, kalenderpruefung: true, ...(def.optionen || {}) },
    // Verzahnung 22.12.2026: neue Betriebseinstellungen; ohne Angabe gilt das bisherige Verhalten
    zufallsplaetze: bestaende.length,
    klimapfad: def.klimapfad ?? null,
    mast: def.mast ? { regime: def.mast === true ? {} : (def.mast.regime ?? {}), vorjahr: null } : null,
    praedation: def.praedation ?? null,
    wolfLage: def.wolfLage ?? null,
    foerderung: def.foerderung ?? null,
    spaetfrost: def.spaetfrost ?? null,
    offenflaechen,
    aesungAbgeleitet,
  };
}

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

/** Führt einen Eingriff des Kerns aus, auf Wunsch nur für einen Teil der Arten (sa-eingriff-artfilter). */
export function fuehreEingriffAus(bestand, e) {
  return fuehreEingriffAusVoll(bestand, e).entnommen;
}

/** Wie fuehreEingriffAus, liefert zusätzlich den Stockausschlag der Betriebsformen ({ entnommen, ausschlag }). */
export function fuehreEingriffAusVoll(bestand, e) {
  const regel = REGELN[e.regel];
  if (!regel) throw new Error(`Betrieb: unbekannte Eingriffsregel ${e.regel}`);
  const form = (r) => (Array.isArray(r) ? { entnommen: r, ausschlag: null } : { entnommen: r.entnommen, ausschlag: r.ausschlag ?? null });
  if (!e.nurArten) return form(regel(bestand, e.optionen ?? {}));
  const alle = bestand.baeume;
  const rest = alle.filter((b) => !e.nurArten.includes(b.art));
  bestand.baeume = alle.filter((b) => e.nurArten.includes(b.art));
  const weg = form(regel(bestand, e.optionen ?? {}));
  bestand.baeume = [...bestand.baeume, ...rest].sort((a, b) => a.id - b.id);
  return weg;
}

function aufarbeitung(plan, id) {
  const a = plan.aufarbeitung;
  if (a && typeof a === 'object') return !!a[id];
  return !!a;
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

/** Preisfaktor für aufgearbeitetes Schadholz je Art (sa-schadholz-preisfaktor). */
export function schadholzPreisfaktor(art) {
  const e = ZAHLEN.eintrag('sa-schadholz-preisfaktor');
  const gruppe = e.nadelarten.includes(art) ? 'nadel' : 'laub';
  const id = (s) => s.replace('{preisjahr}', String(WI.PREISJAHR));
  return zahl(id(e.wert[gruppe].zaehler)) / zahl(id(e.wert[gruppe].nenner));
}

/** Hiebe für das Wirtschaftsmodul, getrennt nach geschälten und ungeschälten Bäumen (sa-schaele-erloes). */
function hiebeFuer(B, liste, { verfahren = null, schadholz = false, absatz = null, stockpreis = null } = {}) {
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

/**
 * Ein Betriebsjahr in vier Jahreszeiten.
 * @param {object} betrieb aus erzeugeBetrieb (wird verändert)
 * @param {object} [plan] Spielerentscheidungen des Jahres:
 *   eingriffe: [{ bestand, regel, optionen?, nurArten?, verfahren?, absatz? ('aufgearbeitet' | 'stockverkauf'), stockpreis? }]
 *     regel auch 'niederwaldhieb' | 'mittelwaldhieb' (Stockausschlag in die Verjüngung)
 *   teilflaechen: [{ bestand, neu (Kennung des Teilbestands), form: 'kreis' | 'femel' | 'saum', x?, y?, r?, baumlaengen?,
 *     breite?, rand?, eingriff?: { regel, optionen?, verfahren?, absatz?, stockpreis? } }] – Femel-, Loch-, Saumhieb
 *   rueckegassen: [{ bestand, abstand, breite?, achse?, verfahren?, absatz?, stockpreis? }]
 *   pflanzungen: [{ bestand, baumart, stueck | stueckJeHa (Zahl | { kennung }), flaeche?, wurzel?, foerderung? }]
 *   saaten: [{ bestand, baumart, samenJeHa?, flaeche?, kg?, foerderung? }]
 *   zaun: [{ bestand, flaeche?, lfm?, gewartet?, abbauSpaeter?, rotwild?, foerderung? }], zaunAbbau: [{ bestand }]
 *   einzelschutz: [{ bestand, baumart, anteil, stueck, hoehe?, material?, abbau?, foerderung? }]
 *   verjuengungsausfall: [{ bestand, ursache (z. B. 'maeuse'), anteile: { art: Anteil }, klassen? }]
 *   offenland: [{ flaeche (Kennung der Offenfläche), verfahren, anzahl?, monat?, tierart?, besatz_gve?, zeitraum?, kennung? }]
 *   nonneBekaempfung: true | { bestand: bool }
 *   massnahmen: weitere Maßnahmen des Wirtschaftsmoduls (z. B. kulturpflege), foerderantraege: [...]
 *   abschuss: { reh, rot, … } (nur Eigenjagd), praedation?: { wolf, luchs } (sonst Betriebseinstellung)
 *   aufarbeitung: true | false | { bestand: bool }, schadholzVerfahren?, witterung? (vorgegebenes Witterungsjahr)
 * @param {() => number} zufall
 * @returns {object} Jahresprotokoll
 */
export function jahr(betrieb, plan = {}, zufall) {
  if (typeof zufall !== 'function') throw new Error('jahr braucht eine Zufallsfunktion');
  const J = betrieb.jahr + 1;
  const meldungen = [];

  // --- Vor dem Winter: Teilflächen (Femel, Loch, Saum) als eigene Bestände (Kern teileBestand, sa-teilflaeche) ---
  const eingriffe = [...(plan.eingriffe || [])];
  for (const t of plan.teilflaechen || []) {
    annahme('sa-teilflaeche-betrieb');
    const B = betrieb.bestaende.find((x) => x.id === t.bestand);
    if (!B) throw new Error(`Betrieb: unbekannter Bestand ${t.bestand}`);
    const neuId = t.neu ?? `${t.bestand}-t${J}`;
    if (betrieb.bestaende.some((x) => x.id === neuId)) throw new Error(`Betrieb: Bestand ${neuId} gibt es schon`);
    const r = K.teileBestand(B.bestand, teilflaeche(B.bestand, t));
    const NB = neuerBetriebsbestand(neuId, t.name, r.teil, { ...B.kontext });
    NB.schutz = structuredClone(B.schutz);
    NB.letzterEingriff = B.letzterEingriff ? { ...B.letzterEingriff } : null;
    NB.ereignisZustand = structuredClone(B.ereignisZustand);
    betrieb.bestaende.push(NB);
    const hf = K.pruefeHiebsflaeche(r.teil.flaeche);
    meldungen.push(`Teilfläche ${neuId}: ${r.teil.flaeche.toFixed(2)} ha aus ${B.id} abgeteilt.`);
    if (!hf.fsc.erfuellt) meldungen.push(`Teilfläche ${neuId}: größer als die FSC-Höchstfläche eines Hiebs (${hf.fsc.grenze} ha).`);
    if (t.eingriff) eingriffe.push({ ...t.eingriff, bestand: neuId });
  }

  const nB = betrieb.bestaende.length;
  // Feste Zahl von Ziehungen aus dem Hauptstrom je Jahr: Witterung und Großereignisse hängen so nicht vom Plan ab.
  // Seit der Verzahnung: Bestände, die nach dem Start entstehen (Teilflächen, Wiederbewaldung), ziehen aus abgeleiteten
  // Strömen (sa-zufall-abgeleitet), damit die Zahl der Ziehungen gleich bleibt.
  const nFest = Math.min(betrieb.zufallsplaetze ?? nB, nB);
  if (nFest < nB) annahme('sa-zufall-abgeleitet');
  const saat = [];
  for (let i = 0; i < 2 + 2 * nFest; i++) saat.push(Math.floor(zufall() * 4294967296));
  const zW = K.erzeugeZufall(saat[0]);
  const zR = K.erzeugeZufall(saat[1]);
  const zE = betrieb.bestaende.map((B, i) => K.erzeugeZufall(i < nFest ? saat[2 + i] : ableiten(saat[0], `${B.id}:ereignisse:${J}`)));
  const zK = betrieb.bestaende.map((B, i) => K.erzeugeZufall(i < nFest ? saat[2 + nFest + i] : ableiten(saat[1], `${B.id}:kern:${J}`)));

  // Klimapfad als eigene Rahmenbedingung (Ereignismodul Stand 5); ohne Angabe die Voreinstellung des Grads wie bisher
  const grad = betrieb.klimapfad ? E.mitKlimapfad(betrieb.grad, betrieb.klimapfad) : E.schwierigkeit(betrieb.grad);
  const witterung = plan.witterung ?? E.erzeugeWitterung(J, grad, zW);
  const reg = E.regionJahr(betrieb.region, witterung, betrieb.klimapfad ? grad : betrieb.grad, zR);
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
    kalender = pruefePlan({ ...plan, eingriffe }, betrieb, { jahr: J, kontext }).filter((k) => k.bewertung !== 'frei');
    for (const k of kalender) meldungen.push(`Arbeitskalender: ${k.text}`);
  }

  // Äsungsindex aus dem Offenlandanteil nachführen (Flächenarten ändern sich durch Sukzession und Pflege)
  if (betrieb.aesungAbgeleitet) betrieb.revier.aesungsindex = aesungsindexAusOffenland(betrieb.flaeche, betrieb.offenflaechen);

  const hiebe = [];
  const massnahmen = [...(plan.massnahmen || [])];
  const sonstigeEinnahmen = [];
  const jb = []; // Protokoll je Bestand
  const dichte = W.dichten(betrieb.revier); // Frühjahrsdichte des Jagdjahres
  const schaeleErgebnis = W.schaele({ dichte });
  const gutachten = [];
  const nonneBek = (id) => (plan.nonneBekaempfung && typeof plan.nonneBekaempfung === 'object' ? !!plan.nonneBekaempfung[id] : !!plan.nonneBekaempfung);

  for (let i = 0; i < nB; i++) {
    const B = betrieb.bestaende[i];
    const b = B.bestand;
    const F = b.flaeche;
    const k0 = K.kenngroessen(b);
    const idsVorher = betrieb.optionen.idListen ? b.baeume.map((x) => x.id) : null;
    const p = { id: B.id, flaeche: F };
    p.anfang = { V: k0.V * F, N: k0.N * F, totholz: k0.totholz * F };

    // --- Winter: Rückegassen und geplante Hiebe ------------------------------------------
    const entnommen = [];
    const gVor = gesamtG(b.baeume);
    for (const g of fuer(plan.rueckegassen, B.id)) {
      const weg = K.legeRueckegassenAn(b, { abstand: g.abstand, breite: g.breite, achse: g.achse });
      entnommen.push(...weg);
      hiebe.push(...hiebeFuer(B, weg, { verfahren: g.verfahren ?? null, absatz: g.absatz ?? null, stockpreis: g.stockpreis ?? null }));
      p.erschliessung = { ...b.erschliessung, pruefung: K.pruefeErschliessung(b.erschliessung) };
    }
    let ausschlag = null;
    for (const e of fuer(eingriffe, B.id)) {
      const r = fuehreEingriffAusVoll(b, e);
      entnommen.push(...r.entnommen);
      if (r.ausschlag) {
        ausschlag ??= {};
        for (const [a, n] of Object.entries(r.ausschlag)) ausschlag[a] = (ausschlag[a] || 0) + n * F;
      }
      hiebe.push(...hiebeFuer(B, r.entnommen, { verfahren: e.verfahren ?? null, absatz: e.absatz ?? null, stockpreis: e.stockpreis ?? null }));
    }
    if (entnommen.length) B.letzterEingriff = { jahr: J, anteil: gVor > 0 ? gesamtG(entnommen) / gVor : 0 };
    p.nutzung = summeVN(entnommen, F);

    // --- Winter: Schadereignisse des Jahres würfeln, Sturm und Schnee wirken sofort ---------
    const auf = aufarbeitung(plan, B.id);
    const anteil = annahme('sa-aufarbeitung-anteil')[auf ? 'ja' : 'nein'];
    const kontext = { ...B.kontext };
    if (B.letzterEingriff) {
      kontext.jahreSeitEingriff = J - B.letzterEingriff.jahr;
      kontext.entnommenerGrundflaechenanteil = B.letzterEingriff.anteil;
    }
    if (nonneBek(B.id)) kontext.nonneBekaempft = true;
    const ev = E.bestandJahr({
      bestand: b, info, kontext, zustand: B.ereignisZustand, aktionen: { sanierung: anteil, sturmholzAufarbeitung: anteil },
      zufall: zE[i], optionen: { volumen: K.volumen },
    });
    B.ereignisZustand = ev.zustand;
    const rW = K.wendeAbgaengeAn(b, ev.abgaenge.filter((a) => WINTERURSACHEN.has(a.ursache)), { aufarbeiten: auf });

    // --- Frühjahr: Pflanzung, Saat, Schutz, Ausfälle der Verjüngung, Verbiss -------------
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
    const vEingabe = { dichte, winter: annahme('sa-wild-winter'), angebotsfaktor: angebot, schutz: { zaun, einzelschutz: B.schutz.einzelschutz } };
    if (betrieb.wolfLage) vEingabe.wolfLage = betrieb.wolfLage;
    const verbiss = W.verbiss(vEingabe);

    // --- Sommer: Sommerschäden, Wachstum, Schäle, Aufarbeitung ---------------------------
    const rS = K.wendeAbgaengeAn(b, ev.abgaenge.filter((a) => !WINTERURSACHEN.has(a.ursache)), { aufarbeiten: auf });
    const optionen = { wild: verbiss.arten };
    if (b.standort.zuwachsniveau === '2002-2012') optionen.zuwachsfaktor = ev.zuwachsfaktor;
    if (mastVorjahr) optionen.mast = mastVorjahr;
    const r = K.schritt(b, J, zK[i], optionen);
    const neuGeschaelt = schaeleErgebnis.druck > 0
      ? K.markiereSchaele(b, W.schaelwahrscheinlichkeiten(b.baeume, schaeleErgebnis), J, zK[i])
      : [];
    const schaden = [...rW.entfernt, ...rS.entfernt];
    const schadholz = schaden.filter((x) => x.aufgearbeitet);
    hiebe.push(...hiebeFuer(B, schadholz, { verfahren: plan.schadholzVerfahren ?? null, schadholz: true }));

    // --- Herbst: Verbissbilanz des Bestands -------------------------------------------
    const g = W.verbissgutachten({ verbiss, verjuengung: b.verjuengung, schaele: schaeleErgebnis });
    gutachten.push({ id: B.id, flaeche: F, ...g });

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
    const totholzEintragSchaden = (rW.volumen.totholz + rS.volumen.totholz) * F;
    p.totholzbilanz = {
      anfang: p.anfang.totholz, eintragSchaden: totholzEintragSchaden, eintragKern: tote.volumen, abbau: r.totholzAbbau * F,
      ende: p.ende.totholz,
      rest: p.ende.totholz - (p.anfang.totholz + totholzEintragSchaden + tote.volumen - r.totholzAbbau * F),
    };
    if (betrieb.optionen.idListen) {
      const nachher = new Set(b.baeume.map((x) => x.id));
      p.ids = {
        // Datensätze, die im Jahr ganz verschwunden sind (mehrstämmige Datensätze können anteilig abgehen)
        weg: [...idsVorher, ...r.einwuchs.map((x) => x.id)].filter((id) => !nachher.has(id)),
        entnommen: entnommen.map((x) => x.id),
        gestorben: r.tote.map((x) => x.id),
        schaden: schaden.map((x) => x.id),
        einwuchs: r.einwuchs.map((x) => x.id),
      };
    }
    p.wild = { angebotsfaktor: angebot, zaunWirksamkeit: verbiss.zaunWirksamkeit, neuGeschaelt: neuGeschaelt.length, verbissMischProzent: g.mischbaumartenProzent };
    p.gepflanzt = gepflanzt;
    if (gesaet) p.gesaet = gesaet;
    if (ausschlag) p.ausschlag = ausschlag;
    if (ausfall.length) p.verjuengungsausfall = ausfall;
    p.ereignisse = { ...ev.ereignisse, zuwachsfaktor: optionen.zuwachsfaktor ?? null };
    p.licht = r.licht;
    jb.push(p);
  }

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
  const jagd = W.wildJahr(betrieb.revier, { abschuss: plan.abschuss, abschussGenossenschaft: plan.abschussGenossenschaft, praedation: plan.praedation ?? betrieb.praedation ?? undefined });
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
  const abschluss = WI.jahresabschluss(wz(), { ...betrieb.stammdaten, flaeche: betrieb.flaeche, kasse: kasseAnfang }, {
    jahr: J, hiebe, massnahmen, sonstigeEinnahmen, foerderantraege: (plan.foerderantraege || []).map((f) => mitFoerdervorgaben(betrieb, f)),
  });
  betrieb.kasse = abschluss.kasse.ende;
  betrieb.jahr = J;
  if (betrieb.mast) betrieb.mast.vorjahr = mastJahr;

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

  meldungen.unshift(...regionsmeldungen(info, mastJahr, { spaetfrost: betrieb.spaetfrost }));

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
      mast: mastJahr,
    },
    bestaende: jb,
    volumenbilanz: bilanz('volumenbilanz'),
    stammzahlbilanz: bilanz('stammzahlbilanz'),
    totholzbilanz: bilanz('totholzbilanz'),
    schadenJeUrsache,
    kasse: { anfang: kasseAnfang, einnahmen: abschluss.einnahmen.summe, ausgaben: abschluss.ausgaben.summe, ende: abschluss.kasse.ende },
    einnahmen: abschluss.einnahmen,
    ausgaben: abschluss.ausgaben,
    hiebe: abschluss.hiebe.map((h, i) => ({ bestand: h.bestand, schadholz: hiebe[i].schadholz, geschaelt: hiebe[i].geschaelt, absatz: h.absatz, verkaufFm: h.mengen.verkauf, erloes: h.erloes.summe, erntekosten: h.erntekosten.summe })),
    foerderung: abschluss.foerderung ? abschluss.foerderung.summe : 0,
    hinweise: abschluss.hinweise,
    meldungen,
    kalender,
    offenland,
    jagd: {
      jagdrecht: betrieb.revier.jagdrecht, strecke, streckeJe100ha: streckeJe100, wildbretKg,
      dichte, arten: Object.fromEntries(Object.entries(jagd.arten).map(([a, x]) => [a, { strecke: x.strecke, abschuss: x.abschuss, abschussQuelle: x.abschussQuelle, dichteNachher: x.dichteNachher, praedationVerlust: x.praedationVerlust ?? 0 }])),
    },
    verbiss: { ...verbissBetrieb, jeBestand: gutachten.map((g) => ({ id: g.id, mischbaumartenProzent: g.mischbaumartenProzent, leittriebverbissProzent: g.leittriebverbissProzent })) },
    groessen,
    vorratswert: wert,
    kennzahlen: zielKennzahlen({ groessen, kasse: betrieb.kasse, wert, verbiss: verbissBetrieb, jagd: { strecke, streckeJe100ha: streckeJe100, wildbretKg } }),
  };
}

/** Meldungen des Jahres aus der Region (Du-Form): Mittelsturm, Nonne, Spätfrost, Nassschnee, Klimapfad, Mast. */
export function regionsmeldungen(info, mast = null, o = {}) {
  const m = [];
  if (info.grosssturm) m.push(`Großsturm: ${info.grosssturm.name}. Prüfe deine Bestände auf Wurf und Bruch.`);
  if (info.mittelsturm) m.push('Ein mittelstarker Wintersturm zieht über das Land; rechne mit mehr Sturmholz als in ruhigen Jahren.');
  if (info.grossschnee) {
    const typ = info.grossschnee.typ;
    m.push(`Nassschnee: ${info.grossschnee.name}${typ ? ` (${typ === 'fruehwinter' ? 'Frühwinter, vor allem in Schneelagen' : typ === 'spaetfruehjahr' ? 'Spätfrühjahr, in allen Lagen' : typ})` : ''}.`);
  }
  const nonne = info.nonne?.phase;
  if (nonne === 'warnung') m.push('Nonnen-Warnung: Die Fallenfänge liegen über der Warnschwelle. In reinen Fichtenbeständen im gefährdeten Alter droht bald Fraß; rechtzeitige Bekämpfung verhindert Kahlfraß.');
  if (nonne === 'frass') m.push('Nonnenfraß: In reinen Fichtenbeständen im gefährdeten Alter frisst die Nonne. Ohne Bekämpfung droht Kahlfraß.');
  if (info.spaetfrost) {
    m.push(o.spaetfrost
      ? `Spätfrost-Extremjahr: Frost nach dem Austrieb schädigt junges Laubholz. Nach deiner Einstellung fallen ${Math.round(100 * (o.spaetfrost.schadanteilLaub ?? 0))} % der jungen Laubbäume und ${Math.round(100 * (o.spaetfrost.schadanteilNadel ?? 0))} % der jungen Nadelbäume aus.`
      : 'Spätfrost-Extremjahr: Frost nach dem Austrieb schädigt junges Laubholz. Wie stark deine Verjüngung leidet, ist nicht beziffert.');
  }
  if (info.klimapfad && info.klimapfad !== 'keiner') {
    const d = info.klimaDelta;
    m.push(`Klimapfad „${info.klimapfad}“${d ? `: ${d.temperatur >= 0 ? '+' : ''}${d.temperatur.toFixed(1)} K Jahresmittel, Sommerniederschlag ${d.niederschlagSommer >= 0 ? '+' : ''}${d.niederschlagSommer.toFixed(1)} % gegenüber 1991–2020` : ''}.`);
  }
  if (mast) {
    const arten = Object.entries(mast).filter(([, v]) => v).map(([a]) => (a === 'buche' ? 'Buche' : a === 'eiche' ? 'Eiche' : a));
    if (arten.length) m.push(`Mastjahr: ${arten.join(' und ')} tragen reichlich Samen; im nächsten Jahr keimt viel Verjüngung.`);
  }
  return m;
}
