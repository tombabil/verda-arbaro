---
titel: Wuchsdaten für Bergahorn und Weißtanne – Höhe, BHD und Krone nach Alter
thema: waldbau
status: umstritten
stand: 2026-12-26
geltung: Deutschland und Thüringen mit Nachbarländern (BWI 2022); Kronenfunktionen Europa; Kronenansatz Kroatien und Nordwestdeutschland
quellen: [thuenen-2026-bwi-rohdaten-api, bmel-2021-aufnahmeanweisung-bwi2022, jucker-2022-tallo-datenbank, bozic-2008-kronen-tanne-kroatien, hansen-nagel-2014-treegross, claessens-1999-edellaubholz-wallonie, pinto-2008-tanne-oberhoehe-vogesen, sharma-2017-kronenansatz-fichte-buche, lasch-born-2019-4c-modellbeschreibung, albert-2024-ertragstafeln-datensatz, pretzsch-2015-kronengroesse-stadt-wald, hemery-2005-kronendurchmesser-laubbaeume, hasenauer-monserud-1996-kronenverhaeltnis-oesterreich]
---

# Wuchsdaten für Bergahorn und Weißtanne

Ergänzt `wachstumsmodelle-ertragstafeln` (Abschnitt „Andere Baumarten“) und `einzelbaummodelle-ueberblick` um Altersgänge und Kronenmaße für zwei Baumarten, für die es keine freie Ertragstafel gibt.

## Kurzfassung

Für Bergahorn und Weißtanne wurde keine frei lizenzierte Ertragstafel gefunden. Die NW-FVA-Tafeln decken nur fünf Hauptbaumarten ab [albert-2024-ertragstafeln-datensatz]. Höhen- und BHD-Verläufe nach Alter lassen sich aber aus den offenen Rohdaten der BWI 2022 (CC BY-SA 4.0) selbst ableiten [thuenen-2026-bwi-rohdaten-api]. Dafür stehen rund 13.000 Tannen und 10.500 Bergahorne mit Alter zur Verfügung, davon 6.000 bzw. 5.700 mit gemessener Höhe. Kronenradius-BHD-Funktionen wurden aus der Tallo-Datenbank (CC BY 4.0) angepasst [jucker-2022-tallo-datenbank]. Für den Bergahorn ist eine Teilstichprobe aus dem Hainich dabei. Eine frei lizenzierte Kronenansatzfunktion fehlt für beide Arten. Es gibt gemessene Kronenanteile der Tanne aus Kroatien (50–60 % der Baumlänge) [bozic-2008-kronen-tanne-kroatien, S. 147]. Dazu kommen die Funktionen in TreeGrOSS, die nur beschrieben werden dürfen [hansen-nagel-2014-treegross, Tab. 37, Tab. 44]. Der Kronenanteil bleibt deshalb eine begründete Spielannahme.

## Grundlagen

### Ertragstafeln und ihre Lizenzlage

- Für die Weißtanne enthält die Wissensbasis keine frei lesbare Tafel. Die klassische Sammlung von Schober ist ein Verlagswerk und steht bereits auf der Beschaffungsliste. Eine Tanne-Tafel von Hausser (1956) ließ sich in der DNB nicht nachweisen, ihre Lizenz ist daher nicht geprüft.
- Für den Bergahorn steht der Bonitätsfächer von Nagel (1985, Dissertation Göttingen) in der TreeGrOSS-Dokumentation [hansen-nagel-2014-treegross, Tab. 37, S. 206]. Die Dokumentation steht unter CC BY-ND, deshalb gibt die Wissensbasis die Funktion nicht wieder. Sie nennt nur nachgerechnete Einzelwerte, zum Beispiel 20,8 m im Alter 50 bei Bonität H100 = 28 m.
- Die Tanne ist in TreeGrOSS nur teilweise parametrisiert und rechnet sonst wie die Fichte; eigene Funktionen gibt es nur für Kronenbreite und Kronenansatz [hansen-nagel-2014-treegross, Tab. 44, S. 213].

### Eigene Auswertung der BWI 2022 (Höhe und BHD nach Alter)

- **Daten.** Probebäume der Baumarten 30 (Weißtanne) und 140 (Bergahorn) aus der Web-API, Inventur 2022, nur lebende Bäume mit Alter [thuenen-2026-bwi-rohdaten-api]. Tanne bundesweit: 12.980 Bäume, davon 82 % in Baden-Württemberg und 14 % in Bayern; in Thüringen sind es nur 22. Bergahorn: Thüringen mit Nachbarländern (BY, SN, ST, HE, NI) 3.454 Bäume, davon 426 in Thüringen; bundesweit 10.500.
- **Alter.** Das Baumalter wird bei der Erstaufnahme aus der Traktvorklärung übernommen, sonst durch Zählung an Stöcken oder Astquirlen bestimmt oder geschätzt. Bei Wiederholungsaufnahmen wird es fortgeschrieben [bmel-2021-aufnahmeanweisung-bwi2022, Abschn. 5.3.9, S. 60]. In ungleichaltrigen Tannenwäldern ist es deshalb unsicher.
- **Höhe.** Gemessen werden je Bestandesschicht gut sichtbare Probebäume aus dem mittleren bis oberen Durchmesserbereich [bmel-2021-aufnahmeanweisung-bwi2022, Abschn. 5.3.10, S. 60]. Die Höhenkurven beschreiben also eher die Bäume des Hauptbestandes als den Durchschnittsbaum.
- **Methode.** Die Bäume wurden in Altersklassen zu 10 Jahren eingeteilt. Je Klasse wurden das untere Quartil, der Median und das obere Quartil der Höhe bestimmt, für den BHD der Median und das obere Quartil. An die Klassenwerte im Alter 30–180 (Tanne) bzw. 30–170 (Bergahorn) wurde eine Chapman-Richards-Kurve angepasst, gewichtet mit der Baumzahl. Die Quartilskurven dienen als Bonitätsband (schwach, mittel, gut). Zusätzlich wurde eine Höhenkurve H(BHD) nach Petterson (Exponent 3) über alle Messbäume angepasst.
- **Güte.** Eine Chapman-Richards-Kurve durch alle Einzelbäume erklärt bei der Tanne 64 % und beim Bergahorn 56 % der Höhenstreuung (RMSE 5,6 bzw. 4,4 m). Die Petterson-Höhenkurve erklärt 85 bzw. 63 % (RMSE 3,7 bzw. 3,9 m) (eigene Auswertung).
- **Verzerrungen.** Bäume unter 7 cm BHD fehlen, deshalb sind die Klassen unter 30 Jahren zu hoch und zu dick, und die Kurven sind dort extrapoliert. Die Winkelzählprobe wählt starke Bäume häufiger aus. Stammzahlgewichtete BHD-Mediane liegen bei der Tanne um 15–40 % unter den ungewichteten.

### Eigene Auswertung der Tallo-Datenbank (Kronenradius aus BHD)

- **Daten.** 1.010 Tannen aus Karpaten, Trentino, Schweiz, Pyrenäen und Mitteleuropa sowie 668 Bergahorne aus Hainich, Karpaten, Trentino, Mittelfranken und England, jeweils BHD ab 5 cm und ohne als Ausreißer markierte Kronenradien [jucker-2022-tallo-datenbank].
- **Methode.** Potenzfunktion durch Kleinste Quadrate auf der ln-ln-Skala mit Rücktransformationskorrektur; daneben die lineare Form, die auch das Modell 4C verwendet [lasch-born-2019-4c-modellbeschreibung, Gl. 2.1].
- **Ergebnis Tanne.** Kronenradius = 0,395 · BHD^0,531. R² 0,51, RMSE 0,74 m, BHD 5–113 cm. Linear: 1,03 + 0,0413 · BHD. Die Höhe als zweite Größe verbessert die Anpassung kaum (R² 0,515).
- **Ergebnis Bergahorn.** Kronenradius = 0,458 · BHD^0,549. R² 0,37, RMSE 0,93 m, BHD 5–100 cm. Linear: 1,19 + 0,0560 · BHD. Die Teilstichprobe Hainich (210 Bäume, BHD 8–69 cm) ist steiler: 0,196 · BHD^0,815, R² auf der ln-Skala 0,68.
- Die einzelnen Datensätze weichen deutlich voneinander ab. Für eine 30-cm-Tanne liegt der Kronenradius je nach Datensatz zwischen 2,1 m (Karpaten) und 3,3 m (Sanasilva Schweiz) (eigene Auswertung).

### Gegenprobe mit artspezifischen Funktionen

- **Tanne, Kroatien.** Nach der linearen Funktion der Gesamtstichprobe hat eine Tanne mit 30 cm BHD einen Kronenradius von 2,33 m, mit 50 cm 3,00 m (eigene Rechnung) [bozic-2008-kronen-tanne-kroatien, Tab. 4, S. 143]. Die Tallo-Potenzfunktion liefert 2,40 bzw. 3,15 m. Auf besseren Bonitäten sind die Kronen bei gleichem BHD breiter [ebd.].
- **Tanne, TreeGrOSS.** Kronenradius 2,48 m bei 30 cm und 3,51 m bei 50 cm BHD (eigene Rechnung) [hansen-nagel-2014-treegross, Tab. 44, S. 213].
- **Bergahorn, TreeGrOSS.** Kronenradius 3,19 m bei 30 cm und 4,59 m bei 50 cm BHD (eigene Rechnung) [hansen-nagel-2014-treegross, Tab. 37, S. 206]. Die Tallo-Gesamtfunktion liefert 2,96 bzw. 3,92 m, die Hainich-Funktion 3,14 bzw. 4,77 m.
- **Bergahorn, Großbritannien.** Der Kronendurchmesser beträgt bei 30 cm BHD das 21,0-Fache, bei 60 cm das 19,8-Fache des Stammdurchmessers [hemery-2005-kronendurchmesser-laubbaeume, S. 288, Tab. 2]. Das sind Kronenradien von 3,15 und 5,94 m (eigene Rechnung), bei 30 cm fast gleich mit TreeGrOSS und der Hainich-Funktion, bei 60 cm deutlich über der Tallo-Gesamtfunktion (4,34 m).
- **Obergrenze bei freiem Stand.** Mit 25 cm BHD erreichen Bäume mit viel Platz (95-%-Quantil) einen Kronenradius von 3,6 m beim Bergahorn und 3,4 m bei der Tanne; zum Vergleich Buche 4,6 und Fichte 2,6 m [pretzsch-2015-kronengroesse-stadt-wald, S. 473, Tab. 2].
- **Höhe Bergahorn.** Der Bonitätsfächer nach Nagel (1985) ergibt für H100 = 28 m bis zum Alter 100 fast dieselbe Kurve wie der bundesweite BWI-Median (Abweichung höchstens 0,7 m, eigene Rechnung) [hansen-nagel-2014-treegross, Tab. 37]. Danach flacht die BWI-Kurve stärker ab.
- **Oberhöhen im Vergleich.** In Wallonien erreicht der Bergahorn im Alter 50 eine Oberhöhe von 20,6 m (Plateau) bis 23,9 m (Hangfuß) [claessens-1999-edellaubholz-wallonie, Tab. 4]. Das liegt zwischen dem BWI-Median (20,9 m) und dem oberen Quartil (23,6 m) für Thüringen mit Nachbarländern. Tannen in den Vogesen haben eine Oberhöhe von 17,9 bis 40,6 m im Alter 100, im Mittel 30,9 m [pinto-2008-tanne-oberhoehe-vogesen, Tab. 2]. Der BWI-Median im Alter 100 liegt bei 30,8 m (Spanne der Quartile 26,4–34,1 m).

### Kronenansatz und Kronenlänge

- **Tanne, Kroatien.** Messwerte aus dinarischen Plenterwäldern: Die Krone nimmt 50 % (schwache Bäume) bis 60 % (starke Bäume) der Baumlänge ein [bozic-2008-kronen-tanne-kroatien, S. 147]. Nach den Michailoff-Funktionen liegt der Kronenansatz bei 30 cm BHD in 9,3 m Höhe (Baumhöhe 20,7 m), bei 50 cm BHD in 11,7 m Höhe (27,6 m) (eigene Rechnung) [ebd., Tab. 5, S. 146]. Diese Funktion erklärt nur 29 % der Streuung.
- **Tanne, TreeGrOSS.** In Nordwestdeutschland ergibt die Funktion einen Kronenanteil von 0,42–0,44 für Bäume mit 30–50 cm BHD (eigene Rechnung mit der BWI-Höhenkurve) [hansen-nagel-2014-treegross, Tab. 44].
- **Bergahorn, TreeGrOSS.** Die Funktion nach Döbbeler u. a. 2002 ergibt einen Kronenanteil von 0,41–0,47 für Bäume mit 30–50 cm BHD (eigene Rechnung, H100 27 m) [hansen-nagel-2014-treegross, Tab. 37]. Eine weitere artspezifische Funktion für Bestandesbäume wurde nicht gefunden.
- **Tanne, Österreich.** Ein Modell aus der Waldinventur (1.814 Tannen) sagt das Kronenverhältnis aus Baumgröße, Konkurrenz und Standort voraus, erklärt bei der Tanne aber nur 27 % der Streuung und überschätzt es an neuen Daten um 0,06 [hasenauer-monserud-1996-kronenverhaeltnis-oesterreich, S. 55, Tab. 5; S. 58, Tab. 6]. Den Bergahorn enthält es nur in einer Sammelgruppe übriger Laubbäume. Die Beiwerte sind geschützt und hier nicht übernommen.
- **Frei lizenzierter Ersatz.** Kronenansatzmodelle unter CC BY gibt es nur für Fichte und Buche [sharma-2017-kronenansatz-fichte-buche, Tab. 2]. Für eine 30-cm-Tanne ergibt das Fichtenmodell einen Kronenanteil von etwa 0,6. Für einen Bergahorn ergibt das Buchenmodell etwa 0,69 (eigene Rechnung, Grundfläche stärkerer Bäume 15 m²/ha).

## Zahlen

Alle Zahlen stehen in `wissen/zahlen/wuchsdaten-bergahorn-weisstanne.json` (28 Kennzahlen, Präfix `wbt-`).

- Höhen-Alters-Kurven `wbt-{ta|bah}-hoehe-alter-{25|50|75}` und BHD-Alters-Kurven `wbt-{ta|bah}-bhd-alter-{50|75}`. Feld `koeffizienten` (A, k, c), Feld `reihe` in Zehnjahresschritten von 20 bis 150 Jahren, Wert im Alter 100.
- Höhenkurven `wbt-{ta|bah}-hoehenkurve-petterson`.
- Kronenradius `wbt-{ta|bah}-kronenradius-potenz`, `-linear` und `wbt-bah-kronenradius-potenz-hainich`.
- Einzelwerte aus Božić u. a. und aus TreeGrOSS (eigene Rechnung, Funktionen nicht übernommen).
- Spielannahmen `wbt-{ta|bah}-kronenanteil-vorschlag`.

**Weißtanne, Deutschland (BWI 2022, Median mit Quartilen, eigene Auswertung):**

| Alter | Höhe m (Q25–Q75) | BHD m. cm (Q75) | Kronenradius m (Tallo) | Kronenbreite m | Kronenansatz m (Annahme 0,45 · H) |
|---|---|---|---|---|---|
| 20 | 7,3 (5,1–9,7) | 10,1 (14,3) | 1,4 | 2,7 | 3,3 |
| 30 | 11,8 (8,5–14,9) | 16,3 (21,7) | 1,7 | 3,5 | 5,3 |
| 40 | 16,1 (11,9–19,5) | 22,3 (28,7) | 2,0 | 4,1 | 7,2 |
| 50 | 19,8 (15,2–23,4) | 27,9 (35,0) | 2,3 | 4,6 | 8,9 |
| 60 | 23,0 (18,1–26,6) | 33,1 (40,8) | 2,5 | 5,1 | 10,3 |
| 80 | 27,7 (23,0–31,2) | 42,2 (50,6) | 2,9 | 5,8 | 12,5 |
| 100 | 30,8 (26,4–34,1) | 49,6 (58,3) | 3,1 | 6,3 | 13,9 |
| 120 | 32,6 (28,8–35,8) | 55,6 (64,5) | 3,3 | 6,7 | 14,7 |
| 150 | 34,2 (31,0–37,2) | 62,2 (71,3) | 3,5 | 7,1 | 15,4 |

**Bergahorn, Thüringen und Nachbarländer (BWI 2022, eigene Auswertung):**

| Alter | Höhe m (Q25–Q75) | BHD m. cm (Q75) | Kronenradius m (Tallo) | Kronenbreite m | Kronenansatz m (Annahme 0,55 · H) |
|---|---|---|---|---|---|
| 20 | 12,1 (10,1–14,2) | 10,9 (14,6) | 1,7 | 3,4 | 6,7 |
| 30 | 15,8 (13,4–18,2) | 16,3 (20,8) | 2,1 | 4,2 | 8,7 |
| 40 | 18,7 (16,0–21,3) | 21,4 (26,5) | 2,5 | 4,9 | 10,3 |
| 50 | 20,9 (18,0–23,6) | 25,9 (31,5) | 2,7 | 5,5 | 11,5 |
| 60 | 22,5 (19,5–25,4) | 29,9 (36,1) | 3,0 | 5,9 | 12,4 |
| 80 | 24,6 (21,5–27,8) | 36,6 (43,8) | 3,3 | 6,6 | 13,5 |
| 100 | 25,9 (22,6–29,3) | 41,7 (50,1) | 3,5 | 7,1 | 14,2 |
| 120 | 26,6 (23,3–30,2) | 45,5 (55,1) | 3,7 | 7,4 | 14,6 |
| 150 | 27,1 (23,8–30,9) | 49,6 (60,9) | 3,9 | 7,8 | 14,9 |

In beiden Tabellen sind die Zeilen für das Alter 20 extrapoliert. Der Kronenradius ist aus dem BHD-Median berechnet.

## Streitpunkte

- **Kronenanteil der Tanne.** In den kroatischen Plenterwäldern ist die Krone mit 50–60 % der Baumlänge länger [bozic-2008-kronen-tanne-kroatien, S. 147] als nach der TreeGrOSS-Funktion für Nordwestdeutschland (0,42–0,44) [hansen-nagel-2014-treegross, Tab. 44]. Ein Teil des Unterschieds dürfte von der Bestandesstruktur kommen (ungleichaltrig gegen gleichaltrig). Belegt ist das nicht.
- **Kronenanteil des Bergahorns.** Die artspezifische TreeGrOSS-Funktion (0,41–0,47) und das frei lizenzierte Buchenmodell (etwa 0,69) liegen weit auseinander. Eine dritte Messreihe fehlt. Die Datensätze von Evans u. a. (Wytham Woods, CC0) und Hein und Spiecker (freistehende Bäume) wären geeignet, ließen sich aber nicht abrufen (siehe offene Fragen).
- **Kronenbreite.** Die Datensätze streuen stark: Der Hainich-Bergahorn hat bei 50 cm BHD fast 1 m mehr Kronenradius als die Gesamtfunktion. Die Werte hängen also von Standort und Konkurrenz ab, nicht nur von der Art.
- **Altersangaben der BWI.** Sie stammen überwiegend aus der Forsteinrichtung [bmel-2021-aufnahmeanweisung-bwi2022, Abschn. 5.3.9]. In plenterartigen Tannenbeständen kann das Alter einzelner Bäume stark vom Bestandesalter abweichen. Die Höhen-Alters-Kurven der Tanne sind deshalb weniger verlässlich als die Höhenkurve H(BHD).

## Bedeutung für Waldbesitzer

Bergahorn wächst in der Jugend schneller als die Tanne, erreicht aber früher seine Endhöhe. Im Alter 40 ist ein mittlerer Bergahorn in Thüringen und den Nachbarländern etwa 19 m hoch und eine mittlere Tanne 16 m. Im Alter 100 sind es 26 m gegen 31 m. Die Zahlen sind Mittelwerte der Inventur, keine Ertragstafel. Für eine Wertholzplanung braucht man die örtliche Bonität.

## Bedeutung für die Simulation

- **Höhe nach Alter.** Für die Artvorlagen die Kurven `wbt-ta-hoehe-alter-50` und `wbt-bah-hoehe-alter-50` verwenden: H = 1,3 + A·(1 − exp(−k·Alter))^c. Die Bonität verschiebt man zwischen den Quartilskurven `-25` und `-75`, linear interpoliert nach dem Rang des Standorts.
- **BHD nach Alter.** `wbt-{ta|bah}-bhd-alter-50` für einen typischen Baum des Hauptbestandes verwenden, `-75` für Vorwüchse. Im Kern wächst der BHD über die Zuwachsgleichung; die Alterskurven dienen nur zum Erzeugen von Startbeständen und Artvorlagen.
- **Höhe aus BHD.** Wo der Kern keine eigene Höhenkurve für Tanne oder ALH hat, kann `wbt-{ta|bah}-hoehenkurve-petterson` als Ersatz dienen (dieselbe Formfamilie wie die Kernkurven, aber ohne Bonität und Grundfläche).
- **Kronenradius aus BHD.** Vorschlag: lineare Form wie bei 4C, mit Tallo-Werten. Tanne: r = min(0,0413 · BHD + 1,03; 6,5 m). Bergahorn: r = min(0,0560 · BHD + 1,19; 9,7 m). Die Obergrenzen sind die größten Radien im Datensatz. Für Thüringer Laubmischwälder kann die Hainich-Funktion (0,196 · BHD^0,815) als Szenario gelten. Konkurrenz lässt sich vorläufig nur über Spielfaktoren abbilden.
- **Kronenansatz.** Spielannahme (`schaetzung`): Kronenanteil der Tanne 0,55 (Spanne 0,42–0,60), des Bergahorns 0,45 (0,40–0,55). Kronenansatz = (1 − Kronenanteil) · H, und er darf nicht sinken, wie in TreeGrOSS [hansen-nagel-2014-treegross, S. 142]. Bei Freistellung den Kronenanteil zur Obergrenze, unter Schirm zur Untergrenze verschieben.
- **Darstellung.** Die Kronenbreite im Alter 100 beträgt bei der Tanne rund 6,3 m, beim Bergahorn rund 7,1 m. Die Tanne hat damit bei größerer Höhe die schmalere Krone. Nach einer bei Božić u. a. zitierten Beschreibung ist die Tannenkrone in der Jugend kegelförmig, im Alter walzenförmig mit abgeflachter Spitze [bozic-2008-kronen-tanne-kroatien, S. 134]; für die Artvorlage taugt das als Formhinweis.

## Lizenzlage je Quelle

| Quelle | Lizenz | Verwendung hier |
|---|---|---|
| BWI-Rohdaten (Web-API) | CC BY-SA 4.0 [thuenen-2026-bwi-rohdaten-api] | eigene Kurven übernommen |
| Tallo-Datenbank | CC BY 4.0 [jucker-2022-tallo-datenbank] | eigene Funktionen übernommen |
| Božić u. a. 2008 | keine Angabe [bozic-2008-kronen-tanne-kroatien] | nur Einzelwerte und eigene Rechnungen |
| TreeGrOSS-Dokumentation | CC BY-ND 4.0 [hansen-nagel-2014-treegross] | nur Form beschrieben, nachgerechnete Einzelwerte |
| Sharma u. a. 2017 (Fichte, Buche) | CC BY [sharma-2017-kronenansatz-fichte-buche] | Ersatzmodell, Vergleich |
| Pretzsch u. a. 2015 (Stadt und Wald) | CC BY-NC-ND [pretzsch-2015-kronengroesse-stadt-wald] | nur Einzelwerte, keine Beiwerte |
| Hemery u. a. 2005; Hasenauer und Monserud 1996 | geschützt [hemery-2005-kronendurchmesser-laubbaeume; hasenauer-monserud-1996-kronenverhaeltnis-oesterreich] | nur Einzelwerte und Beschreibung |

## Offene Fragen

- Eine frei lizenzierte Kronenansatzfunktion für Bergahorn und Weißtanne fehlt. Kandidaten: der Dryad-Datensatz von Evans u. a. 2015 (CC0, Bergahorn mit Kronenlänge) und Hein und Spiecker 2008 (freistehende Esche und Bergahorn). Beide stehen auf der Wunschliste. Das österreichische Modell [hasenauer-monserud-1996-kronenverhaeltnis-oesterreich] füllt die Lücke nicht: geschützt und ohne eigene Gleichung für den Bergahorn.
- Kronenradien für die Tanne aus Deutschland fehlen. Tallo enthält keine deutschen Tannen; Exploratorien-Daten aus dem Schwarzwald wären zu prüfen.
- Altersgänge für Thüringer Tannen lassen sich aus der BWI nicht ableiten (22 Probebäume). Offen ist, ob die bundesweiten Kurven für Thüringer Lagen (Frankenwald, Thüringer Wald) zu hoch oder zu niedrig liegen.
- Gilt die Bonitätsstreuung der Quartilskurven auch für einzelne Standorte? Und wie stark verschiebt sich die BWI-Mediankurve, wenn man nach Standort trennt? Der Wuchsbezirk ist in den Plotdaten vorhanden, wurde aber noch nicht ausgewertet.
- Klimaabhängigkeit: Es fehlen Zuwachsfaktoren für Tanne und Bergahorn wie die der NW-FVA für die Hauptbaumarten.
