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
// Stand 22.12.2026: weitere Kennzahlen für Raum, Wolf und Luchs, Aktivität, Zählverfahren, Verbiss, Niederwild
import RN from '../../wissen/zahlen/raumnutzung.json' with { type: 'json' };
import WO from '../../wissen/zahlen/wolf.json' with { type: 'json' };
import JA from '../../wissen/zahlen/jagdablauf.json' with { type: 'json' };
import TW from '../../wissen/zahlen/wetter-wild-jagd.json' with { type: 'json' };
import BS from '../../wissen/zahlen/bestandsschaetzung.json' with { type: 'json' };
import WK from '../../wissen/zahlen/wildkameras.json' with { type: 'json' };
import BES from '../../wissen/zahlen/besucher.json' with { type: 'json' };
import WA from '../../wissen/zahlen/wildarten-thueringen.json' with { type: 'json' };
import VB from '../../wissen/zahlen/verbiss-verjuengung.json' with { type: 'json' };
import LW from '../../wissen/zahlen/lebewelt.json' with { type: 'json' };
import RE from '../../wissen/zahlen/reviereinrichtungen.json' with { type: 'json' };
// Verzahnung 22.12.2026: Aktivitätskennzahl des Wolfs (kl-laut-wolf-aktivitaet-anteil) für das Teilmodul aktivitaet
import KL from '../../wissen/zahlen/klanglandschaft.json' with { type: 'json' };
// Jagdarten 22.12.2026: Gesellschaftsjagd (go-) und Niederwild-Treibjagd (tn-) für das Teilmodul jagdarten
import GO from '../../wissen/zahlen/gesellschaftsjagd-organisation.json' with { type: 'json' };
import TN from '../../wissen/zahlen/treibjagd-niederwild.json' with { type: 'json' };
// Nachrecherche 23.12.2026: Strecke von Bewegungsjagden (bjs-) für die Gesellschaftsjagd in jagdarten
import BJS from '../../wissen/zahlen/bewegungsjagd-strecke.json' with { type: 'json' };
// Wilddichten 23.12.2026: neuer Stand Schwarzwild (wd-); auch von den Zusatzmodulen in zusatz/ gelesen
import WD from '../../wissen/zahlen/wilddichten.json' with { type: 'json' };
// Nachrecherche Holz und Betrieb 23.12.2026: Jagdleitung ohne Standkontrolle (nhb-)
import NHB from '../../wissen/zahlen/nachrecherche-holz-betrieb.json' with { type: 'json' };
import SA from './annahmen.json' with { type: 'json' };

const SATZ = new Map();
for (const block of Object.values(T.bloecke)) {
  for (const p of block.parameter || []) if (p.kennzahl && !SATZ.has(p.kennzahl)) SATZ.set(p.kennzahl, p);
}
const KENNZAHLEN = new Map();
for (const liste of [WJ, PEFC, VM, WT, WI, RN, WO, JA, TW, BS, WK, BES, WA, VB, LW, RE, KL, GO, TN, BJS, WD, NHB]) for (const z of liste) KENNZAHLEN.set(z.id, z);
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

/**
 * Für Teilmodule: Zahlenwert einer Kennung lesen und als benutzt vermerken (wie intern `z`).
 * Teilmodule bauen ihre Parameter damit beim Laden, so dass `BENUTZT` vollständig ist.
 */
export const kennwert = z;
/** Für Teilmodule: ganzer Datensatz einer Kennung (Spanne, Anmerkung …), als benutzt vermerkt. */
export const kenneintrag = ez;
/** Für Teilmodule: Kennung nur als benutzt vermerken (Formannahmen, die im Code stecken). */
export const vermerke = (...ids) => { for (const id of ids) { eintrag(id); BENUTZT.add(id); } };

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
 * Stände der Schwarzwildzahlen (sa-schwarz-stand). '2024' (Standard): mittlere Strecke 2014/15–2024/25 und gemessener
 * Nettozuwachs, aus den laufenden Kennzahlen. Die beiden anderen tragen ältere Spielstände und rechnen bitgleich wie
 * damals: '2013' die Zahlen vor dem 23.12.2026, '2024-alt' die ersten Zahlen vom 23.12.2026, bevor der doppelt gezählte
 * Landeswald berichtigt war. `fest` nennt die Annahme mit den eingefrorenen Zahlen. Sie umfasst alles, was die
 * Berichtigung geändert hat, also auch Rehstrecke und Jagdfläche, und folgt den Kennzahlen nicht mehr. Ihre
 * Verbisszahlen stehen in sa-altstand-verbiss.
 */
export const SCHWARZWILDSTAENDE = {
  2024: { strecke: 'wd-schwarz-streckendichte-th-2014-2024', zuwachs: 'wd-schwarz-nettozuwachs-polen' },
  2013: { strecke: 'wi-streckendichte-schwarzwild-th-2013', zuwachs: 'wi-zuwachs-schwarzwild-gesamtbestand', fest: 'sa-altstand-2013' },
  '2024-alt': { strecke: 'wd-schwarz-streckendichte-th-2014-2024', zuwachs: 'wd-schwarz-nettozuwachs-polen', fest: 'sa-altstand-2024-alt' },
};

/**
 * Zuwachsfassungen (sa-fassung-gemessen). 'verordnung' (Standard): Zuwachs der Jagdverordnung, keine unbemerkten Verluste.
 * 'gemessen': Zuwachs aus Messungen und unbemerkte Verluste als Anteil u aller Todesfälle nach Beginn der Jagdzeit;
 * der Bestand folgt daraus so, dass die Strecke gleich bleibt (README, Zuwachsfassung). Dam- und Muffelwild bleiben, wie
 * sie sind: Es gibt weder gemessenen Zuwachs noch eine Referenzdichte.
 */
export const ZUWACHSFASSUNGEN = ['verordnung', 'gemessen'];
/** Stufen der unbemerkten Verluste: unteres Ende der Spanne, Mittelwert, oberes Ende. */
export const VERLUSTSTUFEN = ['niedrig', 'mittel', 'hoch'];
const UNBEMERKT = { reh: 'sa-fassung-unbemerkt-reh', rot: 'sa-fassung-unbemerkt-rot', schwarz: 'sa-fassung-unbemerkt-schwarz' };

/** Anteil u der unbemerkten Todesfälle je Art aus einer Stufe oder aus Zahlen je Art (fehlende Art: Mittelwert). */
function unbemerkteAnteile(wahl) {
  const zahlen = wahl && typeof wahl === 'object';
  if (!zahlen && !VERLUSTSTUFEN.includes(wahl)) throw new Error(`Wildmodul: unbekannte Stufe unbemerkter Verluste ${wahl}`);
  const fremd = zahlen && Object.keys(wahl).find((k) => !UNBEMERKT[k]);
  if (fremd) throw new Error(`Wildmodul: für ${fremd} gibt es keinen Regler der unbemerkten Verluste`);
  return Object.fromEntries(Object.entries(UNBEMERKT).map(([art, id]) => {
    const { wert, spanne: [unten, oben] } = eintrag(id);
    const u = zahlen ? wahl[art] ?? wert : { niedrig: unten, mittel: wert, hoch: oben }[wahl];
    if (!(u >= unten && u <= oben)) throw new Error(`Wildmodul: unbemerkte Verluste ${art} nur von ${unten} bis ${oben}`);
    return [art, u];
  }));
}

/**
 * Baut den Parametersatz des Moduls. `ueberschreibungen` ersetzt einzelne Felder (flach je Block),
 * z. B. { verbiss: { verduennungExponent: 0 } } – für Spielregler und Tests.
 * `optionen.schwarzwildStand`: '2024' (Standard), '2013' oder '2024-alt' (SCHWARZWILDSTAENDE).
 * `optionen.zuwachsfassung`: 'verordnung' (Standard) oder 'gemessen' (ZUWACHSFASSUNGEN), nur mit Schwarzwildstand '2024'.
 * `optionen.unbemerkteVerluste` (nur 'gemessen'): 'niedrig' | 'mittel' (Standard) | 'hoch' oder { reh, rot, schwarz } als
 *   Anteil der Todesfälle nach Beginn der Jagdzeit, innerhalb der Spannen von sa-fassung-unbemerkt-*.
 */
export function erzeugeParameter(ueberschreibungen = {}, optionen = {}) {
  const schwarzStand = SCHWARZWILDSTAENDE[optionen.schwarzwildStand ?? '2024'];
  if (!schwarzStand) throw new Error(`Wildmodul: unbekannter Schwarzwildstand ${optionen.schwarzwildStand}`);
  vermerke('sa-schwarz-stand', 'sa-altstand-2013', 'sa-altstand-2024-alt', 'sa-altstand-verbiss');
  const fassung = optionen.zuwachsfassung ?? 'verordnung';
  if (!ZUWACHSFASSUNGEN.includes(fassung)) throw new Error(`Wildmodul: unbekannte Zuwachsfassung ${fassung}`);
  if (fassung === 'gemessen' && schwarzStand.fest) throw new Error('Wildmodul: Die Zuwachsfassung gemessen gibt es nur mit dem Schwarzwildstand 2024');
  if (fassung === 'verordnung' && optionen.unbemerkteVerluste != null) throw new Error('Wildmodul: unbemerkteVerluste gehört zur Zuwachsfassung gemessen');
  vermerke('sa-fassung-gemessen', 'sa-fassung-zuwachs-reh', 'wd-rot-zuwachs-nutzbar-th', ...Object.values(UNBEMERKT));
  const {
    jagdflaeche, rehstrecke, schwarzstrecke, schwarzzuwachs,
  } = schwarzStand.fest ? eintrag(schwarzStand.fest).wert : {
    jagdflaeche: z('wi-jagdflaeche-th-summe-drs-7-8489'),
    rehstrecke: z('wi-streckendichte-rehwild-th-gesamt-2022'),
    schwarzstrecke: z(schwarzStand.strecke),
    schwarzzuwachs: z(schwarzStand.zuwachs),
  };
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
      streckendichte: rehstrecke,
      sterblichkeit: pz('sa-sterblichkeit-sonstige-reh'),
      fallwildAnteil: pz('wi-fallwild-anteil-strecke-reh-ni'),
      // Streifgebiet Kernel 95 % (sa-austausch-form); Landschaft am Revier wählbar (sa-austauschflaeche-reh-landschaft)
      austauschflaeche: { weiblich: z('rn-reh-streifgebiet-kde95'), maennlich: z('rn-reh-streifgebiet-kde95') },
      austauschflaecheWaldgebiet: z('wi-streifgebiet-reh-sommer'),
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
      // Kernel 95 % je Geschlecht (NP Schwarzwald: weiblich 543, männlich 949 ha = Spanne der Kennzahl);
      // die Thüringer Werte (MCP über die ganze Laufzeit, rn-rot-streifgebiet-*-th) sind eine andere Methode
      // und dienen als Prüfstein (PRUEFBERICHT 10.1), nicht als Rechenwert.
      austauschflaeche: {
        weiblich: ez('wi-streifgebiet-rothirsch-jahr').spanne[0],
        maennlich: ez('wi-streifgebiet-rothirsch-jahr').spanne[1],
      },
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
      // Damwild: nur MCP-Werte gemessen (rn-dam-streifgebiet-*); Kernel-Ersatz wie Rotwild (sa-austauschflaeche-dam)
      austauschflaeche: (vermerke('sa-austauschflaeche-dam', 'rn-dam-streifgebiet-alttier', 'rn-dam-streifgebiet-hirsch'), {
        weiblich: ez('wi-streifgebiet-rothirsch-jahr').spanne[0],
        maennlich: ez('wi-streifgebiet-rothirsch-jahr').spanne[1],
      }),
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
      // Kernel 95 % besenderter Mufflons im Hinterlandswald (Hessen), beide Geschlechter
      austauschflaeche: { weiblich: z('wa-muffel-aktionsraum-kernel95'), maennlich: z('wa-muffel-aktionsraum-kernel95') },
      koerpermasse: z('wi-koerpermasse-weiblich-alt-muffel'),
      wildbret: { jung: z('wi-koerpermasse-weiblich-alt-muffel'), weiblich: z('wi-koerpermasse-weiblich-alt-muffel'), maennlich: z('wi-koerpermasse-weiblich-alt-muffel') },
      aeserhoehe: z('sa-aeserhoehe-reh'),
      verbeisst: true,
    },
    schwarz: {
      // Zuwachs bezogen auf den Gesamtbestand → je weibliches Stück
      zuwachsrate: schwarzzuwachs / 100 / wj,
      kennungen: schwarzStand,
      gliederung: {
        jung: pz('sa-abschussgliederung-schwarz-jung'),
        weiblich: (1 - pz('sa-abschussgliederung-schwarz-jung')) / 2,
        maennlich: (1 - pz('sa-abschussgliederung-schwarz-jung')) / 2,
      },
      streckendichte: schwarzstrecke,
      sterblichkeit: pz('sa-sterblichkeit-sonstige-schwarz'),
      fallwildAnteil: pz('wi-fallwild-anteil-strecke-schwarz-ni'),
      // Kernel 95 % (Mecklenburg, Primärmessung); früher 700 ha aus einem Literaturzitat (wi-streifgebiet-wildschwein)
      austauschflaeche: { weiblich: z('rn-sw-streifgebiet-kde95-mv'), maennlich: z('rn-sw-streifgebiet-kde95-mv') },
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
  if (fassung === 'gemessen') {
    const u = unbemerkteAnteile(optionen.unbemerkteVerluste ?? 'mittel');
    // Zuwachs je Stück des Frühjahrs bis zum Beginn der Jagdzeit, bei Referenzdichte. Reh und Rotwild: je weibliches
    // Stück gemessen, bei der Dichte des Gebiets, also ohne nochmalige Dämpfung. Schwarzwild: Der Messwert ist netto
    // nach den unbemerkten Verlusten und aus einem wachsenden Bestand; die Verluste kommen hinzu, die Dichte bleibt.
    const brutto = {
      reh: pz('sa-fassung-zuwachs-reh') * wj,
      rot: pz('wd-rot-zuwachs-nutzbar-th') * wj,
      schwarz: schwarzzuwachs / 100 * k0 / (1 - u.schwarz),
    };
    const zuwachsKennung = { reh: 'sa-fassung-zuwachs-reh', rot: 'wd-rot-zuwachs-nutzbar-th', schwarz: schwarzStand.zuwachs };
    for (const [art, b] of Object.entries(brutto)) {
      const a = arten[art];
      a.zuwachsrate = b / wj / k0;
      a.sterblichkeit = u[art] * b / (1 + u[art] * b); // m/(1 − m) = u · Zuwachs je Stück
      a.nutzbarerZuwachs = (1 - u[art]) * b; // Strecke je Stück des Frühjahrs, für die Streckenrückrechnung
      a.kennungen = { ...a.kennungen, zuwachs: zuwachsKennung[art], unbemerkt: UNBEMERKT[art] };
    }
  }
  for (const a of Object.values(arten)) {
    const streckeJeBestand = a.zuwachsrate * wj * k0 + 1 - 1 / (1 - a.sterblichkeit); // S/N im Gleichgewicht
    a.referenzdichte = a.streckendichte == null ? null : a.streckendichte / streckeJeBestand;
    const x = a.fallwildAnteil * (1 - a.sterblichkeit) * streckeJeBestand;
    a.fallwildRate = x / (1 + x);
  }

  // Formannahmen, die im Code stecken (Gleichungen in population.js, verbiss.js, schaele.js)
  for (const id of ['sa-austausch-form', 'sa-referenz-verbiss-dichte', 'sa-dichte-verbiss-form', 'sa-schaele-bezug']) BENUTZT.add(id);

  // --- Raum: Abwanderung der Jungrehe (Prüfung der Austauschform, sa-austausch-abwanderung) ------------
  const abwanderungReh = ez('rn-reh-abwanderung-anteil');
  const raum = {
    rehAbwanderung: {
      // Anteil abwandernder Jungrehe: Gesamtwert (offene und Mischlandschaft) bzw. Waldgebiet (Spanne[0])
      anteil: { misch: abwanderungReh.wert, waldgebiet: abwanderungReh.spanne[0] },
      distanzKm: z('rn-reh-abwanderung-distanz'),
    },
    landschaftStandard: (BENUTZT.add('sa-austauschflaeche-reh-landschaft'), 'misch'),
  };
  BENUTZT.add('sa-austausch-abwanderung');

  // --- Wolf und Luchs (wählbare Annahme, praedation.js; sa-praedation-*) ------------------------------
  const nahrungMitte = (id) => z(id) / 100;
  const praedation = {
    wolf: {
      dichte: ez('wo-eu-dichte').spanne, // Wölfe je 100 km², typische Spanne
      rissrateJahr: z('wo-oeko-rissrate-jahr'), // Huftiere je Wolf und Jahr (Białowieża, Übertragbarkeit offen)
      huftieranteil: pz('wo-oeko-huftieranteil-sachsen'),
      // Biomasseanteile Sachsen (Rudelvergleich, Mitte der Spanne)
      biomasse: {
        reh: nahrungMitte('wo-oeko-reh-sachsen'),
        schwarz: nahrungMitte('wo-oeko-schwein-sachsen'),
        rot: nahrungMitte('wo-oeko-rothirsch-sachsen'),
      },
      anteilMortalitaetLausitz: pz('wo-oeko-anteil-mortalitaet-lausitz'), // Prüfstein
      jagdZuWolf: ez('wo-oeko-jagd-zu-wolf-italien').spanne, // Prüfstein
      verbissKerngebiet: pz('wo-oeko-verbiss-kerngebiet-bialowieza'),
      verbissTerritoriumUebrig: (BENUTZT.add('sa-praedation-wolf-verbiss-verlagerung'), pz('sa-praedation-wolf-verbiss-territorium')),
    },
    luchs: {
      rissintervallReh: ez('rn-luchs-rissintervall-reh').spanne, // Tage von Riss zu Riss
      // Fläche je Luchs: Streifgebiet einer Luchsin (Anmerkung zu rn-luchs-streifgebiet-kuder), Spielannahme
      flaecheJeTierKm2: z('sa-praedation-luchs-flaeche-je-tier'),
      rateSchweden: pz('wi-luchs-praedationsrate-reh'), // Prüfstein
    },
  };
  for (const id of ['sa-praedation-wolf-stueckanteil', 'sa-praedation-stufen', 'rn-luchs-streifgebiet-kuder']) BENUTZT.add(id);

  const P = {
    arten,
    raum,
    praedation,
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
      // Stand 22.12.2026: artweise, wo Versuche vorliegen (sa-hoehenverlust-artweise); sonst hoehenverlustJahre
      hoehenverlustArt: (vermerke('vb-dw-buche-hoehenverlust-starkschnitt', 'vb-dw-fichte-hoehenverlust-einmalschnitt',
        'vb-dw-tanne-hoehenverlust-einmalschnitt'), ez('sa-hoehenverlust-artweise').wert),
      // Dichte-Verbiss-Beziehung: λ = λ_ref · B^ε (sa-verbiss-dichte-exponent); ε = 1 ergibt die frühere Form
      dichteExponent: (vermerke('vb-dw-tanne-elastizitaet-rehindex'), z('sa-verbiss-dichte-exponent')),
      dichteExponentSpanne: ez('vb-dw-tanne-elastizitaet-rehindex').spanne,
      // Untergrenze des häufigen Dichtebereichs (Rehindex 2 Stück/km²) relativ zur Thüringer Reh-Streckendichte;
      // darunter linear bis null (sa-verbiss-dichte-untergrenze)
      dichteUntergrenze: z('sa-verbiss-dichte-untergrenze') / rehstrecke,
      // Zusatzsterben artweise skaliert: Buche relativ zu Ahorn aus dem Schnittversuch (sa-zusatzsterben-artfaktor)
      sterbeFaktor: (BENUTZT.add('sa-zusatzsterben-artfaktor'),
        { buche: z('vb-dw-ueberleben-minus-einmalschnitt-buche') / z('vb-dw-ueberleben-minus-einmalschnitt-ahorn') }),
      gewichtExponent: z('sa-verbissgewicht-exponent'),
      // Verbissrate in einer Öffnung gegen den Bestand ringsum (nur mit ort: 'oeffnung')
      oeffnungFaktor: (vermerke(...['buche', 'edellaub', 'eiche'].flatMap((a) => [2012, 2022].map((j) => `vb-lf-bwi-offen-dicht-${a}-${j}`))),
        ez('sa-verbiss-oeffnung').wert),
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
      // Eiche, Kiefer, Lärche: Rate der Fichte × Verhältnis der geschälten Stammanteile BWI 2022 Thüringen
      // (sa-schaele-nebenbaumarten); früher 0
      faktor: (BENUTZT.add('sa-schaele-nebenbaumarten'), {
        eiche: z('vb-sc-bwi-th-eiche-schaele-gesamt-2022') / z('vb-sc-bwi-th-fichte-schaele-gesamt-2022'),
        kiefer: z('vb-sc-bwi-th-kiefer-schaele-gesamt-2022') / z('vb-sc-bwi-th-fichte-schaele-gesamt-2022'),
        laerche: z('vb-sc-bwi-th-laerche-schaele-gesamt-2022') / z('vb-sc-bwi-th-fichte-schaele-gesamt-2022'),
      }),
      // Prüfstein: Neuschäle (jünger als 12 Monate) Fichte ab 7 cm BHD, BWI 2022 Thüringen, Landesmittel
      bwiNeuschaeleFichte2022: pz('vb-sc-bwi-th-fichte-neuschaele-2022'),
      bhdBereich: (BENUTZT.add('sa-schaele-bhd-alle-arten'), ez('wi-schaele-bhd-bereich-fichte').spanne),
      faeuleAnteil: (BENUTZT.add('sa-schaele-folge-alle-arten'), pz('wi-schaele-faeule-anteil-fichte')),
      faeuleFortschrittCmJahr: z('wi-schaele-faeule-fortschritt-fichte'),
      faeuleVolumenanteil: pz('wi-schaele-faeule-volumenanteil-fichte'),
      wertverlustAnteil: pz('nr3-sc-wertverlust-fichte-je-geschaeltem-baum'),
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
  // Ältere Stände behalten auch die Verbisszahlen, mit denen sie angelegt sind (sa-altstand-verbiss)
  if (schwarzStand.fest) {
    Object.assign(P.verbiss, structuredClone(eintrag('sa-altstand-verbiss').wert));
    P.schaele.wertverlustAnteil = eintrag(schwarzStand.fest).wert.wertverlustSchaele;
  }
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
