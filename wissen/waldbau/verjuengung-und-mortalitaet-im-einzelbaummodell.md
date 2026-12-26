---
titel: Verjüngung, Licht, Verbiss und Mortalität im Einzelbaummodell
thema: waldbau
status: umstritten
stand: 2026-12-26
geltung: Mitteleuropa, Bezug Thüringen; Belege überwiegend aus Deutschland, der Schweiz, Belgien und einem Karpaten-Urwald
quellen: [hansen-nagel-2014-treegross, ligot-2016-lichtdurchlass-mischung-struktur, ligot-2014-strahlungsmodelle-wald, ligot-2013-hoehenwachstum-eiche-buche-licht, petrovska-2022-ueberleben-schatten-buche, nussbaumer-2016-mastjahre-europa, ammer-elkateb-2008-buchensaat, stmelf-2024-forstliches-gutachten-bayern, pefc-thueringen-2015-waldbericht, pefc-thueringen-2025-waldbericht, etzold-2019-mortalitaet-schweiz, huelsmann-2018-mortalitaetsmodelle-18-arten, herrmann-2015-totholzabbau-buche-fichte-kiefer, kahl-2017-zersetzungsraten-13-baumarten, roessler-2019-eichennaturverjuengung, hessenmoeller-2018-buchenplenterwald-thueringen, lenk-kenk-2007-wachstum-plenterwald, lenk-kenk-2007-sorten-risiken-plenterwald, zingg-2011-warum-plentern, holzwarth-2013-mortalitaet-hainich, schuetz-2006-buchenplenterwald-gleichgewicht, sonohat-2004-lichtdurchlass-nadelholz, frank-2019-buche-verbisssimulation, kupferschmid-heiri-2019-tanne-fichte-erholung, kolly-kupferschmid-2014-tanne-mehrfachverbiss, kupferschmid-2018-tanne-verbissintensitaet, kupferschmid-2020-ungulatendichte-verbisswahrscheinlichkeit, boedeker-2023-verbiss-abschuss-weisergatter, thuenen-2026-bwi-ergebnisdatenbank, petritan-2007-schatten-ahorn-esche-buche-sterblichkeit, dieler-2017-bewirtschaftung-produktivitaet, meyer-2022-management-buchensterben-duerre, thrippleton-2021-mortalitaetsalgorithmen, dobrowolska-1998-licht-tannenverjuengung-jata, schirmer-2004-vermehrungsgut-weisstanne, wohlgemuth-2016-samenproduktion-waldbaeume, schorn-2026-hainich-wiederholungsinventur, forrester-2014-light-absorption-stand-model]
---

## Kurzfassung

Ein Einzelbaummodell braucht neben dem Wachstum der Bäume sechs Teilmodelle: Licht unter dem Kronendach, Wachstum und Überleben der Verjüngung, Ansamung, Wildverbiss, Absterben (einschließlich Totholzabbau) und Prüffälle für den Dauerwald. Für Licht, Schattenüberleben, Hintergrundsterblichkeit, Dichtegrenze, Höchstalter und Totholzabbau gibt es gelesene, zahlenmäßige Grundlagen. Mehrere davon stehen unter CC BY und dürfen mit Formel und Koeffizienten übernommen werden (Herrmann 2015, Etzold 2019, Petrovska 2022, Hessenmöller 2018). Schwach belegt sind Samenmengen und Ausbreitung, Konkurrenz durch Brombeere, Gras und Adlerfarn, die Wirkung des Verbisses auf das Überleben sowie Einwuchszahlen je Hektar außerhalb des Thüringer Buchenplenterwalds. Diese Größen müssen kalibriert oder als Spielannahme gesetzt werden. Alle Kennzahlen stehen in `wissen/zahlen/verjuengung-mortalitaet-modell.json` (Kennungen `vm-*`).

Qualitätsstufen in diesem Eintrag: **A** = gelesene Messdaten aus Mitteleuropa, direkt nutzbar; **B** = gelesene Daten, aber anderer Raum, Simulation oder eigene Ableitung; **C** = nur qualitativ oder als Spielannahme.

## Grundlagen

### 1. Licht unter dem Kronendach

**Empfohlene Form (Einzelbaum):** Lichtdurchgang je Strahl nach Beer-Lambert, τ = exp(−k·Ω·LAD·l). Dabei ist k der Extinktionskoeffizient, Ω der Klumpungsfaktor, LAD die Blattflächendichte der Krone (m²/m³) und l die Weglänge des Strahls durch die Krone [ligot-2016-lichtdurchlass-mischung-struktur, S. 3, Gl. 1]. Standardwerte für Einzelkronenmodelle sind k = 0,5 und Ω = 1. Sie gaben in Vergleichen häufig eine gute Näherung [ligot-2014-strahlungsmodelle-wald, Abschnitt 3.3, S. 6; Abschnitt 7.2, S. 13].

- Blattflächendichte: Buche 0,71, Eiche 0,52, Kiefer und Tanne 0,6 m²/m³ [ligot-2016-lichtdurchlass-mischung-struktur, S. 3]. Literaturwerte: Buche 0,66, Birke 0,79, Fichte 0,4 m²/m³ [ligot-2014-strahlungsmodelle-wald, Tab. 3, S. 6]. In etwa hundertjährigen Mischbeständen Südwestdeutschlands liegen die Werte höher: Tanne 1,05, Buche 0,79, Fichte 0,77 m²/m³, bei einer Blattfläche von 209 m² (Tanne, BHD 42 cm), 122 m² (Buche, 26 cm) und 231 m² (Fichte, 46 cm) je Baum [forrester-2014-light-absorption-stand-model, S. 3–4, Tab. 1]. Bei der Fichte ist das fast das Doppelte; welcher Wert für Thüringen passt, ist offen.
- Bestandesmodelle (eine Schicht) arbeiten mit k zwischen 0,2 und 0,6. Ω beträgt dort 0,5 für Nadel- und 0,7 für Laubbäume [ligot-2014-strahlungsmodelle-wald, Abschnitte 3.3–3.4, S. 6–7]. Für ein lückenloses Kronendach ergab ein Einzelbaummodell mit angenommenen Blattwinkeln k = 0,35 für Tanne, 0,45 für Buche und 0,42 für Fichte [forrester-2014-light-absorption-stand-model, S. 8, Tab. 4]. Das Modell 4C rechnet für die Fichte mit 0,6 (`einzelbaummodelle-ueberblick.md`).

**Vereinfachung für das Spiel (Grundfläche → Licht am Boden):** T = exp(−c·G), mit G als Grundfläche in m²/ha. Die Koeffizienten c sind eigene Ableitungen aus den simulierten Mittelwerten von Ligot et al. 2016 (S. 5):

| Bestand | c (ha/m²) | Rechenweg |
|---|---|---|
| Buche | ≈ 0,15 | c so gewählt, dass der Durchschnitt von exp(−c·G) über G = 15, 25 und 35 m²/ha 4,8 % ergibt (die einfache Rechnung −ln(0,048)/25 = 0,12 unterschätzt c, weil 4,8 % ein Mittel über drei Grundflächen ist) |
| Eiche | ≈ 0,078 | Mittel aus −ln(0,287)/15 und −ln(0,076)/35 |
| Kiefer | ≈ 0,034 | −ln(0,43)/25 |

Mischbestände liegen um 3,6 Prozentpunkte (zwei Arten) bis 9,2 Prozentpunkte (drei Arten) unter dem grundflächengewichteten Mittel. Die Struktur hat wenig Einfluss: einschichtig 18,1 %, umgekehrt J-förmig 21,0 % [ligot-2016-lichtdurchlass-mischung-struktur, S. 5].

- **Qualität:** B. Die Formel ist gut belegt. Die c-Werte stammen aus Simulationen virtueller Bestände.
- **Unbelegt:** Werte für Tanne und Edellaubholz in dieser Vereinfachung. Gemessene Lichtwerte unter Thüringer Beständen liegen nicht vor.

**Nadelholz, gemessen (A für junge Bestände):** Unter 204 Messflächen in gleichaltrigen Nadelholzbeständen Frankreichs und Belgiens folgt der Durchlass der Globalstrahlung derselben Form T = exp(−b·G). Gemessene b-Werte: Fichte 0,079, Douglasie 0,090, Lärche (Vegetationszeit) 0,106, Kiefer 0,048 je m²/ha [sonohat-2004-lichtdurchlass-nadelholz, S. 634–635, Tab. II]. Daraus folgen bei 20 / 30 / 40 m²/ha etwa 21 / 9 / 4 % Licht unter Fichte, 16 / 7 / 3 % unter Douglasie, 12 / 4 / 1,5 % unter Lärche und 39 / 24 / 15 % unter Kiefer (eigene Rechnung, `slp-sonohat-licht-*`). Mit dem Alter wird b kleiner: im vereinfachten Modell um 1,2–1,5 % je Jahr über 20 Jahre (Fichte, Lärche, Kiefer), bei Douglasie um 0,6 % [ebd., Tab. II]. Bei 20 m²/ha liegt der Durchlass in 20 Jahre alten Beständen bei 5 %, in 80 Jahre alten bei über 40 % [ebd., S. 637, Abb. 6]. Nach einer Durchforstung lassen Fichte und Douglasie bei gleicher Grundfläche einige Jahre mehr Licht durch [ebd., S. 634, Gl. 7].

- **Widerspruch zu den bisherigen Spielannahmen des Kerns (status umstritten):** Fichte und Douglasie lassen nach diesen Messungen mehr Licht durch als die Buche in der Ligot-Näherung (b 0,079–0,090 statt rund 0,146), Lärche im Sommer dagegen deutlich weniger als Kiefer (0,106 statt 0,034). Die Kiefer bestätigt die Ligot-Ableitung: im Alter 60–100 Jahre ergibt das Altersmodell 0,023–0,041 [ebd., Tab. II, eigene Rechnung], Ligot 0,034.
- **Grenzen:** Fichte nur 20–36, Douglasie 18–31 Jahre alt; gemessen wurde Globalstrahlung, PAR wird stärker zurückgehalten [ebd., S. 630–631, S. 638]. Für die alten Fichtenbestände Thüringens ist die Alterskorrektur nicht gedeckt.
- **Untergrenze des Lichts:** Andere Arbeiten fanden oberhalb von 15–30 m²/ha einen sehr niedrigen, von G unabhängigen Durchlass; bei Sonohat zeigen auch die dunkelsten Flächen noch einen G-Zusammenhang [ebd., S. 638–639]. Unter geschlossenem Buchenurwald kommen 1,9–3,3 % an (unten).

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

**Ranking der Schattentoleranz (Spielannahme, C):** Tanne ≥ Buche > Hainbuche, Linde > Berg- und Spitzahorn > Fichte, Douglasie > Esche (jung schattentolerant) > Eiche > Lärche, Kiefer, Birke. Belegt sind Buche > Ahorn (Petrovska), Buche > Eiche (Ligot) und in dichten Dickungen unter Buchenschirm Buche > Esche > Bergahorn: bei 5 % ISF sterben in drei Jahren etwa 32 / 40 / 57 % [petritan-2007-schatten-ahorn-esche-buche-sterblichkeit, S. 405, Abb. 6]. Das widerspricht der Spielannahme, die Ahorn vor Esche stellt; Petriţan u. a. weisen allerdings darauf hin, dass früherer Verbiss die Sterblichkeit von Ahorn und Esche erhöht haben kann (S. 408). Die Reihenfolge der übrigen Arten ist aus der waldbaulichen Lehrmeinung gesetzt und nicht aus einer gelesenen Quelle.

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
- **Thüringer Bezugswerte:** Im Buchenplenterwald stehen 890 ± 2037 Jungbäume je ha über 3 m Höhe und unter 7 cm BHD. Nötig wären etwa 60 Einwüchse je ha und Jahr [hessenmoeller-2018-buchenplenterwald-thueringen, S. 677].
- **Widerspruch zum Sollwert 60 (status umstritten):** Derselbe Artikel nennt als Nutzung im Gleichgewicht 132 + 22 + 5 Bäume je ha und Jahrzehnt [hessenmoeller-2018-buchenplenterwald-thueringen, S. 673, Tab. 1]. Im Gleichgewicht ersetzt der Einwuchs Nutzung und Sterben; im gepflegten Plenterwald sind das rund 16 Bäume je ha und Jahr, nicht 60 (eigene Rechnung, `slp-einwuchs-massenbilanz-hessenmoeller`). Damit 60 Bäume je ha und Jahr die 7-cm-Schwelle der Zielkurve überschreiten, müssten sie dort 17 mm im Jahr zulegen (eigene Rechnung, `slp-einwuchs-noetiger-zuwachs-bei-60`). Aus den Verweildauern (79 Jahre in 7–25 cm, ebd., S. 677) folgen sogar nur etwa 8 je ha und Jahr. Das Langula-Gleichgewicht nach Schütz (99 Bäume in der Stufe 8–12 cm, Zuwachs dort etwa 1,7 mm/a bei 22 m²/ha) ergibt etwa 4–6 je ha und Jahr bei 8 cm (eigene Rechnung, `slp-schuetz-einwuchs-abgeleitet`) [schuetz-2006-buchenplenterwald-gleichgewicht, S. 97–98]. Die belegbare Spanne liegt damit bei etwa 4–17, nicht bei 60. Woher die 60 stammen (zitiert wird Gräbedünkel 2015 mit 54–59), ist aus dem Artikel nicht nachvollziehbar. Die BWI 4 meldet für Thüringen 96,4 % Naturverjüngung an der Jungbestockungsfläche, aber keine Pflanzenzahl je ha (siehe `verjuengung-naturverjuengung-saat-pflanzung-voranbau.md`).
- **Ausbreitung:** Gelesene Ausbreitungskurven gibt es nicht. Spielannahme (C): Schwerfrüchte (Buche, Eiche) fallen zum größten Teil innerhalb einer Kronenbreite um den Mutterbaum; Eichelhäher und Mäuse verschleppen Eicheln auch weiter. Leichtfrüchte (Birke, Ahorn, Esche, Fichte, Kiefer) fliegen über mehrere Baumlängen.
- **Konkurrenz durch Bodenvegetation:** Nur qualitativ belegt. Buche reagiert mittel, Eiche gering empfindlich [ligot-2013-hoehenwachstum-eiche-buche-licht, Tab. 1, S. 3]. Spielannahme (C): Ab etwa 20–30 % Licht setzen sich Brombeere, Gras und Adlerfarn durch. Sie senken Ansamung und Überleben, bis die Verjüngung über sie hinausgewachsen ist.

**Qualität:** A für die Mastfrequenz, B für Einwuchs, C für Ausbreitung und Bodenvegetation.

### 4. Wildverbiss

- **Thüringen:** Der Leittriebverbiss 2013 betrug bei Fichte 7,1 %, Kiefer 13,1 %, Buche 16,9 %, Eiche 41,4 % und Edellaubholz 56,6 % [pefc-thueringen-2015-waldbericht, S. 115, Tab. 4.38]. Laut BWI 4 waren verbissen: Eiche 26,8 %, Buche 15 %, Fichte 2 %, Kiefer 9,2 %, Birke 25,4 % und sonstige Laubbäume niedriger Lebensdauer 43,7 % [pefc-thueringen-2025-waldbericht, S. 80, Tab. 14]. Das ist der BWI-Wert „Verbiss gesamt“ einschließlich reinem Seitentriebverbiss, kein Leittriebverbiss; mit Verbiss der Terminalknospe waren es Eiche 22,1 %, Buche 11,2 %, Fichte 0,7 %, Kiefer 4,9 %, alle Baumarten 14,5 % [thuenen-2026-bwi-ergebnisdatenbank, Tab. 11.03] (Kennzahlen `vb-th-bwi2022-terminal-*`). Weitere Werte stehen in `wildeinfluss-verjuengung.md`.
- **Bayern 2024 als längste Zeitreihe** (Leittriebverbiss, in Klammern 1991): Fichte 1,7 % (9,7), Tanne 11,6 % (37,1), Kiefer 4,1 % (7,5), Buche 11,7 % (24,1), Eiche 23,2 % (46,1), Edellaubbäume 18,6 % (35,2) [stmelf-2024-forstliches-gutachten-bayern, Abb. 3, S. 16–17]. 17,4 % der Verjüngungsflächen waren vollständig geschützt, meist durch Zaun [ebd., S. 6–7].
- **Wirkung:** Nach der bayerischen Verwaltung kostet ein Leittriebverbiss in der Regel den Höhenzuwachs eines Jahres, bei Tanne oft zwei Jahre [stmelf-2024-forstliches-gutachten-bayern, S. 14–15]. Diese Faustregel ist eine Verwaltungsaussage; Versuche zeigen, dass der Verlust stark von Baumart, Licht und Verbissstärke abhängt: Buche nach starkem Schnitt nur etwa 0,3–0,5 Jahreszuwächse [frank-2019-buche-verbisssimulation, Tab. 3], Tanne auf der Freifläche etwa ein Jahreszuwachs [kupferschmid-heiri-2019-tanne-fichte-erholung, Tab. 1], kleine Tannen im Schatten deutlich mehr (Rückstand noch im vierten Jahr) [kolly-kupferschmid-2014-tanne-mehrfachverbiss, S. 202], Fichte kein messbarer Verlust [kupferschmid-heiri-2019-tanne-fichte-erholung, Abschnitt 3.2], reiner Knospenverbiss kein Verlust [kupferschmid-2018-tanne-verbissintensitaet, Ergebnisse]. Einzelheiten und Kennzahlen in `../wild-jagd/verbiss-dosis-wirkung.md`. Wiederholter Verbiss lässt Tanne, Eiche und Edellaubbäume zurückfallen, bis weniger verbissene Arten sie überwachsen und verdrängen [stmelf-2024-forstliches-gutachten-bayern, S. 14–15].
- **Empfohlene Modellform (B/C):** Jährliche Verbisswahrscheinlichkeit je Baumart gleich dem Leittriebverbissprozent, solange die Pflanze unter der Äserhöhe (etwa 1,3 m, Spielannahme) bleibt. Ein Verbiss streicht einen artabhängigen Anteil L des Jahreszuwachses; der Vorschlag aus `../wild-jagd/verbiss-dosis-wirkung.md` lautet Buche 0,5, Tanne 1 bis 2 je nach Licht, Fichte 0,3, Eiche und Edellaub vorerst 1 (Spielannahme mangels Einzelereignis-Versuchen). Ein Wildfaktor (Spielregler) skaliert die Prozente. Im Zaun ist der Verbiss null. Verbiss als direkte Todesursache ist in den gelesenen Quellen nicht beziffert. Spielannahme: zusätzliche Sterberate nur bei mehrfachem Verbiss in Folge.
- **Wilddichte bzw. Abschuss → Verbissprozent:** Inzwischen ausgewertet in `../wild-jagd/verbiss-dosis-wirkung.md`: Der Zusammenhang ist flach und gestuft, nicht proportional [kupferschmid-2020-ungulatendichte-verbisswahrscheinlichkeit, Abschnitt 4.2, Abb. 5; boedeker-2023-verbiss-abschuss-weisergatter, Abb. 5A].

**Qualität:** A für die Verbissprozente, B für den Zuwachsverlust (Verwaltungsaussage, durch Versuche nur artweise gestützt), C für den Wildfaktor.

### 5. Mortalität

**a) Hintergrundsterblichkeit (A):**

- Ungestörte Schweizer Versuchsflächen 1898–2013, Bäume ab 5 cm BHD: Kiefer 1,3 %/a, Fichte 1,0, Tanne 1,8, Buche 1,3, Eiche 2,0; Mittel 1,5 %/a [etzold-2019-mortalitaet-schweiz, Tab. 2]. Die Rate steigt mit der Grundfläche und ist bei kleinen Bäumen am höchsten [ebd., Tab. 3].
- Naturwaldreservate in der Schweiz und Niedersachsen: im Mittel 1,5 %/a. Buche 1,4, Fichte 1,5, Tanne 1,3, Eiche 2,0, Bergahorn 1,7, Esche 2,2, Hainbuche 2,2, Linde 1,5, Birke 4,5 %/a; Pionier- und Straucharten deutlich höher: Grauerle 9,1, Hasel 6,7, Mehlbeere 3,3 %/a; Bergkiefer 1,2, Flaumeiche 1,6, Kornelkirsche 1,8 %/a [huelsmann-2018-mortalitaetsmodelle-18-arten, S. 524; Tab. 3, S. 529].
- **Empfohlene Form:** Jährliche Sterbewahrscheinlichkeit logistisch aus ln(BHD) und relativem Grundflächenzuwachs. Für Schritte über mehrere Jahre gilt p_Δt = 1 − (1 − p)^Δt [huelsmann-2018-mortalitaetsmodelle-18-arten, S. 524–525]. Die artweisen Koeffizienten stehen im nicht gelesenen Anhang S1; welche Terme je Art gewählt wurden, steht in Tab. 3 (Buche, Tanne, Hainbuche, Birke: ln(BHD) + log10(relBAI) + quadratischer Zuwachsterm; Bergulme nur der Zuwachs; Fichte BHD, Zuwachs und mittlerer BHD des Bestands, ohne Zusatzgröße nur der Zuwachs) [huelsmann-2018-mortalitaetsmodelle-18-arten, S. 525, 529, Tab. 2–3].
- **Sterben nach Größe und Stellung, ungenutzter Buchenwald im Hainich (A):** 28,5 ha, alle Bäume ab 1 cm BHD, 1999–2007, Grundfläche 36–37 m²/ha: 1,5 % der Stammzahl und 0,66 % der Grundfläche je Jahr [holzwarth-2013-mortalitaet-hainich, S. 3–4, Tab. 1]. Die Rate der Buche bildet eine U-Kurve über dem BHD: am geringsten bei 30–50 cm, ab etwa 60 cm wieder steigend [ebd., S. 5, Abb. 1]. Abgeleitete Stützpunkte (eigene Rechnung, `slp-holzwarth-buche-sterben-*`): etwa 4,3 %/a bei 2 cm, 1,2 % bei 10 cm, 0,45 % bei 20 cm, 0,23 % bei 40 cm, 0,9 % bei 80 cm und 2,4 % bei 100 cm BHD. Kleine Buchen sterben fast nur stehend (rund 85 %) oder werden erdrückt (rund 15 %); dicke Buchen über 60 cm sterben zu rund 80 % durch Werfen und Brechen, oft mit Fäule [ebd., S. 4–5, Tab. 2, eigene Rechnung]. Nur das stehende Absterben hängt vom Zuwachs ab [ebd., S. 5, Abb. 2]. Esche stirbt klein häufiger als Buche, dick seltener und ohne Anstieg [ebd., S. 6]. Geschätzte Lebensdauer der Buche 379 Jahre (319–464) [ebd., S. 6].
- **Dieselbe Fläche bis 2023:** Auf 27,6 ha des Weberstedter Holzes standen 1999, 2007, 2013 und 2023 je ha 519, 465, 505 und 439 Stämme ab 1 cm BHD mit 36,2, 37,5, 39,9 und 39,5 m²/ha Grundfläche; Bäume über 70 cm nahmen zu [schorn-2026-hainich-wiederholungsinventur, S. 3]. Die Grundfläche stieg also bis 2013 und blieb über die Dürrejahre ab 2018 fast gleich. Sterberaten nennt der Aufsatz nicht; sie ließen sich aus dem offenen Datensatz rechnen. Als Prüfwert für den Naturwald ohne Nutzung taugen rund 36–40 m²/ha.
- **Bewirtschaftet gegen ungenutzt, Altbuchen in Hessen (A):** 276 Probekreise in elf Naturwaldreservaten und ihren Wirtschaftswald-Nachbarflächen, Buche ab 100 Jahren, Bäume ab 7 cm BHD 1988/94–2020: natürliche Sterberate 0,5–2,1 %/a (Stammzahl); Wirtschaftswald 0,5–1,0 %/a ohne signifikanten Anstieg in den Dürrejahren, Reservat 2018–2019 1,6 % (günstige) und 2,1 % (trockenere Standorte) [meyer-2022-management-buchensterben-duerre, S. 1162, Abb. 4b]. Im Reservat trifft das Sterben vor allem unterdrückte Bäume, im Wirtschaftswald verlagerte es sich 2018–2019 auf herrschende [ebd., S. 1162, 1165, Abb. 4c]. Im Einzelbaummodell erhöhen Konkurrenz, eine negative klimatische Wasserbilanz der Vegetationszeit (etwa doppelte Wahrscheinlichkeit in sehr trockenen gegenüber feuchten Perioden) und schwach die entnommene Grundfläche die Sterbewahrscheinlichkeit [ebd., S. 1165, Tab. 6, Abb. 5]. Die Koeffizienten stehen in Tab. 6 (Lizenz ohne Bearbeitung, daher hier nicht übernommen).
- **Reservate ohne U-Kurve:** In den Schweizer und niedersächsischen Reservaten fand sich bei keiner Art ein Wiederanstieg bei dicken Bäumen, wohl weil die Reservate erst etwa 60 Jahre ungenutzt sind [huelsmann-2018-mortalitaetsmodelle-18-arten, S. 533]. Im Waldmodell ForClim unterschätzten die zuwachsgesteuerten Funktionen das Sterben kleiner Buchen um rund 60 %, weil das Modell deren Zuwachs überschätzte; die Buchen-Grundfläche lag um gut 30 % zu hoch [ebd., S. 530, S. 536, Tab. 4]. Die Autoren raten für Waldmodelle zu einer U-förmigen Funktion [ebd., S. 536].
- **Welche Sterbefunktion im Modell? (Ergänzung 23.12.2026)** Ein Vergleich von 22 Funktionen in ForClim zeigt: Entscheidend ist der Aufbau der Funktion, nicht die Baumart. Bei wärmerem, trockenerem Klima in Basel stieg das Sterben mit zuwachsbasierten Funktionen um 11 %, mit konkurrenzbasierten sank es unplausibel um 41 %. In sehr langen Läufen lag die Grundfläche um 36 % (Zuwachs) bzw. 162 % (Konkurrenz) zu hoch. Die Autoren raten, jede Funktion im eigenen Modell über die geplante Laufzeit zu prüfen [thrippleton-2021-mortalitaetsalgorithmen, Ergebnisse und Diskussion].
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
- **Grenze zu niedrig für Thüringer Kalkbuchenwald (umstritten):** Die ungenutzte Keula-Teilfläche erreichte 775 m³/ha [hessenmoeller-2018-buchenplenterwald-thueringen, S. 677]; mit dem Verhältnis von Vorrat zu Grundfläche des Kerns (655 m³/ha bei 42,7 m²/ha) sind das grob 50 m²/ha (eigene Rechnung), mehr als die 43 m²/ha nach Döbbeler.

**b2) Plenterwald-Gleichgewicht und Kippschwelle (A, eine Versuchsreihe):** Für den reinen Buchen-Plenterwald in Langula liegt das demographische Gleichgewicht bei 22 m²/ha, 253 m³/ha Schaftholz (306 m³/ha mit Ästen), 99 Bäumen je ha in der Stufe 8–12 cm und 8,1 m³/ha/a Zuwachs [schuetz-2006-buchenplenterwald-gleichgewicht, S. 98]. Bei 24–25 m²/ha (280–290 m³/ha) hört der Durchmesserzuwachs des Nachwuchses praktisch auf; dann geht die Plenterstruktur dauerhaft verloren [ebd., S. 99, Abb. 3]. Hessenmöller u. a. setzen mit Zieldurchmesser 65–70 cm etwa 24 m²/ha und 296–377 m³/ha Derbholz an [hessenmoeller-2018-buchenplenterwald-thueringen, Tab. 1, S. 673]; die beiden Arbeiten passen in der Grundfläche zusammen. Die Thüringer Zielkurve ergibt rund 90 Bäume je ha in 8–12 cm (eigene Rechnung), Schütz 99.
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
| Extinktion b Fichte / Douglasie / Lärche / Kiefer | 0,079 / 0,090 / 0,106 / 0,048 ha/m² | junge Nadelholzbestände, Frankreich, Belgien | [sonohat-2004-lichtdurchlass-nadelholz, Tab. II] | slp-sonohat-b-* |
| Sterberate ungenutzter Buchenwald Hainich (Stammzahl / Grundfläche) | 1,5 / 0,66 %/a | Hainich, ab 1 cm BHD | [holzwarth-2013-mortalitaet-hainich, S. 4] | slp-holzwarth-sterberate-* |
| Sterben Buche bei 10 / 40 / 100 cm BHD | 1,2 / 0,23 / 2,4 %/a (eigene Rechnung) | Hainich | [holzwarth-2013-mortalitaet-hainich, Tab. 2] | slp-holzwarth-buche-sterben-* |
| Lebensdauer Buche | 379 (319–464) Jahre | Hainich | [holzwarth-2013-mortalitaet-hainich, S. 6] | slp-holzwarth-lebensdauer-buche |
| Gleichgewicht Buchen-Plenterwald G / V Schaft / N 8–12 cm | 22 m²/ha / 253 m³/ha / 99 je ha | Langula | [schuetz-2006-buchenplenterwald-gleichgewicht, S. 98] | slp-schuetz-gleichgewicht-* |
| Nachwuchs wächst nicht mehr ab | 24–25 m²/ha | Langula | [schuetz-2006-buchenplenterwald-gleichgewicht, S. 99] | slp-schuetz-wachstumsstillstand-* |
| Einwuchs im Buchen-Plenterwald, aus Nutzung und Zuwachs abgeleitet | etwa 4–17 statt 60 je ha und Jahr (eigene Rechnung, umstritten) | Thüringen | [hessenmoeller-2018-buchenplenterwald-thueringen, Tab. 1]; [schuetz-2006-buchenplenterwald-gleichgewicht, S. 97–98] | slp-einwuchs-*, slp-schuetz-einwuchs-abgeleitet |

## Testfälle für das Modell

Jeder Fall folgt dem Schema Eingangszustand → erwartetes Verhalten → Quelle. Toleranzen sind Vorschläge für die Kalibrierung.

1. **Thüringer Buchenplenterwald im Gleichgewicht.**
   - Eingang: 409 Bäume ab 7 cm BHD je ha (272 / 102 / 35 in den Klassen 7–24 / 25–49 / ab 50 cm), Vorrat 323 m³/ha, Zieldurchmesser 65 cm, Standort mittel.
   - Erwartet: Zuwachs 7,2 m³/ha/a (Tabellenspanne 6,7–7,7), Nutzung je 10 Jahre 132 / 22 / 5 Bäume je Klasse, Einwuchs etwa 60 Bäume je ha und Jahr in 7–10 cm, Vorrat und Stammzahl stabil (± 10 % über 50 Jahre).
   - Quelle: [hessenmoeller-2018-buchenplenterwald-thueringen, S. 673, Tab. 1; S. 677]. Kennungen in `plenterwald-dauerwald.json`.
   - **Umstritten:** Der Einwuchs von etwa 60 ist mit der Nutzung derselben Tabelle (rund 16 Bäume je ha und Jahr) und mit der Zielkurve nicht vereinbar; belegbar sind etwa 4–17 je ha und Jahr (Abschnitt 3, `slp-einwuchs-*`). Der Teiltest Einwuchs sollte am Gleichgewicht der Nutzung (Summe 159 Bäume je ha und Jahrzehnt) geprüft werden, nicht an der 60.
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
15. **U-Kurve des Sterbens im ungenutzten Buchenwald.**
    - Eingang: ungenutzter Buchen-Edellaubholzbestand, Grundfläche etwa 36 m²/ha, Buche mit breiter Durchmesserverteilung bis über 100 cm.
    - Erwartet: Sterberate der Buche am niedrigsten bei 30–50 cm BHD (etwa 0,2 %/a), bei 10 cm etwa 1,2 %/a, bei 80 cm etwa 0,9 %/a, bei 100 cm etwa 2,4 %/a; Grundflächen-Sterberate des Bestands etwa 0,66 %/a. Die Werte unter 7 cm betreffen den Kern nicht.
    - Quelle: [holzwarth-2013-mortalitaet-hainich, S. 4–5, Tab. 2, Abb. 1] (Stützpunkte eigene Rechnung).
16. **Gleichgewicht Buchen-Plenterwald Langula.**
    - Eingang: reiner Buchen-Plenterwald, Zieldurchmesser über 80 cm, Grundfläche 22 m²/ha.
    - Erwartet: stabil über 50 Jahre mit etwa 99 Bäumen je ha in 8–12 cm; Zuwachs etwa 8 m³/ha/a Schaftholz (Derbholz mit Ästen rund 21 % mehr); Einwuchs bei 8 cm etwa 4–6 je ha und Jahr (eigene Rechnung).
    - Quelle: [schuetz-2006-buchenplenterwald-gleichgewicht, S. 97–98].
17. **Kippschwelle des Nachwuchses.**
    - Eingang: Buchen-Plenterwald, Grundfläche schrittweise von 20 auf 28 m²/ha angehoben.
    - Erwartet: Durchmesserzuwachs eines 10-cm-Baums etwa 2,2 / 1,7 / 0,8 mm/a bei 20 / 22 / 25 m²/ha, nahe null ab etwa 27 m²/ha (eigene Rechnung); ab 24–25 m²/ha geht die Plenterstruktur verloren.
    - Quelle: [schuetz-2006-buchenplenterwald-gleichgewicht, S. 97, Gl. 4; S. 99].
18. **Licht unter Nadelholz.**
    - Eingang: gleichaltrige Reinbestände, etwa 20–35 Jahre alt, mit 20 und 40 m²/ha.
    - Erwartet: Fichte etwa 21 / 4 %, Douglasie 16 / 3 %, Lärche (Sommer) 12 / 1,5 %, Kiefer 39 / 15 % der Globalstrahlung (eigene Rechnung, Streuung mehrere Prozentpunkte).
    - Quelle: [sonohat-2004-lichtdurchlass-nadelholz, Tab. II].
14. **Verbiss und Entmischung.**
    - Eingang: Mischverjüngung aus Buche, Eiche und Edellaubholz ohne Zaun bei Thüringer Verbissprozenten von 2013.
    - Erwartet: Der Eichen- und Edellaubanteil fällt über die Jahre deutlich gegenüber dem gezäunten Vergleich. Der Buchenanteil steigt.
    - Quelle: qualitativ [stmelf-2024-forstliches-gutachten-bayern, S. 14–15]; Prozente [pefc-thueringen-2015-waldbericht, Tab. 4.38]. Das Ausmaß ist nicht belegt.

## Streitpunkte

- **Höhe der Hintergrundsterblichkeit:** Versuchsflächen und Reservate (1–2 %/a, mit Selbstdurchforstung) widersprechen den Waldzustandswerten (0,2–0,7 %/a) nicht. Die Werte messen Verschiedenes. Wer sie unbesehen kombiniert, zählt doppelt.
- **Zuwachs als Sterbe-Prädiktor:** In Reservaten sinkt die Sterbewahrscheinlichkeit mit steigendem Zuwachs [huelsmann-2018-mortalitaetsmodelle-18-arten, S. 533]. Für Verjüngung im tiefen Schatten gilt das Gegenteil [petrovska-2022-ueberleben-schatten-buche, S. 52–53]. Hülsmann et al. berichten zudem, dass ihre empirischen Funktionen im Waldmodell ForClim bei Buche und in Langzeitläufen Probleme machten [S. 522].
- **Sterben unterdrückter Bäume im Hainich:** Auf der Fläche Weberstedter Holz (1999–2007) starben kleine Buchen deutlich häufiger (bei 7–10 cm etwa 1,2–1,8 %/a, eigene Rechnung) [holzwarth-2013-mortalitaet-hainich, Tab. 2] als auf den ungenutzten Hainich-Flächen der Biodiversitäts-Exploratorien 2009–2016, wo Bäume unter halbem Mitteldurchmesser mit rund 0,5 %/a starben (eigene Rechnung: 82 Tote unter 2389 Bäumen in etwa 7 Jahren) und nicht häufiger, als das genutzte BWI-Grundmodell erwartet (eigene Auswertung, siehe `simulation/kern/PRUEFBERICHT.md`, Abschnitt 11.2, und `kern-kalibrierung.json`). Mögliche Gründe: Kluppschwelle 1 cm gegen 7 cm, der Hitzesommer 2003, ein dichter, erst seit 1997 ungenutzter ehemaliger Plenterwald, Erdrücken durch fallende Altbäume. Dazu kommt der verschiedene Bezug: Holzwarth u. a. rechnen je Durchmesser, die Auswertung der Exploratorien fasst alle Bäume unter halbem Mitteldurchmesser zusammen, also auch dickere als 10 cm. Ein Teil des Abstands kann daher rühren; geprüft ist das nicht. Beide Befunde stehen nebeneinander.
- **Einwuchs im Buchen-Plenterwald:** Sollwert etwa 60 je ha und Jahr [hessenmoeller-2018-buchenplenterwald-thueringen, S. 677] gegen etwa 4–17 aus Nutzung, Zielkurve und Zuwachs (eigene Rechnung aus [hessenmoeller-2018-buchenplenterwald-thueringen, Tab. 1] und [schuetz-2006-buchenplenterwald-gleichgewicht, S. 97–98]).
- **Gleichgewichtsvorrat:** Schütz 2006 sieht das Gleichgewicht bei 253 m³/ha Schaftholz und 22 m²/ha; Hessenmöller u. a. 2018 empfehlen 296–377 m³/ha Derbholz bei etwa 24 m²/ha und halten Schütz' Datengrundlage für zu schmal [hessenmoeller-2018-buchenplenterwald-thueringen, S. 669, Tab. 1]. In der Grundfläche liegen beide nahe beieinander; der Vorratsunterschied ist zum Teil Volumendefinition (Schaft ohne Äste gegen Derbholz).
- **Licht unter Nadelholz:** Die Spielannahme "Fichte, Douglasie wie Buche; Lärche wie Kiefer" widerspricht den Messungen [sonohat-2004-lichtdurchlass-nadelholz, Tab. II]; die Messungen decken aber nur junge Fichten- und Douglasienbestände ab.
- **Mastfrequenz:** Die heutige Mastfrequenz ist höher als im 20. Jahrhundert. Ob sie auf Klimawandel oder Methodik beruht, bleibt offen [nussbaumer-2016-mastjahre-europa, S. 20–21].
- **Wirkung des Zauns:** Die BWI 2022 fand bundesweit wenig Unterschied zwischen Flächen mit und ohne Zaun (siehe `wildeinfluss-verjuengung.md`). Bayern zeigt eine deutliche Entmischung durch Verbiss. Die Ursachen dafür sind ungeklärt.

## Bedeutung für Waldbesitzer

- Unter dichtem Buchenschirm kommt kaum Licht an; Eiche braucht deutlich mehr Licht als Buche, schon für das Überleben und erst recht für gutes Wachstum.
- Buchenverjüngung kann unter Schirm Jahrzehnte warten, Ahorn deutlich kürzer.
- Mastjahre bei Buche kommen heute je nach Raum und Mastschwelle etwa alle zwei (Sachsen-Anhalt 1991–2024, Spielgrundwert in `../arten/lebewelt-mast-und-jahreslauf.md`) bis fünf Jahre (Europa-Mittel); wer naturverjüngen will, bereitet den Boden vor einem erwarteten Mastjahr vor.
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
- Neu belegt (Stand 2026-12-19): Lichtkoeffizienten für Fichte, Douglasie, Lärche und Kiefer aus Messungen (Testfall 18), die Größenform des Sterbens im ungenutzten Buchenwald (Testfall 15) und das Plenter-Gleichgewicht mit Kippschwelle (Testfälle 16–17). Der Einwuchs-Sollwert von Testfall 1 ist umstritten (Abschnitt 3). Unabhängigkeit: Die Keula-Testfälle 2 und 3 stammen aus einer anderen Datenreihe als Holzwarth (Weberstedter Holz) und Schütz (Langula; aus Keula nur zwei Wertepaare von 1952); die Langula-Flächen gehören zum Genossenschaftswald, den Hessenmöller als "Hainich" führt, Testfall 16–17 und Testfall 1 sind deshalb nicht sicher unabhängig.

## Offene Fragen

- Koeffizienten der Mortalitätsmodelle von Hülsmann et al. 2018: Der Anhang S1 (Tab. S4) steht nur auf der Verlagsseite, die am 21.12.2026 den automatisierten Abruf verweigerte; er bleibt ungelesen. Die gewählte Modellform je Art ist aus Tab. 3 bekannt (Steckbrief). Die Kalibrierdaten liegen frei auf EnviDat (ODbL); als Ausweg können die Koeffizienten dort selbst nachgeschätzt werden [huelsmann-2018-mortalitaetsmodelle-18-arten, S. 540]. Ebenso fehlt die Zuwachs-Hilfsgleichung S12 von Holzwarth u. a. 2013 (Zusatzmaterial nicht abrufbar).
- Reineke-SDI und Mischungseffekte (Pretzsch und Biber 2005 und 2016), Archambeau et al. 2020: nicht gelesen wegen Bot-Sperren der Verlage. Eine Metaanalyse über 53 Versuchsflächen gibt einen mittleren Mehrzuwachs der Mischung von 1,19–1,24 gegenüber Reinbeständen gleicher Anteile, mit großer Streuung (−29 bis +153 %) [dieler-2017-bewirtschaftung-produktivitaet, Abb. 4]; für einen Mischungsterm im Zuwachs fehlen damit weiter die Formen, nicht mehr die Größenordnung. Holzwarth et al. 2013 ist gelesen; deren Zusatzmaterial (Zuwachs-Hilfsgleichung, Todesarten je Durchmesser) nicht.
- Lichtdurchlass unter älteren Fichten- und Douglasienbeständen (über 40 Jahre), unter Tanne und unter Edellaubholz, möglichst als PAR und mit Grundfläche. Ohne Grundfläche liegen Messungen unter Tanne (4,6–6,2 %) und unter Mischbestand mit Hainbuche (höchstens 1,6 %) vor [dobrowolska-1998-licht-tannenverjuengung-jata, Tab. 2].
- Herkunft des Sollwerts "etwa 60 Einwüchse je ha und Jahr" (Gräbedünkel 2015; am 23.12.2026 erneut gesucht, nicht gefunden) und gemessener Einwuchs auf den Thüringer Plenter-Versuchsflächen.
- Schattentoleranz in Zahlen für Tanne, Douglasie, Hainbuche, Linde, Esche, Fichte, Kiefer und Birke, etwa nach Niinemets und Valladares 2006: nicht gelesen. Petriţan u. a. 2009 (Wachstum) und 2007 (Sterben) sind gelesen und decken nur Buche, Bergahorn und Esche ab.
- Samenmengen je ha und Ausbreitungskurven. Für Tanne liegt ein Erntewert vor: rund 150 kg Samen je ha bei Vollmast [schirmer-2004-vermehrungsgut-weisstanne, S. 55], eine Mast im Mittel alle drei Jahre [wohlgemuth-2016-samenproduktion-waldbaeume]. Für Lärche und Douglasie fehlen Zahlen. Bodenvegetation: siehe `verjuengung-in-luecken-und-auf-freiflaechen.md`.
- Pflanzenzahlen je ha aus der BWI 4 für Thüringen.
- Thüringer Forstliche Gutachten nach 2013 (das Kreisgutachten ist seit 13.01.2026 nicht mehr vorgeschrieben, siehe `../wild-jagd/verbiss-und-schaelgutachten-thueringen.md`).
- Messdaten aus Weisergattern und Zusammenhang zwischen Wilddichte und Verbiss: teilweise beantwortet in `../wild-jagd/verbiss-dosis-wirkung.md`; Thüringer Einzeldaten fehlen weiter.
- Höhenverlust je Verbiss für Eiche und Edellaub (keine Einzelereignis-Versuche gelesen).
- Gemessener Einwuchs je ha in Schweizer und Schwarzwälder Plenterwäldern.
- Dauer vom Sämling bis 7 cm BHD als Messwert.
