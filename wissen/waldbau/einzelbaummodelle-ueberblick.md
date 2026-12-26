---
titel: Einzelbaum-Wachstumsmodelle – Überblick, Lizenzen und Modellgerüst für die Simulation
thema: waldbau
status: belegt
stand: 2026-12-19
geltung: Mitteleuropa; Datengrundlagen Europa, Deutschland, Österreich, Schweiz, Tschechien; für Thüringen nicht geprüft
quellen: [schelhaas-2018-durchmesserzuwachs-europa, sharma-2019-hoehen-durchmesser-verhaeltnis, sharma-2017-kronenansatz-fichte-buche, sharma-2017-kronenbreite-fichte-buche, lasch-born-2019-4c-modellbeschreibung, pik-2018-4c-repositorium, vonderach-2025-rbdat, vonderach-2025-tapes, hansen-nagel-2014-treegross, sourceforge-2013-treegross, nuske-2021-treegrossinr, albrecht-2011-bwinpro-baden-wuerttemberg, nagel-2013-waldwachstumssimulatoren-nachhaltigkeit, boettcher-2018-fabio-waldmodell, pfeiffer-2026-klimasensitive-waldmodellierung, ledermann-2004-prognaus, hasenauer-1994-moses, tuzvo-2026-sibyla, klemmt-2004-silva, zell-2018-swissstandsim, tum-2026-iland-repositorium, isimip-2026-forclim, formind-2026-download-bedingungen, trotsiuk-2023-r3pg, boku-2026-picus, biber-2026-forestelementsr, biber-2026-feneu, kublin-2023-taper-cran, droessler-2015-buchen-edellaubholz-hainich, albert-2024-ertragstafeln-datensatz, urhg-2026, bgh-1980-i-zr-106-78, bgh-1984-i-zr-32-82, bgh-1990-i-zr-16-89, bgh-2011-i-zr-140-09, eugh-2012-c-406-10-sas-institute, eugh-2012-c-604-10-football-dataco, eugh-2004-c-203-02-british-horseracing, cc-2013-by-nd-4-0-legalcode, cc-2026-faq, kublin-2013-schaftkurve-bspline]
---

# Einzelbaum-Wachstumsmodelle: Überblick, Lizenzen, Modellgerüst

Ergänzt `wachstumsmodelle-ertragstafeln.md` (Ertragstafeln, Klimakorrektur) um die Frage, auf welche veröffentlichten Einzelbaummodelle der Simulationskern aufbauen kann, ohne fremden GPL-Code oder NC/ND-Material zu übernehmen.

## Kurzfassung

Ein komplettes Einzelbaummodell für mitteleuropäische Baumarten, dessen Gleichungen und Koeffizienten unter einer ausdrücklich freien Lizenz stehen, gibt es nicht. Die bekannten Simulatoren sind entweder GPL-Programme (TreeGrOSS/BWINPro, iLand, r3PG, ForestElementsR) [sourceforge-2013-treegross; tum-2026-iland-repositorium; trotsiuk-2023-r3pg; biber-2026-forestelementsr], ohne Lizenz verfügbar (PROGNAUS, MOSES, PICUS, FORMIND, FABio) [ledermann-2004-prognaus; hasenauer-1994-moses; boku-2026-picus; formind-2026-download-bedingungen; boettcher-2018-fabio-waldmodell] oder nur nichtkommerziell frei (SIBYLA, SwissStandSim-Bericht) [tuzvo-2026-sibyla; zell-2018-swissstandsim]. Frei lizenziert sind aber genug **Bausteine**, um ein eigenes Modell zusammenzusetzen:

- Durchmesserzuwachs: das europäische Modell von Schelhaas u. a. (CC BY 4.0) mit Koeffizienten für alle Hauptbaumarten, auf Inventurdaten einschließlich der BWI [schelhaas-2018-durchmesserzuwachs-europa, Tab. 1, 3].
- Höhe aus Durchmesser: h/d-Modell für sieben Arten und drei Kronenschichten (CC BY) [sharma-2019-hoehen-durchmesser-verhaeltnis, Gl. 3, Tab. 2].
- Kronenansatz und Kronenbreite für Fichte und Buche (CC BY bzw. CC BY-SA) [sharma-2017-kronenansatz-fichte-buche, Tab. 2; sharma-2017-kronenbreite-fichte-buche, Tab. 2].
- Licht, Kronenschirmfläche, Schattentoleranz, Höchstalter: Modellbeschreibung 4C (BSD-2) [lasch-born-2019-4c-modellbeschreibung, Gl. 2.1, 3.18–3.24, Tab. A 4].
- Volumen, Sortimente, Rinde, Biomasse: BDAT als R-Paket rBDAT (BSD-2) [vonderach-2025-rbdat].

Empfehlung: eigenes abstandsunabhängiges Kernmodell im Jahresschritt aus diesen Bausteinen, mit einem selbst kalibrierten Licht- und Schichtungsmodifikator für Unter- und Zwischenstand. Das ist der Teil, an dem bisher selbst das NW-FVA-Modell im Hainich scheiterte [droessler-2015-buchen-edellaubholz-hainich, S. 6].

## Grundlagen

### Modelltypen

- **Abstandsunabhängig:** Konkurrenz über Bestandeskennwerte und die Stellung des Baums in der Durchmesser- oder Grundflächenrangfolge (BAL = Grundfläche der stärkeren Bäume, Bestandesgrundfläche, BHD/Dq). Typisch für Inventurmodelle: PROGNAUS, FABio, Schelhaas, SwissStandSim [ledermann-2004-prognaus, S. 2; boettcher-2018-fabio-waldmodell, S. 9–10; schelhaas-2018-durchmesserzuwachs-europa, S. 5; zell-2018-swissstandsim, S. 1–2].
- **Abstandsabhängig:** Konkurrenz aus Nachbarn mit Lage, Größe und Abstand (Hegyi-Index, Kronenkonkurrenz im Suchkegel, C66). Typisch für Versuchsflächenmodelle: BWINPro, SILVA, MOSES, SIBYLA [hansen-nagel-2014-treegross, S. 131–132; klemmt-2004-silva, S. 38; hasenauer-1994-moses; tuzvo-2026-sibyla].
- **Prozess- und Gap-Modelle:** Wachstum aus Licht, Wasser, Nährstoffen und Photosynthese (4C, iLand, ForClim, PICUS, FORMIND, 3-PG) [lasch-born-2019-4c-modellbeschreibung, Kap. 1; isimip-2026-forclim; tum-2026-iland-repositorium; trotsiuk-2023-r3pg].

### Vergleich der Modelle

| Modell | Typ | Schritt | Arten | Teilmodelle | Daten, Geltung |
|---|---|---|---|---|---|
| Schelhaas u. a. 2018 | Einzelbaum, abstandsunabhängig, klimasensitiv | 1 Jahr | 20 Gruppen, alle Hauptbaumarten | nur Durchmesserzuwachs | 2,3 Mio. Bäume aus 10 Inventuren, darunter BWI 1987–2012 [schelhaas-2018-durchmesserzuwachs-europa, Tab. 1–2] |
| BWINPro/TreeGrOSS (NW-FVA) | Einzelbaum, abstandsabhängig | 5 Jahre | Hauptbaumarten, viele Nebenarten | Grundflächen-, Höhenzuwachs, Krone, C66, Mortalität, Einwuchs ab 7 cm | Versuchsflächen Nordwestdeutschland [hansen-nagel-2014-treegross, S. 131–143] |
| BWinPro-BW | wie BWINPro, neu geschätzt | 5 Jahre | Bu, Fi, Ta, Dgl | Kronenansatz, Grundflächenzuwachs, Kronenbreite, Höhenzuwachs | Versuchsflächen Baden-Württemberg [albrecht-2011-bwinpro-baden-wuerttemberg, S. 13–17] |
| FABio-Forest (Öko-Institut) | Einzelbaum, abstandsunabhängig; ab Version 2.0 klimasensitiv | 1 Jahr | 24 BWI-Artengruppen | Grundflächen- und Höhenzuwachs, Mortalität, Einwuchs, Totholz, Boden-C | BWI 2/3, ab 2.4 BWI4 [boettcher-2018-fabio-waldmodell, S. 9–13; pfeiffer-2026-klimasensitive-waldmodellierung, S. 16–17] |
| PROGNAUS (BOKU/BFW) | Einzelbaum, abstandsunabhängig | 5 Jahre | österreichische Hauptarten | Durchmesser-, Höhenzuwachs, Mortalität, Einwuchs ab 5 cm | Österreichische Waldinventur [ledermann-2004-prognaus, S. 1–3] |
| MOSES (BOKU) | Einzelbaum, abstandsabhängig | Periode | Fichte, Kiefer, Buche | Höhen-, Durchmesserzuwachs, dynamische Krone, Mortalität | Probeflächen in Mischbeständen [hasenauer-1994-moses] |
| SILVA (TU München) | Einzelbaum, abstandsabhängig, Potenzial minus Konkurrenz | – | Hauptbaumarten | Zuwachs, Mortalität, Durchforstung | Versuchsflächen Süddeutschland [klemmt-2004-silva, S. 38–39] |
| SIBYLA (TU Zvolen) | wie SILVA, 3D-Konkurrenz, stochastisch | – | – | Zuwachs, Mortalität, Störungen | Slowakei [tuzvo-2026-sibyla] |
| SwissStandSim (WSL/ETH) | Einzelbaum, abstandsunabhängig, klimasensitiv | – (Daten meist 5-jährig) | 11 Gruppen | Grundflächenzuwachs, Höhe aus BHD, Mortalität, Einwuchs | Schweizer Versuchsflächen 1902–2013 [zell-2018-swissstandsim, S. 1–2, 18] |
| iLand (TU München) | individuenbasiert, prozessbasiert, Landschaft | – | – | Wachstum, Konkurrenz, Mortalität, Verjüngung, Störungen | [tum-2026-iland-repositorium] |
| ForClim / 4C / PICUS / FORMIND | Gap- bzw. Prozessmodelle | – (ForClim: Klima monatlich, Ergebnis jährlich) | – | Licht, Wasser, Verjüngung, Mortalität | [isimip-2026-forclim; lasch-born-2019-4c-modellbeschreibung; boku-2026-picus; formind-2026-download-bedingungen] |
| 3-PG / 3-PGmix | Bestandes- bzw. Kohortenmodell | – | – | Produktion, Allokation | [trotsiuk-2023-r3pg] |

WEHAM (Thünen-Institut), BWINPro-S (Sachsen), das Modell „W+“ der FVA Baden-Württemberg und der WaldPlaner der NW-FVA konnten nicht geprüft werden: Die WEHAM-Berichte und der BWI-Methodenband waren hinter Bot-Schutz, für die übrigen fand sich keine Lizenz- oder Bezugsseite (siehe offene Fragen).

### Validierung in ungleichaltrigen Buchen- und Mischbeständen, Thüringen

- Hainich: BWINPro traf den Bestandeszuwachs eines plenterartigen Buchen-Edellaubholz-Bestandes, ließ aber den Großteil der unterständigen Edellaubbäume absterben [droessler-2015-buchen-edellaubholz-hainich, S. 6].
- Baden-Württemberg: Die nordwestdeutsche BWINPro-Fassung teilte den Grundflächenzuwachs überproportional den herrschenden Bäumen zu und überschätzte bei Buche Durchmesser und Dichte; Abhilfe war eine Neuschätzung mit Landesdaten [albrecht-2011-bwinpro-baden-wuerttemberg, S. 16–17].
- Schelhaas u. a. wählten für Buche und langlebige Laubbäume gar keine Größe der sozialen Stellung aus; das Modell kennt dort also keinen Unterschied zwischen Ober- und Unterstand außer über die Baumgröße [schelhaas-2018-durchmesserzuwachs-europa, Tab. 3]. Für Plenterstrukturen muss das ergänzt werden.
- SwissStandSim bildet Plenterung nicht ab; PROGNAUS wurde in einem Betrieb im Übergang zum Plenterbetrieb eingesetzt [zell-2018-swissstandsim, S. 2; ledermann-2004-prognaus, S. 4–5].
- Eine veröffentlichte Prüfung eines dieser Modelle an Thüringer Daten wurde nicht gefunden.

## Lizenzen

### Rechtslage (Hinweis, keine Rechtsberatung)

Zusammenfassung von Gesetz und Rechtsprechung, soweit selbst gelesen; keine Rechtsberatung.

- Geschützt sind persönliche geistige Schöpfungen, darunter Sprachwerke und Darstellungen wissenschaftlicher oder technischer Art wie Tabellen [urhg-2026, § 2 Abs. 1 Nr. 1 und 7, Abs. 2].
- Wissenschaftliche Lehren und Ergebnisse sind nach ständiger BGH-Rechtsprechung frei; schutzfähig ist nur die konkrete Form der Darstellung, Sammlung und Anordnung [bgh-1990-i-zr-16-89, Abs. 24; bgh-1980-i-zr-106-78, Abs. 13–14]. Bei wissenschaftlichen Werken muss die Schöpfung in der Form liegen [bgh-1984-i-zr-32-82, Abs. 23]; eine Tabelle ist nur geschützt, wenn ihre Gestaltung sich vom Alltäglichen abhebt [bgh-2011-i-zr-140-09, Rn. 38–39].
- Eigene Einordnung: Eine Modellgleichung und ein einzelner geschätzter Koeffizient sind danach Inhalt, nicht Darstellung. Ein Urteil speziell zu Wachstumsmodellen oder Regressionskoeffizienten wurde nicht gefunden.
- Bei Programmen sind Ideen, Funktionalität, Programmiersprache und Dateiformate nicht geschützt [urhg-2026, § 69a Abs. 2; eugh-2012-c-406-10-sas-institute, Tenor Nr. 1]. Wer aber schöpferische Formulierungen eines Handbuchs übernimmt, kann dessen Urheberrecht verletzen [eugh-2012-c-406-10-sas-institute, Tenor Nr. 3]. Folge: GPL-Code nicht übernehmen, auch nicht übersetzt; aus CC-BY-ND-Dokumentationen keinen Text übernehmen.
- Datenbankwerk nur bei schöpferischer Auswahl oder Anordnung [urhg-2026, § 4]; der Aufwand für das Erzeugen der Daten zählt nicht [eugh-2012-c-604-10-football-dataco, Tenor Nr. 1].
- Datenbankherstellerrecht: Es schützt bei wesentlicher Investition in Beschaffung, Überprüfung oder Darstellung gegen die Übernahme wesentlicher Teile [urhg-2026, §§ 87a, 87b]; Investitionen in die Erzeugung der Daten zählen nicht [eugh-2004-c-203-02-british-horseracing, Tenor Nr. 1]. Ob geschätzte Koeffizienten „erzeugt“ oder „beschafft“ sind, ist nicht entschieden. Die Übernahme ganzer Koeffizientenanhänge ist deshalb das größere Risiko als einzelne Werte.
- CC-Lizenzen gelten nur für tatsächlich bestehende Rechte einschließlich Datenbankrechten [cc-2013-by-nd-4-0-legalcode, Abschn. 1, 2(a)(2), 8(a); cc-2026-faq]. Unter CC BY-ND gilt eine eigene Datenbank, die solche Inhalte aufnimmt, als Bearbeitung [cc-2013-by-nd-4-0-legalcode, Abschn. 4].

Einordnungsregel: **frei übernehmbar**, wenn Gleichungen und Koeffizienten in einer Quelle unter CC BY, CC BY-SA, CC0, dl-de oder einer freizügigen Programmlizenz (BSD, MIT) stehen; **nur Inhalt nachbaubar, rechtlich ungeklärt** bei Verlagsrecht, ND, NC oder fehlender Lizenz und bei GPL-Code (Struktur, Variablen und Größenordnungen in eigenen Worten; ganze Koeffiziententabellen erst nach Prüfung; besser eigene Neuschätzung); **nicht verwendbar**, wenn der Inhalt nur über geschützten Code oder unter Bedingungen zugänglich ist, die Nachbau oder Weitergabe ausschließen.

### Lizenztabelle

| Quelle / Modell | Lizenz Veröffentlichung | Lizenz Programm | Einordnung |
|---|---|---|---|
| Schelhaas u. a. 2018 (Durchmesserzuwachs) | CC BY 4.0 [schelhaas-2018-durchmesserzuwachs-europa, S. 1] | – | frei übernehmbar |
| Sharma u. a. 2019 (h/d) | CC BY 4.0 [sharma-2019-hoehen-durchmesser-verhaeltnis] | – | frei übernehmbar |
| Sharma u. a. 2017 (Kronenansatz) | CC BY [sharma-2017-kronenansatz-fichte-buche] | – | frei übernehmbar |
| Sharma u. a. 2017 (Kronenbreite, Konkurrenzindizes) | CC BY-SA 4.0 [sharma-2017-kronenbreite-fichte-buche, S. 1] | – | frei übernehmbar |
| 4C (PIK) | Dokumente BSD-2 laut README [pik-2018-4c-repositorium] | BSD-2 | frei übernehmbar (Lizenzvermerk) |
| BDAT / rBDAT (FVA BW) | Kublin 2003 nicht gelesen | BSD-2 [vonderach-2025-rbdat] | Code frei übernehmbar (Lizenzvermerk) |
| TapeS (FVA BW), Nachfolger von BDAT | Verlag, alle Rechte vorbehalten [kublin-2013-schaftkurve-bspline] | BSD-2 [vonderach-2025-tapes]; ruft TapeR unter GPL auf [kublin-2023-taper-cran] | Parameter und Rechenregeln übernehmbar, Auswertung der Schaftkurve selbst schreiben |
| NW-FVA-Ertragstafeln 2024 (Datensatz) | CC BY 4.0 [albert-2024-ertragstafeln-datensatz] | et.nwfva MIT | frei übernehmbar |
| BWINPro/TreeGrOSS (Hansen und Nagel 2014) | CC BY-ND 4.0 [hansen-nagel-2014-treegross] | GPL-2 [sourceforge-2013-treegross; nuske-2021-treegrossinr] | nur Inhalt nachbaubar |
| BWinPro-BW (Albrecht u. a. 2011) | keine Angabe [albrecht-2011-bwinpro-baden-wuerttemberg] | GPL | nur Inhalt nachbaubar |
| FABio-Forest | keine Angabe bzw. alle Rechte vorbehalten [boettcher-2018-fabio-waldmodell; pfeiffer-2026-klimasensitive-waldmodellierung, S. 4] | nicht veröffentlicht | nur Inhalt nachbaubar |
| PROGNAUS | Bericht ohne Angabe; Grundlagenartikel Verlag [ledermann-2004-prognaus] | nicht angegeben | nur Inhalt nachbaubar |
| MOSES | ohne Angabe [hasenauer-1994-moses] | nicht gefunden | nur Inhalt nachbaubar |
| SILVA | ohne Angabe [klemmt-2004-silva] | nicht angegeben | nur Inhalt nachbaubar |
| SwissStandSim | „In Copyright – Non-Commercial Use Permitted“ [zell-2018-swissstandsim] | nicht veröffentlicht | nur Inhalt nachbaubar, Koeffizienten nicht übernehmen |
| SIBYLA | – | nichtkommerziell Freeware, kommerziell kostenpflichtig [tuzvo-2026-sibyla] | nicht verwendbar |
| iLand | Grundlagenartikel laut Verlagsangaben CC BY-NC-ND (nicht gelesen) | GPL-3 [tum-2026-iland-repositorium] | nicht verwendbar (Code); Ideen nachbaubar |
| r3PG / 3-PGmix | Grundlagenartikel Verlag | GPL-3 [trotsiuk-2023-r3pg] | nicht verwendbar (Code) |
| ForestElementsR, FeNEU | – | GPL ≥ 3 [biber-2026-forestelementsr; biber-2026-feneu, S. 26] | nicht verwendbar (Code) |
| TapeR | – | GPL ≥ 2 [kublin-2023-taper-cran] | nicht verwendbar (Code) |
| FORMIND | – | keine Lizenz, Weitergabe verboten [formind-2026-download-bedingungen] | nicht verwendbar |
| PICUS | – | nur auf Anfrage [boku-2026-picus] | nicht verwendbar |
| ForClim | – | nicht belegt [isimip-2026-forclim] | vorläufig nicht verwendbar |

## Zahlen

Alle Koeffizienten frei lizenzierter Quellen stehen in `wissen/zahlen/einzelbaummodell.json` (59 Kennzahlen, Präfix `ebm-`). Koeffizientensätze stehen im Feld `koeffizienten`, die Gleichung im Feld `modell`; `wert` ist dort das Bestimmtheitsmaß.

- Durchmesserzuwachs (`ebm-schelhaas-dzuwachs-*`): zehn Artengruppen (Buche, Fichte, Eiche, Kiefer, Douglasie, Tannen, Lärchen, Birken, lang- und kurzlebige Laubbäume). Jährlicher Durchmesserzuwachs in mm = β1·BHD + β2·BHD·ln(BHD) mit BHD in mm; β1 und β2 hängen linear von Bestandesgrundfläche, sozialer Stellung (BHD/Dq − 1) und – bei den zehn übernommenen Gruppen – 3 bis 22 Umweltgrößen ab [schelhaas-2018-durchmesserzuwachs-europa, Gl. 2–4, Tab. 3]. R²* je Art 0,17 (Eiche, Kiefer) bis 0,37 (Douglasie) [ebd., Tab. 4]. Dazu Anwendungsgrenzen (99-%-BHD, z. B. Buche 807 mm, Fichte 635 mm) und mittlere beobachtete Zuwächse (z. B. Buche 3,6, Douglasie 7,2 mm/a) [ebd., Tab. 2].
- Höhe (`ebm-sharma-hd-verhaeltnis`): h/d [m/cm] = b1·exp(−0,1823·√BHD), b1 aus Kronenschicht, Oberhöhe, Oberdurchmesser, relativem Standraum, BHD/Dq und Baumart [sharma-2019-hoehen-durchmesser-verhaeltnis, Gl. 3, Tab. 2].
- Kronenansatz (`ebm-sharma-kronenansatz-*`) und Kronenbreite (`ebm-sharma-kronenbreite-*`) für Fichte und Buche [sharma-2017-kronenansatz-fichte-buche, Gl. 4, Tab. 2; sharma-2017-kronenbreite-fichte-buche, Gl. 9, Tab. 2].
- Licht und Krone aus 4C (`ebm-4c-*`): Extinktionskoeffizient (Buche 0,4, Fichte 0,6, Kiefer 0,6, Eiche 0,5, Birke 0,54, Douglasie 0,3), Schattentoleranzklasse, Höchstalter, Kronenradius = min(a·BHD + b, c) [lasch-born-2019-4c-modellbeschreibung, Tab. A 4].

## Streitpunkte

- **Europäisches gegen regionales Modell:** Schelhaas u. a. empfehlen ihr Modell für großräumige Anwendungen; für kleine Gebiete seien lokale oder nationale Modelle womöglich besser [schelhaas-2018-durchmesserzuwachs-europa, S. 12]. Umgekehrt zeigt das BWinPro-Beispiel, dass auch ein deutsches Regionalmodell in einem anderen Bundesland verzerrt ist und neu geschätzt werden muss [albrecht-2011-bwinpro-baden-wuerttemberg, S. 16]. Für Thüringen gibt es kein frei lizenziertes Regionalmodell; jede Wahl braucht eine Prüfung an Thüringer Daten.
- **Abstandsabhängig oder nicht:** Abstandsabhängige Kronenmodelle erklären etwas mehr Varianz (Kronenansatz R²adj 0,865 gegen 0,849 bei Fichte) [sharma-2017-kronenansatz-fichte-buche, Tab. 2]; Inventurmodelle kommen ohne Baumkoordinaten aus [boettcher-2018-fabio-waldmodell, S. 10]. Für das Spiel liegen Koordinaten ohnehin vor; der Gewinn an Genauigkeit ist aber klein.

## Bedeutung für Waldbesitzer

Waldwachstumssimulatoren sind Werkzeuge für Fachleute; den selbständigen Einsatz im Kleinprivatwald empfehlen selbst die SILVA-Entwickler nicht [klemmt-2004-silva, S. 39]. Für Dauer- und Plenterwälder sind Wiederholungsinventuren der verlässlichere Maßstab als jedes Modell [biber-2026-feneu, S. 28–29].

## Für die Simulation: Modellgerüst

Vorschlag eines eigenen, abstandsunabhängigen Einzelbaummodells im Jahresschritt mit optionalen abstandsabhängigen Größen (eigene Konstruktion; je Teilmodell die Quelle):

| Teilmodell | Vorgeschlagene Quelle | Lizenz | Selbst zu tun |
|---|---|---|---|
| Baumliste | Art, BHD, Höhe, Kronenansatz, Kronenradius, Lage, optional Alter | – | – |
| Konkurrenz | BAL, Bestandesgrundfläche, BHD/Dq [schelhaas-2018-durchmesserzuwachs-europa, Gl. 1]; optional Hegyi im Suchkegel [sharma-2017-kronenbreite-fichte-buche, Gl. 1, 5] | CC BY / CC BY-SA | Kronenkonkurrenz nach dem Prinzip C66 [hansen-nagel-2014-treegross, S. 131–132] nur in eigener Umsetzung |
| Licht im Bestand | Schichtweises Beer-Lambert-Modell mit Blattfläche auf der Kronenschirmfläche (LM2) [lasch-born-2019-4c-modellbeschreibung, Gl. 3.21–3.24]; Extinktion je Art | BSD-2 | Blattfläche je Baum aus Kronengröße ableiten (eigene Annahme oder freie Allometrie suchen) |
| Durchmesserzuwachs | Schelhaas u. a. 2018 | CC BY | Umweltterme je Standort vorab zu Konstanten zusammenfassen; Witterungsterme jährlich aus DWD-Daten; Einheiten an den Referenzkurven der Quelle prüfen; Licht- oder Schichtmodifikator für Unter- und Zwischenstand kalibrieren (Hainich-Plenterdaten, BWI Thüringen); Zuwachs nach unten bei 0 begrenzen |
| Höhe | h/d-Modell [sharma-2019-hoehen-durchmesser-verhaeltnis] mit Höhe = h/d · BHD; Höhe darf nicht sinken | CC BY | Douglasie und Edellaubholz zuordnen (Annahme: Douglasie wie Fichte, Edellaubholz wie Buche); Abgleich mit Oberhöhen der NW-FVA-Tafeln [albert-2024-ertragstafeln-datensatz] |
| Kronenansatz | Sharma 2017 PLoS [sharma-2017-kronenansatz-fichte-buche]; darf nicht sinken | CC BY | Nadelbäume wie Fichte, Laubbäume wie Buche (Annahme), prüfen |
| Kronenbreite | Sharma 2017 SF für Fichte und Buche [sharma-2017-kronenbreite-fichte-buche]; übrige Arten Kronenradius nach 4C [lasch-born-2019-4c-modellbeschreibung, Gl. 2.1] | CC BY-SA / BSD-2 | beide Ansätze für Fichte und Buche gegeneinander prüfen |
| Mortalität | nicht Teil dieser Recherche; Höchstalter aus 4C als Obergrenze [lasch-born-2019-4c-modellbeschreibung, Tab. A 5] | BSD-2 | dichte- und konkurrenzbedingte Mortalität und Störungen selbst kalibrieren (Arbeitsstrang Verjüngung/Mortalität) |
| Einwuchs, Verjüngung | nicht Teil dieser Recherche; Schattentoleranz aus 4C | BSD-2 | Arbeitsstrang Verjüngung/Mortalität |
| Volumen, Sortimente, Biomasse | BDAT über rBDAT [vonderach-2025-rbdat] | BSD-2 | Fortran-Routinen portieren oder als Bibliothek einbinden; Lizenzvermerk mitführen |
| Klima | Witterungsgrößen im Durchmessermodell [schelhaas-2018-durchmesserzuwachs-europa, Anhang 1]; Dürrejahre zusätzlich als Ereignis | CC BY | Witterungsreihen je Standort aus DWD ableiten; Abschlag für Dürrejahre nach `wachstumsmodelle-ertragstafeln.md` |

Rechenaufwand: Für einen Standort sind die Umweltterme konstant; je Baum und Jahr bleiben eine Handvoll Multiplikationen. Damit sind tausende Bäume je Hektar im Browser rechenbar (eigene Abschätzung).

## Offene Fragen

- WEHAM: Zuwachsfunktionen und deren Lizenz (Thünen Report 59, 2018) nicht gelesen, Bot-Schutz. Ebenso der BWI-Methodenband 2017 mit Einheitshöhenkurve und BWI-Wachstumsfunktionen.
- BWINPro-S, „W+“ (FVA), WaldPlaner: keine Lizenz- oder Bezugsseite gefunden. ForClim und LandClim: Programmlizenz nicht belegt.
- Einheiten der Umweltgrößen im Schelhaas-Modell: Eine Probe mit geschätzten Mittelwerten ergab je nach angenommener Temperatureinheit der Klimagrößen unplausible Zuwächse; vor der Verwendung mit den Referenzkurven der Zusatzdatei 3 der Quelle abgleichen.
- Frei lizenzierte Biomasse-Funktionen für deutsche Baumarten außerhalb von BDAT (Vonderach u. a. 2018 nicht gelesen, Bot-Schutz beim Repositorium).
- Freie Kronen- und Kronenansatzmodelle für Kiefer, Eiche, Douglasie, Tanne, Lärche, Edellaubholz und Birke.
- Prüfung des Gerüsts an Thüringer Daten (Hainich-Plenterflächen, BWI-Traktecken Thüringen).
