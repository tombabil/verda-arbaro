# Prüfbericht Simulationskern

Stand: 2026-12-19. Koeffizienten: `koeffizienten.json`, erzeugt mit `werkzeuge/kalibrierung/kalibriere_kern.py` aus den BWI-Rohdaten (Länder: Thüringen; für Douglasie und Tanne zusätzlich Niedersachsen, Hessen, Bayern, Sachsen und Sachsen-Anhalt). Alle Zahlen in diesem Bericht lassen sich mit `node simulation/kern/test/bericht.js` und der Koeffizientendatei nachrechnen. Wo der Kern abweicht, steht es hier; die Tests prüfen gegen diese dokumentierten Toleranzen.

## Kurzfassung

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
| Kiefer | −5 … +10 | −35 … −5 | −35 … 0 | −38 … −8 |
| Douglasie | −8 … +12 | −19 … +18 | −19 … +32 | −20 … +36 |

## 5. Dauerwald-Testfälle

Buchenplenterwald nach der Thüringer Zielkurve N = 473,91·d^(−4/3) (Zieldurchmesser 65 cm), 4 ha, Thüringer Mittelbonität der Buche, Samen aus der Umgebung nur Buche (Hainich und Keula liegen in Buchenwald), Verjüngung zu Beginn im Gleichgewicht, Plenterhieb alle 5 Jahre auf die Zielkurve.

| Fall | Größe | Soll | Ist |
|---|---|---|---|
| Hainich | Zuwachs (m³/ha/a) | 7,2 (6,7–7,7) | 8,44 |
| Hainich | Einwuchs (Bäume/ha/a), BWI-Ansamung | etwa 60 | 21,2 |
| Hainich | Einwuchs, Ansamung an den Fall kalibriert (197 Pflanzen/ha/a) | etwa 60 | 57,8 |
| Hainich | Vorrat Start → 50 Jahre (m³/ha) | stabil ± 10 % | 295 → 319 |
| Hainich | Stammzahl Start → 50 Jahre (/ha) | stabil ± 10 % | 389 → 389 |
| Hainich | Nutzung je 10 Jahre 7–24 / 25–49 / ab 50 cm | 132 / 22 / 5 | 175 / 10 / 10 |
| Hainich | Nutzung (m³/ha/a) | – | 7,5 |
| Hainich | Sterberate (%/a) | – | 0,41 |
| Keula ohne Nutzung | Start (rekonstruiert) N / V | 324 / 296 | 324 / 294 |
| Keula ohne Nutzung | nach 45 Jahren V (m³/ha) | 775 | 664 |
| Keula ohne Nutzung | nach 45 Jahren N (/ha) | 232 | 478 |
| Keula ohne Nutzung | Einwuchs erste / letzte 5 Jahre | bricht ein | 25,9 / 2,9 |
| Keula ohne Nutzung | Sterberate (%/a) | 1,0–2,0 | 1,35 |
| Strukturverlust | Jahr, in dem der Einwuchs unter 25 % fällt | 20–50 | 35 |
| Keula mit Plenternutzung | nach 54 Jahren V (m³/ha) | 377 | 361 |
| Keula mit Plenternutzung | nach 54 Jahren N (/ha) | 262 | 467 |

Verlauf Keula ohne Nutzung:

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

Bewertung:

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
