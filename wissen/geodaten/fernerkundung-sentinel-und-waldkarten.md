---
titel: Satellitendaten für den Wald – Copernicus Sentinel-2, Baumartenkarte Deutschland, Waldzustandsmonitor
thema: geodaten-standort
status: belegt
stand: 2026-12-19
geltung: Europa bzw. Deutschland, anwendbar auf Thüringen
quellen: [esa-2026-sentinel-2-mission, ec-2026-sentinel-rechtshinweis, blickensdoerfer-2024-baumartenkarte, thuenen-2026-atlas-wartung, tum-2026-waldzustandsmonitor, thueringenforst-2026-forstliche-geodaten]
---

# Satellitendaten für den Wald

## Kurzfassung

Die Satelliten Sentinel-2 des europäischen Copernicus-Programms nehmen jeden Ort nominal alle fünf Tage auf (Angabe der ESA für den Äquator, zwei Satelliten), mit bis zu 10 m Auflösung; die Daten sind frei und dürfen bearbeitet und weitergegeben werden, wenn „Copernicus Sentinel data [Jahr]“ genannt wird [esa-2026-sentinel-2-mission, Abschnitt Mission; ec-2026-sentinel-rechtshinweis, S. 1–2]. Darauf beruhen die Thüringer Waldschadflächen und die bundesweite Baumartenkarte des Thünen-Instituts. Der Waldzustandsmonitor der TU München zeigt Vitalitätsabweichungen gröber (231 m) und ist nicht frei lizenziert.

## Grundlagen

**Copernicus Sentinel-2**
- Inhalt: Multispektralbilder mit 13 Kanälen vom sichtbaren Licht bis zum kurzwelligen Infrarot [esa-2026-sentinel-2-mission, Abschnitt Instrument].
- Auflösung: 10 m (4 Kanäle), 20 m (6), 60 m (3); Streifenbreite 290 km (ebd.).
- Aktualität: nominal alle 5 Tage mit zwei Satelliten (ein Satellit: 10 Tage); 2A seit 2015, 2B seit 2017, 2C seit 2024 (ersetzt 2A seit 21.01.2025 im Regelbetrieb); atmosphärenkorrigierte Produkte (Level-2A) seit 13.12.2018 systematisch und weltweit (ebd.).
- Format und Bezug: Kacheln über das Copernicus Data Space Ecosystem (Format im Rechtshinweis nicht genannt; nicht weiter geprüft).
- Lizenz (sinngemäß, englischer Wortlaut nicht übernommen): freier, vollständiger und offener Zugang; Vervielfältigung, Verbreitung, Bearbeitung erlaubt; Rechtsgrundlage Verordnungen (EU) 1159/2013 und 377/2014 [ec-2026-sentinel-rechtshinweis, S. 1].
- Quellenvermerk: „Copernicus Sentinel data [Jahr]“ bzw. bei bearbeiteten Daten „Contains modified Copernicus Sentinel data [Jahr]“ [ec-2026-sentinel-rechtshinweis, S. 1–2].

**Baumartenkarte Deutschland 2017/2018 (Thünen-Institut)**
- Inhalt: Hauptbaumart je 10-m-Pixel, aus Sentinel-1/-2-Zeitreihen der Jahre 2017 und 2018 mit Trainingsdaten der Bundeswaldinventur [blickensdoerfer-2024-baumartenkarte, Abstract; Abschn. 2.2–2.3].
- Genauigkeit: F1-Werte (Maß für Treffsicherheit) 72–97 % für die fünf häufigsten Arten in Reinbeständen; werden Mischbestände in die Prüfung einbezogen, 4–14 Prozentpunkte weniger (ebd., Abstract).
- Bezug: Daten laut Artikel „auf Anfrage“ (ebd., S. 13); der Thünen-Atlas, über den die Karte angezeigt wird, ist bis voraussichtlich Ende des ersten Quartals 2027 offline [thuenen-2026-atlas-wartung].
- Lizenz: Der Fachartikel ist CC BY; die Lizenz des Kartenprodukts konnte nicht bestätigt werden.

**Waldzustandsmonitor (TU München)**: NDVI-Abweichungen aus MODIS, 231 m, 8-Tage-Intervall; Vermerk „© 2019 Waldzustandsmonitor. All Rights Reserved“ [tum-2026-waldzustandsmonitor, Startseite]. Nur ansehen, nicht übernehmen.

## Zahlen

| Größe | Wert | Beleg |
|---|---|---|
| Sentinel-2 feinste Auflösung | 10 m | [esa-2026-sentinel-2-mission, Instrument] |
| Wiederkehr (2 Satelliten) | 5 Tage | ebd. |
| Baumartenkarte Auflösung | 10 m, Stand 2017/2018 | [blickensdoerfer-2024-baumartenkarte, Abschn. 2.2–2.3] |
| Waldzustandsmonitor Auflösung | 231 m | [tum-2026-waldzustandsmonitor, Startseite] |
| Waldschadfläche Thüringen 07/2019–03/2025 (Sentinel-Ableitung) | 150.139 ha (eigene Summe, Polygone überlappungsfrei; alle abgestorbenen oder geräumten Flächen, alle Baumarten, auch Einzelpixel; nicht gleich der amtlichen Kalamitätsfläche von etwa 127.000 ha, siehe `../widersprueche-aufgeloest.md`) | [thueringenforst-2026-forstliche-geodaten, WALDSCHAEDEN] |

## Streitpunkte

Die Baumartenkarte zeigt den Zustand 2017/2018, also vor dem großen Fichtensterben; für Thüringen ist sie bei Fichte inzwischen veraltet (eigene Folgerung aus Bezugsjahr und Schadflächen).

## Bedeutung für Waldbesitzer

Freie Satellitenbilder erlauben, Schäden im eigenen Wald selbst zu verfolgen; die amtliche Thüringer Schadflächenkarte nimmt diese Arbeit für die Jahre 2019–2025 ab.

## Bedeutung für die Simulation

- Sentinel-2: Vorlage für einen „Satellitenblick“ im Spiel; Auflösung 10 m passt gut zu einem Rasterspiel mit 10-m-Zellen.
- Baumartenkarte: wäre die beste Startverteilung der Baumarten; derzeit nicht frei beziehbar.
- Pflichtvermerk „Contains modified Copernicus Sentinel data [Jahr]“, wenn bearbeitete Bilder gezeigt werden.

## Offene Fragen

- Lizenz und Bezugsweg der Thünen-Baumartenkarte (OpenAgrar wegen Bot-Schutz nicht lesbar).
- Neuere Baumartenkarte des DLR (Daten 2022) nicht gelesen.
