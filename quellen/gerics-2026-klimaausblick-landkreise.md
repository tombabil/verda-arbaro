---
id: gerics-2026-klimaausblick-landkreise
titel: GERICS-Klimaausblicke auf Landkreisebene, Version 1.1 – Thüringer Landkreise und kreisfreie Städte (22 Berichte mit Datenprodukt) sowie Beipackzettel zum Datensatz
autoren: Susanne Pfeifer, Katharina Bülow, Diana Rechid
jahr: 2026
art: bericht
herausgeber: Climate Service Center Germany (GERICS), eine Einrichtung der Helmholtz-Zentrum hereon GmbH, Hamburg; veröffentlicht über Zenodo
url: https://www.gerics.de/products_and_publications/fact_sheets/landkreise/index.php.de
abgerufen: 2026-12-21
zugang: frei
lizenz: cc-by
uebernahme: nur-zusammenfassung
verlaesslichkeit: hoch
---

## Wofür die Quelle taugt

Einheitlich aufgebaute Klimaprojektionen für jeden der 400 deutschen Kreise, darunter alle 22 Thüringer Kreise nach NUTS-2024 (17 Landkreise, 5 kreisfreie Städte; Eisenach gehört seit der Gebietsreform zum Wartburgkreis). Anders als die ReKIS-Kreissteckbriefe [tlubn-2025-rekis-klimasteckbriefe] enthalten sie drei Szenarien (RCP2.6, RCP4.5, RCP8.5) und je Szenario eine Ensemblespanne. Für die Simulation sind sie die einzige gefundene Quelle mit Kreiswerten für Klimaschutz-Szenarien und mit Trockentagen und einer Wasserbilanz je Kreis.

Je Kreis ein Bericht (30 Seiten, PDF) und ein „Datenprodukt“ (CSV), das laut Beipackzettel alle Zahlen der Tabellen S. 22–26 enthält. Alle 22 CSV-Dateien wurden gelesen. Die PDF-Berichte Erfurt (DEG01), Gera (DEG02) und Eichsfeld (DEG06) wurden vollständig geöffnet. Ihre Tabellen S. 22 und S. 24 stimmen mit den CSV-Zeilen überein (Stichprobe: Temperatur, Niederschlag, Trockentage, Wasserbilanz).

Zenodo-DOIs (Version 1.1, veröffentlicht 24.08.2026): Erfurt 10.5281/zenodo.21476006, Gera 10.5281/zenodo.21476010, Jena 10.5281/zenodo.21476016, Weimar 10.5281/zenodo.21476022, Eichsfeld 10.5281/zenodo.21476026, Nordhausen 10.5281/zenodo.21476030, Unstrut-Hainich-Kreis 10.5281/zenodo.21476036, Kyffhäuserkreis 10.5281/zenodo.21476040, Gotha 10.5281/zenodo.21476044, Sömmerda 10.5281/zenodo.21476048, Hildburghausen 10.5281/zenodo.21476194, Weimarer Land 10.5281/zenodo.21476196, Saale-Holzland-Kreis 10.5281/zenodo.21476201, Saale-Orla-Kreis 10.5281/zenodo.21476203, Greiz 10.5281/zenodo.21476207, Altenburger Land 10.5281/zenodo.21476209, Schmalkalden-Meiningen 10.5281/zenodo.21477212, Wartburgkreis 10.5281/zenodo.21476217, Suhl 10.5281/zenodo.21477218, Ilm-Kreis 10.5281/zenodo.21477223, Saalfeld-Rudolstadt 10.5281/zenodo.21477229, Sonneberg 10.5281/zenodo.21477237. Beipackzettel: „GERICS-Klimaausblicke auf Landkreisebene und Datensatz (Version 1.1)“, 18 S., Stand 25.08.2026, auf der Produktseite verlinkt.

## Kernaussagen (eigene Worte)

- **Datenbasis:** 124 regionale Klimasimulationen aus EURO-CORDEX (dazu ReKliEs-DE), angetrieben von CMIP5-Globalmodellen, Gitter etwa 12,5 km. Davon 71 Läufe für RCP8.5, 24 für RCP4.5 und 29 für RCP2.6, gerechnet mit 11 Regionalmodellen und 10 globalen Antrieben (Bericht S. 28–29; Beipackzettel S. 5–6). Ein „Ensemble of opportunity“: Die drei Szenario-Ensembles bestehen aus unterschiedlich vielen und teils anderen Modellen und sind deshalb nicht voll vergleichbar (S. 29).
- **Zeiträume:** Bezug 1971–2000; Zukunft 2036–2065 und 2069–2098 (Beipackzettel S. 2–4). Damit liegt der Bezug zehn Jahre später als bei ReKIS und dem Mitteldeutschen Kernensemble (1961–1990).
- **Statistik:** Je Szenario Minimum, Median, Maximum sowie 15. und 85. Perzentil. Zwischen P15 und P85 liegen 70 % der Simulationen (Beipackzettel S. 4–6; Bericht S. 22 Kopfzeile „Min / Median / Max, p15 / p85“).
- **Robustheit:** Eine Änderung heißt „Zunahme“ bzw. „Abnahme“, wenn mindestens zwei Drittel der Läufe in dieselbe Richtung zeigen und mindestens die Hälfte signifikant ist (Mann-Whitney-U-Test, 5 %). „Tendenz“ heißt: gleiche Richtung, aber weniger als die Hälfte signifikant (S. 4).
- **16 Kennwerte** (S. 3): Temperatur, Sommertage (> 25 °C), heiße Tage (> 30 °C), sehr heiße Tage (> 35 °C), maximale Dauer von Hitzeperioden, tropische Nächte (Tmin > 20 °C), Frosttage, Eistage, Frost-Tau-Wechsel, Niederschlag (Änderung in %), Trockentage (< 1 mm), Tage mit ≥ 20 mm, 95. und 99. Perzentil des Niederschlags an nassen Tagen, Wasserbilanz (Niederschlag minus Verdunstung in mm/Tag) und Windgeschwindigkeit. Fast alle Kennwerte gibt es auch für die vier Jahreszeiten (S. 23–26). Eine Vegetationsperiode wird nicht ausgewertet.
- **Beobachtung 1971–2000** (S. 2): E-OBS v29.0 für 14 Kennwerte, ERA5-Land für die Wasserbilanz und ERA5 für den Wind. Beispiele: Erfurt 8,7 °C und 514,3 mm, Eichsfeld 8,0 °C und 707,7 mm.
- **Thüringer Ergebnisse 2069–2098 gegenüber 1971–2000, Mediane über alle 22 Kreise** (CSV; Tabellen S. 22 und S. 24):
  - Jahrestemperatur: RCP2.6 +1,2 bis +1,3 K, RCP4.5 +2,0 bis +2,1 K, RCP8.5 +3,4 bis +3,6 K. Die P15–P85-Spanne unter RCP8.5 reicht von +3,0/+3,1 K bis +4,3/+4,6 K.
  - Sommerniederschlag RCP8.5: −7,2 % (Suhl) bis +0,7 % (Erfurt). Die Robustheit ist fast überall „keine Änderungen“; Abnahmen von 10 bis 18 % liegen erst beim 15. Perzentil.
  - Winterniederschlag RCP8.5: +14 bis +22 %. Jahresniederschlag RCP8.5: +7,6 bis +10,7 %, überwiegend als robuste „Zunahme“ eingestuft.
  - Heiße Tage RCP8.5: +7 bis +12 Tage im Jahr (P85 bis etwa +32). Frosttage RCP8.5: −54 bis −67.
  - Trockentage im Sommer RCP8.5: +3,8 bis +5,5. Im Jahr ändern sie sich kaum (Median −0,9 bis +5,6).
  - Tage mit mindestens 20 mm RCP8.5: +1,2 bis +3,0 im Jahr, in allen Kreisen robuste „Zunahme“.
  - Wasserbilanz: im Jahr 0,0 bis +0,1 mm/Tag, im Sommer 0,0 bis −0,1 mm/Tag. Unter RCP8.5 ist das im Sommer in allen Kreisen als „Abnahme“ oder „Tendenz zur Abnahme“ eingestuft.
- **Kleine Kreise:** Kreise unter 400 km² werden über eine erweiterte Region von mindestens 400 km² gemittelt, zum Beispiel Erfurt (271 km²) über etwa 474 km² (S. 27). Welche Thüringer Kreise darunter fallen, wurde nur für Erfurt am Bericht geprüft; wahrscheinlich betrifft es alle fünf kreisfreien Städte (eigene Annahme).
- **Eigene Einordnung von RCP8.5:** Unter Berufung auf van Vuuren et al. (2026) halten die Autorinnen RCP8.5 bzw. SSP5-8.5 nicht mehr für plausibel. Sie empfehlen es nur noch für Stresstests und Hochrisikoanalysen (S. 4; Beipackzettel S. 5).

## Lizenz (wörtlich an der Quelle)

- Zenodo-Datensätze aller 22 Thüringer Berichte: Lizenz „Creative Commons Attribution 4.0 International“ (cc-by-4.0), Zugang „open“.
- Beipackzettel S. 8–9, Zitierhinweis bei mehreren Klimaausblicken: „Climate Service Center Germany (GERICS), Eine Einrichtung der Helmholtz-Zentrum hereon GmbH. Lizenz: CC-BY 4.0“. Für einen einzelnen Klimaausblick gilt der Zitierhinweis auf S. 30 des jeweiligen Berichts.
- Bericht S. 30 (Impressum), zugleich: „© Climate Service Center Germany (GERICS) Alle Rechte vorbehalten“.

Die Angaben widersprechen sich. Eingetragen ist die Lizenz des Veröffentlichungsortes (CC BY 4.0). Wegen des Vorbehalts im PDF steht `uebernahme` vorsichtshalber auf `nur-zusammenfassung`: Zahlen werden als Tatsachen mit Fundstelle übernommen, Text und Abbildungen nicht.

## Grenzen

- Die Änderungen beziehen sich auf 1971–2000, nicht auf 1961–1990 wie ReKIS, MDK und der DWD-Klimareport. Laut DWD-Gebietsmittel war Thüringen 1971–2000 schon 0,30 K wärmer als 1961–1990 (7,92 gegenüber 7,62 °C) [dwd-2026-gebietsmittel-bundeslaender, eigene Mittelung]. Die Zukunftszeiträume weichen ebenfalls ab (2069–2098 statt 2071–2100).
- Die „Wasserbilanz“ ist Niederschlag minus tatsächliche Verdunstung (Evapotranspiration). Sie ist nicht die agrarmeteorologische klimatische Wasserbilanz (Niederschlag minus potenzielle Verdunstung). Deshalb ist sie auch im trockenen Thüringer Becken positiv, etwa in Sömmerda mit 0,26 mm/Tag. Die Rundung auf 0,1 mm/Tag (etwa 37 mm im Jahr) macht die Änderungssignale grob.
- Beobachtungswerte (E-OBS, Gitter) und Modellwerte passen nicht exakt zusammen. Absolutwerte ergeben sich nur näherungsweise als Beobachtung plus Änderung (Beipackzettel S. 7).
- Kleinere Ungereimtheiten: Der Download der Simulationen ist im Bericht mit „bis Februar 2024“ (S. 28) datiert, im Beipackzettel mit „April 2024“ (S. 8). Das Impressum nennt „Juni 2026“, Zenodo den 24.08.2026. Die Robustheit erscheint in einer CSV-Zeile englisch als „unclear“. Die Starkregenschwelle heißt im Beipackzettel „mehr als 20 mm“, im Bericht „≥ 20 mm“ (S. 3).
- Noch CMIP5; eine Version 2 mit CMIP6-Regionalisierungen ist angekündigt, sobald genug EURO-CORDEX-CMIP6-Läufe freigegeben sind (Produktseite, Stand 2026-08).
