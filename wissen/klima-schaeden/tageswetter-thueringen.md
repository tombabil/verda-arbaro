---
titel: Tageswetter in Thüringen – Verteilungen 1961–1990 und 1991–2020, Auslöseschwellen im Wald und ein einfacher Wettergenerator
thema: klima-schaeden
status: belegt
stand: 2026-12-26
geltung: Thüringen (sieben DWD-Stationen vom Becken bis zur Kammlage); Schwellen teils Deutschland, Mitteleuropa oder Finnland
quellen: [dwd-2026-tageswerte-kl-thueringen, dwd-2024-klimamittel-1991-2020, dwd-2026-cdc-opendata, ailliot-2015-wettergeneratoren-ueberblick, dwd-2026-wbi-dokumentation, dwd-2014-kurzbeschreibung-wbi, dwd-2026-wbi-nachberechnung, plothe-2024-wbi-praxis-afz, lau-2026-indikator-e3-waldbrandgefaehrdung, thueringenforst-2026-waldbrandgefahrenstufenkarte, thueringenforst-2026-waldschutzinfo-waldbrand, ufz-2026-duerremonitor, ffk-gotha-2026-bodenfeuchte-august, lenz-2015-dissertation-frostresistenz, vitasse-2014-frostresistenz-phaenologie, traiser-2026-klimawandel-bwi-standorte, nykaenen-1997-schneeschaeden, zubizarreta-2012-wind-schnee-hwind, dwd-2026-warnkriterien, dwd-2026-lexikon-beaufort, zeppenfeld-2023-wintersturm-boeen, hanewinkel-2015-windwurfschaeden, baier-2007-phenips, vanwagner-1985-fwi-gleichungen, vanwagner-1987-fwi-entwicklung, allen-1998-fao-56, usno-2026-astronomische-rechenformeln, schlyter-planetenpositionen, foerderdatenbank-2026-forstwirtschaftliche-massnahmen-thueringen, tlt-2024-drs-8-195-waldbraende-saale-orla, bjagdg-2026, meyer-2023-spaetfrost-modell-buche, sakai-1987-frost-survival]
---

# Tageswetter in Thüringen

## Kurzfassung

Die Simulation braucht für einen Tagesschritt drei Dinge: wie das Wetter an einem Tag in Thüringen verteilt ist, ab welchen Werten im Wald etwas geschieht, und einen Generator, der beides erzeugt. Für den ersten Teil sind die Tageswerte von sieben DWD-Stationen zwischen 164 und 938 m Höhe ausgewertet, je für 1991–2020 und 1961–1990 (eigene Auswertung, CC-BY-Daten des DWD) [dwd-2026-tageswerte-kl-thueringen]. Zwischen Becken und Kamm liegen 4 °C im Jahresmittel, fast das Dreifache an Niederschlag, die doppelte Zahl nasser Tage, 25 gegenüber 135 Schneedeckentagen und 12 gegenüber 0,4 heißen Tagen. Seit 1961–1990 sind Sommer- und heiße Tage im Becken um rund die Hälfte bis das Doppelte häufiger geworden, Eis- und Schneedeckentage um ein Viertel bis ein Drittel seltener; der Median des letzten Frosts ist im Becken kaum früher, die Spätfrosttage nach Traiser-Abgrenzung sind dort fast gleich geblieben.

Die Auslöseschwellen für Brand, Spätfrost, Nassschnee, Sturm und Dürre sind unten mit Quelle gesammelt. Wie Tageswetter Arbeit, Befahrbarkeit und Pflanzung begrenzt, steht in `verfahren/arbeitswetter-befahrbarkeit-pflanzwetter.md`; die Wirkung auf Wild und Jagd in `wild-jagd/wetter-mond-wild-und-jagd.md`.

Vorgeschlagen wird ein einfacher Generator nach dem verbreiteten Grundmuster: Markow-Kette für nasse und trockene Tage, Gammaverteilung der Mengen, Temperatur als Abweichung mit Erhaltungsneigung [ailliot-2015-wettergeneratoren-ueberblick, S. 103]. Ein Probelauf trifft Zahl der nassen Tage, Frost-, Eis-, Sommer- und Böentage gut, unterschätzt aber die Schwankung der Monatssummen um 20–28 % und die längsten Trockenperioden im Becken um 1–2 Tage – die in der Literatur bekannte Schwäche dieses Modelltyps (ebd., S. 105).

## Grundlagen

### Daten und Verfahren (eigene Auswertung)

- **Stationen und Höhenstufen:** Becken – Artern (164 m), Erfurt-Weimar (317 m); Hügelland – Meiningen (450 m), Bad Lobenstein (496 m); Kammlage – Kleiner Inselsberg (732 m, Gipfel), Neuhaus am Rennweg (845 m), Schmücke (938 m) [dwd-2026-tageswerte-kl-thueringen, Ergänzung 2026-12-21].
- **Grundlage:** geprüfte Tageswerte („historical“), Datensatz „Tägliche Stationsbeobachtungen (Temperatur, Druck, Niederschlag, Sonnenscheindauer, etc.) für Deutschland, Version v24.3“, Quellenvermerk Deutscher Wetterdienst, Lizenz CC BY 4.0 (ebd.; [dwd-2026-cdc-opendata]).
- **Auswertung:** Skript `werkzeuge/tageswetter_dwd.py`; es lädt die Daten selbst, im Repository liegen nur die verdichteten Kennzahlen (`wissen/zahlen/tageswetter-dwd-stationen.json`, Kennungen `tw-<station>-<zeitraum>-<größe>`, Monatsreihen im Feld `reihe`).
- **Schwellen:** nasser Tag ab 1,0 mm; Frosttag Minimum unter 0 °C; Eistag Maximum unter 0 °C; Sommertag Maximum ab 25 °C; heißer Tag ab 30 °C; Bodenfrost Minimum 5 cm über dem Boden unter 0 °C; Schneedeckentag ab 1 cm; Böentage nach den Untergrenzen der Beaufort-Stufen 8 (17,2 m/s) und 10 (24,5 m/s) [dwd-2026-lexikon-beaufort]. Ein Monat zählt nur mit mindestens 90 % gültigen Tagen.
- **Kontrolle:** Die Auswertung trifft die amtlichen Normalwerte 1991–2020, etwa Erfurt-Weimar 9,0 °C, 535 mm, 87 Frost-, 34 Sommer- und 6,8 heiße Tage; Schmücke 5,5 °C (amtlich 5,4 °C), 1.318 mm (amtlich 1.313 mm), 133 Frosttage [dwd-2024-klimamittel-1991-2020; dwd-2026-tageswerte-kl-thueringen].
- **Lücken:** 1961–1990 vollständig nur in Artern, Erfurt-Weimar, Bad Lobenstein und (bis auf rund 4 % der Temperaturtage) am Kleinen Inselsberg. Meiningen beginnt 1979, Schmücke Mitte 1978, Neuhaus hat rund zehn Jahre Temperatur. Böen sind vor 1991 lückenhaft; Bad Lobenstein und Kleiner Inselsberg haben weder Böen noch Sonnenschein [dwd-2026-tageswerte-kl-thueringen, Ergänzung 2026-12-21]. Vergleiche der Zeiträume deshalb nur an den vier vollständigen Stationen.
- **Nicht geprüft:** Stationsverlegungen (Erfurt-Weimar 1957, 1995; Neuhaus 1978, 1987) und die genaue Zuordnung der morgens gemessenen Niederschlagssumme zum Kalendertag.

### Auslöseschwellen im Wald (Überblick)

**Waldbrandgefahrenindex (WBI) des DWD.** Fünf Stufen; der Tageswert ist der höchste Stundenwert während der Tageslichtstunden [dwd-2026-wbi-dokumentation, Einleitung, Tab. 1]. Aufbau nach dem kanadischen Fire Weather Index; die Feuerintensität nach Byram ergibt sich aus Verbrennungswärme, brennbarer Biomasse und Laufgeschwindigkeit des Bodenfeuers (ebd., Modellstruktur). Stündliche Eingänge: Lufttemperatur, relative Feuchte, Wind, Niederschlag oder Schnee, kurz- und langwellige Strahlung; der Vegetationszustand geht als Blattflächenindex aus Satellitendaten ein, die Streufeuchte ist eine innere Modellgröße [dwd-2026-wbi-dokumentation, Datenversorgung; plothe-2024-wbi-praxis-afz, S. 42–43]. Drei Gefährdungsregionen mit Streuauflage 1,2 cm (Kiefer), 3,5 cm (Misch-) und 4,5 cm (Laubwald) [dwd-2026-wbi-dokumentation, Bodenauflage]. Streufeuchte über 35 % macht eine Zündung sehr unwahrscheinlich, unter 9 % ist die Streu extrem zündfähig (ebd.; gleich [dwd-2014-kurzbeschreibung-wbi, S. 1]). Als Orientierung für die relative Luftfeuchte nannte der DWD 2014 einen Daumenwert von 40 % [dwd-2014-kurzbeschreibung-wbi, S. 3], die Fassung 2026 zeigt Stufe 5 bei unter 30 % [dwd-2026-wbi-dokumentation, Modellverhalten, Abb. 1]. Der Index wird seit der Neufassung ganzjährig berechnet [dwd-2026-wbi-dokumentation, Einleitung; plothe-2024-wbi-praxis-afz, S. 41]; die Thüringer Karte erscheint in der Regel März bis Oktober [thueringenforst-2026-waldbrandgefahrenstufenkarte].

**Maßnahmen je Stufe in Thüringen** (Angaben von ThüringenForst, keine Rechtsauskunft): Stufe 3 Information; Stufe 4 Sperrung öffentlicher Grill- und Feuerstellen möglich, Feuer im Wald generell verboten; Stufe 5 flächige Sperrung besonders gefährdeter Gebiete [thueringenforst-2026-waldbrandgefahrenstufenkarte]. Thüringer Brandfläche 2025 zu 99,6 % an Tagen der Stufe 3–4 [thueringenforst-2026-waldschutzinfo-waldbrand, S. 4].

**Buchdrucker.** Flugschwelle 16,5 °C, Entwicklungsnullpunkt 8,3 °C, 557 Gradtage je Generation und 14,5 h Tageslänge für die Diapause stehen bereits belegt in `buchdrucker-kupferstecher.md`; sie lassen sich direkt aus dem Generator speisen: die Wärmesummen bis Schwärmen und Befall aus dem Tagesmaximum, die Brutentwicklung aus der Rindentemperatur [baier-2007-phenips, Abschnitt 3.2.1 und Anhang].

**Spätfrost nach dem Austrieb.** Die Frosthärte ist beim Knospenaufbruch und Blattaustritt am geringsten [vitasse-2014-frostresistenz-phaenologie, S. 7; lenz-2015-dissertation-frostresistenz, PDF-S. 31]. Junge Blätter beim Austritt vertragen bis −8,5 °C (Vogelkirsche) bzw. nur −3,2 °C (Esche) (Temperatur, bei der die Hälfte des Gewebes stirbt); spät austreibende Arten wie Buche, Traubeneiche, Esche und Bergahorn liegen beim Knospenaufbruch über −6 °C [lenz-2015-dissertation-frostresistenz, PDF-S. 32]. Rotbuche: −4,8 °C für austreibende Blätter, −21 °C im Winter (ebd., PDF-S. 65, 31). Nach großem Spätfrost dauerte die Wiederbelaubung 16–34 Tage [vitasse-2014-frostresistenz-phaenologie, S. 7]. Erste Schäden, also höher als die genannten Werte, treten an jungen Blättern der Stieleiche bei −2,0 bis −2,5 °C auf (ebenso bei Buche und Esche), an der Weißtanne in der Wachstumszeit bei −3 °C am Triebende und −4 °C an den Nadeln [sakai-1987-frost-survival, S. 64, 157]. Für Fichte und Douglasie nach dem Austrieb fehlt weiter ein Messwert.

**Nassschnee, Duft, Eisanhang.** Schnee sammelt sich rasch auf Kronen bei +0,6 bis −3 °C und Wind unter 9 m/s; schwere Schäden ab über 60 mm, mäßige ab etwa 40 mm Niederschlag je Ereignis; Nadelbäume ab etwa 50 kg/m², Laubbäume schon unter 25 kg/m² (grobe Schätzung nach älteren Arbeiten); Raureif und Eis erhöhen die Kronenlast um bis zu 50–60 % [nykaenen-1997-schneeschaeden, S. 197–198]. In Finnland verursachten 2001 rund 30 kg/m² Nassschnee bei Tagesmitteln um 0 °C und nur 8–13 m/s Wind 70 % der Schäden dreier Stürme [zubizarreta-2012-wind-schnee-hwind, S. 183–184, 191–192]. Der DWD warnt bis 800 m Höhe ab 30–40 cm Neuschnee in 24 Stunden vor starkem Schneefall [dwd-2026-warnkriterien, Schneefall]. Thüringer Ereignisse: `ereignisse/ereignis-schneebruch-1980-1981.md` (100–230 mm in 10–15 Tagen) passt zur Schwelle von 60 mm.

**Sturm.** Beaufort 10 (24,5–28,4 m/s) „bricht Bäume“, 11 (28,5–32,6 m/s) „entwurzelt Bäume“ [dwd-2026-lexikon-beaufort]. DWD-Warnstufen für Böen: Sturmböen 18–24 m/s, Orkanböen ab 33 m/s [dwd-2026-warnkriterien, Windböen]. Im Lothar-Modell steigt die Schadwahrscheinlichkeit am steilsten zwischen 31 und 46 m/s Böe; bei 30 m/s und 30 m Höhe ist Fichte dreimal so gefährdet wie Eiche oder Buche [zeppenfeld-2023-wintersturm-boeen, S. 1050–1052], was die Reihung in [hanewinkel-2015-windwurfschaeden] bestätigt. Kritische Windgeschwindigkeit (10-Minuten-Mittel) entwurzelter Fichten am offenen Rand in Finnland 9–21 m/s [zubizarreta-2012-wind-schnee-hwind, S. 188, Tab. 4].

**Dürre und Hitze.** Der Dürremonitor des UFZ gibt den Bodenfeuchteindex als Perzentil: 0,20–0,30 ungewöhnlich trocken, 0,10–0,20 moderate, 0,05–0,10 schwere, 0,02–0,05 extreme, unter 0,02 außergewöhnliche Dürre; Vergleichszeitraum seit Juni 2025 1974–2023 [ufz-2026-duerremonitor]. Für den Oberboden (0–25 cm) nennt das UFZ unter 50 % nutzbarer Feldkapazität beginnenden, unter 30 % Trockenstress (ebd.); das Thüringer Messnetz teilt anders ein: trocken 20–40 %, sehr trocken unter 20 % [ffk-gotha-2026-bodenfeuchte-august, S. 4]. Klimatische Wasserbilanz und heiße Tage stehen in `geodaten/klimaprojektionen-naturraeume-thueringen.md`. Baumbezogene Schwellen für Luftfeuchtedefizit oder Blatthitze wurden nicht gefunden.

## Zahlen

### Jahreswerte 1991–2020 (eigene Auswertung)

Quelle aller Werte: [dwd-2026-tageswerte-kl-thueringen], Kennzahlen `tw-*-1991-2020-*`.

| Station | Höhe | Temp. | Niederschlag | nasse Tage | Frost | Eis | Sommer | heiß | Schneedecke ≥ 1 cm | Böe ≥ Bft 8 | Böe ≥ Bft 10 | Sonne h |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Artern | 164 m | 9,7 °C | 485 mm | 93 | 75 | 19 | 48 | 11,9 | 25 | 35 | 3,8 | 1.667 |
| Erfurt-Weimar | 317 m | 9,0 °C | 535 mm | 96 | 87 | 25 | 34 | 6,8 | 35 | 32 | 3,0 | 1.700 |
| Meiningen | 450 m | 8,3 °C | 648 mm | 117 | 97 | 29 | 29 | 5,0 | 53 | 18 | 1,4 | 1.566 |
| Bad Lobenstein | 496 m | 7,7 °C | 826 mm | 136 | 110 | 25 | 36 | 6,8 | 57 | – | – | – |
| Kleiner Inselsberg | 732 m | 6,5 °C | 1.179 mm | 154 | 115 | 49 | 13 | 1,2 | 100 | – | – | – |
| Neuhaus am Rennweg | 845 m | 6,0 °C | 1.155 mm | 148 | 127 | 57 | 11 | 0,7 | 121 | 34 | 2,6 | 1.504 |
| Schmücke | 938 m | 5,5 °C | 1.318 mm | 157 | 133 | 64 | 8 | 0,4 | 135 | 66 | 8,4 | 1.436 |

### Frosttermine und Perioden 1991–2020 (eigene Auswertung)

| Station | letzter Frost (Median; 10.–90. Perzentil) | erster Frost | frostfreie Tage (Median) | letzter Frost unter −2 °C | letzter Bodenfrost 5 cm | Spätfrosttage 21.3.–31.7. | längste Trockenperiode Apr–Sep (Mittel; Höchstwert) | längste Folge heißer Tage (Mittel; Höchstwert) |
|---|---|---|---|---|---|---|---|---|
| Artern | 18.04. (07.04.–30.04.) | 21.10. | 188 | 29.03. | 06.05. | 7,9 | 17,3; 28 | 4,1; 13 |
| Erfurt-Weimar | 20.04. (10.04.–06.05.) | 20.10. | 178 | 14.04. | 16.05. | 11,1 | 18,2; 31 | 2,7; 9 |
| Meiningen | 30.04. (09.04.–13.05.) | 18.10. | 177 | 14.04. | 16.05. | 11,1 | 18,3; 34 | 2,6; 12 |
| Bad Lobenstein | 03.05. (12.04.–18.05.) | 14.10. | 164 | 18.04. | 18.05. | 17,4 | 14,0; 24 | 2,8; 12 |
| Kleiner Inselsberg | 25.04. (10.04.–15.05.) | 24.10. | 182 | 12.04. | 18.05. | 15,6 | 15,0; 21 | 0,8; 4 |
| Neuhaus am Rennweg | 02.05. (11.04.–16.05.) | 17.10. | 169 | 17.04. | 18.05. | 17,9 | 14,5; 21 | 0,5; 2 |
| Schmücke | 05.05. (18.04.–26.05.) | 16.10. | 165 | 18.04. | 18.05. | 19,4 | 13,6; 21 | 0,3; 2 |

Trockenperiode = Folge von Tagen unter 1,0 mm. Spätfrosttage = Tage mit Minimum höchstens 0 °C vom 21. März bis 31. Juli, abgegrenzt wie bei [traiser-2026-klimawandel-bwi-standorte].

### Schadenswetter nach Höhenlage 1991–2020 (eigene Auswertung, 23.12.2026)

Quelle: [dwd-2026-tageswerte-kl-thueringen], Werkzeug `werkzeuge/wetter_schadtage.py`. Nassschnee = mindestens 40 mm in fünf Tagen, gezählt an Tagen mit Tagesmittel −3 bis +0,6 °C und Wind unter 9 m/s. Frost ab 1. Mai = Anteil der Jahre mit einem Minimum bis −3,2 °C (Schwelle junger Eschenblätter).

| Station | Höhe | Nassschnee ab 40 mm je 10 Jahre | ab 60 mm | Bodenfrost (5 cm) ab 1. Mai | ab 10. Mai | Luft (2 m) ab 1. Mai |
|---|---|---|---|---|---|---|
| Artern | 164 m | 0,0 | 0,0 | 13 % | 7 % | 0 % |
| Erfurt-Weimar | 317 m | 0,0 | 0,0 | 17 % | 7 % | 0 % |
| Meiningen | 450 m | 0,0 | 0,0 | 27 % | 17 % | 0 % |
| Schleiz | 501 m | 0,0 | 0,0 | 33 % | 29 % | 0 % |
| Bad Lobenstein | 496 m | 0,0 | 0,0 | 24 % | 10 % | 0 % |
| Kleiner Inselsberg | 732 m | 7,7 | 1,3 | 31 % | 17 % | 0 % |
| Neuhaus am Rennweg | 845 m | 8,0 | 2,0 | 30 % | 20 % | 3 % |
| Schmücke | 938 m | 10,3 | 3,1 | 28 % | 17 % | 3 % |

- **Nassschnee ist an den ausgewerteten Stationen eine Sache der Kammlagen.** Unterhalb von etwa 500 m kam die Schwelle in 30 Jahren nicht vor, ab 730 m sieben- bis zehnmal je Jahrzehnt. Zwischen 500 und 730 m fehlt eine Station. Die Reihe trifft das Ereignis vom Dezember 1981 (Kleiner Inselsberg, 73 mm bis 8.12.1981).
- **Die Obergrenze +0,6 °C ist zu eng.** Am 23. und 24. April 1980 fielen in Bad Lobenstein (496 m) 59 mm bei Tagesmitteln von 0,5 und 0,7 °C; mit der Schwelle bleibt nur der erste Tag (22 mm) übrig, der Schneebruch dieses Tages wird verfehlt. Mit +1,0 °C wird er erkannt, und in der Tiefe kommt etwa ein Ereignis in 30 Jahren hinzu (Erfurt-Weimar 0, Meiningen und Bad Lobenstein je 1).
- **Unterkühlter Regen** lässt sich aus Tageswerten nur grob erkennen (reiner Regen ab 1 mm bei Tageshöchstwert unter 0 °C): 0 bis 2,0 Tage je zehn Jahre, höchstens 9,0 mm (Schmücke, 2.11.1992). In Kammlagen ist die Niederschlagsform oft unbekannt; kurze Lagen fehlen. Das ist kein Maß für Eisanhang.
- **Spätfrost:** Am Boden erreicht −3,2 °C ab dem 1. Mai 13 bis 33 % der Jahre, in 2 m Höhe höchstens 3 %. Krautschicht und Jungwuchs sind also weit häufiger betroffen als Kronen. Der Unterschied zwischen Tal und Kamm ist klein, solange der Stichtag gleich bleibt; der spätere Austrieb in der Höhe ist nicht berücksichtigt. Bis −4,8 °C (Buche) kam am Boden ab dem 1. Mai in 0 bis 12 % der Jahre vor. Für die Luft in 2 m gilt bei der Buche eine höhere Schadschwelle, −1,65 °C [meyer-2023-spaetfrost-modell-buche, S. 7]. Sie wurde ab dem 1. Mai in Artern nie, in Schleiz in 4 %, in Erfurt-Weimar in 7 %, in Meiningen in 10 %, in Neuhaus und am Kleinen Inselsberg in 13 %, in Bad Lobenstein in 17 % und auf der Schmücke in 21 % der Jahre erreicht.

### Änderung 1961–1990 → 1991–2020 (vollständige Stationen, eigene Auswertung)

| Station | Temp. | Niederschlag | Frosttage | Eistage | Sommertage | heiße Tage | Schneedeckentage | letzter Frost (Median) | Spätfrosttage |
|---|---|---|---|---|---|---|---|---|---|
| Artern | 8,6 → 9,7 °C | 455 → 485 mm | 83 → 75 | 28 → 19 | 35 → 48 | 6,2 → 11,9 | 39 → 25 | 20.04. → 18.04. | 8,1 → 7,9 |
| Erfurt-Weimar | 7,9 → 9,0 °C | 501 → 535 mm | 96 → 87 | 32 → 25 | 26 → 34 | 3,5 → 6,8 | 52 → 35 | 28.04. → 20.04. | 11,7 → 11,1 |
| Bad Lobenstein | 6,5 → 7,7 °C | 774 → 826 mm | 122 → 110 | 35 → 25 | 22 → 36 | 2,0 → 6,8 | 73 → 57 | 05.05. → 03.05. | 20,6 → 17,4 |
| Kleiner Inselsberg | 5,4 → 6,5 °C | 1.146 → 1.179 mm | 133 → 115 | 64 → 49 | 7 → 13 | 0,1 → 1,2 | 124 → 100 | 07.05. → 25.04. | 21,5 → 15,6 |

### Monatsparameter für den Generator (Auszug 1991–2020, eigene Auswertung)

| Größe | Erfurt Jan | Erfurt Apr | Erfurt Jul | Erfurt Okt | Schmücke Jan | Schmücke Apr | Schmücke Jul | Schmücke Okt |
|---|---|---|---|---|---|---|---|---|
| Tagesmittel °C | 0,2 | 8,8 | 18,3 | 9,1 | −2,8 | 5,0 | 14,3 | 5,8 |
| Streuung Tagesmittel K | 5,1 | 4,2 | 3,6 | 4,0 | 4,0 | 4,7 | 4,0 | 4,0 |
| Autokorrelation 1 Tag | 0,85 | 0,83 | 0,78 | 0,85 | 0,82 | 0,83 | 0,79 | 0,86 |
| Anteil nasser Tage | 0,21 | 0,24 | 0,31 | 0,26 | 0,50 | 0,36 | 0,44 | 0,43 |
| nass nach trocken | 0,18 | 0,20 | 0,25 | 0,19 | 0,27 | 0,24 | 0,29 | 0,26 |
| nass nach nass | 0,35 | 0,36 | 0,44 | 0,46 | 0,73 | 0,57 | 0,63 | 0,64 |
| Gamma Form / Skala mm | 2,50 / 1,3 | 1,61 / 2,8 | 1,01 / 8,1 | 1,79 / 2,5 | 1,36 / 6,1 | 1,42 / 4,6 | 1,23 / 7,7 | 1,35 / 6,2 |
| Tagesmenge 99. Perz. mm | 11,4 | 18,0 | 55,2 | 19,5 | 35,3 | 31,6 | 52,7 | 34,5 |
| Maximum nass minus trocken K | +3,3 | −1,7 | −1,6 | −1,3 | +1,6 | −3,5 | −2,7 | −2,3 |

Alle Monate und Stationen in den Kennzahlen (`tw-<station>-<zeitraum>-p01`, `-p11`, `-gamma-form`, `-gamma-skala`, `-tmk`, `-tmk-sd`, `-tmk-ac1`, `-tnk`, `-tnk-sd`, `-txk`, `-txk-sd`, `-txk-nass`, `-boe8`, `-boe10`, `-schnee1` u. a.). Gammaparameter mit dem Näherungsschätzer nach Thom (Formel im Skript; Originalarbeit nicht gelesen).

### WBI-Häufigkeit in Thüringen (eigene Zählung)

Tage mit WBI-Stufe 4 oder 5 je Jahr, aus der Nachberechnung des DWD mit dem Modell 2026 ab 1961 [dwd-2026-wbi-nachberechnung; Zählung eigene Rechnung]:

| Station | 1961–1990 | 1991–2020 | 2011–2025 | davon Stufe 5 (1991–2020) |
|---|---|---|---|---|
| Jena | 29,6 | 37,9 | 49,4 | 3,9 |
| Gera | 19,5 | 31,4 | 37,5 | 4,5 |
| Schwarzburg | – | 26,3 | 39,2 | 2,1 |
| Schleiz | – | 25,7 | 33,5 | 2,6 |
| Artern | 15,3 | 18,6 | 21,3 | – |
| Erfurt-Weimar | 6,7 | 10,6 | 15,3 | 0,6 |
| Meiningen | – | 6,5 | 7,1 | – |
| Schmücke | – | 0,9 | 1,6 | 0 |
| Neuhaus am Rennweg | – | 0,6 | 1,3 | 0 |

Rekorde: 86 Tage (Starkenberg-Tegkwitz) und 85 Tage (Jena) im Jahr 2018. Jahresgang Gera 1991–2020: Gipfel Juli/August mit 5,7 bzw. 6,0 Tagen im Monat, März 1,5, Oktober 1,1, November bis Februar zusammen 1,2 (eigene Zählung). Ost- und Südostthüringer Stationen liegen bei gleicher Höhe drei- bis fünfmal höher als West- und Nordthüringen; der Vergleich mit dem Feuerwetterindex spricht für eine eigene Gefährdungsregion (siehe „Brandwetter“). Zum Vergleich mit anderem Index (kanadischer FWI, Sachsen-Anhalter Zonierung): Artern 35 → 50 Tage hoher Gefahr (1961–1990 → 2001–2025) [lau-2026-indikator-e3-waldbrandgefaehrdung, S. 4]; beide Zählungen nicht mischen.

## Streitpunkte

1. **Spätfrost im Klimawandel.** Die Spätfrosttage (21.3.–31.7.) sind im Becken 1961–1990 → 1991–2020 kaum zurückgegangen (Artern 8,1 → 7,9; Erfurt-Weimar 11,7 → 11,1), in Höhenlagen deutlich (Kleiner Inselsberg 21,5 → 15,6) (eigene Auswertung). Das stützt keine der beiden Lesarten in `spaetfrost.md` allein: Weniger Frosttage in der Höhe, aber im Becken bleiben die Frostnächte, während der Austrieb früher kommt.
2. **Mittelwertverschiebung reicht bei Frost nicht.** Eigene Probe: Verschiebt man die Tageswerte 1961–1990 je Monat um die beobachtete Änderung des Monatsmittels von Maximum bzw. Minimum, ergeben sich für 1991–2020 Sommer-, heiße und Eistage innerhalb von etwa einem Tag der Beobachtung, die Frosttage aber um 5–6 Tage zu wenig (Artern 69 statt 75, Erfurt-Weimar 82 statt 87, Bad Lobenstein 104 statt 110, Kleiner Inselsberg 110 statt 115). Die kalten Nächte sind also weniger stark wärmer geworden als das Mittel des Minimums. Ein Klimapfad, der nur Monatsmittel verschiebt, überschätzt den Rückgang der Frosttage.
3. **Stressschwellen der Bodenfeuchte.** UFZ (50 % / 30 % nutzbare Feldkapazität, Oberboden, landwirtschaftlich gedacht) und Thüringer Messnetz (40 % / 20 %) verwenden verschiedene Einteilungen [ufz-2026-duerremonitor; ffk-gotha-2026-bodenfeuchte-august, S. 4]; beide nebeneinander führen.
4. **WBI-Faustwerte.** Luftfeuchte 40 % (2014) gegenüber 30 % (2026) [dwd-2014-kurzbeschreibung-wbi, S. 3; dwd-2026-wbi-dokumentation, Abb. 1]; Streufeuchte 35 % (DWD) gegenüber 30 % in einem Praxisbericht [plothe-2024-wbi-praxis-afz, S. 42]. Die neuere DWD-Dokumentation gilt.

## Bedeutung für Waldbesitzer

Die eigene Höhenlage entscheidet mehr als alles andere, welches Wetter den Betrieb begrenzt: Im Becken sind es Trockenperioden von zweieinhalb Wochen in fast jedem Sommer, Brandgefahr (in Ostthüringen an 30 bis 50 Tagen im Jahr Stufe 4 oder mehr) und Hitze; am Kamm sind es Schnee an über 120 Tagen, Böen über Beaufort 8 an 35 bis 65 Tagen und eine frostfreie Zeit von gut fünf Monaten. Der letzte Frost liegt im Becken im Mittel um den 20. April, am Kamm Anfang Mai; in einem von zehn Jahren kommt er zwei bis drei Wochen später.

## Bedeutung für die Simulation

**Vorschlag eines einfachen Tageswetter-Generators je Höhenstufe** (Aufbau nach dem verbreiteten Muster aus [ailliot-2015-wettergeneratoren-ueberblick, S. 103]; Parameter belegt aus der eigenen Auswertung; Zusammensetzung und Schneemodell sind Annahmen):

1. **Höhenstufe:** Becken = Erfurt-Weimar (trockene Unstrutniederung: Artern), Hügelland = Meiningen bzw. Bad Lobenstein, Kammlage = Neuhaus am Rennweg bzw. Schmücke; dazwischen nach Höhe linear mischen (Annahme). Die Szenarien `szenario-*` zeigen auf die nächstgelegene Station.
2. **Nass oder trocken:** Markow-Kette erster Ordnung mit `p01` (nass nach trocken) und `p11` (nass nach nass) des Monats.
3. **Menge:** an nassen Tagen Gammaverteilung mit `gamma-form` und `gamma-skala` des Monats.
4. **Temperatur:** Abweichung a(t) = r·a(t−1) + √(1−r²)·s·Zufall, mit Autokorrelation r = `tmk-ac1` und Streuung s = `tmk-sd`; Tagesmittel = `tmk` + a; Minimum = `tnk` + a·(`tnk-sd`/`tmk-sd`); Maximum = `txk` + a·(`txk-sd`/`tmk-sd`) + `txk-nass`·(nass − Anteil nasser Tage).
5. **Schnee (Annahme):** Niederschlag fällt als Schnee bei Tagesmittel unter 1 °C; Schmelze 3 mm Wasserwert je Kelvin und Tag; Schneehöhe = Wasserwert / 0,25.
6. **Böen:** Tage mit Böe ab Beaufort 8 bzw. 10 als unabhängige Zufallstage mit der Monatshäufigkeit `boe8`, `boe10`; Sturmserien werden so nicht erzeugt (Annahme).
7. **Abgeleitet:** Frosttage, Spätfrost nach Austrieb, Gradtage für PHENIPS, Trockenperioden, Befahrbarkeit und Pflanzwetter (siehe die beiden Nachbareinträge), Wildfaktoren.

**Probelauf** (`werkzeuge/tageswetter_generator_probe.py`, 2.000 Jahre, Parameter 1991–2020, eigene Rechnung):

| Station | nasse Tage Gen./Beob. | Frost | Eis | Sommer | heiß | Schneedecke | Niederschlag mm | Streuung Monatssummen | längste Trockenperiode |
|---|---|---|---|---|---|---|---|---|---|
| Artern | 93 / 93 | 80 / 75 | 20 / 19 | 49 / 48 | 11,4 / 11,9 | 32 / 25 | 458 / 485 | 81 % | 16,9 / 17,3 |
| Erfurt-Weimar | 96 / 96 | 92 / 87 | 26 / 25 | 34 / 34 | 5,9 / 6,8 | 41 / 35 | 507 / 535 | 79 % | 16,2 / 18,2 |
| Meiningen | 117 / 117 | 99 / 97 | 31 / 29 | 28 / 29 | 4,6 / 5,0 | 66 / 53 | 625 / 648 | 79 % | 16,1 / 18,3 |
| Schmücke | 157 / 157 | 132 / 133 | 65 / 64 | 7,8 / 8,1 | 0,7 / 0,4 | 149 / 135 | 1.298 / 1.318 | 72 % | 13,2 / 13,6 |

Befund: Nasse Tage, Eis-, Sommer- und Böentage stimmen; Frosttage im Becken um 5 Tage zu hoch (die Tagesminima sind nicht normalverteilt); der Niederschlag fehlt zu 2–5 %, weil Tage unter 1,0 mm als trocken gelten; das Schneemodell liefert 10–40 % zu viele Schneedeckentage und muss nachgeeicht werden; die Schwankung der Monatssummen erreicht nur 72–81 %, die längsten Trockenperioden im Becken sind 1–2 Tage zu kurz. Das sind die bekannten Grenzen einer Markow-Kette erster Ordnung [ailliot-2015-wettergeneratoren-ueberblick, S. 105]. Abhilfe (Vorschlag): Jahresfaktor auf Niederschlagswahrscheinlichkeit und Temperatur aus der beobachteten Jahresreihe ziehen (Dürrejahre wie 2018 als eigener Zustand), so dass die Witterungsjahre des Ereignismoduls (`simulation/ereignisse/klima.js`: Sommerniederschlag, Sommertemperatur, Hitze-Trocken-Index) weiter stimmen.

**Kopplung an die drei Klimapfade** (Vorschlag, Annahmen gekennzeichnet): Die Pfade „schwach“, „mittel“ und „stark“ aus `geodaten/klimaprojektionen-naturraeume-thueringen.md` liefern je Jahrzehnt eine Temperaturänderung und Niederschlagsverhältnisse für Sommer und Winter gegenüber 1991–2020.
- Temperatur: Änderung auf `tmk`, `txk`, `tnk` jedes Tages aufschlagen. Wegen Streitpunkt 2 auf das Minimum im Winterhalbjahr nur etwa 60–75 % der Änderung (Annahme, aus der eigenen Probe abgeleitet: beobachteter Rückgang der Frosttage geteilt durch den bei voller Verschiebung berechneten, Artern 8/14, Erfurt-Weimar 8/14, Bad Lobenstein 12/18, Kleiner Inselsberg 18/23).
- Niederschlag: Verhältnis über die Gammaskala umsetzen (Menge je nassem Tag); wo ein Pfad weniger Regentage nennt (ReKIS RCP8.5: 13–16 Tage weniger bis 2071–2100, `klimaprojektionen-thueringen.md`), zusätzlich `p01` so senken, dass die Zahl nasser Tage passt (Annahme).
- Alternative ohne Annahmen über die Form: Monatsparameter der Station aus dem tieferen, wärmeren Nachbarn übernehmen (Raum-für-Zeit-Tausch, z. B. Kammlage 2080er ≈ Hügelland heute), Annahme.
- Prüfwert: Der Schritt 1961–1990 → 1991–2020 (+1,1 °C) ist an den vier vollständigen Stationen beobachtet (Tabelle oben) und dient als Eichung für die Kopplung.

**Ereignisse aus Tageswerten (Vorschlag):** Waldbrand – Tagesgefahr aus WBI-Stufe; bis ein eigener Index gerechnet wird, Häufigkeit der Stufe ≥ 4 je Monat und Region aus der Tabelle oben ziehen und an Trockenperioden und Hitze knüpfen (Annahme). Spätfrost – Bodenminimum (5 cm) während Austrieb ±5 Tage unter dem artspezifischen Wert (Esche −3,2 °C, übrige Laubbäume −6 bis −3 °C; Nadelbäume offen); bei der Buche Tagesminimum in 2 m unter −1,65 °C → Triebverlust. Nassschnee – Niederschlag als Schnee bei −3 bis +1,0 °C (umgesetzt am 24.12.2026, vorher +0,6 °C), Summe über 40 mm (mäßig) bzw. 60 mm (schwer) in 5 Tagen → Bruch, verstärkt durch Wind und anschließenden Frost. Sturm – Tagesböe ab 25 m/s Einzelwurf und -bruch, ab 29 m/s Flächenschäden in hohen Fichten, gewichtet nach Höhe und Art nach [zeppenfeld-2023-wintersturm-boeen] (Schwellen Schätzung). Dürre – Bodenfeuchte aus Tagesbilanz, Klassen nach UFZ.

**Umgesetzter Generator (Stand 2026-12-23, `simulation/ereignisse/tageswetter.js`, eigene Rechnung):** Statt der Markow-Kette erzeugt er alle Größen gemeinsam aus korrelierten Zufallszahlen mit schneller und langsamer Erhaltung und bildet sie je Monat auf die gemessene Verteilung 1991–2020 ab. Über 300 Jahre trifft er die Streuung der Monatssummen (Artern 22 mm beobachtet und erzeugt, Neuhaus 51 mm) und die längste Trockenperiode (Artern 17 und 18 Tage, Erfurt-Weimar 18 und 17). Der Sommer folgt dem Witterungsjahr des Ereignismoduls, damit Dürrejahre nicht zweimal gezogen werden.

**Brandwetter:** Der kanadische Feuerwetterindex lässt sich aus Tageswerten rechnen [vanwagner-1985-fwi-gleichungen, S. 5–9]. Seine kanadischen Klassen [vanwagner-1987-fwi-entwicklung, S. 29] passen nicht auf Thüringen. Mit eigenen Grenzen (6,1 / 13 / 27,4 / 48,3, geeicht an den nachberechneten WBI-Stufen gerader Jahre 1991–2025) stimmen in den ungeraden Jahren 61–85 % der Tage in der Stufe überein, 94–99 % auf eine Stufe genau. In Schleiz zählt der WBI etwa viermal so viele Tage ab Stufe 4 wie der Generator im Bergland (25,7 gegen 6,3); Ursache ist die Gefährdungsregion: An allen neun Stationen der Kreise mit mittlerem bis hohem Waldbrandrisiko [foerderdatenbank-2026-forstwirtschaftliche-massnahmen-thueringen, Nr. K 4.7] beginnt WBI-Stufe 4 schon bei einem FWI von 18,0–21,3, an allen übrigen Thüringer Stationen erst bei 26,1–30,9 (eigene Rechnung, 2008–2024). Eine amtliche Liste der Regionen je Station wurde nicht gefunden; auch im Saale-Orla-Kreis, zu dem Schleiz gehört, nennt die Landesregierung das Risiko erhöht [tlt-2024-drs-8-195-waldbraende-saale-orla]. Für diese Kreise passen die Grenzen 7,0 / 11,5 / 19,3 / 31,8: In den ungeraden Jahren zählt Schleiz dann 17 statt 22 Tage ab Stufe 4, Gera 31 statt 29.

In Artern liegt die Abweichung (13,3 gegen 17,6 Tage) nicht an der Region. Sie wechselt mit der Zeit: 1998–2004 zählt der FWI 9,7 und der WBI 17,1 Tage, 2019–2024 dagegen 27,5 und 20,8. Im März und April erreicht der FWI dort kaum Stufe 4, der WBI schon. Der Grund ist nicht geklärt.

**Verdunstung:** Klimatische Wasserbilanz aus der Gras-Referenzverdunstung [allen-1998-fao-56, Gl. 6]; mit Generatorwetter 711 mm im Jahr im Becken und 538 mm auf der Kammlage (eigene Rechnung).

**Sonne und Mond:** Zeiten nach [usno-2026-astronomische-rechenformeln] und [schlyter-planetenpositionen], auf eine Minute genau (`simulation/gelaende/himmel.js`). Bürgerliche und nautische Dämmerung stimmen 2027 an allen 365 Tagen auf 0,6 Minuten mit den Tafeln des U.S. Naval Observatory überein. Als Nachtzeit im Jagdrecht zählt die Zeit von eineinhalb Stunden nach Sonnenuntergang bis eineinhalb Stunden vor Sonnenaufgang [bjagdg-2026, § 19 Abs. 1 Nr. 4]. Die nautische Dämmerung endet in Erfurt 71 bis 118 Minuten nach Sonnenuntergang und ist deshalb kein Ersatz für diese Grenze. „Büchsenlicht“ ist kein Rechtsbegriff dieser Vorschrift.

## Offene Fragen

- Rasterauswertung (1 km) statt Stationen; Zuordnung der Szenarioflächen zu Stationen nicht geprüft.
- Homogenität: Stationsverlegungen und Automatisierung (1990er bis 2009) nicht bereinigt; Böen vor 1991 unbrauchbar.
- Niederschlags-Tageszuordnung (Messtermin morgens) nicht geprüft; betrifft die Kopplung von Regen und Temperatur.
- Schneemodell nicht geeicht; Schneedichte und Schneelast (kg/m²) Thüringer Ereignisse fehlen.
- WBI-Projektionen für Thüringen; amtliche Karte der drei Gefährdungsregionen (bisher nur aus den Daten erschlossen); Grund der Zeitdrift in Artern; Rechtsgrundlage der Maßnahmen je Stufe am Wortlaut.
- Frosthärte nach Austrieb für Fichte, Tanne, Douglasie, Stieleiche; geeichte kritische Windgeschwindigkeiten (ForestGALES) für Deutschland.
- Baumbezogene Schwellen für Luftfeuchtedefizit und Hitze.
- Bessere Wiedergabe langer Trocken- und Hitzeperioden (Kette höherer Ordnung oder Wettertypen); Sturmserien.
