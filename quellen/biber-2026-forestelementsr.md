---
id: biber-2026-forestelementsr
titel: "ForestElementsR: Data Structures and Functions for Working with Forest Data (R-Paket, Version 3.0.0, Referenzhandbuch)"
autoren: Peter Biber, Astor Toraño Caicoya, Torben Hilmers
jahr: 2026
art: website
herausgeber: CRAN (Comprehensive R Archive Network)
url: https://cran.r-project.org/package=ForestElementsR
abgerufen: 2026-12-19
zugang: frei
lizenz: unbekannt
uebernahme: nur-zusammenfassung
verlaesslichkeit: hoch
---

## Wofür die Quelle taugt

Beleg, welche Bausteine der Bundeswaldinventur und der TU München das bayerische Grundlagenpaket enthält und unter welcher Lizenz. Gelesen: DESCRIPTION und Referenzhandbuch (PDF) der Version 3.0.0 vom 29.6.2026.

## Kernaussagen (eigene Worte)

- Programmlizenz laut DESCRIPTION: „GPL (>= 3)“. Code daraus ist für Verda Arbaro tabu.
- Enthalten sind u. a. Ertragstafel-Objekte und Bonitierung, Einheitshöhenkurven nach Sloboda in der Fassung der dritten Bundeswaldinventur (`h_standard_gnfi3`, Eingang Baumart, BHD, Dg und Hg) und der Bayerischen Staatsforsten (`h_standard_bv`), Alters-Durchmesser- und Alters-Höhen-Wachstumsfunktionen der BWI 2012 (`d_age_gnfi3`, `h_age_gnfi3`, Umkehrfunktionen), eine Kronenansatzfunktion nach SILVA (`height_crown_base_silva`) und Bestandeszuwachsrechnung (Referenzhandbuch S. 6, 21, 60, 63, 68–71, 108).
- Als Quelle der BWI-Funktionen nennt das Handbuch Riedel u. a. (2017): „Die dritte Bundeswaldinventur (BWI 2012). Inventur- und Auswertungsmethoden“, Thünen-Institut für Waldökosysteme; als Quelle der Höhenkurvenform Sloboda, Gaffrey und Matsumura (1993), Allgemeine Forst- und Jagdzeitung 164, 225–228 (Referenzhandbuch S. 21–22, 70–71).
- Einzelbaum-Zuwachsfunktionen mit Konkurrenz (wie sie die LWF für FeNEU erwähnt) sind in Version 3.0.0 nicht dokumentiert; die BWI-Funktionen sind reine Alters-Wachstumsfunktionen.

## Grenzen

Das Handbuch nennt die Koeffizienten nicht; sie stecken im GPL-Code. Die Originalquelle Riedel u. a. (2017) wurde nicht gelesen (Bot-Schutz des Servers).
