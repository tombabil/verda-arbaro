// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Jagdarten über den Ansitz hinaus (Stand 22.12.2026):
//   1. Pirsch: Kette des Ansitzes (aktEinzeljagdErfolg) mit drei Spielannahmen
//      μ = λ₀ · Π f · a_P · t,  P(Erlegung) = (1 − e^(−μ·s)) · min(1, q · R_T · e_P)
//      a_P Anblickfaktor, e_P Erlegung nach Anblick (sa-pirsch-*); Störung zählt als s_P Ansitze.
//   2. Gesellschaftsjagd auf Schalenwild: Prüfung nach Thüringer Recht (Gründe in der Du-Form) und
//      Strecke je Art  E = N · (1 − e^(−k)),  N = D · A / 100  (D je 100 ha Treibfläche),
//      k = k_Bezug · (s_w / s_Bezug)^ε · F(t) · R(Tage) · W,   k_Bezug = −ln(1 − p_Bezug)
//      p_Bezug: Entnahmeanteil je Jagd aus den Pfälzer Drückjagden mit gemessener Dichte (Stand 23.12.2026);
//      s_w wirksame Stände je 100 ha = (Schützen + w · wirksame Hunde) / (A / 100); w > 0 nur bei Schwarzwild
//      (sa-gj-hunde) und bei der Stöberjagd auf Rehwild (sa-gj-reh-stoeberjagd), sonst 0. Hunde mindern die
//      Strecke damit nie. F Streckenverlauf über die Jagdzeit; R Erholung seit der letzten Jagd; W Wetter
//      (Reh im Winter). Dazu Aufwand, Störung und Risiken.
//   3. Niederwild-Treibjagd: erlaubte Höchststrecke nach drei wählbaren Regeln (Besatzschwellen);
//      die Jagd wird nicht verboten, sondern als nicht nachhaltig gekennzeichnet.
// Keine Euro-Beträge: Kosten (Standgeld, Hundegeld, Böcke, Kirrfutter) rechnet das Wirtschaftsmodul.

import { PARAMETER, kennwert, kenneintrag, vermerke } from './parameter.js';
import { aktEinzeljagdErfolg, aktFaktor as faktor, aktWetterfaktor, AKTIVITAET_PARAMETER } from './aktivitaet.js';

const mitte = (s) => (s[0] + s[1]) / 2;

// --- Parameter (beim Laden gelesen, damit BENUTZT vollständig ist) ----------------------------------

const bobek = kenneintrag('sa-gj-bezug-bobek').wert;
const kastl = kenneintrag('sa-gj-reh-stoeberjagd').wert;
vermerke('sa-pirsch-uebertragung', 'sa-gj-elastizitaet', 'sa-gj-bezugsdauer', 'sa-gj-dauerkurve',
  'sa-gj-erholung', 'sa-gj-nachsuche', 'sa-gj-aufwand', 'sa-tn-strecke-dichte');

const dauerBezug = kennwert('go-jagdzeit-max');
const ersteHaelfte = kennwert('ja-bj-streckenanteil-erste-haelfte');
const dauerRate = -2 * Math.log(1 / ersteHaelfte - 1) / dauerBezug; // F(t_Bezug / 2) = h
const daueranteil = (t) => (t > 0 ? (1 - Math.exp(-dauerRate * t)) / (1 - Math.exp(-dauerRate * dauerBezug)) : 0);
const elastizitaet = kennwert('ja-aufwand-strecke-elastizitaet-schweden');
const staendeBezug = kennwert('bjs-pfalz-schuetzendichte');
const pReh = kennwert('bjs-pfalz-entnahme-je-jagd-reh');

/**
 * Standäquivalent eines Stöberhunds für Rehwild (sa-gj-reh-stoeberjagd): so gewählt, dass die Kastler Jagd
 * (Fläche, Schützen, Hunde, Dauer der Annahme; ohne Wetter und Erholung) bei der Rehdichte d die Kastler
 * Strecke je 100 ha (bjs-kastl-rehe-je-100ha) liefert.
 */
function stoeberAequivalent(d) {
  const a100 = mitte(kastl.flaeche_ha) / 100;
  const sK = mitte(kastl.schuetzen) / a100;
  const hK = mitte(kastl.hunde) / a100;
  const pK = kennwert('bjs-kastl-rehe-je-100ha') / d;
  const kK = -Math.log(1 - pK);
  const kOhne = -Math.log(1 - pReh) * daueranteil(kastl.dauer_h);
  return Math.max(0, (staendeBezug * (kK / kOhne) ** (1 / elastizitaet) - sK) / hK);
}

export const JAGDARTEN_PARAMETER = Object.freeze({
  pirsch: {
    anblick: kennwert('sa-pirsch-anblickfaktor'),
    erlegung: kennwert('sa-pirsch-erlegung-nach-anblick'),
    stoerung: kennwert('sa-pirsch-stoerung'),
  },
  gesellschaftsjagd: {
    // Bezug: Entnahmeanteil je Drückjagd im Pfälzerwald (Strecke je 100 ha / gemessene Dichte, Stand 23.12.2026)
    entnahmeBezug: {
      reh: pReh,
      rot: kennwert('bjs-pfalz-entnahme-je-jagd-rot'),
      schwarz: kennwert('bjs-pfalz-entnahme-je-jagd-schwarz'),
    },
    staendeBezug,
    elastizitaet,
    dauerBezug,
    // F(t_Bezug / 2) = h  →  e^(−a·t_Bezug/2) = 1/h − 1
    dauerRate,
    schussanteilErste2h: kennwert('jv-drueckjagd-schussanteil-erste-2h'),
    // Schwarzwild: Hunde als Standäquivalente (sa-gj-hunde); Bezugsjagden mit Richtwert-Hundedichte
    hunde: {
      jeStand: kennwert('sa-gj-hunde'),
      spanne: kenneintrag('sa-gj-hunde').spanne,
      bezugJe100ha: kennwert('jv-drueckjagd-hunde-je-100ha-oesterreich'),
      hoechstJe100ha: kennwert('jv-hund-hunde-je-100ha-vogesen'),
      beleg: kennwert('jv-hund-strecke-je-hund-sw'),
    },
    // Rehwild, Jagdform Stöberjagd: Hunde als Standäquivalente, geeicht an Kastl (sa-gj-reh-stoeberjagd)
    stoeberReh: {
      jeStand: stoeberAequivalent(mitte(kastl.dichte_je_100ha)),
      // höhere angenommene Dichte → kleinere Wirkung je Hund
      spanne: [stoeberAequivalent(kastl.dichte_je_100ha[1]), stoeberAequivalent(kastl.dichte_je_100ha[0])],
      hoechstJe100ha: mitte(kastl.hunde) / (mitte(kastl.flaeche_ha) / 100),
      mindestJe100ha: kastl.hunde[0] / (kastl.flaeche_ha[1] / 100),
      flaecheBezug: kastl.flaeche_ha,
    },
    // Prüfpunkt einzelnes Treiben (Polen), kein Eichpunkt mehr (sa-gj-bezug-bobek)
    pruefTreibenPolen: {
      streckeJeTreiben: kennwert('ja-aufwand-sauen-je-treiben-polen'),
      flaeche: mitte(bobek.flaeche_ha),
      schuetzen: mitte(bobek.schuetzen),
      dichte: mitte(bobek.dichte_je_km2),
    },
    erholung: {
      start: AKTIVITAET_PARAMETER.ansitz.jagddruck.nachBewegungsjagd,
      tage: kennwert('go-abstand-jagden-min') * 7,
      jagdenJeJahr: kennwert('go-haeufigkeit-je-flaeche'),
    },
    starkregenSchuetzen: kennwert('tw-sw-drueckjagd-starkregen-schuetzenaequivalent'),
    jungAnteil: {
      reh: kennwert('jv-drueckjagd-reh-kitzanteil-baysf'),
      rot: kennwert('jv-drueckjagd-rot-kaelberanteil-baysf'),
      schwarz: kennwert('jv-drueckjagd-schwarz-frischlingsanteil-baysf'),
    },
    aufwand: {
      vorbereitungH: kennwert('nhb-bj-jagdleitung-ohne-standkontrolle'),
      standkontrolleH: kennwert('ja-bj-standkontrolle-je-stand') / 60,
      anstellenH: kennwert('go-anstellen-dauer') / 60,
      treibergruppe: kenneintrag('go-treibergruppe-groesse').spanne,
    },
    flucht: {
      schwarz: { distanzM: kennwert('wi-flucht-schwarzwild-drueckjagd-distanz') * 1000, rueckkehrH: kennwert('wi-flucht-schwarzwild-drueckjagd-rueckkehr') },
      rot: { anteil: kennwert('wi-flucht-rot-drueckjagd-anteil'), distanzM: kennwert('wi-flucht-rot-drueckjagd-distanz'), rueckkehrH: kennwert('wi-flucht-rot-drueckjagd-rueckkehr') },
    },
    risiken: {
      hundAngriff: kennwert('jv-hund-angriff-je-einsatz-sw'),
      hundVerletzung: kennwert('jv-hund-verletzung-je-einsatz-sw'),
      hundTod: kennwert('jv-hund-tod-je-einsatz-sw'),
      schuesseJeStueck: kennwert('jv-drueckjagd-schuesse-je-stueck'),
      nachsucheAnteilSchwarz: kennwert('jv-nachsuche-anteil-beschossen-sw-bewegungsjagd'),
      nachsucheErfolgSchwarz: kennwert('jv-nachsuche-erfolg-schwarz'),
      weichschussAnteil: kennwert('ja-schuss-weichschuss-stoeberjagd'),
      abbruchAnschuesse: kennwert('go-abbruch-ungeklaerte-anschuesse'),
    },
  },
  recht: {
    minTeilnehmer: kennwert('go-gesellschaftsjagd-min-teilnehmer'),
    schiessnachweisJahre: kennwert('go-schiessnachweis-max-alter'),
    anzeigeTage: kennwert('go-ueberjagen-anzeige-vorlauf'),
    ueberjagenJeJahr: kennwert('go-ueberjagen-max-jagden-jahr'),
    jugendAlter: kenneintrag('go-jugendjagdschein-alter').spanne,
    bussgeldMax: kennwert('go-bussgeld-max-thjg'),
    haftpflichtPerson: kennwert('go-haftpflicht-personen-min'),
    haftpflichtSach: kennwert('go-haftpflicht-sach-min'),
  },
  niederwild: {
    streckeJeSchuetze: kennwert('tn-strecke-je-gast'),
    bezugHerbst: kennwert('tn-he-hase-herbst-2024'),
    kesselDurchmesserM: kennwert('tn-kessel-durchmesser-start'),
    grossTreibenTeilnehmer: kennwert('tn-gross-treiben-teilnehmer'),
    streifeAbstandM: kenneintrag('tn-streife-schuetzenabstand').spanne,
    jagdenJeJahr: kennwert('tn-ljn-jagden-je-jahr'),
    hessen: {
      schwelleHerbst: kennwert('tn-he-schwelle-herbst'),
      dichtegrenze: kennwert('sa-tn-he-dichtegrenze'),
      zuwachs3bis10: kennwert('tn-he-entnahme-3-10-zuwachs'),
      zuwachsUeber10: kennwert('tn-he-entnahme-ueber10-zuwachs'),
      ohneZuwachsUeber10: kennwert('tn-he-entnahme-ueber10-ohne-zuwachs'),
      rebhuhnSchwelle: kennwert('tn-he-rebhuhn-schwelle-fruehjahr'),
      rebhuhnEntnahme: kennwert('tn-he-rebhuhn-entnahme'),
    },
    niedersachsen: {
      schwelleFruehjahr: kennwert('tn-ljn-schwelle-fruehjahr'),
      schwelleHerbst: kennwert('tn-ljn-schwelle-herbst'),
      wintersterblichkeit: kennwert('tn-ljn-wintersterblichkeit'),
    },
    wissenschaft: {
      schwelleFruehjahr: kennwert('tn-sb-schwelle-fruehjahr'),
      entnahme: kennwert('tn-sb-entnahme-5'),
      dichte10: kennwert('tn-sb-entnahme-10-dichte'),
      dichte15: kennwert('tn-sb-entnahme-15-dichte'),
      stufen: kenneintrag('sa-tn-sb-stufen').wert.stufen,
    },
  },
});

const J = JAGDARTEN_PARAMETER;
const G = J.gesellschaftsjagd;

// --- Hilfen ------------------------------------------------------------------------------------------

function pruefeZufall(zufall) {
  if (zufall != null && typeof zufall !== 'function') throw new Error('Jagdarten: zufall muss eine Funktion sein');
}

/** Binomialziehung mit übergebener Zufallsfunktion (n ganzzahlig, kleine n genügen hier). */
function binomial(n, p, zufall) {
  let k = 0;
  for (let i = 0; i < n; i += 1) if (zufall() < p) k += 1;
  return k;
}

// --- 1. Pirsch ---------------------------------------------------------------------------------------

/**
 * Erfolgswahrscheinlichkeit eines Pirschgangs auf Reh oder Schwarzwild. Gleiche Eingaben wie
 * aktAnsitzErfolg, nur ohne `ort` (die Pirsch hat keinen festen Ort). Alle Ansitzfaktoren gelten
 * übertragen (sa-pirsch-uebertragung); dazu Anblickfaktor und Erlegung nach Anblick als Spielannahmen.
 * @param {object} e wie aktAnsitzErfolg (art, beginn, dauer, sonnenaufgang, sonnenuntergang, monat, tag,
 *   dichte, bestand, wetter, jagddruck, entfernung, lage, schusszeit)
 * @param {{anblick?: number, erlegung?: number}} [o] Überschreibungen der beiden Annahmen (Spannen in annahmen.json)
 * @returns {object} Ergebnis wie aktAnsitzErfolg, dazu `jagdart: 'pirsch'` und `stoerungAlsAnsitze`
 */
export function pirschErfolg(e, o = {}, P = PARAMETER) {
  if (e.ort != null) throw new Error('Pirsch: kein Ort angeben, die Pirsch hat keinen festen Stand');
  const a = o.anblick ?? J.pirsch.anblick;
  const q = o.erlegung ?? J.pirsch.erlegung;
  const r = aktEinzeljagdErfolg(e, {
    ortFaktor: { wert: a, kennungen: ['sa-pirsch-anblickfaktor'], hinweis: 'Pirsch statt Ansitz: mehr durchstreifte Fläche, nicht gemessen.' },
    zusatz: [{ name: 'uebertragung', wert: 1, kennungen: ['sa-pirsch-uebertragung'], hinweis: 'Ansitzwerte (Eichung, Tagesgang, Wetter) auf die Pirsch übertragen.' }],
    qFaktor: { name: 'erlegungNachAnblick', wert: q, kennungen: ['sa-pirsch-erlegung-nach-anblick'], hinweis: 'Weniger sichere Schussgelegenheiten als am Ansitz, nicht gemessen.' },
  }, P);
  r.hinweise.push('Für die Pirsch gibt es keine gemessenen Stunden je Stück; alle Werte sind vom Ansitz übertragen.');
  return { ...r, jagdart: 'pirsch', stoerungAlsAnsitze: J.pirsch.stoerung };
}

// --- 2. Gesellschaftsjagd: Recht ---------------------------------------------------------------------

const SCHALENWILD_OHNE_SAU = ['reh', 'rot', 'dam', 'muffel'];
const ARTNAME = { reh: 'Rehwild', rot: 'Rotwild', dam: 'Damwild', muffel: 'Muffelwild', schwarz: 'Schwarzwild' };

/**
 * Prüft eine geplante Gesellschaftsjagd nach Thüringer Recht. Verbietet nichts selbst, liefert Gründe.
 * @param {object} e
 * @param {Array<{name?:string, alter?:number, langwaffe?:boolean, jugendjagdschein?:boolean,
 *   schiessnachweisAlterJahre?:number|null, haftpflichtPerson?:number, haftpflichtSach?:number}>} e.teilnehmer
 *   Jagdausübende (Schützen, ohne Treiber)
 * @param {'drueckjagd'|'treibjagd'} [e.form] Treibjagd: Wild wird durch Treiber den Schützen zugetrieben
 * @param {string[]} [e.wildarten] freigegebene Arten
 * @param {boolean} [e.wildInBewegung] Wild wird gezielt in Bewegung gebracht (Standard: ja)
 * @param {{anzahl?:number, brauchbar?:number}} [e.hunde]
 * @param {{moeglich?:boolean, anzeigeTageVorher?:number|null, jagdenImJahr?:number, vereinbarung?:boolean}} [e.ueberjagen]
 * @param {boolean} [e.jagdleiter] Jagdleiter bestellt (Standard: ja)
 * @returns {{gesellschaftsjagd:boolean, zulaessig:boolean, gruende:object[], hinweise:string[]}}
 */
export function gesellschaftsjagdPruefen(e) {
  const R = J.recht;
  const tn = e.teilnehmer || [];
  const gruende = [];
  const hinweise = [];
  const grund = (regel, text, beleg, owi = false) => gruende.push({ regel, text, beleg, ordnungswidrigkeit: owi, ...(owi ? { bussgeldMax: R.bussgeldMax } : {}) });
  const form = e.form ?? 'drueckjagd';
  if (!['drueckjagd', 'treibjagd'].includes(form)) throw new Error(`Gesellschaftsjagd: unbekannte Form ${form}`);
  const arten = e.wildarten || [];
  const gj = tn.length >= R.minTeilnehmer;

  if (form === 'treibjagd') {
    const verboten = arten.filter((a) => SCHALENWILD_OHNE_SAU.includes(a));
    if (verboten.length) {
      grund('treibjagd-schalenwild', `Eine Treibjagd auf Schalenwild darfst du in Thüringen nur auf Schwarzwild machen. Gib ${verboten.map((a) => ARTNAME[a]).join(', ')} nicht frei oder plane eine Drückjagd.`,
        'thjg-2025, § 29 Abs. 3 Nr. 2', true);
    }
  }
  if (!gj) {
    hinweise.push(`Mit ${tn.length} Jägern ist das keine Gesellschaftsjagd (erst ab ${R.minTeilnehmer}); es gelten die Regeln der Einzeljagd.`);
    return { gesellschaftsjagd: false, zulaessig: gruende.length === 0, gruende, hinweise };
  }

  if (e.jagdleiter === false) {
    grund('jagdleiter', 'Für eine Gesellschaftsjagd musst du einen Jagdleiter bestimmen.', 'svlfg-2024-vsg-4-4-jagd, § 4 Abs. 1 und § 8', true);
  }
  const bewegung = e.wildInBewegung ?? true;
  tn.forEach((t, i) => {
    const wer = t.name || `Teilnehmer ${i + 1}`;
    const jung = t.jugendjagdschein || (t.alter != null && t.alter >= R.jugendAlter[0] && t.alter <= R.jugendAlter[1]);
    if (jung) grund('jugendjagdschein', `${wer} hat nur einen Jugendjagdschein und darf nicht an einer Gesellschaftsjagd teilnehmen.`, 'bjagdg-2026, § 16 Abs. 1–3');
    if (bewegung && (t.langwaffe ?? true)) {
      const alt = t.schiessnachweisAlterJahre;
      if (alt == null || alt > R.schiessnachweisJahre) {
        grund('schiessnachweis', `${wer} braucht einen höchstens ${R.schiessnachweisJahre} Jahr alten Schießnachweis auf bewegliche Ziele; ohne ihn darf ${wer} nicht mitjagen.`,
          'thjg-2025, § 29 Abs. 2');
      }
    }
    if (t.haftpflichtPerson != null && t.haftpflichtPerson < R.haftpflichtPerson) {
      grund('haftpflicht', `${wer} ist zu niedrig versichert: Die Jagdhaftpflicht muss Personenschäden bis mindestens ${R.haftpflichtPerson} € decken.`, 'bjagdg-2026, § 17 Abs. 1 Nr. 4');
    }
    if (t.haftpflichtSach != null && t.haftpflichtSach < R.haftpflichtSach) {
      grund('haftpflicht', `${wer} ist zu niedrig versichert: Die Jagdhaftpflicht muss Sachschäden bis mindestens ${R.haftpflichtSach} € decken.`, 'bjagdg-2026, § 17 Abs. 1 Nr. 4');
    }
  });
  const h = e.hunde || {};
  if (!((h.brauchbar ?? 0) > 0)) {
    grund('hunde', 'Zu einer Drück- oder Treibjagd musst du brauchbare Hunde mitnehmen.', 'thjg-2025, § 39 Abs. 1', true);
  } else if ((h.anzahl ?? h.brauchbar) > h.brauchbar) {
    hinweise.push('Nicht alle Hunde sind als brauchbar geprüft; das Gesetz verlangt brauchbare Hunde in genügender Zahl.');
  }
  const u = e.ueberjagen || {};
  if (u.moeglich) {
    if (u.anzeigeTageVorher == null || u.anzeigeTageVorher < R.anzeigeTage) {
      grund('ueberjagen-anzeige', `Wenn deine Hunde ins Nachbarrevier laufen können, musst du die Jagd den Nachbarn mindestens ${R.anzeigeTage} Tage vorher anzeigen.`,
        'thjg-2025, § 39 Abs. 3; § 56 Abs. 1 Nr. 6', true);
    }
    if (!u.vereinbarung && (u.jagdenImJahr ?? 1) > R.ueberjagenJeJahr) {
      grund('ueberjagen-zahl', `Ohne Vereinbarung müssen die Nachbarn überjagende Hunde nur bei ${R.ueberjagenJeJahr} Jagden im Jagdjahr dulden.`,
        'thjg-2025, § 39 Abs. 3; § 56 Abs. 1 Nr. 6', true);
    }
  }
  return { gesellschaftsjagd: true, zulaessig: gruende.length === 0, gruende, hinweise };
}

// --- 2. Gesellschaftsjagd: Strecke, Aufwand, Störung, Risiken ---------------------------------------

/** Anteil der Strecke einer Bezugsjagd, der nach t Stunden gefallen ist (sa-gj-dauerkurve). */
export function gesellschaftsjagdDaueranteil(t) {
  return daueranteil(t);
}

/** Erholungsfaktor seit der letzten Bewegungsjagd auf derselben Fläche (sa-gj-erholung); null = keine. */
export function gesellschaftsjagdErholung(tage) {
  const E = G.erholung;
  if (tage == null) return 1;
  if (!(tage >= 0)) throw new Error('Gesellschaftsjagd: Tage seit der letzten Jagd ≥ 0');
  return E.start + (1 - E.start) * Math.min(1, tage / E.tage);
}

/**
 * Bezugswerte je Art: Entnahmeanteil je Jagd `p`, Standdichte der Bezugsjagden `staende` und wirksame
 * Bezugsstanddichte `staendeWirksam` (bei Schwarzwild mit den Hunden der Bezugsjagden); null, wenn für die
 * Art nichts belegt ist. Seit 23.12.2026 alle drei Arten aus den Pfälzer Drückjagden mit gemessener Dichte.
 */
export function gesellschaftsjagdBezug(art) {
  if (!(art in G.entnahmeBezug)) return null;
  const H = G.hunde;
  const hundeBezug = art === 'schwarz' ? H.bezugJe100ha : 0;
  return {
    p: G.entnahmeBezug[art],
    staende: G.staendeBezug,
    hundeJe100ha: hundeBezug,
    staendeWirksam: G.staendeBezug + (art === 'schwarz' ? H.jeStand * hundeBezug : 0),
    kennungen: [`bjs-pfalz-entnahme-je-jagd-${art}`, 'sa-gj-bezugsdauer'],
    kennungenStaende: ['bjs-pfalz-schuetzendichte', ...(art === 'schwarz' ? ['jv-drueckjagd-hunde-je-100ha-oesterreich', 'sa-gj-hunde'] : [])],
  };
}

export const JAGDFORMEN = ['drueckjagd', 'stoeberjagd'];

/**
 * Erwartete (und mit `zufall` gezogene) Strecke einer Drückjagd auf Schalenwild samt Aufwand,
 * Störung und Risiken. Prüft das Recht nicht (dafür gesellschaftsjagdPruefen).
 * @param {object} e
 * @param {number} e.flaeche_ha Treibfläche
 * @param {object} e.dichte Frühjahrsdichte je Art in Stück je 100 ha Treibfläche (Wald). Die Bezüge gelten je
 *   100 ha Wald (Pfälzerwald); eine Dichte je 100 ha Jagdfläche mit Feld unterschätzt die Strecke (KOPPLUNG.md).
 * @param {number} e.schuetzen Zahl der besetzten Stände
 * @param {number} [e.treiber] Treiber (nur Aufwand; Wirkung auf die Strecke nicht belegt)
 * @param {number} [e.hunde] Stöberhunde (wirken bei Schwarzwild immer, bei Rehwild nur in der Stöberjagd)
 * @param {'drueckjagd'|'stoeberjagd'} [e.jagdform] Standard Drückjagd (Pfälzer Bezug, auch Standschnaller-Jagden);
 *   Stöberjagd: viele kurzjagende Hunde mit Durchgehern, für Rehwild an Kastl geeicht (Schätzung, mit Spanne)
 * @param {number} [e.hundefuehrer] Hundeführer ohne eigenen Stand (nur Aufwand)
 * @param {number} [e.dauer] Jagdzeit in Stunden (Standard go-jagdzeit-max)
 * @param {number|null} [e.tageSeitLetzterJagd] auf derselben Fläche; null = keine im Jahr
 * @param {number} [e.jagdenImJahr] bisherige Bewegungsjagden auf der Fläche in diesem Jagdjahr
 * @param {string[]} [e.arten] freigegebene Arten (Standard: alle mit Bezugswert)
 * @param {number} [e.monat] @param {number} [e.tag]
 * @param {object} [e.wetter] wie aktWetterfaktor (Reh, Winter) und { starkregen, sichtSchlecht, tiefschnee }
 * @param {function} [zufall] Zufallsfunktion in [0, 1); ohne sie nur Erwartungswerte
 */
export function gesellschaftsjagdStrecke(e, zufall = null, P = PARAMETER) {
  pruefeZufall(zufall);
  const A = e.flaeche_ha;
  if (!(A > 0)) throw new Error('Gesellschaftsjagd: Treibfläche > 0 ha');
  if (!(e.schuetzen >= 0)) throw new Error('Gesellschaftsjagd: Schützen ≥ 0');
  const dauer = e.dauer ?? G.dauerBezug;
  if (!(dauer >= 0)) throw new Error('Gesellschaftsjagd: Dauer ≥ 0 h');
  const hunde = e.hunde ?? 0;
  if (!(hunde >= 0)) throw new Error('Gesellschaftsjagd: Hunde ≥ 0');
  const treiber = e.treiber ?? 0;
  const jagdform = e.jagdform ?? 'drueckjagd';
  if (!JAGDFORMEN.includes(jagdform)) throw new Error(`Gesellschaftsjagd: unbekannte Jagdform ${jagdform}`);
  const stoebern = jagdform === 'stoeberjagd';
  const w = e.wetter || {};
  const hinweise = [];
  const gruende = [];
  const ergebnisArten = {};
  const flaeche100 = A / 100;

  const abgebrochen = !!w.sichtSchlecht;
  if (abgebrochen) gruende.push({ regel: 'sicht', text: 'Bei dichtem Nebel, Dunkelheit oder Schneetreiben musst du die Jagd einstellen.', beleg: 'svlfg-2024-vsg-4-4-jagd, § 4 Abs. 13' });
  if (w.tiefschnee) hinweise.push('Bei Tiefschnee oder Harsch soll keine Bewegungsjagd stattfinden (Empfehlung); das Wild verbraucht auf der Flucht viel Kraft.');
  if (dauer > G.dauerBezug) hinweise.push(`Empfohlen sind höchstens ${G.dauerBezug} Stunden Jagdzeit; danach fällt kaum noch Strecke.`);
  if ((e.jagdenImJahr ?? 0) >= G.erholung.jagdenJeJahr) hinweise.push(`Empfohlen ist ${G.erholung.jagdenJeJahr} Drückjagd je Revierteil und Jahr; jede weitere bringt weniger und beunruhigt das Wild.`);
  if (e.tageSeitLetzterJagd != null && e.tageSeitLetzterJagd < G.erholung.tage) hinweise.push(`Zwischen zwei Bewegungsjagden auf derselben Fläche sollen mindestens ${G.erholung.tage / 7} Wochen liegen.`);
  if (hunde === 0 && treiber === 0) hinweise.push('Ohne Hunde und Treiber ist das eine Ansitzdrückjagd; die Strecke ist dafür nicht getrennt belegt.');
  if (stoebern) {
    const S = G.stoeberReh;
    hinweise.push('Die Rehstrecke einer Stöberjagd ist an einem einzigen Revier (Kastl) geschätzt, dessen Rehdichte nicht gemessen ist; sieh dir die Spanne an.');
    if (hunde / flaeche100 < S.mindestJe100ha) hinweise.push(`In Kastl jagten mindestens ${S.mindestJe100ha.toFixed(1).replace('.', ',')} Stöberhunde je 100 ha; mit weniger Hunden rechnet das Modell die Stöberwirkung nur anteilig.`);
    if (A < S.flaecheBezug[0]) hinweise.push(`Die Kastler Jagden umfassten ${S.flaecheBezug[0]}–${S.flaecheBezug[1]} ha; auf kleineren Flächen verlässt vermutlich mehr Wild das Treiben, das rechnet das Modell nicht.`);
    if ((e.dichte?.rot ?? 0) > 0) hinweise.push('Für Rotwild ist keine Wirkung der Stöberjagd belegt; es wird wie bei einer Drückjagd gerechnet.');
  }

  const fT = faktor('dauer', gesellschaftsjagdDaueranteil(dauer), ['ja-bj-streckenanteil-erste-haelfte', 'go-jagdzeit-max', 'sa-gj-dauerkurve', 'sa-gj-bezugsdauer']);
  const fR = faktor('erholung', gesellschaftsjagdErholung(e.tageSeitLetzterJagd), ['sa-gj-erholung', 'sa-akt-jagddruck', 'go-abstand-jagden-min']);

  const wahl = e.arten || ['reh', 'rot', 'schwarz', 'dam', 'muffel'];
  let summeE = 0;
  let summeZ = 0;
  for (const art of wahl) {
    const D = e.dichte?.[art] ?? 0;
    if (!(D >= 0)) throw new Error(`Gesellschaftsjagd: Dichte ${art} ≥ 0`);
    const bezug = gesellschaftsjagdBezug(art, P);
    if (!bezug) {
      if (D > 0) hinweise.push(`Für ${ARTNAME[art] || art} ist keine Drückjagdstrecke belegt; die Art wird nicht gerechnet.`);
      continue;
    }
    const N = D * flaeche100;
    const f = [];
    const s = e.schuetzen;
    const eps = G.elastizitaet;
    // Hunde als Standäquivalente: Schwarzwild immer, Rehwild nur bei der Stöberjagd; nie weniger Strecke
    let hundRegel = null;
    if (art === 'schwarz') hundRegel = { jeStand: G.hunde.jeStand, spanne: null, hoechst: G.hunde.hoechstJe100ha,
      kennungen: ['sa-gj-hunde', 'jv-hund-strecke-je-hund-sw', 'jv-hund-hunde-je-100ha-vogesen', 'sa-gj-elastizitaet'],
      hinweis: `Ein Stöberhund zählt wie ${G.hunde.jeStand === 1 ? 'ein zusätzlicher Stand' : `${G.hunde.jeStand} zusätzliche Stände`} (Spielannahme); höchstens ${String(G.hunde.hoechstJe100ha).replace('.', ',')} Hunde je 100 ha wirken.` };
    if (art === 'reh' && stoebern) hundRegel = { jeStand: G.stoeberReh.jeStand, spanne: G.stoeberReh.spanne, hoechst: G.stoeberReh.hoechstJe100ha,
      kennungen: ['sa-gj-reh-stoeberjagd', 'bjs-kastl-rehe-je-100ha', 'bjs-kastl-rehe-je-jagd', 'bjs-kastl-streckendichte-jahr', 'sa-gj-elastizitaet'],
      hinweis: 'Stöberjagd: an Kastl geschätzt, die Kastler Rehdichte ist nicht gemessen (Spanne in erwartetSpanne).' };
    const hundeWirksam = hundRegel ? Math.min(hunde, hundRegel.hoechst * flaeche100) : 0;
    const hundAequ = (w0) => w0 * hundeWirksam;
    f.push(faktor('staende', ((s / flaeche100) / bezug.staendeWirksam) ** eps,
      [...bezug.kennungenStaende, 'ja-aufwand-strecke-elastizitaet-schweden', 'sa-gj-elastizitaet']));
    if (hundRegel) {
      const hf = (w0) => (s > 0 ? ((s + hundAequ(w0)) / s) ** eps : 1);
      f.push(faktor('hunde', hf(hundRegel.jeStand), hundRegel.kennungen, hundRegel.hinweis));
    }
    if (art === 'schwarz' && w.starkregen && s > 0) {
      const a0 = hundAequ(hundRegel.jeStand);
      const sRegen = Math.max(0, s - G.starkregenSchuetzen);
      f.push(faktor('starkregen', ((sRegen + a0) / (s + a0)) ** eps, ['tw-sw-drueckjagd-starkregen-schuetzenaequivalent', 'sa-gj-elastizitaet'],
        'Starker Regen wirkt wie weniger Schützen.'));
    }
    f.push(fT, fR);
    if (art === 'reh') {
      const fw = aktWetterfaktor('reh', { ...w, monat: e.monat, tag: e.tag, jagdart: 'bewegungsjagd' });
      if (e.monat != null) f.push(fw);
    }
    if (!(bezug.p > 0 && bezug.p < 1)) throw new Error(`Gesellschaftsjagd: Bezugsanteil ${art} außerhalb (0, 1)`);
    const kBezug = -Math.log(1 - bezug.p);
    const k = kBezug * f.reduce((p, x) => p * x.wert, 1);
    const ohneSchuss = abgebrochen || s === 0 || dauer === 0;
    const pEntnahme = ohneSchuss ? 0 : 1 - Math.exp(-k);
    const E = N * pEntnahme;
    // Spanne aus der Spanne des Standäquivalents (nur Stöberjagd auf Rehwild; Schätzung)
    let erwartetSpanne = null;
    if (hundRegel?.spanne && s > 0) {
      const ohneHund = k / ((s + hundAequ(hundRegel.jeStand)) / s) ** eps;
      erwartetSpanne = hundRegel.spanne.map((w0) => (ohneSchuss ? 0 : N * (1 - Math.exp(-ohneHund * ((s + hundAequ(w0)) / s) ** eps))));
    }
    const r = {
      dichte: D,
      bestand: N,
      entnahmeanteilBezug: bezug.p,
      erwartet: E,
      jungAnteil: G.jungAnteil[art],
      jung: E * G.jungAnteil[art],
      alt: E * (1 - G.jungAnteil[art]),
      faktoren: [faktor('bezug', bezug.p, bezug.kennungen), ...f],
    };
    if (erwartetSpanne) r.erwartetSpanne = erwartetSpanne;
    if (zufall) {
      const n = Math.round(N);
      const pz = N > 0 ? Math.min(1, E / N) : 0;
      r.gezogen = binomial(n, pz, zufall);
      r.gezogenJung = binomial(r.gezogen, G.jungAnteil[art], zufall);
      summeZ += r.gezogen;
    }
    ergebnisArten[art] = r;
    summeE += E;
  }

  // Aufwand (sa-gj-aufwand): ohne Anfahrt, Bergen, Aufbrechen und Nachsuche
  const Au = G.aufwand;
  const teilnehmer = e.schuetzen + treiber + (e.hundefuehrer ?? 0);
  const jagdH = abgebrochen ? 0 : teilnehmer * (Au.anstellenH + dauer);
  const standH = e.schuetzen * Au.standkontrolleH;
  const aufwand = {
    teilnehmer,
    vorbereitungH: Au.vorbereitungH,
    standkontrolleH: standH,
    jagdH,
    stunden: Au.vorbereitungH + standH + jagdH,
    treibergruppen: treiber > 0 ? [Math.ceil(treiber / Au.treibergruppe[1]), Math.floor(treiber / Au.treibergruppe[0])] : [0, 0],
    kennungen: ['nhb-bj-jagdleitung-ohne-standkontrolle', 'ja-bj-standkontrolle-je-stand', 'go-anstellen-dauer', 'go-treibergruppe-groesse', 'sa-gj-aufwand'],
  };
  const stundenJeStueck = summeE > 0 ? aufwand.stunden / summeE : null;

  // Störung: Jagddruck des Ansitzmoduls und Flucht je Art
  const flucht = {};
  if ((e.dichte?.schwarz ?? 0) > 0) flucht.schwarz = { ...G.flucht.schwarz, kennungen: ['wi-flucht-schwarzwild-drueckjagd-distanz', 'wi-flucht-schwarzwild-drueckjagd-rueckkehr'] };
  if ((e.dichte?.rot ?? 0) > 0) flucht.rot = { ...G.flucht.rot, kennungen: ['wi-flucht-rot-drueckjagd-anteil', 'wi-flucht-rot-drueckjagd-distanz', 'wi-flucht-rot-drueckjagd-rueckkehr'] };
  const stoerung = {
    jagddruck: { tageSeitBewegungsjagd: 0, hinweis: 'An aktJagddruck bzw. aktAnsitzErfolg weitergeben; danach Tage hochzählen.' },
    flucht,
  };

  // Risiken (Erwartungswerte)
  const Ri = G.risiken;
  const sauen = ergebnisArten.schwarz?.erwartet ?? 0;
  const mitSauen = (e.dichte?.schwarz ?? 0) > 0;
  const uebrige = summeE - sauen;
  const risiken = {
    hundAngriffe: mitSauen ? hunde * Ri.hundAngriff : 0,
    hundVerletzungen: mitSauen ? hunde * Ri.hundVerletzung : 0,
    hundTote: mitSauen ? hunde * Ri.hundTod : 0,
    schuesse: summeE * Ri.schuesseJeStueck,
    nachsuchenSchwarz: sauen * Ri.nachsucheAnteilSchwarz,
    nachsuchenSchwarzErfolgreich: sauen * Ri.nachsucheAnteilSchwarz * Ri.nachsucheErfolgSchwarz,
    weichschuesseUebrige: uebrige * Ri.weichschussAnteil,
    abbruchregel: `Nach ${Ri.abbruchAnschuesse} ungeklärten Anschüssen stellst du als Schütze die Jagd ein (Mustertext).`,
    kennungen: ['jv-hund-angriff-je-einsatz-sw', 'jv-hund-verletzung-je-einsatz-sw', 'jv-hund-tod-je-einsatz-sw', 'jv-drueckjagd-schuesse-je-stueck',
      'jv-nachsuche-anteil-beschossen-sw-bewegungsjagd', 'jv-nachsuche-erfolg-schwarz', 'sa-gj-nachsuche', 'ja-schuss-weichschuss-stoeberjagd', 'go-abbruch-ungeklaerte-anschuesse'],
  };
  if (!mitSauen && hunde > 0) hinweise.push('Verletzungsraten der Hunde sind nur für Jagden mit Schwarzwild belegt.');
  if (treiber > 0) hinweise.push('Die Wirkung der Treiber auf die Strecke ist nicht belegt; sie zählen nur beim Aufwand.');

  const r = { abgebrochen, gruende, jagdform, arten: ergebnisArten, summe: { erwartet: summeE }, stundenJeStueck, aufwand, stoerung, risiken, hinweise };
  if (zufall) r.summe.gezogen = summeZ;
  return r;
}

// --- 3. Niederwild-Treibjagd -------------------------------------------------------------------------

export const NIEDERWILD_REGELN = ['wissenschaft', 'hessen', 'niedersachsen'];

/**
 * Erlaubte Höchststrecke Feldhase je 100 ha Offenland nach einer Regel.
 * @param {{fruehjahr:number, herbst:number}} d Hasen je 100 ha Offenland
 * @param {'wissenschaft'|'hessen'|'niedersachsen'} regel
 * @returns {{grenze:number, bejagbar:boolean, kennungen:string[], text:string}}
 */
export function feldhaseHoechststrecke(d, regel = 'wissenschaft') {
  const { fruehjahr: F, herbst: H } = d;
  if (!(F >= 0 && H >= 0)) throw new Error('Feldhase: Frühjahrs- und Herbstdichte ≥ 0');
  const N = J.niederwild;
  const zuwachs = H - F;
  if (regel === 'hessen') {
    const R = N.hessen;
    const ids = ['tn-he-schwelle-herbst', 'tn-he-entnahme-3-10-zuwachs', 'tn-he-entnahme-ueber10-zuwachs', 'tn-he-entnahme-ueber10-ohne-zuwachs'];
    if (H < R.schwelleHerbst) return { grenze: 0, bejagbar: false, kennungen: ids, text: `Im Herbst sind weniger als ${R.schwelleHerbst} Hasen je 100 ha Offenland da; nach der hessischen Regel jagst du dann nicht.` };
    ids.push('sa-tn-he-dichtegrenze');
    if (H <= R.dichtegrenze) {
      if (!(zuwachs > 0)) return { grenze: 0, bejagbar: false, kennungen: ids, text: `Bei ${R.schwelleHerbst} bis ${R.dichtegrenze} Hasen je 100 ha und ohne Zuwachs jagst du nach der hessischen Regel nicht.` };
      return { grenze: R.zuwachs3bis10 * zuwachs, bejagbar: true, kennungen: ids, text: `Du darfst höchstens ${Math.round(R.zuwachs3bis10 * 100)} % des Zuwachses entnehmen.` };
    }
    if (zuwachs > 0) return { grenze: R.zuwachsUeber10 * zuwachs, bejagbar: true, kennungen: ids, text: `Du darfst höchstens ${Math.round(R.zuwachsUeber10 * 100)} % des Zuwachses entnehmen.` };
    return { grenze: R.ohneZuwachsUeber10 * H, bejagbar: true, kennungen: ids, text: `Ohne Zuwachs darfst du höchstens ${Math.round(R.ohneZuwachsUeber10 * 100)} % des Herbstbesatzes entnehmen.` };
  }
  if (regel === 'niedersachsen') {
    const R = N.niedersachsen;
    const ids = ['tn-ljn-schwelle-fruehjahr', 'tn-ljn-schwelle-herbst', 'tn-ljn-wintersterblichkeit'];
    if (F < R.schwelleFruehjahr && H < R.schwelleHerbst) {
      return { grenze: 0, bejagbar: false, kennungen: ids, text: `Unter ${R.schwelleFruehjahr} Hasen je 100 ha im Frühjahr und ${R.schwelleHerbst} im Herbst jagst du nach der niedersächsischen Regel nicht.` };
    }
    const g = Math.max(0, H - F - R.wintersterblichkeit * H);
    return { grenze: g, bejagbar: g > 0, kennungen: ids, text: 'Du darfst nur so viele Hasen entnehmen, dass nach dem Winter wieder der Frühjahrsbesatz da ist.' };
  }
  if (regel === 'wissenschaft') {
    const R = N.wissenschaft;
    const ids = ['tn-sb-schwelle-fruehjahr', 'tn-sb-entnahme-5', 'tn-sb-entnahme-10-dichte', 'tn-sb-entnahme-15-dichte', 'sa-tn-sb-stufen'];
    if (F < R.schwelleFruehjahr) return { grenze: 0, bejagbar: false, kennungen: ids, text: `Unter ${R.schwelleFruehjahr} Hasen je 100 ha im Frühjahr ist deine Jagd nach wissenschaftlicher Empfehlung nicht nachhaltig.` };
    const anteil = F >= R.dichte15 ? R.stufen[1] : F >= R.dichte10 ? R.stufen[0] : R.entnahme;
    return { grenze: anteil * H, bejagbar: true, kennungen: ids, text: `Nachhaltig sind höchstens ${Math.round(anteil * 100)} % des Herbstbesatzes.` };
  }
  throw new Error(`Feldhase: unbekannte Regel ${regel}`);
}

/**
 * Niederwild-Treibjagd (Feldhase, Rebhuhn). Rechnet erwartete Strecke und Höchststrecke und kennzeichnet,
 * ob die Jagd nachhaltig ist. Verbietet nichts.
 * @param {object} e
 * @param {number} e.offenland_ha bejagte Offenlandfläche
 * @param {{fruehjahr:number, herbst:number}} e.feldhase Hasen je 100 ha Offenland (z. B. aus niederwildJahr)
 * @param {{paareFruehjahr:number, herbst?:number}} [e.rebhuhn] Paare bzw. Vögel je 100 ha Offenland
 * @param {'wissenschaft'|'hessen'|'niedersachsen'} [e.regel]
 * @param {number} e.schuetzen @param {number} [e.treiber]
 * @param {'streife'|'kessel'} [e.form] @param {number} [e.jagdenImJahr] bisherige auf der Fläche
 * @param {function} [zufall]
 */
export function treibjagdNiederwild(e, zufall = null) {
  pruefeZufall(zufall);
  const N = J.niederwild;
  const A = e.offenland_ha;
  if (!(A > 0)) throw new Error('Treibjagd: Offenland > 0 ha');
  if (!(e.schuetzen >= 0)) throw new Error('Treibjagd: Schützen ≥ 0');
  const regel = e.regel ?? 'wissenschaft';
  const form = e.form ?? 'streife';
  if (!['streife', 'kessel'].includes(form)) throw new Error(`Treibjagd: unbekannte Form ${form}`);
  const hinweise = [];
  const treiber = e.treiber ?? 0;

  let flaeche = A;
  if (form === 'kessel') {
    const kessel = Math.PI * (N.kesselDurchmesserM / 2) ** 2 / 10000;
    flaeche = Math.min(A, kessel);
    if (e.schuetzen + treiber < N.grossTreibenTeilnehmer) hinweise.push(`Ein Kesseltreiben braucht rund ${N.grossTreibenTeilnehmer} Teilnehmer.`);
  }
  if ((e.jagdenImJahr ?? 0) >= N.jagdenJeJahr) hinweise.push(`Üblich ist ${N.jagdenJeJahr} Hasenjagd je Fläche und Jahr.`);

  const grenzeJe100 = feldhaseHoechststrecke(e.feldhase, regel);
  const besatz = e.feldhase.herbst * flaeche / 100;
  const grenzeStueck = grenzeJe100.grenze * flaeche / 100;
  const erwartet = Math.min(besatz, e.schuetzen * N.streckeJeSchuetze * e.feldhase.herbst / N.bezugHerbst);
  const nachhaltig = erwartet <= grenzeStueck + 1e-9;
  const feldhase = {
    besatz,
    flaeche_ha: flaeche,
    hoechstJe100ha: grenzeJe100.grenze,
    hoechstStueck: grenzeStueck,
    bejagbar: grenzeJe100.bejagbar,
    erwartet,
    nachhaltig,
    regel,
    text: nachhaltig ? grenzeJe100.text
      : `${grenzeJe100.text} Mit ${e.schuetzen} Schützen erwartest du rund ${Math.round(erwartet)} Hasen, erlaubt wären ${Math.floor(grenzeStueck)}. Du kannst trotzdem jagen, schwächst aber den Besatz.`,
    kennungen: [...grenzeJe100.kennungen, 'tn-strecke-je-gast', 'tn-he-hase-herbst-2024', 'sa-tn-strecke-dichte'],
  };
  if (zufall) feldhase.gezogen = binomial(Math.round(besatz), besatz > 0 ? erwartet / besatz : 0, zufall);

  let rebhuhn = null;
  if (e.rebhuhn) {
    const R = N.hessen;
    const ok = e.rebhuhn.paareFruehjahr >= R.rebhuhnSchwelle;
    const hoechst = ok && e.rebhuhn.herbst != null ? R.rebhuhnEntnahme * e.rebhuhn.herbst * flaeche / 100 : 0;
    rebhuhn = {
      bejagbar: ok,
      hoechstStueck: hoechst,
      text: ok ? `Du darfst höchstens ${Math.round(R.rebhuhnEntnahme * 100)} % des Herbstbesatzes entnehmen, wenn auch der Herbstzuwachs reicht (nicht geprüft).`
        : `Bei weniger als ${R.rebhuhnSchwelle} Paaren je 100 ha Offenland im Frühjahr ist eine Rebhuhnjagd nicht nachhaltig.`,
      kennungen: ['tn-he-rebhuhn-schwelle-fruehjahr', 'tn-he-rebhuhn-entnahme'],
    };
    hinweise.push('Für Rebhühner gilt in allen Regeln die hessische Schwelle; eine Strecke wird nicht gerechnet.');
  }

  const personal = {
    schuetzen: e.schuetzen,
    treiber,
    frontM: form === 'streife' ? [e.schuetzen * N.streifeAbstandM[0], e.schuetzen * N.streifeAbstandM[1]] : null,
    kennungen: ['tn-streife-schuetzenabstand', 'tn-kessel-durchmesser-start', 'tn-gross-treiben-teilnehmer'],
  };
  hinweise.push('Hunde mit Brauchbarkeit für Niederwild sind Pflicht; die Jagdzeiten prüft das Modul nicht.');
  return { feldhase, rebhuhn, personal, hinweise };
}
