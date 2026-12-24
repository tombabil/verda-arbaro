---
titel: Aufgelöste und eingeordnete Widersprüche aus Runde 1
thema: widersprueche
status: umstritten
stand: 2026-12-23
geltung: Thüringen und Deutschland, je nach Punkt (siehe Abschnitte)
quellen: [gvbl-th-2019-nr9-naturschutzrecht, thuernphg-1997-hainich, tlubn-2026-schutzgebiete-datensatz, thueringenforst-2026-forstliche-geodaten, uni-goettingen-2026-hainich-untersuchungsgebiet, nlp-hainich-2026-website, nlp-hainich-2026-wildkatze, arenhoevel-2017-fichte-thueringen, thueringenforst-2022-waldschutzinfo-sturm, tiebel-2017-strukturelemente-samenausbreitung, tls-2008-holzeinschlag-2007, ffk-gotha-2024-bwi4-thueringen, thueringenforst-2025-waldschutzinfo-buchdrucker, schall-2018-bewirtschaftung-biodiversitaet-buche, hessenmoeller-2018-buchenplenterwald-thueringen, knoke-2010-dauerwald-oekonomie, zingg-2011-warum-plentern, schmidt-2016-forstlicher-wegebau-sachsen, helbig-2022-pflege-holzabfuhrwege, brieger-2021-rueckepferd-vorrueckeraupe, runkel-2022-pferderueckung, tlubn-2025-rekis-klimasteckbriefe, bmleh-2026-wze-2025, bwaldg-2021, thuerwaldg-2020, thuerwaldg-2026-amtlich, destatis-2026-genesis-41261-holzeinschlag, thueringenforst-2019-geschaeftsbericht-2018, thueringenforst-2022-geschaeftsbericht-2021, tmuenf-2025-waldzustandsbericht-thueringen, bmleh-2026-holzmarktbericht-2025, pefc-thueringen-2015-waldbericht, tls-2026-schadholz-ursachen, teeb-de-2012-stadtwald-luebeck, lrh-sh-2015-bemerkungen-kommunale-forsten, albert-2025-ertragstafeln-praxistest, thuenen-2026-bwi-rohdaten-api, ebert-2021-wildkatzenmonitoring-hunsrueck-hochwald]
---

# Aufgelöste und eingeordnete Widersprüche aus Runde 1

## Kurzfassung

In Runde 1 standen in mehreren Einträgen verschiedene Zahlen für dieselbe Sache, oder dieselbe Zahl stand doppelt in verschiedenen Kennzahlen-Dateien. Für jeden Punkt habe ich beide Quellen erneut gelesen, die Ursache gesucht und die betroffenen Einträge und Kennzahlen angeglichen. Doppelte Kennzahlen bleiben erhalten, eine davon trägt aber jetzt ein Feld `verweis` auf die maßgebliche. Wo sich der Widerspruch nicht klären ließ, bleibt der Status „umstritten“; dann ist ein Rechenwert für die Simulation mit Begründung angegeben. Neue Rechenwerte und Hilfsgrößen stehen in `zahlen/widersprueche.json`.

Die Ursachen verteilen sich so:
- **Andere Systemgrenze oder Abgrenzung:** Rückepferd, Wegebau (nur teilweise), Schadfläche, Hainich-Größe, Erntekosten, wahrscheinlich auch das Wirtschaftsergebnis des Stadtwalds Lübeck (Abschnitt 16). Bei der Plenterwaldfläche ist die Ursache offen.
- **Anderer Stand der Quelle:** Nationalparkfläche (Gesetzesänderung 2019), Schadfläche als Zeitreihe.
- **Anderer Zeitbezug:** ReKIS-Titelzahl.
- **Rundung:** 75 km², Gamma-Diversität 15–17 %.
- **Fehler:** Druckfehler „2.500.00 fm“ in der Kyrill-Angabe der Waldschutzinformation; falsche Paragrafenangabe zur Forstbetriebsgemeinschaft in einem Eintrag der Wissensbasis.
- **Nicht geklärt:** Wildkatzenbestand, die beiden Deutschland-Werte der Waldzustandserhebung, Herkunft der Kyrill-Angabe 2,5 Mio. fm, Plenterwaldfläche, Wegebaukosten (teilweise).

Nicht hier behandelt sind die rein rechtlichen Punkte zum Thüringer Waldgesetz (welche Fassung gilt, 1. DVO 1995 oder 2024). Die bearbeitet ein anderer Themenblock (siehe letzter Abschnitt).

## 1. Fläche des Nationalparks Hainich

**Widerspruch:** Diese Werte standen nebeneinander:
- ca. 7.520 ha nach § 2 ThürNPHG (Lesefassung Stand 2015);
- 7.500 ha;
- 75 km² auf der Website;
- 7.511,5 ha als Polygon im Schutzgebietsdatensatz;
- 7.610 ha nach der Universität Göttingen.

**Ursache:**
- **Gesetzesänderung:** Artikel 3 Nr. 1 des Thüringer Gesetzes zur Neuordnung des Naturschutzrechts hat 2019 in § 2 Satz 1 ThürNPHG „ca. 7.520 ha“ durch „etwa 7.500 Hektar“ ersetzt [gvbl-th-2019-nr9-naturschutzrecht, S. 340, Art. 3 Nr. 1]. Die ältere Lesefassung war also nur veraltet.
- **Rundung:** Die 75 km² sind dieselbe Größe, gerundet.
- **Polygon:** Das Polygon ist die gesetzlich maßgebliche Kartengrenze, digitalisiert. Der Unterschied von 11,5 ha liegt innerhalb des „etwa“.
- **7.610 ha:** Für diesen Wert fand ich keinen amtlichen Beleg [uni-goettingen-2026-hainich-untersuchungsgebiet].
- **Zone 1:** Die Schutzzone 1 misst laut Zonenverordnung vom 26.06.2009 5.650 ha [thuernphg-1997-hainich, Ergänzung, nicht amtliche lexaris-Fassung]. Das Zonenpolygon misst 5.636,0 ha (eigene Rechnung).

**Entscheidung:** Der Status ist belegt. Für die Simulation gilt das Polygon mit 7.511,5 ha (`geo-flaeche-nationalpark-hainich`), weil die Simulation räumlich rechnet. In Texten heißt es „etwa 7.500 ha (Gesetz seit 2019)“. Der Holzboden im Nationalpark beträgt 5.415,8 ha (`wid-nationalpark-hainich-holzboden`, eigene Verschneidung mit den forstlichen Geodaten).

**Geänderte Dateien:**
- Einträge: `rewilding/nationalpark-hainich.md`, `geodaten/schutzgebiete-und-biotope-thueringen.md`, `geodaten/szenario-hainich-rand.md`, `waldtypen/waldmeister-und-kalkbuchenwald-hainich.md`.
- Kennzahlen: `zahlen/rewilding.json` (`rewilding-hainich-flaeche-gesetz`: jetzt 7.500 ha, Quelle GVBl. 2019) und `zahlen/geodaten-standort.json` (Anmerkungen).
- Quellen: `quellen/gvbl-th-2019-nr9-naturschutzrecht.md` (neu) und `quellen/thuernphg-1997-hainich.md` (Korrekturhinweis).

## 2. Größe des Hainich (Waldgebiet)

**Widerspruch:** Etwa 15.000 ha bewaldete Fläche (im Original „wooded area“, nicht ausdrücklich Laubwald) [uni-goettingen-2026-hainich-untersuchungsgebiet] gegenüber „130 km²“ Fläche des „größten zusammenhängenden Laubwaldgebiets“ [nlp-hainich-2026-website]. Daneben steht das FFH-Gebiet mit 15.023 ha.

**Ursache:** Keine der beiden Textangaben nennt eine Abgrenzung. Ich habe nachgerechnet: Das FFH-Gebiet Hainich ist mit dem Vogelschutzgebiet deckungsgleich und misst 15.023 ha. Davon sind nach den Forsteinrichtungsdaten 12.216,9 ha Holzboden und 2.162,4 ha forstlich erfasster Nichtholzboden [thueringenforst-2026-forstliche-geodaten, WALDFLAECHE; tlubn-2026-schutzgebiete-datensatz, FFH_Gebiet; eigene Verschneidung]. Die 15.000 ha sind also eher die Schutzgebietsfläche als reine Laubwaldfläche. Worauf sich die 130 km² beziehen, bleibt offen.

Prüfvermerk 19.12.2026 (unabhängige Nachrechnung): Die Polygonflächen (Nationalpark 7.511,5 ha, FFH- und Vogelschutzgebiet je 15.023,0 ha, Schutzzone 1 5.636,0 ha) ließen sich exakt nachrechnen. Die Verschneidung mit den Forsteinrichtungsdaten wurde mit einem 10-m-Punktraster nachgeprüft: Im Nationalpark decken Flächen der Kategorie „Waldfläche“ rund 5.420 ha ab (angegeben 5.415,8 ha), im FFH-Gebiet rund 12.260 ha (angegeben 12.216,9 ha; die Rasterprüfung zählt Löcher im FFH-Polygon zum Teil mit und liegt deshalb etwas zu hoch). Die Größenordnung ist damit bestätigt. Dabei fiel auf: Im Datensatz WALDFLAECHE überlappen sich Polygone der Kategorien „Waldfläche“ und „nicht Wald“ auf rund 250 ha (Nationalpark wie FFH-Gebiet). Die angegebenen Nichtholzbodenflächen sind ohne diese Überlappung gerechnet; wer Holz- und Nichtholzboden selbst summiert, muss die Überlappung abziehen.

**Entscheidung:** Der Status bleibt umstritten. Für die Waldfläche des Hainich-Gebiets gilt 12.217 ha Holzboden im FFH-Gebiet (`wid-hainich-ffh-holzboden`). Für die Schutzgebietsfläche gilt 15.023 ha.

**Geänderte Dateien:**
- Eintrag: `waldtypen/waldmeister-und-kalkbuchenwald-hainich.md`.
- Kennzahlen: `zahlen/waldtypen-thueringen.json` (`wt-hainich-waldflaeche`), `zahlen/geodaten-standort.json` (`geo-flaeche-ffh-hainich`) und `zahlen/widersprueche.json`.

## 3. Wildkatzenbestand im Hainich

**Widerspruch:** Die beiden Sprachfassungen der Nationalpark-Website nennen verschiedene Bestände [nlp-hainich-2026-wildkatze]:
- Deutsche Seite: „aktuell etwa 40“ Wildkatzen im Nationalpark und ungefähr 600 in Thüringen, ohne Jahr.
- Englische Seite: „at the moment (2017)“ lebten etwa 60 Tiere „here“ und schätzungsweise 300 in Thüringen. Nach dem Zusammenhang ist mit „here“ der Hainich als Lebensraum gemeint; vom Nationalpark spricht der Satz nicht ausdrücklich (am 19.12.2026 bei der Prüfung nachgelesen).

**Ursache:** Nicht geklärt. Keine der beiden Seiten nennt eine Methode. Eine unabhängige Bestandserhebung fand ich nicht. Als Vergleich: Im Nationalpark Hunsrück-Hochwald ergab ein genetisches Verfahren 2017 zusammen 0,65 Tiere je km² [ebert-2021-wildkatzenmonitoring-hunsrueck-hochwald, S. 113]; die Größenordnung der Hainich-Angaben ist damit plausibel. Möglich sind ein anderer Stand, ein anderer Bezugsraum oder eine andere Methode (Fotofallen, Genetik).

**Entscheidung:** Der Status bleibt umstritten, mit der Spanne 40–60 Tiere. Der Rechenwert ist 50, die Mitte der Spanne, weil keine Fassung besser belegt ist. Die daraus abgeleitete Dichte beträgt 0,5–0,8 Tiere je 100 ha Nationalparkfläche (eigene Rechnung).

**Geänderte Dateien:**
- Einträge: `arten/wildkatze.md` (Status jetzt umstritten) und `waldtypen/waldmeister-und-kalkbuchenwald-hainich.md`.
- Kennzahl: `zahlen/totholz-struktur-arten.json` (`wildkatze-bestand-hainich`: Wert 50, Spanne 40–60).
- Quelle: `quellen/nlp-hainich-2026-wildkatze.md` (deutsche Fassung ergänzt).

## 4. Kyrill-Schadholz in Thüringen

**Widerspruch:** 3 Mio. fm [arenhoevel-2017-fichte-thueringen, S. 83] gegenüber 2,5 Mio. fm [thueringenforst-2022-waldschutzinfo-sturm, S. 2]. Außerdem standen eine Schadfläche von 11.000 ha und eine Kahlfläche von etwa 6.300 ha nebeneinander.

**Ursache:** Die 3 Mio. fm sind zweimal belegt. Tiebel et al. nennen dieselbe Menge und verweisen auf den Forstbericht 2007 des Thüringer Landwirtschaftsministeriums [tiebel-2017-strukturelemente-samenausbreitung, S. 1]. Die 2,5 Mio. fm stehen ohne Beleg und mit Druckfehler („2.500.00 fm“) in einer Waldschutzinfo.

Die amtliche Einschlagsstatistik weist Schadholz für 2007 nicht gesondert aus. (Nachtrag 20.12.2026: Das gilt nur für den Statistischen Bericht; GENESIS-Online weist das Schadholz nach Ursachen aus, siehe Abschnitt 15.) Sie zeigt aber den Sprung: Der Gesamteinschlag stieg auf 4.931 Tsd. m³ ohne Rinde, nach 2.519 bis 2.977 Tsd. m³ in den Jahren 2004 bis 2006 [tls-2008-holzeinschlag-2007, S. 4, Tab. 2]. Der Mehreinschlag von gut 2 Mio. m³ ist eine Untergrenze, weil ein Teil des Sturmholzes erst 2008 aufgearbeitet wurde.

Die 11.000 ha bezeichnen die geschädigte Fläche, die 6.300 ha die entstandene Kahlfläche. Das ist kein Widerspruch.

**Entscheidung:** Der Status bleibt umstritten, weil der Grund für 2,5 Mio. nicht geklärt ist. Der Rechenwert ist 3,0 Mio. fm. Die Kahlfläche hat jetzt genau eine maßgebliche Kennzahl (`kyrill-kahlflaeche-th`), die Dublette verweist dorthin.

**Geänderte Dateien:**
- Einträge: `ereignisse/ereignis-kyrill-2007.md`, `klima-schaeden/sturm-schneebruch.md` und `waldtypen/fichtenforst-mittelgebirge.md`.
- Kennzahlen:
  - `zahlen/klima-schaeden.json` (`sturm-2007-kyrill-schadholz-th`: Wert 3,0 ergänzt; `kyrill-kahlflaeche-th`);
  - `zahlen/waldtypen-thueringen.json` (`wt-kyrill-kahlflaeche` mit Verweis);
  - `zahlen/widersprueche.json` (Schadfläche, Einschlag 2004–2007).
- Quellen: `quellen/tiebel-2017-strukturelemente-samenausbreitung.md` und `quellen/tls-2008-holzeinschlag-2007.md` (beide neu).

## 5. Thüringer Schadfläche seit 2018

**Widerspruch:** Drei Werte standen nebeneinander:
- rund 120.000 ha [ffk-gotha-2024-bwi4-thueringen, S. 4–5];
- etwa 127.000 ha [thueringenforst-2025-waldschutzinfo-buchdrucker];
- 150.139 ha als eigene Summe über den offenen Schadflächen-Datensatz [thueringenforst-2026-forstliche-geodaten, WALDSCHAEDEN].

**Ursache:**
- **Zeitreihe:** 76.600 ha (31.07.2022), rund 120.000 ha (Stand nach den BWI-Außenaufnahmen) und 127.000 ha (August 2025) sind Stände derselben kumulativen Satellitenauswertung.
- **Andere Abgrenzung:** Die 150.139 ha messen etwas anderes. Der Datensatz umfasst den Zeitraum 01.07.2019–31.03.2025 und erfasst laut Metadaten alle abgestorbenen oder geräumten Flächen, unabhängig von Baumart und Ursache, bis zu einzelnen Pixeln.
- **Keine Doppelzählung:** Die Polygone überlappen sich nicht. 114.999 Polygonpaare berühren sich nur an Kanten (eigene Prüfung).
- **Kleinstflächen:** 17.055 ha liegen in Polygonen bis 0,25 ha (eigene Rechnung).

Die höhere Summe kommt also von der weiteren Abgrenzung und nicht von Doppelzählung.

**Entscheidung:** Der Status ist belegt, mit getrennten Begriffen:
- **Kalamitätsfläche:** 127.000 ha, Stand 08/2025, 24 % des Holzbodens. Maßgeblich ist `kalamitaetsflaeche-2025-th`; die älteren Stände bleiben als Zeitreihe stehen.
- **Schadflächen-Datensatz:** 150.139 ha, nur für die räumliche Lage der Schäden, nicht für Flächenbilanzen.

**Geänderte Dateien:**
- Einträge: `klima-schaeden/schadholz-kalamitaet-2018-2025.md`, `waldtypen/kalamitaetsflaeche-sukzession.md`, `geodaten/forstliche-geodaten-thueringenforst.md` und `geodaten/fernerkundung-sentinel-und-waldkarten.md`.
- Kennzahlen:
  - `zahlen/klima-schaeden.json` (`kalamitaetsflaeche-2025-th`);
  - `zahlen/waldtypen-thueringen.json` (`wt-schadflaeche-spaeter`);
  - `zahlen/geodaten-standort.json` (`geo-flaeche-waldschaeden-2019-2025`);
  - `zahlen/widersprueche.json` (`wid-waldschaeden-kleinpolygone-th`).

## 6. Bewirtschaftung und Biodiversität im Hainich-Dün (Schall et al. 2018), Dubletten

**Widerspruch:** Totholz, Starkbäume, Gamma-Diversität und Multidiversität standen doppelt in `plenterwald-dauerwald.json` und `totholz-struktur-arten.json`, teils mit unterschiedlichem Bezugsjahr. Die Gamma-Diversität erschien einmal als 17,2 %, einmal als 15–17 %.

**Ursache:**
- **Doppelte Erfassung:** Dieselbe Studie wurde in zwei Themenblöcken erfasst.
- **Rundung:** Die 15–17 % sind die gerundete Spanne über die drei Hill-Zahlen (0D 17,2 %, 1D 16,9 %, 2D 15,0 %) [schall-2018-bewirtschaftung-biodiversitaet-buche, Results].
- **Bezugsjahr:** Das Aufnahmejahr der Strukturdaten steht nicht im Haupttext. Die Artengruppen wurden 2008–2011 aufgenommen.

**Entscheidung:** Der Status ist belegt. Maßgeblich sind:
- für Totholz und Starkbäume die Einträge in `totholz-struktur-arten.json` (mit Standardabweichung);
- für Gamma-Diversität und Multidiversität die Einträge in `plenterwald-dauerwald.json`.

Die jeweils andere Kennzahl trägt einen `verweis`. Das einheitliche Bezugsjahr ist 2018 (Erscheinungsjahr). In den Texten steht jetzt „15,0–17,2 % je nach Vielfaltsmaß“.

**Geänderte Dateien:**
- Kennzahlen: `zahlen/plenterwald-dauerwald.json` und `zahlen/totholz-struktur-arten.json`.
- Einträge: `waldbau/vertiefung-kritik-dauerwald.md` und `oekologie/strukturvielfalt-artenvielfalt.md`.

## 7. Fläche des Buchenplenterwaldes in Nordwestthüringen

**Widerspruch:** Etwa 10.000 ha [hessenmoeller-2018-buchenplenterwald-thueringen, S. 668] gegenüber 5.000 ha [schall-2018-bewirtschaftung-biodiversitaet-buche, Materials and Methods, nach Wäldchen et al. 2013].

**Ursache:** Nicht geklärt; keine der beiden Quellen belegt ihre Zahl mit einem Flächennachweis. Beide meinen dieselbe Region: Hessenmöller et al. nennen im Abstract die Plenterwälder der Region Hainich-Dün (etwa 10.000 ha), in der Einleitung die plenterartig bewirtschafteten Laubwälder Nordwestthüringens [hessenmoeller-2018-buchenplenterwald-thueringen, S. 668]. Schall et al. nennen für das Einzelstamm-Plentersystem im Hainich-Dün insgesamt 5000 ha und übernehmen die Zahl aus einer nicht frei zugänglichen Quelle (Wäldchen et al. 2013). Ob sich die Abgrenzung unterscheidet (etwa nur dauerhaft plenterartig bewirtschaftete Flächen), sagen die Quellen nicht. Belegt sind nur 3.170 ha in den vier untersuchten Waldgenossenschaften [hessenmoeller-2018-buchenplenterwald-thueringen, S. 671].

**Entscheidung:** Der Status bleibt umstritten, mit der Spanne 5.000–10.000 ha (`wid-buchenplenterwald-flaeche-nw-th`) und der belegten Untergrenze 3.170 ha. Für die Simulation lege ich keinen Einzelwert fest, weil sie Einzelflächen modelliert und keine Landessumme braucht.

**Geänderte Dateien:**
- Einträge: `waldbau/plenterwald.md` und `waldbau/vertiefung-buchenplenterwald-thueringen.md`.
- Kennzahlen: `zahlen/widersprueche.json`.

## 8. Erntekosten im Plenterwald

**Widerspruch:**
- Hessenmöller et al.: niedrigere Erntekosten im Plenterwald, 17 gegenüber 21 €/m³ im Jahr 2014, nach dem BMEL-Testbetriebsnetz [hessenmoeller-2018-buchenplenterwald-thueringen, S. 678].
- Knoke: etwas höhere Holzerntekosten im Dauerwald, nach Pausch 2005 [knoke-2010-dauerwald-oekonomie, S. 32].
- Zingg: erhöhter Aufwand bei der Holzernte [zingg-2011-warum-plentern].

**Ursache:** Die Aussagen messen Verschiedenes. Die Zahlen sind Betriebsdurchschnitte je m³ über alle Nutzungen. Im Plenterwald fallen vor allem starke Bäume an, und die teuren Schwachholz-Durchforstungen entfallen. Knoke und Zingg meinen den Aufwand je Eingriff bei verteilter Einzelstammernte, ohne Zahl. Eine Vergleichsrechnung bei gleicher Baumdimension liegt in keiner Quelle vor. Diese Einordnung ist meine eigene.

**Entscheidung:** Der Status bleibt umstritten. Für die Simulation werden die Erntekosten aus der Baumdimension und dem Verfahren berechnet und nicht pauschal nach Betriebsform. Die Werte 17 und 21 €/m³ dienen nur zum Abgleich der Betriebsdurchschnitte.

**Geänderte Dateien:**
- Eintrag: `waldbau/vertiefung-wirtschaftlichkeit-dauerwald.md`.
- Kennzahl: `zahlen/plenterwald-dauerwald.json` (`erntekosten-plenterwald-2014-th`).

## 9. Neubaukosten für Waldwege

**Widerspruch:** 17,50–35 €/lfm [schmidt-2016-forstlicher-wegebau-sachsen, S. 2] gegenüber 60–100 €/lfm [helbig-2022-pflege-holzabfuhrwege, S. 2].

**Ursache:** Nicht vollständig geklärt.
- **Systemgrenze, nur teilweise verschieden:** Schmidts Kalkulationshilfe ist ein Flächensatz von 5 € je m² und je 10 cm Schichtstärke, umgerechnet auf 3,5 m Wegbreite. Sie gilt ausdrücklich für alle fünf Bauschritte (Profil herstellen und verdichten, Graben, Tragfähigkeitsmessung, Schichtaufbau, Anschluss von Rückewegen und Lagerplätzen), nur ohne Durchlassrohre [schmidt-2016-forstlicher-wegebau-sachsen, S. 2]. Sie ist also kein bloßer Materialsatz für eine vorhandene Trasse (Korrektur bei der Prüfung am 19.12.2026). Nicht genannt sind bei Schmidt Planung, Trassenaufhieb und Durchlässe. Helbig nennt 60–100 € je Laufmeter für die Anlage von Holzabfuhrwegen als „keine Seltenheit“, ohne Aufschlüsselung [helbig-2022-pflege-holzabfuhrwege, S. 2].
- **Anderer Preisstand:** Dazu kommen sechs Jahre Preisentwicklung (nicht beziffert).

**Entscheidung:** Der Status bleibt umstritten; der Rechenwert ist eine Schätzung. Für den Neubau gilt der Rechenwert 80 €/lfm (Spanne 60–100, neuerer Preisstand, eher vollständige Kosten). 17,50–52,50 €/lfm (Preisstand 2016, ohne Durchlässe und Nebenkosten) dient als günstige Untergrenze, etwa für einfache Verhältnisse im ebenen Gelände.

**Geänderte Dateien:**
- Eintrag: `verfahren/wegebau-und-wegeunterhaltung.md`.
- Kennzahlen: `zahlen/verfahren-ernte.json` (`ve-weg-neubau-kalkulation`, `ve-weg-neubau-praxis`).

## 10. Kosten der Pferderückung

**Widerspruch:** 62,21 €/Fm [brieger-2021-rueckepferd-vorrueckeraupe, Tab. 1 S. 61] gegenüber 36 €/Efm [runkel-2022-pferderueckung, Tab. 1 S. 14].

**Ursache:** Die Systemgrenze und die Baumstärke sind verschieden. Ein Widerspruch besteht nicht.
- Brieger et al. rechnen Fällen, Motorsägengeld und Vorrücken mit dem Pferd im Fichten-Stangenholz: 0,12 Efm je Baum, 15 cm BHD, ohne Rücken zur Waldstraße.
- Runkel rechnet das ganze Verfahren frei Waldstraße bei 0,25 Efm je Baum.

**Entscheidung:** Der Status ist belegt für Brieger und eine Schätzung für Runkel (Fachpresse). Beide Werte bleiben als getrennte Rechenwerte für ihren jeweiligen Anwendungsfall und dürfen nicht gemischt werden.

**Geänderte Dateien:**
- Eintrag: `verfahren/rueckepferd.md`.
- Kennzahlen: `zahlen/verfahren-ernte.json` (`ve-pferd-kosten-gesamt`, `ve-pferd-runkel-gesamt-40m`).

## 11. ReKIS-Kreissteckbriefe: „+2,7 °C bis 2050“

**Widerspruch:** Die Titelseiten nennen +2,6 bis +2,7 °C „bis zum Jahr 2050“. Die Tabellen derselben Dokumente nennen für 2021–2050 nur +1,8 bis +1,9 °C [tlubn-2025-rekis-klimasteckbriefe].

**Ursache:** Wahrscheinlich ist der Zeitbezug verschieden. Interpoliert man linear zwischen den Tabellenmitteln 2021–2050 und 2071–2100 auf das Jahr 2050, erhält man in allen sechs gelesenen Kreisen genau die Titelzahl (eigene Rechnung). Die Titelzahl wäre dann die Erwärmung im Jahr 2050, die Tabellenzahl das Mittel über 30 Jahre. Das TLUBN hat das nicht bestätigt.

**Entscheidung:** Der Status bleibt umstritten, bis die Lesart bestätigt ist. Die Simulation verwendet die 30-Jahres-Mittel der Tabellen.

**Geänderte Dateien:**
- Eintrag: `geodaten/klimaprojektionen-thueringen.md`.
- Kennzahl: `zahlen/geodaten-standort.json` (`geo-proj-th-titelseite-2050-widerspruch`).

## 12. Waldzustandserhebung 2025: Deutschland 33 % oder 35 %

**Widerspruch:** Zwei Stellen im Bericht nennen verschiedene Werte für Deutschland:
- **Ländertabelle:** Die Zeile „Deutschland“ nennt 33 % deutliche Kronenverlichtung und für die Buche 35 % [bmleh-2026-wze-2025, S. 71, Tab. 10].
- **Bundesergebnis:** Zusammenfassung, Anhang und Genauigkeitstabelle nennen 35 % (35,5 ± 0,7) und für die Buche 38 % (37,8 ± 1,6) [bmleh-2026-wze-2025, S. 6–7, S. 56–57, S. 73, Tab. 11].

**Ursache:** Der Bericht erklärt die Abweichung nicht. Das Bundesergebnis berechnet das Thünen-Institut auf dem bundesweiten 8 × 8-km-Netz. Die Ländertabelle beruht auf den Landesnetzen [bmleh-2026-wze-2025, S. 9, S. 70–71].

**Entscheidung:** Der Status bleibt umstritten, weil der Bericht keine Erklärung gibt. Für Deutschland gelten 35 % und für die Buche 38 %. Die Deutschland-Zeile der Ländertabelle dient nur zum Vergleich mit den Länderzeilen.

**Geänderte Dateien:**
- Eintrag: `klima-schaeden/waldzustand.md`.
- Kennzahlen: `zahlen/klima-schaeden.json` (`wze-deutliche-verlichtung-2025-de`, `-de-laendertabelle`, `-buche-2025-de`).

## 13. Zweck der Forstbetriebsgemeinschaft (Bundeswaldgesetz)

**Widerspruch:** Ein Eintrag nannte § 15 BWaldG als Fundstelle für den Zweck der Forstbetriebsgemeinschaft.

**Ursache:** Die Fundstelle war falsch. § 15 zählt nur die Arten forstwirtschaftlicher Zusammenschlüsse auf. Begriff und Zweck der Forstbetriebsgemeinschaft stehen in § 16 [bwaldg-2021, § 15 und § 16].

**Entscheidung:** Die Fundstelle ist korrigiert, der Status belegt.

**Geänderte Dateien:**
- Eintrag: `alltag/betreuung-thueringenforst-fbg.md`.
- Quelle: `quellen/bwaldg-2021.md`.

## 14. Kahlschlag-Kennzahlen doppelt (Thüringer Waldgesetz)

**Widerspruch:** Die Vorratsgrenze, die Entscheidungsfrist und die Geltungsdauer der Genehmigung standen sowohl in `zahlen/waldbau.json` (Quelle `thuerwaldg-2020`) als auch in `zahlen/recht-wald.json` (Quelle `thuerwaldg-2026-amtlich`).

**Ursache:** Die Kennzahlen wurden doppelt erfasst. Die Werte sind gleich, die zitierte Fassung ist verschieden.

**Entscheidung:** Die Einträge in `waldbau.json` tragen jetzt einen `verweis` auf die gegen die amtliche Fassung geprüften Einträge in `recht-wald.json`. Welche Fassung gilt, habe ich nicht entschieden. Das prüft der Themenblock Recht.

**Geänderte Dateien:**
- Kennzahlen: `zahlen/waldbau.json`.

## 15. Ältere Kennzahlen gegen die amtliche Holzeinschlagsstatistik (Kyrill 2007, Sturmholz 2018, Bezugszeitraum 2025)

Nachtrag vom 20.12.2026. Seit die amtlichen Länderreihen aus GENESIS-Online vorliegen (Kennzahlen `hs-*` in `zahlen/holzeinschlag-schadholz-thueringen.json`), lassen sich ältere Angaben daran messen. Die Statistik zählt das im Kalenderjahr aufgearbeitete Holz in m³ ohne Rinde, getrennt nach Ursache und Eigentumsart [destatis-2026-genesis-41261-holzeinschlag, Qualitätsbericht Abschn. 1.5, 2.1.1]. Das Meldewesen von ThüringenForst erfasst dagegen Schadereignisse und angefallene Mengen. Alle Werte unten in 1.000 m³ ohne Rinde, alle Eigentumsarten, sofern nicht anders angegeben.

### a) Kyrill 2007

**Widerspruch:** ThüringenForst nennt 3 Mio. fm [arenhoevel-2017-fichte-thueringen, S. 83, Tab. 2; ebenso pefc-thueringen-2015-waldbericht, S. 41] oder 2,5 Mio. fm [thueringenforst-2022-waldschutzinfo-sturm, S. 2]. Die Statistik verbucht 2007 Schadholz durch Wind/Sturm von 3.524,1, Schadholz insgesamt 3.784,5; 2008 kamen 476,7 Sturmholz dazu [destatis-2026-genesis-41261-holzeinschlag, Tabelle 41261-0012]. Abschnitt 4 ging noch davon aus, die Statistik weise kein Schadholz aus. Das stimmt nur für den Statistischen Bericht 2007 [tls-2008-holzeinschlag-2007, S. 4].

**Ursache:** Nicht abschließend geklärt. Die Statistik zählt alle Stürme des Kalenderjahres. In ruhigen Jahren sind das im Mittel 130,2, sodass für Kyrill rund 3,4 Mio. m³ ohne Rinde bleiben (eigene Rechnung, Größenordnung). Die 3 Mio. fm sind eine gerundete Angabe aus dem Ereignisjahr. Ob „fm“ mit oder ohne Rinde gemeint ist, sagt keine der Quellen. Beide Werte von ThüringenForst liegen unter der amtlichen Menge.

**Entscheidung:** `sturm-2007-kyrill-schadholz-th` bleibt umstritten, die Anmerkung nennt jetzt beide Quellen und die amtliche Größenordnung. Wert (3,0) und Spanne (2,5–3,0) habe ich nicht geändert, weil das Ereignismodul sie über seine erzeugte Datei `simulation/ereignisse/kennzahlen.json` übernimmt. Die darf in dieser Runde nicht neu erzeugt werden. Empfehlung: Spanne auf 3,0–3,5 anheben und `kennzahlen.json` neu bauen. `pefc15-kyrill-schadholz` (gleiche 3 Mio. fm) ist jetzt umstritten und verweist auf `sturm-2007-kyrill-schadholz-th`. `em-kyrill-schadholz-je-ha-schadflaeche-th` nennt zusätzlich die amtliche Variante (320 m³/ha). `wid-holzeinschlag-th-2007` und `wid-holzeinschlag-th-2004-2006` sind berichtigt. Ihre Werte sind mit der Reihe identisch, die Untergrenze von 2,2 Mio. m³ ist überholt. Kein Wert wurde gelöscht.

### b) Sturmholz 2018

**Widerspruch:** Das Meldewesen nennt für 2018 1.142.000 fm Wurf und Bruch, im Staatswald etwa 617.000 fm [thueringenforst-2019-geschaeftsbericht-2018, PDF-S. 24]; der Geschäftsbericht 2021 nennt für 2018 1.144.831 Fm [thueringenforst-2022-geschaeftsbericht-2021, Tab. 1, PDF-S. 11]. Die Statistik verbucht für 2018 nur 955,7 Wind/Sturm und kein Schnee-/Duftbruchholz. Im Staatswald sind es ohne Insekten 491,1 [destatis-2026-genesis-41261-holzeinschlag, Tabelle 41261-0012; eigene Rechnung]. In allen Jahren 2018–2021 liegt die Statistik 16–27 % unter dem Meldewesen, bei der Fichte 12–23 % darunter (eigene Rechnung).

**Ursache:** Wahrscheinlich die Abgrenzung, aber nicht belegt. Das Meldewesen erfasst angefallenes Schadholz. Die Statistik erfasst das im Kalenderjahr aufgearbeitete Holz ohne Rinde, ohne das, was liegen bleibt oder erst im Folgejahr eingeschlagen wird. Dass die Abweichung jedes Jahr in dieselbe Richtung geht, spricht für einen Unterschied in der Methode und gegen einen Einzelfehler.

**Entscheidung:** `sturm-schnee-schadholz-2018-th`, `em-sturmholz-gesamtwald-reihe-th` und `em-sturmholz-fichte-reihe-th` sind jetzt umstritten, die Anmerkungen nennen beide Quellen und die vermutete Ursache. `sturm-2018-friederike-schadholz-th` (925.000 fm, nur Friederike) bleibt belegt. Der Wert liegt unter der amtlichen Jahresmenge und passt dazu, die Anmerkung nennt die amtliche Zahl. Ob Friederike nach der Statistik die Schwelle von 1 Mio. fm für Großereignisse erreicht, ändert sich nicht: Auch die amtliche Jahresmenge aller Stürme liegt darunter.

### c) Bezugszeitraum 2025

**Widerspruch 1:** `holzeinschlag-th-2025` trug die Bezeichnung „Forstwirtschaftsjahr 2025“. Die amtliche Reihe gilt für das Kalenderjahr. Die Werte (3.148; Staatswald 1.544, Körperschaftswald 396, Privatwald 1.208) sind aber identisch mit 41261-0010/-0011 (Landes- plus Bundeswald 1.544,4).

**Ursache:** Nur die Bezeichnung. Der Holzmarktbericht nennt den Zeitraum „Forstwirtschaftsjahr“, definiert ihn aber als 01.01.–31.12.2025 [bmleh-2026-holzmarktbericht-2025, PDF-S. 3–4].

**Entscheidung:** Bezeichnung berichtigt, `verweis` auf `hs-gesamteinschlag-th-reihe`. Textstelle in `oekonomie/zuwachs-und-nutzung-bwi4.md` angepasst.

**Widerspruch 2:** `em-sturm-2025-th` nennt 51.000 Fm Sturmholz 2025 [tmuenf-2025-waldzustandsbericht-thueringen, PDF-S. 29]. Die Statistik verbucht 162,3 Wind/Sturm für das ganze Kalenderjahr [destatis-2026-genesis-41261-holzeinschlag, Tabelle 41261-0012].

**Ursache:** Der Waldzustandsbericht hat Stand Dezember 2025 und rechnet beim Befall bis Ende September. Der Bezugszeitraum der 51.000 Fm ist im Steckbrief nicht festgehalten. Das Original liegt auf einem für diese Prüfung gesperrten Server und konnte nicht erneut gelesen werden. Vermutlich wurde nur ein Teil des Jahres erfasst, und das Meldewesen zählt anders als die Statistik.

**Entscheidung:** Status umstritten, Anmerkung mit beiden Quellen. Für die Jahresmenge 2025 gilt `schadholz-wind-2025-th` beziehungsweise die hs-Reihe.

**Kein Widerspruch:** `em-buchdrucker-befall-2025-jan-sep-th` (0,438 Mio. Fm stehender Befall, Januar bis September) misst etwas anderes als der Insekten-Schadholzeinschlag 2025 (1.229,8). Die Anmerkung sagt das jetzt. Die Kennzahlen `schadholz-*-2024-th` und `schadholz-*-2025-th` aus der TLS-Tabelle NT000542 stimmen mit der GENESIS-Reihe überein [tls-2026-schadholz-ursachen].

### d) Lizenz des Thüringer Landesamts für Statistik

Die Copyright-Seite des Landesamts (gelesen 20.12.2026) stellt die Inhalte der Website „sofern nicht anders angegeben“ unter CC BY 3.0 DE. Ausgenommen sind Inhalte mit eigenem Copyrightvermerk. Danach:
- `tls-2026-schadholz-ursachen` und die drei Pressemitteilungen zum Holzeinschlag stehen jetzt auf `cc-by` mit `woertlich-erlaubt`. Sie tragen keinen eigenen Copyrightvermerk.
- `tls-2026-realsteuervergleich-2025` bleibt `unbekannt`. Der Bericht trägt einen Copyrightvermerk.
- `tls-2008-holzeinschlag-2007` bleibt `urheberrechtlich-geschuetzt`. Der Bericht liegt in der Statistischen Bibliothek und hat einen Rechtevorbehalt.

**Geänderte Dateien:**
- Einträge: `klima-schaeden/sturm-schneebruch.md`, `klima-schaeden/ausfallraten-fuer-die-simulation.md`, `ereignisse/ereignis-kyrill-2007.md`, `ereignisse/ereignis-friederike-2018.md`, `waldtypen/fichtenforst-mittelgebirge.md`, `oekonomie/zuwachs-und-nutzung-bwi4.md`.
- Kennzahlen:
  - `zahlen/klima-schaeden.json` (`sturm-2007-kyrill-schadholz-th`, `sturm-2018-friederike-schadholz-th`, `sturm-schnee-schadholz-2018-th`);
  - `zahlen/pefc-thueringen-2015.json` (`pefc15-kyrill-schadholz`);
  - `zahlen/ereignismodul.json` (`em-kyrill-schadholz-je-ha-schadflaeche-th`, `em-sturmholz-gesamtwald-reihe-th`, `em-sturmholz-fichte-reihe-th`, `em-sturm-2025-th`, `em-buchdrucker-befall-2025-jan-sep-th`);
  - `zahlen/oekonomie.json` (`holzeinschlag-th-2025`);
  - `zahlen/widersprueche.json` (`wid-holzeinschlag-th-2007`, `wid-holzeinschlag-th-2004-2006`).
- Quellen: `quellen/tls-2020-pm-holzeinschlag-2019.md`, `quellen/tls-2024-pm-holzeinschlag-2023.md`, `quellen/tls-2025-pm-holzeinschlag-2024.md`, `quellen/tls-2026-schadholz-ursachen.md`, `quellen/tls-2026-realsteuervergleich-2025.md`, `quellen/tls-2008-holzeinschlag-2007.md`.

## 16. Wirtschaftsergebnis des Stadtwalds Lübeck 2011 (TEEB-Fallbeispiel gegen Landesrechnungshof)

Nachtrag vom 20.12.2026 aus dem Faktencheck der Praxisstimmen.

**Widerspruch:**
- Das TEEB-Fallbeispiel nennt für 2011 einen Gewinn der Lübecker Forstwirtschaft für die Stadt von über 250.000 € und im Mittel 17.000 m³ Holzverkauf je Jahr [teeb-de-2012-stadtwald-luebeck, S. 1].
- Der Landesrechnungshof Schleswig-Holstein weist für den Stadtwald Lübeck (4.600 ha) 2011 ein Wirtschaftsergebnis von −37 €/ha aus, 2012 −152 und 2013 −177 €/ha [lrh-sh-2015-bemerkungen-kommunale-forsten, S. 95, Tabelle]. Auf 4.600 ha sind das 2011 rund −170.000 € (eigene Rechnung). Den Einschlag beziffert er mit 11.000 Festmetern je Jahr [ebd., S. 96].

**Ursache:** Wahrscheinlich eine andere Abgrenzung, nicht abschließend belegt. Der Rechnungshof unterscheidet den „Kernbereich Waldwirtschaft“ (Holzernte und Waldpflege) vom Gesamtbetrieb mit Service und Gemeinwohl. Nach eigener Rechnung des Stadtwalds war der Kernbereich positiv. Der Rechnungshof hält diese Rechnung für zu günstig, weil sie den Personalaufwand pauschal nur mit 35 % ansetzt und Abschreibungen sowie zentrale Dienste weglässt. Der Gesamtbetrieb blieb nach seiner Prüfung defizitär, mit steigender Tendenz [lrh-sh-2015-bemerkungen-kommunale-forsten, S. 96]. Die 250.000 € im TEEB-Text sind eine Angabe des Stadtwalds ohne Rechenweg; sie passen zu einem Kernbereichsergebnis, nicht zum Gesamtergebnis. Für 2011–2013 lagen nur vorläufige Jahresabschlüsse vor [ebd., S. 96]. Auch die Mengen sind verschieden abgegrenzt: 17.000 m³ „Verkauf“ im Mittel gegenüber 11.000 Festmetern Einschlag; welche Jahre und Einheiten dahinterstehen, sagt keine der beiden Quellen.

**Entscheidung:** Für Aussagen zur Wirtschaftlichkeit des Lübecker Modells gilt das Gesamtergebnis des Rechnungshofs (Kennzahl `fc-a-betriebsergebnis-stadtwald-luebeck-2011-2013`). Die TEEB-Angabe wird nur als Selbstauskunft des Betriebs über den Kernbereich geführt. Der Punkt bleibt umstritten, weil Stadt und Unterstützer die Vergleichbarkeit der Buchführung bestreiten und das dafür genannte Gutachten von 2015 nicht gelesen wurde (siehe Steckbrief `lrh-sh-2015-bemerkungen-kommunale-forsten`, Grenzen). Neue Kennzahlen sind nicht nötig.

**Geänderte Dateien:**
- Eintrag: `widersprueche-aufgeloest.md` (dieser Abschnitt).

## 17. Zuwachsrückgang der Eiche in Thüringen (Klimafaktor 1,0 oder 0,68)

**Widerspruch:** Die NW-FVA sieht für die Eiche keinen Klimaabschlag auf den Tafelzuwachs [albert-2025-ertragstafeln-praxistest, Tab. 2]. Das Thüringer BWI-Handout nennt einen Rückgang von 9,5 auf 6,5 m³/ha/a, also Faktor 0,68 [ffk-gotha-2024-bwi4-thueringen, S. 9].

**Ursache:** Verschiedene Größen. Der Faktor 0,68 vergleicht zwei Perioden je Hektar, der NW-FVA-Faktor den Zuwachs mit der Tafel. Eine eigene Auswertung der BWI-Einzelbäume findet bei gleichem BHD, Alter und gleicher Dichte nur Faktor 0,88 (0,85–0,92) zwischen den Perioden und 2012–2022 gegenüber der Tafel 1,10 (0,94–1,26) [thuenen-2026-bwi-rohdaten-api, eigene Auswertung]. Woher der übrige Rückgang je Hektar kommt, ist nicht geprüft.

**Entscheidung:** Der Rechenwert 1,0 bleibt. 0,68 taugt nicht als Faktor auf die Tafel. Die Auswertung betrifft nur überlebende Bäume, daher Status `schaetzung`.

**Nachtrag 23.12.2026 (Volumen statt Grundfläche; am 24.12.2026 ohne die 2022 frisch abgestorbenen Bäume neu gerechnet: Eiche 0,99 (0,81–1,18), Fichte 0,85 (0,80–0,90), Buche und Kiefer im Mittel unverändert, kein Rechenwert ändert sich):** Mit der Volumenfunktion der NW-FVA gerechnet liegt der Zuwachs der Thüringer Eichen 2012–2022 beim 0,95-Fachen der Tafel (0,75–1,14; 38 Traktecken), niedriger als bei der Grundfläche. Der Rechenwert 1,0 liegt im Bereich und bleibt; die Untergrenze der Spanne steigt von 0,68 auf 0,77, nicht auf 0,85, wie es die Grundfläche allein nahelegt. Für die Kiefer ergibt das Volumen 1,11 (0,98–1,18), für die Buche 0,70 (0,59–0,76), für die Fichte 0,84 (0,78–0,88). Der Faktor der Kiefer steigt deshalb von 0,80 auf 0,88 (Spanne 0,80–1,0); Buche und Fichte sind gestützt.

**Geänderte Dateien:**
- Eintrag: `waldbau/wachstumsmodelle-ertragstafeln.md`.
- Kennzahlen: `zahlen/ertragstafeln-wachstum.json` (`et-zuwachsverhaeltnis-bwi-einzelbaum-th-*`, `et-tafelverhaeltnis-bwi-g-th-*`, `et-tafelverhaeltnis-bwi-v-th-*`, `et-zuwachskorrektur-klima-th-ei`, `et-zuwachskorrektur-klima-th-ki`).

## An den Themenblock Recht abgegeben

Nicht bearbeitet habe ich:
- die Frage, welche Fassung des Thüringer Waldgesetzes in welchen Einträgen zitiert wird (`thuerwaldg-2020`, `thuerwaldg-2026`, `thuerwaldg-2026-amtlich`);
- den Ersatz der 1. DVO zum ThürWaldG von 1995 durch die Fassung von 2024. Unter anderem zitiert `recht/laender/thueringen-betretungsrecht.md` noch beide.

## Offene Fragen

- Methode und Stand der beiden Wildkatzenzahlen der Nationalparkverwaltung.
- Herkunft der 2,5 Mio. fm Kyrill-Schadholz, und warum beide Angaben von ThüringenForst unter dem amtlichen Sturmholz 2007 liegen.
- Methodischer Unterschied zwischen dem Meldewesen von ThüringenForst und der Einschlagsstatistik (Sturmholz 2018–2021, vermutlich auch Borkenkäferholz); Bezugszeitraum der 51.000 Fm Sturmholz 2025 im Waldzustandsbericht.
- Worauf sich die 130 km² für den Hainich beziehen.
- Warum die Deutschland-Zeile der Ländertabelle von 35 % abweicht.
- Ob die ReKIS-Titelzahl wirklich den Zeitpunkt 2050 meint (Rückfrage beim TLUBN möglich).
- Flächennachweis für den Buchenplenterwald; die Originalquelle Wäldchen et al. 2013 ist nicht frei zugänglich.
- Ergebnis des Stadtwalds Lübeck in endgültigen Jahresabschlüssen und Abgrenzung des „Kernbereichs“; das von der Stadt genannte Gutachten von 2015 zur Vergleichbarkeit der Buchführung.
