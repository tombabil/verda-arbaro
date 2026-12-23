---
id: vanwagner-1985-fwi-gleichungen
titel: Equations and FORTRAN program for the Canadian Forest Fire Weather Index System
autoren: Van Wagner, C. E.; Pickett, T. L.
jahr: 1985
art: bericht
herausgeber: Canadian Forestry Service, Ottawa; Forestry Technical Report 33; ISBN 0-662-13906-2
url: https://climatelibrary.ecc.gov.nt.ca/dataset/c36897fc-7ee0-44ea-9e8a-3b2147911139
abgerufen: 2026-12-23
zugang: frei
lizenz: urheberrechtlich-geschuetzt
uebernahme: nur-zusammenfassung
verlaesslichkeit: hoch
---

## Wofür die Quelle taugt

Vollständiger Satz der Gleichungen des kanadischen Feuerwetterindex (FWI) mit gerechnetem Beispiel über 49 Tage. Grundlage des eigenen Nachbaus in `simulation/ereignisse/brandwetter.js`; übernommen sind die Gleichungen, nicht der Programmtext.

## Kernaussagen (eigene Worte)

- Drei Feuchtekennzahlen laufen von Tag zu Tag weiter: Feinbrennstoff (FFMC), Humusauflage (DMC), tiefe organische Schicht (DC). Eingang sind Temperatur, relative Feuchte, Wind und Regen der letzten 24 Stunden, gemessen am Mittag (S. 5–8).
- FFMC und Wind geben den Ausbreitungsindex (ISI), DMC und DC den Brennstoffindex (BUI), beide zusammen den FWI (Gl. 24–30b).
- Startwerte im Frühjahr: FFMC 85, DMC 6, DC 15 (S. 9).
- Beispielrechnung 13. April bis 31. Mai mit allen Zwischengrößen (S. 16–17). Die eigene Umsetzung trifft die ersten elf Tage auf die gedruckte Nachkommastelle, beim DMC auf 0,1.

## Grenzen

Für kanadische Nadelwälder entwickelt; die Zahlenwerte des Index sagen nichts über deutsche Warnstufen. Eine Umrechnung braucht eine eigene Eichung.
