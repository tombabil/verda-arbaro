---
id: speciesnet-2026-repository
titel: SpeciesNet – Repository google/cameratrapai (README, LICENSE, Modellkarte v4.0.1a)
autoren: Google (Projekt cameratrapai) mit Wildlife Insights
jahr: 2026
art: website
herausgeber: GitHub
url: https://github.com/google/cameratrapai
abgerufen: 2026-12-21
zugang: frei
lizenz: apache-2.0
uebernahme: nur-zusammenfassung
verlaesslichkeit: mittel
---

Gelesen am 21.12.2026: README.md, LICENSE (Apache License 2.0; Lizenzfeld über die GitHub-Schnittstelle ebenso), model_cards/v4.0.1a.md. Der zugehörige Fachartikel (Gadot u. a. 2024, IET Computer Vision) war für automatische Abrufe gesperrt und wurde nicht gelesen.

## Wofür die Quelle taugt

Primärquelle für Lizenz, Aufbau und Trainingsdaten des Google-Artklassifikators, der auch in Wildlife Insights steckt. Taugt nicht für Genauigkeitswerte (stehen nur im nicht gelesenen Artikel).

## Kernaussagen (eigene Worte)

- **Aufbau (README, Einleitung):** Zweistufig: MegaDetector findet Tiere, Menschen, Fahrzeuge; ein EfficientNet-V2-M-Klassifikator ordnet über 2.000 Klassen zu (Arten, höhere Taxa, „blank“, „vehicle“). Trainiert auf über 65 Mio. Bildern, u. a. aus der Wildlife-Insights-Gemeinschaft. Länder- bzw. Ortsangabe filtert unmögliche Arten (Geofence).
- **Lizenz (LICENSE):** Apache License 2.0; Gewichte über Kaggle herunterladbar (README, „Downloading SpeciesNet model weights directly“).
- **Modellkarte v4.0.1a (Abschnitte „Classifier“, „Train data“):** 2.066 Arten einschließlich Mensch, dazu „blank“ und „vehicle“; Eingabe 480 × 480 Pixel. Trainingsdaten 44,2 Mio. Bilder, davon 20,0 Mio. „blank“ (rechnerisch etwa 45 %). Europäische Schalenwildarten gut vertreten: Wildschwein 645.796, Rothirsch 364.062, Reh 143.832 Trainingsbilder; Eurasischer Luchs nur 170.
- **Zitierwunsch (README, „Citing SpeciesNet“):** Gadot u. a. 2024, IET Computer Vision.

## Grenzen

Keine Genauigkeitswerte im Repository; Trainingsdaten weltweit, Mitteleuropa unterrepräsentiert bei seltenen Arten (Luchs). Repository ändert sich laufend.
