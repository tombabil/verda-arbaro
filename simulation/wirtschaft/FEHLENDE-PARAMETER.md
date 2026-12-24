# Fehlende Parameter des Wirtschaftsmoduls

Stand: 22.12.2026 (Stand 10; SVLFG nach Satzungsformel, Personalkosten großer Betriebe). Das Modul holt jede Zahl über ihre Kennung: zuerst aus dem Parametersatz
`simulation/parameter/thueringen.json`, sonst aus den Kennzahlen der Wissensbasis, Spielannahmen nur aus
`annahmen.json`. Welche Kennung woher kam, steht nach jedem Lauf in `zahlen.protokoll` bzw. im Feld
`verwendeteZahlen` des Jahresabschlusses.

## A. Belegte Kennzahlen, die das Modul nutzt, die aber nicht im Parametersatz stehen

Sie sind belegt (Wissensbasis), werden aber am Parametersatz vorbei gelesen. Zur Übernahme in den Parametersatz
vorgeschlagen (Block in Klammern):

| Kennung(en) | Verwendung | Vorschlag Block |
|---|---|---|
| `wm-holzverkauf-st-{fichte, kiefer, douglasie, laerche, buche, eiche, esche, birke}` (auch ahorn, hainbuche, roterle, pappel vorhanden) | Preise je Güte und Stärkegruppe, Güteanteile, Energieholzanteil | 5_ernte_erloes (als Tabellenparameter) |
| `wm-avzb-rindenabzug`, `wm-avzb-laengenuebermass`, `avzb-raumuebermass` | Rindenabzug, Übermaß (Ernteverlust) | 5_ernte_erloes |
| `wm-destatis-nvd-anteil-raumholz-{fichte, kiefer, buche, eiche}` (Stand 3) | nicht verwertetes Derbholz (Ernteverlust) | 5_ernte_erloes |
| ~~`wm-th-stammholzausbeute-{fichte, kiefer, buche, eiche}`~~ (Stand 4; laut Gegenprüfung veraltet, ab Stand 5 nicht mehr gelesen; Werte jetzt in `sa-stammholzausbeute`, Abschnitt B) | – | Kennzahlen in der Wissensbasis auf 85,1 / 91,1 / 62,6 / 100 % nachführen oder streichen |
| `rvr-staerkeklasse-{1b, 2a, 3a, 3b, 5, 7}` | Stärkeklassengrenzen (1a, 2b, 4, 6 sind schon im Satz) | 5_ernte_erloes |
| `ebm-sharma-kronenansatz-buche` | Kronenansatz, Ende des Laubholz-Stammholzes | Einzelbaummodell / Kern |
| `wm-hf-gesamtkosten-sv-{0-13, 0-31, 0-47, 0-77, 1-2}`, `ve-hf-unternehmerzuschlag` | Harvesterkosten nach Stückmasse | 5_ernte_erloes |
| `wm-hf-dienstleistungssatz-harvester-2023`, `wm-hf-lohnkosten-je-mas-2011`, `ve-hf-maschinenkosten-{harvester, forwarder}`, `ve-hf-leistung-{harvester, forwarder}-sv-*` | Preisanpassung der Harvestertafel (Untergrenze), Rückeanteil | 5_ernte_erloes |
| `hk-hf-lohnkosten-je-mas-tragschlepper-2011` (Stand 6; ersetzt `sa-hf-lohnkosten-tragschlepper`) | Rückeanteil | 5_ernte_erloes |
| `hk-kostenindex-holzernte-{motormanuell-2004, koenigsbronner-2007, hangvollernter-2008, starkholz-hang-2012, mittelblock-2016}-2023` (Stand 6; ersetzt `sa-fva-kostenstand`) | Kostenstand 2023 der FVA-Sätze, mit Spanne | 5_ernte_erloes |
| `hk-rueck-forwarder-mehrkosten-je-100m-ebene`, `hk-rueck-forwarder-mehrzeit-je-100m-steil-2007` (Stand 6) | Zuschlag Rückeentfernung (eben; Obergrenze steil) | 5_ernte_erloes |
| `th-pferd-mittelblock-brieger` (Stand 6) | Obergrenze der Spanne Pferd | 5_ernte_erloes |
| `erntekosten-fva-motormanuell-schwachholz`, `erntekosten-fva-koenigsbronner-harvester`, `ve-fva-kosten-hangvollernter`, `erntekosten-fva-harvester-mittelblock`, `erntekosten-fva-starkholz-hang-motormanuell`, `ve-fe-gassen-hangneigung-max` | Harvester außerhalb der Tafel, Hangzuschlag | 5_ernte_erloes |
| `wm-gueteanteile-st-{fichte, kiefer, douglasie, laerche, buche, eiche, esche, pappel}` | Güteanteile je Stärkegruppe | 5_ernte_erloes (als Tabellenparameter) |
| `holzpreisindex-*`, `pk-holzpreisindex-*` | Marktzustand (nur auf Verlangen) | 5_ernte_erloes |
| `ve-hang-grenze-radmaschinen`, `ve-seil-einsatz-hangneigung`, `ve-pferd-grenze-bhd` | Verfahrenswahl, Einsatzgrenzen | 5_ernte_erloes |
| `alltag-befoersterung-betrieb-{0-5-3ha, 10-50ha, 50-100ha, 100-200ha, 200-500ha, 500-1000ha, ueber-1000ha}` | Betreuungsstaffel (nur 3–10 ha ist im Satz) | 6_betriebskosten |
| `alltag-svlfg-bundesmittel-quote-2025`, `alltag-svlfg-bundesmittel-untergrenze` | SVLFG-Beitrag nach Bundesmitteln | 6_betriebskosten |
| `alltag-svlfg-ber-je-ha-spanne` (Stand 10: Satzungsformel 5–100 ha in der Anmerkung, Koeffizienten in `sa-svlfg-ber-formel`), `alltag-svlfg-hebesatz-2025`, `alltag-svlfg-grundbeitrag-max-2025` (Grundbeitrag über 87,5 BER) | SVLFG-Beitrag über 5 ha | 6_betriebskosten (die Spanne steht dort heute nur als Alternative zu `svlfg_ber_je_ha_bis_5ha`) |
| `bt-akh-pw-{unter-500, 500-1000, ab-1000}`, `bt-lohnkosten-stunde`, `bt-gehaltsanteil-pw-{200-500, 500-1000, ab-1000}`, `bt-aufwand-pw-{200-500, 500-1000, ab-1000}` (Stand 10, Datei `betrieb-organisation.json`) | `personalkosten()` großer Betriebe (nur Auskunft) | 6_betriebskosten |
| `pk-foerderung-sn-pflanze-*` (9 Kennungen) | Ersatz für Thüringer Pflanzkosten (Spielannahme `sa-pflanzkosten-ersatz-sachsen`) | 6_betriebskosten, sobald Thüringer Werte fehlen bleiben |
| `kpw-by-eigenlohn-satz` | Lohnsatz für Arbeitszeitbedarf | 6_betriebskosten |
| `ve-weg-dichte-privatwald-sachsen` | Ersatz-Wegedichte | 6_betriebskosten |
| `foerderung-th-wildlinge`, `foerderung-th-hordengatter`, `ve-foerderung-th-staebe`, `th-foerderung-bodenschonend-satz`, `kwm-laufzeit` | Förderregeln | 10_naturschutz_foerderung |
| `wm-frl-th-*` (14 Kennungen: Zweckbindung, Abnahmezeiträume, Kultursicherungsjahre, NV-Höchstfläche, Befristung bodenschonend, Bagatellgrenzen, Bodenverwundung NV, Sätze für standortheimisches Pflanzgut und strukturschwache Wegebaugebiete) | Förderregeln (Antragspflicht, Fristen) | 10_naturschutz_foerderung |

Nur in den Prüfungen genutzt (Vergleichswerte, keine Rechengrößen): `wm-sortentafel-*`, `wm-efm-vfm-verhaeltnis`,
`th-db1-staatswald-{2014–2017, 2022–2024}`, `tbn-*-privatwald-*-2024`, `tbn-reinertrag1-privatwald-{2020, 2022}`,
`kpw-by-aufwand-*-2024-ohne-eigenlohn`, `pefc15-anteil-*-bwi3`, `pk-erntekosten-th-baggerharvester-stehend-2025`,
`wm-mindestzopf-*`, `wm-rotfaeule-*`, `wm-buche-rotkernfrei-grosskronig` (Belege der Spielannahmen), `erntekosten-fva-harvester-mittelblock`, `erntekosten-fva-harvester-mit-vorruecken`,
`hk-hf-systemkosten-{harvester, tragschlepper}-2011` (Stand 6),
`alltag-svlfg-beitrag-beispiel-{1ha, 10ha, 50ha}`, `rn-kosten-grundsteuer-a-beispiel-10ha-thueringer-gebirge`,
`wm-th-stammholzanteil-*-2013-2022`, `wm-th-pw-stammholzanteil-*-normaljahre`, `wm-bwi-th-nutzung-bhd-verteilung` (Einstellung und Prüfung der Stammholzausbeute),
`wm-tbn-pw-*-erntekostenfrei-2024`, `wm-tbn-pw-gemischt-{stockverkauf, holzernte-osw, erloes-selbstwerber}-2024` (Stand 4; `erloes-selbstwerber` seit Stand 7 Standard-Stockpreis),
`vb-sm-zaun-{graf, rueckbau-graf, scherenzaun-gesamt-by, kosten-gesamt-lwf, kosten-abbau-lwf}`, `vb-sm-huelle-{ventex-mit-stab, aufbau, abbau-entsorgung, gesamt-graf, rueckbau-graf}`,
`vb-sm-wuchshuelle-preis-holz-2021`, `vb-sm-wuchshilfe-kosten-gesamt-lwf`, `vb-sm-hordengatter-{fva, kosten}` (Schutzkosten, Stand 7),
`foerderung-th-lp-*`, `bvei-wum-th-{baumarten, niedermittelwald}`, `kal-frist-foerderung-*`, `kal-frist-kwm-folgeantrag` (Förderung, Stand 7),
`pk-brennholz-th-*`, `pk-brennholz-th-selbstwerbung-ersparnis` (Stockpreisauskunft, Stand 7). Die Kennzahlen der Kostenblöcke
(`kostenbloecke.js`) werden nur ausgegeben, nicht gerechnet; eine Übernahme in den Parametersatz lohnt erst mit einer Spielmechanik.

Nur Vergleich in `personalkosten()` (Stand 10): `bt-verwaltung-pw-{unter-500, 500-1000, ab-1000}`, `bt-vak-je-betrieb-2012`.

Seit Stand 9 rechnet `jagdkosten()` mit einem Teil davon, gelesen aus den Kennzahldateien (nicht im Parametersatz):
`re-ansitz-kombisitz-material`, `bw-kanzel-faustpreis`, `bw-kanzel-{holz, stahl}-{herstellerpreis, afa}`,
`bw-kanzel-fahrbar-preis`, `bw-offener-sitz-faustpreis`, `bw-leiter-faustpreis`, `bw-drueckjagdbock-eigenbau-material`,
`ja-bj-drueckjagdbock-preis`, `go-bock-kaufpreis`, `re-kirr-futterkosten-jahr-th-max`, `jv-hund-meute-tagessatz`,
`jv-drueckjagd-teilnehmerbeitrag-nrw`, `tn-teilnehmerbeitrag`; nur Hinweis oder Vergleich: `ja-bj-schuetzengeld-thueringenforst-2013`,
`ja-bj-teilnahme-hessenforst-hochwild`, `ja-bj-kosten-je-jagd-offenburg`. Alle sind Schätzungen oder regional; eine
Übernahme in den Parametersatz (Thüringen) setzt Thüringer Werte voraus.

Nicht belegt (Stand 9, `jagdkosten()` rechnet sie nicht): Aufstellen eines gekauften Drückjagdbocks, Verpflegung und
Organisation einer Gesellschaftsjagd jenseits des Hundegelds, Wildbretverwertung der Strecke, Kosten einer
Niederwild-Treibjagd für den Veranstalter, tatsächliche Kirrfuttermenge in Thüringen (Bayern: 81 kg je Kirrung und Jahr).

## B. Zahlen, für die es keinen Beleg gibt (heute Spielannahme)

| Lücke | heute | Spielannahme |
|---|---|---|
| Holzpreise Thüringen nach Güte und Stärkeklasse | Sachsen-Anhalt 2022–2024 | (Daten, keine Annahme; Übertragbarkeit offen) |
| Gütesortierung am Einzelbaum (Anteil A/B/C/D je Baum nach Astigkeit, Wuchsform, Alter) | Güteanteile eines Landesbetriebs je Stärkegruppe | `sa-gueteanteile-staerkegruppe`, `sa-gueteanteile-verkaufsmengen` |
| Mindestzopf und Längen der Thüringer Abnehmer | Praxisspanne 13–18 cm o. R. aus Bayern und einem Sägewerk | `sa-mindestzopf-stammholz` |
| Gütewirkung von Käfer-, Dürre-, Bruch-, Brandholz (Anteile je Güte im Schadholz) | Zuordnung nach RVR-Merkmalen | `sa-schadholz-guete` |
| Häufigkeit und Höhe der Rotfäule bei Fichte (Thüringen) | Merkmal von außen, Erdstück 3 m | `sa-rotfaeule-erdstueck` |
| Rotkernanteil Buche über 70 cm (Thüringen) | 30 % rotkernfrei (BW 2002) | `sa-buche-rotkern-starkholz` |
| Regionaler Preisabschlag bei Kalamität und Marktüberlastung | bundesweiter Erzeugerpreisindex | `sa-marktindex-sorten`, `sa-marktzustand-kalamitaetsjahr` |
| Welche maßgerechten Abschnitte kein Stammholz werden (Anteil nach Durchmesser, Güte, Fäule, Schadholz, Absatz; Thüringen) | fester Anteil je Holzartengruppe, eingestellt an der Thüringer Einschlagsstatistik (Stand 5: 85,1 / 91,1 / 62,6 / 100 %) | `sa-stammholzausbeute` |
| Grenze Industrie-/Energieholz | Verkaufsmengen | `sa-energieholzanteil-verkaufsmengen` |
| Schwächste Stammholzklasse je Art | aus Verkaufsmengen je Klasse mit Schwelle 5 % abgelesen | `sa-stammholz-mindestklasse` |
| Stockhöhe | 0,3 m | `sa-stockhoehe` |
| Abschnittslänge | 5 m | `sa-abschnittslaenge` |
| Kronenansatz Eiche, Edel- und Weichlaubholz | Buchenkoeffizienten | `sa-laub-stammholz-bis-kronenansatz` |
| Preise Tanne, ALH, ALN; Rindenabzug Lärche | Ersatzarten | `sa-artzuordnung` |
| Pflanzkosten Thüringen (Lücke 27 im Parametersatz) | sächsische Förder-Festbeträge | `sa-pflanzkosten-ersatz-sachsen` |
| Kosten Bodenvorbereitung und Ausbringen der Saat | Thüringer Förderpauschalen | `sa-pauschale-als-kosten` |
| Harvesterkosten nach Stückmasse, aktueller Preisstand (Thüringen, Deutschland); Kostenindex 2011 → 2023 der vollmechanisierten Ernte | Bayern 2011 × Faktor zwischen Marktbeleg (österreichischer Satz 2023 / Satz 2011, 1,10) und Index bei gleicher Leistung (1,32, nur Eintragstext); Mitte 1,21 | `sa-harvester-preisanpassung` (Stand 6: Obergrenze) |
| Heutige motormanuelle Unternehmersätze (Thüringen) | FVA-Sätze mit Kostenstand 2004 × Kostenindex 1,52 (Kennzahl, Schätzung) | – (Stand 6: `sa-fva-kostenstand` entfallen) |
| Kosten motormanueller Schwachholzernte nach Stückmasse | fester Satz 83,60 €/Fm (FVA 55 €/Fm, Kostenstand 2004, × 1,52) | `sa-harvester-geltungsbereich` |
| Forwarderleistung nach Rückeentfernung am Hang; Hangneigungsklassen | eben 4 % je 100 m belegt; befahrbarer Hang 10 %, steil 20 % nach Eintragstext; Klassengrenzen 10 / 20 % eigene Wahl | `sa-erntekosten-zuschlaege` |
| Pferdeverfahren auf Kostenstand 2023 | 39 €/Efm nach Eintragstext (36 € von 2022 fortgeschrieben, ohne Herleitung) | `sa-pferd-kostenstand` (Stand 6) |
| Kostenindex 2023 → 2025 für Gebirgsharvester | nicht vorhanden; Satz bleibt auf Kostenstand 2025 | – |
| Kostenindex für Kultur-, Schutz-, Wege- und Fixkosten | nicht vorhanden; Sätze mit dem Stand ihrer Quelle (README, „Kostenstand je Größe“) | – |
| Anteil Stellvertreter-Fehler bei anderen Klassenbreiten | gemessen nur für 1 cm / 1 m | `sa-stellvertreter-hieb` |
| Kosten Seilkran, Gebirgsharvester, Pferd nach Stückmasse | feste Sätze | – |
| Durchmessergrenze Schwachholz motormanuell | 20 cm | `sa-motormanuell-schwachholz-bhd` |
| Unternehmerstundensätze Thüringen | bayerischer Eigenlohn | `sa-lohnsatz-eigenlohn` |
| Wegedichte Kleinprivatwald Thüringen (belegt nur Privatwald gesamt, 14 lfm/ha mit nicht dauerhaft nötigen Wegen, `th-wegedichte-privat`) | Sachsen, 8 lfm/ha | `sa-wegedichte-ersatz` |
| Unternehmerpreise schwaches Nadelholz nach Stückmasse, kleine Hiebe im Privatwald | 28 €/Fm (19–40) zwischen Vergaben anderer Länder und dem Thüringer Messfall | `sa-harvester-schwachholz` |
| Nutzungssatz (Hiebsatz) je Betrieb für den SVLFG-Beitrag über 100 ha; die Formel ist seit 23.12.2026 belegt (`nhb-svlfg-*`) | 5 Fm/ha, Spanne 4–7,2; Eingabe `nutzungssatz` | `sa-svlfg-ber-ueber-100ha` |
| SVLFG-Formel und Grundbeitragsfaktor als Kennzahl-Felder (belegt, nur als Text) | Zahlenträger | `sa-svlfg-ber-formel`, `sa-svlfg-grundbeitrag` |
| Bundesmittel-Kappung (20.000 €) und -Ausschluss (über 50.000 €) | nicht gerechnet (Steckbrief `svlfg-2026-beitrag-lbg-2025`, keine Kennzahl; erst weit über 1.600 ha erreichbar) | – |
| SVLFG für vertraglich stillgelegten Wald (0,1000 BER/ha, `alltag-svlfg-ber-stillgelegt`) | nicht gerechnet; wie er mit der degressiven Formel zusammenwirkt, ist nicht belegt | – |
| Grünland- und Ackerzahlen der Offenflächen; Zuordnung von Blößen und Lichtungen im Kataster (Bewertungsfaktoren seit 23.12.2026 belegt, `nhb-grst-*`) | nur auf Angabe (`nichtwald`), Zahl 40; der Betrieb ordnet seine Offenflächen selbst zu (`sa-grundsteuer-offenflaechen` dort) | `sa-grundsteuer-nichtwald` |
| Personalbedarf unter 200 ha (Jahresstunden je Kraft seit 23.12.2026 belegt) | nicht gerechnet | `sa-personal-tbn-klassen` |
| Beitrag Thüringer Forstbetriebsgemeinschaften | FBG Vogtland | `sa-fbg-beitrag-ersatz` |
| Holzverkaufsprovision (Standardsatz) | muss von außen kommen | – |
| Antragsweg Waldumweltmaßnahmen | Auszahlungsantrag mit dem Sammelantrag; Erstanträge seit 2026 nicht möglich (eine Quelle, nicht gegengeprüft) | `sa-foerderung-programmstand-2026` |
| Bagatellgrenzen KWM/Waldumwelt | nicht hinterlegt | – |
| Landesprogramm Extremwetter: Besitzgrenze, Laufzeit, Fichtenhöchstanteil, Einzelschutz ab 1,80 m | nur Eintragstext | `sa-foerderung-programmstand-2026` |
| Stockpreis Thüringen, nach Sortiment und Baumart | TBN-Mittel Selbstwerberholz 2024, einheitlich | `sa-stockverkauf` |
| Zaunkosten Thüringen, Kostenstand heute (Rotwildzaun seit 22.12.2026 als Schätzung über `nl-zaun-rot-zu-reh-faktor`) | Graf 2020 (netto), Spanne bis LWF 2022 | `sa-zaun-kosten` |
| Einzelschutz mit Auf- und Abbau, heutiger Preisstand | Helfenstein 2016 (brutto) | `sa-einzelschutz-kosten` |
| Hordengatter | FVA 2021 (Schätzung) | `sa-hordengatter-kosten` |
| Waldbewertung junger Bestände: Umtriebszeit, Abtriebswert im Umtriebsalter, Kulturkosten (Alterswertfaktoren 2019 vorhanden) | Vermögen mit Abtriebswert; `bestandeswert` als Auskunft | `sa-abtriebswert-vereinfacht`, `sa-alterswertfaktor` |

## Ergänzung 23.12.2026 (Zusatzmodule, Erntezeit, Bestandeswert)

Belegt, aber nicht im Parametersatz: `hk-hf-systemkosten-tragschlepper-2011`, `hk-cremer-stundensatz-forstspezialschlepper-2008`,
`hk-lwf-gesamtlohnkosten-koerperschaftswald-bayern-2024` (Kostenvergleich der Erntezeit), `ve-mm-leistung-schlepper-bhd-{15, 20, 25, 30, 35}`, `ve-fva-produktivitaet-gebirgsharvester` (Erntezeit ohne Zusatzmodul);
Vorschlag Block 5_ernte_erloes.

Nicht belegt:

- Arbeitszeiten der Holzernte in Thüringen je Verfahren und Stückmasse; Pferderückung außerhalb von Stangenholz.
- Maße einer üblichen Seillinie in Thüringen (Länge, Stützen, Fläche je Aufstellung).
- Umtriebszeiten, Kulturkosten und Abtriebswerte im Umtriebsalter, wie sie Thüringer Gutachter ansetzen; Abschläge vom
  Bestandeswert auf den Marktpreis.

## Ergänzung 23.12.2026 (Nachrecherche Holz und Betriebswirtschaft)

Belegt, aber nicht im Parametersatz: `nh-harvester-mas-*`, `nh-forwarder-mas-*`, `nh-motormanuell-h-je-efm-*`, `nh-erntekosten-nds-*`
(Vorschlag Block 5_ernte_erloes); `nhb-svlfg-*`, `nhb-grst-*`, `nhb-jahresstunden-*`, `nhb-stunden-je-ak-waldarbeiter-pw`,
`nhb-ak-je-betrieb-pw-*`, `nhb-nutzung-pw-100-200ha` (6_betriebskosten); `nhb-kirrmenge-je-kirrung`.

Nicht belegt:

- Unternehmerpreise der Holzernte in Thüringen nach Durchmesser; Harvesterleistung im schwachen Holz außer einem Hieb.
- Arbeitszeit für Laubholz bis 35 cm BHD (Belege von 0,12 bis 0,9 h/Efm).
