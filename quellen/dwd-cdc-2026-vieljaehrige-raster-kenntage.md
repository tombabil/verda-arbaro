---
id: dwd-cdc-2026-vieljaehrige-raster-kenntage
titel: DWD Climate Data Center – Vieljährige 1-km-Raster für Deutschland (Kenntage, Schneedecke, klimatische Wasserbilanz, Vegetationsbeginn und -ende), Datensatzbeschreibungen und Rasterdateien 1961–1990 und 1991–2020
autoren: Deutscher Wetterdienst (DWD), Climate Data Center
jahr: 2026
art: amtlich
herausgeber: Deutscher Wetterdienst, Offenbach
url: https://opendata.dwd.de/climate_environment/CDC/grids_germany/multi_annual/
abgerufen: 2026-12-21
zugang: frei
lizenz: cc-by
uebernahme: woertlich-erlaubt
verlaesslichkeit: hoch
---

## Wofür die Quelle taugt

Beobachtete 30-Jahres-Mittel auf einem 1-km-Raster für ganz Deutschland. Damit lassen sich für jeden Thüringer Naturraum die Klimawerte 1961–1990 und 1991–2020 nebeneinanderstellen, auch für Größen, die der Klimaatlas für Projektionen noch nicht anbietet (Heiße Tage, Frosttage, Schneedecke, klimatische Wasserbilanz). Die Flächenmittel je Naturraum sind eigene Rechnung (Mittel aller Rasterzellen, deren Mittelpunkt im Naturraum liegt; Naturraumgrenzen aus dem TLUBN-Datensatz).

Gelesen: Datensatzbeschreibungen (BESCHREIBUNG_…_de.pdf) für klimatische Wasserbilanz, Heiße Tage, Frosttage, Schneedeckentage, Vegetationsbeginn, Vegetationsende und Lufttemperatur 1961–1990; Erklärung der Dateikennziffern (readme_00_17.txt im Ordner air_temperature_mean); Verzeichnislisten. Ausgewertet: Raster 1961–1990 und 1991–2020 für Lufttemperatur (Jahr, Sommer, Winter, April–September), Niederschlag (Jahr, Sommer, Winter), Heiße Tage, Sommertage, Frosttage, Eistage, Schneedeckentage, Tage mit mindestens 10 und 20 mm, klimatische Wasserbilanz (Monate April–September und Jahr); Vegetationsbeginn und -ende als Mittel 1992–2020.

## Kernaussagen (eigene Worte)

- Format: ESRI-ASCII-Raster 654 × 866 Zellen, 1 km, Gauß-Krüger 3. Streifen (EPSG:31467); Temperatur in Zehntel °C; Dateiendung 01–12 Monate, 13–16 Jahreszeiten (14 Sommer Juni–August, 16 Winter Dezember–Februar), 17 Jahr (readme_00_17.txt).
- Klimatische Wasserbilanz: 30-jähriges Mittel der Differenz aus Niederschlag und Grasreferenzverdunstung in mm; aus Stationsdaten über Höhenregression und Abstandsgewichtung interpoliert (Beschreibung Wasserbilanz, Abschnitte Parameter und Datenherkunft).
- Heißer Tag: Höchsttemperatur mindestens 30 °C; Frosttag: Tiefsttemperatur unter 0 °C; Schneedeckentag: Schneehöhe über 1 cm am Morgentermin (jeweilige Beschreibung, Abschnitt Parameter).
- Vegetationsbeginn: Blühbeginn der Forsythie (Erstfrühling); Vegetationsende: herbstlicher Blattfall der Stiel-Eiche; jährliche Raster ab 1992, Wert = Tag im Jahr (Beschreibungen Vegetationsbeginn/-ende).
- Grenzen laut DWD: Kaltluftabfluss und Stadtwärme sind im Raster nicht abgebildet; beim Vergleich von Perioden ist das veränderte Messnetz zu beachten (Abschnitte Qualitätsabschätzung, Unsicherheiten).
- Nutzungsbedingungen: Verweis auf die CDC-Nutzungsbedingungen (Abschnitt Copyright); Lizenz CC BY 4.0 laut [dwd-2026-cdc-opendata].

## Grenzen

- Die Beschreibungen nennen als zeitliche Abdeckung 1961–2010; die Dateien 1991–2020 liegen im selben Ordner, eine eigene Beschreibung dazu gibt es nicht. Ob 1961–1990 und 1991–2020 mit identischem Verfahren und Verdunstungsansatz gerechnet sind, ist nicht dokumentiert.
- Vegetationsbeginn und -ende gibt es erst ab 1992; ein Vergleich mit 1961–1990 ist mit diesem Datensatz nicht möglich.
- Die Thüringer Flächenmittel des Rasters (1961–1990: 7,6 °C, 699 mm; 1991–2020: 8,7 °C, 722 mm) stimmen mit den Gebietsmitteln des DWD (7,62 °C/700 mm; 8,71 °C/720,6 mm) gut überein [dwd-2026-gebietsmittel-bundeslaender]; das HYRAS-Raster des Klimaatlas liegt beim Niederschlag etwa 3 % niedriger (678/699 mm) [dwd-2026-klimaatlas].
- Auffällig: Im Thüringer Harz-Anteil steigt der Jahresniederschlag zwischen den Perioden um 15 % (859 → 992 mm), im Zechsteingürtel am Südharz um 14 %; das passt nicht zum übrigen Land (meist +0 bis +6 %) und könnte eine Folge veränderter Stationsdichte sein (eigene Prüfung, nicht geklärt).
