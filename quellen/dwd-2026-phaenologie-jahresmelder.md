---
id: dwd-2026-phaenologie-jahresmelder
titel: Phänologische Beobachtungen der Jahresmelder, wildwachsende Pflanzen (historische Reihen bis 2024) mit Stations- und Phasenbeschreibung
autoren: Deutscher Wetterdienst (DWD), Climate Data Center
jahr: 2026
art: statistik
herausgeber: Deutscher Wetterdienst, Offenbach (CDC-OpenData, Verzeichnis observations_germany/phenology/annual_reporters/wild/historical; Hilfedateien PH_Beschreibung_Phase.txt und PH_Beschreibung_Phaenologie_Stationen_Jahresmelder.txt)
url: https://opendata.dwd.de/climate_environment/CDC/observations_germany/phenology/annual_reporters/wild/historical/
abgerufen: 2026-12-20
zugang: frei
lizenz: cc-by
uebernahme: woertlich-erlaubt
verlaesslichkeit: hoch
---

## Wofür die Quelle taugt

Rohdaten des phänologischen Beobachtungsnetzes des DWD: Für jede Station, jedes Jahr und jede Phase (z. B. Blattentfaltung, Blüte, herbstliche Blattverfärbung, Blattfall, erste reife Früchte) das Eintrittsdatum und den Tag im Jahr. Die Stationsliste nennt Höhe, Naturraum und Bundesland; damit lassen sich die Thüringer Stationen auswählen (381 Jahresmelder-Stationen mit Bundesland Thüringen, aktive und aufgelöste). Lizenz CC BY 4.0 (Nutzungsbedingungen des CDC, siehe Steckbrief `dwd-2026-cdc-opendata`).

Gelesen und ausgewertet wurden die Dateien „…_2024_hist.txt“ für Rotbuche, Stiel-Eiche, Hasel, Busch-Windröschen, Schneeglöckchen, Hänge-Birke, Eberesche, Fichte, Kiefer, Europäische Lärche, Sal-Weide, Spitz-Ahorn, Sommer-Linde, Schwarzer Holunder und Schlehe.

## Eigene Auswertung (Verfahren)

- Auswahl aller Beobachtungen von Stationen mit Bundesland Thüringen; je Jahr und Phase der Median über alle meldenden Stationen; daraus Mittelwerte der Jahresmediane für 1961–1990, 1991–2020 und 2011–2024 sowie ein linearer Trend der Jahresmediane in Tagen je Jahrzehnt (1961–2024; für Phasen, die erst seit 1991 beobachtet werden, 1991–2024).
- Für 1991–2020 zusätzlich Median und 10-/90-%-Quantil über alle Einzelmeldungen sowie Medianwerte nach Stationshöhe (unter 300 m, 300–500 m, ab 500 m) und eine lineare Höhenabhängigkeit (Tage je 100 m).
- Qualitätsbyte und Qualitätsniveau wurden nicht gefiltert; Stationswechsel verändern das Netz über die Zeit. Die Werte sind daher Größenordnungen für Thüringen, keine homogenisierten Reihen.

## Kernaussagen (eigene Auswertung, Thüringen)

- Hasel, Blüte: Mittel der Jahresmediane Tag 70 (1961–1990), Tag 51 (1991–2020), Tag 46 (2011–2024); Trend −5,7 Tage je Jahrzehnt.
- Schneeglöckchen, Blüte: Tag 68 / 54 / 48; Trend −4,4 Tage je Jahrzehnt. Busch-Windröschen, Blüte: Tag 100 / 93 / 91; −2,2 Tage je Jahrzehnt.
- Rotbuche, Blattentfaltung: Tag 126 / 117 / 115 (−2,2 Tage je Jahrzehnt); Stiel-Eiche, Blattentfaltung: Tag 133 / 123 / 121 (−2,6).
- Herbst: Rotbuche Blattverfärbung Tag 281 / 283 / 286 (+1,0); Blattfall (erst ab 1991 beobachtet) Tag 302 (1991–2020) und 305 (2011–2024), Trend 1991–2024 +3,2 Tage je Jahrzehnt; Stiel-Eiche Blattfall Tag 309 / 312, +3,1.
- Höhenabhängigkeit 1991–2020: Frühjahrsphasen verspäten sich um etwa 1,5 (Buchenaustrieb) bis 5,9 (Haselblüte) Tage je 100 m; Herbstverfärbung und Blattfall der Buche kommen in höheren Lagen etwa 1,5 Tage je 100 m früher.
- Die Rotbuchenblüte und die reifen Bucheckern wurden nur bis etwa 1990 beobachtet (keine Mastreihe aus diesem Netz).

## Grenzen

Beobachtungen ehrenamtlicher Melder an Einzelpflanzen, meist in Siedlungsnähe und nicht im geschlossenen Wald; Waldbestände können später austreiben. Keine Homogenisierung; das Netz ist seit den 1990er-Jahren deutlich ausgedünnt (z. B. Rotbuche Blattentfaltung 3.403 Thüringer Meldungen 1961–1990 gegenüber 710 in 2011–2024).

Ergänzung 21.12.2026: Zusätzlich ausgewertet nach derselben Methode: Esche (Blattentfaltung, Blüte), Schwarz-Erle (Blattentfaltung, Blüte), Kiefer (Blüte), Lärche (herbstliche Nadelverfärbung). Esche treibt 1991–2020 im Mittel am 7. Mai aus (Höhe +2,3 Tage je 100 m), Schwarz-Erle am 20. April. Bergahorn und Traubeneiche sind im Programm nicht enthalten; reife Bucheckern (Mittel 29.09.), Buchen- und Fichtenblüte nur bis 1981.
