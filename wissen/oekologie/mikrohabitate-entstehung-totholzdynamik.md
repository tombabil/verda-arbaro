---
titel: Entstehung von Baummikrohabitaten und Dynamik stehenden und liegenden Totholzes
thema: oekologie
status: belegt
stand: 2026-12-26
geltung: Mitteleuropa und Frankreich (Mikrohabitate); Niedersachsen, Solling und Schweiz (Totholzdynamik); Bezug zum Simulationskern
quellen: [paillet-2019-mikrohabitate-durchmesser-lebensstatus, grossmann-2018-mikrohabitate-bergmischwald-schwarzwald, spinu-2024-mikrohabitate-zeitliche-entwicklung, vuidot-2011-mikrohabitate-baummerkmale-bewirtschaftung, meyer-2009-managementmodul-totholz, hararuk-2020-totholzzersetzung-schweiz, mueller-using-bartsch-2009-totholzabbau-buche-solling, herrmann-2015-totholzabbau-buche-fichte-kiefer, kahl-2017-zersetzungsraten-13-baumarten, buetler-2020-taschenfuehrer-baummikrohabitate, kraus-2022-trems-datensatz, vandekerkhove-2009-totholzanreicherung-reservate, endres-foerster-2015-dauerbeobachtung-nwr-bayern, albrich-2021-rueckkehr-altwald-rothwald, guenther-hellmann-1995-buntspechthoehlen-harz, guenther-hellmann-2005-buntspechthoehlen-harz-20-jahre, spinu-2023-mikrohabitate-bialowieza-reservate, courbaud-2017-mikrohabitat-bildungswahrscheinlichkeit]
---

# Entstehung von Baummikrohabitaten und Dynamik stehenden und liegenden Totholzes

Ergänzt den Eintrag „Habitatbäume und Mikrohabitate“ um Zahlen dazu, wie Mikrohabitate mit Durchmesser und Lebensstatus zunehmen, wie schnell sie verschwinden, und wie lange tote Buchen stehen und liegen.

## Kurzfassung

Die Zahl der Mikrohabitate je Baum hängt vor allem am Durchmesser und daran, ob der Baum lebt: Bei 44 cm BHD trägt eine tote Buche im Mittel 2,27, eine lebende 1,68 Mikrohabitate; eine Verdopplung des BHD von 50 auf 100 cm erhöht die Zahl etwa um das 1,2- bis 1,4-Fache [paillet-2019-mikrohabitate-durchmesser-lebensstatus, Tab. 3; Discussion]. Buchen über 70 cm BHD trugen im Südschwarzwald im Mittel 14 Mikrohabitate (anderer Typenkatalog) [grossmann-2018-mikrohabitate-bergmischwald-schwarzwald, Abschn. 3]. Mikrohabitate sind aber nicht dauerhaft: Je Gruppe gingen in 3–12 Jahren im Mittel über 70 % kumulativ verloren [spinu-2024-mikrohabitate-zeitliche-entwicklung, Results]. Stehende tote Buchen sind zu 90 % nach etwa 26 Jahren umgefallen oder gebrochen [meyer-2009-managementmodul-totholz, Kap. 7.1.3.3]; liegendes Buchenholz ist nach rund 35–45 Jahren abgebaut [meyer-2009-managementmodul-totholz, Tab. 25; mueller-using-bartsch-2009-totholzabbau-buche-solling, Abb. 2].

## Grundlagen

**Durchmesser und Lebensstatus.** Französische Reservate, 22.307 Bäume: tote Bäume tragen bei gleichem BHD 11–22 % mehr Mikrohabitate; Spechtfraßlöcher, Pilzkonsolen und Rindenstrukturen sind an toten Bäumen viel häufiger, Verletzungen an lebenden [paillet-2019-mikrohabitate-durchmesser-lebensstatus, Tab. 3]. Laubbäume akkumulieren mit dem BHD schneller als Nadelbäume [paillet-2019-mikrohabitate-durchmesser-lebensstatus, Discussion]. Im Südschwarzwald trugen ausgewiesene Habitatbäume im Mittel 7,9, Vergleichsbäume 3,3 Mikrohabitate; die Typenvielfalt an Buche sättigt ab etwa 70 cm, die Anzahl nicht [grossmann-2018-mikrohabitate-bergmischwald-schwarzwald, Tab. 3; Abb. 2].

**Bewirtschaftung.** Auf Baumebene fand sich nach Korrektur für Baummerkmale kein signifikanter Bewirtschaftungseffekt (p = 0,18); unbewirtschaftete Bestände haben mehr Mikrohabitatträger, weil sie mehr Dürrständer und mehr Bäume ab 62,5 cm BHD haben [vuidot-2011-mikrohabitate-baummerkmale-bewirtschaftung, Abschn. 3.2; Tab. 2]. Für die Simulation heißt das: Wenn das Modell Durchmesser, Art und Lebensstatus der Bäume kennt, braucht es keinen eigenen Bewirtschaftungsfaktor je Baum – die Wirkung der Bewirtschaftung läuft über Durchmesserverteilung und Dürrständer.

**Häufigkeit an deutschen Bäumen (Ergänzung 23.12.2026).** Eigene Auswertung eines frei lizenzierten Datensatzes von Übungsflächen: 15.627 deutsche Bäume auf 46 Flächen [kraus-2022-trems-datensatz, eigene Auswertung]. Anteil lebender Bäume in Prozent, in Klammern der 95-%-Bereich bei Wiederholungsziehung ganzer Flächen:

| Buche (8.819 Bäume) | 7–20 cm | 20–35 cm | 35–50 cm | 50–65 cm | ab 65 cm |
|---|---|---|---|---|---|
| mindestens eine von zwölf Gruppen | 18 (12–24) | 29 (21–37) | 41 (33–51) | 54 (45–64) | 73 (60–86) |
| Spechthöhle | 0,2 | 0,4 | 0,5 (0,2–0,9) | 1,0 (0,3–1,6) | 5,1 (2,2–8,1) |
| Mulmhöhle | 1,8 | 3,9 | 3,9 (1,1–7,8) | 4,6 (3,1–7,1) | 10 (6–15) |
| Astloch | 2,5 | 3,8 | 6,3 (4,1–9,6) | 9,6 (7–13) | 21 (12–30) |
| wassergefüllte Höhlung | 0,7 | 1,6 | 3,3 (2,2–4,7) | 5,7 (3,7–8,2) | 14 (7–23) |
| Rindenverlust | 6,2 | 4,9 | 7,2 (4,4–11) | 9,2 (6–13) | 16 (11–23) |
| Kronentotholz | 5,9 | 12 | 16 (11–23) | 21 (14–29) | 26 (18–37) |
| Stammfußhöhle | 0,8 | 3,8 | 13 (7–20) | 26 (14–41) | 48 (28–65) |

| andere Arten, mindestens eine Gruppe | 20–35 cm | 35–50 cm | 50–65 cm | ab 65 cm |
|---|---|---|---|---|
| Eiche (1.140) | 24 (16–57) | 55 (40–72) | 82 (73–88) | 83 (69–93) |
| Fichte (1.156) | 11 (3–17) | 19 (14–26) | 32 (27–48) | – |
| Kiefer (1.640) | 9 (1–31) | 32 (9–63) | 90 (53–97) | – |
| Esche und Ahorn (493) | 17 (4–35) | 33 (17–43) | 48 (31–67) | – |

Spechthöhlen trugen 9,6 % der Eichen von 50–65 cm und 13,8 % ab 65 cm, also deutlich mehr als gleich dicke Buchen. Die Flächen sind ausgesuchte Übungsflächen, keine Stichprobe; die Werte sind Zustände und keine Bildungsraten.

**Persistenz.** Wiederholungsaufnahmen an 11.569 lebenden Bäumen: etwa 40 % Verlust- und 60 % Persistenzereignisse auf Baumebene; je Gruppe Verluste von 52 % (Konkavitäten) bis 88 % (Hexenbesen); Kronentotholz und Saftfluss sehr kurzlebig; etwa 60 % der Laubbäume verloren Spechthöhlen innerhalb von 12 Jahren [spinu-2024-mikrohabitate-zeitliche-entwicklung, Results; Discussion]. Beobachtereffekte können diese Raten erhöhen. Ähnlich wachsen Schwarzspecht-Fluglöcher spätestens in 20 Jahren zu (siehe Eintrag Schwarzspecht).

**Stehendes Totholz.** In niedersächsischen Naturwäldern waren 90 % der stehenden toten Buchen nach etwa 26 Jahren ausgefallen (Bruch unter Brusthöhe oder Umfallen), die längste Standzeit lag bei etwa 37 Jahren; Eiche 37, Fichte 49 Jahre (n Buche 584) [meyer-2009-managementmodul-totholz, Kap. 7.1.3.3, Tab. 28]. Ein Volumenabbau stehenden Totholzes war dort nicht messbar [meyer-2009-managementmodul-totholz, Tab. 26]. Aus dem Schweizer Landesforstinventar ergibt sich dagegen auch für stehende Buchen ein deutlicher Abbau (k bei 10 °C 0,084 je Jahr) [hararuk-2020-totholzzersetzung-schweiz, Results] – ein Widerspruch, der auch an der Messgröße (Volumen gegenüber Biomasse) liegen kann.

**Liegendes Totholz.** Buche ab 20 cm: linearer vollständiger Abbau nach 43 Jahren, kein signifikanter Durchmessereffekt [meyer-2009-managementmodul-totholz, Tab. 25]. Solling: Grobholz über 10 cm nach rund 35 Jahren zersetzt (k = 0,09 je Jahr) [mueller-using-bartsch-2009-totholzabbau-buche-solling, Abb. 2]. Sturmwurfstämme: k = 0,054 je Jahr, dicke Stämme über 40 cm langsamer (0,035) [herrmann-2015-totholzabbau-buche-fichte-kiefer, S. 5–6, Tab. 3]. Einschließlich Umfallen dauert es bei Buche bis zu 90 % Abbau 54 Jahre bei −1,9 °C, 35 Jahre bei 7 °C und 27 Jahre bei 12 °C Jahresmittel [hararuk-2020-totholzzersetzung-schweiz, Abb. 5].

**Nachlieferung.** In Buchen-Naturwäldern entstehen im Mittel 1,45 m³/ha Totholz je Jahr (0,30–3,36), davon zwei Drittel stehend; der Wert steigt mit der Dauer des Nutzungsverzichts [meyer-2009-managementmodul-totholz, Kap. 7.1.2, Tab. 23].

**Netto-Anreicherung nach Nutzungsaufgabe (Ergänzung 23.12.2026).** In Buchen- und Eichenreservaten, die 10 bis 150 Jahre ungenutzt sind, wächst der Totholzvorrat im Median um 1,64 m³/ha und Jahr; drei Viertel der Flächen bleiben bei höchstens etwa 3, ein Viertel unter 1 [vandekerkhove-2009-totholzanreicherung-reservate, S. 5]. Das ist Vorrat geteilt durch Zeit, also die Größe nach Abbau. Unter 50 Jahren ohne Nutzung liegen 10 bis 75 m³/ha, urwaldähnliche Mengen erst nach etwa 60 bis 80 Jahren [vandekerkhove-2009-totholzanreicherung-reservate, S. 6]. Auf 40 bayerischen Flächen stieg der Vorrat zwischen zwei Aufnahmen von 50,3 auf 65,1 m³/ha [endres-foerster-2015-dauerbeobachtung-nwr-bayern, S. 34]. In den österreichischen Kalkalpen lag das liegende Totholz noch rund 220 Jahre nach dem letzten Kahlschlag unter dem Urwaldwert [albrich-2021-rueckkehr-altwald-rothwald, Abstract].

**Bildung und Verlust von Spechthöhlen (Ergänzung 23.12.2026).** Einzige gefundene direkte Raten je Hektar: In über 200-jährigen, kaum genutzten Traubeneichenwäldern des Harzes kamen in zehn Jahren 26 Höhlen auf 13,3 ha und 5 auf 8,0 ha hinzu, das sind rund 0,2 und 0,06 je ha und Jahr (eigene Umrechnung) [guenther-hellmann-1995-buntspechthoehlen-harz, S. 32]. Nach zehn Jahren waren 91,8 % der Höhlen noch nutzbar [guenther-hellmann-1995-buntspechthoehlen-harz, S. 30], nach 19 Jahren 70 % noch vorhanden [guenther-hellmann-2005-buntspechthoehlen-harz-20-jahre, S. 105]; das entspricht einer Halbwertszeit von etwa 37 Jahren (eigene Rechnung).

**Geschätzte Bildungsraten je Baum (eigene Schätzung, 23.12.2026).** Aus der Tabelle oben: Unterschied benachbarter Durchmesserklassen, geteilt durch die Zeit, die ein Baum bei 4 mm Durchmesserzuwachs je Jahr dafür braucht (Spanne: 5 und 3 mm). Der Anteil der Bäume mit mindestens einem Mikrohabitat nimmt danach je Jahr zu um

| Art und Durchmesser | Prozentpunkte je Jahr (Spanne) |
|---|---|
| Buche, 35–50 zu 50–65 cm | 0,35 (0,26–0,43) |
| Buche, 50–65 zu ab 65 cm | 0,51 (0,38–0,63) |
| Eiche, 20 bis 65 cm | 0,77 (0,54–1,03) |
| Fichte, 20 bis 65 cm | 0,28 (0,16–0,43) |

Das sind Nettowerte nach Verlust, unter der Annahme, dass dicke Bäume heute zeigen, was dünne später sein werden. Für Spechthöhlen an Buchen ab etwa 50 cm ergibt sich mit Ersatz der Verluste eine Bildungsrate von rund 0,18 % der Bäume je Jahr (0,14–0,35); bei 40 solchen Bäumen je ha wären das etwa 0,07 Höhlen je ha und Jahr, also die Größenordnung der Harzer Untergrenze.

**Modellierte Bildungsraten aus den Pyrenäen (Ergänzung 26.12.2026).** Sechs seit über 100 Jahren ungenutzte Buchen-Tannenwälder, sieben Typen zusammengefasst, nur lebende Bäume [courbaud-2017-mikrohabitat-bildungswahrscheinlichkeit, Manuskript, PDF-S. 7–8, 16–19, 34]:

| Größe | Buche | Weißtanne |
|---|---|---|
| neues Mikrohabitat je Baum und Jahr | 0,95 % (0,31–1,69) | 0,52 % (0,15–0,98) |
| Durchmesser beim ersten Mikrohabitat, Median | 45 cm (41–49) | 74 cm (70–78) |

Je Hektar entstehen 0,82–1,28 Mikrohabitate im Jahr; 0,5–0,9 Bäume je Hektar erhalten ihr erstes [courbaud-2017-mikrohabitat-bildungswahrscheinlichkeit, Manuskript, PDF-S. 18–19]. Den vorhandenen Bestand neu zu bilden dauert demnach 50–96 Jahre [ebd., PDF-S. 19]. Auch diese Raten sind aus einer einmaligen Aufnahme gerechnet und nicht beobachtet. Das Modell nimmt an, dass kein Mikrohabitat verschwindet [ebd., PDF-S. 23]; das widerspricht den hohen Verlusten in Wiederholungsaufnahmen [spinu-2024-mikrohabitate-zeitliche-entwicklung, Results]. Bei Verlusten muss die wahre Bildungsrate höher liegen.

Der Vergleich mit der eigenen Schätzung oben passt in der Größenordnung: Mit 4 mm Zuwachs je Jahr ergibt das Pyrenäen-Modell für den Anteil der Buchen mit mindestens einem Mikrohabitat rund 0,6 Prozentpunkte je Jahr zwischen 42,5 und 57,5 cm und 0,4 zwischen 57,5 und 72,5 cm (eigene Rechnung nach dem Modell mit durchmesserabhängiger Rate) gegen 0,35 und 0,51 oben.

**Wirkung des Nutzungsverzichts.** In je vier rund 100-jährigen Beständen in Białowieża unterschieden sich Zahl und Vielfalt der Mikrohabitate an lebenden Bäumen nach 52 Jahren ohne Nutzung nicht signifikant vom Wirtschaftswald; Birke und Aspe bildeten sie schneller als langlebige Arten [spinu-2023-mikrohabitate-bialowieza-reservate, Abstract]. Junge Bestände stillzulegen bringt also über Jahrzehnte wenig.

## Abgleich mit dem Simulationskern

Der Kern führt Totholz als einen Vorrat je Baumart in m³/ha, der exponentiell mit k abnimmt (Buche 0,054 je Jahr nach Herrmann et al. 2015); stehendes und liegendes Totholz, Durchmesser und Zersetzungsgrad werden nicht unterschieden, Mikrohabitate gar nicht. Mit k = 0,054 sind 90 % nach rund 43 Jahren abgebaut (eigene Rechnung: ln 10 / 0,054). Das liegt im Bereich der Naturwalddaten (35–45 Jahre für liegendes Holz; 35 Jahre bei 7 °C einschließlich Umfallen). Der Zugang folgt aus dem Sterben und steigt mit Alter und Dichte: Im ungenutzten Buchenbestand (Startalter 120) liegen nach 30 Jahren 36, nach 50 Jahren 117 m³/ha, das sind 1,2 und 2,3 m³/ha je Jahr ohne Nutzung (eigene Rechnung 24.12.2026). Es fehlen:

- eine Trennung stehend/liegend mit Standzeit (90 % der stehenden Buchen nach etwa 26 Jahren gefallen),
- eine Durchmesserklasse (mindestens unter/über 50 cm), weil Artengruppen an starkem Totholz hängen,
- eine Zersetzungsklasse (frisch / morsch / stark zersetzt), weil Spezialisten späte Stadien brauchen,
- je Baum Merkmale für Höhle, Spalte, Kronentotholz und Pilzkonsole, mit Entstehung abhängig von BHD und Lebensstatus und mit Verlustrate.

## Zahlen

Kennungen `as-mikrohabitate-…` und `as-totholz-…` in `wissen/zahlen/arten-strukturen.json`; Raten `nr3-struktur-…` in `wissen/zahlen/nr3-struktur.json`; Abbaukonstanten des Kerns unter `vm-totholz-k-…`.

## Streitpunkte

- Haltbarkeit von Spechthöhlen: rund 60 % der Laubbäume verloren sie binnen 12 Jahren [spinu-2024-mikrohabitate-zeitliche-entwicklung, Discussion], in alten Harzer Eichen waren nach 19 Jahren noch 70 % da [guenther-hellmann-2005-buntspechthoehlen-harz-20-jahre, S. 105]. Baumart, Alter, gezielte Einzelkontrolle und Beobachterfehler können den Unterschied erklären; für das Spiel die Spanne ansetzen.
- Durchmessereffekt auf den Abbau: kein Effekt in Naturwäldern und im Solling, dagegen langsamerer Abbau dicker Stämme bei Herrmann et al. 2015.
- Abbau stehenden Totholzes: messbar (Schweiz) gegenüber nicht messbar (Niedersachsen).
- Mikrohabitatkataloge (26, 47, 64 Typen) sind nicht direkt vergleichbar.

## Bedeutung für Waldbesitzer

Mikrohabitate sammeln sich an starken Bäumen und an Dürrständern; wer wenige sehr starke Bäume und einige Dürrständer stehen lässt, erhält mehr Strukturen als mit vielen mittelstarken Habitatbäumen.

## Bedeutung für die Simulation

Siehe Abgleich oben. Entstehungsraten je Mikrohabitattyp und Jahr sind nicht belegt (siehe Offene Fragen); für das Spiel müssen sie zunächst als Annahme gesetzt und an den Bestandeswerten geeicht werden. Als Prüfwert für alle Typen zusammen eignen sich rund 1 Mikrohabitat je Hektar und Jahr im alten, ungenutzten Buchen-Tannenwald und eine etwa doppelt so hohe Rate je Baum bei Buche wie bei Tanne [courbaud-2017-mikrohabitat-bildungswahrscheinlichkeit, Manuskript, PDF-S. 18]. Als Zielgröße der Eichung dient jetzt die Tabelle „Häufigkeit an deutschen Bäumen“ nach Art und Durchmesserklasse; der Übergang von Klasse zu Klasse ergibt nur eine Nettozunahme (Bildung abzüglich Verlust und Auswahl durch Nutzung).

## Offene Fragen

- Gemessene Bildungsraten je Mikrohabitattyp, Durchmesser und Jahr fehlen; die Raten oben sind für Spechthöhlen in Eichen gemessen, sonst geschätzt oder modelliert. Die Pyrenäen-Arbeit trennt nicht nach Typen, weil einzelne Typen zu selten waren [courbaud-2017-mikrohabitat-bildungswahrscheinlichkeit, Manuskript, PDF-S. 8].
- Mikrohabitate an starken stehenden toten Bäumen in Deutschland: der Datensatz enthält dafür zu wenige Bäume.
- Standzeiten toter Buchen für Thüringen fehlen; die niedersächsischen Werte werden übertragen.
