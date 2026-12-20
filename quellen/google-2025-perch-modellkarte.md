---
id: google-2025-perch-modellkarte
titel: Perch – Google Bird Vocalization Classifier, Modellseite auf Kaggle Models (Varianten Perch v1 und Perch 2.0), mit Abschnitt „License“
autoren: Google
jahr: 2025
art: website
herausgeber: Kaggle (Google)
url: https://www.kaggle.com/models/google/bird-vocalization-classifier
abgerufen: 2026-12-20
zugang: frei
lizenz: apache-2.0
uebernahme: nur-zusammenfassung
verlaesslichkeit: hoch
---
## Wofür die Quelle taugt

Lizenz und Eckdaten des Perch-Modells. Die Kaggle-Seite selbst liefert ohne JavaScript keinen Text; gelesen wurde am 20.12.2026 derselbe Seiteninhalt über die öffentliche Kaggle-Modellschnittstelle (Beschreibung, Variante perch_v2, Lizenzfeld). Erstveröffentlichung 24.02.2023, letzte Änderung 25.08.2025. Ergänzend README und LICENSE des Code-Repositorys google-research/perch gelesen.

## Kernaussagen (eigene Worte)

- Perch 2.0 erkennt knapp 15.000 Klassen, davon etwa 10.000 Vögel, dazu Frösche, Heuschrecken, Grillen und Säugetiere; Klassen nach iNaturalist-Taxonomie (Beschreibung, Variante perch_v2).
- Trainiert mit öffentlich zugänglichen Aufnahmen aus Xeno-canto, iNaturalist, dem Tierstimmenarchiv und FSD50K (Beschreibung).
- Eingabe 5-s-Abschnitte bei 32 kHz; Ausgabe 1536-dimensionale Einbettung und Logits; Werte sind nicht kalibriert und für seltene Arten womöglich unzuverlässig, Schwellen sollen mit eigenen Daten bestimmt werden (Beschreibung, Variante perch_v2).
- Lizenz der Modellseite, Abschnitt „License“: „Copyright 2025 Google, LLC – Licensed under the Apache License, Version 2.0“; Lizenzfeld der Variante perch_v2: „Apache 2.0“.
- Code-Repository google-research/perch: Datei LICENSE mit Apache License 2.0.

## Grenzen

Herstellerangaben. Die Modellseite enthält keine artweisen Gütezahlen für Mitteleuropa.
