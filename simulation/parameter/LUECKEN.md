# Lücken im Parametersatz Thüringen

Stand 2026-12-19 (Fortschreibung). Die Liste nennt, was im Parametersatz fehlt oder nur als Ersatz vorliegt. Sie ist nach Dringlichkeit geordnet. Zu jeder Lücke stehen der beste vorhandene Ersatz, die Bedeutung für den Simulationskern und der Weg zur Schließung.

Wege zur Schließung:

- **öffentlich**: mit frei zugänglichen Quellen voraussichtlich schließbar.
- **Anfrage**: voraussichtlich nur durch eine Anfrage bei Dritten (Behörde, Verband, Forschungsanstalt). Die Anfragen sind hier nur benannt und zur Wiedervorlage vorgemerkt, nicht gestellt.

## 0. Was der Kern mit dem Satz jetzt rechnen kann

- Einen gleichaltrigen Reinbestand aus Fichte, Buche, Eiche, Kiefer oder Douglasie Jahr für Jahr nach Ertragstafel fortschreiben (Höhe, Durchmesser, Stammzahl, Vorrat, Zuwachs, ausscheidender Bestand), mit Klimafaktor, Bestockungsgrad, Zielstärke und Tafelhöchstalter.
- Erlöse über Sortimentspreise (Ersatz Sachsen-Anhalt) und den Thüringer Mittelerlös kalibrieren und mit dem Preisindex zwischen Jahren fortschreiben; Erntekosten für Normalfall (Ersatz), Seilkran und Gebirgsharvester (Thüringen).
- Laufende Kosten eines Kleinprivatwalds vollständig: Grundsteuer A je Wuchsgebiet, Betreuung, Verbands- und FBG-Beitrag, Berufsgenossenschaft, Versicherungen, Zertifizierung; Gewässerunterhaltung 0.
- Risiken: Schadholz je ha und Jahr nach Ursache (nur Kalamitätsphase), Hintergrundsterblichkeit nach Alter (Weibull), relatives Sturmrisiko der Fichte, Waldbrand, Pflanzenausfall.

Nicht rechnen kann der Kern: Misch- und Dauerwald, Tanne, Lärche, Edellaubholz und Birke mit Altersgang, Thüringer Sortimentspreise, Befallsrisiko einzelner Fichtenbestände, Schadholz in ruhigen Jahren aus Thüringer Daten.

## 1. Blockiert den Simulationskern

1. **Wachstumsgang je Alter (Höhe, Vorrat, laufender Zuwachs).** *Teilweise geschlossen.* Block 2a enthält die Altersreihen der NW-FVA-Ertragstafeln 2024 (24 Tafeln, je 14 Größen, Güte B) für gleichaltrige Reinbestände der fünf Hauptbaumarten. Offen bleiben die neuen Lücken 23 bis 25 (Misch- und Dauerwald, weitere Baumarten, Übertragbarkeit).
2. **Thüringer Holzpreise nach Sortiment.** *Offen.* Frei gibt es nur 2013 (Staatswald) und Verbandsspannen für das II. Quartal 2022.
   - Ersatz: `holzpreis_*` aus Sachsen-Anhalt (Mittel 2022–2024, Güte C), skaliert auf den Thüringer Mittelerlös `holzerloes_mittel_staatswald_th` (64,14 €/Fm 2024, Güte A); Thüringer Spannen 2022 als Alternativen; Submissionserlös Eiche 2025 (A) nur für Wertholz.
   - Bedeutung: bestimmt die Erlösseite jedes Eingriffs; ohne Thüringer Preise trägt der Kern ein Länder- und ein Sortimentsmischungsrisiko.
   - Weg: Anfrage (ThüringenForst, Holzverkauf; Waldbesitzerverband). Öffentlich nur Teilstücke (Testbetriebsnetz Forst, Länderauswertung; künftige Verbandshefte).
3. **Erntekosten nach Verfahren für Thüringen.** *Teilweise geschlossen.* Seilkran (`erntekosten_seilkran`, 45,87 €/Efm) und Gebirgsharvester (`erntekosten_gebirgsharvester`, 20,95–30,12 €/Efm) stammen aus Thüringer Vergaben (B). Für den Normalfall siehe neue Lücke 26.
4. **Kulturkosten (Pflanzung, Zaun, Pflege) als Ist-Kosten in Thüringen.** *Teilweise geschlossen.* Kulturpflege durch Unternehmer (`kulturpflege_unternehmer_th`, 762–940 €/ha·a, B) und Saatgutpreise (A) liegen vor. Pflanzung und Zaun siehe neue Lücke 27.
5. **Klimabedingte Zuwachskorrektur für Thüringen.** *Teilweise geschlossen.* Eigene Herleitung je Baumart (`zuwachskorrektur_klima_*`, Güte C) aus den Faktoren der Nachbarländer und dem Thüringer BWI-Verhältnis; Der Widerspruch bei Eiche ist eingeordnet: Eine eigene Auswertung der BWI-Einzelbäume stützt 1,0 (gegen Tafel: Grundfläche 1,10; 0,94–1,26, Volumen 0,95; 0,75–1,14), nicht 0,68; die Untergrenze steht auf 0,77. Für Kiefer ist der Abschlag gemildert (0,88 statt 0,80; Volumen gegen Tafel 1,11; 0,98–1,18). Offen: In den Nachbarländern liegt die Auswertung meist höher als die Faktoren der NW-FVA; ein veröffentlichter Thüringer Wert fehlt.
   - Bedeutung: wirkt multiplikativ auf jeden Zuwachs; der Kern sollte die Spanne als Szenario nutzen.
   - Weg: Anfrage (Forstliches Forschungs- und Kompetenzzentrum Gotha, Auswertung der Thüringer BWI-Trakte gegen die Tafel). Öffentlich nur, falls die NW-FVA den Praxistest auf Thüringen ausdehnt.
6. **Schadens- und Ausfallraten je Bestand und Jahr (Käfer, Sturm, Dürre).** *Weitgehend geschlossen, Güte C.* Thüringer Schadholz je ha Holzboden und je ha Baumart nach Ursache (2020–2025), Großschadenshäufigkeit, Waldbrandraten, Weibull-Überleben je Baumart, Sturm-Logit Fichte, Absterberaten (Sachsen-Anhalt), Pflanzenausfall. Einschränkung: Die Thüringer Raten bilden nur die Kalamitätsphase ab; siehe neue Lücken 28 und 29.

## 2. Senkt die Qualität

7. **Grundsteuer.** *Geschlossen.* Bundesmodell mit Bewertungsfaktoren je Wuchsgebiet (B), Kapitalisierungsfaktor (B), Hebesatz 2025 landesweit 344 % und in kleinen Gemeinden 309 % (A), Beispielrechnungen je ha (C, eigene Rechnung). Rest: Hebesatz der einzelnen Gemeinde (öffentlich, Landesstatistik).
8. **Aktuelle Betreuungsentgelte ThüringenForst.** *Geschlossen.* Die Staffel 2014 gilt laut Lesefassung der 5. DVO auch 2026. Rest: amtliche Gesamtausgabe gegenlesen (öffentlich).
9. **Jagdpachtpreis Thüringen.** *Teilweise geschlossen.* Thüringer Untergrenzen (A): Mindestentgelt Pirschbezirk 6 €/ha·a, Maijagd 100 €, Mindestgebot einer Stadt 10 €/ha·a. `jagdpacht_preis` behält den Ersatz 25 €/ha·a (Mecklenburg-Vorpommern) mit Spanne 6–25 (C). Was bei den Eigentümern ankommt, ist seit dem 24.12.2026 belegt: `jagdgenossenschaft_reinertrag_th`, 3,70 €/ha·a (1,04–7,78, B). Siehe neue Lücke 30.
10. **Versicherungsprämien.** *Geschlossen.* Gruppentarif einer Thüringer FBG für Haftpflicht und Waldbrand (A), Sammelversicherung der Waldbesitzerverbände für Sturm, Umweltschaden und Waldbrand-Summe (B). Rest: Einzelverträge, Waldbrand-Summenstaffel nach Baumart und Alter (öffentlich nur teilweise).
11. **Zertifizierungskosten.** *Geschlossen.* PEFC nach Gebührenordnung 2026 (B), FSC-Gruppe nur geschätzt (C). Rest: FSC-Gruppenentgelte in Thüringen (Anfrage bei Gruppenleitern).
12. **Beiträge zur Gewässerunterhaltung.** *Geschlossen.* 0 €/ha·a, aus dem Thüringer Wassergesetz abgeleitet (B). Rest: sonstige Wasser- und Bodenverbände (öffentlich, Satzungen).
13. **Brennholz- und Selbstwerberpreis Thüringen.** *Teilweise geschlossen.* Preise am Lagerplatz zweier Forstämter (Buche 55, Fichte 40 €/rm, B) und Ersparnis bei Selbstwerbung. Offen: Flächenlose und Selbstwerberpreise im Bestand (öffentlich, Forstamtsseiten; sonst Anfrage).
14. **Umtriebszeiten Fichte, Eiche, Douglasie für Thüringen.** *Offen.* Ersatz: bayerische Modellannahmen (C); Tafelhöchstalter und Zielstärken der NW-FVA als Plausibilitätsrahmen. Weg: Forsteinrichtungsrichtlinie ThüringenForst (Anfrage).
15. **Ökopunkt- und CO2-Zertifikatspreis.** *Offen.* Ersatz unverändert (hessischer Ökopunktpreis, C).
16. **Wildschaden in Euro.** *Offen.*
17. **Pflanzenzahlen der DO Waldbau Anlage 8 am Original.** *Offen.* Werte aus der Fassung 2017, Güte B. Weg: Anfrage (ThüringenForst, aktuelle DO mit Anlagen).

## 3. Später

18. Gleichgewichtswerte für Fichten-Tannen-Plenterwald in Thüringen (bisher nur Buche, Hainich). *Offen.*
19. Ausfallrate der Esche. *Geschlossen, Güte C:* jährliche Zusammenbruchrate 4,3 % auf Intensivflächen (eigene Umrechnung).
20. Holzdiebstahl in Thüringen. *Offen.*
21. Eintrittswahrscheinlichkeit von Schneebruch nach Höhenlage und Bestandeshöhe. *Teilweise:* Thüringer Schnee- und Eisbruchholz je ha Holzboden, Mittel 2024–2025 (C); nach Höhenlage und Höhe weiter offen.
22. Flächenscharfe Wuchsgebiete und Standortseinheiten als Geodaten für mehrere Bestände. *Offen.*

## 4. Neue Lücken aus der Fortschreibung

23. **Wachstumsmodell für ungleichaltrige Bestände und Dauerwald.** Ein frei nutzbares Einzelbaummodell ohne GPL-Bindung fehlt. Die Simulatoren der NW-FVA stehen unter GPL, ihre Modellgleichungen sind nur unter CC BY-ND dokumentiert und dürfen nicht bearbeitet übernommen werden.
    - Ersatz: Gleichgewichtswerte und Zuwächse aus `wissen/zahlen/plenterwald-dauerwald.json` (Buchenplenterwald Thüringen); Tafeln dafür nicht verwenden.
    - Bedeutung: blockiert Dauerwald- und Mischbestandsszenarien, also den Kern des Rewilding-Ansatzes.
    - Weg: öffentlich teilweise (eigenes Modell aus veröffentlichten Modellformen und Parametern, die keine bearbeitete Übernahme sind); eine Lizenzfreigabe der Gleichungen nur per Anfrage (NW-FVA).
24. **Ertragstafeln für Tanne, Lärche, Edellaubholz und Birke.** Keine frei lizenzierte neuere Tafel gefunden; ältere Tafelsammlungen sind Verlagswerke.
    - Ersatz: konstanter laufender Zuwachs aus Inventurwerten (Tanne Bund, Lärche und sonstiges Laubholz Hessen), ohne Altersgang.
    - Bedeutung: Mischbaumarten des Waldumbaus lassen sich nur grob mitführen.
    - Weg: Anfrage (Freigabe älterer Tafeln beim Rechteinhaber; Thüringer BWI-Zuwächse dieser Arten beim FFK Gotha). Öffentlich: Thünen-Ergebnisdatenbank erneut versuchen.
25. **Übertragbarkeit der NW-FVA-Tafeln auf Thüringen.** Die Tafeln beruhen auf nordwestdeutschen Versuchsflächen; welche Tafeln ThüringenForst in Forsteinrichtung und Waldbewertung nutzt, ist nicht belegt.
    - Ersatz: Kalibrierung auf den Thüringer BWI-Zuwachs (`zuwachs_laufend_*_th`).
    - Bedeutung: Niveau aller Zuwächse und Vorräte.
    - Weg: Anfrage (FFK Gotha); öffentlich teilweise über die BWI-Ergebnisdatenbank nach Altersklasse.
26. **Erntekosten im Normalfall** (Harvester auf befahrbaren Flächen, motormanuell mit Seilschlepper, Pferd).
    - Ersatz: FVA-Bewertungsmatrix (B), Thüringer Staatswaldmittel zur Kalibrierung, Pferderückung aus der Fachpresse (B).
    - Bedeutung: häufigstes Verfahren im Kleinprivatwald; bestimmt den Deckungsbeitrag der meisten Eingriffe.
    - Weg: öffentlich teilweise (künftige europaweite Vergaben von ThüringenForst mit Mengen); Unternehmerpreise im Privatwald nur per Anfrage (FBG, Waldbesitzerverband).
27. **Pflanzung und Zaun als Ist-Kosten.** Pflanzungsvergaben nennen keine Mengen.
    - Ersatz: Förderpauschalen der Thüringer Richtlinie 2025 (A, keine gemessenen Kosten), bayerische Modellkosten (C), Pflanzenausfall aus dem Versuch Oldisleben.
    - Bedeutung: Kosten jeder Wiederbewaldung nach Schaden.
    - Weg: Anfrage (ThüringenForst, Zuschlagswerte mit Mengen; Forstbaumschule Breitenworbis, Preisliste); öffentlich teilweise (Preislisten privater Baumschulen).
28. **Befallsrisiko der Fichte nach Alter, Höhenlage und Trockenheit.**
    - Ersatz: Buchdrucker-Phänologie (Gradtagsummen), Thüringer Käferholz je ha Fichte (Kalamitätsphase), Sturm-Logit als relatives Risiko.
    - Bedeutung: entscheidet, welcher Fichtenbestand im Kern ausfällt; ohne Modell trifft der Ausfall alle Fichten gleich.
    - Weg: öffentlich voraussichtlich (veröffentlichte Befallsmodelle; Waldzustandsberichte, sobald lesbar).
29. **Schadholz nach Ursache vor 2020.**
    - Ersatz: Thüringer Raten 2020–2025 (C), Absterberaten Sachsen-Anhalt für Normaljahre.
    - Bedeutung: Ohne ruhige Jahre überschätzt der Kern die Schäden außerhalb von Kalamitäten.
    - Weg: öffentlich (Bundesstatistik Holzeinschlag nach Ursachen, Abfrage mit kostenloser Registrierung).
30. **Erzielte Jagdpachtpreise in Thüringen.**
    - Ersatz: Thüringer Untergrenzen (A) und Ersatzwert Mecklenburg-Vorpommern (C), zusammen als Spanne 6–25 €/ha·a.
    - Bedeutung: Einnahme je ha, im Kleinprivatwald über die Jagdgenossenschaft; mäßiger Einfluss auf das Ergebnis.
    - Weg: Anfrage (untere Jagdbehörden, Landesjagdverband, Jagdgenossenschaften); öffentlich unwahrscheinlich.
