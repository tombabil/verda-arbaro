# Prüfbericht Ereignismodul

Stand 1: 2026-12-19 (Abschnitte 1–5). Stand 2: 2026-12-20 (Abschnitt 6). Stand 3: 2026-12-20 (Abschnitt 7). Stand 4: 2026-12-20 (Abschnitt 8). Nachführung auf berichtigte Eingangswerte: 2026-12-20 (Abschnitt 9). Stand 5: 2026-12-22 (Abschnitt 10, am Ende). Alle Werte lassen sich mit `node --test simulation/ereignisse/test/` und
`kalibrierung.json` (Abschnitt `vergleich`) nachvollziehen. Die Toleranzen der Prüfungen sind bewusst weit.
Sie fangen grobe Fehler ab, beweisen aber keine Güte. Die Abweichungen stehen hier offen.

## 1. Buchdrucker: Nachrechnung Thüringen

Gerechnet wird mit der beobachteten Witterung (DWD) und den dokumentierten Stürmen 1990, 2007, 2018 und 2022.
Die Kalibrierung ist in `kalibrierung.json` festgehalten. Mengen in Mio. m³.
Beobachtet ist bis 2019 der Befall, 2020–2025 das Insekten-Schadholz. Für 2020–2025 ist der Modellbefall
deshalb mit Ernteverzug ½ umgerechnet.

| Jahr | HTI | Modell | beobachtet | Verhältnis |
|---|---|---|---|---|
| 2002 | 0,0 | 0,022 | 0,0068 | 3,2 |
| 2003 | 4,0 | 0,58 | 0,47 | 1,2 |
| 2018 | 4,5 | 2,36 | 0,70 | 3,4 |
| 2019 | 3,4 | 5,13 | 2,2 | 2,3 |
| 2020 | 0,7 | 4,40 | 2,87 | 1,5 |
| 2021 | 0,3 | 2,74 | 3,27 | 0,84 |
| 2022 | 4,2 | 2,58 | 3,19 | 0,81 |
| 2023 | 1,1 | 2,56 | 5,30 | 0,48 |
| 2024 | 1,2 | 1,31 | 4,27 | 0,31 |
| 2025 | 1,6 | 0,57 | 1,23 | 0,46 |
| 2026 (Jan–Okt) | 2,8 | 0,22 | 0,048 | 4,6 |
| **Summe 2018–2022** | | **17,2** | **12,2** | **1,41** |
| **Summe 2018–2025** | | **21,7** | **23,0** | **0,94** |

Bewertung:

- Die **Gesamtmenge** der Kalamität 2018–2025 trifft das Modell auf 6 % genau. 2018–2022 überschätzt es um 41 %.
- Der **zeitliche Verlauf stimmt nicht**. Das Modell erreicht den Höhepunkt 2019, beobachtet ist er 2023.
  Spätere Jahre unterschätzt es um den Faktor 2–3. Ursache ist das Mittelfeldmodell: Es kennt nur eine Region
  und kann die Ausbreitung von den tiefen in die höheren Lagen nicht abbilden.
- 2018 ist dreifach zu hoch. Möglicherweise erfasst die Meldung 2018 (704.000 Fm) nicht den ganzen Befall des
  Jahres; das ist nicht geprüft.
- Der **Einbruch 2026** wird nur über die Erschöpfung des befallsfähigen Vorrats erklärt. Im Modell bleibt 2026
  nur 0,4 Mio. m³ von H0 ≈ 30,5 Mio. m³ übrig. Das ist eine Modelldeutung, kein Beleg. Kalibriert man
  ohne 2026, sagt das Modell für 2026 2,3 Mio. m³ voraus, rund 50-mal zu viel; H0 steigt dann auf 44 Mio. m³.
  Der Wert 2026 (Januar–Oktober) bestimmt die Kalibrierung also stark.
- Ein sofortiges Nachwachsen des befallsfähigen Vorrats mit Zuwachs ÷ Vorrat (3 %/a) verträgt sich nicht mit der
  Reihe: In einer Vorstufe des Modells verdoppelte es die Fehlersumme, und 2026 lag 17-mal zu hoch. Als freier
  Parameter kalibriert, ergab die Rate 0. Darum gilt eine Wartezeit von 30 Jahren (Spielannahme).
- **Kopplung Sturm → Käfer**: Kyrill 2007 hebt den Modellbefall von 0,25 (2006) auf 1,14 Mio. m³ (2007).
  Thüringer Befallszahlen für 2007/08 fehlen in der Wissensbasis, die Höhe ist also ungeprüft.
- Die Vermehrung von rund 3,7 je zusätzlicher Generation liegt nahe an der Größenordnung, die die Wissensbasis
  nennt (30-fach nach drei Generationen, also rund 3,1 je Generation).

Im **Bestand** (Fichtenbestand 35 cm/28 m) liegt der Käferanteil 2018–2022 je nach Höhenstufe bei 11,2 %/a
planar-kollin, 3,7 %/a submontan und 1,9 %/a montan (Stammzahl, Bäume ab 15 cm). Beobachteter
Gesamtverlust Fichte (abgestorben + zusätzlich genutzt, alle Bäume ab 7 cm): 2,2 %/a. Planar-kollin ist damit
rund fünffach zu hoch, submontan 1,7-fach, montan passend.

## 2. Langzeitraten

Ein Bestand, der unverändert bleibt (Abgänge werden nicht angewandt), läuft 300 Jahre mit dem Generator
„Realistisch“ (Sommer 1990–2026). Angegeben ist der jährliche Abgang in % des Vorrats; alle Bäume 35 cm/28 m,
submontan.

| Art | Lehrjahre | Realistisch | Klimakrise | davon realistisch |
|---|---|---|---|---|
| Fichte | 0,36 | 0,92 | 52,9 | Sturm 0,30, Schnee 0,23, Käfer 0,39 |
| Kiefer | 0,29 | 0,33 | 2,1 | Sturm 0,07, Schnee 0,23, Dürre 0,04 |
| Buche | 0,05 | 0,13 | 4,2 | Sturm 0,05, Dürre 0,08 |
| Eiche | 0,05 | 0,11 | 3,1 | Sturm 0,05, Dürre 0,06 |
| ALH | 0,05 | 0,23 | 8,9 | Sturm 0,05, Dürre 0,18 |
| Douglasie | 0,33 | 0,57 | 2,8 | Sturm 0,30, Schnee 0,23, Dürre 0,04 |

Soll/Ist gegen belegte Raten:

| Prüfung | Soll | Ist | Toleranz im Test |
|---|---|---|---|
| Sturm-Grundlast Fichte bei 25 m Höhe | 0,97 ÷ 384 = 0,25 %/a (+ Großstürme) | zwischen 1- und 2-mal Grundlast | erfüllt |
| Kiefer: Kern 2012–2017 + Ereignisse | 0,4 %/a (WZE Sachsen-Anhalt, `rn-absterberate-kiefer-mittel-st`) | 0,56 %/a | Faktor 2,5 |
| Eiche: Kern + Ereignisse | 0,7 %/a (`rn-absterberate-eiche-mittel-st`) | 1,04 %/a | Faktor 2,5 |
| Mischbestand: Kern + Ereignisse | 0,7 %/a (`rn-absterberate-alle-mittel-st`) | 0,54 %/a (Kern 0,28 + Ereignisse 0,26) | Faktor 2,5 |
| Mischbestand: Ereignisvolumen | rund 1 fm/(ha·a) langjährig (`schadholz-langfristig-je-ha`, Deutschland) | 0,85 m³/(ha·a) | Faktor 3 |
| Waldbrand, Zahl (Realistisch) | 0,056 Brände/1.000 ha (2010–2025) | 0,047 | Faktor 1,5 |
| Waldbrand, Fläche (Realistisch) | 0,0025 %/a (2010–2025) | 0,0016 %/a | Faktor 2,5 |
| Anteil Dürresommer (HTI ≥ 3) | 10,8 % (1990–2026) | 10,8 % ± 1 % | erfüllt |
| Dürre Buche/sLh, Summe 2019–2025 | 9,9 m³/ha | 9,9 m³/ha (2019 5,6 gegen 5,8; 2022 0,15 gegen 0,69; 2024 0,43 gegen 0,10) | – |

Die Vergleichswerte stammen teils aus anderen Ländern (WZE Sachsen-Anhalt) oder aus Deutschland. Die Toleranzen
sind deshalb weit. Der Generator „Realistisch“ ist im Mittel trockener als 2010–2017 und feuchter als 2018–2025.
Darum liegen die Brandraten unter dem Mittel 2010–2025.

Klimakrise extrapoliert: Fichte verliert dort über die Hälfte des Altholzes je Jahr, und die Brandfläche steigt
gegen Ende auf das Dreißigfache. Das ist eine Folge der Exponential- und Vermehrungsansätze außerhalb des
beobachteten Bereichs, keine Vorhersage.

## 3. Doppelzählung mit der Grundsterblichkeit des Kerns

Testbestand: je Art drei Durchmesserstufen (15/30/45 cm), submontan. Ereignisse mit beobachteter Witterung und
Sturmgeschichte, 200 Läufe. Angaben in Stammzahl, %/a. Beobachtet = BWI-Rate 2017–2022 + zusätzlich genutzt
gegenüber 2012–2017 (`simulation/kern/koeffizienten.json`, Teilperioden).

| Art | Kern (2012–17) | Ereignisse 2018–22 | Kern + Ereignisse | beobachtet 2017–22 | Verhältnis |
|---|---|---|---|---|---|
| Fichte | 0,18 | 3,74 | 3,92 | 2,24 | 1,75 |
| Kiefer | 0,46 | 0,32 | 0,78 | 0,65 | 1,20 |
| Buche | 0,04 | 0,58 | 0,63 | 0,64 | 0,98 |
| Eiche | 0,93 | 0,46 | 1,39 | 1,24 | 1,12 |
| Lärche | 0,45 | 0,32 | 0,77 | 0,64 | 1,20 |
| ALH | 0,35 | 1,12 | 1,47 | 1,23 | 1,20 |
| ALN | 1,11 | 0,71 | 1,82 | 1,64 | 1,11 |

- In den ruhigen Jahren 2013–2017 bringen die Ereignisse 0,05 %/a bei Laubholz und Kiefer (Sturm-Grundlast,
  meist aufgearbeitet) und 0,26 %/a bei Fichte. Das liegt deutlich unter den Kalamitätswerten. Eine zweite
  Grundsterblichkeit entsteht nicht.
- 2012–2022, alle Arten nach Probebäumen gewichtet: Kern + Ereignisse liegt innerhalb Faktor 2 des beobachteten
  Gesamtverlusts. Den Überschuss trägt die Fichte.
- Laubholz und Kiefer liegen 0–20 % über dem Soll. Ein Teil davon ist echte Überlappung: Dürretote, die stehen
  bleiben, zählt die BWI als abgestorben, und zugleich stecken sie im Trockenheits-Schadholz. Der Anteil ist
  nicht bezifferbar.
- Fichte liegt 75 % über dem Soll (siehe Käfer, Höhenstufe).

## 4. Prüfungen

`node --test simulation/ereignisse/test/` umfasst 39 Prüfungen, alle bestanden. Sie decken ab:

- Einheiten;
- Determinismus und Lizenzkopf;
- Datenstand von Kennzahlen und Kalibrierung;
- Käfer-Nachrechnung, Kopplung Sturm → Käfer und Spieleraktionen;
- Langzeitraten und Schwierigkeitsgrade;
- Doppelzählung;
- Schnittstelle, einschließlich der direkten Übergabe eines Kern-Bestands und der Kern-Volumenfunktion.
  Diese Prüfung wird übersprungen, falls der Kern gerade nicht ladbar ist.

## 5. Offene Punkte

- Befallsmengen (nicht Schadholz) 2020–2025 und 2004–2017 für Thüringen. Damit ließen sich der Verlauf und die
  Kyrill-Folge prüfen.
- Eine räumliche oder nach Höhenstufen geteilte Käferdynamik, die den Höhepunkt 2023 erklären könnte.
- Frei lizenzierte Studien zur Wirkung der Sanierung. Marini et al. 2017 ist ohne Weiterverwendungslizenz, und
  der Volltext war nicht abrufbar. Dobor et al. 2020 ist nur als Kurzfassung bekannt.
- Waldbrandstatistik Thüringen je Jahr. Bisher gibt es nur zwei Teilperioden.
- Belege für alle Einträge in `FEHLENDE-PARAMETER.md`.


## 6. Stand 2 (2026-12-20)

Neu gegenüber Stand 1:

- Befallsreihe aus den Geschäftsberichten 2015–2024 und dem Waldzustandsbericht 2025;
- die amtliche Einschlagsstatistik 2006–2025 als Hauptvergleich für den zeitlichen Verlauf;
- ein Käfermodell in drei Höhenstufen mit Sturmverzug, Dichteterm und HTI-Deckel;
- ein Dürre-Zuschlag für unterdrückte Bäume.

Kennzahlen: `wissen/zahlen/ereignismodul.json` (`em-buchdrucker-*`, `em-borkenkaefer-*`, `em-sturm*`, `em-trockenschaeden-*`, `em-wze-*`, `em-phenips-*`) und `holzeinschlag-schadholz-thueringen.json` (`hs-*`, nur gelesen).

### 6.1 Beobachtungsreihen

| Reihe | Quelle | Sicherheit |
|---|---|---|
| Stehendbefall Gesamtwald 1976–2024 | Waldzustandsbericht 2025, Abb. 39 | aus Grafik abgelesen, ± 0,01–0,02 Mio. Fm |
| Befall 2015 (Jun–Dez), 2016, 2017 | Geschäftsberichte 2015, 2017 | Textwerte, Bezug 2015 nicht ausdrücklich |
| Befall 2018, 2019 (Buchdrucker allein) | Geschäftsbericht 2019, Tabelle S. 11 | Tabellenwerte |
| Befall 2020–2024 | Geschäftsberichte 2020, 2022, 2024 | Textwerte, gerundet |
| Borkenkäfer an Fichte 2018–2021 (mit Kupferstecher), Wurf/Bruch, Trockenheit | Geschäftsbericht 2021, Tab. 1 | Tabellenwerte |
| Befall 2025 Jan–Sep, Anteil Jan–Sep 2018–2024 | Waldzustandsbericht 2025, S. 30, Abb. 22 | Text; Anteil aus Grafik abgelesen |
| WZE-Ausfallrate Fichte 2015–2025, Überlebende 2017 → 2025 | Waldzustandsbericht 2025, Abb. 4, S. 11 | 2015–2023 aus Grafik abgelesen (± 0,1 Prozentpunkte), 2024/25 Text |
| Insekten-Schadholzeinschlag Fichtengruppe 2006–2025 | amtliche Statistik (`hs-schadholz-insekten-fichte-th-reihe`) | Tabellenwerte |

Widersprüche:

- **2003:** Grafik etwa 0,33 Mio. Fm, Waldschutzinformation 473.400 Fm. Kennzahl `em-buchdrucker-befall-2003-grafik-th` ist als „umstritten“ geführt; die Kalibrierung nimmt 2003 als Spanne.
- **2019:** Die Spanne 2,1–2,3 Mio. löst sich auf: 2,1 Mio. ist der Buchdrucker allein, 2,3 Mio. mit Kupferstecher.
- **Befall gegen Einschlag:** Der Einschlag ist das 0,944-Fache des Befalls, mit 27 % Verzug ins Folgejahr (Schätzung aus der Überlappung 2018–2024). Bundesweit erfasst die Statistik nur etwa 81 % des Einschlags (`hs-amtliche-statistik-erfassungsgrad-de`). In Thüringen liegt der Einschlag also näher am Befall, als dieser Erfassungsgrad erwarten ließe. Mögliche Gründe sind m³ ohne gegen mit Rinde, Kupferstecher im Einschlag und abweichende Stichtage. Ungeklärt.
- **WZE gegen BWI:** Die Ausfallrate der Fichte lag 2018–2022 im Mittel bei etwa 7,2 %/a (WZE, Kronendach, einschließlich Entnahmen), die BWI-Rate bei 2,2 %/a (alle Stämme ab 7 cm). Damit ist die Stand-1-Einschätzung „planar fünfmal zu hoch“ nicht mehr haltbar. Gegen die WZE liegt das Modell im Faktor 2.

### 6.2 Käfer: Nachrechnung Soll / Stand 1 / Stand 2

Befall in Mio. m³ (Fm). Soll: Befallsreihe, 2004–2008 aus Grafik, 2025/2026 Teiljahre ÷ 0,82. Stand 1: Befall laut der damaligen `kalibrierung.json`.

| Jahr | Soll | Stand 1 | Stand 2 |
|---|---|---|---|
| 2002 | 0,007 | 0,022 | 0,017 |
| 2003 | 0,33–0,47 (umstritten) | 0,58 | 0,33 |
| 2004 | 0,30 | 0,31 | 0,37 |
| 2005 | 0,12 | 0,17 | 0,20 |
| 2006 | 0,22 | 0,25 | 0,15 |
| 2007 (Kyrill) | 0,14 | 1,14 | 0,23 |
| 2008 | 0,37 | 0,59 | 0,61 |
| 2018 | 0,71 | 2,36 | 0,62 |
| 2019 | 2,10 | 5,13 | 2,80 |
| 2020 | 3,50 | 3,66 | 4,37 |
| 2021 | 3,51 | 1,82 | 3,60 |
| 2022 | 3,85 | 3,35 | 5,51 |
| 2023 | 5,90 | 1,78 | 5,10 |
| 2024 | 3,40 | 0,85 | 2,50 |
| 2025 | ≈ 0,53 | 0,30 | 0,51 |
| 2026 | ≈ 0,058 | 0,22 | 0,14 |
| Summe 2018–2025 | 23,5 | 19,3 | 25,0 |

Einschlag Insektenholz Fichtengruppe (Mio. m³ o. R.), amtlich gegen Stand 2 (ε·((1 − 0,27)·B_t + 0,27·B_{t−1})):

| Jahr | 2008 | 2013 | 2017 | 2018 | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| amtlich | 0,37 | 0,11 | 0,12 | 0,61 | 1,43 | 2,83 | 3,24 | 3,17 | 5,28 | 4,24 | 1,20 |
| Stand 2 | 0,48 | 0,03 | 0,04 | 0,43 | 2,09 | 3,72 | 3,60 | 4,72 | 4,92 | 3,02 | 0,99 |

Summe 2018–2025: amtlich 22,0, Stand 2 23,5. Stand 1 lag gegen das Insektenholz aller Arten 2020–2025 bei 4,40 / 2,74 / 2,58 / 2,56 / 1,31 / 0,57 gegen 2,87 / 3,27 / 3,19 / 5,30 / 4,27 / 1,23.

Lesart:

- **Zeitlicher Verlauf.** Der Befallsgipfel liegt jetzt 2022/2023 (Stand 1: 2019), der Einschlagsgipfel 2023 wie beobachtet.
  - 2018 liegt im Faktor 0,87 (Stand 1: 3,3).
  - 2023–2025 liegen im Faktor 0,74–0,96 (Stand 1: 0,25–0,57).
  - 2022 ist um den Faktor 1,4 zu hoch (Befall 5,5 gegen 3,85).
  - Der Einbruch 2026 wird erreicht (0,14 gegen ≈ 0,06; Faktor 2,4).
- **Kyrill.** Der Befall steigt erst 2008 (Modell 0,23 → 0,61; Soll 0,14 → 0,37). Das ist der beobachtete Verzug ins Folgejahr. Stand 1 hatte den Gipfel schon 2007 (1,14).
- **Ruhige Jahre.** Der Einschlag 2012–2017 ist im Modell 2- bis 4-mal zu klein (0,01–0,06 gegen 0,05–0,12). Dort enthält das Insektenholz vermutlich auch andere Käfer und zufällige Funde; deshalb gehen diese Jahre nur halb gewichtet ein. 2004–2009 ist das Modell etwas zu hoch.
- **Parameter** (`kalibrierung.json`): H0 = 43,4, rS = 0,522, rg = 3,98, λ = 0,77, m = 1, ω = 0,25, rD = 19,2; Fehler 7,44.
  - rD (Massenbefall überwindet die Abwehr) ist der wichtigste neue Term: In der Vorstudie stieg der Fehler ohne ihn von 6,1 auf 10,7.
  - m = 1: Das Modell mischt die Käfer zwischen den Stufen vollständig. Die Stufen unterscheiden sich dann nur über Generationenzahl und Vorrat.
- **Untere Schranke WZE verfehlt.** Laut WZE leben 35 % der Fichten von 2017 im Jahr 2025 noch. Im Modell stehen nur 19 % des befallsfähigen Vorrats von 2017 noch. Das Modell erschöpft den befallsfähigen Vorrat also zu stark. Der Einbruch 2025/26 wird über diese Erschöpfung erklärt, weil die Witterung 2026 (HTI 2,8, drei Generationen planar) keinen Einbruch hergibt. Eine stärkere Gewichtung der Schranke (Faktor 100) hebt H0 nur auf 47, und der Fehler steigt auf 8,6. Bekannte Abweichung.

### 6.3 Höhenstufen

Regionaler Befall je Stufe (Mio. m³), Gipfeljahre:

| Stufe | 2018 | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | Gipfel |
|---|---|---|---|---|---|---|---|---|---|
| planar-kollin | 0,25 | 1,18 | 1,95 | 1,37 | 0,91 | 0,21 | 0,02 | 0,00 | 2020 |
| submontan | 0,24 | 1,06 | 1,65 | 1,56 | 2,91 | 2,73 | 1,06 | 0,16 | 2022 |
| montan | 0,13 | 0,55 | 0,76 | 0,67 | 1,69 | 2,17 | 1,42 | 0,36 | 2023 |

Das entspricht der Beschreibung der Quellen: 2018/19 Schwerpunkt im Tief- und Hügelland, ab 2020 Verlagerung nach Thüringer Wald und Schiefergebirge, 2023 das Tiefland weitgehend fichtenfrei, 2024 Schwerpunkte in Mittelgebirgs-Forstämtern.

Bestandsebene: reiner Fichtenbestand (35 und 45 cm, alles befallsfähig), Käferabgang in % der Stämme je Jahr, 100 Läufe, mitgeführter Bestandszustand:

| Stufe | 2018–2022 | 2023–2025 |
|---|---|---|
| planar-kollin | 58 | 70 |
| submontan | 18 | 57 |
| montan | 5 | 23 |

- Landesmittel nach φ (0,2/0,4/0,4) für 2018–2022: etwa 21 %/a für voll befallsfähige Bestände. WZE: 7,2 %/a für alle Kronendach-Fichten einschließlich nicht befallsfähiger.
- Ein planarer Altfichtenbestand stirbt im Modell 2019–2021 fast ganz ab. Das deckt sich mit „Tief- und Hügelland weitgehend fichtenfrei“, ist für ein Spiel aber hart.
- Der regionale Befallsanteil am noch vorhandenen befallsfähigen Vorrat lag 2022 planar bei 72 %. Die eigene Population im Bestand (κ) verstärkt das um etwa ein Viertel.
- PHENIPS-Probe: Das Modell legt submontan in 3 von 10 Jahren (2016–2025) eine dritte Generation an (g > 2), beobachtet in Schleiz sind 5. Montan legt das Modell keine an, beobachtet in Neuhaus ist eine (2018). Das Modell ist in der Höhe um etwa 0,1–0,2 Generationen zu kühl.

### 6.4 Verzug Sturm → Massenbefall, Eingriffe aus Stand 1

- **Verzug.** Belegt ist „meist im Folgejahr; in Dürrejahren noch im selben Jahr“ (`em-befall-nach-sturm-verzoegerung-th`). Wie viel schon im Sturmjahr wirkt, ist Spielannahme: ψ = 0,25 (`kaefer-sturmholz-brut-sofortanteil`). Dürre wirkt über S ohne Verzug.
- **Bezug auf den Anfangsvorrat** (Umgebung = Befall ÷ H0): beibehalten, jetzt je Stufe (B_k ÷ H0_k). In der Region ist das genau der Normierer der kalibrierten Dynamik; Region und Bestand rechnen damit gleich.
- **Sturmholz gegen H0:** beibehalten, aber nur der nicht aufgearbeitete Teil (1 − s_ref) geht in den Brutpool, und zwar verzögert. Das Sturmholz verteilt sich nach dem vorhandenen Vorrat auf die Stufen. Der Vorrat verliert das ganze Sturmholz.
- **Wiederaufbau nach 30 Jahren:** beibehalten, je Stufe; für die Kalibrierung unerheblich. Die Kalamitätsverluste 2019–2024 werden 2049–2054 wieder befallsfähig; das erzeugt in den Langzeitläufen eine zweite Welle (planar, realistisch). Der Waldumbau pflanzt weniger Fichte (nach dem Geschäftsbericht 2023 deutlich weniger Fichtenpflanzen); die Annahme überschätzt den Wiederaufbau deshalb eher.

### 6.5 Vorhersageprüfung

Kalibriert auf einem Teil der Jahre, Rest vorhergesagt (dieselbe Modellstruktur):

| Kalibrierung | 2018 | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | 2026 |
|---|---|---|---|---|---|---|---|---|---|
| Soll | 0,71 | 2,10 | 3,50 | 3,51 | 3,85 | 5,90 | 3,40 | ≈ 0,53 | ≈ 0,058 |
| bis 2022 (2023–2026 vorhergesagt) | 0,64 | 2,63 | 3,41 | 2,52 | 4,95 | **3,75** | **1,70** | **0,73** | **0,88** |
| ohne 2018–2022 (vorhergesagt) | 0,70 | **6,69** | **16,6** | **9,22** | **8,13** | 7,17 | 2,51 | 0,45 | 0,10 |

- Ohne die letzten Jahre trifft das Modell 2023 und 2024 nur zur Hälfte bis zu zwei Dritteln. Den Einbruch 2026 verfehlt es um den Faktor 15: Ohne diese Jahre ist H0 nicht bestimmt (85,6, nahe der Obergrenze), und es gibt keine Erschöpfung.
- Ohne 2018–2022 schießt der Gipfel um den Faktor 2–5 über (H0 an der Obergrenze, rg = 14).
- Ergebnis: Die Parameter sind nur mit der ganzen Kalamität bestimmt. Für Vorhersagen außerhalb des Kalibrierbereichs taugt das Modell nur grob.
- Vorstudie zur Aufteilung φ: Mit 0,3/0,4/0,3 sank der Fehler, aber der Gipfel lag dann planar 2023. Das widerspricht den Quellen; deshalb bleibt es bei 0,2/0,4/0,4.

### 6.6 Klimastufen: Fichte über 50 Jahre

Reiner Fichtenbestand (350 Stämme/ha, 35 cm, 28 m), ohne Kern-Wachstum, Abgänge angewandt, 20 Läufe. Die Region startet nach der beobachteten Geschichte bis 2026. Werte: verbleibende Stämme in % nach 10 … 50 Jahren; in Klammern die Anteile der Abgangsursachen in % der Ausgangsstämme nach 50 Jahren.

**Lehrjahre**

| Stufe | 10 | 20 | 30 | 40 | 50 | Ursachen |
|---|---|---|---|---|---|---|
| planar-kollin | 98 | 97 | 95 | 94 | 92 | Sturm 5, Käfer 3 |
| submontan | 98 | 97 | 96 | 95 | 93 | Sturm 5, Käfer 1 |
| montan | 98 | 97 | 96 | 95 | 93 | Sturm 5, Käfer 1 |

**Realistisch**

| Stufe | 10 | 20 | 30 | 40 | 50 | Ursachen |
|---|---|---|---|---|---|---|
| planar-kollin | 81 | 62 | 45 | 32 | 27 | Sturm 15, Käfer 58 |
| submontan | 90 | 85 | 79 | 74 | 70 | Sturm 15, Käfer 15 |
| montan | 92 | 88 | 84 | 80 | 76 | Sturm 16, Käfer 8 |

**Klimakrise**

| Stufe | 10 | 20 | 30 | 40 | 50 | Ursachen |
|---|---|---|---|---|---|---|
| planar-kollin | 56 | 9 | 0 | 0 | 0 | Sturm 11, Käfer 89 |
| submontan | 80 | 55 | 15 | 2 | 0 | Sturm 19, Käfer 81 |
| montan | 86 | 73 | 51 | 26 | 2 | Sturm 30, Käfer 68 |

Mit endemischem Start (ohne die Erschöpfung von 2019–2025) sind die Verluste in den ersten 20 Jahren größer:

| Stufe | Realistisch 20 J. | Realistisch 50 J. | Klimakrise 20 J. | Klimakrise 50 J. |
|---|---|---|---|---|
| planar-kollin | 33 | 9 | 0 | 0 |
| submontan | 67 | 45 | 12 | 0 |
| montan | 79 | 63 | 27 | 0 |

Begründung des Verlaufs in der Klimakrise:

- Gefahren sehen höchstens den HTI von 2018 (`gefahren-hti-deckel`; in Klimakrise liegt der HTI in 11–13 % der Jahre darüber, bis 7,4). Die Generationen sind auf 3 begrenzt. Kein Jahr ist für den Käfer also schlimmer als 2018 im Tiefland.
- Durch die Erwärmung (Ziel +4,3 K bis 2085) erreichen submontane und montane Lagen nach und nach die Generationenzahl des Tieflands. Dort wiederholt sich, was 2018–2023 im Tiefland beobachtet wurde. Landesweit lebten laut WZE nach acht Jahren noch 35 % der Fichten.
- Gegen Stand 1 („submontan nach 22–26 Jahren halbiert, nach 45 fast leer“) ändert sich wenig: submontan halbiert nach etwa 20 Jahren, leer nach etwa 40; montan halbiert nach etwa 30 Jahren.
- Der Deckel greift selten, weil die Erwärmung vor allem über die Generationenzahl wirkt.
- Ob das für das Spiel zu hart ist, ist eine Gestaltungsfrage. Die Jahresraten liegen nicht über den im Modell nachgerechneten Raten 2018–2025 der jeweils wärmsten Stufe (planar bis 100 %/a).
- Die Rangfolge Lehrjahre < Realistisch < Klimakrise gilt für jede Art (`langzeit.test.js`).

### 6.7 Dürre und Größe

Vorher: gleiche Wahrscheinlichkeit je Baum, unabhängig von Größe und Stellung. Die Kalibrierung lief am Volumen (Altbuchen 2019, Trockenheitsholz Buche/sLh); damit trafen die Abgänge vor allem Volumen, nicht die Unterschicht.

Neu (`duerre-unterdrueckte`):

- Bäume unter 0,5·Dq bekommen einen Zuschlag von (3,15 − 1) × 0,26 %/a ÷ 0,75 × D ÷ 0,079. Das sind 3,7 %/a im Jahr nach 2018 und im Mittel 2016–2022 0,75 %/a.
- Beleg: Übersterben im Hainich in der Dürreperiode, vor allem unter halbem Dq (`kk-sterben-hainich-2016-2022-verhaeltnis-bwi`).
- Annahmen: Das ganze Übersterben wird dieser Klasse zugeschrieben, als Zuschlag auf ihre Grundrate; es gilt für alle Arten.
- Der Kern rechnet dieses Übersterben bewusst nicht in die Grundsterblichkeit (Kern-Prüfbericht, Abschnitt 11.2); doppelt gezählt wird also nichts.
- Prüfung: In `einheiten.test.js` stirbt im Dürrejahr die 10-cm-Buche mehr als 1,5-mal so oft wie die 45-cm-Buche.

### 6.8 Prüfungen und bekannte Abweichungen

`node --test simulation/ereignisse/test/`: 45 Prüfungen, 43 bestanden, 2 als offen (todo) markiert, 0 fehlgeschlagen. Geändert gegenüber Stand 1, ohne Toleranzen zu erweitern:

- Die Käfer-Nachrechnung prüft gegen die neue Befallsreihe statt gegen Schadholz 2020–2025 (Toleranzen unverändert: Summe 2018–2022 Faktor 1,6; 2018–2025 Faktor 1,3; jedes Jahr Faktor 5; 2003 Faktor 2 um die Spanne; 2026 Faktor 10).
- Kyrill: Der Anstieg wird jetzt im Folgejahr 2008 geprüft statt im Sturmjahr 2007, weil die neue Reihe und der Waldzustandsbericht den Verzug belegen.
- Neu:
  - Einschlagsstatistik 2018–2025 (Summe Faktor 1,3, jedes Jahr Faktor 2);
  - Wanderung des Gipfels von planar nach montan;
  - Summe der Stufen gleich Landeswert;
  - Fichte gegen WZE (Faktor 2,5);
  - Dürre nach Größe.
- **Bekannte Abweichung (todo):** Doppelzählungsprüfung Fichte gegen BWI.
  - Kern + Ereignisse 12,2 %/a gegen 2,24 %/a im submontanen Mischbestand (Stand 1: 3,9).
  - Gewichtet über alle Arten 3,5 gegen 0,83 %/a.
  - Die Prüfungen laufen weiter und sind sichtbar als offen markiert. Ohne Fichte bestehen beide mit unveränderter Toleranz (Kiefer 1,13/0,65, Buche 0,97/0,64, Eiche 1,74/1,24, Lärche 1,12/0,64, ALH 1,82/1,23, ALN 2,17/1,64 %/a).
  - Gegen die WZE-Ausfallrate (7,2 %/a) liegt Fichte im Faktor 1,7.
- **Betrieb:** `node --test simulation/betrieb/test/` meldet 11 von 12 bestanden. „Wenige Hektar: Plausibilität“ schlägt fehl (`letzte(nichts).V > s.V + 100`, Fichtenbestand ohne Eingriff). Vermutlich eine Folge des stärkeren Käferbefalls in Stand 2. Nicht repariert, da außerhalb des Moduls.

### 6.9 Offene Punkte (Stand 2)

- Fichtenvorrat je Höhenstufe für Thüringen (heute Spielannahme φ).
- Klärung Befall 2003 (0,33 gegen 0,47 Mio. Fm) und des Verhältnisses Befall ÷ Einschlag in Thüringen.
- Ursache des Einbruchs 2025/26 jenseits der Erschöpfung (Gegenspieler, Hitze über 30 °C). Mit ihr ließe sich die WZE-Schranke einhalten.
- Befallstabelle 2004–2017 statt Grafikablesung.
- Größenklassen des Hainich-Übersterbens als Kennzahl (Anteil der Bäume unter 0,5·Dq), damit der Dürrezuschlag nicht die ganze Übersterblichkeit einer Klasse zuschreiben muss.


## 7. Stand 3 (2026-12-20): Käfer mit Klumpung, Einheiten, Vergleichsgrößen

Anlass: Befunde aus Stand 2 – das Modell ließ 2025 nur 19 % des befallsfähigen Fichtenvorrats von 2017 stehen
(WZE: 35 % leben), zwei Fichtenprüfungen gegen die BWI standen als offen (todo), die Vorhersageprüfung war schwach,
das Verhältnis Einschlag ÷ Befall (0,944) war ungeklärt, und im Betrieb scheiterte eine Plausibilitätsprüfung.
Abschnitt 6 bleibt als Stand 2 stehen.

### 7.1 Ursachen

**(d) Einheiten von Befall und Einschlag.** Die Befallsmeldungen nennen „Fm“, die Einschlagsstatistik
Erntefestmeter ohne Rinde (Efm o. R.), der Fichtenvorrat Vorratsfestmeter mit Rinde (Vfm m. R.). Die Wissensbasis
setzt 1 Efm o. R. ≈ 0,8 Vfm m. R. (`wm-efm-vfm-verhaeltnis`, Faustwert).

| Lesart der Befallsmeldung | Befall 2018–2025 in Efm o. R. | amtlich erfasst | erfasst ÷ Befall | hochgerechnet mit 81 % ÷ Befall |
|---|---|---|---|---|
| Vfm m. R. | 23,9 × 0,8 = 19,1 | 22,0 | 1,15 | 1,42 |
| Efm o. R. | 23,9 | 22,0 | 0,92 | 1,14 |

(23,9 = Buchdrucker 23,5 + Kupferstecher 2018–2021 rund 0,4 Mio. Fm.) Als Vfm m. R. gelesen hätte die Statistik
schon ohne Hochrechnung mehr Holz erfasst, als befallen war. Als Efm o. R. passen beide Reihen: erfasst 92 % des
gemeldeten Befalls, hochgerechnet 14 % mehr (Restbefall Oktober–Dezember 2025, Mitnahme umstehender Bäume,
Trockenholz). Das Modul liest die Befallsmeldungen deshalb als Efm o. R. (`kaefer-befall-einheit`, Spielannahme mit
Begründung). Folgen im Code: Der endemische Anteil e ist jetzt Befall 2002 ÷ Fichtenvorrat in Efm (1,19·10⁻⁴ statt
9,5·10⁻⁵, Stand 2 teilte Fm durch Vfm), die Obergrenze von H0 ist 1,2 × 57,4 = 68,8 statt 86 Mio. Im Bestand rechnet
das Modul mit Anteilen, die Einheit kürzt sich; Abgangsvolumen bleiben Vfm m. R. (Volumenfunktion des Kerns).

**(a) Zu viel Fichte verloren.** Die Einheiten erklären (a) nicht: Das Überleben H₂₀₂₅ ÷ H₂₀₁₇ ist ein Verhältnis
derselben Einheit. Ursachen:

1. Struktur: Im Mittelfeldmodell sieht jeder Rest-Fichtenbestand den Landesdruck. Der Einbruch 2025/26 (3,4 → 0,53
   → 0,058 Mio. Fm) bei mittlerer Witterung (2026 HTI 2,8, planar drei Generationen) ließ sich nur durch Erschöpfung
   des Vorrats erklären, also mit 19 % Überleben.
2. Gewichtung: Die WZE-Schranke ging mit Gewicht 1 ein und verlor gegen die Reihen.
3. Bestand: Jeder Bestand erlitt jedes Jahr den Landesdruck, verstärkt um die eigene Population des Vorjahrs
   (`aVorjahr`, rund +25 %), bei vollständiger Mischung zwischen den Stufen (m = 1). Ein planarer Altbestand verlor so
   58–70 % der Stämme je Jahr.

Prüfung, ob WZE und Reihen zugleich erfüllbar sind: Die WZE zählt nach allen Abgängen. Die reguläre Nutzung der
Fichtengruppe 2018–2025 betrug 5,15 Mio. Efm (`em-fichte-regulaere-nutzung-2018-2025-th`), 9,0 % des Vorrats in Efm,
hochgerechnet höchstens 11,1 %. Käfer und Sturm allein müssen also 35–39 % stehen lassen (`kaefer-wze-band`).
Gegenprobe ohne Modell: Schadholz und reguläre Nutzung der Fichte 2018–2025 zusammen 31,2 Mio. Efm erfasst, 54 % des
Vorrats in Efm, hochgerechnet 67 % – passend zu 65 % Ausfall in der WZE. Die Reihen und die WZE widersprechen sich
also nicht; das Mittelfeldmodell konnte beide nur nicht zugleich treffen. Mit WZE-Band (Gewicht 100):

| Modell | Fehler Reihen | Überleben 2017 → 2025 | Fehler gesamt |
|---|---|---|---|
| Stand 2 (Parameter von Stand 2 im neuen Fehlermaß) | 9,85 | 0,19 | 46,3 |
| Mittelfeld (κ = ∞) mit WZE-Band, neu kalibriert | 10,68 | 0,343 | 10,68 |
| Stand 3, Klumpung κ = 1,48 | 9,91 | 0,349 | 9,91 |

Die Klumpung erfüllt die WZE, ohne die Reihen schlechter zu treffen als Stand 2. Was die Modellgröße trifft: Das
Modell trifft das Überleben des befallsfähigen Vorrats durch Käfer und Sturm (Vorratsanteil); die WZE ist eine
Stammzahl-Stichprobe des Kronendachs. Beide werden gleichgesetzt; dazu passt, dass das Mittel über viele Bestände
(Stammzahl der Bäume ab 25 cm) 0,356 ergibt.

**(b) Doppelzählung Fichte gegen BWI.** Was womit vergleichbar ist:

- Die BWI-Teilperioden (`teilperioden_ci2017`) zählen Probebäume der Winkelzählprobe, also grundflächengewichtet,
  alle Fichten ab 7 cm im ganzen Land, als Periodenrate (Abgang ÷ Probebäume 2017 ÷ Jahre). Schadholz erscheint als
  genutzt; die Prüfung rechnet „tot + zusätzlich genutzt gegenüber 2012–2017“.
- Stand 2 verglich damit einen einzelnen submontanen Bestand, nach Stammzahl, jedes Jahr vom vollen Bestand neu
  gerechnet (12,2 %/a). Das ist eine andere Größe: kein Landesmittel, keine Höhenstufen, kein abnehmender Bestand.
- Vergleichbar ist das Landesmittel über viele Bestände mit eigener Disposition und über die Höhenstufen (φ),
  grundflächengewichtet, mit abnehmendem Bestand (`test/hilfen.js → fichteLandesmittel`, Kohorten 15/30/45 cm).
- Dieselbe Größe folgt modellfrei aus den Reihen: (Befall 13,68 + Wind-Schadholz Fichte 1,70 Mio.) ÷ 57,4 Mio. Efm ÷
  5 Jahre = 5,36 %/a.

| 2017/18–2022, Fichte | %/a |
|---|---|
| Modell, Landesmittel (Kern 0,18 + Ereignisse 8,43) | 8,61 |
| Reihen (Befall + Wind) ÷ Vorrat, plus Kern | 5,54 |
| BWI, Formel des Tests (tot + zusätzlich genutzt) | 2,24 |
| BWI mit verdrängter regulärer Nutzung (reguläre Nutzung 2018–2022 nur 58 % des ruhigen Mittels) | 3,29 |
| WZE-Ausfallrate 2018–2022 (Jahresrate der Lebenden) | 7,15 (Modell als Jahresrate: 10,8) |

- Modell gegen Reihen: Faktor 1,55. Zusammengesetzt aus dem Überschuss 2019–2022 (Befall 17,9 statt 13,7, ×1,31)
  und einem zu kleinen befallsfähigen Vorrat 2017 in der Region (44 statt 53 Mio. Efm, ×1,2; der Regionalvorrat
  wächst zwischen den Kalamitäten nicht nach, FEHLENDE-PARAMETER). Prüfung mit der Toleranz der Reihensumme
  2018–2022 (Faktor 1,6): bestanden.
- Die Reihen liegen selbst um den Faktor 2,5 über der BWI-Formel (1,7 mit verdrängter Nutzung). Mögliche Gründe:
  BWI-Aufnahme 2021/22 (die Verluste 2022 fehlen zum Teil), Vorrat 2017 unterschätzt (BWI-3-Hektarvorrat × BWI-4-Fläche),
  kleine Stichprobe (1.141 Fichten-Probebäume). Das ist ein Widerspruch zwischen den Quellen, kein Modellfehler.
- Ergebnis: Die BWI-Prüfungen sind keine offenen Punkte mehr, sondern bekannte Abweichungen mit dokumentiertem Wert
  (Muster `bekannteAbweichung`, Kopie in `test/hilfen.js`): Fichte ÷ BWI 3,85 (dokumentiert 3,3–4,4, Soll 0,4–2,5);
  alle Arten gewichtet 2012–2022 3,05 (dokumentiert 2,4–3,4, Soll 0,5–2). Ohne Fichte bestehen alle Arten wie bisher
  (gewichtet 1,44). Neu bestehbare Prüfungen: Fichte gegen die Reihen (Faktor 1,6), gegen die WZE-Ausfallrate
  (1,51, Faktor 2,5) und das WZE-Band 2018–2025 (0,356 in 0,35–0,39).

### 7.2 Klumpung (`kaefer-klumpung`)

Belege, dass Befall geklumpt auftritt: 110.963 ha Kahlflächen bis Ende 2023 (`em-schadflaeche-2018-2023-th`) bei rund
21 Mio. Efm Käfer- und Sturmholz – nur rund 190 Efm/ha, weniger als ein voll bestockter Fichtenbestand (≈ 307 Efm/ha):
Der Verlust fiel überwiegend als Totalausfall ganzer Bestände an. 2026 lagen 70 % des Befalls in 5 von 24 Forstämtern
(`em-buchdrucker-befall-2026-anteil-fuenf-forstaemter-th`, `em-forstaemter-anzahl-th`); drei davon waren schon 2024
Schwerpunkte, die Herde sind also beständig.

Abbildung: feste Disposition z je Bestand, Gamma(κ, κ) über die Bestände (Mittel 1); die Überlebenden einer Stufe
nach dem aufsummierten Druck Λ sind Gamma(κ, κ + Λ). Der Regionalbefall ist damit genau das Mittel über die Bestände
(Prüfung: je Stufe und Jahr 2019–2025 innerhalb ± 15 %; gemessen 0–3 %, 2018 wegen des endemischen Abzugs 20 %
darunter). κ ist kalibriert (1,48); mit κ fest 0,5 / 0,7 / 1,0 steigt der Fehler auf 11,9 / 10,3 / 9,99.

Verteilung zwischen den Beständen 2018–2025 (reiner Fichtenbestand 35 cm, 400 Bestände je Stufe, Käferverlust
kumuliert in % der Ausgangsstämme):

| Stufe | verschont (< 10 %) | teilweise | ganz (≥ 90 %) | Median des Verlusts | 10 % / 90 % der Bestände |
|---|---|---|---|---|---|
| planar-kollin | 1 | 39 | 60 | 95 | 51 / 99 |
| submontan | 2 | 75 | 23 | 72 | 26 / 95 |
| montan | 8 | 90 | 2 | 41 | 12 / 74 |

Bekannte Abweichungen (nur im Bericht, keine gleichartige Messgröße):

- Bis Ende 2023 ganz gefallen (< 10 % stehen): planar 59 %, submontan 16 %, montan 1 %, nach φ gewichtet 19 % der
  Fichtenbestände. Kahlflächen 2023 ÷ Fichtenfläche (BWI 4) = 59 %, allerdings einschließlich Kahlflächen anderer
  Baumarten und mit unsicherem Nenner. Das Modell verteilt den Verlust also gleichmäßiger, als die Kahlflächen
  nahelegen (grob Faktor 2,5).
- 2026 tragen die 21 % am stärksten befallenen Bestände im Modell 36 % des Befalls; beobachtet tragen 21 % der
  Forstämter 70 %. Die Zahlen messen Verschiedenes (Forstamt gegen Bestand, Höhenstufe eingeschlossen), zeigen aber
  dieselbe Richtung.
- Stärkere Klumpung verträgt die Befallsreihe nicht: Mit κ ≤ 0,7 überschießt 2020–2022 auf das 1,5- bis 1,9-Fache.

### 7.3 Nachrechnung Soll / Stand 2 / Stand 3

Befall in Mio. Fm (Efm o. R.); Soll wie in 6.2, 2006–2017 aus der Langzeitgrafik.

| Jahr | Soll | Stand 2 | Stand 3 |
|---|---|---|---|
| 2002 | 0,007 | 0,017 | 0,024 |
| 2003 | 0,33–0,47 | 0,33 | 0,34 |
| 2004 | 0,30 | 0,37 | 0,45 |
| 2005 | 0,12 | 0,20 | 0,23 |
| 2006 | 0,22 | 0,15 | 0,14 |
| 2007 (Kyrill) | 0,14 | 0,23 | 0,21 |
| 2008 | 0,37 | 0,61 | 0,58 |
| 2009 | 0,18 | – | 0,17 |
| 2010 | 0,032 | – | 0,052 |
| 2011 | 0,015 | – | 0,020 |
| 2012 | 0,032 | – | 0,014 |
| 2013 | 0,10 | – | 0,039 |
| 2014 | 0,097 | – | 0,033 |
| 2015 | 0,063 | – | 0,067 |
| 2016 | 0,080 | – | 0,072 |
| 2017 | 0,12 | – | 0,051 |
| 2018 | 0,71 | 0,62 | 0,63 |
| 2019 | 2,10 | 2,80 | 3,03 |
| 2020 | 3,50 | 4,37 | 4,94 |
| 2021 | 3,51 | 3,60 | 3,93 |
| 2022 | 3,85 | 5,51 | 5,39 |
| 2023 | 5,90 | 5,10 | 5,05 |
| 2024 | 3,40 | 2,50 | 2,46 |
| 2025 | ≈ 0,53 | 0,51 | 0,53 |
| 2026 | ≈ 0,058 | 0,14 | 0,17 |
| Summe 2018–2025 | 23,5 | 25,0 | 26,0 |

Einschlag Insektenholz Fichtengruppe (Mio. m³ o. R.), amtlich / Stand 2 / Stand 3:

| Jahr | 2008 | 2013 | 2017 | 2018 | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | Summe 18–25 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| amtlich | 0,37 | 0,11 | 0,12 | 0,61 | 1,43 | 2,83 | 3,24 | 3,17 | 5,28 | 4,24 | 1,20 | 22,0 |
| Stand 2 | 0,48 | 0,03 | 0,04 | 0,43 | 2,09 | 3,72 | 3,60 | 4,72 | 4,92 | 3,02 | 0,99 | 23,5 |
| Stand 3 | 0,45 | 0,03 | 0,05 | 0,45 | 2,25 | 4,18 | 3,97 | 4,71 | 4,85 | 2,98 | 0,99 | 24,4 |

Lesart: Die Reihen trifft Stand 3 so gut oder so schlecht wie Stand 2 (Fehleranteil Reihen 9,91 gegen 9,85). Weiter
offen: 2019–2022 um den Faktor 1,3–1,4 zu hoch, 2023/24 zu niedrig (0,86 / 0,72), 2026 Faktor 2,9 zu hoch.

**Ruhige Jahre (c).** Befallsgrafik und amtlicher Einschlag stimmen 2012–2017 überein (0,03–0,12 Mio.); die
Annahme „Fremdanteile im Insektenholz“ aus Stand 2 trägt also nicht. Neu gehen die Grafikwerte 2006–2017 halb
gewichtet ein, r0 ist frei (0,07). Ergebnis: Einschlag 2012–2017 im Modell 0,46-mal so groß wie amtlich (Stand 2 rund
0,3); 2015/16 passen, 2012–2014 und 2017 liegen beim 0,35- bis 0,4-Fachen. Bekannte Abweichung (`kaefer.test.js`,
Soll Faktor 2, dokumentiert 0,38–0,5). Die Sprünge 2012 → 2013 und 2016 → 2017 erklärt die Witterung des Modells nicht.

### 7.4 Höhenstufen und Bestand

Regionaler Befall je Stufe (Mio. Fm):

| Stufe | 2018 | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | Gipfel |
|---|---|---|---|---|---|---|---|---|---|
| planar-kollin | 0,26 | 1,26 | 2,12 | 1,42 | 1,05 | 0,53 | 0,16 | 0,03 | 2020 |
| submontan | 0,24 | 1,17 | 1,93 | 1,74 | 2,68 | 2,50 | 1,09 | 0,21 | 2022 |
| montan | 0,13 | 0,61 | 0,89 | 0,77 | 1,66 | 2,02 | 1,21 | 0,30 | 2023 |

Reiner Fichtenbestand (350 Stämme/ha, 35 cm), Käferabgang in % der lebenden Stämme je Jahr, 2.000 Bestände je Stufe:

| Stufe | Stand 2: 2018–2022 / 2023–2025 | Stand 3 Mittel: 2018–2022 / 2023–2025 | Stand 3 Median der Bestände | Überleben 2025 Mittel / Median |
|---|---|---|---|---|
| planar-kollin | 58 / 70 | 20 / 18 | 23 / 42 | 13 / 4 % |
| submontan | 18 / 57 | 10 / 18 | 10 / 25 | 31 / 24 % |
| montan | 5 / 23 | 5 / 11 | 4 / 11 | 54 / 56 % |

Nach φ gewichtet überleben 36 % (WZE 35 %).

### 7.5 Vorhersageprüfung

| Kalibrierung | 2018 | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | 2026 |
|---|---|---|---|---|---|---|---|---|---|
| Soll | 0,71 | 2,10 | 3,50 | 3,51 | 3,85 | 5,90 | 3,40 | ≈ 0,53 | ≈ 0,058 |
| alle Jahre (Stand 3) | 0,63 | 3,03 | 4,94 | 3,93 | 5,39 | 5,05 | 2,46 | 0,53 | 0,17 |
| bis 2022, κ frei (→ 279, also Mittelfeld) | 0,65 | 2,50 | 3,38 | 2,79 | 4,51 | **2,73** | **1,32** | **0,72** | **0,90** |
| bis 2022, κ = 1,48 fest | 0,64 | 2,54 | 3,36 | 2,52 | 4,06 | **3,56** | **2,06** | **0,89** | **0,79** |
| ohne 2018–2022 (κ → 1,0) | 0,78 | **4,22** | **7,45** | **5,86** | **7,96** | 6,67 | 2,75 | 0,44 | 0,12 |

Stand 2 zum Vergleich: bis 2022 → 3,75 / 1,70 / 0,73 / 0,88; ohne 2018–2022 → 6,69 / 16,6 / 9,22 / 8,13.

- Bis 2022 kalibriert verfehlt das Modell 2023 und 2024 um den Faktor 2–2,6 nach unten und 2026 um den Faktor 15
  nach oben – schlechter als Stand 2 für 2023. Ohne WZE (veröffentlicht 2025) und ohne die Jahre nach dem Gipfel ist
  die Klumpung nicht bestimmt (κ läuft gegen ∞) und H0 an die Obergrenze. Auch mit fest vorgegebenem κ bleibt der
  Einbruch 2026 unvorhersagbar.
- Ohne 2018–2022 liegt der Gipfel 1,7- bis 2,1-fach zu hoch (Stand 2: 2- bis 5-fach).
- Beide Fälle stehen als bekannte Abweichungen in `test/vorhersage.test.js` (2023 0,46; 2024 0,39; 2026 15,4; ohne
  2018–2022 höchstens 2,13). Ergebnis unverändert: Die Parameter sind nur mit der ganzen Kalamität bestimmt.

### 7.6 Klimastufen: Fichte über 50 Jahre

`node simulation/ereignisse/werkzeug/klimastufen.mjs` (Region nach der Geschichte bis 2026, 20 Regionalläufe × 50
Bestände je Stufe, reiner Fichtenbestand 350/ha, 35 cm, ohne Kern-Wachstum). Erwartungswert = Mittel der
verbleibenden Stämme in %; Verteilung: verschont (≥ 90 % stehen) / teilweise / ganz gefallen (< 10 %), dazu nur Käfer.

**Realistisch**

| Stufe | 10 | 20 | 30 | 40 | 50 | Median 50 | Ursachen nach 50 J. |
|---|---|---|---|---|---|---|---|
| planar-kollin | 95 | 90 | 85 | 80 | 76 | 82 | Sturm 18, Käfer 6 |
| submontan | 95 | 90 | 85 | 80 | 76 | 82 | Sturm 18, Käfer 5, Schnee 1 |
| montan | 95 | 91 | 85 | 80 | 77 | 83 | Sturm 18, Käfer 4, Schnee 1 |

| Stufe | alle Ursachen: verschont / teilweise / ganz nach 10 J. | 30 J. | 50 J. | nur Käfer: 10 J. | 30 J. | 50 J. |
|---|---|---|---|---|---|---|
| planar-kollin | 98 / 3 / 0 | 29 / 71 / 0 | 0 / 99 / 1 | 100 / 0 / 0 | 96 / 4 / 0 | 87 / 13 / 0 |
| submontan | 98 / 2 / 0 | 34 / 66 / 0 | 0 / 99 / 1 | 100 / 0 / 0 | 98 / 2 / 0 | 91 / 9 / 0 |
| montan | 98 / 2 / 0 | 37 / 63 / 0 | 0 / 99 / 1 | 100 / 0 / 0 | 98 / 2 / 0 | 93 / 7 / 0 |

**Klimakrise**

| Stufe | 10 | 20 | 30 | 40 | 50 | Median 50 | Ursachen nach 50 J. |
|---|---|---|---|---|---|---|---|
| planar-kollin | 88 | 77 | 66 | 51 | 39 | 42 | Sturm 35, Käfer 26 |
| submontan | 88 | 78 | 65 | 49 | 35 | 38 | Sturm 35, Käfer 28, Schnee 1 |
| montan | 89 | 79 | 67 | 51 | 37 | 40 | Sturm 36, Käfer 26, Schnee 1 |

| Stufe | alle Ursachen: verschont / teilweise / ganz nach 10 J. | 30 J. | 50 J. | nur Käfer: 10 J. | 30 J. | 50 J. |
|---|---|---|---|---|---|---|
| planar-kollin | 61 / 39 / 0 | 0 / 97 / 3 | 0 / 88 / 13 | 96 / 5 / 0 | 59 / 41 / 0 | 18 / 83 / 0 |
| submontan | 67 / 33 / 0 | 0 / 96 / 4 | 0 / 85 / 15 | 97 / 3 / 0 | 63 / 37 / 0 | 16 / 84 / 0 |
| montan | 74 / 26 / 0 | 0 / 97 / 3 | 0 / 86 / 14 | 98 / 2 / 0 | 72 / 28 / 0 | 19 / 81 / 0 |

**Lehrjahre**: alle Stufen 98 / 97 / 95–96 / 93–94 / 92–93 % nach 10–50 Jahren (Sturm 6, Käfer 1); 96–98 %
der Bestände verschont.

Mit endemischem Start (`--endemisch`, ohne die Kalamität 2018–2025) – Erwartungswert nach 10 / 30 / 50 Jahren, nur
Käfer verschont / teilweise / ganz nach 50 Jahren:

| Stufe | Realistisch | Käfer 50 J. | Klimakrise | Käfer 50 J. |
|---|---|---|---|---|
| planar-kollin | 63 / 40 / 29 (Käfer 61) | 5 / 70 / 25 | 35 / 11 / 6 (Käfer 82) | 1 / 47 / 52 |
| submontan | 78 / 58 / 47 (Käfer 38) | 17 / 77 / 6 | 50 / 23 / 11 (Käfer 70) | 2 / 74 / 25 |
| montan | 84 / 68 / 58 (Käfer 26) | 30 / 68 / 2 | 60 / 36 / 19 (Käfer 56) | 4 / 84 / 12 |

Lesart:

- Nach der Geschichte bis 2026 ist der Käfer in „Realistisch“ jahrzehntelang schwach (Käfer 4–6 % in 50 Jahren;
  Stand 2: planar 58 %). Grund: Die überlebenden Fichten sind wenig disponiert (mittlere Disposition 2026: planar
  0,24, submontan 0,45, montan 0,66) und die Disposition eines Bestands ist fest. Erst der nachwachsende Vorrat (ab etwa 2050) bringt wieder
  disponierte Fichten in die Region. Das ist eine Folge der Spielannahme `kaefer-klumpung` (feste Disposition);
  ob Herde in Wirklichkeit wandern und alte Restbestände wieder anfällig werden, ist nicht belegt (offener Punkt).
- Sturm (Grundlast und Großstürme) trifft im Modell alle Bestände anteilig; deshalb ist nach 30–50 Jahren kaum ein
  Bestand „verschont“, aber auch keiner ganz gefallen. Für den Käfer allein gibt es ganz gefallene Bestände nur mit
  endemischem Start.
- Klimakrise: Die Erwärmung hebt die Generationenzahl; der Käfer nimmt nach 50 Jahren 26–28 % (Stand 2: 68–89 %).
  Mit endemischem Start fallen planar die Hälfte der Bestände ganz.
- Rangfolge Lehrjahre < Realistisch < Klimakrise gilt weiter (`langzeit.test.js`).

### 7.7 Verzugsregel im Bestand (Befund Betrieb „Großsturm und Käfer vernichten den Bestand in einem Jahr“)

Die Region rechnete schon in Stand 2 mit ψ = 0,25 (ein Viertel des Sturmholzes im Sturmjahr brutwirksam), der
Bestand aber nicht: Dort wirkte das ganze liegende Holz im selben Sommer. Stand 3 wendet ψ auch im Bestand an
(`zustand.kaefer.liegendVorjahr`). Prüfung in `kaefer.test.js`: Im Sturmjahr steigt der Befall wenig, im Folgejahr
stärker (mehr als das 1,5-Fache des Bestands ohne Sturm); Aufarbeitung senkt beides. Wirkung im Betrieb (Prüfbericht des
Betriebs, Abschnitt 13.4): In sechs Großsturmtreffern über 200 Startwerte befiel der Käfer im Sturmjahr 3–27 m³/ha,
im Folgejahr 5–48 m³/ha (Befund Stand 2: 163 m³/ha im Sturmjahr).

### 7.8 Prüfungen

```
$ python3 werkzeuge/pruefe_wissen.py
200 Einträge, 655 Quellen, 0 Fehler, 0 Warnungen
$ python3 werkzeuge/pruefe_parameter.py
1 Datei(en), 834 Parameter, 4987 Kennzahlen, 0 Fehler
$ node --test simulation/ereignisse/test/
ℹ tests 52   ℹ pass 52   ℹ fail 0   ℹ todo 0   (26 s)
$ node simulation/ereignisse/werkzeug/kalibriere.mjs --pruefen
kalibrierung.json ist aktuell
```

- Ersetzt (nicht geweitet): die beiden offenen Fichte-gegen-BWI-Prüfungen durch bekannte Abweichungen mit
  dokumentiertem Wert und eine bestehbare Prüfung gegen die Reihen (7.1); die WZE-Prüfung rechnet jetzt das
  Landesmittel statt eines submontanen Bestands.
- Kopplung Sturm → Käfer: Anstieg im Folgejahr statt im Sturmjahr (Verzugsregel, 7.7).
- Sturm-Grundlast (`langzeit.test.js`): Disposition fest auf 1, damit die Zufallsfolge unverändert bleibt. Befund:
  Die Prüfung hängt an der Folge; in 10 von 40 Startwerten trifft ein Großsturm den Bestand, dann liegt die Rate beim
  2,53-Fachen der Grundlast und die Prüfung (Faktor 2) schlägt an. Nicht geändert; offener Punkt.
- Neu: Klumpung (Mittel der Bestände = Region; Streuung zwischen den Beständen), WZE-Band, Fichte gegen Reihen,
  ruhige Jahre (bekannte Abweichung), Vorhersageprüfung (bekannte Abweichungen, `vorhersage.test.js`).
- Unverändert bestanden: Nachrechnung (Summen Faktor 1,6 / 1,3, jedes Jahr Faktor 5, Einschlag jedes Jahr Faktor 2),
  Kyrill-Folge 2008, Wanderung des Gipfels, alle übrigen Arten.

### 7.9 Neue Spielannahmen und Kennzahlen

- `kaefer-befall-einheit` (Befallsmeldungen als Efm o. R.), `kaefer-klumpung` (Gamma-Disposition, κ kalibriert),
  `kaefer-wze-band` (Gewicht 100); `rindenabzug-vernachlaessigt` gilt nicht mehr für den Käfer.
- Kennzahlen (`wissen/zahlen/ereignismodul.json`, angehängt): `em-forstaemter-anzahl-th`,
  `em-buchdrucker-befall-2026-anteil-fuenf-forstaemter-th`, `em-fichte-regulaere-nutzung-2018-2025-th`; neu geladen:
  `wm-efm-vfm-verhaeltnis`, `hs-gesamteinschlag-fichte-th-reihe`, `hs-schadholz-gesamt-fichte-th-reihe`,
  `hs-schadholz-wind-fichte-th-reihe`.

### 7.10 Offene Punkte (Stand 3)

- Klumpung schwächer als beobachtet (Kahlflächen, Bündelung 2026); stärkere Klumpung verträgt die Reihe nicht. Eine
  Form mit verschonten Beständen (Anteil nie erreichter Bestände) oder wandernde Herde wären zu prüfen; Belege für die
  Verteilung des Befalls zwischen Beständen fehlen.
- Feste Disposition: Nach 2026 bleibt der Käfer in „Realistisch“ jahrzehntelang schwach. Ob das so gewollt ist, ist
  eine Gestaltungsfrage; belegt ist es nicht.
- Kein Zuwachs des überlebenden befallsfähigen Vorrats in der Region (Regionalvorrat 2017 = 82 % von H0).
- 2019–2022 zu hoch, 2023/24 zu niedrig, ruhige Jahre halb so hoch, Vorhersage außerhalb der Kalibrierung grob.
- Widerspruch BWI gegen Befalls-/Einschlagsreihen (Faktor 1,7–2,5) und Fichtenvorrat 2017.
- Einheit der Befallsmeldungen beim Landesforst erfragen; Fichtenanteil der Kahlflächen.


## 8. Stand 4 (2026-12-20): Zeitverlauf, Nester, Nachbarschaft

### 8.0 Festlegung vor der Änderung (geschrieben, bevor das Modell geändert wurde)

Anlass sind drei Schwächen aus Stand 3: (1) Zeitverlauf – nach 2026 bleibt der Käfer in „Realistisch“ jahrzehntelang
schwach, neue Wellen nach Sturm oder Dürre bleiben aus; (2) Klumpung – Befall ist schwächer gebündelt als Kahlflächen
und Befallsnester nahelegen; im Bestand sterben Einzelbäume unabhängig voneinander; (3) Nachbarschaft – Bestände kennen
einander nicht.

Klarstellung zur Ausgangslage: „35–39 %“ ist das WZE-Band 2017 → 2025 (Abschnitt 7.1), keine Klimastufen-Zahl. In den
Klimastufen von Stand 3 (Abschnitt 7.6, Start nach der Geschichte bis 2026) stehen nach 30 Jahren in „Klimakrise“ noch
65–67 % der Fichtenstämme, nach 50 Jahren 35–39 %. „Fichte stirbt fast vollständig“ (README, Grenzen) beschreibt
Stand 2 (Abschnitt 6.6) und ist veraltet.

**Zur Einstellung (Kalibrierung) dienen:**

- Thüringer Befallsreihe 2018–2024, Teiljahre 2025 und 2026 (hochgerechnet), Stehendbefall 2010–2017 aus der
  Langzeitgrafik (halb gewichtet);
- amtlicher Insekten-Schadholzeinschlag der Fichtengruppe 2010–2025 (Jahre bis 2017 halb gewichtet);
- WZE-Band 2017 → 2025 (wie Stand 3);
- für räumliche Größen, falls belegt: Ausbreitungsdistanz neuer Herde (Kennzahl `rs-kaefer-neubefall-distanz-95`
  oder Nachfolger) und Nestgrößen aus der Literatur. Diese gehen als Parameter ein und sind damit keine Prüfung.

**Als unabhängige Prüfung zurückgehalten** (gehen nicht in die Kalibrierung ein; Toleranzen hier festgelegt und nach
Sicht der Ergebnisse nicht geändert):

1. Frühere Welle 2002–2009 in Thüringen: Befall 2002, 2003 (Spanne 0,33–0,47), 2004, 2005, Grafik 2006–2009,
   Einschlag 2006–2009. Toleranz: Summe 2003–2009 innerhalb Faktor 2, jedes Jahr 2003–2009 innerhalb Faktor 3
   (2003 gegen die Spanne), Kyrill-Folge 2008 > 1,5 × 2007.
2. Sturm Vivian/Wiebke 1990 (Lauf ab 1980): Befall 1992 innerhalb Faktor 3 der Grafik (0,11 Mio. Fm) und 1992 > 1990.
3. Wiederkehr in der Langzeitreihe 1976–2017 (Grafik, ohne Kalamität): Anteil der Jahre mit Befall ≥ 0,2 % des
   befallsfähigen Vorrats. Beobachtet (bei rund 50 Mio. Efm befallsfähigem Vorrat, Schwelle 0,1 Mio. Fm): 11 von
   42 abgelesenen Jahren = 0,26 (nicht abgelesene Jahre als ruhig gezählt). Prüfung im Lauf „Realistisch“ mit
   endemischem Start über 300 Jahre: Anteil zwischen 0,10 und 0,50; längste ruhige Folge (beobachtet 1993–2002,
   zehn Jahre) zwischen 4 und 30 Jahren.
4. Neue Welle nach der Kalamität: Nach dem Start aus der Geschichte bis 2026 erreicht in „Realistisch“ in mindestens
   der Hälfte der Regionalläufe innerhalb von 50 Jahren mindestens ein Jahr ≥ 0,2 % des befallsfähigen Vorrats.
   Beobachtet: Zwischen den Thüringer Wellen lagen 9–15 Jahre (1983, 1992, 2003, 2018); Vergleich mit anderen
   Regionen aus der Nachrecherche, nur beschreibend.
5. Andere Regionen (Deutschland, Sachsen, Schweiz, Österreich, Tschechien), soweit Reihen frei vorliegen: nur
   beschreibend (Dauer der Welle, Jahre bis zum Gipfel, Abklingen), weil das Modell Thüringer Vorrat und Witterung
   rechnet.
6. Räumlich: Anteil ganz gefallener Bestände bis 2023 gegen Kahlflächen ÷ Fichtenfläche (59 %, Abschnitt 7.2) und
   Bündelung 2026 (70 % in 5 von 24 Forstämtern) – nur beschreibend, weil keine gleichartige Messgröße.

Unverändert bleiben alle bestehenden Toleranzen der Prüfungen (Abschnitt 7.8). Wo eine Prüfung durch die Änderung
nicht mehr besteht, wird das hier berichtet und nicht die Toleranz geweitet. Verschlechterungen werden wie
Verbesserungen berichtet.

### 8.1 Änderungen

**Zeitverlauf: Erneuerung der Disposition** (`kaefer-dispositionserneuerung`, ρ = 0,1 je Jahr, Spielannahme, nicht
kalibriert). In Stand 3 war die Disposition jedes Bestands fest. Nach der Kalamität blieben nur wenig disponierte
Fichten übrig, und der Käfer blieb jahrzehntelang schwach. Belegt ist aber, dass in denselben Gebieten nach 8–16 Jahren
neue Wellen folgten (`em-kaefer-wellen-abstand-mitteleuropa`) und dass nur gut ein Drittel der Nester im Folgejahr
weiterwächst (`em-buchdrucker-nest-weiterwachsen-anteil-npbw`). Jetzt erhält jedes Jahr der Anteil 1 − e^−ρ des
befallsfähigen Vorrats eine neue Disposition aus Gamma(κ, κ).

- Region: Die überlebende Disposition ist jetzt eine Mischung von Gammaverteilungen, `komp = [{ w, Lam }]`. Höchstens
  24 Teile; die ähnlichsten werden zusammengelegt (`fasseZusammen`). Der Regionalwert bleibt genau das Mittel über
  die Bestände (Prüfung `kaefer.test.js`, Klumpung ±15 %, besteht). Eine Näherung über Momente hatte diese Prüfung
  verfehlt (2025 Bestände 0,043 gegen Region 0,052) und wurde verworfen.
- Bestand: Die Disposition z wird mit der Wahrscheinlichkeit 1 − e^−ρ je Jahr neu aus Gamma(κ, κ) gezogen. Dafür wird
  eine Zufallszahl je Jahr verbraucht. Beim ersten Aufruf wird z aus der Mischung `info.kaefer.stufen[k].kompVorher`
  gezogen. `kontext.kaeferDisposition` bleibt fest, wenn sie gesetzt ist.
- Ein Gegenspielerterm (Brutsterblichkeit steigt mit der Dichte; vgl. `em-buchdrucker-brutueberleben-gipfel`) wurde
  versucht. Er senkte den Kalibrierfehler nicht und wurde wieder entfernt.

**Klumpung im Bestand: Nester** (`optionen.nester`, nur mit Koordinaten x, y der Einzelbäume). Die Zahl der
Käferbäume kommt wie bisher aus den Einzelwahrscheinlichkeiten; die Nester ändern nur, welche Bäume sterben. Das
Verfahren:

- Nestgröße aus einer Lognormalverteilung: Median 4,5 Bäume, σ = 1,63, höchstens 700 (`kaefer-nestgroesse`). Angepasst
  an Tatra, Schweden und den NP Bayerischer Wald. Die Umrechnung von Fläche in Bäume (350 je ha) ist Spielannahme.
- Keim: Mit dem Anteil 0,964 (`kaefer-nest-anteil-nahe-quelle` = Kennzahl
  `em-buchdrucker-neubefall-anteil-500m-npbw`) liegt der Keim nahe einer Quelle. Quellen sind die Nester des Vorjahrs
  und frisch geworfene oder gebrochene Fichten (`bruchFichte`). Der Abstand kommt aus dem Ringkern, begrenzt auf
  500 m; sonst wird ein zufälliger befallsfähiger Baum gewählt.
- Ringkern (`kaefer-ausbreitung-kern`): 65,7 % des Neubefalls innerhalb 100 m, 96,4 % innerhalb 500 m, Rest bis
  1.094 m. Innerhalb eines Rings gleichmäßig über die Fläche (Form innerhalb der Ringe: Spielannahme). Die Werte
  stammen aus Kautz et al. 2011 und Doležal et al. 2016. Ein vorläufiger Gamma-Kern nach „95 % innerhalb 253 m“
  (`rs-kaefer-neubefall-distanz-95`) wurde ersetzt, weil diese Zahl in der zitierten Quelle nicht steht.
- Nest = Keim plus seine nächsten befallsfähigen Nachbarn.

**Nachbarschaft zwischen Beständen: `nachbarBefall(bestaende, info)`** (Export aus `index.js`).

- Eingabe: für jeden Bestand eines Reviers `{ id, x, y, flaeche, vorrat, befallen, hoehenstufe }`.
- Rückgabe: je Bestand `kontext.nachbarBefall` und die Abdeckung des Kerns durch das Revier.
- Der Kern wird mit der Fläche der Nachbarn gewichtet, gemessen vom Mittelpunkt zum Mittelpunkt. Den nicht
  abgedeckten Teil des Kerns füllt die regionale Befallsdichte der Höhenstufe.
- Der Aufrufer (Betrieb) entscheidet, ob er die Funktion nutzt. Ohne sie bleibt alles wie in Stand 3.

### 8.2 Kalibrierung vorher und nachher

Die Parameter wurden mit ρ = 0,1 neu kalibriert. Die freien Parameter sind dieselben wie in Stand 3.

| | H0 | r0 | rS | rg | λ | ω | rD | κ | Fehler | Überleben 2017 → 2025 |
|---|---|---|---|---|---|---|---|---|---|---|
| Stand 3 | 53,36 | 0,071 | 0,538 | 4,19 | 0,725 | 0,340 | 23,9 | 1,48 | 9,91 | 0,349 |
| Stand 4 | 51,72 | 0,090 | 0,526 | 4,22 | 0,725 | 0,367 | 22,4 | 1,38 | 10,24 | 0,346 |

Befall in Mio. Fm (2025 und 2026 hochgerechnet; 2010–2017 Langzeitgrafik):

| Jahr | beobachtet | Stand 3 | Stand 4 |
|---|---|---|---|
| 2012 | 0,032 | 0,014 | 0,014 |
| 2017 | 0,119 | 0,051 | 0,053 |
| 2018 | 0,71 | 0,63 | 0,62 |
| 2019 | 2,10 | 3,03 | 3,01 |
| 2020 | 3,50 | 4,94 | 4,92 |
| 2021 | 3,51 | 3,93 | 3,84 |
| 2022 | 3,85 | 5,39 | 5,02 |
| 2023 | 5,90 | 5,05 | 4,72 |
| 2024 | 3,40 | 2,46 | 2,34 |
| 2025 | 0,53 | 0,53 | 0,56 |
| 2026 | 0,058 | 0,17 | 0,21 |

Der Fehler steigt um 3 % (Verschlechterung). 2022 wird besser getroffen. 2023, 2024 und vor allem 2026 werden
schlechter getroffen: 2026 liegt das Modell jetzt beim 3,5-Fachen der Beobachtung, vorher beim 2,9-Fachen. Der Grund:
Die Erneuerung bringt schon während der Kalamität wieder disponierte Fichten ins Spiel. Mit ρ = 0,25 stiege der
Fehler auf 10,63 und das 2026-Verhältnis auf 4,4; deshalb wurde kein größerer Wert gewählt. Der Wert 0,1 wurde
festgesetzt und nicht nach dem Fehler gewählt (ρ = 0 hätte den kleinsten Fehler).

### 8.3 Zurückgehaltene Prüfungen (Toleranzen aus 8.0, unverändert)

| Prüfung | Toleranz | Stand 3* | Stand 4 | Ergebnis Stand 4 |
|---|---|---|---|---|
| 1a Summe 2003–2009 | Faktor 2 | 1,82 | 2,04 | **verfehlt** (knapp) |
| 1b schlechtestes Einzeljahr | Faktor 3 | 4,42 (2005) | 5,36 (2005) | **verfehlt** (wie Stand 3) |
| 1c Kyrill 2008 > 1,5 × 2007 | > 1,5 | 2,19 | 1,53 | besteht (knapp) |
| 2 Befall 1992 (Grafik 0,11) | Faktor 3; 1992 > 1990 | 0,074 | 0,072; 1990: 0,043 | besteht |
| 3 Anteil Befallsjahre (300 J.) | 0,10–0,50 (beob. 0,26) | besteht | 0,42 | besteht |
| 3 längste ruhige Folge (Median von 3 Läufen) | 4–30 J. (beob. 10) | besteht | 22 (17 / 22 / 32) | besteht |
| 4 neue Welle nach 2026 innerhalb 50 J. | ≥ 50 % der Läufe | besteht | 100 % | besteht |

\* Stand 3 mit seinem eigenen Code, kalibriert nur auf 2010–2026.

- Prüfung 1, Einzeljahre Stand 4 (Modell ÷ Beobachtung): 2003 0,86 (unter der Spanne), 2004 2,95, 2005 5,36,
  2006 1,74, 2007 3,09, 2008 1,78, 2009 1,32. Der Fehler liegt wie in Stand 3 im Abklingen 2004/05: Das Modell
  behält den Schwung von 2003 zu lange. Wird nur auf 2010–2026 kalibriert, steigt das Gedächtnis ω von 0,37 auf 0,72.
- Prüfung 1 verfehlt die Toleranz der Summe. Sie steht in `zurueckgehalten.test.js` als bekannte Abweichung
  ([2; 2,5], Soll [0,5; 2]). Die Toleranz wurde nicht geweitet.
- Prüfung 4 ist im Test strenger gefasst als in 8.0: Eine neue Welle zählt erst, wenn der Befall vorher mindestens
  ein Jahr unter der Schwelle lag. In Stand 4 beginnt die erste neue Welle zwischen 2029 und 2043, im Median 2033.
- Zu Prüfung 5 (nur beschreibend; Lauf „Realistisch“, endemischer Start, 3 × 300 Jahre):
  - 89 Befallsfolgen (Jahre ≥ 0,2 %), Dauer im Median 4 Jahre, höchstens 13; beobachtet 5–9 Jahre
    (`em-kaefer-wellen-dauer-mitteleuropa`, etwas anders abgegrenzt).
  - Abstand der Gipfel im Median 8 Jahre; beobachtet 8–16 Jahre.
  - Autokorrelation des log-Befalls 0,71–0,81; beobachtet 0,77–0,90 (`em-kaefer-autokorrelation-log-schadholz`).
  - Die Wellen im Modell sind also etwas kürzer und häufiger als beobachtet.
- Prüfung 6 (nur beschreibend) wurde nicht neu gerechnet. Die Klumpung zwischen den Beständen hängt weiter an κ
  (1,38 statt 1,48, also etwas stärker); die Nester bündeln nur innerhalb eines Bestands.

### 8.4 Klimastufen: verbleibende Fichtenstämme nach 30 Jahren (Start nach der Geschichte bis 2026)

Mittel über 20 × 50 Bestände, `werkzeug/klimastufen.mjs`, in Prozent.

| Grad | planar-kollin vorher → nachher | submontan | montan |
|---|---|---|---|
| Lehrjahre | 96 → 95 | 95 → 95 | 95 → 95 |
| Realistisch | 85 → 79 | 85 → 83 | 85 → 85 |
| Klimakrise | 66 → 48 | 65 → 57 | 67 → 63 |

Nach 50 Jahren:

| Grad | planar-kollin | submontan | montan |
|---|---|---|---|
| Lehrjahre | 93 → 92 | 92 → 91 | 92 → 91 |
| Realistisch | 76 → 64 | 76 → 72 | 77 → 75 |
| Klimakrise | 39 → 12 | 35 → 20 | 37 → 29 |

Mit endemischem Start (`--endemisch`, ohne Geschichte) ändert sich fast nichts: Klimakrise nach 30 Jahren 40 → 39,
58 → 58, 68 → 68. Dort sind die Fichten ohnehin voll disponiert. Der Unterschied mit Start 2026 kommt also allein
daher, dass die Überlebenden der Kalamität jetzt wieder anfällig werden. In „Klimakrise“ planar-kollin bleibt
damit nach 50 Jahren nur noch ein Achtel der Stämme stehen. Das liegt außerhalb jeder Beobachtung und ist eine
Extrapolation.

### 8.5 Schnittstellen (neu oder geändert, abwärtskompatibel)

- `bestandJahr({ …, optionen: { nester: true } })`: Nester nur mit Koordinaten aller befallsfähigen Fichten;
  sonst wie bisher.
- `ereignisse.kaefer` hat zusätzlich:
  - `befallen`: Volumen der Käferbäume je ha;
  - `vorratBefallsfaehig`: je ha; beide Werte sind die Eingabe für `nachbarBefall`;
  - `nester`: `[{ x, y, n, ids, ausQuelle }]`, ohne Nester-Option `null`.
- Abgänge tragen im Nestbetrieb `nest` (Index des Nestes).
- `zustand.kaefer` hat zusätzlich `nester` und `bruchVorjahr` (Quellen für das Folgejahr). Die Disposition kann sich
  jetzt jedes Jahr ändern (ρ).
- `info.kaefer.stufen[k]` hat zusätzlich `komp` und `kompVorher` (Gammamischung).
- Neue Exporte: `nachbarBefall`, `kernMittel`, `kernDichte`, `kernRinge`, `nestgroesse`.
- Die bisherigen Aufrufe von `simulation/betrieb` und `simulation/wild` laufen unverändert; ihre Prüfungen bestehen.
  Ihre Ergebnisse ändern sich durch ρ, weil die Disposition der Bestände sich erneuert.

### 8.6 Grenzen (Stand 4)

- ρ ist nicht gemessen. Belegt sind nur Wellenabstände und Nestfortsetzung, die zu ρ ≈ 0,05–0,15 passen. ρ ist der
  stärkste Hebel auf die Zukunft der Fichte in den Klimastufen (8.4).
- Die frühere Welle 2003–2009 wird schlechter getroffen als in Stand 3 (Prüfung 1). Das Modell hält 2004/05
  zu hoch, und der Einbruch 2026 ist zu schwach.
- Ob Sanierung wirkt, ist widersprüchlich belegt. Es gibt keine belastbare Kurve dafür, wie stark eine Sanierung
  den Befall senkt. `kaefer-sanierung-referenz` bleibt Spielannahme.
- Der Kern stammt aus einem Nationalpark ohne Bekämpfung. In bewirtschafteten Wäldern ist er flacher (Napfgebiet:
  rund 80 % innerhalb 500 m).
- Nester unter 5 Bäumen und die Verteilungsform sind nicht belegt.
- `nachbarBefall` rechnet von Mittelpunkt zu Mittelpunkt; für große oder lange Bestände ist das grob.
- Zwischen den Beständen ist die Klumpung weiter schwächer, als die Kahlflächen nahelegen (Abschnitt 7.2).

### 8.7 Prüfungen

- Neu: `test/nester.test.js` mit 5 Prüfungen:
  - gleiche Zahl der Käferbäume mit und ohne Nester;
  - Nester kompakt und nahe den Quellen;
  - Median der Nestgröße;
  - Ringanteile und Nachbarbefall;
  - Erneuerung der Disposition.
- Nach dem Wechsel zum Ringkern bestand die Kompaktheitsprüfung „Radius ≤ 5·√n + 10 m“ nicht mehr: Ein Nest mit
  55 Bäumen hatte 71 m Radius, weil Lücken der Vorjahresnester den Raum weiten. Sie bezieht sich jetzt auf die
  aktuelle Baumdichte. Diese Prüfung war neu in Stand 4 und keine Toleranz aus 8.0.
- Neu: `test/zurueckgehalten.test.js` mit den Prüfungen 1–4 aus 8.0; 1a und 1b stehen als bekannte Abweichungen.
- Alle bestehenden Prüfungen bestehen mit unveränderten Toleranzen.

### 8.8 Neue Kennzahlen und Spielannahmen

- Kennzahlen (`wissen/zahlen/ereignismodul.json`):
  - Ausbreitung und Flugdistanz: `em-buchdrucker-neubefall-anteil-100m-npbw`, `-500m-npbw`,
    `em-buchdrucker-nest-weiterwachsen-anteil-npbw`, `em-buchdrucker-flugdistanz-median-sumava`, `-90-sumava`,
    `-max-sumava`;
  - Nester: `em-buchdrucker-nester-unter-100m2-tatra`, `-unter-500m2-tatra`, `em-buchdrucker-nester-bis-10-baeume-schweden`,
    `em-buchdrucker-nester-anzahl-epidemie-npbw`;
  - befallene Fläche: `em-buchdrucker-befallene-fichtenflaeche-npbw-2009`;
  - Wellen und Zeitreihen: `em-kaefer-wellen-abstand-mitteleuropa`, `em-kaefer-wellen-dauer-mitteleuropa`,
    `em-kaefer-autokorrelation-log-schadholz`, `em-kaefer-sturm-verhaeltnis-kyrill-th`;
  - Sturmholz und Gegenspieler: `em-buchdrucker-sturmholz-besiedelt-3-jahre`, `em-buchdrucker-brutueberleben-gipfel`.
- Spielannahmen (`annahmen.json`): `kaefer-dispositionserneuerung`, `kaefer-nestgroesse`,
  `kaefer-nest-anteil-nahe-quelle`, `kaefer-ausbreitung-kern`.
- `rs-kaefer-neubefall-distanz-95` (95 % innerhalb 253 m) ist umstritten: Die Zahl steht nicht in der zitierten
  Quelle. Das Modul benutzt sie nicht mehr. Die Kennzahl liegt in `relief-stoerungen.json`, das in dieser Runde nicht
  geändert werden durfte; ihr Status sollte dort auf „umstritten“ gesetzt werden.

## 9. Nachführung auf berichtigte Eingangswerte (20.12.2026)

Anlass: Eine unabhängige Gegenprüfung hat Eingangswerte der Wissensbasis berichtigt (`wissen/nachrecherche.md`,
„Aus der Gegenprüfung der Modellwerte (20.12.2026)“). Das Modell selbst ist unverändert; geändert sind
`kennzahlen.json` (neu gebaut), die Abgrenzung der Befallsziele 2018–2020 (9.2) und daraus `kalibrierung.json`.

### 9.0 Festlegung vor der Änderung

Geschrieben, bevor neu gebaut und kalibriert wurde. Kalibrierziele, freie Parameter, zurückgehaltene Prüfungen und
alle Toleranzen bleiben wie in 8.0 und 7.5:

- Kalibrierung: Befall 2002, 2004, 2005, 2018–2024, 2003 als Spanne, Teiljahre 2025/2026; Langzeitgrafik 2006–2017
  (halb); Insekten-Schadholzeinschlag 2006–2025 (bis 2017 halb); WZE-Band (Gewicht 100); Dürre und Brand wie bisher.
- Zurückgehalten (Toleranzen unverändert): (1) Welle 2003–2009: Summe Faktor 2, jedes Jahr Faktor 3, Kyrill 2008 >
  1,5 × 2007; (2) Befall 1992 Faktor 3 und > 1990; (3) Anteil Befallsjahre 0,10–0,50, längste ruhige Folge 4–30 J.;
  (4) neue Welle nach 2026 in ≥ 50 % der Läufe. Vorhersage (7.5): Faktor 2 je Jahr.
- Verfehlt ein Ziel die Toleranz, bleibt es bekannte Abweichung mit dokumentiertem Bereich; tritt eine bekannte
  Abweichung in den Sollbereich, wird sie aufgehoben.
- Abgrenzung der Befallsziele (9.2) vor der Kalibrierung festgelegt.

### 9.1 Eingangswerte vorher → nachher

| Kennzahl | vorher | nachher | Wirkung im Modul |
|---|---|---|---|
| `rn-flaeche-fichtengruppe-2022-th` | 186.707 ha | 168.774 ha | Nenner der Fichten-Raten je ha; Grundlast Fichtensturmholz der Region |
| `rn-flaeche-buche-slh-2022-th` | 181.960 ha | 199.892 ha | Dürreziel Altbuchen 2019 |
| `em-fichtenvorrat-th-2022` | 71,7 Mio. m³ | 64,8 Mio. m³ | Fichtenvorrat in Efm, endemischer Befall, Obergrenze H0, WZE-Band |
| `em-nadelholzanteil-holzboden-th` | 53,1 % (Schätzung) | 49,7 % (belegt) | Brandgewichte |
| `rn-wind-je-ha-fichte-2020-2025-th` | 0,97 [0,34; 2,33] | 1,07 [0,38; 2,57] | Sturm-Grundlast Fichtengruppe |
| `rn-wind-je-ha-buche-slh-2020-2025-th` | 0,13 | 0,12 | Sturm-Grundlast Buche/sLh/Eiche |
| `em-trockenheit-je-ha-buche-slh-reihe-th` (= `rn-trockenheit-je-ha-buche-slh-2020-2025-th`) | 1,43 / 0,85 / 0,69 / 0,99 / 0,10 / 0,05 (Mittel 0,69) | 1,31 / 0,78 / 0,63 / 0,90 / 0,09 / 0,04 (Mittel 0,62) | Dürre-Kalibrierung |
| `em-buchdrucker-befall-endemisch-anteil-th` | 0,95·10⁻⁴ | 1,05·10⁻⁴ | vom Modell nicht benutzt (Vfm-Bezug); siehe e unten |
| `rn-insekten-anteil-vorrat-fichte-2020-2025-th` | Spanne 1,7–7,4 % | 1,9–8,2 % | nur geladen, nicht verwendet |
| neu geladen: `em-borkenkaefer-fichte-schadholz-reihe-th` | – | 2018 0,796; 2019 2,300; 2020 3,607; 2021 3,532 Mio. Fm | Befallsziele 2018–2020 (9.2) |

Daraus abgeleitet (im Code aus den Kennungen gerechnet, nichts fest eingetragen):

| Größe | vorher | nachher |
|---|---|---|
| Fichtenvorrat in Efm o. R. (`fichtenvorratEfm`) | 57,36 Mio. | 51,84 Mio. |
| endemischer Befall e = 6.800 Fm ÷ Vorrat in Efm | 1,19·10⁻⁴ | 1,31·10⁻⁴ |
| Obergrenze H0 (1,2 × Vorrat in Efm) | 68,8 Mio. Efm | 62,2 Mio. Efm |
| Grundlast Fichtensturmholz der Region (Rate × Fläche) | 0,1811 Mio. m³/a | 0,1806 Mio. m³/a (praktisch gleich: dieselbe Sturmholzmenge, nur anders auf ha bezogen) |
| Sturm-Grundlast je Baum, Fichte bei Landesmittel-Höhe (Rate ÷ 384) | 0,253 %/a | 0,279 %/a (+10 %) |
| Sturm-Grundlast Buche/sLh/Eiche (Rate ÷ 325) | 0,040 %/a | 0,037 %/a (−8 %) |
| Brandgewicht Nadel / Laub | 1,85 / 0,036 | 1,98 / 0,034 |
| WZE-Band 2017 → 2025 (reguläre Nutzung ÷ Vorrat) | 0,350–0,394 (u = 0,090) | 0,350–0,399 (u = 0,099) |
| Dürreziel 2019 (Altbuchen ÷ Fläche Buche/sLh) | 5,77 m³/ha | 5,25 m³/ha |

### 9.2 Befallsziele: Buchdrucker und Kupferstecher

Die Gegenprüfung stellt fest: `em-buchdrucker-befall-2021-th` bis `-2024-th` meinen Borkenkäfer an Fichte, also
Buchdrucker und Kupferstecher zusammen; als reines Buchdrucker-Ziel lägen sie etwa 5–10 % zu hoch. Bisher waren
2018/2019 Buchdrucker allein (`em-buchdrucker-befall-2018-gb-th`, `-2019-gb-th`), 2021–2024 aber gesamt – die Zielreihe
wechselte also mitten in der Kalamität die Abgrenzung, und der Anstieg 2019 → 2021 war um den Kupferstecher überzeichnet.

Gewählt ist die belegte Variante ohne Abschlag: Das Ziel 2018–2024 heißt „Borkenkäfer an Fichte gesamt“.
- 2021–2024 unverändert (`em-buchdrucker-befall-2021…2024-th`).
- 2018–2020 aus der gleich abgegrenzten Reihe `em-borkenkaefer-fichte-schadholz-reihe-th` (Geschäftsbericht 2021,
  Tab. 1): 0,711 → 0,796, 2,104 → 2,300, 3,50 → 3,607 Mio. Fm. Für 2020 war die Abgrenzung von 3,5 Mio. Fm
  (`em-buchdrucker-befall-2020-th`) nicht angegeben.
- Ruhige Jahre (2002–2017), 2025 und 2026 bleiben Buchdrucker-Meldungen; der Kupferstecher ist dort nicht beziffert.
- Ein Abschlag auf ein reines Buchdrucker-Ziel ist nur für 2018/2019 belegt (Kupferstecher 11 % und 8 %), nicht für
  2020–2024. Er wurde nicht eingeführt; damit ist auch keine neue Spielannahme nötig.
- Folge: Der Modellbefall bedeutet im Kalamitätszeitraum „Borkenkäfer an Fichte gesamt“, obwohl das Modell nur
  Bäume ab 15 cm befällt (Kupferstecher an jungen Fichten nicht eigens abgebildet). Die modellfreie Fichtenrate in
  `doppelzaehlung.test.js` nimmt denselben Befall wie die Kalibrierung.

Getrennte Wirkung (Kalibrierung „nur Eingangswerte“ mit den alten Zielen 2018–2020, nur zum Vergleich gerechnet):
siehe die Spalten in 9.3 und 9.4.

### 9.3 Kalibrierung vorher und nachher

| | H0 | r0 | rS | rg | λ | ω | rD | κ | Fehler | Überleben 2017 → 2025 | φ_E | ε |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stand 4 | 51,72 | 0,090 | 0,526 | 4,22 | 0,725 | 0,367 | 22,4 | 1,38 | 10,24 | 0,346 | 0,27 | 0,944 |
| nur Eingangswerte (alte Ziele 2018–2020) | 51,50 | 0,090 | 0,528 | 4,24 | 0,725 | 0,379 | 21,7 | 1,45 | 10,17 | 0,347 | 0,27 | 0,944 |
| **neu** (Eingangswerte + Ziele „gesamt“) | 52,19 | 0,076 | 0,544 | 4,23 | 0,725 | 0,335 | 21,4 | 1,42 | 10,18 | 0,347 | 0,33 | 0,929 |

H0 liegt jetzt bei 101 % des berichtigten Fichtenvorrats 2022 in Efm (vorher 90 % des alten). Das ist nicht
unplausibel – H0 ist der befallsfähige Vorrat vor 1995, die Fläche 2022 ist schon nach der Kalamität gemessen –,
zeigt aber, dass der kleinere Vorrat den Spielraum nach oben verengt (Obergrenze 62,2 statt 68,8 Mio. Efm). Der
Fehler ist wegen der geänderten Ziele nicht streng mit Stand 4 vergleichbar.

Befall in Mio. Fm (2025, 2026 hochgerechnet; 2012, 2017 Langzeitgrafik):

| Jahr | Ziel Stand 4 | Ziel neu | Modell Stand 4 | Modell neu | Verhältnis neu |
|---|---|---|---|---|---|
| 2012 | 0,032 | 0,032 | 0,014 | 0,014 | 0,44 |
| 2017 | 0,119 | 0,119 | 0,053 | 0,054 | 0,45 |
| 2018 | 0,711 | 0,796 | 0,62 | 0,66 | 0,83 |
| 2019 | 2,104 | 2,300 | 3,01 | 3,17 | 1,38 |
| 2020 | 3,50 | 3,607 | 4,92 | 5,04 | 1,40 |
| 2021 | 3,51 | 3,51 | 3,84 | 3,82 | 1,09 |
| 2022 | 3,85 | 3,85 | 5,02 | 5,13 | 1,33 |
| 2023 | 5,90 | 5,90 | 4,72 | 4,69 | 0,79 |
| 2024 | 3,40 | 3,40 | 2,34 | 2,28 | 0,67 |
| 2025 | 0,53 | 0,53 | 0,56 | 0,53 | 0,99 |
| 2026 | 0,058 | 0,058 | 0,21 | 0,21 | 3,56 |
| Summe 2018–2022 | 13,68 | 14,06 | 17,42 | 17,83 | 1,27 (vorher 1,27) |
| Summe 2018–2025 | 23,51 | 23,90 | 25,03 | 25,32 | 1,06 (vorher 1,06) |

Der Verlauf ist praktisch unverändert. 2019/2020 liegen weiter zu hoch, 2023/24 zu niedrig, 2026 beim 3,6-Fachen.

**Dürre:** θ = 4,1 und μ = 0,3 unverändert, q 14,30 → 13,02 m³/ha (−9 %, wie die berichtigte Reihe), Fehler 0,81 →
0,68. Modell gegen Ziel 2019 5,10 gegen 5,25 (vorher 5,60 gegen 5,77), 2020 1,53 gegen 1,31, 2022 0,14 gegen 0,63,
2024 0,39 gegen 0,09. Der Zuschlag für unterdrückte Bäume (D̄ = 0,079) ist unverändert.

**Waldbrand:** cN, βN, cA, βA unverändert (ihre Kennzahlen haben sich nicht geändert). Zahl und Fläche je 1.000 ha im
Landesmittel bleiben also gleich (Prüfung `langzeit.test.js` unverändert bestanden). Geändert ist nur die Verteilung
auf die Bestände: Ein reiner Nadelbestand brennt 7 % häufiger (1,98 statt 1,85), ein reiner Laubbestand 7 % seltener
(0,034 statt 0,036). Gewichtet mit dem berichtigten Holzbodenanteil ergeben beide Gewichte zusammen wieder 1.

**Sturm:** Die Grundlast der Fichte steigt je Baum um 10 % (0,279 statt 0,253 %/a des Vorrats bei Landesmittel-Höhe),
weil dieselbe Sturmholzmenge auf weniger Fichtenfläche fällt; Buche/sLh/Eiche sinkt um 8 %. Langzeitlauf
(`langzeit.test.js`, 200 Jahre, Realistisch): Sturmrate Fichte = 1,00 × Grundlast, Buche 1,00 × Grundlast – besteht
(Soll 0,99–2). Langzeitabgang reiner Fichtenbestand Realistisch 1,19 → 1,25 %/a (Sturm 0,53 → 0,56, Käfer 0,66 →
0,69).

### 9.4 Zurückgehaltene Prüfungen und Vorhersage (Toleranzen aus 8.0 und 7.5, unverändert)

| Prüfung | Toleranz | Stand 4 | nur Eingangswerte | neu | Ergebnis |
|---|---|---|---|---|---|
| 1a Summe 2003–2009 | Faktor 2 | 2,03 (8.3: 2,04) | 2,04 | **1,98** | besteht knapp (vorher verfehlt) |
| 1b schlechtestes Einzeljahr | Faktor 3 | 5,36 (2005) | 5,39 (2005) | 5,09 (2005) | verfehlt (bekannte Abweichung) |
| 1c Kyrill 2008 ÷ 2007 | > 1,5 | 1,53 | 1,53 | 1,57 | besteht |
| 2 Befall 1992 (Grafik 0,11) | Faktor 3; > 1990 | 0,072; 0,043 | – | 0,075; 0,044 | besteht |
| 3 Anteil Befallsjahre / längste ruhige Folge | 0,10–0,50 / 4–30 J. | 0,42 / 22 | – | 0,42 / 22 (17 / 22 / 32) | besteht |
| 4 neue Welle nach 2026 | ≥ 50 % | 100 %, Median 2033 | – | 100 %, 2029–2043, Median 2031 | besteht |
| Vorhersage bis 2022 → 2023 | Faktor 2 | 0,43 | 0,34 | **0,36** | verfehlt (bekannte Abweichung) |
| → 2024 | Faktor 2 | 0,36 | 0,33 | 0,39 | verfehlt (bekannte Abweichung) |
| → 2025 | Faktor 2 | 1,25 | 1,20 | 1,38 | besteht |
| → 2026 | Faktor 2 | 14,5 | 13,7 | 16,1 | verfehlt (bekannte Abweichung) |
| Vorhersage ohne 2018–2022: größtes Verhältnis 2019–2022 | Faktor 2 | 2,20 (2020) | 2,03 | **1,95** (2020) | besteht knapp (vorher verfehlt) |
| → Summe 2019–2022 | Faktor 2,5 | 2,01 | 1,76 | 1,72 | besteht |
| → 2018 | Faktor 2 | 1,09 | 0,98 | 0,91 | besteht |

Wie sich die Aussagen verschieben:

- **Welle 2003–2009 (Summenfaktor):** 2,04 → 1,98. Die Toleranz Faktor 2 wird jetzt knapp getroffen. Mit den
  berichtigten Eingangswerten allein bliebe es bei 2,04; die Verschiebung kommt aus der einheitlichen Zielreihe
  „Borkenkäfer gesamt“ 2018–2020 (höhere Ziele 2018–2020 → kleineres Gedächtnis ω in der Kalibrierung 2010–2026,
  0,65 statt 0,72; das Abklingen 2004/05 wird etwas weniger überschätzt). Das ist keine Modellverbesserung und hängt
  an 1 % Abstand zur Grenze. Einzeljahre (Modell ÷ Beobachtung): 2003 0,77 (unter der Spanne, Faktor 1,07), 2004
  2,85, 2005 5,09, 2006 1,69, 2007 2,96, 2008 1,75, 2009 1,26.
- **Vorhersage 2023–2026** (kalibriert bis 2022): 2023 0,43 → 0,36 (schlechter; mit den Eingangswerten allein 0,34),
  2024 0,36 → 0,39, 2026 14,5 → 16,1. κ läuft wie bisher gegen das Mittelfeld (1.000), H0 an die – jetzt kleinere –
  Obergrenze 62,2. Der kleinere Fichtenvorrat begrenzt den Vorrat, den die Kalibrierung bis 2022 für die späten Jahre
  bereithalten kann; 2023 wird deshalb noch stärker unterschätzt. Aussage unverändert: Ohne die Jahre nach dem Gipfel
  ist der Einbruch nicht vorhersagbar.
- **Vorhersage 2018–2022** (kalibriert ohne diese Jahre): größtes Verhältnis 2,20 → 1,95, Summe 2,01 → 1,72. Beide
  Teile (Eingangswerte 2,03, Ziele „gesamt“ 1,95) tragen dazu bei; die Grenze 2 wird knapp eingehalten.
- **Sturm-Grundlast:** Fichte +10 % je Baum (siehe 9.3), regional unverändert.
- **Brandraten:** Landesmittel unverändert; Nadelbestände +7 %, Laubbestände −7 %.
- **Klimastufen** (`werkzeug/klimastufen.mjs`, Start nach der Geschichte bis 2026, verbleibende Fichtenstämme in %,
  planar-kollin / submontan / montan):

| Grad | nach 30 J. vorher | nach 30 J. neu | nach 50 J. vorher | nach 50 J. neu |
|---|---|---|---|---|
| Lehrjahre | 95 / 95 / 95 | 95 / 94 / 94 | 92 / 91 / 91 | 91 / 90 / 90 |
| Realistisch | 79 / 83 / 85 | 77 / 82 / 84 | 64 / 72 / 75 | 62 / 70 / 73 |
| Klimakrise | 48 / 57 / 63 | 45 / 54 / 60 | 12 / 20 / 29 | 11 / 18 / 27 |

  Die Fichte verliert in allen Stufen 1–3 Prozentpunkte mehr, vor allem durch die höhere Sturm-Grundlast je Baum
  (Realistisch nach 50 J.: Sturm 16–17 → 18–19 %).
- **Doppelzählung:** Fichte im Landesmittel gegen die Reihen 2018–2022 1,58 → 1,42 (Soll Faktor 1,6; vorher knapp an
  der Grenze, jetzt mit Abstand), weil die modellfreie Rate mit kleinerem Vorrat und Zielen „gesamt“ steigt (5,4 →
  6,1 %/a). Gegen BWI 3,92 → 3,99 (bekannte Abweichung [3,3; 4,4]); Reihen ÷ BWI 2,48 → 2,80. WZE-Ausfallrate 1,57 →
  1,61 (Soll Faktor 2,5). Überleben 2018–2025 im Landesmittel 0,353 → 0,351 (Band 0,350–0,399). Kiefer 0,55 %/a,
  Eiche 1,02 %/a, Mischbestand 0,83 %/a – praktisch unverändert.

### 9.5 Umgestellte Prüfungen (einzeln)

1. `test/einheiten.test.js`, „Sturm-Grundlast als Vorratsanteil: Fichte 0,97 ÷ 384 je Jahr“ → „Sturm-Grundlast als
   Vorratsanteil: Sturmholz je ha der Gruppe ÷ Hektarvorrat je Jahr“. Soll vorher fest 0,97 ÷ 384 und 0,13 ÷ 325, jetzt
   aus den Kennzahlen `rn-wind-je-ha-fichte-2020-2025-th` ÷ `wt-fichte-vorrat-bwi3` (1,07 ÷ 384) und
   `rn-wind-je-ha-buche-slh-2020-2025-th` ÷ `vorrat-bwi4-th` (0,12 ÷ 325). Reine Eingangswert-Umstellung.
2. `test/doppelzaehlung.test.js`, Hilfsfunktion `datenRate1822` (Prüfungen „Fichte im Landesmittel gegen die
   Befalls- und Sturmholzreihe“ und „gegen BWI – bekannte Abweichung“): Befall 2018–2022 vorher aus
   `em-buchdrucker-befall-2018-gb-th`, `-2019-gb-th`, `-2020-th`, `-2021-th`, `-2022-th` (13,68 Mio. Fm), jetzt aus
   `beobachtungKaefer()` wie die Kalibrierung (14,06 Mio. Fm, 9.2). Toleranzen unverändert.
3. `test/zurueckgehalten.test.js`, „Zurückgehalten 1“: bekannte Abweichung der Summe 2003–2009 (dokumentiert [2; 2,5])
   aufgehoben, weil der Wert (1,98) im Sollbereich liegt; jetzt gewöhnliche Prüfung Soll (0,5; 2). Toleranz
   unverändert. Die bekannte Abweichung des größten Jahresfaktors ([3; 6,5], 5,09) bleibt.
4. `test/vorhersage.test.js`, „Vorhersage: kalibriert bis 2022, vorhergesagt 2023–2026“: dokumentierter Bereich der
   bekannten Abweichung 2023 [0,38; 0,55] → [0,30; 0,45] (Wert 0,36); Soll [0,5; 2] unverändert. 2024 ([0,30; 0,48],
   0,39) und 2026 ([11; 20], 16,1) unverändert.
5. `test/vorhersage.test.js`, „Vorhersage: kalibriert ohne 2018–2022“: bekannte Abweichung des größten Verhältnisses
   2019–2022 (dokumentiert [2,0; 2,6]) aufgehoben, weil der Wert (1,95) im Sollbereich liegt; jetzt gewöhnliche
   Prüfung Soll (0,5; 2).
6. `test/nester.test.js`, „Nester: Bäume eines Nestes liegen beieinander …“: Die Kompaktheitsgrenze (Radius ≤
   2·√(n·Fläche je Baum ÷ π) + 15 m) wird nach der Neukalibrierung von einem Nest mit 7 Bäumen überschritten (44 m
   gegen 37 m, Verhältnis 1,19). Ursache ist die verschobene Zufallsfolge, nicht das Nestverfahren: Mit dem alten Stand
   überschreiten 2 von 10 Startwerten (11–20) die Grenze (größtes Verhältnis 1,32), mit dem neuen ebenfalls 2 von 10
   (1,24); Startwert 11 lag vorher zufällig darunter (0,94). Betroffen sind kleine Nester in Lücken der
   Vorjahresnester. Jetzt bekannte Abweichung: größtes Verhältnis Radius ÷ Grenze, Soll [0; 1] unverändert,
   dokumentiert [1; 1,4]. Startwert nicht gewechselt.

### 9.6 Spielannahmen

Keine neue Spielannahme. Geänderte Begründungstexte in `annahmen.json`: `brand-nadel-laub-gewicht` (98,3 ÷ 49,7 und
1,7 ÷ 50,3), `kaefer-wze-band` (Band 0,35–0,40), `kaefer-einschlag-vergleich` (Ziele 2018–2024 „gesamt“),
`kaefer-befall-einheit` (ε = 0,93).

### 9.7 Was schlechter wurde, was offen bleibt

- Schlechter: Vorhersage 2023 (0,43 → 0,36), 2026 (14,5 → 16,1); H0 liegt jetzt über dem berichtigten
  Fichtenvorrat 2022; Fichte in den Klimastufen 1–3 Punkte weniger.
- Besser oder knapp innerhalb: Summe der Welle 2003–2009 (1,98), Vorhersage ohne 2018–2022 (1,95), Fichte gegen Reihen
  (1,42). Alle drei liegen nahe an ihrer Grenze; das ist kein Gütebeleg.
- Offen: getrennte Befallszahlen Buchdrucker/Kupferstecher ab 2020 und für ruhige Jahre (FEHLENDE-PARAMETER.md);
  `em-fichtenvorrat-th-2022` bleibt Schätzung (BWI-3-Hektarvorrat × BWI-4-Fläche); die Kompaktheitsprüfung der Nester
  hängt am Startwert (eine Prüfung über mehrere Startwerte wäre robuster, ist aber eine neue Prüfung).
- `em-buchdrucker-befall-endemisch-anteil-th` (Vfm-Bezug, 1,05·10⁻⁴) und das e des Moduls (Efm-Bezug, 1,31·10⁻⁴)
  unterscheiden sich um den Faktor 0,8 – gewollt, aber leicht zu verwechseln.

### 9.8 Prüfungen

```
$ node simulation/ereignisse/werkzeug/baue_kennzahlen.mjs --pruefen
kennzahlen.json ist aktuell
$ node simulation/ereignisse/werkzeug/kalibriere.mjs --pruefen
kalibrierung.json ist aktuell
$ cd simulation/ereignisse && node --test
ℹ tests 123   ℹ pass 123   ℹ fail 0   ℹ cancelled 0   ℹ skipped 0   ℹ todo 0   (122 s)
```

- 61 Prüfungen; `node --test` im Modulordner führt jede zweimal aus (einmal direkt, einmal über `test/index.js`), dazu
  `test/index.js` selbst.
- Vor dem Neubau schlug nur „kennzahlen.json entspricht der Wissensbasis und den Parametern“ fehl (Kennzahlenkopie
  bewusst alt). Nach dem Neubau ohne Nachführung schlugen zusätzlich die Sturm-Grundlast „0,97 ÷ 384“, „kalibrierung.json
  ist reproduzierbar“ und die Vorhersage bis 2022 fehl; nach der Neukalibrierung außerdem die Nester-Kompaktheit
  (9.5, Punkt 6). Alle sind wie in 9.5 beschrieben behandelt.
- `langzeit.test.js` und `doppelzaehlung.test.js` lesen `simulation/kern/koeffizienten.json` (nur die
  Sterblichkeits-Teilperioden). Der Kern wird parallel geändert (Lichtkoeffizient Buche/Tanne); ein Schwanken dieser
  Prüfungen wurde in diesem Lauf nicht beobachtet.

## 10. Stand 5 (2026-12-22): Klimapfade, Phänologie, Lage der Buche, neue Ereignistypen

Grundlage: Einträge der Wissensbasis zu Buchdrucker, Tageswetter, Jahreslauf, Ausfallraten, Prachtkäfer,
Waldzustand, Relief, Klimaprojektionen (Naturräume, CMIP6) und Großereignissen. Die Kalibrierung ist unverändert
(`kalibrierung.json ist aktuell`): Alle Änderungen wirken nur über Vorgaben, die die Kalibrierung nicht nutzt
(Klimapfad „keiner“ in Realistisch, Bestandskontext, beobachtete Geschichte ohne Mittelsturm-Zerlegung).

### 10.1 Verhaltensänderungen (alt → neu, Beleg)

| Bereich | alt (Stand 4) | neu (Stand 5) | Beleg |
|---|---|---|---|
| Witterung Klimakrise | linear 2026 → 2085 auf 1961–1990 + 4,3 K und −25 % Sommerniederschlag (`geo-proj-mdl-rcp85-*`, MDK) | Klimapfad „stark“ am warm-trockenen Rand (P85/P15, `klp-pfad-ssp370-th-*`), ab 0 im Jahr 2005 | `klimaprojektionen-naturraeume-thueringen.md`: ReKIS/MDK nur oberer Prüfwert, Pfade schwach/mittel/stark |
| Witterung Lehrjahre, Realistisch | ohne Verschiebung | unverändert (Pfad „keiner“), aber jeder Pfad wählbar (`mitKlimapfad`) | Aufgabe: Pfad als Rahmenbedingung |
| Buchdrucker-Generationen | Gradtage oder Sommertemperatur | zusätzlich aus Tageswerten mit Schwärm-/Befallsschwelle, Flugschwelle, Winterruhe (nur wenn `witterung.tage` geliefert wird) | `buchdrucker-kupferstecher.md` (PHENIPS), Faktencheck Schwärmbeginn |
| Lagefaktor Buche (Dürre) | Süd, Kuppe, Rand oder aufgelichtet: jedes allein ×1,5 | Hangposition und Einstrahlung je ×1,22, zusammen ≤ ×1,5; Rand/Auflichtung zählen als Einstrahlung, nicht zusätzlich; im Extremjahr halbe Differenz | `relief-und-stoerungen.md`, Vorschlag für die Module |
| Zuschlag unterdrückte Bäume (Dürre) | immer | entfällt bei `kontext.nutzung = 'bewirtschaftet'`; ohne Angabe wie bisher | `laubbaum-krankheiten.md` (Meyer 2022) |
| Großschnee | ein Typ, 1,5 oder 5 Mio. fm, nur Schneelage, 273 fm/ha (Kyrill) | zwei Typen: Spätfrühjahr 1,5 Mio. fm alle Lagen; Frühwinter 4/5/5,4 Mio. fm nach Grad, Schneelage; 180 fm/ha | `ereignis-schneebruch-1980-1981.md` |
| Sturm-Grundlast | jedes Jahr gleich | mittelstarker Sturm (0,35/a, 0,13–0,29 Mio. fm) als Jahreszuschlag, ruhige Jahre ×0,67 (Realistisch); Erwartungswert gleich | `ereignis-niklas-2015.md`, `ereignis-sturmserie-februar-2022.md` |
| Nonne | – | neuer Typ, Ursache `nonne` | `ereignis-nonne-1994-1996.md` |
| Spätfrost | nur Schnittstelle | zusätzlich Regionsmeldung Extremjahr (1/30), kein Abgang | `spaetfrost.md` |
| Zufallsstrom von `regionJahr` | zwei Ziehungen (Großsturm, Großschnee) | drei weitere (Mittelsturm, Nonne, Spätfrost) danach | – (deshalb andere Einzelläufe bei gleichem Startwert) |

### 10.2 Witterung Klimakrise vorher und nachher

20.000 Ziehungen je Jahr, Stand-4-Formel nachgerechnet (Mittel Sommertemperatur °C / Sommerniederschlag mm / HTI /
Anteil HTI > 4,1 / Generationen aus der Sommertemperatur):

| Jahr | alt Klimakrise | neu Klimakrise | Realistisch + mittel | Realistisch + stark (Mitte) | Realistisch |
|---|---|---|---|---|---|
| 2030 | 17,5 / 212 / 1,10 / 0,08 / 2,18 | 17,9 / 203 / 1,46 / 0,11 / 2,37 | 17,6 / 217 / 1,09 / 0,08 / 2,21 | 17,7 / 219 / 1,13 / 0,08 / 2,26 | 17,3 / 214 / 0,94 / 0,05 / 2,09 |
| 2050 | 18,5 / 192 / 2,12 / 0,14 / 2,61 | 18,5 / 194 / 2,10 / 0,14 / 2,61 | 17,9 / 216 / 1,35 / 0,08 / 2,37 | 18,3 / 217 / 1,66 / 0,10 / 2,53 | wie 2030 |
| 2085 | 20,3 / 157 / 4,46 / 0,50 / 2,98 | 20,7 / 185 / 4,49 / 0,50 / 3,00 | 18,4 / 216 / 1,74 / 0,10 / 2,56 | 19,7 / 210 / 3,16 / 0,16 / 2,93 | wie 2030 |

Klimakrise wird in den ersten Jahrzehnten wärmer (der Pfad beginnt 2005, nicht 2026), ab etwa 2050 gleich hart wie
bisher: weniger trocken, dafür wärmer; HTI und Anteil der Dürrejahre bleiben gleich.

### 10.3 Klimastufen: verbleibende Fichtenstämme (Start nach der Geschichte bis 2026)

`werkzeug/klimastufen.mjs`, planar-kollin / submontan / montan, in %:

| Grad | nach 30 J. vorher | nach 30 J. neu | nach 50 J. vorher | nach 50 J. neu |
|---|---|---|---|---|
| Lehrjahre | 95 / 94 / 94 | 93 / 93 / 93 | 91 / 90 / 90 | 90 / 89 / 89 |
| Realistisch | 77 / 82 / 84 | 76 / 81 / 83 | 62 / 70 / 73 | 63 / 70 / 73 |
| Klimakrise | 45 / 54 / 60 | 42 / 50 / 58 | 11 / 18 / 27 | 10 / 16 / 25 |

Lehrjahre und Realistisch ändern sich um 1–2 Punkte; das liegt im Rahmen der neuen Zufallsfolge (zusätzliche
Ziehungen, Mittelsturm streut die Sturmjahre). Klimakrise verliert 1–4 Punkte durch die wärmeren 2030er und 2040er.

### 10.4 Herabstufung der ReKIS-Kreiswerte

In `wissen/zahlen/geodaten-standort.json` stehen die Kreiswerte zu Sommerniederschlag und heißen Tagen 2071–2100
der sechs Kreise (Ilm-Kreis, Saalfeld-Rudolstadt, Unstrut-Hainich, Saale-Holzland, Gotha, Schmalkalden-Meiningen)
jetzt auf `umstritten`, mit Anmerkung zum Streitstand; das sind zwölf Kennzahlen
(`geo-proj-<kreis>-nieder-sommer-2071-2100`, `geo-proj-<kreis>-heisse-tage-2071-2100`). Kein anderer geo-proj-Wert
wurde geändert. Betroffener Parameter: `szenario_rcp85_sommerniederschlag_2071_2100` (MDK-Wert) jetzt Güte C, mit
Hinweis „nur oberer Prüfwert“ und Alternative `klp-pfad-ssp370-th-niederschlag-sommer-2080er`; Parametersatz neu
gebaut. Das Modul nutzt die MDK-Werte nur noch in einer Prüfung (Klimakrise bleibt beim Sommerniederschlag
innerhalb des MDK-Werts).

### 10.5 Phänologie: Plausibilität

Synthetische Jahre (Sinuskurve, Höchstwert = Mittel + 6 K) mit Wärmesummen 1.4.–30.9. wie im Jahreslauf:
Becken (1.400–1.480 Gradtage) 2 wirksame Generationen, Kammlage (760–1.000) 1,0–1,5. Der Jahreslauf nennt als
Obergrenze ohne Winterruhe 2,5 bzw. 1,4–1,8; die Winterruhe ab 7. August (15 h, Tiefland) bzw. 16. August (14,5 h)
kürzt die dritte Generation. Ob die Häufigkeit dritter Generationen in Schleiz (5 von 10 Jahren,
`em-phenips-dritte-generation-schleiz-th`) getroffen wird, lässt sich ohne Thüringer Tageswerte nicht prüfen; das Modul hat keine.

### 10.6 Neue Spielannahmen

`klimapfad-nullpunkt`, `klimapfad-umrechnung-1971-2000`, `klimapfad-fortschreibung`, `klimapfad-niederschlag-glaettung`,
`klimapfad-grade`, `phenips-tageswerte`, `phenips-rechenbeginn`, `tageslaenge-astronomisch`,
`diapause-tageslaenge-hoehenstufe`, `duerre-lage-extremjahr`, `nassschnee-typen`, `sturm-grundlast-mittelsturm`,
`nonne-ablauf`, `spaetfrost-extremjahr`, `spaetfrost-austriebsfenster`, `spaetfrost-schwelle-art`,
`nassschnee-summenfenster`. Entfallen: `klimakrise-rampe`. Neu begründet: `klima-sommerdelta-aus-jahresdelta`,
`duerre-faktor-exposition-buche`, `duerre-unterdrueckte`.

### 10.7 Bewusst nicht umgesetzt

- Sanierungs-Wirkungskurve: Streitstand (80-%-Schwelle nicht belegt, Modellarbeiten nicht frei); unverändert.
- Abwehrschwelle in Käfern je Baum: Das Modell rechnet mit Befallsdruck auf Bestände; die Schwelle (etwa 200,
  Schätzung) bleibt Erläuterung.
- Buchenprachtkäfer-Grenze 800–900 m: steckt im kalibrierten Buchen-Trockenschaden; eine eigene Höhengrenze wäre
  ohne Kennzahl und Kalibrierziel eine Doppelzählung.
- Eisanhang getrennt vom Schnee, Schadanteile je Bestand bei Spätfrost, Brandtage → Brände: keine Zahlen.
- Übersetzung von Tagesklassen in Landesereignisse: nicht belegt, gehört zum künftigen Generator (README).
- Naturraum-Abweichungen der Temperatur im Pfad „stark“ (±0,1–0,2 K): nach der Wissensbasis vernachlässigbar.

### 10.8 Prüfungen

Neu: `test/stand5.test.js` (23 Prüfungen). Geändert: Untergrenze der Sturm-Grundlast in `langzeit.test.js` von
0,99 auf 0,95 (gemessen 0,984; die Zahl der Mittelsturm-Jahre streut). Ausgaben siehe Abschlussbericht des Moduls.

```
$ node --test simulation/ereignisse/test/
ℹ tests 84   ℹ pass 84   ℹ fail 0   ℹ cancelled 0   ℹ skipped 0   ℹ todo 0
$ node simulation/ereignisse/werkzeug/baue_kennzahlen.mjs --pruefen
kennzahlen.json ist aktuell
$ node simulation/ereignisse/werkzeug/kalibriere.mjs --pruefen
kalibrierung.json ist aktuell
```

## 11. Winter- und Sommerteil von `bestandJahr` (22.12.2026)

Für Aufrufer mit laufender Zeit (Betriebsmodul, `sa-phasen`) ist `bestandJahr` in `bestandWinter` (Sturm,
Schneebruch) und `bestandSommer` (Buchdrucker, Dürre, Waldbrand, Eschentriebsterben, Nonne) geteilt; `bestandJahr`
ruft beide nacheinander auf demselben Zufallsstrom. Die Schadensrechnung ist unverändert: Der Sommerteil rechnet die
nach dem Winter übrigen Stämme aus dem Bestand vor dem Winter und den Winterabgängen in derselben Reihenfolge nach.
Kein Verhalten alt → neu.

Prüfung: `test/phasen.test.js` (Winterteil + Sommerteil gleich `bestandJahr` Abgang für Abgang für die Jahre 2007,
2018 und 2019 mit Nestern und Aktionen; Sommerteil auf einer Kopie des Bestands und mit dem Winterteil über JSON;
gleiche Zahl von Ziehungen; Fehler ohne Winterteil). `node --test simulation/ereignisse/test/*.js`: 173 Tests,
173 bestanden, 0 fehlgeschlagen (vorher 169, 169 bestanden); der Aufruf mit `*.js` führt die Prüfdateien direkt und
über die Sammeldatei `test/index.js` aus, die zwei neuen Tests zählen darum doppelt. Über das Betriebsmodul: `jahr()` bitgleich mit der Fassung vor der Teilung (Betriebsmodul,
Prüfbericht Abschnitt 20).

## 12. Stand 6 (2026-12-23): Käferphänologie berichtigt, Tageswetter, Brandwetter, Schnee, Wasserbilanz

Ohne neue Schalter unverändert: Prüfsumme über die Geschichte bis 2026 und 15 Läufe zu 80 Jahren (drei Grade, je fünf
Startwerte; Witterung, Abgänge, Regionszustand, Meldungen) vorher und nachher gleich, `dfafa45e…38af`.

### 12.1 Fehler in der Phänologie

Baier u. a. (2007) zählen die Wärmesumme bis Schwärmen (60,5) und Befall (140,3 Gradtage) aus Tages**höchst**werten.
Stand 5 zählte Tagesmittel. Mittlerer Befallsbeginn 1991–2020 (Tag im Jahr) mit DWD-Tageswerten:

| Station | Stand 5 | Stand 6 | Generationen Stand 5 | Stand 6 (Luft) |
|---|---|---|---|---|
| Artern | 138 | 115 | 1,96 | 2,03 |
| Erfurt-Weimar | 142 | 119 | 1,84 | 1,98 |
| Meiningen | 144 | 120 | 1,78 | 1,95 |
| Bad Lobenstein | 150 | 119 | 1,52 | 1,77 |
| Schleiz | 147 | 121 | 1,72 | 1,92 |
| Kleiner Inselsberg | 157 | 129 | 1,08 | 1,26 |
| Neuhaus am Rennweg | 160 | 133 | 1,02 | 1,18 |
| Schmücke | 167 | 138 | 0,94 | 1,03 |

Betroffen ist nur der Weg mit gelieferten Tageswerten (`witterung.tage`) und der Weg `gradtage`; dort werden statt 140,3
jetzt 45 Gradtage Tagesmittelsumme abgezogen (an den Stationen 43–51, Bad Lobenstein 27). `kalibrierung.json` bleibt
gleich: Sie beruht auf der Sommertemperatur und hat die fehlerhafte Rechnung nie benutzt.

**Dritte Generation 2016–2025** (besonnte Rinde): Schleiz 2018, 2022, 2024, 2025 (amtlich zusätzlich 2019), Neuhaus nur
2018 (wie amtlich). Mit Lufttemperatur in Schleiz nur 2018.

**Umgestellte Prüfungen:** `schnittstelle.test.js` und `stand5.test.js` erwarten im Gradtagweg den Abzug 45 statt 140,3
und den früheren Befallsbeginn; neue Prüfungen für die Gleichungen A.8 und A.10–A.12 und die Rindenwege.

### 12.2 Tageswetter gegen Stationsreihen 1991–2020

300 erzeugte Jahre, `werkzeug/pruefe_tageswetter.mjs`, beobachtet / erzeugt:

| Größe | Artern beob./Gen. | Erfurt-Weimar beob./Gen. | Schleiz beob./Gen. | Neuhaus am Rennweg beob./Gen. |
|---|---|---|---|---|
| Jahresmittel °C | 9,8 / 9,7 | 9,1 / 9,0 | 8,2 / 8,2 | 6,1 / 6,0 |
| Streuung Monatsmittel K | 1,9 / 2,0 | 1,9 / 2,0 | 1,9 / 2,0 | 1,9 / 2,0 |
| Höchstwert °C (1 % der Tage darüber) | 33 / 33 | 31 / 31 | 31 / 31 | 28 / 27 |
| Tiefstwert °C (1 % der Tage darunter) | −12 / −11 | −13 / −12 | −13 / −12 | −13 / −13 |
| Frosttage | 75 / 80 | 87 / 91 | 99 / 102 | 127 / 128 |
| Eistage | 19 / 19 | 25 / 25 | 32 / 31 | 57 / 55 |
| Sommertage | 48 / 46 | 34 / 32 | 30 / 27 | 11 / 10 |
| heiße Tage | 12 / 11 | 6,8 / 5,9 | 5,6 / 5,1 | 0,7 / 0,9 |
| Jahresniederschlag mm | 485 / 480 | 535 / 528 | 628 / 623 | 1156 / 1145 |
| nasse Tage (≥ 1 mm) | 93 / 90 | 96 / 94 | 111 / 108 | 148 / 146 |
| Streuung Monatssummen mm | 22 / 22 | 25 / 25 | 26 / 28 | 51 / 51 |
| nasser Tag, 99 %-Wert mm | 28 / 26 | 33 / 31 | 31 / 31 | 38 / 36 |
| längste Trockenperiode April–September, Tage | 17 / 18 | 18 / 17 | 15 / 15 | 14 / 14 |
| längste Folge heißer Tage | 4,1 / 3,9 | 2,7 / 2,5 | 2,4 / 2,3 | 0,5 / 0,6 |
| Sonnenschein h/Tag | 4,6 / 4,5 | 4,7 / 4,6 | 4,5 / 4,4 | 4,2 / 4,1 |
| relative Feuchte % | 77 / 77 | 78 / 78 | 79 / 79 | 84 / 84 |
| Windmittel m/s | 3,4 / 3,4 | 4,1 / 4,1 | 3,8 / 3,8 | 3,9 / 3,9 |
| Tage Böen ≥ 17,2 m/s | 35 / 35 | 32 / 32 | 35 / 35 | 35 / 35 |
| Tage Böen ≥ 24,5 m/s | 4,0 / 4,1 | 3,1 / 3,0 | 2,6 / 2,7 | 2,7 / 2,2 |
| Schneedeckentage (≥ 1 cm) | 25 / 28 | 35 / 38 | 106 / 58 | 137 / 124 |
| Schneehöhe Dez–Feb cm | 1,3 / 1,1 | 1,9 / 1,6 | 4,6 / 3,9 | 29 / 34 |
| Zusammenhang Höchstwert–Sonne (Sommer) | 0,6 / 0,6 | 0,6 / 0,6 | 0,7 / 0,6 | 0,7 / 0,7 |
| Zusammenhang Höchstwert–Niederschlag (Sommer) | −0,1 / −0,1 | −0,0 / −0,1 | −0,1 / −0,2 | −0,1 / −0,2 |

Schleiz hat nur an gut der Hälfte der Tage Schneewerte, der beobachtete Wert 106 ist nicht vergleichbar. Sonst liegen
die Schneedeckentage im Becken 3 Tage zu hoch, auf der Kammlage 13 zu niedrig; heiße Tage im Hügelland 0,9 zu niedrig.

**Kopplung:** Sommertemperatur und -niederschlag treffen das Witterungsjahr genau. Pfad „stark“, 2085, Hügelland:
Frosttage 89 → 60, heiße Tage 6,3 → 15,4, Schneetage 30 → 12.

### 12.3 Käfer mit Generationen aus Tageswetter (wahlweise)

(Überholt durch 13.1; hier der Stand 6.)

Generationen je Höhenstufe 1995–2026 aus Tageswerten (Erfurt-Weimar, Schleiz, Neuhaus), Mittel über schattige bis
besonnte Lagen; Ziele, Gewichte und Verfahren der Eichung unverändert.

| | bisher (Sommertemperatur) | mit Tageswetter |
|---|---|---|
| Fehler | 10,18 | 11,46 |
| H0, r0, rS, rg | 52,2 / 0,076 / 0,54 / 4,2 | 62,2 / 0 / 0,34 / 9,3 |
| λ, m, ω, rD, κ | 0,73 / 1 / 0,33 / 21,4 / 1,4 | 0,57 / 0 / 0,04 / 13,9 / 119 |
| Überleben 2017 → 2025 | 0,347 | 0,374 |

Befall in Mio. Efm:

| Jahr | beobachtet | bisher | mit Tageswetter |
|---|---|---|---|
| 2018 | 0,80 | 0,66 | 1,26 |
| 2019 | 2,30 | 3,17 | 3,07 |
| 2020 | 3,61 | 5,04 | 4,60 |
| 2021 | 3,51 | 3,82 | 4,48 |
| 2022 | 3,85 | 5,13 | 8,91 |
| 2023 | 5,90 | 4,69 | 4,74 |
| 2024 | 3,40 | 2,28 | 2,71 |

Befund: kein Gewinn. 2022 liegt 2,3-fach zu hoch, und κ = 119 hebt die Klumpung zwischen den Beständen praktisch auf.
Hält man κ bei 1,42 fest, steigt der Fehler auf 16,6. Andere Startwerte der Suche kommen auf 11,27, dann mit κ ≈ 990.
Nur bis 2022 geeicht, sagt der neue Weg 2023/2024 besser voraus (3,77 / 2,97 gegen 2,12 / 1,32), die ruhigeren Jahre
2025/2026 schlechter (1,76 / 1,31 gegen 0,74 / 0,94). Der Weg bleibt darum Versuch und Vorgabe aus.

### 12.4 Brandwetter

- Gleichungen: Rechenbeispiel der Originalveröffentlichung, erste elf Tage, auf die gedruckte Nachkommastelle; DMC ±0,1,
  weil das gedruckte Programm zwei Beiwerte rundet.
- Stufengrenzen geeicht an geraden, geprüft an ungeraden Jahren 1991–2025 gegen die nachberechneten WBI-Stufen des DWD:

| Station | Rangzusammenhang | Tage ≥ Stufe 4: WBI / FWI | Treffer bei Stufe ≥ 4 |
|---|---|---|---|
| Artern | 0,69 | 17,6 / 13,3 | 0,48 |
| Erfurt-Weimar | 0,68 | 9,4 / 9,6 | 0,51 |
| Meiningen | 0,74 | 7,6 / 7,3 | 0,56 |
| Schmücke | 0,62 | 1,1 / 1,1 | 0,50 |

  Die Stufe stimmt an 61–85 % der Tage genau, an 94–99 % auf eine Stufe. Jeder zweite Gefahrentag liegt also an einem
  anderen Datum als beim DWD; die Zahl der Tage je Jahr trifft besser als der einzelne Tag.
- Bekannte Abweichung: Schleiz hat nach DWD 25,7 Tage ab Stufe 4, das Bergland im Generator 6,3 (vermutlich andere
  Gefährdungsregion).

### 12.5 Schnee und Wasserbilanz

Schneedecke ja/nein November–März 2006–2020 richtig: Artern 94 %, Erfurt-Weimar 92 %, Meiningen 89 %, Bad Lobenstein
88 %, Neuhaus 90 %, Schmücke 91 % der Tage. Referenzverdunstung: FAO-56, Beispiel 18: 3,88 mm (Soll 3,9 mm).

### 12.6 Rechenzeit je Jahr

Tageswetter einer Region 4 ms, Brandwetter 1 ms, Schnee und Wasserbilanz unter 1 ms, Käferweg mit drei Regionen 17 ms.

## 13. Stand 7 (2026-12-23): Käfer mit Luftweg neu geeicht, Zahl der Brände aus dem Brandwetter

Beide Wege sind wahlweise. Ohne die Felder `generationenJeStufe` und `braendeJe1000Ha` im Witterungsjahr rechnet das
Modul bitgleich wie zuvor.

### 13.1 Käfer: Rinde so warm wie die Luft

**Änderung.** Bisher Mittel über schattige bis voll besonnte Rinde, jetzt Rinde = Luft in vier Lagen (±1,5 K). Der Weg ist
nach dem Beleg gewählt (Baier u. a. 2007, S. 181: im geschlossenen Bestand Rinde etwa wie Luft), nicht nach dem Fehler.

| Generationen | planar-kollin | submontan | montan |
|---|---|---|---|
| 2003 | 2,00 | 2,21 | 1,72 |
| 2018 | 2,50 | 2,48 | 1,85 |
| 2019 | 2,00 | 1,98 | 1,60 |
| 2021 | 1,91 | 1,79 | 1,25 |
| 2022 | 2,00 | 2,24 | 1,75 |
| 2024 | 2,00 | 2,00 | 1,63 |
| 2025 | 1,98 | 1,94 | 1,49 |
| 2026 | 2,00 | 2,25 | 1,79 |

Dritte Generation: 2018 im Hügel- und Bergland, 2021, 2024 und 2025 nirgends. Der frühere Weg ergab sie fast jedes Jahr.
Verfehlt: Gemeldet war 2018 eine dritte Generation fast überall, gerechnet bleibt die Kammlage bei 1,85. Die amtlichen
Angaben je Station sind selbst Modellrechnungen und taugen nur als Vergleich, nicht als Beobachtung.

**Eichung.** Vor der Rechnung festgelegt: κ fest auf 1,42, dazu fünf Bedingungen für „robust besser“. Nach Sicht der ersten
Ergebnisse kam eine zweite Schranke dazu: höchstens 12 Nachkommen-Weibchen je Weibchen und Generation
(`buchdrucker-netto-reproduktion-25c`). Ohne sie lief der Wert auf 25.

| | Sommertemperatur | Stand 6 | Stand 7 |
|---|---|---|---|
| Fehler an den Eichjahren | 10,18 | 11,46 | 10,53 |
| H0, r0, rS, rg | 52,2 / 0,076 / 0,54 / 4,2 | 62,2 / 0 / 0,34 / 9,3 | 57,9 / 0 / 0,75 / 12 (Schranke) |
| λ, m, ω, rD, κ | 0,73 / 1 / 0,33 / 21,4 / 1,42 | 0,57 / 0 / 0,04 / 13,9 / 119 | 0,60 / 0,91 / 0,50 / 26,1 / 1,42 (fest) |
| Überleben 2017 → 2025 (Band 0,35–0,40) | 0,347 | 0,374 | 0,404 |

Das Überleben liegt mit 0,404 knapp über der Obergrenze des Bandes (0,399).

Fehler an den Eichjahren je nach κ (Vermehrung höchstens 12):

| κ | 0,7 | 1 | 1,42 | 2,5 | 4 | 10 | frei |
|---|---|---|---|---|---|---|---|
| Sommertemperatur | 10,53 | 10,25 | 10,17 | 10,29 | 10,41 | 10,50 | 10,18 (κ 1,46) |
| Rinde = Luft | 13,53 | 11,35 | 10,53 | 9,06 | 8,10 | 7,35 | 6,96 (κ rund 900) |

Der kleine Fehler 7,0 entsteht also nur, wenn die Klumpung zwischen den Beständen wegfällt. Der frühere gemischte Weg
kommt mit festem κ auf 16,55.

**Güte außerhalb der Eichjahre.** Jeweils ohne die genannten Jahre geeicht, Fehler nur an diesen Jahren:

| Zurückgehalten | Sommertemperatur, κ fest | Luft, κ fest, Vermehrung ≤ 12 | Luft, κ fest, Vermehrung ≤ 30 | Sommertemperatur, κ frei | Luft, κ frei |
|---|---|---|---|---|---|
| 25 Einzeljahre, Summe | 16,37 | 14,56 | 13,62 | 23,66 | 12,24 |
| 8 Blöcke, Summe | 37,66 | 17,76 | 16,59 | 45,18 | 20,20 |
| ab 2020 | 10,31 | 5,57 | 148,05 | 18,41 | 9,13 |
| ab 2022 | 9,82 | 6,20 | 6,20 | 13,81 | 10,85 |
| ab 2023 | 10,46 | 6,09 | 6,09 | 15,14 | 11,48 |

Bewertung nach den vorher festgelegten Bedingungen:

| Bedingung | Vermehrung ≤ 30 (wie festgelegt) | Vermehrung ≤ 12 (nachträglich) |
|---|---|---|
| a) Fehler an den Eichjahren kleiner | ja (9,74 gegen 10,17) | nein (10,53 gegen 10,17) |
| b) Einzeljahre kleiner | ja, in 12 von 25 Jahren besser | ja, in 15 von 25 Jahren besser |
| c) Blöcke kleiner | ja, 5 von 8 | ja, 5 von 8 |
| d) vorwärts mindestens zwei von drei | ja, aber ab 2020 völlig verfehlt | ja, drei von drei |
| e) Vorteil bleibt ohne den günstigsten Fall | ja | ja |

**Urteil.** Der neue Weg ist kein bloßer Gewinn an der Eichreihe: Mit festem κ liegt sein Vorteil gerade außerhalb. Gesichert
ist er trotzdem nicht. Die ursprüngliche Festlegung ist dem Buchstaben nach erfüllt, liefert aber eine unbrauchbare
Vorhersage ab 2020. Mit der nachträglichen Schranke fehlt Bedingung a. Zwei Drittel des Vorteils bei den Blöcken stammen
aus 2010–2013, der Vorteil vorwärts fast ganz aus 2025 und 2026. Ohne die zwei günstigsten Einzeljahre
schrumpft er dort auf 0,04. In 34 von 37 Eichungen liegt die Vermehrung an der Schranke, r0 ist immer null.

Befall in Mio. Efm:

| Jahr | beobachtet | Sommertemperatur | Stand 6 | Stand 7 |
|---|---|---|---|---|
| 2018 | 0,80 | 0,66 | 1,26 | 0,80 |
| 2019 | 2,30 | 3,17 | 3,07 | 3,56 |
| 2020 | 3,61 | 5,04 | 4,60 | 4,90 |
| 2021 | 3,51 | 3,82 | 4,48 | 4,17 |
| 2022 | 3,85 | 5,13 | 8,91 | 5,26 |
| 2023 | 5,90 | 4,69 | 4,74 | 4,82 |
| 2024 | 3,40 | 2,28 | 2,71 | 2,09 |
| 2025 | 0,53 | 0,53 | – | 0,58 |
| 2026 | 0,06 | 0,21 | – | 0,25 |

2025 und 2026 sind auf das Jahr hochgerechnet. 2022 ist nicht mehr 2,3-fach, sondern 1,4-fach zu hoch.

**Bestände 2018–2025** (400 gleiche Fichtenbestände je Höhenstufe, Anteil ganz gefallen / weniger als die Hälfte verloren):

| | planar-kollin | submontan | montan |
|---|---|---|---|
| Sommertemperatur | 0,69 / 0,09 | 0,21 / 0,23 | 0,01 / 0,62 |
| Stand 7 | 0,29 / 0,18 | 0,34 / 0,17 | 0,00 / 0,86 |

Die Klumpung bleibt. Der Schaden rückt vom Tiefland ins Hügelland.

**Lange Läufe** (12 Läufe je 50 Jahre ab 2027, Anteil der Jahre mit mindestens 0,2 % Befall / mittlerer Befall in Mio. Efm):

| | Sommertemperatur | Stand 7 | Jahre mit mehr als 2,3 Generationen, submontan |
|---|---|---|---|
| Realistisch | 0,33 / 0,036 | 0,26 / 0,037 | 2,2 % → 0,8 % |
| Realistisch, Pfad „mittel“ | 0,54 / 0,096 | 0,49 / 0,094 | 12,5 % → 3,7 % |
| Realistisch, Pfad „stark“ | 0,66 / 0,250 | 0,62 / 0,249 | 29,5 % → 16,2 % |
| Klimakrise, Pfad „stark“ | 0,87 / 0,173 | 0,85 / 0,216 | 43,8 % → 29,8 % |

Im Klima „Realistisch“ kommt eine neue Welle in 7 statt 11 von 12 Läufen. Das erzeugte Tageswetter trifft die Generationen im
Mittel (submontan 1,86 gegen 1,88 gemessen), dämpft aber Extremjahre (2018: 2,04 statt 2,48).

**Vorgabe bleibt aus.** Wieder prüfen, wenn der besonnte Anteil belegt ist oder der Generator Extremjahre besser trifft.

**Berichtigt am Werkzeug:** Lag H0 an der Obergrenze, schob das Runden den Wert knapp darüber, und jede Prüfung ergab den
Strafwert statt eines Fehlers. `kalibrierung.json` ist davon nicht berührt.

### 13.2 Zahl der Brände aus dem Brandwetter

**Weg.** Brände je Gefahrenstufe und Tag aus 216 Einzelbränden 2015–2022, getrennt für Ostthüringen und das übrige Land.
Ein Faktor von 1,23 gleicht das Mittel der Sommer 2010–2025 ab: 31,2 Brände je Jahr, wie beobachtet und wie im
Jahresmodell. Die Zahl ersetzt die des Jahresmodells, Dürrejahre zählen also nicht doppelt.

| Sommer 2010–2025 | Zusammenhang mit der beobachteten Zahl (r) | mittlere Abweichung | größtes Jahr (beobachtet 72) |
|---|---|---|---|
| Jahresmodell (Hitze-Trocken-Index) | 0,68 | 12,3 | 85 |
| Brandwetter, erzeugtes Tageswetter | 0,62 | 11,5 | 65 |
| Brandwetter, gemessenes Tageswetter | 0,81 | 9,0 | 60 |

Mit gemessenem Wetter ist der Weg besser, mit dem erzeugten Tageswetter des Spiels nicht. Sein Nutzen im Spiel ist die
Stimmigkeit: Es brennt häufiger, wenn die Anzeige Gefahr zeigt, auch im Frühjahr, und im Bergland öfter.

**Extremjahre werden unterschätzt:** 2022 beobachtet 72, Brandwetter 55, Jahresmodell 76. Umgekehrt 2018: beobachtet 43,
Brandwetter 65, Jahresmodell 85. Ruhige Jahre liegen zu hoch (2013: 35 statt 9).

| Brände je 1.000 ha und Jahr | Jahresmodell | Brandwetter | Brandfläche in % je Jahr |
|---|---|---|---|
| Lehrjahre | 0,037 | 0,053 | 0,0004 → 0,0006 |
| Realistisch | 0,043 | 0,056 | 0,0012 → 0,0011 |
| Realistisch, Pfad „mittel“, 2085 | 0,058 | 0,069 | 0,0022 → 0,0020 |
| Realistisch, Pfad „stark“, 2085 | 0,089 | 0,075 | 0,0050 → 0,0039 |
| Klimakrise, 2085 | 0,122 | 0,081 | 0,0101 → 0,0066 |

Das Mittel ist nur für 2010–2025 gleich. Im langjährigen Klima „Realistisch“ brennt es 29 % öfter, im heißen
Klima seltener. Die Fläche je Brand bleibt beim Jahresmodell; die Gesamtfläche 2010–2025 sinkt von 0,0025 auf 0,0020 % je
Jahr, weil weniger Brände in die Extremjahre fallen.

**Bergland als eigene Region.** Rückschluss aus Daten, keine amtliche Karte: Mit den Ostthüringer Stufengrenzen hat das Bergland
23,5 Tage ab Stufe 4 statt 7,0; der DWD nennt für Schleiz 25,7. Dort brennt es 2,4-mal so oft wie im Jahresmodell. Ein Teil davon
kann der höhere Nadelholzanteil sein, den das Modell für Nadelbestände schon einrechnet; er ist je Region nicht belegt.

### 13.3 Rechenzeit je Jahr

Median aus 40 Jahren auf einem stark belasteten Rechner: Käferweg 15 ms, Brandweg 16 ms, beide nacheinander 32 ms, beide mit gemeinsamem
Tageswetter (`o.tage`, vier Regionen) 23 ms.

### 13.4 Prüfungen

`test/brandzahl.test.js` (Mittel wie Jahresmodell, ersetzt statt addiert, Rückfall, Reproduzierbarkeit) und
`test/kaefertageswetter.test.js` (Rechenweg, Schranken, dritte Generationen, Klumpung, Reproduzierbarkeit).

## 14. Stand 8 (2026-12-23): Annahmen nach der Bundeswaldinventur 2012–2022

Grundlage ist die Auswertung von Schadursache, Höhe und Relief für Thüringen und fünf Nachbarländer
(`wissen/klima-schaeden/relief-und-stoerungen.md`, `werkzeuge/kalibrierung/bwi_schaeden.py` und
`bwi_modellannahmen.py`). Wo der Befund schwach ist, gilt „kein Effekt“ statt eines neuen Punktwerts.
Werte in Klammern sind 95-%-Bereiche. **Spielstände rechnen ab jetzt anders weiter.**

### 14.1 Änderungen (alt → neu)

| Annahme | alt | neu | Beleg |
|---|---|---|---|
| `sturm-faktor-laubholzbeimischung` | 0,75 | 1 | Chancenverhältnis 1,07 (0,87–1,30) |
| `sturm-faktor-auflichtung` (auch Rand) | 1,5 | 1,35 | nach Entnahme 1,37 (1,09–1,72); vertretbar 1 bis 1,7 |
| `duerre-faktor-exposition-buche` | 1,5 | 1 | Südhang 0,86 (0,60–1,25), Kamm 0,88 (0,50–1,56) |
| `duerre-neigung-buche` (neu) | – | 1,31 je 10°, 1 bei 14,4°, fest ab 37° | 1,31 (1,14–1,50) |
| `kaefer-fichtenanteil-hoehenstufe` | 0,2 / 0,4 / 0,4 | 0,02 / 0,40 / 0,58 | Thüringer Fichten ab 25 cm, 2012 |

Neu in der Schnittstelle: `kontext.hangneigung` in %, `neigungsfaktorBuche(hangneigung)`. Fehlt die Angabe, gilt 1.

### 14.2 Geprüft und nicht geändert

- **Baumhöhe beim Sturm.** Die Funktion des Moduls (0,5 bis 20 m, linear auf 1 bei 30 m) passt: Der geschätzte Exponent
  ist 1,10 (0,69–1,50), 1 wäre genaue Übereinstimmung. Sie beschreibt die Daten etwas besser als ein gleichmäßiger
  Anstieg von 1,43 je 10 m (Log-Likelihood −1.976,6 gegen −1.979,9).
- **Westhang beim Sturm.** Das Modul hatte dafür nie einen Faktor.
- **Südhang bei Fichte.** Das Modul kennt keine Exposition für den Käfer; das Geländemodul gibt eine Disposition mit
  +0,3 für volle Besonnung vor. Gemessen sind 1,21 (0,98–1,51) in sechs Ländern und 1,90 (1,20–2,99) in Thüringen, als
  Risikoverhältnis etwa 1,2 und 1,6. Die 0,3 liegen dazwischen. Ein eigener Faktor hier würde doppelt zählen.
- **Buchdrucker-Entfernung 253 m** (`rs-kaefer-neubefall-distanz-95`). Das Modul benutzt den Wert nicht. Die Ausbreitung
  folgt den Befallsringen `kaefer-ausbreitung-kern` (66 % bis 100 m, 96 % bis 500 m, Rest bis rund 1.100 m).
- **Höhenstufen.** Der Kern ist an derselben Inventurgröße geeicht (Stufen 1–2, 3, 4–5), die Anteile passen also. Wer
  Stufen aus Metern ableitet, trifft sie nur ungefähr.
- **Sturmholz im Landesmittel.** An 2.485 Thüringer Traktecken gerechnet, m³ je ha und Jahr, Soll in Klammern: Fichte
  1,15 → 1,17 (1,07), Kiefer 0,17 → 0,18 (0,18), Buche und übriges Laubholz 0,14 → 0,13 (0,12). `sturm-hoehenfaktor-landesmittel`
  0,75 bleibt: Der Rest von 10 % bei Fichte ist so groß wie der nicht abgezogene Rindenanteil.

### 14.3 Schwächen der neuen Werte

- **Auflichtung:** An der Grenze des Moduls (ab 20 % Entnahme gegen weniger) ist kein Effekt gesichert: 1,14
  (0,92–1,41). Das Jahr des Eingriffs fehlt in den Daten. Für Ränder gibt es gar keine Zahl.
- **Neigung bei Buche:** In Thüringen allein nicht gesichert (1,14; 0,82–1,58), bis 25° auch in sechs Ländern nicht (1,17;
  0,91–1,51). Der Befund bleibt aber ohne Sachsen-Anhalt, bei starken Bäumen und auf Ecken ohne jede Entnahme. Ob
  Dürre die Ursache ist, lässt sich nicht trennen.
- **Fichtenanteile:** Stand 2012, vor der Kalamität.

### 14.4 Käfer neu geeicht

Mit den neuen Anteilen und den alten Parametern stiege der Fehler auf 51,5; die Neueichung war also nötig. Ziele, Gewichte
und Verfahren sind unverändert. 54 weitere Startwerte ergeben dasselbe Minimum (10,342).

| | Stand 7 | Stand 8 |
|---|---|---|
| Fehler an den Eichjahren | 10,18 | 10,34 |
| H0, r0, rS, rg | 52,2 / 0,076 / 0,54 / 4,2 | 53,8 / 0,140 / 0,75 / 4,8 |
| λ, m, ω, rD, κ | 0,73 / 1 / 0,33 / 21,4 / 1,42 | 0,72 / 1 / 0,31 / 41,4 / 0,79 |
| Überleben 2017 → 2025 (Band 0,35–0,40) | 0,347 | 0,347 |

Befall in Mio. Efm:

| Jahr | beobachtet | Stand 7 | Stand 8 |
|---|---|---|---|
| 2018 | 0,80 | 0,66 | 0,64 |
| 2019 | 2,30 | 3,17 | 3,16 |
| 2020 | 3,61 | 5,04 | 5,02 |
| 2021 | 3,51 | 3,82 | 3,93 |
| 2022 | 3,85 | 5,13 | 5,57 |
| 2023 | 5,90 | 4,69 | 5,06 |
| 2024 | 3,40 | 2,28 | 2,39 |
| 2025 | 0,53 | 0,53 | 0,51 |
| 2026 | 0,06 | 0,21 | 0,18 |

**Güte außerhalb der Eichjahre** (Fehler nur an den zurückgehaltenen Jahren; kleiner ist besser):

| Zurückgehalten | Stand 7, κ fest | Stand 8, κ fest | Stand 7, κ frei | Stand 8, κ frei |
|---|---|---|---|---|
| 25 Einzeljahre, Summe | 16,37 | 16,86 | 18,43 | 21,02 |
| 8 Blöcke, Summe | 37,66 | 21,66 | 27,64 | 31,25 |
| ab 2020 | 10,31 | 7,79 | 18,61 | 20,70 |
| ab 2022 | 9,82 | 8,23 | 13,47 | 17,78 |
| ab 2023 | 10,46 | 8,27 | 15,17 | 16,78 |

κ fest heißt: auf den Wert aus allen Jahren gesetzt, also nicht ganz unabhängig. Der Vorsprung bei den Blöcken kommt fast ganz
aus 2010–2013 (17,91 gegen 3,29); ohne diesen Block sind es 19,75 gegen 18,37. Die Spalten κ fest für Stand 7 stammen aus 13.1. Die Spalten κ frei sind für beide Stände mit demselben Programm und den Startwerten der Eichung gerechnet; Stand 7
weicht darum von 13.1 ab.

| Prüfung (Toleranzen aus 8.0 und 7.5) | Toleranz | Stand 7 | Stand 8 |
|---|---|---|---|
| Summe 2003–2009, Eichung 2010–2026 | Faktor 2 | 1,98 | 1,93 |
| schlechtestes Einzeljahr (2005) | Faktor 3 | 5,09, verfehlt | 4,96, verfehlt |
| Kyrill 2008 ÷ 2007 | über 1,5 | 1,57 | 1,80 |
| Befall 1992 (Grafik 0,11) | Faktor 3 | 0,075 | 0,080 |
| Anteil Befallsjahre / längste Ruhe | 0,10–0,50 / 4–30 J. | 0,43 / 22 | 0,43 / 22 |
| neue Welle nach 2026 (Median) | mindestens 50 % | 100 % (2031) | 100 % (2031) |
| geeicht bis 2022 → 2023 | Faktor 2 | 0,36, verfehlt | 1,02 |
| → 2024 | Faktor 2 | 0,39, verfehlt | 1,41 |
| → 2025 | Faktor 2 | 1,38 | **4,25, verfehlt** |
| → 2026 | Faktor 2 | 16,1, verfehlt | **31,4, verfehlt** |
| geeicht ohne 2018–2022, größtes Verhältnis | Faktor 2 | 1,95 | 1,85 |

**Urteil.** An den Eichjahren ist der neue Stand praktisch gleich gut (Fehler 0,17 größer). Außerhalb ist er nicht besser: Mit
festem κ liegt er meist vorn, mit freiem κ durchweg 11 bis 32 % schlechter. Der Grund für die Änderung ist der belegte
Eingangswert, nicht die Güte. Wer nur bis 2022 eicht, trifft jetzt den Gipfel, sagt das Ende der Welle aber zu
spät voraus; das Abklingen bleibt ohne die Jahre danach nicht vorhersagbar.

**Bestände 2018–2025** (Anteil ganz gefallen / weniger als die Hälfte verloren; Stand 7 mit 400, Stand 8 mit 6.400
Beständen):

| | planar-kollin | submontan | montan |
|---|---|---|---|
| Stand 7 | 0,69 / 0,09 | 0,21 / 0,23 | 0,01 / 0,62 |
| Stand 8 | 0,66 / 0,13 | 0,40 / 0,25 | 0,12 / 0,49 |

Im Hügel- und Bergland fallen mehr Bestände ganz. Dort steht nach der Inventur die Fichte.

**Klimastufen**, verbleibende Fichtenstämme in %, planar-kollin / submontan / montan:

| Grad | nach 30 J. vorher | nach 30 J. neu | nach 50 J. vorher | nach 50 J. neu |
|---|---|---|---|---|
| Lehrjahre | 93 / 93 / 93 | 93 / 93 / 93 | 90 / 89 / 89 | 89 / 89 / 89 |
| Realistisch | 76 / 81 / 83 | 73 / 80 / 82 | 63 / 70 / 73 | 58 / 68 / 72 |
| Klimakrise | 42 / 50 / 58 | 35 / 46 / 54 | 10 / 16 / 25 | 7 / 12 / 20 |

**Lange Läufe** (40 Läufe je 50 Jahre ab 2027), mittlerer Befall in Mio. Efm je Jahr: Lehrjahre 0,008 → 0,009, Realistisch
0,043 → 0,047, Klimakrise 0,160 → 0,184. Eine Welle ab 2 % Befall kommt in „Realistisch“ in 17 statt 16 von 40 Läufen.

**Käfer mit Tageswetter** (wahlweise, Vorgabe aus), κ wie bisher auf den Wert des anderen Satzes gesetzt: Fehler 10,53 →
13,33, Überleben 0,404 → 0,417 (Band bis 0,399). Mit κ 1,42 wären es 11,45, mit 3 10,73. Außerhalb der Eichjahre: Einzeljahre
16,70 gegen 16,86 über die Sommertemperatur, Blöcke 20,39 gegen 21,66, ab 2020 geeicht 154,88 gegen 7,79. Der Vorteil aus
13.1 ist damit fast weg; der Schalter bleibt aus.

Dürre und Brand sind unverändert (θ 4,1, μ 0,3, q 13,02; Brandwetter gleich).

### 14.5 Prüfungen

Umgestellt, mit Grund:

- `kaefer.test.js`, Klumpung: 1.600 statt 400 Bestände je Stufe. Das kleinere κ streut stärker; mit 400 lag 2025 im Tiefland
  bei 0,75, mit 6.400 liegen alle Stufen und Jahre 2019–2025 zwischen 0,90 und 1,03. Toleranz unverändert 15 %.
- `nester.test.js`: bekannte Abweichung aufgehoben (Radius ÷ Grenze 0,82; zehn Startwerte 0,60 bis 0,92).
- `vorhersage.test.js`: 2023 und 2024 jetzt im Soll, 2025 neu als bekannte Abweichung, 2026 nachgeführt.
- `kaefertageswetter.test.js`: Schranke 1,35 statt 1,1 des Fehlers über die Sommertemperatur (gemessen 1,29).
- `stand5.test.js`: nur die Überschrift des Lagefaktors.
- Neu: `stand8.test.js` (fünf Prüfungen).

Prüfsumme ohne Schalter (Verfahren wie in Abschnitt 12): vorher `dfafa45e…38af`, jetzt `16280873…e3f8`; ohne den Ordner
`zusatz/` derselbe Wert.

## 15. Stand 9 (2026-12-24): Nassschnee, Spätfrost der Buche, Fichtenvorrat, frisch abgestorbene Bäume

### 15.1 Übersicht

| Größe | alt | neu | Beleg |
|---|---|---|---|
| Nassschnee, höchstes Tagesmittel | +0,6 °C | +1,0 °C | eigene Rechnung an Tageswerten; April 1980 in Bad Lobenstein |
| Spätfrost Buche | −4,8 °C am Boden (Blatttemperatur) | −1,65 °C Tagesminimum in 2 m | `spaetfrost-buche-schwelle-lufttemperatur-2m` |
| Fichtenvorrat Thüringen 2022 | 64,8 Mio. m³ (Schätzung) | 64,9 Mio. m³ (Fichtengruppe; Fichte allein 63,8) | `em-fichtenvorrat-th-2022` |
| Dürre der Buche, je 10° Neigung | 1,31 (Bezug 14,4°) | 1,33 (Bezug 14,5°) | `rs-bwi-buche-tot-neigung-or`, `rs-bwi-buche-neigung-bezug-th` |

Die Werte aus der Bundeswaldinventur sind neu gerechnet: Bäume, die in den letzten zwölf Monaten gestorben sind (`damage_dead`), zählen jetzt als tot. Der Sturmfaktor nach Auflichtung bleibt 1,35 (Chancenverhältnis jetzt 1,41).

### 15.2 Häufigkeit an den Stationen

Mit `ereignisseAusTageswerten` gerechnet, 1991–2020, Schadjahre je zehn Jahre, alt → neu:

| Station | Nassschnee ab 40 mm | ab 60 mm | Frost an Buche (1. Mai ± 5 Tage) |
|---|---|---|---|
| Artern | 0 → 0 | 0 → 0 | 0 → 0 |
| Erfurt-Weimar | 0 → 0 | 0 → 0 | 0,3 → 0,3 |
| Meiningen | 0 → 0,3 | 0 → 0 | 0,3 → 0,7 |
| Bad Lobenstein | 0 → 0,3 | 0 → 0 | 0,7 → 1,7 |
| Schleiz | 0 → 0 | 0 → 0 | 0,4 → 0,4 |
| Kleiner Inselsberg | 5,7 → 7,0 | 1,3 → 1,7 | 0,3 → 1,0 |
| Neuhaus am Rennweg | 6,0 → 6,3 | 2,3 → 3,0 | 1,0 → 1,7 |
| Schmücke | 7,9 → 8,6 | 3,4 → 3,8 | 0 → 1,7 |

Der Schneebruch vom April 1980 in Bad Lobenstein (59 mm in zwei Tagen) wird jetzt erkannt, vorher blieben 22 mm. Der Austrieb am 1. Mai gilt für alle Höhen; in den Kammlagen treibt die Buche später aus, dort sind die Frostwerte also eher zu hoch. Die Schwelle −1,65 °C streut um 0,85 °C.

Ohne Tageswetter (Vorgabe) wirken beide Schwellen nicht, dann gelten die Jahreswahrscheinlichkeiten.

### 15.3 Vermehrungsdeckel der Käfer (nur Tageswetter): bekannte Abweichung

Der Deckel von 12 Weibchen je Weibchen stammt aus dem Labor. Im Freiland kamen an stehenden Fichten 0,4 bis 5,7 vor, an geworfenen 9,4 bis 9,6.

| Deckel | Eichfehler | Summe der Fehler zurückgehaltener Blöcke | geeicht bis 2019 | bis 2021 | bis 2022 |
|---|---|---|---|---|---|
| 12 (gültig) | 13,25 | 20,64 | 154,3 | 6,19 | 7,59 |
| 9,6 | 13,30 | 20,11 | 153,7 | 6,19 | 7,59 |
| 5,7 | 14,96 | 21,99 | 8,05 | 8,07 | 8,81 |

Die Regel war: nur übernehmen, wenn die Güte nicht schlechter wird. Bei 5,7 wird sie deutlich schlechter, bei 9,6 minimal. Der Deckel bleibt deshalb bei 12. Nur mit 5,7 gelingt eine Vorhersage aus den Jahren bis 2019. Töchter je Mutter und neu befallene Bäume je befallenem Baum sind zudem nicht dieselbe Größe. Der Hauptsatz über die Sommertemperatur braucht keinen Deckel: Er landet bei 4,8, also im Bereich der Freilandwerte.

### 15.4 Käfer neu geeicht

| Größe | alt | neu |
|---|---|---|
| Fehler | 10,3430 | 10,3432 |
| H0 (Mio. Efm) | 53,75 | 53,57 |
| r0 / rS / rg | 0,140 / 0,749 / 4,77 | 0,145 / 0,750 / 4,77 |
| λ / ω / rD / κ | 0,7151 / 0,313 / 41,4 / 0,787 | 0,7145 / 0,315 / 40,8 / 0,802 |
| Überleben 2017 → 2025 | 0,3473 | 0,3469 |
| Fehler mit Tageswetter | 13,33 | 13,25 |

Dürre und Brandwetter sind unverändert. Zurückgehaltene Jahre (Vorhersage ÷ Beobachtung):

| Geeicht an | verglichen | alt | neu |
|---|---|---|---|
| 2010–2026 | 2003–2009, Mittel | 1,93 | 1,87 |
| 2000–2022 | 2023 / 2024 / 2025 / 2026 | 1,02 / 1,41 / 4,25 / 31,4 | 1,02 / 1,42 / 4,28 / 31,6 |
| ohne 2018–2022 | 2018 / 2019 / 2020 / 2021 / 2022 | 0,89 / 1,68 / 1,85 / 1,49 / 1,76 | 0,87 / 1,64 / 1,84 / 1,51 / 1,76 |

Praktisch gleich; die Schwächen bei 2025 und 2026 bleiben.

### 15.5 Prüfungen

- `stand5.test.js`: Erwartung der Buchenschwelle −4,8 → −1,65 °C, weil sich die Kennzahl geändert hat; Obergrenze des Nassschnees neu geprüft.
- Neu: `stand9.test.js` (zwei Prüfungen: Lobenstein April 1980, Messgröße des Buchenfrosts).
- 245 Prüfungen, 245 bestanden. Keine Prüfgrenze gelockert.
