---
id: jucker-2022-tallo-datenbank
titel: Tallo database (v1.0.0) – globale Datenbank zu Baumallometrie und Kronenarchitektur
autoren: Tommaso Jucker, Fabian Fischer, Jérôme Chave, David Coomes, John Caspersen u. a.
jahr: 2022
art: statistik
herausgeber: Zenodo, DOI 10.5281/zenodo.6637599; Beschreibung in Global Change Biology, DOI 10.1111/gcb.16302
url: https://doi.org/10.5281/zenodo.6637599
abgerufen: 2026-12-22
zugang: frei
lizenz: cc-by
uebernahme: woertlich-erlaubt
verlaesslichkeit: hoch
---

## Wofür die Quelle taugt

Frei lizenzierte Einzelbaumdaten mit BHD, Höhe und Kronenradius. Grundlage für eigene Kronenradius-BHD-Funktionen von Weißtanne und Bergahorn, für die keine freie Kronenbreitenfunktion gefunden wurde. Lizenz laut Zenodo-Eintrag „Creative Commons Attribution 4.0 International“ (cc-by-4.0); zitiert werden sollen der Artikel in Global Change Biology und der Datensatz.

## Kernaussagen (selbst geprüft)

- Laut Datensatzbeschreibung 498.838 georeferenzierte Bäume von 61.856 Orten und 5.163 Arten mit Stammdurchmesser, Höhe und/oder Kronenradius (Zenodo-Beschreibung).
- Felder (Datei Tallo_metadata.csv): Art, Koordinaten, Stammdurchmesser in cm (mehrstämmige Bäume zusammengefasst als Wurzel der Quadratsumme), Höhe in m, Kronenradius in m, Kennzeichen für Höhen- und Kronenradius-Ausreißer, Kennung der Ursprungsquelle.
- Weißtanne: 1.070 Bäume, davon 1.010 mit gültigem Kronenradius und BHD ab 5 cm, aus sechs Ursprungsquellen (u. a. Karpaten, Trentino, Schweizer Sanasilva-Inventur, Pyrenäen, Zentraleuropa). Bergahorn: 689 Bäume, davon 668 auswertbar, gut zwei Drittel aus Jucker u. a. 2015 mit einer Teilstichprobe von 210 Bäumen aus dem Hainich (Thüringen), dazu Trentino, Mittelfranken und Wytham Woods (eigene Auszählung, Datei Tallo.csv und Tallo_references.csv).
- Eigene Auswertung siehe Eintrag `waldbau/wuchsdaten-bergahorn-weisstanne`.

## Grenzen

- Keine Kronenansatzhöhe, kein Alter, keine Konkurrenzangabe; die Messverfahren der Ursprungsquellen sind verschieden.
- Der Begleitartikel in Global Change Biology wurde nicht gelesen; Angaben zum Verfahren der Ausreißerkennzeichnung stammen nur aus den Metadaten.
- Die Lizenz der Sammlung gilt für den Datensatz; die Ursprungsdatensätze haben teils eigene Lizenzen.
