---
titel: Gewässer und Feuchtflächen im Thüringer Waldbesitz – vollständige Liste der Flächenarten, Seltenheit, Schutz und Simulationsmodell
thema: wasser-landschaft
status: schaetzung
stand: 2026-12-23
geltung: Thüringen; naturnahe Gewässer und Feuchtflächen außerhalb von Siedlungen
quellen: [tlubn-2021-rote-listen-thueringen, tmuen-2024-lage-der-natur-thueringen, bnatschg-2026, thuernatg-2019, thuerwg-2019, whg-2026, ffh-richtlinie-2025, bushart-suck-2008-pnv-thueringen, tls-2025-pm-211-flaechennutzung, tlt-2018-drs-6-5692-wasserrecht-gesetzentwurf, tmuen-2022-niedrigwasserstrategie]
---

# Gewässer und Feuchtflächen – Überblick

Dieser Eintrag ordnet alle naturnahen Gewässer- und Feuchtflächenarten, die im Spiel neben dem Wald vorkommen sollen. Er nennt für jede Art den Thüringer Biotoptyp mit Gefährdung und Häufigkeit, den FFH-Lebensraumtyp, den gesetzlichen Schutz und den Eintrag, in dem die Einzelheiten stehen. Siedlungsgewässer (Dorfteiche, Regenrückhaltebecken in Ortslage, Hafen- und Kanalanlagen) bleiben außen vor. Feuchtwälder (Bruch-, Sumpf-, Moor- und Auenwälder) stehen in den Waldtyp-Einträgen und werden hier nur verwiesen.

Der Status ist `schaetzung`, weil die Einteilung in Spielflächenarten und das Simulationsmodell eigene Vorschläge sind. Die einzelnen Angaben sind in den Gruppeneinträgen belegt.

## Thüringen in Zahlen

| Größe | Wert | Quelle |
|---|---|---|
| Wasserfläche (Fließ- und Stillgewässer) 2024 | 19.340 ha, 1,2 % der Landesfläche | [tls-2025-pm-211-flaechennutzung] |
| Digitalisiertes Fließgewässernetz | etwa 10.000 km | [tlt-2018-drs-6-5692-wasserrecht-gesetzentwurf, S. 32] |
| Gesetzlich geschützte Biotope (Offenland, Stand 2015) | 64.175 ha, 4 % der Landesfläche | [tmuen-2024-lage-der-natur-thueringen, S. 13 und 50] |
| davon Quellbereiche | 7.000 ha | [ebd., S. 13] |
| davon seggen- und binsenreiche Nasswiesen | 4.000 ha | [ebd., S. 13] |
| davon Sümpfe und Röhrichte | fast 5.000 ha | [ebd., S. 13] |
| davon Moore | fast 300 ha | [ebd., S. 13] |
| Moorvorkommen | 2.660 | [ebd., S. 14] |
| Von Natur aus waldfreie Moore (PNV) | etwa 30 ha | [bushart-suck-2008-pnv-thueringen, S. 28] |

Die Werte sind als Kennzahlen in `wissen/zahlen/gewaesser-fliess.json`, `gewaesser-still.json` und `gewaesser-feucht.json` erfasst (u. a. `gw-fl-netz-laenge`, `gw-fl-quellbereiche-flaeche`, `gw-st-gewaesserflaeche-2024`, `gw-fe-nasswiesen-geschuetzt-th`, `gw-fe-suempfe-roehrichte-geschuetzt-th`, `gw-fe-moore-offen-geschuetzt-th`). Eine Aufteilung der Biotopflächen nach einzelnen Typen (z. B. Tümpel, Altwasser, Großseggenriede getrennt) wurde nicht gefunden; sie steht vermutlich im Naturschutzreport „Gesetzlich geschützte Biotope in Thüringen“ (2015), der auf der Beschaffungsliste vorgemerkt ist.

## Liste der Flächenarten

Gefährdung und Häufigkeit nach der Thüringer Roten Liste der Biotoptypen [tlubn-2021-rote-listen-thueringen, Gesamttabelle der Gefährdungsanalyse]. Kategorien: 0 vernichtet, 1 vom Vernichten bedroht, 2 stark gefährdet, 3 gefährdet, R selten, V Vorwarnliste, * ungefährdet. Bestand: es extrem selten, ss sehr selten, s selten, mh mittelhäufig, h häufig. „§ 30“ heißt gesetzlich geschützt nach [bnatschg-2026, § 30 Abs. 2], „§ 15“ zusätzlich nach [thuernatg-2019, § 15 Abs. 1]. „Laut RL-Tabelle geschützt“ heißt: Die Rote Liste markiert den Biotoptyp als gesetzlich geschützt, die Zuordnung zu einer Nummer des § 30 wurde nicht einzeln geprüft. LRT-Nummern nach [ffh-richtlinie-2025, Anhang I]; ob jeder LRT in Thüringen tatsächlich vorkommt, steht im Gruppeneintrag.

### Quellen und Fließgewässer (Eintrag „Quellen und Quellfluren“, „Waldbäche und kleine Flüsse“)

| Flächenart im Spiel | Objekt | Thüringer Biotoptyp, RL-Kat./Bestand | LRT | Schutz |
|---|---|---|---|---|
| Sicker- und Sumpfquelle | Punkt mit Quellflur | Sicker- und Sumpfquellen * / sh (Quellflur-Pflanzengesellschaften gefährdet, siehe Eintrag „Quellen und Quellfluren“) | – | § 30 |
| Sturzquelle | Punkt | Sturzquellen * / h | – | § 30 |
| Grund- oder Tümpelquelle | Punkt | Grundquellen 3 / s | – | § 30 |
| Kalktuffquelle | Punkt | kein eigener Biotoptyp in der RL-Tabelle gefunden (bei Sicker- oder Sturzquellen eingeordnet) | 7220* | § 30 |
| Salz- und Solquelle | Punkt | Salzquellen 2 / ss | 1340* | § 30 |
| Gefasste Quelle | Punkt | künstlich gefasste Quellen * / mh | – | nein |
| Quellbach, Waldbach, kleiner Fluss (naturnah) | Linie | natürliche/naturnahe Fließgewässer 2 / mh | 3260 bei flutender Vegetation | § 30 |
| Bach, mäßig oder stark verbaut | Linie | anthropogen mäßig beeinträchtigte Fließgewässer * / sh; stark beeinträchtigte * / h | – | mäßig beeinträchtigte laut RL-Tabelle geschützt, stark beeinträchtigte nicht |
| Zeitweilig wasserführender Bach, Karst- und Versinkungsstrecke | Linie | temporäre Fließgewässer 3 / s | – | § 30, wenn naturnah |
| Salzbach | Linie | Salzbäche 0 | – | – (vernichtet) |
| Graben | Linie | Gräben * / h | – | nein; teils nicht einmal Gewässer im Sinne des Landesrechts [thuerwg-2019, § 1 Abs. 2] |
| Kies-, Sand- und Schlammbank am Fließgewässer | Fläche, an Linie | trockenfallende Sand- und Schlammflächen V / mh; Geröll- und Kiesflächen * / h | 3270 (Vorkommen offen) | § 30 als Teil des Ufers |
| Wasserfall, Kaskade | Punkt | nicht eigens in der Tabelle gefunden | – | als Teil des Gewässers |
| Staustrecke hinter Wehr oder Teichdamm | Linie | – | – | nein |
| Höhlenbach, Höhlensee | Punkt (nur Karst und Gips) | Höhlenbäche, Höhlenseen R / es | 8310 (Höhlen) | § 30 (Höhlen) |

### Stillgewässer (Einträge „Tümpel, Kleingewässer und Altwasser“, „Teiche und Teichwirtschaft“, „Seen, Talsperren und Abbaugewässer“)

| Flächenart im Spiel | Objekt | Thüringer Biotoptyp, RL-Kat./Bestand | LRT | Schutz |
|---|---|---|---|---|
| Fahrspur-, Wildsuhlen- und Kleinstgewässer | Punkt | nicht eigens erfasst | – | nein |
| Tümpel, oligotroph | Fläche | 1 / ss | 3130 | § 30 |
| Tümpel, mesotroph | Fläche | 2 / s | 3130/3150 | § 30 |
| Tümpel, eutroph bis polytroph | Fläche | eutrophe Tümpel * / mh; poly-hypertrophe * / s | 3150 | § 30 |
| Tümpel, dystroph (Moorgewässer) | Fläche | 3 / ss | 3160 | § 30 |
| Weiher, oligotroph | Fläche | 1 / es | 3130 | § 30 |
| Weiher oder naturnaher Teich, mesotroph | Fläche | 1 / s | 3130/3140/3150 | § 30 |
| Weiher oder Teich, eutroph | Fläche | * / h | 3150 | § 30, wenn naturnah |
| Weiher, dystroph | Fläche | 2 / s | 3160 | § 30 |
| Bewirtschafteter Fischteich (Karpfen, Forelle) | Fläche mit Damm und Mönch | eutrophe Teiche * | 3150 möglich | nur naturnahe Teile |
| Altarm (einseitig angebunden) | Fläche | 1 / ss | 3150 | § 30 |
| Altwasser, mesotroph | Fläche | 0 | – | – |
| Altwasser, eutroph | Fläche | V / s | 3150 | § 30 |
| Erdfall- und Gipsgewässer | Fläche | gipshaltige stehende Gewässer 3 / ss | 3140/3150 | § 30; Erdfälle zusätzlich § 15 |
| Salztümpel | Fläche | 2 / es | 1340* | § 30 |
| See, natürlich mesotroph | Fläche | 1 / es | 3140 | § 30 |
| See, natürlich eutroph | Fläche | R / es | 3150 | § 30 |
| Abbaugewässer (Kies-, Sand-, Ton-, Steinbruchsee), oligotroph | Fläche | 1 / es | 3130/3140 | § 30, wenn naturnah; Gruben zusätzlich § 15 (ob das Gewässer mitgeschützt ist, offen) |
| Abbaugewässer, sich selbst überlassen, meso- oder eutroph | Fläche | mesotroph V / s; eutroph, naturnah entwickelt * / mh | 3150 möglich | § 30 |
| Abbaugewässer in Betrieb | Fläche | * / mh | – | nein |
| Talsperre, Speicher, Rückhaltebecken | Fläche (nur Nachbar, nicht im Waldbesitz) | Speicherseen mit hohen Wasserstandsschwankungen * / mh | – | nein |
| Zeitweilig trockenfallendes Ufer, Teichboden | Fläche, an Stillgewässer | 2 / mh | 3130 (Zwergbinsen) | § 30 |

### Verlandungs-, Feucht- und Moorflächen (Einträge „Röhrichte und Großseggenriede“, „Feuchtwiesen und Hochstaudenfluren“, „Offene Moore und Sümpfe“)

| Flächenart im Spiel | Objekt | Thüringer Biotoptyp, RL-Kat./Bestand | LRT | Schutz |
|---|---|---|---|---|
| Schilf-, Rohrkolben-, Rohrglanzgras-, Teichsimsenröhricht | Fläche | * / h bis sh (Teichsimse mh) | – | § 30; uferferne Landröhrichte zusätzlich § 15 |
| Wasserschwadenröhricht | Fläche | 3 / s | – | § 30 |
| Schneidenröhricht | Fläche | 2 / es | 7210* | § 30 |
| Großseggenried | Fläche | nährstoffarm * / mh; nährstoffreich * / h | – | § 30 |
| Feucht- und Nasswiese (tiefe und höhere Lagen) | Fläche | 2 / mh | – | § 30, wenn seggen- oder binsenreich |
| Feucht- und Nassweide | Fläche | 3 | – | § 30, wenn seggen- oder binsenreich |
| Flutrasen | Fläche | 3 / mh | – | laut RL-Tabelle geschützt |
| Pfeifengraswiese (kalkreich, kalkarm) | Fläche | 1 / s | 6410 | § 30 |
| Brenndolden-Auenwiese | Fläche | 1 / es | 6440 | § 30 |
| Feuchte Hochstaudenflur, Mädesüßflur, krautiger Ufersaum | Fläche, oft Saum | krautige Ufersäume und -fluren * / sh | 6430 (an Gewässern und Waldrändern) | laut RL-Tabelle geschützt |
| Neophyten-Staudenflur am Ufer (Springkraut, Staudenknöterich) | Fläche, Saum | * / sh | – | nein |
| Feuchtgebüsch (Weiden, Faulbaum) | Fläche | Gebüsche nasser bis feuchter Standorte * / mh; Weidengebüsche in Auen * / mh | – | laut RL-Tabelle geschützt |
| Niedermoor oder Sumpf, kalkarm | Fläche | 2 / mh | 7140 bei Übergang | § 30 |
| Kalkflachmoor, kalkreicher Sumpf | Fläche | 1 / s | 7230 | § 30 |
| Übergangs- und Schwingrasenmoor | Fläche | 2 / s | 7140, 7150 | § 30 |
| Hochmoor (intakt) | Fläche | 2 / es | 7110* | § 30 |
| Moordegenerationsstadium | Fläche | * | 7120 | § 30 |
| Moor- und Sumpfheide | Fläche | 2 / s | – | § 30 |
| Binnensalzstelle, Salzgrünland | Fläche | Salzgrünland 2 / s | 1340* | § 30 |

### Nur verwiesen

- Bruch- und Sumpfwälder (RL V), Moorwälder 91D0* (Waldkiefern-Moorwald 1 / es), Weichholzauen 91E0* und Hartholzauen 91F0 (Hartholzauenwälder 0 als naturnaher Typ): Einträge „Moorwälder (FFH-Lebensraumtyp 91D0*)“ und „Auenwälder 91E0*/91F0“ unter `wissen/waldtypen/`.
- Biberteiche und Biberwiesen: Eintrag „Biber im Wald“.
- Trockene und frische Offenlandflächen (Magerrasen, Heiden, frische Wiesen, Lichtungen ohne Nässe) bearbeitet eine andere Recherche.

### Ergänzungen gegenüber der Ausgangsliste

Über Tümpel, Teiche, Bäche, Flüsse, Seen, Moore und Wiesen hinaus gehören nach der Roten Liste und dem Schutzrecht dazu: Salzquellen, Salztümpel und Binnensalzstellen (Kyffhäuser-Umfeld; Thüringen ist hier bundesweit wichtig [tmuen-2024-lage-der-natur-thueringen, S. 12]), Kalktuffquellen, Erdfall- und Gipsgewässer, Höhlengewässer, zeitweilig trockenfallende Ufer und Teichböden, Kies- und Schlammbänke, Altarme und Altwasser, Abbaugewässer, Flutrasen, Feuchtgebüsche, Kleinstgewässer (Fahrspuren, Suhlen) und Gräben. Das Alperstedter Ried ist das größte Kalkflachmoor, das Dreba-Plothener Teichgebiet mit seinen Himmelsteichen das bekannteste Teichgebiet [ebd., S. 12].

## Seltenheit – was das Spiel hervorheben sollte

- **Extrem oder sehr selten und vom Vernichten bedroht:** oligotrophe Weiher und Abbaugewässer, mesotrophe Seen, Altarme, oligotrophe Tümpel, Brenndoldenwiesen, Waldkiefern-Moorwald. Mesotrophe Altwasser und Salzbäche sind bereits vernichtet.
- **Selten und stark gefährdet:** Pfeifengraswiesen, Kalkflachmoore, Übergangsmoore, intakte Hochmoore, Schneidenröhrichte, dystrophe Weiher, Salzquellen und Salztümpel.
- **Mittelhäufig, aber stark gefährdet:** naturnahe Bäche, Feucht- und Nasswiesen, kalkarme Niedermoore, trockenfallende Ufer. Sie sind die typischen Flächen, die ein Waldbesitzer tatsächlich hat.
- **Häufig und ungefährdet:** Sicker- und Sturzquellen, mäßig verbaute Bäche, Gräben, eutrophe Teiche, Großseggenriede, Schilf- und Rohrglanzgrasröhrichte, Ufersäume.

Alle Angaben [tlubn-2021-rote-listen-thueringen, Gesamttabelle der Gefährdungsanalyse].

## Recht und Fischerei

Eigentum am Gewässerbett, Gewässerordnung, Randstreifen (10 m außerorts in Thüringen), Unterhaltung durch die Gewässerunterhaltungsverbände, Biotopschutz, Fischereirecht und Jagd am Gewässer stehen im Eintrag „Gewässer im Waldbesitz – Eigentum, Ordnung, Randstreifen, Unterhaltung, Fischereirecht und Jagd am Gewässer“; die Kennzahlen in `wissen/zahlen/gewaesser-recht.json`. Wasservögel, Jagdzeiten und Bleischrotverbot stehen im Eintrag „Wasservögel und Jagd am Gewässer“. Eingriffe (Tümpelanlage, Bach- und Quellrenaturierung, Grabenverschluss, künstliche Biberdämme, Moorvernässung) stehen in den Verfahren-Einträgen unter `wissen/verfahren/` und im Überblick „Wasser und Landschaft – Überblick über die Eingriffe“; Förderung des Wasserrückhalts im Wald behandelt ein eigener Eintrag zum dezentralen Wasserrückhalt.

## Dürre in Thüringen – was für das Austrocknen belegt ist

Der sommerliche Niedrigwasserabfluss sank an etwa 71 % von rund 120 Thüringer Pegeln (1925–2018); kleine Bäche mit weniger als 10 km² Einzugsgebiet fallen in Trockenjahren trocken; 2018 lag der Abfluss um 36,5 % unter dem Mittel; im Juni 2021 waren noch 48 % der Grundwassermessstellen niedrig [tmuen-2022-niedrigwasserstrategie; Seiten im Eintrag „Waldbäche und kleine Flüsse“]. Eine Liste trockengefallener Bäche, Tümpel oder Moore in den Dürrejahren 2018–2022 wurde nicht gefunden.

## Simulationsvorschlag

### Objektarten

- **Punkte:** Quelle (Typ: Sicker-, Sturz-, Tümpel-, Kalktuff-, Salzquelle; gefasst ja/nein) mit Quellflur-Radius; Durchlass oder Querbauwerk; Biberdamm; Kleinstgewässer (Fahrspur, Suhle); Mönch eines Teichs; Erdfall.
- **Linien:** Fließgewässerabschnitt (Ordnung, Breitenklasse, Wasserführung dauernd/zeitweise, Beschattung, Totholz, Durchgängigkeit, Strukturklasse, Randstreifen); Graben (Gewässer ja/nein, wasserführend, verschlossen ja/nein).
- **Flächen:** Stillgewässer (Tümpel, Weiher, naturnaher Teich, Fischteich, Altwasser, Erdfallgewässer, Abbaugewässer; See und Talsperre nur als Nachbarfläche), Verlandungs- und Feuchtflächen (Röhricht, Großseggenried, Feucht- und Nasswiese, Pfeifengras- und Brenndoldenwiese, Hochstaudenflur, Feuchtgebüsch, Niedermoor, Kalkflachmoor, Übergangsmoor, Hochmoor, Moordegenerationsstadium, Binnensalzstelle).

### Gemeinsame Zustandsgrößen

Wasserstand relativ zur Geländeoberfläche oder Wasserführung; Trophie (oligo-, meso-, eutroph, dystroph); Nutzung (keine, Mahd, Beweidung, Teichwirtschaft); Beschattung; Sukzessionsalter; Schutzstatus (ergibt sich aus Biotoptyp und Ausprägung, nicht frei wählbar).

### Übergänge

| Übergang | Auslöser | Zeitskala | Beleg |
|---|---|---|---|
| Tümpel → Röhricht/Seggenried | Verlandung ohne Pflege | 10–20 Jahre | Spielannahme (`gw-st-tuempel-verlandung-spiel`); Richtung belegt im Eintrag „Tümpel, Kleingewässer und Altwasser“ |
| Teich → Röhricht → Gehölz | Aufgabe der Teichwirtschaft | etwa 5 / 30 Jahre | Spielannahme; „nach wenigen Jahren nicht mehr nutzbar“ belegt im Eintrag „Teiche und Teichwirtschaft“ |
| Teich verschlammt | keine Winterung oder Sömmerung | +1–2 cm je Jahr | Spielannahme (`gw-st-teich-verschlammung-spiel`) |
| Röhricht → Weidengebüsch | Weiden in der Nähe | 20–40 Jahre | Spielannahme; Röhrichtbrachen ohne Gehölzsamen über 30 Jahre offen, belegt im Eintrag „Röhrichte und Großseggenriede“ |
| Nasswiese → Hochstaudenbrache → (Gebüsch) | Nutzungsaufgabe | Mädesüß nach etwa 3, Brache nach 4–7 Jahren; oft über 30 Jahre stabil | Eintrag „Feuchtwiesen und Hochstaudenfluren“ |
| Hochstaudenbrache → Nasswiese | Wiederaufnahme der Mahd | 4–8 Jahre | ebenda |
| Moor intakt ↔ degradiert | Entwässerung, Grabenverschluss | intakt wächst etwa 1 mm/Jahr, entwässert verliert über 1 cm/Jahr | Eintrag „Offene Moore und Sümpfe“; Wiedervernässung im Eintrag „Waldmoore – Wiedervernässung“ |
| Bach normal → trocken → normal | Dürresommer; Einzugsgebiet unter 10 km², Karst | Austrocknen jeden Dürresommer möglich; Rückkehr nach einem Winter, nach Mehrjahresdürre länger | [tmuen-2022-niedrigwasserstrategie]; Dauer Spielannahme |
| Quelle schüttend → versiegt → schüttend | Dürre, Grundwasser | 1–3 Winter bis zur Erholung | Spielannahme, Eintrag „Quellen und Quellfluren“ |
| Tümpel → trocken vor Metamorphose | Dürrejahr | jährlich zu würfeln | Spielannahme |
| Bach → Biberteich → Biberwiese | Biberansiedlung, später Aufgabe | Überstau im Mittel 0,8 ha; Fichte und Buche im Überstau sterben binnen 1–2 Jahren | Eintrag „Biber im Wald“ |
| Durchlass Hindernis → frei | Umbau | sofort; Wiederbesiedlung Spielannahme | Eintrag „Waldbäche und kleine Flüsse“, Verfahren „Waldbach und Quelle renaturieren“ |

### Spielregeln, die aus dem Recht folgen

- Geschützte Biotope dürfen nicht zerstört oder erheblich beeinträchtigt werden; der Spieler kann sie also nicht trockenlegen, auffüllen oder aufforsten, ohne eine Ausnahme mit Ausgleich zu beantragen [bnatschg-2026, § 30 Abs. 2 und 3].
- Wer eine Nutzung aufgibt, muss nicht pflegen [thuernatg-2019, § 15 Abs. 4]; Verbrachung ist also erlaubt, auch wenn sie die Fläche abwertet.
- Am Gewässer gelten Randstreifen und Röhrichtschutz; das Fischereirecht hängt am Gewässergrundstück, das Bett natürlicher Gewässer zweiter Ordnung gehört dem Gesetz nach der Gemeinde, soweit keine älteren Rechte bestehen [thuerwg-2019, § 4]. Einzelheiten im Rechtseintrag.

## Streitpunkte und Unstimmigkeiten

- **Verlandungszeit von Tümpeln (vereinheitlicht 23.12.2026):** Beide Einträge rechnen jetzt mit 10–20 Jahren; es bleibt eine Spielannahme ohne Messwert. Vorher galt: Das Verfahren „Tümpel und Kleingewässer im Wald anlegen und pflegen“ nahm an, dass ein Tümpel ohne Pflege in etwa 10 Jahren verlandet (Pflege alle 3–5 Jahre); der Eintrag „Tümpel, Kleingewässer und Altwasser“ setzte 10–20 Jahre an.
- **Wem das Bachbett gehört:** siehe Rechtseintrag; für das Spiel offen, wie oft ein Waldbesitzer das Bett eines Baches selbst besitzt.

**Zeigerarten.** Welche Tiere und Pflanzen den Zustand jeder Flächenart anzeigen, mit Bedingungen für Vorkommen und Verschwinden, steht in `../arten/zeigerarten-flaechenarten-simulation.md` und den dort genannten Gruppeneinträgen (Stand 21.12.2026).

## Offene Fragen

- Flächen und Anzahl je Biotoptyp in Thüringen (Tümpel, Altwasser, Röhricht, Großseggenried, Moortypen getrennt).
- Fläche und Erhaltungszustand der Gewässer-, Moor- und Feuchtwiesen-LRT in Thüringen (3130–3160, 3260, 3270, 6410, 6440, 7110–7230, 1340*).
- Ob LRT 3270 (Schlammbänke mit Pionierfluren) in Thüringen vorkommt.
- Beobachtete Austrocknung von Tümpeln, Quellen und Mooren in Thüringen 2018–2022.
- Zahl der Erdfall- und Abbaugewässer.
