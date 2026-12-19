---
id: gdi-th-2026-boris-th-bodenrichtwerte
titel: BORIS-TH – Bodenrichtwerte Thüringen als WFS und WMS (Bodenrichtwertzonen aller Stichtage ab 31.12.2008) mit Metadaten
autoren: Gutachterausschüsse für Grundstückswerte in Thüringen; Thüringer Landesamt für Bodenmanagement und Geoinformation (TLBG); Dienst betrieben vom Kompetenzzentrum Geodateninfrastruktur Thüringen (GDI-Th)
jahr: 2026
art: statistik
herausgeber: Thüringer Ministerium für Digitales und Infrastruktur / GDI-Th (Geoproxy Thüringen); Metadaten im GDI-DE-Geodatenkatalog (WFS 09a8f6a6-da14-4f58-af67-ea904632c739, WMS a3fc8f44-cca7-40c2-aeec-0f67bcddb0ac, Metadatum geändert 09.10.2026)
url: https://www.geoproxy.geoportal-th.de/geoproxy/services/boris/boris_wfs?REQUEST=GetCapabilities&service=WFS
abgerufen: 2026-12-19
zugang: frei
lizenz: cc-by
uebernahme: woertlich-erlaubt
verlaesslichkeit: hoch
---

## Wofür die Quelle taugt

Amtliche Bodenrichtwerte (§ 196 BauGB) aller Thüringer Gutachterausschüsse als Geodaten, also Zonen mit Wert und Merkmalen des Bodenrichtwertgrundstücks. Für die Wissensbasis wichtig sind die Zonen mit der Art der Nutzung **„forstwirtschaftliche Fläche (F)“** (Entwicklungszustand „Fläche der Land- und Forstwirtschaft (LF)“). Die Daten erlauben eine vollständige landesweite Auswertung je Stichtag und Kreis und das Nachschlagen des Werts für ein konkretes Waldstück.

**Zugang (am 19.12.2026 geprüft):**

- WFS 2.0.0 / 1.1.0: `https://www.geoproxy.geoportal-th.de/geoproxy/services/boris/boris_wfs` – Objektarten `boris:bodenrichtwertzone` (Polygon plus Beschriftungspunkt), `bodenrichtwertzone_mbr` und `ap_pto_all_brw` (Beschriftung). Ausgabe GML 3.2 (auch JSON, aber in einer ungewöhnlichen, URL-kodierten Form), Standard-Bezugssystem EPSG:25832. Filter, Sortierung, Seitenabruf (`count`, `startIndex`) und Auswahl einzelner Attribute (`propertyName`) funktionieren.
- WMS 1.3.0: `https://www.geoproxy.geoportal-th.de/geoproxy/services/boris/boris_wms` – je Stichtag zwei Ebenen `BODENRICHTWERTZONE_JJJJMMTT` und `…_PTO` (Beschriftung), dazu `BODENRICHTWERTZONE_aktuell` mit dem jüngsten turnusmäßigen Stichtag.
- Kartenanwendung für Bürger: BORIS-TH im Thüringen-Viewer, `https://thueringenviewer.thueringen.de/thviewer3/boris.html` (Adresse aus dem Metadatensatz `101c69e7-b15e-47ff-b332-50eefe03c54b`; die alte Adresse `…/thviewer/boris.html` leitet dorthin weiter).
- Die Seiten von geoportal-th.de und tlbg.thueringen.de lieferten automatisierten Abrufen eine Captcha-Seite; sie wurden nicht gelesen. Ob es zusätzlich Shape-Downloads je Stichtag gibt (so der Bericht 2020, S. 7-1), wurde deshalb nicht geprüft.

**Lizenz:** In den Fees-Angaben beider Dienste und im ISO-Metadatensatz des WFS: Creative Commons BY 4.0, Namensnennung „© GDI-Th“; keine Zugriffsbeschränkungen. Quellenvermerk für Übernahmen: „Bodenrichtwerte Thüringen (BORIS-TH), © GDI-Th, CC BY 4.0“.

## Kernaussagen (eigene Worte)

- **Inhalt** (Abstract der Metadaten und Capabilities): alle ab dem Stichtag 31.12.2008 veröffentlichten Bodenrichtwerte für Bauflächen, sonstige Flächen und land- und forstwirtschaftliche Flächen; Datenmodell nach dem AdV-Bodenrichtwertmodell BRM 3.0.1.
- **Zonengrundlage** (Metadatensatz „Bodenrichtwert-Basiskarte Gemarkungsübersicht zum Stichtag“, 992cc2ba-4971-4207-8e2a-6edfe3fc9542): Für land- und forstwirtschaftliche Flächen werden die Zonen auf einer aus ALKIS abgeleiteten, zum Stichtag eingefrorenen Karte der Gemarkungsgrenzen abgegrenzt (Lageabweichung höchstens 0,5 m); sie ist kein amtlicher Flurstücksnachweis.
- **Forstliche Zonen im Dienst** (eigene Auswertung, Filter `NUTZUNGSART = F`, Abruf 19.12.2026): insgesamt 12.005 Zonen über zehn Stichtage: 31.12.2008 (519), 31.12.2010 (756), 31.12.2012 (756), 31.12.2014 (754), 31.12.2016 (754), 31.12.2018 (752), 31.12.2020 (1.638), 01.01.2022 (1.932), 01.01.2024 (2.072), 01.01.2026 (2.072). Alle sind „allgemeiner Bodenrichtwert“, Entwicklungszustand LF. Die übrigen Stichtags-Ebenen des WMS (z. B. 11.06.2025) enthalten keine forstlichen Zonen.
- **Attribute** der forstlichen Zonen: Wert (`BODENRICHTWERT`, EUR/m²), Bodenrichtwertnummer (über die Stichtage gleich), Stichtag, Gemarkung, Gemeinde mit achtstelligem Gemeindeschlüssel (aktueller Gebietsstand; Eisenach z. B. unter 16063105), zuständiger Gutachterausschuss mit Anschrift, teils Zonenname (z. B. Naturraum „Rhön“, „Thüringer Gebirge“). Das Feld `AUFWUCHS` ist in allen 12.005 forstlichen Zonen leer, ebenso Bodenart und Wegeerschließung. Eine Fläche des Richtwertgrundstücks (`FLAECHE`, meist 10.000–30.000 m²) ist nur bei älteren Stichtagen angegeben, 2026 bei keiner Zone.
- **Zuschnitt 2026** (eigene Auswertung): 2.018 der 2.042 betroffenen Gemarkungen bilden genau eine forstliche Zone; die Zonen umfassen die ganze Gemarkung, nicht nur deren Waldflächen. Summe der Zonenflächen rund 14.700 km², im Mittel rund 710 ha je Zone.

## Grenzen

- Die Daten sagen nicht ausdrücklich, ob der Wert mit oder ohne Aufwuchs gilt (Feld leer); siehe Eintrag `oekonomie/bodenrichtwerte-forst-thueringen.md`.
- Keine Erläuterungen zur Ableitung (Zahl der zugrunde liegenden Kauffälle, Umrechnungskoeffizienten); diese stehen in den Veröffentlichungen der Gutachterausschüsse, die wegen der Captcha-Sperre nicht gelesen werden konnten.
- Der Dienst ist eine Lesefassung; maßgeblich ist der Beschluss des örtlichen Gutachterausschusses. Werte können nachträglich berichtigt werden (Felder `KORREKTUR_*`, bei forstlichen Zonen leer).
