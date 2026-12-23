# Herkunft: Kalamitätsfaktoren aus woodValuationDE

| | |
|---|---|
| Name | woodValuationDE: Wood Valuation Germany (R-Paket) |
| Urheber | Jasper M. Fuchs, Kai Husmann, Hilmar v. Bodelschwingh, Roman Koster, Kai Staupendahl, Armin Offer, Bernhard Möhring, Carola Paul; Rechteinhaber laut LICENSE Jasper M. Fuchs |
| Adresse | https://github.com/Forest-Economics-Goettingen/woodValuationDE |
| Fassung | 1.0.2-999, Stand 3a5c02063d07df17b05f74122c1e43db94a60cbb vom 24.07.2024 |
| Lizenz | MIT (DESCRIPTION: „MIT + file LICENSE“; LICENSE: „YEAR: 2024, COPYRIGHT HOLDER: Jasper M. Fuchs“), am Original gelesen am 23.12.2026 |

**Übernommen** (`faktoren.json`): die Tafel der Faktoren auf Holzerlös und Erntekosten bei Kalamitäten
(`calamity.factors` in `data-raw/paramsWoodValue.R`) mit ihren Quellenangaben. Kein Programmcode, keine Erlös-, Kosten-
und Sortimentsfunktionen.

**Geändert**: Reihenfolge und Bezeichnung der Spalten; Zuordnung von Ursache und Ausmaß des Spiels zu den Fällen des
Pakets (`index.js`, eigen). Fehlende Werte bleiben leer.

**Quellen der Faktoren**: Dieter 2001 (https://doi.org/10.1016/S1389-9341(01)00045-4); Möllmann und Möhring 2017
(https://doi.org/10.1007/s13595-017-0670-x, Tab. 2: Mittelwerte einer Befragung von 142 Forstleuten, am Original
nachgeprüft); Fuchs u. a. 2022a (https://doi.org/10.1093/forestry/cpab040); Fuchs u. a. 2022b
(https://doi.org/10.1016/j.forpol.2022.102738). Die Arbeiten von Dieter und Fuchs u. a. wurden nicht selbst gelesen; ihre
Werte stehen hier nach dem Paket.

**Zitierweise**: Fuchs J. M. u. a. (2024): woodValuationDE: Wood Valuation Germany. R-Paket, Version 1.0.2-999.

## Lizenztext (MIT)

```
Copyright (c) 2024 Jasper M. Fuchs

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
"Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
```
