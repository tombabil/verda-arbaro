// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Förderung als Regelwerk. Jede Regel beschreibt eine förderfähige Maßnahme mit Satz, Antragsweg,
// Bindungs- bzw. Abnahmefrist und Bedingungen. Sätze: Thüringer Richtlinie Forstwirtschaftliche
// Maßnahmen vom 29.07.2025 (Maßnahmenbereich A Waldbau, B Wegebau), Bundesprogramm Klimaangepasstes
// Waldmanagement (KWM) und Thüringer Waldumweltmaßnahmen.
//
// Förderung gibt es nur auf Antrag, gestellt vor Beginn des Vorhabens (Richtlinie VII.2); ein Rechtsanspruch
// besteht nicht. Antragsfristen (Anlage 2 der Richtlinie) sind nicht abgebildet.
// Das Modul rechnet den höchstmöglichen Betrag; ob ein Antrag bewilligt wird, entscheidet das Spiel.

const FORSTAMT = 'örtlich zuständiges Forstamt der Landesforstanstalt (Antragsformular)';
const PORTIA = 'Online-Antrag über das Portal PORTIA';

/**
 * Regeln. Felder:
 *   massnahme, gruppe (Maßnahmenbereich der Richtlinie), art des Satzes, kennung(en), antragsstelle,
 *   frist: { art: 'zweckbindung' | 'abnahme' | 'verpflichtung', jahre: Kennung }, bedingungen (Schlüssel)
 */
export const REGELN = [
  { massnahme: 'pflanzung', gruppe: 'A', satz: 'je_stueck', kennung: 'foerderung-th-pflanzung', antragsstelle: FORSTAMT, frist: { art: 'abnahme', jahre: 'wm-frl-th-abnahmezeitraum-pflanzung' }, bedingungen: ['baumartenwahl', 'kahlschlag', 'verbiss'] },
  { massnahme: 'pflanzgut', gruppe: 'A', satz: 'anteil', kennung: 'foerderung-th-pflanzgut-anteil', kennungStandortheimisch: 'wm-frl-th-pflanzgut-standortheimisch', antragsstelle: FORSTAMT, frist: { art: 'abnahme', jahre: 'wm-frl-th-abnahmezeitraum-pflanzung' }, bedingungen: ['baumartenwahl'] },
  { massnahme: 'wildlinge', gruppe: 'A', satz: 'je_stueck', kennung: 'foerderung-th-wildlinge', antragsstelle: FORSTAMT, frist: null, bedingungen: [] },
  { massnahme: 'staebe', gruppe: 'A', satz: 'je_stueck', kennung: 've-foerderung-th-staebe', antragsstelle: FORSTAMT, frist: null, bedingungen: [] },
  { massnahme: 'saat', gruppe: 'A', satz: 'je_ha', kennung: 'foerderung-th-saat', antragsstelle: FORSTAMT, frist: { art: 'abnahme', jahre: 'wm-frl-th-abnahmezeitraum-pflanzung' }, bedingungen: ['baumartenwahl', 'kahlschlag'] },
  { massnahme: 'bodenvorbereitung', gruppe: 'A', satz: 'je_ha', kennung: 'foerderung-th-bodenvorbereitung', antragsstelle: FORSTAMT, frist: null, bedingungen: [] },
  { massnahme: 'mulchen', gruppe: 'A', satz: 'je_ha', kennung: 'foerderung-th-mulchen-streifen', antragsstelle: FORSTAMT, frist: null, bedingungen: [] },
  { massnahme: 'zaun', gruppe: 'A', satz: 'je_lfm', kennung: 'foerderung-th-zaun-rehwild', kennungRotwild: 'foerderung-th-zaun-rotwild', antragsstelle: FORSTAMT, frist: null, bedingungen: [] },
  { massnahme: 'hordengatter', gruppe: 'A', satz: 'je_lfm', kennung: 'foerderung-th-hordengatter', antragsstelle: FORSTAMT, frist: null, bedingungen: [] },
  { massnahme: 'einzelschutz', gruppe: 'A', satz: 'je_stueck', kennung: 've-foerderung-th-einzelschutz-120-150', kennungHoch: 've-foerderung-th-einzelschutz-ab-180', antragsstelle: FORSTAMT, frist: null, bedingungen: ['kunststoff'] },
  { massnahme: 'kultursicherung', gruppe: 'A', satz: 'je_ha_jahr', kennung: 'foerderung-th-kultursicherung', hoechstjahre: 'wm-frl-th-kultursicherung-jahre', antragsstelle: FORSTAMT, frist: null, bedingungen: [] },
  { massnahme: 'naturverjuengung', gruppe: 'A', satz: 'je_ha', kennung: 'foerderung-th-naturverjuengung-sicherung', hoechstflaeche: 'wm-frl-th-nv-hoechstflaeche', antragsstelle: FORSTAMT, frist: null, bedingungen: ['kahlschlag'] },
  { massnahme: 'bodenverwundung_nv', gruppe: 'A', satz: 'je_ha', kennung: 'wm-frl-th-bodenverwundung-nv', antragsstelle: FORSTAMT, frist: null, bedingungen: [] },
  { massnahme: 'jungbestandspflege', gruppe: 'A', satz: 'je_ha', kennung: 'foerderung-th-jungwuchs-dickungspflege', antragsstelle: FORSTAMT, frist: null, bedingungen: [] },
  { massnahme: 'ruecken_bodenschonend', gruppe: 'A', satz: 'je_fm', kennung: 'foerderung-th-ruecken-bodenschonend', hoechstanteil: 'th-foerderung-bodenschonend-satz', befristet: 'wm-frl-th-bodenschonend-befristet-bis', antragsstelle: FORSTAMT, frist: null, bedingungen: [] },
  { massnahme: 'vorliefern', gruppe: 'A', satz: 'je_fm', kennung: 'foerderung-th-vorliefern', hoechstanteil: 'th-foerderung-bodenschonend-satz', befristet: 'wm-frl-th-bodenschonend-befristet-bis', antragsstelle: FORSTAMT, frist: null, bedingungen: [] },
  { massnahme: 'wegebau', gruppe: 'B', satz: 'anteil', kennung: 'foerderung-th-wegebau', kennungStrukturschwach: 'wm-frl-th-wegebau-strukturschwach', antragsstelle: PORTIA, frist: { art: 'zweckbindung', jahre: 'wm-frl-th-zweckbindung-wegebau' }, bedingungen: [] },
  { massnahme: 'kwm', gruppe: 'KWM', satz: 'je_ha_jahr', kennung: 'kwm-praemie-basis', antragsstelle: 'Bundesprogramm KWM (Antragsweg im Modul nicht hinterlegt)', frist: { art: 'verpflichtung', jahre: 'kwm-laufzeit' }, bedingungen: [] },
  { massnahme: 'waldumwelt_hiebsruhe', gruppe: 'WUM', satz: 'je_ha_jahr', kennung: 'bvei-wum-th-hiebsruhe', antragsstelle: 'Thüringer Waldumweltmaßnahmen (Antragsweg im Modul nicht hinterlegt)', frist: { art: 'verpflichtung', jahre: 'bvei-wum-th-bindung' }, bedingungen: [] },
];

export function regel(massnahme) {
  const r = REGELN.find((x) => x.massnahme === massnahme);
  if (!r) throw new Error(`Wirtschaftsmodul: keine Förderregel für „${massnahme}“.`);
  return r;
}

/**
 * Prüft die allgemeinen Förderbedingungen der Richtlinie (Abschnitt Waldbau).
 * @param {object} k { anteile?: { art: Prozent }, flaeche?, kahlschlagOhneSchadereignis?, nachbesserungNachVerbiss?, einzelschutzKunststoff? }
 * @returns {string[]} Verstöße
 */
export function pruefeBedingungen(zahlen, schluessel, k = {}) {
  const v = [];
  if (schluessel.includes('baumartenwahl') && k.anteile) {
    const laub = Object.entries(k.anteile)
      .filter(([art]) => ['buche', 'eiche', 'alh', 'aln'].includes(art))
      .reduce((s, [, a]) => s + a, 0);
    const min = zahlen.wert('foerderung-th-mindestanteil-laubholz');
    if (laub < min) v.push(`Laubholzanteil ${laub} % unter ${min} %`);
    if ((k.flaeche ?? 0) > 1) {
      const max = zahlen.wert('foerderung-th-max-anteil-je-baumart');
      for (const [art, a] of Object.entries(k.anteile)) if (a > max) v.push(`Anteil ${art} ${a} % über ${max} %`);
    }
  }
  if (schluessel.includes('kahlschlag') && k.kahlschlagOhneSchadereignis) v.push('Fläche nach Kahlschlag ohne Schadereignis');
  if (schluessel.includes('verbiss') && k.nachbesserungNachVerbiss) v.push('Nachbesserung nach Wildverbiss ist nicht förderfähig');
  if (schluessel.includes('kunststoff') && k.einzelschutzKunststoff) v.push('Einzelschutz aus Kunststoff ist nicht förderfähig');
  return v;
}

/**
 * Förderbetrag für eine Maßnahme.
 * @param {object} m { massnahme, stueck?, flaeche?, lfm?, fm?, ausgaben?, rotwild?, hoehe?, kulturjahr?,
 *                     standortheimisch?, strukturschwach?, jahr?, antragVorBeginn?: boolean, bedingungen?: object }
 * @returns {{ betrag, regel, kennungen, antragsstelle, antragspflicht: true, rechtsanspruch: false, frist, abgelehnt: string[], hinweise: string[] }}
 */
export function foerderbetrag(zahlen, m) {
  const r = regel(m.massnahme);
  const kennungen = [r.kennung];
  const hinweise = [];
  const abgelehnt = [];
  if (m.antragVorBeginn !== true) abgelehnt.push('Antrag muss vor Beginn des Vorhabens gestellt sein');
  abgelehnt.push(...pruefeBedingungen(zahlen, r.bedingungen, { flaeche: m.flaeche, ...(m.bedingungen || {}) }));
  let betrag = 0;
  switch (r.satz) {
    case 'je_stueck': {
      let id = r.kennung;
      if (r.kennungHoch && (m.hoehe ?? 0) >= 180) id = r.kennungHoch;
      else if (r.kennungHoch && m.hoehe != null && m.hoehe < 120) abgelehnt.push('Einzelschutz unter 120 cm Höhe: kein Satz hinterlegt');
      kennungen[0] = id;
      betrag = (m.stueck ?? 0) * zahlen.wert(id);
      break;
    }
    case 'je_ha':
      betrag = (m.flaeche ?? 0) * zahlen.wert(r.kennung);
      if (r.hoechstflaeche) {
        const max = zahlen.wert(r.hoechstflaeche);
        kennungen.push(r.hoechstflaeche);
        if (m.flaeche > max) {
          betrag = max * zahlen.wert(r.kennung);
          hinweise.push(`höchstens ${max} ha je Jahr`);
        }
      }
      break;
    case 'je_ha_jahr':
      if (r.hoechstjahre) {
        kennungen.push(r.hoechstjahre);
        const max = zahlen.wert(r.hoechstjahre);
        if (m.kulturjahr == null) hinweise.push(`nur in den ersten ${max} Jahren nach Begründung; Kulturjahr nicht angegeben`);
        else if (m.kulturjahr > max) abgelehnt.push(`Kulturjahr ${m.kulturjahr} nach den ersten ${max} Jahren`);
      }
      betrag = (m.flaeche ?? 0) * zahlen.wert(r.kennung);
      break;
    case 'je_lfm': {
      const id = m.rotwild && r.kennungRotwild ? r.kennungRotwild : r.kennung;
      kennungen[0] = id;
      betrag = (m.lfm ?? 0) * zahlen.wert(id);
      break;
    }
    case 'je_fm': {
      betrag = (m.fm ?? 0) * zahlen.wert(r.kennung);
      if (r.befristet) {
        kennungen.push(r.befristet);
        const bis = zahlen.wert(r.befristet);
        if (m.jahr == null) hinweise.push(`befristet bis 31.12.${bis}; Jahr nicht angegeben`);
        else if (m.jahr > bis) abgelehnt.push(`Fördertatbestand nur bis 31.12.${bis}`);
      }
      if (r.hoechstanteil) {
        kennungen.push(r.hoechstanteil);
        if (m.ausgaben == null) hinweise.push('Deckel (Anteil an den Ausgaben) ohne Ausgaben nicht geprüft');
        else betrag = Math.min(betrag, (m.ausgaben * zahlen.wert(r.hoechstanteil)) / 100);
      }
      break;
    }
    case 'anteil': {
      let id = r.kennung;
      if (m.standortheimisch && r.kennungStandortheimisch) id = r.kennungStandortheimisch;
      if (m.strukturschwach && r.kennungStrukturschwach) id = r.kennungStrukturschwach;
      kennungen[0] = id;
      if (m.ausgaben == null) throw new Error(`Wirtschaftsmodul: Förderung „${m.massnahme}“ braucht die förderfähigen Ausgaben.`);
      betrag = (m.ausgaben * zahlen.wert(id)) / 100;
      hinweise.push('Satz ist ein Höchstsatz („bis zu“)');
      break;
    }
    default:
      throw new Error(`Wirtschaftsmodul: unbekannte Satzart ${r.satz}`);
  }
  let frist = null;
  if (r.frist) {
    frist = { art: r.frist.art, jahre: zahlen.wert(r.frist.jahre) };
    kennungen.push(r.frist.jahre);
    if (r.frist.art === 'abnahme') {
      frist.hoechstens = zahlen.wert('wm-frl-th-abnahmezeitraum-max');
      kennungen.push('wm-frl-th-abnahmezeitraum-max');
    }
  }
  return {
    massnahme: m.massnahme,
    gruppe: r.gruppe,
    betrag: abgelehnt.length ? 0 : betrag,
    moeglich: betrag,
    kennungen,
    antragsstelle: r.antragsstelle,
    antragspflicht: true,
    rechtsanspruch: false,
    frist,
    abgelehnt,
    hinweise,
  };
}

/** Bagatellgrenze eines Antrags je Maßnahmenbereich (Thüringer Richtlinie). */
export function bagatellgrenze(zahlen, gruppe) {
  if (gruppe === 'A') return zahlen.wert('wm-frl-th-bagatelle-a');
  if (gruppe === 'E') return zahlen.wert('wm-frl-th-bagatelle-e');
  if (gruppe === 'KWM' || gruppe === 'WUM') return 0; // eigene Programme, Grenzen hier nicht hinterlegt
  return zahlen.wert('wm-frl-th-bagatelle-sonst');
}

/**
 * Ein Antrag fasst Maßnahmen zusammen; liegt die Summe eines Maßnahmenbereichs unter der Bagatellgrenze,
 * wird für diesen Bereich nichts ausgezahlt.
 */
export function antrag(zahlen, massnahmen) {
  const einzeln = massnahmen.map((m) => foerderbetrag(zahlen, m));
  const jeGruppe = {};
  for (const e of einzeln) jeGruppe[e.gruppe] = (jeGruppe[e.gruppe] || 0) + e.betrag;
  const unterBagatelle = Object.entries(jeGruppe)
    .filter(([g, s]) => s > 0 && s < bagatellgrenze(zahlen, g))
    .map(([g]) => g);
  for (const e of einzeln) {
    if (unterBagatelle.includes(e.gruppe) && e.betrag > 0) {
      e.abgelehnt.push(`Antragssumme Bereich ${e.gruppe} unter der Bagatellgrenze (${bagatellgrenze(zahlen, e.gruppe)} €)`);
      e.betrag = 0;
    }
  }
  return { einzeln, summe: einzeln.reduce((s, e) => s + e.betrag, 0), unterBagatelle };
}
