# Fremdcode und Fremddaten im Wirtschaftsmodul

## Code

Die Dateien des Moduls selbst enthalten keinen Code Dritter. Fremde Modelle und Daten stehen nur in den Zusatzmodulen, je
in einem eigenen Ordner mit Herkunft und vollem Lizenztext (Übersicht: `simulation/ZUSATZMODULE.md`):

| Ordner | Vorlage | Lizenz | Übernommen |
|---|---|---|---|
| `zusatz/schaftform-tapes/` | TapeS 0.14.1 (FVA Baden-Württemberg) | BSD-2-Clause | Parameter, drei Rechenregeln; Auswertung eigener Code |
| `zusatz/erntezeit-hepromo/` | HeProMo 2.6.2 (Stefan Holm, WSL) | Apache-2.0 | Formeln und Faktoren von sechs Modellen, Testfälle |
| `zusatz/kalamitaet-woodvaluationde/` | woodValuationDE (Jasper M. Fuchs u. a.) | MIT | Tafel der Kalamitätsfaktoren |

Aus TapeR und dem R-Paket splines (GPL), auf die TapeS zurückgreift, wurde nichts übernommen. BDAT/rBDAT (BSD-2-Clause)
diente nur als Vergleich, ist also nicht enthalten. Die Schaftform ohne Zusatzmodul ist eine eigene, formzahlkonsistente
Potenzkurve (siehe `schaftform.js` und README).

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
- Alterswertfaktoren der sächsischen Waldwertermittlungsrichtlinie: einzelne Werte als Kennzahlen
  (`kauf-alterswertfaktor-*`); im Modul steht eine eigene Näherung mit vier Koeffizienten je Baumartengruppe, nicht die Tafel.
