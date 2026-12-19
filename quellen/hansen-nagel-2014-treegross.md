---
id: hansen-nagel-2014-treegross
titel: Waldwachstumskundliche Softwaresysteme auf Basis von TreeGrOSS – Anwendung und theoretische Grundlagen
autoren: Jan Hansen, Jürgen Nagel
jahr: 2014
art: bericht
herausgeber: Nordwestdeutsche Forstliche Versuchsanstalt (NW-FVA), Beiträge aus der NW-FVA Band 11, Universitätsverlag Göttingen; ISBN 978-3-86395-149-8
url: https://www.nw-fva.de/fileadmin/nwfva/publikationen/pdf/hansen_2014_waldwachstumskundliche.pdf
abgerufen: 2026-12-19
zugang: frei
lizenz: cc-by-nd
uebernahme: nur-zusammenfassung
verlaesslichkeit: hoch
---

## Wofür die Quelle taugt

Ausführlichste frei zugängliche Dokumentation des Einzelbaum-Wachstumsmodells BWINPro und der Programmbibliothek TreeGrOSS (Anwendungen ForestSimulator, WaldPlaner, WebBetriebsPlaner). Enthält im Anhang die vollständigen baumartenweisen Modellgleichungen samt Koeffizienten für Nordwestdeutschland (Stand 2014, Programmversion 7.7). Lizenz des Buchs laut Titelei: Creative Commons Attribution-NoDerivatives 4.0 International (CC BY-ND 4.0); deshalb hier nur Zusammenfassung, keine wörtliche Übernahme von Text. Modellgleichungen und Zahlenwerte sind Fakten, die mit Fundstelle genannt werden können. Seitenangaben nach gedruckter Seitenzahl.

## Kernaussagen (eigene Worte)

- Ertragstafeln werden nach Ansicht der Autoren den veränderten Standortbedingungen, dem wachsenden Anteil an Mischbeständen und strukturreichen Wäldern nicht mehr gerecht; rechnergestützte Entscheidungshilfen sollen diese Lücke füllen (S. 1–2). Simulatoren können anders als Ertragstafeln komplexe Strukturen, Mischungen und verschiedene Durchforstungs- und Erntestrategien abbilden (S. 5–6).
- Die Bibliothek TreeGrOSS steht nach Angabe der Autoren unter der General Public License (GPL); eine GPL-Version wird im Buch nicht genannt (S. 1–2, S. 130–131). Das Programmpaket enthält eine Datei "License.txt" mit der GPL-Lizenzvereinbarung (S. 13, Übersicht der Dateien und Verzeichnisse des ForestSimulators).
- BWINPro ist ein statistisches, positionsabhängiges Einzelbaummodell: Wachstum reduziert auf Durchmesser- und Höhenzuwachs, parametrisiert mit Versuchsflächendaten der NW-FVA; Einflussgrößen sind Alter, Kronenmantelfläche, Kronenkonkurrenzindex C66 und dessen Änderung durch Eingriffe; Mischungseffekte entstehen über den artspezifischen Standraumbedarf (Kronengröße als Paraboloid aus Höhe, Kronenansatz, Kronenbreite) (S. 131–132).
- Datenergänzung: fehlende Durchmesser über Weibull-Verteilung nach Nagel und Biging (1995), Gl. 1; Höhenkurven (Parabel, Prodan, Petterson, Korsun, logarithmisch) bei mindestens fünf gemessenen Höhen je Art, sonst Einheitshöhenkurve nach Sloboda, Gl. 2–7 (S. 136–137).
- Mortalität: dichtebedingt über eine maximale Grundfläche nach der erweiterten Competition-Density-Regel (Döbbeler 2004, Sterba 1981), Gl. 8–12; positionsabhängig wird iterativ der Baum mit der stärksten Überschreitung des kritischen Kronenschlussgrads (Gl. 13) entnommen, Einflusszone zweifache Kronenbreite; altersbedingt sinkt die Überlebenswahrscheinlichkeit nach Überschreiten eines artspezifischen Höchstalters (Gl. 14) (S. 138–141).
- Höhenzuwachs: potenzieller Höhenzuwachs aus Bonitätsfächern, individuell modifiziert; Höhenzuwachsmodelle erreichen selten Bestimmtheitsmaße über 0,4; der Höhenmessfehler bei Laubholz liegt nach NW-FVA-Erfahrung bis etwa 3 % und kann den 5-jährigen Zuwachs alter Buchen übersteigen (S. 141).
- Durchmesserzuwachs wird über den Grundflächenzuwachs aus Alter, Kronenmantelfläche, C66 und C66-Änderung geschätzt; Kronenansatz und Kronenbreite über statische Funktionen, der Kronenansatz kann nicht sinken (S. 142).
- Einwuchs: Verjüngung als Platzhalter mit fester Kronenbreite 2,52 m; Übergang zum Baum bei 7 cm BHD (Derbholzgrenze); Einwuchsmodell aus Betriebsinventurdaten der Niedersächsischen Landesforsten auf 500-m²-Rasterzellen mit Wahrscheinlichkeit (Gl. 15) und Anzahl (Gl. 16) abhängig von führender Baumart und C66-Klasse (Klassenbreite 0,2, Höchstwert 2,5) (S. 142–143; Koeffizienten Anhang 2, Tab. 49–50, S. 219; Artenwahl Tab. 51–57, S. 219–222).
- Modellgrenzen: Gültigkeit nur im Datenbereich der Parametrisierung, keine Extrapolation; Schadereignisse (Sturm, Nassschnee, Insekten) werden nicht abgebildet (S. 159).
- Anhang 1: Baumartenliste mit Parametrisierungsstand (Tab. 28, S. 193–195; voll parametrisiert u. a. Eiche, Buche, Fichte, Douglasie, Kiefer; Weißtanne nur teilweise, Einstellungen wie Fichte; Bergahorn, Esche weitgehend). Je Art Tabellen mit Funktionen für Durchmesserverteilung, Einheitshöhenkurve, Volumen, Kronenbreite, Kronenansatz, Bonität, potenziellen und individuellen Höhenzuwachs, Grundflächenzuwachs, Streuungen, maximale Grundfläche, Höchstalter, Zielstärke (Tab. 29–48, S. 195–218; Eiche Tab. 29, Buche Tab. 30, Fichte Tab. 31, Douglasie Tab. 32, Kiefer Tab. 33).
- Voreinstellungen Höchstalter / Zielstärke im Modell: Eiche 600 J. / 80 cm; Buche 300 / 60; Fichte 240 / 45; Douglasie 280 / 65; Kiefer 280 / 45; Bergahorn 280 / 60; Esche 300 / 60 (Tab. 29–37, S. 195–207).

## Grenzen

Stand 2014 (Version 7.7); spätere Programmversionen können andere Parameter enthalten. Parametrisierung für Nordwestdeutschland aus Versuchsflächen überwiegend gleichaltriger Bestände; für Weißtanne und viele Nebenbaumarten nur Ersatzparameter. Programmcode (GPL) ist nicht Gegenstand dieses Steckbriefs.
