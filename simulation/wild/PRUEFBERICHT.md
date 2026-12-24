# Prüfbericht Wildmodul

Stand 2026-12-19, erste Fassung. Alle Tests: `node --test simulation/wild/test/` (33 Tests, alle bestanden). Die Prüfwerte unten stammen aus denselben Funktionen.

**Hinweis 23.12.2026:** Zahlen mit Reh 3,35 / 6,28 und Schwarzwild 0,84 oder 2,09 in den Abschnitten 1 bis 18 sind der Stand ihrer Zeit. Die Jagdstrecke ist seither berichtigt; gültig sind Reh 2,94 / 5,51 und Schwarzwild 2,37 / 2,31 (Abschnitt 19).

Vorweg: Viele Prüfungen sind **Konsistenzprüfungen**, keine unabhängigen Bestätigungen. Die Referenzdichten sind aus den Strecken zurückgerechnet; dass die Strecke im Gleichgewicht wieder herauskommt, beweist nur, dass die Rechnung stimmt. Unabhängig geprüft sind nur die Literatur-Zuwachsraten, die Abschusswirkung aus der Weisergatterstudie (Größenordnung) und die Richtung der Zaunversuche.

## 1. Bestand und Strecke

| Prüfung | Soll | Ist | Art der Prüfung |
|---|---|---|---|
| Rehwildstrecke bei stabilem Bestand | 2,96–3,08 (Bezirke ohne Landesforst) bis 5,81–6,27 (Landesjagdbezirke) Stück/100 ha; Landesmittel 3,35 | 3,35 | Konsistenz |
| Rotwildstrecke in Einstandsgebieten | 1,27–1,57 Stück/100 ha | 1,41 | Konsistenz |
| Schwarzwildstrecke | 1,49 Stück/100 ha (2013/14) | 1,49 | Konsistenz |
| Rehdichte für die Strecke der Landesjagdbezirke | Strecke 5,8–6,3 | mit Äsungsindex 1,79: im Soll; mit Äsungsindex 1: 4,34 | Konsistenz; zeigt Einfluss der Kapazitätsannahme |
| Zuwachs Reh je Frühjahrsbestand | 60 % (Literatur) | 60 % bei geringer Dichte | unabhängig, deckungsgleich mit der Verordnung |
| Zuwachs Rot je Frühjahrsbestand | 40 % (Literatur) | 37,5 % | unabhängig, −6 % |
| Wildbret je erlegtes Stück (Mittel nach Abschussklassen) | keine belegte Mittelzahl | Reh 11,4 kg, Rot 56,4 kg, Schwarz 26,8 kg | Plausibilität |

Abgeleitete Referenzdichten (Frühjahr, Stück/100 ha): Reh 6,28, Rot 4,23 (in Einstandsgebieten), Schwarz 0,84. Dam- und Muffelwild: keine.

Befunde:

- **Schwarzwild**: Mit 200 % Zuwachs ergibt die Strecke nur 0,84 Stück/100 ha im Frühjahr. Der Zuwachs schwankt mit der Mast zwischen 50 und 250 % (`wi-zuwachs-schwarzwild-mast-spanne`); bei schwacher Mast wäre die rückgerechnete Dichte dreimal so hoch. Eine Mastabhängigkeit ist nicht eingebaut.
- **Rotwild-Gliederung**: Mit der Richtwert-Gliederung der Verordnung (40 % Kälber, 40 % weiblich, 20 % männlich) und gleichbleibendem Abschuss in Höhe des Gleichgewichts bricht ein großes, isoliertes Rotwildvorkommen im Modell in 40 Jahren zusammen (4,23 → 0,15). Grund: Das Modell kennt keine höhere natürliche Sterblichkeit der Hirsche, also verschiebt sich das Geschlechterverhältnis, der Zuwachs sinkt, der feste Abschuss bleibt. Wirkliche Pläne werden alle drei Jahre an den Bestand angepasst. Der landesübliche Standardabschuss des Moduls nimmt deshalb beide Geschlechter zu gleichen Teilen; die Verordnungsgliederung gilt nur, wenn der Spieler eine Stückzahl vorgibt.
- **Kapazität**: Sie ist eine Spielannahme und dämpft den Zuwachs schon bei Referenzdichte um 11 %. Das ist in der Rückrechnung berücksichtigt, macht aber jede Dichte über dem Landesmittel weniger produktiv, solange der Äsungsindex 1 bleibt.

## 2. Kleinflächen-Effekt

Dreifacher, kein und doppelter Rehabschuss über 30 Jahre bei Eigenjagd (künstlich erzwungen), Umland landesüblich (6,28):

| Fläche | Austauschanteil e | kein Abschuss | doppelt | dreifach |
|---|---|---|---|---|
| 5 ha | 0,986 | 6,31 | 6,25 | 6,22 |
| 20 ha | 0,946 | 6,41 | 6,15 | 6,02 |
| 75 ha | 0,824 | 6,79 | 5,77 | 5,25 |
| 300 ha | 0,539 | 8,56 | 3,64 | 3,39 |
| 1.000 ha | 0,260 | 12,74 | 1,63 | 1,63 |

Stand bis 21.12.2026; neue Werte in Abschnitt 10.1. Soll erfüllt: Auf 5 ha ändert sich die Dichte um höchstens 1 %. Auf 75 ha (Mindestgröße der Eigenjagd) wirkt der eigene Abschuss schon spürbar, aber gedämpft. Grundlage ist das Rehstreifgebiet von 351 ha aus einem Nationalpark mit geringer Dichte; in dichteren Beständen sind Streifgebiete vermutlich kleiner (nicht belegt), dann wirkt eigener Abschuss auf mittleren Flächen stärker.

## 3. Verbiss

| Prüfung | Soll | Ist | Art |
|---|---|---|---|
| Leittriebverbiss bei Verbissdruck 1 | Thüringen 2013: Fichte 7,1, Kiefer 13,1, Lärche 15,2, Buche 16,9, Eiche 41,4, Edellaub 56,6, sonst. Laub 44,7 % | genau diese Werte | Eichung |
| Mischbaumarten zusammen | 44,2 % | 39,5 % (Mittel der vier Inventurgruppen, gleich gewichtet); 31,2 % im Gutachten mit Tanne und Douglasie | Abweichung: Gewichtung der Inventur unbekannt |
| Rangfolge der Arten | Edellaub > Eiche > Tanne ≥ Buche > Fichte | erfüllt | qualitativ |
| Abschuss 8 Rehe/100 ha senkt Verbiss (Weisergatter) | −15 Pp. Edellaub, −10 Pp. sonst. Laub | 100 ha: −7,7 / −6,3; 300 ha: −17,1 / −13,8; 1.000 ha: −30,0 / −23,6 (nach 10 Jahren) | unabhängig, Größenordnung; Reviergrößen der Studie unbekannt |
| Verbiss nach Lage | – | nur Reh: Eiche 31 %, Mischbaumarten 23 %; Landesmittel: 41 % / 31 %; Rotwildgebiet: 68 % / 52 % | Plausibilität |

Befunde:

- Die Dichte-Verbiss-Beziehung ist nicht belegt. Die Schwarzwälder Studie fand für Buche, Fichte, Esche und Vogelbeere keinen Zusammenhang mit der Rehhäufigkeit, nur für Tanne. Die Weisergatterstudie zeigt eine Wirkung des Abschusses nur unter einem Jagdregime mit Ziel Verbisssenkung. Das Modul rechnet überall mit einer Wirkung der Dichte; das überschätzt vermutlich die Steuerbarkeit über den Abschuss.
- In Rotwildgebieten liegt der Verbiss im Modell weit über dem Landesmittel, weil Rotwild mit dem Gewicht 3,1 Rehe zählt. Landeswerte nur für Rotwildgebiete fehlen zur Prüfung.
- Verbiss 2013 und Dichte 2022 stammen aus verschiedenen Jahren; die Rehwildstrecke stieg dazwischen von 36.681 auf rund 52.900 Stück.

## 4. Verbiss-Testfälle aus dem Verjüngungseintrag

Geprüft mit einer Attrappe der Kopplung (`test/hilfen.js`: gleiches Grundwachstum aller Arten, Faktoren wie in KOPPLUNG.md), weil der Kern die Faktoren noch nicht annimmt.

| Testfall | Soll | Ist |
|---|---|---|
| 14: Mischverjüngung Buche/Eiche/Edellaub, Verbiss Thüringen 2013, ohne Zaun gegen Zaun, 40 Jahre | Eiche- und Edellaubanteil fällt deutlich, Buchenanteil steigt; Ausmaß nicht belegt | Einwuchsanteile ohne Zaun Buche 49 %, Eiche 32 %, Edellaub 18 %; im Zaun je 33 %. absoluter Einwuchs gegenüber Zaun: Eiche −41 %, Edellaub −66 %, Buche −11 % |
| Tanne, Zaun gegen ungeschützt (Bergmischwald, 20 Jahre) | Überleben 88 % gegen 12 %, Höhenzuwachs 21 gegen 2–4 mm/a | Rotwildgebiet bei Referenzdichten: relatives Überleben 0,40 (Soll 0,14), Zuwachsfaktor 0,17 (Soll 0,1–0,2); nur Reh: 0,84 und 0,68 |
| Zaun ohne Wartung | BWI: Zäune im Mittel wenig wirksam | Wirksamkeit 0,955 → 0,47 nach 5, 0,23 nach 10 Jahren; mit Wartung 0,86 nach 10 Jahren |

Befunde:

- Beim Eichenanteil im Testfall 14 hängt das Ergebnis an der Attrappe: Weil Edellaub noch stärker verbissen wird, bleibt der relative Eichenanteil fast gleich, während die absolute Eichenverjüngung sinkt. Mit dem echten Kern (Buche wächst im Schatten schneller als Eiche) wird die Entmischung stärker ausfallen.
- Die Tannenmortalität ist bei landesüblichen Dichten deutlich schwächer als im Bergmischwald-Versuch. Dort war der Wildeinfluss offenbar sehr hoch (Verbissprozent je Jahr unbekannt). Das Zusatzsterben ist an diesem einen Versuch geeicht; für andere Arten gibt es keinen Beleg.

## 5. Schäle

Bei Rotwild-Referenzdichte entsprechen die neuen Schälschäden je Jahr den Thüringer Werten 2013 (Fichte 5,2, Buche 1,6, Edellaub 14,1 %); das ist die Eichung (`sa-schaele-bezug`). Im Landesmittel (Rotwild auf 21 % der Fläche) ergibt das 1,1 / 0,3 / 3,1 %. Ob die Inventur die Werte je Jahr oder je Aufnahmeperiode angibt, ist offen; im zweiten Fall überschätzt das Modul die Schäle um den Faktor der Periodenlänge.

## 6. Determinismus

Ohne Zufall sind zwei Läufe gleich; mit Zufall gleicher Startwert gleich, anderer Startwert verschieden; der stochastische Zuwachs liegt im Mittel von 300 Ziehungen weniger als 5 % neben dem Erwartungswert.

## 7. Offene Prüfungen

- Gegen den echten Kern, sobald er die Faktoren annimmt (KOPPLUNG.md).
- Gegen gemessene Dichten (Fotofallen, Göttinger Schalenwildmonitoring im Thüringer Wald) und Thüringer Verbiss- und Schälwerte nach 2013.
- Gewichtung der Mischbaumarten im Thüringer Gutachten.

## 8. Wildkopplung 2: Verbiss an gemessenen Pflanzenzahlen (2026-12-20)

Anlass: Im gekoppelten Betrieb wirkten Zaun und Bejagung fast nicht (Kern-Prüfbericht 13.1, Betriebs-Prüfbericht 12.1). Ursache war die Verdünnung `Angebot^(−0,5)` mit einer Bezugsgröße von rund 142 Pflanzen/ha in Äserhöhe; eine Pflanzung von 2 750/ha trieb den Faktor an die Untergrenze 0,25. Gemessene Pflanzenzahlen fehlten.

### 8.1 Daten

| Quelle | erreichbar | genutzt |
|---|---|---|
| BWI-Verjüngungsaufnahme über die offene Web-API (`inventory_archive.regeneration`, `derived.regeneration`, `plot.fence_regeneration`; CC BY-SA 4.0, `thuenen-2026-bwi-rohdaten-api`) | ja, ohne Anmeldung | Thüringen (BWI 2002, 2012, CI 2017, 2022 geladen; 2012 und 2022 ausgewertet) sowie Hessen, Bayern, Sachsen, Sachsen-Anhalt, Niedersachsen (2012, 2022). Werkzeuge `werkzeuge/kalibrierung/lade_bwi_verjuengung.py`, `bwi_verjuengung.py`; zwei Läufe byte-gleich |
| BWI-Ergebnisdatenbank bwi.info | nicht abgefragt | – (die Rohdaten tragen weiter) |
| Thüringer Verbiss- und Schälgutachten nach 2013 | nicht gefunden (Landtagsdrucksachen nennen die Erhebung 2022, keine Werte) | – |
| Kontrollzaunverfahren Brandenburg (`mil-bb-2010-lage-forstwirtschaft-2007-2009`) | ja | 12 000 Pflanzen/ha im Zaun, ohne Zaun 36 % weniger nach 6 Jahren, 43 % weniger in 20–39 cm |
| Weisergatter Naturwälder NW-FVA (Meyer und Richter, AFZ 3/2013) | ja, Zahlen nur in einer Abbildung | nur qualitativ (ohne Zaun meist deutlich weniger Pflanzen und Arten); kein Steckbrief |
| Weisergatter Bödeker u. a. 2023, Zaunversuch Elkateb 2009, Forstliches Gutachten Bayern 2024 | schon in der Wissensbasis | Prüfsteine |

### 8.2 Gemessene Werte (BWI, Thüringen, begehbarer Holzboden)

Überholt: Die Klasse 20–50 cm ist hier durchgehend mit 2 m Kreisradius gerechnet, die Verbissprozente sind nicht nach Kreisfläche gewichtet. Gültige Zahlen in Abschnitt 20.

Pflanzen je ha (Mittel über alle 2 621 bzw. 2 589 Traktecken, Probekreis r = 2 m) und Leittriebverbiss (Terminalknospe in den letzten 12 Monaten, 20–130 cm, ungezäunt ohne Einzelschutz):

| Art | 20–50 cm 2022 | 50–130 cm 2022 | über 130 cm 2022 | Leittriebverbiss 2022 % (Pflanzen) | 2012: einfach / mehrfach % |
|---|---|---|---|---|---|
| Buche | 543 | 1 043 | 1 145 | 11,9 (5 176) | 3,5 / 8,8 |
| Eiche | 99 | 51 | 15 | 30,5 (456) | 11,7 / 38,7 |
| Edellaubholz (ALH) | 734 | 601 | 300 | 25,7 (4 376) | 9,9 / 42,5 |
| sonstiges Laubholz (ALN) | 188 | 242 | 197 | 33,5 (1 389) | 15,9 / 24,7 |
| Fichte | 580 | 862 | 432 | 1,1 (4 667) | 1,6 / 2,1 |
| Kiefer | 40 | 41 | 31 | 5,9 (253) | 2,1 / 1,2 |
| Lärche / Tanne / Douglasie | 3 / 4 / 1 | 5 / 2 / 5 | 8 / 2 / 3 | zu wenige (25 / 14 / 18); sechs Länder: 6,1 / 14,1 / 7,5 | – |
| alle | 2 192 | 2 851 | 2 132 | – | – |

- Pflanzen 20–130 cm: **5 043/ha** (2012: 5 767); auf 58 % der Traktecken steht mindestens eine. Nachbarländer 2022: Sachsen 5 803, Bayern 4 352, Niedersachsen 3 727, Hessen 3 726, Sachsen-Anhalt 3 436. Nach Grundfläche des Oberstands 3 842–6 116/ha ohne deutlichen Gang, nach Bestandestyp 3 242 (Lärche) bis 7 962 (Edellaub; Buche 7 777, Fichte 3 761).
- **Verdünnung**: Elastizität des Leittriebverbisses (Logit) nach der Pflanzenzahl am Trakteck, Art als Faktor: sechs Länder 2022 **−0,119 ± 0,024**, 2012 −0,079 ± 0,036; Thüringen allein −0,066 ± 0,073 (2022) bzw. −0,166 ± 0,075 (2012). Zehnmal mehr Pflanzen senken den Verbiss um rund 24 %. Nach Klassen der Pflanzenzahl (sechs Länder, alle Arten): unter 2 000/ha 23,8 %, 5 000–10 000 20,7 %, über 50 000 14,4 %; keine Sättigung erkennbar.
- **Seltenheit**: Bei gegebener Pflanzenzahl werden seltene Arten mehr verbissen (Elastizität des Anteils der Art −0,123 ± 0,022, sechs Länder 2022); in Thüringen allein und 2012 nicht nachweisbar (0,035 ± 0,081; 0,007 ± 0,038).
- **Zaun in der BWI** (sechs Länder 2022, 855 gezäunte gegen 25 274 ungezäunte Traktecken): Leittriebverbiss gezäunt/ungezäunt Buche 11,0/13,9, Eiche 14,0/29,2, Edellaub 28,8/30,0, sonstiges Laub 19,7/28,4, Tanne 9,0/14,1 %. Im Zaun stehen mehr Eichen (über 130 cm 286 gegen 43/ha) und Tannen; das ist ein Querschnitt und durch Pflanzung im Zaun verzerrt, kein Zaunversuch.
- **BWI 2022 gegen Verbissinventur 2013**: Edellaub 25,7 gegen 56,6 %, Eiche 30,5 gegen 41,4 %, Buche 11,9 gegen 16,9 %, Fichte 1,1 gegen 7,1 %. Die BWI 2012 mit einfachem und mehrfachem Verbiss zusammen (Edellaub 52,4, Eiche 50,4, Buche 12,3 %) liegt nahe an der Inventur 2013. Ob 2022 ein Rückgang ist oder am geänderten Schlüssel liegt (2022 kein „mehrfach“), bleibt offen; Bayern sank 2021 → 2024 über alle Arten von 36,9 auf 20,6 %.

### 8.3 Neue Kopplung

Verbissdruck je Pflanze = Wilddichte (gewichtet) × Artenrate aus der BWI 2022 × schwache Verdünnung `Angebot^(−0,119)`. Das Angebot zählt zur Kernschicht die gemessenen Pflanzen, die die Schicht nicht führt: `Angebot = (S + max(0, 5 043 − S_ref)) / 5 043`. Eine Pflanzung von 2 750/ha ergibt Angebot ≈ 1,5 und senkt den Verbiss um rund 5 % (vorher: auf ein Viertel). Schnittstellen unverändert; Betrieb und Kern-Code (außer Kommentar) unverändert. Wirkungskette (Zuwachsfaktor `1 − p·L`, Zusatzsterben `c·p²`) unverändert und an den Zaunversuchen geprüft (8.5).

Kalibrierziele: Leittriebverbiss BWI 2022 je Art (genau getroffen), Elastizität der Pflanzenzahl. Unabhängige Prüfsteine: Zaunversuch Elkateb (Tanne 0,14, Buche ohne Unterschied), Kontrollzaun Brandenburg (0,64 nach 6 Jahren), Zaun in der BWI, Verbissinventur 2013, Weisergatter Bödeker (Abschusswirkung).

### 8.4 Offen geänderte Tests

| Test | vorher | jetzt | Grund |
|---|---|---|---|
| Zahlen unverändert (einheiten) | `referenz.eiche = 0,414` | `referenz2013.eiche`; zusätzlich BWI-Kennungen und δ | Rechenweg auf BWI umgestellt |
| Präferenz (einheiten) | Edellaub > Eiche > Tanne/Buche > Fichte | [Kalibrierziel] sonst. Laub > Eiche > Edellaub > Buche ≈ Tanne > Fichte | Rangfolge der BWI 2022 Thüringen |
| Verbissprozente = 2013 (pruefung) | genau 2013 | [unabhängig] bekannte Abweichung: Edellaub Modell/2013 = 0,45 (Band 0,35–0,6), Mischbaumarten 24,0 statt 44,2 (Band 18–30) | 2013 ist jetzt Vergleich |
| Weisergatter (pruefung) | Rangfolge Edellaub > sonst. Laub | Laub > Nadel; Edellaub/sonst. Laub = 0,77 als bekannte Abweichung (Band 0,6–1) | BWI widerspricht Bödeker in der Rangfolge; Beträge −8,1 / −10,5 Pp. bleiben im Soll |
| Testfall 14 (pruefung) | Mindestabstände 0,1 / 0,05 / 0,1 | Richtung Pflicht; Abstände 0,05 / 0,02 / 0,05 als bekannte Abweichung | geringerer Verbiss |
| Tanne (pruefung) | – | unverändert, besteht (0,58; Zuwachs 0,45) | |

Neu: `test/kopplung.test.js` (9 Tests), Prüfläufe `test/kopplungslauf.js`, Tabellen `node simulation/wild/test/bericht_kopplung.js`.

### 8.5 Prüfsteine

| Prüfstein | Soll | Modell | Kennzeichnung |
|---|---|---|---|
| Leittriebverbiss je Art bei Verbissdruck 1 | BWI 2022 | genau | Kalibrierziel |
| Verbiss bei 50 000 gegen 2 000 Pflanzen/ha | BWI: flach (14,4 gegen 23,8 %) | 0,68 | bedingt unabhängig |
| Zaun 5 Jahre ungewartet gegen ungezäunt | BWI-Verhältnis 0,73 (Mittel Bu/Ei/ALH/ALN) | 0,53 | unabhängig, im Band ±0,25 |
| Elkateb Tanne ohne/mit Zaun, 20 Jahre (Reh + Rot, 5 % Licht) | 0,14 | 0,65 | unabhängig, bekannte Abweichung |
| Elkateb Buche | kein Unterschied | 0,86 | unabhängig, bekannte Abweichung |
| Elkateb Tanne Höhe im Zaun nach 20 Jahren | 26 cm + 20 × 2,1 cm ≈ 0,7 m | 2,8 m | unabhängig, bekannte Abweichung (Kern-Höhenzuwachs bei wenig Licht) |
| Brandenburg ohne/mit Zaun nach 6 Jahren | 0,64 | Reh 0,97; Reh + Rot 0,80 | unabhängig, bekannte Abweichung bei Reh allein |
| Bödeker: Höhenverlust durch Verbiss | rund 20–25 %, Zaun ohne signifikanten Höhenunterschied | Zuwachsfaktor 1 − p (Edellaub bei 46–58 % Verbiss: 42–54 % Verlust) | Befund, kein Test: Das Modul überschätzt den Höhenverlust je Verbiss eher |

### 8.6 Gekoppelte Läufe

Einzelversuch (Fichtenschirm, 1 000 Pflanzen/ha je Art, Wilddichte fest, gewarteter Zaun): relatives Überleben ohne/mit Zaun nach 20 (6) Jahren; mittlere Höhe ohne/mit Zaun nach 20 Jahren (m). „vorher“ = Verbiss 2013 und δ = 0,5 mit altem Angebot.

| Wild | Licht % | Kopplung | Tanne | Eiche | Edellaubholz | Buche |
|---|---|---|---|---|---|---|
| Reh | 5 | vorher | 0,89 (0,96); 2,3/2,8 | 0,73 (0,90); 1,5/1,9 | 0,54 (0,79); 2,2/2,8 | 0,97 (0,98); 2,7/2,9 |
| Reh | 5 | nachher | 0,93 (0,97); 2,5/2,9 | 0,86 (0,95); 1,6/1,9 | 0,88 (0,95); 2,6/2,9 | 0,98 (0,99); 2,8/2,9 |
| Reh | 15 | vorher | 0,92 (0,96); 3,9/4,5 | 0,79 (0,90); 2,2/2,7 | 0,63 (0,80); 3,8/4,5 | 0,98 (0,99); 4,4/4,5 |
| Reh | 15 | nachher | 0,95 (0,97); 4,2/4,5 | 0,88 (0,95); 2,4/2,7 | 0,92 (0,95); 4,3/4,5 | 0,99 (0,99); 4,4/4,5 |
| Reh + Rot | 5 | vorher | 0,44 (0,78); 0,8/2,7 | 0,18 (0,58); 1,0/1,8 | 0,06 (0,41); 1,1/2,7 | 0,74 (0,89); 2,3/2,8 |
| Reh + Rot | 5 | nachher | 0,65 (0,87); 1,6/2,8 | 0,36 (0,71); 1,2/1,8 | 0,43 (0,73); 2,1/2,8 | 0,86 (0,94); 2,5/2,9 |
| Reh + Rot | 15 | vorher | 0,46 (0,78); 1,4/4,4 | 0,21 (0,58); 1,5/2,6 | 0,07 (0,41); 2,3/4,4 | 0,81 (0,89); 3,9/4,5 |
| Reh + Rot | 15 | nachher | 0,70 (0,87); 3,1/4,5 | 0,39 (0,71); 1,8/2,7 | 0,53 (0,74); 3,7/4,5 | 0,90 (0,94); 4,1/4,5 |

Hinweis: Der Einzelversuch „vorher“ hat vier Arten zu je 1 000 Pflanzen und damit ein kleineres Angebot als die Pflanzung von 2 750/ha im Szenario; die Verdünnung war hier schwächer als im Betrieb.

Buchen-Altbestand (bu-h285, 110 Jahre; Schirmhieb auf 20 % Licht in Jahr 1, 40 % in Jahr 11; Startkohorte je 2 500/ha Buche, Eiche, Edellaub, Tanne, Samenhintergrund zu gleichen Teilen; 1 000 ha Eigenjagd, nur Rehwild, Abschuss als Vielfaches des Gleichgewichtsabschusses). Je Art: Pflanzen/ha (Schicht + eingewachsene Bäume) / davon über 1,3 m / mittlere Höhe m / Anteil an den Pflanzen über 1,3 m %.

| Abschuss | Rehe/100 ha | Zaun | Jahr | Buche | Eiche | Edellaubholz | Tanne | Verbiss Ta/Ei/ALH/Bu % |
|---|---|---|---|---|---|---|---|---|
| 0,5 × | 10,4 | nein | 10 | 2 523 / 1 811 / 2,8 / 36 | 1 464 / 533 / 1,5 / 11 | 1 719 / 1 200 / 2,8 / 24 | 2 123 / 1 437 / 2,7 / 29 | 15,2/32,6/27,6/12,9 |
| 0,5 × | 10,7 | nein | 20 | 2 657 / 2 338 / 4,3 / 35 | 1 300 / 1 006 / 3,4 / 15 | 1 590 / 1 464 / 4,6 / 22 | 1 974 / 1 806 / 4,5 / 27 | 16,2/34,5/29,2/13,7 |
| 0,5 × | 10,4 | ja | 10 | 2 553 / 1 960 / 3,0 / 32 | 1 650 / 834 / 1,9 / 14 | 1 896 / 1 547 / 3,2 / 25 | 2 237 / 1 827 / 3,2 / 30 | 2,0/4,2/3,6/1,7 |
| 0,5 × | 10,7 | ja | 20 | 2 695 / 2 422 / 4,4 / 32 | 1 579 / 1 389 / 3,9 / 18 | 1 805 / 1 720 / 4,8 / 23 | 2 119 / 2 027 / 4,9 / 27 | 3,4/7,3/6,2/2,9 |
| 1 × | 6,3 | nein | 10 | 2 538 / 1 864 / 2,9 / 35 | 1 547 / 621 / 1,6 / 12 | 1 790 / 1 315 / 2,9 / 24 | 2 164 / 1 570 / 2,8 / 29 | 9,5/21,3/17,8/8,0 |
| 1 × | 6,3 | nein | 20 | 2 679 / 2 380 / 4,4 / 34 | 1 446 / 1 183 / 3,5 / 17 | 1 683 / 1 575 / 4,7 / 22 | 2 042 / 1 914 / 4,7 / 27 | 9,9/22,1/18,5/8,3 |
| 1 × | 6,3 | ja | 10 | 2 553 / 1 964 / 3,0 / 32 | 1 650 / 841 / 1,9 / 14 | 1 898 / 1 554 / 3,2 / 25 | 2 239 / 1 836 / 3,2 / 30 | 1,2/2,7/2,3/1,0 |
| 1 × | 6,3 | ja | 20 | 2 692 / 2 423 / 4,4 / 32 | 1 582 / 1 399 / 3,9 / 18 | 1 811 / 1 727 / 4,8 / 23 | 2 123 / 2 034 / 4,9 / 27 | 2,1/4,7/3,9/1,8 |
| 2 × | 1,6 | nein | 10 | 2 549 / 1 932 / 2,9 / 33 | 1 625 / 761 / 1,8 / 13 | 1 863 / 1 472 / 3,1 / 25 | 2 213 / 1 749 / 3,1 / 30 | 2,6/6,1/5,0/2,2 |
| 2 × | 1,6 | nein | 20 | 2 685 / 2 411 / 4,4 / 32 | 1 560 / 1 363 / 3,8 / 18 | 1 775 / 1 688 / 4,8 / 23 | 2 103 / 2 008 / 4,8 / 27 | 2,7/6,3/5,2/2,2 |
| 2 × | 1,6 | ja | 10 | 2 554 / 1 969 / 3,0 / 32 | 1 651 / 852 / 1,9 / 14 | 1 900 / 1 564 / 3,2 / 25 | 2 241 / 1 849 / 3,2 / 30 | 0,3/0,8/0,6/0,3 |
| 2 × | 1,6 | ja | 20 | 2 689 / 2 423 / 4,4 / 32 | 1 584 / 1 411 / 3,9 / 19 | 1 812 / 1 731 / 4,9 / 23 | 2 130 / 2 044 / 4,9 / 27 | 0,6/1,3/1,1/0,5 |

Szenario „Wenige Hektar“, Fichtenbestand (je ha, Startwert 1):

| Plan | Jahr | Tanne | Tanne über 1,3 m | Tanne Höhe m | Buche | Buche über 1,3 m |
|---|---|---|---|---|---|---|
| mit Zaun | 10 | 1 110 | 1 066 | 4,18 | 1 396 | 1 331 |
| ohne Zaun | 10 | 1 084 | 1 005 | 3,98 | 1 391 | 1 310 |
| mit Zaun | 20 | 927 | 908 | 5,33 | 1 187 | 1 153 |
| ohne Zaun | 20 | 911 | 890 | 5,25 | 1 184 | 1 150 |

Vorher (Stand 3): Tanne nach 10 Jahren 1 102 mit / 1 083 ohne Zaun (98 %), über 1,3 m 1 059 / 1 017.

### 8.7 Ergebnis, ehrlich

- **Verdünnung behoben**: Eine Pflanzung drückt den Verbiss nicht mehr gegen null; das Angebot bleibt nahe 1.
- **Zaun bei Rehwild allein und gutem Licht schwach**: Im Szenario stehen ohne Zaun nach 10 Jahren 98 % der Tannen (über 1,3 m 94 %, vorher 96 %), praktisch wie vorher. Im Buchen-Altbestand bei landesüblicher Rehdichte: Eiche über 1,3 m nach 10 Jahren −26 %, Edellaub −15 %, Tanne −14 %, Buche −5 %; nach 20 Jahren Eiche −15 %, Tanne −6 %, Anteil der Eiche an den Pflanzen über 1,3 m 17 statt 18 %.
- **Zaun wird eine Spielentscheidung** mit Rotwild (Einzelversuch: Eiche 0,36–0,39, Edellaub 0,43–0,53, Tanne 0,65–0,70 relatives Überleben nach 20 Jahren), bei hoher Rehdichte (halber Abschuss: Eiche über 1,3 m −36 % nach 10 Jahren) und unter dunklem Schirm.
- **Bejagung wirkt** auf 1 000 ha deutlich: Doppelter Abschuss senkt die Rehdichte von 6,3 auf 1,6/100 ha und den Eichenverbiss von 21 auf 6 %; die Eiche über 1,3 m erreicht dann 89 % des Zaunwerts (Jahr 10), bei halbem Abschuss 64 %.
- **Woran es liegt, dass die Daten keinen starken Zaun tragen**: (1) Die BWI 2022 misst in Thüringen und den Nachbarländern Tanne 14 %, Buche 12 % Leittriebverbiss; das ist wenig. (2) Bei 15–20 % Licht wachsen die Pflanzen im Kern in 3–5 Jahren aus der Äserhöhe; Bödeker misst ähnliche Zuwächse (18–19 cm/a), der Kern ist hier plausibel. (3) Die BWI zeigt im Zaun kaum weniger Verbiss (Edellaub 28,8 gegen 30,0 %), Bödeker keinen signifikanten Höhenunterschied mit/ohne Zaun. (4) Dagegen sprechen der Zaunversuch Elkateb (Tanne 0,14) und Brandenburg (0,64 in 6 Jahren): Dort sterben ohne Zaun weit mehr Pflanzen, als `c·p²` bei 10–30 % Verbiss liefert. Das Zusatzsterben ist die schwächste Stelle; es gibt keinen Datensatz mit Verbissprozent, Pflanzenzahl und Überleben je Art zugleich. (5) Bei wenig Licht wächst die Tanne im Kern viel zu schnell (im Zaun 2,8 m statt rund 0,7 m in 20 Jahren); damit ist sie zu kurz dem Verbiss ausgesetzt (Kern, Spielannahme 2: Höhenzuwachs Tanne wie Buche).

### 8.8 Neue Spielannahmen

`sa-verbiss-referenz-bwi2022` (Kalibrierziel und Zuordnung), `sa-verduennung-form-bwi` (Logit-Elastizität als δ), `sa-aesung-verborgene-pflanzen` (gemessene Pflanzen, die die Kernschicht nicht führt); `sa-verduennung-exponent` gilt nur noch für die Grenzen, `sa-referenz-verbiss-dichte` auf die BWI 2022 bezogen.

### 8.9 Nicht gelungen

- Zusatzsterben durch Verbiss nicht neu kalibriert (kein geeigneter Datensatz); Elkateb und Brandenburg werden verfehlt.
- Seltenheitseffekt gemessen, aber nicht eingebaut.
- Tanne in Thüringen kaum in der Stichprobe; ihr Wert stammt überwiegend aus Bayern.
- Thüringer Verbissgutachten nach 2013 nicht gefunden.
- Höhenverlust je Verbiss (L = 1 Jahr) nach Bödeker eher zu hoch; nicht geändert, weil die Studie den Verlust nicht je Verbissereignis angibt.

### 8.10 Prüfläufe

```
$ node --test simulation/wild/test/
ℹ tests 42   ℹ pass 42   ℹ fail 0
```

## 9. Nachführung mit Kern Stand 4 (20.12.2026)

Zwei Prüfungen in `test/kopplung.test.js` sind offen geändert:

- Zaunversuch Bergmischwald, Höhe der Tanne im Zaun nach 20 Jahren: Der Kern rechnet die Tanne jetzt mit eigener Licht-Höhen-Beziehung; der Wert sinkt von 2 bis 4 m auf 1,29 m (Soll 0,2 bis 0,8 m). Das dokumentierte Band der bekannten Abweichung ist von [2; 4] auf [1,0; 1,6] nachgeführt.
- Entmischung im Buchen-Altbestand: Die verlangte Rangfolge der Verluste war Eiche > Edellaub > Tanne > Buche. Mit Kern Stand 4 verliert die Tanne mehr als das Edellaub (0,78 gegen 0,85), weil sie länger in Äserhöhe bleibt. Verlangt wird jetzt nur noch: Eiche am stärksten, Buche am schwächsten. Die Reihenfolge von Edellaub und Tanne legt keine Quelle fest.

## 10. Neuer Wissensstand Raum, Wolf und Luchs, Verbiss, Schäle (22.12.2026)

### 10.1 Streifgebiete und Austausch

Grundlage: Eintrag `raumnutzung-und-bewegung`. Alle Streifgebiete jetzt einheitlich als Kernel 95 % (keine Mischung mit MCP- oder Kerngebietswerten), je Geschlecht:

| Art | alt | neu | Kennung |
|---|---|---|---|
| Reh | 351 ha (Nationalpark, geringe Dichte; Spanne mischte Kerngebiet 137 und Geißen 432) | 69 ha Mischlandschaft (Standard), 351 ha Waldgebiet als Wahl `landschaft` | `rn-reh-streifgebiet-kde95`, `wi-streifgebiet-reh-sommer` |
| Rot | 746 ha (Mittel beider Geschlechter) | weiblich 543, männlich 949 ha | `wi-streifgebiet-rothirsch-jahr` (Spanne) |
| Dam | wie Rot (746) | wie Rot je Geschlecht; neue Begründung | `sa-austauschflaeche-dam` |
| Muffel | wie Rot (746) | 544 ha | `wa-muffel-aktionsraum-kernel95` |
| Schwarz | 700 ha | 459,6 ha | `rn-sw-streifgebiet-kde95-mv` |

Prüfstein Thüringen: Die MCP-Werte über die ganze Laufzeit (Alttier 720, Hirsch 3 198 ha, `rn-rot-streifgebiet-*-th`) liegen erwartungsgemäß über den Kernel-Werten; Reh (MCP 95) und Muffel (MCP) ebenso. Sie gehen nicht in die Rechnung ein, weil MCP und Kernel nicht vergleichbar sind.

Abwanderung: Gemessene Abwanderung junger Rehe (34 % Mischlandschaft, 12 % Waldgebiet, mittlere Distanz 12,85 km) ist als zweiter Austauschweg ergänzt. Sie hält auch große Reviere offen: Auf 1 000 ha verlassen noch 88 % der Abwanderer das Revier.

Kleinflächen-Effekt neu (gleiche Rechnung wie Abschnitt 2, Mischlandschaft; e_Raum ohne, e_weiblich mit Abwanderung im Lauf ohne Abschuss):

| Fläche | e_Raum | kein Abschuss | e_weiblich | doppelt | dreifach |
|---|---|---|---|---|---|
| 5 ha | 0,932 | 6,43 | 0,940 | 6,14 | 6,02 |
| 20 ha | 0,775 | 6,88 | 0,801 | 5,70 | 5,42 |
| 75 ha | 0,479 | 8,61 | 0,534 | 4,18 | 3,01 |
| 300 ha | 0,187 | 12,93 | 0,249 | 1,17 | 1,17 |
| 1.000 ha | 0,065 | 15,20 | 0,113 | 0,41 | 0,41 |

Waldgebiet (351 ha), doppelter Abschuss: 75 ha 5,80, 300 ha 4,08, 1 000 ha 1,63. Eigener Abschuss wirkt in der Mischlandschaft schon auf 75 ha deutlich. Auf 5 ha ändert sich die Dichte um bis zu 4 % (vorher 1 %); der Test verlangt jetzt höchstens 5 % (offen geändert).

### 10.2 Wolf und Luchs

Wählbare Stufen `keine | niedrig | mittel | hoch`, Standard keine; die Spanne der Kennzahlen wird ausgegeben, Status Spielannahme. Revier mit Referenzdichten Reh, Rot, Schwarz:

| Stufe | Wolf π Reh | π Rot | π Schwarz | Wolfsanteil an der Sterblichkeit | Jagd : Wolf (Reh) | Luchs π Reh |
|---|---|---|---|---|---|---|
| niedrig | 0,054 | 0,009 | 0,057 | 6,3 % | 9,9 | 0,071 |
| mittel | 0,108 | 0,017 | 0,114 | 11,9 % | 4,9 | 0,083 |
| hoch | 0,162 | 0,026 | 0,171 | 16,9 % | 3,3 | 0,101 |

Prüfsteine: Lausitz rund 10 % der Huftiersterblichkeit (`jagd-wolf-anteil-huftiermortalitaet-lausitz`, Schätzung) liegt in der Spanne, „mittel“ trifft sie. Italien Jagd : Wolf 8–9 : 1 erreicht nur „niedrig“; bei „mittel“ nimmt der Wolf mehr als dort. Rotwild ist im Modell wenig betroffen, weil die Stückzahl aus Biomasse ÷ Körpermasse folgt. Luchs: Schweden 11 %/a (`wi-luchs-praedationsrate-reh`); Modell 7–10 %. Verlagerung des Verbisses (Białowieża, Kerngebiet 50,5 % gegen 58,3 %) nur als Wahl `wolfLage`, Faktor 0,80 bzw. 1/0,80.

### 10.3 Verbiss

- Dichte flach im häufigen Dichtebereich: ε = 0,15 auf den Gesamtdruck (`sa-verbiss-dichte-exponent`, Spanne 0,04–0,25, nach `verbiss-dosis-wirkung`); der Anteil der Höhenklassen unter der Äserhöhe bleibt linear. Unter der Untergrenze des belegten Bereichs (Rehindex 2 Stück/km², umgerechnet mit der Thüringer Reh-Streckendichte: Druck 0,60, `sa-verbiss-dichte-untergrenze`) linear bis null; ohne diese Grenze ergaben 0,1 Rehe/100 ha noch rund 17 % Eichenverbiss. Eichung bei Druck 1 unverändert (Test). Doppelte Rehdichte hebt den Edellaubverbiss von 24,5 auf 26,8 %; halbe Rehdichte (unter der Grenze) senkt ihn auf 14,8 %. Eichenverbiss bei 0 / 0,1 / 1 / 2 / 4 / 6,28 / 10 Rehen je 100 ha: 0 / 0,6 / 6,0 / 11,7 / 22,0 / 29,1 / 30,9 %. Die Thüringer Rehstrecke liegt nahe der unteren Grenze des Schweizer Bereichs; deshalb wirkt eine Absenkung unter das Landesniveau stark, eine Erhöhung schwach.
- Rotwild-Zuschlag: Reh allein gegen Reh + Rotwild bei Referenzdichte +15,6 % (Soll mindestens 10 %, `vb-dw-zuschlag-rot-gams`).
- Höhenverlust artweise (Buche 0,5, Fichte und Douglasie 0,3, Tanne 2, sonst 1 Jahr) und Zusatzsterben der Buche × 0,2 (Verhältnis der Überlebensminderung Buche/Ahorn).

Offen geänderte Tests:

| Test | alt | neu | Grund |
|---|---|---|---|
| Weisergatter 8 Rehe/100 ha | sonstiges Laub −5 bis −20 Pp. | bekannte Abweichung [20; 30] | Dichte fällt unter die Untergrenze; Ist Edellaub −18,7 (im Soll), sonstiges Laub −24,2 Pp. Die Studie fand die Stufe nur unter Regime A, unter Regime B blieb der Verbiss flach (`vb-dw-boedeker-*`); das Modell unterscheidet Regime nur über die Schwerpunktbejagung. |
| Bejagung 1 000 ha | halber Abschuss > 1,3-fach Eichenverbiss | Richtung; bekannte Abweichung [1; 1,3] | halber Abschuss hebt die Dichte im flachen Bereich; Ist 1,09; doppelter Abschuss 0,085-fach (Soll < 0,5 weiter erfüllt) |
| Gutachten Ziel verfehlt | 20 Rehe/100 ha | 20 Rehe/100 ha, strenger Winter | 20 Rehe allein: Mischbaumarten 21,6 % |
| Entmischung Tanne | Überleben < 0,6, Zuwachs < 0,5 | Richtung; bekannte Abweichung [0,6; 0,8] | Referenzdichten Reh + Rot liegen im flachen Bereich; Ist 0,71 bzw. 0,70 |
| Elkateb Buche | bekannte Abweichung 0,75–0,9 | jetzt im Soll 0,9–1,1 (0,99) | Artfaktor Buche |
| Kleinfläche 5 ha | < 2 % | < 5 % | Reh-Streifgebiet 69 ha |

### 10.4 Schäle

Eiche, Kiefer, Lärche wurden bisher nicht geschält. Neu: Fichtenrate × Verhältnis des Schälanteils zur Fichte in der BWI 2022 Thüringen (0,2 / 0,9 / 2,0 gegen 34,5 %, `sa-schaele-nebenbaumarten`). Unabhängiger Prüfstein: Neuschäle Fichte BWI 2022 0,99 %/a gegen Modell im Landesmittel 1,12 %/a (Verhältnis 1,13, Test mit Faktor 1,5 wegen anderer BHD-Bereiche).

### 10.5 Nicht umgesetzt

Chancen nach Höhenklassen (`vb-dw-chance-*`, bräuchte eine neue Normierung), Schwelle oder Sättigung des Zusatzsterbens (umstritten), Schnee und Äserhöhe, Referenzdichten Dam und Muffel (Flächen nur geschätzt), Wertverlust nach DFWR (Wirtschaftsmodul).

## 11. Aktivität, Sichtbarkeit und Ansitz (aktivitaet.js, Stand 22.12.2026)

| Prüfung | Soll | Ist | Art der Prüfung |
|---|---|---|---|
| Monatsfaktoren Reh | Kennzahlen unverändert, Jahresmittel ≈ 1 | April 2,2; Mittel 0,99 | Abgleich mit Kennzahl |
| Kitzscheu | Oktober 0,7, Januar 0,45, fallend | erfüllt | Abgleich mit Kennzahl und Annahme |
| Dämmerungsanteil Reh | 0,60 in den vier Dämmerungsstunden, für jede Störung, Jagd- und Luchslage | 0,60 | Einheit (Integral) |
| Tagesindex Reh | 0,51 / 0,33 / ÷ 1,2 / × 1,2 (Luchs nur in der Schonzeit) | erfüllt; Stundenraten im Verhältnis I/(1 − I) | Abgleich mit Kennzahl |
| Schwarzwild Anteil bei Tageslicht | 0,121 | 0,121 | Einheit (Integral) |
| Messgrößen getrennt | aktiver Tagesanteil 0,413 und Anteil bei Tageslicht 0,121 nicht verrechnet | getrennte Felder mit eigener Kennung | Aufbau |
| Integral über 24 h | 1 | 1 (Reh, Sau); neutrale Arten Dauer/24 | Einheit |
| Wetter Reh | RR je Einheit, Jahreszeiten nach der Studie, Grenzen 0,3–2 | erfüllt | Abgleich mit Kennzahl |
| Mond Schwarzwild | Standard neutral, Regler 0–0,95 | erfüllt | Einheit |
| Eichzustand Ansitz Reh | 42,5 % Anblick; 7,25 Ansitze je Stück (Prüfspanne 4,2–9,3) | 42,5 %; 7,25 | Rückrechnung (nicht unabhängig: dieselben Kennzahlen eichen) |
| Eichzustand Ansitz Sau, Kirrung | 20 % Anblick; 9 Ansitze je Sau | 20 %; 9 | Rückrechnung (nicht unabhängig) |
| Richtungen | weniger Dichte, Juni gegen April, Mittag gegen Dämmerung, weite Schüsse, schlechte Lage, Nadelwald, Jagddruck, Drückjagdstand, Wärme senken den Erfolg; Äsungsfläche erhöht ihn | erfüllt | Plausibilität |
| Zusatzschicht | Revier unverändert | erfüllt | Einheit |

Befunde:
- Unabhängig geprüft ist der Ansitzerfolg nicht. Der Eichzustand gibt nur die Kennzahlen zurück, die ihn eichen. Ein unabhängiger Prüfwert wäre die Elastizität der Strecke zum Aufwand von 0,7–0,9 (`ja-aufwand-strecke-elastizitaet-schweden`). Sie lässt sich erst mit einer Saisonrechnung vieler Ansitze prüfen und ist offen.
- Mit „Dichte = Referenzdichte des Moduls“ werden reale Eichreviere (Rehwildprojekt NRW) auf Thüringer Landesmittel bezogen. Das Rehwildprojekt hatte vermutlich andere Dichten. Absolute Ansitzzahlen je Stück sind deshalb unsicher, Verhältnisse zwischen Lagen weniger.
- Die Rehansitze nutzen die Ansitzdauer aus der Schwarzwildstudie, 3,3 h (`sa-akt-ansitzdauer-uebertragen`).
- Die Monatsfaktoren stammen aus Beobachtungsfahrten auf Wegen, nicht aus Ansitzen, und aus einer Quelle ohne Lizenzangabe. Übernommen sind nur die zwölf abgelesenen Einzelwerte, die als Kennzahlen vorliegen.
- Die Wetterfaktoren Reh sind Strecken-, keine Aktivitätsfaktoren; sie enthalten das Verhalten der Jäger.

## 12. Bestandsschätzung (zaehlung.js), Stand 22.12.2026

| Prüfung | Soll | Ist | Art der Prüfung |
|---|---|---|---|
| REM-Streuung 20 Kameras | Reh 0,42, Rothirsch 0,51 (`wk-rem-cv-*-20kameras`) | genau | Eichpunkt (Test) |
| REM-Streuung 60 Kameras Reh | 0,24 (`wk-rem-cv-reh-60kameras`) | 0,2425 aus der Wurzelformel | unabhängiger zweiter Punkt, Abweichung 0,0025 |
| Rothirsch-Untergrenze | 0,39 ab ≈ 30 Standorten | Formel erreicht 0,39 bei 34 Standorten | Plausibilität |
| Scheinwerfer gesamt bei ausgeglichenem Verhältnis | Hunsrück 2012: 45 % des genetischen Bestands gesehen (Text, ohne Kennzahl) | 0,45 | unabhängiger Vergleich |
| Streckenrückrechnung im Gleichgewicht | Mindestbestand (Eintrag Abschnitt 9) | N̂/N = 0,889 = k0 | Modellprüfung, 20.000-ha-Revier |
| Erzgebirgsformel Bestand = Strecke ÷ Zuwachsrate × 2 | gleiche Rechnung | genau (mit Thüringer Rate 0,75) | Test |
| Kotgenetik-Bereich | 2,5–4,4 um 3,3 | Log-Breite genau reproduziert | Test |
| Zufallsmessung Kotgenetik, 4.000 Ziehungen | Mittel = Wahrheit, CV = angegebener CV | Abweichung < 2 % | Monte-Carlo-Test |
| Losungs-Streuung bei sehr vielen Haufen | Untergrenze = Winterstreuung ≈ 0,25 | 0,22–0,28 | Test |
| Erkennbare Änderung ±200/√n gegen Stichprobentabelle | 190 → 15, 390 → 8, 940 → 5 Prozentpunkte | 14,5 / 10,1 / 6,5 | an allen Punkten vorsichtig, bei großen n bis 30 % zu breit |
| Weisergatter-Ausfall je Jahr | 90 % intakt nach 10 Jahren, 52 % nach 9 | 1,05 %/a bzw. 7,0 %/a, rückgerechnet genau | Test |

Befunde:
- Die Streuungsformel der Wildkamera ist eine eigene Annahme an zwei Eichpunkten (nachrecherche.md); dass sie den Reh-Wert bei 60 Kameras fast genau trifft, stützt sie, beweist sie nicht.
- Der Streit REM gegen CTDS beim Reh (Faktor 2–3, Bayerischer Wald) ist nicht abgebildet; das Spiel rechnet mit REM als unverzerrt (±19 %).
- Die Losungs-Winterstreuung ist aus Sprüngen zweier Winter abgeleitet, in denen auch echte Bestandsänderung steckt; sie ist eher zu hoch.
- Kotgenetik gilt als unverzerrt, weil sie in allen Vergleichen der Maßstab ist; ein Abgleich gegen einen genau bekannten Rotwild- oder Schwarzwildbestand fehlt.
- Die Streckenrückrechnung hat keinen angesetzten Fehler. Ihre Verzerrung im Spiel entsteht nur aus dem Bestandsmodell (Zuwachsdämpfung, Prädation, Austausch); mit m = 0 im Modell fehlt die in der Literatur genannte unerfasste Sterblichkeit, die Rückrechnung ist im Spiel deshalb eher zu gut.
- Weisergatter: Der Höhenverlust außen gegen innen hängt an der Wirkungsgleichung V5 des Verbissmoduls; gegen die gemessenen „Höhe außen rund 65 % von innen“ (Feldberg) ergibt sich bei 10 Rehen/100 ha für Eiche rund 70 %, ohne Kalibrierung.
- Kosten haben Preisstand um 2015 (Kameras 2019/2026, Weisergatter 2022); jede Rückgabe nennt den Preisstand.

## 13. Niederwild und Raubwild

| Prüfung | Soll | Ist | Art |
|---|---|---|---|
| Nettozuwachs Feldhase, Thüringer Reihe | Mittel +0,15, Spanne −0,24 bis +0,37 (Eintrag) | 0,151; −0,238 bis 0,374 | Nachrechnung aus Kennzahlen |
| Feldhase ohne Strecke etwa stabil | „im Mittel stabil“ (Eintrag) | Faktor 0,978 je Jahr | Rechnung (leichter Rückgang) |
| Rebhuhn bei 7 % Blühanteil | bis zum Zehnfachen in drei Jahren | 2,1³ = 9,26 | Rechnung |
| Fuchs: Frühjahrsentnahme | voll ausgeglichen (Lieury) | keine Wirkung auf N' | Test |
| Fuchs: Einzelrevier 100 ha | Wirkung nahe null (Schwarzwald) | 20 % der Entnahme wirksam, Rest ausgeglichen | Test, Spielannahme |
| Fuchs: Untergrenze | nie unter 0,25–0,32 K | 0,28 K wird gehalten | Test |
| Fuchs: Entnahme zum Halten der Dichte | Frankreich: rund 25 % des Frühjahrsbestands (nur Jul–Jan) | Logistik bei N = 1,8, K = 2,5: 0,28 je 100 ha = 16 % | **Abweichung**: Das Modell gleicht weniger aus als in Frankreich |
| Dachs: nachhaltige Strecke | Thüringer Strecke 0,16 je 100 ha Landesfläche | höchstens r·K/4 = 0,09 | **Befund**: r = 0,3 und K = 1,2 aus dem Eintrag tragen die Strecke nicht; behoben am 24.12.2026 (Abschnitt 22) |
| Waschbär: Zuwachs unter K | 20 %/Jahr (Müritz) | 1,200 | Test |
| Waschbär: flächige Jagd | „kaum“ (Spielannahme der Einträge) | 300 ha: 8 % der Entnahme wirksam | Spielannahme; mit dem Streifgebiet etablierter Rüden (583 ha) stirbt der Bestand bei Thüringer Streckenniveau aus |
| Nestverlust bei a = 1 | Formel des Eintrags | gleich | Test |
| Streitige Fuchswirkung | wählbar, Standard vorsichtig | a = 0,25, Spanne 0–1 | Test |
| Trennung vom Schalenwild | wildJahr unverändert | gleich | Test |
| Besuchertabelle | Werte unverändert aus besucher.json, ohne Wirkung | 32 Zeilen eingefroren | Test |

Grenzen: Für Thüringen gibt es keine Wirkungsmessung. Die Dichten von Fuchs, Dachs und Waschbär sind nicht gemessen (Fuchs und Dachs aus der Geheckkartierung geschätzt, Waschbär aus dem Müritz-Gebiet übertragen). Seuchen wirken nur als eingegebener Verlustanteil, Fallen nur als Teil der Strecke (kein Ertrag je Falle). Die Prädatorenwirkung auf den Feldhasen ist offen.

## 14. Verzahnung (22.12.2026)

- Wolf-Aktivität: `aktTagesanteile('wolf')` liefert den aktiven Tagesanteil 45,2 % aus der Kennzahl
  `kl-laut-wolf-aktivitaet-anteil` (Białowieża, für Thüringen nicht gemessen). Dafür lädt `parameter.js` zusätzlich
  `wissen/zahlen/klanglandschaft.json` (keine Kennungskollision). Vorher: für den Wolf keine Aktivitätswerte (leeres Objekt).
- Äsungsindex, Prädation, Wolfslage und Landschaft kommen jetzt auch aus dem Betriebsmodul (KOPPLUNG.md).
- Neue Prüfung in `test/aktivitaet.test.js`. `node --test simulation/wild/test/`: 90 Prüfungen, 90 bestanden (vorher 89).

## 15. Jagdarten: Pirsch, Gesellschaftsjagd, Niederwild-Treibjagd, Kirrung (jagdarten.js, 22.12.2026)

| Prüfung | Soll | Ist | Art der Prüfung |
|---|---|---|---|
| Ansitz unverändert | `aktAnsitzErfolg` wie vorher | alle bisherigen Prüfungen bestanden; gemeinsamer Rechenkern ohne Optionen = Ansitz | Regression |
| Pirsch mit neutralen Annahmen | = Ansitz am Bezugsort | gleich (Reh, Sau) | Einheit |
| Pirsch je Gang | weniger als Kirrungsansitz (Eintrag `pirsch`) | Reh 0,70, Sau 0,74 des Ansitzes; mehr Anblick (0,33 gegen 0,24 bzw. 0,11 gegen 0,08) | Plausibilität, ganz aus Spielannahmen |
| Sauen je Treiben, polnische Bezugsjagd | 0,55–1,87 bei 6,5–12,2 Sauen/km² | 0,84 und 1,58; Mitte 1,21 genau | Eichpunkt und Randpunkte (nicht unabhängig) |
| Pfälzer Strecke je 100 ha bei Referenzdichte | Reh 0,2–0,5, Rot 0,6–1,0 | 0,35 und 0,80 | Eichpunkt (nicht unabhängig) |
| Streckenverlauf | 74 % in der ersten Hälfte von 3 h; 90 % der Schüsse in 2 h | 74 %; 86 % | Eichpunkt; zweiter Beleg unabhängig, 4 Punkte zu niedrig |
| Strecke je Jagd, Thüringer Beispiel (500 ha, 75 Stände, Referenzdichten) | Oberhof 14,9 Stück je Jagd (Fläche unbekannt) | 6,2 | Plausibilität, Faktor 2,4 darunter |
| Sauen je Schütze, Böblinger Jagd (21 Schützen, 140 ha angenommen) | 0,1–0,5 (`ja-bj-strecke-je-schuetze`) | 0,077 | **bekannte Abweichung** (Test mit `bekannteAbweichung`) |
| Stunden je Sau, Böblinger Jagd | 8–20 h | 91 h | **bekannte Abweichung**: zu wenig Strecke und Vorbereitung 35 h voll eingerechnet |
| Monotonie | mehr Wild, Schützen, Hunde, Zeit, Ruhe → nie weniger Strecke; nie mehr als der Bestand | erfüllt | Test über Reihen |
| Determinismus | gleicher Startwert → gleiche Ziehung; Mittel aus 400 Ziehungen ±10 % am Erwartungswert | erfüllt | Monte-Carlo-Test |
| Recht Gesellschaftsjagd | mehr als vier Jäger; Schießnachweis ≤ 1 Jahr; Jugendjagdschein; Haftpflicht; brauchbare Hunde; Überjagen 7 Tage, 2 Jagden; Treibjagd nur auf Sauen | je ein Test, Gründe in der Du-Form mit Fundstelle | Einheit |
| Feldhase Thüringen 2024, hessische Regel | 3,3 Hasen/100 ha (`tn-th-hessenregel-2024`) | 3,31 | unabhängige Nachrechnung der Kennzahl |
| Feldhase Thüringen 2024, Niedersachsen und Wissenschaft | keine Jagd (Eintrag) | 0 | Test |
| Niederwild-Treibjagd bei Thüringer Dichte | nicht verboten, als nicht nachhaltig gekennzeichnet | 12 Schützen auf 300 ha: 11 Hasen erwartet, 0 erlaubt (Standardregel) | Test |
| Kirrung | 2 bis 150 ha, je weitere volle 150 ha eine mehr; 100 m; 1 kg; 5 kg | erfüllt | Test |

Die Zeilen zur Strecke der Gesellschaftsjagd (polnische Treiben, Pfälzer Strecke bei Referenzdichte, Thüringer Beispiel, Böblingen) sind seit 23.12.2026 überholt; siehe Abschnitt 16.

Befunde:
- Die Strecke je Schütze liegt bei Bobeks Treiben selbst nur bei 0,03–0,11 Sauen (0,55–1,87 Sauen bei 15–20 Schützen), in Böblingen und nach der Schätzung `ja-bj-strecke-je-schuetze` bei 0,25. Das Modell folgt den polnischen Treiben. Ursache vermutlich: höhere Dichten oder mehrere Treiben je Jagdtag. Die Wissensbasis klärt das nicht.
- Die Referenzdichte für Schwarzwild (0,84 Stück/100 ha) liegt unter der Pfälzer Strecke je 100 ha (1,0); deshalb ist der Pfälzer Wert für Sauen nicht als Eichpunkt nutzbar.
- Gesellschaftsjagd und Pirsch tragen viele Spielannahmen (`sa-pirsch-*`, `sa-gj-*`); `faktoren` jeder Rückgabe zeigt je Faktor die Herkunft.
- Nicht umgesetzt: Damwild und Muffelwild auf Drückjagden (keine Strecke belegt), Wirkung der Treiber, Kürzen der Jagd bei Wärme über 12 °C (nur Text ohne Kennzahl), Jagdzeiten Niederwild (keine Kennzahl), Rebhuhnbedingung „Herbstzuwachs über 250 %“ (nur Anmerkung), Unfallwahrscheinlichkeiten (offen).
- `node --test simulation/wild/test/`: 108 Prüfungen, 108 bestanden (vorher 90).

## 16. Strecke der Gesellschaftsjagd nach der Nachrecherche zu Bewegungsjagden (23.12.2026)

Grundlage: Eintrag `wild-jagd/bewegungsjagd-strecke-messreihen.md`, Kennzahlen `bjs-*`. Geprüft und behoben:

1. **Hundeterm (Schwarzwild).** Alt: Summand h_S = 0,063 · (min(H/100 ha; 8,7) − 4,5) · A/100. Er war unter 4,5 Hunden je 100 ha negativ und wuchs mit der Fläche (nachgerechnet: 21 Schützen, 7 Hunde, 5 Sauen/100 ha → 100 ha 0,92, 400 ha 0,38, ab 600 ha 0 Sauen). Neu: Hunde zählen als Standäquivalente, ((Stände + w · min(H; 8,7 · A/100)) / 100 ha / s_Bezug)^ε mit w = 1 (`sa-gj-hunde`, Spanne 0–5). Hunde mindern die Strecke nie, und bei gleicher Schützen- und Hundezahl wächst die Strecke mit der Fläche (Test „Hunde mindern die Strecke nie, über Fläche und Hundezahl“).
2. **Bezugswerte.** Alt: Reh 0,056 und Rotwild 0,19 (Pfälzer Strecke / Thüringer Referenzdichte, 15 Stände/100 ha), Schwarzwild 0,148 (ein polnisches Treiben, 20 Stände/100 ha). Neu: Entnahmeanteil je Jagd aus den Pfälzer Messungen, Reh 0,078, Rotwild 0,23, Schwarzwild 0,20 bei 16 Ständen/100 ha (`bjs-pfalz-entnahme-je-jagd-*`, `bjs-pfalz-schuetzendichte`). Entfallen: `sa-gj-bezugsdichte`, `sa-gj-staende-bezug`; `sa-gj-bezug-bobek` ist nur noch Prüfpunkt.
3. **Stöberjagd auf Rehwild.** Neu wählbar `jagdform: 'stoeberjagd'`: Hunde zählen für Rehwild als rund 27 Stände (20–41), höchstens bis zur Kastler Hundedichte (`sa-gj-reh-stoeberjagd`). Geeicht an Kastl bei geschätzter Dichte 16,5 (13–20) Rehe/100 ha; die Dichte ist nicht gemessen, deshalb gibt das Modul `erwartetSpanne` und einen Hinweis aus. Standard bleibt `drueckjagd` (ohne Hundewirkung auf Rehwild).
4. **Prüffall Böblingen.** Alt: 140 ha, Vergleich mit `ja-bj-strecke-je-schuetze` (mischt Wildarten). Neu: 400, 1.000 und 1.700 ha, Vergleich mit `bjs-boeblingen-sauen-je-schuetze` (0,24).
5. **Flächenbezug der Dichte.** Das Modul erwartet die Dichte je 100 ha Treibfläche (Wald). Der Spielkern übergibt `W.dichten(revier)` (je 100 ha Revier aus Wald und Offenflächen, gestartet mit der Referenzdichte je 100 ha Jagdfläche) und als Fläche die Waldfläche. Änderung beim Aufrufer nötig (KOPPLUNG.md, Gesellschaftsjagd 2).

### 16.1 Gegenrechnung an den dokumentierten Jagden

Erwartete Strecke je Jagd (bei Pfalz je 100 ha). Wo die Dichte nicht gemessen ist, steht die angenommene Dichte in der ersten Spalte; „nötige Dichte“ ist die Dichte, bei der das Modell die Messung trifft.

| Jagd (Rechenannahmen) | Art | Messung | alt | neu | nötige Dichte alt / neu |
|---|---|---|---|---|---|
| Pfälzerwald, 100 ha, 16 Stände, 4,5 Hunde, D 4,5 (gemessen) | Reh | 0,2–0,5 | 0,26 | 0,35 | 6,0 / 4,5 |
| Pfälzerwald, D 3,5 (gemessen) | Rot | 0,6–1,0 | 0,69 | 0,80 | 4,0 / 3,5 |
| Pfälzerwald, D 5 (gemessen) | Sau | 1,0 (<0,5 bis >2) | 0,63 | 1,00 | 8,0 / 5,0 |
| Kastl, 575 ha, 53,5 Schützen, 26 Hunde, 2,5 h, D 16,5 (geschätzt), Drückjagd | Reh | 32 (27–40) | 3,4 | 4,6 | 154 / 115 |
| Kastl, wie oben, Stöberjagd | Reh | 32 (27–40) | 3,4 | 32,2 (26,6–40,9) | 154 / 16,4 |
| Niederösterreich 2023, 318 ha, 25 Schützen, 8 Hunde, D ≥ 6,0 (Mindestbestand) | Reh | 1 | 0,64 | 0,86 | 9,4 / 7,0 |
| Niederösterreich 2024, 374 ha, 26 Schützen, 10 Hunde, D ≥ 6,7 | Reh | 3 | 0,76 | 1,02 | 26 / 20 |
| Böblingen, 400 ha, 21 Schützen, 7 Hunde, D 5 / 9,35 (nicht gemessen) | Sau | 5 | 0,38 / 1,30 | 1,80 / 3,37 | 27 / 14 |
| Böblingen, 1.000 ha, D 5 / 9,35 | Sau | 5 | 0,00 / 0,04 | 2,22 / 4,15 | 28 / 11 |
| Böblingen, 1.700 ha, D 5 / 9,35 | Sau | 5 | 0,00 / 0,00 | 2,49 / 4,65 | 32 / 10 |
| Schönbuch, 369 Schützen, 92 Hunde, Fläche nicht genannt, angenommen 1.845–3.690 ha (20–10 Stände/100 ha), D 5 | Sau | 103 | 11,5–14,2 | 21,2–25,7 | 33–38 / 20–24 |
| Schönbuch, wie oben, D 4,5 | Reh | 70 | 5,8–6,7 | 7,7–9,0 | 47–54 / 35–41 |
| Polen, ein Treiben 87,5 ha, 17,5 Schützen, 4 Hunde, 3 h, D 9,35 | Sau | 1,21 (0,55–1,87) | 1,21 | 1,86 | 9,3 / 6,1 |
| Polen, Treiben 75 ha, 15 Schützen, D 6,5 / 100 ha, 20 Schützen, D 12,2 | Sau | 0,55 / 1,87 | 0,76 / 1,77 | 1,13 / 2,73 | – |
| Polen, Treiben 87,5 ha, 1,5 h statt 3 h | Sau | 1,21 | 0,92 | 1,42 | – |
| Apennin, 165 ha, 23 Jäger, 8 Hunde, 3 h 40 min, D unbekannt (5 angenommen) | Sau | 2,74 | 1,01 | 1,62 | 13,8 / 8,4 |
| Berlin 2017, 500 ha, 57 Stände, Hunde unbekannt (0), D unbekannt (4,5 angenommen) | Reh | 38 | 1,01 | 1,35 | 169 / 127 |
| Berlin 2017 als Stöberjagd mit 23 Hunden (angenommen) | Reh | 38 | 1,01 | 8,1 (6,7–10,2) | 169 / 21 |
| Berlin 2017, Hunde 0, D 5 angenommen | Sau | 26 | 1,01 | 3,26 | 57 / 40 |
| Thüringer Beispiel (500 ha, 75 Stände, 22 Hunde, Referenzdichten) | alle | Oberhof 14,9 (Fläche unbekannt) | 6,2 | 7,8 | – |

### 16.2 Kleine Eigenjagden (Erwartungswerte je Jagd, 3 h)

Bei den Thüringer Referenzdichten (Reh 6,28, Rot 4,23, Sau 0,84 je 100 ha Jagdfläche):

| Fläche | Schützen | Hunde | Reh alt | Reh neu Drückjagd | Reh neu Stöberjagd (Spanne) | Rot alt / neu | Sau alt / neu |
|---|---|---|---|---|---|---|---|
| 75 ha | 8 | 2 | 0,20 | 0,27 | 1,23 (1,02–1,57) | 0,47 / 0,55 | 0,00 / 0,09 |
| 75 ha | 8 | 4 | 0,20 | 0,27 | 1,69 (1,40–2,13) | 0,47 / 0,55 | 0,10 / 0,11 |
| 75 ha | 12 | 2 | 0,28 | 0,37 | 1,29 (1,08–1,62) | 0,63 / 0,73 | 0,00 / 0,12 |
| 75 ha | 12 | 4 | 0,28 | 0,37 | 1,73 (1,45–2,16) | 0,63 / 0,73 | 0,12 / 0,13 |
| 100 ha | 8 | 2 | 0,21 | 0,29 | 1,35 (1,11–1,73) | 0,50 / 0,59 | 0,00 / 0,10 |
| 100 ha | 8 | 4 | 0,21 | 0,29 | 2,07 (1,70–2,63) | 0,50 / 0,59 | 0,03 / 0,11 |
| 100 ha | 12 | 2 | 0,29 | 0,39 | 1,41 (1,18–1,79) | 0,68 / 0,79 | 0,00 / 0,13 |
| 100 ha | 12 | 4 | 0,29 | 0,39 | 2,11 (1,75–2,67) | 0,68 / 0,79 | 0,05 / 0,14 |
| 150 ha | 8 | 2 | 0,23 | 0,31 | 1,51 (1,24–1,96) | 0,56 / 0,65 | 0,00 / 0,11 |
| 150 ha | 8 | 4 | 0,23 | 0,31 | 2,36 (1,92–3,06) | 0,56 / 0,65 | 0,00 / 0,13 |
| 150 ha | 12 | 2 | 0,32 | 0,43 | 1,58 (1,31–2,02) | 0,76 / 0,88 | 0,00 / 0,14 |
| 150 ha | 12 | 4 | 0,32 | 0,43 | 2,41 (1,99–3,10) | 0,76 / 0,88 | 0,00 / 0,16 |

Bei Walddichten zur Veranschaulichung (Reh 11,3 = 6,28 · 6,04 / 3,35 nach `jagd-streckendichte-rehwild-th-landesforst` / `wi-streckendichte-rehwild-th-gesamt-2022`; Sau 5 wie im Pfälzerwald) bringt die Drückjagd auf 100 ha mit 12 Schützen und 2–4 Hunden neu 0,71 Rehe und 0,76–0,84 Sauen (alt 0,53 Rehe, 0,35–0,47 Sauen).

### 16.3 Weiterhin abweichend

- **Polnisches Treiben:** neu 1,5-fach über der Mitte, am oberen Ende 2,73 gegen 1,87. Ursache: Der Bezug gilt jetzt je deutscher Jagd von 3 h; die Dauer eines polnischen Treibens ist unbekannt (bei 1,5 h 1,42). Bekannte Abweichung im Test.
- **Böblingen:** bei Pfälzer Dichte 0,09–0,12 Sauen je Schütze gegen 0,24; erst bei 10–14 Sauen je 100 ha getroffen. Die Böblinger Dichte ist nicht gemessen; bei der Mitte der polnischen Dichten liegt das Modell bei 0,16–0,22. Stunden je Sau 32–44 gegen 8–20 h, weil die 35 h Vorbereitung voll und Treiber mitgerechnet werden.
- **Kastl als Drückjagd** bleibt rund siebenfach zu niedrig; das ist gewollt, die Stöberjagd ist eine eigene Jagdform. Ihre Eichung hängt an einer geschätzten Dichte; bei gemessener Dichte ist `sa-gj-reh-stoeberjagd` neu zu eichen.
- **Berlin und Schönbuch** liegen weiterhin um ein Mehrfaches darüber, auch als Stöberjagd (Berlin) bzw. bei Pfälzer Dichten. Fläche (Schönbuch), Hundezahl und Dichte (beide) sind unbekannt; nötig wären 20–40 Stück je 100 ha.
- **Apennin** nicht entscheidbar (Dichte unbekannt; nötig 8,4 Sauen je 100 ha).
- **Kleine Flächen in der Stöberjagd:** Mit 2–4 Hunden auf 75–150 ha rechnet das Modell die Kastler Wirkung fast voll (1,2–2,4 Rehe bei Referenzdichte). Kastl umfasste 550–600 ha; dass auf kleinen Flächen mehr Wild das Treiben verlässt, ist belegt (Rotwild 80 %, `bjs-sn-rot-verlassen-jagdgebiet`), aber nicht für Rehe und nicht als Abschlag beziffert. Das Modul gibt einen Hinweis und rechnet keinen Abschlag; die Werte sind eher zu hoch.
- **Dichtebezug beim Aufrufer:** Solange der Spielkern die Dichte je 100 ha Jagdfläche übergibt, ist die Strecke eines Waldreviers um den Faktor Walddichte/Jagdflächendichte zu niedrig (Reh rund 1,8, Sau unbekannt).

### 16.4 Prüfläufe

- `node --test simulation/wild/test/*.js`: 225 Prüfungen, 225 bestanden (vorher 219).
- Spielkern mit diesem Modulstand (`VA_SIMULATION`): 46 Prüfungen, 46 bestanden.

## 17. Schwarzwildstand, Zusatzmodule und Verbiss-Prüfsteine (23.12.2026)

### 17.1 Schwarzwild: alt gegen neu

| Größe | bis 22.12.2026 | neu |
|---|---|---|
| Streckendichte (Stück/100 ha und Jahr) | 1,49 (2013/14) | 2,14 (Mittel 2014/15–2024/25; 1,64–2,90) |
| Zuwachs (% des Frühjahrsbestands) | 200 | 115,2 |
| Referenzdichte Frühjahr (Stück/100 ha) | 0,84 | 2,09 (Spanne 1,2–4,3) |
| Strecke auf 300 ha, landesüblich | 4,5 Stück, 116 kg Wildbret | 6,4 Stück, 167 kg |
| Dichte auf 300 ha nach 10 Jahren ohne eigenen Abschuss | 1,83 | 3,76 |
| Gesellschaftsjagd 300 ha, 30 Schützen, 6 Hunde: Sauen | 0,34 | 0,85 |
| Thüringer Beispiel (500 ha, 75 Stände, 22 Hunde), alle Arten | 7,8 | 9,0 (Oberhof 14,9, Fläche unbekannt) |
| Wolf Stufe mittel: Rate beim Schwarzwild | 12,5 % | 5,0 % |
| Anblick je Ansitz bei Referenzdichte | unverändert | unverändert (Eichung relativ zur Referenz) |

Prüfsteine:

| Prüfstein | Wert | Modell 2,09 | Art |
|---|---|---|---|
| Kamerafallen in vier deutschen Gebieten (`wd-schwarz-dichte-eow-deutschland`) | 2,3–3,4 | knapp darunter | unabhängig, keine Thüringer Gebiete |
| ENETWILD-Raster Thüringen (`wd-raster-th-schwarz`) | 4,35 | halb so hoch | Rahmen; aus Höchststrecken, in Deutschland schwach geeicht |
| Pfälzerwald, Strecke zu Winterbestand | rund 0,5 | 1,02 | widerspricht; bestimmt die obere Grenze der Spanne |
| Nordostpolen, Strecke zu Februarbestand | 0,92 | 1,02 | dieselbe Quelle wie der Zuwachs, nicht unabhängig |

Reh, Rot-, Dam- und Muffelwild, Verbiss und Schäle ändern sich nicht. Der Stand 2013 ergibt über drei Reviere und zwölf Jahre dieselbe Prüfsumme wie die Fassung vor der Änderung (`test/zusatz.test.js`).

Raster gegen Modell bei den anderen Arten: Reh 5,63 gegen 6,28, Rotwild 0,91 gegen 0,89 im Landesmittel. Beim Reh ist das keine Bestätigung, weil dem Raster eine tragfähige Eichung fehlt.

### 17.2 Rehbestand in Altersklassen

Eichung: Kitzüberleben bis zur Jagdzeit 0,953. Damit bleibt der Bestand bei 6,28 Stück/100 ha und einer Strecke von 3,35 stehen (Schmalrehe 1,15, Geißen vor dem ersten Setzen 0,68, ältere Geißen 1,32, Jährlinge 1,15, Böcke 1,99). In Norwegen nahm allein der Fuchs 26 % der Kitze. 0,95 ist also keine Naturgröße, sondern die Folge der Verordnungslogik. Mit den norwegischen Raten und dem Thüringer Abschuss erlischt der Bestand im Modell binnen fünf Jahren, auch ohne Luchs. Mit Kitzverlusten wie dort müsste die wahre Dichte in Thüringen über der zurückgerechneten liegen.

Dichte nach 20 Jahren (Stück/100 ha), gleicher Gesamtabschuss, verschieden verteilt:

| Fläche | Abschuss | ohne Klassen | mit Klassen |
|---|---|---|---|
| 150 ha | landesüblich | 6,28 | 6,28 |
| 150 ha | keiner | 10,66 | 11,20 |
| 150 ha | nur Kitze und Schmalrehe | 3,09 | 5,72 |
| 150 ha | nur Geißen | 4,62 | 2,31 |
| 150 ha | nur Böcke | 8,39 | 8,75 |

Der Unterschied ist gewollt: Ohne Klassen zählt ein Schmalreh für den Nachwuchs so viel wie eine Geiß.

Vermehrungsfaktor je Jahr mit norwegischen Raten: alle Ursachen 0,65, ohne Luchs 0,80, ohne Luchs und Jagd 0,98, dazu ohne Fuchs 1,11. Fällt eine Ursache weg, steigen im Modell die Verluste durch die übrigen (unabhängige Risiken). Wer die Jahresanteile nur addiert, erhält höhere Faktoren.

Mittelgebirge ohne Luchs: Der Schalter bleibt sinnvoll, weil der Nutzen in der getrennten Freigabe liegt. Der Luchs ist im Standard null. Ein Luchs je 122 km² nimmt rechnerisch 7–8 % der Rehe, ähnlich wie die Stufe im Wildmodul.

### 17.3 Wahrnehmung

Die mittlere Bemerkdistanz trifft die Eichwerte: Reh 44 m bei Windstille, 65 m mit dem Wind, 42 m gegen den Wind; Rotwild 57 m. Das ist Eichung, keine Prüfung. Wahrscheinlichkeit, dass ein Reh dich bemerkt:

| Entfernung | gehend, Wind zum Reh | gehend, Wind vom Reh | pirschend, Wind vom Reh | Hochsitz, Dämmerung, Wind zum Reh | Hochsitz, Dämmerung, Wind vom Reh |
|---|---|---|---|---|---|
| 40 m | 0,76 | 0,35 | 0,16 | 0,41 | 0,03 |
| 60 m | 0,38 | 0,13 | 0,06 | 0,16 | 0,01 |
| 100 m | 0,11 | 0,04 | 0,01 | 0,04 | unter 0,01 |

Belegt sind Fluchtdistanz und Windwirkung beim Gehen. Pirschen, Stillsitzen, Hochsitz, Licht und Lärm sind Annahmen.

### 17.4 Verbiss: Modell gegen Felddaten

Das Modell rechnet `Zuwachsfaktor = 1 − p · L`; L sind verlorene Jahre Höhenzuwachs je Leittriebverbiss. Aus den Felddaten folgt `L = 1 − Trieb verbissen / Trieb unverbissen` (`wd-verbiss-triebverhaeltnis-*`). An der Rechnung ist nichts geändert.

| Baumart | L im Modell | L aus Felddaten (95-%-Bereich) | ab 10 cm Höhe | Urteil |
|---|---|---|---|---|
| Buche | 0,5 | 0,47 (0,24–0,61) | 0,49 (0,25–0,61) | passt |
| Bergahorn (Edellaub) | 1 | 0,29 (0,19–0,42) | 0,26 (0,13–0,43) | Modell zu hoch |
| Fichte | 0,3 | −0,04 (−0,29–0,18) | −0,10 (−0,37–0,12) | Modell eher zu hoch |
| Tanne | 2 | 0,51 (0,36–0,65) | 0,15 (−0,07–0,42) | nicht entscheidbar |

Grenzen: Die Daten zeigen nur den letzten Trieb. Das abgebissene Stück und spätere Jahre fehlen; bei der Tanne, die über Jahre nachhinkt, ist das der größere Teil. Die Pflanzen sind meist unter 40 cm hoch und stammen aus Berglagen. Wild wählt eher wüchsige Pflanzen, das verdeckt Verluste.

## 18. Verbiss in Öffnungen (2026-12-23)

Die Faktoren dieses Abschnitts sind durch Abschnitt 20 ersetzt.

`verbiss({ …, ort: 'oeffnung' })` vervielfacht die Verbissrate je Baumart (`sa-verbiss-oeffnung`); ohne `ort` ist das Ergebnis unverändert. Grundlage ist der Vergleich geräumter Käferflächen mit dem Bestand daneben in reinen Rehwildgebieten (Leittriebverbiss Tanne 29 gegen 21 %, Bergahorn 33 gegen 21, Eberesche 34 gegen 20, Buche 15 gegen 9). Zaunvergleich am Ort: Prüfbericht des Betriebsmoduls, Abschnitt 23.

Eine Unsicherheit bleibt: Die BWI-Prozente enthalten selbst einige Öffnungen; der Faktor ist deshalb eher etwas zu hoch angesetzt. Weil er auf die Rate statt auf den Anteil wirkt, ist er zugleich etwas zu niedrig. Beides ist nicht beziffert.

`node --test simulation/wild/test/*.test.js`: 112 Prüfungen, 112 bestanden (neu 1).

## 19. Berichtigte Jagdfläche und Streckendichten (23.12.2026)

### 19.1 Anlass und Entscheidung

Die Rehstrecke 3,35 je 100 ha und die Jagdfläche 1.578.141 ha zählten den Landeswald doppelt. Die amtliche Liste aller Jagdbezirke (Drs. 7/8489, Anlage 1) enthält alle 268 Landesjagdbezirke der Anlage 2 schon, mit gleicher Strecke und gleicher Fläche.

Als Jagdfläche gilt 1,43 Mio. ha (Spanne 1.398.135–1.434.169, `wi-jagdflaeche-th-summe-drs-7-8489`). Dafür sprechen die vollständige Summe der amtlichen Liste (1,40 Mio. ha), das Ministerium über die Presse und zwei WILD-Berichte. Die 1.569.199 ha des WILD-Berichts 2021 sind verworfen: Das wären rund 97 % der Landesfläche.

| Größe | alt | neu | mit 1.398.135 ha | mit den verworfenen 1.569.199 ha |
|---|---|---|---|---|
| Strecke Reh (Stück/100 ha und Jahr) | 3,35 | 2,94 | 3,01 | 2,68 |
| Strecke Schwarzwild | 2,14 | 2,37 | 2,42 | 2,16 |
| Referenzdichte Reh (Stück/100 ha) | 6,28 | 5,51 | 5,65 | 5,03 |
| Referenzdichte Schwarzwild | 2,09 | 2,31 | 2,36 | 2,10 |

### 19.2 Ältere Spielstände

`schwarzwildStand: '2013'` und `'2024-alt'` lesen ihre Zahlen aus `sa-altstand-2013` und `sa-altstand-2024-alt`. Beide ergeben über drei Reviere und zwölf Jahre dieselbe Prüfsumme wie die Fassungen, mit denen die Spielstände angelegt wurden (`test/zusatz.test.js`).

### 19.3 Eichungen

| Größe | alt | neu |
|---|---|---|
| Anblick / Erlegung je Rehansitz bei Referenzdichte | 0,283 / 0,092 | unverändert, die Eichung ist relativ |
| dasselbe bei festen 6 Rehen/100 ha | 0,273 / 0,088 | 0,304 / 0,099 |
| Anblick / Erlegung je Sauansitz bei Referenzdichte | 0,131 / 0,073 | unverändert |
| dasselbe bei festen 2 Sauen/100 ha | 0,125 / 0,070 | 0,114 / 0,063 |
| Anteil der Rotwild-Einstandsgebiete an der Jagdfläche | 0,210 | 0,232 |
| Leittriebverbiss im Landesmittel (Eiche / Edellaub / Buche / Tanne) | 30,5 / 25,7 / 11,9 / 14,1 % | unverändert, Eichpunkt |
| dasselbe, nur Rehwild bei Referenzdichte | 29,1 / 24,5 / 11,3 / 13,4 % | 27,7 / 23,3 / 10,7 / 12,7 % |
| Untergrenze des flachen Dichtebereichs (Verbissdruck) | 0,597 | 0,680 |
| Eichenverbiss bei halber Rehdichte | 17,8 % | 15,0 % |
| Neuschäle Fichte im Landesmittel | 1,12 %/a | 1,23 %/a (BWI 2022: 0,99) |
| Wolf niedrig / mittel / hoch: Rate Reh | 0,054 / 0,108 / 0,162 | 0,061 / 0,123 / 0,184 |
| Wolf niedrig / mittel / hoch: Rate Schwarzwild | 0,023 / 0,046 / 0,069 | 0,021 / 0,041 / 0,062 |
| Wolfsanteil an der Sterblichkeit, Stufe mittel (Lausitz rund 10 %) | 10,9 % | 11,2 % |
| Jagd : Wolf beim Reh, Stufe niedrig (Italien 8–9) | 9,9 | 8,7 |
| Luchs niedrig / mittel / hoch: Rate Reh (Schweden 11 %) | 0,071 / 0,083 / 0,101 | 0,081 / 0,095 / 0,115 |
| 300 ha, landesüblich: Rehstrecke / Sauenstrecke je Jahr | 10,1 / 6,4 | 8,8 / 7,1 |
| Gesellschaftsjagd 500 ha, 75 Stände, 22 Hunde: Reh / Rot / Sau | 2,33 / 4,65 / 2,01 | 2,05 / 4,65 / 2,22 |
| Gesellschaftsjagd 100 ha, 12 Schützen, 4 Hunde: Reh / Sau | 0,39 / 0,35 | 0,34 / 0,39 |
| dasselbe als Stöberjagd: Reh | 2,11 | 1,85 |
| Wilddichte je Region, Reh: Thüringer Wald / Schiefergebirge | 5,57 / 5,41 | 4,89 / 4,75 (Verhältnisse 0,886 / 0,861 unverändert) |

Die Bezugsanteile der Gesellschaftsjagd (Pfälzerwald, Kastl) hängen nicht an der Referenzdichte und sind unverändert. Der Prüfstein der Schäle entfernt sich etwas von der Messung (Verhältnis 1,24 statt 1,13, erlaubt 1,5).

### 19.4 Kitzüberleben

Die Eichung des Zusatzmoduls Rehbestand ergibt weiter 0,953. Alle Klassen schrumpfen im selben Verhältnis (Schmalrehe 1,01, Geißen vor dem ersten Setzen 0,60, ältere Geißen 1,16, Jährlinge 1,01, Böcke 1,75 je 100 ha). Der Wert hängt nicht an der Strecke, sondern am Zuwachs der Verordnung (1,20 je weibliches Stück). Plausibler wird er also nicht. Gemessen sind 0,76–0,78 auf der Schwäbischen Alb und 0,66 in Norwegen.

Mit Altersklassen und Abschuss nur auf Geißen schwankt der Bestand im Modell von Jahr zu Jahr stark (37 bis 54 % der Referenz). Ein einzelner Endwert wie in Abschnitt 17.2 ist dort nicht aussagekräftig. Das war schon vor der Berichtigung so.

### 19.5 Geänderte Prüfungen

| Prüfung | alt | neu |
|---|---|---|
| Strecke der Landesjagdbezirke | fester Faktor 6,0/3,35 | Faktor aus den Kennzahlen (2,05); Strecke 6,04, im Soll 5,81–6,27 |
| ältere Stände bitgleich | nur 2013 | 2013 und 2024-alt, Prüfsummen fest |
| Schwarzwilddichte | fest 2,09 | Rückrechnung aus den Kennzahlen; feste Werte nur für die eingefrorenen Stände |
| neu | – | Jagdfläche gegen die amtliche Liste; Landesmittel der Rehstrecke gleich dem flächengewichteten Mittel aus Landeswald und übrigen Bezirken (schließt eine Doppelzählung aus) |

`node --test simulation/wild/test/*.test.js`: 126 Prüfungen, 126 bestanden (neu 1).

## 20. Berichtigte Hochrechnung der BWI und Verbiss in Öffnungen (23.12.2026)

### 20.1 Fehler und Berichtigung

Die Inventur zählt Pflanzen von 20–50 cm auf einem Kreis von 1 m Radius und erweitert ihn auf 2 m, wenn dort weniger als vier stehen. `bwi_verjuengung.py` rechnete immer mit 2 m. Welcher Radius galt, steht je Punkt in `subplots_relative_position.radius`; das Werkzeug liest ihn jetzt. Die Regel „ab vier gezählten Pflanzen 1 m“ wäre auch falsch: In Thüringen haben 2022 von 700 Punkten mit mindestens vier kleinen Pflanzen 382 einen Kreis von 2 m.

Auch die Verbissprozente waren betroffen, weil Zählungen verschieden großer Kreise ungewichtet zusammengefasst waren. Mit Kreisfläche gewichtet treffen die Rohdaten die amtliche Tabelle: Eiche 23,0 und Buche 11,1 % (`vb-th-bwi2022-terminal-ungeschuetzt-*`, neuer Test).

| Größe | alt | neu |
|---|---|---|
| Pflanzen 20–130 cm je ha, Thüringen 2022 / 2012 | 5 043 / 5 767 | 8 106 / 10 798 |
| nach Grundfläche des Oberstands | 3 842–6 116 | 5 458–9 697 (unter 12 m²/ha rund ein Drittel weniger) |
| nach Bestandestyp | 3 242–7 962 | 3 634–15 639 |
| Leittriebverbiss Eiche / Edellaub / sonstiges Laub | 30,5 / 25,7 / 33,5 % | 23,0 / 23,4 / 36,3 % |
| Buche / Fichte / Kiefer | 11,9 / 1,1 / 5,9 % | 11,1 / 0,8 / 5,1 % |
| Lärche / Tanne / Douglasie (sechs Länder) | 6,1 / 14,1 / 7,5 % | 5,8 / 14,5 / 7,2 % |
| im Zaun, sechs Länder: Buche / Eiche / Edellaub / sonstiges Laub / Tanne | 11,0 / 14,0 / 28,8 / 19,7 / 9,0 % | 10,5 / 10,6 / 27,1 / 21,3 / 7,6 % |
| Elastizität nach Pflanzenzahl (−δ) | −0,119 ± 0,024 | −0,105 ± 0,019 |
| Elastizität nach Anteil der Art | −0,123 ± 0,022 | −0,112 ± 0,021 |

Die Zahl der Pflanzen und δ wirken über das Angebot nur schwach: Eine Pflanzung von 2 750/ha senkt den Verbiss jetzt um 3 statt 5 %.

### 20.2 Verbissbezug bei Referenzdichte Reh 5,51

Der Verbissdruck 1 ist das Landesmittel (Reh 5,51 plus anteilig Rotwild). Er trifft die Referenzprozente genau, unabhängig vom Betrag der Rehdichte. Das bleibt mit der gesenkten Dichte stimmig.

| Leittriebverbiss Eiche / Edellaub / Buche; Mischbaumarten nach Gutachten | alt | neu |
|---|---|---|
| Landesmittel | 30,5 / 25,7 / 11,9; 19,6 % | 23,0 / 23,4 / 11,1; 18,4 % |
| nur Rehwild, 5,51 | 27,7 / 23,3 / 10,7; 17,7 % | 20,8 / 21,1 / 10,0; 16,6 % |
| 12 Rehe | 31,8 / 26,8 / 12,5; 20,4 % | 24,0 / 24,4 / 11,6; 19,2 % |
| 20 Rehe, strenger Winter | 40,3 / 34,4 / 16,5; 26,2 % | 31,0 / 31,5 / 15,4; 24,6 % |

Das Ziel von 25 % wird damit im Gutachten noch seltener verfehlt: mit 20 Rehen und strengem Winter gar nicht mehr, erst mit rund 34.

### 20.3 Öffnungen und Höhenverlust der Buche

Faktor in Öffnungen (`sa-verbiss-oeffnung`), alt → neu: Buche 1,67 → 1,3; Edellaub 1,57 → 1,1; Eiche 1,58 → 1,15; Tanne 1,38 → 1,2; sonstiges Laub 1,70 → 1; Kiefer und Lärche 1,58 → 1. Fichte und Douglasie bleiben bei 1. Offen gegen geschlossen in der Inventur, gewichtet, 2012 / 2022: Buche 1,27 / 1,21, Eiche 1,69 / 1,14, Edellaub 1,00 / 1,24, alle 0,91 / 1,11. Tanne und Lärche sind gesetzt, nicht gemessen.

Höhenverlust der Buche 0,5 → 0,7 Jahre. Verhältnis ohne zu mit gewartetem Zaun am Ort, fünf Zufallsreihen, 5,51 Rehe, Freifläche von 1 ha:

| Rechnung | Höhe Buche nach 7 Jahren | Buche über 1,3 m nach 5 Jahren | Edellaub / Eiche / Tanne über 1,3 m nach 5 Jahren |
|---|---|---|---|
| bisher (Faktor 1,67; 0,5 Jahre) | 0,95 | 0,90 | 0,54 / 0,45 / 0,59 |
| Faktor 1,3; 0,5 Jahre | 0,96 | 0,93 | 0,68 / 0,68 / 0,62 |
| **Faktor 1,3; 0,7 Jahre** | 0,94 | 0,90 | 0,68 / 0,68 / 0,62 |
| Faktor 1,3; 1,0 Jahre | 0,92 | 0,86 | 0,68 / 0,68 / 0,62 |
| gemessen | 0,76 (5 Jahre, unter Schirm), 0,84 (7 Jahre) | 0,63 (meist unter Schirm) | Bergahorn 0,26; alle Gehölze in Lücken 0,40 |

Beide Änderungen heben sich bei der Buche auf. Die Zaunversuche zeigen bei allen Arten eine stärkere Wirkung als das Modell, und Edellaub und Eiche rücken durch die Berichtigung weiter von ihnen ab. Der Leittriebverbiss der Inventur allein erklärt die Zaunversuche also nicht; mögliche Gründe sind Verbiss an Keimlingen unter 20 cm und höhere Wilddichten an den Versuchsorten. Angepasst wurde darauf nichts.

### 20.4 Ältere Spielstände

`'2013'` und `'2024-alt'` lesen auch ihre Verbisszahlen aus einer eingefrorenen Annahme (`sa-altstand-verbiss`). Ihre Prüfsummen sind unverändert.

### 20.5 Geänderte Prüfungen

| Prüfung | alt | neu |
|---|---|---|
| Reihenfolge der Verbissprozente | Eiche über Edellaub | beide gleichauf (Abstand unter 2 Punkten) |
| Tanne nahe Buche | unter 3 Punkten | unter 4 Punkten |
| Ziel 25 % verfehlt | 20 Rehe, strenger Winter | 34 Rehe, strenger Winter |
| Rangfolge der Verluste im Buchenbestand | Eiche am stärksten | Eiche zwischen Tanne (0,70) und Edellaub (0,82), Buche weiter am schwächsten |
| Eiche ohne/mit Zaun im Kohortenmodell | unter 0,8 | bekannte Abweichung, 0,83 |
| Aufschlag in Öffnungen | wie Käferflächen | im 95-%-Bereich der Inventur und unter den Käferflächen |
| neu | – | eigene BWI-Auswertung gleich der amtlichen Tabelle |

### 20.6 Offen

- Die Eiche ist über 50 cm Höhe stärker verbissen als darunter (Thüringen 55,5 gegen 17,9 %, dort nur 146 Pflanzen; in allen fünf Nachbarländern dieselbe Richtung). Ein Referenzwert je Höhenklasse fehlt.
- Wirkung der Zaunversuche (20.3).

`node --test simulation/wild/test/*.test.js`: 127 Prüfungen, 127 bestanden (neu 1).

## 21. Zuwachsfassung „gemessen“ (23.12.2026)

### 21.1 Anlass

Vier Belege passten nicht zusammen: Von markierten Tieren lag nur rund die Hälfte auf der Strecke, das Modul kannte aber keine unbemerkten Verluste. Der Rehzuwachs der Verordnung (120 %) liegt über den Messungen (45–95 %). Das Zusatzmodul Rehbestand brauchte ein Kitzüberleben von 0,95 statt 0,66–0,78. Und Wild wirkt im Modell schwächer als in Zaunversuchen. Die Vorgabe bleibt unverändert; dazu kommt eine wählbare zweite Fassung.

### 21.2 Rechenweg

Im stabilen Bestand ist Zuwachs = Strecke + unbemerkte Verluste. Mit z (Zuwachs je Stück im Frühjahr bis zum Beginn der Jagdzeit) und u (unbemerkter Anteil der Todesfälle danach) folgt N = S/((1 − u) · z).

- **Reh:** z = 0,90/2 = 0,45. u = 0,17: N = 2,94/(0,83 · 0,45) = 7,87.
- **Rotwild:** z = 0,60/2 = 0,30. u = 0,175: N = 1,41/(0,825 · 0,30) = 5,70.
- **Schwarzwild:** Der gemessene Zuwachs von 115,2 % ist netto, denn er stammt aus zwei Zählungen und der Strecke dazwischen. Die Verluste kommen deshalb zum Zuwachs hinzu, statt vom Bestand abzugehen: N bleibt 2,37/1,024 = 2,31.

Drei Doppelzählungen sind vermieden: Kitze, die vor der Jagdzeit sterben, stecken im Zuwachs und nicht in u. Der Messwert bei Reh und Rotwild wird nicht noch einmal mit der Dichte gedämpft; eine frühere Überschlagsrechnung tat das. Fallwild bleibt Teil der Strecke.

Der Rehzuwachs von 90 % ist gewählt, nicht gemessen. Die einzige Messung, die mit dem Beginn der Jagdzeit endet, liegt bei 95 %; damit bräuchte das Zusatzmodul ein Kitzüberleben von 0,79, knapp über der höchsten Messung. Bei 90 % sind es 0,73.

### 21.3 Beide Fassungen

| Größe | Vorgabe | gemessen, niedrig | gemessen, mittel | gemessen, hoch | gemessen im Feld |
|---|---|---|---|---|---|
| Reh je 100 ha | 5,51 | 6,53 | 7,87 | 9,82 | 3,95 (Ziegelroda) |
| Rotwild je 100 ha Einstandsgebiet | 4,23 | 4,70 | 5,70 | 8,39 | 3,7 (Losung 1998) |
| Schwarzwild je 100 ha | 2,31 | 2,31 | 2,31 | 2,31 | 2,6 (1,5–3,7; Brandenburg) |
| Strecke Reh / Rot / Schwarz | 2,94 / 1,41 / 2,37 | gleich | gleich | gleich | – |
| unbemerkte Verluste Reh / Rot / Schwarz je 100 ha | 0 / 0 / 0 | 0 / 0 / 2,73 | 0,60 / 0,30 / 3,02 | 1,48 / 1,11 / 3,37 | – |
| Kitzüberleben bis zur Jagdzeit | 0,95 | 0,73 | 0,73 | 0,73 | 0,66–0,78 |
| Verbiss Landesmittel: Eiche / Edellaub / Buche / Tanne in % | 23,0 / 23,4 / 11,1 / 14,5 | gleich | gleich | gleich | Eichpunkt |
| Verbiss Eiche bei festen 5,51 Rehen in % | 20,8 | 18,2 | 15,3 | 11,8 | – |
| Neuschäle Fichte bei Referenzdichte in % | 5,2 | 5,2 | 5,2 | 5,2 | Eichpunkt |
| Neuschäle Fichte bei festen 4 Stück Rotwild in % | 4,9 | 4,4 | 3,7 | 2,5 | – |
| Wolf, Stufe mittel: Rate Reh / Rot / Schwarz in % | 12,3 / 1,7 / 4,1 | 10,4 / 1,5 / 4,1 | 8,6 / 1,3 / 4,1 | 6,9 / 0,9 / 4,1 | – |
| Luchs, Stufe mittel: Rate Reh in % | 9,5 | 8,0 | 6,6 | 5,3 | 11 (Schweden) |
| Ansitz Reh, 3,3 h abends: Anblick / Erlegung in % | 28,3 / 9,2 | gleich | gleich | gleich | Eichpunkt |
| Reh nach 10 Jahren ohne Abschuss, 300 ha, Vielfaches der Referenz | 2,05 | 1,97 | 1,74 | 1,53 | – |

Verbiss, Schäle und Ansitz sind im Modell an der Referenzdichte geeicht. Steigt sie, steigt der Bezug mit. Die Zahl der Risse hängt nicht von der Fassung ab; der Anteil des Wolfs an allen Todesfällen sinkt bei Stufe mittel von 11 auf 7 %, weil die unbemerkten dazukommen.

### 21.4 Gegenprobe an gemessenen Beständen mit bekannter Strecke

Im Pfälzerwald sind Dichte und Strecke derselben Fläche bekannt. Aus der Strecke zurückgerechnet:

| Fall | Strecke je 100 ha | gemessen | Vorgabe | gemessen, mittel |
|---|---|---|---|---|
| Reh 2015–2018 | rund 3 | 6,5–7,3 | 5,6 | 8,0 |
| Reh 2011 | 1,6–2,4 | 4,5 | 3,0–4,5 | 4,3–6,4 |
| Rotwild | 1,0–1,3 | 3,3–3,7 | 3,0–3,9 | 4,0–5,3 |
| Schwarzwild | 2,4 | 4,5–5,0 | 2,3 | 2,3 |

Beim Reh liegt die Vorgabe etwa so weit zu niedrig wie die zweite Fassung zu hoch; am besten passt die Stufe niedrig (6,7 und 3,6–5,3). Beim Rotwild trifft die Vorgabe. Beim Schwarzwild sind beide zu niedrig. Ziegelroda (3,95 Rehe) spricht gegen die zweite Fassung. Es ist aber ein einzelnes Gebiet ohne veröffentlichte Rehstrecke, und Wärmebildzählungen lagen anderswo bei 58–88 % der Kotgenetik (`bs-waermebild-boden-gegen-genetik`).

### 21.5 Zaunversuche

Verhältnis ohne zu mit Zaun nach 5 Jahren, je fünf Läufe, Freifläche; Höhe nach 5 und 7 Jahren:

| Fassung, Rehdichte | Höhe Buche | Buche über 1,3 m | Edellaub / Eiche / Tanne über 1,3 m | alle, in Lücken |
|---|---|---|---|---|
| Vorgabe, 5,51 | 0,95 / 0,94 | 0,90 | 0,68 / 0,68 / 0,62 | 0,89 |
| gemessen, 7,87 | 0,95 / 0,94 | 0,90 | 0,68 / 0,67 / 0,61 | 0,89 |
| Vorgabe, doppelt (11,0) | 0,94 / 0,94 | 0,88 | 0,63 / 0,63 / 0,56 | 0,88 |
| gemessen, doppelt (15,7) | 0,94 / 0,94 | 0,88 | 0,63 / 0,63 / 0,56 | 0,87 |
| gemessen im Feld | 0,76 / 0,84 | 0,63 | Bergahorn 0,26 | 0,40 |

Der Widerspruch wird nicht kleiner. Mehr Wild im Landesmittel ändert den Verbiss nicht, weil die Verbissprozente der Inventur feststehen, und selbst die doppelte Dichte ändert wenig. Die Ursache liegt also nicht im Bestand, sondern in der Wirkung je Verbiss oder in Verbiss, den die Inventur nicht erfasst.

### 21.6 Einordnung

Vorgabe bleibt die Verordnungsfassung. Sie trifft Rotwild und Ziegelroda besser, und die zweite Fassung verbessert weder Zaunversuche noch Schwarzwild. Für die zweite Fassung sprechen der gemessene Zuwachs und das Kitzüberleben; sie gehört zum Zusatzmodul Rehbestand und zeigt, wie unsicher der Bestand ist (Reh 5,5–9,8 je 100 ha bei gleicher Strecke). Zu wechseln wäre, wenn aus einem Thüringer Gebiet Strecke, Dichte und Kitze je weibliches Stück zusammen vorliegen und S/N beim Reh unter 0,45 liegt.

### 21.7 Prüfungen

Neu: Prüfsumme der Vorgabe (Stand vor dem Einbau), Stückbilanz und gleiche Strecke je Stufe, belegte Bereiche, Regler und falsche Eingaben, Streckenrückrechnung, Kitzüberleben. Die Streckenrückrechnung teilt in der zweiten Fassung durch den nutzbaren Zuwachs, sonst käme beim Schwarzwild weniger als die Hälfte des Bestands heraus.

`node --test simulation/wild/test/*.test.js`: 133 Prüfungen, 133 bestanden (neu 6).

## 22. Schälschaden, Dachs, Reh-Streifgebiet (24.12.2026)

| Größe | alt | neu | Grundlage |
|---|---|---|---|
| Wertverlust je geschältem Baum | 25 % | 15 % (11–24) | `nr3-sc-wertverlust-fichte-je-geschaeltem-baum`: eigene Rechnung aus zwei Untersuchungen an Fichte. Die 25 % waren ein Zitat aus zweiter Hand über ganze Bestände |
| Dachs, Geburten | 30 % (Annahme) | 35 % (30–40) | `nr3-dachs-zuwachs-hakel`, gemessen |
| Dachs, Bestand ohne Jagd | 1,2 je 100 ha | 1,52 je 100 ha | abgeleitet, `sa-nw-dachs-gleichgewicht` |
| Dachs, nachhaltig höchstens | 0,09 je 100 ha und Jahr | 0,133 | Folge |
| Reh-Streifgebiet im Waldgebiet, Spanne | 137–432 ha | 351–432 ha | 137 ha ist das Kerngebiet; die Rechnung nutzt nur den Mittelwert 351 ha |

**Dachs.** Die Thüringer Jagdstrecke ohne Fallwild (2.625 Stück × 0,72 auf 1.434.169 ha = 0,132 je 100 ha) hält den Startbestand von 0,84 jetzt genau. Das ist gesetzt, keine Bestätigung. Unabhängig ist nur der Vergleich mit den Dichten auf dem Kontinent (0,16–1,52 je 100 ha): Der Bestand ohne Jagd liegt am oberen Rand. Die Reserve ist klein. Eine Strecke von 0,16 je 100 ha senkt den Bestand in zehn Jahren um mehr als ein Viertel, dauerhaft löscht sie ihn aus; Zuwanderung aus der Umgebung fehlt im Modell.

**Rotwild.** Die Vorgabe bleibt bei 75 % der Weibchen. Das ist der Satz der Jagdverordnung, kein Messwert und kein Fehler. Gemessene Werte liegen bei 60 % (`wd-rot-zuwachs-nutzbar-th`, `nr3-rot-zuwachs-weiblich-sept`); die Zuwachsfassung `'gemessen'` rechnet damit.

**Prüfsummen.** Die Vorgabe hat eine neue Prüfsumme, weil die Schälangabe im Ergebnis steht. Mit dem alten Wertverlust ergibt sich die alte; Bestand, Strecke und Verbiss sind also unverändert. Die älteren Stände `'2013'` und `'2024-alt'` behalten 25 % und rechnen bitgleich.

`node --test simulation/wild/test/*.test.js`: 133 Prüfungen, 133 bestanden.
