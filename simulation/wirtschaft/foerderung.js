// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Förderung als Regelwerk. Jede Regel beschreibt eine förderfähige Maßnahme mit Satz, Antragsweg,
// Bindungs- bzw. Abnahmefrist und Bedingungen. Sätze: Thüringer Richtlinie Forstwirtschaftliche
// Maßnahmen vom 29.07.2025 (Maßnahmenbereich A Waldbau, B Wegebau), Bundesprogramm Klimaangepasstes
// Waldmanagement (KWM) und Thüringer Waldumweltmaßnahmen.
//
// Förderung gibt es nur auf Antrag, gestellt vor Beginn des Vorhabens (Richtlinie VII.2); ein Rechtsanspruch
// besteht nicht. Antragsfristen (Anlage 2 der Richtlinie) liefert foerderfristen() als Auskunft; sie werden nicht geprüft.
// Stand 7: Thüringer Landesprogramm Extremwetter (programm 'lp', 2024–2027, Wiederbewaldung nach Kalamität, Besitz bis
// 20 ha) und alle drei Waldumweltmaßnahmen; Erstanträge für Waldumweltmaßnahmen sind seit 2026 nicht mehr möglich.
// Das Modul rechnet den höchstmöglichen Betrag; ob ein Antrag bewilligt wird, entscheidet das Spiel.

const FORSTAMT = 'örtlich zuständiges Forstamt der Landesforstanstalt (Antragsformular)';
const LP = 'Thüringer Landesprogramm Extremwetter (Antrag beim Forstamt, keine Antragsfristen)';
const WUM = 'Thüringer Waldumweltmaßnahmen (Auszahlungsantrag mit dem Sammelantrag)';
const LP_BEDINGUNGEN = ['lp_kalamitaet', 'lp_besitz', 'lp_laufzeit'];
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
  { massnahme: 'waldumwelt_hiebsruhe', gruppe: 'WUM', satz: 'je_ha_jahr', kennung: 'bvei-wum-th-hiebsruhe', antragsstelle: WUM, frist: { art: 'verpflichtung', jahre: 'bvei-wum-th-bindung' }, bedingungen: ['wum_erstantrag'] },
  // Stand 7: weitere Waldumweltmaßnahmen (feste Jahresbeträge, Richtlinie vom 24.01.2024, Anlage 3)
  { massnahme: 'waldumwelt_baumarten', gruppe: 'WUM', satz: 'je_ha_jahr', kennung: 'bvei-wum-th-baumarten', antragsstelle: WUM, frist: { art: 'verpflichtung', jahre: 'bvei-wum-th-bindung' }, bedingungen: ['wum_erstantrag'] },
  { massnahme: 'waldumwelt_niedermittelwald', gruppe: 'WUM', satz: 'je_ha_jahr', kennung: 'bvei-wum-th-niedermittelwald', antragsstelle: WUM, frist: { art: 'verpflichtung', jahre: 'bvei-wum-th-bindung' }, bedingungen: ['wum_erstantrag'] },
  // Stand 7: Landesprogramm Extremwetter (rein landesfinanziert, Wiederbewaldung nach Kalamität, Besitz bis 20 ha, bis 31.12.2027)
  { programm: 'lp', massnahme: 'pflanzung', gruppe: 'LP', satz: 'je_stueck', kennung: 'foerderung-th-lp-pflanzung', antragsstelle: LP, frist: null, bedingungen: ['baumartenwahl_lp', 'verbiss', ...LP_BEDINGUNGEN] },
  { programm: 'lp', massnahme: 'pflanzgut', gruppe: 'LP', satz: 'anteil', kennung: 'foerderung-th-lp-pflanzgut-anteil', antragsstelle: LP, frist: null, bedingungen: ['baumartenwahl_lp', ...LP_BEDINGUNGEN] },
  { programm: 'lp', massnahme: 'bodenvorbereitung', gruppe: 'LP', satz: 'je_ha', kennung: 'foerderung-th-lp-bodenvorbereitung', antragsstelle: LP, frist: null, bedingungen: [...LP_BEDINGUNGEN] },
  { programm: 'lp', massnahme: 'mulchen', gruppe: 'LP', satz: 'je_ha', kennung: 'foerderung-th-lp-mulchen', antragsstelle: LP, frist: null, bedingungen: [...LP_BEDINGUNGEN] },
  { programm: 'lp', massnahme: 'zaun', gruppe: 'LP', satz: 'je_lfm', kennung: 'foerderung-th-lp-zaun-rehwild', kennungRotwild: 'foerderung-th-lp-zaun-rotwild', antragsstelle: LP, frist: null, bedingungen: [...LP_BEDINGUNGEN] },
  { programm: 'lp', massnahme: 'hordengatter', gruppe: 'LP', satz: 'je_lfm', kennung: 'foerderung-th-lp-hordengatter', antragsstelle: LP, frist: null, bedingungen: [...LP_BEDINGUNGEN] },
  { programm: 'lp', massnahme: 'einzelschutz', gruppe: 'LP', satz: 'je_stueck', kennung: 'foerderung-th-lp-einzelschutz', annahmeHoch: 'lp_einzelschutz_ab_180_eur', antragsstelle: LP, frist: null, bedingungen: ['kunststoff', ...LP_BEDINGUNGEN] },
  { programm: 'lp', massnahme: 'kultursicherung', gruppe: 'LP', satz: 'je_ha_jahr', kennung: 'foerderung-th-lp-kultursicherung', hoechstjahre: 'wm-frl-th-kultursicherung-jahre', antragsstelle: LP, frist: null, bedingungen: [...LP_BEDINGUNGEN] },
  { programm: 'lp', massnahme: 'wegeinstandsetzung', gruppe: 'LP', satz: 'anteil', kennung: 'foerderung-th-lp-wegeinstandsetzung', antragsstelle: LP, frist: null, bedingungen: ['lp_kalamitaet', 'lp_laufzeit'] },
];

/** Förderprogramme (Stand 7): Richtlinie 2025 (Standard), Landesprogramm Extremwetter. KWM und WUM sind eigene Maßnahmen. */
export const PROGRAMME = ['frl', 'lp'];

export function regel(massnahme, programm = 'frl') {
  if (!PROGRAMME.includes(programm)) throw new Error(`Wirtschaftsmodul: unbekanntes Förderprogramm „${programm}“ (erlaubt: ${PROGRAMME.join(', ')}).`);
  const r = REGELN.find((x) => x.massnahme === massnahme && (x.programm ?? 'frl') === programm);
  if (!r) throw new Error(`Wirtschaftsmodul: keine Förderregel für „${massnahme}“${programm === 'frl' ? '' : ` im Programm „${programm}“`}.`);
  return r;
}

/** Programmstand 2026 (Spielannahme sa-foerderung-programmstand-2026). */
function programmstand(zahlen) {
  return zahlen.eintrag('sa-foerderung-programmstand-2026').wert;
}

/** Programme, die es gibt oder gab, die aber derzeit niemand beantragen kann: { schluessel: Grund } (KWM PLUS, NALAP). */
export function nichtAnbietbar(zahlen) {
  return { ...programmstand(zahlen).nicht_anbietbar };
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
  if (schluessel.includes('baumartenwahl_lp') && k.anteile) {
    const laub = Object.entries(k.anteile)
      .filter(([art]) => ['buche', 'eiche', 'alh', 'aln'].includes(art))
      .reduce((s, [, a]) => s + a, 0);
    const min = zahlen.wert('foerderung-th-lp-mindestanteil-laubholz');
    if (laub < min) v.push(`Laubholzanteil ${laub} % unter ${min} % (Landesprogramm)`);
    const fiMax = programmstand(zahlen).lp_fichte_max_prozent;
    if ((k.anteile.fichte ?? 0) > fiMax) v.push(`Fichtenanteil ${k.anteile.fichte} % über ${fiMax} % (Landesprogramm)`);
  }
  if (schluessel.includes('lp_kalamitaet') && k.nachKalamitaet !== true) v.push('Landesprogramm nur für Wiederbewaldung nach Kalamität (Schadereignis angeben)');
  if (schluessel.includes('lp_besitz')) {
    const max = programmstand(zahlen).lp_besitz_max_ha;
    if (k.besitzflaeche == null) v.push(`Landesprogramm nur bei Waldbesitz bis ${max} ha; Besitzfläche nicht angegeben`);
    else if (k.besitzflaeche > max) v.push(`Waldbesitz ${k.besitzflaeche} ha über ${max} ha (Landesprogramm)`);
  }
  if (schluessel.includes('lp_laufzeit') && k.jahr != null && k.jahr > programmstand(zahlen).lp_gueltig_bis) {
    v.push(`Landesprogramm gilt nur bis 31.12.${programmstand(zahlen).lp_gueltig_bis}`);
  }
  const wumAb = programmstand(zahlen).wum_keine_erstantraege_ab;
  if (schluessel.includes('wum_erstantrag') && wumAb != null && k.jahr != null && k.jahr >= wumAb && k.laufendeVerpflichtung !== true) {
    v.push(`Waldumweltmaßnahmen: seit ${programmstand(zahlen).wum_keine_erstantraege_ab} keine Erstanträge; ausgezahlt werden nur laufende Verpflichtungen`);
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
  const gesperrt = nichtAnbietbar(zahlen)[m.programm ?? m.massnahme];
  if (gesperrt) {
    return {
      massnahme: m.massnahme, gruppe: null, betrag: 0, moeglich: 0, kennungen: ['sa-foerderung-programmstand-2026'], antragsstelle: null,
      antragspflicht: true, rechtsanspruch: false, frist: null, abgelehnt: [gesperrt], hinweise: [],
    };
  }
  const r = regel(m.massnahme, m.programm ?? 'frl');
  const kennungen = [r.kennung];
  const hinweise = [];
  const abgelehnt = [];
  if (m.antragVorBeginn !== true) abgelehnt.push('Antrag muss vor Beginn des Vorhabens gestellt sein');
  const lpOderWum = r.bedingungen.some((b) => b.startsWith('lp_') || b === 'wum_erstantrag');
  if (lpOderWum) kennungen.push('sa-foerderung-programmstand-2026');
  abgelehnt.push(...pruefeBedingungen(zahlen, r.bedingungen, { flaeche: m.flaeche, jahr: m.jahr, besitzflaeche: m.besitzflaeche, laufendeVerpflichtung: m.laufendeVerpflichtung, ...(m.bedingungen || {}) }));
  if (r.bedingungen.includes('wum_erstantrag') && m.jahr == null && programmstand(zahlen).wum_keine_erstantraege_ab != null) hinweise.push(`Jahr nicht angegeben; Erstanträge für Waldumweltmaßnahmen sind seit ${programmstand(zahlen).wum_keine_erstantraege_ab} nicht mehr möglich`);
  if (r.gruppe === 'LP') {
    if (m.jahr == null) hinweise.push(`Jahr nicht angegeben; Landesprogramm gilt bis 31.12.${programmstand(zahlen).lp_gueltig_bis}`);
    hinweise.push('keine Doppelförderung derselben Maßnahme mit der Richtlinie 2025; Versicherungsleistungen mindern die förderfähigen Ausgaben');
  }
  let betrag = 0;
  switch (r.satz) {
    case 'je_stueck': {
      let id = r.kennung;
      let satz = null;
      if (r.kennungHoch && (m.hoehe ?? 0) >= 180) id = r.kennungHoch;
      else if (r.annahmeHoch && (m.hoehe ?? 0) >= 180) satz = programmstand(zahlen)[r.annahmeHoch];
      else if ((r.kennungHoch || r.annahmeHoch) && m.hoehe != null && m.hoehe < 120) abgelehnt.push('Einzelschutz unter 120 cm Höhe: kein Satz hinterlegt');
      kennungen[0] = id;
      betrag = (m.stueck ?? 0) * (satz ?? zahlen.wert(id));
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
  if (gruppe === 'LP') return zahlen.wert('foerderung-th-lp-bagatellgrenze');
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

// ---------------------------------------------------------------- Fristen (Stand 7, nur Auskunft)

// Kalenderrechnung ohne Uhrzeit (Gregorianischer Kalender).
function datum(jahr, tagImJahr) {
  const schalt = (jahr % 4 === 0 && jahr % 100 !== 0) || jahr % 400 === 0;
  const laengen = [31, schalt ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  let t = tagImJahr;
  let monat = 0;
  while (monat < 11 && t > laengen[monat]) t -= laengen[monat++];
  return `${String(t).padStart(2, '0')}.${String(monat + 1).padStart(2, '0')}.`;
}

/**
 * Antrags- und Nachweisfristen der Förderung in einem Jahr (Kalendertabelle der Wissensbasis, kal-frist-*), mit dem
 * Programmstand 2026 (sa-foerderung-programmstand-2026). Nur Auskunft für die Oberfläche; foerderbetrag() prüft keine Fristen.
 * @returns {{ programm: string, frist: string, tagImJahr: number[], datum: string[], gilt: boolean, hinweis: string|null, kennung: string }[]}
 */
export function foerderfristen(zahlen, jahr) {
  const ps = programmstand(zahlen);
  const zeile = (programm, frist, id, gilt = true, hinweis = null) => {
    const [a, b] = zahlen.spanne(id);
    const tage = a === b ? [a] : [a, b];
    // Tag im Jahr bezieht sich auf das Bezugsjahr der Kennzahl (2026, kein Schaltjahr); das Datum wird darin berechnet.
    const basis = Number(zahlen.eintrag(id).bezugsjahr);
    return { programm, frist, tagImJahr: tage, datum: tage.map((t) => datum(basis, t)), gilt, hinweis, kennung: id };
  };
  const aufgehoben = ps.frl_stichtage_aufgehoben_jahre.includes(jahr);
  const hinweisFrl = aufgehoben ? `Stichtage für ${ps.frl_stichtage_aufgehoben_gruppen.join(', ')} in ${jahr} aufgehoben; Online-Maßnahmen weiter zu diesen Terminen` : null;
  const liste = [
    zeile('frl', 'Antragsstichtag 1 (A, D, E; Einreichung Online-Maßnahmen)', 'kal-frist-foerderung-frl-forst-1', !aufgehoben, hinweisFrl),
    zeile('frl', 'Antragsstichtag 2', 'kal-frist-foerderung-frl-forst-2', !aufgehoben, hinweisFrl),
    zeile('frl', 'Antragsstichtag 3 (für Folgejahre)', 'kal-frist-foerderung-frl-forst-3', !aufgehoben, hinweisFrl),
    zeile('wum', 'Auszahlungsantrag mit dem Sammelantrag (nur laufende Verpflichtungen)', 'kal-frist-foerderung-wum-auszahlungsantrag', true,
      ps.wum_keine_erstantraege_ab != null && jahr >= ps.wum_keine_erstantraege_ab ? `seit ${ps.wum_keine_erstantraege_ab} keine Erstanträge; Auszahlung im Dezember` : 'Auszahlung im Dezember'),
    zeile('kwm', 'jährlicher Folgeantrag', 'kal-frist-kwm-folgeantrag'),
    zeile('kwm', 'Zertifikat als jährlicher Nachweis', 'kal-frist-foerderung-kwm-nachweis'),
  ];
  return liste;
}
