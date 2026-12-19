---
titel: Schutzgebiete, Natura 2000-Lebensraumtypen und Biotopkartierung Thüringens als Geodaten
thema: geodaten-standort
status: belegt
stand: 2026-12-19
geltung: Freistaat Thüringen, Fachdaten TLUBN und ThüringenForst
quellen: [tlubn-2026-schutzgebiete-datensatz, gdi-th-2026-metadaten-umweltdaten, thueringenforst-2026-forstliche-geodaten, thuernphg-1997-hainich, gvbl-th-2019-nr9-naturschutzrecht]
---

# Schutzgebiete, Lebensraumtypen und Biotope

## Kurzfassung

Das TLUBN stellt die Grenzen aller Schutzgebiete nach Naturschutzrecht als freies GeoPackage bereit (CC BY 4.0, „© GDI-Th“). Thüringen hat danach 212 FFH-Gebiete (zusammen rund 161.400 ha), 44 Vogelschutzgebiete (rund 230.700 ha), 254 Naturschutzgebiete und 54 Landschaftsschutzgebiete [tlubn-2026-schutzgebiete-datensatz, Objektzählung und eigene Flächenberechnung]. Lebensraumtypen der FFH-Richtlinie und Offenlandbiotope liegen in eigenen Datensätzen vor; Waldbiotope führt ThüringenForst.

## Grundlagen

**Schutzgebiete des Naturschutzes**
- Inhalt: Nationalpark, Biosphärenreservate mit Zonen, Naturparke, NSG, LSG, FFH- und Vogelschutzgebiete, Nationales Naturmonument „Grünes Band“ [tlubn-2026-schutzgebiete-datensatz, Ebenenliste].
- Auflösung: Maßstabszahl 25.000; nur FFH- und Vogelschutzgebiete haben amtliche Grenzen (auf Grundlage TK25/2003), sonst sind die Linien nicht rechtsverbindlich [tlubn-2026-schutzgebiete-datensatz, Metadatum CAEC2D03…].
- Aktualität: einzelne Ebenen zuletzt geändert zwischen 10.01.2023 (FFH, SPA), 24.05.2023 (Naturparke) und 15.10.2026 (LSG) (ebd., GeoPackage-Inhaltsverzeichnis).
- Format: GeoPackage, ETRS89/UTM 32; Bezug: `https://www.geoproxy.geoportal-th.de/download-service/opendata/umwelt/natur/schutzgebiete_naturschutz.zip`; Dienste WMS „SCHUTZGEB“ und WFS „schutzgeb_wfs“ (ebd.).
- Lizenz (Wortlaut): „Lizenz: Creative Commons BY 4.0 (https://creativecommons.org/licenses/by/4.0/deed.de) Namensnennung: "© GDI-Th"“ (ebd.). Quellenvermerk „© GDI-Th“.

**Natura 2000 – Lebensraumtypen und Habitate**: Lebensraumtypen (LRT) nach Anhang I und Arten nach Anhang II aus der Managementplanung, Maßstabszahl 5.000, CC BY 4.0; nur als Kartendienst (antares.thueringen.de) genannt, kein Download [gdi-th-2026-metadaten-umweltdaten, Metadatum af794a90…].

**Offenlandbiotope**: gesetzlich geschützte Biotope außerhalb des Waldes, erfasst 1996–2013, Lagegenauigkeit etwa 10 m, abgeschlossen; Download `https://antares.thueringen.de/downloads/obk1.zip`; CC BY 4.0 [gdi-th-2026-metadaten-umweltdaten, Metadatum BEDA6822…]. Waldbiotope kartiert ThüringenForst (§ 5 ThürWaldG) (ebd.); sie erscheinen als Ebene „Waldbiotope“ und „Waldlebensraumtypen“ im FORST-Kartendienst [thueringenforst-2026-forstliche-geodaten, WMS-Ebenen].

## Zahlen

| Größe | Wert | Beleg |
|---|---|---|
| FFH-Gebiete | 212, zusammen 161.376 ha | [tlubn-2026-schutzgebiete-datensatz, Ebene FFH_Gebiet, eigene Rechnung] |
| Vogelschutzgebiete (SPA) | 44, zusammen 230.704 ha | [tlubn-2026-schutzgebiete-datensatz, Ebene EU_Vogelschutzgebiet] |
| Naturschutzgebiete | 254 | [tlubn-2026-schutzgebiete-datensatz, Ebene Naturschutzgebiet] |
| Landschaftsschutzgebiete | 54 | [tlubn-2026-schutzgebiete-datensatz, Ebene Landschaftsschutzgebiet] |
| Naturparke | 5 (z. B. Thüringer Wald 206.764 ha) | [tlubn-2026-schutzgebiete-datensatz, Ebene Naturpark] |
| Nationalpark Hainich | 7.512 ha (Polygon) | [tlubn-2026-schutzgebiete-datensatz, Ebene Nationalpark]; Gesetz: etwa 7.500 ha seit 2019, vorher ca. 7.520 ha [gvbl-th-2019-nr9-naturschutzrecht, S. 340; thuernphg-1997-hainich, § 2, Fassung Stand 28.06.2015] |

## Streitpunkte

FFH- und Vogelschutzgebiete überlagern sich teilweise vollständig (Hainich: beide 15.023 ha), daher dürfen die Summen nicht addiert werden. Flächensummen sind eigene planare Berechnungen; geringe Abweichungen von amtlichen Angaben sind möglich.

## Bedeutung für Waldbesitzer

Ob eine Waldfläche in einem FFH- oder Naturschutzgebiet liegt, lässt sich mit diesen Daten selbst prüfen. Welche Pflichten daraus folgen, regeln die jeweilige Verordnung und die Behörde – das ist hier keine Rechtsauskunft.

## Bedeutung für die Simulation

- Schutzgebiete als Ebene, die Handlungen einschränkt (z. B. Nationalpark Zone 1: keine Nutzung [thuernphg-1997-hainich, § 4, § 8]).
- Die LRT-Karte wäre die beste Vorlage für die Startvegetation, ist aber nur als Kartendienst ohne Download genannt.

## Offene Fragen

- Genaue Flächen der NSG, LSG und Biosphärenreservate: Eine Näherung bei der Prüfung (Kreisbögen nur über Stützpunkte) ergab NSG zusammen etwa 45.700 ha, LSG etwa 385.200 ha, Biosphärenreservat Rhön etwa 48.800 ha und Thüringer Wald etwa 33.650 ha [tlubn-2026-schutzgebiete-datensatz, Grenzen]; amtliche Flächenangaben dazu wurden nicht gelesen.
- Ob die Lebensraumtyp-Daten auf Anfrage als Datei zu bekommen sind.
