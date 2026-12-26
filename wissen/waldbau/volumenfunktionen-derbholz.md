---
titel: Volumenfunktionen für Derbholz – freie Quellen, BWI-Volumen als Prüfstein, Grundlagen für eine Neueinstellung des Wachstumsmodells
thema: waldbau
status: belegt
stand: 2026-12-26
geltung: Deutschland (Volumenfunktionen), Thüringen (BWI-Vergleich)
quellen: [riedel-2017-bwi2012-methoden, thuenen-2026-bwi-rohdaten-api, thuenen-2026-bwi-ergebnisdatenbank, nwfva-2019-treegross-modelleinstellungen, albert-2024-ertragstafeln-datensatz, albert-2024-ertragstafeln-nwfva, vonderach-2025-tapes, vonderach-2025-rbdat, kublin-2013-schaftkurve-bspline]
---

# Volumenfunktionen für Derbholz

## Kurzfassung

Wie viel Holz in einem Baum steckt, wird aus Durchmesser in Brusthöhe (BHD) und Höhe geschätzt. Die gängigen Verfahren unterscheiden sich um einige Prozent, bei der Birke um rund 20 %. Frei lizenziert sind die Funktionen hinter den Ertragstafeln der NW-FVA [nwfva-2019-treegross-modelleinstellungen], die Schaftkurven TapeS [vonderach-2025-tapes] und BDAT [vonderach-2025-rbdat]. Als Prüfstein eignen sich die Baumvolumen der Bundeswaldinventur (BWI). Sie sind aber selbst mit BDat 3.0 gerechnet und nutzen zusätzlich einen oberen Stammdurchmesser [riedel-2017-bwi2012-methoden, S. 33–34].

## Grundlagen

- **Derbholz** ist Holz ab 7 cm Durchmesser mit Rinde. In diesem Maß stehen auch die Vorräte der NW-FVA-Tafeln, dort für Ober- und Zwischenstand [albert-2024-ertragstafeln-nwfva, S. 19].
- **Formzahl** ist das Verhältnis des Stammvolumens zu einem Zylinder aus BHD und Höhe.
- **Tafeln und Volumenfunktion gehören zusammen.** Die NW-FVA-Tafeln entstanden mit dem Wachstumssimulator TreeGrOSS [albert-2024-ertragstafeln-nwfva, S. 6]. Dessen veröffentlichte Einstellungen von 2019 rechnen Derbholz nach Bergel (1973, 1974, 1987) [nwfva-2019-treegross-modelleinstellungen]. Dass genau diese Fassung den Tafeln zugrunde liegt, sagt die Quelle nicht.
- **BWI-Volumen:** BDat 3.0 mit BHD, Höhe und oberem Durchmesser. Dieser ist an einem Teil der Bäume gemessen, sonst ein mittlerer Formquotient der Inventur [riedel-2017-bwi2012-methoden, S. 33–34]. Auch die Tabellen der BWI 2022 nennen BDat 3.0 [thuenen-2026-bwi-ergebnisdatenbank].

### Freie Funktionen

| Quelle | Arten | Eingang | Lizenz |
|---|---|---|---|
| TreeGrOSS-Einstellungen [nwfva-2019-treegross-modelleinstellungen] | Eiche, Buche, Fichte, Douglasie, Kiefer, Lärchen, Roteiche, Küstentanne, Birke, Erle, Pappel, Eberesche | BHD, Höhe | CC BY 4.0 |
| TapeS [vonderach-2025-tapes] | 8 Schaftmodelle, 36 Arten zugeordnet | BHD, Höhe, wahlweise weitere Durchmesser | BSD-2 |
| BDAT [vonderach-2025-rbdat] | 36 Arten | BHD, Höhe, wahlweise oberer Durchmesser | BSD-2 |

## Zahlen

### Freie Funktionen gegen BWI-Volumen, Thüringen 2022

Eigene Rechnung mit 15.754 Probebäumen ab 10 cm BHD. Abweichung der Vorratssumme in Prozent. „Simulationskern“ ist die frühere Formzahlgleichung des Projekts, die an die Tafeln angepasst war (bis 23.12.2026) [thuenen-2026-bwi-rohdaten-api].

| Baumart | Bäume | TreeGrOSS-Funktion | TapeS nur mit BHD und Höhe | Simulationskern |
|---|---|---|---|---|
| Fichte | 6.682 | −2,0 | +3,8 | −3,6 |
| Kiefer | 2.869 | +0,2 | −0,3 | +3,9 |
| Buche | 3.769 | +3,8 | +3,7 | +5,6 |
| Eiche | 1.278 | +5,8 | +2,2 | +1,4 |
| Douglasie | 105 | +0,8 | +1,9 | −1,1 |
| Lärche | 549 | −0,6 | −0,4 | +2,9 |
| Birke | 429 | +4,8 | +20,9 | +11,1 |
| Erle | 73 | −0,4 | +8,6 | +6,2 |

- Der frühere Kern lag bei starken Kiefern zu hoch: +8,0 % bei 30–50 cm und +16,2 % ab 50 cm. Bei der Lärche, die mit der Kieferngleichung rechnete, waren es +4,8 und +13,2 %, bei der Birke ebenso +17,6 und +47,2 % (nur 12 Bäume ab 50 cm).
- TapeS liegt mit dem oberen Durchmesser der BWI viel näher am BWI-Volumen. In einer Stichprobe von 80 Bäumen je Art sinkt die Abweichung im Mittel bei Fichte von +4,7 auf +0,3 %, bei Buche von +5,2 auf −0,2 % und bei Birke von +21,0 auf +4,4 %. Der Unterschied kommt also vor allem aus der angenommenen Stammform, nicht aus der Schaftkurve.
- Für den einzelnen Baum streut das Volumen viel stärker als für die Summe. Bei Fichte beträgt der Fehler aus BHD und Höhe rund 21 % bei den kleinsten Bäumen, 9 % bei 1 m³ und 4 % bei 8 m³; ein Durchmesser in 7 m Höhe senkt ihn um rund 1,5 bis 3 Prozentpunkte (abgelesen) [kublin-2013-schaftkurve-bspline, S. 992, Abb. 6].

### Dieselben Funktionen gegen die Ertragstafeln

Eigene Rechnung: Volumen des Mittelstamms (Tafel-Durchmesser und Mittelhöhe) mal Stammzahl, verglichen mit dem Tafelvorrat, ab 10 cm mittlerem Durchmesser [albert-2024-ertragstafeln-datensatz].

| Baumart | Tafelwerte | TreeGrOSS-Funktion | TapeS | TapeS bei Dg 15 / 25 / 35 / 45 / 55 cm |
|---|---|---|---|---|
| Fichte | 79 | +4,5 | +7,7 | +12,4 / +9,5 / +6,4 / +2,1 / – |
| Kiefer | 88 | −0,5 | −1,1 | −7,3 / +3,2 / +0,5 / −4,7 / – |
| Buche | 97 | −2,9 | −2,5 | −0,4 / +0,8 / −2,5 / −5,4 / −7,3 |
| Eiche | 153 | +1,2 | −1,9 | +8,0 / −1,5 / −4,5 / −4,7 / −4,7 |
| Douglasie | 77 | −1,4 | −1,3 | +7,4 / +4,6 / −1,1 / −5,5 / −6,1 |

Ein Teil der Abweichung entsteht, weil ein Mittelstamm den Bestand nur näherungsweise vertritt. In jungen Beständen liegen Einzelwerte zwischen −27 und +53 % daneben.

## Streitpunkte

- **Kein unabhängiger Prüfstein.** BWI-Volumen sind Modellwerte. Eine Übereinstimmung mit BDAT sagt wenig, eine mit TapeS oder Bergel etwas mehr. Gemessene Volumen gefällter Bäume wurden nicht frei gefunden.
- **Tafel oder Inventur:** Bei Fichte liegt TapeS über Tafel und BWI. Eine Einstellung auf TapeS hebt den Vorrat also über beide.

## Bedeutung für Waldbesitzer

Wer Vorräte aus zwei Quellen vergleicht, etwa Forsteinrichtung und Ertragstafel, sollte nach der Volumenfunktion fragen. Unterschiede von 5 % können allein daher kommen.

## Bedeutung für die Simulation

Seit 23.12.2026 rechnet der Simulationskern mit den TreeGrOSS-Funktionen; übriges Laubholz langer Lebensdauer rechnet mit der Buche, kurzer Lebensdauer mit der Birke, die Tanne mit der Fichte. Für eine Umstellung auf eine andere Volumenfunktion braucht es:

1. Tafelwerte `et-*` für Stammzahl, Grundfläche, mittleren Durchmesser, Mittelhöhe und Vorrat. Grundfläche, Durchmesser und Höhe bleiben von der Volumenfunktion unberührt; an ihnen sollte das Wachstum eingestellt werden.
2. Für Vorrat und Volumenzuwachs einen neuen Sollwert: Tafelvorrat mal dem Verhältnis der neuen Funktion zur Tafelfunktion. Sonst gleicht das Wachstum einen reinen Umrechnungsunterschied aus.
3. BWI-Volumen je Art und Durchmesser als Gegenprobe (`nhv-bwi-volumen-th-*`).
4. Für Birke, Erle und Pappel eigene Funktionen statt der Kiefern- oder TapeS-Birkenform.

Für den Vorrat im Kern passen die TreeGrOSS-Funktionen am besten zu Tafel und BWI zugleich. TapeS bleibt für Sortierung und Stammform die reichere Quelle. Das ist eine Empfehlung aus dieser Rechnung, keine Aussage der Quellen.

## Offene Fragen

- Anpassungsgüte und Zahl der Probestämme von TapeS außer bei Fichte: Der Grundlagenartikel beschreibt nur 387 Fichten und prüft an denselben Bäumen [kublin-2013-schaftkurve-bspline, S. 985]. Ob das TapeS-Modell für Fichte genau auf diesen Bäumen beruht, sagt das Paket nicht. Die Ursprungsarbeiten der Bergel-Funktionen sind nicht gelesen.
- Mittlere Formquotienten der BWI 2022 je Art. Mit ihnen ließe sich TapeS ohne gemessenen oberen Durchmesser auf die BWI-Form bringen.
