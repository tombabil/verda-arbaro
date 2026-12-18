---
titel: Offene Klimadaten des Deutschen Wetterdienstes für Thüringen (Stationen, Raster, Gebietsmittel)
thema: geodaten-standort
status: belegt
stand: 2026-12-18
geltung: Deutschland; ausgewertet für Thüringer Stationen und das Gebietsmittel Thüringen
quellen: [dwd-2026-cdc-opendata, dwd-2024-klimamittel-1991-2020, dwd-2026-gebietsmittel-bundeslaender]
---

# Offene Klimadaten des DWD

## Kurzfassung

Der Deutsche Wetterdienst stellt im Climate Data Center (CDC) Messwerte von Stationen, Rasterkarten mit 1 km Auflösung und Gebietsmittel je Bundesland frei bereit, unter CC BY 4.0 [dwd-2026-cdc-opendata, Nutzungsbedingungen Stand Mai 2024]. Für die Thüringer Szenarien sind die Klimanormalwerte 1991–2020 der Stationen und die 1-km-Raster die wichtigsten Grundlagen. Thüringen war 1991–2020 im Mittel 8,7 °C warm und hatte 721 mm Niederschlag; 1961–1990 waren es 7,6 °C und 700 mm [dwd-2026-gebietsmittel-bundeslaender, Spalte Thueringen, eigene Mittelung].

## Grundlagen

- **Inhalt:** Stationsdaten (Temperatur, Niederschlag, Kenntage wie Frost- oder Sommertage u. a.) in verschiedenen Zeitauflösungen; vieljährige Mittel (Normalwerte); Rasterfelder Deutschland (u. a. Temperatur, Niederschlag, Trockenheitsindex, Vegetationsbeginn, Bodenfeuchte); Gebietsmittel je Land [dwd-2026-cdc-opendata, Liesmich und Verzeichnis multi_annual].
- **Auflösung:** Raster 1 km × 1 km (Gauß-Krüger, EPSG:31467) [dwd-2026-cdc-opendata, Datensatzbeschreibung Raster]. Stationen: etwa 400 Klima- und 2.000 Niederschlagsstationen in Deutschland (ebd., Liesmich).
- **Aktualität:** Normalwerte 1991–2020 (Dateien 2023/2024) [dwd-2024-klimamittel-1991-2020, Kopf]; Gebietsmittel bis 2025, Dateien vom 02.12.2026 [dwd-2026-gebietsmittel-bundeslaender, Kopf].
- **Format:** Textdateien (Semikolon-getrennt), Raster als ESRI-ASCII-Grid (gzip).
- **Bezugsadresse:** `https://opendata.dwd.de/climate_environment/CDC/`.
- **Lizenz (Wortlaut):** „Es gelten die Bedingungen der Lizenz Creative Commons BY 4.0 "CC BY 4.0". Einzelheiten unter https://www.dwd.de/copyright“ [dwd-2026-cdc-opendata, Nutzungsbedingungen_German.txt].
- **Quellenvermerk:** Nennung „Deutscher Wetterdienst“ bzw. „DWD“ mit Lizenz; die genaue Formulierung steht unter dwd.de/copyright, das nicht gelesen wurde.

## Zahlen

Klimanormalwerte 1991–2020 ausgewählter Stationen [dwd-2024-klimamittel-1991-2020, Tabellen Kernaussagen und Ergänzung 2026-12-18]:

| Station | Höhe | Temp. | Niederschlag | Frosttage | Sommertage | heiße Tage |
|---|---|---|---|---|---|---|
| Schmücke (Rennsteig) | 938 m | 5,4 °C | 1.313 mm | 133 | 8 | 0,4 |
| Neuhaus am Rennweg (Schiefergebirge) | 845 m | 5,9 °C | 1.156 mm | 127 | 11 | 0,7 |
| Erfurt-Weimar (Becken) | 316 m | 9,0 °C | 535 mm | 87 | 34 | 6,8 |
| Dachwig (Becken) | 170 m | 9,7 °C | 526 mm | 84 | 51 | 12,2 |
| Jena Sternwarte (Saaletal) | 155 m | 10,3 °C | 596 mm | 69 | 61 | 16,9 |

Gebietsmittel Thüringen: 7,62 °C (1961–1990), 8,71 °C (1991–2020); Niederschlag 700,0 bzw. 720,6 mm [dwd-2026-gebietsmittel-bundeslaender, eigene Mittelung].

## Streitpunkte

Keine inhaltlichen. Methodisch: Beim Vergleich von Rastern verschiedener Perioden ist das veränderte Messnetz zu beachten [dwd-2026-cdc-opendata, Datensatzbeschreibung Raster]; Stationszeitreihen können durch Verlegungen inhomogen sein (ebd., Liesmich).

## Bedeutung für Waldbesitzer

Die nächstgelegene Station oder die 1-km-Rasterzelle zeigt, wie warm und feucht der eigene Wald im Mittel ist. Zwischen Kamm und Becken liegen in Thüringen rund 5 °C und mehr als das Doppelte an Niederschlag.

## Bedeutung für die Simulation

- 1-km-Raster 1991–2020 als Klima-Grundlage je Zelle; Höhenkorrektur mit dem DGM möglich.
- Stationswerte als Kontrolle.
- Für die Zukunft werden die Änderungssignale der Klimaprojektionen auf diese Normalwerte aufgeschlagen (siehe klimaprojektionen-thueringen).

## Offene Fragen

- Datensatzbeschreibung der 1991–2020-Raster nicht eigens gelesen.
- Genaue Quellenvermerk-Formulierung unter dwd.de/copyright.
