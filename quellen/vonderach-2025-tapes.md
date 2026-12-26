---
id: vonderach-2025-tapes
titel: "TapeS: Tree Taper Curves and Sorting Based on TapeR (R-Paket, Version 0.14.1)"
autoren: Christian Vonderach, Edgar Kublin, Gerald Kändler
jahr: 2025
art: website
herausgeber: CRAN (Comprehensive R Archive Network); Rechteinhaber laut LICENSE-Datei Forstliche Versuchs- und Forschungsanstalt Baden-Württemberg
url: https://cran.r-project.org/package=TapeS
abgerufen: 2026-12-23
zugang: frei
lizenz: unbekannt
uebernahme: nur-zusammenfassung
verlaesslichkeit: hoch
---

## Wofür die Quelle taugt

Schaftkurven, Rindenstärke und Derbholzvolumen für die häufigen deutschen Baumarten; Nachfolger von BDAT. Gelesen wurden Paketbeschreibung, LICENSE-Datei, R-Quelltext und Paketdaten. Das Feld `lizenz` oben betrifft den Beschreibungstext; die Lizenz des Programms steht unten.

## Kernaussagen (eigene Worte)

- Das Paket liefert deutschlandweit angepasste Schaftkurven (TapeR-Modelle) für Fichte, Tanne, Douglasie, Kiefer, Lärche, Buche, Eiche und Roteiche; 36 Baumarten oder Gruppen werden diesen Modellen zugeordnet (DESCRIPTION, Feld Description).
- Eingang sind Baumart, ein oder mehrere Durchmesser in beliebiger Höhe und die Baumhöhe; Ausgang sind Durchmesser am Schaft, doppelte Rindenstärke, Höhe zu einem Durchmesser, Volumen von Schaftteilen, Sortimente und Biomasse, für Durchmesser und Volumen auch die Unsicherheit.
- Die Rindenstärke folgt je Baumart einer Gleichung mit getrennten Koeffizienten für den unteren, mittleren und oberen Stammabschnitt (Quelltext).
- Programmlizenz laut DESCRIPTION: „BSD_2_clause + file LICENSE“; LICENSE: „YEAR: 2025“, „COPYRIGHT HOLDER: Forstliche Versuchs- und Forschungsanstalt Baden-Wuerttemberg“. Das Paket ruft das Paket TapeR auf, das unter der GPL steht [kublin-2023-taper-cran].

## Grenzen

Die Güte der Anpassung (Zahl der Probestämme, Fehler je Baumart) ist im Paket nicht beschrieben. Der Fachartikel zum Verfahren (Kublin, Breidenbach, Kändler 2013, https://doi.org/10.1007/s10342-013-0715-0) beschreibt Daten und Fehler nur für Fichte [kublin-2013-schaftkurve-bspline] (gelesen 26.12.2026). Für die übrigen Baumarten bleibt die Güte offen.

## Ergänzung: Streuung (23.12.2026)

Eigene Rechnung aus der Restvarianz der Paketdaten: Nach Anpassung an den einzelnen Baum streuen die Durchmesser um die Schaftkurve mit rund 0,5 cm bei Fichte und Kiefer, 0,7 cm bei Tanne, 0,3 cm bei Buche und 0,4 cm bei Eiche. Das ist die Streuung im Anpassungsmaterial. Den Fehler des Volumens bei Bäumen, von denen nur BHD und Höhe bekannt sind, gibt sie nicht an.

## Ergänzung: Rindenanteil (23.12.2026)

Eigene Rechnung des Derbholzvolumens mit und ohne Rinde: Bei 30 cm Brusthöhendurchmesser macht die Rinde 11,1 % (Fichte), 13,5 % (Kiefer), 7,6 % (Buche), 20,6 % (Eiche) und 22,0 % (Lärche) aus; der Anteil sinkt mit dem Durchmesser. Kennzahlen `em-rindenanteil-derbholz-*`.
