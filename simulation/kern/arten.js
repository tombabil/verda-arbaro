// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Baumartengruppen und Zuordnungen. Alle Zahlen stammen aus koeffizienten.json
// (Kalibrierung bzw. Kennzahlen der Wissensbasis, Kennung jeweils dort).
// Wo eine Artengruppe keinen eigenen Literaturwert hat, wird sie einer
// verwandten Art zugeordnet; jede solche Zuordnung ist eine Spielannahme und
// steht in README.md (Abschnitt "Spielannahmen").

import K from './koeffizienten.json' with { type: 'json' };

export const KOEFFIZIENTEN = K;

/** Artengruppen in der Reihenfolge der Kalibrierung. */
export const ARTEN = Object.keys(K.arten);

/** Anzeigename je Artengruppe. */
export function artName(art) {
  return K.arten[art].name;
}

/** Ertragstafel (bu, fi, ki, ei, dgl), deren Fächer und Formzahl eine Artengruppe nutzt. */
export function tafel(art) {
  return K.arten[art].tafel;
}

/** Mittlere Thüringer Oberhöhenbonität H100 (m) einer Artengruppe aus der BWI. */
export function bonitaetMittel(art) {
  return K.arten[art].bonitaet_mittel_thueringen_m;
}

// --- Zuordnungen ohne eigenen Literaturwert (Spielannahmen) ------------------

/** Maximale Grundfläche (vm-gmax-*): Tanne wie Fichte, Lärche wie Kiefer,
 *  ALH wie Buche, ALN wie Eiche (lichtbedürftige Arten mit niedriger Gmax). */
export const GMAX_ZUORDNUNG = {
  buche: 'buche', eiche: 'eiche', fichte: 'fichte', douglasie: 'douglasie', kiefer: 'kiefer',
  tanne: 'fichte', laerche: 'kiefer', alh: 'buche', aln: 'eiche',
};

/** Totholz-Zersetzungsrate k (vm-totholz-k-*): Lärche wie Kiefer, Douglasie und
 *  Tanne wie Fichte, ALH wie Ahorn (frühe Phase), ALN wie Birke (frühe Phase). */
export const TOTHOLZ_ZUORDNUNG = {
  buche: 'vm-totholz-k-buche', fichte: 'vm-totholz-k-fichte', kiefer: 'vm-totholz-k-kiefer',
  eiche: 'vm-totholz-k-frueh-eiche', laerche: 'vm-totholz-k-kiefer', douglasie: 'vm-totholz-k-fichte',
  tanne: 'vm-totholz-k-fichte', alh: 'vm-totholz-k-frueh-ahorn', aln: 'vm-totholz-k-frueh-birke',
};

/** Modell-Höchstalter (vm-hoechstalter-modell-*): Tanne wie Buche, ALH wie Esche,
 *  ALN wie Moorbirke. */
export const HOECHSTALTER_ZUORDNUNG = {
  buche: 'buche', eiche: 'eiche', fichte: 'fichte', kiefer: 'kiefer', douglasie: 'douglasie',
  laerche: 'laerche', tanne: 'buche', alh: 'esche', aln: 'moorbirke',
};

/** Zuwachsgleichung: Arten ohne eigene Kalibrierung (zu wenige Probebäume)
 *  nutzen die Gleichung einer verwandten Art (Spielannahme). */
export const ZUWACHS_ERSATZ = { tanne: 'fichte', douglasie: 'fichte' };

/** Artengruppe, deren Zuwachsgleichung tatsächlich genutzt wird. */
export function zuwachsArt(art) {
  if (K.zuwachs.arten[art]) return art;
  return ZUWACHS_ERSATZ[art];
}

/** Artengruppe, deren Höhenkurve genutzt wird. */
export function hoehenArt(art) {
  if (K.hoehe.arten[art]) return art;
  return ZUWACHS_ERSATZ[art];
}

export function literatur(kennung) {
  const e = K.literatur[kennung];
  if (!e) throw new Error(`Kennzahl fehlt in koeffizienten.json: ${kennung}`);
  return e;
}

/** Wert aus einer Reihe [[x, y], …] linear interpoliert, außerhalb festgehalten. */
export function ausReihe(reihe, x) {
  const r = [...reihe].sort((a, b) => a[0] - b[0]);
  if (x <= r[0][0]) return r[0][1];
  if (x >= r[r.length - 1][0]) return r[r.length - 1][1];
  for (let i = 1; i < r.length; i++) {
    if (x <= r[i][0]) {
      const [x0, y0] = r[i - 1];
      const [x1, y1] = r[i];
      return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
    }
  }
  return r[r.length - 1][1];
}

/** Zielstärke (cm) einer Art bei Bonität H100 nach et-zielstaerke-<tafel>. */
export function zielstaerke(art, h100) {
  return ausReihe(literatur(`et-zielstaerke-${tafel(art)}`).reihe, h100);
}

/** Z-Baum-Zahl (Stück/ha) einer Art bei Bonität H100 nach et-z-baum-zahl-<tafel>. */
export function zBaumZahl(art, h100) {
  return ausReihe(literatur(`et-z-baum-zahl-${tafel(art)}`).reihe, h100);
}

/** Maximale Grundfläche (m²/ha) bei Oberhöhe ho; zwischen den Kennzahlwerten
 *  bei 20 m (Spannenuntergrenze) und 30 m (Wert) linear, außerhalb festgehalten
 *  (Spielannahme: keine Extrapolation). */
export function gmax(art, ho) {
  const e = literatur(`vm-gmax-${GMAX_ZUORDNUNG[art]}`);
  return ausReihe([[20, e.spanne[0]], [30, e.wert]], ho);
}

export function totholzK(art) {
  return literatur(TOTHOLZ_ZUORDNUNG[art]).wert;
}

export function hoechstalter(art) {
  return literatur(`vm-hoechstalter-modell-${HOECHSTALTER_ZUORDNUNG[art]}`).wert;
}
