---
titel: Verjüngung, Licht, Verbiss und Mortalität im Einzelbaummodell
thema: waldbau
status: schaetzung
stand: 2026-12-19
geltung: Mitteleuropa, Bezug Thüringen; Belege überwiegend aus Deutschland, der Schweiz, Belgien und einem Karpaten-Urwald
quellen: [hansen-nagel-2014-treegross, ligot-2016-lichtdurchlass-mischung-struktur, ligot-2014-strahlungsmodelle-wald, ligot-2013-hoehenwachstum-eiche-buche-licht, petrovska-2022-ueberleben-schatten-buche, nussbaumer-2016-mastjahre-europa, ammer-elkateb-2008-buchensaat, stmelf-2024-forstliches-gutachten-bayern, pefc-thueringen-2015-waldbericht, pefc-thueringen-2025-waldbericht, etzold-2019-mortalitaet-schweiz, huelsmann-2018-mortalitaetsmodelle-18-arten, herrmann-2015-totholzabbau-buche-fichte-kiefer, kahl-2017-zersetzungsraten-13-baumarten, roessler-2019-eichennaturverjuengung, hessenmoeller-2018-buchenplenterwald-thueringen, lenk-kenk-2007-wachstum-plenterwald, lenk-kenk-2007-sorten-risiken-plenterwald, zingg-2011-warum-plentern]
---

## Kurzfassung

Ein Einzelbaummodell braucht neben dem Wachstum der Bäume sechs Teilmodelle: Licht unter dem Kronendach, Wachstum und Überleben der Verjüngung, Ansamung, Wildverbiss, Absterben (einschließlich Totholzabbau) und Prüffälle für den Dauerwald. Für Licht, Schattenüberleben, Hintergrundsterblichkeit, Dichtegrenze, Höchstalter und Totholzabbau gibt es gelesene, zahlenmäßige Grundlagen. Mehrere davon stehen unter CC BY und dürfen mit Formel und Koeffizienten übernommen werden (Herrmann 2015, Etzold 2019, Petrovska 2022, Hessenmöller 2018). Schwach belegt sind Samenmengen und Ausbreitung, Konkurrenz durch Brombeere, Gras und Adlerfarn, die Wirkung des Verbisses auf das Überleben sowie Einwuchszahlen je Hektar außerhalb des Thüringer Buchenplenterwalds. Diese Größen müssen kalibriert oder als Spielannahme gesetzt werden. Alle Kennzahlen stehen in `wissen/zahlen/verjuengung-mortalitaet-modell.json` (Kennungen `vm-*`).

Qualitätsstufen in diesem Eintrag: **A** = gelesene Messdaten aus Mitteleuropa, direkt nutzbar; **B** = gelesene Daten, aber anderer Raum, Simulation oder eigene Ableitung; **C** = nur qualitativ oder als Spielannahme.

## Grundlagen

### 1. Licht unter dem Kronendach

**Empfohlene Form (Einzelbaum):** Lichtdurchgang je Strahl nach Beer-Lambert, τ = exp(−k·Ω·LAD·l). Dabei ist k der Extinktionskoeffizient, Ω der Klumpungsfaktor, LAD die Blattflächendichte der Krone (m²/m³) und l die Weglänge des Strahls durch die Krone [ligot-2016-lichtdurchlass-mischung-struktur, S. 3, Gl. 1]. Standardwerte für Einzelkronenmodelle sind k = 0,5 und Ω = 1. Sie gaben in Vergleichen häufig eine gute Näherung [ligot-2014-strahlungsmodelle-wald, Abschnitt 3.3, S. 6; Abschnitt 7.2, S. 13].

- Blattflächendichte: Buche 0,71, Eiche 0,52, Kiefer und Tanne 0,6 m²/m³ [ligot-2016-lichtdurchlass-mischung-struktur, S. 3]. Literaturwerte: Buche 0,66, Birke 0,79, Fichte 0,4 m²/m³ [ligot-2014-strahlungsmodelle-wald, Tab. 3, S. 6].
- Bestandesmodelle (eine Schicht) arbeiten mit k zwischen 0,2 und 0,6. Ω beträgt dort 0,5 für Nadel- und 0,7 für Laubbäume [ligot-2014-strahlungsmodelle-wald, Abschnitte 3.3–3.4, S. 6–7].

**Vereinfachung für das Spiel (Grundfläche → Licht am Boden):** T = exp(−c·G), mit G als Grundfläche in m²/ha. Die Koeffizienten c sind eigene Ableitungen aus den simulierten Mittelwerten von Ligot et al. 2016 (S. 5):

| Bestand | c (ha/m²) | Rechenweg |
|---|---|---|
| Buche | ≈ 0,12 | −ln(0,048)/25 |
| Eiche | ≈ 0,078 | Mittel aus −ln(0,287)/15 und −ln(0,076)/35 |
| Kiefer | ≈ 0,034 | −ln(0,43)/25 |

Mischbestände liegen um 3,6 Prozentpunkte (zwei Arten) bis 9,2 Prozentpunkte (drei Arten) unter dem grundflächengewichteten Mittel. Die Struktur hat wenig Einfluss: einschichtig 18,1 %, umgekehrt J-förmig 21,0 % [ligot-2016-lichtdurchlass-mischung-struktur, S. 5].

- **Qualität:** B. Die Formel ist gut belegt. Die c-Werte stammen aus Simulationen virtueller Bestände.
- **Unbelegt:** Werte für Fichte, Douglasie, Tanne und Edellaubholz in dieser Vereinfachung. Für Fichte bietet sich die Beer-Lambert-Form mit LAD 0,4 an. Gemessene Lichtwerte unter Thüringer Beständen liegen nicht vor.

Grenzfall tiefer Schatten: Unter geschlossenem Buchenurwald kommen nur 1,9–3,3 % des diffusen Freilandlichts am Boden an [petrovska-2022-ueberleben-schatten-buche, S. 49, Tab. S1].

### 2. Lichtbedarf, Höhenwachstum und Überleben der Verjüngung

**Kompensation und Sättigung** (Literaturübersicht [ligot-2013-hoehenwachstum-eiche-buche-licht, Tab. 1, S. 3]):

- Lichtkompensationspunkt junger Sämlinge: Buche 2–5 %, Traubeneiche 10 % des Freilandlichts.
- Lichtsättigung des Wachstums bei jungen Sämlingen: Buche 10 %, Eiche 20 %.
- Lichtsättigung bei älterer Verjüngung (über 10 Jahre): Buche 20 %, Eiche 30 %.

**Empfohlene Höhenzuwachsfunktion:** iH = (α + b·√H)/(1 + exp(1 − L/c)). Dabei ist H die Höhe in cm und L das relative Licht in %. Die Parameter lauten Buche b = 2,431, c = 3,964 und Eiche b = 2,059, c = 6,058 (vorwüchsig) bzw. 10,257 (überwachsen) [ligot-2013-hoehenwachstum-eiche-buche-licht, Gl. 2, S. 5; Tab. 4, S. 7]. Die Wurzel in der Formel ist aus dem Textsatz erschlossen.

- 90 % des Höchstzuwachses erreichen vorwüchsige Buchen bei 12 % Licht, vorwüchsige Eichen bei 20 % und überwachsene Eichen bei 29 % [ebd., S. 5].
- Bei viel Licht wachsen 50 cm hohe Buchen etwa 20 cm im Jahr, 300 cm hohe bis 50 cm [ebd., S. 5].
- Die Parameter dürfen nur als Tatsachen genannt werden, nicht als Text übernommen. Die Funktion selbst ist eine übliche Sättigungsform.

**Überleben im Schatten** (CC BY, übernehmbar):

- Buchenverjüngung überlebt im tiefen Schatten (2–3 % Licht) im Mittel 72 Jahre, Berg- und Spitzahorn 47–48 Jahre [petrovska-2022-ueberleben-schatten-buche, S. 43, S. 51].
- Wahrscheinlichkeit, innerhalb von drei Jahren zu sterben (Alter 25, Höhe 1,3–2 m): Buche 10,6 %, Ahorn 32–36 % [ebd., S. 51, Abb. 4]. Umgerechnet auf ein Jahr (eigene Rechnung, 1 − (1 − p)^(1/3)): Buche 3,7 %/a, Ahorn 12–14 %/a.
- Größere Pflanzen sterben deutlich seltener. Von der Höhenklasse 61–90 cm zur Klasse 201–500 cm sinkt die Rate der Buche von 0,1 auf 0,003 Ereignisse je drei Jahre [ebd., S. 51, Abb. 5].
- Im tiefen Schatten überleben langsam wachsende Pflanzen länger. Eine Regel "geringer Zuwachs = hohes Sterberisiko" passt daher für die Verjüngung nicht [ebd., S. 52–53].

**Ranking der Schattentoleranz (Spielannahme, C):** Tanne ≥ Buche > Hainbuche, Linde > Berg- und Spitzahorn > Fichte, Douglasie > Esche (jung schattentolerant) > Eiche > Lärche, Kiefer, Birke. Belegt sind nur Buche > Ahorn (Petrovska) und Buche > Eiche (Ligot). Die Reihenfolge der übrigen Arten ist aus der waldbaulichen Lehrmeinung gesetzt und nicht aus einer gelesenen Quelle.

**Zeit bis zum Einwuchs bei 7 cm BHD:**

- Im TreeGrOSS-Modell entstehen Verjüngungsplatzhalter mit 0,5 m Höhe, 0,5 cm BHD und Alter 5. Bei 7 cm BHD werden sie zu Bäumen [hansen-nagel-2014-treegross, S. 142–143].
- Die Dauer bis 7 cm liegt in keiner gelesenen Quelle als Messwert vor.
- Rechenbeispiel (eigene Rechnung, schaetzung): Mit der Ligot-Funktion und α = 0 wächst eine Buche bei 15 % Licht mit dH/dt = 2,431·√H/(1 + e^(1 − 15/3,964)) ≈ 2,29·√H cm/a. Von 0,5 m bis 8,5 m Höhe (angenommen grob 7 cm BHD) dauert das (√850 − √50)/(2,29/2) ≈ 19 Jahre. Bei 3 % Licht ist der Faktor 1,07 statt 2,29, das ergibt etwa 41 Jahre. Die Funktion wurde nur bis rund 3 m Höhe angepasst. Darüber ist das eine Extrapolation, und Sterberisiko sowie Verbiss sind nicht eingerechnet.

**Qualität:** A für Buche, Eiche und Ahorn; C für alle übrigen Arten.

### 3. Ansamung und Einwuchs

- **Mastjahre:** Buchenmast tritt alle 2,6–5,5 Jahre auf (Nordrhein-Westfalen 3, Baden-Württemberg 3,17, Bayern 5), Eichenmast alle 2,1–3,7 Jahre [nussbaumer-2016-mastjahre-europa, S. 13–14, Tab. 4]. Die Häufigkeit hat zugenommen: Im 20. Jahrhundert trat Buchenmast in Deutschland etwa alle 8,5 Jahre auf [ebd., S. 21]. Die Mast ist zwischen den Regionen stark synchron, gemeinsame Mastjahre waren zum Beispiel 2006, 2009 und 2011 [ebd., Tab. 4].
- **Empfehlung:** Mast als regional einheitliches Zufallsereignis modellieren. Für Buche gilt eine Wahrscheinlichkeit von etwa 0,25 je Jahr, nach einem Mastjahr kaum eine erneute Mast. Für Eiche etwa 0,35. Die Wahrscheinlichkeiten sind eigene Umrechnungen der Frequenzen.
- **Von der Ecker zur Pflanze:** Rund 112.500 keimfähige Bucheckern je ha ergaben 11.180–28.780 Buchen. Nach sieben Jahren standen noch 8.350–24.750 [ammer-elkateb-2008-buchensaat, S. 39]. Das sind rund 10–26 % der keimfähigen Eckern (eigene Rechnung). Für Eiche: 230.000 Sämlinge je ha, nach Pflege 105.000, am Ende der Ruhephase 8.300 [roessler-2019-eichennaturverjuengung, Abschnitt Entwicklung der Baumartenanteile].
- **Einwuchsmodell TreeGrOSS (Nordwestdeutschland):** Die Wahrscheinlichkeit, dass eine Baumart in der Verjüngung vorkommt, ist pE = p0·c66^p1. Die Zahl neuer Platzhalter je 500 m² ist nE = exp(p0 + p1·c66). c66 ist die Kronenüberschirmung in 66 % der Bestandeshöhe, in Klassen von 0,2 [hansen-nagel-2014-treegross, S. 143, Gl. 15–16; Anhang 2, Tab. 49–50, S. 219]. Eigene Rechnung für Buche bei c66 = 1,0: rund 9 je 500 m², das sind rund 180 Platzhalter je ha und Simulationsschritt (Koeffizienten siehe Quelle). Für weitere Arten siehe die Kennungen `vm-einwuchsmodell-nw-anzahl-*`. Die Schrittlänge steht im gelesenen Text nicht. Nach dem Wortlaut wird die Anzahl geschätzt, wenn die Zufallszahl größer als pE ist. Das wirkt vertauscht, denn sonst würde Verjüngung bei hoher Wahrscheinlichkeit seltener. Vor einer Übernahme ist das zu prüfen. Die Dokumentation steht unter CC BY-ND (keine Bearbeitung). Deshalb sind hier nur die Modellform und einzelne Ergebniswerte genannt, nicht die Koeffizienten; für die Simulation wird der Einwuchs nicht aus diesem Modell übernommen, sondern an den Testfällen selbst kalibriert.
- **Thüringer Bezugswerte:** Im Buchenplenterwald stehen 890 ± 2037 Jungbäume je ha über 3 m Höhe und unter 7 cm BHD. Nötig wären etwa 60 Einwüchse je ha und Jahr [hessenmoeller-2018-buchenplenterwald-thueringen, S. 677]. Die BWI 4 meldet für Thüringen 96,4 % Naturverjüngung an der Jungbestockungsfläche, aber keine Pflanzenzahl je ha (siehe `verjuengung-naturverjuengung-saat-pflanzung-voranbau.md`).
- **Ausbreitung:** Gelesene Ausbreitungskurven gibt es nicht. Spielannahme (C): Schwerfrüchte (Buche, Eiche) fallen zum größten Teil innerhalb einer Kronenbreite um den Mutterbaum; Eichelhäher und Mäuse verschleppen Eicheln auch weiter. Leichtfrüchte (Birke, Ahorn, Esche, Fichte, Kiefer) fliegen über mehrere Baumlängen.
- **Konkurrenz durch Bodenvegetation:** Nur qualitativ belegt. Buche reagiert mittel, Eiche gering empfindlich [ligot-2013-hoehenwachstum-eiche-buche-licht, Tab. 1, S. 3]. Spielannahme (C): Ab etwa 20–30 % Licht setzen sich Brombeere, Gras und Adlerfarn durch. Sie senken Ansamung und Überleben, bis die Verjüngung über sie hinausgewachsen ist.

**Qualität:** A für die Mastfrequenz, B für Einwuchs, C für Ausbreitung und Bodenvegetation.

### 4. Wildverbiss

- **Thüringen:** Der Leittriebverbiss 2013 betrug bei Fichte 7,1 %, Kiefer 13,1 %, Buche 16,9 %, Eiche 41,4 % und Edellaubholz 56,6 % [pefc-thueringen-2015-waldbericht, S. 115, Tab. 4.38]. Laut BWI 4 waren verbissen: Eiche 26,8 %, Buche 15 %, Fichte 2 %, Kiefer 9,2 %, Birke 25,4 % und sonstige Laubbäume niedriger Lebensdauer 43,7 % [pefc-thueringen-2025-waldbericht, S. 80, Tab. 14]. Weitere Werte stehen in `wildeinfluss-verjuengung.md`.
- **Bayern 2024 als längste Zeitreihe** (Leittriebverbiss, in Klammern 1991): Fichte 1,7 % (9,7), Tanne 11,6 % (37,1), Kiefer 4,1 % (7,5), Buche 11,7 % (24,1), Eiche 23,2 % (46,1), Edellaubbäume 18,6 % (35,2) [stmelf-2024-forstliches-gutachten-bayern, Abb. 3, S. 16–17]. 17,4 % der Verjüngungsflächen waren vollständig geschützt, meist durch Zaun [ebd., S. 6–7].
- **Wirkung:** Ein Leittriebverbiss kostet in der Regel den Höhenzuwachs eines Jahres, bei Tanne oft zwei Jahre. Wiederholter Verbiss lässt Tanne, Eiche und Edellaubbäume zurückfallen, bis weniger verbissene Arten sie überwachsen und verdrängen [stmelf-2024-forstliches-gutachten-bayern, S. 14–15].
- **Empfohlene Modellform (B/C):** Jährliche Verbisswahrscheinlichkeit je Baumart gleich dem Leittriebverbissprozent, solange die Pflanze unter der Äserhöhe (etwa 1,3 m, Spielannahme) bleibt. Ein Verbiss streicht den Höhenzuwachs des Jahres, bei Tanne den von zwei Jahren. Ein Wildfaktor (Spielregler) skaliert die Prozente. Im Zaun ist der Verbiss null. Verbiss als direkte Todesursache ist in den gelesenen Quellen nicht beziffert. Spielannahme: zusätzliche Sterberate nur bei mehrfachem Verbiss in Folge.
- **Unbelegt:** Der Zusammenhang zwischen Wilddichte oder Abschuss und Verbissprozent sowie Messzahlen aus Weisergattern.

**Qualität:** A für die Verbissprozente, B für den Zuwachsverlust (Verwaltungsaussage), C für den Wildfaktor.

### 5. Mortalität

**a) Hintergrundsterblichkeit (A):**

- Ungestörte Schweizer Versuchsflächen 1898–2013, Bäume ab 5 cm BHD: Kiefer 1,3 %/a, Fichte 1,0, Tanne 1,8, Buche 1,3, Eiche 2,0; Mittel 1,5 %/a [etzold-2019-mortalitaet-schweiz, Tab. 2]. Die Rate steigt mit der Grundfläche und ist bei kleinen Bäumen am höchsten [ebd., Tab. 3].
- Naturwaldreservate in der Schweiz und Niedersachsen: im Mittel 1,5 %/a. Buche 1,4, Fichte 1,5, Tanne 1,3, Eiche 2,0, Bergahorn 1,7, Esche 2,2, Hainbuche 2,2, Linde 1,5, Birke 4,5 %/a [huelsmann-2018-mortalitaetsmodelle-18-arten, S. 524; Tab. 3, S. 529].
- **Empfohlene Form:** Jährliche Sterbewahrscheinlichkeit logistisch aus ln(BHD) und relativem Grundflächenzuwachs. Für Schritte über mehrere Jahre gilt p_Δt = 1 − (1 − p)^Δt [huelsmann-2018-mortalitaetsmodelle-18-arten, S. 524–525]. Die artweisen Koeffizienten stehen im nicht gelesenen Anhang S1.
- **Übergangslösung:** Die Raten der Tab. 3 als Mittelwert setzen und mit BHD und Konkurrenz so verteilen, dass kleine, unterdrückte Bäume häufiger sterben. Der Bestandeswert soll dabei das Mittel treffen (Kalibrieraufgabe).

**Abgrenzung zu den Ausfallraten:** Die Raten von 1–2 %/a gelten für Stammzahlen in dichten, ungenutzten Beständen und schließen konkurrenzbedingtes Absterben ein. Die deutlich niedrigeren Werte in `wissen/klima-schaeden/ausfallraten-fuer-die-simulation.md` beschreiben Ausfälle in bewirtschafteten Beständen: Weibull-Kurven, Waldzustand 0,2–0,7 %/a, Trockenschäden. Sie werden dort zusätzlich als Schadereignisse gezogen. Im Einzelbaummodell sollte die Konkurrenzsterblichkeit aus der Dichtegrenze (b) kommen und die Schadereignisse aus dem Ausfallmodell. Sonst wird doppelt gezählt.

**b) Dichtegrenze und Selbstdurchforstung (B):**

- TreeGrOSS begrenzt die Grundfläche mit der erweiterten Competition-Density-Regel nach Döbbeler (2004): Gmax = f(h100) [hansen-nagel-2014-treegross, S. 139, Gl. 12; Anhang 1].
- Eigene Rechnung mit den Anhang-Koeffizienten, bei Oberhöhe 20 und 30 m:

| Baumart | Gmax bei 20 m (m²/ha) | Gmax bei 30 m (m²/ha) |
|---|---|---|
| Eiche | 27 | 31 |
| Buche | 39 | 43 |
| Kiefer | 40 | 43 |
| Fichte | 50 | 60 |
| Douglasie | 52 | 66 |

- Aus Gmax und der Kronenbreite leitet das Modell einen kritischen Kronenschlussgrad ab. Es markiert jeweils den Baum als absterbend, in dessen Einflusszone die Kronenkonkurrenz diesen Wert am stärksten überschreitet. Das wiederholt es, bis keine Überschreitung mehr besteht [ebd., S. 140, Gl. 13]. Verjüngungsplatzhalter sterben, wenn ihre Kronenkonkurrenz C66 den kritischen Kronenschlussgrad übersteigt [ebd., S. 142, S. 151].
- Für Plenterwälder gibt Hessenmöller (CC BY) die Stammzahlverteilung N ∝ BHD^(−4/3) an (siehe `vertiefung-gleichgewicht-plenterwald.md`).
- Reineke-SDI-Steigungen nach Pretzsch und Biber wurden nicht gelesen (Bot-Sperre).

**c) Altersgrenze (B):**

- TreeGrOSS lässt Bäume ab einem Höchstalter mit steigender Wahrscheinlichkeit sterben. Die Höchstalter betragen: Eiche 600, Buche 300, Hainbuche und Esche 300, Fichte und Lärche 240, Kiefer, Douglasie, Bergahorn und Linde 280, Roterle 125, Eberesche 120, Moorbirke 90 Jahre [hansen-nagel-2014-treegross, S. 140–141, Gl. 14; Anhang 1].
- Das sind Modelleinstellungen, keine Messwerte. Zum Vergleich: Die älteste gemessene Buche in Keula hatte 87 cm BHD bei 285 Jahren [hessenmoeller-2018-buchenplenterwald-thueringen, S. 677].

**d) Trockenheit und Kalamitäten:** Siehe `ausfallraten-fuer-die-simulation.md` (Kennungen `rn-*`). Die Schweizer Daten zeigen seit den 1960er-Jahren einen Anstieg nur bei Kiefer in Tieflagen [etzold-2019-mortalitaet-schweiz, Abstract].

**e) Totholzabbau (A, CC BY):**

- **Empfohlene Form:** exponentielles Modell M(t) = M0·e^(−k·t) [herrmann-2015-totholzabbau-buche-fichte-kiefer, S. 4, Gl. 2].
- **Abbaurate k und Halbwertszeit:** Buche 0,054/a (Halbwertszeit 13 Jahre), Fichte 0,033 (21 Jahre), Kiefer 0,032 (22 Jahre) [ebd., S. 5].
- **k nach Durchmesser** (unter 20 / 20–40 / über 40 cm): Buche 0,078 / 0,055 / 0,035 [ebd., Tab. 3, S. 6].
- **Verweildauer je Zersetzungsstufe 1–4:** Buche 6,7 / 10,7 / 15,8 / 21,6 Jahre, Fichte 8,6 / 15,3 / 25,3 / 38,5, Kiefer 6 / 14 / 28,3 / 51,5 [ebd., Tab. 6, S. 9]. Diese Werte lassen sich direkt als Übergangszeiten zwischen den vier BWI-Zersetzungsgraden nutzen. Die Gleichsetzung der Stufen mit den BWI-Graden ist eine Annahme.
- **Weitere Arten** (frühe Raten aus dem Hainich-Dün und zwei weiteren Regionen): Hainbuche 0,077, Ahorn 0,050, Birke 0,037, Linde 0,035, Eiche 0,021, Esche 0,019, Lärche 0,004, Douglasie 0,002/a [kahl-2017-zersetzungsraten-13-baumarten, Anhang Tab. A3-1]. Diese Werte gelten nur für die ersten Jahre. Für die Langzeit unterschätzen sie den Abbau bei Nadelholz.
- **TreeGrOSS rechnet zum Vergleich linear:** Laubholz ist 35 Jahre nach dem Tod abgebaut, Nadelholz nach 55 Jahren [hansen-nagel-2014-treegross, Anhang 1].

### 6. Testfälle für das Modell

Siehe den eigenen Abschnitt unten.

## Zahlen

| Größe | Wert | Geltung | Quelle | Kennung |
|---|---|---|---|---|
| Lichtdurchlass Buche / Eiche / Kiefer rein | 4,8 / 16,9 / 43,0 % | virtuelle Bestände | [ligot-2016-lichtdurchlass-mischung-struktur, S. 5] | vm-licht-*-rein-mittel |
| Extinktionskoeffizient Einzelkrone | 0,5 | allgemein | [ligot-2014-strahlungsmodelle-wald, S. 6] | vm-extinktion-k-kugel |
| Lichtkompensation Buche / Eiche | 2–5 / 10 % | Europa | [ligot-2013-hoehenwachstum-eiche-buche-licht, Tab. 1] | vm-kompensation-* |
| Überleben im tiefen Schatten Buche / Ahorn | 72 / 47–48 Jahre | Karpaten-Urwald | [petrovska-2022-ueberleben-schatten-buche, S. 51] | vm-ueberleben-* |
| Mastfrequenz Buche / Eiche | 2,6–5,5 / 2,1–3,7 Jahre | Mittel- und Nordeuropa | [nussbaumer-2016-mastjahre-europa, Tab. 4] | vm-mastfrequenz-* |
| Leittriebverbiss Eiche Bayern 2024 | 23,2 % | Bayern | [stmelf-2024-forstliches-gutachten-bayern, Abb. 3] | vm-leittriebverbiss-* |
| Hintergrundmortalität Buche | 1,3–1,4 %/a | Schweiz, Niedersachsen | [etzold-2019-mortalitaet-schweiz, Tab. 2]; [huelsmann-2018-mortalitaetsmodelle-18-arten, Tab. 3] | vm-mortalitaet-* |
| Gmax Buche bei h100 30 m | ≈ 43 m²/ha (eigene Rechnung) | Nordwestdeutschland | [hansen-nagel-2014-treegross, Anhang 1] | vm-gmax-buche |
| Halbwertszeit Totholz Buche / Fichte / Kiefer | 13 / 21 / 22 Jahre | Deutschland | [herrmann-2015-totholzabbau-buche-fichte-kiefer, S. 5] | vm-totholz-halbwert-* |

## Testfälle für das Modell

Jeder Fall folgt dem Schema Eingangszustand → erwartetes Verhalten → Quelle. Toleranzen sind Vorschläge für die Kalibrierung.

1. **Thüringer Buchenplenterwald im Gleichgewicht.**
   - Eingang: 409 Bäume ab 7 cm BHD je ha (272 / 102 / 35 in den Klassen 7–24 / 25–49 / ab 50 cm), Vorrat 323 m³/ha, Zieldurchmesser 65 cm, Standort mittel.
   - Erwartet: Zuwachs 7,2 m³/ha/a (Tabellenspanne 6,7–7,7), Nutzung je 10 Jahre 132 / 22 / 5 Bäume je Klasse, Einwuchs etwa 60 Bäume je ha und Jahr in 7–10 cm, Vorrat und Stammzahl stabil (± 10 % über 50 Jahre).
   - Quelle: [hessenmoeller-2018-buchenplenterwald-thueringen, S. 673, Tab. 1; S. 677]. Kennungen in `plenterwald-dauerwald.json`.
2. **Keula ohne Nutzung.**
   - Eingang: Buchenplenterwald mit rund 300 m³/ha, Nutzung ab Jahr 0 eingestellt.
   - Erwartet: nach 45 Jahren etwa 775 m³/ha bei 232 Bäumen je ha; die ungleichaltrige Struktur ist verloren und der Einwuchs bricht ein.
   - Quelle: [hessenmoeller-2018-buchenplenterwald-thueringen, S. 677].
3. **Keula mit Plenternutzung 1957–2011.**
   - Eingang: 296 m³/ha, 324 Bäume je ha.
   - Erwartet: nach 54 Jahren 377 m³/ha, 262 Bäume je ha. Der Vorrat steigt um 27 %, die Stammzahl fällt um 21 %, weil die Nutzung unter dem Zuwachs lag.
   - Quelle: [hessenmoeller-2018-buchenplenterwald-thueringen, S. 676–677].
4. **Schwarzwälder Tannen-Fichten-Plenterwald.**
   - Eingang: Gleichgewicht, Eingriff alle 5 Jahre.
   - Erwartet: Zuwachs etwa 11 Vfm/ha/a, planmäßige Nutzung 7,5 Efm/ha/a plus 1,5–2,0 Efm/ha/a Schadholz.
   - Quelle: [lenk-kenk-2007-wachstum-plenterwald, Abschnitte Die Versuche, Vorrat und Volumenzuwachs]; [lenk-kenk-2007-sorten-risiken-plenterwald, Abschnitte Sortenproduktion, Zufällige Nutzungen].
5. **Zu starke Absenkung (Wolfach).**
   - Eingang: Vorrat von über 500 auf etwa 210 Vfm/ha abgesenkt.
   - Erwartet: Der Zuwachs fällt und erholt sich erst nach rund zwei Jahrzehnten.
   - Quelle: [lenk-kenk-2007-wachstum-plenterwald, Abschnitt Vorrat und Volumenzuwachs].
6. **Überbevorratung (Dürsrüti).**
   - Eingang: Tannen-Fichten-Plenterwald mit rund 900 m³/ha über Jahrzehnte.
   - Erwartet: Verjüngung und Struktur gehen verloren, danach bricht der Vorrat ein.
   - Quelle: [zingg-2011-warum-plentern, Abschnitt Plentern heisst Holz nutzen].
7. **Auswachsen ohne Nutzung, allgemein.**
   - Eingang: Plenterwald auf gutem Standort ohne Eingriff.
   - Erwartet: Die Struktur ist nach 20–50 Jahren verloren.
   - Quelle: [zingg-2011-warum-plentern, Abschnitt Plentern heisst Holz nutzen].
8. **Hintergrundsterblichkeit in ungenutzten Beständen.**
   - Eingang: ungenutzter Bestand ab 5 bzw. 7 cm BHD.
   - Erwartet: 1,0–2,0 %/a Stammzahlverlust je nach Art (Fichte 1,0, Buche 1,3–1,4, Eiche 2,0), im Mittel 1,5 %/a, höher bei hoher Grundfläche.
   - Quelle: [etzold-2019-mortalitaet-schweiz, Tab. 2]; [huelsmann-2018-mortalitaetsmodelle-18-arten, Tab. 3].
9. **Dichtegrenze.**
   - Eingang: unbehandelter Buchen-Reinbestand bei Oberhöhe 30 m.
   - Erwartet: Die Grundfläche übersteigt etwa 43 m²/ha nicht dauerhaft. Für Fichte liegt die Grenze bei etwa 60 m²/ha (eigene Rechnung).
   - Quelle: [hansen-nagel-2014-treegross, S. 139, Gl. 12; Anhang 1].
10. **Vorausverjüngung im tiefen Schatten.**
    - Eingang: Buchen- und Ahornverjüngung unter geschlossenem Buchenschirm (2–3 % Licht).
    - Erwartet: mittlere Überlebensdauer Buche etwa 72 Jahre, Ahorn etwa 47 Jahre. Die jährliche Sterberate von 1,3–2 m hohen Pflanzen liegt bei Buche bei etwa 3,7 %, bei Ahorn bei 12–14 %.
    - Quelle: [petrovska-2022-ueberleben-schatten-buche, S. 51].
11. **Licht und Höhenzuwachs.**
    - Eingang: gezäunte Buchen- und Eichenverjüngung bei 5, 12 und 30 % Licht.
    - Erwartet: Buche erreicht 90 % ihres Höchstzuwachses bei 12 %, Eiche erst bei 20–29 %. Buche wächst bei jedem Licht schneller als gleich hohe Eiche, eine 50 cm hohe Buche bei viel Licht etwa 20 cm/a.
    - Quelle: [ligot-2013-hoehenwachstum-eiche-buche-licht, S. 5].
12. **Lichtdurchlass nach Grundfläche.**
    - Eingang: Eichen-Reinbestand mit 15 und mit 35 m²/ha.
    - Erwartet: etwa 29 % bzw. 8 % Licht am Boden. Ein Buchen-Reinbestand mittlerer Dichte liegt unter 5 %.
    - Quelle: [ligot-2016-lichtdurchlass-mischung-struktur, S. 5].
13. **Totholzabbau.**
    - Eingang: Buchen-, Fichten- und Kiefernstämme mit etwa 30–35 cm Durchmesser fallen zu Boden.
    - Erwartet: 50 % Masseverlust nach etwa 13, 21 und 22 Jahren. Eine Buche durchläuft die vier Zersetzungsstufen in rund 55 Jahren.
    - Quelle: [herrmann-2015-totholzabbau-buche-fichte-kiefer, S. 5; Tab. 6, S. 9].
14. **Verbiss und Entmischung.**
    - Eingang: Mischverjüngung aus Buche, Eiche und Edellaubholz ohne Zaun bei Thüringer Verbissprozenten von 2013.
    - Erwartet: Der Eichen- und Edellaubanteil fällt über die Jahre deutlich gegenüber dem gezäunten Vergleich. Der Buchenanteil steigt.
    - Quelle: qualitativ [stmelf-2024-forstliches-gutachten-bayern, S. 14–15]; Prozente [pefc-thueringen-2015-waldbericht, Tab. 4.38]. Das Ausmaß ist nicht belegt.

## Streitpunkte

- **Höhe der Hintergrundsterblichkeit:** Versuchsflächen und Reservate (1–2 %/a, mit Selbstdurchforstung) widersprechen den Waldzustandswerten (0,2–0,7 %/a) nicht. Die Werte messen Verschiedenes. Wer sie unbesehen kombiniert, zählt doppelt.
- **Zuwachs als Sterbe-Prädiktor:** In Reservaten sinkt die Sterbewahrscheinlichkeit mit steigendem Zuwachs [huelsmann-2018-mortalitaetsmodelle-18-arten, S. 533]. Für Verjüngung im tiefen Schatten gilt das Gegenteil [petrovska-2022-ueberleben-schatten-buche, S. 52–53]. Hülsmann et al. berichten zudem, dass ihre empirischen Funktionen im Waldmodell ForClim bei Buche und in Langzeitläufen Probleme machten [S. 522].
- **Mastfrequenz:** Die heutige Mastfrequenz ist höher als im 20. Jahrhundert. Ob sie auf Klimawandel oder Methodik beruht, bleibt offen [nussbaumer-2016-mastjahre-europa, S. 20–21].
- **Wirkung des Zauns:** Die BWI 2022 fand bundesweit wenig Unterschied zwischen Flächen mit und ohne Zaun (siehe `wildeinfluss-verjuengung.md`). Bayern zeigt eine deutliche Entmischung durch Verbiss. Die Ursachen dafür sind ungeklärt.

## Bedeutung für Waldbesitzer

- Unter dichtem Buchenschirm kommt kaum Licht an; Eiche braucht deutlich mehr Licht als Buche, schon für das Überleben und erst recht für gutes Wachstum.
- Buchenverjüngung kann unter Schirm Jahrzehnte warten, Ahorn deutlich kürzer.
- Mastjahre bei Buche kommen heute etwa alle drei bis fünf Jahre; wer naturverjüngen will, bereitet den Boden vor einem erwarteten Mastjahr vor.
- Verbiss kostet die betroffenen Baumarten jedes Jahr Höhenzuwachs. Ohne Schutz oder Jagd wachsen Eiche, Tanne und Edellaubholz aus der Mischung heraus.
- Liegendes Buchentotholz ist nach rund 13 Jahren zur Hälfte abgebaut, Nadelholz nach gut 20 Jahren. Wer Totholzziele erfüllen will, muss regelmäßig nachliefern.

## Bedeutung für die Simulation

- Reihenfolge je Jahresschritt (Vorschlag):
  1. Licht aus den Kronen berechnen.
  2. Mastereignis ziehen.
  3. Ansamung und Überleben der Verjüngung je Lichtklasse berechnen.
  4. Höhenzuwachs der Verjüngung ermitteln, abzüglich Verbiss.
  5. Einwuchs bei 7 cm BHD.
  6. Baumwachstum.
  7. Konkurrenzsterben über Gmax und eine niedrige logistische Hintergrundrate.
  8. Schadereignisse aus `ausfallraten-fuer-die-simulation.md`.
  9. Abgestorbene Bäume in einen Totholzvorrat mit vier Zersetzungsstufen überführen.
- Spielregler: Wildfaktor (0 = Zaun, 1 = Thüringer Mittel 2013, 2 = hoher Wildstand); Stärke der Bodenvegetation; Mastwahrscheinlichkeit.
- Das Standortbild bleibt unverändert. Absterben und Abbau verändern nur Zustandswerte der Bäume, nicht ihren Ort.
- Kalibrieren an den Testfällen 1–3 (Thüringen) und 8–10. Die Testfälle 4–7 dienen als Plausibilitätsprüfung für Nadelholz-Plenterwald.

## Offene Fragen

- Koeffizienten der Mortalitätsmodelle von Hülsmann et al. 2018: Anhang S1 und die Daten auf EnviDat sind nicht gelesen.
- Reineke-SDI und Mischungseffekte (Pretzsch und Biber 2005 und 2016), Holzwarth et al. 2013 zur Mortalität im Nationalpark Hainich, Archambeau et al. 2020: nicht gelesen wegen Bot-Sperren der Verlage.
- Schattentoleranz in Zahlen für Tanne, Douglasie, Hainbuche, Linde, Esche, Fichte, Kiefer und Birke, etwa nach Niinemets und Valladares 2006 oder Petritan et al. 2009: nicht gelesen.
- Samenmengen je ha, Ausbreitungskurven und Konkurrenz der Bodenvegetation in Zahlen.
- Pflanzenzahlen je ha aus der BWI 4 für Thüringen.
- Thüringer Forstliche Gutachten nach 2013.
- Messdaten aus Weisergattern.
- Zusammenhang zwischen Wilddichte und Verbiss.
- Gemessener Einwuchs je ha in Schweizer und Schwarzwälder Plenterwäldern.
- Dauer vom Sämling bis 7 cm BHD als Messwert.
