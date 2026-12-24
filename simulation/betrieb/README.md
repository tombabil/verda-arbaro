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
| `betrieb.js` | `erzeugeBetrieb()`, `jahr()` (Abfolge der Phasen aus `phasen.js`), Hilfen |
| `phasen.js` | Betriebsjahr in Phasen für laufende Zeit: `beginneJahr` … `abschluss`, `beendeJahr`, `ereignistermine`, `vorschauRegion` |
| `erzeuger.js` | Startbestände aus Ertragstafeln (NW-FVA 2024) oder als Plenterwald (Thüringer Stammzahlkurve) |
| `kennzahlen.js` | Betriebsgrößen, Vorratswert (Stellvertreter), Kennzahlen je Ziel |
| `daten.js` | Zahlenzugriff: Wissensbasis, Parametersatz, eigene Spielannahmen |
| `kalender.js` | Arbeitskalender: Kalenderrechnung, Fenster, Sperrzeiten, Fristen, Abfragen, Planprüfung, Tagesschnittstelle |
| `arbeiten.js` | Arbeiten als Daten (Fenster, Sperren, Wettergruppen, Leistung), `dauerArbeit()` |
| `arbeitswetter.js` | Arbeitswetter: Arbeitsruhe, Befahrbarkeit, Pflanzwetter |
| `kalenderdaten.js` | Zahlenzugriff des Kalenders direkt aus `wissen/zahlen/` mit Herkunft |
| `annahmen.json` | Spielannahmen dieses Moduls (`sa-…`) mit Begründung |
| `szenarien/` | Szenarien als Daten (`*.json`) und ihre Auslegung (`index.js`) |
| `test/` | Prüfläufe (`node --test`) und `bericht.js` (Zeitreihen, Streuung, Laufzeit) |

## Zustand des Betriebs

`erzeugeBetrieb(def, zufall)` liefert:

- Stammdaten: `flaeche`, `stammdaten.wuchsgebiet` (Grundsteuer), Fixkostenangaben des Wirtschaftsmoduls (`betreuung`, `fbg`, `wbv`, `versicherung`, `zertifizierung`, `wegeunterhalt`), `nutzungssatz` (Hiebsatz in Fm je ha und Jahr aus Nutzungssatz oder Forsteinrichtung; wirkt über 100 ha auf den Beitrag zur Berufsgenossenschaft, ohne Angabe 5), `startjahr`, `jahr` (zuletzt gerechnetes Jahr).
- `grad`: Schwierigkeitsgrad des Ereignismoduls (`lehrjahre`, `realistisch`, `klimakrise`); er bestimmt Witterung und Kalamitäten.
- `bestaende[]`: je Bestand `id`, Kern-`bestand` (mit `standort`: Höhenstufe, Bonität, Zuwachsniveau, Ansamung), `kontext` für das Ereignismodul (z. B. `randlage`; `kaeferDisposition` gibt die Befallsdisposition des Bestands vor, sonst zieht das Ereignismodul sie einmal, Prüfbericht 13.3), Schutz (Zaun mit Baujahr und Wartung, Einzelschutz je Art), Ereigniszustand des Bestands (Käfer-Vorjahr, Disposition, liegendes Sturmholz des Vorjahrs), letzter Eingriff (Jahr, entnommener Grundflächenanteil).
- `revier`: Wildrevier (Jagdrechtsform Eigenjagd ab 75 ha zusammenhängend, sonst Jagdgenossenschaft; Rotwildgebiet), mit Wilddichten.
- `region`: Regionalzustand des Ereignismoduls (Buchdrucker, Dürregedächtnis), am Spielbeginn nach der beobachteten Geschichte bis zum Vorjahr (`sa-region-start`).
- `kasse` (€).

Beschreibung der Szenariodaten: siehe `szenarien/wenige-hektar.json` (Ertragstafel-Start, Mischbestand) und `szenarien/kleine-eigenjagd.json` (Plenterwald-Start).

## Ein Jahr: `jahr(betrieb, plan, zufall)`

Verändert den Betrieb und gibt das Jahresprotokoll zurück. Reihenfolge (`sa-jahreszeiten`, Begründung dort):

1. **Winter.** Geplante Hiebe je Bestand (Regel des Kerns, auf Wunsch nur für bestimmte Arten, `sa-eingriff-artfilter`). Danach würfelt das Ereignismodul den Winterteil je Bestand (`bestandWinter`: Sturm, Schneebruch), mit dem Kontext des letzten Eingriffs (Auflichtung erhöht das Sturmrisiko). Sturm und Schneebruch wirken sofort.
2. **Frühjahr.** Pflanzung (die Pflanzen kommen über `pflanze` des Kerns in die Höhenklasse 0,5–1,3 m der Verjüngungsschicht, `sa-pflanzung-hoehenklasse`; seit 22.12.2026 gelten dabei in den ersten vier Vegetationsperioden die Anwuchsausfälle der Versuchspflanzung Oldisleben, 14 %/a und 2,4 %/a, Kern `sa-kultur-anwuchs`), Zaun bauen oder abbauen, Einzelschutz. Verbiss je Bestand aus der Frühjahrsdichte des Wildes, dem Äsungsangebot der Verjüngung und dem Schutz.
3. **Sommer.** Das Ereignismodul würfelt den Sommerteil (`bestandSommer`, derselbe Strom wie im Winter; zusammen genau `bestandJahr`). Käfer, Dürre, Brand, Eschentriebsterben und Nonne wirken. Danach der Jahresschritt des Kerns mit den Wildfaktoren je Art und Höhenklasse und, nur beim Zuwachsniveau 2002–2012, dem Dürre-Zuwachsfaktor. Schäle (Rotwild) markiert Bäume. Aufgearbeitetes Schadholz geht in den Verkauf.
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
  schadausmass: 'bestand' | … | { <bestand>: … },   // Ausmaß eines Schadens für das Zusatzmodul Kalamität (Wirtschaftsmodul), freiwillig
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

## Arbeitskalender

Der Kalender ist ein Datenmodell mit Abfragen; er ändert `jahr()` nicht. Grundlage: `wissen/betrieb/jahreslauf-arbeiten-und-fristen.md`, die Kalendertabelle `wissen/zahlen/jahreslauf-kalender.json` (112 Zeilen), `wissen/zahlen/jahreslauf.json`, `wissen/verfahren/arbeitswetter-befahrbarkeit-pflanzwetter.md` mit `wissen/zahlen/tageswetter-schwellen.json` (`tw-as-*`, `tw-bef-*`, `tw-pfl-*`) und die Leistungswerte der Verfahrenseinträge (`ve-*`, `vb-sm-zaun-bauzeit-*`, `olg-akh-*`, `jl-*`). Die Horstradien kommen aus `rth-natg-horst-*` (§ 20 ThürNatG).

```js
import { arbeitskalender as KA } from './simulation/betrieb/index.js';
KA.darfArbeit('pflanzung_wurzelnackt', '2027-03-15', 'montan', { bodenfrost: true });
// → { erlaubt: false, gruende: [{ art: 'sperre', bindung: 'fachlich', text: 'Boden gefroren: nicht pflanzen.' }, …] }
KA.dauerArbeit('pflanzung_wurzelnackt', 2700, 'submontan');        // Tage aus jl-pflanzleistung-tag, mit Herkunft
KA.naechstesFenster('kaeferkontrolle', '2027-01-01', 'montan', {}, { imFenster: true });
KA.tagesuebersicht('2027-10-20', 'submontan');                      // Arbeiten, Gesperrtes, Fristen, Sperrzeiten, Natur
KA.pruefePlan(plan, betrieb);                                       // Hinweise je Aktion, keine Sperre
```

**Tage.** Ein Tag ist eine Tagesnummer (1 = 1. Januar), `'MM-TT'`, `'JJJJ-MM-TT'` oder `{ jahr?, monat, tag }`. Gerechnet wird gregorianisch ohne `Date` (deterministisch); ohne Jahr gilt das Normaljahr wie in der Spalte `spanne` der Tabelle (`sa-kalender-normaljahr`). Fenster werden über Monat und Tag verglichen, ein Fenster bis 28.02. schließt den 29.02. ein (`sa-kalender-monatsende`).

**Höhenstufen.** Die Tabelle kennt Becken (unter 300 m), Hügelland (300–600 m) und Kammlage; die Stufen des Kerns werden der Reihe nach zugeordnet: planar-kollin → Becken, submontan → Hügelland, montan → Kammlage (`sa-kalender-hoehenstufen`). Statt der Stufe kann eine Höhe in m übergeben werden.

**Gründe.** Jede Abfrage liefert Gründe `{ art, bindung, kennung, text }`: `art` ist `sperre` (Arbeit nicht erlaubt), `hinweis` oder `fehlt` (Angabe fehlt, nicht belegt); `bindung` ist `recht` (Gesetz, Verordnung, Verwaltungsvorgabe), `fachlich` (Fachregel, z. B. wurzelnackt nicht im Sommer), `empfehlung`, `natur`, `wetter`, `schaetzung` (Schwelle mit Status Schätzung) oder `spielannahme`.

**Arbeiten** (`ARBEITEN` in `arbeiten.js`): Holzernte motormanuell und mit Harvester, Rücken, Laubwertholz, Abfuhr Winterholz Fichte, Käferkontrolle, Pflanzung wurzelnackt und Container, Pflanzgut bestellen, Wuchshüllen, Zaunbau, -kontrolle, -abbau, Kultur- und Jungbestandspflege, Pflege der Fichten-Naturverjüngung, Wertästung Nadelholz, Ästung Kirsche, Auszeichnen, Hiebsvorbereitung, Holzaufnahme, Inventur, Wegepflege, Wegebau, Hecken auf den Stock, Röhricht, Tümpelpflege, Mahd von Waldwiesen, Mäusebonitur, Verbissaufnahme, Einzeljagd, Bewegungsjagd, Bau einer Ansitzeinrichtung (Kanzel, Kombisitz, Montage einer Fertigkanzel), Kontrolle der Ansitzeinrichtungen, Vorbereitung der Drückjagdstände, Rotwildfütterung. Je Arbeit:

- **Fenster** aus den Zeilen der Kategorie `arbeit` (bzw. Jagdzeiten). Bindung `fachlich` (Pflanzung wurzelnackt 01.03.–30.04. und 15.10.–30.11., Tümpelpflege) und `recht` (Jagdzeiten, Rotwildfütterung, Waldwiesenmahd in Natura 2000) sperren außerhalb; `empfehlung` gibt nur einen Hinweis und setzt die Arbeit im Fenster auf die Tagesliste. Die Käferkontrolle beginnt am frühesten Schwärmbeginn der Höhenstufe (`sa-kalender-schwaermbeginn-frueh`).
- **Sperren** über den Kontext: Horstschutz je Art mit Zeit und Radius (`horste: [{ art, abstand }]`), Freistellverbot im 100-m-Umkreis ganzjährig (`freistellung`), Natura 2000 Spechte (`vogelschutzgebiet` und `verjuengungsnutzung`), Staatswald im Vogelschutzgebiet (Hinweis), Gehölzschnitt außerhalb des Waldes 01.03.–30.09. (§ 39 Abs. 5 BNatSchG; im Wald gilt das Verbot nicht, es gibt dort keine allgemeine Brutzeit-Hiebsruhe), Röhricht, Notzeit (Jagd ruht, Fütterung erlaubt), Elterntierschutz in der Setzzeit (Hinweis), Brutzeit (Hinweis § 44 BNatSchG), Fledermaus-Quartierbaum (Hinweis).
- **Jagd** (`kontext.wildart`: `rotwild`, `rotwild_schmal`, `damwild`, `reh_ricke_kitz`, `rehbock`, `schmalreh`, `muffel_widder`, `muffel_uebrige`, `bache`, `schwarzwild_uebrige`): Jagdzeiten Thüringen; die befristete Regel „Rehböcke und Schmalrehe ab 1.4.“ gilt nur mit Jahresangabe bis 31.03.2027; Rehböcke auf Gesellschaftsjagden bis 15.01.
- **Natur je Höhenstufe** (Schneedecke, letzter Frost, Schwärmbeginn, Amphibienwanderung) nur als Hinweis, weil die Spannen Extremjahre umfassen (`sa-kalender-natur-als-hinweis`).
- **Leistung** für `dauerArbeit(arbeit, menge, hoehenstufe, { variante, stueckvolumen, stundenJeTag, kraefte })`: Stunden und Spanne aus der Kennzahl, Tage nur bei Leistung je Tag (Pflanzung) oder mit `stundenJeTag` (Arbeitsstunden je Tag sind nicht belegt). Harvester und Tragschlepper nach Stückvolumen (log-log, `sa-kalender-leistung-interpolation`). Kein Leistungswert hängt von der Höhenstufe ab. Nicht belegt und deshalb `fehlt`: Kulturpflege, Zaunkontrolle, Zaunabbau, Holzaufnahme, Inventur, Graderleistung, Ästung Laubholz, Abfuhr, Hecke, Tümpel, Bonituren, Einzeljagd (die Dauer eines Ansitzes legt der Jäger fest).
- **Jagdarbeiten** (22.12.2026): Die Bewegungsjagd rechnet ihre Stunden mit dem Aufwand des Wildmoduls
  (`gesellschaftsjagdStrecke(...).aufwand.stunden`: Jagdleitung ohne Standkontrolle `nhb-bj-jagdleitung-ohne-standkontrolle`,
  Standkontrolle je Stand `ja-bj-standkontrolle-je-stand`, Anstellen `go-anstellen-dauer` und Jagdzeit aller
  Teilnehmer); Menge sind die Stände (Schützen), dazu `{ flaeche_ha, treiber, hundefuehrer, dauer }` oder ein fertiges
  `{ aufwand }`. Ohne Treibfläche und ohne Aufwand wirft `dauerArbeit` einen Fehler. Bau einer Ansitzeinrichtung je Stück:
  Kanzel `re-ansitz-kanzel-bauzeit`, Kombisitz `re-ansitz-kombisitz-arbeitszeit`, Montage einer Fertigkanzel
  `bw-kanzel-montage`; Kontrolle der Sitze `re-ansitz-kontrolle-zeit` je Sitz ohne Anfahrt; Vorbereitung der
  Drückjagdstände `re-ansitz-drueckjagdstand-vorbereitung` je Stand (Variante `jagdablauf`:
  `ja-bj-standkontrolle-je-stand`). `jahr()` ruft keine dieser Arbeiten auf.

**Arbeitswetter** (`arbeitswetter.js`, Tageswetter `{ boeBft, gewitter, einsinktiefe, spurtiefe, sichtbehinderung, glatteis, raureif, schneebelag, eisanhang, starkregen, schneefall, bodenfrost, frosttiefe, schneehoehe, saugspannung, tageSeitRegen, saugspannung15cm, trockenperiode, sonnig, wbi }`, Bodenart im Kontext: `sand`, `lehm_schluff`, `ton`, `braunerde`):

| Gruppe | Sperre | Hinweis |
|---|---|---|
| alle | Gewitter; Böen ab 8 Bft (`sa-kalender-wind-alle-arbeit`) | Waldbrandstufe ab `tw-waldsperrung-ab-wbi-stufe-th` |
| faellen | Sichtbehinderung; Böen ab `tw-as-wind-faellstopp-bft` (Schätzung) | Glatteis, gefrorener oder bereifter Boden |
| besteigen | Sicht, Wind, Raureif, Schneebelag, Eisanhang, Glätte, Starkregen, Schneefall | – |
| befahren | `befahrbarkeit()`: tragfähig ab `tw-bef-frost-tiefe-tragfaehig` Frost oder `tw-bef-schnee-tragfaehig` Schnee; sonst Saugspannung (`tw-bef-saugspannung-*`: befahrbar / mit Vorsicht / gesperrt); sonst Wartezeit nach mittelstarkem Regen je Bodenart (`tw-bef-wartezeit-*`, Mitte der Spanne); sonst unbestimmt; Abbruch bei Einsinken über `tw-bef-abbruch-einsinktiefe-th` | Schnee isoliert (`tw-bef-schnee-isoliert-th`); Spurtyp 3 ab `tw-bef-spurtyp3-mindesttiefe` |
| pflanzen | Bodenfrost; Trockenperiode; wassergesättigter bindiger Boden (`sa-kalender-pflanzen-nass`) | Trockentag (`tw-pfl-saugspannung-schwelle-trockentag`); volle Sonne (`tw-pfl-einschlag-entnahme-max`) |
| jagd / gesellschaftsjagd | Gesellschaftsjagd bei schlechter Sicht | Sicht, Abprallgefahr bei Frost |

Was das Wettermodell selbst festlegen muss, weil die Wissensbasis keine Zahl hat: wann Regen „mittelstark“ ist (der Eintrag schlägt etwa 10 mm als Schätzung vor), wann Sicht behindert ist, Tageslicht und Dämmerung, Frosttiefe aus Temperatur und Schnee.

**Planprüfung.** `pruefePlan(plan, betrieb, { jahr?, kontext? })` ordnet Hiebe dem Winter, Pflanzung, Zaun und Einzelschutz dem Frühjahr und den Abschuss dem Herbst zu, legt die Phasen auf Kalenderfenster (`sa-kalender-phasen`: meteorologische Jahreszeiten, Winter ab 1. Dezember des Vorjahrs) und zählt je Aktion die Tage, an denen die Arbeit nach Kalender (ohne Wetter) erlaubt ist: `frei`, `eingeschraenkt` oder `unzulaessig`. Das Ergebnis ist ein Hinweis; `jahr()` führt den Plan unverändert aus. Schirm- und Kahlhieb gelten als Verjüngungsnutzung, der Kahlhieb als Freistellung (`sa-kalender-verjuengungsnutzung`).

### Schnittstelle für laufende Zeit

Heute rechnet der Betrieb in Jahresschritten mit fünf Phasen (`sa-jahreszeiten`). Für eine laufende Zeit bietet der Kalender schon: Tagesrechnung ohne `Date`, `phaseAm(tag)` und `tageDerPhase(phase, jahr)` (welche Tage eine Phase heute vertritt), `tagesuebersicht()` als Tagesliste, `darfArbeit()` mit Tageswetter, `naechstesFenster()` und `dauerArbeit()` für die Planung von Arbeitstagen. So könnte ein Tagesschritt die Phasen ersetzen:

1. **Tagesschleife statt Phasen.** `jahr()` bleibt als Hülle; innen läuft eine Schleife über `tageImJahr(J)`. Aktionen des Plans werden zu Aufträgen mit Fenster und Dauer (`dauerArbeit`), die an erlaubten Tagen (`darfArbeit` mit dem Tageswetter) abgearbeitet werden; nicht fertige Aufträge gehen mit Hinweis ins Folgejahr. Ein Plan im heutigen Format bleibt gültig: Phase → Fenster nach `sa-kalender-phasen`.
2. **Reihenfolge der Ereignisse.** Heute würfelt das Ereignismodul im Winter das ganze Jahr. Tagesgenau braucht es Auslöser aus dem Tageswetter: Sturm am Sturmtag, Schneebruch nach Schneefall, Schwärmbeginn aus Gradtagen (PHENIPS-Schwellen des Eintrags), Dürre aus der Bodenfeuchte, Brand aus der Waldbrandstufe. Die Spannen der Kalendertabelle dienen dann als Plausibilitätsgrenzen.
3. **Wachstum.** Der Kern rechnet Zuwachs je Jahr; tagesgenau genügt es, den Jahreszuwachs am Ende der Vegetationsperiode (`kal-vegetationsperiode-ende-*`) anzuwenden oder ihn nach Tagen über 5 °C zu verteilen. Pflanzungen gehen am Pflanztag in die Verjüngungsschicht; Anwuchs nach Pflanzwetter (Trockentage, `tw-pfl-*`) wäre neu.
4. **Wild.** Das Jagdjahr (1.4.–31.3.) läuft heute in einem Aufruf im Herbst. Tagesgenau: Abschuss an Jagdtagen innerhalb der Jagdzeiten (`darfArbeit('jagd', …)`), Verbiss im Winterhalbjahr und beim Austrieb, Setzzeit als Zuwachszeitpunkt, Notzeit als Ereignis.
5. **Wirtschaft.** Buchungen am Tag der Arbeit; Fristen (`naechsteFristen`) als Termine für Förderanträge (Stichtage, Bescheid vor Beginn), Grundsteuer und Streckenlisten. Holzpreise je Monat sind nicht belegt.
6. **Wetter.** Nötig ist ein Tageswettermodell, das die Größen von `Tageswetter` liefert. Die Wissensbasis enthält Auswertungen der Thüringer Tageswerte und den Probelauf eines Wettergenerators (`klima-schaeden/tageswetter-thueringen.md`); er ist noch nicht im Ereignismodul.

## Phasen eines Jahres für laufende Zeit (22.12.2026)

`jahr(betrieb, plan, zufall)` ist seit Stand 22.12.2026 `beendeJahr(betrieb, beginneJahr(betrieb, plan, zufall))`:
die Phasen aus `phasen.js` in fester Reihenfolge. Das Ergebnis ist bitgleich mit dem `jahr()` davor (geprüft über
15 bzw. 20 Jahre für den Prüfbetrieb mit drei Startwerten, normal und Klimakrise ohne Aufarbeitung mit
Nonnenbekämpfung, und alle Pläne der Szenarien `wenige-hektar` und `kleine-eigenjagd` mit zwei Startwerten: 16 Fälle,
0 ungleich). Ein Aufrufer mit laufender Zeit ruft die Phasen einzeln an ihren Tagen (`sa-phasen`):

```js
const lauf = B.beginneJahr(betrieb, plan, zufall);   // reines JSON: speichern, laden, kopieren
for (const t of B.ereignistermine(lauf, eigenerStrom)) { /* { ursache, phase, wurf, datum, jahr, tagImJahr, regional } */ }
B.eingriff(betrieb, lauf, { bestand, regel, ... });  // ein Hieb an seinem Tag; B.hiebe() für alle Hiebe des Plans
B.winterwurf(betrieb, lauf);                         // am ersten Wintertermin: Sturm, Schneebruch je Bestand bestimmen
B.schaeden(betrieb, lauf, { ursachen: ['sturm'] });  // am Sturmtag: Abgänge anwenden → Bäume mit ursache, schadform, stueck, volumen, ganz
B.sommerwurf(betrieb, lauf);                         // am ersten Sommertermin: Käfer, Dürre, Brand, Eschentriebsterben, Nonne
B.schaeden(betrieb, lauf, { ursachen: ['borkenkaefer'] });
lauf.plan = { ...plan, aufarbeitung: false };        // Entscheidungen bis zum Jahresende wirken
const p = B.beendeJahr(betrieb, lauf);               // Rest: Aufarbeitung verbuchen, Frühjahr, Wachstum, Abschluss
```

- **Lauf.** `beginneJahr` zieht dieselben Startwerte aus dem Hauptstrom wie bisher; Zufallsströme stehen im Lauf als
  Startwert und Zahl der gezogenen Werte. Betrieb und Lauf zusammen lassen sich zwischen zwei Phasen über JSON
  speichern und laden, ohne dass sich das Ergebnis ändert (Test). `lauf.plan` gehört dem Aufrufer und darf bis zur
  jeweiligen Phase geändert werden (Aufarbeitung, Nonnenbekämpfung, Pflanzungen bis zum Frühjahr).
- **Ereignismodul.** Der Winterteil (`E.bestandWinter`) und der Sommerteil (`E.bestandSommer`) sind die beiden
  Hälften von `E.bestandJahr` auf demselben Strom; zusammen ergeben sie genau `bestandJahr` (Test im Ereignismodul).
- **Reihenfolge.** Pflicht ist: Winterwurf vor Sommerwurf, alle Schäden angewandt und verbucht vor dem Wachstum,
  Wachstum vor Abschluss; Verstöße werfen mit einer Meldung. Frühjahr und Sommerwurf dürfen in beliebiger Reihenfolge
  stehen (der Test rechnet das Frühjahr nach den Sommerschäden und erhält dasselbe Ergebnis), weil Frühjahr und
  Schäden verschiedene Teile des Bestands verändern.
- **Ursache je Baum.** `schaeden()` liefert jeden abgehenden Baum mit Bestand, Ursache (`sturm`, `schneebruch`,
  `borkenkaefer`, `duerre`, `waldbrand`, `eschentriebsterben`, `nonne`), Schadform, Stämmen je ha und Stück; die
  Summen je Ursache sind die Schäden des Jahresprotokolls (Test).
- **Aufarbeitung danach.** Angewandte Abgänge bleiben offen, bis `aufarbeitung()` sie nach `lauf.plan.aufarbeitung`
  als Schadholz verkauft oder als Totholz liegen lässt. So kann der Spieler nach dem Sturm entscheiden.
- **Hieb nach dem Winterwurf.** Ein Eingriff nach dem Winterwurf wirkt auf den Bestand, wie er dann ist; Bäume, die
  er ganz entnimmt, gehen nicht mehr durch ein Ereignis des laufenden Jahres ab (einzige neue Regel, in `jahr()` nicht
  möglich, weil dort alle Hiebe vor dem Winterwurf liegen).
- **Ereignistermine** (`sa-ereignistermin`): je Ursache ein gleichverteilter Tag ihrer Phase, ein Zufallswert je
  Ursache aus dem Strom des Aufrufers (der Hauptstrom bleibt unberührt). Ersatz für einen Tag aus dem Tageswetter,
  den es noch nicht gibt.
- **Regionsvorschau.** `vorschauRegion(betrieb, zufall)` rechnet Witterung und Regionsjahr des nächsten Jahres aus
  den ersten zwei Zahlen des Stroms vor, ohne den Betrieb zu ändern – genau wie `jahr()` mit demselben Strom. Damit
  muss kein Aufrufer die Ziehungen von `jahr()` nachbauen.
- **Rechenzeit.** `jahr()` braucht so lange wie vorher (100-ha-Betrieb des Spielkerns, rund 30 000 Bäume: Median
  344–374 ms vorher, 359–368 ms nachher, je zwei Läufe à 20 Jahre; Unterschied im Rauschen). Winter- und Sommerwurf
  kosten am jeweiligen Tag bis rund 80 ms für alle Bestände.

## Verzahnung mit den übrigen Modulen (22.12.2026)

Alle Eingänge sind freiwillig; ohne sie rechnet der Betrieb wie vorher (geprüft: alle Szenarien und Pläne über 10 Jahre
liefern dieselben Protokolle, abgesehen von den neuen Feldern).

Betriebseinstellungen (`erzeugeBetrieb`):

| Feld | Wirkung |
|---|---|
| `klimapfad` | `keiner`, `schwach`, `mittel`, `stark`: Witterung und Regionsjahr mit `E.mitKlimapfad(grad, pfad)` |
| `mast` | `true` oder `{ regime }`: Mast jedes Jahr aus eigenem Strom (`K.zieheMast`), Vorjahresmast an den Kern (`sa-mast-zufallsstrom`) |
| `praedation` | `{ wolf, luchs }` als Vorgabe für das Jagdjahr; `plan.praedation` geht vor |
| `wolfLage` | `keine`, `kerngebiet`, `ausweichgebiet`: an `W.verbiss` |
| `landschaft` | `misch` oder `waldgebiet`: Reh-Streifgebiet im Wildmodul |
| `spaetfrost` | `{ schadanteilLaub, schadanteilNadel, klassen? }`: Ausfall der Verjüngung im Spätfrost-Extremjahr (`sa-spaetfrost-verjuengung`) |
| `foerderung` | `{ programm?, laufendeVerpflichtung?, besitzflaeche?, bedingungen? }`: ergänzt jede Förderangabe des Plans (das Programm nur für Maßnahmen, die es dort gibt) |
| `offenflaechen` | `[{ id, art, flaeche, standort, hoehenstufe?, brachejahre?, gehoelz?, kernStandort? }]`: Flächen des Geländemoduls; gehen nach Flächenart in die Grundsteuer (`sa-grundsteuer-offenflaechen`), außer `fixkosten.nichtwald` ist angegeben |
| `optionen.kalenderpruefung` | Standard `true`: Plan gegen den Arbeitskalender prüfen (nur Meldungen) |
| `optionen.verjuengungsraster` | Standard aus; `true`: Verjüngung am Ort in Lücken und auf Freiflächen (nächster Abschnitt) |
| `optionen.schwarzwildStand` | `2024` (Standard) oder `2013`: Zahlen des Schwarzwilds im Wildmodul (`sa-schwarz-stand`) |
| `optionen.rehklassen` | Standard aus; `true`: Rehwild in Altersklassen, wenn das Zusatzmodul mit `meldeRehbestandAn` angemeldet ist |
| `optionen.kaeferTageswetter` | Standard aus; `true`: Käfergenerationen je Höhenstufe aus dem Tageswetter, wenn das Zusatzmodul geladen ist (`sa-kaefer-tageswetter`) |

Zusatzmodule: Ohne Anmeldung und ohne Schalter rechnet der Betrieb genau wie bisher. Ist im Wirtschaftsmodul das Zusatzmodul Erntezeit an, steht im Protokoll je Hieb `erntezeit` (Auskunft, keine Buchung); mit Kalamität kostet Schadholz den Zuschlag des Moduls, sein Ausmaß kommt aus `plan.schadausmass`. Mit Rehklassen führt `jagd.arten.reh` zusätzlich `klassen`. Ein Witterungsjahr aus dem Tageswetter lässt sich auch fertig übergeben (`plan.witterung` mit `generationenJeStufe`).

Neue Planangaben (`jahr`): `eingriffe[].absatz` (`stockverkauf`) und `stockpreis`; Regeln `niederwaldhieb` und
`mittelwaldhieb` (Stockausschlag im Protokoll unter `ausschlag`); `teilflaechen` (Kreis-, Femel-, Saumteil, mit
Eingriff; `sa-teilflaeche-betrieb`); `rueckegassen` (mit Prüfung gegen die Regelwerke); `saaten` (Kern `saeen` ohne
Zufall, Wirtschaft `saat`); `zaun[].abbauSpaeter`, `zaun[].rotwild`, `zaunAbbau` (bucht den Abbau, wenn er beim Bau
nicht bezahlt wurde); `einzelschutz[].material`, `abbau`; `verjuengungsausfall` (z. B. Mäuse); `offenland` (Pflege der
Offenflächen, Kosten nur für ausgeführte Verfahren über die erste flächenbezogene Kostenkennung des Verfahrens oder
`kennung`); `nonneBekaempfung`.

Neue Protokollfelder: `meldungen` (Du-Form: Großsturm, Mittelsturm, Nassschnee mit Typ, Nonnen-Warnung und -fraß,
Spätfrost, Klimapfad, Mastjahr, Teilflächen, Offenland, Arbeitskalender), `kalender` (Planprüfung, nur nicht freie
Arbeiten), `offenland`, `region.mittelsturm`, `region.grossschneeTyp`, `region.nonne`, `region.spaetfrost`,
`region.klimapfad`, `region.klimaDelta`, `region.mast`, `hiebe[].absatz`, je Bestand `erschliessung`, `gesaet`,
`ausschlag`, `verjuengungsausfall`, im Jagdjahr `praedationVerlust`.

Wiederbewaldung: Meldet das Geländemodul `wiederbewaldung`, wird die Offenfläche als Sukzessionsbestand des Kerns
(`K.sukzessionsbestand`) ein neuer Bestand; die Waldfläche wächst. Äsungsindex: mit Offenflächen und ohne eigene
Vorgabe flächengewichtet aus der Winteräsung (`sa-aesungsindex-offenland`), jedes Jahr neu. Neu entstandene Bestände
ziehen aus abgeleiteten Strömen (`sa-zufall-abgeleitet`), damit Witterung und Ereignisse nicht vom Plan abhängen.

## Verjüngung am Ort (23.12.2026)

Schalter `optionen.verjuengungsraster: true` in den Stammdaten von `erzeugeBetrieb`, Vorgabe aus. Ohne Schalter rechnet der Betrieb genau wie bisher.

```js
const betrieb = erzeugeBetrieb({ ...def, optionen: { verjuengungsraster: true } }, zufall);
schalteVerjuengungsraster(betrieb);          // laufenden oder geladenen Betrieb einschalten; (betrieb, false) schaltet aus
const v = verjuengungAmOrt(betrieb, 'abt-01');
// { bestand, raster, lageBekannt, zellenJeSeite, seite, teile: [{ offen, seit, jahre, licht, flaeche, zellen, n, hoehe, arten, klassen }] }
```

- **Raster:** entsteht beim Anlegen des Betriebs, bei neuen Beständen und bei älteren Zuständen zu Beginn des nächsten Betriebsjahres. Lichtungen, die es dann schon gibt, gelten als alt und lösen keine Verjüngungswelle aus (`sa-raster-betrieb`).
- **Hiebe und Schäden:** Was bis zum Frühjahr abgeht, öffnet seine Zellen in `fruehjahr()`, vor der Pflanzung; Sommerschäden öffnen sie in `wachstum()`. Ob das Holz liegen bleibt, macht keinen Unterschied. Mit Schalter hängt das Ergebnis deshalb davon ab, ob das Frühjahr vor oder nach den Sommerschäden gerechnet wird.
- **Pflanzung und Saat** kommen in die offenen Zellen und sterben mit deren Licht.
- **Wild:** In offenen Flecken gilt der Verbiss der Öffnung (Wildmodul, `ort: 'oeffnung'`), höher als unter dem Schirm bei Buche, Tanne, Eiche und Edellaub; Fegen, Äsungsangebot und Zaun gelten für den ganzen Bestand (`sa-raster-verbiss`). Das Verbissgutachten mittelt nach Pflanzenzahl. Im laufenden Jahr steht der zweite Wert in `lauf.bestaende[].verbissOeffnung`, sobald der Bestand offene Flecken hat.
- **Lage der Bäume:** Das Raster braucht Lagen in der quadratisch gedachten Fläche (0 bis √Fläche) oder in Kartenkoordinaten mit Umriss (`setzeUmriss` des Kerns, `sa-raster-umriss`). Sonst meldet die Abfrage `lageBekannt: false`, und der Bestand rechnet im Flächenmittel. Bestände mit derselben `karte` im Umriss beschatten einander; der Betrieb gibt dem Kern dafür in Frühjahr und Wachstum die Bäume aller Bestände mit.
- **Lochhieb:** Regel `lochhieb` mit `optionen: { x, y, r }` räumt einen Kreis, ohne den Bestand zu teilen.
- **Teilflächen:** Nach `teilflaechen` führen beide Teile das Raster weiter. Ein geräumter Femel- oder Lochhieb ist ein eigener Bestand, bekommt aber das Licht einer Lücke, weil ihn der Restbestand beschattet.
- **Samenbäume:** `standort.samenbaumAbstand`, `standort.adlerfarnDeckung` und `standort.brombeerDeckung` gibt der Betrieb unverändert an den Kern. Er leitet sie nicht selbst ab, weil er ohne Umriss keine Lage der Bestände zueinander kennt und die Gruppe `aln` Birke und Eberesche nicht trennt. Ohne Angabe gelten Samenbäume als nah. Mit `samenbaumAbstand: { birke: 'umgebung' }` misst der Kern den Abstand selbst aus der Karte.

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
- Verzahnung: `sa-zufall-abgeleitet`, `sa-mast-zufallsstrom`, `sa-aesungsindex-offenland`, `sa-spaetfrost-verjuengung`, `sa-teilflaeche-betrieb`.
- Laufende Zeit: `sa-phasen` (Phasen des Jahres, Eingriff nach dem Winterwurf), `sa-ereignistermin` (Tag je Schadursache, gleichverteilt in der Phase).
- Verjüngung am Ort: `sa-raster-betrieb`, `sa-raster-verbiss`.
- Zusatzmodule: `sa-kaefer-tageswetter`.
- Arbeitskalender: `sa-kalender-hoehenstufen`, `sa-kalender-normaljahr`, `sa-kalender-monatsende`, `sa-kalender-phasen`, `sa-kalender-wind-alle-arbeit`, `sa-kalender-pflanzen-nass`, `sa-kalender-leistung-interpolation`, `sa-kalender-verjuengungsnutzung`, `sa-kalender-natur-als-hinweis`, `sa-kalender-schwaermbeginn-frueh` (siehe Abschnitt Arbeitskalender).

Szenariovorgaben (Mischungsanteile, Eingriffsjahre und -stärken, Abteilungsgröße) sind Spielerentscheidungen und stehen im jeweiligen Szenario unter `erlaeuterung`.

## Grenzen

- Die Bestände sind voneinander unabhängig (keine Nachbarschaft, kein Käferflug zwischen Beständen außer über den Regionalzustand, keine Randwirkung außer über `kontext.randlage`).
- Die Ereignisse eines Jahres werden in zwei Teilen gewürfelt: der Winterteil auf dem Bestand nach den Hieben, der Sommerteil mit demselben Strom auf dem Bestand vor dem Winterschaden (so verlangt es `bestandJahr`); Sommerschäden treffen den Bestand vor dem Wachstum. Der Tag eines Schadens in seiner Phase ist eine Spielannahme (`sa-ereignistermin`), kein Ergebnis eines Wettermodells. Ein Baum geht in einem Jahr höchstens durch ein Ereignis oder die Sterberegel des Kerns ab, nicht durch beide.
- Verjüngung: Pflanzungen gehen in die Schicht des Kerns, deren Pflanzenzahlen ein wirksamer Parameter sind (Kern-README, Verjüngungsschicht). Viele Pflanzen verdünnen den Verbiss über das Äsungsangebot (Wildmodul) stark.
- Der Startzustand der Verjüngung ist das Gleichgewicht ohne Wild; im ersten Jahr setzt der Verbiss voll ein.
- Wirtschaft: Erlöse und Kosten nach Preisjahr des Wirtschaftsmoduls, ohne Preisentwicklung über die Spieljahre.
- Schwächen der Module wirken unverändert weiter (Prüfbericht dieses Moduls, Abschnitt Modulschwächen).
- Arbeitskalender: nicht belegt sind befahrbare Tage je Monat und Höhenstufe, Tauwettersperren, eine forstliche Windschwelle, Arbeitsstunden je Tag und der Zeitbedarf von Kulturpflege, Zaunkontrolle, Zaunabbau, Holzaufnahme, Inventur und Grader. Setz- und Brunftzeiten stammen aus Niedersachsen, Arbeitsfenster teils aus Bayern, Sachsen und Tirol. Die Natura-2000-Vorgabe von 2009 ist in ihrer Fortgeltung ungeprüft. Ob Thüringen die Schnittzeiten des § 39 Abs. 5 BNatSchG verschoben hat, ist offen.
- Verzahnung: Saat hat keine Zeile im Arbeitskalender und wird nicht geprüft. Spätfrost- und Mäuseausfälle der
  Verjüngung sind nicht beziffert und kommen von außen. Offenflächen sind nicht Teil der Jagdpacht-Fläche und nicht im
  Vorratswert; Heu, Weideerlöse und Agrarförderung bucht der Betrieb nicht.
- Laufzeit: rund 0,3 s je Jahr für 5 ha, 0,4 s für 80 ha und 4,8 s für 1 000 ha (Prüfbericht, Abschnitt 5). Für große Betriebe ist ein schnellerer Pfad nötig.

## Ausführen

```
node --test simulation/betrieb/test/                  # Prüfläufe (rund 2,5 min)
node simulation/betrieb/test/bericht.js               # Zeitreihen, Streuung, Laufzeit (einige Minuten)
node simulation/betrieb/test/bericht.js --ergebnis ergebnis.json --gross
```

## Lizenz

Code: AGPL-3.0-only. `annahmen.json` und die Szenariodaten: CC BY-SA 4.0 wie die Wissensbasis.
