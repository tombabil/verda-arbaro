// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Arbeiten des Forstbetriebs als Daten: Arbeitsfenster (Zeilen der Kalendertabelle), Sperren, Hinweise aus dem
// Naturkalender je Höhenstufe, Wettergruppen und Leistungswerte. Dazu dauerArbeit() mit Herkunft der Zahlen.
// Grundlage: wissen/betrieb/jahreslauf-arbeiten-und-fristen.md (Abschnitte Arbeitsfenster, Dauer und Leistung)
// und die dort genannten Verfahrenseinträge. Was die Wissensbasis nicht belegt, steht als `fehlt` mit Begründung.

import { wertVon, spanneVon, herkunft, kennzahl, spielannahme } from './kalenderdaten.js';
import { gesellschaftsjagdStrecke } from '../wild/index.js';

/**
 * Fenster: { zeile, bindung, beginnAbStufe?, wenn? }
 *   bindung 'recht'      außerhalb verboten (Sperre)
 *           'fachlich'   außerhalb fachlich unzulässig (Sperre, z. B. wurzelnackt pflanzen im Sommer)
 *           'empfehlung' außerhalb erlaubt, nur Hinweis; im Fenster erscheint die Arbeit in der Tagesliste
 *   beginnAbStufe: Basiskennung einer Naturzeile je Höhenstufe; das Fenster beginnt an deren frühestem Termin
 *   wenn: Bedingung an den Kontext (z. B. { baumart: 'fichte' })
 * natur: Basiskennungen von Naturzeilen; liegt der Tag in deren Spanne (Extremjahre), gibt es einen Hinweis.
 * sperren: Schlüssel der Sperrregeln in kalender.js.
 * wetter: Wettergruppen aus arbeitswetter.js.
 * leistung: { typ, einheit, varianten: { name: kennung }, standard?, bezug?, hinweise?: { variante: Text } } oder { fehlt: Text }.
 *   typ 'aufwand_wildmodul' (Bewegungsjagd): Stunden aus gesellschaftsjagdStrecke(...).aufwand des Wildmoduls.
 */
export const ARBEITEN = {
  holzernte_motormanuell: {
    name: 'Holzernte motormanuell',
    fenster: [{ zeile: 'kal-arbeit-fichte-frischholzeinschlag-guenstig', bindung: 'empfehlung', wenn: { baumart: 'fichte' } }],
    sperren: ['horst', 'freistellung', 'natura2000_specht', 'staatswald_vsg', 'brutzeit', 'fledermaus'],
    wetter: ['alle', 'faellen'],
    leistung: {
      typ: 'menge_je_stunde', einheit: 'Fm',
      varianten: {
        ksv_faellen: 've-komb-ksv-leistung-faellen',
        pferd: 've-pferd-leistung',
        vorrueckeraupe: 've-komb-raupe-leistung',
        hochgebirge_aufarbeitung: 've-mm-leistung-aufarbeitung-hgt',
      },
    },
  },
  holzernte_harvester: {
    name: 'Holzernte mit Harvester',
    fenster: [{ zeile: 'kal-arbeit-fichte-frischholzeinschlag-guenstig', bindung: 'empfehlung', wenn: { baumart: 'fichte' } }],
    sperren: ['horst', 'freistellung', 'natura2000_specht', 'staatswald_vsg', 'brutzeit', 'fledermaus'],
    wetter: ['alle', 'befahren'],
    leistung: { typ: 'stueckvolumen', einheit: 'Fm', reihe: 've-hf-leistung-harvester-sv' },
  },
  ruecken_forwarder: {
    name: 'Rücken mit Tragschlepper',
    fenster: [],
    sperren: ['horst', 'brutzeit'],
    wetter: ['alle', 'befahren'],
    leistung: { typ: 'stueckvolumen', einheit: 'Fm', reihe: 've-hf-leistung-forwarder-sv' },
  },
  laubwertholz_einschlag: {
    name: 'Einschlag Laubwertholz',
    fenster: [{ zeile: 'kal-arbeit-laubwertholz-einschlag', bindung: 'empfehlung' }],
    sperren: ['horst', 'freistellung', 'brutzeit', 'fledermaus'],
    wetter: ['alle', 'faellen'],
    leistung: { fehlt: 'Leistung für Wertholzeinschlag nicht eigens belegt; motormanuelle Werte siehe holzernte_motormanuell.' },
  },
  winterholz_abfuhr_fichte: {
    name: 'Winterholz Fichte abfahren (Polter und Restholz)',
    fenster: [{ zeile: 'kal-arbeit-winterholz-fichte-abfuhr', bindung: 'empfehlung' }],
    natur: ['kal-buchdrucker-schwaermbeginn'],
    sperren: [],
    wetter: ['alle'],
    leistung: { fehlt: 'Abfuhrleistung nicht belegt; Tauwetter- und Gewichtssperren Thüringer Landkreise nicht belegt.' },
  },
  kaeferkontrolle: {
    name: 'Borkenkäfer-Kontrolle',
    fenster: [{ zeile: 'kal-arbeit-kaeferkontrolle', bindung: 'empfehlung', beginnAbStufe: 'kal-buchdrucker-schwaermbeginn' }],
    sperren: [],
    wetter: ['alle'],
    leistung: { typ: 'minuten_je_menge', einheit: 'kritische Stellen', varianten: { standard: 'jl-kaeferkontrolle-zeit-je-stelle' }, standard: 'standard', zusatz: 'ohne Anfahrt' },
  },
  pflanzung_wurzelnackt: {
    name: 'Pflanzung wurzelnackt',
    fenster: [
      { zeile: 'kal-arbeit-pflanzung-fruehjahr-wurzelnackt', bindung: 'fachlich' },
      { zeile: 'kal-arbeit-pflanzung-herbst-wurzelnackt', bindung: 'fachlich' },
    ],
    natur: ['kal-schneedecke', 'kal-letzter-frost'],
    sperren: ['horst', 'brutzeit'],
    wetter: ['alle', 'pflanzen'],
    leistung: {
      typ: 'menge_je_stunde', einheit: 'Pflanzen', standard: 'tagesleistung',
      varianten: {
        tagesleistung: 'jl-pflanzleistung-tag',
        buchenbuehler_klemm: 've-pfl-buchenbuehler-klemm',
        rhodener_klemm: 've-pfl-rhodener-klemm',
        rhodener_loch: 've-pfl-rhodener-loch',
        hohlspaten_klemm: 've-pfl-hohlspaten-klemm',
        hohlspaten_loch: 've-pfl-hohlspaten-loch',
        erdbohrer: 've-pfl-erdbohrer',
        maschine: 've-pfl-maschine',
      },
      jeTag: { tagesleistung: true },
    },
  },
  pflanzung_container: {
    name: 'Pflanzung Ballen- und Containerpflanzen',
    fenster: [{ zeile: 'kal-arbeit-pflanzung-container', bindung: 'empfehlung' }],
    natur: ['kal-schneedecke', 'kal-letzter-frost'],
    sperren: ['horst', 'brutzeit'],
    wetter: ['alle', 'pflanzen'],
    leistung: { typ: 'menge_je_stunde', einheit: 'Pflanzen', varianten: { topf: 've-pfl-topf', tagesleistung: 'jl-pflanzleistung-tag' }, standard: 'topf', jeTag: { tagesleistung: true } },
  },
  pflanzgut_bestellen: {
    name: 'Pflanzgut anfragen',
    fenster: [
      { zeile: 'kal-arbeit-pflanzgut-bestellung-herbst', bindung: 'empfehlung' },
      { zeile: 'kal-arbeit-pflanzgut-bestellung-fruehjahr', bindung: 'empfehlung' },
    ],
    sperren: [],
    wetter: [],
    leistung: { fehlt: 'Büroarbeit; Vorlauf der Anzucht siehe jl-pflanzgut-anzuchtdauer.' },
  },
  wuchshuellen: {
    name: 'Wuchshüllen aufbauen',
    fenster: [],
    sperren: ['horst', 'brutzeit'],
    wetter: ['alle'],
    leistung: { typ: 'menge_je_stunde', einheit: 'Stück', varianten: { standard: 'jl-wuchshuelle-aufbau-leistung' }, standard: 'standard' },
  },
  zaunbau: {
    name: 'Wildschutzzaun bauen',
    fenster: [],
    sperren: ['horst', 'brutzeit'],
    wetter: ['alle'],
    leistung: {
      typ: 'minuten_je_menge', einheit: 'lfm', bezug: 100,
      varianten: {
        reh_holzpfahl: 'vb-sm-zaun-bauzeit-reh-holzpfahl',
        reh_metallpfahl: 'vb-sm-zaun-bauzeit-reh-metallpfahl',
        reh_schere: 'vb-sm-zaun-bauzeit-reh-schere',
        rot_pfahl: 'vb-sm-zaun-bauzeit-rot-pfahl',
        rot_haengezaun: 'vb-sm-zaun-bauzeit-rot-haengezaun',
        rot_elektro: 'vb-sm-zaun-bauzeit-rot-elektro',
      },
    },
  },
  zaunkontrolle: { name: 'Zaun kontrollieren', fenster: [], sperren: [], wetter: ['alle'], leistung: { fehlt: 'Zeitbedarf für Zaunkontrolle nicht belegt.' } },
  zaunabbau: { name: 'Zaun abbauen', fenster: [], sperren: ['horst', 'brutzeit'], wetter: ['alle'], leistung: { fehlt: 'Zeitbedarf für Zaunabbau nicht belegt.' } },
  kulturpflege: { name: 'Kulturpflege', fenster: [], sperren: ['horst', 'brutzeit'], wetter: ['alle'], leistung: { fehlt: 'Zeitbedarf für Kulturpflege nicht belegt.' } },
  jungbestandspflege: {
    name: 'Jungbestandspflege',
    fenster: [],
    sperren: ['horst', 'brutzeit'],
    wetter: ['alle'],
    leistung: { typ: 'stunden_je_menge', einheit: 'ha', varianten: { standard: 've-jp-zeitbedarf' }, standard: 'standard' },
  },
  fichten_nv_pflege: {
    name: 'Pflege dichter Fichten-Naturverjüngung (Kupferstecher)',
    fenster: [{ zeile: 'kal-arbeit-fichten-nv-pflege-kupferstecher', bindung: 'empfehlung' }],
    sperren: ['horst', 'brutzeit'],
    wetter: ['alle'],
    leistung: { typ: 'stunden_je_menge', einheit: 'ha', varianten: { standard: 've-jp-zeitbedarf' }, standard: 'standard' },
  },
  wertaestung_nadelholz: {
    name: 'Wertästung Nadelholz',
    fenster: [],
    sperren: ['horst', 'brutzeit'],
    wetter: ['alle', 'besteigen'],
    leistung: {
      typ: 'minuten_je_menge', einheit: 'Bäume',
      varianten: { bis_2_5m: 've-ast-zeit-bis-2-5m', bis_5m: 've-ast-zeit-0-5m', '5_bis_10m': 've-ast-zeit-5-10m', ueber_10m: 've-ast-zeit-ueber-10m' },
    },
  },
  kirsche_aestung: {
    name: 'Ästung Kirsche',
    fenster: [{ zeile: 'kal-arbeit-kirsche-aestung', bindung: 'empfehlung' }],
    sperren: ['horst', 'brutzeit'],
    wetter: ['alle', 'besteigen'],
    leistung: { fehlt: 'Zeitbedarf der Laubholzästung nicht belegt (nur Nadelholz, siehe wertaestung_nadelholz).' },
  },
  auszeichnen: {
    name: 'Auszeichnen',
    fenster: [],
    sperren: [],
    wetter: ['alle'],
    leistung: { typ: 'stunden_je_menge', einheit: 'ha', varianten: { standard: 'jl-auszeichnen-zeit' }, standard: 'standard' },
  },
  hiebsvorbereitung: {
    name: 'Hiebsvorbereitung (Planung bis Holzaufnahme)',
    fenster: [],
    sperren: [],
    wetter: ['alle'],
    leistung: { typ: 'stunden_je_menge', einheit: 'ha', varianten: { standard: 'jl-hiebsvorbereitung-zeit' }, standard: 'standard' },
  },
  holzaufnahme: { name: 'Holzaufnahme', fenster: [], sperren: [], wetter: ['alle'], leistung: { fehlt: 'Zeitbedarf der Holzaufnahme allein nicht belegt (nur in der Hiebsvorbereitung enthalten).' } },
  inventur: { name: 'Inventur', fenster: [], sperren: [], wetter: ['alle'], leistung: { fehlt: 'Zeitbedarf je Probekreis nicht belegt.' } },
  wegepflege: {
    name: 'Wegepflege mit Wegepflegegerät',
    fenster: [{ zeile: 'kal-arbeit-wegepflege-r2', bindung: 'empfehlung' }],
    natur: ['kal-amphibienwanderung'],
    sperren: [],
    wetter: ['alle'],
    leistung: { typ: 'menge_je_stunde', einheit: 'km', varianten: { standard: 'jl-wegepflege-r2-leistung' }, standard: 'standard' },
  },
  wegebau_grader: { name: 'Wegebau mit Grader', fenster: [], sperren: ['horst', 'brutzeit'], wetter: ['alle'], natur: ['kal-schneedecke'], leistung: { fehlt: 'Graderleistung nicht belegt.' } },
  hecke_auf_stock: {
    name: 'Hecken und Gehölze außerhalb des Waldes auf den Stock setzen',
    fenster: [{ zeile: 'kal-arbeit-hecke-auf-stock', bindung: 'empfehlung' }],
    sperren: ['gehoelzschnitt', 'horst'],
    wetter: ['alle'],
    leistung: { fehlt: 'Zeitbedarf nicht belegt.' },
  },
  roehricht_schneiden: {
    name: 'Röhricht zurückschneiden',
    fenster: [],
    sperren: ['roehricht'],
    wetter: ['alle'],
    leistung: { fehlt: 'Zeitbedarf nicht belegt.' },
  },
  tuempelpflege: {
    name: 'Tümpelpflege',
    fenster: [{ zeile: 'kal-arbeit-tuempelpflege', bindung: 'fachlich' }],
    natur: ['kal-amphibienwanderung'],
    sperren: [],
    wetter: ['alle'],
    leistung: { fehlt: 'Zeitbedarf nicht belegt.' },
  },
  mahd_waldwiese: {
    name: 'Mahd von Waldwiesen',
    fenster: [{ zeile: 'kal-natura2000-waldwiesenmahd', bindung: 'recht', wenn: { natura2000: true } }],
    sperren: ['horst'],
    wetter: ['alle'],
    leistung: { typ: 'stunden_je_menge', einheit: 'ha', varianten: { grosstechnik: 'olg-akh-maehen-gross', bergwiese_hand: 'olg-akh-maehen-bergwiese-hand' } },
  },
  maeusebonitur: {
    name: 'Mäuse-Schadbonitur in Kulturen',
    fenster: [{ zeile: 'kal-arbeit-maeusebonitur', bindung: 'empfehlung' }],
    sperren: [],
    wetter: ['alle'],
    leistung: { fehlt: 'Zeitbedarf nicht belegt.' },
  },
  verbissaufnahme: {
    name: 'Verbissaufnahme vor dem Austrieb',
    fenster: [{ zeile: 'kal-arbeit-verbissaufnahme', bindung: 'empfehlung' }],
    sperren: [],
    wetter: ['alle'],
    leistung: { fehlt: 'Zeitbedarf je Weiserfläche nicht belegt.' },
  },
  jagd: {
    name: 'Einzeljagd (Ansitz, Pirsch)',
    jagd: true,
    fenster: [],
    sperren: ['notzeit', 'setzzeit'],
    wetter: ['alle', 'jagd'],
    leistung: { fehlt: 'Die Dauer eines Ansitzes oder Pirschgangs legt der Jäger fest (Bezugsdauer im Wildmodul); Stunden je erlegtem Stück nach Tageszeit und Wetter sind nicht belegt. Kontrolle der Sitze: ansitzeinrichtung_kontrolle; Bau: ansitzeinrichtung_bau.' },
  },
  bewegungsjagd: {
    name: 'Bewegungsjagd',
    jagd: true,
    gesellschaftsjagd: true,
    fenster: [{ zeile: 'kal-arbeit-drueckjagdsaison', bindung: 'empfehlung' }],
    sperren: ['notzeit', 'setzzeit', 'horst'],
    wetter: ['alle', 'gesellschaftsjagd'],
    // 22.12.2026: Zeitbedarf aus dem Wildmodul (sa-gj-aufwand dort): Vorbereitung der Jagdleitung, Standkontrolle je Stand,
    // Anstellen und Jagdzeit aller Teilnehmer; ohne Anfahrt, Bergen, Aufbrechen und Nachsuche
    leistung: {
      typ: 'aufwand_wildmodul', einheit: 'Stände',
      kennungen: ['nhb-bj-jagdleitung-ohne-standkontrolle', 'ja-bj-standkontrolle-je-stand', 'go-anstellen-dauer'],
      zusatz: 'in Personenstunden aller Teilnehmer, mit Vorbereitung der Jagdleitung; ohne Anfahrt, Bergen, Aufbrechen und Nachsuche',
    },
  },
  // 22.12.2026: Ansitz- und Drückjagdeinrichtungen (Eintrag wild-jagd/reviereinrichtungen-ansitz.md)
  ansitzeinrichtung_bau: {
    name: 'Ansitzeinrichtung bauen oder aufstellen',
    fenster: [],
    sperren: ['horst', 'brutzeit'],
    wetter: ['alle'],
    leistung: {
      typ: 'stunden_je_menge', einheit: 'Stück', standard: 'kanzel',
      varianten: {
        kanzel: 're-ansitz-kanzel-bauzeit',
        kombisitz: 're-ansitz-kombisitz-arbeitszeit',
        kanzel_montage: 'bw-kanzel-montage',
      },
      hinweise: {
        kanzel: 'Neue Kanzel mit drei Helfern (Planungsbeispiel); ob die Stunden je Person oder für die Gruppe gelten, sagt die Quelle nicht.',
        kombisitz: 'Eigenbau eines 4-m-Kombisitzes (Praxiserfahrung eines Reviers).',
        kanzel_montage: 'Aufbau einer gekauften Fertigkanzel oder eines Bausatzes mit zwei bis drei Personen (Praxisbericht).',
      },
    },
  },
  ansitzeinrichtung_kontrolle: {
    name: 'Ansitzeinrichtungen auf Verkehrssicherheit prüfen (jährlich)',
    fenster: [],
    sperren: [],
    wetter: ['alle'],
    leistung: { typ: 'minuten_je_menge', einheit: 'Sitze', varianten: { standard: 're-ansitz-kontrolle-zeit' }, standard: 'standard', zusatz: 'ohne Anfahrt' },
  },
  drueckjagdstand_vorbereitung: {
    name: 'Drückjagdstände kontrollieren und vorbereiten',
    fenster: [{ zeile: 'kal-arbeit-drueckjagdsaison', bindung: 'empfehlung' }],
    sperren: ['horst'],
    wetter: ['alle'],
    leistung: {
      typ: 'minuten_je_menge', einheit: 'Stände', standard: 'standard',
      varianten: { standard: 're-ansitz-drueckjagdstand-vorbereitung', jagdablauf: 'ja-bj-standkontrolle-je-stand' },
    },
  },
  fuetterung_rotwild: {
    name: 'Rotwild füttern (Einstandsgebiet, mit Zustimmung)',
    fenster: [{ zeile: 'kal-fuetterung-rotwild', bindung: 'recht' }],
    notzeitErlaubt: true,
    sperren: [],
    wetter: [],
    leistung: { fehlt: 'Zeitbedarf nicht belegt.' },
  },
};

/**
 * Jagdzeiten Thüringen je Wildklasse (Zeilen kal-jagdzeit-*). Keiler, Überläufer und Frischlinge sind ganzjährig
 * jagdbar (thuerjzvo-2019, § 2; Eintrag jahreslauf-arbeiten-und-fristen.md). `befristet`: befristete Regel aus der
 * Anmerkung der Zeile (Rehböcke und Schmalrehe ab 1.4., ThürVSRVO bis 31.03.2027). `gesellschaftsjagd`: zusätzliches
 * Fenster auf Gesellschaftsjagden (Anmerkung der Zeile kal-arbeit-drueckjagdsaison).
 */
export const JAGDZEITEN = {
  rotwild: { zeile: 'kal-jagdzeit-rotwild', setzzeit: 'kal-setzzeit-rotwild' },
  rotwild_schmal: { zeile: 'kal-jagdzeit-rotwild-schmal', setzzeit: 'kal-setzzeit-rotwild' },
  damwild: { zeile: 'kal-jagdzeit-damwild', setzzeit: 'kal-setzzeit-damwild' },
  reh_ricke_kitz: { zeile: 'kal-jagdzeit-rehwild-ricken-kitze', setzzeit: 'kal-setzzeit-rehwild' },
  rehbock: {
    zeile: 'kal-jagdzeit-rehwild-boecke',
    befristet: { von: '04-01', bisDatum: '2027-03-31', kennung: 'kal-jagdzeit-rehwild-boecke', quelle: 'thuervsrvo-2022' },
    gesellschaftsjagd: { von: '10-16', bis: '01-15', kennung: 'kal-arbeit-drueckjagdsaison' },
  },
  schmalreh: {
    zeile: 'kal-jagdzeit-rehwild-schmalrehe',
    befristet: { von: '04-01', bisDatum: '2027-03-31', kennung: 'kal-jagdzeit-rehwild-schmalrehe', quelle: 'thuervsrvo-2022' },
  },
  muffel_widder: { zeile: 'kal-jagdzeit-muffel-widder' },
  muffel_uebrige: { zeile: 'kal-jagdzeit-muffel-uebrige', setzzeit: 'kal-setzzeit-muffelwild' },
  bache: { zeile: 'kal-jagdzeit-schwarzwild-bachen', setzzeit: 'kal-frischzeit-schwarzwild' },
  schwarzwild_uebrige: { ganzjaehrig: true, quelle: 'thuerjzvo-2019' },
};

/** Wildarten des Wildmoduls → Jagdzeitklassen (für die Planprüfung). */
export const WILDART_KLASSEN = {
  reh: ['rehbock', 'schmalreh', 'reh_ricke_kitz'],
  rot: ['rotwild', 'rotwild_schmal'],
  dam: ['damwild'],
  muffel: ['muffel_widder', 'muffel_uebrige'],
  schwarz: ['schwarzwild_uebrige', 'bache'],
};

export function arbeitDef(arbeit) {
  const a = ARBEITEN[arbeit];
  if (!a) throw new Error(`Kalender: unbekannte Arbeit ${arbeit} (bekannt: ${Object.keys(ARBEITEN).join(', ')})`);
  return a;
}

/** Stückvolumen-Stützstellen der Leistungsreihen (Kennungen ve-hf-leistung-*-sv-*). */
const SV_STUETZEN = [['0-13', 0.13], ['0-31', 0.31], ['0-47', 0.47], ['0-77', 0.77], ['1-2', 1.2]];

/** Leistung (Fm/MAS) nach Stückvolumen, log-log zwischen den Stützstellen (sa-kalender-leistung-interpolation). */
function leistungNachStueckvolumen(reihe, sv) {
  spielannahme('sa-kalender-leistung-interpolation');
  const punkte = SV_STUETZEN.map(([k, x]) => ({ kennung: `${reihe}-${k}`, x, y: wertVon(`${reihe}-${k}`) }));
  const hinweise = [];
  if (sv <= punkte[0].x) {
    if (sv < punkte[0].x) hinweise.push(`Stückvolumen ${sv} Fm unter der Leistungstafel (ab ${punkte[0].x}); Randwert genommen.`);
    return { leistung: punkte[0].y, kennungen: [punkte[0].kennung], hinweise };
  }
  const letzte = punkte[punkte.length - 1];
  if (sv >= letzte.x) {
    if (sv > letzte.x) hinweise.push(`Stückvolumen ${sv} Fm über der Leistungstafel (bis ${letzte.x}); Randwert genommen.`);
    return { leistung: letzte.y, kennungen: [letzte.kennung], hinweise };
  }
  for (let i = 0; i < punkte.length - 1; i++) {
    const a = punkte[i];
    const b = punkte[i + 1];
    if (sv >= a.x && sv <= b.x) {
      const t = (Math.log(sv) - Math.log(a.x)) / (Math.log(b.x) - Math.log(a.x));
      return { leistung: Math.exp(Math.log(a.y) + t * (Math.log(b.y) - Math.log(a.y))), kennungen: [a.kennung, b.kennung], hinweise };
    }
  }
  throw new Error('Kalender: Stückvolumen nicht zuzuordnen');
}

/**
 * Dauer einer Arbeit.
 * @param {string} arbeit Schlüssel aus ARBEITEN
 * @param {number} menge in der Einheit der Arbeit (Pflanzen, Stück, ha, lfm, Fm, km, Bäume, kritische Stellen)
 * @param {string} [hoehenstufe] Höhenstufe (nur geprüft; kein Leistungswert der Wissensbasis hängt von ihr ab)
 * @param {{ variante?: string, stueckvolumen?: number, stundenJeTag?: number, kraefte?: number }} [o]
 * @returns {{ arbeit, menge, einheit, stunden: number|null, stundenSpanne: number[]|null, tage: number|null,
 *   tageSpanne: number[]|null, variante: string|null, kennungen: string[], herkunft: object[], hinweise: string[], fehlt?: string }}
 */
export function dauerArbeit(arbeit, menge, hoehenstufe, o = {}) {
  const a = arbeitDef(arbeit);
  const L = a.leistung;
  const r = { arbeit, menge, einheit: L.einheit ?? null, stunden: null, stundenSpanne: null, tage: null, tageSpanne: null,
    variante: null, kennungen: [], herkunft: [], hinweise: [] };
  if (hoehenstufe !== undefined && hoehenstufe !== null) r.hinweise.push('Leistungswerte ohne Höhenstufenbezug (in der Wissensbasis nicht nach Höhe belegt).');
  if (L.fehlt) {
    r.fehlt = L.fehlt;
    return r;
  }
  if (!(menge >= 0)) throw new Error(`Kalender: Menge für ${arbeit} fehlt oder ist negativ`);
  const kraefte = o.kraefte ?? 1;
  if (!(kraefte > 0)) throw new Error('Kalender: kraefte muss größer 0 sein');

  let stunden;
  let spanne;
  if (L.typ === 'aufwand_wildmodul') {
    // Bewegungsjagd: menge = besetzte Stände (Schützen); Aufwand aus dem Wildmodul oder fertig übergeben (o.aufwand)
    let au = o.aufwand;
    if (!au) {
      if (!(o.flaeche_ha > 0)) throw new Error(`Kalender: ${arbeit} braucht die Treibfläche (flaeche_ha) oder den Aufwand aus dem Wildmodul (aufwand)`);
      au = gesellschaftsjagdStrecke({ flaeche_ha: o.flaeche_ha, dichte: {}, schuetzen: menge, treiber: o.treiber, hundefuehrer: o.hundefuehrer, dauer: o.dauer }).aufwand;
    }
    if (!(au.stunden >= 0)) throw new Error(`Kalender: Aufwand der ${arbeit} ohne Stunden`);
    stunden = au.stunden;
    spanne = [stunden, stunden];
    r.aufwand = au;
    r.kennungen.push(...(au.kennungen ?? L.kennungen));
    r.hinweise.push(`Zeitbedarf ${L.zusatz}.`, 'Spanne nicht belegt (Planwerte, Schätzung).');
  } else if (L.typ === 'stueckvolumen') {
    if (!(o.stueckvolumen > 0)) throw new Error(`Kalender: ${arbeit} braucht das Stückvolumen (Fm)`);
    const l = leistungNachStueckvolumen(L.reihe, o.stueckvolumen);
    stunden = menge / l.leistung;
    spanne = [stunden, stunden];
    r.kennungen.push(...l.kennungen, 'sa-kalender-leistung-interpolation');
    r.hinweise.push(...l.hinweise, 'Stunden sind Maschinenarbeitsstunden (MAS) je Maschine.');
  } else {
    const variante = o.variante ?? L.standard;
    if (!variante) throw new Error(`Kalender: ${arbeit} braucht eine Variante (${Object.keys(L.varianten).join(', ')})`);
    const id = L.varianten[variante];
    if (!id) throw new Error(`Kalender: unbekannte Variante ${variante} für ${arbeit} (${Object.keys(L.varianten).join(', ')})`);
    r.variante = variante;
    if (o.variante === undefined) r.hinweise.push(`Standardvariante ${variante}.`);
    if (L.hinweise?.[variante]) r.hinweise.push(L.hinweise[variante]);
    r.kennungen.push(id);
    const w = wertVon(id);
    const [lo, hi] = spanneVon(id);
    if (kennzahl(id).wert === undefined) r.kennungen.push('sa-spanne-mitte');
    const bezug = L.bezug ?? 1;
    if (L.jeTag && L.jeTag[variante]) {
      // Leistung je Tag und Person: Tage direkt, Stunden nur mit Arbeitsstunden je Tag
      r.tage = menge / w / kraefte;
      r.tageSpanne = [menge / hi / kraefte, menge / lo / kraefte];
      if (o.stundenJeTag > 0) {
        r.stunden = menge / w * o.stundenJeTag;
        r.stundenSpanne = [menge / hi * o.stundenJeTag, menge / lo * o.stundenJeTag];
      } else {
        r.hinweise.push('Stunden nur mit stundenJeTag (Arbeitsstunden je Tag sind nicht belegt).');
      }
      r.herkunft = r.kennungen.map(herkunft);
      return r;
    }
    if (L.typ === 'menge_je_stunde') {
      stunden = menge / w;
      spanne = [menge / hi, menge / lo];
    } else if (L.typ === 'stunden_je_menge') {
      stunden = menge * w;
      spanne = [menge * lo, menge * hi];
    } else if (L.typ === 'minuten_je_menge') {
      stunden = (menge / bezug) * w / 60;
      spanne = [(menge / bezug) * lo / 60, (menge / bezug) * hi / 60];
    } else {
      throw new Error(`Kalender: unbekannter Leistungstyp ${L.typ}`);
    }
    if (L.zusatz) r.hinweise.push(`Zeitbedarf ${L.zusatz}.`);
  }
  r.stunden = stunden;
  r.stundenSpanne = spanne;
  if (o.stundenJeTag > 0) {
    r.tage = stunden / o.stundenJeTag / kraefte;
    r.tageSpanne = spanne.map((s) => s / o.stundenJeTag / kraefte);
  } else {
    r.hinweise.push('Tage nur mit stundenJeTag (Arbeitsstunden je Tag sind nicht belegt).');
  }
  // Spielannahmen des Wildmoduls (sa-gj-…) stehen nicht in annahmen.json dieses Moduls
  r.herkunft = r.kennungen.map((k) => (L.typ === 'aufwand_wildmodul' && k.startsWith('sa-') ? { kennung: k, status: 'spielannahme', quelle: 'annahmen.json (Wildmodul)' } : herkunft(k)));
  return r;
}
