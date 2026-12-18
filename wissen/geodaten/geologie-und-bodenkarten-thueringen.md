---
titel: Geologische Karte und Bodenübersichtskarten für Thüringen (GÜK200, BÜK200)
thema: geodaten-standort
status: belegt
stand: 2026-12-18
geltung: Thüringen (Landesdaten TLUBN) und Blatt Erfurt der bundesweiten BÜK200 (BGR)
quellen: [tlubn-2019-guek200-datensatz, gdi-th-2026-metadaten-umweltdaten, bgr-2014-buek200-erfurt-metadaten, geonutzv-2013]
---

# Geologie- und Bodenkarten

## Kurzfassung

Für Gestein und Boden gibt es drei offene Grundlagen: die Geologische Karte Thüringens 1:200.000 des TLUBN als INSPIRE-GML (CC BY 4.0), die Bodenübersichtskarte BÜK200 Thüringen (CC BY 4.0, nur als Kartendienst gefunden) und die bundesweite BÜK200 der BGR, Blatt Erfurt (Nutzung nach GeoNutzV). Alle sind grob (Maßstab 1:200.000) und taugen für die Einordnung einer Gegend, nicht für einzelne Bestände.

## Grundlagen

**Geologische Karte 1:200.000 (TLUBN)**
- Inhalt: Gesteinsart und Alter der Oberfläche, kombiniert aus Festgesteins- und Lockergesteinskarte [tlubn-2019-guek200-datensatz, Metadatum].
- Auflösung: Maßstab 1:200.000 laut Titel (das Maßstabsfeld des Metadatums nennt 50.000 und 300.000); 12.099 Flächenobjekte (eigene Zählung, bei der Prüfung bestätigt, ebd.).
- Aktualität: Datei laut Atom-Feed vom 16.12.2019; Metadatum veröffentlicht 05.06.2015 (ebd.).
- Format: INSPIRE-GML, ETRS89/UTM 32; Bezug: `http://www.geoproxy.geoportal-th.de/download-service/extern/tmlnu/guek200_GML.zip` (ebd.).
- Lizenz (Wortlaut): „Lizenz: Creative Commons BY 4.0 (https://creativecommons.org/licenses/by/4.0/deed.de) Namensnennung: "© GDI-Th"“ (ebd.). Quellenvermerk „© GDI-Th“.

**BÜK200 Thüringen (TLUBN)**: Bodengesellschaften mit Bodentyp, Substrat, Bodenart, Humus- und Kalkgehalt, Grundwasser; veröffentlicht 2005; CC BY 4.0; nur als Kartendienst verlinkt [gdi-th-2026-metadaten-umweltdaten, Metadatum 351BB890…].

**BÜK200 Blatt CC5526 Erfurt (BGR)**: Leitprofile der Bodengesellschaften aus Länderkarten von etwa 1960–1996; Shapefile-Download `https://download.bgr.de/bgr/Boden/BUEK200/5526/shp/buek200_5526.zip`; Nutzung nach GeoNutzV; Pflicht-Vermerk „Datenquelle: BÜK200 CC5526 V1.4, (C) BGR, Hannover, 2014.“ [bgr-2014-buek200-erfurt-metadaten, Metadaten]. Die GeoNutzV erlaubt kostenfreie Nutzung einschließlich Bearbeitung, verlangt aber Quellenvermerk und Veränderungshinweis [geonutzv-2013, §§ 2–3].

## Zahlen

Eigene Stichproben der Geologischen Karte (300-m-Raster) in FFH-Gebieten der Szenario-Gegenden [tlubn-2019-guek200-datensatz, Kernaussagen]:

| Gebiet | vorherrschendes Gestein (Anteil der Punkte) |
|---|---|
| Schneekopf – Großer Beerberg (Rennsteig) | Rhyolith des Unterperms 75 % |
| Westliches Schiefergebirge um Steinheid | ordovizische Schluff-/Sandsteine und Schiefer 96 % |
| Hainich | Kalk-, Mergel- und Tonsteine der Trias (Ladinium 60 %, Anisium 37 %) |
| Fahnersche Höhe | Kalk-, Mergel- und Tonsteine des Ladinium 98 % |
| Leutratal bei Jena | Kalkstein/Mergel des Anisium 68 % |
| Saaletal Hohenwarte–Saalfeld | Grauwacken und Schiefer des Karbon rund 46 %, Auensedimente 22 % |

Die Übertragung der internationalen Stufennamen in Thüringer Begriffe (Anisium/Ladinium ≈ Muschelkalk, Unterperm ≈ Rotliegend) ist eigene Deutung (Status schaetzung).

## Streitpunkte

Keine. Die Lizenz der BÜK200 Thüringen (CC BY 4.0) und der BGR-BÜK200 (GeoNutzV) unterscheiden sich; bei Kombination sind beide Vermerke nötig.

## Bedeutung für Waldbesitzer

Die Karten zeigen, ob ein Gebiet auf Kalk, Sandstein oder saurem Grundgebirge liegt – das bestimmt Nährstoffe und Baumartenwahl grob vor. Für einzelne Bestände ist die forstliche Standortskarte (1:25.000) viel genauer.

## Bedeutung für die Simulation

- Ausgangsgestein als Szenario-Parameter (sauer/basenreich), daraus Nährstoffklasse.
- Feinere Werte sollten aus der Standortskarte von ThüringenForst kommen (siehe forstliche-geodaten-thueringenforst).

## Offene Fragen

- Download der BÜK200 Thüringen als Datei nicht gefunden.
- Die Geologische Karte 1:25.000 (Metadatum F6FE4AFE…) wurde nicht geprüft.
