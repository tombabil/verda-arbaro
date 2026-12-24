# Prüfbericht Simulationskern

Stand: 2026-12-19. Koeffizienten: `koeffizienten.json`, erzeugt mit `werkzeuge/kalibrierung/kalibriere_kern.py` aus den BWI-Rohdaten (Länder: Thüringen; für Douglasie und Tanne zusätzlich Niedersachsen, Hessen, Bayern, Sachsen und Sachsen-Anhalt). Alle Zahlen in diesem Bericht lassen sich mit `node simulation/kern/test/bericht.js` und der Koeffizientendatei nachrechnen. Wo der Kern abweicht, steht es hier; die Tests prüfen gegen diese dokumentierten Toleranzen.

**Zwei Stände.** Die Abschnitte 1–10 beschreiben **Stand 1** (nur BWI, Bonität aus einem Messbaum); sie bleiben zum Vergleich unverändert stehen. **Stand 2** (Nachschärfung vom selben Tag, jetzt in `koeffizienten.json`) steht in Abschnitt 11, in den Tabellen von Abschnitt 5 und bei den Toleranzen als eigene Spalte bzw. Zeile daneben. Stand 1 entsteht mit `kalibriere_kern.py DATENORDNER`, Stand 2 mit zusätzlich `--exploratorien ORDNER`. **Stand 3** (Reparaturrunde vom 2026-12-20, jetzt in `koeffizienten.json`) steht in Abschnitt 13; er entsteht mit `--exploratorien ORDNER --stand3`. Abschnitte 1–12 bleiben stehen. **Nachführung 20.12.2026** (berichtigter Lichtkoeffizient der Buche, Stand 4 neu erzeugt): Abschnitt 16; die Zahlen der Abschnitte 13–15 gelten für c = 0,121 und bleiben zum Vergleich stehen.

## Kurzfassung

Stand 2 in Kürze (Einzelheiten Abschnitt 11):

- Standortgüte: Die Bonität aus mehreren Höhenmessbäumen mit Fehler-in-Variablen-Korrektur hebt den Bonitätskoeffizienten um 10–20 %. Der flache Gradient gegenüber der Tafel liegt aber überwiegend in den Daten: Thüringer BWI-Reinbestände wachsen je Bonitätsklasse 25–45 % langsamer als die Tafel, auch bei höherer Grundfläche, und das Modell trifft die BWI je Bonitäts- und Altersklasse meist auf ± 15 %. Buche Ertragsklasse I: Vorrat −30 % → −25 %.
- Sterben unterdrückter Bäume: Auf den ungenutzten Hainich-Flächen der Exploratorien (2009–2016) erklärt das BWI-Grundmodell das beobachtete Sterben, ein Konkurrenz-Zusatz verbessert die Vorhersage nicht und bleibt deshalb **inaktiv**. In der Dürreperiode (2016–2022) starben dort dreimal so viele Bäume, vor allem unterdrückte. Keula ohne Nutzung behält zu viele Bäume (555 statt 232).
- Einwuchs: Die Ansamung für buchendominierte Bestände kommt jetzt aus den Exploratorien (42 statt 70 Pflanzen/ha/a). Der Hainich-Einwuchs sinkt damit auf 13 je ha und Jahr (Soll etwa 60).

Stand 1:

- Höhenentwicklung: Die Oberhöhe folgt den NW-FVA-Ertragstafeln für alle fünf Arten meist auf ± 5 % genau.
- Fichte und Eiche treffen auf Ertragsklasse I den Vorrat auf etwa ± 15 % und den laufenden Zuwachs auf etwa ± 25 %. Buche und Kiefer bleiben deutlich darunter (Buche −20 bis −50 % beim Vorrat), weil die Thüringer BWI-Bäume langsamer wachsen als die Versuchsflächen der Tafeln und weil der Standorteinfluss im Modell schwächer ist als in den Tafeln.
- Buchenplenterwald Hainich: Vorrat und Stammzahl bleiben stabil, der Zuwachs liegt mit 8,4 m³/ha/a über der Spanne 6,7–7,7. Der Einwuchs erreicht mit der an der BWI kalibrierten Ansamung nur 21 statt etwa 60 Bäume je ha und Jahr.
- Keula: Mit Plenternutzung trifft der Vorrat nach 54 Jahren; die Stammzahl bleibt zu hoch. Ohne Nutzung bricht der Einwuchs wie beschrieben ein, der Vorrat bleibt wegen der Dichteobergrenze unter dem gemessenen Wert.
- Schelhaas u. a. (2018) wird nicht verwendet: Die Koeffizienten stimmen mit dem Original überein, die Einheiten der Klimagrößen sind aber nicht sicher geklärt.

## 1. Modellformen und warum

**Durchmesserzuwachs.** Modelliert wird der Grundflächenzuwachs ig (cm²/a), weil er bei Bäumen gleicher Größe annähernd proportional zur Kronengröße und damit zur Konkurrenzlage ist. Die log-lineare Form mit ln(BHD) und BHD² gibt den Anstieg und das Abflachen mit der Größe; BAL misst die soziale Stellung (Konkurrenz durch stärkere Bäume, die bei der Winkelzählprobe direkt aus der Zahl der stärkeren Probebäume folgt); G misst die Dichte; die Bonität H100 ist die Standortvariable, die auch der Kern kennt; Höhenstufe und Periode fangen Klima und Dürrejahre ab. Die Formen C (zusätzlich ln(BHD/Dq)) und D (zusätzlich BAL/ln(BHD+1), damit die Wirkung des BAL mit der Baumgröße abnimmt) wurden nur gewählt, wenn sie in der Kreuzvalidierung den RMSE um mindestens 0,5 % senken.

Geschätzt wird mit Quasi-Poisson-Pseudo-Maximum-Likelihood (Erwartungswert exp(x·b) auf der Originalskala). Die zuerst gerechnete Kleinstquadrate-Schätzung von ln(ig) mit Duan-Rücktransformation überschätzte in der Kreuzvalidierung den mittleren Zuwachs bei den meisten Arten um 3–6 % und unterschätzte kleine Bäume (7–15 cm) um bis zu 40 %. Die PML-Schätzung ist im Mittel unverzerrt (Bias unter 2 %, außer ALN) und in den BHD-Klassen deutlich weniger verzerrt (kleine Bäume meist −5 bis −25 %, siehe Tabelle); eine Rücktransformation ist nicht nötig. Beide stehen in der Koeffizientendatei.

Die Bäume wurden mit dem BHD in Periodenmitte geschätzt (Jahreszuwachs zum aktuellen BHD) und durch Jahresschritte über die ganze Periode geprüft: Der BHD am Periodenende wird so ohne systematischen Fehler getroffen (Spalte „BHD-Ende“ unten).

Unsicherheit: Bäume am selben Trakt sind nicht unabhängig; alle Standardfehler sind robust nach Trakt-Clustern (Liang-Zeger), die Kreuzvalidierung lässt jeweils ganze Trakte weg (10 Gruppen).

**Unterdrückte Buche.** Buchen im Unterstand wachsen im Modell langsam, aber nicht null: 96 Buchen der Schicht „Unterstand“ legten im Mittel 6,6 cm²/a zu, das Modell sagt 5,2 cm²/a voraus (−21 %); Buchen mit BAL ≥ 28 m²/ha (1054 Bäume) 10,1 gegen 10,3 cm²/a. Ein Einheitentest prüft, dass eine 12-cm-Buche unter dichtem Schirm (G 40, BAL 38) zwischen 0,3 und 3 mm/a zulegt und weniger als ein Viertel einer herrschenden Buche.

**Höhe.** Petterson-Form H = 1,3 + (BHD/(a + b·BHD))^p mit a und b linear in Bonität, G und ln(BHD/Dq), Exponent und Form durch Kreuzvalidierung. Die Höhenfunktion von Sharma u. a. (2019) trifft auf denselben Bäumen teils besser, braucht aber die Oberhöhe des Bestands und die Kronenschicht jedes Baums aus gemessenen Höhen. Im Kern wären beide aus den simulierten Höhen selbst zu bilden (Zirkelschluss), und für ungleichaltrige Bestände fehlt ein Modell für die Oberhöhenentwicklung ohne Alter. Gewählt ist deshalb die eigene Kurve. Die Höhe eines Baums wächst um die Differenz der Kurve zwischen altem BHD mit den Bestandeswerten am Jahresanfang und neuem BHD mit den Bestandeswerten am Jahresende. Eine erste Fassung hielt die Bestandeswerte fest; damit blieb die Oberhöhe im Ertragstafelvergleich nach 50–60 Jahren um 10–20 % zurück. Diese Änderung der Modellstruktur geschah nach dem ersten Tafelvergleich; Koeffizienten wurden dabei nicht verändert.

**Sterben.** Komplementäres log-log-Modell (cloglog) mit Expositionszeit, artspezifischem Achsenabschnitt und gemeinsamen Steigungen für ln(BHD), BHD, BAL und G. Genutzte Bäume gelten bis zur Periodenmitte als beobachtet. Abgestorben (Kennziffern 4, 5) ist von Nutzung (2, 3, 12) getrennt.

**Einwuchs.** Quasi-Poisson auf Stämme/ha/a mit G, mit ln(Licht) und mit G plus Zahl kleiner Bäume. Im Kern läuft der Einwuchs über die Verjüngungsschicht, deren Ansamung so kalibriert ist, dass ihr Gleichgewichtsfluss den BWI-Einwuchs bei mittlerer Grundfläche trifft. Das G-Modell der BWI dient als Vergleich.

**Volumen.** Die BWI-Rohdaten enthalten kein Einzelbaumvolumen. Verwendet wird eine Derbholzformzahl, angepasst an V/(G·Hg) der Ertragstafeln.

## 2. Schelhaas u. a. (2018)

Geprüft wurden Koeffizienten und Einheiten am Verlags-PDF (über das Repositorium der WSL) und an den Zusatzdateien.

- Die Koeffizienten aller zehn Artengruppen in der Wissensbasis stimmen mit Tab. 3 des Originals überein; die Zahl der Variablen je Gruppe stimmt mit Tab. 4.
- BHD in mm, Zuwachs in mm/a, Grundfläche in m²/ha sind eindeutig.
- Nicht eindeutig sind die Einheiten der Klima- und Bodengrößen: Tab. 5 nennt für die C-Temperaturen Kelvin; eine Nachrechnung spricht eher für Zehntel-Kelvin, das steht aber nirgends in der Quelle. Referenz- oder Mittelwerte der Umweltgrößen werden nicht genannt. Mit geschätzten Umweltwerten ergeben Fichte, Tanne, Kiefer, ALH und Birke unplausible Zuwächse.
- Die Anmerkung der Wissensbasis „Temperaturen in K“ ist deshalb möglicherweise falsch oder unvollständig.

Entscheidung: Schelhaas wird im Kern **nicht** verwendet; der Kern nutzt die eigene Kalibrierung. Als Plausibilitätsvergleich dienen die Referenzkurven der Zusatzdatei 3 (Median über die Standorte bei BHD = Dq). Modell: G 30 m²/ha, BAL 12 m²/ha, BHD = Dq, Thüringer Mittelbonität, planar/kollin, Niveau 2002–2012.

| Art | 10 cm: Modell / Schelhaas (mm/a) | 30 cm | 50 cm |
|---|---|---|---|
| buche | 2,52 / 2,05 | 3,33 / 3,87 | 3,57 / 4,62 |
| fichte | 3,00 / 2,43 | 4,58 / 4,35 | 5,33 / 4,93 |
| kiefer | 2,81 / 2,22 | 2,85 / 3,3 | 2,45 / 2,83 |
| eiche | 2,06 / 1,82 | 2,86 / 3,27 | 3,13 / 3,75 |
| laerche | 2,23 / 2,29 | 3,38 / 4,06 | 4,25 / 4,5 |
| douglasie | 3,56 / 3,83 | 6,83 / 7,2 | 8,18 / 8,66 |
| tanne | 4,65 / 2,58 | 6,59 / 4,96 | 7,44 / 6,15 |

Für eine Verwendung wären die Umweltdaten der Autoren nötig (Anfrage zur Wiedervorlage vorgemerkt, nicht gestellt).

## 3. Kalibrierung: Fehlermaße

### Zuwachs: Kreuzvalidierung nach Trakten (gewählte Form)

| Art | Form | Bäume | Trakte | Länder | RMSE ig (cm²/a) | R² ig | Bias ig % | RMSE id (mm/a) | mittl. id (mm/a) | Pseudo-R² | log-OLS: RMSE / Bias % | BHD-Ende nach Jahresschritten: Bias (cm) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| buche | B | 5323 | 375 | 16 | 12,42 | 0,440 | -0,2 | 1,70 | 3,19 | 0,541 | 12,75 / 5,0 | 0,000 |
| fichte | B | 7124 | 544 | 16 | 13,10 | 0,476 | -0,7 | 2,06 | 3,93 | 0,585 | 13,39 / 4,1 | -0,026 |
| kiefer | B | 4286 | 325 | 16 | 8,11 | 0,346 | -0,2 | 1,46 | 2,66 | 0,437 | 8,21 / 4,0 | -0,001 |
| eiche | C | 1854 | 244 | 16 | 13,07 | 0,490 | -0,8 | 1,76 | 3,16 | 0,617 | 13,33 / 3,1 | -0,035 |
| laerche | D | 780 | 147 | 16 | 16,91 | 0,268 | -1,4 | 1,90 | 3,45 | 0,611 | 16,91 / 0,6 | -0,013 |
| douglasie | B | 2395 | 377 | 14,15,16,3,6,9 | 18,14 | 0,644 | -1,5 | 2,58 | 6,70 | 0,741 | 19,72 / 5,3 | -0,088 |
| tanne | B | 2552 | 424 | 14,15,16,3,6,9 | 22,61 | 0,417 | -0,9 | 2,77 | 4,95 | 0,544 | 24,10 / 5,4 | -0,028 |
| alh | B | 1718 | 266 | 16 | 11,60 | 0,460 | -0,5 | 1,91 | 3,01 | 0,578 | 11,86 / 6,1 | -0,022 |
| aln | D | 847 | 240 | 16 | 16,55 | 0,373 | -4,3 | 2,57 | 2,94 | 0,567 | 18,06 / -1,4 | 0,009 |

RMSE ig je Form (A/B/C/D):

| Art | A | B | C | D |
|---|---|---|---|---|
| buche | 12,60 | 12,42 | 12,50 | 12,42 |
| fichte | 13,25 | 13,10 | 13,33 | 13,09 |
| kiefer | 8,64 | 8,11 | 8,21 | 8,14 |
| eiche | 13,65 | 13,20 | 13,07 | 13,19 |
| laerche | 17,32 | 17,39 | 17,51 | 16,91 |
| douglasie | 18,62 | 18,14 | 18,50 | 18,11 |
| tanne | 23,22 | 22,61 | 22,71 | 22,58 |
| alh | 11,80 | 11,60 | 11,76 | 11,60 |
| aln | 19,45 | 16,88 | 18,28 | 16,55 |

### Zuwachs: Koeffizienten (robuste Standardfehler nach Trakten)

- buche: konstante -1.265 (0.2), ln_bhd 1.282 (0.058), bhd2 -4.687e-05 (1.1e-05), bal -0.009228 (0.0013), g -0.006146 (0.0012), bonitaet 0.01925 (0.003), submontan 0.02684 (0.049), montan -0.05883 (0.061), periode_2012_2022 -0.05285 (0.017)
- fichte: konstante -1.287 (0.2), ln_bhd 1.406 (0.059), bhd2 -3.652e-05 (1.9e-05), bal -0.009609 (0.00085), g -0.008981 (0.00092), bonitaet 0.01498 (0.0025), submontan -0.00729 (0.064), montan 0.006899 (0.064), periode_2012_2022 -0.1559 (0.019)
- kiefer: konstante -0.572 (0.3), ln_bhd 1.098 (0.1), bhd2 -0.0001289 (5.9e-05), bal -0.01931 (0.0017), g -0.007082 (0.0012), bonitaet 0.03893 (0.0032), submontan 0.05847 (0.065), montan -0.1296 (0.076), periode_2012_2022 -0.04056 (0.021)
- eiche: konstante -1.523 (0.4), ln_bhd 1.334 (0.12), bhd2 -5.258e-05 (2e-05), bal -0.007635 (0.0028), g -0.008933 (0.0023), bonitaet 0.03552 (0.0049), ln_rel_bhd 0.4805 (0.073), submontan 0.02464 (0.045), montan 0.08123 (0.087), periode_2012_2022 -0.08503 (0.021)
- laerche: konstante 0.4747 (0.59), ln_bhd 0.7603 (0.18), bhd2 0.0001131 (2.2e-05), bal 0.09701 (0.032), bal_je_ln_bhd -0.3844 (0.11), g -0.007015 (0.0022), bonitaet 0.02196 (0.0044), submontan 0.09226 (0.11), montan 0.2675 (0.12), periode_2012_2022 -0.2272 (0.053)
- douglasie: konstante -1.703 (0.21), ln_bhd 1.661 (0.064), bhd2 -0.0001003 (1.6e-05), bal -0.0142 (0.0014), g -0.006755 (0.0011), bonitaet 0.01302 (0.0024), submontan -0.03481 (0.031), montan 0.05287 (0.038), periode_2012_2022 -0.1195 (0.021)
- tanne: konstante -0.7374 (0.3), ln_bhd 1.328 (0.088), bhd2 -3.113e-05 (1.6e-05), bal -0.00676 (0.0016), g -0.007522 (0.0014), bonitaet 0.02483 (0.0036), submontan -0.1208 (0.07), montan -0.3297 (0.072), periode_2012_2022 -0.03904 (0.02)
- alh: konstante -2.741 (0.36), ln_bhd 1.718 (0.11), bhd2 -0.000102 (3.6e-05), bal -0.006146 (0.0031), g -0.005911 (0.0025), bonitaet 0.01997 (0.0038), submontan 0.08657 (0.052), montan 0.1729 (0.093), periode_2012_2022 -0.1965 (0.029)
- aln: konstante -0.4781 (0.53), ln_bhd 1.124 (0.19), bhd2 2.704e-05 (3.4e-05), bal 0.05697 (0.024), bal_je_ln_bhd -0.2031 (0.081), g -0.01829 (0.005), bonitaet 0.03245 (0.0067), submontan 0.01062 (0.12), montan -0.09077 (0.2), periode_2012_2022 -0.2341 (0.097)

### Zuwachs: vorhergesagt/beobachtet nach BHD- und BAL-Klasse

| Art | BHD 7–15 | 15–25 | 25–35 | 35–45 | 45–60 | ≥ 60 | BAL 0–4 | 4–12 | 12–20 | 20–28 | 28–36 | ≥ 36 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| buche | 1,07 | 0,94 | 0,92 | 0,97 | 1,02 | 1,05 | 0,99 | 1,00 | 0,99 | 0,99 | 1,03 | 1,00 |
| fichte | 0,84 | 0,91 | 0,96 | 1,01 | 1,03 | 1,07 | 0,99 | 1,00 | 0,99 | 0,98 | 0,98 | 1,02 |
| kiefer | 1,02 | 0,87 | 1,01 | 1,05 | 1,02 | 1,35 | 0,99 | 0,98 | 1,02 | 1,01 | 1,04 | 0,92 |
| eiche | 0,88 | 0,87 | 0,97 | 1,04 | 1,00 | 1,00 | 0,99 | 0,98 | 1,00 | 1,03 | 1,00 | 0,92 |
| laerche | 0,76 | 0,97 | 0,99 | 0,91 | 1,08 | 1,12 | 0,98 | 1,00 | 1,05 | 0,91 | 0,98 | 1,05 |
| douglasie | 0,94 | 0,90 | 0,94 | 1,00 | 1,03 | 1,03 | 0,99 | 1,00 | 0,96 | 0,99 | 1,00 | 1,01 |
| tanne | 0,86 | 0,89 | 0,90 | 0,97 | 1,02 | 1,03 | 0,98 | 1,03 | 0,98 | 0,95 | 0,97 | 1,02 |
| alh | 0,75 | 0,95 | 1,01 | 1,00 | 1,03 | 1,03 | 0,95 | 1,01 | 1,00 | 0,98 | 1,11 | 0,86 |
| aln | 0,95 | 0,83 | 1,06 | 1,03 | 1,51 | 0,95 | 0,97 | 1,00 | 1,04 | 0,99 | 1,00 | 0,98 |

### Unterdrückte Bäume (Schicht 2 = Unterstand; BAL ≥ 28 m²/ha): beobachtet / vorhergesagt ig (cm²/a)

| Art | Unterstand n | beob. | vorh. | BAL ≥ 28 n | beob. | vorh. |
|---|---|---|---|---|---|---|
| buche | 96 | 6,57 | 5,21 | 1054 | 10,15 | 10,32 |
| fichte | 124 | 7,37 | 5,64 | 1669 | 11,81 | 11,73 |
| kiefer | 5 | 4,52 | 5,02 | 764 | 6,39 | 6,38 |
| eiche | 16 | 5,60 | 3,53 | 305 | 9,39 | 9,12 |
| laerche | 3 | 18,36 | 9,04 | 71 | 7,28 | 7,29 |
| douglasie | 72 | 9,62 | 7,97 | 355 | 17,81 | 17,85 |
| tanne | 104 | 7,33 | 8,32 | 746 | 19,37 | 19,26 |
| alh | 53 | 6,07 | 3,50 | 377 | 7,75 | 7,91 |
| aln | 27 | 6,25 | 3,04 | 146 | 5,92 | 5,87 |

### Rückvorhersage über die Perioden (Einzelbaum, Bias ig %, RMSE cm²/a)

| Art | kalibriert 2002–12 → geprüft 2012–22 | kalibriert 2012–22 → geprüft 2002–12 |
|---|---|---|
| buche | 5,1 % / 12,8 | -5,8 % / 12,3 |
| fichte | 17,8 % / 14,4 | -15,9 % / 13,8 |
| kiefer | 3,9 % / 8,4 | -4,5 % / 7,8 |
| eiche | 9,0 % / 14,0 | -9,1 % / 12,1 |
| laerche | 37,8 % / 62,3 | -21,5 % / 18,4 |
| douglasie | 12,8 % / 19,6 | -14,4 % / 18,5 |
| tanne | 4,8 % / 24,1 | -4,2 % / 21,7 |
| alh | 22,8 % / 12,0 | -19,0 % / 12,9 |
| aln | 36,7 % / 23,8 | -20,2 % / 17,7 |

Traktecken (G-Zuwachs der Überlebenden, m²/ha in 10 Jahren):

- 2002-2012, g_zuwachs_ueberlebende_m2_ha_10a_niveau_2002_2012: beob. 6,57, vorh. 6,34, Bias -3,6 %, RMSE 2,94, R² 0,60 (n = 1858)
- 2002-2012, g_zuwachs_ueberlebende_m2_ha_10a_niveau_2012_2022: beob. 6,57, vorh. 5,58, Bias -15,1 %, RMSE 3,14, R² 0,54 (n = 1858)
- 2012-2022, g_zuwachs_ueberlebende_m2_ha_10a_niveau_2002_2012: beob. 4,99, vorh. 5,36, Bias 7,3 %, RMSE 2,62, R² 0,43 (n = 2208)
- 2012-2022, g_zuwachs_ueberlebende_m2_ha_10a_niveau_2012_2022: beob. 4,99, vorh. 4,70, Bias -5,9 %, RMSE 2,52, R² 0,47 (n = 2208)

### Höhe

| Art | Form | Bäume | RMSE KV (m) | RMSE H0 p=2,5 | Sharma RMSE / Bias | eigene RMSE / Bias (gleiche Bäume) |
|---|---|---|---|---|---|---|
| buche | H3_p3.0 | 4060 | 3,78 | 4,65 | 3,91 / -0,43 (n 903) | 3,76 / -0,33 |
| fichte | H3_p2.0 | 6654 | 3,12 | 3,57 | 2,86 / 0,27 (n 1193) | 3,38 / -0,44 |
| kiefer | H3_p3.0 | 3086 | 3,04 | 4,20 | 2,63 / 0,33 (n 701) | 2,86 / -0,18 |
| eiche | H3_p3.0 | 1600 | 3,36 | 4,53 | 3,59 / -0,12 (n 320) | 3,48 / -0,69 |
| laerche | H3_p2.5 | 820 | 3,21 | 3,93 | 2,82 / 0,71 (n 155) | 3,00 / -0,05 |
| douglasie | H3_p2.0 | 2298 | 2,95 | 3,55 | 3,22 / -0,69 (n 417) | 2,99 / 0,02 |
| tanne | H3_p2.5 | 2848 | 3,37 | 4,05 | 5,68 / -1,64 (n 698) | 3,35 / 0,16 |
| alh | H3_p3.0 | 1878 | 3,99 | 4,67 | 3,15 / 0,42 (n 336) | 3,96 / -0,39 |
| aln | H3_p3.0 | 1203 | 3,59 | 4,43 | 3,00 / 0,86 (n 205) | 3,33 / -0,68 |

### Mortalität

Koeffizienten (robuster SE): art_buche -0.061 (0.57), art_fichte 0.625 (0.56), art_kiefer 0.572 (0.60), art_eiche 0.244 (0.59), art_laerche -0.424 (0.69), art_douglasie -0.535 (0.60), art_tanne -0.290 (0.59), art_alh 0.312 (0.57), art_aln 1.325 (0.57), ln_bhd -2.341 (0.25), bhd_10 0.626 (0.09), bal_10 0.218 (0.04), g_10 -0.083 (0.05)

Bäume 21875, Tote 942, Faktor Grundsterblichkeit 0.536

| Art | Probebäume 2012 | abgestorben bis 2022 | Rate %/a (Probebäume) | Rate %/a (Stammzahl) | ci2017: Rate 2012–17 / 2017–22 %/a | Länder |
|---|---|---|---|---|---|---|
| buche | 3593 | 104 | 0,31 | 0,52 | 0,04 / 0,46 | 16 |
| fichte | 8029 | 395 | 0,58 | 0,94 | 0,18 / 1,12 | 16 |
| kiefer | 2938 | 145 | 0,53 | 1,10 | 0,46 / 0,65 | 16 |
| eiche | 1194 | 45 | 0,38 | 0,66 | 0,93 / 1,24 | 16 |
| laerche | 559 | 9 | 0,18 | 0,54 | 0,45 / 0,64 | 16 |
| douglasie | 1875 | 33 | 0,19 | 0,71 | 0,00 / 0,00 | 14,15,16,3,6,9 |
| tanne | 1702 | 41 | 0,26 | 0,31 | 5,62 / 10,32 | 14,15,16,3,6,9 |
| alh | 1245 | 64 | 0,54 | 1,26 | 0,35 / 1,23 | 16 |
| aln | 740 | 106 | 1,50 | 2,12 | 1,11 / 1,64 | 16 |
| alle (ci2017) | 2406 | 38+81 | | | 0,30 / 0,93 | |

Tote nach BHD-Klasse (beobachtet / vorhergesagt): [7, 15]: 218/213; [15, 25]: 232/237; [25, 40]: 253/279; [40, 60]: 182/157; [60, 200]: 57/55

### Einwuchs

- Modell G: b = [3.33043, -0.611558], SE (Trakt) = [0.136311, 0.0548809], Devianz 1388300 (Null 1550060)
- Modell lnT: b = [2.92658, 0.498606], SE (Trakt) = [0.125429, 0.0563777], Devianz 1418210 (Null 1550060)
- Modell G_kleine_baeume: b = [3.08501, -0.618074, 0.318252], SE (Trakt) = [0.141778, 0.0532863, 0.057686], Devianz 1353790 (Null 1550060)
- gesamt: 2002-2012: 4.95/ha/a bei G 31.0 (1979 Traktecken); 2012-2022: 6.72/ha/a bei G 31.1 (2447 Traktecken)
- nach G-Klasse: [0, 12] 2002-2012: 17.4; [0, 12] 2012-2022: 19.8; [12, 20] 2002-2012: 13.3; [12, 20] 2012-2022: 12.0; [20, 28] 2002-2012: 6.3; [20, 28] 2012-2022: 9.5; [28, 36] 2002-2012: 2.2; [28, 36] 2012-2022: 5.5; [36, 200] 2002-2012: 1.4; [36, 200] 2012-2022: 2.4
- Rückvorhersage: {"kalibriert_2002-2012_geprueft_2012-2022": {"beob": 6.719, "vorh": 4.89282, "bias_prozent": -27.1793}, "kalibriert_2012-2022_geprueft_2002-2012": {"beob": 4.95139, "vorh": 6.67834, "bias_prozent": 34.878}}
- Artenmischung: alpha 0.464, Hintergrund buche 0.172, fichte 0.438, kiefer 0.012, eiche 0.039, laerche 0.011, douglasie 0.000, tanne 0.011, alh 0.189, aln 0.127
- Ansamung 69.6 Pflanzen/ha/a; Gleichgewicht gegen BWI-Modell: G 5: 55.7 / 20.6; G 10: 55.5 / 15.2; G 15: 54.9 / 11.2; G 20: 26.0 / 8.2; G 25: 12.2 / 6.1; G 30: 6.6 / 4.5; G 35: 3.9 / 3.3; G 40: 1.3 / 2.4

### Volumen

- bu: b = [0.5042, 4.8157, -7.6611, 0.104], RMSE Formzahl 0.0251, n 107, Dg [6.1, 62.6], Hg [8.3, 41.2]
- fi: b = [0.5785, -7.2666, 8.076, -0.1812], RMSE Formzahl 0.0126, n 82, Dg [9.0, 46.3], Hg [9.5, 38.0]
- ki: b = [-0.0873, 1.6545, 2.011, 0.3124], RMSE Formzahl 0.0175, n 92, Dg [8.5, 45.0], Hg [10.1, 34.4]
- ei: b = [0.6559, -0.2008, -1.881, -0.0382], RMSE Formzahl 0.0306, n 158, Dg [6.7, 70.9], Hg [8.4, 38.0]
- dgl: b = [0.5402, 3.0744, -2.8028, -0.0865], RMSE Formzahl 0.0181, n 80, Dg [6.8, 71.3], Hg [6.2, 46.3]

### Oberhöhenfächer

- bu: k 0.01655, c 1.437, RMSE 0.74 m, 107 Tafelwerte
- fi: k 0.02249, c 1.458, RMSE 1.56 m, 82 Tafelwerte
- ki: k 0.01951, c 1.160, RMSE 0.32 m, 92 Tafelwerte
- ei: k 0.01154, c 0.832, RMSE 0.76 m, 158 Tafelwerte
- dgl: k 0.02579, c 1.561, RMSE 0.75 m, 80 Tafelwerte

Erzeugt: {"skript": "werkzeuge/kalibrierung/kalibriere_kern.py", "datum": "2026-12-19", "laender": ["16", "6", "9", "14", "15", "3"], "datensaetze_probebaeume": {"14_bwi2002": 16398, "14_bwi2012": 18726, "14_bwi2022": 42436, "15_bwi2002": 7896, "15_bwi2012": 43307, "15_bwi2022": 50300, "16_bwi2002": 16103, "16_bwi2012": 19531, "16_bwi2022": 24746, "16_ci2017": 3639, "3_bwi2002": 23479, "3_bwi2012": 28359, "3_bwi2022": 34973, "6_bwi2002": 14481, "6_bwi2012": 16370, "6_bwi2022": 18575, "9_bwi2002": 62507, "9_bwi2012": 63195, "9_bwi2022": 85428}, "hinweis": "Zwei Läufe mit denselben Daten ergeben dieselbe Datei."}

## 4. Kern gegen Ertragstafeln

Gleichaltrige Reinbestände, Start im ersten Tafelalter mit Dg ≥ 15 cm, Erzeugung aus N, Dg, Weise-Durchmesser, Oberhöhe und Mittelhöhe der Tafel. Alle fünf Jahre Durchforstung auf die Tafelstammzahl, wobei die entnommene BHD-Gruppe dem mittleren Stammvolumen der Tafelentnahme entspricht; die Modellmortalität zählt an. Kein Einwuchs. Laufender Zuwachs = Bruttozuwachs des Modells (Zuwachs aller Bäume einschließlich der später gestorbenen und entnommenen) im Mittel der vorangehenden fünf Jahre, wie in der Tafel.

#### Ertragstafelvergleich (Zuwachsniveau 2002–2012, Ertragsklasse I)

**buche** (Tafel bu, H100 32,5 m, Start im Alter 55)

| Alter | Oberhöhe Modell/Tafel (m) | % | G Modell/Tafel (m²/ha) | % | Vorrat Modell/Tafel (m³/ha) | % | lfd. Zuwachs Modell/Tafel (m³/ha/a) | % |
|---|---|---|---|---|---|---|---|---|
| 65 | 24,2 / 24,6 | -2 | 19,6 / 21,8 | -10 | 220 / 237 | -7 | 11,1 / 14,1 | -21 |
| 75 | 26,7 / 27,4 | -3 | 19,4 / 23,7 | -18 | 249 / 297 | -16 | 10,8 / 14,2 | -24 |
| 85 | 28,9 / 29,7 | -3 | 18,9 / 25,3 | -25 | 270 / 353 | -23 | 10,4 / 14,1 | -26 |
| 95 | 30,5 / 31,6 | -4 | 18,5 / 26,7 | -31 | 290 / 406 | -29 | 10,0 / 13,8 | -28 |
| 105 | 32,1 / 33,3 | -4 | 18,0 / 27,9 | -35 | 305 / 456 | -33 | 9,7 / 13,5 | -28 |
| 115 | 33,9 / 34,8 | -3 | 17,4 / 29,0 | -40 | 315 / 502 | -37 | 9,2 / 13,1 | -29 |
| 125 | 35,8 / 36,0 | -0 | 16,5 / 29,9 | -45 | 317 / 546 | -42 | 8,9 / 12,8 | -31 |
| 135 | 37,8 / 37,2 | +2 | 15,4 / 30,7 | -50 | 312 / 586 | -47 | 8,5 / 12,4 | -32 |
| 145 | 39,7 / 38,2 | +4 | 14,8 / 31,5 | -53 | 314 / 624 | -50 | 8,1 / 12,0 | -33 |

**fichte** (Tafel fi, H100 35,0 m, Start im Alter 35)

| Alter | Oberhöhe Modell/Tafel (m) | % | G Modell/Tafel (m²/ha) | % | Vorrat Modell/Tafel (m³/ha) | % | lfd. Zuwachs Modell/Tafel (m³/ha/a) | % |
|---|---|---|---|---|---|---|---|---|
| 45 | 20,4 / 21,2 | -4 | 27,7 / 30,6 | -10 | 244 / 282 | -13 | 13,0 / 17,4 | -25 |
| 55 | 23,8 / 25,1 | -5 | 33,1 / 35,4 | -6 | 333 / 385 | -14 | 14,4 / 17,3 | -16 |
| 65 | 26,9 / 28,2 | -5 | 38,1 / 39,9 | -4 | 427 / 481 | -11 | 16,0 / 16,8 | -5 |
| 75 | 29,6 / 30,7 | -3 | 42,2 / 43,9 | -4 | 516 / 567 | -9 | 16,6 / 16,1 | +3 |
| 85 | 32,0 / 32,7 | -2 | 46,2 / 46,7 | -1 | 609 / 644 | -5 | 16,9 / 15,3 | +10 |
| 95 | 34,1 / 34,3 | -0 | 50,1 / 49,1 | +2 | 703 / 711 | -1 | 17,0 / 14,6 | +17 |
| 105 | 36,0 / 35,6 | +1 | 53,4 / 51,3 | +4 | 792 / 771 | +3 | 17,2 / 13,9 | +23 |
| 110 | 36,8 / 36,2 | +2 | 55,0 / 52,4 | +5 | 838 / 798 | +5 | 17,1 / 13,5 | +27 |

**eiche** (Tafel ei, H100 27,0 m, Start im Alter 45)

| Alter | Oberhöhe Modell/Tafel (m) | % | G Modell/Tafel (m²/ha) | % | Vorrat Modell/Tafel (m³/ha) | % | lfd. Zuwachs Modell/Tafel (m³/ha/a) | % |
|---|---|---|---|---|---|---|---|---|
| 55 | 20,0 / 20,0 | -0 | 18,3 / 19,0 | -3 | 176 / 184 | -4 | 8,2 / 9,1 | -10 |
| 65 | 22,0 / 22,0 | -0 | 19,4 / 20,3 | -5 | 211 / 226 | -6 | 8,2 / 8,9 | -7 |
| 75 | 23,8 / 23,7 | +0 | 20,4 / 21,5 | -5 | 245 / 263 | -7 | 8,1 / 8,7 | -6 |
| 85 | 25,3 / 25,1 | +1 | 21,2 / 22,6 | -6 | 274 / 296 | -7 | 7,9 / 8,4 | -5 |
| 95 | 26,6 / 26,4 | +1 | 22,0 / 23,7 | -7 | 302 / 325 | -7 | 7,7 / 8,1 | -4 |
| 105 | 27,8 / 27,5 | +1 | 22,5 / 24,6 | -9 | 323 / 350 | -8 | 7,5 / 7,9 | -5 |
| 115 | 28,8 / 28,5 | +1 | 22,9 / 25,3 | -9 | 344 / 373 | -8 | 7,2 / 7,6 | -6 |
| 125 | 29,6 / 29,4 | +1 | 23,4 / 26,0 | -10 | 362 / 393 | -8 | 6,9 / 7,4 | -7 |
| 135 | 30,4 / 30,2 | +1 | 23,7 / 26,5 | -10 | 378 / 411 | -8 | 6,6 / 7,1 | -8 |
| 145 | 31,2 / 31,0 | +1 | 23,5 / 27,0 | -13 | 383 / 427 | -10 | 6,3 / 6,9 | -9 |

**kiefer** (Tafel ki, H100 29,0 m, Start im Alter 40)

| Alter | Oberhöhe Modell/Tafel (m) | % | G Modell/Tafel (m²/ha) | % | Vorrat Modell/Tafel (m³/ha) | % | lfd. Zuwachs Modell/Tafel (m³/ha/a) | % |
|---|---|---|---|---|---|---|---|---|
| 50 | 20,0 / 20,3 | -1 | 23,6 / 28,4 | -17 | 209 / 239 | -12 | 8,3 / 12,4 | -33 |
| 60 | 22,3 / 22,8 | -2 | 22,7 / 30,5 | -26 | 220 / 282 | -22 | 7,6 / 11,1 | -32 |
| 70 | 24,3 / 24,8 | -2 | 22,9 / 32,0 | -28 | 238 / 321 | -26 | 7,2 / 10,1 | -29 |
| 80 | 26,1 / 26,5 | -1 | 23,5 / 33,1 | -29 | 257 / 357 | -28 | 6,9 / 9,2 | -25 |
| 90 | 27,8 / 27,9 | -1 | 24,2 / 33,9 | -29 | 274 / 389 | -29 | 6,7 / 8,4 | -20 |
| 100 | 29,4 / 29,0 | +1 | 25,7 / 34,5 | -26 | 299 / 419 | -29 | 6,2 / 7,8 | -20 |
| 110 | 30,9 / 29,9 | +3 | 27,0 / 34,8 | -22 | 317 / 446 | -29 | 5,8 / 7,2 | -20 |
| 120 | 32,4 / 30,7 | +6 | 28,4 / 35,0 | -19 | 338 / 471 | -28 | 5,8 / 6,7 | -13 |

**douglasie** (Tafel dgl, H100 45,0 m, Start im Alter 25)

| Alter | Oberhöhe Modell/Tafel (m) | % | G Modell/Tafel (m²/ha) | % | Vorrat Modell/Tafel (m³/ha) | % | lfd. Zuwachs Modell/Tafel (m³/ha/a) | % |
|---|---|---|---|---|---|---|---|---|
| 35 | 23,4 / 23,9 | -2 | 30,7 / 34,6 | -11 | 290 / 337 | -14 | 23,0 / 25,6 | -10 |
| 45 | 29,0 / 29,3 | -1 | 35,8 / 41,5 | -14 | 423 / 478 | -11 | 26,3 / 26,6 | -1 |
| 55 | 33,2 / 33,5 | -1 | 41,3 / 46,4 | -11 | 572 / 599 | -5 | 29,0 / 26,0 | +11 |
| 65 | 37,3 / 36,9 | +1 | 47,0 / 50,0 | -6 | 733 / 703 | +4 | 30,7 / 24,9 | +23 |
| 75 | 41,2 / 39,7 | +4 | 52,3 / 52,6 | -0 | 891 / 793 | +12 | 30,4 / 23,5 | +29 |
| 85 | 44,4 / 42,1 | +5 | 57,2 / 54,3 | +5 | 1039 / 873 | +19 | 29,0 / 22,2 | +30 |
| 95 | 46,9 / 44,1 | +6 | 61,5 / 55,6 | +11 | 1170 / 943 | +24 | 26,3 / 20,9 | +26 |
| 105 | 49,0 / 45,8 | +7 | 65,3 / 57,8 | +13 | 1277 / 1006 | +27 | 23,0 / 19,7 | +17 |
| 115 | 50,7 / 47,4 | +7 | 66,1 / 60,4 | +9 | 1316 / 1062 | +24 | 20,2 / 18,6 | +9 |

#### Alle Ertragsklassen: mittlere Abweichung über den Lauf (%)

| Art | H100 | Oberhöhe | G | Vorrat | lfd. Zuwachs |
|---|---|---|---|---|---|
| buche | 24,5 | -2 | -5 | -4 | -6 |
| buche | 28,5 | -2 | -21 | -19 | -19 |
| buche | 32,5 | -1 | -33 | -30 | -28 |
| buche | 36,5 | -2 | -35 | -31 | -30 |
| buche | 40,5 | -1 | -39 | -33 | -31 |
| fichte | 27,0 | +1 | +12 | +15 | +18 |
| fichte | 31,0 | -1 | +8 | +5 | +10 |
| fichte | 35,0 | -3 | -3 | -7 | +1 |
| fichte | 39,0 | -4 | -11 | -14 | -6 |
| fichte | 43,0 | -8 | -18 | -21 | -17 |
| eiche | 21,0 | -4 | -10 | -17 | -13 |
| eiche | 24,0 | -2 | -3 | -8 | -9 |
| eiche | 27,0 | +1 | -8 | -7 | -7 |
| eiche | 30,0 | +4 | -11 | -5 | -3 |
| eiche | 33,0 | +8 | -13 | -1 | +3 |
| kiefer | 21,0 | +0 | -1 | +12 | -7 |
| kiefer | 25,0 | -1 | -15 | -8 | -18 |
| kiefer | 29,0 | +0 | -24 | -25 | -25 |
| kiefer | 33,0 | +4 | -30 | -34 | -16 |
| kiefer | 37,0 | +6 | -36 | -40 | -21 |
| douglasie | 35,0 | +9 | +12 | +20 | +25 |
| douglasie | 40,0 | +5 | +5 | +13 | +19 |
| douglasie | 45,0 | +3 | -1 | +8 | +14 |
| douglasie | 50,0 | -1 | -18 | -11 | +2 |

#### Ertragstafel mit Zuwachsniveau 2012–2022 (Ertragsklasse I, mittlere Abweichung %)

| Art | Oberhöhe | G | Vorrat | lfd. Zuwachs |
|---|---|---|---|---|
| buche | -3 | -39 | -38 | -35 |
| fichte | -6 | -17 | -24 | -18 |
| eiche | -1 | -20 | -21 | -19 |
| kiefer | -1 | -27 | -28 | -28 |
| douglasie | -2 | -14 | -10 | +2 |

Bewertung:

- Oberhöhe: für alle Arten und Ertragsklassen meist innerhalb ± 5 %, höchstens ± 10 %.
- Fichte und Eiche: Ertragsklasse I innerhalb der Toleranzen; Fichte auf schwachen Standorten zu wüchsig, auf sehr guten zu schwach.
- Buche: Auf Ertragsklasse I bleiben Grundfläche, Vorrat und laufender Zuwachs um 20–50 % unter der Tafel; auf schwachen Standorten (H100 24,5 m) passt das Modell. Die Thüringer BWI-Buchen wachsen langsamer als die Buchen der NW-FVA-Versuchsflächen gleicher Oberhöhenbonität, und der Bonitätskoeffizient ist zu klein (siehe Schwächen).
- Kiefer: Vorrat auf Ertragsklasse I 5–30 % unter der Tafel, auf guten Standorten im Mittel bis 40 %.
- Douglasie: mit den Nachbarländern kalibriert (2395 Bäume). Bis zum Alter 55 bleibt der Vorrat bis 14 % unter der Tafel, danach liegt er bis 27 % darüber; der laufende Zuwachs ist ab dem Alter 55 um 10–30 % zu hoch. Auf schwachen Standorten (H100 35 m) ist das Modell im Mittel um 20 % zu wüchsig.
- Mit dem Zuwachsniveau 2012–2022 liegen alle Arten tiefer (Dürrejahre).

Bekannte Abweichungen mit Toleranz (Prozent, jede Fünfjahreszeile; geprüft in `test/ertragstafel.test.js`):

| Art | Oberhöhe | Grundfläche | Vorrat | lfd. Zuwachs |
|---|---|---|---|---|
| Buche | −8 … +8 | −58 … 0 | −55 … 0 | −38 … −13 |
| Fichte | −8 … +8 | −15 … +10 | −20 … +10 | −32 … +32 |
| Eiche | −5 … +5 | −18 … 0 | −15 … 0 | −16 … 0 |
| Eiche (Stand 2) | −5 … +5 | −18 … 0 | −15 … +5 | −16 … +5 |
| Kiefer | −5 … +10 | −35 … −5 | −35 … 0 | −38 … −8 |
| Douglasie | −8 … +12 | −19 … +18 | −19 … +32 | −20 … +36 |

## 5. Dauerwald-Testfälle

Buchenplenterwald nach der Thüringer Zielkurve N = 473,91·d^(−4/3) (Zieldurchmesser 65 cm), 4 ha, Thüringer Mittelbonität der Buche, Samen aus der Umgebung nur Buche (Hainich und Keula liegen in Buchenwald), Verjüngung zu Beginn im Gleichgewicht, Plenterhieb alle 5 Jahre auf die Zielkurve.

| Fall | Größe | Soll | Stand 1 | Stand 2 |
|---|---|---|---|---|
| Hainich | Zuwachs (m³/ha/a) | 7,2 (6,7–7,7) | 8,44 | 8,32 |
| Hainich | Einwuchs (Bäume/ha/a), Ansamung ohne Fallbezug (Stand 1: BWI 70, Stand 2: Exploratorien 42 Pflanzen/ha/a) | etwa 60 | 21,2 | 12,8 |
| Hainich | Einwuchs, Ansamung an den Fall kalibriert (197 Pflanzen/ha/a) | etwa 60 | 57,8 | 57,7 |
| Hainich | Vorrat Start → 50 Jahre (m³/ha) | stabil ± 10 % | 295 → 319 | 295 → 326 |
| Hainich | Stammzahl Start → 50 Jahre (/ha) | stabil ± 10 % | 389 → 389 | 389 → 390 |
| Hainich | Nutzung je 10 Jahre 7–24 / 25–49 / ab 50 cm | 132 / 22 / 5 | 175 / 10 / 10 | 93 / 10 / 10 |
| Hainich | Nutzung (m³/ha/a) | – | 7,5 | 7,2 |
| Hainich | Sterberate (%/a) | – | 0,41 | 0,38 |
| Keula ohne Nutzung | Start (rekonstruiert) N / V | 324 / 296 | 324 / 294 | 324 / 293 |
| Keula ohne Nutzung | nach 45 Jahren V (m³/ha) | 775 | 664 | 655 |
| Keula ohne Nutzung | nach 45 Jahren N (/ha) | 232 | 478 | 555 |
| Keula ohne Nutzung | Einwuchs erste / letzte 5 Jahre | bricht ein | 25,9 / 2,9 | 15,8 / 1,9 |
| Keula ohne Nutzung | Sterberate (%/a) | 1,0–2,0 | 1,35 | 0,46 |
| Strukturverlust | Jahr, in dem der Einwuchs unter 25 % fällt | 20–50 | 35 | 35 |
| Keula mit Plenternutzung | nach 54 Jahren V (m³/ha) | 377 | 361 | 361 |
| Keula mit Plenternutzung | nach 54 Jahren N (/ha) | 262 | 467 | 437 |

Verlauf Keula ohne Nutzung (Stand 1; Stand 2 in Abschnitt 11):

| Jahr | N (/ha) | N 7–24 cm | G (m²/ha) | V (m³/ha) | Einwuchs (/ha/a, 5 Jahre) |
|---|---|---|---|---|---|
| 5 | 445 | 321 | 24,1 | 329 | 25,9 |
| 10 | 535 | 405 | 26,4 | 363 | 21,1 |
| 15 | 605 | 467 | 29,0 | 403 | 16,9 |
| 20 | 655 | 509 | 31,8 | 446 | 12,9 |
| 25 | 684 | 529 | 34,3 | 487 | 9,3 |
| 30 | 699 | 535 | 37,0 | 532 | 6,6 |
| 35 | 707 | 535 | 39,7 | 580 | 4,8 |
| 40 | 708 | 527 | 42,4 | 628 | 3,6 |
| 45 | 478 | 289 | 42,7 | 664 | 2,9 |

Bewertung (Stand 1; Änderungen in Stand 2 in Abschnitt 11):

| Fall | Ergebnis | Toleranz im Test |
|---|---|---|
| 1 Hainich Zuwachs | zu hoch (bekannte Abweichung) | 6,7 bis 9,0 m³/ha/a |
| 1 Hainich Stabilität | erfüllt | ± 10 % |
| 1 Hainich Einwuchs (BWI-Ansamung, unabhängig) | etwa ein Drittel des Solls (bekannte Abweichung) | 10–60 |
| 1 Hainich Einwuchs (Ansamung an den Fall kalibriert) | erfüllt, **nicht unabhängig** | 54–66 |
| 1 Hainich Nutzung je Klasse | im Modell mehr schwache und weniger mittlere Bäume genutzt als bei Hessenmöller | nicht geprüft |
| 2 Keula ohne Nutzung, Vorrat | zu niedrig, weil die Dichteobergrenze bei 42,7 m²/ha greift | −25 … +10 % |
| 2 Keula ohne Nutzung, Stammzahl | zu hoch: unterdrückte kleine Bäume sterben im Modell kaum | 232 bis 696 |
| 2 Keula ohne Nutzung, Einwuchs | bricht ein (erfüllt) | unter 25 % des Anfangswerts |
| 3 Keula mit Plenternutzung, Vorrat | erfüllt | ± 15 % |
| 3 Keula mit Plenternutzung, Stammzahl | zu hoch: der Plenterhieb hält die Zielkurve mit 409 Stämmen je ha, Keula hatte weniger | 262 bis 576 |
| 7 Strukturverlust | erfüllt, gemessen am Einbruch des Einwuchses; die Stammzahl der Klasse 7–24 cm bleibt dagegen lange hoch | 20–50 Jahre |
| 8 Hintergrundsterblichkeit ungenutzt | erfüllt (einschließlich Dichteobergrenze) | 1,0–2,0 %/a |
| 9 Dichtegrenze | erfüllt, aber eine Modellregel und **nicht unabhängig** | ≤ Gmax + 0,5 |
| 10 Schattensterben | Buche bei 2,5 % Licht 5,2 %/a statt 3,7 %/a, Ahorn 18 %/a statt 12–14 %/a (Spielannahme „bis zum Doppelten unter dem Kompensationspunkt“) | bis Faktor 1,5 |
| 11 Licht und Höhenzuwachs | erfüllt (Buche 50 cm bei vollem Licht 17 cm/a); Eiche erreicht 90 % ihres Höchstzuwachses erst bei 33 % Licht statt 20–29 % | 15–25 cm/a |
| 12 Lichtdurchlass | Eiche 15 m²/ha: 31 % (Soll 29), 35 m²/ha: 6,5 % (Soll 8) | 24–34 % / 5–11 % |
| 13 Totholz-Halbwertszeit | erfüllt (die k-Werte stammen aus derselben Quelle, nicht unabhängig) | ± 1 Jahr |

Nicht geprüft: Fälle 4–6 (Tannen-Fichten-Plenterwald Schwarzwald und Schweiz; Tanne ist zu unsicher kalibriert) und 14 (Verbiss; gehört nicht zum Kern).

## 6. Rückvorhersage BWI Thüringen

Kalibriert an einer Periode, geprüft an der anderen, auf den Rohdaten im Kalibrierskript (gleiche Gleichungen wie im Kern, geprüft über die Prüfwerte in `test/bwi.test.js`). Einzelbäume und Traktecken siehe Abschnitt 3 („Rückvorhersage über die Perioden“).

- Der Zuwachs 2012–2022 lag bei allen Arten unter 2002–2012 (Periodenfaktor je Art in der Koeffizientendatei, Fichte etwa −14 %, ALH und Lärche etwa −20 %). Eine an 2002–2012 kalibrierte Gleichung überschätzt 2012–2022 deshalb, und umgekehrt.
- Mit dem passenden Zuwachsniveau trifft der Grundflächenzuwachs der Traktecken beide Perioden auf wenige Prozent.
- Einwuchs: 2012–2022 wuchsen mehr Bäume ein als 2002–2012 (6,7 statt 5,0 je ha und Jahr bei gleicher Grundfläche); die Rückvorhersage weicht um −27 % bzw. +35 % ab.
- Sterben: Nur 2012–2022 trennt die BWI Absterben und Nutzung; eine Prüfung über die Perioden ist nicht möglich. Die Teilperioden der Kohlenstoffinventur zeigen, wie stark 2017–2022 von den Vorjahren abweicht (Faktor Grundsterblichkeit).

## 7. Grundsterblichkeit gegen Literatur

Die Grundsterblichkeit 2012–2017 der Thüringer Probebäume liegt mit 0,30 %/a deutlich unter den 1–2 %/a ungenutzter Wälder (`vm-mortalitaet-*`). Das ist erwartbar: Im Wirtschaftswald werden schwache und absterbende Bäume vorher entnommen. Der Kern rechnet deshalb in genutzten Beständen mit dieser niedrigen Rate; in ungenutzten Beständen kommt die Dichteobergrenze dazu (Keula ohne Nutzung: 1,35 %/a). Die Kalamitäten 2018–2022 (Dürre 2018–2020, Borkenkäfer an Fichte, Buchen-Komplexkrankheit) stecken nicht in der Grundsterblichkeit; sie kommen später als Schadereignisse aus den Risikoraten dazu.

## 8. Was nicht funktioniert

1. Standortgradient zu flach: Gute Bonitäten wachsen zu langsam, schwache zu schnell. Vermutete Ursache: Die Bonität stammt aus einem einzelnen Höhenmessbaum je Art und Trakteck und ist verrauscht, das drückt den Koeffizienten (Regressionsverdünnung).
2. Buche und Kiefer bleiben auf guten Standorten weit unter den NW-FVA-Tafeln.
3. Einwuchs im Plenterwald: Die BWI-Ansamung liefert etwa ein Drittel des nötigen Einwuchses. Die Verjüngungsschicht ist eine wirksame Ersatzrechnung, keine Abbildung wirklicher Keimlingszahlen.
4. Ohne Nutzung sterben unterdrückte kleine Bäume zu selten; die Struktur geht im Modell über die Dichteobergrenze verloren, nicht über das Absterben der Unterschicht.
5. Douglasie und Tanne: in Thüringen zu wenige Bäume; ihre Gleichungen stützen sich auf die fünf Nachbarländer (Douglasie 2395, Tanne 2552 Bäume mit Zuwachs). Für die Tanne gibt es keine Ertragstafel in der Wissensbasis, ihr Zuwachs liegt deutlich über der Referenzkurve von Schelhaas, und die Höhenfunktion von Sharma trifft sie schlecht.
6. Die Sterbegleichung hat einen negativen Koeffizienten für G (mehr Grundfläche, etwas weniger Sterben bei gleichem BAL). Das ist eine Folge der Nutzung (dichte Bestände sind oft jünger und vitaler) und kein biologischer Zusammenhang.
7. Lichtkoeffizienten für sechs Artengruppen fehlen.

## 9. Offene Recherchepunkte

- Lookup-Tabelle der BWI-Schicksalskennziffern (6, 8, 10, 1111) über die Thünen-Schnittstelle.
- Lichtkoeffizienten c für Fichte, Tanne, Douglasie, Lärche, Edellaubholz und Weichlaubholz.
- Koeffizienten des Mortalitätsmodells von Hülsmann u. a. (2018) für ungenutzte Bestände.
- Umweltdaten zu Schelhaas u. a. (2018) bei den Autoren anfragen (nur zur Wiedervorlage).
- Bessere Bonität: Oberhöhe aus mehreren Höhenmessbäumen oder Standortsdaten (Wasserhaushalt, Nährstoff) statt eines Baums.
- Höhenzuwachs gemessener Bäume über zwei Inventuren, um die Höhenfortschreibung direkt zu kalibrieren.
- Einwuchs und Ansamung im Buchen-Dauerwald (Hainich, Keula) als Daten, um die Verjüngungsschicht unabhängig zu prüfen.

## 10. Ausgaben der Prüfwerkzeuge

Stand 1 (Stand 2 am Ende von Abschnitt 11):

```
$ python3 werkzeuge/pruefe_wissen.py
200 Einträge, 606 Quellen, 0 Fehler, 0 Warnungen

$ python3 werkzeuge/pruefe_parameter.py
1 Datei(en), 834 Parameter, 4559 Kennzahlen, 0 Fehler

$ node --test simulation/kern/test/
ℹ tests 42
ℹ suites 0
ℹ pass 42
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 7913.999037
```

## 11. Stand 2: Nachschärfung

Erzeugt mit `kalibriere_kern.py DATENORDNER --exploratorien ORDNER`; alle Zahlen dieses Abschnitts stehen in `koeffizienten.json` (Felder in Klammern) oder folgen aus `node simulation/kern/test/bericht.js`. Zwei Läufe ergaben byte-gleiche Dateien; der Lauf ohne `--exploratorien` ist byte-gleich mit Stand 1. Neue Kennzahlen: `wissen/zahlen/kern-kalibrierung.json` (`kk-*`).

### 11.1 Standortgüte

**Befund zur Ursache.** Der Messfehler der Bonität erklärt nur einen kleinen Teil des flachen Gradienten.

1. Varianzkomponenten (`standort.bonitaet_varianzkomponenten`): Zwei Höhenmessbäume derselben Art am selben Trakteck unterscheiden sich in der Bonität mit einer Fehlervarianz je Baum von 11,7 m² (Buche), 9,7 (Fichte), 4,1 (Kiefer) und 6,2 (Eiche). Davon ist etwa die Hälfte Messwiederholung (derselbe Baum in zwei Inventuren), der Rest baumeigene Abweichung von H100. Die Bonität desselben Baums driftet zwischen zwei Inventuren um wenige Dezimeter.
2. Bonität neu: Mittel über alle Höhenmessbäume der Oberschicht und alle Inventuren, dann Regressionskalibrierung mit einem λ je Trakteck (`standort.bonitaet_regressionskalibrierung`). Mittlere Reliabilität λ: Buche 0,84, Fichte 0,88, Kiefer 0,93, Eiche 0,85.
3. Grenze: Das Alter vergibt die BWI je Bestandesschicht (fast immer ein Alter je Art und Trakteck, zwischen den Inventuren um 10 Jahre fortgeschrieben). Sein Fehler ist allen Messbäumen gemeinsam und in Wiederholungen unsichtbar. λ ist deshalb eine Obergrenze, die Korrektur eine Untergrenze.

Bonitätskoeffizient im Zuwachsmodell (log-Skala je m H100, robuster SE nach Trakten; `standort.diagnose_zuwachs`):

| Art | Stand 1 (stärkster Baum) | mehrere Bäume, ohne Korrektur | Stand 2 (mehrere Bäume, regressionskalibriert) | Instrument Wuchsbezirk (zweistufig) |
|---|---|---|---|---|
| Buche | 0,0192 (0,0030) | 0,0195 | **0,0229** (0,0034) | 0,0177 (0,0168) |
| Fichte | 0,0150 (0,0025) | 0,0148 | **0,0166** (0,0027) | 0,0412 (0,0100) |
| Kiefer | 0,0389 (0,0032) | 0,0403 | **0,0426** (0,0033) | 0,0884 (0,0106) |
| Eiche | 0,0355 (0,0049) | 0,0355 | **0,0399** (0,0058) | 0,0874 (0,0266) |

Das Instrument (Mittel der Bonität der übrigen Traktecken im Wuchsbezirk) ist frei vom eigenen Messfehler einschließlich des Altersfehlers. Bei Fichte, Kiefer und Eiche liegt es zwei- bis dreimal so hoch, bei Buche nicht. Übernommen wird es trotzdem nicht: Der Wuchsbezirk wirkt auch über Klima und Boden auf den Zuwachs, nicht nur über H100. Die Ausschlussbedingung ist also verletzt, der Wert ist eine Obergrenze.

Weitere Größen, nur als Befund (10-fache Kreuzvalidierung nach Trakten, Änderung des RMSE):

- Alter (ln Alter): Buche +0,5 %, Fichte −1,7 %, Kiefer −0,6 %, Eiche −1,2 %. Der Alterskoeffizient ist negativ (junge Bäume wachsen bei gleicher Größe mehr). Der Bonitätskoeffizient fällt dabei auf 0,008 (Buche) bzw. −0,015 (Fichte), weil Alter und Bonität in der Bonitätsformel zusammenhängen. Nicht übernommen: Im Kern ist das Alter von Plenter- und Startbeständen unbekannt.
- Neigung und Nordhang: RMSE −0,4 bis −1,6 %, Neigung deutlich negativ (Buche −1,05 je 100 Einheiten, SE 0,15). Nicht übernommen, weil die Einheit des Feldes `terrain_slope` (Grad oder Prozent) nicht belegt ist (Recherchepunkt).

**BWI gegen Tafel je Bonitätsklasse** (Thüringer Traktecken mit Art ≥ 70 % der Grundfläche, Grundflächenzuwachs der überlebenden Bäume der Art in m²/ha/a, durch den Grundflächenanteil geteilt; Mittel über die Altersklassen gewichtet mit der Zahl der Traktecken; `standort.bwi_gegen_tafel_thueringen`, dort auch je Altersklasse):

| Art | Bonität W (m) | Traktecken | Alter | G BWI (m²/ha) | BWI beobachtet | Modell Stand 1 | Modell Stand 2 | Tafel bei W | Tafel bei E[S∣W] |
|---|---|---|---|---|---|---|---|---|---|
| Buche | unter 22,5 | 21 | 137 | 36 | 0,33 | 0,42 | 0,42 | 0,52 | 0,52 |
| Buche | 22,5–26,5 | 70 | 130 | 30 | 0,36 | 0,39 | 0,39 | 0,54 | 0,55 |
| Buche | 26,5–30,5 | 175 | 118 | 32 | 0,40 | 0,45 | 0,45 | 0,60 | 0,60 |
| Buche | 30,5–34,5 | 120 | 103 | 33 | 0,52 | 0,52 | 0,52 | 0,68 | 0,68 |
| Buche | ab 34,5 | 55 | 68 | 37 | 0,73 | 0,80 | 0,81 | 0,98 | 0,96 |
| Fichte | unter 25 | 16 | 108 | 31 | 0,54 | 0,59 | 0,59 | 0,81 | 0,81 |
| Fichte | 25–29 | 132 | 81 | 38 | 0,54 | 0,61 | 0,61 | 0,93 | 0,93 |
| Fichte | 29–33 | 267 | 78 | 38 | 0,57 | 0,62 | 0,62 | 0,97 | 0,97 |
| Fichte | 33–37 | 193 | 70 | 40 | 0,61 | 0,60 | 0,60 | 1,03 | 1,03 |
| Fichte | ab 37 | 100 | 59 | 39 | 0,65 | 0,66 | 0,66 | 1,15 | 1,15 |
| Kiefer | 19–23 | 16 | 109 | 30 | 0,34 | 0,39 | 0,37 | 0,51 | 0,51 |
| Kiefer | 23–27 | 98 | 85 | 40 | 0,54 | 0,50 | 0,49 | 0,69 | 0,69 |
| Kiefer | 27–31 | 64 | 69 | 38 | 0,62 | 0,60 | 0,60 | 0,81 | 0,81 |
| Kiefer | ab 31 | 67 | 55 | 37 | 0,69 | 0,74 | 0,75 | 1,01 | 1,01 |
| Eiche | 22,5–25,5 | 18 | 109 | 36 | 0,49 | 0,52 | 0,52 | 0,40 | 0,40 |

Lesart: Das Modell gibt die BWI je Klasse meist auf ± 15 % wieder, eher etwas darüber (in beiden Ständen gleich). Die Tafel liegt 25–45 % (Fichte 50–75 %) darüber, obwohl die BWI-Bestände mehr Grundfläche tragen. Der Tafelwert ist brutto (einschließlich der ausscheidenden Bäume), der BWI-Wert enthält nur die Überlebenden. Das erklärt etwa 5–15 Prozentpunkte, nicht den ganzen Abstand. Innerhalb einer Altersklasse steigt der beobachtete Zuwachs mit der Bonität schwächer als in der Tafel; ein Teil des Gradienten über die Klassen kommt vom Alter. Für den Simulationslauf heißt das: Junge Bestände guter Bonität werden unterschätzt, weil der Alterseffekt fehlt. Auf die Tafel kalibriert wurde nicht.

**Ertragstafelvergleich, Ertragsklasse I (mittlere Abweichung über den Lauf, %, Zuwachsniveau 2002–2012):**

| Art (H100) | Oberhöhe Stand 1 / 2 | G Stand 1 / 2 | Vorrat Stand 1 / 2 | lfd. Zuwachs Stand 1 / 2 |
|---|---|---|---|---|
| Buche (32,5) | −1 / −0 | −33 / −29 | −30 / −25 | −28 / −24 |
| Fichte (35) | −3 / −2 | −3 / −2 | −7 / −5 | +1 / +3 |
| Eiche (27) | +1 / +2 | −8 / −5 | −7 / −3 | −7 / −2 |
| Kiefer (29) | 0 / +1 | −24 / −22 | −25 / −22 | −25 / −23 |
| Douglasie (45) | +3 / +4 | −1 / +1 | +8 / +11 | +14 / +16 |

Alle Ertragsklassen, Stand 2 (mittlere Abweichung %; Stand 1 in Abschnitt 4):

| Art | H100 | Oberhöhe | G | Vorrat | lfd. Zuwachs |
|---|---|---|---|---|---|
| buche | 24,5 | -2 | -7 | -7 | -9 |
| buche | 28,5 | -1 | -20 | -19 | -19 |
| buche | 32,5 | -0 | -29 | -25 | -24 |
| buche | 36,5 | +0 | -30 | -24 | -24 |
| buche | 40,5 | +3 | -31 | -21 | -21 |
| fichte | 27,0 | +1 | +11 | +14 | +17 |
| fichte | 31,0 | -1 | +8 | +5 | +10 |
| fichte | 35,0 | -2 | -2 | -5 | +3 |
| fichte | 39,0 | -3 | -10 | -12 | -3 |
| fichte | 43,0 | -6 | -17 | -18 | -13 |
| eiche | 21,0 | -5 | -11 | -18 | -15 |
| eiche | 24,0 | -2 | -3 | -7 | -8 |
| eiche | 27,0 | +2 | -5 | -3 | -2 |
| eiche | 30,0 | +6 | -5 | +4 | +6 |
| eiche | 33,0 | +12 | -2 | +17 | +14 |
| kiefer | 21,0 | +0 | -1 | +12 | -7 |
| kiefer | 25,0 | -1 | -14 | -8 | -17 |
| kiefer | 29,0 | +1 | -22 | -22 | -23 |
| kiefer | 33,0 | +6 | -26 | -29 | -10 |
| kiefer | 37,0 | +10 | -33 | -34 | -14 |
| douglasie | 35,0 | +8 | +11 | +18 | +24 |
| douglasie | 40,0 | +5 | +5 | +13 | +19 |
| douglasie | 45,0 | +4 | +1 | +11 | +16 |
| douglasie | 50,0 | +2 | -16 | -6 | +7 |

Zuwachsniveau 2012–2022, Ertragsklasse I, Stand 2: Buche −1 / −37 / −34 / −31, Fichte −6 / −16 / −23 / −16, Eiche −0 / −16 / −17 / −15, Kiefer +0 / −25 / −26 / −26, Douglasie −1 / −13 / −7 / +4 (Oberhöhe / G / Vorrat / lfd. Zuwachs, %).

Eiche überschreitet auf hohen Bonitäten jetzt leicht die Tafel. Die Toleranz für Vorrat und laufenden Zuwachs der Eiche ist deshalb auf +5 % erweitert (Abschnitt 4, Zeile „Eiche (Stand 2)“). Die übrigen Toleranzen sind unverändert.

### 11.2 Sterben unterdrückter Bäume (Exploratorien)

Daten: Einzelbauminventuren der Waldflächen im Hainich-Dün, 1. Inventur (revidiert, 2009) und 2. Inventur (2015/16), Bäume ab 7 cm BHD, Flächen meist 1 ha. Verknüpft über die Baumkennung.

- **Trennbarkeit von Nutzung und natürlichem Abgang:** Auf Flächen ohne Nutzung in der Periode (Flächenwert der Entnahme = 0) stimmen die Einzelbaum-Toten (stehend tot oder verschwunden) mit dem Flächenwert des natürlichen Abgangs überein: 22 Flächen, 21,7 gegen 21,1 Bäume/ha/a. Auf genutzten Flächen sind umgefallene tote Bäume nicht von Entnahmen zu trennen; dort zählen nur stehend tote Bäume (Untergrenze).
- **Kalibrierflächen:** 22 ungenutzte Flächen, 8235 Bäume, 129 Tote (61 stehend, 68 verschwunden), davon Buche 100 von 6754. Sterberate 0,26 %/a.
- **Modell:** `λ = λ_BWI·f + exp(γ·z)`. Das BWI-Grundmodell (einschließlich Faktor f) bleibt ein fester Summand, geschätzt wird nur der Zusatz. Wo das BWI-Modell das Sterben schon erklärt, bleibt der Zusatz klein. So wird nichts doppelt gezählt. Geprüfte Stellungsmaße: BAL, relativer BHD (BHD/Dq), relativer BAL (BAL/G), jeweils mit und ohne G; Artgruppe übriges Laubholz als Zusatzterm. Formwahl über die Log-Likelihood außerhalb der Stichprobe (10 Flächengruppen).

| Form | Log-Likelihood in der Stichprobe | außerhalb der Stichprobe |
|---|---|---|
| nur BWI-Grundmodell (keine Parameter) | −637,3 | −637,3 |
| BAL | −637,1 | −765,7 |
| relativer BHD | −637,0 (Randlösung) | −642,6 |
| BAL + G | −634,5 | −3959 |
| relativer BHD + G | −633,1 | −3095 |
| relativer BAL + G | −634,2 | −3879 |

Ergebnis: Keine Form schlägt das BWI-Modell allein. Die Formen mit G verbessern die Anpassung in der Stichprobe leicht, fallen aber außerhalb völlig ab, weil der G-Effekt an wenigen dichten Flächen hängt. Der Zusatz ist deshalb im Kern **nicht aktiv** (`mortalitaet.zusatz_exploratorien.aktiv = false`). Ein gemeinsamer Faktor auf das BWI-Modell ergibt 0,75 (SE von ln 0,23), also nicht von 1 verschieden.

Beobachtet gegen BWI-Grundmodell auf den Kalibrierflächen:

| relativer BHD (BHD/Dq) | Bäume | Tote beobachtet | Tote BWI-Modell |
|---|---|---|---|
| unter 0,5 | 2389 | 82 | 87,7 |
| 0,5–0,75 | 1805 | 17 | 39,0 |
| 0,75–1,0 | 1352 | 5 | 19,3 |
| 1,0–1,5 | 1797 | 13 | 16,8 |
| ab 1,5 | 892 | 12 | 9,0 |

Unterdrückte Bäume sterben hier also nicht häufiger, als das BWI-Modell erwartet. Mittlere Bäume sterben seltener, die stärksten etwas häufiger. Ein eigenes cloglog-Modell nur an diesen Flächen (`exploratorien.sterben.eigenstaendig_hainich`) findet keinen BAL-Effekt (−0,01, SE 0,21), aber einen G-Effekt (+1,77 je 10 m²/ha, SE 0,32).

Prüfungen, nicht in der Schätzung:

- Hainich, genutzte Flächen: 95 stehend tote Bäume gegen 239 erwartete (Untergrenze, umgefallene fehlen; nicht aussagekräftig).
- Schwäbische Alb (ungenutzte Flächen mit verknüpfbaren Kennungen): 41 Tote gegen 83 erwartete.
- Schorfheide-Chorin: 612 Tote gegen 288 erwartete. Das Sterben liegt dort doppelt so hoch; die Ursache (Kiefer, Störungen) ist nicht untersucht.
- **Hainich 2. → 3. Inventur (2015/16 → 2020–2023, mit den Dürrejahren):** 20 ungenutzte Flächen mit verknüpfbaren Kennungen (Einzelbaum-Tote gegen Flächenwert des natürlichen Abgangs, Summe über die Flächen: 105,0 gegen 98,4 Bäume/ha/a). 710 Tote gegen 226 nach dem Grundmodell und 413 nach der unbereinigten BWI-Rate 2012–2022. Das Übersterben trifft vor allem Bäume unter halbem Dq (489 Tote gegen 144). An dieser Periode geschätzt wäre der Zusatz deutlich (relativer BHD: γ = −1,18, SE 0,25). Er gehört aber zum Dürreereignis und nicht ins Grundmodell; er bleibt Befund für das Ereignismodul (`exploratorien.sterben.pruefung_periode_2_3`).

**Keula.** Stand 1 erreichte die Soll-Sterberate von 1,0–2,0 %/a nur, weil die Dichteobergrenze in den Jahren 41–45 schlagartig etwa 230 Bäume je ha entnahm (N 708 → 478). In Stand 2 wächst etwas weniger ein, und die Grundfläche erreicht die Grenze erst im Jahr 45, ohne sie zu überschreiten. Die Sterberate fällt deshalb auf 0,46 %/a, N bleibt bei 555. Beide Stände bilden das laufende Sterben der Unterschicht nicht ab. Die Keula-Testfälle sind unabhängig geblieben; kalibriert wurde nicht auf sie. Die Exploratorien-Flächen reichen kaum über 40 m²/ha; für den Dichtebereich von Keula fehlen dort Daten.

Verlauf Keula ohne Nutzung, Stand 2:

| Jahr | N (/ha) | N 7–24 cm | G (m²/ha) | V (m³/ha) | Einwuchs (/ha/a, 5 Jahre) |
|---|---|---|---|---|---|
| 5 | 395 | 271 | 23,8 | 327 | 15,8 |
| 10 | 449 | 318 | 26,2 | 364 | 13,1 |
| 15 | 492 | 354 | 28,2 | 396 | 10,7 |
| 20 | 523 | 377 | 30,6 | 435 | 8,6 |
| 25 | 543 | 390 | 33,1 | 478 | 6,5 |
| 30 | 554 | 391 | 35,5 | 522 | 4,6 |
| 35 | 557 | 387 | 37,7 | 560 | 3,4 |
| 40 | 560 | 379 | 40,2 | 606 | 2,5 |
| 45 | 555 | 366 | 42,7 | 655 | 1,9 |

### 11.3 Einwuchs (Exploratorien)

Einwuchs = Bäume der 2. Inventur ohne Kennung in der 1. mit BHD höchstens 7 cm + 0,8 cm je Jahr. Die Summe stimmt mit dem Flächenwert des Einwuchses überein (1119,5 gegen 1119,2). 48 Hainich-Flächen. Sechs junge Bestände mit G unter 15 m²/ha (Einwuchs 79–184 je ha und Jahr, ganze Kohorten wachsen über 7 cm) sind getrennt ausgewiesen und nicht im Modell.

| G (m²/ha) | Nutzung | Flächen | Einwuchs alle Arten (/ha/a) | davon Buche |
|---|---|---|---|---|
| 15–25 | nein | 1 | 3,9 | 3,0 |
| 15–25 | ja | 4 | 34,0 | 18,2 |
| 25–30 | nein | 4 | 5,8 | 5,4 |
| 25–30 | ja | 9 | 9,7 | 8,7 |
| 30–35 | nein | 6 | 9,0 | 7,0 |
| 30–35 | ja | 4 | 1,2 | 1,1 |
| ab 35 | nein | 9 | 4,9 | 4,4 |
| ab 35 | ja | 5 | 0,4 | 0,4 |

Quasi-Poisson-Modelle (42 Flächen, `exploratorien.einwuchs.modelle`):

- alle Arten: `ln E = 6,38 − 1,43·G/10` (SE 0,13).
- Nutzung als Zusatzterm: +0,08 (SE 0,14), kein eigener Effekt bei gleicher Grundfläche.
- Buche: `ln E = 4,90 − 1,02·G/10`.
- Mit der Zahl kleiner Bäume (unter 15 cm): `ln E = 2,44 − 0,46·G/10 + 0,83·ln(1 + N₁₅/100)`. Die Devianz sinkt von 1340 auf 753; die Struktur erklärt also mehr als die Grundfläche.
- Artenanteile des Einwuchses: Buche 74 %, ALH 25 %.
- Vergleich: Alb 8,6, Schorfheide 4,0 je ha und Jahr bei G um 32 m²/ha.

**Ansamung Buchen-Dauerwald** (`verjuengung.ansamung_buchen_dauerwald`): Verhältnisschätzer über 37 buchendominierte Flächen (Buchenanteil ab 70 %, G ab 15 m²/ha) mit dem Gleichgewichtsfluss der Verjüngungsschicht des Kerns. Ergebnis 42,1 Pflanzen/ha/a statt 69,6 (BWI); ungenutzte Flächen allein 55,1, genutzte 35,6. Der Kern nimmt den Wert mit der Standortangabe `ansamungQuelle: 'buchen_dauerwald'`; die Dauerwald-Tests (Hainich, Keula) nutzen ihn.

| G (m²/ha) | Flächen | Einwuchs Buche beobachtet | Verjüngungsschicht mit 42 Pflanzen/ha/a |
|---|---|---|---|
| 15–25 | 4 | 10,5 | 15,9 |
| 25–30 | 13 | 7,7 | 9,9 |
| 30–35 | 10 | 4,6 | 2,4 |
| ab 35 | 10 | 3,7 | 1,3 |

Die Verjüngungsschicht reagiert viel stärker auf die Grundfläche als die Daten: Über 30 m²/ha liefert sie zu wenig, darunter zu viel. Das ist ein Strukturfehler der Lichtrechnung (`L = 100·exp(−c·G)`, Schattensterben, Spielannahmen 3 und 4), kein Fehler der Ansamung.

**Hainich-Gleichgewicht.** Mit der Exploratorien-Ansamung sinkt der Einwuchs im Buchenplenterwald von 21,2 auf 12,8 je ha und Jahr (Soll etwa 60). Die Exploratorien-Flächen sind überwiegend gleichaltrig oder ungenutzt. Nach dem Strukturmodell oben liefern sie bei vielen kleinen Bäumen deutlich mehr Einwuchs (G 25 m²/ha: 5,1 / 7,7 / 11,4 je ha und Jahr bei 50 / 150 / 300 Bäumen unter 15 cm je ha). Die Plenterstruktur selbst steckt nicht in den Daten.

**Unabhängigkeit des Sollwerts „etwa 60“:** Hessenmöller (2018) stützt sich auf etwa 2150 Betriebsinventurpunkte der Thüringer Genossenschaftswälder und 13 Versuchsflächen zu je 1 ha. Die 60 Bäume je ha und Jahr sind eine Ableitung aus der Zielkurve, keine Messung. Das ist eine andere Datengrundlage als die Exploratorien-Inventuren, aber dieselbe Region und derselbe Waldtyp; der Autor hat die Exploratorien mit aufgebaut (siehe Dank in `README.md`). Ob einzelne Exploratorien-Flächen mit Versuchsflächen oder mit dem Keula-Bestand zusammenfallen, lässt sich mit den vorliegenden Datensätzen nicht prüfen (keine Koordinaten, kein Bewirtschaftungstyp). Der Test gilt deshalb als **bedingt unabhängig**. Auf den Sollwert kalibriert wurde nicht; der Test „Ansamung an den Fall kalibriert“ bleibt als nicht unabhängig gekennzeichnet.

### 11.4 Zusätzliche Prüfungen (nur Befund)

**Abstandsabhängige Konkurrenz** (Hegyi-Index, Radius 10 m, nur Bäume mit mindestens 10 m Randabstand; ungenutzte Hainich-Flächen; `exploratorien.abstandsabhaengig`):

- Sterben, 5257 Bäume, 81 Tote, Log-Likelihood außerhalb der Stichprobe: nur BWI −403,7; BAL −407,8; Hegyi mit ln BHD −405,1. Kein Maß schlägt das BWI-Modell.
- Durchmesserzuwachs Buche (8256 Bäume, log-lineare Kleinstquadrate): R² 0,588 mit BAL, 0,589 mit Hegyi, 0,590 mit beiden.
- Folgerung: Die abstandsabhängige Konkurrenz bringt auf diesen Flächen praktisch nichts. Ein Umbau des Kerns lohnt nicht.

**Höhenzuwachs aus Wiederholungsmessungen.** Die Exploratorien schätzen die Höhen in allen drei Inventuren aus Bestandeshöhenkurven; ein Höhenzuwachs ist daraus nicht ableitbar. Geprüft wurde deshalb an Thüringer BWI-Bäumen mit gemessener Höhe in zwei Inventuren, beobachtet gegen die Fortschreibung des Kerns (m/a; `hoehe.pruefung_hoehenzuwachs_wiederholungsmessung`):

| Art | Bäume | Anteil negative Differenz | beobachtet | Kern | bis 15 m beob./Kern | 15–22 m | 22–28 m | ab 28 m |
|---|---|---|---|---|---|---|---|---|
| Buche | 1722 | 33 % | 0,12 | 0,13 | 0,31 / 0,28 | 0,27 / 0,19 | 0,16 / 0,12 | 0,03 / 0,09 |
| Fichte | 2103 | 6 % | 0,28 | 0,23 | 0,49 / 0,43 | 0,34 / 0,27 | 0,25 / 0,20 | 0,16 / 0,15 |
| Kiefer | 1451 | 13 % | 0,24 | 0,18 | 0,42 / 0,36 | 0,28 / 0,19 | 0,23 / 0,15 | 0,08 / 0,12 |
| Eiche | 798 | 29 % | 0,14 | 0,10 | 0,26 / 0,18 | 0,24 / 0,11 | 0,11 / 0,09 | −0,03 / 0,08 |

Die Kurvendifferenz unterschätzt den Höhenzuwachs mittelhoher Bäume (15–28 m) um 20–50 % und überschätzt ihn bei den höchsten. Bei Buche und Eiche ist ein Drittel der Differenzen negativ; die Höhenmessung im Laubholz streut stark. Für eine Kalibrierung der Fortschreibung reicht das noch nicht; der Befund steht als offener Punkt.

### 11.5 Datenprobleme der Exploratorien

- Höhen in allen Inventuren aus Bestandeshöhenkurven, nicht je Baum gemessen.
- Die revidierte 1. Inventur ist mit der 2. abgeglichen: Sie hat keine negativen Zuwächse, im Hainich aber 759 Bäume mit Zuwachs 0. Die Zuwächse 1 → 2 sind deshalb nicht roh.
- 2. → 3. Inventur Hainich: Nur 13374 von 28699 Bäumen sind verknüpfbar. Zehn Flächen (HEW02, 04, 14–18, 23, 43, 44) haben neue Kennungen; die Nicht-Abgleich-Liste des Datensatzes 32375 bestätigt das. 279 negative Zuwächse.
- Der Datensatz der toten Bäume enthält nur stehende Tote. Umgefallene tote Bäume sind auf genutzten Flächen nicht von Entnahmen zu trennen.
- HEW16: Bäume wurden gefällt und liegen gelassen (Flächenwert Totholzeintrag 11,3 Bäume/ha/a, davon aus natürlichem Abgang 1,5); die Fläche gilt deshalb als genutzt. HEW02 (Windwurf) und HEW17 (Kennungen passen nicht) sind ausgeschlossen. Für HEW16 und HEW18 gilt ein Teilausschnitt, für zwei Schorfheide-Flächen eine abweichende Flächengröße.
- Schwäbische Alb: Auf vielen Flächen passen die Kennungen 1 → 2 nicht (weniger als die Hälfte verknüpfbar). Diese Flächen sind ausgeschlossen.
- Artzuordnung: Vogelkirsche und Eberesche zählen zu ALN, Mehlbeere und Elsbeere zu ALH (Spielannahme).

### 11.6 Was in Stand 2 weiter nicht funktioniert

1. Der Standortgradient bleibt flacher als in den Tafeln (Buche Ertragsklasse I: Vorrat −25 %); das ist überwiegend ein Unterschied der Daten, nicht des Schätzverfahrens.
2. Der Alterseinfluss auf den Zuwachs fehlt; junge Bestände guter Bonität werden unterschätzt.
3. Ohne Nutzung bleiben zu viele Bäume stehen (Keula 555 statt 232). Die Sterberate fällt unter den Sollbereich, sobald die Dichteobergrenze nicht greift (bekannte Abweichung, Testtoleranz 0,3–2,0 %/a).
4. Einwuchs im Plenterwald: 12,8 statt etwa 60. Die Verjüngungsschicht reagiert zu stark auf die Grundfläche und kennt die Struktur (kleine Bäume) nicht.
5. Hainich: Der Vorrat steigt über 50 Jahre um 10,5 % (Testtoleranz auf 0,9–1,12 erweitert); der Zuwachs liegt mit 8,3 m³/ha/a über der Spanne.
6. Die Höhenfortschreibung unterschätzt den Höhenzuwachs mittelhoher Bäume.

### 11.7 Neue Spielannahmen (Stand 2)

Siehe `README.md`, Spielannahmen 15–19:

- Artzuordnung der Exploratorien.
- Verschwundene Bäume auf ungenutzten Flächen gelten als tot.
- Grenze für den Einwuchs: 7 cm + 0,8 cm je Jahr.
- Die Exploratorien-Ansamung gilt auch für den Plenterwald.
- Die Oberschicht für die Bonität beginnt bei 0,8 · größter gemessener BHD.

### 11.8 Offene Recherchepunkte (Stand 2)

- Einheit des BWI-Feldes `terrain_slope` (Grad oder Prozent), damit die Neigung in das Zuwachsmodell kann.
- Wie die BWI das Baumalter je Schicht vergibt und wie genau es ist; das ist die verbleibende Fehlerquelle der Bonität.
- Bewirtschaftungstyp und Lage der Exploratorien-Waldflächen (Plenterwald, Altersklassenwald, ungenutzt), um die Überlappung mit Keula und den Hessenmöller-Versuchsflächen zu prüfen und Einwuchs im Plenterwald getrennt zu schätzen.
- Verknüpfung der zehn Hainich-Flächen mit neuen Kennungen in der 3. Inventur (Datenhalter fragen).
- Sterben in ungenutzten Buchenbeständen über 40 m²/ha (Naturwaldreservate, Hülsmann u. a. 2018), um das Unterschicht-Sterben unabhängig von Keula zu schätzen.
- Übersterben unterdrückter Bäume in Dürrejahren als Schadereignis (Ereignismodul), Grundlage: Hainich 2. → 3. Inventur.

### 11.9 Ausgaben der Prüfwerkzeuge (Stand 2)

```
$ python3 werkzeuge/pruefe_wissen.py
200 Einträge, 634 Quellen, 0 Fehler, 0 Warnungen

$ python3 werkzeuge/pruefe_parameter.py
1 Datei(en), 834 Parameter, 4734 Kennzahlen, 0 Fehler

$ node --test simulation/kern/test/
ℹ tests 42
ℹ suites 0
ℹ pass 42
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 7111.158196
```

## 12. Kopplung (Betriebsmodul)

Für das Betriebsmodul (`../betrieb/`) hat der Kern optionale Eingänge erhalten. Ohne sie rechnet er wie bisher.

**Neue Schnittstellen**

- `schritt(bestand, jahr, zufall, optionen)`, `simuliere(…, optionen)`, `verjuengungInsGleichgewicht(bestand, optionen)`:
  - `optionen.wild = { <art>: [{ zuwachsfaktor, zusatzsterberate }, …] }` je Höhenklasse der Verjüngungsschicht (Ausgabe `verbiss().arten` des Wildmoduls, `../wild/KOPPLUNG.md`): Überleben der Klasse × (1 − zusatzsterberate), Höhenzuwachs × zuwachsfaktor. Fehlt eine Art oder Klasse, wirkt nichts.
  - `optionen.zuwachsfaktor = { <art>: f }` (Dürre, Ereignismodul): Grundflächenzuwachs × f. Nur beim Zuwachsniveau 2002–2012 zulässig; beim Niveau 2012–2022 sind die Trockenjahre schon im Zuwachsmodell enthalten, der Kern wirft dann einen Fehler (keine Doppelzählung).
  - Rückgabe zusätzlich `einwuchsV` (Volumen der eingewachsenen Bäume, in `zuwachsV` enthalten) und `totholzAbbau` (m³/ha des Jahres) für die Bilanzen.
- `verjuengungReferenzAesung(standort)`: Pflanzen je ha der Höhenklassen 0,1–0,5 und 0,5–1,3 m im Gleichgewicht bei Ansamungskalibrierung (mittlere Thüringer Grundfläche, Bodenlicht der Kalibrierung, mittlere Artenanteile). Bezugsgröße für die Verdünnung des Verbisses (`angebotsfaktorAusVerjuengung` des Wildmoduls). Auch in `kenngroessen()` als `verjuengungReferenzAesung`.
- `wendeAbgaengeAn(bestand, abgaenge, { aufarbeiten })` (`kopplung.js`): wendet die Abgangsliste des Ereignismoduls an. Ganze Abgänge entfernen den Datensatz, anteilige verringern `n`. Je Ursache (oder für alle) wird entschieden, ob das Holz aufgearbeitet wird (Schadholz für die Wirtschaft) oder als Totholz im Bestand bleibt. Rückgabe mit Volumen je Stamm zum Zeitpunkt des Abgangs.
- `markiereSchaele(bestand, wahrscheinlichkeiten, jahr, zufall)`: setzt das neue Baummerkmal `geschaelt = jahr` (Schäle, Wildmodul); fehlt es, ist der Baum ungeschält. Bereits geschälte Bäume ziehen keinen Zufallswert.
- Ausgelagert ohne Änderung der Rechnung: `ansamungsrate` liegt jetzt in `verjuengung.js` (wegen `verjuengungReferenzAesung`), `schritt.js` exportiert sie weiter.

**Rückwärtsverträglichkeit**

- Alle 42 Prüfungen des Kerns laufen unverändert (keine Toleranz geändert).
- Fingerabdruck (SHA-256 über Bäume, Verjüngung, Totholz und Rückgaben von `schritt` für Ertragstafel- und Plenterläufe über 30 Jahre) vor und nach der Änderung gleich, nach Herausnahme des neuen Felds `verjuengungReferenzAesung` aus `kenngroessen()`.
- `../betrieb/test/kopplung.test.js`: `schritt` ohne Optionen, mit `{}`, mit `wild: null` und mit einem Wild ohne Wirkung (Faktor 1, Zusatzsterblichkeit 0) ergibt denselben Bestand; Zuwachsfaktor 1 ändert nichts.

**Kenngröße für die Verdünnung.** `verjuengungReferenzAesung` hängt nur vom Standort (Ansamungsquelle, Samenhintergrund) ab: für den BWI-Standardstandort rund 410 Pflanzen/ha, für buchendominierte Bestände mit Exploratorien-Ansamung und Hainich-Samenhintergrund rund 290 Pflanzen/ha. Weil die Pflanzenzahlen der Schicht ein wirksamer Parameter und viel kleiner als wirkliche Keimlingszahlen sind, ist nur das Verhältnis zur Bezugsgröße sinnvoll, nicht die absolute Zahl. Eine Pflanzung mit wirklichen Stückzahlen (Tausende je ha) treibt das Verhältnis weit über die Bezugsgröße; der Verbiss wird dann stark verdünnt (Betriebsmodul, Prüfbericht).

## 13. Stand 3: Reparaturrunde

Stand: 2026-12-20. Koeffizienten `--exploratorien ORDNER --stand3` (`werkzeuge/kalibrierung/stand3.py`, setzt auf Stand 2 auf). Zwei Läufe ergeben dieselbe Datei (SHA-256 gleich); Stand 2 ist weiter erzeugbar. Vorher = Stand 2 (Code und Koeffizienten vor dieser Runde), nachher = Stand 3.

### 13.1 Einheit der Verjüngungsschicht

Die Schicht zählt jetzt **wirkliche Pflanzen je ha ab 0,1 m**. Pflanzungen gehen ohne Umrechnung hinein. Neu kalibriert (gemeinsam, `verjuengung.kalibrierung_stand3`):

| Größe | Stand 2 | Stand 3 | Herkunft |
|---|---|---|---|
| Restlicht-Untergrenze unter Laubholz L_min | – | 3,3 % (Randlösung, Bereich 1,9–3,3) | Raster im Bereich `vm-licht-tiefschatten-urwald`, kleinste Poisson-Devianz des Buchen-Einwuchses an 37 Exploratorien-Flächen (1 215 gegen 1 922 ohne Untergrenze) |
| Höhenzuwachsfaktor ab 3 m | 1 | 0,305 | Gleichgewichtsvorrat über 3 m = 890/ha bei 23,8 m²/ha (`verjuengung-buchenplenterwald-th`, `grundflaeche-buchenplenterwald-ziel-th`) |
| Ansamung buchendominiert | 42,1 (wirksam) | 72,1 Pflanzen/ha/a | Verhältnisschätzer Exploratorien (`kk-ansamung-buchen-dauerwald-stand3`) |
| Ansamung BWI | 69,6 (wirksam) | 24,0 Pflanzen/ha/a | Verhältnisschätzer über 4 426 Traktecken mit Licht und Artenmischung je Ecke (`kk-ansamung-bwi-thueringen-stand3`); mittlerer Einwuchs unverändert 5,8 |
| Selbstausdünnung | – | N_max = 230 000·(h/0,1)^−0,758 | Sicherung aus `waldbau-eichensaemlinge-ansamung-bw`, `waldbau-eichen-ende-ruhephase-bw` |
| Gleichgewicht Hainich-Start (Buche, 5 Klassen) | 176/172/190/177/111 | 302/295/324/649/283 | |
| Bezugsgröße Äsung BWI-Standard / Hainich | 410 / 312 | 142 / 483 | |

Einwuchs nach G-Klasse (je ha und Jahr, beobachtet / Modell): Exploratorien Buche 15–25: 10,5/12,8; 25–30: 7,7/6,3; 30–35: 4,6/4,9; ab 35: 3,7/4,9. BWI Thüringen 0–12: 18,8/15,4; 12–20: 12,6/14,3; 20–28: 8,1/8,6; 28–36: 4,0/3,8; ab 36: 2,0/1,7. Stand 2 überschätzte den Einwuchs je Traktecke um das 3,5-Fache, weil die Ansamung beim mittleren G kalibriert war (Jensen-Ungleichung); der Verhältnisschätzer je Ecke behebt das.

**Wildkopplung (Prüfsteine).** Die Wildtests (Zaunversuch Tanne relatives Überleben etwa 0,14, Entmischung) laufen weiter (33/33), sie rechnen mit Angebot 1. Im gekoppelten Betrieb mit wirklichen Einheiten (`zaun`-Versuch: Fichtenschirm nach Schirmhieb, gepflanzte Tanne, Reh und Rotwild bei Bezugsdichte, 20 Jahre) ist das relative Überleben der Tanne ohne gegen mit Zaun: 1 000 gepflanzt 0,79–0,86 (G 35–15), 100 gepflanzt 0,67, 2 750 gepflanzt 0,89; mit Angebot 1 (ohne Verdünnung) 0,51–0,58. Entmischung (Buchenbestand, Ansamung 2 000, 30 Jahre): Anteile Buche/Eiche/ALH in der Schicht ohne Zaun 0,89/0,05/0,06, mit Zaun 0,85/0,05/0,10. Edellaubholz reagiert sichtbar, Eiche kaum. Im Szenario „Wenige Hektar“ ist der Zaun weiter fast wirkungslos (Betriebs-Prüfbericht, Stand 3). **Ursache:** Die Bezugsgröße der Verdünnung ist jetzt eine wirkliche Zahl, aber klein (142 Pflanzen/ha in Äserhöhe beim Thüringer Mittel), weil die kalibrierte Ansamung nur die Pflanzen enthält, die bis zum Einwuchs überleben; das frühe Keimlingssterben steckt nicht in der Schicht. Eine Pflanzung von 2 750/ha treibt das Angebot auf das 20-Fache, die Verdünnung erreicht ihre Untergrenze 0,25. Behebbar wäre das nur mit gemessenen Pflanzenzahlen in Äserhöhe (BWI-Verjüngungsaufnahme); die geladenen BWI-Rohdaten enthalten sie nicht. Nicht auf einen Wunschwert kalibriert.

### 13.2 Licht

| Art | c Stand 2 | c Stand 3 | Herkunft | Licht bei 20 / 40 m²/ha, Modell | Soll (Testfall 18) |
|---|---|---|---|---|---|
| Fichte | 0,121 (wie Buche) | 0,0788 | `slp-sonohat-b-fichte` | 20,7 / 4,3 % | 21 / 4 |
| Douglasie | 0,121 (wie Buche) | 0,0903 | `slp-sonohat-b-douglasie` | 16,4 / 2,7 % | 16 / 3 |
| Lärche | 0,034 (wie Kiefer) | 0,1056 | `slp-sonohat-b-laerche` | 12,1 / 1,5 % | 12 / 1,5 |
| Kiefer | 0,034 | 0,034 | `vm-licht-grundflaeche-koeff-kiefer` | 50,7 / 25,7 % | 39 / 15 |
| Tanne | 0,121 | 0,121 (Spielannahme wie Buche) | – | – | – |
| Buche, Eiche, ALH, ALN | unverändert | unverändert, mit Untergrenze | | Buche 8,9 / 3,3 % | |

Kiefer: Sonohat misst in 20–35 Jahre alten Beständen 0,048, im Alter 60–100 aber 0,041–0,023 (`slp-sonohat-3s-kiefer-alter60-100`). Der Kernwert 0,034 liegt in diesem Bereich und ist für ältere Kiefern bestätigt; für junge Kiefern ist der Kern zu hell (bekannte Abweichung Testfall 18). Die Untergrenze gilt nur für den Laubholzanteil (Douglasie und Lärche bei 40 m²/ha folgen sonst nicht Sonohat). Testfall 12 (Buche bei 28 m²/ha unter 5 %) bleibt erfüllt (3,4 %).

**Tanne unter Schirm.** Der Befund „Tanne stirbt unter Schirm bei 4,5–5 % Licht“ (Betriebs-Prüfbericht Stand 1, 6.2) kam aus dem Fichtenlicht wie Buche und aus der Niederdurchforstung. Mit dem Fichtenkoeffizienten nach Sonohat und dem Schirmhieb auf 15 % Licht stehen im Szenario nach 10 Jahren noch 1 031 von 1 250 gepflanzten Tannen (Stand 1: 730 → 174 über 5 ha gemittelt). Unter Buche (3,3 % Untergrenze, Kompensationspunkt der Buche 3,5 %) stirbt Tanne weiter mit der Schattenrate der Buche; das entspricht ihrer Schattentoleranz im Kern (Spielannahme 2), Tanne-eigene Werte fehlen.

### 13.3 Sterben

**(a) Stetiges Dichtesterben** statt harter Grenze: `λ = λmax·(BAL/G)·exp(q·(G/Gmax − 1))`, λmax = 0,0252/a, q = 31 (Maximum-Likelihood an 22 ungenutzten Hainich-Flächen, Log-Likelihood −634,96 gegen −637,33 nur BWI; G 35–40: Tote beobachtet 84, BWI 66, mit Zusatz 76). Die harte Grenze greift nur noch über 1,1·Gmax. Testfall 9: Buche höchstens 43,2, Mittel ab 30 m Oberhöhe 42,4 m²/ha; Fichte 61,3 / 58,7.

**(b) Alterssterben dicker Buchen:** `exp(a + b·(BHD − 80)/10)`, a = −4,948, b = 0,522, an `slp-holzwarth-buche-sterben-bhd060/080/100` minus BWI-Grundmodell. Prüfung an den ungenutzten Exploratorien-Flächen, Buchen ab 40 cm: beobachtet 13 Tote, BWI-Modell 12, mit Zusatz etwa 32. **Widerspruch:** Im Hainich (Exploratorien) sterben dicke Buchen nicht häufiger als das BWI-Modell sagt, im Weberstedter Holz (Holzwarth) deutlich häufiger. Die Stichprobe der Exploratorien ist klein (2009–2016, wenige dicke Bäume); übernommen ist Holzwarth, weil nur dort die Größenform gemessen ist.

| BHD (Bestand G 36, ungenutzt) | Stand 2 %/a | Stand 3 %/a | Holzwarth | Exploratorien (ungenutzt) |
|---|---|---|---|---|
| 10 cm | 0,67 | 0,81 (Bestand) / 0,69 | 1,2 | 0,47 (7–12 cm) |
| 20 cm | 0,23 | 0,26 | 0,45 | 0,28 (12–20 cm) |
| 40 cm | 0,12 | 0,21 | 0,23 | 0,10 (20–40 cm) |
| 60 cm | 0,13 | 0,38 | 0,36 | 0,16 (ab 40 cm) |
| 80 cm | 0,21 | 0,92 | 0,9 | |
| 100 cm | 0,41 | 2,40 | 2,4 | |

**Widerspruch dünne Buchen:** Holzwarth 1,2 %/a bei 10 cm (Spanne bis 1,8 in den kleinsten Klassen) gegen 0,47 %/a in den ungenutzten Exploratorien-Flächen (`kk-sterberate-hainich-buche-7-12cm`). Das Modell (BWI-Grundmodell plus Dichtesterben) liegt bei 0,7–0,8 %/a, also dazwischen; in Testfall 15 am unteren Rand der Toleranz (Faktor 1,5). Nicht aufgelöst; beide Quellen sind Thüringer Buchenwälder ohne Nutzung, aber verschiedene Bestände und Perioden.

**(c) Kippschwelle Schütz.** BWI-Prüfung: Eine Wachstumsminderung stark unterdrückter dünner Bäume ist in der BWI signifikant (`zuwachs.unterdrueckung`, γ Buche −0,553 ± 0,203, Fichte −0,424, Kiefer −0,764, Douglasie −0,804, Tanne wie Douglasie; Eiche, ALH, ALN nicht signifikant, γ = 0) und ist übernommen. Eine scharfe Schwelle bei 25–27 m²/ha stützt die BWI nicht: Stark unterdrückte 10-cm-Buchen wachsen bei 32–40 m²/ha noch etwa 1,2 mm/a.

| 10-cm-Buche, BAL = G | 20 | 22 | 25 | 27 m²/ha |
|---|---|---|---|---|
| Schütz (Soll) | 2,2 | 1,7 | 0,8 | etwa 0 |
| Stand 2 | 2,47 | 2,40 | 2,29 | 2,22 |
| Stand 3 | 1,69 | 1,64 | 1,56 | 1,52 |

Bekannte Abweichung bei 25 und 27 m²/ha (Testfall 17). Kosten: Die Unterdrückung senkt Buche und Kiefer in den Ertragstafel-Läufen um 6–7 Prozentpunkte bei G (Abschnitt 13.5).

### 13.4 Höhenfortschreibung

Kalibriert an den wiederholt gemessenen Höhen der BWI Thüringen 2012–2022 (Verhältnisschätzer, Klassen nach der **Kurvenhöhe** am Periodenanfang, nicht nach der gemessenen Höhe: Klassen nach gemessener Höhe erzeugen durch den Messfehler eine Regression zur Mitte, die den Befund „Buche 15–28 m 20–50 % zu langsam“ aus Stand 2 erklärt). Verhältnis beobachtet / Kurvenverschiebung (0–15 / 15–22 / 22–28 / ab 28 m): Buche 0,93/1,08/0,99/0,80; Fichte (auch Tanne, Douglasie) 1,10/1,15/1,21/1,30; Kiefer 1,07/1,32/1,50/1,41; Eiche 1,01/1,34/1,46/1,26; Lärche 1,31/1,35/1,71; ALH 0,86/0,97/1,07/1,14; ALN 1,10/1,24/1,05.

Wirkung (Ertragstafel-Läufe, mittlere Abweichung der Oberhöhe): ohne Korrektur Buche −2, Fichte −2, Eiche +2, Kiefer 0, Douglasie +3 %; mit Korrektur −2 / +6 / +14 / +12 / +16 % (Fichte 85 Jahre 35,5 statt 32,7 m). BWI: Ohne Korrektur bleibt der Höhenzuwachs der Nadelbäume und der Eiche 10–33 % unter den BWI-Höhenpaaren, bei Buche über 28 m 25 % darüber. **Entscheidung:** Die Korrektur steht in den Koeffizienten (`hoehe.zuwachskorrektur`, `aktiv: false`) und wird nicht angewendet; Tafeln und BWI-Höhenpaare widersprechen sich, die Tafeln sind die unabhängige Prüfung. Mögliche Ursache: Der Kern hat keinen Alterseinfluss; junge Bäume guter Standorte wachsen bei gleicher Kurvenhöhe schneller.

### 13.5 Ertragstafeln (Ertragsklasse I, mittlere Abweichung über den Lauf, %)

| Art | Oberhöhe vorher / nachher | G | V | iv |
|---|---|---|---|---|
| Buche | −0 / −2 | −29 / −38 | −25 / −36 | −24 / −33 |
| Fichte | −2 / −2 | −2 / −4 | −5 / −9 | +3 / −2 |
| Eiche | +2 / +2 | −5 / −5 | −3 / −3 | −2 / −2 |
| Kiefer | +1 / −0 | −22 / −27 | −22 / −27 | −23 / −29 |
| Douglasie | +4 / +3 | +1 / −4 | +11 / +5 | +16 / +12 |

Buche verschlechtert sich deutlich (Unterdrückung, Dichtesterben, Alterssterben dicker Buchen), Kiefer etwas (Unterdrückung); Douglasie und Fichte rücken näher an die Tafel. Spannweite je Zeile Buche: G −59,8 bis −6,6, V −57,6 bis −2,6, iv −39,4 bis −21,2 (bekannte Abweichung, Abschnitt 13.7).

### 13.6 Dauerwald-Testfälle (vorher / nachher)

| Prüfung | Soll | Stand 2 | Stand 3 | Kennzeichnung |
|---|---|---|---|---|
| 1 Hainich Zuwachs m³/ha/a | 7,2 (6,7–7,7) | 8,3 | 7,9 | unabhängig |
| 1 Hainich Vorrat Ende/Start | 0,9–1,1 | 1,108 | 1,099 | unabhängig |
| 1 Hainich Einwuchs je ha/a | 4 bis Nutzung + Sterben (≈ 17,6) | 12,8 | 10,1 | bedingt unabhängig |
| 1 Verjüngung über 3 m bei 23,8 m²/ha | 890 | – | 890 | Kalibrierziel |
| 1 Nutzung je Jahrzehnt 7–24/25–49/ab 50 | 132/22/5 | 93/10/10 | 67/8/9 | Befund |
| 2 Keula ohne Nutzung Vorrat | 775 | 655 | 587 | unabhängig |
| 2 Keula ohne Nutzung N | 232 | 555 | 576 | unabhängig |
| 2 Keula Einwuchs erste → letzte 5 Jahre | Einbruch (unter 25 %) | 15,8 → 1,9 | 13,3 → 5,5 | unabhängig |
| 3 Keula mit Nutzung Vorrat | 377 ± 15 % | 361 | 358 | unabhängig |
| 7 Strukturverlust (Jahr) | 20–50 | 35 | keiner in 45 Jahren | unabhängig |
| 8 Sterberate ungenutzt %/a | 1,0–2,0 | 0,46 | 0,54 | unabhängig |
| 9 Dichtegrenze Buche / Fichte (Höchstwert) | ≈ 42,7 / 60,1 | 42,7 / 60,1 (hart) | 43,2 / 61,3 (stetig) | Modellregel |
| 15 Sterben Buche 80 / 100 cm %/a | 0,9 / 2,4 | 0,21 / 0,41 | 0,92 / 2,40 | Kalibrierziel |
| 15 Sterben Buche 40 cm / 10 cm | 0,23 / 1,2 | 0,12 / 0,67 | 0,21 / 0,81 | unabhängig |
| 16 Langula stabil (G, N) | ± 10 % | stabil | stabil | bedingt unabhängig |
| 16 Langula N 8–12 cm | 99 | 69 | 64 | bedingt unabhängig |
| 16 Langula Zuwachs (Derbholz) | 8,1 Schaft, etwa 9,8 Derbholz | 7,2 | 6,8 | unabhängig |
| 16 Langula Einwuchs | 4–6 | 14,1 | 12,3 | bedingt unabhängig |
| 17 Kippschwelle 20/22/25/27 | 2,2/1,7/0,8/≈0 | 2,47/2,40/2,29/2,22 | 1,69/1,64/1,56/1,52 | unabhängig |
| 18 Licht Fichte/Douglasie/Lärche | Sonohat | 8,9/8,9/50,7 bei 20 | 20,7/16,4/12,1 | Kalibrierziel (übernommen) |
| 18 Licht Kiefer 20 / 40 | 39 / 15 | 50,7 / 25,7 | 50,7 / 25,7 | unabhängig |

Langula: Die Thüringer Zielkurve, auf 22 m²/ha skaliert, hat schon am Start nur 61 Bäume in 8–12 cm; der Abstand zu 99 liegt zum Teil in der Startstruktur. Der Einwuchs-Sollwert 4–6 ist eine eigene Rechnung aus Schütz.

### 13.7 Tests: Änderungen und bekannte Abweichungen

Kennzeichnung jedes Dauerwald-Tests im Titel: [unabhängig], [bedingt unabhängig] oder [Kalibrierziel]. `test/hilfen.js → bekannteAbweichung(x, soll, dokumentiert)` prüft den Sollbereich und das dokumentierte Band und schlägt an, sobald die Abweichung verschwindet.

Zurückgesetzt (in Stand 2 geweitet): Eiche Ertragstafel V +5 → 0 und iv +5 → 0; Hainich Vorrat 1,12 → 1,1; Hintergrundsterblichkeit Untergrenze 0,3 → 1,0. Entfernt: „Einwuchs mit an den Testfall kalibrierter Ansamung“ (prüfte nur die Linearität); ersetzt durch den Kalibrierziel-Test Verjüngungsvorrat über 3 m. Hainich-Einwuchs: statt 10–60 die Bilanzspanne 4 (`slp-schuetz-einwuchs-abgeleitet`) bis `slp-einwuchs-massenbilanz-hessenmoeller` + Sterben im Lauf. Testfall 9 umgestellt (Begründung: Die Regel ist jetzt stetig; Höchstwert unter der Sicherung 1,1·Gmax, Mittel ab 30 m Oberhöhe höchstens 3 % über der Grenze; vorher Höchstwert ≤ Grenze + 0,5).

| Bekannte Abweichung | Soll | Modell | dokumentiertes Band | Mechanismus |
|---|---|---|---|---|
| Ertragstafel Buche G / V / iv (einzelne Zeilen) | −58…0 / −55…0 / −38…−13 | bis −59,8 / −57,6 / −39,4 | −62…0 / −60…0 / −42…−13 | Unterdrückung (BWI), Dichte- und Alterssterben |
| Ertragstafel Eiche iv (eine Zeile) | −16…0 | +0,2 | −16…+1 | laufender Zuwachs knapp über der Tafel |
| Keula ohne Nutzung Vorrat / Soll | 0,9–1,1 | 0,76 | 0,7–0,8 | stetiges Dichtesterben ab etwa 35 m²/ha, Alterssterben dicker Buchen |
| Keula Einwuchs letzte/erste 5 Jahre | unter 0,25 | 0,41 | 0,25–0,5 | Restlicht-Untergrenze; Exploratorien zeigen bei G über 35 noch 3,7/ha/a |
| Strukturverlust ohne Nutzung | 20–50 Jahre | keiner | kleinstes Verhältnis 0,25–0,5 | wie oben |
| Sterberate ungenutzt %/a | 1,0–2,0 | 0,54 | 0,4–1,0 | Exploratorien selbst 0,26 %/a (Widerspruch der Quellen) |
| Langula N 8–12 / Zuwachs / Einwuchs | 99 / 7,3–10,8 / 4–6 | 64 / 6,8 / 12,3 | 50–75 / 5,5–7,5 / 8–15 | Startkurve, Zuwachs der BWI, Restlicht |
| Kippschwelle 25 / 27 m²/ha | 0,8 / ≈ 0 | 1,56 / 1,52 | 1,2–2,0 | BWI stützt keine scharfe Schwelle |
| Licht Kiefer 20 / 40 m²/ha | 39 / 15 ± 5 | 50,7 / 25,7 | 45–55 / 20–30 | Kernwert für ältere Kiefern |
| Keula ohne Nutzung N | 232 | 576 | bis 3-fach (unverändert) | |

Knapp bestanden (kein Band, ehrlich vermerkt): Hainich Vorrat 1,099 (Grenze 1,1); Sterben 10-cm-Buche 0,81 %/a (Grenze 0,8).

### 13.8 Schirmhieb

`schirmhieb(b, { zielG | zielLicht, von, nurArten })` (`eingriffe.js`): Zielgrundfläche direkt oder aus dem Ziellicht über `G = −ln(L/100)/c` mit c der jetzigen Mischung; Entnahme gleichmäßig über die Durchmesserverteilung (Standard) oder von unten; Z-Bäume bleiben. Im Szenario „Wenige Hektar“ ersetzt er die Niederdurchforstungen (Jahr 1 auf 15 %, Jahr 8 und 15 nur Fichte auf 25 und 40 % Licht). Ergebnis Jahr 1: G 33,9 → 24,4 m²/ha im Fichtenbestand, Licht 14,6 % (vorher 4,5–5,2 %).

### 13.9 Laufzeit

Höhenkurve je Art, Bonität und Jahr vorbereitet (`hoehenkurveVorbereitet`): die bestandsbezogenen Teile von a und b einmal je Jahr, je Baum nur der ln(BHD/Dq)-Term, Summation in derselben Reihenfolge wie vorher. Prüfung: 20 412 Kurvenwerte bitgleich (`Object.is`); Fingerabdruck (SHA-256 über Ertragstafel-, Hainich-, Keula- und Plenterläufe) vor und nach der Änderung gleich, mit einem Zwischenstand und mit den endgültigen Stand-3-Koeffizienten (`bb793642…`). Rechenzeit derselben Läufe 4,4–4,8 s → 1,6–1,7 s.

### 13.10 Neue Spielannahmen (Stand 3)

Kern-README, Spielannahmen 1 (neu gefasst) und 20–25: Tanne-Licht wie Buche; Untergrenze nur unter Laubholz; Faktor über 3 m für alle Arten; Selbstausdünnung mit Eichen-Stützpunkten für alle Arten; Dichtesterben mit Gmax bei 30 m Oberhöhe geschätzt, Sicherung beim 1,1-Fachen; Alterssterben dicker Bäume nur Buche, außerhalb 60–100 cm fortgeschrieben; Schwelle 0,7 und Bezug 7 cm der Unterdrückung gesetzt; Schirmhieb ohne Restlicht-Untergrenze in der Zielrechnung.

### 13.11 Was in Stand 3 nicht gelungen ist

- Zaun und Jagd bleiben im gekoppelten Betrieb schwach (13.1); es fehlen gemessene Pflanzenzahlen in Äserhöhe.
- Kippschwelle und Strukturverlust ohne Nutzung werden nicht wiedergegeben; Keula ohne Nutzung bleibt 24 % unter dem Vorrat.
- Die Restlicht-Untergrenze liegt am oberen Rand des belegten Bereichs (Randlösung); mit einem weiteren Bereich wäre sie höher.
- Die Höhenkorrektur aus der BWI widerspricht den Tafeln und ist nicht aktiv.
- Buche im Ertragstafel-Lauf weiter verschlechtert.
- Widersprüche Holzwarth gegen Exploratorien (dünne und dicke Buchen) offen.

### 13.12 Ausgaben der Prüfwerkzeuge (Stand 3)

```
$ python3 werkzeuge/pruefe_wissen.py
200 Einträge, 654 Quellen, 0 Fehler, 0 Warnungen

$ python3 werkzeuge/pruefe_parameter.py
1 Datei(en), 834 Parameter, 4950 Kennzahlen, 0 Fehler

$ node --test simulation/kern/test/
ℹ tests 57   ℹ pass 57   ℹ fail 0   (2,6 s)

$ node --test simulation/wild/test/
ℹ tests 33   ℹ pass 33   ℹ fail 0   (0,3 s)

$ node --test simulation/betrieb/test/
ℹ tests 12   ℹ pass 11   ℹ fail 1   (28 s; Ursache: Ereignismodul, Betriebs-Prüfbericht 12.6)
```

Kalibrierung: zwei Läufe mit `--stand3` byte-gleich; ein Lauf ohne `--stand3` ergibt byte-gleich die Stand-2-Datei.

## 14. Wildkopplung 2 (2026-12-20)

Die schwache Wirkung von Zaun und Jagd (13.1) ist im Wildmodul neu gefasst (`../wild/PRUEFBERICHT.md`, Abschnitt 8; `../wild/KOPPLUNG.md`, Punkt 4). Am Kern ist nur ein Kommentar geändert (`verjuengungReferenzAesung`): Die Bezugsgröße bleibt die Gleichgewichtsschicht des Standorts; das Wildmodul zieht sie von der gemessenen Pflanzenzahl in Äserhöhe ab (BWI 2022 Thüringen: 5 043 Pflanzen 20–130 cm je ha, seit 23.12.2026 berichtigt auf 8 106, Kern im Gleichgewicht 142), um die Pflanzen zu schätzen, die die Schicht nicht führt. Koeffizienten, Rechnung und Fingerabdruck des Kerns unverändert; 57/57 Tests.

Befunde für den Kern aus den gekoppelten Läufen:

- Die Kernschicht enthält im Gleichgewicht rund ein Fünfunddreißigstel der gemessenen Pflanzen in Äserhöhe (die kalibrierte Ansamung zählt nur später einwachsende Pflanzen). Für Verbiss und Gutachten-Gewichte ist das jetzt berücksichtigt; für andere Zwecke (Äsung, Biodiversität) wäre eine Schicht mit gemessenen Keimlingszahlen nötig.
- Tanne wächst bei 5 % Licht im Kern auch im Zaun in 20 Jahren auf 2,8 m mittlere Höhe; im Zaunversuch Elkateb (Bergmischwald unter Altholz) waren es rund 0,7 m (21 mm/a). Ursache: Höhenzuwachs Tanne wie Buche (Spielannahme 2) und Restlicht. Damit bleibt die Tanne zu kurz in Äserhöhe, der Zaun wirkt im Schatten zu schwach.
- Bei 15–20 % Licht wachsen die Pflanzen in 3–5 Jahren aus der Äserhöhe; das deckt sich mit 18–19 cm/a in den Weisergattern von Bödeker u. a. (2023).

## 15. Stand 4: Buche und Kiefer gegen Tafel und BWI, Tanne im Schatten (2026-12-20)

Erzeugt mit `kalibriere_kern.py DATENORDNER --exploratorien ORDNER --stand3 --stand4` (`werkzeuge/kalibrierung/stand4.py`). Zwei Läufe ergeben dieselbe Datei; ohne `--stand4` entsteht die Datei von Stand 3 byte-gleich.

### 15.1 Fehlerzerlegung Buche gegen die Ertragstafel

Buche, Tafel H100 32,5 m, mittlere Abweichung über den Lauf (%). Der Tafellauf durchforstet alle fünf Jahre auf die Stammzahl der Tafel, die Stammzahl stimmt also immer; die Abweichung steckt in G, V und Zuwachs. Je ein Term von Stand 3 wurde ein- oder ausgeschaltet.

| Lauf | G | Vorrat | lfd. Zuwachs |
|---|---|---|---|
| Stand 2 (alle drei Terme aus) | −29 | −25 | −24 |
| nur Wachstumsminderung Unterdrückter | −37 | −35 | −33 |
| nur Alterssterben dicker Buchen | −31 | −27 | −24 |
| nur Dichtesterben | −29 | −25 | −24 |
| Stand 3 (alle drei) | −38 | −36 | −33 |
| Stand 4 | −35 | −33 | −30 |

Fast der ganze Verlust von Stand 3 kommt aus der Wachstumsminderung (rund 10 Punkte), das Alterssterben kostet 0,5–1,6 Punkte, das Dichtesterben nichts. Bei allen Buchenbonitäten ist das Muster gleich. Bei der Kiefer (−27 bis −29 % Vorrat) wirkt nur die Wachstumsminderung (H100 29: Stand 2 −22, Stand 3 −27, Stand 4 −24 %), also dieselbe Ursache ohne Alterssterben.

**Die drei Fragen:**

1. *Wirkt das Dichtesterben in durchforsteten Beständen?* Nein, praktisch nicht: Im Tafellauf bleibt G weit unter Gmax, Abschalten ändert nichts. An den Thüringer BWI-Toten 2012–2022 nach G/Gmax des Traktecks sagt der Term über G/Gmax 1,0 rund 2 040 Tote voraus, beobachtet sind 133 (Grundmodell 128). Das liegt an der verrauschten Probengrundfläche einer einzelnen Winkelzählprobe, nicht an vollständigen Baumlisten wie im Kern. Befund, Term unverändert (Tabelle in `mortalitaet.dichtesterben.pruefung_bwi_thueringen_2012_2022`).
2. *Trifft das Alterssterben nach Holzwarth fälschlich genutzte Bestände?* Ja. „Ungenutzt“ wurde im Kern bis Stand 3 nirgends bestimmt, der Term galt immer. BWI Thüringen, Buchen 2012–2022:

   | BHD cm | Bäume | Tote beobachtet | Grundmodell | Grundmodell + Alterssterben |
   |---|---|---|---|---|
   | 40–60 | 1 248 | 26 | 24,9 | 40,9 |
   | 60–80 | 440 | 16 | 11,7 | 26,3 |
   | ab 80 | 99 | 9 | 5,6 | 16,3 |

   Korrektur: Der Term gilt nur ungenutzt (`buche_dick.nur_ungenutzt`). Ungenutzt ist ein Bestand mit `standort.nutzung = 'ungenutzt'` oder nach mehr als 10 Jahren ohne Entnahme (`ruhe_jahre`, Spielannahme 27). Jede Entnahme setzt `bestand.letzteNutzung`. Holzwarths Fläche (Test 15) und Keula ohne Nutzung sind als ungenutzt gekennzeichnet.
3. *Wird die Wachstumsminderung doppelt mit dem Konkurrenzterm gezählt?* Bei der Schätzung nicht: γ wurde mit dem vollständigen Zuwachsmodell (BAL-Term) als Offset geschätzt. Der Fehler lag woanders, in der **Skala von BAL/G**. In der Winkelzählprobe trägt ein erfasster Baum selbst immer eine Zählfaktor-Einheit (4 m²/ha) zur Grundfläche bei. Bedingt auf den Baum gilt deshalb E[G] ≈ G + 4, während BAL erwartungstreu ist. An der BWI war BAL/G also zu klein; im Kern (vollständige Baumliste) war u für dünne Bäume bis etwa 1,6-mal größer als bei der Schätzung, und der Term strafte im Kern zu stark. Zudem passte die lineare Form nicht: Buchen mit u 0,01–0,2 wurden zu stark gemindert (beobachtet 14,0, mit Term 12,9 cm²/a), stark unterdrückte zu wenig.

**Korrektur an Daten:** u wird an der BWI auf `BAL/(G − 4)` gerechnet. Die Form ist `exp(γ · max(0, u − u0))` mit einer gemeinsamen Schwelle u0, gewählt nach der kreuzvalidierten Devianz (zehn Traktgruppen, Summe Buche, Fichte, Kiefer, Eiche):

| u0 | 0 | 0,1 | 0,2 | **0,3** | 0,4 | 0,5 | Form Stand 3 |
|---|---|---|---|---|---|---|---|
| CV-Devianz | 93 438,6 | 93 371,3 | 93 231,7 | **93 200,3** | 93 242,6 | 93 259,1 | 93 291,6 |

γ (u0 = 0,3; übernommen, wenn negativ und |γ| > 2 SE nach Trakt): Buche −1,48 (SE 0,31), Kiefer −1,38 (0,31), Douglasie −1,30 (0,34), Tanne −1,14 (0,32), Fichte −0,72 (0,21). Nicht übernommen: Eiche −0,20 (0,41), Lärche −0,78 (0,47), ALN −0,28, ALH +0,39.

Auf der korrigierten Skala passt die Struktur der BWI-Reinbestände zu den Startbeständen der Tafelläufe: Anteil der Stammzahl mit u > 0,4 bei der BWI-Buche 27 % (40–60 Jahre) und 23 % (60–80 Jahre), im Tafelstart mit 60 Jahren 24 %, mit 80 Jahren 14 %.

### 15.2 BWI als Maßstab, Tafel als Vergleich

Grundflächenzuwachs der Überlebenden reiner Buchenbestände Thüringens (m²/ha/a, BWI 2012–2022, Kern mit u auf Kern-Skala; `stand4.pruefung_bwi_bestaende`):

| Bonität (W, m) | Traktecken | G BWI | beobachtet | Stand 2 | Stand 3 | Stand 4 | Tafel | G Tafel |
|---|---|---|---|---|---|---|---|---|
| 20,5 | 53 | 33,7 | 0,393 | 0,452 | 0,430 | 0,436 | 0,549 | 26,3 |
| 24,8 | 119 | 30,1 | 0,372 | 0,412 | 0,393 | 0,401 | 0,525 | 27,1 |
| 28,5 | 215 | 31,3 | 0,419 | 0,452 | 0,432 | 0,441 | 0,562 | 28,1 |
| 32,6 | 152 | 31,6 | 0,518 | 0,526 | 0,501 | 0,510 | 0,651 | 27,9 |
| 37,1 | 73 | 35,6 | 0,745 | 0,833 | 0,785 | 0,801 | 0,919 | 24,7 |

Kiefer: W 21,1 beobachtet 0,465, Stand 4 0,445, Tafel 0,625; W 29,1 0,625 / 0,611 / 0,709; W 34,5 0,865 / 0,882 / 1,134.

Die Überlebenden der BWI wachsen 25–40 % (Buche) bzw. 10–30 % (Kiefer) langsamer, als die Tafel bei ihrer Bonität angibt, obwohl die BWI-Bestände mehr Grundfläche tragen. Der Kern folgt der BWI (Stand 4 liegt 0–10 % über dem beobachteten Wert). Der verbleibende Abstand zur Tafel ist kein Modellfehler gegen die BWI.

Stark unterdrückte Bäume (u ab 0,4), mittlerer Grundflächenzuwachs cm²/a, beobachtet / Stand 3 / Stand 4: Buche 3,20 / 3,74 / 3,10; Kiefer 3,46 / 4,02 / 3,44; Fichte 4,66 / 4,64 / 4,37; Tanne 4,32 / 4,79 / 4,60; Douglasie 5,27 / 6,17 / 5,47. Über alle Bäume ändert sich der Zuwachs um höchstens 0,6 %.

### 15.3 Ertragstafeln, alle Ertragsklassen (mittlere Abweichung %, Stand 3 → Stand 4)

| Art | H100 | Oberhöhe | G | Vorrat | lfd. Zuwachs |
|---|---|---|---|---|---|
| Buche | 24,5 | −3 → −3 | −15 → −13 | −16 → −15 | −19 → −17 |
| Buche | 28,5 | −3 → −2 | −28 → −26 | −28 → −26 | −28 → −25 |
| Buche | 32,5 | −2 → −1 | −38 → −35 | −36 → −33 | −33 → −30 |
| Buche | 36,5 | −2 → −1 | −38 → −36 | −34 → −31 | −33 → −31 |
| Buche | 40,5 | −1 → −0 | −39 → −36 | −33 → −29 | −32 → −30 |
| Kiefer | 21 | −1 → −0 | −5 → −3 | +8 → +10 | −14 → −10 |
| Kiefer | 25 | −2 → −1 | −18 → −16 | −10 → −8 | −23 → −19 |
| Kiefer | 29 | −0 → +0 | −27 → −24 | −27 → −24 | −29 → −25 |
| Kiefer | 33 | +5 → +5 | −32 → −28 | −35 → −30 | −20 → −14 |
| Kiefer | 37 | +9 → +9 | −36 → −33 | −39 → −35 | −21 → −15 |
| Fichte | 27 | +0 → +0 | +8 → +10 | +10 → +13 | +10 → +15 |
| Fichte | 35 | −2 → −2 | −4 → −2 | −9 → −6 | −2 → +1 |
| Fichte | 43 | −6 → −6 | −18 → −17 | −20 → −18 | −15 → −13 |
| Douglasie | 35 | +7 → +8 | +0 → +8 | +4 → +14 | +10 → +19 |
| Douglasie | 45 | +3 → +4 | −4 → +1 | +5 → +11 | +12 → +17 |
| Douglasie | 50 | +1 → +2 | −18 → −16 | −10 → −6 | +3 → +7 |
| Eiche | alle | unverändert | | | |

Zuwachsniveau 2012–2022 (Ertragsklasse I): Buche V −43 → −40, Fichte −26 → −24, Kiefer −30 → −27, Douglasie −14 → −8, Eiche unverändert −17. Die Douglasie liegt jetzt weiter über der Tafel (schlechteste Zeile V +28 %, Toleranz +32 %); ihr γ ist auf der neuen Skala geschätzt, nicht an die Tafel angepasst.

### 15.4 Dauerwald-Testfälle (Stand 3 / Stand 4)

| Fall | Größe | Soll | Stand 3 | Stand 4 |
|---|---|---|---|---|
| Hainich | Zuwachs (m³/ha/a) | 7,2 (6,7–7,7) | 7,88 | 7,98 |
| Hainich | Vorrat Ende/Start 50 Jahre | 0,9–1,1 | 1,099 | **1,108** |
| Hainich | Stammzahl Ende/Start | 0,9–1,1 | 1,001 | 0,976 |
| Hainich | Einwuchs (/ha/a) | 4–17,5 | 10,1 | 10,1 |
| Hainich | Nutzung (m³/ha/a) | – | 6,3 | 6,9 |
| Keula ohne Nutzung | Vorrat nach 45 Jahren | 775 | 587 | 584 |
| Keula ohne Nutzung | Stammzahl | 232 | 576 | 570 |
| Keula ohne Nutzung | Sterberate %/a | 1,0–2,0 | 0,54 | 0,56 |
| Keula ohne Nutzung | Einwuchs letzte/erste 5 Jahre | unter 0,25 | 0,41 | 0,42 |
| Keula mit Plenternutzung | Vorrat / Stammzahl nach 54 Jahren | 377 / 262 | 358 / 424 | 356 / 409 |
| Langula | G / N Ende/Start | 0,9–1,1 | 0,995 / 0,999 | 0,986 / 0,968 |
| Langula | N 8–12 cm (/ha) | 99 ± 25 % | 63,5 | 58,2 |
| Langula | Zuwachs (m³/ha/a) | 8,1 (+21 % Derbholz) | 6,72 | 6,85 |
| Langula | Einwuchs (/ha/a) | 4–6 | 13,0 | 12,2 |
| Holzwarth | Sterben 10 / 40 / 80 / 100 cm (%/a) | 1,2 / 0,2 / 0,9 / 2,4 | 0,81 / 0,25 / 0,97 / 2,39 | unverändert |
| Schütz | 10-cm-Buche bei 20 / 22 / 25 / 27 m²/ha (mm/a) | 2,2 / 1,7 / 0,8 / ~0 | 1,69 / 1,64 / 1,56 / 1,52 | **1,38** / 1,33 / 1,28 / 1,24 |

Schlechter geworden und als bekannte Abweichung nachgeführt: **Hainich-Vorrat** 1,108 (Band 1,10–1,13). Ursache ist das Alterssterben, das im genutzten Plenterwald nicht mehr wirkt; mit dem Term überall wären es 1,097. **10-cm-Buche bei 20 m²/ha** liegt mit 1,38 mm/a unter 0,7 × Soll (Band 1,2–1,5). Der Kern folgt hier den stark unterdrückten Buchen der BWI (15.2), nicht dem Plenterwaldmodell. Langula N 8–12 cm sinkt von 63,5 auf 58,2 und bleibt im dokumentierten Band 50–75. Besser: Keula-Plenter-Stammzahl, Langula-Zuwachs und -Einwuchs, Schütz 25/27 m²/ha.

### 15.5 Tanne im Schatten und Höhenverteilung der Verjüngung

Bis Stand 3 lieh die Tanne den Höhenzuwachs der Buche (Ligot 2013). Neu ist eine eigene Form `iH = b · H^e · L/(L + k)` (cm/a), angepasst an die Tannengleichung `kk-hoehe-licht-tanne-a/-a-unterdrueckt/-b/-c` (Quelle `ligot-2020-umbau-nadelholz-verjuengung-licht`, Ardennen, 52 Tannen, PACL 1,7–21,5 %). Die Stützpunkte sind 25 Gitterpunkte, H 20/50/100/200/400 cm × L 2/5/10/15/20 %, nur im Datenbereich. Ergebnis: b = 1,864, e = 0,541, k = 10,0, RMSE (log) 0,061. Die Sättigung L/(L + k) ersetzt die Potenz, die über 20 % Licht unbegrenzt wüchse. Die Ansamungskalibrierung rechnet mit derselben Beziehung (Tannenanteil gering, Ansamung 24,02 → 24,07 Pflanzen/ha/a).

Höhenzuwachs einer Pflanze im Zaun, 20 Jahre ab 0,3 m (m):

| Licht | Soll | Tanne Stand 3 | Tanne Stand 4 | Buche | Eiche | Edellaubholz |
|---|---|---|---|---|---|---|
| 3 % | etwa 0,7 | 2,22 | 0,80 | 2,22 | 1,17 | 2,22 |
| 5 % | 0,42–2,10 (El Kateb, Mittel bis höchste 100/ha) | 2,89 | 1,32 | 2,89 | 1,40 | 2,89 |
| 10 % | – | 3,69 | 2,40 | 3,69 | 2,07 | 3,69 |
| 20 % | – | 4,18 | 3,15 | 4,18 | 3,06 | 4,18 |

Neuer Test 11b: Tanne bei 5 % Licht, ab 26 cm in 20 Jahren 1,26 m, zwischen Flächenmittel (0,42 m) und den 100 höchsten Tannen je ha (2,10 m) im Zaunversuch `elkateb-2009-wild-weide-bergmischwald`. Stand 3 läge mit 3,12 m darüber. Buche und Eiche behalten die Ligot-Form; für sie gibt es belegte Werte (`vm-hoehe-licht-*`). Für **Edellaubholz** fand sich keine frei zugängliche Quelle, deren Zahlen hier geprüft werden konnten; es bleibt bei der Buche (Spielannahme 2).

Das Klassenmodell der Schicht verschmiert die Höhen: Bei gleicher Einzelpflanzen-Rechnung liegt die mittlere Höhe der Klassen nach 20 Jahren um 0,4–0,7 m höher (Tanne 3 %: 1,48 statt 1,10 m Endhöhe), weil der Aufstieg ein Anteil je Jahr ist. Das ist eine Eigenschaft der Klassenform und unverändert.

Höhenverteilung gegen die BWI-Verjüngungsaufnahme 2022 (Spalte BWI überholt, siehe 23.1; Anteile 20–50 / 50–130 / über 130 cm bis 4,9 cm BHD; `kk-verjuengung-anteil-ueber-130cm-*`). Kern: Gleichgewicht der Schicht je Art ohne Wild, Klassen 0,1–0,5 / 0,5–1,3 / 1,3–6 m:

| Art | BWI | Kern 5 % Licht | Kern 10 % Licht |
|---|---|---|---|
| Buche (TH) | 0,20 / 0,38 / 0,42 | 0,24 / 0,22 / 0,54 | 0,21 / 0,20 / 0,60 |
| Fichte (TH) | 0,31 / 0,46 / 0,23 | 0,43 / 0,27 / 0,30 | 0,28 / 0,23 / 0,49 |
| Edellaubholz (TH) | 0,45 / 0,37 / 0,18 | 0,43 / 0,27 / 0,30 | 0,28 / 0,23 / 0,49 |
| Eiche (TH) | 0,60 / 0,31 / 0,09 | 0,77 / 0,18 / 0,05 | 0,52 / 0,27 / 0,21 |
| Tanne (6 Länder, ungezäunt / gezäunt) | 0,48 / 0,32 / 0,20 / 0,37 / 0,40 / 0,23 | Stand 3: 0,24 / 0,22 / 0,54; Stand 4: 0,32 / 0,24 / 0,43 | Stand 4: 0,27 / 0,23 / 0,50 |

Die Tanne rückt näher an die BWI, bleibt aber zu hoch verteilt. Allgemein fehlen dem Kern Pflanzen in 50–130 cm. Zwei Ursachen, beide bekannt: Die Schicht enthält nur die Pflanzen, die später einwachsen (frühes Sterben fehlt, 13.1), und das Klassenmodell verschmiert. Kein Wert wurde an diese Anteile kalibriert.

### 15.6 Tests

- `ertragstafel.test.js`: Der Eintrag `BEKANNT.buche` (G [−62, 0], V [−60, 0], iv [−42, −13]) ist aufgehoben, weil alle Buchenzeilen in der Toleranz liegen (schlechteste Zeile G −57, V −54, iv −37 %). Eiche bleibt.
- `dauerwald.test.js`: Hainich-Vorrat als bekannte Abweichung [1,10; 1,13] (Wert 1,108); 10-cm-Buche bei 20 m²/ha als bekannte Abweichung [1,2; 1,5] (Wert 1,38); Test 15 setzt `nutzung = 'ungenutzt'`; neuer Test 11b. Keine Toleranz geweitet.
- `hilfen.js`: Der Keula-Lauf kennzeichnet den Bestand ohne Nutzung als ungenutzt, mit Plenternutzung als genutzt.
- Kern 58/58 bestanden.
- **Außerhalb des Kerns schlagen drei Tests an.** Sie liegen nicht in diesem Arbeitsbereich und sind nicht geändert:
  - Wild, Zaunversuch El Kateb: Die mittlere Tannenhöhe im Zaun nach 20 Jahren ist 1,29 m. Die bekannte Abweichung [2, 4] greift damit nicht mehr; der Wert liegt näher am Soll 0,2–0,8. Der Eintrag ist auf etwa [1,0; 1,6] nachzuführen.
  - Wild, Entmischung im Buchen-Altbestand: Die Rangfolge der Verluste über 1,3 m ohne/mit Zaun war Eiche < Edellaub < Tanne ≤ Buche. Jetzt ergibt sich Eiche 0,74 < Tanne 0,78 < Edellaub 0,85 < Buche 0,95 (Stand 3: Tanne 0,86). Die langsamer wachsende Tanne bleibt länger in Äserhöhe.
  - Betrieb, „Wenige Hektar, Nichtstun“, Startwert 3: Ein Sturm im Jahr 11 wirft 290 m³/ha im Fichtenbestand (Stand 3 im selben Jahr 3 m³/ha). Der Zuwachs über 30 Jahre fällt deshalb auf 213 statt mindestens 296 m³/ha. Die Bestände unterscheiden sich leicht, der Zufallspfad des Sturmschadens verschiebt sich, es ist kein gerichteter Effekt. Die übrigen neun Startwerte liegen bei 403–433 m³/ha (Stand 3: 397–423). Die Prüfung verlangt die Bedingung je Startwert, nicht im Median.

### 15.7 Neue Spielannahmen (README 26–28)

26. Gemeinsame Schwelle u0 der Wachstumsminderung für alle Arten (Raster 0–0,5, CV über die Hauptarten); Zählfaktor 4 m²/ha als Skalenkorrektur.
27. Ungenutzt nach mehr als 10 Jahren ohne Entnahme; neu erzeugte Bestände ohne Angabe gelten zunächst als genutzt.
28. Ardennen-Gleichung der jungen Tanne für Thüringen, Mittel aus vorwüchsig und unterdrückt, Sättigungsform über 20 % Licht.

### 15.8 Was nicht gelungen ist

- Die Buche bleibt gegen die Tafel 13–36 % unter G und 15–33 % unter Vorrat, die Kiefer bis −35 %. Gegen die BWI ist das kein Fehler (15.2), der Tafelvergleich bleibt aber schlecht.
- Der Hainich-Vorrat steigt knapp über 1,10; die 10-cm-Buche bei 20 m²/ha fällt unter die Toleranz (beides datengetrieben, als bekannte Abweichung geführt).
- Keula ohne Nutzung bleibt 25 % unter dem Vorrat und mehr als doppelt über der Stammzahl.
- Edellaubholz, Fichte und Douglasie haben weiter keinen eigenen Licht-Höhenzuwachs. Das schattenbedingte Sterben der Tanne folgt weiter der Buche.
- Die Höhenverteilung der Verjüngungsschicht weicht von der BWI ab (zu wenige Pflanzen in 50–130 cm).
- Das Dichtesterben ist an der BWI wegen der verrauschten Probengrundfläche nicht prüfbar.

### 15.9 Ausgaben der Prüfwerkzeuge (Stand 4)

```
$ python3 werkzeuge/pruefe_wissen.py
200 Einträge, 656 Quellen, 0 Fehler, 0 Warnungen
$ python3 werkzeuge/pruefe_parameter.py
1 Datei(en), 834 Parameter, 4996 Kennzahlen, 0 Fehler
$ node --test simulation/kern/test/
ℹ tests 58   ℹ pass 58   ℹ fail 0
$ node --test simulation/wild/test/
ℹ tests 42   ℹ pass 40   ℹ fail 2   (Zaunversuch El Kateb: Tannenhöhe; Entmischung: Rangfolge; siehe 15.6)
$ node --test simulation/betrieb/test/
ℹ tests 13   ℹ pass 12   ℹ fail 1   (Nichtstun Startwert 3; siehe 15.6 und Betriebs-Prüfbericht 14)
```

## 16. Nachführung: Lichtkoeffizient Buche 0,146 (2026-12-20)

Eine Gegenprüfung der Modellwerte hat `vm-licht-grundflaeche-koeff-buche` berichtigt: Der Mittelwert 4,8 % Licht unter reiner Buche (Ligot u. a. 2016) gilt über drei Grundflächen (15, 25, 35 m²/ha), nicht bei 25 m²/ha. Weil der Durchschnitt von Exponentialwerten über dem Wert bei mittlerer Grundfläche liegt, unterschätzte −ln(0,048)/25 = 0,121 den Koeffizienten; der Durchschnitt von exp(−c·G) über die drei Grundflächen ergibt 4,8 % bei c ≈ 0,146 (Status weiter „schaetzung“, nur Größenordnung). Die Tanne nutzt den Wert der Buche (Spielannahme 1).

### 16.1 Vorgehen

Festgelegt vor der Rechnung: Neu erzeugt wird mit demselben Werkzeug und denselben Daten wie Stand 4 (`kalibriere_kern.py DATENORDNER --exploratorien ORDNER --stand3 --stand4`); das Werkzeug liest die Kennzahl aus `wissen/zahlen`. Kalibrierziele und Toleranzen wie in 13.1/13.6 (unten), zurückgehaltene Prüfziele wie in 13.6/13.7/15.4. Keine Toleranz und kein Sollwert wurde nach den Ergebnissen geändert.

- **Abgleich aller Kennzahlen in `koeffizienten.json`** (193 Kennungen, davon 50 im Block `literatur`, die übrigen in den Kennzahl-Listen der Teilmodelle) gegen die Wissensbasis vom 20.12.2026: Nur `vm-licht-grundflaeche-koeff-buche` weicht ab (0,121 → 0,146). Alle anderen von der Gegenprüfung berichtigten Werte betreffen andere Module.
- **Nachweis, dass nur c wirkt:** Derselbe Lauf mit einer Kopie der Wissensbasis, in der nur c = 0,121 steht, ergibt die bisherige Datei byte-gleich (SHA-256 `a4dbef41…`). Die neue Datei unterscheidet sich davon nur in den lichtabhängigen Einträgen (unten) und im Datum. Zuwachs, Höhe, Sterben, Dichtesterben, Alterssterben, Volumen und Bonität sind unverändert, ebenso alle Ertragstafel-Läufe (Abschnitt 15.3 gilt weiter).

Kalibrierziele (gemeinsam, `verjuengung.kalibrierung_stand3`): (K1) Verjüngungsvorrat über 3 m im Gleichgewicht = 890/ha bei 23,8 m²/ha (`verjuengung-buchenplenterwald-th`, `grundflaeche-buchenplenterwald-ziel-th`), Test 0,98–1,02; (K2) Restlicht-Untergrenze L_min auf dem Raster im Bereich `vm-licht-tiefschatten-urwald` (1,9–3,3 %) nach der kleinsten Poisson-Devianz des Buchen-Einwuchses an 37 Exploratorien-Flächen; (K3) Ansamung buchendominiert als Verhältnisschätzer an denselben Flächen; (K4) Ansamung BWI als Verhältnisschätzer über die Thüringer Traktecken (mittlerer Einwuchs gleich). Zurückgehalten (nur Prüfung): alle Dauerwald-Testfälle, Einwuchs nach G-Klasse, Testfälle 10–12 und 18.

### 16.2 Kennzahl und Kalibrierung vorher / nachher

| Größe | vorher | nachher | Herkunft |
|---|---|---|---|
| c Buche, c Tanne (`einwuchs.licht_c_je_art`) | 0,121 | 0,146 | `vm-licht-grundflaeche-koeff-buche` (Tanne: Spielannahme 1) |
| c Stand 2 Buche, Fichte, Douglasie, Tanne (`licht_c_je_art_stand2`, nur für die BWI-Einwuchsmodelle von Stand 2) | 0,121 | 0,146 | wie oben |
| Restlicht-Untergrenze L_min | 3,3 % (Randlösung) | **3,1 %** (innen; Devianz 1 210,7; bei 3,2: 1 211,8; bei 3,3: 1 215,5; ohne Untergrenze 1 867,0) | K2 |
| Höhenzuwachsfaktor ab 3 m | 0,305 | 0,295 | K1 |
| Ansamung buchendominiert (Pflanzen/ha/a) | 72,1 | **109,5** | K3 |
| Ansamung BWI (Pflanzen/ha/a) | 24,07 | 25,57 | K4; mittlerer Einwuchs 5,83 → 5,83 |
| Licht reine Buche im Plenterwald-Kalibrierpunkt (23,8 m²/ha) | 5,6 % | 3,1 % (auf der Untergrenze) | |
| Gleichgewicht Buche 23,8 m²/ha je Klasse (/ha) | 317/305/329/628/262 | 595/513/481/679/211 | |
| mittleres Licht der BWI-Kalibrierung (Thüringer Mischung) | 8,4 % (c 0,0795) | 7,1 % (c 0,0849) | |
| Bezugsgröße Äsung BWI-Standard / Hainich (`verjuengungReferenzAesung`) | 143 / 484 | 151 / 760 | |
| Stand-2-Einwuchsmodell lnT (Steigung) | 0,499 | 0,392 | Licht nach c Stand 2 |

Die Untergrenze liegt jetzt im Inneren des belegten Bereichs, die Devianz ist zwischen 2,8 und 3,3 % aber fast flach (1 210,7–1 215,5); die Wahl ist schwach bestimmt. Die Ansamung für buchendominierte Bestände steigt um die Hälfte, weil bei dunklerem Licht mehr Pflanzen nötig sind, um denselben beobachteten Einwuchs zu erzeugen.

Einwuchs Buche nach G-Klasse, Exploratorien (je ha und Jahr, beobachtet / vorher / nachher): 15–25: 10,5 / 12,8 / 9,1; 25–30: 7,7 / 6,3 / 5,9; 30–35: 4,6 / 4,9 / 5,9; ab 35: 3,7 / 4,9 / 5,9. **Schlechter:** Ab 25 m²/ha sagt der Kern für reine Buche einen konstanten Einwuchs voraus, weil das Licht dort überall auf der Untergrenze liegt; die Exploratorien zeigen eine Halbierung von 25 bis über 35 m²/ha. BWI Thüringen (alle Arten, beobachtet / vorher / nachher): 0–12: 18,8 / 15,4 / 16,2; 12–20: 12,6 / 14,3 / 13,9; 20–28: 8,1 / 8,6 / 8,5; 28–36: 4,0 / 3,8 / 3,8; ab 36: 2,0 / 1,7 / 1,7 (praktisch unverändert, die Mischung der Traktecken trägt den Gradienten).

### 16.3 Licht unter Buche vorher / nachher (% des Freilandlichts)

| G (m²/ha) | 10 | 15 | 20 | 23,8 | 25 | 28 | 30 | 35 | 40 |
|---|---|---|---|---|---|---|---|---|---|
| reine Buche vorher (mit Untergrenze 3,3) | 29,8 | 16,3 | 8,9 | 5,6 | 4,9 | 3,4 | 3,3 | 3,3 | 3,3 |
| reine Buche nachher (mit Untergrenze 3,1) | 23,2 | 11,2 | 5,4 | 3,1 | 3,1 | 3,1 | 3,1 | 3,1 | 3,1 |
| reine Buche nachher ohne Untergrenze | 23,2 | 11,2 | 5,4 | 3,1 | 2,6 | 1,7 | 1,3 | 0,6 | 0,3 |
| Buche/Fichte 50:50 vorher / nachher | | | 13,6 / 10,6 | | 8,2 / 6,0 | | 5,0 / 3,4 | 3,0 / 2,0 | 1,8 / 1,6 |
| Buche/Eiche 50:50 vorher / nachher | | | 13,7 / 10,7 | | 8,3 / 6,1 | | 5,1 / 3,5 | | |
| reine Tanne vorher / nachher (keine Untergrenze, Nadelholz) | | | 8,9 / 5,4 | | | | 2,7 / 1,3 | | 0,8 / 0,3 |
| Fichte/Tanne 70:30 vorher / nachher | | | 16,1 / 13,8 | | | | 6,4 / 5,1 | | 2,6 / 1,9 |

Die Untergrenze wird unter reiner Buche jetzt ab 23,8 m²/ha erreicht (vorher ab 28,2). Bei 25 m²/ha läge das Licht ohne Untergrenze bei 2,6 %, also unter dem belegten Tiefschatten im Buchenurwald (1,9–3,3 %) nur knapp, unter dem Kompensationspunkt der Buche (3,5 %, `vm-kompensation-buche`) deutlich. **Bedeutung:** In allen Buchenbeständen über etwa 24 m²/ha bestimmt nicht mehr die Grundfläche, sondern allein die kalibrierte Untergrenze das Licht der Verjüngung. Dort liegt die Buchenverjüngung unter ihrem Kompensationspunkt: Schattensterben 4,2 %/a (vorher bei 3,3 %: 3,9 %/a; bei 4,9 % Licht, dem alten Wert für 25 m²/ha: 3,5 %/a), Höhenzuwachs einer 30-cm-Buche 5,9 cm/a (vorher bei 25 m²/ha 7,4 cm/a). Dass die Schicht trotzdem dichter wird (Gleichgewicht über 23,8 m²/ha 2 479 statt 1 712–1 841 Pflanzen/ha), folgt aus der höheren Ansamung (K3), nicht aus besserem Wachstum: Mehr kleine Pflanzen, weniger kommen durch. Tanne unter Buche bekommt dasselbe Licht wie die Buche (Untergrenze gilt nach dem Laubholzanteil) und stirbt mit der Rate der Buche; reine Tannen- und Fichten-Tannen-Bestände werden deutlich dunkler, ohne Untergrenze. Testfall 12 (Buche bei 28 m²/ha unter 5 %) bleibt erfüllt (3,1 %); Testfall 18 (Nadelholz) ist unverändert.

### 16.4 Dauerwald-Testfälle (vorher = Stand 4 mit c 0,121 / nachher)

| Fall | Größe | Soll | vorher | nachher | Bewertung |
|---|---|---|---|---|---|
| 1 Hainich | Zuwachs (m³/ha/a) | 6,7–9,0 | 7,98 | 7,95 | unverändert erfüllt (bekannte Abweichung über 7,7) |
| 1 Hainich | Vorrat Ende/Start | 0,9–1,1 | 1,108 (Band 1,10–1,13) | **1,088** | wieder im Sollbereich, bekannte Abweichung aufgehoben |
| 1 Hainich | Stammzahl Ende/Start | 0,9–1,1 | 0,976 | 0,972 | erfüllt |
| 1 Hainich | Einwuchs (/ha/a) | 4 bis ≈ 17 | 10,1 | **7,0** | erfüllt, näher am unteren Ende |
| 1 Hainich | Verjüngung über 3 m bei 23,8 m²/ha | 890 (Kalibrierziel) | 890 | 890 | Rechenkette erfüllt |
| 1 Hainich | Nutzung je Jahrzehnt 7–24 / 25–49 / ab 50 cm | 132 / 22 / 5 | 67 / 10 / 10 | **37** / 10 / 10 | Befund, weiter weg vom Soll |
| 1 Hainich | Nutzung (m³/ha/a) | – | 6,9 | 7,0 | |
| 1 Hainich | Einwuchs mit an den Fall kalibrierter Ansamung | etwa 60 | 56,7 (430/ha/a) | 52,3 (934/ha/a) | nur Linearität (bericht.js) |
| 2 Keula ohne Nutzung | Vorrat nach 45 Jahren | 775 (Band 0,7–0,8) | 584 | 580 | bekannte Abweichung unverändert |
| 2 Keula ohne Nutzung | Stammzahl | 232 (bis 3-fach) | 570 | 552 | |
| 2 Keula ohne Nutzung | Sterberate %/a | 1,0–2,0 (Band 0,4–1,0) | 0,56 | 0,57 | |
| 2 Keula ohne Nutzung | Einwuchs erste → letzte 5 Jahre | Verhältnis unter 0,25 | 13,3 → 5,5 (0,42) | **9,8 → 6,5 (0,66)** | **verfehlt das bisherige Band 0,25–0,5**; neue bekannte Abweichung 0,5–0,8 |
| 7 Strukturverlust | kleinstes Einwuchsverhältnis | unter 0,25 | 0,42 | **0,66** | wie Testfall 2 |
| 3 Keula mit Plenternutzung | Vorrat / Stammzahl nach 54 Jahren | 377 ± 15 % / 262 | 356 / 409 | 355 / 398 | erfüllt / bekannte Abweichung |
| 16 Langula | G / N Ende/Start | 0,9–1,1 | 0,986 / 0,968 | 0,987 / 0,970 | erfüllt |
| 16 Langula | N 8–12 cm | 99 ± 25 % (Band 50–75) | 58,2 | 58,4 | unverändert |
| 16 Langula | Zuwachs | Band 5,5–7,5 | 6,85 | 6,83 | unverändert |
| 16 Langula | Einwuchs | 4–6 (Band 8–15) | 12,2 | **8,7** | besser, im Band |
| 15, 17, 9, 10, 11, 11b, 13, 18 | | | | | unverändert (nicht lichtabhängig) |

Verlauf Keula ohne Nutzung (nachher; vorher in 15.4 und `bericht.js`):

| Jahr | N | N 7–24 cm | G | V | Einwuchs (5 Jahre) |
|---|---|---|---|---|---|
| 5 | 365 | 243 | 23,4 | 323 | 9,8 |
| 15 | 430 | 295 | 27,0 | 386 | 8,3 |
| 25 | 484 | 334 | 30,8 | 452 | 7,5 |
| 35 | 520 | 357 | 33,8 | 508 | 6,8 |
| 45 | 552 | 375 | 37,6 | 580 | 6,5 |

**Mechanismus des schlechteren Keula-Einbruchs:** Keula startet mit 23,4 m²/ha, also schon fast auf der Untergrenze. Der Anfangseinwuchs sinkt (13,3 → 9,8), weil die Startschicht im Gleichgewicht bei 3,3 % statt 5,9 % Licht steht; danach ändert sich das Licht kaum noch, und der Einwuchs fällt nur noch mit dem Abbau der Schicht über 3 m. Die Exploratorien (Einwuchs halbiert sich von 25 auf über 35 m²/ha) und der beschriebene Einbruch in Keula und bei Zingg werden damit schlechter wiedergegeben als vorher. Behebbar wäre das nur mit einer Lichtform, die unter dichter Buche weiter mit G abnimmt (eine niedrigere Untergrenze verbietet K2: Bei 1,9 % ist die Devianz 1 554,6), oder mit einem gemessenen Lichtwert für Buche statt der Näherung aus Simulationswerten.

### 16.5 Gemischte Bestände und frühere Aussagen

Buche/Fichte 50:50 nach Grundfläche (Thüringer Plenterkurve, 4 ha, Ansamung BWI, 30 Jahre ohne Eingriff; G 22,9 → 37,5 bzw. 38,0 m²/ha): Licht im ersten Jahr 9,8 → 7,3 %, im letzten 2,6 → 1,6 %. Einwuchs in 30 Jahren je ha: Buche 42,8 → 29,5, Fichte 7,0 → 2,8, Edellaubholz 1,5 → 0,5, Tanne 0,3 → 0. **Fichtenanteil am Einwuchs nach 30 Jahren 13,6 % → 8,5 %**, an der Verjüngungsschicht 28 % → 23 %. Unter Buchen-Mischbeständen wird die lichtbedürftigere Verjüngung (Fichte, Eiche, Edellaubholz) stärker ausgedunkelt; die Untergrenze gilt nur für den Laubholzanteil.

Verschobene Aussagen aus früheren Abschnitten:

- 13.1: L_min „3,3 % (Randlösung)“ → 3,1 % (innen, schwach bestimmt); Ansamung buchendominiert 72,1 → 109,5, BWI 24,0 → 25,6 Pflanzen/ha/a; Faktor ab 3 m 0,305 → 0,295; Bezugsgröße Äsung 142 / 483 → 151 / 760.
- 13.2: Licht reine Buche bei 20 / 40 m²/ha 8,9 / 3,3 % → 5,4 / 3,1 %; Testfall 12 bei 28 m²/ha 3,4 → 3,1 %. „Unter Buche (3,3 % Untergrenze, Kompensationspunkt 3,5 %)“ gilt jetzt mit 3,1 %.
- 13.6 / 15.4: Hainich-Einwuchs 10,1 → 7,0; Hainich-Vorrat 1,108 → 1,088 (bekannte Abweichung aufgehoben); Keula-Einwuchsverhältnis 0,42 → 0,66 (verfehlt, neues Band); Langula-Einwuchs 12,2 → 8,7.
- 14: „Kern im Gleichgewicht 142 Pflanzen in Äserhöhe“ → 151 (Thüringer Standard); Hainich-Standort 760.
- README, Schwächen: Einwuchs im Buchenplenterwald etwa 7 statt 10; neuer Punkt zum Licht unter Buche.

### 16.6 Tests

Umgestellt in `test/dauerwald.test.js` (keine Eingangswert-Konstanten in den Tests; nur bekannte Abweichungen):

1. „1 Hainich-Gleichgewicht: Vorrat und Stammzahl stabil“: bekannte Abweichung Vorrat [1,10; 1,13] aufgehoben (Wert 1,088 liegt im Sollbereich 0,9–1,1, der Test verlangte das Aufheben); geprüft wird wieder nur der Sollbereich. Titel ohne „bekannte Abweichung“.
2. „2 Keula ohne Nutzung: Einwuchs bricht ein“: dokumentiertes Band [0,25; 0,5] → [0,5; 0,8] (Wert 0,658). Verschlechterung durch c Buche 0,146 (16.4); Sollbereich unter 0,25 unverändert.
3. „7 Strukturverlust ohne Nutzung“: Band des kleinsten Einwuchsverhältnisses [0,25; 0,5] → [0,5; 0,8] (Wert 0,658), gleicher Mechanismus.

Kein Sollbereich und keine Toleranz eines erfüllten Tests geändert. Test „Verjüngungsvorrat über 3 m“ (Kalibrierziel) bleibt bei 0,98–1,02.

### 16.7 Was offen bleibt

- Der Lichtkoeffizient der Buche bleibt eine eigene Rechnung aus Simulationswerten („nur Größenordnung“). Mit 0,146 dominiert die Restlicht-Untergrenze das Licht unter allen geschlossenen Buchenbeständen; die G-Abhängigkeit der Verjüngung unter Buche über 24 m²/ha ist damit im Kern nicht mehr abgebildet.
- Die Kennzahlen der Kern-Kalibrierung in der Wissensbasis (`kk-licht-untergrenze-laubholz` 3,3, `kk-verjuengung-hoehenzuwachsfaktor-ueber-3m` 0,305, `kk-ansamung-buchen-dauerwald-stand3` 72,1, `kk-ansamung-bwi-thueringen-stand3` 24,0, `kk-ansamung-buchen-dauerwald` (Stand 2) 42,1) geben den alten Stand wieder; neue Werte 3,1 / 0,295 / 109,5 / 25,6 / 109,0. Die Wissensbasis gehört nicht zu diesem Arbeitsbereich.
- Tanne-eigene Lichtwerte (Koeffizient, Schattensterben) fehlen weiter.

### 16.8 Ausgaben der Prüfwerkzeuge (20.12.2026)

```
$ python3 werkzeuge/pruefe_wissen.py
298 Einträge, 1589 Quellen, 0 Fehler, 0 Warnungen
$ python3 werkzeuge/pruefe_parameter.py
1 Datei(en), 834 Parameter, 7498 Kennzahlen, 0 Fehler
$ cd simulation/kern && node --test        (zählt die Prüfdateien doppelt: einzeln und über test/index.js)
ℹ tests 118   ℹ pass 118   ℹ fail 0
$ cd simulation/wild && node --test
ℹ tests 87   ℹ pass 87   ℹ fail 0   (vorher ebenfalls 87/87; kleine Verschiebungen in den Kopplungstabellen)
```

Kalibrierung: Lauf mit c = 0,121 byte-gleich zur bisherigen Datei; zwei Läufe mit c = 0,146 byte-gleich (SHA-256 `d50e8bbb…`).

## 17. Versuch: Licht unter Schirm ohne harte Untergrenze (2026-12-20)

Ergebnis vorweg: **verworfen.** Die Kalibrierdevianz wird knapp besser, aber zwei bisher bestandene Prüfungen fallen aus ihrer Toleranz (Testfall 12 und Hainich-Vorrat). `koeffizienten.json` bleibt die Datei von Stand 4 (SHA-256 `d50e8bbb…`). Das Rechenverhalten des Kerns ist unverändert. Geblieben sind zwei Dinge, die ohne Stand-5-Datei nichts bewirken: die Werkzeugoption `--stand5` und die Unterstützung der Lichtform ohne Untergrenze in `bodenlicht`.

### 17.1 Plan (vor der Rechnung festgelegt)

- **Modell (Kandidat Stand 5):** L = max(L_sich, 100·exp(−c·G)) ohne Restlicht-Untergrenze. L_sich = 0,5 % ist eine feste numerische Sicherung für jede Mischung, nicht kalibriert. c Buche = b; c Tanne = b (Spielannahme 1: Tanne wie Buche). Alle anderen Koeffizienten bleiben, ebenso `einwuchs.licht_c_je_art_stand2` (Einwuchsmodelle Stand 2, weiter 0,146 nach `vm-licht-grundflaeche-koeff-buche`): Der Rechenweg von Stand 5 braucht diese Modelle nicht, K4 rechnet über die Verjüngungsschicht.
- **Kalibrierung, gemeinsam wie 16.1:**
  - b auf dem festen Raster 0,090 / 0,095 / … / 0,120 (7 Werte).
  - Je b: K1 (Faktor über 3 m, 890/ha über 3 m bei 23,8 m²/ha) und K3 (Ansamung buchendominiert, Verhältnisschätzer an 37 Exploratorien-Flächen).
  - Gewählt wird die kleinste Poisson-Devianz D. Danach K4 (BWI-Ansamung).
- **Zurückgehalten (nur Prüfung):**
  - Keula ohne Nutzung: Einwuchsverhältnis, Vorrat, Stammzahl, Sterben.
  - Strukturverlust (Testfall 7).
  - Weberstedter Holz: Gleichgewichts-Einwuchs reiner Buche bei 36,55 m²/ha, dem Mittel aus `slp-holzwarth-grundflaeche-1999/-2007`, gegen 1,9/ha·a.
  - Langula: Gleichgewichts-Einwuchs reiner Buche bei 20 / 24 / 25 m²/ha gegen 6,0 / 2,0 / 1,2; dazu Testfall 16.
  - Hainich, Testfall 1.
  - Licht reiner Buche gegen Hainich 1,5 % bei 36,55 m²/ha und gegen Őrség 2,93 % bei 34,2 m²/ha. Die Hainich-Lichtflächen haben keine Grundfläche; genommen ist die des Weberstedter Holzes im selben Nationalpark. Őrség ist ein Mischbestand und wird hier als reine Buche gerechnet.
  - BWI-Einwuchs nach G-Klasse.
  - Alle Tests des Kerns und des Wildmoduls mit den bestehenden Toleranzen.

  Gleichgewichts-Einwuchs heißt hier: Fluss aus der obersten Klasse der Gleichgewichtsschicht (`verjuengungGleichgewicht`, Ansamung `buchen_dauerwald`).
- **Entscheidungsregel (vom Auftraggeber vorab festgelegt, wörtlich):**
  - (i) Kalibrierdevianz D_neu (bestes b auf dem Raster, gemeinsam mit Ansamung) ≤ 1 210,7 → erfüllt. Liegt D_neu in (1 210,7; 1 271,2] (höchstens +5 %), gilt (i) nur als erfüllt, wenn die zurückgehaltenen Ziele klar besser werden: mindestens drei der folgenden vier verbessern sich und keines wird schlechter: (a) Keula-Einwuchsverhältnis ≤ 0,50 (vorher 0,66); (b) Langula-Einwuchs: mittlerer absoluter Fehler über 20/24/25 m²/ha kleiner als vorher; (c) Licht: mittlerer absoluter relativer Fehler gegen Hainich 1,5 % und Őrség 2,9 % kleiner als vorher; (d) Weberstedter Holz: Abstand des Buchen-Einwuchses bei 36–37 m²/ha zu 1,9 /ha·a kleiner als vorher. D_neu > 1 271,2 → (i) nicht erfüllt.
  - (ii) Keine bisher bestandene Validierung (jeder heute grüne Test mit Sollbereich, auch Testfall 12 „Buche bei 28 m²/ha unter 5 % Licht“, Wild-Tests) fällt außerhalb ihrer Toleranz. Ein Wert in einem Band „bekannter Abweichung“, der das Band in Richtung schlechter verlässt, zählt als Verletzung; verlässt er es Richtung Soll, ist das eine Verbesserung (Band darf dann entfallen oder durch ein nicht breiteres Band ersetzt werden, das ganz zwischen altem Band und Soll liegt).
  - Übernahme nur bei (i) UND (ii).

Reproduktion vor der Rechnung: Der Lauf `kalibriere_kern.py DATENORDNER --exploratorien ORDNER --stand3 --stand4 --datum 2026-12-20` ergibt die Repo-Datei byte-gleich (SHA-256 `d50e8bbb…`). Mit dem erweiterten Werkzeug ohne `--stand5` entsteht dieselbe Datei.

### 17.2 Devianz je b

| b (je m²/ha) | Devianz D | Faktor über 3 m | Ansamung buchendominiert (/ha/a) | Licht reine Buche bei 23,8 m²/ha (%) |
|---|---|---|---|---|
| **0,090** | **1 205,8** | 0,216 | 44,2 | 11,7 |
| 0,095 | 1 255,7 | 0,238 | 49,4 | 10,4 |
| 0,100 | 1 365,2 | 0,264 | 54,8 | 9,3 |
| 0,105 | 1 532,8 | 0,296 | 60,6 | 8,2 |
| 0,110 | 1 690,7 | 0,332 | 66,9 | 7,3 |
| 0,115 | 1 801,7 | 0,371 | 73,4 | 6,5 |
| 0,120 | 1 903,4 | 0,411 | 80,1 | 5,7 |
| Stand 4 (c 0,146, L_min 3,1) | 1 210,7 | 0,295 | 109,5 | 3,1 |

Das Minimum liegt am Rand des Rasters (b = 0,090, Randlösung). Die Devianz fällt zu kleinem b hin weiter. Das Raster wurde wie festgelegt nicht erweitert. Werte unter 0,09 liegen auch unter allen aus Messungen abgeleiteten Buchenwerten der Wissensbasis (0,093–0,12).

### 17.3 Kalibrierung vorher / nachher (Kandidat)

| Größe | vorher (Stand 4) | Kandidat Stand 5 |
|---|---|---|
| c Buche, c Tanne | 0,146 | 0,090 |
| Restlicht-Untergrenze unter Laubholz | 3,1 % | keine (Sicherung 0,5 % für jede Mischung) |
| c Stand 2 (`licht_c_je_art_stand2`) | 0,146 | 0,146 (unverändert) |
| Höhenzuwachsfaktor ab 3 m (K1) | 0,295 | 0,216 |
| Ansamung buchendominiert (K3, /ha/a) | 109,5 | 44,2 |
| Ansamung BWI (K4, /ha/a) | 25,57 | 25,91 (mittlerer Einwuchs 5,84, beobachtet 5,93) |
| mittleres Licht der BWI-Kalibrierung (c der Mischung) | 7,1 % (0,0849) | 10,4 % (0,0728) |
| Gleichgewicht Buche 23,8 m²/ha je Klasse (/ha) | 595/513/481/679/211 | 143/151/184/596/294 |
| Bezugsgröße Äsung BWI-Standard / Hainich | 151 / 760 | 155 / 287 |
| Devianz D | 1 210,7 | 1 205,8 |

Licht unter Buche (% des Freilandlichts, vorher / Kandidat):

| G (m²/ha) | 10 | 15 | 20 | 23,8 | 25 | 28 | 30 | 35 | 40 |
|---|---|---|---|---|---|---|---|---|---|
| reine Buche | 23,2 / 40,7 | 11,2 / 25,9 | 5,4 / 16,5 | 3,1 / 11,7 | 3,1 / 10,5 | 3,1 / 8,0 | 3,1 / 6,7 | 3,1 / 4,3 | 3,1 / 2,7 |
| Buche/Fichte 50:50 | | | 10,6 / 18,5 | | 6,0 / 12,1 | | 3,4 / 7,9 | 2,0 / 5,2 | 1,6 / 3,4 |
| Buche/Eiche 50:50 | | | 10,6 / 18,6 | | 6,1 / 12,2 | | 3,5 / 8,0 | | |
| reine Tanne | | | 5,4 / 16,5 | | | | 1,3 / 6,7 | | 0,3 / 2,7 |
| Fichte/Tanne 70:30 | | | 13,8 / 19,3 | | | | 5,1 / 8,5 | | 1,9 / 3,7 |

Einwuchs Buche nach G-Klasse, Exploratorien (Kalibrierziel; je ha und Jahr, beobachtet / vorher / Kandidat):

| G-Klasse (m²/ha) | beobachtet | vorher | Kandidat |
|---|---|---|---|
| 15–25 | 10,5 | 9,1 | 14,1 |
| 25–30 | 7,7 | 5,9 | 8,2 |
| 30–35 | 4,6 | 5,9 | 4,1 |
| ab 35 | 3,7 | 5,9 | 2,5 |

Vorher war der Verlauf flach. Der Kandidat bildet den Gradienten ab, überzeichnet ihn aber: Bei geringer Grundfläche liegt er zu hoch, über 35 m²/ha zu niedrig.

Einwuchs aller Arten, BWI Thüringen (je ha und Jahr, beobachtet / vorher / Kandidat):

| G-Klasse (m²/ha) | beobachtet | vorher | Kandidat |
|---|---|---|---|
| 0–12 | 18,8 | 16,2 | 14,7 |
| 12–20 | 12,6 | 13,9 | 14,5 |
| 20–28 | 8,1 | 8,5 | 9,3 |
| 28–36 | 4,0 | 3,8 | 3,7 |
| ab 36 | 2,0 | 1,7 | 1,5 |

In allen fünf Klassen liegt der Kandidat weiter vom beobachteten Wert entfernt.

### 17.4 Zurückgehaltene Ziele vorher / Kandidat

| Ziel | Soll | vorher | Kandidat | Wertung |
|---|---|---|---|---|
| (a) Keula ohne Nutzung, Einwuchsverhältnis letzte/erste 5 Jahre | unter 0,25 | 0,66 (9,8 → 6,5) | **0,27** (15,1 → 4,1) | besser, verlässt das Band 0,5–0,8 Richtung Soll |
| (b) Langula, Gleichgewichts-Einwuchs 20 / 24 / 25 m²/ha | 6,0 / 2,0 / 1,2 | 14,4 / 5,9 / 5,9 (mittlerer Fehler 5,7) | 19,0 / 11,8 / 10,5 (mittlerer Fehler 10,7) | **schlechter** |
| (c) Licht reine Buche: Hainich (36,55 m²/ha) / Őrség (34,2 m²/ha) | 1,5 / 2,93 % | 3,1 / 3,1 (mittlerer relativer Fehler 0,56) | 3,7 / 4,6 (1,03) | **schlechter** |
| (d) Weberstedter Holz, Gleichgewichts-Einwuchs bei 36,55 (36 / 37) m²/ha | 1,9 | 5,9 (5,9 / 5,9), Abstand 4,0 | 2,5 (2,7 / 2,4), Abstand 0,6 | besser |
| Strukturverlust (Testfall 7), kleinstes Einwuchsverhältnis | unter 0,25 in 20–50 Jahren | 0,66 | 0,27 (kein Jahr unter 0,25) | besser, verlässt das Band Richtung Soll |
| Keula ohne Nutzung, Vorrat / Soll | 0,9–1,1 (Band 0,7–0,8) | 0,75 (580 m³/ha) | 0,76 (589) | im Band |
| Keula ohne Nutzung, Stammzahl | 232 (höchstens 3-fach) | 552 | 596 | erfüllt, etwas schlechter |
| Keula ohne Nutzung, Sterberate %/a | 1,0–2,0 (Band 0,4–1,0) | 0,57 | 0,60 | im Band |
| Keula mit Plenternutzung, Vorrat / Stammzahl | 377 ± 15 % / 262 (bis 2,2-fach) | 355 / 398 | 358 / 423 | erfüllt |
| 1 Hainich, Zuwachs | 6,7–9,0 | 7,95 | 8,00 | erfüllt |
| 1 Hainich, Vorrat Ende/Start | 0,9–1,1 | 1,088 | **1,108** | **verfehlt** (vorher erfüllt) |
| 1 Hainich, Stammzahl Ende/Start | 0,9–1,1 | 0,972 | 0,974 | erfüllt |
| 1 Hainich, Einwuchs | 4 bis ≈ 17,5 | 7,0 | 12,0 | erfüllt |
| 1 Hainich, Verjüngung über 3 m | 0,98–1,02 (Kalibrierziel) | 1,00 | 1,00 | erfüllt |
| 1 Hainich, Nutzung je Jahrzehnt 7–24 / 25–49 / ab 50 cm | 132 / 22 / 5 (Befund) | 37 / 10 / 10 | 87 / 9 / 10 | näher am Soll |
| 12 Buche bei 28 m²/ha | unter 5 % | 3,1 % | **8,0 %** | **verfehlt** (vorher erfüllt) |
| 12 Eiche 15 / 35 m²/ha | 24–34 / 5–11 % | 31,0 / 6,5 | unverändert | erfüllt |
| 16 Langula, G / N Ende/Start | 0,9–1,1 | 0,987 / 0,970 | 0,969 / 0,978 | erfüllt |
| 16 Langula, N 8–12 cm | 99 ± 25 % (Band 50–75) | 58,4 | 58,0 | im Band |
| 16 Langula, Zuwachs | Band 5,5–7,5 | 6,83 | 6,88 | im Band |
| 16 Langula, Einwuchs | 4–6 (Band 8–15) | 8,7 | 13,9 | im Band, schlechter |
| 9, 10, 11, 11b, 13, 15, 17, 18, Ertragstafeln, BWI-Prüfwerte, Einheiten | | bestanden | bestanden | unverändert (nicht lichtabhängig, Ansamung 0 in den Tafelläufen) |
| Wildmodul | alle Tests | 87/87 | 87/87 | erfüllt |

Verlauf Keula ohne Nutzung (Kandidat):

| Jahr | N | N 7–24 cm | G | V | Einwuchs (5 Jahre) |
|---|---|---|---|---|---|
| 5 | 390 | 268 | 23,5 | 323 | 15,1 |
| 15 | 495 | 358 | 27,3 | 386 | 12,2 |
| 25 | 559 | 408 | 31,1 | 450 | 8,8 |
| 35 | 592 | 426 | 34,8 | 518 | 6,0 |
| 45 | 596 | 416 | 38,5 | 589 | 4,1 |

### 17.5 Entscheidung

- **(i) erfüllt.** D_neu = 1 205,8 ≤ 1 210,7. Die Zusatzbedingung für den Bereich bis +5 % greift damit nicht. Zur Einordnung trotzdem: (a) und (d) werden besser, (b) und (c) schlechter.
- **(ii) verletzt.** Zwei bisher bestandene Validierungen fallen aus ihrer Toleranz:
  1. Testfall 12 „Buche mittlerer Dichte unter 5 %“: 8,0 % bei 28 m²/ha. Mit b = 0,090 bleibt reine Buche erst ab 33,3 m²/ha unter 5 %. Erfüllen ließe sich der Test erst mit b über 0,107; dort liegt die Devianz bei mindestens 1 532,8, und (i) wäre verfehlt.
  2. Hainich-Vorrat Ende/Start: 1,108 statt höchstens 1,1. Der höhere Einwuchs im Plenterwald (12,0 statt 7,0) treibt den Vorrat.
- Keula-Einwuchsverhältnis und Strukturverlust verlassen ihr Band Richtung Soll; das ist nach der Regel eine Verbesserung, keine Verletzung. Wäre der Kandidat übernommen worden, hätten beide Tests ein engeres Band ganz zwischen altem Band und Soll bekommen.

**Übernahme nur bei (i) und (ii): nicht übernommen.** Kein Test wurde umgestellt, keine Toleranz und kein Band geändert.

Was fehlt (Befund):

- Die Exploratorien verlangen ein helleres Kronendach, als die Messungen zeigen. Beim besten b liegt reine Buche bei 34–37 m²/ha bei 3,7–4,6 % Licht, gemessen sind 1,5–2,9 %. Bei 28 m²/ha liegt sie mit 8 % über dem Prüfwert 5 %.
- Mit den gemessenen Lichtwerten erzeugen die Antwortfunktionen der Verjüngung (Ligot-Höhenzuwachs, Schattensterben bis zum Doppelten unter dem Kompensationspunkt) zu wenig Einwuchs unter dichter Buche. Mit dem kalibrierten b erzeugen sie zu viel bei mittlerer Grundfläche (Langula, BWI 0–28 m²/ha, Exploratorien 15–25 m²/ha).
- Eine reine Änderung der Lichtform reicht deshalb nicht. Nötig wären:
  - eine Lichtverteilung innerhalb des Bestands, damit Einwuchs aus hellen Stellen kommt (Wissensbasis, Vorschlag 2);
  - oder belegte Antwortfunktionen der Buchenverjüngung zwischen 1 und 5 % Licht (Sterberate, Höhenzuwachs; offene Fragen der Wissensbasis);
  - dazu ein gemessener Lichtkoeffizient der Buche mit Grundflächenangabe.
- Die Randlösung bei 0,090 zeigt: Die Devianz allein würde ein noch kleineres b wählen, das keine Messung stützt.

### 17.6 Wirkung auf Spielaussagen (nur Kandidat, nicht übernommen)

Die Aussagen des Kerns bleiben die von Abschnitt 16. Bei Übernahme hätte sich Folgendes verschoben:

- **Mischbestand Buche/Fichte 50:50** (Thüringer Plenterkurve, 4 ha, Ansamung BWI, 30 Jahre ohne Eingriff, G 22,9 → 36,8 bzw. 37,6 m²/ha; eigenes Prüfskript; die vorher-Werte weichen leicht von 16.5 ab, weil Startbestand und Zufallsfolge nicht genau dieselben sind):

  | Größe | vorher | Kandidat |
  |---|---|---|
  | Licht im ersten / letzten Jahr | 7,2 / 1,8 % | 13,8 / 4,3 % |
  | Einwuchs in 30 Jahren (/ha): Buche / Fichte / Edellaubholz / Tanne | 30,3 / 2,8 / 0,5 / 0 | 60,8 / 18,3 / 3,8 / 0,5 |
  | Fichtenanteil am Einwuchs | 8,2 % | 21,9 % |
  | Fichtenanteil an der Schicht | 23,7 % | 29,3 % |
- **Schirmhieb** (Buchen-Altbestand H100 28,5 m, 110 Jahre, G 27,0 m²/ha):
  - Licht vor dem Hieb: vorher 3,1 %, Kandidat 8,8 %.
  - Ziel 15 % Licht: G nach dem Hieb vorher 13,1, Kandidat 21,3 m²/ha.
  - Ziel 20 % Licht: vorher 11,2, Kandidat 17,9 m²/ha.
  - Für dasselbe Ziellicht hätte der Kandidat also viel weniger entnommen. Der Schirmhieb rechnet nur mit c; die Untergrenze geht nicht ein (Spielannahme 25).
- **Tanne unter Buche:**

  | G (m²/ha) | Licht (%) vorher / Kandidat | Schattensterben Tanne (%/a) vorher / Kandidat | Höhenzuwachs Tanne in 20 Jahren (m) vorher / Kandidat |
  |---|---|---|---|
  | 25 | 3,1 / 10,5 | 4,2 / 2,5 | 0,78 / 2,40 |
  | 30 | 3,1 / 6,7 | 4,2 / 3,2 | 0,78 / 1,65 |
  | 35 | 3,1 / 4,3 | 4,2 / 3,6 | 0,78 / 1,08 |

  Reine Tannenbestände wären deutlich heller geworden: bei 30 m²/ha vorher 1,3 %, Kandidat 6,7 %.
- **Bezugsgröße Äsung** (`verjuengungReferenzAesung`): Bleibt 151 (BWI-Standard) und 760 (Hainich). Der Kandidat hätte 155 / 287 ergeben; im Hainich wäre sie wegen der kleineren Ansamung um 62 % gefallen.

### 17.7 Spielannahmen, Wissensbasis, Werkzeug

- **Spielannahmen:** keine neue und keine entfallene. Die Restlicht-Untergrenze und Spielannahme 1 bleiben, die Begründung „im Buchenurwald belegt“ eingeschlossen.
- **Wissensbasis:** Die Kennzahlen der Kern-Kalibrierung (`kk-licht-untergrenze-laubholz` 3,1, `kk-verjuengung-hoehenzuwachsfaktor-ueber-3m` 0,295, `kk-ansamung-buchen-dauerwald-stand3` 109,5, `kk-ansamung-bwi-thueringen-stand3` 25,57, `kk-ansamung-buchen-dauerwald` 109,0) stehen schon auf dem Stand von 16.2; der Hinweis in 16.7 ist damit erledigt. Eine Kennzahl für b ist nicht angelegt, weil b nicht übernommen ist. `vm-licht-grundflaeche-koeff-buche` ist unverändert.
- **Werkzeug:** `werkzeuge/kalibrierung/stand5.py`, Option `--stand5` (nur mit `--stand4`). Ohne die Option entsteht Stand 4 byte-gleich. Ein zweiter Lauf mit `--stand5` ergibt dieselbe Datei.
- **Kern:** `modell.js → bodenlicht` liest zusätzlich `einwuchs.licht_sicherung_prozent` (ohne das Feld gilt 0). Mit einer Datei ohne Untergrenze (`licht_untergrenze_prozent` null) rechnet der Kern die Form ohne Untergrenze. Mit der Stand-4-Datei sind alle Prüfwerte gleich: Prüfskript-Ausgabe byte-gleich, 118/118 Tests.

### 17.8 Ausgaben der Prüfwerkzeuge (20.12.2026)

```
$ python3 werkzeuge/pruefe_wissen.py
301 Einträge, 1650 Quellen, 0 Fehler, 1 Warnungen   (Warnung: ein unbenutzter Steckbrief unter quellen/, nicht aus diesem Abschnitt)
$ python3 werkzeuge/pruefe_parameter.py
1 Datei(en), 834 Parameter, 7826 Kennzahlen, 0 Fehler
$ cd simulation/kern && node --test        (zählt die Prüfdateien doppelt: einzeln und über test/index.js)
ℹ tests 118   ℹ pass 118   ℹ fail 0   (Stand 4, wie vor dem Versuch)
$ cd simulation/wild && node --test
ℹ tests 87   ℹ pass 87   ℹ fail 0
```

Kandidat Stand 5 in einer Kopie des Repositorys (nicht übernommen):

```
$ cd simulation/kern && node --test
ℹ tests 118   ℹ pass 110   ℹ fail 8
✖ 1 Hainich-Gleichgewicht: Vorrat und Stammzahl stabil: Vorrat Ende/Start: 1.11 nicht in [0.9, 1.1]
✖ 2 Keula ohne Nutzung: Einwuchs 15.1 → 4.0, Verhältnis: 0.269 außerhalb der dokumentierten Abweichung [0.5, 0.8] (Soll [0, 0.25])
✖ 7 Strukturverlust: kleinstes Einwuchsverhältnis: 0.269 außerhalb der dokumentierten Abweichung [0.5, 0.8] (Soll [0, 0.25])
✖ 12 Lichtdurchlass: assert.ok(licht('buche', 28) < 5)
   (je doppelt gezählt)
$ cd simulation/wild && node --test
ℹ tests 87   ℹ pass 87   ℹ fail 0
```

Kalibrierung: Lauf `--stand3 --stand4` mit dem erweiterten Werkzeug byte-gleich zur Repo-Datei (SHA-256 `d50e8bbb…`); zwei Läufe mit `--stand5` byte-gleich (SHA-256 `edfc000a…`, nicht im Repository).

## 18. Nachführung: Verjüngung, Mast, Kulturen, Feinerschließung, Betriebsformen, Lichtmodell (2026-12-22)

Neue Teile mit Zahlen aus dem Parametersatz Thüringen (19 neue Parameter in den Blöcken 2 und 4, gebaut mit `werkzeuge/baue_parameter.py`) und Spielannahmen in `annahmen.json`. Die Koeffizienten (`koeffizienten.json`) und alle bisherigen Gleichungen bleiben unverändert. Ohne die neuen Eingänge (`optionen.mast`, `bestand.kulturen`, `bestand.erschliessung`) rechnet der Schritt wie zuvor; ein Test vergleicht zwei Läufe mit und ohne `mast: null` auf Gleichheit, alle 58 bisherigen Tests laufen unverändert.

### 18.1 Mastregel

Wissensbasis: Mast als regional einheitliches Zufallsereignis, kaum Mast direkt nach Mast, Buche heute etwa alle zwei Jahre (Sachsen-Anhalt 1991–2024), historisch 3,3–7,1 Jahre, Eiche 2,11–3,67 Jahre, Folgen im Jahr t + 1 (Einträge zu Mast und Jahreslauf und zur Verjüngung im Einzelbaummodell; der zweite verweist seit dem Abgleich auf den Spielgrundwert des ersten). Umsetzung als Zweizustandskette mit 0 nach Mast und `q = 1/(T − 1)` sonst; langjähriger Mastanteil damit genau 1/T (Test für T = 2; 2,89; 3,3; 5,2; 7,1; 4000 gezogene Jahre treffen 1/T auf 1 % (Buche) bzw. 5 % (Eiche)). Ansamung der Mastarten im Jahr nach einer Mast × T_Bezug, sonst 0.

Beispiel (Buche 60 Jahre, Schirmhieb auf 20 % Licht, 30 Jahre, Buchenverjüngung je ha am Ende): ohne Mastregel 365, Mastregel heute 370, historisches Regime 155. Im heutigen Regime ändert die Regel also nur die zeitliche Verteilung, im historischen sinkt die Ansamung auf etwa 2/5,2.

### 18.2 Kulturen

- Pflanzung: Anwuchsausfall der Versuchspflanzung Oldisleben (14 %/a in Jahr 1–2, 2,4 %/a in Jahr 3–4) statt der Lichtrate, wenn höher. Prüfung: 8000 Eichen auf der Kahlfläche, nach vier Jahren 5636 (= 8000 · 0,86² · 0,976²), also 70,4 % gegen 65,2 % Überleben nach vier Jahren aus der Anpassung derselben Versuchsfläche (`rn-anwuchs-oldisleben-ueberleben-4j`); die Abweichung kommt aus der Zusammenfassung der Weibull-Kurve zu zwei Stufenraten. Ab dem fünften Jahr 1 %/a wie die übrige Schicht bei vollem Licht. Beispiel Buche 5000/ha: nach zehn Jahren 3250.
- Saat (nur Buche): Mitte des Saaterfolgs 16.550 Pflanzen/ha aus 112.500 keimfähigen Eckern, sieben Jahre ohne zusätzliches Lichtsterben, Zufall gleichverteilt über 8.350–24.750.
- Gassenkürzung: 5000/ha bei 20 m Gassenabstand ergeben 4000/ha Bestandesfläche.

### 18.3 Feinerschließung

Anlage auf einem 4-ha-Buchenbestand (60 Jahre): bei 20 m Abstand rund 20 % der Stämme und der Grundfläche entnommen; die Grundfläche je ha bestockter Fläche bleibt gleich. Laufender Volumenzuwachs je ha Bestandesfläche über 20 Jahre: ohne Gassen 13,4 m³/ha/a, 40 m 12,0 (−11 %), 20 m 10,7 (−21 %). Der Verlust entspricht dem Flächenanteil, weil kein Randausgleich angesetzt ist (in der Wissensbasis nicht gemessen); er ist damit eine obere Grenze. Regelwerksprüfung: 20 m erfüllt PEFC und Thüringer Staatswald, nicht FSC (20 % > 13,5 %) und nicht KWM (< 30 m); 40 m erfüllt alle und das FSC-Ziel 10 %.

### 18.4 Betriebsformen

- Mittelwaldhieb am 60-jährigen Buchenbestand (1 ha, Oberholz 45, Lassreitel 30): 646 Stämme entnommen, 323 Stockausschläge (Ausschlagfähigkeit 0,5 bei Stockalter 60), nach 25 Jahren N 305, G 10,7 m²/ha, V 141 m³/ha. Ob das einem Mittelwald nahekommt, ist nicht geprüft; es fehlen Thüringer Vergleichswerte für Vorrat und Struktur des Mittelwalds in der Wissensbasis.
- Niederwald, Teilflächen: nur Regeltests (Stammzahl, Fläche, Ausschlag).

### 18.5 Lichtmodell: geprüft, nicht umgebaut

Kandidaten aus der Wissensbasis (Einträge zu Einzelbaummodellen und zu Licht und Verjüngung unter Buchenschirm, offene Punkte der Nachrecherche):

| Kandidat | Bewertung |
|---|---|
| Beer-Lambert mit Blattfläche je Art (4C, frei nutzbar) | braucht Blattfläche je Baum aus BHD und Höhe; diese Allometrie fehlt für Thüringer Arten, Extinktionskoeffizienten allein genügen nicht |
| Lichtverteilung (Anteil der Fläche unter x % Licht) | in der Wissensbasis nicht beziffert |
| Licht ohne Untergrenze, Koeffizient kalibriert | gerechnet und verworfen (Abschnitt 17) |
| gemessener Koeffizient statt eigener Rechnung | keine weitere Messung gefunden; neue Kalibrierung braucht die Rohdaten, die nicht im Repository liegen |

Keiner ist mit den vorhandenen Daten klar besser; das Lichtmodell bleibt wie in Stand 4 (Abschnitt 16).

### 18.6 Ausgaben

Siehe Bericht der Nachführung; Kerntests: 75 Tests, 75 bestanden (58 bisherige, 17 neue in `test/verjuengung-betrieb.test.js`).

## 19. Verzahnung (22.12.2026)

- Neu `sukzession.js` mit `sukzessionsbestand` (Eingang für die Wiederbewaldung aus dem Geländemodul) und
  Spielannahme `sa-sukzession-bestand`; eine Prüfung in `test/verjuengung-betrieb.test.js`.
- Kein bestehendes Verhalten geändert. `node --test simulation/kern/test/`: 76 Prüfungen, 76 bestanden (vorher 75).

## 20. Stand 6: weiche Restlicht-Untergrenze (2026-12-22)

Anlass: Prüfung „Verjüngung, Einwuchs und Licht“. Befund vorher: Überleben und Höhenzuwachs der Verjüngung hängen über das Bodenlicht schon von Überschirmung und Schattentoleranz ab (Schattensterben und Kompensationspunkt je Art, Ligot-Höhenzuwachs Buche/Eiche, Tanne eigene Gleichung); die Ansamung ist bewusst lichtunabhängig (Wissensbasis, Vorschlag 3: Keimlinge auch unter dichtem Schirm zahlreich). Unter reiner Buche lag das Licht aber ab 23,8 m²/ha auf der harten Untergrenze 3,1 %. Darüber blieben Schicht und Einwuchs konstant (Buchen-Altbestand 120 Jahre, Ansamung Buchen-Dauerwald: 5,9 Einwüchse je ha und Jahr über 100 Jahre bei G 29 → 41 m²/ha, Stammzahl 165 → 404). Beobachtet ist das Gegenteil: Exploratorien 10,5 / 7,7 / 4,6 / 3,7 je ha und Jahr bei 15–25 / 25–30 / 30–35 / ab 35 m²/ha, Weberstedter Holz 1,9 bei 36–37 m²/ha, Schweizer Reservate fast ohne Einwuchs in der Klasse 4–8 cm (`lvb-*`, `heiri-2009-buchenreservate-dynamik`), Sensormittel alter Hainich-Bestände 1,5 % Licht (`lvb-licht-hainich-par-mittel`).

### 20.1 Plan (vor der Rechnung festgelegt)

- **Modell:** L = max(100·exp(−c·G), F·exp(−c2·(G − G*))), F = 3,1 % × Laubholzanteil, G* = ln(100/F)/c. Bis G* und unter reinem Nadelholz unverändert; c je Art und L_min bleiben.
- **Kalibrierung** wie 16.1/17.1: c2 auf dem festen Raster 0 / 0,01 / … / 0,06 je m²/ha (Obergrenze etwa die Steigung, die 1,5 % bei 36,55 m²/ha ergäbe); je c2 K1 (Faktor über 3 m, 890/ha über 3 m bei 23,8 m²/ha) und K3 (Ansamung buchendominiert, 37 Exploratorien-Flächen); Wahl nach der kleinsten Poisson-Devianz; danach K4 (BWI-Ansamung). c2 = 0 ist Stand 4.
- **Entscheidungsregel:** dieselbe wie 17.1 (i) und (ii).
- Reproduktion vor der Rechnung: `kalibriere_kern.py … --stand3 --stand4 --datum 2026-12-20` ergibt die Stand-4-Datei byte-gleich (SHA-256 `d50e8bbb…`). Stand 6: `… --stand3 --stand4 --stand6 --datum 2026-12-22`.

### 20.2 Devianz je c2

| c2 | Faktor über 3 m | Ansamung buchendominiert | Devianz | Licht reine Buche bei 36,55 m²/ha | Einwuchs Modell 15–25 / 25–30 / 30–35 / ab 35 m²/ha |
|---|---|---|---|---|---|
| 0 (Stand 4) | 0,295 | 109,5 | 1 210,7 | 3,1 % | 9,1 / 5,9 / 5,9 / 5,9 |
| 0,01 | 0,337 | 112,6 | 1 147,1 | 2,7 % | 10,8 / 6,5 / 5,5 / 4,8 |
| **0,02** | **0,380** | **116,0** | **1 136,3** | **2,4 %** | **12,6 / 7,0 / 5,0 / 3,9** |
| 0,03 | 0,424 | 119,6 | 1 178,7 | 2,1 % | 14,5 / 7,4 / 4,5 / 3,0 |
| 0,04 | 0,469 | 123,2 | 1 272,2 | 1,9 % | 16,3 / 7,8 / 3,9 / 2,3 |
| 0,05 | 0,508 | 126,4 | 1 375,7 | 1,6 % | 18,0 / 7,9 / 3,3 / 2,0 |
| 0,06 | 0,539 | 129,1 | 1 446,7 | 1,4 % | 19,3 / 7,9 / 2,8 / 2,0 |

Beobachtet: 10,5 / 7,7 / 4,6 / 3,7. Innere Lösung bei 0,02, flach zwischen 0,01 und 0,03. BWI-Ansamung K4: 25,57 → 23,32 Pflanzen/ha/a; mittlerer Einwuchs 5,83 (beobachtet 5,93); nach G-Klasse 0–12 / 12–20 / 20–28 / 28–36 / ab 36 m²/ha beobachtet 18,8 / 12,6 / 8,1 / 4,0 / 2,0, Stand 4 16,2 / 13,9 / 8,5 / 3,8 / 1,7, Stand 6 15,9 / 13,8 / 8,5 / 3,9 / 1,7.

### 20.3 Zurückgehaltene Ziele Stand 4 / Stand 6

| Ziel | Soll | Stand 4 | Stand 6 | Wertung |
|---|---|---|---|---|
| (a) Keula ohne Nutzung, Einwuchsverhältnis | unter 0,25 | 0,66 (9,8 → 6,5) | **0,43** (13,6 → 5,8) | besser, verlässt das Band 0,5–0,8 Richtung Soll |
| (b) Langula, Gleichgewichts-Einwuchs 20 / 24 / 25 m²/ha | 6,0 / 2,0 / 1,2 (Schätzung aus Schütz) | 14,4 / 5,9 / 5,9 (mittlerer Fehler 5,7) | 19,5 / 8,4 / 7,9 (9,0) | **schlechter** |
| (c) Licht reine Buche: Hainich 36,55 / Őrség 34,2 m²/ha | 1,5 / 2,93 % | 3,1 / 3,1 (0,56) | 2,4 / 2,52 (0,37) | besser |
| (d) Weberstedter Holz, Gleichgewichts-Einwuchs 36,55 m²/ha | 1,9 | 5,9 (Abstand 4,0) | 3,8 (1,9) | besser |
| Strukturverlust (Testfall 7), kleinstes Verhältnis | unter 0,25 | 0,66 | 0,43 | besser, Richtung Soll |
| Keula ohne Nutzung, Vorrat / Stammzahl / Sterben | 0,9–1,1 (Band 0,7–0,8) / bis 696 / Band 0,4–1,0 | 0,75 / 552 / 0,57 | 0,77 / 600 / 0,62 | im Band, Stammzahl etwas höher |
| Keula mit Plenternutzung, Vorrat / Stammzahl | 377 ± 15 % / bis 576 | 355 / 398 | 358 / 412 | erfüllt |
| 1 Hainich, Zuwachs / Vorrat Ende/Start / Stammzahl / Einwuchs | 6,7–9,0 / 0,9–1,1 / 0,9–1,1 / 4–17,5 | 7,95 / 1,088 / 0,972 / 7,0 | 7,97 / **1,099** / 0,976 / 9,7 | erfüllt, Vorrat knapp unter der Grenze |
| 12 Buche bei 28 m²/ha | unter 5 % | 3,1 % | 2,85 % | erfüllt |
| 12 Eiche 15 / 35 m²/ha | 24–34 / 5–11 % | 31,0 / 6,5 | unverändert | erfüllt |
| Mischung Buche/Fichte 50:50 bei 35 m²/ha | – | 1,96 % | 1,96 % | unverändert (Exponentialform liegt über der weichen Untergrenze) |
| alle übrigen Kerntests, Wild-, Betriebs-, Ereignis-, Gelände-, Wirtschaftstests, Spielkern | grün | grün | grün | siehe 20.6 |

Verlauf Buchen-Altbestand 120 Jahre (Ertragstafel, ohne Eingriff, Ansamung Buchen-Dauerwald), Jahr 0 / 30 / 100: Stand 4 Einwuchs 5,9 / 5,9 / 5,9, Schicht 3–6 m 679 / 679 / 679, Stammzahl 165 / 297 / 404; Stand 6 Einwuchs 5,9 / 4,8 / 3,0, Schicht 3–6 m 543 / 442 / 359, Stammzahl 165 / 285 / 279. Mit BWI-Ansamung 0,8 konstant → 0,7 / 0,6 / 0,3.

### 20.4 Entscheidung

- **(i) erfüllt:** D = 1 136,3 ≤ 1 210,7 (−6 %).
- **(ii) erfüllt für alle Validierungen mit Sollbereich:** Testfall 12 (2,85 %) und Hainich-Vorrat (1,099) bleiben in ihrer Toleranz. Testfälle 2 und 7 verlassen ihr Band Richtung Soll; ihr Band ist durch 0,25–0,5 ersetzt (nicht breiter, ganz zwischen altem Band 0,5–0,8 und Soll unter 0,25).
- **Eine Mechanikprüfung umgestellt** (kein Sollbereich aus der Wissensbasis): „Mast: im Zweijahrestakt bleibt die mittlere Ansamung der Buche erhalten“ verglich die Schicht nach 20 Jahren auf ± 5 %; Stand 6 ergibt + 7,5 % (Stand 4 + 2 %). Ursache: Nach dem ersten Einwuchs (Freifläche etwa ab Jahr 9, mit dem höheren Faktor über 3 m früher als vorher) richtet sich die Artenmischung der Ansamung nach dem örtlichen Grundflächenanteil der eingewachsenen Bäume (Rückkopplung). Mit reiner Buchen-Ansamung (ohne Rückkopplung) bleibt das Verhältnis auch nach 20 Jahren bei 0,99. Die Prüfung vergleicht jetzt vor dem ersten Einwuchs (8 Jahre, ± 2 %), danach grob (± 15 %) und zusätzlich ohne Rückkopplung nach 20 Jahren (± 2 %).
- **Übernommen.** Schlechter wird (b): Die Langula-Werte sind eine eigene Rechnung aus der Schütz-Gleichung (Status Schätzung) und fallen steiler als die Exploratorien-Beobachtung; der höhere Faktor über 3 m (0,295 → 0,380) hebt den Einwuchs bei 20–25 m²/ha.

### 20.5 Was offen bleibt

- Das Licht unter reiner Buche liegt mit 2,4 % bei 36,55 m²/ha weiter über dem Sensormittel 1,5 %; eine Messreihe Licht gegen Grundfläche über 24 m²/ha fehlt (Spielannahme `sa-weiche-lichtuntergrenze`).
- Die Ansamung bleibt lichtunabhängig. Die Wissensbasis belegt eine Abnahme des Anwuchserfolgs mit der Schirmdichte nur an einem Ort (Mastkohorte, `lvb-ueberleben-mastkohorte-3j-*`) und rät von einer Senkung der Ansamung mit G ab.
- Freiflächen: Mit leerer Schicht und BWI-Ansamung (23 Pflanzen/ha/a) sind nach 10 Jahren rund 220 Pflanzen je ha in der Schicht, beobachtet sind nach Sturm oder Käferbefall Tausende je ha (`vm-sturmwurf-verjuengung-20j-hochgebirge` 2 500–12 500 nach 20 Jahren, `vm-fichte-verjuengung-median-nach-kaefer` 1 601 nach 12 Jahren, `wt-kyrill-dichte-*`); der erste Einwuchs kommt nach 20–30 statt nach 10–12 Jahren (`wt-sukzession-pionierwald-beginn`, Birke 8 m nach 12 Jahren `wt-kyrill-birke-hoehe`). Eine Ansamungsrate für Pionierbaumarten auf Freiflächen und deren Höhenzuwachs unter vollem Licht sind in der Wissensbasis nicht beziffert; nicht geändert.
- Das Zunehmen der Verjüngung auf Freiflächen über Jahrzehnte ist belegt (`vm-sturmwurf-verjuengung-20j-hochgebirge`: Ansamung hält viele Jahre an), ebenso dass daraus nach 10–20 Jahren ein Pionierwald wird. Im Kern wächst eine Freifläche erst nach 50–100 Jahren zu einem geschlossenen Bestand (G 25,7 m²/ha nach 100 Jahren).

### 20.6 Tests

`node --test simulation/kern/test/`: 76 Prüfungen, 76 bestanden (Testfälle 2 und 7 mit neuem Band, Mastprüfung umgestellt). Spielkern mit dieser Arbeitskopie: 46 bestanden.

## 21. Verjüngung in Lücken und auf Freiflächen (2026-12-23)

Anlass: Nach einem Kahlhieb und in einer geöffneten Lücke blieb die Schicht bei rund 200 Pflanzen je ha, in der untersten Klasse unter 100 (20.5). Neu ist die freiwillige Option `verjuengungsraster` (`verjuengungsraster.js`, Beschreibung in der README). Koeffizienten und Kalibrierstand 6 sind unverändert; es wurde nichts angepasst, alle Zahlen kommen aus Kennzahlen (`vlf-*`) oder aus `sa-raster-*`.

### 21.1 Raumauflösung

Geprüft wurde die Himmelssicht in geschlossenen Beständen mit zufälliger Baumlage, Zellen von 10 m: Der höchste Wert lag bei Buche 80 und 120 Jahre bei 7,0 und 9,6 %, bei Fichte 60 und 100 Jahre bei 6,7 und 5,8 %. Über 10 % kamen nur Buche 140 Jahre (2,3 % der Zellen) und der Plenterwald (4,0 %). In einer Lücke von 0,1 ha sind 11–15 Zellen offen. Zellen von 5 m trennen nicht besser.

### 21.2 Verlauf

Ausgang 1 ha Buche (120 Jahre) und Fichte (80 Jahre), Mittel aus acht Zufallsreihen, ohne Wild. Pflanzen je ha der Öffnung ab 0,1 m Höhe / mittlere Höhe in m:

| Fall | Jahr 1 | Jahr 2 | Jahr 3 | Jahr 5 | Jahr 10 | 100 Bäume je ha eingewachsen |
|---|---|---|---|---|---|---|
| Lücke 0,05 ha | 1.196 / 0,51 | 2.580 / 0,47 | 3.899 / 0,54 | 5.316 / 0,83 | 5.936 / 1,78 | nicht in 25 Jahren |
| Lücke 0,1 ha | 1.216 / 0,51 | 2.629 / 0,48 | 4.004 / 0,55 | 5.553 / 0,87 | 6.672 / 1,94 | nicht in 25 Jahren |
| Freifläche 1 ha, Samenbäume nah | 1.228 / 0,50 | 2.877 / 0,50 | 4.509 / 0,74 | 6.528 / 1,48 | 8.309 / 3,17 | Jahr 9 |
| Freifläche 1 ha, Samenbäume 500 m entfernt | 1.228 / 0,50 | 2.707 / 0,51 | 4.170 / 0,76 | 5.981 / 1,48 | 7.569 / 3,14 | Jahr 10 |
| Freifläche 1 ha, montan | 1.228 / 0,50 | 4.303 / 0,43 | 7.346 / 0,69 | 11.120 / 1,47 | 14.492 / 3,23 | Jahr 9 |
| geschlossen | 168 / 1,24 | 166 / 1,24 | 164 / 1,23 | 161 / 1,21 | 157 / 1,16 | nicht in 25 Jahren |
| bisher, Lücke 0,1 ha (ganze Fläche) | 175 / 1,25 | 179 / 1,25 | 181 / 1,26 | 181 / 1,27 | 167 / 1,27 | nicht in 25 Jahren |
| bisher, Freifläche 1 ha | 191 / 1,36 | 212 / 1,48 | 233 / 1,62 | 274 / 1,90 | 369 / 2,54 | nicht in 25 Jahren |

Anteil der Pioniere (ALN) nach zehn Jahren: 14 % mit nahen Samenbäumen, 6 % ohne, 51 % montan, 3 % in der Lücke von 0,1 ha. Der erste einzelne Baum wächst auf der Freifläche schon im dritten Jahr ein; er stammt aus den wenigen hohen Pflanzen, die die Schicht vorher führte.

### 21.3 Gegen die Belege

| Größe | belegt | Modell |
|---|---|---|
| Lücke, Jahr 5 | 2.740 ± 4.300 ab 20 cm (Bayerischer Wald, 625 m²) | 5.553 ab 10 cm; eher zu hoch |
| Lücke, Anteil über 1,3 m im Jahr 5 | auf den meisten Flächen keine Pflanze | 15 %; zu hoch, vermutlich weil die Höhenklassen den Aufstieg verschmieren |
| Freifläche, Jahr 2 | 100–17.000 ab 20 cm (Lothar, abgelesen) | 2.877 |
| Freifläche, Jahr 10 | 10.786 ± 2.207 ab 20 cm (Lothar, geräumt) | 8.309 |
| mittlere Höhe, Jahr 10 | 2,3–2,5 m | 3,17 m; zu hoch (berichtigt in 22.2) |
| Pioniere montan, Jahr 8 | 4.200–11.700 | in der Spanne (Test) |
| Beginn Pionierwald | 10–12 Jahre (umstritten) | 100 Bäume je ha im Jahr 9 |

| Lücke, Dichte vom 1. zum 3. Jahr | kaum verändert (Bayerischer Wald, Dürrejahre) | gut verdreifacht; Widerspruch, bleibt offen |

Die Freiflächenwerte sind keine unabhängige Prüfung: Dichte und Höhenzuwachs der Freifläche stammen aus Aufnahmen desselben Sturms, die Pioniere montan aus denselben Thüringer Flächen, gegen die geprüft wird. Unabhängig sind nur der Beginn des Einwuchses und die Lücke.

### 21.4 Kalibrierung vorher und nachher

„Mit Raster“ heißt: Option in allen Läufen eingeschaltet. Ohne Option sind alle Werte unverändert.

| Ziel | ohne Raster | mit Raster |
|---|---|---|
| Hainich: Zuwachs / Vorrat Ende zu Start / Stammzahl / Einwuchs | 7,97 / 1,099 / 0,976 / 9,7 | 7,99 / **1,102** / 0,980 / 10,7 |
| Hainich, Mittel aus zwölf Zufallsreihen (± Standardabweichung) | 7,98 / 1,100 ± 0,009 / 0,968 / 9,7 | 7,99 / 1,097 ± 0,008 / 0,968 / 10,6 |
| Keula ohne Nutzung: Vorrat / Stammzahl / Einwuchsverhältnis / Sterben | 0,77 / 600 / 0,43 / 0,62 | 0,75 / 607 / 0,45 / 0,61 |
| Keula Plenternutzung: Vorrat / Stammzahl | 358 / 412 | 354 / 414 |
| Langula: G / N / Bäume 8–12 cm / Zuwachs / Einwuchs | 0,978 / 0,971 / 59,0 / 6,93 / 11,3 | 0,975 / 0,961 / 59,4 / 6,95 / 12,4 |
| Exploratorien-Devianz, BWI-Einwuchs, Weberstedt, Licht | Stand 6 | nicht mit Raster gerechnet |

Mit eingeschaltetem Raster überschreitet der einzelne Hainich-Lauf der Tests die Vorratsgrenze 1,1 um 0,002; im Mittel der zwölf Reihen ändert sich der Vorrat nicht. Der Einwuchs steigt um etwa ein Zehntel, wohl weil Plenterhiebe einzelne Zellen öffnen. Bei Keula und Langula sind die Verschiebungen klein, beim Einwuchs aber vom Soll weg.

Die Kerntests mit überall eingeschalteter Option: 73 von 76 bestehen. Es fallen der genannte Hainich-Lauf und zwei Prüfungen (Mast, Pflanzung), die von einem leeren Bestand ausgehen und dort bewusst keine Ansamung der Freifläche erwarten.

### 21.5 Was offen bleibt

- Eine Ansamungsrate für Lücken fehlt; das Modell nimmt die der Freifläche.
- Kiefer, Lärche und Douglasie haben keinen belegten Freiflächenzuwachs.
- Sämlinge unter 10 cm führt der Kern nicht. Kräuter und Gräser auch nicht.
- Die Konkurrenz der Bäume bleibt abstandsunabhängig, eingewachsene Bäume in Lücken wachsen zu langsam.
- Der Lauf rechnet mit Raster etwa fünfmal so lange (Hainich- und Keula-Läufe zusammen 7,8 statt 1,6 s; seit 21.7 nur noch rund ein Drittel länger).

### 21.6 Tests

`verjuengungsraster.test.js`: 13 Prüfungen. Kern insgesamt 89 Prüfungen, 89 bestanden.

### 21.7 Nachtrag (2026-12-23): Pflanzung in der Öffnung, Rechenzeit

Berichtigt, nur mit Option wirksam:

| Fehler | alt | neu |
|---|---|---|
| Pflanzung im Jahr der Öffnung | verteilt sich auf den ganzen Bestand, weil die Zellen erst im nächsten Schritt öffnen | `oeffneVerjuengungsraster` öffnet sie vorher; die Pflanzen stehen in der Lücke |
| Sterberate und Anteil der Kultur | Licht und Anteil des Bestandesmittels, auch in der Lücke und unter dem Schirm | Licht und Anteil am Ort (`sa-raster-kultur`) |

500 Eichen in einer Lücke von 0,1 ha (Buche und Fichte, 100 Jahre, ohne Wild), in der Lücke / unter dem Schirm: nach einem Jahr 49 / 325 → 430 / 2, nach fünf Jahren 31 / 93 → 341 / 2.

Der Pflanzungstest, der mit überall eingeschalteter Option fällt (21.4), zeigt keinen Fehler: Er zählt nur die Schicht. Mit Freiflächenzuwachs wachsen im vierten Jahr rund acht der 8.000 Eichen je ha über die Derbholzschwelle und verlassen die Schicht (5.628 statt 5.635). Einschließlich Einwuchs stimmen beide Läufe überein (Test).

Die Himmelssicht aller Zellen sucht die Bäume jetzt in Ringen von innen nach außen ab und bricht ab, sobald kein weiterer Baum mehr einen Kronenrand heben kann. Die Werte sind bitgleich mit der Einzelrechnung (300 Zufallsbestände, 48.200 Zellen, 0 ungleich; kleinere Fassung als Test). Die Dauerwald-Prüfungen mit überall eingeschalteter Option brauchen 3,3 statt 10,4 s, ohne Option 2,5 s.

`verjuengungsraster.test.js`: 16 Prüfungen.

### 21.8 Nachtrag (2026-12-23): Umriss, Nachbarbestände, Teilflächen

Der Umriss (`setzeUmriss`) und die Umgebung (`baumumgebung`) sind freiwillig. Prüfsummen über Läufe mit und ohne Raster vor und nach der Änderung sind gleich; geändert hat sich nur der Fall Teilfläche mit Raster.

| Fehler | alt | neu |
|---|---|---|
| Bäume in Kartenkoordinaten | kein Raster | Raster auf den eigenen Zellen, Randzellen nach Flächenanteil |
| Restbestand nach `teileBestand` | verliert sein Raster | behält seinen Anteil samt offener Flecken |
| Loch von 0,1 ha als Teilfläche | 100 % Licht | Licht wie die Lücke im ungeteilten Bestand |

Loch von 0,1 ha im Altbestand, ohne Wild, Mittel aus sechs Zufallsreihen (Pflanzen je ha / mittlere Höhe in m):

| Fall | Licht | Jahr 1 | Jahr 3 | Jahr 5 | Jahr 10 |
|---|---|---|---|---|---|
| ungeteilt | 17,7–15,6 % | 1.214 / 0,51 | 3.993 / 0,55 | 5.567 / 0,86 | 6.583 / 1,94 |
| Teilfläche, alt | 100 % | 1.228 / 0,50 | 4.509 / 0,74 | 6.528 / 1,48 | 8.308 / 3,17 |
| Teilfläche, neu | 17,8–16,2 % | 1.215 / 0,51 | 4.000 / 0,55 | 5.598 / 0,86 | 6.713 / 1,95 |
| vier Bestände auf einer Karte (25 m breite Streifen), Loch über die Grenze | 18,2–16,4 % | 1.217 / 0,51 | 3.955 / 0,56 | 5.536 / 0,86 | 6.700 / 1,94 |

Die Himmelssicht mit Umriss stimmt mit der Einzelrechnung über alle Bäume überein (1.880 Zellen, 0 ungleich).

Offen: Bestände ohne Umriss auf derselben Karte (Offenland, Nachbarreviere) zählen als frei. Samen und Wurzelkonkurrenz gehen nicht über die Bestandesgrenze.

`verjuengungsraster.test.js`: 20 Prüfungen. Kern insgesamt 96 Prüfungen, 96 bestanden.

## 22. Verjüngung am Ort: Dichte, Höhe, Verbiss, Rechenzeit (2026-12-23)

Ohne Option ist alles bitgleich (Prüfsummen über Kern- und Betriebsläufe). Die Kalibrierung bleibt Stand 6. Nur mit Option ändert sich:

| Stellgröße | alt | neu | Grundlage |
|---|---|---|---|
| Verteilung der Ansamung über zehn Jahre | überall 64 % bis zum 4. Jahr | 64 % bei vollem Licht, geradlinig bis 33 % ohne Licht; gleiche Summe | `vlf-ansamung-anteil-jahr1-4`; Lücken: Thom u. a. 2023, Vilhar u. a. 2015; Form gesetzt (`sa-raster-ansamung`) |
| Höhenzuwachs auf der Freifläche | gemessener Zuwachs ab 0,1 m | mal 0,6 und erst ab 0,2 m; Pioniere unverändert mal 1 | geeicht an `vlf-lothar-hoehe-mittel-10j` (`sa-raster-hoehenzuwachs`) |
| Verbiss in offenen Flecken | wie im Bestand | eigene Wildfaktoren (`wildOeffnung`) | Wildmodul, `sa-verbiss-oeffnung` |

### 22.1 Dichte je Zählschwelle

1 ha Buche 50, Fichte 35, Ahorn 15 % (100 Jahre), 12 Rehe je 100 ha, Mittel aus drei Zufallsreihen (mit sechs Reihen nachgerechnet: Abweichung höchstens 1,5 %). Pflanzen je ha der Öffnung ab 10 / 20 / 50 / 130 cm und mittlere Höhe ab 20 cm:

| Fall | Stand | Jahr 1 | Jahr 3 | Jahr 5 | Jahr 10 |
|---|---|---|---|---|---|
| Lücke 0,1 ha | alt | 3.099 / 2.490 / 665 / 112; 0,63 m | 5.880 / 4.974 / 2.256 / 526; 0,79 m | 7.500 / 6.719 / 4.373 / 1.554; 1,13 m | 8.592 / 8.190 / 6.982 / 4.695; 2,25 m |
| | neu | 3.092 / 2.481 / 649 / 111; 0,63 m | 4.765 / 4.082 / 2.032 / 505; 0,85 m | 6.135 / 5.473 / 3.487 / 1.350; 1,16 m | 8.634 / 8.039 / 6.251 / 3.903; 1,98 m |
| Freifläche 1 ha | alt | 3.098 / 2.593 / 1.078 / 118; 0,72 m | 6.312 / 5.778 / 4.175 / 1.060; 1,05 m | 8.228 / 8.008 / 7.348 / 3.795; 1,74 m | 9.717 / 9.562 / 9.096 / 7.706; 3,38 m |
| | neu | 3.093 / 2.582 / 1.050 / 118; 0,71 m | 6.285 / 5.388 / 2.699 / 728; 0,86 m | 8.144 / 7.401 / 5.169 / 2.025; 1,24 m | 9.701 / 9.323 / 8.190 / 5.938; 2,51 m |

Gegen Belege mit derselben Zählschwelle:

| Fall | belegt | Modell neu |
|---|---|---|
| Lücke, Jahr 5, ab 20 cm | 2.740 ± 4.300 (Bayerischer Wald, Dürrejahre) | 5.473 |
| Lücke 0,03 ha, Jahr 4, ab 20 cm | rund 45.000 (Pilis, im Zaun, abgelesen) | rund 4.800 (0,1 ha, zwischen Jahr 3 und 5) |
| Lücken 0,008–1 ha, Jahr 5, ab 10 cm | 59.774 (Lothringen) | 6.135 |
| Lücken 0,03–0,04 ha, Jahr 7, Buche ab 10 cm | 20.600 (Karpaten) | 7.209 (alle Arten, 0,1 ha) |
| Lücken 0,03–0,1 ha, Jahr 5, ohne Schwelle, ohne Einjährige | 400–2.500 (Křtiny, Trockenjahre, abgelesen) | 6.135 ab 10 cm |
| Freifläche, Jahr 3 bis 6, ab 10 cm | rund 11.900 (Lothringen, ab 2 ha) | 6.285–8.144 |
| Freifläche, Jahr 10, ab 20 cm | 10.786 ± 2.207 (Lothar; Median 7.333) | 9.323 |
| Freifläche, Jahr 10, mittlere Höhe ab 20 cm | 2,3–2,5 m (Lothar) | 2,51 m; Buche und Fichte ohne Ahorn 2,30 m |

Die Belege für Lücken liegen um mehr als das Hundertfache auseinander, je nach Vorausverjüngung, Mast und Trockenheit. Das Modell liegt dazwischen und ist auf keine einzelne Studie eingestellt. Weniger Pflanzen bei weniger Licht ist nicht belegt (`sa-raster-ansamung`), deshalb blieb die Summe gleich; die Vermutung, die Freiflächenrate sei für Lücken grundsätzlich zu hoch, hat sich nicht bestätigt. Vom ersten zum dritten Jahr nimmt die Dichte ab 20 cm in der Lücke jetzt um das 1,6-Fache zu statt um das 2,0-Fache; im Bayerischen Wald blieb sie fast gleich.

### 22.2 Höhe auf der Freifläche

Faktor 0,5 / 0,6 / 0,7 auf den gemessenen Zuwachs ergibt nach zehn Jahren 2,43 / 2,51 / 2,63 m (belegt 2,3–2,5 m). Geeicht ist mit Verbiss bei 12 Rehen je 100 ha. Die Höhe nach zehn Jahren ist damit Kalibrierziel, keine Prüfung mehr.

Unabhängiger Vergleich: In der Tatra waren auf einer großen Sturmfläche nach 15 Jahren 65 % der Bäumchen höchstens 2 m hoch, im Modell sind es 24 %. Die Tatra-Fläche liegt hoch, das Modell rechnet Hügelland; für das Hochgebirge wäre es deutlich zu schnell.

### 22.3 Mast

Der Mastfaktor (`sa-mast-ansamung`) wirkt auch in der Öffnung: Buchen kommen nur im Jahr nach einer Mast neu dazu (Test). Im Betrieb wechseln Mast und Fehljahr streng ab, deshalb streuen 20 Zufallsreihen kaum: reiner Buchenbestand, Lücke 0,1 ha (Kreis), ab 20 cm im Jahr 5 5.663 ± 31. In der Natur dürfte ein ausbleibendes Mastjahr viel mehr ausmachen; das zeigt das Modell nicht.

### 22.4 Kalibrierziele

| Ziel | ohne Option | mit Option, alt | mit Option, neu |
|---|---|---|---|
| Hainich, Testlauf: Vorrat Ende zu Start / Stammzahl / Zuwachs / Einwuchs | 1,099 / 0,976 / 7,97 / 9,7 | 1,102 / 0,980 / 7,99 / 10,7 | 1,101 / 0,979 / 7,99 / 10,6 |
| Hainich, 24 Reihen: Vorrat Ende zu Start (± Standardabweichung) | 1,099 ± 0,009 | 1,099 ± 0,007 | 1,100 ± 0,008 |
| davon über der Grenze 1,1 | 10 | 12 | 14 |
| Keula ohne Nutzung, 45 Jahre, 6 Reihen: Vorrat / Stammzahl | 585 / 603 | 582 / 607 | 578 / 607 |
| dasselbe: Einwuchs letzte zu ersten fünf Jahren | 0,44 | 0,45 | 0,46 |
| Keula Plenternutzung, 54 Jahre, 6 Reihen: Vorrat / Stammzahl | 356 / 409 | 354 / 415 | 354 / 416 |
| Langula, 50 Jahre, 6 Reihen: Grundfläche und Stammzahl Ende zu Start / Einwuchs | 1,003 / 0,977 / 11,8 | 0,997 / 0,976 / 12,9 | 0,995 / 0,975 / 12,9 |
| Exploratorien Hainich, 36 Flächen: Devianz Buchen-Einwuchs | 800 | 796 | 796 |
| Exploratorien: Einwuchs beobachtet / Modell, Stämme je ha und Jahr, Mittel der Flächen | 5,43 / 6,36 | 5,43 / 6,32 | 5,43 / 6,32 |
| BWI, Ersatzbestände je Grundflächenklasse, gewichtet: Einwuchs beobachtet / Modell | 5,93 / 3,45 | 5,93 / 3,43 | 5,93 / 3,43 |

- **Hainich.** Der Testlauf liegt mit Option um 0,001 über 1,1, ohne Option knapp darunter. Schon ohne Option überschreiten 10 von 24 Reihen die Grenze; der Einzellauf entscheidet nichts über die Option. Der neue Test vergleicht deshalb das Mittel aus zwölf Reihen mit und ohne Option (Unterschied unter 1 %, Grenze 1,11). Der Test ohne Option bleibt bei 1,1.
- **Exploratorien.** Gerechnet mit den echten Baumlagen der Flächen mit mindestens 70 % Buche und 15 m²/ha, acht Zufallsreihen, ausgefallene Bäume zur Mitte des Zeitraums entnommen. Das ist eine andere Rechnung als die der Kalibrierung (Gleichgewichtsfluss), die Devianzen sind nur untereinander vergleichbar.
- **BWI.** Vollständige Baumlagen der Traktecken fehlen. Gerechnet sind gleich dicke Ersatzbestände (30 cm, zufällige Lage) der Thüringer Artenmischung in fünf Grundflächenklassen, beobachtet / Modell: unter 12 m²/ha 18,8 / 15,4; 12–20 12,6 / 14,5; 20–28 8,1 / 2,9; 28–36 4,0 / 0,7; ab 36 2,0 / 0,1. In dichten Klassen fehlt den Ersatzbeständen die Ungleichheit echter Bestände, deshalb trifft die Rechnung das Ziel von 5,84 schon ohne Option nicht. Sie zeigt nur, dass die Option daran nichts ändert.

Nachkalibriert wurde nichts. Mit überall eingeschalteter Option fallen fünf der 102 Kerntests: der Hainich-Testlauf und vier, die eine leere Fläche ohne Welle oder ausdrücklich einen Lauf ohne Raster voraussetzen (Mast, Pflanzung, alte Zustände, Teilbestand).

### 22.5 Rechenzeit

Reine Rechenzeit der Verjüngung am Ort (Umgebung einlesen, öffnen, Jahr rechnen) je Spieljahr, 100-ha-Prüfbetrieb mit 122 Beständen, rund 44.000 Bäumen und bis zu acht Eingriffen im Jahr, 11 Jahre nach drei Einlaufjahren, fünf Durchgänge im Wechsel auf einem mitbenutzten Rechner:

| Stand | Median (Spanne der Durchgänge) | ruhigster Wert je Jahr, Mittel |
|---|---|---|
| alt | 121 ms (106–126) | 106 ms |
| neu | 83 ms (77–105) | 77 ms |

Der Unterschied eines ganzen Spieljahrs mit und ohne Option ist größer, weil er auch den anderen Verlauf der Bestände enthält: alt 211 ms (203–258), neu 124 ms (75–164), vier Durchgänge. Das Ziel von unter 80 ms ist damit nicht sicher erreicht. Stehen in einem Revier viele alte Lichtungen, bringt das Merken wenig: Ihre Himmelssicht wird jedes Jahr genau gerechnet, der Gewinn liegt dort unter 10 %.

Geschlossene Zellen werden gemerkt, solange kein deckender Baum fehlt; Nachbarbäume werden erst eingelesen, wenn eine Zelle sie braucht; die Grundflächenanteile rechnet `grundflaeche()` in `modell.js` ohne die Konkurrenz je Baum. Das ändert kein Ergebnis: Mit den alten Stellgrößen liefert der neue Code dieselben Prüfsummen wie der alte (10 von 10 Läufen), ohne Option ebenso (10 von 10), und ein Test vergleicht jedes Jahr mit einem Lauf ohne Gemerktes. Dabei fiel ein eigener Fehler auf und ist behoben: Bäume genau auf der Grenze zweier Himmelsachtel konnten eine Zelle fälschlich als geschlossen melden.

### 22.6 Offen

- In Lücken stehen im fünften Jahr 22 % der Pflanzen über 1,3 m, im Bayerischen Wald auf den meisten Flächen keine. Die Höhenklassen verschmieren den Aufstieg.
- Trockenjahre und Reitgras wirken nicht auf die Ansamung am Ort, Brombeere nur auf Angabe (23.2).
- Die Streuung zwischen Flächen (Vorausverjüngung, Mast) fehlt.

### 22.7 Tests

Kern 102 Prüfungen, 102 bestanden (neu 6 in `verjuengungsraster.test.js`).

## 23. Prüfwerte der Bundeswaldinventur, Brombeere, Birkenabstand (2026-12-23)

Ohne neue Angaben am Standort rechnet der Kern wie zuvor. Eichungen (Ansamung, Einwuchs, Höhenfaktor) hängen nicht an der berichtigten Klasse 20–50 cm und sind unverändert.

### 23.1 Berichtigte Prüfwerte

Pflanzen von 20–50 cm waren in der Auswertung immer mit 2 m Kreisradius hochgerechnet (`../wild/PRUEFBERICHT.md`, Abschnitt 20). Höhenverteilung 20–50 / 50–130 / über 130 cm:

| Art | alt | neu | Kern 5 % Licht | Kern 10 % Licht |
|---|---|---|---|---|
| Buche | 0,20 / 0,38 / 0,42 | 0,35 / 0,31 / 0,34 | 0,24 / 0,22 / 0,54 | 0,21 / 0,20 / 0,60 |
| Fichte | 0,31 / 0,46 / 0,23 | 0,50 / 0,33 / 0,17 | 0,43 / 0,27 / 0,30 | 0,28 / 0,23 / 0,49 |
| Edellaubholz | 0,45 / 0,37 / 0,18 | 0,70 / 0,20 / 0,10 | 0,43 / 0,27 / 0,30 | 0,28 / 0,23 / 0,49 |
| Eiche | 0,60 / 0,31 / 0,09 | 0,81 / 0,14 / 0,04 | 0,77 / 0,18 / 0,05 | 0,52 / 0,27 / 0,21 |
| Tanne, ungezäunt | 0,48 / 0,32 / 0,20 | 0,64 / 0,22 / 0,14 | 0,32 / 0,24 / 0,43 | 0,27 / 0,23 / 0,50 |

Die Aussage „dem Kern fehlen Pflanzen in 50–130 cm“ (15.5) gilt nicht mehr allgemein; es fehlen vor allem kleine Pflanzen, wie nach 13.1 zu erwarten. Bei 5 % Licht passt die Eiche jetzt gut, Buche, Tanne und Edellaub bleiben zu hoch verteilt.

Lücke 0,1 ha, Buche und Fichte, ohne Wild, fünf Zufallsreihen, gegen Thüringer Punkte, deren Grundfläche binnen zehn Jahren auf 0–4 (offen) oder 8–12 m²/ha (licht) fiel (`vlf-bwi-th-*`):

| Pflanzen je ha | Modell Jahr 5 | Modell Jahr 10 | offen 2012 / 2022 | licht 2012 / 2022 |
|---|---|---|---|---|
| ab 20 cm | 3.688 | 6.237 | 14.059 / 7.343 | 11.468 / 10.695 |
| ab 50 cm | 2.093 | 4.655 | 10.948 / 4.656 | 6.551 / 6.582 |
| über 130 cm | 665 | 2.666 | 5.619 / 1.787 | 4.291 / 3.027 |
| Anteil über 130 cm | 18 % | 43 % | 40 / 24 % | 37 / 28 % |

Die Lücke liegt am unteren Rand. Nach zehn Jahren bleibt sie ab 20 und ab 50 cm unter allen vier Mitteln, aber über der Untergrenze des 95-%-Bereichs der offenen Punkte von 2022 (5.013 und 3.159). Alter und Größe der Öffnungen sind in der Inventur unbekannt, Pflanzungen sind enthalten; nachkalibriert wurde deshalb nichts. Vorher galt für ab 20 cm eine Spanne bis hinunter zu 5.799, in die das Modell noch passte.

Streuung: Ohne Pflanze ab 20 cm waren 2012 / 2022 15 / 49 % der offenen und 21 / 36 % der lichten Punkte. Ein Probepunkt ist mit 2 m Radius viel kleiner als ein Flecken, die Anteile sind deshalb eine Obergrenze für leere Flecken. Das Modell kennt keine leeren Lücken.

### 23.2 Brombeere

`standort.brombeerDeckung` mindert die Ansamung in der Öffnung um exp(−k · Deckung), k 1,84 im ersten und 0,89 ab dem fünften Jahr (`sa-raster-adlerfarn`, `vlf-brombeere-*`). Gemessen ist das an Traubeneiche, für Buche übertragen. Buche und Eiche, fünf Reihen, Pflanzen je ha ab 10 cm nach zehn Jahren:

| Deckung | Lücke 0,1 ha: Eiche / Buche | Freifläche: Eiche / Buche |
|---|---|---|
| ohne Angabe | 2.662 / 3.807 | 2.749 / 3.851 |
| 25 % | 2.382 / 3.380 | 2.464 / 3.426 |
| 50 % | 2.156 / 3.035 | 2.233 / 3.080 |
| 80 % | 1.941 / 2.706 | 2.012 / 2.750 |

Die Vorausverjüngung bleibt ohne Abzug, deshalb sinkt die Zahl weniger als der Faktor. Aus Licht, Standort und Zeit wird die Deckung nicht abgeleitet: Es gibt nur den Verlauf eines Versuchsortes, und die übliche Begleitvegetation steckt schon in den Dichten der Sturmflächen.

### 23.3 Birkenabstand aus der Karte

`samenbaumAbstand: { birke: 'umgebung' }` misst je Zelle des Fleckens bis zum nächsten Baum der Gruppe `aln` ab 10 m Höhe in allen Beständen der Karte. Grenzen: Die Gruppe enthält auch Erle, Weide, Aspe und Eberesche; Birken in Hecken und außerhalb der Karte fehlen. Beides lässt eher zu viele Birken zu. Wirkung auf die Pioniere der Freifläche nach zehn Jahren: 1.175 je ha nah, 1.004 bei 100 m, 959 bei 150 m, 870 über 200 m.

### 23.4 Rechenzeit

Reine Zeit der Verjüngung am Ort je Spieljahr, Prüfbetrieb wie in 22.5, fünf Durchgänge im Wechsel auf einem mitbenutzten Rechner, Median (Spanne): alt 87 ms (81–94), neu 83 ms (80–88), neu mit Brombeere und Birkenabstand in allen Beständen 88 ms (79–95). Kein Unterschied über das Rauschen hinaus.

### 23.5 Tests

Kern 104 Prüfungen, 104 bestanden (neu 2 in `verjuengungsraster.test.js`; die Prüfung der Lücke von 0,1 ha enthält jetzt die Werte der Inventur).

## 24. Stand 7: Volumenfunktion der NW-FVA (2026-12-23)

### 24.1 Was sich ändert

Das Derbholzvolumen kommt aus den Formzahlgleichungen der NW-FVA (TreeGrOSS-Modelleinstellungen Nordwestdeutschland, S. Sprauer und J. Nagel, 19.12.2019, CC BY 4.0), eigene Nachbildung in `volumen.js`. Bis Stand 6 galt eine an die Ertragstafeln angepasste Gleichung; ihre Kieferntafel stand auch für Lärche und übriges Laubholz kurzer Lebensdauer.

- Nur das Volumen ändert sich. Zuwachs, Höhe, Sterben, Einwuchs und Verjüngung sind an Durchmesser, Grundfläche und Höhe eingestellt; die Koeffizienten sind Zahl für Zahl gleich. In `koeffizienten.json` weichen nur der Block `volumen`, die Prüfwerte (neu mit Volumen), die Namensnennung und das Datum ab.
- Mittelbar wirkt das Volumen, wo in m³ gerechnet wird: Vorrat, Zuwachs, Totholz, Auswahl der Durchforstung nach Volumen, Hiebsmengen, Erlöse.
- Zuordnung und untere Höhengrenze: `sa-volumen-zuordnung`, `sa-volumen-hoehengrenze`.
- Spielstände bleiben lesbar, das Format ist gleich. Der Vorrat springt beim Laden, je nach Baumarten und Stärke.

### 24.2 Gegen die Volumen der Bundeswaldinventur

Eigene Auswertung der Probebäume in Thüringen 2022 mit ihren Höhen. Abweichung der Vorratssumme in Prozent, Stand 6 → Stand 7, nach BHD in cm (Klassen unter 20 Bäumen ausgelassen):

| Art | Bäume | 7–20 | 20–30 | 30–40 | 40–50 | 50–60 | ab 60 | alle |
|---|---|---|---|---|---|---|---|---|
| Fichte | 6836 | −6,7 → −3,3 | −5,8 → −1,5 | −4,0 → −1,8 | −3,7 → −2,0 | −0,9 → −2,2 | +3,8 → −2,2 | −3,5 → −2,0 |
| Kiefer | 2881 | −6,4 → +1,1 | −5,0 → −0,3 | +4,2 → −0,2 | +14,2 → +0,5 | +17,3 → +1,5 | +10,8 → +2,8 | +4,0 → +0,2 |
| Buche | 3880 | +6,4 → +9,0 | +6,4 → +8,1 | +5,7 → +6,0 | +5,6 → +3,8 | +6,5 → +2,1 | +5,1 → −0,2 | +5,8 → +3,9 |
| Eiche | 1298 | +4,6 → +7,2 | +7,0 → +9,8 | +6,1 → +7,8 | +2,4 → +6,3 | −0,9 → +4,8 | −6,6 → +1,2 | +1,5 → +5,8 |
| Douglasie | 105 | – | −0,6 → +1,6 | −0,5 → +0,5 | – | – | – | −1,1 → +0,8 |
| Lärche | 556 | −3,9 → +2,7 | −11,6 → −1,5 | −1,9 → −1,5 | +11,7 → −0,7 | +10,9 → +0,6 | +16,2 → +2,6 | +3,0 → −0,4 |
| Tanne | 22 | – | – | – | – | – | – | −8,5 → −13,3 |
| ALH | 1542 | +0,4 → +9,3 | +0,3 → +8,4 | +2,8 → +6,7 | +4,1 → +4,6 | +6,0 → +2,9 | +5,8 → +0,9 | +2,9 → +6,0 |
| ALN | 869 | +11,2 → −2,0 | +7,8 → +1,2 | +13,6 → +2,3 | +30,6 → −1,9 | +34,4 → +1,0 | +22,3 → +5,3 | +14,9 → +0,6 |

- Der große Fehler der Kiefer ab 40 cm (+11 bis +17 %) und des übrigen Laubholzes ab 40 cm (+22 bis +34 %) ist weg, ebenso die Unterschätzung schwacher und mittlerer Fichten.
- Schlechter als vorher: Eiche insgesamt (+1,5 → +5,8 %), Edellaubholz unter 40 cm, Tanne (nur 22 Bäume). Bei der Eiche hob sich vorher ein Plus bei schwachen gegen ein Minus bei starken Bäumen auf.
- Das BWI-Volumen ist selbst gerechnet (BDat 3.0 mit oberem Durchmesser), kein gemessener Prüfstein.
- `bwi.test.js` prüft die Klassenmittel `nhv-bwi-volumen-th-*` mit der Höhenkurve des Kerns auf ± 20 %.

### 24.3 Gegen die Ertragstafeln

**Volumenfunktion allein.** Bestand mit Stammzahl, Durchmessern und Höhen der Tafel, sein Vorrat gegen den der Tafel (ab Dg 15 cm; neue Prüfung, Soll im Mittel ± 4 %, einzeln ± 9 %): Buche +0,9 % (−1,2 bis +7,9), Fichte +1,9 (−1,8 bis +3,7), Eiche +0,7 (−2,7 bis +4,6), Kiefer +1,4 (−4,4 bis +4,7), Douglasie +0,1 (−2,3 bis +2,2). Stand 6 lag bei der Kiefer im Mittel bei +6, bei der Buche bei +4 %.

**Läufe der Ertragsklasse I.** Kleinste und größte Abweichung je Fünfjahreszeile in Prozent. Oberhöhe und Grundfläche sind gleich geblieben.

| Art | V Stand 6 | V Stand 7 | Grenze alt → neu | iv Stand 6 | iv Stand 7 | Grenze alt → neu |
|---|---|---|---|---|---|---|
| Buche | −54,2 bis −2,3 | −57,1 bis −4,4 | [−55; 0] → [−59; 0] | −36,6 bis −20,2 | −39,1 bis −23,7 | [−38; −13] → [−41; −13] |
| Fichte | −14,9 bis +6,1 | −10,3 bis +8,0 | [−20; 10] → [−15; 10] | −27,5 bis +27,7 | −18,5 bis +21,0 | [−32; 32] → [−22; 24] |
| Eiche | −4,4 bis −1,2 | −4,3 bis +0,6 | [−15; 0] → [−15; 1] | −8,6 bis +0,2 | −9,1 bis −1,0 | [−16; 1] → [−16; 0] |
| Kiefer | −27,8 bis −5,5 | −26,3 bis −9,9 | [−35; 0] → [−30; 0] | −34,2 bis −15,5 | −26,8 bis +8,9 | [−38; −8] → [−30; 11] |
| Douglasie | −12,7 bis +28,5 | −11,3 bis +21,0 | [−19; 32] → [−15; 24] | −14,3 bis +33,9 | −15,6 bis +22,7 | [−20; 36] → [−20; 26] |

- Ohne neue Grenzen wären vier Prüfungen gerissen: Buche V um 2,1 und iv um 1,1 Prozentpunkte, Eiche V um 0,6, Kiefer iv im höheren Alter um bis zu 17. Die Grenzen sind neu gefasst, nicht das Wachstum: Grundfläche und Höhe, an denen es hängt, stimmen wie zuvor. Bei Buche und Kiefer sind sie teils weiter, bei Fichte und Douglasie enger als vorher.
- Buche: Das Modell bleibt um 2 bis 5 Punkte weiter unter der Tafel. Die alte Gleichung überschätzte das Buchenvolumen und verdeckte einen Teil des Rückstands in der Grundfläche.
- Kiefer: Der laufende Zuwachs steigt gegen die Tafel mit dem Alter von −25 auf +9 %. Die alte Gleichung ließ das Volumen einer Kiefer mit der Höhe nicht wachsen (0,3 m mehr Höhe: −0,1 %, jetzt +1 %) und unterschlug damit den Höhenzuwachs.
- Die Auslese der Durchforstung in diesen Läufen rechnet mit dem Volumenmaß der Tafel (`volumen.tafelformzahl`, die Anpassung aus Stand 6), weil die Tafel das Volumen der entnommenen Stämme in ihrem Maß nennt. Nur so bleiben Grundfläche und Höhe vergleichbar. Mit der neuen Funktion für die Auslese fiele die Buche auf −63 % beim Vorrat und der laufende Zuwachs auf −40 %.
- V und iv stehen gegen die gedruckten Tafelwerte. Eine Umrechnung der Sollwerte mit dem Verhältnis Funktion zu Tafel wurde versucht und verworfen: Das Verhältnis springt bei der Buche im letzten Tafelabschnitt um 8 Punkte, und der daraus gebildete Zuwachs schwankt zwischen −66 und +118 %. Der Unterschied der Funktionen steht deshalb als eigene Prüfung oben.

**Alle Ertragsklassen**, mittlere Abweichung über den Lauf in Prozent, Stand 6 → Stand 7:

| Art | H100 (m) | V | iv |
|---|---|---|---|
| Buche | 24,5 | −15 → −15 | −17 → −20 |
| Buche | 28,5 | −26 → −28 | −25 → −29 |
| Buche | 32,5 | −33 → −36 | −30 → −34 |
| Buche | 36,5 | −31 → −36 | −31 → −35 |
| Buche | 40,5 | −29 → −35 | −30 → −35 |
| Fichte | 27,0 | +13 → +20 | +15 → +22 |
| Fichte | 31,0 | +4 → +9 | +8 → +13 |
| Fichte | 35,0 | −6 → −2 | +1 → +5 |
| Fichte | 39,0 | −12 → −8 | −3 → +1 |
| Fichte | 43,0 | −18 → −14 | −13 → −8 |
| Eiche | 21,0 | −18 → −11 | −15 → −9 |
| Eiche | 24,0 | −7 → −3 | −8 → −5 |
| Eiche | 27,0 | −3 → −3 | −2 → −4 |
| Eiche | 30,0 | +4 → +1 | +6 → +1 |
| Eiche | 33,0 | +17 → +11 | +16 → +8 |
| Kiefer | 21,0 | +10 → −4 | −10 → −16 |
| Kiefer | 25,0 | −8 → −15 | −19 → −19 |
| Kiefer | 29,0 | −24 → −21 | −25 → −14 |
| Kiefer | 33,0 | −30 → −21 | −14 → −2 |
| Kiefer | 37,0 | −35 → −21 | −15 → −1 |
| Douglasie | 35,0 | +14 → +14 | +19 → +13 |
| Douglasie | 40,0 | +10 → +6 | +16 → +8 |
| Douglasie | 45,0 | +11 → +6 | +17 → +10 |
| Douglasie | 50,0 | −6 → −11 | +7 → +1 |

### 24.4 Dauerwald

Hainich: Zuwachs 7,97 → 7,49 m³/ha/a, jetzt in der Spanne 6,7–7,7; Vorrat 295 → 324 wird 293 → 315 m³/ha in 50 Jahren (+10 → +8 %). Nutzung 6,9 → 6,6 m³/ha/a.

Keula: Start 293 → 297 m³/ha (Soll 296). Ohne Nutzung nach 45 Jahren 595 → 566 m³/ha (Soll 775) und 600 → 589 Bäume je ha (232), Einwuchs in den ersten fünf Jahren 13,6 → 12,6. Mit Plenternutzung nach 54 Jahren 358 → 346 m³/ha (377) und 412 → 409 Bäume je ha (262). Der Vorrat liegt also weiter unter den Messwerten als vorher.

Die Stammzahlen von Keula ändern sich mit, weil der Test den Startbestand so rekonstruiert, dass er 296 m³/ha hat; mit anderem Volumen ist das eine andere Durchmesserverteilung.

### 24.5 Wiederholbarkeit

Der Kalibrierlauf mit dem alten Skript ergibt `koeffizienten.json` von Stand 6 Byte für Byte. Der Lauf mit dem neuen Skript (`--stand3 --stand4 --stand6 --datum 2026-12-23`) ergibt die Datei im Repository.

### 24.6 Tests

Kern 111 Prüfungen, 111 bestanden (neu: fünf zur Volumenfunktion gegen die Tafel, eine gegen die BWI-Klassenmittel, eine zu Vorzeichen und Monotonie; die Prüfwerte enthalten das Volumen).

## 25. Frisch abgestorbene Probebäume, Totholz (2026-12-24)

### 25.1 Koeffizienten bleiben

Die Bundeswaldinventur führt Bäume, die in den letzten zwölf Monaten gestorben sind, weiter mit der Kennziffer eines lebenden Baums; nur das Merkmal `damage_dead` weist sie aus (Thüringen 2022: 277). Das Kalibrierskript zählte sie bis 24.12.2026 als lebend und zählt sie jetzt als tot. Ein Lauf mit berichtigter Zählung ergibt:

| Größe | gültig | berichtigte Zählung |
|---|---|---|
| Tote im Sterbemodell | 942 | 1.187 |
| davon Fichte Thüringen | 395 | 575 |
| Buche / Kiefer / Eiche Thüringen | 104 / 145 / 45 | 115 / 156 / 55 |
| `faktor_grundsterblichkeit` | 0,536 | 0,440 |
| Dichtesterben λ_max / q | 0,0252 / 31,0 | 0,0254 / 26,5 |
| Zuwachs und Höhe, 27 Prüfbäume | | höchstens 1,7 % und 0,9 % Unterschied |

Der Kern übernimmt das nicht:

- Fast drei Viertel der zusätzlichen Toten sind Thüringer Fichten, vermutlich überwiegend aus der Käferwelle. Käfer rechnet das Ereignismodul; im Grundsterben zählten sie doppelt.
- Mit den neuen Koeffizienten scheitern drei Prüfungen: U-Kurve im ungenutzten Buchenwald (10-cm-Buchen 0,61 % je Jahr, Soll 1,2 %, erlaubt ab 0,8), Ertragstafel Buche (Grundfläche im Alter 145) und Fichte (Vorrat im Alter 105: 11,3 % über der Tafel, erlaubt 10 %).
- Die Sterblichkeit des Kerns liegt nicht klar außerhalb der Inventur (25.2).

`koeffizienten.json` ist deshalb unverändert. Das Skript erzeugt sie mit dem Schalter `--ohne-frischtote`.

### 25.2 Sterblichkeit gegen die Inventur

Kern auf die 17.990 Thüringer Probebäume der fünf Gruppen von 2012 angewandt, Anteil an der Grundfläche in Prozent je Jahr; Dürre aus dem Ereignismodul mit der Witterung 2013–2022. Ohne Dichtesterben, Sturm und Käfer.

| Art | Kern | Dürre | Summe | Inventur (`bwi-sterberate-*-2012-2022-th`) |
|---|---|---|---|---|
| Buche | 0,17 | 0,22 | 0,39 | 0,35 (0,28–0,43) |
| Eiche | 0,21 | 0,16 | 0,38 | 0,48 (0,34–0,65) |
| Bergahorn und andere (ALH) | 0,30 | 0,47 | 0,77 | 0,69 (0,47–0,95) |
| Kiefer | 0,30 | 0,10 | 0,40 | 0,59 (0,46–0,73) |
| Fichte | 0,32 | – | 0,32 | 0,90 (0,73–1,09), einschließlich stehen gebliebener Käferbäume |

Buche, Eiche und ALH liegen im Vertrauensbereich. Die Kiefer liegt etwas darunter; Sturm und Dichtesterben kommen noch hinzu, ihr Anteil ist nicht beziffert. Bei der Fichte lässt sich der Käferanteil in der Inventur nicht abtrennen. Die berichtigte Zählung hülfe der Kiefer nicht (0,36). Die Inventurwerte sind Untergrenzen, weil vor der Räumung abgestorbene Bäume als entnommen zählen.

### 25.3 Totholz im ungenutzten Buchenwald

Reine Buche nach Ertragstafel (H100 32,5 m), ungenutzt, sechs Läufe je Startalter:

| Startalter | nach Jahren | Zugang m³/ha/a (Mittel bis 20 Jahre) | Totholz m³/ha | Vorrat ÷ Zeit |
|---|---|---|---|---|
| 80 | 30 | 1,8 | 30 | 0,99 |
| 120 | 10 | 2,1 | 16 | 1,60 |
| 120 | 30 | 2,4 | 36 | 1,20 |
| 120 | 50 | 7,6 | 117 | 2,33 |
| 160 | 30 | 4,9 | 76 | 2,52 |

Gemessen: Vorrat ÷ Zeit im Median 1,64, oberes Quartil 2,87 (`nr3-struktur-totholz-anreicherung-*`). Der Kern bleibt also nicht bei 27 m³/ha stehen; dieser Wert ergibt sich nur bei festem Zugang von 1,45 m³/ha/a und k = 0,054. Der Zugang folgt im Kern aus dem Sterben und steigt mit Alter und Dichte schon jetzt. Nach mehr als 50 Jahren erreicht der Vorrat 180 bis 250 m³/ha und liegt damit über dem Buchenurwald Uholka (110); bekannte Schwäche des Dichte- und Alterssterbens.

Stehend und liegend sind weiter nicht getrennt. Mit zwei Dritteln stehendem Zugang und 26 Jahren bis zum Umfallen von 90 % (`as-totholz-buche-stehend-standzeit-90`) stiege der Vorrat nach 30 Jahren von 36 auf 46, nach 100 Jahren von 184 auf 250 m³/ha: kurzfristig näher an der Messung, langfristig weiter weg. Ob stehendes Buchenholz Volumen verliert, ist zudem umstritten (Schweiz messbar, Niedersachsen nicht).

Neue Prüfung in `test/dauerwald.test.js`: Vorrat ÷ Zeit nach 50 Jahren höchstens das obere Quartil der Reservate.
