---
id: zell-2018-swissstandsim
titel: "SwissStandSim: A climate sensitive single tree stand simulator for Switzerland. Schlussbericht im Forschungsprogramm Wald und Klimawandel"
autoren: Jürgen Zell
jahr: 2018
art: bericht
herausgeber: Eidg. Forschungsanstalt für Wald, Schnee und Landschaft (WSL); ETH Research Collection, doi:10.3929/ethz-b-000311156
url: https://doi.org/10.3929/ethz-b-000311156
abgerufen: 2026-12-19
zugang: frei
lizenz: urheberrechtlich-geschuetzt
uebernahme: nur-zusammenfassung
verlaesslichkeit: hoch
---

## Wofür die Quelle taugt

Technischer Bericht zum klimasensitiven, abstandsunabhängigen Einzelbaumsimulator der Schweiz mit Daten der langfristigen Ertragsversuchsflächen; enthält im Anhang A.2 die Modellausgaben (Koeffizienten). Rechtehinweis der ETH Research Collection: „In Copyright - Non-Commercial Use Permitted“. Daher nur Zusammenfassung; Koeffizienten nicht übernehmen.

## Kernaussagen (eigene Worte)

- Datengrundlage: langfristige Versuchsflächen der Schweiz, 141 vollständig beschriebene Bestände für die Validierung, 385–1800 m ü. M., Flächen meist 0,25 ha (0,04–20 ha), Beobachtung 1902–2013, meist alle 5 Jahre aufgenommen; am meisten Daten für Fichte, Buche und Tanne (Summary, S. 1).
- Wachstum, Mortalität und Einwuchs wurden für elf Baumartengruppen getrennt geschätzt (Ahorn, anderes Laubholz langer und kurzer Lebensdauer, Buche, Douglasie, Eiche, Fichte, Kiefer, Lärche, sonstige Nadelbäume, Tanne; Tab. 2.4, S. 18). Statt Bonität gehen Klima- und Standortsgrößen direkt in die Modelle ein, deshalb müssen Temperatur, Niederschlag und Stickstoffeintrag vorab berechnet werden (S. 1).
- Ausgangspunkt waren die Modellformen von BWinPro (Hansen und Nagel 2014); die Neuparametrisierung mit Schweizer Daten überschätzte kleine und unterschätzte große Bäume wegen der Log-Transformation, eine Wurzeltransformation bewährte sich; Mortalität als einzelbaumweise logistische Regression, stochastisch simuliert; Wachstum und Mortalität erwiesen sich als klimasensitiv; wie BWinPro unabhängig von Baumpositionen (S. 1–2).
- Erklärende Variablengruppen im Grundflächenzuwachsmodell: Konkurrenz (BAL, relative BAL, kumulative Grundfläche, Kronenkonkurrenz), Größe/Alterung (Alter, Kronenmantelfläche u. a.), Standort (Stickstoffeintrag, Wasserspeicherung, Nährstoffe, Hangneigung, Exposition), Dichte (SDI, Grundfläche, Stammzahl), Durchforstung, Mischung (Laubholzanteil), Klima über Perioden (Temperatur, Niederschlag, Feuchte, Verhältnis aktueller zu potenzieller Verdunstung) und ein unerklärter Wachstumsanstieg nach 1940 (S. 27–28).
- Höhe wird über ein einfacheres Modell aus dem Durchmesser fortgeschrieben (S. 17). Durchforstungen werden auf Nieder- und Hochdurchforstung reduziert; Plenterung ist nicht abgebildet (S. 2).
- Die Mortalität erklärt nur etwa 30 % der Varianz; Sturmereignisse in den Daten sind nicht vorhersagbar; Validierung: gute Treffsicherheit der Mitteldurchmesser, besonders in Buchenbeständen, Probleme bei langen Fichtenläufen (S. 1–2).
- Umsetzung als Sammlung von R-Funktionen; ein öffentliches Programm oder eine Programmlizenz nennt der Bericht nicht.

## Grenzen

Datenbasis überwiegend gleichaltrige Versuchsflächen mit wenig Trockenstress; Schweizer Standorte. Die zugehörige deutschsprachige Veröffentlichung in der Schweizerischen Zeitschrift für Forstwesen (2020) wurde nicht gelesen.
