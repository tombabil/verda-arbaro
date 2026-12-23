// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Schaftform als formzahlkonsistente Potenzkurve (eigene Näherung, kein BDAT):
//
//   d(h) = BHD · ((H − h) / (H − 1,3))^p        0 ≤ h ≤ H, d in cm mit Rinde
//
// p = 0,5 ist ein Paraboloid, p = 1 ein Kegel. Der Exponent p wird je Baum so gewählt, dass das
// Derbholzvolumen (Schaft von h = 0 bis zum Durchmesser 7 cm mit Rinde) genau dem Volumen entspricht,
// das der Simulationskern für den Baum angibt. Damit bleibt das Volumen erhalten; die Form selbst ist
// eine Näherung. Das Volumen eines Abschnitts hat eine geschlossene Form:
//
//   V(h1, h2) = π/4 · (BHD/100)² · (H − 1,3) · (u1^(2p+1) − u2^(2p+1)) / (2p + 1),   u = (H − h)/(H − 1,3)

export const DERBHOLZGRENZE_CM = 7; // Definition Derbholz (über 7 cm mit Rinde), keine Spielzahl
const P_MIN = 0.05;
const P_MAX = 3;

function u(H, h) {
  return (H - h) / (H - 1.3);
}

function abschnittsvolumen(B, H, p, h1, h2) {
  const k = (Math.PI / 4) * (B / 100) ** 2 * (H - 1.3);
  const e = 2 * p + 1;
  return (k * (u(H, h1) ** e - u(H, h2) ** e)) / e;
}

function hoeheBeiDurchmesser(B, H, p, d) {
  if (d >= B * u(H, 0) ** p) return 0;
  return H - (H - 1.3) * (d / B) ** (1 / p);
}

function derbholz(B, H, p) {
  return abschnittsvolumen(B, H, p, 0, hoeheBeiDurchmesser(B, H, p, DERBHOLZGRENZE_CM));
}

/**
 * Passt die Schaftkurve an Durchmesser, Höhe und Derbholzvolumen an.
 * @param {number} bhd cm mit Rinde
 * @param {number} hoehe m
 * @param {number} volumen m³ Derbholz mit Rinde je Stamm
 * @returns {{ bhd, hoehe, p, angepasst: boolean, skalierung: number, d(h), h(d), volumen(h1,h2), derbholzhoehe }}
 */
export function passeSchaftform(bhd, hoehe, volumen) {
  if (!(bhd > DERBHOLZGRENZE_CM)) throw new Error(`Schaftform: BHD ${bhd} cm liegt nicht über der Derbholzgrenze.`);
  if (!(hoehe > 1.3)) throw new Error(`Schaftform: Höhe ${hoehe} m muss über 1,3 m liegen.`);
  if (!(volumen > 0)) throw new Error('Schaftform: Derbholzvolumen fehlt oder ist nicht positiv.');
  const vMax = derbholz(bhd, hoehe, P_MIN);
  const vMin = derbholz(bhd, hoehe, P_MAX);
  let p;
  let angepasst = false;
  if (volumen >= vMax) {
    p = P_MIN;
    angepasst = true;
  } else if (volumen <= vMin) {
    p = P_MAX;
    angepasst = true;
  } else {
    let lo = P_MIN;
    let hi = P_MAX;
    for (let i = 0; i < 80; i++) {
      const mitte = (lo + hi) / 2;
      if (derbholz(bhd, hoehe, mitte) > volumen) lo = mitte;
      else hi = mitte;
    }
    p = (lo + hi) / 2;
  }
  // Liegt das Kernvolumen außerhalb dessen, was die Kurvenschar darstellen kann, werden alle
  // Abschnittsvolumen mit demselben Faktor skaliert, damit die Summe stimmt.
  const skalierung = volumen / derbholz(bhd, hoehe, p);
  const derbholzhoehe = hoeheBeiDurchmesser(bhd, hoehe, p, DERBHOLZGRENZE_CM);
  return {
    bhd,
    hoehe,
    p,
    angepasst,
    skalierung,
    derbholzhoehe,
    d: (h) => (h >= hoehe ? 0 : bhd * u(hoehe, Math.max(0, h)) ** p),
    h: (d) => hoeheBeiDurchmesser(bhd, hoehe, p, d),
    volumen: (h1, h2) => skalierung * abschnittsvolumen(bhd, hoehe, p, h1, h2),
  };
}

/**
 * Schaftkurve eines Baums: mit eingeschaltetem Zusatzmodul Schaftform dessen Kurve, sonst die eigene Potenzkurve
 * (passeSchaftform). Beide haben dieselben Felder. Auch die Kurve des Zusatzmoduls wird auf das übergebene Volumen
 * skaliert, damit das Derbholz des Kerns erhalten bleibt. Der Faktor ist das Verhältnis der Volumenfunktion des Kerns
 * (NW-FVA) zu TapeS, bei Fichte, Kiefer, Buche und Eiche ab 20 cm BHD 0,88 bis 1,09 (PRUEFBERICHT.md).
 */
export function schaftFuer(zahlen, art, bhd, hoehe, volumen) {
  const z = zahlen.zusatzmodul?.('schaftform');
  if (!z || !z.ARTEN.includes(art)) return passeSchaftform(bhd, hoehe, volumen);
  if (!(bhd > DERBHOLZGRENZE_CM)) throw new Error(`Schaftform: BHD ${bhd} cm liegt nicht über der Derbholzgrenze.`);
  if (!(volumen > 0)) throw new Error('Schaftform: Derbholzvolumen fehlt oder ist nicht positiv.');
  const s = z.schaftform(art, bhd, hoehe);
  const derbholzhoehe = s.hoeheBei(DERBHOLZGRENZE_CM);
  const skalierung = volumen / s.volumen(0, derbholzhoehe);
  return {
    bhd,
    hoehe,
    p: null,
    angepasst: false,
    modell: z.FASSUNG,
    skalierung,
    derbholzhoehe,
    d: s.durchmesser,
    h: s.hoeheBei,
    volumen: (h1, h2) => skalierung * s.volumen(h1, h2),
  };
}

/**
 * Volumen eines Abschnitts ohne Rinde: numerisch (Simpson), weil der Rindenabzug je Stärkeklasse springt.
 * @param {object} schaft Ergebnis von passeSchaftform
 * @param {(dmr: number) => number} rindenabzug doppelte Rindenstärke in cm zum Durchmesser mit Rinde
 */
export function volumenOhneRinde(schaft, h1, h2, rindenabzug, schritte = 40) {
  if (h2 <= h1) return 0;
  const n = schritte % 2 === 0 ? schritte : schritte + 1;
  const dh = (h2 - h1) / n;
  const f = (h) => {
    const dmr = schaft.d(h);
    const dor = Math.max(0, dmr - rindenabzug(dmr));
    return (Math.PI / 4) * (dor / 100) ** 2;
  };
  let s = f(h1) + f(h2);
  for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(h1 + i * dh);
  return schaft.skalierung * (s * dh) / 3;
}
