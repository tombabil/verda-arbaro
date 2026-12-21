---
id: kopecky-2010-twi-vegetation
titel: Using topographic wetness index in vegetation ecology: does the algorithm matter?
autoren: Martin Kopecký, Štěpánka Čížková
jahr: 2010
art: fachartikel
herausgeber: Applied Vegetation Science 13(4), S. 450–459; doi:10.1111/j.1654-109X.2010.01083.x (Wiley)
url: https://doi.org/10.1111/j.1654-109X.2010.01083.x
abgerufen: 2026-12-21
zugang: bezahlschranke
lizenz: urheberrechtlich-geschuetzt
uebernahme: nur-zusammenfassung
verlaesslichkeit: hoch
---
Begutachteter Fachartikel, ganz gelesen (S. 450–459; Literaturverzeichnis nur überflogen).

## Wofür die Quelle taugt

Vergleich von elf Fließalgorithmen für den topographischen Feuchteindex (TWI) an Waldvegetation in Mitteleuropa, darunter ein Kalkgebiet (Böhmischer Karst). Entscheidungshilfe, welcher Algorithmus für Waldstandorte taugt.

## Kernaussagen (eigene Worte)

- **Gebiete.** Drei tschechische Waldgebiete mit 521 Vegetationsaufnahmen (10 × 10 m bzw. 15 × 15 m): Doupovské hory (Basalt, nährstoffreich, 6–7 °C, 650–700 mm), Böhmischer Karst (überwiegend Kalk, 7–8 °C, 550–600 mm, Wald vor allem auf Kuppen) und Dobříšsko (saure Schiefer, flachgründig, 7–8 °C, 550–600 mm) (S. 451–452).
- **Methode.** Höhenmodell mit 10 m Rasterweite aus Höhenlinien (2 m Abstand); elf Algorithmen in SAGA; Prüfung über die Korrelation mit der mittleren Ellenberg-Feuchtezahl, die Mantel-Korrelation mit der Artenzusammensetzung und die in einer CCA erklärte Varianz (S. 452–453).
- **Algorithmus entscheidend.** Mit dem geeigneten Algorithmus verdoppelten sich Korrelation und erklärte Varianz (Zusammenfassung). Mehrfachrichtungs-Algorithmen FD8 nach Quinn (Exponent 1) und Freeman (1,1) waren überall am besten, Einzelrichtungs-Algorithmen (D8, Rho8) am schlechtesten (S. 453–455, Tab. 1–3).
- **Ellenberg-Feuchtezahl (Spearman).** FD8 nach Quinn: 0,613 (Doupov), 0,309 (Karst), 0,383 (Dobříšsko); D8: 0,517, 0,210, 0,245; Rho8 im Dobříšsko nicht signifikant (S. 454, Tab. 1).
- **Erklärte Varianz der Artenzusammensetzung.** Höchstens 2,55 %, 1,41 % bzw. 3,29 % (FD8 nach Quinn) (S. 454, Tab. 3).
- **Kalkgebiet am schwächsten.** Im Böhmischen Karst war keine Mantel-Korrelation signifikant und die Ellenberg-Korrelation am niedrigsten. Die Autoren erklären das mit dem kurzen Feuchtegradienten, weil der Wald dort vor allem auf Kuppen steht, nicht ausdrücklich mit dem Karst (S. 454–455, Abb. 3).
- **Glatt ist besser.** Die breiteren, „verschmierten“ Feuchtezonen der FD8-Algorithmen passen besser zu den breiten Nassstreifen an Gerinnen als die scharfen Fließwege von D∞ oder DEMON; stärker bündelnde Varianten (FD8 nach Holmgren mit Exponent 6, MD∞, Massenfluss) schnitten schlechter ab (S. 455).
- **Grenzen des TWI laut Autoren.** Er setzt gleichen Niederschlag und gleiche Böden voraus, ist im flachen Tiefland schwach und kennt keine Exposition: Nord- und Südhang gleicher Lage haben denselben Wert. Vorschlag: TWI mit Einstrahlung oder Wärmebelastung (Heat Load Index) kombinieren (S. 455–456).

## Grenzen

- Pflanzenzeigerwerte statt gemessener Bodenfeuchte; erklärte Varianz absolut gering.
- Nur 10 m Rasterweite aus Höhenlinien, kein Laserscanning; die Wahl der Rasterweite wurde nicht geprüft.
