# Prüfbericht Geländemodul

Stand: 2026-12-20, erste Fassung. Die Prüfungen mit künstlichen Rastern laufen mit `node --test` im Modulordner
(38 Prüfungen, alle bestanden; im Modulordner zählt Node die zwei Hilfsdateien mit und meldet 40). Der Lauf auf einem echten Ausschnitt ist mit `werkzeug/lauf.mjs` nachvollziehbar,
braucht aber das Höhenraster, das nicht im Repository liegt.

Kennzeichnung: **belegt** = Kennzahl der Wissensbasis mit Status belegt; **geschätzt** = eigene Auswertung mit Status
schaetzung (die Thüringer Inventurwerte `sr-bwi-th-…`); **angenommen** = Spielannahme `sa-…`.

## 1. Prüfungen mit künstlichen Rastern

| Prüfung | Ergebnis |
|---|---|
| Schiefe Ebene, 7 Kombinationen von Neigung und Exposition, Innen und Rand | Neigung und Exposition auf 0,001° genau (Horn ist für Ebenen exakt; am Rand einseitige Differenzen) |
| Ebene bis 3° | keine Exposition, Klasse eben; Klassengrenzen 112,5° und 292,5° richtig zugeordnet |
| Kegel (Gefälle 0,3) | Exposition radial nach außen (Abweichung < 2°), Neigung 16,7° ± 0,3°; Spitze = Rücken; Topex an der Spitze < −15°, am Fuß zur Spitze hin > +15° |
| Rinne (V-Tal, Längsgefälle 2 %) | Achse: TPI negativ, Klasse Tal, Kaltluft stark, Feuchte-Rang > 0,95; Flanken: Exposition exakt (Längsgefälle eingerechnet), keine Kaltluft |
| Sattel z = c(x² − y²) | TPI im Inneren 0 ± 0,15 m (Mittelwerteigenschaft harmonischer Flächen); Sattelpunkt eben, keine Kaltluft |
| Plateau mit Böschung | Inneres Ebene, Kante Oberhang/Rücken, Böschungsmitte Mittelhang, Fuß Unterhang/Tal; Böschungsneigung exakt |
| Drehung um 90° | Exposition +90° (exakt), Neigung, TPI und Topex (Richtungen +90°) unverändert |
| Vergröbern | mittlere Höhe erhalten (10⁻³ m), Blockmittel richtig, NaN zählt nicht |
| Horizontwinkel auf schiefer Ebene | +10° bergauf, −10° bergab exakt; Strahl am Rand verkürzt, `reichweite` gesetzt |
| Schüssel (2 m tief) | Senkentiefe 1,5–2,5 m in der Mitte, Kaltluft stark |
| Wärmebelastung | Ebene = 1; Süd > Ebene > Nord; Ost = West, SO = SW; Nordhänge mit der Neigung monoton dunkler; Zeitschritt genau genug (< 0,2 Prozentpunkte); Horizont mindert die Talsohle einer engen Rinne unter 0,95 |
| Bonität | Bezug = 1; gesicherte Werte voll, unsichere halb oder null; Ober-/Unterhang-Grenze; Deckel bei allen Kombinationen eingehalten; Schalter Gründigkeit und Hochfläche wirken |
| Sturm, Disposition, Spätfrost, Ernte | Richtung, Kappung, Deckel 1,5, Sektor, Schwellen 25/30/40/50/60 % |
| Herkunft | jeder Wert einer Zelle nennt Kennungen; alle Kennungen existieren; der Lothar-Koeffizient kommt im Code nicht vor |
| Form | Kopfzeilen, keine lokalen Pfade, kein Zufall, Spielannahmen vollständig und alle verwendet, keine freien Zahlen im Modellcode |

## 2. Wärmebelastung gegen die belegten Stützwerte

Belegt (`sr-strahlung-…`, Bayerische Alpen, 47,5° N, Mai–Oktober 2003, Formel nach Brandtner): Südhang 28° +11 %,
Ost- und Westhänge bis +9 %, Nordhänge bis −21 % (ohne Angabe der Neigung). Eigene Rechnung, gleicher Zeitraum:

| Einstellung | Süd 28° | Ost 28° | Nord 10° | Nord 20° | Nord 28° | Nord: −21 % bei |
|---|---|---|---|---|---|---|
| 47,5° N, ohne Atmosphäre, ohne Diffus (Standard außer Breite) | **+11,8 %** | −2,5 % | −9,3 % | −21,2 % | −32,1 % | 20° |
| 47,5° N, Durchlässigkeit 0,7 | +13,5 % | −9,7 % | −10,8 % | −24,3 % | −36,7 % | 18° |
| 47,5° N, Diffusanteil 0,3 | +6,5 % | −3,5 % | −6,7 % | −15,7 % | −24,2 % | 25,5° |
| 51° N (Standard für Thüringen) | +14,7 % | −1,7 % | −10,2 % | −22,8 % | −33,9 % | 19° |

Bewertung:

- **Südhang:** +11,8 % gegen belegt +11 %, Abweichung 0,8 Prozentpunkte. Gut.
- **Nordhang:** −21 % erreicht das Modell bei 20° Neigung. Die Quelle nennt die Neigung nicht; steilere Nordhänge
  liegen im Modell deutlich tiefer (28°: −32 %). Ob das zur Quelle passt, ist offen.
- **Ost-/Westhang: Abweichung nicht behoben.** Belegt sind „bis +9 %“, die reine Geometrie liefert für jede Neigung
  höchstens den Wert der Ebene (28°: −2,5 %). Mit direkter Strahlung allein lässt sich ein Ost- oder Westhang über der
  Ebene im Sommerhalbjahr nicht erreichen. Vermutlich enthält die belegte Rechnung andere Anteile (diffuse oder
  gemessene Globalstrahlung, Tageslauf der Bewölkung); das ist nicht prüfbar, weil die Formel nur genannt ist.
- Bei 51° N sind alle Ausschläge etwas größer als bei 47,5° N (tiefere Sonne).
- Ein Diffusanteil dämpft alle Ausschläge; er ist standardmäßig aus, weil der Auftrag die direkte Einstrahlung
  verlangt.

## 3. Lauf auf einem echten Ausschnitt

**Daten.** Ausschnitt 2,2 km × 2,0 km aus dem DGM1 Thüringen (1 m, © GDI-Th) am Nordrand des Hainich, außerhalb des
Nationalparks: Muschelkalk-Hochfläche (bis 490 m), ein nach Ostnordost ziehendes Bachtal (bis rund 386 m) mit
Seitentälern von Norden, im Nordosten ein Steinbruch. Gerechnet auf 5 m (440 × 400 = 176.000 Zellen), Standardwerte.
Ausgewertet einmal über den ganzen Ausschnitt, einmal über das innere Fenster 800 m × 600 m (Talabschnitt mit
Hängen; gerechnet auf dem ganzen Raster, nur die Verteilung über das Fenster).

**Rechenzeit** (Node 24, ein Kern):

| Zellweite | Zellen | Geländegrößen | Faktoren |
|---|---|---|---|
| 5 m, ganzer Ausschnitt | 176.000 | 3,8 s (TPI 0,2 · Topex 0,9 · Wärmebelastung 1,8 · Senken 0,2 · Feuchte 0,45) | 2,0 s |
| 5 m, mit Horizontabschattung | 176.000 | 18,4 s (davon Wärmebelastung 16,6 s) | 2,1 s |
| 10 m | 44.000 | 0,9 s | 0,7 s |
| 25 m | 7.040 | 0,2 s | 0,2 s |
| 2 m, nur Fenster | 120.000 | 3,9 s | 1,6 s |

**Verteilungen** (Mittel; in Klammern 5- und 95-%-Quantil):

| Größe | ganzer Ausschnitt | Fenster (Tal mit Hängen) |
|---|---|---|
| Neigung | Median 3,4° (0,9–24,3°) | Median 13,7° (2,1–28,0°) |
| Expositionsklasse eben / Schatthang / Sonnhang | 44,5 / 22,4 / 33,1 % | 9,2 / 48,2 / 42,6 % |
| Hangklasse Tal / Unterhang / Ebene / Mittelhang / Oberhang / Rücken | 9,1 / 3,4 / 59,1 / 12,8 / 9,7 / 5,9 % | 23,0 / 6,5 / 6,0 / 23,0 / 24,7 / 16,8 % |
| Luv-Topex (Summe 232,5° + 262,5°) | Median 1,3° (−3,9 bis +21,4°) | Median 5,2° (−2,2 bis +38,4°) |
| davon Strahl am Rand gekürzt | 61,8 % der Zellen | 88,8 % |
| Wärmebelastung | Median 0,99 (0,86–1,10) | Median 0,98 (0,74–1,14) |
| Kaltluft keine / mäßig / stark | 94,3 / 2,8 / 2,9 % | 93,6 / 3,2 / 3,2 % |
| Bonitätsfaktor Buche | 0,98 (0,86–1,05) | 0,94 (0,82–1,04) |
| Bonitätsfaktor Fichte | 1,00 (0,96–1,05) | 1,00 (0,94–1,07) |
| Bonitätsfaktor Eiche | 0,94 (0,81–1,00) | 0,89 (0,80–0,99) |
| Bonitätsfaktor ALH (Edellaubholz) | 0,96 (0,80–1,03) | 0,91 (0,80–1,09) |
| davon am unteren Deckel (ALH) | 7,0 % | 21,2 % |
| Sturmfaktor | 0,98 (0,50–1,30); Kappung unten 7,1 %, oben 0,8 % | 0,82 (0,50–1,19) |
| Käferfaktor | 1,05 (1,00–1,24) | 1,11 (1,00–1,37) |
| Dürrefaktor | 1,06 (1,00–1,30) | 1,14 (1,00–1,44) |
| Erntetechnik Gassen / Grenze Rad / Bänder / Winde / Seilkran / ohne Rückewege | 84,4 / 3,1 / 5,0 / 4,6 / 1,6 / 1,3 % | 51,1 / 10,4 / 15,3 / 15,0 / 7,0 / 1,2 % |
| Bonität Buche, Gründigkeit getrennt | 0,99 (0,93–1,05) | 0,98 (0,90–1,05) |
| Bonität Buche, Schalter Hochfläche | 0,94 (Median 0,92) | 0,94 |

**Ist das Bild plausibel?** (Bilder der Größen und Faktoren wurden angesehen.)

- **Bachtal als Tal: ja.** Von den Zellen auf Tiefenlinien mit mindestens 6 ha Einzugsfläche (nur zur Prüfung aus
  dem Fließweg bestimmt) sind 91 % Tal oder Unterhang (Fenster: 98 %), 6 % Ebene; 79 % tragen eine Kaltluftlage
  (Fenster 78 %). Das Ergebnis hängt wenig von der Zellweite ab (10 m: 90 %, 25 m: 87 % Tal/Unterhang).
- **Kuppen als Rücken:** Echte Kuppen hat der Ausschnitt nicht. Die Sporne zwischen den Seitentälern und die Kante
  der Hochfläche zum Tal sind Rücken bzw. Oberhang, ihre Bonität ist entsprechend gemindert, Dürre- und Käferfaktor
  dort erhöht. Plausibel.
- **Hochfläche: Ebene.** Die weite Hochfläche fällt zu 59 % in die Klasse Ebene (Bezug, Faktor 1). Die Thüringer
  Inventur würde sie wohl als Plateaulage ansprechen (Buche −14,5 %). Mit dem Schalter `hochflaeche` erhält sie den
  halben Abschlag; standardmäßig ist er aus (Abschnitt 5).
- **Exposition, Wärmebelastung:** der südexponierte Talhang warm (95-%-Quantil im Fenster +14 %), der Gegenhang kühl (5-%-Quantil −26 %);
  Schatthänge mit Bonitätszuschlag (Buche +6 %, gesichert).
- **Sturm:** Seitentäler und der Steinbruch geschützt (0,5), der freie Westrand des Rasters am höchsten. Der Westrand
  ist ein Randeffekt: Dort ist der Strahl nach WSW kurz und der Horizont zu niedrig. Im Fenster sind 89 % der Strahlen
  gekürzt, die Sturmwerte dort daher nur bedingt brauchbar. Das Haupttal liegt fast parallel zur Windrichtung und
  erhält einen Faktor um 1 – richtig im Sinn der Belege (windparallele Täler gefährdet), aber nur zufällig, weil
  eine Kanalisierung nicht abgebildet ist.
- **Steinbruch:** als Tal, Senke und Kaltluftlage erkannt. Geometrisch richtig, aber kein Wald; Flächen ohne Wald
  muss der Aufrufer ausblenden.
- **Feuchte-Rangfolge:** Tiefenlinien und Talsohlen oben, Rücken und Kanten unten. Ob sie auf verkarstetem Kalk die
  Bodenfeuchte trifft, ist ungeprüft.

**Abhängigkeit vom Ausschnitt.** Der Lageindex wird über das übergebene Raster standardisiert. Rechnet man nur das
Fenster für sich, sinkt der Anteil Rücken von 16,8 % auf 6,4 %, Mittelhang steigt von 23 % auf 34 %. Die Klassen sind
also relativ zum Gebiet; für vergleichbare Ergebnisse immer dasselbe (große) Gebiet rechnen.

## 4. Wirkung im Kern (Stichprobe)

Buchen-Bestand nach Ertragstafel (Alter 60), 20 Jahre im Kern gerechnet, Bonität 29 m (Thüringer Mittel) mal Faktor:
Vorratszuwachs 220 m³/ha (Faktor 1), 183 m³/ha (0,855, Rücken: −17 %), 238 m³/ha (1,061, Schatthang: +8 %). Die
Wirkung ist spürbar, aber nicht größer als der Faktor selbst.

## 5. Bekannte Schwächen

1. **Zuordnung TPI → Thüringer Geländeform ungeprüft.** Die Inventur spricht die Geländeform im Gelände an; ob ein
   Lageindex aus dem Höhenmodell dieselben Klassen trifft, lässt sich ohne Koordinaten der Traktecken nicht prüfen.
2. **Hochflächen** gelten standardmäßig als Ebene (kein Abschlag). Der Schalter `hochflaeche` ist eine grobe,
   gedämpfte Hilfe; die Erkennung (TPI im großen Radius > 0) trifft auch Flachland-Rauschen.
3. **Bodeneffekt in der Bonität.** Die Thüringer Werte enthalten die Gründigkeit; ohne den Schalter
   `gruendigkeitGetrennt` darf keine Gründigkeit zusätzlich eingehen. Tallagen sind schwach besetzt (3–48 Bäume je
   Art), deshalb meist nur halb gewichtet. Bei ALH greift im Fenster für 21 % der Zellen der untere Deckel.
4. **Lageindex relativ zum Gebiet** (Abschnitt 3); Randzellen sehen nur einen Teilkreis.
5. **Topex am Rand:** Für die volle Grenzdistanz braucht das Raster in Luv 1 km Rand. Gekürzte Strahlen machen die
   Lage zu frei. Keine Kanalisierung (windparallele Täler, Sättel), keine Lee-Verwirbelung.
6. **Wärmebelastung symmetrisch** zu Vor- und Nachmittag; der belegte Ost-/Westwert (+9 %) wird nicht erreicht
   (Abschnitt 2). Die Sektorgrenze Süd-Südost bis West in der Disposition gleicht das nur grob aus.
7. **Kaltluft:** Schwellen angenommen; kein Kaltluftabfluss, kein Stau hinter Dämmen oder Waldrändern, kein
   Bestandesklima; Senken am Rasterrand werden nicht erkannt.
8. **Feuchteindex** nur als Rangfolge, auf Karst ungeprüft; die Einzugsfläche reicht nur bis zum Rasterrand.
9. **Disposition und Sturmstärke** sind reine Spielannahmen; belegt sind nur die Richtungen.
10. **Erntetechnik** nur nach mittlerer Neigung; Querneigung, Bodenart, Befahrbarkeit und Wegenetz fehlen.
11. **Schnittstellen:** Für Sturm- und stetigen Dürrefaktor hat das Ereignismodul keinen Eingang (README); das
    Betriebsmodul reicht die Hangneigung nicht an das Wirtschaftsmodul weiter.
12. **Rechenzeit** der Horizontabschattung: rund 17 s für 176.000 Zellen; für große Gebiete auf 10 m vergröbern.

## 6. Spielannahmen (Werte und Kurzbegründung)

| Kennung | Wert | Begründung (kurz) |
|---|---|---|
| `sa-spanne-mitte` | Mitte | einzelner Wert aus einer Spanne |
| `sa-zellweite` | 5 m | 1 m zu fein; untere Grenze des Vorschlags 5–10 m, im finnischen TWI-Optimum |
| `sa-tpi-radien` | 50 / 250 m | 50 m bestes Feuchte-Fenster (Schweden); 250 m Mitte des Vorschlags 200–300 m |
| `sa-tpi-schwellen` | ±0,5 / ±1 SD | Weiss (belegt, steht nur in der Anmerkung einer Kennzahl) |
| `sa-tpi-kombination` | Mittel der z-Werte | zwei Radien zu einer Klasse |
| `sa-strahlung` | 51° N, 1. Mai–31. Okt., τ = 1, Diffus 0, 3 Tage/10 min | Thüringen; Zeitraum wie der Beleg; reine Geometrie |
| `sa-strahlung-astronomie` | 23,44°, Tag 80, 365 Tage | Konstanten des Sonnenstands |
| `sa-strahlung-horizont` | 16 Richtungen, 500 m | einfache Abschattung |
| `sa-kaltluft` | Tal ≤ 5° stark, ≤ 10° mäßig, Unterhang ≤ 5° mäßig, Senke ≥ 0,5 m | keine belegten Schwellen; Richtung belegt |
| `sa-twi` | Exponent 1, Mindestneigung 0,5°, Füllgefälle 0,01 mm | niedrige Exponenten belegt geeignet |
| `sa-bonitaet-artzuordnung` | ALH/ALN → Edellaubholz, Tanne/Douglasie → Fichte | keine Thüringer Werte für ALN, Tanne, Douglasie |
| `sa-bonitaet-richtungen` | Plateau −, Tal +, Sonnhang −, Schatthang +, Neigung − | Belege der Richtung in der Datei |
| `sa-bonitaet-gewichtung` | gesichert 1, unsicher gleiche Richtung 0,5, Gegenrichtung 0 | nur gesicherte Effekte voll |
| `sa-bonitaet-hangklassen` | Rücken = Plateau, Tal = Tallage, Ober-/Unterhang halb (Grenzen 0,91/1,09) | Inventur ohne Ober-/Unterhang |
| `sa-bonitaet-hochflaeche` | TPI groß > 0 SD (Schalter, aus) | Hochflächen sonst ohne Abschlag |
| `sa-bonitaet-neigung-obergrenze` | 30° | keine Fortschreibung ins Steile |
| `sa-bonitaet-deckel` | 0,80–1,15 | innerhalb der gesicherten Thüringer Schätzungen |
| `sa-bonitaet-boden-getrennt` | Relief halb, Deckel 0,90–1,10 | sonst zählt der Boden doppelt |
| `sa-sturm-hauptwindrichtung` | 247,5° (WSW) | für Thüringen nicht belegt; Lothar 255°, Winterstürme W/NW/SW |
| `sa-sturm-luv-fenster` | ±15° | Aufbau des Luv-Topex wie im Lothar-Modell |
| `sa-sturm-topex-steigung` | 0,05 je Grad | eigene runde Wahl; Kappung bei rund 14° Unterschied |
| `sa-sturm-kappung` | 0,5–2 | Gelände erklärt Sturmschäden nur zum kleineren Teil |
| `sa-sturm-topex-bezug` | Median des Rasters | Gebietsmittel des Faktors etwa 1 |
| `sa-disposition-besonnung` | Bezug 28° Süd, Sektor 157,5–270° | Hang der belegten Strahlungsrechnung; Süd bis West belegt |
| `sa-disposition-staerken` | Käfer 0,3/0,2, Dürre 0,3/0,3, Oberhang 0,5, Deckel 1,5 | Stärken unbelegt; Deckel wie bisheriger Dürrefaktor |
| `sa-spaetfrost-stufen` | mäßig = halber Temperaturunterschied | Häufigkeiten fehlen |
| `sa-ernte-spannenwahl` | untere Spannengrenze | vorsichtig |
| `sa-bestand-mehrheit` | 0,5 | Mehrheitsregel für Ja/Nein-Merkmale |

## 7. Fehlende Kennzahlen (nicht ergänzt, nur genannt)

- Die Schwellen der Weiss-Klassen (±0,5 / ±1 SD) stehen nur in der Anmerkung von `sr-tpi-ebene-max-neigung`; eine
  eigene Kennzahl wäre sauberer (bis dahin `sa-tpi-schwellen`).
- Für den Spätfrost steht nur 5,4 K (2011) als Wert; der zweite Messwert 4,3 K (2012) fehlt als Spanne.
- Hauptwindrichtung Thüringer Stürme, Schwellen für Kaltluftlagen, Stärken der Käfer- und Dürredisposition,
  Kanalisierung in Tälern: keine Kennzahlen, weil keine Belege (siehe Wissenseinträge, offene Fragen).

## 8. Nicht geprüft

- Lageindex gegen die Geländeansprache an Thüringer Traktecken (Koordinaten nicht frei).
- Sturm-, Käfer- und Dürrefaktor gegen Schadkarten (keine frei verfügbaren für Thüringen).
- Kaltluftlage gegen Frostbeobachtungen; Feuchte-Rangfolge gegen Bodenfeuchte.
- Horizontabschattung gegen gemessene Strahlung.
- Lauf im Browser (nur Node geprüft; das Modul nutzt nur Sprachmittel, die auch im Browser vorhanden sind).

## 9. Nachführung nach der Gegenprüfung der Modellwerte (2026-12-20)

**Geändert in der Wissensbasis** (nicht in diesem Modul): `sr-fichte-unterhang-faktor` Spanne 1,03–1,10 → 1,03–1,09
(der frühere Höchstwert war der standardisierte Beta-Wert, nicht der Koeffizient). Nebenbei: `sr-fichte-oberhang-faktor`
Spanne 0,91–0,92 → 0,91–0,96; das Modul nutzt davon nur die untere Grenze 0,91, die unverändert ist.
`sr-spaetfrost-mulde-gegen-hang-30cm` (5,4 K) wurde bestätigt.

**Im Modul.** Der Code liest die Grenze zur Laufzeit aus der Kennzahl (`spanne('sr-fichte-unterhang-faktor')[1]`); er
rechnet daher schon mit 1,09. Nachgeführt wurden nur die Texte: Begründung von `sa-bonitaet-hangklassen` in
`annahmen.json`, README (Abschnitt Bonität) und die Tabelle der Spielannahmen in Abschnitt 6 (Grenzen 0,91/1,09).
Kein Test enthielt den Wert 1,10; kein Test wurde umgestellt.

**Wirkung.** Keine. Der halbe Thüringer Tallagenwert bleibt bei allen Artengruppen unter beiden Grenzen; die
Unterhang-Faktoren (Ebene, ohne Neigung) sind unverändert: Buche 1,0072, Fichte/Tanne/Douglasie 1,0267, Kiefer 1,0649,
Eiche 1,0156, Lärche 1,0187, Edellaubholz (ALH/ALN) 1,0710. Die Grenze würde erst bei einem Tallagenwert über 1,188
greifen (vorher 1,21). Die Ergebnisse in den Abschnitten 1–4 gelten weiter. Andere vom Modul gelesene Kennzahlen wurden
durch die Gegenprüfung nicht verändert.
