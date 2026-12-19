# Prüfbericht Ereignismodul

Stand 1: 2026-12-19 (Abschnitte 1–5). Stand 2: 2026-12-20 (Abschnitt 6, am Ende). Alle Werte lassen sich mit `node --test simulation/ereignisse/test/` und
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
