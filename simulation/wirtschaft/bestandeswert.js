// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Bestandeswert junger und mittelalter Bestände nach dem Alterswertfaktorenverfahren (Blume'sche Formel) der sächsischen
// Waldwertermittlungsrichtlinien 2000 (Quelle smul-2000-waldwertr-sachsen, Abschnitt 3.2 und Anlage 8). Die Alterswert-
// faktoren hängen dort nur vom Verhältnis Alter/Umtriebszeit ab; hier steht eine eigene Näherung
// (Annahme sa-alterswertfaktor), nicht die Tafel.

/** Baumartengruppe der Alterswertfaktoren (Zuordnung nach Anlage 8). */
export const ALTERSWERTGRUPPE = {
  fichte: 'fichte', tanne: 'fichte', douglasie: 'fichte', kiefer: 'kiefer', laerche: 'kiefer', buche: 'buche', alh: 'buche', aln: 'buche', eiche: 'eiche',
};

/** Alterswertfaktor (0–1) für Alter und Umtriebszeit in Jahren; außerhalb 0 ≤ Alter ≤ Umtriebszeit nicht definiert (null). */
export function alterswertfaktor(zahlen, art, alter, umtriebszeit) {
  const gruppe = ALTERSWERTGRUPPE[art];
  if (!gruppe) throw new Error(`Wirtschaftsmodul: keine Alterswertfaktoren für „${art}“.`);
  if (!(umtriebszeit > 0) || !(alter >= 0) || alter > umtriebszeit) return null;
  const x = alter / umtriebszeit;
  const c = zahlen.eintrag('sa-alterswertfaktor').wert[gruppe];
  return x * (c[0] + x * (c[1] + x * (c[2] + x * c[3])));
}

/**
 * Bestandeswert in €/ha: Erwartungswert H = [(Au − c) · f + c] · B, mindestens der heutige Abtriebswert, falls angegeben.
 * Über der Umtriebszeit gilt der Abtriebswert (Anlage 8).
 * @param {object} b { art, alter, umtriebszeit, abtriebswertUmtrieb (Au, erntekostenfrei, €/ha), kulturkosten (c, €/ha),
 *   bestockung (B, im Umtriebsalter erwartet; Vorgabe 1), abtriebswert? (heute, erntekostenfrei, €/ha) }
 * @returns {{ jeHa: number|null, erwartungswert: number|null, faktor: number|null, verfahren: string }}
 */
export function bestandeswert(zahlen, { art, alter, umtriebszeit, abtriebswertUmtrieb, kulturkosten, bestockung = 1, abtriebswert = null }) {
  const f = alterswertfaktor(zahlen, art, alter, umtriebszeit);
  if (f == null) return { jeHa: abtriebswert, erwartungswert: null, faktor: null, verfahren: 'abtriebswert' };
  const h = ((abtriebswertUmtrieb - kulturkosten) * f + kulturkosten) * bestockung;
  if (abtriebswert != null && abtriebswert > h) return { jeHa: abtriebswert, erwartungswert: h, faktor: f, verfahren: 'abtriebswert' };
  return { jeHa: h, erwartungswert: h, faktor: f, verfahren: 'alterswertfaktor' };
}
