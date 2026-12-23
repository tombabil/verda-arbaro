---
titel: Ausfall- und Schadensraten je Bestand und Jahr für die Simulation
thema: klima-schaeden
status: schaetzung
stand: 2026-12-23
geltung: Thüringen; Ersatzwerte aus Sachsen-Anhalt, Baden-Württemberg, Rheinland-Pfalz und Deutschland
quellen: [tls-2026-schadholz-ursachen, ffk-gotha-2024-bwi4-thueringen, ble-2011-2025-waldbrandstatistik-reihe, ble-2026-waldbrandstatistik-2025, arenhoevel-2017-fichte-thueringen, thueringenforst-2022-waldschutzinfo-sturm, tiebel-2017-strukturelemente-samenausbreitung, albrecht-2009-sturmschaden-versuchsflaechen, kaulfuss-2012-sturmrisiko-senken, kohnle-2023-ausfaelle-douglasie-fichte, hanewinkel-2015-windwurfschaeden, kohnle-2014-hd-wert-schnee, biber-2024-care4cmodel, nwfva-2024-waldzustandsbericht-st, bmleh-2026-wze-2025, fuchs-2024-eschentriebsterben-intensivflaechen, frischbier-2019-anwuchs-baumarten, thueringenforst-2020-geschaeftsbericht-2019, destatis-2026-genesis-41261-holzeinschlag, staupendahl-2011-ueberlebensfunktionen, griess-2012-mischung-resistenz, brandl-2020-ueberleben-baumarten, overbeck-2012-befallsrisiko-harz, baier-2006-forstschutzmeldedienst]
---

# Ausfall- und Schadensraten je Bestand und Jahr

## Kurzfassung

Ein Simulationskern, der je Bestand und Jahr würfelt, braucht Eintrittswahrscheinlichkeiten und Schadensmengen je Hektar. Die amtliche Statistik liefert nur Landessummen. Dieser Eintrag rechnet sie auf die Fläche um und stellt sie neben die wenigen frei lesbaren Modelle aus der Forschung. Die Thüringer Werte sind eigene Rechnungen aus der Einschlagsstatistik 2020–2025 und der BWI 4, also aus einer Kalamitätsphase. Für ruhige Jahre und für die Abhängigkeit von Alter, Höhe und Standort stehen nur Ersatzwerte aus anderen Ländern zur Verfügung. Deshalb hat der Eintrag den Status `schaetzung`.

## Grundlagen

**Zwei Arten von Raten.** Die Einschlagsstatistik misst Schadholz in m³ ohne Rinde, das in einem Jahr geerntet wurde [tls-2026-schadholz-ursachen, Tabelle NT000542]. Geteilt durch die Fläche der Baumartengruppe ergibt das einen mittleren Schadholzanfall je ha. Das ist keine Wahrscheinlichkeit, dass ein bestimmter Bestand getroffen wird. Die Waldzustandserhebung misst dagegen den Anteil der Bäume, die seit dem Vorjahr abgestorben sind [nwfva-2024-waldzustandsbericht-st, PDF-S. 22]. Versuchsflächen und Überlebensfunktionen beschreiben das Risiko eines Bestandes in Abhängigkeit von Alter oder Höhe [biber-2024-care4cmodel, survival_weibull; albrecht-2009-sturmschaden-versuchsflaechen, Tab. 9, S. 91].

**Weibull-Überlebensfunktion.** Staupendahl beschreibt das Überleben eines Bestandes bis zum Alter t mit S(t) = S100^((t/100)^α). S100 ist die Überlebenswahrscheinlichkeit bis Alter 100, α die Form des Risikos: unter 1 hohes Jugendrisiko, über 2 progressiv mit dem Alter steigendes Risiko [staupendahl-2011-ueberlebensfunktionen, Tab. 5, S. 139; übernommen in biber-2024-care4cmodel, Dokumentation und R/risk_models.R]. Die Parameter stammen aus der Waldzustandserhebung Rheinland-Pfalz 1994–2008; die Autoren halten sie für eher optimistisch, weil der Zeitraum vor den Dürrejahren liegt [staupendahl-2011-ueberlebensfunktionen, S. 139–140]. Mischung verbessert das Überleben der Fichte: Auf mittlerem Standort erreichte ein vielfältig gemischter Fichtenbestand das Alter 100 mit 97 statt 80 % Wahrscheinlichkeit [griess-2012-mischung-resistenz, Abstract; Tab. 8]. Ein neueres Modell für ganz Deutschland mit Klimagrößen nennt je Einzelbaum bis Alter 100 Überlebenswahrscheinlichkeiten von 57 % (Fichte), 71 % (Douglasie), 73 % (Kiefer), 77 % (Eiche), 79 % (Buche) und 82 % (Tanne); Wärme senkt das Überleben aller Arten [brandl-2020-ueberleben-baumarten, Abschnitt 3]. Einzelbaum- und Bestandeswerte sind nicht direkt vergleichbar. Die jährliche Ausfallwahrscheinlichkeit im Alter t ist h(t) = 1 − S(t+1)/S(t) (eigene Umformung).

**Nenner der eigenen Rechnungen.** Holzboden Thüringen 534.416 ha, begehbarer Holzboden 527.420 ha, Waldfläche 555.819 ha, Privatwald 249.916 ha; Baumartenanteile am begehbaren Holzboden nach BWI 4 [ffk-gotha-2024-bwi4-thueringen, S. 2–4]. Daraus (eigene Rechnung): Fichte, Tanne und Douglasie 32,0 % = 168.774 ha (sonstiges Nadelholz weist die Quelle nicht gesondert aus; das Kürzel SLN steht dort für sonstiges Laubholz niedriger Lebensdauer); Buche und sonstiges Laubholz einschließlich SLN 37,9 % = 199.892 ha; Kiefer und Lärche 17,7 % = 93.353 ha. Die Gruppen entsprechen den Holzartengruppen der Einschlagsstatistik.

## Zahlen

### Übersicht: Ereignis → Abhängigkeit → Rate → Quelle → Güte

Güte nach der Skala des Parametersatzes: A Thüringer Wert, belegt; B belegt, aber nicht thüringenspezifisch; C Schätzung, Ersatz oder eigene Rechnung mit starken Annahmen. Eigene Rechnungen aus Thüringer Daten sind mit B bewertet, wenn nur einfache Division vorliegt.

| Ereignis | Abhängigkeit | Rate | Quelle | Güte |
|---|---|---|---|---|
| Schadholz gesamt | alle Baumarten, Kalamitätsphase | 7,5 m³ o. R./(ha·a), Spanne 2,7–11,0 (2020–2025) | eigene Rechnung [tls-2026-schadholz-ursachen; ffk-gotha-2024-bwi4-thueringen] | B |
| Schadholz Privatwald | je ha Privatwald | 5,3 m³/(ha·a), Spanne 1,9–7,7 | eigene Rechnung, ebd. | B |
| Borkenkäfer an Fichte | Fichtengruppe, Kalamitätsphase | 19,7 m³/(ha·a), Spanne 7,1–31,3; das sind etwa 2–8 % des Fichtenvorrats je Jahr | eigene Rechnung, ebd.; Vorrat 384 Vfm/ha [arenhoevel-2017-fichte-thueringen, S. 82] | B (Rate), C (Vorratsanteil) |
| Fichte abgestorben | Baumzahl, Nachbarland | Normaljahre bis 2017: 0,2 %/a; Höchstwert 36 % (2023); 2024: 4,8 % | [nwfva-2024-waldzustandsbericht-st, PDF-S. 13] | B |
| Fichtenfläche verloren | ganzes Land | 1,95 %/a (2012–2022) | eigene Rechnung [ffk-gotha-2024-bwi4-thueringen, S. 3] | B |
| Bestandesausfall nach Alter | Weibull, Fichte α 2,78, S100 0,726 | 0,36 %/a (Alter 60), 0,60 % (80), 0,89 % (100), 1,23 % (120) | eigene Rechnung mit Parametern nach [staupendahl-2011-ueberlebensfunktionen, Tab. 5] | C |
| Bestandesausfall nach Alter, andere Arten | Weibull, Alter 100 | Buche 0,06 %/a, Eiche 0,08 %/a, Kiefer 0,20 %/a, Douglasie 0,28 %/a | ebd. | C |
| Sturm, Grundlast | alle Baumarten, Jahre ohne Großsturm | 0,42 m³/(ha·a), Spanne 0,15–0,94 | eigene Rechnung [tls-2026-schadholz-ursachen] | B |
| Sturm, Grundlast nach Baumart | Fichtengruppe / Kiefer-Lärche / Buche-Laubholz | 1,07 / 0,18 / 0,12 m³/(ha·a) | eigene Rechnung, ebd. | B |
| Großereignis Sturm oder Schnee (≥ rund 1 Mio. fm im Land) | Thüringen 1946–2025 | 0,063–0,075 Ereignisse/a (5–6 in 80 Jahren); Schneebruch allein 0,025/a | eigene Rechnung [arenhoevel-2017-fichte-thueringen, S. 83, Tab. 2; thueringenforst-2022-waldschutzinfo-sturm, S. 2] | C |
| Schwere eines Großsturms | Kyrill 2007 | rund 2 % des Holzbodens geschädigt, 1,2 % Kahlfläche, 3 Mio. fm (amtlich 2007 Wind/Sturm 3,52 Mio. m³ ohne Rinde, alle Stürme des Jahres; Menge umstritten) | eigene Rechnung [tiebel-2017-strukturelemente-samenausbreitung, S. 1; arenhoevel-2017-fichte-thueringen, S. 83; destatis-2026-genesis-41261-holzeinschlag, Tabelle 41261-0012] | B |
| Sturm nach Höhe | Oberhöhe | deutliche Zunahme ab 20 m, gleichbleibend hoch ab etwa 30 m | [kaulfuss-2012-sturmrisiko-senken, Abschnitt Baumhöhe] | B |
| Sturm nach Höhe, Modell | Fichte, logistisch, je Aufnahmeintervall | Logit −3,65 + 0,04·h100 − 1,86·Bestockungsgrad + … ; flächiger Schaden: −21,18 + 0,339·h100 + 7,92·hd-Wert | [albrecht-2009-sturmschaden-versuchsflaechen, Tab. 9, S. 91; Tab. 11, S. 95] | C |
| Sturm nach Baumart | gleiche Höhe | Fichte > Tanne/Douglasie > Kiefer/Lärche > Buche/Eiche | [hanewinkel-2015-windwurfschaeden, S. 119, Abb. 2; kohnle-2023-ausfaelle-douglasie-fichte, Abschnitt Sturm] | B |
| Ausfall gesamt, bewirtschaftete Bestände | Versuchsflächen 1981–2022 | 0,8 %/a der Grundfläche | [kohnle-2023-ausfaelle-douglasie-fichte, Abschnitt Überblick] | B |
| Trockenschäden Buche | Buche und sonstiges Laubholz | 0,62 m³/(ha·a), Spanne 0,04–1,31 (2020–2025); 2019 rund 1 Mio. fm Altbuchen | eigene Rechnung [tls-2026-schadholz-ursachen]; [thueringenforst-2020-geschaeftsbericht-2019, Vorwort] | B |
| Buche abgestorben | Baumzahl, Nachbarland | bis 2019 höchstens 0,4 %/a, 2020 2 %, 2024 0,37 % | [nwfva-2024-waldzustandsbericht-st, PDF-S. 15] | B |
| Kiefer, Eiche abgestorben | Baumzahl, Nachbarland | Kiefer Mittel 0,4 %/a (max. 1,7 %); Eiche Mittel 0,7 %/a (max. 2,8 %) | [nwfva-2024-waldzustandsbericht-st, PDF-S. 11, 17] | B |
| Schneebruch, Grundlast | alle Baumarten | 0,017–0,024 m³/(ha·a) (2024, 2025) | eigene Rechnung [tls-2026-schadholz-ursachen] | B |
| Schneebruch nach Bestand | h/d-Wert | Anfälligkeit steigt mit dem h/d-Wert, dann Plateau (keine Zahlen) | [kohnle-2014-hd-wert-schnee, Abschnitt Einfluss H/D-Wert] | C |
| Waldbrand, Häufigkeit | Thüringen 2010–2025 | 0,056 Brände je 1.000 ha und Jahr (2010–2017: 0,037; 2018–2025: 0,076); Bund 0,099 | eigene Rechnung [ble-2011-2025-waldbrandstatistik-reihe; ble-2026-waldbrandstatistik-2025, Übersicht 7] | B |
| Waldbrand, Fläche | Thüringen 2010–2025 | 0,44 ha je Brand; 2,5·10⁻⁵ verbrannter Flächenanteil je Jahr (Bund 7,8·10⁻⁵) | eigene Rechnung, ebd. | B |
| Eschentriebsterben | Esche, Altbäume auf Intensivflächen | 10,4 % in 2,5 Jahren zusammengebrochen, rund 4,3 %/a | [fuchs-2024-eschentriebsterben-intensivflaechen, S. 9]; Jahresrate eigene Rechnung | B |
| Ausfall von Pflanzungen | heimische Arten, erste vier Jahre | 9 %/a in Jahr 1–2, 1,1 %/a in Jahr 3–4; nach vier Jahren 77 % am Leben | [frischbier-2019-anwuchs-baumarten, Tab. 4, S. 11] | B |
| Ausfall von Pflanzungen, Thüringer Standort | Oldisleben, alle Arten | 14 %/a in Jahr 1–2, 2,4 %/a in Jahr 3–4 | ebd. | A/B |

### Thüringen: Schadholz je ha nach Jahr (eigene Rechnung)

| Jahr | gesamt je ha Holzboden | Insekten je ha Fichtengruppe | Sturm je ha Fichtengruppe | Trockenheit je ha Buche/Laubholz |
|---|---|---|---|---|
| 2020 | 8,10 | 16,8 | 1,24 | 1,31 |
| 2021 | 7,00 | 19,2 | 0,38 | 0,78 |
| 2022 | 7,59 | 18,8 | 2,57 | 0,63 |
| 2023 | 11,02 | 31,3 | 0,55 | 0,90 |
| 2024 | 8,60 | 25,1 | 1,00 | 0,09 |
| 2025 | 2,72 | 7,1 | 0,68 | 0,04 |

Alle Werte in m³ o. R. je ha und Jahr. Rechenweg: Schadholzmenge der Holzartengruppe [tls-2026-schadholz-ursachen, Tabelle NT000542] geteilt durch die Fläche der Gruppe nach BWI 4 (Stand 2022). Weil die Fichtenfläche nach 2022 weiter geschrumpft ist, unterschätzt der feste Nenner die Werte 2023–2025.

## Streitpunkte

- **Welcher Zeitraum ist „normal“?** Die Thüringer Zahlen stammen aus der schwersten Kalamität seit Beginn der Statistik. Vor 2018 machten zufällige Nutzungen in Thüringen im Mittel 10–20 % des Einschlags aus [arenhoevel-2017-fichte-thueringen, S. 84]. Für ruhige Jahre passen eher die Fichten-Absterberate von 0,2 %/a [nwfva-2024-waldzustandsbericht-st, PDF-S. 13] und die Ausfallrate von 0,8 %/a auf Versuchsflächen [kohnle-2023-ausfaelle-douglasie-fichte, Abschnitt Überblick].
- **Douglasie und Sturm.** Auf baden-württembergischen Versuchsflächen war der Anteil sturmgeschädigter Douglasien höher als bei Fichte (4,2 gegenüber 2,0 % aller Messungen) [albrecht-2009-sturmschaden-versuchsflaechen, Tab. 1, S. 32]. Der Autor führt das eher auf Standorte zurück und hält eine generell höhere Gefährdung für nicht belegt; Kohnle findet 2011–2020 eher geringe Douglasienausfälle, aber in einem Jahrzehnt ohne Orkan [kohnle-2023-ausfaelle-douglasie-fichte, Abschnitt Sturm]. Die Weibull-Parameter nach Staupendahl und Zucchini geben der Douglasie ein deutlich geringeres Risiko als der Fichte [biber-2024-care4cmodel].
- **h/d-Wert.** Für Schnee ist der h/d-Wert der beste Weiser [kohnle-2014-hd-wert-schnee]; für Sturm sind die Befunde widersprüchlich, die Höhe wirkt stärker [hanewinkel-2015-windwurfschaeden, S. 119–120; albrecht-2009-sturmschaden-versuchsflaechen, Tab. 9].

## Bedeutung für Waldbesitzer

In einer Fichtenkalamität fällt je ha Fichte rund das Doppelte des jährlichen Zuwachses als Käferholz an (eigene Gegenüberstellung: 19,7 m³ o. R. je ha und Jahr gegenüber einem Fichtenzuwachs von 11,5 m³/ha·a nach BWI 4 [ffk-gotha-2024-bwi4-thueringen, S. 9]). Laubholzbestände tragen ein Vielfaches weniger Risiko. Waldbrand ist in Thüringen selten: Rechnerisch brennt ein bestimmter Hektar im Mittel einmal in rund 40.000 Jahren (Kehrwert von 2,5·10⁻⁵, eigene Rechnung), in den Jahren 2018–2025 einmal in rund 23.000 Jahren.

## Bedeutung für die Simulation

**Für die Simulation.** Vorschlag für den Jahresschritt je Bestand (Modellannahme, nicht Quelle):

1. **Hintergrundsterblichkeit** nach der Weibull-Funktion je Baumart und Alter (Kennungen `rn-weibull-*`), bei Mischbeständen anteilig.
2. **Kalamitätszustand** des Landes als Zufallsprozess: Normaljahr oder Kalamitätsjahr. Im Kalamitätsjahr Insektenschaden der Fichte nach der Spanne `rn-insekten-je-ha-fichte-2020-2025-th` (6–28 m³/ha·a); im Normaljahr nach der Fichten-Absterberate 0,2 %/a (`rn-absterberate-fichte-mittel-bis-2017-st`). Die Dauer einer Kalamitätsphase lässt sich an 2018–2025 eichen (siehe `schadholz-kalamitaet-2018-2025`).
3. **Sturm** zweistufig: jährliche Grundlast nach Baumart (`rn-wind-je-ha-*`); dazu ein Großereignis mit Wahrscheinlichkeit 0,06–0,075 je Jahr (`rn-grossschaden-haeufigkeit-1946-2025-th`), das je Bestand mit einer Trefferwahrscheinlichkeit von rund 2 % (Kyrill) wirkt; Trefferwahrscheinlichkeit steigt ab 20 m Oberhöhe und ist ab 30 m maximal (`rn-sturm-oberhoehe-*`), Reihung der Baumarten nach Hanewinkel. Die logistischen Koeffizienten von Albrecht (`rn-sturm-logit-*`) beziehen sich auf mehrjährige Aufnahmeintervalle und dürfen nur relativ (als Chancenverhältnis je m Höhe) verwendet werden.
4. **Trockenschäden Buche**: in Dürrejahren 0,7–1,4 m³/ha·a, sonst unter 0,1 (`rn-trockenheit-je-ha-buche-slh-2020-2025-th`).
5. **Waldbrand**: Bernoulli-Wurf je ha mit 2,5·10⁻⁵ (Spanne 0,5–4,4·10⁻⁵) je Jahr (`rn-waldbrand-flaechenanteil-2010-2025-th`); in Nadelholz höher gewichten (2025 entfielen 98 % der Thüringer Brandfläche auf Nadelholz, siehe `waldbrand`).
6. **Esche**: 4,3 %/a Ausfall der Altbäume (`rn-esche-zusammenbruch-jaehrlich`), auf vernässten Standorten höher.
7. **Pflanzungen**: in den ersten beiden Jahren 9–14 %/a Ausfall, danach 1–2,5 %/a (`rn-anwuchs-*`); Mäuse und Verbiss getrennt nach `maeuse-in-kulturen` und `../wild-jagd/wildeinfluss-verjuengung`.

Alle Kennzahlen stehen in `wissen/zahlen/risikoraten-nebenkosten.json` (Präfix `rn-`).

## Offene Fragen

- Thüringer Schadholz nach Ursache vor 2006: GENESIS-Online (Tabelle 41261-0012) beginnt mit 2006. Für den Buchdrucker gibt es eine Meldereihe ab 1967 als Grafik [baier-2006-forstschutzmeldedienst, Abb. 4]; für Sturm fehlt sie weiter.
- Befallsrisiko der Fichte nach Alter, Höhenlage und Trockenheit: kein frei lesbares Modell gefunden. Das Harzmodell von Overbeck und Schmidt (2012) ist gelesen, aber nicht frei zugänglich; es liefert Befallsanteile nach Alter (12,2 % bei 30–60 Jahren, 42,1 % bei 91–120 Jahren) und die Richtung der Effekte [overbeck-2012-befallsrisiko-harz, Tab. 2].
- Staupendahl und Zucchini (2011), Griess et al. (2012) und Brandl et al. (2020) sind gelesen; die Weibull-Parameter sind am Original bestätigt. Offen ist, wie stark die Dürrejahre ab 2018 die Werte verschieben; keine der drei Arbeiten enthält sie.
- Auswertung der Kyrill-Schäden in Thüringen (Clasen et al. 2008) nicht gefunden.
- Kalamitätsanteile am Einschlag nach Betriebsgröße aus dem Testbetriebsnetz: im Bundesbericht nicht ausgewiesen.
- Ausfall von Kulturen in den Dürrejahren 2018–2020 in Prozent: keine Thüringer Zahl gefunden.
