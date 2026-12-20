# Prüfbericht Wildmodul

Stand 2026-12-19, erste Fassung. Alle Tests: `node --test simulation/wild/test/` (33 Tests, alle bestanden). Die Prüfwerte unten stammen aus denselben Funktionen.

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

Soll erfüllt: Auf 5 ha ändert sich die Dichte um höchstens 1 %. Auf 75 ha (Mindestgröße der Eigenjagd) wirkt der eigene Abschuss schon spürbar, aber gedämpft. Grundlage ist das Rehstreifgebiet von 351 ha aus einem Nationalpark mit geringer Dichte; in dichteren Beständen sind Streifgebiete vermutlich kleiner (nicht belegt), dann wirkt eigener Abschuss auf mittleren Flächen stärker.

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
