# Kalibrierung des Einzelbaummodells – Werkzeuge

Diese Skripte gehören zur Machbarkeitsprobe im Eintrag `wissen/waldbau/kalibrierdaten-einzelbaummodell.md`. Sie sind eine Probe, kein fertiges Modell. Rohdaten liegen nicht im Repository; jede Person lädt sie selbst von der öffentlichen Fundstelle.

## Daten beziehen

Quelle: Bundeswaldinventur des Thünen-Instituts, Web-API `https://ci.thuenen.de/rest/v1/`. Laut Downloadseite `https://bwi.info/Download/de/` stehen die gemessenen Rohdaten und die abgeleiteten Daten dort unter **CC BY-SA 4.0**. Wer die Daten oder daraus abgeleitete Tabellen weitergibt, muss das Thünen-Institut nennen und unter gleicher Lizenz weitergeben.

Die genauen Koordinaten der Trakte werden nicht veröffentlicht; ein Raumbezug ist nur über das INSPIRE-Gitter (1 km × 1 km) möglich. Die Lage der Probebäume relativ zum Trakteck (Azimut, Horizontalentfernung) ist dagegen enthalten.

```
python3 lade_bwi_api.py DATENORDNER 16 bwi2002 bwi2012 ci2017 bwi2022
```

`16` ist Thüringen (6 Hessen, 9 Bayern, 14 Sachsen, 15 Sachsen-Anhalt). Ein Land braucht einige Minuten und ergibt je Inventur eine Datei `plot_…csv` (Trakteck) und `tree_…csv` (Probebäume der Winkelzählprobe); für Thüringen mit allen vier Inventuren zusammen rund 23 MB.

## Auswerten

```
python3 bwi_zuwachs.py DATENORDNER --land 16 --tafeln ../../wissen/zahlen/ertragstafeln-wachstum.json --json ergebnis.json
```

Ausgabe: wiederholt gemessene Bäume je Baumartengruppe, Durchmesser- und Grundflächenzuwachs je BHD-Klasse, Anteile von Überleben, Nutzung, Absterben und sonstigem Ausfall, Einwuchs, Regression des Grundflächenzuwachses für Buche, Fichte, Kiefer und Eiche, Vergleich mit den NW-FVA-Ertragstafeln und Teilperioden 2012–2017–2022.

Beide Skripte brauchen nur die Python-Standardbibliothek (ab Python 3.8).

## Grenzen

- Probebäume werden über Trakt, Trakteck und Baumnummer verknüpft. Für 2002–2012 enthält die API keine Schicksalskennziffer für ausgefallene Bäume; Nutzung und Absterben lassen sich dort nicht trennen (Feld `abgang_ohne_kennung`).
- Konkurrenz (BAL, G) wird aus der Winkelzählprobe am Trakteck gerechnet. Waldränder werden nicht gespiegelt, Bäume außerhalb des Bestandes fehlen.
- Die Regression schätzt Standardfehler so, als wären alle Bäume unabhängig. Bäume am selben Trakteck sind es nicht; die wahren Unsicherheiten sind größer.
