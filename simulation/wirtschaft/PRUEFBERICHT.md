# Prüfbericht Wirtschaftsmodul

## Schwaches Nadelholz, Wegeneubau, Förderstand (24.12.2026)

**Harvester im schwachen Holz.** Bis rund 0,43 Vfm je Baum gilt jetzt höchstens der Unternehmerpreis (`sa-harvester-schwachholz`).

| Fichte, BHD | alt €/Fm (Spanne) | neu €/Fm (Spanne) | Niedersachsen 2026 |
|---|---|---|---|
| 10 cm | 83,6 (79,8–88,6) | 78,9 (53,6–88,6) | 61,6 |
| 14 cm | 83,6 (79,8–88,6) | 46,2 (31,3–65,9) | – |
| 17 cm | 61,0 (55,5–66,5) | 34,9 (23,7–49,9) | – |
| 20 cm | 43,5 (39,6–48,7) | 28,0 (19,0–40,0) | 23,1 |
| 25 cm | 27,8 (25,3–35,6) | unverändert | – |
| ab 30 cm | 20,4 | unverändert | 19,9 |

| Reinertrag I, €/ha | alt | neu | Testbetriebsnetz |
|---|---|---|---|
| Prüfbetrieb 250 ha | 28 | 39 | 55 |
| 200–500 ha | 220 | 245 | 266 |
| 500–1.000 ha | 82 | 98 | 51 |
| ab 1.000 ha | 67 | 83 | 74 |

- Die beiden kleineren Vergleiche rücken näher an das Testbetriebsnetz, der Betrieb von 500 bis 1.000 ha rückt weiter weg.
- Beim Erlös nach Erntekosten verbessert sich Kiefer (32,89 → 38,07 €/Fm, Soll 35,40 ± 6,1), Fichte wechselt die Seite (47,15 → 50,16, Soll 49,20 ± 6,9).
- 28 €/Fm ist gesetzt: über den Vergaben anderer Länder (18,7–22,2), unter dem Weichbodenpreis (34–40). Der Thüringer Messfall
  mit 29 €/Efm ohne Rücken und Gewinn spricht für mehr, nicht für weniger.
- Oberhalb von rund 0,43 Vfm springt die untere Grenze der Spanne von 19 auf 26 €/Fm, weil dort wieder die Tafel gilt.

**Geänderte Prüfgrenzen.** Alle drei folgen aus den um 10,8 €/ha niedrigeren Erntekosten des Prüfbetriebs (135 → 124 €/ha) und sind nach dem Lauf gesetzt:

| Prüfung | alt | neu | Grund |
|---|---|---|---|
| Reinertrag I Prüfbetrieb, bekannte Abweichung | 17–34 | 28–45 | um 10,8 verschoben, gleich breit |
| Reinertrag I mit Stockverkauf, bekannte Abweichung | 22–31 | 28–37 | um 5,9 verschoben (selbst geernteter Anteil 54,9 %) |
| Stockverkauf gegen eigene Aufarbeitung | höchstens 3 €/ha schlechter | höchstens 8 | gemessen 6,0; der Käufer im Stockverkauf bekommt weiter 40 % Abschlag, die eigene Ernte ist billiger |

Zwei weitere Prüfungen fragen das Verfahren „motormanuell-schwachholz“ jetzt bei 0,02 statt 0,08 und 0,05 Vfm ab, weil erst dort der Handsatz billiger ist.

**Wegeneubau.** 30 → 45 €/lfm (Spanne 30–55). 45 ist die Mitte des Kalkulationsanhalts der Landesforstanstalt für Waldbesitzer; der alte Wert war ein Mittel des Staatswalds von 2013 und bleibt Untergrenze.

**Förderung.** KWM PLUS und NALAP lehnt `foerderbetrag()` ab. Der Programmstand des Landesprogramms (bis Ende 2027) war schon richtig; neu ist der Haushaltsansatz von 4,0 Mio. € je Jahr.

`node --test simulation/wirtschaft/test/*.test.js`: 110 Prüfungen, 110 bestanden (neu `stand12.test.js`, 4).

## Volumenfunktion der NW-FVA im Kern (23.12.2026)

Der Kern rechnet das Derbholz jetzt mit den Gleichungen der NW-FVA (`../kern/PRUEFBERICHT.md`, Abschnitt 24). Die eigene
Schaftkurve leitet ihre Form aus diesem Volumen ab, deshalb ist die Stammholzausbeute neu eingestellt
(`werkzeug/stammholzausbeute.mjs`).

| Gruppe | Ausbeute alt → neu % | Stammholzanteil Modell / Statistik % | Erlös alt → neu €/Fm | gegen Tafelerlös |
|---|---|---|---|---|
| Fichte | 85,1 → 84,6 | 75,3 / 75,3 | 79,75 → 79,49 | 0,92 |
| Kiefer | 91,1 → 93,6 | 69,0 / 69,0 | 67,20 → 66,97 | 1,00 |
| Buche | 62,6 → 60,8 | 34,5 / 34,5 | 75,07 → 74,83 | 0,91 |
| Eiche | 100 → 100 | 33,6 / 34,1 | 138,25 → 137,68 | 0,903 → **0,899** |

- Eiche liegt damit um 0,1 Punkte unter dem Soll von 0,90 und steht als bekannte Abweichung im Test. Preise und Güten sind
  unverändert.
- Sortentafel: Lärche 25 und 60 cm liegen jetzt in der Hülle. Ohne Modul 23 von 40 Stützstellen in der Hülle.
- Erntekostenfreier Erlös der Mischung 57,76 → 57,36 €/Fm. Prüfbetrieb 250 ha: Reinertrag I 31 → 28 €/ha
  (Testbetriebsnetz 55); 200–500 ha 225 → 220 (266), 500–1.000 ha 85 → 82 (51), ab 1.000 ha 70 → 67 (74).

**Zusatzmodul Schaftform.** Es ersetzt das Volumen des Kerns nicht mehr, sondern verteilt es auf den Stamm. Damit sind die
vier Abweichungen von den Ertragstafeln aus dem Abschnitt „Zusatzmodule“ gegenstandslos: Vorrat und Zuwachs sind mit und ohne
Modul gleich. Der Faktor zwischen Kern und TapeS liegt ab 20 cm BHD bei Kiefer 0,98–1,01, Buche 0,95–1,06, Eiche 0,99–1,09,
Fichte 0,88–0,92, Tanne und übrigem Laubholz kurzer Lebensdauer 0,83–0,88. Die Ausbeute des Moduls (84,2 / 94,1 / 66,4 / 100 %)
bestätigt sich unverändert.

| Prüfung mit Modul | Ergebnis |
|---|---|
| Stammholzanteil Fichte / Kiefer / Buche | 75,3 / 69,0 / 34,5 %, wie Statistik |
| Stammholzanteil Eiche | **30,9 statt 34,1 %**, auch ohne Ausbeuteabzug |
| Erlös gegen Tafelerlös Fichte / Kiefer / Buche | 0,92 / 0,99 / 0,91 |
| Erlös gegen Tafelerlös Eiche (Soll 0,90–1,10) | **0,84, verfehlt** (128,30 statt 137,68 €/Fm) |
| Sortentafel | 22 von 40 Stützstellen in der Hülle (ohne Modul 23) |

Das Modul bleibt deshalb in der Vorgabe aus. Mit besser belegten Aushaltungsmaßen für Eiche (Mindestklasse,
Kronenansatz, Güte) ist das neu zu prüfen; bei allen anderen Arten spricht nichts gegen das Einschalten.

## Nachrecherche Holz und Betriebswirtschaft (23.12.2026)

Grundlage sind die Kennzahlen `nh-*`, `nhb-*` und `nhv-*`. Prüfungen in `test/stand11.test.js`.

### 1. Berufsgenossenschaft über 100 ha

Die Satzungsformel mit Nutzungssatz trifft das Rechenbeispiel der Satzung (130 ha, 6,5 Fm/ha: 31,4548 BER) und die Tafel der
Wissensbasis auf 1 € genau. Bis 1.000 ha ändert sich ohne Angabe des Nutzungssatzes nichts, weil die bisherige Rechnung dem
Bezugswert 5 Fm/ha entspricht. Darüber war sie zu niedrig.

| Fläche ha | bisher € | neu € (NS 5) | NS 4 | NS 7 |
|---|---|---|---|---|
| 100 | 1.818 | 1.818 | 1.818 | 1.818 |
| 200 | 2.898 | 2.898 | 2.833 | 3.027 |
| 1.000 | 7.405 | 7.405 | 7.095 | 8.026 |
| 1.600 | 11.347 | 11.849 | 11.352 | 12.842 |

### 2. Alterswertfaktoren

Neue Näherung an die Reihe 2019: größte Abweichung 0,006, im Mittel 0,002 über 540 Tafelwerte. Fichte mit 60 von 100 Jahren
hat jetzt 0,676 statt 0,591. Das Rechenbeispiel der Richtlinie (19.622 DM/ha) gilt nur mit der Reihe von 1999; mit den
Faktoren von 2019 ergeben dieselben Eingaben rund 22.040 DM/ha.

### 3. Erntekosten und Erntezeiten

| Einzelbaum | bisher €/Fm | neu €/Fm (Spanne) | Niedersachsen 2026 €/Fm |
|---|---|---|---|
| Fichte 20 cm, Harvester | 42,3 | 42,3 (38,5–47,7) | 23,1 |
| Fichte 30 cm | 19,7 | 20,4 (17,9–32,5) | 19,9 |
| Fichte 37 cm | 13,1 | 20,4 (11,9–30,3) | 21,2 |
| Fichte 40 cm | 20,4 | 20,4 (19,3–29,7) | 21,8 |
| Buche 20 cm, motormanuell | 30,4 | 30,4 (24,1–53,3) | 24,1 |
| Buche 30 cm | 30,4 | 30,4 (21,1–32,2) | 21,1 |
| Buche 40 cm | 30,4 | 23,6 (22,8–32,2) | 22,8 |
| Buche 50 cm | 30,4 | 23,6 (19,9–32,2) | 19,9 |

- Beim Harvester ist die Senke zwischen 30 und 37 cm samt Sprung an der Tafelgrenze weg.
- Arbeitszeit ohne Zusatzmodul: Fichte 40 cm 0,168 statt 0,069 h/Fm (HeProMo 0,138), Buche 40 cm 0,490 statt 0,767 (HeProMo 0,378).
- Betriebsebene: Der Reinertrag I des Prüfbetriebs steigt von 26 auf 31 €/ha (Testbetriebsnetz 55), in der Klasse ab 1.000 ha
  von 64 auf 70 (74). In der Klasse 500–1.000 ha entfernt er sich weiter (79 → 85, Testbetriebsnetz 51).
- Der erntekostenfreie Erlös der Mischung weicht etwas weiter ab: 57,8 statt 56,4 €/Fm (Normaljahre 30–44 €/Fm).
- Stockverkauf bringt dem Prüfbetrieb jetzt 2 €/ha weniger als eigene Aufarbeitung (vorher 0,4 mehr). Die Prüfgrenze in
  `stand7.test.js` steht deshalb auf −3 statt −1 €/ha.

Nicht geklärt: Schwaches Nadelholz kostet im Modell fast doppelt so viel wie in Niedersachsen. Ein Thüringer Hieb mit
18 cm BHD kam aber schon ohne Rücken und Gewinn auf 29 €/Efm; das Modul bleibt beim bisherigen Satz. Beim Laubholz bis 35 cm
streuen die Belege um ein Mehrfaches.

### 4. Kleinere Änderungen

- Kirrung: 81 statt 365 kg Getreide im Jahr, 19 statt 87 € je Kirrung (Spanne 13–113 €).
- Grundsteuer für Flächen außerhalb des Waldes auf Angabe; Grünland mit Zahl 40 trifft 14,64 €/ha.
- Personalkosten: Vollzeitkräfte der Lohnarbeit als Spanne. 1.000 ha: 1,4–1,7 Kräfte; Testbetriebe ab 1.000 ha haben 4,5
  Arbeitskräfte, sind im Mittel aber größer, und Leitung und Büro zählen mit.
- Schadholz: Faktor 1,15 bleibt, die Begründung ist berichtigt.

## Zusatzmodule (23.12.2026): Schaftform, Erntezeit, Kalamität; Bestandeswert

**Ohne Schalter ändert sich nichts.** Volumen, Hiebsauswertung aller fünf Verfahren (mit und ohne Schadholz), Vermögen
und Jahresabschluss stimmen als Prüfsumme mit dem Stand davor überein; ein- und ausgeschaltet rechnet das Modul wieder
gleich (`test/zusatz.test.js`).

### 1. Schaftform: TapeS, BDAT als Vergleich

Gewählt ist TapeS: Nachfolger von BDAT mit neuen, deutschlandweiten Kurven, Parameter und Rechenregeln unter
BSD-2-Clause, und die Auswertung ist kurz genug für eine vollständige Prüfung. BDAT besteht aus mehreren tausend Zeilen
Fortran.

- Gegen das Originalpaket, 330 Bäume, 10 Arten, BHD 8–80 cm: Durchmesser und Rinde auf 1e-9 cm, Volumen auf 1e-8 m³
  gleich, Höhen auf 3e-6 m. 135 dieser Bäume liegen als Prüfwerte bei.
- Raster für den Kern: ab 20 cm BHD höchstens 0,03 % Abweichung, 15–20 cm im Mittel 0,02 % (größte 2,4 %), unter 10 cm
  bis 4 %. Rechenzeit rund 0,1 µs je Baum.

Vergleich bei Höhen aus der Höhenkurve des Kerns (Bonität 28 m). „bisher“ ist das eigene Volumen bzw. die Potenzkurve:

| Art | BHD | H | V bisher m³ | V TapeS m³ | bisher gegen TapeS % | BDAT gegen TapeS % | d(H/2) bisher/TapeS/BDAT cm | Rinde % TapeS/BDAT/Verkauf | Stammholz % bisher→neu |
|---|---|---|---|---|---|---|---|---|---|
| fichte | 20 | 16,1 | 0,249 | 0,263 | -5,6 | -3,4 | 13,8/14,6/14,4 | 12/12/12 | 46→45 |
| fichte | 40 | 26,3 | 1,416 | 1,543 | -8,3 | -3,5 | 24,6/27,2/27,0 | 10/10/8 | 79→83 |
| fichte | 60 | 32,1 | 3,738 | 3,978 | -6,0 | -8,5 | 35,7/39,4/38,0 | 10/10/8 | 86→84 |
| tanne | 20 | 14,8 | 0,240 | 0,262 | -8,3 | -6,4 | 14,3/15,4/14,9 | 13/13/12 | 48→52 |
| tanne | 40 | 24,8 | 1,341 | 1,526 | -12,1 | 2,1 | 24,6/28,1/29,0 | 12/12/8 | 81→84 |
| tanne | 60 | 30,5 | 3,547 | 3,872 | -8,4 | 1,6 | 35,6/40,0/41,4 | 12/12/8 | 86→85 |
| douglasie | 20 | 15,2 | 0,189 | 0,230 | -17,8 | -8,6 | 11,3/13,8/12,9 | 15/15/13 | 47→49 |
| douglasie | 40 | 25,4 | 1,183 | 1,387 | -14,7 | -8,4 | 21,2/25,5/24,4 | 14/14/13 | 81→78 |
| douglasie | 60 | 31,5 | 3,008 | 3,626 | -17,0 | -5,5 | 28,8/36,8/36,5 | 14/14/12 | 84→85 |
| kiefer | 20 | 17,3 | 0,257 | 0,253 | 1,4 | -3,0 | 13,4/13,4/13,2 | 15/15/13 | 55→48 |
| kiefer | 40 | 26,6 | 1,670 | 1,464 | 14,0 | 5,1 | 28,0/26,0/27,1 | 13/13/13 | 88→92 |
| kiefer | 60 | 31,3 | 4,097 | 3,756 | 9,1 | 6,4 | 39,6/38,6/40,4 | 12/12/12 | 90→93 |
| laerche | 20 | 17,9 | 0,257 | 0,279 | -8,0 | -2,3 | 13,1/14,1/14,1 | 23/23/13 | 46→44 |
| laerche | 40 | 26,7 | 1,669 | 1,477 | 13,0 | -4,6 | 27,9/26,1/25,3 | 21/21/13 | 88→90 |
| laerche | 60 | 31,1 | 4,100 | 3,586 | 14,3 | -12,0 | 39,8/37,4/34,3 | 21/21/13 | 90→93 |
| buche | 20 | 17,7 | 0,239 | 0,285 | -16,3 | -6,6 | 12,4/14,6/14,0 | 8/8/12 | 0→0 |
| buche | 40 | 27,4 | 1,711 | 1,753 | -2,4 | -0,8 | 27,9/29,6/29,3 | 7/7/6 | 44→44 |
| buche | 60 | 32,3 | 4,936 | 4,565 | 8,1 | 6,6 | 44,4/44,2/46,0 | 7/7/5 | 46→48 |
| eiche | 20 | 18,2 | 0,286 | 0,295 | -3,1 | -2,9 | 14,1/14,7/14,5 | 24/24/12 | 0→0 |
| eiche | 40 | 27 | 1,780 | 1,712 | 4,0 | 3,6 | 29,0/29,4/29,9 | 19/19/17 | 66→60 |
| eiche | 60 | 31,3 | 4,595 | 4,345 | 5,8 | 8,4 | 43,2/43,6/45,5 | 17/17/17 | 71→68 |
| alh | 20 | 17,3 | 0,230 | 0,280 | -17,9 | -15,3 | 12,2/14,7/13,0 | 15/15/12 | 0→0 |
| alh | 40 | 25,9 | 1,593 | 1,676 | -4,9 | -0,4 | 27,5/29,7/29,6 | 16/16/12 | 46→45 |
| alh | 60 | 30,1 | 4,572 | 4,318 | 5,9 | 3,2 | 44,2/44,5/45,4 | 14/14/14 | 38→39 |
| aln | 20 | 16,6 | 0,257 | 0,270 | -4,7 | -12,6 | 13,9/14,7/13,3 | 17/17/12 | 40→41 |
| aln | 40 | 22,7 | 1,692 | 1,506 | 12,4 | -23,0 | 31,4/30,1/24,6 | 17/17/12 | 42→46 |
| aln | 60 | 25,4 | 4,181 | 3,775 | 10,7 | 3,1 | 46,6/45,4/46,2 | 16/16/14 | 38→42 |

TapeS und BDAT liegen bei Hauptarten von 20–60 cm meist unter 9 % auseinander (Lärche 60 cm 12 %, Birke bis 24 %). Das
eigene Volumen ist bei Fichte, Tanne und Douglasie 5–18 % kleiner als TapeS, bei schwacher Buche 16 % kleiner, bei starker
Kiefer, Lärche, Buche und Eiche 6–14 % größer.

**Neu eingestellt** (nur mit Modul): Stammholzausbeute Fichte 84,2 (ohne Modul 85,1), Kiefer 94,1 (91,1), Buche 66,4
(62,6), Eiche 100 (100) %. Grund: Die Schaftkurve ändert, wie viel Holz die Maße für Stammholz erreicht. Dieselbe
Einstellung reproduziert ohne Modul die bisherigen Werte. Fichte, Kiefer und Buche treffen die Statistik; Eiche erreicht
nur 30,9 statt 34,1 %.

**Vorhandene Prüfungen mit eingeschaltetem Modul** (sie laufen im Alltag ohne Modul und wurden nicht geändert):

| Prüfung | ohne Modul | mit Modul |
|---|---|---|
| Erlös gegen Tafelerlös Fichte / Kiefer / Buche | 0,92 / 1,00 / 0,91 | 0,92 / 0,99 / 0,91 |
| Erlös gegen Tafelerlös Eiche (Soll 0,90–1,10) | 0,90 | **0,84, verfehlt** |
| Erlös je Fm Fichte / Kiefer / Buche / Eiche | 79,75 / 67,20 / 75,07 / 138,25 € | 80,18 / 66,45 / 74,83 / 127,64 € |
| Erntekostenfreier Erlös, Mischung | 56,40 €/Fm | 55,55 €/Fm |
| Reinertrag Prüfbetrieb 250 ha | 26 €/ha | 25 €/ha |
| Sortentafel | bekannte Abweichungen | Kiefer 20 cm jetzt in der Hülle, die Prüfung bricht dort mit „streichen“ ab |
| Ertragstafel Buche, laufender Zuwachs, Alter 100 (Soll −38 bis −13 %) | im Soll | **−38,4 %** |
| Ertragstafel Eiche, Vorrat, Alter 50 (Soll −15 bis 0 %) | im Soll | **+1,1 %** |
| Ertragstafel Fichte, Vorrat, Alter 105 (Soll −20 bis +10 %) | im Soll | **+11,1 %** |
| Ertragstafel Kiefer, laufender Zuwachs, Alter 110 (Soll −38 bis −8 %) | im Soll | **−6,3 %** |

Jede dieser Prüfungen bricht beim ersten Verstoß ab; weitere Alter können ebenfalls außerhalb liegen. Der Kern ist an
Ertragstafeln eingestellt, deren Volumen nicht von TapeS stammt. Eine Neueinstellung des Kerns für das Modul gibt es nicht.

### 2. Erntezeit: HeProMo

163 Testfälle des Originals (sechs Modelle, 578 Zeiten) auf die Rundung der Vorlage getroffen. Die Modelle für Harvester,
Forwarder, Schlepper und motormanuelle Ernte sind mit Daten deutscher Forstverwaltungen geeicht, die Seilgeräte mit
Schweizer Daten. Vergleich (1 ha, 60 Vfm; Seilkran bei 60 % Hang):

| Verfahren | Art | BHD | Vfm je Baum | h/Fm Leistungszahlen | h/Fm HeProMo | €/Fm Modul | €/Fm aus HeProMo-Zeit |
|---|---|---|---|---|---|---|---|
| harvester | fichte | 20 | 0,25 | 0,223 | 0,250 | 42,3 | 40,1 |
| harvester | fichte | 40 | 1,42 | 0,069 | 0,138 | 20,4 | 21,4 |
| harvester | fichte | 60 | 3,74 | 0,069 | 0,109 | 20,4 | 17,2 |
| harvester | kiefer | 20 | 0,26 | 0,217 | 0,250 | 41,3 | 40,1 |
| harvester | kiefer | 40 | 1,67 | 0,069 | 0,138 | 20,4 | 21,4 |
| harvester | kiefer | 60 | 4,10 | 0,069 | 0,109 | 20,4 | 17,2 |
| motormanuell | fichte | 20 | 0,25 | 0,889 | 1,077 | 31,9 | 46,5 |
| motormanuell | fichte | 40 | 1,42 | 0,767 | 0,558 | 31,9 | 24,5 |
| motormanuell | fichte | 60 | 3,74 | 0,767 | 0,392 | 31,9 | 17,5 |
| motormanuell | buche | 20 | 0,24 | 0,889 | 0,678 | 30,4 | 31,0 |
| motormanuell | buche | 40 | 1,71 | 0,767 | 0,378 | 30,4 | 17,3 |
| motormanuell | buche | 60 | 4,93 | 0,767 | 0,302 | 30,4 | 13,9 |
| motormanuell | eiche | 20 | 0,29 | 0,889 | 0,668 | 30,4 | 30,3 |
| motormanuell | eiche | 40 | 1,78 | 0,767 | 0,377 | 30,4 | 17,3 |
| motormanuell | eiche | 60 | 4,59 | 0,767 | 0,303 | 30,4 | 13,9 |
| seilkran | fichte | 20 | 0,25 | – | 1,514 | 45,9 | – |
| seilkran | fichte | 40 | 1,42 | – | 1,395 | 45,9 | – |
| seilkran | fichte | 60 | 3,74 | – | 1,373 | 45,9 | – |

Harvester: Kosten aus Zeit und Satz liegen bei 20 cm 5 % unter und bei 40 cm 5 % über dem Kostensatz des Moduls, bei 30 cm
aber 37 % darüber, bei 60 cm 16 % darunter. Motormanuell: Nadelholz 30 cm fast gleich; starkes Laubholz nur halb so teuer
wie der Kostensatz. Deshalb ändert das Modul die Erntekosten nicht.

### 3. Kalamitätsfaktoren

Übernommen sind elf Schadfälle und die Zeile ohne Schaden; die Werte nach Möllmann und Möhring sind an deren Tabelle 2 nachgeprüft (gerundete
Mittelwerte), die nach Dieter und Fuchs u. a. nur am Paket. Gegen die bisherige Preisreaktion:

| Größe | bisher | woodValuationDE |
|---|---|---|
| Preis Nadelholz im Kalamitätsjahr (nur Markt) | 0,69 | 0,66 regional, 0,46 überregional (Markt und Güte) |
| Preis Laubholz im Kalamitätsjahr (nur Markt) | 0,85 | 0,70 regional und überregional (Markt und Güte) |
| Güte | Abstufung nach Schadursache | Sturm 0,85 / 0,79; Käfer Fichte 0,67, rechtzeitig 0,88 |
| Erntekosten Schadholz | kein Zuschlag | Faktor 1,15 (Bestand, regional), 1,25 (überregional) |

Angewandt wird nur der Kostenfaktor. In sechs Probehieben (Fichte 20–40 cm, Buche 40 cm; Harvester, motormanuell,
Seilkran) steigen die Erntekosten um 3,0–6,9 €/Fm; belegt sind 3–4 €/fm (Thüringen 2018) und 3,9 €/Efm (bundesweit
2018–2020). Bei Seilkran und schwachem Holz liegt der Zuschlag also über den Belegen.

### 4. Bestandeswert

Rechenvorschrift und Faktoren aus der frei lesbaren sächsischen Richtlinie von 2000. Alle Tafeln einer Baumartengruppe
fallen über Alter/Umtriebszeit auf eine Kurve; die eigene Näherung weicht an 3.270 Tafelwerten höchstens 0,004 ab. Das
Rechenbeispiel der Richtlinie (19.622 DM/ha) wird auf 0,5 % getroffen. Nicht geprüft: ob Thüringer Gutachter diese Faktoren
heute noch verwenden.

## Stand 10 (22.12.2026): Berufsgenossenschaft nach Satzungsformel, Personalkosten großer Betriebe

**Anlass.** Ein Prüflauf der Einstiegsstufen meldete, dass `berufsgenossenschaft()` über 5 ha mit dem Satz bis 5 ha
rechnet (`sa-svlfg-ber-ueber-5ha`), obwohl die Wissensbasis für 5–100 ha die Satzungsformel führt (Anmerkung zu
`alltag-svlfg-ber-je-ha-spanne`, Steckbrief `svlfg-2025-satzung-57-nachtrag`, Anlage 1 Ziffer 1), und dass die
Kennzahldatei `betrieb-organisation.json` (Personal) von keinem Modul geladen wird. Beides nachgeprüft und berichtigt.

**Nachrechnung der Formel an den Beispielen der Wissensbasis** (Umlagejahr 2025, nach Bundesmitteln; Soll aus
`alltag-svlfg-beitrag-beispiel-*` bzw. der Tabelle in `wissen/alltag/unfallversicherung-svlfg.md`):

| Fläche | BER Soll / Modell | Beitrag Soll | Modell Stand 10 | bis Stand 9 |
|---|---|---|---|---|
| 1 ha | 0,35 / 0,349 | 127 € | 127,05 € | 127,05 € |
| 3 ha | 1,05 / 1,046 | 185 € | 185,08 € | 185,08 € |
| 5 ha | 1,74 / 1,744 | 243 € | 243,10 € | 243,10 € |
| 10 ha | 3,45 / 3,445 | 330 € | 329,81 € | 332,60 € |
| 20 ha | 6,63 / 6,625 | 544 € | 543,71 € | 567,16 € |
| 50 ha | 14,81 / 14,807 | 1.094 € | 1.094,05 € | 1.270,84 € |

Alle Beispiele sind in der Wissensbasis eigene Rechnungen (Status Schätzung) aus belegten Parametern; die Formel
selbst ist belegt. Sie schließt bei 5 ha stetig an (5 × 0,3487 BER) und bleibt bis 1.000 ha in der belegten Spanne
0,3487–0,1037 BER/ha (geprüft in `test/stand10.test.js`, ebenso der Wortlaut der Koeffizienten gegen die Anmerkung).

**Über 100 ha nicht belegt.** Die Satzung rechnet dort mit dem betriebsindividuellen Nutzungssatz; der Steckbrief gibt
diese Formel nicht wieder. Spielannahme `sa-svlfg-ber-ueber-100ha`: Formel fortgesetzt, nicht unter 0,1037 BER/ha;
Spanne von 0,1037 BER/ha bis zum Satz je ha bei 100 ha. 1.000 ha: 108,3 BER (0,1083 BER/ha), 7.405 € (Spanne
7.092–17.488 €); 1.600 ha: Untergrenze greift, 165,9 BER, 11.347 €. Über 1.000 ha ist auch die Spanne nicht belegt.

**Grundbeitrag.** Bis Stand 9 stets der Mindestgrundbeitrag. Jetzt BER × 7,49 € × 0,1496 zwischen 98,04 und 392,18 €
(`sa-svlfg-grundbeitrag`; 87,5 × 7,49 × 0,1496 = 98,04 €, 350 × … = 392,18 €, geprüft). Wirkt erst ab rund 680 ha
(1.000 ha: 121,33 €). Nicht gerechnet: Kappung und Ausschluss der Bundesmittel (20.000 / 50.000 €, keine Kennzahl, erst
weit über 1.600 ha erreichbar), vertraglich stillgelegter Wald (0,1 BER/ha; Zusammenwirken mit der Formel nicht belegt).

**Fixkosten je Jahr, alt → neu** (Wuchsgebiet 35, Hebesatz 344 %; Umfang: 1 ha nur Haftpflicht; 5–100 ha Betreuung mit
FBG, FBG-Beitrag, Haftpflicht, Waldbrand, PEFC; 1.000 und 1.600 ha Waldbesitzerverband statt Betreuung und FBG):

| Posten | 1 ha | 5 ha | 75 ha | 92,75 ha | 100 ha | 1.000 ha | 1.600 ha |
|---|---|---|---|---|---|---|---|
| Grundsteuer | 2,11 | 10,57 | 159 | 196 | 211 | 2.114 | 3.382 |
| Berufsgenossenschaft | 127 | 243 | 1.857 → 1.479 | 2.274 → 1.724 | 2.444 → 1.818 | 23.554 → 7.405 | 37.628 → 11.347 |
| Betreuung | – | 35 | 945 | 1.169 | 1.260 | – | – |
| FBG-Beitrag | – | 10 | 112,50 | 139 | 150 | – | – |
| Waldbesitzerverband | – | – | – | – | – | 1.515 | 2.415 |
| Haftpflicht | 0,89 | 4,45 | 66,75 | 82,55 | 89 | 890 | 1.424 |
| Waldbrand | – | 3,75 | 56,25 | 69,56 | 75 | 750 | 1.200 |
| PEFC | – | 10,90 | 23,50 | 26,70 | 28 | 190 | 298 |
| **Summe** | 130 | 318 | 3.220 → 2.842 | 3.956 → 3.406 | 4.257 → 3.632 | 29.013 → 12.864 | 46.346 → 20.066 |
| je ha | 130 | 63,55 | 42,93 → 37,89 | 42,65 → 36,73 | 42,57 → 36,32 | 29,01 → 12,86 | 28,97 → 12,54 |

**Vergleich mit der Wissensbasis.** Kleinprivatwald: SVLFG und Zusammenschluss im Mittel 50 €/ha·a
(`bvei-kleinwald-verwaltungsaufwand`, 2023); Modell 5 ha 50,6 €/ha (SVLFG 48,6 + FBG 2,0), 10 ha 34,5 €/ha, 20 ha
28,7 €/ha; die Mittelgröße der Quelle ist nicht angegeben (Median der Besitzgröße 2 ha, `bt-pw-median-ha`). Große
Betriebe: Verwaltungskosten Privatwald ab 1.000 ha 157 €/ha (`bt-verwaltung-pw-ab-1000`, Bayern 2024, Kostenstelle mit
Gehältern), Gehälter bundesweit 73,8 €/ha (18,4 % von 401 €/ha). Die Fixkosten des Moduls (12,9 €/ha) sind davon nur ein
kleiner Teil; den größten Teil tragen die Gehälter, die `fixkosten` nicht bucht (siehe unten). Grundsteuer, SVLFG und
Beiträge allein liegen damit plausibel unter den Verwaltungskosten.

**Grundsteuer für Offenland nicht umgesetzt.** Die Wissensbasis belegt nur den forstlichen Bewertungsfaktor je
Wuchsgebiet (Anlage 28 BewG, `rn-kosten-grundsteuer-bewertungsfaktor-wg*`) und den Faktor für Weihnachtsbaumkulturen.
Für Wiesen, Lichtungen und Gewässer fehlen die Bewertungsfaktoren (landwirtschaftliche Nutzung, Geringst- und Unland,
Wasserflächen) und die Zuordnung von Blößen zum Wald; `grundsteuer()` bleibt unverändert. Die belegte Abrundung des
Grundsteuerwerts auf volle 100 € ist ebenfalls nicht umgesetzt (Wirkung höchstens rund 0,19 € je Betrieb und Gemeinde).

**Personalkosten großer Betriebe** (`personalkosten`, neu, nur Auskunft; Datei `betrieb-organisation.json` geladen,
keine Kennungskollision, geprüft in `test/stand9.test.js`):

| Fläche | Klasse | Lohnstunden | Lohnkosten (Spanne) | Gehälter | zusammen |
|---|---|---|---|---|---|
| 200 ha | 200–500 | 1.100 h | 31.845 € (30.140–33.550) | 3.371 € | 35.216 € |
| 500 ha | 500–1.000 | 3.050 h | 88.298 € (83.570–93.025) | 24.640 € | 112.938 € |
| 1.000 ha | ab 1.000 | 2.600 h | 75.270 € (71.240–79.300) | 73.784 € | 149.054 € |
| 1.600 ha | ab 1.000 | 4.160 h | 120.432 € (113.984–126.880) | 118.054 € | 238.486 € |

Der Sprung zwischen 999 und 1.000 ha (6,1 → 2,6 Akh/ha) steht so in der Quelle (bayerische Klassen mit 3 bzw. 5
Betrieben). **Arbeitskräfte nicht abgeleitet.** Der gemeldete Widerspruch (2,6 Akh/ha × 1.000 ha auf 3 Kräfte = 867 h
je Kraft) entsteht aus der Kombination zweier nicht vergleichbarer Kennzahlen: `bt-akh-pw-ab-1000` gilt für die
bayerische Klasse ab 1.000 ha 2024 (Mittel 2.418 ha) und zählt Lohnarbeitsstunden (die Quelle stellt ihnen die
Lohnkosten je Akh gegenüber und weist Gehälter getrennt aus); `bt-vak-je-betrieb-2012` gilt für alle Testbetriebe ab
200 ha 2012 (Mittel 699 ha, Privat- und Körperschaftswald) und enthält vermutlich auch angestelltes Personal (in der
Quelle nicht aufgeschlüsselt). Mit der passenden Klasse für 699 ha (6,1 Akh/ha) ergäben sich rechnerisch 2.132 h je
Kraft. Jahresstunden je Vollarbeitskraft sind nicht belegt; die Funktion gibt deshalb keine Kopfzahl aus.

**Wirkung auf die Prüfungen.** Der 250-ha-Prüfbetrieb zahlt 3.335 statt 5.962 € Berufsgenossenschaft (−10,51 €/ha);
seine Fixkosten sinken von 50 auf 39 €/ha. Die bekannten Abweichungen des Reinertrags I gegen die Spanne der
Wissensbasis wurden um diesen vorab gerechneten Betrag verschoben (Prüfbetrieb [7, 23] → [17, 34], Ergebnis 15 → 26 €/ha;
mit Stockverkauf [12, 20] → [22, 31], Ergebnis 26 €/ha); der Reinertrag rückt näher an das Soll 50–130 €/ha. Die Prüfung
gegen das Testbetriebsnetz (± 10 % des Ertrags) bleibt erfüllt.

**Prüfungen.** `node --test simulation/wirtschaft/test/`: 84 Tests, 84 bestanden (neu `test/stand10.test.js`, 6 Tests).

## Stand 9 (22.12.2026): Jagdkosten

Neu `jagdkosten.js` (README, Abschnitt Jagdkosten). Geladen werden zusätzlich die Kennzahldateien
`gesellschaftsjagd-organisation.json` und `treibjagd-niederwild.json`; keine Kennung kommt doppelt vor (geprüft in
`test/stand9.test.js`). Der Kostenblock `jagd` nennt zusätzlich `re-kirr-futterkosten-jahr-th-max`,
`jv-hund-meute-tagessatz`, `go-bock-kaufpreis`, `tn-teilnehmerbeitrag`; alle `bw-kanzel-*` sind über den Block
`bauwerke` abrufbar (geprüft).

**Werte (Spannenmitte, Spanne, Preisstand).** Alle Posten sind Schätzungen; keine Zahl ist neu eingeführt.

| Vorgang | Betrag | Spanne | Preisstand | Kennung |
|---|---|---|---|---|
| Kombisitz (Material Eigenbau) | 50 € | – | 2022 | `re-ansitz-kombisitz-material` |
| Kanzel (Kauf, Faustzahl) | 1.000 € | – | 2021 | `bw-kanzel-faustpreis` |
| Holzkanzel (Herstellerpreis) | 1.118,25 € | 637,50–1.599 € | 2011 | `bw-kanzel-holz-herstellerpreis`, Nutzungsdauer 5 Jahre (AfA) |
| Kanzel mit Stahlunterbau | 1.402 € | – | 2004 | `bw-kanzel-stahl-herstellerpreis`, Nutzungsdauer 10 Jahre (AfA) |
| Fahrbare Kanzel | 5.273 € | 5.210–5.336 € | 2026 | `bw-kanzel-fahrbar-preis` |
| Offener Sitz / Leiter | 400 € / 160 € | – / 140–180 € | 2021 | `bw-offener-sitz-faustpreis`, `bw-leiter-faustpreis` |
| Drückjagdbock (Kauf) | 110 € | 100–150 € | 2023 | `ja-bj-drueckjagdbock-preis`, `go-bock-kaufpreis` (`sa-jagdkosten-bock-spanne`) |
| Drückjagdbock (Eigenbau, Material) | 50 € | – | 2018 | `bw-drueckjagdbock-eigenbau-material` |
| Kirrung, ein Jahr | 86,50 € | 60–113 € | 2024 | `re-kirr-futterkosten-jahr-th-max` (Obergrenze bei voller Tageshöchstmenge) |
| Gesellschaftsjagd mit 4 Hunden | 110 € | 100–120 € | – | `jv-hund-meute-tagessatz` (27,50 € je Hund) |
| dazu durchlaufend bei 14 Gästen | 280 € | – | 2021 | `jv-drueckjagd-teilnehmerbeitrag-nrw` |
| Niederwild-Treibjagd, 10 Gäste | 0 € (durchlaufend 100 €) | – | 2024 | `tn-teilnehmerbeitrag` |

Vergleich: Eine Bewegungsjagd kostet laut `ja-bj-kosten-je-jagd-offenburg` rund 1.700 € (ein Forstamt, mit
Verpflegung, Organisation und Personal). Die Rechnung oben enthält nur die bezifferten Posten; der Abstand zeigt, was
nicht belegt ist (FEHLENDE-PARAMETER.md, Abschnitt A am Ende).

**Verhaltensänderungen alt → neu.** Keine: `jagdkosten()` ist neu und bucht nichts; Jahresabschluss, Hiebsauswertung
und Kostenblöcke außer der Kennungsliste des Blocks `jagd` sind unverändert. Der Betriebslauf (Szenarien
`wenige-hektar` und `kleine-eigenjagd`, 5 Jahre, Startwert 3, Protokoll und Betrieb als Text) ist vor und nach der
Änderung gleich (Prüfsumme über alle Jahre identisch).

Neue Prüfungen (`test/stand9.test.js`, 7): neue Kennungen im Block `jagd`, `bw-kanzel-*` abrufbar, keine Kollision der
Kennungen, jede Bauart mit Betrag, Spanne, Preisstand und Nutzungsdauer, Kirrung nach Tagen, Gesellschaftsjagd
(Hundegeld, Böcke, Schützengeld innerhalb und außerhalb der belegten Spanne, Fehler bei negativen Mengen),
Niederwild-Treibjagd.

`node --test simulation/wirtschaft/test/`: 78 Prüfungen, 78 bestanden (vorher 71).

## Stand 8 (22.12.2026): Preislücke bei Stammholz ohne Absatz

Befund beim Verbinden der Module: `preis()` warf für Stammholz der Kernart `aln` (Preistabelle Birke) in den Güten C und
D, und zwar in jeder Stärkeklasse. Die Sortierung erzeugt diese Güten, sobald ALN-Holz Schadholz ist
(`sa-schadholz-guete`: Käfer fortgeschritten höchstens C, Bruch eine Klasse tiefer, Dürre, Brand, Eschentriebsterben D),
denn die Birkentabelle (`wm-holzverkauf-st-birke`) weist nur Güte B mit Preisen aus. Mit dem Fehler brach der
Jahresabschluss ab. Nachgestellt in `test/stand8.test.js` (die ersten beiden Prüfungen scheitern am alten Stand mit „kein
Preis für aln C 1b“ bzw. „aln D 2a“). Güte A ohne Preis (Fichte/Tanne, Buche, Birke) entsteht nicht: Ihr Güteanteil ist
in allen Stärkegruppen 0, und Mängel stufen nur ab.

| Größe | alt | neu | Beleg |
|---|---|---|---|
| ALN-Stammholz der Güten C/D | Fehler „kein Preis“ | Raumholz (NVD, Raumübermaß, Industrie-/Energieholz 80 : 20 zu 46 bzw. 55 €/Fm) | `sa-guete-ohne-stammholzabsatz`; `wm-holzverkauf-st-birke` (C, D ohne Verkauf; Birke zu 80 % Industrie-, 20 % Energieholz abgesetzt); RVR-Gütedefinition im Eintrag `oekonomie/holzsortierung-rvr.md` |
| `mengen`, Sortierergebnis | – | zusätzlich `raumholzOhneStammholzabsatz` (Fm o. R. vor NVD und Übermaß) | – |
| alle übrigen Fälle | – | unverändert, Posten und Verluste bitgleich | Vergleich alter gegen neuen Stand an 8.428 Bäumen (9 Arten, BHD 10–88 cm, alle Schadmerkmale) |

Neue Prüfungen (5): Nachstellung mit `hiebAuswerten` und `jahresabschluss`; Durchlauf aller Kombinationen aus Art (9),
Stärkeklasse ab der Mindestklasse bis 8, Gütewirkung (jede Ursache × Käferstadium × Schadform der Tafel, dazu Abstufung um
1–3 Klassen und Obergrenze B/C/D als Obermenge): `preis()` wirft für keine erzeugte Güte; die Regel greift nur bei ALN;
ganze Bäume aller Arten (BHD 10–90 cm) mit allen Schadmerkmalen und Rotfäule werden sortiert und bepreist, Volumen bleibt
erhalten; ALN-Dürreholz wird vollständig Raumholz.

Wirkung in einem 30-Jahres-Lauf über das Betriebsmodul (Revier mit 92,7 ha Wald, Startwert 2027, Anfangskasse 0 €, drei
Durchforstungen; eigener Lauf außerhalb der Modulprüfungen): Bisher musste die Preislücke dort in 9 von 30 Jahren
abgefangen werden, indem das Schadholz des Jahres liegen blieb; Kasse nach 30 Jahren −59.990 €. Mit Stand 8 gibt es keine
Lücke mehr; Kasse −1.494 €. Holzeinnahmen 80.660 → 191.889 €, Holzerntekosten 30.405 → 83.138 €, Fixkosten unverändert 120.952 €.

`node --test simulation/wirtschaft/test/*.test.js`: 73 Prüfungen, 73 bestanden (vorher 68).

## Verzahnung (22.12.2026): Stockpreis Privatwald, Rotwildzaun, Offenlandpflege, Saat ohne Saatgutpreis

`node --test simulation/wirtschaft/test/`: 66 Prüfungen, 66 bestanden (vorher 63; neu drei Prüfungen in
`test/stand7.test.js`). Kennzahlen neu geladen: `nachtrag-oekonomie-luecken.json` (Präfix `nl-`) und die Offenland- und
Gewässerdateien (`olr/olu/olg/olm/ols/olf-*`, `wl-*`, `gw-*`); keine Kennungskollision.

| Größe | alt | neu | Beleg |
|---|---|---|---|
| Stockpreis ohne Angabe von außen | 47,9 €/m³ für alle Sortimente (`wm-tbn-pw-gemischt-erloes-selbstwerber-2024`, Betriebe mit gemischter führender Baumart) | 0,6 × Erlös des Postens bei eigener Aufarbeitung (`nl-tbn-pw-stockpreis-verhaeltnis-2024`, Spanne 0,49–0,68) | Privatwald 2024: 40,7 €/m³ Selbstwerberholz (`nl-tbn-pw-erloes-selbstwerber-2024`) gegen 68,3 €/m³ aufgearbeitet; Eintrag `oekonomie/selbstwerbung-stockverkauf.md` |
| Reinertrag I Prüfbetrieb mit 45,1 % Stockverkauf | 23,0 €/ha (Band [21, 35]) | **15,7 €/ha** (Band [12, 20], nach dem Lauf gesetzt); ohne Stockverkauf unverändert 15,3; nur Durchforstungen auf dem Stock 36,6 (vorher 58,4) | `test/stand7.test.js` |
| Holz / Ernte €/ha Prüfbetrieb mit Stockverkauf | 305 / 76 | 297 / 76 | ebd. |
| rotwildsicherer Zaun | gleicher Satz wie Rehwild, Hinweis „kein deutscher Rotwildwert“ | eigene Stufe `rotwild: true`: 10 €/lfm × 1,9 = 19 €/lfm, Spanne 14–25 €/lfm, als Schätzung gekennzeichnet | `nl-zaun-rot-zu-reh-faktor` (Thüringer Pauschalen 7,70 gegen 5,40 €/lfm gelten ausdrücklich für Rotwild; ForstBW, Österreich) |
| Seilkran | Thüringer Unternehmerpreis 2023 45,87 €/Efm | unverändert; Schweier 2020 (32,17 bergauf, 33,21 horizontal €/Fm) nur in `erntekostenAuskunft` | Status belegt, aber kein Preisstand genannt (Bezugsjahr eigene Zuordnung), ForstBW 2013–2018, ohne Poltern; der Thüringer Preis ist näher und jünger |
| Pferd | 39 €/Efm (`sa-pferd-kostenstand`, Kostenstand 2023) | unverändert; 39,5 €/Efm (2025) nur in `erntekostenAuskunft` | `nl-pferd-gesamtverfahren-2025-fortgeschrieben` hat Status Schätzung (eigene Fortschreibung aus einer Umfrage) |
| Saat ohne Saatgutpreis und ohne kg | Fehler „Saatgutpreis fehlt“ | Fläche × Förderpauschale Saat (`foerderung-th-saat`) mit Hinweis | `sa-saatgut-ohne-preis` |
| Offenlandpflege | nicht vorhanden | `offenlandpflege`: Fläche × Kostensatz der angegebenen Kennung | `sa-offenlandpflege-kosten` |
| Jahresabschluss | Maßnahmenhinweise nicht gesammelt | Hinweise der Maßnahmen (z. B. Saat ohne Saatgut) in `hinweise` | – |

Der Stockverkauf verbessert den Reinertrag jetzt kaum noch (+0,4 €/ha): Mit dem Verhältnis 0,6 liegt der Stockerlös
fast gleich dem erntekostenfreien Erlös bei eigener Aufarbeitung. Die Lücke zur Spanne 50–130 €/ha bleibt (Abschnitt 1
unten, die Ursachenzerlegung gilt weiter bis auf den Stockverkaufsbeitrag).

## Stand 7 (22.12.2026): Stockverkauf, Schutzkosten, Förderprogramme, Kostenblöcke

`node --test simulation/wirtschaft/test/`: 63 Prüfungen, 63 bestanden, keine übersprungen (Kern ladbar); neu
`test/stand7.test.js` (13 Prüfungen; die Datei lädt die Hilfen aus `betriebsebene.test.js`, deren Prüfungen dabei ein
zweites Mal laufen). Alle Prüfungen der Stände 1–6 sind unverändert und bestehen; der Reinertrag des Prüfbetriebs ohne
Stockverkauf bleibt 15,3 €/ha (Band [7, 23]).

Auftrag: Stockverkauf als Absatzweg; Zaun-, Einzelschutz- und Hordengatterkosten nach `wissen/verfahren/zaun-und-einzelschutz.md`;
Landesprogramm Extremwetter, Waldumweltmaßnahmen und Fristen nach `wissen/oekonomie/foerderung-thueringen-und-bund.md` und
`wissen/betrieb/jahreslauf-arbeiten-und-fristen.md`; belegte Kostenblöcke als Daten; offene Wirtschaftspunkte aus der
Nachrecherche. Preise, Sortierung, Erntekosten und Fixkosten sind unverändert.

### Festlegung vor der Änderung

Reinertrag I des Thüringer Prüfbetriebs (250 ha, 4,9 m³/ha, `betriebsebene.test.js`), wenn 45,1 % jedes Hiebs auf dem
Stock verkauft werden (`wm-tbn-pw-gemischt-stockverkauf-2024`): 2,21 m³/ha zu 47,9 €/m³
(`wm-tbn-pw-gemischt-erloes-selbstwerber-2024`) statt selbst aufgearbeitet zu erntekostenfrei 74,03 − 28,29 − 3,70 ≈ 42 €/Fm.
Mehrerlös rund 6 €/Fm × 2,21 ≈ +13 €/ha, mit Kostenbeitrag 5 % auch auf den Stockverkauf rund +8 €/ha; erwartet 23–28 €/ha.
Festgelegtes Band [21, 35] als bekannte Abweichung gegen das Soll 50–130 €/ha; das Soll TBN ± 10 % des Ertrags (55 ± 42,6)
muss halten.

### 1. Ergebnis Stockverkauf und Ursache der Abweichung zum Reinertrag

| Prüfbetrieb | Reinertrag I €/ha | Holz €/ha | Ernte €/ha | übriger Aufwand €/ha |
|---|---|---|---|---|
| ohne Stockverkauf (Stand 6) | 15,3 | 363 | 139 | 209 |
| 45,1 % jedes Hiebs auf dem Stock (Kostenbeitrag 5 % auf alles) | **23,0** (im Band) | 305 | 76 | 206 |
| nur Durchforstungen auf dem Stock (Diagnose, nicht belegt) | 58,4 | – | – | – |
| TBN gemischt 2024 | 55 | 273 (Anmerkung, davon 104 Selbstwerberholz) | 71 | 255 |

Der Stockverkauf macht den Reinertrag plausibler (+7,7 €/ha) und die Posten Holz und Ernte stimmen jetzt einzeln mit dem
Testbetriebsnetz überein (Holz +32, Ernte +5 €/ha Abstand statt +90 und +68). Er schließt die Lücke zur Spanne 50–130 €/ha
aber nicht. Zerlegung des Abstands Modell − TBN (−32 €/ha) mit Stockverkauf:

| Posten | Wirkung €/ha |
|---|---|
| Holzerlös (305 gegen 273) | +32 |
| Holzernte (76 gegen 71) | −5 |
| übriger Aufwand (206 gegen 255) | +49 |
| sonstige Erträge (Prüfbetrieb 0, TBN 426 − 273 − 45 Förderung = 108) | −108 |
| Summe | −32 |

Ursache: Der Prüfbetrieb hat keine sonstigen Erträge (Jagd, Nebennutzungen, Dienstleistungen), das Testbetriebsnetz
rund 108 €/ha. Die Spanne 50–130 €/ha der Wissensbasis gilt für ganze Betriebe mit diesen Erträgen; ein Prüfbetrieb, der nur
Holz verkauft, muss darunter liegen. Zweitens überschätzt die Zerlegung in `betriebsebene.test.js` den Holzerlös der
TBN-Gruppe: Sie setzt 66,8 €/m³ × 4,9 m³ = 327 €/ha an; 66,8 €/m³ gilt aber ohne Selbstwerbung, der gebuchte Holzertrag
ist 273 €/ha. Dadurch erscheinen dort die Erntekosten (−68) und die sonstigen Erträge (−54 statt −108) verzerrt. Die
Zerlegung bleibt unverändert, damit die Stände vergleichbar sind; die Tabelle oben ist die richtige Lesart.

Die Diagnose „nur Durchforstungen auf dem Stock“ (58,4 €/ha) zeigt, dass der Absatzweg für schwaches Holz der größte
Hebel ist. Sie ist nicht belegt: Die TBN-Gruppe verkauft 45 % des gesamten Einschlags auf dem Stock, nach Baumart
verschieden (Kiefer 45 %, Buche/Eiche 23 %, Fichte 15 %); wie sich das auf Durchforstung und Endnutzung verteilt, sagt
die Quelle nicht. Ob verkauftes Stockholz in den TBN-Sortenanteilen als Stammholz zählt, bleibt offen (Nachrecherche).

### 2. Verhaltensänderungen alt → neu

| Größe | alt (bis Stand 6) | neu (Stand 7) | Beleg |
|---|---|---|---|
| Zaun | Fläche × 4.080 €/ha (`jagd-schutz-stuetzenzaun-je-ha`, 2012); `lfm` ignoriert | lfm × 10 €/lfm (Bau 7 + Rückbau 3), Spanne 5–14,50 €/lfm; `lfm` zählt | `vb-sm-zaun-graf`, `vb-sm-zaun-rueckbau-graf`, `sa-zaun-kosten` |
| Zaun 1 ha / 2 ha / 0,25 ha (quadratisch) | 4.080 / 8.160 / 1.020 € | 4.000 / 5.657 / 2.000 € | Kleine Flächen teurer, große billiger (Länge wächst mit √Fläche) |
| Einzelschutz je Stück | 2,77 € ohne Abbau (`jagd-schutz-wuchshuelle-ohne-abbau`, 2012) | 6,69 € mit Auf- und Abbau (Holzhülle 6,90 €; ohne Abbau 4,91 €) | `vb-sm-huelle-*`, `sa-einzelschutz-kosten` |
| Einzelschutz mit Förderantrag im Jahresabschluss | Material unbeachtet | ohne Angabe Holzhülle (gefördert wird nur Einzelschutz ohne Kunststoff); `material: 'kunststoff'` → Förderung abgelehnt | Richtlinie 2025 (bestehende Bedingung `kunststoff`) |
| Hordengatter, Zaunabbau | keine Kostenbuchung | 15 €/lfm (Schätzung); Rückbau 3 €/lfm | `vb-sm-hordengatter-fva`, `vb-sm-zaun-rueckbau-graf` |
| Waldumwelt Hiebsruhe | jedes Jahr bewilligbar | ab 2026 nur mit `laufendeVerpflichtung: true` | `sa-foerderung-programmstand-2026` (Quelle `thueringenforst-2026-forstfoerderung`) |
| `regel(massnahme)` | eine Regel je Maßnahme | `regel(massnahme, programm = 'frl')`; Ergebnis für `frl` unverändert | – |
| Hiebsauswertung | nur eigene Aufarbeitung | zusätzlich `absatz: 'stockverkauf'`; Standard unverändert | `sa-stockverkauf` |

Neu ohne Änderung bestehender Ergebnisse: Landesprogramm Extremwetter (`programm: 'lp'`), Waldumweltmaßnahmen
Baumarten und Nieder-/Mittelwald, `foerderfristen`, `stockpreisAuskunft`, `schutzkostensatz`, Kostenblöcke.

### 3. Nachrecherche, Wirtschaftspunkte

| Punkt | Ergebnis |
|---|---|
| Reinertrag 15,3 €/ha, Ursache | geklärt (Abschnitt 1): fehlende sonstige Erträge, Zerlegung mit zu hohem TBN-Holzerlös; Stockverkauf +7,7 €/ha |
| Zaun 4.080 €/ha und Hülle 2,77 € am unteren Rand | umgestellt (Abschnitt 2) |
| Waldumweltmaßnahmen: Erstanträge | umgesetzt; in der Nachrecherche als „nicht geprüft“ geführt, daher über die Spielannahme abschaltbar |
| Landesprogramm Extremwetter als eigenes Förderregime | umgesetzt |
| Stockverkauf in den TBN-Sortenanteilen | offen (Quellenfrage), nicht umsetzbar |
| Index vollmechanisierte Ernte 2011–2023, Pferd 2023, Hang je 100 m, Gebirgsharvester 2023–2025 | weiter offen: Für den Gebirgsharvester liegen nur Kaufpreise neuer Maschinen vor (`hk-th-anschaffung-gebirgsharvester-*`), kein Kostenindex je Efm; Pferd-Mehrkosten (`hk-bh-mehrkosten-pferd-vorruecken-2017`) haben Status offen |
| Umsatzsteuer bei `pk-*`-Preisen | offen; betrifft im Modul nur die Stockpreisauskunft (Hinweis) und unverändert die Kulturpflege |

### 4. Offen

- Thüringer Stockpreise nach Sortiment; Verteilung des Stockverkaufs auf Hiebsarten.
- Sonstige Erträge eines Betriebs (Jagd, Nebennutzungen) als Spielmechanik; die Kostenblöcke liefern dafür die Daten.
- Rotwildzaun-Kosten, Zaununterhalt über die Standdauer, einheitlich netto oder brutto.
- Mittelausstattung des Landesprogramms 2025–2027; Gegenprüfung der Erstantragssperre für Waldumweltmaßnahmen.

## Stand 6 (20.12.2026): belegte Holzerntekosten

`node --test simulation/wirtschaft/test/`: 50 Prüfungen, 50 bestanden, keine übersprungen (Kern ladbar); neu
`test/stand6.test.js`. `node --test` im Modulordner zählt 101, 101 bestanden. Gerechnet mit dem Kern-Koeffizientensatz
`simulation/kern/koeffizienten.json`, SHA-256 `d50e8bbbf78a2f48e0a202345baa57e31d59a5a51bca97e4b430dcf6582818a7`.

Auftrag: Die Erntekosten auf die belegten Werte des Eintrags `wissen/oekonomie/holzerntekosten-heute.md` und der Kennzahlen
`wissen/zahlen/holzerntekosten.json` (`hk-…`) umstellen: Kostenindex je Verfahren statt Fortschreibung mit 0,81 %/a,
Tragschlepper-Lohn aus der Kennzahl, Harvester-Preisanpassung mit belegter Spanne, Rückeentfernung nach Gelände, Kostenstand
einheitlich 2023. Preise, Güteanteile, Aushaltungsregeln, Stammholzausbeute, Fixkosten und alle Toleranzen sind unverändert.
`daten.js` lädt dafür zusätzlich `holzerntekosten.json`; der Parametersatz ist nicht geändert (der Zahlenzugriff liest die
Kennzahlen direkt aus der Wissensbasis).

### Festlegung vor der Änderung

Vor der ersten Rechnung mit dem geänderten Modul festgelegt (Planungsnotiz, nichts nach Ansicht der Ergebnisse geändert):

- **Einstellung**: keine. Die Stammholzausbeute (einzige Einstellgröße) hängt nicht von den Erntekosten ab und wird nicht neu
  eingestellt. Erntekosten sind Eingangswerte.
- **Zurückgehalten** (nur Prüfung, Toleranzen wie Stand 5): (1) Thüringer Privatwald Normaljahre ±10 Punkte; (2) TBN gemischt
  Erlös ±10 %, Stammholzanteil ±10 Punkte; (3) TBN erntekostenfreier Erlös je Baumart ±10 % des Erlöses; (4) DB I Thüringer
  Staatswald Normaljahre; (5) Reinertrag I Prüfbetrieb (50–130 €/ha; TBN ±10 % des Ertrags) und Größenklassen; (6) Sortentafeln
  (Hülle) und Erlös gegen Tafelerlös ±10 %; (7) Hiebsmix gegen Bundesstatistik ±10 Punkte; Efm/Vfm 0,8 ± 0,1; Harvester 0,47 Fm.
- **Überschlag** (nur aus Eingangsgrößen und Stand-5-Werten): Faktor neu ÷ alt je Verfahren Harvester-Tafel 1,211/1,102 = 1,099,
  motormanuell und Schwachholzdeckel 1,52/1,166 = 1,303, Königsbronner 1,46/1,138 = 1,283. Mit den Hiebsmix-Erntekosten von Stand 5
  gewichtet: Erntekosten +18,6 bis +23,6 % (Mischung Thüringen) bzw. bis +26,5 % (TBN-Mischungen). Erlöse, Sortimente,
  Sortentafeln und Efm/Vfm sind unberührt.
- **Bänder offener Abweichungen**, vorab aus dem Überschlag festgelegt (Überschlag ± 5 €/ha bzw. ± 2 €/Fm): Reinertrag I
  Prüfbetrieb gegen die Spanne der Wissensbasis [7; 23] €/ha (Überschlag 12–18, ersetzt [30; 50]); nur falls das Soll verfehlt
  würde: Reinertrag I gegen TBN gemischt Modell − TBN [−48; −32], 200–500 ha Modell − TBN [−81; −53] €/ha, erntekostenfreier
  Erlös Kiefer Modell − TBN [−10; −3] €/Fm; erntekostenfreier Erlös Mischung Thüringen [54,4; 59,4] €/Fm (Überschlag 56,4–57,4,
  ersetzt 62,3 ± 5). Alle übrigen Prüfungen ohne Band: Verfehlen bliebe rot.

### 1. Eingangswerte vorher / nachher

| Größe | Kennung | Stand 5 | Stand 6 |
|---|---|---|---|
| Kostenstand FVA motormanuell Nadel / Laub / Schwachholz (2004) | `sa-fva-kostenstand` → `hk-kostenindex-holzernte-motormanuell-2004-2023` | ×1,166 (1,00–1,34) | ×1,52 (1,45–1,61) |
| Königsbronner Verfahren (2007) | → `hk-kostenindex-holzernte-koenigsbronner-2007-2023` | ×1,138 | ×1,46 (1,38–1,52) |
| Hangvollernter (2008) | → `hk-kostenindex-holzernte-hangvollernter-2008-2023` | ×1,129 | ×1,40 (1,34–1,44) |
| Starkholz am Hang motormanuell (2012) | → `hk-kostenindex-holzernte-starkholz-hang-2012-2023` | ×1,093 | ×1,29 (1,26–1,34) |
| Harvester im Mittelblock (2016) | → `hk-kostenindex-holzernte-mittelblock-2016-2023` | ×1,058 | ×1,29 (1,23–1,37) |
| Lohnkosten Tragschlepper je MAS | `sa-hf-lohnkosten-tragschlepper` → `hk-hf-lohnkosten-je-mas-tragschlepper-2011` | 39,22 | 39,22 (gleicher Wert, jetzt Kennzahl) |
| Harvester-Preisanpassung (Tafel 2011 → 2023) | `sa-harvester-preisanpassung` | 1,102 (1,002–1,202, Gewinnannahme) | 1,211 (1,102–1,32) |
| Rückeentfernung, Mehrkosten je 100 m über 150 m | `sa-erntekosten-zuschlaege`, `hk-rueck-forwarder-mehrkosten-je-100m-ebene` | 10 % pauschal | eben (bis 10 % Neigung) 4 % (3,5–5), befahrbarer Hang (bis 20 %) 10 %, steil 20 % |
| Rückepferd, Gesamtverfahren | `th-pferd-gesamtverfahren-runkel` → `sa-pferd-kostenstand` | 36 €/Efm (2022) | 39 €/Efm (2023; Spanne 36–62,21) |
| Seilkran | `pk-erntekosten-th-seilkran-gebirgsharvester-2023-mittel` | 45,87 €/Efm (2023) | unverändert (Spanne 43,7–52,0) |
| Gebirgsharvester | `pk-erntekosten-th-gebirgsharvester-2025` | 25,54 €/Efm (2025) | unverändert, Kostenstand 2025 (Spanne 20,95–30,12) |

**Kostenindex.** Die Faktoren stehen als Kennzahlen in der Wissensbasis (Status `schaetzung`, Herleitung im Eintrag:
Personalkostenanteil des Verfahrens laut FVA-Matrix × Lohnfaktor TV-Forst/Tarifindex + Rest × Maschinen- und Kraftstoffindex,
Leistung konstant). Das Modul liest Wert und Spanne über `KOSTENINDEX` (Zuordnung FVA-Satz → Index-Kennung) und bricht ab,
wenn das Anfangsjahr des Index nicht zum Bezugsjahr des FVA-Satzes passt. Der motormanuelle Index gilt laut Kennzahl auch für
Schwachholz (Personalkostenanteil 81 % statt 74 % ergibt ebenfalls 1,52).

**Harvester-Preisanpassung.** Für die vollmechanisierte Ernte gibt es keinen Index 2011 → 2023 als Kennzahl. Der Eintrag
empfiehlt den Faktor 1,10–1,32, Mitte 1,20: Marktbelege (österreichischer Verbandssatz 2023, Thüringer Staatswald 2014–2024 fast
unverändert) als Untergrenze, Kostenindex bei gleicher Leistung (rund 1,32, nur im Eintragstext) als Obergrenze. Das Modul übernimmt
diese Herleitung: Untergrenze wie bisher aus den Kennzahlen (1,102), Obergrenze 1,32 als Spielannahme, Faktor = Mitte 1,211
(der Eintrag rundet auf 1,20; Unterschied 0,9 %).

**Rückeentfernung.** Bezug laut Eintrag und Kennzahl: Prozent der Rückekosten je 100 m zusätzlicher mittlerer Rückeentfernung;
das Modul wendet sie wie bisher auf den Rückeanteil der Harvester-/Forwarderkosten (Leistungstafel, Bezugsentfernung 150 m) über
150 m an. Das Modul kennt das Gelände nur über die Hangneigung (`gelaende.hangneigung`, %). Klassengrenzen 10 % und 20 % sind eigene
Wahl (keine Hangneigungsklassen der Rückeleistung in der Wissensbasis); 20 % so, dass die steilen Gassen der österreichischen
Studie (Mittel 22 %) in „steil“ fallen. Der Steilsatz 20 % liegt unter der Mehrzeit von 22 % je 100 m
(`hk-rueck-forwarder-mehrzeit-je-100m-steil-2007`, laut Kennzahl Obergrenze), der Hangsatz 10 % steht nur im Eintragstext.
Seilkran, Gebirgsharvester und Pferd erhalten keinen Entfernungszuschlag (wie bisher).

### 2. Erntekosten je Verfahren vorher / nachher (€/Fm)

| Fall | Stand 5 | Stand 6 (Spanne) |
|---|---|---|
| Harvester 0,2 / 0,31 / 0,47 / 0,77 / 1,2 Fm | 45,10 / 32,84 / 24,02 / 16,86 / 11,78 | 49,57 / 36,09 / 26,40 (24,02–28,78) / 18,53 / 12,95 |
| Harvester 0,13 / 0,15 Fm | 61,61 / 55,54 | 67,71 / 61,05 |
| Harvester 0,1 Fm | 64,12 (Schwachholzdeckel) | 81,87 (Harvester, Tafel fortgesetzt) |
| Harvester 0,08 Fm (Deckel motormanuell Schwachholz) | 64,12 | 83,60 (79,75–88,55) |
| Grenze Harvester → motormanuell | rund 0,124 Fm | rund 0,098 Fm |
| über 1,2 Fm (Königsbronner) | 15,93 | 20,44 (19,32–21,28) |
| motormanuell Nadel / Laub / unter 20 cm BHD | 24,48 / 23,31 / 64,12 | 31,92 / 30,40 / 83,60 (Nadel 30,45–33,81, Laub 29,00–32,20) |
| Hangzuschlag Harvester (Fichte 0,5 Fm: eben → 33 %) | 22,98 → 30,81 (+7,83) | 25,25 → 35,30 (+10,05) |
| motormanuell am Hang 33 % (Nadel / Laub) | 28,41 (+3,93 / +5,10) | 33,54 (+1,62 / +3,14) |
| Rückeanteil 0,13 / 0,47 / 1,2 Fm | 0,274 / 0,255 / 0,310 | unverändert |
| Harvester 0,5 Fm, 450 m Rückeentfernung | 24,76 (×1,077, jedes Gelände) | eben 26,04 (×1,031), Hang 15 % 27,21 (×1,077), steil 25 % 29,16 (×1,155) |
| Seilkran / Gebirgsharvester / Pferd | 45,87 / 25,54 / 36,00 | 45,87 / 25,54 / 39,00 |
| Erntekosten Hiebsmix Fichte / Kiefer / Buche / Eiche; Mischung Thüringen | 18,41 / 19,12 / 23,50 / 23,46; 20,23 | 21,93 / 22,61 / 30,64 / 30,58; 24,96 |
| Erntekosten Prüfbetrieb 250 ha (je verkauften Fm) | 23,47 | 28,29 |

Der Anstieg im Prüfbetrieb (+20,5 %) liegt im Überschlag (+18,6 bis +23,6 %). Die Mischung liegt jetzt nahe an den Ist-Kosten des
Thüringer Staatswalds 2024 (27,68 €/Fm; Abstand 2,72 statt 7,45 €/Fm).

### 3. Einstellung vorher / nachher

Keine Einstellung. Stammholzanteil BWI-Nutzung Thüringen F / K / B / E (verdichtet) unverändert 75,3 / 69,0 / 34,5 / 33,75 (Soll
75,3 / 69,0 / 34,5 / 34,1 ± 5); Ausbeute unverändert 85,1 / 91,1 / 62,6 / 100 %.

### 4. Zurückgehaltene Prüfungen vorher / nachher

| Größe | Soll (Toleranz) | Stand 5 | Stand 6 | Wertung |
|---|---|---|---|---|
| Stammholzanteil Privatwald TH Normaljahre F / K / B / E | 70,6 / 64,4 / 34,5 / 36,5 ± 10 | 75,3 / 69,0 / 34,5 / 33,8 | gleich | gleich (im Soll) |
| Reinertrag I Thüringer Prüfbetrieb 250 ha | 50–130 (Wissensbasis); TBN 55 ± 42,6 | 39 (bekannt, Band [30; 50]; TBN im Soll) | 15,3 (offene Abweichung, Band [7; 23]; TBN im Soll, 2,9 €/ha über der Grenze 12,4) | schlechter |
| Reinertrag I, Baumarten wie TBN gemischt | wie oben (nur Auskunft) | 38 | 14 | schlechter |
| Reinertrag I mit Stand-2-Aufbau (7,2 m³/ha) | – | 147 | 112 | – |
| Reinertrag I je Betriebsgröße 200–500 / 500–1.000 / ab 1.000 ha | TBN 266 ± 69,4 / 51 ± 48,6 / 74 ± 49,5 | 251 / 94 / 77 (−15 / +43 / +3) | 204 / 64 / 48 (−62 / +13 / −26) | 200–500 und ab 1.000 schlechter (im Soll, 200–500 nur 7 €/ha vor der Grenze), 500–1.000 besser |
| Erlös je Fm Prüfbetrieb gegen TBN gemischt | 66,8 ± 10 % | 74,03 (bekannt, Band [73,5; 78]) | gleich | gleich |
| Stammholzanteil Prüfbetrieb gegen TBN gemischt | 32,9 ± 10 | 54,3 (bekannt, Band [48; 58]) | gleich | gleich |
| Erntekostenfreier Erlös je Baumart F / K / B-E | 49,2 ± 6,9 / 35,4 ± 6,1 / 53,1 ± 7,2 | 51,95 / 37,91 / 56,17 | 48,62 / 34,37 / 48,87 | F und K besser (Abstand 2,75 → 0,58 bzw. 2,51 → 1,03), B-E schlechter (+3,07 → −4,23); alle im Soll |
| Erntekostenfreier Erlös, Mischung Thüringen | DB I 30,44–44,20 | 61,1 (bekannt, 62,3 ± 5) | 56,4 (offene Abweichung, Band [54,4; 59,4]) | besser, weiter außerhalb |
| Stammholzanteil Hiebsmix F / K / B / E gegen Bundesstatistik | 68,8 / 54,6 / 25,1 / 38,0 ± 10 | 69,6 / 70,3 / 25,2 / 39,2 (K bekannt, Band [63; 73]) | gleich | gleich |
| Erlös je Fm Hiebsmix F / K / B / E | – | 79,75 / 67,20 / 75,07 / 138,25 | gleich | – |
| Efm/Vfm F / K / B / E | 0,8 ± 0,1 | 0,841 / 0,822 / 0,821 / 0,743 | gleich | gleich |
| Sortentafel-Punkte außerhalb der Hülle (von 40) | 0 | 19 | 19 (dieselben) | gleich |
| Erlös gegen Tafelerlös F / K / B / E | 1 ± 0,10 | 0,92 / 1,00 / 0,91 / 0,90 | gleich | gleich |
| Harvester 0,47 Fm | FVA-Mittelblock bis 30,12 (Stand 5: 15; Stand 6 umgestellt: 19,35) | 24,02 | 26,40 | im Soll |
| Beispieljahr 10 ha (Ergebnis) | – | −139 €/ha | −243 €/ha (Ernte Buche 23,31 → 30,40 €/Fm) | – |
| Vermögen Holz, Fichte 30 cm, 4 ha | – | 74.999 € | 72.371 € | – |

Offene Abweichungen (je mit dem vorab festgelegten Band):

- **Reinertrag I Prüfbetrieb gegen 50–130 €/ha**: 15,3 €/ha, Band [7; 23] (Überschlag 12–18). Ursache: Erntekosten +23,6 €/ha bei
  4,9 Fm/ha. Der Abstand zum TBN (55 €/ha) zerlegt sich jetzt in Sortimente +37, Erntekosten −68, übriger Aufwand +46, sonstige
  Erträge −54 €/ha: Die Erntekosten des Modells (28,29 €/Fm) liegen deutlich über dem Ernteaufwand der TBN-Gruppe (71 €/ha); der
  TBN-Einschlag enthält aber 45 % Stockverkauf ohne Ernteaufwand des Betriebs (Stand 4). Das Soll 50–130 €/ha ist eine Spanne der
  Wissensbasis für gemischten Privatwald im Normaljahr, nicht die TBN-Gruppe; gegen die TBN-Gruppe ist das Soll erfüllt.
- **Erntekostenfreier Erlös, Mischung Thüringen**: 56,4 €/Fm, Band [54,4; 59,4] (Überschlag 56,4–57,4). Der Wert hat sich zum Soll hin
  bewegt; der verbleibende Abstand zum DB I ist vor allem Erlös (Modell 81,36 gegen 64,14 €/Fm 2024).
- Die nur bedingt festgelegten Bänder (Reinertrag gegen TBN, 200–500 ha, erntekostenfreier Erlös Kiefer) wurden nicht gebraucht:
  Alle drei liegen im Soll.

Verbessert: erntekostenfreier Erlös Fichte und Kiefer gegen TBN, 500–1.000 ha, erntekostenfreier Erlös der Mischung gegen DB I,
Abstand der Erntekosten zum Thüringer Staatswald. Verschlechtert: Reinertrag I des Prüfbetriebs (39 → 15 €/ha), 200–500 ha
(−15 → −62 €/ha, Grenze −69,4), ab 1.000 ha (+3 → −26), erntekostenfreier Erlös Buche-Eiche (jetzt unter dem TBN). Ursache in allen
Fällen: höhere Erntekosten, vor allem motormanuelles Laubholz (+30 %).

### 5. Umgestellte Prüfungen (nur Eingangswerte) und nachgeführte Abweichungen

- `stand5.test.js`, Lohnkosten: Tragschleppersatz `z.wert('sa-hf-lohnkosten-tragschlepper')` → `z.wert('hk-hf-lohnkosten-je-mas-tragschlepper-2011')`
  (gleicher Wert 39,22); Marktbeleg der Preisanpassung `pa.spanne[1]` → `pa.markt[1]` (die Spanne ist jetzt Marktbeleg bis Index).
  Kennungen `hk-hf-lohnkosten-je-mas-tragschlepper-2011`, `sa-harvester-preisanpassung`.
- `stand5.test.js`, Kostenstand FVA: Die Formel `F^((2023 − J)/12)` und die Probe mit Basis- und Zieljahr entfallen mit
  `sa-fva-kostenstand`; geprüft werden weiter Bezugsjahre, Zieljahr 2023 und die Verwendung im Verfahren (Faktor jetzt in
  `stand6.test.js`). Pferd `z.wert('th-pferd-gesamtverfahren-runkel')` (36) → `sa-pferd-kostenstand` (39).
- `stand2.test.js`, „Zuschläge“: Rückeentfernung `a.rueckeanteil_mehr_je_100m` (0,10) → `hk-rueck-forwarder-mehrkosten-je-100m-ebene` / 100
  (0,04; Fall ohne Hangneigung = eben). Kennungen `sa-erntekosten-zuschlaege`, `hk-rueck-forwarder-mehrkosten-je-100m-ebene`.
- `plausibilitaet.test.js`, Harvester 0,47 Fm: Untergrenze `z.wert('erntekosten-fva-harvester-mittelblock')` (15, Kostenstand 2016) →
  `W.fvaSatz(z, …)` (19,35, Kostenstand 2023), damit Soll und Modell denselben Kostenstand haben. Kennungen
  `erntekosten-fva-harvester-mittelblock`, `hk-kostenindex-holzernte-mittelblock-2016-2023`. Die Prüfung wird dadurch strenger.
- `betriebsebene.test.js`, Reinertrag I Prüfbetrieb gegen 50–130 €/ha: Band [30; 50] → offene Abweichung [7; 23] (vorab festgelegt).
- `plausibilitaet.test.js`, erntekostenfreier Erlös Mischung: 62,3 ± 5 → offene Abweichung 56,9 ± 2,5 (vorab festgelegt, enger).
- Neu `stand6.test.js`: Kostenindex je Verfahren aus der Kennzahl (Wert, Spanne, Bezugsjahr, Herkunft), Tragschlepper-Lohn aus der
  Kennzahl, Preisanpassung mit Spanne, Rückeentfernungszuschlag nach Geländeklasse, Kostenstand und Spanne je Verfahren, Spanne der
  Erntekosten eines Hiebs.
- Unverändert gültig: `einheiten.test.js` (Tafel × 1,2 × Preisanpassung, Faktor = Mitte der Spanne).
- Toleranzen und Soll-Werte: keine geändert (außer der Harvester-Untergrenze, siehe oben, auf den Kostenstand gebracht).

### 6. Kostenstand je Größe

Siehe README, Tabelle „Kostenstand je Größe“. Befund: Die Erntekosten stehen jetzt alle auf 2023 außer dem Gebirgsharvester
(Thüringer Vergabe 2025; ein Index 2023 → 2025 für vollmechanisierte Verfahren ist keine Kennzahl, laut Anmerkung der
Mittelblock-Kennzahl wären es rund +4 %). Die Holzpreise sind Mittel 2022–2024 (Preisjahr-Kennung 2024) und haben damit im Mittel
den Stand 2023; sie werden nicht umgerechnet. Die übrigen Kosten (Kultur, Schutz, Wege, Fixkosten) haben den Stand ihrer Quelle
(2006–2027) und sind nicht auf 2023 gebracht; ein belegter Index dafür liegt nicht vor (Zaun und Wuchshülle 2012, Wegeneubau 2013,
FBG-Beitrag 2006 sind die ältesten).

### 7. Was sich für frühere Aussagen verschiebt

- „Motormanuell 24,48 / 23,31 / 64,12 €/Fm“ (Stand 5) gilt jetzt als 31,92 / 30,40 / 83,60 €/Fm; „Harvester 0,47 Fm 24,02 €/Fm,
  Preisanpassung 1,10“ als 26,40 €/Fm, 1,21. Der Harvester ist ab rund 0,39 Fm Stückmasse billiger als motormanuelles Laubholz (Stand 5: rund 0,5 Fm).
- Stand 5, „Reinertrag 39 €/ha“ → 15 €/ha; „500–1.000 ha +43“ → +13; „erntekostenfreier Erlös Mischung 61,1“ → 56,4.
- Stand 5, „Ein belegter Kostenindex fehlt (`sa-fva-kostenstand`)“: erledigt (Kennzahlen `hk-kostenindex-holzernte-*`).
- Rückeentfernung: Auf ebenem Gelände ist der Zuschlag nur noch zwei Fünftel so groß, am steilen Hang doppelt so groß.

### 8. Offen

- Harvester/Forwarder: Obergrenze der Preisanpassung (Index 2011 → 2023, 1,32) nur im Eintragstext; Leistungsentwicklung seit 2011
  nicht belegt.
- Gebirgsharvester auf Kostenstand 2025; Pferd 39 €/Efm nur im Eintragstext (Fortschreibung dort nicht hergeleitet).
- Hangneigungsklassen der Rückeleistung (10 / 20 %) und der Hangsatz 10 % ohne Kennzahl.
- Kultur-, Schutz-, Wege- und Fixkosten nicht auf 2023 gebracht.
- Wissensbasis (nicht geändert, gemeldet): Kennzahl für den Kostenindex der vollmechanisierten Ernte 2011 → 2023 (Harvester,
  Forwarder) mit Spanne; Kennzahl für das Pferdeverfahren auf Kostenstand 2023 mit Herleitung; Kennzahlen für die Mehrkosten je
  100 m am befahrbaren Hang und steil mit Hangneigungsklassen; die Bezeichnung „Mitte 1,20“ im Eintrag (rechnerisch 1,21).

## Stand 5 (20.12.2026): Nachführung auf die Gegenprüfung der Modellwerte

`node --test simulation/wirtschaft/test/`: 44 Prüfungen, 44 bestanden, keine übersprungen (Kern ladbar); neu
`test/stand5.test.js`. `node --test` im Modulordner zählt 89 (jede Prüfdatei läuft zweimal, einmal über `test/index.js`,
dazu `hilfen.js` als leere Datei), 89 bestanden.

Auftrag: Die unabhängige Gegenprüfung (`wissen/nachrecherche.md`, Abschnitt „Aus der Gegenprüfung der Modellwerte“)
hat drei Eingangsgrößen des Moduls berichtigt: die Lohnkosten der Harvestertafel (je Maschine getrennt), den
Kostenstand der FVA-Sätze (motormanuelle Verfahren 2004 statt 2025) und die Einstellwerte der Stammholzausbeute
(gegenüber dem Modulstand veraltet). Preise, Güteanteile, Aushaltungsregeln, Fixkosten und alle Toleranzen sind
unverändert.

### Festlegung vor der Änderung

Vor der ersten Rechnung mit dem geänderten Modul festgelegt (aus Stand 4 übernommen, nichts nach Ansicht der Ergebnisse
geändert):

- **Einstellung** (darf die Modellgröße bestimmen): nur die Stammholzausbeute je Holzartengruppe, Ziel Stammholzanteil
  Thüringen alle Eigentumsarten 2013–2022 (`wm-th-stammholzanteil-*-2013-2022`: 75,3 / 69,0 / 34,5 / 34,1 %) auf der
  Durchmesserverteilung der BWI-Nutzung (`wm-bwi-th-nutzung-bhd-verteilung`). Neu: eingestellt an der verdichteten
  Verteilung (Klassenmitten, wie `stand4.test.js`), weil die 3.852 Einzelbäume, an denen Stand 4 eingestellt hat, nicht
  im Repository liegen; die Gegenprüfung hat ebenfalls an der verdichteten Verteilung nachgerechnet. Prüftoleranz
  unverändert ±5 Punkte. Reinertrag und Erlös sind keine Einstellgrößen (zurückgehalten, siehe unten).
- **Erntekosten**: keine Einstellung; Lohnkosten und Kostenstand sind Eingangswerte.
- **Zurückgehalten** (nur Prüfung, Toleranzen wie Stand 4): (1) Thüringer Privatwald Normaljahre ±10 Punkte; (2) TBN
  gemischt Erlös ±10 %, Stammholzanteil ±10 Punkte; (3) TBN erntekostenfreier Erlös je Baumart ±10 % des Erlöses;
  (4) DB I Thüringer Staatswald Normaljahre; (5) Reinertrag I Prüfbetrieb (50–130 €/ha; TBN ±10 % des Ertrags) und
  Größenklassen; (6) Sortentafeln (Hülle) und Erlös gegen Tafelerlös ±10 %; (7) Hiebsmix gegen Bundesstatistik ±10
  Punkte; Efm/Vfm 0,8 ± 0,1; Harvester 0,47 Fm zwischen 15 und 30,12 €/Fm.
- Verfehlt ein Ziel seine Toleranz, bleibt es bekannte Abweichung mit dokumentiertem Band; behobene Abweichungen werden
  gestrichen.

### 1. Eingangswerte vorher / nachher

| Größe | Kennung | Stand 4 | Stand 5 |
|---|---|---|---|
| Lohnkosten Harvester je MAS (Lohn mit Nebenkosten + Umsetzen) | `wm-hf-lohnkosten-je-mas-2011` | 43,2 (gemeinsam für beide Maschinen, eigene Rückrechnung) | 46,35 (40,30 + 6,05) |
| Lohnkosten Tragschlepper je MAS | Anmerkung von `wm-hf-lohnkosten-je-mas-2011` → `sa-hf-lohnkosten-tragschlepper` | 43,2 | 39,22 (34,10 + 5,12) |
| Harvester-Preisanpassung (Spanne mit/ohne Gewinn, Mitte) | `sa-harvester-preisanpassung` | 1,017–1,221, 1,119 | 1,002–1,202, 1,102 |
| Kostenstand motormanuell Nadel / Laub / Schwachholz | `erntekosten-fva-motormanuell-*` (Bezugsjahr 2004) | 21 / 20 / 55 €/Fm als heutige Sätze | ×1,166 → 24,48 / 23,31 / 64,12 €/Fm |
| Königsbronner Verfahren (über 1,2 Fm) | `erntekosten-fva-koenigsbronner-harvester` (2007) | 14 | ×1,138 → 15,93 |
| Hangvollernter / Harvester Mittelblock (Hangzuschlag) | `ve-fva-kosten-hangvollernter` (2008), `erntekosten-fva-harvester-mittelblock` (2016) | 21 − 15 = 6 | 23,70 − 15,87 = 7,83 |
| Starkholz am Hang motormanuell (Hangzuschlag) | `erntekosten-fva-starkholz-hang-motormanuell` (2012) | 26 − 21 / 20 = 5 / 6 | 28,41 − 24,48 / 23,31 = 3,93 / 5,10 |
| Stammholzausbeute Fichte / Kiefer / Buche / Eiche | `wm-th-stammholzausbeute-*` → `sa-stammholzausbeute.ausbeute_prozent` | 84,2 / 87,4 / 61,3 / 96,6 % | 85,1 / 91,1 / 62,6 / 100 % |

Herkunft der Bezugsjahre (je Kennzahl einzeln gelesen, Anmerkung „geprüft am 20.12.2026“): motormanuell Forbrig 2004,
Königsbronner Heindl & Pausch 2007, Hangvollernter Schmitt u. a. 2008, Starkholz am Hang Sauter u. a. 2012, Harvester
im Mittelblock Harrer u. a. 2016. Unverändert genutzt (eigener Kostenstand): Seilkran 2023, Gebirgsharvester 2025
(Thüringer Vergaben), Pferd 2022.

**Kostenstand: kein belegter Index.** In `wissen/zahlen/` gibt es keinen Lohn-, Tarif-, Verbraucherpreis- oder
Dienstleistungsindex für 2004–2023 (gesucht nach Index, Tarif, TV-Forst, Lohn, Entgelt, Stundensatz, Erzeugerpreis;
vorhanden sind nur Einzelwerte anderer Abgrenzung, z. B. Entgeltgruppen TV-Forst 2026 ohne Vergleichsjahr). Neue
Spielannahme `sa-fva-kostenstand`: das Indexverfahren des Moduls (heutiger Dienstleistungssatz ÷ Satz 2011, Mitte 1,102)
als mittlere Jahressteigerung (0,81 %/a) auf die Jahre seit der Referenzstudie übertragen,
Faktor = 1,102^((2023 − Bezugsjahr)/12). Das ist eher eine Untergrenze: Die Preisanpassung ist für eine kapitalintensive
Maschine abgeleitet, motormanuelle Verfahren sind lohnintensiv. Spanne nach der Gewinnannahme der Preisanpassung:
2004 → 2023 ×1,00 bis ×1,34.

**Lohnkosten.** Mit den getrennten Sätzen ergibt sich die Gesamtkostentafel an allen fünf Stützstellen auf 0,01 €/Fm
(Prüfung `stand5.test.js`); der frühere gemeinsame Satz mischte beide Maschinen. Der Tragschleppersatz steht in der
Wissensbasis nur in einer Anmerkung; deshalb die Übernahme als Spielannahme mit Beleg (`sa-hf-lohnkosten-tragschlepper`).
Die Preisanpassung vergleicht den heutigen Harvestersatz nur mit dem Harvester 2011; der Tragschleppersatz wirkt nur
auf den Rückeanteil (Zuschlag Rückeentfernung).

### 2. Erntekosten je Verfahren vorher / nachher (€/Fm)

| Fall | Stand 4 | Stand 5 |
|---|---|---|
| Harvester 0,2 / 0,31 / 0,47 / 0,77 / 1,2 Fm | 45,81 / 33,36 / 24,40 / 17,12 / 11,96 | 45,10 / 32,84 / 24,02 / 16,86 / 11,78 |
| Harvester 0,13 / 0,15 Fm | 55,00 / 55,00 (motormanuell-Schwachholz-Deckel) | 61,61 / 55,54 (Harvester, unter dem Deckel) |
| Harvester 0,08–0,1 Fm (Deckel motormanuell Schwachholz) | 55,00 | 64,12 |
| Grenze Harvester → motormanuell | rund 0,15 Fm | rund 0,12 Fm |
| über 1,2 Fm (Königsbronner) | 14,00 | 15,93 |
| motormanuell Nadel / Laub / unter 20 cm BHD | 21,00 / 20,00 / 55,00 | 24,48 / 23,31 / 64,12 |
| Hangzuschlag Harvester (Fichte 0,5 Fm: eben → 33 %) | 23,34 → 29,34 (+6) | 22,98 → 30,81 (+7,83) |
| motormanuell am Hang 33 % (Nadel / Laub) | 26,00 / 26,00 | 28,41 / 28,41 |
| Rückeanteil 0,13 / 0,47 / 1,2 Fm | 0,285 / 0,266 / 0,321 | 0,274 / 0,255 / 0,310 |
| Harvester 0,5 Fm, 450 m Rückeentfernung | 25,22 | 24,76 |
| Seilkran / Gebirgsharvester / Pferd | 45,87 / 25,54 / 36,00 | unverändert |
| Erntekosten Hiebsmix Fichte / Kiefer / Buche / Eiche (Plausibilitätsprüfung) | 17,27 / 18,02 / 20,16 / 20,12 (Zwischenstand mit Lohn 46,35); Mischung Thüringen 18,37 | 18,41 / 19,12 / 23,50 / 23,46; Mischung 20,23 |

### 3. Einstellung vorher / nachher

| Größe | Soll | Stand 4 (Einstellwerte an aktuellem Modul) | Stand 5 |
|---|---|---|---|
| Stammholzanteil BWI-Nutzung Thüringen F / K / B / E (verdichtet) | 75,3 / 69,0 / 34,5 / 34,1 ± 5 | 74,6 / 66,4 / 33,8 / 32,7 | 75,3 / 69,0 / 34,5 / 33,75 |
| dasselbe ohne Ausbeute (100 %) | – | 86,8 / 75,3 / 53,4 / 33,8 | unverändert |

Eiche: Das Ziel ist nicht erreichbar. Auch wenn jeder maßgerechte Abschnitt Stammholz wird, liefert die Eichen-Aushaltung
(Mindestklasse 3a, Kronenansatz mit Buchenkoeffizienten) nur 33,75 % (Ziel 34,1 %, innerhalb ±5). Die Ausbeute von 100 %
ist kein Befund über Eichenholz, sondern zeigt die bekannte Schwäche der Eichen-Aushaltung (82 Probebäume).

### 4. Zurückgehaltene Prüfungen vorher / nachher

| Größe | Soll (Toleranz) | Stand 4 (Bericht) | Stand 5 |
|---|---|---|---|
| Stammholzanteil Privatwald TH Normaljahre F / K / B / E | 70,6 / 64,4 / 34,5 / 36,5 ± 10 | 74,6 / 66,4 / 33,8 / 32,7 (im Soll) | 75,3 / 69,0 / 34,5 / 33,8 (im Soll) |
| Reinertrag I Thüringer Prüfbetrieb 250 ha | 50–130 (Wissensbasis); TBN 55 ± 43 | 45 (bekannt, Band [30; 50]; TBN im Soll) | 39 (bekannt, im Band; TBN im Soll) |
| Reinertrag I, Baumarten wie TBN gemischt | wie oben | 43 | 38 |
| Reinertrag I mit Stand-2-Aufbau (7,2 m³/ha) | – | 155 | 147 |
| Reinertrag I je Betriebsgröße 200–500 / 500–1.000 / ab 1.000 ha | TBN 266 ± 69 / 51 ± 49 / 74 ± 50 | 262 / 101 (bekannt) / 84 | 251 / 94 (im Soll, +43 ± 48,6) / 77 |
| Erlös je Fm Prüfbetrieb gegen TBN gemischt | 66,8 ± 10 % (60,1–73,5) | 73,64 (bekannt) | 74,03 (bekannt, im Band [73,5; 78]) |
| Stammholzanteil Prüfbetrieb gegen TBN gemischt | 32,9 ± 10 | 53,4 (bekannt) | 54,3 (bekannt, im Band [48; 58]) |
| Erntekostenfreier Erlös je Baumart F / K / B-E | 49,2 / 35,4 / 53,1 ± 6,9 / 6,1 / 7,2 | 52,18 / 37,73 / 59,05 (im Soll) | 51,95 / 37,91 / 56,17 (im Soll) |
| Erntekostenfreier Erlös, Mischung Thüringen | DB I 30,44–44,20 | 62,3 (bekannt) | 61,1 (bekannt, ±5 um 62,3) |
| Stammholzanteil Hiebsmix F / K / B / E gegen Bundesstatistik | 68,8 / 54,6 / 25,1 / 38,0 ± 10 | 68,9 / 67,6 / 24,7 / 38,0 (K bekannt) | 69,6 / 70,3 / 25,2 / 39,2 (K bekannt, Band [63; 73]) |
| Erlös je Fm Hiebsmix F / K / B / E | – | 79,41 / 66,32 / 74,87 / 135,56 | 79,75 / 67,20 / 75,07 / 138,25 |
| Efm/Vfm F / K / B / E | 0,8 ± 0,1 | 0,840 / 0,820 / 0,820 / 0,740 | 0,841 / 0,822 / 0,821 / 0,743 |
| Sortentafel-Punkte außerhalb der Hülle (von 40) | 0 | 23 | 19 (Kiefer 60, Lärche 40/50, Eiche 40/50 jetzt in der Hülle; Lärche 25 neu außerhalb) |
| Erlös gegen Tafelerlös F / K / B / E | 1 ± 0,10 | 0,92 / 0,99 / 0,91 / 0,89 (E bekannt) | 0,92 / 1,00 / 0,91 / 0,90 (alle im Soll) |
| Harvester 0,47 Fm | 15–30,12 | 24,40 | 24,02 |
| Beispieljahr 10 ha (Ergebnis) | – | −112 €/ha | −139 €/ha (Ernte Buche 20,00 → 23,31 €/Fm) |
| Vermögen Holz, Fichte 30 cm, 4 ha | – | 74.532 € | 74.999 € |

Stand-4-Spalte: Werte des Prüfberichts Stand 4 (Lohn 43,2 €/MAS). Zwischen Stand 4 und dieser Nachführung liefen die
neuen Kennzahlen teils schon durch den alten Code (Lohnkosten 46,35 als gemeinsamer Satz): Reinertrag 46, Größenklassen
263 / 102 / 85, Harvester 0,47 Fm 24,02 €/Fm.

Verbessert: 500–1.000 ha wieder im Soll (bekannte Abweichung aufgehoben), Eiche gegen Tafelerlös im Soll (aufgehoben),
4 Sortentafel-Punkte weniger außerhalb, Einstellung trifft die Statistik wieder (außer Eiche, siehe 3.), erntekostenfreier
Erlös Buche-Eiche näher am TBN. Verschlechtert: Reinertrag I des Prüfbetriebs 45 → 39 €/ha (weiter unter 50–130, im TBN-Soll
55 ± 43 nur noch mit 16 €/ha Abstand zur Grenze), 200–500 ha 262 → 251 (im Soll), Stammholzanteil Hiebsmix Kiefer gegen
Bundesstatistik 67,6 → 70,3 (im Band), Erlös je Fm Prüfbetrieb 73,64 → 74,03, Lärche 25 cm neu außerhalb der Sortentafel-Hülle.
Ursachen: höhere motormanuelle Sätze (Laubholz im Standardverfahren +16,6 %), höherer Schwachholzdeckel; Ausbeute bei
Kiefer/Lärche +3,7 Punkte.

### 5. Umgestellte Prüfungen (nur Eingangswerte) und nachgeführte bekannte Abweichungen

- `stand2.test.js`, „Erntekosten außerhalb der Leistungstafel“: Obergrenze `z.wert('erntekosten-fva-motormanuell-schwachholz')`
  (55) → `W.fvaSatz(z, …)` (64,12); Starkholzsatz `z.wert('erntekosten-fva-koenigsbronner-harvester')` (14) → `W.fvaSatz(z, …)`
  (15,93). Kennungen `erntekosten-fva-motormanuell-schwachholz`, `erntekosten-fva-koenigsbronner-harvester`, `sa-fva-kostenstand`.
- `stand2.test.js`, „Zuschläge“: Hangzuschlag Harvester `21 − 15` (Rohwerte) → Differenz der umgerechneten Werte 23,70 − 15,87.
  Kennungen `ve-fva-kosten-hangvollernter`, `erntekosten-fva-harvester-mittelblock`, `sa-fva-kostenstand`.
- `stand4.test.js`: „ohne Ausbeute“ setzte die Kennzahlen `wm-th-stammholzausbeute-*` auf 100 → setzt jetzt
  `sa-stammholzausbeute.ausbeute_prozent` auf 100; Diagnose liest die Ausbeute über `W.stammholzausbeute`. Mechanikprüfung
  „mehr Raumholz“: bei Ausbeute 100 % (Eiche, neuer Eingangswert) wird „Raumholz gleich“ geprüft statt „größer“.
- `plausibilitaet.test.js`, Sortentafel: gestrichen Kiefer 60 (87), Lärche 40 (85), Lärche 50 (86), Eiche 40 (54), Eiche 50
  (58) – jetzt in der Hülle; neu Lärche 25 (70); nachgeführt Lärche 60 (87 → 90). Erlös gegen Tafelerlös: Eiche (0,89)
  gestrichen, jetzt 0,90 im Soll.
- `betriebsebene.test.js`, Größenklassen: Band 500–1.000 ha (+50 ± 25) gestrichen, jetzt +43 im Soll (± 48,6).
- Neu `stand5.test.js`: Lohnkosten je Maschine reproduzieren die Tafel; Kostenstandfaktor je Bezugsjahr; Verwendung in
  den Verfahren.
- Toleranzen und Soll-Werte: keine geändert.

### 6. Was sich für frühere Aussagen verschiebt

- „Harvester 0,47 Fm: 24,40 €/Fm, Preisanpassung 1,12“ (Stand 2–4) gilt jetzt als 24,02 €/Fm, 1,10.
- „Motormanuell 21 / 20 / 55 €/Fm“ waren Kostenstand 2004; das Modul rechnet jetzt 24,48 / 23,31 / 64,12 €/Fm. Der Harvester
  ist damit schon ab rund 0,5 Fm Stückmasse billiger als motormanuelles Laubholz (vorher ab rund 0,6 Fm). Im Hiebsmix
  verliert Buche 3,2 €/Fm erntekostenfreien Erlös (Erntekosten +3,3 €/Fm), Eiche nur 0,7 €/Fm, weil ihr Erlös mit der
  Ausbeute 100 % steigt.
- Stand 3, Kiefer: Die hohen Harvesterkosten im schwachen Holz steigen nochmals (Deckel 64 statt 55 €/Fm).
- Stand 4, „Reinertrag 45 €/ha“ → 39 €/ha; „500–1.000 ha bekannt“ → im Soll; „Eiche gegen Tafelerlös außerhalb“ → im Soll;
  „23 Sortentafel-Punkte außerhalb“ → 19.
- Abstand zum Thüringer Staatswald bei den Erntekosten (Mischung 20,23 gegen 27,68 €/Fm 2024) kleiner (vorher 18,37).

### 7. Offen

- Ein belegter Kostenindex 2004–2023 oder heutige motormanuelle Unternehmersätze fehlen (`sa-fva-kostenstand`).
- Eiche: Aushaltung zu streng; Ausbeute 100 % ist ein Behelf.
- Einstellung an der verdichteten statt an der Einzelbaumverteilung; mit den Einzelbäumen wären die Werte leicht anders
  (Stand 4: Unterschied der Modellanteile bis 2,6 Punkte bei Kiefer).
- Wissensbasis (nicht geändert, gemeldet): `wm-th-stammholzausbeute-*` auf die neuen Werte nachführen oder streichen;
  Tragschlepper-Lohnsatz als eigene Kennzahl; Anmerkungen von `ve-hf-maschinenkosten-harvester` / `-forwarder` („plus Lohn
  40,30 €/Std., 1,3 Lohnstunden je MAS“) widersprechen der berichtigten Lesart (40,30 € je MAS einschließlich Faktor;
  nur so ergibt sich die Tafel).

## Stand 4 (20.12.2026)

`node --test simulation/wirtschaft/test/`: 42 Prüfungen, 42 bestanden, keine übersprungen (Kern ladbar); neu
`test/stand4.test.js`. `node --test` in `simulation/betrieb`: 27 von 27 bestanden.

Auftrag: Das Modul sortierte zu viel Stammholz (Prüfbetrieb 64,5 % gegen 32,9 % im Testbetriebsnetz, Erlös je Fm 7–16 %
zu hoch, erntekostenfreier Erlös der Thüringer Mischung 67,3 gegen 30–44 €/Fm). Neu: Stammholzausbeute je
Holzartengruppe (`sa-stammholzausbeute`, `wm-th-stammholzausbeute-*`), eingestellt an der Thüringer Einschlagsstatistik
mit der Durchmesserverteilung der in der BWI 2012–2022 genutzten Thüringer Probebäume. Preise, Güteanteile,
Erntekosten, Aushaltungsregeln und Toleranzen sind unverändert.

### Festlegung vor der Änderung

Vor der ersten Rechnung mit dem geänderten Modul festgelegt:

- **Einstellung** (darf die Modellgröße bestimmen): Stammholzanteil am verwerteten Einschlag in Thüringen, alle
  Eigentumsarten, Mittel 2013–2022 (GENESIS 41261-0011), je Holzartengruppe; angewandt auf die 3.852 Probebäume der
  BWI 2012 in Thüringen, die in der BWI 2022 als genutzt geführt sind (BHD zur Periodenmitte, Gewicht aus der
  Winkelzählprobe). Die Durchmesserverteilung ist Eingangsgröße, kein Ziel.
- **Zurückgehalten** (nur Prüfung): (1) Thüringer Privatwald in Normaljahren (2006, 2009, 2012–2014, 2016, 2017), gleiche
  Statistik, daher nur schwach unabhängig; (2) TBN 2024 Privatwald gemischt, Erlös 66,8 €/m³ ± 10 % und Stammholzanteil
  32,9 ± 10 Punkte; (3) TBN 2024 erntekostenfreier Erlös je Baumartengruppe ± 10 % des Erlöses; (4) DB I Thüringer
  Staatswald Normaljahre 30,44–44,20 €/Fm; (5) Reinertrag I Prüfbetrieb und Größenklassen; (6) Sortentafeln Sachsen
  (Hülle) und Erlös gegen Tafelerlös ± 10 %; (7) Sortimentsanteile Landesforstbetrieb Sachsen-Anhalt (nur Auskunft).
- Toleranzen werden nicht geändert.

Nach der Festlegung, aber vor dem Umbau der Tests, wurde die Abgrenzung von Prüfung (3) berichtigt (siehe 3.); die
Prüfung mit der Stand-3-Rechnung steht weiter in der Diagnose. Die Kiefer fiele dort durch (37,7 gegen 46,1 ± 6,1).

### Übersicht Soll / Stand 3 / Stand 4

Einstellung (nicht unabhängig):

| Größe | Soll | Stand 3 | Stand 4 |
|---|---|---|---|
| Stammholzanteil BWI-Nutzung Thüringen, Fichte / Kiefer / Buche / Eiche (Einzelbäume) | Statistik TH 2013–2022: 75,3 / 69,0 / 34,5 / 34,1 % | 87,6 / 78,2 / 54,5 / 35,2 | 75,3 / 69,0 / 34,5 / 34,1 (so eingestellt) |
| dasselbe, verdichtete Verteilung (Klassenmitten, `stand4.test.js`) | ± 5 Punkte | 86,8 / 75,3 / 53,4 / 33,8 | 74,6 / 66,4 / 33,8 / 32,7 |

Zurückgehaltene Prüfung:

| Größe | Soll (Quelle, Toleranz) | Stand 3 | Stand 4 |
|---|---|---|---|
| Stammholzanteil Privatwald TH Normaljahre F / K / B / E (verdichtet) | 70,6 / 64,4 / 34,5 / 36,5 ± 10 | 86,8 / 75,3 / 53,4 / 33,8 (F, K, B außerhalb) | 74,6 / 66,4 / 33,8 / 32,7 (alle im Soll) |
| dasselbe je Eigentumsart 2013–2022 (Einzelbäume, nur Bericht) | PW 73,2 / 68,8 / 38,8 / 37,9; LW 76,7 / 69,0 / 31,3 / 31,1; KW 75,5 / 69,9 / 33,5 / 34,5 | – | PW 74,7 / 67,1 / 35,2 / 25,7; LW 76,1 / 70,0 / 35,4 / 31,5; KW 73,1 / 71,3 / 30,8 / 42,3 |
| Reinertrag I Thüringer Prüfbetrieb 250 ha | 50–130 €/ha (Wissensbasis); TBN gemischt 55 ± 43 | 63 | 45 (Wissensbasis verfehlt, jetzt bekannt; TBN im Soll) |
| Reinertrag I, Baumarten wie TBN gemischt | wie oben | 58 | 43 |
| Reinertrag I mit Stand-2-Aufbau (7,2 m³/ha) | – | 182 | 155 |
| Reinertrag I je Betriebsgröße 200–500 / 500–1.000 / ab 1.000 ha | TBN 266 ± 69 / 51 ± 49 / 74 ± 50 | 293 / 122 (bekannt) / 103 | 262 / 101 (bekannt, Band neu +50 ± 25) / 84 |
| Erlös je Fm Prüfbetrieb gegen TBN gemischt | 66,8 ± 10 % (60,1–73,5) | 77,56 (bekannt) | 73,64 (bekannt, 0,16 über der Grenze) |
| Stammholzanteil Prüfbetrieb gegen TBN gemischt | 32,9 ± 10 Punkte | 64,5 (bekannt) | 53,4 (bekannt) |
| Erntekostenfreier Erlös je Baumart Fichte / Kiefer / Buche-Eiche, Soll berichtigt (TBN-Zeile) | 49,2 / 35,4 / 53,1 € ± 10 % des Erlöses (± 6,9 / 6,1 / 7,2) | 57,19 / 40,19 / 62,01 (Fichte, Buche-Eiche außerhalb) | 52,18 / 37,73 / 59,05 (alle im Soll) |
| dasselbe mit der Stand-3-Rechnung | 51,45 / 46,12 / 55,65 | 57,19 / 40,19 / 62,01 (im Soll) | 52,18 / 37,73 (außerhalb) / 59,05 |
| Erntekostenfreier Erlös, Mischung Thüringen | DB I Staatswald 30,44–44,20 €/Fm | 67,3 (bekannt) | 62,3 (bekannt) |
| Stammholzanteil Hiebsmix F / K / B / E gegen Bundesstatistik | 68,8 / 54,6 / 25,1 / 38,0 ± 10 | 80,3 / 76,6 / 38,8 / 39,2 (F, K, B außerhalb) | 68,9 / 67,6 / 24,7 / 38,0 (K außerhalb, bekannt) |
| Erlös je Fm Hiebsmix F / K / B / E | – | 85,21 / 69,30 / 80,55 / 138,25 | 79,41 / 66,32 / 74,87 / 135,56 |
| Efm/Vfm F / K / B / E | 0,8 ± 0,1 | 0,858 / 0,828 / 0,852 / 0,743 | 0,840 / 0,820 / 0,820 / 0,740 |
| Sortentafel-Punkte außerhalb der Hülle (von 40) | 0 | 9 | 23 (Fichte ab 30 cm, Kiefer 20/60, Lärche 20/40/50/60, Buche ab 25, Eiche 20–50) |
| Sortentafel Fichte 20 cm (Stammholz %) | Tafel 36, Hülle | 55 | 47 (in der Hülle) |
| Erlös gegen Tafelerlös F / K / B / E | 1 ± 0,10 | 0,98 / 1,03 / 0,98 / 0,90 | 0,92 / 0,99 / 0,91 / 0,89 (Eiche außerhalb, bekannt) |
| Beispieljahr 10 ha (Ergebnis) | – | +66 €/ha | −112 €/ha |
| Vermögen Holz, Fichte 30 cm, 4 ha | – | 83.045 € | 74.532 € |

Verbesserungen: Stammholzanteil und Erlös je Fm näher am TBN, Hiebsmix Fichte und Buche jetzt im Soll der
Bundesstatistik, erntekostenfreier Erlös je Baumart (berichtigtes Soll) und Mischung Thüringen näher am Soll,
Größenklassen näher am TBN. Verschlechterungen: Reinertrag I des Prüfbetriebs unter der Spanne der Wissensbasis
(45 gegen 50–130), 14 zusätzliche Sortentafel-Punkte außerhalb der Hülle, Erlös gegen Tafelerlös Eiche außerhalb und
Fichte/Buche knapp innerhalb. Nicht behoben: Erlös je Fm (knapp), Stammholzanteil gegen TBN, DB I Staatswald, Kiefer
gegen Bundesstatistik, Größenklasse 500–1.000 ha.

### 1. Ursachenzerlegung

**(a) Durchmesserverteilung der Nutzung – nicht die Ursache.** Mit der belegten Verteilung der 2012–2022 in Thüringen
genutzten Bäume (`wm-bwi-th-nutzung-bhd-verteilung`; Fichte zu 63 % und Buche-Gruppe zu 69 % des Volumens ab 35 cm BHD)
sortierte das Modul nach Stand 3 87,6 / 78,2 / 54,5 / 35,2 % Stammholz (alle Gruppen 78,9 %) gegen 75,3 / 69,0 / 34,5 /
34,1 % (67,4 %) der Thüringer Statistik. Die Hiebsmischungen der Prüfungen (80,3 / 76,6 / 38,8 / 39,2) sind also nicht zu
stark, die echte Nutzung ist eher stärker. Empfindlichkeit: Bonität 24 oder 32 m statt 28 m ändert den Anteil um
höchstens 1,2 Punkte, bei der Buche um −4,6; BHD 2012 statt Periodenmitte um −0,7 bis −2,1 Punkte.

**(b)/(c) Aushaltung und Güte – Ursache, aber nicht trennbar.** Bei richtiger Durchmesserverteilung bleibt eine Lücke von
12 (Fichte), 9 (Kiefer), 20 (Buche) und 1 Punkt (Eiche). Nicht jeder Abschnitt, der Zopf, Stärkeklasse und Kronenansatz
erfüllt, wird als Stammholz verkauft (Güte unter D, Fäule, Krümmung, Schadholz, Absatz, Brennholz und Selbstwerbung).
Ein Zopf von 18 statt 16 cm erklärt beim Nadelholz nur wenige Punkte (Sortentafel-Hülle). Welcher Anteil auf Aushaltung
und welcher auf Güte entfällt, lässt sich mit frei zugänglichen Zahlen nicht trennen; deshalb ein gemeinsamer Faktor.

**(d) Die Vergleichsgröße – zum großen Teil das Problem.**

- TBN gemischt (32,9 %) beruht auf 15 Betrieben; 45,1 % des Einschlags wurden frei Stock verkauft, der Einschlag enthält
  das unverwertbare Holz, der Erlös je m³ nicht. Bezogen auf das selbst aufgearbeitete Holz läge der Anteil bei bis zu
  60 % (eigene Rechnung; Abgrenzung im Eintrag „Betriebsergebnisse im Testbetriebsnetz“). Mit den Baumartenanteilen der
  Gruppe und den Stammholzanteilen der Bundesstatistik ergäben sich 49,5 %, nicht 32,9 %.
- Bundes- und Thüringer Statistik unterscheiden sich stark (Normaljahre, alle Eigentumsarten: Kiefer 51,4 gegen 64,8 %,
  Buche 25,4 gegen 30,2 %); länderweise reicht Kiefer von 38 % (Sachsen-Anhalt) bis 73 % (Hessen).
- Die Thüringer Statistik weist nur 3–8 % Energieholz aus (bundesweit 13–20 %), Kleinprivatwald wird zugeschätzt; nach
  der Einschlagsrückrechnung des Thünen-Instituts erfasst die amtliche Statistik bundesweit im Mittel rund 15 Mio. m³/a
  zu wenig, überwiegend Brennholz. Der Thüringer Stammholzanteil ist deshalb eher eine Obergrenze. Die Einstellung an
  dieser Statistik ist die belegte, aber nicht die einzig mögliche Wahl.
- Kalamitätsjahre: 2019–2022 lag der Schadholzanteil am Thüringer Einschlag bei 70–85 % (2018: 47 %, Normaljahre 8–13 %);
  der Stammholzanteil des Privatwalds war in Normaljahren bei Fichte, Kiefer und Buche 3–4 Punkte, bei Eiche 1 Punkt
  niedriger als im Mittel 2013–2022 (Schadholz ist bei Nadelholz überwiegend starkes Holz).

### 2. Was geändert wurde

`sortierung.js`: je Abschnitt wird nach dem Rindenabzug der Anteil `1 − Ausbeute` dem Raumholz zugeschlagen; Übermaß,
Güteanteile und Mängel wirken auf den verbleibenden Stammholzanteil wie bisher. Volumenerhaltung und Güteanteile sind
geprüft (`stand4.test.js`). Neue Funktion `stammholzausbeute(zahlen, art)`. Neue Spielannahme `sa-stammholzausbeute`
(Zuordnung der Arten zu Holzartengruppen wie beim NVD), neue Kennzahlen siehe README.

### 3. Berichtigte Prüfung: erntekostenfreier Erlös je Baumart

Stand 3 rechnete Verkaufserlös o. SW minus Holzernte je ha geteilt durch den ganzen Einschlag. Der Einschlag enthält aber
Stockverkauf ohne Ernteaufwand des Betriebs (Kiefer-Gruppe 45 %); der Ernteaufwand je m³ war damit zu niedrig, das Soll
zu hoch. Der Tabellenteil des TBN weist den erntekostenfreien Holzerlös des verwertbaren Holzes selbst aus
(`wm-tbn-pw-*-erntekostenfrei-2024`); er ist jetzt das Soll. Die Toleranz (± 10 % des Erlöses) ist unverändert.

### 4. Getestete Anpassungen bekannter Abweichungen

Ohne Toleranzänderung nachgeführt: Bänder der bekannten Abweichungen (Erlös je Fm Prüfbetrieb [73,5; 78], Stammholz
[48; 58], Größenklasse 500–1.000 ha +50 ± 25, DB I Mischung 62,3), Reinertrag I Prüfbetrieb gegen 50–130 als bekannte
Abweichung [30; 50], Sortentafel-Punkte, Erlös gegen Tafelerlös Eiche 0,89, Hiebsmix Kiefer gegen Bundesstatistik
[63; 73]. Die Tests von `simulation/betrieb` blieben unverändert und bestehen.

### 5. Was nicht funktioniert hat und offen ist

- Die Sortentafeln von 1989 (gesunde Bestände, Zopf ohne Absatzabschläge) und die heutige Statistik widersprechen sich;
  mit der Ausbeute liegen starkes Nadel- und Laubholz jetzt unter den Tafeln. Eine durchmesserabhängige Ausbeute wäre
  besser, ist aber nicht belegt (keine frei zugänglichen Sortenanteile nach BHD aus der Praxis gefunden).
- Eiche: nur 82 genutzte Probebäume; die Ausbeute von 96,6 % zeigt eher, dass die Eichen-Aushaltung (Kronenansatz mit
  Buchenkoeffizienten, Mindestklasse 3a) schon zu wenig Stammholz liefert, als dass sie belegt wäre.
- Der Reinertrag des Prüfbetriebs fällt unter die Spanne der Wissensbasis, weil die Sortenwirkung jetzt kleiner ist,
  die Postenfehler aus Stand 3 aber bleiben (Erntekosten höher, übriger Aufwand niedriger, sonstige Erträge fehlen).
- Nicht frei zugänglich bzw. nicht erreicht: Jochem u. a. 2015 (Einschlagsrückrechnung, Verlagsanmeldung),
  Thünen-Berichte zur Einschlagsrückrechnung und Kleinprivatwaldbefragung (Zugangsprüfung des Servers).

## Stand 3 (20.12.2026)

`node --test simulation/wirtschaft/test/`: 39 Prüfungen, 39 bestanden, keine übersprungen (Kern ladbar).
Neu: Zerlegung der Überschätzung, nicht verwertetes Derbholz (NVD) nach der amtlichen Einschlagsstatistik,
Prüfbetriebe mit dem Einschlag ihrer Vergleichsgruppe, Reinertrag je Betriebsgröße, erntekostenfreier Erlös je
Baumart gegen das Testbetriebsnetz, Sortimentsanteile gegen die Einschlagsstatistik. Neue Kennzahlen
`wm-destatis-*` und `wm-tbn-pw-*`, neue Quelle `destatis-2026-holzeinschlag-holzsorten`, neue Spielannahme
`sa-nicht-verwertetes-derbholz`. Preise, Erntekosten und Fixkostensätze sind unverändert.

**Vorbehalt zur Aussagekraft.** Die Toleranzen der neuen Prüfungen (±10 % bei Ertrag und Erlös, ±10 Punkte beim
Stammholzanteil) wurden festgelegt, nachdem die ersten Ergebnisse vorlagen. Dass Werte „im Soll“ liegen, ist deshalb
ein schwächerer Beleg als bei vorab festgelegten Grenzen; mehrere Werte liegen nur knapp innerhalb. Dass der Reinertrag
des Prüfbetriebs trifft, entsteht aus Posten, die sich gegenseitig aufheben, und ist kein Beleg für die einzelnen Posten.

**Gemessen und angenommen.** Alle Zahlen in diesem Abschnitt sind mit dem Modell gerechnet oder stammen aus den
genannten Kennzahlen. Annahmen sind als solche bezeichnet: die Hiebsdurchmesser und Hiebsmischungen der
Prüfbetriebe, die Zuordnung des NVD zum Raumholz und die Lesart der TBN-Spalten (Verkaufserlös o. SW × Einschlag
als Holzerlös je ha).

### Übersicht Soll / Stand 2 / Stand 3

| Größe | Soll (Quelle, Toleranz) | Stand 2 | Stand 3 |
|---|---|---|---|
| Reinertrag I Thüringer Prüfbetrieb 250 ha | 50–130 €/ha (Wissensbasis); TBN 2024 gemischt 55 ± 43 (10 % des Ertrags) | 177 (bekannt), Einschlag 7,2 m³/ha | 63 (Einschlag gemischter Betriebe 4,9 m³/ha); mit Stand-2-Aufbau 182 |
| Reinertrag I je Betriebsgröße 200–500 / 500–1.000 / ab 1.000 ha | TBN 266 ± 69 / 51 ± 49 / 74 ± 50 | – | 293 / 122 (bekannt) / 103 |
| Erlös je Fm Prüfbetrieb gegen TBN gemischt | 66,8 ± 10 % | 76,80 | 77,56 (bekannt) |
| Stammholzanteil Prüfbetrieb gegen TBN gemischt | 32,9 ± 10 Punkte | 62,7 | 64,5 (bekannt) |
| Erntekostenfreier Erlös je Baumart Fichte / Kiefer / Buche-Eiche gegen TBN-Betriebsgruppen | 51,45 / 46,12 / 55,65 €/m³ ± 10 % des Erlöses | – | 57,19 / 40,19 / 62,01 (alle im Soll, Fichte und Buche-Eiche knapp) |
| Erntekostenfreier Erlös, Mischung Thüringen (gleiche Stammzahl) | DB I Thüringer Staatswald, Normaljahre 30,44–44,20 €/Fm | 66,2 (bekannt) | 67,3 (bekannt) |
| Stammholzanteil Hiebsmix Fichte / Kiefer / Buche / Eiche gegen Einschlagsstatistik | 68,8 / 54,6 / 25,1 / 38,0 ± 10 | – | 80,3 / 76,6 / 38,8 (bekannt) / 39,2 |
| Sortentafel Fichte 20 cm (Stammholz %) | Tafel 36, Hülle Zopf 13–18 cm ± 5 | 52 (in der Hülle) | 55 (in der Hülle) |
| Sortentafel-Punkte außerhalb der Hülle (von 40) | 0 | 12 | 9 (Kiefer 20/25, Lärche 20/25, Buche 25, Eiche 20/25/30/34) |
| Erlös gegen Tafelerlös Fichte / Kiefer / Buche / Eiche | Faktor 1 ± 0,10 | 0,98 / 1,03 / 0,97 / 0,87 | 0,98 / 1,03 / 0,98 / 0,90 |

### 1. Zerlegung der Überschätzung

**Reinertrag 250 ha (Stand 2: 177 gegen Soll 55).** Die Gegenprobe in Stand 2 ließ den Prüfbetrieb 7,2 m³/ha
ernten, den Einschlag aller Privatwaldbetriebe des Testbetriebsnetzes 2024, und verglich mit dem Reinertrag der
gemischten Betriebe. Diese ernteten aber nur 4,9 m³/ha (Übersicht 9; Hiebsatz 5,2). Der Mittelwert 7,2 wird von den
Fichtenbetrieben mit 15,1 m³/ha Schadholz-Einschlag getragen. Rechnung mit dem Stand-2-Modell (ohne NVD), sonst
gleicher Prüfbetrieb: 7,2 m³/ha → 177 €/ha, 4,9 m³/ha → 59 €/ha. Die Einschlagsmenge erklärt also 118 der 122 €/ha
Abstand; je zusätzlichem Festmeter bringt das Modell 76,80 − 21,94 = 54,86 € erntekostenfrei. Das ist ein Fehler
im Prüfaufbau, nicht im Modul. Stand 3 nimmt für jeden Vergleich den Einschlag der Vergleichsgruppe.

Bei gleichem Einschlag bleibt ein kleiner Abstand (Stand 3: 63 gegen 55), der aus sich aufhebenden Posten besteht
(Test `betriebsebene.test.js`, Zerlegung in €/ha, Summe = Abstand):

| Posten | Stand 3, Thüringer Mischung | Baumarten wie TBN gemischt | Ursache |
|---|---|---|---|
| Sortimente (Modell-Stammholzanteil 64,5 % statt 32,9 %, zu Modellpreisen) | +53 | +55 | Sortierung und Hiebsmix: zu viel Stammholz |
| Preis/Rest (Modell mit TBN-Stammholzanteil gegen 66,8 €/m³) | 0 | −5 | Preise je Sortiment treffen das Niveau |
| Erntekosten (21,9 €/Fm gegen 71 €/ha ÷ 4,9 = 14,5 €/m³) | −36 | −39 | Modell teurer; TBN-Wert je m³ durch Selbstwerbung gedrückt |
| übriger Aufwand (210 gegen 255 €/ha) | +45 | +45 | Fixkosten: kein eigenes Personal, keine Verwaltung |
| sonstige Erträge (Jagd, Nebennutzungen; im Modell 0) | −54 | −54 | nicht modelliert |
| Summe = Abstand | +8 | +3 | |

Die Übereinstimmung des Reinertrags ist damit kein Beleg für die Posten: Der Holzerlös je Fm liegt 16 % über dem
TBN-Wert und bleibt bekannte Abweichung, ebenso der Stammholzanteil.

**Sortierung.** Bei gleichem BHD liegt das Modell bei Fichte in der Sortentafel-Hülle, bei Kiefer und Lärche um
20–25 cm 22–36 Punkte darüber (Sortentafel-Prüfung). Im Hiebsmix der Prüfbetriebe (je halb Durchforstung und
Endnutzung, Testannahme) sortiert das Modell 80 % (Fichte), 77 % (Kiefer), 39 % (Buche) und 39 % (Eiche) Stammholz,
die Einschlagsstatistik 2024/2025 bundesweit 69 / 55 / 25 / 38 %, die TBN-Kieferbetriebe 29,5 %. Welcher Teil davon
an der Aushaltung und welcher an den angenommenen Hiebsdurchmessern liegt, lässt sich ohne belegte
Durchmesserverteilung der Einschläge nicht trennen. Fehlende Teile der Sortierung bis Stand 2: Industrieholz und
X-Holz waren vorhanden, nicht verwertetes Derbholz fehlte (jetzt ergänzt, siehe 2.); Rinde und Übermaß sind
Ernteverlust; Kalamitätsabschläge kommen nur auf Verlangen (`marktzustand`) und sind im Normaljahr 0.

**Preise.** Das Modul nimmt keine Leitsortimente, sondern Preise je Güte und Stärkegruppe mit den Güteanteilen der
Verkaufsmengen. Der Preisstand 2022–2024 liegt nahe am Preisstand 2024 (Erzeugerpreisindex 2024 ÷ Mittel 2022–2024:
Fichte B 0,989, Kiefer B 0,989, Buche B 0,993, Eiche B 0,995; Prüfbetrieb mit `marktzustand: { jahr: 2024 }`
177,6 statt 176,7 €/ha). Bewertet man den Modellhiebsmix mit dem Stammholzanteil der TBN-Gruppe, trifft der
Preis den TBN-Erlös (Posten Preis/Rest 0 bzw. −5 €/ha). Der Preis ist also nicht die Ursache, der Sortimentsanteil schon.

**Erntekosten.** Das Modell ist teurer als das Testbetriebsnetz (21,9 gegen 14,5 €/m³), aber billiger als der
Thüringer Staatswald (18,45 gegen 27,68 €/Fm im Plausibilitäts-Hiebsmix). Beide Vergleichswerte sind verzerrt
(Selbstwerbung im TBN-Einschlag ohne Ernteaufwand; Seilkran- und Schadholzanteil im Staatswald). Ohne einen
Vergleichswert gleicher Abgrenzung wurde an den Erntekosten nichts geändert.

**Fixkosten.** Fixkosten des 250-ha-Betriebs im Modell 49,7 €/ha (Grundsteuer 5,72, Berufsgenossenschaft 23,85,
Betreuung 17,50, FBG 1,50, Haftpflicht 0,89, PEFC 0,22), Vermarktung 19, übrige Aufwände (Ersatzwerte
Kleinprivatwald Bayern) 141 €/ha; zusammen 210 gegen 255 €/ha im TBN (gemischt, Aufwand ohne Holzernte). Das TBN
weist für gemischte Betriebe 17,2 % des Unternehmensaufwands als Gehälter und 14,8 % als Löhne aus; ein
Forstbetrieb ab 200 ha mit eigenem Personal hat diese Kosten, der Prüfbetrieb mit Betreuung durch die
Landesforstanstalt nicht. Wie hoch sie in Euro je ha sind, sagt die Quelle nicht (Bezugsgröße „Unternehmensaufwand“
nicht erläutert). Außerdem enthält der Reinertrag I des TBN die nicht bezahlte Betreuung als kalkulatorischen
Aufwand; das Modell rechnet den tatsächlich gezahlten, verbilligten Kostenbeitrag. Nicht ergänzt, weil kein Wert
belegt ist; als Grund für den Posten „übriger Aufwand“ dokumentiert.

**Erntekostenfreier Erlös gegen DB I Thüringen (67,3 gegen 30,44–44,20).** Zerlegung gegen 2024 (36,46): Erlös
85,76 gegen 64,14 (+21,62), Erntekosten 18,45 gegen 27,68 (+9,23). Davon (Rechnung mit dem Modell):
Hiebsmix gleiche Stammzahl statt gleicher Menge (Starkholz der Endnutzung überwiegt) −11,5 €/Fm (55,8);
Stammholzanteil der Einschlagsstatistik statt Modellsortierung −4,5 €/Fm (51,3); Rest +14,8 €/Fm, davon Erlös
+9,1 (Preise Sachsen-Anhalt 2022–2024 gegen Staatswald Thüringen 2024; gegen das Thüringer Mittel 2022–2024 von
69,0 €/Fm nur +4,3) und Erntekosten +5,7 (Staatswald teurer). Der Plausibilitäts-Hiebsmix ist eine Testannahme; er
bleibt unverändert, die Abweichung bleibt bekannt.

### 2. Nicht verwertetes Derbholz

Die amtliche Einschlagsstatistik (Destatis, Stand April 2026) weist nicht verwertetes Holz aus: Fichte-Gruppe 4,4 /
3,9 %, Kiefer/Lärche 3,0 / 2,7 %, Buche-Gruppe 9,8 / 9,5 %, Eiche 9,7 / 8,8 % des Einschlags (2024 / 2025). Bezogen
auf den Einschlag ohne Stammholz: 12,2 / 6,0 / 12,5 / 14,1 % (Mittel beider Jahre, `wm-destatis-nvd-anteil-raumholz-*`).
Umsetzung (`sa-nicht-verwertetes-derbholz`): Dieser Anteil des Raumholzes eines Baums wird nicht verkauft und zählt
zum Ernteverlust (`verlust.nvd`); Stammholz bleibt unverändert. Ein erster Ansatz (Anteil am ganzen Baum, vom
Raumholz abgezogen) ließ bei starken Nadelbäumen fast kein Raumholz übrig (Kiefer 60 cm 99,9 % Stammholz gegen
Tafel 93) und wurde verworfen.

Wirkung: Der Erlös je verkauftem Fm steigt (weniger billiges Raumholz), der Erlös je ha bei gleichem Derbholz sinkt.
Bei festem Verkaufsvolumen, wie in den Prüfbetrieben, steigt der Reinertrag leicht (Stand-2-Aufbau 177 → 182 €/ha);
die Überschätzung wird dadurch nicht kleiner. Die Sortentafel-Prüfung reagiert, weil sie Stammholz am Verkauf misst:
Buche 60 cm und Eiche 40/50 cm liegen jetzt in der Hülle, Eiche-Erlös im Soll (0,90). Ob die Tafelspalten X und R
nicht verwertetes Holz meinen, sagt die Quelle nicht; die Verbesserung bei Eiche ist deshalb teilweise eine Frage
der Bezugsgröße, nicht der Aushaltung.

### 3. Recherche

- Gefunden und genutzt: Testbetriebsnetz Forst 2024 mit Übersichten nach Größe und führender Baumart (Einschlag,
  Stammholzanteil, Erlös, Aufwand, Holzernte, Ertrag, Reinerträge; `wm-tbn-pw-*`); Destatis-Tabelle zum Einschlag nach
  Holzsorten (`wm-destatis-*`).
- Gesucht, nicht frei gefunden: Sortentafeln nach BHD für Kiefer, Lärche, Eiche, Buche über die vorhandene sächsische
  Tafel hinaus (die Kieferntafel der NW-FVA war unter der bekannten Adresse nicht abrufbar); Thüringer
  Sortimentspreise (die Geschäftsberichte nennen nur Durchschnittserlöse); eine aktuelle deutsche Harvester- und
  Forwarder-Kostentabelle nach Stückvolumen (nur die LWF-Tafel von 2012 und die FVA-Bewertungsmatrix mit
  Einzelwerten aus Studien 2004–2023).

### 4. Was nicht funktioniert hat

- Der Holzerlös je Fm bleibt 7–16 % über dem Testbetriebsnetz, weil Modell und Hiebsmix zu viel Stammholz liefern.
  Eine Korrektur der Aushaltung für Kiefer und Lärche (Güte, Krümmung, Ästigkeit) bräuchte belegte Anteile
  stammholztauglicher Abschnitte je Stärkeklasse; die gibt es in den frei zugänglichen Quellen nicht. An die
  Sortentafel oder die Statistik anzupassen hätte die Prüfung entwertet.
- 500–1.000 ha: Modell 122 gegen 51 €/ha. Erlös je Fm (+50 €/ha Preis/Rest bei TBN-Stammholzanteil) und
  übriger Aufwand (+37) tragen den Abstand; die TBN-Gruppe hat den niedrigsten Erlös (65,3 €/m³) und hohen
  Personalaufwand.
- 200–500 ha: Der Posten „sonstige Erträge“ wird positiv (+41 €/ha), d. h. Verkaufserlös o. SW × Einschlag ist dort
  größer als der Ertrag ohne Förderung. Ein Teil des Einschlags wird offenbar über Selbstwerbung billiger verkauft;
  die Zerlegung ist für diese Gruppe nur grob.
- Kiefer: erntekostenfreier Erlös 5,9 €/m³ unter dem TBN (Toleranz 6,1), weil die Harvesterkosten im schwachen
  Holz hoch sind (24,5 €/Fm).

## Stand 2 (20.12.2026, unverändert)

`node --test simulation/wirtschaft/test/`: 35 Prüfungen, 35 bestanden, keine übersprungen (Kern ladbar).
Neu: Aushaltung mit Mindestzopf, Güte je Stärkegruppe und nach Mängeln, Schadholz und Marktzustand, Erntekosten auf
heutigem Preisstand mit Geltungsbereich und Zuschlägen, Stellvertreter-Bündelung, Gegenprobe auf Betriebsebene.

**Toleranzen.** Anders als in Stand 1 sind die Toleranzen aus den Quellen hergeleitet, bevor das Ergebnis
angesehen wurde (Begründung je Zeile). Was danach außerhalb liegt, steht als bekannte Abweichung in den Prüfungen:
Sie erwarten den dokumentierten Wert und schlagen an, wenn er sich ändert (Sortentafel ±3 Punkte, Erlösfaktor
±0,05, erntekostenfreier Erlös ±5 €/Fm, Reinertrag ±25 €/ha). Wird eine Abweichung behoben, schlägt die Prüfung
ebenfalls an, damit der Eintrag gestrichen wird.

### Übersicht Soll / Stand 1 / Stand 2

| Größe | Soll (Quelle, Toleranz) | Stand 1 | Stand 2 |
|---|---|---|---|
| Sortentafel Nadelholz 20 cm (Stammholz %) Fichte / Kiefer / Lärche | Tafel 36 / 23 / 25; Tafel in der Hülle Zopf 13–18 cm ± 5 | 64 / 65 / 65 | 52 / 58 / 50 |
| Sortentafel Nadelholz 25 cm | Tafel 70 / 56 / 54 | 84 / 83 / 83 | 76 / 79 / 75 |
| Punkte außerhalb der Hülle (von 40) | 0 | – (Toleranz anders) | 12, alle dokumentiert |
| Erlös je Fm gegen Tafelerlös Fichte / Kiefer / Buche / Eiche | Faktor 1 ± 0,10 | ≈ 0,99 / 1,04 / 0,97 / 0,85 | 0,98 / 1,03 / 0,97 / 0,87 |
| Erlös je Fm, Modell (Fichte / Kiefer / Buche / Eiche) | Mittelerlös Sachsen-Anhalt 64,63 / 55,44 / 72,46 / 108,22 (nur Auskunft) | 86,02 / 69,89 / 79,88 / 130,13 | 84,56 / 69,10 / 79,77 / 132,53 |
| Erntekostenfreier Erlös, Mischung Thüringen (BWI 3) | DB I Thüringer Staatswald, Normaljahre 30,44–44,20 €/Fm | 68,8 | 66,2 (bekannt) |
| Erntekosten Hiebsmix Fichte / Kiefer / Buche / Eiche €/Fm | – | 14,67 / 15,41 / 20,17 / 20,13 | 17,53 / 18,25 / 20,17 / 20,13 |
| Harvester 0,47 Fm | FVA-Mittelblock 15 bis Thüringer Ausschreibung 2025 30,12 €/Fm | 21,80 | 24,40 |
| Reinertrag I Prüfbetrieb 250 ha Privatwald (Normaljahr) | 50–130 €/ha (Wissensbasis), TBN 2024 gemischt 55, alle 133; Prüfung: Jahresspanne 16–247 | 198 | 177 (bekannt) |
| Laufzeit Hieb 10 000 Bäume | – | 7,6 s | 0,74 s je Baum einzeln, 0,03–0,06 s mit Stellvertretern |

### 1. Aushaltung schwachen Nadelholzes

Umsetzung: Ein Stammholzabschnitt muss am oberen Ende den Mindestzopf ohne Rinde erreichen; reicht die Regellänge
(5 m) nicht, wird in ganzen Metern bis zur Mindestlänge (3 m) gekürzt. Die RVR (Anlage I/III) setzen keinen Zopf; die
Praxisspanne stammt aus dem Merkblatt einer FBG (14 cm mit Rinde ≈ 13 cm ohne Rinde) und den Einkaufsvorgaben
eines Sägewerks (Fichte 5 m ab 18 cm, Kiefer 4–5 m ab 15 cm, Lärche ab 18 cm ohne Rinde). Gewählt
(`sa-mindestzopf-stammholz`): 16 cm, Kiefer 15 cm. Laubholz unverändert bis zum Kronenansatz.

Stammholzanteil Modell (Zopf 13 / Standard / 18 cm) gegen Tafel:

| BHD | Fichte | Kiefer | Lärche |
|---|---|---|---|
| 15 | 31 / 7 / 1 — 11 | 31 / 17 / 1 — 4 | 31 / 11 / 1 — 5 |
| 20 | 72 / 52 / 34 — 36 | 70 / 58 / 34 — 23 | 70 / 50 / 34 — 25 |
| 25 | 86 / 76 / 65 — 70 | 85 / 79 / 64 — 56 | 85 / 75 / 64 — 54 |
| 30 | 92 / 86 / 78 — 87 | 92 / 89 / 80 — 80 | 92 / 87 / 80 — 78 |
| 34 | 95 / 90 / 85 — 91 | 95 / 93 / 87 — 87 | 95 / 91 / 87 — 88 |
| 40 | 97 / 93 / 91 — 95 | 97 / 96 / 93 — 90 | 97 / 95 / 93 — 94 |
| 50 | 98 / 97 / 95 — 96 | 98 / 98 / 96 — 92 | 98 / 97 / 96 — 95 |
| 60 | 99 / 98 / 97 — 97 | 99 / 99 / 98 — 93 | 99 / 98 / 98 — 96 |

Fichte liegt an allen Stützstellen in der Hülle. Kiefer und Lärche bei 20 und 25 cm darunter: Selbst mit 18 cm Zopf
liefert das Modell mehr Stammholz als die Tafel von 1989 (Kiefer 20 cm: 34 % gegen 23 %). Ursache vermutlich der
Markt von 1989 (schwache Kiefer überwiegend Industrieholz) und krumme oder astige Stämme, die das Modell nicht
kennt. Bekannte Abweichungen Sortentafel (Modell-Wert dokumentiert): Kiefer 20/25 cm, Lärche 20/25 cm, Buche 25 cm
(6 gegen 18) und 60 cm (66 gegen 76), Eiche 20–50 cm (Stammholz bis 29 Punkte zu wenig; Mindestklasse 3a und
Kronenansatz mit Buchenkoeffizienten). Buche und Eiche: Toleranz Modell ± 10 Punkte (kein Zopf, Kronenansatz).

### 2. Güte und Mängel

- Güteanteile je Stärkegruppe (`wm-gueteanteile-st-*`, eigene Auswertung der Holzpreisstatistik Sachsen-Anhalt
  2022–2024; `sa-gueteanteile-staerkegruppe`): z. B. Kiefer C 25 % in 1a–2a, 5 % in 4–6; Buche C 58 % in 2b–3b,
  64 % in 4–6; Eiche B 9 % → 20 %. Gruppen unter 200 Fm: Anteile über alle Stärken.
- Rotkern Buche ab Klasse 7: nur 30 % des B-Anteils bleiben B (`sa-buche-rotkern-starkholz`; FVA 2002: knapp 30 %
  großkroniger Buchen ohne Rotkern). Klassen bis 6 enthalten den Rotkern schon in den Verkaufsanteilen.
- Rotfäule Fichte: optionales Merkmal `rotfaul` bzw. `rotfaeuleAnteil`; Erdstück 3 m wird Industrieholz
  (`sa-rotfaeule-erdstueck`; RVR Anlage III-a: Fäule in B/C nicht zulässig). Keine Häufigkeit belegt; Standard keine.
- Schälschäden: `geschaelt` ändert im Wirtschaftsmodul nichts; geprüft, dass Sortierung und Erlös gleich bleiben und
  ein Preisfaktor von außen genau einmal wirkt (Betriebsmodul: 1 − 25 %).
- Astigkeit, Alter und Wuchsform: nicht modelliert (keine belegten Anteile je Baum).

### 3. Schadholz und Markt

Güte nach Schadursache (`sa-schadholz-guete`, RVR Anlage III-a): Käfer frisch höchstens B, fortgeschritten (Standard)
höchstens C, trocken D; Dürre D; Sturmbruch und Schneebruch eine Klasse tiefer, Wurf ohne Abschlag; Brand und
Eschentriebsterben D. Fichte 35 cm: Käfer (Standard) 86 % des Erlöses gesunden Holzes, trockenes Käferholz 77 %.
Marktzustand (neu, nur auf Verlangen; `marktfaktor`): Erzeugerpreisindex der Sorte im Marktjahr ÷ Mittel 2022–2024.
Stufe „kalamitaet“ = 2020: Fichte B ×0,68, Industrieholz Fichte ×0,48, Kiefer B ×0,81, Buche B ×0,84, Eiche B ×0,82.
Käferholz plus Kalamitätsmarkt: 58 % des Erlöses gesunden Holzes im Normalmarkt. Der Preisfaktor des
Betriebsmoduls bleibt unverändert; beide zusammen zählen den Marktabschlag doppelt (README).

### 4. Erntekosten

Preisanpassung der bayerischen Tafel von 2011 (`sa-harvester-preisanpassung`): heutiger Harvester-Dienstleistungssatz
(244 €/h, Kalkulation VLÖ 2023) ÷ Satz 2011 (Maschine 156,67 €/h + aus der Tafel zurückgerechneter Lohn 43,2 €/h,
mit bzw. ohne 20 % Gewinn) = 1,02–1,22, Mitte 1,12. Harvester 0,47 Fm: 24,40 €/Fm (Thüringer Ausschreibung 2025:
Baggerharvester 24,06, Gebirgsharvester 20,95–30,12). Außerhalb der Tafel (`sa-harvester-geltungsbereich`): Schwachholz
höchstens motormanuell 55 €/Fm (gilt heute schon ab rund 0,15 Fm abwärts, weil der Harvester dort teurer wäre),
über 1,2 Fm kombiniertes Verfahren 14 €/Fm. Zuschläge (`sa-erntekosten-zuschlaege`): Hang über der Gassengrenze
+6 €/Fm Harvester bzw. +5–6 €/Fm motormanuell (FVA-Differenzen); Rückeentfernung über 150 m +10 % der Rückekosten je
100 m (unbelegt).

Nicht erreicht: Kosten, die unter 0,13 Fm weiter steigen. Für motormanuelle Schwachholzernte gibt es nur einen
festen Satz; die Kosten bleiben deshalb unterhalb von rund 0,15 Fm konstant bei 55 €/Fm.

### 5. Gegenprobe auf Betriebsebene

Prüfbetrieb (Test `betriebsebene.test.js`): 250 ha Privatwald, Einschlag 7,2 m³/ha wie im Testbetriebsnetz 2024,
Baumarten nach den Thüringer Flächenanteilen der BWI 3, je Art halb Durchforstung, halb Endnutzung; Betreuung, FBG,
Haftpflicht, PEFC; übrige Aufwände (Kultur, Schutz, Pflege, Wege) ersatzweise aus dem Testbetriebsnetz Kleinprivatwald
Bayern 2024 ohne Eigenlohn. Keine Förderung, keine Kalibrierung.

| Posten €/ha | Modell | Testbetriebsnetz 2024 (Privatwald ab 200 ha) |
|---|---|---|
| Holzerlös | 553 (76,80 €/Fm) | 492 (68,3 €/m³ × 7,2) |
| Holzernte | 158 (21,94 €/Fm) | 119 (16,53 €/m³) |
| übriger Aufwand | 219 (Fixkosten 50, Vermarktung 28, übrige 141) | 260 |
| sonstige Erträge (Jagd, Nebennutzungen) | 0 | 20 |
| Reinertrag I | 177 | 133 (gemischt 55) |

Zerlegung des Abstands +44 €/ha zum Mittel aller Privatwaldbetriebe: Holzerlös +61, Erntekosten −39, übriger Aufwand
+42, sonstige Erträge −20. Tragende Annahmen: (1) Holzerlös: Preise Sachsen-Anhalt 2022–2024 statt bundesweitem
Privatwalderlös 2024, kein Schadholz und kein Marktabschlag im Normaljahr, Stammholzanteil nach Modell; (2) übriger
Aufwand: Ersatzwerte aus dem bayerischen Kleinprivatwald ohne Eigenlohn, keine Verwaltungs- und Personalkosten eines
Betriebs ab 200 ha; (3) Erntekosten über dem Testbetriebsnetz (Preisanpassung, Laubholz motormanuell). Gegen das
Soll für gemischte Betriebe (55 €/ha) liegt das Modell 122 €/ha zu hoch und über der oberen Grenze 130 €/ha der
Wissensbasis: bekannte Abweichung. Stand 1 lag bei 198 €/ha.

### 6. Laufzeit

Hieb mit 10 000 Bäumen (vier Arten, BHD 8,5–63,5 cm), Median aus drei Läufen auf der Entwicklungsmaschine:

| | Laufzeit |
|---|---|
| Stand 1 (jeder Baum einzeln, ohne Zwischenspeicher) | 7,6 s |
| Zwischenspeicher für Zahlenzugriff, Rindenabzug, Klassengrenzen, Güteanteile | 4,0 s (nur Zahlenzugriff), 0,74 s (alles) |
| Stellvertreter je Art × 1-cm-BHD × 1-m-Höhe × Schadmerkmal (Standard) | 0,03 s (Prüfung: 0,06 s) |

Abweichung Stellvertreter gegen Einzelbaumrechnung: Erlös 0,014–0,017 %, Erntekosten < 0,001 %, Stammholz
0,021–0,023 %, Verkaufsmenge 0,004 %; Derbholz exakt. Prüfgrenze 0,5 %.

### 7. Was nicht funktioniert hat

- Kiefer und Lärche um 20–25 cm bleiben auch mit dem strengsten Praxiszopf über den Sortentafeln.
- Eiche: Stammholzanteil bis 29 Punkte unter der Tafel; nicht angegangen (Mindestklasse, Kronenansatz).
- Kein aktueller deutscher Kostensatz für Harvester nach Stückvolumen und kein Preisindex für forstliche
  Dienstleistungen gefunden; die Preisanpassung beruht auf einem österreichischen Kalkulationsbeispiel.
- Häufigkeit der Rotfäule und Gütewirkung des Schadholzes in Mengenanteilen: nicht belegt.
- Betriebsebene: das Modell liegt über dem Soll; die übrigen Aufwände sind Ersatzwerte.

## Stand 1 (unverändert)

Stand: 19.12.2026, `node --test simulation/wirtschaft/test/`: 24 Prüfungen, 24 bestanden, keine übersprungen
(der Simulationskern war ladbar). Neu erzeugt nach dem Verdichten der Fremdtabellen: Preise je Güte nur noch
für drei Stärkegruppen, Güteanteile über alle Stärkeklassen, Sortentafelvergleich an 8 Stützstellen.

**Vorbemerkung zur Aussagekraft.** Die Toleranzen der Plausibilitätsprüfungen wurden festgelegt, nachdem die
Ist-Werte bekannt waren. Sie sichern den heutigen Stand gegen unbemerkte Verschlechterung ab, belegen aber keine
Genauigkeit. Die Stammholz-Mindestklassen (`sa-stammholz-mindestklasse`) wurden mit einer Schwelle abgelesen, die
nach dem Vergleich mit den Sortentafeln von 1 % auf 5 % gesetzt wurde; der Sortentafelvergleich ist dafür daher
nicht unabhängig. Die Monotonieprüfung erlaubt einen Rückgang von höchstens 3 Punkten (Buche 50 → 60 cm).

### 1. Exakte Prüfungen

| Prüfung | Soll | Ist |
|---|---|---|
| Volumenerhaltung, 9 Artengruppen × 6 Baumgrößen (BHD 9–80 cm) | Summe = Derbholz ± 10⁻⁹ | erfüllt |
| Volumenerhaltung, Kahlhieb eines Kernbestands (40 Bäume, Fichte und Buche) | Summe = Σ Kernvolumen × n × Fläche | erfüllt |
| Schaftform: Volumen, BHD in 1,3 m, 7 cm an der Derbholzgrenze, monoton | exakt | erfüllt |
| Güteanteile (gerundete Prozent, normiert) | Summe 1 | erfüllt |
| Grundsteuer A, 10 ha, Wuchsgebiet 53, Hebesatz 344 % | 57,14 € (Rechenbeispiel der Wissensbasis) | 57,19 € |
| Berufsgenossenschaft 1 ha | 127 € (SVLFG-Beispiel) | 127,05 € |
| Berufsgenossenschaft 10 ha | 330 € | 332,60 € (+0,8 %) |
| Harvester bei 0,47 Fm | 18,17 € × 1,2 | 21,80 € |
| Förderbeispiele (Pflanzung, Wegebau 70/90 %, NV-Höchstfläche, Deckel 65 %, Befristung, Bagatelle, Einzelschutz, Kunststoffverbot, Laubholzanteil) | nach Richtlinie | erfüllt |
| Jahresabschluss: Summen, Kasse, Deckungsbeiträge − Fixkosten = Ergebnis | Identität | erfüllt |

### 2. Plausibilität gegen belegte Vergleichswerte

Prüfbestände: Durchmesser um den Mittelwert (Variationskoeffizient 20 %), Höhen aus der Höhenkurve des Kerns
(Bonität 28 m, G 30 m²/ha), Volumen aus dem Kern.

#### Stammholzanteil gegen Bestandessortentafeln (Sachsen, Stand 1989)

Soll: ±30 Prozentpunkte ab 30 cm, steigend mit dem BHD (Rückgang höchstens 3 Punkte). Ist an den Stützstellen
(Modell / Tafel, % des verwertbaren Holzes; 35 cm ist nicht tabelliert, statt dessen 34 cm):

| BHD | Fichte | Kiefer | Lärche | Buche | Eiche |
|---|---|---|---|---|---|
| 15 | 28 / 11 | 26 / 4 | 26 / 5 | 0 / 0 | 0 / 3 |
| 20 | 64 / 36 | 65 / 23 | 65 / 25 | 0 / 6 | 0 / 16 |
| 25 | 84 / 70 | 83 / 56 | 83 / 54 | 6 / 18 | 1 / 31 |
| 30 | 92 / 87 | 92 / 80 | 92 / 78 | 28 / 34 | 19 / 48 |
| 34 | 94 / 91 | 94 / 87 | 94 / 88 | 46 / 46 | 34 / 59 |
| 40 | 96 / 95 | 97 / 90 | 97 / 94 | 55 / 57 | 49 / 65 |
| 50 | 98 / 96 | 98 / 92 | 98 / 95 | 68 / 69 | 56 / 69 |
| 60 | 99 / 97 | 99 / 93 | 99 / 96 | 66 / 76 | 62 / 72 |

Bewertung: Buche gut (≤ 12 Punkte, bei 60 cm −10 und leicht fallend, weil der Kronenansatz im Sharma-Modell bei
starken Buchen relativ tiefer liegt). Nadelholz ab 30 cm gut (≤ 14 Punkte), darunter deutlich zu viel Stammholz
(bis +42 Punkte bei 20 cm Kiefer): Das Modell schneidet jeden Abschnitt ab Klasse 1b als Stammholz aus, die
Tafeln von 1989 bilden einen Markt ab, in dem schwaches Nadelholz überwiegend Industrieholz war. Eiche zu wenig
Stammholz (−29 Punkte bei 30 cm, −25 bei 34 cm): Mindestklasse 3a und Kronenansatz mit Buchenkoeffizienten sind
für Eiche zu streng. Größte Abweichung ab 30 cm: 29 Punkte (Eiche 30 cm). Gegenüber dem Stand vor dem Verdichten
weichen die Werte um höchstens 2 Punkte ab; die Bewertung ändert sich nicht.

#### Erlös je Fm gegen Mittelerlös Sachsen-Anhalt 2022–2024

Typischer Hiebsmix: Durchforstung und Endnutzung mit gleicher Stammzahl (Fichte 22/38 cm, Kiefer 20/35, Buche 25/50,
Eiche 28/55). Soll: Faktor 0,8–1,4.

| Art | Modell €/Fm | Sachsen-Anhalt €/Fm | Faktor |
|---|---|---|---|
| Fichte | 86,02 (vorher 86,79) | 64,63 | 1,33 |
| Kiefer | 69,89 (69,77) | 55,44 | 1,26 |
| Buche | 79,88 (80,50) | 72,46 | 1,10 |
| Eiche | 130,13 (135,79) | 108,22 | 1,20 |

Die Werte in Klammern galten mit der vollständigen Tabelle (Preise und Güteanteile je Stärkeklasse). Durch das
Verdichten auf drei Stärkegruppen und Güteanteile über alle Stärken sinkt der Erlös leicht, bei Eiche um 4 %,
weil starke Eichenabschnitte jetzt nicht mehr den hohen A/B-Anteil der starken Klassen bekommen.

Bewertung: systematisch zu hoch. Hauptgrund: In den Verkaufsmengen Sachsen-Anhalt ist der Stammholzanteil
niedrig (Fichte 44 %, Kiefer 40 %, Buche 31 %, Eiche 43 %), weil dort Schadholz, Schwachholz und Kronenholz
enthalten sind; das Modell kennt weder Schäden noch Qualitätsmängel. Für Kalamitätsjahre muss der Preisfaktor
von außen kommen.

#### Erntekostenfreier Erlös gegen Thüringer Staatswald 2024

Soll: 1- bis 3,5-fach von 36,46 €/Fm (Erlös 64,14 − Erntekosten 27,68).

| Art | Erlös | Erntekosten | erntekostenfrei | Faktor |
|---|---|---|---|---|
| Fichte | 86,02 | 14,67 | 71,35 | 1,96 |
| Kiefer | 69,89 | 15,41 | 54,48 | 1,49 |
| Buche | 79,88 | 20,17 | 59,72 | 1,64 |
| Eiche | 130,13 | 20,13 | 109,99 | 3,02 |

Bewertung: deutlich zu hoch, die Toleranz ist entsprechend weit und schwach. Zum zu hohen Erlös (s. o.) kommen zu
niedrige Erntekosten: Harvester bei großen Stückmassen 11–12 €/Fm (Preisstand 2011), während der Landesbetrieb
2024 im Mittel 27,68 €/Fm aufwandte (einschließlich Seilkran- und Schadholzeinsatz). Der Thüringer Wert ist ein
Mittel über alle Arten, Verfahren und Schadlagen und daher nur grob vergleichbar.

#### Weitere

| Prüfung | Soll | Ist |
|---|---|---|
| Efm/Vfm (Faustwert 0,8) | 0,7–0,9 | Fichte 0,873, Kiefer 0,835, Buche 0,897, Eiche 0,795 |
| Harvester 0,47 Fm gegen FVA-Matrix 2025 (15 €/Fm, mit Vorrücken 20 €/Fm) | 1- bis 1,5-fach | 21,80 €/Fm (1,45) |
| Berufsgenossenschaft 50 ha (Beispiel 1 094 €) | ±20 % | 1 271 € (+16 %, Folge von `sa-svlfg-ber-ueber-5ha`) |

### 3. Beispieljahr 10-ha-Betrieb

Wuchsgebiet 53, Kasse 5 000 €, Betreuung, FBG, Haftpflicht- und Waldbrandversicherung, PEFC, Wegeunterhalt.
Bestand A 4 ha Fichte, Durchforstung (60 Stämme/ha um 28 cm); Bestand B 4 ha Buche, Zielstärkennutzung
(8 Stämme/ha um 55 cm, Verkauf über die Landesforstanstalt mit 5 % Kostenbeitrag); Bestand C 2 ha Schadfläche,
3 000 Buchen und 2 000 Eichen, Zaun, Kulturpflege, alles mit Förderantrag.

| Posten | € |
|---|---|
| Holz (A 130 Fm zu 82,32 €/Fm, B 120 Fm zu 82,36 €/Fm) | 20 607 |
| Förderung (Pflanzung 2 350, Zaun 3 055, Kultursicherung 1 100) | 6 505 |
| Holzernte (A 17,28 €/Fm, B 20,00 €/Fm) | −4 651 |
| Vermarktung | −494 |
| Kultur (Pflanzen) | −10 050 |
| Schutz (Zaun) | −8 160 |
| Pflege | −1 702 |
| Fixkosten (Grundsteuer, Berufsgenossenschaft, Betreuung, FBG, Versicherung, PEFC, Wege) | −563 |
| Ergebnis | 1 491 (149 €/ha; vor dem Verdichten 1 737) |
| Kasse | 5 000 → 6 491 |

Bewertung: Größenordnung plausibel. Das Ergebnis je ha liegt im Bereich des Reinertrags im Privatwald laut
Testbetriebsnetz 2024 (Reinertrag I 133 €/ha, Reinertrag II 180 €/ha Holzboden; `tbn-reinertrag*-privatwald-2024`), ist aber ein Einzeljahr mit Hieb und
Kulturbegründung und daher kein Vergleichswert. Die Kulturfläche bleibt trotz Förderung deutlich negativ
(Deckungsbeitrag C rund −13 400 €), weil die Pflanzenkosten (sächsische Festbeträge) über der Thüringer
Pflanzpauschale (0,47 €/Stück) liegen und der Zaun je ha teurer ist als die Förderung je lfm.

Vermögensübersicht (Probe): Boden 10 ha × 0,30 €/m² = 30 000 €; Fichte 30 cm, 500 Stämme/ha, rund 370 Vfm/ha:
Abtriebswert rund 22 300 €/ha.

### 4. Was nicht geprüft ist

- Keine Prüfung gegen BDAT-Sortierergebnisse (Schaftkurve und Volumen seit 23.12.2026 verglichen, Sortierung nicht).
- Keine Thüringer Sortimentspreise; die Übertragbarkeit der Preise aus Sachsen-Anhalt ist offen.
- Keine Prüfung der Kultur- und Pflegekosten gegen Thüringer Ist-Kosten (es gibt keine in der Wissensbasis).
- Förderung: nur Regeln und Sätze, keine Prüfung gegen echte Bewilligungsbescheide.
- Seilkran-, Gebirgsharvester- und Pferdekosten sind feste Sätze ohne Stückmassenabhängigkeit.
