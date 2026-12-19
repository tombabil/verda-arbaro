// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Kosten: Holzernte nach Verfahren (einschließlich Rücken bis zur Waldstraße), Kultur und Pflege,
// Wege, jährliche Fixkosten. Alle Beträge in EUR; Steuern werden nicht gerechnet (nur Hinweistext).

import { artInfo, summen } from './sortierung.js';

export const VERFAHREN = ['harvester', 'motormanuell', 'seilkran', 'gebirgsharvester', 'pferd'];

const HARVESTER_STUETZSTELLEN = ['0-13', '0-31', '0-47', '0-77', '1-2'];

function interpoliereLogLog(punkte, x) {
  const xs = punkte.map((p) => p[0]);
  const xc = Math.min(Math.max(x, xs[0]), xs[xs.length - 1]);
  for (let i = 0; i < punkte.length - 1; i++) {
    const [x0, y0] = punkte[i];
    const [x1, y1] = punkte[i + 1];
    if (xc >= x0 && xc <= x1) {
      const t = (Math.log(xc) - Math.log(x0)) / (Math.log(x1) - Math.log(x0));
      return Math.exp(Math.log(y0) + t * (Math.log(y1) - Math.log(y0)));
    }
  }
  return punkte[punkte.length - 1][1];
}

/**
 * Harvester mit Forwarder: Kosten je Fm nach Stückvolumen (Bayern, Lohn- und Preisstand 2011),
 * log-log interpoliert zwischen den Stützstellen der Tabelle, zuzüglich Unternehmergewinn.
 * kosten = Gesamtkosten(Stückvolumen) · (1 + Unternehmerzuschlag)
 */
export function harvesterkosten(zahlen, stueckmasse) {
  zahlen.eintrag('sa-harvester-preisstand-2011');
  zahlen.eintrag('sa-stueckmasse-vfm');
  const punkte = HARVESTER_STUETZSTELLEN.map((s) => [Number(s.replace('-', '.')), zahlen.wert(`wm-hf-gesamtkosten-sv-${s}`)]);
  const zuschlag = zahlen.wert('ve-hf-unternehmerzuschlag') / 100;
  const ausserhalb = stueckmasse < punkte[0][0] || stueckmasse > punkte[punkte.length - 1][0];
  return { satz: interpoliereLogLog(punkte, stueckmasse) * (1 + zuschlag), ausserhalb };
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

/** Kostensatz EUR je Fm (verkaufte Menge) für einen Baum. */
export function erntekostensatz(zahlen, verfahren, { art, bhd, stueckmasse }) {
  switch (verfahren) {
    case 'harvester':
      return { ...harvesterkosten(zahlen, stueckmasse), kennung: 've-hf-*' };
    case 'motormanuell': {
      if (bhd < zahlen.wert('sa-motormanuell-schwachholz-bhd')) {
        return { satz: zahlen.wert('erntekosten-fva-motormanuell-schwachholz'), kennung: 'erntekosten-fva-motormanuell-schwachholz' };
      }
      const id = artInfo(zahlen, art).gruppe === 'nadel' ? 'erntekosten-fva-motormanuell-nadelholz' : 'erntekosten-fva-motormanuell-laubholz';
      return { satz: zahlen.wert(id), kennung: id };
    }
    case 'seilkran':
      return { satz: zahlen.wert('pk-erntekosten-th-seilkran-gebirgsharvester-2023-mittel'), kennung: 'pk-erntekosten-th-seilkran-gebirgsharvester-2023-mittel' };
    case 'gebirgsharvester':
      return { satz: zahlen.wert('pk-erntekosten-th-gebirgsharvester-2025'), kennung: 'pk-erntekosten-th-gebirgsharvester-2025' };
    case 'pferd':
      return { satz: zahlen.wert('th-pferd-gesamtverfahren-runkel'), kennung: 'th-pferd-gesamtverfahren-runkel' };
    default:
      throw new Error(`Wirtschaftsmodul: unbekanntes Ernteverfahren „${verfahren}“ (erlaubt: ${VERFAHREN.join(', ')}).`);
  }
}

/**
 * Erntekosten für sortierte Bäume (Ergebnisse von sortiereBaum).
 * @param {object[]} sortiert
 * @param {{ zahlen, verfahren?: string, gelaende?: object, kostenFaktor?: number }} o
 */
export function erntekosten(sortiert, { zahlen, verfahren = null, gelaende = {}, kostenFaktor = 1 }) {
  let summe = 0;
  let menge = 0;
  const warnungen = new Set();
  const jeVerfahren = {};
  for (const e of sortiert) {
    const v = verfahren || waehleVerfahren(zahlen, e.art, gelaende);
    for (const w of pruefeVerfahren(zahlen, v, gelaende, e.bhd)) warnungen.add(w);
    const s = erntekostensatz(zahlen, v, e);
    if (s.ausserhalb) warnungen.add(`harvester: Stückmasse ${e.stueckmasse.toFixed(2)} Vfm außerhalb der Leistungstafel (0,13–1,2), Randwert verwendet`);
    const vk = summen(e).verkauf;
    const betrag = vk * s.satz * kostenFaktor;
    summe += betrag;
    menge += vk;
    jeVerfahren[v] = (jeVerfahren[v] || 0) + betrag;
  }
  return { summe, menge, jeFm: menge > 0 ? summe / menge : 0, jeVerfahren, warnungen: [...warnungen] };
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
      const lfm = m.lfm ?? zaunlaenge(zahlen, m.flaeche);
      return r(m.flaeche * zahlen.wert('jagd-schutz-stuetzenzaun-je-ha'), 'schutz', ['jagd-schutz-stuetzenzaun-je-ha'], { flaeche: m.flaeche, lfm });
    }
    case 'einzelschutz':
      return r(m.stueck * zahlen.wert('jagd-schutz-wuchshuelle-ohne-abbau'), 'schutz', ['jagd-schutz-wuchshuelle-ohne-abbau'], { stueck: m.stueck, hoehe: m.hoehe });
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
      return r(m.laenge * zahlen.wert('th-wegeneubau-staatswald-2013'), 'wege', ['th-wegeneubau-staatswald-2013'], { laenge: m.laenge });
    default:
      throw new Error(`Wirtschaftsmodul: unbekannte Maßnahme „${m.art}“.`);
  }
}

/** Weglänge eines Betriebs: Vorgabe oder Ersatz über die Wegedichte (Spielannahme sa-wegedichte-ersatz). */
export function weglaenge(zahlen, betrieb) {
  if (betrieb.weglaenge != null) return betrieb.weglaenge;
  zahlen.eintrag('sa-wegedichte-ersatz');
  return betrieb.flaeche * zahlen.wert('ve-weg-dichte-privatwald-sachsen');
}

// ---------------------------------------------------------------- jährliche Fixkosten

/** Grundsteuer A (Bundesmodell): Fläche × Bewertungsfaktor × Kapitalisierungsfaktor × Messzahl × Hebesatz. */
export function grundsteuer(zahlen, { flaeche, wuchsgebiet, hebesatz = null, kleineGemeinde = false }) {
  const bf = zahlen.wert(`rn-kosten-grundsteuer-bewertungsfaktor-wg${wuchsgebiet}`);
  const kap = zahlen.wert('rn-kosten-grundsteuer-kapitalisierungsfaktor');
  const messzahl = zahlen.wert('kauf-grundsteuer-a-messzahl') / 1000;
  const hs =
    hebesatz ??
    zahlen.wert(kleineGemeinde ? 'rn-kosten-grundsteuer-a-hebesatz-th-2025-gemeinden-unter-1000' : 'rn-kosten-grundsteuer-a-hebesatz-th-2025');
  return flaeche * bf * kap * messzahl * (hs / 100);
}

/** Beitrag zur landwirtschaftlichen Berufsgenossenschaft (SVLFG), reiner Forstbetrieb. */
export function berufsgenossenschaft(zahlen, flaeche) {
  if (flaeche <= zahlen.wert('alltag-svlfg-befreiung-grenze')) return 0;
  if (flaeche > 5) zahlen.eintrag('sa-svlfg-ber-ueber-5ha');
  const grund = zahlen.wert('alltag-svlfg-grundbeitrag-min-2025');
  const risiko = flaeche * zahlen.wert('alltag-svlfg-ber-je-ha-bis-5') * zahlen.wert('alltag-svlfg-wert-ber-forst-2025');
  const ohne = grund + risiko;
  const mit = grund + risiko * (1 - zahlen.wert('alltag-svlfg-bundesmittel-quote-2025') / 100);
  return Math.max(mit, Math.min(ohne, zahlen.wert('alltag-svlfg-bundesmittel-untergrenze')));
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
 * @param {{ flaeche, wuchsgebiet, hebesatz?, kleineGemeinde?, betreuung?, fbg?, wbv?, versicherung?, zertifizierung?, weglaenge? }} b
 */
export function fixkosten(zahlen, b) {
  const p = [];
  const add = (unterart, betrag, kennungen) => p.push({ art: 'ausgabe', gruppe: 'fixkosten', unterart, betrag, kennungen });
  add('grundsteuer', grundsteuer(zahlen, b), [`rn-kosten-grundsteuer-bewertungsfaktor-wg${b.wuchsgebiet}`, 'rn-kosten-grundsteuer-kapitalisierungsfaktor', 'kauf-grundsteuer-a-messzahl', 'rn-kosten-grundsteuer-a-hebesatz-th-2025']);
  add('berufsgenossenschaft', berufsgenossenschaft(zahlen, b.flaeche), ['alltag-svlfg-*']);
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

/** Steuern rechnet das Modul nicht. Schnittstelle für einen Hinweistext in der Oberfläche. */
export function steuerhinweis() {
  return (
    'Steuern sind nicht berechnet. Holzerlöse unterliegen der Einkommensteuer (Land- und Forstwirtschaft); ' +
    'Umsatzsteuer, Pauschalierung, Tarifermäßigung bei Kalamitätsnutzung und steuerfreie Rücklagen hängen vom ' +
    'Einzelfall ab. Die Preise und Kosten des Modells sind Nettowerte, soweit die Quellen das angeben; bei ' +
    'mehreren Werten ist die Umsatzsteuer in der Quelle nicht genannt.'
  );
}
