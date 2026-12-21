---
id: ailliot-2015-wettergeneratoren-ueberblick
titel: "Stochastic weather generators: an overview of weather type models"
autoren: Pierre Ailliot, Denis Allard, Valérie Monbet, Philippe Naveau
jahr: 2015
art: fachartikel
herausgeber: Journal de la Société Française de Statistique 156 (1), S. 101–113 (ISSN 2102-6238); frei als HAL-Dokument hal-02641587
url: https://hal.inrae.fr/hal-02641587v1/document
abgerufen: 2026-12-21
zugang: frei
lizenz: unbekannt
uebernahme: nur-zusammenfassung
verlaesslichkeit: hoch
---

## Wofür die Quelle taugt

Begutachteter Überblick über stochastische Tageswetter-Generatoren. Für Verda Arbaro dient er als Beleg für Aufbau und bekannte Schwächen des einfachen „kettenabhängigen“ Generators (Markow-Kette für nasse und trockene Tage, Gammaverteilung der Mengen, Temperatur abhängig vom Nass-/Trockenzustand).

## Kernaussagen (eigene Worte)

- Frühe Generatoren beschreiben das Auftreten von Niederschlag an einem Ort mit einer Markow-Kette aus zwei Zuständen (trocken, nass) und die Tagesmengen mit unabhängigen Exponential- oder Gammaverteilungen („chain dependent model“). Richardson (1981) ergänzte Tagesminimum, Tagesmaximum und Strahlung: nach Abzug des Jahresgangs werden die Abweichungen, getrennt nach nassen und trockenen Tagen, als autoregressiver Prozess erzeugt (S. 103).
- Eine Markow-Kette erster Ordnung erzeugt geometrisch verteilte Verweildauern; lange Hitze- und Trockenperioden werden damit nicht ausreichend wiedergegeben. Ketten zweiter oder dritter Ordnung verbessern die Anpassung, kosten aber Parameter (S. 105).
- Die Gammaverteilung ist für Tagesmengen nach wie vor verbreitet, hat aber oft einen zu leichten oberen Rand für Starkniederschläge; Mischungen oder verallgemeinerte Pareto-Verteilungen für Extreme werden als Alternativen genannt (S. 107).
- Wettertyp-Modelle (mehr als zwei Zustände, ggf. verborgen) und Kopplung an großräumige Größen verbessern die Wiedergabe der Schwankung zwischen den Jahren (S. 105).

## Grenzen

Überblick ohne eigene Zahlen für Mitteleuropa; Schwerpunkt auf Mehrstations- und Wettertyp-Modellen. Lizenz des HAL-Dokuments nicht angegeben (Urheberrechtsvermerk der Fachgesellschaften), daher nur Zusammenfassung. Originalarbeiten von Richardson (1981) und Wilks und Wilby (1999) nicht gelesen.
