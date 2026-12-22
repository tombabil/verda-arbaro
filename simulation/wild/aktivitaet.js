// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Aktivität und Sichtbarkeit des Schalenwilds im Jahres- und Tageslauf, Wetterfaktoren und die
// Erfolgswahrscheinlichkeit eines Ansitzes (Vorschlag „Ansitzmodell“ im Eintrag Jagdaufwand und
// Jagderfolg). Zusatzschicht: Die Funktionen lesen Dichten, ändern aber weder Bestand noch Verbiss
// noch Strecke des Jahresmodells. Dichte in Stück je 100 ha wie im übrigen Modul.
//
// Gleichungen (README, Abschnitt „Aktivität, Sichtbarkeit und Ansitz“):
//   Reh, Tagesgang (stückweise konstant, sa-akt-reh-tagesgang-form):
//     Dämmerungsfenster je ±h_D um Sonnenauf- und -untergang tragen zusammen den Anteil a_D;
//     der Rest (1 − a_D) verteilt sich so auf Tag und Nacht, dass r_Tag / (r_Tag + r_Nacht) = I
//     (r = Aktivität je Stunde). I = I_ruhig + s · (I_gestört − I_ruhig), in der Jagdzeit I / f_J,
//     in der Schonzeit bei hoher Luchsdichte I · f_L.
//   Schwarzwild, Tagesgang: Anteil a_T der Aktivität bei Tageslicht (Sonnenauf- bis -untergang),
//     1 − a_T nachts, je gleichmäßig verteilt.
//   Ansitz: P(Anblick) = 1 − exp(−λ₀ · D/D₀ · S · O · B · W · J · ∫ g(t) dt / ḡ_Bezug)
//     λ₀ = −ln(1 − p_Anblick,Bezug) / t_Bezug; P(Erlegung) = P(Anblick) · q · R_Treffer,
//     q = (1 / Ansitze je Stück) / p_Anblick,Bezug, R_Treffer = P_T(d) · L / P_T(d_Bezug),
//     P_T(d) = C / (C + e^(k·d)).

import { PARAMETER, kennwert, kenneintrag, vermerke, herkunft, eintrag } from './parameter.js';

const mitte = (id) => {
  const e = kenneintrag(id);
  return Array.isArray(e.spanne) ? (e.spanne[0] + e.spanne[1]) / 2 : e.wert;
};

const MONATE = ['jan', 'feb', 'mar', 'apr', 'mai', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dez'];

// --- Parameter beim Laden (damit BENUTZT vollständig ist) ------------------------------------------
vermerke('sa-akt-reh-tagesgang-form', 'sa-akt-sw-tagesgang-form', 'sa-akt-reh-stoerung-interpolation',
  'sa-akt-kitze-scheu-verlauf', 'sa-akt-wetter-bezug-monatsmittel', 'sa-akt-bezugsdichte',
  'sa-akt-ansitz-bezugsfenster', 'sa-akt-ort-bezug');

const jagddruck = kenneintrag('sa-akt-jagddruck').wert;

export const AKTIVITAET_PARAMETER = Object.freeze({
  monat: {
    reh: MONATE.map((m) => ({ id: `ja-sicht-reh-monatsfaktor-${m}`, wert: kennwert(`ja-sicht-reh-monatsfaktor-${m}`) })),
    kitzeOktober: kennwert('sa-akt-kitze-scheu-oktober'),
    kitzeJanuar: kennwert('ja-sicht-kitze-nach-jagdbeginn-jan'),
  },
  reh: {
    daemmerungsanteil: kennwert('wi-aktivitaet-reh-daemmerungsanteil'),
    daemmerungsfenster: kennwert('sa-akt-daemmerungsfenster'),
    tagesindexRuhig: kennwert('wi-aktivitaet-reh-tagesindex-ruhig'),
    tagesindexGestoert: kennwert('wi-aktivitaet-reh-tagesindex-gestoert'),
    jagdzeitTeiler: kennwert('wi-aktivitaet-reh-jagdzeit-faktor'),
    luchsFaktor: kennwert('wi-aktivitaet-reh-luchs-faktor'),
    tagesindexBezug: kenneintrag('sa-akt-reh-tagesgang-form').tagesindexBezug,
  },
  schwarz: {
    tageslichtanteil: kennwert('wi-aktivitaet-schwarzwild-tagaktivitaet-mv'),
    aktiverTagesanteil: kennwert('wi-aktivitaet-schwarzwild-tagesanteil'),
    aktivitaetsdauer: kenneintrag('rn-sw-aktivitaetsdauer').spanne,
    temperaturObergrenze: kennwert('tw-sw-aktivitaet-temperatur-obergrenze'),
    hitze: kenneintrag('sa-akt-sw-hitze-abnahme').wert,
    mondSchwelle: kennwert('tw-sw-nachtaktivitaet-himmelshelligkeit-schwelle'),
    mondMinderung: kennwert('sa-akt-sw-mond-minderung'),
    mondMinderungSpanne: kenneintrag('sa-akt-sw-mond-minderung').spanne,
    mondIndexMax: kenneintrag('sa-akt-sw-mond-minderung').indexMax,
  },
  muffel: { aktiverTagesanteil: kenneintrag('rn-muffel-aktiv-anteil').spanne },
  // Verzahnung 22.12.2026: Wolf (Prozent → Anteil); Kennzahl aus klanglandschaft.json, über parameter.js geladen
  wolf: { aktiverTagesanteil: kennwert('kl-laut-wolf-aktivitaet-anteil') / 100 },
  wetter: {
    jahreszeiten: kenneintrag('sa-akt-wetter-jahreszeiten').wert,
    temperatur: {
      sommer: kennwert('tw-reh-ansitz-rr-temperatur-sommer'),
      herbst: kennwert('tw-reh-ansitz-rr-temperatur-herbst'),
      winter: kennwert('tw-reh-ansitz-rr-temperatur-winter'),
    },
    regen: {
      sommer: kennwert('tw-reh-ansitz-rr-regenstunde-sommer'),
      herbst: kenneintrag('sa-akt-wetter-regen-herbst-winter').wert.herbst,
      winter: kenneintrag('sa-akt-wetter-regen-herbst-winter').wert.winter,
    },
    windSommer: kennwert('tw-reh-ansitz-rr-wind-sommer'),
    windNeutral: kennwert('sa-akt-wetter-wind-neutral'),
    bewegungsjagd: {
      temperatur: kennwert('tw-reh-bewegungsjagd-rr-temperatur'),
      regen: kennwert('tw-reh-bewegungsjagd-rr-regenstunde'),
      wind: kennwert('tw-reh-bewegungsjagd-rr-wind'),
      schnee: kennwert('tw-reh-bewegungsjagd-rr-schneehoehe'),
    },
    grenzen: kenneintrag('sa-akt-wetter-grenzen').spanne,
    windAufWechsel: kennwert('sa-akt-wind-auf-wechsel'),
    rotVollmondSpaet: kennwert('tw-rot-strecke-vollmond-spaet') / 100,
    rotNiederschlag10mm: kennwert('tw-rot-strecke-niederschlag-10mm') / 100,
    rotSpaeteMonate: kenneintrag('sa-akt-rot-spaete-jagdzeit').wert,
  },
  ansitz: {
    reh: {
      anblickBezug: mitte('jv-ansitz-anblick-reh-nrw'),
      dauerBezug: (vermerke('sa-akt-ansitzdauer-uebertragen'), kennwert('jv-ansitz-dauer-mittel')),
      ansitzeJeStueck: mitte('jv-ansitz-ansitze-je-reh-nrw'),
      entfernungBezug: mitte('ja-schuss-entfernung-reh-mittel'),
      ort: { kanzel: 1, drueckjagdstand: kennwert('sa-akt-ort-reh-drueckjagdstand'), aesungsflaeche: kennwert('sa-akt-ort-aesungsflaeche') },
      ortIds: { kanzel: ['sa-akt-ort-bezug'], drueckjagdstand: ['jv-ansitz-ansitze-je-reh-kanzel-berlin', 'sa-akt-ort-reh-drueckjagdstand'], aesungsflaeche: ['sa-akt-ort-aesungsflaeche'] },
      flucht: kenneintrag('ja-flucht-liegt-anteil-reh').spanne,
      fluchtId: 'ja-flucht-liegt-anteil-reh',
      masse: kennwert('wi-koerpermasse-weiblich-alt-reh'),
      masseId: 'wi-koerpermasse-weiblich-alt-reh',
    },
    schwarz: {
      anblickBezug: kennwert('jv-ansitz-anblick-schwarzwild'),
      dauerBezug: kennwert('jv-ansitz-dauer-mittel'),
      ansitzeJeStueck: kennwert('jv-ansitz-kirrung-ansitze-je-sau'),
      entfernungBezug: mitte('ja-schuss-entfernung-sau-mittel'),
      // Stunden je Sau Kirrung / Feld: Rate je Stunde, nicht je Ansitz (der Eintrag nennt 9/21 = 0,43 je Ansitz)
      ort: {
        kirrung: 1,
        feldkante: kennwert('jv-ansitz-kirrung-stunden-je-sau') / kennwert('jv-ansitz-feld-stunden-je-sau'),
        aesungsflaeche: kennwert('sa-akt-ort-aesungsflaeche'),
      },
      ortIds: { kirrung: ['sa-akt-ort-bezug'], feldkante: ['jv-ansitz-kirrung-stunden-je-sau', 'jv-ansitz-feld-stunden-je-sau'], aesungsflaeche: ['sa-akt-ort-aesungsflaeche'] },
      flucht: kenneintrag('ja-flucht-liegt-anteil-sau').spanne,
      fluchtId: 'ja-flucht-liegt-anteil-sau',
      masse: kennwert('wi-wildbret-schwarz-bache'),
      masseId: 'wi-wildbret-schwarz-bache',
    },
    bestand: kenneintrag('sa-akt-sichtbarkeit-bestand').wert,
    jagddruck: {
      ...jagddruck,
      // Bezug: Ansitzintensität des Eichreviers, auf Kreis und Zeitfenster umgelegt
      nBezug: mitte('jv-ansitz-intensitaet-nrw') * Math.PI * jagddruck.radiusM ** 2 / 10000 * jagddruck.tage / 365,
    },
    trefferKonstante: kennwert('sa-akt-trefferkurve-konstante'),
    trefferK: kennwert('ja-schuss-trefferkurve-koeffizient'),
    lage: kenneintrag('sa-akt-treffer-lagefaktoren').wert,
    fehlschuss: kennwert('ja-schuss-fehlschuss-erstschuss-uk'),
    verwundet: kennwert('ja-schuss-verwundet-erstschuss-uk'),
    fluchtKoeffizient: kennwert('ja-flucht-lungenschuss-koeffizient'),
    fluchtForm: kenneintrag('sa-akt-flucht-form').wert,
  },
});
const A = AKTIVITAET_PARAMETER;

// --- Hilfen ----------------------------------------------------------------------------------------

/**
 * Beschreibt einen Faktor samt Herkunft: 'belegt' (nur Kennzahlen), 'teilweise' (Kennzahlen und
 * Spielannahmen), 'annahme' (nur Spielannahmen), 'neutral' (kein Beleg, Faktor 1).
 */
function faktor(name, wert, ids = [], hinweis) {
  const kennungen = [...new Set(ids)];
  const herk = kennungen.map((id) => herkunft(id));
  const sa = herk.filter((h) => h === 'spielannahme').length;
  const art = kennungen.length === 0 ? 'neutral' : sa === 0 ? 'belegt' : sa === kennungen.length ? 'annahme' : 'teilweise';
  const status = [...new Set(kennungen.filter((id) => herkunft(id) !== 'spielannahme').map((id) => eintrag(id).status))];
  const f = { name, wert, art, kennungen, status };
  if (hinweis) f.hinweis = hinweis;
  return f;
}

/** Faktorbeschreibung für andere Teilmodule (jagdarten.js), gleiche Einordnung wie hier. */
export const aktFaktor = faktor;

function pruefeSonne(sa, su, art) {
  const h = art === 'reh' ? A.reh.daemmerungsfenster : 0;
  if (!(Number.isFinite(sa) && Number.isFinite(su))) throw new Error('Aktivität: Sonnenauf- und -untergang (Stunden) angeben');
  if (!(sa - h >= 0 && su + h <= 24 && su - sa > 2 * h)) throw new Error('Aktivität: Sonnenzeiten außerhalb des gültigen Bereichs');
}

const mod24 = (t) => ((t % 24) + 24) % 24;

// --- Jahreslauf ------------------------------------------------------------------------------------

/**
 * Sichtbarkeit im Monat relativ zum Jahresmittel. Belegt nur für Rehwild (Beobachtungsfahrten,
 * Borgerhau); mit `ziel: 'kitz'` zusätzlich die Scheu der Kitze nach Jagdbeginn (Oktober bis Januar).
 * Andere Arten: Faktor 1, Art 'neutral'.
 * @param {string} art @param {number} monat 1–12 @param {{ziel?: string}} [o]
 */
export function aktMonatsfaktor(art, monat, o = {}) {
  if (!(monat >= 1 && monat <= 12)) throw new Error('Aktivität: Monat 1–12');
  if (art !== 'reh') return faktor('monat', 1, [], 'Für diese Art ist kein Monatsfaktor belegt.');
  const m = A.monat.reh[monat - 1];
  let wert = m.wert;
  const ids = [m.id];
  if (o.ziel === 'kitz') {
    const k = kitzScheu(monat);
    if (k !== 1) {
      wert *= k;
      ids.push('ja-sicht-kitze-nach-jagdbeginn-jan', 'sa-akt-kitze-scheu-oktober', 'sa-akt-kitze-scheu-verlauf');
    }
  }
  return faktor('monat', wert, ids, 'Sichtungen auf Beobachtungsfahrten (Borgerhau), aus einer Kurve abgelesen.');
}

function kitzScheu(monat) {
  // Oktober (10) bis Januar (1): linear von Oktober- zu Januarwert; sonst 1 (sa-akt-kitze-scheu-verlauf)
  const schritt = { 10: 0, 11: 1, 12: 2, 1: 3 }[monat];
  if (schritt == null) return 1;
  return A.monat.kitzeOktober + (A.monat.kitzeJanuar - A.monat.kitzeOktober) * schritt / 3;
}

// --- Tagesgang -------------------------------------------------------------------------------------

/** Tagesindex Reh (Anteil Tag an Tag + Nacht, ohne Dämmerung) für Störung s ∈ [0, 1], Jagdzeit und Luchs. */
export function aktRehTagesindex({ stoerung = 0, jagdzeit = false, luchs = false } = {}) {
  const s = stoerung === 'ruhig' ? 0 : stoerung === 'gestoert' ? 1 : stoerung;
  if (!(s >= 0 && s <= 1)) throw new Error('Aktivität: Störung 0–1 oder ruhig/gestoert');
  let I = A.reh.tagesindexRuhig + s * (A.reh.tagesindexGestoert - A.reh.tagesindexRuhig);
  const ids = ['wi-aktivitaet-reh-tagesindex-ruhig', 'wi-aktivitaet-reh-tagesindex-gestoert'];
  if (s > 0 && s < 1) ids.push('sa-akt-reh-stoerung-interpolation');
  if (jagdzeit) { I /= A.reh.jagdzeitTeiler; ids.push('wi-aktivitaet-reh-jagdzeit-faktor'); }
  // Luchswirkung vor allem in der Schonzeit, in der Jagdzeit weitgehend aufgehoben (Anmerkung der Kennzahl)
  else if (luchs) { I *= A.reh.luchsFaktor; ids.push('wi-aktivitaet-reh-luchs-faktor'); }
  return faktor('tagesindex', Math.min(I, 1), ids);
}

/**
 * Phasen des Tages mit Aktivitätsdichte (Anteil der Tagesaktivität je Stunde) für Reh oder Schwarzwild.
 * @returns {{phasen: {name, von, bis, dichte}[], kennungen: string[]}} Phasen decken [0, 24) ab.
 */
export function aktTagesphasen(art, o) {
  const { sonnenaufgang: sa, sonnenuntergang: su } = o;
  pruefeSonne(sa, su, art);
  if (art === 'reh') {
    const h = A.reh.daemmerungsfenster;
    const ti = aktRehTagesindex(o);
    const I = ti.wert;
    const hTag = su - sa - 2 * h;
    const hNacht = 24 - (su - sa) - 2 * h;
    const rest = 1 - A.reh.daemmerungsanteil;
    let rTag;
    let rNacht;
    if ((o.tagesindexBezug || A.reh.tagesindexBezug) === 'anteil') {
      rTag = rest * I / hTag;
      rNacht = rest * (1 - I) / hNacht;
    } else {
      const c = rest / (I * hTag + (1 - I) * hNacht);
      rTag = I * c;
      rNacht = (1 - I) * c;
    }
    const rD = A.reh.daemmerungsanteil / 2 / (2 * h);
    return {
      phasen: [
        { name: 'nacht', von: 0, bis: sa - h, dichte: rNacht },
        { name: 'morgendaemmerung', von: sa - h, bis: sa + h, dichte: rD },
        { name: 'tag', von: sa + h, bis: su - h, dichte: rTag },
        { name: 'abenddaemmerung', von: su - h, bis: su + h, dichte: rD },
        { name: 'nacht', von: su + h, bis: 24, dichte: rNacht },
      ],
      kennungen: ['wi-aktivitaet-reh-daemmerungsanteil', 'sa-akt-daemmerungsfenster', 'sa-akt-reh-tagesgang-form', ...ti.kennungen],
    };
  }
  if (art === 'schwarz') {
    const aT = o.tageslichtanteil ?? A.schwarz.tageslichtanteil;
    if (!(aT >= 0 && aT <= 1)) throw new Error('Aktivität: Tageslichtanteil 0–1');
    const rTag = aT / (su - sa);
    const rNacht = (1 - aT) / (24 - (su - sa));
    return {
      phasen: [
        { name: 'nacht', von: 0, bis: sa, dichte: rNacht },
        { name: 'tag', von: sa, bis: su, dichte: rTag },
        { name: 'nacht', von: su, bis: 24, dichte: rNacht },
      ],
      kennungen: ['wi-aktivitaet-schwarzwild-tagaktivitaet-mv', 'sa-akt-sw-tagesgang-form'],
    };
  }
  return null;
}

/**
 * Aktivität zur Stunde relativ zum Tagesmittel (Mittel über 24 h = 1).
 * Reh und Schwarzwild belegt; andere Arten Faktor 1 ('neutral').
 * @param {string} art @param {number} stunde 0–24 (Dezimalstunden, Ortszeit)
 * @param {{sonnenaufgang:number, sonnenuntergang:number, stoerung?:number|string, jagdzeit?:boolean, luchs?:boolean}} o
 */
export function aktTagesgang(art, stunde, o) {
  const t = aktTagesphasen(art, o);
  if (!t) return { ...faktor('tageszeit', 1, [], 'Für diese Art ist kein Tagesgang in Zahlen belegt.'), phase: null };
  const x = mod24(stunde);
  const p = t.phasen.find((q) => x >= q.von && x < q.bis) || t.phasen[t.phasen.length - 1];
  return { ...faktor('tageszeit', p.dichte * 24, t.kennungen), phase: p.name };
}

/** Anteil der Tagesaktivität im Zeitraum [von, bis] (Stunden; bis > 24 läuft über Mitternacht). */
export function aktAnteilZeitraum(art, von, bis, o) {
  const t = aktTagesphasen(art, o);
  if (!(bis >= von)) throw new Error('Aktivität: Zeitraum mit bis ≥ von');
  if (!t) return { anteil: (bis - von) / 24, art: 'neutral', kennungen: [] };
  let summe = 0;
  for (let tagBeginn = Math.floor(von / 24) * 24; tagBeginn < bis; tagBeginn += 24) {
    for (const p of t.phasen) {
      const a = Math.max(von, tagBeginn + p.von);
      const b = Math.min(bis, tagBeginn + p.bis);
      if (b > a) summe += (b - a) * p.dichte;
    }
  }
  return { anteil: summe, ...faktor('anteil', summe, t.kennungen) };
}

/**
 * Tagesanteile, die verschiedene Studien messen – getrennt, nicht verrechnet.
 *  - aktiverTagesanteil: Anteil des ganzen Tages, in dem das Tier aktiv ist
 *  - tageslichtanteil:   Anteil der Aktivität, der auf das Tageslicht fällt
 *  - aktivitaetsdauer:   aktive Stunden je Tag
 */
export function aktTagesanteile(art) {
  if (art === 'schwarz') {
    return {
      aktiverTagesanteil: faktor('aktiverTagesanteil', A.schwarz.aktiverTagesanteil, ['wi-aktivitaet-schwarzwild-tagesanteil']),
      tageslichtanteil: faktor('tageslichtanteil', A.schwarz.tageslichtanteil, ['wi-aktivitaet-schwarzwild-tagaktivitaet-mv']),
      aktivitaetsdauer: { ...faktor('aktivitaetsdauer', null, ['rn-sw-aktivitaetsdauer']), spanne: A.schwarz.aktivitaetsdauer, einheit: 'h/Tag' },
    };
  }
  if (art === 'muffel') {
    return { aktiverTagesanteil: { ...faktor('aktiverTagesanteil', null, ['rn-muffel-aktiv-anteil']), spanne: A.muffel.aktiverTagesanteil } };
  }
  if (art === 'reh') {
    return { daemmerungsanteil: faktor('daemmerungsanteil', A.reh.daemmerungsanteil, ['wi-aktivitaet-reh-daemmerungsanteil']) };
  }
  if (art === 'wolf') {
    return {
      aktiverTagesanteil: faktor('aktiverTagesanteil', A.wolf.aktiverTagesanteil, ['kl-laut-wolf-aktivitaet-anteil'],
        'Frei lebende Wölfe in Białowieża (Polen), Gipfel in der Morgen- und Abenddämmerung; für Thüringen nicht gemessen.'),
    };
  }
  return {};
}

// --- Wetter und Mond -------------------------------------------------------------------------------

/** Jahreszeit der bayerischen Streckenmodelle (Reh) für ein Datum; null außerhalb (Frühjahr). */
export function aktWetterJahreszeit(monat, tag = 15) {
  const x = monat * 100 + tag;
  for (const [name, [vm, vt, bm, bt]] of Object.entries(A.wetter.jahreszeiten)) {
    const von = vm * 100 + vt;
    const bis = bm * 100 + bt;
    if (von <= bis ? x >= von && x <= bis : x >= von || x <= bis) return name;
  }
  return null;
}

/**
 * Wetterfaktor je Art. Reh: relatives Erlegungsrisiko (Strecke, enthält auch das Verhalten der Jäger)
 * nach den bayerischen Modellen; Schwarzwild: Aktivität nach Temperatur, Mond als wählbare Annahme
 * (Standard neutral); Rotwild: Strecke nach Mond und Regen (Westnorwegen, übertragen);
 * Dam- und Muffelwild: kein Faktor belegt.
 * @param {string} art
 * @param {object} w { monat, tag, temperatur, temperaturMonatsmittel, regenstunden, wind, windMonatsmittel,
 *   schneehoehe, jagdart: 'ansitz'|'bewegungsjagd', regen (bool), himmelshelligkeit (0–4), mondMinderung,
 *   mondanteil (0–1), niederschlagMm, spaeteJagdzeit }
 */
export function aktWetterfaktor(art, w = {}) {
  const teile = [];
  if (art === 'reh') {
    const jz = aktWetterJahreszeit(w.monat, w.tag);
    const dT = w.temperaturMonatsmittel != null && w.temperatur != null ? w.temperatur - w.temperaturMonatsmittel : (w.temperaturAbweichung ?? 0);
    const dV = w.windMonatsmittel != null && w.wind != null ? w.wind - w.windMonatsmittel : (w.windAbweichung ?? 0);
    const regen = w.regenstunden ?? 0;
    if (w.jagdart === 'bewegungsjagd') {
      if (jz !== 'winter') return faktor('wetter', 1, [], 'Bewegungsjagd: Faktoren nur für den Winter belegt.');
      const b = A.wetter.bewegungsjagd;
      teile.push(faktor('temperatur', b.temperatur ** dT, ['tw-reh-bewegungsjagd-rr-temperatur', 'sa-akt-wetter-bezug-monatsmittel']));
      teile.push(faktor('regen', b.regen ** regen, ['tw-reh-bewegungsjagd-rr-regenstunde']));
      teile.push(faktor('wind', b.wind ** dV, ['tw-reh-bewegungsjagd-rr-wind', 'sa-akt-wetter-bezug-monatsmittel']));
      teile.push(faktor('schnee', b.schnee ** (w.schneehoehe ?? 0), ['tw-reh-bewegungsjagd-rr-schneehoehe']));
    } else {
      if (!jz) return faktor('wetter', 1, [], 'Außerhalb der untersuchten Jagdzeiten ist kein Wetterfaktor belegt.');
      teile.push(faktor('temperatur', A.wetter.temperatur[jz] ** dT, [`tw-reh-ansitz-rr-temperatur-${jz}`, 'sa-akt-wetter-bezug-monatsmittel']));
      teile.push(faktor('regen', A.wetter.regen[jz] ** regen,
        jz === 'sommer' ? ['tw-reh-ansitz-rr-regenstunde-sommer'] : ['tw-reh-ansitz-rr-regenstunde-sommer', 'sa-akt-wetter-regen-herbst-winter']));
      if (jz === 'sommer') teile.push(faktor('wind', A.wetter.windSommer ** dV, ['tw-reh-ansitz-rr-wind-sommer', 'sa-akt-wetter-bezug-monatsmittel']));
      else teile.push(faktor('wind', A.wetter.windNeutral, ['tw-reh-ansitz-rr-wind-winter', 'sa-akt-wetter-wind-neutral'], 'Wind im Herbst und Winter uneinheitlich, neutral gesetzt.'));
      // Schneehöhe am Ansitz: Gesamtmodell ohne Wirkung (tw-reh-ansitz-rr-schneehoehe-winter, umstritten) → kein Faktor
    }
    if (w.windAufWechsel) teile.push(faktor('windrichtung', A.wetter.windAufWechsel, ['sa-akt-wind-auf-wechsel'], 'Jägerwissen, nicht gemessen.'));
    const roh = teile.reduce((p, f) => p * f.wert, 1);
    const [lo, hi] = A.wetter.grenzen;
    const wert = Math.min(hi, Math.max(lo, roh));
    return { ...faktor('wetter', wert, [...teile.flatMap((f) => f.kennungen), 'sa-akt-wetter-grenzen'], 'Erlegungsrisiko (Strecke), nicht Aktivität.'), teile, jahreszeit: jz };
  }
  if (art === 'schwarz') {
    teile.push(aktSchwarzwildTemperatur(w.temperatur, w.regen));
    if (w.himmelshelligkeit != null) teile.push(aktSchwarzwildMond(w.himmelshelligkeit, w.mondMinderung));
    const wert = teile.reduce((p, f) => p * f.wert, 1);
    return { ...faktor('wetter', wert, teile.flatMap((f) => f.kennungen), 'Aktivität; der Mondfaktor gilt nur nachts.'), teile };
  }
  if (art === 'rot') {
    const spaet = w.spaeteJagdzeit ?? (w.monat != null && A.wetter.rotSpaeteMonate.includes(w.monat));
    if (spaet && w.mondanteil != null) {
      teile.push(faktor('mond', 1 + A.wetter.rotVollmondSpaet * w.mondanteil, ['tw-rot-strecke-vollmond-spaet', 'sa-akt-rot-spaete-jagdzeit'],
        'Strecke bei Vollmond spät in der Jagdzeit, aus Westnorwegen übertragen.'));
    }
    if (w.niederschlagMm != null) {
      teile.push(faktor('regen', (1 + A.wetter.rotNiederschlag10mm) ** (w.niederschlagMm / 10), ['tw-rot-strecke-niederschlag-10mm'],
        'Strecke je 10 mm, aus Westnorwegen übertragen; Gegenrichtung zum Reh in Bayern.'));
    }
    const wert = teile.reduce((p, f) => p * f.wert, 1);
    return { ...faktor('wetter', wert, teile.flatMap((f) => f.kennungen), teile.length ? 'Strecke, übertragen.' : 'Kein Faktor gewählt.'), teile };
  }
  return { ...faktor('wetter', 1, [], 'Für diese Art sind keine Wetterfaktoren belegt.'), teile };
}

/** Schwarzwild: Aktivitätsfaktor nach Lufttemperatur; an Regentagen keine Hitzedämpfung. */
export function aktSchwarzwildTemperatur(temperatur, regen = false) {
  if (temperatur == null) return faktor('temperatur', 1, [], 'Keine Temperatur angegeben.');
  const g = A.schwarz.temperaturObergrenze;
  const { bisTemperatur, faktor: fMin } = A.schwarz.hitze;
  const ids = ['tw-sw-aktivitaet-temperatur-obergrenze', 'sa-akt-sw-hitze-abnahme'];
  if (regen || temperatur <= g) return faktor('temperatur', 1, ids);
  const x = Math.min(1, (temperatur - g) / (bisTemperatur - g));
  return faktor('temperatur', 1 - x * (1 - fMin), ids);
}

/**
 * Schwarzwild: Minderung der Nachtaktivität in hellen, klaren Nächten (umstritten).
 * Himmelshelligkeit = Mondphase (0–4) × Sichtbarkeit (0,1–1). Standard: Minderung 0 (neutral);
 * als Regler wählbar innerhalb der Spanne der Annahme.
 */
export function aktSchwarzwildMond(himmelshelligkeit, minderung = A.schwarz.mondMinderung) {
  const [lo, hi] = A.schwarz.mondMinderungSpanne;
  if (!(minderung >= lo && minderung <= hi)) throw new Error(`Aktivität: Mondminderung ${lo}–${hi}`);
  const s = A.schwarz.mondSchwelle;
  const x = Math.min(1, Math.max(0, (himmelshelligkeit - s) / (A.schwarz.mondIndexMax - s)));
  return faktor('mond', 1 - minderung * x, ['tw-sw-nachtaktivitaet-himmelshelligkeit-schwelle', 'sa-akt-sw-mond-minderung'],
    'Umstritten: Meidung heller Nächte (Toskana) gegen keine Wirkung (Baden-Württemberg).');
}

// --- Ansitz ----------------------------------------------------------------------------------------

/** Trefferwahrscheinlichkeit nach Entfernung d (m): C / (C + e^(k·d)). */
export function aktTrefferwahrscheinlichkeit(d) {
  return A.ansitz.trefferKonstante / (A.ansitz.trefferKonstante + Math.exp(A.ansitz.trefferK * d));
}

/** Jagddruckfaktor relativ zum Eichrevier: exp(−r · (n − n_Bezug)); nach Bewegungsjagd fester Wert. */
export function aktJagddruck({ stoerungen = null, tageSeitBewegungsjagd = null } = {}) {
  const j = A.ansitz.jagddruck;
  if (tageSeitBewegungsjagd != null && tageSeitBewegungsjagd <= j.dauerTage) {
    return faktor('jagddruck', j.nachBewegungsjagd, ['sa-akt-jagddruck'], 'Nach einer Bewegungsjagd.');
  }
  if (stoerungen == null) return faktor('jagddruck', 1, ['sa-akt-jagddruck', 'jv-ansitz-intensitaet-nrw'], 'Jagddruck wie im Eichrevier.');
  return faktor('jagddruck', Math.exp(-j.rate * (stoerungen - j.nBezug)), ['sa-akt-jagddruck', 'jv-ansitz-intensitaet-nrw'],
    `Ansitze und Störungen im Umkreis von ${j.radiusM} m in den letzten ${j.tage} Tagen.`);
}

/**
 * Erfolgswahrscheinlichkeit eines Ansitzes auf Reh oder Schwarzwild.
 * @param {object} e
 *   art 'reh'|'schwarz'; beginn (Stunde), dauer (h); sonnenaufgang, sonnenuntergang (Stunden);
 *   monat 1–12, tag; dichte (Stück/100 ha); bezugsdichte (Standard: Referenzdichte des Moduls);
 *   ort (reh: kanzel|drueckjagdstand|aesungsflaeche; schwarz: kirrung|feldkante|aesungsflaeche);
 *   bestand (offenland|laubwald|mischwald|nadelwald); stoerung, jagdzeit, luchs (Tagesgang Reh);
 *   ziel ('kitz'); wetter (siehe aktWetterfaktor); jagddruck { stoerungen, tageSeitBewegungsjagd };
 *   entfernung (m); lage: ['zeitdruck', 'deckung', 'freihaendig', 'ungeuebt']; schusszeit [von, bis] (Stunden)
 * @returns {{pAnblick, pErlegung, erwarteteAnblicke, lambda, qErlegungNachAnblick, faktoren, belegt, teilweiseBelegt,
 *   angenommen, neutral, treffer, flucht, hinweise}} – jeder Faktor mit Wert, Herkunft (art), Kennungen und Status
 */
export function aktAnsitzErfolg(e, P = PARAMETER) {
  return aktEinzeljagdErfolg(e, {}, P);
}

/**
 * Rechenkern der Einzeljagd (Ansitz und Pirsch, Stand 22.12.2026). Ohne Optionen ist das genau
 * aktAnsitzErfolg. `opt.ortFaktor` (Ergebnis von faktor-ähnlicher Form { name, wert, kennungen }) ersetzt den
 * Ortsfaktor des Ansitzes; `opt.zusatz` hängt weitere Faktoren an die Anblickrate an (z. B. Pirsch).
 * @param {object} e wie aktAnsitzErfolg
 * `opt.qFaktor` multipliziert die Erlegung nach Anblick (gleiche Form wie ortFaktor).
 * @param {{ortFaktor?: object, zusatz?: object[], qFaktor?: object}} [opt]
 */
export function aktEinzeljagdErfolg(e, opt = {}, P = PARAMETER) {
  const art = e.art;
  const K = A.ansitz[art];
  if (!K) throw new Error(`Ansitz: nur reh und schwarz geeicht, nicht ${art}`);
  if (!(e.dauer > 0)) throw new Error('Ansitz: Dauer > 0 h');
  if (!(e.dichte >= 0)) throw new Error('Ansitz: Dichte (Stück/100 ha) ≥ 0');
  const hinweise = [];
  const o = { sonnenaufgang: e.sonnenaufgang, sonnenuntergang: e.sonnenuntergang, stoerung: e.stoerung ?? 0, jagdzeit: !!e.jagdzeit, luchs: !!e.luchs };

  const lambda0 = -Math.log(1 - K.anblickBezug) / K.dauerBezug;
  const f = [];
  const d0 = e.bezugsdichte ?? P.arten[art].referenzdichte;
  f.push(faktor('dichte', e.dichte / d0, ['ja-aufwand-sichtung-dichte-elastizitaet', 'sa-akt-bezugsdichte'],
    'Sichtungen linear zur Dichte (belegt); Bezugsdichte = Referenzdichte des Moduls (Annahme).'));
  if (e.monat != null) f.push(aktMonatsfaktor(art, e.monat, { ziel: e.ziel }));
  if (opt.ortFaktor) {
    f.push(faktor('ort', opt.ortFaktor.wert, opt.ortFaktor.kennungen, opt.ortFaktor.hinweis));
  } else {
    const orte = K.ort;
    const ort = e.ort ?? Object.keys(orte)[0];
    if (!(ort in orte)) throw new Error(`Ansitz: unbekannter Ort ${ort}`);
    f.push(faktor('ort', orte[ort], K.ortIds[ort]));
  }
  const best = A.ansitz.bestand;
  const bestand = e.bestand ?? 'mischwald';
  if (!(bestand in best)) throw new Error(`Ansitz: unbekannter Bestand ${bestand}`);
  f.push(faktor('bestand', best[bestand] / best.mischwald, ['sa-akt-sichtbarkeit-bestand'], 'Übertragen aus der Luftzählung, relativ zum Mischwald.'));
  const w = aktWetterfaktor(art, { monat: e.monat, tag: e.tag, ...(e.wetter || {}) });
  // Mond (Schwarzwild) wirkt nur nachts: hier als Teil des Wetters über die ganze Dauer, Hinweis
  f.push(w);
  if (art === 'schwarz' && e.wetter && e.wetter.himmelshelligkeit != null) hinweise.push('Der Mondfaktor wird auf den ganzen Ansitz angewandt; er gilt nur für die Nachtstunden.');
  f.push(aktJagddruck(e.jagddruck || {}));

  // Tageszeit: Aktivität im Fenster gegen das Bezugsfenster gleicher Dauer wie im Eichdatensatz
  const ende = e.beginn + e.dauer;
  const fenster = aktAnteilZeitraum(art, e.beginn, ende, o);
  const tB = K.dauerBezug;
  const bezugEnde = art === 'reh' ? e.sonnenuntergang + A.reh.daemmerungsfenster : e.sonnenuntergang + tB;
  const bezug = aktAnteilZeitraum(art, bezugEnde - tB, bezugEnde, o);
  const T = (fenster.anteil / e.dauer) / (bezug.anteil / tB);
  f.push(faktor('tageszeit', T, [...fenster.kennungen, 'sa-akt-ansitz-bezugsfenster', 'jv-ansitz-dauer-mittel']));
  for (const z of opt.zusatz || []) f.push(faktor(z.name, z.wert, z.kennungen, z.hinweis));

  const lambda = lambda0 * f.reduce((p, x) => p * x.wert, 1);
  const mu = lambda * e.dauer;
  const pAnblick = 1 - Math.exp(-mu);

  // Erlegung nach Anblick (Eichwert enthält Freigabe, Gelegenheit, Treffer), relativ korrigiert
  const q = (1 / K.ansitzeJeStueck) / K.anblickBezug;
  const dist = e.entfernung ?? K.entfernungBezug;
  let lage = 1;
  for (const l of e.lage || []) {
    if (!(l in A.ansitz.lage)) throw new Error(`Ansitz: unbekannte Lage ${l}`);
    lage *= A.ansitz.lage[l];
  }
  const pT = aktTrefferwahrscheinlichkeit(dist);
  const rT = pT * lage / aktTrefferwahrscheinlichkeit(K.entfernungBezug);
  const fTreffer = faktor('treffer', rT, ['ja-schuss-trefferkurve-koeffizient', 'sa-akt-trefferkurve-konstante',
    art === 'reh' ? 'ja-schuss-entfernung-reh-mittel' : 'ja-schuss-entfernung-sau-mittel', ...(lage !== 1 ? ['sa-akt-treffer-lagefaktoren'] : [])]);

  // Schusszeit: Erlegung nur im erlaubten Teil des Ansitzes (Grenzen gibt der Aufrufer vor)
  // (gleiche Stundenachse wie `beginn`; ein Ansitz ohne erlaubte Zeit hat keine Erlegung)
  let schussanteil = 1;
  if (e.schusszeit) {
    const a = Math.max(e.schusszeit[0], e.beginn);
    const b = Math.min(e.schusszeit[1], ende);
    schussanteil = b > a && fenster.anteil > 0 ? aktAnteilZeitraum(art, a, b, o).anteil / fenster.anteil : 0;
  } else {
    hinweise.push('Ohne Angabe der Schusszeit zählt der ganze Ansitz als Schusszeit.');
  }
  // Kette wie im Eintrag: P(Erlegung) = P(Anblick in der Schusszeit) · P(Erlegung | Anblick)
  const pAnblickSchusszeit = 1 - Math.exp(-mu * schussanteil);
  const fQ = opt.qFaktor ? [faktor(opt.qFaktor.name || 'erlegungNachAnblick', opt.qFaktor.wert, opt.qFaktor.kennungen, opt.qFaktor.hinweis)] : [];
  const pErlegung = pAnblickSchusszeit * Math.min(1, q * rT * fQ.reduce((p, x) => p * x.wert, 1));

  const M = K.masse;
  const ff = A.ansitz.fluchtForm;
  const flucht = {
    ...faktor('flucht', null, ['ja-flucht-lungenschuss-koeffizient', 'sa-akt-flucht-form', K.fluchtId, K.masseId],
      'Ändert die Erfolgswahrscheinlichkeit nicht; Verluste nach dem Schuss stecken im Eichwert.'),
    erwartetM: A.ansitz.fluchtKoeffizient * M ** ff.exponent,
    hoechstM: ff.hoechstKoeffizient * M ** ff.exponent,
    anteilLiegt: K.flucht,
  };
  if (art === 'schwarz') hinweise.push('Fluchtstrecke der Sau aus dem Wildbretgewicht der Bache gerechnet (Lebendmasse fehlt), also eher zu kurz.');
  return {
    art,
    pAnblick,
    pErlegung,
    erwarteteAnblicke: mu,
    lambda,
    lambda0,
    qErlegungNachAnblick: q,
    schussanteil,
    pAnblickSchusszeit,
    faktoren: [...f, fTreffer, ...fQ],
    belegt: [...f, fTreffer, ...fQ].filter((x) => x.art === 'belegt').map((x) => x.name),
    teilweiseBelegt: [...f, fTreffer, ...fQ].filter((x) => x.art === 'teilweise').map((x) => x.name),
    angenommen: [...f, fTreffer, ...fQ].filter((x) => x.art === 'annahme').map((x) => x.name),
    neutral: [...f, fTreffer, ...fQ].filter((x) => x.art === 'neutral').map((x) => x.name),
    treffer: { p: pT, lage, fehlschussErstschuss: A.ansitz.fehlschuss, verwundetErstschuss: A.ansitz.verwundet },
    flucht,
    hinweise,
  };
}
