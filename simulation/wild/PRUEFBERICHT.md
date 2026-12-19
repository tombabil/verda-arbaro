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
