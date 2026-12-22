// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Jagd als Zahlen: Jagdrechtsform, Abschussplan-Regeln, Abschussgliederung, Wildbret.
// Nur Regeln aus der Wissensbasis (ThJG, ThJGAVO, BJagdG; Einträge unter wissen/wild-jagd/),
// keine eigene Rechtsauslegung. Beschreibung der Normen, keine Rechtsberatung.

import { PARAMETER, WILDARTEN, kennwert } from './parameter.js';

// Kirrung in Thüringen (ThJGAVO § 15, Stand 22.12.2026; Eintrag kirrung-thueringen)
const KIRRUNG = Object.freeze({
  ersteFlaeche: 150,
  anzahlErste: kennwert('jv-kirrung-anzahl-erste-150ha'),
  abstandGrenzeM: kennwert('jv-kirrung-abstand-grenze'),
  getreideKgTag: kennwert('jv-kirrung-getreide-max-tag'),
  andereKg: kennwert('jv-kirrung-andere-max'),
});

/**
 * Jagdrechtsform nach der zusammenhängenden Eigentumsfläche (Thüringen: Eigenjagdbezirk ab 75 ha,
 * thjg-2025 § 8 Abs. 1; sonst Mitglied der Jagdgenossenschaft, bjagdg-2026 §§ 8–9).
 * @returns {'eigenjagd'|'jagdgenossenschaft'}
 */
export function jagdrecht(zusammenhaengendHa, P = PARAMETER) {
  return zusammenhaengendHa >= P.recht.eigenjagdMindestgroesse ? 'eigenjagd' : 'jagdgenossenschaft';
}

/**
 * Was der Spieler beim Abschuss bestimmen kann. In der Jagdgenossenschaft stellt der Pächter den Plan
 * im Einvernehmen mit dem Jagdvorstand auf (thjg-2025 § 32 Abs. 1); der Spieler wirkt nur mittelbar
 * (Stimme in der Genossenschaft nach Köpfen und Fläche, bjagdg-2026 § 9 Abs. 3).
 */
export function abschussBestimmung(revier) {
  return revier.jagdrecht === 'eigenjagd'
    ? { bestimmtSelbst: true, wege: ['selbst jagen', 'Jäger anstellen', 'verpachten (dann Einvernehmen beim Plan)'] }
    : { bestimmtSelbst: false, wege: ['Stimme in der Jagdgenossenschaft (Köpfe und Fläche)', 'Einvernehmen des Jagdvorstands zum Plan', 'Wildschaden anmelden'] };
}

/**
 * Planart je Wildart und Lage. Schwarzwild ohne Plan (Mindestabschuss möglich, thjg-2025 § 32 Abs. 8);
 * Rehwild Mindestabschuss; Rot-, Dam-, Muffelwild außerhalb der Einstandsgebiete ohne Zahl im
 * Verhältnis 1 : 4 (thjgavo-2026 § 21).
 */
export function planart(art, revier, P = PARAMETER) {
  if (art === 'schwarz') return { art: 'ohne_plan' };
  if (art === 'reh') return { art: 'mindestabschuss' };
  const imEinstand = art === 'rot' ? revier.rotwildgebiet != null
    : art === 'dam' ? !!revier.damwildvorkommen : !!revier.muffelvorkommen;
  if (!imEinstand) return { art: 'ohne_zahl', maennlichJeWeiblichOderJung: P.recht.verhaeltnisAusserhalb };
  return { art: 'abschussplan' };
}

/** Teilt einen Abschuss (Stück) nach der Richtwert-Gliederung der Verordnung auf. */
export function abschussGliederung(art, stueck, P = PARAMETER) {
  const g = P.arten[art].gliederung;
  return { jung: stueck * g.jung, weiblich: stueck * g.weiblich, maennlich: stueck * g.maennlich };
}

/**
 * Prüft einen dreijährigen Abschussplan gegen die Strecken: je Jahr ein Drittel, ±30 % zulässig,
 * im Gesamtzeitraum auszugleichen (thjgavo-2026 § 12 Abs. 1). Beim Mindestabschuss zählt nur die
 * Untergrenze.
 * @param {number} plan3 Abschuss für drei Jahre (Stück)
 * @param {number[]} strecken bisherige Jahresstrecken (bis zu drei)
 * @param {boolean} [mindest] Mindestabschuss (Rehwild)
 */
export function pruefeAbschussplan(plan3, strecken, mindest = false, P = PARAMETER) {
  const drittel = plan3 / P.recht.planLaufzeit;
  const tol = P.recht.jahresabweichung;
  const jahre = strecken.map((s, i) => {
    const unten = drittel * (1 - tol);
    const oben = mindest ? Infinity : drittel * (1 + tol);
    return { jahr: i + 1, strecke: s, unten, oben, imRahmen: s >= unten && s <= oben };
  });
  const summe = strecken.reduce((t, s) => t + s, 0);
  const abgeschlossen = strecken.length >= P.recht.planLaufzeit;
  return {
    jahresziel: drittel,
    jahre,
    summe,
    erfuellt: abgeschlossen ? summe >= plan3 : null,
    rest: Math.max(0, plan3 - summe),
  };
}

/**
 * Wildbret (kg, aufgebrochen) je Art aus einer Strecke. `abschuss[art]` ist entweder eine Stückzahl
 * (dann nach der Richtwert-Gliederung aufgeteilt) oder { jung, weiblich, maennlich }.
 */
export function wildbret(abschuss, P = PARAMETER) {
  const kg = {};
  for (const a of WILDARTEN) {
    const x = abschuss[a] || 0;
    const kl = typeof x === 'number' ? abschussGliederung(a, x, P) : x;
    const w = P.arten[a].wildbret;
    kg[a] = (kl.jung || 0) * w.jung + (kl.weiblich || 0) * w.weiblich + (kl.maennlich || 0) * w.maennlich;
  }
  return kg;
}

/**
 * Höchstzahl der Kirrungen nach Thüringer Recht: auf den ersten 150 ha zusammenhängender bejagbarer
 * Fläche zwei, je weitere volle 150 ha eine mehr (jv-kirrung-anzahl-erste-150ha; Umformung im Eintrag
 * kirrung-thueringen). Die 150 ha stehen in der Kennung selbst.
 */
export function kirrungenZulaessig(flaecheHa) {
  if (!(flaecheHa > 0)) return 0;
  const K = KIRRUNG;
  return K.anzahlErste + Math.max(0, Math.floor((flaecheHa - K.ersteFlaeche) / K.ersteFlaeche));
}

/**
 * Prüft Kirrungen eines Reviers. Liefert Gründe in der Du-Form; verbietet nichts selbst.
 * @param {{flaeche_ha:number, anzahl:number, abstaendeGrenzeM?:number[], getreideKgTag?:number,
 *   andereKg?:number, schutzgebiet?:boolean}} e  Mengen je Kirrung; schutzgebiet: Kirrung in befriedetem
 *   Bezirk, Naturschutzgebiet, geschütztem Biotop oder Naturwaldparzelle
 * @returns {{zulaessig:boolean, hoechstzahl:number, gruende:object[]}}
 */
export function pruefeKirrung(e) {
  const K = KIRRUNG;
  const gruende = [];
  const grund = (regel, text) => gruende.push({ regel, text, beleg: regel === 'schutzgebiet' ? 'ThJGAVO § 16' : 'ThJGAVO § 15' });
  const hoechst = kirrungenZulaessig(e.flaeche_ha);
  if ((e.anzahl ?? 0) > hoechst) grund('anzahl', `Auf ${Math.round(e.flaeche_ha)} ha darfst du höchstens ${hoechst} Kirrungen anlegen, nicht ${e.anzahl}.`);
  const zuNah = (e.abstaendeGrenzeM || []).filter((m) => m < K.abstandGrenzeM).length;
  if (zuNah) grund('abstand', `${zuNah === 1 ? 'Eine Kirrung liegt' : `${zuNah} Kirrungen liegen`} näher als ${K.abstandGrenzeM} m an der Reviergrenze.`);
  if ((e.getreideKgTag ?? 0) > K.getreideKgTag) grund('getreide', `Du darfst je Kirrung höchstens ${K.getreideKgTag} kg Getreide am Tag ausbringen.`);
  if ((e.andereKg ?? 0) > K.andereKg) grund('menge', `Obst, Hackfrüchte, Eicheln, Kastanien und Druschabfälle zusammen höchstens ${K.andereKg} kg je Kirrung.`);
  if (e.schutzgebiet) grund('schutzgebiet', 'In befriedeten Bezirken, Naturschutzgebieten, geschützten Biotopen und Naturwaldparzellen darfst du nicht kirren.');
  return { zulaessig: gruende.length === 0, hoechstzahl: hoechst, gruende };
}
