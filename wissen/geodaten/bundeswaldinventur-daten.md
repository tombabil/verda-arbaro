---
titel: Bundeswaldinventur als Datenquelle – Ergebnisdatenbank, Lizenz und Raumbezug
thema: geodaten-standort
status: belegt
stand: 2026-12-18
geltung: Deutschland, auswertbar je Bundesland (Thüringen)
quellen: [thuenen-2026-bwi-ergebnisdatenbank, ffk-gotha-2024-bwi4-thueringen]
---

# Bundeswaldinventur als Datenquelle

## Kurzfassung

Die Bundeswaldinventur (BWI) ist eine Stichprobeninventur des ganzen Waldes. Ihre Ergebnistabellen stehen unter CC BY 4.0, Rohdaten über eine Schnittstelle unter CC BY-SA 4.0 [thuenen-2026-bwi-ergebnisdatenbank, Downloadseite]. Genaue Lage der Stichprobenpunkte wird nicht veröffentlicht; der feinste öffentliche Raumbezug ist ein 1-km-Gitter (ebd.). Für Thüringen liefert die Landesauswertung der BWI 2022 u. a. Waldfläche 555.819 ha und Baumartenanteile [ffk-gotha-2024-bwi4-thueringen, S. 2–4].

## Grundlagen

- **Inhalt:** Waldfläche, Baumarten, Vorrat, Zuwachs, Totholz, Naturnähe u. a.; Inventuren 2012 und 2022 sowie Modellrechnungen [thuenen-2026-bwi-ergebnisdatenbank].
- **Auflösung:** Stichprobe; in Thüringen 2,83 × 2,83 km-Gitter mit 912 Trakten [ffk-gotha-2024-bwi4-thueringen, S. 1]; öffentlicher Raumbezug mindestens 1 km × 1 km (INSPIRE-Gitter) [thuenen-2026-bwi-ergebnisdatenbank].
- **Aktualität:** Stichtag BWI 2022: 01.10.2022 [ffk-gotha-2024-bwi4-thueringen, S. 1].
- **Format:** Tabellen in der Webdatenbank; Rohdaten über `https://ci.thuenen.de/rest/v1/` [thuenen-2026-bwi-ergebnisdatenbank].
- **Bezugsadresse:** `https://bwi.info`.
- **Lizenz (Wortlaut):** Ergebnisse „CC BY 4.0“, Roh- und abgeleitete Daten „CC BY-SA 4.0“ (ebd.).
- **Quellenvermerk:** Thünen-Institut, Bundeswaldinventur, mit Lizenzangabe; ein eigenes Zitierhinweis-PDF (Stand 2014) liegt auf der Seite.

## Zahlen

| Größe | Wert | Beleg |
|---|---|---|
| Waldfläche Thüringen | 555.819 ha (34,4 % der Landesfläche) | [ffk-gotha-2024-bwi4-thueringen, S. 2] |
| Fichte / Buche / Kiefer am begehbaren Holzboden | 31,2 / 21,0 / 14,2 % | [ffk-gotha-2024-bwi4-thueringen, S. 3 (Text) und S. 4 (Abb. 4)] |
| Trakte in Thüringen | 912 | [ffk-gotha-2024-bwi4-thueringen, S. 1] |

## Streitpunkte

Siehe forstliche-geodaten-thueringenforst: Die BWI-Waldfläche weicht von der Fläche der Forsteinrichtungsdaten ab.

## Bedeutung für Waldbesitzer

Liefert Landesdurchschnitte zum Vergleich mit dem eigenen Betrieb, aber keine Aussagen über einzelne Flächen.

## Bedeutung für die Simulation

Gut für Landes-Startwerte (Baumartenanteile, Vorrat, Totholz) und zur Eichung; für einzelne Szenario-Gegenden ist die Stichprobe zu dünn. Bei Nutzung der Rohdaten gilt Weitergabe unter gleicher Lizenz (CC BY-SA).

## Offene Fragen

- Ob Auswertungen für einzelne Wuchsgebiete Thüringens in der Datenbank möglich sind, wurde nicht geprüft.
