# Verda Arbaro

Eine belegte Wissensbasis und eine Wirtschafts- und Ökosystemsimulation zu Wald, Dauerwald, Plenterwald und Rewilding in Deutschland.

„Verda Arbaro“ ist ein Arbeitsname (Esperanto: grüner Wald).

## Wo das Projekt liegt

Hauptadresse ist [codeberg.org/tombabil/verda-arbaro](https://codeberg.org/tombabil/verda-arbaro). Dort werden Fehler gemeldet und Beiträge besprochen. Das Repository bei GitHub ist ein Spiegel.

## Stand

Die Wissensbasis und sechs Simulationsmodule (Wachstum, Ereignisse, Wirtschaft, Betrieb, Wild, Gelände) liegen vor und werden laufend erweitert und geeicht. Die letzte vergebene Version ist 0.2.0 vom 25.12.2026 (zwei Eichrunden, Volumen nach TreeGrOSS); alles Spätere steht im Änderungsprotokoll unter „Unveröffentlicht“. Der Fahrplan steht in [docs/FAHRPLAN.md](docs/FAHRPLAN.md), die Änderungen in [CHANGELOG.md](CHANGELOG.md).

## Aufbau

- `wissen/` – die Wissensbasis: ein Eintrag pro Thema, jede Aussage mit Quelle. Regeln in [wissen/README.md](wissen/README.md).
- `quellen/` – ein Steckbrief pro Quelle mit Herkunft, Lizenz und Verlässlichkeit.
- `wissen/zahlen/` – alle Kennzahlen mit Quelle und Fundstelle. Sie speisen später die Simulation.
- `simulation/` – die Simulationsmodule mit Tests und Prüfberichten, dazu der gemeinsame Parametersatz. Tests je Modul: `node --test simulation/<modul>/test/`.
- `werkzeuge/` – Prüfwerkzeuge. `python3 werkzeuge/pruefe_wissen.py` prüft Form, Quellenbezug und Lizenzen.
- `docs/` – Fahrplan und Projektdokumente.

## Was die Wissensbasis ist und was nicht

Jeder Eintrag trägt einen Status: `belegt`, `umstritten`, `schaetzung` oder `offen`. Wo die Forschung uneins ist, stehen die Positionen nebeneinander.

Die Wissensbasis ist keine Rechtsberatung, keine Steuerberatung und kein forstliches Gutachten. Rechtseinträge tragen einen Stand; Gesetze, Förderprogramme und Preise ändern sich. Vor einer Kaufentscheidung oder einem Eingriff im Wald sind die zuständige Forstbehörde, ein Förster oder ein Gutachter zu fragen.

## Entstehung

Entwickelt mit KI-Unterstützung (Claude) unter Leitung und redaktioneller Verantwortung von Tom Bombadil.

## Lizenz

- Programmcode: [GNU Affero General Public License 3.0](LICENSES/AGPL-3.0-only.txt). Copyright (C) 2026 Tom Bombadil.
- Wissensbasis, Daten und Texte (`wissen/`, `quellen/`, `docs/`): [Creative Commons Namensnennung – Weitergabe unter gleichen Bedingungen 4.0](LICENSES/CC-BY-SA-4.0.txt). Namensnennung: „Verda Arbaro, Tom Bombadil“.
- Übernommene Inhalte Dritter behalten ihre eigene Lizenz. Sie ist im jeweiligen Quellen-Steckbrief genannt.

Wer den Code ohne die Pflichten der AGPL nutzen möchte, kann eine gesonderte Lizenz anfragen: tombabil@proton.me.

Beiträge von außen: siehe [CONTRIBUTING.md](CONTRIBUTING.md).
