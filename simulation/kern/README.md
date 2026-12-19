# Simulationskern: Einzelbaummodell

Erster Simulationskern von Verda Arbaro. Er rechnet einen Bestand Jahr für Jahr als Liste von Einzelbäumen, ohne Abstände zwischen den Bäumen (abstandsunabhängig). Die Lage der Bäume (x, y in m) gibt es nur für die spätere Darstellung; sie ändert sich nie, auch nicht beim Entnehmen (der Stock bleibt, wo der Baum stand). Ökonomie, Schadereignisse und Grafik gehören nicht zum Kern.

Stand: erste Fassung. Wie gut der Kern trifft, steht in [PRUEFBERICHT.md](PRUEFBERICHT.md).

## Aufbau

| Datei | Inhalt |
|---|---|
| `index.js` | öffentliche Schnittstelle |
| `koeffizienten.json` | alle Koeffizienten; erzeugt von `werkzeuge/kalibrierung/kalibriere_kern.py` (CC BY-SA 4.0, siehe unten) |
| `arten.js` | Artengruppen, Zuordnungen ohne eigenen Literaturwert, Zugriff auf Kennzahlen |
| `modell.js` | Gleichungen: Konkurrenz, Zuwachs, Höhe, Sterben, Formzahl, Licht |
| `verjuengung.js` | Verjüngungsschicht unter der Derbholzschwelle |
| `schritt.js` | Jahresschritt |
| `eingriffe.js` | Eingriffe |
| `bestand.js` | Zustand und Kenngrößen |
| `erzeuger.js` | Startbestände aus Ertragstafelwerten oder aus einer Durchmesserverteilung |
| `zufall.js` | reproduzierbarer Zufallsgenerator |
| `test/` | Tests (`node --test`) und Berichtsskript |

Reines JavaScript (ES-Module), ohne Abhängigkeiten, läuft in Node (ab Version 22) und im Browser. Die Koeffizienten werden mit `import … with { type: 'json' }` geladen.

## Zustand

```
bestand = {
  flaeche,                      // ha
  standort: {
    hoehenstufe,                // 'planar_kollin' | 'submontan' | 'montan'
    bonitaet,                   // H100 in m, Zahl oder { art: H100 }; fehlt sie: Thüringer Mittel der Art
    zuwachsniveau,              // '2002-2012' (Standard) | '2012-2022'
    ansamungHintergrund,        // { art: Anteil }, Samen aus der Umgebung; fehlt er: Thüringer Mittel
    ansamung,                   // Pflanzen/ha/a; fehlt sie: kalibrierter Wert
  },
  jahr,
  baeume: [{ id, art, bhd /* cm */, hoehe /* m */, alter /* a oder null */, n /* Stämme/ha */, x, y, z /* Z-Baum */ }],
  verjuengung: { art: [{ n /* Pflanzen/ha */, alter }, … 5 Höhenklassen] },
  totholz: { art: m³/ha },
  einwuchsSpeicher: { art: Bruchteile wirklicher Bäume },
  protokoll: [{ jahr, zuwachsV, zuwachsG, toteV, toteN, einwuchsN, licht }],
}
```

Artengruppen: `buche`, `fichte`, `kiefer`, `eiche`, `laerche`, `douglasie`, `tanne`, `alh` (andere Laubbäume hoher Lebensdauer), `aln` (andere Laubbäume niedriger Lebensdauer), wie in der BWI.

Ein Baumdatensatz vertritt `n` Stämme je ha, normalerweise einen wirklichen Baum (`n = 1/Fläche`). Datensätze mit mehr Stämmen sind erlaubt; sie sterben dann anteilig statt ganz.

## Jahresschritt

`schritt(bestand, jahr, zufall)` verändert den Bestand und gibt `{ tote, einwuchs, zuwachsV, zuwachsG, licht }` zurück. Jede Zufallsentscheidung läuft über `zufall` (Werte in [0, 1)); der Kern ruft weder `Math.random` noch `Date` auf. Gleicher Startzustand und gleiche Zufallsfolge ergeben dasselbe Ergebnis.

Reihenfolge:

1. **Konkurrenz.** Grundfläche G (m²/ha), quadratischer Mitteldurchmesser Dq (cm), Grundflächenanteile der Arten und je Baum BAL = Grundfläche aller stärkeren Bäume (m²/ha). Gleich starke Bäume zählen nicht gegenseitig, wie bei der Winkelzählprobe der BWI.
2. **Durchmesserzuwachs.** Grundflächenzuwachs je Baum (cm²/a):
   `ig = exp(b0 + b1·ln(BHD) + b2·BHD² + b3·BAL + b4·G + b5·(H100 − H100_Bezug) + b6·submontan + b7·montan + b8·Periode [+ b9·ln(BHD/Dq) | + b9·BAL/ln(BHD+1)])`,
   neuer BHD = √(BHD² + 4/π·ig). Die Form je Art (A bis D) wurde durch Kreuzvalidierung gewählt. Koeffizienten: `koeffizienten.json → zuwachs.arten.<art>`.
3. **Höhe.** Höhenkurve `H = 1,3 + (BHD/(a + b·BHD))^p` mit `a` und `b` linear in 1, Bonität, G und ln(BHD/Dq) (`hoehe.arten.<art>`). Jeder Baum wächst um die Differenz der Kurve zwischen altem BHD (Bestandeswerte am Jahresanfang) und neuem BHD (Bestandeswerte am Jahresende); Höhen fallen nie. So folgt die Höhe des einzelnen Baums der Verschiebung der Bestandeshöhenkurve, ohne dass das Bestandesalter bekannt sein muss.
4. **Sterben.**
   - Grundsterblichkeit `P = 1 − exp(−exp(η)·f)` mit `η = a_Art + c1·ln(BHD) + c2·BHD/10 + c3·BAL/10 + c4·G/10` (`mortalitaet.b`) und dem Faktor `f = mortalitaet.faktor_grundsterblichkeit`, der die Kalamitätsjahre 2018–2022 herausrechnet (siehe Kalibrierung).
   - Bäume über dem Modell-Höchstalter sterben (`vm-hoechstalter-modell-*`).
   - Dichteobergrenze: Übersteigt G die maximale Grundfläche (`vm-gmax-*`, grundflächengewichtet über die Arten, bei der jetzigen Oberhöhe), sterben die schwächsten Bäume, bis G wieder darunter liegt.
5. **Totholz.** Jede Art hat einen Totholzvorrat (m³/ha), der jährlich mit `exp(−k)` abnimmt (`vm-totholz-k-*`). Gestorbene Bäume kommen mit ihrem Derbholzvolumen hinzu. Entnommene Bäume gehen nicht ins Totholz (Ernte-Reste gehören zur späteren Ökonomie).
6. **Verjüngung und Einwuchs.** Siehe nächster Abschnitt.

### Verjüngungsschicht

Kohorten je Art in den Höhenklassen 0,1–0,5 / 0,5–1,3 / 1,3–3 / 3–6 / 6 m bis Derbholzschwelle (9 m angenommen). Jedes Jahr:

- Bodenlicht `L = 100·exp(−c·G)` (%), c als grundflächengewichtetes Mittel der Arten (`vm-licht-grundflaeche-koeff-*`; Arten ohne eigenen Wert siehe Spielannahmen).
- Überleben `1 − m(L)`: Schattensterblichkeit Buche 3,7 %/a (`vm-sterben-jaehrlich-buche-schatten`), Ahorn aus `vm-sterben-3j-ahorn-schatten` auf ein Jahr umgerechnet; zwischen Kompensationspunkt (`vm-kompensation-*`) und 20 % Licht linear auf 1 %/a.
- Aufstieg in die nächste Klasse mit dem Anteil `min(1, iH/Klassenbreite)`, Höhenzuwachs nach Ligot u. a. `iH = b·√H/(1 + exp(1 − L/c))` (`vm-hoehe-licht-b/c-*`).
- Ansamung in die unterste Klasse: `ansamung_pflanzen_ha_a` Pflanzen je ha und Jahr, verteilt nach `P(Art) = α·örtlicher Grundflächenanteil + (1 − α)·Hintergrund` (α und Hintergrund aus der BWI, `einwuchs.modelle.artenmischung`).
- Wer die oberste Klasse verlässt, wächst als Baum mit 7 cm BHD in die Baumliste ein (über einen Speicher, bis ein ganzer wirklicher Baum beisammen ist). Höhe aus der Höhenkurve, Alter aus der Kohorte.

Die Ansamung ist ein **wirksamer Parameter**: Sie ist so kalibriert, dass der Fluss der Schicht im Gleichgewicht bei mittlerer Thüringer Grundfläche (31 m²/ha) den mittleren BWI-Einwuchs (5,8 Bäume/ha/a) trifft. Die Pflanzenzahlen der Schicht sind deshalb viel kleiner als wirkliche Keimlingszahlen. `verjuengungInsGleichgewicht(bestand)` setzt die Schicht eines Startbestands auf ihren Gleichgewichtszustand.

## Eingriffe

Jeder Eingriff verändert den Bestand und gibt die entnommenen Bäume zurück (mit Lage und Volumen je Stamm). Die Auswahl richtet sich nur nach BHD und Art.

| Funktion | Wirkung | Vorgaben |
|---|---|---|
| `zielstaerkennutzung(b, { zielstaerke })` | alle Bäume ab Zielstärke | Standard `et-zielstaerke-*` bei der Standortbonität |
| `hochdurchforstung(b, { staerke, zBaeumeJeHa })` | Z-Baum-Freistellung: markiert die stärksten Bäume als Z-Bäume (`et-z-baum-zahl-*`), entnimmt die stärksten Nicht-Z-Bäume bis zum Grundflächenanteil `staerke` | Standard 0,2 |
| `niederdurchforstung(b, { staerke })` | entnimmt die schwächsten Bäume bis zum Grundflächenanteil `staerke` | Standard 0,2 |
| `plenterhieb(b, { zieldurchmesser, a, klassenbreite, ziel })` | alle Bäume ab Zieldurchmesser, je 5-cm-Klasse den Überschuss über die Zielkurve N = a·d^(−4/3) | `stammzahlkurve-parameter-a-zd65-th` / `-zd70-th` |
| `kahlhieb(b)` | alle Bäume; die Verjüngungsschicht bleibt | – |

## Kenngrößen

`kenngroessen(bestand)` liefert je ha: Stammzahl N, Grundfläche G, Vorrat V (Derbholz mit Rinde), Dg, Oberhöhe (mittlere Höhe der 100 stärksten Stämme je ha), Werte je Art, Durchmesserverteilung (5-cm-Klassen), Schichtung (Ober-, Mittel-, Unterschicht nach ≥ 2/3, 1/3–2/3, < 1/3 der Oberhöhe, übliche Dreiteilung der IUFRO-Baumklassen), Zuwachs des letzten Jahres, Totholz und Verjüngung.

Volumen je Stamm: `V = f·g·H` mit der Derbholzformzahl `f = b0 + b1/BHD + b2/H + b3·BHD/H`, angepasst an V/(G·Hg) der NW-FVA-Ertragstafeln (`volumen.<tafel>`); BHD und H werden auf den Dg- und Hg-Bereich der Tafeln begrenzt. Die BWI-Rohdaten enthalten keine Einzelbaumvolumen; ein Nachbau von BDAT ist nicht vorgesehen.

## Erzeuger

- `ausErtragstafel({ art, flaeche, alter, N, dg, dweise, oberhoehe, mittelhoehe, standort, zufall })`: gleichaltriger Reinbestand. BHD normalverteilt; Mittelwert und Streuung folgen aus Dg und dem Weise-Durchmesser (Mittel der 20 % stärksten Stämme, Tafelgröße `dweise`), abgeschnitten bei 7 cm und genau auf Dg skaliert. Höhen aus der Höhenkurve, verschoben und gestreckt auf Oberhöhe und Mittelhöhe der Tafel.
- `ausVerteilung({ flaeche, klassen, standort, zufall })`: Bestand aus Durchmesserklassen (z. B. `plenterKlassen(a, zieldurchmesser, art)` für die Thüringer Zielkurve). Alter unbekannt (`null`).

Die Lage der Bäume wird beim Erzeugen aus `zufall` gezogen und bleibt dann fest.

## Herkunft der Zahlen

| Größe | Herkunft |
|---|---|
| Zuwachs-, Höhen-, Sterbe- und Einwuchskoeffizienten | eigene Kalibrierung an den BWI-Rohdaten (2002, 2012, 2017, 2022), Thüringen; Douglasie und Tanne mit den Nachbarländern, soweit geladen; Skript `werkzeuge/kalibrierung/kalibriere_kern.py`, Fehlermaße und Stichproben in `koeffizienten.json` |
| Bonität (H100) | Oberhöhenfächer, angepasst an die Oberhöhenreihen der NW-FVA-Ertragstafeln 2024 (`et-*-oberhoehe`, `standort.oberhoehenfaecher`) |
| Formzahl | Anpassung an `et-*-vorrat`, `-grundflaeche`, `-mittelhoehe`, `-dg` |
| maximale Grundfläche | `vm-gmax-*` |
| Höchstalter | `vm-hoechstalter-modell-*` |
| Totholzabbau | `vm-totholz-k-*`, `vm-totholz-k-frueh-*` |
| Licht | `vm-licht-grundflaeche-koeff-*` |
| Verjüngung | `vm-hoehe-licht-*`, `vm-sterben-*-schatten`, `vm-kompensation-*`; Ansamung kalibriert |
| Zielstärke, Z-Baum-Zahl | `et-zielstaerke-*`, `et-z-baum-zahl-*` |
| Plenter-Zielkurve, Turnus | `stammzahlkurve-parameter-a-*`, `eingriffsturnus-buchenplenterwald-hainich` |

Jede Literaturzahl steht mit Wert, Spanne, Einheit und Quelle in `koeffizienten.json → literatur`.

## Kalibrierung

`werkzeuge/kalibrierung/kalibriere_kern.py DATENORDNER` (Python-Standardbibliothek). Die Rohdaten liegen nicht im Repository; Bezug siehe `werkzeuge/kalibrierung/LIESMICH.md`. Zwei Läufe mit denselben Daten ergeben dieselbe Datei.

- **Bonität**: Höhe und Alter des stärksten gemessenen Baums der Art am Trakteck über den Oberhöhenfächer.
- **Zuwachs**: Grundflächenzuwachs der wiederholt gemessenen Bäume (2002–2012 und 2012–2022), Konkurrenz aus der Winkelzählprobe (Zählfaktor 4). Schätzung als Quasi-Poisson-Pseudo-Maximum-Likelihood mit log-Verknüpfung auf der Originalskala. Das macht eine Rücktransformation unnötig; die log-lineare Kleinstquadrate-Schätzung mit Duan-Faktor ist zum Vergleich mitgeschrieben und war in der Kreuzvalidierung um 3–6 % verzerrt. Geschätzt mit dem BHD in Periodenmitte, geprüft durch Jahresschritte über die ganze Periode. Formwahl über 10-fache Kreuzvalidierung nach Trakten; Standardfehler robust nach Trakt-Clustern.
- **Höhe**: linearisierte Petterson-Form, Formen H0 bis H3 und Exponent p ∈ {2; 2,5; 3} durch Kreuzvalidierung nach Trakten; Vergleich mit der Höhenfunktion von Sharma (2019).
- **Sterben**: Bäume, die 2012 lebten und 2022 als abgestorben vermerkt sind (genutzte Bäume zensiert mit halber Periode), komplementäres log-log-Modell mit Expositionszeit. Der Faktor für die Grundsterblichkeit ist die Rate 2012–2017 geteilt durch die Rate 2012–2022 an den Bäumen der Kohlenstoffinventur 2017; so fallen die Trocken- und Käferjahre 2018–2022 heraus. Schadereignisse kommen später getrennt aus Risikoraten dazu; sie sind hier nicht doppelt enthalten.
- **Einwuchs**: neue Probebäume mit zurückgerechnetem Start-BHD unter 7 cm, je Traktecke als Stämme/ha/a. Quasi-Poisson-Modelle für G, Licht und kleine Bäume; die Artenmischung (α, Hintergrund) über einen EM-Schätzer.
- **Volumen**: siehe Kenngrößen.

## Gültigkeit

- Thüringen, Wirtschaftswald, BHD 7 bis etwa 90 cm, G bis etwa 70 m²/ha, Bonitäten im Bereich der BWI (Spannen je Art in `koeffizienten.json → zuwachs.arten.<art>.gueltigkeit`).
- Zuwachsniveau der Perioden 2002–2012 (Standard, vergleichbar mit den Ertragstafeln) oder 2012–2022 (mit Dürrejahren). Ein Klimaeinfluss ist darüber hinaus nicht modelliert.
- Douglasie und Tanne sind in Thüringen selten; ihre Gleichungen sind unsicher (siehe Prüfbericht).

## Schwächen

- Der Standorteinfluss ist schwächer als in den Ertragstafeln. Gute Bonitäten wachsen im Modell zu langsam, schwache zu schnell (Prüfbericht). Ein wahrscheinlicher Grund: Die Bonität aus einem einzelnen Höhenmessbaum ist verrauscht und verdünnt ihren Koeffizienten.
- Buche und Kiefer wachsen auf Ertragsklasse I deutlich langsamer als in den NW-FVA-Tafeln, Fichte und Eiche passen.
- Die Sterbegleichung stammt aus genutzten Wäldern: Unterdrückte kleine Bäume sterben im Modell kaum. Ohne Nutzung bleibt deshalb zu lange eine dichte Unterschicht stehen, bis die Dichteobergrenze greift.
- Die Dichteobergrenze (Döbbeler, Nordwestdeutschland) erlaubt der Buche nur etwa 43 m²/ha; im ungenutzten Keula wurden höhere Vorräte gemessen.
- Einwuchs: Die BWI-Ansamung ergibt im Buchenplenterwald nur etwa ein Drittel des Einwuchses, den Hessenmöller für das Gleichgewicht braucht.
- Abstandsunabhängig: Z-Baum-Freistellung entnimmt die stärksten Nicht-Z-Bäume, nicht die räumlichen Nachbarn.
- Lichtkoeffizienten fehlen für Fichte, Tanne, Douglasie, Lärche, ALH und ALN (offen, siehe Spielannahmen).

## Spielannahmen

1. Arten ohne eigenen Lichtkoeffizienten: Fichte, Tanne, Douglasie wie Buche (0,121); ALH wie Eiche (0,078); Lärche, ALN wie Kiefer (0,034). **Offen.**
2. Verjüngung: Höhenzuwachs Tanne, Fichte, Douglasie, ALH wie Buche; Kiefer, Lärche, ALN wie Eiche. Schattensterben Tanne wie Buche, alle übrigen wie Ahorn. Kompensationspunkt wie bei der Zuordnung des Höhenzuwachses.
3. Verjüngung: 1 %/a Sterben ab 20 % Licht, linear zwischen Kompensationspunkt und 20 %; unter dem Kompensationspunkt steigt die Rate bis zum Doppelten.
4. Ligot-Funktion mit α = 0 und über 3 m Höhe hinaus verwendet; Derbholzschwelle in der Verjüngungsschicht bei 9 m Höhe.
5. Bodenlicht nur aus der Grundfläche der Derbholzbäume; die Verjüngung beschattet sich nicht selbst.
6. Maximale Grundfläche: Tanne wie Fichte, Lärche wie Kiefer, ALH wie Buche, ALN wie Eiche; zwischen 20 und 30 m Oberhöhe linear, außerhalb festgehalten.
7. Totholzabbau: Lärche wie Kiefer, Douglasie und Tanne wie Fichte, ALH wie Ahorn, ALN wie Birke (beide frühe Phase); Abbau exponentiell.
8. Höchstalter: Tanne wie Buche (300 Jahre), ALH wie Esche, ALN wie Moorbirke.
9. Ertragstafel-Zuordnung (Bonität, Formzahl, Zielstärke): Tanne wie Fichte, Lärche wie Kiefer, ALH wie Buche, ALN wie Kiefer.
10. Zuwachs und Höhe: Arten ohne eigene Gleichung nutzen die Fichte.
11. Hochdurchforstung: Standardstärke 0,2 der Grundfläche, angelehnt an die höchste Absenkung des Bestockungsgrads je Eingriff (`et-bestockungsgrad-absenkung-max-hf2`).
12. Einwachsende Bäume haben 7,0 cm BHD.
13. Ernte-Reste und Stöcke gehen nicht ins Totholz.
14. Startbestände: BHD normalverteilt (Ertragstafel) bzw. gleichmäßig innerhalb der Klasse (Verteilung); Verjüngung im Gleichgewicht, wenn nicht bekannt.

## Ausführen

```
node --test simulation/kern/test/            # alle Tests
node simulation/kern/test/bericht.js         # Vergleichstabellen für den Prüfbericht
python3 werkzeuge/kalibrierung/kalibriere_kern.py DATENORDNER   # Koeffizienten neu erzeugen
```

Beispiel:

```js
import { ausErtragstafel, erzeugeZufall, schritt, hochdurchforstung, kenngroessen } from './simulation/kern/index.js';

const zufall = erzeugeZufall(1);
const b = ausErtragstafel({ art: 'buche', flaeche: 1, alter: 60, N: 721, dg: 19.1, dweise: 27.8,
  oberhoehe: 23.1, mittelhoehe: 20.7, standort: { bonitaet: 32.5 }, zufall });
for (let j = 61; j <= 80; j++) schritt(b, j, zufall);
const entnommen = hochdurchforstung(b);
console.log(kenngroessen(b).V, entnommen.length);
```

## Lizenz

Code: AGPL-3.0-only. `koeffizienten.json` ist aus den BWI-Rohdaten abgeleitet und steht unter **CC BY-SA 4.0**. Datenquelle: Thünen-Institut, Bundeswaldinventur (BWI 2002, 2012, 2022, Kohlenstoffinventur 2017), https://bwi.info; NW-FVA-Ertragstafeln 2024 (CC BY 4.0). Die übrigen Kennzahlen stammen aus der Wissensbasis (Kennung je Wert).
