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
| `nester.js` | Buchdrucker: Befallsnester im Bestand, Ausbreitungskern, Nachbarbefall zwischen Beständen (Stand 4) |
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
  `nachbarBefall` [Befallsanteil der Nachbarschaft im Vorjahr, 0..1], `temperaturOffset` [K],
  `kaeferDisposition` [Befallsdisposition z ≥ 0 des Bestands; fehlt sie, wird sie einmal gezogen, siehe Buchdrucker].
- `aktionen` (Spieler): `sanierung` = Anteil befallener Fichten, die vor dem Ausflug entfernt werden;
  `sturmholzAufarbeitung` = Anteil frischen Fichten-Sturm- und Bruchholzes, der vor der Brut aufgearbeitet wird
  (jeweils 0..1; fehlt der Wert, gilt das Landesmittel `kaefer-sanierung-referenz`).
- `grad`: `'lehrjahre' | 'realistisch' | 'klimakrise'`.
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
  ereignisse: { grosssturm, grossschnee, brand, liegendFichte,
    kaefer: { druck, befallsanteil, generationen, disposition,
              befallen /* m³/ha */, vorratBefallsfaehig /* m³/ha */, nester /* [{ x, y, n, ids, ausQuelle }] oder null */ } },
  zustand: { kaefer: { aVorjahr, gVorjahr, disposition, liegendVorjahr, nester?, bruchVorjahr? } } }
// im Nestbetrieb tragen Käfer-Abgänge zusätzlich nest (Index in ereignisse.kaefer.nester)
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
   - r_G ist das Sturmholz je ha der Gruppe 2020–2025: Fichte 1,07, Kiefer/Lärche 0,18, Buche/sLh 0,12 m³/(ha·a)
     (`rn-wind-je-ha-*`; seit 20.12.2026 mit der berichtigten Fichtenfläche, vorher 0,97 und 0,13). Die Zuordnung steht in `sturm-artgruppen`.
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
- e: endemischer Befall = Befall 2002 ÷ Fichtenvorrat in Efm o. R. (0,0068 ÷ (64,8 × 0,8) = 1,31·10⁻⁴; bis 20.12.2026
  mit 71,7 Mio. m³: 1,19·10⁻⁴; Stand 2 teilte Fm durch Vfm m. R., wie die Kennzahl
  `em-buchdrucker-befall-endemisch-anteil-th` = 1,05·10⁻⁴).
- φ = 0,2 / 0,4 / 0,4 (`kaefer-fichtenanteil-hoehenstufe`, Spielannahme), H0_k = φ_k·H0.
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
- Werte in `kalibrierung.json` (20.12.2026, berichtigte Eingangswerte, mit ρ = 0,1): H0 ≈ 52 Mio. Efm (101 % des
  berichtigten Fichtenvorrats 2022 in Efm, 51,8 Mio.), r0 ≈ 0,08, rS ≈ 0,54, rg ≈ 4,2, λ ≈ 0,73, m = 1, ω ≈ 0,33,
  rD ≈ 21, κ ≈ 1,4; Überleben 2017 → 2025 0,347; Fehler 10,18 (Stand 4: 10,24 mit den alten Zielen; Stand 3: 9,91).
  Vorher-nachher in PRUEFBERICHT.md, Abschnitt 9.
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
p_Baum = q·D_t / 325 · w_Art · f_SWB · f_Exposition
```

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
