# Fremdcode und Fremddaten im Wirtschaftsmodul

## Code

Das Modul enthält **keinen Code Dritter**. Insbesondere wurde BDAT bzw. rBDAT (FVA Baden-Württemberg,
BSD-2-Clause) **nicht** portiert: Der Fortran-Kern umfasst mehrere tausend Zeilen mit einigen hundert
Datenblöcken (Koeffizienten der Schaftkurven); eine überprüfbare Übertragung war im Rahmen dieses Moduls nicht
überschaubar, und ohne Fortran-Übersetzer ließen sich keine Vergleichsläufe machen. Die Schaftform ist eine
eigene, formzahlkonsistente Potenzkurve (siehe `schaftform.js` und README).

Sollte rBDAT später portiert werden, gehören Lizenztext und Urheberangabe der FVA hierher.

## Daten

Alle Zahlen stammen aus der Wissensbasis (`wissen/zahlen/`) bzw. dem Parametersatz und sind dort mit Quelle,
Fundstelle und Lizenzlage der Quelle belegt. Übernommen wurden nur Zahlenwerte (Preise, Abzüge, Fördersätze,
Modellkoeffizienten) und verdichtete eigene Auswertungen, keine Texte und keine ungekürzten Datensammlungen. Die Koeffizienten des Kronenansatzmodells stammen aus einer
unter CC BY veröffentlichten Arbeit (Steckbrief der Kennzahl `ebm-sharma-kronenansatz-buche`).

Tabellen aus Quellen mit Lizenz „unbekannt“ sind verdichtet:

- Holzpreisstatistik Sachsen-Anhalt (`wm-holzverkauf-st-*`, `wm-gueteanteile-st-*`): keine Mengen; nur eigene
  Auswertung (Preise je Güte für drei Stärkegruppen, Industrie- und Energieholzpreis, gerundete Mengenanteile,
  Durchschnittspreis; Güteanteile je Stärkegruppe als gerundete Prozent, Gruppen unter 200 Fm weggelassen).
- Aushaltungsvorgaben (Merkblatt einer FBG, Einkaufsvorgaben eines Sägewerks), Rotfäule-Merkblatt der
  Finanzverwaltung, Rotkern-Artikel der FVA, Harvester-Kalkulation (Forstzeitung): nur einzelne Werte mit
  Fundstelle (`wm-mindestzopf-*`, `wm-rotfaeule-*`, `wm-buche-rotkernfrei-grosskronig`,
  `wm-hf-dienstleistungssatz-harvester-2023`), keine Tabellen.
- Bestandessortentafeln der sächsischen Waldwertermittlungsrichtlinie (`wm-sortentafel-*`): nur 8 Stützstellen je
  Baumart mit vier Sammelgrößen statt der vollständigen Zentimeter- und Stärkeklassentafel; nur für Prüfungen.
- Rindenabzüge der Thüringer Verkaufsbedingungen (`wm-avzb-rindenabzug`): vollständig, aber klein (5 Gruppen,
  15 Regeln mit 15 Abzugswerten). Das Modul nutzt alle fünf Gruppen und alle Stärkebereiche (Eichengruppe für
  Eiche, Edel-/Weichlaubholzgruppe für ALH und ALN); eine Kürzung ist daher weder nötig noch möglich.
- Stand 3: Einschlag nach Holzsorten (Destatis, `wm-destatis-*`): keine Mengen, nur eigene Anteile (nicht verwertetes
  Holz am Raumholz, Stammholz am verwerteten Einschlag) für vier Holzartengruppen, Mittel 2024/2025. Testbetriebsnetz
  Forst 2024 (`wm-tbn-pw-*`): einzelne Kennwerte der Übersichten 6, 8 und 9 mit Fundstelle, nur soweit für die
  Prüfungen gebraucht (keine Personalanteile, keine Vorjahresspalten außer dem Stammholzanteil in der Anmerkung).
