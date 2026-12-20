# Änderungsprotokoll

Das Format folgt [Keep a Changelog](https://keepachangelog.com/de/1.1.0/), die Versionsnummern folgen [Semantic Versioning](https://semver.org/lang/de/).

## [Unveröffentlicht]

### Hinzugefügt

- Wissensbasis, zweite Runde: Thüringer Landesrecht am amtlichen Text geprüft, Widersprüche aus Runde 1 aufgelöst, Wald- und Jagdrecht der übrigen 15 Länder, Nieder- und Mittelwald, Versicherungen, weitere Einnahmen, vier weitere Waldtypen, weitere Schadfaktoren, Klimaprojektionen, Thüringer Kostensätze. Stand: 189 Einträge, 487 Quellen.
- Drei Fachartikel im Original ausgewertet und eingearbeitet: Pretzsch et al. 2014 (Wachstumstrend seit 1870), Mitchell 2005 (Pollendaten gegen die Großherbivoren-Hypothese), Robinson et al. 2024 (Fachkritik am Mutterbaum-Konzept). Stand: 189 Einträge, 490 Quellen.
- Vier weitere Werke im Original ausgewertet: Rote Listen Thüringens 2021 mit Fledermausbericht (Kategorie für 290 Waldarten, 47 Waldgesellschaften, 28 Biotoptypen), Bushart & Suck 2008 (potenzielle natürliche Vegetation Thüringens, neuer Übersichtseintrag), Gutachten des Wissenschaftlichen Beirats für Waldpolitik 2021 (Klimaanpassung), Kamp 2022 (Nieder- und Mittelwald). Stand: 190 Einträge, 495 Quellen.
- Thüringer Landesdaten ergänzt: Naturräume (Hiekel u. a. 2004, alle 45 Einheiten mit Fläche, Waldanteil und Klimawerten), Kaufpreise und Umsätze für Waldflächen 2012–2025 je Kreis (Gutachterausschüsse), forstliche Bodenrichtwerte bis Stichtag 01.01.2026 (BORIS-TH, eigene Auswertung des amtlichen Dienstes).
- Thüringer Baumartenwahl vertieft (Schlüssel, Bestandeszieltypen und verdichtete Regeln nach dem Tabellenwerk 2015, neuer Eintrag); PEFC-Waldbericht Thüringen 2015 als Vergleichsstand; neue Einträge zu Herkunftswahl, FFH-Bewertung der Waldlebensräume und Bodendenkmalen im Wald; Verkaufsbedingungen für Holz und Unternehmer-AGB von ThüringenForst ausgewertet. Stand: 195 Einträge, 506 Quellen.
- Dienstordnung Waldbau von ThüringenForst (2015, mit Anlagen 7–9) ausgewertet: Leitbild, Verbote, Z-Baum-Zahlen, Wuchsklassen, Maßnahmen je Phase, Pflanzverbände; der ältere Grundsatzerlass von 2004 ist nur mittelbar belegt und so gekennzeichnet. Frühere Angabe „nicht zugänglich“ berichtigt. Stand: 195 Einträge, 512 Quellen.
- Neu: `simulation/parameter/` mit dem Parametersatz für den Thüringen-Ausschnitt (269 Parameter in elf Blöcken, jeder mit Verweis auf eine Kennzahl und Güteklasse A/B/C), Lückenliste und Prüfwerkzeug `werkzeuge/pruefe_parameter.py`.
- Gezielte Nachrecherche zu den Lücken des Parametersatzes: Altersreihen der NW-FVA-Ertragstafeln (Datensatz CC BY 4.0, Albert u. a. 2024) für Eiche, Buche, Fichte, Kiefer und Douglasie; Thüringer Vergabepreise für Seilkran- und Gebirgsharvesterhiebe, Preisspannen, Submissions- und Brennholzpreise, Holzpreisindex 2015–2025; Schadholz-, Waldbrand- und Ausfallraten je Hektar, Grundsteuer, Versicherung, Zertifizierung. Neuer Eintrag zu Wachstumsmodellen und zu Ausfallraten für die Simulation. Stand: 197 Einträge, 556 Quellen, 4.233 Kennzahlen.
- Parametersatz Thüringen fortgeschrieben: 834 Parameter (A 86, B 669, C 79) einschließlich der Ertragstafel-Altersreihen und des Holzpreisindex; reproduzierbar erzeugt mit `werkzeuge/baue_parameter.py` aus `simulation/parameter/auswahl-thueringen.json`; Lückenliste neu gefasst; rund 40 Dubletten in den Kennzahlen mit Verweis auf die maßgebliche Kennzahl versehen.
- Reparaturrunde 1 nach dem ersten Betriebsjahr:
  - Kern Stand 3: Verjüngungsschicht in wirklichen Pflanzen je ha, gemessene Lichtwerte unter Nadelholz, stetiges Dichtesterben, Alterssterben dicker Buchen, Eingriffsregel Schirmhieb, neue Testfälle zum Buchen-Plenterwald; Toleranzen zurückgesetzt, verbleibende Abweichungen als bekannte Abweichungen geführt.
  - Schadereignisse Stand 2: Borkenkäfer nach Höhenstufen mit Verzug nach Sturm, kalibriert an Befalls- und Einschlagsreihen Thüringens; Dürre trifft bevorzugt unterdrückte Bäume.
  - Wirtschaft Stand 2: Aushaltung mit Mindestzopf, Güte nach Stärke und Mängeln, Schadholz und Marktzustand, Erntekosten mit Geltungsbereich, Bündelung der Hiebe.
  - Amtliche Holzeinschlagsstatistik Thüringen (Schadholz nach Ursache 2006–2025) und Geschäftsberichte ThüringenForst als Quellen.
  - Schadereignisse Stand 3: Borkenkäfer mit eigener Anfälligkeit je Bestand; das Überleben der Fichte 2017–2025 passt zur Waldzustandserhebung; Szenarioprüfungen des Betriebsjahrs quellenbegründet neu gefasst.
  - Wildkopplung 2: Verbiss an der Verjüngungsaufnahme der Bundeswaldinventur 2022 kalibriert (Pflanzenzahlen in Äserhöhe, Leittriebverbiss nach Baumart); eine Pflanzung verdünnt den Verbiss nur noch schwach.
  - Offen: Zaunwirkung bei durchschnittlichem Rehwilddruck gering; Buche gegen Ertragstafel; Vorhersagegüte des Käfermodells.
- Kern Stand 4: Wachstumsminderung unterdrückter Bäume neu geschätzt (Skalenkorrektur der Winkelzählprobe), Alterssterben dicker Buchen nur in ungenutzten Beständen, eigene Licht-Höhen-Beziehung der jungen Tanne (Ligot u. a. 2020); Buche wieder innerhalb der Toleranz gegen die Ertragstafel.
- Betriebsjahr `simulation/betrieb/`: Kern, Schadereignisse, Wild und Wirtschaft zu einem Jahr in vier Jahreszeiten gekoppelt; zwei durchgerechnete Szenarien (5 ha Fichtenumbau über 30 Jahre, 80 ha Buchen-Dauerwald über 50 Jahre) mit Bilanzprüfungen; Prüfbericht mit der Liste dessen, was vor einer spielbaren Fassung zu beheben ist.
- Sterblichkeit, Licht und Plenterwald-Gleichgewicht nachgetragen: Holzwarth u. a. 2013 (Nationalpark Hainich), Schütz 2006 (Buchen-Plenterwald Langula), Sonohat u. a. 2004 (Licht unter Nadelholz), Ergänzungen zu Hülsmann u. a. 2018; 104 Kennzahlen, vier neue Testfälle; der bisherige Sollwert für den Einwuchs im Hainich ist als umstritten gekennzeichnet.
- Simulationskern, Stand 2: Standortgüte aus allen Höhenmessbäumen mit Messfehlerkorrektur; Sterben und Einwuchs an den Waldinventuren der Biodiversitäts-Exploratorien geprüft (Einwuchs im Buchen-Dauerwald daraus geschätzt); Vergleich mit dem in Thüringen beobachteten Zuwachs je Bonitätsklasse. Die Abweichungen gegen Ertragstafeln und Plenterwald-Testfälle bestehen im Wesentlichen fort (siehe `simulation/kern/PRUEFBERICHT.md`).
- Modul Wirtschaft `simulation/wirtschaft/` (Schaftform und Sortierung, Erlöse, Erntekosten nach Verfahren, Kultur- und Fixkosten, Förderregeln, Jahresabschluss, Vermögensübersicht), mit Prüfbericht; Preis- und Sortentafeln nur als verdichtete eigene Auswertung.
- Modul Schadereignisse `simulation/ereignisse/` (Sturm, Borkenkäfer, Dürre, Waldbrand, Schnee- und Eisbruch, Eschentriebsterben; Witterung aus der DWD-Sommerreihe für Thüringen), mit Nachrechnung der Käferkalamität 2018–2025 und Prüfbericht.
- Modul Schalenwild und Verbiss `simulation/wild/` (Wildbestand je Art, Austausch mit dem Umland, Verbiss, Schäle, Schutzmaßnahmen, Jagdrechtsform, Verbissgutachten), mit Prüfbericht, Spielannahmen und Liste fehlender Parameter.
- Waldinventuren der Biodiversitäts-Exploratorien: Datenvereinbarung angenommen, Pflichten (Zitat, Dank, Geltung für abgeleitete Daten) im Quellensteckbrief festgehalten.
- Erster Simulationskern `simulation/kern/` (Einzelbaummodell, Jahresschritt, ohne Abhängigkeiten): Zuwachs, Höhe, Sterblichkeit, Einwuchs und Volumen, kalibriert an den Rohdaten der Bundeswaldinventur (`werkzeuge/kalibrierung/kalibriere_kern.py`, Koeffizienten unter CC BY-SA 4.0); Eingriffe von der Durchforstung bis zum Plenterhieb; 42 Tests. Bekannte Abweichungen gegen Ertragstafeln und Plenterwald-Testfälle stehen in `simulation/kern/PRUEFBERICHT.md`.
- Grundlagen für ein Einzelbaummodell: Überblick über veröffentlichte Modelle mit Lizenzbefund (frei lizenzierte Bausteine: Schelhaas u. a. 2018, Sharma u. a. 2017/2019, 4C, rBDAT), offene Kalibrierdaten (Rohdaten der Bundeswaldinventur, CC BY-SA 4.0; Auswertung für Thüringen mit Werkzeug `werkzeuge/kalibrierung/`), Teilmodelle für Licht, Verjüngung, Verbiss, Mortalität und Totholzabbau sowie 14 Testfälle für den Dauerwald. Stand: 200 Einträge, 606 Quellen, 4.559 Kennzahlen.
- Ordnung: sechs Artenporträts von `wissen/oekologie/` nach `wissen/arten/` verschoben, Medienübersicht in den neuen Ordner `wissen/medien/`; Verweise angepasst.

## [0.1.0] – 2026-12-18

### Hinzugefügt

- Wissensbasis, erste Runde: 140 Einträge, 339 Quellen-Steckbriefe und 1805 Kennzahlen in 14 Themenblöcken, Schwerpunkt Thüringen. Jeder Block wurde an den Quellen gegengeprüft.
- `wissen/nachrecherche.md` mit 240 offenen Punkten und Widersprüchen, `wissen/glossar.md`, `wissen/leseliste.md`.
- Grundgerüst des Projekts: Ordnerstruktur, Lizenzen, Regeln der Wissensbasis, Prüfwerkzeug und CI (Woodpecker auf Codeberg).
