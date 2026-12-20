---
titel: Entstehung von Baummikrohabitaten und Dynamik stehenden und liegenden Totholzes
thema: oekologie
status: belegt
stand: 2026-12-20
geltung: Mitteleuropa und Frankreich (Mikrohabitate); Niedersachsen, Solling und Schweiz (Totholzdynamik); Bezug zum Simulationskern
quellen: [paillet-2019-mikrohabitate-durchmesser-lebensstatus, grossmann-2018-mikrohabitate-bergmischwald-schwarzwald, spinu-2024-mikrohabitate-zeitliche-entwicklung, vuidot-2011-mikrohabitate-baummerkmale-bewirtschaftung, meyer-2009-managementmodul-totholz, hararuk-2020-totholzzersetzung-schweiz, mueller-using-bartsch-2009-totholzabbau-buche-solling, herrmann-2015-totholzabbau-buche-fichte-kiefer, kahl-2017-zersetzungsraten-13-baumarten, buetler-2020-taschenfuehrer-baummikrohabitate]
---

# Entstehung von Baummikrohabitaten und Dynamik stehenden und liegenden Totholzes

Ergänzt den Eintrag „Habitatbäume und Mikrohabitate“ um Zahlen dazu, wie Mikrohabitate mit Durchmesser und Lebensstatus zunehmen, wie schnell sie verschwinden, und wie lange tote Buchen stehen und liegen.

## Kurzfassung

Die Zahl der Mikrohabitate je Baum hängt vor allem am Durchmesser und daran, ob der Baum lebt: Bei 44 cm BHD trägt eine tote Buche im Mittel 2,27, eine lebende 1,68 Mikrohabitate; eine Verdopplung des BHD von 50 auf 100 cm erhöht die Zahl etwa um das 1,2- bis 1,4-Fache [paillet-2019-mikrohabitate-durchmesser-lebensstatus, Tab. 3; Discussion]. Buchen über 70 cm BHD trugen im Südschwarzwald im Mittel 14 Mikrohabitate (anderer Typenkatalog) [grossmann-2018-mikrohabitate-bergmischwald-schwarzwald, Abschn. 3]. Mikrohabitate sind aber nicht dauerhaft: Je Gruppe gingen in 3–12 Jahren im Mittel über 70 % kumulativ verloren [spinu-2024-mikrohabitate-zeitliche-entwicklung, Results]. Stehende tote Buchen sind zu 90 % nach etwa 26 Jahren umgefallen oder gebrochen [meyer-2009-managementmodul-totholz, Kap. 7.1.3.3]; liegendes Buchenholz ist nach rund 35–45 Jahren abgebaut [meyer-2009-managementmodul-totholz, Tab. 25; mueller-using-bartsch-2009-totholzabbau-buche-solling, Abb. 2].

## Grundlagen

**Durchmesser und Lebensstatus.** Französische Reservate, 22.307 Bäume: tote Bäume tragen bei gleichem BHD 11–22 % mehr Mikrohabitate; Spechtfraßlöcher, Pilzkonsolen und Rindenstrukturen sind an toten Bäumen viel häufiger, Verletzungen an lebenden [paillet-2019-mikrohabitate-durchmesser-lebensstatus, Tab. 3]. Laubbäume akkumulieren mit dem BHD schneller als Nadelbäume [paillet-2019-mikrohabitate-durchmesser-lebensstatus, Discussion]. Im Südschwarzwald trugen ausgewiesene Habitatbäume im Mittel 7,9, Vergleichsbäume 3,3 Mikrohabitate; die Typenvielfalt an Buche sättigt ab etwa 70 cm, die Anzahl nicht [grossmann-2018-mikrohabitate-bergmischwald-schwarzwald, Tab. 3; Abb. 2].

**Bewirtschaftung.** Auf Baumebene fand sich nach Korrektur für Baummerkmale kein signifikanter Bewirtschaftungseffekt (p = 0,18); unbewirtschaftete Bestände haben mehr Mikrohabitatträger, weil sie mehr Dürrständer und mehr Bäume ab 62,5 cm BHD haben [vuidot-2011-mikrohabitate-baummerkmale-bewirtschaftung, Abschn. 3.2; Tab. 2]. Für die Simulation heißt das: Wenn das Modell Durchmesser, Art und Lebensstatus der Bäume kennt, braucht es keinen eigenen Bewirtschaftungsfaktor je Baum – die Wirkung der Bewirtschaftung läuft über Durchmesserverteilung und Dürrständer.

**Persistenz.** Wiederholungsaufnahmen an 11.569 lebenden Bäumen: etwa 40 % Verlust- und 60 % Persistenzereignisse auf Baumebene; je Gruppe Verluste von 52 % (Konkavitäten) bis 88 % (Hexenbesen); Kronentotholz und Saftfluss sehr kurzlebig; etwa 60 % der Laubbäume verloren Spechthöhlen innerhalb von 12 Jahren [spinu-2024-mikrohabitate-zeitliche-entwicklung, Results; Discussion]. Beobachtereffekte können diese Raten erhöhen. Ähnlich wachsen Schwarzspecht-Fluglöcher spätestens in 20 Jahren zu (siehe Eintrag Schwarzspecht).

**Stehendes Totholz.** In niedersächsischen Naturwäldern waren 90 % der stehenden toten Buchen nach etwa 26 Jahren ausgefallen (Bruch unter Brusthöhe oder Umfallen), die längste Standzeit lag bei etwa 37 Jahren; Eiche 37, Fichte 49 Jahre (n Buche 584) [meyer-2009-managementmodul-totholz, Kap. 7.1.3.3, Tab. 28]. Ein Volumenabbau stehenden Totholzes war dort nicht messbar [meyer-2009-managementmodul-totholz, Tab. 26]. Aus dem Schweizer Landesforstinventar ergibt sich dagegen auch für stehende Buchen ein deutlicher Abbau (k bei 10 °C 0,084 je Jahr) [hararuk-2020-totholzzersetzung-schweiz, Results] – ein Widerspruch, der auch an der Messgröße (Volumen gegenüber Biomasse) liegen kann.

**Liegendes Totholz.** Buche ab 20 cm: linearer vollständiger Abbau nach 43 Jahren, kein signifikanter Durchmessereffekt [meyer-2009-managementmodul-totholz, Tab. 25]. Solling: Grobholz über 10 cm nach rund 35 Jahren zersetzt (k = 0,09 je Jahr) [mueller-using-bartsch-2009-totholzabbau-buche-solling, Abb. 2]. Sturmwurfstämme: k = 0,054 je Jahr, dicke Stämme über 40 cm langsamer (0,035) [herrmann-2015-totholzabbau-buche-fichte-kiefer, S. 5–6, Tab. 3]. Einschließlich Umfallen dauert es bei Buche bis zu 90 % Abbau 54 Jahre bei −1,9 °C, 35 Jahre bei 7 °C und 27 Jahre bei 12 °C Jahresmittel [hararuk-2020-totholzzersetzung-schweiz, Abb. 5].

**Nachlieferung.** In Buchen-Naturwäldern entstehen im Mittel 1,45 m³/ha Totholz je Jahr (0,30–3,36), davon zwei Drittel stehend; der Wert steigt mit der Dauer des Nutzungsverzichts [meyer-2009-managementmodul-totholz, Kap. 7.1.2, Tab. 23].

## Abgleich mit dem Simulationskern

Der Kern führt Totholz als einen Vorrat je Baumart in m³/ha, der exponentiell mit k abnimmt (Buche 0,054 je Jahr nach Herrmann et al. 2015); stehendes und liegendes Totholz, Durchmesser und Zersetzungsgrad werden nicht unterschieden, Mikrohabitate gar nicht. Mit k = 0,054 sind 90 % nach rund 43 Jahren abgebaut (eigene Rechnung: ln 10 / 0,054). Das liegt im Bereich der Naturwalddaten (35–45 Jahre für liegendes Holz; 35 Jahre bei 7 °C einschließlich Umfallen). Es fehlen:

- eine Trennung stehend/liegend mit Standzeit (90 % der stehenden Buchen nach etwa 26 Jahren gefallen),
- eine Durchmesserklasse (mindestens unter/über 50 cm), weil Artengruppen an starkem Totholz hängen,
- eine Zersetzungsklasse (frisch / morsch / stark zersetzt), weil Spezialisten späte Stadien brauchen,
- je Baum Merkmale für Höhle, Spalte, Kronentotholz und Pilzkonsole, mit Entstehung abhängig von BHD und Lebensstatus und mit Verlustrate.

## Zahlen

Kennungen `as-mikrohabitate-…` und `as-totholz-…` in `wissen/zahlen/arten-strukturen.json`; Abbaukonstanten des Kerns unter `vm-totholz-k-…`.

## Streitpunkte

- Durchmessereffekt auf den Abbau: kein Effekt in Naturwäldern und im Solling, dagegen langsamerer Abbau dicker Stämme bei Herrmann et al. 2015.
- Abbau stehenden Totholzes: messbar (Schweiz) gegenüber nicht messbar (Niedersachsen).
- Mikrohabitatkataloge (26, 47, 64 Typen) sind nicht direkt vergleichbar.

## Bedeutung für Waldbesitzer

Mikrohabitate sammeln sich an starken Bäumen und an Dürrständern; wer wenige sehr starke Bäume und einige Dürrständer stehen lässt, erhält mehr Strukturen als mit vielen mittelstarken Habitatbäumen.

## Bedeutung für die Simulation

Siehe Abgleich oben. Entstehungsraten je Mikrohabitattyp und Jahr wurden in frei zugänglichen Primärquellen nur als Abstract gefunden (siehe Offene Fragen); für das Spiel müssen sie zunächst als Annahme gesetzt und an den Bestandeswerten (Zahl je Baum nach BHD) geeicht werden.

## Offene Fragen

- Bildungsraten je Mikrohabitattyp und Durchmesser liegen nur in nicht frei zugänglichen Arbeiten vor.
- Standzeiten toter Buchen für Thüringen fehlen; die niedersächsischen Werte werden übertragen.
