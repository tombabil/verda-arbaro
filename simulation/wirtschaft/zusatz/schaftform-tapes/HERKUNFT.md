# Herkunft: Schaftform nach TapeS

| | |
|---|---|
| Name | TapeS: Tree Taper Curves and Sorting Based on „TapeR“ (R-Paket) |
| Urheber | Christian Vonderach, Edgar Kublin, Gerald Kändler; Rechteinhaber Forstliche Versuchs- und Forschungsanstalt Baden-Württemberg (FVA) |
| Adresse | https://cran.r-project.org/package=TapeS, Quelltext https://gitlab.com/vochr/tapes |
| Fassung | 0.14.1 (CRAN, 28.07.2025) |
| Lizenz | BSD-2-Clause (DESCRIPTION: „BSD_2_clause + file LICENSE“; LICENSE: „YEAR: 2025, COPYRIGHT HOLDER: Forstliche Versuchs- und Forschungsanstalt Baden-Wuerttemberg“), am Original gelesen am 23.12.2026 |

**Übernommen** (`parameter.json`): Parameter der acht Schaftmodelle (Knoten, feste Effekte, Kovarianz der zufälligen
Effekte, Restvarianz), Rindengleichung je Baumart und Stammabschnitt, Artzuordnung – nur für die Arten des Spiels.

**Eigener Code** (`index.js`): Auswertung der Schaftkurve nach der Veröffentlichung Kublin, Breidenbach, Kändler (2013),
https://doi.org/10.1007/s10342-013-0715-0, mit B-Splines nach der Lehrbuchformel. Nachgebildet sind drei Rechenregeln von
TapeS: Stützdurchmesser bei 1 % der Höhe, wenn die Kurve am Stammfuß sonst nach oben dicker würde; Rinde nach
Stammabschnitt; Volumen aus 2-m-Abschnitten mit Varianzglied.

**Nicht übernommen**: Code des Pakets TapeR und des R-Pakets splines (GPL), auf die TapeS zurückgreift; Biomasse und
Sortierung von TapeS.

**Geändert**: Artennamen des Spiels statt Nummern; Esche (21) steht für übriges Hartlaubholz, Birke (26) für übriges
Weichlaubholz; Volumenraster (0,5 cm × 0,5 m) für den Simulationskern.

**Prüfwerte** (`pruefwerte.json`): mit dem Originalpaket gerechnet, Prüfung in `test/zusatz.test.js`.

**Zitierweise**: Vonderach C., Kublin E., Kändler G. (2025): TapeS: Tree Taper Curves and Sorting Based on 'TapeR'.
R-Paket, Version 0.14.1.

## Lizenztext (BSD-2-Clause)

```
Copyright (c) 2025, Forstliche Versuchs- und Forschungsanstalt Baden-Wuerttemberg

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are
met:

    Redistributions of source code must retain the above copyright
    notice, this list of conditions and the following disclaimer.

    Redistributions in binary form must reproduce the above copyright
    notice, this list of conditions and the following disclaimer in
    the documentation and/or other materials provided with the
    distribution.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS
"AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT
LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR
A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT
HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,
SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT
LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
(INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
```
