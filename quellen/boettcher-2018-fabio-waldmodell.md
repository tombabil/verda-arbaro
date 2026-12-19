---
id: boettcher-2018-fabio-waldmodell
titel: FABio-Waldmodell – Modellbeschreibung Version 0.54, Stand Nov. 2017
autoren: Hannes Böttcher, Klaus Hennenberg, Christian Winger
jahr: 2018
art: bericht
herausgeber: Öko-Institut e. V.
url: https://www.oeko.de/fileadmin/oekodoc/FABio-Wald-Modellbeschreibung.pdf
abgerufen: 2026-12-19
zugang: frei
lizenz: unbekannt
uebernahme: nur-zusammenfassung
verlaesslichkeit: mittel
---

## Wofür die Quelle taugt

Beschreibt ein abstandsunabhängiges Einzelbaummodell, das auf den deutschen Bundeswaldinventuren 2 und 3 parametrisiert ist (24 Baumartengruppen), mit Zuwachs-, Mortalitäts- und Einwuchsmodell. Im Bericht steht keine Lizenzangabe; deshalb hier nur Struktur und Variablen, keine Koeffizienten.

## Kernaussagen (eigene Worte)

- Bäume der BWI-Traktecken werden als Agenten fortgeschrieben; Konkurrenz wirkt nicht über Abstände, sondern über die Dichte des Bestandes; umgesetzt in AnyLogic mit Java (S. 5, 8–9).
- Grundflächen- und Höhenzuwachs je Baum als logarithmisches Modell nach dem Vorbild von Monserud und Sterba (1996): ln(Zuwachs) = Konstante + Größe (ln BHD, BHD², ln H, H²) + Konkurrenz (BAL, Bestandesgrundfläche, Stammzahl) + Standort (Bonität 0–100 aus dem Vorratszuwachs der Traktecke) (Gl. 1–8, S. 9–10); Koeffizienten je Artengruppe für zehn Jahre in Tab. B-2.
- Mortalität: logistische Zehnjahreswahrscheinlichkeit aus BAL, Bonität, Alter, BHD und Simpson-Diversität, umgerechnet auf ein Jahr (Gl. 9–11, S. 11–12; Tab. B-3); Sturm und Kalamitäten nicht enthalten.
- Einwuchs ab 7 cm BHD als Poisson-Zufallszahl; Erwartungswert sinkt linear mit der Stammzahl relativ zu einer Höchststammzahl; Artenwahl als Mittel aus globaler Wahrscheinlichkeit und Anteil der Art auf der Traktecke (Gl. 13–15, S. 12–13).

## Grenzen

Stand 2017; Bericht eines Forschungsinstituts ohne Begutachtung; keine Lizenzangabe. Neuere, klimasensitive Versionen (2.0, 2.4) sind in UBA-Berichten nur beschrieben.
