// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Gekoppelte Prüfläufe Wild → Kern (Verjüngungsschicht des echten Kerns, Faktoren dieses Moduls,
// Äsungsangebot wie im Betriebsmodul aus der Kernschicht). Kein Test; benutzt von kopplung.test.js und
// bericht_kopplung.js. Der Betrieb wird nur aufgerufen, nicht verändert.
//
// 1. Buchen-Altbestand (Buche, Ertragstafel bu-h285, 110 Jahre) mit Schirmhieb auf 20 % Licht (Jahr 1)
//    und 40 % (Jahr 11), Naturverjüngung aus Buche, Eiche, Edellaubholz und Tanne: Startkohorte je Art
//    gleich groß in der untersten Klasse, Samenhintergrund zu gleichen Teilen. Revier 1 000 ha Eigenjagd,
//    nur Rehwild, Abschuss als Vielfaches des Gleichgewichtsabschusses bei Referenzdichte.
// 2. Szenario „Wenige Hektar“ (Betriebsmodul) mit und ohne Zaun: Zustand der Verjüngung im Fichtenbestand.

import * as K from '../../kern/index.js';
import * as W from '../index.js';
import { reihe } from '../../kern/test/hilfen.js';

export const BUCHENLAUF_ARTEN = ['buche', 'eiche', 'alh', 'tanne'];

/** Kennzahlen der Verjüngungsschicht je Art: Pflanzen je ha, über 1,3 m, mittlere Höhe (Klassenmitten). */
export function schichtKennzahlen(bestand, arten) {
  const hk = K.HOEHENKLASSEN;
  const mitte = hk.map(([lo, hi]) => (lo + (hi ?? 9)) / 2);
  const aus = {};
  for (const a of arten) {
    const kl = bestand.verjuengung[a];
    const n = kl.reduce((s, k) => s + k.n, 0);
    const ueber = kl.reduce((s, k, i) => s + (hk[i][0] >= 1.3 ? k.n : 0), 0);
    const h = n > 0 ? kl.reduce((s, k, i) => s + k.n * mitte[i], 0) / n : 0;
    const baeume = bestand.baeume.filter((b) => b.art === a && b.alter <= 60).reduce((s, b) => s + b.n, 0) / bestand.flaeche;
    aus[a] = { n, ueber13: ueber, hoehe: h, einwuchsBaeume: baeume };
  }
  const summe = arten.reduce((s, a) => s + aus[a].n + aus[a].einwuchsBaeume, 0);
  const summeUeber = arten.reduce((s, a) => s + aus[a].ueber13 + aus[a].einwuchsBaeume, 0);
  for (const a of arten) {
    aus[a].anteil = summe > 0 ? (aus[a].n + aus[a].einwuchsBaeume) / summe : 0;
    aus[a].anteilUeber13 = summeUeber > 0 ? (aus[a].ueber13 + aus[a].einwuchsBaeume) / summeUeber : 0;
  }
  return aus;
}

/**
 * Buchen-Altbestand mit Naturverjüngung.
 * @param {object} o
 * @param {boolean} o.zaun gewarteter Zaun ab Jahr 1
 * @param {number} o.abschussFaktor Abschuss = Faktor × Gleichgewichtsabschuss bei Referenzdichte
 * @param {number[]} o.stichjahre
 * @param {number} [o.startkohorte] Pflanzen je ha und Art in der untersten Klasse am Start
 * @param {object} [o.P] Parametersatz des Wildmoduls
 */
export function buchenLauf({ zaun = false, abschussFaktor = 1, stichjahre = [10, 20], startkohorte = 2500, P = W.PARAMETER, dichteFest = null, angebotFn = W.angebotsfaktorAusVerjuengung } = {}) {
  const zufall = K.erzeugeZufall(7);
  const t = (x) => reihe(`et-bu-h285-${x}`).get(110);
  const hintergrund = Object.fromEntries(BUCHENLAUF_ARTEN.map((a) => [a, 0.25]));
  const b = K.ausErtragstafel({
    art: 'buche', flaeche: 1, alter: 110, jahr: 0, N: t('stammzahl'), dg: t('dg'), dweise: t('dweise'),
    oberhoehe: t('oberhoehe'), mittelhoehe: t('mittelhoehe'),
    standort: { bonitaet: 28.5, ansamungQuelle: 'buchen_dauerwald', ansamungHintergrund: hintergrund, zuwachsniveau: '2002-2012' }, zufall,
  });
  for (const a of BUCHENLAUF_ARTEN) b.verjuengung[a][0] = { n: startkohorte, alter: 2 };
  const revier = W.erzeugeRevier({ flaeche_ha: 1000, zusammenhaengend_ha: 1000 }, P);
  const gg = W.gleichgewichtsAbschuss('reh', P.arten.reh.referenzdichte, P) * 10; // Stück auf 1 000 ha
  const ref = K.verjuengungReferenzAesung(b.standort);
  const aus = {};
  const dichteVerlauf = [];
  const maxJ = Math.max(...stichjahre);
  for (let j = 1; j <= maxJ; j++) {
    if (j === 1) K.schirmhieb(b, { zielLicht: 20 });
    if (j === 11) K.schirmhieb(b, { zielLicht: 40 });
    const dichte = dichteFest ?? W.dichten(revier);
    dichteVerlauf.push(dichte.reh);
    const angebot = angebotFn(b.verjuengung, ref, P);
    const v = W.verbiss({ dichte, angebotsfaktor: angebot, schutz: zaun ? { zaun: { alterJahre: j - 1, gewartet: true } } : {} }, P);
    K.schritt(b, j, zufall, { wild: v.arten });
    if (!dichteFest) W.wildJahr(revier, { abschuss: { reh: abschussFaktor * gg } }, null, P);
    if (stichjahre.includes(j)) aus[j] = { arten: schichtKennzahlen(b, BUCHENLAUF_ARTEN), rehdichte: dichte.reh, angebot, verbiss: Object.fromEntries(BUCHENLAUF_ARTEN.map((a) => [a, v.arten[a][0].verbiss])) };
  }
  return { stich: aus, dichteVerlauf };
}

/** Äsungsangebot wie bis zur Wildkopplung 2 (Schicht in Äserhöhe / Gleichgewicht), nur für Vergleiche. */
export function angebotAlt(verjuengung, ref) {
  let s = 0;
  for (const art of Object.keys(verjuengung)) for (let k = 0; k < 2; k++) s += verjuengung[art][k]?.n || 0;
  return ref > 0 ? s / ref : 1;
}

/** Parametersatz wie bis zur Wildkopplung 2 (Verbiss 2013, δ = 0,5), nur für Vergleiche. */
export function parameterAlt() {
  return W.erzeugeParameter({ verbiss: { referenz: W.PARAMETER.verbiss.referenz2013, verduennungExponent: 0.5 } });
}

/**
 * Einzelversuch nach dem Muster der Zaunversuche: Fichten-Altbestand (fi-h31, 80 Jahre) per Schirmhieb auf
 * ein festes Bodenlicht gestellt, je Art `pflanzen` Pflanzen/ha in die unterste Klasse gepflanzt, Wilddichte
 * fest, ohne Ansamung. Rückgabe je Art: lebende Pflanzen (Schicht + eingewachsene Bäume) und mittlere Höhe.
 */
export function einzelversuch({ arten = ['tanne'], pflanzen = 1000, licht = 10, dichte, zaun = false, jahre = 20, P = W.PARAMETER, angebotFn = W.angebotsfaktorAusVerjuengung } = {}) {
  const zufall = K.erzeugeZufall(3);
  const t = (x) => reihe(`et-fi-h31-${x}`).get(80);
  const b = K.ausErtragstafel({
    art: 'fichte', flaeche: 1, alter: 80, jahr: 0, N: t('stammzahl'), dg: t('dg'), dweise: t('dweise'),
    oberhoehe: t('oberhoehe'), mittelhoehe: t('mittelhoehe'), standort: { bonitaet: 31, ansamung: 0, zuwachsniveau: '2002-2012' }, zufall,
  });
  K.schirmhieb(b, { zielLicht: licht });
  for (const a of arten) b.verjuengung[a][0] = { n: pflanzen, alter: 2 };
  const ref = K.verjuengungReferenzAesung(b.standort);
  for (let j = 1; j <= jahre; j++) {
    const angebot = angebotFn(b.verjuengung, ref, P);
    const v = W.verbiss({ dichte, angebotsfaktor: angebot, schutz: zaun ? { zaun: { alterJahre: j - 1, gewartet: true } } : {} }, P);
    K.schritt(b, j, zufall, { wild: v.arten });
  }
  const k = schichtKennzahlen(b, arten);
  return Object.fromEntries(arten.map((a) => [a, { leben: k[a].n + k[a].einwuchsBaeume, hoehe: k[a].hoehe, ueber13: k[a].ueber13 + k[a].einwuchsBaeume }]));
}

/**
 * Szenario „Wenige Hektar“: Zustand von Tanne und Buche im Fichtenbestand nach den Stichjahren.
 * @param {'fichtenumbau_zaun'|'fichtenumbau_ohne_zaun'} plan
 */
export async function wenigeHektar(plan, stichjahre = [10, 20], startwert = 1) {
  const { SZENARIEN, planFuerJahr } = await import('../../betrieb/szenarien/index.js');
  const { lauf } = await import('../../betrieb/index.js');
  const s = SZENARIEN['wenige-hektar'];
  const p = s.plaene[plan];
  const aus = {};
  const maxJ = Math.max(...stichjahre);
  lauf({ ...s.betrieb, optionen: { ...(s.betrieb.optionen || {}), vorratswertAlle: 0 } }, (t, betrieb) => {
    if (stichjahre.includes(t - 1)) {
      const B = betrieb.bestaende.find((x) => x.id === 'fichte');
      aus[t - 1] = schichtKennzahlen(B.bestand, ['tanne', 'buche']);
    }
    return planFuerJahr(p, t);
  }, { jahre: maxJ + 1, startwert });
  return aus;
}
