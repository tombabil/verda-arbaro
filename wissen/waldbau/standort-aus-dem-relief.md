---
titel: Standort aus dem Relief – Wasserhaushalt, Wuchsleistung und Verjüngung nach Exposition, Hangposition und Gründigkeit
thema: waldbau
status: umstritten
stand: 2026-12-20
geltung: Mitteleuropa; Kartierregeln aus Niedersachsen, Sachsen-Anhalt (ostdeutsches Verfahren wie Thüringen), Hessen und Bayern; Übertragung auf Thüringen (Muschelkalk, submontan) als Annahme gekennzeichnet
quellen: [nfp-2007-schaetzrahmen-bergland, schmidt-2015-synopse-standortskartierung, buresch-2023-standortserkundung-sachsen-anhalt, thueringenforst-2015-baumartenempfehlung-erlaeuterung, thueringenforst-2015-baumartenempfehlung-tabellenwerk, bmel-2021-aufnahmeanweisung-bwi2022, weis-goettlein-2009-wasserhaushalt-bergwald, weis-2022-wasserversorgung-klimawandel, nlf-2019-klimaangepasste-baumartenwahl, schmidt-2020-standortsensitive-bonitaetsfaecher, schmidt-2021-wachstum-klimawandel-st, beven-2021-topmodel-geschichte, soerensen-2006-twi-berechnung, agren-2014-bodenfeuchte-indizes, riihimaeki-2021-twi-aufloesung, saga-2026-wetness-index, weiss-2001-tpi, mccune-keon-2002-heat-load, mccune-2007-heat-load, brandl-2014-standortsindex-fichte-bayern, schadauer-1999-oberhoehenbonitaet-fichte, claessens-1999-edellaubholz-wallonie, vandermaaten-2012-buche-exposition-tuttlingen, gallo-2014-spaetfrost-frostmulden, radler-2010-kahlschlag-mikroklima, lwf-2022-merkblatt-31-spaetfrost, fidej-2018-verjuengung-windwurf-slowenien, ruppert-2016-buchenverjuengung-buchberg, wohlgemuth-2002-kleinstandorte-windwurf, angst-kupferschmid-2023-verbiss-buchenwald, bernard-2024-verbiss-hoehenlage, thueringenforst-2026-forstliche-geodaten]
---

# Standort aus dem Relief

Dieser Eintrag behandelt, wie das Relief den Wasserhaushalt, das Wachstum und die Verjüngung verändert. Störungen (Dürresterben, Sturm, Käfer, Frostschäden an Altbäumen) in Abhängigkeit vom Relief stehen in `../klima-schaeden/relief-und-stoerungen.md`.

## Kurzfassung

- **So arbeitet die Standortskartierung.** Sie leitet den Wasserhaushalt im Bergland aus Geländeform, Exposition, Neigung und Boden ab, schätzt ihn aber gutachtlich und rechnet ihn nicht.
  - Feste Schwellen fanden sich im Volltext nur im niedersächsischen Schlüssel [nfp-2007-schaetzrahmen-bergland, S. 3–5]:
    - Sonnhang: Exposition OSO über S bis WNW. Schatthang: WNW über N bis OSO.
    - Eben: bis 3° (5 %). Steilabsturz: über 45°.
    - Mulden, Täler, Schluchten und Quellen werden ohne Rücksicht auf die Exposition verschlüsselt.
  - Das ostdeutsche Verfahren, nach dem auch Thüringen kartiert, verschlüsselt den Geländewasserhaushalt mit Ziffern 1 bis 9. Zusätze stehen für schattseitig (a), sonnseitig (s), hängig (h), Steilhang (H, über 25°) und verhagert (v) [schmidt-2015-synopse-standortskartierung, S. 15; buresch-2023-standortserkundung-sachsen-anhalt, S. 15–16, 34].
  - Die Schwellen für a, s und h sind in keiner frei zugänglichen Quelle genannt.
- **Wachstum.** Am verlässlichsten wirkt die Hangposition, also Oberhang und Kuppe gegen Unterhang und Mulde, zusammen mit der Gründigkeit.
  - Inventurmodelle für Fichte: 1–3 m Oberhöhenbonität zwischen Ober- und Unterhang, Rendzina gegenüber anderen Kalkböden etwa −10 % [schadauer-1999-oberhoehenbonitaet-fichte, S. 107–109, Tab. 47].
  - Bayerische Inventur: bis etwa 2,5 m mehr Höhe in Mulden und an Unterhängen (eigene Ablesung) [brandl-2014-standortsindex-fichte-bayern, S. 2636–2637, Abb. 7].
  - Die Exposition wirkt schwächer und nicht überall in dieselbe Richtung: 1–2,3 m bei der Fichte, je nach Region ein anderes Optimum [schadauer-1999-oberhoehenbonitaet-fichte, S. 104].
  - Nur auf steilen, flachgründigen Kalkhängen gibt es große Unterschiede. Bei der Buche in Tuttlingen wuchsen herrschende Bäume am Südwesthang 4,8 m niedriger und rund 19 % langsamer in die Dicke als am Nordosthang [vandermaaten-2012-buche-exposition-tuttlingen, Tab. 1].
- **Verjüngung.** In Pflanzenhöhe sind Frostmulden in einer Spätfrostnacht rund 4–5 K kälter als ein nahe gelegener Hang [gallo-2014-spaetfrost-frostmulden, S. 37, Tab. 2].
  - Auf Südlagen ist die Verjüngung lückiger [fidej-2018-verjuengung-windwurf-slowenien, Ergebnisse], die Gesamtdichte hing aber nicht von der Exposition ab.
  - Hangneigung beeinflusste den Verbiss in einer Schweizer Studie nicht [angst-kupferschmid-2023-verbiss-buchenwald, Abschnitt 3.3].
- **Geländekennwerte.** Für die Simulation reichen wenige Größen: Hangposition (TPI oder Wölbung), Wärmebelastung aus Exposition und Neigung (Heat Load Index), ein Feuchteindex und die Gründigkeit aus der Standortskarte.
  - Ein Feuchteindex aus dem 1-m-Modell ist zu fein. Die Quellen empfehlen 4–7 m [riihimaeki-2021-twi-aufloesung, S. 13] oder sogar 24–50 m [agren-2014-bodenfeuchte-indizes, S. 3628–3629].

## Grundlagen

### 1. Wie die Standortskartierung den Wasserhaushalt aus dem Relief ableitet

**Niedersachsen (Geländeökologischer Schätzrahmen, Bergland).** Die erste Ziffer des Standortstyps (Wasserhaushaltszahl 1–29) verbindet Bodenfeuchte und Geländeform. Den Gesamtwasserhaushalt ergibt erst die Verbindung mit dem Regionalklima des Wuchsbezirks [schmidt-2015-synopse-standortskartierung, S. 12–13]. Die Klassen [nfp-2007-schaetzrahmen-bergland, S. 2–5]:

| Lage | Wasserhaushaltszahlen | Relief- und Expositionsregel |
|---|---|---|
| Schluchten, Kerbtäler, Rinnen | 1–4 | nicht expositionsabhängig; tiefe Täler mit weniger Einstrahlung gelten als kühler und feuchter |
| Täler, Hangfüße, Quellen | 5–8 | nicht expositionsabhängig; Grundwasser 60–100 cm (5), 100–150 cm (7), tiefer als 150 cm (8) |
| Ebenen, breite Rücken, Plateaus | 9–11 | bis 5 % (3°) Neigung; Frische hängt von Substrat und Gründigkeit ab |
| Stauwasser in ebener Lage | 12–15 | nicht an Sonn- oder Schatthängen über 10 % Neigung |
| Moore | 16 | nicht expositionsabhängig |
| Schatthänge und Schatthangmulden | 17–20 | WNW über N bis OSO; kühler, frischer, weniger Verdunstung; höchstens 45° |
| Sonnhänge und Sonnhangmulden | 21–25 | OSO über S bis WNW; wärmer, weniger frisch, mehr Verdunstung; höchstens 45° |
| schmale Rücken, Kuppen, Oberhänge, Plateauränder | 26–27 | seitlicher Wasserabfluss, Wind, starke Verdunstung |
| Steilabstürze | 28–29 | über 45° |

Innerhalb der Hangklassen hängt der Frischegrad laut Schlüssel von Neigung, Substrat und Gründigkeit ab [nfp-2007-schaetzrahmen-bergland, S. 4–5]. Eine Zahl dafür, wie viel Neigung wie viel trockener macht, gibt der Schlüssel nicht.

**Ostdeutsches Verfahren (Sachsen-Anhalt, gleicher Ursprung wie Thüringen).**
- **Ziffern.** Der Geländewasserhaushalt wird im Hügelland und Mittelgebirge mit Ziffern verschlüsselt [schmidt-2015-synopse-standortskartierung, S. 15]:
  - 1 sehr frisch – feucht und kühl, 2 sehr frisch – luftfeucht, 3 sehr frisch
  - 4 frisch, 5 mäßig frisch
  - 6 mäßig trocken, 7 trocken, 8 sehr trocken, 9 sehr trocken – dürr
- **Variantenzeichen.** Exposition und Wind stehen in eigenen Zeichen: a schattseitig, s sonnseitig, h hängig, H Steilhang, v verhagert [ebd., S. 15].
- **Kammlagen.** Sie haben eigene Stufen: 15 geschützt-frischer, 16 ungeschützt-trockener [buresch-2023-standortserkundung-sachsen-anhalt, S. 15–16].
- **Standortsgruppe.** Aus Geländewasserhaushalt bzw. Grund- und Stauwasser folgt die Feuchtestufe der Standortsgruppe (Klimastufe, Nährkraftstufe, Feuchtestufe). Steile, exponierte, trockene Standorte erhalten die Zusätze S oder X [schmidt-2015-synopse-standortskartierung, S. 16].
- **Steilhang.** „Steilhanglage“ heißt über 25° Neigung [buresch-2023-standortserkundung-sachsen-anhalt, S. 34].
- **Gegenüberstellung mit Niedersachsen** [schmidt-2015-synopse-standortskartierung, S. 51–54, Anhang 3]:
  - Schatthang frisch (19) = −4a
  - Sonnhang mäßig sommertrocken bis trocken (25) = −6s
  - Kuppen und Oberhänge (26/27) = −6/−7, teils verhagert
  - Steilabstürze (28/29) = −7 bis −9

**Wie häufig die Relief-Stufen sind (Sachsen-Anhalt).**
- Im Hügelland tragen über 80 % der kartierten Fläche eine reliefbedingte Mesoklima- oder Wasserhaushaltsangabe. Am häufigsten ist −5 (mäßig frisch) mit rund 58 %, dann −5h und −6 mit je rund 11 % [buresch-2023-standortserkundung-sachsen-anhalt, S. 29].
- Im Harz tragen 86.500 von 93.500 ha eine solche Angabe. Je etwa 1.500 ha sind Steilhanglagen (−5H, −6H) [ebd., S. 34].

**Thüringen.**
- **Was öffentlich vorliegt.** Das Erläuterungsheft zur Baumartenwahl sagt, dass für ganz Thüringen Informationen zu Relief, Hangneigung und Exposition vorliegen [thueringenforst-2015-baumartenempfehlung-erlaeuterung, S. 3]. Die Baumartenempfehlung nutzt aber nur Standortseinheit und Klimabereich [ebd., S. 17].
- **Feuchtestufe im Tabellenwerk.** Terrestrisch 1 frisch bis X sehr trocken, dazu U „schutzwaldartig“ und v „verhagert“ (siehe `baumartenwahl-tabellenwerk-thueringen.md`).
- **Offene Standortskarte.** Sie hat die Felder W_STUFE und MESOKLIMA, deren Codes ohne Legende nicht lesbar sind [thueringenforst-2026-forstliche-geodaten, Feldliste; siehe `../geodaten/forstliche-geodaten-thueringenforst.md`].
- **Annahme, nicht geprüft.** Diese Felder enthalten vermutlich die ostdeutsche Verschlüsselung (Ziffer plus a/s/h/H/v). Die Thüringer Kartieranleitung war nicht frei zugänglich.

**Hessen.** Der Geländewasserhaushalt wird vor allem über ökologische Artengruppen und Rahmenwerte der nutzbaren Feldkapazität angesprochen; Relief und Boden dienen zur Absicherung [schmidt-2015-synopse-standortskartierung, S. 18].

**Bayern (Modell statt Schätzung).**
- **Eingangsklassen.** Klima, Neigung (5°-Klassen, 0–85°), Exposition (8 Klassen) und 1.156 Bodeneinheiten werden verschnitten [weis-2022-wasserversorgung-klimawandel, S. 9–10].
- **Modell.** LWF-Brook90 rechnet je Einzelstandort das Verhältnis von tatsächlicher zu potentieller Transpiration; daraus werden 7 Wasserhaushaltsklassen gebildet [ebd., S. 9–10].
- **Grenze.** Zufluss von Hang- und Grundwasser bildet das eindimensionale Modell nur ab, soweit die Bodenbeschreibung ihn enthält [ebd., S. 11]. Gerade die Umverteilung von der Kuppe in die Mulde fehlt also.

**Hangpositionen der Bundeswaldinventur.**
- **Codes.** Die BWI erfasst die Geländeform als Ebene, hügelig, Tallage (optional mit oder ohne Kaltluftstau), Hanglage (optional unten, mitte, oben) und Hoch-, Kamm- oder Plateaulage [bmel-2021-aufnahmeanweisung-bwi2022, Abschnitt 5.1.7, S. 42–43].
- **Thüringen.** Es nutzt nur die groben Codes, ohne Unterteilung der Hanglage.
- **Neigung und Exposition.** Beide werden im Umkreis von 25 m gemessen; bis 3° entfällt die Exposition [ebd.].

**nFK als Teilgröße.** Die Synopse ordnet den Wasserhaushaltsstufen Rahmenwerte der nutzbaren Feldkapazität (nFK) je 10 dm Boden zu. Sie reichen von über 200 mm (nachhaltig frisch) bis unter 30 mm (trocken). In Sachsen-Anhalt gilt „mäßig trocken“ (70–80 mm) als typisch für Oberhänge und Kuppen [schmidt-2015-synopse-standortskartierung, S. 25, Tab. 5]. Die nFK ist aber nur eine Teilgröße: Wegen seiner Geländelage kann ein Standort in einer Stufe stehen, zu der seine nFK nicht passt [ebd., S. 26].

**Exposition als Höhenverschiebung.**
- **Höhenstufen.** In Niedersachsen reicht die kolline Stufe an Sonnhängen bis 390 m, die submontane beginnt an Nordhängen schon bei 230 m [schmidt-2015-synopse-standortskartierung, S. 22].
- **Eichenanbau.** Die Niedersächsischen Landesforsten setzen die Grenze an Schatthängen bei 400 m, an Sonnenhängen bei 450 m [nlf-2019-klimaangepasste-baumartenwahl, S. 17].
- **Österreichische Inventur.** Der Süd-Nord-Unterschied der Fichtenbonität am Silikat-Alpenostrand entspricht rund 250 m Seehöhe [schadauer-1999-oberhoehenbonitaet-fichte, S. 104].
- Exposition wirkt also wie eine Verschiebung der Höhenlage um einige Dutzend bis einige Hundert Meter. Die Spanne ist groß und nicht auf Thüringen geeicht.

**Strahlung.** In den Bayerischen Alpen (47,5° N), Vegetationszeit 2003, wurde die Strahlung relativ zur Ebene berechnet [weis-goettlein-2009-wasserhaushalt-bergwald, S. 26–27]:
- Südhang mit 28° Neigung: +11 %
- Ost- und Westhänge: bis +9 %
- Nordhänge: bis −21 %
- Ohne Rückkopplung kann die Transpiration am Südhang danach etwa ein Drittel höher liegen [ebd., S. 27]. Das ist eine Abschätzung, keine Messung.

**Flachgründige Kalkböden.** Der Ah-Horizont einer Rendzina speichert 26 Vol.-% nutzbares Wasser. Für 100 mm Vorrat braucht es rund 40 cm davon; Standorte mit über 100 mm überstehen 20 regenfreie Tage ohne Trockenstress [weis-goettlein-2009-wasserhaushalt-bergwald, S. 26].

### 2. Geländekennwerte aus Höhenmodellen

**Topographischer Feuchteindex (TWI).**
- **Formel.** TWI = ln(a / tan β). a ist die spezifische Einzugsfläche, also die oberhalb einströmende Fläche je Meter Konturlänge in m²/m; β ist die lokale Neigung [soerensen-2006-twi-berechnung, S. 101].
- **Herleitung.** Unter Fließgleichgewicht wird ein Punkt gesättigt, wo a / tan β einen Schwellenwert überschreitet [beven-2021-topmodel-geschichte, S. 528, Gl. 1–5].
- **Algorithmus.** Mehrfach-Fließrichtungen (FD8, MD∞) sind besser als eine einzige Richtung (D8). Niedrige Verteilungsexponenten (0,5–2) eignen sich für Bodenfeuchte [soerensen-2006-twi-berechnung, S. 110–111].
- **Rasterweite.** D8 hat bei 1 m praktisch keine Erklärungskraft [riihimaeki-2021-twi-aufloesung, S. 9–10].

**SAGA-Feuchteindex.**
- **Rechnung.** Der Index hebt die Einzugsfläche flacher Zellen über eine neigungsabhängige „Saugwirkung“ von Nachbarzellen an. Der Index ist dann der Logarithmus dieser modifizierten Fläche geteilt durch tan β [saga-2026-wetness-index, Quelltext].
- **Wirkung.** Er sagt in Talböden höhere Feuchte voraus als der TWI [ebd., Dokumentation].
- **Rasterweite.** Er ist bei 2 m und feiner der stärkste Index und sehr robust gegen Höhenfehler [riihimaeki-2021-twi-aufloesung, S. 10–13].
- **Originalarbeiten.** Böhner u. a. 2002 und Böhner & Selige 2006 waren nicht frei zugänglich.

**Welche Rasterweite?** Die Quellen widersprechen sich (siehe Streitpunkte):
- Schweden, 2-m-Laserscanning: Der TWI traf Nassflächen erst ab 24 m gut, am besten bei 24 m bzw. 50 m. Der Index „Depth to Water“ brauchte keine Vergröberung [agren-2014-bodenfeuchte-indizes, S. 3628–3629, Tab. 1].
- Finnland, 46.000 Messungen: Das Optimum lag über alle Algorithmen bei 4–7 m, der beste Einzelwert bei FD8 mit 2 m. Kein Verfahren hatte sein Optimum bei 1 m [riihimaeki-2021-twi-aufloesung, S. 9–13].
- Beide Quellen stimmen überein: 1 m ist für einen Feuchteindex zu fein.

**Hangposition (TPI).**
- **Formel.** Der TPI ist die Höhe einer Zelle minus die mittlere Höhe ihrer Umgebung. Er hängt stark vom gewählten Radius ab [weiss-2001-tpi].
- **Klassen** über den standardisierten TPI (SD = Standardabweichung) [weiss-2001-tpi; agren-2014-bodenfeuchte-indizes, S. 3626]:

| Klasse | standardisierter TPI | Neigung |
|---|---|---|
| Rücken | über +1 SD | – |
| Oberhang | +0,5 bis +1 SD | – |
| Mittelhang | −0,5 bis +0,5 SD | über 5° |
| Ebene | −0,5 bis +0,5 SD | höchstens 5° |
| Unterhang | −1 bis −0,5 SD | – |
| Tal | unter −1 SD | – |

- **Wirkung auf die Bodenfeuchte.** In Schweden war die Klasseneinteilung bei 50 m Fenster am besten, aber schwächer als die Feuchteindizes [agren-2014-bodenfeuchte-indizes, S. 3628].
- **Massenbilanzindex.** Der verwandte Massenbilanzindex aus einem 50-m-Raster war in Bayern die stärkste Reliefgröße für das Fichtenwachstum [brandl-2014-standortsindex-fichte-bayern, Tab. 5, S. 2636].

**Wärmebelastung (Heat Load Index).**
- **Einfacher Index.** Er setzt Nordost auf 0 (kühl) und Südwest auf 1 (warm) [mccune-keon-2002-heat-load, S. 603].
- **Gleichungen.** Für die potentielle direkte Jahresstrahlung gibt es Gleichungen in Breite, Neigung und „gefalteter“ Exposition für Breiten bis 60° N, mit Bestimmtheitsmaß 0,96–0,98 [ebd., Tab. 2, S. 605]. Für die Wärmebelastung wird die Exposition um die Achse Nordost–Südwest gefaltet.
- **Grenze.** Horizontabschattung und Bewölkung fehlen [ebd., S. 605].
- **Berichtigung.** McCune (2007) berichtigt zwei Fehler der Arbeit von 2002. Der einfache Index tan(Neigung)·cos(Exposition − 180°) passt deutlich schlechter [mccune-2007-heat-load, S. 751–752].
- „Northness“ (cos Exposition) und „eastness“ (sin Exposition) sind verbreitete Umformungen. Eine Primärquelle, die sie definiert, wurde nicht gefunden.

**Kaltluft.**
- Die BWI kennt „Tallage mit Kaltluftstau“ als eigene Klasse [bmel-2021-aufnahmeanweisung-bwi2022, S. 43].
- SAGA hat ein einfaches Kaltluftabfluss-Werkzeug ohne veröffentlichte Formel [saga-2026-wetness-index, Dokumentation].
- Schwellen, mit denen Mulden aus einem Höhenmodell als Frostmulden ausgewiesen werden (Senkentiefe, negativer TPI bei geringer Neigung), wurden in keiner zugänglichen Primärquelle gefunden. Die Hangregel „Kaltluft fließt ab“ belegen aber Messungen (Abschnitt 4).

### 3. Wirkung auf die Wuchsleistung

**Hangposition: der verlässlichste Reliefeffekt.**
- **Österreich, Fichte** [schadauer-1999-oberhoehenbonitaet-fichte, S. 107–109, Tab. 46–47]:
  - Oberhang: Faktor 0,91–0,96 auf die Oberhöhenbonität. Unterhang: Faktor 1,03–1,09.
  - Der Autor fasst zusammen: Das Relief verschiebt die Oberhöhenbonität um 1–3 m.
  - Mit dem Relief ändern sich oft auch Wasserhaushalt und Vegetation, was die Unterschiede verstärkt.
- **Bayern, Fichte, 1.002 BWI-Punkte.**
  - Von allen Reliefgrößen blieben nur der Massenbilanzindex und ein Bodenfeuchteindex im Modell. Exposition, Neigung und TWI blieben draußen [brandl-2014-standortsindex-fichte-bayern, Tab. 5, S. 2636].
  - Mulden und Unterhänge wuchsen höher, Kuppen und Oberhänge niedriger. Grob abgelesen sind es +2,5 m bis −0,5 bis −1 m Teileffekt [ebd., Abb. 7, S. 2637].
- **Wallonien, Edellaubholz (Oberhöhe H50).**
  - Esche: Tal und Mulde 27,5 m, Plateau und Hang über 10° 24,2 m [claessens-1999-edellaubholz-wallonie, Tab. 3, S. 178].
  - Bergahorn: Hangfuß 23,9 m, Plateau 20,6 m [ebd., Tab. 4].
  - Vogelkirsche: Hangfuß 24,1 m, Oberhang 20,9 m [ebd., Tab. 5, S. 179].
  - Das sind einfache Klassenmittel, in denen Lage und Gründigkeit vermischt sind.

**Gründigkeit, Rendzina.**
- Fichte auf Karbonat: Rendzina hat den Faktor 0,89–0,90, Mischboden Rendzina/Terra fusca 0,94–0,96 gegenüber den übrigen Kalkböden. Seichtgründige Standorte bis 30 cm sind ebenfalls schlechter [schadauer-1999-oberhoehenbonitaet-fichte, S. 108, Tab. 47].
- Esche: Böden unter 40 cm senken die H50 im Mehrfachmodell um 2,5 m [claessens-1999-edellaubholz-wallonie, S. 177].
- Hessische Kartierweiser:
  - Buche: Ertragsklasse II,0 bei „ziemlich frisch“, II,5 bei „mäßig frisch“, III (höchstens II,5) an Oberhängen mit 20–30 cm Decksediment.
  - Eiche: III bis III,5 bei „mäßig trocken“, IV bei „trocken“.
  - Quelle: [schmidt-2015-synopse-standortskartierung, S. 25, Tab. 5].

**Exposition: schwächer und nicht einheitlich.**
- **Österreich, Fichte, bei 60 % Neigung** [schadauer-1999-oberhoehenbonitaet-fichte, S. 104]:
  - Silikat-Alpen: etwa 1 m zwischen bester und schlechtester Exposition, mit leichtem Vorteil für Südhänge.
  - Silikat-Alpenostrand: 2,3 m zwischen Süd und Nord, Süden besser.
  - Trockenes Mühl- und Waldviertel: Optimum im Nordosten.
- **Tuttlingen, Buche auf flachgründigem Kalk der Schwäbischen Alb, 23–30° Neigung** [vandermaaten-2012-buche-exposition-tuttlingen, Tab. 1 und S. 2]:
  - Herrschende Buchen: am Nordosthang 27,6 m (rund 72 Jahre), am Südwesthang 22,8 m (rund 85 Jahre).
  - Jahrring 1,80 gegen 2,21 mm/Jahr, also rund 19 % weniger.
  - Eine zitierte Inventur nennt 26,5 gegen 21,1 m Mittelhöhe und 27,0 gegen 21,0 m²/ha Grundfläche.
  - Das ist der Standort, der Thüringer Muschelkalk-Hängen am nächsten kommt. Er ist aber steiler und höher (740–760 m) als der Hainich (225–494 m).

**Wasserhaushalt in Standort-Leistungs-Modellen (NW-FVA).**
- Die Modelle schätzen die Mittelhöhenbonität aus Klima, Stickstoffdeposition, Wasserhaushalts- und Nährstoffziffer [schmidt-2021-wachstum-klimawandel-st, S. 33–34].
- Die Wasserhaushaltsziffer ist kategorial. Im niedersächsischen Bergland enthält sie Exposition und Geländeform.
- Effekte: Sie nehmen von nachhaltig frisch nach trocken ausnahmslos ab. Die Amplituden der Wasserhaushaltsziffer im Bergland sind deutlich [schmidt-2020-standortsensitive-bonitaetsfaecher, S. 145].
- Eine regionalisierte nFK statt der Kartierziffer brachte keine brauchbaren Effekte [ebd.].
- Die Effektgrößen je Kategorie stehen in einem nicht frei veröffentlichten Anhang.

**Arten ohne belegte Reliefwirkung im Volltext.**
- Für Tanne, Eiche, Kiefer und Douglasie fanden sich keine frei lesbaren Effektgrößen von Exposition oder Hangposition. Für die Tanne in den Vogesen nennt eine Arbeit nach ihrer Zusammenfassung einen positiven Effekt östlicher Exposition; das ist nicht im Volltext geprüft (siehe Nachrecherche).
- Für die Buche gibt es außer Tuttlingen keine größere frei lesbare Auswertung.

### 4. Wirkung auf die Verjüngung

**Spätfrost in Mulden: gut belegt.**
- **Mulde gegen Hang.** Isergebirge, Frostnacht im Mai 2011, Minimum in 30 cm Höhe [gallo-2014-spaetfrost-frostmulden, S. 37, Tab. 2]:
  - Talboden −12,4 °C, Hang −7,0 °C, also 5,4 K Unterschied.
  - 2012: 4,3 K.
- **Bodennähe.** In 30 cm Höhe gibt es deutlich mehr Froststunden als in 2 m. Hänge und Rücken wenige Meter über dem Talboden erleben kaum Spätfrost [ebd., S. 38–40].
- **Gegenbeispiel Hangfläche.** Auf einem 2,5 ha großen Kahlschlag am Hang im Solling lag das mittlere Tagesminimum in 2 m Höhe nur bis 0,5 K unter dem Wald, im Einzelfall 2,1 K. Die Kaltluft floss hangabwärts ab [radler-2010-kahlschlag-mikroklima, Zusammenfassung, Ergebnisse].
- **Praxisregel.** Für spätfrostempfindliche Arten (Buche, Tanne, Esche) gelten als gefährdet: Mulden, Verebnungen, schwach geneigte Hänge, Kaltluftstau und Kahlflächen über 0,5 ha [lwf-2022-merkblatt-31-spaetfrost, S. 3; siehe `../klima-schaeden/spaetfrost.md`].

**Südlage und Trockenheit: plausibel, schwach gemessen.**
- Nach Windwurf in Slowenien deckte die Verjüngung auf Südlagen 8 %, auf ebenen Flächen 14 %. Südlage heißt dort über 10° Neigung und Exposition SO bis W [fidej-2018-verjuengung-windwurf-slowenien, Methoden, Ergebnisse].
- Die Gesamtdichte hing dort nicht von der Exposition ab. Schattentolerante Buche und Tanne waren auf Nordlagen sogar seltener als auf ebenen Flächen [ebd., Tab. 2].
- Buchberg (Fichtelgebirge), nach der Buchenmast 2011:
  - 51 % der Keimlinge gingen im ersten Sommer verloren.
  - Am Südhang nahm die Dichte stärker ab als am Nordhang; ein signifikanter Expositionseffekt war aber nicht nachweisbar [ruppert-2016-buchenverjuengung-buchberg, S. 37].

**Kleinstandorte.** Nach Windwurf trugen Stellen mit offenem Boden oder viel Licht rund viermal so viel Verjüngung wie ungestörte Stellen: 2,41 bzw. 2,15 gegen 0,56 je m² [wohlgemuth-2002-kleinstandorte-windwurf, S. 29, Tab. 5].

**Verbiss.**
- In Schweizer Buchenwäldern (mittlere Neigung 33 %) hatten weder Hangneigung noch Meereshöhe Einfluss auf Verbiss oder Höhenzuwachs [angst-kupferschmid-2023-verbiss-buchenwald, Abschnitt 3.3, Diskussion].
- Mit der Meereshöhe ändert sich die Verbisswahrscheinlichkeit je nach Baumart [bernard-2024-verbiss-hoehenlage, Tab. 2].

**Laubverwehung.** Dass Wind und Hangneigung Laub von Kuppen in Mulden verlagern und das die Buchenkeimung ändert, ist plausibel. Gemessene mitteleuropäische Werte wurden nicht gefunden (siehe Nachrecherche).

### Thüringer Prüfung an den Inventurpunkten (eigene Auswertung)

Die übertragenen Faktoren lassen sich an den Thüringer Traktecken der Bundeswaldinventur prüfen. Dort sind Geländeform, Neigung und Exposition im Umkreis von 25 m aufgenommen [bmel-2021-aufnahmeanweisung-bwi2022, S. 42–43]; Thüringen verwendet nur die groben Geländeformen (Ebene, hügelig, Tallage, Hanglage, Hoch-/Kamm-/Plateaulage), also ohne Unter-, Mittel- und Oberhang.

**Verfahren.** Höhenmessbäume des Hauptbestands der BWI 2022, Alter 20–200 Jahre, kolline bis montane Stufe [thuenen-2026-bwi-rohdaten-api]. Je Baumart eine Regression der logarithmierten Baumhöhe auf das Alter (1/Alter und 1/Alter²), die Höhenstufe, die Geländeform, die Expositionsklasse nach der niedersächsischen Kartierregel (Sonnhang 112,5–292,5°, eben bis 3°) [nfp-2007-schaetzrahmen-bergland] und die Neigung. Die Werte sind Unterschiede der Baumhöhe bei gleichem Alter in Prozent, also ein Maß für die Bonität. Vertrauensbereiche (95 %) nach Trakt gebündelt; fett = Bereich schließt null aus.

| Baumart | Bäume / Ecken | Tallage | Plateau-/Kammlage | Sonnhang | Schatthang | je 10° Neigung |
|---|---|---|---|---|---|---|
| Fichte | 1786 / 1009 | +11,1 (−0,1 bis +23,5) | **−5,5** (−9,8 bis −0,9) | +0,3 (−3,1 bis +3,8) | +3,6 (−0,1 bis +7,5) | −0,4 (−2,4 bis +1,6) |
| Buche | 1374 / 808 | +2,9 (−5,8 bis +12,4) | **−14,5** (−20,9 bis −7,5) | −0,6 (−5,0 bis +3,9) | **+6,1** (+1,6 bis +10,7) | **−3,4** (−5,1 bis −1,7) |
| Kiefer | 967 / 593 | **+13,4** (+5,7 bis +21,8) | **−5,9** (−10,3 bis −1,3) | +0,5 (−4,1 bis +5,3) | +3,9 (−1,4 bis +9,5) | **−3,8** (−7,0 bis −0,6) |
| Eiche | 553 / 353 | +6,4 (−7,8 bis +22,9) | **−11,3** (−20,0 bis −1,8) | **−7,6** (−13,4 bis −1,4) | +2,2 (−4,7 bis +9,7) | **−4,8** (−7,7 bis −1,7) |
| Lärche | 289 / 208 | +7,7 (−0,3 bis +16,4) | **−9,8** (−18,4 bis −0,4) | +7,2 (+0,0 bis +14,9) | **+9,3** (+1,2 bis +18,1) | **−4,5** (−8,7 bis −0,1) |
| Esche, Ahorn, Hainbuche, Linde | 678 / 454 | **+14,7** (+4,6 bis +25,8) | **−22,8** (−32,9 bis −11,1) | −6,7 (−13,4 bis +0,5) | +4,3 (−2,8 bis +11,9) | **−5,8** (−9,0 bis −2,3) |

Bezug für Tallage und Plateaulage sind Ebene und Hanglage zusammen; Bezug für Sonn- und Schatthang ist die ebene Lage. Tallagen sind schwach besetzt (3 bis 48 Bäume je Baumart), die Werte dort entsprechend unsicher.

**Befunde.**
- **Plateau- und Kammlagen sind bei allen sechs Baumarten schlechter:** Fichte und Kiefer um rund 6 %, Buche, Eiche und Lärche um 10 bis 15 %, übriges Laubholz (Esche, Ahorn, Hainbuche, Linde) um rund 23 %. Der Abschlag ist bei Laubholz größer als der aus Österreich übertragene Fichtenfaktor (0,91–0,96).
- **Tallagen sind besser,** gesichert bei Kiefer und übrigem Laubholz (+13 bis +15 %), bei Fichte an der Grenze (+11 %).
- **Exposition:** Schatthänge liegen bei allen Baumarten über der ebenen Lage (+2 bis +9 %, gesichert bei Buche und Lärche); Sonnhänge fallen nur bei Eiche (−8 %) und in der Tendenz bei übrigem Laubholz (−7 %) ab. Der Unterschied Schatt- gegen Sonnhang beträgt bei Buche rund 7 Prozentpunkte. Das stützt die Annahme eines Optimums auf der Schattseite.
- **Neigung:** bei Laubholz, Kiefer und Lärche 3 bis 6 % weniger Höhe je 10°, bei Fichte kein Effekt.

**Gegenproben.** Mit festen Effekten je Wuchsbezirk bleiben Richtung und Größe erhalten (Plateaulage Buche −12,7 %, Fichte −6,9 %; Schatthang Buche +6,0 %). Die BWI 2012 liefert an denselben Ecken dasselbe Bild; sie ist keine unabhängige Stichprobe.

**Grenzen.**
- Boden und Gründigkeit sind nicht kontrolliert. Der Plateau-Abschlag enthält deshalb auch den Effekt flachgründiger Böden und ist kein reiner Reliefeffekt.
- Das Alter ist je Bestandesschicht geschätzt; die Höhenmessbäume sind keine Oberhöhenbäume.
- Die Geländeform ist eine Ansprache im Gelände, kein Wert aus dem Höhenmodell. Ob ein aus dem Höhenmodell berechneter Lageindex dieselben Klassen trifft, ist ungeprüft, weil die Koordinaten der Ecken nicht frei vorliegen.
- Zusammenhang, kein Wirkungsnachweis: Baumartenwahl und Bewirtschaftung folgen ebenfalls dem Gelände.

## Zahlen

Alle Werte mit Fundstelle stehen in `zahlen/standort-relief.json` (Kennungen `sr-…`). Die wichtigsten:

| Größe | Wert | Beleg |
|---|---|---|
| Sonnhang / Schatthang | OSO–S–WNW / WNW–N–OSO | [nfp-2007-schaetzrahmen-bergland, S. 4–5] |
| eben bis | 3° (5 %) | [nfp-2007-schaetzrahmen-bergland, S. 3] |
| Steilhanglage H (ostdeutsches Verfahren) | über 25° | [buresch-2023-standortserkundung-sachsen-anhalt, S. 34] |
| Strahlung Süd 28° / Ost-West / Nord (Vegetationszeit, 47,5° N) | +11 % / bis +9 % / bis −21 % | [weis-goettlein-2009-wasserhaushalt-bergwald, S. 26–27] |
| Oberhöhenbonität Fichte, Ober- gegen Unterhang | 1–3 m; Faktor 0,91–0,96 bzw. 1,03–1,09 | [schadauer-1999-oberhoehenbonitaet-fichte, S. 107–109] |
| Fichte auf Rendzina | Faktor 0,89–0,90 | [schadauer-1999-oberhoehenbonitaet-fichte, Tab. 47] |
| Exposition Fichte (60 % Neigung) | 1–2,3 m, Optimum regional verschieden | [schadauer-1999-oberhoehenbonitaet-fichte, S. 104] |
| Buche flachgründiger Kalk, SW gegen NO | −4,8 m Höhe; Jahrring Faktor 0,81 | [vandermaaten-2012-buche-exposition-tuttlingen, Tab. 1] |
| Esche H50 Mulde / Plateau-Hang | 27,5 / 24,2 m | [claessens-1999-edellaubholz-wallonie, Tab. 3] |
| Spätfrost Mulde gegen Hang, 30 cm | 4,3–5,4 K | [gallo-2014-spaetfrost-frostmulden, Tab. 2] |
| TWI-Rasterweite | 4–7 m (Finnland); 24–50 m (Schweden) | [riihimaeki-2021-twi-aufloesung, S. 13; agren-2014-bodenfeuchte-indizes, S. 3628] |

## Streitpunkte

- **Exposition: Richtung und Größe.** Wo es feucht und kühl ist, wachsen Südhänge besser; wo es trocken ist, Nordost- bis Osthänge [schadauer-1999-oberhoehenbonitaet-fichte, S. 104]. In der bayerischen Inventurauswertung fiel die Exposition ganz heraus [brandl-2014-standortsindex-fichte-bayern, Tab. 5]. Der große Tuttlinger Unterschied gilt für steile, flachgründige Kalkhänge und lässt sich nicht verallgemeinern [vandermaaten-2012-buche-exposition-tuttlingen, Tab. 1]. Für den Thüringer Muschelkalk im Klimabereich 33/43 spricht die Trockenheit für ein Nordost-Optimum (Annahme).
- **Einfache Vergleiche gegen Mehrfachmodelle.** Klassenmittel (Claessens: 3,3 m; Tuttlingen: 4,8 m) sind deutlich größer als Teileffekte aus Mehrfachmodellen (1–3 m), weil Lage, Gründigkeit und Wasserhaushalt zusammenfallen [schadauer-1999-oberhoehenbonitaet-fichte, S. 107–109]. Für die Simulation darf man beides nicht addieren.
- **Kartierziffer oder modellierte Bodenwasserwerte.** Bei den NW-FVA-Modellen schlug die kategoriale Kartierziffer die regionalisierte nFK [schmidt-2020-standortsensitive-bonitaetsfaecher, S. 145]. In Bayern schlugen Reliefindizes die aus Bodenkarten modellierten Wasserkennwerte [brandl-2014-standortsindex-fichte-bayern, S. 2642]. In beiden Fällen ist die Kartierung oder das Relief besser als eine grob regionalisierte nFK; die Erklärung (grobe Bodenkarten) ist dieselbe.
- **Rasterweite des Feuchteindex.** 4–7 m gegen 24–50 m (siehe Abschnitt 2). Die Gebiete unterscheiden sich stark: Tundra mit Messungen in 1-m²-Flächen gegen boreale Moränen mit kartierten Nassflächen. Für Muschelkalk mit Karstklüften gibt es keine Prüfung.
- **Kahlfläche gegen Mulde beim Spätfrost.** Auf Hangkahlschlägen ist der Frosteffekt klein [radler-2010-kahlschlag-mikroklima, Ergebnisse]. Die bayerische Praxisregel nennt Kahlflächen über 0,5 ha ohne Bezug zur Hanglage [lwf-2022-merkblatt-31-spaetfrost, S. 3]. Wahrscheinlich gilt die Regel vor allem für Kahlflächen in Mulden und Verebnungen (Annahme).
- **Exposition und Verjüngungsdichte.** Die Deckung ist auf Südlagen geringer, die Dichte aber nicht. Schattenbaumarten waren auf Nordlagen sogar seltener [fidej-2018-verjuengung-windwurf-slowenien, Tab. 2].

## Bedeutung für Waldbesitzer

- An Oberhängen, Kuppen und Plateaurändern auf Muschelkalk sind flachgründige Rendzinen und mäßig trockene Standorte zu erwarten. Mulden und Unterhänge sind besser wasserversorgt, aber spätfrostgefährdet, wenn die Kaltluft nicht abfließen kann.
- Buche, Tanne und Esche in Mulden und auf Verebnungen nur unter Schirm verjüngen.
- Die Standortskarte (Feuchtestufe) bildet das Relief schon ab, soweit kartiert. Wo sie fehlt oder zu grob ist, helfen Hangposition und Exposition aus dem Geländemodell.

## Bedeutung für die Simulation

**Ausgangslage.** Der Kern kennt je Bestand eine Bonität (H100) und die Höhenstufe; der Standortgradient des Kerns ist ohnehin flacher als in den Ertragstafeln (siehe `../../simulation/kern/README.md`, Abschnitt Schwächen). Das 1-m-Höhenmodell erlaubt eine Standortkarte je Rasterzelle.

**Vorschlag: wenige Geländegrößen, auf 5–10 m vergröbert.**

1. **Hangposition** aus dem TPI mit zwei Radien (etwa 50 m und 200–300 m) und den sechs Klassen nach Weiss (Rücken, Oberhang, Mittelhang, Ebene, Unterhang, Tal) [weiss-2001-tpi]. Die Radien sind eine Annahme; die Quellen geben 50 m als besten Fenster für Bodenfeuchte an [agren-2014-bodenfeuchte-indizes, S. 3628].
2. **Wärmebelastung** als Heat Load Index aus Exposition und Neigung [mccune-keon-2002-heat-load, S. 603–605]. Zusätzlich drei Expositionsklassen nach der Kartierregel: Sonnhang OSO–S–WNW, Schatthang WNW–N–OSO, eben bis 3° [nfp-2007-schaetzrahmen-bergland, S. 3–5].
3. **Feuchte** über den SAGA-Feuchteindex auf 5–10 m [riihimaeki-2021-twi-aufloesung, S. 10–13]. Er dient nur zur Rangfolge innerhalb eines Gebiets, nicht als absolute Bodenfeuchte.
4. **Gründigkeit und Feuchtestufe** aus der Thüringer Standortskarte (Feld STD_EINH, Feuchtestufe 1–4/X; Zusatz U, v) [thueringenforst-2026-forstliche-geodaten]. Wo die Karte eine Feuchtestufe hat, geht sie vor; das Relief verfeinert nur innerhalb eines Polygons.

**Belegte Faktoren (Spannen, nicht Punktwerte).**
- Bonität Oberhang/Kuppe: Faktor 0,91–0,96; Unterhang/Mulde: 1,03–1,09 (Fichte, Österreich) [schadauer-1999-oberhoehenbonitaet-fichte, Tab. 46–47].
- Bonität auf Rendzina gegenüber tiefgründigem Kalkboden: 0,89–0,90 (Fichte) [ebd., Tab. 47].
- Exposition: höchstens ±1 m auf mäßig geneigten Hängen; bis etwa 2–2,5 m nur bei steilen Hängen (60 % Neigung) [schadauer-1999-oberhoehenbonitaet-fichte, S. 104].
- Spätfrost: Mulden und Täler (TPI-Klasse „Tal“, geringe Neigung) in Pflanzenhöhe 4–5 K kälter als Hänge [gallo-2014-spaetfrost-frostmulden, Tab. 2]. Auf Hängen kein Zuschlag, auch nicht auf Kahlflächen [radler-2010-kahlschlag-mikroklima].

**Nur Spielannahmen (nicht belegt, als solche kennzeichnen).**
- Die Fichtenfaktoren gelten auch für Buche, Edellaubholz, Tanne, Eiche, Kiefer und Douglasie. Für Esche und Bergahorn deuten die wallonischen Klassenmittel auf eher größere Unterschiede [claessens-1999-edellaubholz-wallonie, Tab. 3–4].
- Für Thüringen (Klimabereiche 33, 42, 43, sommertrocken) liegt das Expositions-Optimum im Nordosten, das Minimum im Südwesten. Das ist übertragen aus dem trockenen Mühl- und Waldviertel und aus Tuttlingen.
- Mehrere Faktoren werden multipliziert, aber gedeckelt: insgesamt nicht über die Spanne der Mehrfachmodelle (etwa ±10 %), damit Klassenmittel nicht doppelt zählen.
- Verjüngung: Ansamung oder Keimlingsüberleben auf Sonnhängen und Kuppen gemindert. Die Größe ist offen; die Deckung nach Windwurf war auf Südlagen etwa halbiert (8 gegen 14 %) [fidej-2018-verjuengung-windwurf-slowenien].
- Verbiss: kein Relieffaktor [angst-kupferschmid-2023-verbiss-buchenwald].
- Laubverwehung: kein Faktor, bis Messwerte vorliegen.

**Kalibrierung.** Die Thüringer Traktecken der Bundeswaldinventur stützen die Richtung der übertragenen Faktoren (siehe „Thüringer Prüfung an den Inventurpunkten“): Plateau- und Kammlagen −6 % (Fichte, Kiefer) bis −23 % (Esche, Ahorn, Hainbuche, Linde), Tallagen besser, Schatthänge etwas besser als ebene Lagen. Für die Simulation heißt das: Der Abschlag für Kuppen- und Plateaulagen darf bei Laubholz größer sein als der Fichtenfaktor, solange Boden und Relief nicht getrennt geführt werden; wird die Gründigkeit eigens abgebildet, muss der Reliefanteil kleiner angesetzt werden, sonst zählt der Boden doppelt.

## Offene Fragen

- Thüringer Kartieranleitung (Legende von W_STUFE und MESOKLIMA, Schwellen für sonnseitig, schattseitig und hängig).
- Gemessene Wuchsleistung der Buche auf Muschelkalk nach Hangposition und Exposition in Thüringen.
- Effektgrößen für Tanne, Eiche, Kiefer und Douglasie.
- Gemessene Laubverlagerung und ihre Wirkung auf die Buchenkeimung.
- Prüfung des Feuchteindex auf verkarstetem Kalk.

Siehe `../nachrecherche.md`, Abschnitt „Aus der Recherche Standort aus dem Relief (20.12.2026)“.
