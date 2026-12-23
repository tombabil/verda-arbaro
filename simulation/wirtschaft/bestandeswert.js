// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Bestandeswert junger und mittelalter Bestände nach dem Alterswertfaktorenverfahren (Blume'sche Formel) der sächsischen
// Waldwertermittlungsrichtlinien 2000 (Quelle smul-2000-waldwertr-sachsen, Abschnitt 3.2 und Anlage 8), mit den seit dem
// 01.04.2019 geltenden Alterswertfaktoren (Quelle nds-landesforsten-2019-alterswertfaktoren). Die Faktoren hängen nur vom
// Verhältnis Alter/Umtriebszeit ab; hier stehen eigene Näherungen (Annahmen sa-alterswertfaktor und, für die überholte
// Reihe von 1999, sa-alterswertfaktor-1999), nicht die Tafeln.

/** Baumartengruppe der Alterswertfaktoren (Zuordnung nach Anlage 8). */
export const ALTERSWERTGRUPPE = {
  fichte: 'fichte', tanne: 'fichte', douglasie: 'fichte', kiefer: 'kiefer', laerche: 'kiefer', buche: 'buche', alh: 'buche', aln: 'buche', eiche: 'eiche',
};

/** Wählbare Reihen der Alterswertfaktoren → Spielannahme mit den Beiwerten; Vorgabe 2019. */
export const ALTERSWERTREIHEN = { 2019: 'sa-alterswertfaktor', 1999: 'sa-alterswertfaktor-1999' };

/**
 * Alterswertfaktor (0–1) für Alter und Umtriebszeit in Jahren; außerhalb 0 ≤ Alter ≤ Umtriebszeit nicht definiert (null).
 * @param {string|number} reihe '2019' (Vorgabe) oder '1999' (überholt, für das Rechenbeispiel der Richtlinie von 2000)
 */
export function alterswertfaktor(zahlen, art, alter, umtriebszeit, reihe = '2019') {
  const annahme = ALTERSWERTREIHEN[reihe];
  if (!annahme) throw new Error(`Wirtschaftsmodul: unbekannte Reihe der Alterswertfaktoren „${reihe}“ (erlaubt: 2019, 1999).`);
  const gruppe = ALTERSWERTGRUPPE[art];
  if (!gruppe) throw new Error(`Wirtschaftsmodul: keine Alterswertfaktoren für „${art}“.`);
  if (!(umtriebszeit > 0) || !(alter >= 0) || alter > umtriebszeit) return null;
  const x = alter / umtriebszeit;
  const c = zahlen.eintrag(annahme).wert[gruppe];
  return x * (c[0] + x * (c[1] + x * (c[2] + x * c[3])));
}

/**
 * Bestandeswert in €/ha: Erwartungswert H = [(Au − c) · f + c] · B, mindestens der heutige Abtriebswert, falls angegeben.
 * Über der Umtriebszeit gilt der Abtriebswert (Anlage 8).
 * @param {object} b { art, alter, umtriebszeit, abtriebswertUmtrieb (Au, erntekostenfrei, €/ha), kulturkosten (c, €/ha),
 *   bestockung (B, im Umtriebsalter erwartet; Vorgabe 1), abtriebswert? (heute, erntekostenfrei, €/ha),
 *   reihe? (Alterswertfaktoren '2019' oder '1999') }
 * @returns {{ jeHa: number|null, erwartungswert: number|null, faktor: number|null, verfahren: string }}
 */
export function bestandeswert(zahlen, { art, alter, umtriebszeit, abtriebswertUmtrieb, kulturkosten, bestockung = 1, abtriebswert = null, reihe = '2019' }) {
  const f = alterswertfaktor(zahlen, art, alter, umtriebszeit, reihe);
  if (f == null) return { jeHa: abtriebswert, erwartungswert: null, faktor: null, verfahren: 'abtriebswert' };
  const h = ((abtriebswertUmtrieb - kulturkosten) * f + kulturkosten) * bestockung;
  if (abtriebswert != null && abtriebswert > h) return { jeHa: abtriebswert, erwartungswert: h, faktor: f, verfahren: 'abtriebswert' };
  return { jeHa: h, erwartungswert: h, faktor: f, verfahren: 'alterswertfaktor' };
}
