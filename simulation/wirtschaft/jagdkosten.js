// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Jagdkosten (Stand 9, 22.12.2026): Beträge für Jagdvorgänge des Spiels aus den Kennzahlen des Kostenblocks `jagd`
// und `bauwerke` (kostenbloecke.js). Rechnung nur für die Auskunft und für Buchungen außerhalb des Jahresabschlusses;
// jahresabschluss() bleibt unverändert. Jeder Posten trägt Kennungen, Spanne, Preisstand und die Kennzeichnung als
// Schätzung. Nicht umgerechnet: Jeder Betrag gilt mit dem Preisstand seiner Kennzahl.
//   Einrichtung:          Stück × Kaufpreis bzw. Materialpreis der Bauart (Spannenmitte, sa-spanne-mitte)
//   Kirrung:              Anzahl × Futterkosten je Jahr bei üblicher Menge (sa-jagdkosten-kirrmenge) × Tage/365
//   Gesellschaftsjagd:    Hunde × Tagessatz + neue Böcke × Bockpreis (sa-jagdkosten-bock-spanne) + Material Eigenbau;
//                         Schützengeld nur als Spielereingabe; Teilnehmerbeiträge durchlaufend (sa-jagdkosten-beitraege-durchlaufend)
//   Niederwild-Treibjagd: Teilnehmerbeitrag durchlaufend; eigene Kosten nicht belegt

const STATUS = ['belegt', 'schaetzung'];

/** Bauarten von Ansitz- und Drückjagdeinrichtungen → Kennung des Preises (Kauf oder Material) und der Nutzungsdauer. */
export const JAGDEINRICHTUNGEN = {
  kombisitz: { kennung: 're-ansitz-kombisitz-material', name: 'Kombisitz (Eigenbau, Material)', eigenbau: true },
  kanzel: { kennung: 'bw-kanzel-faustpreis', name: 'geschlossene Kanzel (Kauf, Faustzahl)' },
  kanzel_holz: { kennung: 'bw-kanzel-holz-herstellerpreis', name: 'geschlossene Holzkanzel 2,5–5,5 m (Herstellerpreis)', nutzungsdauer: 'bw-kanzel-holz-afa' },
  kanzel_stahl: { kennung: 'bw-kanzel-stahl-herstellerpreis', name: 'Kanzel mit Stahlunterbau 4,5 m (Herstellerpreis)', nutzungsdauer: 'bw-kanzel-stahl-afa' },
  kanzel_fahrbar: { kennung: 'bw-kanzel-fahrbar-preis', name: 'fahrbare Kanzel auf Anhänger (Händlerpreis, netto)' },
  offener_sitz: { kennung: 'bw-offener-sitz-faustpreis', name: 'offener überdachter Hochsitz um 2 m (Kauf, Faustzahl)' },
  leiter: { kennung: 'bw-leiter-faustpreis', name: 'Ansitzleiter (Kauf, Faustzahl)' },
  drueckjagdbock: { kennung: 'ja-bj-drueckjagdbock-preis', zweit: 'go-bock-kaufpreis', name: 'Drückjagdbock (Kauf, ohne Aufstellen)' },
  drueckjagdbock_eigenbau: { kennung: 'bw-drueckjagdbock-eigenbau-material', name: 'Drückjagdbock (Eigenbau, Material)', eigenbau: true },
};

/** Posten aus einer Kennzahl: Menge × Satz (Wert oder Spannenmitte) mit Spanne, Preisstand und Kennzeichnung. */
function posten(zahlen, was, id, menge, faktor = 1) {
  const e = zahlen.eintrag(id);
  if (!STATUS.includes(e.status)) throw new Error(`Wirtschaftsmodul: Kennzahl „${id}“ hat Status ${e.status}; für Jagdkosten nur belegt oder Schätzung.`);
  const satz = zahlen.wert(id);
  const [lo, hi] = zahlen.spanne(id);
  return {
    was,
    menge,
    satz,
    einheit: e.einheit,
    betrag: menge * satz * faktor,
    spanne: [menge * lo * faktor, menge * hi * faktor],
    preisstand: e.bezugsjahr ?? null,
    geltung: e.geltung ?? null,
    status: e.status,
    schaetzung: e.status === 'schaetzung',
    kennungen: [id, ...(typeof e.wert === 'number' ? [] : ['sa-spanne-mitte'])],
  };
}

function summe(liste) {
  return {
    betrag: liste.reduce((s, p) => s + p.betrag, 0),
    spanne: [liste.reduce((s, p) => s + p.spanne[0], 0), liste.reduce((s, p) => s + p.spanne[1], 0)],
  };
}

function anzahl(x, name) {
  const n = x ?? 0;
  if (!(Number.isFinite(n) && n >= 0)) throw new Error(`Wirtschaftsmodul: ${name} muss eine Zahl ab 0 sein.`);
  return n;
}

function bockKauf(zahlen, n) {
  // sa-jagdkosten-bock-spanne: Satz aus der jüngeren Kennzahl, Spanne über beide
  zahlen.eintrag('sa-jagdkosten-bock-spanne');
  const p = posten(zahlen, 'Drückjagdböcke kaufen', 'ja-bj-drueckjagdbock-preis', n);
  const zweit = zahlen.spanne('go-bock-kaufpreis');
  p.spanne = [Math.min(p.spanne[0], n * zweit[0]), Math.max(p.spanne[1], n * zweit[1])];
  p.kennungen.push('go-bock-kaufpreis', 'sa-jagdkosten-bock-spanne');
  return p;
}

/**
 * Kosten eines Jagdvorgangs.
 * @param {object} zahlen Zahlenzugriff (standardZahlen())
 * @param {object} v Vorgang:
 *   { art: 'einrichtung', typ (Schlüssel aus JAGDEINRICHTUNGEN), stueck? (1) }
 *   { art: 'kirrung', anzahl? (1), tage? (365) }
 *   { art: 'gesellschaftsjagd', hunde?, boeckeKauf?, boeckeEigenbau?, schuetzen?, schuetzengeld? (EUR je Schütze, Spielereingabe) }
 *   { art: 'treibjagd_niederwild', schuetzen? }
 * @returns {{ art, betrag, spanne, posten: object[], einnahmen: { betrag, spanne, posten }, durchlaufend: object[],
 *   vergleich: object[], nutzungsdauer?: object, kennungen: string[], schaetzung: boolean, hinweise: string[] }}
 *   betrag: Summe der Ausgaben (EUR, Preisstand je Posten); einnahmen nur aus Spielereingaben; durchlaufend:
 *   Beiträge der Teilnehmer, die eine nicht bezifferte Ausgabe (Verpflegung) decken und nicht gebucht werden.
 */
export function jagdkosten(zahlen, v) {
  const aus = [];
  const ein = [];
  const durch = [];
  const vergleich = [];
  const hinweise = [];
  let nutzungsdauer;
  switch (v?.art) {
    case 'einrichtung': {
      const d = JAGDEINRICHTUNGEN[v.typ];
      if (!d) throw new Error(`Wirtschaftsmodul: unbekannte Jagdeinrichtung „${v.typ}“ (erlaubt: ${Object.keys(JAGDEINRICHTUNGEN).join(', ')}).`);
      const n = anzahl(v.stueck ?? 1, 'stueck');
      aus.push(v.typ === 'drueckjagdbock' ? bockKauf(zahlen, n) : posten(zahlen, d.name, d.kennung, n));
      aus[0].was = d.name;
      if (d.eigenbau) hinweise.push('Eigenbau: nur Material, ohne Arbeitszeit und ohne eigenes Holz.');
      if (d.nutzungsdauer) {
        const e = zahlen.eintrag(d.nutzungsdauer);
        nutzungsdauer = { jahre: zahlen.wert(d.nutzungsdauer), kennung: d.nutzungsdauer, art: 'steuerliche Nutzungsdauer (AfA), keine gemessene Haltbarkeit', status: e.status };
      }
      break;
    }
    case 'kirrung': {
      const n = anzahl(v.anzahl ?? 1, 'anzahl');
      const tage = anzahl(v.tage ?? 365, 'tage');
      zahlen.eintrag('sa-jagdkosten-kirrung-tage');
      const menge = zahlen.wert('nhb-kirrmenge-je-kirrung');
      const anteil = menge / zahlen.eintrag('sa-jagdkosten-kirrmenge').wert.hoechstmenge_kg_je_jahr;
      const p = posten(zahlen, 'Kirrfutter (Getreide, Erzeugerpreis)', 're-kirr-futterkosten-jahr-th-max', n, (anteil * tage) / 365);
      p.spanne[1] /= anteil; // oben: volle Tageshöchstmenge
      p.kg = (n * menge * tage) / 365;
      p.kennungen.push('nhb-kirrmenge-je-kirrung', 'sa-jagdkosten-kirrmenge', 'sa-jagdkosten-kirrung-tage');
      p.tage = tage;
      aus.push(p);
      hinweise.push('Gerechnet mit rund 81 kg Getreide je Kirrung und Jahr (Befragung in Bayern) zum Erzeugerpreis. Schöpfst du die erlaubte Tagesmenge jeden Tag aus, kostet es gut das Vierfache; im Handel ist Getreide teurer.');
      break;
    }
    case 'gesellschaftsjagd': {
      const hunde = anzahl(v.hunde, 'hunde');
      const kauf = anzahl(v.boeckeKauf, 'boeckeKauf');
      const eigen = anzahl(v.boeckeEigenbau, 'boeckeEigenbau');
      const schuetzen = anzahl(v.schuetzen, 'schuetzen');
      if (hunde > 0) aus.push(posten(zahlen, 'Hundegeld (Stöberhunde, je Hund und Tag)', 'jv-hund-meute-tagessatz', hunde));
      if (kauf > 0) aus.push(bockKauf(zahlen, kauf));
      if (eigen > 0) aus.push(posten(zahlen, 'Drückjagdböcke im Eigenbau (Material)', 'bw-drueckjagdbock-eigenbau-material', eigen));
      if (v.schuetzengeld != null) {
        const g = anzahl(v.schuetzengeld, 'schuetzengeld');
        ein.push({ was: 'Schützengeld (deine Festsetzung)', menge: schuetzen, satz: g, betrag: schuetzen * g, spanne: [schuetzen * g, schuetzen * g], kennungen: [], schaetzung: false });
        const lo = zahlen.wert('ja-bj-schuetzengeld-thueringenforst-2013');
        const hi = zahlen.wert('ja-bj-teilnahme-hessenforst-hochwild');
        if (g < lo || g > hi) hinweise.push(`Belegt sind Schützengelder von ${lo} € (ThüringenForst, Mindestwert 2013) bis ${hi} € (Hessen-Forst 2023, Hochwild); dein Betrag liegt außerhalb.`);
      }
      if (schuetzen > 0) {
        zahlen.eintrag('sa-jagdkosten-beitraege-durchlaufend');
        const b = posten(zahlen, 'Teilnehmerbeitrag für Verpflegung und Hundegeld (Beispiel eines Reviers)', 'jv-drueckjagd-teilnehmerbeitrag-nrw', schuetzen);
        b.kennungen.push('sa-jagdkosten-beitraege-durchlaufend');
        durch.push(b);
        const o = zahlen.eintrag('ja-bj-kosten-je-jagd-offenburg');
        vergleich.push({ was: o.groesse, betrag: zahlen.wert('ja-bj-kosten-je-jagd-offenburg'), einheit: o.einheit, preisstand: o.bezugsjahr ?? null, kennungen: ['ja-bj-kosten-je-jagd-offenburg'], schaetzung: o.status === 'schaetzung' });
      }
      hinweise.push('Nicht belegt und nicht gerechnet: Verpflegung, Treiberentschädigung, Verkehrssicherung, Tierarzt für verletzte Hunde.');
      break;
    }
    case 'treibjagd_niederwild': {
      const schuetzen = anzahl(v.schuetzen, 'schuetzen');
      if (schuetzen > 0) {
        zahlen.eintrag('sa-jagdkosten-beitraege-durchlaufend');
        const b = posten(zahlen, 'Teilnehmerbeitrag für Mittag- und Treiberessen (Revierbeispiel)', 'tn-teilnehmerbeitrag', schuetzen);
        b.kennungen.push('sa-jagdkosten-beitraege-durchlaufend');
        durch.push(b);
      }
      hinweise.push('Eigene Kosten einer Niederwild-Treibjagd (Hunde, Treiber, Verpflegung) sind nicht belegt; der Beitrag der Schützen deckt im Beispiel nur das Essen.');
      break;
    }
    default:
      throw new Error(`Wirtschaftsmodul: unbekannter Jagdvorgang „${v?.art}“ (erlaubt: einrichtung, kirrung, gesellschaftsjagd, treibjagd_niederwild).`);
  }
  const s = summe(aus);
  const e = summe(ein);
  const alle = [...aus, ...ein, ...durch];
  const r = {
    art: v.art,
    betrag: s.betrag,
    spanne: s.spanne,
    posten: aus,
    einnahmen: { betrag: e.betrag, spanne: e.spanne, posten: ein },
    durchlaufend: durch,
    vergleich,
    kennungen: [...new Set([...alle, ...vergleich].flatMap((p) => p.kennungen))],
    schaetzung: alle.some((p) => p.schaetzung),
    hinweise,
  };
  if (nutzungsdauer) r.nutzungsdauer = nutzungsdauer;
  return r;
}
