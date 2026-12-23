// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Aushaltung eines gefällten Baums in Sortimente nach RVR (vereinfachte Spielregel):
//
//   Derbholz m. R.  =  Stock (m. R.)
//                   +  Rinde der übrigen Stücke
//                   +  Stammholz o. R.  (Abschnitte, Güte A–D, Stärkeklasse nach Mittendurchmesser o. R.)
//                   +  Industrieholz o. R. + Energieholz o. R.
//                   +  Übermaß (Längenübermaß Stammholz, Raumübermaß Industrie-/Energieholz)
//                   +  nicht verwertetes Derbholz o. R. (bleibt im Bestand, Stand 3)
//
// Verkauft und bezahlt werden Stamm-, Industrie- und Energieholz nach Abzug des Übermaßes; Stock, Rinde
// und Übermaß bilden den Ernteverlust („X-Holz“ im weiteren Sinn). Die Summe aller Teile ist gleich dem
// Derbholzvolumen des Kerns (Volumenerhaltung, geprüft in den Tests).
//
// Stand 2 der Aushaltung:
//   - Ein Stammholzabschnitt muss am schwächeren Ende den Mindestzopf ohne Rinde erreichen
//     (sa-mindestzopf-stammholz, Praxis der Abnehmer; die RVR selbst setzt keinen Zopf) und mit seinem
//     Mittendurchmesser mindestens die schwächste Stammholzklasse der Art. Reicht die Regellänge nicht,
//     wird in ganzen Metern bis zur Mindestlänge gekürzt.
//   - Güte je Abschnitt nach den Güteanteilen der Stärkegruppe (wm-gueteanteile-st-*), dazu Mängel:
//     Schadursache des Baums (Käfer, Dürre, Bruch, Brand) nach den Gütemerkmalen der RVR (Anlage III),
//     Rotfäule (rotfaules Erdstück wird Industrieholz), Rotkern starker Buchen.
//   - Merkmal `geschaelt` ändert die Sortierung nicht: Den Wertverlust geschälter Bäume setzt das
//     Betriebsmodul als Preisfaktor an (sa-schaele-erloes dort); doppelt gezählt würde sonst.
//
// Stand 3: Nicht verwertetes Derbholz (NVD) nach der amtlichen Einschlagsstatistik bleibt im Bestand
// (sa-nicht-verwertetes-derbholz, wm-destatis-nvd-anteil-raumholz-*): ein fester Anteil des Holzes oberhalb
// des Stammholzes (Industrie-/Energieholz) wird nicht verkauft und zählt zum Ernteverlust.
//
// Stand 4: Stammholzausbeute (sa-stammholzausbeute). Nicht jeder nach Maß
// stammholztaugliche Abschnitt wird als Stammholz verkauft (Güte, Fäule, Krümmung, Schadholz, Markt). Der
// Anteil je Holzartengruppe ist an der Thüringer Einschlagsstatistik 2013–2022 eingestellt, angewandt auf die
// in der BWI 2012–2022 genutzten Thüringer Probebäume (Stand 5: neu eingestellt an der verdichteten Verteilung
// wm-bwi-th-nutzung-bhd-verteilung; Werte in sa-stammholzausbeute.ausbeute_prozent, weil die Kennzahlen
// wm-th-stammholzausbeute-* laut Gegenprüfung vom 20.12.2026 veraltet sind). Der nicht ausgebeutete Teil wird
// Raumholz (mit NVD, Raumübermaß und Aufteilung in Industrie- und Energieholz).

import { schaftFuer, volumenOhneRinde } from './schaftform.js';

export const KLASSEN = ['1a', '1b', '2a', '2b', '3a', '3b', '4', '5', '6', '7'];
const GUETEN = ['A', 'B', 'C', 'D'];

// Zwischenspeicher je Zahlenzugriff (die Daten ändern sich nach dem Erzeugen nicht).
const CACHE = new WeakMap();
function cache(zahlen) {
  let c = CACHE.get(zahlen);
  if (!c) {
    c = { rinde: new Map(), guete: new Map(), grenzen: null };
    CACHE.set(zahlen, c);
  }
  return c;
}

/** Artenzuordnung (Spielannahme sa-artzuordnung). */
export function artInfo(zahlen, art) {
  const z = zahlen.eintrag('sa-artzuordnung').wert;
  const info = z[art];
  if (!info) throw new Error(`Wirtschaftsmodul: Baumart „${art}“ ist in sa-artzuordnung nicht zugeordnet.`);
  return info;
}

function klassengrenzen(zahlen) {
  const c = cache(zahlen);
  if (!c.grenzen) {
    c.grenzen = {
      liste: KLASSEN.map((k) => [...zahlen.spanne(`rvr-staerkeklasse-${k}`), k]),
      hi7: zahlen.spanne('rvr-staerkeklasse-7')[1],
    };
  } else {
    // Herkunft auch bei Treffern im Zwischenspeicher protokollieren
    for (const k of KLASSEN) zahlen.eintrag(`rvr-staerkeklasse-${k}`);
  }
  return c.grenzen;
}

/** Stärkeklasse nach RVR zum Mittendurchmesser o. R. (cm, auf volle cm abgerundet). */
export function staerkeklasse(zahlen, dOhneRinde) {
  return klasseAus(klassengrenzen(zahlen), dOhneRinde);
}

function klasseAus(g, dOhneRinde) {
  const d = Math.floor(dOhneRinde);
  for (const [lo, hi, k] of g.liste) if (d >= lo && d <= hi) return k;
  if (d > g.hi7) return '8';
  return null; // unter 1a
}

function rang(k) {
  return k === '8' ? KLASSEN.length : KLASSEN.indexOf(k);
}

/** Verkaufstabelle Sachsen-Anhalt der Artengruppe. */
export function verkaufstabelle(zahlen, art) {
  return zahlen.eintrag(`wm-holzverkauf-st-${artInfo(zahlen, art).preistabelle}`).tabelle;
}

/** Doppelte Rindenstärke (cm) zum Durchmesser mit Rinde, AVZB-Tabelle (wm-avzb-rindenabzug). */
export function rindenabzugFunktion(zahlen, art) {
  const c = cache(zahlen);
  const gruppenName = artInfo(zahlen, art).rinde;
  zahlen.eintrag('wm-avzb-rindenabzug');
  if (c.rinde.has(gruppenName)) return c.rinde.get(gruppenName);
  const gruppe = zahlen.eintrag('wm-avzb-rindenabzug').tabelle.gruppen[gruppenName];
  if (!gruppe) throw new Error(`Wirtschaftsmodul: Rindengruppe für „${art}“ fehlt in wm-avzb-rindenabzug.`);
  const g = klassengrenzen(zahlen);
  const abzugFuerKlasse = (k) => {
    if (!k) return gruppe[0][gruppe[0].length - 1]; // unter 1a: Wert der schwächsten Stufe
    const r = rang(k);
    for (const regel of gruppe) {
      const cm = regel[regel.length - 1];
      if (regel[0] === 'bis' && r <= rang(regel[1])) return cm;
      if (regel[0] === 'von' && r >= rang(regel[1]) && r <= rang(regel[2])) return cm;
      if (regel[0] === 'ab' && r >= rang(regel[1])) return cm;
    }
    throw new Error(`Wirtschaftsmodul: Rindenabzug für Klasse ${k} nicht bestimmbar.`);
  };
  // Die Stärkeklasse richtet sich nach dem Durchmesser ohne Rinde; zweimal einsetzen genügt.
  const f = (dmr) => {
    const r1 = abzugFuerKlasse(klasseAus(g, dmr));
    return abzugFuerKlasse(klasseAus(g, dmr - r1));
  };
  c.rinde.set(gruppenName, f);
  return f;
}

/** Schwächste Stammholzklasse der Artengruppe (Spielannahme sa-stammholz-mindestklasse). */
export function mindestklasse(zahlen, art) {
  const k = zahlen.eintrag('sa-stammholz-mindestklasse').wert[artInfo(zahlen, art).preistabelle];
  if (!k) throw new Error(`Wirtschaftsmodul: keine Stammholz-Mindestklasse für „${art}“ in sa-stammholz-mindestklasse.`);
  return k;
}

/**
 * Mindestzopf eines Stammholzabschnitts in cm ohne Rinde (Spielannahme sa-mindestzopf-stammholz) oder null,
 * wenn für die Art keiner gilt (Laubholz: Ende am Kronenansatz).
 */
export function mindestzopf(zahlen, art) {
  const w = zahlen.eintrag('sa-mindestzopf-stammholz').wert;
  const v = w[artInfo(zahlen, art).preistabelle];
  return v == null ? null : v;
}

/** Güten, die ohne Stammholzabsatz als Raumholz gehen dürfen (Spielannahme sa-guete-ohne-stammholzabsatz). */
export const GUETEN_OHNE_ABSATZ = ['C', 'D'];

/**
 * Hat ein Stammholzposten (Art, Güte, Klasse) einen Preis? Wie erloese.preis(): Einzelpreis im Parametersatz
 * (holzpreis-st-…) oder ein Verkauf der Güte in irgendeiner Stärkegruppe der Preistabelle (wm-holzverkauf-st-*).
 */
export function hatStammholzpreis(zahlen, art, guete, klasse) {
  const tab = artInfo(zahlen, art).preistabelle;
  if (zahlen.imSatz(`holzpreis-st-${tab}-${guete.toLowerCase()}-${klasse}-2022-2024`)) return true;
  const zeile = verkaufstabelle(zahlen, art).preis_stammholz[guete] || {};
  return Object.values(zeile).some((p) => p != null);
}

/**
 * Güten eines Stammholzabschnitts der Klasse `klasse` (Stand 8): Güteanteile der Stärkegruppe, Rotkern starker Buchen,
 * Gütewirkung des Schadens (`wirkung` aus schadwirkung()) und danach die Güten ohne Stammholzabsatz
 * (Spielannahme sa-guete-ohne-stammholzabsatz: C und D ohne Preis in der Tabelle der Artengruppe werden Raumholz).
 * @returns {{ anteile: object, ohneAbsatz: number, gueten: string[] }} anteile summiert 1; ohneAbsatz = Anteil, der
 *   Raumholz wird; gueten = Güten, die als Stammholzposten entstehen (Anteil > 0 und mit Preis).
 */
export function abschnittsgueten(zahlen, art, klasse, wirkung = null) {
  const anteile = mindereGuete(rotkern(zahlen, art, klasse, gueteanteile(zahlen, art, klasse)), wirkung);
  let ohneAbsatz = 0;
  const gueten = [];
  for (const gu of GUETEN) {
    if (!(anteile[gu] > 0)) continue;
    if (GUETEN_OHNE_ABSATZ.includes(gu) && !hatStammholzpreis(zahlen, art, gu, klasse)) ohneAbsatz += anteile[gu];
    else gueten.push(gu);
  }
  return { anteile, ohneAbsatz, gueten };
}

/** Stärkegruppe der Preistabelle zu einer RVR-Klasse; Klasse 7 und stärker zählt zu 4–6. */
export function staerkegruppe(tabelle, klasse) {
  const k = ['7', '8'].includes(klasse) ? '6' : klasse;
  const g = Object.entries(tabelle.staerkegruppen).find(([, kl]) => kl.includes(k));
  if (!g) throw new Error(`Wirtschaftsmodul: Stärkeklasse ${klasse} keiner Stärkegruppe zugeordnet.`);
  return g[0];
}

function normiere(a) {
  const summe = GUETEN.reduce((s, g) => s + (a[g] || 0), 0);
  return Object.fromEntries(GUETEN.map((g) => [g, (a[g] || 0) / summe]));
}

/**
 * Güteanteile eines Stammholzabschnitts, auf Summe 1 normiert (die Prozentwerte sind gerundet).
 * Ohne Klasse: Mengenanteile über alle Stärken (wm-holzverkauf-st-*, sa-gueteanteile-verkaufsmengen).
 * Mit Klasse: Anteile der Stärkegruppe (wm-gueteanteile-st-*), wenn die Gruppe belegt ist, sonst über alle
 * Stärken (sa-gueteanteile-staerkegruppe).
 */
export function gueteanteile(zahlen, art, klasse = null) {
  const tab = artInfo(zahlen, art).preistabelle;
  const c = cache(zahlen);
  const schluessel = `${tab}|${klasse}`;
  if (klasse) zahlen.eintrag('sa-gueteanteile-staerkegruppe');
  zahlen.eintrag('sa-gueteanteile-verkaufsmengen');
  if (c.guete.has(schluessel)) {
    if (klasse && zahlen.hat(`wm-gueteanteile-st-${tab}`)) zahlen.eintrag(`wm-gueteanteile-st-${tab}`);
    return c.guete.get(schluessel);
  }
  let a = null;
  if (klasse && zahlen.hat(`wm-gueteanteile-st-${tab}`)) {
    const t = zahlen.eintrag(`wm-gueteanteile-st-${tab}`).tabelle;
    const gr = staerkegruppe(t, klasse);
    const zeile = t.anteil_guete_prozent[gr];
    if (zeile) a = normiere(zeile);
  }
  if (!a) a = normiere(verkaufstabelle(zahlen, art).anteil_guete_stammholz_prozent);
  c.guete.set(schluessel, a);
  return a;
}

/** Anteil Energieholz am Derbholz oberhalb des Stammholzes (sa-energieholzanteil-verkaufsmengen). */
export function energieholzanteil(zahlen, art) {
  zahlen.eintrag('sa-energieholzanteil-verkaufsmengen');
  const a = verkaufstabelle(zahlen, art).anteil_sortiment_prozent;
  return a.energieholz / (a.industrieholz + a.energieholz);
}

/** Anteil nicht verwerteten Derbholzes am Derbholz o. R. oberhalb des Stammholzes (sa-nicht-verwertetes-derbholz). */
export function nvdAnteil(zahlen, art) {
  const gruppe = zahlen.eintrag('sa-nicht-verwertetes-derbholz').wert[art];
  if (!gruppe) throw new Error(`Wirtschaftsmodul: Baumart „${art}“ ist in sa-nicht-verwertetes-derbholz keiner Holzartengruppe zugeordnet.`);
  return zahlen.wert(`wm-destatis-nvd-anteil-raumholz-${gruppe}`) / 100;
}

/**
 * Stammholzausbeute (Stand 4, Stand 5 neu eingestellt): Anteil des nach Maß stammholztauglichen Holzes, der als
 * Stammholz verkauft wird (sa-stammholzausbeute: Zuordnung der Art in `wert`, Anteil je Holzartengruppe in
 * `ausbeute_prozent`). Der Rest geht in Industrie- und Energieholz.
 */
export function stammholzausbeute(zahlen, art) {
  const a = zahlen.eintrag('sa-stammholzausbeute');
  const gruppe = a.wert[art];
  if (!gruppe) throw new Error(`Wirtschaftsmodul: Baumart „${art}“ ist in sa-stammholzausbeute keiner Holzartengruppe zugeordnet.`);
  // Mit dem Zusatzmodul Schaftform gilt der eigens dafür eingestellte Satz (Schaftkurve und Volumen sind andere).
  const satz = zahlen.zusatzmodul?.('schaftform') ? a.ausbeute_prozent_zusatz_schaftform : a.ausbeute_prozent;
  const p = satz?.[gruppe];
  if (typeof p !== 'number') throw new Error(`Wirtschaftsmodul: sa-stammholzausbeute nennt keine Ausbeute für die Gruppe „${gruppe}“.`);
  return p / 100;
}

/** Kronenansatzhöhe nach Sharma u. a. (2017), Koeffizienten aus ebm-sharma-kronenansatz-*. */
export function kronenansatz(zahlen, art, bhd, hoehe, kontext = {}) {
  const id = artInfo(zahlen, art).gruppe === 'laub' ? 'ebm-sharma-kronenansatz-buche' : 'ebm-sharma-kronenansatz-fichte';
  const c = zahlen.eintrag(id).koeffizienten;
  if (kontext.bal == null || kontext.hdom == null || kontext.anteil == null) zahlen.eintrag('sa-kronenansatz-standardkontext');
  const bal = kontext.bal ?? 0;
  const hdom = kontext.hdom ?? hoehe;
  const anteil = kontext.anteil ?? 1;
  return hoehe / (1 + Math.exp(c.b1 + c.b2 * bhd + c.b3 * hoehe + c.b4 * hdom + c.b5 * bal + c.b6 * anteil));
}

// ---------------------------------------------------------------- Mängel

/**
 * Gütewirkung einer Schadursache (Spielannahme sa-schadholz-guete nach RVR Anlage III).
 * @returns {{ hoechstens: string|null, stufen: number, regel: string }|null}
 */
export function schadwirkung(zahlen, baum, o = {}) {
  const ursache = baum.ursache ?? baum.schadursache ?? o.schadursache ?? null;
  if (!ursache) return null;
  const tafel = zahlen.eintrag('sa-schadholz-guete').wert;
  const regel = tafel[ursache];
  if (!regel) return { hoechstens: null, stufen: 0, regel: `${ursache}: keine Gütewirkung hinterlegt` };
  const gruppe = artInfo(zahlen, baum.art).gruppe;
  let r = regel[gruppe] ?? regel.alle ?? regel;
  if (r.stadien) {
    const stadium = baum.kaeferstadium ?? o.kaeferstadium ?? r.standard;
    r = r.stadien[stadium];
    if (!r) throw new Error(`Wirtschaftsmodul: Käferstadium „${stadium}“ unbekannt (sa-schadholz-guete).`);
  }
  if (r.schadform) {
    const sf = baum.schadform ?? null;
    r = r.schadform[sf] ?? r.schadform.sonst ?? {};
  }
  return { hoechstens: r.hoechstens ?? null, stufen: r.stufen ?? 0, regel: ursache };
}

/** Wendet eine Gütewirkung auf Güteanteile an (Summe bleibt 1). */
export function mindereGuete(anteile, wirkung) {
  if (!wirkung || (!wirkung.hoechstens && !wirkung.stufen)) return anteile;
  const a = { ...anteile };
  for (let s = 0; s < (wirkung.stufen || 0); s++) {
    a.D += a.C;
    a.C = a.B;
    a.B = a.A;
    a.A = 0;
  }
  if (wirkung.hoechstens) {
    const grenze = GUETEN.indexOf(wirkung.hoechstens);
    for (let i = 0; i < grenze; i++) {
      a[wirkung.hoechstens] += a[GUETEN[i]];
      a[GUETEN[i]] = 0;
    }
  }
  return a;
}

/** Rotkern starker Buchen: Anteil B, der bei Klasse 7 und stärker nach C wechselt (sa-buche-rotkern-starkholz). */
function rotkern(zahlen, art, klasse, anteile) {
  if (artInfo(zahlen, art).preistabelle !== 'buche' || rang(klasse) < rang('7')) return anteile;
  const frei = zahlen.eintrag('sa-buche-rotkern-starkholz').wert;
  const a = { ...anteile };
  const wechsel = a.B * (1 - frei);
  a.B -= wechsel;
  a.C += wechsel;
  return a;
}

/** Mögliche Abschnittslängen: die verfügbare Länge (höchstens Regellänge), dann ganze Meter abwärts bis zur Mindestlänge. */
function laengen(lMax, lMin) {
  const out = [];
  if (lMax + 1e-9 < lMin) return out;
  out.push(lMax);
  for (let l = Math.ceil(lMax - 1e-9) - 1; l >= lMin - 1e-9; l--) if (l < lMax - 1e-9) out.push(l);
  return out;
}

/**
 * Sortiert einen Baum. Volumen je Stamm; Stückzahl über `anzahl`.
 * Optionale Baummerkmale: `ursache`/`schadform` (Schadholz aus dem Kern), `kaeferstadium`, `rotfaul` (true).
 * @param {{ art: string, bhd: number, hoehe: number, volumen: number }} baum
 * @param {{ zahlen: object, kontext?: object, anzahl?: number, schadursache?: string, kaeferstadium?: string }} o
 */
export function sortiereBaum(baum, { zahlen, kontext = {}, anzahl = 1, schadursache = null, kaeferstadium = null } = {}) {
  const { art, bhd, hoehe, volumen } = baum;
  const info = artInfo(zahlen, art);
  const schaft = schaftFuer(zahlen, art, bhd, hoehe, volumen);
  const rinde = rindenabzugFunktion(zahlen, art);
  const g = klassengrenzen(zahlen);
  const hStock = Math.min(zahlen.wert('sa-stockhoehe'), schaft.derbholzhoehe);
  const h7 = schaft.derbholzhoehe;
  const laenge = zahlen.wert('sa-abschnittslaenge');
  const mindestlaenge = zahlen.wert('sa-mindestlaenge-stammholz');
  const laengenuebermass = zahlen.wert('wm-avzb-laengenuebermass') / 100;
  const raumuebermass = zahlen.wert('avzb-raumuebermass') / 100;
  const minKlasse = mindestklasse(zahlen, art);
  const zopf = mindestzopf(zahlen, art);
  const wirkung = schadwirkung(zahlen, baum, { schadursache, kaeferstadium });
  const e = energieholzanteil(zahlen, art);
  const aNvd = nvdAnteil(zahlen, art);
  const ausbeute = stammholzausbeute(zahlen, art);

  let zoneOben = h7;
  let hKrone = null;
  if (info.gruppe === 'laub') {
    zahlen.eintrag('sa-laub-stammholz-bis-kronenansatz');
    hKrone = kronenansatz(zahlen, art, bhd, hoehe, kontext);
    zoneOben = Math.min(h7, hKrone);
  }

  const posten = [];
  const verlust = { stock: schaft.volumen(0, hStock), rinde: 0, uebermass: 0, nvd: 0 };
  let industrie = 0; // Industrie-/Energieholz o. R. vor Übermaß
  let ohneAbsatz = 0; // Stand 8: davon stammholztaugliches Holz einer Güte ohne Stammholzabsatz (o. R.)
  const raumstueck = (h1, h2) => {
    if (h2 <= h1) return;
    const vmr = schaft.volumen(h1, h2);
    const vor = volumenOhneRinde(schaft, h1, h2, rinde);
    verlust.rinde += vmr - vor;
    industrie += vor;
  };

  let h = hStock;
  // Rotfäule: Das faule Erdstück wird als Industrieholz (Qualität K nach RVR Anlage IV) ausgehalten.
  let hFaul = null;
  if (baum.rotfaul) {
    hFaul = Math.min(h7, h + zahlen.wert('sa-rotfaeule-erdstueck'));
    raumstueck(h, hFaul);
    h = hFaul;
  }
  if (minKlasse) {
    for (;;) {
      let gewaehlt = null;
      for (const l of laengen(Math.min(laenge, zoneOben - h), mindestlaenge)) {
        const dMitte = schaft.d(h + l / 2);
        const k = klasseAus(g, dMitte - rinde(dMitte));
        if (!k || rang(k) < rang(minKlasse)) continue;
        if (zopf != null) {
          const dZopf = schaft.d(h + l);
          if (dZopf - rinde(dZopf) < zopf) continue;
        }
        gewaehlt = { l, k };
        break;
      }
      if (!gewaehlt) break;
      const { l, k } = gewaehlt;
      const vmr = schaft.volumen(h, h + l);
      const vorGesamt = volumenOhneRinde(schaft, h, h + l, rinde);
      verlust.rinde += vmr - vorGesamt;
      // Stammholzausbeute: nur dieser Anteil des stammholztauglichen Abschnitts wird Stammholz, der Rest Raumholz.
      const vor = vorGesamt * ausbeute;
      industrie += vorGesamt - vor;
      const verkauf = vor * (1 - laengenuebermass);
      // Stand 8: Güten ohne Stammholzabsatz (sa-guete-ohne-stammholzabsatz) werden Raumholz statt Stammholz.
      const { anteile, ohneAbsatz: ohne, gueten } = abschnittsgueten(zahlen, art, k, wirkung);
      if (ohne > 0) {
        zahlen.eintrag('sa-guete-ohne-stammholzabsatz');
        industrie += vor * ohne;
        ohneAbsatz += vor * ohne;
        verlust.uebermass += vor * (1 - ohne) * laengenuebermass;
      } else {
        verlust.uebermass += vor * laengenuebermass;
      }
      for (const gu of gueten) posten.push({ art, sortiment: 'stammholz', guete: gu, klasse: k, volumen: verkauf * anteile[gu] });
      h += l;
    }
  }
  const hStamm = h;
  // Rest bis zur Derbholzgrenze: Industrie- und Energieholz
  raumstueck(h, h7);
  // Nicht verwertetes Derbholz: fester Anteil des Holzes o. R. oberhalb des Stammholzes (Industrie-/Energieholz).
  if (industrie > 0 && aNvd > 0) {
    const nvd = aNvd * industrie;
    verlust.nvd += nvd;
    industrie -= nvd;
  }
  if (industrie > 0) {
    verlust.uebermass += industrie * raumuebermass;
    const verkauf = industrie * (1 - raumuebermass);
    posten.push({ art, sortiment: 'industrieholz', guete: null, klasse: null, volumen: verkauf * (1 - e) });
    posten.push({ art, sortiment: 'energieholz', guete: null, klasse: null, volumen: verkauf * e });
  }
  for (const p of posten) p.volumen *= anzahl;
  for (const key of Object.keys(verlust)) verlust[key] *= anzahl;
  return {
    art,
    anzahl,
    derbholz: volumen * anzahl,
    stueckmasse: volumen,
    bhd,
    hoehe,
    posten,
    verlust,
    // Stand 8: stammholztaugliches Holz o. R., das mangels Stammholzabsatz seiner Güte Raumholz wurde (vor NVD und Übermaß)
    raumholzOhneStammholzabsatz: ohneAbsatz * anzahl,
    schaden: wirkung ? wirkung.regel : null,
    schaft: { p: schaft.p, angepasst: schaft.angepasst, stammholzBis: hStamm, kronenansatz: hKrone, derbholzhoehe: h7, faulBis: hFaul },
  };
}

/** Summen eines Sortierergebnisses (oder einer Liste davon). */
export function summen(ergebnisse) {
  const liste = Array.isArray(ergebnisse) ? ergebnisse : [ergebnisse];
  const s = { derbholz: 0, stammholz: 0, industrieholz: 0, energieholz: 0, verkauf: 0, stock: 0, rinde: 0, uebermass: 0, nvd: 0, verlust: 0, raumholzOhneStammholzabsatz: 0 };
  for (const e of liste) {
    s.derbholz += e.derbholz;
    s.raumholzOhneStammholzabsatz += e.raumholzOhneStammholzabsatz ?? 0;
    for (const p of e.posten) {
      s[p.sortiment] += p.volumen;
      s.verkauf += p.volumen;
    }
    for (const [k, v] of Object.entries(e.verlust)) {
      s[k] += v;
      s.verlust += v;
    }
  }
  return s;
}

/** Posten gleicher Art, Sortiment, Güte und Klasse zusammenfassen. */
export function fasseZusammen(ergebnisse) {
  const m = new Map();
  for (const e of ergebnisse) {
    for (const p of e.posten) {
      const key = [p.art, p.sortiment, p.guete, p.klasse].join('|');
      const alt = m.get(key);
      if (alt) alt.volumen += p.volumen;
      else m.set(key, { ...p });
    }
  }
  return [...m.values()];
}
