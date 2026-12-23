// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Schneedecke aus Tageswerten: einfaches Tagesgradverfahren (Spielannahme schneedecke-verfahren, geeicht mit
// werkzeug/eiche_wetter.mjs an DWD-Schneehöhen). Zustand: Wasserwert (mm) und Dichte (kg/m³).

import { annahme } from './kennzahlen.js';

/**
 * Schneehöhe je Tag (cm, Freifläche).
 * @param {Array<{ tmittel: number, niederschlag: number }>} tage in zeitlicher Folge
 * @param {number|null} hoehe_m Höhe des Orts; nur wirksam zusammen mit o.bezugshoehe_m (Höhe der Tageswerte)
 * @param {object} [o] { bezugshoehe_m, zustand: { wasser, dichte }, parameter }
 * @returns {number[]} cm je Tag; Eigenschaft `zustand` = Zustand am letzten Tag (für das Folgejahr)
 */
export function schneedecke(tage, hoehe_m = null, o = {}) {
  const P = o.parameter ?? annahme('schneedecke-verfahren');
  const dT = hoehe_m != null && o.bezugshoehe_m != null ? (o.bezugshoehe_m - hoehe_m) * annahme('tageswetter-hoehengradient') : 0;
  let wasser = o.zustand?.wasser ?? 0;
  let dichte = o.zustand?.dichte ?? P.dichte_neu;
  const cm = [];
  for (const d of tage) {
    const t = d.tmittel + dT;
    const p = d.niederschlag ?? 0;
    const schneeanteil = Math.min(1, Math.max(0, (P.grenze_c + P.uebergang_k - t) / (2 * P.uebergang_k)));
    const neu = p * schneeanteil;
    dichte = P.dichte_max - (P.dichte_max - dichte) * Math.exp(-P.setzung * (t > 0 ? P.setzung_tau : 1));
    if (neu > 0) {
      dichte = (wasser + neu) / (wasser / dichte + neu / P.dichte_neu);
      wasser += neu;
    }
    const waerme = Math.max(0, t);
    wasser = Math.max(0, wasser - P.schmelze_mm_je_k * waerme - P.regenschmelze * waerme * (p - neu));
    if (wasser < P.rest_mm) { wasser = 0; dichte = P.dichte_neu; }
    cm.push(100 * wasser / dichte);
  }
  Object.defineProperty(cm, 'zustand', { value: { wasser, dichte }, enumerable: false });
  return cm;
}
