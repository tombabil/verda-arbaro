---
titel: Wachstumsgang nach Ertragstafel, Einzelbaummodelle und Klimakorrektur des Zuwachses
thema: waldbau
status: umstritten
stand: 2026-12-23
geltung: Nordwestdeutschland (Tafeln der NW-FVA 2024); Übertragung auf Thüringen nicht belegt; Klimaangaben Mitteldeutschland
quellen: [albert-2024-ertragstafeln-datensatz, albert-2024-ertragstafeln-nwfva, albert-2025-ertragstafeln-praxistest, ffk-gotha-2024-bwi4-thueringen, hmluw-2024-bwi4-hessen, schmidt-2020-standortsensitive-bonitaetsfaecher, schmidt-2021-wachstum-klimawandel-st, groening-2024-extremwitterung-jahrringe, pohl-2026-duerre-2018-2022-jahrringe, muender-2024-kiefer-duerre-nordsachsen, hansen-nagel-2014-treegross, nagel-2013-waldwachstumssimulatoren-nachhaltigkeit, sourceforge-2013-treegross, nuske-2021-treegrossinr, nuske-2025-et-nwfva, klemmt-2004-silva, biber-2026-feneu, droessler-2015-buchen-edellaubholz-hainich, thuenen-2026-bwi-rohdaten-api, jucker-2022-tallo-datenbank]
---

# Wachstumsgang nach Ertragstafel, Einzelbaummodelle und Klimakorrektur

Ergänzt den Eintrag `wissen/oekonomie/ertragstafeln-ertragsklassen.md` (Begriffe, dGZ im Alter 100, Streit um beschleunigtes Wachstum) um die vollständigen Altersreihen, die Grenzen für Dauerwald und die Klimakorrektur.

## Kurzfassung

Die Ertragstafeln der NW-FVA von 2024 liegen nicht nur als Buch (CC BY-SA 4.0), sondern auch als Datensatz mit Excel-Dateien unter CC BY 4.0 vor [albert-2024-ertragstafeln-datensatz]. Damit lassen sich für Eiche, Buche, Fichte, Douglasie und Kiefer und je vier bis fünf Bonitäten alle Bestandeswerte in Fünfjahresschritten übernehmen: Höhe, Stammzahl, Grundfläche, Durchmesser, Vorrat, Entnahme, laufender und durchschnittlicher Zuwachs, Gesamtwuchsleistung. Die Tafeln gelten für gleichaltrige Reinbestände in Nordwestdeutschland, für höchstens 20 Jahre Planung und bilden das Wachstum vor den Dürrejahren ab [albert-2024-ertragstafeln-nwfva, S. 4, S. 17–18]. Für Thüringen gibt es weder eigene Tafeln in freier Fassung noch belegte Klimafaktoren; die Thüringer BWI zeigt aber einen Zuwachsrückgang, der für Buche, Fichte und Kiefer zu den Faktoren der Nachbarländer passt, für Eiche nicht [ffk-gotha-2024-bwi4-thueringen, S. 9]. Für ungleichaltrige Wälder taugen Ertragstafeln nach übereinstimmender Fachmeinung kaum; dort werden Einzelbaummodelle eingesetzt, deren freie Programme aber unter GPL stehen [nagel-2013-waldwachstumssimulatoren-nachhaltigkeit, S. 122; sourceforge-2013-treegross].

## Grundlagen

### Aufbau und Lizenz der Tafeln

- Datensatz Version v3 (27.11.2024) mit Excel- und PDF-Tafeln, Nutzerhinweisen, Bonitätsfächern, Übergangs- und Hilfstabellen, Zuwachskorrekturfaktoren; Lizenz laut Zenodo „Creative Commons Attribution 4.0 International“ und laut NW-FVA-Seite CC BY 4.0 [albert-2024-ertragstafeln-datensatz]. Das Buch steht unter CC BY-SA 4.0 [albert-2024-ertragstafeln-nwfva, Titelei].
- Das R-Paket et.nwfva mit Tafelwerten, Bonitierung und Interpolation steht seit Version 0.2.0 unter MIT-Lizenz [nuske-2025-et-nwfva].
- Bonitäten nach Oberhöhe im Alter 100 und entsprechende Ertragsklassen nach Schober: siehe Eintrag `ertragstafeln-ertragsklassen` [albert-2024-ertragstafeln-nwfva, S. 15, Tab. 7].
- Spalten: verbleibender Bestand (Stammzahl, Mittelhöhe, Oberhöhe, Bonitätsrahmen, Grundfläche, Dg, Durchmesser Weise, Vorrat), ausscheidender Bestand (Stammzahl, Grundfläche, Dg, Vorrat), Gesamtbestand (laufender Volumen- und Grundflächenzuwachs, Gesamtwuchsleistung, Summe der Vorerträge, dGZ, mittlere Grundflächenhaltung) [albert-2024-ertragstafeln-nwfva, S. 19].
- Fünfjahresschritte; der laufende Zuwachs gilt für die vorangehende Periode (Wert im Alter 50 = Mittel der Jahre 45–50); zwischen Altern und Bonitäten darf linear interpoliert werden, Extrapolation nur begrenzt [albert-2024-ertragstafeln-nwfva, S. 17].
- Die Tafeln beginnen mit der Periode, in der die Oberhöhe 12 m erreicht, und enden mit Einsetzen der Zielstärkennutzung oder am Höchstalter (Eiche 180, Buche 150, Fichte, Douglasie, Kiefer 120 Jahre) [albert-2024-ertragstafeln-nwfva, S. 17]. Die Nutzerhinweise im Datensatz nennen 11 m [albert-2024-ertragstafeln-datensatz]. In den Tafeln selbst liegt die Oberhöhe der ersten Zeile je nach Bonität bei Eiche 10,6–11,3, Buche 11,2–12,9, Fichte 10,3–13,6, Kiefer 11,4–13,2 und Douglasie 7,7–11,0 m (Kennzahlen `et-*-oberhoehe`); beide Angaben sind also grobe Beschreibungen. Für die Simulation gilt die erste Tafelzeile, nicht eine feste Schwelle.

### Durchforstungsmodell

- Gestaffelte Hochdurchforstung in drei Pflegephasen nach Höhenfenstern: ab 12 m Oberhöhe starke Eingriffe im Herrschenden zugunsten der Z-Bäume (2 Bedränger je Z-Baum und Eingriff), dann mäßige Hochdurchforstung (1 Bedränger), zuletzt nur vorsichtige Eingriffe in den Zwischenfeldern; die Zielstärkennutzung selbst ist nicht abgebildet [albert-2024-ertragstafeln-nwfva, S. 8–13, Tab. 2–6].
- Maßstab ist die Grundfläche des Ober- und Zwischenstandes (Bäume über 50 % der Oberhöhe); sie definiert den Bestockungsgrad 1,0, der planerisch nicht weiter gesenkt werden soll [albert-2024-ertragstafeln-nwfva, S. 1–2, S. 13].
- Weicht die Grundfläche ab, wird der laufende Zuwachs mit Faktoren nach Bestockungsgrad korrigiert (z. B. B° 0,8: Faktor 0,85–0,87 je Baumart) [albert-2024-ertragstafeln-nwfva, S. 69, Tab. 8].
- In bisher anders behandelten, überbestockten Beständen soll der Bestockungsgrad je Eingriff um höchstens 0,3 (erstes Höhenfenster) bzw. 0,2 (zweites) gesenkt werden [albert-2024-ertragstafeln-nwfva, S. 14].

### Unterschied zu den alten Tafeln

- Die Tafeln ersetzen die Schober-Tafeln (1975) bei gleichem formalen Aufbau. Neu ist die Herleitung: Modellbestände aus Versuchsflächen werden mit dem Einzelbaumsimulator TreeGrOSS 30 Jahre fortgeschrieben, dessen Zuwachsfunktionen mit Daten nach 1970 parametrisiert sind; daraus werden die Tafeln ausgeglichen („vierte Generation“) [albert-2024-ertragstafeln-nwfva, S. III, S. 3, S. 5].
- Statt mäßiger Niederdurchforstung als Norm steht die gestaffelte Hochdurchforstung, und der Bestockungsgrad 1,0 bezieht sich auf deren niedrigere Grundflächenhaltung [albert-2024-ertragstafeln-nwfva, S. 1–2].
- In der Praxis steigen damit geschätzter Zuwachs und Vornutzung deutlich, der Vorrat kaum (Eiche +4 %, Buche +5 %, Fichte −5 %, Kiefer ±0 %) [albert-2025-ertragstafeln-praxistest].
- Eine Neuparametrisierung ist alle 10–20 Jahre vorgesehen [albert-2024-ertragstafeln-datensatz].

### Geltungsbereich und Thüringen

- Datengrundlage sind Versuchsflächen in Niedersachsen, Hessen, Sachsen-Anhalt, Schleswig-Holstein, Nordrhein-Westfalen, Rheinland-Pfalz und dem Saarland; die Tafeln sind Großgebietstafeln für Nordwestdeutschland [albert-2024-ertragstafeln-nwfva, S. 6]. Thüringen liegt nicht im Datengebiet; eine Prüfung der Tafeln an Thüringer Daten wurde nicht gefunden.
- Welche Tafeln und welche Bonitierung ThüringenForst in der Forsteinrichtung verwendet, ließ sich aus frei zugänglichen Quellen nicht belegen (gesucht: PEFC-Waldberichte, BWI-Handout, Veröffentlichungen des FFK Gotha). Das ist offen.
- Für die standortsensitiven Bonitätsfächer der NW-FVA wurden Thüringer Bodenkennziffern aus einem Verbundprojekt mit ThüringenForst und Sachsenforst verwendet; sie decken Thüringen also ab [schmidt-2020-standortsensitive-bonitaetsfaecher, S. 138].

### Andere Baumarten (Tanne, Lärche, Edellaubholz, Birke)

- Die NW-FVA-Tafeln gibt es nur für die fünf Hauptbaumarten [albert-2024-ertragstafeln-datensatz]. Eine frei lizenzierte neuere Tafel für Tanne, Lärche, Edellaubholz oder Birke wurde nicht gefunden. Die Schober-Sammlung, die Tafeln u. a. für Douglasie, Eiche, Kiefer und Fichte enthält, ist ein Verlagswerk [albert-2024-ertragstafeln-datensatz, Literatur der Bonitätsfächer].
- Ersatz über Inventurzuwachs: In Hessen lag der laufende Zuwachs 2012–2022 bei Lärche 7,1, anderen Laubbäumen hoher Lebensdauer 7,4 und niedriger Lebensdauer 5,8 Vfm/ha/a [hmluw-2024-bwi4-hessen, S. 15]. Für Thüringen nennt das BWI-Handout nur Eiche, Buche, Fichte und Kiefer [ffk-gotha-2024-bwi4-thueringen, S. 9]; Thüringer Werte für weitere Baumarten stehen in der Thünen-Ergebnisdatenbank und sind hier noch nicht ausgewertet.
- Für Bergahorn und Weißtanne liegen jetzt eigene Höhen- und BHD-Alterskurven aus den BWI-Rohdaten 2022 (mit Quartilen als Bonitätsband), Kronenradius-Funktionen aus der Tallo-Datenbank und belegte Spannen des Kronenanteils vor; siehe `wuchsdaten-bergahorn-weisstanne` [thuenen-2026-bwi-rohdaten-api; jucker-2022-tallo-datenbank]. Eine Ertragstafel ersetzen sie nicht.
- Im Einzelbaummodell TreeGrOSS sind Parameter auch für Bergahorn, Esche, Hainbuche, Roteiche, Moorbirke, Roterle, Lärchen und Küstentanne hinterlegt (Voreinstellungen z. B. Höchstalter Moorbirke 90 Jahre, Zielstärke 40 cm); die Weißtanne ist nur teilweise parametrisiert, mit Einstellungen wie Fichte [hansen-nagel-2014-treegross, S. 194–216, Tab. 28–47].

### Ungleichaltrige Bestände und Dauerwald

- Die NW-FVA-Tafeln gelten für gleichaltrige, voll bestockte Reinbestände; je stärker ein Bestand davon abweicht, desto ungenauer; in gruppen- bis horstweisen Mischungen sind sie noch anwendbar, bei Einzelmischung ungenauer [albert-2024-ertragstafeln-nwfva, S. 4, S. 17–18].
- Die meisten Tafeln beschreiben eng begründete, gleichaltrige Reinbestände; das Wachstum strukturreicher Mischbestände mit Zielstärkennutzung lasse sich „kaum noch“ damit beschreiben, Mischung kann den Zuwachs heben oder senken [nagel-2013-waldwachstumssimulatoren-nachhaltigkeit, S. 122]. Ein Abgleich mit Normalwald- oder Plenterkurven sei nicht zielführend; stattdessen wird ein Bestand an einem waldbaulichen Leitbild gemessen [ebd., S. 124, 126].
- Auch die Entwickler von SILVA und des neuen bayerischen Systems FeNEU halten Ertragstafeln für statisch und klassische Planungsverfahren für strukturreiche Wälder für immer weniger geeignet [klemmt-2004-silva, S. 38; biber-2026-feneu, S. 26].
- Stattdessen: Einzelbaumsimulatoren mit Modellbeständen aus Inventur-Probekreisen [nagel-2013-waldwachstumssimulatoren-nachhaltigkeit, S. 122–123], Einzelbaum-Zuwachsfunktionen der BWI, oder der Zuwachs aus Wiederholungsinventuren, der den wirklichen Zuwachs am besten trifft [biber-2026-feneu, S. 28–29].
- Erfahrung im Hainich: BWINPro traf den Bestandeszuwachs eines plenterartigen Buchen-Edellaubholz-Bestandes gut, ließ aber den Großteil der unterständigen Edellaubbäume absterben [droessler-2015-buchen-edellaubholz-hainich, S. 6].

### Freie Einzelbaummodelle und Lizenzen

- TreeGrOSS/BWINPro/ForestSimulator (NW-FVA): Programm unter „GNU General Public License version 2.0 (GPLv2)“ [sourceforge-2013-treegross]; das R-Paket TreeGrOSSinR unter „GPL-2“ [nuske-2021-treegrossinr]. Die Dokumentation von Hansen und Nagel steht unter CC BY-ND 4.0 und darf daher nur zusammengefasst werden [hansen-nagel-2014-treegross].
- Modellbau (für eigene Umsetzung ohne Programmcode): Grundflächenzuwachs je Baum aus Kronenmantelfläche, Alter und Konkurrenzindex c66 samt dessen Änderung; Höhenzuwachs aus dem Bonitätsfächer mal Modifikator; Mortalität über eine maximale Grundfläche und kritischen Kronenschluss, dazu Altersmortalität; Einwuchsmodell ab 7 cm BHD. Gleichungen und Koeffizienten je Baumart stehen im Anhang (Tab. 29–57, S. 195–222). Nicht abgebildet sind Schadereignisse; extrapoliert werden soll nicht [hansen-nagel-2014-treegross, S. 131–143, S. 159].
- Am Niedersachsen-Inventurnetz wich der mit dem ForestSimulator geschätzte vom gemessenen Zuwachs um weniger als 0,2 m³/ha/a ab; unsicher bleiben Einwuchs und sehr starke Bäume [nagel-2013-waldwachstumssimulatoren-nachhaltigkeit, S. 125–126].
- SILVA (TU München): Lizenz und Bezugsbedingungen sind in keiner offiziellen Quelle angegeben [klemmt-2004-silva]. FeNEU der LWF ist als Open-Source-Software unter GPL-3 angelegt [biber-2026-feneu, S. 26].
- Für Verda Arbaro gilt: Programmteile unter GPL werden nicht übernommen; dokumentiert werden nur Modellform und veröffentlichte Parameter.

### Klima und Zuwachs

- Die NW-FVA leitet aus BWI-Trakten 2002–2022 klimabedingte Faktoren auf den Tafelzuwachs ab: Buche 0,65–0,85, Fichte 0,80–0,89, Kiefer 0,80–0,88; für Eiche und Douglasie keine [albert-2025-ertragstafeln-praxistest, Tab. 2]. Thüringen ist nicht dabei.
- Thüringen, BWI: laufender Zuwachs 2002–2012 → 2012–2022 Eiche 9,5 → 6,5, Buche 10,2 → 6,7, Fichte 13,2 → 11,5, Kiefer 10,6 → 8,5 m³/ha/a; als Grund werden vor allem die Folgen des Klimawandels genannt [ffk-gotha-2024-bwi4-thueringen, S. 9]. Verhältnis (eigene Rechnung): 0,68 / 0,66 / 0,87 / 0,80.
- Hessen, BWI: Rückgang um rund 20 % bei allen Baumarten, Hauptursache die Trockenheit ab 2018 [hmluw-2024-bwi4-hessen, S. 15]; Verhältnisse (eigene Rechnung) 0,70 (Lärche) bis 0,88 (Kiefer).
- Jahrringe 2018–2022 auf einem West-Ost-Transekt: Zuwachsanomalie 2019 je nach Art −21 bis −42 %, Douglasie 2022 etwa −66 %; bei gleicher Dürreschärfe unterdrückten die Dürren ab 2018 Buche (−11 %) und Douglasie (−25 %) stärker als frühere, die Traubeneiche schwächer [pohl-2026-duerre-2018-2022-jahrringe, S. 1, 12–14] (Preprint).
- Kiefer auf armen Sanden in Nordsachsen: Grundflächenzuwachs 2018–2020 im Mittel 34 % unter dem Vorjahrzehnt [muender-2024-kiefer-duerre-nordsachsen, Abb. 4].
- Standortsensitive Bonitätsfächer der NW-FVA: Fichte, Buche und Kiefer haben ein Optimum der Temperatursumme bei etwa 2550 °C, die Eiche nicht; die Niederschlagswirkung ist bei 435–540 mm gedeckelt [schmidt-2020-standortsensitive-bonitaetsfaecher, S. 142–143]. Projektion für Sachsen-Anhalt bis 2100 unter RCP 8.5: Eiche auf 91 % der Fläche besser, Buche auf 78 % und Fichte auf 66 % schlechter, Kiefer überwiegend indifferent; im Harz ab etwa 400 m werden Buche und Fichte besser [schmidt-2021-wachstum-klimawandel-st, S. 35–37]. Risiken wie Trockenstress, Sturm und Käfer sind dort nicht eingerechnet [ebd., S. 37].
- Schwellen des Trockenstressrisikos nach Standortswasserbilanz der Vegetationszeit (hoch unter): Fichte −80, Buche −100, Eiche −350, Kiefer −450 mm [groening-2024-extremwitterung-jahrringe, S. 35].

## Zahlen

Alle Zahlen stehen in `wissen/zahlen/ertragstafeln-wachstum.json` (398 Kennzahlen, Präfix `et-`).

- Tafelwerte: 336 Kennzahlen `et-{ei|bu|fi|dgl|ki}-h{Bonität}-{Größe}`, je Baumart und Bonität 14 Größen (oberhoehe, mittelhoehe, stammzahl, grundflaeche, dg, dweise, vorrat, aus-stammzahl, aus-vorrat, lfd-zuwachs, lfd-g-zuwachs, gwl, vorertraege, dgz). `wert` ist der Wert im Alter 100 (bei Tafeln, die früher enden, im letzten Tafelalter, Feld `bezugsalter`); das Feld `reihe` enthält die ganze Altersreihe in Fünfjahresschritten [albert-2024-ertragstafeln-datensatz].
- Beispiel Buche, H100 32,5 m (Ertragsklasse I), Alter 100: 245 Stämme/ha, Oberhöhe 32,5 m, Grundfläche 27,4 m²/ha, Dg 37,7 cm, Vorrat 431 m³/ha, laufender Zuwachs 13,7, dGZ 9,9 m³/ha/a, Gesamtwuchsleistung 991 m³/ha [albert-2024-ertragstafeln-datensatz; albert-2024-ertragstafeln-nwfva, S. 35].
- Beispiel Fichte, H100 35 m (I), Alter 100: 363 Stämme/ha, Grundfläche 50,3 m²/ha, Vorrat 742 m³/ha, laufender Zuwachs 14,2, dGZ 13,4 m³/ha/a [albert-2024-ertragstafeln-datensatz; albert-2024-ertragstafeln-nwfva, S. 45].
- Weitere: Zuwachsfaktoren nach Bestockungsgrad (`et-bestockungsgrad-zuwachsfaktor-*`), Höchstalter, Beginn bei 12 m Oberhöhe, Planungszeitraum 20 Jahre, Absenkungsgrenzen 0,3/0,2, Zielstärken und Z-Baum-Zahlen aller Ertragsklassen [albert-2024-ertragstafeln-nwfva, S. 9–17, S. 69].
- Klima: BWI-Verhältnisse Thüringen und Hessen (Status `schaetzung`, eigene Rechnung), Jahrring-Anomalien, Trockenstress-Schwellen, Modellgrenzen der Standortleistung, Projektionsanteile Sachsen-Anhalt, und ein hergeleiteter Thüringer Vorschlag `et-zuwachskorrektur-klima-th-*` (siehe unten).

## Streitpunkte

- **Eiche und Douglasie:** Die NW-FVA sieht für beide keinen Klimaabschlag [albert-2025-ertragstafeln-praxistest, Tab. 2], und die Projektionen sehen die Eiche als Gewinner [schmidt-2021-wachstum-klimawandel-st, S. 37]. Die BWI misst aber in Thüringen für Eiche den stärksten relativen Rückgang (9,5 → 6,5 m³/ha/a) [ffk-gotha-2024-bwi4-thueringen, S. 9], in Hessen −18 % [hmluw-2024-bwi4-hessen, S. 15], und Jahrringe zeigen für die Douglasie die tiefsten Einbrüche [pohl-2026-duerre-2018-2022-jahrringe, S. 12–13]. Periodenvergleiche der BWI enthalten auch Alters- und Strukturverschiebungen; welcher Befund für Thüringer Eichen gilt, war lange offen; die folgende Auswertung spricht für die NW-FVA.
- **Eigene Auswertung der BWI-Einzelbäume (Thüringen, Status `schaetzung`):** Eichen, die beide Aufnahmen überlebten, wuchsen 2012–2022 in der Grundfläche um 12 % langsamer als 2002–2012, wenn man BHD, Alter und Dichte gleichsetzt (Faktor 0,88; 90 %-Bereich 0,85–0,92); Buche 0,93, Fichte 0,78, Kiefer 0,96 [thuenen-2026-bwi-rohdaten-api, eigene Auswertung]. Der Rückgang von 9,5 auf 6,5 m³ (Faktor 0,68) zeigt sich am einzelnen Baum also nicht; vermutlich stecken Struktur, Abgang und Höhenzuwachs darin (nicht geprüft). Gegen die NW-FVA-Tafel lag der Grundflächenzuwachs 2012–2022 bei Eiche 1,10 (0,94–1,26), Buche 0,80, Fichte 0,83, Kiefer 1,00 [ebd.]. Für Eiche stützt das den Faktor 1,0. Für Kiefer spricht es für einen milderen Abschlag als 0,80. Bei Buche liegt das Verfahren in drei Nachbarländern 0,17–0,26 über den NW-FVA-Faktoren, deshalb widerlegt es 0,66 nicht. Grenzen: nur Grundfläche, nur Überlebende, bei Eiche 38 Traktecken.
- **Projektion gegen Messung:** Standort-Leistungs-Modelle schreiben die heutige Klima-Leistungs-Beziehung fort und lassen Störungen außen vor [schmidt-2021-wachstum-klimawandel-st, S. 34, 37]; Jahrringe zeigen, dass die Dürren ab 2018 stärker wirkten als gleich scharfe frühere [pohl-2026-duerre-2018-2022-jahrringe, S. 14]. Für die Simulation sind beide Sichtweisen als Szenarien zu behandeln.
- Zum Streit beschleunigtes Wachstum gegenüber Rückgang seit 2018 siehe `ertragstafeln-ertragsklassen`.

## Bedeutung für Waldbesitzer

Wer eine Planung nach den neuen NW-FVA-Tafeln bekommt, sollte wissen: Sie unterstellt Hochdurchforstung und eine niedrigere Grundfläche als frühere Planungen, und ihr Zuwachs gilt für die Jahre vor 2018. Für Buche und Fichte in Thüringen ist ein Abschlag realistisch. In gemischten, ungleichaltrigen Beständen sagt die Tafel wenig; dort sind wiederholte Stichprobeninventuren der bessere Maßstab.

## Für die Simulation

- **Wachstumsgang:** Für gleichaltrige Reinbestände der fünf Hauptbaumarten aus `reihe` der Kennzahlen `et-*-h*-*` lesen; Jahreswerte durch lineare Interpolation zwischen den Fünfjahresstützstellen und zwischen benachbarten Bonitäten [albert-2024-ertragstafeln-nwfva, S. 17]. Der laufende Zuwachs im Alter a gilt für die Jahre a−5 bis a.
- **Startbonität:** Aus Alter und Oberhöhe über den Bonitätsrahmen der Tafeln einordnen; die Bonitätsfächer-Gleichungen sind nicht veröffentlicht, das MIT-lizenzierte R-Paket et.nwfva rechnet sie [nuske-2025-et-nwfva].
- **Volumen:** Der Tafelvorrat hängt an der Volumenfunktion der Tafel. Wer mit einer anderen Funktion rechnet, muss den Sollwert umrechnen, statt den Zuwachs anzupassen; Vergleich und freie Funktionen in `volumenfunktionen-derbholz.md`.
- **Dichte:** Bestockungsgrad = Ist-Grundfläche ÷ `grundflaeche` der Tafel; laufenden Zuwachs mit `et-bestockungsgrad-zuwachsfaktor-*` multiplizieren. Eingriffe in überbestockten Beständen höchstens um 0,3 bzw. 0,2 Bestockungsgrade.
- **Klima:** Laufenden Tafelzuwachs mit `et-zuwachskorrektur-klima-th-*` multiplizieren (Status `schaetzung`, eigene Herleitung): Buche 0,66 (Spanne 0,65–0,85), Fichte 0,87 (0,80–0,89), Kiefer 0,88 (0,80–1,0), Eiche 1,0 (0,77–1,0), Douglasie 1,0 (0,80–1,0). Die Spannen eignen sich für Szenarien. Für Klimaszenarien bis 2100 die Richtung aus den Projektionen nehmen: Eiche besser, Buche und Fichte im Hügelland schlechter, in Lagen über etwa 400 m besser [schmidt-2021-wachstum-klimawandel-st, S. 35–37].
- **Trockenjahre:** Als Ereignis einen Zuwachseinbruch von etwa 20–40 % in einem schweren Dürrejahr ansetzen (gemessen 2019, Douglasie 2022 bis 66 %) [pohl-2026-duerre-2018-2022-jahrringe, S. 12]; Gefährdung nach Standortswasserbilanz mit `et-trockenstress-swb-schwelle-*` einstufen.
- **Planungshorizont:** Die Tafeln sind für 20 Jahre gedacht [albert-2024-ertragstafeln-nwfva, S. 18]; längere Läufe sind Szenarien, keine Prognosen.
- **Dauerwald, Mischbestand:** Tafeln hier nicht als Wachstumsmodell verwenden. Bis ein Einzelbaummodell umgesetzt ist, Gleichgewichtswerte und Zuwächse aus `wissen/zahlen/plenterwald-dauerwald.json` nehmen; ein eigenes Einzelbaummodell kann der in Hansen und Nagel veröffentlichten Modellform folgen (Grundflächenzuwachs aus Kronenmantelfläche, Alter, c66), ohne GPL-Code zu übernehmen.
- **Andere Baumarten:** Tanne, Lärche, Edellaubholz, Birke mit konstantem laufendem Zuwachs aus Inventurwerten rechnen (Tanne Bund 14,7 m³/ha/a laut bestehender Kennzahl; Lärche und sonstiges Laubholz Hessen) – Notlösung ohne Altersgang.
- **Bergahorn und Weißtanne:** Für Startbestände und Artvorlagen können die Alterskurven von Höhe und BHD, die Kronenradius-Funktionen und die Kronenanteile aus `wuchsdaten-bergahorn-weisstanne` dienen (Kennzahlen `wbt-*`). Ein Altersgang des Bestandeszuwachses folgt daraus nicht.

## Offene Fragen

- Welche Ertragstafeln und Bonitierung nutzt ThüringenForst in Forsteinrichtung und Waldbewertung (auch für den „Ertragstafelvorrat“ nach § 24 ThürWaldG)? Anfrage beim FFK Gotha zur Wiedervorlage vorgemerkt.
- Thüringer BWI-Zuwächse 2002–2012 und 2012–2022 für Tanne, Lärche, Douglasie, Edellaubholz und Birke (Thünen-Ergebnisdatenbank, noch nicht ausgewertet).
- Veröffentlichte Klimafaktoren für Thüringen fehlen; die eigene Auswertung (BWI-Traktecken gegen Tafel, `et-tafelverhaeltnis-bwi-*`) ist ein Ersatz mit weiten Bereichen. Es fehlen auch Projektionen unter mäßigeren Szenarien als RCP 8.5 und für Douglasie, Tanne, Lärche.
- Aktuelle Lizenz des ForestSimulators (Download-Seite der NW-FVA nicht erreichbar) und Bezugsbedingungen von SILVA.
- Frei lizenzierte Ertragstafeln für Tanne, Lärche, Edellaubholz und Birke. Für Bergahorn und Tanne sind Höhe und BHD nach Alter jetzt aus der BWI abgeleitet (`wuchsdaten-bergahorn-weisstanne`). Offen bleiben Bestandeswerte wie Stammzahl, Vorrat und Zuwachs nach Alter sowie eine frei lizenzierte Kronenansatzfunktion für beide Arten.
