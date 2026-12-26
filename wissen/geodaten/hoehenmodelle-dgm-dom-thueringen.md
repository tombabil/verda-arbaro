---
titel: Digitale Höhenmodelle Thüringens (DGM und DOM) als offene Daten
thema: geodaten-standort
status: belegt
stand: 2026-12-26
geltung: Freistaat Thüringen, Geobasisdaten des TLBG
quellen: [gdi-th-2026-metadaten-geobasisdaten, saga-2025-dgm1-thueringen, osm-forum-2026-lizenzwechsel-thueringen, ted-2019-2025-tlbg-laserscanning, tlbg-2026-readme-hoehendaten-2020-2025]
---

# Digitale Höhenmodelle Thüringens (DGM und DOM)

## Kurzfassung

Das Landesamt für Bodenmanagement und Geoinformation (TLBG) bietet das Digitale Geländemodell (DGM, nackte Erdoberfläche) und das Digitale Oberflächenmodell (DOM, Oberfläche mit Bäumen und Gebäuden) als offene Daten an. Beide stammen aus Laserscanning aus dem Flugzeug (Airborne Laserscanning) seit 1996. Lizenz: CC BY 4.0, Namensnennung „© GDI-Th“ [gdi-th-2026-metadaten-geobasisdaten, Metadatum DGM 14418d25…, Abschnitt Nutzungsbedingungen]. Für eine Waldsimulation sind sie die wichtigste Grundlage für Gelände, Hangneigung, Exposition und – aus der Differenz DOM minus DGM – für Baumhöhen.

## Grundlagen

- **Inhalt:** DGM = Höhe des Bodens als Punktraster; DOM = Höhe der obersten Fläche einschließlich Bewuchs und Bauwerke. Es gibt mehrere Varianten je nach Rasterweite [gdi-th-2026-metadaten-geobasisdaten, Abstracts DGM und DOM].
- **Auflösung:** DOM5 (5-m-Raster) erfasst 1996–2006, DOM2 (2-m-Raster) ab 2010 [gdi-th-2026-metadaten-geobasisdaten, Metadatum DOM 3b5d8d9c…]. Das DGM-Metadatum nennt als Auflösung 2 m; der Kartendienst zeigt Schummerungen (schattierte Reliefbilder) aus DGM2 und DGM5 [gdi-th-2026-metadaten-geobasisdaten, WMS-Capabilities DGM]. Ein DGM1 mit 1 m Rasterweite ist laut einer Software-Dokumentation über den OpenGeoData-Server kachelweise abrufbar, getrennt nach den Befliegungszeiträumen 2014–2019 und 2020–2025 [saga-2025-dgm1-thueringen, Abschnitt Beschreibung]; die amtliche Downloadseite selbst war wegen einer Captcha-Sperre nicht lesbar.
- **DGM1, amtlicher Beleg (Ergänzung 23.12.2026):** Das Landesamt schrieb die Befliegungen für ein DGM1 und ein DOM1 europaweit aus [ted-2019-2025-tlbg-laserscanning, 224987-2019, II.1.4]. Vorgesehen waren 2020 und 2021 (Los 2020_1 in Mittel- und Ostthüringen), 2022 und 2023 Nord- und Westthüringen, 2024 und 2025 Südthüringen [ebenda, 224987-2019, 128644-2021, 275661-2023]. Weitere Befliegungen sind für 2026 und 2027 ausgeschrieben [ebenda, 390036-2025]. Das sind geplante Flugjahre; das Datum je Kachel steht dort nicht.
- **Aufbau der Dateien 2020–2025 (amtlich):** DGM und DOM liegen als Raster mit 1 m Weite in Kacheln von 1 × 1 km vor, als GeoTIFF (Leerwert −9999) und als XYZ-Textdatei; dazu Punktwolken als LAS oder LAZ. Lage ETRS89/UTM Zone 32, Höhe DHHN2016 [tlbg-2026-readme-hoehendaten-2020-2025, S. 1–3]. Weitere Angaben stehen in einer Metadatendatei je Kachel [ebenda].
- **Aktualität:** fortlaufende Pflege („continual“) [gdi-th-2026-metadaten-geobasisdaten, Metadatum DGM].
- **Format:** ASCII-Textdateien mit Koordinatentripeln (Rechtswert, Hochwert, Höhe), Bezugssystem ETRS89 / UTM Zone 32 (EPSG:25832) [gdi-th-2026-metadaten-geobasisdaten, Metadatum DGM].
- **Bezugsadresse:** Downloadseite „Download Offene Geodaten – Höhendaten“ unter `https://geoportal.thueringen.de/gdi-th/download-offene-geodaten/download-hoehendaten`; Kartendienst `https://www.geoproxy.geoportal-th.de/geoproxy/services/DGM` [gdi-th-2026-metadaten-geobasisdaten, Verweise im Metadatum DGM].
- **Lizenz (Wortlaut):** „Lizenz: Creative Commons BY 4.0 (https://creativecommons.org/licenses/by/4.0/deed.de) Namensnennung: "© GDI-Th"“ [gdi-th-2026-metadaten-geobasisdaten, Metadatum DGM].
- **Quellenvermerk:** „© GDI-Th“ (ebd.); bei CC BY 4.0 sind zusätzlich Lizenzname und Hinweis auf Änderungen üblich (allgemeine Lizenzbedingung, hier nicht weiter geprüft).

## Zahlen

| Größe | Wert | Beleg |
|---|---|---|
| Rasterweite DOM2 | 2 m (seit 2010) | [gdi-th-2026-metadaten-geobasisdaten, Metadatum DOM] |
| Rasterweite DGM laut Metadatum | 2 m | [gdi-th-2026-metadaten-geobasisdaten, Metadatum DGM] |
| Rasterweite DGM1 | 1 m (Zeiträume 2014–2019, 2020–2025) | 2020–2025: [tlbg-2026-readme-hoehendaten-2020-2025, S. 1–3]; 2014–2019: [saga-2025-dgm1-thueringen, Beschreibung], Sekundärquelle |
| Ausgeschriebene Flugjahre Laserscanning (geplant) | 2020–2025 | [ted-2019-2025-tlbg-laserscanning] |
| Beginn Laserscanning | 1996 | [gdi-th-2026-metadaten-geobasisdaten, Abschnitt Entstehung DGM] |

## Streitpunkte

- **Lizenzwechsel:** Bis September 2026 galten die Thüringer Geobasisdaten unter der „Datenlizenz Deutschland – Namensnennung 2.0“; laut einem Forumsbeitrag mit Verweis auf eine Ankündigung des Geoportals gilt ab 14.09.2026 CC BY 4.0 [osm-forum-2026-lizenzwechsel-thueringen, Beitrag 1]. Die Software-Dokumentation nennt noch beide Lizenzen nebeneinander [saga-2025-dgm1-thueringen, Abschnitt Nutzungsbedingungen]. Die amtlichen Metadaten von Oktober 2026 nennen nur CC BY 4.0. Für ältere Downloads kann der alte Vermerk gelten – vor einer Veröffentlichung im Einzelfall prüfen.

## Bedeutung für Waldbesitzer

Aus DGM und DOM lassen sich Hangneigung, Rückegassen-Gefälle, Nassstellen in Mulden und Bestandeshöhen ableiten, ohne dass Kosten anfallen. Die Höhen zeigen den Zustand zum Befliegungszeitpunkt; Kahlflächen nach 2019 sind im DOM nur enthalten, wenn danach neu beflogen wurde.

## Bedeutung für die Simulation

- Geländehöhe, Neigung und Exposition je Zelle bestimmen Temperatur, Strahlung und Wasserhaushalt. Für eine Simulation auf Bestandesebene reicht DGM2 oder ein auf 5–10 m vergröbertes DGM1.
- DOM minus DGM ergibt ein Kronenhöhenmodell (Baumhöhe); damit kann die Startbestockung plausibilisiert werden.
- Der Quellenvermerk „© GDI-Th“ muss in der Simulation sichtbar sein.

## Offene Fragen

- Höhengenauigkeit und Befliegungsjahr je Kachel des DGM1. Die amtliche Beschreibung nennt beides nicht und verweist auf die Metadatendatei je Kachel [tlbg-2026-readme-hoehendaten-2020-2025]. Einen Rahmen setzt der Produktstandard PQS-DGM der Vermessungsverwaltungen (nicht gelesen).
- Amtliche Ankündigung und Stichtag des Lizenzwechsels zu CC BY 4.0.
- Ob die Atom-Feeds für Höhendaten (am 18.12.2026 „noch nicht verfügbar“) künftig einen Massendownload ermöglichen.
