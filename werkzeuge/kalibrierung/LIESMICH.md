# Kalibrierung des Einzelbaummodells – Werkzeuge

Diese Skripte gehören zur Machbarkeitsprobe im Eintrag `wissen/waldbau/kalibrierdaten-einzelbaummodell.md`. Sie sind eine Probe, kein fertiges Modell. Rohdaten liegen nicht im Repository; jede Person lädt sie selbst von der öffentlichen Fundstelle.

## Daten beziehen

Quelle: Bundeswaldinventur des Thünen-Instituts, Web-API `https://ci.thuenen.de/rest/v1/`. Laut Downloadseite `https://bwi.info/Download/de/` stehen die gemessenen Rohdaten und die abgeleiteten Daten dort unter **CC BY-SA 4.0**. Wer die Daten oder daraus abgeleitete Tabellen weitergibt, muss das Thünen-Institut nennen und unter gleicher Lizenz weitergeben.

Die genauen Koordinaten der Trakte werden nicht veröffentlicht; ein Raumbezug ist nur über das INSPIRE-Gitter (1 km × 1 km) möglich. Die Lage der Probebäume relativ zum Trakteck (Azimut, Horizontalentfernung) ist dagegen enthalten.

```
python3 lade_bwi_api.py DATENORDNER 16 bwi2002 bwi2012 ci2017 bwi2022
```

`16` ist Thüringen (3 Niedersachsen, 6 Hessen, 9 Bayern, 14 Sachsen, 15 Sachsen-Anhalt). Ein Land braucht einige Minuten und ergibt je Inventur eine Datei `plot_…csv` (Trakteck) und `tree_…csv` (Probebäume der Winkelzählprobe); für Thüringen mit allen vier Inventuren zusammen rund 23 MB.

## Auswerten

```
python3 bwi_zuwachs.py DATENORDNER --land 16 --tafeln ../../wissen/zahlen/ertragstafeln-wachstum.json --json ergebnis.json
```

Ausgabe: wiederholt gemessene Bäume je Baumartengruppe, Durchmesser- und Grundflächenzuwachs je BHD-Klasse, Anteile von Überleben, Nutzung, Absterben und sonstigem Ausfall, Einwuchs, Regression des Grundflächenzuwachses für Buche, Fichte, Kiefer und Eiche, Vergleich mit den NW-FVA-Ertragstafeln und Teilperioden 2012–2017–2022.

Beide Skripte brauchen nur die Python-Standardbibliothek (ab Python 3.8).

## Grenzen

- Probebäume werden über Trakt, Trakteck und Baumnummer verknüpft. Für 2002–2012 enthält die API keine Schicksalskennziffer für ausgefallene Bäume; Nutzung und Absterben lassen sich dort nicht trennen (Feld `abgang_ohne_kennung`).
- Bäume, die zwischen zwei Aufnahmen gestorben sind und noch stehen, behalten die Kennziffer 0 oder 1 und tragen nur `damage_dead` (Thüringen 2022: 277 Bäume, 2002: 22, 2012 und 2017 keine). `stand()` in `bwi_zuwachs.py` zählt sie als abgestorben; alle Skripte hier benutzen diese Funktion oder prüfen das Feld selbst. Bis 24.12.2026 galten sie in `bwi_zuwachs.py`, `bwi_schaeden.py`, `bwi_modellannahmen.py`, `bwi_tafelvergleich.py`, `bwi_verjuengung.py` und `kalibriere_kern.py` als lebend. `kalibriere_kern.py --ohne-frischtote` rechnet weiter so und erzeugt die gültigen Koeffizienten des Kerns (Prüfbericht des Kerns, Abschnitt 25).
- Konkurrenz (BAL, G) wird aus der Winkelzählprobe am Trakteck gerechnet. Waldränder werden nicht gespiegelt, Bäume außerhalb des Bestandes fehlen.
- Die Regression schätzt Standardfehler so, als wären alle Bäume unabhängig. Bäume am selben Trakteck sind es nicht; die wahren Unsicherheiten sind größer.

## Verjüngung und Verbiss (Wildkopplung)

```
python3 lade_bwi_verjuengung.py PLOTORDNER ZIELORDNER 16 bwi2012 bwi2022
python3 bwi_verjuengung.py PLOTORDNER ZIELORDNER --laender 16,6,9,14,15,3 --json verjuengung.json
```

Das erste Skript lädt für die Traktecken, die `lade_bwi_api.py` schon geholt hat, die Verjüngungsaufnahme (`inventory_archive.regeneration`: Baumart, Größenklasse 20–50 / 50–130 cm / über 130 cm bis 4,9 cm BHD / 5–6,9 cm BHD, Verbiss, Einzelschutz, Anzahl) die vom Thünen-Institut berechneten Pflanzen je ha (`derived.regeneration.trees_per_hectare`, immer mit 2 m Radius) und den aufgenommenen Radius der Probekreise für Pflanzen von 20–50 cm (`subplots_relative_position.radius`, 1 oder 2 m). Mit `--nur-probekreise` lädt es nur die Radien nach. Der Zaun steht an der Traktecke (`plot.fence_regeneration`). Nacheinander mit Pausen; Bayern braucht etwa 20 Minuten.

Das zweite wertet aus (nur Standardbibliothek, deterministisch; `--kreise ORDNER`, wenn die Radien woanders liegen, `--kreis-fest` für die alte Rechnung mit 2 m): Pflanzen je ha nach Art, Größenklasse, Grundfläche des Oberstands und Bestandestyp; Leittriebverbiss (2022: Schlüssel 1 oder 4; 2012: Schlüssel 1, mehrfacher Verbiss getrennt) nach Art und Klasse, ungezäunt, gezäunt und mit Einzelschutz, ungewichtet und mit der Fläche des Probekreises gewichtet (gültig ist die gewichtete Fassung, sie trifft die amtliche Tabelle); logistische Regression des Leittriebverbisses auf die Pflanzenzahl am Trakteck und den Anteil der Art (Standardfehler nach Traktecken geclustert). Grundgesamtheit: begehbarer Holzboden (`forest_status` 5, `accessibility` 1). Die verdichteten Werte stehen als `wi-bwi2022-*` in `wissen/zahlen/wildmodul.json`. Zwei Läufe ergeben eine byte-gleiche Datei. Lizenz der abgeleiteten Werte: CC BY-SA 4.0, Thünen-Institut.

## Koeffizienten des Simulationskerns

```
python3 kalibriere_kern.py DATENORDNER [--exploratorien ORDNER [--stand3 [--stand4 [--stand5 | --stand6]]]] [--ohne-frischtote] [--aus DATEI] [--datum JJJJ-MM-TT]
```

Ohne `--exploratorien` entsteht Stand 1. Seit 23.12.2026 trägt jeder Stand die Volumenfunktion der NW-FVA; gegenüber früheren Läufen ändern sich nur der Block `volumen`, die Prüfwerte und die Namensnennung. Mit dem Argument entsteht Stand 2, die Datei im Repository: Bonität aus mehreren Höhenmessbäumen mit Regressionskalibrierung, Sterbe- und Einwuchsauswertung der Biodiversitäts-Exploratorien, Diagnosen. `ORDNER` enthält die BExIS-Datensätze 31718, 21426, 31487, 22846, 23368 und 32375, entweder als heruntergeladene ZIP-Dateien oder entpackt (`BExIS_<Kennung>_*_data.csv` und `_metadata.txt`, auch in Unterordnern). Das Skript liest sie nur. Die Datensätze stehen unter CC BY 4.0; ihre Datenvereinbarung (Zitat der Datensätze, Dank) gilt auch für die abgeleiteten Werte. Bezug und Bedingungen: `quellen/schall-2025-exploratorien-waldinventuren.md`. Ein Lauf mit Stand 2 dauert etwa sechs Minuten.

Mit `--exploratorien ORDNER --stand3` entsteht Stand 3, die Datei im Repository (`stand3.py`, setzt auf Stand 2 auf; Stand 1 und 2 bleiben unverändert erzeugbar): Verjüngungsschicht in wirklichen Pflanzen je ha (Restlicht-Untergrenze, Höhenzuwachsfaktor über 3 m, Ansamung für Buchen-Dauerwald und BWI, Selbstausdünnung), Lichtkoeffizienten je Art, Wachstumsminderung unterdrückter Bäume, stetiges Dichtesterben, Alterssterben dicker Buchen, Höhenzuwachskorrektur aus BWI-Höhenpaaren (nicht aktiv). Etwa sieben Minuten.

Mit zusätzlich `--stand4` entsteht Stand 4, die Datei im Repository (`stand4.py`, setzt auf Stand 3 auf; ohne `--stand4` entsteht Stand 3 byte-gleich): Wachstumsminderung unterdrückter Bäume mit gemeinsamer Schwelle u0 auf der Skala der vollständigen Baumliste (Winkelzählprobe: `BAL/(G − Zählfaktor)`), u0 nach kreuzvalidierter Devianz, γ je Art neu geschätzt; Alterssterben dicker Buchen nur in ungenutzten Beständen, mit Prüftabelle gegen die Thüringer Buchen der BWI 2012–2022; Prüftabelle Dichtesterben nach G/Gmax; Prüftabellen reiner Buchen- und Kiefernbestände der BWI nach Bonität und Alter (N, G, Dq, Zuwachs gegen Stand 2/3/4 und Ertragstafel); eigene Licht-Höhenzuwachs-Beziehung der jungen Tanne aus `kk-hoehe-licht-tanne-*` (geht auch in die Ansamungskalibrierung von Stand 3 ein). Etwa sechs Minuten.

Mit zusätzlich `--stand5` entsteht Stand 5 (`stand5.py`, setzt auf Stand 4 auf; ohne `--stand5` entsteht Stand 4 byte-gleich). **Nicht die Datei im Repository:** Der Versuch ist verworfen (Prüfbericht des Kerns, Abschnitt 17), die Option bleibt nur zum Nachrechnen. Stand 5 rechnet das Bodenlicht der Verjüngungsschicht ohne Restlicht-Untergrenze (`L = max(0,5 %, 100·exp(−b·G))`, 0,5 % als feste numerische Sicherung) und kalibriert den Lichtkoeffizienten b der Buche (Tanne wie Buche) auf dem festen Raster 0,090–0,120 gemeinsam mit dem Höhenzuwachsfaktor über 3 m und der Ansamung buchendominierter Bestände (Poisson-Devianz an den Exploratorien), danach die BWI-Ansamung. Die Einwuchsmodelle von Stand 2 bleiben unverändert. Etwa neun Minuten.

Erzeugt `simulation/kern/koeffizienten.json` (oder `--aus`). Erwartet im Datenordner die Dateien von `lade_bwi_api.py` für Thüringen (`16`: bwi2002, bwi2012, ci2017, bwi2022). Liegen dort auch die Nachbarländer 3, 6, 9, 14 und 15 mit allen drei Bundeswaldinventuren, nutzt das Skript sie für Douglasie und Tanne, die in Thüringen zu selten sind; alle anderen Arten bleiben bei Thüringen. Die Wissensbasis (`wissen/zahlen/*.json`) liest das Skript aus dem Repository.

```
python3 lade_bwi_api.py DATENORDNER 6 bwi2002 bwi2012 bwi2022
```

lädt ein Nachbarland (nacheinander, mit Pausen; bitte keine parallelen Abrufe).

Was das Skript schätzt (Einzelheiten in `simulation/kern/README.md` und `simulation/kern/PRUEFBERICHT.md`):

1. Bonität H100 je Art und Trakteck über einen Oberhöhenfächer, angepasst an die NW-FVA-Ertragstafeln.
2. Grundflächenzuwachs je Art: Quasi-Poisson-Pseudo-Maximum-Likelihood (log-Verknüpfung), vier Modellformen, Auswahl über 10-fache Kreuzvalidierung nach Trakten, Standardfehler robust nach Trakt-Clustern, Fehler nach BHD- und BAL-Klassen, Rückvorhersage über die Perioden.
3. Höhenkurven je Art (Petterson-Form) mit Vergleich zur Höhenfunktion von Sharma (2019).
4. Grundsterblichkeit 2012–2022 (Absterben getrennt von Nutzung) mit dem Faktor, der die Kalamitätsjahre 2018–2022 über die Kohlenstoffinventur 2017 herausrechnet.
5. Einwuchs je Traktecke und Jahr in Abhängigkeit von Grundfläche und Licht, Artenmischung des Einwuchses, Ansamung der Verjüngungsschicht.
6. Volumen: Die Derbholzformzahlen der NW-FVA (TreeGrOSS, veröffentlichte Gleichungen, CC BY 4.0) werden übernommen, nicht geschätzt; dazu untere Höhengrenze, Vergleich mit den Tafeln am Mittelstamm und die Tafelformzahl (nur für die Tafelprüfungen des Kerns).
7. Nur Stand 2 (`exploratorien.py`): Verknüpfung der Einzelbäume über die Inventuren, Prüfung gegen die Flächenwerte, zusätzliches Konkurrenzsterben über dem BWI-Modell, Einwuchs je Fläche, Ansamung für buchendominierte Bestände, Vergleich BAL gegen Hegyi-Index; dazu im Hauptskript Varianzkomponenten der Bonität, Standortdiagnose (Instrument Wuchsbezirk, Alter, Neigung), BWI-Zuwachs gegen Tafel je Bonitäts- und Altersklasse und Höhenzuwachs der wiederholt gemessenen Bäume.

Zwei Läufe mit denselben Daten ergeben eine byte-gleiche Datei. Ein Lauf dauert einige Minuten.

Grenzen zusätzlich zu den oben genannten:

- Die Standardfehler des Skripts `kalibriere_kern.py` sind robust nach Trakten; die Hinweise oben zur Unabhängigkeit gelten nur für `bwi_zuwachs.py`.
- Das Skript nutzt die Schicksalskennziffern 0/1 (lebend), 2/3/12 (genutzt) und 4/5 (abgestorben, dazu frisch abgestorbene mit `damage_dead`); die übrigen bleiben zu Recht außen vor. Nach der Schlüsseltabelle `lookup_tree_status` sind 6, 8, 10 und 1111 keine Abgänge (Bedeutung im Steckbrief `thuenen-2026-bwi-rohdaten-api`).
- Die Datei steht unter CC BY-SA 4.0 (abgeleitet aus den BWI-Rohdaten) mit Nennung des Thünen-Instituts. Die Exploratorien-Teile (Stand 2) stehen für sich unter CC BY 4.0, mit Zitat der Datensätze und dem vorgegebenen Dank (`simulation/kern/README.md`).

## bwi_tafelvergleich.py: gemessener Zuwachs gegen Ertragstafel

```
python3 bwi_tafelvergleich.py DATENORDNER
```

Volumen- und Grundflächenzuwachs überlebender Bäume in annähernd reinen, gleichaltrigen Traktecken (2002–2012, 2012–2022) gegen die Ertragstafeln der NW-FVA, für Thüringen und als Gegenprobe für die Nachbarländer 3, 6, 14 und 15. Braucht numpy, die Dateien von `lade_bwi_api.py` und `simulation/kern/koeffizienten.json` (Volumenfunktion, Höhenkurve). Fester Startwert, wiederholbar. Grundlage der Kennzahlen `et-tafelverhaeltnis-bwi-v-th-*`; Ergebnisse unter CC BY-SA 4.0 mit Nennung des Thünen-Instituts.

## bwi_schaeden.py: Schadursache nach Baumart, Höhe und Relief

```
python3 bwi_schaeden.py DATENORDNER --json AUSGABE.json
```

Wertet die Nutzungsursache 2012–2022 je Traktecke aus (Sturm, Insekten oder Dürre) und das Schicksal der Probebäume. Rechnet Quoten je Klasse und logistische Modelle mit nach Trakten geschätzten Fehlern. Braucht nur numpy und die Dateien von `lade_bwi_api.py` für Thüringen und die Nachbarländer 3, 6, 9, 14 und 15. Grundlage der Kennzahlen `rs-bwi-*`; Ergebnisse unter CC BY-SA 4.0 mit Nennung des Thünen-Instituts.

## topex_verteilung.py: Horizontschutz gegen Wind

```
python3 topex_verteilung.py KACHEL.tif --json AUSGABE.json
```

Quantile des Luv-Topex aus einer Kachel des Copernicus-DEM GLO-30 (numpy, Pillow). Grundlage der Kennzahlen `rs-topex-luv-*`. Die Kachel liegt nicht im Repositorium.

## Sterberaten, Kohlenstoff, Streuung der Verjüngung

```
python3 bwi_sterben_kohlenstoff.py DATENORDNER VERJUENGUNGSORDNER KREISORDNER DERIVED_16_BWI2022.csv --json ergebnis.json
```

Rechnet Sterberaten 2012–2022 je Baumart, Durchmesser und Höhenstufe (frisch abgestorbene Bäume über `damage_dead` mitgezählt), Kohlenstoff in lebenden Bäumen je Hauptbaumart und Altersklasse (Thüringen 2022, Tabelle `derived_tmp.tree`), Quantile der Pflanzenzahlen nach Öffnung und den Anteil der Fichten auf lichten Punkten. Der Bootstrap braucht einige Minuten.

## bwi_modellannahmen.py: Nachrechnung zu Annahmen des Ereignismoduls

```
python3 bwi_modellannahmen.py DATENORDNER --json AUSGABE.json
```

Setzt auf `bwi_schaeden.py` auf (gleiche Daten, gleiche Modelle): Höhenfunktion des Sturms, Sturm nach Entnahme, abgestorbene Buchen nach Hangneigung und nach Entnahme, Fichte nach Höhenstufen in Thüringen. Dauert knapp zwei Minuten. Grundlage der Kennzahlen `rs-bwi-*-entnahme-*`, `rs-bwi-sturm-fichte-hoehenfunktion-exponent` und `rs-bwi-buche-neigung-*`; Ergebnisse unter CC BY-SA 4.0 mit Nennung des Thünen-Instituts.

## dwd_sturmwind.py: Windrichtung von Kyrill und Friederike

```
python3 dwd_sturmwind.py ORDNER --json AUSGABE.json
```

Erwartet die entpackten Dateien `produkt_ff_stunde_*.txt` der neun Thüringer Stationen aus `quellen/dwd-2026-stundenwind-thueringen.md` (Deutscher Wetterdienst, CC BY 4.0). Braucht nur die Standardbibliothek. Grundlage der Kennzahlen `rs-sturm-*-windrichtung-th` und `rs-sturm-starkwind-richtung-th`.
