// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Prüfbetrieb der Verzahnung: ein Betrieb, der jeden neuen Pfad mindestens einmal nutzt (Klimapfad, Mast, Wolf,
// Stockverkauf, Saat, Rückegassen, Teilfläche, Niederwaldhieb, Zaun mit späterem Abbau, Einzelschutz aus Holz,
// Förderprogramm, Wiese mit Mahd, Brache in Sukzession). Die Pläne sind Spielerentscheidungen, keine Naturzahlen.

export const PRUEFBETRIEB = {
  name: 'Prüfbetrieb Verzahnung',
  startjahr: 2027,
  grad: 'realistisch',
  klimapfad: 'mittel',
  mast: true,
  praedation: { wolf: 'niedrig' },
  wolfLage: 'ausweichgebiet',
  landschaft: 'misch',
  spaetfrost: { schadanteilLaub: 0.5, schadanteilNadel: 0.1 },
  foerderung: { laufendeVerpflichtung: false, besitzflaeche: 9 },
  kasse: 0,
  wuchsgebiet: 54,
  rotwildgebiet: null,
  fixkosten: { betreuung: true, fbg: true, versicherung: { haftpflicht: true, waldbrand: true } },
  bestaende: [
    { id: 'fichte', flaeche: 3, standort: { hoehenstufe: 'submontan', bodenart: 'lehm' },
      start: { typ: 'ertragstafel', alter: 80, teile: [{ art: 'fichte', tafel: 'fi-h31', anteil: 1 }] } },
    { id: 'buche', flaeche: 2, standort: { hoehenstufe: 'submontan' },
      start: { typ: 'ertragstafel', alter: 90, teile: [{ art: 'buche', tafel: 'bu-h285', anteil: 0.7 }, { art: 'alh', tafel: 'bu-h285', anteil: 0.2 }, { art: 'eiche', tafel: 'ei-h24', anteil: 0.1 }] } },
    { id: 'eiche', flaeche: 1, standort: { hoehenstufe: 'submontan' },
      start: { typ: 'ertragstafel', alter: 40, teile: [{ art: 'eiche', tafel: 'ei-h24', anteil: 0.7 }, { art: 'alh', tafel: 'bu-h285', anteil: 0.3 }] } },
  ],
  offenflaechen: [
    { id: 'wiese', art: 'A2', flaeche: 2, standort: { naehrstoff: 'mittel' }, hoehenstufe: 'submontan' },
    { id: 'brache', art: 'C6', flaeche: 1, standort: { naehrstoff: 'mittel' }, brachejahre: 12, hoehenstufe: 'submontan' },
  ],
};

/** Jahresplan des Prüfbetriebs im Laufjahr t (1 = erstes Jahr). */
export function pruefplan(t) {
  const p = { aufarbeitung: true, offenland: [{ flaeche: 'wiese', verfahren: 'mahd', anzahl: 2, monat: 7 }] };
  if (t === 1) {
    p.rueckegassen = [{ bestand: 'fichte', abstand: 40, verfahren: 'harvester', absatz: 'stockverkauf' }];
    p.eingriffe = [{ bestand: 'fichte', regel: 'schirmhieb', optionen: { zielLicht: 15 }, absatz: 'stockverkauf' }];
  }
  if (t === 2) {
    p.saaten = [{ bestand: 'fichte', baumart: 'buche', foerderung: { antragVorBeginn: true } }];
    p.zaun = [{ bestand: 'fichte', gewartet: true, abbauSpaeter: true, foerderung: { antragVorBeginn: true } }];
  }
  if (t === 3) {
    p.eingriffe = [{ bestand: 'buche', regel: 'hochdurchforstung', optionen: { staerke: 0.2 }, absatz: 'stockverkauf' }];
    p.verjuengungsausfall = [{ bestand: 'buche', ursache: 'maeuse', anteile: { buche: 0.3 }, klassen: [0] }];
  }
  if (t === 4) p.einzelschutz = [{ bestand: 'buche', baumart: 'eiche', anteil: 1, stueck: 200, hoehe: 150, material: 'holz', foerderung: { antragVorBeginn: true } }];
  if (t === 6) p.teilflaechen = [{ bestand: 'fichte', neu: 'fichte-femel', form: 'femel', baumlaengen: 1, eingriff: { regel: 'kahlhieb', verfahren: 'motormanuell' } }];
  if (t === 7) p.pflanzungen = [{ bestand: 'fichte-femel', baumart: 'tanne', stueckJeHa: { kennung: 'wbvth-pflanz-tanne-voranbau' } }];
  if (t === 10) p.eingriffe = [{ bestand: 'eiche', regel: 'niederwaldhieb', absatz: 'stockverkauf' }];
  if (t === 12) p.zaunAbbau = [{ bestand: 'fichte' }];
  if (t === 13) p.eingriffe = [{ bestand: 'buche', regel: 'hochdurchforstung', optionen: { staerke: 0.2 } }];
  return p;
}
