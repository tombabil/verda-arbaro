---
id: kahl-2021-birdnet
titel: BirdNET: A deep learning solution for avian diversity monitoring (Ecological Informatics 61: 101236)
autoren: S. Kahl, C. M. Wood, M. Eibl, H. Klinck
jahr: 2021
art: fachartikel
herausgeber: Elsevier; doi 10.1016/j.ecoinf.2021.101236
url: https://doi.org/10.1016/j.ecoinf.2021.101236
abgerufen: 2026-12-21
zugang: frei
lizenz: cc-by
uebernahme: woertlich-erlaubt
verlaesslichkeit: hoch
---

Ganz gelesen.

## Wofür die Quelle taugt

Grundlagenartikel des Erkenners BirdNET: Artenumfang, Aufbau, Trainingsdaten und Güte des ersten veröffentlichten Modells. Bezugspunkt für die späteren Modelle 2.4 und 3.0 (siehe [birdnet-team-2026-birdnet-analyzer]).

## Methode

- Trainingsdaten aus Xeno-canto und der Macaulay Library: höchstens 500 Aufnahmen je Art, zusammen 226.078 Dateien; Arten mit weniger als 10 Aufnahmen gestrichen, so dass von 1.049 ausgewählten Arten 984 nordamerikanische und europäische Vogelarten blieben, dazu drei Klassen für andere Tiere, Menschen und Umgebungsgeräusch; zusammen über 3.978 h (Abschnitt 2.1).
- Spektrogramme aus 3-Sekunden-Abschnitten bei 48 kHz, Frequenzbereich 150 Hz–15 kHz; eine Vogel-Lautäußerung dauert im Mittel 1,94 s (Abschnitt 2.2).
- Residualnetz (Wide ResNet) mit 157 Schichten, davon 36 mit Gewichten, rund 27 Millionen Parametern (Abschnitt 2.4, Tab. 1).
- Prüfung an Einzelaufnahmen, an 286 h vollständig annotierter Daueraufnahmen aus dem Sapsucker Woods (Ithaca, USA) und an rund 33.670 h Livestream 2016–2019 im Vergleich mit eBird-Beobachtungen (Abschnitte 2.6, 3).

## Kernaussagen (eigene Worte)

- Einzelaufnahmen: mittlere Präzision (mAP) 0,791, klassenweise (cmAP) 0,694; Top-1-Treffer 0,777 (Abschnitt 3.1).
- Annotierte Daueraufnahmen: F0,5 = 0,414; in der ersten Stunde nach Sonnenaufgang trotz dichtem Morgenchor noch 0,395 (Abschnitt 3.2).
- Livestream gegen eBird über 121 Arten: mittlere Korrelation r = 0,251, für viele Zugvögel 0,5 und mehr; Standvögel, besonders Futterhausbesucher, deutlich schwächer, weil das Mikrofon nahe einem Futtergarten stand (Abschnitt 3.3, Diskussion).
- Auswertung 60-mal schneller als Echtzeit auf einem üblichen Arbeitsplatzrechner (Abschnitt 3.3).
- Einstellbar sind Empfindlichkeit, Überlappung der Abschnitte und Mindestkonfidenz (Abschnitt 2.6).
- Großes Repertoire allein schadet nicht (Nachtigall gut erkannt); schlecht schneiden Arten ab, die fremde Laute in ihren Gesang einbauen, etwa Star und Spottdrossel (Diskussion).

## Grenzen

Modellstand 2020/2021, Prüfdaten vor allem aus Nordamerika; die heutigen Modelle (2.4, 3.0) haben viel größeren Artenumfang und andere Gütewerte.
