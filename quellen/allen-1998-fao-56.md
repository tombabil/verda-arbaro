---
id: allen-1998-fao-56
titel: Crop evapotranspiration – Guidelines for computing crop water requirements
autoren: Allen, R. G.; Pereira, L. S.; Raes, D.; Smith, M.
jahr: 1998
art: bericht
herausgeber: FAO, Rom; FAO Irrigation and Drainage Paper 56
url: https://www.fao.org/4/x0490e/x0490e00.htm
abgerufen: 2026-12-23
zugang: frei
lizenz: unbekannt
uebernahme: nur-zusammenfassung
verlaesslichkeit: hoch
---

## Wofür die Quelle taugt

Standardverfahren für die Verdunstung einer Grasfläche (Gras-Referenzverdunstung nach Penman-Monteith) aus Tageswerten, mit Hilfsformeln für Strahlung und Luftfeuchte. Grundlage der klimatischen Wasserbilanz in `simulation/ereignisse/wasserbilanz.js`.

## Kernaussagen (eigene Worte)

- Referenzverdunstung aus Temperatur, Dampfdruck, Wind in 2 m Höhe und Nettostrahlung (Kap. 2, Gl. 6).
- Strahlung am Oberrand der Atmosphäre aus Breite und Tag; Globalstrahlung aus der Sonnenscheindauer nach Ångström mit 0,25 und 0,50, wenn keine örtlichen Beiwerte vorliegen (Kap. 3, Gl. 21 und 35).
- Umrechnung des Winds von der Messhöhe auf 2 m mit einem logarithmischen Profil (Kap. 3, Gl. 47).
- Rechenbeispiel 18 (Brüssel, 6. Juli): 3,9 mm je Tag (Kap. 4); der eigene Nachbau ergibt 3,88 mm.

## Grenzen

Gilt für kurzes, gut versorgtes Gras. Wald verdunstet anders (Interzeption, tiefere Wurzeln, Schließen der Spaltöffnungen); der Wert ist ein Vergleichsmaß für die Trockenheit des Wetters, keine Bodenfeuchte im Bestand.
