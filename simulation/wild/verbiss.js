// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Verbiss und Fegen an der Verjüngung je Baumart und Höhenklasse des Kerns.
//
//   Verbissdruck  B_k = Σ_a D_a · g_a · R_a(k) / B_ref        g_a = (Masse_a / Masse_Reh)^0,75
//   Verbissrate   λ = −ln(1 − p_ref,Art) · B^ε · H_k · V · W · S · F_Wolf     p = 1 − exp(−λ)
//                 B = Gesamtdruck aller Wildarten (Dichte), ε flach (sa-verbiss-dichte-exponent, Stand 22.12.2026),
//                 unter B_u (Untergrenze des häufigen Dichtebereichs, sa-verbiss-dichte-untergrenze) linear bis null,
//                 H_k = B_k / B Anteil des Drucks, der die Höhenklasse erreicht (linear); mit ε = 1 gilt die frühere
//                 Form λ = λ_ref · B_k · V · W · S
//                 p_ref = Leittriebverbiss BWI 2022 Thüringen (ungezäunt, ohne Einzelschutz), V = Angebot^(−δ),
//                 δ aus der BWI-Verjüngungsaufnahme (Verbiss hängt nur schwach von der Pflanzenzahl ab)
//   Schutz        p_Zaun = p · (1 − w_Zaun(t)),   p_Einzel = p · (1 − Anteil · w_Einzel)
//   Wirkung       Zuwachsfaktor = max(0, 1 − p · L_Art),   Zusatzsterben = c · f_Art · p² + Fegen · s_Fegen
//                 (L und f artweise seit 22.12.2026: sa-hoehenverlust-artweise, sa-zusatzsterben-artfaktor)
//
// D Dichte (Stück/100 ha), R Anteil der Höhenklasse in Äserhöhe, V Verdünnung, W Winter,
// S Schwerpunktbejagung, L verlorene Jahre Höhenzuwachs je Leittriebverbiss.
// Das Modul gibt Faktoren zurück und verändert die Verjüngung nicht (siehe KOPPLUNG.md).

import { PARAMETER, BAUMARTEN } from './parameter.js';
import { wolfVerbissFaktor } from './praedation.js';

/** Höhenklassen des Kerns (m); die oberste reicht bis zur Derbholzschwelle (Kern: 9 m angenommen). */
export const HOEHENKLASSEN = [[0.1, 0.5], [0.5, 1.3], [1.3, 3.0], [3.0, 6.0], [6.0, 9.0]];

const NADEL = new Set(['fichte', 'kiefer', 'laerche', 'douglasie', 'tanne']);

/** Gewicht einer Wildart im Verbissdruck relativ zum Reh (metabolische Körpermasse). */
export function verbissgewicht(art, P = PARAMETER) {
  const a = P.arten[art];
  if (!a.verbeisst) return 0;
  return Math.pow(a.koerpermasse / P.arten.reh.koerpermasse, P.verbiss.gewichtExponent);
}

/** Anteil einer Höhenklasse [lo, hi], der unter der Äserhöhe h liegt. */
export function erreichbarerAnteil(h, [lo, hi]) {
  if (h <= lo) return 0;
  if (h >= hi) return 1;
  return (h - lo) / (hi - lo);
}

/** Referenz-Verbissdruck: landesübliche Rehdichte plus Rotwild auf dem Flächenanteil der Einstandsgebiete. */
export function referenzDruck(P = PARAMETER) {
  return P.arten.reh.referenzdichte + P.population.anteilRotwildgebiete * P.arten.rot.referenzdichte * verbissgewicht('rot', P);
}

/** Verbissdruck je Höhenklasse relativ zum Referenzdruck (1 = landesüblich). */
export function verbissdruck(dichte, P = PARAMETER) {
  const bref = referenzDruck(P);
  return HOEHENKLASSEN.map((kl) => {
    let b = 0;
    for (const art of Object.keys(P.arten)) {
      const d = dichte[art] || 0;
      if (d <= 0) continue;
      b += d * verbissgewicht(art, P) * erreichbarerAnteil(P.arten[art].aeserhoehe, kl);
    }
    return b / bref;
  });
}

/** Gesamter Verbissdruck aller verbeißenden Arten relativ zum Referenzdruck (ohne Höhenklasse). */
export function verbissdruckGesamt(dichte, P = PARAMETER) {
  let b = 0;
  for (const art of Object.keys(P.arten)) b += (dichte[art] || 0) * verbissgewicht(art, P);
  return b / referenzDruck(P);
}

/** Verlorene Jahre Höhenzuwachs je Leittriebverbiss für eine Baumart. */
export function hoehenverlustJahre(art, P = PARAMETER) {
  if (art === 'tanne') return P.verbiss.hoehenverlustJahreTanne;
  return P.verbiss.hoehenverlustArt?.[art] ?? P.verbiss.hoehenverlustJahre;
}

/** Verdünnungsfaktor V = clamp(Angebot^(−δ)); Angebot 1 = übliche Verjüngungsdichte. */
export function verduennung(angebotsfaktor, P = PARAMETER) {
  const [lo, hi] = P.verbiss.verduennungGrenzen;
  const v = Math.pow(Math.max(angebotsfaktor, 1e-6), -P.verbiss.verduennungExponent);
  return Math.min(hi, Math.max(lo, v));
}

/** Wirksamkeit eines Zauns nach t Jahren: w(t) = w0 · (1 − u)^t. */
export function zaunWirksamkeit(alterJahre, gewartet = false, P = PARAMETER) {
  const u = gewartet ? P.schutz.zaunUndichtigkeitJahrGewartet : P.schutz.zaunUndichtigkeitJahr;
  return P.schutz.zaunWirksamkeitNeu * Math.pow(1 - u, Math.max(0, alterJahre));
}

/**
 * Angebotsfaktor aus der Verjüngungsschicht des Kerns (Stand Wildkopplung 2):
 *   Angebot = (S + max(0, N_BWI − S_ref)) / N_BWI
 * S = Pflanzen der Schicht in Äserhöhe (Klassen 1–2), S_ref = dieselbe Summe der Gleichgewichtsschicht des
 * Standorts (Kern: verjuengungReferenzAesung), N_BWI = gemessene mittlere Pflanzenzahl 20–130 cm der BWI 2022
 * Thüringen. Die Kernschicht enthält nur Pflanzen, die bis zum Einwuchs überleben; die übrigen gemessenen
 * Pflanzen in Äserhöhe (N_BWI − S_ref) stehen als Äsung trotzdem da (sa-aesung-verborgene-pflanzen).
 * Ohne Bezugsgröße gilt 1. Eine Pflanzung von 2 750/ha ergibt damit etwa 1,5, nicht 20.
 */
export function angebotsfaktorAusVerjuengung(verjuengung, referenzSumme, P = PARAMETER) {
  if (!verjuengung || !(referenzSumme > 0)) return 1;
  let s = 0;
  for (const art of Object.keys(verjuengung)) for (let k = 0; k < 2; k++) s += verjuengung[art][k]?.n || 0;
  const nBwi = P.verbiss.aesungspflanzenBwi;
  return (s + Math.max(0, nBwi - referenzSumme)) / nBwi;
}

/**
 * Verbiss je Baumart und Höhenklasse.
 * @param {object} o
 * @param {object} o.dichte Frühjahrsdichte je Wildart (Stück/100 ha)
 * @param {'mild'|'normal'|'streng'} [o.winter]
 * @param {number} [o.angebotsfaktor] 1 = übliche Verjüngungsdichte
 * @param {object} [o.schutz] { zaun: { alterJahre, gewartet } | null, einzelschutz: { art: Anteil }, schwerpunktbejagung }
 * @param {'keine'|'kerngebiet'|'ausweichgebiet'} [o.wolfLage] Verlagerung im Wolfsterritorium (Annahme, Standard keine)
 * @param {'oeffnung'} [o.ort] Raten in einer Lücke oder auf einer Freifläche statt im Mittel des Bestands (sa-verbiss-oeffnung)
 * @returns {{ druck: number[], arten: Object<string, Array<{klasse, verbiss, zuwachsfaktor, fegen, zusatzsterberate}>> }}
 */
export function verbiss(o, P = PARAMETER) {
  const druck = verbissdruck(o.dichte || {}, P);
  const gesamt = verbissdruckGesamt(o.dichte || {}, P);
  // B^ε · (B_k/B) = B_k · B^(ε−1); unter der Untergrenze B_u linear: B_u^ε · B_k / B_u (sa-verbiss-dichte-untergrenze)
  const bu = P.verbiss.dichteUntergrenze ?? 0;
  const dichteFaktor = gesamt <= 0 ? 0
    : gesamt >= bu ? Math.pow(gesamt, P.verbiss.dichteExponent) / gesamt
      : Math.pow(bu, P.verbiss.dichteExponent) / bu;
  const F = wolfVerbissFaktor(o.wolfLage, P);
  const W = P.verbiss.winter[o.winter || 'normal'];
  if (W == null) throw new Error(`Wildmodul: unbekannter Winter ${o.winter}`);
  const V = verduennung(o.angebotsfaktor ?? 1, P);
  const S = o.schutz?.schwerpunktbejagung ? P.verbiss.schwerpunktFaktor : 1;
  const zaun = o.schutz?.zaun ? zaunWirksamkeit(o.schutz.zaun.alterJahre || 0, !!o.schutz.zaun.gewartet, P) : 0;
  const einzel = o.schutz?.einzelschutz || {};
  const fegeDruck = fegedruck(o.dichte || {}, P);
  if (o.ort != null && o.ort !== 'oeffnung') throw new Error(`Wildmodul: unbekannter Ort ${o.ort}`);
  const arten = {};
  for (const art of BAUMARTEN) {
    const pref = P.verbiss.referenz[art];
    const lref = -Math.log(1 - pref);
    const L = hoehenverlustJahre(art, P);
    const O = o.ort === 'oeffnung' ? P.verbiss.oeffnungFaktor[art] : 1;
    const c = P.verbiss.mehrfachSterben * (P.verbiss.sterbeFaktor?.[art] ?? 1);
    arten[art] = HOEHENKLASSEN.map((kl, k) => {
      let p = 1 - Math.exp(-lref * druck[k] * dichteFaktor * V * W * S * F * O);
      p *= 1 - zaun;
      const geschuetzt = (einzel[art] || 0) * erreichbarerAnteil(P.schutz.einzelschutzHoehe, kl);
      p *= 1 - geschuetzt * P.schutz.einzelschutzWirksamkeit;
      let f = 0;
      if (P.fegen.bevorzugt.includes(art)) {
        f = (1 - Math.exp(-(-Math.log(1 - P.fegen.rate)) * fegeDruck)) * ueberlappung(P.fegen.hoehenBereich, kl);
        f *= (1 - zaun) * (1 - geschuetzt * P.schutz.einzelschutzWirksamkeit);
      }
      return {
        klasse: kl,
        verbiss: p,
        zuwachsfaktor: Math.max(0, 1 - p * L),
        fegen: f,
        zusatzsterberate: Math.min(1, c * p * p + f * P.fegen.sterben),
      };
    });
  }
  return { druck, druckGesamt: gesamt, dichteExponent: P.verbiss.dichteExponent, wolfFaktor: F, winter: W, verduennung: V,
    zaunWirksamkeit: zaun, arten, nadelholz: [...NADEL] };
}

/** Fegedruck relativ zur Referenz: Rehdichte plus Rotwild (Hirsche fegen ebenfalls), wie Verbissdruck gewichtet. */
export function fegedruck(dichte, P = PARAMETER) {
  const b = (dichte.reh || 0) + (dichte.rot || 0) * verbissgewicht('rot', P);
  return b / referenzDruck(P);
}

function ueberlappung([a, b], [lo, hi]) {
  const o = Math.max(0, Math.min(b, hi) - Math.max(a, lo));
  return o / (hi - lo);
}
