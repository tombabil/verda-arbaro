---
titel: Forstliche Geodaten von ThüringenForst – Standortskarte, Waldfläche, Waldschäden, Waldfunktionen
thema: geodaten-standort
status: umstritten
stand: 2026-12-19
geltung: Wald im Freistaat Thüringen (alle Eigentumsarten)
quellen: [thueringenforst-2026-forstliche-geodaten, ffk-gotha-2024-bwi4-thueringen, tlwjf-2003-steckbriefe-wald-lrt-thueringen, thueringenforst-2025-waldschutzinfo-buchdrucker]
---

# Forstliche Geodaten von ThüringenForst

## Kurzfassung

ThüringenForst veröffentlicht unter CC BY 4.0 („© GDI-Th“) mehrere Fachdatensätze als freie Downloads: die forstliche Standortskarte (1:25.000), die Waldflächen nach Waldgesetz aus der Forsteinrichtung (1:5.000), die Waldschadflächen 2019–2025 aus Satellitenbildern und Waldfunktionen wie die Erholungsfunktion [thueringenforst-2026-forstliche-geodaten, Metadaten und WMS]. Für eine Waldsimulation ist die Standortskarte der wichtigste Einzeldatensatz, weil sie für fast die ganze Waldfläche Nährstoff- und Wasserversorgung angibt.

## Grundlagen

**Forstliche Standortskarte**
- Inhalt: Standortseinheiten mit Wuchsgebiet, Klimazone, Relief, Bodentyp, Substrat, Nährkraft (Trophie: arm bis reich), Wasserversorgung (frisch bis trocken) und Bodenform; Klartextspalte wie „mäßig frische mittlere Standorte“ [thueringenforst-2026-forstliche-geodaten, Metadatum 98024be1… und Datensatz].
- Auflösung: Maßstabszahl 25.000; 135.614 Flächen (eigene Zählung).
- Aktualität: Dateistand 28.09.2022 (letzte Revision laut Metadatum 01.10.2022); Kartierdatum der Flächen überwiegend 1998 (314.977 ha) und 1999 (159.313 ha) (eigene Summen).
- Format: Shapefile; Bezug: `http://www.geoproxy.geoportal-th.de/download-service/opendata/forst/STANDORT.zip`.

**Waldflächen nach ThürWaldG**: aus der Forsteinrichtung, Maßstabszahl 5.000, jährlich gepflegt; Felder Forstamt, Revier, Abteilung, Nutzungsart, Eigentumsart; Download `.../opendata/forst/WALDFLAECHE.zip` (Dateistand 04.06.2026) [thueringenforst-2026-forstliche-geodaten, Metadatum e0933608…].

**Waldschadflächen**: Flächen, die zwischen 01.07.2019 und 31.03.2025 abgestorben oder geräumt wurden, abgeleitet aus Sentinel-Satellitenbildern, Maßstabszahl 5.000, halbjährlich; Download `.../opendata/forst/WALDSCHAEDEN.zip` (Dateistand 01.09.2025) [thueringenforst-2026-forstliche-geodaten, Metadatum e2acab5e…].

**Waldfunktionen**: u. a. Erholungs-, Boden-, Klima-, Immissions- und Sichtschutzwald als Kartenebenen; die Erholungsfunktion stammt aus der Waldfunktionskartierung 2005 (1:10.000) [thueringenforst-2026-forstliche-geodaten, Metadatum baa9418c… und WMS].

**Lizenz (Wortlaut, alle):** „Lizenz: Creative Commons BY 4.0 (https://creativecommons.org/licenses/by/4.0/deed.de) Namensnennung: "© GDI-Th"“. **Quellenvermerk:** „© GDI-Th“.

## Zahlen

| Größe | Wert | Beleg |
|---|---|---|
| Kartierte Fläche Standortskarte | 525.655 ha, davon 22.108 ha nicht kartiert | [thueringenforst-2026-forstliche-geodaten, eigene Summe] |
| mäßig frische mittlere Standorte | 247.108 ha | ebd. |
| mäßig trockene mittlere Standorte | 86.526 ha | ebd. |
| mäßig trockene reichere Standorte | 49.954 ha | ebd. |
| mäßig trockene ärmere Standorte | 29.101 ha | ebd. |
| Moore | 438 ha | ebd. |
| Waldfläche (Holzboden) Forsteinrichtung | 537.794 ha | [thueringenforst-2026-forstliche-geodaten, WALDFLAECHE, eigene Summe] |
| Privat-/Staats-/Körperschaftswald | 246.860 / 203.368 / 94.253 ha | ebd. (inkl. Nichtholzboden) |
| Waldschadfläche 07/2019–03/2025 | 150.139 ha (eigene Summe, Status schaetzung) | [thueringenforst-2026-forstliche-geodaten, WALDSCHAEDEN] |

## Streitpunkte

- **Waldfläche:** Forsteinrichtungsdaten 537.794 ha Holzboden (558.848 ha mit Nichtholzboden) gegenüber 555.819 ha Wald laut Bundeswaldinventur 2022 [ffk-gotha-2024-bwi4-thueringen, S. 2]. Unterschiedliche Verfahren (Vollerfassung gegenüber Stichprobe) und Definitionen.
- **Schadfläche:** Die BWI-Landesauswertung nennt etwa 76.600 ha Schadfläche im Oberholz bis 31.07.2022, später rund 120.000 ha [ffk-gotha-2024-bwi4-thueringen, S. 4–5]. Die eigene Summe aus dem Schadflächen-Datensatz bis 31.03.2025 ergibt 150.139 ha. Der Unterschied kann am längeren Zeitraum liegen, aber auch an Überlappungen oder kleinen Pixelflächen (häufigste Polygongröße 100 m²); das wurde nicht geprüft. Deshalb Status „umstritten“. **Nachprüfung 19.12.2026:** Die Polygone überlappen sich nicht (114.999 Paare berühren sich nur an Kanten, Schnittfläche 0 ha; eigene Rechnung). In Polygonen bis 0,1 ha liegen 11.442 ha, bis 0,25 ha 17.055 ha, bis 1 ha 29.416 ha. Der Datensatz zählt laut Metadaten alle abgestorbenen oder geräumten Flächen unabhängig von Baumart und Ursache. ThüringenForst selbst nennt für August 2025 etwa 127.000 ha „Kalamitätsflächen“ (24 % des Holzbodens, überwiegend Fichte) [thueringenforst-2025-waldschutzinfo-buchdrucker, Abschnitt Kalamitätsflächen]. Die 150.139 ha sind deshalb eine weiter gefasste Größe (jede Räumung, alle Baumarten, auch Einzelpixel) und nicht die amtliche Kalamitätsfläche; für Flächenbilanzen gilt 127.000 ha, für die räumliche Lage der Datensatz (siehe `../widersprueche-aufgeloest.md`).
- **Codes ohne Legende:** Die Codes der Standortskarte (Feld W_STUFE, Mesoklima) sind ohne Kartieranleitung nicht sicher lesbar.

## Bedeutung für Waldbesitzer

Jeder Besitzer kann für seine Fläche die Standortseinheit nachsehen und so Nährstoff- und Wasserversorgung einschätzen. Die Schadflächenkarte zeigt, wo seit 2019 Wald abgestorben ist.

## Bedeutung für die Simulation

- **Standortskarte:** liefert je Polygon Nährkraft und Wasserversorgung – direkt als Startwerte für Wuchsleistung und Trockenstress verwendbar. Eigene Stichprobe der FFH-Gebiete zeigt den Kontrast der Szenarien: am Schneekopf überwiegen ärmere Standorte (Trophie Z) mit einigen Prozent Mooren (4–7 % je nach Lage des Stichprobenrasters), im Hainich und an der Fahner Höhe Standorte mit Trophie-Code R, im Saaletal trockene und mäßig trockene Standorte (siehe Szenario-Einträge; Stichproben sind Schätzungen).
- **Schadflächen:** zur Eichung der Absterberaten nach Dürre und Borkenkäfer.
- Der erste Buchstabe der Standortseinheit (z. B. Z, M, R) deckt sich **nicht** eins zu eins mit den Klartexten „ärmere“, „mittlere“, „reichere“: Landesweit tragen rund 110.000 ha der als „mittlere“ bezeichneten Flächen einen R-Code, im Hainich und an der Fahner Höhe sind die „mäßig frischen mittleren“ Standorte durchweg R-Standorte (eigene Kreuztabelle bei der Prüfung 2026-12-18; vorher stand hier eine Gleichsetzung). Ohne Kartieranleitung ist offen, was der Klartext genau zusammenfasst. Trophie-Kürzel nutzen die Thüringer FFH-Steckbriefe: Hainsimsen-Buchenwald auf Trophie M und Z, Waldmeister-Buchenwald auf Trophie R [tlwjf-2003-steckbriefe-wald-lrt-thueringen, Steckbriefe 9110 und 9130]. Damit lässt sich aus der Standortskarte grob ableiten, welcher Buchenwaldtyp von Natur aus zu erwarten wäre (eigene Verknüpfung).

## Offene Fragen

- Legende der Standortscodes (Kartieranleitung Thüringen).
- Eine „Forstgrundkarte“ als eigener offener Datensatz wurde nicht gefunden.
- Baumartenzusammensetzung der Bestände (Forsteinrichtung) ist nicht im offenen Datensatz enthalten.
