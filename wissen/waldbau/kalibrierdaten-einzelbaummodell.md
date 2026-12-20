---
titel: Offene Daten zur Kalibrierung eines Einzelbaummodells und Machbarkeitsprobe an der Bundeswaldinventur
thema: waldbau
status: schaetzung
stand: 2026-12-19
geltung: Thüringen (BWI-Auswertung); Mitteleuropa (Datensatzübersicht)
quellen: [thuenen-2026-bwi-rohdaten-api, schall-2025-exploratorien-waldinventuren, kindermann-2018-fichten-einzelbaum, huelsmann-2016-buchenmortalitaet-naturwald, heym-2019-eumixfor-kiefer-buche, ign-2025-ifn-rohdaten, stillhard-2019-uholka-inventur, icp-forests-2026-datenzugang, noaa-2026-itrdb, thuenen-2026-bwi-ergebnisdatenbank, bmel-2021-aufnahmeanweisung-bwi2022, ffk-gotha-2024-bwi4-thueringen, albert-2024-ertragstafeln-datensatz, albert-2024-ertragstafeln-nwfva]
---

# Offene Daten zur Kalibrierung eines Einzelbaummodells

## Kurzfassung

Der Simulationskern wird ein Einzelbaummodell; wo keine frei lizenzierten Gleichungen vorliegen, soll es an offenen Messdaten selbst angepasst werden. Die wichtigste Datenquelle dafür ist die Bundeswaldinventur: Ihre Rohdaten der Inventuren 2002, 2012, 2017 (Kohlenstoffinventur, Unterstichprobe) und 2022 sind über eine Web-API ohne Anmeldung unter CC BY-SA 4.0 abrufbar, mit BHD, Baumart, Alter, Probebaumkennziffer und der Lage jedes Probebaums zum Trakteck [thuenen-2026-bwi-rohdaten-api]. Für Thüringen ergeben sich rund 11.400 (2002–2012) und 13.700 (2012–2022) wiederholt gemessene Bäume, davon je Periode rund 2.600 bis 3.000 Buchen und 4.200 bis 5.000 Fichten (eigene Rechnung). Eine Machbarkeitsprobe zeigt: Ein einfaches Grundflächenzuwachsmodell lässt sich für Buche und Fichte mit engen Koeffizienten anpassen (Bestimmtheitsmaß auf der log-Skala 0,45 bis 0,49), und an Tafelbeständen der NW-FVA liegt es in der Größenordnung des Tafelzuwachses. Die genauen Traktkoordinaten bleiben geheim; Kronenmaße und Verjüngung als Einzelbäume fehlen in der BWI. Zweite Säule sind die frei lizenzierten Waldinventuren der Biodiversitäts-Exploratorien mit kartierten Bäumen auf 50 Hainich-Flächen [schall-2025-exploratorien-waldinventuren]; Kronen liefert unter den freien Datensätzen nur ein österreichischer Fichtenversuch [kindermann-2018-fichten-einzelbaum].

## Datensätze

Selbst geöffnet und geprüft (Stand 2026-12-19). Lizenz „frei“ heißt: mit CC BY-SA 4.0 der Wissensbasis verträglich.

| Datensatz | Inhalt | Positionen im Bestand | Lizenz | Eignung |
|---|---|---|---|---|
| Bundeswaldinventur, Rohdaten über Web-API [thuenen-2026-bwi-rohdaten-api] | Deutschland, Probebäume der Winkelzählprobe ab 7 cm, 2002, 2012, 2017 (Unterstichprobe), 2022; Thüringen rund 16.000 bis 19.000 lebende Probebäume je Inventur | Polarkoordinaten zum Trakteck; Trakte nur auf 1 km genau | CC BY-SA 4.0, frei | Zuwachs, Nutzung, Mortalität (2012–2022 nach Ursache), Höhenzuwachs an Teilstichprobe; abstandsunabhängige Konkurrenz. Erste Wahl für Thüringen. |
| Biodiversitäts-Exploratorien, Waldinventuren [schall-2025-exploratorien-waldinventuren] | 150 Flächen à 1 ha, davon 50 im Hainich-Dün; Einzelbäume ab 7 cm mit Höhe, drei Inventuren (2008–2014, 2014–2018, 2020–2023); flächenweise Zuwachs, Nutzung, Mortalität, Einwuchs | x/y aller Bäume | CC BY 4.0, frei (Datenvereinbarung bestätigen; Mitautorschaft bei wesentlicher Nutzung in Fachartikeln anbieten) | Abstandsabhängige Konkurrenz, Mortalität, Einwuchs in Thüringer Buchenwäldern; Verknüpfung der 3. Inventur in mehreren Flächen ungeklärt. Zweite Säule. |
| Fichten-Standraumversuch Österreich [kindermann-2018-fichten-einzelbaum] | Fichte, Wiederholungsmessungen über Jahrzehnte bis 1997, Kronenradien, Ausfallgrund | x/y/z | CC0, frei | Kronen-, Konkurrenz- und Mortalitätsmodell Fichte |
| Buchen-Mortalität in Naturwäldern CH, NI, UA [huelsmann-2016-buchenmortalitaet-naturwald] | Buchen mit Wiederholungsmessung, Überleben | nicht geprüft | CC0 (Dryad), frei | Mortalitätsmodell Buche |
| EuMIXFOR Kiefer-Buche-Triplets [heym-2019-eumixfor-kiefer-buche] | 96 Flächen in Europa, Bohrkerne | nicht geprüft | CC0, frei | Mischungseffekt im Zuwachs; Dateien nicht geladen |
| Inventaire forestier Frankreich [ign-2025-ifn-rohdaten] | Sehr große Stichprobe, Zweitaufnahme nach 5 Jahren, Bohrkernzuwachs | nein; Punkte bis rund 700 m verschoben | Licence Ouverte 2.0 (Namensnennung) | Abstandsunabhängige Prüfung außerhalb Deutschlands |
| Uholka-Urwald [stillhard-2019-uholka-inventur] | 10 ha Buchenurwald, vier Aufnahmen 2000–2015, Höhe und Kronenansatz | x/y | ODbL – Vereinbarkeit ungeklärt | Fachlich stark, vorerst nicht nutzen |
| ICP Forests Level II [icp-forests-2026-datenzugang] | Intensiv-Monitoringflächen | – | nur auf Antrag, keine freie Lizenz | nicht nutzbar ohne Antrag |
| ITRDB Jahrringe [noaa-2026-itrdb] | Jahrringchronologien, im Thüringer Raum nur drei Fundorte | – | meist ohne Lizenzangabe | nur Klima-Zuwachs-Beziehung |

Nicht frei zugänglich waren: die Inventuren des Nationalparks Hainich in BExIS, die Einzelbaumdaten des FunDivEUROPE-Netzes und die Einzelbaum-Laserdaten der Exploratorien (jeweils nur mit Anmeldung bzw. auf Anfrage; zur Wiedervorlage vermerkt, nicht angefragt). Die Seite der offenen Höhendaten im Geoportal Thüringen war von hier durch eine Zugangssperre nicht lesbar; Laserdaten sind ohnehin nur für Gelände- und Kronenhöhen, nicht für Zuwachs brauchbar.

### Hainich-Daten der Exploratorien: erster Befund

Eigene Rechnung an den drei Einzelbaumdateien: 21.835, 28.699 und 29.847 Bäume auf den Hainich-Flächen, davon 16.072 bis 23.834 Buchen; von der 1. zur 2. Inventur lassen sich 20.289 Bäume (15.188 Buchen) über die Baumnummer verknüpfen, Median des Durchmesserzuwachses 2,6 mm/a. Von der 2. zur 3. Inventur gelingt das nur für 13.374 Bäume, weil mehrere Flächen neue Baumkennungen tragen [schall-2025-exploratorien-waldinventuren].

## Bundeswaldinventur: Befund für Thüringen

Rechenweg: Rohdaten der Länderkennung 16 über die Web-API geladen (Abruf 2026-12-19), Probebäume über Trakt, Trakteck und Baumnummer verknüpft, ausgewertet mit `werkzeuge/kalibrierung/bwi_zuwachs.py`. Probebäume ab 7 cm BHD stammen aus einer Winkelzählprobe mit Zählfaktor 4 [bmel-2021-aufnahmeanweisung-bwi2022, Abschn. 2.5.1 und 5.3.1]; jeder steht daher für 4 m²/ha Grundfläche, Anteile nach Baumzahl sind zugleich Anteile an der Grundfläche. Alle Zahlen dieses Abschnitts sind eigene Rechnung, Machbarkeitsprobe.

### Umfang

- Lebende Probebäume: 16.101 (2002), 19.458 (2012), 18.118 (2022); 2022 einschließlich ausgeschiedener Bäume 24.746 Datensätze, das Landes-Handout nennt 24.755 Probebäume [thuenen-2026-bwi-rohdaten-api; ffk-gotha-2024-bwi4-thueringen, S. 1].
- Alle Probebäume haben Azimut und Entfernung zum Trakteck (2022 Median 5,5 m, 95 % innerhalb 12,4 m); Höhen gibt es an rund 35 bis 40 % der Bäume, beide Höhen 2012 und 2022 an 1.470 Fichten, 1.044 Buchen, 837 Kiefern und 459 Eichen [thuenen-2026-bwi-rohdaten-api].

| Baumartengruppe | Wiederholt gemessen 2002–2012 | Wiederholt gemessen 2012–2022 |
|---|---|---|
| Fichte | 4.206 | 4.984 |
| Buche | 2.624 | 2.998 |
| Kiefer | 2.106 | 2.412 |
| Eiche | 860 | 1.062 |
| Andere Laubbäume hoher Lebensdauer | 774 | 1.028 |
| Andere Laubbäume niedriger Lebensdauer | 362 | 550 |
| Lärche | 370 | 435 |
| Douglasie | 30 | 61 |
| Tanne | 8 | 16 |

Thüringen allein reicht für Buche, Fichte, Kiefer und Eiche. Für Douglasie und Tanne sind es zu wenige; dafür müssten die Nachbarländer hinzugenommen werden (Hessen, Bayern, Sachsen, Sachsen-Anhalt; gleiche Abfrage mit anderer Länderkennung) – nicht geprüft.

### Zuwachs der überlebenden Bäume

Mittlerer jährlicher Durchmesserzuwachs in mm/a nach BHD am Periodenbeginn (in Klammern Grundflächenzuwachs in cm²/a je Baum):

| BHD-Klasse | Buche 2002–2012 | Buche 2012–2022 | Fichte 2002–2012 | Fichte 2012–2022 |
|---|---|---|---|---|
| 7–20 cm | 2,26 (6,3) | 2,38 (6,2) | 3,60 (9,9) | 3,04 (8,6) |
| 20–30 cm | 3,11 (13,5) | 3,12 (13,5) | 3,69 (16,4) | 3,42 (14,9) |
| 30–40 cm | 3,40 (20,0) | 3,18 (18,5) | 4,17 (24,8) | 3,73 (22,0) |
| 40–50 cm | 3,43 (25,3) | 3,26 (23,9) | 4,64 (34,3) | 4,09 (30,3) |
| 50–60 cm | 3,62 (32,5) | 3,30 (29,5) | 5,55 (50,1) | 4,25 (38,2) |
| ab 60 cm | 3,55 (41,1) | 3,26 (37,6) | 6,21 (68,2) | 4,35 (46,9) |
| alle | 3,24 (22,2) | 3,11 (21,3) | 4,09 (22,8) | 3,67 (21,7) |

Kiefer: 2,77 → 2,51 mm/a, Eiche 3,30 → 3,04 mm/a (alle BHD). Der relative Grundflächenzuwachs der Überlebenden (Zuwachs ÷ Grundfläche) sank bei Buche kaum (0,0208 → 0,0203 je Jahr), bei Fichte deutlich (0,0349 → 0,0275) [thuenen-2026-bwi-rohdaten-api; eigene Rechnung].

An der Unterstichprobe der Kohlenstoffinventur 2017 (dieselben Bäume 2012, 2017 und 2022 gemessen) wuchsen 643 Fichten 2012–2017 im Mittel 4,20 und 2017–2022 3,32 mm/a, 360 Buchen dagegen 2,98 und 3,32 mm/a (Standardfehler der Differenz 0,08 bzw. 0,09 mm/a) [thuenen-2026-bwi-rohdaten-api; eigene Rechnung].

### Abgang und Einwuchs

Anteil der Grundfläche der 2012 lebenden Probebäume, der bis 2022 ausschied:

| Baumartengruppe | genutzt | abgestorben | nicht auffindbar u. Ä. | überlebt |
|---|---|---|---|---|
| Fichte | 31,0 % | 4,7 % | 1,4 % | 60,5 % |
| Buche | 12,7 % | 2,8 % | 1,0 % | 81,5 % |
| Kiefer | 12,4 % | 4,8 % | 1,1 % | 79,8 % |
| Eiche | 6,7 % | 3,7 % | 0,2 % | 87,0 % |
| Andere Laubbäume hoher Lebensdauer | 11,4 % | 5,0 % | 0,7 % | 80,8 % |
| Andere Laubbäume niedriger Lebensdauer | 9,3 % | 13,5 % | 0,4 % | 71,2 % |
| Lärche | 19,1 % | 1,6 % | 0,2 % | 75,4 % |

Rest zu 100 %: Bäume ohne Gegenstück 2022 oder mit anderen Kennziffern. Nach Stammzahl gewichtet liegt der abgestorbene Anteil höher (Buche 4,8 %, Fichte 7,9 %), weil vor allem schwache Bäume absterben. Für 2002–2012 lassen sich Nutzung und Absterben nicht trennen: 2012 fehlten 20 % der Buchen-, 31 % der Fichten-, 27 % der Kiefern- und 17 % der Eichen-Grundfläche von 2002 [thuenen-2026-bwi-rohdaten-api; eigene Rechnung].

Einwuchs über die Kluppschwelle von 7 cm, genähert durch neue Probebäume mit BHD unter 10 cm am Periodenende: rund 5 Stämme/ha/a (2002–2012, 140 Bäume) und 8 Stämme/ha/a (2012–2022, 250 Bäume). Neue Probebäume ab 10 cm sind überwiegend Bäume, die durch Dickenwachstum in den Grenzkreis der Winkelzählprobe gewachsen sind, und zählen nicht als Einwuchs. Die Näherung ist grob [thuenen-2026-bwi-rohdaten-api; eigene Rechnung].

## Machbarkeitsprobe: Grundflächenzuwachsmodell

Eigene Rechnung, Machbarkeitsprobe, kein fertiges Modell. Modellform:

ln(ig) = b0 + b1·ln(BHD) + b2·BHD² + b3·BAL + b4·G + b5·submontan + b6·montan + b7·Periode 2012–2022

ig = Grundflächenzuwachs des Baumes in cm²/a, BHD in cm am Periodenbeginn, BAL = Grundfläche der stärkeren Bäume am Trakteck (4 m²/ha je stärkerem Probebaum), G = Grundfläche am Trakteck, Höhenstufen gegen planar/kollin. Kleinste Quadrate über Normalgleichungen, beide Perioden zusammen, nur Bäume mit positivem Zuwachs (ausgeschlossen: 63 Buchen, 179 Fichten mit Zuwachs ≤ 0).

| Kennzahl | Buche | Fichte |
|---|---|---|
| Beobachtungen (Traktecken) | 5.559 (786) | 9.011 (1.270) |
| b1 ln(BHD) | 1,373 ± 0,038 | 1,321 ± 0,038 |
| b2 BHD² | −0,000101 ± 0,000011 | −0,000086 ± 0,000018 |
| b3 BAL | −0,0170 ± 0,0011 | −0,0182 ± 0,0008 |
| b4 G | −0,0048 ± 0,0009 | −0,0089 ± 0,0007 |
| b5 submontan | −0,002 ± 0,029 | 0,073 ± 0,052 |
| b6 montan | −0,092 ± 0,037 | 0,077 ± 0,052 |
| b7 Periode 2012–2022 | −0,039 ± 0,019 | −0,122 ± 0,016 |
| R² log-Skala | 0,49 | 0,45 |
| Reststandardabweichung log | 0,70 | 0,73 |
| R² Originalskala | 0,38 | 0,41 |
| Mittlerer Fehler (RMSE) | 12,9 cm²/a bei Mittel 22,0 | 13,8 cm²/a bei Mittel 22,7 |

(± = Standardfehler unter Annahme unabhängiger Bäume; Bäume am selben Trakteck sind es nicht, die wahren Unsicherheiten sind größer. Rücktransformation mit Duan-Faktor 1,23 bzw. 1,24.) Kiefer und Eiche ließen sich ebenso anpassen (R² log 0,31 bzw. 0,50) [thuenen-2026-bwi-rohdaten-api; eigene Rechnung].

**Vergleich mit den NW-FVA-Ertragstafeln.** Das Probemodell wurde auf Modellbestände mit Stammzahl, Dg und Grundfläche der Tafel angewandt (15 Durchmesser um Dg, Variationskoeffizient 20 % angenommen) [albert-2024-ertragstafeln-datensatz]:

| Tafel | Alter 60 | Alter 80 | Alter 100 |
|---|---|---|---|
| Buche H100 32,5 m: Tafel / Modell (m²/ha/a) | 0,97 / 0,82 | 0,79 / 0,69 | 0,67 / 0,58 |
| Buche H100 28,5 m | 0,89 / 0,89 | 0,75 / 0,76 | 0,65 / 0,66 |
| Fichte H100 35 m | 1,11 / 1,12 | 0,91 / 0,97 | 0,79 / 0,84 |
| Fichte H100 31 m | 1,08 / 1,22 | 0,90 / 1,11 | 0,82 / 0,97 |

Das Modell trifft den Tafelzuwachs der Größenordnung nach. Weil es keine Standortgüte enthält, unterschätzt es gute und überschätzt schwächere Bonitäten; der Tafelwert schließt zudem den Zuwachs der ausscheidenden Bäume ein, das Modell nur Überlebende.

**Vergleich mit den BWI-Landeswerten.** Der laufende Vorratszuwachs sank in Thüringen von 2002–2012 auf 2012–2022 bei Buche auf das 0,66-Fache, bei Fichte auf das 0,87-Fache (eigene Rechnung aus [ffk-gotha-2024-bwi4-thueringen, S. 9]). Im Probemodell sinkt der Grundflächenzuwachs bei gleichem BHD und gleicher Konkurrenz bei Fichte auf das 0,89-Fache (95 %-Spanne 0,86–0,91), passend zum Landeswert; bei Buche nur auf das 0,96-Fache (0,93–1,00). Der starke Rückgang des Buchen-Landeswerts lässt sich an den überlebenden Bäumen also nicht ablesen. Mögliche Gründe, nicht geprüft: Zuwachs ausgeschiedener Bäume, Höhenzuwachs und Volumenfunktionen, Flächenbezug der Landeswerte, Auswahl vitaler Überlebender. Das ist offen.

## Streitpunkte

- **Buchen-Zuwachs seit 2012:** Die Landesauswertung nennt einen Rückgang um ein Drittel [ffk-gotha-2024-bwi4-thueringen, S. 9]; die überlebenden Probebuchen zeigen in den Rohdaten nur −4 % beim Durchmesser und an der Unterstichprobe 2017–2022 sogar mehr Zuwachs als 2012–2017 [thuenen-2026-bwi-rohdaten-api; eigene Rechnung]. Beide Aussagen messen Verschiedenes (Vorrat je ha gegenüber Durchmesser einzelner Überlebender); welche für die Simulation maßgeblich ist, hängt davon ab, ob der Kern Mortalität und Nutzung getrennt abbildet.

## Bedeutung für Waldbesitzer

Die Rohdaten der Bundeswaldinventur stehen frei zur Verfügung und zeigen für Thüringen, wie stark einzelne Bäume je nach Dicke und Konkurrenz wachsen. Für den eigenen Bestand ersetzen sie keine Inventur, weil die Trakte nicht verortet sind.

## Für die Simulation

- **Datengrundlage Zuwachs:** BWI-Rohdaten über `werkzeuge/kalibrierung/lade_bwi_api.py` beziehen; Lizenz CC BY-SA 4.0 ist mit der Wissensbasis verträglich, abgeleitete Parameter tragen die Namensnennung des Thünen-Instituts.
- **Grundflächenzuwachs:** Modellform wie in der Probe; vor dem Einsatz ergänzen um eine Standortgröße (Bonität aus Höhe und Alter der Teilstichprobe oder Wuchsbezirk), Klimagrößen je Periode, einen zufälligen Trakteck-Effekt und eine Prüfung an zurückgehaltenen Trakten. Die Koeffizienten `kal-reg-ig-*` dienen nur als Startwerte und Größenordnung.
- **Höhenzuwachs:** An gut 1.000 Buchen und 1.500 Fichten mit zwei Höhenmessungen kalibrierbar; noch nicht gerechnet.
- **Mortalität und Nutzung:** Für 2012–2022 nach Ursache trennbar (`kal-bwi-th-abgang-*`), als logistische Funktion von BHD, BAL und Art anpassbar. 2002–2012 nur als Gesamtabgang. Die Periode 2012–2022 enthält die Kalamitätsjahre; Fichten-Raten sind keine Normaljahreswerte.
- **Einwuchs:** Nur grob (`kal-bwi-th-einwuchs-*`); Verjüngung unter 7 cm liegt nur als Zählung in Größenklassen vor und ist in diesem Eintrag nicht ausgewertet.
- **Abstandsabhängige Konkurrenz:** Die Polarkoordinaten erlauben Abstände zwischen Probebäumen, aber nicht den vollständigen Bestand. Ein abstandsunabhängiges Modell (BAL, G) ist mit BWI-Daten sauber kalibrierbar; abstandsabhängige Indizes lassen sich an den kartierten Hainich-Flächen der Exploratorien anpassen [schall-2025-exploratorien-waldinventuren], Kronenmodelle bisher nur an Fichte [kindermann-2018-fichten-einzelbaum].
- **Nicht aus offenen BWI-Daten kalibrierbar:** Kronenbreite und Kronenansatz, exakte Standortdaten der Trakte, Verjüngungsdynamik einzelner Pflanzen.

## Offene Fragen

- Warum sinkt der Thüringer Buchen-Vorratszuwachs laut Landesauswertung deutlich stärker als der Durchmesserzuwachs der überlebenden Probebuchen?
- Nutzung und Absterben 2002–2012 trennen: Die ACCESS-Altdaten enthalten Periodentabellen, ließen sich hier aber nicht lesen; ihre Lizenz ist nicht angegeben.
- Exploratorien: Revision der 1. Inventur und neue Baumkennungen der 3. Inventur mit dem Datenhalter klären, dann Konkurrenzindizes und Mortalität im Hainich anpassen.
- Nachbarländer für Douglasie und Tanne hinzunehmen; Prüfung an zurückgehaltenen Trakten; Standort- und Klimagrößen ergänzen.
