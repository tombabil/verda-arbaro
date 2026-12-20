// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Wirtschaftsmodul von Verda Arbaro: Sortierung, Erlöse, Kosten, Förderung, Jahresabschluss.
// Ohne Abhängigkeiten; läuft in Node und im Browser. Siehe README.md.

export { erzeugeZahlen, FehlendeZahl } from './zahlen.js';
export { standardZahlen, KENNZAHLENDATEIEN } from './daten.js';
export { passeSchaftform, volumenOhneRinde, DERBHOLZGRENZE_CM } from './schaftform.js';
export {
  sortiereBaum, summen, fasseZusammen, staerkeklasse, mindestklasse, gueteanteile, energieholzanteil,
  kronenansatz, rindenabzugFunktion, artInfo, KLASSEN, mindestzopf, schadwirkung, mindereGuete, nvdAnteil, stammholzausbeute,
} from './sortierung.js';
export { preis, erloese, kalibrierfaktorThueringen, PREISJAHR, marktfaktor, preisindex, indexsorte, staerkegruppe } from './erloese.js';
export {
  erntekosten, erntekostensatz, harvesterkosten, harvesterPreisanpassung, lohnkostenJeMas, fvaKostenstand, fvaSatz, fvaSatzSpanne, KOSTENSTAND, KOSTENINDEX, erntezuschlaege, rueckeanteil, rueckeMehrkostenJe100m, waehleVerfahren, pruefeVerfahren, vermarktungskosten,
  massnahmenkosten, zaunlaenge, weglaenge, grundsteuer, berufsgenossenschaft, betreuung, fixkosten,
  steuerhinweis, VERFAHREN,
} from './kosten.js';
export { REGELN, regel, pruefeBedingungen, foerderbetrag, bagatellgrenze, antrag } from './foerderung.js';
export { sortiereBaeume, buendle, hiebAuswerten, jahresabschluss, vermoegen, AUSGABEGRUPPEN, EINNAHMEGRUPPEN } from './betrieb.js';
