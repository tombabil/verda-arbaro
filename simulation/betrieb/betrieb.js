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
import { zahl, annahme, ZAHLEN } from './daten.js';
import { startbestand } from './erzeuger.js';
import { betriebsgroessen, vorratswert, zielKennzahlen } from './kennzahlen.js';

/** Ursachen, die im Winter wirken (Sturm, Schneebruch); alle übrigen wirken im Sommer. */
export const WINTERURSACHEN = new Set(['sturm', 'schneebruch']);

export const REGELN = {
  zielstaerkennutzung: K.zielstaerkennutzung,
  hochdurchforstung: K.hochdurchforstung,
  niederdurchforstung: K.niederdurchforstung,
  plenterhieb: K.plenterhieb,
  kahlhieb: K.kahlhieb,
  schirmhieb: K.schirmhieb,
};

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
  const revier = W.erzeugeRevier({
    flaeche_ha: flaeche,
    zusammenhaengend_ha: def.zusammenhaengend_ha ?? flaeche,
    rotwildgebiet: def.rotwildgebiet ?? null,
    ...(def.wild || {}),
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
    optionen: { vorratswertAlle: 1, idListen: true, ...(def.optionen || {}) },
  };
}

/** Führt einen Eingriff des Kerns aus, auf Wunsch nur für einen Teil der Arten (sa-eingriff-artfilter). */
export function fuehreEingriffAus(bestand, e) {
  const regel = REGELN[e.regel];
  if (!regel) throw new Error(`Betrieb: unbekannte Eingriffsregel ${e.regel}`);
  if (!e.nurArten) return regel(bestand, e.optionen ?? {});
  const alle = bestand.baeume;
  const rest = alle.filter((b) => !e.nurArten.includes(b.art));
  bestand.baeume = alle.filter((b) => e.nurArten.includes(b.art));
  const weg = regel(bestand, e.optionen ?? {});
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
function hiebeFuer(B, liste, { verfahren = null, schadholz = false } = {}) {
  if (!liste.length) return [];
  const wertverlust = W.PARAMETER.schaele.wertverlustAnteil;
  const teile = [liste.filter((b) => b.geschaelt == null), liste.filter((b) => b.geschaelt != null)];
  const out = [];
  teile.forEach((t, i) => {
    if (!t.length) return;
    const fSchaele = i === 1 ? 1 - wertverlust : 1;
    const preisFaktor = schadholz ? (p) => schadholzPreisfaktor(p.art) * fSchaele : fSchaele;
    out.push({ bestand: B.id, flaeche: B.bestand.flaeche, entnommen: t, verfahren, preisFaktor, schadholz, geschaelt: i === 1 });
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
 *   eingriffe: [{ bestand, regel, optionen?, nurArten?, verfahren? }]
 *   pflanzungen: [{ bestand, baumart, stueck | stueckJeHa (Zahl | { kennung }), flaeche?, wurzel?, foerderung? }]
 *   zaun: [{ bestand, flaeche?, gewartet?, foerderung? }], zaunAbbau: [{ bestand }]
 *   einzelschutz: [{ bestand, baumart, anteil, stueck, hoehe?, foerderung? }]
 *   massnahmen: weitere Maßnahmen des Wirtschaftsmoduls (z. B. kulturpflege), foerderantraege: [...]
 *   abschuss: { reh, rot, … } (nur Eigenjagd), aufarbeitung: true | false | { bestand: bool }
 *   schadholzVerfahren?, witterung? (vorgegebenes Witterungsjahr statt Generator)
 * @param {() => number} zufall
 * @returns {object} Jahresprotokoll
 */
export function jahr(betrieb, plan = {}, zufall) {
  if (typeof zufall !== 'function') throw new Error('jahr braucht eine Zufallsfunktion');
  const J = betrieb.jahr + 1;
  const nB = betrieb.bestaende.length;
  // Feste Zahl von Ziehungen aus dem Hauptstrom je Jahr: Witterung und Großereignisse hängen so nicht vom Plan ab.
  const saat = [];
  for (let i = 0; i < 2 + 2 * nB; i++) saat.push(Math.floor(zufall() * 4294967296));
  const zW = K.erzeugeZufall(saat[0]);
  const zR = K.erzeugeZufall(saat[1]);
  const zE = betrieb.bestaende.map((_, i) => K.erzeugeZufall(saat[2 + i]));
  const zK = betrieb.bestaende.map((_, i) => K.erzeugeZufall(saat[2 + nB + i]));

  const grad = E.schwierigkeit(betrieb.grad);
  const witterung = plan.witterung ?? E.erzeugeWitterung(J, grad, zW);
  const reg = E.regionJahr(betrieb.region, witterung, betrieb.grad, zR);
  betrieb.region = reg.region;
  const info = reg.info;

  const hiebe = [];
  const massnahmen = [...(plan.massnahmen || [])];
  const sonstigeEinnahmen = [];
  const jb = []; // Protokoll je Bestand
  const dichte = W.dichten(betrieb.revier); // Frühjahrsdichte des Jagdjahres
  const schaeleErgebnis = W.schaele({ dichte });
  const gutachten = [];

  for (let i = 0; i < nB; i++) {
    const B = betrieb.bestaende[i];
    const b = B.bestand;
    const F = b.flaeche;
    const k0 = K.kenngroessen(b);
    const idsVorher = betrieb.optionen.idListen ? b.baeume.map((x) => x.id) : null;
    const p = { id: B.id, flaeche: F };
    p.anfang = { V: k0.V * F, N: k0.N * F, totholz: k0.totholz * F };

    // --- Winter: geplante Hiebe ------------------------------------------------------
    const entnommen = [];
    const gVor = gesamtG(b.baeume);
    for (const e of fuer(plan.eingriffe, B.id)) {
      const weg = fuehreEingriffAus(b, e);
      entnommen.push(...weg);
      hiebe.push(...hiebeFuer(B, weg, { verfahren: e.verfahren ?? null }));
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
    const ev = E.bestandJahr({
      bestand: b, info, kontext, zustand: B.ereignisZustand, aktionen: { sanierung: anteil, sturmholzAufarbeitung: anteil },
      zufall: zE[i], optionen: { volumen: K.volumen },
    });
    B.ereignisZustand = ev.zustand;
    const rW = K.wendeAbgaengeAn(b, ev.abgaenge.filter((a) => WINTERURSACHEN.has(a.ursache)), { aufarbeiten: auf });

    // --- Frühjahr: Pflanzung, Schutz, Verbiss ------------------------------------------
    let gepflanzt = 0;
    for (const pf of fuer(plan.pflanzungen, B.id)) {
      const stueck = stueckzahl(pf, B);
      pflanze(b, pf.baumart, stueck);
      gepflanzt += stueck;
      massnahmen.push({ art: 'pflanzung', baumart: pf.baumart, stueck, wurzel: pf.wurzel, bestand: B.id, foerderung: pf.foerderung });
    }
    for (const z of fuer(plan.zaun, B.id)) {
      B.schutz.zaun = { baujahr: J, gewartet: !!z.gewartet };
      const fl = z.flaeche ?? F;
      const foerderung = z.foerderung ? { rotwild: betrieb.revier.rotwildgebiet != null, ...z.foerderung } : undefined;
      massnahmen.push({ art: 'zaun', flaeche: fl, bestand: B.id, foerderung });
    }
    for (const _ of fuer(plan.zaunAbbau, B.id)) B.schutz.zaun = null;
    for (const s of fuer(plan.einzelschutz, B.id)) {
      B.schutz.einzelschutz[s.baumart] = s.anteil;
      massnahmen.push({ art: 'einzelschutz', stueck: s.stueck, hoehe: s.hoehe, bestand: B.id, foerderung: s.foerderung });
    }
    const angebot = W.angebotsfaktorAusVerjuengung(b.verjuengung, K.verjuengungReferenzAesung(b.standort));
    const zaun = B.schutz.zaun ? { alterJahre: J - B.schutz.zaun.baujahr, gewartet: B.schutz.zaun.gewartet } : null;
    const verbiss = W.verbiss({ dichte, winter: annahme('sa-wild-winter'), angebotsfaktor: angebot, schutz: { zaun, einzelschutz: B.schutz.einzelschutz } });

    // --- Sommer: Sommerschäden, Wachstum, Schäle, Aufarbeitung ---------------------------
    const rS = K.wendeAbgaengeAn(b, ev.abgaenge.filter((a) => !WINTERURSACHEN.has(a.ursache)), { aufarbeiten: auf });
    const optionen = { wild: verbiss.arten };
    if (b.standort.zuwachsniveau === '2002-2012') optionen.zuwachsfaktor = ev.zuwachsfaktor;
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
    p.ereignisse = { ...ev.ereignisse, zuwachsfaktor: optionen.zuwachsfaktor ?? null };
    p.licht = r.licht;
    jb.push(p);
  }

  // --- Herbst: Jagdjahr ------------------------------------------------------------
  const jagd = W.wildJahr(betrieb.revier, { abschuss: plan.abschuss, abschussGenossenschaft: plan.abschussGenossenschaft, praedation: plan.praedation });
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
    jahr: J, hiebe, massnahmen, sonstigeEinnahmen, foerderantraege: plan.foerderantraege || [],
  });
  betrieb.kasse = abschluss.kasse.ende;
  betrieb.jahr = J;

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

  return {
    jahr: J,
    witterung: { hti: info.witterung.hti, herkunft: info.witterung.herkunft ?? null },
    region: { grosssturm: info.grosssturm ? info.grosssturm.name : null, grossschnee: info.grossschnee ? info.grossschnee.name : null, kaeferBefallMioM3: info.kaefer.befallMioM3, duerreD: info.duerre.D },
    bestaende: jb,
    volumenbilanz: bilanz('volumenbilanz'),
    stammzahlbilanz: bilanz('stammzahlbilanz'),
    totholzbilanz: bilanz('totholzbilanz'),
    schadenJeUrsache,
    kasse: { anfang: kasseAnfang, einnahmen: abschluss.einnahmen.summe, ausgaben: abschluss.ausgaben.summe, ende: abschluss.kasse.ende },
    einnahmen: abschluss.einnahmen,
    ausgaben: abschluss.ausgaben,
    hiebe: abschluss.hiebe.map((h, i) => ({ bestand: h.bestand, schadholz: hiebe[i].schadholz, geschaelt: hiebe[i].geschaelt, verkaufFm: h.mengen.verkauf, erloes: h.erloes.summe, erntekosten: h.erntekosten.summe })),
    foerderung: abschluss.foerderung ? abschluss.foerderung.summe : 0,
    hinweise: abschluss.hinweise,
    jagd: {
      jagdrecht: betrieb.revier.jagdrecht, strecke, streckeJe100ha: streckeJe100, wildbretKg,
      dichte, arten: Object.fromEntries(Object.entries(jagd.arten).map(([a, x]) => [a, { strecke: x.strecke, abschuss: x.abschuss, abschussQuelle: x.abschussQuelle, dichteNachher: x.dichteNachher }])),
    },
    verbiss: { ...verbissBetrieb, jeBestand: gutachten.map((g) => ({ id: g.id, mischbaumartenProzent: g.mischbaumartenProzent, leittriebverbissProzent: g.leittriebverbissProzent })) },
    groessen,
    vorratswert: wert,
    kennzahlen: zielKennzahlen({ groessen, kasse: betrieb.kasse, wert, verbiss: verbissBetrieb, jagd: { strecke, streckeJe100ha: streckeJe100, wildbretKg } }),
  };
}
