# Nachrecherche

Diese Liste sammelt nach der zweiten Recherche-Runde (Stand 2026-12-19) alle offenen Fragen, unbelegten Aussagen, Widersprüche und Themenlücken der Wissensbasis, gegliedert nach Themenblock; jede Zeile sagt, was zu tun ist und wohin das Ergebnis gehört.

Abkürzungen: „Eintrag“ meint eine Datei unter `wissen/`, „Steckbrief“ eine Datei unter `quellen/`, „Kennzahl“ eine `id` in `wissen/zahlen/*.json`. Erledigtes wird gestrichen (~~so~~) und im betroffenen Eintrag vermerkt; die in Runde 2 erledigten Punkte aus Runde 1 stehen gesammelt in Abschnitt 0. Wie die Widersprüche aus Runde 1 aufgelöst wurden, beschreibt `widersprueche-aufgeloest.md`.

## 0. In Runde 2 erledigt (gestrichen)

- ~~ThürWaldG amtlich prüfen, Zitate vereinheitlichen, 1. DVO 2024 statt 1995~~ – Steckbriefe `thuerwaldg-2026-amtlich`, `thuer-1-dvo-waldg-2024`; Abschnitt 6 „gesamtes Thüringer Waldrecht nur Verlässlichkeit mittel“ damit ebenfalls erledigt.
- ~~ThürNatG §§ 15, 18, 20–22, 31, 36; ThürWG §§ 1, 26, 28, 29; ThürVermGeoG §§ 10, 13, 14, 25, 33; 5. DVO; WaldEAbgV; ThürNPHG § 2; ThürNRG §§ 44, 49, 51~~ – am amtlichen Portal gelesen (Block recht-thueringen-amtlich).
- ~~Widersprüche Nationalparkfläche Hainich, Schadfläche Thüringen nach 2018, Schall-et-al.-Dubletten, Gamma-Diversität, Kyrill-Kahlfläche-Dublette, Erntekosten Plenterwald, Pferdekosten, FBG-Paragraf~~ – aufgelöst in `widersprueche-aufgeloest.md` (Abschnitte 1, 5, 6, 8, 10, 13).
- ~~Fehlende Themen: Nieder- und Mittelwald, Versicherungen, Windenergie, Ökokonto, Vertragsnaturschutz, CO2-Projekte, Bestattungswald, Brennholz-Selbstwerbung, Wildbret, Jagdpacht-Erlöse, Schlucht-, Auen-, Moor- und Eichen-Trockenwälder, Kiefern- und Eichenschädlinge, Mäuse, Spätfrost, Schneebruch, Pflanzenschutzrecht, Feuersalamander, Hainich-Käfer und -Pilze, Leitungsrechte, Baulasten, Widmung von Wirtschaftswegen, CMIP6/SSP, Waldrecht aller 16 Länder~~ – Einträge angelegt (Status teils „offen“, siehe Abschnitt 5).
- ~~Möller (1922): Der Dauerwaldgedanke~~ – Steckbrief `moeller-1922-dauerwaldgedanke` (gelesen im Springer-Neudruck 1935).
- ~~Zahl der FBG in Thüringen~~ – Zeitreihe 2018–2024 in `alltag/betreuung-thueringenforst-fbg.md`.
- ~~Eigenjagd-Mindestgrößen Berlin, Brandenburg, Hamburg, Hessen, Bayern, Baden-Württemberg, Niedersachsen, NRW, Rheinland-Pfalz, Sachsen, Sachsen-Anhalt, Schleswig-Holstein~~ – in `wild-jagd/eigenjagdbezirk-mindestgroessen.md` bestätigt (Brandenburg amtlich bei BRAVORS; Niedersachsen in den Länderblöcken; Vorbehalte zu Portalausfällen siehe 1.1).
- ~~Thüringer Waldbauvorgaben ganz unbekannt~~ – teilweise: Anlage 6 der DO Waldbau ausgewertet (`oekonomie/waldbauvorgaben-thueringenforst.md`); Rest siehe 4.1. Nachtrag 19.12.2026: Hauptteil und Anlagen 7–9 der DO über das Internet Archive gefunden und ausgewertet (Steckbrief `thueringenforst-2015-dienstordnung-waldbau`, Kennzahlen `zahlen/waldbauvorgaben-thueringen.json`).
- ~~Thüringer Holzerlöse und Kostensätze ganz unbekannt~~ – teilweise: Staatswald-Mittelwerte 2014–2024 (`oekonomie/holzpreise-thueringen.md`, `oekonomie/kostensaetze-thueringen.md`); Rest siehe 4.7.
- ~~Ordner `wissen/arten/` leer~~ – enthält jetzt drei Einträge (Verlagerung der Artenporträts siehe 1.4).
- ~~Freigrenze Niedersachsen im Kauf-Eintrag (1 ha nach DNotI 2019)~~ – bei der Vollständigkeitsprüfung am 19.12.2026 korrigiert: `kauf/grundstueckverkehr-genehmigung.md` nennt jetzt unter 0,5 ha seit 01.09.2022 [ngrdstlwg-2022, § 1 Abs. 1]; Kennzahl `kauf-freigrenze-grdstvg-ni` trägt `verweis` auf `rlnord-ni-freigrenze-grdstvg`.

## 1. Blockübergreifende Aufgaben

### 1.1 Amtliche Rechtstexte und Portalausfälle

Am 19.12.2026 waren landesrecht.thueringen.de (zeitweise), gesetze-im-internet.de und alle juris-Landesportale (landesrecht-bw.de, rv.hessenrecht.hessen.de, landesrecht.sachsen-anhalt.de, gesetze-rechtsprechung.sh.juris.de, gesetze.berlin.de, landesrecht-hamburg.de, landesrecht.rlp.de, landesrecht-mv.de, recht.saarland.de) nicht oder nur teilweise erreichbar, weder per curl noch mit Chromium ohne Bildschirm. Vieles wurde deshalb an Abzügen vom selben Tag, an nu:legal oder an nicht amtlichen Lesefassungen (Lexaris, gesetze.co, FAOLEX) geprüft. Sobald die Portale erreichbar sind, nachholen:

- **Thüringen, Gesetzblätter:** Hefte des GVBl. nach dem 23.07.2026 einzeln durchsehen (über die Parlamentsdokumentation des Landtags), weil das Portal nur Lesefassung ist und jüngste Änderungen fehlen können. Betrifft vor allem ThürWaldG, ThJG, ThürNatG, ThürJZVO, ThürBestG.
- **ThürNatG:** Das Portal nennt als letzte Änderung Art. 1a G v. 30.07.2019; spätere Änderungsgesetze im GVBl. suchen. § 28 (Naturschutzbeauftragte) lesen. Ergebnis in Steckbrief `thuernatg-2019`.
- **Zonenverordnung Nationalpark Hainich vom 26.06.2009** (Schutzzone 1: 5.650 ha) amtlich im GVBl. 2009 S. 631 lesen; bisher nur nicht amtliche lexaris-Fassung (Steckbrief `thuernphg-1997-hainich`, Ergänzung). Ebenso die ThürNPHG-Konsolidierung.
- **Noch nicht gelesene Thüringer Normen:** ThürAGKrWG (Müll im Wald, für `alltag/muell-im-wald.md`), Einstandsgebietsverordnung Rotwild (Stand seit 2023), alter § 49 ThürNRG nach § 54 Abs. 6, Schildmuster in der Anlage der 1. DVO 2024, ThürVwKostOVerm-Änderung vom 8.4.2024 (GVBl. S. 77; siehe 4.10).
- **ThürBO 2026** (Steckbrief `thuerbo-2026-amtlich`): §§ 4, 60, 90 sowie Ausfertigung (2.7.2024, GVBl. S. 298) und letzte Änderung (Art. 7 G v. 6.7.2026) an der geltenden Gesamtausgabe prüfen; bisher nur am Entwurf Drs. 7/9641 gegengelesen.
- **ThürStrG:** an einem eigenen Neuabruf gegenprüfen (bisher an der vom Erstautor gespeicherten Gesamtausgabe, Stand 30.12.2025).
- **ThürBestG:** Inhalt der Änderung vom 2. Juli 2024 prüfen (betrifft sie §§ 23, 24, 27 – Waldfriedhof, Trägerschaft?); amtliche Quelle GVBl. über ParlDok. Bisher nur nicht amtliche Konsolidierung (`oekonomie/bestattungswald.md`).
- **§ 29 Abs. 1 ThürWaldG:** Die zweite Alternative (höhere Gewalt) fehlt im Steckbrief `thuerwaldg-2026-amtlich`; amtlich nachtragen.
- **Steckbrief `thuerwaldg-2026-amtlich`, Abschnitt Grenzen:** Angabe, die nicht amtliche Inhaltsübersicht führe „§ 67 als Gleichstellungsbestimmung“, am Portal prüfen; der Prüfer fand § 67 „Evaluierung“, § 68 „Gleichstellungsbestimmung“. Außerdem führt die Portal-Übersicht noch den aufgehobenen § 16.
- **Nicht am Primärtext nachgeprüft** (andere Blöcke): Aussagen aus `dnoti-2026-vorkaufsrechte`, `tlt-2024-drs-8-57-wd-vorkaufsrecht`, `gvbl-th-2024-nr2-thuerwaldg`, `gvbl-th-2026-nr1` und den Rechtsprechungs-Steckbriefen; Bundesrecht in `recht/bund/`, `kauf/`, `klima-schaeden/` (BGB, GBO, GrdstVG, WHG, BNatSchG außer §§ 20, 30, 34) nur stichprobenartig.
- **Baden-Württemberg:** LWaldG, JWMG, ASVG am amtlichen Portal gegenlesen (bisher gesetze.co, Lexaris, GBl. 2025 Nr. 124); prüfen, ob die JWMG-Änderung vom 10.2.2026 §§ 10, 11, 17, 34, 35 berührt.
- **Hessen:** HWaldG und HJagdG am amtlichen Portal gegenlesen (bisher nu:legal).
- **Sachsen-Anhalt:** LWaldG in aktueller Fassung (nach 2020) und Verkündung der Streichung von § 8 Abs. 1 Satz 3 (Beschluss 12.6.2024) im GVBl. LSA suchen; LJagdG LSA (Stand 13.5.2026) selbst lesen, dann Kennzahlen `rlo-st-jagd-gemeinschaft-mindestgroesse`, `rlo-st-jagd-pacht-mindestdauer` und Eintrag `recht/laender/sachsen-anhalt-waldrecht-ueberblick.md` (offen) mit `ljagdg-lsa-2026` abgleichen (siehe 2.1).
- **Schleswig-Holstein:** LWaldG (bisher FAOLEX, Stand 28.07.2023) und LJagdG §§ 5, 17–19 (bisher Lexaris, Stand 2023) amtlich lesen; Fassungsdatum von § 5 im Steckbrief `ljagdg-sh-2012` (08.02.2012 oder 24.02.2012) klären; gibt es eine Waldbrandverordnung nach § 23 LWaldG?
- **Hamburg:** Landeswaldgesetz (bisher FAOLEX, Stand 2.12.2013) und HmbJagdG (Lexaris, Stand 2020/2023) amtlich lesen; Mindestpachtzeit und gemeinschaftliche Jagdbezirke; zuständige Behörde. Dann `recht/laender/hamburg-waldrecht-ueberblick.md` und die 9 offenen Kennzahlen `rlnord-hh-*`, `rlnord-hb-freigrenze-grdstvg`, `rlnord-sh-freigrenze-grdstvg` hochstufen.
- **Mecklenburg-Vorpommern:** amtliche Konsolidierung des LWaldG fehlt (Grundtext FAOLEX 2023 plus Gesetzblätter Nr. 10, 20, 21/2026); prüfen, ob das Landesgesetz zur Fortentwicklung des Verwaltungsverfahrensrechts verkündet ist (Geltung des neuen § 7 LWaldG ohne Genehmigungsfiktion, frühestens 1.7.2027); Inhalt von § 34 Abs. 2 Nr. 2 LWaldG M-V.
- **Berlin:** LWaldG-Änderungen nach dem Senatsentwurf vom 30.4.2026 am Portal gesetze.berlin.de prüfen.
- **Rheinland-Pfalz:** LWaldG-Änderungen 2021–2026 im GVBl. prüfen (bisher juris-Abschrift Stand 27.03.2020).
- **Saarland:** LWaldG und SJG amtlich lesen (recht.saarland.de, Amtsblatt); Inhalt der LWaldG-Änderung vom 12.06.2024 (Amtsbl. I S. 500; Lexaris zeigt ein Datum 25.07.2024 ohne Text); § 5 SJG (Eigenjagd 75 ha, Kennzahl `jagd-eigenjagd-mindestgroesse-sl`, offen); Stand des SJG nach 2021. Danach `recht/laender/saarland-waldrecht-ueberblick.md` und 16 Kennzahlen `rlw-sl-*` hochstufen.
- **Brandenburg:** AGGrdstVG § 1 amtlich bei BRAVORS gegenlesen (bisher nu:legal und DNotI 2019); Inhalt der Änderung durch Art. 2 des Gesetzes vom 20.6.2024.
- **Grundgesetz-Steckbrief anlegen** (Art. 72 Abs. 3 Satz 1 Nr. 1 GG, Abweichungsrecht im Jagdwesen), um in den Einträgen Saarland und NRW zu zitieren, warum Landes-Pachtzeiten unter 9 Jahren zulässig sind; den Wortlaut hat der Block recht-laender-west über nu:legal gelesen.
- **5. DVO ThürWaldG (Kostenbeiträge der Betreuung):** Die Staffel 2014 ist für 2026 nur an der nicht amtlichen Lesefassung bei umwelt-online bestätigt (letzte Änderung GVBl. 2018 S. 731; Kennzahl `rn-kosten-befoersterung-staffel-gilt-2026`). Amtliche Gesamtausgabe am Landesrecht-Portal oder die Änderungsverordnungen im GVBl. lesen; Ergebnis in `alltag/betreuung-thueringenforst-fbg.md` und im Parametersatz (`betreuung_kostenbeitrag_3_10ha`).
- **ThürWG §§ 31, 32 (Gewässerunterhaltung):** bisher nur in der nicht amtlichen Lesefassung bei umwelt-online gelesen (Kennzahl `rn-kosten-gewaesserunterhaltung-beitrag-th` = 0 €/ha, aus dem Wortlaut abgeleitet). Amtlich gegenlesen.

### 1.2 Gesperrte oder nicht erreichbare Quellen (von Hand im Browser abrufen)

Alle folgenden Quellen sind nach Angabe der Bearbeiter frei, scheiterten aber an Captcha, Bot-Schutz, HTTP 403/404/429 oder Zeitüberschreitung. Keine Sperre umgehen; von Hand abrufen und dann Steckbrief anlegen oder ergänzen.

- ~~**TLUBN, Rote Listen Thüringen 2021** (Fritzlar et al. 2021, Naturschutzreport 30): Kategorien für Brutvögel, Fledermäuse, Wildkatze, Luchs, Feuersalamander, Urwaldrelikt-Käfer, Totholzpilze und Waldgesellschaften~~ – Gesamttabelle der Gefährdungsanalyse und die Wirbeltierkapitel ausgewertet, dazu der ausführliche Fledermausbericht (Steckbriefe `tlubn-2021-rote-listen-thueringen`, `ift-2021-bericht-rote-liste-fledermaeuse`); eingearbeitet in `arten/rote-liste-thueringen-waldarten.md` (jetzt „belegt“), die Artporträts und die Waldtypen-Einträge. Neue offene Punkte siehe 4.4.
- **Thünen-Institut:** BWI-2022-Ergebnisdatenbank und -Broschüre (Totholz nach Zersetzungsgrad und Durchmesser, Verbiss je Baumart, Vorrat je Baumart Thüringen, Altersklassen Thüringen, Flächen Nieder- und Mittelwald), Thünen-Atlas (offline bis etwa Ende Q1 2027), Baumartenkarte (nur auf Anfrage), OpenAgrar.
- **Thüringer Ministerien hinter Captcha:** Waldzustandsberichte Thüringen 2023–2025, Landesprogramm Extremwetter (ThürStAnz Nr. 30/2024), Richtlinie Waldumweltmaßnahmen vom 24.01.2024 mit Anlagen 1–3 (Fördersätze), Hinweisschreiben TMUENF vom 05.02.2026, Seite „KlimaZukunft Thüringen“ (TLUBN), Bürgerportal zu wildem Müll (HTTP 403).
- **TLUBN-PDFs, die HTML statt PDF lieferten:** Liste der Wald-Lebensraumtypen mit Flächen, Vergleich der Erhaltungszustände 2013/2019.
- **Geoportal Thüringen:** DGM1-Downloadseite und Atom-Feeds (Kachelgröße, Höhengenauigkeit, Befliegungsjahre), amtliche Ankündigung des Lizenzwechsels zu CC BY 4.0.
- **bfn.de (Zeitüberschreitung):** Originaltabelle zum FFH-Bericht 2025 (Art. 17) – nötig, um die Trendangaben 2025 für 91D0, 91E0, 91F0 zu bestätigen, die bisher nur als „Lesart“ aus der zerstückelten HLNUG-Tabelle stehen, und für LRT 9410; ferner BfN-Skript 352, Douglasien-Papier, Landschaftssteckbriefe, Qualitätskriterien Wildnisgebiete 2018.
- **Europe PMC / PMC (Captcha):** Volltext Castro Monzon et al. 2022 (bisher nur Zusammenfassung, `arten/feuersalamander.md`).
- **Zobodat:** Rezension der Hainich-Käfermonografie (EntBer 56: 173, HTTP 403) für Holzkäferzahlen nach 2008.
- **e-periodica (SZF, Bot-Verifikation):** Knoke 2009 (SZF 160: 152–161), Zingg et al. bzw. Bachofen 2009 (SZF 160(6): 162–174), U. E. Schmidt 2009.
- **afs-journal/HAL (Captcha):** Schütz 2006, Ann. For. Sci. 63 (Werte bisher nur als Zitat aus Hessenmöller et al. 2018).
- **Brang et al. 2014** (Forestry 87, CC BY; HTTP 403) und **Schütz 2002** (Forestry 75).
- ~~**Pretzsch 2014** (Europe PMC 403)~~ – Steckbrief `pretzsch-2014-wachstum-beschleunigt`; eingearbeitet in `oekonomie/ertragstafeln-ertragsklassen.md` und `oekonomie/zuwachs-und-nutzung-bwi4.md`. ~~**Mitchell 2005**~~ – Steckbrief `mitchell-2005-urwald-offenheit`; eingearbeitet in `rewilding/grossherbivoren-hypothese.md` (Sekundärbeleg über Zanon et al. 2018 durch Primärbeleg ergänzt, Zahlen in `zahlen/rewilding.json`). ~~**Robinson et al. 2024**~~ – Autorenfassung gelesen, Steckbrief `robinson-2024-mother-trees` (Lizenz siehe 1.4).
- **WBW-Gutachten 2019** zur Risikovorsorge (NW-FVA-Link 404). ~~**WBW-Gutachten 2021**~~: Steckbrief `wbw-2021-anpassung-klimawandel`; eingearbeitet in `klima-schaeden/baumarteneignung-klimawandel.md`, `klima-schaeden/nichtheimische-baumarten.md`, `klima-schaeden/schadholz-kalamitaet-2018-2025.md`, `waldbau/verjuengung-naturverjuengung-saat-pflanzung-voranbau.md`, `wild-jagd/wildeinfluss-verjuengung.md`, `rewilding/wildnisziele-nbs.md`, `oekonomie/foerderung-thueringen-und-bund.md`, `oekonomie/co2-klimaschutzprojekte.md`, `alltag/versicherungen.md` (Zahlen in `zahlen/klima-schaeden.json`, `schadfaktoren-klimaprojektionen.json`, `waldbau.json`, `oekonomie.json`, `rewilding.json`).
- **DWD-Copyright-Seite** (404): Lizenz der Klimaatlas- und ESGF-Projektionsdaten (Steckbriefe stehen auf „unbekannt“).
- **Spitzen-van der Sluijs 2016 (EID/CDC):** Artikelseite nur mit JavaScript, Copyright-Seite 404. Lizenz „gemeinfrei“ an der Quelle bestätigen oder auf „unbekannt“ setzen.
- **forst-erklaert.de**, ULD-Hinweise Schleswig-Holstein zu Wildkameras, ~~FVA-Richtlinie Waldentwicklungstypen BW 2014 (404, neue Adresse suchen)~~ – erledigt 19.12.2026: Steckbrief `forstbw-2014-richtlinie-waldentwicklungstypen`.
- **Bremer Förderrichtlinie Forst (GAK)** im Transparenzportal gefunden, nicht gelesen.

### 1.3 Literaturwünsche (nicht frei zugänglich, kein Steckbrief)

- Vera, F. W. M. (2000): Grazing Ecology and Forest History. Grund: Primärquelle der Großherbivoren-Hypothese.
- Müller, J.; Bütler, R. (2010): Totholz-Schwellenwerte, Eur. J. For. Res. 129. Grund: Werte nur aus EFI-Zusammenfassung; 36 oder 37 Schwellenwerte?
- Eckelt et al. (2017/2018): aktualisierte Liste der Urwaldreliktarten. Grund: `oekologie/xylobionte-kaefer-urwaldrelikte.md` und `arten/hainich-urwaldrelikt-kaefer-totholzpilze.md` beruhen auf der Liste 2005; Kategorien der vier Hainich-Reliktarten.
- Weigel, A.; Apfel, W. (2011): Holzkäfer des Nationalparks Hainich (Erforschen Band 2). Grund: vollständige Artenliste und Rote-Liste-Status.
- Bässler, C.; Müller, J. (2010): *Antrodiella citrinella*. Grund: EFI-Buch nennt 140, über 120 und über 100 m³/ha.
- ~~Robinson, Ammer, Polle et al. (2024): Trends in Plant Science 29(1): 20–31. Grund: Primärquelle der Kritik an Wohlleben und Simard; bisher nur über Pressemitteilung belegt.~~ – Steckbrief `robinson-2024-mother-trees` (Seitenangaben nach der Autorenfassung); Einzelbelege in `medien/medien-uebersicht.md`, Abschnitt Streitpunkte. Offen: Abgleich der Seitenzahlen und der Autorenzahl (35 in der Autorenfassung, 32 laut Pressemitteilung) mit der Zeitschriftenfassung.
- ~~Bushart, M.; Suck, R. (2008): Potentielle natürliche Vegetation Thüringens. Grund: PNV-Flächenanteile.~~ – Steckbrief `bushart-suck-2008-pnv-thueringen`; Überblickseintrag `waldtypen/pnv-thueringen.md`, PNV-Abschnitte in allen Thüringer Waldtyp-Einträgen, Kennzahlen `pnv-*` in `zahlen/waldtypen-thueringen.json`.
- Weber (1924): Der Dauerwaldgedanke Möllers – eine Erwiderung (DOI 10.1007/BF02391471); dazu Möllers Aufsatz 1920 (Z. f. Forst- und Jagdwesen) und die 2. Auflage „Dauerwaldwirtschaft“. Grund: zeitgenössische Kritik (Busse, Schade, Trebeljahr, Hiß) bisher nur aus Möllers eigener Darstellung.
- Wäldchen et al. (2013). Grund: Primärquelle für 5.000 ha Buchenplenterwald im Hainich-Dün (Gegenwert 10.000 ha, siehe 2.2).
- Wirth (2007): Diplomarbeit Schadprozente beim Vorliefern (Seilschlepper 11,5 %, Pferd 5,6 %). Grund: nur Sekundärzitat bei Runkel 2022.
- ~~Dienstordnung Waldbau 2.8 ThüringenForst (2015), vollständiger Text~~, und GE 3/2004 „Waldbaugrundsätze“. Grund: Zielstärken, Z-Baum-Zahlen, Pflanzverbände (Anlage 8), Überführungsvorgaben. – DO erledigt 19.12.2026 (Steckbrief `thueringenforst-2015-dienstordnung-waldbau`); GE 3/2004 weiter offen, siehe 4.1.
- Fritzlar und Biehl (2006), Buchenplenterwald Hainich – ~~nicht gefunden~~ erledigt 19.12.2026 (Steckbrief `fritzlar-biehl-2006-buchenplenterwald-hainich`).
- ~~FFK Gotha (2015a/b): Thüringer Tabellenwerk Baumarteneignung und Erläuterungsheft~~ – ausgewertet 2026-12-19: Steckbriefe `thueringenforst-2015-baumartenempfehlung-tabellenwerk` und `-erlaeuterung`, Eintrag `waldbau/baumartenwahl-tabellenwerk-thueringen.md` mit Schlüssel, Klimabereichs-Schwellen, BZT-Katalog und verdichteten Regeln; Kennzahlen in `zahlen/baumartenwahl-thueringen.json`. Noch offen: ThüringenForst-Standortskartieranleitung bzw. Legendenhefte. Grund: amtliche Legende der Kürzel; die Bedeutungen sind bisher aus den Klartexten des Tabellenwerks erschlossen.
- Wilhelm, G. J.; Rieger, H.: Primärliteratur QD-Strategie.
- Duda 2006, Berner 2016, Knoke 2009, Welle et al. 2022: Wirtschaftlichkeit Dauerwald, bisher nur aus dem TAB-Bericht.
- Raufußhuhnbericht ThüringenForst 2016 (26 Seiten). Grund: Auerhuhn-Bestände; bisher nur Medieninformation 82/2017.
- Jeffers et al. (2024) und weitere begutachtete Knepp-Studien: Zugang prüfen.
- Wotschikowsky (2013) und Gärtner & Noack (2009): Primärquellen der Lausitzer Wolfszahlen; ohne sie bleibt `lit-wolf-losung-lausitz-reh` offen.
- Thiesmeier: Feuersalamander-Monografie. Grund: Larvenzahl, Larvenzeit, Höchstalter stehen auf „schaetzung“.
- Lötters et al. (2020): Bsal-Übersicht.
- ~~Kamp (2022): Fläche aktiver Niederwälder~~ – Steckbrief `kamp-2022-niederwald-deutschland` (Lizenz siehe 1.4); eingearbeitet in `waldbau/niederwald-mittelwald.md` und `zahlen/betriebsformen-versicherung-einnahmen.json` (Präfix `bvei-kamp-`). Korrektur: Die bei Mölder & Schmidt 2023 zitierten „unter 12.000 ha aktiver Niederwald“ entsprechen der Summe aus rund 6.400 ha Nieder- und rund 5.000 ha Mittelwald (Kennzahl `bvei-niederwald-aktiv-de` mit `verweis`). Offen: Thüringen behandelt der Artikel nicht; seine übernommenen Mittelwald- und Länderzahlen (Vollmuth 2021, Hesmer 1937, Albrecht & Müller 2008, Borchert 2007, Helfrich & Konold 2010) sind nicht an den Vorlagen geprüft. Reitenspieß & Borchert (2007): Mittelwald-Gutachten (weiter offen).
- DVGW-Regelwerk: Schutzstreifenbreiten für Gas- und Wasserleitungen.

### 1.4 Formales und Werkzeug

- **Lizenz cc-by-nc-nd:** `quellen/dwd-2024-klimareport-mitteldeutschland.md` steht unter CC BY-NC-ND 4.0, eingetragen ist `cc-by-nc`, weil `werkzeuge/pruefe_wissen.py` (Menge `LIZENZEN`) den Wert nicht kennt. Gleiches Problem bei Robinson et al. 2024: Das Deckblatt der Autorenfassung nennt nur „© Some rights reserved“, CC BY-NC-ND stammt aus der Vorrecherche und ist am Dokument nicht bestätigt; eingetragen ist vorläufig der strengste vorhandene Wert `urheberrechtlich-geschuetzt` (Vermerk im Steckbrief). Ebenso bei Kamp 2022 (`kamp-2022-niederwald-deutschland`, CC BY-NC-ND 4.0 laut Fußzeile S. 1, eingetragen `urheberrechtlich-geschuetzt` mit Vermerk). Wert ins Werkzeug aufnehmen und Steckbriefe anpassen; nach README darf daraus nichts wörtlich übernommen werden.
- ~~**Medienübersicht:** eigener Ordner oder in `oekologie/` belassen~~ – entschieden: liegt jetzt in `wissen/medien/medien-uebersicht.md`, Verweise angepasst. Offen bleibt, ob jeder Block eine Kennzahlen-Datei braucht (`wissen/zahlen/youtube-kanaele.json` gibt es nicht).
- ~~**Ordner `arten/`:** Artenporträts aus `oekologie/` verlagern~~ – entschieden: Auerhuhn, Mittelspecht, Schwarzspecht, Schwarzstorch, Waldfledermäuse und Wildkatze liegen jetzt in `arten/`; Artengruppen und Strukturthemen (Totholzkäfer, Pilze, Habitatbäume) bleiben in `oekologie/`. Verweise angepasst.
- **Seitenzählung ThüringenForst-PDFs:** Der Block schadfaktoren nutzt teils „S.“ (gedruckt), teils „PDF-S.“ (gedruckt + 1, Ausnahme Lymantria 2025). Einheitlich auf eine Zählweise umstellen.
- **FA-Wind-Analyse** (`fa-wind-solar-2025-wind-im-forst`): nur beim Landkreis Pfaffenhofen gehostet; Originaladresse bei fa-wind-solar.de suchen, Lizenz prüfen.
- **Kupferschmid & Bollmann:** Eintrag `wild-jagd/wolf-und-luchs-thueringen.md` und Kennzahl `jagd-wolf-anteil-huftiermortalitaet-lausitz` auf den neuen Steckbrief `kupferschmid-bollmann-2016-szf-wolf` umstellen (dort werden die Lausitzer 10 % auf Gärtner & Noack 2009 zurückgeführt, S. 7–8).
- **Steckbrief `dnoti-2026-vorkaufsrechte`:** erste Kernaussage („M-V § 26 LWaldG“) ist überholt und nur in der Ergänzung so vermerkt; beim nächsten Durchgang klar kennzeichnen.
- **Lizenz „unbekannt“** bei vielen amtlichen und institutionellen Quellen (LWF außer Merkblatt 31, FFK Gotha, PEFC-Bericht, alle ThüringenForst-, Sachsenforst-, NW-FVA-, LfE- und DWD-Quellen, Destatis- und TLS-Tabellen, Holzmarktbericht, Testbetriebsnetz, BWI-Broschüre, LZW Sachsen-Anhalt): Nutzungsbedingungen der jeweiligen Website suchen; bei Destatis und TLS oft dl-de/by-2.0, an der konkreten Seite belegen.
- Lizenz „gemeinfrei“ nach § 5 UrhG bei Landtagsdrucksache 7/7080, SVLFG-Satzung und VSG 4.3: juristisch prüfen.
- Lizenz `urheberrechtlich-geschuetzt` bei `zingg-2012-ueberall-plentern`: WSL-Nutzungsbedingungen prüfen.
- Copernicus/CDSE-Nutzungsbedingungen: Verweis auf Verordnung (EU) 2021/696 prüfen.
- Steckbriefe mit Abschnitts- statt Seitenangaben nachtragen: WZE 2024, Waldschutz-Info 5/2025, Pheromonfallen 8/2024, BOKU-Webauftritt, BMU-Tabelle 2019.
- Erscheinungsjahr nur aus PDF-Metadaten: Ammer & El Kateb (LWF Wissen 58), FVA-Merkblatt 20 (2003), zwei Sachsenforst-Beiträge. Impressum prüfen.
- **Querverweise nachziehen:** ~~`waldbau/dauerwald.md` (Offene Fragen) sagt noch, die DO Waldbau sei nicht zugänglich; auf `oekonomie/waldbauvorgaben-thueringenforst.md` verweisen.~~ (erledigt 19.12.2026) `oekonomie/holzvermarktung-zertifizierung-windenergie.md` und `oekonomie/windenergie-im-wald.md` überschneiden sich; den Windteil im ersten Eintrag auf einen Verweis kürzen.

## 2. Widersprüche zwischen Einträgen und Quellen

### 2.1 Gleiche Größe, verschiedene Zahl (zwischen Blöcken)

- **Neubaukosten Waldwege.** `verfahren/wegebau-und-wegeunterhaltung.md` rechnet für die Simulation mit 80 €/lfm (Spanne 60–100, Kennzahlen `ve-weg-neubau-*`), die Thüringer Staatswald-Ist-Werte liegen bei rund 30 €/lfm einschließlich Ausbau (`oekonomie/kostensaetze-thueringen.md`, Kennzahl `th-wegeneubau-spanne`, umstritten). Aufgabe: aktuelle, aufgeschlüsselte Thüringer oder sächsische Kostenquelle (Neubau einschließlich Durchlässen, Planung, Trassenaufhieb; Anteil Neubau/Ausbau in den Staatswaldzahlen) suchen und einen gemeinsamen Rechenwert festlegen; danach beide Einträge angleichen.
- **Jagdrecht Sachsen-Anhalt.** `wild-jagd.json` führt die Eigenjagd-Mindestgröße nach `ljagdg-lsa-2026` als „belegt“; `recht-laender-ost.json` führt `rlo-st-jagd-gemeinschaft-mindestgroesse` mit dem Bundeswert 150 ha (offen), während `ljagdg-lsa-2026` 250 ha (Ausnahmen ab 200 ha) nennt. Aufgabe: LJagdG LSA selbst lesen (siehe 1.1), dann die Kennzahl auf 250 ha setzen oder den Steckbrief korrigieren.
- **Mindestpachtzeit Rheinland-Pfalz (LJG 2010).** Block recht-laender-west nennt nach der Ursprungsfassung acht Jahre (§ 14 Abs. 4), Block recht-laender-sued hat das nicht am Portal gelesen. Am amtlichen Text (einschließlich Änderung 2012, GVBl. S. 310) prüfen und in beiden Kennzahlen-Dateien vereinheitlichen.
- **Wegenetz Thüringen.** 11.100 km (ThüringenForst-Webseite, undatiert) gegenüber 13.210 km (PEFC, WIS Kategorien A+B 2023) in `alltag/wirtschaftswege-widmung-unterhaltung.md`. Abgrenzung klären; Länge der reinen Basiserschließung (Kategorie A) suchen. Hinweis (19.12.2026): Der PEFC-Bericht 2015 nennt für den 01.01.2014 rund 10.980 km LKW-fähige Wege (S. 54, Steckbrief `pefc-thueringen-2015-waldbericht`); die Webseitenzahl könnte ein älterer Stand dieser Abgrenzung sein, belegt ist das nicht.
- **Holzbündelung (FRL Thüringen C 2.3).** `oekonomie/holzvermarktung-zertifizierung-windenergie.md` schreibt „bis 2,00 €/fm (bei Personal mit mindestens forstlichem Bachelor, sonst 1,50 bzw. 1,00 €/fm)“; der Prüfer des Blocks betriebsformen las in C 2.3 eine dreistufige Staffel 2,00 / 1,50 / 1,00 €/fm und hält die Formulierung für ungenau. Staffelkriterien am Steckbrief `tmuenf-2025-frl-forst` prüfen und den Satz präzisieren.
- **Bundesverfassungsgericht 1 BvR 2661/21.** `oekonomie/holzvermarktung-zertifizierung-windenergie.md` und die amtliche Antwort TLT-Drs. 7/7068 nennen § 10 Abs. 1 Satz 2 ThürWaldG als nichtig, die Fachagentur Wind und Solar (S. 46) Satz 1. Am Beschlusstext prüfen und in `oekonomie/windenergie-im-wald.md` als Streitpunkt oder Korrektur vermerken.
- **Waldbrandfläche Thüringen 2025.** `waldbrand-flaeche-2025-th` 85,85 ha (BLE-Statistik, einschließlich Bundeswald) gegenüber `wt-waldbrand-2025-flaeche` 85,7 ha (ThüringenForst-Waldschutzinfo). Klären, ob der Unterschied an der Abgrenzung (Bundeswald) oder an Rundung liegt. Der Parametersatz nimmt den BLE-Wert.
- **Waldmarkt Thüringen 2024 und 2023.** Arbeitskreis der Gutachterausschüsse (`kauf-forst-*-2024-th`: 1.050 Transaktionen, 30 Mio. €, 3.180 ha; `kauf-forst-flaechenumsatz-2023-th` 4.260 ha) gegenüber Immobilienmarktbericht Thüringen (`kauf-imb-wald-th-2024-*`: 1.062 Verträge, 29,175 Mio. €, 2.688,4 ha; `kauf-imb-wald-th-2023-flaechenumsatz` 4.042,0 ha). Auch 2019: 870 (`kauf-waldverkaeufe-anzahl-2019-th`, Bericht 2020) gegenüber 878 (`kauf-imb-wald-th-2019-umsatz-vertraege`, Umsatzdatei 2026). Vermutlich andere Abgrenzung (Forst- gegenüber Waldflächen, Nachmeldungen); der Parametersatz nimmt die Thüringer Umsatzdatei.
- **Klimastation Mühlhausen.** `wt-klima-muehlhausen-*` (8,8 °C, 692,8 mm, „300 m“) und `geo-klima-muehlhausen-goermar-*` (9,4 °C, 528,0 mm, Station 6305, 193 m) stammen aus derselben DWD-Datei der Klimamittel 1991–2020. Prüfen, ob es zwei Stationen sind; wenn ja, Stationskennung bei `wt-klima-muehlhausen-*` nachtragen.
- **Holzpreisstatistik Sachsen-Anhalt 2025, Blatt Rotbuche/Eiche.** Der Spaltenkopf der Eichenspalte nennt „2021 bis 2023“, alle übrigen Spalten „2022 bis 2024“. Die Kennzahlen `holzpreis-st-eiche-*-2022-2024` folgen der Mehrheit; vermutlich ein Kopffehler im Original.
- **Pferderückung Runkel (Dublette mit abweichenden Angaben).** `th-pferd-gesamtverfahren-runkel` (Bezugsjahr 2022, belegt) und `ve-pferd-runkel-gesamt-40m` (2021, schaetzung) nennen aus derselben Quelle und Fundstelle (Runkel 2022, Tab. 1, S. 14) dieselbe Zahl 36 €/Efm. Die zweite trägt jetzt einen `verweis` auf die erste. Klären, welches Bezugsjahr die Erhebung hat und ob „Schätzung“ eine Modellannahme der Quelle meint; dann eine der beiden Angaben berichtigen.
- **Dubletten mit Verweis (19.12.2026).** Die im Parametersatz-README gelisteten Dubletten tragen jetzt bei der nachrangigen Kennzahl das Feld `verweis` und den Vermerk „Dublette von …; maßgeblich ist …“. Echte Wertabweichungen wurden nicht vereinheitlicht; die einzigen Zahlenunterschiede sind Rundungen (`th-fbg-flaeche-2023` 101.340 gegenüber `kauf-fbg-flaeche-th` 101.336 ha; `th-wg-flaeche-2023` 29.120 gegenüber `kauf-waldgenossenschaften-flaeche-th` 29.122 ha). Ausnahme: `wbvth-fichten-nv-hoechststammzahl` verweist (aus früherer Runde) auf `waldbau-fichten-nv-hoechststammzahl-th`, der Parametersatz nimmt aber die am DO-Text geprüfte Kennzahl; beim nächsten Durchgang die Richtung des Verweises festlegen.

### 2.2 Weiterhin ungeklärte Widersprüche aus Runde 1 (siehe `widersprueche-aufgeloest.md`)

- **Wildkatze Hainich:** 40 (deutsche Seite, ohne Jahr) gegenüber 60 Tieren (englische Seite, Stand 2017), Thüringen 600 gegenüber 300. Methode, Stand und Bezugsraum bei der Nationalparkverwaltung oder im Wildkatzen-Monitoring (BUND, TLUBN) erfragen; eine wissenschaftliche Bestandsschätzung suchen.
- **Kyrill-Schadholz:** Herkunft der 2,5 Mio. fm in der Waldschutzinformation 3/2022; Forstbericht 2007 des TMLNU (Primärbeleg für 3 Mio. fm) oder Landtagsdrucksachen 2007/2008 suchen.
- **Hainich 130 km²** (Nationalpark-Website): Bezugsfläche klären.
- **WZE 2025:** Warum weicht die Deutschland-Zeile der Ländertabelle (33 %, Buche 35 %) vom Bundesergebnis (35 %, Buche 38 %) ab? Beim Thünen-Institut erfragen.
- **ReKIS-Titelzahl „+2,6/+2,7 °C bis 2050“:** Die Interpolationslesart ist nicht bestätigt; die Kreise 16064 und 16070 haben gleiche gerundete Tabellenwerte, aber verschiedene Titelzahlen. Beim TLUBN erfragen.
- **Buchenplenterwald Hainich-Dün:** 5.000 oder 10.000 ha (Wäldchen et al. 2013, Literaturwunsch); Forsteinrichtung der Waldgenossenschaften oder ThüringenForst anfragen.
- **Holz- und Nichtholzboden im FFH-Gebiet und Nationalpark Hainich:** exakte Gegenrechnung mit richtiger Behandlung der Polygon-Löcher (bisher nur Rasterprüfung, FFH rund 12.260 statt 12.216,9 ha); Umgang mit den rund 250 ha überlappenden Wald- und Nichtwaldpolygonen im Datensatz WALDFLAECHE festlegen (Block geodaten).
- **Schall et al. 2018:** Aufnahmejahr der Strukturdaten in Tab. S1 der Ergänzung lesen; bisher Bezugsjahr 2018 (Erscheinungsjahr).
- **Waldzustand Thüringen 2024:** 48 % (Bundesbericht, Ländertabelle) gegenüber 36,6 % (ungeprüfter Suchtreffer); Thüringer Waldzustandsbericht 2024 lesen (siehe 1.2).

### 2.3 Widersprüche innerhalb einer Quelle oder zwischen Quellen eines Eintrags

- **Feuersalamander:** Rote Liste Deutschland 2020 „Vorwarnliste“ gegenüber LWF-Artikel 2023 „ungefährdet“ (`arten/feuersalamander.md`, umstritten). Klären, ob der Artikel eine regionale Liste meint.
- **Pilzband Hainich:** 224 Thüringer Rote-Liste-Arten im Text, 227 in Tab. 6. Erratum oder Autoren anfragen.
- **Hartholzaue 91F0:** Thüringen beschreibt ein- bis zweimal kurze Winterüberflutung, Sachsen Überflutung über Tage bis Wochen; prüfen, ob beide Angaben regional gelten.
- **Becker 2005:** Tab. 5 und Text widersprechen sich bei der Assoziation der Saaletal-Bestände; Erratum suchen.
- **Schwammspinner:** letzte Massenvermehrung 2018–2021, 2019/2020 oder Gipfel 2020; Schwelle der Gefährdungsziffer „über 0,9“ oder „ab 1“. An den ThüringenForst-Waldschutzinfos vereinheitlichen.
- **Eichenprozessionsspinner:** Befallsfläche 2025 („frischer Befall“ 422 ha) und 2026 („auffällige Befallsfläche“ 2.000 ha) vermutlich verschieden abgegrenzt; bei ThüringenForst nachfragen.
- **Lymantria-Information 2025:** Dateiname Nr. 7/2025, Kopf Nr. 8/2025, EPS-Information 2025 ebenfalls Nr. 8/2025. Richtige Nummer klären.
- **Blauer Kiefernprachtkäfer:** 7–12 mm (ThüringenForst 2026) gegenüber 8–11 mm (LWF 2017); kein Eintrag verwendet die Zahl, bei Bedarf beide nennen.
- **Staatswald-Geschäftsberichte ThüringenForst:** Verkaufspreis 2016 (57,49 oder 58,69 €/Fm), Durchschnittspreis 2019 (42,53 oder 43,26 €/Fm), 2020 (28,46 oder 28,84 €/Fm), DB I 2020 (3,93 oder 3,81 €/Fm); FBG-Zahlen 2020 und 2021 wortgleich; Grafik „Baumartenverteilung 2017“ bezieht sich auf Einschlag oder Fläche? Bei ThüringenForst endgültige Werte erfragen.
- **ThüringenForst-Geschäftsbericht 2019:** Buchdrucker-Befall 2,3 (Vorwort) gegenüber 2,1 Mio. fm (Schlaglichter); Altbuchensterben 1,0 gegenüber 1,1 Mio. fm.
- **Bärenthoren 1884:** Pignatti etwa 3 % der Fläche mit Beständen über 60 Jahre, Möllers Tabelle ergibt 67,1 von 666,9 ha (etwa 10 %); Pignatti-Volltext erneut lesen (`waldbau/dauerwald.md`).
- **Mason et al. 2022, Tab. 4:** Meinen die 30 % für Deutschland nur Einzelstammplenterung oder den ganzen CCF-Anteil? Supplementary data oder Corrigendum (cpac008) lesen.
- **Bremer Landesjagdgesetz:** Portal führt die Gesamtausgabe als „gültig bis 29.06.2025, außer Kraft“, nennt aber eine Änderung vom 02.09.2025; neueres Gesetz suchen.
- **Niedersachsen, NAgrarG:** Fachpresse nennt Inkrafttreten 10.04.2027, NI-VORIS das Außerkrafttreten des NGrdstLwG am 14.04.2027. Gesetzestext (Nds. GVBl. 2026 Nr. 87) lesen, auch ob Wald erfasst ist.
- **Baden-Württemberg § 27 Abs. 2 Satz 2 LWaldG:** Art. 11 Nr. 8 GBl. 2025 Nr. 124 hebt ihn auf, Lesefassungen zeigen ihn noch; § 84 Abs. 1 Nr. 4 verweist auf den aufgehobenen § 16.
- **Hessen § 8 Abs. 5 und 6 HWaldG:** Verweis auf „Abs. 3 Satz 1 Nr. 1“, gemeint offenbar Abs. 4.
- **NRW § 10 Abs. 2 LFoG** (Verbot mit Ausnahme) gegenüber § 70 Abs. 1 Nr. 4a (Kahlhieb „ohne Genehmigung“); nicht ausgelegt, im Eintrag als Streitpunkt.
- **M-V Gesetzblatt Nr. 20/2026:** Art. 8 nennt „Gesetz vom 22. März 2026“, das Landeswasserrechtsgesetz trägt das Datum 24. März 2026 (Formfehler, inhaltlich folgenlos).
- **Waldbauvorgaben Thüringen** (`oekonomie/waldbauvorgaben-thueringenforst.md`, Streitpunkte): (a) DO 2015 nennt sich Fortentwicklung des GE 3/2004 (S. 5), die PEFC-Berichte 2015 und 2025 führen den GE 3/2004 weiter als Vorgabe und nennen die DO nicht; (b) Z-Bäume GE 3/2004 nach Mund u. a. (Mittelwerte Nadelholz 150, Buche 100/ha) gegenüber FE-Grundsätzen 2012 (Fichte 100, Buche 80) und DO (Nadelholz 60–100, Laubholz 40–80); (c) Eingriffsstärke FE 2012 80–100 Vfm/ha gegenüber Arenhövel 50–60 fm/ha, höchstens 90; (d) Buchen-Gleichgewichtsvorrat Richtlinie 2000 180–360, ForstBW 250–400, Hessenmöller 296–377 m³/ha; (e) Pflanzverbände DO-Anlage 8 gegenüber Förderrichtlinien 2021 und 2025; (f) Wiederbewaldung DO 3 Jahre (Staatswald) gegenüber ThürWaldG 6 Jahre (kein echter Widerspruch, verschiedene Geltung). Nicht aufgelöst.
- **Thüringer Fehlverweise ohne Auslegung:** § 19 Nr. 3, § 24 Abs. 3, § 66 Abs. 1 Nr. 3/4 ThürWaldG; § 2 Abs. 1 der 7. DVO verweist auf § 11 Abs. 5 Satz 4 statt Satz 5 ThürWaldG.
- **Eiche: Klimaabschlag ja oder nein?** (`waldbau/wachstumsmodelle-ertragstafeln.md`, Streitpunkte). Die NW-FVA sieht für Eiche keinen Abschlag auf den Tafelzuwachs (Praxistest 2025, Tab. 2), Projektionen für Sachsen-Anhalt sehen sie als Gewinner (`et-bonitaet-2100-verschlechterung-anteil-st-ei` = 0 %). Die BWI misst in Thüringen aber den stärksten relativen Rückgang aller Baumarten (9,5 → 6,5 m³/ha/a, Verhältnis 0,68, `et-zuwachsverhaeltnis-bwi-th-ei`), Hessen 0,82. Die Größen sind nicht gleichartig (Periodenvergleich gegen Tafelvergleich; Alters- und Strukturverschiebungen). Der Parametersatz führt deshalb `zuwachskorrektur_klima_eiche` = 1,0 mit Spanne 0,68–1,0. Aufgabe: Thüringer BWI-Trakte gegen die Tafel auswerten (wie im NW-FVA-Praxistest) oder Alterszusammensetzung der Thüringer Eiche 2012 und 2022 vergleichen.
- **Beginn der NW-FVA-Ertragstafeln: 11 oder 12 m Oberhöhe?** Die Buchfassung 2024 nennt 12 m (S. 8, S. 17; Kennzahl `et-erstdurchforstung-oberhoehe`), die Nutzerhinweise des Datensatzes 11 m (S. 4). Bei der NW-FVA klären, welche Angabe gilt; für den Simulationskern ist die Schwelle der Einstieg in die Tafel.
- **Baggerharvester-Vergabewert 2025** (`pk-erntekosten-th-baggerharvester-stehend-2025`, umstritten): Die Bekanntmachung TED 480315-2025 nennt denselben Wert (113.096 €) bei beiden Losen und als Gesamtwert; ob 24,06 €/Efm (eigene Division durch 4.700 Efm Grundmenge) je Los oder insgesamt gilt, ist unklar. Vergabebekanntmachung bzw. Zuschlagsmitteilung erneut lesen; bis dahin nur Alternative zu `erntekosten_harvester`.
- **Z-Baum-Zahlen Tafel gegen DO Waldbau:** Die NW-FVA-Tafeln führen vor der Zielstärkennutzung z. B. Fichte 200, Buche 100 Z-Bäume je ha (`et-z-baum-zahl-*`), die DO Waldbau Thüringen 60–100 (Nadelholz) bzw. 40–80 (Laubholz; `wbvth-zbaum-nadelholz`, `wbvth-zbaum-laubholz`). Verschiedene Definition oder Zeitpunkt? Ergänzt Punkt (b) unter „Waldbauvorgaben Thüringen“.

## 3. Fehlende Themen (Abgleich mit den Sollthemen)

- **Weihnachtsbäume und Schmuckreisig:** kein Eintrag. Belegt ist nur das Rechtliche (ThürWaldG § 15 Abs. 1, § 24 Abs. 8, § 2 Abs. 3; KWM PLUS Nr. 3.1 schließt solche Kulturen aus). Wirtschaftszahlen (Erlös je ha, Kulturdauer, Kosten) aus LWF, LWK oder Statistik suchen; Ziel `oekonomie/weihnachtsbaeume-schmuckreisig.md`.
- **Wertholzsubmissionen:** ~~keine frei zugängliche Thüringer Quelle~~ – teilweise erledigt 19.12.2026: Thüringer Eichen-Durchschnittserlöse 2024 und 2025 (Steckbrief `thueringenforst-2026-holzsubmission`, Kennzahlen `pk-submission-th-*`) und sächsische Baumartenmittel 2024–2026 (`pk-submission-sn-*`). Offen: Thüringer Mittel anderer Baumarten. Ergebnislisten anderer Länder (z. B. Hessen, Niedersachsen, Bayern) als Ersatz suchen; Ziel `oekonomie/holzpreise-thueringen.md`.
- **Holzdiebstahl Thüringen:** keine Fallzahlen; PKS Thüringen (Schlüssel Diebstahl von Holz) auswerten oder Kleine Anfrage suchen; Ziel `alltag/holzdiebstahl.md`.
- **Thüringer Großereignisse ohne Ereigniseintrag:** Schneebruch 1980/81 (1,5 und 5 Mio. fm) und Nonnen-Massenvermehrung 1994–1996 sind nur in Sach-Einträgen erwähnt. Prüfen, ob ein Eintrag unter `ereignisse/` lohnt (Fläche, Gegenmaßnahmen, Quellen: ThüringenForst-Waldschutzinfos, Arenhövel 2017).
- **Grundsteuer A in Thüringen** ~~(Bundes- oder Landesmodell, typische Hebesätze)~~ – erledigt 19.12.2026: Bundesmodell, Bewertungsfaktoren je Wuchsgebiet, Landesdurchschnittshebesatz 2025 (Kennzahlen `rn-kosten-grundsteuer-*`, Eintrag `kauf/laufende-lasten-steuern.md`); offen siehe 4.8. und **Grunderwerbsteuersätze aller Länder 2026** aus amtlicher Quelle (Finanzministerien); bisher nur Spanne 3,5–6,5 % aus einer Kleinen Anfrage (Kennzahl `kauf-grest-satz-*`, schaetzung). Ziel `kauf/nebenkosten.md`, `kauf/laufende-lasten-steuern.md`.
- **Rechtsschutzversicherung** und **Versicherungsprämien in €/ha** (siehe 4.10).
- **Thüringer Feinerschließungsrichtlinie** und Merkblatt „Grundsätze der Walderschließung“ (siehe 4.12).
- **Klimaprojektionen für Kreise und Naturräume** unter CMIP6 (siehe 4.13).
- **Landesziele für Stilllegung, Naturwald und Wildnis** in den Länderüberblicken (Biodiversitätsstrategien, Landeswald-Naturwaldanteile): in keinem Länderblock recherchiert; Ziel jeweils `recht/laender/*-waldrecht-ueberblick.md` oder ein Vergleichseintrag unter `rewilding/`.
- **Waldvorkaufsrechte der Länder im Wortlaut:** § 53 NatSchG BW, § 26 BbgNatSchAG, § 34 NatSchAG M-V, § 53 NatSchG Bln, § 31 NatSchG LSA, § 40 NAGBNatSchG, § 59b NWG, § 32 BremNatG, § 18a HmbBNatSchAG, § 50 LNatSchG SH, § 13 SNG, § 34 LNatSchG RP; neue Vorkaufsrechte in M-V (KlVG, LWaKüG, StrWG). Bisher nur DNotI-Übersicht 2026; Ziel jeweiliger Länderüberblick.

## 4. Offene Fragen nach Themenblock

### 4.1 Waldbau (Betriebsformen, Dauerwald)

- DO Waldbau 2.8: ~~Zielstärken, Z-Baum-Zahlen, Pflanzverbände (Anlage 8), Überführungsvorgaben~~; Inhalt und Geltung der GE 3/2004; Änderungen seit 2015 (siehe 1.3). Bei ThüringenForst oder im Landtag anfragen. – DO ausgewertet 19.12.2026: Z-Baum-Zahlen, Pflanzverbände und Handlungsanleitungen belegt; Zielstärken und Überführungszeiträume stehen bewusst nicht in der DO (Waldbaukonzepte der Forstämter). Neue offene Punkte:
  - **GE 3/2004** „Waldbaugrundsätze einschließlich der Behandlungsrichtlinien der Hauptbaumarten“: nirgends öffentlich gefunden, Werte nur mittelbar (Mund u. a. 2015; ForstBW 2014). Antrag nach dem Thüringer Transparenzgesetz beim zuständigen Ministerium bzw. bei ThüringenForst stellen; dabei klären, ob der Erlass neben der DO noch gilt.
  - **Behandlungsrichtlinie für Buchen- und Buchenmischbestände** (TMLNU, 30.05.2000): nur Wiedergabe bei Fritzlar und Biehl 2006.
  - **GE 1/2004 „Waldverjüngung und Ergänzungen“**: im PEFC-Bericht 2015 genannt, nicht gefunden.
  - **Grundsätze für die Planung der Forsteinrichtung** (ThüringenForst 2012, unveröffentlicht): nur einzelne Werte bei Mund u. a. 2015.
  - **Waldbaukonzepte der Forstämter** (Zieldurchmesser, Mindestvorräte, Überführungszeiträume, Eingriffsstärken): kein einziges veröffentlicht gefunden; beispielhaft bei einem Forstamt anfragen.
  - **Änderungen der DO seit 2015**: Die Förderrichtlinie 2025 nennt eine „Fachanweisung Waldbau“; klären, ob neue Fassung oder Umbenennung; Anlagen 7–9 tragen PDF-Datum 2017.
  - **Anlagen 1–5 der DO** gibt es nur in der Broschüre von 2015; neuere Einzelfassungen nicht gefunden.
  - **Förderrichtlinie 2021**: dauerhafte freie Online-Adresse nicht gefunden (Steckbrief `tmil-2021-frl-forst` auf „nur-gedruckt“, Fundstelle ThürStAnz Nr. 1/2021 S. 27–53).
  - **Mund u. a. 2015 (BfN-Skripten 396)**: BfN-Seite bei der Prüfung nicht erreichbar; DOI nicht gefunden.
- Flächenanteil des Dauerwalds in Deutschland und Thüringen (bisher nur Expertenschätzung 30 % Einzelstammplenterung bei Mason et al.); BWI-Altersklassenverteilung Thüringen; Ertragstafel-Umtriebszeiten. Die 35 LWF-Modellwerte in `waldbau.json` (Präfixe `waldbau-umtriebszeit-*`, `-kulturkosten-*`, `-nutzungsmenge-*`, `-jahresbetrag-*`) bleiben „schaetzung“.
- Nieder- und Mittelwald (`waldbau/niederwald-mittelwald.md`): BWI-4-Flächen für Deutschland und Thüringen; Verwaltungspraxis, ob das Auf-den-Stock-Setzen als genehmigungspflichtiger Kahlschlag nach § 24 ThürWaldG gilt (bisher eigene, unsichere Lesart); belegte Kosten und Erlöse nach 2006, besonders für echten Niederwald (Liebenburg-Werte nur Näherung); MaLiWa-Ergebnisse (bis 2029) und Umsetzung in der Östlichen Hainleite.
- Hessische Waldbaufibel, interne Widersprüche (Zielstärke Lärche 65/70 cm; Douglasie „70 cm (Stärkeklasse 4+)“; Abstand Buchen-Z-Bäume 13–9 m gegenüber 12–14 m): bei HessenForst nachfragen.
- FVA-Versuch Bu 241: Zielstärke 65 cm (Informationsblatt) gegenüber 60 cm (Versuchsprogramm).
- Hessenmöller et al. 2018: Zielvorräte 296–388 m³/ha (Abstract) gegenüber höchstens 377 m³/ha (Tab. 1, S. 673).
- Kosten von Femel- und Saumschlag und Mehraufwand der Überführung; Erfolgs- und Ausfallquoten von Naturverjüngung, Saat und Pflanzung; Saatmengen je ha.
- Kritik, Zieldurchmesserernte schade der genetischen Vielfalt (TAB-Bericht S. 73), an Primärstudien prüfen.
- Übrige Aussagen in `waldbau/dauerwald.md` aus Engel, ANW, HessenForst, FVA, TAB und Knoke sind nur stichprobenhaft geprüft (ANW 10 %, WSL 6–12 Jahre, Knoke +25/+35 %, Pignatti 1884 stimmen); vollständig gegenlesen.
- Herkunftsempfehlungen Thüringen (`thueringenforst-2026-herkunftsempfehlungen`): Inkrafttreten widersprüchlich (Text nennt 2018, Titelblatt Stand 01.07.2026; S. 10); Anwuchs- und Ausfallunterschiede zwischen empfohlenen und ungeeigneten Herkünften quantitativ belegen (`waldbau/herkunftswahl-vermehrungsgut-thueringen.md`).

### 4.2 Plenterwald und Dauerwald (Daten)

- Fläche (5.000/10.000 ha, siehe 2.2) und Alter der geregelten Plenterwirtschaft (rund 200 Jahre gegenüber 140 im Hainich bzw. 250 im Dün).
- Hessenmöller et al. 2018: Bezugszeitraum des Zuwachses der Genossenschaft Hainich (7,4 m³/ha/Jahr, nur „2004“).
- Drößler 2015 und 2025 widersprechen sich (Flächen, Vorräte 2000, Höhenlage, Eingriffsabstand; die Lochhieb-Angabe ist bestätigt). AFZ-Druckfassung 2025 einsehen.
- Hümpfershausen (Rhön) und Bayerischer Wald (Versuchsfläche Bodenmais 130): frei zugängliche Vorrats- und Zuwachsdaten.
- Betriebsrechnung (Deckungsbeitrag je ha) für Thüringer Buchenplenterwälder; begutachtete Vergleichsstudie zur Wirtschaftlichkeit auf gleichen Standorten.
- q-Wert der Gleichgewichtskurven für Schweizer und Schwarzwälder Flächen beziffern.
- Rechtsgrundlage der Bindung der Hainich-Genossenschaften an die Plenterwirtschaft (Natura-2000-Managementplan, § 3 Abs. 2 ThürNPHG, Satzungen).
- Folgen der Dürrejahre ab 2018 für Buchen-Dauer- und Plenterwald.

### 4.3 Rewilding und Referenzprojekte

- Nationalpark Hainich: Zonenverordnung amtlich (siehe 1.1); Verhältnis „Ganzjahresbeweidung“ (750 ha) zu § 13 Abs. 1 ThürNPHG; Wildtiermanagement; Forschungsergebnisse; Kritik von Nachbarn; aktueller Totholzvorrat nach 2012.
- Hohe Schrecke: Waldfläche 6.500 oder 7.500 ha; ist der Kauf der rund 1.000 ha abgeschlossen (Jahresbericht 2025, PDF-S. 13 und 25)? Unabhängige Quelle (BfN-Projektdatenbank Naturschutzgroßprojekte); Ergebnisse der Holzkäfer-Untersuchungen.
- NBS 2030: Bezugsjahr und Methode der Werte 0,6 % Wildnis und 3,1 % NWE; Thüringer Stand. WBW 2021 nennt rund 3 % streng geschützte Waldschutzgebiete nach Engel 2019 (S. 105).
- Naturschutzfachliche Gegenposition zur aktiven Anpassung aus Primärquelle: BfN-Positionspapier 2020 (vom WBW 2021, S. 111, referiert und kritisiert) lesen und in `rewilding/wildnisziele-nbs.md` sowie `klima-schaeden/baumarteneignung-klimawandel.md` gleichrangig darstellen.
- DBU Naturerbe: Fläche rund 70.000 ha (2022) gegenüber 63.058 ha (2026); Artenvielfaltsstudie im Original.
- Königsbrücker Heide: Prozessschutzanteil 80 % gegenüber „mehr als 75 %“; Bezug des Kastens mit 10.208 ha.
- Großweidetiere: Gelten Heckrind und Wasserbüffel als „Rinder“ im Sinne der ViehVerkV? ViehVerkV für Wisente in Gehegen? Landesrecht zur Waldweide und zu Gatterwild; Tierseuchenrecht.
- Wisent Rothaargebirge: Rechtskraft der Urteile und aktuelle Tierzahl (die Urteile des OLG Hamm vom 15.07.2021 und der Volltext VG Arnsberg 8 K 4192/22 sind inzwischen gelesen).
- Oostvaardersplassen: Entscheidungen des Raad van State zur Obergrenze; Bestände nach 2018.
- Wildnisfonds: Jahresbudget 2026, Richtlinientext vom 24.06.2019, Kaufpreise je ha; Bundesprogramm Klimawildnis (Steckbrief `bmuv-2024-frl-klimawildnis` vorhanden, in Runde 2 nicht gelesen) in `oekonomie/vertragsnaturschutz-nutzungsverzicht.md` einarbeiten.
- Amtliche Definitionen von „Naturwaldreservat“ und „Flächenstilllegung“ (Bund, Thüringen).
- Knepp: begutachtete Studien; Tierbesatz je ha; Widerspruch 96 ha gegenüber 1,3 Mio. m².
- Oderdelta und Rewilding-Europe-Gebiete: unabhängige Quellen; Bärenbestand Zentralapennin (65 gegenüber 73–88); Rechtsform von Rewilding Europe; Fläche Oder-Delta (450.000 oder über 470.000 ha).

### 4.4 Totholz, Habitatbäume, Arten

- ~~Thüringer Habitatbaum- oder Alt- und Totholzkonzept von ThüringenForst (bisher nur „Hochstuppenerlass“ 2024 ohne Mengen)~~ – teilweise: Der PEFC-Bericht 2015 (S. 126) nennt das Habitatbaum- und Totholzkonzept für den Staatswald (TMLFUN 2009) mit Mindeststandard 3 Habitatbäume und 2 Totholzstämme je ha; eingearbeitet in `oekologie/habitatbaeume-mikrohabitate.md` (Berichtigung) und `oekologie/totholz-mengen.md`, Kennzahlen `pefc15-habitatbaeume-mindeststandard`, `pefc15-totholzstaemme-mindeststandard`. Offen: Konzept selbst lesen, Geltung nach 2015 und Verhältnis zum „Hochstuppenerlass“ 2024 klären.
- Totholz Thüringen: Zunahme 2012–2022 8,95 m³/ha (FFK) gegenüber 8,1 m³/ha (PEFC); Eichentotholz 1,1 gegenüber 1,2 m³/ha. BWI-Originaltabellen (siehe 1.2). Hinweis (19.12.2026): Der PEFC-Bericht 2015 veröffentlichte für 2012 20,0 m³/ha und je Eigentumsart andere Werte als die FFK-Vorperiode (z. B. Privatwald 17,5 statt 15,9 m³/ha, S. 124–125); das spricht für neu berechnete BWI-3-Werte in der BWI-4-Auswertung. Am Thünen-Portal bestätigen.
- Hessische Naturschutzleitlinie: Bezug der Totholz-Zeitreihe 12,3 / 25,5 / 39,4 m³/ha (Staatswald oder ganz Hessen?).
- Nolet et al. 2018: Klammerzahlen im Abstract (23 bzw. 16) am Volltext klären; Larrieu et al. 2018 (Green-OA-Fassung) lesen.
- Stellungnahme der Wissenschaftlichen Beiräte beim BMEL 2020 („Wege zu einem effizienten Waldnaturschutz“) lesen.
- Zersetzungsdauern von Buche, Eiche, Fichte; Entstehungsraten von Mikrohabitaten für die Simulation.
- Auerhuhn: Lage im Thüringer Schiefergebirge, Bestände nach 2016, russische Auswilderungen 1999–2003.
- Schwarzstorch Sachsen (Sachsenforst 2022): Autorenschaft klären, dann Steckbrief.
- ~~Rote-Liste-Status Thüringen 2021 für alle Waldarten (siehe 1.2)~~ – erledigt für 290 von 309 Namen (`arten/rote-liste-thueringen-waldarten.md`). Offen bleiben bundesweite Kategorien der Brutvögel und xylobionten Käfer (Online-Vogelliste des Rote-Liste-Zentrums zeigte keine Kategorien).
- Thüringer Status der in der Gesamttabelle 2021 fehlenden Käfer: Hirschkäfer, Kurzhornschröter, Kopfhornschröter, Eremit, *Cucujus cinnaberinus*, *Limoniscus violaceus*, *Rhysodes sulcatus*, *Carabus menetriesi*. Klären, ob es für Hirsch- und Blatthornkäfer 2021 keine Thüringer Liste gab (Inhaltsverzeichnis des Naturschutzreports 30 prüfen) oder ob sie anders benannt sind.
- Synonymie prüfen: *Gloeoporus pannocinctus* ↔ *Ceriporiopsis pannocincta*, *Aconitum vulparia* ↔ *Aconitum lycoctonum* ssp. *lycoctonum*, *Festuca rupicola* ↔ Sippen der Thüringer Liste; fünf Pilze aus Tab. 9 des Hainich-Pilzbandes fehlen in der Gesamttabelle.
- Hartholzaue: Rote Liste 2021 führt Biotoptyp „Hartholzauenwälder“ und Querco-Ulmetum als ausgestorben (vor 1900), die LRT-Steckbriefe beschreiben 91F0 in Thüringen. Teilweise geklärt (19.12.2026): Laut PEFC-Bericht 2015 (S. 99) wird 91F0 in Thüringen nicht mehr ausgewiesen, weil die Altkartierung bei der Überprüfung nicht bestätigt wurde (eingearbeitet in `waldtypen/ueberblick-wuchsgebiete-thueringen.md`); `waldtypen/auenwaelder-91e0-91f0.md` ergänzt. Weiter offen: Klären, ob heute Flächen als 91F0 gemeldet sind und nach welchen Kriterien die Liste bewertet (Kapitel Biotoptypen und Pflanzengesellschaften des Naturschutzreports lesen).
- Bedeutung des Zeichens „#“ hinter Biotoptypnamen der Gesamttabelle (Legende erklärt es nicht).
- Kapiteltexte des Naturschutzreports 30 zu Pilzen, Moosen, Gefäßpflanzen, Käfern, Pflanzengesellschaften und Biotoptypen (Begründungen für Änderungen) wurden nicht gelesen.
- Feuersalamander (Thüringer Kategorie 2021 jetzt bekannt: 3; laut Roter Liste bis 2021 kein Bsal-Befall in Thüringen): Thüringer Verbreitung, Bsal-Nachweise oder -Monitoring nach 2021, Ergebnisse des BPBV-Projekts 2011–2017; Larvenzahl, Larvenzeit, Höchstalter aus begutachteter Primärquelle (Werte stehen auf „schaetzung“).
- Hainich-Käfer und -Pilze: Rote-Liste-Kategorien der Pilze in Tab. 9 des Pilzbandes (Spaltenzuordnung unklar); Thüringer Holzkäfer-Monitoring.
- Gilt der Wildschaden-Wert von Förster (bis 95 % Artenverlust, Steinholz Quedlinburg, 1975/76) über Sachsen-Anhalt hinaus? Mit neueren Daten gegenprüfen.
- Nicht nachgeprüft: Steckbriefe `mueller-2005-urwaldreliktarten` (115 von 1.377 Arten) und `droessler-2025` außer der Lochhieb-Angabe.
- Bauhus et al. 2024, S. 14 (Wildverbiss) und die Ergänzungen anderer Blöcke in den Steckbriefen FFK und PEFC gegenlesen.
- PEFC-Bericht 2015 (Steckbrief `pefc-thueringen-2015-waldbericht`): Totholzziel Staatswald ≥ 22 m³/ha (S. 127) und Stilllegungsziel +7.000 ha in zehn Jahren (S. 138) mit dem Stand 2025 abgleichen; Fläche mit natürlicher Waldentwicklung nach 2013 (15.632 ha) suchen.

### 4.5 Wild und Jagd

- Saarland § 5 SJG (Eigenjagd) amtlich (siehe 1.1); Regeln zur Unterbrechung des Flächenzusammenhangs (Wege, Gewässer) zwischen den Ländern vergleichen. Hinweis Brandenburg: Die 100-m-Regel der BbgJagdDV ist Voraussetzung für die Absenkung auf 75 ha, keine allgemeine Regel zum Flächenzusammenhang; `wild-jagd/eigenjagdbezirk-mindestgroessen.md` daraufhin prüfen.
- Hessen: HJagdG tritt mit Ablauf des 31.12.2027 außer Kraft; Nachfolgeregelung verfolgen.
- Thüringer Jagdzeiten: Wurde die 2026 angehörte Vierte Änderungsverordnung zur ThürJZVO verkündet? Wird die ThürVSRVO über den 31.03.2027 hinaus verlängert?
- Forstliches Gutachten: Ergebnisse 2022 je Kreis und Baumart; Verfahren nach Streichung des dreijährlichen Gutachtens aus § 32 ThJG (ab 13.01.2026).
- BWI-2022-Verbisstabelle je Baumart amtlich lesen (Verbisswert etwa 25 % bisher nur aus Bauhus et al. 2024).
- Jagdpachtpreise im Thüringer Gemeinschaftsjagdbezirk und Ausschüttung durch Jagdgenossenschaften (Erhebungen der unteren Jagdbehörden, Landesjagdverband); bisher nur MV-Landeswald 25 €/ha·a (`oekonomie/jagdpacht-erloese.md`, offen). Stand 19.12.2026: Für Thüringen sind nur Untergrenzen belegt – Mindestentgelt Pirschbezirk im Landeswald 6 €/ha·a netto (DO Jagd 2013, Drs. 6/4860, Anlage 5b; `rn-kosten-pirschbezirk-entgelt-min-th`) und Mindestgebot der Stadt Gera 10 €/ha·a zzgl. MwSt. (2026; `rn-kosten-jagdpacht-mindestgebot-gera-2026`). Erzielte Pachtpreise fehlen weiter; eine Kleine Anfrage dazu wurde nicht gefunden. Der Parametersatz führt `jagdpacht_preis` als Spanne 6–25 €/ha·a (Güte C).
- Wildbret: aufgebrochene Wildkörpergewichte für Reh, Rot- und Schwarzwild aus amtlicher Quelle, Ankaufspreise des Wildhandels, Thüringer Preislisten, Kosten der Trichinenuntersuchung und Kühlung (`oekonomie/wildbret.md`).
- Aktuelle Kosten für Zaun und Einzelschutz (bisher Preisstand 2012 BW).
- Gemessene Wilddichten und Zuwachsraten in Thüringen; Jagdstrecken ab 2023/24; Fallwild in Drs. 7/7755; Rehwild-Summen aus 2.856 von 2.902 Zeilen (Drs. 7/8489).
- Jagdmethoden (`wild-jagd/jagdmethoden.md`, offen): Studien zu Aufwand, Wirksamkeit, Störung und Sicherheit.
- Wolf und Luchs: Zahl ausgewilderter Luchse seit 2024, Schalenwildmonitoring Göttingen, Thüringer Wolf-Managementplan, § 22d BJagdG am Gesetzestext bestätigen, deutsche Studie zur Wirkung auf Verbiss.
- Thüringer Verordnung über übliche Schutzvorrichtungen nach § 45 Abs. 5 ThJG: gezielt suchen (Portalsuche fand keine).
- WBW 2021 (S. 87, S. 134) fordert Jagdgesetzänderungen, damit Waldbesitzende Wildbestände so anpassen können, dass sich alle Baumarten ohne Schutz verjüngen. Gegenposition von Jagdverbänden (DJV, Landesjagdverband Thüringen) aus Primärquellen belegen; Stand der Thüringer Jagdgesetznovelle dazu prüfen.
- Dienstordnung Jagd der Landesforstanstalt (Stand 2013): noch gültig? Verpachteter Anteil der Landesjagdfläche.

- Thüringer Verbiss- und Schälinventur: Landesmittel liegen nur für 2007, 2010 und 2013 vor (PEFC-Bericht 2015, Tab. 4.37–4.40, eingearbeitet in `wild-jagd/wildeinfluss-verjuengung.md`); spätere Inventuren (zuletzt 2022) beschaffen. Ziele 2025 (Schäle Fichte/Buche < 1 %, Verbiss Mischbaumarten < 25 %) sind mit den BWI-4-Verbisswerten des Berichts 2025 nicht prüfbar.

### 4.6 Klima, Baumarteneignung, Schäden, Großereignisse

- Waldzustandsberichte Thüringen 2023–2025 (siehe 1.2).
- Befallsmeldungen der Forstämter gegenüber amtlicher Schadholzstatistik (2024: 3,5 Mio. Fm Befall gegen 4,27 Mio. m³ Insektenholz): Erhebungslogik beschreiben.
- Thüringer Schadholz nach Ursache 2018 und 2019 aus der TLS-Datenbank (NT000542 beginnt 2020).
- Kiefernschädlinge: Thüringer Monitoringdaten zu Forleule, Kiefernspinner, Kiefernspanner (Winterbodensuche) und die verwendete Forleulen-Schwelle; Ausmaß der Nonnen-Massenvermehrung 1994–1996; Schadholzmengen für Kiefernprachtkäfer, Diplodia und Buchenprachtkäfer.
- Laubholz: neue Thüringer Schadholz- oder Flächenzahlen zum Eschentriebsterben (bisher Brandenburger Vergleichswerte), zur Rußrindenkrankheit (Ahornwerte aus Bayern) und zum Buchenkomplex nach 2019.
- Schwammspinner 2020: Fläche, Mittel und Kosten der Thüringer Pflanzenschutzmaßnahme; Fraßflächen der Ausbrüche 2005, 2009, 2012, 2019/2020 als Zahl (nur Grafiken gefunden).
- Kosten für Monitoring, Sanierung, Köder, Absaugen und Luftausbringung in Thüringen (bisher nur ein Saarländer Einzelfall, 2.151,52 €); Häufigkeit behördlicher EPS-Anordnungen.
- Rechtsfragen Schadfaktoren: OVG Saarland 2 A 138/22 (Kostenbescheid) lesen; Thüringer Ordnungsbehörden- und Biozidrecht zum EPS; Zuständigkeit für Genehmigungen nach § 18 PflSchG in Thüringen; aktuelle BVL-Zulassungen für den Forst.
- Mäuse: Thüringer Winterschäden und vollständige Zeitreihe seit 1981 als Zahlen (bisher Grafik); Kosten der Köderausbringung; Einfluss von Mastjahren.
- Spätfrost: Thüringer Schadflächen-Zeitreihe; Temperaturschwellen je Baumart.
- Schnee-, Duftbruch und Eisanhang in Thüringen 1990–2019 (Landesstatistik erst ab 2020); H/D-Schwellen je Baumart als Zahlen.
- Ausbruchshäufigkeiten für die Simulation sind eigene Ableitungen aus wenigen Ereignissen (schaetzung); bessere Datengrundlage suchen.
- Friederike: bundesweite Schadholzmenge; Vivian/Wiebke und Lothar: Windgeschwindigkeiten, Holzpreise; Fichtenpreisreihe 2018–2024 für Thüringen.
- Artbewertungen (Klimahüllen) für Thüringen (Elsbeere, Linde, Roteiche).
- Douglasie: Der WBW 2021 ordnet sie nach Vor et al. (2015) als „geringes, steuerbares Risiko“ ein (eigene Gruppe), `nichtheimische-baumarten.md` gibt Vor et al. mit „nicht invasiv“ wieder. Tab. 1 bei Vor et al. erneut lesen und angleichen.
- Möhring et al. 2021 (Schadensbewertung 2018–2020, 12,75 Mrd. €) im Original lesen; bisher nur über WBW 2021, Tab. 2, S. 53.
- Länderschätzung 2018–2020 (176,8 Mio. Efm, 284.500 ha; BMEL 2020) gegenüber Einschlagsstatistik (rund 138 Mio. m³ o. R.) und Thonfeld (295.000 ha): BMEL-Quelle selbst lesen.
- Douglasie und Roteiche: Unionsliste nach VO (EU) 1143/2014, Verordnung nach § 54 Abs. 4 BNatSchG; § 40 BNatSchG am aktuellen Gesetzestext.
- Waldbrand Brandenburg 2018/2022 (Falkenberg 422 gegenüber 1.050 ha; Brandzahl 2022: 521, 507, 523) und Sächsische Schweiz 2022 (tschechische Quellen, Brandursache).
- Thonfeld 2022: Pixelzählung 501.361 ha gegenüber Stichprobe 643.735 ± 120.726 ha (beide nennen).
- Buchdrucker-Gradtagsumme (1.114) aus PHENIPS errechnet; Thüringer Phänologiedaten suchen.
- Nicht mit eigenem Download geprüft: Steckbriefe `dwd-2024-klimareport-mitteldeutschland` (nur S. 22 und 28), `struve-2020-mitteldeutsches-kernensemble`, `dwd-2026-gebietsmittel-bundeslaender`, `arenhoevel-2017-fichte-thueringen`, `tls-2026-schadholz-ursachen`, `dwd-2026-cdc-opendata`.
- **Ausfallraten (Nachrecherche 19.12.2026, `klima-schaeden/ausfallraten-fuer-die-simulation.md`):**
  - Thüringer Schadholz nach Ursache vor 2020: die TLS-Tabelle NT000542 beginnt 2020; GENESIS-Tabelle 41261-0012 (Schadholz nach Ländern und Ursachen) ließ sich ohne Anmeldung nicht abfragen. Ohne die Jahre vor 2018 bilden die Thüringer Raten (`rn-schadholz-*`, `rn-wind-*`, `rn-insekten-*`) nur die Kalamitätsphase 2020–2025 ab.
  - Befallsrisiko der Fichte nach Alter, Höhenlage und Trockenheit: kein frei lesbares Modell gefunden; Thüringer Waldzustandsberichte gesperrt (siehe 1.2).
  - Überlebensmodelle im Original nicht gelesen: Staupendahl und Zucchini (2011; Weibull-Parameter bisher nur aus der Dokumentation eines R-Pakets, Kennzahlen `rn-weibull-*`, Status schaetzung), Griess et al. (2012), Brandl et al. (2020) – Repositorien durch Bot-Schutz gesperrt. Originale lesen, dann die Weibull-Parameter bestätigen oder ersetzen.
  - Auswertung der Kyrill-Schäden in Thüringen (Clasen et al. 2008) nicht gefunden; der Flächenanteil 2,1 % (`rn-kyrill-flaechenanteil-holzboden-th`) ist eigene Rechnung.
  - Ausfall von Kulturen in den Dürrejahren 2018–2020 in Prozent: keine Thüringer Zahl; bisher nur der Versuch Oldisleben 2012/13 (`rn-anwuchs-oldisleben-*`).
  - Kalamitätsanteile am Einschlag nach Betriebsgröße (Testbetriebsnetz): im Bundesbericht nicht ausgewiesen.

### 4.7 Ökonomie (Zuwachs, Preise, Kosten, Förderung, weitere Einnahmen)

- Thüringer Sortimentspreise (Fichte B/C 2b+, Buche, Eiche) und Holzerlöse im Privat- und Körperschaftswald; teilweise: grobe Sortimentsmittel des Staatswalds 2010–2013 (Stammholz, Industrieholz lang/kurz je Baumart, ohne Güte und Stärke) aus dem PEFC-Bericht 2015, S. 152, in `oekonomie/holzpreise-thueringen.md`. Für die Zeit nach 2013 geprüft ohne Erfolg: Geschäftsberichte 2015–2024, ThüringenForst-Webseiten, PEFC-Waldbericht 2025, Landtagsdrucksache Holzindustrie, Heft des Waldbesitzerverbands. Umsatzsteuer und Lieferbedingung der Sachsen-Anhalt-Preise klären.
- Thüringer Unternehmerpreise im Privatwald für Holzernte (nach Verfahren), Pferderückung, Pflanzung, Wegebau; Eintrag `oekonomie/holzernte-und-kulturkosten.md` (schaetzung) danach anheben.
- Erträge und Kosten im Thüringer Kleinprivatwald (keine Erhebung); bayerische Werte 2020 und 2021 lesen; Anteil bewirtschafteter Kleinprivatwaldfläche (`oekonomie/reinertraege-kleinprivatwald.md`, schaetzung).
- Klimabedingte Zuwachskorrekturfaktoren für Thüringen; amtlich verwendete Ertragstafeln (z. B. für den Ertragstafelvorrat nach § 24 ThürWaldG); Zuwachs nach Eigentumsart, Altersklasse, für Douglasie und Tanne; Fehlerrahmen der BWI-Werte.
- Förderung: KWM PLUS – Schwellen der Anlagen A-1, A-2, A-4 bis A-8, Berechnungsanlage Modul B, Fortführung nach 31.12.2026; Thüringer Waldumweltmaßnahmen – Sätze aus Anlage 3, Annahme von Erstanträgen; Landesprogramm Extremwetter; Hinweisschreiben 05.02.2026; Fördersätze für Anträge ab 1.10.2026; Nachfolge für FRL A 2.4 (bodenschonende Holzernte, befristet bis 31.12.2026); gelten 10,40/5,60 €/fm nur für das Pferd (eigene Auslegung aus Nr. V.2)?
- Windenergie: Ausgang der Normenkontrolle gegen das 4. ÄndG ThürWaldG (März 2024) vor ThürVerfGH und BVerfG; Evaluierungsbericht nach § 67 ThürWaldG (fällig 31.12.2026, am 19.12.2026 nicht auffindbar); Stand der Regionalpläne; typische private Pachtverträge; Verträglichkeit mit KWM und Ökopunkten.
- Ökokonto: Ist die Thüringer Kompensationsverordnung nach § 6 ThürNatG erlassen (2023/2024 in Vorbereitung)? Ökopunktpreise in Thüringen (Flächenpool ThüringenForst, Stiftung Naturschutz); Ersatzzahlungen nach § 6 Abs. 9 ThürNatG (`oekonomie/oekokonto-ausgleich.md`, offen).
- CO2: belegte WKS-Zertifikatspreise (ex-ante, ex-post); Zertifikate je ha bei Methode M02; unabhängige wissenschaftliche Bewertung des WKS; Kombinierbarkeit mit KWM/KWM PLUS (`oekonomie/co2-klimaschutzprojekte.md`).
- Bestattungswald: Entgeltmodelle, Erlöse je ha, Ruhezeiten und Vertragslaufzeiten Thüringer Waldfriedhöfe (`oekonomie/bestattungswald.md`, offen).
- Brennholz: Selbstwerber- und Flächenlospreise von ThüringenForst oder FBG; Brennholzertrag je ha bei Durchforstung; verlangen Thüringer Forstämter einen Motorsägenschein (`oekonomie/brennholz-selbstwerbung.md`, offen).
- Betreuungsentgelte von ThüringenForst außer 5. DVO; Mitgliedsbeiträge Thüringer FBG (teilweise 19.12.2026: Einzelbeispiel FBG Vogtland, Beitragsordnung 2006, `rn-kosten-fbg-*`; Waldbesitzerverband `rn-kosten-wbv-th-*`); Kosten einer PEFC-, FSC- oder Naturland-Teilnahme (teilweise: PEFC-Gebührenordnung 2026 `rn-kosten-pefc-*`, FSC nur Schätzung `rn-kosten-fsc-gruppe`, Naturland offen); zertifizierte Fläche in Thüringen (Stand Oktober 2014 belegt: 356.230 ha PEFC = 69 %, 619 Teilnehmer, Kennzahlen `pefc15-zertifiziert-*`; aktueller Wert und FSC-Fläche fehlen).
- Nicht selbst geprüft (andere Blöcke): PEFC-Waldbericht S. 88 (100.000 ha KWM-Teilnahme), BGH KVR 38/17, Steckbrief `tls-2025-pm-holzeinschlag-2024` (82 % Schadholz 2024), FNR-Meldung zu KWM (Pressemitteilung der Ministerien lesen).
- Honorierung von Ökosystemleistungen: Hat der Bund den WBW-Vorschlag einer zustandsbezogenen, gestuften Honorierung der Angepasstheit (WBW 2021, S. 127, S. 146) umgesetzt oder verworfen? Verhältnis zum KWM; aktuelle Förderzahl je ha im Privatwald (WBW nennt 9 €/ha für 2017, nur Privatwald > 200 ha).
- Erholungsleistung: Elsasser et al. 2021 (211 €/ha Zahlungsbereitschaft) und Dög et al. 2016 (13 €/ha Kosten) im Original lesen. Teilweise erledigt am 21.12.2026: Elsasser u. a. 2021 nennen als Mittel der Kreise 9,9 Tsd. €/km² im Jahr, die 211 €/ha stehen so nicht im Artikel; die 13 €/ha entsprechen nur dem verbuchten Erholungsaufwand im Körperschaftswald (2011: 12,59 €/ha), die Gesamtbelastung durch Schutz und Erholung liegt bei 45–52 €/ha. Stellen, die die alten Werte nennen, sind noch anzupassen.
- Abweichungen in `oekonomie/zuwachs-und-nutzung-bwi4.md` beobachten (Zuwachs 9,4 gegenüber 9,23 m³/ha/a; Ursachen des Zuwachsrückgangs).
- PEFC-Bericht 2015: Abgrenzung des Durchschnittserlöses 2004–2013 (Tab. 4.50, S. 148: 2013 59,0 €/fm, Erntekosten 23,00 €/fm) gegenüber der Lageberichtsreihe ab 2015 („ohne Selbstwerbung“) klären, bevor beide als eine Zeitreihe genutzt werden.
- Beförsterung 2014: PEFC-Bericht 2015 (S. 48) 9.684 Verträge / rund 183.000 ha, Landtagsantwort Drs. 7/8940 für 2014 zusammen 9.116 Verträge / 175.300 ha; Stichtage klären (`alltag/betreuung-thueringenforst-fbg.md`).
- Waldgenossenschaften: „ca. 400“ (PEFC 2015, S. 52, für 2010 und 2014) gegenüber 326–336 (Geschäftsberichte 2018–2024); klären, ob Auflösungen oder ungenaue Schätzung.
- Kleinprivatwald bis 20 ha: rund 130.600 ha / 58 % (BWI 3 nach PEFC 2015, S. 27) gegenüber 126.888 ha / 50,8 % (BWI 4 nach PEFC 2025); prüfen, ob beide Berichte dieselbe Auswertung (Besitzgrößenklassen der BWI) verwenden.
- ThüringenForst-Downloads (19.12.2026, Steckbriefe `thueringenforst-2016-avzb-holz`, `thueringenforst-2025-agb-forstbetriebsarbeiten`): Gibt es eine neuere Fassung der AVZB als die ab 01.09.2016? Werden die AVZB bei Holzverkäufen für Privatwald nach § 35 ThürWaldG vereinbart? Anlagen der AGB-TH-Forst (Vertragsstrafen-Anlage, Leistungsbeschreibungen) fehlen in der Download-Datei; beim Vertragspartner anfordern.
- Laubholz-Umrechnung Rm in Fm: AVZB (0,65/0,58/0,56) weicht von der RVR (0,70/0,65/0,60) ab; Ursache klären (`oekonomie/holzsortierung-rvr.md`).
- Förderrichtlinie Forst 2025 auf ausdrückliche Bindung an die Herkunftsempfehlungen prüfen (bisher nur Aussage der Herkunftsempfehlungen, S. 8).
- **Umsatzsteuer fehlt bei mehreren neuen Preisen (Nachrecherche 19.12.2026):** Thüringer Submission Eiche (`pk-submission-th-*`), Brennholz an den Lagerplätzen (`pk-brennholz-th-*`), Saatgutpreise (`pk-saatgut-th-*`), Verbandsspannen II/2022 (`pk-holzpreis-th-wbv-*`, auch Lieferort fehlt), Vergabewerte Gebirgsharvester, Baggerharvester und Kulturpflege 2025 (`pk-erntekosten-th-*-2025`, `pk-kulturpflege-th-unternehmer-2025`), FBG-Gruppentarif Haftpflicht und Waldbrand (Steuer, Versicherer, Selbstbehalt nicht genannt). Für die Simulation netto oder brutto festlegen, sobald die Quelle es sagt; bis dahin im Hinweis des Parameters vermerkt.
- **Ertragstafeln und Wachstum (Nachrecherche 19.12.2026, `waldbau/wachstumsmodelle-ertragstafeln.md`):** Welche Ertragstafeln und Bonitierung nutzt ThüringenForst in Forsteinrichtung und Waldbewertung? (Anfrage bei FFK Gotha zur Wiedervorlage vorgemerkt, nicht gestellt.) Thüringer BWI-Zuwächse 2002–2012 und 2012–2022 für Tanne, Lärche, Douglasie, Edellaubholz und Birke (Thünen-Ergebnisdatenbank, Abfrage gelang nicht). Klimafaktoren für Thüringen aus BWI-Trakten gegen Tafel; Projektionen unter mäßigeren Szenarien als RCP 8.5 und für Douglasie, Tanne, Lärche. Frei lizenzierte Tafeln für Tanne, Lärche, Edellaubholz und Birke. Aktuelle Lizenz des ForestSimulators und Bezugsbedingungen von SILVA. Ein frei nutzbares Einzelbaum- oder Dauerwaldmodell ohne GPL-Bindung fehlt; die Modellgleichungen der NW-FVA sind nur unter CC BY-ND dokumentiert und dürfen nicht bearbeitet übernommen werden.
- **Kosten (Nachrecherche 19.12.2026, `oekonomie/holzernte-und-kulturkosten.md`, `oekonomie/kostensaetze-thueringen.md`, `verfahren/seilkran-steilhang.md`):** Thüringer Unternehmerpreise für Harvester auf befahrbaren Flächen, motormanuelle Ernte mit Seilschlepper, Pferderückung, Pflanzung, Zaunbau und Wegebau (die europaweiten Vergaben nennen Werte nur für Seilkran, Gebirgsharvester und Kulturpflege; Pflanzungsverträge ohne Mengen); Seilkrankosten im Privatwald und bei kleinen Mengen; Kostenverlauf nach Holzmenge je Trasse; Thüringer Pflanzenpreise (Forstbaumschule Breitenworbis); Jungbestandspflege und Wertästung; Holzernte im Dauerwald gegenüber Schlagverfahren; Anteil Neubau und Ausbau in den Staatswaldzahlen zum Wegebau.
- **Holzpreise (Nachrecherche 19.12.2026):** Thüringer Sortimentspreise 2023–2026 (frei nur Verbandsspannen II/2022, Hochpreisquartal); Submissionsmittel anderer Baumarten als Eiche; Holzerlöse im Privat- und Körperschaftswald; welche der abweichenden Staatswald-Vorjahreswerte (2016, 2020) endgültig sind (siehe 2.3).

### 4.8 Waldkauf, Nebenkosten, Steuern

- § 17 ThürWaldG: Übt die Landgesellschaft das forststrukturelle Vorkaufsrecht wieder aus (letzter Beleg Notarkammer 8.4.2025)? Verordnung nach Abs. 3 Satz 13 suchen. Kennzahlen `kauf-thuerwaldg-vorkauf-mindestflaeche` und `-verwendungsfrist` (umstritten).
- Verbleib des Entwurfs Thüringer Agrar- und Forstflächenstrukturgesetz (Drs. 7/9113) und Stand des Ersten Thüringer Entlastungsgesetzes (Drs. 8/2487, 8/3762).
- Freigrenzen nach Grundstückverkehrsrecht an den aktuellen Landesgesetzen prüfen: 15 Kennzahlen `kauf-freigrenze-grdstvg-*` stehen noch auf DNotI-Stand 2019 (schaetzung; Niedersachsen trägt inzwischen einen `verweis` auf den amtlich gelesenen Wert 0,5 ha); Brandenburg ist nur in einer nicht amtlichen Lesefassung gegengelesen. Offen besonders Thüringen (0,25 ha nur bis Ende 2023 bestätigt), Hessen (auch siedlungsrechtliches Vorkaufsrecht), Bremen, Hamburg, Schleswig-Holstein, M-V, Berlin, Sachsen (0,5 / 1 ha), Sachsen-Anhalt.
- Niedersachsen: Wird der Verzicht auf das Vorkaufsrecht nach § 59b NWG über den 31.12.2026 verlängert?
- Grunderwerbsteuersätze aller Länder 2026 (siehe 3).
- ~~Neuere Thüringer Waldpreise: Immobilienmarktberichte 2021–2026 (Reihe endet 2019)~~ und ~~Flächen- und Geldumsatz Wald~~ – Kaufpreiskennzahlen (Median, Mittelwert, Perzentile, Fallzahl) und Umsätze 2012–2025 aus den Umsatz- und Preisübersichten 2022 und 2026 (Steckbrief `gutachterausschuss-th-2026-umsatz-preisuebersichten`), eingearbeitet in `kauf/waldpreise.md`, Kennzahlen `kauf-imb-*` in `zahlen/kauf-waldpreise-thueringen.json`. Korrigiert: Landesmedian 2019 0,57 statt 0,58 EUR/m², Kreisspanne 2019 0,435–1,39 statt 0,44–1,99 EUR/m² (Weimar 1,39 aus 2 Fällen); Seitenangaben des Berichts 2020 (93 %/Zehnjahresmittel S. 4-32, Diagramm 4-26 S. 4-31).
- Waldpreise Thüringen, neu offen: (a) Gilt die Abgrenzung „nur Wald mit Bestand“ (Bericht 2020, S. 4-29) auch für die Tabellen 2022/2026? Erläuterungen der Online-Übersicht oder Herausgeber fragen. (b) ~~Aktuelle Bodenrichtwerte forstwirtschaftliche Fläche (Stichtage nach 31.12.2018) über BORIS-TH bzw. Geoportal~~ – alle Stichtage 2008–2026 über den BORIS-TH-WFS ausgewertet (Steckbrief `gdi-th-2026-boris-th-bodenrichtwerte`, Eintrag `oekonomie/bodenrichtwerte-forst-thueringen.md`, Kennzahlen `brw-*` in `zahlen/bodenrichtwerte.json`; Abgleich mit Bericht 2020, Tab. 7-2, stimmig). (c) Preise für Wald ohne Bestand nach 2019. (d) Preise größerer Flächen und ganzer Forstbetriebe; Bestandeswert (Vorrat, Alter, Kalamitätsflächen) als Preisbestandteil. (e) Art der großen Verkäufe Schmalkalden-Meiningen 2023/2024 (2.500 bzw. 1.026 ha) und Saale-Orla-Kreis 2020 (1.158 ha). (f) Ursachen des Kreisgefälles (bisher nur beschrieben).
- Bodenrichtwerte Wald Thüringen, neu offen (`oekonomie/bodenrichtwerte-forst-thueringen.md`): (a) Gelten die forstlichen Bodenrichtwerte ausdrücklich „ohne Aufwuchs“? Das Merkmal ist im WFS leer; Erläuterungen der Gutachterausschüsse bzw. den Immobilienmarktbericht 2026 lesen (tlbg.thueringen.de lag hinter einer Captcha-Sperre). (b) Warum hat Erfurt keinen forstlichen Bodenrichtwert? (c) Zahl der Kauffälle hinter den kreisweit einheitlichen Werten, Umrechnungskoeffizienten (z. B. Flächengröße). (d) Gibt es neben dem WFS Shape-Downloads je Stichtag (Bericht 2020, S. 7-1)? Geoportal-Downloadseite nicht lesbar. (e) Waldflächengewichtete Auswertung: Zonen mit der Waldmaske aus ATKIS oder ALKIS verschneiden. (f) Eine Zone mehr im Bericht 2020 (753) als im WFS (752) für den Stichtag 31.12.2018, Abweichung im Raum Eisenach/Wartburgkreis.
- Immobilienmarktbericht Deutschland 2025: Abb. 4-222 (3,2 Tsd. ha) gegenüber Zeitreihe (31.850 ha); Landes- gegenüber Bundesbericht Thüringen 2019; Datenabdeckung Thüringen in Abb. 4-269.
- BVVG-Broschüre: Waldverkauf 2025 225 oder 220 ha; Seitenzählung der Spread-PDF.
- Nicht recherchiert: SVLFG-Beitrag für Kleinwald im Detail, Wasser- und Bodenverbände in Thüringen, Stiftung als Waldeigentümerin, Erbengemeinschaft nach §§ 2032 ff. BGB, Altlastenauskunft, übliche Maklerprovision, Marktanteile der Angebotswege (`kauf/angebotswege.md`, offen).
- Thüringer Privatwald mit ungeklärten Eigentumsverhältnissen (Fachpresse 40.000 ha; Landesregierung ohne Daten).
- Waldbewertung: Anwendung von Alterswertfaktoren und 4-%-Zins heute; Bundesrichtlinie (WaldR 91 bzw. Nachfolger); Bewertung von Kalamitätsflächen.
- **Grundsteuer A Thüringen (Nachrecherche 19.12.2026, `kauf/laufende-lasten-steuern.md`):** Wurde der Gesetzentwurf Drs. 8/1269 (ThürGAnGrStR, getrennte Hebesätze für Wohn- und Nichtwohngrundstücke ab 2027) so beschlossen? Verkündung im GVBl. suchen; laut Entwurf berührt er die Grundsteuer A nicht. Hebesätze einzelner Gemeinden (TLS-Datenbank nicht abgefragt); Rundung des Messbetrags. Beiträge sonstiger Wasser- und Bodenverbände (Wasserverbandsgesetz, Meliorationsverbände) nicht geprüft; Gewässerunterhaltung ist geklärt (0 €/ha).

### 4.9 Waldrecht Bund und Thüringen, Naturschutz-, Wasser-, Haftungsrecht

- § 24 Abs. 5 Satz 4 ThürWaldG („Berechnung der Fläche“ bei Kahlschlägen): Erlass oder Verwaltungsvorschrift mit Hektaruntergrenze? Kennzahl `recht-wald-kahlschlag-flaechengrenze-th` = 0 bedeutet „keine Schwelle im Gesetz“.
- Feststellung einer Forstschutzsituation „größeren Umfangs“ 2026; Verordnungen nach § 17 Abs. 3 Satz 13 (Landgesellschaft) und § 24 Abs. 1 ThürWaldG (Waldumbau) – Portalsuche fand keine.
- ThürWG: Kriterien für „wasserrechtlich untergeordnete Bedeutung“ von Gräben.
- Biber: Dämme als Fortpflanzungs- oder Ruhestätten? Wasserrechtliche Behandlung; Thüringer Ausnahmeverordnung oder Förderrichtlinie Biber.
- § 15 ThürNatG zu den Biotopen in den Waldtypen-Einträgen am amtlichen Landesrecht nachlesen (bisher nur § 30 BNatSchG geprüft); welche Holznutzung in 9180 und Eichen-Trockenwäldern eine erhebliche Beeinträchtigung ist.
- BWaldG-Novelle: Referentenentwürfe 2023/2024; amtlicher Stand in der 21. Wahlperiode; Lobbyregister RV0016079.
- Rechtsprechung: forstliche Bewirtschaftung im FFH-Gebiet als „Projekt“ nach § 34 BNatSchG; Reichweite von § 44 Abs. 4 BNatSchG; Haftung für Erholungseinrichtungen nach BGH 2012.
- Länderüberblicke, inhaltlich offen: BW – Erstaufforstungsregel, Walderhaltungsabgabe-Verordnung, Verordnung nach § 20 Abs. 2 LWaldG (Planpflicht Privatwald); Hessen – Förderrichtlinien nach § 22 Abs. 3 HWaldG, früherer Wortlaut von § 62 HeNatG und Art. 84 des Gesetzes vom 16.12.2025 (GVBl. 2025 Nr. 110); Bayern – Kosten der AELF-Beratung, AVBayJG; NRW – Wortlaut, Verkündung und Inkrafttreten des am 18.12.2026 beschlossenen Landeswaldgesetzes (Wiederbewaldungsfrist 4 Jahre bisher nur aus Pressemitteilung; Kennzahl `rlw-nw-wiederaufforstung-frist-neu`, offen), Nummerierung von §§ 10, 44 LFoG und § 74 LNatSchG danach prüfen; 200-m²-Schwelle in § 74 LNatSchG ab 01.05.2027 anteilig oder grundstücksbezogen; Entgeltverzeichnis Wald und Holz; Gemeinschaftswaldgesetz; Reit-Allgemeinverfügungen der Kreise; RP – Walderhaltungsabgabe-Verordnung, Gebührenverordnung nach § 31 Abs. 2 LWaldG; Saarland – Feuer- und Rauchverbote außerhalb des LWaldG, Rechtsverordnung zu § 40 LWaldG, Pachtdauer 5–10 Jahre (§ 9 Abs. 3 SJG) im Verhältnis zu § 11 Abs. 4 BJagdG; Sachsen – Verordnungen zu Betreuungskostenbeiträgen (§ 49 Abs. 6), Walderhaltungsabgabe (§ 8 Abs. 5), Waldbrandschutz (§ 28 Abs. 3); Sachsen-Anhalt – Fortgeltung der PKWaldVO 2012 (Kennzahl offen), Sammeln von Waldfrüchten, Waldabstand, Waldbrandschutzverordnung, Abschussplanung; Brandenburg – Verordnungen zu Walderhaltungsabgabe, Waldabstand, Waldbrandschutz; M-V – Waldabstandsverordnung 2025, Walderhaltungsabgabeverordnung 2023, Tragweite von § 15 Abs. 1 Satz 3 LWaldG n. F.
- Überschneidungen abgleichen: `recht/laender/thueringen-betretungsrecht.md` mit `alltag/betretungsrecht-haftung.md`; `recht/laender/thueringen-waldgesetz-ueberblick.md` mit `alltag/betreuung-thueringenforst-fbg.md` (dort Angaben zur 5. DVO und Drs. 7/8940 aus Runde 1 nicht erneut geprüft).
- Positivliste TMLNU 2009 (`tmlnu-2009-positivliste-natura2000-wald`): Gilt der Erlass noch, oder ist er durch Erhaltungszielverordnungen und Managementpläne (Fachbeiträge Wald) ersetzt? Anlage 1 (Bestandeszieltypen je LRT) auswerten. Die Thüringer Antwort auf „forstliche Maßnahme als Projekt nach § 34“ ist damit für 2009 belegt (`recht/bund/naturschutzrecht-wald.md`).
- ThürDSchG: geltende Fassung lesen (Broschüre TLDA/ThüringenForst 2024 zitiert den Stand 14.04.2004, §§ 2, 4, 7, 8, 13, 19, 20, 28); Ziel `alltag/bodendenkmale-im-wald.md`.

### 4.10 Alltag (Wegerechte, Grenzen, Betreten, Versicherungen, Holzdiebstahl)

- ThürVwKostOVerm: Änderungsverordnung vom 8.4.2024 (GVBl. S. 77) lesen; Gebühren ab 26.04.2024 prüfen; dann 17 Kennzahlen in `alltag.json` (`alltag-vermessung-*`, `alltag-abmarkung-je-punkt`, `alltag-grenzanzeige-anteil`, `alltag-kataster-uebernahme-anteil`, `alltag-grenzfeststellungsvertrag`) von „offen“ hochstufen.
- Versicherungen (`alltag/versicherungen.md`, offen): Prämien in €/ha für Haftpflicht, Waldbrand, Sturm (Einzel- und Rahmenvertrag) aus unabhängiger Quelle (teilweise 19.12.2026: Gruppentarif FBG Vogtland und Sammelversicherung VSDW 2027, `rn-kosten-*`; offen: Einzelverträge, Waldbrand-Summenstaffel der VSDW nach Baumart und Alter, weitere Thüringer FBG mit Gruppentarif, WBW-Gutachten 2019); Schadensquoten und Versicherungsdichte; welche Thüringer Verbände und FBG eine Haftpflicht im Beitrag enthalten; Rechtsschutz für Waldbesitzer (bisher nur passiver Rechtsschutz in der Haftpflicht).
- Leitungsrechte: Schutzstreifen für Gas und Wasser (DVGW); Entschädigung im Wald, Thüringer Urteile (LG Magdeburg 9 O 593/10 und BGH V ZR 273/20 nur als Suchtreffer); Eigentum am Holz aus der Trassenpflege; § 9 GBBerG/SachenR-DV: ab wann bestehen Dienstbarkeiten für Wasser- und Abwasseranlagen (§ 1 SachenR-DV lesen).
- Baulasten: Gebühren für Einsicht und Auszug aus dem Baulastenverzeichnis; Häufigkeit auf Waldgrundstücken; Löschung von Grunddienstbarkeiten (§§ 875, 1028 BGB).
- Wirtschaftswege: Anteil gewidmeter Wirtschaftswege; Verbreitung gemeindlicher Wegesatzungen und Wegebeiträge; gilt die Erfurter Feld- und Waldwegebenutzungssatzung 2014 unverändert? Thüringer Rechtsprechung zur Verkehrssicherung auf Wirtschaftswegen.
- Notwegrente nach § 917 BGB in der Praxis; Notweg für seltene Holzabfuhr.
- Mountainbike, Geocaching, Reiter: Rechtsprechung zu § 6 ThürWaldG; Verwaltungsvorschriften zu „geeigneten, festen Wegen“.
- Müll im Wald: ThürAGKrWG (siehe 1.1); Behördenauskunft zur Beseitigungspflicht an der Quelle prüfen (`alltag/muell-im-wald.md`, umstritten).
- Holzdiebstahl: Thüringer Zahlen (siehe 3); Sachsen-Anhalt-Werte in lesbarer Primärquelle; AGDW-Originalveröffentlichung 2022 (Kennzahl `alltag-holzdiebstahl-verlustquote-agdw`, umstritten); GPS-Tracker „Mercer“ und Fall BaySF Bad Brückenau belegen oder streichen.
- Wildkameras: Position des Thüringer Datenschutzbeauftragten; DS-GVO-Rechtsprechung; § 4 BDSG für Private.
- SVLFG: 19,15 % oder „bis zu 19,5 %“ Senkung durch Bundesmittel; Beitragsformel über 100 ha; Beitragsgutachten 2026; Wegeunfälle in den Unfallzahlen 2024.
- Arbeitssicherheit: Unfallrate je Arbeitsstunde, Thüringer Unfallzahlen, SVLFG-Statistik nach Verfahren, Kosten für Motorsägenkurs und Schutzausrüstung.
- Kleinprivatwald: Flurbereinigungsverfahren mit Wald in Thüringen; freiwilliger Landtausch (§§ 103a ff. FlurbG).
- Bodendenkmale: Ist der flächenscharfe Denkmal-Layer von ThüringenForst und TLDA für Privatwaldbesitzer einsehbar (Geoportal)? Typische Kosten von Dokumentation oder Bergung nach Beschädigung (`alltag/bodendenkmale-im-wald.md`).
- ~~Holzdiebstahl: „ab Übergabe trägt der Käufer das Verlustrisiko“ nur aus den Geschäftsberichten~~ – am 19.12.2026 an den AVZB §§ 8–10 geprüft und präzisiert (`alltag/holzdiebstahl.md`).

### 4.11 Waldtypen Thüringens

- Thüringer Flächen und Erhaltungszustände je Wald-LRT (9180, 91D0, 91E0, 91F0, 9170 trocken, 91G0; bisher nur 9410 = 479 ha); Landesbericht 2024 nennt keine Werte, FFH-Bericht 2025 abwarten bzw. beim BfN abrufen (siehe 1.2); welche drei LRT sich 2013–2018 verschlechtert haben (PEFC-Bericht S. 70 nur als Bild).
- Kommt 91G0 in Thüringen vor? Welchem LRT werden Luzulo-Quercetum und Potentillo-Quercetum im Kyffhäuser und Saaletal zugeordnet? Thüringer Flächen der Eichen-Trockenwälder; Klimawerte 1991–2020 für die Hänge.
- Lage der Hartholzauen und Moorwälder in Thüringen; Grundwasserflurabstände, ab denen 91E0/91F0 nicht mehr erfasst werden; Förderung der Wiedervernässung in Thüringen.
- Tierarten, Moose und Pilze mit wissenschaftlichem Namen für 9180, Auen-, Moor- und Eichen-Trockenwälder sowie Fichten- und Kiefernforsten (`waldtypen/kiefernforst-buntsandstein.md`, offen) aus Thüringer Managementplänen.
- ~~Rote-Liste-Status der Waldgesellschaften nach der Thüringer Liste 2021 (Steckbriefe Stand 2003)~~ – in allen Waldtypen-Einträgen und in `arten/rote-liste-thueringen-waldarten.md` ergänzt; Verbleib von Selino-Quercetum, Vaccinio uliginosi-Betuletum, Luzulo-Abietetum, Abieti-Fagetum, Seslerio- und Taxo-Fagetum in der Liste 2021 offen.
- ~~Kürzel der Thüringer Standortskartierung (siehe 1.3)~~ – teilweise erledigt 2026-12-19: Auflösung aus den Klartexten des Tabellenwerks in `waldbau/baumartenwahl-tabellenwerk-thueringen.md` (eigene Herleitung, amtliche Legende fehlt). Offen: Auflösung der Baumartenkürzel im TLWJF-Steckbrief 9150 an einer ThüringenForst-Kürzelliste prüfen; dazu die im Tabellenwerk nicht aufgelösten Kürzel KB, EL, WO, WLI, EB, AS, BAH (Baumartenschlüssel FA 2010).
- Baumartenwahl nach Tabellenwerk, Folgefragen (2026-12-19):
  - Gibt es eine Fortschreibung des Tabellenwerks (Stand Juni 2015, WETTREG A1B) mit neueren Szenarien oder Modellbündeln?
  - 155 Standortskürzel der Open-Data-Standortskarte fehlen im Tabellenwerk (2,3 % der kartierten Fläche, größte ZGg3U, BMG1, MGg2U, BMS1). Welche ähnliche Standortseinheit gilt für sie?
  - Bedeutung der Felder W_STUFE, MESOKLIMA, NWSK und der STD_GRUPPE-Kürzel (z. B. K) der Standortskarte.
  - Flächengewichtete Anteile der Zieltypen je Klimabereich (Tabellenwerk mit Standortskarte und Klimabereichskarte verschneiden).
  - Widerspruch zur Synopse „Fichte auf azonalen Standorten gemieden“: Das Tabellenwerk nennt Fichte auf Mooren und Gebirgs-Quellmulden als Hauptbaumart. Begriff klären.
  - Mitteilungen 30/2010 (Frischbier & Profft; Arenhövel & Kahlert): Herleitung der Klimabereiche, Grundlage beider Hefte.
- ~~PNV-Flächenanteile (Bushart & Suck 2008); Einordnung Bergmischwald/Fichte im Thüringer Wald~~ – erledigt mit `bushart-suck-2008-pnv-thueringen` (Buchenwald-Einheiten ≈ 88 % der Landesfläche; herrschende Fichte nur im Fichten-Moorwald S 20, 13,1 km²; Hochmontanstufe buchendominierter Wollreitgras-Fichten-Tannen-Buchenwald). Offen bleibt: NABU-Urwaldstudie.
- PNV-Folgefragen: digitale Geometrien der PNV-Karte (Kartiereinheiten 1:250.000 bzw. 1:50.000) für die Simulation; Standortpotenzial von Schlucht- und Hangwäldern und Fichten-Moorwald (im Werk ohne Angabe); eigener Eintrag zum Linden-Buchen-Mischwald des Thüringer Beckens (N 7/N 7L, ≈ 12 % der Landesfläche, Deutung Hofmann gegen Türk); PNV-Projektion für künftiges Klima in Thüringen; Druckfehler N 41P („2,7 %“ statt 0,27 %, S. 56) bei Zitaten beachten.
- Niederschlag Hainich: 600–800 mm gegenüber 590–700 mm; DWD-Stationen 1991–2020 als Referenz. Teilweise beantwortet: Die amtliche Naturraumbeschreibung nennt für 3.2 Hainich-Dün-Hainleite 500 bis über 720 mm, meist um 650 mm (Reihe 1961–1990; `hiekel-2004-naturraeume-thueringens`, S. 172). Das schließt beide Websitewerte ein. Werte für 1991–2020 fehlen noch.
- Langzeitdaten zur Sukzession auf ungeräumten Borkenkäferflächen ab 2018; Vorrat je Baumart nach BWI 2022 für Thüringen (Fichte 384 Vfm/ha stammt aus BWI 3).
- Schwarzspecht-Schwellen für Kiefer (BHD über 40 cm, 80–90 Jahre): Seitenangabe in `kiefernforst-buntsandstein.md` prüfen.
- Thüringer Bewertungsschema für den Erhaltungszustand der Wald-LRT liegt nur in der Fassung vom 03.05.2004 vor (`tlwjf-2004-bewertung-ehz-wald-lrt-thueringen`); neuere Fassung suchen. Lücke im Schema: Biotopbäume 1–3 je ha ohne Stufe bei den übrigen LRT. Ein Bogen für 91G0 fehlt.
- ~~Thüringer statt sächsischer Bewertungsschwellen in den Waldtypen-Einträgen~~ – am 19.12.2026 in allen Wald-LRT-Einträgen und in `waldtypen/ffh-wald-lrt-bewertung-thueringen.md` ergänzt.
- Wuchsgebietstabelle in `waldtypen/ueberblick-wuchsgebiete-thueringen.md` nennt 10 der 14 Thüringer Wuchsgebiete; Wuchsbezirke von 7, 12, 13, 14 aus den Herkunftsempfehlungen oder der Standortskartierung ergänzen.

### 4.12 Ernte- und Arbeitsverfahren

- Thüringer Feinerschließungsrichtlinie und Merkblatt „Grundsätze der Walderschließung“.
- Kostensätze nach 2020 für Harvester, Seilschlepper, Seilkran, Traktionshilfswinde, Zaunbau, Pflanzung, Jungbestandspflege in Thüringen; `verfahren/zaun-und-einzelschutz.md` (schaetzung) danach neu bewerten.
- Primärstudie zu Bestandesschäden je Hieb nach Verfahren.
- FVA-Bewertungsmatrix: Spaltenzuordnung prüfen, Referenzstudien lesen.
- Pferd: Schadprozent 0,4 % gegenüber 5,6 % (Wirth 2007, Literaturwunsch); begutachtete Zeitstudien.
- Regenerationsdauer befahrener Böden in Jahren; Anwuchserfolg von Pflanzungen; Pflanzzeiten.
- Wegebau: siehe 2.1; Zeitbezug der Pflegekosten bei Helbig 2022.
- Birkenästung (Gregory 2013): Werte für Fachkräfte und Quellen der Vergleichswerte.
- LWF-Merkblatt 13 (Kostengrafiken) als Zahlen; LWF-Merkblatt 41 und SMUL-Merkblatt bodenschonende Holzrückung (2023) vollständig lesen; Seitenzuordnung LWF Wissen 36 prüfen.
- Umrechnung Rm ↔ Fm für Brennholz-Sortimente aus einer Fachquelle (für `oekonomie/brennholz-selbstwerbung.md`).

### 4.13 Geodaten, reale Gegenden, Klimaprojektionen

- CMIP6: SSP1-2.6 (vom DWD angekündigt); Kreis- und Naturraumwerte („Thüringer Wald“, „Thüringer Becken“) abfragen; klimatische Wasserbilanz und Trockentage für Thüringen; Lizenz der Projektionsdaten; EURO-CORDEX-Rohdaten und andere Downscalings sichten.
- ReKIS-Kreissteckbriefe: Beobachtungswerte 1961–1990 in allen Kreisen gleich (unplausibel); Titelzahl (siehe 2.2).
- DGM1-Rasterweite und Zeiträume (Kennzahl `geo-aufloesung-dgm1`, schaetzung) an der amtlichen Downloadseite; Datum des Lizenzwechsels zu CC BY 4.0 (bisher OSM-Forum).
- Naturräumliche Gliederung: Lizenz beim TLUBN klären.
- ~~Naturräumliche Gliederung: Beschreibungen der Naturräume (Hiekel et al. 2004, Naturschutzreport 21) nicht verfügbar~~ – ausgewertet, Steckbrief `hiekel-2004-naturraeume-thueringens`. Eingearbeitet in `geodaten/naturraeumliche-gliederung-thueringen.md` (Tabelle aller 45 Einheiten), `waldtypen/pnv-thueringen.md`, `waldtypen/ueberblick-wuchsgebiete-thueringen.md` und `waldtypen/waldmeister-und-kalkbuchenwald-hainich.md`. Dazu 211 Kennzahlen `geo-nr-*` in `zahlen/geodaten-standort.json`. Geklärt: 38 Naturräume, mit den acht Untereinheiten von 1.3 sind es 45; die Typnamen sind jetzt aus dem Buch belegt.
- Naturraum-Folgefragen:
  - Waldanteil für die neun Naturräume ohne Prozentangabe im Buch (1.3.6, 2.2, 2.7, 2.9, 3.1, 3.2, 3.5, 6.5, 7.1) durch Verschneidung mit den Forsteinrichtungs-Geodaten bestimmen.
  - Naturräume mit den forstlichen Wuchsbezirken verschneiden; das Buch nennt keine Zuordnung.
  - Die angekündigte CD-ROM (2005) mit Naturschutzzielen je Naturraum und Schutzgebietslisten suchen.
  - Naturraumweise Klimamittel 1991–2020 aus dem DWD-Raster berechnen; die Buchwerte beruhen auf der Reihe 1961–1990.
  - Flächenabweichung 1.3.6 (Buch 1.148 km², Datensatz 1.136,6 km²) beim TLUBN erfragen.
  - Hainich-Fläche: Die Bildunterschrift im Buch nennt etwa 22.000 ha [S. 175]; das ist ein dritter Wert neben 15.000 ha (Universität Göttingen) und 130 km² (Nationalpark). Siehe 4.11.
- Gipfelhöhen (Großer Beerberg, Schneekopf, Fahner Höhe) amtlich aus dem DGM. Das Buch von Hiekel et al. 2004 nennt 982 m, 978 m und 413 m (S. 43, 185); die DGM-Prüfung steht aus.
- Baumartenzusammensetzung je Szenarioraum (Thünen- und DLR-Baumartenkarte).
- Forstliche Klimabereiche Thüringens (1971–2000 und 2041–2070) als Geodaten: weder im WMS „FORST“ noch in der Open-Data-Standortskarte enthalten, nur im Forstamts-GIS. Beim FFK Gotha erfragen; sonst Anhang A/B des Tabellenwerks digitalisieren oder aus DWD-Rastern (Tage über 10 °C, klimatische Wasserbilanz April–September) mit den Schwellen aus Abb. 1 des Erläuterungshefts neu berechnen (siehe `waldbau/baumartenwahl-tabellenwerk-thueringen.md`).
- FFH-Stichproben hängen vom Startpunkt des 300-m-Rasters ab; für kleine Räume echte Flächenverschneidung rechnen (auch für die Hainich-Löcher, siehe 2.2); NSG-, LSG- und Biosphärenreservatsflächen amtlich lesen.
- Klimareport Mitteldeutschland: Trockenperioden S. 4 gegenüber S. 27; DWD-Raster 1991–2020 (Auflösung, Version).
- LRT-Karte 1:5.000 und BÜK200 Thüringen als Download; Sentinel-Daten im Copernicus Data Space (Format, Bezug).

### 4.14 Medienübersicht und Literatur

- YouTube: Nur über die offizielle Data API oder von Hand aktualisieren (Nutzungsbedingungen); Kanal- und Videozahlen bei 22 von 29 Kanälen, Videolängen, Abschnitte A bis D und Untertitel (nur 7 Videos geprüft) nachprüfen; Originaltitel englischer Kanäle erfassen.
- Inhalte der empfohlenen Videos und Podcastfolgen ansehen bzw. anhören; bisher keine Folge geprüft.
- Nicht durchsucht: Spotify, YouTube-Kanal „Freistaat Thüringen“, MDR- und ZDF-Mediathek, einzelne Dauerwald-Beiträge von BR „Unser Land“; Verweildauer öffentlich-rechtlicher Folgen (ARD-Verweildauerkonzept nicht abrufbar).
- Trefferzahlen der Apple-Suche („gut 300 Treffer, rund 200 ohne Bezug“) und „57 Kurzfolgen“ bei SWR1 Wohlleben nachprüfen.
- Videos von ANW, Thüringer Waldbesitzerverband und FFK Gotha auf anderen Plattformen.
- ~~Gegenposition zu Ibisch und zum Lübecker Modell belegen (WBW-Gutachten 2021)~~: Steckbrief `wbw-2021-anpassung-klimawandel`; eingearbeitet in `rewilding/wildnisziele-nbs.md` und `oekonomie/co2-klimaschutzprojekte.md` (Prozessschutz, Leakage, Vorratsaufbau). Noch offen: fachliche Einordnung der Thesen von Ibisch und Fähser selbst. Deren Positionen sind bisher nur als Medientitel erfasst und nicht aus eigenen Texten belegt; ohne diese bleibt die Darstellung einseitig.
- Leave Curious: Hintergrund und Finanzierung; Forst erklärt: Quellenapparat.
- Fähser: „bis 2009 Leiter“ gegenüber „Pensionierung 2010“; Laufzeit der Forschungsprofessur Ibisch.
- Petercord und ÖJV-NRW-Tagung 29.10.2024 schriftlich belegen.
- Literatur nicht in OpenAlex gefunden: Knoke 2009, Pommerening 2025, Bässler & Müller 2010. Nicht auf freien Zugang geprüft: Mathes 1910, BfN-Handbuch, LWF aktuell 59, SVLFG-Gutachten, BfN-Skripten.

## 5. Einträge mit Status „offen“ oder „schaetzung“

| Eintrag | Status | Was fehlt für einen höheren Status |
|---|---|---|
| `alltag/versicherungen.md` | offen | Prämien in €/ha aus unabhängiger Quelle (siehe 4.10) |
| ~~`arten/rote-liste-thueringen-waldarten.md`~~ | ~~offen~~ belegt | erledigt mit den Roten Listen Thüringen 2021; Restpunkte siehe 4.4 |
| `kauf/angebotswege.md` | offen | Marktanteile der Angebotswege |
| `medien/medien-uebersicht.md` | offen | Bleibt Wegweiser; Videoaussagen gelten als Praxismeinung |
| `oekonomie/bestattungswald.md` | offen | Entgelte, Erlöse, Laufzeiten; ThürBestG-Änderung 2024 |
| `oekonomie/brennholz-selbstwerbung.md` | offen | Selbstwerber- und Flächenlospreise |
| `oekonomie/holzvermarktung-zertifizierung-windenergie.md` | offen | Vermarktungswege im Kleinprivatwald, Zertifizierungskosten |
| `oekonomie/jagdpacht-erloese.md` | offen | Thüringer Jagdpachtpreise |
| `oekonomie/oekokonto-ausgleich.md` | offen | Kompensationsverordnung, Ökopunktpreise |
| `recht/laender/hamburg-waldrecht-ueberblick.md` | offen | Amtlicher Text LWaldG und HmbJagdG |
| `recht/laender/saarland-waldrecht-ueberblick.md` | offen | Amtlicher Text LWaldG und SJG, Änderung 2024 |
| `recht/laender/sachsen-anhalt-waldrecht-ueberblick.md` | offen | Aktuelle LWaldG-Fassung, LJagdG im Wortlaut |
| `waldtypen/kiefernforst-buntsandstein.md` | offen | Thüringer Fachquelle zu Vegetation und Fauna |
| `wild-jagd/jagdmethoden.md` | offen | Vergleichsstudien |
| `oekonomie/holzernte-und-kulturkosten.md` | schaetzung | Aktuelle Thüringer Kostensätze |
| `oekonomie/reinertraege-kleinprivatwald.md` | schaetzung | Thüringer Erhebung statt bayerischer Ersatzwerte |
| `verfahren/zaun-und-einzelschutz.md` | schaetzung | Kostenstudie nach 2020 |
| `rewilding/oder-delta.md` | schaetzung | Unabhängige Quelle neben Rewilding Europe |
| `rewilding/rewilding-europe-gebiete.md` | schaetzung | Unabhängige Quellen je Gebiet |

Kennzahlen mit Status „offen“ (Stand 19.12.2026): 17 in `alltag.json` (Vermessungsgebühren), 17 in `recht-laender-west.json` (16 Saarland, 1 NRW-Frist), 9 in `recht-laender-nord.json` (Hamburg, Freigrenzen HB/SH/HH), 3 in `recht-laender-ost.json` (Sachsen-Anhalt Jagd, PKWaldVO), 1 in `wild-jagd.json` (Eigenjagd Saarland), 1 in `literatur-medien.json` (Wolf-Losung Lausitz). Größere Gruppen mit „schaetzung“: 54 in `thueringen-zahlen-alltag.json` (überwiegend bayerische Ersatzwerte `kpw-by-*` und eigene Divisionen), 35 LWF-Modellwerte in `waldbau.json`, 22 in `kauf.json` (davon 15 Freigrenzen), 11 Verbandsangaben in `rewilding.json`, 7 in `literatur-medien.json`, 7 in `wild-jagd.json`, 7 in `verfahren-ernte.json`, 6 in `betriebsformen-versicherung-einnahmen.json`, 6 in `klima-schaeden.json`.

## 6. Aussagen, die nur auf Quellen mittlerer oder niedriger Verlässlichkeit ruhen

- **Länderrecht in nicht amtlichen Lesefassungen:** Baden-Württemberg (gesetze.co, Lexaris), Schleswig-Holstein und Hamburg (FAOLEX, Lexaris), M-V und Berlin (FAOLEX-Grundtext), Rheinland-Pfalz-LWaldG (juris-Abschrift 2020), Saarland (Lexaris), ThürNPHG-Zonenverordnung und ThürBestG (lexaris). Amtlich gegenprüfen (siehe 1.1).
- `alltag/versicherungen.md`: Produktbeschreibungen nur vom Verbandsanbieter VSDW (AGDW und AXA, Verlässlichkeit niedrig) und Sachsenforst-Waldpost.
- `oekonomie/co2-klimaschutzprojekte.md`: Regeln und Gebühren nur aus dem Standard des Anbieters selbst (eva, mittel); unabhängige Bewertung fehlt.
- `oekonomie/windenergie-im-wald.md`: Flächenbedarf je Anlage aus der FA-Wind-Analyse (mittel, Hosting beim Landkreis).
- `oekonomie/wildbret.md`: Preise nur aus einer Sachsenforst-Preisliste eines Forstbezirks (mittel).
- `oekonomie/holzpreise-thueringen.md`, `oekonomie/kostensaetze-thueringen.md`, `oekonomie/jagdpacht-erloese.md`, `alltag/betreuung-thueringenforst-fbg.md`: Thüringer Zeitreihen aus Geschäftsberichten von ThüringenForst (mittel), die sich teils selbst widersprechen (siehe 2.3).
- `waldbau/niederwald-mittelwald.md`: Mittelwald-Betriebsvergleich nur aus Vortragsfolien (Lutze 2024, mittel).
- `alltag/leitungsrechte-schutzstreifen.md`: Korridorbreiten nur vom Netzbetreiberverband VDE FNN (mittel).
- `arten/feuersalamander.md`: Lebensweise teils aus einem Fachartikel ohne Begutachtung (Franz 2023, mittel); Larvenwerte „schaetzung“.
- `rewilding/dbu-naturerbe.md`, `rewilding/hohe-schrecke.md`, `rewilding/oder-delta.md`, `rewilding/knepp-estate.md`, `rewilding/rewilding-europe-gebiete.md`: Angaben der Träger bzw. Selbstdarstellungen.
- `arten/wildkatze.md`: Bestandszahl nur von der Nationalpark-Website ohne Methode (siehe 2.2).
- `verfahren/rueckepferd.md`, `verfahren/kombinierte-verfahren-zufaellen-koenigsbronn.md`: FVA-Bewertungsmatrix, Runkel 2022 (Fachpresse), Brieger 2021.
- `verfahren/zaun-und-einzelschutz.md`, `wild-jagd/wildeinfluss-verjuengung.md`: Schutzkosten nur aus Göckel 2012 (mittel, Preisstand 2012).
- `ereignisse/ereignis-friederike-2018.md`: teils ThüringenForst-Geschäftsberichte; mit DWD-Ereignisbericht und amtlicher Statistik abgleichen.
- `geodaten/hoehenmodelle-dgm-dom-thueringen.md`, `geodaten/orthophotos-dop-thueringen.md`: DGM1-Rasterweite und Lizenzwechseldatum aus SAGA-Dokumentation und OSM-Forum (niedrig).
- `oekonomie/holzsortierung-rvr.md`: RVR als Verbandsvereinbarung ist selbst der Standard; kein Handlungsbedarf außer Thüringer Preisen.
- `medien/medien-uebersicht.md`: überwiegend Videos (niedrig) und Kanalseiten; bleibt Wegweiser.

## Aus dem ersten Simulationskern (19.12.2026)

- Schelhaas u. a. 2018: Koeffizienten gegen Tab. 3 bestätigt, Einheiten der Klimagrößen ungeklärt (Tab. 5 nennt Kelvin, eine Nachrechnung spricht für Zehntel-Kelvin; Referenzwerte der Umweltgrößen fehlen). Bis zur Klärung nicht im Kern verwendet; die Anmerkung zu den Einheiten in `wissen/zahlen/einzelbaummodell.json` ist entsprechend unsicher.
- Bessere Standortgröße für den Zuwachs (der Standortgradient des Kerns ist zu flach): mehrere Höhenmessbäume je Probepunkt oder Standortsdaten.
- Lichtkoeffizienten für Fichte, Tanne, Douglasie, Lärche und die übrigen Laubhölzer; Mortalitätsmodell für unterdrückte Bäume im ungenutzten Bestand; Daten zu Verjüngung und Einwuchs im Buchen-Dauerwald.
- Bedeutung der Abgangskennziffern 6, 8, 10 und 1111 der Bundeswaldinventur.

## Aus dem Betriebsjahr und der Auswertung zu Sterblichkeit und Licht (19.12.2026)

- Einheiten von Pflanzung und Verjüngungsschicht abgleichen (Zaun und Verbiss wirken sonst kaum).
- Borkenkäfer je Höhenstufe und im zeitlichen Verlauf: jährliche Befallsmengen Thüringens aus den Geschäftsberichten von ThüringenForst auswerten.
- Sollwert für den Einwuchs im Buchen-Plenterwald: belegbar ist eine Spanne von etwa 4 bis 17 je ha und Jahr; Herkunft des Werts 60 klären.
- Widerspruch beim Sterben dünner Buchen (Holzwarth 1999–2007 gegen Exploratorien 2009–2016).
- Lichtdurchlass unter älteren Fichten- und Douglasienbeständen, unter Tanne und Edellaubholz; Anhang S1 zu Hülsmann 2018; Zusatzmaterial zu Holzwarth 2013.
- Thüringer Sortimentspreise, Pflanz- und Lohnkosten; Harvesterkosten mit aktuellem Preisstand.

## Aus der Reparaturrunde 1 (20.12.2026)

- Datensatz, der Verbiss, Pflanzenzahl und Überleben je Baumart zusammen enthält (Zusatzsterben durch Verbiss); Thüringer Verbiss- und Schälgutachten nach 2013 mit Werten.
- Abstand zwischen Leittriebverbiss der Bundeswaldinventur 2022 und der Thüringer Inventur 2013: echter Rückgang oder geänderter Aufnahmeschlüssel?
- Höhenwachstum der Tanne im Schatten (im Kern derzeit wie Buche angesetzt).
- Räumliche Klumpung des Borkenkäferbefalls zwischen Beständen; Nachwachsen des Fichtenvorrats nach der Kalamität.
- ~~Widersprüche zur amtlichen Holzeinschlagsstatistik in älteren Kennzahlen (Kyrill 2007, Sturmholz 2018, Bezugszeitraum 2025) bereinigen; Lizenzangabe des Thüringer Landesamts für Statistik (CC BY 3.0 DE laut dortiger Urheberrechtsseite) in den Steckbriefen nachziehen~~ – am 20.12.2026 erledigt, siehe `widersprueche-aufgeloest.md`, Abschnitt 15. Offen bleiben: Spanne der Kennzahl `sturm-2007-kyrill-schadholz-th` an die amtliche Größenordnung anpassen (berührt das Ereignismodul); Methodenunterschied Meldewesen von ThüringenForst gegen Einschlagsstatistik; Bezugszeitraum der 51.000 Fm Sturmholz 2025 im Waldzustandsbericht.
- Aktuelle deutsche Kostentafel für Harvester und Forwarder; motormanuelle Kosten nach Stückmasse; Thüringer Sortimentspreise.


## Aus der Recherche Standort aus dem Relief (20.12.2026)

Bezug: `waldbau/standort-aus-dem-relief.md`, Kennzahlen `zahlen/standort-relief.json`.

- **Thüringer Kartieranleitung.** Legende der Felder W_STUFE und MESOKLIMA der offenen Standortskarte, dazu die Schwellen für sonnseitig (s), schattseitig (a) und hängig (h) im ostdeutschen Verfahren. Frei zugänglich war nur die Steilhangschwelle von 25° (Sachsen-Anhalt). Nicht frei zugänglich:
  - Kopp & Schwanecke, „Standörtlich-naturräumliche Grundlagen ökologiegerechter Forstwirtschaft“, 1994 (Buch)
  - Arbeitskreis Standortskartierung, „Forstliche Standortsaufnahme“, 6. Aufl. 2003 und 7. Aufl. 2016 (Buch)
  - die Standortserkundungsanweisung (SEA 95) selbst
- **Wuchsleistung nach Relief für Buche, Eiche, Tanne, Kiefer und Douglasie.** Gesucht sind große Stichproben mit Hangposition und Exposition. Frei lesbar war nur die Fichte (Österreich, Bayern), Edellaubholz (Wallonien, Klassenmittel) und ein Buchen-Einzelfall (Tuttlingen). Nur als Zusammenfassung gesehen, Volltext nicht frei:
  - ~~Seynave u. a. 2005 (Fichte Frankreich, Wölbung und Gründigkeit)~~ – am Original gelesen
  - ~~Pinto u. a. 2008 (Tanne Vogesen, Ostexposition)~~ – am Original gelesen
  - ~~Bergès u. a. 2005 (Traubeneiche, topographische Lage)~~ – am Original gelesen
  - ~~Diaconu u. a. 2016 (Buche Tuttlingen)~~ – am Original gelesen
  - ~~Brandl u. a. 2018~~ – am Original gelesen
- **Effektgrößen der Wasserhaushaltsziffer in den NW-FVA-Standort-Leistungs-Modellen.** Sie stehen in einem nicht frei veröffentlichten Anhang zu Schmidt 2020.
- **Thüringer Eichung.** Erledigt für Geländeform, Neigung und Exposition an den BWI-Traktecken (siehe `waldbau/standort-aus-dem-relief.md`). Offen bleibt die Trennung von Relief und Boden (Gründigkeit je Ecke fehlt) und der Abgleich der Geländeansprache mit einem Lageindex aus dem Höhenmodell (Koordinaten der Ecken nicht frei).
- **Feuchteindex auf Kalk.** Ob TWI oder SAGA-Feuchteindex auf klüftigem Muschelkalk etwas über die Wasserversorgung aussagen, ist ungeprüft. Ein Test mit dem Thüringer DGM1 (auf 5, 10 und 25 m vergröbert) gegen die Feuchtestufe der Standortskarte wäre ein erster Schritt.
- **Frostmulden aus dem Geländemodell.** Eine Regel für Kaltluftseen aus Neigung, Krümmung und Höhenperzentil liegt jetzt vor (Lundquist u. a. 2008); die Übertragung auf Mittelgebirge ist ungeprüft. Nicht frei zugänglich:
  - ~~Lundquist u. a. 2008 (Kaltluftseen)~~ – am Original gelesen
  - Böhner & Antonić 2009 (Geländeklimatologie in SAGA)
  - ~~Brang 1998 (Frost und Verjüngung)~~ – am Original gelesen (enthält keine Frostdaten; Frost bleibt offen)
- **Verjüngung nach Exposition unter Schirm.** Mitteleuropäische Messungen von Keimung und Überleben getrennt nach Nord- und Südhang fehlen. Nicht frei zugänglich: Diaci 2014; Tuttlinger Verjüngungsarbeiten (u. a. Dittmar 2006 und andere Arbeiten zum Versuch Tuttlingen).
- **Laubverwehung.** Keine Messungen gefunden, wie Laub von Kuppen in Mulden verlagert wird und wie das die Buchenkeimung ändert. Sayer 2006 ist gelesen, enthält dazu aber keine Messungen.
- **Weitere Originalarbeiten, nicht frei zugänglich.** Nur indirekt über Rückblicke oder Quelltext erschlossen:
  - Beven & Kirkby 1979
  - Böhner u. a. 2002 und Böhner & Selige 2006 (SAGA-Feuchteindex)
  - Kopecký, Macek & Wild 2021 (TWI-Algorithmen in Wäldern)
  - Kopecký & Čížková 2010
  - Sørensen & Seibert 2007
  - Beers u. a. 1966
  - Guisan u. a. 1999
  - De Reu u. a. 2013
- **Northness und Eastness.** Primärquelle für die Definition (cos und sin der Exposition) suchen.

## Aus der Recherche Relief und Störungen (20.12.2026)

- **Sturm in Thüringen nach Relief.** Auswertung der Schäden durch Kyrill 2007 und Friederike 2018 nach Exposition, Horizontschutz und Kuppenlage fehlt. Nicht frei zugänglich: Clasen u. a. 2008 (Kyrill-Analysebericht).
- **Hauptwindrichtung der Schadstürme in Thüringen.** Für Kyrill, Friederike und Vivian/Wiebke nicht belegt; ohne sie lässt sich der Horizontschutz in Windrichtung nicht ausrichten.
- **Wertespannen des Topex im Lothar-Modell.** Quantile fehlen; ohne sie lässt sich der Koeffizient nicht begründet begrenzen. Nicht frei zugänglich: Schmidt u. a. 2010 (Canadian Journal of Forest Research 40).
- **Widerspruch Topex.** Stark im Inventurmodell (Schmidt 2009), schwach auf den Versuchsflächen (Albrecht 2009).
- **Widerspruch Flachgründigkeit und Sturm.** In der Literatur als labil geführt, in den Daten von Albrecht 2009 für Fichte nicht ausgewählt. Für Rendzinen auf Muschelkalk offen.
- **Buchdrucker und Gelände.** Effektgrößen für Einstrahlung, Süd- und Südwestränder und Hangposition fehlen. Nicht frei zugänglich: Kautz u. a. 2013, Overbeck & Schmidt 2012, Stadelmann u. a. 2013 und 2014, Mezei u. a. 2014.
- **Ausbreitungsdistanz des Buchdruckers.** 95 % der neuen Herde innerhalb 253 m nur aus zweiter Hand; Kautz u. a. 2011 im Original prüfen.
- **Buchen-Mortalität 2018–2020 nach Relief.** Effektgrößen für Exposition und Hangposition fehlen; keine Auswertung für Hainich oder Thüringen gefunden. Nicht frei zugänglich: Obladen u. a. 2021.
- **Widersprüche bei Dürre.** Gründigkeit (Brun 2020 regional schützend, Frei 2022 nicht signifikant, Thierfelder 2020 Absterben auch auf Löss); Bestandesrand (NW-FVA 2019 und Thierfelder 2020 betroffen, Frei 2022 nicht signifikant); Hangneigung (Brun 2020 großräumig abnehmend, am Walensee zwischen 30 und 50° steigend).
- **Schneebruch und Exposition.** Nord- und Ostlagen gegen Luv- oder Leehang; keine Effektgröße. Nicht frei zugänglich: Dobbertin 2002.
- **Spätfrost.** Neigungsschwelle für Kaltluftlagen in Grad und Häufigkeit je Lage fehlen.
- **Ernte am Hang.** Erosionsraten auf Rückegassen in der Falllinie und Thüringer Vorgaben zu Hangneigung und Ernteverfahren nicht gefunden.
- **Lizenz von Schmidt u. a. 2009 klären,** bevor der Topex-Koeffizient in der Simulation verwendet wird.

## Aus der Recherche Rewilding in Thüringen (20.12.2026)

- Amtliche Gebietsliste der 5-%-Kulisse nutzungsfreier Wälder mit Flächen (Karte zu Landtagsdrucksache 8/411 oder Geodatensatz „Waldflächen mit Nutzungsverzicht“).
- Possen: Wurde die Erstattung an die Landesforstanstalt über 2025 hinaus verlängert?
- Förderrichtlinie Biber: erlassen, und mit welchen Sätzen?
- Amtlicher Luchs-Monitoringbericht 2025/26 (Tierzahl, Reproduktion, Verluste).
- Zweite Wiederholungsinventur im Nationalpark Hainich (2019–2023), besonders Totholz nach der Dürre; Inventurband „Erforschen“ Bd. 3 (2012) nur käuflich.
- Auerhuhn: Bestandszahl nach 2016; Antwort der Landesregierung auf Drucksache 8/3458.
- Noch nicht recherchiert: Wildkatzen-Rettungsnetz, Schwarzstorch, Uhu, Wanderfalke, Habichtskauz, Lachs in der Werra; Auenrenaturierung an Werra, Saale und Unstrut (Flächenbilanz); weitere Ganzjahresweiden und KULAP-Sätze für Ganzjahresbeweidung.
- Hohe Schrecke: rechtliche Sicherung der 766,7 ha nach dem Kauf; widersprüchliche Flächenangaben (2.000 bis knapp 3.000 ha Wildnis).
- Kommunen und Private in der Kulisse (1.285 ha): Art und Dauer der vertraglichen Sicherung; Entschädigung für Private.
- Widersprüche: Datum des Kabinettsbeschlusses (23.11. oder 04.12.2018); Biberbestand 800 (2024) gegen 1.300 (2026); Moorprojekt Thüringer Wald 42 Moore/6.100 ha gegen 75 Moorkörper/6.500 ha.

## Aus der Recherche Wolf (20.12.2026)

- Thüringen: Änderung der Jagdzeitenverordnung (Wolf 1.7.–31.10., Entwurf Juli 2026 in der Anhörung) und Managementplan verfolgen; Ende 2026 gibt es keinen Plan und keinen Termin.
- Text der Thüringer Förderrichtlinie Wolf/Luchs vom 20.12.2024 im Original (bisher nur über den DBBW-Bericht), besonders der Ausgleich für Jagdhunde.
- Gerichtsentscheidungen zu § 22d Abs. 3 und 4 BJagdG (20-km-Regel, Rudelentnahme); Vereinbarkeit der Bejagung bei ungünstigem Erhaltungszustand mit EuGH C-436/22.
- Strecken und Muffelwild in Thüringer Wolfsgebieten vor und nach der Rudelbildung.
- Primärstudien zu Nahrung, Rissrate und Verbiss nicht frei zugänglich bzw. nur in der Zusammenfassung gelesen: Jędrzejewski u. a. 2002, Wagner u. a. 2012, Lippitsch u. a. 2024, Kuijper u. a. 2013, Kaczensky u. a. 2024 (LCIE), BfN-Skripten 556 (Habitatmodell).
- Die Rissrate (42,3 Huftiere je Wolf und Jahr) ist ein Sekundärwert aus dem EU-Bericht.
- Wolf-Kennzahlen in `wild-jagd.json` nachziehen: Territorien Thüringen 2025/26 sind amtlich (7); bei Deutschland 2024/25 den Datenstand nennen (erstveröffentlicht 276, später 300).
- Hinweis zur Güte: Ein Teil der Quellen zu Deutschland und Thüringen wurde in dieser Recherche arbeitsteilig gelesen; vor einer Verwendung als Kennzahl im Modell die Fundstelle nachprüfen.

## Aus dem Wirtschaftsmodul Stand 4 (20.12.2026)

- Stammholzausbeute nach Durchmesser: nicht belegt, bisher fester Faktor je Baumartengruppe. Gesucht sind Sortenanteile nach Brusthöhendurchmesser aus der Praxis.
- Eiche: nur 82 genutzte Probebäume; die hohe Ausbeute deutet auf eine zu schwache Eichen-Aushaltung im Modell.
- Testbetriebsnetz: Wird auf dem Stock verkauftes Holz in den Sortenanteilen als Stammholz gebucht?
- Untererfassung von Brennholz in der Thüringer Einschlagsstatistik (3–8 % Energieholz gegen 13–20 % im Bund).
- Nicht frei zugänglich: Jochem u. a. 2015 (Einschlagsrückrechnung), Thünen Report 59, Thünen-Befragung zum Kleinprivatwald; nicht gefunden: Qualitätsstudie zu Käferholz, Clusterstudie Thüringen.

## Aus der Recherche Arten an Strukturen (20.12.2026)

- Dichten von Fledermäusen und Spechten im Hainich selbst: in frei zugänglichen Quellen nicht gefunden.
- Totholz- und Altersschwellen für Thüringer Kalkbuchenwälder sind nicht veröffentlicht; die Werte aus Bergwald, Schweden und den Karpaten sind übertragen.
- Bildungsraten der Mikrohabitate je Typ und Durchmesser: Ergänzungstabellen von Paillet u. a. 2019 (CC BY) nachlesen; Courbaud u. a. 2017/2022 nur als Zusammenfassung.
- Häufigkeit des Zunderschwamms nach Durchmesser; Altwaldzeiger-Liste für das mitteldeutsche Bergland; Ausbreitungsraten von Waldkräutern.
- Thüringer Habitatbaum- und Totholzkonzept 2009 und die Anweisung von 2024 im Wortlaut; § 20 ThürNatG am aktuellen amtlichen Text erneut prüfen; Auslegung von „Großvögel“.
- Wirkungskontrollen für Habitatbaumgruppen und für die Thüringer Stilllegungsflächen fehlen.
- Nicht frei zugänglich: Müller & Bütler 2010, Meschede & Heller 2000, Winter & Möller 2008, Larrieu & Cabanettes 2012, Courbaud u. a. 2022, Großmann u. a. 2023, Christensen u. a. 2004, Seibold u. a. 2016, Gassner u. a. 2010, Flade 1994.
- Lizenzfeld: Die Wertliste kennt CC BY-NC-ND nicht (Müller/Boch 2019 behelfsweise als `cc-by-nd` geführt); Wertliste erweitern.
- Hinweis zur Güte: Die meisten Quellen wurden arbeitsteilig gelesen; vor Verwendung einer Schwelle im Artenmodell die Fundstelle nachprüfen.
- Kernmodell: Trennung stehendes/liegendes Totholz, Durchmesser- und Zersetzungsklassen und Mikrohabitate je Baum fehlen noch.

## Aus der Recherche Jagd (20.12.2026)

- § 10 ThJGAVO in der Fassung vom 6.7.2026 (Licht und Nachtsicht) sowie §§ 37 und 39 ThJG am amtlichen Text lesen; bisher nur ältere Lesefassungen.
- Gilt die Dienstordnung Jagd des Landeswalds von 2013 (Intervalle, Mitjäger) noch?
- Enthält die Verbandsreihe der Rehwildstrecke Thüringen die Landesjagdbezirke (2022/23: 42.108 gegen etwa 52.900 laut Landtag)?
- Keine Quelle gefunden: Wilddichten in Thüringen, Kosten der Regiejagd je Hektar, Jagdpachtpreise in Thüringen, Zahl der Befriedungen und der Hegegemeinschaften, Aufwand je Stück bei der Pirsch, Thüringer Telemetriedaten.
- Wirkung der Schwerpunktbejagung bei gleichem Abschuss: keine Studie; der Faktor bleibt Spielannahme.
- Wildbretpreis Dam- und Muffelwild (`jv-wildbret-dam-muffel-th-erfurt`) in den Parametersatz übernehmen.
- Nicht frei zugänglich: Zusatzmaterial zu Bödeker u. a. 2023 (Dichte-Verbiss-Beziehung), Sodeikat & Pohlmeyer 2003, Keuling u. a. 2008, Jarnemo & Wikenros 2014, Bonnot u. a. 2020.
- Wolf-Kennzahlen in `wild-jagd.json` nachziehen (siehe Abschnitt Wolf).

## Aus dem Ereignismodul Stand 4, Buchdrucker (20.12.2026)

- Wirkungskurve der Sanierung (Entnahme befallener Bäume): keine belastbare Quelle; Hinweise nur aus Kurzfassungen (Wirkung erst ab 80–95 % Entnahme in Modellstudien).
- Ausbreitungskern und Nestgrößen in bewirtschafteten Wäldern, möglichst Thüringen; der verwendete Kern stammt aus einem Nationalpark ohne Bekämpfung.
- Erneuerung der Disposition (ρ): nicht gemessen, stärkster Hebel auf die Zukunft der Fichte im Modell.
- Thüringer Reihe Sturmholz und Käferholz vor 2006; Bundesreihe 1990–2005.
- Nicht frei zugänglich: Potterf u. a. 2019, Hlásny u. a. 2021, Marini u. a. 2017, Dobor u. a. 2020, Fahse & Heurich 2011, Stadelmann u. a. 2013/2014 (Fachartikel).

## Aus der Recherche Betrieb und Menschen (20.12.2026)

- ThürWaldG §§ 44–56 (Waldgenossenschaften) und das Thüringer Stiftungsgesetz am amtlichen Text lesen; Anpassung an die Bundesreform des Stiftungsrechts prüfen.
- Thüringer Dienstanweisung zur Forsteinrichtung (Hiebssatz im Altersklassen- und im Dauerwald), Raster und Turnus der Kontrollstichprobe.
- Planungskosten im Privatwald: bisher nur Lose des Körperschaftswalds als Näherung; aktueller Thüringer Fördersatz für Betriebspläne.
- Stundensätze von Forstunternehmern in Thüringen; Waldpflegeverträge und Dienstleistermodelle; Kosten eines Einzel-FSC-Audits für 75–1.000 ha.
- Besoldungsgruppe der Thüringer Revierleiter; Entgelttabelle des TV-Forst (bisher TV-L als Näherung).
- Waldflurbereinigungen in Thüringen (Zahl, Dauer, Kosten); Zahl und Fläche der Waldgenossenschaften; Kirchenwald aktuell.
- Ausstieg der Landesforstanstalt aus der Holzvermarktung für Besitzer über 100 ha zum 01.01.2026: bisher nur Verbandsangabe.
- Einordnung des Forstbetriebs gemeinnütziger Stiftungen (Vermögensverwaltung, Zweckbetrieb oder wirtschaftlicher Geschäftsbetrieb); Anerkennung von Betriebsgutachten nach § 68 EStDV in Thüringen.
- Thüringer Bevölkerungsbefragung zum Wald; Statistik zu Klagen gegen Forstmaßnahmen.
- Nicht frei zugänglich: Lorenz & Elsasser 2018, Thünen Working Paper 254 und 82, KTBL-Daten.

## Aus der Recherche Wasser und Landschaft (20.12.2026)

- Gemessene Grundwasseranhebung nach Grabenverschluss auf Mineralboden (bisher nur modelliert). (Die Studie zum Wasserrückhalt bei Ruhla ist inzwischen als frei zugängliche Masterarbeit ausgewertet, siehe Abschnitt vom 21.12.2026.)
- Kosten je Stau bzw. Plombe und für den Totalrückbau von Schotterwegen.
- Wie viele Tage Überstau Fichte und Buche aushalten; Torfmoos-Zeitreihen nach Vernässung im Mittelgebirge.
- Emissionsfaktoren entwässerter Waldmoore widersprechen sich (2,6 bis 26,6 t je Hektar und Jahr je nach Quelle und Einheit).
- Thüringer Fördersätze (ENL, NALAP, KULAP, Waldumweltmaßnahmen); Genehmigungspflicht von Himmelsteichen; Definition Bergwiese in der Biotopverordnung.
- Moorbestand in Thüringen und Länge der Entwässerungsgräben im Thüringer Wald; Wegerückbau im Nationalpark Hainich mit Zahlen.
- Künstliche Biberdämme: kein Projekt in deutschen Wäldern gefunden; Genehmigungsdauer unbekannt.
- Totholz im Bach: 406 gegen 800–1.000 Euro je Kilometer, ungeklärt.
- Feldstudien zu Sturmschäden an gestuften Waldrändern (Widerspruch zwischen zwei Landesanstalten).
- Die Einträge `wissen/arten/biber-thueringen.md` und `wissen/wasser-landschaft/biber-im-wald.md` überschneiden sich; abgleichen und gegenseitig verweisen.

## Aus der Recherche Lebewelt je Waldgesellschaft (20.12.2026)

- Siedlungsdichten der Brutvögel für Hainich, Thüringer Wald und Kiefernforste; Leitarten für Nadelforste und Kahlschläge (Flade 1994, nur als Buch); Atlas der Brutvögel Thüringens 2022 (Kaufwerk).
- Gelbhalsmaus und Haselmaus: Dichten und Reaktion auf Eichenmast; Baummarder, Iltis, Hermelin, Eichhörnchen in Thüringen.
- Lichtschwellen und kritische Deckung für Land-Reitgras und Wolliges Reitgras; Verjüngungsausfall je Deckungsgrad der Konkurrenzvegetation.
- Thüringer Liste der Altwaldzeiger; Übertragbarkeit der Tieflandliste auf das Bergland.
- Waldameisen, Laufkäfer, Schnecken, Tagfalter lichter Wälder in Thüringen; Amphibienphänologie (Naturschutzreport 31/2025, gesperrte Landesseite).
- Fruchtungsmonate der Pilze je Gattung; Partnerpilze von Eiche, Hainbuche und Douglasie.
- Thüringer Fruktifikationsreihe der Buche (Waldzustandsbericht); Schutzgebietsverordnungen mit Sperrzeiten für die Holzernte.
- Widersprüche: Waschbärstrecke 2023/24 (12.956 laut Landtag, 15.364 laut Verband); Mast und Hitze; Ursache des Insektenrückgangs im Wald (Landnutzung oder Wetter).
- Erscheinungsjahr von LWF Wissen 86 am Heft prüfen (Steckbrief `blaschke-2022-pilze-buche`).
- Nicht frei zugänglich: Seibold u. a. 2019 (Volltext), Müller u. a. 2023, Schall u. a. 2018, Nussbaumer u. a. 2020, Südbeck u. a. 2005/2025, Ellenberg u. a. 2001.

## Aus der Recherche Boden, Wasserhaushalt, Kohlenstoff (20.12.2026)

- Grenzwerte der Thüringer Nährkraftstufen und die Tabelle des nutzbaren Wasserspeichers je Lokalbodenform: nicht veröffentlicht bzw. nur gedruckt (Standortserkundungsanweisung, Forstliche Standortsaufnahme 2016).
- Ergebnisse der dritten Bodenzustandserhebung für Thüringen abwarten.
- Schwellen des Bodenwassers für den Zuwachs von Buche und Fichte; Funktion Basensättigung zu Zuwachs; Interzeption der Douglasie.
- Aktueller Thüringer Fördersatz und Kriterien der Bodenschutzkalkung; Depositions- und Bodenwasserreihen der Thüringer Stationen als Zahlen.
- Kohlenstoffvorräte je Waldtyp und Alter für Thüringen; Auenböden und Pelosole; Erholung verdichteter Böden auf Muschelkalk.
- Frei, aber nicht abrufbar gewesen: Meißner u. a. 2012, Schulze u. a. 2022, Soimakallio u. a. 2022. Bezahlschranke: Knohl u. a. 2003, Herbst u. a. 2015, Luyssaert u. a. 2008, Gundersen u. a. 2021.
- Widersprüche: Wasserspeicher an der Messstation Hainich (67 mm) gegen gemessenen Entzug (85–179 mm); Kohlenstoffsenke alter Wälder; Substitutionsfaktoren für Holzprodukte.
- Aufräumen: Interzeption und Sickerung mit dem Bereich Wasser und Landschaft abgleichen; in `co2-klimaschutzprojekte.md` und `energieholz-hackschnitzel.md` auf die neuen Belege verweisen.

## Aus den Praxisstimmen (20.12.2026)

- Rund 117 Behauptungen aus Videos und Podcasts brauchen eine schriftliche Quelle; sie sind in den sechs Einträgen nummeriert. Vorrangig: Wirtschaftlichkeit des Lübecker Modells, Mehrzuwachs und Stammholzanteil im Dauerwald, Wirkung der Bekämpfungsverfahren bei Kalamitäten, Verbiss durch Störung statt Dichte, Kosten der Regiejagd, Großweidetiere und Brandlast.
- Widersprüche zur Wissensbasis prüfen: Tageslänge für den Schwärmbeginn des Buchdruckers (etwa 12 gegen über 14 Stunden); Bewirtschaftungspflicht und Jagdgenossenschaft; Verkehrssicherung an Radwegen.
- Ungleiche Lager: Sechs von acht Dauerwald-Videos stammen von einem werbenden Kanal; kritische Stimmen zu Rewilding aus Landwirtschaft, Forst und Jägerschaft fehlen.
- Namen und Zahlen aus automatischen Untertiteln sind teils unsicher erkannt und in den Steckbriefen markiert.

## Aus der Recherche zur Klanglandschaft (20.12.2026)

- Lücken Vögel: Tageszeit der Auerhuhnbalz; Herbstbalz des Waldkauzes in Thüringen; Verspätung der Zugvögel in den Kammlagen; Siedlungsdichten für Eichen-Hainbuchen-, Au- und Plenterwald.
- Lücken weitere Laute: Witterungseinfluss auf das Röhren; Rufzeiten von Moorfrosch, Wildschwein und Eichhörnchen; Mindesttemperatur für Heuschreckengesang; Außenpegel von Motorsäge, Harvester und Forwarder; freie Aufnahmen für Wolf (Belege möglicherweise Haushunde), Harvester und Regen im Wald.
- Lizenzen: Nutzungsbedingungen von xeno-canto und Liste der dort gesperrten empfindlichen Arten am Wortlaut prüfen; Widerspruch bei BirdNET 2.4 (Zenodo CC BY-NC, Projektseite CC BY-NC-SA); Vereinbarkeit Apache 2.0 mit AGPL-3.0 und Überführung von BY-SA 3.0 nach 4.0 an der Primärquelle prüfen; jeder Tonbeleg vor Verwendung am Original prüfen (Lizenz, Bestimmung, Qualität).
- Rechtlich offen: Tonträgerschutz von Tieraufnahmen (§ 85 UrhG), Share-Alike bei geschnittenen oder gemischten Aufnahmen, Wiedergabe im Spiel als Verbindung mit Bewegtbild.
- Nicht frei verfügbar: Frick u. a. 2022, Brutvogelatlas Thüringen; Südbeck u. a. 2005 und Neuauflage 2025, Methodenstandards; Glutz von Blotzheim, Handbuch der Vögel Mitteleuropas; Pérez-Granados 2023; Köhler 2001, Die Heuschrecken Thüringens; Planqué und Vellinga, xeno-canto: a decade on; Kommentar zu § 85 UrhG.
- Reby 1999, Albert 2001 und Shannon 2016 sind inzwischen am Original gelesen. Aus anderen Einträgen übernommen statt an der Primärquelle gelesen: Rote-Liste-Klassen, Jagdzeiten und Wolfsterritorien im Eintrag zu den weiteren Waldlauten.
- Aufräumen: Erfassungszeiten in den LWF-Kartieranleitungen nachtragen; Siebenschläfer-Annahme in `lebewelt-saeugetiere-ohne-schalenwild.md` berichtigen; Laichwanderung in `lebewelt-amphibien-reptilien-wirbellose.md` und Balzrufe des Abendseglers in `waldfledermaeuse.md` ergänzen; Lizenzwerte MIT, Apache 2.0 und CC BY-NC-ND in die Werteliste des Prüfwerkzeugs aufnehmen.

## Aus der Recherche zu Verbiss und Schäle (20.12.2026)

- Weiter offen für das Wildmodul: Wilddichten (Lücke 1); Tanne und Douglasie in Thüringen (10); Sterblichkeit nach Dauerverbiss für Eiche, Ahorn und Buche (11); Undichtigkeit von Zäunen (12); Wirksamkeit des Einzelschutzes gegen Verbiss (13); Schnee und Winterstrenge (17); Ausfall nach Fegen; Verbissprozente je Baumart in Thüringen nach 2013 und Kreiswerte; Verbiss und Äserhöhe des Muffelwilds.
- Vorschlag für `simulation/wild/annahmen.json` (noch nicht umgesetzt; Fundstellen vor Übernahme erneut prüfen): Höhenverlust je Leittriebverbiss nach Baumart statt einheitlich 1 Jahr; Dichte-Verbiss-Beziehung flacher (Potenzform mit kleinem Exponenten und Schwelle) statt nahezu proportional; Schäle als Jahresrate in schälfähigen Beständen, Eiche, Kiefer und Lärche nicht null, Schälfähigkeit nach Art begrenzen; Folgeschaden bei Buche auf die Wunde begrenzt; Wertverlust nach den Bewertungssätzen des DFWR 2024; Eichziele auf die Thüringer Reihen 2016–2022 umstellen; Äsungsindex je Waldzustand.
- Widersprüche: Form der Dichtewirkung (stetig flach, Stufe oder kein Zusammenhang); Regel „ein Jahr Zuwachsverlust“ gegen Versuchsergebnisse; Herkunft und Höhe der Grenzwerte (Tanne 9 gegen 15 %); Zaunwirkung im Versuch gegen Bundeswaldinventur; Beginn und Kosten des Thüringer Gutachtens; die Kennzahlen `vm-verbiss-bwi4-th-*` meinen „Verbiss gesamt“, nicht Leittriebverbiss.
- Nur sekundär belegt: Eiberle und Nigg (Grenzwerte, Mortalität), Dichteschwelle nach Ramirez 2018, Wertverlust nach Schäle in Prozent, Winteräsung je Habitattyp, Äsungsbedarf je Schalenwildeinheit, Eicheln je Häher.
- Nicht frei verfügbar oder gesperrt: Eiberle und Nigg 1987; Eiberle 1989; Rüegg und Nigg 2003; Kupferschmid, Wasem und Bugmann 2014; Kupferschmid u. a. 2015 und 2019; Ramirez u. a. 2018; Ammer 1996; Gill 1992; Kuijper u. a. 2010; Verheyden 2006; Trisl 1998; Kroth u. a. 1984; Prien 2004; Hofmann u. a. 2008; Bossema 1979; Thüringer Kreisgutachten 2016–2025 je Baumart und Arbeitsanleitung zum forstlichen Gutachten.
- Prüfen: Einstufung kommunaler Amtsblätter als gemeinfrei; Übernahme der sechs Grenzwerte aus BAFU 2010 und der aus einem Bild abgelesenen Thüringer Tabelle; Autorenliste im Steckbrief `di-nicola-2026`.
- Aufräumen: Abschaffung des Kreisgutachtens zum 13.01.2026 in `abschussplanung-thueringen.md` nachtragen; Verweise in `verjuengung-und-mortalitaet-im-einzelbaummodell.md` und `wolf-schalenwild-und-wald.md`; Anmerkung an `vm-verbiss-bwi4-th-*`; Prüfbericht des Wildmoduls, Abschnitt 5.

## Aus der Recherche zu den übrigen Wildarten (20.12.2026)

- Muffelwild: aktuelle Bestände und Flächen je Einstandsgebiet, Strecke je Kreis oder Hegegemeinschaft, Thüringer Moderhinkezahlen, Schadenssummen und Vergleich der Waldschäden mit Reh- und Rotwild, belegte Zaunhöhe, Positionen der Naturschutzverbände an der Quelle, Beschluss des VG Gera zur Nachtjagd im Saale-Orla-Kreis (bisher nur aus Landtag und Presse), Antworten auf die Anfragen 8/3294, 8/3306 und 8/3415.
- Rechtsstand am amtlichen Wortlaut prüfen: Geltung der ThürEGVO 2014; vierte Änderung der ThürJZVO; §§ 6, 29, 42 ThJG zur Fallenjagd (Widerspruch zwischen Lesefassung 2019 und DJV-Übersicht 2024 zu befriedeten Bezirken); Regelungen des Entlastungsgesetzes 2026 zum Abschuss außerhalb der Einstandsgebiete.
- Weitere Lücken: Flächen, Bestände und Klassenstrecke beim Damwild; Thüringer Genetikdaten zum Rotwild; Strecken von Mardern, Iltis, Hermelin, Mink, Rabenkrähe und Elster; Thüringer Daten zur Waschbär-Prädation; Goldschakal nach 2019; Otter nach 2015; Thüringer Zahlen zu Staupe, Räude, Tularämie, Aujeszky, Blauzunge und Fuchsbandwurm-Prävalenz; Gesamtzahl der Wildunfälle; Keimerfolg aus Häherverstecken in Mitteleuropa.
- Widersprüche: Muffelstrecke 2015/16 (1.447 gegen 1.435); erloschene Muffelvorkommen (26 oder mindestens 29); Moderhinke und Boden; Schäle durch Muffelwild („selten“ gegen Hauptproblem); Rotwild „500 Tiere“ gegen effektive Populationsgröße; Status des Damwilds; Kormoranabschüsse 2022–2024 (1.046 gegen 937 im selben Bericht); Haselhuhn-Auswilderung (221 gegen 195); Wildunfälle mit Verletzten (Presse gegen amtliche Statistik).
- Nicht frei verfügbar oder gesperrt: Kersting, Schönfeld und Neumann 2022, Moderhinke in Thüringer Muffelbeständen; Piegert und Uloth 2000, Der Europäische Mufflon; Tomiczek und Türcke 2003, Das Muffelwild; Lippitsch u. a. 2024; Westekemper 2022; Hohmann und Bartussek, Der Waschbär; Michler 2016; Staubach u. a. 2011; Thüringer Jagdstrecken 2023–2025 und Rote Liste Säugetiere 2021 (frei, aber hinter Zugangssperre).
- Vorschlag fürs Spiel (aus der Recherche): eigene Population für Muffelwild in und an den Einstandsgebieten und für Damwild in dessen Gebieten; Waschbär und Fuchs als Hintergrundpopulation; Einstandsgebiete als Kartenebene; Afrikanische Schweinepest als Schockereignis; Eichelhäher als Verjüngungsprozess; die übrigen Arten als Ereignis oder Kulisse; Gams und Birkhuhn nicht aufnehmen.

## Aus den Praxisstimmen, zweite Runde (20.12.2026)

- Noch ohne Stimmen: Holzverkauf, Waldkauf und Waldbewertung, Praxis der Forstbetriebsgemeinschaften. Holzernte stützt sich auf einen einzigen Unternehmer-Podcast; zum Luchs fehlt eine kritische Stimme, zum Biber eine kritische Jägerstimme; Dauerwald-Kritik kommt nur aus Österreich; Thüringer Behörden zum Wolf kommen nicht selbst zu Wort.
- Behauptungen mit Belegbedarf: Abschuss senkt Risse oder Rudelentnahme vergrößert Schäden; Wirkung der Aprilbejagung; Fachartikel gegen die Mutterbaumthese ermitteln; Pflichten der Waldbesitzer nach der EU-Entwaldungsverordnung; Genauigkeit des Harvestermaßes; Durchforstung lohnt erst ab 40–50 Fm/ha; Tannenverjüngung durch den Wolf; Wasserrückhalt durch Biber im Wald.
- Widersprüche zur Wissensbasis prüfen: Fichtenanteil Thüringen (40 gegen 31,2 %); Buchdrucker (Tageslänge, Eizahl, Entwicklungsdauer); Nationalpark als Käferquelle; „mehr Abschuss ohne Wirkung“; Winterfütterung; Haftung für Wisentschäden; Wolfswachstum; Luchs als Rehkonkurrent; Vollbaumnutzung als Gesetz oder Zertifizierungsregel.
- Namen aus maschinell verschrifteten Tonspuren und automatischen Untertiteln sind teils unsicher und in den Steckbriefen markiert.

## Aus der Gegenprüfung der Wildwerte (20.12.2026)

- Folgen für den Vorschlag zum Wildmodul: Der Exponent der Dichte-Verbiss-Beziehung ist nicht mit 0,06 belegt, sondern liegt etwa zwischen 0,05 und 0,25 und gehört als Regler in diesen Bereich; eine Schwelle ist nicht belegt. Höhenverlust je Verbiss ist nur für Fichte, Buche und Tanne mit Zahlen gestützt. Der Schneefaktor der Schäle ist 2,3, nicht 8. Schäle als Jahresrate, Eiche, Kiefer und Lärche nicht null und die Bewertungssätze des DFWR 2024 tragen; Schutzwirkung von Zaun und Einzelschutz bleibt Annahme; für die Wolfswirkung auf Verbiss gibt es keine übertragbare Zahl.
- In `simulation/wild/annahmen.json` berichtigen: Begründung von `sa-schaele-zuordnung` (die Thüringer Inventur nennt auch Eiche, Kiefer und Lärche), `sa-schaele-bezug` (Sommer- und Winterschäle werden zusammen gezählt), Hinweis auf das fehlende Thüringer Verfahren.
- Thüringer Verbissreihe 2016–2022 nach Mischungsform ist nur sekundär belegt; als Eichziel kommt der Terminaltriebverbiss der Bundeswaldinventur für Thüringen in Frage (noch als Kennzahl anzulegen).
- Muffel- und Damwild: Startbestand, tatsächlicher Zuwachs, Geschlechterverhältnis im Bestand, natürliche Sterblichkeit, Moderhinke-Häufigkeit und Wolfswirkung bleiben Spielannahmen; belegt sind Strecken, Klassenanteile, Gebietskulisse und die Regel für den Abschuss außerhalb der Einstandsgebiete (in Kraft seit 24.07.2026).
- Noch als Kennzahlen anzulegen: Geschlechterverhältnis der Muffelstrecke, Streckenaufbau Damwild, Terminaltriebverbiss Thüringen. Nicht prüfbar: Vandenberghe 2008 (gesperrt); Jagdzeit Damwild am Landesportal.

## Aus der Gegenprüfung der Modellwerte (20.12.2026)

- Die Module rechnen noch mit den alten Werten und müssen nachgeführt und neu kalibriert werden: Ereignismodul (Fichtenfläche 168.774 statt 186.707 ha, Fichtenvorrat 64,8 statt 71,7 Mio. m³, Schadholz, Käferholz, Sturmholz und Trockenschaden je Hektar, Brandgewichtung; die eigene Kennzahlenkopie des Moduls ist deshalb bewusst noch auf dem alten Stand, der zugehörige Test schlägt fehl); Kern (Lichtkoeffizient Buche und Tanne 0,146 statt 0,121, damit ist die Verjüngungskalibrierung zu prüfen); Wirtschaftsmodul (Lohnkosten 46,35 €/MAS für den Harvester und 39,22 €/MAS für den Tragschlepper, Kostenstand der motormanuellen Verfahren 2004 statt 2025, Stammholzausbeute neu einstellen); Geländemodul (Unterhang-Zuschlag höchstens 1,09).
- Die Befallsziele 2021–2024 des Buchdruckers meinen Buchdrucker und Kupferstecher zusammen und liegen als reines Buchdrucker-Ziel etwa 5–10 % zu hoch.
- Von Hand klären: Wiederaufforstungsfrist im ThürWaldG (Lesefassung 2019: 3 Jahre, Kennzahl: 6 Jahre).
- 110 Werte konnten nicht gegengeprüft werden, weil das Original für die Prüfung nicht zugänglich war (gesperrte Seiten, nur gedruckt); sie sind in der Anmerkung gekennzeichnet und behalten ihren Status. Vorrang bei der Nachprüfung: Plenterwald-, Sterbe- und Lichtwerte (Holzwarth, Schütz, Sonohat), Thüringer Wald- und Jagdrecht, Bodenmarkt. 169 Werte aus eigenen Auswertungen von Rohdaten sind nicht unabhängig prüfbar. Ungeprüft: `em-kaefer-wellen-abstand-mitteleuropa`, `em-kaefer-wellen-dauer-mitteleuropa`.

## Aus dem Faktencheck der Praxisbehauptungen (20.12.2026)

- In der Wissensbasis zu berichtigen: Herkunft der Daten von Bödeker u. a. 2023 (nicht bayerisch); Schwärmbeginn des Buchdruckers (Tageslänge und Datum widersprechen sich); „gegen Borkenkäfer wirkungslos“ zu absolut; Rechenfehler in `holzernte-und-kulturkosten.md` (13.000 + 6.000); Baumwanderungsgeschwindigkeit (60–260 m/a wahrscheinlicher); Fundstelle und fehlende Werte im Steckbrief zur Biber-Synthese; Fleischmenge Knepp; Ergebnisse von Mund u. a. 2015 ergänzen; Abschussfrage in `wolf-europa.md` (Bradley 2015, Grente 2025); Wachstumsraten im Steckbrief zum Wolfs-Statusbericht; Förderschwerpunkt Gassenabstand ab 40 m; Pflichtmitgliedschaft in der Jagdgenossenschaft; Erstattung Possen (Bezugsfläche); Schreibweise Schick.
- Abgleichzeilen der Praxisstimmen nachführen (Stammholzanteil im Dauerwald, Lübeck 2011–2013, Abschuss und Risse, Angriffe von Wölfen, Rehdichten, Damwild, Senke oder Quelle).
- Widerspruch aufnehmen: Betriebsergebnis des Lübecker Stadtwalds 2011 (Fallbeispiel gegen Landesrechnungshof).
- Restliste: 187 Behauptungen sind noch ungeprüft. Nicht prüfbar blieben neun, unter anderem Umsetzkosten und Mindestmengen beim Harvester.
- Thüringer Datenlücken: Wirkung der Bekämpfungspflicht 2018–2024, Befall an den Rändern von Nutzungsverzichtsflächen, Brandverhalten auf Käferflächen, gemessene Rehdichten.

## Stand der Nachführung (20.12.2026)

- Erledigt: die im Faktencheck gemeldeten Fehler der Wissensbasis (unter anderem Schwärmbeginn des Buchdruckers, Baumwanderungsgeschwindigkeit, Erstattung Possen, Abschussfrage beim Wolf, Gassenabstand als Förderschwerpunkt, Biber-Synthese), die doppelten Steckbriefe zur Waldkalkung, die Kennzahlen zum Streckenaufbau von Muffel- und Damwild und zum Terminaltriebverbiss Thüringen, die erweiterten Lizenzwerte.
- Noch offen: Abgleichzeilen in den Einträgen der Praxisstimmen nachführen; Possen-Angabe im Faktencheck-Eintrag zu Schutz und Recht; doppelte Steckbriefe zur Drucksache 8/2329; Abendsegler-Zeitraum in der Tabelle der Waldlaute; Wortlaut des Thüringer Jagdgesetzes zur Jagdgenossenschaft am amtlichen Text; Entscheidung, ob Texte unter MIT- oder Apache-Lizenz wörtlich übernommen werden dürfen.
- Für das Ereignismodul: Der Schwärmbeginn des Buchdruckers hängt an Temperatur und Wärmesumme, nicht an der Tageslänge.

## Nach der Nachführung der Module (20.12.2026)

- Verschlechtert und offen: Einbruch des Einwuchses im Buchenplenterwald Keula ohne Nutzung (0,66 statt Soll unter 0,25); kein Gradient der Buchenverjüngung oberhalb von 24 m²/ha Grundfläche, weil dort die Lichtuntergrenze greift; Reinertrag des Prüfbetriebs 39 €/ha (unter der Spanne 50–130 der Wissensbasis); Vorhersage des Käferjahrs 2023 (Faktor 0,36); eine Prüfung der Nestform hängt am Startwert.
- Neue Spielannahmen im Wirtschaftsmodul, die einen Beleg brauchen: Kostenstand der motormanuellen Verfahren (Hochrechnung von 2004 auf 2023 mit +0,81 % im Jahr, eher eine Untergrenze; gesucht: belegter Kostenindex oder heutige Unternehmersätze); Lohnsatz des Tragschleppers als eigene Kennzahl.
- Kennzahlen an den neuen Kalibrierstand anpassen: `kk-licht-untergrenze-laubholz`, `kk-verjuengung-hoehenzuwachsfaktor-ueber-3m`, `kk-ansamung-*`, `wm-th-stammholzausbeute-*`; Anmerkungen von `ve-hf-maschinenkosten-harvester` und `-forwarder`; Fundstelle von `em-fichtenvorrat-th-2022`; die Kennungen `em-buchdrucker-befall-2021…2024-th` meinen Buchdrucker und Kupferstecher zusammen; Bezugsgröße der Verdünnung in der Kopplungsbeschreibung des Wildmoduls.
- Gesucht: getrennte Befallszahlen für Buchdrucker und Kupferstecher in Thüringen ab 2020.

## Nach der Prüfung des Thüringer Jagd- und Stiftungsrechts (20.12.2026)

- Am amtlichen Wortlaut geprüft: Thüringer Jagdgesetz (Stand der Änderung vom 30.12.2025) und Thüringer Stiftungsgesetz (Stand der Änderung vom 2.7.2024).
- Weiter ungeprüft, weil nur in Verordnungen geregelt: Kirrung und Fütterung, Zuwachsraten und Abschussgliederung, Nachtzieltechnik, Fallenkontrolle (Ausführungsverordnung zum Jagdgesetz, Gesamtausgabe mit Stand 6.7.2026) und die Jagdzeiten im Einzelnen (Jagdzeitenverordnung einschließlich der Änderung von 2026).
- Offen: Anwendung von § 56 Abs. 1 Nr. 3 ThJG, der auf einen falschen Absatz verweist; Verhältnis von § 8 Abs. 2 ThürStiftG zum Stiftungsrecht des BGB seit 1.7.2023.
- Bundeswaldgesetz: Stand des Gesetzgebungsverfahrens in der Parlamentsdatenbank nachsehen; Vorentwurf vom November 2023 und gesammelte Verbändestellungnahmen sind frei abrufbar, aber noch nicht ausgewertet.

## Nach der Recherche zu den Holzerntekosten (20.12.2026)

- Für das Wirtschaftsmodul: Der bisher angenommene Kostenfaktor 1,166 für die motormanuellen Sätze von 2004 liegt unter allen belegten Reihen; belegt sind 1,52 (Spanne 1,45–1,61) bis 2023 und 1,66 bis 2025. Der Entfernungszuschlag von 10 % je 100 m in der Ebene ist etwa doppelt so hoch wie belegt (rund 4 %). Der Lohnsatz des Tragschleppers hat jetzt eine eigene Kennzahl. Die Umstellung des Moduls steht aus.
- Noch gesucht: freie deutsche Unternehmerpreistafeln nach Stückmasse; Thüringer Preise für gewöhnliche Harvesterhiebe; Aufteilung Regie und Unternehmer im Thüringer Staatswald; Leistungsentwicklung der Harvester seit 2011; Lohntabellen der Waldarbeiter 2004–2010 und 2013–2019; Umsetzkosten je Fahrt; Zuschläge für Kleinmengen, Käferholz und Entrindung.
- Kupferstecher in Thüringen: ab 2020 nur als Differenz abgeleitet, Jahreszuordnung 2022–2024 unsicher, im Staatswald nicht aufteilbar.

## Nach der Recherche zu Licht und Buchenverjüngung (20.12.2026)

- Für das Kernmodell: Sensormessungen unter dichtem Buchenschirm liegen im Mittel bei 1,5–2,9 % Licht und sinken mit der Grundfläche weiter; die harte Lichtuntergrenze von 3,1 % ist damit nicht belegt. Vorschlag: Licht = 100·exp(−b·G) ohne Untergrenze, b für Buche 0,09–0,12 je m²/ha, gemeinsam mit der Ansamung neu kalibrieren; Keula ohne Nutzung, Weberstedter Holz und Langula als zurückgehaltene Prüfziele. Die Umstellung steht aus; die abgeleiteten b-Werte sind Schätzungen.
- Noch gesucht: ein aus Messungen angepasster Koeffizient für Buche und Tanne; Licht je Grundflächenklasse auf den Flächen der Biodiversitäts-Exploratorien; Sterberate der Verjüngung zwischen 1 und 5 % Licht; Zeitreihe der Stämme 7–12 cm nach Nutzungsaufgabe; Licht unter Tannenschirm.

## Nach der zweiten Runde des Faktenchecks (20.12.2026)

- 39 Behauptungen bleiben nicht prüfbar; sie stehen nach Grund gruppiert am Ende des Haupteintrags zum Faktencheck.
- Vom Faktencheck gemeldete Stellen der Wissensbasis, die nachzuführen sind: Waldzustand („15 % gesund“ ist ein Flächenanteil), Hohe Schrecke (Laufzeit, Summe, Fläche, Zahl der Urwaldreliktarten), Hirschkäfer in der Roten Liste Thüringen, Gassenabstand im Thüringer Staatswald (20 m oder ein Vielfaches), Thüringer Wegedichten, Kosten der Regiejagd, Flächenprämie 2021 und Förderreihe 2015–2024, Steckbrief zur bayerischen Biber-Drucksache, doppelter Steckbrief zur Drucksache 8/2329, Abgleichzeilen in den Einträgen der Praxisstimmen.
- Nur sekundär belegt und nachzulesen: Mindestherdengröße der früheren Thüringer Herdenschutz-Richtlinie; Finanzierung der Landesforstanstalt nach Drucksache 8/2232.

## Nach der Umstellung des Wirtschaftsmoduls und dem Lichtversuch im Kern (20.12.2026)

- Wirtschaft: Der Reinertrag des Prüfbetriebs liegt mit 15,3 €/ha nur noch knapp im Soll gegen das Testbetriebsnetz und weit unter der Spanne 50–130 €/ha der Wissensbasis; Ursache klären (Erlösseite, Sortierung, Fixkosten mit uneinheitlichem Kostenstand). Fehlende Kennzahlen: Index der vollmechanisierten Ernte 2011–2023, Rückepferd 2023 mit Herleitung, Mehrkosten je 100 m am Hang mit Neigungsklassen, Index 2023–2025 für den Gebirgsharvester.
- Kern: Die Lichtfunktion ohne Untergrenze trifft die Verjüngungsziele nur mit einem Kronendach, das heller ist als gemessen, und verfehlt dann zwei bisher bestandene Prüfungen; verworfen. Nächste Kandidaten: Lichtverteilung im Bestand statt Mittelwert; andere Antwort der Verjüngung unter 5 % Licht; ein an Messungen mit Grundfläche angepasster Koeffizient.

## Nach der dritten Runde der Praxisstimmen (21.12.2026)

- Schieflagen: keine eigene Folge zu Versicherung, Erbe und Generationswechsel; zum Muffelwild keine staatliche Wildbiologie und keine Stimme mit Thüringer Bezug; zum Luchs keine selbst sprechende kritische Jäger- oder Schafhalterstimme; zum Dauerwald weiter keine deutsche forstliche Gegenstimme; ThüringenForst, Waldbesitzerverbände und der Ökologische Jagdverband ohne eigene Sprecher; traditionelle Jagdstimmen schwächer als geplant, weil ein Anbieter den Abruf sperrte (sieben Folgen ausgefallen).
- Die in Runde 3 gesammelten Behauptungen und Widersprüche zur Wissensbasis sind noch nicht geprüft; die Abgleichzeilen der Einträge sind noch nicht auf den Stand des Faktenchecks gebracht.
- Der Thüringer Wolf-Managementplan 2025 fehlt in der Wissensbasis.

## Nach der dritten Runde des Faktenchecks (21.12.2026)

- Erledigt: Die Behauptungen der dritten Runde der Praxisstimmen sind geprüft, die Abgleichzeilen aller Einträge nachgeführt, der Thüringer Wolf-Managementplan 2025 (Stand 15.08.2025) ist eingearbeitet. Er ist kein Managementplan nach § 22d BJagdG; frühere Aussagen dieser Datei zu einem fehlenden Plan betreffen nur diesen.
- 109 Behauptungen aus drei Runden bleiben nicht prüfbar (Listen im Haupteintrag zum Faktencheck).
- Noch nachzuführen: Waschbär Thüringen (Peter 2024, Volmer und Müller 2020); Mischungsbelege beim Buchdrucker; Folgebefall nach Schneebruch; Privatwaldanteil 45 % nach Bundeswaldinventur 2022 im Betriebsgrößenvergleich; Wasserstandsanstieg nach Kahlschlag im Moorwald; Kleinprivatwaldanteil im Steckbrief zur Bundeswaldinventur; Nachtjagd nach der geänderten Ausführungsverordnung; Zahl der Thüringer Rudel; drei Faustregeln im Rewilding-Eintrag der Praxisstimmen; Änderung der Pflanzgutförderung zum 1.8.2023.

## Nach der Auswertung von 204 Werken der Beschaffungsliste (21.12.2026)

180 Werke der Beschaffungsliste sind am Original gelesen und eingearbeitet (173 neue Quellensteckbriefe, 212 neue Kennzahlen; zahlreiche Kennzahlen von „Schätzung“ oder Sekundärbeleg auf „belegt“ gehoben oder berichtigt). Nachgetragen sind die Themengruppe Wachstum und Standort (18 Werke, 51 Kennzahlen: Standortindex nach Relief für Fichte, Tanne und Traubeneiche, Feuchte- und Lageindizes, Kaltluftseen, Waldrandklima, Keimung nach Exposition) und Weber 1924. Offen geblieben oder neu entstanden:

- **Weiter zu beschaffen (Liste):** Hoch, Schopf und Weizer 2019 (Buchdrucker); Kautz u. a. 2013 („Sonneneffekt“); Ellenberg, Zeigerwerte; Scherzinger 1996; Glutz von Blotzheim, Bände 10–14; Schall u. a. 2018, Ergänzungsmaterial mit Tab. S1; Kupferschmid 2015; Vera 2000; Kramer-Schadt 2020; Rosenthal 2015; Verwaltungsvorschrift Erholungswege 2012 mit Änderung 2021. Die Anlagen 1–3 der Thüringer Richtlinie Waldumweltmaßnahmen 2024 sind inzwischen gelesen (siehe nächster Abschnitt).
- **Sanitärhieb-Schwelle:** Die verbreitete „80-%-Schwelle“ steht nicht in der Fachveröffentlichung Stadelmann u. a. 2013; die Modellarbeiten nennen Wirkungen erst ab 80–95 % Räumung. Als Streitstand geführt; für das Ereignismodul ist eine Wirkungskurve statt einer Schwelle zu prüfen.
- **Griess u. a. 2012:** ist eine Auswertung der Waldzustandserhebung Rheinland-Pfalz, keine Simulation; die über Hlásny u. a. 2019 übernommenen Klimawerte stehen dort nicht. Im Faktencheck berichtigt; weitere Stellen, die Hlásny 2019 dazu zitieren, noch durchsehen.
- **Für die Module vorgemerkt (Code unverändert):** PHENIPS mit getrennten Schwellen für Schwärmen (60,5 Gradtage) und Befall (140,3 Gradtage); Einzelbaum-Überleben nach Brandl u. a. 2020; Verjüngung mit getrennter Etablierung und lichtabhängigem Überleben; Rissrate, Beutewahl und Verbisswirkung des Wolfs; Erholungszeiten von Rückegassen nach Bodengruppe; Trockenstress-Schwellen der Buche (Umrechnung auf relatives Bodenwasser braucht eine Annahme je Bodenart); Substitutionsfaktor der Holznutzung als Spanne.
- **Nur teilweise gelesen** (einschlägige Kapitel vollständig, Rest kursorisch; in den Steckbriefen vermerkt): Gossner 2004, Stringer 2016, Heering 1956 (beide Teile), Hlásny 2021, Jenkins 2014, Leverkus 2021, Möller 1921 (Frakturdruck, ausgewählte Seiten), Rautio u. a. 2025, Bossema 1979, Pesendorfer 2016, Gill 1992.
- **Nicht geprüft:** Rechtskraft der Wisent-Urteile; Seitenangabe Ross u. a. 2023 (nur Vorabfassung gelesen); Lizenzangaben bei Buxton 2018 und da Silva 2014 weichen von der früheren Annahme ab und sind jetzt als urheberrechtlich geschützt geführt.
- **Nachgetragen:** Dieler 2017, Gasc 2017, Kupferschmid 2019 und 2013, Minasny 2018 und Petriţan 2007 sind gelesen. Neue Streitstände: Sterben der Buchenverjüngung bei wenig Licht (Dickung gegen Urwald, etwa Faktor zehn), Rangfolge der Schattentoleranz von Esche und Bergahorn, Höhe der Verbiss-Grenzwerte (Sättigung schon ab etwa 5–10 % Verbiss). Das Original der Eiberle-Grenzwerte ist weiter ungelesen.

## Nach der Auswertung von 14 weiteren Werken (21.12.2026)

Gelesen und eingearbeitet: Bonnot u. a. 2020, Gleich 2008, Müller und Klein 2007, Castro Monzon u. a. 2022, Larrieu u. a. 2012, Großmann u. a. 2023, Meyer u. a. 2022, Schulze u. a. 2022, Klausnitzer 2012, Thüringer Landesprogramm Extremwetter 2024, Richtlinie Waldumweltmaßnahmen 2024 mit Anlagen 1–3, WBW 2019, Müller u. a. 2024, Vollmuth 2021; dazu van Haaften 1974 (Muffelwild des Mittelmeergebiets). 13 neue Quellensteckbriefe, 66 neue Kennzahlen.

- **Berichtigt:** Faktencheck FC-Q01 („Pflanzgut wird zu 100 % bezuschusst“) von „falsch bzw. überholt“ auf „stimmt unter Bedingungen“ (Landesprogramm Extremwetter, nur nach Kalamität, Besitz bis 20 ha, Mischungsvorgaben). Waldumweltmaßnahmen: feste Jahresbeträge statt „bis zu“. Mittelwaldfläche 1883: Vollmuth nennt 895.003 ha; die ihm bei Kamp 2022 zugeschriebenen 790.000 ha stehen dort nicht (Kennzahl jetzt `umstritten`).
- **Geschlossen:** Herkunft der Empfehlung „10–20 % der Fläche für Habitatbäume“ (Larrieu u. a. 2012, Expertenempfehlung); Stellungnahme des WBW 2019 am Original geprüft; BWI-3-Flächen für Mittel- und Niederwald in Thüringen.
- **Neue Streitstände:** Flächenanteil der Habitatbaumgruppen in Baden-Württemberg (2,6 % gegen 0,40 %); Buchensterben nach Dürre im Wirtschaftswald gegen Reservat (Meyer u. a. 2022 gegen die Warnung vor aufgelichteten Beständen); Froschlurche als Wirte von Bsal; Holzkäferarten im Hainich (488 gegen 522); Ursache der Krautschichtverarmung im Kalkbuchenwald.
- **Nur teilweise gelesen:** Vollmuth 2021 (Kapitel zu Waldbau, Flächenentwicklung und Ökonomie vollständig, vegetationskundliche und ideengeschichtliche Kapitel kursorisch; frei zugänglich, daher nicht mehr auf der Beschaffungsliste).
- **Nicht geprüft:** Zusatzmaterial zu Bonnot u. a. 2020; Bildtabellen 2–27 bei Müller u. a. 2024 nicht zellenweise; drei Zahlen der WBW-Stellungnahme sind dort selbst sekundär; Fehler in Text und Tabellenbeschriftung bei Müller und Klein 2007 (Tabellenwerte verwendet).
- **Für die Module (Code unverändert):** Tageskurve des Rehs mit Dämmerungsanteil und Wirkung von Störung, Jagdzeit und Luchs; Dürrezuschlag der Buche je nach Bestandesschicht statt pauschal; Flächenanteil der Habitatbaumgruppen als Stellgröße; Landesprogramm Extremwetter als eigenes Förderregime (Kennzahlen `foerderung-th-lp-*` getrennt von der übrigen Thüringer Förderung behandeln); Waldumweltmaßnahmen als Festbeträge; Ausschlagfähigkeit und Kenngrößen des Mittelwalds; weite Toleranzen bei Werten aus dem Testbetriebsnetz.
- **Weiter zu beschaffen:** Tomiczek und Türcke 2003 (Buch „Das Muffelwild“); zur Klärung der Mittelwaldfläche 1927 wäre Hesmer 1937 nötig (für das Spiel nicht zwingend).

## Nach der Nacharbeit früher ausgewerteter Werke (21.12.2026)

Eine Bestandsprüfung hat neun Werke gefunden, die nicht oder nur in Teilen ausgewertet waren; sie sind nachgearbeitet (4 neue Quellensteckbriefe, ein neuer Eintrag `geodaten/naturraum-steckbriefe-thueringen.md`, 150 neue Kennzahlen).

- **Neu ausgewertet:** Hiekel u. a. 2004 (alle 45 Naturräume; Geologie und Gewässer kursorisch), Berichtsdaten des Nationalen FFH-Berichts 2019 für die Wald-Lebensraumtypen (Thüringer Typen vollständig, übrige kursorisch, Bildseiten nicht), Landeswaldprogramm Thüringen 2006, Merkblatt Naturverjüngung (Fassungen 2021 und 2025), DQS-Kontrollstichprobe 2004, Waldentwicklungstypen ForstBW 2014 (als Vergleichsvorgabe aus Baden-Württemberg), Waldumbaukonzepte der Länder (Wissenschaftliche Dienste 2019), Rote Liste Fische und Rundmäuler 2021.
- **Berichtigt:** Laubholz-Mindestanteil bei geförderter Naturverjüngung 30 % → 40 % (Fassung 2025); Naturraum 7.4 nicht „überwiegend Landwirtschaft“; eine Fundstelle der Naturraum-Kennzahlen; Fachanweisung Waldbau benannt.
- **Neue Streitstände:** Trends einzelner Wald-Lebensraumtypen im FFH-Bericht 2019 gegen 2025 (9160, 9170, 91E0, 91F0, 9410); Klimareihe 1961–1990 bei Hiekel gegen 1991–2020; Waldanteil im Landeswaldprogramm (35 % gegen 33 %).
- **Weiter zu beschaffen:** das FFH-Handbuch (Teilband Wälder) selbst; Aktionsplan Wald 2030ff (Thüringen).

## Nach der vierten Runde der Praxisstimmen (21.12.2026)

45 weitere Videos ausgewertet (gesamt 250 Beiträge), 45 Quellensteckbriefe; vier Einträge der Praxisstimmen ergänzt (Wolf und Luchs, Borkenkäfer und Waldschutz, Forstunternehmer und Holzernte, Holzmarkt und Waldbesitz). Zwei Steckbriefe betreffen Aufnahmen, die schon in anderer Fassung ausgewertet waren; sie sind als Dubletten vermerkt und werden nicht doppelt gezählt.

- **Noch nicht geprüft:** 88 neue Behauptungen (77 ausdrücklich so gekennzeichnet); die Bilanz des Faktenchecks umfasst weiter nur die Runden 1–3. Darunter zwei Widersprüche zur Wissensbasis: Waldpreise von 1–4 €/m² (Thüringer Median 0,55 €/m²) und „50–100 Käfer töten eine Fichte“ (Wissensbasis: wenige hundert).
- **Nicht ausgewertet:** zehn der 55 ausgewählten Videos, darunter der ganze Themenblock Wasserrückhalt (fünf Videos), dazu Beiträge zu Jagd, 3D-Forsteinrichtung und CO2.
- **Lücken der Stimmen:** weiterhin keine luchskritische Stimme aus Thüringen; ThüringenForst spricht in keinem der neuen Videos selbst.
- **Unsicher:** viele Sprechernamen sind aus automatischen Untertiteln erkannt und in den Steckbriefen als unsicher markiert; in einem Video fehlen etwa 30 Sekunden einer Stellungnahme.

## Nach dem Zu-Ende-Lesen teilweise ausgewerteter Werke (21.12.2026)

17 Werke nachgelesen, davon 11 jetzt vollständig; 36 neue Kennzahlen. Der Holzmarkt-Block der Praxisstimmen ist vollständig neu ausgewertet (36 statt 24 Behauptungen, mehrere Zuordnungen berichtigt).

- **Berichtigt:** Flugstrecken des Eichelhähers (Mittel 263 m, Median 200 m; der frühere Wert galt für eine andere Häherart); Einordnung der Dichte von 200 Weibchen/m² beim Buchdrucker (Grenze zwischen Begrenzung durch Käferzahl und durch Brutraum, keine Schwelle der Massenvermehrung); Lebensraumtyp 91G0 in Thüringen amtlich nicht geführt.
- **Weiter teilweise gelesen:** Goßner 2004, Rautio u. a. 2025, Vollmuth 2021 (jeweils die nicht einschlägigen Kapitel).
- **Weiter zu beschaffen:** die Anhänge mit den Koeffizienten zu Hülsmann u. a. 2018 und Holzwarth u. a. 2013 (auf den Verlagsseiten nicht automatisch abrufbar); Thüringer Richtlinie Waldumweltmaßnahmen in der Fassung 2025.
- **Nicht geprüft:** Aussage „seit 2026 keine Erstanträge für Waldumweltmaßnahmen“ im Fördereintrag; Thrippleton u. a. 2021 (frei zugänglicher Vergleich von Mortalitätsalgorithmen) ist noch nicht ausgewertet.
- **Lücken:** freiwilliger Landtausch (§§ 103a ff. FlurbG); Deckung von Waldflächen durch eine Privathaftpflicht.
- **Für die Module (Code unverändert):** Buchenprachtkäfer (Tagesgrade, Abwehr der Buche als Hauptsterblichkeit), Räumung und Brandgefahr, Hähersaat nur bei heimischen Eichen, Dauerwald (Fällschäden, Keimlingssterblichkeit, Erntekostenaufschlag), Mortalität je Art nur mit Modellform, Koeffizienten fehlen (Ausweg: eigene Schätzung aus frei lizenzierten Kalibrierdaten).

## Nach der vierten Runde des Faktenchecks (21.12.2026)

99 Behauptungen geprüft (10 stimmen, 57 unter Bedingungen, 5 umstritten, 7 falsch oder überholt, 20 nicht prüfbar), dazu 17 Dubletten; über alle Runden 626. 53 neue Quellensteckbriefe, 54 Kennzahlen.

- **Waldpreise:** Die in Videos genannten 1–4 €/m² beschreiben süddeutsche Verhältnisse (Bayern 2015–2024 im Durchschnitt 2,50–3,44 €/m², eigene Rechnung aus Geld- und Flächenumsatz) und widersprechen dem Thüringer Median von 0,55 €/m² nicht. Offen: amtliche Auswertung der Preise nach Flächengröße.
- **Buchdrucker:** „50–100 Käfer töten eine Fichte“ ist für vitale Fichten falsch; der Erstangriff braucht etwa 200 Käfer und mehr. Offen: bezifferte Schwelle unter Trockenstress; die Originalarbeit dazu steht auf der Beschaffungsliste.
- **Nachgetragen (21.12.2026):** Die Urteile zum Holzmarkt-Block sind eingetragen, zwölf weitere Behauptungen geprüft (Runde 4 damit 111, alle Runden 638). Ein Urteil geändert: Kiefernrundholz „rund 30 % teurer als 2022“ ist nicht prüfbar (vorher: stimmt unter Bedingungen). Offen: Monatswerte des Kiefernindex, Thüringer Förderung des freiwilligen Landtauschs, Holzverkauf als privates Risiko in der Haftpflicht. Zwei Steckbriefe zur selben Ausgabe des bayerischen Holzmarktberichts sind zusammenzuführen.
- **Gemeldet, nicht geprüft:** Seitenangabe zu −16 % Fichte im Eintrag zur Bundeswaldinventur (vermutlich S. 34 statt 42–43); Seitenangabe der Befallsmerkmale in einem Steckbrief (S. 10 statt 9).
- **Nicht prüfbar:** 20 Fälle (unveröffentlichte Betriebsunterlagen, fehlende Statistik, nicht frei lesbare Studien); Liste im Haupteintrag des Faktenchecks.

## Nach der Recherche zum Wasserrückhalt im Wald (21.12.2026)

Sechs neue Einträge unter `wasser-landschaft/`, 57 Quellensteckbriefe, 162 Kennzahlen (33 davon Schätzungen; viele belegte Werte sind Modellwerte).

- **Berichtigt:** Die bayerische Auswertung zum Hochwasserschutz stützt nicht, dass Entwässerung Hochwasserspitzen mindert; sie räumt es nur ein (Fundstelle S. 18 statt 17). Zuständigkeit für Gewässer zweiter Ordnung im Überblickseintrag (Landkreis, nicht Landesamt).
- **Nicht belegt:** Wasserhaushalt von Dauer- und Plenterwald gegenüber Altersklassenwald; gemessene Wirkung von Mulden, Querabschlägen und Grabenverschluss auf Mineralboden; Lebensdauer von Holzbarrieren; Bremswirkung liegenden Totholzes am Hang; Wirkung von Keylines; für Thüringen Grundwasserneubildung unter Wald nach Region, Länge der Waldgräben, Verfahrensdauern und Gebühren.
- **Streitstände:** Erholung des Wasserhaushalts nach Kahlfläche (4 Jahre gegen 15–25 Jahre); Abflussspitzen nach Kalamität; Wirkung der Rückegassen auf Parzelle und im Gebiet; Rigolen; Kombination der Förderprogramme für dieselbe Maßnahme.
- **Rechtlich offen:** Begriff der „untergeordneten Bedeutung“ eines Grabens; Einordnung eines Grundwasserstaus in einem ausgenommenen Graben; Nachfolge der Bundesprogramme nach 2026.
- **Für die Module (Code unverändert):** Interzeption und Sickerung nach Baumart, Abflussbeiwerte, Versickerung auf Wegen und Fahrspuren, Mindestvolumen für wirksamen Rückhalt, Stückkosten der Maßnahmen, Genehmigungswege.

## Nach den Recherchen zu Großereignissen und Klimaprojektionen (21.12.2026)

Sechs Ereigniseinträge (Schneebruch 1980 und 1981, Nonne 1994–1996, Sturm und Borkenkäfer ab 1946, Immissionsschäden um 1989, Sturmserie Februar 2022, Niklas 2015 mit weiteren Winterstürmen), 42 Quellen, 72 Kennzahlen. Zwei Einträge zu Klimaprojektionen (Naturräume und Kreise; Datenquellen und Lizenzen), 28 Quellen, 719 Kennzahlen.

- **Berichtigt:** „Schneebruch 1980/81“ sind zwei getrennte Ereignisse (April 1980 Ostthüringen, Dezember 1981 Thüringer Wald und Schiefergebirge); Wiederkehr schwerer Nassschnee-Ereignisse 2 in 80 Jahren.
- **Streitstände:** Schadholz 1981 (4 bis 5,4 Mio. fm, Maßeinheit ungeklärt); Nachkriegskalamität (2 oder 5 Mio. fm); Schadholz Februar 2022 (675.000 fm nach Betriebsmeldung, 502.400 m³ amtlich); Sommerniederschlag und heiße Tage in den Projektionen (die Kreissteckbriefe des Landes liegen weit über den EURO-CORDEX- und CMIP6-Auswertungen).
- **Offen:** Schadflächen 1980 und 1981 nach Bezirken; Käferfolgeschäden 1982–1985; Kosten der Nonnenbekämpfung; Thüringer Zahlen zu Emma 2008, zum Orkan 1972 und zur Dürre 1976. Regionalisierte CMIP6-Werte gibt es bisher nur für SSP3-7.0 und nur je Naturraum; Wasserbilanz nach CMIP6 und Thüringer Projektionen für Buchdrucker-Generationen, Waldbrandtage, Schneedecke und Sturm fehlen.
- **Noch zu tun:** Die sechs Kreiskennzahlen `geo-proj-*` zu Sommerniederschlag und heißen Tagen 2071–2100 auf „umstritten“ setzen; das berührt einen Parameter und geschieht mit der Anpassung der Module. Kreiswerte der Landessteckbriefe sind wegen der Nutzungsbedingungen der Quelle nur als Spannen wiedergegeben.
- **Für die Module (Code unverändert):** drei Klimapfade je Naturraum-Gruppe und Jahrzehnt; Ereignistypen Nassschnee-Großbruch, Nonne an Fichte, mittelstarker Wintersturm.

## Nach der Recherche zu Gewässern und Feuchtgebieten (21.12.2026)

Elf Einträge unter `wasser-landschaft/` (Überblick mit Liste aller Flächenarten, Recht, Quellen, Bäche und kleine Flüsse, Tümpel und Altwasser, Teiche, Seen und Talsperren, Wasservögel und Jagd, Röhrichte, Feuchtwiesen, offene Moore), 50 Quellen, 162 Kennzahlen.

- **Offen:** Fläche je Biotoptyp in Thüringen; Thüringer Erhaltungszustände der Gewässer-, Moor- und Feuchtwiesen-Lebensraumtypen; Vorkommen des Lebensraumtyps 3270; Fließgewässer-Typenkarte; Zahl der Quellen, Erdfall- und Abbaugewässer; Thüringer Beobachtungen zum Austrocknen von Tümpeln, Quellen und Mooren 2018–2022; Fördersätze je Hektar und Teichbaukosten; aktueller Wortlaut der Jagdzeitenverordnung und Änderungen des Fischereigesetzes nach 2014.
- **Spielannahmen ohne Beleg:** Verlandungsraten (Tümpel im Verfahrenseintrag etwa 10 Jahre, im neuen Eintrag 10–20 Jahre; zu vereinheitlichen).
- **Widersprüche in den Quellen:** Kormoranabschüsse (Drucksache 8/1334: 1.172 für 2023, 1.079 für 2024, gegen die Werte des Kormoranberichts); Zahl der Trinkwassertalsperren (6, 7 oder 8); Stauraum der Bleilochtalsperre (213 oder 215 Mio. m³).
- **Streitpunkt:** Eigentum am Bachbett bei natürlichen Gewässern zweiter Ordnung (Gemeinde nach § 4 ThürWG, nicht ohne Weiteres der Waldbesitzer).
- **Nur sekundär belegt:** Zahl der Erdfälle, Querbauwerke erster Ordnung, Zahl heimischer Fischarten, Torfmooswachstum.

## Nach den Recherchen zu Offenland und Jagdhunden (21.12.2026)

Offenland: sieben Einträge unter `offenland/` (Überblick mit 37 Flächenarten und Übergangstabelle; Pflege, Förderung und Recht; Grünland; Weiden und Streuobst; Trockenrasen und Heiden; Fels und Abbau; Hecken, Säume, Brachen; Äcker, Wege, Trassen), 266 Kennzahlen. Jagdhunde: ein Eintrag, 35 Kennzahlen, Ergänzungen in sieben vorhandenen Einträgen.

- **Berichtigt:** Jagdhunde werden in Thüringen bei Wolfsübergriffen seit 2020 nicht mehr ausgeglichen; genetisch bestätigt ist bundesweit nur ein Übergriff auf einen Jagdhund (2021); „4–15 Hunde je 100 ha“ bei Bewegungsjagden ist eine Spielannahme, gemessen sind unter 2 bis 16.
- **Noch zu berichtigen:** Im Verfahrenseintrag zu Waldrand und Waldwiese gilt der Entbuschungswert von rund 595 €/ha nur für lockeren Jungwuchs (geschlossenes Gebüsch 20.000–31.000 €/ha); Bergwiesenfläche des Naturschutzgroßprojekts (952 ha Bergwiesen, rund 1.445 ha Berggrünland statt 1.500 ha); Daten 2025 für die Fels-Lebensraumtypen nachtragen; zwei Steckbriefe zu demselben Aufsatz über Weinbergsbrachen zusammenführen.
- **Nur sekundär belegt:** KULAP-Sätze 2022 (Richtlinie im Original nicht abrufbar); Hundegeld im Landeswald; Trefferlage bei Bewegungsjagden.
- **Streitpunkte:** gesetzlicher Schutz von Hecken in Thüringen (Kartierdaten gegen Gesetzeswortlaut); Unfallversicherungsschutz von Hundeführern.
- **Offen:** Thüringer Flächen und Erhaltungszustände je Offenland-Lebensraumtyp; Flächenverluste seit 2000; Thüringer Sukzessionsmessungen außer einem Gebiet; Kosten für Plaggen, Brennen und Trassenpflege; Wildschäden auf Wiesen und Äckern am Waldrand; Thüringer Nachsuchenzahlen und Erfolgsquoten; deutsche Verletzungsraten von Jagdhunden; Wirkung von Schutzwesten.

## Nach den Recherchen zu Bestandsschätzung, Wildschutz und jagdlichen Einrichtungen (21.12.2026)

Bestandsschätzung: zwei Einträge (Zählverfahren; Weisergatter und Verbissaufnahme), 71 Kennzahlen. Zaun und Einzelschutz: vorhandener Eintrag vertieft, 65 Kennzahlen. Jagdliche Einrichtungen: drei Einträge (Ansitzeinrichtungen; Kirrung, Fütterung, Luderplatz; Äsungsflächen, Salzlecken, Suhlen), 96 Kennzahlen.

- **Berichtigt:** Thüringen hatte 1996–1998 eine landesweite Losungszählung (vorher „kein landeseigenes Zählprogramm“); Prüfpflicht für Hochsitze und Ursachen tödlicher Jagdunfälle im Ansitz-Eintrag; Rechtsstand und Abstände im Kirrungs-Eintrag; Pfahlhaltbarkeit, Rückbauquote von Wuchshüllen und Standdauer von Zäunen (Praxis rund 13–17 Jahre) im Zaun-Eintrag; die Schwelle Zaun gegen Einzelschutz ist eine Spanne (auf 1 ha rund 470 bis 3.250 Pflanzen), keine feste Zahl.
- **Noch zu prüfen:** Fundstelle und eine Zählung im Steckbrief zu Milner u. a. 2014; Ergänzung des Steckbriefs zu Hunger und Herzog 2019 um die Seiten 57–59; Paragrafen des Jagdgesetzes zu Jagdhunden am amtlichen Wortlaut.
- **Für die Module:** Die Kostenwerte für Zaun (4.080 €/ha) und Wuchshülle (2,77 €) im Wirtschaftsmodul haben Preisstand 2012 und liegen am unteren Rand der belegten Kosten; Umstellungsvorschlag im Eintrag. Jedes Zählverfahren ist als Messinstrument mit Kosten, Wartezeit, Erfassungsfaktor und Streuung beschrieben.
- **Nicht belegt:** Stückpreise und Lebensdauer von Kanzeln und Drückjagdböcken; Breite, Pflege und Kosten von Schussschneisen und Pirschwegen; gemessener Verbiss um Kirrungen; Wirkung von Äsungsflächen, Prossholz und Salzlecken auf Verbiss und Schäle; Jagderfolg an Luderplätzen; gemessene Undichtigkeit von Zäunen; Verlagerung des Verbisses durch Zäune; Wirksamkeit von Verbissschutzmitteln und Hüllen in Prozent; ob die Thüringer Losungszählung nach 1998 weiterlief.
- **Rechtlich offen für Thüringen:** Zustimmung des Grundeigentümers und Grenzabstand für Ansitzeinrichtungen; Regel für Luderplätze; Zulässigkeit von Wildäckern im Wald; ob das Anfüttern am Saufang als Kirrung gilt.
- **Streitstände:** Kraftfutter und Schäle; Flächenanteil von Äsungsflächen (0,25 bis 5 %); Pflege im Weisergatter (Bayern verbietet, Baden-Württemberg verlangt sie); Genauigkeit des Zähltreibens.

## Nach der Recherche zu Wildkameras (21.12.2026)

Neuer Eintrag `wild-jagd/wildkameras.md` (Leistung, Dichteschätzung, Praxis, Kosten, Auswertung), 42 Kennzahlen; Eintrag `alltag/wildkameras-datenschutz.md` überarbeitet.

- **Berichtigt:** Die Position der Thüringer Datenschutzaufsicht ist jetzt belegt (keine Meldepflicht mehr; Auflagen zu Höhe, Ausrichtung, Einzelbild, Beschilderung, Löschfrist in der Regel 72 Stunden); die Speicherfristen der Länder stehen nebeneinander (48 und 72 Stunden).
- **Eigene Annahme:** Die Formel, nach der die Streuung einer Dichteschätzung mit der Kamerazahl sinkt, ist nur an zwei Eichpunkten belegt.
- **Nicht belegt:** um welchen Faktor eine Kirrung die Ereignisrate erhöht; Diebstahlquote je Kamera und Jahr; Wirkung der Höhenauflage auf den Erfassungsbereich; veröffentlichte Kameradichten für den Thüringer Wald; Thüringer Vergleich Kamera gegen Lockstock bei der Wildkatze.
- **Rechtlich offen:** Rechte des Waldeigentümers gegenüber Kameras des Jagdpächters oder Dritter; Einordnung von Kameras des Landesforstbetriebs.
- **Nicht gelesen (nicht frei zugänglich):** die Ursprungsarbeiten zu mehreren Dichteverfahren; sie stehen auf der Beschaffungsliste.

## Nach der Recherche zu vier Betriebsthemen (21.12.2026)

Vier Einträge (Rechtsschutz und Streitkosten; Feinerschließungsrichtlinien im Ländervergleich; Fallzahlen zu Walddelikten; Weihnachtsbäume und Schmuckreisig), 190 Kennzahlen, 41 Quellen.

- **Berichtigt:** Seitenangabe zur Thüringer Dienstordnung Waldbau (S. 13 statt 12).
- **Noch nachzutragen:** die Plantagenregel aus § 2 ThürWaldG in den Steckbriefen des Waldgesetzes und im Eintrag zum Bundeswaldgesetz; Herkunft der 40 cm Gleistiefe im Faktencheck (Leitfaden von 2022, nicht Landesrichtlinie).
- **Nicht belegt:** Prämien für Einzelverträge der Waldversicherung und die Versicherungsdichte in Deutschland; Fallzahlen zum Holzdiebstahl (die Kriminalstatistik hat keinen Schlüssel dafür); eine vollständige Deckungsbeitragsrechnung für Weihnachtsbäume; Wirkung von Ortungsgeräten im Holzpolter.
- **Eigene Rechnung (Schätzung):** Prozesskosten erster Instanz; Erlös je Hektar Weihnachtsbaumkultur vor Kosten.
- **Für Thüringen ungeregelt:** Gassenbreite, Spurtiefe und Bodenschutz nach Substrat in der Feinerschließung.

## Nach der Recherche zu Bauwerken und Anlagen im Revier (21.12.2026)

Ein Katalog mit 36 Objekten (jagdliche Einrichtungen, Wege und Erschließung, Betriebsgebäude, Erholung, Naturschutz), 66 Kennzahlen, 66 Quellen.

- **Berichtigt:** Hochsitze brauchen nach § 36 des Thüringer Jagdgesetzes die schriftliche Einwilligung des Grundeigentümers (bisher: keine Regel bekannt); der Wortlaut ist an einer Lesefassung geprüft, der Abgleich mit der amtlichen Fassung steht aus. Nutzungsdauer von Kanzeln jetzt belegt (steuerlich 5 bzw. 10 Jahre, in der Praxis 6–12). Bauordnung: „Grundfläche“ statt „Brutto-Grundfläche“.
- **Widersprüche, nicht aufgelöst:** Länge des Wegenetzes von ThüringenForst (rund 5.000 km gegenüber 11.100 km) und jährlich gepflegte Strecke; Neubaupreis eines Forstwegs (30 €/m gegenüber 60–109 €/m); Lebensdauer einer Holzbrücke (10 Jahre steuerlich gegenüber 30–60 Jahren); Mindestmaße des Drahtschutzes gegen Biber; Annahme von Horstplattformen durch den Schwarzstorch.
- **Nicht belegt:** Bauzeiten fast aller Objekte; Stückpreise und Lebensdauer der Erholungsausstattung (Bank, Schutzhütte, Infotafel, Wegweiser); Brücken und Durchlässe nach Größe; Biber-Dammdrainage; deutsche Werte für Schussschneisen und Pirschwege; Kühlzelle.
- **Zu beachten:** Lebensdauern sind amtliche Rechenwerte, keine Messungen. Viele Preise sind Hersteller- oder Listenpreise mit altem Preisstand und so gekennzeichnet.

## Nach der Recherche zum Jahreslauf (21.12.2026)

Ein Eintrag zu Arbeiten und Fristen im Jahreslauf, eine Kalendertabelle mit 112 Zeilen nach Höhenstufe und 52 weitere Kennzahlen. Die Angaben zu Vegetationsperiode, Frost, Schnee und Schwärmbeginn sind eine eigene Auswertung der Tageswerte von elf Thüringer Wetterstationen.

- **Berichtigt (18 Stellen):** unter anderem die Horstschutzregel für den Schwarzstorch (§ 20 ThürNatG, 300 m vom 15.2. bis 31.8.), die genaue Reichweite des Schnittverbots nach § 39 Abs. 5 BNatSchG, die Thüringer Abweichungen bei den Jagdzeiten, Förderstichtage, Ästungszeiten und Pflanzzeiten.
- **Widersprüche, nicht aufgelöst:** Beanstandung des Betriebsplans („kann“ oder „muss“, § 20 Abs. 4 ThürWaldG); Laufzeit des Waldbrandgefahrenindex; Leistungswerte je Person und je Maschine unter derselben Einheit; Startwert des Dauerwald-Turnus; Spanne beim Hecken-Stockhieb.
- **Nicht belegt:** Mahdtermine im KULAP; Folgen der einzelnen Waldbrandstufen; befahrbare Tage und Tauwettersperren; Zeitbedarf für Kulturpflege, Zaunkontrolle und Inventur; Wartezeit auf Unternehmer nach Kalamität; Auszahlungsdauer der Förderung; Setz- und Brunftzeiten in Thüringen nach Höhenlage.
- **Zu beachten:** Der Schwärmbeginn ist mit vereinfachten Schwellen gerechnet; die Verschiebung des letzten Frosts ist nicht auf Signifikanz geprüft.

## Nach der Recherche zu Weidetieren (21.12.2026)

Vier Einträge (Arten und Besatz; Ganzjahresweide und Waldweide; Pflichten und Kosten der Weidehaltung; Wirtschaftlichkeit), 282 Kennzahlen, 80 Quellen.

- **Berichtigt:** Förderquoten und Ausgleichsregeln beim Herdenschutz im Eintrag zum Wolf in Thüringen; die Schwelle für Unterbeweidung ist jetzt nach Flächenart gestaffelt; Waldweide in Thüringen ist seit 2013 mit Genehmigung der unteren Forstbehörde möglich (§ 15 Abs. 6 ThürWaldG), die Bußgeldvorschrift verweist noch auf das alte Verbot.
- **Noch nachzutragen:** Tierprämien und der Wegfall einer Vorschrift im Steckbrief zur Direktzahlungen-Verordnung; die Laufzeit des KULAP 2022 steht in zwei Steckbriefen verschieden.
- **Streitig:** ob Robustrassen einen Unterstand brauchen; Kontrolle täglich (Tierschutzrecht) gegenüber alle zwei Tage (Haftungsmaßstab eines Oberlandesgerichts); ob die Entlastung des Nutztierhalters nach § 833 BGB ohne Erwerbszweck greift (eigene Lesart).
- **Nicht belegt:** Staffelung der Thüringer Ausgleichszulage; heutige Kosten von Hüteschaf-, Ziegen- und Robustpferdehaltung sowie der Waldweide; Pflegeentgelte und Musterverträge; Lebensdauer von Weidezäunen; Kosten des Weideschusses; Häufigkeit von Ausbrüchen; Vollzugspraxis der Waldweide-Genehmigung.

## Nach der Recherche zu Zeigerarten der Nichtwald-Flächen (21.12.2026)

Sieben Einträge (Gesamtübersicht je Flächenart; Amphibien und Reptilien; Libellen, Tagfalter, Heuschrecken; Vögel; Fledermäuse; Fische und Krebse; Pflanzen), 365 Kennzahlen, 62 Quellen.

- **Zu beachten:** Die Schwellen für das Vorkommen sind überwiegend belegt; die Zeiträume bis zum Verschwinden und die Besiedlungswahrscheinlichkeiten sind fast überall Annahmen für die Simulation und so gekennzeichnet.
- **Widersprüche, noch zu bereinigen:** „Späte Mahd ab Mitte Juli“ im Eintrag zu Mähwiesen ist für den Wachtelkönig zu früh (nicht vor dem 1. bzw. 15. August); der „einzige Fortpflanzungsnachweis“ der Großen Moosjungfer in den Naturraum-Steckbriefen ist vermutlich veraltet; Wasserführung für die Gelbbauchunke (4–6 gegenüber mindestens 8 Wochen); Schutzstatus des Goldenen Scheckenfalters; Ziegen fressen die Küchenschelle bevorzugt, wo sie zum Entbuschen empfohlen werden.
- **Nicht belegt:** Thüringer Amphibienmonitoring 2016–2018; Erhaltungszustände in Thüringen; Uhu-Bestand nach 2005; Paarzahlen der Wiesenbrüter; Verbreitung von Signal- und Edelkrebs; Brachetoleranz der Arten; Erstbesiedlung neuer Tümpel in Jahren.

## Nach der Lückenprüfung zu Niederwild und Raubwild (21.12.2026)

Zwei neue Einträge (Wirkung der Prädatorenbejagung; Rebhuhn und Fasan), 13 ergänzte Einträge, 74 Kennzahlen, 64 Quellen.

- **Berichtigt:** Geheckdichten von Fuchs und Dachs und die Kompensation von Entnahmen sind jetzt belegt; Balgerlöse praktisch null; Feldhasenzuwachs 2023 in den Thüringer Referenzgebieten; Thüringer Studie zum Waschbären an Uhuhorsten; Rechtslage und Strecken der Rabenvögel; Tollwut im Eintrag zu Wildkrankheiten ergänzt.
- **Streitig:** die Wirkung der Fuchsbejagung auf Bodenbrüter; die britischen Kontrollversuche sind nur aus zweiter Hand belegt und so gekennzeichnet.
- **Widersprüche:** Dachsstrecke 2022/23 (2.810 gegenüber 2.800); Rebhuhndichte (0,22 gegenüber rund 0,39 Paare je 100 ha, verschiedene Jahre).
- **Nicht belegt:** Wirkung des Thüringer Prädatorenmanagements im Auerhuhngebiet; Überlebensraten von Fuchs und Dachs; Dichten der kleinen Marder; Myxomatose, Räude und Staupe in Thüringen; Zuständigkeit für die Bisambekämpfung. Waldschnepfe und Ringeltaube sind nicht vertieft.
- **Zu beachten:** Drei Steckbriefe beruhen auf einer Zusammenfassung statt auf dem Rohtext und sind so vermerkt.

## Nach dem Nachtrag zu den Praxisstimmen (21.12.2026, abends)

Zehn weitere Videos ausgewertet (260 insgesamt): fünf zum Wasserrückhalt, je eines zu Jagdschein für Waldbesitzer, Forsteinrichtung mit Drohne, Borkenkäfer und Nationalpark, CO2-Honorierung und Großprivatwald.

- **Noch zu prüfen:** Alle neuen Behauptungen sind als „noch nicht geprüft“ vermerkt (Wasser 32–39, Borkenkäfer 53–55, Jagd 103–106, Kleinprivatwald 13–15, Holzmarkt 63–69).
- **Zu beachten:** Bei mehreren Sprechern ist der Name unsicher erkannt; Sender und Erstausstrahlung einer Reportage sind unbekannt. Die Stimmen zum Wasserrückhalt kommen fast nur von staatlichen Stellen aus Baden-Württemberg und Rheinland-Pfalz; Thüringer Stimmen fehlen.
- **Widerspruch:** Die Aussage eines Beitrags, der Lübecker Stadtwald arbeite mit Gewinn, widerspricht dem Landesrechnungshof.

## Nach der Recherche zum Tageswetter (21.12.2026)

Drei Einträge (Tageswetter in Thüringen; Arbeitswetter, Befahrbarkeit und Pflanzwetter; Wetter, Mond, Wild und Jagd), 642 Kennzahlen, zwei Werkzeuge (Auswertung der Tageswerte von sieben Thüringer Wetterstationen; Probelauf eines einfachen Wettergenerators).

- **Berichtigt:** Temperaturschwellen für Spätfrostschäden an Laubbäumen sind jetzt belegt; Pflanzfenster belegt; der Waldbrandgefahrenindex wird ganzjährig gerechnet, die Thüringer Karte erscheint März bis Oktober; Bodenfeuchte unter 50 % bedeutet beginnenden, unter 30 % Trockenstress.
- **Grenzen des Generators:** Frosttage im Becken um etwa 5 zu hoch, Schneedeckentage um 10–40 %; die Schwankung der Monatssummen erreicht nur 72–81 %, Trockenperioden sind 1–2 Tage zu kurz. Die Kopplung an die Klimapfade (Minimum im Winterhalbjahr nur um 60–75 % der Änderung verschieben) ist eine Annahme.
- **Noch nachzutragen:** die 60-cm-Abbruchgrenze im Ländervergleich zur Feinerschließung; die Thüringer Bodenfeuchteschwellen neben denen des Dürremonitors im Eintrag zum Wasserrückhalt; Ergänzungen in den Einträgen zu Arbeitssicherheit, Pirsch und Wildunfällen.
- **Widerspruch:** die maßgebliche Fassung der Unfallverhütungsvorschrift Forsten (Stand 1997 gegenüber 2000).
- **Nicht belegt:** eine forstliche Windschwelle für die Arbeitsruhe (die Vorschriften nennen keine Zahl); Frosthärte der Nadelbäume nach Austrieb; Rehaktivität gegen Wetter; Wirkung des Mondes beim Schwarzwild (umstritten).

## Nach der Lückenprüfung zum Jagdablauf (21.12.2026)

Vier Einträge (Jagdaufwand und Erfolg; Organisation und Zahlen der Bewegungsjagd; Jäger: Zahl, Kosten, Zeitbudget; Jagdtechnik), 87 Kennzahlen, 47 Quellen; elf Einträge ergänzt oder berichtigt.

- **Berichtigt:** Signalkleidung und Kugelfang stehen in der Unfallverhütungsvorschrift Jagd nur im Hinweis, verbindlich sind das farbliche Abheben aller Beteiligten und das Schießen erst, wenn niemand gefährdet wird; die 27 % guter Schüsse stammen aus einer zweiten Studie; Nachtflug von Drohnen ist mit grünem Blinklicht erlaubt.
- **Zu beachten:** Der Vorschlag für die Erfolgswahrscheinlichkeit je Ansitz kombiniert belegte Faktoren (Dichte, Monat, Entfernung, Flucht) mit gekennzeichneten Annahmen (Ort, Bestand, Wetter, Jagddruck). Jägerzahl, Altersdurchschnitt und Ausbildungskosten sind Verbandsangaben.
- **Nicht belegt:** Stunden je Stück bei der Pirsch und nach Tageszeit, Wetter und Mond; ein kontrollierter Vergleich von Regiejagd, Pacht und Begehungsschein; Zeitstudien zu Aufbrechen und Bergen; Jagdunfälle nach Jagdart in Deutschland; Verkehrssicherung bei Bewegungsjagden in Thüringen; heutige Entgelte von ThüringenForst; Wirkung von Nachtsichttechnik und Schalldämpfern auf Strecke und Störung.

## Nach der Recherche zu Besuchern im Wald (21.12.2026)

Zwei Einträge (Besucherzahlen und Wirkung; Besucherlenkung), 91 Kennzahlen, 60 Quellen.

- **Berichtigt:** Die 7 % gestörter Waldbesucher beziehen sich auf Störung durch irgendetwas; durch die jeweils andere Nutzergruppe fühlten sich nur 2,6–2,7 % gestört. Autorenzeile eines Steckbriefs korrigiert; Brandursachen in Thüringen um die Bundesstatistik 2025 ergänzt.
- **Zu beachten:** Für Thüringen gibt es kaum Zählungen (Hainich nur 2007 und 2008, Rennsteig keine veröffentlichte Sommerzählung). Wie die Besucherzahl je Wegabschnitt mit der Entfernung zum Parkplatz abnimmt, ist eine Annahme. Der Anteil der Besucher an den Brandursachen ist eine eigene Rechnung aus den Bundesübersichten.
- **Zu prüfen:** Vorname der Erstautorin eines Steckbriefs zur bayerischen Bevölkerungsbefragung.
- **Nicht belegt:** Fluchtdistanz des Rehs in Mitteleuropa; ein direkter Nachweis, dass Erholung den Verbiss erhöht; Zahl wilder Trails und Sanierungskosten; Müll je km Weg; Wirkung von Parkgebühren; Thüringer Gebühren für Veranstaltungsgenehmigungen und Entgelte für Mountainbike-Strecken.

## Nach der Recherche zu Raumnutzung und Bewegung des Wilds (21.12.2026)

Ein Eintrag mit Kennwerten je Art und einem Vorschlag für ein Bewegungsmodell, 65 Kennzahlen, 65 Quellen.

- **Berichtigt:** Tagesgang des Rotwilds jetzt durch Telemetrie belegt; Fluchtdistanzen für Rotwild und Muffel am Volltext gelesen; Wolfsterritorien in der Lausitz 2019–2021 nur noch 139 km².
- **Widersprüche zu den Annahmen des Wildmoduls, beim Modulumbau zu beheben:** Die Spanne des Reh-Streifgebiets mischt Kerngebiet und Gesamtgebiet, und der Wert von 351 ha gilt nur für geringe Dichte im Nationalpark (in Agrar- und Mischlandschaft 53–181 ha), der Austausch mit dem Umland wird dadurch zu stark; für Rotwild gibt es Thüringer Werte (Hirsche 3.198 ha, Alttiere 720 ha, andere Methode); Wildschwein 460 ha statt 700 ha aus einem Literaturzitat; die Begründung „keine Streifgebietsgröße“ für Dam- und Muffelwild ist überholt.
- **Zu beachten:** Die Form des Bewegungsmodells (vier Zustände, Zug zur Gebietsmitte, Verhältnis Äsen zu Ziehen, Abstand Einstand–Äsung) ist eine Annahme; Tagaktivitätswerte des Wildschweins aus verschiedenen Studien messen verschiedene Größen. In jagdfreien Gebieten waren Rehe überwiegend tagaktiv.
- **Nicht belegt:** Fluchtdistanzen von Reh, Damwild und Wildschwein; Rudelgrößen des Rotwilds nach Monat; Abstand und Uhrzeit des Wechsels zwischen Einstand und Äsung; Telemetrie in Thüringen außer Rotwild; Nutzung von Suhle, Salzlecke und Wildacker.

## Nach dem Umbau der Module Wirtschaft und Wild (22.12.2026)

- **Erledigt:** Stockverkauf als Absatzweg; Zaun und Einzelschutz je Laufmeter bzw. Stück; Landesprogramm Extremwetter als eigenes Regime; Streifgebiete des Schalenwilds nach einheitlicher Methode; Wolf und Luchs als wählbare Annahme.
- **Reinertrag des Prüfbetriebs:** steigt mit Stockverkauf von 15,3 auf 23,0 €/ha und bleibt unter der Spanne ganzer Betriebe, weil der Prüfbetrieb keine sonstigen Erträge (Jagd, Nebennutzungen) führt. Offen: Verteilung des Stockverkaufs auf Hiebsarten, veröffentlichte Stockpreise.
- **Offen in der Wissensbasis:** Spanne der Kennzahl `wi-streifgebiet-reh-sommer` (137 ha ist ein Kerngebiet, keine Untergrenze); Dachs: Thüringer Strecke mit den Werten des Eintrags nicht nachhaltig, Widerspruch im Eintrag vermerken; Ortsfaktor Feldkante (0,49 je Stunde gegen 0,43 je Ansitz); mehrere Werte, die nur in Anmerkungen stehen, als eigene Kennzahlen anlegen; Aussage „keine Erstanträge für Waldumweltmaßnahmen seit 2026“ weiter ungeprüft.
- **Offen im Wildmodul:** Verbisschancen nach Höhenklassen, Steilanstieg über 20 Rehen/km², Schnee und Äserhöhe, Referenzdichten für Dam- und Muffelwild; Ansitzerfolg nur gegen eigene Eichwerte geprüft; Weisergatter (sonstiges Laub) und Tanne ohne Zaun als bekannte Abweichungen.
- **Fehlende Kostenwerte:** rotwildsicherer Zaun, Index je Erntefestmeter für Gebirgsharvester und Pferd.

## Nach dem Umbau der Module Kern, Betrieb, Gelände und Ereignisse (22.12.2026)

- **Erledigt:** Kreiskennzahlen `geo-proj-*` zu Sommerniederschlag und heißen Tagen 2071–2100 der sechs Kreise auf „umstritten“ gesetzt (12 Werte); der Parameter zum Sommerniederschlag 2071–2100 ist nur noch oberer Prüfwert. Mastregel, Anwuchsausfall, Rückegassen, Nieder- und Mittelwald, Arbeitskalender, Flächenarten neben Wald, Klimapfade.
- **Noch zu verzahnen:** Klimapfad, Mast, Spätfrost- und Mäuseausfall der Verjüngung, neue Schadursache Nonne, Saat, Rückegassen und Ausschlagwald als Planaktionen im Betriebsmodul; Äsungsindex aus dem Offenlandanteil; Kosten der Offenlandpflege; Eingang für Wiederbewaldung aus dem Geländemodul.
- **Offen, weil nicht beziffert:** Zuwachsausgleich der Randbäume an Rückegassen und Erholungszeiten; Anwuchsquoten für Saat anderer Arten als Buche; Hähersaat; Mast beim Nadelholz; Ausschlagstärke alter Stöcke (gesetzt, nicht belegt); wie oft eine Tageswetterlage zu einem Landesereignis führt; Spätfrost-Schadanteile je Bestand; Umrechnung von Brandtagen in Brände; Eisanhang getrennt vom Schnee; Wirkungskurve der Sanierung.
- **Lichtmodell:** geprüft und nicht umgebaut; für das frei nutzbare Verfahren fehlt die Blattflächen-Umrechnung je Art.
- **Wissensbasis:** Der Offenland-Überblick nennt 37 Flächenarten, seine Tabellen führen 38.

## Nach dem Nachtrag zu offenen Lücken (22.12.2026)

- **Erledigt:** Faktencheck der fünften Video-Runde (38 Behauptungen: 9 stimmen, 15 unter Bedingungen, 1 umstritten, 13 nicht prüfbar, dazu 3 Dubletten); Bilanz über alle Runden 676 Behauptungen. Plantagenregel § 2 ThürWaldG, 60-cm-Abbruchgrenze, Mahdtermine zum Wachtelkönig, Larvenzeit der Gelbbauchunke, Seitenangaben, Herkunft der 40 cm Gleistiefe, Werte Elsasser/Dög (13 €/ha ist der Körperschaftswald-Wert; Privatwald 4,64 €/ha), Entbuschungskosten nach Dichte.
- **Offen:** Große Moosjungfer (Landesseite nicht abrufbar); Richtlinie zur Pflanzgutförderung zum 1.8.2023; Privatwaldanteil Thüringen 43 % (Mitteilung 2015) gegen 45 % (BWI 2022); Urteil zu FC-Z15 (Anhebung auf „stimmt unter Bedingungen“ wäre vertretbar).
- **Stockverkauf:** Im Privatwald ab 200 ha 2020–2024 26–45 % des Einschlags auf dem Stock; Erlös 2024 40,7 €/m³ gegen 68,3 €/m³ für selbst aufgearbeitetes Holz. Aufteilung nach Hiebsart und Sortiment sowie Thüringer Stockpreise sind nicht veröffentlicht. Die Modulannahme von 47,9 €/m³ liegt über dem Privatwaldmittel und ist anzupassen.
- **Kosten:** Thüringer Zaunpauschalen gelten ausdrücklich auch für Rotwild; Vorschlag rund 19 €/lfm (Spanne 14–25) als Schätzung. Seilkran 32–33 €/Fm, Kleinseilbahn 33,60–52,40 €/Fm, Pferd 39,5 €/Efm (nicht repräsentativ); für Harvester mit Traktionswinde keine Kostenstudie; Thüringer Vergabe 2025 liegt unter dem Wert aus Baden-Württemberg.
- **Wuchsdaten Bergahorn und Weißtanne:** Höhe und BHD nach Alter und Kronenradius belegt; frei lizenzierte Kronenansatzfunktion fehlt, Kronenanteil bleibt Spielannahme. Die Annahme „Laubbäume wie Buche“ beim Kronenansatz passt für den Bergahorn vermutlich nicht.
- **Sonstige Erträge im Kleinprivatwald:** nur bayerischer Ersatzwert (ohne Förderung etwa 5 €/ha); Thüringer Wert fehlt.

## Nach der Verzahnung der Module (22.12.2026)

- **Erledigt:** Die unter „noch zu verzahnen“ genannten Punkte; Stockpreis am Privatwald ausgerichtet (0,6 × Erlös bei eigener Aufarbeitung); rotwildsicherer Zaun mit 19 €/lfm als Schätzung.
- **Reinertrag des Prüfbetriebs:** Mit dem berichtigten Stockpreis 15,7 €/ha bei 45,1 % Stockverkauf gegen 15,3 €/ha ohne; der Stockverkauf erklärt den Abstand zu den Referenzwerten also nicht. Als Ursache bleiben die fehlenden sonstigen Erträge des Prüfbetriebs; der Abstand ist weiter offen.
- **Offen:** Spätfrost wirkt auf die Verjüngung nur mit vorgegebenen Schadanteilen (nicht beziffert); Saat hat keine Zeile im Arbeitskalender; Seilkran und Pferd nur als Auskunft, nicht als Rechensatz; Äsungsindex aus dem Offenlandanteil ist Spielannahme.
- **Gelände:** Der Streitpunkt zur Wasserführung für die Gelbbauchunke ist mit der berichtigten Kennzahl aufgelöst; Prüfung und Erläuterung im Modul angepasst.


## Nach der Recherche zu Jagdarten (22.12.2026)

- **Erledigt:** Ablauf und Organisation der Gesellschaftsjagd (Recht am Wortlaut, Planungswerte als Praxisempfehlung), Treibjagd auf Niederwild (Besatzschwellen; in den Thüringer Referenzgebieten 2020–2024 kaum nachhaltig möglich), Baujagd (Streckenanteil in NRW 1,4–5 %) und Lockjagd.
- **Widersprüche:** Stände je 100 ha bei Bewegungsjagden 2–10 gegen 10–20 in älteren Einträgen (verschiedene Jagdformen, als Streitpunkt geführt); Fasan-Höchststrecke 2004/05 446.726 gegen 445.567; Fundstelle der Unterschätzung des Hasenbesatzes um 45 % im WILD-Bericht 2023 (S. 10 oder S. 11) nachlesen; Verbandsdeutung zum Rückgang der Fuchsstrecke gegen den kleinen Baujagdanteil.
- **Offen:** Wortlaut der Thüringer Jagdzeitenverordnung am amtlichen Portal; Entgelte für Jagdgäste im Thüringer Landeswald; Treiberentschädigung; Unfälle nach Jagdart; Stundenaufwand für Bau- und Reizjagd; Annahme und Strecke je Kunstbau; Thüringer Baujagdanteil; Gefährdungszone von Schrot ohne Primärbeleg; Auslandsrecht zur Baujagd nur sekundär.


## Nach dem Schließen der Preislücke im Wirtschaftsmodul (22.12.2026)

- **Erledigt:** Schadholz der Kernart ALN (Erle, Birke) in den Güten C und D bricht den Jahresabschluss nicht mehr ab. Weil die Birkentabelle Sachsen-Anhalt (`wm-holzverkauf-st-birke`) nur Güte B mit Preisen ausweist, gehen C und D als Raumholz (Spielannahme `sa-guete-ohne-stammholzabsatz`). Güte A ohne Preis (Fichte/Tanne, Buche, Birke) entsteht in der Sortierung nicht.
- **Offen, Holzpreise:** Erlöse für Stammholz von Birke und Erle der Güten C und D (Thüringen oder Nachbarländer). Die Roterle hat in Sachsen-Anhalt C-Preise (58–69 €/Fm 2022–2024), aber keine für D; bei Birke wurde 2022–2024 nur B verkauft. Gesucht: ob Weichlaubholz C/D als Stammholz abgesetzt wird und zu welchem Preis, sonst ein Beleg, dass es üblich als Industrie- oder Energieholz geht.
- **Offen, Artenzuordnung:** Die Kernart ALN rechnet mit der Birkentabelle (Spielannahme `sa-artzuordnung`). Gesucht: Anteile von Birke, Erle, Pappel, Weide am ALN-Vorrat und -Einschlag in Thüringen (BWI), damit eine gewichtete Preistabelle möglich wird.
- **Offen, RVR:** Die baumartenspezifischen Sortiermerkmale (Anlagen III-a bis III-f) für Birke und Erle auswerten, auch die Frage, ab welchem Schaden Weichlaubholz nicht mehr stammholzfähig ist.
- **Reinertrag:** Ein 30-Jahres-Lauf auf einem 93-ha-Revier mit fast nur Schadholznutzung (1,2 Fm/ha·a, Zuwachs rund 7,5 m³/ha·a) endet bei −0,5 €/ha·a. Das liegt genau an der Schwelle, ab der Fixkosten von 42,7 €/ha·a (davon 57 % Berufsgenossenschaft) gedeckt sind. Für die Lücke zur Spanne 50–130 €/ha taugt er nicht als Befund, weil die Nutzung weit unter dem Einschlag der Vergleichsbetriebe (TBN Privatwald 2024: 4,9–9,7 m³/ha) liegt. Offen bleibt: wie hoch der SVLFG-Beitrag eines 100-ha-Forstbetriebs in Thüringen tatsächlich ist (Gegenprüfung des Bescheids oder Beitragsrechners), und welcher Einschlag für einen Thüringer Privatbetrieb dieser Größe typisch ist.


## Nach den Jagdmodellen des Wildmoduls (22.12.2026)

- Strecke je Schütze auf Drückjagden widersprüchlich: Die polnischen Treiben (ja-aufwand-sauen-je-treiben-polen) ergeben 0,03–0,11 Sauen je Schütze (0,55–1,87 Sauen bei 15–20 Schützen), Böblingen und die Schätzung ja-bj-strecke-je-schuetze 0,25 (0,1–0,5). Offen ist, ob die Differenz an der Dichte liegt oder daran, dass ein Jagdtag mehrere Treiben umfasst. Gesucht: Strecke je Jagd mit Fläche, Standzahl, Dauer, Zahl der Treiben und gemessener Dichte.
- Drückjagdstrecke je 100 ha (Pfälzerwald, jv-drueckjagd-strecke-100ha-*-rlp) ohne Dichte und Standdichte; für Schwarzwild liegt sie (1,0) über der Referenzdichte des Wildmoduls (0,84 Stück/100 ha im Frühjahr). Die Referenzdichte Schwarzwild aus der Streckenrückrechnung wirkt damit zu niedrig oder die Pfälzer Dichten waren deutlich höher; prüfen.
- Bobek (ja-aufwand-sauen-je-treiben-polen): Fläche, Schützenzahl und Dichte stehen nur in Größenbezeichnung und Anmerkung; als eigene Kennzahlen anlegen und klären, welche Streckenwerte zu welchen Dichten gehören.
- Standdichte: Richtwert 10–20 Stände/100 ha (jv-drueckjagd-staende-je-100ha-richtwert) gegen 10–50 ha je Stand = 2–10 Stände/100 ha (go-flaeche-je-stand). Weiter offen.
- Pirsch: Stunden je erlegtem Stück und Anblick je Stunde weiterhin nicht belegt (Abb. 3 in sigmund-2018 nicht ablesbar; zugrunde liegende Masterarbeit FH Erfurt bibliografisch nicht ermittelt).
- Wirkung von Treibern auf die Strecke einer Drückjagd: keine Zahl gefunden.
- Strecke einer zweiten Bewegungsjagd auf derselben Fläche nach dem Abstand zur ersten: nur die Empfehlung „mindestens vier Wochen“ (go-abstand-jagden-min), keine Messung.
- Hundewirkung (jv-hund-strecke-je-hund-sw): ohne Treibfläche und nicht ursächlich; für Reh und Rotwild fehlt jede Zahl.
- Dam- und Muffelwild: keine Drückjagdstrecke je 100 ha oder je Treiben.
- Treibjagd Niederwild: Die Entnahmeanteile 10 % und 15 % der wissenschaftlichen Regel sowie die Dichtegrenze 10 Hasen/100 ha der hessischen Regel stehen nur in Größenbezeichnungen; eigene Kennzahlen anlegen. Bezug der Dichtegrenzen 45 und 190 Hasen/km² (Frühjahr oder Herbst) klären.
- Strecke je Schütze auf Niederwildjagden nach Besatz: nur die Faustregel tn-strecke-je-gast (2 Stück) ohne Dichte.
- Jagdzeiten Feldhase (1.10.–31.12.) und Rebhuhn (1.10.–30.11.) sowie die Gesellschaftsjagdzeit der Rehböcke (16.10.–15.1.) als Kennzahlen anlegen (bisher nur im Text, für Niederwild teils ungeprüft).
- Rebhuhn: Bedingung „Herbstzuwachs über 250 %“ nur in der Anmerkung von tn-he-rebhuhn-schwelle-fruehjahr.
- Abbruchgrund Wärme („über 12 °C Jagd kürzen“) nur im Text, ohne Kennzahl und mit unklarer Quelle.
- Gesamtstunden je Drückjagd (Anfahrt, Bergen, Aufbrechen, Nachsuche) nach Größe der Jagd: nur Teilwerte.
- Unfallraten je Gesellschaftsjagd (nicht nur Anteile an allen Unfällen, go-unfall-*): fehlen.
- Fluchtstrecke und Rückkehrzeit Wildschwein nach Drückjagd (wi-flucht-schwarzwild-drueckjagd-*) nur aus einer CC-BY-NC-ND-Quelle als Einzelwerte; frei lizenzierte Zweitquelle suchen.
- Überholt: Die ältere Aussage „Stückpreise … Kanzeln nicht belegt“ ist durch bw-kanzel-* (Schätzungen) teilweise erledigt; Kirrfutterkosten liegen als re-kirr-futterkosten-jahr-th-max vor.
- Bekannte Abweichung: Das Streckenmodell der Gesellschaftsjagd liefert für eine Jagd nach Böblinger Muster rund ein Drittel der dokumentierten Strecke je Schütze (0,077 gegen 0,1–0,5 Sauen je Schütze); nicht nachgeregelt, im Prüfbericht des Wildmoduls beschrieben.


## Nach den Jagdkosten in Wirtschafts- und Betriebsmodul (22.12.2026)

- Jagdkosten: Aufstellen eines gekauften Drückjagdbocks (Arbeitszeit, Kosten); Arbeitszeit für offenen Sitz, Ansitzleiter und Drückjagdbock-Eigenbau. Gesucht: Zeitbedarf je Stück, Thüringen oder vergleichbar.
- Gesellschaftsjagd: Kosten für Verpflegung, Organisation und Personal je Jagd jenseits des Hundegelds (nur ein Vergleichswert ja-bj-kosten-je-jagd-offenburg); Wildbretverwertung der Strecke einer Bewegungsjagd.
- Kanzelpreise: aktuelle Herstellerpreise (bisher Holzkanzel 2011, Stahlunterbau 2004) und Haltbarkeit (bisher nur steuerliche AfA).
- Kirrung: tatsächlich ausgebrachte Futtermengen je Kirrung und Jahr (bisher nur Obergrenze bei voller Tageshöchstmenge).
- Niederwild-Treibjagd: Kosten für den Veranstalter; Jagdzeit des Feldhasen als Kalenderkennzahl (Thüringen 1.10.–31.12., thuerjzvo-2019 § 2).
- Gesellschaftsjagd-Aufwand: klären, ob ja-bj-vorbereitung-jagdleitung (35 h) Standkontrolle und Jagdtag schon enthält (Anmerkung) und das Wildmodul doppelt zählt.

## Nach der Nachrecherche zur Strecke von Bewegungsjagden (23.12.2026)

- Das Wildmodul trifft Jagden mit wenigen Hunden und mäßigem Erfolg, unterschätzt aber intensive Stöberjagden auf Rehwild um ein Vielfaches. Die Rechnung ist anzupassen: Bezugswerte für Reh, Rot- und Schwarzwild aus den Pfälzer Messungen mit gemessener Dichte; Hundewirkung so, dass sie die Strecke nie mindert; Wilddichte für Waldreviere je 100 ha Wald; Prüffälle mit den tatsächlichen Jagdflächen.
- Die Kennzahl `ja-bj-strecke-je-schuetze` mischt Wildarten; maßgeblich sind die getrennten Werte der Kennzahlen `bjs-*`.
- Offen: eine Thüringer Messreihe je Bewegungsjagd; gemessene Anlaufquote an besenderten Tieren; Rehdichte der Jagden in Kastl und Berlin; Dam- und Muffelwild; Strecke einer zweiten Jagd im selben Winter; Wirkung der Treiber; Strecke je 100 ha auf Flächen unter 200 ha und Verlust an Nachbarreviere.

## Nach der Überarbeitung von Verjüngung und Licht im Kern (23.12.2026)

- Offen: Ansamungsraten der Pionierarten (Birke, Weide, Eberesche, Aspe) auf Freiflächen; belegt sind nur Pflanzenzahlen nach Jahren. Der Kern bildet Freiflächen deshalb zu dünn und zu langsam ab.
- Offen: eine Messreihe Licht gegen Grundfläche über 24 m²/ha unter reiner Buche; die weiche Lichtuntergrenze ist eine Spielannahme.
- Bekannte Abweichung: Einwuchs im Plenterwald bei 20–25 m²/ha Grundfläche liegt über den aus der Gleichgewichtsrechnung geschätzten Sollwerten.

## Nach der Anpassung der Streckenrechnung im Wildmodul (23.12.2026)

- Die Rechnung erwartet die Frühjahrsdichte je 100 ha Treibfläche (Wald); die Referenzdichten gelten je 100 ha Jagdfläche einschließlich Feld. Aufrufer müssen umrechnen.
- Bekannte Abweichungen: einzelnes Treiben in Polen (Modell höher), Jagden mit unbekannter Dichte (Berlin, Schönbuch) weiter deutlich zu niedrig; Stöberjagd auf Flächen unter 550 ha eher zu hoch, weil ein Abschlag für abwanderndes Wild nicht beziffert ist.
- Offen im Wirtschaftsmodul: Beitrag zur landwirtschaftlichen Berufsgenossenschaft über 5 ha nach der Satzungsformel rechnen; Grundsteuer auch für Offenland.

## Nach der Berichtigung der Fixkosten im Wirtschaftsmodul (23.12.2026)

- Offen: Beitrag zur Berufsgenossenschaft über 100 ha (betriebsindividueller Nutzungssatz; Formel liegt nicht vor, das Modul setzt die belegte Formel als Annahme fort); Behandlung stillgelegter Flächen im Beitrag.
- Offen: Grundsteuer für Grünland, Geringst- und Unland und Wasserflächen im Revier (Bewertungsfaktoren fehlen).
- Offen: Jahresarbeitsstunden je Vollarbeitskraft und Kopfzahlen für große Betriebe; Sachkosten der Verwaltung (Büro, Fahrzeuge).

## Wald erben und die ersten Jahre (23.12.2026)

Eingearbeitet: Ablauf vom Erbfall bis zum Grundbuch, Kleinprivatwald in Thüringen, Kauf eines Hektars durch den Nachbarn, Erkennungsrate der Käferkontrolle, dazu Ergänzungen zu Grenzen, Notweg und Jagdpacht.

Offen:

- Erzielte Jagdpachtpreise in Thüringen (bisher nur Werte aus Hessen, Rheinland-Pfalz, Bayern und Thüringer Untergrenzen).
- Thüringer Verordnung vom 08.04.2024 zur Kostenordnung der Vermessung ist nicht gelesen; die gerechneten Grenzkosten stehen unter Vorbehalt.
- Trefferquote ungeübter Waldbesitzer und eines einzelnen Kontrollgangs; fester Kontrollrhythmus für Thüringen.
- Privatwald in den Thüringer DDR-Bezirken, Rückgabe der Bewirtschaftung nach 1990, Thüringer Waldfläche der Bodenreform: bisher nur sekundär belegt.
- Maße typischer Realteilungsparzellen im Wald, Urteile zum Notweg für die Holzabfuhr, Dauer bis zur Nachricht des Nachlassgerichts.
- Widersprüche: Zahl der körperschaftlichen Waldbesitzer (rund 600 gegen etwa 800); Fläche mit ungeklärtem Eigentum (28.000, 30.000–40.000 und 56.000 ha).

## Stiftungswald (23.12.2026)

Eingearbeitet: Größe, Personal und Finanzen von Wald im Eigentum von Stiftungen; steuerliche Einordnung des selbst bewirtschafteten Forstbetriebs.

Offen:

- Personalausstattung der Thüringer Beispielstiftung und eine Statistik zum Stiftungswald in Deutschland.
- Betriebszahlen einer Familienstiftung.
- Kosten von Wald ohne Nutzung allein (die Vergleichsstiftungen besitzen auch viel Offenland).
- Betreuungssatz der Landesforstanstalt für ungenutzten Wald (belegt ist nur ein Satz von 2014).
- Fläche des DBU Naturerbes: 70.000 oder 63.058 ha.

## Verjüngung in Lücken und auf Freiflächen (23.12.2026)

Eingearbeitet: Verjüngungsdichten, Höhenzuwachs und Pionieranteile nach Sturm- und Käferflächen-Inventuren; im Kern als zuschaltbare Verjüngung am Ort umgesetzt.

Offen:

- Eigene Ansamungsrate für kleine Lücken fehlt; das Modell nutzt die Rate von Sturmflächen und ist dort vermutlich zu dicht und zu schnell (Vergleichswert Bayerischer Wald: 2.740 ± 4.300 je ha nach fünf Jahren).
- Höhe auf Freiflächen nach zehn Jahren liegt im Modell bei 3,2 m, belegt sind 2,3 bis 2,5 m.
- Dichte und Zuwachs stammen aus Aufnahmen desselben Sturms und sind nicht unabhängig geprüft.
- Brombeere und Reitgras als Hemmnis: nur die Richtung ist belegt, nicht umgesetzt.
- Freiflächenzuwachs für Kiefer, Lärche und Douglasie fehlt; Samenbaumabstand der Eberesche nur aus einem Vortrag.
- Mit eingeschalteter Option ist die Kalibrierung leicht verschoben und nicht nachkalibriert; Exploratorien-Devianz und BWI-Einwuchs sind mit Option nicht gerechnet.
- Eingewachsene Bäume in Lücken konkurrieren weiter im Bestandesmittel und wachsen deshalb zu langsam; Lücken unter etwa 0,05 ha werden nur teilweise erkannt.
- Betriebsmodul reicht die Option noch nicht durch; Zusammenspiel mit Verbiss und Äsungsangebot ungeprüft.

Nachtrag zum Betriebsmodul (23.12.2026), offen:

- Verbiss wirkt am Ort nur schwach, weil das Wildmodul flach auf die Dichte reagiert; die Sturmflächendaten enthalten zudem einen unbezifferten Wildeinfluss, der Verbiss zählt womöglich teilweise doppelt.
- Samenbaumabstand wird nicht aus Nachbarbeständen abgeleitet (keine Lage der Bestände zueinander; Birke und Eberesche in einer Artengruppe).
- Bei Teilflächen (Femel, Loch, Saum) erhält ein kleines geräumtes Loch volles Licht statt des Lichts im Bestandesinneren; die Verjüngung wächst dort zu schnell.
- Baumlagen in Kartenkoordinaten werden vom Raster noch nicht verstanden (Umriss je Bestand fehlt).

## Forst- und jagdnahe Berufe (23.12.2026)

Eingearbeitet: 28 Einträge zu Berufen und Rollen rund um Wald und Jagd; acht Berufseinträge sind am Original geprüft.

Offen:

- Berufe, Forst: Zahl und Honorare freier Förster und Sachverständiger; Ablauf der Forstschutz-Bestätigung (das Verfahren legt die untere Forstbehörde fest); § 58 ThürWaldG amtlich gegenlesen; Medianentgelt der Forstwirte für Thüringen.
- Berufe, Unternehmer: Wartezeiten, Zahl der Betriebe und Marktstundensätze in Thüringen; Qualifikation für Seilkran; Provisionen im privaten Holzhandel; Vergütung der FBG-Geschäftsführung. Rückepferde: nur Schätzung „niedriger zweistelliger Bereich“ (2022).
- Berufe, Jagd: Vergütung der Wildschadensschätzer; Zahl bestätigter Jagdaufseher; Wortlaut der ThürAPOJ 2016; Rechtsprechung zum Anhalterecht.
- Berufe, Naturschutz: Zahl und tatsächliche Eingruppierung der Ranger; wer im Nationalpark Hainich die ordnungsrechtlichen Befugnisse ausübt; Zahl der Rissgutachter; Kartierkosten je Hektar Wald.
- Berufe, Sonstiges: heutige Löhne der Schäfer und Fischwirte; Marktpreise für Waldgutachten.
- Anteil der Beamten unter heutigen Revierleitern und ihre Besoldungsgruppen: aktueller Stellenplan der Landesforstanstalt.
- Nicht am Original prüfbar waren: Beispielvergütung der Revierjäger, Vergabepreise der Unternehmer, Förderbagatelle.

## Forstlaufbahn, Jagdgenossenschaft, Schäferei: Geschichte und Laufbahnrecht (23.12.2026)

Offen:

- Forst: Übernahmequote um 1999; Zahl der Reviere 1991; Anteil der Beamten unter heutigen Revierleitern; Dienstwaffe; Entgelte im Privatwald vor 2015; bundesweite Reihe zum Frauenanteil in der Revierleitung; Änderungen des § 25 ThürBG 2014–2024; Praktikumsjahr im gehobenen Dienst in Thüringen: Ausbildungsordnung für den gehobenen Dienst vom 13.1.1995 (GVBl. 1995 S. 75) im Wortlaut lesen.
- Landwirtschaft: Wiedereinrichter getrennt von Neugründungen; Einkommen der Schäfereien vor 2005; DDR-Gesetzblätter an amtlicher Ausgabe gegenlesen.
- Jagd: Pachtpreise und Alter der Pächter in Thüringen; Haftung des Jagdvorstehers nach Thüringer Recht; Änderungen des ThJG 1991 in den 1990er Jahren; Strafurteil gegen einen Jäger wegen einer Ricke im September oder Oktober.

## Privatwald in der DDR, Ausbildungswege, Dorfalltag (23.12.2026)

Offen:

- Waldfläche der Bodenreform nur für Thüringen: John, „Die Ära Paul in Thüringen 1945 bis 1947“, Teilband 2, S. 910 und 1595 einsehen.
- Jahr der Übernahme durch die Staatlichen Forstwirtschaftsbetriebe im Schiefergebirge (Beginn DDR-weit 1972): Akten in Meiningen und Rudolstadt.
- Wortlaut der Grundsätze zur Beendigung der Verträge, bestätigt am 12.9.1990: Bundesarchiv DK 1.
- Alltag: Poststellen in Thüringen 1990–2000; Wortlaut der Verwaltungsvorschrift zum Betriebspraktikum vom 20.4.2022; FÖJ-Plätze bei weiteren Trägern; Jagdwörter der Mundart.

## Nach dem Einbau der Zusatzmodule und der Verjüngung am Ort (23.12.2026)

Wetter und Käfer:

- Die Wärmesummen für Schwärmen (60,5) und Befall (140,3 Gradtage) des Buchdruckers zählen Tageshöchstwerte, nicht Tagesmittel [baier-2007-phenips]; mit Tagesmitteln kam der Befall in Thüringen 23–31 Tage zu spät.
- Erledigt: Brände je Stufe des Waldbrandgefahrenindex (`wbg-brandrate-*`); Ostthüringer Kreise mit eigener Gefährdungsregion (aus Daten erschlossen).
- Die Käfergenerationen aus dem Tageswetter rechnen mit zu viel Sonne. Mit Rindentemperatur gleich Lufttemperatur treffen sie die Befallsreihe besser als der Weg über die Sommertemperatur (Fehler 7,0 gegen 10,2; an einer kurzen Reihe mit vielen Varianten verglichen). Umstellung und Neueichung stehen aus.
- Offen: gemessener Flächenanteil besonnter Fichten je Höhenstufe; amtliche Karte der Regionen des Waldbrandgefahrenindex; Grund der Zeitdrift in Artern; Brandfläche je Gefahrenstufe; amtliche Zeit für das Büchsenlicht.

Holz:

- Kublin u. a. 2013, Dieter 2001 und Fuchs u. a. 2022 am Original lesen (gesperrt oder nur gedruckt); der Kostenfaktor 1,15 bei Schadholz ist auch beim Erstautor nur eine Annahme.
- Erntezeiten je Stückmasse aus Thüringen; Buche bis 35 cm Brusthöhendurchmesser, wo Betriebsdaten und Zeitstudien sich widersprechen.
- Marktabschlag auf den Sachwert von Wald in Prozent; Thüringer Gutachterpraxis; Nachfolge der niedersächsischen Waldbewertungsrichtlinie 2020; Geltung der ThürGemBV.
- Der Kern ist an der eigenen Volumenformel eingestellt. Grundlagen für die Neu-Eichung stehen in `waldbau/volumenfunktionen-derbholz.md`; offen sind gemessene Volumen und die Entscheidung zwischen TapeS und den TreeGrOSS-Funktionen.

Wild:

- Schwarzwilddichte Thüringen: Rückrechnung 2,31 Stück/100 ha (Spanne 1,3–4,7) mit einem polnischen Zuwachswert. Offen: gemessener Nettozuwachs in Deutschland, Dichte in bejagten Thüringer Revieren, Ergebnis der zweiten Losungszählung im Hainich.
- Jagdfläche Thüringen: 1,43 Mio. ha, geklärt; die Verbandsreihe enthält die Landesjagdbezirke. Offen: warum die amtliche Liste der Jagdbezirke mit 1,40 Mio. ha 2 bis 3 % darunter liegt.
- Kitzüberleben beim Reh: gemessen 76–78 % (Schwäbische Alb), das Modell braucht 95 %. Offen: Messung bei üblicher Dichte im Mittelgebirge und ob der Rehbestand höher liegt als zurückgerechnet.
- Fluchtdistanz nach Windrichtung: Volltext de Boer u. a. 2004 (Windstärke, Werte je Gebiet).
- Reaktion auf sitzende und pirschende Menschen, Wirkung des Hochsitzes, Reichweite menschlicher Witterung, Lautstärke von Schritten, Sehen in der Dämmerung: keine Messung gefunden.
- Bewegungsjagden: Thüringer Messreihe je Jagd (bekannt sind nur Summen: rund 300 Jagden, rund die Hälfte der Strecke); Anlaufquote besenderter Tiere; Strecke einer zweiten Jagd im selben Winter; Strecke auf Flächen unter 200 ha und Verlust an Nachbarreviere.

Verjüngung und Verbiss:

- Verbiss in Lücken: Zaunpaare nur mit Rehwild über zehn Jahre auf Freiflächen, mit Höhe und Zahl je Baumart, weiter nicht gefunden. Die Bundeswaldinventur zeigt keinen allgemeinen Aufschlag auf offenen Punkten (0,88 und 1,09); der Aufschlag im Modell ist zu prüfen. Moser u. a. 2008 weiter nur als Vorfassung gelesen.
- Höhenverlust beim Bergahorn: Der Widerspruch ist durch leittrieblose Pflanzen, abgebissenes Stück und Folgejahre erklärbar (Schätzung 0,8 bis 1 Jahr). Offen bleibt eine Messreihe an denselben Pflanzen, auch für die Tanne.
- Buche: Höhe ohne zu mit Zaun belegt 0,76 und 0,84, im Modell 0,94.
- Verjüngungsdichte in Lücken: Thüringer Werte aus der Bundeswaldinventur liegen vor. Offen bleiben Lückengröße, Jahr der Öffnung und Mastjahr.
- Brombeere: Wirkung je Deckung nur für Traubeneiche belegt. Reitgras und Trockenjahre: keine Zahlen zur Ansamung.
- Dichten von 20 bis 50 cm aus der Bundeswaldinventur neu rechnen (Kreisradius 1 m ab vier Pflanzen); das Kalibrierwerkzeug rechnet diese Klasse bisher immer mit 2 m.

Tageswetter im Spielablauf (23.12.2026), offen:

- Bohrmehl und Regen: Ab welcher Regenmenge ist Bohrmehl am Stammfuß nicht mehr zu finden, und wie lange dauert es, bis neues liegt?
- Büchsenlicht: Helligkeit oder Sonnenstand, bis zu dem sicheres Ansprechen möglich ist, mit Mondphase und Schneelage.
- Dauer der Käferstadien (Bohrmehl, Spechtabschläge, Nadelfall) in Abhängigkeit von der Temperatur.
- Arbeitszeit für Fällen und Aufarbeiten unter 15 cm Brusthöhendurchmesser.

Nachtrag zu älteren Abschnitten (23.12.2026): Erledigt sind die Umrechnung von Brandtagen in Brände und die Zahl der Offenlandarten. Teilweise geklärt: Zuwachsausgleich der Randbäume neben Rückegassen (Ausland belegt: 58 % bei Fichte; offen bleiben Thüringen und die Erholungszeiten); Mast beim Nadelholz (Fichte und Kiefer belegt; offen bleiben Tanne, Lärche, Douglasie und Samenmengen); Ausschlag alter Stöcke (offen bleibt die Alterskurve je Baumart). Für das Lichtmodell liegt ein frei lizenzierter Blattflächen-Datensatz vor (Forrester 2017), der nur von Hand zu laden ist.

## Stand älterer Abschnitte nach der Nachrecherche Holz, Verjüngung und Betrieb (23.12.2026)

Die folgenden Listen ersetzen die offenen Punkte der genannten älteren Abschnitte.

Preislücke im Wirtschaftsmodul (Artenzuordnung und RVR für Birke und Erle sind erledigt):

- Holzpreise: aktuelle Verkäufe von Birke C; jeder Verkaufsbeleg für Birke oder Erle in Güte D; Preistafel NRW 2026.
- Reinertrag: Der SVLFG-Beitrag für 100 ha beträgt rechnerisch 1.818 € (2025). Betriebe mit 50–200 ha nutzten bundesweit 7,2 Efm/ha·a. Offen: Thüringer Wert für diese Größenklasse, ein echter Beitragsbescheid.

Jagdkosten:

- Aufstellen eines gekauften Drückjagdbocks und Bauzeit einer Ansitzleiter.
- Verpflegung und Personal je Gesellschaftsjagd; Verwertung der Strecke; Kosten einer Niederwild-Treibjagd.
- Aktuelle Kanzelpreise; gemessene Haltbarkeit. Kirrmengen in Thüringen. Ergebnis der vierten Änderung der Jagdzeitenverordnung.
- Wildmodul: Die 35 Stunden der Jagdleitung enthalten die Standkontrolle; Doppelzählung beheben.

Fixkosten:

- Erledigt: Beitragsformel über 100 ha, stillgelegter Wald, Grundsteuerfaktoren, Jahresstunden. Die Umstellung im Wirtschaftsmodul steht aus.
- Offen: Nachweis der SVLFG für stillgelegten Wald; Sachkosten einer Forstverwaltung; Kopfzahlen statt Vollzeitstellen.

Wald erben:

- Jagdpachtpreise in Thüringen.
- Trefferquote ungeübter Waldbesitzer und eines einzelnen Kontrollgangs; fester Thüringer Rhythmus.
- Maße von Waldparzellen in Thüringen (belegt nur Bayern und Sachsen); Urteil zum Notweg für die Holzabfuhr.
- Fläche mit ungeklärtem Eigentum: Abgrenzungen verschieden, amtliche Zahl fehlt.

Stiftungswald:

- Statistik zum Stiftungswald in Deutschland; Betriebszahlen einer Familienstiftung.
- Gemessene Kosten von Wald ohne Nutzung; Grund der Abweichung 70.000 gegen 63.058 ha beim DBU Naturerbe.

Verjüngung in Lücken und Betriebsmodul: Erledigt sind die Höhe auf Freiflächen, das Durchreichen der Option im Betriebsmodul, das Licht im kleinen Loch und der Umriss je Bestand.

## Nach der Berichtigung des Wirtschaftsmoduls (24.12.2026), offen

- Unternehmerpreise der Holzernte in Thüringen nach Durchmesser. Im schwachen Nadelholz (20 cm) liegen Modell und Niedersachsen fast um den Faktor zwei auseinander (42 gegen 23 €/Fm).
- Arbeitszeit für motormanuelle Ernte von Laubholz bis 35 cm Brusthöhendurchmesser: Belege zwischen 0,12 und 0,9 h/Efm.
- Üblicher Hiebsatz je ha, den Thüringer Privatwaldbetriebe über 100 ha der Berufsgenossenschaft melden.
- Ausgebrachte Kirrmengen in Thüringen (bisher nur eine Befragung aus Bayern, 2012).
- Einordnung von Lichtungen und Blößen bei der Grundsteuer (Wald, Geringstland oder Grünland).
- Im Modul umgesetzt und damit erledigt: Beitragsformel über 100 ha, Alterswertfaktoren 2019, Bewertungsfaktoren für Nichtwald, Jahresstunden je Arbeitskraft. Noch nicht umgesetzt: Standkontrolle bei der Gesellschaftsjagd (doppelt gezählt), Übergabe von Nutzungssatz und Offenflächen aus dem Betriebsmodul.

## Nach der Neueichung von Käfer und Brandzahl (24.12.2026), offen

- Anteil besonnter Fichten je Höhenstufe in Thüringen.
- Beobachtete (nicht gerechnete) dritte Generationen des Buchdruckers, vor allem in Kammlagen 2018.
- Vermehrung des Buchdruckers je Generation im Freiland; die Eichung liegt fast immer an der Laborgrenze an.
- Amtliche Karte der Waldbrand-Gefährdungsregionen in Thüringen; Nadelholzanteil in Ostthüringen und im übrigen Land.
- Tageswetter-Erzeugung: Extremsommer fallen zu mild aus (2022: 55 statt 72 Brände).
- Die Käfergenerationen aus dem Tageswetter bleiben ein Versuch: An zurückgehaltenen Jahren eher besser, an der Eichreihe etwas schlechter als der Weg über die Sommertemperatur, der Vorteil ist nicht robust.

## Nach der Berichtigung von Verbiss und Verjüngung (24.12.2026), offen

- Zaunversuche gegen Leittriebverbiss: Mit den Verbissprozenten der Bundeswaldinventur wirkt Wild im Modell schwächer als in Zaunversuchen (Edellaub über 1,3 m nach fünf Jahren 0,68- statt 0,26-mal so viele wie im Zaun). Gesucht: Verbiss an Pflanzen unter 20 cm, Wilddichte an den Versuchsorten, Zaunpaare aus Thüringen.
- Eiche nach Höhe: Über 50 cm ist die Eiche stärker verbissen als darunter (Thüringen 55,5 gegen 17,9 %, dort nur 146 Pflanzen; in allen fünf Nachbarländern dieselbe Richtung). Das Modell kennt nur einen Wert. Zu prüfen: Referenz je Höhenklasse für alle Arten.
- Tanne und Lärche in Öffnungen: Faktoren gesetzt; die Inventur hat zu wenige Pflanzen.
- Leere Lücken: 15 bis 49 % der Thüringer Punkte nach Öffnung tragen keine Pflanze ab 20 cm. Gesucht: Streuung zwischen Lücken nach Größe und Alter.
- Brombeere: Wirkung auf Buche übertragen, nicht gemessen; Deckung nach Standort und Licht fehlt.
- Erledigt: Kreisradius der Klasse 20–50 cm, Aufschlag in Öffnungen, Birkenabstand aus Umrissen.
- Betriebsmodul: Beschreibung des Verbisses in Öffnungen und der Samenbäume in README und Annahmen nachführen.
