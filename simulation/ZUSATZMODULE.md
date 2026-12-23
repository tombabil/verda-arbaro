# Zusatzmodule

Manche Rechenwege gibt es doppelt: einen eigenen und einen, der auf fremden, frei lizenzierten Modellen oder Daten beruht.
Der fremde Teil steht jeweils in einem eigenen Ordner `simulation/<modul>/zusatz/<name>/` mit `HERKUNFT.md` (Urheber,
Lizenz, Zitierweise) und ist nur über eine feste Schnittstelle erreichbar. In der Vorgabe sind alle Zusatzmodule aus; die
Module rechnen dann genau wie ohne sie. Wird ein Ordner entfernt, rechnet der eigene Weg weiter.

| Zusatzmodul | Inhalt und Grundlage | Lizenz der Vorlage | Klasse | Schalter (Vorgabe aus) | Rückfall | Ausbau bricht Spielstände |
|---|---|---|---|---|---|---|
| `wirtschaft/zusatz/schaftform-tapes` | Schaftform und Rinde nach TapeS 0.14.1 (FVA Baden-Württemberg) | BSD-2-Clause | A | `schaftform` | eigene Potenzkurve (`wirtschaft/schaftform.js`) | nein; Sorten und Erlöse ändern sich beim Umschalten, der Vorrat nicht |
| `wirtschaft/zusatz/erntezeit-hepromo` | Ernte- und Rückezeiten nach HeProMo 2.6.2 (WSL) | Apache-2.0 | A | `erntezeit` | Leistungszahlen der Wissensbasis (`wirtschaft/erntezeit.js`) | nein; reine Auskunft |
| `wirtschaft/zusatz/kalamitaet-woodvaluationde` | Kalamitätsfaktoren aus woodValuationDE | MIT | A | `kalamitaet` | kein Zuschlag auf die Erntekosten von Schadholz | nein |
| `ereignisse/zusatz/tageswetter-dwd` | Tageswetter aus Tageswerten des Deutschen Wetterdienstes, verdichtete eigene Auswertung | CC BY 4.0 | A | Import von `zusatz/tageswetter-dwd/index.js`; zusätzlich je Jahr `witterungMitTageswetter()` für den Käfer und `witterungMitBrandwetter()` für die Zahl der Brände | kein Tageswetter; Käfer aus der Sommertemperatur, Brände aus dem Hitze-Trocken-Index | nein |
| `wild/zusatz/rehbestand` | Rehwild in Altersklassen, Abschuss je Klasse, Luchs nach Dichte (Carpentier u. a. 2026, Melis u. a. 2013) | CC BY 4.0; Code eigen, AGPL-3.0 | A | `wildJahr(revier, { rehbestand: REHKLASSEN })`; Kitzüberleben im gemessenen Bereich nur mit `erzeugeParameter({}, { zuwachsfassung: 'gemessen' })` | Rehwild nach Geschlecht wie bisher; `revier.rehklassen` wird nicht mehr gelesen | nein |
| `wild/zusatz/wahrnehmung` | Bemerkt das Wild den Jäger: Sehen, Hören, Wittern mit Wind | keine fremde Vorlage im Code; AGPL-3.0 | A | Aufruf `wahrnehmung(…)` | Windfaktor in `aktAnsitzErfolg` | nein |
| `wild/zusatz/wilddichte-enetwild` | Unterschiede der Wilddichte je Landkreis und Landschaft (ENETWILD 2026) | CC BY 4.0 | A | `erzeugeRevier({ umland: umlandDichten(region) })` | landesübliche Dichte | nein, gespeicherte Umlanddichten gelten weiter |

Klasse A: freizügige Lizenz, darf mit Lizenzvermerk im Projekt stehen (MIT, BSD, Apache-2.0, ISC, zlib, CC0, CC BY,
gemeinfrei; bei Inhalten auch CC BY-SA).

## Einschalten: Wirtschaft

```js
import * as wirtschaft from './wirtschaft/index.js';
import * as kern from './kern/index.js';

const zahlen = wirtschaft.standardZahlen();
const zusatz = await wirtschaft.ladeZusatzmodule();              // alle vorhandenen; oder z. B. ['schaftform']
wirtschaft.aktiviereZusatzmodule({ zahlen, kern }, zusatz);      // einschalten
wirtschaft.aktiviereZusatzmodule({ zahlen, kern });              // alles aus
```

Das Schaftmodul ersetzt nur die Schaftkurve der Sortierung und verteilt das Volumen des Kerns auf den Stamm. Der Vorrat
bleibt gleich (bis 23.12.2026 ersetzte das Modul auch das Volumen im Kern). Wird der Kern übergeben, stellt
`aktiviereZusatzmodule` dort die eigene Volumenfunktion her, falls ein Vergleichslauf sie ersetzt hatte.

## Eigene Nachbauten veröffentlichter Gleichungen

Kein fremder Code, darum keine Zusatzmodule; Festwerte mit Quelle in den genannten Dateien.

| Teil | Grundlage | Festwerte |
|---|---|---|
| Derbholzvolumen (`kern/volumen.js`) | NW-FVA, TreeGrOSS-Modelleinstellungen Nordwestdeutschland, S. Sprauer und J. Nagel, 2019, CC BY 4.0 (Klasse A) | `kern/koeffizienten.json`, Block `volumen` |
| Buchdrucker-Phänologie (`ereignisse/phaenologie.js`) | PHENIPS, Baier u. a. 2007 | `ereignisse/formeln.json` |
| Feuerwetterindex (`ereignisse/brandwetter.js`) | Van Wagner und Pickett 1985 | `ereignisse/formeln.json`, Stufengrenzen `kalibrierung-wetter.json`, für das Bergland Kennzahlen `wbg-fwi-grenze-*-ost` |
| Verdunstung, Wasserbilanz (`ereignisse/wasserbilanz.js`) | FAO-56, Allen u. a. 1998 | `ereignisse/formeln.json` |
| Sonne und Mond (`gelaende/himmel.js`) | U.S. Naval Observatory; Schlyter | `gelaende/himmel.json` |

## Regeln für neue Zusatzmodule

1. Eigener Ordner `<modul>/zusatz/<name>/` mit `HERKUNFT.md` (Name, Urheber, Adresse, Fassung, Lizenz mit vollem Text,
   Übernommenes, Änderungen, Zitierweise) und dem Lizenzkürzel des fremden Teils in den Dateiköpfen.
2. Nur über die Schnittstelle ansprechen; in der Vorgabe aus und ohne Wirkung.
3. Prüfungen: Prüfwerte des Originals, Vorgabe unverändert, Rückfall bei fehlendem Ordner.
4. Zeile in der Tafel oben.
