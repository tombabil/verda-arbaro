---
id: wildlife-insights-2026-ki-modell
titel: About Wildlife Insights AI (mit Validierungstabelle) und Pricing
autoren: Wildlife Insights
jahr: 2026
art: website
herausgeber: Wildlife Insights (wildlifeinsights.org)
url: https://www.wildlifeinsights.org/about-wildlife-insights-ai
abgerufen: 2026-12-21
zugang: frei
lizenz: unbekannt
uebernahme: nur-zusammenfassung
verlaesslichkeit: niedrig
---

Gelesen am 21.12.2026: Seite „About Wildlife Insights AI“ (Rohtext der Validierungstabelle selbst geprüft) und Seite „Pricing“. Kein Datum, keine Modellversion, keine Lizenzangabe.

## Wofür die Quelle taugt

Selbstangaben der Cloud-Plattform zu ihrem Artmodell, mit Präzision und Recall je Art, darunter mitteleuropäische Arten. Taugt als Größenordnung, nicht als geprüfter Wert.

## Kernaussagen (eigene Worte)

- **Modell (Abschnitt „Wildlife Insights Artificial Intelligence Models“):** Mit TensorFlow trainiert; erkennt 1.295 Arten und 237 höhere Klassen; über 35 Mio. Trainingsbilder. Leerbilder werden nur bei hoher Sicherheit als leer eingestuft; unsichere Fälle erscheinen als „unknown“ und müssen von Hand geprüft werden.
- **Validierungstabelle (Präzision / Recall / Anteil „unknown“):** leer 0,9989 / 0,9344 / 0,0446; Wildschwein 0,9345 / 0,8408 / 0,0076 (736.010 Trainingsbilder); Rothirsch 0,8456 / 0,7635 / 0,0036; Reh 0,7089 / 0,8917 / 0,0004; Rotfuchs 0,9608 / 0,8541 / 0,0106; Dachs 0,8981 / 0,7249 / 0,0051; Wildkatze (2.525 Trainingsbilder, Anteil „unknown“ 0,0081), Damhirsch (71.445) und Eurasischer Luchs (556, Anteil „unknown“ 0,0031) ohne Präzisions-/Recall-Werte.
- **Trainingsdaten:** In der Tabelle der Datensatzanteile entfallen 18,75 Mio. Bilder bzw. 55,7 % auf „blank“.
- **Kosten (Pricing):** Kostenlos u. a. für akademische Einrichtungen, Citizen Scientists, Personen ohne Organisation; zahlungspflichtig sind Regierungsorganisationen und gewinnorientierte Unternehmen, Preis nach Organisationstyp, Gerätezahl, Datenvolumen und Lage, ohne Beträge auf der Seite.

## Grenzen

Werbende Selbstdarstellung ohne Datum, Versionsangabe und Prüfmethode; die Werte für Reh und Rothirsch liegen deutlich unter denen von DeepFaune (rigoudy-2023-deepfaune), was an anderen Testdaten liegen kann. Nicht als belegt verwenden.
