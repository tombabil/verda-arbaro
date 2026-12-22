// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Sturm, zweistufig:
//  1. Grundlast jedes Jahr (Einzel- und Nesterwürfe): je Baum p = r_Gruppe / V_Gruppe · f_H(h) / f̄_H · f_Standort,
//     r_Gruppe = Thüringer Sturmholz je ha der Holzartengruppe 2020–2025 (Jahre ohne Großsturm),
//     V_Gruppe = Hektarvorrat der Gruppe.
//  2. Großsturm mit Wahrscheinlichkeit p_G je Jahr (dokumentierte Thüringer Stürme ab rund 1 Mio. fm);
//     Schwere = Schadholz eines gezogenen dokumentierten Sturms. Anteil geschädigter Fläche = Kyrill-Anteil ·
//     Schadholz / Kyrill-Schadholz. Ein Bestand wird mit diesem Anteil · M_Bestand / M_Land getroffen
//     (M = Sturmholzrate je ha nach Artenmischung, Höhe und Standort); im getroffenen Bestand fällt je ha
//     so viel Holz wie bei Kyrill, verteilt nach Gefährdung der Bäume.
//  Stand 5: mittelstarke Stürme als Jahreszuschlag auf die Grundlast (grossereignisse.js, grundlastFaktor).

import { wert, wahl, annahme, kennzahl } from './kennzahlen.js';
import { abgang, bestandsgroessen, begrenze } from './hilfen.js';

const RATE = { fichte: 'rn-wind-je-ha-fichte-2020-2025-th', kiefer: 'rn-wind-je-ha-kiefer-2020-2025-th', buche_slh: 'rn-wind-je-ha-buche-slh-2020-2025-th' };

export function gruppe(art) {
  const g = annahme('sturm-artgruppen')[art];
  if (!g) throw new Error(`Artengruppe ohne Sturmzuordnung: ${art}`);
  return g;
}

/** Sturmholz je ha und Jahr der Gruppe einer Art (m³/ha). */
export function gruppenrate(art, ratenWahl = 'wert') {
  return wahl(RATE[gruppe(art)], ratenWahl);
}

/** Hektarvorrat der Gruppe (Spielannahme vorrat-bezug-nicht-fichte). */
export function gruppenvorrat(art) {
  return gruppe(art) === 'fichte' ? wert('wt-fichte-vorrat-bwi3') : wert(annahme('vorrat-bezug-nicht-fichte'));
}

/** Höhenfaktor (relativ, 1 ab Plateau). */
export function hoehenfaktor(h) {
  const h0 = wert('rn-sturm-oberhoehe-zunahme');
  const h1 = wert('rn-sturm-oberhoehe-plateau');
  const u = annahme('sturm-hoehenfaktor-unten');
  return u + (1 - u) * begrenze((h - h0) / (h1 - h0), 0, 1);
}

const NADEL = new Set(['fichte', 'tanne', 'douglasie', 'kiefer', 'laerche']);

/** Standortfaktor des Bestands und Laubholzfaktor je Art. */
export function standortfaktor(kontext = {}) {
  let f = 1;
  if (kontext.vernaesst) f *= annahme('sturm-faktor-vernaesst');
  const g = annahme('sturm-auflichtung-grenzen');
  const aufgelichtet = kontext.randlage
    || (kontext.jahreSeitEingriff != null && kontext.jahreSeitEingriff <= g.jahre
      && (kontext.entnommenerGrundflaechenanteil ?? 0) >= g.entnommener_grundflaechenanteil);
  if (aufgelichtet) f *= annahme('sturm-faktor-auflichtung');
  return f;
}

function laubfaktor(art, anteile) {
  if (!NADEL.has(art)) return 1;
  let laub = 0;
  for (const [a, x] of Object.entries(anteile)) if (!NADEL.has(a)) laub += x;
  return laub >= wahl('rn-sturm-laubholzbeimischung-stabil', 'unten') / 100 ? annahme('sturm-faktor-laubholzbeimischung') : 1;
}

/** Gefährdungsgewicht eines Baums (m³ Sturmholz je ha und Jahr, auf den Baum bezogen). */
function baumrate(b, anteile, fs, ratenWahl) {
  return gruppenrate(b.art, ratenWahl) * (hoehenfaktor(b.hoehe) / annahme('sturm-hoehenfaktor-landesmittel')) * fs * laubfaktor(b.art, anteile);
}

/** Schadholzmenge einer Kennzahl in Mio. fm (die Sturm-Kennzahlen sind teils in fm, teils in Mio. fm angegeben). */
export function inMioFm(kennung) {
  const e = kennzahl(kennung).einheit;
  if (e === 'Mio. fm' || e === 'Mio. Fm') return wert(kennung);
  if (e === 'fm' || e === 'Fm') return wert(kennung) / 1e6;
  throw new Error(`unerwartete Einheit ${e} bei ${kennung}`);
}

/** Großsturm der Region in diesem Jahr (oder null). */
export function grosssturm(grad, zufall) {
  const p = wahl('em-grosssturm-haeufigkeit-1946-2025-th', grad.raten);
  if (!(zufall() < p)) return null;
  const faelle = Object.entries(annahme('sturm-grossereignis-faelle'));
  const [name, kennung] = faelle[Math.min(faelle.length - 1, Math.floor(zufall() * faelle.length))];
  return sturmAusMenge(name, inMioFm(kennung));
}

/** Großsturm-Ereignis aus seiner Schadholzmenge (Mio. fm): geschädigter Flächenanteil und Fichtensturmholz. */
export function sturmAusMenge(name, mioFm) {
  const kyrill = wert('sturm-2007-kyrill-schadholz-th');
  const flaechenanteil = (wert('rn-kyrill-flaechenanteil-holzboden-th') / 100) * (mioFm / kyrill) * annahme('sturm-schadflaeche-wie-kyrill');
  return { name, schadholzMioFm: mioFm, flaechenanteil, sturmholzFichteMioM3: mioFm * wert('em-kyrill-fichtenanteil-schadholz-th') / 100 };
}

/**
 * Sturmschäden in einem Bestand.
 * @returns {{ abgaenge: object[], getroffen: boolean, sturmholzFichte: number }} sturmholzFichte in m³/ha
 */
/**
 * grundlastFaktor: Faktor auf die Grundlast dieses Jahres (grossereignisse.js, grundlastFaktor: mittelstarker Sturm);
 * ohne Angabe 1 wie bis Stand 4.
 */
export function sturmBestand({ baeume, rest, flaeche, kontext = {}, grossereignis = null, grundlastFaktor = 1, grad, zufall, vol }) {
  const { anteile } = bestandsgroessen(baeume.filter((b) => (rest.get(b.id) ?? 0) > 0));
  const fs = standortfaktor(kontext);
  const abgaenge = [];
  // 1. Grundlast
  for (const b of baeume) {
    const p = grundlastFaktor * baumrate(b, anteile, fs, grad.raten) / gruppenvorrat(b.art);
    const ab = abgang({ baum: b, p, flaeche, zufall, rest, ursache: 'sturm', schadform: annahme('sturm-schadform'), vol });
    if (ab) abgaenge.push(ab);
  }
  // 2. Großsturm
  let getroffen = false;
  if (grossereignis) {
    let V = 0;
    let M = 0;
    for (const b of baeume) {
      const v = vol(b.art, b.bhd, b.hoehe) * (rest.get(b.id) ?? 0);
      V += v;
      M += v * baumrate(b, anteile, fs, grad.raten);
    }
    const mBestand = V > 0 ? M / V : 0;
    const pTreffer = begrenze(grossereignis.flaechenanteil * mBestand / wert('rn-wind-je-ha-holzboden-2020-2025-th'), 0, 1);
    if (V > 0 && zufall() < pTreffer) {
      getroffen = true;
      const verlust = Math.min(1, wert('em-kyrill-schadholz-je-ha-schadflaeche-th') / V);
      for (const b of baeume) {
        const p = verlust * baumrate(b, anteile, fs, grad.raten) / mBestand;
        const ab = abgang({ baum: b, p, flaeche, zufall, rest, ursache: 'sturm', schadform: annahme('sturm-schadform'), vol });
        if (ab) { ab.ereignis = grossereignis.name; abgaenge.push(ab); }
      }
    }
  }
  const sturmholzFichte = abgaenge.filter((a) => a.art === 'fichte').reduce((s, a) => s + a.volumen, 0);
  return { abgaenge, getroffen, sturmholzFichte };
}
