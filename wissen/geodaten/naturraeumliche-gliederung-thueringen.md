---
titel: Naturräumliche Gliederung Thüringens als Geodatensatz
thema: geodaten-standort
status: umstritten
stand: 2026-12-23
geltung: Freistaat Thüringen
quellen: [tlubn-2022-naturraeume-datensatz, bushart-suck-2008-pnv-thueringen, hiekel-2004-naturraeume-thueringens, dwd-2024-klimamittel-1991-2020, ffk-gotha-2024-bwi4-thueringen]
---

# Naturräumliche Gliederung Thüringens

## Kurzfassung

Thüringen ist in 45 Naturräume gegliedert, vom Mittleren Thüringer Wald bis zur Saaleaue. Das TLUBN stellt die Grenzen als Shapefile mit Name, Nummer und Fläche bereit; Grundlage ist das Buch „Die Naturräume Thüringens“ (2004). Die Lizenzlage ist widersprüchlich: Der Datensatz liegt im Open-Data-Bereich, das Metadatum nennt aber nur „Urheberrecht“ [tlubn-2022-naturraeume-datensatz, Metadatum fceb1d9e…].

Das Buch selbst ist inzwischen ausgewertet [hiekel-2004-naturraeume-thueringens]. Es teilt das Land in sieben Naturraumtypen mit 38 Naturräumen. Der größte, 1.3 Thüringer Gebirge, zerfällt in acht Untereinheiten; zählt man diese einzeln, kommt man auf die 45 Einheiten des Datensatzes [ebd., S. 4, 24]. Die Waldanteile reichen von null in den Flussauen und Niederungen bis über 95 % im Kyffhäuser. Fast ganz bewaldet sind auch Südharz, Nordwestlicher Thüringer Wald, Südthüringer Buntsandstein-Waldland und Fahnersche Höhe (85–95 %). Das Innerthüringer Ackerhügelland, mit 2.958 km² der größte Naturraum, hat nur kleine Waldreste [ebd., S. 25, 30, 35, 146, 188, 234]. Die Klimaspannen reichen von 5 °C und 960 mm in der Hohen Rhön bis 8,5 °C und 450–500 mm in der Helme-Unstrut-Niederung (historische Mittel 1961–1990) [ebd., S. 13, 100, 283]. Zu den forstlichen Wuchsgebieten sagt das Buch nichts. Die Naturraumbeschreibungen (S. 24–360) sind vollständig ausgewertet: Kennwerte und Klima im Jahresgang stehen unten, Gestein, Böden, naturnahe Waldtypen und Arten je Naturraum in `naturraum-steckbriefe-thueringen.md`.

## Grundlagen

- **Inhalt:** Polygone der Naturräume mit Nummer (z. B. 1.3.2), Name und Fläche [tlubn-2022-naturraeume-datensatz, Datensatz].
- **Auflösung:** Maßstabszahl 25.000 (Metadatum).
- **Aktualität:** Dateistand 28.12.2022; inhaltliche Grundlage von 2004.
- **Format:** Shapefile.
- **Bezugsadresse:** `https://www.geoproxy.geoportal-th.de/download-service/opendata/umwelt/natur/naturraum.zip`.
- **Lizenz (Wortlaut):** Nutzungsbedingungen „Urheberrecht“ [tlubn-2022-naturraeume-datensatz, Metadatum]. **Quellenvermerk:** nicht angegeben; vorsorglich „TLUBN, Naturräume Thüringens“ nennen.

**Gliederung nach dem Buch (2004)** [hiekel-2004-naturraeume-thueringens]:
- **Herkunft:** Das System stammt von Hiekel et al. (1994) und geht auf Schultze (1955) zurück. Für das Buch zog die TLUG die Grenzen im Maßstab 1:200.000 neu und fügte Einheiten hinzu, etwa die Zechsteingürtel und die breiten Auen [ebd., S. 24].
- **Typen:** sieben Naturraumtypen [ebd., S. 24]:
  - 1 Mittelgebirge;
  - 2 Buntsandstein-Hügelländer;
  - 3 Muschelkalk-Platten und -Bergländer;
  - 4 Basaltkuppenland;
  - 5 Ackerhügelländer;
  - 6 Auen und Niederungen;
  - 7 Zechsteingürtel an Gebirgsrändern.
  Die Typbezeichnungen im Datensatz-Steckbrief waren aus den Namen erschlossen; die Typen 2, 3, 5, 6 und 7 treffen das Buch dem Sinn nach. Typ 4 heißt im Buch Basaltkuppenland. Die Hohe Rhön (1.4) zählt zu den Mittelgebirgen, die Vorderrhön (4.1) ist der einzige Naturraum des Typs 4.
- **Zahl:** 38 Naturräume, davon 1.3 Thüringer Gebirge mit acht Untereinheiten; zusammen 45 Einheiten [ebd., S. 4, 24].
- **Aufbau jeder Beschreibung:** Lage und Flächennutzung, Oberflächenformen, Geologie, Böden, Gewässer, Klima, Biotope und Arten [ebd., S. 24].
- **Datenstand:** Luftbilder 2002/2003 [ebd., S. 25], Redaktionsschluss 01.06.2004 [ebd., S. 382]. Die Klimakarten beruhen auf der Reihe 1961–1990 [ebd., S. 13].
- **Verhältnis zu den forstlichen Wuchsgebieten:** Im Buch kommen Wuchsgebiete und Wuchsbezirke nicht vor (eigene Volltextsuche). Die Naturräume sind eine naturschutzfachliche Gliederung und nicht deckungsgleich mit der forstlichen Landesgliederung in `../waldtypen/ueberblick-wuchsgebiete-thueringen.md`. Ähnliche Namen wie Hainich-Dün, Vorderrhön oder Hohe Rhön bedeuten nicht, dass die Grenzen gleich sind; das wurde nicht geprüft.

## Zahlen

| Naturraum | Fläche | Beleg |
|---|---|---|
| 1.3.2 Mittlerer Thüringer Wald | 85.165 ha | [tlubn-2022-naturraeume-datensatz, Attribut Area] |
| 1.3.3 Hohes Thüringer Schiefergebirge – Frankenwald | 62.407 ha | ebd. |
| 1.3.4 Schwarza-Sormitz-Gebiet | 49.070 ha | ebd. |
| 3.2 Hainich-Dün-Hainleite | 83.349 ha | ebd. |
| 3.4 Fahnersche Höhe | 2.603 ha | ebd. |
| 3.6 Ilm-Saale-Ohrdrufer Platte | 126.924 ha | ebd. |
| 5.1 Innerthüringer Ackerhügelland | 295.794 ha | ebd. |
| 6.5 Saaleaue | 6.875 ha | ebd. |

Eigene Zuordnung der DWD-Stationen: Schmücke, Oberhof, Neustadt und Schmiedefeld am Rennsteig liegen im Mittleren Thüringer Wald; Neuhaus am Rennweg im Hohen Thüringer Schiefergebirge; Lehesten im Schwarza-Sormitz-Gebiet; Bad Langensalza, Dachwig, Erfurt-Weimar, Großfahner, Kammerforst und Weberstedt im Innerthüringer Ackerhügelland; Jena Sternwarte in der Saaleaue; Dornburg in der Ilm-Saale-Ohrdrufer Platte (Punkt-in-Polygon-Test mit Stationskoordinaten).

**Abgleich der Flächen mit dem Buch.** Elf Naturräume wurden verglichen. Die Buchwerte stimmen bei neun auf weniger als 0,5 % mit dem Datensatz überein, etwa 852 km² für 1.3.2, 833 km² für 3.2 und 2.958 km² für 5.1 [hiekel-2004-naturraeume-thueringens, S. 41, 164, 234]. Zwei weichen etwas ab (eigene Rechnung):
- 1.3.6 Ostthüringer Schiefergebirge-Vogtland: Buch 1.148 km² [ebd., S. 78], Datensatz 1.136,6 km² (etwa 1 % weniger);
- 1.3.3 Hohes Thüringer Schiefergebirge-Frankenwald: Buch 627 km² [ebd., S. 53], Datensatz 624,1 km² (etwa 0,5 % weniger).

Die 45 Buchflächen ergeben zusammen etwa 16.219 km², der Datensatz rund 16.199 km² (eigene Summen). Die Abweichungen liegen im Rahmen von Rundung und neuer Digitalisierung. Für Flächen gilt der Datensatz, für Beschreibungen das Buch.

**Kennwerte aller 45 Naturräume nach dem Buch** [hiekel-2004-naturraeume-thueringens, Seiten je Zeile]. Lesehilfe:
- Fläche, Höhe und Waldanteil sind gerundete Textangaben; Landnutzungsstand etwa 2002–2004.
- Niederschlag und Jahresmittel sind historische Mittel (Klimakarten nach der Reihe 1961–1990, S. 13) und liegen deutlich unter den heutigen Temperaturen. Vergleich: Erfurt-Weimar 1991–2020 9,0 °C [dwd-2024-klimamittel-1991-2020, Temperatur_1991-2020.txt]; das Buch nennt für das Beckenzentrum etwa 8,5 °C [hiekel-2004-naturraeume-thueringens, S. 14].
- Baumartenanteile beziehen sich auf die Waldfläche, wenn nicht anders vermerkt.
- „Wald fehlt“ und „waldfrei“ stehen so im Buch; „keine Angabe“ heißt, dass es keinen Prozentwert nennt.

**Typ 1 Mittelgebirge**

| Nr. | Naturraum | Fläche | Höhenlage | Niederschlag | Jahresmittel | Wald | Baumarten | Besonderheiten | Seiten |
|---|---|---|---|---|---|---|---|---|---|
| 1.1 | Südharz | 119 km² | Hochfläche 500–600 m, Großer Ehrenberg 635 m | 700–800 mm (Hochfläche 900–940) | 7 °C | 95 % | Buche ca. 90 %, Fichte ca. 5 % | großflächige naturnahe Hainsimsen-Buchenwälder (bundesweit bedeutsam), Wildkatze | S. 24, 25, 28, 29 |
| 1.2 | Kyffhäuser | 30 km² | Hochfläche um 400 m, Kulpenberg 473 m | 500–570 mm | 7,5–8 °C | über 95 % | Buche ca. 60 %, Eiche ca. 20 %, Kiefer und Fichte je ca. 5 % | Hainsimsen-Buchenwälder, bodensaure Eichenwälder, Trockenwälder | S. 30, 31, 34 |
| 1.3.1 | Nordwestlicher Thüringer Wald | 68 km² | 200–300 m, ansteigend bis ca. 560 m am Rennsteig | um 700 mm (600–800) | 6–7,5 °C | ca. 85 % | Buche über 50 %, Fichte und Kiefer je ca. 10 %, Eiche ca. 5 % | naturnahe Laubmischwälder von bundesweiter Bedeutung, Drachenschlucht | S. 35, 40 |
| 1.3.2 | Mittlerer Thüringer Wald | 852 km² | Ränder um 400 m, Großer Beerberg 982 m | Ränder um 800, Kamm über 1.200 mm | 5–6 °C (Gipfel unter 5) | ca. 80 % | Fichtenforsten überwiegen, Buche nur 10 % | Bergmischwald-Reste mit natürlicher Fichte nur auf den höchsten Kämmen, Weißtanne an der Nordgrenze, wichtigste Hochmoore mit Fichten-Moorwald, Biosphärenreservat Vessertal | S. 41, 43, 50 |
| 1.3.3 | Hohes Thüringer Schiefergebirge-Frankenwald | 627 km² | Hochflächen 600–800 m, Großer Farmdenkopf 869 m, Abfall auf ca. 500 m | Ränder 840, Hochlagen 1.000–1.200 mm (Neuhaus über 1.200) | 5–6 °C | 80–85 % | fast nur Fichtenforsten, örtlich Buche | Fichte auch auf Fichten-Buchen-Bergmischwaldstandorten, Reste montaner Buchenwälder teils mit Tanne, Schwarzstorch | S. 53, 54, 60 |
| 1.3.4 | Schwarza-Sormitz-Gebiet | 491 km² | Hochfläche 400–600 m | 600–840 mm (unter 600 bis 1.000) | um 7 °C (6–8) | 65 % | davon Fichte 80 %, Kiefer 10 %, Buche 5 %, Eiche 5 % | Reste autochthoner Auerhühner in Kiefernmischwäldern, Schwarzatal bundesweit bedeutsam | S. 62, 68, 69 |
| 1.3.5 | Oberes Saaletal | 163 km² | Tal 150–250 m tief eingeschnitten | 600–700 mm (Saalfeld 540) | 6–8 °C | ca. 60 % | davon 85 % Fichte | Eichen-Trockenwälder und Felsstandorte bundesweit bedeutsam; Talsperren | S. 71, 72, 75, 76 |
| 1.3.6 | Ostthüringer Schiefergebirge-Vogtland | 1.148 km² | Hochfläche 400–500 m, ca. 360 m (Weida) bis ca. 653 m (Gefell) | 600–720 mm (540–840) | 6–8 °C | keine Angabe (Landwirtschaft 60 %) | kleine Wälder, Fichte herrscht | überwiegend artenarme Fichtenforsten | S. 78, 79, 83 |
| 1.3.7 | Plothener Teichplatte | 83 km² | 450–500 m | 680 mm | 7 °C | ca. 40 % | fast nur Fichtenforsten | größte Fischteich-Konzentration Thüringens | S. 85, 88, 89 |
| 1.3.8 | Ronneburger Acker- und Bergbaugebiet | 160 km² | 300–350 m | um 650 mm (bei Gera unter 600) | ca. 7,9 °C | 5 % | vor allem Kiefer | Folgelandschaft des Uranbergbaus | S. 90, 92, 94 |
| 1.4 | Hohe Rhön | 20 km² | Hänge ab ca. 500 m, Drei Spitzen 815 m | 960 mm | 5 °C | 30–40 % | ca. 1/3 Fichte, ca. 2/3 naturnahe Buchenwälder | Blockhaldenwälder, Birkhuhn, Biosphärenreservat | S. 95, 96, 100 |

**Typ 2 Buntsandstein-Hügelländer**

| Nr. | Naturraum | Fläche | Höhenlage | Niederschlag | Jahresmittel | Wald | Baumarten | Besonderheiten | Seiten |
|---|---|---|---|---|---|---|---|---|---|
| 2.1 | Nordthüringer Buntsandsteinland | 910 km² | Osten 220–300 m (Windleite 375), Westen 250–330 m | 480–840 mm | 7–8,5 °C | ca. 15 % | Buche herrscht | Hainsimsen- und Waldmeister-Buchenwälder in kleineren Flächen | S. 101, 102, 105, 106 |
| 2.2 | Hohe Schrecke-Schmücke-Finne | 208 km² | Finne 280–350 m, Schmücke 380 bis 250 m | um 540 mm (stellenweise 480) | 8–8,5 °C | keine Prozentangabe (große Waldkomplexe) | Buchenwälder | Buchenwälder der Hohen Schrecke bundesweit bedeutsam, viel Totholz | S. 107, 108, 111 |
| 2.3 | Waltershäuser Vorberge | 88 km² | 350–450 m, bis 520 m | 650 bis über 840 mm | 7–7,5 °C | fast die Hälfte | Fichte über 50 %, Kiefer 20 %, Buche 10 %, Eiche ca. 5 % | Mittelgebirgscharakter am Rand des Thüringer Waldes | S. 114, 118 |
| 2.4 | Tannrodaer Waldland | 64 km² | 270–428 m | 600–700 mm | 7 °C | ca. 60 % | Kiefer und Fichte | von Muschelkalkhängen eingerahmtes Buntsandstein-Waldland | S. 121, 124 |
| 2.5 | Paulinzellaer Buntsandstein-Waldland | 187 km² | meist 350–450 m, unter 270 bis 581 m | 550–600 mm (bei Ilmenau bis ca. 800) | ca. 7 °C | ca. 70 % | Kiefer herrscht | enge Zertalung, zahlreiche Teiche | S. 124, 125, 129 |
| 2.6 | Saale-Sandsteinplatte | 1.044 km² | von ca. 450 auf 300 (350) m abfallend | 600–650 mm (teils 540–600) | 7,5–8 °C | 70 % | Kiefer 70 %, Fichte 15 % (Holzland, Uhlstädter Heide) | geschlossene Kiefernforsten, Buche nur in kleinen Resten | S. 130, 133, 138, 139 |
| 2.7 | Bad Salzunger Buntsandsteinland | 441 km² | 300–400 m, ansteigend auf 400 bis über 500 m | 650 mm (Südosten über 900) | 7,5 °C | keine Angabe (überwiegend Landwirtschaft) | Wälder im Südosten: Kiefer 50 %, Buche 30 %, Fichte 10 % | überwiegend Agrarlandschaft | S. 140, 141, 145 |
| 2.8 | Südthüringer Buntsandstein-Waldland | 417 km² | meist 400–550 m, Werra 260–325 m, Schneeberg 692 m | 700–900 mm (Suhl 960–1.000) | 6–7 °C | ca. 85 % | Fichte und Kiefer | große geschlossene Waldgebiete | S. 146, 147, 151 |
| 2.9 | Lengsfeld-Zillbach-Bauerbacher Buntsandstein-Waldland | 356 km² | 300–500 m | 650–700 mm | 7,5 °C | „hochgradig“ bewaldet, keine Prozentangabe | Kiefer ca. 50 %, Fichte und Buche je ca. 20 % | größte Zwergstrauchheiden Thüringens auf einem Übungsplatz | S. 152, 153, 158 |

**Typ 3 Muschelkalk-Platten und -Bergländer**

| Nr. | Naturraum | Fläche | Höhenlage | Niederschlag | Jahresmittel | Wald | Baumarten | Besonderheiten | Seiten |
|---|---|---|---|---|---|---|---|---|---|
| 3.1 | Ohmgebirge-Bleicheröder Berge | 80 km² | Bleicheröder Berge ca. 450 m, Ohmgebirge ca. 500 m (Birkenberg 533 m) | 700 mm | 7–7,5 °C | überwiegend bewaldet, keine Prozentangabe | Buche herrscht | Orchideen-Buchenwälder mit Eibe, Wildkatze | S. 160, 163 |
| 3.2 | Hainich-Dün-Hainleite | 833 km² | 300 bis ca. 500 m, Dün 520 m | meist um 650 mm (500 bis über 720) | 7–8,5 °C | keine Gesamtangabe; Waldstreifen zu 80 % Buche | Buche (größtes zusammenhängendes Buchenwaldgebiet auf Muschelkalk in Deutschland) | Kalk-Buchenwälder von europäischer Bedeutung, Nationalpark | S. 164, 166, 172 |
| 3.3 | Werrabergland-Hörselberge | 495 km² | 150–543 m | 650–700 mm (500 bis über 700) | 7–8 °C | ca. 35 % | Buche herrscht; Kiefer, Fichte, Eiche je 3–5 % | größte Eibenvorkommen Thüringens, endemische Mehlbeeren | S. 176, 182, 183 |
| 3.4 | Fahnersche Höhe | 26 km² | ca. 250 bis 413 m | 550 mm | 8 °C | 85 % | Buche über 50 %, Eiche/Hainbuche ca. 30 %, Kiefer 10 % | Waldinsel im Ackerland, Frauenschuh | S. 185, 187, 188 |
| 3.5 | Ettersberg | 40 km² | höchster Punkt 482 m | um 600 mm | 8 °C | oberhalb ca. 350 m bewaldet, keine Prozentangabe | über 50 % Laubholz | bewaldeter Höhenrücken im Ackerland | S. 189, 191 |
| 3.6 | Ilm-Saale-Ohrdrufer Platte | 1.269 km² | Hochfläche 450–500 m, bis 604 m, Täler bis ca. 300 m | 550–600 mm (bis ca. 750) | 7–8,5 °C | 30–40 % | Kiefer herrscht | lichte Kiefernforsten auf Kalkhängen, endemische Mehlbeeren, Flaum-Eiche | S. 192, 203 |
| 3.7 | Meininger Kalkplatten | 474 km² | Hochflächen 430–540 m, Dolmar 740 m | um 650 mm (600–700) | 7–8 °C | 40–50 % | Kiefer ca. 1/2, Buche ca. 1/3, Eiche ca. 10 % | Wechsel von Wald, Acker und Trockenbiotopen | S. 208, 209, 213, 214 |
| 3.8 | Schalkauer Thüringer Wald-Vorland | 129 km² | Täler 400–450 m, Höhen 500–571 m | 800–1.000 mm | 6,5–7,5 °C | ca. 50 % | Fichte und Kiefer fast 2/3, Buche ca. 1/5 | Buchenwälder teils mit Tanne | S. 216, 221, 222 |

**Typ 4 Basaltkuppenland**

| Nr. | Naturraum | Fläche | Höhenlage | Niederschlag | Jahresmittel | Wald | Baumarten | Besonderheiten | Seiten |
|---|---|---|---|---|---|---|---|---|---|
| 4.1 | Vorderrhön | 440 km² | ca. 250 m bis Gebaberg 751 m | 650–800 mm (bis 950) | 5 bis über 7 °C | ca. 30 % | Buchenwälder auf Kuppen und Basaltplatten | Blockhaldenwälder, Orchideen-Buchenwälder mit Eibe, Biosphärenreservat | S. 223, 224, 231 |

**Typ 5 Ackerhügelländer**

| Nr. | Naturraum | Fläche | Höhenlage | Niederschlag | Jahresmittel | Wald | Baumarten | Besonderheiten | Seiten |
|---|---|---|---|---|---|---|---|---|---|
| 5.1 | Innerthüringer Ackerhügelland | 2.958 km² | 130–350 m, Krahnberg ca. 431 m | 500–600 mm (stellenweise unter 500) | 7,5–8,5 °C | nur kleine Waldreste (Landwirtschaft ca. 95 %) | Eichen-Hainbuchen-Restwälder | extrem waldarm | S. 234, 243, 244 |
| 5.2 | Weißenfelser Lössplatte | 92 km² | Saale 110 m, Platte 200–300 m (bis 334) | 550–600 mm | 8–8,5 °C | extrem waldarm (95 % Acker) | – | Lössackerland | S. 249, 251 |
| 5.3 | Altenburger Lössgebiet | 629 km² | 160 bis über 300 m | um 600 mm (560–620) | 8,5 °C | ca. 8 % | Eichen-Hainbuchenwälder (Leinawald) | Leinawald | S. 252, 258, 259 |
| 5.4 | Grabfeld | 315 km² | 300–350 (400) m, Großer Gleichberg 679 m | 650 bis über 700 mm | 7–8 °C | fast ein Drittel | davon Eiche 30 %, Kiefer und Buche je ca. 20 %, Fichte ca. 10 % | höchster Waldanteil der Ackerhügelländer | S. 263, 269 |

**Typ 6 Auen und Niederungen**

| Nr. | Naturraum | Fläche | Höhenlage | Niederschlag | Jahresmittel | Wald | Baumarten | Besonderheiten | Seiten |
|---|---|---|---|---|---|---|---|---|---|
| 6.1 | Goldene Aue | 59 km² | 180 auf 155 m fallend | 540–600 mm | 8,5 °C | waldfrei | – | Kiesseen, Binnensalzstelle | S. 271, 273, 276 |
| 6.2 | Helme-Unstrut-Niederung | 144 km² | 125 auf 115 m fallend | 450–500 mm | 8,5 °C | Wald fehlt | – | Ackerniederung, Wald fehlt | S. 279, 283 |
| 6.3 | Gera-Unstrut-Niederung | 163 km² | 150 auf 128 m fallend | 500 mm (stellenweise 480) | 8,5 °C | Wald fehlt | – | Ackerniederung | S. 285, 286, 291 |
| 6.4 | Unstrutaue Mühlhausen-Bad Langensalza | 39 km² | 200 auf 168 m fallend | 530–600 mm | 8–8,5 °C | Wald fehlt | – | Aue | S. 293, 295, 297 |
| 6.5 | Saaleaue | 69 km² | 210 auf 118 m fallend | um 550 mm | 8,5 °C | keine Angabe (nur Gehölze am Fluss) | – | Reste der Weichholzaue, wohl autochthone Schwarzpappel | S. 298, 304 |
| 6.6 | Werraaue Gerstungen-Creuzburg | 28 km² | 212 auf 189 m fallend | 600 mm | 7,5 °C | Wald fehlt | – | Aue | S. 307, 310 |
| 6.7 | Werraaue Meiningen-Vacha | 43 km² | 280 auf 225 m fallend | 600–650 mm | 8 °C | Wald fehlt | – | Aue | S. 312, 313, 318 |
| 6.8 | Steinachaue | 61 km² | ca. 400 auf 310–320 m fallend | 800–850 mm | über 7 °C | fast 25 % | Kiefer und Fichte | Kiefernforsten auf Schotterstandorten | S. 319, 320, 325 |

**Typ 7 Zechsteingürtel an Gebirgsrändern**

| Nr. | Naturraum | Fläche | Höhenlage | Niederschlag | Jahresmittel | Wald | Baumarten | Besonderheiten | Seiten |
|---|---|---|---|---|---|---|---|---|---|
| 7.1 | Zechsteingürtel am Südharz | 117 km² | 200–358 m | 550–900 mm | ca. 8 °C | keine Angabe (Landwirtschaft 65 %) | Wälder: Buche 60 %, Eiche 25 % | Arten- und Biotoppotenzial von europäischer Bedeutung | S. 328, 333 |
| 7.2 | Zechsteingürtel am Kyffhäuser | 50 km² | Kuppen ca. 222–331 m | um 500 mm (490–550) | 8–8,5 °C | über 70 % | Buche über 1/2, Eiche 3/10, Kiefer ca. 1/10 | die meisten Verantwortungsarten aller Naturräume | S. 52, 335, 336, 340, 341 |
| 7.3 | Orlasenke | 137 km² | Senke 220–300 m, Ränder 400–500 m | 550–630 mm | 8 °C | nahezu waldfrei | – | Gipsabbau, Zechsteinhänge | S. 345, 349 |
| 7.4 | Zechsteingürtel bei Bad Liebenstein | 53 km² | Vorland ca. 300 m, Rüsselskopf 444 m | 600–700 mm | 7–7,5 °C | Nordwestteil 85 %, Südostteil 40–50 % (sonst überwiegend Landwirtschaft) | Buchenmischwälder, dazu Kiefern- und Fichtenforsten | Riffstöcke mit Karstformen und Höhlen, Kleine Hufeisennase | S. 354, 359, 360 |

**Klima im Jahresgang je Naturraum** (historische Mittel; Klimakarten nach der Reihe 1961–1990 [hiekel-2004-naturraeume-thueringens, S. 13]). Klimabezirke nach der Einteilung, die das Werk verwendet; bei mehreren Bezirken der vorherrschende zuerst. Januar- und Julimittel stehen auch als Kennzahlen `geo-nr-<Nummer>-januar` und `-juli` in `../zahlen/geodaten-standort.json`.

| Nr. | Klimabezirk | Januar | Juli | Nebeltage/Jahr | Seite |
|---|---|---|---|---|---|
| 1.1 | Unterharz | −1,5 °C | 16 °C | ca. 50 | S. 28 |
| 1.2 | Thüringer Becken (kühlere Insel) | ca. −1 °C | 16–17 °C | 30 | S. 34 |
| 1.3.1 | Nordwestthüringer Höhen | −1 bis −2 °C | 16 °C | 35–50 | S. 40 |
| 1.3.2 | Thüringer Wald | −3 bis −4 °C (Beerberg −5) | 13–15 °C | 80–100 | S. 50 |
| 1.3.3 | Frankenwald | −3 °C (Kamm −4) | 14–15 °C | 70–100 | S. 60 |
| 1.3.4 | Frankenwald, im Nordwesten Mittelgebirgsvorland | −2 bis −3 °C | 14–15 °C | 60–80 | S. 68 |
| 1.3.5 | Thüringisch-Sächsisches Mittelgebirgsvorland, im Süden Frankenwald | 0 bis −2 °C | 15–17 °C | 65 | S. 75–76 |
| 1.3.6 | Frankenwald (Süden), Mittelgebirgsvorland (Norden) | −1 bis −3 °C, Elstertal 0 °C | 14,5–17 °C, Elstertal 18 °C | 40–80 | S. 83 |
| 1.3.7 | Mittelgebirgsvorland | −1,9 °C | 15–16 °C | 60 | S. 88–89 |
| 1.3.8 | Mittelgebirgsvorland | −1 °C | 17–17,5 °C | 40 | S. 94 |
| 1.4 | Rhön | −3,5 °C | 13,5 °C | 80 | S. 100 |
| 2.1 | Nordwestthüringer Höhen, Thüringer Becken, Südliches Harzvorland | 0 bis −2 °C | 16–17 °C | 30 | S. 105–106 |
| 2.2 | Thüringer Becken | 0 bis −1 °C | 17–18 °C | unter 30 | S. 111 |
| 2.3 | Mittelgebirgsvorland | 0 bis −2 °C | 16–16,5 °C | 40–50 | S. 118 |
| 2.4 | Mittelgebirgsvorland | −1 °C | 16,5 °C | 30 | S. 124 |
| 2.5 | Mittelgebirgsvorland (Lee des Thüringer Waldes) | 0 bis −2 °C | 15–17 °C | 50–60 | S. 129–130 |
| 2.6 | Mittelgebirgsvorland | −1 bis −1,5 °C, Täler 0 °C | 16,5–17,5 °C | 30–60 | S. 138–139 |
| 2.7 | Oberes Werratal | −1 bis −2 °C, Täler 0 °C | 16–17 °C | 40–60 | S. 145 |
| 2.8 | Oberes Werratal, höhere Teile Thüringer Wald | −1,5 °C | 15–16 °C | 40–90 | S. 151 |
| 2.9 | Oberes Werratal | −1,5 °C | 16 °C | 40–45 | S. 158 |
| 3.1 | Nordwestthüringer Höhen | −1,5 bis −2 °C | 16–16,5 °C | 30 | S. 163 |
| 3.2 | Nordwestthüringer Höhen (Hainich), Thüringer Becken (Dün, Hainleite) | −1,5 bis −2 °C | 16–17 °C | 30–40 | S. 172 |
| 3.3 | Nordwestthüringer Höhen | 0 bis −2 °C | 16–17 °C | 40–45 | S. 182–183 |
| 3.4 | Mittelgebirgsvorland | −1 °C | 17 °C | 30 | S. 187 |
| 3.5 | Mittelgebirgsvorland / Thüringer Becken | −1 °C | 17 °C | 30 | S. 191 |
| 3.6 | Mittelgebirgsvorland, im Westen Thüringer Becken | −1,5 °C | 16–17 °C | 40–60 | S. 203 |
| 3.7 | Oberes Werratal | −1,5 bis −2 °C | 15–16 °C | 40–45 | S. 213–214 |
| 3.8 | Süddeutsches Berg- und Hügelland | −1,5 °C | 15–16 °C | 60 | S. 221 |
| 4.1 | Rhön (Höhen), Oberes Werratal | −1 bis −2 °C | 15–16 °C | 40–70 | S. 231 |
| 5.1 | Thüringer Becken, Ränder Mittelgebirgsvorland | 0 bis −1 °C | 16–17,5 °C | 30–40 | S. 243–244 |
| 5.2 | Mittelgebirgsvorland | 0 bis −1 °C | 17,5 °C | 30 | S. 251 |
| 5.3 | Mittelgebirgsvorland, im Norden Leipziger Bucht | 0 bis −1 °C | 17,5 °C | 30 | S. 258–259 |
| 5.4 | Süddeutsches Berg- und Hügelland | −1 bis −2 °C | 16 °C | 30 | S. 269 |
| 6.1 | Thüringer Becken / Südliches Harzvorland | −0,5 °C | 17,5 °C | 30 | S. 276 |
| 6.2 | Thüringer Becken | −0,5 °C | 17,5 °C | 30 | S. 283 |
| 6.3 | Thüringer Becken | −0,5 °C | 17,5 °C | 30 | S. 291 |
| 6.4 | Thüringer Becken | −0,5 °C | 17–17,5 °C | 30 | S. 297 |
| 6.5 | Saaletal | −0,5 °C | 17–17,5 °C | 30–60 | S. 304 |
| 6.6 | Oberes Werratal / Mittelgebirgsvorland | −0,5 °C | 16,5–17 °C | 40 | S. 310 |
| 6.7 | Oberes Werratal | −1 bis −1,5 °C | 16,5 °C | 40 | S. 318 |
| 6.8 | Süddeutsches Berg- und Hügelland | −1,5 °C | 15–16 °C | 70 | S. 325 |
| 7.1 | Südliches Harzvorland | −1 °C | 16–17 °C | 40–50 | S. 333 |
| 7.2 | Thüringer Becken | −1 bis 0 °C | 17–18 °C | 30 | S. 340–341 |
| 7.3 | Mittelgebirgsvorland (Lee des Schiefergebirges) | −1 bis 0 °C | 17 °C | 40–50 | S. 349 |
| 7.4 | Oberes Werratal | −1,5 °C | 16,5 °C | 40–50 | S. 359 |

Das Werk nennt als Klimagebiete das Deutsche Mittelgebirgs-Klima (Thüringer Wald, Frankenwald, Rhön), das Mitteldeutsche Berg- und Hügelland-Klima, das Börde- und Mitteldeutsche Binnenland-Klima (Thüringer Becken, Südliches Harzvorland) und im Süden das Süddeutsche Berg- und Hügelland-Klima. Als trockenste Räume gelten der Raum Gebesee–Bad Tennstedt–Weißensee (nach dem Werk unter den trockensten Deutschlands) und die Umgebung von Artern [hiekel-2004-naturraeume-thueringens, S. 283, 291].

Beschreibungen je Naturraum (Gestein, Böden, naturnahe Waldtypen, Arten, Schutzgebiete): `naturraum-steckbriefe-thueringen.md`.

**Waldreiche Naturräume im Einzelnen** (Waldanteil ab etwa 70 % oder großflächige Buchenwälder):
- **1.1 Südharz** (119 km²):
  - zu 95 % bewaldet, davon etwa 90 % Buche [hiekel-2004-naturraeume-thueringens, S. 24–25];
  - Grauwacken und Tonschiefer des Devons sowie Vulkanite des Rotliegenden, darauf saure Braunerden und Ranker [ebd., S. 26–27];
  - 700–800 mm, auf der Hochfläche 900–940 mm, 7 °C [ebd., S. 28];
  - großflächige naturnahe Hainsimsen-Buchenwälder von bundesweiter Bedeutung [ebd., S. 29].
- **1.2 Kyffhäuser** (30 km²): über 95 % Wald; Buche etwa 60 %, Eiche etwa 20 %; trocken mit 500–570 mm [ebd., S. 30, 34].
- **1.3.1 Nordwestlicher Thüringer Wald** (68 km²):
  - etwa 85 % Wald, über die Hälfte Buche [ebd., S. 35];
  - Konglomerate des Rotliegenden [ebd., S. 37];
  - naturnahe Laubmischwälder von bundesweiter Bedeutung, Drachenschlucht [ebd., S. 40].
- **1.3.2 Mittlerer Thüringer Wald** (852 km²):
  - etwa 80 % Wald, aber vor allem Fichtenforsten; Buche nur 10 % [ebd., S. 41];
  - Vulkanite und Sedimente des Rotliegenden, saure Bergsalm-Böden [ebd., S. 45–46];
  - Kamm über 1.200 mm, 5–6 °C, auf den Gipfeln unter 5 °C, 80–100 Nebeltage [ebd., S. 50];
  - Natur [ebd., S. 50–51]:
    - natürliche Fichte nur im Bergmischwald der höchsten Kämme;
    - Weißtanne an ihrer nördlichen Arealgrenze;
    - die wichtigsten Hochmoore des Landes mit Fichten-Moorwald.
- **1.3.3 Hohes Thüringer Schiefergebirge-Frankenwald** (627 km²):
  - 80–85 % Wald, fast nur Fichte [ebd., S. 53];
  - Tonschiefer und Grauwacken [ebd., S. 55];
  - 1.000–1.200 mm in den Hochlagen, 5–6 °C [ebd., S. 60];
  - Fichte auch dort, wo von Natur aus Fichten-Buchen-Bergmischwald stünde; Reste montaner Buchenwälder teils mit Tanne [ebd., S. 60].
- **2.5 Paulinzellaer Buntsandstein-Waldland** (187 km²): etwa 70 % Wald, Kiefer herrscht [ebd., S. 124].
- **2.6 Saale-Sandsteinplatte** (1.044 km²):
  - 70 % Wald, davon 70 % Kiefer und 15 % Fichte [ebd., S. 133];
  - Buche nur in kleinen Resten [ebd., S. 139].
- **2.8 Südthüringer Buntsandstein-Waldland** (417 km²): etwa 85 % Wald, Fichte und Kiefer; 700–900 mm [ebd., S. 146, 151].
- **3.2 Hainich-Dün-Hainleite** (833 km²):
  - Der Waldstreifen besteht zu 80 % aus Buche [ebd., S. 164].
  - Das Buch nennt den Hainich das größte zusammenhängende Kalk-Buchenwaldgebiet Deutschlands [ebd., S. 172].
  - In einer Bildunterschrift steht etwa 22.000 ha als Fläche [ebd., S. 175]. Zu dieser Zahl siehe `../waldtypen/waldmeister-und-kalkbuchenwald-hainich.md`.
- **3.4 Fahnersche Höhe** (26 km²): 85 % Wald in nahezu waldfreier Umgebung; Buche über 50 % [ebd., S. 185, 188].
- **7.2 Zechsteingürtel am Kyffhäuser** (50 km²): über 70 % Wald, mehr als die Hälfte Buche; die meisten Verantwortungsarten aller Naturräume [ebd., S. 336, 341].

**Landesweit** (Flächenstatistik des Landesamts für Statistik):
- Waldfläche 1992: 514.564 ha; 2003: 515.541 ha [hiekel-2004-naturraeume-thueringens, S. 20].
- Naturnahe Laubwälder machen nur etwa 30 % der Waldfläche aus [ebd., S. 21].
- Zum Vergleich BWI 4 (2022): 555.819 ha [ffk-gotha-2024-bwi4-thueringen, S. 2]. Die Zahlen beruhen auf verschiedenen Erhebungen und sind nicht direkt vergleichbar.

## Streitpunkte

**Lizenz:** Open-Data-Download gegenüber Nutzungsbedingung „Urheberrecht“ im Metadatum. Bis zur Klärung nur zur internen Einordnung nutzen; Grenzen nicht weiterverbreiten. Deshalb Status „umstritten“.

**45 oder 38 Naturräume (geklärt 19.12.2026):** Beide Zahlen stimmen. Das Buch zählt 38 Naturräume in sieben Typen und teilt 1.3 Thüringer Gebirge in acht Untereinheiten; der Datensatz führt diese Untereinheiten statt 1.3 und kommt so auf 45 [hiekel-2004-naturraeume-thueringens, S. 4, 24].

**Höhe 1.3.1:** Das Buch nennt für den Nordwestlichen Thüringer Wald im Überblick nur etwa 400 m, bei den Oberflächenformen aber bis etwa 560 m am Rennsteig [hiekel-2004-naturraeume-thueringens, S. 35]. Die Tabelle folgt der ausführlicheren Angabe; die 400 m sind wohl das mittlere Niveau (eigene Deutung).

**Flächen:** Buch und Datensatz weichen bei 1.3.6 um etwa 1 % und bei 1.3.3 um etwa 0,5 % voneinander ab (siehe Zahlen). Für Flächenrechnungen gilt der Datensatz.

**Klima von 2004 und heute:** Das Buch nennt historische Mittel, die Klimakarten beruhen auf der Reihe 1961–1990 [hiekel-2004-naturraeume-thueringens, S. 13]. Die DWD-Werte 1991–2020 der Stationen in `../waldtypen/ueberblick-wuchsgebiete-thueringen.md` liegen meist höher. Ein Beispiel ist Erfurt-Weimar mit 9,0 °C gegenüber etwa 8,5 °C im Beckenzentrum laut Buch [dwd-2024-klimamittel-1991-2020, Temperatur_1991-2020.txt; hiekel-2004-naturraeume-thueringens, S. 14]. Die Buchwerte beschreiben also den Zustand vor der jüngsten Erwärmung und sind nicht das heutige Klima.

## Bedeutung für Waldbesitzer

Der Naturraum ordnet einen Wald in seine Landschaft ein (Gebirge, Muschelkalkplatte, Becken). Für die Baumartenwahl sind die forstlichen Wuchsgebiete und die Standortskarte maßgeblicher.

Aus den Beschreibungen des Buchs lässt sich ablesen, wie weit der heutige Wald von der natürlichen Buchenwaldlandschaft entfernt ist. In den Gebirgen und auf dem Buntsandstein herrschen Fichten- und Kiefernforsten, etwa auf der Saale-Sandsteinplatte mit 70 % Kiefer [hiekel-2004-naturraeume-thueringens, S. 133]. Naturnahe Laubwälder machen landesweit nur etwa 30 % der Waldfläche aus [ebd., S. 21].

## Bedeutung für die Simulation

Gut geeignet, um Szenario-Gegenden abzugrenzen und Klimastationen zuzuordnen. Die Thüringer PNV-Karte verwendet dieselbe Gliederung (Hiekel et al., 7 Naturraumtypen, 38 Naturräume) und ordnet ihr die Vegetationsgebiete zu, etwa das Eschen-Hainbuchenwald-Gebiet der Goldenen Aue und Unstrut-Aue, das Wollreitgras-Tannen-Buchenwald-Gebiet den Naturräumen Mittlerer Thüringer Wald sowie Hohes Thüringer Schiefergebirge und Frankenwald [bushart-suck-2008-pnv-thueringen, S. 14, 62–67]; Übersicht in `../waldtypen/pnv-thueringen.md`. Ein Naturraum kann so als grobe Vorbelegung der natürlichen Waldgesellschaft dienen. Wegen der unklaren Lizenz sollten die Polygone nicht mit der Simulation ausgeliefert werden; die Szenarien können stattdessen über FFH-Gebiete oder eigene Rechtecke abgegrenzt werden.

Startwerte je Naturraum stehen als Kennzahlen `geo-nr-<Nummer>-flaeche`, `-waldanteil`, `-hoehe`, `-niederschlag`, `-temperatur` sowie (seit 21.12.2026) `-januar` und `-juli` in `../zahlen/geodaten-standort.json`, zum Beispiel `geo-nr-1-3-2-waldanteil` [hiekel-2004-naturraeume-thueringens]. Hinweise zur Nutzung:
- Die Klimawerte sind historische Mittel (Reihe 1961–1990). Für das heutige Klima die DWD-Werte 1991–2020 nehmen, für die Zukunft die Projektionen in `klimaprojektionen-cmip6-ssp.md`.
- Waldanteile von etwa 2002–2004 eignen sich als grobe Vorbelegung der Bewaldung einer Szenario-Gegend. Die Baumartenmischung aus der Tabelle beschreibt den damaligen Bestand, nicht die natürliche Vegetation.

## Offene Fragen

- Lizenzklärung beim TLUBN.
- ~~Beschreibungen der Naturräume (Buch 2004) nicht frei verfügbar.~~ Erledigt 19.12.2026: Das Buch ist ausgewertet (Steckbrief `hiekel-2004-naturraeume-thueringens`).
- Für neun Naturräume nennt das Buch keinen Waldanteil in Prozent (1.3.6, 2.2, 2.7, 2.9, 3.1, 3.2, 3.5, 6.5, 7.1); bei 5.1, 5.2 und 7.3 steht nur „waldarm“ oder „nahezu waldfrei“, bei 7.4 je ein Wert für zwei Teilgebiete. Diese Lücke ließe sich durch eine Verschneidung des Datensatzes mit einer Waldkarte schließen, etwa den Forsteinrichtungs-Geodaten.
- Zuordnung Naturräume ↔ forstliche Wuchsbezirke: Das Buch sagt dazu nichts. Eine Verschneidung mit der Wuchsgebietskarte steht aus.
- Die angekündigte CD-ROM (2005) mit Naturschutzzielen je Naturraum und Schutzgebietslisten wurde nicht gesehen.
- Klimawerte 1991–2020 je Naturraum stehen in `klimaprojektionen-naturraeume-thueringen.md`.
