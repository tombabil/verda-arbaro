// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Auslöseschwellen aus Tageswerten (Stand 5), nach wissen/klima-schaeden/tageswetter-thueringen.md,
// Abschnitt „Ereignisse aus Tageswerten (Vorschlag)“. Das Modul hat noch keinen Tageswetter-Generator; diese Datei
// stellt die Schwellen als Daten bereit und wertet gelieferte Tageswerte aus. Wie die Klassen später in
// Ereignisse übersetzt werden, beschreibt README.md (Abschnitt „Ereignisse aus Tageswerten“): regionJahr nimmt
// Vorgaben { grosssturm, mittelsturm, grossschnee, spaetfrost, nonne } an, die dann nicht mehr gewürfelt werden.
// Die Zuordnung Tagesklasse → Landesereignis (z. B. wie oft „schwerer Nassschnee“ zum Großbruch führt) ist nicht
// belegt und muss mit dem Generator an den Jahreshäufigkeiten geeicht werden; sie ist hier bewusst nicht gesetzt.

import { wert, spanne, kennzahl, annahme } from './kennzahlen.js';

const k = (id) => ({ kennung: id, wert: kennzahl(id).wert ?? null, spanne: kennzahl(id).spanne ?? null, einheit: kennzahl(id).einheit, status: kennzahl(id).status });

/** Alle Auslöseschwellen mit Kennung, Einheit und Status (Status Schätzung = nicht als Tatsache verwenden). */
export function ausloeseschwellen() {
  return {
    waldbrand: {
      feuerverbotAbStufe: k('tw-feuerverbot-ab-wbi-stufe-th'),
      waldsperrungAbStufe: k('tw-waldsperrung-ab-wbi-stufe-th'),
      saisonMonate: k('tw-wbi-karte-saison-th'),
      tageStufe4Gera: {
        '1961-1990': k('tw-wbi-ge4-tage-gera-1961-1990'), '1991-2020': k('tw-wbi-ge4-tage-gera-1991-2020'), '2011-2025': k('tw-wbi-ge4-tage-gera-2011-2025'),
      },
    },
    nassschnee: {
      temperaturBereich: k('tw-schnee-akkumulation-temperatur'),
      obergrenze: { annahme: 'nassschnee-obergrenze', wert: annahme('nassschnee-obergrenze') },
      summe5TageMaessig: k('tw-schnee-niederschlag-maessig'),
      summe5TageSchwer: k('tw-schnee-niederschlag-schwer'),
      windAbwurf: k('tw-schnee-wind-abwurf'),
      raureifLastzuschlag: k('tw-raureif-eis-lastzuschlag'),
      schneelastSchadenNadelholz: k('tw-schneelast-schaden-nadelholz'),
      schneelastSchadenLaubholz: k('tw-schneelast-schaden-laubholz'),
      vergleich1980: k('schneebruch-1980-niederschlag-gera-2-tage'),
      vergleich1981: k('schneebruch-1981-niederschlag-schmuecke-15-tage'),
    },
    sturm: {
      einzelwurfAbBoee: k('tw-dwd-warn-schwere-sturmboeen'),
      flaechenschadenAbBoee: k('tw-dwd-warn-orkanartige-boeen'),
      orkanboeen: k('tw-dwd-warn-orkanboeen'),
      steilerSchadanstieg: k('tw-boee-steiler-schadanstieg-lothar'),
      relativrisikoFichteBuche: k('tw-sturm-relativrisiko-fichte-buche-30ms'),
      zuordnung: 'Schätzung: Warnklassen des DWD als Schadschwellen nach dem Vorschlag der Wissensbasis',
    },
    spaetfrost: {
      buche: k('spaetfrost-buche-schwelle-lufttemperatur-2m'),
      bucheBlatt: k('tw-spaetfrost-lt50-buche-austrieb'),
      esche: k('tw-spaetfrost-lt50-esche-blattaustritt'),
      spaetaustreiber: k('tw-spaetfrost-lt50-knospenaufbruch-spaetaustreiber'),
      laubbaum: k('tw-spaetfrost-lt50-blattaustritt-laubbaum'),
      fensterTage: { annahme: 'spaetfrost-austriebsfenster', wert: annahme('spaetfrost-austriebsfenster') },
      nadelbaeume: 'offen (keine Frosthärte nach Austrieb in der Wissensbasis)',
    },
    duerre: {
      nfkBeginnenderStress: k('tw-ufz-nfk-beginnender-trockenstress'),
      nfkStress: k('tw-ufz-nfk-trockenstress'),
      smiSchwereDuerre: k('tw-smi-schwere-duerre'),
      smiExtremeDuerre: k('tw-smi-extreme-duerre'),
    },
  };
}

/** Schwellen als einmal gebaute Konstante (für Anzeige). */
export const AUSLOESESCHWELLEN = ausloeseschwellen();

/** Temperaturbereich (°C Tagesmittel), in dem Niederschlag als Nassschnee zählt: Untergrenze belegt, Obergrenze Annahme. */
export function nassschneeBereich() {
  return [spanne('tw-schnee-akkumulation-temperatur')[0], annahme('nassschnee-obergrenze')];
}

/** Spätfrostschwelle (°C) einer Art; null, wenn die Wissensbasis keine hat (Nadelbäume). Messhöhe: spaetfrostMessgroesse. */
export function spaetfrostSchwelle(art) {
  const z = annahme('spaetfrost-schwelle-art')[art];
  if (z == null) return null;
  return z.grenze === 'oben' ? spanne(z.kennung)[1] : wert(z.kennung);
}

/** 'luft' = Tagesminimum in 2 m (an Lufttemperatur geeichte Schwelle), 'boden' = Bodenminimum, ersatzweise Luft. */
export function spaetfrostMessgroesse(art) {
  return annahme('spaetfrost-schwelle-art')[art]?.messgroesse ?? 'boden';
}

/**
 * Klassen eines Jahres aus Tageswerten. Erwartet je Tag { tag, monat?, tmittel, tmin?, tminBoden?, niederschlag?,
 * boe?, wbi?, nfk? } (°C, mm, m/s, WBI-Stufe 1–5, % nFK); fehlende Größen werden übersprungen.
 * @param {object} [o] { austrieb: { art: Tag im Jahr } } Austriebstage für die Spätfrostprüfung
 * @returns {{ sturm, nassschnee, spaetfrost, waldbrand, duerre }}
 */
export function ereignisseAusTageswerten(tage, o = {}) {
  if (!Array.isArray(tage)) throw new Error('ereignisseAusTageswerten braucht Tageswerte');
  const t = [...tage].sort((a, b) => a.tag - b.tag);
  const [tS0, tS1] = nassschneeBereich();

  // Sturm: höchste Tagesböe und Klasse
  let maxBoe = null;
  for (const d of t) if (d.boe != null && (maxBoe == null || d.boe > maxBoe)) maxBoe = d.boe;
  let sturmKlasse = null;
  if (maxBoe != null) {
    if (maxBoe >= spanne('tw-dwd-warn-orkanartige-boeen')[0]) sturmKlasse = 'flaechenschaden';
    else if (maxBoe >= spanne('tw-dwd-warn-schwere-sturmboeen')[0]) sturmKlasse = 'einzelwurf';
  }

  // Nassschnee: größte Summe über fünf aufeinanderfolgende Tage mit Niederschlag im Akkumulationsbereich
  let maxSchnee = 0;
  let schneeTag = null;
  const fenster = annahme('nassschnee-summenfenster');
  const schneetag = (d) => d.niederschlag > 0 && d.tmittel >= tS0 && d.tmittel <= tS1;
  for (let i = 0; i < t.length; i++) {
    if (!schneetag(t[i])) continue; // Fenster beginnt am ersten Schneetag
    let s = 0;
    for (let j = i; j < t.length && t[j].tag < t[i].tag + fenster; j++) {
      const d = t[j];
      if (schneetag(d)) s += d.niederschlag;
    }
    if (s > maxSchnee) { maxSchnee = s; schneeTag = t[i].tag; }
  }
  let schneeKlasse = null;
  if (maxSchnee >= wert('tw-schnee-niederschlag-schwer')) schneeKlasse = 'schwer';
  else if (maxSchnee >= wert('tw-schnee-niederschlag-maessig')) schneeKlasse = 'maessig';

  // Spätfrost: Minimum im Fenster um den Austrieb unter der Artschwelle; Messgröße je Art (2 m oder Boden, sonst 2 m)
  const fT = annahme('spaetfrost-austriebsfenster');
  const spaet = {};
  for (const [art, austrieb] of Object.entries(o.austrieb ?? {})) {
    const s = spaetfrostSchwelle(art);
    if (s == null || austrieb == null) { spaet[art] = null; continue; }
    let min = null;
    const luft = spaetfrostMessgroesse(art) === 'luft';
    for (const d of t) {
      if (Math.abs(d.tag - austrieb) > fT) continue;
      const m = luft ? d.tmin : d.tminBoden ?? d.tmin;
      if (m != null && (min == null || m < min)) min = m;
    }
    spaet[art] = { minimum: min, schwelle: s, schaden: min != null && min < s };
  }

  // Waldbrand: Tage je Gefahrenstufe
  let ge4 = 0;
  let ge5 = 0;
  for (const d of t) {
    if (d.wbi == null) continue;
    if (d.wbi >= wert('tw-feuerverbot-ab-wbi-stufe-th')) ge4++;
    if (d.wbi >= wert('tw-waldsperrung-ab-wbi-stufe-th')) ge5++;
  }

  // Dürre: Tage unter den nFK-Schwellen
  let nfk50 = 0;
  let nfk30 = 0;
  for (const d of t) {
    if (d.nfk == null) continue;
    if (d.nfk < wert('tw-ufz-nfk-beginnender-trockenstress')) nfk50++;
    if (d.nfk < wert('tw-ufz-nfk-trockenstress')) nfk30++;
  }

  return {
    sturm: { maxBoe, klasse: sturmKlasse },
    nassschnee: { maxSumme: maxSchnee, beginnTag: schneeTag, klasse: schneeKlasse },
    spaetfrost: spaet,
    waldbrand: { tageFeuerverbot: ge4, tageWaldsperrung: ge5 },
    duerre: { tageUnterBeginnenderStress: nfk50, tageUnterStress: nfk30 },
  };
}
