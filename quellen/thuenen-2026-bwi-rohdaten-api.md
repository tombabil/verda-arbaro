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
