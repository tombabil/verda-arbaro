---
id: biber-2024-care4cmodel
titel: care4cmodel – Carbon-Related Assessment of Silvicultural Concepts, R-Paket Version 1.0.3, Funktion survival_weibull (Dokumentation und Quelltext)
autoren: Peter Biber und Mitautoren
jahr: 2024
art: website
herausgeber: CRAN (Comprehensive R Archive Network)
url: https://search.r-project.org/CRAN/refmans/care4cmodel/html/survival_weibull.html
abgerufen: 2026-12-19
zugang: frei
lizenz: unbekannt
uebernahme: nur-zusammenfassung
verlaesslichkeit: mittel
---

## Wofür die Quelle taugt

Zweitquelle für die Weibull-Überlebensfunktion nach Staupendahl (2011) und für die Parameter, die Staupendahl und Zucchini (2011, Allgemeine Forst- und Jagdzeitung 182) aus Zeitreihen der rheinland-pfälzischen Waldzustandserhebung geschätzt haben. Das Original wurde nicht gelesen (kein freier Zugang gefunden).

## Kernaussagen (eigene Worte)

- Funktion: Überlebenswahrscheinlichkeit eines Bestandes bis zum Alter t: S(t) = S100^((t/100)^α), im Quelltext `exp((t / 100)^alpha * log(s_100))` (Datei R/risk_models.R).
- α < 1: hohes Risiko in der Jugend; α = 1: altersunabhängiges Risiko; 1 < α < 2: degressiv, α = 2 linear, α > 2 progressiv steigendes Risiko (Dokumentation, Argument alpha).
- Beispielparameter „nach Staupendahl und Zucchini (AFJZ 2011)“ (Dokumentation, Abschnitt Examples): Eiche α 2,75 / S100 0,971; Buche 1,76 / 0,967; Fichte 2,78 / 0,726; Douglasie 3,11 / 0,916; Kiefer 2,45 / 0,923.

## Grenzen

Zweitquelle; die Werte sind nicht am Original geprüft. Datengrundlage des Originals ist laut Titel die Waldzustandserhebung Rheinland-Pfalz (Zeitraum, Ausfallursachen und Geltungsbereich nicht selbst gelesen). Das Paket steht unter GPL (≥ 3); diese Lizenz ist in der Lizenzliste der Wissensbasis nicht vorgesehen, daher „unbekannt“.
