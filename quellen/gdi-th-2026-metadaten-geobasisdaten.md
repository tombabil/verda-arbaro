---
id: gdi-th-2026-metadaten-geobasisdaten
titel: Metadatensätze und Dienstebeschreibungen des TLBG zu Geobasisdaten Thüringens (DGM, DGM25, DOM, DOP, ALKIS, ATKIS Basis-DLM, INSPIRE Hydro)
autoren: Thüringer Landesamt für Bodenmanagement und Geoinformation (TLBG), Kompetenzzentrum GDI-Th
jahr: 2026
art: amtlich
herausgeber: GDI-DE Geodatenkatalog (CSW gdk.gdi-de.org) und Geoproxy Thüringen (WMS-Capabilities); Spiegelung bei GovData
url: https://gdk.gdi-de.org/gdi-de/srv/eng/csw?service=CSW&request=GetRecordById&version=2.0.2&outputSchema=http://www.isotc211.org/2005/gmd&elementSetName=full&id=14418d25-fcd7-4a3f-99a9-e3059a2772af
abgerufen: 2026-12-18
zugang: frei
lizenz: cc-by
uebernahme: woertlich-erlaubt
verlaesslichkeit: hoch
---

## Wofür die Quelle taugt

Amtliche ISO-19115-Metadaten des TLBG, abgerufen über die Katalogschnittstelle der GDI-DE, weil die Webseiten `geoportal.thueringen.de` und `tlbg.thueringen.de` am 18.12.2026 hinter einer Captcha-Sperre lagen und nicht gelesen werden konnten. Gelesene Datensatz-Kennungen: DGM 14418d25-fcd7-4a3f-99a9-e3059a2772af (Metadatum geändert 09.10.2026), DGM25 2ebce934-5b10-4741-aab9-81f094763f8e, DOM 3b5d8d9c-775d-4617-8dfe-71480d6472a6, DOP 3940ce6d-a2fc-44cf-9b30-916f999750ae, ALKIS 33c5e445-e8eb-426b-a174-d77284d76dc9, Basis-DLM 5e4d7bcc-4a54-4373-b593-c413fc557279 (geändert 03.11.2026), INSPIRE Hydro-Network 618c1a64-6b3c-49c9-bcc2-b971bdf23564. Zusätzlich die WMS-Capabilities `geoproxy.geoportal-th.de/geoproxy/services/DGM` und `.../DOP`.

## Kernaussagen (eigene Worte)

- **Lizenz** in allen gelesenen Datensätzen und in den Fees-Angaben der WMS-Dienste: Creative Commons BY 4.0, Namensnennung „© GDI-Th“; keine Zugriffsbeschränkungen.
- **DGM:** Relief als regelmäßiges oder unregelmäßiges Punktraster; verschiedene DGM je nach Höhengenauigkeit und Rasterweite; Erfassung per Airborne Laserscanning seit 1996; Format Koordinatentripel (Rechtswert, Hochwert, Höhe) im ASCII-Format; Bezugssystem ETRS89/UTM 32 (EPSG:25832); Pflege fortlaufend; Download-Verweis „Download Offene Geodaten – Höhendaten“ auf geoportal.thueringen.de. Der WMS zeigt Schummerungen aus DGM2 und DGM5. Die Rasterweite des DGM1 steht in diesem Metadatum nicht (Feld Auflösung: 2 m).
- **DOM:** Oberfläche mit Bewuchs und Bauwerken; DOM5 (5 m) erfasst 1996–2006, DOM2 (2 m) ab 2010; ASCII-Koordinatentripel.
- **DOP:** entzerrte, georeferenzierte Luftbilder, Bodenauflösung 0,20 m, Kachel 1 km × 1 km; Befliegung seit 1994, seit 2014 im Zwei-Jahres-Zyklus; Format TIFF (8 bzw. 24 bit); WMS-Ebenen Farbe, Grau und Infrarot (20 cm und 2 m).
- **ALKIS:** amtliches Liegenschaftskataster (Flurstücke, Gebäude, Bodenschätzung), Maßstabszahl 500; Download „Liegenschaftskataster (ohne Eigentümerangaben)“ als Shape und NAS; WFS (adv_alkis_v2_wfs) und WMS. Hinweis des Amtes: Grenzpunktkoordinaten stammen teils aus digitalisierten analogen Karten und haben unterschiedliche Genauigkeit; bei Grenzfragen ist ein öffentlich bestellter Vermessungsingenieur zuständig.
- **ATKIS Basis-DLM:** sechs Objektbereiche (Siedlung, Verkehr, Vegetation, Gewässer, Relief, Gebiete), rund 140 Objektarten; Maßstabszahl 10.000; Pflege vierteljährlich; Download als NAS und Shape; Entstehung: Basis-DLM/1 1986–1992, /2 1993–2003, /3 2004–Ende 2008.
- **Gewässer:** Das Gewässernetz wird u. a. als INSPIRE-Datensatz „Hydro – Network“ aus dem Basis-DLM abgeleitet (halbjährliche Ableitung), mit WMS, WFS und Atom-Feed.

## Prüfvermerk 2026-12-18

Alle Metadatensätze und die WMS-Capabilities DGM und DOP erneut abgerufen; Inhalte, Maßstabszahlen, Auflösungen, Pflegeintervalle (DGM/DOP „continual“, Basis-DLM „quarterly“, Hydro „biannually“) und der Lizenzwortlaut CC BY 4.0 „© GDI-Th“ bestätigt. Die WMS-Fees nennen inzwischen ebenfalls CC BY 4.0.

## Grenzen

Metadaten beschreiben die Daten, sie wurden nicht mit den Daten selbst abgeglichen (DGM, DOP, ALKIS und Basis-DLM wurden nicht heruntergeladen, weil die Downloadseiten hinter dem Captcha lagen). Kachelgrößen, Befliegungsjahre einzelner Kacheln und die genaue Rasterweite des offenen DGM1 sind darin nicht vollständig angegeben. Einzelne Metadaten verweisen noch auf alte Adressen (geoportal-th.de).
