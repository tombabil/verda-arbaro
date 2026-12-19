// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Hilfen für die Prüfungen: Kopplung an den Simulationskern (Volumen, Höhenkurve) und Testbestände.
// Der Kern wird dynamisch geladen; fehlt er oder ändert sich seine Schnittstelle, werden die
// abhängigen Prüfungen übersprungen statt falsch zu rechnen.

let kern = null;
try {
  kern = await import('../../kern/index.js');
  if (typeof kern.volumen !== 'function' || typeof kern.hoehenkurve !== 'function') kern = null;
} catch {
  kern = null;
}

export const KERN = kern;
export const KERN_GRUND = kern ? null : 'Simulationskern (volumen, hoehenkurve) nicht ladbar';

// Bestandeskontext der Testbestände: Bonität 28 m (H100), Grundfläche 30 m²/ha. Gewählt als
// mittlere Wuchsverhältnisse; beeinflusst nur die Baumhöhen der Prüfbestände.
const BONITAET = 28;
const G = 30;

export function hoehe(art, bhd, dq) {
  const h = kern.hoehenkurve(art, bhd, { bonitaet: BONITAET, G, Dq: dq });
  if (h == null) throw new Error(`Höhenkurve für ${art} ${bhd} cm nicht definiert`);
  return h;
}

/**
 * Prüfbestand: Durchmesser um den Mittelwert dm (Variationskoeffizient 20 %), Gewichte nach Normalverteilung,
 * Höhen aus der Höhenkurve des Kerns, Volumen aus dem Kern. n = Stämme je ha.
 */
export function pruefbestand(art, dm, stammzahl = 100) {
  const baeume = [];
  const roh = [];
  for (let z = -2; z <= 2.0001; z += 0.25) {
    const bhd = dm * (1 + 0.2 * z);
    if (bhd <= 8) continue;
    roh.push({ bhd, w: Math.exp((-z * z) / 2) });
  }
  const sw = roh.reduce((s, r) => s + r.w, 0);
  for (const [i, r] of roh.entries()) {
    const h = hoehe(art, r.bhd, dm);
    baeume.push({ id: `${art}-${dm}-${i}`, art, bhd: r.bhd, hoehe: h, n: (stammzahl * r.w) / sw, volumen: kern.volumen(art, r.bhd, h) });
  }
  return baeume;
}
