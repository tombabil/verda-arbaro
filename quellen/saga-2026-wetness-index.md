---
id: saga-2026-wetness-index
titel: SAGA GIS – Quelltext des Werkzeugs „SAGA Wetness Index“ (SAGA_Wetness_Index.cpp) und Werkzeugbeschreibungen ta_hydrology 15 und Cold Air Flow
autoren: Olaf Conrad u. a. (SAGA-Entwicklerteam)
jahr: 2026
art: website
herausgeber: SAGA GIS, Quelltext-Spiegel saga-gis/saga-gis auf GitHub (Hauptzweig) und Werkzeugdokumentation Version 9.3.1
url: https://github.com/saga-gis/saga-gis
abgerufen: 2026-12-20
zugang: frei
lizenz: unbekannt
uebernahme: nur-zusammenfassung
verlaesslichkeit: mittel
---

## Wofür die Quelle taugt

Die Originalarbeiten zum SAGA-Feuchteindex (Böhner u. a. 2002; Böhner & Selige 2006) waren nicht frei zugänglich. Der Quelltext zeigt, wie der Index tatsächlich gerechnet wird. Der Code steht unter der GNU GPL (Version 2 oder später); die Lizenz der Dokumentationsseiten ist nicht angegeben, deshalb hier „unbekannt“.

## Kernaussagen (eigene Worte)

- Einzugsfläche mit Mehrfach-Fließrichtungen (Freeman, Konvergenz 1,1).
- „Saugwirkung“: Für jede Zelle wird die Einzugsfläche angehoben, wenn ein Bruchteil der größten Nachbar-Einzugsfläche größer ist; der Bruchteil hängt über eine Exponentialform von der Neigung ab (je flacher, desto stärker). Die Iteration läuft, bis sich nichts mehr ändert. Ergebnis ist eine modifizierte Einzugsfläche; der Index ist ihr Logarithmus geteilt durch tan β. Voreinstellung: spezifische Einzugsfläche, Neigung als mittlere Einzugsgebietsneigung, Mindestneigung 0° plus 0,1° Versatz.
- Laut Dokumentation sagt der SAGA-Index in Talböden nahe Gerinnen höhere Feuchte voraus als der klassische TWI.
- Werkzeug „Cold Air Flow“ (Conrad & Dietrich): einfache Simulation des Kaltluftabflusses aus einem Geländemodell mit Produktionsrate (Voreinstellung 1 m/h) und Reibung; eine Formel nennt die Dokumentation nicht.

## Grenzen

Software, keine begutachtete Beschreibung. Die Formelwiedergabe beruht auf dem Quelltext und der Vorabfassung von Riihimäki u. a. (2021).
