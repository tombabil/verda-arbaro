# Simulationskern: Einzelbaummodell

Erster Simulationskern von Verda Arbaro. Er rechnet einen Bestand Jahr für Jahr als Liste von Einzelbäumen, ohne Abstände zwischen den Bäumen (abstandsunabhängig). Die Lage der Bäume (x, y in m) gibt es nur für die spätere Darstellung; sie ändert sich nie, auch nicht beim Entnehmen (der Stock bleibt, wo der Baum stand). Ökonomie, Schadereignisse und Grafik gehören nicht zum Kern.

Stand: erste Fassung (Koeffizienten Stand 4, am 20.12.2026 mit dem berichtigten Lichtkoeffizienten der Buche 0,146 neu erzeugt). Am 22.12.2026 ergänzt um Mastregel, Kulturen (Pflanzung, Saat, Ausfälle), Feinerschließung und Betriebsformen (Nieder-, Mittelwald, Teilflächen); diese Teile nehmen ihre Zahlen aus dem Parametersatz Thüringen und aus `annahmen.json`, nicht aus der Kalibrierung. Wie gut der Kern trifft, steht in [PRUEFBERICHT.md](PRUEFBERICHT.md).

## Aufbau

| Datei | Inhalt |
|---|---|
| `index.js` | öffentliche Schnittstelle |
| `koeffizienten.json` | alle Koeffizienten; erzeugt von `werkzeuge/kalibrierung/kalibriere_kern.py` (CC BY-SA 4.0, siehe unten) |
| `arten.js` | Artengruppen, Zuordnungen ohne eigenen Literaturwert, Zugriff auf Kennzahlen |
| `modell.js` | Gleichungen: Konkurrenz, Zuwachs, Höhe, Sterben, Licht |
| `volumen.js` | Derbholzformzahl je Baumart (Gleichungen der NW-FVA) |
| `verjuengung.js` | Verjüngungsschicht unter der Derbholzschwelle |
| `verjuengungsraster.js` | Verjüngung am Ort in Lücken und auf Freiflächen, freiwillig (seit 23.12.2026) |
| `schritt.js` | Jahresschritt |
| `eingriffe.js` | Eingriffe |
| `mast.js` | Mastregel Buche und Eiche (seit 22.12.2026) |
| `kultur.js` | Pflanzung, Saat, Anwuchs, Ausfälle in der Verjüngung (seit 22.12.2026) |
| `erschliessung.js` | Feinerschließung (Rückegassen) als Eigenschaft des Bestands (seit 22.12.2026) |
| `betriebsformen.js` | Nieder- und Mittelwaldhieb, Stockausschlag, Teilflächen für Femel, Loch und Saum (seit 22.12.2026) |
| `zahlen.js`, `annahmen.json` | Zugriff auf den Parametersatz Thüringen und die Spielannahmen `sa-…` der neuen Teile |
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

`schritt(bestand, jahr, zufall[, optionen])` verändert den Bestand und gibt `{ tote, einwuchs, zuwachsV, zuwachsG, licht, einwuchsV, totholzAbbau }` zurück (`optionen`: siehe Kopplung). Jede Zufallsentscheidung läuft über `zufall` (Werte in [0, 1)); der Kern ruft weder `Math.random` noch `Date` auf. Gleicher Startzustand und gleiche Zufallsfolge ergeben dasselbe Ergebnis.

Reihenfolge:

1. **Konkurrenz.** Grundfläche G (m²/ha), quadratischer Mitteldurchmesser Dq (cm), Grundflächenanteile der Arten und je Baum BAL = Grundfläche aller stärkeren Bäume (m²/ha). Gleich starke Bäume zählen nicht gegenseitig, wie bei der Winkelzählprobe der BWI.
2. **Durchmesserzuwachs.** Grundflächenzuwachs je Baum (cm²/a):
   `ig = exp(b0 + b1·ln(BHD) + b2·BHD² + b3·BAL + b4·G + b5·(H100 − H100_Bezug) + b6·submontan + b7·montan + b8·Periode [+ b9·ln(BHD/Dq) | + b9·BAL/ln(BHD+1)])`,
   neuer BHD = √(BHD² + 4/π·ig). Die Form je Art (A bis D) wurde durch Kreuzvalidierung gewählt. Koeffizienten: `koeffizienten.json → zuwachs.arten.<art>`.
   Stand 3: zusätzlich `× exp(γ_Art · u)` mit `u = max(0, (BAL/G − 0,7)/0,3) · 7/BHD` für stark unterdrückte dünne Bäume (`zuwachs.unterdrueckung`, an der BWI geschätzt; γ nur, wo signifikant negativ). Stand 4: `× exp(γ_Art · max(0, u − u0))` mit der gemeinsamen Schwelle `u0 = zuwachs.unterdrueckung.schwelle_u` (0,3). u0 und γ sind auf der Skala der vollständigen Baumliste geschätzt: In der Winkelzählprobe trägt ein erfasster Baum selbst immer eine Zählfaktor-Einheit (4 m²/ha) zur Grundfläche der Probe bei, deshalb wird an der BWI `BAL/(G − 4)` statt `BAL/G` verwendet (Prüfbericht Stand 4).
3. **Höhe.** Höhenkurve `H = 1,3 + (BHD/(a + b·BHD))^p` mit `a` und `b` linear in 1, Bonität, G und ln(BHD/Dq) (`hoehe.arten.<art>`). Jeder Baum wächst um die Differenz der Kurve zwischen altem BHD (Bestandeswerte am Jahresanfang) und neuem BHD (Bestandeswerte am Jahresende); Höhen fallen nie. So folgt die Höhe des einzelnen Baums der Verschiebung der Bestandeshöhenkurve, ohne dass das Bestandesalter bekannt sein muss. Die Kurve wird je Art, Bonität und Jahr einmal vorbereitet (`hoehenkurveVorbereitet`, gleiches Ergebnis wie `hoehenkurve`). Ein an BWI-Höhenpaaren kalibrierter Korrekturfaktor je Kurvenhöhe (`hoehe.zuwachskorrektur`) steht in den Koeffizienten, ist aber **nicht aktiv** (`aktiv: false`), weil er die Oberhöhe der Ertragstafel-Läufe deutlich über die Tafel hebt (Prüfbericht, Stand 3).
4. **Sterben.**
   - Grundsterblichkeit `P = 1 − exp(−exp(η)·f)` mit `η = a_Art + c1·ln(BHD) + c2·BHD/10 + c3·BAL/10 + c4·G/10` (`mortalitaet.b`) und dem Faktor `f = mortalitaet.faktor_grundsterblichkeit`, der die Kalamitätsjahre 2018–2022 herausrechnet (siehe Kalibrierung).
   - Bäume über dem Modell-Höchstalter sterben (`vm-hoechstalter-modell-*`).
   - Konkurrenz-Zusatz aus den Exploratorien (`mortalitaet.zusatz_exploratorien`): ein additives Risiko `exp(γ·z)` über dem BWI-Grundmodell, nur wenn dort `aktiv` gesetzt ist. In Stand 2 ist er **nicht aktiv**, weil er die Vorhersage außerhalb der Stichprobe nicht verbessert (Prüfbericht, Abschnitt 11).
   - Dichtesterben (Stand 3, `mortalitaet.dichtesterben`): stetiges Zusatzrisiko `λ = λmax · (BAL/G) · exp(q · (G/Gmax − 1))` mit Gmax wie unten; λmax und q an den ungenutzten Hainich-Flächen der Exploratorien geschätzt.
   - Alterssterben dicker Buchen (Stand 3, `mortalitaet.buche_dick`): Zusatzrisiko `exp(a + b · (BHD − 80)/10)`, eigene Form, kalibriert an den Sterberaten 60/80/100 cm im ungenutzten Buchenwald (`slp-holzwarth-buche-sterben-bhd*`) abzüglich des BWI-Grundmodells. Stand 4: nur in ungenutzten Beständen (`nur_ungenutzt`). Ungenutzt ist ein Bestand mit `standort.nutzung = 'ungenutzt'` oder, ohne diese Angabe, wenn seit dem letzten Eingriff (`bestand.letzteNutzung`, gesetzt bei jeder Entnahme und beim Erzeugen) mehr als `ruhe_jahre` (10) vergangen sind (`ungenutzt(bestand, jahr)`); `standort.nutzung = 'genutzt'` schaltet den Term ab. In genutzten Thüringer Wäldern (BWI 2012–2022) sagt das Grundmodell die toten dicken Buchen schon nahe am Beobachteten voraus, mit dem Term fast doppelt so viele.
   - Dichteobergrenze als Sicherung: Übersteigt G das `sicherung_faktor`-Fache (1,1) der maximalen Grundfläche (`vm-gmax-*`, grundflächengewichtet über die Arten, bei der jetzigen Oberhöhe), sterben die schwächsten Bäume, bis G wieder darunter liegt. Bis Stand 2 lag diese harte Grenze direkt bei Gmax.
5. **Totholz.** Jede Art hat einen Totholzvorrat (m³/ha), der jährlich mit `exp(−k)` abnimmt (`vm-totholz-k-*`). Gestorbene Bäume kommen mit ihrem Derbholzvolumen hinzu. Entnommene Bäume gehen nicht ins Totholz (Ernte-Reste gehören zur späteren Ökonomie).
6. **Verjüngung und Einwuchs.** Siehe nächster Abschnitt.

### Verjüngungsschicht

Kohorten je Art in den Höhenklassen 0,1–0,5 / 0,5–1,3 / 1,3–3 / 3–6 / 6 m bis Derbholzschwelle (9 m angenommen). Jedes Jahr:

- Bodenlicht `L = max(L_min · Laubholzanteil, 100·exp(−c·G))` (%), c als grundflächengewichtetes Mittel der Arten (`einwuchs.licht_c_je_art`: Buche, Eiche, Kiefer `vm-licht-grundflaeche-koeff-*`; Fichte, Douglasie, Lärche gemessen `slp-sonohat-b-*`; übrige siehe Spielannahmen). L_min ist die Restlicht-Untergrenze unter Laubholz (`einwuchs.licht_untergrenze_prozent`, im Bereich `vm-licht-tiefschatten-urwald` an den Exploratorien gewählt). Seit Stand 6 (22.12.2026) ist sie weich: Oberhalb der Grundfläche G* = ln(100/F)/c, an der das Exponentialmodell die Untergrenze F = L_min · Laubholzanteil erreicht, sinkt das Licht weiter mit F · exp(−c2 · (G − G*)), c2 = `einwuchs.licht_untergrenze_abnahme` = 0,02 je m²/ha (`kk-licht-abnahme-ueber-untergrenze-stand6`, Spielannahme `sa-weiche-lichtuntergrenze`). Reine Buche: 3,1 % bei 23,8 m²/ha, 2,85 % bei 28, 2,4 % bei 36,55, 2,0 % bei 45 m²/ha. Fehlt das Feld, gilt die harte Untergrenze von Stand 4. Steht in der Koeffizientendatei keine Untergrenze (`licht_untergrenze_prozent` null), rechnet `bodenlicht` ohne sie, nur mit der festen numerischen Sicherung `einwuchs.licht_sicherung_prozent` für jede Mischung (Form des verworfenen Versuchs Stand 5, Prüfbericht Abschnitt 17; die Datei im Repository hat die Untergrenze).
- Überleben `1 − m(L)`: Schattensterblichkeit Buche 3,7 %/a (`vm-sterben-jaehrlich-buche-schatten`), Ahorn aus `vm-sterben-3j-ahorn-schatten` auf ein Jahr umgerechnet; zwischen Kompensationspunkt (`vm-kompensation-*`) und 20 % Licht linear auf 1 %/a.
- Aufstieg in die nächste Klasse mit dem Anteil `min(1, iH/Klassenbreite)`, Höhenzuwachs nach Ligot u. a. `iH = b·√H/(1 + exp(1 − L/c))` (`vm-hoehe-licht-b/c-*`); ab 3 m mal dem Faktor `verjuengung.hoehenzuwachs_faktor_ueber_3m` (Stand 3, kalibriert). Stand 4: Die Tanne hat eine eigene Beziehung `iH = b·H^e·L/(L + k)` (H in cm, L in %, `verjuengung.hoehenzuwachs_stand4`), angepasst an die veröffentlichte Gleichung junger Weißtannen `kk-hoehe-licht-tanne-*` innerhalb ihres Datenbereichs (Höhe 20–400 cm, Licht 2–20 %); die Sättigung `L/(L + k)` verhindert unbegrenztes Wachstum außerhalb des Datenbereichs.
- Selbstausdünnung (Stand 3, Sicherung): Belegung `D = Σ n / N_max(h)` mit `N_max = N0 · (h/0,1 m)^(−e)` aus zwei Stützpunkten der Wissensbasis (`waldbau-eichensaemlinge-ansamung-bw`, `waldbau-eichen-ende-ruhephase-bw`); bei D > 1 überleben alle Kohorten nur zum Anteil 1/D.
- Ansamung in die unterste Klasse: `ansamung_pflanzen_ha_a` Pflanzen je ha und Jahr (BWI); mit der Standortangabe `ansamungQuelle: 'buchen_dauerwald'` stattdessen `ansamung_buchen_dauerwald.ansamung_pflanzen_ha_a` (Exploratorien, buchendominierte Bestände); ein fester Wert `standort.ansamung` geht vor. Verteilt nach `P(Art) = α·örtlicher Grundflächenanteil + (1 − α)·Hintergrund` (α und Hintergrund aus der BWI, `einwuchs.modelle.artenmischung`).
- Wer die oberste Klasse verlässt, wächst als Baum mit 7 cm BHD in die Baumliste ein (über einen Speicher, bis ein ganzer wirklicher Baum beisammen ist). Höhe aus der Höhenkurve, Alter aus der Kohorte.

**Einheit (seit Stand 3):** Die Schicht zählt wirkliche Pflanzen je ha ab 0,1 m Höhe; Pflanzungen des Betriebsmoduls (Stück je ha) gehen ohne Umrechnung hinein. Die Ansamung ist die Zahl der Pflanzen, die je ha und Jahr 0,1 m erreichen. Kalibrierung (`verjuengung.kalibrierung_stand3`): L_min, Faktor über 3 m und Ansamung für buchendominierte Bestände gemeinsam so, dass (1) der Gleichgewichtsvorrat über 3 m im Thüringer Buchenplenterwald bei der Ziel-Grundfläche `verjuengung-buchenplenterwald-th` trifft und (2) die Ansamung als Verhältnisschätzer den Buchen-Einwuchs der Hainich-Flächen der Exploratorien wiedergibt (kleinste Poisson-Devianz über L_min). Die BWI-Ansamung ist ein Verhältnisschätzer über alle Thüringer Traktecken mit Licht und Artenmischung je Ecke, so dass der mittlere Einwuchs gleich bleibt. Bis Stand 2 war die Ansamung ein wirksamer Parameter mit viel kleineren Pflanzenzahlen. `verjuengungInsGleichgewicht(bestand)` setzt die Schicht eines Startbestands auf ihren Gleichgewichtszustand.

### Verjüngung in Lücken und auf Freiflächen (seit 23.12.2026)

`schritt(b, jahr, zufall, { verjuengungsraster: true })` gibt jeder Öffnung eine eigene Verjüngungsschicht. Ohne die Option, und mit ihr ohne Öffnung, rechnet der Kern genau wie bisher; die Kalibrierung bleibt Stand 6.

- **Raum:** Zellen von rund 10 m. Eine Zelle ist offen, wenn sie mindestens 10 % des Himmels sieht (Kronenränder der Bäume ab 10 m Höhe). Zellen derselben Öffnung und Lichtstufe bilden einen Flecken. Sehen sie weniger als 5 %, kehren sie in die übrige Fläche zurück.
- **Start:** Beim Öffnen steht die Vorausverjüngung da (2.999 je ha unter Laubholz, 1.155 unter Nadelholz).
- **Ansamung:** zehn Jahre lang nach den Sturmflächen, bei viel Licht vor allem in den ersten vier Jahren, in Lücken gleichmäßiger verteilt; Pioniere nach Höhenlage und Abstand zum Samenbaum, danach wieder die kalibrierte Rate. Mast wirkt mit.
- **Wild:** `wildOeffnung` (freiwillig) gibt offenen Flecken eigene Wildfaktoren, sonst gilt `wild` überall.
- **Höhe und Einwuchs:** auf der Freifläche ab 0,2 m Höhe 60 % der gemessenen Zuwächse je Art, geeicht an der mittleren Höhe nach zehn Jahren (Prüfbericht 22.2). Neue Bäume stehen in der Öffnung, aus der sie kommen.

Angaben am Standort, alle freiwillig: `samenbaumAbstand: { birke, eberesche }` in m (ohne Angabe: nah), `adlerfarnDeckung` und `brombeerDeckung` (0 bis 1; Brombeere: Deckung ab dem fünften Jahr nach der Öffnung, mindert Eiche und, übertragen, Buche; nur für Flächen angeben, auf denen sie stärker deckt als üblich). Mit `samenbaumAbstand: { birke: 'umgebung' }` misst der Kern den Abstand zum nächsten Baum der Gruppe `aln` ab 10 m Höhe in den Beständen derselben Karte; dafür braucht der Bestand einen Umriss mit `karte` und der Schritt `optionen.umgebung`. Außerhalb aller Umrisse ist nichts bekannt, deshalb zählt höchstens der Abstand bis dorthin. `standort.ansamung: 0` schaltet auch Vorausverjüngung und Ansamung der Öffnungen ab.

`verjuengungAmOrt(b)` liefert die Verjüngung für die Anzeige: `{ zellenJeSeite, seite, teile }`, je Teil `offen`, `seit`, `jahre`, `licht`, `flaeche` (ha), `zellen` (Index zeilenweise, `null` für die übrige Fläche), `n` je ha, `hoehe` (m), `arten`, `klassen`. `pflanzenAb(teil, schwelle, arten?)` zählt die Pflanzen eines Teils ab einer Höhe und gibt `{ n, hoehe }`; so lassen sich Werte mit Aufnahmen vergleichen, die erst ab 20 oder 50 cm zählen. `legeVerjuengungsrasterAn(b)` legt das Raster vor dem ersten Eingriff an; sonst geschieht es im ersten Schritt, und schon vorhandene Lichtungen gelten als bekannt.

**Pflanzung und Saat:** Vor `pflanze` oder `saeen` in einer Öffnung desselben Jahres `oeffneVerjuengungsraster(b, jahr)` aufrufen (`jahr` = Jahr des nächsten Schritts). Es öffnet die Zellen nach dem jetzigen Kronendach, ohne ein Jahr zu rechnen; die Pflanzen stehen dann in der Lücke und sterben mit deren Licht (`sa-raster-kultur`). Ohne den Aufruf verteilen sie sich auf den ganzen Bestand. Das Betriebsmodul ruft es selbst auf.

Der Zustand steht in `bestand.verjuengungsraster` und ist JSON-tauglich. `bestand.verjuengung` bleibt das Flächenmittel und darf weiter von außen geändert werden. Bestände, deren Bäume keine eigene Lage haben, rechnen ohne Raster. Prüfung: Prüfbericht, Abschnitte 21 und 22.

**Umriss (freiwillig).** Liegen die Bäume in Kartenkoordinaten, sagt `setzeUmriss(b, { x0, y0, seite, spalten, zellen, gewicht, karte })`, welche Zellen eines Kartengitters der Bestand belegt und mit wie viel Fläche (`gewicht` in m², Randzellen dürfen geteilt sein). Ohne Umriss gilt wie bisher das Quadrat von 0 bis √Fläche, bitgleich. Bestände derselben `karte` beschatten einander, wenn der Schritt ihre Bäume kennt:

```js
const umgebung = baumumgebung(alleBestaende);           // einmal je Durchgang; (alle, nurDiese) bereitet nur einzelne vor
schritt(b, jahr, zufall, { verjuengungsraster: true, umgebung });
oeffneVerjuengungsraster(b, jahr, umgebung);
```

Am Rand sieht eine Zelle die Bäume der Nachbarbestände bis 100 m Entfernung; was außerhalb der Karte oder dahinter steht, zählt als frei (`sa-raster-umriss`). Ohne `umgebung` rechnet der Bestand nur mit seinen eigenen Bäumen, der Rand bekommt dann zu viel Licht. `verjuengungAmOrt` nennt mit Umriss `zellenJeSeite` = Spalten des Kartengitters und dazu `ursprung`; `umrissRahmen(b)` liefert das umschließende Rechteck. Einwuchs entsteht in den eigenen Zellen.

## Eingriffe

Jeder Eingriff verändert den Bestand und gibt die entnommenen Bäume zurück (mit Lage und Volumen je Stamm). Die Auswahl richtet sich nur nach BHD und Art, beim Lochhieb nach der Lage.

| Funktion | Wirkung | Vorgaben |
|---|---|---|
| `zielstaerkennutzung(b, { zielstaerke })` | alle Bäume ab Zielstärke | Standard `et-zielstaerke-*` bei der Standortbonität |
| `hochdurchforstung(b, { staerke, zBaeumeJeHa })` | Z-Baum-Freistellung: markiert die stärksten Bäume als Z-Bäume (`et-z-baum-zahl-*`), entnimmt die stärksten Nicht-Z-Bäume bis zum Grundflächenanteil `staerke` | Standard 0,2 |
| `niederdurchforstung(b, { staerke })` | entnimmt die schwächsten Bäume bis zum Grundflächenanteil `staerke` | Standard 0,2 |
| `schirmhieb(b, { zielG \| zielLicht, von, nurArten })` | senkt G auf die Zielgrundfläche oder auf die Grundfläche, bei der das Bodenlicht `zielLicht` % erreicht (`L = 100·exp(−c·G)`, c der jetzigen Mischung); `von: 'gleichmaessig'` (Standard) entnimmt über die ganze Durchmesserverteilung, `'unten'` von den schwächsten; Z-Bäume bleiben | Ziel nötig |
| `plenterhieb(b, { zieldurchmesser, a, klassenbreite, ziel })` | alle Bäume ab Zieldurchmesser, je 5-cm-Klasse den Überschuss über die Zielkurve N = a·d^(−4/3) | `stammzahlkurve-parameter-a-zd65-th` / `-zd70-th` |
| `kahlhieb(b)` | alle Bäume; die Verjüngungsschicht bleibt | – |
| `niederwaldhieb(b, { ausschlag })` | alle Bäume auf den Stock; Laubholzstöcke schlagen aus (`setzeAusschlag`) | – |
| `mittelwaldhieb(b, { oberholzJeHa, lassreitelJeHa, oberholzArten, ausschlag })` | entnimmt die Hauschicht; die stärksten Bäume der Oberholzarten bleiben als Oberholz, die nächststärkeren als Lassreitel; Stöcke schlagen aus | Oberholz Mitte von `bvei-vollmuth-oberholz-stammzahl-16jh` (45 je ha), Lassreitel 0, Arten Eiche, Buche, ALH |
| `lochhieb(b, { x, y, r })` | alle Bäume im Kreis um `x`, `y` mit Radius `r` (m), in den Koordinaten der Baumlagen; der Bestand bleibt ungeteilt | – |
| `entnehme(b, ids)` | entnimmt die Bäume mit den angegebenen Kennungen | – |

Beim Schirmhieb mit `zielLicht` gilt bei Feinerschließung das Ziellicht für die bestockte Fläche (Zielgrundfläche je ha Bestandesfläche × (1 − a)).

### Betriebsformen und Teilflächen (seit 22.12.2026)

- **Stockausschlag:** Beim Nieder- und Mittelwaldhieb bringt jeder Stock der Gruppen Buche, Eiche, ALH, ALN einen führenden Ausschlag × Ausschlagfähigkeit in die Klasse 1,3–3 m (`sa-ausschlag-arten`, `sa-ausschlag-je-stock`). `ausschlagfaehigkeit(stockalter)`: 1 bis 35 Jahre (`bvei-kamp-niederwald-schwelle-ueberaltert`), linear bis 40 Jahre (`bvei-vollmuth-stockausschlag-grenzalter`, Schätzung, Güte C) auf 0,5, darüber 0,5 (`sa-ausschlag-staerke`); Stockalter ist das Baumalter, unbekannt gilt als voll ausschlagfähig.
- **Umtriebe** stehen im Parametersatz (`mittelwald_umtrieb_hauschicht` 20–30 Jahre, `niederwald_umtrieb` 10–40 Jahre); den Takt der Hiebe bestimmt der Aufrufer.
- **Teilflächen:** `teileBestand(b, teil)` macht aus der Fläche `teil(x, y)` einen eigenen Bestand (Femel, Loch, Saum), Hilfen `kreisTeil`, `femelTeil(b, baumlaengen)` (Durchmesser in Oberhöhen) und `saumTeil(b, breite, rand)`. Auf dem Teilbestand wirkt dann jeder gewöhnliche Eingriff. Führt der Bestand ein Verjüngungsraster, behalten beide Teile ihren Anteil daran und bekommen je einen Umriss; mit gemeinsamer Karte (`teileBestand(b, teil, { karte })`) und `umgebung` fällt der Schatten des Restbestands weiter in das Loch (`sa-teilflaeche`). `pruefeHiebsflaeche(ha)` vergleicht mit der Mindestgröße eines Lochhiebs zur Eichenverjüngung (`waldbau-lochhieb-eiche-min-by`, 0,5 ha) und der FSC-Höchstgröße (`waldbau-hiebsgroesse-max-fsc`, 0,3 ha).
- Rechtlich ist das flächige Auf-den-Stock-Setzen in Thüringen nach dem Wortlaut ein Kahlschlag; der Kern prüft keine Genehmigung.

## Mastregel (seit 22.12.2026)

Freiwillig: `zieheMast(zustand, zufall, { regime })` zieht die Mast eines Jahres für Buche und Eiche (regional einheitlich, einmal je Region und Jahr). Nach einer Mast folgt im nächsten Jahr keine (`sa-mast-markov`), sonst kommt sie mit `q = 1/(T − 1)`; der langjährige Mastanteil ist dann genau 1/T. T: Buche heute 2 Jahre (`lw-mast-buche-intervall-1991-2024`, strenger Zweijahrestakt), historisch Mitte von 3,3–7,1 (`lw-mast-buche-intervall-1839-1987`), Eiche Mitte von 2,11–3,67 (`lw-mast-eiche-intervall-europa`), unabhängig von der Buche. Die Mast im Herbst t wirkt im Schritt t + 1: `schritt(b, t + 1, z, { mast })`. Dann kommt die Ansamung der Buche bzw. Eiche nur aus Mastjahren, mit dem Faktor T_Bezug (heutiger Abstand), in Fehljahren 0 (`sa-mast-ansamung`); im heutigen Regime bleibt so die kalibrierte mittlere Ansamung erhalten. Ohne `mast` rechnet der Kern wie bisher mit der mittleren Ansamung.

## Kulturen (seit 22.12.2026)

- `pflanze(b, { art, stueckJeHa | stueck, hoehenklasse, jahr })`: Pflanzen in die Schicht (wirkliche Pflanzen je ha); `stueckJeHa` gilt für die Bestandesfläche und wird bei Feinerschließung um den Gassenanteil gekürzt (DO Waldbau, Anlage 8). In der 1. und 2. Vegetationsperiode sterben gepflanzte Pflanzen mit 14 %/a (`rn-anwuchs-oldisleben-gefaehrdung-jahr1-2`), in der 3. und 4. mit 2,4 %/a (`rn-anwuchs-oldisleben-gefaehrdung-jahr3-4`), wenn das mehr ist als die Lichtrate; danach wie die übrige Schicht (`sa-kultur-anwuchs`). Wild wirkt zusätzlich. Die Raten sind Gesamtausfälle ohne Wild (Zaun), Versuchspflanzung Oldisleben.
- `saeen(b, { art: 'buche', samenJeHa, zufall })`: nur Buche (`sa-saat-arten`). Pflanzen = keimfähige Samen × Saaterfolg, der Saaterfolg gleichverteilt zwischen 8.350 und 24.750 Pflanzen nach sieben Jahren je 112.500 keimfähige Eckern (`ve-saat-buche-pflanzen-7j`, `ve-saat-buche-eckern`), ohne Zufall die Mitte. Sieben Jahre lang kein zusätzliches Lichtsterben des gesäten Anteils (`sa-saat-erfolg`).
- Gepflanzte und gesäte Pflanzen sind in der Schicht nicht getrennt; `bestand.kulturen` führt nur ihre Zahl, deren Anteil an der Art das Überleben mischt (`sa-kultur-anteil`).
- `wendeVerjuengungsausfallAn(b, { art: anteil }, klassen)`: Ausfall in der Schicht, etwa aus `spaetfrost()` des Ereignismoduls oder bei Mäusefraß; kürzt laufende Kulturen mit.

## Feinerschließung (seit 22.12.2026)

`legeRueckegassenAn(b, { abstand, breite, achse })` legt parallele Gassen (Mitte zu Mitte `abstand`, Breite Standard 4 m `ve-fe-gassenbreite`) und entnimmt die Bäume, deren Stammfuß auf einer Gasse steht (`sa-gassen-lage`); die Verjüngung verliert den Gassenanteil. `setzeErschliessung` übernimmt vorhandene Gassen ohne Entnahme. Danach gilt `bestand.erschliessung = { abstand, breite, anteil }` mit `anteil = breite/abstand` (20 m: 20 %, 40 m: 10 %, wie `fer-bw-flaechenanteil-20m/-40m`). Wirkung im Jahresschritt (`sa-erschliessung-flaeche`): Konkurrenz (G, BAL, Dichtegrenze) und Bodenlicht je ha bestockter Fläche, also mit G/(1 − a); Ansamung nur auf 1 − a. Kenngrößen bleiben je ha Bestandesfläche, der Zuwachs je ha Bestandesfläche sinkt damit um etwa den Gassenanteil. Einen Zuwachsausgleich der Randbäume gibt es nicht, weil er nicht gemessen ist. `pruefeErschliessung(e)` prüft gegen PEFC (Abstand ≥ 20 m), FSC (Anteil ≤ 13,5 %, Ziel 10 %), Bundesförderung KWM (≥ 30 m), Thüringer Staatswald (20 m oder ein Vielfaches) und den Förderschwerpunkt Thüringen (≥ 40 m, keine Pflicht). Befahrungsregeln (Befahrung nur auf Gassen, Bodenfeuchte, Erholungszeiten) sind keine Größe des Kerns; sie gehören zum Arbeitskalender des Betriebsmoduls.

## Kopplung

Optionale Eingänge für das Betriebsmodul (ohne sie rechnet der Kern wie bisher): `schritt(bestand, jahr, zufall, { wild, zuwachsfaktor, mast, verjuengungsraster, umgebung, wildOeffnung })` mit Wildfaktoren je Art und Höhenklasse der Verjüngung und Dürre-Zuwachsfaktor (nur beim Zuwachsniveau 2002–2012); `wendeAbgaengeAn()` für Abgangslisten des Ereignismoduls; `markiereSchaele()` für das Baummerkmal `geschaelt`; `verjuengungReferenzAesung(standort)` als Bezugsgröße des Äsungsangebots (seit der Wildkopplung 2 zusammen mit der gemessenen Pflanzenzahl der BWI, `../wild/KOPPLUNG.md`). Einzelheiten: Prüfbericht, Abschnitte 12 und 14.

## Kenngrößen

`kenngroessen(bestand)` liefert je ha: Stammzahl N, Grundfläche G, Vorrat V (Derbholz mit Rinde), Dg, Oberhöhe (mittlere Höhe der 100 stärksten Stämme je ha), Werte je Art, Durchmesserverteilung (5-cm-Klassen), Schichtung (Ober-, Mittel-, Unterschicht nach ≥ 2/3, 1/3–2/3, < 1/3 der Oberhöhe, übliche Dreiteilung der IUFRO-Baumklassen), Zuwachs des letzten Jahres, Totholz und Verjüngung.

Volumen je Stamm: `V = f·g·H` mit den Derbholzformzahlen der NW-FVA (`volumen.js`, `koeffizienten.json → volumen`): eigene Nachbildung der veröffentlichten Gleichungen aus den TreeGrOSS-Modelleinstellungen Nordwestdeutschland (S. Sprauer, J. Nagel, 19.12.2019, CC BY 4.0). Gegen die Volumen der BWI 2022 in Thüringen liegt der Vorrat bei Fichte −2,0, Kiefer +0,2, Buche +3,9, Eiche +5,8 % (Prüfbericht Abschnitt 24). Bis 23.12.2026 (Stand 6) galt eine eigene, an die Ertragstafeln angepasste Formel; sie steht als `volumen.tafelformzahl` noch in den Koeffizienten, nur für die Tafelprüfungen. `setzeVolumenmodell(funktion)` ersetzt die Formel durch ein anderes Volumenmodell gleicher Signatur, `setzeVolumenmodell()` stellt sie wieder her; das ist für Vergleichsläufe gedacht. Das Zusatzmodul Schaftform nutzt den Anschluss nicht mehr, es verteilt das Volumen des Kerns.

## Erzeuger

- `ausErtragstafel({ art, flaeche, alter, N, dg, dweise, oberhoehe, mittelhoehe, standort, zufall })`: gleichaltriger Reinbestand. BHD normalverteilt; Mittelwert und Streuung folgen aus Dg und dem Weise-Durchmesser (Mittel der 20 % stärksten Stämme, Tafelgröße `dweise`), abgeschnitten bei 7 cm und genau auf Dg skaliert. Höhen aus der Höhenkurve, verschoben und gestreckt auf Oberhöhe und Mittelhöhe der Tafel.
- `ausVerteilung({ flaeche, klassen, standort, zufall })`: Bestand aus Durchmesserklassen (z. B. `plenterKlassen(a, zieldurchmesser, art)` für die Thüringer Zielkurve). Alter unbekannt (`null`).

Die Lage der Bäume wird beim Erzeugen aus `zufall` gezogen und bleibt dann fest.

## Herkunft der Zahlen

| Größe | Herkunft |
|---|---|
| Sterbe-Zusatz (nicht aktiv), Ansamung Buchen-Dauerwald, Prüfung von Sterben und Einwuchs | eigene Auswertung der Einzelbauminventuren der Biodiversitäts-Exploratorien (Hainich-Dün; Alb und Schorfheide nur zur Prüfung), Datensätze in `koeffizienten.json → exploratorien.zitate` |
| Zuwachs-, Höhen-, Sterbe- und Einwuchskoeffizienten | eigene Kalibrierung an den BWI-Rohdaten (2002, 2012, 2017, 2022), Thüringen; Douglasie und Tanne mit den Nachbarländern, soweit geladen; Skript `werkzeuge/kalibrierung/kalibriere_kern.py`, Fehlermaße und Stichproben in `koeffizienten.json` |
| Bonität (H100) | Oberhöhenfächer, angepasst an die Oberhöhenreihen der NW-FVA-Ertragstafeln 2024 (`et-*-oberhoehe`, `standort.oberhoehenfaecher`) |
| Formzahl | NW-FVA, TreeGrOSS-Modelleinstellungen (CC BY 4.0), Bergel 1973, 1974, 1987, Birke Gerold; Vergleich mit `nhv-bwi-volumen-th-*` und `et-*` |
| maximale Grundfläche | `vm-gmax-*` |
| Höchstalter | `vm-hoechstalter-modell-*` |
| Totholzabbau | `vm-totholz-k-*`, `vm-totholz-k-frueh-*` |
| Licht | `vm-licht-grundflaeche-koeff-*`, `slp-sonohat-b-*`; Untergrenze im Bereich `vm-licht-tiefschatten-urwald` kalibriert |
| Verjüngung | `vm-hoehe-licht-*`, `vm-sterben-*-schatten`, `vm-kompensation-*`, `verjuengung-buchenplenterwald-th`, `waldbau-eichen*`; Ansamung und Faktor über 3 m kalibriert |
| Sterben dicker Buchen | `slp-holzwarth-buche-sterben-bhd060/080/100`, `slp-holzwarth-grundflaeche-1999` |
| Zielstärke, Z-Baum-Zahl | `et-zielstaerke-*`, `et-z-baum-zahl-*` |
| Plenter-Zielkurve, Turnus | `stammzahlkurve-parameter-a-*`, `eingriffsturnus-buchenplenterwald-hainich` |
| Mast, Kulturen, Feinerschließung, Betriebsformen (seit 22.12.2026) | Parametersatz Thüringen (`simulation/parameter/thueringen.json`): `mast_*`, `pflanzung_*`, `saat_*`, `rueckegasse_*`, `befahrungsanteil_fsc_*`, `mittelwald_*`, `niederwald_*`, `stockausschlag_grenzalter`, `lochhieb_eiche_min_flaeche`, `hiebsgroesse_max_fsc`; Spielannahmen `sa-…` in `annahmen.json` |

Jede Literaturzahl steht mit Wert, Spanne, Einheit und Quelle in `koeffizienten.json → literatur`.

## Kalibrierung

`werkzeuge/kalibrierung/kalibriere_kern.py DATENORDNER [--exploratorien ORDNER]` (Python-Standardbibliothek). Die Rohdaten liegen nicht im Repository; Bezug siehe `werkzeuge/kalibrierung/LIESMICH.md`. Zwei Läufe mit denselben Daten ergeben dieselbe Datei. Die gültige `koeffizienten.json` entsteht mit `--stand3 --stand4 --stand6 --ohne-frischtote`; ohne den letzten Schalter zählt das Skript frisch abgestorbene Bäume als tot (Prüfbericht, Abschnitt 25). Ohne `--exploratorien` entsteht Stand 1, mit dem Argument Stand 2, mit `--exploratorien ORDNER --stand3` Stand 3 (`werkzeuge/kalibrierung/stand3.py`), mit zusätzlich `--stand4` Stand 4 (`werkzeuge/kalibrierung/stand4.py`), mit zusätzlich `--stand6` die Datei im Repository (Stand 6, seit 23.12.2026 mit der Volumenfunktion der NW-FVA als Stand 7; weiche Restlicht-Untergrenze, `werkzeuge/kalibrierung/stand6.py`, Prüfbericht Abschnitt 20). Mit zusätzlich `--stand5` entsteht Stand 5 (Licht ohne Restlicht-Untergrenze, `werkzeuge/kalibrierung/stand5.py`); der Versuch ist verworfen (Prüfbericht Abschnitt 17), die Option dient nur dem Nachrechnen.

- **Bonität** (Stand 2): H100 je Höhenmessbaum aus Höhe und Alter über den Oberhöhenfächer; Mittel über alle Höhenmessbäume der Oberschicht (BHD ab 0,8 · größter gemessener BHD der Art) und alle Inventuren; danach Regressionskalibrierung `E[S|W] = μ + λ·(W − μ)` mit einem λ je Trakteck aus Varianzkomponenten (Unterschied zweier Messbäume, Wiederholungsmessung desselben Baums). Stand 1: nur der stärkste gemessene Baum, ohne Korrektur.
- **Zuwachs**: Grundflächenzuwachs der wiederholt gemessenen Bäume (2002–2012 und 2012–2022), Konkurrenz aus der Winkelzählprobe (Zählfaktor 4). Schätzung als Quasi-Poisson-Pseudo-Maximum-Likelihood mit log-Verknüpfung auf der Originalskala. Das macht eine Rücktransformation unnötig; die log-lineare Kleinstquadrate-Schätzung mit Duan-Faktor ist zum Vergleich mitgeschrieben und war in der Kreuzvalidierung um 3–6 % verzerrt. Geschätzt mit dem BHD in Periodenmitte, geprüft durch Jahresschritte über die ganze Periode. Formwahl über 10-fache Kreuzvalidierung nach Trakten; Standardfehler robust nach Trakt-Clustern.
- **Höhe**: linearisierte Petterson-Form, Formen H0 bis H3 und Exponent p ∈ {2; 2,5; 3} durch Kreuzvalidierung nach Trakten; Vergleich mit der Höhenfunktion von Sharma (2019).
- **Sterben**: Bäume, die 2012 lebten und 2022 als abgestorben vermerkt sind (genutzte Bäume zensiert mit halber Periode), komplementäres log-log-Modell mit Expositionszeit. Der Faktor für die Grundsterblichkeit ist die Rate 2012–2017 geteilt durch die Rate 2012–2022 an den Bäumen der Kohlenstoffinventur 2017; so fallen die Trocken- und Käferjahre 2018–2022 heraus. Schadereignisse kommen später getrennt aus Risikoraten dazu; sie sind hier nicht doppelt enthalten.
- **Einwuchs**: neue Probebäume mit zurückgerechnetem Start-BHD unter 7 cm, je Traktecke als Stämme/ha/a. Quasi-Poisson-Modelle für G, Licht und kleine Bäume; die Artenmischung (α, Hintergrund) über einen EM-Schätzer.
- **Volumen**: wird nicht geschätzt, sondern übernommen (siehe Kenngrößen). Zuwachs, Höhe, Sterben und Einwuchs sind an Durchmesser, Grundfläche und Höhe eingestellt und hängen nicht am Volumen.
- **Exploratorien** (Stand 2, `werkzeuge/kalibrierung/exploratorien.py`): Einzelbäume der 1. und 2. Inventur verknüpft; auf Flächen ohne Nutzung in der Periode gilt ein verschwundener Baum als tot (geprüft gegen die Flächenwerte des natürlichen Abgangs). Sterbe-Zusatz über dem BWI-Grundmodell als additives Risiko mit dem BWI-Hazard als festem Summanden (keine Doppelzählung), Formwahl nach der Log-Likelihood außerhalb der Stichprobe (Flächengruppen). Einwuchs je Fläche als Quasi-Poisson-Modell nach G, Nutzung und kleinen Bäumen.

## Sukzessionsbestand (sukzession.js, Verzahnung 22.12.2026)

`sukzessionsbestand({ flaeche, standort, jahr, ereignis })` übernimmt eine Offenfläche, für die das Geländemodul
`wiederbewaldung` meldet, als Bestand ohne Derbholzbäume, dessen Verjüngungsschicht im Gleichgewicht unter vollem Licht
steht (`sa-sukzession-bestand`). Die Gehölzdeckung der Offenfläche wird nur mitgeführt (`bestand.sukzession`), weil
keine Kennzahl sie in Stückzahlen übersetzt. Im Prüflauf: 0 Bäume am Start, nach 20 Jahren rund 300 Bäume/ha und
11 m³/ha.

## Gültigkeit

- Thüringen, Wirtschaftswald, BHD 7 bis etwa 90 cm, G bis etwa 70 m²/ha, Bonitäten im Bereich der BWI (Spannen je Art in `koeffizienten.json → zuwachs.arten.<art>.gueltigkeit`).
- Zuwachsniveau der Perioden 2002–2012 (Standard, vergleichbar mit den Ertragstafeln) oder 2012–2022 (mit Dürrejahren). Ein Klimaeinfluss ist darüber hinaus nicht modelliert.
- Douglasie und Tanne sind in Thüringen selten; ihre Gleichungen sind unsicher (siehe Prüfbericht).

## Schwächen

- Der Standorteinfluss ist schwächer als in den Ertragstafeln. Gute Bonitäten wachsen im Modell zu langsam, schwache zu schnell (Prüfbericht). Stand 2 korrigiert den Messfehler der Bonität (Koeffizient +10 bis +20 %); der größere Teil der Lücke liegt aber in den Daten selbst: Die Thüringer BWI-Bestände wachsen bei gleicher gemessener Bonität langsamer als die Tafeln, und der Gradient über die Bonität ist dort flacher. Das Modell gibt die BWI wieder, nicht die Tafel. Ein Alterseinfluss (junge Bestände wachsen bei gleicher Größe schneller) fehlt.
- Buche und Kiefer wachsen auf Ertragsklasse I deutlich langsamer als in den NW-FVA-Tafeln, Fichte und Eiche passen.
- Die Sterbegleichung stammt aus genutzten Wäldern: Unterdrückte kleine Bäume sterben im Modell kaum. Ohne Nutzung bleibt deshalb zu lange eine dichte Unterschicht stehen, bis die Dichteobergrenze greift. Auf den ungenutzten Hainich-Flächen der Exploratorien (G 22–44 m²/ha, 2009–2016) trifft das BWI-Modell das beobachtete Sterben allerdings (eher zu hoch); ein Zusatz verbessert die Vorhersage nicht. Für Bestände über etwa 40 m²/ha (Keula) gibt es dort kaum Daten. In der Periode mit den Dürrejahren starben auf denselben Flächen dreimal so viele Bäume, vor allem unterdrückte.
- Die Dichteobergrenze (Döbbeler, Nordwestdeutschland) erlaubt der Buche nur etwa 43 m²/ha; im ungenutzten Keula wurden höhere Vorräte gemessen. Stand 3 macht daraus ein stetiges Dichtesterben, die Grenze hält aber im Mittel; Keula ohne Nutzung bleibt rund 25 % unter dem gemessenen Vorrat.
- Einwuchs: Im Buchenplenterwald etwa 10 je ha und Jahr (Stand 6; Stand 4: 7, bis 19.12.2026: 10). Der alte Sollwert 60 ist umstritten; belegbar sind etwa 4–17 (Wissensbasis, Testfall 1). Die Restlicht-Untergrenze hält die Verjüngung auch unter dichtem Buchenschirm am Leben; der Einwuchs bricht ohne Nutzung deshalb nicht so stark ein, wie Keula und Zingg es beschreiben (Exploratorien: bei G über 35 m²/ha noch etwa 3,7 je ha und Jahr).
- Licht unter Buche (seit 20.12.2026, c = 0,146): Reine Buche erreicht die Restlicht-Untergrenze (3,1 %) schon bei 23,8 m²/ha, also bei der Grundfläche des Thüringer Plenterwalds. Darüber hängen Bodenlicht, Verjüngung und Einwuchs unter reiner Buche nicht mehr von der Grundfläche ab; der Einbruch des Einwuchses ohne Nutzung (Keula) ist noch schwächer als vorher (Prüfbericht Abschnitt 16). Der Lichtkoeffizient selbst ist eine eigene Rechnung aus Simulationswerten („nur Größenordnung“). Ein Versuch ohne Untergrenze mit kalibriertem Koeffizienten (Raster 0,09–0,12) traf die Exploratorien etwas besser, machte reine Buche aber heller als gemessen und verfehlte Testfall 12 und den Hainich-Vorrat; er ist verworfen (Abschnitt 17).
- Die Kippschwelle des Nachwuchses nach Schütz (10-cm-Buche bei 25–27 m²/ha nahe null) gibt der Kern nicht wieder: Er folgt der BWI, in der stark unterdrückte dünne Buchen noch etwa 1,2–1,6 mm/a wachsen.
- Abstandsunabhängig: Z-Baum-Freistellung entnimmt die stärksten Nicht-Z-Bäume, nicht die räumlichen Nachbarn.
- Lichtkoeffizienten fehlen für Tanne, ALH und ALN (siehe Spielannahmen). Kiefer nutzt einen Wert für ältere Bestände; in 20–35 Jahre alten Kiefernbeständen ist es dunkler (Testfall 18).
- Licht unter dichter Buche (seit 22.12.2026, Stand 6, Prüfbericht Abschnitt 20): Über 23,8 m²/ha sinkt das Licht unter reiner Buche weiter (weiche Untergrenze). Damit hängen Verjüngungsschicht und Einwuchs wieder von der Grundfläche ab: Im ungenutzten Buchen-Altbestand fällt der Einwuchs bei steigender Grundfläche (Keula ohne Nutzung 13,6 → 5,8 je ha und Jahr in 45 Jahren, vorher 9,8 → 6,5), die Pflanzen über 3 m nehmen ab. Die Lichtwerte bleiben über dem Hainich-Sensormittel (2,4 statt 1,5 % bei 36,55 m²/ha); der Gleichgewichts-Einwuchs bei 20–25 m²/ha liegt höher als die Langula-Rechnung nach Schütz (19,5 / 8,4 / 7,9 statt 6,0 / 2,0 / 1,2; vorher 14,4 / 5,9 / 5,9).
- Lichtmodell (Prüfung 22.12.2026, Prüfbericht Abschnitt 18): Form ohne Blattfläche und ohne Lichtverteilung bleibt; Stand 6 setzt nur die Untergrenze weich fort. Kein frei nutzbares, belegtes Verfahren ist mit den vorhandenen Daten klar besser: Beer-Lambert mit Blattfläche (4C) braucht eine Blattflächen-Allometrie je Art, die die Wissensbasis nicht hat; eine Lichtverteilung (Anteil der Fläche unter x %) ist nicht beziffert; die Form ohne Untergrenze ist verworfen (Abschnitt 17); neu kalibrieren geht nur mit den Rohdaten.
- Mast, Kulturen, Feinerschließung, Nieder- und Mittelwald (seit 22.12.2026) sind nicht an Thüringer Beständen geprüft, sondern nur auf ihre Regeln und Zahlen; Ausschlag und Wuchs der Stockausschläge sind gesetzt.
- Sterben dünner Buchen: Holzwarth (ungenutzter Buchenwald) misst bei 10 cm 1,2 %/a, die ungenutzten Exploratorien-Flächen 0,47 %/a bei 7–12 cm; der Kern liegt dazwischen.

- Verjüngung in Öffnungen (seit 23.12.2026): Dichten und Zuwächse stammen überwiegend von großen Schweizer Sturmflächen und gelten hier auch für Lücken. Die Bäume selbst konkurrieren weiter im Bestandesmittel, eingewachsene Bäume in einer Lücke wachsen deshalb zu langsam. Randbäume und Nachbarbestände außerhalb der Fläche werfen keinen Schatten auf eine ganz geräumte Fläche. Lücken unter etwa 0,05 ha erkennt das Raster nur teilweise.

## Spielannahmen

1. Arten ohne eigenen Lichtkoeffizienten (Stand 3): Tanne wie Buche (seit 20.12.2026 0,146, vorher 0,121; schattenertragende, dichte Krone); ALH wie Eiche (0,078); ALN wie Kiefer (0,034). Fichte, Douglasie und Lärche haben seit Stand 3 gemessene Werte (`slp-sonohat-b-*`). Die Restlicht-Untergrenze gilt nur für den Laubholzanteil (Buche, Eiche, ALH, ALN), weil sie aus Mittelwerten im Buchenurwald abgeleitet wurde. Als Untergrenze ist sie nicht belegt: Sensormessungen unter dichtem Buchenschirm liegen darunter (Wissensbasis, Eintrag zu Licht und Verjüngung unter Buchenschirm). Sie ist eine Modellgröße; ein Ersatz durch eine Lichtfunktion ohne Untergrenze wurde gerechnet und verworfen (PRUEFBERICHT, Abschnitt 17).
2. Verjüngung: Höhenzuwachs Fichte, Douglasie, ALH wie Buche (Tanne bis Stand 3 ebenfalls, seit Stand 4 eigene Beziehung, Spielannahme 28); Kiefer, Lärche, ALN wie Eiche. Schattensterben Tanne wie Buche, alle übrigen wie Ahorn. Kompensationspunkt wie bei der Zuordnung des Höhenzuwachses.
3. Verjüngung: 1 %/a Sterben ab 20 % Licht, linear zwischen Kompensationspunkt und 20 %; unter dem Kompensationspunkt steigt die Rate bis zum Doppelten.
4. Ligot-Funktion mit α = 0 und über 3 m Höhe hinaus verwendet; Derbholzschwelle in der Verjüngungsschicht bei 9 m Höhe.
5. Bodenlicht nur aus der Grundfläche der Derbholzbäume; die Verjüngung beschattet sich nicht selbst.
6. Maximale Grundfläche: Tanne wie Fichte, Lärche wie Kiefer, ALH wie Buche, ALN wie Eiche; zwischen 20 und 30 m Oberhöhe linear, außerhalb festgehalten.
7. Totholzabbau: Lärche wie Kiefer, Douglasie und Tanne wie Fichte, ALH wie Ahorn, ALN wie Birke (beide frühe Phase); Abbau exponentiell.
8. Höchstalter: Tanne wie Buche (300 Jahre), ALH wie Esche, ALN wie Moorbirke.
9. Ertragstafel-Zuordnung (Bonität, Zielstärke): Tanne wie Fichte, Lärche wie Kiefer, ALH wie Buche, ALN wie Kiefer. Volumenfunktion: Tanne wie Fichte, ALH wie Buche, ALN wie Birke (`sa-volumen-zuordnung`, `sa-volumen-hoehengrenze`).
10. Zuwachs und Höhe: Arten ohne eigene Gleichung nutzen die Fichte.
11. Hochdurchforstung: Standardstärke 0,2 der Grundfläche, angelehnt an die höchste Absenkung des Bestockungsgrads je Eingriff (`et-bestockungsgrad-absenkung-max-hf2`).
12. Einwachsende Bäume haben 7,0 cm BHD.
13. Ernte-Reste und Stöcke gehen nicht ins Totholz.
14. Startbestände: BHD normalverteilt (Ertragstafel) bzw. gleichmäßig innerhalb der Klasse (Verteilung); Verjüngung im Gleichgewicht, wenn nicht bekannt.
15. Exploratorien-Arten: Vogelkirsche (Prunus) und Eberesche (Sorbus aucuparia) zählen zu ALN, Mehlbeere und Elsbeere zu ALH.
16. Exploratorien-Sterben: Auf Flächen ohne Nutzung gilt ein in der Folgeinventur fehlender Baum als umgefallen und tot; auf genutzten Flächen zählen nur stehend tote Bäume, fehlende werden mit halber Periode zensiert.
17. Exploratorien-Einwuchs: Ein neuer Baum gilt als eingewachsen, wenn sein BHD höchstens 7 cm + 0,8 cm je Jahr der Periode beträgt (größere neue Bäume gelten als übersehen).
18. Die Ansamung für buchendominierte Bestände gilt auch für den Buchenplenterwald, obwohl die Exploratorien-Flächen keine Plenterstruktur haben.
19. Bonität Stand 2: Oberschicht = Höhenmessbäume mit BHD ab 0,8 · größter gemessener BHD der Art am Trakteck in der Inventur.
20. Verjüngung Stand 3: Der Höhenzuwachsfaktor über 3 m gilt für alle Arten gleich (kalibriert an Buche).
21. Selbstausdünnung der Verjüngung: Stützpunkte aus Eichen-Naturverjüngung gelten für alle Arten; Ausdünnung gleichmäßig über Arten und Klassen.
22. Dichtesterben: Gmax bei 30 m Oberhöhe für die Schätzung; Form `(BAL/G) · exp(q · (G/Gmax − 1))`; Sicherung beim 1,1-Fachen von Gmax.
23. Alterssterben dicker Bäume nur für Buche (nur dort belegt); außerhalb 60–100 cm mit derselben Form fortgeschrieben.
24. Unterdrückung: Schwelle BAL/G = 0,7 und Bezug 7 cm in `u` gesetzt, nicht geschätzt.
25. Schirmhieb: Bodenlicht nach dem Hieb aus der Grundfläche der verbleibenden Mischung; Restlicht-Untergrenze bei der Zielrechnung nicht berücksichtigt.
26. Unterdrückung Stand 4: eine gemeinsame Schwelle u0 für alle Arten, gewählt auf dem Raster 0; 0,1; …; 0,5 nach der kreuzvalidierten Devianz (zehn Traktgruppen) über Buche, Fichte, Kiefer und Eiche; Zählfaktor 4 m²/ha als Skalenkorrektur für alle Inventuren.
27. Ungenutzt (Stand 4): Ohne Angabe im Standort gilt ein Bestand nach mehr als 10 Jahren ohne Entnahme als ungenutzt (`mortalitaet.buche_dick.ruhe_jahre`); die Zahl ist gesetzt, nicht geschätzt. Ein neu erzeugter Bestand ohne Angabe gilt zunächst als genutzt.
28. Höhenzuwachs der jungen Tanne (Stand 4): Ardennen-Gleichung (Nadelholzbestände im Umbau) gilt für Thüringen; Mittel aus vorwüchsigen und unterdrückten Pflanzen; Sättigungsform statt Potenz über 20 % Licht. Fichte, Douglasie und Edellaubholz bleiben bei der Buche, Kiefer, Lärche und ALN bei der Eiche (Spielannahme 2).
29. Die Spielannahmen der Teile vom 22.12.2026 (Mast, Kulturen, Feinerschließung, Betriebsformen) stehen mit Kennung, Regel und Begründung in `annahmen.json` (`sa-mast-*`, `sa-kultur-*`, `sa-saat-*`, `sa-erschliessung-flaeche`, `sa-gassen-lage`, `sa-ausschlag-*`, `sa-mittelwald-oberholz`, `sa-teilflaeche`, `sa-spanne-mitte`).
30. Weiche Restlicht-Untergrenze (Stand 6, `sa-weiche-lichtuntergrenze` in `annahmen.json`): Über G* setzt sich das Licht exponentiell mit eigener Steigung c2 fort; die Form ist gewählt, weil eine Messreihe Licht gegen Grundfläche unter reiner Buche über 24 m²/ha fehlt.
31. Verjüngung in Lücken und auf Freiflächen: `sa-raster-*` in `annahmen.json`.

## Ausführen

```
node --test simulation/kern/test/            # alle Tests
node simulation/kern/test/bericht.js         # Vergleichstabellen für den Prüfbericht
python3 werkzeuge/kalibrierung/kalibriere_kern.py DATENORDNER --exploratorien ORDNER   # Koeffizienten neu erzeugen (Stand 2)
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

## Datenquellen und Dank

- Thünen-Institut, Bundeswaldinventur (BWI 2002, 2012, 2022, Kohlenstoffinventur 2017), Rohdaten über die Web-API, https://bwi.info (CC BY-SA 4.0).
- NW-FVA-Ertragstafeln 2024, Albert, Nagel, Schmidt, Nagel, Spellmann (CC BY 4.0).
- Biodiversitäts-Exploratorien, Einzelbauminventuren der Waldflächen (BExIS-Datensätze 31718, 21426, 31487, 22846, 23368, 32375; CC BY 4.0). Vollständige Zitate mit Version stehen in `koeffizienten.json → exploratorien.zitate` und im Steckbrief `quellen/schall-2025-exploratorien-waldinventuren.md`. Die Datenvereinbarung der Exploratorien gilt auch für die daraus abgeleiteten Werte.

This work is based on data obtained within the DFG Priority Program 1374 ‘Biodiversity Exploratories’. We thank the staff of the three Exploratories, the BE central office and the BExIS team for their work in maintaining the plot and project infrastructure, and Markus Fischer, the late Elisabeth Kalko, Eduard Linsenmair, Dominik Hessenmöller, Jens Nieschulze, Daniel Prati, Ingo Schöning, François Buscot, Ernst-Detlef Schulze and Wolfgang W. Weisser for their role in setting up the Biodiversity Exploratories project.

## Lizenz

Code: AGPL-3.0-only. `koeffizienten.json` ist aus den BWI-Rohdaten abgeleitet und steht unter **CC BY-SA 4.0**. Die aus den Exploratorien abgeleiteten Teile (`mortalitaet.zusatz_exploratorien`, `verjuengung.ansamung_buchen_dauerwald`, `exploratorien`) stehen für sich unter CC BY 4.0; die Gesamtdatei bleibt wegen der BWI-Anteile CC BY-SA 4.0. Datenquelle und Lizenz stehen je Teilmodell in der Datei. Die übrigen Kennzahlen stammen aus der Wissensbasis (Kennung je Wert).
