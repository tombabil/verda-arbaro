// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Wirtschaftsmodul von Verda Arbaro: Sortierung, Erlöse, Kosten, Förderung, Jahresabschluss.
// Ohne Abhängigkeiten; läuft in Node und im Browser. Siehe README.md.

export { erzeugeZahlen, FehlendeZahl } from './zahlen.js';
export { standardZahlen, KENNZAHLENDATEIEN } from './daten.js';
export { passeSchaftform, schaftFuer, volumenOhneRinde, DERBHOLZGRENZE_CM } from './schaftform.js';
export { ZUSATZMODULE, ladeZusatzmodule, aktiviereZusatzmodule } from './zusatz.js';
export {
  sortiereBaum, summen, fasseZusammen, staerkeklasse, mindestklasse, gueteanteile, energieholzanteil,
  kronenansatz, rindenabzugFunktion, artInfo, KLASSEN, mindestzopf, schadwirkung, mindereGuete, nvdAnteil, stammholzausbeute, hatStammholzpreis, abschnittsgueten, GUETEN_OHNE_ABSATZ,
} from './sortierung.js';
export { preis, erloese, kalibrierfaktorThueringen, PREISJAHR, marktfaktor, preisindex, indexsorte, staerkegruppe, stockpreis, stockerloese, stockpreisAuskunft } from './erloese.js';
export {
  maschinenzeit, motormanuellzeit, schlepperzeit, motormanuellZeitkosten, erntekostenNiedersachsen, NICHTWALD, bewertungsfaktorNichtwald,
  erntekosten, erntekostensatz, harvesterkosten, harvesterPreisanpassung, lohnkostenJeMas, fvaKostenstand, fvaSatz, fvaSatzSpanne, KOSTENSTAND, KOSTENINDEX, erntezuschlaege, rueckeanteil, rueckeMehrkostenJe100m, waehleVerfahren, pruefeVerfahren, vermarktungskosten,
  massnahmenkosten, zaunlaenge, schutzkostensatz, weglaenge, grundsteuer, berufsgenossenschaft, berufsgenossenschaftTeile, svlfgBer, betreuung, fixkosten, personalkosten,
  steuerhinweis, VERFAHREN, erntekostenAuskunft,
} from './kosten.js';
export { erntezeitHieb, erntezeitSaetze } from './erntezeit.js';
export { bestandeswert, alterswertfaktor, ALTERSWERTGRUPPE, ALTERSWERTREIHEN } from './bestandeswert.js';
export { REGELN, PROGRAMME, regel, pruefeBedingungen, foerderbetrag, bagatellgrenze, antrag, foerderfristen, nichtAnbietbar } from './foerderung.js';
export { sortiereBaeume, buendle, hiebAuswerten, jahresabschluss, vermoegen, AUSGABEGRUPPEN, EINNAHMEGRUPPEN, ABSATZWEGE, STOCKVERKAUF_HINWEISE } from './betrieb.js';
export { KOSTENBLOECKE, kostenblock, kostenbloecke } from './kostenbloecke.js';
export { jagdkosten, JAGDEINRICHTUNGEN } from './jagdkosten.js';
