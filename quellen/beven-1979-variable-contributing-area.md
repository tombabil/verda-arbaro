---
id: beven-1979-variable-contributing-area
titel: A physically based, variable contributing area model of basin hydrology / Un modèle à base physique de zone d'appel variable de l'hydrologie du bassin versant
autoren: Keith J. Beven, Michael J. Kirkby
jahr: 1979
art: fachartikel
herausgeber: Hydrological Sciences Bulletin 24(1), S. 43–69; doi:10.1080/02626667909491834 (Taylor & Francis)
url: https://doi.org/10.1080/02626667909491834
abgerufen: 2026-12-21
zugang: bezahlschranke
lizenz: urheberrechtlich-geschuetzt
uebernahme: nur-zusammenfassung
verlaesslichkeit: hoch
---
Begutachteter Fachartikel, ganz gelesen (S. 43–69 einschließlich Tabelle 1 und Literatur). OpenAlex führt den Artikel beim Verlag als frei lesbar („bronze“); das wurde nicht gesondert geprüft.

## Wofür die Quelle taugt

Originalarbeit zum topographischen Feuchteindex ln(a/tan β) und zum Abflussmodell, das später TOPMODEL heißt. Grundlage für die Formel und ihre Annahmen im Eintrag `wissen/waldbau/standort-aus-dem-relief.md`.

## Kernaussagen (eigene Worte)

- **Gebietsmodell aus wenigen Speichern.** Je Teileinzugsgebiet: Interzeptions- und Muldenspeicher, oberflächennaher Infiltrationsspeicher, exponentieller Grundwasser-/Bodenwasserspeicher; dazu eine nichtlineare Gerinne-Laufzeit (S. 46–50, Abb. 1, Gl. 1–3, 11–12). Die Parameter sollen im Gelände messbar sein, nicht angepasst werden (S. 43–44).
- **Herleitung des Index.** Der hangabwärts gerichtete Abfluss je Breiteneinheit wird als Exponentialfunktion der lokalen Speicherung mal tan β angesetzt. Unter Fließgleichgewicht bei gleichmäßigem Niederschlag folgt die lokale Speicherung aus ln(a/tan β), mit a = entwässerte Fläche je Einheit Höhenlinienlänge und β = lokale Hangneigung. Gesättigt ist eine Stelle, wenn ln(a/tan β) einen gebietsweiten Schwellenwert überschreitet, der vom mittleren Speicherdefizit abhängt (S. 48, Gl. 4–8).
- **Gebietskonstante λ.** Der Flächenmittelwert von ln(a/tan β) ist eine reine Geländegröße. Zusammen mit dem Parameter m und dem mittleren Defizit bestimmt er die Größe der Sättigungsfläche (S. 48, Gl. 7–8). In fünf Teilgebieten des Crimple Beck lag λ zwischen 7,06 und 8,55, m zwischen 1,26 und 3,0 mm (S. 66, Tab. 1).
- **Berechnung.** Damals noch nicht aus einem Rastermodell, sondern aus Fließlinien und Höhenlinien (Elemente mit drei oder vier Eckpunkten), gestützt auf Karten, Luftbilder und Geländebegehung. Die Karte von ln(a/tan β) stimmte gut mit kartierten Sättigungsflächen überein (S. 51–52, Abb. 4–5).
- **Testgebiet.** Crimple Beck bei Harrogate (Nordengland), etwa 8 km², 115–250 m, rund 800 mm Niederschlag, Sandstein und Schiefer unter Geschiebelehm, überwiegend Grünland, 23 Teilgebiete (S. 50–51).
- **Ergebnis.** Ohne Kalibrierung brauchbare Abflussvorhersage, im Winter besser als im Sommer; die Verdunstung ist der schwache Teil (S. 59, 66–67). m war der empfindlichste Parameter (S. 60). Gemessene Infiltrationsraten waren so hoch (teils über 150 mm/h ohne Oberflächenabfluss), dass der Infiltrationsspeicher im Modell wirkungslos blieb (S. 56).
- **Geltungsbereich laut Autoren.** Humide gemäßigte Gebiete, mittelgroße Einzugsgebiete (etwa unter 500 km²) über wenig durchlässigem Untergrund (S. 44, 49).

## Grenzen

- Der Index setzt gleichmäßigen Niederschlag, gleiche Bodeneigenschaften und eine Grundwasseroberfläche parallel zur Geländeoberfläche voraus (S. 48). Auf verkarstetem oder klüftigem Kalk (Thüringer Muschelkalk) sind diese Annahmen verletzt; geprüft wurde dort nichts.
- Die λ-Werte gelten für von Hand abgeleitete Fließlinien in einem Grünlandgebiet und sind nicht mit TWI-Werten aus Rastermodellen vergleichbar; diese hängen stark von Algorithmus und Rasterweite ab (siehe `soerensen-2007-dem-resolution-twi`, `kopecky-2010-twi-vegetation`).
- Exposition und Verdunstung gehen nicht in den Index ein.
