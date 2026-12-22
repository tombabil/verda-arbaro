// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Kostenblöcke (Stand 7): belegte Kosten und Erlöse für spätere Spielmechaniken, noch ohne Spieloberfläche und ohne
// Rechnung im Jahresabschluss. Jeder Block nennt den Eintrag der Wissensbasis und die Kennungen (einzeln oder als
// Präfix). Geliefert werden nur Kennzahlen mit Status „belegt“ oder „schaetzung“ (Schätzungen gekennzeichnet), jeweils
// mit Preisstand (Bezugsjahr der Kennzahl). Spielannahme sa-kostenbloecke-auswahl.

import { KENNZAHLENDATEIEN } from './daten.js';

const STATUS = ['belegt', 'schaetzung'];
const ALLE = () => Object.values(KENNZAHLENDATEIEN).flat();

export const KOSTENBLOECKE = {
  bauwerke: {
    titel: 'Bauwerke und Anlagen im Revier (Kosten, Nutzungsdauer, Unterhalt)',
    eintrag: 'wissen/betrieb/bauwerke-und-anlagen-im-revier.md',
    praefixe: ['bw-'],
    kennungen: ['re-ansitz-kombisitz-material', 're-kammer-wildkammer-neubau', 're-kammer-container-4x2'],
  },
  versicherungen: {
    titel: 'Versicherungen (Beiträge, Versicherungssummen, Selbstbehalt)',
    eintrag: 'wissen/alltag/versicherungen.md',
    praefixe: ['rn-kosten-vsdw-', 'vr-waldbrand-', 'vr-versicherte-privatwaldflaeche-'],
    kennungen: ['rn-kosten-haftpflicht-fbg-gruppentarif-th', 'rn-kosten-waldbrand-fbg-gruppentarif-th', 'rn-kosten-waldbrand-fbg-versicherungssumme', 'bvei-haftpflicht-deckung-vsdw'],
  },
  rechtsstreit: {
    titel: 'Rechtsschutz und Streitkosten (Gebühren, Prozesskosten erster Instanz, Wartezeit)',
    eintrag: 'wissen/alltag/rechtsschutz-und-streitkosten.md',
    praefixe: ['vr-gkg-', 'vr-rvg-', 'vr-prozesskosten-', 'vr-jagd-rechtsschutz-'],
    kennungen: ['vr-rechtsschutz-wartezeit'],
  },
  jagd: {
    titel: 'Jagdkosten und -erlöse (Bewegungsjagd, Jagdschein, Entgelte, Wildkammer, Aufwand je Stück)',
    eintrag: 'wissen/wild-jagd/jagdaufwand-und-erfolg.md, bewegungsjagd-organisation-und-zahlen.md, jaeger-zahl-kosten-zeitbudget.md, jagdhunde.md, kirrung-fuetterung-luderplatz.md; wissen/verfahren/gesellschaftsjagd-ablauf-und-organisation.md, treibjagd-niederwild.md',
    praefixe: ['ja-bj-', 'jv-ansitz-'],
    kennungen: [
      'ja-aufwand-ansitze-je-stueck-regie-rlp',
      'jv-hundegeld-thueringenforst', 'jv-hund-hundegeld-baysf', 'jv-drueckjagd-teilnehmerbeitrag-nrw',
      'ja-jaeger-jagdschein-1j-th', 'ja-jaeger-jagdschein-3j-th', 'ja-jaeger-ausbildungskosten', 'ja-jaeger-ausgaben-jahr',
      'ja-jaeger-tvl-eg5-min', 'ja-jaeger-tvl-eg8-max', 'ja-jaeger-haftpflicht-personen-min',
      'ja-jaeger-abschuss-rehbock-baysf', 'ja-jaeger-abschuss-rothirsch-faktor-baysf', 'ja-jaeger-fuehrungsentgelt-baysf',
      'jv-baysf-entgelt-erlaubnis-3mon', 'rn-kosten-pirschbezirk-entgelt-min-th', 'rn-kosten-jagderlaubnis-maijagd-th',
      'bvei-jagderlaubnis-mv-landeswald', 'bvei-jagdpacht-mv-landeswald',
      'ja-wildkammer-versorgungskosten', 'ja-wildkammer-mobile-kuehlzelle',
      'wa-muffel-trophaeenpreis-landesforst-2013', 'wa-muffel-premiumjagd-erlegung-iib-2013', 'wa-muffel-premiumjagd-erlegung-i-2013',
      // Stand 9: Kirrfutter, Stöberhunde, Drückjagdbock (Zweitwert), Teilnehmerbeitrag Niederwild-Treibjagd
      're-kirr-futterkosten-jahr-th-max', 'jv-hund-meute-tagessatz', 'go-bock-kaufpreis', 'tn-teilnehmerbeitrag',
    ],
  },
  weidepflege: {
    titel: 'Weidehaltung: Pacht, Tierseuchenkasse, Tierkörperbeseitigung, Zaun, Herdenschutz, Haftungsfälle',
    eintrag: 'wissen/offenland/weidehaltung-pflichten-kosten.md',
    praefixe: ['wt-pk-'],
    kennungen: [],
  },
  nebennutzungen: {
    titel: 'Nebennutzungen: Weihnachtsbaumkultur, Schnittgrün, Saatgutpacht',
    eintrag: 'wissen/oekonomie/weihnachtsbaeume-schmuckreisig.md',
    praefixe: ['nn-wb-', 'nn-saat-'],
    kennungen: [],
  },
};

/**
 * Einträge eines Kostenblocks. Kennungen über Präfix werden in den geladenen Kennzahlendateien gesucht
 * (`kennzahlen`: Liste von Kennzahlen; ohne Angabe alle Dateien aus daten.js).
 * @returns {{ block: string, titel: string, eintrag: string, posten: object[], ausgelassen: { kennung: string, status: string }[] }}
 */
export function kostenblock(zahlen, name, kennzahlen = ALLE()) {
  const b = KOSTENBLOECKE[name];
  if (!b) throw new Error(`Wirtschaftsmodul: unbekannter Kostenblock „${name}“ (erlaubt: ${Object.keys(KOSTENBLOECKE).join(', ')}).`);
  zahlen.eintrag('sa-kostenbloecke-auswahl');
  const ids = new Set(b.kennungen);
  for (const k of kennzahlen) if (k && k.id && b.praefixe.some((p) => k.id.startsWith(p))) ids.add(k.id);
  const posten = [];
  const ausgelassen = [];
  for (const id of [...ids].sort()) {
    const e = zahlen.eintrag(id);
    if (!STATUS.includes(e.status)) {
      ausgelassen.push({ kennung: id, status: e.status });
      continue;
    }
    posten.push({
      kennung: id,
      groesse: e.groesse,
      wert: typeof e.wert === 'number' ? e.wert : null,
      spanne: Array.isArray(e.spanne) ? e.spanne : null,
      einheit: e.einheit,
      preisstand: e.bezugsjahr ?? null,
      geltung: e.geltung ?? null,
      status: e.status,
      schaetzung: e.status === 'schaetzung',
      quelle: e.quelle ?? null,
      fundstelle: e.fundstelle ?? null,
    });
  }
  return { block: name, titel: b.titel, eintrag: b.eintrag, posten, ausgelassen };
}

/** Alle Kostenblöcke. */
export function kostenbloecke(zahlen, kennzahlen = ALLE()) {
  return Object.fromEntries(Object.keys(KOSTENBLOECKE).map((n) => [n, kostenblock(zahlen, n, kennzahlen)]));
}
