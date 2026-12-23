---
id: dwd-2026-stundenwind-thueringen
titel: Stündliche Stationsmessungen Wind (FF, historisch) von neun Thüringer Stationen
autoren: Deutscher Wetterdienst (DWD), Climate Data Center
jahr: 2026
art: statistik
herausgeber: Deutscher Wetterdienst, Offenbach (CDC-OpenData, observations_germany/climate/hourly/wind/historical; Stationen 198, 1270, 1612, 2925, 3231, 3513, 4464, 4501, 7368)
url: https://opendata.dwd.de/climate_environment/CDC/observations_germany/climate/hourly/wind/historical/
abgerufen: 2026-12-23
zugang: frei
lizenz: cc-by
uebernahme: woertlich-erlaubt
verlaesslichkeit: hoch
---

## Wofür die Quelle taugt

Windrichtung und Stundenmittel der Windgeschwindigkeit während der Stürme Kyrill (18./19.1.2007) und Friederike (18.1.2018) in Thüringen. Richtung in 10-Grad-Schritten.

## Kernaussagen (eigene Worte)

Mittlere Richtung der Stunden mit mindestens 75 % des höchsten Stundenmittels, gewichtet mit dem Quadrat der Geschwindigkeit (eigene Auswertung, `werkzeuge/kalibrierung/dwd_sturmwind.py`):

| Station (Höhe) | Kyrill: Richtung, höchstes Stundenmittel | Friederike | stärkste 0,1 % der Stunden 1991–2020 |
|---|---|---|---|
| Artern (164 m) | 255°, 18,9 m/s | 261°, 19,7 m/s | 262° |
| Gera-Leumnitz (311 m) | 262°, 18,5 | 266°, 20,6 | 251° |
| Eisenach (312 m) | – (Reihe ab 11/2007) | 259°, 15,8 | – |
| Erfurt-Weimar (317 m) | 247°, 21,6 | 259°, 22,5 | 245° |
| Leinefelde (356 m) | 241°, 16,8 | 259°, 14,7 | 221° |
| Meiningen (450 m) | 268°, 17,0 | 264°, 13,1 | 267° |
| Schleiz (501 m) | 274°, 22,7 | 266°, 17,1 | 267° |
| Neuhaus am Rennweg (845 m) | 255°, 15,3 | 247°, 12,4 | 246° |
| Schmücke (938 m) | 227°, 22,2 | 231°, 16,3 | 217° |
| **Mittel der Stationen** | **254° (Standardfehler 5)** | **257° (4)** | **247° (7)** |

- Kyrill hatte zwei Abschnitte: am Nachmittag Wind aus 220–240°, nach dem Durchzug der Kaltfront am Abend aus 260–290° bei kaum geringerer Stärke (Erfurt-Weimar: 21,6 m/s aus 230° um 15 Uhr, 18,6 m/s aus 270° um 23 Uhr UTC).
- Friederike war kürzer: drei bis zehn Sturmstunden, an den meisten Stationen Mittag bis Nachmittag aus 250–270°.
- Zählt man statt 75 % die Stunden ab 60 % oder ab 90 % des Höchstwerts, ergeben sich 251–252° (Kyrill) und 253–256° (Friederike).

## Grenzen

Stundenmittel, keine Böen. Kamm und Täler lenken den Wind ab: Die Schmücke liegt 25–30° südlicher als das Mittel. In der Reihe der Schmücke fehlen für Kyrill drei von 19 Stunden, darunter zwei im Höhepunkt; bei Artern und Gera je eine. Stationsverlegungen und Zeitbezug (früher MEZ, später UTC) sind für die Langzeitwerte nicht geprüft. Über Schäden sagt die Quelle nichts. Lizenz CC BY 4.0.
