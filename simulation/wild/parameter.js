// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Zahlen des Wildmoduls. Jede Zahl kommt über ihre Kennung aus
//  1. dem Parametersatz simulation/parameter/thueringen.json (Parameter mit dieser Kennzahl),
//  2. den Kennzahlen der Wissensbasis (wissen/zahlen/*.json, darunter wildmodul.json mit Präfix wi-),
//  3. den Spielannahmen dieses Moduls (annahmen.json, Präfix sa-), wo kein Beleg vorliegt.
// Eine fehlende Kennung ist ein Fehler; es gibt keine stillen Ersatzwerte.

import T from '../parameter/thueringen.json' with { type: 'json' };
import WJ from '../../wissen/zahlen/wild-jagd.json' with { type: 'json' };
import PEFC from '../../wissen/zahlen/pefc-thueringen-2015.json' with { type: 'json' };
import VM from '../../wissen/zahlen/verjuengung-mortalitaet-modell.json' with { type: 'json' };
import WT from '../../wissen/zahlen/waldtypen-thueringen.json' with { type: 'json' };
import WI from '../../wissen/zahlen/wildmodul.json' with { type: 'json' };
import SA from './annahmen.json' with { type: 'json' };

const SATZ = new Map();
for (const block of Object.values(T.bloecke)) {
  for (const p of block.parameter || []) if (p.kennzahl && !SATZ.has(p.kennzahl)) SATZ.set(p.kennzahl, p);
}
const KENNZAHLEN = new Map();
for (const liste of [WJ, PEFC, VM, WT, WI]) for (const z of liste) KENNZAHLEN.set(z.id, z);
const ANNAHMEN = new Map(SA.annahmen.map((a) => [a.id, a]));

/** Datensatz zu einer Kennung (Parametersatz vor Kennzahl vor Spielannahme). */
export function eintrag(id) {
  const e = SATZ.get(id) || KENNZAHLEN.get(id) || ANNAHMEN.get(id);
  if (!e) throw new Error(`Wildmodul: unbekannte Kennung ${id}`);
  return e;
}

/** Herkunft einer Kennung: 'parametersatz' | 'kennzahl' | 'spielannahme'. */
export function herkunft(id) {
  if (SATZ.has(id)) return 'parametersatz';
  if (KENNZAHLEN.has(id)) return 'kennzahl';
  if (ANNAHMEN.has(id)) return 'spielannahme';
  return null;
}

/** Zahlenwert einer Kennung; ohne `wert` die Mitte der Spanne. */
export function zahl(id) {
  const e = eintrag(id);
  if (typeof e.wert === 'number') return e.wert;
  if (Array.isArray(e.spanne)) return (e.spanne[0] + e.spanne[1]) / 2;
  if (e.wert && typeof e.wert === 'object') return e.wert;
  throw new Error(`Wildmodul: Kennung ${id} hat keinen Zahlenwert`);
}

/** Alle Kennungen, die der Parameteraufbau benutzt hat (für Tests und Doku). */
export const BENUTZT = new Set();
const z = (id) => { BENUTZT.add(id); return zahl(id); };
const pz = (id) => z(id) / 100; // Prozent → Anteil
const ez = (id) => { BENUTZT.add(id); return eintrag(id); };

/** Baumartengruppen des Kerns. */
export const BAUMARTEN = ['buche', 'fichte', 'kiefer', 'eiche', 'laerche', 'douglasie', 'tanne', 'alh', 'aln'];

/** Wildarten dieses Moduls (Damwild und Muffel nur in ihren Einstandsgebieten, thueregvo-2014 §§ 4–5). */
export const WILDARTEN = ['reh', 'rot', 'dam', 'muffel', 'schwarz'];

/** Rotwild-Einstandsgebiete Thüringens mit Kennzahl der Fläche. */
export const ROTWILDGEBIETE = {
  'harz': 'jagd-einstandsgebiet-rotwild-flaeche-harz',
  'zillbach-pless': 'jagd-einstandsgebiet-rotwild-flaeche-zillbach-pless',
  'schleiz-greiz-lobenstein': 'jagd-einstandsgebiet-rotwild-flaeche-schleiz-greiz-lobenstein',
  'thueringer-wald': 'jagd-einstandsgebiet-rotwild-flaeche-thueringer-wald',
};

/**
 * Baut den Parametersatz des Moduls. `ueberschreibungen` ersetzt einzelne Felder (flach je Block),
 * z. B. { verbiss: { verduennungExponent: 0 } } – für Spielregler und Tests.
 */
export function erzeugeParameter(ueberschreibungen = {}) {
  const jagdflaeche = z('wi-jagdflaeche-th-summe-drs-7-8489');
  const flaecheRotwildgebiete = Object.values(ROTWILDGEBIETE).reduce((s, id) => s + z(id), 0);
  const wj = z('sa-geschlechterverhaeltnis-zuwachs');

  // --- Populationsdynamik ----------------------------------------------------
  // Zuwachsrate je weibliches Stück im Frühjahr (Verordnung), Abschussgliederung (Verordnung),
  // Referenzdichte aus der Streckendichte (Gleichgewicht, README Gl. P5).
  const ueberlaeuferBache = (z('wi-wildbret-schwarz-ueberlaeufer') + z('wi-wildbret-schwarz-bache')) / 2;
  const ueberlaeuferKeiler = (z('wi-wildbret-schwarz-ueberlaeufer') + z('wi-wildbret-schwarz-keiler')) / 2;
  BENUTZT.add('sa-wildbret-schwarz-klassen');
  BENUTZT.add('sa-wildbret-dam-muffel');
  const arten = {
    reh: {
      zuwachsrate: pz('jagd-zuwachsrate-reh-th'),
      gliederung: {
        jung: pz('jagd-abschussgliederung-rehwild-kitz-th'),
        weiblich: pz('jagd-abschussgliederung-rehwild-schmalreh-th') + pz('jagd-abschussgliederung-rehwild-ricke-th'),
        maennlich: pz('jagd-abschussgliederung-rehwild-bock-th'),
      },
      streckendichte: z('wi-streckendichte-rehwild-th-gesamt-2022'),
      sterblichkeit: pz('sa-sterblichkeit-sonstige-reh'),
      fallwildAnteil: pz('wi-fallwild-anteil-strecke-reh-ni'),
      austauschflaeche: z('wi-streifgebiet-reh-sommer'),
      koerpermasse: z('wi-koerpermasse-weiblich-alt-reh'),
      wildbret: { jung: z('wi-wildbret-reh-kitz'), weiblich: z('wi-wildbret-reh-weiblich'), maennlich: z('wi-wildbret-reh-bock') },
      aeserhoehe: z('sa-aeserhoehe-reh'),
      verbeisst: true,
    },
    rot: {
      zuwachsrate: pz('jagd-zuwachsrate-rot-th'),
      gliederung: {
        jung: pz('jagd-abschussgliederung-rotwild-kalb-th'),
        weiblich: pz('jagd-abschussgliederung-rotwild-schmaltier-th') + pz('jagd-abschussgliederung-rotwild-alttier-th'),
        maennlich: pz('jagd-abschussgliederung-rotwild-hirsch-iii-th') + pz('jagd-abschussgliederung-rotwild-hirsch-ii-th')
          + pz('jagd-abschussgliederung-rotwild-hirsch-i-th'),
      },
      streckendichte: z('wi-streckendichte-rotwild-einstandsgebiete-th-2021'),
      sterblichkeit: pz('sa-sterblichkeit-sonstige-rot'),
      fallwildAnteil: pz('wi-fallwild-anteil-strecke-rot-ni'),
      austauschflaeche: z('wi-streifgebiet-rothirsch-jahr'),
      koerpermasse: z('wi-koerpermasse-weiblich-alt-rot'),
      wildbret: { jung: z('wi-wildbret-rot-kalb'), weiblich: z('wi-wildbret-rot-weiblich'), maennlich: z('wi-wildbret-rot-hirsch') },
      aeserhoehe: (BENUTZT.add('sa-aeserhoehe-rot'), z('wi-schutzhoehe-rot-dam')),
      verbeisst: true,
    },
    dam: {
      zuwachsrate: pz('jagd-zuwachsrate-dam-th'),
      gliederung: {
        jung: pz('wi-abschussgliederung-damwild-kalb-th'),
        weiblich: pz('wi-abschussgliederung-damwild-schmaltier-th') + pz('wi-abschussgliederung-damwild-alttier-th'),
        maennlich: pz('wi-abschussgliederung-damwild-hirsch-jung-th') + pz('wi-abschussgliederung-damwild-hirsch-mittel-th')
          + pz('wi-abschussgliederung-damwild-hirsch-alt-th'),
      },
      streckendichte: null, // Strecke bekannt (wi-strecke-damwild-th-2013), Fläche der Einstandsgebiete nicht
      sterblichkeit: pz('sa-sterblichkeit-sonstige-rot'),
      fallwildAnteil: pz('wi-fallwild-anteil-strecke-dam-ni'),
      austauschflaeche: z('sa-austauschflaeche-dam-muffel'),
      koerpermasse: z('wi-koerpermasse-weiblich-alt-dam'),
      wildbret: { jung: z('wi-koerpermasse-weiblich-alt-dam'), weiblich: z('wi-koerpermasse-weiblich-alt-dam'), maennlich: z('wi-koerpermasse-weiblich-alt-dam') },
      aeserhoehe: (BENUTZT.add('sa-aeserhoehe-rot'), z('wi-schutzhoehe-rot-dam')),
      verbeisst: true,
    },
    muffel: {
      zuwachsrate: pz('jagd-zuwachsrate-muffel-th'),
      gliederung: {
        jung: pz('wi-abschussgliederung-muffel-jung-th'),
        weiblich: pz('wi-abschussgliederung-muffel-weiblich-th'),
        maennlich: pz('wi-abschussgliederung-muffel-maennlich-th'),
      },
      streckendichte: null, // Strecke bekannt (wi-strecke-muffelwild-th-2021), Fläche der Einstandsgebiete nicht
      sterblichkeit: pz('sa-sterblichkeit-sonstige-rot'),
      fallwildAnteil: pz('wi-fallwild-anteil-strecke-rot-ni'), // wie Rotwild (sa-fallwild-muffel)
      austauschflaeche: z('sa-austauschflaeche-dam-muffel'),
      koerpermasse: z('wi-koerpermasse-weiblich-alt-muffel'),
      wildbret: { jung: z('wi-koerpermasse-weiblich-alt-muffel'), weiblich: z('wi-koerpermasse-weiblich-alt-muffel'), maennlich: z('wi-koerpermasse-weiblich-alt-muffel') },
      aeserhoehe: z('sa-aeserhoehe-reh'),
      verbeisst: true,
    },
    schwarz: {
      // Zuwachs bezogen auf den Gesamtbestand → je weibliches Stück
      zuwachsrate: pz('wi-zuwachs-schwarzwild-gesamtbestand') / wj,
      gliederung: {
        jung: pz('sa-abschussgliederung-schwarz-jung'),
        weiblich: (1 - pz('sa-abschussgliederung-schwarz-jung')) / 2,
        maennlich: (1 - pz('sa-abschussgliederung-schwarz-jung')) / 2,
      },
      streckendichte: z('wi-streckendichte-schwarzwild-th-2013'),
      sterblichkeit: pz('sa-sterblichkeit-sonstige-schwarz'),
      fallwildAnteil: pz('wi-fallwild-anteil-strecke-schwarz-ni'),
      austauschflaeche: z('wi-streifgebiet-wildschwein'),
      koerpermasse: z('wi-wildbret-schwarz-bache'),
      wildbret: { jung: z('wi-wildbret-schwarz-frischling'), weiblich: ueberlaeuferBache, maennlich: ueberlaeuferKeiler },
      aeserhoehe: 0,
      verbeisst: false, // nur die wiederkäuenden Arten verbeißen (tlt-2023-drs-7-8217-wiwaldi, S. 2)
    },
  };
  BENUTZT.add('sa-fallwild-muffel');
  // Referenzdichte (Frühjahr, Stück/100 ha) und Fallwildrate aus dem Gleichgewicht (README Gl. P5–P6).
  const c = z('sa-kapazitaet-vielfaches');
  const k0 = 1 - Math.pow(1 / c, z('sa-kapazitaet-exponent'));
  for (const a of Object.values(arten)) {
    const streckeJeBestand = a.zuwachsrate * wj * k0 + 1 - 1 / (1 - a.sterblichkeit); // S/N im Gleichgewicht
    a.referenzdichte = a.streckendichte == null ? null : a.streckendichte / streckeJeBestand;
    const x = a.fallwildAnteil * (1 - a.sterblichkeit) * streckeJeBestand;
    a.fallwildRate = x / (1 + x);
  }

  // Formannahmen, die im Code stecken (Gleichungen in population.js, verbiss.js, schaele.js)
  for (const id of ['sa-austausch-form', 'sa-referenz-verbiss-dichte', 'sa-dichte-verbiss-form', 'sa-schaele-bezug']) BENUTZT.add(id);

  const P = {
    arten,
    population: {
      weibchenanteilZuwachs: z('sa-geschlechterverhaeltnis-zuwachs'),
      kapazitaetVielfaches: z('sa-kapazitaet-vielfaches'),
      kapazitaetExponent: z('sa-kapazitaet-exponent'),
      jagdflaeche,
      flaecheRotwildgebiete,
      anteilRotwildgebiete: flaecheRotwildgebiete / jagdflaeche,
    },
    verbiss: {
      // Kalibrierziel: Leittriebverbiss BWI 2022 (Verdichtung werkzeuge/kalibrierung/bwi_verjuengung.py);
      // die Thüringer Verbissinventur 2013 bleibt als Vergleichswert (referenz2013, nicht im Rechenweg).
      referenz: verbissReferenzBwi(),
      referenz2013: verbissReferenz(),
      hoehenverlustJahre: z('vm-hoehenverlust-leittriebverbiss'),
      hoehenverlustJahreTanne: ez('vm-hoehenverlust-leittriebverbiss').spanne[1],
      gewichtExponent: z('sa-verbissgewicht-exponent'),
      // δ = −Elastizität des Leittriebverbisses nach der Pflanzenzahl am Trakteck (BWI 2022, logistisch);
      // Form V = Angebot^(−δ) und Grenzen bleiben Spielannahmen (sa-verduennung-exponent, sa-verduennung-form-bwi)
      verduennungExponent: (BENUTZT.add('sa-verduennung-form-bwi'), -z('wi-bwi2022-verbiss-elastizitaet-pflanzenzahl')),
      verduennungGrenzen: ez('sa-verduennung-exponent').grenzen,
      // gemessene Pflanzen 20–130 cm je ha (Bezug des Angebots; sa-aesung-verborgene-pflanzen)
      aesungspflanzenBwi: (BENUTZT.add('sa-aesung-verborgene-pflanzen'), z('wi-bwi2022-aesungspflanzen-th')),
      winter: { mild: z('sa-winterfaktor-mild'), normal: 1, streng: z('sa-winterfaktor-streng') },
      // c so, dass c · p_D² die zusätzliche Tannensterblichkeit des Elkateb-Versuchs ergibt
      mehrfachSterben: pz('wi-tanne-zusatzsterben-dauerverbiss') / z('sa-mehrfachverbiss-dauerverbiss-p') ** 2,
      schwerpunktFaktor: z('sa-schwerpunktbejagung-faktor'),
    },
    schutz: {
      zaunWirksamkeitNeu: z('wi-zaun-wirksamkeit-versuch'),
      // (1 − u)^Standdauer = mittlere BWI-3-Wirksamkeit / Neuwert  (sa-zaun-undichtigkeit-herleitung)
      zaunUndichtigkeitJahr: (BENUTZT.add('sa-zaun-undichtigkeit-herleitung'),
        1 - Math.pow(z('wi-zaun-wirksamkeit-bwi3') / z('wi-zaun-wirksamkeit-versuch'), 1 / z('wi-zaun-standdauer'))),
      zaunUndichtigkeitJahrGewartet: z('sa-zaun-undichtigkeit-jahr-gewartet'),
      einzelschutzHoehe: z('wi-schutzhoehe-reh-verbiss'),
      einzelschutzWirksamkeit: z('sa-einzelschutz-wirksamkeit'),
    },
    schaele: {
      // neue Schälschäden je Jahr bei Rotwild-Referenzdichte (sa-schaele-bezug)
      referenz: {
        fichte: pz('pefc15-schaele-fichte-neu'),
        buche: pz('wi-schaele-buche-neu-th-2013'),
        edellaubholz: pz('pefc15-schaele-edellaubholz-neu'),
      },
      toleranz: {
        fichte: pz('wi-schaele-tolerierbar-fichte-th'),
        buche: pz('wi-schaele-tolerierbar-buche-th'),
        edellaubholz: pz('wi-schaele-tolerierbar-edellaubholz-th'),
      },
      zuordnung: ez('sa-schaele-zuordnung').wert,
      bhdBereich: (BENUTZT.add('sa-schaele-bhd-alle-arten'), ez('wi-schaele-bhd-bereich-fichte').spanne),
      faeuleAnteil: (BENUTZT.add('sa-schaele-folge-alle-arten'), pz('wi-schaele-faeule-anteil-fichte')),
      faeuleFortschrittCmJahr: z('wi-schaele-faeule-fortschritt-fichte'),
      faeuleVolumenanteil: pz('wi-schaele-faeule-volumenanteil-fichte'),
      wertverlustAnteil: pz('wi-schaele-wertverlust'),
    },
    fegen: {
      rate: pz('sa-fegen-rate-referenz'),
      hoehenBereich: ez('wi-fegen-hoehenbereich').spanne,
      bevorzugt: (BENUTZT.add('wi-fegen-baumarten'), ez('sa-fegen-zuordnung').wert),
      sterben: pz('sa-fegen-sterben'),
    },
    recht: {
      eigenjagdMindestgroesse: z('jagd-eigenjagd-mindestgroesse-th'),
      gemeinschaftsjagdMindestgroesse: z('jagd-gemeinschaftsjagd-mindestgroesse-th'),
      planLaufzeit: z('jagd-abschussplan-laufzeit-th'),
      jahresabweichung: pz('jagd-abschussplan-jahresabweichung-th'),
      verhaeltnisAusserhalb: z('wi-abschuss-verhaeltnis-ausserhalb-einstandsgebiet-th'),
    },
    gutachten: {
      zielMischbaumarten: pz('wi-verbiss-ziel-mischbaumarten-th-2025'),
      gruppen: ez('sa-gutachten-gruppen').wert,
      mischbaumarten: ez('sa-gutachten-mischbaumarten').wert,
      hoeheVon: z('sa-gutachten-hoehe-von'),
    },
  };
  for (const [block, werte] of Object.entries(ueberschreibungen)) {
    if (!P[block]) throw new Error(`Wildmodul: unbekannter Parameterblock ${block}`);
    Object.assign(P[block], werte);
  }
  return P;

  function verbissReferenzBwi() {
    // Thüringen, ungezäunt, ohne Einzelschutz; Arten mit zu wenigen Thüringer Pflanzen aus sechs Ländern
    const p = {
      buche: pz('wi-bwi2022-leittriebverbiss-th-buche'),
      fichte: pz('wi-bwi2022-leittriebverbiss-th-fichte'),
      kiefer: pz('wi-bwi2022-leittriebverbiss-th-kiefer'),
      eiche: pz('wi-bwi2022-leittriebverbiss-th-eiche'),
      alh: pz('wi-bwi2022-leittriebverbiss-th-alh'),
      aln: pz('wi-bwi2022-leittriebverbiss-th-aln'),
      laerche: pz('wi-bwi2022-leittriebverbiss-6l-laerche'),
      tanne: pz('wi-bwi2022-leittriebverbiss-6l-tanne'),
      douglasie: pz('wi-bwi2022-leittriebverbiss-6l-douglasie'),
    };
    BENUTZT.add('sa-verbiss-referenz-bwi2022');
    return p;
  }

  function verbissReferenz() {
    // Leittriebverbiss Thüringen 2013 je Artengruppe des Kerns; Zuordnung als Spielannahme.
    const p = {
      buche: pz('pefc15-verbiss-buche'),
      fichte: pz('pefc15-verbiss-fichte'),
      kiefer: pz('pefc15-verbiss-kiefer'),
      eiche: pz('pefc15-verbiss-eiche'),
      laerche: pz('wi-leittriebverbiss-th-2013-laerche'),
      alh: pz('pefc15-verbiss-edellaubholz'),
      aln: pz('wi-leittriebverbiss-th-2013-sonstiges-laubholz'),
    };
    p.douglasie = p.fichte; // sa-verbiss-zuordnung
    BENUTZT.add('sa-verbiss-zuordnung');
    // Tanne: Thüringer Wert fehlt. Verhältnis der Verbissraten Tanne/Buche aus Bayern (1991 und 2024 gemittelt).
    const rate = (q) => -Math.log(1 - q);
    const v2024 = rate(pz('vm-leittriebverbiss-tanne-by-2024')) / rate(pz('vm-leittriebverbiss-buche-by-2024'));
    const v1991 = rate(pz('wi-leittriebverbiss-tanne-by-1991')) / rate(pz('wi-leittriebverbiss-buche-by-1991'));
    BENUTZT.add('sa-verbiss-tanne-verhaeltnis');
    p.tanne = 1 - Math.exp(-rate(p.buche) * (v2024 + v1991) / 2);
    return p;
  }
}

/** Standard-Parametersatz. */
export const PARAMETER = erzeugeParameter();
