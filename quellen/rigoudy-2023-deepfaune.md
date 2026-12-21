---
id: rigoudy-2023-deepfaune
titel: "The DeepFaune initiative: a collaborative effort towards the automatic identification of European fauna in camera trap images"
autoren: Noa Rigoudy, Gaspard Dussert, Abdelbaki Benyoub, Aurélien Besnard u. a., Vincent Miele, Simon Chamaillé-Jammes
jahr: 2023
art: fachartikel
herausgeber: European Journal of Wildlife Research 69 (6), Art. 113, doi:10.1007/s10344-023-01742-7
url: https://doi.org/10.1007/s10344-023-01742-7
abgerufen: 2026-12-21
zugang: frei
lizenz: urheberrechtlich-geschuetzt
uebernahme: nur-zusammenfassung
verlaesslichkeit: hoch
---

Volltext selbst gelesen als Autorenfassung im französischen Hochschulrepositorium HAL (hal-04278674v2, 25 S. mit Deckblatt); die Verlagsfassung ist kostenpflichtig. HAL führt das Dokument unter der HAL-Standardgenehmigung, nicht unter einer freien Lizenz. Seitenangaben nach PDF-Seite der HAL-Fassung.

## Wofür die Quelle taugt

Begutachtete Beschreibung und Prüfung des frei verfügbaren französischen Artbestimmungsmodells für europäische Kamerafallenbilder mit Werten je Art, darunter Reh, Rothirsch, Wildschwein, Luchs, Fuchs, Dachs und Katze (Wild- und Hauskatze zusammen).

## Kernaussagen (eigene Worte)

- **Umfang (S. 4, 7):** Über 50 Partner in Frankreich; Klassifikator für 26 Arten oder höhere Gruppen, Schwerpunkt Säugetiere; Leerbilder, Menschen und Fahrzeuge vorher mit MegaDetector v5a aussortiert.
- **Validierung (S. 10, Tab. 1):** Ausgewogene Gesamtgenauigkeit 97,3 %. Präzision/Recall u. a.: Rothirsch 0,96/0,96, Reh 0,95/0,95, Wildschwein 0,98/0,99, Luchs 0,95/1,00 (nur 89 Validierungsbilder), Fuchs 0,98/0,95, Dachs 0,96/0,98, Katze (wild und Haus) 0,90/0,94, Wolf 0,87/0,96, Mufflon 0,60/0,96.
- **Unabhängige Testdaten (S. 12, Tab. 2):** Gesamtgenauigkeit 93,6 % je Bild und 96,7 % je Bildserie. Je Serie (in Klammern je Bild) Recall/Präzision: Rothirsch 0,98 (0,96) / 0,95 (0,94); Reh 0,96 (0,92) / 0,97 (0,95); Wildschwein 0,99 (0,97) / 0,98 (0,96); Fuchs 0,97 (0,94) / 0,99 (0,99); Katze 0,96 (0,93) / 0,88 (0,83). Bilder und Serien mit Vorhersagewert unter 0,5 galten als „unbestimmt“ (4,07 % bzw. 5,59 %). Verwechslungen vor allem nachts und bei teilweise sichtbaren Tieren, z. B. 155 Reh-Serien als Rothirsch.
- **Rechenaufwand (S. 10):** MegaDetector v5 brauchte auf normalen PCs 2–3 s je Bild; der eigene kleinere Detektor etwa 0,3 s; das Programm verarbeitete 1.000 Bilder in 2 Minuten auf einem 8-Kern-Prozessor (i7-10700), Speicherbedarf etwa 2 GB.
- **Lizenz laut Artikel (S. 19):** Programmcode unter CeCILL, Modellgewichte unter CC BY-NC-SA 4.0 (Stand 2023; siehe aber den Steckbrief zum Repository: dort inzwischen CC BY-SA 4.0).

## Grenzen

Trainings- und Testdaten überwiegend aus Frankreich (Alpen, Pyrenäen, Mittelgebirge); Wildkatze nicht von Hauskatze getrennt; Werte für seltene Klassen beruhen auf wenigen Bildern. Modellstand 2023, das Programm wurde seither mehrfach erneuert.
