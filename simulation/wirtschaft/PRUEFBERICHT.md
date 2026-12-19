# Prüfbericht Wirtschaftsmodul

Stand: 19.12.2026, `node --test simulation/wirtschaft/test/`: 24 Prüfungen, 24 bestanden, keine übersprungen
(der Simulationskern war ladbar). Neu erzeugt nach dem Verdichten der Fremdtabellen: Preise je Güte nur noch
für drei Stärkegruppen, Güteanteile über alle Stärkeklassen, Sortentafelvergleich an 8 Stützstellen.

**Vorbemerkung zur Aussagekraft.** Die Toleranzen der Plausibilitätsprüfungen wurden festgelegt, nachdem die
Ist-Werte bekannt waren. Sie sichern den heutigen Stand gegen unbemerkte Verschlechterung ab, belegen aber keine
Genauigkeit. Die Stammholz-Mindestklassen (`sa-stammholz-mindestklasse`) wurden mit einer Schwelle abgelesen, die
nach dem Vergleich mit den Sortentafeln von 1 % auf 5 % gesetzt wurde; der Sortentafelvergleich ist dafür daher
nicht unabhängig. Die Monotonieprüfung erlaubt einen Rückgang von höchstens 3 Punkten (Buche 50 → 60 cm).

## 1. Exakte Prüfungen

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

## 2. Plausibilität gegen belegte Vergleichswerte

Prüfbestände: Durchmesser um den Mittelwert (Variationskoeffizient 20 %), Höhen aus der Höhenkurve des Kerns
(Bonität 28 m, G 30 m²/ha), Volumen aus dem Kern.

### Stammholzanteil gegen Bestandessortentafeln (Sachsen, Stand 1989)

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

### Erlös je Fm gegen Mittelerlös Sachsen-Anhalt 2022–2024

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

### Erntekostenfreier Erlös gegen Thüringer Staatswald 2024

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

### Weitere

| Prüfung | Soll | Ist |
|---|---|---|
| Efm/Vfm (Faustwert 0,8) | 0,7–0,9 | Fichte 0,873, Kiefer 0,835, Buche 0,897, Eiche 0,795 |
| Harvester 0,47 Fm gegen FVA-Matrix 2025 (15 €/Fm, mit Vorrücken 20 €/Fm) | 1- bis 1,5-fach | 21,80 €/Fm (1,45) |
| Berufsgenossenschaft 50 ha (Beispiel 1 094 €) | ±20 % | 1 271 € (+16 %, Folge von `sa-svlfg-ber-ueber-5ha`) |

## 3. Beispieljahr 10-ha-Betrieb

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

## 4. Was nicht geprüft ist

- Keine Prüfung gegen BDAT-Sortierergebnisse (kein Fortran-Übersetzer verfügbar, BDAT nicht portiert).
- Keine Thüringer Sortimentspreise; die Übertragbarkeit der Preise aus Sachsen-Anhalt ist offen.
- Keine Prüfung der Kultur- und Pflegekosten gegen Thüringer Ist-Kosten (es gibt keine in der Wissensbasis).
- Förderung: nur Regeln und Sätze, keine Prüfung gegen echte Bewilligungsbescheide.
- Seilkran-, Gebirgsharvester- und Pferdekosten sind feste Sätze ohne Stückmassenabhängigkeit.
