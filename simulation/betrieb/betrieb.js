// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Forstbetrieb: Zustand und Betriebsjahr. Verbindet Kern (Bäume, Verjüngung), Ereignisse (Schäden, Witterung),
// Wild (Verbiss, Schäle, Jagd) und Wirtschaft (Erlöse, Kosten, Förderung, Kasse). Reihenfolge der Jahreszeiten:
// Spielannahme sa-jahreszeiten (README). Deterministisch: Zufall nur über die übergebene Funktion.
// Das Betriebsjahr selbst steht seit 22.12.2026 in Phasen in phasen.js; jahr() ist deren Abfolge.

import * as K from '../kern/index.js';
import * as E from '../ereignisse/index.js';
import * as W from '../wild/index.js';
import * as WI from '../wirtschaft/index.js';
import * as G from '../gelaende/index.js';
import { zahl, annahme, ZAHLEN } from './daten.js';
import { startbestand } from './erzeuger.js';
import { beginneJahr, beendeJahr } from './phasen.js';

/** Ursachen, die im Winter wirken (Sturm, Schneebruch); alle übrigen wirken im Sommer. */
export const WINTERURSACHEN = new Set(['sturm', 'schneebruch']);

export const REGELN = {
  zielstaerkennutzung: K.zielstaerkennutzung,
  hochdurchforstung: K.hochdurchforstung,
  niederdurchforstung: K.niederdurchforstung,
  plenterhieb: K.plenterhieb,
  kahlhieb: K.kahlhieb,
  lochhieb: K.lochhieb,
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

let rehbestandModul = null;
/**
 * Meldet das Zusatzmodul Altersklassen Rehwild an (REHKLASSEN aus wild/zusatz/rehbestand/index.js); null meldet ab. Es
 * wirkt nur in Betrieben mit optionen.rehklassen: true. Ohne Anmeldung rechnet das Rehwild nach Geschlecht.
 */
export function meldeRehbestandAn(modul) {
  rehbestandModul = modul ?? null;
}

/** Eingabe rehbestand des Jagdjahres: das angemeldete Zusatzmodul, wenn der Betrieb es eingeschaltet hat. */
export const rehklassenFuer = (betrieb) => (betrieb.optionen?.rehklassen === true && rehbestandModul) || undefined;

const wildsaetze = new Map();
/** Parametersatz des Wildmoduls für den Schwarzwildstand des Betriebs (optionen.schwarzwildStand; ohne Angabe der Standard). */
export function wildParameter(betrieb) {
  const stand = betrieb.optionen?.schwarzwildStand;
  if (stand == null) return W.PARAMETER;
  if (!wildsaetze.has(stand)) wildsaetze.set(stand, W.erzeugeParameter({}, { schwarzwildStand: stand }));
  return wildsaetze.get(stand);
}

/**
 * Offenflächen für die Grundsteuer (Wirtschaftsmodul, nichtwald): je Flächenart des Geländemoduls eine Bewertungsart
 * nach sa-grundsteuer-offenflaechen, gleiche Arten zusammengefasst. Teile des Waldes (Waldwiese, Waldweg) gelten als Forstfläche.
 * @returns {{ art: string, flaeche: number }[]}
 */
export function nichtwaldflaechen(offenflaechen = []) {
  const regel = annahme('sa-grundsteuer-offenflaechen');
  const summe = {};
  for (const o of offenflaechen) {
    const f = G.FLAECHENARTEN[o.zustand.art];
    const art = f.rechtsstatus === 'wald' ? 'forst' : regel.arten[o.zustand.art] ?? regel.gruppen[f.gruppe];
    if (!art) throw new Error(`Betrieb: keine Grundsteuerart für die Flächenart ${o.zustand.art}`);
    summe[art] = (summe[art] ?? 0) + o.flaeche;
  }
  return Object.entries(summe).map(([art, flaeche]) => ({ art, flaeche }));
}

/**
 * Erzeugt einen Betrieb aus Stammdaten.
 * @param {object} def { name, startjahr, grad, kasse, wuchsgebiet, zusammenhaengend_ha?, rotwildgebiet?, wild?,
 *   fixkosten?: { betreuung, fbg, wbv, versicherung, zertifizierung, wegeunterhalt, hebesatz, nichtwald? },
 *   nutzungssatz?: Hiebsatz in Fm je ha und Jahr für den Beitrag zur Berufsgenossenschaft (wirkt über 100 ha; ohne Angabe 5),
 *   bestaende: [{ id, name?, flaeche, standort, kontext?, start }] }
 * @param {() => number} zufall
 */
export function erzeugeBetrieb(def, zufall) {
  if (typeof zufall !== 'function') throw new Error('erzeugeBetrieb braucht eine Zufallsfunktion');
  if (def.nutzungssatz != null && !(def.nutzungssatz >= 0)) throw new Error(`Betrieb: ungültiger Nutzungssatz „${def.nutzungssatz}“ (Fm je ha und Jahr)`);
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
  }, wildParameter(def));
  const vorjahr = start - 1;
  const geschichte = annahme('sa-region-start') === 'geschichte' && vorjahr >= 1995 && vorjahr <= E.REIHE_JAHRE[1];
  const region = geschichte ? E.regionAusGeschichte(vorjahr).region : E.regionStart(start);
  const betrieb = {
    name: def.name ?? null,
    startjahr: start,
    jahr: vorjahr,
    grad: def.grad ?? 'realistisch',
    flaeche,
    stammdaten: { wuchsgebiet: def.wuchsgebiet, ...(def.fixkosten || {}), ...(def.nutzungssatz != null ? { nutzungssatz: def.nutzungssatz } : {}) },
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
  legeRasterAn(betrieb);
  return betrieb;
}

// --- Verjüngung am Ort (Kern, optionen.verjuengungsraster), Schalter betrieb.optionen.verjuengungsraster ---------

/** Ist die Verjüngung am Ort eingeschaltet? Vorgabe: aus. */
export const mitRaster = (betrieb) => betrieb.optionen?.verjuengungsraster === true;

/**
 * Legt bei eingeschalteter Verjüngung am Ort fehlende Raster an (sa-raster-betrieb). Lichtungen, die es dann schon
 * gibt, gelten als alt und lösen keine Verjüngungswelle aus.
 */
export function legeRasterAn(betrieb) {
  if (!mitRaster(betrieb)) return;
  annahme('sa-raster-betrieb');
  const fehlt = betrieb.bestaende.some((B) => B.bestand.umriss && !B.bestand.verjuengungsraster?.umriss);
  const umgebung = fehlt ? baumumgebung(betrieb) : null;
  for (const B of betrieb.bestaende) K.legeVerjuengungsrasterAn(B.bestand, umgebung);
}

/**
 * Bäume aller Bestände mit Umriss für das Licht an ihren Rändern (Kern, sa-raster-umriss); null ohne Umrisse. Gilt für
 * einen Durchgang über alle Bestände, danach neu bauen. Mit `fuer` (Bestände des Kerns) nur für deren Blick.
 */
export function baumumgebung(betrieb, fuer = null) {
  return betrieb.bestaende.some((B) => B.bestand.umriss) ? K.baumumgebung(betrieb.bestaende.map((B) => B.bestand), fuer) : null;
}

/**
 * Schaltet die Verjüngung am Ort für einen laufenden Betrieb ein oder aus. Einschalten legt die Raster sofort an, damit
 * schon der nächste Eingriff als frische Öffnung zählt; Ausschalten verwirft sie, bestand.verjuengung bleibt als
 * Flächenmittel stehen.
 */
export function schalteVerjuengungsraster(betrieb, an = true) {
  betrieb.optionen = { ...betrieb.optionen, verjuengungsraster: an === true };
  if (an === true) legeRasterAn(betrieb);
  else for (const B of betrieb.bestaende) delete B.bestand.verjuengungsraster;
  return betrieb;
}

/**
 * Verjüngung eines Bestands am Ort für die Anzeige (verändert nichts). Ohne Schalter, ohne Öffnung oder ohne brauchbare
 * Lage der Bäume hat `teile` genau einen Eintrag für die ganze Fläche.
 * @param {object} betrieb
 * @param {string} id Kennung des Bestands
 * @returns {{ bestand: string, raster: boolean, lageBekannt: boolean, zellenJeSeite: number, seite: number, teile: object[] }}
 *   teile wie K.verjuengungAmOrt(); raster: der Bestand führt ein Raster; lageBekannt false: Baumlagen liegen weder im
 *   Umriss des Bestands noch in der quadratisch gedachten Fläche (Seitenlänge √Fläche), dann rechnet der Bestand im
 *   Flächenmittel. Mit Umriss ist zellenJeSeite die Spaltenzahl des gemeinsamen Gitters und ursprung { x, y } seine Ecke.
 */
export function verjuengungAmOrt(betrieb, id) {
  const B = betrieb.bestaende.find((x) => x.id === id);
  if (!B) throw new Error(`Betrieb: unbekannter Bestand ${id}`);
  return { bestand: id, raster: !!B.bestand.verjuengungsraster, lageBekannt: K.lageBekannt(B.bestand), ...K.verjuengungAmOrt(B.bestand) };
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

/** Preisfaktor für aufgearbeitetes Schadholz je Art (sa-schadholz-preisfaktor). */
export function schadholzPreisfaktor(art) {
  const e = ZAHLEN.eintrag('sa-schadholz-preisfaktor');
  const gruppe = e.nadelarten.includes(art) ? 'nadel' : 'laub';
  const id = (s) => s.replace('{preisjahr}', String(WI.PREISJAHR));
  return zahl(id(e.wert[gruppe].zaehler)) / zahl(id(e.wert[gruppe].nenner));
}

/**
 * Ein Betriebsjahr in vier Jahreszeiten. Seit 22.12.2026 die Abfolge der Phasen aus phasen.js (beginneJahr …
 * abschluss); Ergebnis unverändert.
 * @param {object} betrieb aus erzeugeBetrieb (wird verändert)
 * @param {object} [plan] Spielerentscheidungen des Jahres:
 *   eingriffe: [{ bestand, regel, optionen?, nurArten?, verfahren?, absatz? ('aufgearbeitet' | 'stockverkauf'), stockpreis? }]
 *     regel auch 'niederwaldhieb' | 'mittelwaldhieb' (Stockausschlag in die Verjüngung), 'lochhieb' (optionen { x, y, r }
 *     in den Koordinaten der Baumlagen; der Bestand bleibt ungeteilt)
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
 *   aufarbeitung: true | false | { bestand: bool }, schadholzVerfahren?, witterung? (vorgegebenes Witterungsjahr,
 *     auch mit generationenJeStufe aus witterungMitTageswetter)
 *   schadausmass: Ausmaß des Schadens (Text oder { bestand: Text }) für das Zusatzmodul Kalamität
 * @param {() => number} zufall
 * @returns {object} Jahresprotokoll
 */
export function jahr(betrieb, plan = {}, zufall) {
  if (typeof zufall !== 'function') throw new Error('jahr braucht eine Zufallsfunktion');
  return beendeJahr(betrieb, beginneJahr(betrieb, plan, zufall));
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
