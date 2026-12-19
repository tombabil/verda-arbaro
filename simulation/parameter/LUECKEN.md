# Lücken im Parametersatz Thüringen

Stand 2026-12-19. Die Liste nennt, was im Parametersatz fehlt oder nur als Ersatz vorliegt. Sie ist nach Dringlichkeit geordnet. Zu jeder Lücke stehen der beste vorhandene Ersatz und ein Hinweis, wo der Wert wahrscheinlich zu finden ist.

## 1. Blockiert den Simulationskern

1. **Wachstumsgang je Alter (Höhe, Vorrat, laufender Zuwachs).** Als Kennzahl gibt es nur den dGZ im Alter 100 je Baumart und Ertragsklasse. Ein Jahresschritt braucht aber Werte je Alter.
   - Ersatz: `dgz100_*` aus den NW-FVA-Tafeln, auf das Thüringer Niveau `zuwachs_laufend_*_th` (BWI 4) kalibriert.
   - Fundort: NW-FVA-Ertragstafeln 2024 (Quelle `albert-2024-ertragstafeln-nwfva`, Tafelteil des Berichts). Die Lizenz CC BY-SA erlaubt die Übernahme. Für Fichte, Buche, Eiche, Kiefer und Douglasie sollten ausgewählte Altersstufen (etwa alle 10 Jahre) als Kennzahlen angelegt werden.
2. **Thüringer Holzpreise nach Sortiment.** Freie Thüringer Sortimentspreise gibt es nur für 2013.
   - Ersatz: `holzpreis_*` aus Sachsen-Anhalt (Mittel 2022–2024, Güte C), skaliert auf den Thüringer Mittelerlös `holzerloes_mittel_staatswald_th` (64,14 €/Fm 2024, Güte A).
   - Fundort: Holzmarktberichte und Preisgrafiken in den ThüringenForst-Geschäftsberichten (Erlöse nach Baumarten nur als Grafik); Testbetriebsnetz Forst des Bundes, Länderauswertung (Quelle `bmleh-2026-tbn-forst-2024`); Anfrage bei ThüringenForst, Geschäftsbereich Holzverkauf.
3. **Erntekosten nach Verfahren für Thüringen.** Thüringen hat nur das Staatswaldmittel über alle Verfahren.
   - Ersatz: `erntekosten_*` aus der FVA-Bewertungsmatrix (Baden-Württemberg); Thüringer Mittel `erntekosten_mittel_staatswald_th` zur Kalibrierung.
   - Fundort: Unternehmerpreislisten der Forstbetriebsgemeinschaften; KWF-Erhebungen; Lageberichte ThüringenForst.
4. **Kulturkosten (Pflanzung, Zaun, Pflege) als Ist-Kosten in Thüringen.**
   - Ersatz: Förderpauschalen der Thüringer Richtlinie 2025 (`foerderpauschale_*`, Güte A, aber keine gemessenen Kosten) und bayerische Modellkosten `kulturkosten_*` (Güte C).
   - Fundort: Ausschreibungsergebnisse ThüringenForst; Kalkulationsgrundlagen des Thüringer Waldbesitzerverbands; Baumschulpreislisten für Pflanzgut.
5. **Klimabedingte Zuwachskorrektur für Thüringen.**
   - Ersatz: Faktoren für Sachsen-Anhalt `zuwachskorrektur_klima_*` (Güte C).
   - Fundort: NW-FVA-Praxistest (Quelle `albert-2025-ertragstafeln-praxistest`) für weitere Länder; Forstliches Forschungs- und Kompetenzzentrum Gotha (BWI-Trakte Thüringen).
6. **Schadens- und Ausfallraten je Bestand und Jahr (Käfer, Sturm, Dürre).** Vorhanden sind Landessummen und Ereignisse, keine Eintrittswahrscheinlichkeit je Hektar und Bestandestyp.
   - Ersatz: `schadholz_*_2025_th` (Landessummen), `anteil_zufaellige_nutzung`, `schadholz_langfristig_nadelholz` (Schätzung 1 fm/ha·a), Buchdrucker-Schwellen für ein Phänologiemodell.
   - Fundort: Waldzustandsberichte Thüringen; Waldschutzmeldewesen des FFK Gotha; Risikomodelle der NW-FVA und der FVA; Schadholzeinschlag nach Eigentumsart in der TLS-Datenbank (Tabelle Holzeinschlag nach Einschlagsursachen) geteilt durch die Waldfläche.

## 2. Senkt die Qualität

7. **Grundsteuer: Hebesatz und Grundsteuerwert je ha Wald.** Nur die Messzahl 0,55 ‰ liegt vor.
   - Fundort: Hebesatzstatistik des Thüringer Landesamts für Statistik; Bewertungsgesetz Anlage 31 (Reinertrag Forst nach Baumartengruppe und Alter).
8. **Aktuelle Betreuungsentgelte ThüringenForst.** Die Staffel stammt von 2014.
   - Fundort: geltende Fassung der 5. Durchführungsverordnung zum ThürWaldG; Kostenbeitragsübersicht auf der ThüringenForst-Seite.
9. **Jagdpachtpreis Thüringen.**
   - Ersatz: Landeswald Mecklenburg-Vorpommern 25 €/ha·a (`jagdpacht_preis`, Güte C).
   - Fundort: Landesjagdverband Thüringen; Antworten auf Kleine Anfragen im Thüringer Landtag; Pachtverträge der Jagdgenossenschaften (Gemeindeblätter).
10. **Versicherungsprämien (Haftpflicht, Waldbrand, Sturm).** Keine Kennzahl.
    - Fundort: Tarifblätter des Versicherungsservice der Waldbesitzerverbände; Angebote der Versicherer für Waldbesitzer.
11. **Zertifizierungskosten (PEFC, FSC) für Kleinbesitzer.** Keine Kennzahl.
    - Fundort: Gebührenordnung PEFC Deutschland und der regionalen Arbeitsgruppe Thüringen.
12. **Beiträge zu Wasser- und Bodenverbänden (Gewässerunterhaltung).** Keine Kennzahl.
    - Fundort: Satzungen und Beitragsbescheide der Thüringer Gewässerunterhaltungsverbände (Beitrag je ha).
13. **Brennholz- und Selbstwerberpreis Thüringen.**
    - Ersatz: bayerische Schätzung `brennholz_hartholz_preis` (Güte C); Bundesindex Brennholz Buche.
    - Fundort: Brennholzpreislisten der Thüringer Forstämter.
14. **Umtriebszeiten Fichte, Eiche, Douglasie für Thüringen.**
    - Ersatz: bayerische Modellannahmen `umtriebszeit_*` (Güte C); für Buche gibt es einen Thüringer Wert.
    - Fundort: Forsteinrichtungsrichtlinie ThüringenForst; Zielstärken der DO Waldbau.
15. **Ökopunkt- und CO2-Zertifikatspreis.**
    - Ersatz: hessischer Ökopunktpreis (Güte C); UBA-Klimakosten als Maßstab, kein Marktpreis.
    - Fundort: Thüringer Ökokontoverordnung und Flächenagentur Thüringen; Marktberichte zum Wald-Klimastandard.
16. **Wildschaden in Euro.** Verbiss- und Schälprozente liegen vor, eine Bewertung in Euro je ha nicht.
    - Fundort: Bewertungsverfahren für Wildschäden im Wald (Landesforsten, Sachverständigenrichtlinien); Wildschadensausgleichskassen.
17. **Pflanzenzahlen der DO Waldbau Anlage 8 am Original.** Die frei erreichbare Fassung der Dienstordnung enthält Anlage 8 nicht; die Werte stammen aus der Fassung 2017 und bleiben bei Güte B.
    - Fundort: aktuelle DO Waldbau mit Anlagen bei ThüringenForst.

## 3. Später

18. Gleichgewichtswerte für Fichten-Tannen-Plenterwald in Thüringen (bisher nur Buche, Hainich).
19. Ausfallrate der Esche durch das Eschentriebsterben (bisher nur der Anteil geschädigter Eschen 2014).
20. Holzdiebstahl in Thüringen (bisher nur Verbandsschätzung bundesweit und Landesforst Mecklenburg-Vorpommern).
21. Eintrittswahrscheinlichkeit von Schneebruch nach Höhenlage und Bestandeshöhe (bisher Schwellen und Einzelereignisse).
22. Flächenscharfe Wuchsgebiete und Standortseinheiten als Geodaten für mehrere Bestände.
