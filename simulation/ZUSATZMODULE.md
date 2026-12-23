# Zusatzmodule

Austauschbare Teile mit fremder Grundlage. Jedes liegt in `simulation/<modul>/zusatz/<name>/` mit `HERKUNFT.md`, hat einen Schalter und einen Rückfall. Vorgabe ist **aus**: Ohne Schalter rechnet das Spiel genau wie zuvor. Wird ein Ordner gelöscht, laufen alle Module weiter.

| Zusatz | Grundlage, Lizenz | Klasse | Schalter | Rückfall | Ausbau bricht Spielstände |
|---|---|---|---|---|---|
| `ereignisse/zusatz/tageswetter-dwd` | Tageswerte des Deutschen Wetterdienstes, verdichtete eigene Auswertung, CC BY 4.0 | A | Import von `zusatz/tageswetter-dwd/index.js`; für den Käfer zusätzlich `witterungMitTageswetter()` je Jahr | kein Tageswetter; Käfer aus der Sommertemperatur | nein |

Klasse A: MIT, BSD, Apache-2.0, ISC, zlib, CC0, CC BY, gemeinfrei (bei Inhalten auch CC BY-SA).

## Eigene Nachbauten veröffentlichter Gleichungen

Kein fremder Code, darum keine Zusatzmodule; Festwerte mit Quelle in den genannten Dateien.

| Teil | Grundlage | Festwerte |
|---|---|---|
| Buchdrucker-Phänologie (`ereignisse/phaenologie.js`) | PHENIPS, Baier u. a. 2007 | `ereignisse/formeln.json` |
| Feuerwetterindex (`ereignisse/brandwetter.js`) | Van Wagner und Pickett 1985 | `ereignisse/formeln.json`, Stufengrenzen `kalibrierung-wetter.json` |
| Verdunstung, Wasserbilanz (`ereignisse/wasserbilanz.js`) | FAO-56, Allen u. a. 1998 | `ereignisse/formeln.json` |
| Sonne und Mond (`gelaende/himmel.js`) | U.S. Naval Observatory; Schlyter | `gelaende/himmel.json` |
