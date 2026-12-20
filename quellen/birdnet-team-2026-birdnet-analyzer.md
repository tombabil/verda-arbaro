---
id: birdnet-team-2026-birdnet-analyzer
titel: BirdNET-Analyzer – Repository mit README (Abschnitte „Models“, „License“, „Citation“), LICENSE, Modelllizenz und Nutzungsrichtlinie der Modelle V3.0, Modellseite der Dokumentation und Zenodo-Datensätze der Modelle
autoren: BirdNET-Team (K. Lisa Yang Center for Conservation Bioacoustics, Cornell Lab of Ornithology; Technische Universität Chemnitz)
jahr: 2026
art: website
herausgeber: GitHub (birdnet-team/BirdNET-Analyzer, birdnet-team/model-converter); Zenodo
url: https://github.com/birdnet-team/BirdNET-Analyzer
abgerufen: 2026-12-20
zugang: frei
lizenz: unbekannt
uebernahme: nur-zusammenfassung
verlaesslichkeit: hoch
---
## Wofür die Quelle taugt

Maßgebliche Primärquelle für Funktionsumfang, Modellversionen und Lizenzlage von BirdNET. Gelesen am 20.12.2026: README.md und LICENSE im Hauptzweig von birdnet-team/BirdNET-Analyzer; MODEL_LICENSE.md und ACCEPTABLE_USE.md im Repository birdnet-team/model-converter (dorthin verlinkt der README-Abschnitt „License“); die Dokumentationsseiten „Models“ und „What's new in 3.0“ (birdnet-team.github.io/BirdNET-Analyzer/stable/); die Zenodo-Datensätze „BirdNET Model V2.4“ (Datensatz 15050749) und „BirdNET+ V3.0 model files“ (Datensatz 24362980). Die Lizenzangabe dieses Steckbriefs bezieht sich auf die Texte selbst: Das Repository steht unter MIT-Lizenz, die in der Lizenzliste der Wissensbasis nicht vorkommt; deshalb `unbekannt` und nur Zusammenfassung mit kurzen Zitaten der Lizenzsätze.

## Kernaussagen (eigene Worte)

- **Programm:** BirdNET-Analyzer führt die BirdNET-Modelle auf dem eigenen Rechner aus (Windows, macOS, Linux, Kommandozeile, Python). Funktionen: Artenliste begrenzen (eigene Liste oder nach Standort und Kalenderwoche), Treffer ausschneiden und nachhören, artweise Konfidenzschwellen festlegen, eigene Klassifikatoren trainieren, Modellgüte gegen eigene Annotationen auswerten (README, Einleitung).
- **Wochenzählung:** 48 Wochen im Jahr, vier je Monat; Beispielaufruf mit `--lat`, `--lon`, `--week` und `--min_conf 0.5` (README, Abschnitt Kommandozeile).
- **Modelle (README, Abschnitt „Models“; Dokumentation „Models“):**
  - BirdNET 3.0 (Name des Teams: BirdNET+ V3.0 Global 12K, Dateien 3.0.1): 11.725 Klassen, davon 11.709 Arten (9.788 Vögel) und 16 Geräuschklassen; 32 kHz, 3-s-Abschnitte; Standortfilter über das „BirdNET+ Geomodel“. Voreinstellung ab Analyzer 3.0.
  - BirdNET 2.4 (Juni 2023): 6.522 Klassen, davon 6.511 Arten (6.421 Vögel); 48 kHz, 3-s-Abschnitte; Standortfilter über ein Artareal-Modell aus eBird-Daten. Ergebnisse von 2.4 und 3.0 sollen nicht gemischt werden.
  - Perch v2 (Google) ist als drittes Modell wählbar: 14.795 Klassen, 5-s-Abschnitte, nur wissenschaftliche Namen; seine Werte sind Softmax-Anteile, keine Trefferwahrscheinlichkeiten.
- **Güte laut Dokumentation „What's new in 3.0“:** mittlere Präzision (average precision) auf dem Datensatz WABAD (945 Arten, 66 Orte) 0,552 für BirdNET 3.0 gegenüber 0,272 für BirdNET 2.4.
- **Lizenzen (README, Abschnitt „License“, wörtlich kurz):**
  - Code: „The source code for this project is licensed under the MIT License.“ Die Datei LICENSE enthält den MIT-Text mit „Copyright (c) 2024 birdnet-team“.
  - Modelle V3.0: „The BirdNET 3.0 models, the acoustic model and its geolocation model, are licensed under the Apache License 2.0 … and come with an acceptable use policy.“
  - Ältere Modelle: „BirdNET 2.4 and the older BirdNET models are licensed under the Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International License (CC BY-NC-SA 4.0).“
  - Perch v2: „has its own license, which its model page states.“
  - Zusatzsatz: „All educational and research purposes are considered non-commercial use, so you may use the BirdNET models freely for them.“
- **MODEL_LICENSE.md** (model-converter): Apache License 2.0 für die trainierten Gewichte der V3.0-Audiomodelle und des Geomodells in allen umgewandelten Formaten, „Copyright (c) 2026 The BirdNET Team“; die Nutzungsrichtlinie sei Leitlinie und füge der Lizenz keine Bedingungen hinzu.
- **ACCEPTABLE_USE.md:** Erwartet werden u. a. Beachtung von Gesetzen und Aufnahmevorschriften, vorsichtiger Umgang mit Fundorten sensibler Arten, Prüfung von Beobachtungen vor Entscheidungen. Unerwünscht sind u. a. Wilderei, gezieltes Aufspüren gefährdeter Arten zu schädlichen Zwecken, militärische Ziele und verdeckte Überwachung von Menschen. Abgeleitete Anwendungen sollen den Namen „BirdNET“ nicht so verwenden, dass eine Billigung durch das Projekt nahegelegt wird.
- **Zenodo:** Datensatz „BirdNET+ V3.0 model files“ (Version 3.0.1, 19.11.2026) mit Lizenzfeld Apache 2.0; 9.788 Vögel, 802 Insekten, 649 Amphibien, 419 Säugetiere, 35 Fische, 15 Reptilien, 1 Spinnentier, 16 Geräuschklassen; Training u. a. mit Macaulay Library, iNaturalist, Xeno-canto, Tierstimmenarchiv Berlin, Observation.org. Datensatz „BirdNET Model V2.4“ (19.03.2025) trägt im Lizenzfeld **CC BY-NC 4.0** – abweichend vom README (CC BY-NC-SA 4.0).
- **Zitierwunsch:** Kahl, Wood, Eibl, Klinck 2021, Ecological Informatics 61, 101236; dazu Programm- und Modellversion getrennt angeben (README, Abschnitt „Citation“).

## Grenzen

Herstellerangaben; Gütezahlen nicht unabhängig geprüft. Die Lizenzlage hat sich mit Version 3.0 (Modelldateien 3.0.1 vom 19.11.2026) geändert; ältere Sekundärquellen und Folgeprojekte nennen noch durchgehend CC BY-NC-SA 4.0. Der Fachartikel Kahl et al. 2021 selbst war nicht abrufbar (Verlagsseite verweigerte den automatischen Abruf) und ist nicht eingesehen.
