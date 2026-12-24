# Parametersatz Thüringen

Dieser Ordner enthält die Zahlen, mit denen der Simulationskern für den Thüringen-Ausschnitt rechnet. Der Kern rechnet in Jahresschritten, zuerst einen Bestand auf einem Standort, später mehrere. Jede Zahl verweist auf eine Kennzahl in `wissen/zahlen/`.

## Dateien

- `thueringen.json`: der Parametersatz, gegliedert in 13 Blöcke. Die Datei wird erzeugt und nicht von Hand bearbeitet.
- `auswahl-thueringen.json`: die Auswahlliste. Sie nennt je Parameter Schlüssel, gewählte Kennzahl, Güte, Alternativen und Hinweis, aber keine Zahlen.
- `LUECKEN.md`: was fehlt oder nur als Ersatz vorliegt, nach Dringlichkeit.
- Bauwerkzeug: `python3 werkzeuge/baue_parameter.py` liest die Auswahlliste, übernimmt die Zahlen aus `wissen/zahlen/` und schreibt `thueringen.json`. Es schreibt nur, wenn alle Prüfungen bestehen; zwei Läufe ergeben dieselbe Datei. Mit `--pruefen` meldet es nur, ob `thueringen.json` aktuell ist.
- Prüfwerkzeug: `python3 werkzeuge/pruefe_parameter.py` vergleicht `thueringen.json` mit den Kennzahlen.

Wer einen Wert ändern will, ändert die Kennzahl in `wissen/zahlen/`. Wer eine andere Kennzahl wählen will, ändert die Auswahlliste. Danach beide Werkzeuge laufen lassen.

## Aufbau

Je Parameter stehen in `thueringen.json`:

| Feld | Bedeutung |
|---|---|
| `schluessel` | stabiler deutscher Name in snake_case |
| `wert` / `spanne` | Zahl oder [von, bis], unverändert aus der Kennzahl |
| `einheit`, `bezugsjahr`, `quelle`, `status` | aus der Kennzahl übernommen |
| `kennzahl` | Kennung der Kennzahl in `wissen/zahlen/` |
| `guete` | A, B oder C (siehe unten) |
| `alternativen` | Kennungen anderer Kennzahlen für dieselbe Größe |
| `hinweis` | Begründung der Wahl, Einschränkungen, Ergebnis der Prüfung am Original |
| `bezugsalter` | Alter, auf das sich der Wert bezieht (etwa Alter 100), aus der Kennzahl |
| `reihe`, `reihe_einheit` | ganze Reihe der Kennzahl als Paare [x, Wert], etwa Alter und Tafelvorrat oder Jahr und Indexwert; `reihe_einheit` nennt die Einheit von x |

Einziger Rechenwert ohne Kennzahl ist der Zeitschritt (1 Jahr).

In der Auswahlliste kann ein Parameter das Feld `abweichend` tragen, etwa eine eigene Spanne. Das Bauwerkzeug lässt das nur zu, wenn der Hinweis die Abweichung begründet. Derzeit betrifft das nur `jagdpacht_preis` (siehe unten).

## Auswahlregel

Gab es mehrere Kennzahlen für eine Größe, galt diese Reihenfolge:

1. Thüringen vor Bund vor anderem Land.
2. belegt vor umstritten vor Schätzung.
3. Amtliche Stelle oder Forschungsanstalt vor Fachpresse.
4. Neueres Bezugsjahr vor älterem.

Abweichungen von der Regel:

- **Holzpreise nach Sortiment.** Thüringer Sortimentspreise gibt es nur für 2013 (PEFC-Waldbericht 2015) und als Verbandsspannen für das II. Quartal 2022, ein Hochpreisquartal. Beides ist für einen Start 2026 unbrauchbar. Deshalb stehen die Sortimentspreise aus Sachsen-Anhalt (Mittel 2022–2024) im Satz, mit Güte C. Die Thüringer Werte 2013 und 2022 sind als Alternativen genannt, die Spannen 2022 nur zur Plausibilitätsprüfung. Der Thüringer Mittelerlös 2024 (64,14 €/Fm) dient als Kalibrierwert. Für den kleinen Anteil wertholztauglicher Eichen steht der Thüringer Submissionserlös 2025 (583 €/m³, Güte A) daneben; er ersetzt den Preis für Eiche B nicht. Die Preisentwicklung 2016–2025 liegt als Bundesindex (2015 = 100) in Block 5a.
- **Fristen und Vorgaben aus dem Staatswald.** Für Privatwald gilt das Gesetz (Wiederaufforstung 6 Jahre), nicht die Dienstordnung (3 Jahre). Werte der DO Waldbau sind dort gewählt, wo das Gesetz schweigt (Z-Bäume, Wuchsklassen, Pflanzenzahlen). Für Privatwald sind sie Richtwerte.
- **Zuwachskorrektur.** Ein Thüringer Klimafaktor fehlt. Gewählt ist eine eigene Herleitung je Baumart (Kennzahlen `et-zuwachskorrektur-klima-th-*`, Güte C): Wert und Spanne aus den NW-FVA-Klimafaktoren der Nachbarländer und dem Thüringer BWI-Verhältnis. Die Faktoren der einzelnen Länder und das BWI-Verhältnis stehen als Alternativen. Bei Eiche widersprechen sich NW-FVA (kein Abschlag) und Thüringer BWI (Verhältnis 0,68); der Satz führt 1,0 mit Spanne 0,77–1,0 (0,68 vergleicht zwei Inventurperioden, nicht Zuwachs und Tafel). Bei Kiefer steht seit 23.12.2026 0,88 statt 0,80, weil der gemessene Zuwachs der Thüringer Kiefern 2012–2022 die Tafel erreicht (`et-tafelverhaeltnis-bwi-v-th-ki`).
- **Umtriebszeiten.** Thüringer Werte fehlen. Bayern (Fichte, Eiche, Douglasie) ist Ersatz mit Güte C. Tafelhöchstalter und Zielstärken der NW-FVA (Blöcke 2 und 4) helfen bei der Plausibilität.
- **Ertragstafeln.** Block 2a enthält die Altersreihen der NW-FVA-Ertragstafeln 2024 (Datensatz) für Fichte, Buche, Eiche, Kiefer und Douglasie, je Oberhöhenbonität 14 Größen. Sie sind belegt, aber nordwestdeutsch; ihre Übertragbarkeit auf Thüringen ist unbelegt. Daher Güte B.
- **Erntekosten.** Für Seilkran- und Gebirgsharvesterverfahren stehen jetzt Thüringer Vergabewerte des Staatswalds (2023 und 2025) im Satz. Der Wert je Efm ist eigene Division aus Auftragswert und Menge; die Eingangswerte wurden am Original nachgelesen, der Quotient steht dort nicht. Daher Güte B, obwohl Thüringen. Der Harvester im Normalfall bleibt beim Wert der FVA-Bewertungsmatrix; der Thüringer Baggerharvester-Wert 2025 ist umstritten und nur Alternative.
- **Jagdpacht.** Ein erzielter Thüringer Pachtpreis fehlt. Der Satz behält den Ersatzwert 25 €/ha·a (Mecklenburg-Vorpommern), setzt aber abweichend von der Kennzahl eine Spanne 6–25 €/ha·a. Die Untergrenze ist das Mindestentgelt eines Pirschbezirks im Thüringer Landeswald. Die Thüringer Mindestwerte stehen zusätzlich als eigene Parameter (Güte A); sie sind Untergrenzen, keine Marktpreise.
- **Brennholz.** Die Thüringer Preise am Lagerplatz der Forstämter (Buche 55, Fichte 40 €/rm) gelten für ungespaltene 4-m-Abschnitte. Sie stehen als eigene Parameter neben dem bayerischen Schätzwert für Brennholz und werden nicht gleichgesetzt. Weil sie aus einer Pressemeldung stammen, haben sie Güte B.
- **Kosten aus Vergaben und Verbandsordnungen.** Werte aus europaweiten Vergaben, Beitragsordnungen und Gebührenordnungen sind oft ohne Angabe zur Umsatzsteuer. Der Hinweis des Parameters sagt das jeweils.

## Gütestufen

- **A**: Thüringer Wert, belegt und am Original geprüft.
- **B**: belegt, aber nicht thüringenspezifisch (Bund, Nachbarland, Forschungsanstalt) oder nicht am Original geprüft.
- **C**: Schätzung, umstritten oder Ersatzwert aus einem anderen Land bzw. einer Modellannahme.

Das Bauwerkzeug erzwingt zwei Regeln: Eine Kennzahl mit Status Schätzung oder umstritten bekommt höchstens C; A setzt Geltung Thüringen und den Vermerk „am Original geprüft“ im Hinweis voraus.

## Zahl der Parameter je Block und Güte

Stand nach der Fortschreibung vom 2026-12-19; in Klammern der Stand davor (A/B/C).

| Block | A | B | C | Summe | vorher |
|---|---|---|---|---|---|
| 1 Standort und Klima | 2 | 15 | 2 | 19 | 2/15/2 = 19 |
| 2 Wachstum und Ertrag | 8 | 27 | 8 | 43 | 8/9/6 = 23 |
| 2a Wachstumsgang nach Ertragstafel (Altersreihen) | 0 | 336 | 0 | 336 | neu |
| 3 Baumartenwahl | 4 | 14 | 0 | 18 | 4/14/0 = 18 |
| 4 Waldbauliche Eingriffe | 13 | 37 | 1 | 51 | 12/31/1 = 44 |
| 5 Holzernte und Erlöse | 6 | 18 | 14 | 38 | 5/18/14 = 37 |
| 5a Holzpreisindex 2016–2025 | 0 | 110 | 0 | 110 | neu |
| 6 Betriebskosten | 26 | 34 | 13 | 73 | 14/10/5 = 29 |
| 7 Bodenmarkt | 1 | 19 | 1 | 21 | 1/19/1 = 21 |
| 8 Jagd und Wild | 7 | 10 | 3 | 20 | 4/10/3 = 17 |
| 9 Risiken | 8 | 28 | 34 | 70 | 5/19/2 = 26 |
| 10 Naturschutz und Förderung | 11 | 10 | 2 | 23 | 11/10/2 = 23 |
| 11 Klimaszenarien | 0 | 11 | 1 | 12 | 0/11/1 = 12 |
| **Summe** | **86** | **669** | **79** | **834** | **66/166/37 = 269** |

Block 5 hat vorher drei Indexwerte für 2025 mitgezählt; sie stehen jetzt in Block 5a, zusammen mit den übrigen Jahren und Reihen. Der Zuwachs an C-Parametern in Block 9 kommt von den neuen Raten aus der Kalamitätsphase 2020–2025 und den Weibull-Parametern (beide Status Schätzung).

Neu je Block, kurz:

- **2**: Klimafaktoren je Baumart (eigene Herleitung, C), Trockenstress-Schwellen der Bodenwasserspeicherung, Zuwachsfaktoren nach Bestockungsgrad (mit Reihe), Tafelhöchstalter, Oberhöhe der Erstdurchforstung, längster Prognosezeitraum, Absenkung des Bestockungsgrads.
- **2a**: 24 Ertragstafeln (fünf Baumarten, je vier bis fünf Bonitäten) mit je 14 Größen als Altersreihe.
- **4**: Zielstärken als Reihe je Bonität, Zielstärke Kiefer, Z-Baum-Zahl der Tafeln, Anteil aktiver Wiederbewaldung auf Schadflächen.
- **5**: Erntekosten Seilkran und Gebirgsharvester (Thüringer Vergaben), Submissionserlös Eiche, Brennholz am Lagerplatz und Ersparnis bei Selbstwerbung.
- **5a**: elf Reihen des Erzeugerpreisindex für Holz aus den Staatsforsten (Deutschland, 2015 = 100), Jahre 2016–2025.
- **6**: Kulturpflege durch Unternehmer, Saatgutpreise, Obergrenze Kulturkosten Mischbaumarten, Grundsteuer A vollständig (Kapitalisierungsfaktor, Bewertungsfaktoren je Wuchsgebiet, Hebesätze, Beispielrechnungen), Beiträge Waldbesitzerverband und FBG, Versicherungen (Gruppentarif FBG und Sammelversicherung), PEFC, FSC, Gewässerunterhaltung.
- **8**: Mindestgebot einer Thüringer Stadt für Jagdpacht, Mindestentgelte Pirschbezirk und Maijagd im Landeswald.
- **9**: Thüringer Schadholzraten je ha 2020–2025, Großschadenshäufigkeit, Kyrill-Flächenanteil, Sturmmodell Fichte (Logit-Koeffizienten), Waldbrandraten, Absterberaten, Weibull-Überleben je Baumart, Ausfall der Esche, Überleben und Ausfall von Pflanzungen.

In Block 1 ist der Rechenwert „Zeitschritt“ unter C mitgezählt.

## Prüfung

**Gegen Steckbrief und Eintrag.** Alle 268 Parameter mit Kennzahl wurden maschinell gegen den Steckbrief und die Einträge gelesen, die dieselbe Quelle zitieren. 258 Zahlen stehen dort im Text. Die übrigen zehn stehen nur in der Kennzahl selbst, mit Herleitung in deren Anmerkung:

- eigene Auszählung oder Rechnung: `baw-anteil-hba-fi-kb34` (11 von 27 Zuordnungseinheiten), `kauf-imb-wald-th-2025-flaeche-je-vertrag` (1.885,8 ha ÷ 1.067 Verträge), `jagd-streckendichte-rehwild-th-gjb-ejb`;
- im Eintrag gerundet: `kauf-imb-wald-th-2025-perzentile` (Eintrag 0,22–1,42 EUR/m²);
- nur in der Anmerkung der Kennzahl: `grundflaeche-buchenplenterwald-ziel-th`;
- nicht im Eintrag, aber am Original bestätigt: `wt-verbiss-alle` (18,6 %);
- Ensemble-Werte des DWD-Klimaatlas ohne Textbeleg: `cmip6-th-niederschlag-jahr-2021-2050`, `cmip6-th-niederschlag-jahr-2071-2100`, `cmip6-th-niederschlag-sommer-2031-2060`, `cmip6-th-niederschlag-sommer-2071-2100`.

**Am Original.** Am 2026-12-19 wurden 19 frei erreichbare Originale geladen und 115 gewählte Werte darin gesucht. 104 Werte fanden sich im Text, darunter zwei durch Nachrechnen der 30-jährigen Mittel aus der DWD-Zeitreihe (8,71 °C; 720,6 mm). Geprüft wurden unter anderem BWI 4 Thüringen (Zuwachs, Vorrat, Nutzung, Totholz, Alter), Geschäftsbericht 2024 ThüringenForst (64,14 €/Fm Erlös, 27,68 €/Fm Erntekosten), alle Förderpauschalen der Richtlinie 2025, die Holzpreisstatistik Sachsen-Anhalt, die NW-FVA-Ertragstafeln (dGZ100, Zielstärken), die FVA-Bewertungsmatrix, die DO Waldbau 2015, die 5. DVO ThürWaldG (Kostenbeiträge), das Grunderwerbsteuergesetz Thüringen, die SVLFG-Risikofaktoren, die FFH-Bewertungsschwellen und die TLS-Schadholzstatistik 2025. Keine geprüfte Zahl wich vom Original ab. Nicht bestätigt wurden:

- sieben Pflanzenzahlen der DO Waldbau (Anlage 8 fehlt in der frei erreichbaren Fassung);
- vier Zufallstreffer, von Hand verworfen: `pefc15-totholz-ziel-staatswald`, `pefc15-schaele-fichte-neu`, `pefc15-schaele-fichte-rotwildgebiet`, `ffh-bew-th-totholz-bu-ei`. Die Zahlen stehen im Original vermutlich nur in Grafiken oder auf anderen Seiten.

Nicht erreichbar waren der amtliche Text von ThürWaldG und ThürJG (Landesrecht-Portal liefert ohne Skript keine Seite) und die Thüringer Immobilienmarktdateien.

**Am Original, Fortschreibung 2026-12-19.** Für die neuen Thüringer Parameter wurden die Originale erneut geladen. Gefunden und bestätigt:

- Holzsubmission ThüringenForst 2025 und 2024 (Eiche 583 und 582 €/m³);
- Landtagsantwort zu Saatgut (Drs. 7/8373: Preise Traubeneiche, Bergahorn, Douglasie, Lärche);
- Realsteuervergleich 2025 des Landesamts für Statistik (Hebesatz Grundsteuer A 344 % landesweit, 309 % in Gemeinden unter 1.000 Einwohnern; Klassengrenzen);
- Beitragsordnung des Waldbesitzerverbands Thüringen (30 € Grundbeitrag, 1,50 €/ha ab dem 11. ha);
- Beitragsordnung und Gruppentarif einer Thüringer FBG (Beitrag je ha, Mindestbeitrag, Haftpflicht und Waldbrand je ha; die Versicherungssumme je ha steht dort nicht, daher B);
- Mindestgebot einer Thüringer Stadt für Jagdpacht (10 €/ha·a zzgl. MwSt.);
- Landtagsantwort Drs. 6/4860, Anlagen 5b und 5d (Mindestentgelte Pirschbezirk 6 €/ha·a netto, Maijagd 100 € netto);
- Versuchspflanzung Oldisleben (Überleben nach 4 Jahren 0,652; Ausfallraten 0,140 und 0,024);
- Pressemeldung zu Brennholz an den Lagerplätzen (55 und 40 €/rm, Ersparnis 50 %; Presse, daher B);
- 5. DVO ThürWaldG und §§ 31, 32 ThürWG in nicht amtlichen Lesefassungen (Staffel unverändert; Beitrag 0 €/ha nur aus dem Wortlaut abgeleitet, daher B);
- drei europaweite Vergaben von ThüringenForst (Seilkran 2023, Gebirgsharvester 2025, Kulturpflege 2025): Auftragswerte und Mengen gefunden, die Werte je Efm oder je ha sind eigene Rechnung (B).

Keine geprüfte Zahl wich vom Original ab. Nicht am Original geprüft wurden die Ertragstafel-Reihen (aus dem Datensatz übernommen, Stichproben in den Kennzahlen), die Weibull-Parameter (nur Zweitquelle) und die Schadholzraten 2020–2025 (eigene Rechnung aus Landesstatistik und BWI-Fläche).

## Widersprüche und Dubletten

Echte Widersprüche wurden nicht aufgelöst, sondern in `wissen/nachrecherche.md`, Abschnitt 2.1, eingetragen:

- Waldbrandfläche 2025: `waldbrand-flaeche-2025-th` 85,85 ha gegenüber `wt-waldbrand-2025-flaeche` 85,7 ha.
- Waldmarkt 2024/2023/2019: `kauf-forst-transaktionen-2024-th`, `kauf-forst-geldumsatz-2024-th`, `kauf-forst-flaechenumsatz-2024-th`, `kauf-forst-flaechenumsatz-2023-th`, `kauf-waldverkaeufe-anzahl-2019-th` gegenüber `kauf-imb-wald-th-2024-*`, `kauf-imb-wald-th-2023-flaechenumsatz`, `kauf-imb-wald-th-2019-umsatz-vertraege`.
- Klimastation Mühlhausen: `wt-klima-muehlhausen-*` gegenüber `geo-klima-muehlhausen-goermar-*`.
- Holzpreisstatistik Sachsen-Anhalt: Spaltenkopf Eiche „2021 bis 2023“.

Bereits bekannte Widersprüche, die den Satz berühren (Nachrecherche 2.1 bis 2.3): Wegeneubau 30 gegenüber 80 €/lfm (`th-wegeneubau-staatswald-2013`, `ve-weg-neubau-praxis`; der Satz führt 30 als Untergrenze und 45 für Waldbesitzer, `th-wegeneubau-lkw-weg-kalkulation`); Kyrill 2,5 gegenüber 3 Mio. fm (`sturm-2007-kyrill-schadholz-th`, `pefc15-kyrill-schadholz`); Z-Baum-Zahlen, Eingriffsstärke, Buchen-Gleichgewichtsvorrat, Pflanzverbände und Wiederbewaldungsfrist zwischen DO 2015, GE 2004 und Forsteinrichtung 2012.

Dubletten (gleiche Größe, gleicher Wert, verschiedene Kennungen). Der Satz verweist jeweils auf die erstgenannte Kennzahl. Seit 2026-12-19 trägt die nachrangige Kennzahl das Feld `verweis` (Form `datei.json#kennung`) und in der Anmerkung den Satz „Dublette von …; maßgeblich ist …“. Gelöscht wurde keine. Eine Ausnahme: Bei der Fichten-Naturverjüngung verweist die Kennzahl der DO Waldbau auf die andere, der Satz nimmt aber weiter die am DO-Text geprüfte Kennzahl (siehe Nachrecherche 2.1).

- Wiederaufforstungsfrist 6 J.: `recht-wald-wiederaufforstung-frist-th`, `kauf-wiederaufforstungsfrist-th`, `waldbau-wiederbewaldungsfrist-th`
- Kahlschlag: `recht-wald-kahlschlag-vorratsgrenze-th` / `waldbau-kahlschlag-vorratsgrenze-th`; `recht-wald-kahlschlag-entscheidungsfrist-th` / `waldbau-kahlschlag-entscheidungsfrist-th`; `recht-wald-kahlschlag-genehmigung-geltung-th` / `waldbau-kahlschlag-genehmigung-gueltigkeit-th`
- Mindestalter Abtrieb: `recht-wald-mindestalter-nadelholz-th` / `waldbau-mindestalter-abtrieb-nadelholz-th`, ebenso Laubholz
- Vorkaufsrecht: `recht-wald-vorkaufsrecht-*` / `kauf-thuerwaldg-vorkauf-*` (als Dublette gekennzeichnet)
- Eingriffsstärke Fichte: `waldbau-eingriff-fichte-regel-th` / `eingriffsstaerke-regel-th`; `waldbau-eingriff-fichte-max-th` / `eingriffsstaerke-max-th`
- Zufällige Nutzung: `waldbau-zufaellige-nutzung-anteil-th` / `zufaellige-nutzung-anteil-th`
- Fichten-Naturverjüngung 1.800/ha: `wbvth-fichten-nv-hoechststammzahl` / `waldbau-fichten-nv-hoechststammzahl-th`
- Waldbrandbeihilfe 75 %: `recht-wald-waldbrand-beihilfe-th` / `bvei-waldbrand-beihilfe-th`
- BWI: `zuwachs-bwi4-th-*` / `wt-zuwachs-*`; `vorrat-bwi4-th` / `wt-vorrat-mittel`; `nutzung-bwi4-th` / `wt-nutzung-2012-2022`
- Staatswald 2018: `holzpreis-mittel-staatswald-2018-th`, `holzerntekosten-staatswald-2018-th`, `deckungsbeitrag-1-staatswald-2018-th` / `th-*-staatswald-2018`
- Pferd: `ve-pferd-kosten-gesamt` / `th-pferd-mittelblock-brieger`; `th-pferd-gesamtverfahren-runkel` (2022, belegt) / `ve-pferd-runkel-gesamt-40m` (2021, Schätzung). Gleiche Quelle und Fundstelle, aber Bezugsjahr und Status verschieden.
- Förderung bodenschonendes Rücken: `foerderung-th-ruecken-bodenschonend` / `th-foerderung-pferd-*`
- Weitere: `alltag-gebaeudeabstand-wald` / `recht-wald-gebaeudeabstand-wald-th`; `th-leitungstrasse-wald-max-breite` / `recht-wald-leitungstrasse-waldbreite-th`; `wt-klima-*` / `geo-klima-*` (DWD-Stationen); `wt-kyrill-kahlflaeche` / `kyrill-kahlflaeche-th`; `wt-eiche-gesund-anteil` / `eiche-gesund-2023-th`; `wt-natura2000-flaeche` / `pefc15-natura2000-flaeche`; `wt-eigentum-privat-ha` / `kauf-privatwald-flaeche-th`; `kauf-waldgenossenschaften-anzahl-th` / `th-wg-anzahl-2023`
- Gerundete Dubletten: `kauf-fbg-flaeche-th` 101.336 / `th-fbg-flaeche-2023` 101.340 ha; `kauf-waldgenossenschaften-flaeche-th` 29.122 / `th-wg-flaeche-2023` 29.120 ha.
- Zielstärken: `et-zielstaerke-*` (Datensatz, mit Reihe je Bonität) / `zielstaerke-nwfva-*` (Buchfassung, ein Wert).

## Berichtigungen

- `bvei-kamp-hauberge-umtrieb-he` (`wissen/zahlen/betriebsformen-versicherung-einnahmen.json`): Die Spanne [20, 25] schloss den Mittelwert 25,6 nicht ein; sie gab nur zwei Gemarkungen wieder. Spanne entfernt, Angabe in die Anmerkung verschoben.
- Geprüft und nicht geändert: `wt-baumart-anteil-sonst-nadelholz`. Kennung und Größe passen nicht zusammen (Größe: sonstiges Laubholz niedriger Lebensdauer); die Anmerkung erklärt das bereits, die Kennung bleibt aus Kompatibilitätsgründen.

## Lizenz

Der Parametersatz und die Texte stehen unter CC BY-SA 4.0. Die Werte aus den NW-FVA-Ertragstafeln (Albert et al. 2024) stammen aus dem Buch (CC BY-SA 4.0) und dem Datensatz (CC BY 4.0); bei Weitergabe sind Urheber und Lizenz zu nennen. Die Modellgleichungen der NW-FVA-Simulatoren sind nur unter CC BY-ND dokumentiert und wurden nicht übernommen. Bau- und Prüfwerkzeug stehen unter AGPL-3.0.
