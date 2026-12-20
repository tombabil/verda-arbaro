# Betriebsmodul

Ein Forstbetrieb über die Jahre. Das Modul verbindet die vier Simulationsmodule zu einem rechenbaren Betriebsjahr:

- **Kern** (`../kern/`): Bäume, Wachstum, Sterben, Verjüngung, Totholz, Eingriffsregeln.
- **Ereignisse** (`../ereignisse/`): Witterung, Sturm, Schneebruch, Buchdrucker, Dürre, Waldbrand, Eschentriebsterben.
- **Wild** (`../wild/`): Wilddichten, Verbiss, Schäle, Jagdjahr, Verbissgutachten.
- **Wirtschaft** (`../wirtschaft/`): Holzerlöse, Erntekosten, Kulturen, Schutz, Förderung, Fixkosten, Kasse, Vermögen.

Ohne Abhängigkeiten außer diesen Modulen, als ES-Modul in Node und im Browser lauffähig. Kein Bild, keine Bedienoberfläche. Jede Zufallsentscheidung läuft über die übergebene Zufallsfunktion; gleicher Startwert, gleiche Pläne, gleiches Ergebnis.

## Aufbau

| Datei | Inhalt |
|---|---|
| `index.js` | öffentliche Schnittstelle, `lauf()` über mehrere Jahre, Zeitreihenzeile |
| `betrieb.js` | `erzeugeBetrieb()`, `jahr()` (vier Jahreszeiten und Jahresende), Bilanzen |
| `erzeuger.js` | Startbestände aus Ertragstafeln (NW-FVA 2024) oder als Plenterwald (Thüringer Stammzahlkurve) |
| `kennzahlen.js` | Betriebsgrößen, Vorratswert (Stellvertreter), Kennzahlen je Ziel |
| `daten.js` | Zahlenzugriff: Wissensbasis, Parametersatz, eigene Spielannahmen |
| `annahmen.json` | Spielannahmen dieses Moduls (`sa-…`) mit Begründung |
| `szenarien/` | Szenarien als Daten (`*.json`) und ihre Auslegung (`index.js`) |
| `test/` | Prüfläufe (`node --test`) und `bericht.js` (Zeitreihen, Streuung, Laufzeit) |

## Zustand des Betriebs

`erzeugeBetrieb(def, zufall)` liefert:

- Stammdaten: `flaeche`, `stammdaten.wuchsgebiet` (Grundsteuer), Fixkostenangaben des Wirtschaftsmoduls (`betreuung`, `fbg`, `wbv`, `versicherung`, `zertifizierung`, `wegeunterhalt`), `startjahr`, `jahr` (zuletzt gerechnetes Jahr).
- `grad`: Schwierigkeitsgrad des Ereignismoduls (`lehrjahre`, `realistisch`, `klimakrise`); er bestimmt Witterung und Kalamitäten.
- `bestaende[]`: je Bestand `id`, Kern-`bestand` (mit `standort`: Höhenstufe, Bonität, Zuwachsniveau, Ansamung), `kontext` für das Ereignismodul (z. B. `randlage`; `kaeferDisposition` gibt die Befallsdisposition des Bestands vor, sonst zieht das Ereignismodul sie einmal, Prüfbericht 13.3), Schutz (Zaun mit Baujahr und Wartung, Einzelschutz je Art), Ereigniszustand des Bestands (Käfer-Vorjahr, Disposition, liegendes Sturmholz des Vorjahrs), letzter Eingriff (Jahr, entnommener Grundflächenanteil).
- `revier`: Wildrevier (Jagdrechtsform Eigenjagd ab 75 ha zusammenhängend, sonst Jagdgenossenschaft; Rotwildgebiet), mit Wilddichten.
- `region`: Regionalzustand des Ereignismoduls (Buchdrucker, Dürregedächtnis), am Spielbeginn nach der beobachteten Geschichte bis zum Vorjahr (`sa-region-start`).
- `kasse` (€).

Beschreibung der Szenariodaten: siehe `szenarien/wenige-hektar.json` (Ertragstafel-Start, Mischbestand) und `szenarien/kleine-eigenjagd.json` (Plenterwald-Start).

## Ein Jahr: `jahr(betrieb, plan, zufall)`

Verändert den Betrieb und gibt das Jahresprotokoll zurück. Reihenfolge (`sa-jahreszeiten`, Begründung dort):

1. **Winter.** Geplante Hiebe je Bestand (Regel des Kerns, auf Wunsch nur für bestimmte Arten, `sa-eingriff-artfilter`). Danach würfelt das Ereignismodul die Schäden des ganzen Jahres je Bestand (`bestandJahr`), mit dem Kontext des letzten Eingriffs (Auflichtung erhöht das Sturmrisiko). Sturm und Schneebruch wirken sofort.
2. **Frühjahr.** Pflanzung (die Pflanzen kommen in die Höhenklasse 0,5–1,3 m der Verjüngungsschicht, `sa-pflanzung-hoehenklasse`), Zaun bauen oder abbauen, Einzelschutz. Verbiss je Bestand aus der Frühjahrsdichte des Wildes, dem Äsungsangebot der Verjüngung und dem Schutz.
3. **Sommer.** Käfer, Dürre, Brand und Eschentriebsterben wirken. Danach der Jahresschritt des Kerns mit den Wildfaktoren je Art und Höhenklasse und, nur beim Zuwachsniveau 2002–2012, dem Dürre-Zuwachsfaktor. Schäle (Rotwild) markiert Bäume. Aufgearbeitetes Schadholz geht in den Verkauf.
4. **Herbst.** Verbissgutachten je Bestand; Jagdjahr des Wildmoduls (Zuwachs, Abschuss, Austausch). Bei Eigenjagd verkauft der Betrieb das Wildbret, sonst erhält er Jagdpacht.
5. **Jahresende.** Jahresabschluss des Wirtschaftsmoduls (Erlöse, Kosten, Förderung, Fixkosten, Kasse), Betriebsgrößen, Vorratswert, Kennzahlen je Ziel.

Witterung, Großereignisse und die Zufallsfolgen der Ereignisse und des Kerns kommen aus einer festen Zahl von Ziehungen je Jahr aus dem Hauptstrom. Darum erlebt derselbe Betrieb mit demselben Startwert unter jedem Plan dieselbe Witterung und dieselben Großstürme; Pläne lassen sich vergleichen.

### Plan

```js
{
  eingriffe:   [{ bestand, regel, optionen?, nurArten?, verfahren? }],   // regel: zielstaerkennutzung | hochdurchforstung | niederdurchforstung | plenterhieb | kahlhieb
  pflanzungen: [{ bestand, baumart, stueck | stueckJeHa (Zahl | { kennung }), flaeche?, wurzel?, foerderung? }],
  zaun:        [{ bestand, flaeche?, gewartet?, foerderung? }],
  zaunAbbau:   [{ bestand }],
  einzelschutz:[{ bestand, baumart, anteil, stueck, hoehe?, foerderung? }],
  massnahmen:  [...],               // weitere Maßnahmen des Wirtschaftsmoduls (z. B. kulturpflege)
  foerderantraege: [...],           // laufende Förderung (z. B. Hiebsruhe), Format des Wirtschaftsmoduls
  abschuss:    { reh, rot, … },     // Abschussvorgabe, nur bei Eigenjagd wirksam
  aufarbeitung: true | false | { <bestand>: bool },
}
```

`foerderung` folgt dem Wirtschaftsmodul (`antragVorBeginn`, `bedingungen`). Saat ist nicht vorgesehen (keine Grundlage für Keimung und Auflaufen in der Wissensbasis).

### Jahresprotokoll

- `bestaende[]`: je Bestand Anfang/Ende (Vorrat, Stammzahl, Totholz), Nutzung, Schäden (gesamt und je Ursache, davon aufgearbeitet), Mortalität des Kerns, Zuwachs, Einwuchs, **Volumen-, Stammzahl- und Totholzbilanz** mit Rest, Kennungen der entnommenen, gestorbenen, geschädigten, eingewachsenen und ganz verschwundenen Bäume, Wild (Äsungsangebot, Zaunwirksamkeit, neu geschälte Bäume, Verbiss der Mischbaumarten), gepflanzte Stückzahl, Ereignisse, Bodenlicht.
- Betriebssummen der drei Bilanzen, Schäden je Ursache.
- `kasse` (Anfang, Einnahmen, Ausgaben, Ende), Einnahmen und Ausgaben nach Gruppen, Hiebe (Verkaufsmenge, Erlös, Erntekosten), Förderung, Hinweise des Wirtschaftsmoduls.
- `jagd`: Jagdrecht, Strecke, Strecke je 100 ha, Wildbret, Dichten, Abschuss je Art.
- `verbiss`: Verbissprozent der Mischbaumarten (flächengewichtet) und je Bestand.
- `groessen`, `vorratswert`, `kennzahlen` (siehe unten).

Bilanzen (alle Mengen absolut, m³ bzw. Stämme des Betriebs):

- Volumen: `Ende = Anfang + Zuwachs + Einwuchs − Nutzung − Mortalität − Schäden`. Zuwachs ist der Zuwachs der Bäume, die das Jahr beginnen; Einwuchs das Volumen der neu eingewachsenen Bäume; Mortalität die Abgänge durch die Sterberegeln des Kerns; Schäden die Abgänge durch Ereignisse.
- Stammzahl: `Ende = Anfang + Einwuchs − entnommen − gestorben − Schaden`.
- Totholz: `Ende = Anfang + Schadholz, das liegen bleibt + Mortalität − Abbau`.
- Kasse: `Ende = Anfang + Einnahmen − Ausgaben` (Wirtschaftsmodul).

### Mehrere Jahre

```js
import { lauf } from './simulation/betrieb/index.js';
const r = lauf(def, (t, betrieb) => planDesJahres(t), { jahre: 30, startwert: 1 });
// r.protokolle (Jahresprotokolle), r.zeitreihe (je Jahr: Vorrat, Stammzahl, Anteile, Totholz, Kasse, Schäden, Verbiss …), r.start
```

Szenarien: `laufSzenario('wenige-hektar', 'fichtenumbau_zaun')` aus `szenarien/index.js`. Ein Plan im Szenario ist eine Liste von Aktionen mit den Jahren, in denen sie gelten (`[1, 8]` oder `{ ab, alle, bis }`).

## Kennzahlen je Ziel

| Ziel | Kennzahl | Berechnung |
|---|---|---|
| Naturschutz | Totholz (m³/ha) | Totholzvorrat des Kerns |
| | Altbäume (Stück/ha) | lebende Bäume ab BHD 80 cm (`sa-altbaum-schwelle`) |
| | Baumartenvielfalt | Shannon-Index der Grundflächenanteile, dazu Artenzahl (`sa-vielfalt-shannon`) |
| | Strukturvielfalt | Shannon-Index der Grundfläche je 5-cm-Durchmesserklasse |
| Vermögen | Kasse (€) | Kasse am Jahresende |
| | Vorratswert (€) | Abtriebswert des Wirtschaftsmoduls über Stellvertreter je Art und 2-cm-Klasse (`sa-vorratswert-stellvertreter`) |
| Jagd | Strecke | Stück im Jahr, je 100 ha, Wildbret (kg) |
| | Verbiss | Leittriebverbiss der Mischbaumarten (%), Ziel des Gutachtens erreicht ja/nein |

## Spielannahmen

Alle neuen Größen stehen mit Begründung in `annahmen.json`; das Wirtschaftsmodul liest sie über `erzeugeZahlen` (Kennungen `sa-…`). Kurz:

- `sa-jahreszeiten`: Reihenfolge der Jahreszeiten (siehe oben).
- `sa-spanne-mitte`: aus Spannen (z. B. Pflanzenzahl nach Anlage 8 der DO Waldbau) wird die Mitte genommen.
- `sa-schadholz-preisfaktor`: Schadholz wird mit dem Verhältnis der Erzeugerpreisindizes 2020 (Kalamitätsjahr) zu Preisjahr verkauft, Nadelholz nach Fichte B, Laubholz nach Buche B.
- `sa-aufarbeitung-anteil`: „Aufarbeitung ja“ heißt alle Schadhölzer, Sanierung und Sturmholzaufarbeitung im Ereignismodul vollständig; „nein“ heißt nichts davon.
- `sa-pflanzung-hoehenklasse`: Pflanzen kommen in die Höhenklasse 0,5–1,3 m.
- `sa-wild-winter`: Winterfaktor des Verbisses immer „normal“.
- `sa-wildbret-preise`, `sa-jagdpacht-genossenschaft`: Einnahmen aus der Jagd.
- `sa-altbaum-schwelle`, `sa-vielfalt-shannon`: Naturschutzkennzahlen.
- `sa-vorratswert-stellvertreter`: Vorratswert über Stellvertreter (Abweichung an den Startzuständen −0,16 % bzw. −0,13 %).
- `sa-region-start`: Regionalzustand aus der Geschichte bis zum Vorjahr.
- `sa-schaele-erloes`: geschälte Bäume verlieren beim Verkauf den Wertverlust des Wildmoduls.
- `sa-eingriff-artfilter`: Eingriffsregel auf einem Teil der Arten.
- `sa-zuwachsniveau-duerre`: Dürre-Zuwachsfaktor nur beim Zuwachsniveau 2002–2012.

Szenariovorgaben (Mischungsanteile, Eingriffsjahre und -stärken, Abteilungsgröße) sind Spielerentscheidungen und stehen im jeweiligen Szenario unter `erlaeuterung`.

## Grenzen

- Die Bestände sind voneinander unabhängig (keine Nachbarschaft, kein Käferflug zwischen Beständen außer über den Regionalzustand, keine Randwirkung außer über `kontext.randlage`).
- Die Ereignisse eines Jahres werden einmal im Winter gewürfelt, auf dem Bestand nach den Hieben; Sommerschäden treffen den Bestand vor dem Wachstum. Ein Baum geht in einem Jahr höchstens durch ein Ereignis oder die Sterberegel des Kerns ab, nicht durch beide.
- Verjüngung: Pflanzungen gehen in die Schicht des Kerns, deren Pflanzenzahlen ein wirksamer Parameter sind (Kern-README, Verjüngungsschicht). Viele Pflanzen verdünnen den Verbiss über das Äsungsangebot (Wildmodul) stark.
- Der Startzustand der Verjüngung ist das Gleichgewicht ohne Wild; im ersten Jahr setzt der Verbiss voll ein.
- Wirtschaft: Erlöse und Kosten nach Preisjahr des Wirtschaftsmoduls, ohne Preisentwicklung über die Spieljahre.
- Schwächen der Module wirken unverändert weiter (Prüfbericht dieses Moduls, Abschnitt Modulschwächen).
- Laufzeit: rund 0,3 s je Jahr für 5 ha, 0,4 s für 80 ha und 4,8 s für 1 000 ha (Prüfbericht, Abschnitt 5). Für große Betriebe ist ein schnellerer Pfad nötig.

## Ausführen

```
node --test simulation/betrieb/test/                  # Prüfläufe (rund 1,5 min)
node simulation/betrieb/test/bericht.js               # Zeitreihen, Streuung, Laufzeit (einige Minuten)
node simulation/betrieb/test/bericht.js --ergebnis ergebnis.json --gross
```

## Lizenz

Code: AGPL-3.0-only. `annahmen.json` und die Szenariodaten: CC BY-SA 4.0 wie die Wissensbasis.
