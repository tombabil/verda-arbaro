---
id: megadetector-2026-repository
titel: MegaDetector – Repository agentmorris/MegaDetector (README, LICENSE, Benutzerhandbuch megadetector.md)
autoren: Dan Morris und Mitwirkende (bis 28.04.2023 Microsoft)
jahr: 2026
art: website
herausgeber: GitHub
url: https://github.com/agentmorris/MegaDetector
abgerufen: 2026-12-21
zugang: frei
lizenz: mit
uebernahme: nur-zusammenfassung
verlaesslichkeit: mittel
---

Gelesen am 21.12.2026: README.md (Abschnitt „License“), LICENSE und megadetector.md (Abschnitte „MegaDetector overview“, „How fast is MegaDetector“, „Have you evaluated MegaDetector's accuracy?“, „What is MegaDetector bad at?“, „Citing MegaDetector“). Lizenzfeld über die GitHub-Schnittstelle: MIT. Das frühere Repository microsoft/CameraTraps leitet inzwischen auf ein anderes Microsoft-Repository um.

## Wofür die Quelle taugt

Primärquelle für Lizenz, Leistungsangaben und bekannte Schwächen des am weitesten verbreiteten Leerbild- und Tierdetektors.

## Kernaussagen (eigene Worte)

- **Zweck (megadetector.md, Overview):** Erkennt Tiere, Menschen und Fahrzeuge, bestimmt aber keine Arten; dient vor allem zum Aussortieren von Leerbildern. Für Artbestimmung wird auf SpeciesNet verwiesen. 95 % der Nutzer betreiben es über die Oberfläche AddaxAI.
- **Lizenz (README, „License“; LICENSE):** MIT; Code bis 28.04.2023 mit Copyright Microsoft.
- **Geschwindigkeit (megadetector.md, „How fast…“):** Normaler Laptop ohne Grafikkarte etwa 30.000–50.000 Bilder je Tag; Mittelklasse-Grafikkarte 300.000–1.000.000 Bilder je Tag; z. B. RTX 3050 (Desktop) etwa 4,2 Bilder/s, i7-12700 auf einem Kern etwa 0,5 Bilder/s (für MDv5 bzw. MDv1000-redwood).
- **Genauigkeit (megadetector.md, „Have you evaluated…“):** Die Betreiber nennen bewusst keine eigene Zahl und raten zum Test an eigenen Bildern. Sie listen fremde Prüfungen, u. a. für MDv5a: 99,2 % Tier-Recall bei 97,26 % Präzision (WildEye 2022), 98 % Präzision bei 90 % Recall (Zampetti u. a. 2024), 91,5 % Recall bei 92,6 % Präzision (Clarfeld u. a. 2023); für MDv4 im Nationalpark Bayerischer Wald (Mitterwallner u. a. 2023) 96 % / 93,8 % / 99,3 % Recall für Tier / Mensch / Fahrzeug bei Schwelle 0,95.
- **Schwächen (megadetector.md, „What is MegaDetector bad at?“):** Senkrecht nach unten blickende Kleintierkameras, Reptilien (bei v5), Tiere auf Wasserflächen, sehr kleine Tiere am Horizont.
- **Versionen:** Empfohlen werden MDv1000-redwood (genaueste) oder MDv5a (am breitesten erprobt).

## Grenzen

Angaben der Entwickler, Genauigkeitswerte nur als Verweis auf fremde Studien (hier nicht selbst gelesen, daher sekundär). Repository ändert sich laufend.
