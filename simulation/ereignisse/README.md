# Schadereignisse (simulation/ereignisse)

Dieses Modul bestimmt je Jahr und Bestand die Schadereignisse Sturm (Großsturm, mittelstarker Sturm, Grundlast),
Schnee-/Eisbruch (zwei Nassschnee-Typen), Buchdrucker, Dürre/Hitze, Waldbrand, Eschentriebsterben und Nonne. Für
Spätfrost gibt es eine Regionsmeldung und eine Schnittstelle. Die Witterung folgt einem wählbaren Klimapfad. Es gilt
zunächst für Thüringen.

Das Modul hat keine Abhängigkeiten und läuft in Node und im Browser (ES-Module, JSON-Import wie im Kern).
Es ist deterministisch: Der Zufall kommt nur über die übergebene Funktion `zufall()`; es gibt weder
`Math.random` noch `Date`. Den Bestand verändert das Modul nicht. Es gibt eine **Abgangsliste mit Ursache**
zurück, die der Kern anwendet.

Lizenz: Code AGPL-3.0-only, Daten (`*.json`) CC BY-SA 4.0.

## Aufbau

| Datei | Inhalt |
|---|---|
| `index.js` | öffentliche Schnittstelle |
| `jahr.js` | Jahresablauf: Region (`regionJahr`), Bestand (`bestandJahr` = `bestandWinter` + `bestandSommer`), beides (`ereignisseJahr`), beobachtete Geschichte (`regionAusGeschichte`) |
| `klima.js` | Witterungsjahr, Hitze-Trocken-Index, DWD-Reihe 1961–2026, Generator, Buchdrucker-Generationen |
| `klimapfade.js` | Klimapfade „keiner“, „schwach“, „mittel“, „stark“ (Stand 5) |
| `phaenologie.js` | Buchdrucker-Phänologie aus Tageswerten: Schwärmen, Befall, Generationen, Winterruhe (Stand 5, berichtigt Stand 6) |
| `tageswetter.js` | Tageswetter je Region und Jahr, passend zum Witterungsjahr (Stand 6, braucht `zusatz/tageswetter-dwd/`) |
| `kaeferTageswetter.js` | Generationen je Höhenstufe aus dem Tageswetter (Stand 6, Rinde = Luft seit Stand 7) |
| `brandwetter.js` | Feuerwetterindex (FWI) und Gefahrenstufe 1–5 je Tag (Stand 6), eigene Grenzen für Ostthüringen (Stand 7) |
| `brandzahl.js` | wahlweise: Zahl der Brände aus den Gefahrenstufen des Jahres (Stand 7) |
| `schnee.js` | Schneedecke je Tag und Höhenlage (Stand 6) |
| `wasserbilanz.js` | Verdunstung und klimatische Wasserbilanz je Tag, Anschluss für Bodenfeuchte (Stand 6) |
| `formeln.json` | Festwerte der nachgebauten Gleichungen mit Quelle |
| `zusatz/tageswetter-dwd/` | Parametersatz des Tageswetters aus DWD-Daten (CC BY 4.0, `HERKUNFT.md`) |
| `grossereignisse.js` | Ereigniskatalog, Nassschnee-Typen, mittelstarker Sturm, Nonne, Spätfrost-Extremjahr, Lehrszenario 1946 (Stand 5) |
| `ausloeser.js` | Auslöseschwellen aus Tageswerten als Daten und Auswertung gelieferter Tageswerte (Stand 5) |
| `sturm.js` | Sturm-Grundlast und Großstürme |
| `kaefer.js` | Buchdrucker: Regionaldynamik und Befall im Bestand |
| `nester.js` | Buchdrucker: Befallsnester im Bestand, Ausbreitungskern, Nachbarbefall zwischen Beständen (Stand 4) |
| `duerre.js` | Dürre-Sterblichkeit, Zuwachsfaktor |
| `brand.js` | Waldbrand |
| `weitere.js` | Schneebruch im Bestand, Eschentriebsterben, Spätfrost (Schnittstelle) |
| `schwierigkeit.js` | Lehrjahre / Realistisch / Klimakrise |
| `hilfen.js` | Abgangsliste, Volumen, Bestandesgrößen |
| `kennzahlen.js` | Zugriff auf Kennzahlen, Spielannahmen, Kalibrierung |
| `kennzahlen.json` | **erzeugt**: die verwendeten Kennzahlen aus `simulation/parameter/thueringen.json` (Vorrang) und `wissen/zahlen/*.json` |
| `annahmen.json` | Spielannahmen mit Begründung |
| `kalibrierung.json` | **erzeugt**: kalibrierte Größen mit Vergleich Modell ↔ Beobachtung |
| `werkzeug/baue_kennzahlen.mjs` | erzeugt `kennzahlen.json` (`--pruefen`: nur prüfen) |
| `kalibrierung-wetter.json` | **erzeugt**: Stufengrenzen des FWI, Schneeverfahren |
| `kalibrierung-tageswetter.json` | **erzeugt**: Käfersatz für Generationen aus Tageswetter |
| `kalibrierung-brandwetter.json` | **erzeugt**: Niveau der Brandzahl aus dem Brandwetter |
| `werkzeug/kalibriere.mjs` | erzeugt `kalibrierung.json`, mit `--tageswetter` `kalibrierung-tageswetter.json`, mit `--brandwetter` `kalibrierung-brandwetter.json` (`--pruefen`: nur prüfen) |
| `werkzeug/pruefe_kaefer_tageswetter.mjs` | Käferwege im Vergleich mit zurückgehaltenen Jahren (schreibt nichts) |
| `werkzeug/baue_tageswetter.mjs`, `baue_generationen.mjs`, `eiche_wetter.mjs`, `pruefe_tageswetter.mjs`, `dwd_lesen.mjs` | Auswertung von DWD-Tageswerten (Rohdaten nicht im Repository) |
| `test/` | Prüfungen: `node --test simulation/ereignisse/test/` |
| `FEHLENDE-PARAMETER.md` | fehlende Belege |
| `PRUEFBERICHT.md` | Soll/Ist |

Im Code steht keine Zahl aus der Natur. Jede Zahl kommt aus einer Kennzahl (Kennung im Code), einer
Spielannahme (`annahme('…')`) oder der Kalibrierung (`kalibriert('…')`). Ändert sich die Wissensbasis, gilt
diese Reihenfolge:

```
node simulation/ereignisse/werkzeug/baue_kennzahlen.mjs
node simulation/ereignisse/werkzeug/kalibriere.mjs
node --test simulation/ereignisse/test/
```

## Schnittstelle zum Kern

```js
import { regionStart, regionAusGeschichte, regionJahr, bestandJahr, erzeugeWitterung, witterungHistorisch } from './simulation/ereignisse/index.js';

// einmal je Spiel: Region nach der beobachteten Geschichte bis 2026 (oder regionStart(jahr) für endemische Lage)
let region = regionAusGeschichte(2026).region;

// je Jahr, einmal für alle Bestände:
const witterung = erzeugeWitterung(jahr, 'realistisch', zufall);   // oder witterungHistorisch(jahr), oder ein eigenes Klimamodell
// Stand 5: Klimapfad frei wählbar, z. B. erzeugeWitterung(jahr, mitKlimapfad('realistisch', 'mittel'), zufall)
const { region: neu, info } = regionJahr(region, witterung, 'realistisch', zufall);
region = neu;

// je Bestand:
const e = bestandJahr({ bestand, info, kontext, zustand, aktionen, zufall, optionen: { volumen } });
// e.abgaenge  → der Kern entnimmt je Eintrag n Stämme/ha vom Baum id (Ursache a.ursache)
// e.zustand   → beim nächsten Jahr wieder übergeben (Käferbefall im Bestand)
```

**Eingaben**

- `bestand`: das Bestandsobjekt des Kerns `{ flaeche, standort: { hoehenstufe }, baeume: [{ id, art, bhd, hoehe, n, … }] }`.
  `n` ist Stämme/ha. Wie im Kern sterben Datensätze mit n·Fläche ≤ 1 ganz oder gar nicht (ein Zufallswert je
  Datensatz und Ursache), größere Datensätze anteilig. Bäume werden nach `id` sortiert abgearbeitet, damit das
  Ergebnis nicht von ihrer Reihenfolge abhängt. Eine Esche ist ein ALH-Baum mit `baumart: 'esche'`.
- `witterung` (Witterungsjahr): `{ jahr, niederschlagSommer [mm, Juni–August], temperaturSommer [°C], gradtage?,
  tage? }`, oder `{ jahr, hti }`. `tage` (Stand 5) sind Tageswerte `[{ tag, tmittel, tmax?, tageslaenge? }]` für die
  Buchdrucker-Phänologie. Bezug ist das Flächenmittel für Thüringen.
- `kontext` (alles freiwillig): `hoehenstufe`, `hoeheUeberNN`, `vernaesst`, `randlage`, `jahreSeitEingriff`,
  `entnommenerGrundflaechenanteil`, `hangneigung` [%; Stand 8, Dürre der Buche], `exposition`, `kuppe`, `aufgelichtet` (seit Stand 8 ohne Wirkung),
  `swb` [mm Standortswasserbilanz], `nutzung: 'bewirtschaftet'` (Stand 5), `nonneBekaempft` (Stand 5),
  `nachbarBefall` [Befallsanteil der Nachbarschaft im Vorjahr, 0..1], `temperaturOffset` [K],
  `kaeferDisposition` [Befallsdisposition z ≥ 0 des Bestands; fehlt sie, wird sie einmal gezogen, siehe Buchdrucker].
- `aktionen` (Spieler): `sanierung` = Anteil befallener Fichten, die vor dem Ausflug entfernt werden;
  `sturmholzAufarbeitung` = Anteil frischen Fichten-Sturm- und Bruchholzes, der vor der Brut aufgearbeitet wird
  (jeweils 0..1; fehlt der Wert, gilt das Landesmittel `kaefer-sanierung-referenz`).
- `grad`: `'lehrjahre' | 'realistisch' | 'klimakrise'` oder ein Objekt aus `mitKlimapfad(grad, pfad)`.
- `optionen.volumen(art, bhd, hoehe)`: Volumenfunktion des Kerns (Derbholz m. R.). Ohne sie gilt ein Notbehelf
  (`formzahl-ersatz`).
- `optionen.nester` (Stand 4, freiwillig): Käferbäume in Befallsnestern statt unabhängig voneinander. Wirkt nur, wenn
  alle befallsfähigen Fichten Koordinaten `x`, `y` [m] tragen; die Zahl der Käferbäume bleibt gleich (siehe Buchdrucker).

**Rückgabe von `bestandJahr`**

```
{ jahr,
  abgaenge: [{ id, art, n /* Stämme/ha */, anteil /* n ÷ n des Baums */, ganz, ursache, schadform, volumen /* m³/ha */, ereignis? }],
  summe: { ursache: { n, volumen } },
  zuwachsfaktor: { art: Faktor 0..1 },        // nur Rückgabe, siehe Dürre
  ereignisse: { grosssturm, grossschnee /* mit typ */, mittelsturm, nonne, spaetfrost, brand, liegendFichte,
    kaefer: { druck, befallsanteil, generationen, disposition,
              befallen /* m³/ha */, vorratBefallsfaehig /* m³/ha */, nester /* [{ x, y, n, ids, ausQuelle }] oder null */ } },
  zustand: { kaefer: { aVorjahr, gVorjahr, disposition, liegendVorjahr, nester?, bruchVorjahr? } } }
// im Nestbetrieb tragen Käfer-Abgänge zusätzlich nest (Index in ereignisse.kaefer.nester)
```

`ursache` ∈ `sturm`, `schneebruch`, `borkenkaefer`, `duerre`, `waldbrand`, `eschentriebsterben`, `nonne` (Stand 5).
Innerhalb eines Jahres nimmt keine Ursache mehr Stämme, als nach den vorherigen übrig sind. Die Reihenfolge ist
Sturm → Schneebruch (Winter) → Buchdrucker (nutzt das frische Bruchholz) → Dürre → Waldbrand → Esche → Nonne.

`info` aus `regionJahr` enthält seit Stand 5 zusätzlich `mittelsturm`, `sturmGrundlastFaktor`, `nonne`
(`{ phase, jahre }`), `spaetfrost`, `klimapfad`, `klimaDelta`, `grossschnee.typ` und `duerre.htiAusloeser`.
Ob der Kern die Abgänge vor oder nach seiner eigenen Sterblichkeit anwendet, entscheidet er. Der Anteil `anteil`
bezieht sich auf den Baum zu Jahresbeginn.

**Winter- und Sommerteil (22.12.2026).** Für Aufrufer mit laufender Zeit lässt sich `bestandJahr` in seine zwei
Hälften teilen, ohne dass sich etwas ändert:

```js
const w = bestandWinter({ bestand, info, kontext, zufall, optionen });            // Sturm, Schneebruch
// … Winterabgänge anwenden, Zeit vergeht; w ist reines JSON …
const s = bestandSommer({ bestand /* wie vor dem Winter */, winter: w, info, kontext, zustand, aktionen, zufall /* derselbe Strom, fortgesetzt */, optionen });
```

`w` liefert `{ jahr, abgaenge, summe, sturmholzFichte, getroffen }`, `s` die Sommerabgänge (Käfer, Dürre, Brand,
Esche, Nonne) mit `summe`, `zuwachsfaktor`, `ereignisse` und `zustand` wie `bestandJahr`. `bestandSommer` rechnet die
übrig gebliebenen Stämme aus dem Bestand vor dem Winter und den Winterabgängen nach; darum braucht es den Bestand
**vor** dem Winterschaden. `bestandJahr` ist jetzt genau diese Abfolge; Winterteil + Sommerteil ergeben Abgang für
Abgang dasselbe (Test `test/phasen.test.js`, Jahre 2007, 2018, 2019 mit Nestern und Aktionen, Sommerteil auf einer
Kopie und mit dem Winterteil über JSON). Die Schadensrechnung selbst ist unverändert.

## Verhältnis zur Grundsterblichkeit des Kerns (keine Doppelzählung)

Der Kern rechnet seine Sterblichkeit mit der BWI-Absterberate 2012–2017 (Faktor 0,536 gegenüber 2012–2022).
Die Kalamitätsjahre 2018–2022 sind damit herausgerechnet. Die Ereignisse kommen obendrauf. Dass das nicht doppelt
zählt, hat drei Gründe:

1. **Die Raten der Ereignisse stammen aus dem Schadholz der Einschlagsstatistik.** Schadholz wird eingeschlagen.
   In der BWI erscheint es als *genutzt*, nicht als *abgestorben*. Die Kalibrierung des Kerns behandelt genutzte
   Bäume als zensiert. Das Schadholz steckt also nicht in der Grundsterblichkeit. Überlappen kann nur der Teil
   der Ereignisopfer, der im Wald bleibt. In ruhigen Jahren ist das wenig.
2. **Der endemische Buchdruckerbefall** (Befall 2002 ÷ Fichtenvorrat, im Modul in Efm o. R. gerechnet, siehe Buchdrucker;
   Kennzahl in Vfm `em-buchdrucker-befall-endemisch-anteil-th`) gehört zur Grundsterblichkeit. Das Modul meldet nur den Befall darüber.
3. **Eschentriebsterben:** Von der Ausfallrate 4,3 %/a wird die ALH-Grundsterblichkeit 2012–2017 abgezogen.

Die Prüfung `test/doppelzaehlung.test.js` vergleicht Kern + Ereignisse mit dem beobachteten Gesamtverlust.
Dieser ist abgestorben plus zusätzlich genutzt gegenüber 2012–2017 (BWI-Teilperioden je Art,
`simulation/kern/koeffizienten.json`). Ergebnisse stehen in `PRUEFBERICHT.md`.

Die Raten verhalten sich so zueinander (Stammzahl, %/a, Thüringen BWI):

| | 2012–2017 | 2017–2022 |
|---|---|---|
| Kern (Grundsterblichkeit) | Rate 2012–2017 | Rate 2012–2017 |
| Ereignisse | klein (Sturm-Grundlast, Käfer über endemisch) | Kalamität |
| beobachtet abgestorben | = Kern | Rate 2017–2022 |
| beobachtet zusätzlich genutzt (Schadholz) | – | Fichte +1,1 %/a, Buche +0,2 %/a, übrige Arten weniger genutzt |

## Witterung und Hitze-Trocken-Index

Datengrundlage sind die Gebietsmittel des DWD für Thüringen, Juni–August 1961–2026: Niederschlag
`em-dwd-th-niederschlag-sommer-reihe` und Temperatur `em-dwd-th-temperatur-sommer-reihe` (Lizenz CC BY 4.0,
Steckbrief `dwd-2026-gebietsmittel-sommer`).

```
HTI = max(0, −(N − N̄)/σN) + max(0, (T − T̄)/σT)        Bezug 1991–2020 (aus der Reihe berechnet)
```

Die Gewichte sind eine Spielannahme (`hti-gewichte`). Einige Werte: 2003 4,0 · 2018 4,5 · 2019 3,4 · 2022 4,2 ·
2026 2,8. Die übrigen Jahre seit 1990 liegen unter 3.

**Generator** (`erzeugeWitterung(jahr, grad, zufall, { klimapfad, lage })`): Er zieht ganze Sommer mit Zurücklegen
aus der Periode des Schwierigkeitsgrads (`witterung-perioden`) und verschiebt sie nach dem Klimapfad. Ziel ist das
Mittel 1991–2020 plus Pfadänderung; der gezogene Sommer behält seine Abweichung vom Mittel seiner Periode
(Temperatur additiv, Niederschlag als Verhältnis). Die Sommertemperatur steigt um die Änderung des Jahresmittels
(`klima-sommerdelta-aus-jahresdelta`). Ein eigenes Klimamodell kann statt des Generators Witterungsjahre liefern.

**Klimapfade** (Stand 5, `klimapfade.js`, Herleitung in `wissen/geodaten/klimaprojektionen-naturraeume-thueringen.md`,
Status Schätzung), Änderung gegenüber 1991–2020:

| Pfad | Grundlage | Temperatur 2050er / 2080er (Mitte) | Sommerniederschlag 2080er |
|---|---|---|---|
| keiner | beobachtete Sommer | 0 | 0 |
| schwach | GERICS RCP2.6, Mittel der 22 Kreismediane, −0,79 K auf 1991–2020 (`klp-gerics-*-rcp26-*`, `klimapfad-umrechnung-1971-2000`) | +0,5 / +0,4 K | +2 % |
| mittel | GERICS RCP4.5 (`klp-gerics-*-rcp45-*`) | +0,8 / +1,2 K | 0 % |
| stark | DWD-Referenz-Ensemble, SSP3-7.0, je Jahrzehnt (`klp-pfad-ssp370-th-*`) | +1,4 / +2,6 K | −3 % |

Zwischen den Stützpunkten linear ab 0 im Jahr 2005 (`klimapfad-nullpunkt`); danach „schwach“ konstant, „mittel“
mit halbem, „stark“ mit vollem Trend bis 2100 (`klimapfad-fortschreibung`, Trend der Pfadmitte auch für die
Ränder). Der Sommerniederschlag von „stark“ wird über drei Jahrzehnte geglättet (`klimapfad-niederschlag-glaettung`).
Die Lage im Ensemble folgt dem Grad: `oben` = P85 Temperatur und P15 Niederschlag, `unten` umgekehrt. Voreinstellung
(`klimapfad-grade`): Lehrjahre und Realistisch „keiner“, Klimakrise „stark“; frei wählbar mit
`mitKlimapfad('realistisch', 'mittel')`. Der Pfad wirkt über HTI und Generationen auf Buchdrucker, Dürre und Brand.
Die ReKIS/MDK-Werte (RCP8.5, `geo-proj-mdl-rcp85-*`) sind kein Pfad mehr, sondern oberer Prüfwert
(test/stand5.test.js); die ReKIS-Kreiswerte zu Sommerniederschlag und heißen Tagen 2071–2100 sind umstritten.

**Buchdrucker-Generationen**: Mit Tageswerten (`witterung.tage`, Stand 5) rechnet `phaenologie.js` ein
vereinfachtes PHENIPS (siehe Abschnitt Buchdrucker). Mit `generationenJeStufe` (Stand 6) gelten diese Zahlen. Mit
`gradtage` (Tagesmittelsumme) gilt g = (Gradtage − 45) / 557 (`gradtage-tagesmittel-bis-befall`; bis Stand 5 wurden
fälschlich 140,3 abgezogen, das ist eine Summe von Tageshöchstwerten; ohne Winterruhe). Sonst gilt g = 2 + (T + Offset − T̄) / (T₂₀₁₈ − T̄), begrenzt auf 1..3
(`generationen-bezug`). Der Offset der Höhenstufe ist −1,2 K submontan (Hainich) und −2,1 K montan
(Mittlerer Thüringer Wald) gegen das Landesmittel (`temperatur-offset-hoehenstufe`).

## Sturm

1. **Grundlast**, jedes Jahr, je Baum:
   `p = r_G / V_G · f_H(h) / 0,75 · f_Standort · f_Laub`
   - r_G ist das Sturmholz je ha der Gruppe 2020–2025: Fichte 1,07, Kiefer/Lärche 0,18, Buche/sLh 0,12 m³/(ha·a)
     (`rn-wind-je-ha-*`; seit 20.12.2026 mit der berichtigten Fichtenfläche, vorher 0,97 und 0,13). Die Zuordnung steht in `sturm-artgruppen`.
   - V_G ist der Vorrat: Fichte 384 (`wt-fichte-vorrat-bwi3`), sonst 325 m³/ha (`vorrat-bwi4-th`, `vorrat-bezug-nicht-fichte`).
   - f_H steigt linear von 0,5 bei 20 m auf 1 bei 30 m (`rn-sturm-oberhoehe-*`, `sturm-hoehenfaktor-*`).
   - f_Standort: vernässt ×1,5; aufgelichtet oder Rand ×1,35 (bis Stand 7: 1,5; Bundeswaldinventur 1,41, Bereich
     1,12–1,77, `rs-bwi-sturm-fichte-entnahme-or`).
   - f_Laub: 1 (`sturm-faktor-laubholzbeimischung`). Bis Stand 7 galt ×0,75 für Nadelbäume in Beständen mit mindestens
     10 % Laubholz; die Bundeswaldinventur zeigt keinen Schutz (1,07; 0,87–1,30).
   - Die Exposition wirkt im Sturm nicht; auch die Inventur zeigt am Westhang keinen Effekt.
2. **Großsturm** mit 0,05 je Jahr: vier Stürme ab rund 1 Mio. fm in 80 Jahren
   (`em-grosssturm-haeufigkeit-1946-2025-th`).
   - Die Schwere stammt aus einem gezogenen dokumentierten Sturm: 1990 1,0, Kyrill 3,0, Friederike 0,925 Mio. fm.
   - Die geschädigte Fläche beträgt 2,1 % des Holzbodens × Menge/3,0 (`rn-kyrill-flaechenanteil-holzboden-th`).
     Ein Bestand wird mit dieser Wahrscheinlichkeit × (Sturmrate des Bestands ÷ Landesmittel 0,42 m³/ha) getroffen.
   - Im getroffenen Bestand fallen 273 m³/ha, höchstens der Vorrat (`em-kyrill-schadholz-je-ha-schadflaeche-th`).
   - Das Fichtensturmholz eines Großsturms (88,5 % Fichte, `em-kyrill-fichtenanteil-schadholz-th`) geht in die Käferdynamik der Region.

3. **Mittelstarker Sturm** (Stand 5, `grossereignisse.js`): mit 0,35 [0,3–0,4] je Jahr
   (`gx-mittelsturm-haeufigkeit-2010-2020-th`, Schätzung aus Xynthia, Niklas, Herwart, Sabine) eine Landessumme
   gleichverteilt in 0,13–0,29 Mio. fm (`gx-mittelsturm-spanne-2010-2020-th`). Schadbild Einzel- und Nesterwürfe,
   deshalb kein Flächentreffer, sondern ein Faktor auf die Grundlast dieses Jahres:
   `f = 1 − E[M]/r + M/r` (M und E[M] je ha Holzboden, r = 0,42 m³/ha). Im Mittel bleibt die Grundlast gleich
   (`sturm-grundlast-mittelsturm`), ruhige Jahre liegen bei ×0,67, Sturmjahre bei ×1,4–2,0. `info.sturmGrundlastFaktor`.

Die Schadform ist `wurf_bruch`, weil Wurf und Bruch ohne Beleg nicht getrennt werden. Die logistischen
Sturmmodelle (Albrecht 2009 u. a.) werden nur beschrieben, ihre Koeffizienten nicht verwendet (Lizenz ungeklärt).

## Buchdrucker

Stand 6 (2026-12-23): Die Wärmesumme bis Schwärm- und Befallsbeginn zählt jetzt wie in der Originalarbeit
Tages**höchst**werte; Stand 5 zählte Tagesmittel und ließ den Käfer 23 bis 31 Tage zu spät einbohren. Die
Entwicklung der Brut rechnet wahlweise mit Lufttemperatur, Rinde im Bestand oder besonnter Rinde (`rinde`:
`'luft'`, `'bestand'`, `'besonnt'` mit `strahlungsanteil`). PRUEFBERICHT.md, Abschnitt 12.

Stand 5 (2026-12-22): **Phänologie aus Tageswerten** (`phaenologie.js`, vereinfachtes PHENIPS, `phenips-tageswerte`). Wärmesumme ab 1. April über 8,3 °C bis 38,9 °C (`buchdrucker-entwicklung-untergrenze`,
`-obergrenze`); Schwärmbeginn bei 60,5 Gradtagen (`buchdrucker-gradtage-schwaermbeginn`), Befallsbeginn bei 140,3
(`buchdrucker-gradtage-befallsbeginn`), beide nur an Tagen mit Höchstwert über der Flugschwelle 16,5 °C
(`buchdrucker-flugschwelle`) und im Frühjahr ohne Tageslängenbedingung (Faktencheck: Schwärmbeginn hängt an
Temperatur und Wärmesumme). Eine Generation braucht 557 Gradtage, Geschwisterbrut ab 50 %
(`buchdrucker-geschwisterbrut-waermesumme`). Neue Bruten nur bei Tageslängen ab 15 h im Tiefland
(`fc-c-buchdrucker-diapause-krit-tageslaenge-tiefland`) bzw. 14,5 h im Bergland (`buchdrucker-diapause-tageslaenge`,
`diapause-tageslaenge-hoehenstufe`); Tageslänge astronomisch (`tageslaenge-astronomisch`) oder geliefert.
Rückgabe: `vollstaendig` (fertige Generationen), `angelegt` (dazu eine begonnene mit mindestens 60 %, die überwintern
kann, `buchdrucker-ueberwinterung-mindestentwicklung`) und `wirksam` (stetig, für die Vermehrung). Ohne Tageswerte
bleibt alles wie bisher. Die Behauptung „50–100 Käfer töten eine Fichte“ verwendet das Modul nicht; es rechnet mit
Befallsdruck auf Bestände, nicht mit Käfern je Baum (Abwehrschwelle etwa 200 Käfer, `fc-y-abwehrschwelle-kaefer-je-baum`,
Schätzung, nur zur Erläuterung).

Stand 4 (2026-12-20): Erneuerung der Disposition (neue Wellen nach der Kalamität), Befallsnester im Bestand,
Nachbarbefall zwischen Beständen; Einzelheiten und Vorher-nachher-Vergleich in PRUEFBERICHT.md, Abschnitt 8.
Stand 3: Klumpung zwischen den Beständen, Einheit Efm o. R., Verzugsregel auch im Bestand.
Stand 2 teilte die Region in drei Höhenstufen; Stand 1 rechnete sie als ein Feld (Gipfel 2019 statt 2023).

**Region** in drei Höhenstufen k (planar-kollin, submontan, montan); Mengen in Mio. Efm o. R.
(`kaefer-befall-einheit`):

```
S_t   = max(min(HTI_t, HTI_max), λ·S_{t−1})                 Trockenstress mit Gedächtnis, HTI gedeckelt
L_k   = Fichtensturmholz_t · H_k/ΣH + Grundlast · φ_k        frisches liegendes Fichtenholz; Grundlast = 1,07 m³/ha × 168.774 ha
B_k   = V_k,t−1 + (1 − s)·[ψ·L_k,t + (1 − ψ)·L_k,t−1]        Brutpool (Vorjahresbefall + nicht aufgearbeitetes Holz)
d_k   = B_k / H0_k ;  d̄ = ΣB / ΣH0                           Käferdichte der Stufe und des Landes
G_k   = ω·g_k,t−1 + (1 − ω)·g_k,t                            wirksame Generationen
R_k   = (r0 + rS·S + rD·d_k) · rg^(G_k − 2) · exp(−δ·d̄)
X_k   = R_k·((1 − m)·d_k + m·d̄)                              Druck auf einen Bestand mittlerer Disposition
a_k   = 1 − exp(−e) · [(κ + Λ_k)/(κ + Λ_k + X_k)]^κ ;  V_k = a_k·H_k ;  Λ_k ← Λ_k + X_k
H_k  ← H_k − V_k − L_k + Wiederaufbau (nach 30 Jahren, k = 11,5/384 je Jahr, höchstens bis H0_k)
```

- **Klumpung** (`kaefer-klumpung`): Jeder Bestand hat eine feste Befallsdisposition z, über die Bestände
  gammaverteilt mit Mittel 1 und Form κ. Ein Bestand erleidet den Druck z·X_k. Nach dem aufsummierten Druck Λ_k
  sind die überlebenden Fichten wieder gammaverteilt, Gamma(κ, Rate κ + Λ_k), mit mittlerer Disposition κ/(κ + Λ_k).
  Daraus folgt a_k geschlossen: Der Regionalwert ist genau das Mittel über die Bestände. Stark disponierte Bestände
  fallen zuerst ganz, der Rest ist weniger disponiert; der Befall bricht ein, ohne dass der Vorrat erschöpft ist.
  κ → ∞ ergibt das Mittelfeldmodell von Stand 2. Nachwachsender Vorrat hat wieder die mittlere Disposition 1.
- **Erneuerung** (Stand 4, `kaefer-dispositionserneuerung`, ρ = 0,1/a, Spielannahme): Jedes Jahr erhält der Anteil
  1 − e^−ρ des befallsfähigen Vorrats eine neue Disposition aus Gamma(κ, κ) – Herde wandern, neue Ränder entstehen.
  Die überlebende Disposition ist damit eine Mischung von Gammaverteilungen `komp = [{ w, Lam }]` (höchstens 24
  Teile); a_k = 1 − exp(−e)·Σ w·[(κ + Lam)/(κ + Lam + X_k)]^κ, jeder Teil erhält Lam + X_k. Belege: Wellenabstand
  8–16 Jahre (`em-kaefer-wellen-abstand-mitteleuropa`), nur gut ein Drittel der Nester wächst weiter
  (`em-buchdrucker-nest-weiterwachsen-anteil-npbw`); ρ selbst ist nicht gemessen.
- e: endemischer Befall = Befall 2002 ÷ Fichtenvorrat in Efm o. R. (0,0068 ÷ (64,9 × 0,8) = 1,31·10⁻⁴; bis 20.12.2026
  mit 71,7 Mio. m³: 1,19·10⁻⁴; Stand 2 teilte Fm durch Vfm m. R., wie die Kennzahl
  `em-buchdrucker-befall-endemisch-anteil-th` = 1,05·10⁻⁴).
- φ = 0,02 / 0,40 / 0,58 (`kaefer-fichtenanteil-hoehenstufe`, seit Stand 8 aus der Bundeswaldinventur; vorher 0,2 / 0,4 / 0,4
  ohne Beleg), H0_k = φ_k·H0. Die Stufen sind die natürlichen Höhenstufen der Inventur wie im Kern, nicht feste Meter.
- ψ = 0,25 (`kaefer-sturmholz-brut-sofortanteil`): Nach Sturm steigt der Befall meist erst im Folgejahr
  (`em-befall-nach-sturm-verzoegerung-th`).
- s = 0,5 (`kaefer-sanierung-referenz`): Auch in der Region wird die Hälfte des Sturmholzes rechtzeitig
  aufgearbeitet.
- g_k aus der Sommertemperatur mit dem Temperaturabstand der Stufe (`temperatur-offset-hoehenstufe`).
- HTI_max ist der größte HTI der DWD-Reihe (2018, `gefahren-hti-deckel`).
- rD: Je dichter die Käfer, desto leichter überwinden sie die Abwehr.
- Kalibriert sind H0, r0, rS, rg, λ, m, ω, rD und κ; δ ist fest 0. Obergrenze für H0: 1,2 × Fichtenvorrat in
  Efm o. R. Die Kalibrierung minimiert die Summe quadrierter Log-Abweichungen. Ziele:
  - Stehendbefall 2002, 2004, 2005 und 2018–2024 (`em-buchdrucker-*`, `buchdrucker-befall-2002-th`). Seit 20.12.2026
    sind 2018–2024 einheitlich „Borkenkäfer an Fichte gesamt“ (Buchdrucker und Kupferstecher): 2021–2024 sind laut
    Gegenprüfung so abgegrenzt, 2018–2020 kommen aus der gleich abgegrenzten Reihe
    `em-borkenkaefer-fichte-schadholz-reihe-th` (vorher 2018/2019 Buchdrucker allein). Kein Abschlag; die ruhigen Jahre,
    2025 und 2026 bleiben Buchdrucker-Meldungen;
  - Stand 3: Stehendbefall 2006–2017 aus der Langzeitgrafik (`em-buchdrucker-stehendbefall-reihe-th`), halb gewichtet;
  - 2003 als Spanne 0,33–0,47 Mio. Fm (umstritten);
  - die Teiljahre 2025 und 2026, mit dem Anteil Januar–September 0,82 hochgerechnet;
  - der amtliche Insekten-Schadholzeinschlag der Fichtengruppe 2006–2025 (`hs-schadholz-insekten-fichte-th-reihe`,
    Jahre bis 2017 halb gewichtet). Er wird als ε·((1 − φ_E)·Befall_t + φ_E·Befall_{t−1}) verglichen. Verzug
    φ_E = 0,33 und Verhältnis ε = 0,929 (bis 20.12.2026: 0,27 und 0,944) sind aus der Überlappung von Befalls- und Einschlagsreihe 2018–2024
    geschätzt (`kaefer-einschlag-vergleich`);
  - Stand 3: WZE-Band. Käfer und Sturm allein lassen 2017 → 2025 zwischen 35 % und 40 % des befallsfähigen
    Vorrats stehen (35 % WZE-Überleben, korrigiert um die reguläre Nutzung `em-fichte-regulaere-nutzung-2018-2025-th`;
    `kaefer-wze-band`, Gewicht 100).
- Werte in `kalibrierung.json` (Stand 9, Fichtenanteile der Höhenstufen 0,02/0,40/0,58, mit ρ = 0,1): H0 ≈ 54 Mio. Efm
  (Fichtenvorrat 2022: 51,9), r0 ≈ 0,15, rS ≈ 0,75, rg ≈ 4,8, λ ≈ 0,71, m = 1, ω ≈ 0,32, rD ≈ 41, κ ≈ 0,80; Überleben
  2017 → 2025 0,347; Fehler 10,34 (Stand 7: 10,18). Das kleinere κ heißt: Die Bestände unterscheiden sich stärker.
  Vorher-nachher in PRUEFBERICHT.md, Abschnitte 14.4 und 15.4. Das rg der Eichung (4,8) liegt im Bereich der
  Freilandwerte an stehenden Fichten (0,4 bis 5,7 Töchter je Mutter).
  m = 1 heißt: Die Käfer mischen sich zwischen den Stufen vollständig. Die Stufen unterscheiden sich durch
  Generationenzahl und Vorrat.
- `info.kaefer` behält die Landessummen (dichteVorjahr, L, S, a, dichte, befallMioM3, H) und `stufen[k]` mit a,
  befallMioM3, H, H0, R, X, generationen, gVorjahr, befallDichte, holzDichte, dichte; Stand 3 zusätzlich
  `kappa`, `LamVorher` und `Lam` (Stand 4: Zusammenfassung der Mischung), Stand 4 `komp` und `kompVorher`.

**Bestand**:

```
X = e + z · R_ort · [(1 − κ_e)·Umgebung + κ_e·Eigen]
R_ort    = (r0 + rS·S + rD·d_k) · rg^(G_ort − 2),   G_ort = ω·g_ort,Vorjahr + (1 − ω)·g_ort
Umgebung = befallDichte_k (oder kontext.nachbarBefall) + holzDichte_k        k = Höhenstufe des Bestands
Eigen    = (befallDichte_k + liegendes Fichtenholz_wirksam ÷ befallsfähiger Vorrat) · (1 − s)/(1 − s_ref)
liegendes Fichtenholz_wirksam = ψ · dieses Jahr + (1 − ψ) · Vorjahr          Verzugsregel wie in der Region
p_Baum   = (1 − exp(−X) − e) · w(BHD)          w = 0 unter 15 cm, 1 ab 25 cm
```

- z: Disposition des Bestands. `kontext.kaeferDisposition` (bleibt fest), sonst aus dem Zustand des Vorjahrs, sonst
  beim ersten Aufruf gezogen aus der Verteilung der überlebenden Fichten der Stufe (Stand 4: Mischung `kompVorher`;
  eine Zufallszahl, Inversion). Stand 4: Mit Wahrscheinlichkeit 1 − e^−ρ je Jahr wird z neu aus Gamma(κ, κ) gezogen
  (eine Zufallszahl je Jahr). Mit Landesmittel-Aktionen ist das Mittel über viele Bestände der Befallsanteil
  der Region (Prüfung `kaefer.test.js`).
- Stand 3: Der eigene Befall des Vorjahrs (`aVorjahr`) wirkt nicht mehr auf den Druck; das beständige eigene
  Risiko steckt in z. `aVorjahr` wird weiter zurückgegeben.
- κ_e = 0,5 (`kaefer-anteil-eigenpopulation`), s_ref = 0,5 (`kaefer-sanierung-referenz`).
- Der Bestand merkt sich `zustand.kaefer` mit `gVorjahr`, `disposition` und `liegendVorjahr`.
- Fehlen `stufen` in `info.kaefer` (ältere Aufrufer), rechnet der Bestand wie in Stand 1 (z = 1).
- **Nester** (Stand 4, `optionen.nester`, `nester.js`): Die Zahl M der Käferbäume kommt aus denselben
  Einzelwahrscheinlichkeiten wie ohne Nester; die M Bäume werden in Nester gelegt. Nestgröße lognormal, Median 4,5
  Bäume, σ 1,63, höchstens 700 (`kaefer-nestgroesse`, nach Tatra, Schweden, NP Bayerischer Wald). Keim mit Anteil
  0,964 (`kaefer-nest-anteil-nahe-quelle`) nahe einer Quelle (Nester des Vorjahrs, frisch geworfene/gebrochene Fichten),
  Abstand aus dem Ringkern bis 500 m; sonst ein zufälliger befallsfähiger Baum. Ringkern (`kaefer-ausbreitung-kern`):
  65,7 % des Neubefalls innerhalb 100 m, 96,4 % innerhalb 500 m, Rest bis 1.094 m, im Ring flächengleich verteilt
  (Kautz et al. 2011; Doležal et al. 2016). Nest = Keim und seine nächsten befallsfähigen Nachbarn.
- **Nachbarbefall zwischen Beständen** (Stand 4): `nachbarBefall(bestaende, info)` nimmt je Bestand eines Reviers
  `{ id, x, y /* Mittelpunkt, m */, flaeche /* ha */, vorrat, befallen /* je ha, z. B. aus ereignisse.kaefer */,
  hoehenstufe }` und gibt eine `Map` id → `{ nachbarBefall, abdeckung }`. Gewicht eines Nachbarn = Fläche × Kerndichte
  im Abstand der Mittelpunkte; den vom Revier nicht abgedeckten Teil des Kerns füllt die Befallsdichte der
  Höhenstufe aus `info`. Den Wert übergibt der Aufrufer im Folgejahr als `kontext.nachbarBefall`.
- Liegendes Fichtenholz, Spieleraktionen und Arten wie in Stand 1. Der Kupferstecher an jungen Fichten ist
  nicht eigens abgebildet; seit 20.12.2026 stecken seine Mengen in den Kalibrierzielen 2018–2024 (siehe oben), der
  gemeldete Käferabgang ist also im Kalamitätszeitraum „Borkenkäfer an Fichte gesamt“, aber nur an Bäumen ab 15 cm. Volumen der Abgänge in der Einheit der Volumenfunktion (Vfm m. R.); für den Vergleich mit
  der Einschlagsstatistik × 0,8 (`wm-efm-vfm-verhaeltnis`).

## Dürre und Hitze

```
D_t = max(0, HTI_{t−1} − θ) + μ·D_{t−1}            Wirkung im Folgejahr, abklingend
p_Baum = q·D_t / 325 · w_Art · f_SWB · f_Lage
```

- Stand 8, f_Lage nur Buche (`lagefaktorBuche`): Hangneigung, `f = 1,33^((Neigung − 14,5°) / 10°)`, über 37° nicht
  weiter steigend (`duerre-neigung-buche`). `kontext.hangneigung` steht in % wie `gelaende.hangneigung` aus
  `bestandWerte` des Geländemoduls; ohne Angabe gilt 1. Im Mittel der Thüringer Buchen ist der Faktor 1, die Eichung
  bleibt gültig. Beleg: Bundeswaldinventur, sechs Länder, 1,33 (1,17–1,52); in Thüringen allein nicht gesichert.
- Exposition, Kuppe, Rand und Auflichtung ändern die Dürrerate nicht mehr (`duerre-faktor-exposition-buche` 1, vorher
  zusammen höchstens 1,5). Der Rechenweg samt Halbierung in Extremjahren bleibt, damit sich die Spanne prüfen lässt.
- θ, μ und q sind kalibriert auf das Trockenheits-Schadholz Buche/sLh 2020–2025
  (`em-trockenheit-je-ha-buche-slh-reihe-th`) und die Altbuchen 2019 (1,05 Mio. Fm ÷ 199.892 ha,
  `buche-altbuchen-duerre-2019-th`, `rn-flaeche-buche-slh-2022-th`). Ergebnis: θ = 4,1, μ = 0,3, q ≈ 13,0 m³/ha
  (bis 20.12.2026 mit 181.960 ha und der alten Reihe: 14,3). Schäden entstehen also nur
  nach Sommern wie 2003, 2018 und 2022.
- w_Art ist das Verhältnis der zusätzlichen Absterberate 2017–2022 je Art zur Buche (BWI-Teilperioden;
  `duerre-artgewichte`). Fichte ist 0, weil ihr Trockenschaden über den Buchdrucker läuft.
- f_SWB: Klassen nach den Schwellen `et-trockenstress-swb-schwelle-*` mit 0,5 / 1 / 2.
- Stand 2: Unterdrückte Bäume (BHD unter 0,5·Dq des Bestands) erhalten einen Zuschlag, der zur Rate oben
  hinzukommt (`duerre-unterdrueckte`):
  `(3,15 − 1) × 0,26 %/a ÷ 0,75 × D_t ÷ D̄_2016–2022`, mit D̄ = 0,079 (`kalibrierung.json`, `duerre.mittelD`).
  Beleg: Übersterben im Hainich in der Dürreperiode, vor allem unter halbem Dq
  (`kk-sterben-hainich-2016-2022-verhaeltnis-bwi`). Im Jahr nach 2018 (D ≈ 0,39) sind das 3,7 %/a.
  Stand 5: Mit `kontext.nutzung = 'bewirtschaftet'` entfällt der Zuschlag (im Wirtschaftswald starben anteilig
  mehr herrschende Buchen, `meyer-2022-management-buchensterben-duerre`); ohne Angabe gilt er wie bisher.
- Der HTI für D ist gedeckelt (`gefahren-hti-deckel`). Historisch ändert das nichts.

**Zuwachsfaktor** (nur Rückgabe):

```
f = 1 − min(0,42, 0,315 · HTI / HTI₂₀₁₉)
```

- Mitte und Grenze von `et-zuwachsanomalie-2019-spanne`.
- Douglasie: 1 − min(0,66, 0,66 · HTI / HTI₂₀₂₂) (`et-zuwachsanomalie-douglasie-2022`).
- Der Faktor gilt gegenüber einem Normaljahr und passt nur zum Zuwachsniveau 2002–2012 des Kerns. Das Niveau
  2012–2022 enthält die Trockenjahre schon im Mittel und würde doppelt mindern.

## Waldbrand

Stand 2: Das Brandmodell sieht den gedeckelten HTI (`info.htiGefahr`, `gefahren-hti-deckel`).

```
Brände je 1.000 ha  n = cN·exp(βN·HTI)       Fläche je Brand  A = cA·exp(βA·HTI)
P(Brand im Bestand) = 1 − exp(−n·F/1000·w)    w = Σ Grundflächenanteil · (Nadel 1,98 | Laub 0,034)
```

- β sind so bestimmt, dass die Mittel 2018–2025 und 2010–2017 im Verhältnis der Spannen stehen
  (`rn-waldbrand-je-1000ha-2010-2025-th` 0,037 → 0,076; Fläche je Brand aus `rn-waldbrand-flaechenanteil-2010-2025-th`).
- c sind so bestimmt, dass das Mittel 2010–2025 die Werte 0,056 Brände/1.000 ha und 0,0025 %/a trifft.
- Die Gewichte sind Anteil an der Brandfläche 2025 ÷ Anteil am Holzboden (`em-waldbrand-nadelholzanteil-flaeche-2025-th`
  ÷ `em-nadelholzanteil-holzboden-th` = 98,3 ÷ 49,7; bis 20.12.2026 mit 53,1 %: 1,85 und 0,036).
- Die Brandfläche ist exponentialverteilt, höchstens 82,5 ha (`waldbrand-einzelbrand-max-th`) und höchstens
  der Bestand. In ihr gilt Vollschaden.

**Zahl der Brände aus dem Brandwetter** (Stand 7, wahlweise, Vorgabe aus; `brandzahl.js`):

```
n = f · Σ_Tage r(Stufe)        Brände je 1.000 ha und Jahr, je Höhenstufe
```

- r sind Brände je Million Hektar und Tag bei Gefahrenstufe 1–5, aus 216 Thüringer Einzelbränden 2015–2022
  (`wbg-brandrate-*`, `brandzahl-raten`). Das Bergland rechnet mit den Raten und Stufengrenzen Ostthüringens.
- f = 1,23 (`kalibrierung-brandwetter.json`) gleicht das Landesmittel der Sommer 2010–2025 auf 0,056 Brände/1.000 ha ab,
  denselben Wert wie im Jahresmodell.
- Die Zahl **ersetzt** n aus dem HTI. Sie kommt nicht dazu, denn das Tageswetter trägt den Dürresommer schon in sich.
- Die Fläche je Brand bleibt A = cA·exp(βA·HTI): Sie folgt der Gefahrenstufe nicht.
- Schalter ist das Feld `braendeJe1000Ha` im Witterungsjahr (`witterungMitBrandwetter`).
- Grenzen: Extremjahre werden unterschätzt (2022: 55 statt 72 Brände), ruhige überschätzt. Über das ganze Klima
  „Realistisch“ liegt die Zahl 29 % über dem Jahresmodell, im Pfad „stark“ um 2085 16 % darunter. Im Bergland brennt es
  rund 2,4-mal so oft wie im Jahresmodell, das keine Regionen kennt. PRUEFBERICHT.md, Abschnitt 13.2.

## Schnee-/Eisbruch

- **Grundlast**: 0,017–0,024 m³/(ha·a) (`rn-schnee-je-ha-holzboden-2024-2025-th`) ÷ 325, verteilt nach
  Baumgewicht ÷ 0,5. Das Baumgewicht ist das Produkt aus:
  - Höhe 6–15 m: 1, sonst 0,3;
  - Nadelholz 1, Laubholz 0,2;
  - min(1, h/d ÷ 100);
  - Lage 350–900 m: 1, sonst 0,1 (`schnee-*`).
- **Großereignis** mit 0,025 je Jahr (1980 und 1981 in 80 Jahren, `em-grossschnee-haeufigkeit-1946-2025-th`,
  Schätzung). Stand 5: zwei getrennte Typen (`nassschnee-typen`, `wissen/ereignisse/ereignis-schneebruch-1980-1981.md`):

  | Typ | Vorbild | Menge | Lage |
  |---|---|---|---|
  | `nassschnee-fruehjahr` | 23./24. April 1980, Ostthüringen, teils Kiefer | 1,5 Mio. fm (`schneebruch-1980-schadholz-th`) | alle Lagen |
  | `nassschnee-fruehwinter` | 4.–9. Dezember 1981, Thüringer Wald, Schiefergebirge | 5 [4–5,4] Mio. fm nach Grad (`schneebruch-1981-schadholz-th-spanne`, umstritten) | Schneelage 350–900 m |

  Im getroffenen Bestand fallen bis 180 fm/ha (`schneebruch-1981-stirnberg-schadholz-je-ha`; bis Stand 4 der
  Kyrill-Wert 273). Die geschädigte Fläche ist Menge ÷ 180, bezogen auf die Fläche, die der Typ treffen kann.

## Eschentriebsterben, Spätfrost

- Esche (`baumart: 'esche'`): Sie fällt mit 4,3 %/a aus (`rn-esche-zusammenbruch-jaehrlich`), abzüglich
  0,35 %/a ALH-Grundsterblichkeit; auf vernässten Standorten ×1,5.
- Spätfrost: `spaetfrost({ schadanteilLaub, schadanteilNadel })` gibt Ausfallanteile der Verjüngung je Art
  zurück. Ein Ereignis gibt der Aufrufer vor, weil der Schadanteil je Bestand fehlt. Stand 5: `regionJahr` meldet
  ein Spätfrost-Extremjahr (Typ Sachsen 2020, 88 % Laubholz) mit 1/30 je Jahr als `info.spaetfrost`
  (`spaetfrost-extremjahr`, Schätzung); die Schwellen nach Austrieb stehen in `ausloeser.js`.

## Nonne (Stand 5)

Spielereignis nach `wissen/ereignisse/ereignis-nonne-1994-1996.md`: Start mit 1/27 je Jahr
(`nonne-wiederkehr-fichte-th`, Schätzung), dann zwei Warnjahre mit Fallenfängen über 1.000 Faltern
(`nonne-warnschwelle-falter`), dann ein Fraßjahr (`nonne-ablauf`). `info.nonne = { phase: 'warnung' | 'frass' }`.
Gefährdet sind Fichtenbestände mit höchstens 30 % Mischung im Alter 30–80 (`nonne-gefaehrdete-bestaende-mischanteil-max`,
`nonne-gefaehrdetes-alter`). Im Fraßjahr wird ein gefährdeter Bestand mit 345 ha ÷ (Fichtenfläche × 0,1) befressen
(`nonne-1994-frassflaeche-fichte-th`), davon 34/345 als Kahlfraß (`nonne-1994-kahlfrass-th`): Alle Fichten sterben,
Ursache `nonne`, Schadform `kahlfrass`. Lichtfraß bleibt ohne Abgang. `kontext.nonneBekaempft` verhindert den
Kahlfraß.

## Ereigniskatalog, Lehrszenario, Hintergrund (Stand 5)

`ereigniskatalog()` listet alle Typen mit Kennungen, Status und Mechanik (`zufall`, `szenario`, `hintergrund`).
Die Nachkriegskalamität 1946 ist kein Zufallsereignis: `szenarioNachkrieg().grosssturm` (1,3 Mio. fm,
`gx-1946-sturmwurf-juni-thw`) wird als Vorgabe `o.grosssturm` an `regionJahr` gegeben; die Folgeschäden entstehen über
Käfer und die Aufarbeitung im Betriebsmodul (Vergleich: 2 Mio. fm 1948, 26.000 ha Kahlfläche 1954). Die
Immissionsschäden um 1989 sind nur Katalogeintrag (Hintergrund für Starts vor 1995, keine Mechanik).

## Ereignisse aus Tageswerten (Schnittstelle, Stand 5)

Seit Stand 6 gibt es einen Tageswetter-Generator (nächster Abschnitt). Die Schnittstelle:

1. **Schwellen als Daten**: `AUSLOESESCHWELLEN` / `ausloeseschwellen()` mit Kennung, Wert, Spanne, Einheit und
   Status für Waldbrand (WBI-Stufe 4 Feuerverbot, 5 Waldsperrung, Saison, Tage ≥ 4 in Gera je Periode), Nassschnee
   (−3 bis +1,0 °C, 40/60 mm in fünf Tagen, Wind, Raureif, Schneelast), Sturm (Böen ab 25 m/s Einzelwurf, ab 29 m/s
   Flächenschaden; Zuordnung Schätzung), Spätfrost nach Austrieb (Buche −1,65 °C Luft in 2 m; Esche und übrige
   Laubbäume −3,2 °C Bodenminimum; Nadelbäume offen) und Dürre (nFK 50/30 %, SMI-Klassen).
2. **Auswertung**: `ereignisseAusTageswerten(tage, { austrieb })` liefert je Jahr Böenklasse, größte
   Nassschneesumme in fünf Tagen mit Klasse, Spätfrostschaden je Art, Tage mit Feuerverbot/Waldsperrung und
   Trockenstresstage. Die Buchdrucker-Phänologie rechnet aus denselben Tageswerten (`witterung.tage`).
3. **Vorgaben an `regionJahr`**: `o.grosssturm`, `o.mittelsturm`, `o.grossschnee`, `o.nonne`, `o.spaetfrost`
   ersetzen die Jahreswürfe (`null` = kein Ereignis, Objekt = Ereignis). Ein späterer Generator übersetzt die
   Klassen aus Schritt 2 in diese Vorgaben, z. B. `nassschneeEreignis('nassschnee-fruehwinter', grad)` bei
   schwerem Nassschnee im November/Dezember in der Schneelage, `{ schadholzMioFm }` für `o.mittelsturm` bei
   Böen ab 25 m/s. Die Zuordnung Tagesklasse → Landesereignis ist nicht belegt; sie muss am Generator so geeicht
   werden, dass die Jahreshäufigkeiten der Kennzahlen (0,025, 0,05, 0,35 je Jahr) erhalten bleiben.
   Waldbrand: seit Stand 7 wahlweise Brandzahl aus den Gefahrenstufen (`witterungMitBrandwetter`).

## Tageswetter, Brandwetter, Schnee, Wasserbilanz (Stand 6)

Alles hier ist wahlweise. Ohne den Import des Zusatzmoduls und ohne die Aufrufe unten ändert sich nichts.

```js
import '…/simulation/ereignisse/zusatz/tageswetter-dwd/index.js';           // Schalter
import { tageswetter, brandwetter, schneedecke, wasserbilanz, witterungMitTageswetter, witterungMitBrandwetter } from '…/simulation/ereignisse/index.js';

const strom = () => erzeugeZufall(startwert + jahr);                        // eigener Strom, nie der des Spiels
const tage = tageswetter(jahr, 'huegelland', strom(), { witterung, ereignisse: { grosssturm, mittelsturm, grossschnee }, zustand });
const brand = brandwetter(tage, { region: 'huegelland' });                  // [{ tag, …, fwi, stufe }]
const schnee = schneedecke(tage, 700, { bezugshoehe_m: 317 });              // cm je Tag in 700 m Höhe
const bilanz = wasserbilanz(tage, 317);                                     // et0, bilanz, summe, defizit je Tag
let w = witterungMitTageswetter(witterung, strom);                          // Käfer: generationenJeStufe
w = witterungMitBrandwetter(w, strom);                                      // Waldbrand: braendeJe1000Ha
```

- **Regionen:** `becken`, `huegelland`, `bergland`, `kammlage`. Mit gleichem Startwert haben alle dieselbe Wetterlage.
- **Tag:** `tag`, `monat`, `monatstag`, `tmittel`, `tmax`, `tmin` (°C), `niederschlag` (mm), `sonne` (h), `strahlung`
  (MJ/m²), `feuchte` (%), `wind`, `boe` (m/s), `schnee` (cm).
- **Verfahren:** Korrelierte Zufallszahlen mit schneller und langsamer Erhaltung werden je Monat auf die gemessene
  Verteilung abgebildet. `tage.zustand` an das Folgejahr gegeben, hält den Jahreswechsel stetig.

**Wer bestimmt was?** Das Jahresmodell führt, das Tageswetter füllt es aus. So wird nichts doppelt gezogen:

| Größe | bestimmt | Tageswetter |
|---|---|---|
| Dürre- und Hitzesommer | `erzeugeWitterung` (zieht ein Witterungsjahr) | Juni–August wird so verschoben, dass Mitteltemperatur und Niederschlag genau dem Witterungsjahr entsprechen; davor und danach klingt die Verschiebung über 31 Tage ab |
| Klimapfad | `klimaDelta` des Witterungsjahrs | ganzes Jahr um die Temperaturänderung verschoben, Tiefstwerte im Winter um 67,5 % davon |
| Großsturm, mittelstarker Sturm, schwerer Nassschnee | Jahreswurf in `regionJahr` | erzeugt solche Tage nie selbst (Böen und Schneemengen gedeckelt); gezogene Ereignisse übergibst du in `ereignisse`, dann steht der Tag im Wetter |
| Waldbrand | `brandRaten(hti)` | liefert Gefahrenstufe und mit `brandtag()` ein Datum; nur mit `witterungMitBrandwetter` ersetzt es die Zahl der Brände. Die Fläche je Brand bleibt immer beim Jahresmodell |
| Buchdrucker | Sommertemperatur | nur mit `witterungMitTageswetter` die Generationen je Höhenstufe |

**Käfer mit Tageswetter:** `generationenJeStufe` wählt den eigenen Käfersatz `kalibrierung-tageswetter.json`. Seit
Stand 8 trifft er die Eichjahre deutlich schlechter als der Weg über die Sommertemperatur (Fehler 13,25 gegen 10,34),
und sein Vorteil bei zurückgehaltenen Jahren ist fast weg (Blöcke 20,4 gegen 21,7). Die Rinde ist so warm wie die Luft,
κ ist fest wie im bisherigen Satz (0,80), die Vermehrung je Generation auf den Laborwert 12 begrenzt (im Freiland weniger, bekannte Abweichung, PRUEFBERICHT.md, Abschnitt 15.3). Vorgabe bleibt aus
(PRUEFBERICHT.md, Abschnitte 13.1 und 14.4). Prüfung außerhalb der Eichjahre: `werkzeug/pruefe_kaefer_tageswetter.mjs`.

**Brandwetter:** FWI nach Van Wagner und Pickett (1985), Saison Tag 60 bis 304, null bei Schneedecke. Eingang sind
Höchsttemperatur, daraus geschätzte Mittagsfeuchte und Tageswind. Die Stufengrenzen 6,1 / 13 / 27,4 / 48,3 sind an
den nachberechneten Gefahrenstufen des DWD geeicht (gerade Jahre 1991–2025, vier Stationen). Für das Bergland gelten mit
`{ region: 'bergland' }` die Grenzen 7,0 / 11,5 / 19,3 / 31,8 (`wbg-fwi-grenze-stufe*-ost`): Schleiz liegt in einer eigenen
Ostthüringer Gefährdungsregion. Das ist aus Daten erschlossen, eine amtliche Karte fehlt. Ohne `region` rechnet
`brandwetter()` wie bisher. Es ist nicht der amtliche Waldbrandgefahrenindex.

**Schnee:** Tagesgradverfahren; `hoehe_m` verschiebt die Temperatur mit dem Höhengradienten `tageswetter-hoehengradient`.

**Bodenfeuchte:** `mitBodenfeuchte(tage, tag => nfk)` setzt Werte eines Bodenwassermodells ein; bis dahin gilt
`defizit` der Wasserbilanz als Vergleichsmaß für trockenes Wetter.

## Schwierigkeitsgrade

Kein Grad multipliziert Raten mit frei gewählten Faktoren. Jeder Grad legt drei Dinge fest: die Witterungsperiode,
die Klimaverschiebung und welcher Wert einer belegten Spanne gilt.

| Grad | Witterung | Klimapfad (voreingestellt) | Spannen |
|---|---|---|---|
| Lehrjahre | Sommer 1961–1990 | keiner | Untergrenze |
| Realistisch | Sommer 1990–2026 (dokumentierte Häufigkeiten) | keiner | Wert der Kennzahl |
| Klimakrise | Sommer 1991–2026 | stark (P85/P15) | Obergrenze |

Der Klimapfad ist eine eigene Rahmenbedingung: `mitKlimapfad(grad, pfad)` kombiniert jeden Grad mit jedem Pfad.

## Grenzen

- Buchdrucker (Stand 4, neu kalibriert am 20.12.2026): Die Klumpung erklärt den Einbruch 2025 mit 35 % überlebendem
  Vorrat; 2026 liegt das Modell beim 3,6-Fachen. 2019, 2020 und 2022 liegen 1,3- bis 1,4-fach zu hoch, 2023/24 zu
  niedrig (0,79 und 0,67), die ruhigen Jahre 2012–2017 etwa halb so hoch wie beobachtet. Die zurückgehaltene Welle
  2003–2009 trifft die vorab festgelegte Summentoleranz jetzt knapp (Faktor 1,98, vorher 2,04; die Verschiebung kommt
  aus der einheitlichen Zielreihe „Borkenkäfer gesamt“, nicht aus besserem Modellverhalten), das schlechteste
  Einzeljahr verfehlt sie weiter (2005 Faktor 5,1). Der Kupferstecher ist nicht abgebildet, steckt aber in den
  Kalibrierzielen 2018–2024. Die Erneuerung ρ ist Spielannahme und der stärkste Hebel auf die Zukunft der Fichte.
  Die Klumpung zwischen Beständen ist schwächer, als Kahlflächen und die Bündelung 2026 nahelegen.
  Siehe PRUEFBERICHT.md, Abschnitte 7, 8 und 9.
- Die Dürre-Artgewichte beruhen auf sehr kleinen BWI-Stichproben (Buche: 8 tote Probebäume 2017–2022).
- Klimakrise extrapoliert die Exponentialansätze (Brand) und die Käfervermehrung über den beobachteten Bereich
  hinaus. Nach 30 Jahren stehen dort (Start 2026) noch 45–60 % der Fichtenstämme, nach 50 Jahren 11–27 %
  (PRUEFBERICHT.md, Abschnitte 8.4 und 9).
- Wurf/Bruch, Kronenfeuer/Bodenfeuer und Eis/Schnee sind nicht getrennt.
- Der Sturm kennt keine räumliche Nachbarschaft zwischen Beständen. Für den Käfer rechnet `nachbarBefall()` sie aus
  Lage und Befall der Bestände eines Reviers (Mittelpunkt zu Mittelpunkt, grob für große Bestände); der Aufrufer
  gibt den Wert über `kontext.nachbarBefall`.
- Stand 5: Die Klimapfade sind 30-jährige Mittel (Status Schätzung); die Jahr-zu-Jahr-Schwankung kommt aus den
  beobachteten Sommern. Der Pfad „schwach“ beruht auf CMIP5 (GERICS), bis der DWD SSP1-2.6 liefert. Nonne, Mittelsturm und Spätfrost-Extremjahr beruhen auf geschätzten
  Häufigkeiten.
