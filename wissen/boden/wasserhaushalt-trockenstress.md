---
titel: Wasserhaushalt von Waldstandorten – Bodenwasserspeicher, Trockenstressmaße, Interzeption, Sickerung und Zuwachs
thema: boden
status: belegt
stand: 2026-12-26
geltung: Deutschland (BZE-II-Modellierung, Intensivmonitoring Nordwestdeutschland, Lysimeter Brandenburg); Thüringer Messnetz und Hainich im Detail
quellen: [wellbrock-2016-bze2-thuenen-report-43, ffk-gotha-2026-bodenfeuchte-august, ahrends-2013-interzeption-bestandesstruktur, loesch-2024-kiefernumbau-sickerwasser, natkhin-2022-tiefenversickerung-britz, klinck-2012-stoffaustraege-sickerwasser, weis-2023-standortsfaktor-wasserhaushalt-ffb224, weis-2022-wasserversorgung-klimawandel, albert-schmidt-2010-standort-leistung, kraemer-2010-hainich-bodenwasser, kohlhepp-2017-hainich-grundwasser, herbst-2014-bewirtschaftung-buche-egu, pohl-2026-duerre-2018-2022-jahrringe, brandl-2014-standortsindex-fichte-bayern, schadauer-1999-oberhoehenbonitaet-fichte, meissner-2012-soil-water-partitioning, walthert-2021-buche-stressschwellen, ilek-2015-humusauflage-wasserspeicher, seynave-2005-fichte-standortsindex-frankreich, berges-2005-traubeneiche-standortsindex, minasny-2018-humus-wasserkapazitaet, cisneros-vaca-2018-douglasie-interzeption, mueller-2009-britz-wasserhaushalt-baumarten, prietzel-bachmann-2011-douglasie-sickerwasser, tmuenf-2025-waldzustandsbericht-thueringen, niessner-2024-douglasie-bodenwasserschwelle, zolles-2025-fichte-bodenfeuchte-zuwachs, schwaerzel-2009-buche-fichte-tharandt, tmuen-2023-monitoringbericht-klimawandelfolgen]
---

# Wasserhaushalt von Waldstandorten

Wie viel Wasser ein Baum bekommt, hängt vom Niederschlag, von dem, was die Krone abfängt (Interzeption), vom Speicher des Bodens und von der Verdunstung ab. Der Boden selbst ist in `waldboeden-thueringen.md` beschrieben, die Wirkung von Exposition und Hangposition in `../waldbau/standort-aus-dem-relief.md`.

## Kurzfassung

- **Trockenstressmaße:** Gebräuchlich sind die relative Bodenwasserverfügbarkeit (REW, Schwelle 40 %) und die Transpirationsdifferenz (Median über 50 mm je 100 Tage gilt als mäßig trocken). An etwa 20 % der BZE-Punkte fiel die REW 1981–2010 in mindestens jedem zweiten Jahr unter 40 %, gehäuft unter anderem in Thüringen [wellbrock-2016-bze2-thuenen-report-43, S. I-368–370].
- **Was das Wachstum am besten erklärt:** Transpirationsbasierte Maße erklären 85–89 % der Varianz der maximalen Baumhöhe, die REW nur 59 % [weis-2023-standortsfaktor-wasserhaushalt-ffb224, Kap. 7, S. 85].
- **Interzeption:** Fichte fängt im Mittel 304 mm/a ab, Buche 188, Kiefer 167, Eiche 149 (Nordwestdeutschland, 937 mm Niederschlag) [ahrends-2013-interzeption-bestandesstruktur, Tab. 2]. Bei sonst gleichen Bedingungen liegt die Fichte etwa 48 mm über der Buche [ebenda, Tab. 6].
- **Sickerung:** Unter Buche versickert mehr als unter Nadelholz; gemessen 72 gegen 10 mm/a (Lysimeter Britz, Sand) [natkhin-2022-tiefenversickerung-britz, Tab. 1], modelliert 310 gegen 190 mm/a (Elze) [loesch-2024-kiefernumbau-sickerwasser, Tab. 1].
- **Hainich:** Im Laubmischwald 20–41 % Interzeption; im Sommer 2006 entzogen die Bäume 85–179 mm aus dem ganzen Profil [kraemer-2010-hainich-bodenwasser, Tab. 2.3, PDF-S. 67]. Im Austrocknungssommer 2009 nahm die Buche ihr Wasser vor allem aus 0,3–0,5 m, die Esche aus 0,5–0,7 m Tiefe; Rein- und Mischgruppen verbrauchten gleich viel (2,6–3,0 mm je Tag) [meissner-2012-soil-water-partitioning, Zusammenfassung, S. 3465; S. 3469].
- **Stressschwellen der Buche:** Ab etwa −0,2 MPa Bodenwasserpotenzial schrumpft der Stamm und das Wachstum stoppt; zwischen −0,2 und −0,8 MPa sinkt die Wasseraufnahme um 97 %; ab −0,8 MPa beginnen Embolie und vorzeitiger Laubfall, ab etwa −1,4 MPa Kronenabsterben (neun Schweizer Bestände, Dürre 2018) [walthert-2021-buche-stressschwellen, Abschnitte 3.3 und 4.1].

## Grundlagen

**Begriffe.**
- *REW (relative extractable water):* aktueller pflanzenverfügbarer Bodenwasservorrat in Prozent der nFK. Unter 40 % schließen Bäume nach Bréda & Granier (1996) ihre Spaltöffnungen zunehmend [wellbrock-2016-bze2-thuenen-report-43, S. I-370].
- *Transpirationsdifferenz:* potenzielle minus tatsächliche Transpiration, in mm je Vegetationszeit oder je 100 Tage. Über 50 mm je 100 Tage (Median) gilt nach Falk et al. (2008) als mäßig trocken und für Fichtenreinbestände ungeeignet [wellbrock-2016-bze2-thuenen-report-43, S. I-369].
- *T/Tp:* Verhältnis tatsächlicher zu potenzieller Transpiration; Phasen mit T/Tp unter 0,8 gelten im WHH-KW-Projekt als Trockenstress [weis-2023-standortsfaktor-wasserhaushalt-ffb224, Kap. 11].
- Das Thüringer Messnetz bewertet Bodenfeuchte in Prozent der nFK: nass über 100 %, normal 40–100 %, trocken 20–40 %, sehr trocken unter 20 % [ffk-gotha-2026-bodenfeuchte-august, S. 4].

**Modellierung für ganz Deutschland.** Für alle BZE-II-Punkte wurde der Wasserhaushalt 1981–2010 mit LWF-Brook90 für einen Standardbestand gerechnet [wellbrock-2016-bze2-thuenen-report-43, S. I-368–370]:
- Evapotranspiration in der Vegetationszeit an rund 85 % der Punkte 300–500 mm.
- Transpirationsdifferenz über 50 mm je 100 Tage an etwa 40 % der Punkte; in Südbrandenburg 70–100 mm, im Hochgebirge unter 5 mm.
- Sickerung meist 50–400 mm/a; an etwa 20 % der Punkte unter 100 mm/a, an 5 % keine. Sehr geringe Neubildung (unter 25 mm/a) vor allem in Brandenburg und Sachsen-Anhalt und kleinräumig in Ostthüringen.
- REW unter 40 % mindestens einmal an etwa 70 % der Punkte, in mindestens der Hälfte der Jahre an etwa 20 %, in drei Vierteln der Jahre an 10 %.

Bayern rechnet den Wasserhaushalt inzwischen flächendeckend mit LWF-Brook90 aus Klima, Hangneigung, Exposition und Bodeneinheit und bildet sieben Klassen nach T/Tp; dort wurde auf 57 % der Waldfläche die Klasse 1991–2020 trockener als 1961–1990 [weis-2022-wasserversorgung-klimawandel, S. 10].

### Trockenstresstage in Thüringen

Tage von April bis September mit weniger als 40 % der nFK an vier Punkten der Bodenzustandserhebung, in Klammern die mittlere Bodenfeuchte in % nFK. Eigene Auswertung der veröffentlichten Kurven; die 40-%-Linie ist dort als Grenze für Trockenstress eingezeichnet [tmuenf-2025-waldzustandsbericht-thueringen, Abb. 19, PDF-S. 27].

| Punkt | 2020 | 2022 | 2024 | 2025 |
|---|---|---|---|---|
| Illfeld | 5 (55) | 109 (42) | 0 (80) | 24 (54) |
| Steinach | 12 (57) | 95 (40) | 0 (84) | 53 (50) |
| Speicher Engerda | 102 (40) | 121 (32) | 23 (56) | 143 (32) |
| Gompertshausen | 129 (30) | 122 (27) | 29 (60) | 146 (19) |

Der Unterschied zwischen den Orten ist so groß wie der zwischen den Jahren: In Gompertshausen herrschte in drei der vier Jahre rund vier Monate lang Trockenstress, in Illfeld nur 2022.

**Lange Reihe im Juli (Ergänzung 26.12.2026).** An vier Thüringer Waldmessstellen wird der Bodenwasservorrat im Julimittel erfasst, am Possen seit 1999, am Steiger und im Holzland seit 2001, am Großen Eisenberg seit 2011. Am Possen (Buche) und am Steiger (Eiche) fällt er mit der Zeit, am Großen Eisenberg (Fichte) und im Holzland (Kiefer-Fichte) ist kein Trend gesichert. Aus der Grafik abgelesen (± 2 Prozentpunkte) lagen 2018 der Possen bei etwa 8, das Holzland bei 4, der Steiger bei 0 und der Große Eisenberg bei 43 % der nFK; 2020 waren es etwa 36, 9, 0 und 30 %. Der Bericht stuft unter 30 % als hohe, unter 20 % als sehr hohe bis extreme Trockenstressgefahr ein [tmuen-2023-monitoringbericht-klimawandelfolgen, S. 97].

Die klimatische Wasserbilanz (Niederschlag minus mögliche Verdunstung) lag im Landesmittel 1991–2020 bei +134 mm im Jahr, 2018 bei −278 mm. In den letzten zehn Jahren der Reihe (bis 2021) wuchs das Defizit im Frühling auf −57 und im Sommer auf −112 mm, gegenüber −24 und −77 mm im Mittel der ganzen Reihe [ebd., S. 40].

### Interzeption und Sickerung je Baumart

| Größe | Fichte | Buche | Kiefer | Eiche | Beleg |
|---|---|---|---|---|---|
| Interzeption, Mittel gemessener Jahreswerte | 304 mm | 188 mm | 167 mm | 149 mm | [ahrends-2013-interzeption-bestandesstruktur, Tab. 2] |
| Mehr-Interzeption gegenüber Buche bei gleichen Bedingungen | +47,8 mm | 0 | +18,3 (n. s.) | +10,4 (n. s.) | [ahrends-2013-interzeption-bestandesstruktur, Tab. 6] |
| Tiefensickerung Lysimeter Britz 2010–2021 (674 mm/a) | – | 72 mm | 10 mm | 260 mm (junge Eiche) | [natkhin-2022-tiefenversickerung-britz, Tab. 1] |

- Die Rohmittel von Ahrends et al. stammen aus unterschiedlich nassen Lagen; die Autoren warnen davor, sie direkt zu vergleichen [ahrends-2013-interzeption-bestandesstruktur, S. 43]. Stammabfluss ist nur bei Buche berücksichtigt.
- Elze (Sand, 645 mm/a, modelliert und kalibriert): Kiefer 90 Jahre Interzeption 29 %, Sickerung 190 mm; Buche 30 Jahre Interzeption 15 %, Sickerung 310 mm (+63 %). Kiefer mit Douglasie darunter versickert 9 % weniger als die reine Kiefer (Wibbese) [loesch-2024-kiefernumbau-sickerwasser, Tab. 1].
- Im Dürrejahr 2019 sickerte unter allen älteren Lysimeterbeständen in Britz nichts [natkhin-2022-tiefenversickerung-britz, Tab. 1].
- Douglasie: In einem 55-jährigen niederländischen Bestand lag die Interzeption bei 37–39 % [cisneros-vaca-2018-douglasie-interzeption, Abstract]. In Britz lag sie 1992–99 zwischen Buche (21 %) und Kiefer (40 %); gesickert sind unter Douglasie 41 mm/a, unter Buche 124 mm/a [mueller-2009-britz-wasserhaushalt-baumarten, S. 143]. In Bayern sickerte unter Douglasie an fünf von sechs Orten weniger als unter Fichte oder Kiefer [prietzel-bachmann-2011-douglasie-sickerwasser, S. 51]. Weitere Werte, Durchforstung, Kahlfläche und Jahreszeiten in `../wasser-landschaft/wasserhaushalt-nach-baumart-und-bestandesstruktur.md`.
- Buche auf Muschelkalk im Göttinger Wald (dem Hainich standörtlich ähnlich): Sickerwasser in 100 cm 1994–2009 zwischen 170 und 325 mm/a, im Mittel rund 235 mm/a (eigene Rechnung aus der Tabelle) [klinck-2012-stoffaustraege-sickerwasser, Tab. 11.1].
- Im Hainich lag die Interzeption im Laubmischwald bei 20–41 % [kraemer-2010-hainich-bodenwasser, Tab. 2.3]. Der ungenutzte Hainich verdunstete 549 mm/a, der bewirtschaftete Buchenwald Leinefelde 504 mm/a, vermutlich wegen höherer Interzeption im dichteren Kronendach des ungenutzten Bestands [herbst-2014-bewirtschaftung-buche-egu].
- Nach der Räumung der Fichtenfläche Großer Eisenberg (Juni 2026) stieg die gemessene Bodenfeuchte deutlich [ffk-gotha-2026-bodenfeuchte-august, S. 7].

### Zuwachs und Wasserverfügbarkeit

- **Jahrringe der BZE II:** Wasserkovariablen erklären 48 % (Eiche) bis 100 % (Fichte) der erklärten Varianz. Die Buche hängt am stärksten vom Bodenwasser ab, die Eiche von tieferen Schichten (30–90 cm), die Kiefer vom Niederschlag, die Tanne zeigt ein Temperatursignal [wellbrock-2016-bze2-thuenen-report-43, S. I-375–377].
- **Schwellen:** Kiefer in Brandenburg: Der Durchmesserzuwachs sinkt unter 60 % REW (0–50 cm) und stoppt unter 40 % [wellbrock-2016-bze2-thuenen-report-43, S. I-378]. Junge Eichen im Lysimeter: 3,5 mm Zuwachs ohne Trockenstress gegen 1,5 mm nach 75 Tagen unter 50 % REW [ebenda, Tab. I-10-8, S. I-380].
- **Douglasie:** Der Dickenzuwachs bleibt unter 22–30 % REW aus, der Saftfluss sinkt schon ab 40–50 % (vier deutsche Standorte, 2022) [niessner-2024-douglasie-bodenwasserschwelle, Tab. 4].
- **Fichte und Buche in der Dürre 2006 (Tharandter Wald):** Die Fichte senkte ihre Transpiration, sobald weniger als 40 % des nutzbaren Bodenwassers übrig waren; über 50 % war kein Einfluss erkennbar. Die Buche drosselte nicht und nahm Wasser aus tieferen Schichten [schwaerzel-2009-buche-fichte-tharandt, S. 2004]. In 27 Tagen verdunstete der Buchenbestand 89 mm, der Fichtenbestand 38 mm [ebenda, S. 2000, Tab. 4].
- **Fichte:** Feuchterer Boden fördert den Zuwachs während der ganzen Wuchszeit; eine Schwelle wurde nicht bestimmt [zolles-2025-fichte-bodenfeuchte-zuwachs].
- **Höhenwachstum:** Transpirationsbasierte Trockenstressmaße erklären 84,8–88,7 % der Varianz der maximalen Baumhöhe (131.907 Bäume), Klima- und Standortswasserbilanz 74,2 %, REW 58,8 %, Bodenwasserpotenzial 44,4 % [weis-2023-standortsfaktor-wasserhaushalt-ffb224, Kap. 7, S. 85].
- **nFK und Bonität:** Im Standort-Leistungs-Modell für ganz Deutschland steigt die Höhenbonität der Buche um etwa 0,5 m je 100 mm nFK (eigene Umrechnung des Koeffizienten); der Effekt ist klein gegenüber Temperatursumme und klimatischer Wasserbilanz [albert-schmidt-2010-standort-leistung, Tab. 3a, S. 72].
- **Dürre 2018–2022:** Jahrringdaten zeigen Zuwachseinbrüche von 21–42 % im Jahr 2019 und große Unterschiede zwischen nahe beieinander liegenden Flächen je nach Grundwasseranschluss (siehe `../waldbau/wachstumsmodelle-ertragstafeln.md`) [pohl-2026-duerre-2018-2022-jahrringe].
- **Harz (Sachsen-Anhalt):** Die mittlere Dauer der längsten Trockenstressphase der Fichte stieg von 3,4 Tagen (1961–1990) auf 16,7 Tage (2018–2020); auf den trockensten Standorten 2018–2020 dauerte sie bei Buche 73 und bei Eiche 71 Tage [weis-2023-standortsfaktor-wasserhaushalt-ffb224, Kap. 11, S. 146–148].

### Relief und Gründigkeit getrennt?

Der Relief-Eintrag konnte in der Thüringer Inventurauswertung Relief und Gründigkeit nicht trennen. Belegt ist dazu:
- Im Hainich ist die Bodenmächtigkeit nicht mit der Hangneigung korreliert [kohlhepp-2017-hainich-grundwasser, Kap. 4.2.2]. Beide Größen tragen dort also getrennte Information.
- Ein Modell, das beide Größen gleichzeitig mit Effektgrößen enthält, ist Schadauer (1999) für Fichte in Österreich; Brandl et al. (2014) fanden für Bayern, dass Reliefindizes modellierte Bodenwasserwerte übertreffen [schadauer-1999-oberhoehenbonitaet-fichte; brandl-2014-standortsindex-fichte-bayern]. Einzelheiten in `../waldbau/standort-aus-dem-relief.md`.
- Das deutschlandweite Standort-Leistungs-Modell enthält die nFK, aber kein Relief [albert-schmidt-2010-standort-leistung].
- Zwei französische Modelle führen Relief und Bodenwasser getrennt: bei der Fichte Wölbungsklasse und Gründigkeit nebeneinander [seynave-2005-fichte-standortsindex-frankreich, Tab. 2], bei der Traubeneiche Hanglage und nutzbare Feldkapazität (0–150 cm) nebeneinander; dort bleibt neben der Feldkapazität ein Hanglagen-Teileffekt von 3,9 m [berges-2005-traubeneiche-standortsindex, Tab. III].

## Zahlen

| Größe | Wert | Beleg |
|---|---|---|
| REW-Schwelle für Trockenstress | 40 % | [wellbrock-2016-bze2-thuenen-report-43, S. I-370] |
| Anteil BZE-Punkte mit REW < 40 % in ≥ 50 % der Jahre | etwa 20 % | [wellbrock-2016-bze2-thuenen-report-43, S. I-370] |
| Transpirationsdifferenz „mäßig trocken“ | > 50 mm/100 d | [wellbrock-2016-bze2-thuenen-report-43, S. I-369] |
| Sickerung an den meisten BZE-Punkten | 50–400 mm/a | [wellbrock-2016-bze2-thuenen-report-43, S. I-369–370] |
| Interzeption Fichte / Buche | 304 / 188 mm/a | [ahrends-2013-interzeption-bestandesstruktur, Tab. 2] |
| Tiefensickerung Buche / Kiefer (Lysimeter) | 72 / 10 mm/a | [natkhin-2022-tiefenversickerung-britz, Tab. 1] |
| Interzeption Hainich (Laubmischwald) | 20–41 % | [kraemer-2010-hainich-bodenwasser, Tab. 2.3] |
| Erklärte Höhenvarianz: Transpirationsmaße / REW | 85–89 / 59 % | [weis-2023-standortsfaktor-wasserhaushalt-ffb224, S. 85] |
| Bonitätseffekt nFK, Buche | ca. 0,5 m je 100 mm | [albert-schmidt-2010-standort-leistung, Tab. 3a] |
| Hauptaufnahmetiefe Buche / Esche (Hainich, August 2009) | 0,3–0,5 / 0,5–0,7 m | [meissner-2012-soil-water-partitioning, Zusammenfassung] |
| Bodenwasserpotenzial: Wachstumsstopp / Laubfall / Kronenabsterben, Altbuche | −0,2 / −0,8 / −1,4 MPa | [walthert-2021-buche-stressschwellen, Abschnitt 4.1] |
| Kapillare Wasserspeicherung der Streu je cm: Buche / Tanne / Fichte | 1,6 / 2,8 / 4,4 mm | [ilek-2015-humusauflage-wasserspeicher, S. 194] |
| Mehr nFK je 1 % mehr organischer Kohlenstoff im Mineralboden: Mittel / Sand / Lehm / Ton | 1,16 / 1,94 / 1,79 / 1,41 mm je 10 cm | [minasny-2018-humus-wasserkapazitaet, Tab. 2] |

## Streitpunkte

- **Interzeption der Kiefer:** 167 mm bzw. rund 18 % des Freilandniederschlags im nordwestdeutschen Mittel (eigene Umrechnung) [ahrends-2013-interzeption-bestandesstruktur, Tab. 2], 21–30 % in 90-jährigen Beständen auf Sand [loesch-2024-kiefernumbau-sickerwasser, Tab. 1]. Interzeption hängt stark von Niederschlag, Alter und Dichte ab; Prozentwerte sind nicht übertragbar.
- **Größe des Laubholzvorteils bei der Sickerung:** gemessen 72 gegen 10 mm/a in Britz, modelliert +63 % in Elze, im Solling nach eigener Rechnung rund 576 gegen 440 mm/a [natkhin-2022-tiefenversickerung-britz; loesch-2024-kiefernumbau-sickerwasser; klinck-2012-stoffaustraege-sickerwasser]. Die Richtung ist einheitlich, die Größe nicht.
- **Welches Trockenmaß?** REW ist einfach zu rechnen, erklärt das Wachstum aber schlechter als transpirationsbasierte Maße [weis-2023-standortsfaktor-wasserhaushalt-ffb224, S. 85].

## Bedeutung für Waldbesitzer

- Der Wasserspeicher des Bodens ist auf Kalk oft der knappste Faktor. Wer Nadelholz auf flachgründigem Kalk hat, hat das höchste Trockenrisiko.
- Laubholz lässt mehr Wasser in den Boden und ins Grundwasser als Fichte oder Kiefer; das zählt in trockenen Lagen auch für Quellen und Brunnen.
- Thüringen veröffentlicht monatliche Bodenfeuchteberichte der Messstationen [ffk-gotha-2026-bodenfeuchte-august]; die Station Hainich ist für den Spielausschnitt die nächste.

## Bedeutung für die Simulation

- Eine einfache jährliche Wasserbilanz je Standort genügt (Annahme): Niederschlag minus baumartabhängige Interzeption, Speicher bis nWSK, Entzug bis zur REW-Schwelle. Die Interzeptionswerte je Baumart liegen belegt vor.
- Als Trockenstressmaß eignet sich ein Transpirationsdefizit besser als die REW allein (belegt durch Weis et al. 2023); als einfache Ersatzgröße kann die Zahl der Tage unter 40 % REW dienen.
- Zuwachsschwellen sind für Kiefer (60/40 % REW) und junge Eiche belegt. Für die Altbuche liegen Schwellen als Bodenwasserpotenzial vor (Wachstumsstopp ab −0,2 MPa, Laubfall ab −0,8, Kronenabsterben ab −1,4 MPa) [walthert-2021-buche-stressschwellen, Abschnitt 4.1]; die Umrechnung in REW braucht die Wasserspannungskurve des Bodens (Annahme je Bodenart). Für die Fichte fehlen gemessene Schwellen.
- Mischbestände verteilen die Wasseraufnahme auf mehr Tiefen, sparen aber kein Wasser [meissner-2012-soil-water-partitioning, Zusammenfassung]; ein Mischungsbonus beim Wasserverbrauch ist nicht belegt.
- Die Humusauflage speichert unter Fichte je cm fast dreimal so viel Wasser wie unter Buche [ilek-2015-humusauflage-wasserspeicher, S. 194]. Wie viel das je Fläche ausmacht, hängt von der Auflagendicke ab (eigene Rechnung: 3 cm Fichtenstreu ≈ 13 mm, 3 cm Buchenstreu ≈ 5 mm).
- Humus im Mineralboden erhöht die nFK nur wenig: je Prozentpunkt organischer Kohlenstoff etwa 1,2–2 mm je 10 cm, über etwa 40 % Ton nicht mehr nachweisbar [minasny-2018-humus-wasserkapazitaet, Tab. 2, Abschnitt Diskussion]. Ein Humusaufbau durch Waldbau sollte die Wasserspeicherung im Modell daher nur langsam und schwach verändern; die Bodenart und die Gründigkeit bleiben die bestimmenden Größen.

## Offene Fragen

- Messreihen der Thüringer Messstationen in Tabellenform (Bodenwasser, Sickerung) sind frei nicht gefunden, nur Grafiken der Juliwerte 1999–2020; für vier BZE-Punkte liegen aus einer Grafik abgeleitete Trockenstresstage vor (siehe oben).
- Interzeption der Douglasie: Ein Jahreswert liegt nur aus den Niederlanden vor (37–39 %); in Deutschland gibt es nur den Vergleich in Britz (zwischen Buche und Kiefer). Ein absoluter deutscher Messwert fehlt weiterhin.
- Gemessene REW-Schwellen des Zuwachses für Fichte (für Douglasie 22–30 %; für die Transpiration der Fichte 40 % [schwaerzel-2009-buche-fichte-tharandt, S. 2004]); für Buche liegen Schwellen nur als Bodenwasserpotenzial vor.
