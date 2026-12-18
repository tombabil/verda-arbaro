# Nachrecherche

Diese Liste sammelt nach der ersten Recherche-Runde (Stand 2026-12-18) alle offenen Fragen, unbelegten Aussagen, Widersprüche und Themenlücken. Jede Zeile nennt, was zu tun ist, und wo das Ergebnis hingehört. Erledigtes wird gestrichen und im betroffenen Eintrag vermerkt.

Abkürzungen: „Eintrag“ meint eine Datei unter `wissen/`, „Steckbrief“ eine Datei unter `quellen/`, „Kennzahl“ eine `id` in `wissen/zahlen/*.json`.

## 1. Blockübergreifende Aufgaben

### 1.1 Thüringer Landesrecht in amtlicher Fassung

- **ThürWaldG amtlich prüfen.** Das Portal landesrecht.thueringen.de lädt nur per JavaScript und war für keinen Block abrufbar. Alle Einträge stützen sich auf die nicht amtliche lexaris-Konsolidierung (Stand 12.06.2023, letzte Änderung 21.12.2020; Steckbrief `thuerwaldg-2020`) und die daraus gebaute Arbeitsfassung `thuerwaldg-2026`. Aufgabe: Amtliche konsolidierte Fassung im Browser öffnen oder die Gesetzblätter GVBl. 2026 Nr. 2 bis zum aktuellen Heft auf Änderungen des ThürWaldG durchsehen. Besonders prüfen: §§ 6, 10, 11 Abs. 5, 12, 17, 19, 20, 23, 24, 25, 26, 28, 38–49, 66, 67. Danach `thuerwaldg-2026` auf Verlässlichkeit „hoch“ setzen, wenn die Fassung bestätigt ist.
- **Zitate auf eine ThürWaldG-Fassung vereinheitlichen.** Die Blöcke kauf, alltag, waldbau, verfahren, klima-schaeden und oekonomie zitieren `thuerwaldg-2020`, der Block recht-wald zitiert `thuerwaldg-2026`. Beide Steckbriefe haben dieselbe URL, beschreiben aber verschiedene Fassungen und verweisen aufeinander; sie sind deshalb nicht zusammengelegt worden. Nach der amtlichen Prüfung die Fundstellen in allen Einträgen und in `waldbau.json`, `kauf.json`, `alltag.json` auf die geprüfte Fassung umstellen.
- **Gesetzblätter nach dem 23.07.2026** (Thüringen) hat niemand durchgesehen. Prüfen auf Änderungen von ThürWaldG, ThJG, ThJGAVO, ThürJZVO, ThürNatG, ThürWG, ThürNPHG und auf die angekündigte Rechtsverordnung zu § 11 Abs. 5 ThürWaldG (Kostenübernahme, „waldbedrohende Forstschutzsituation größeren Umfangs“). Ergebnis in `recht/laender/thueringen-waldschutz-waldbrand.md` und `klima-schaeden/buchdrucker-kupferstecher.md`.
- **Erste DVO zum ThürWaldG.** Die neue 1. DVO vom 29.08.2024 (GVBl. 2024 Nr. 14, S. 623) ersetzt die DVO von 1995. `recht/laender/thueringen-betretungsrecht.md` und `recht-wald.json` (Kennzahl `recht-wald-pferdekennzeichen-gebuehr-th`, 15 €; Sperrradius 400 m um Notzeitfütterungen) zitieren noch `thuer-1-dvo-waldg-1995`. Neue DVO lesen, Steckbrief anlegen, Werte prüfen und Verweise umstellen.
- **Weitere Thüringer Normen in aktueller Fassung lesen:** ThürNatG § 31 (nur Entwurf Drs. 6/6500 gelesen; Endfassung GVBl. 2019 S. 323, besonders Abs. 4 Begünstigte); ThürWG §§ 1, 26, 28, 29 (nur Ursprungsfassung 2019; Art. 52 G v. 2.7.2024 prüfen, betrifft Kennzahl `recht-wald-gewaesserrandstreifen-aussen-th`); Walderhaltungsabgabenverordnung (lexaris-Stand 2018); 5. DVO ThürWaldG (Stand 9.4.2014, Kostenbeiträge Beförsterung); ThürVermGeoG §§ 10, 13, 14, 25, 33 nach 2024; ThürNPHG aktuelle Fassung und Zonenverordnung vom 26.06.2009 (nur FAOLEX-Fassung 2015 gelesen); ThürAGKrWG (wilder Müll); Wortlaut des alten § 49 ThürNRG, der nach § 54 Abs. 6 ThürNRG bei Verjüngung von Altwald fortgilt.

### 1.2 Gesperrte oder nicht erreichbare Quellen (von Hand im Browser abrufen)

Alle folgenden Quellen sind nach Angabe der Bearbeiter frei, scheiterten aber an Captcha, Bot-Schutz, HTTP 429/403 oder Zeitüberschreitung. Keine Sperre umgehen; von Hand abrufen und dann Steckbrief anlegen oder ergänzen.

- Thünen-Institut: BWI-2022-Ergebnisdatenbank und -Broschüre (Totholz nach Zersetzungsgrad und Durchmesser, Verbiss je Baumart, Vorrat je Baumart Thüringen, Altersklassen Thüringen), Thünen-Atlas (offline bis etwa Ende Q1 2027), Baumartenkarte (nur auf Anfrage), OpenAgrar.
- Thüringer Ministerien hinter CAPTCHA: Waldzustandsberichte Thüringen 2023–2025 (infrastruktur-landwirtschaft.thueringen.de), Landesprogramm Extremwetter (ThürStAnz Nr. 30/2024), Richtlinie Waldumweltmaßnahmen vom 24.01.2024, Hinweisschreiben TMUENF vom 05.02.2026 zur Forstförderung (umwelt.thueringen.de), Seite „KlimaZukunft Thüringen“ (TLUBN), Thüringer Bürgerportal zu wildem Müll (HTTP 403).
- TLUBN-PDFs, die HTML statt PDF lieferten: Liste der Wald-Lebensraumtypen mit Flächen, Vergleich der Erhaltungszustände 2013/2019.
- Geoportal Thüringen: amtliche DGM1-Downloadseite und Atom-Feeds (Kachelgröße, Höhengenauigkeit, Befliegungsjahre), amtliche Ankündigung des Lizenzwechsels zu CC BY 4.0.
- bfn.de (Zeitüberschreitung): FFH-Bericht 2025, BfN-Skript 352 (Managementliste invasiver Arten), Douglasien-Papier, Landschaftssteckbriefe, Qualitätskriterien Wildnisgebiete 2018.
- e-periodica (Schweizerische Zeitschrift für Forstwesen, Bot-Verifikation): Knoke 2009 (SZF 160: 152–161), Zingg et al. bzw. Bachofen 2009 (SZF 160(6): 162–174), U. E. Schmidt 2009 (Geschichte des Dauerwaldes).
- afs-journal/HAL (Captcha): Schütz 2006, Ann. For. Sci. 63. Werte daraus (306 m³/ha, 22 m²/ha, 7,4 m³/ha/Jahr, Zieldurchmesser über 80 cm) stehen bisher nur als Zitat aus Hessenmöller et al. 2018.
- Brang et al. 2014 (Forestry 87, CC BY; HTTP 403) und Schütz 2002 (Forestry 75; Server nicht erreichbar).
- VG Arnsberg, Pressemitteilung vom 08.04.2025 zu 8 K 4192/22 (Server antwortete am 18.12.2026 nicht); Aussagen in `rewilding/wisent-rothaargebirge.md` und `rewilding/grossweidetiere-recht.md` erneut prüfen.
- Bundestag: WBW-Gutachten 2021 (PDF zweimal beschädigt).
- forst-erklaert.de (nicht erreichbar), ULD-Hinweise Schleswig-Holstein zu Wildkameras.
- FVA: Richtlinie landesweiter Waldentwicklungstypen Baden-Württemberg 2014 (HTTP 404, neue Adresse suchen).

### 1.3 Literaturwünsche (nicht frei zugänglich, kein Steckbrief)

- Vera, F. W. M. (2000): Grazing Ecology and Forest History. Grund: Primärquelle der Großherbivoren-Hypothese (`rewilding/grossherbivoren-hypothese.md`).
- Müller, J.; Bütler, R. (2010): Totholz-Schwellenwerte, European Journal of Forest Research 129. Grund: Werte stehen nur aus der EFI-Zusammenfassung 2013 im Eintrag; offen, ob 36 oder 37 Schwellenwerte ausgewertet wurden.
- Eckelt et al. (2017/2018): Liste der Urwaldreliktarten (aktualisiert). Grund: `oekologie/xylobionte-kaefer-urwaldrelikte.md` beruht auf der Liste 2005.
- Bässler, C.; Müller, J. (2010): Arbeit zu *Antrodiella citrinella*. Grund: EFI-Buch nennt 140, über 120 und über 100 m³/ha.
- Robinson, Ammer, Polle et al. (2024): Trends in Plant Science 29(1): 20–31, DOI 10.1016/j.tplants.2023.08.010. Grund: Primärquelle der Kritik an Wohlleben und Simard; bisher nur über Pressemitteilung belegt (`oekologie/medien-uebersicht.md`).
- Bushart, M.; Suck, R. (2008): Potentielle natürliche Vegetation Thüringens. Grund: Flächenanteile der PNV-Einheiten, Einordnung Bergmischwald/Fichte im Thüringer Wald.
- Möller, A. (1922): Der Dauerwaldgedanke. Grund: Dauerwald-Geschichte stützt sich nur auf Engel 2026, Pignatti 2012, Weidenbach und Kohnle 2011.
- Wirth (2007): Diplomarbeit zu Schadprozenten beim Vorliefern (Seilschlepper 11,5 %, Pferd 5,6 %). Grund: Ort und Methode unbekannt, Wert nur als Sekundärzitat bei Runkel 2022.
- Dienstordnung Waldbau ThüringenForst (2015). Grund: Thüringer Zielstärken, Z-Baum-Zahlen, Überführungsvorgaben fehlen.
- FFK Gotha (2015a/b): Thüringer Tabellenwerk Baumarteneignung bzw. Erläuterungsheft. Grund: Grenzen der Klimastufen K/H/M/U/V und der Klimabereiche 25, 32–35, 42, 43; Bedeutung der Zusätze ff, f, m, tt und der Substratkürzel G, Gg, S, LL, L.
- Wilhelm, G. J.; Rieger, H.: Primärliteratur zur QD-Strategie. Grund: Gegenposition zu Weller 2016 ist nur über die RLP-Broschüre vertreten.
- Duda 2006, Berner 2016, Knoke 2009, Welle et al. 2022: Wirtschaftlichkeitsstudien zum Dauerwald, bisher nur aus der Wiedergabe im TAB-Bericht bekannt.
- Raufußhuhnbericht ThüringenForst 2016 (26 Seiten). Grund: Auerhuhn-Bestandszahlen nach 2016.
- Jeffers et al. (2024) und weitere begutachtete Studien zu Knepp. Zugang prüfen; sonst Literaturwunsch.

### 1.4 Formales und Werkzeug

- `quellen/dwd-2024-klimareport-mitteldeutschland.md`: Die Quelle steht unter CC BY-NC-ND 4.0, das Prüfwerkzeug kennt diesen Wert nicht, eingetragen ist `cc-by-nc`. Vorschlag: `cc-by-nc-nd` in `werkzeuge/pruefe_wissen.py` (Menge `LIZENZEN`) aufnehmen und den Steckbrief anpassen. Die Übernahme bleibt `nur-zusammenfassung`; nach README darf nichts wörtlich daraus in die Wissensbasis.
- `wissen/oekologie/medien-uebersicht.md` hat `thema: medien`, liegt aber im Ordner `oekologie/`. Über einen eigenen Ordner `wissen/medien/` entscheiden; Verweise anpassen.
- Ordner `wissen/arten/` ist leer. Entweder Artenporträts dorthin verlagern (Auerhuhn, Spechte, Schwarzstorch, Fledermäuse, Wildkatze stehen in `oekologie/`) oder den Ordner entfernen.
- `wissen/zahlen/youtube-kanaele.json` fehlt, weil der Medienblock keine simulationstauglichen Zahlen ableitet. Klären, ob jeder Block eine Datei (dann leere Liste) haben soll.
- Doppelte Kennzahlen in mehreren Dateien vereinheitlichen (siehe 2.4).
- Lizenzfeld „unbekannt“ bei vielen amtlichen und institutionellen Quellen (LWF, FFK Gotha, PEFC-Bericht, ThüringenForst-Waldschutzinfos, Destatis- und TLS-Tabellen, Holzmarktbericht, Testbetriebsnetz, BWI-Broschüre, LZW Sachsen-Anhalt): Nutzungsbedingungen der jeweiligen Website suchen; bei Destatis und TLS gilt oft dl-de/by-2.0, das ist aber an der konkreten Seite zu belegen.
- Lizenz „gemeinfrei“ nach § 5 UrhG bei Landtagsdrucksache 7/7080, SVLFG-Satzung und VSG 4.3: vertretbar, aber nicht an der Quelle vermerkt; Einordnung juristisch prüfen.
- Lizenz `urheberrechtlich-geschuetzt` bei `zingg-2012-ueberall-plentern` beruht nur auf „© Andreas Zingg (WSL)“; WSL-Nutzungsbedingungen prüfen.
- DWD-Nutzungsbedingungen (CC BY 4.0) und den genauen Quellenvermerk unter dwd.de/copyright erneut lesen.
- Copernicus/CDSE-Nutzungsbedingungen: prüfen, ob sie auf Verordnung (EU) 2021/696 verweisen.
- Steckbriefe mit Abschnitts- statt Seitenangaben nachtragen: WZE 2024, Waldschutz-Info 5/2025, Pheromonfallen 8/2024, BOKU-Webauftritt; Seitenzahl der BMU-Tabelle 2019 (zitiert als „Abschnitt Wälder“).
- Erscheinungsjahr nur aus PDF-Metadaten: Ammer & El Kateb (LWF Wissen 58), FVA-Merkblatt 20 (2003), zwei Sachsenforst-Beiträge. Impressum prüfen.

## 2. Widersprüche zwischen Einträgen verschiedener Blöcke

Bei der Durchsicht selbst gefunden. Inhaltlich wurde nichts geändert; die Auflösung ist Aufgabe der Nachrecherche.

### 2.1 Gleiche Größe, verschiedene Zahl

- **Wildkatzen im Nationalpark Hainich und in Thüringen.** `oekologie/wildkatze.md` (Status „belegt“) und Kennzahl `wildkatze-bestand-hainich` nennen nur etwa 60 Tiere im Hainich und 300 in Thüringen (Stand 2017). `waldtypen/waldmeister-und-kalkbuchenwald-hainich.md` belegt an derselben Website zwei Fassungen: deutsche Seite etwa 40 Tiere und 600 in Thüringen, englische Seite 60 und 300. Aufgabe: aktuelle Zahl mit Methode bei der Nationalparkverwaltung oder im Wildkatzen-Monitoring (BUND, TLUBN) erfragen; bis dahin im Eintrag `wildkatze.md` beide Angaben nennen und den Status auf „umstritten“ setzen.
- **Schadfläche (Kahlfläche) Thüringen nach 2018.** Drei Werte: etwa 127.000 ha Kalamitätsfläche (`klima-schaeden/schadholz-kalamitaet-2018-2025.md`, `ereignisse/ereignis-duerre-borkenkaefer-2018-2022.md`; ThüringenForst 2025), rund 120.000 ha Schadfläche im Oberholz (`waldtypen/kalamitaetsflaeche-sukzession.md`, Kennzahl `wt-schadflaeche-spaeter`; BWI-Landesauswertung 2024) und 150.139 ha (`geodaten/forstliche-geodaten-thueringenforst.md`, `geodaten/fernerkundung-sentinel-und-waldkarten.md`; eigene Summe aus dem Sentinel-Datensatz bis 03/2025). Aufgabe: Stichtage und Abgrenzung (Kalamitätsfläche, Schadfläche im Oberholz, Polygonsumme mit Überlappungen) gegenüberstellen; Überlappungen im Datensatz rechnerisch prüfen; eine Kennzahl je Begriff mit Stichtag festlegen.
- **Fläche des Nationalparks Hainich.** 7.520 ha laut Gesetz (`rewilding/nationalpark-hainich.md`, `geodaten/szenario-hainich-rand.md`), 75 km² laut Verwaltung, 7.610 ha laut Universität Göttingen (`waldtypen/waldmeister-und-kalkbuchenwald-hainich.md`), 7.511,5 ha aus dem Schutzgebietsdatensatz (Kennzahl `geo-flaeche-nationalpark-hainich`). Aufgabe: amtliche Fläche aus der aktuellen ThürNPHG-Fassung oder der Zonenverordnung 2009 lesen; klären, ob die Verordnung die Fläche geändert hat.
- **Größe des Hainich insgesamt.** Etwa 15.000 ha Laubwald (Universität Göttingen) gegenüber 130 km² (Nationalpark-Website); das FFH- und Vogelschutzgebiet Hainich hat laut Datensatz 15.023 ha (Kennzahlen `geo-flaeche-ffh-hainich`, `geo-flaeche-spa-hainich`). Aufgabe: prüfen, ob die 15.000 ha das Natura-2000-Gebiet meinen; Kennzahl `wt-hainich-waldflaeche` entsprechend präzisieren.
- **Kyrill-Schadholz Thüringen.** 3 Mio. fm (Arenhövel 2017) gegenüber 2,5 Mio. fm (Waldschutzinfo 3/2022, dort als „2.500.00 fm“ verschrieben), in `ereignisse/ereignis-kyrill-2007.md`, `klima-schaeden/sturm-schneebruch.md` und Block waldtypen. Aufgabe: ThüringenForst-Geschäftsbericht 2007/2008 oder Landtagsdrucksachen 2007/2008 suchen.
- **Waldzustand Thüringen 2024.** `klima-schaeden/waldzustand.md` nennt 48 % deutliche Kronenverlichtung (Bundesbericht, Ländertabelle); ein ungeprüfter Suchtreffer nennt 36,6 %. Aufgabe: Thüringer Waldzustandsbericht 2024 lesen (siehe 1.2) und Abgrenzung klären.

### 2.2 Gleiche Kennzahl, verschiedenes Bezugsjahr oder doppelte Erfassung

- **Totholz und Starkbäume im Hainich-Dün (Schall et al. 2018).** Dieselben Werte (27,8 / 17,7 / 21,6 m³/ha; 4,5 / 17,9 / 20,2 Bäume/ha) stehen in `plenterwald-dauerwald.json` mit Bezugsjahr 2008 und in `totholz-struktur-arten.json` mit Bezugsjahr 2018. Aufgabe: Aufnahmejahr in der Studie nachlesen (Material und Methoden), eine Kennzahl behalten, die andere streichen oder als Verweis kennzeichnen.
- **Vorteil der Gamma-Vielfalt im Altersklassenwald.** `plenterwald-dauerwald.json` nennt 17,2 %, `totholz-struktur-arten.json` die Spanne 15–17 %; zusätzlich doppelte Multidiversitäts-Kennzahlen aus Schall et al. 2020. Vereinheitlichen.
- **Kahlschlagregeln Thüringen** (40 % des Ertragstafelvorrats, Entscheidungsfrist 1 Monat, Geltung 2 Jahre) stehen doppelt: in `waldbau.json` mit Quelle `thuerwaldg-2020`, in `recht-wald.json` mit `thuerwaldg-2026`. Nach der Prüfung in 1.1 nur eine Fassung behalten.
- **Kyrill-Kahlfläche 6.300 ha** und **Fichten-Zielstammzahl 1.000–1.600 je ha** stehen in `klima-schaeden.json` und `waldtypen-thueringen.json`. Eine Kennzahl behalten.

### 2.3 Fundstellen, die sich widersprechen könnten

- `alltag/betreuung-thueringenforst-fbg.md` ordnet den Zweck der Forstbetriebsgemeinschaften (Nachteile geringer Flächengröße ausgleichen) § 15 BWaldG zu; nach Wortlaut gehört er vermutlich zu § 16. Am Gesetzestext prüfen und Fundstelle im Eintrag und im Steckbrief `bwaldg-2021` korrigieren.
- `recht/laender/thueringen-betretungsrecht.md` stützt Pferdekennzeichen und Sperrradius auf die DVO von 1995 (siehe 1.1).

## 3. Fehlende Themen (Abgleich mit den Sollthemen)

- **Betriebsformen Niederwald und Mittelwald:** nur am Rand erwähnt (Ausnahme in § 24 ThürWaldG, Vorratsgrenze für Mittelwald bei Zingg 2012). Eigener Eintrag unter `waldbau/` mit Definition, Geschichte in Thüringen, heutiger Fläche (BWI), Förderung und Naturschutzwert; Quellen etwa LWF, FVA, NW-FVA, BfN.
- **Versicherungen** (Waldbesitzer-Haftpflicht, Waldbrand-, Sturmversicherung): fehlt ganz. Anbieterunabhängige Kostenspannen suchen (Verbraucherzentrale, Testbetriebsnetz-Kostenstellen, GDV-Statistik, Waldbesitzerverbände als Ergänzung). Ziel: `alltag/versicherungen.md`.
- **Weitere Einnahmen:** fehlen Einträge zu Jagdpacht-Erlösen (siehe 4.5), Windenergie-Pacht, Ökokonto/Ökopunkte in Thüringen, Vertragsnaturschutz im Wald, CO2-Projekten (Wald-Klimastandard), Bestattungswald, Brennholz-Selbstwerbung, Weihnachtsbäumen und Schmuckreisig, Wertholzsubmissionen. Ziel: Block oekonomie.
- **Waldtypen Thüringens:** es fehlen Schlucht- und Hangmischwälder (LRT 9180), Auenwälder (91E0, 91F0), Moorwälder (91D0) und Eichen-Trockenwälder. Artenlisten mit wissenschaftlichen Namen aus den TLWJF-Steckbriefen 2003 und den FFH-Managementplänen.
- **Schadfaktoren:** keine Einträge zu Kiefern- und Laubholz-Schadinsekten (Nonne, Kiefernspinner, Schwammspinner, Eichenprozessionsspinner), zu Mäusen und Spätfrost als Kulturrisiken. ThüringenForst-Waldschutzinfos und LWF/NW-FVA-Merkblätter auswerten.
- **Feuersalamander** (Totholz, Bachläufe, Thüringer Vorkommen) und **Urwaldrelikt-Käfer und Totholzpilze im Nationalpark Hainich** (Nachweislisten): nicht bearbeitet.
- **Rote-Liste-Status Thüringen** für Schwarzspecht, Mittelspecht, Schwarzstorch, Bechstein- und Mopsfledermaus, Wildkatze: nicht recherchiert; Thüringer Bestände ebenfalls.
- **Leitungsrechte** (Strom, Gas, Wasser: Breite der Schutzstreifen, Entschädigung im Wald), **Baulasten**, öffentliche Widmung von Wirtschaftswegen nach Thüringer Straßengesetz, Rechtsstellung von Rückegassen: nicht recherchiert (Block alltag).
- **Medien:** reine Audio-Podcasts außerhalb von YouTube (ARD Audiothek, Spotify, Apple), öffentlich-rechtliche Sendungen (BR „Unser Land“), Kanal „Freistaat Thüringen“: nicht systematisch gesucht.
- **Klimaprojektionen CMIP6/SSP** für Thüringen und RCP2.6/4.5 je Kreis: nicht gefunden (Block geodaten).

## 4. Offene Fragen nach Themenblock

### 4.1 Waldbau (Betriebsformen, Dauerwald)

- Thüringer Waldbau-Vorgaben fehlen (Dienstordnung Waldbau 2015, siehe 1.3); die Zahlen zu Zielstärken, Z-Bäumen und Überführung stammen aus Hessen, Bayern, Baden-Württemberg, Rheinland-Pfalz und der Schweiz. Bei ThüringenForst oder im Landtag (Anfragen zur Waldbaurichtlinie) nachfragen.
- Ertragstafel-Umtriebszeiten, BWI-Altersklassenverteilung Thüringen und Flächenanteil des Dauerwalds in Deutschland und Thüringen auswerten (BWI-Datenbank, siehe 1.2). Die Umtriebszeiten in `waldbau.json` sind LWF-Modellannahmen (35 Kennzahlen mit Status „schaetzung“, Präfixe `waldbau-umtriebszeit-*`, `waldbau-kulturkosten-*`, `waldbau-nutzungsmenge-*`, `waldbau-jahresbetrag-*`).
- Hessische Waldbaufibel, interne Widersprüche: Zielstärke Lärche 65 cm (Text) gegenüber 70 cm (Übersichtstabelle); Douglasie „70 cm (Stärkeklasse 4+)“; Abstand der Buchen-Z-Bäume 13–9 m (Tabelle) gegenüber etwa 12–14 m (Text S. 18). Bei HessenForst nachfragen oder eine neuere Auflage suchen.
- FVA-Versuch Bu 241: Zielstärke 65 cm (Informationsblatt) gegenüber 60 cm (Versuchsprogramm, B+). Bei der FVA klären.
- Hessenmöller et al. 2018: Abstract nennt Zielvorräte 296–388 m³/ha, Tab. 1 (S. 673) höchstens 377 m³/ha. Widerspruch steht in der Quelle; Autoren anschreiben oder Erratum suchen.
- Kosten für Femel- und Saumschlag sowie Mehraufwand der Überführung (Auszeichnen, Ernte) fehlen; ebenso Erfolgs- und Ausfallquoten von Naturverjüngung, Saat und Pflanzung und Saatmengen je Hektar.
- Kritik, Zieldurchmesserernte schade der genetischen Vielfalt (TAB-Bericht S. 73), an Primärstudien prüfen.
- QD-Strategie: Primärliteratur Wilhelm und Rieger lesen (siehe 1.3).

### 4.2 Plenterwald und Dauerwald (Daten)

- Fläche der Thüringer Buchenplenterwälder: 10.000 ha (Hessenmöller et al. 2018) gegenüber 5.000 ha (Schall nach Wäldchen et al. 2013). Alter der geregelten Plenterwirtschaft: rund 200 Jahre gegenüber 140 (Hainich) bzw. 250 Jahren (Dün). Quellen: Forsteinrichtung der Waldgenossenschaften, ThüringenForst, Wäldchen et al. 2013 im Original.
- Hessenmöller et al. 2018: Bezugszeitraum des Zuwachses der Genossenschaft Hainich (7,4 m³/ha/Jahr, im Text nur „2004“) klären.
- Drößler 2015 und 2025 widersprechen sich (Flächengrößen; Vorräte 2000 von 312/365 gegenüber 320/368 m³/ha; Lochhiebe seit 30 bzw. 50 Jahren; Höhenlage 430 bzw. 420 m; Eingriffsabstand 6–8 Jahre bzw. im Mittel 8 Jahre). AFZ-Druckfassung 2025 einsehen.
- Hümpfershausen (Rhön): frei zugänglichen Beleg für einen Buchenplenterwald suchen.
- Bayerischer Wald, Versuchsfläche Bodenmais 130: bisher nur eine Abbildungsunterschrift in LWF Wissen 76; Vorrats- und Zuwachsdaten suchen und die Angabe selbst prüfen.
- Betriebsrechnung (Deckungsbeitrag je ha) für Thüringer Buchenplenterwälder und eine begutachtete Vergleichsstudie zur Wirtschaftlichkeit auf gleichen Standorten fehlen.
- Erntekosten im Plenter- und Dauerwald: niedriger nach Hessenmöller (Testbetriebsnetz, 17 gegenüber 21 EUR/m³, Kennzahl `erntekosten-plenterwald-2014-th`), höher nach Knoke/Pausch 2005 und Zingg 2011. Primärquelle mit vergleichbarer Betriebsrechnung suchen.
- q-Wert bzw. Exponentialparameter der Gleichgewichtskurven für Schweizer und Schwarzwälder Flächen beziffern (bisher nur Abbildungen bei Lenk und Kenk).
- Rechtsgrundlage für die Bindung der Hainich-Genossenschaften an die Plenterwirtschaft: Natura-2000-Managementplan, ThürNPHG § 3 Abs. 2 („Naturwaldreservat“), Satzungen, ThürWaldG. Norm zitieren.
- Folgen der Dürrejahre ab 2018 für Buchen-Dauer- und Plenterwald recherchieren.
- Literatur: Knoke 2009 und Zingg et al. 2009 (siehe 1.2).

### 4.3 Rewilding und Referenzprojekte

- ThürNPHG aktuelle Fassung, Zonenverordnung 2009 und Flächenanteil der Schutzzone 1 im Hainich (siehe 1.1); Rechtsaussagen in `rewilding/nationalpark-hainich.md` danach prüfen.
- Nationalpark Hainich: Verhältnis des Projekts „Ganzjahresbeweidung“ (750 ha) zu § 13 Abs. 1 ThürNPHG (Beweidung reduzieren) und tatsächlich beweidete Fläche; Wildtiermanagement, Forschungsergebnisse (Totholz, Artenzahlen) und Kritik von Nachbarn.
- Hohe Schrecke: Waldfläche 6.500 ha (Pressemitteilung 2018) gegenüber 7.500 ha (nur Suchtreffer); ist der Kauf der rund 1.000 ha abgeschlossen (Jahresbericht 2025: PDF-S. 13 „vorbereitet“, PDF-S. 25 „Erwerb“ mit 22,05 Mio. Euro)? Unabhängige Quelle (BfN-Projektdatenbank Naturschutzgroßprojekte, Land) zu Fläche, Kosten und Ergebnissen suchen.
- NBS 2030: Bezugsjahr und Methode der Werte 0,6 % Wildnis und 3,1 % NWE (die 0,6 % stehen schon in der Wildnisfonds-Richtlinie 2019); Thüringer Stand bei Wildnis und NWE recherchieren.
- DBU Naturerbe: Fläche rund 70.000 ha (2022) gegenüber 63.058 ha (2026) klären; Artenvielfaltsstudie im Original lesen.
- Königsbrücker Heide: Prozessschutzanteil 80 % (SMUL 2023) gegenüber „mehr als 75 %“ (Sachsenforst 2026); gilt der Kasten mit 10.208 ha Wald für das NSG oder den Verwaltungsbereich mit Gohrischheide?
- Rechtsstatus großer Weidetiere: Gelten Heckrind und Wasserbüffel als „Rinder“ im Sinne der ViehVerkV und der Rinderkennzeichnung? Gilt die ViehVerkV für Wisente in Gehegen? Landesrecht (ThürWaldG zur Waldweide, ThürJG zu Gatterwild) und Tierseuchenrecht ergänzen.
- Wisent Rothaargebirge: Urteil OLG Hamm vom 15.07.2021, Volltext VG Arnsberg 8 K 4192/22, Rechtskraft, aktuelle Tierzahl.
- Oostvaardersplassen: Entscheidungen des Raad van State zur Obergrenze (u. a. 490 Rothirsche) und Bestände nach 2018.
- Wildnisfonds: aktuelles Jahresbudget (Bundeshaushalt 2026), Richtlinientext vom 24.06.2019 im Bundesanzeiger, durchschnittliche Kaufpreise je ha in geförderten Fällen.
- Amtliche Definitionen von „Naturwaldreservat“ und „Flächenstilllegung“ (Bund, Thüringen).
- Knepp: begutachtete Studien lesen (siehe 1.3); Tierbesatz je ha; Widerspruch 96 ha gegenüber 1,3 Mio. m² und bei Prozentwerten klären.
- Oderdelta und Rewilding-Europe-Gebiete: nur Verbandsangaben; unabhängige Quellen und Kritik suchen. Zentralapennin: Bärenbestand etwa 65 (2022) gegenüber 73–88 „aktuell“ auf derselben Seite; Parkverwaltung oder ISPRA prüfen. Rechtsform und Sitz von Rewilding Europe aus Impressum oder Handelsregister.
- Trägerschaft von Rewilding Oder Delta (Deutsche Umwelthilfe u. a.) und Fläche 450.000 ha nur aus der YouTube-Kanalbeschreibung; an der Website der Initiative prüfen (Eintrag `oder-delta.md` nennt über 470.000 ha einschließlich Haff).

### 4.4 Totholz, Habitatbäume, Arten

- Thüringer Habitatbaum- oder Alt- und Totholzkonzept von ThüringenForst suchen; bisher nur interne Anweisung 2024 zu Schadflächen („Hochstuppenerlass“, PEFC-Bericht S. 89) ohne Mengen.
- Totholz Thüringen: Zunahme 2012–2022 8,95 m³/ha (FFK) gegenüber 8,1 m³/ha ab 20,0 m³/ha (PEFC); Eichentotholz 1,1 (FFK-Text) gegenüber 1,2 m³/ha (Abbildung, PEFC). BWI-Originaltabellen abrufen (siehe 1.2).
- Hessische Naturschutzleitlinie: Bezieht sich die Totholz-Zeitreihe 12,3 / 25,5 / 39,4 m³/ha auf den Staatswald oder ganz Hessen? Gegen BWI-Länderergebnisse Hessen prüfen.
- Nolet et al. 2018 (CC BY): Volltext lesen, Klammerzahlen im Abstract (23 bzw. 16) klären.
- Larrieu et al. 2018 (Ecological Indicators 84, Mikrohabitat-Katalog): Green-OA-Fassung lesen; bisher nur über WSL-Taschenführer.
- Stellungnahme der Wissenschaftlichen Beiräte beim BMEL 2020 („Wege zu einem effizienten Waldnaturschutz“) zur Frage Menge gegen Vielfalt von Totholz lesen.
- Zersetzungsdauern von Buche, Eiche und Fichte in Jahren, Entstehungsraten von Mikrohabitaten und Dauer von Rindentaschen für die Simulation beziffern.
- Auerhuhn: Lage im Thüringer Schiefergebirge belegen; Bestände nach 2016; Angaben zu russischen Auswilderungen 1999–2003 prüfen.
- Wildkatze: siehe 2.1.
- Schwarzstorch Sachsen (Sachsenforst 2022, 40–60 Paare, Nahrungsflächen 3–6 km): Autorenschaft klären, dann Steckbrief.
- Bauhus et al. 2024, S. 14 (Wildverbiss) und Ergänzungen anderer Blöcke in den gemeinsamen Steckbriefen FFK und PEFC gegenlesen.

### 4.5 Wild und Jagd

- Mindestgröße von Eigenjagdbezirken und Mindestpachtzeit am Gesetzestext prüfen für Berlin (§§ 7, 13 LJagdG Bln; 9 oder 12 Jahre?), Hamburg, Rheinland-Pfalz (LJG 2010; ab 1.4.2027 LJG 2025), Saarland, Sachsen-Anhalt und Schleswig-Holstein (Kennzahlen `jagd-eigenjagd-mindestgroesse-be/-hh/-rp/-sl/-st/-sh`, `jagd-pacht-mindestdauer-be`, Status „offen“). Für Niedersachsen nur Neubekanntmachung 2022, für Sachsen-Anhalt und Schleswig-Holstein nur Einzelnormen 2011/2012 gelesen; Bayern, Brandenburg, Hessen, NRW, Sachsen über nicht amtliche Lesefassung. Regeln zur Unterbrechung des Flächenzusammenhangs (Wege, Gewässer) vergleichen.
- Thüringer Jagdzeiten: Wortlaut § 2 ThürJZVO nach der Änderung vom 12.07.2013 (GVBl. S. 205); wurde die 2026 angehörte Vierte Änderungsverordnung erlassen (Rehböcke/Schmalrehe ab 1.4. dauerhaft, Bachen ohne Schonzeit, Wolf, Goldschakal, Rabenkrähe ab 16.7.)? Gilt die ThürVSRVO über den 31.03.2027 hinaus?
- Forstliches Gutachten: Ergebnisse 2022 (Verbiss- und Schälprozente je Kreis und Baumart) und das Verfahren nach Streichung des dreijährlichen Gutachtens aus § 32 ThJG (gültig ab 13.01.2026).
- BWI-2022-Verbisstabelle je Baumart amtlich lesen; Verbisswert (etwa 25 %, Terminalknospe 20 %) stammt nur aus Bauhus et al. 2024, Bezugsgröße der 20 % unklar.
- Übliche Jagdpachtpreise je ha (Thüringen und Deutschland) aus amtlicher oder wissenschaftlicher Quelle; danach Kennzahl anlegen.
- Aktuelle Kosten für Zaun und Einzelschutz (bisher Preisstand 2012 Baden-Württemberg).
- Gemessene Wilddichten und Zuwachsraten für Reh-, Rot-, Dam-, Muffel- und Schwarzwild in Thüringen (bisher nur Rechengrößen der ThJGAVO).
- Jagdstrecken ab 2023/24 und Landesstrecken für Schwarz-, Dam- und Muffelwild; enthält die Rotwildstrecke in Drs. 7/7755 Fallwild? Die Rehwild-Summen sind eigene Berechnungen aus 2.856 von 2.902 Zeilen; ob Landesjagdbezirke in Anlage 1 der Drs. 7/8489 fehlen, ist nur erschlossen.
- Jagdmethoden (`wild-jagd/jagdmethoden.md`, Status „offen“): frei zugängliche Studien zu Aufwand je Stück, Wirksamkeit, Störung und Sicherheit von Ansitz, Pirsch und Bewegungsjagd suchen (z. B. FVA Wildtierinstitut, LWF, Universität Göttingen, Schweizer Studien).
- Wolf und Luchs: tatsächliche Zahl ausgewilderter Luchse seit 2024 im Thüringer Wald; Ergebnisse des Göttinger Schalenwildmonitorings; aktuelle Luchszahl; Thüringer Wolf-Managementplan nach § 22d Abs. 2 BJagdG (im Bericht des Bearbeiters stand § 22b, im Eintrag § 22d; am Gesetzestext bestätigen); frei zugängliche deutsche Studie zur Wirkung auf Verbiss.
- Überarbeitete Thüringer Einstandsgebietsverordnung (Rotwild), Stand seit 2023.
- Thüringer Verordnung über übliche Schutzvorrichtungen nach § 45 Abs. 5 ThJG (Ersatzausschluss bei Nicht-Hauptbaumarten).
- Dienstordnung Jagd der Landesforstanstalt (Stand 2013, Anlage zu Drs. 6/4860): noch gültig? Wie viel Landesjagdfläche ist verpachtet?

### 4.6 Klima, Baumarteneignung, Schäden, Großereignisse

- Waldzustandsbericht Thüringen 2023–2025 lesen (siehe 1.2); Thüringer Eichenwerte bisher nur als Zitat in der Waldschutzinfo.
- WZE 2025: Deutschland 33 % (Ländertabelle) gegenüber 35 % (Anhangtabelle); Buche 35 % (Ländertabelle) gegenüber 38 % (Textteil). Abgrenzung im Bericht oder beim Thünen-Institut klären.
- ThüringenForst-Geschäftsbericht 2019: Buchdrucker-Befall 2,3 (Vorwort) gegenüber 2,1 Mio. fm (Schlaglichter); Altbuchensterben rund 1,0 gegenüber 1,1 Mio. fm.
- Befallsmeldungen der Forstämter und amtliche Schadholzstatistik lassen sich nicht direkt verrechnen (2024: 3,5 Mio. Fm Befall gegen 4,27 Mio. m³ Insektenholz); Erhebungslogik beschreiben.
- Thüringer Schadholz nach Ursache 2018 und 2019 aus der TLS-Datenbank abfragen (Tabelle NT000542 beginnt 2020; 2018 bisher aus Differenzangabe errechnet, Kennzahl `schadholz-gesamt-2018-th`).
- Friederike: bundesweite Schadholzmenge; Vivian/Wiebke und Lothar: Windgeschwindigkeiten, regionale Schwerpunkte, Holzpreise in Zahlen.
- Holzpreisfolgen der Ereignisse mit den vorhandenen Steckbriefen `destatis-2026-erzeugerpreise-holz`, `bmleh-2026-holzmarktbericht-2025` und `lzw-st-*-holzpreisstatistik` ergänzen; Fichtenpreisreihe 2018–2024 für Thüringen suchen.
- Schnee- und Duftbruch in Thüringen nach 1990: Zeitreihe fehlt.
- Rußrindenkrankheit, Buchen- und Eschen-Schadholz in Thüringen: Mengen und Flächen fehlen (Ahornwerte stammen aus Bayern).
- Artbewertungen (Klimahüllen, Anbaurisiko) gelten für Bayern; Thüringen-spezifische Bewertungen für Elsbeere, Linde, Roteiche fehlen.
- Douglasie und Roteiche: Stehen sie auf der Unionsliste nach VO (EU) 1143/2014 oder in einer Rechtsverordnung nach § 54 Abs. 4 BNatSchG? BNatSchG § 40 am aktuellen Gesetzestext statt in der Bundestagsdokumentation 2018 prüfen.
- Waldbrand Brandenburg 2018/2022: Landesbericht 2018 und Primärquellen zu Einzelbränden; Falkenberg 2022: 422 ha Wald (Landesbericht) gegenüber 1.050 ha in Brandenburg (sächsischer Kommissionsbericht); Brandzahl 2022: 521, 507 „ohne Bundesland“ und 523 (BLE) – Abgrenzung klären.
- Waldbrand Sächsische Schweiz 2022: tschechische Primärquellen und Brandursache prüfen.
- Thonfeld 2022: Pixelzählung 501.361 ha gegenüber Stichprobenschätzung 643.735 ± 120.726 ha; im Eintrag beide nennen (Status bleibt „umstritten“).
- Buchdrucker-Gradtagsumme (1.114) ist aus PHENIPS („557 = 50 %“) errechnet; Modell nicht für Thüringen kalibriert. Thüringer Phänologiedaten (Pheromonfallen) suchen.

### 4.7 Ökonomie (Zuwachs, Preise, Kosten, Förderung, Vermarktung)

- Thüringer Holzpreisreihe (Verkaufspreise ThüringenForst, Submissionsergebnisse) suchen; Euro-Preise stammen nur aus Sachsen-Anhalt (Umsatzsteuer und Lieferbedingung dort klären).
- Klimabedingte Zuwachskorrekturfaktoren für Thüringen fehlen (NW-FVA nur HE, NI, ST, SH; Kennzahl `zuwachskorrektur-klima-buche-spanne-nwfva` als Übertragung „schaetzung“). Welche Ertragstafeln verwendet Thüringen amtlich (z. B. für den Ertragstafelvorrat nach § 24 ThürWaldG)?
- Holzernte- und Kulturkosten für Thüringen fehlen; FVA-Werte (Studien 2004–2023, Preisbereinigung unklar, Kostenspalte aus PDF-Layout gelesen), LWF-Werte (Preisstand 2011), Kulturkosten (bayerische Modellwerte um 2020). Eintrag `oekonomie/holzernte-und-kulturkosten.md` (Status „schaetzung“) erst nach aktuellen Kostensätzen anheben.
- Testbetriebsnetz: nur Betriebe ab 200 ha, Stichprobe bei etwa 35 % des Solls; Reinerträge im Kleinprivatwald und eine Thüringer Auswertung fehlen.
- Förderung: Landesprogramm Extremwetter, Richtlinie Waldumweltmaßnahmen 2024, Hinweisschreiben 05.02.2026 (siehe 1.2); Stand von „KWM Plus“; Änderungen der Fördersätze für Anträge ab 1.10.2026; Nachfolge für FRL Thüringen A 2.4 (bodenschonende Holzernte mit Seilkran oder Pferd, befristet bis 31.12.2026). Ob die 10,40/5,60 €/fm nur für das Pferd gelten, ist eine Auslegung aus Nr. V.2: beim Ministerium oder bei ThüringenForst nachfragen.
- Betreuungsentgelte von ThüringenForst für Privatwald (außer 5. DVO) und heutige Organisation der Holzvermarktung in Thüringen nach dem Kartellverfahren.
- Kosten einer PEFC-, FSC- oder Naturland-Teilnahme und zertifizierte Flächen in Thüringen (Länderkarte im PEFC-Bericht nur als Bild).
- Windenergie im Wald: Pachthöhen, Stand der Thüringer Regionalpläne, Evaluierungsbericht zu § 10 ThürWaldG (fällig 31.12.2026, § 67).
- Zuwachs in Thüringen nach Eigentumsart, Altersklasse, für Douglasie und Tanne; Fehlerrahmen der BWI-Werte.
- Abweichungen im Eintrag `zuwachs-und-nutzung-bwi4.md` belassen und beobachten: bundesweiter Zuwachs 9,4 (Text) gegenüber 9,23 m³/ha/a (Abbildung, andere Flächenbasis); Ursachen des Zuwachsrückgangs laut Thüringer Handout (Klimawandel) gegenüber Bundesbroschüre (zusätzlich Fichtenausfall, Alterung).
- Steckbrief `tls-2025-pm-holzeinschlag-2024` (82 % Schadholz 2024) an der Quelle prüfen.
- FNR-Meldung zu KWM: Pressemitteilung der Ministerien selbst lesen.
- Eintrag `oekonomie/holzvermarktung-zertifizierung-windenergie.md` (Status „offen“): Belege zu Vermarktungswegen im Thüringer Kleinprivatwald und zu Windpachten ergänzen, dann Status prüfen.

### 4.8 Waldkauf, Nebenkosten, Steuern

- § 17 ThürWaldG: Ist die Verordnung nach Abs. 3 Satz 13 erlassen? Übt die Landgesellschaft das forststrukturelle Vorkaufsrecht wieder aus (letzter Beleg Notarkammer, Stand 8.4.2025)? Betreffen die Änderungsgesetze vom 6.2.2024 und 30.12.2025 § 17? Kennzahlen `kauf-thuerwaldg-vorkauf-mindestflaeche` und `-verwendungsfrist` (umstritten).
- Verbleib des Entwurfs zum Thüringer Agrar- und Forstflächenstrukturgesetz (Drs. 7/9113) und Stand des Ersten Thüringer Entlastungsgesetzes (Drs. 8/2487, 8/3762) in der Parlamentsdokumentation prüfen.
- Freigrenzen nach GrdstVG aller Länder an den aktuellen Landesgesetzen prüfen (bisher DNotI-Übersicht Stand 2019; 15 Kennzahlen `kauf-freigrenze-grdstvg-*` mit Status „schaetzung“); Thüringen 0,25 ha nur bis Ende 2023 bestätigt.
- Grunderwerbsteuersätze aller Länder 2026 aus amtlicher Quelle (Finanzministerien der Länder); bisher nur Spanne 3,5–6,5 % aus einer Kleinen Anfrage; Thüringer Änderung nach Juli 2026?
- Neuere Thüringer Waldpreise: Immobilienmarktberichte 2021–2026 des Gutachterausschusses, BORIS-TH. Die Thüringer Reihe endet 2019.
- Immobilienmarktbericht Deutschland 2025: Abb. 4-222 (3,2 Tsd. ha) gegenüber Zeitreihe (31.850 ha); Landes- gegenüber Bundesbericht Thüringen 2019 (870 zu 890 Fälle, 2.177 zu 2.910 ha). AK OGA: Datenabdeckung Thüringen 100 % in Abb. 4-269 prüfen.
- BVVG-Broschüre: Waldverkauf 2025 225 ha gegenüber 220 ha; Seitenzählung der Spread-PDF (S. 8 und 13).
- Nicht recherchiert: SVLFG-Beitrag für Kleinwald im Detail (siehe 4.10), Thüringer Grundsteuer A (Modell, Hebesätze), Wasser- und Bodenverbände in Thüringen, Stiftung als Waldeigentümerin, Erbengemeinschaft nach §§ 2032 ff. BGB, Altlastenauskunft, übliche Maklerprovision, Anteil der Angebotswege am Markt (Eintrag `kauf/angebotswege.md`, Status „offen“).
- Thüringer Privatwald mit ungeklärten Eigentumsverhältnissen (Fachpressemeldung 40.000 ha; Landesregierung hat laut Block alltag keine Daten); Drs. 7/8940 lesen.
- Waldbewertung: WaldwertR 2000 Sachsen nennt DM-Werte; prüfen, ob Alterswertfaktoren und 4-%-Zins heute noch angewandt werden; Bundesrichtlinie (WaldR 91 bzw. Nachfolger) lesen; Bewertung von Kalamitätsflächen und aktuelle Marktanpassungsfaktoren.

### 4.9 Waldrecht Bund und Thüringen, Naturschutz-, Wasser-, Haftungsrecht

- ThürWaldG und DVOs: siehe 1.1. Redaktionelle Fehlverweise sind beschrieben, nicht ausgelegt: § 19 Nr. 3 (verweist auf § 24 Abs. 3 statt Abs. 4), § 24 Abs. 3 (auf Abs. 1 statt Abs. 2), § 66 Abs. 1 Nr. 3/4 (Satzzählung von § 10 vor 2024).
- § 24 Abs. 5 Satz 4 spricht von einer „Berechnung der Fläche“ bei Kahlschlägen; gibt es einen Erlass oder eine Verwaltungsvorschrift mit Hektaruntergrenze? Kennzahl `recht-wald-kahlschlag-flaechengrenze-th` hat den Wert 0 und bedeutet „keine Schwelle im Gesetz“; die Simulation muss das so lesen.
- Evaluierungsbericht nach § 67 ThürWaldG (Frist 31.12.2026); Feststellung einer Forstschutzsituation „größeren Umfangs“ 2026.
- Thüringer Naturschutzgesetz §§ 15, 28, 31 im Wortlaut lesen (bisher Sekundärquellen und Entwurf).
- ThürWG: Kriterien für „wasserrechtlich untergeordnete Bedeutung“ von Gräben.
- Biber: Sind Dämme rechtlich Fortpflanzungs- oder Ruhestätten? Wasserrechtliche Behandlung tierisch errichteter Dämme; Thüringer Ausnahmeverordnung oder Förderrichtlinie Biber (2024 in Aufstellung).
- BWaldG-Novelle: Referentenentwürfe 2023/2024 lesen; amtlicher Beleg zum Stand in der 21. Wahlperiode (bisher NABU, DStGB, Lobbyregister, Koalitionsvertrag); Detailseite zum Regelungsvorhaben RV0016079 im Lobbyregister öffnen.
- Rechtsprechung auswerten: wann gewöhnliche Forstwirtschaft im FFH-Gebiet ein „Projekt“ nach § 34 BNatSchG ist; Reichweite der Privilegierung nach § 44 Abs. 4 BNatSchG; Haftung für Erholungseinrichtungen (Bänke, Hütten, Trails) nach BGH 2012.
- Überschneidungen abgleichen: `recht/laender/thueringen-vorkaufsrecht.md` mit `kauf/vorkaufsrechte.md` (bereits abgeglichen), `recht/laender/thueringen-betretungsrecht.md` mit `alltag/betretungsrecht-haftung.md`, `recht/laender/thueringen-waldgesetz-ueberblick.md` mit `alltag/betreuung-thueringenforst-fbg.md`.

### 4.10 Alltag (Wegerechte, Grenzen, Betreten, Versicherungen, Holzdiebstahl)

- ThürVwKostOVerm: Wortlaut der Änderungsverordnung vom 8.4.2024 (GVBl. S. 77) finden; die ab 26.04.2024 geltenden Gebühren für Grenzwiederherstellung (Staffel C, Nr. 9.1.1, 10.2.1, 10.5, 11.1.2, 12.4) prüfen. Die 17 Kennzahlen `alltag-vermessung-*`, `alltag-abmarkung-je-punkt`, `alltag-grenzanzeige-anteil`, `alltag-kataster-uebernahme-anteil`, `alltag-grenzfeststellungsvertrag` stehen bis dahin auf „offen“.
- Höhe von Notwegrenten nach § 917 BGB und Rechtsprechung, ob ein Notweg auch für die seltene Holzabfuhr verlangt werden kann.
- Versicherungen: siehe 3.
- Waldbesitzerverband Thüringen, Zahl der FBG in Thüringen und deren Mitgliedsbeiträge.
- Mountainbike-Trails, Geocaching, Reiter: Rechtsprechung zu § 6 ThürWaldG; gibt es Verwaltungsvorschriften zu „geeigneten, festen Wegen“?
- Müll im Wald: ThürAGKrWG lesen (siehe 1.1); Thüringer Behördenauskunft, nach der Eigentümer wilden Müll selbst beseitigen müssen, an der Quelle prüfen (Eintrag `alltag/muell-im-wald.md`, „umstritten“).
- Holzdiebstahl: Thüringer Zahlen; Sachsen-Anhalt (Polizei: rund 230.000 € 2022, 200.000 € 2023; Wirtschaftsministerium: rund 200 Fm je Jahr im Landeswald) in lesbarer Primärquelle bestätigen; Originalveröffentlichung der AGDW 2022 (bisher nur dpa-Wiedergabe, Kennzahl `alltag-holzdiebstahl-verlustquote-agdw` umstritten); GPS-Tracker-Hersteller „Mercer“ und Fall BaySF Bad Brückenau belegen oder streichen.
- Wildkameras: Position des Thüringer Landesbeauftragten für den Datenschutz; Rechtsprechung nach DS-GVO zu Diebstahlschutzkameras; Anwendbarkeit von § 4 BDSG neben der DS-GVO für Private.
- SVLFG: zwei Angaben zur Senkung durch Bundesmittel (19,15 % und „bis zu 19,5 %“, Kennzahl `alltag-svlfg-bundesmittel-quote-2025`); Beitragsformel für Betriebe über 100 ha; Beitragsgutachten 2026; enthalten die Unfallzahlen Forst 2024 (5.188) Wegeunfälle?
- Arbeitssicherheit: Unfallrate je Arbeitsstunde oder Hektar, Thüringer Unfallzahlen, SVLFG-Unfallstatistik nach Ernteverfahren, anbieterunabhängige Kosten für Motorsägenkurs und Schutzausrüstung.
- Kleinprivatwald: Flurbereinigungsverfahren mit Wald in Thüringen; freiwilliger Landtausch (§§ 103a ff. FlurbG) lesen.

### 4.11 Waldtypen Thüringens

- Temperatur-, Niederschlags- und Höhengrenzen der Thüringer Klimastufen und Klimabereiche sowie Kürzel (siehe 1.3, FFK Gotha); Legende der Standortskarte (W_STUFE, Mesoklima, Standortseinheit) und Bedeutung der Klartextklassen ärmere/mittlere/reichere (ThüringenForst-Kartieranleitung).
- Flächen und Landes-Erhaltungszustände der Wald-LRT in Thüringen (außer 9410 = 479 ha); welche drei LRT sich 2013–2018 verschlechtert haben (PEFC-Bericht S. 70 nur als Bild). FFH-Bericht 2025 direkt beim BfN (LRT 9410 fehlt in der hessischen Vergleichstabelle).
- Flächenanteile der PNV-Einheiten (Bushart & Suck 2008, siehe 1.3); Einordnung Bergmischwald/Fichte im Thüringer Wald (PNV-Karte: Buchenwald; TF-Tabellenwerk 2041–2070: Beerstrauch-Fichten-Tannenwald) bleibt offen. NABU-Urwaldstudie lesbar beschaffen.
- Fichten- und Kiefernforsten: Bodenvegetation, Moose, Pilze und Fauna mit wissenschaftlichem Namen aus einer Thüringer Fachquelle (Eintrag `waldtypen/kiefernforst-buntsandstein.md`, Status „offen“).
- Pilzarten mit wissenschaftlichem Namen für alle Waldtypen (Hainich-Seiten nennen nur deutsche Namen).
- Niederschlag Hainich: 600–800 mm (Nationalpark) gegenüber 590–700 mm (Universität Göttingen), jeweils ohne Bezugszeitraum; DWD-Stationen 1991–2020 als Referenz nutzen.
- Thüringer Langzeitdaten zur Sukzession auf ungeräumten Borkenkäferflächen ab 2018; Anteile von Aspe und Salweide.
- Vorrat je Baumart nach BWI 2022 für Thüringen (Fichtenvorrat 384 Vfm/ha stammt aus der BWI 3).
- Auflösung der Baumartenkürzel im TLWJF-Steckbrief 9150 (EIB, EL, SP usw.) ist eigene Lesart; an einer Kürzelliste von ThüringenForst prüfen.
- Schwarzspecht-Schwellen für Kiefer (BHD über 40 cm, 80–90 Jahre): Seitenangabe S. 2–3 in `kiefernforst-buntsandstein.md` prüfen.

### 4.12 Ernte- und Arbeitsverfahren

- Thüringer Feinerschließungsrichtlinie (ThüringenForst) mit Gassenabständen und Merkblatt „Grundsätze der Walderschließung“, auf das die Förderrichtlinie verweist.
- Aktuelle Kostensätze (nach 2020) für Harvester, Seilschlepper, Seilkran, Traktionshilfswinde, Zaunbau, Pflanzung und Jungbestandspflege in Thüringen (verfügbar: Preisstand 1999–2016 oder Förderpauschalen). Eintrag `verfahren/zaun-und-einzelschutz.md` (Status „schaetzung“) danach neu bewerten.
- Primärstudie zu Bestandesschäden je Hieb nach Verfahren (Harvester, motormanuell, Seilkran); bisher nur kumulierte Inventurwerte Baden-Württemberg (19 % bzw. 13 %).
- FVA-Bewertungsmatrix: Spaltenzuordnung (Investition, Personalkostenanteil, Produktivität, „Anteil befahrener Fläche“ beim Seilkran) ist aus dem Text erschlossen; Referenzstudien (Bornschein 2008, Forbrig 2004, Sauter 2012/2016, FVA 2021) lesen; Maschinen der „Standardarbeitsverfahren“ klären.
- Pferdekosten: Brieger 2021 (62 €/Fm) gegenüber Runkel 2022 (36 €/Efm); Schadprozent Pferd 0,4 % gegenüber 5,6 % (Wirth 2007, siehe 1.3).
- Regenerationsdauer befahrener Böden in Jahren belegen (bisher „Jahre bis Jahrzehnte“ bzw. „Jahrzehnte bis Jahrhunderte“).
- Anwuchserfolg von Pflanzungen für Eiche, Tanne, Douglasie und in Trockenjahren; Pflanzzeiten.
- Wegebaukosten: 17,50–35 €/lfm (Kalkulationshilfe 2016) gegenüber 60–100 €/lfm (2022); Zeitbezug der Pflegekosten bei Helbig 2022.
- Birkenästung (Gregory 2013): Zeiten von Lehrlingen; Werte für Fachkräfte und Quellen der Vergleichswerte für Kirsche, Erle, Eiche.
- LWF-Merkblatt 13 (Kostengrafiken Hangverfahren) als Zahlen auswerten; LWF-Merkblatt 41 (Forstwege) und SMUL-Merkblatt bodenschonende Holzrückung (2023) vollständig lesen.
- Seitenzuordnung LWF Wissen 36 (Seilkranbringung S. 43, Drittel/Zwei-Drittel-Verhältnis S. 26) Zeile für Zeile prüfen.

### 4.13 Geodaten, reale Gegenden, Klimaprojektionen

- DGM1 (Kennzahl `geo-aufloesung-dgm1`, „schaetzung“): Rasterweite und Zeiträume nur aus der SAGA-Dokumentation; amtliche Downloadseite lesen (siehe 1.2).
- Datum des Lizenzwechsels von dl-de/by-2-0 zu CC BY 4.0 (14.09.2026) nur aus einem OSM-Forumsfaden; amtliche Ankündigung lesen. Betrifft `geodaten/hoehenmodelle-dgm-dom-thueringen.md` und `geodaten/orthophotos-dop-thueringen.md`.
- Naturräumliche Gliederung: Lizenz („Urheberrecht“ im Metadatum, aber Open-Data-Bereich) beim TLUBN klären.
- Waldschadflächen 150.139 ha: Überlappungen prüfen, mit amtlicher Statistik vergleichen (siehe 2.1).
- Gipfelhöhen (Großer Beerberg, Schneekopf, Fahner Höhe) amtlich aus dem DGM belegen.
- Tatsächliche Baumartenzusammensetzung je Szenarioraum: Thünen-Baumartenkarte (auf Anfrage), DLR-Baumartenkarte 2022 lesen.
- FFH-Stichproben (Standortskarte, GÜK200) hängen vom Startpunkt des 300-m-Rasters ab; für kleine Räume (Saaletal Hohenwarte–Saalfeld) echte Flächenverschneidung rechnen. NSG-, LSG- und Biosphärenreservatsflächen amtlich lesen statt näherungsweise berechnen.
- ReKIS-Kreissteckbriefe: Beobachtungswerte 1961–1990 in allen Kreisen gleich (unplausibel); Titelzahl „+2,7 °C bis 2050“ widerspricht Tabellenwerten (+1,8 bis +1,9 °C), Kennzahl `geo-proj-th-titelseite-2050-widerspruch`. Beim TLUBN nachfragen.
- Klimareport Mitteldeutschland: Trockenperioden S. 4 gegenüber S. 27.
- Indikator „Trockentage“ fehlt (Näherung über weniger Regentage); DWD-Raster 1991–2020: Beschreibung (Auflösung, Version) lesen.
- Lebensraumtypen-Karte (Natura 2000, 1:5.000) und BÜK200 Thüringen als Download suchen; Sentinel-Daten im Copernicus Data Space (Format, Bezug).

### 4.14 Medienübersicht

- YouTube-Nutzungsbedingungen (Fassung ab 5.1.2022, Punkte 1 und 3) untersagen automatisierten Zugriff. Künftige Aktualisierungen nur von Hand oder über die offizielle YouTube Data API mit eigenem Schlüssel. Kanal- und Videozahlen wurden nur bei 7 von 29 Kanälen erneut abgelesen; übrige Kanalzahlen, Videolängen, Aufrufzahlen und Untertitel von Hand nachprüfen. Untertitel sind nur bei 7 Videos geprüft.
- Inhalte der ausgewählten Videos sind nicht angesehen; Auswahl beruht auf Titel, Länge, Vortragenden, Betreiber. Für empfohlene Videos Inhalt prüfen.
- Originaltitel englischer Kanäle erfassen (YouTube zeigte teils automatische Übersetzung).
- Prüfen, ob ANW, Thüringer Waldbesitzerverband und FFK Gotha Videos anbieten (bisher nur Textsuche im Seitenquelltext).
- Gegenposition zu Ibisch („Holznutzung ist kein Klimaschutz“) und zum Lübecker Modell belegen (WBW-Gutachten 2021, siehe 1.2).
- Fachlicher Hintergrund und Finanzierung des Betreibers von Leave Curious; Quellenapparat von Forst erklärt (Website nicht erreichbar).
- Fähser: „bis 2009 Leiter“ und „Pensionierung 2010“ nebeneinander in der Quelle; Laufzeit der Forschungsprofessur Ibisch („2009–2027“).
- Petercord (Landwirtschaftsministerium NRW) und ÖJV-NRW-Tagung am 29.10.2024 nur aus dem Videokanal; schriftlich belegen.
- Steckbriefe `rewilding-europe-2026-prinzipien` und `knepp-2026-website` aus Sicht des Medieneintrags gegenlesen.

## 5. Einträge mit Status „offen“ oder „schaetzung“

| Eintrag | Status | Was fehlt für einen höheren Status |
|---|---|---|
| `kauf/angebotswege.md` | offen | Marktanteile der Angebotswege (Makler, Versteigerung, BVVG, Landgesellschaft, Kommunen, privat), z. B. aus Gutachterausschüssen oder Notarstatistik |
| `oekologie/medien-uebersicht.md` | offen | Bleibt Wegweiser; Videoaussagen gelten nach README Grundsatz 3 als Praxismeinung |
| `oekonomie/holzvermarktung-zertifizierung-windenergie.md` | offen | Vermarktungsorganisation in Thüringen, Zertifizierungskosten, Windpachten (siehe 4.7) |
| `waldtypen/kiefernforst-buntsandstein.md` | offen | Thüringer Fachquelle zu Vegetation und Fauna (siehe 4.11) |
| `wild-jagd/jagdmethoden.md` | offen | Vergleichsstudien zu Aufwand, Wirkung, Störung, Sicherheit (siehe 4.5) |
| `oekonomie/holzernte-und-kulturkosten.md` | schaetzung | Aktuelle, möglichst Thüringer Kostensätze (siehe 4.7, 4.12) |
| `verfahren/zaun-und-einzelschutz.md` | schaetzung | Kostenstudie nach 2020 (siehe 4.5, 4.12) |
| `rewilding/oder-delta.md` | schaetzung | Unabhängige Quelle neben Rewilding Europe (siehe 4.3) |
| `rewilding/rewilding-europe-gebiete.md` | schaetzung | Unabhängige Quellen je Gebiet (siehe 4.3) |

Kennzahlen mit Status „offen“: 17 in `alltag.json` (Vermessungsgebühren, siehe 4.10), 7 in `wild-jagd.json` (Eigenjagd-Mindestgrößen und Pachtdauer, siehe 4.5). Größere Gruppen mit Status „schaetzung“: 35 LWF-Modellwerte in `waldbau.json`, 15 Freigrenzen und 4 Gebühren- bzw. Satzangaben in `kauf.json`, 11 Verbandsangaben in `rewilding.json`.

## 6. Aussagen, die nur auf Quellen mittlerer oder niedriger Verlässlichkeit ruhen

- **Gesamtes Thüringer Waldrecht** (`recht/laender/*`, Teile von `kauf/`, `alltag/`, `waldbau/`, `verfahren/`, `klima-schaeden/`): beide ThürWaldG-Steckbriefe haben nur Verlässlichkeit „mittel“, weil der Text aus einer nicht amtlichen Konsolidierung stammt (siehe 1.1).
- `rewilding/dbu-naturerbe.md`, `rewilding/hohe-schrecke.md`, `rewilding/oder-delta.md`: ausschließlich Angaben der Träger bzw. von Verbänden. Unabhängige Quellen (BfN-Projektdatenbank, Landesumweltämter, Evaluationsberichte) suchen.
- `rewilding/knepp-estate.md`, `rewilding/rewilding-europe-gebiete.md`: Sachangaben nur aus Selbstdarstellungen; Perino et al. 2019 stützt nur den Begriff.
- `oekologie/wildkatze.md`: Bestandszahl nur von der Nationalpark-Website ohne Methode (siehe 2.1); Monitoringbericht suchen.
- `verfahren/rueckepferd.md` und `verfahren/kombinierte-verfahren-zufaellen-koenigsbronn.md`: Kostenwerte aus FVA-Bewertungsmatrix (Bericht, mittel), Runkel 2022 (Fachpresse) und Brieger 2021; begutachtete Zeitstudien suchen.
- `verfahren/zaun-und-einzelschutz.md`, `wild-jagd/wildeinfluss-verjuengung.md`: Schutzkosten nur aus Göckel 2012 (Fachartikel, Verlässlichkeit mittel, Preisstand 2012).
- `ereignisse/ereignis-friederike-2018.md`: Teile stützen sich auf Geschäftsberichte von ThüringenForst (mittel); mit DWD-Ereignisbericht und amtlicher Statistik abgleichen.
- `geodaten/hoehenmodelle-dgm-dom-thueringen.md`, `geodaten/orthophotos-dop-thueringen.md`: DGM1-Rasterweite und Lizenzwechseldatum nur aus SAGA-Dokumentation und OSM-Forum (niedrig).
- `oekonomie/holzsortierung-rvr.md`: Die RVR ist eine Verbandsvereinbarung (mittel), aber selbst der maßgebliche Standard; Euro-Beispiele aus der LZW-Statistik Sachsen-Anhalt (mittel). Kein Handlungsbedarf außer Thüringer Preisen (siehe 4.7).
- `oekologie/medien-uebersicht.md`: überwiegend Videos (niedrig) und Kanalseiten; bleibt Wegweiser.
