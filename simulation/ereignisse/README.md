# Schadereignisse (simulation/ereignisse)

Dieses Modul bestimmt je Jahr und Bestand die Schadereignisse Sturm, Schnee-/Eisbruch, Buchdrucker, Dürre/Hitze,
Waldbrand und Eschentriebsterben. Für Spätfrost gibt es nur eine Schnittstelle. Es gilt zunächst für Thüringen.

Das Modul hat keine Abhängigkeiten und läuft in Node und im Browser (ES-Module, JSON-Import wie im Kern).
Es ist deterministisch: Der Zufall kommt nur über die übergebene Funktion `zufall()`; es gibt weder
`Math.random` noch `Date`. Den Bestand verändert das Modul nicht. Es gibt eine **Abgangsliste mit Ursache**
zurück, die der Kern anwendet.

Lizenz: Code AGPL-3.0-only, Daten (`*.json`) CC BY-SA 4.0.

## Aufbau

| Datei | Inhalt |
|---|---|
| `index.js` | öffentliche Schnittstelle |
| `jahr.js` | Jahresablauf: Region (`regionJahr`), Bestand (`bestandJahr`), beides (`ereignisseJahr`), beobachtete Geschichte (`regionAusGeschichte`) |
| `klima.js` | Witterungsjahr, Hitze-Trocken-Index, DWD-Reihe 1961–2026, Generator, Buchdrucker-Generationen |
| `sturm.js` | Sturm-Grundlast und Großstürme |
| `kaefer.js` | Buchdrucker: Regionaldynamik und Befall im Bestand |
| `duerre.js` | Dürre-Sterblichkeit, Zuwachsfaktor |
| `brand.js` | Waldbrand |
| `weitere.js` | Schneebruch, Eschentriebsterben, Spätfrost (Schnittstelle) |
| `schwierigkeit.js` | Lehrjahre / Realistisch / Klimakrise |
| `hilfen.js` | Abgangsliste, Volumen, Bestandesgrößen |
| `kennzahlen.js` | Zugriff auf Kennzahlen, Spielannahmen, Kalibrierung |
| `kennzahlen.json` | **erzeugt**: die verwendeten Kennzahlen aus `simulation/parameter/thueringen.json` (Vorrang) und `wissen/zahlen/*.json` |
| `annahmen.json` | Spielannahmen mit Begründung |
| `kalibrierung.json` | **erzeugt**: kalibrierte Größen mit Vergleich Modell ↔ Beobachtung |
| `werkzeug/baue_kennzahlen.mjs` | erzeugt `kennzahlen.json` (`--pruefen`: nur prüfen) |
| `werkzeug/kalibriere.mjs` | erzeugt `kalibrierung.json` (`--pruefen`: nur prüfen) |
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
- `witterung` (Witterungsjahr): `{ jahr, niederschlagSommer [mm, Juni–August], temperaturSommer [°C], gradtage? }`,
  oder `{ jahr, hti }`. Bezug ist das Flächenmittel für Thüringen.
- `kontext` (alles freiwillig): `hoehenstufe`, `hoeheUeberNN`, `vernaesst`, `randlage`, `jahreSeitEingriff`,
  `entnommenerGrundflaechenanteil`, `exposition: 'sued'`, `kuppe`, `aufgelichtet`, `swb` [mm Standortswasserbilanz],
  `nachbarBefall` [Befallsanteil der Nachbarschaft im Vorjahr, 0..1], `temperaturOffset` [K].
- `aktionen` (Spieler): `sanierung` = Anteil befallener Fichten, die vor dem Ausflug entfernt werden;
  `sturmholzAufarbeitung` = Anteil frischen Fichten-Sturm- und Bruchholzes, der vor der Brut aufgearbeitet wird
  (jeweils 0..1; fehlt der Wert, gilt das Landesmittel `kaefer-sanierung-referenz`).
- `grad`: `'lehrjahre' | 'realistisch' | 'klimakrise'`.
- `optionen.volumen(art, bhd, hoehe)`: Volumenfunktion des Kerns (Derbholz m. R.). Ohne sie gilt ein Notbehelf
  (`formzahl-ersatz`).

**Rückgabe von `bestandJahr`**

```
{ jahr,
  abgaenge: [{ id, art, n /* Stämme/ha */, anteil /* n ÷ n des Baums */, ganz, ursache, schadform, volumen /* m³/ha */, ereignis? }],
  summe: { ursache: { n, volumen } },
  zuwachsfaktor: { art: Faktor 0..1 },        // nur Rückgabe, siehe Dürre
  ereignisse: { grosssturm, grossschnee, brand, kaefer: { druck, befallsanteil, generationen }, liegendFichte },
  zustand: { kaefer: { aVorjahr } } }
```

`ursache` ∈ `sturm`, `schneebruch`, `borkenkaefer`, `duerre`, `waldbrand`, `eschentriebsterben`.
Innerhalb eines Jahres nimmt keine Ursache mehr Stämme, als nach den vorherigen übrig sind. Die Reihenfolge ist
Sturm → Schneebruch (Winter) → Buchdrucker (nutzt das frische Bruchholz) → Dürre → Waldbrand → Esche.
Ob der Kern die Abgänge vor oder nach seiner eigenen Sterblichkeit anwendet, entscheidet er. Der Anteil `anteil`
bezieht sich auf den Baum zu Jahresbeginn.

## Verhältnis zur Grundsterblichkeit des Kerns (keine Doppelzählung)

Der Kern rechnet seine Sterblichkeit mit der BWI-Absterberate 2012–2017 (Faktor 0,536 gegenüber 2012–2022).
Die Kalamitätsjahre 2018–2022 sind damit herausgerechnet. Die Ereignisse kommen obendrauf. Dass das nicht doppelt
zählt, hat drei Gründe:

1. **Die Raten der Ereignisse stammen aus dem Schadholz der Einschlagsstatistik.** Schadholz wird eingeschlagen.
   In der BWI erscheint es als *genutzt*, nicht als *abgestorben*. Die Kalibrierung des Kerns behandelt genutzte
   Bäume als zensiert. Das Schadholz steckt also nicht in der Grundsterblichkeit. Überlappen kann nur der Teil
   der Ereignisopfer, der im Wald bleibt. In ruhigen Jahren ist das wenig.
2. **Der endemische Buchdruckerbefall** (Befall 2002 ÷ befallsfähiger Vorrat, `em-buchdrucker-befall-endemisch-anteil-th`)
   gehört zur Grundsterblichkeit. Das Modul meldet nur den Befall darüber.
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

**Generator** (`erzeugeWitterung`): Er zieht ganze Sommer mit Zurücklegen aus der Periode des
Schwierigkeitsgrads (`witterung-perioden`). In Klimakrise wird verschoben, linear 2026 → 2085
(`klimakrise-rampe`): Die Temperatur steigt auf Mittel 1961–1990 + 4,3 K (`geo-proj-mdl-rcp85-temp-2071-2100`),
der Niederschlag sinkt auf Mittel 1961–1990 × (1 − 25 %) (`geo-proj-mdl-rcp85-nieder-sommer-2071-2100`).
Ein eigenes Klimamodell kann statt des Generators Witterungsjahre liefern.

**Buchdrucker-Generationen**: Mit `gradtage` gilt PHENIPS, g = (Gradtage − 140) / 557
(`buchdrucker-gradtage-*`). Sonst gilt g = 2 + (T + Offset − T̄) / (T₂₀₁₈ − T̄), begrenzt auf 1..3
(`generationen-bezug`). Der Offset der Höhenstufe ist −1,2 K submontan (Hainich) und −2,1 K montan
(Mittlerer Thüringer Wald) gegen das Landesmittel (`temperatur-offset-hoehenstufe`).

## Sturm

1. **Grundlast**, jedes Jahr, je Baum:
   `p = r_G / V_G · f_H(h) / 0,75 · f_Standort · f_Laub`
   - r_G ist das Sturmholz je ha der Gruppe 2020–2025: Fichte 0,97, Kiefer/Lärche 0,18, Buche/sLh 0,13 m³/(ha·a)
     (`rn-wind-je-ha-*`). Die Zuordnung steht in `sturm-artgruppen`.
   - V_G ist der Vorrat: Fichte 384 (`wt-fichte-vorrat-bwi3`), sonst 325 m³/ha (`vorrat-bwi4-th`, `vorrat-bezug-nicht-fichte`).
   - f_H steigt linear von 0,5 bei 20 m auf 1 bei 30 m (`rn-sturm-oberhoehe-*`, `sturm-hoehenfaktor-*`).
   - f_Standort: vernässt ×1,5; aufgelichtet oder Rand ×1,5.
   - f_Laub: Nadelbäume in Beständen mit mindestens 10 % Laubholz ×0,75 (`sturm-faktor-*`, `rn-sturm-laubholzbeimischung-stabil`).
2. **Großsturm** mit 0,05 je Jahr: vier Stürme ab rund 1 Mio. fm in 80 Jahren
   (`em-grosssturm-haeufigkeit-1946-2025-th`).
   - Die Schwere stammt aus einem gezogenen dokumentierten Sturm: 1990 1,0, Kyrill 3,0, Friederike 0,925 Mio. fm.
   - Die geschädigte Fläche beträgt 2,1 % des Holzbodens × Menge/3,0 (`rn-kyrill-flaechenanteil-holzboden-th`).
     Ein Bestand wird mit dieser Wahrscheinlichkeit × (Sturmrate des Bestands ÷ Landesmittel 0,42 m³/ha) getroffen.
   - Im getroffenen Bestand fallen 273 m³/ha, höchstens der Vorrat (`em-kyrill-schadholz-je-ha-schadflaeche-th`).
   - Das Fichtensturmholz eines Großsturms (88,5 % Fichte, `em-kyrill-fichtenanteil-schadholz-th`) geht in die Käferdynamik der Region.

Die Schadform ist `wurf_bruch`, weil Wurf und Bruch ohne Beleg nicht getrennt werden. Die logistischen
Sturmmodelle (Albrecht 2009 u. a.) werden nur beschrieben, ihre Koeffizienten nicht verwendet (Lizenz ungeklärt).

## Buchdrucker

**Region** (mittleres Feld Thüringen; Mengen in Mio. m³):

```
S_t = max(HTI_t, λ·S_{t−1})                       Trockenstress mit Gedächtnis
R_t = (r0 + rS·S_t) · rg^(g_t − 2)               Vermehrung
L_t = (Fichtensturmholz_t + Grundlast) / H0       frisches Brutmaterial; Grundlast = 0,97 m³/ha × 186.707 ha
a_t = 1 − exp(−[e + R_t·(a_{t−1} + L_t)])         befallener Anteil des befallsfähigen Vorrats H
V_t = a_t·H_t ;  H_{t+1} = H_t − V_t − L_t·H_t + k·G_t
```

- e = 0,0068 Mio. m³ (Befall 2002) ÷ (186.707 ha × 384 m³/ha), endemisch.
- G sind Verluste, die älter als 30 Jahre sind; k = 11,5/384 je Jahr (`kaefer-wiederaufbau-*`).
- Kalibriert sind H0, r0, rS, rg, δ (Dichtebremse, ergab 0) und λ. Die Kalibrierung läuft auf der
  Kleinste-Quadrate-Summe der logarithmierten Abweichungen. Ziele:
  - Befall 2002, 2003, 2018, 2019 und Januar–Oktober 2026 (`buchdrucker-befall-*`);
  - Insekten-Schadholz 2020–2025 (`schadholz-insekten-*`) mit Ernteverzug ½ (`kaefer-ernteverzug`);
  - Nebenbedingung: Befall 2004–2017 unter dem Befall 2018.
- Die Werte stehen in `kalibrierung.json`. H0 ≈ 31 Mio. m³ ist rund 43 % des Fichtenvorrats
  (`em-fichtenvorrat-th-2022`) und bedeutet den befallsfähigen Altfichtenvorrat.
- Zum Vergleich: Die Wissensbasis nennt eine 30-fache Vermehrung nach drei Generationen
  (`buchdrucker-vermehrung-3-generationen`), also rund 3,1 je Generation. Kalibriert ist rg ≈ 3,7 je
  zusätzliche Generation.

**Bestand**:

```
X = e + R_ort · [(1 − κ)·(Umgebung + L) + κ·Eigen]
Umgebung = Befall der Region im Vorjahr ÷ H0   (oder kontext.nachbarBefall)
Eigen    = (eigener Befallsanteil im Vorjahr + liegendes Fichtenholz ÷ befallsfähiger Vorrat) · (1 − s)/(1 − s_ref)
p_Baum   = (1 − exp(−X) − e) · w(BHD)          w = 0 unter 15 cm, 1 ab 25 cm
```

- R_ort nutzt die Generationenzahl der Höhenstufe.
- κ = 0,5 (`kaefer-anteil-eigenpopulation`), s_ref = 0,5 (`kaefer-sanierung-referenz`).
- Das liegende Fichtenholz ist das Sturm- und Schneebruchholz des Bestands im selben Jahr, abzüglich der
  Aufarbeitung (Spieleraktion). Das koppelt Sturm und Käfer.
- Befallen wird nur die Fichte (`kaefer-arten`). Der Kupferstecher an jungen Fichten ist nicht abgebildet.

## Dürre und Hitze

```
D_t = max(0, HTI_{t−1} − θ) + μ·D_{t−1}            Wirkung im Folgejahr, abklingend
p_Baum = q·D_t / 325 · w_Art · f_SWB · f_Exposition
```

- θ, μ und q sind kalibriert auf das Trockenheits-Schadholz Buche/sLh 2020–2025
  (`em-trockenheit-je-ha-buche-slh-reihe-th`) und die Altbuchen 2019 (1,05 Mio. Fm ÷ 181.960 ha,
  `buche-altbuchen-duerre-2019-th`). Ergebnis: θ = 4,1, μ = 0,3, q ≈ 14,3 m³/ha. Schäden entstehen also nur
  nach Sommern wie 2003, 2018 und 2022.
- w_Art ist das Verhältnis der zusätzlichen Absterberate 2017–2022 je Art zur Buche (BWI-Teilperioden;
  `duerre-artgewichte`). Fichte ist 0, weil ihr Trockenschaden über den Buchdrucker läuft.
- f_SWB: Klassen nach den Schwellen `et-trockenstress-swb-schwelle-*` mit 0,5 / 1 / 2.

**Zuwachsfaktor** (nur Rückgabe):

```
f = 1 − min(0,42, 0,315 · HTI / HTI₂₀₁₉)
```

- Mitte und Grenze von `et-zuwachsanomalie-2019-spanne`.
- Douglasie: 1 − min(0,66, 0,66 · HTI / HTI₂₀₂₂) (`et-zuwachsanomalie-douglasie-2022`).
- Der Faktor gilt gegenüber einem Normaljahr und passt nur zum Zuwachsniveau 2002–2012 des Kerns. Das Niveau
  2012–2022 enthält die Trockenjahre schon im Mittel und würde doppelt mindern.

## Waldbrand

```
Brände je 1.000 ha  n = cN·exp(βN·HTI)       Fläche je Brand  A = cA·exp(βA·HTI)
P(Brand im Bestand) = 1 − exp(−n·F/1000·w)    w = Σ Grundflächenanteil · (Nadel 1,85 | Laub 0,036)
```

- β sind so bestimmt, dass die Mittel 2018–2025 und 2010–2017 im Verhältnis der Spannen stehen
  (`rn-waldbrand-je-1000ha-2010-2025-th` 0,037 → 0,076; Fläche je Brand aus `rn-waldbrand-flaechenanteil-2010-2025-th`).
- c sind so bestimmt, dass das Mittel 2010–2025 die Werte 0,056 Brände/1.000 ha und 0,0025 %/a trifft.
- Die Gewichte sind Anteil an der Brandfläche 2025 ÷ Anteil am Holzboden.
- Die Brandfläche ist exponentialverteilt, höchstens 82,5 ha (`waldbrand-einzelbrand-max-th`) und höchstens
  der Bestand. In ihr gilt Vollschaden.

## Schnee-/Eisbruch

- **Grundlast**: 0,017–0,024 m³/(ha·a) (`rn-schnee-je-ha-holzboden-2024-2025-th`) ÷ 325, verteilt nach
  Baumgewicht ÷ 0,5. Das Baumgewicht ist das Produkt aus:
  - Höhe 6–15 m: 1, sonst 0,3;
  - Nadelholz 1, Laubholz 0,2;
  - min(1, h/d ÷ 100);
  - Lage 350–900 m: 1, sonst 0,1 (`schnee-*`).
- **Großereignis** mit 0,025 je Jahr (1980 und 1981 in 80 Jahren, `em-grossschnee-haeufigkeit-1946-2025-th`),
  Schwere 1,5 oder 5 Mio. fm. Die geschädigte Fläche entspricht dem Kyrill-Holz je ha, bezogen auf die
  gefährdete Hälfte des Holzbodens.

## Eschentriebsterben, Spätfrost

- Esche (`baumart: 'esche'`): Sie fällt mit 4,3 %/a aus (`rn-esche-zusammenbruch-jaehrlich`), abzüglich
  0,35 %/a ALH-Grundsterblichkeit; auf vernässten Standorten ×1,5.
- Spätfrost: `spaetfrost({ schadanteilLaub, schadanteilNadel })` gibt Ausfallanteile der Verjüngung je Art
  zurück. Ein Ereignis gibt der Aufrufer vor, weil Häufigkeit und Schadanteil je Bestand fehlen.

## Schwierigkeitsgrade

Kein Grad multipliziert Raten mit frei gewählten Faktoren. Jeder Grad legt drei Dinge fest: die Witterungsperiode,
die Klimaverschiebung und welcher Wert einer belegten Spanne gilt.

| Grad | Witterung | Spannen |
|---|---|---|
| Lehrjahre | Sommer 1961–1990 | Untergrenze |
| Realistisch | Sommer 1990–2026 (dokumentierte Häufigkeiten) | Wert der Kennzahl |
| Klimakrise | Sommer 1991–2026, bis 2085 nach RCP8.5 verschoben | Obergrenze |

## Grenzen

- Der Buchdrucker in der Region ist ein Mittelfeldmodell. Es erklärt den Einbruch nach 2023 durch Erschöpfung
  des befallsfähigen Vorrats und setzt den Höhepunkt zu früh (2019 statt 2023). Siehe PRUEFBERICHT.md.
- Im Bestand überschätzt der Käfer planar-kollin deutlich und trifft montan ungefähr. Thüringer Fichten stehen
  überwiegend submontan und montan.
- Die Dürre-Artgewichte beruhen auf sehr kleinen BWI-Stichproben (Buche: 8 tote Probebäume 2017–2022).
- Klimakrise extrapoliert die Exponentialansätze (Brand) und die Käfervermehrung über den beobachteten Bereich
  hinaus. Fichte stirbt dort fast vollständig.
- Wurf/Bruch, Kronenfeuer/Bodenfeuer und Eis/Schnee sind nicht getrennt.
- Sturm und Käfer kennen keine räumliche Nachbarschaft zwischen Beständen. Diese kann der Aufrufer über
  `kontext.nachbarBefall` geben.
