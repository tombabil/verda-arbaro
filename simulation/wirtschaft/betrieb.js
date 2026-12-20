// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Jahresabschluss und Vermögensübersicht eines Forstbetriebs.
//
// Ein Jahr besteht aus Hieben (entnommene Bäume aus dem Kern), Maßnahmen (Kultur, Schutz, Pflege, Wege,
// mit oder ohne Förderantrag), sonstigen Einnahmen und den jährlichen Fixkosten. Alle Buchungen landen in
// einer Liste; Einnahmen, Ausgaben nach Gruppen, Deckungsbeitrag je Bestand und Kasse werden daraus summiert.

import { sortiereBaum, summen, fasseZusammen, artInfo } from './sortierung.js';
import { erloese } from './erloese.js';
import { erntekosten, vermarktungskosten, massnahmenkosten, fixkosten, steuerhinweis } from './kosten.js';
import { antrag } from './foerderung.js';

export const AUSGABEGRUPPEN = ['holzernte', 'vermarktung', 'kultur', 'schutz', 'pflege', 'wege', 'fixkosten', 'sonstige'];
export const EINNAHMEGRUPPEN = ['holz', 'foerderung', 'sonstige'];

/** Wirkliche Stammzahl eines Kernbaums: n (Stämme/ha) × Bestandesfläche. */
function stammzahl(baum, flaeche) {
  return (baum.n ?? 1) * flaeche;
}

/**
 * Sortiert eine Baumliste aus dem Kern einzeln (Volumen je Stamm, n je ha).
 * @param {object[]} baeume Bäume mit art, bhd, hoehe, n, volumen (optional ursache, schadform, kaeferstadium, rotfaul)
 * @param {number} flaeche Bestandesfläche in ha
 * @param {object} [o] { schadursache?, kaeferstadium? } für alle Bäume ohne eigenes Merkmal
 */
export function sortiereBaeume(baeume, flaeche, zahlen, kontext = {}, o = {}) {
  return baeume
    .filter((b) => b.volumen > 0 && b.bhd > 7)
    .map((b) => sortiereBaum(b, { zahlen, kontext, anzahl: stammzahl(b, flaeche), ...o }));
}

/**
 * Bündelt Bäume zu Stellvertretern: gleiche Art, Schadmerkmale (ursache, schadform, kaeferstadium, rotfaul)
 * und Klasse von BHD (Breite `bhdKlasse` cm) und Höhe (Breite `hoehenKlasse` m). Stellvertreter: nach
 * Stammzahl gewichtete Mittel von BHD und Höhe, Volumen = Summe(Volumen × Stammzahl) / Summe Stammzahl, damit
 * das Derbholz erhalten bleibt. Das Merkmal `geschaelt` wird nicht unterschieden (die Sortierung nutzt es nicht).
 * @returns {object[]} Stellvertreter mit `anzahl` (wirkliche Stückzahl) und `n` = anzahl / flaeche
 */
export function buendle(baeume, flaeche, { bhdKlasse = 1, hoehenKlasse = 1 } = {}) {
  const m = new Map();
  for (const b of baeume) {
    if (!(b.volumen > 0 && b.bhd > 7)) continue;
    const w = stammzahl(b, flaeche);
    if (!(w > 0)) continue;
    const key = [b.art, Math.floor(b.bhd / bhdKlasse), Math.floor(b.hoehe / hoehenKlasse), b.ursache ?? '', b.schadform ?? '', b.kaeferstadium ?? '', b.rotfaul ? 1 : 0].join('|');
    let g = m.get(key);
    if (!g) {
      g = { art: b.art, w: 0, bhd: 0, hoehe: 0, v: 0, ursache: b.ursache, schadform: b.schadform, kaeferstadium: b.kaeferstadium, rotfaul: !!b.rotfaul };
      m.set(key, g);
    }
    g.w += w;
    g.bhd += w * b.bhd;
    g.hoehe += w * b.hoehe;
    g.v += w * b.volumen;
  }
  const out = [];
  for (const g of m.values()) {
    const t = { art: g.art, bhd: g.bhd / g.w, hoehe: g.hoehe / g.w, volumen: g.v / g.w, anzahl: g.w, n: g.w / flaeche };
    if (g.ursache != null) t.ursache = g.ursache;
    if (g.schadform != null) t.schadform = g.schadform;
    if (g.kaeferstadium != null) t.kaeferstadium = g.kaeferstadium;
    if (g.rotfaul) t.rotfaul = true;
    out.push(t);
  }
  return out;
}

/**
 * Wertet einen Hieb aus.
 * @param {object} h { bestand, flaeche, entnommen, verfahren?, gelaende?, preisFaktor?, kostenFaktor?, provisionProzent?, kontext?,
 *   marktzustand?, schadursache?, kaeferstadium?, rotfaeuleAnteil?, einzelbaum?, buendelung? }
 *   Neu und zusätzlich (Stand 2): marktzustand (siehe erloese.marktfaktor), schadursache/kaeferstadium (für Bäume ohne
 *   eigenes Merkmal ursache), rotfaeuleAnteil (Anteil rotfauler Stämme bei Nadelholz ohne eigenes Merkmal rotfaul),
 *   einzelbaum: true sortiert jeden Baum einzeln statt über Stellvertreter (sa-stellvertreter-hieb).
 */
export function hiebAuswerten(zahlen, h) {
  let liste = h.entnommen;
  if (h.rotfaeuleAnteil > 0) liste = teileRotfaul(zahlen, liste, h.rotfaeuleAnteil);
  const o = { schadursache: h.schadursache ?? null, kaeferstadium: h.kaeferstadium ?? null };
  let sortiert;
  if (h.einzelbaum) {
    sortiert = sortiereBaeume(liste, h.flaeche, zahlen, h.kontext, o);
  } else {
    const k = zahlen.eintrag('sa-stellvertreter-hieb').wert;
    const vertreter = buendle(liste, h.flaeche, { ...k, ...(h.buendelung || {}) });
    sortiert = vertreter.map((b) => sortiereBaum(b, { zahlen, kontext: h.kontext, anzahl: b.anzahl, ...o }));
  }
  const posten = fasseZusammen(sortiert);
  const erl = erloese(posten, { zahlen, preisFaktor: h.preisFaktor ?? 1, marktzustand: h.marktzustand ?? null });
  const ek = erntekosten(sortiert, { zahlen, verfahren: h.verfahren ?? null, gelaende: h.gelaende ?? {}, kostenFaktor: h.kostenFaktor ?? 1 });
  const vk = h.provisionProzent != null ? vermarktungskosten(zahlen, erl.summe, h.provisionProzent) : 0;
  const s = summen(sortiert);
  return {
    bestand: h.bestand,
    mengen: s,
    erloes: erl,
    erntekosten: ek,
    vermarktung: vk,
    erntekostenfrei: erl.summe - ek.summe - vk,
    erntekostenfreiJeFm: s.verkauf > 0 ? (erl.summe - ek.summe - vk) / s.verkauf : 0,
  };
}

/** Teilt Nadelbäume ohne Merkmal rotfaul in einen rotfaulen und einen gesunden Teil (Stammzahl n anteilig). */
function teileRotfaul(zahlen, liste, anteil) {
  const out = [];
  for (const b of liste) {
    if (b.rotfaul != null || artInfo(zahlen, b.art).gruppe !== 'nadel') {
      out.push(b);
      continue;
    }
    const n = b.n ?? 1;
    out.push({ ...b, n: n * (1 - anteil) }, { ...b, n: n * anteil, rotfaul: true });
  }
  return out;
}

/**
 * Jahresabschluss.
 * @param {object} betrieb { name?, flaeche, wuchsgebiet, kasse?, hebesatz?, betreuung?, fbg?, wbv?, versicherung?, zertifizierung?, wegeunterhalt?, weglaenge? }
 * @param {object} jahr { jahr, hiebe?: [], massnahmen?: [], sonstigeEinnahmen?: [], sonstigeAusgaben?: [] }
 *   Maßnahme: { bestand?, art, …Mengen, foerderung?: { massnahme?, antragVorBeginn, … } }
 */
export function jahresabschluss(zahlen, betrieb, jahr) {
  const buchungen = [];
  const hinweise = new Set();
  const buche = (b) => buchungen.push({ bestand: null, kennungen: [], ...b });

  const hiebe = (jahr.hiebe || []).map((h) => hiebAuswerten(zahlen, h));
  for (const h of hiebe) {
    buche({ art: 'einnahme', gruppe: 'holz', unterart: 'holzverkauf', bestand: h.bestand, betrag: h.erloes.summe, menge: h.mengen.verkauf });
    buche({ art: 'ausgabe', gruppe: 'holzernte', unterart: Object.keys(h.erntekosten.jeVerfahren).join('+'), bestand: h.bestand, betrag: h.erntekosten.summe });
    if (h.vermarktung) buche({ art: 'ausgabe', gruppe: 'vermarktung', unterart: 'kostenbeitrag_holzverkauf', bestand: h.bestand, betrag: h.vermarktung, kennungen: ['alltag-holzverkauf-provision'] });
    for (const w of h.erntekosten.warnungen) hinweise.add(w);
  }

  const antraege = [];
  for (const m of jahr.massnahmen || []) {
    const k = massnahmenkosten(zahlen, m);
    buche({ art: 'ausgabe', gruppe: k.gruppe, unterart: m.art, bestand: m.bestand ?? null, betrag: k.betrag, kennungen: k.kennungen });
    if (m.foerderung) {
      const f = { massnahme: m.art, ...k.mengen, ausgaben: k.betrag, jahr: jahr.jahr, ...m.foerderung };
      if (m.art === 'zaun' && f.lfm == null) f.lfm = k.mengen.lfm;
      antraege.push({ bestand: m.bestand ?? null, f });
    }
  }
  // Zusätzliche Förderanträge ohne eigene Kostenbuchung (z. B. bodenschonendes Rücken zu einem Hieb, KWM).
  for (const f of jahr.foerderantraege || []) antraege.push({ bestand: f.bestand ?? null, f });
  let foerderErgebnis = null;
  if (antraege.length) {
    foerderErgebnis = antrag(zahlen, antraege.map((a) => a.f));
    foerderErgebnis.einzeln.forEach((e, i) => {
      if (e.betrag > 0) buche({ art: 'einnahme', gruppe: 'foerderung', unterart: e.massnahme, bestand: antraege[i].bestand, betrag: e.betrag, kennungen: e.kennungen, frist: e.frist });
      for (const a of e.abgelehnt) hinweise.add(`Förderung ${e.massnahme}: ${a}`);
      for (const a of e.hinweise) hinweise.add(`Förderung ${e.massnahme}: ${a}`);
    });
  }

  for (const p of fixkosten(zahlen, betrieb)) buche(p);
  for (const e of jahr.sonstigeEinnahmen || []) buche({ art: 'einnahme', gruppe: 'sonstige', ...e });
  for (const a of jahr.sonstigeAusgaben || []) buche({ art: 'ausgabe', gruppe: 'sonstige', ...a });

  const einnahmen = Object.fromEntries(EINNAHMEGRUPPEN.map((g) => [g, 0]));
  const ausgaben = Object.fromEntries(AUSGABEGRUPPEN.map((g) => [g, 0]));
  const db = {};
  for (const b of buchungen) {
    if (b.art === 'einnahme') einnahmen[b.gruppe] += b.betrag;
    else ausgaben[b.gruppe] += b.betrag;
    if (b.bestand != null && b.gruppe !== 'fixkosten') {
      db[b.bestand] ??= { einnahmen: 0, ausgaben: 0, deckungsbeitrag: 0 };
      db[b.bestand][b.art === 'einnahme' ? 'einnahmen' : 'ausgaben'] += b.betrag;
    }
  }
  for (const d of Object.values(db)) d.deckungsbeitrag = d.einnahmen - d.ausgaben;
  const summeE = Object.values(einnahmen).reduce((a, b) => a + b, 0);
  const summeA = Object.values(ausgaben).reduce((a, b) => a + b, 0);
  const anfang = betrieb.kasse ?? 0;
  return {
    jahr: jahr.jahr,
    betrieb: betrieb.name ?? null,
    einnahmen: { ...einnahmen, summe: summeE },
    ausgaben: { ...ausgaben, summe: summeA },
    ergebnis: summeE - summeA,
    ergebnisJeHa: (summeE - summeA) / betrieb.flaeche,
    kasse: { anfang, ende: anfang + summeE - summeA },
    deckungsbeitraege: db,
    hiebe,
    foerderung: foerderErgebnis,
    buchungen,
    hinweise: [...hinweise],
    steuern: steuerhinweis(),
    verwendeteZahlen: Object.fromEntries(zahlen.protokoll),
  };
}

/**
 * Vermögensübersicht: Boden nach Bodenrichtwert, Holzvorrat zum Abtriebswert (Spielannahme
 * sa-abtriebswert-vereinfacht), Kasse.
 * @param {object} betrieb { flaeche, kasse?, bestaende: [{ id, flaeche, baeume, gelaende? }] }
 * @param {{ volumen?: (art, bhd, hoehe) => number, bodenwertJeM2?: number }} o
 *   Bäume ohne Feld `volumen` brauchen die Volumenfunktion des Kerns.
 */
export function vermoegen(zahlen, betrieb, o = {}) {
  zahlen.eintrag('sa-abtriebswert-vereinfacht');
  const bestaende = [];
  let holz = 0;
  for (const b of betrieb.bestaende || []) {
    const mitVolumen = b.baeume.map((t) => {
      if (t.volumen != null) return t;
      if (!o.volumen) throw new Error('Wirtschaftsmodul: Bäume ohne Volumen – Volumenfunktion des Kerns übergeben (Option volumen).');
      return { ...t, volumen: t.bhd > 7 ? o.volumen(t.art, t.bhd, t.hoehe) : 0 };
    });
    const h = hiebAuswerten(zahlen, { bestand: b.id, flaeche: b.flaeche, entnommen: mitVolumen, gelaende: b.gelaende });
    const wert = Math.max(0, h.erntekostenfrei);
    bestaende.push({ id: b.id, vorratVfm: h.mengen.derbholz, verkaufFm: h.mengen.verkauf, abtriebswert: wert, jeHa: wert / b.flaeche });
    holz += wert;
  }
  const bodenJeM2 = o.bodenwertJeM2 ?? zahlen.wert('brw-forst-th-2026-median');
  const boden = betrieb.flaeche * 10000 * bodenJeM2;
  const kasse = betrieb.kasse ?? 0;
  return { boden, holzvorrat: holz, kasse, summe: boden + holz + kasse, bestaende, bodenwertJeM2: bodenJeM2 };
}
