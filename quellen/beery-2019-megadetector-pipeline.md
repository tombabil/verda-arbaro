---
id: beery-2019-megadetector-pipeline
titel: Efficient Pipeline for Camera Trap Image Review
autoren: Sara Beery, Dan Morris, Siyu Yang
jahr: 2019
art: fachartikel
herausgeber: arXiv:1907.06772 (Vorabveröffentlichung, Microsoft AI for Earth / Caltech)
url: https://arxiv.org/abs/1907.06772
abgerufen: 2026-12-21
zugang: frei
lizenz: urheberrechtlich-geschuetzt
uebernahme: nur-zusammenfassung
verlaesslichkeit: mittel
---

Volltext selbst gelesen (4 S.). arXiv-Standardlizenz (nicht-exklusive Verbreitungslizenz), daher urheberrechtlich geschützt. Nicht begutachtet.

## Wofür die Quelle taugt

Zitierpflichtige Ursprungsarbeit zu MegaDetector (Tier-/Mensch-/Fahrzeug-Detektor). Taugt für den Ansatz „erst Leerbilder herausfiltern, dann Arten bestimmen“ und für frühe Fallzahlen.

## Kernaussagen (eigene Worte)

- **Leerbilder (S. 1):** Etwa 70 % aller Kamerafallenbilder seien leer, wegen häufiger Fehlauslösungen.
- **Ansatz (S. 1–2):** Ein allgemeiner Detektor findet Tiere (ohne Artbestimmung) auch in fremden Regionen; projektspezifische Artklassifikatoren werden auf den ausgeschnittenen Tieren trainiert.
- **Fallbeispiel Idaho (S. 2):** 4,8 Mio. Bilder, Detektion auf 16 Rechnern mit je einer Grafikkarte in unter drei Tagen; etwa 80 % der Bilder (Schätzung des Projektträgers) mussten nicht mehr von Hand gesichtet werden. Mittlere Präzision (average precision) der Tiererkennung je Region 0,885–0,988.
- **Fehler (S. 2):** Äste und Steine wurden als Tiere erkannt; ein Nachbearbeitungsschritt gegen Erkennungen an gleicher Stelle über viele Bilder half.

## Grenzen

Kurzbeitrag ohne Begutachtung, Modellstand 2019 (vor MegaDetector v5 und v1000). Genauigkeit nur für ein nordamerikanisches Projekt.
