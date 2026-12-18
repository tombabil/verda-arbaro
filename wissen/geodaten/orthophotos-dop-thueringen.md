---
titel: Digitale Orthophotos (DOP) Thüringen
thema: geodaten-standort
status: belegt
stand: 2026-12-18
geltung: Freistaat Thüringen, Geobasisdaten des TLBG
quellen: [gdi-th-2026-metadaten-geobasisdaten, osm-forum-2026-lizenzwechsel-thueringen]
---

# Digitale Orthophotos (DOP) Thüringen

## Kurzfassung

Orthophotos sind Luftbilder, die so entzerrt sind, dass sie maßstabsgetreu wie eine Karte über andere Daten gelegt werden können. Thüringen stellt sie mit 20 cm Bodenauflösung (ein Bildpunkt = 20 × 20 cm) offen bereit; seit 2014 wird das Land alle zwei Jahre neu beflogen [gdi-th-2026-metadaten-geobasisdaten, Metadatum DOP 3940ce6d…].

## Grundlagen

- **Inhalt:** georeferenzierte, entzerrte Luftbilder in Farbe (RGB), Farb-Infrarot (CIR, zeigt Vitalität von Pflanzen) und Graustufen [gdi-th-2026-metadaten-geobasisdaten, WMS-Capabilities DOP, Ebenen th_dop, th_dop20cir, th_dop20pan].
- **Auflösung:** 0,20 m Bodenauflösung, Kachel 1 km × 1 km; im Kartendienst zusätzlich vergröberte Fassungen mit 2 m [gdi-th-2026-metadaten-geobasisdaten, Metadatum DOP und WMS-Ebenen th_dop200…].
- **Aktualität:** Befliegungen seit 1994, seit 2014 im Zwei-Jahres-Zyklus; historische Orthophotos sind als eigener Datensatz geführt [gdi-th-2026-metadaten-geobasisdaten, Metadatum DOP, Abschnitt Entstehung].
- **Format:** TIFF, 8 bit (Graustufen) bzw. 24 bit (Farbe) [gdi-th-2026-metadaten-geobasisdaten, Metadatum DOP].
- **Bezugsadresse:** `https://geoportal.thueringen.de/gdi-th/download-offene-geodaten/download-luftbilder-und-orthophotos`; Kartendienst `https://www.geoproxy.geoportal-th.de/geoproxy/services/DOP` [gdi-th-2026-metadaten-geobasisdaten, Verweise].
- **Lizenz (Wortlaut):** „Lizenz: Creative Commons BY 4.0 (https://creativecommons.org/licenses/by/4.0/deed.de) Namensnennung: "© GDI-Th"“ [gdi-th-2026-metadaten-geobasisdaten, Metadatum DOP].
- **Quellenvermerk:** „© GDI-Th“.

## Zahlen

| Größe | Wert | Beleg |
|---|---|---|
| Bodenauflösung | 0,20 m | [gdi-th-2026-metadaten-geobasisdaten, Metadatum DOP] |
| Kachelgröße | 1 km × 1 km | ebd. |
| Wiederholung | alle 2 Jahre (seit 2014) | ebd. |

## Streitpunkte

Der Wechsel von „Datenlizenz Deutschland – Namensnennung 2.0“ zu CC BY 4.0 wurde laut Forum am 14.09.2026 wirksam; ob frühere Zustimmungen (z. B. für OpenStreetMap) weitergelten, war dort offen [osm-forum-2026-lizenzwechsel-thueringen, Beiträge 2–5]. Keine amtliche Bestätigung des Datums gelesen. Die WMS-Capabilities des DOP-Dienstes nannten am 18.12.2026 bereits CC BY 4.0 [gdi-th-2026-metadaten-geobasisdaten, WMS-Capabilities DOP, Feld Fees].

## Bedeutung für Waldbesitzer

Mit zwei aufeinanderfolgenden Befliegungen lassen sich Schadflächen, Lücken und Verjüngung erkennen; ob das Farb-Infrarotbild Schwächung früher zeigt, ist hier nicht belegt.

## Bedeutung für die Simulation

- Als Hintergrundbild für Szenario-Karten und zur Prüfung, ob die simulierte Startbestockung zur Wirklichkeit passt.
- Für eine Simulation mit 10–25-m-Zellen ist 20 cm viel feiner als nötig; die 2-m-Fassung genügt als Kartenhintergrund.

## Offene Fragen

- Befliegungsjahr der aktuell verfügbaren Kacheln je Szenario-Gegend.
- Ob die Infrarot-Kanäle auch einzeln (4-Kanal-TIFF) herunterladbar sind.
