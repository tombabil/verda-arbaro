# Fehlende Parameter des Wirtschaftsmoduls

Stand: 19.12.2026. Das Modul holt jede Zahl über ihre Kennung: zuerst aus dem Parametersatz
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
| `rvr-staerkeklasse-{1b, 2a, 3a, 3b, 5, 7}` | Stärkeklassengrenzen (1a, 2b, 4, 6 sind schon im Satz) | 5_ernte_erloes |
| `ebm-sharma-kronenansatz-buche` | Kronenansatz, Ende des Laubholz-Stammholzes | Einzelbaummodell / Kern |
| `wm-hf-gesamtkosten-sv-{0-13, 0-31, 0-47, 0-77, 1-2}`, `ve-hf-unternehmerzuschlag` | Harvesterkosten nach Stückmasse | 5_ernte_erloes |
| `ve-hang-grenze-radmaschinen`, `ve-seil-einsatz-hangneigung`, `ve-pferd-grenze-bhd` | Verfahrenswahl, Einsatzgrenzen | 5_ernte_erloes |
| `alltag-befoersterung-betrieb-{0-5-3ha, 10-50ha, 50-100ha, 100-200ha, 200-500ha, 500-1000ha, ueber-1000ha}` | Betreuungsstaffel (nur 3–10 ha ist im Satz) | 6_betriebskosten |
| `alltag-svlfg-bundesmittel-quote-2025`, `alltag-svlfg-bundesmittel-untergrenze` | SVLFG-Beitrag nach Bundesmitteln | 6_betriebskosten |
| `pk-foerderung-sn-pflanze-*` (9 Kennungen) | Ersatz für Thüringer Pflanzkosten (Spielannahme `sa-pflanzkosten-ersatz-sachsen`) | 6_betriebskosten, sobald Thüringer Werte fehlen bleiben |
| `kpw-by-eigenlohn-satz` | Lohnsatz für Arbeitszeitbedarf | 6_betriebskosten |
| `ve-weg-dichte-privatwald-sachsen` | Ersatz-Wegedichte | 6_betriebskosten |
| `foerderung-th-wildlinge`, `foerderung-th-hordengatter`, `ve-foerderung-th-staebe`, `th-foerderung-bodenschonend-satz`, `kwm-laufzeit` | Förderregeln | 10_naturschutz_foerderung |
| `wm-frl-th-*` (14 Kennungen: Zweckbindung, Abnahmezeiträume, Kultursicherungsjahre, NV-Höchstfläche, Befristung bodenschonend, Bagatellgrenzen, Bodenverwundung NV, Sätze für standortheimisches Pflanzgut und strukturschwache Wegebaugebiete) | Förderregeln (Antragspflicht, Fristen) | 10_naturschutz_foerderung |

Nur in den Prüfungen genutzt (Vergleichswerte, keine Rechengrößen): `wm-sortentafel-*`, `wm-efm-vfm-verhaeltnis`,
`th-db1-staatswald-2024`, `erntekosten-fva-harvester-mittelblock`, `erntekosten-fva-harvester-mit-vorruecken`,
`alltag-svlfg-beitrag-beispiel-{1ha, 10ha, 50ha}`, `rn-kosten-grundsteuer-a-beispiel-10ha-thueringer-gebirge`.

## B. Zahlen, für die es keinen Beleg gibt (heute Spielannahme)

| Lücke | heute | Spielannahme |
|---|---|---|
| Holzpreise Thüringen nach Güte und Stärkeklasse | Sachsen-Anhalt 2022–2024 | (Daten, keine Annahme; Übertragbarkeit offen) |
| Gütesortierung am Einzelbaum (Anteil A/B/C/D je Baum und Stärke) | Güteanteile eines Landesbetriebs über alle Stärken | `sa-gueteanteile-verkaufsmengen` |
| Grenze Industrie-/Energieholz | Verkaufsmengen | `sa-energieholzanteil-verkaufsmengen` |
| Schwächste Stammholzklasse je Art | aus Verkaufsmengen je Klasse mit Schwelle 5 % abgelesen | `sa-stammholz-mindestklasse` |
| Stockhöhe | 0,3 m | `sa-stockhoehe` |
| Abschnittslänge | 5 m | `sa-abschnittslaenge` |
| Kronenansatz Eiche, Edel- und Weichlaubholz | Buchenkoeffizienten | `sa-laub-stammholz-bis-kronenansatz` |
| Preise Tanne, ALH, ALN; Rindenabzug Lärche | Ersatzarten | `sa-artzuordnung` |
| Pflanzkosten Thüringen (Lücke 27 im Parametersatz) | sächsische Förder-Festbeträge | `sa-pflanzkosten-ersatz-sachsen` |
| Kosten Bodenvorbereitung und Ausbringen der Saat | Thüringer Förderpauschalen | `sa-pauschale-als-kosten` |
| Harvesterkosten nach Stückmasse, aktueller Preisstand | Bayern 2011 | `sa-harvester-preisstand-2011` |
| Kosten Seilkran, Gebirgsharvester, Pferd nach Stückmasse | feste Sätze | – |
| Durchmessergrenze Schwachholz motormanuell | 20 cm | `sa-motormanuell-schwachholz-bhd` |
| Unternehmerstundensätze Thüringen | bayerischer Eigenlohn | `sa-lohnsatz-eigenlohn` |
| Wegedichte Kleinprivatwald Thüringen | Sachsen | `sa-wegedichte-ersatz` |
| SVLFG-Berechnungseinheiten über 5 ha | Satz bis 5 ha | `sa-svlfg-ber-ueber-5ha` |
| Beitrag Thüringer Forstbetriebsgemeinschaften | FBG Vogtland | `sa-fbg-beitrag-ersatz` |
| Holzverkaufsprovision (Standardsatz) | muss von außen kommen | – |
| Antragsweg Waldumweltmaßnahmen | nicht hinterlegt | – |
| Bagatellgrenzen KWM/Waldumwelt | nicht hinterlegt | – |
| Waldbewertung junger Bestände (Alterswertfaktoren) | Abtriebswert | `sa-abtriebswert-vereinfacht` |
