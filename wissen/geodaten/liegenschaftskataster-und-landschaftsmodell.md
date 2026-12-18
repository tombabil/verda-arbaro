---
titel: Liegenschaftskataster (ALKIS), Landschaftsmodell (ATKIS Basis-DLM) und Gewässernetz Thüringens
thema: geodaten-standort
status: belegt
stand: 2026-12-18
geltung: Freistaat Thüringen, Geobasisdaten des TLBG
quellen: [gdi-th-2026-metadaten-geobasisdaten]
---

# ALKIS, ATKIS Basis-DLM und Gewässernetz

## Kurzfassung

Drei Vektordatensätze des TLBG beschreiben Flurstücke und Gebäude (ALKIS), die Landschaft nach Objektarten wie Wald, Acker, Straße oder Gewässer (ATKIS Basis-DLM) sowie das Gewässernetz (INSPIRE Hydro, aus dem Basis-DLM abgeleitet). Alle stehen unter CC BY 4.0 mit dem Vermerk „© GDI-Th“ [gdi-th-2026-metadaten-geobasisdaten, Metadaten ALKIS, Basis-DLM, Hydro-Network].

## Grundlagen

**ALKIS (Amtliches Liegenschaftskatasterinformationssystem)**
- Inhalt: Flurstücke, Gebäude, Ergebnisse der Bodenschätzung; der offene Download enthält keine Eigentümerangaben [gdi-th-2026-metadaten-geobasisdaten, Metadatum ALKIS 33c5e445…].
- Auflösung: Maßstabszahl 500 (sehr genau). Grenzpunkte stammen teils aus digitalisierten Altkarten und sind unterschiedlich genau; verbindlich klären Grenzfragen öffentlich bestellte Vermessungsingenieure (ebd.).
- Aktualität: laufend; Format: NAS (XML-Austauschformat) und Shape; Bezug: `https://geoportal.thueringen.de/gdi-th/download-offene-geodaten/download-liegschaftskataster`, außerdem WFS (Abfragedienst) und WMS (ebd.).

**ATKIS Basis-DLM (Digitales Basis-Landschaftsmodell)**
- Inhalt: sechs Objektbereiche (Siedlung, Verkehr, Vegetation, Gewässer, Relief, Gebiete) mit rund 140 Objektarten [gdi-th-2026-metadaten-geobasisdaten, Metadatum Basis-DLM 5e4d7bcc…].
- Auflösung: Maßstabszahl 10.000; Aktualität: vierteljährliche Fortführung; Format: NAS und Shape; Bezug: `https://geoportal.thueringen.de/gdi-th/download-offene-geodaten/download-digitales-landschaftsmodell` (ebd.).
- Entstehung in drei Stufen 1986–1992, 1993–2003 und 2004 bis Ende 2008 (ebd.).

**Gewässernetz (INSPIRE TH Hydro – Network)**
- Halbjährlich aus dem Basis-DLM abgeleitetes Gewässernetz nach INSPIRE-Datenmodell, mit WMS, WFS und Atom-Download-Feed [gdi-th-2026-metadaten-geobasisdaten, Metadatum 618c1a64…].

**Lizenz (Wortlaut, alle drei):** „Lizenz: Creative Commons BY 4.0 (https://creativecommons.org/licenses/by/4.0/deed.de) Namensnennung: "© GDI-Th"“. **Quellenvermerk:** „© GDI-Th“.

## Zahlen

| Größe | Wert | Beleg |
|---|---|---|
| Maßstabszahl ALKIS | 500 | [gdi-th-2026-metadaten-geobasisdaten, Metadatum ALKIS] |
| Maßstabszahl Basis-DLM | 10.000 | [gdi-th-2026-metadaten-geobasisdaten, Metadatum Basis-DLM] |
| Objektarten Basis-DLM | rund 140 | ebd. |

## Streitpunkte

Keine gefunden. Hinweis: Die Waldfläche des Basis-DLM (Objektart Wald) und die Waldfläche nach Waldgesetz aus der Forsteinrichtung sind verschieden definiert und nicht deckungsgleich (siehe forstliche-geodaten-thueringenforst).

## Bedeutung für Waldbesitzer

ALKIS zeigt die eigenen Flurstücke mit Fläche und Bodenschätzung; für Grenzfragen ist es keine Rechtsgrundlage, sondern nur ein Hinweis – das sagt das Amt selbst. Das Basis-DLM zeigt Wege und Gewässer für die Erschließungsplanung.

## Bedeutung für die Simulation

- Basis-DLM: Wald-/Offenland-Maske, Wege (Zugänglichkeit für Holzernte und Jagd), Gewässer (feuchte Standorte, Bachtäler) für ein Szenario.
- ALKIS: Flurstücksgrenzen, falls die Simulation Eigentumsgrenzen (etwa Kleinprivatwald) abbilden soll.
- Für Rasterzellen von 10–25 m ist Maßstab 1:10.000 ausreichend genau.

## Offene Fragen

- Objektartenkatalog im Detail (welche Waldarten das Basis-DLM unterscheidet) nicht gelesen.
- Downloadseiten selbst waren wegen Captcha nicht lesbar; Kachelung und Dateigrößen unbekannt.
