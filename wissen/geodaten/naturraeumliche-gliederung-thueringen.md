---
titel: Naturräumliche Gliederung Thüringens als Geodatensatz
thema: geodaten-standort
status: umstritten
stand: 2026-12-18
geltung: Freistaat Thüringen
quellen: [tlubn-2022-naturraeume-datensatz, bushart-suck-2008-pnv-thueringen]
---

# Naturräumliche Gliederung Thüringens

## Kurzfassung

Thüringen ist in 45 Naturräume gegliedert, vom Mittleren Thüringer Wald bis zur Saaleaue. Das TLUBN stellt die Grenzen als Shapefile mit Name, Nummer und Fläche bereit; Grundlage ist das Buch „Die Naturräume Thüringens“ (2004). Die Lizenzlage ist widersprüchlich: Der Datensatz liegt im Open-Data-Bereich, das Metadatum nennt aber nur „Urheberrecht“ [tlubn-2022-naturraeume-datensatz, Metadatum fceb1d9e…].

## Grundlagen

- **Inhalt:** Polygone der Naturräume mit Nummer (z. B. 1.3.2), Name und Fläche [tlubn-2022-naturraeume-datensatz, Datensatz].
- **Auflösung:** Maßstabszahl 25.000 (Metadatum).
- **Aktualität:** Dateistand 28.12.2022; inhaltliche Grundlage von 2004.
- **Format:** Shapefile.
- **Bezugsadresse:** `https://www.geoproxy.geoportal-th.de/download-service/opendata/umwelt/natur/naturraum.zip`.
- **Lizenz (Wortlaut):** Nutzungsbedingungen „Urheberrecht“ [tlubn-2022-naturraeume-datensatz, Metadatum]. **Quellenvermerk:** nicht angegeben; vorsorglich „TLUBN, Naturräume Thüringens“ nennen.

## Zahlen

| Naturraum | Fläche | Beleg |
|---|---|---|
| 1.3.2 Mittlerer Thüringer Wald | 85.165 ha | [tlubn-2022-naturraeume-datensatz, Attribut Area] |
| 1.3.3 Hohes Thüringer Schiefergebirge – Frankenwald | 62.407 ha | ebd. |
| 1.3.4 Schwarza-Sormitz-Gebiet | 49.070 ha | ebd. |
| 3.2 Hainich-Dün-Hainleite | 83.349 ha | ebd. |
| 3.4 Fahnersche Höhe | 2.603 ha | ebd. |
| 3.6 Ilm-Saale-Ohrdrufer Platte | 126.924 ha | ebd. |
| 5.1 Innerthüringer Ackerhügelland | 295.794 ha | ebd. |
| 6.5 Saaleaue | 6.875 ha | ebd. |

Eigene Zuordnung der DWD-Stationen: Schmücke, Oberhof, Neustadt und Schmiedefeld am Rennsteig liegen im Mittleren Thüringer Wald; Neuhaus am Rennweg im Hohen Thüringer Schiefergebirge; Lehesten im Schwarza-Sormitz-Gebiet; Bad Langensalza, Dachwig, Erfurt-Weimar, Großfahner, Kammerforst und Weberstedt im Innerthüringer Ackerhügelland; Jena Sternwarte in der Saaleaue; Dornburg in der Ilm-Saale-Ohrdrufer Platte (Punkt-in-Polygon-Test mit Stationskoordinaten).

## Streitpunkte

**Lizenz:** Open-Data-Download gegenüber Nutzungsbedingung „Urheberrecht“ im Metadatum. Bis zur Klärung nur zur internen Einordnung nutzen; Grenzen nicht weiterverbreiten. Deshalb Status „umstritten“.

## Bedeutung für Waldbesitzer

Der Naturraum ordnet einen Wald in seine Landschaft ein (Gebirge, Muschelkalkplatte, Becken). Für die Baumartenwahl sind die forstlichen Wuchsgebiete und die Standortskarte maßgeblicher.

## Bedeutung für die Simulation

Gut geeignet, um Szenario-Gegenden abzugrenzen und Klimastationen zuzuordnen. Die Thüringer PNV-Karte verwendet dieselbe Gliederung (Hiekel et al., 7 Naturraumtypen, 38 Naturräume) und ordnet ihr die Vegetationsgebiete zu, etwa das Eschen-Hainbuchenwald-Gebiet der Goldenen Aue und Unstrut-Aue, das Wollreitgras-Tannen-Buchenwald-Gebiet den Naturräumen Mittlerer Thüringer Wald sowie Hohes Thüringer Schiefergebirge und Frankenwald [bushart-suck-2008-pnv-thueringen, S. 14, 62–67]; Übersicht in `../waldtypen/pnv-thueringen.md`. Ein Naturraum kann so als grobe Vorbelegung der natürlichen Waldgesellschaft dienen. Wegen der unklaren Lizenz sollten die Polygone nicht mit der Simulation ausgeliefert werden; die Szenarien können stattdessen über FFH-Gebiete oder eigene Rechtecke abgegrenzt werden.

## Offene Fragen

- Lizenzklärung beim TLUBN.
- Beschreibungen der Naturräume (Buch 2004) nicht frei verfügbar.
