---
id: albert-2024-ertragstafeln-datensatz
titel: Eine neue Generation von Ertragstafeln für Eiche, Buche, Fichte, Douglasie und Kiefer [Datensatz], Version v3
autoren: Matthias Albert, Jürgen Nagel, Matthias Schmidt, Ralf-Volker Nagel, Hermann Spellmann
jahr: 2024
art: statistik
herausgeber: Nordwestdeutsche Forstliche Versuchsanstalt (NW-FVA); Zenodo, DOI 10.5281/zenodo.14228056 (erste Fassung 2021: DOI 10.5281/zenodo.6343906)
url: https://zenodo.org/records/14228056
abgerufen: 2026-12-19
zugang: frei
lizenz: cc-by
uebernahme: woertlich-erlaubt
verlaesslichkeit: hoch
---

## Wofür die Quelle taugt

Maschinenlesbare Fassung der NW-FVA-Ertragstafeln 2024: je Baumart eine Excel-Datei mit allen Tafeln (Bonitäten) in Fünfjahresschritten, dazu PDF-Fassungen, Nutzerhinweise, Bonitätsfächer, Übergangs- und Hilfstabellen, Zuwachskorrekturfaktoren nach Bestockungsgrad und Bestockungsgrad-Faktoren zur Umrechnung von Schober. Grundlage der Altersreihen in `wissen/zahlen/ertragstafeln-wachstum.json`.

## Lizenz (am Original gelesen)

- Zenodo-Datensatzseite: „Creative Commons Attribution 4.0 International“, Ressourcentyp „Dataset“, „Version v3“, veröffentlicht am 27.11.2024.
- Seite der NW-FVA zu den Tafeln (https://www.nw-fva.de/unterstuetzen/waldpflege-und-nutzung/neue-ertragstafeln): „Die neuen Ertragstafeln sind lizenziert unter einer Creative Commons Namensnennung 4.0 International Lizenz (CC-BY).“ Dort stehen dieselben Excel-Dateien auch einzeln zum Herunterladen.
- Die Buchfassung (albert-2024-ertragstafeln-nwfva) steht unter CC BY-SA 4.0. Die Wissensbasis (CC BY-SA 4.0) darf die Daten mit Namensnennung übernehmen.
- Namensnennung: Albert M., Nagel J., Schmidt M., Nagel R.-V., Spellmann H.: Eine neue Generation von Ertragstafeln für Eiche, Buche, Fichte, Douglasie und Kiefer [Datensatz]. Zenodo. DOI 10.5281/zenodo.14228056 (Fassung v3), Lizenz CC BY 4.0.

## Kernaussagen (eigene Worte)

- Inhalt der Archivdatei „Neue Generation von Ertragstafeln_v12.zip“: Eichen-, Buchen-, Fichten-, Douglasien- und Kieferntafel je als xlsx und pdf; „Nutzerhinweise zum Geleit“, „Bonitaetsfaecher“, „Uebergangstabellen“, zwei Hilfstabellen (untere Grenzwerte der Oberhöhe), „Zuwachskorrekturfaktoren“, „Bestockungsgradfaktoren“ (alle „Stand 2024“).
- Spalten jeder Tafel: Alter; verbleibender Bestand (Stammzahl, Mittelhöhe, Oberhöhe H100, Bonitätsrahmen, Grundfläche, mittlerer Durchmesser, Durchmesser Weise, Vorrat); ausscheidender Bestand (Stammzahl, Grundfläche, mittlerer Durchmesser, Vorrat); Gesamtbestand (laufender Volumenzuwachs, laufender Grundflächenzuwachs, Gesamtwuchsleistung, Summe der Vorerträge, durchschnittlicher Gesamtzuwachs, mittlere Grundflächenhaltung) (Excel-Dateien, Kopfzeilen).
- Bonitäten und Altersspannen in den Excel-Dateien: Eiche H100 33/30/27/24/21 m (Alter 15–175, 20–180, 25–180, 30–180, 40–180); Buche 40,5/36,5/32,5/28,5/24,5 m (25–115, 30–125, 35–145, 40–150, 45–150); Fichte 43/39/35/31/27 m (20–75, 20–95, 25–110, 30–120, 40–120); Douglasie 50/45/40/35 m (15–95, 15–115, 20–120, 20–120); Kiefer 37/33/29/25/21 m (20–90, 20–120, 25–120, 30–120, 40–120).
- Version v3 hat gegenüber der ersten Fassung die Spalten laufender Grundflächenzuwachs, Summe der Vorerträge und mittlere Grundflächenhaltung sowie die Hilfstabellen und Bestockungsgrad-Faktoren ergänzt (Beschreibung der Zenodo-Seite).
- Zuwachskorrekturfaktoren für den laufenden Volumenzuwachs nach Bestockungsgrad B° 0,1–1,3 (Datei „Zuwachskorrekturfaktoren“, gleich Tab. 8 der Buchfassung S. 69), z. B. bei B° 0,8: Eiche 0,86, Buche 0,87, Fichte 0,87, Douglasie 0,85, Kiefer 0,87; bei B° 1,2: 1,12/1,10/1,12/1,12/1,08. Bei Eiche stehen für B° 0,2 und 0,3 beide 0,37.
- Nutzerhinweise (S. 1): Eine Neuparametrisierung der Zuwachsfunktionen und Überarbeitung der Tafeln ist in Abständen von etwa 10 bis 20 Jahren vorgesehen, vor allem wegen der Klimaveränderung.
- Bonitätsfächer: funktionalisiert nach Staupendahl (2021) auf Basis der Alters-Oberhöhen-Beziehungen bei Schober; die Funktionsgleichungen selbst sind im Dokument nicht abgedruckt, nur Abbildungen (Datei „Bonitaetsfaecher“, S. 1–6).
- Das R-Paket et.nwfva enthält die Tafelwerte und Funktionen zu Bonitierung und Interpolation; es ist auf CRAN, im R-Universe der NW-FVA und auf Zenodo (DOI 10.5281/zenodo.7207596) verfügbar (NW-FVA-Seite). Eine Lizenz des Pakets nennt die Seite nicht.

## Abgleich mit der Buchfassung

Stichproben am 2026-12-19: Eiche H100 30 m, Alter 100 (Stammzahl 202, Mittelhöhe 29,1 m, Grundfläche 25,6 m², Dg 40,2 cm, Weise 51,8 cm, Vorrat 390 m³) und Alter 50 (laufender Zuwachs 11,5 m³/ha/a) sowie die dGZ im Alter 100 aller 20 Tafeln, die bis Alter 100 reichen, stimmen gerundet mit den gedruckten Tafeln und mit den bisherigen Kennzahlen `ertragstafel-nwfva-dgz100-*` überein (albert-2024-ertragstafeln-nwfva, S. 17, 23, Tafeln S. 20–67).

## Grenzen

Gleiche Grenzen wie die Buchfassung: Nordwestdeutschland, gleichaltrige voll bestockte Reinbestände, gestaffelte Hochdurchforstung, nur Ober- und Zwischenstand, Planungszeitraum bis 20 Jahre. Die Nutzerhinweise weichen in Einzelheiten von der Buchfassung ab (Tafelbeginn bei Oberhöhe 11 m statt 12 m; „Oberstand“ statt „Ober- und Zwischenstand“; Schober 1995 statt 1975 als Bezug); maßgeblich ist hier die Buchfassung 2024.
