# Prüfbericht Ereignismodul

Stand: 2026-12-19. Alle Werte lassen sich mit `node --test simulation/ereignisse/test/` und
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
