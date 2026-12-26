---
titel: Regionale Klimaprojektionen für Thüringen – Datensätze, Modellgeneration (CMIP5/CMIP6), Zugang und Lizenz
thema: geodaten-standort
status: belegt
stand: 2026-12-26
geltung: Thüringen und Deutschland; Stand der Veröffentlichungen am 21.12.2026
quellen: [dwd-2026-referenzensemble-v2026, dwd-2026-csys-esgf-klimaprojektionen, dwd-2026-basisinformationen-klimaprojektionen, dwd-2026-klimaatlas, dwd-2026-klimaausblick-de2026, dwd-2026-rechtliche-hinweise, dwd-2026-udag-endbericht, rybka-2025-klimatische-naturraeume, wcrp-cordex-2026-cordex-cmip6-stand-lizenzen, c3s-2026-cds-cordex-einzelebenen, braun-2026-nukleus-historisch, rekis-2026-modellgrundlagen, uba-2021-kwra-teilbericht1-grundlagen, tmuen-2026-klimaleitfaden-trockenstress, gerics-2026-klimaausblick-landkreise, struve-2020-mitteldeutsches-kernensemble, tlubn-2025-rekis-klimasteckbriefe, dwd-cdc-2026-vieljaehrige-raster-kenntage, tmuen-2023-monitoringbericht-klimawandelfolgen]
---

# Regionale Klimaprojektionen für Thüringen: Datensätze und Lizenzen

## Kurzfassung

- **CMIP6:**
  - Für Thüringen gibt es frei zugängliche, ausgewertete CMIP6-Projektionen nur vom DWD (Referenz-Ensemble v2026).
  - Szenario nur SSP3-7.0; Raum: Land und 15 klimatische Naturräume; Lizenz CC BY 4.0 [dwd-2026-csys-esgf-klimaprojektionen; dwd-2026-rechtliche-hinweise].
  - SSP1-2.6 ist für Ende 2026 angekündigt [dwd-2026-referenzensemble-v2026; dwd-2026-basisinformationen-klimaprojektionen, S. 1–2].
  - NUKLEUS (CMIP6, bis 3 km) und die UDAG-Läufe des DWD gibt es. Sie sind aber nicht frei ausgewertet zugänglich, NUKLEUS nur mit DKRZ-Konto [braun-2026-nukleus-historisch; dwd-2026-udag-endbericht].
- **CMIP5:** Kreiswerte gibt es nur aus CMIP5:
  - GERICS-Klimaausblicke für alle 22 Kreise mit drei Szenarien, CC BY 4.0 laut Zenodo [gerics-2026-klimaausblick-landkreise];
  - ReKIS mit dem Mitteldeutschen Kernensemble, Kreise nur RCP8.5, laut Impressum nur privater, nicht kommerzieller Gebrauch [rekis-2026-modellgrundlagen].
- **Thüringer Landesangebot:** Eine CMIP6-Auswertung des Landes wurde nicht gefunden; ReKIS führt weiter nur RCP-Szenarien [rekis-2026-modellgrundlagen].

## Grundlagen

**Lizenzen des DWD:** Laut den Rechtlichen Hinweisen des DWD dürfen sämtliche Inhalte von dwd.de sowie alle frei zugänglichen Geodaten und Geodatendienste unter CC BY 4.0 mit Quellenvermerk weiterverwendet werden [dwd-2026-rechtliche-hinweise, Absätze 1 und 3]. Der Wortlaut wurde am 21.12.2026 zweimal unabhängig gelesen.

Abweichende oder engere Angaben:
- Die HYRAS-Produktseite nennt die GeoNutzV. Inhaltlich ist das gleichwertig: freie Nutzung mit Quellenvermerk (ebd.).
- Die DOI-Seite des Referenz-Ensembles v2026 nennt ausdrücklich CC BY 4.0 [dwd-2026-csys-esgf-klimaprojektionen].
- Die konvektionserlaubenden DWD-CPS-Läufe (CMIP5) stehen unter den AGB des DWD (ebd.).

**CORDEX:**
- CORDEX-CMIP6 empfiehlt CC BY 4.0; alle 61 registrierten Modelle tragen diese Lizenz [wcrp-cordex-2026-cordex-cmip6-stand-lizenzen].
- Die CMIP5-getriebenen EURO-CORDEX-Daten stehen im Climate Data Store unter der CORDEX-Lizenz rev. 1. Für Europa gilt sie „unrestricted“, auch kommerziell. Sie ist nicht CC BY [c3s-2026-cds-cordex-einzelebenen].

**Modellgenerationen nicht mischen:** CMIP5 rechnet mit RCP-Szenarien, CMIP6 mit SSP-Szenarien. SSP3-7.0 ist nicht RCP8.5. Werte beider Generationen sind nur als Plausibilitätsprüfung nebeneinander zu stellen.

## Zahlen

Übersicht der gefundenen Datensätze; Zusammenstellung nach den genannten Steckbriefen, Abruf 21.12.2026:

| Datensatz | Antrieb (CMIP5/CMIP6) | Szenarien | Auflösung | Raumbezug Thüringen | Zugang | Lizenz laut Quelle | Steckbrief |
|---|---|---|---|---|---|---|---|
| DWD-Referenz-Ensemble v2026 (Tageswerte) | CMIP6 (EURO-CORDEX-CMIP6 + EPISODES) | SSP3-7.0 (20 Läufe); SSP1-2.6 angekündigt | 5 km, täglich 1971–2100 | Raster, ganz Thüringen | ESGF-Knoten DWD; v2026 im Suchindex nicht auffindbar | CC BY 4.0 (DOI-Seite) | dwd-2026-csys-esgf-klimaprojektionen, dwd-2026-referenzensemble-v2026 |
| DWD Basisinformationen Klimaprojektionen | CMIP6 (v2026) | SSP3-7.0 | Flächenmittel | Land Thüringen; 15 klimatische Naturräume | frei, xlsx-Download | CC BY 4.0 (Rechtliche Hinweise dwd.de); PDF: „Vervielfältigung mit Quellenangabe erwünscht“ | dwd-2026-basisinformationen-klimaprojektionen, rybka-2025-klimatische-naturraeume |
| Deutscher Klimaatlas / Geoserver HYRAS-DE | CMIP6 (v2026) | SSP3-7.0 | Flächenmittel | Land, Naturräume | frei | CC BY 4.0 für Geodatendienste (Rechtliche Hinweise) | dwd-2026-klimaatlas, dwd-2026-rechtliche-hinweise |
| Klimaausblick DE2026 | CMIP6 (v2026) | SSP3-7.0 | Deutschlandmittel | keiner | PDF | CC BY 4.0 (Rechtliche Hinweise dwd.de) | dwd-2026-klimaausblick-de2026 |
| DWD-Referenz-Ensemble v2018 | CMIP5 | RCP2.6, 4.5, 8.5 | 5 km, täglich | Raster | ESGF DWD (660 Datensätze) | CC BY 4.0 (DOI-Seite) | dwd-2026-csys-esgf-klimaprojektionen |
| UDAG ICON-CLM / EPISODES | CMIP6 | SSP1-2.6, 2-4.5, 3-7.0, 5-8.5 (12 km); SSP1-2.6, 3-7.0 (3 km) | 12 km; 3 km | Raster | ESGF-NG/DKRZ (STAC, Freva mit Konto); geplant WDCC | CC BY 4.0 (Modellregister CORDEX-CMIP6, ICON-CLM) | dwd-2026-udag-endbericht, wcrp-cordex-2026-cordex-cmip6-stand-lizenzen |
| EURO-CORDEX-CMIP6 (EUR-12) | CMIP6 | v. a. SSP1-2.6, SSP3-7.0 | ≈12 km | Raster | ESGF-NG, teils veröffentlicht | CC BY 4.0 empfohlen, alle registrierten Modelle CC BY 4.0 | wcrp-cordex-2026-cordex-cmip6-stand-lizenzen |
| EURO-CORDEX (CMIP5) im CDS | CMIP5 | RCP2.6, 4.5, 8.5 | 12,5 / 50 km | Raster | CDS (Konto nötig, nicht geprüft) | CORDEX-Lizenz rev. 1 („other“), für Europa „unrestricted“ | c3s-2026-cds-cordex-einzelebenen |
| NUKLEUS | CMIP6 | SSP3-7.0 (+2 K, +3 K); SSP2-4.5/5-8.5 nur EC-Earth3-Veg | 12 km transient; 3 km Zeitscheiben | Pilotregion TSA; ganz Thüringen im Gebiet | nur DKRZ-Konto; offenes Portal angekündigt | nicht gefunden | braun-2026-nukleus-historisch |
| DWD-CPS | CMIP5 (MIROC5) | RCP8.5 | 3 km | Raster | ESGF DWD | AGB des DWD | dwd-2026-csys-esgf-klimaprojektionen |
| Mitteldeutsches Kernensemble / ReKIS | CMIP5 | RCP2.6, 4.5, 8.5 (Kreise nur 8.5) | Flächenmittel | Kreise, Gemeinden | frei (PDF); ReKIS-Expert unklar | urheberrechtlich geschützt, nur privat/nicht kommerziell (ReKIS-Impressum) | struve-2020-mitteldeutsches-kernensemble, tlubn-2025-rekis-klimasteckbriefe, rekis-2026-modellgrundlagen |
| GERICS-Klimaausblicke Landkreise v1.1 | CMIP5 (EURO-CORDEX, ReKliEs-DE) | RCP2.6, 4.5, 8.5 | Kreismittel | alle 22 Kreise | frei (Zenodo) | CC BY 4.0 (Zenodo, Beipackzettel) | gerics-2026-klimaausblick-landkreise |
| KWRA 2021 (UBA) | CMIP5 (DWD v2018) | RCP8.5 (P15/P85) | 5 km | Raster, bundesweit | PDF | nicht angegeben | uba-2021-kwra-teilbericht1-grundlagen |
| Thüringer Klimaleitfaden, Infokarte Trockenstress | nicht angegeben | „schwacher“/„starker Klimawandel“ | Gemeinde | Gemeinden | frei (Kartenbild) | urheberrechtlich geschützt, nur privat/nicht kommerziell | tmuen-2026-klimaleitfaden-trockenstress |
| C3S-Atlas / Climate indicators for Europe | CMIP5, CMIP6, CORDEX (gemischt) | RCP/SSP | Gitter, NUTS-2 | grob | CDS | CC BY 4.0 | c3s-2026-cds-cordex-einzelebenen |

Anmerkung zur Zeile GERICS: Laut Zenodo und Beipackzettel gilt CC BY 4.0, das PDF-Impressum sagt dagegen „Alle Rechte vorbehalten“ [gerics-2026-klimaausblick-landkreise].

Kennzahlen: `klp-daten-*` in `schadfaktoren-klimaprojektionen.json`, darunter:
- Ensemblegröße SSP3-7.0: 20 Läufe;
- Auflösung: 5 km;
- NUKLEUS: 9 Läufe.

## Streitpunkte

- **CORDEX-CMIP6 auf ESGF:** Die Startseite der WCRP-Statusseiten sagt „not yet available on ESGF“, die Knotenliste meldet viele Läufe als „published“ [wcrp-cordex-2026-cordex-cmip6-stand-lizenzen].
- **DWD v2026 am ESGF:** Die DOI-Seite verlinkt einen Suchfilter, der am 21.12.2026 keine Treffer lieferte. Ob die Tageswerte schon frei herunterladbar sind, ist offen [dwd-2026-csys-esgf-klimaprojektionen].
- **Basisinformationen:** Laut Hintergrunddokument stehen die Warnstufen der Naturräume im Dateinamen. Geliefert werden aber xlsx-Dateien ohne diese Kennzeichnung [dwd-2026-basisinformationen-klimaprojektionen]. Die Warnstufen stehen in [rybka-2025-klimatische-naturraeume, S. 17]: orange mit Thüringer Anteil sind 53, 54, 75, 136 und 147; der Thüringer Wald (144) ist grün.

## Bedeutung für Waldbesitzer

Für Planungen in Thüringen sind die DWD-Naturraumwerte (CMIP6) die aktuellste amtliche Grundlage. Für Kreisvergleiche und für Klimaschutz-Szenarien muss man noch auf CMIP5 (GERICS) zurückgreifen. Die Zahlen stehen in `klimaprojektionen-naturraeume-thueringen.md`.

## Bedeutung für die Simulation

- Verwendbar ohne Lizenzbedenken (CC BY 4.0, mit Quellenvermerk):
  - DWD-Beobachtungsraster [dwd-cdc-2026-vieljaehrige-raster-kenntage];
  - DWD-Projektionen (Klimaatlas, Basisinformationen, Referenz-Ensemble);
  - GERICS-Datenprodukt (CSV).
- ReKIS und der Thüringer Klimaleitfaden [tmuen-2026-klimaleitfaden-trockenstress]: nur einzelne Zahlen mit Fundstelle, keine Abbildungen und keine Datenabzüge.
- Bei Erscheinen von SSP1-2.6 den Pfad „schwach“ auf CMIP6 umstellen.

## Offene Fragen

- Erscheinungstermin von SSP1-2.6 (DWD v2026); im Januar 2027 erneut prüfen.
- Datenlizenz von NUKLEUS und ob das angekündigte offene Portal online ist [braun-2026-nukleus-historisch].
- Ensemble und Szenariodefinition („schwacher“ bzw. „starker Klimawandel“) der Thüringer Klimaleitfaden-Karten [tmuen-2026-klimaleitfaden-trockenstress].
- KlimaZukunft Thüringen (TLUBN) ist wegen Captcha nicht gelesen. Der Monitoringbericht Klimawandelfolgen ist ausgewertet; er enthält Beobachtungen bis 2021, keine Projektionen [tmuen-2023-monitoringbericht-klimawandelfolgen].
- Die KWRA 2021 des UBA nutzt CMIP5 (DWD v2018) und wertet Thüringen nicht eigens aus [uba-2021-kwra-teilbericht1-grundlagen, S. 26–29].
