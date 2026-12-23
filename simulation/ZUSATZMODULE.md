# Zusatzmodule

Manche Rechenwege gibt es doppelt: einen eigenen und einen, der auf fremden, frei lizenzierten Modellen oder Daten beruht.
Der fremde Teil steht jeweils in einem eigenen Ordner mit Herkunft und Lizenztext und ist nur über eine feste
Schnittstelle erreichbar. In der Vorgabe sind alle Zusatzmodule aus; die Module rechnen dann genau wie ohne sie. Wird ein
Ordner entfernt, rechnet der eigene Weg weiter.

| Zusatzmodul | Ordner | Lizenz des fremden Teils | Klasse | Schalter | Rückfall | Ausbau bricht Spielstände |
|---|---|---|---|---|---|---|
| Schaftform, Rinde, Derbholz nach TapeS 0.14.1 (FVA Baden-Württemberg) | `wirtschaft/zusatz/schaftform-tapes/` | BSD-2-Clause | A | `schaftform` | eigene Potenzkurve (`wirtschaft/schaftform.js`), Formzahl des Kerns (`kern/modell.js`, `volumen`) | nein; Vorräte und Erlöse ändern sich beim Umschalten |
| Ernte- und Rückezeiten nach HeProMo 2.6.2 (WSL) | `wirtschaft/zusatz/erntezeit-hepromo/` | Apache-2.0 | A | `erntezeit` | Leistungszahlen der Wissensbasis (`wirtschaft/erntezeit.js`) | nein; reine Auskunft |
| Kalamitätsfaktoren aus woodValuationDE | `wirtschaft/zusatz/kalamitaet-woodvaluationde/` | MIT | A | `kalamitaet` | kein Zuschlag auf die Erntekosten von Schadholz | nein |

Klasse A: freizügige Lizenz, darf mit Lizenzvermerk im Projekt stehen.

## Einschalten

```js
import * as wirtschaft from './wirtschaft/index.js';
import * as kern from './kern/index.js';

const zahlen = wirtschaft.standardZahlen();
const zusatz = await wirtschaft.ladeZusatzmodule();              // alle vorhandenen; oder z. B. ['schaftform']
wirtschaft.aktiviereZusatzmodule({ zahlen, kern }, zusatz);      // einschalten
wirtschaft.aktiviereZusatzmodule({ zahlen, kern });              // alles aus
```

Das Schaftmodul wirkt an zwei Stellen: Es ersetzt das Volumen des Kerns (`kern.setzeVolumenmodell`) und die Schaftkurve
der Sortierung. `aktiviereZusatzmodule` setzt beide zusammen; der Kern merkt sich das Volumenmodell für alle Läufe des
Programms. Wer den Kern nicht übergibt, bekommt nur die andere Schaftkurve, verteilt auf das Volumen des Kerns.

## Regeln für neue Zusatzmodule

1. Eigener Ordner `<modul>/zusatz/<name>/` mit `HERKUNFT.md` (Name, Urheber, Adresse, Fassung, Lizenz mit vollem Text,
   Übernommenes, Änderungen, Zitierweise) und dem Lizenzkürzel des fremden Teils in den Dateiköpfen.
2. Nur über die Schnittstelle ansprechen; in der Vorgabe aus und ohne Wirkung.
3. Prüfungen: Prüfwerte des Originals, Vorgabe unverändert, Rückfall bei fehlendem Ordner.
4. Zeile in der Tafel oben.
