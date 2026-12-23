---
id: thuenen-2026-bwi-rohdaten-api
titel: Bundeswaldinventur – Rohdaten der Inventuren 2002, 2012, 2017 (Kohlenstoffinventur) und 2022 über die Web-API ci.thuenen.de, mit API-Dokumentation
autoren: Thünen-Institut für Waldökosysteme
jahr: 2026
art: statistik
herausgeber: Johann Heinrich von Thünen-Institut, Eberswalde
url: https://bwi.info/Download/de/
abgerufen: 2026-12-19
zugang: frei
lizenz: cc-by-sa
uebernahme: woertlich-erlaubt
verlaesslichkeit: hoch
---

## Wofür die Quelle taugt

Einzige gefundene frei lizenzierte Quelle für Einzelbaumdaten mit Wiederholungsmessung in Thüringen. Grundlage der Machbarkeitsprobe im Eintrag `kalibrierdaten-einzelbaummodell`. Zugang: Downloadseite https://bwi.info/Download/de/, Web-API https://ci.thuenen.de/rest/v1/, Dokumentation https://thuenen-forest-ecosystems.github.io/TFM-Documentation/api/getting-started.html.

## Lizenz (wörtlich, Downloadseite, gelesen 2026-12-19)

- „Die Ergebnisse der Bundeswaldinventur (BWI) unter https://bwi.info sind frei zugänglich. Sie stehen unter der Lizenz CC-BY-4.0.“
- „Die gemessenen Rohdaten und die abgeleiteten Daten sind via Web-API unter https://ci.thuenen.de/rest/v1/ unter der Lizenz CC-BY-SA-4.0 verfügbar“
- API-Dokumentation: „The data provided by the API is licensed by Thünen Institute under CC BY-SA 4.0.“

## Kernaussagen (selbst geprüft)

- Zugang ohne Anmeldung mit einem öffentlichen API-Schlüssel, den die Dokumentation abdruckt (Seite „General“). Die API folgt PostgREST, Ausgabe JSON oder CSV; für große Abrufe empfiehlt die Dokumentation Schleifen über Trakte oder Seiten.
- Schemata: `inventory_archive` (Tabellen cluster, plot, tree, deadwood, regeneration, structure_lt4m, structure_gt4m, edges u. a.), `lookup` (Schlüsseltabellen), `derived_tmp` (abgeleitete Baumgrößen wie Volumen, Biomasse, Standfläche; laut Dokumentation seit 20.04.2026 für 2022).
- Die Dokumentation nennt die Inventuren bwi2012, ci2017 und bwi2022; abfragbar war am 2026-12-19 auch bwi2002 (Thüringen: 7.637 Traktecken, 16.103 Baumdatensätze).
- Probebäume (Tabelle tree): Baumart, BHD in mm, Höhe in dm (Teilstichprobe), Alter, Probebaumkennziffer, Schicht, Schäden, Habitatmerkmale und **Polarkoordinaten zum Trakteck** (Azimut in gon, Horizontalentfernung in cm). Probebaumkennziffern unter anderem 0 neu, 1 wiederholt aufgenommen, 4 nicht stehend am Ort verblieben, 5 seit mehr als 12 Monaten abgestorben, 9 nicht auffindbar, 12 entnommen (Schlüsseltabelle lookup_tree_status).
- Ein Baum lässt sich über Traktnummer, Trakteckennummer und Baumnummer über die Inventuren verfolgen. In Thüringen ließen sich 11.421 Bäume von 2002 nach 2012 und 13.685 von 2012 nach 2022 als wiederholt gemessen verknüpfen (eigene Rechnung).
- Für 2012 enthält die API fast keine Kennziffern ausgeschiedener Bäume der BWI 2002 (je eine Handvoll mit 2, 4, 5); für 2022 sind Nutzung (12) und Absterben (4, 5) vollständig belegt.
- Traktecken (Tabelle plot): Land, Wuchsbezirk, natürliche Höhenstufe, Eigentumsart, Waldentscheid, Geländeneigung und -exposition, Bestandesalter, Aufnahmedatum, Schutzgebiete. Für 2002 sind die meisten dieser Felder leer.
- Raumbezug: Die genauen Traktkoordinaten werden nicht veröffentlicht; Verknüpfung nur über das INSPIRE-Gitter, „mindestens 1 km × 1 km genau“. Begründung laut Seite: Schutz der permanenten Stichprobe vor bewusster oder unbewusster Sonderbehandlung.
- Altdaten 2002 und 2012 liegen zusätzlich als ACCESS-Datenbanken (Stand 20.03.2015) unter https://bwi.info/Download/BWI-Basisdaten/ACCESS2003/, laut Begleittext „ohne Datennutzungsvertrag“ abrufbar, mit Periodentabellen für Zuwachs und Abgang 2002–2012. Eine Lizenzangabe fand sich dort nicht; die Dateien wurden nicht ausgewertet (kein Lesewerkzeug für das Format vorhanden).

## Grenzen

- Stichprobe nach Winkelzählprobe: starke Bäume sind überrepräsentiert, jeder Probebaum steht für 4 m²/ha. Die Positionen beschreiben nur die Probebäume (Thüringen 2022: Median 5,5 m, 95 % innerhalb 12,4 m, höchstens 28 m vom Trakteck; eigene Auszählung), nicht den vollständigen Bestand; für abstandsabhängige Konkurrenzindizes reicht das nur näherungsweise.
- Kronenmaße werden nicht erhoben; Höhen nur an einer Teilstichprobe.
- Verjüngung (Tabelle regeneration) liegt nur als Zählung in Größenklassen auf kleinen Probekreisen vor, ohne Einzelbaumverfolgung.

## Ergänzung (Schäle an Probebäumen, Auswertung 2026-12-20)

- Die Tabelle tree enthält je Probebaum ab 7 cm BHD die Merkmale „Schälschaden jünger als 12 Monate“ (damage_peel_new) und „älter als 12 Monate“ (damage_peel_old), in allen Inventuren 2002, 2012, 2022 belegt; Definition siehe bmel-2021-aufnahmeanweisung-bwi2022.
- Eigene Auswertung für Thüringen und fünf Nachbarländer (lebende Probebäume, Gewicht 1/BHD² für Stammzahlanteile): Anteil geschälter Fichten in Thüringen 33,1 % (2002), 38,4 % (2012), 34,5 % (2022); Buche 1,5 / 5,2 / 6,6 %; Edellaubholz 2,0 / 4,5 / 3,5 %; Kiefer, Lärche, Eiche unter 2,5 %; Douglasie um 20 % bei nur 37–105 Probebäumen. Frische Schäle (unter 12 Monate) an Fichte 1,85 / 0,61 / 0,99 %, an Buche 0 / 0,79 / 0,23 % der Stammzahl.
- Methodenprobe: Für Sachsen 2002 ergibt dasselbe Verfahren bei Fichte 32,6 % (amtlich 31,6 %), frisch 0,82 % (amtlich 0,8 %), Kiefer 9,6 % (9,1 %), alle Baumarten 15,9 % (15,4 %) (lfp-sachsen-2004-bwi2-stammschaeden). Die Abweichung von etwa 3 % relativ dürfte von der Hochrechnung der amtlichen Tabelle herrühren.
- Grenze: Frische Schäle ist an wenigen Probebäumen erfasst (Thüringen 2012: 13 Fichten und 4 Buchen; 2022: 16 Fichten, je 1 Buche, Edellaubbaum, Tanne); Werte einzelner Inventuren schwanken entsprechend. Bäume unter 7 cm BHD, in denen ein großer Teil der Neuschäle stattfindet, sind nicht enthalten.

## Ergänzung (Verjüngung nach Öffnung und Verbiss offen gegen geschlossen, Auswertung 2026-12-23)

- Eigene Auswertung der Tabellen plot, tree und regeneration für Thüringen und fünf Nachbarländer, 2002–2022: Pflanzenzahlen auf Punkten, deren Grundfläche binnen zehn Jahren von mindestens 20 auf 0–4 oder 8–12 m²/ha fiel (Kennzahlen `vlf-bwi-th-*`), und Verhältnis des Leittriebverbisses offener zu geschlossenen Punkten, geschichtet nach Land und Größenklasse (`vb-lf-bwi-offen-dicht-*`). Bereiche aus Bootstrap über Punkte bzw. Trakte.
- Achtung bei Pflanzen von 20 bis 50 cm: Sie werden auf einem Kreis von 1 m Radius gezählt, der bei weniger als vier Pflanzen auf 2 m erweitert wird (bmel-2021-aufnahmeanweisung-bwi2022, Abschnitt 5.4.2). Welcher Radius galt, steht je Punkt in `subplots_relative_position.radius` (parent_table = regeneration). Aus der Zählung allein lässt er sich nicht ableiten: Auch auf 2 m stehen oft vier und mehr. Die abgeleitete Spalte trees_per_hectare rechnet immer mit 2 m (795,8 je Pflanze) und unterschätzt diese Klasse deshalb. Verbissprozente müssen nach der Kreisfläche gewichtet werden; dann stimmen sie mit der Ergebnisdatenbank überein (Eiche 23,0, Buche 11,1 %, Thüringen 2022).
- Lückengröße und Jahr der Öffnung enthält die Inventur nicht.

## Ergänzung (Volumen je Probebaum, Auswertung 2026-12-23)

- Schema `derived_tmp`, Tabelle `tree`: je Probebaum unter anderem Derbholzvolumen mit Rinde, Höhe, Durchmesser in 30 % der Höhe und in 7 m, Stammzahl je ha. Für Thüringen 2022 lagen 18.118 Bäume vor, für 2012 keine.
- Eigene Auswertung Weichlaubholz (ALN) in Thüringen, 900 Bäume auf 301 Trakten: Anteil am ALN-Vorrat 2022 Birke 48,4 %, Aspe 12,3, Weide 11,0, Erle 10,6, Vogelkirsche 7,1, Pappel 5,0, übrige 5,6 %. ALN hält 3,8 % des Gesamtvorrats (amtlich 12 von 325 m³/ha).
- Entnommen 2012–2022, nur 73 Bäume auf 44 Trakten: Birke 57 % (95-%-Bereich 41–73), Erle 14 (3–24), Pappel 9 (0–23), Weide 7, Aspe 5, Vogelkirsche 4, übrige 6 %. Volumen aus dem BHD von 2012 geschätzt.
- Vergleich der BWI-Volumen mit freien Volumenfunktionen: siehe Eintrag `wissen/waldbau/volumenfunktionen-derbholz.md`.

## Ergänzung (Schadursache nach Relief, Auswertung 2026-12-23)

- Die Tabelle plot enthält für 2022 die Nutzungsart des Bestands seit der Vorinventur mit überwiegender Ursache (regulär, Sturm, Insekten oder Dürre, sonstige, ungewiss; Schlüssel in bmel-2021-aufnahmeanweisung-bwi2022, S. 41–43), dazu Geländeform, Neigung, Exposition und natürliche Höhenstufe. Damit lassen sich Schäden 2012–2022 nach Lage auswerten.
- Eigene Auswertung für Thüringen und fünf Nachbarländer, 22.214 Traktecken, davon 1.107 mit ungewisser Ursache: Kennzahlen `rs-bwi-*`, Werkzeug `werkzeuge/kalibrierung/bwi_schaeden.py`, Ergebnisse im Eintrag `wissen/klima-schaeden/relief-und-stoerungen.md`.
- Grenzen: eine Ursache je Bestand, kein Schadensjahr und keine Windrichtung; die Länder vergeben die Ursachen unterschiedlich häufig (Sachsen-Anhalt sehr oft).
- Probebaumkennziffern laut Schlüsseltabelle lookup_tree_status: 6 Baum außerhalb des Bestands; 8 ungültiger Probebaum (Entfernung größer als der Grenzkreis); 10 noch vorhanden, aber kein Probebaum mehr, kein Abgang; 11 ausgeschieden außerhalb der Stichprobe; 1111 dauerhaft markierter Hilfsbaum, kein Probebaum.

**Ergänzung (Schäle nach BHD und Baumart, Auswertung 2026-12-23):** Eigene Auswertung der Tabelle tree für Thüringen, Hessen, Niedersachsen, Sachsen, Sachsen-Anhalt und Bayern, drei Inventuren zusammen, Gewicht 1/BHD², Bereiche aus Bootstrap über Trakte: Kennzahlen `nr3-sc-bwi-*`. Verhältnis der geschälten Anteile zur Fichte, geschichtet nach Land, Inventur und BHD-Klasse (7–30 cm): Douglasie 0,50, Tanne 0,46, Buche 0,28, Kiefer 0,20, Edellaub 0,11, Lärche 0,08, Eiche 0,02. Grenze: frische Schäle nur an 3 bis 24 Bäumen je Art außer Fichte; Bäume unter 7 cm fehlen.

## Ergänzung (Sterberaten, Kohlenstoff, Streuung der Verjüngung, Auswertung 2026-12-23, dritte Runde)

- **Frisch abgestorbene Bäume** (mutmaßlich weniger als 12 Monate tot) behalten die Kennziffer eines lebenden Probebaums (0 oder 1) und sind nur am Merkmal `damage_dead` zu erkennen (bmel-2021-aufnahmeanweisung-bwi2022, S. 52: „Frisch abgestorbene Bäume werden wie lebende Stichprobenbäume erfasst“). In Thüringen betrifft das 2022 277 Probebäume, gegenüber 897 mit den Kennziffern 4 und 5. Frühere Auswertungen dieser Wissensbasis und die Eichung des Simulationskerns zählten sie als lebend. Bei der Fichte steigt der Anteil abgestorbener Probebäume 2012–2022 dadurch von 4,9 auf 7,2 %, bei Buche und Kiefer kaum (2,9 auf 3,2 und 4,9 auf 5,3 %).
- Eigene Auswertung: Kennzahlen `bwi-sterberate-*`, `bo-c-lebende-baeume-*`, `vlf-bwi-*-median`, `vlf-bwi-*-leer`, `rs-bwi-fichte-licht-*`; Werkzeug `werkzeuge/kalibrierung/bwi_sterben_kohlenstoff.py`. Kontrolle: mittlerer Vorrat Thüringen 323 m³/ha, amtlich 325.
- Grenze der Sterberaten: Tote Bäume, die vor der Aufnahme 2022 geräumt wurden, zählen als entnommen. Bei der Fichte ist das der größere Teil.
- Die Tabelle `edges` (Wald- und Bestandesränder je Traktecke) wurde nicht abgerufen. Mit ihr ließe sich der Anteil von Fichten in Randnähe rechnen.

## Ergänzung (Wipfel- und Kronenbruch, Auswertung 2026-12-23)

- Merkmal Schaftbruch je Probebaum (bmel-2021-aufnahmeanweisung-bwi2022, Abschnitt 5.3.12), 2012 und 2022, Thüringen und fünf Nachbarländer: Anteile nach Höhenstufe und logistisches Modell mit Inventurjahr, Land, Durchmesser, Höhenstufe und Exposition (Fichte: 117.249 Bäume, 3.024 mit Bruch). Kennzahlen `bwi-kronenbruch-*`, Ergebnisse in `wissen/klima-schaeden/schneebruch-eisanhang.md`.
- Grenzen: Die Ursache fehlt; Schnee, Eis, Sturm und Fällschäden sind nicht zu trennen. Gebrochene und danach entnommene Bäume fehlen. Der Zeitpunkt des Bruchs ist unbekannt.
