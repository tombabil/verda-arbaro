# Gelände (simulation/gelaende)

Dieses Modul berechnet aus einem Höhenraster die Geländegrößen (Neigung, Exposition, Hangposition, Horizontschutz,
Wärmebelastung, Kaltluftlage, Feuchte-Rangfolge) und leitet daraus Standortfaktoren je Ort ab: Bonitätsfaktor je
Baumart, Spätfrostlage, Sturmfaktor, Käfer- und Dürredisposition, Erntetechnik. Es ändert die übrigen Module nicht;
es liefert Werte, die ein Aufrufer an Kern, Ereignis-, Wirtschafts- und Betriebsmodul übergibt (Abschnitt
„Einsatz in den übrigen Modulen“).

Grundlage sind die Wissenseinträge `wissen/waldbau/standort-aus-dem-relief.md` und
`wissen/klima-schaeden/relief-und-stoerungen.md` mit den Kennzahlen `sr-…`, `rs-…` und `ve-…`.

Stand: erste Fassung (2026-12-20). Wie gut das Modul trifft und wo es schwach ist, steht in
[PRUEFBERICHT.md](PRUEFBERICHT.md).

Reines JavaScript (ES-Module), ohne Abhängigkeiten, läuft in Node (ab Version 22) und im Browser. Kein Zufall, keine
Uhrzeit: Gleiches Raster und gleiche Optionen ergeben dasselbe Ergebnis.

Lizenz: Code AGPL-3.0-only, `annahmen.json` CC BY-SA 4.0.

## Aufbau

| Datei | Inhalt |
|---|---|
| `index.js` | öffentliche Schnittstelle |
| `raster.js` | Rasterformat, Vergröbern, Ausschneiden, Drehen, Statistik |
| `relief.js` | Neigung/Exposition (Horn), Expositionsklasse, TPI und Hangposition (Weiss), Horizontwinkel und Topex, Senkenfüllung, Kaltluftlage, Feuchteindex |
| `strahlung.js` | Wärmebelastung: relative direkte Einstrahlung (eigene Herleitung) |
| `himmel.js`, `himmel.json` | Auf- und Untergang, Dämmerungen, Höhe und Azimut der Sonne; Phase, Auf- und Untergang des Mondes |
| `faktoren.js` | Standortfaktoren je Ort mit Herkunft |
| `gelaende.js` | Gesamtablauf, Faktoren als Raster, Werte je Zelle und je Bestand |
| `zahlen.js` | Zahlenzugriff über Kennungen (Kennzahlen der Wissensbasis, Spielannahmen) |
| `annahmen.json` | Spielannahmen `sa-…` mit Begründung und Belegen der Richtung |
| `werkzeug/lauf.mjs` | Lauf auf einem echten Höhenraster: Verteilungen, Rechenzeit, Bilder |
| `test/` | Prüfungen mit künstlichen Rastern (`node --test` im Modulordner) |

Im Code steht keine Zahl aus der Natur. Jede Zahl kommt über ihre Kennung aus `wissen/zahlen/standort-relief.json`,
`relief-stoerungen.json`, `verfahren-ernte.json` (direkt als JSON-Module geladen, wie im Wirtschaftsmodul) oder aus
`annahmen.json`. Fehlt eine Kennung, bricht der Zugriff mit einer Meldung ab (`FehlendeZahl`). Spielannahmen tragen
den Status `spielannahme`; die astronomischen Größen des Sonnenstands stehen dort mit dem Status `konstante`.

## Rasterformat

```
raster = { breite, hoehe, zelle_m, werte: Float32Array }   // werte zeilenweise, Zeile 0 = Nordrand, Spalte 0 = Westrand; NaN = keine Angabe
```

Exposition in Grad, 0 = Nord, im Uhrzeigersinn (Richtung des stärksten Gefälles). Neigung in Grad.

## Schnittstelle

```js
import { berechneGelaende, standortfaktoren, standortAnZelle, bestandWerte } from './simulation/gelaende/index.js';

const g = berechneGelaende(raster, { zelle_m: 5 });   // Geländegrößen (vergröbert, Standard sa-zellweite = 5 m)
const f = standortfaktoren(g, { gruendigkeitGetrennt: false, hochflaeche: false });   // Faktoren je Zelle
const z = standortAnZelle(g, index);                   // alle Werte einer Zelle, je Wert mit Herkunft
const b = bestandWerte(g, f, zellenDesBestands);       // Werte je Bestand für die übrigen Module
```

**Optionen von `berechneGelaende`:** `zelle_m` (Zielzellweite; `null` = nicht vergröbern), `radien` (TPI-Radien in m,
Standard `sa-tpi-radien` 50/250 m), `hauptwind` (Grad, Standard `sa-sturm-hauptwindrichtung` 247,5° = WSW),
`grenzdistanz_m` (Topex, Standard `rs-sturm-topex-grenzdistanz` 1.000 m), `strahlung` (`{ breiteGrad, tagVon, tagBis,
durchlaessigkeit, diffusAnteil, horizont }`, Standard `sa-strahlung`), `feuchte` (false = Feuchteindex weglassen).

**Rückgabe von `berechneGelaende`** (alle Felder Raster der Länge breite·hoehe des vergröberten Rasters):
`raster`, `neigung`, `exposition`, `expositionsklasse` (Uint8: 0 eben, 1 Schatthang, 2 Sonnhang), `lage` (TPI je Radius
roh und standardisiert, verbunden `z`, talseitig `zTal`, Klassen je Radius), `hangklasse` (Uint8 nach `HANGKLASSEN`:
0 Tal, 1 Unterhang, 2 Ebene, 3 Mittelhang, 4 Oberhang, 5 Rücken), `topexLuv` (`werte` Grad, `reichweite` m),
`waerme` (relative Einstrahlung, Ebene = 1), `senkentiefe` (m), `kaltluft` (Uint8: 0 keine, 1 mäßig, 2 stark),
`feuchte` (`twi`, `rang` 0..1, `einzugsflaeche` m²), `zeitenMs`, `herkunft`.

**Rückgabe von `standortfaktoren`:** `bonitaet` (je Artengruppe des Kerns ein Float32Array, Faktor auf H100),
`sturm`, `kaefer`, `duerre` (Faktoren), `spaetfrost` (Uint8 Kaltluftstufe), `ernte` (Uint8 nach `ERNTEKLASSEN`),
`topexBezug`, `herkunft` (alle verwendeten Kennungen).

**Einzelfunktionen** (alle exportiert): `vergroebern`, `neigungExposition`, `expositionsklasse(n)`, `tpi`,
`lageindex`, `hangklasse(n)`, `horizontwinkel`, `topex`, `luvRichtungen`, `fuelleSenken`, `senkentiefe`,
`kaltluftlage`, `feuchteindex`, `relativeEinstrahlung`, `waermebelastung`, `bonitaetFaktor`, `spaetfrostLage`,
`sturmFaktor`, `dispositionsFaktoren`, `ernteTechnik`.

## Geländegrößen

| Größe | Verfahren | Zahlen |
|---|---|---|
| Vergröbern | Blockmittel, ganzzahliges Verhältnis; Randreste fallen weg, NaN zählt nicht | `sa-zellweite` 5 m |
| Neigung, Exposition | Horn (gewichtete 3×3-Differenzen); am Rand einseitig über die vorhandenen Nachbarn (für Ebenen exakt) | eben bis `sr-ebene-max-neigung` 3° |
| Expositionsklasse | Sonnhang 112,5–292,5°, sonst Schatthang, eben bis 3° | `sr-sonnhang-azimut`, `sr-ebene-max-neigung` |
| Lageindex (TPI) | Höhe minus Kreismittel; zwei Radien; je Radius über das Raster standardisiert; verbunden als Mittel beider z-Werte | `sa-tpi-radien`, `sa-tpi-kombination` |
| Hangposition | Weiss: Rücken > +1 SD, Oberhang +0,5…+1, Mittelhang/Ebene ±0,5 (Ebene bis 5°), Unterhang −1…−0,5, Tal < −1 SD | `sa-tpi-schwellen`, `sr-tpi-ebene-max-neigung` |
| Horizontschutz (Topex) | Horizontwinkel je Richtung bis zur Grenzdistanz (Schritt eine Zelle, bilinear); Summe oder Mittel; Luv-Topex = Summe in Hauptwindrichtung ±15° | `rs-sturm-topex-grenzdistanz` 1.000 m, `sa-sturm-hauptwindrichtung`, `sa-sturm-luv-fenster` |
| Wärmebelastung | direkte Einstrahlung auf die geneigte Fläche relativ zur Ebene, Mai–Oktober, auf Wunsch mit einfacher Horizontabschattung | `sa-strahlung`, `sa-strahlung-astronomie`, `sa-strahlung-horizont` |
| Senkentiefe | Priority-Flood vom Rand (und von NaN-Zellen) aus | – |
| Kaltluftlage | stark: Senke ab 0,5 m oder Tal bis 5°; mäßig: Tal bis 10° oder Unterhang bis 5° (talseitiger TPI = kleinerer z-Wert beider Radien) | `sa-kaltluft` (Schwellen angenommen) |
| Feuchteindex | ln(a / tan β), Mehrfach-Fließrichtungen (Exponent 1) nach Senkenfüllung; **nur Rangfolge, optional, auf Kalk ungeprüft** | `sa-twi` |

**Randbehandlung.** TPI: am Rand zählt nur der Teil des Kreises im Raster. Topex: Der Strahl endet am Rasterrand;
`reichweite` gibt die abgesuchte Strecke an. Ist sie kürzer als die Grenzdistanz, ist der Horizontwinkel eher zu klein
(die Lage zu frei); ohne einen Schritt im Raster ist er NaN. Für brauchbare Werte braucht das Raster in Luv einen Rand
von der Grenzdistanz. Senken: Der Rasterrand gilt als Abfluss; eine Senke, die den Rand berührt, wird nicht erkannt.

**Wärmebelastung, Herleitung.** Sonnenstand aus Breite, Deklination und Stundenwinkel; Einstrahlung je Zeitschritt
= Skalarprodukt von Flächennormale und Sonnenvektor (nur positive Werte, Sonne über dem Horizont), wahlweise mal
τ^(1/sin h); Summe über Mai–Oktober geteilt durch dieselbe Summe für die Ebene. Der Heat Load Index nach McCune & Keon
wird **nicht** nachgebaut (seine Koeffizienten sind urheberrechtlich geschützt und nur beschrieben). Die Größe ist
symmetrisch zu Vor- und Nachmittag; die stärkere Erwärmung am Nachmittag (Südwest) fehlt.

## Standortfaktoren

Jede Funktion gibt `herkunft` zurück: Liste `{ kennung, art: 'kennzahl' | 'spielannahme', status, quelle? }`.

### Bonitätsfaktor (Faktor auf H100 je Artengruppe des Kerns)

Grundlage sind die Thüringer Schätzwerte `sr-bwi-th-<gruppe>-<glied>` (Baumhöhe bei gleichem Alter in %, Glieder
`tal`, `plateau`, `sonnhang`, `schatthang`, `neigung` je 10°). Rechnung auf logarithmischer Skala (die Werte stammen aus
einer Regression der logarithmierten Höhe), Glieder addiert, Produkt gedeckelt:

```
faktor = begrenze( exp( Σ Gewicht · ln(1 + p/100) · Anteil ), Deckel )
```

- **Gewicht** (`sa-bonitaet-gewichtung`): 1, wenn der 95-%-Bereich (Spanne der Kennzahl) null ausschließt; 0,5 bei
  unsicherem Wert mit der erwarteten Richtung (`sa-bonitaet-richtungen`, mit Belegen); 0 bei unsicherem Wert gegen die
  Richtung.
- **Hangposition** (`sa-bonitaet-hangklassen`): Rücken = Plateau-/Kammlage voll, Tal = Tallage voll, Mittelhang und
  Ebene = Bezug. Ober- und Unterhang (in Thüringen nicht erhoben): halber Plateau- bzw. Talwert, höchstens so stark wie
  die belegten Fichtenfaktoren (`sr-fichte-oberhang-faktor` untere Grenze 0,91, `sr-fichte-unterhang-faktor` obere
  Grenze 1,09; bis 20.12.2026 stand dort 1,10).
- **Exposition**: Sonn- bzw. Schatthang gegenüber eben. **Neigung**: je 10°, über 30° nicht weiter
  (`sa-bonitaet-neigung-obergrenze`).
- **Deckel** (`sa-bonitaet-deckel`): 0,80–1,15.
- **Schalter `gruendigkeitGetrennt`** (`sa-bonitaet-boden-getrennt`): Hangposition und Neigung zählen halb, Deckel
  0,90–1,10. Zu setzen, sobald die Gründigkeit aus der Standortskarte eingeht, sonst zählt der Boden doppelt (die
  Thüringer Werte enthalten den Bodeneffekt).
- **Schalter `hochflaeche`** (`sa-bonitaet-hochflaeche`, standardmäßig aus): ebene Zellen mit positivem TPI im großen
  Radius gelten als Hochfläche und erhalten den halben Plateauwert. Breite Hochflächen fallen sonst in „ebene“ und
  bekommen keinen Abschlag.
- Artengruppen (`sa-bonitaet-artzuordnung`): ALH und ALN → Edellaubholz (Esche, Ahorn, Hainbuche, Linde), Tanne und
  Douglasie → Fichte.

### Weitere Faktoren

| Faktor | Rechnung | Herkunft |
|---|---|---|
| Spätfrostlage | Stufe = Kaltluftstufe; gefährdet ab mäßig; `kaelterK` = belegter Unterschied Mulde/Hang in 30 cm (stark) bzw. die Hälfte (mäßig) | `sr-spaetfrost-mulde-gegen-hang-30cm`, `sa-kaltluft`, `sa-spaetfrost-stufen` |
| Sturmfaktor | `begrenze(exp(−k · (T_luv − T_bezug)), 0,5, 2)`, k = 0,05 je Grad, T_bezug = Median des Rasters | `sa-sturm-topex-steigung`, `sa-sturm-kappung`, `sa-sturm-topex-bezug`, `sa-sturm-hauptwindrichtung`, `sa-sturm-luv-fenster` |
| Käfer-, Dürredisposition | `min(1,5; 1 + a_s · s + a_k · k)`; s = Besonnungsgrad (Wärmebelastung über der Ebene, 1 beim 28°-Südhang, nur Sektor SSO–W), k = 1 Rücken, 0,5 Oberhang; Käfer a_s 0,3, a_k 0,2; Dürre 0,3/0,3 | `sa-disposition-besonnung`, `sa-disposition-staerken`, `sr-strahlung-suedhang-28grad` |
| Erntetechnik | Hangneigung in %: bis 25 Gassen, bis 30 Grenze Radmaschinen, bis 40 Traktionsbänder, bis 50 Traktionshilfswinde, darüber Seilkran, ab 60 ohne Rückewege | `ve-fe-gassen-hangneigung-max`, `ve-hang-grenze-radmaschinen`, `ve-hang-grenze-traktionsbaender`, `ve-seil-einsatz-hangneigung`, `ve-fe-rueckewege-ende`, `sa-ernte-spannenwahl` (untere Spannengrenze) |

Der einzelne belegte Sturmkoeffizient des Lothar-Modells (`rs-sturm-topex-koeffizient-luv`) stammt aus einer Quelle
ohne erkennbare Lizenz und wird **nicht** verwendet; nur der Aufbau (Summe zweier Luvrichtungen, Grenzdistanz) und die
Richtung sind übernommen, die Stärke ist eine eigene, runde Spielannahme.

## Flächenarten neben dem Wald (`flaechenarten.js`, `flaechenarten-daten.js`)

Offenland, Gewässer und Feuchtflächen eines Reviers: 94 Flächenarten (Offenland A1–E7 aus dem Überblick
„Flächenarten Thüringen“, Quellen und Fließgewässer Q1–Q15, Stillgewässer S1–S22, Verlandungs-, Feucht- und
Moorflächen F1–F19 aus dem Überblick „Gewässer und Feuchtflächen“). Siedlungsflächen gehören nicht dazu.
Jede Flächenart trägt Kennung, Name, Gruppe, Objektform, Biotoptyp, FFH-Lebensraumtyp, Rote-Liste-Stufe, Schutz,
Rechtsstatus (Wald im Sinne des Waldgesetzes ja/nein), Standort, Sukzessionspfad, Pflegeverfahren, Weidegruppe,
Herkunftskennungen und den Wissenseintrag.

**Datenmodell.** `flaechenarten-daten.js` enthält nur Daten und Kennungen, keine Zahlen. Darin:
`FLAECHENARTEN`, `PFADE` (15 Sukzessionspfade mit 29 Stufen, davon 25 Übergänge und 4 Ereignisse), `RUECKWEGE` (3), `PFLEGEVERFAHREN` (18, mit Wirkung und
Kosten-, Ertrags-, Arbeits- und Förderkennungen als Daten), `WEIDETIERE`, `ZIELBESATZ`, `ZEIGERARTEN` (57) und
`STREITPUNKTE` (10, mit Wahl über Optionen, wo eine Wahl nötig ist). Eine Zeigerart hat je Flächenart eine Rolle
(P Pionier, O Optimum, V Verfall) und Bedingungen `{ g, op, k | a | v, teil, stufe: 'aus' | 'b', sofort }`. `k` ist eine
Kennzahl; ihr Status (belegt, Schätzung) bleibt in der Wissensbasis sichtbar. `a` ist eine Spielannahme `sa-…`.

**Rechnung.** Reine Funktionen, der Zufall kommt nur über die übergebene Funktion `zufall()` hinein:

```js
neuerZustand(art, { zufall, ursprung?, brachejahre?, gehoelz?, entwaessert?, schlamm_cm? }) → zustand
jahrNichtwald(zustand, standort, massnahmen, optionen?) → { zustand, ereignisse, hinweise, herkunft }
drohenderUebergang(zustand, standort, optionen?) → { nach, ereignis, inJahren, ausloeser, hinweis, rechtlichWaldInJahren }
zeigerEignung(id, art, werte, optionen?) → { E: 1 | 0.5 | 0, stufe, gruende, fehlend, sofort }
zeigerErwartet(zustand, standort, umfeld?, optionen?, massnahmen?) → [{ id, name, rolle, E, …, sichtbar }]
zeigerGefaehrdet(zustand, standort, umfeld, massnahmen, optionen?) → [{ id, jetzt, danach, gruende }]
zeigerJahr(vorkommen, eignungen, { abstand_m }, zufall) → { vorkommen, ereignisse }
ausbreitung_m(id), flaechenart(k), fehlendeKennungen()
```

- `standort`: `naehrstoff` ('arm' | 'mittel' | 'reich'), `kalk`, `gruendigkeit` ('flach' | 'mittel' | 'tief'),
  `samenquelle_m` (Abstand zu Samenbäumen), `artenreicheWieseNah`, `entwaessert`. Fehlen Nährstoff oder Gründigkeit,
  gilt „mittel“.
- `massnahmen`: `{ verfahren, anzahl?, monat?, tag?, tierart?, besatz_gve?, zeitraum? }`; Verfahren siehe
  `PFLEGEVERFAHREN`. Andere Handlungen (z. B. `verfuellen`, `aufforsten`, `mahd_brutzeit`) wirken nur in
  `zeigerGefaehrdet` auf Fortpflanzungsstätten.
- `optionen`: `tuempelVerlandung` ('spanne' Standard | 'verfahren'), `gelbbauchunkeWasserdauer` ('streng' Standard |
  'verfahren').

Jede Fläche zieht beim Anlegen einmal ihre Lage in den belegten Spannen (`sa-ofl-streuung`); danach ist jeder Schritt
deterministisch. Wirkung der Pflege: **hält** (Mahd, Mulchen, Beweidung im Richtwert, Brennen, Röhrichtschnitt,
Teichwirtschaft, Ackerbau), **setzt zurück** (Entbuschen bis 40 % Deckung, Roden, Stockhieb, Tümpelpflege, Winterung),
**verschiebt** (Unterbeweidung bremst nur, Ziegen senken die Gehölzdeckung, Düngung) und **Rückwege** (Brache → Wiese,
Hochstaudenbrache → Feuchtwiese, Intensivgrünland → magere Mähwiese, Moordegeneration → Moor nach Grabenverschluss).
Schnitt von Gehölz und Röhricht außerhalb des Waldes ist von März bis September gesperrt; Roden geschützter
Trockengebüsche und trockenwarmer Staudenfluren ist gesperrt. Kosten werden nicht gerechnet.

**Kopplung (beschrieben, nicht verdrahtet).**
- *Kern:* Das Ereignis `wiederbewaldung` (bei C8 oder der Stufe `KERN`) übergibt die Fläche mit Gehölzdeckung und
  Ursprung an den Kern; dort beginnt ein Sukzessionsbestand (`erzeugeBestand`). Das Ereignis `rechtlich-wald` meldet,
  dass der Aufwuchs nach der Frist des Waldgesetzes in der Regel Wald ist.
- *Wild:* Das Wildmodul skaliert seine Kapazität mit `revier.aesungsindex`. Ein Anteil offener Flächen könnte ihn über
  die Winteräsung (`vb-ae-winteraesung-grasland`, `vb-ae-winteraesung-schlagflur`) heben; die Umrechnung fehlt.
  Verbiss bremst die Verbuschung hier nicht, weil keine Rate belegt ist.
- *Wirtschaft/Betrieb:* Kosten-, Förder-, Ertrags- und Arbeitskennungen stehen je Verfahren in `PFLEGEVERFAHREN`
  (z. B. Entbuschen nur lockerer Jungwuchs `olm-entbuschen-jung-40`, geschlossenes Gebüsch `olm-roden-gebuesch-geschlossen`).

Seit der Verzahnung (22.12.2026) gibt `jahrNichtwald` zusätzlich `durchgefuehrt` zurück: die Verfahren, die in diesem
Jahr tatsächlich ausgeführt wurden (ohne abgelehnte, z. B. Entbuschen bei zu dichtem Gehölz). Das Betriebsmodul bucht
nur dafür Pflegekosten und übernimmt bei `wiederbewaldung` die Fläche als Sukzessionsbestand des Kerns.

## Kaltluftsee-Regel (`kaltluftsee.js`, wahlweise)

`kaltluftseeRegel(r, neigung, { radius_m? }) → { see, perzentil, konkav, radius_m, herkunft }`: Geländeregel nach
Lundquist u. a. (2008) mit den belegten Grenzen `sr-kaltluft-max-neigung` und `sr-kaltluft-perzentil-eben`. Sie ist
eine Vergleichsgröße; `kaltluftlage` und die Standardrechnung bleiben unverändert. Der Radius und die Krümmung als
Vorzeichen des Lageindex sind Spielannahme (`sa-kaltluftsee-regel`); die Talachsen-Korrektur der Quelle fehlt.

## Sonne und Mond (`himmel.js`)

```js
import { sonne, mond, uhrzeit } from './simulation/gelaende/index.js';
const s = sonne('2027-06-15', 50.98, 11.03, { zone: 'berlin', stunde: 14 });
// aufgang, untergang, mittag, tageslaenge, buergerlich { beginn, ende }, nautisch { beginn, ende }, hoehe, azimut
const m = mond({ jahr: 2027, tagImJahr: 166 });   // phase 0–1, name, beleuchtet 0–1, aufgang, untergang, hoehe, azimut
uhrzeit(s.aufgang);                               // „5:01“
```

Uhrzeiten sind Dezimalstunden; `zone` ist 1 (MEZ, Vorgabe), eine andere Stundenzahl oder `'berlin'` (mit Sommerzeit).
Ohne Ort gilt Erfurt. `null` heißt: An diesem Kalendertag geht der Mond nicht auf oder unter, oder die Nacht wird nicht
so dunkel. Der Horizont ist eben. Eigener Nachbau der Formeln des U.S. Naval Observatory (Sonne) und von Schlyter
(Mond); Abweichung von den amtlichen Zeiten höchstens eine Minute (PRUEFBERICHT.md, Abschnitt 12). Ein Tag Sonne und
Mond kostet rund 0,6 ms; einmal je Spieltag rechnen und merken. Das Wildmodul nimmt `sonnenaufgang`,
`sonnenuntergang` und `mondanteil` als Eingaben; dafür passen `aufgang`, `untergang` und `beleuchtet`.

## Einsatz in den übrigen Modulen

`bestandWerte(g, f, zellen)` mittelt über die Zellen eines Bestands (Liste der Zellindizes oder Maske) und gibt die
Werte so zurück, wie die vorhandenen Schnittstellen sie lesen. Nachgelesen in `simulation/kern/modell.js`
(`bonitaetVon`), `simulation/ereignisse/{sturm,kaefer,duerre,weitere,jahr}.js`, `simulation/wirtschaft/kosten.js`
und `simulation/betrieb/betrieb.js`:

| Wert aus `bestandWerte` | Einsatzstelle | Anmerkung |
|---|---|---|
| `bonitaetFaktor[art]` | Kern: `bestand.standort.bonitaet = { art: H100 · Faktor }` (`bonitaetVon` liest Zahl oder `{ art: H100 }`) | H100 ohne eigene Angabe: Thüringer Mittel der Art, `KOEFFIZIENTEN.arten[art].bonitaet_mittel_thueringen_m` (aus `simulation/kern/index.js`). Das Mittel enthält schon alle Lagen; der Faktor verschiebt um den Bezug Ebene/Hang. Der Kern reagiert auf die Bonität flacher als die Ertragstafeln (Kern-README, Schwächen). |
| `kontext.hangneigung` (%) | Ereignisse: `kontext.hangneigung` (Dürre der Buche: `neigungsfaktorBuche`, Spielannahme `duerre-neigung-buche`) | Mittel der Zellen, derselbe Wert wie `gelaende.hangneigung`. Wirkt nur auf die Buche und nur in Jahren mit Dürreschaden. |
| `kontext.kuppe` | Ereignisse: `kontext.kuppe` | Mehrheit der Zellen Rücken oder Oberhang (`sa-bestand-mehrheit`). Seit Stand 8 des Ereignismoduls ohne Wirkung (`duerre-faktor-exposition-buche` = 1, in der Bundeswaldinventur kein Einfluss nachweisbar); das Merkmal bleibt für Aufrufer und eine spätere Neubewertung. |
| `kontext.exposition` (`'sued'`) | Ereignisse: `kontext.exposition` | Mehrheit der Zellen Sonnhang. Seit Stand 8 ebenfalls ohne Wirkung. |
| `kontext.hoeheUeberNN` | Ereignisse: `kontext.hoeheUeberNN` (Schneebruch-Höhenband in `weitere.js`) | mittlere Geländehöhe. |
| `kaeferFaktor` | Ereignisse: `kontext.kaeferDisposition` | Das Modul nimmt einen übergebenen Wert unverändert. Damit die gezogene Klumpung erhalten bleibt: im ersten Jahr ohne Angabe rechnen, `e.zustand.kaefer.disposition` (z) merken und danach jedes Jahr `kaeferDisposition = z · kaeferFaktor` übergeben – nicht den schon multiplizierten Wert erneut multiplizieren. Alternativ z selbst ziehen. |
| `duerreFaktor` | **kein Eingang vorhanden** | `duerre.js` rechnet die Lage der Buche aus der Hangneigung. Der stetige Faktor aus Besonnung und Kuppe ist durch die Bundeswaldinventur nicht gestützt; nicht zusätzlich zu `kontext.hangneigung` verwenden. |
| `sturmFaktor` | **kein Eingang vorhanden** | `sturm.js → standortfaktor(kontext)` kennt nur `vernaesst` und `randlage`/Auflichtung. Vorschlag: zusätzlicher Faktor `kontext.sturmGelaende` auf `f_Standort` (Grundlast und Gewicht des Großsturms). Bis dahin ungenutzt. |
| `spaetfrost.anteilGefaehrdet`, `anteilStark` | Ereignisse: `spaetfrost({ schadanteilLaub, schadanteilNadel })` | Der Aufrufer gibt Ereignisse vor; er wendet sie nur auf gefährdete Bestände an, z. B. Schadanteil × `anteilGefaehrdet`. Schirm ab 20 % Kronenschluss mindert (Wissenseintrag), ist hier nicht abgebildet. |
| `gelaende.hangneigung` (%) | Wirtschaft: `hiebAuswerten(zahlen, { …, gelaende: { hangneigung } })` bzw. `bestaende[].gelaende` in `wirtschaft/betrieb.js` | Verfahrenswahl (`sa-verfahrenswahl`) und Hangzuschläge lesen die Neigung in %. Das Betriebsmodul reicht `gelaende` bisher nicht weiter. |
| (nicht abgeleitet) `vernaesst`, `randlage`, `swb`, `nachbarBefall` | Ereignisse | Vernässung gehört zur Standortskarte (der Feuchteindex ist nur eine Rangfolge); Randlage und Nachbarbefall hängen an Bestandesgrenzen und Käferzustand der Nachbarn, nicht am Relief (Distanz `rs-kaefer-neubefall-distanz-95`, Status offen). |

Im Betriebsmodul fließen diese Werte über `bestaende[].standort` (Kern) und `bestaende[].kontext` (Ereignisse) ein.

## Ausführen

```
cd simulation/gelaende && node --test          # alle Prüfungen
node --test simulation/gelaende/test/          # dasselbe von der Wurzel aus
node simulation/gelaende/werkzeug/lauf.mjs RASTER.f32 [--zelle 5] [--fenster i0,j0,b,h] [--teil i0,j0,b,h] [--horizont] [--bilder ORDNER]
```

`RASTER.f32` ist ein Float32-Raster (little endian, Zeilen von Nord nach Süd) mit einer Beschreibung `RASTER.f32.json`
(`breite`, `hoehe`, `zelle_m`). Höhendaten gehören nicht ins Repository.

## Spielannahmen

Alle in `annahmen.json`, mit Begründung und, wo vorhanden, den Belegen der Richtung (`belege`). Übersicht und Werte im
Prüfbericht, Abschnitt 6.
