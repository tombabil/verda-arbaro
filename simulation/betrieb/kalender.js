// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Arbeitskalender des Forstbetriebs: Kalenderrechnung ohne Date (deterministisch, Schaltjahre), Zeilen der
// Kalendertabelle (wissen/zahlen/jahreslauf-kalender.json) nach Höhenstufe, Arbeitsfenster, Sperrzeiten, Fristen,
// Arbeitswetter und Abfragen (darfArbeit, tagesuebersicht, naechstesFenster, pruefePlan). Der Jahresschritt
// jahr() bleibt unberührt; diese Datei ist die Schnittstelle für eine spätere laufende Zeit (README, Abschnitt
// Arbeitskalender).

import { KALENDERZEILEN, kennzahl, gibtEs, wertVon, spielannahme } from './kalenderdaten.js';
import { ARBEITEN, JAGDZEITEN, WILDART_KLASSEN, arbeitDef } from './arbeiten.js';
import { pruefeWetter } from './arbeitswetter.js';

export { ARBEITEN, JAGDZEITEN, dauerArbeit } from './arbeiten.js';
export { befahrbarkeit, pruefeWetter, BODENARTEN, WETTERGRUPPEN } from './arbeitswetter.js';

// --- Kalenderrechnung (gregorianisch, ohne Date) --------------------------------------------------------------

/** Monatslängen im Normaljahr (gregorianischer Kalender). */
const MONATSLAENGE = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

export function istSchaltjahr(jahr) {
  return (jahr % 4 === 0 && jahr % 100 !== 0) || jahr % 400 === 0;
}

/** Tage im Jahr; ohne Jahr (null) das Normaljahr wie in der Kalendertabelle (sa-kalender-normaljahr). */
export function tageImJahr(jahr) {
  return jahr != null && istSchaltjahr(jahr) ? 366 : 365;
}

function monatslaenge(jahr, monat) {
  return monat === 2 && jahr != null && istSchaltjahr(jahr) ? 29 : MONATSLAENGE[monat - 1];
}

function tagImJahrAus(jahr, monat, tag) {
  let n = tag;
  for (let m = 1; m < monat; m++) n += monatslaenge(jahr, m);
  return n;
}

const zwei = (n) => String(n).padStart(2, '0');

/**
 * Normalisiert einen Tag.
 * @param {number|string|object} t Tag im Jahr (1 = 1. Januar), 'MM-TT', 'JJJJ-MM-TT', { jahr?, monat, tag } oder
 *   { jahr?, tagImJahr }
 * @param {number|null} [jahr] Jahr, wenn t keines enthält; null = Normaljahr
 * @returns {{ jahr: number|null, monat: number, tag: number, tagImJahr: number, mmtt: string }}
 */
export function datum(t, jahr = null) {
  let j = jahr;
  let monat;
  let tag;
  if (typeof t === 'number') {
    if (!Number.isInteger(t) || t < 1 || t > tageImJahr(j)) throw new Error(`Kalender: Tag im Jahr ${t} ungültig`);
    let rest = t;
    monat = 1;
    while (rest > monatslaenge(j, monat)) { rest -= monatslaenge(j, monat); monat++; }
    tag = rest;
  } else if (typeof t === 'string') {
    const m = /^(?:(\d{4})-)?(\d{2})-(\d{2})$/.exec(t);
    if (!m) throw new Error(`Kalender: Datum ${t} nicht lesbar (MM-TT oder JJJJ-MM-TT)`);
    if (m[1]) j = Number(m[1]);
    monat = Number(m[2]);
    tag = Number(m[3]);
  } else if (t && typeof t === 'object') {
    if (t.jahr != null) j = t.jahr;
    if (t.tagImJahr != null) return datum(t.tagImJahr, j);
    monat = t.monat;
    tag = t.tag;
  } else {
    throw new Error('Kalender: Tag fehlt');
  }
  if (!(monat >= 1 && monat <= 12) || !(tag >= 1 && tag <= monatslaenge(j, monat))) {
    throw new Error(`Kalender: ${zwei(tag)}.${zwei(monat)}. gibt es ${j == null ? 'im Normaljahr' : `${j}`} nicht`);
  }
  return { jahr: j, monat, tag, tagImJahr: tagImJahrAus(j, monat, tag), mmtt: `${zwei(monat)}-${zwei(tag)}` };
}

/** Folgetag (über den Jahreswechsel; ohne Jahr bleibt es beim Normaljahr). */
export function naechsterTag(d) {
  const x = datum(d);
  if (x.tagImJahr < tageImJahr(x.jahr)) return datum(x.tagImJahr + 1, x.jahr);
  return datum(1, x.jahr == null ? null : x.jahr + 1);
}

/** 'MM-TT' → 'TT.MM.' */
export function lesbar(mmtt) {
  const [m, t] = mmtt.split('-');
  return `${t}.${m}.`;
}

/** Liegt der Tag im Fenster { von, bis } (MM-TT, beide einschließlich, auch über den Jahreswechsel)? */
export function imFenster(f, t) {
  const d = datum(t);
  const k = d.monat * 100 + d.tag;
  const [vm, vt] = f.von.split('-').map(Number);
  const [bm, bt] = f.bis.split('-').map(Number);
  const v = vm * 100 + vt;
  let b = bm * 100 + bt;
  // Ein Fenster bis Ende Februar schließt in Schaltjahren den 29.02. ein (sa-kalender-monatsende).
  if (b === 228 && k === 229) b = 229;
  return v <= b ? k >= v && k <= b : k >= v || k <= b;
}

// --- Höhenstufen -----------------------------------------------------------------------------------------------

export const KALENDERSTUFEN = ['becken', 'huegelland', 'kammlage'];

/**
 * Höhenstufe der Kalendertabelle zu einer Höhenstufe des Kerns ('planar_kollin'|'submontan'|'montan'), einer
 * Kalenderstufe oder einer Höhe in m ü. NN (sa-kalender-hoehenstufen).
 */
export function kalenderstufe(h) {
  const sa = spielannahme('sa-kalender-hoehenstufen');
  if (typeof h === 'number') {
    const [unten, oben] = sa.wert.hoehengrenzen_m;
    return h < unten ? 'becken' : h <= oben ? 'huegelland' : 'kammlage';
  }
  if (KALENDERSTUFEN.includes(h)) return h;
  const s = sa.wert.kern[h];
  if (!s) throw new Error(`Kalender: unbekannte Höhenstufe ${h}`);
  return s;
}

// --- Kalenderzeilen --------------------------------------------------------------------------------------------

const ZEILE = new Map(KALENDERZEILEN.map((z) => [z.id, z]));

/** Zeile der Kalendertabelle. */
export function zeile(id) {
  const z = ZEILE.get(id);
  if (!z) throw new Error(`Kalender: Kalenderzeile ${id} fehlt`);
  return z;
}

/** Zeile zu einer Basiskennung in der Höhenstufe (z. B. 'kal-schneedecke' → 'kal-schneedecke-kammlage'). */
export function zeileFuerStufe(basis, stufe) {
  return ZEILE.get(`${basis}-${stufe}`) || zeile(basis);
}

const fensterAus = (z) => ({ von: z.frueh, bis: z.spaet });

/**
 * Alle Kalenderzeilen, die am Tag gelten (frühester bis spätester Termin), für die Höhenstufe.
 * @param {*} t Tag (siehe datum)
 * @param {string} hoehenstufe
 * @param {{ kategorie?: string|string[] }} [o]
 */
export function kalenderAm(t, hoehenstufe, o = {}) {
  const s = kalenderstufe(hoehenstufe);
  const kat = o.kategorie == null ? null : new Set([].concat(o.kategorie));
  return KALENDERZEILEN.filter((z) => (z.hoehenstufe === 'alle' || z.hoehenstufe === s)
    && (!kat || kat.has(z.kategorie)) && imFenster(fensterAus(z), t))
    .map((z) => ({ kennung: z.id, kategorie: z.kategorie, text: z.groesse, von: z.frueh, bis: z.spaet,
      sperrgrund: z.sperrgrund ?? null, anmerkung: z.anmerkung ?? null, status: z.status }));
}

// --- Sperrregeln -----------------------------------------------------------------------------------------------

/**
 * Horstarten (thuernatg-2019, § 20): Zeile der Schutzzeit, Störradius. Adler (See- und Fischadler) und Schwarzstorch
 * 300 m, übrige 100 m (rth-natg-horst-stoerradius*). Freistellverbot im Umkreis rth-natg-horst-freistellverbot-radius
 * ganzjährig für Adler, Wanderfalke, Schwarzstorch, Kranich, Uhu, Rotmilan.
 */
export const HORSTARTEN = {
  seeadler: { zeile: 'kal-horstschutz-seeadler-uhu', radius: 'rth-natg-horst-stoerradius-adler-schwarzstorch' },
  uhu: { zeile: 'kal-horstschutz-seeadler-uhu', radius: 'rth-natg-horst-stoerradius' },
  wanderfalke: { zeile: 'kal-horstschutz-wanderfalke-schwarzstorch-kranich', radius: 'rth-natg-horst-stoerradius' },
  schwarzstorch: { zeile: 'kal-horstschutz-wanderfalke-schwarzstorch-kranich', radius: 'rth-natg-horst-stoerradius-adler-schwarzstorch' },
  kranich: { zeile: 'kal-horstschutz-wanderfalke-schwarzstorch-kranich', radius: 'rth-natg-horst-stoerradius' },
  rotmilan: { zeile: 'kal-horstschutz-rotmilan-fischadler', radius: 'rth-natg-horst-stoerradius' },
  fischadler: { zeile: 'kal-horstschutz-rotmilan-fischadler', radius: 'rth-natg-horst-stoerradius-adler-schwarzstorch' },
};

const grund = (art, bindung, kennung, text, extra = {}) => ({ art, bindung, kennung, text, ...extra });

const SPERRREGELN = {
  horst(t, s, k) {
    const g = [];
    for (const h of k.horste || []) {
      const def = HORSTARTEN[h.art];
      if (!def) throw new Error(`Kalender: unbekannte Horstart ${h.art}`);
      const r = wertVon(def.radius);
      const z = zeile(def.zeile);
      if (imFenster(fensterAus(z), t) && (h.abstand == null || h.abstand <= r)) {
        g.push(grund('sperre', 'recht', def.zeile, `Horstschutz ${h.art}: vom ${lesbar(z.frueh)} bis ${lesbar(z.spaet)} keine Störung im Umkreis von ${r} m.`, { kennungen: [def.zeile, def.radius] }));
      }
    }
    return g;
  },
  freistellung(t, s, k) {
    const g = [];
    if (!k.freistellung) return g;
    const id = 'rth-natg-horst-freistellverbot-radius';
    const r = wertVon(id);
    for (const h of k.horste || []) {
      if (h.abstand == null || h.abstand <= r) {
        g.push(grund('sperre', 'recht', id, `Im Umkreis von ${r} m um den Horst (${h.art}) ganzjährig keine Freistellung.`));
      }
    }
    return g;
  },
  natura2000_specht(t, s, k) {
    const id = 'kal-natura2000-spechte-keine-verjuengungsnutzung';
    const z = zeile(id);
    if (k.vogelschutzgebiet && k.verjuengungsnutzung && imFenster(fensterAus(z), t)) {
      return [grund('sperre', 'recht', id, `Vogelschutzgebiet: keine Verjüngungsnutzung in Spechtlebensräumen vom ${lesbar(z.frueh)} bis ${lesbar(z.spaet)} (${z.anmerkung}).`)];
    }
    return [];
  },
  staatswald_vsg(t, s, k) {
    const id = 'kal-staatswald-vsg-holzernte';
    const z = zeile(id);
    if (k.staatswald && k.vogelschutzgebiet && imFenster(fensterAus(z), t)) {
      return [grund('hinweis', 'recht', id, `Staatswald im Vogelschutzgebiet: Holzernte ab ${lesbar(z.frueh)} örtlich untersagt oder anzeigepflichtig (${z.anmerkung}).`)];
    }
    return [];
  },
  brutzeit(t) {
    const id = 'kal-brutzeit-waldvoegel';
    const z = zeile(id);
    if (imFenster(fensterAus(z), t)) {
      return [grund('hinweis', 'recht', id, `Brutzeit der Waldvögel: Störungsverbot nach ${z.sperrgrund.replace(', keine allgemeine Hiebsruhe', '')}; eine allgemeine Hiebsruhe im Wald gibt es nicht.`)];
    }
    return [];
  },
  fledermaus(t, s, k) {
    const id = 'kal-faellfenster-fledermausquartierbaum';
    const z = zeile(id);
    if (k.quartierbaum && !imFenster(fensterAus(z), t)) {
      return [grund('hinweis', 'empfehlung', id, `Möglicher Fledermaus-Quartierbaum: vorrangig vom ${lesbar(z.frueh)} bis ${lesbar(z.spaet)} fällen (${z.anmerkung}).`)];
    }
    return [];
  },
  gehoelzschnitt(t, s, k) {
    const id = 'kal-verbot-gehoelzschnitt';
    const z = zeile(id);
    if (k.imWald) return [];
    if (imFenster(fensterAus(z), t)) {
      return [grund('sperre', 'recht', id, `Gehölze außerhalb des Waldes vom ${lesbar(z.frueh)} bis ${lesbar(z.spaet)} nicht auf den Stock setzen (§ 39 Abs. 5 BNatSchG; Ausnahmen: ${z.anmerkung}).`)];
    }
    return [];
  },
  roehricht(t) {
    const id = 'kal-verbot-roehrichtschnitt';
    const z = zeile(id);
    if (imFenster(fensterAus(z), t)) {
      return [grund('sperre', 'recht', id, `Röhricht vom ${lesbar(z.frueh)} bis ${lesbar(z.spaet)} nicht zurückschneiden.`)];
    }
    return [];
  },
  notzeit(t, s, k) {
    if (k.notzeit) return [grund('sperre', 'recht', 'kal-notzeit', 'Notzeit: die Jagd ruht auf alles Wild.')];
    return [];
  },
  setzzeit(t, s, k) {
    const j = k.wildart && JAGDZEITEN[k.wildart];
    if (!j || !j.setzzeit) return [];
    const z = zeile(j.setzzeit);
    if (imFenster(fensterAus(z), t)) {
      return [grund('hinweis', 'recht', j.setzzeit, `${z.groesse}: die für die Aufzucht nötigen Elterntiere sind geschützt (${z.sperrgrund}).`)];
    }
    return [];
  },
};

// --- Fenster einer Arbeit --------------------------------------------------------------------------------------

function bedingungErfuellt(wenn, k) {
  if (!wenn) return true;
  return Object.entries(wenn).every(([schluessel, wert]) => k[schluessel] === wert);
}

/** Fenster { von, bis } einer Fensterangabe in der Höhenstufe (beginnAbStufe verschiebt den Beginn). */
function fensterDerArbeit(f, s) {
  const z = zeile(f.zeile);
  const fe = { von: z.frueh, bis: z.spaet, kennungen: [f.zeile] };
  if (f.beginnAbStufe) {
    spielannahme('sa-kalender-schwaermbeginn-frueh');
    const n = zeileFuerStufe(f.beginnAbStufe, s);
    fe.von = n.frueh;
    fe.kennungen.push(n.id, 'sa-kalender-schwaermbeginn-frueh');
  }
  return fe;
}

/** Jagdzeitfenster einer Wildklasse am Tag (mit befristeter Regel und Gesellschaftsjagd). */
function jagdGruende(t, a, k) {
  const d = datum(t);
  if (!k.wildart) return [grund('fehlt', 'recht', null, 'Wildart fehlt (kontext.wildart); Jagdzeit nicht geprüft.')];
  const j = JAGDZEITEN[k.wildart];
  if (!j) throw new Error(`Kalender: unbekannte Wildklasse ${k.wildart} (${Object.keys(JAGDZEITEN).join(', ')})`);
  if (j.ganzjaehrig) return [];
  const z = zeile(j.zeile);
  if (imFenster(fensterAus(z), d)) return [];
  if (j.gesellschaftsjagd && a.gesellschaftsjagd && imFenster(j.gesellschaftsjagd, d)) {
    return [grund('hinweis', 'recht', j.gesellschaftsjagd.kennung, `Auf Gesellschaftsjagden vom ${lesbar(j.gesellschaftsjagd.von)} bis ${lesbar(j.gesellschaftsjagd.bis)} erlaubt.`)];
  }
  if (j.befristet) {
    const b = j.befristet;
    const inBefristung = imFenster({ von: b.von, bis: z.frueh }, d);
    if (inBefristung && d.jahr == null) {
      return [grund('sperre', 'recht', j.zeile, `Schonzeit; befristete Regel ab ${lesbar(b.von)} (bis ${b.bisDatum}) ohne Jahresangabe nicht angewandt.`)];
    }
    if (inBefristung && `${d.jahr}-${d.mmtt}` <= b.bisDatum) {
      return [grund('hinweis', 'recht', j.zeile, `Befristete Jagdzeit ab ${lesbar(b.von)} (gilt bis ${b.bisDatum}, ${b.quelle}).`)];
    }
    if (inBefristung) {
      return [grund('sperre', 'recht', j.zeile, `Schonzeit: ${z.groesse} vom ${lesbar(z.frueh)} bis ${lesbar(z.spaet)}; die befristete Regel ab ${lesbar(b.von)} galt bis ${b.bisDatum} (Verlängerung nicht belegt)`)];
    }
  }
  return [grund('sperre', 'recht', j.zeile, `Schonzeit: ${z.groesse} vom ${lesbar(z.frueh)} bis ${lesbar(z.spaet)}`)];
}

/**
 * Darf die Arbeit am Tag in der Höhenstufe ausgeführt werden?
 * @param {string} arbeit Schlüssel aus ARBEITEN
 * @param {*} tag Tag im Jahr, 'MM-TT', 'JJJJ-MM-TT' oder { jahr?, monat, tag }
 * @param {string|number} hoehenstufe Kern-Höhenstufe, Kalenderstufe oder Höhe in m
 * @param {object} [wetter] Tageswetter (arbeitswetter.js); ohne Wetter nur Kalender
 * @param {object} [kontext] { horste: [{ art, abstand? }], freistellung, vogelschutzgebiet, natura2000, staatswald,
 *   verjuengungsnutzung, quartierbaum, imWald, notzeit, wildart, baumart, bodenart, jahr }
 * @returns {{ erlaubt: boolean, gruende: object[], arbeit: string, datum: object, stufe: string }}
 */
export function darfArbeit(arbeit, tag, hoehenstufe, wetter = null, kontext = {}) {
  const a = arbeitDef(arbeit);
  const k = kontext || {};
  const d = datum(tag, k.jahr ?? null);
  const s = kalenderstufe(hoehenstufe);
  const gruende = [];

  // Arbeitsfenster
  const fenster = (a.fenster || []).filter((f) => bedingungErfuellt(f.wenn, k)).map((f) => ({ ...f, ...fensterDerArbeit(f, s) }));
  for (const bindung of ['recht', 'fachlich']) {
    const fs = fenster.filter((f) => f.bindung === bindung);
    if (fs.length && !fs.some((f) => imFenster(f, d))) {
      const liste = fs.map((f) => `${lesbar(f.von)}–${lesbar(f.bis)}`).join(', ');
      gruende.push(grund('sperre', bindung, fs[0].kennungen[0], `Außerhalb des Fensters für „${a.name}“ (${liste}).`, { kennungen: fs.flatMap((f) => f.kennungen) }));
    }
  }
  const empf = fenster.filter((f) => f.bindung === 'empfehlung');
  if (empf.length && !empf.some((f) => imFenster(f, d))) {
    const liste = empf.map((f) => `${lesbar(f.von)}–${lesbar(f.bis)}`).join(', ');
    const z = zeile(empf[0].zeile);
    const zusatz = z.status === 'schaetzung' ? ' (Schätzung)' : '';
    gruende.push(grund('hinweis', 'empfehlung', empf[0].kennungen[0], `Empfohlenes Fenster für „${a.name}“: ${liste}${zusatz}.`, { kennungen: empf.flatMap((f) => f.kennungen) }));
  }

  // Jagdzeiten
  if (a.jagd) gruende.push(...jagdGruende(d, a, k));
  if (a.notzeitErlaubt && k.notzeit) {
    // Fütterung in der Notzeit erlaubt: Fenstersperre aufheben
    for (const g of gruende) if (g.art === 'sperre' && g.bindung === 'recht') g.art = 'hinweis';
    gruende.push(grund('hinweis', 'recht', 'kal-notzeit', 'Notzeit: Fütterung erlaubt.'));
  }

  // Sperren und Hinweise des Natur- und Rechtskalenders
  for (const sp of a.sperren || []) {
    const r = SPERRREGELN[sp];
    if (!r) throw new Error(`Kalender: unbekannte Sperrregel ${sp}`);
    gruende.push(...r(d, s, k));
  }
  for (const basis of a.natur || []) {
    const z = zeileFuerStufe(basis, s);
    if (imFenster(fensterAus(z), d)) {
      spielannahme('sa-kalender-natur-als-hinweis');
      const was = z.sperrgrund ? `: ${z.sperrgrund}` : '';
      gruende.push(grund('hinweis', 'natur', z.id, `${z.groesse} möglich (${lesbar(z.frueh)}–${lesbar(z.spaet)}, Extremjahre)${was}.`));
    }
  }

  // Arbeitswetter
  if (wetter) gruende.push(...pruefeWetter(a.wetter || [], wetter, { bodenart: k.bodenart ?? wetter.bodenart }));

  return { erlaubt: !gruende.some((g) => g.art === 'sperre'), gruende, arbeit, datum: d, stufe: s };
}

/**
 * Übersicht eines Tages: Arbeiten, deren Fenster den Tag enthält und die erlaubt sind; gesperrte Arbeiten;
 * Fristen, Sperrzeiten und Naturereignisse.
 */
export function tagesuebersicht(tag, hoehenstufe, kontext = {}, wetter = null) {
  const k = kontext || {};
  const d = datum(tag, k.jahr ?? null);
  const s = kalenderstufe(hoehenstufe);
  const arbeiten = [];
  const gesperrt = [];
  for (const [key, a] of Object.entries(ARBEITEN)) {
    const r = darfArbeit(key, d, s, wetter, k);
    const fenster = (a.fenster || []).filter((f) => bedingungErfuellt(f.wenn, k)).map((f) => fensterDerArbeit(f, s));
    const imEigenenFenster = fenster.some((f) => imFenster(f, d));
    if (!r.erlaubt) gesperrt.push({ arbeit: key, name: a.name, gruende: r.gruende.filter((g) => g.art === 'sperre') });
    else if (imEigenenFenster) arbeiten.push({ arbeit: key, name: a.name, gruende: r.gruende });
  }
  return {
    datum: d,
    stufe: s,
    arbeiten,
    gesperrt,
    fristen: fristenZwischen(d, d),
    sperrzeiten: kalenderAm(d, s, { kategorie: 'verbot-recht' }),
    natur: kalenderAm(d, s, { kategorie: 'natur' }),
  };
}

/** Arbeiten, die am Tag in ihrem Fenster liegen und erlaubt sind. */
export function arbeitenAm(tag, hoehenstufe, kontext = {}, wetter = null) {
  return tagesuebersicht(tag, hoehenstufe, kontext, wetter).arbeiten;
}

/**
 * Nächstes zulässiges Fenster einer Arbeit ab einem Tag (ohne Wetter): erster erlaubter Tag und letzter Tag
 * der zusammenhängenden Folge. Mit { imFenster: true } zählen nur Tage in einem eigenen Fenster der Arbeit.
 * @returns {{ von: object, bis: object, tage: number, ganzjaehrig: boolean } | null}
 */
export function naechstesFenster(arbeit, tag, hoehenstufe, kontext = {}, o = {}) {
  const a = arbeitDef(arbeit);
  const k = kontext || {};
  const s = kalenderstufe(hoehenstufe);
  const fenster = (a.fenster || []).filter((f) => bedingungErfuellt(f.wenn, k)).map((f) => fensterDerArbeit(f, s));
  const gut = (d) => darfArbeit(arbeit, d, s, null, { ...k, jahr: d.jahr }).erlaubt
    && (!o.imFenster || !fenster.length || fenster.some((f) => imFenster(f, d)));
  let d = datum(tag, k.jahr ?? null);
  const grenze = 367;
  let n = 0;
  while (!gut(d)) {
    if (++n > grenze) return null;
    d = naechsterTag(d);
  }
  const von = d;
  let tage = 1;
  let bis = d;
  let e = naechsterTag(d);
  while (gut(e)) {
    if (tage >= grenze) return { von, bis: null, tage: null, ganzjaehrig: true };
    bis = e;
    tage++;
    e = naechsterTag(e);
  }
  return { von, bis, tage, ganzjaehrig: false };
}

// --- Fristen ---------------------------------------------------------------------------------------------------

const FRISTZEILEN = KALENDERZEILEN.filter((z) => z.kategorie === 'frist-verwaltung');

function fristEintrag(z, d) {
  return { kennung: z.id, text: z.groesse, von: z.frueh, bis: z.spaet, datum: d, geltung: z.geltung, anmerkung: z.anmerkung ?? null };
}

/** Fristen, die zwischen zwei Tagen (einschließlich) beginnen; am ersten Tag auch schon laufende Fristfenster. */
export function fristenZwischen(von, bis) {
  const out = [];
  let d = datum(von);
  const ende = datum(bis, d.jahr);
  for (let n = 0; n <= 732; n++) {
    for (const z of FRISTZEILEN) {
      if (z.frueh === d.mmtt || (n === 0 && z.frueh !== z.spaet && imFenster(fensterAus(z), d))) out.push(fristEintrag(z, d));
    }
    if (d.mmtt === ende.mmtt && d.jahr === ende.jahr) break;
    d = naechsterTag(d);
  }
  return out;
}

/** Die nächsten Fristen ab einem Tag (Beginn am oder nach dem Tag). */
export function naechsteFristen(tag, anzahl = 5) {
  const out = [];
  let d = datum(tag);
  for (let n = 0; n < 366 && out.length < anzahl; n++) {
    for (const z of FRISTZEILEN) if (z.frueh === d.mmtt && out.length < anzahl) out.push(fristEintrag(z, d));
    d = naechsterTag(d);
  }
  return out;
}

// --- Jahreszeiten-Phasen und Planprüfung -----------------------------------------------------------------------

/** Kalenderfenster der Phasen des Jahresschritts (sa-kalender-phasen; nur für Prüfung und Tagesschnittstelle). */
export function phasenfenster() {
  return spielannahme('sa-kalender-phasen').wert;
}

/** Phase des Jahresschritts, in die ein Tag fällt. */
export function phaseAm(tag) {
  const d = datum(tag);
  for (const [phase, f] of Object.entries(phasenfenster())) if (imFenster(f, d)) return phase;
  return null;
}

/**
 * Alle Tage einer Phase im Betriebsjahr J (Winter beginnt im Dezember des Vorjahrs).
 * @param {string} phase winter|fruehjahr|sommer|herbst
 * @param {number|null} jahr
 */
export function tageDerPhase(phase, jahr = null) {
  const f = phasenfenster()[phase];
  if (!f) throw new Error(`Kalender: unbekannte Phase ${phase}`);
  const ueber = f.von > f.bis;
  let d = datum(f.von, ueber && jahr != null ? jahr - 1 : jahr);
  const out = [];
  while (imFenster(f, d) && out.length < 366) {
    out.push(d);
    d = naechsterTag(d);
  }
  return out;
}

const VERJUENGUNGSNUTZUNG = () => new Set(spielannahme('sa-kalender-verjuengungsnutzung').wert.verjuengungsnutzung);
const FREISTELLUNG = () => new Set(spielannahme('sa-kalender-verjuengungsnutzung').wert.freistellung);

/**
 * Prüft einen Jahresplan gegen den Kalender (nur Hinweise, keine Sperre; jahr() bleibt unverändert).
 * Für jede Aktion zählt sie die Tage ihrer Phase, an denen die Arbeit nach Kalender (ohne Wetter) erlaubt ist.
 * @param {object} plan Plan im Format von jahr()
 * @param {object} betrieb aus erzeugeBetrieb (für Höhenstufe je Bestand und das Jahr)
 * @param {{ jahr?: number, kontext?: { [bestandId]: object } }} [o]
 * @returns {object[]} Hinweise { phase, bestand, arbeit, erlaubteTage, tageInPhase, stufe, bewertung, text, gruende }
 */
export function pruefePlan(plan = {}, betrieb, o = {}) {
  const J = o.jahr ?? (betrieb && betrieb.jahr != null ? betrieb.jahr + 1 : null);
  const stufeVon = (id) => {
    const B = betrieb && betrieb.bestaende.find((x) => x.id === id);
    if (B) return B.bestand.standort.hoehenstufe;
    // Verzahnung 22.12.2026: Offenflächen des Betriebs (Höhenstufe aus ihrem Standort, sonst wie der erste Bestand)
    const O = betrieb && (betrieb.offenflaechen || []).find((x) => x.id === id);
    if (O) return O.hoehenstufe ?? (betrieb.bestaende[0] ? betrieb.bestaende[0].bestand.standort.hoehenstufe : 'planar_kollin');
    return 'planar_kollin';
  };
  const ktx = (id) => ({ ...(o.kontext && o.kontext[id]) });
  const aktionen = [];
  const vn = VERJUENGUNGSNUTZUNG();
  const fs = FREISTELLUNG();
  for (const e of plan.eingriffe || []) {
    const k = ktx(e.bestand);
    if (vn.has(e.regel)) k.verjuengungsnutzung = true;
    if (fs.has(e.regel)) k.freistellung = true;
    if (e.nurArten && e.nurArten.length === 1) k.baumart = e.nurArten[0];
    aktionen.push({ phase: 'winter', bestand: e.bestand, arbeit: e.verfahren === 'harvester' ? 'holzernte_harvester' : 'holzernte_motormanuell', kontext: k, was: `Eingriff ${e.regel}` });
  }
  for (const p of plan.pflanzungen || []) {
    const arbeit = p.wurzel && p.wurzel !== 'wurzelnackt' ? 'pflanzung_container' : 'pflanzung_wurzelnackt';
    aktionen.push({ phase: 'fruehjahr', bestand: p.bestand, arbeit, kontext: { ...ktx(p.bestand), baumart: p.baumart }, was: `Pflanzung ${p.baumart}` });
  }
  // Verzahnung 22.12.2026: Rückegassen anlegen ist eine Holzernte im Winter; Pflege von Offenflächen nach Verfahren
  for (const g of plan.rueckegassen || []) {
    aktionen.push({ phase: 'winter', bestand: g.bestand, arbeit: g.verfahren === 'harvester' ? 'holzernte_harvester' : 'holzernte_motormanuell', kontext: ktx(g.bestand), was: 'Rückegassen anlegen' });
  }
  const OFFENLAND_ARBEIT = { mahd: ['mahd_waldwiese', 'sommer'], roehrichtschnitt: ['roehricht_schneiden', 'winter'], tuempelpflege: ['tuempelpflege', 'herbst'], stockhieb: ['hecke_auf_stock', 'winter'] };
  for (const m of plan.offenland || []) {
    const a = OFFENLAND_ARBEIT[m.verfahren];
    if (a) aktionen.push({ phase: (m.monat && phaseAm({ monat: m.monat, tag: 15 })) || a[1], bestand: m.flaeche, arbeit: a[0], kontext: ktx(m.flaeche), was: `Offenfläche ${m.flaeche}: ${m.verfahren}` });
  }
  for (const z of plan.zaun || []) aktionen.push({ phase: 'fruehjahr', bestand: z.bestand, arbeit: 'zaunbau', kontext: ktx(z.bestand), was: 'Zaunbau' });
  for (const z of plan.zaunAbbau || []) aktionen.push({ phase: 'fruehjahr', bestand: z.bestand, arbeit: 'zaunabbau', kontext: ktx(z.bestand), was: 'Zaunabbau' });
  for (const z of plan.einzelschutz || []) aktionen.push({ phase: 'fruehjahr', bestand: z.bestand, arbeit: 'wuchshuellen', kontext: ktx(z.bestand), was: 'Einzelschutz' });
  const stufeJagd = betrieb && betrieb.bestaende.length ? stufeVon(betrieb.bestaende[0].id) : 'planar_kollin';
  for (const [art, n] of Object.entries(plan.abschuss || {})) {
    if (!(n > 0) || !WILDART_KLASSEN[art]) continue;
    for (const kl of WILDART_KLASSEN[art]) {
      aktionen.push({ phase: 'herbst', bestand: null, stufe: stufeJagd, arbeit: 'jagd', kontext: { wildart: kl }, was: `Abschuss ${art} (${kl})` });
    }
  }

  const out = [];
  for (const ak of aktionen) {
    const stufe = ak.stufe ?? stufeVon(ak.bestand);
    const tage = tageDerPhase(ak.phase, J);
    let erlaubt = 0;
    const sperren = new Map();
    for (const d of tage) {
      const r = darfArbeit(ak.arbeit, d, stufe, null, { ...ak.kontext, jahr: d.jahr });
      if (r.erlaubt) erlaubt++;
      else for (const g of r.gruende) if (g.art === 'sperre') sperren.set(g.text, g);
    }
    const bewertung = erlaubt === 0 ? 'unzulaessig' : erlaubt < tage.length ? 'eingeschraenkt' : 'frei';
    const text = bewertung === 'frei'
      ? `${ak.was}: in der Phase ${ak.phase} an allen ${tage.length} Tagen zulässig.`
      : bewertung === 'eingeschraenkt'
        ? `${ak.was}: in der Phase ${ak.phase} nur an ${erlaubt} von ${tage.length} Tagen zulässig.`
        : `${ak.was}: in der Phase ${ak.phase} an keinem Tag zulässig. Das Jahresmodell führt die Aktion trotzdem aus.`;
    out.push({ phase: ak.phase, bestand: ak.bestand, arbeit: ak.arbeit, stufe: kalenderstufe(stufe), erlaubteTage: erlaubt,
      tageInPhase: tage.length, bewertung, text, gruende: [...sperren.values()] });
  }
  return out;
}

/** Prüfhilfe: Stimmen die Tage im Jahr (`spanne`) der Kalendertabelle mit `frueh`/`spaet` im Normaljahr überein? */
export function pruefeKalendertabelle() {
  const fehler = [];
  for (const z of KALENDERZEILEN) {
    const a = datum(z.frueh).tagImJahr;
    const b = datum(z.spaet).tagImJahr;
    if (a !== z.spanne[0] || b !== z.spanne[1]) fehler.push(`${z.id}: ${z.frueh}/${z.spaet} = ${a}/${b}, spanne ${z.spanne.join('/')}`);
    if ((z.frueh > z.spaet) !== z.ueber_jahreswechsel) fehler.push(`${z.id}: ueber_jahreswechsel passt nicht`);
  }
  return fehler;
}

export { kennzahl, gibtEs };
