---
id: usno-2026-astronomische-rechenformeln
titel: Astronomical Information Center – Approximate Solar Coordinates; Approximate Sidereal Time; Rise, Set, and Twilight Definitions; Zeiten für Sonne und Mond an einem Tag
autoren: U.S. Naval Observatory, Astronomical Applications Department
jahr: 2026
art: website
herausgeber: U.S. Naval Observatory, Washington, D.C.
url: https://aa.usno.navy.mil/faq/sun_approx
abgerufen: 2026-12-23
zugang: frei
lizenz: unbekannt
uebernahme: nur-zusammenfassung
verlaesslichkeit: hoch
---

## Wofür die Quelle taugt

Amtliche Rechenformeln für den Ort der Sonne, die Sternzeit und die Definitionen von Auf- und Untergang und Dämmerung. Dazu Prüfwerte: berechnete Zeiten für Sonne und Mond an einem beliebigen Ort. Grundlage der Uhrzeiten von Sonne und Mond im Geländemodul (`simulation/gelaende/himmel.js`).

## Kernaussagen (eigene Worte)

- Sonne: mittlere Anomalie, mittlere Länge und zwei Glieder der Mittelpunktsgleichung geben die ekliptikale Länge, daraus mit der Schiefe der Ekliptik Rektaszension und Deklination; Genauigkeit etwa eine Bogenminute in den zwei Jahrhunderten um 2000 (Seite „Approximate Solar Coordinates“, /faq/sun_approx).
- Sternzeit in Greenwich: 18,697375 h plus 24,065709824279 h je Tag seit dem 1. Januar 2000, 12 Uhr, modulo 24 h (Seite „Approximate Sidereal Time“, /faq/GAST).
- Auf- und Untergang der Sonne: Mittelpunkt geometrisch 50 Bogenminuten unter dem Horizont (34′ mittlere Brechung, 16′ Halbmesser). Bürgerliche Dämmerung bis 6°, nautische bis 12° unter dem Horizont. Mond: 34′ Brechung, sein Halbmesser und die Horizontalparallaxe (Seite „Rise, Set, and Twilight Definitions“, /faq/RST_defs).
- Prüfwerte Erfurt (50,98° N, 11,03° O), jeweils der 15. jedes Monats 2027, MEZ: zum Beispiel 15. Juni Aufgang 4:01, Untergang 20:32; 15. Dezember Aufgang 8:12, Untergang 16:09 (Dienst „Complete Sun and Moon Data for One Day“; auf Minuten gerundet).

## Grenzen

Ebener Horizont und mittlere Brechung; Berge, Wald und Wetterlage verschieben die sichtbaren Zeiten um Minuten. Die Seiten nennen keine Lizenz.

Ergänzung 23.12.2026: Jahrestafeln der bürgerlichen und nautischen Dämmerung 2027 für 50,98° N, 11,03° O (MEZ; Dienst „Table of Sunrise/Sunset, Moonrise/Moonset, or Twilight Times for an Entire Year“, /data/RS_OneYear). Der Nachbau in `simulation/gelaende/himmel.js` weicht an allen 365 Tagen höchstens 0,54 Minuten (bürgerlich) und 0,55 Minuten (nautisch) ab, also innerhalb der Rundung (eigener Vergleich).
