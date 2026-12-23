# Herkunft: Zusatzmodul „tageswetter-dwd“

- **Datenbasis:** Deutscher Wetterdienst (DWD), Climate Data Center: Tägliche Stationsbeobachtungen (Temperatur, Druck, Niederschlag, Sonnenscheindauer usw.) für Deutschland, Datensatz KL, Version v24.3 (historisch) und laufende Werte 2026
- **Adresse:** https://opendata.dwd.de/climate_environment/CDC/observations_germany/climate/daily/kl/
- **Lizenz:** Creative Commons Namensnennung 4.0 International (CC BY 4.0), https://creativecommons.org/licenses/by/4.0/legalcode.de; Nutzungsbedingungen: https://opendata.dwd.de/climate_environment/CDC/Nutzungsbedingungen_German.txt
- **Quellenvermerk (im Spiel und bei Weitergabe nennen):** „Datenbasis: Deutscher Wetterdienst, eigene Auswertung“
- **Klasse:** A (im öffentlichen Repository zulässig)

## Was übernommen ist

Keine Messwerte einzelner Tage, nur verdichtete eigene Auswertungen:

| Datei | Inhalt | Werkzeug |
|---|---|---|
| `parameter.json` | Monatsquantile, Jahresgang, Zusammenhänge der Größen und ihre Erhaltung von Tag zu Tag, 1991–2020, für vier Regionen: Becken (Artern, 164 m), Hügelland (Erfurt-Weimar, 317 m), Bergland (Schleiz, 501 m), Kammlage (Neuhaus am Rennweg, 845 m) | `werkzeug/baue_tageswetter.mjs` |
| `generationen.json` | Buchdrucker-Generationen und Befallsbeginn je Höhenstufe und Jahr 1995–2026 | `werkzeug/baue_generationen.mjs` |

Fehlende Tage sind in `generationen.json` aus einer Nachbarstation ergänzt (Zahl je Station in der Datei).

## Was geändert ist

Alle Zahlen sind durch Auswertung verändert; der DWD hat diese Auswertung weder geprüft noch gebilligt.

## Ausbau

Ordner löschen und den Import im Spiel entfernen. `tageswetter()` meldet dann einen Fehler, `tageswetterVerfuegbar()` gibt `false`, der Käfer rechnet wieder aus der Sommertemperatur (`test/tageswetter.test.js`, „Rückfall“).

## Zitierweise

DWD Climate Data Center (CDC): Historische tägliche Stationsbeobachtungen für Deutschland, Version v24.3, 2024. Eigene Auswertung Verda Arbaro.
