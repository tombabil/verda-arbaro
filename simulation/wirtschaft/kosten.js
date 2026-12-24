// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Kosten: Holzernte nach Verfahren (einschließlich Rücken bis zur Waldstraße), Kultur und Pflege,
// Wege, jährliche Fixkosten. Alle Beträge in EUR; Steuern werden nicht gerechnet (nur Hinweistext).

import { artInfo, summen } from './sortierung.js';

export const VERFAHREN = ['harvester', 'motormanuell', 'seilkran', 'gebirgsharvester', 'pferd'];

const HARVESTER_STUETZSTELLEN = ['0-13', '0-31', '0-47', '0-77', '1-2'];
const alsZahl = (s) => Number(s.replace('-', '.'));

function logLog(x0, y0, x1, y1, x) {
  const t = (Math.log(x) - Math.log(x0)) / (Math.log(x1) - Math.log(x0));
  return Math.exp(Math.log(y0) + t * (Math.log(y1) - Math.log(y0)));
}

/** Log-log-Interpolation; außerhalb der Stützstellen Fortsetzung des Rand-Abschnitts. */
function interpoliereLogLog(punkte, x) {
  const n = punkte.length;
  if (x <= punkte[0][0]) return logLog(...punkte[0], ...punkte[1], x);
  if (x >= punkte[n - 1][0]) return logLog(...punkte[n - 2], ...punkte[n - 1], x);
  for (let i = 0; i < n - 1; i++) {
    const [x0, y0] = punkte[i];
    const [x1, y1] = punkte[i + 1];
    if (x >= x0 && x <= x1) return logLog(x0, y0, x1, y1, x);
  }
  return punkte[n - 1][1];
}

function stuetzstellen(zahlen, prefix) {
  return HARVESTER_STUETZSTELLEN.map((s) => [alsZahl(s), zahlen.wert(`${prefix}${s}`)]);
}

/**
 * Lohnkosten je Maschinenarbeitsstunde (einschließlich Umsetzen) der Leistungstafel 2011, getrennt nach Maschine.
 * Harvester: wm-hf-lohnkosten-je-mas-2011 (Lohn mit Lohnnebenkosten 40,30 + Umsetzen 6,05 = 46,35 €/MAS).
 * Tragschlepper: hk-hf-lohnkosten-je-mas-tragschlepper-2011 (34,10 + 5,12 = 39,22 €/MAS; Stand 6, bis Stand 5 als
 * Spielannahme sa-hf-lohnkosten-tragschlepper geführt).
 * @param {'harvester'|'forwarder'} maschine
 */
export function lohnkostenJeMas(zahlen, maschine) {
  if (maschine === 'harvester') return zahlen.wert('wm-hf-lohnkosten-je-mas-2011');
  if (maschine === 'forwarder') return zahlen.wert('hk-hf-lohnkosten-je-mas-tragschlepper-2011');
  throw new Error(`Wirtschaftsmodul: unbekannte Maschine „${maschine}“ (erlaubt: harvester, forwarder).`);
}

/** Log-log-Interpolation; außerhalb der Stützstellen der Randwert. */
function begrenztLogLog(punkte, x) {
  return interpoliereLogLog(punkte, Math.min(punkte[punkte.length - 1][0], Math.max(punkte[0][0], x)));
}

/**
 * Maschinenarbeitsstunden je Fm von Harvester oder Forwarder nach Stückmasse (Vfm), sa-maschinenleistung: im schwachen
 * Holz die Leistungstafel Bayern 2011, darüber deutsche Erhebungen (Tagesaufschriebe, Metaanalyse).
 * @param {'harvester'|'forwarder'} maschine
 */
export function maschinenzeit(zahlen, maschine, stueckmasse) {
  const a = zahlen.eintrag('sa-maschinenleistung').wert;
  if (!a[`${maschine}_tafel`]) throw new Error(`Wirtschaftsmodul: unbekannte Maschine „${maschine}“ (erlaubt: harvester, forwarder).`);
  const jeVfm = zahlen.wert('wm-efm-vfm-verhaeltnis');
  const punkte = a[`${maschine}_tafel`].map((s) => [alsZahl(s), 1 / zahlen.wert(`ve-hf-leistung-${maschine}-sv-${s}`)]);
  for (const s of a[`${maschine}_erhebung`]) {
    const bhd = a.bhd_zu_efm[s];
    const h = maschine === 'forwarder'
      ? zahlen.wert(`nh-forwarder-mas-je-efm-bhd-${bhd}-metaanalyse`)
      : (zahlen.wert(`nh-harvester-mas-je-fm-tagesaufschriebe-${s}fm`) + zahlen.wert(`nh-harvester-mas-je-efm-fichte-bhd-${bhd}-metaanalyse`)) / 2;
    punkte.push([a.erhebung_efm[s] / jeVfm, h]);
  }
  return begrenztLogLog(punkte, stueckmasse);
}

/** Arbeitsstunden je Fm für motormanuelles Fällen und Aufarbeiten nach Stückmasse (Vfm), sa-motormanuell-zeitkosten. */
export function motormanuellzeit(zahlen, art, stueckmasse) {
  const { efm } = zahlen.eintrag('sa-motormanuell-zeitkosten').wert;
  const gruppe = artInfo(zahlen, art).gruppe === 'nadel' ? 'nadelholz' : 'laubholz';
  const punkte = Object.entries(efm).map(([s, m]) => [m, zahlen.wert(`nh-motormanuell-h-je-efm-${gruppe}-${s}efm`)]);
  return begrenztLogLog(punkte, stueckmasse * zahlen.wert('wm-efm-vfm-verhaeltnis'));
}

/** Schlepperstunden je Fm nach BHD (Forstspezialschlepper, Bayern 1998), Leistung linear zwischen den Stützstellen. */
export function schlepperzeit(zahlen, bhd) {
  const p = [15, 20, 25, 30, 35].map((d) => [d, zahlen.wert(`ve-mm-leistung-schlepper-bhd-${d}`)]);
  const x = Math.min(35, Math.max(15, bhd));
  const i = Math.max(1, p.findIndex(([d]) => x <= d));
  const [[x0, y0], [x1, y1]] = [p[i - 1], p[i]];
  return 1 / (y0 + ((x - x0) / (x1 - x0)) * (y1 - y0));
}

/** Motormanuelle Ernte aus Arbeitszeit × Lohn und Schlepperzeit × Satz in €/Fm (sa-motormanuell-zeitkosten). */
export function motormanuellZeitkosten(zahlen, { art, bhd, stueckmasse }) {
  const a = zahlen.eintrag('sa-motormanuell-zeitkosten').wert;
  const schlepper = zahlen.wert('hk-cremer-stundensatz-forstspezialschlepper-2008') * zahlen.wert(a.schlepper_index);
  return motormanuellzeit(zahlen, art, stueckmasse) * zahlen.wert('hk-lwf-gesamtlohnkosten-koerperschaftswald-bayern-2024') + schlepperzeit(zahlen, bhd) * schlepper;
}

/** Erntekosten einschließlich Rücken nach BHD, Ansätze der Niedersächsischen Landesforsten 2026 (Fichte ab 10, Buche ab 20 cm). */
export function erntekostenNiedersachsen(zahlen, art, bhd) {
  const nadel = artInfo(zahlen, art).gruppe === 'nadel';
  const p = (nadel ? [10, 20, 30, 40, 50] : [20, 30, 40, 50]).map((d) => [d, zahlen.wert(`nh-erntekosten-nds-${nadel ? 'fichte' : 'buche'}-bhd-${d}`)]);
  const x = Math.min(50, Math.max(p[0][0], bhd));
  const i = Math.max(1, p.findIndex(([d]) => x <= d));
  const [[x0, y0], [x1, y1]] = [p[i - 1], p[i]];
  return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
}

/** Kostenstand der Erntekosten des Moduls (Stand 6): alle Sätze, soweit belegt, auf 2023. */
export const KOSTENSTAND = 2023;

/**
 * Kostenindex je FVA-Satz (Stand 6): Kennung des belegten Kostenindex der Wissensbasis, der den Satz vom Kostenstand
 * seiner Referenzstudie auf KOSTENSTAND bringt (hk-kostenindex-holzernte-*, gewichtet nach dem Personalkostenanteil
 * des Verfahrens laut FVA-Matrix). Der motormanuelle Index gilt laut Kennzahl auch für Schwachholz.
 */
export const KOSTENINDEX = {
  'erntekosten-fva-motormanuell-nadelholz': 'hk-kostenindex-holzernte-motormanuell-2004-2023',
  'erntekosten-fva-motormanuell-laubholz': 'hk-kostenindex-holzernte-motormanuell-2004-2023',
  'erntekosten-fva-motormanuell-schwachholz': 'hk-kostenindex-holzernte-motormanuell-2004-2023',
  'erntekosten-fva-koenigsbronner-harvester': 'hk-kostenindex-holzernte-koenigsbronner-2007-2023',
  've-fva-kosten-hangvollernter': 'hk-kostenindex-holzernte-hangvollernter-2008-2023',
  'erntekosten-fva-starkholz-hang-motormanuell': 'hk-kostenindex-holzernte-starkholz-hang-2012-2023',
  'erntekosten-fva-harvester-mittelblock': 'hk-kostenindex-holzernte-mittelblock-2016-2023',
};

/** Bezugsjahr einer Kennzahl als Zahl (Fehler, wenn keines angegeben ist). */
function bezugsjahr(zahlen, kennung) {
  const j = Number(zahlen.eintrag(kennung).bezugsjahr);
  if (!Number.isFinite(j)) throw new Error(`Wirtschaftsmodul: Kennzahl „${kennung}“ hat kein Bezugsjahr; Kostenstand nicht umrechenbar.`);
  return j;
}

/**
 * Kostenstand eines FVA-Satzes (Stand 6): Faktor vom Kostenstand der Referenzstudie (Bezugsjahr der Kennzahl) auf
 * KOSTENSTAND aus dem belegten Kostenindex (KOSTENINDEX). Prüft, dass der Index genau vom Bezugsjahr des Satzes auf
 * KOSTENSTAND führt. Bis Stand 5: Spielannahme sa-fva-kostenstand (1,102^((2023 − Bezugsjahr)/12)).
 * @returns {{ faktor: number, spanne: [number, number], bezugsjahr: number, zieljahr: number, index: string }}
 */
export function fvaKostenstand(zahlen, kennung) {
  const index = KOSTENINDEX[kennung];
  if (!index) throw new Error(`Wirtschaftsmodul: kein Kostenindex für „${kennung}“ hinterlegt.`);
  const jahr = bezugsjahr(zahlen, kennung);
  const m = /-(\d{4})-(\d{4})$/.exec(index);
  if (!m || Number(m[1]) !== jahr || Number(m[2]) !== KOSTENSTAND || bezugsjahr(zahlen, index) !== KOSTENSTAND) {
    throw new Error(`Wirtschaftsmodul: Kostenindex „${index}“ passt nicht zum Kostenstand ${jahr} von „${kennung}“ (Ziel ${KOSTENSTAND}).`);
  }
  return { faktor: zahlen.wert(index), spanne: zahlen.spanne(index), bezugsjahr: jahr, zieljahr: KOSTENSTAND, index };
}

/** FVA-Kostensatz in €/Fm auf dem Kostenstand 2023 (Mitte des Kostenindex). */
export function fvaSatz(zahlen, kennung) {
  return zahlen.wert(kennung) * fvaKostenstand(zahlen, kennung).faktor;
}

/** FVA-Kostensatz in €/Fm auf dem Kostenstand 2023, Spanne des Kostenindex. */
export function fvaSatzSpanne(zahlen, kennung) {
  const w = zahlen.wert(kennung);
  const [lo, hi] = fvaKostenstand(zahlen, kennung).spanne;
  return [w * lo, w * hi];
}

/**
 * Preisanpassung der Harvester-/Forwarderkosten vom Preisstand 2011 auf 2023 (sa-harvester-preisanpassung, Stand 6):
 *   Untergrenze (Marktbeleg) = Mitte von Dienstleistungssatz Harvester 2023 ÷ Satz 2011 mit bzw. ohne
 *     Unternehmergewinn (Satz 2011 = Maschinenkosten + Lohnkosten des Harvesters); bis Stand 5 der Faktor selbst;
 *   Obergrenze = Kostenindex 2011 → 2023 bei gleicher Leistung (Spielannahme, Wert aus dem Eintrag
 *     oekonomie/holzerntekosten-heute.md; keine Kennzahl);
 *   Faktor = Mitte beider Grenzen.
 * @returns {{ faktor: number, spanne: [number, number], markt: [number, number] }}
 */
export function harvesterPreisanpassung(zahlen) {
  const a = zahlen.eintrag('sa-harvester-preisanpassung').wert;
  const heute = zahlen.wert('wm-hf-dienstleistungssatz-harvester-2023');
  const satz2011 = zahlen.wert('ve-hf-maschinenkosten-harvester') + lohnkostenJeMas(zahlen, 'harvester');
  const zuschlag = zahlen.wert('ve-hf-unternehmerzuschlag') / 100;
  const markt = [heute / (satz2011 * (1 + zuschlag)), heute / satz2011];
  const spanne = [(markt[0] + markt[1]) / 2, a.obergrenze_index_2011_2023];
  return { faktor: (spanne[0] + spanne[1]) / 2, spanne, markt };
}

/**
 * Harvester mit Forwarder: Kosten je Fm nach Stückvolumen (Bayern, Leistungstafel 2011), log-log
 * interpoliert, zuzüglich Unternehmergewinn, auf den Kostenstand 2023 angepasst.
 *   kosten = Gesamtkosten(Stückvolumen) · (1 + Unternehmerzuschlag) · Preisanpassung
 * Geltungsbereich der Tafel 0,13–1,2 Fm (sa-harvester-geltungsbereich):
 *   - Schwachholz: Tafel (unter 0,13 Fm log-log fortgesetzt), höchstens der Satz für motormanuelles Schwachholz;
 *     das gilt auch innerhalb der Tafel, wo der Harvester teurer wäre (Verfahrenswahl nach Kosten);
 *   - schwaches Holz bis rund 0,43 Fm: höchstens der Unternehmerpreis nach sa-harvester-schwachholz (marktpreisSchwachholz);
 *   - über 1,2 Fm: kombiniertes Starkholzverfahren (Königsbronner Verfahren) statt Randwert; derselbe Satz ist im
 *     Bereich der Tafel die Untergrenze, weil deren Leistung im Starkholz zu hoch ist (sa-harvester-untergrenze).
 * Beide Ersatzsätze sind FVA-Werte auf dem Kostenstand 2023 (fvaSatz). `spanne`: dieselbe Rechnung mit den
 * Grenzen der Preisanpassung und der Kostenindizes; unten ohne die Untergrenze, oben mindestens
 * Maschinenzeiten der Erhebungen × Sätze (maschinenzeit).
 */
export function harvesterkosten(zahlen, stueckmasse) {
  const markt = marktpreisSchwachholz(zahlen, stueckmasse);
  zahlen.eintrag('sa-stueckmasse-vfm');
  zahlen.eintrag('sa-harvester-geltungsbereich');
  zahlen.eintrag('sa-harvester-untergrenze');
  const punkte = stuetzstellen(zahlen, 'wm-hf-gesamtkosten-sv-');
  const zuschlag = zahlen.wert('ve-hf-unternehmerzuschlag') / 100;
  const pa = harvesterPreisanpassung(zahlen);
  const { faktor } = pa;
  const lo = punkte[0][0];
  const hi = punkte[punkte.length - 1][0];
  const ausserhalb = stueckmasse < lo || stueckmasse > hi;
  const kb = 'erntekosten-fva-koenigsbronner-harvester';
  const sh = 'erntekosten-fva-motormanuell-schwachholz';
  // i = 0 untere Grenze, 1 Mitte, 2 obere Grenze
  const rechne = (i) => {
    const f = i === 1 ? faktor : pa.spanne[i / 2];
    const fva = (k) => (i === 1 ? fvaSatz(zahlen, k) : fvaSatzSpanne(zahlen, k)[i / 2]);
    // Obere Grenze: Maschinenzeiten der Erhebungen × Systemkosten 2011 × Unternehmergewinn × Preisanpassung.
    const zeitkosten = () => (1 + zuschlag) * faktor * ['harvester', 'forwarder']
      .reduce((s, m) => s + maschinenzeit(zahlen, m, stueckmasse) * (zahlen.wert(`ve-hf-maschinenkosten-${m}`) + lohnkostenJeMas(zahlen, m)), 0);
    if (stueckmasse > hi) return { satz: i === 2 ? Math.max(fva(kb), zeitkosten()) : fva(kb), verfahren: 'kombiniert-starkholz' };
    const harv = interpoliereLogLog(punkte, stueckmasse) * (1 + zuschlag) * f;
    // Schwachholz: Wird der Harvester teurer als motormanuelle Schwachholzernte, gilt diese (Verfahrenswahl nach Kosten).
    const mm = fva(sh);
    if (harv > mm) return { satz: mm, verfahren: 'motormanuell-schwachholz' };
    if (i === 1 && harv < fva(kb)) return { satz: fva(kb), verfahren: 'harvester-untergrenze' };
    if (i === 2) return { satz: Math.min(mm, Math.max(harv, fva(kb), zeitkosten())), verfahren: 'harvester' };
    return { satz: harv, verfahren: stueckmasse < lo ? 'harvester-fortgesetzt' : 'harvester' };
  };
  const mitte = rechne(1);
  const spanne = [rechne(0).satz, rechne(2).satz];
  const rest = { ausserhalb, preisanpassung: faktor, kostenstand: KOSTENSTAND };
  if (markt.satz >= mitte.satz) return { ...mitte, ...rest, spanne };
  return { satz: markt.satz, verfahren: 'harvester-marktpreis', ...rest, spanne: markt.spanne.map((s, i) => Math.min(s, spanne[i])) };
}

/**
 * Unternehmerpreis für Harvester und Forwarder in schwachem Holz (sa-harvester-schwachholz), €/Fm mit Rücken: ab der
 * Stückmasse einer Fichte von 20 cm BHD ein fester Satz, darunter steigend wie die niedersächsischen Ansätze zwischen
 * 10 und 20 cm (log-log über der Stückmasse).
 */
export function marktpreisSchwachholz(zahlen, stueckmasse) {
  const a = zahlen.eintrag('sa-harvester-schwachholz').wert;
  const verhaeltnis = zahlen.wert('nh-erntekosten-nds-fichte-bhd-10') / zahlen.wert('nh-erntekosten-nds-fichte-bhd-20');
  const hoch = Math.log(verhaeltnis) / Math.log(a.stueckmasse_bhd_20 / a.stueckmasse_bhd_10);
  const form = Math.max(1, (a.stueckmasse_bhd_20 / stueckmasse) ** hoch);
  return { satz: a.satz * form, spanne: a.spanne.map((s) => s * form) };
}

/**
 * Anteil des Rückens (Forwarder) an den Harvester-/Forwarderkosten bei gegebenem Stückvolumen (maschinenzeit).
 * Lohnkosten je Maschine getrennt (Harvester 46,35, Tragschlepper 39,22 €/MAS).
 */
export function rueckeanteil(zahlen, stueckmasse) {
  const kH = (zahlen.wert('ve-hf-maschinenkosten-harvester') + lohnkostenJeMas(zahlen, 'harvester')) * maschinenzeit(zahlen, 'harvester', stueckmasse);
  const kF = (zahlen.wert('ve-hf-maschinenkosten-forwarder') + lohnkostenJeMas(zahlen, 'forwarder')) * maschinenzeit(zahlen, 'forwarder', stueckmasse);
  return kF / (kH + kF);
}

/**
 * Mehrkosten des Rückens je 100 m mittlerer Rückeentfernung über der Bezugsentfernung (Stand 6,
 * sa-erntekosten-zuschlaege) als Anteil der Rückekosten, nach Geländeklasse der Hangneigung:
 *   eben (bis klassen_hangneigung_prozent.eben_bis): Kennzahl hk-rueck-forwarder-mehrkosten-je-100m-ebene (4 %, 3,5–5 %);
 *   befahrbarer Hang (bis hang_bis): hang_mehr_je_100m_prozent (10 %, Eintragstext);
 *   steil (darüber): steil_mehr_je_100m_prozent (20 %, Eintragstext; Obergrenze Kennzahl
 *   hk-rueck-forwarder-mehrzeit-je-100m-steil-2007, 22 % Mehrzeit).
 * @returns {{ anteil: number, spanne: [number, number], klasse: string }}
 */
export function rueckeMehrkostenJe100m(zahlen, hangneigung = 0) {
  const a = zahlen.eintrag('sa-erntekosten-zuschlaege').wert;
  const k = a.klassen_hangneigung_prozent;
  if (hangneigung <= k.eben_bis) {
    const id = 'hk-rueck-forwarder-mehrkosten-je-100m-ebene';
    const [lo, hi] = zahlen.spanne(id);
    return { anteil: zahlen.wert(id) / 100, spanne: [lo / 100, hi / 100], klasse: 'eben' };
  }
  if (hangneigung <= k.hang_bis) {
    const p = a.hang_mehr_je_100m_prozent / 100;
    return { anteil: p, spanne: [p, p], klasse: 'hang' };
  }
  const p = a.steil_mehr_je_100m_prozent / 100;
  return { anteil: p, spanne: [p, zahlen.wert('hk-rueck-forwarder-mehrzeit-je-100m-steil-2007') / 100], klasse: 'steil' };
}

/**
 * Zuschläge für Gelände (sa-erntekosten-zuschlaege): Hang über der Grenze für Rückegassen bis zur Grenze der
 * Radmaschinen (Differenz Hangvollernter − Harvester im Mittelblock bzw. Starkholz am Hang − motormanuell nach FVA,
 * beide Werte jeder Differenz zuerst mit ihrem Kostenindex auf den Kostenstand 2023 gebracht) und Rückeentfernung über
 * der Bezugsentfernung der Leistungstafel (rueckeMehrkostenJe100m).
 * @returns {{ betrag: number, faktor: number, teile: string[] }} additiv €/Fm und Faktor auf den Satz
 */
export function erntezuschlaege(zahlen, verfahren, { art, stueckmasse }, gelaende = {}) {
  const teile = [];
  let betrag = 0;
  let faktor = 1;
  const neigung = gelaende.hangneigung ?? 0;
  if (['harvester', 'motormanuell'].includes(verfahren) && neigung > zahlen.spanne('ve-fe-gassen-hangneigung-max')[1]) {
    zahlen.eintrag('sa-erntekosten-zuschlaege');
    const z = verfahren === 'harvester'
      ? fvaSatz(zahlen, 've-fva-kosten-hangvollernter') - fvaSatz(zahlen, 'erntekosten-fva-harvester-mittelblock')
      : fvaSatz(zahlen, 'erntekosten-fva-starkholz-hang-motormanuell') - fvaSatz(zahlen, artInfo(zahlen, art).gruppe === 'nadel' ? 'erntekosten-fva-motormanuell-nadelholz' : 'erntekosten-fva-motormanuell-laubholz');
    betrag += z;
    teile.push(`Hang ${neigung} %: +${z.toFixed(2)} €/Fm`);
  }
  const entfernung = gelaende.rueckeentfernung ?? null;
  if (entfernung != null && ['harvester', 'motormanuell'].includes(verfahren)) {
    const a = zahlen.eintrag('sa-erntekosten-zuschlaege').wert;
    const ueber = Math.max(0, entfernung - a.bezugsentfernung_m);
    if (ueber > 0) {
      const r = rueckeMehrkostenJe100m(zahlen, neigung);
      const f = 1 + rueckeanteil(zahlen, stueckmasse) * r.anteil * (ueber / 100);
      faktor *= f;
      teile.push(`Rückeentfernung ${entfernung} m (${r.klasse}): ×${f.toFixed(3)}`);
    }
  }
  return { betrag, faktor, teile };
}

/** Verfahren nach Gelände und Baumart (Spielannahme sa-verfahrenswahl). */
export function waehleVerfahren(zahlen, art, gelaende = {}) {
  zahlen.eintrag('sa-verfahrenswahl');
  const neigung = gelaende.hangneigung ?? 0;
  if (neigung > zahlen.wert('ve-seil-einsatz-hangneigung')) return 'seilkran';
  if (neigung > zahlen.spanne('ve-hang-grenze-radmaschinen')[1]) return 'gebirgsharvester';
  return artInfo(zahlen, art).gruppe === 'nadel' ? 'harvester' : 'motormanuell';
}

/** Prüft, ob ein Verfahren im Gelände zulässig ist; gibt Warnungen zurück. */
export function pruefeVerfahren(zahlen, verfahren, gelaende = {}, bhd = null) {
  const w = [];
  const neigung = gelaende.hangneigung ?? 0;
  const radGrenze = zahlen.spanne('ve-hang-grenze-radmaschinen')[1];
  if (['harvester', 'motormanuell', 'pferd'].includes(verfahren) && neigung > radGrenze) {
    w.push(`${verfahren}: Hangneigung ${neigung} % über der Grenze für Radmaschinen (${radGrenze} %)`);
  }
  if (verfahren === 'pferd' && bhd != null && bhd > zahlen.wert('ve-pferd-grenze-bhd')) {
    w.push(`pferd: BHD ${bhd} cm über der Dauerbelastungsgrenze beim Vorrücken (${zahlen.wert('ve-pferd-grenze-bhd')} cm)`);
  }
  return w;
}

/**
 * Kostensatz EUR je Fm (verkaufte Menge) für einen Baum. Mit `spanne` (untere, obere Grenze der Eingangswerte, Zuschläge
 * mit ihrer Mitte) und `kostenstand` (Jahr des Kostenstands; Gebirgsharvester 2025, siehe README).
 */
export function erntekostensatz(zahlen, verfahren, baum, gelaende = null) {
  // Am Hang über der Gassengrenze gilt motormanuell der belegte Hangsatz; die Zeitrechnung (ebene Lagen) senkt ihn nicht.
  const hang = (gelaende?.hangneigung ?? 0) > zahlen.spanne('ve-fe-gassen-hangneigung-max')[1];
  const grund = grundsatz(zahlen, verfahren, baum, hang);
  if (!gelaende) return grund;
  const z = erntezuschlaege(zahlen, verfahren, baum, gelaende);
  if (!z.teile.length) return grund;
  return { ...grund, satz: (grund.satz + z.betrag) * z.faktor, spanne: grund.spanne.map((s) => (s + z.betrag) * z.faktor), zuschlaege: z.teile };
}

function grundsatz(zahlen, verfahren, { art, bhd, stueckmasse }, hang = false) {
  switch (verfahren) {
    case 'harvester':
      return { ...harvesterkosten(zahlen, stueckmasse), kennung: 've-hf-*' };
    case 'motormanuell': {
      // FVA-Sätze mit Kostenstand 2004, mit dem Kostenindex motormanuell auf 2023 gebracht; ab der Schwachholzgrenze
      // höchstens Arbeitszeit × Lohn + Rücken nach Stückmasse (sa-motormanuell-zeitkosten).
      const nadel = artInfo(zahlen, art).gruppe === 'nadel';
      const schwach = bhd < zahlen.wert('sa-motormanuell-schwachholz-bhd');
      const id = schwach ? 'erntekosten-fva-motormanuell-schwachholz' : nadel ? 'erntekosten-fva-motormanuell-nadelholz' : 'erntekosten-fva-motormanuell-laubholz';
      const satz = fvaSatz(zahlen, id);
      const spanne = fvaSatzSpanne(zahlen, id);
      const fest = { satz, spanne, kostenstand: KOSTENSTAND, kennung: id };
      if (schwach || hang || !(stueckmasse > 0)) return fest;
      const zeit = motormanuellZeitkosten(zahlen, { art, bhd, stueckmasse });
      const wahl = Math.min(satz, zeit);
      const unten = Math.min(wahl, spanne[0], nadel ? zeit : erntekostenNiedersachsen(zahlen, art, bhd));
      return { ...fest, satz: wahl, spanne: [unten, Math.max(spanne[1], zeit)], kennung: zeit < satz ? 'sa-motormanuell-zeitkosten' : id };
    }
    case 'seilkran': {
      const id = 'pk-erntekosten-th-seilkran-gebirgsharvester-2023-mittel';
      return { satz: zahlen.wert(id), spanne: zahlen.spanne(id), kostenstand: bezugsjahr(zahlen, id), kennung: id };
    }
    case 'gebirgsharvester': {
      // Kostenstand 2025 (Thüringer Vergabe); ein Index 2023 → 2025 für Gebirgsharvester ist nicht belegt.
      const id = 'pk-erntekosten-th-gebirgsharvester-2025';
      return { satz: zahlen.wert(id), spanne: zahlen.spanne(id), kostenstand: bezugsjahr(zahlen, id), kennung: id };
    }
    case 'pferd': {
      // Stand 6: 36 €/Efm (2022) fortgeschrieben auf 39 €/Efm (2023) nach dem Eintrag holzerntekosten-heute (sa-pferd-kostenstand).
      const a = zahlen.eintrag('sa-pferd-kostenstand');
      return {
        satz: a.wert,
        spanne: [zahlen.wert('th-pferd-gesamtverfahren-runkel'), zahlen.wert('th-pferd-mittelblock-brieger')],
        kostenstand: a.kostenstand,
        kennung: 'sa-pferd-kostenstand',
      };
    }
    default:
      throw new Error(`Wirtschaftsmodul: unbekanntes Ernteverfahren „${verfahren}“ (erlaubt: ${VERFAHREN.join(', ')}).`);
  }
}

/**
 * Erntekosten für sortierte Bäume (Ergebnisse von sortiereBaum). `spanne`: Summe mit den unteren bzw. oberen Grenzen
 * der Kostensätze (Empfindlichkeit), Kostenstand 2023 (Gebirgsharvester 2025).
 * @param {object[]} sortiert
 * @param {{ zahlen, verfahren?: string, gelaende?: object, kostenFaktor?: number, kostenFaktorJe?: (e) => number }} o
 *   kostenFaktorJe: zusätzlicher Faktor je sortiertem Baum (Zusatzmodul Kalamität)
 */
export function erntekosten(sortiert, { zahlen, verfahren = null, gelaende = {}, kostenFaktor = 1, kostenFaktorJe = null }) {
  let summe = 0;
  let menge = 0;
  const spanne = [0, 0];
  const warnungen = new Set();
  const jeVerfahren = {};
  for (const e of sortiert) {
    const v = verfahren || waehleVerfahren(zahlen, e.art, gelaende);
    for (const w of pruefeVerfahren(zahlen, v, gelaende, e.bhd)) warnungen.add(w);
    const s = erntekostensatz(zahlen, v, e, gelaende);
    if (s.ausserhalb) warnungen.add(`harvester: Stückmasse außerhalb der Leistungstafel (0,13–1,2 Vfm), gerechnet als ${s.verfahren}`);
    const vk = summen(e).verkauf;
    const kf = kostenFaktorJe ? kostenFaktor * kostenFaktorJe(e) : kostenFaktor;
    const betrag = vk * s.satz * kf;
    summe += betrag;
    spanne[0] += vk * s.spanne[0] * kf;
    spanne[1] += vk * s.spanne[1] * kf;
    menge += vk;
    jeVerfahren[v] = (jeVerfahren[v] || 0) + betrag;
  }
  return { summe, menge, jeFm: menge > 0 ? summe / menge : 0, spanne, jeVerfahren, warnungen: [...warnungen] };
}

/** Holzverkauf über die Landesforstanstalt: Kostenbeitrag als Anteil am Nettoerlös (Satz von außen). */
export function vermarktungskosten(zahlen, nettoerloes, satzProzent) {
  const [lo, hi] = zahlen.spanne('alltag-holzverkauf-provision');
  if (satzProzent < lo || satzProzent > hi) throw new Error(`Wirtschaftsmodul: Provisionssatz ${satzProzent} % außerhalb der belegten Spanne ${lo}–${hi} %.`);
  return (nettoerloes * satzProzent) / 100;
}

// ---------------------------------------------------------------- Kultur, Pflege, Wege

const PFLANZGRUPPE = {
  eiche: 'eiche',
  buche: 'buche',
  alh: 'buche',
  aln: 'buche',
  tanne: 'tanne',
  douglasie: 'douglasie-laerche',
  laerche: 'douglasie-laerche',
  kiefer: 'kiefer',
  fichte: 'fichte',
};

const SAATGUT = { eiche: 'pk-saatgut-th-traubeneiche-2022', alh: 'pk-saatgut-th-bergahorn-2022', douglasie: 'pk-saatgut-th-douglasie-2022', laerche: 'pk-saatgut-th-laerche-2022' };

/** Zaunlänge in lfm zu einer quadratischen Fläche (Spielannahme sa-zaun-quadratische-flaeche). */
export function zaunlaenge(zahlen, flaecheHa) {
  zahlen.eintrag('sa-zaun-quadratische-flaeche');
  return 4 * Math.sqrt(flaecheHa * 10000);
}

/**
 * Kostensätze für Wildschutz (Stand 7), je mit Spanne und Preisstand der Quelle:
 *   zaun: Vollkosten je lfm = Bau + Rückbau (sa-zaun-kosten), ohne Rückbau mit { abbau: false };
 *   zaunabbau: Rückbau je lfm;
 *   einzelschutz: je Pflanze Material (kunststoff | holz) + Aufbau + Abbau (sa-einzelschutz-kosten), ohne Abbau mit { abbau: false };
 *   hordengatter: je lfm (sa-hordengatter-kosten).
 * @returns {{ satz: number, spanne: [number, number], einheit: string, preisstand: number[], kennungen: string[] }}
 */
export function schutzkostensatz(zahlen, art, { material = 'kunststoff', abbau = true, rotwild = false } = {}) {
  const w = (id) => zahlen.wert(id);
  const jahr = (id) => Number(zahlen.eintrag(id).bezugsjahr);
  switch (art) {
    case 'zaun': {
      zahlen.eintrag('sa-zaun-kosten');
      const ids = abbau ? ['vb-sm-zaun-graf', 'vb-sm-zaun-rueckbau-graf'] : ['vb-sm-zaun-graf'];
      const satz = ids.reduce((s, id) => s + w(id), 0);
      // Untergrenze: einfacher Scherenzaun für 1 ha (400 lfm, quadratisch), Obergrenze: LWF-Gesamtkosten über fünf Jahre.
      const lo = w('vb-sm-zaun-scherenzaun-gesamt-by') / zaunlaenge(zahlen, 1);
      const hi = w('vb-sm-zaun-kosten-gesamt-lwf');
      const roh = abbau ? [lo, hi] : [lo, hi - w('vb-sm-zaun-kosten-abbau-lwf')];
      const spanne = [Math.min(roh[0], satz), Math.max(roh[1], satz)];
      const kennungen = [...ids, 'vb-sm-zaun-scherenzaun-gesamt-by', 'vb-sm-zaun-kosten-gesamt-lwf', ...(abbau ? [] : ['vb-sm-zaun-kosten-abbau-lwf'])];
      if (rotwild) {
        // Verzahnung 22.12.2026: rotwildsicherer Zaun als eigene Stufe = Rehwildsatz × Kostenverhältnis Rot- zu Rehwildzaun
        // (nl-zaun-rot-zu-reh-faktor 1,9, Spanne 1,4–2,5; Schätzung aus Förder- und Kostensätzen), also rund 19 €/lfm (14–25).
        const id = 'nl-zaun-rot-zu-reh-faktor';
        const [f0, f1] = zahlen.spanne(id);
        return { satz: satz * w(id), spanne: [satz * f0, satz * f1], einheit: '€/lfm', preisstand: [jahr(ids[0]), jahr(id)], kennungen: [...ids, id], schaetzung: true };
      }
      return { satz, spanne, einheit: '€/lfm', preisstand: [jahr(ids[0])], kennungen };
    }
    case 'zaunabbau': {
      zahlen.eintrag('sa-zaun-kosten');
      const id = 'vb-sm-zaun-rueckbau-graf';
      const werte = [w(id), w('vb-sm-zaun-kosten-abbau-lwf')];
      return { satz: w(id), spanne: [Math.min(...werte), Math.max(...werte)], einheit: '€/lfm', preisstand: [jahr(id)], kennungen: [id, 'vb-sm-zaun-kosten-abbau-lwf'] };
    }
    case 'einzelschutz': {
      zahlen.eintrag('sa-einzelschutz-kosten');
      const mat = { kunststoff: 'vb-sm-huelle-ventex-mit-stab', holz: 'vb-sm-wuchshuelle-preis-holz-2021' }[material];
      if (!mat) throw new Error(`Wirtschaftsmodul: unbekanntes Material für Einzelschutz „${material}“ (erlaubt: kunststoff, holz).`);
      const ids = [mat, 'vb-sm-huelle-aufbau', ...(abbau ? ['vb-sm-huelle-abbau-entsorgung'] : [])];
      const satz = ids.reduce((s, id) => s + w(id), 0);
      const lo = w('vb-sm-huelle-gesamt-graf') + (abbau ? w('vb-sm-huelle-rueckbau-graf') : 0);
      const hi = w('vb-sm-wuchshilfe-kosten-gesamt-lwf');
      return {
        satz,
        spanne: [Math.min(lo, satz), Math.max(hi, satz)],
        einheit: '€/Stück',
        preisstand: [...new Set(ids.map(jahr))],
        kennungen: [...ids, 'vb-sm-huelle-gesamt-graf', ...(abbau ? ['vb-sm-huelle-rueckbau-graf'] : []), 'vb-sm-wuchshilfe-kosten-gesamt-lwf'],
      };
    }
    case 'hordengatter': {
      zahlen.eintrag('sa-hordengatter-kosten');
      const id = 'vb-sm-hordengatter-fva';
      return { satz: w(id), spanne: [w('vb-sm-hordengatter-kosten'), w(id)], einheit: '€/lfm', preisstand: [jahr(id)], kennungen: [id, 'vb-sm-hordengatter-kosten'] };
    }
    default:
      throw new Error(`Wirtschaftsmodul: kein Schutzkostensatz für „${art}“.`);
  }
}

/**
 * Kosten einer Kultur-, Pflege- oder Wegemaßnahme.
 * @param {object} m z. B. { art: 'pflanzung', baumart: 'buche', stueck: 2000, wurzel: 'wurzelnackt' }
 * @returns {{ betrag: number, gruppe: string, kennungen: string[], mengen: object }}
 */
export function massnahmenkosten(zahlen, m) {
  const r = (betrag, gruppe, kennungen, mengen = {}) => ({ massnahme: m.art, betrag, gruppe, kennungen, mengen });
  switch (m.art) {
    case 'pflanzung': {
      zahlen.eintrag('sa-pflanzkosten-ersatz-sachsen');
      const g = PFLANZGRUPPE[m.baumart];
      if (!g) throw new Error(`Wirtschaftsmodul: keine Pflanzkosten für „${m.baumart}“.`);
      const wurzel = m.wurzel || 'wurzelnackt';
      const id = g === 'fichte' ? 'pk-foerderung-sn-pflanze-fichte-wurzelnackt-erstaufforstung' : `pk-foerderung-sn-pflanze-${g}-${wurzel}`;
      return r(m.stueck * zahlen.wert(id), 'kultur', [id], { stueck: m.stueck });
    }
    case 'saat': {
      const id = SAATGUT[m.baumart];
      if (!id && m.kg == null && m.flaeche > 0) {
        // Verzahnung 22.12.2026: Saat ohne belegten Saatgutpreis (z. B. Buche): nur das Ausbringen über die Förderpauschale
        // (sa-pauschale-als-kosten), das Saatgut fehlt in der Buchung (sa-saatgut-ohne-preis).
        zahlen.eintrag('sa-pauschale-als-kosten');
        zahlen.eintrag('sa-saatgut-ohne-preis');
        return {
          ...r(m.flaeche * zahlen.wert('foerderung-th-saat'), 'kultur', ['foerderung-th-saat', 'sa-saatgut-ohne-preis'], { flaeche: m.flaeche }),
          hinweis: `Saat ${m.baumart}: Für das Saatgut liegt kein Preis vor; gebucht ist nur das Ausbringen (Förderpauschale).`,
        };
      }
      if (!id) throw new Error(`Wirtschaftsmodul: kein Saatgutpreis für „${m.baumart}“.`);
      if (!(m.kg > 0) || !(m.flaeche > 0)) throw new Error('Wirtschaftsmodul: Saat braucht Saatgutmenge (kg) und Fläche (ha).');
      zahlen.eintrag('sa-pauschale-als-kosten');
      const betrag = m.kg * zahlen.wert(id) + m.flaeche * zahlen.wert('foerderung-th-saat');
      return r(betrag, 'kultur', [id, 'foerderung-th-saat'], { flaeche: m.flaeche });
    }
    case 'bodenvorbereitung':
      zahlen.eintrag('sa-pauschale-als-kosten');
      return r(m.flaeche * zahlen.wert('foerderung-th-bodenvorbereitung'), 'kultur', ['foerderung-th-bodenvorbereitung'], { flaeche: m.flaeche });
    case 'zaun': {
      // Stand 7: je lfm (sa-zaun-kosten); bis Stand 6 Fläche × 4.080 €/ha (jagd-schutz-stuetzenzaun-je-ha, Preisstand 2012).
      const lfm = m.lfm ?? zaunlaenge(zahlen, m.flaeche);
      const s = schutzkostensatz(zahlen, 'zaun', { abbau: !m.abbauSpaeter, rotwild: !!m.rotwild });
      return { ...r(lfm * s.satz, 'schutz', s.kennungen, { flaeche: m.flaeche, lfm, rotwild: !!m.rotwild }), spanne: s.spanne.map((x) => x * lfm), preisstand: s.preisstand, ...(s.schaetzung ? { schaetzung: true } : {}) };
    }
    case 'zaunabbau': {
      const lfm = m.lfm ?? zaunlaenge(zahlen, m.flaeche);
      const s = schutzkostensatz(zahlen, 'zaunabbau');
      return { ...r(lfm * s.satz, 'schutz', s.kennungen, { flaeche: m.flaeche, lfm }), spanne: s.spanne.map((x) => x * lfm), preisstand: s.preisstand };
    }
    case 'hordengatter': {
      const lfm = m.lfm ?? zaunlaenge(zahlen, m.flaeche);
      const s = schutzkostensatz(zahlen, 'hordengatter');
      return { ...r(lfm * s.satz, 'schutz', s.kennungen, { flaeche: m.flaeche, lfm }), spanne: s.spanne.map((x) => x * lfm), preisstand: s.preisstand };
    }
    case 'einzelschutz': {
      // Stand 7: Material + Aufbau + Abbau (sa-einzelschutz-kosten); bis Stand 6 2,77 € ohne Abbau (Preisstand 2012).
      const s = schutzkostensatz(zahlen, 'einzelschutz', { material: m.material ?? 'kunststoff', abbau: m.abbau !== false });
      const mengen = { stueck: m.stueck, hoehe: m.hoehe, material: m.material ?? 'kunststoff' };
      return { ...r(m.stueck * s.satz, 'schutz', s.kennungen, mengen), spanne: s.spanne.map((x) => x * m.stueck), preisstand: s.preisstand };
    }
    case 'offenlandpflege':
      return offenlandpflege(zahlen, m, r);
    case 'kulturpflege':
      return r(m.flaeche * zahlen.wert('pk-kulturpflege-th-unternehmer-2025'), 'pflege', ['pk-kulturpflege-th-unternehmer-2025'], { flaeche: m.flaeche });
    case 'jungbestandspflege': {
      zahlen.eintrag('sa-lohnsatz-eigenlohn');
      const betrag = m.flaeche * zahlen.wert('ve-jp-zeitbedarf') * zahlen.wert('kpw-by-eigenlohn-satz');
      return r(betrag, 'pflege', ['ve-jp-zeitbedarf', 'kpw-by-eigenlohn-satz'], { flaeche: m.flaeche });
    }
    case 'wegeunterhalt':
      return r(m.laenge * zahlen.wert('ve-weg-pflege-regelmaessig'), 'wege', ['ve-weg-pflege-regelmaessig'], { laenge: m.laenge });
    case 'wegeinstandsetzung':
      return r(m.laenge * zahlen.wert('th-wege-instandsetzung-2021'), 'wege', ['th-wege-instandsetzung-2021'], { laenge: m.laenge });
    case 'wegeneubau':
      // Kalkulationsanhalt der Landesforstanstalt für Waldbesitzer (45, 35–55 €/lfm); der Staatswaldsatz 2013 (30 €/lfm,
      // th-wegeneubau-staatswald-2013) ist nur noch Untergrenze der Spanne.
      return {
        ...r(m.laenge * zahlen.wert('th-wegeneubau-lkw-weg-kalkulation'), 'wege', ['th-wegeneubau-lkw-weg-kalkulation', 'th-wegeneubau-staatswald-2013'], { laenge: m.laenge }),
        spanne: [m.laenge * zahlen.wert('th-wegeneubau-staatswald-2013'), m.laenge * zahlen.spanne('th-wegeneubau-lkw-weg-kalkulation')[1]],
      };
    default:
      throw new Error(`Wirtschaftsmodul: unbekannte Maßnahme „${m.art}“.`);
  }
}

/**
 * Pflege einer Offenfläche (Verzahnung 22.12.2026, Spielannahme sa-offenlandpflege-kosten): Kosten aus der Kennung, die
 * das Geländemodul für das Pflegeverfahren führt (PFLEGEVERFAHREN[verfahren].kosten). Flächenbezogene Einheiten:
 * EUR/ha (je Arbeitsgang, × anzahl), EUR/(ha·a) (je Jahr, anzahl wirkt nicht), EUR/m² (× 10 000 m²/ha).
 * Andere Einheiten (je Tümpel, je lfm, Stunden) und negative Werte (Unterdeckung eines Tierhalters) werden abgewiesen.
 * @param {object} m { verfahren, kennung, flaeche (ha), anzahl? }
 */
function offenlandpflege(zahlen, m, r) {
  if (!m.kennung) throw new Error('Wirtschaftsmodul: Offenlandpflege braucht die Kostenkennung des Pflegeverfahrens.');
  if (!(m.flaeche > 0)) throw new Error('Wirtschaftsmodul: Offenlandpflege braucht eine Fläche (ha).');
  zahlen.eintrag('sa-offenlandpflege-kosten');
  const e = zahlen.eintrag(m.kennung);
  const w = zahlen.wert(m.kennung);
  if (!(w >= 0)) throw new Error(`Wirtschaftsmodul: ${m.kennung} ist kein Kostensatz des Betriebs (Wert ${w}).`);
  const einheit = String(e.einheit ?? '').replace('€', 'EUR');
  let faktor;
  if (einheit === 'EUR/ha') faktor = m.flaeche * (m.anzahl ?? 1);
  else if (einheit === 'EUR/(ha·a)') faktor = m.flaeche;
  else if (einheit === 'EUR/m²') faktor = m.flaeche * 10000;
  else throw new Error(`Wirtschaftsmodul: Einheit „${e.einheit}“ von ${m.kennung} ist nicht flächenbezogen.`);
  const spanne = Array.isArray(e.spanne) ? e.spanne.map((x) => x * faktor) : [w * faktor, w * faktor];
  return { ...r(w * faktor, 'pflege', [m.kennung, 'sa-offenlandpflege-kosten'], { flaeche: m.flaeche, anzahl: m.anzahl ?? 1, verfahren: m.verfahren ?? null }), spanne, preisstand: e.bezugsjahr ?? null };
}

/**
 * Vergleichswerte zu Erntekosten aus dem Nachtrag Ökonomie (Verzahnung 22.12.2026), nur Auskunft: Das Modul rechnet
 * Seilkran weiter mit dem Thüringer Unternehmerpreis 2023 und Pferd mit sa-pferd-kostenstand. Gründe: Die Seilkranwerte
 * (Schweier 2020, ForstBW 2013–2018) sind zwar belegt, nennen aber keinen Preisstand und sind älter und regional ferner
 * als der Thüringer Preis; der Pferdewert 2025 ist eine eigene Fortschreibung (Status Schätzung).
 */
export function erntekostenAuskunft(zahlen) {
  const z = (id) => ({ wert: zahlen.wert(id), spanne: zahlen.eintrag(id).spanne ?? null, einheit: zahlen.eintrag(id).einheit, status: zahlen.eintrag(id).status, bezugsjahr: Number(zahlen.eintrag(id).bezugsjahr), kennung: id });
  return {
    seilkran: {
      bergauf: z('nl-seilkran-kombi-kosten-bergauf'),
      horizontal: z('nl-seilkran-kombi-kosten-horizontal'),
      fortgeschrieben2023: z('nl-seilkran-kombi-kosten-2023-fortgeschrieben'),
      modell: z('pk-erntekosten-th-seilkran-gebirgsharvester-2023-mittel'),
    },
    pferd: { fortgeschrieben2025: z('nl-pferd-gesamtverfahren-2025-fortgeschrieben'), modell: { wert: zahlen.eintrag('sa-pferd-kostenstand').wert, kennung: 'sa-pferd-kostenstand' } },
    niedersachsen2026: Object.fromEntries([['fichte', [10, 20, 30, 40, 50]], ['buche', [20, 30, 40, 50]]].map(([a, d]) => [a, d.map((x) => ({ bhd: x, ...z(`nh-erntekosten-nds-${a}-bhd-${x}`) }))])),
    hinweis: 'Nur Vergleich: Das Modell rechnet Seilkran mit dem Thüringer Unternehmerpreis 2023 und Pferd mit 39 €/Efm (Kostenstand 2023).',
  };
}

/** Weglänge eines Betriebs: Vorgabe oder Ersatz über die Wegedichte (Spielannahme sa-wegedichte-ersatz). */
export function weglaenge(zahlen, betrieb) {
  if (betrieb.weglaenge != null) return betrieb.weglaenge;
  zahlen.eintrag('sa-wegedichte-ersatz');
  return betrieb.flaeche * zahlen.wert('ve-weg-dichte-privatwald-sachsen');
}

// ---------------------------------------------------------------- jährliche Fixkosten

/**
 * Flächenarten außerhalb der bestockten Waldfläche, für die grundsteuer() einen Bewertungsfaktor kennt
 * (sa-grundsteuer-nichtwald). 'forst': unbestockte Forstfläche (Waldweg, Waldwiese, Wildacker), bewertet wie der Wald.
 */
export const NICHTWALD = ['forst', 'gruenland', 'acker', 'geringstland', 'unland', 'wasser'];

/** Bewertungsfaktor der Grundsteuer A in €/ha für eine Fläche aus NICHTWALD; zahl: Grünland- oder Ackerzahl; wuchsgebiet nur für 'forst'. */
export function bewertungsfaktorNichtwald(zahlen, art, zahl = null, wuchsgebiet = null) {
  const a = zahlen.eintrag('sa-grundsteuer-nichtwald').wert;
  switch (art) {
    case 'forst':
      if (wuchsgebiet == null) throw new Error('Wirtschaftsmodul: Forstfläche braucht das Wuchsgebiet für den Bewertungsfaktor.');
      return zahlen.wert(`rn-kosten-grundsteuer-bewertungsfaktor-wg${wuchsgebiet}`);
    case 'gruenland':
    case 'acker': {
      const n = zahl ?? a.gruenlandzahl;
      if (!(n >= 0)) throw new Error(`Wirtschaftsmodul: ungültige Grünland- oder Ackerzahl „${zahl}“.`);
      return zahlen.wert('nhb-grst-landw-grundbetrag') + zahlen.wert('nhb-grst-landw-je-emz') * a.emz_je_ha_und_zahl * n;
    }
    case 'geringstland': return zahlen.wert('nhb-grst-geringstland');
    case 'unland': return zahlen.wert('nhb-grst-unland');
    case 'wasser': return zahlen.wert('nhb-grst-wasserflaeche');
    default: throw new Error(`Wirtschaftsmodul: kein Bewertungsfaktor der Grundsteuer für „${art}“ (erlaubt: ${NICHTWALD.join(', ')}).`);
  }
}

/**
 * Grundsteuer A (Bundesmodell): Σ Fläche × Bewertungsfaktor × Kapitalisierungsfaktor × Messzahl × Hebesatz.
 * @param {object} b { flaeche (Wald, ha), wuchsgebiet, hebesatz?, kleineGemeinde?, nichtwald?: [{ art, flaeche (ha), zahl? }] }
 *   nichtwald: Flächen zusätzlich zu flaeche, art aus NICHTWALD
 */
export function grundsteuer(zahlen, { flaeche, wuchsgebiet, hebesatz = null, kleineGemeinde = false, nichtwald = [] }) {
  const bf = zahlen.wert(`rn-kosten-grundsteuer-bewertungsfaktor-wg${wuchsgebiet}`);
  const kap = zahlen.wert('rn-kosten-grundsteuer-kapitalisierungsfaktor');
  const messzahl = zahlen.wert('kauf-grundsteuer-a-messzahl') / 1000;
  const hs =
    hebesatz ??
    zahlen.wert(kleineGemeinde ? 'rn-kosten-grundsteuer-a-hebesatz-th-2025-gemeinden-unter-1000' : 'rn-kosten-grundsteuer-a-hebesatz-th-2025');
  const wert = nichtwald.reduce((s, n) => s + n.flaeche * bewertungsfaktorNichtwald(zahlen, n.art, n.zahl, wuchsgebiet), flaeche * bf);
  return wert * kap * messzahl * (hs / 100);
}

/**
 * Berechnungseinheiten (BER) Forst nach SVLFG-Satzung Anlage 1 Ziffer 1 (Stand 10, 22.12.2026):
 *   bis 5 ha: ha × 0,3487 BER/ha (alltag-svlfg-ber-je-ha-bis-5);
 *   über 5 bis 100 ha: BER gesamt = ((1,3655 + 2,648 · (ha + 95)^−0,4933 · (ha − 5)) · 1,33) · 0,96
 *     (Satzungsformel, Anmerkung zu alltag-svlfg-ber-je-ha-spanne; Koeffizienten in sa-svlfg-ber-formel);
 *   über 100 ha: statt (ha − 5) steht (ha − 5) + k · (NS − 5) · (ha − 100) mit dem Nutzungssatz NS des Betriebs in Fm/ha
 *     (k = nhb-svlfg-nutzungssatz-koeffizient, NS mindestens nhb-svlfg-nutzungssatz-min); ab 1.000 ha
 *     (nhb-svlfg-degression-ende) bleibt der Satz je ha. Ohne Angabe NS = 5 (sa-svlfg-ber-ueber-100ha), `spanne` dann von
 *     NS 4 bis zur Nutzung im Privatwald dieser Größe (nhb-nutzung-pw-100-200ha).
 * Bis Stand 9: über 5 ha derselbe Satz je ha wie bis 5 ha (sa-svlfg-ber-ueber-5ha); bis 23.12.2026 über 100 ha die Formel
 * ohne Nutzungssatz, nicht unter 0,1037 BER/ha.
 * @param {number|null} nutzungssatz Hiebsatz des Betriebs in Fm je ha und Jahr, wirkt nur über 100 ha
 * @returns {{ ber: number, spanne: [number, number], bereich: 'bis-5ha'|'formel'|'ueber-100ha', nutzungssatz?: number, kennungen: string[] }}
 */
export function svlfgBer(zahlen, flaeche, nutzungssatz = null) {
  if (nutzungssatz != null && !(nutzungssatz >= 0)) throw new Error(`Wirtschaftsmodul: ungültiger Nutzungssatz „${nutzungssatz}“ (Fm je ha und Jahr).`);
  const f = zahlen.eintrag('sa-svlfg-ber-formel').wert;
  if (flaeche <= f.bis_ha) {
    const ber = flaeche * zahlen.wert('alltag-svlfg-ber-je-ha-bis-5');
    return { ber, spanne: [ber, ber], bereich: 'bis-5ha', kennungen: ['alltag-svlfg-ber-je-ha-bis-5'] };
  }
  const formel = (ha, zusatz = 0) => ((f.a + f.b * (ha + f.verschiebung_ha) ** f.exponent * (ha - f.bis_ha + zusatz)) * f.faktor1) * f.faktor2;
  if (flaeche <= f.formel_bis_ha) {
    const ber = formel(flaeche);
    return { ber, spanne: [ber, ber], bereich: 'formel', kennungen: ['alltag-svlfg-ber-je-ha-spanne', 'sa-svlfg-ber-formel'] };
  }
  const min = zahlen.wert('nhb-svlfg-nutzungssatz-min');
  const k = zahlen.wert('nhb-svlfg-nutzungssatz-koeffizient');
  const ha = Math.min(flaeche, zahlen.wert('nhb-svlfg-degression-ende'));
  const rechne = (ns) => (formel(ha, k * (Math.max(min, ns) - f.bezug_nutzungssatz) * (ha - f.formel_bis_ha)) / ha) * flaeche;
  const ns = nutzungssatz ?? zahlen.wert('sa-svlfg-ber-ueber-100ha');
  const ber = rechne(ns);
  const kennungen = ['alltag-svlfg-ber-je-ha-spanne', 'sa-svlfg-ber-formel', 'nhb-svlfg-nutzungssatz-koeffizient', 'nhb-svlfg-nutzungssatz-min', 'nhb-svlfg-degression-ende'];
  if (nutzungssatz != null) return { ber, spanne: [ber, ber], bereich: 'ueber-100ha', nutzungssatz: Math.max(min, ns), kennungen };
  return {
    ber,
    spanne: [rechne(min), rechne(zahlen.wert('nhb-nutzung-pw-100-200ha'))],
    bereich: 'ueber-100ha',
    nutzungssatz: ns,
    kennungen: [...kennungen, 'sa-svlfg-ber-ueber-100ha', 'nhb-nutzung-pw-100-200ha'],
  };
}

/**
 * Beitrag zur landwirtschaftlichen Berufsgenossenschaft (SVLFG), reiner Forstbetrieb, Umlagejahr 2025, mit Teilen:
 *   Grundbeitrag = BER × Hebesatz × Faktor, mindestens Mindest-, höchstens Höchstgrundbeitrag (sa-svlfg-grundbeitrag);
 *   Risikobeitrag = BER × Wert je BER Forst; Bundesmittel senken nur den Risikobeitrag, nicht unter einen Gesamtbeitrag
 *   von 305 € (wer ohne Bundesmittel höchstens 305 € schuldet, erhält keine); bis 0,25 ha befreit.
 * Bis Stand 9 stets der Mindestgrundbeitrag; ein Unterschied entsteht erst über 87,5 BER (bei NS = 5 ab rund 680 ha).
 * nutzungssatz: siehe svlfgBer.
 * @returns {{ betrag, spanne, ber, grundbeitrag, risikobeitrag, bundesmittel, bereich, kennungen }}
 */
export function berufsgenossenschaftTeile(zahlen, flaeche, nutzungssatz = null) {
  if (flaeche <= zahlen.wert('alltag-svlfg-befreiung-grenze')) {
    return { betrag: 0, spanne: [0, 0], ber: 0, grundbeitrag: 0, risikobeitrag: 0, bundesmittel: 0, bereich: 'befreit', kennungen: ['alltag-svlfg-befreiung-grenze'] };
  }
  const b = svlfgBer(zahlen, flaeche, nutzungssatz);
  const g = zahlen.eintrag('sa-svlfg-grundbeitrag').wert;
  const hebesatz = zahlen.wert('alltag-svlfg-hebesatz-2025');
  const gmin = zahlen.wert('alltag-svlfg-grundbeitrag-min-2025');
  const gmax = zahlen.wert('alltag-svlfg-grundbeitrag-max-2025');
  const jeBer = zahlen.wert('alltag-svlfg-wert-ber-forst-2025');
  const quote = zahlen.wert('alltag-svlfg-bundesmittel-quote-2025') / 100;
  const untergrenze = zahlen.wert('alltag-svlfg-bundesmittel-untergrenze');
  const rechne = (ber) => {
    const grund = Math.min(gmax, Math.max(gmin, ber * hebesatz * g.faktor));
    const risiko = ber * jeBer;
    const ohne = grund + risiko;
    const betrag = Math.max(grund + risiko * (1 - quote), Math.min(ohne, untergrenze));
    return { grund, risiko, betrag, bundesmittel: ohne - betrag };
  };
  const r = rechne(b.ber);
  return {
    betrag: r.betrag,
    spanne: [rechne(b.spanne[0]).betrag, rechne(b.spanne[1]).betrag],
    ber: b.ber,
    grundbeitrag: r.grund,
    risikobeitrag: r.risiko,
    bundesmittel: r.bundesmittel,
    bereich: b.bereich,
    kennungen: [
      ...b.kennungen, 'sa-svlfg-grundbeitrag', 'alltag-svlfg-hebesatz-2025', 'alltag-svlfg-grundbeitrag-min-2025', 'alltag-svlfg-grundbeitrag-max-2025',
      'alltag-svlfg-wert-ber-forst-2025', 'alltag-svlfg-bundesmittel-quote-2025', 'alltag-svlfg-bundesmittel-untergrenze', 'alltag-svlfg-befreiung-grenze',
    ],
  };
}

/** Beitrag zur landwirtschaftlichen Berufsgenossenschaft (SVLFG), reiner Forstbetrieb (Betrag von berufsgenossenschaftTeile). */
export function berufsgenossenschaft(zahlen, flaeche, nutzungssatz = null) {
  return berufsgenossenschaftTeile(zahlen, flaeche, nutzungssatz).betrag;
}

const BETREUUNG = [
  [0.5, 3, 'alltag-befoersterung-betrieb-0-5-3ha', 'pauschal'],
  [3, 10, 'alltag-befoersterung-betrieb-3-10ha', 'je_ha'],
  [10, 50, 'alltag-befoersterung-betrieb-10-50ha', 'je_ha'],
  [50, 100, 'alltag-befoersterung-betrieb-50-100ha', 'je_ha'],
  [100, 200, 'alltag-befoersterung-betrieb-100-200ha', 'je_ha'],
  [200, 500, 'alltag-befoersterung-betrieb-200-500ha', 'je_ha'],
  [500, 1000, 'alltag-befoersterung-betrieb-500-1000ha', 'je_ha'],
  [1000, Infinity, 'alltag-befoersterung-betrieb-ueber-1000ha', 'je_ha'],
];

/** Kostenbeitrag für die Betreuung durch die Landesforstanstalt (Staffel nach Betriebsgröße). */
export function betreuung(zahlen, flaeche, fbgMitglied = false) {
  const stufe = BETREUUNG.find(([lo, hi]) => flaeche > lo && flaeche <= hi);
  if (!stufe) return 0; // bis 0,5 ha nennt die Staffel keinen Beitrag
  const [, , id, art] = stufe;
  const betrag = art === 'pauschal' ? zahlen.wert(id) : flaeche * zahlen.wert(id);
  return fbgMitglied ? betrag * (1 - zahlen.wert('alltag-befoersterung-fbg-nachlass') / 100) : betrag;
}

/**
 * Jährliche Fixkosten eines Betriebs als Buchungsposten.
 * @param {{ flaeche, wuchsgebiet, hebesatz?, kleineGemeinde?, nichtwald?, nutzungssatz?, betreuung?, fbg?, wbv?, versicherung?, zertifizierung?, weglaenge? }} b
 *   flaeche: Wald in ha; nichtwald: siehe grundsteuer; nutzungssatz: Hiebsatz in Fm je ha und Jahr, wirkt über 100 ha
 *   auf die Berufsgenossenschaft
 */
export function fixkosten(zahlen, b) {
  const p = [];
  const add = (unterart, betrag, kennungen) => p.push({ art: 'ausgabe', gruppe: 'fixkosten', unterart, betrag, kennungen });
  add('grundsteuer', grundsteuer(zahlen, b), [`rn-kosten-grundsteuer-bewertungsfaktor-wg${b.wuchsgebiet}`, 'rn-kosten-grundsteuer-kapitalisierungsfaktor', 'kauf-grundsteuer-a-messzahl', 'rn-kosten-grundsteuer-a-hebesatz-th-2025', ...(b.nichtwald?.length ? ['nhb-grst-*', 'sa-grundsteuer-nichtwald'] : [])]);
  const bg = berufsgenossenschaftTeile(zahlen, b.flaeche, b.nutzungssatz ?? null);
  add('berufsgenossenschaft', bg.betrag, bg.kennungen);
  if (b.betreuung) add('betreuung', betreuung(zahlen, b.flaeche, !!b.fbg), ['alltag-befoersterung-*']);
  if (b.fbg) {
    zahlen.eintrag('sa-fbg-beitrag-ersatz');
    add('fbg_beitrag', Math.max(zahlen.wert('rn-kosten-fbg-beitrag-vogtland-minimum'), b.flaeche * zahlen.wert('rn-kosten-fbg-beitrag-vogtland')), ['rn-kosten-fbg-beitrag-vogtland', 'rn-kosten-fbg-beitrag-vogtland-minimum']);
  }
  if (b.wbv) {
    add('verbandsbeitrag', zahlen.wert('rn-kosten-wbv-th-grundbeitrag') + Math.max(0, b.flaeche - 10) * zahlen.wert('rn-kosten-wbv-th-flaechenbeitrag'), ['rn-kosten-wbv-th-grundbeitrag', 'rn-kosten-wbv-th-flaechenbeitrag']);
  }
  const v = b.versicherung || {};
  if (v.haftpflicht) add('versicherung_haftpflicht', b.flaeche * zahlen.wert('rn-kosten-haftpflicht-fbg-gruppentarif-th'), ['rn-kosten-haftpflicht-fbg-gruppentarif-th']);
  if (v.waldbrand) add('versicherung_waldbrand', b.flaeche * zahlen.wert('rn-kosten-waldbrand-fbg-gruppentarif-th'), ['rn-kosten-waldbrand-fbg-gruppentarif-th']);
  if (v.sturm) {
    add('versicherung_sturm', b.flaeche * zahlen.wert('rn-kosten-vsdw-sturm-2027') + zahlen.wert('rn-kosten-vsdw-verwaltungsbeitrag-2027'), ['rn-kosten-vsdw-sturm-2027', 'rn-kosten-vsdw-verwaltungsbeitrag-2027']);
  }
  if (b.zertifizierung === 'pefc') add('zertifizierung', zahlen.wert('rn-kosten-pefc-sockel') + b.flaeche * zahlen.wert('rn-kosten-pefc-flaeche'), ['rn-kosten-pefc-sockel', 'rn-kosten-pefc-flaeche']);
  if (b.zertifizierung === 'fsc') add('zertifizierung', b.flaeche * zahlen.wert('rn-kosten-fsc-gruppe'), ['rn-kosten-fsc-gruppe']);
  if (b.wegeunterhalt) {
    const m = massnahmenkosten(zahlen, { art: 'wegeunterhalt', laenge: weglaenge(zahlen, b) });
    add('wegeunterhalt', m.betrag, m.kennungen);
  }
  return p;
}

/**
 * Personalkosten eigener Kräfte eines großen Privatbetriebs (Stand 10, 22.12.2026; Testbetriebsnetz Forst 2024,
 * nur Auskunft, keine Buchung in fixkosten). Größenklasse nach Fläche (sa-personal-tbn-klassen, Betriebe ab 200 ha):
 *   Lohnarbeitsstunden = Akh/ha der Klasse × ha (bt-akh-pw-*, Bayern, 7/3/5 Betriebe);
 *   Lohnkosten = Stunden × Lohnkosten je Stunde (bt-lohnkosten-stunde, Mitte; Spanne der Kennzahl);
 *   Gehälter (Leitung, Revierpersonal) = Anteil Gehälter × Unternehmensaufwand je ha der Klasse × ha
 *     (bt-gehaltsanteil-pw-*, bt-aufwand-pw-*, Deutschland).
 *   Vollzeitkräfte für die Lohnarbeit = Stunden ÷ Jahresstunden, nur als Spanne (nhb-stunden-je-ak-waldarbeiter-pw,
 *     nhb-jahresstunden-arbeitnehmer-bund); Leitung und Büro stecken in den Gehältern, nicht in dieser Zahl.
 * In `vergleich` stehen die Arbeitskräfte je Betrieb der Klasse (nhb-ak-je-betrieb-pw-*, 2024, Vollzeit, ohne
 * Unternehmer), die ältere Zahl für alle Klassen (bt-vak-je-betrieb-2012, Mittel 699 ha) und die Verwaltungskosten je ha
 * (Kostenstelle, überschneidet sich mit den Gehältern, daher nicht addiert).
 * @returns {{ klasse, stunden, vollzeitkraefteLohn, lohnkosten, gehaelter, summe, spanne, vergleich, preisstand, kennungen, hinweis }}
 */
export function personalkosten(zahlen, flaeche) {
  const a = zahlen.eintrag('sa-personal-tbn-klassen').wert;
  if (!(flaeche >= a.ab_ha)) {
    throw new Error(`Wirtschaftsmodul: Personalkosten nach dem Testbetriebsnetz gelten erst ab ${a.ab_ha} ha (angefragt ${flaeche} ha).`);
  }
  const k = a.klassen.find((x) => x.bis_ha == null || flaeche < x.bis_ha);
  const akh = zahlen.wert(k.akh);
  const stunden = akh * flaeche;
  const lohn = zahlen.wert('bt-lohnkosten-stunde');
  const [lohnLo, lohnHi] = zahlen.spanne('bt-lohnkosten-stunde');
  const gehaltJeHa = (zahlen.wert(k.gehaltsanteil) / 100) * zahlen.wert(k.aufwand);
  const lohnkosten = { betrag: stunden * lohn, spanne: [stunden * lohnLo, stunden * lohnHi], kennungen: [k.akh, 'bt-lohnkosten-stunde'] };
  const gehaelter = { betrag: gehaltJeHa * flaeche, jeHa: gehaltJeHa, kennungen: [k.gehaltsanteil, k.aufwand] };
  const preisstand = Math.max(...[k.akh, 'bt-lohnkosten-stunde', k.gehaltsanteil, k.aufwand].map((id) => Number(zahlen.eintrag(id).bezugsjahr)));
  return {
    klasse: k.name,
    stunden,
    akhJeHa: akh,
    vollzeitkraefteLohn: { spanne: [stunden / zahlen.wert('nhb-stunden-je-ak-waldarbeiter-pw'), stunden / zahlen.wert('nhb-jahresstunden-arbeitnehmer-bund')], kennungen: ['nhb-stunden-je-ak-waldarbeiter-pw', 'nhb-jahresstunden-arbeitnehmer-bund'] },
    lohnkosten,
    gehaelter,
    summe: lohnkosten.betrag + gehaelter.betrag,
    spanne: [lohnkosten.spanne[0] + gehaelter.betrag, lohnkosten.spanne[1] + gehaelter.betrag],
    vergleich: {
      verwaltungJeHa: { wert: zahlen.wert(k.verwaltung), kennung: k.verwaltung },
      akJeBetrieb: { wert: zahlen.wert(k.ak_je_betrieb), kennung: k.ak_je_betrieb, anmerkung: zahlen.eintrag(k.ak_je_betrieb).anmerkung },
      vakJeBetrieb: { wert: zahlen.wert('bt-vak-je-betrieb-2012'), kennung: 'bt-vak-je-betrieb-2012', anmerkung: zahlen.eintrag('bt-vak-je-betrieb-2012').anmerkung },
    },
    preisstand,
    kennungen: [...lohnkosten.kennungen, ...gehaelter.kennungen, 'sa-personal-tbn-klassen'],
    hinweis:
      'Lohnstunden aus bayerischen Testbetrieben (sehr kleine Stichprobe), Gehaltsanteil bundesweit; Unternehmerleistungen sind nicht enthalten. ' +
      'Die Zahl der Vollzeitkräfte gilt nur für die Lohnarbeit; Leitung und Büro stecken in den Gehältern.',
  };
}

/** Steuern rechnet das Modul nicht. Schnittstelle für einen Hinweistext in der Oberfläche. */
export function steuerhinweis() {
  return (
    'Steuern sind nicht berechnet. Holzerlöse unterliegen der Einkommensteuer (Land- und Forstwirtschaft); ' +
    'Umsatzsteuer, Pauschalierung, Tarifermäßigung bei Kalamitätsnutzung und steuerfreie Rücklagen hängen vom ' +
    'Einzelfall ab. Die Preise und Kosten des Modells sind Nettowerte, soweit die Quellen das angeben; bei ' +
    'mehreren Werten ist die Umsatzsteuer in der Quelle nicht genannt.'
  );
}
