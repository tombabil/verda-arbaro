---
titel: Klimaprojektionen nach CMIP6/SSP für Thüringen – verfügbare freie Daten und Änderungssignale
thema: geodaten-standort
status: umstritten
stand: 2026-12-21
geltung: Thüringen (Landesmittel) und Deutschland; Szenario SSP3-7.0; Bezugszeitraum 1961–1990
quellen: [dwd-2026-referenzensemble-v2026, dwd-2026-klimaatlas, dwd-2026-klimaausblick-de2026, dwd-2024-klimareport-mitteldeutschland, tlubn-2025-rekis-klimasteckbriefe, dwd-2026-cdc-opendata, dwd-2026-basisinformationen-klimaprojektionen, dwd-2026-csys-esgf-klimaprojektionen, dwd-2026-rechtliche-hinweise]
---

# Klimaprojektionen nach CMIP6/SSP für Thüringen

## Kurzfassung

Seit 2026 gibt es vom Deutschen Wetterdienst erstmals freie, bias-adjustierte CMIP6-Projektionen für Deutschland (Referenz-Ensemble v2026, 5-km-Raster). Vollständig ist bisher nur das Szenario SSP3-7.0 („konfliktreicher Weg“, kein wirksamer Klimaschutz); SSP1-2.6 ist angekündigt [dwd-2026-referenzensemble-v2026, Seite Referenz-Ensembles]. Für Thüringen als Ganzes zeigt der Deutsche Klimaatlas bis 2071–2100 eine Erwärmung von +2,4 bis +5,0 °C gegenüber 1961–1990; die mittleren 70 % der Modelle liegen bei +2,8 bis +4,7 °C [dwd-2026-klimaatlas, Thüringen]. Der Jahresniederschlag nimmt eher zu (Ensemble −3 bis +25 %), im Sommer reicht die Spanne von −20 bis +27 % (ebd.). Nachtrag 21.12.2026: Werte für die 15 klimatischen Naturräume mit Thüringer Anteil und Trockentage für Thüringen liefern der Datendienst und die Basisinformationen des DWD [dwd-2026-basisinformationen-klimaprojektionen]; Zahlen in `klimaprojektionen-naturraeume-thueringen.md`. Kreiswerte und die klimatische Wasserbilanz nach CMIP6 wurden weiterhin nicht gefunden.

## Grundlagen

**Welche freien regionalisierten Datensätze es gibt (Stand 19.12.2026):**

| Datensatz | Szenarien | Auflösung / Raum | Zugang | Lizenz laut Quelle |
|---|---|---|---|---|
| DWD Referenz-Ensemble v2026 (CMIP6, aus EURO-CORDEX EUR-12 regionalisiert) | SSP3-7.0; SSP1-2.6 angekündigt | 5 km, Tageswerte, Deutschland und Einzugsgebiete | ESGF-Knoten des DWD, Projekt „ClimateProjectionsDE“ | CC BY 4.0 (DOI-Seite, Nachtrag 21.12.2026) |
| DWD Kern-Ensembles v2026 (Teilmengen des Referenz-Ensembles) | SSP3-7.0 | wie oben; 13 / 10 / 7 Läufe | wie oben | CC BY 4.0 (DOI-Seite, Nachtrag 21.12.2026) |
| Deutscher Klimaatlas (Anzeige und Datendienst HYRAS-DE) | SSP3-7.0 | Deutschland, Bundesländer, Naturräume | frei im Netz | CC BY 4.0 nach den Rechtlichen Hinweisen des DWD (Nachtrag 21.12.2026) |
| Klimaausblick DE2026 (Broschüre) | SSP3-7.0 | nur Deutschlandmittel in Tabellen | PDF | CC BY 4.0 nach den Rechtlichen Hinweisen des DWD (Nachtrag 21.12.2026) |
| Mitteldeutsches Kernensemble (MDK, CMIP5) über ReKIS/Klimareport | RCP2.6, 4.5, 8.5 | Mitteldeutschland; Kreise nur RCP8.5 | PDF/Viewer | nicht angegeben |
| DWD CDC Open Data (Beobachtung) | – | Stationen und 1-km-Raster | opendata.dwd.de | CC BY 4.0 |

Quellen der Tabelle: [dwd-2026-referenzensemble-v2026, Seiten Referenz- und Kern-Ensembles]; [dwd-2026-klimaatlas, Anwendungstext]; [dwd-2026-klimaausblick-de2026, PDF-S. 11, 26]; [dwd-2024-klimareport-mitteldeutschland, PDF-S. 15]; [dwd-2026-cdc-opendata, Nutzungsbedingungen]. Der Klimareport Mitteldeutschland begründet die Nutzung der RCP-Szenarien damit, dass regionale SSP-Datensätze noch zu wenige vorliegen [dwd-2024-klimareport-mitteldeutschland, PDF-S. 15]. Eine eigene CMIP6-Auswertung des TLUBN für Thüringen oder seine Kreise wurde nicht gefunden.

- **Bezug:** Der Klimaatlas bietet nur 1961–1990, 1971–2000 und 1981–2010 als Bezug an; 1991–2020 nicht, weil die historischen Läufe 2014 enden [dwd-2026-klimaatlas, Anwendungstext]. Deutschland war 1991–2020 schon 1,1 °C wärmer als 1961–1990 [dwd-2026-klimaausblick-de2026, PDF-S. 2 und 10].
- **Spanne statt Mittelwert:** Der DWD gibt Ränder des Ensembles an, keinen Median. Der Datendienst liefert zusätzlich das 15., 40., 60. und 85. Perzentil [dwd-2026-klimaatlas, Grenzen]. Alle Thüringer Werte der Tabelle unten wurden am 19.12.2026 bei einer unabhängigen Prüfung am Datendienst (Layer HYRAS-DE:JTS_SIMULATIONS_CP, Region DEG) reproduziert.
- **SSP3-7.0 ist nicht RCP8.5:** Beide sind Szenarien ohne wirksamen Klimaschutz, aber mit verschiedenem Strahlungsantrieb (7,0 gegenüber 8,5 W/m²) und verschiedenen Modellgenerationen. Ein direkter Zahlenvergleich ist nur eine grobe Plausibilitätsprüfung (eigene Einordnung).

## Zahlen

**Thüringen, SSP3-7.0, Änderung gegenüber 1961–1990** [dwd-2026-klimaatlas, Thüringen, P1Y/P30Y und P3M/P30Y]. Spalten: Minimum / 15. / 40. / 60. / 85. Perzentil / Maximum des Referenz-Ensembles.

| Größe | Zeitraum | Min | P15 | P40 | P60 | P85 | Max |
|---|---|---|---|---|---|---|---|
| Temperatur Jahr (°C) | 2021–2050 | +0,8 | +1,1 | +1,6 | +1,8 | +2,0 | +2,2 |
| Temperatur Jahr (°C) | 2031–2060 | +1,2 | +1,4 | +2,0 | +2,1 | +2,3 | +2,5 |
| Temperatur Jahr (°C) | 2071–2100 | +2,4 | +2,8 | +3,6 | +3,8 | +4,7 | +5,0 |
| Temperatur Sommer (°C) | 2071–2100 | +2,3 | +2,9 | +3,4 | +4,1 | +5,5 | +6,1 |
| Temperatur Winter (°C) | 2071–2100 | +2,2 | +2,5 | +3,8 | +4,7 | +5,0 | +5,2 |
| Niederschlag Jahr (%) | 2021–2050 | −4,5 | −0,7 | +3,8 | +7,6 | +9,8 | +12,4 |
| Niederschlag Jahr (%) | 2071–2100 | −3,1 | +0,2 | +4,2 | +12,6 | +20,9 | +25,4 |
| Niederschlag Sommer (%) | 2031–2060 | −17,0 | −9,2 | +2,4 | +7,8 | +12,3 | +15,8 |
| Niederschlag Sommer (%) | 2071–2100 | −20,2 | −15,2 | −2,1 | +2,9 | +14,3 | +27,3 |
| Niederschlag Winter (%) | 2071–2100 | −4,7 | −0,9 | +10,9 | +16,3 | +28,0 | +39,2 |

**Deutschland, SSP3-7.0, nur Ränder des Ensembles** [dwd-2026-klimaausblick-de2026, PDF-S. 11–21]: Temperatur 2031–2060 +1,2 bis +2,5 °C, 2071–2100 +2,4 bis +4,9 °C; Heiße Tage (1961–1990: 4) bis 2071–2100 +7 bis +36; Frosttage (93) −32 bis −74; Jahresniederschlag −3 bis +28 %; **trockene Tage** (unter 1 mm) im Jahr (237) 2031–2060 −7 bis +4, 2071–2100 −16 bis +8; im Sommer (59) −2 bis +5 bzw. −3 bis +10.

**Vergleich mit dem bisherigen Stand (CMIP5/MDK, RCP8.5):** Mitteldeutschland 2021–2050 +1,9 °C, 2071–2100 +4,3 °C (Spanne 3,3–5,8) [dwd-2024-klimareport-mitteldeutschland, S. 22]; Thüringer Kreise 2071–2100 +4,5 bis +4,6 °C, Sommerniederschlag −12 bis −20 % [tlubn-2025-rekis-klimasteckbriefe, Kreistabellen]. Die CMIP6-Werte (SSP3-7.0) für Thüringen liegen in der Mitte des Ensembles niedriger (P40–P60 +3,6 bis +3,8 °C) und zeigen für den Sommerniederschlag keine eindeutige Abnahme.

Kennzahlen: `wissen/zahlen/schadfaktoren-klimaprojektionen.json`, Kennungen `cmip6-th-*` und `cmip6-de-*`.

## Streitpunkte

1. **Sommertrockenheit:** Unter RCP8.5 (MDK) wird für Mitteldeutschland ein Rückgang des Sommerniederschlags um 25 % angegeben [dwd-2024-klimareport-mitteldeutschland, S. 28]; das CMIP6-Ensemble (SSP3-7.0) für Thüringen reicht von −20 bis +27 % mit einer Mitte nahe null [dwd-2026-klimaatlas, Thüringen]. Die Quellen widersprechen sich in der Richtung des wichtigsten Waldsignals. Ursache könnten verschiedene Modellgenerationen, Szenarien und die Bias-Adjustierung sein; geklärt ist das nicht. Status deshalb „umstritten“.
2. **Wärmster Rand:** MDK RCP8.5 bis 5,8 °C (Mitteldeutschland), CMIP6 SSP3-7.0 bis 5,0 °C (Thüringen). Die Spannen überlappen weitgehend.
3. **„+2,7 °C bis 2050“ (ReKIS):** siehe `klimaprojektionen-thueringen.md`, Streitpunkt 2. Die CMIP6-Werte helfen nicht bei der Klärung, weil sie ein anderes Ensemble betreffen.

## Bedeutung für Waldbesitzer

Die neuen Daten bestätigen: Bis zur Jahrhundertmitte kommen in Thüringen rund 1,5 bis 2,5 °C gegenüber 1961–1990 hinzu, was zum großen Teil schon eingetreten ist. Ob die Sommer trockener werden, ist zwischen den Modellen strittig; Planung sollte beide Möglichkeiten aushalten.

## Bedeutung für die Simulation

- Klimapfad „SSP3-7.0 (CMIP6)“ zusätzlich zu den RCP-Pfaden anbieten, mit Thüringen-Deltas aus der Tabelle; als zentralen Wert den Bereich P40–P60, als Unsicherheit P15–P85.
- Sommerniederschlag als Szenario-Parameter mit Vorzeichen-Unsicherheit führen (−15 bis +14 % P15–P85), nicht als feste Abnahme.
- Trockentage: Seit 21.12.2026 liegen Thüringen-Werte vor (2071–2100 gegenüber 1961–1990: Jahr P15 −10,1 / P85 +5,5; Sommer −1,5 / +4,6) [dwd-2026-basisinformationen-klimaprojektionen]; diese statt der Deutschlandspanne verwenden.
- Ausgearbeitete Klimapfade je Jahrzehnt gegenüber 1991–2020: `klimaprojektionen-naturraeume-thueringen.md`.

## Offene Fragen

- SSP1-2.6 für Thüringen (vom DWD angekündigt, noch nicht verfügbar).
- Kreis- oder Naturraumwerte: Die klimatischen Naturräume wurden am 21.12.2026 abgefragt (siehe `klimaprojektionen-naturraeume-thueringen.md`); Kreiswerte nach CMIP6 gibt es weiterhin nicht.
- Klimatische Wasserbilanz und Trockentage nach CMIP6 für Thüringen nicht gefunden; für Bundesländer bietet der Dienst nur Temperatur und Niederschlag.
- Lizenz der Projektionsdaten: am 21.12.2026 geklärt, CC BY 4.0 [dwd-2026-csys-esgf-klimaprojektionen; dwd-2026-rechtliche-hinweise].
- EURO-CORDEX-Rohdaten und andere CMIP6-Downscalings: am 21.12.2026 gesichtet, siehe `klimaprojektionen-datenquellen-lizenzen.md`; ausgewertete Thüringen-Werte gibt es dort nicht.
