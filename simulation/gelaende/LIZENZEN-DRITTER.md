# Fremdcode und Fremddaten im Geländemodul

## Code

Das Modul enthält **keinen Code Dritter**. Alle Verfahren sind nach ihrer Beschreibung in der Literatur bzw. in der
Wissensbasis selbst umgesetzt:

- Neigung und Exposition nach Horn (gewichtete 3×3-Differenzen), ein seit Jahrzehnten übliches Verfahren.
- Topographischer Lageindex und Klassen nach Weiss (`weiss-2001-tpi`); die Klassengrenzen stehen in der Wissensbasis.
- Horizontwinkel und Topex nach der Beschreibung im Wissenseintrag „Relief und Störungen“.
- Senkenfüllung als Priority-Flood mit Halde, Mehrfach-Fließrichtungen mit Konturlängen (allgemeine Lehrbuchverfahren).
- Sonnenstand und Einstrahlung auf geneigte Flächen aus der Kugelgeometrie (Lehrbuch), eigene Herleitung.

## Bewusst nicht übernommen

- **Heat Load Index nach McCune & Keon (2002, berichtigt 2007):** Die Regressionskoeffizienten sind urheberrechtlich
  geschützt und in der Wissensbasis nur beschrieben. Stattdessen rechnet das Modul eine eigene, physikalisch
  hergeleitete Größe (relative direkte Einstrahlung).
- **Lothar-Sturmmodell (Schmidt u. a. 2009):** Die Quelle hat keine erkennbare Lizenz. Der dort belegte Koeffizient
  (`rs-sturm-topex-koeffizient-luv`) wird nicht verwendet; übernommen sind nur der Aufbau des Luv-Topex (Summe zweier
  Richtungen um die Hauptwindrichtung, Grenzdistanz 1.000 m als einzelne Kennzahl) und die Wirkungsrichtung. Die
  Stärke ist eine eigene Spielannahme (`sa-sturm-topex-steigung`).
- **SAGA-Feuchteindex:** nicht nachgebaut; das Modul rechnet den einfachen TWI.

## Daten

Alle Zahlen stammen aus der Wissensbasis (`wissen/zahlen/standort-relief.json`, `relief-stoerungen.json`,
`verfahren-ernte.json`, Quelle und Fundstelle je Kennzahl) oder sind Spielannahmen in `annahmen.json`
(CC BY-SA 4.0). Die Thüringer Bonitätswerte `sr-bwi-th-…` sind eine eigene Auswertung der BWI-Rohdaten
(Thünen-Institut, CC BY-SA 4.0). Höhendaten liegen nicht im Modul; wer Ergebnisse auf Höhendaten veröffentlicht,
nennt deren Quelle nach deren Lizenz (für das DGM1 Thüringen: „© GDI-Th“).
