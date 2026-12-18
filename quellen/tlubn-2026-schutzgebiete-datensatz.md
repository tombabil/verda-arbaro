---
id: tlubn-2026-schutzgebiete-datensatz
titel: Schutzgebiete des Naturschutzes Thüringen (Open-Data-Download, GeoPackage) mit Metadatensätzen CAEC2D03-A2A6-11D5-9EA1-009027776ED8 und 980b3142-0198-4518-a7fe-1b3d6204b070
autoren: Thüringer Landesamt für Umwelt, Bergbau und Naturschutz (TLUBN)
jahr: 2026
art: amtlich
herausgeber: TLUBN über Geoproxy Thüringen (Datei schutzgebiete_naturschutz.zip, Stand der Ebenen bis 15.10.2026)
url: https://www.geoproxy.geoportal-th.de/download-service/opendata/umwelt/natur/schutzgebiete_naturschutz.zip
abgerufen: 2026-12-18
zugang: frei
lizenz: cc-by
uebernahme: woertlich-erlaubt
verlaesslichkeit: hoch
---

## Wofür die Quelle taugt

Amtlicher Geodatensatz der Schutzgebietsgrenzen nach Naturschutzrecht in Thüringen, heruntergeladen und selbst ausgewertet. Lizenz laut Metadatum: CC BY 4.0, Namensnennung „© GDI-Th“.

## Kernaussagen (eigene Worte)

- Inhalt laut Metadatum: Nationalpark Hainich, Biosphärenreservate mit Zonen, Naturparke, Naturschutzgebiete (NSG), Landschaftsschutzgebiete (LSG), FFH-Gebiete und -Objekte, EG-Vogelschutzgebiete (SPA), Schutzgebietszonen. Die Grenzen sind in der Regel **nicht amtlich**; amtlich sind nur die Grenzen der FFH- und Vogelschutzgebiete auf Grundlage der TK 25/2003. Maßstabszahl 25.000.
- Die Datei enthält ein GeoPackage (ETRS89/UTM 32) mit den Ebenen EU_Vogelschutzgebiet, FFH_Gebiet, FFH_Objekt, Nationales_Naturmonument, Nationalpark, Naturpark, Biosphaerenreservat, Biosphaerenreservatszone, Schutzgebietszone, Naturschutzgebiet, Landschaftsschutzgebiet. Letzte Änderung der Ebenen laut GeoPackage: FFH und SPA 10.01.2023, Naturpark 24.05.2023, Biosphärenreservat 17.02.2025, Schutzgebietszone 28.11.2025, NSG 30.09.2026, LSG 15.10.2026.
- Anzahl Objekte (eigene Zählung): 212 FFH-Gebiete, 44 Vogelschutzgebiete, 254 NSG, 54 LSG, 5 Naturparke, 2 Biosphärenreservate (Rhön, Thüringer Wald), 1 Nationalpark (Hainich), 1 Nationales Naturmonument (Grünes Band Thüringen, Gesetz vom 11.12.2018). Die Zahl 212 FFH-Gebiete steht auch im Metadatum „Natura2000 Lebensraum und Habitate“.
- Flächen (eigene planare Berechnung aus den Polygonen, Gauß-Flächenformel in UTM 32): FFH-Gebiete zusammen 161.376 ha, Vogelschutzgebiete 230.704 ha, Naturparke 432.447 ha (Thüringer Wald 206.764, Eichsfeld-Hainich-Werratal 85.717, Thüringer Schiefergebirge/Obere Saale 82.771, Kyffhäuser 30.543, Südharz 26.653), Nationalpark Hainich 7.512 ha. Einzelgebiete siehe Kennzahlen-Datei.
- Rechtsgrundlage je Gebiet steht im Attribut legalFoundationDocument (z. B. FFH: Kommissionsentscheidung 2008/25/EG und Thüringer Natura 2000-Erhaltungsziele-Verordnung vom 29.05.2008; Naturpark Thüringer Wald: Verordnung vom 27.06.2001, zuletzt geändert 19.01.2023; Biosphärenreservat Rhön: Verordnung vom 19.08.2024).

## Grenzen

Flächensummen von NSG, LSG und Biosphärenreservat konnten mit dem ersten Auswerteskript nicht berechnet werden (Geometrietyp MultiSurface). Bei der Prüfung 2026-12-18 mit einem zweiten Skript grob berechnet (Kreisbögen nur über ihre Stützpunkte genähert, daher nur Näherung): NSG zusammen etwa 45.700 ha, LSG etwa 385.200 ha, Biosphärenreservate Rhön etwa 48.800 ha und Thüringer Wald etwa 33.650 ha. Alle übrigen Zahlen dieses Steckbriefs (Objektzahlen, FFH-, SPA-, Naturpark- und Nationalparkflächen) wurden bei der Prüfung nachgerechnet und bestätigt. Gebiete überlappen sich (z. B. FFH und SPA), Summen über Kategorien dürfen nicht addiert werden. Die eigene Flächenberechnung ist planar; Abweichungen von amtlichen Flächenangaben im Promillebereich sind möglich (Nationalpark: 7.512 ha gerechnet gegenüber ca. 7.520 ha in § 2 ThürNPHG).
