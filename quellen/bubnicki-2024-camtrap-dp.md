---
id: bubnicki-2024-camtrap-dp
titel: "Camtrap DP: an open standard for the FAIR exchange and archiving of camera trap data"
autoren: Jakub W. Bubnicki, Ben Norton, Steven J. Baskauf u. a., Peter Desmet
jahr: 2024
art: fachartikel
herausgeber: Remote Sensing in Ecology and Conservation 10 (3), 283–295, doi:10.1002/rse2.374 (online Dezember 2023)
url: https://doi.org/10.1002/rse2.374
abgerufen: 2026-12-21
zugang: frei
lizenz: cc-by-nc
uebernahme: nur-zusammenfassung
verlaesslichkeit: hoch
---

Volltext selbst gelesen als frei zugängliche Verlagsfassung im Repositorium der Universität Wageningen (edepot.wur.nl/645154); die Verlagsseite war für automatische Abrufe gesperrt. Lizenzvermerk im PDF: CC BY-NC. Zusätzlich am 21.12.2026 im Repository tdwg/camtrap-dp die Datei LICENSE (MIT, „Copyright (c) 2021 Camtrap DP Development Team“) und den Stand der neuesten Ausgabe (1.0.2 vom 10.06.2025) über die GitHub-Schnittstelle geprüft.

## Wofür die Quelle taugt

Beschreibung des Austauschformats für Kamerafallendaten, das Agouti, TRAPPER und GBIF verwenden. Taugt als Vorlage, wie das Spiel Kamerastandorte, Bilder und Beobachtungen intern ablegen könnte.

## Kernaussagen (eigene Worte)

- **Aufbau (S. 4–5, Abb. 1):** Ein Datenpaket besteht aus einer Beschreibungsdatei (datapackage.json) und drei Tabellen: Deployments (Standort, Start, Ende, Kameramodell, Auslöseverzögerung, Montagehöhe, Köder, Habitat), Media (Zeitstempel, Auslöseart Bewegung oder Zeitraffer, Dateipfad) und Observations (Art, Anzahl, Alter, Geschlecht, Verhalten, Individuum; Beobachtungstyp Tier, leer, Mensch, Fahrzeug, unbekannt, unklassifiziert; Bestimmungsverfahren Mensch oder KI mit Wahrscheinlichkeit).
- **Ereignis- oder bildbezogen (S. 6):** Beobachtungen können sich auf ein einzelnes Bild beziehen (für maschinelles Lernen) oder auf ein Ereignis aus mehreren Bildern (für ökologische Auswertung, Anzahlen summierbar).
- **Grundlagen (S. 4):** Aufbauend auf Frictionless Data Package, Darwin Core und Audiovisual Core; Version 1.0 als JSON-Schemata; Felder für Random-Encounter-Modell und Distanzschätzung vorhanden (S. 5).
- **Lizenz des Standards (S. 4; Repository-Datei LICENSE):** MIT.
- **Einordnung (S. 3):** Plattformen wie Wildlife Insights, Agouti, eMammal, TRAPPER; KI kann Leerbilder und Menschen herausfiltern.

## Grenzen

Beschreibt das Datenformat, keine Feldmethodik oder Kosten.
