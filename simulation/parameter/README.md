# Parametersatz Thüringen

Dieser Ordner enthält die Zahlen, mit denen der Simulationskern für den Thüringen-Ausschnitt rechnet. Der Kern rechnet in Jahresschritten, zuerst einen Bestand auf einem Standort, später mehrere. Jede Zahl verweist auf eine Kennzahl in `wissen/zahlen/`.

## Dateien

- `thueringen.json`: der Parametersatz, gegliedert in elf Blöcke.
- `LUECKEN.md`: was fehlt oder nur als Ersatz vorliegt, nach Dringlichkeit.
- Prüfwerkzeug: `python3 werkzeuge/pruefe_parameter.py`.

## Aufbau

Je Parameter stehen in `thueringen.json`:

| Feld | Bedeutung |
|---|---|
| `schluessel` | stabiler deutscher Name in snake_case |
| `wert` / `spanne` | Zahl oder [von, bis], unverändert aus der Kennzahl |
| `einheit`, `bezugsjahr`, `quelle`, `status` | aus der Kennzahl übernommen |
| `kennzahl` | Kennung der Kennzahl in `wissen/zahlen/` |
| `guete` | A, B oder C (siehe unten) |
| `alternativen` | Kennungen anderer Kennzahlen für dieselbe Größe |
| `hinweis` | Begründung der Wahl, Einschränkungen, Ergebnis der Prüfung am Original |

Einziger Rechenwert ohne Kennzahl ist der Zeitschritt (1 Jahr).

## Auswahlregel

Gab es mehrere Kennzahlen für eine Größe, galt diese Reihenfolge:

1. Thüringen vor Bund vor anderem Land.
2. belegt vor umstritten vor Schätzung.
3. Amtliche Stelle oder Forschungsanstalt vor Fachpresse.
4. Neueres Bezugsjahr vor älterem.

Abweichungen von der Regel:

- **Holzpreise nach Sortiment.** Thüringer Sortimentspreise gibt es nur für 2013 (PEFC-Waldbericht 2015). Ein Preisniveau von 2013 ist für einen Start 2026 unbrauchbar. Deshalb stehen die Sortimentspreise aus Sachsen-Anhalt (Mittel 2022–2024) im Satz, mit Güte C. Die Thüringer Werte 2013 sind als Alternativen genannt. Der Thüringer Mittelerlös 2024 (64,14 €/Fm) dient als Kalibrierwert.
- **Fristen und Vorgaben aus dem Staatswald.** Für Privatwald gilt das Gesetz (Wiederaufforstung 6 Jahre), nicht die Dienstordnung (3 Jahre). Werte der DO Waldbau sind dort gewählt, wo das Gesetz schweigt (Z-Bäume, Wuchsklassen, Pflanzenzahlen). Für Privatwald sind sie Richtwerte.
- **Zuwachskorrektur und Umtriebszeiten.** Thüringer Werte fehlen. Sachsen-Anhalt (Klimakorrektur) und Bayern (Umtriebszeiten Fichte, Eiche, Douglasie) sind Ersatz mit Güte C.

## Gütestufen

- **A**: Thüringer Wert, belegt und am Original geprüft.
- **B**: belegt, aber nicht thüringenspezifisch (Bund, Nachbarland, Forschungsanstalt) oder nicht am Original geprüft.
- **C**: Schätzung, umstritten oder Ersatzwert aus einem anderen Land bzw. einer Modellannahme.

## Zahl der Parameter je Block und Güte

| Block | A | B | C | Summe |
|---|---|---|---|---|
| 1 Standort und Klima | 2 | 15 | 2 | 19 |
| 2 Wachstum und Ertrag | 8 | 9 | 6 | 23 |
| 3 Baumartenwahl | 4 | 14 | 0 | 18 |
| 4 Waldbauliche Eingriffe | 12 | 31 | 1 | 44 |
| 5 Holzernte und Erlöse | 5 | 18 | 14 | 37 |
| 6 Betriebskosten | 14 | 10 | 5 | 29 |
| 7 Bodenmarkt | 1 | 19 | 1 | 21 |
| 8 Jagd und Wild | 4 | 10 | 3 | 17 |
| 9 Risiken | 5 | 19 | 2 | 26 |
| 10 Naturschutz und Förderung | 11 | 10 | 2 | 23 |
| 11 Klimaszenarien | 0 | 11 | 1 | 12 |
| **Summe** | **66** | **166** | **37** | **269** |

In Block 1 ist der Rechenwert „Zeitschritt“ unter C mitgezählt.

## Prüfung

**Gegen Steckbrief und Eintrag.** Alle 268 Parameter mit Kennzahl wurden maschinell gegen den Steckbrief und die Einträge gelesen, die dieselbe Quelle zitieren. 258 Zahlen stehen dort im Text. Die übrigen zehn stehen nur in der Kennzahl selbst, mit Herleitung in deren Anmerkung:

- eigene Auszählung oder Rechnung: `baw-anteil-hba-fi-kb34` (11 von 27 Zuordnungseinheiten), `kauf-imb-wald-th-2025-flaeche-je-vertrag` (1.885,8 ha ÷ 1.067 Verträge), `jagd-streckendichte-rehwild-th-gjb-ejb`;
- im Eintrag gerundet: `kauf-imb-wald-th-2025-perzentile` (Eintrag 0,22–1,42 EUR/m²);
- nur in der Anmerkung der Kennzahl: `grundflaeche-buchenplenterwald-ziel-th`;
- nicht im Eintrag, aber am Original bestätigt: `wt-verbiss-alle` (18,6 %);
- Ensemble-Werte des DWD-Klimaatlas ohne Textbeleg: `cmip6-th-niederschlag-jahr-2021-2050`, `cmip6-th-niederschlag-jahr-2071-2100`, `cmip6-th-niederschlag-sommer-2031-2060`, `cmip6-th-niederschlag-sommer-2071-2100`.

**Am Original.** Am 2026-12-19 wurden 19 frei erreichbare Originale geladen und 115 gewählte Werte darin gesucht. 104 Werte fanden sich im Text, darunter zwei durch Nachrechnen der 30-jährigen Mittel aus der DWD-Zeitreihe (8,71 °C; 720,6 mm). Geprüft wurden unter anderem BWI 4 Thüringen (Zuwachs, Vorrat, Nutzung, Totholz, Alter), Geschäftsbericht 2024 ThüringenForst (64,14 €/Fm Erlös, 27,68 €/Fm Erntekosten), alle Förderpauschalen der Richtlinie 2025, die Holzpreisstatistik Sachsen-Anhalt, die NW-FVA-Ertragstafeln (dGZ100, Zielstärken), die FVA-Bewertungsmatrix, die DO Waldbau 2015, die 5. DVO ThürWaldG (Kostenbeiträge), das Grunderwerbsteuergesetz Thüringen, die SVLFG-Risikofaktoren, die FFH-Bewertungsschwellen und die TLS-Schadholzstatistik 2025. Keine geprüfte Zahl wich vom Original ab. Nicht bestätigt wurden:

- sieben Pflanzenzahlen der DO Waldbau (Anlage 8 fehlt in der frei erreichbaren Fassung);
- vier Zufallstreffer, von Hand verworfen: `pefc15-totholz-ziel-staatswald`, `pefc15-schaele-fichte-neu`, `pefc15-schaele-fichte-rotwildgebiet`, `ffh-bew-th-totholz-bu-ei`. Die Zahlen stehen im Original vermutlich nur in Grafiken oder auf anderen Seiten.

Nicht erreichbar waren der amtliche Text von ThürWaldG und ThürJG (Landesrecht-Portal liefert ohne Skript keine Seite) und die Thüringer Immobilienmarktdateien.

## Widersprüche und Dubletten

Echte Widersprüche wurden nicht aufgelöst, sondern in `wissen/nachrecherche.md`, Abschnitt 2.1, eingetragen:

- Waldbrandfläche 2025: `waldbrand-flaeche-2025-th` 85,85 ha gegenüber `wt-waldbrand-2025-flaeche` 85,7 ha.
- Waldmarkt 2024/2023/2019: `kauf-forst-transaktionen-2024-th`, `kauf-forst-geldumsatz-2024-th`, `kauf-forst-flaechenumsatz-2024-th`, `kauf-forst-flaechenumsatz-2023-th`, `kauf-waldverkaeufe-anzahl-2019-th` gegenüber `kauf-imb-wald-th-2024-*`, `kauf-imb-wald-th-2023-flaechenumsatz`, `kauf-imb-wald-th-2019-umsatz-vertraege`.
- Klimastation Mühlhausen: `wt-klima-muehlhausen-*` gegenüber `geo-klima-muehlhausen-goermar-*`.
- Holzpreisstatistik Sachsen-Anhalt: Spaltenkopf Eiche „2021 bis 2023“.

Bereits bekannte Widersprüche, die den Satz berühren (Nachrecherche 2.1 bis 2.3): Wegeneubau 30 gegenüber 80 €/lfm (`th-wegeneubau-staatswald-2013`, `ve-weg-neubau-praxis`); Kyrill 2,5 gegenüber 3 Mio. fm (`sturm-2007-kyrill-schadholz-th`, `pefc15-kyrill-schadholz`); Z-Baum-Zahlen, Eingriffsstärke, Buchen-Gleichgewichtsvorrat, Pflanzverbände und Wiederbewaldungsfrist zwischen DO 2015, GE 2004 und Forsteinrichtung 2012.

Dubletten (gleiche Größe, gleicher Wert, verschiedene Kennungen). Der Satz verweist jeweils auf die erstgenannte Kennzahl:

- Wiederaufforstungsfrist 6 J.: `recht-wald-wiederaufforstung-frist-th`, `kauf-wiederaufforstungsfrist-th`, `waldbau-wiederbewaldungsfrist-th`
- Kahlschlag: `recht-wald-kahlschlag-vorratsgrenze-th` / `waldbau-kahlschlag-vorratsgrenze-th`; `recht-wald-kahlschlag-entscheidungsfrist-th` / `waldbau-kahlschlag-entscheidungsfrist-th`; `recht-wald-kahlschlag-genehmigung-geltung-th` / `waldbau-kahlschlag-genehmigung-gueltigkeit-th`
- Mindestalter Abtrieb: `recht-wald-mindestalter-nadelholz-th` / `waldbau-mindestalter-abtrieb-nadelholz-th`, ebenso Laubholz
- Vorkaufsrecht: `recht-wald-vorkaufsrecht-*` / `kauf-thuerwaldg-vorkauf-*` (als Dublette gekennzeichnet)
- Eingriffsstärke Fichte: `waldbau-eingriff-fichte-regel-th` / `eingriffsstaerke-regel-th`; `waldbau-eingriff-fichte-max-th` / `eingriffsstaerke-max-th`
- Zufällige Nutzung: `waldbau-zufaellige-nutzung-anteil-th` / `zufaellige-nutzung-anteil-th`
- Fichten-Naturverjüngung 1.800/ha: `wbvth-fichten-nv-hoechststammzahl` / `waldbau-fichten-nv-hoechststammzahl-th`
- Waldbrandbeihilfe 75 %: `recht-wald-waldbrand-beihilfe-th` / `bvei-waldbrand-beihilfe-th`
- BWI: `zuwachs-bwi4-th-*` / `wt-zuwachs-*`; `vorrat-bwi4-th` / `wt-vorrat-mittel`; `nutzung-bwi4-th` / `wt-nutzung-2012-2022`
- Staatswald 2018: `holzpreis-mittel-staatswald-2018-th`, `holzerntekosten-staatswald-2018-th`, `deckungsbeitrag-1-staatswald-2018-th` / `th-*-staatswald-2018`
- Pferd: `ve-pferd-kosten-gesamt` / `th-pferd-mittelblock-brieger`; `th-pferd-gesamtverfahren-runkel` (2022, belegt) / `ve-pferd-runkel-gesamt-40m` (2021, Schätzung). Gleiche Quelle und Fundstelle, aber Bezugsjahr und Status verschieden.
- Förderung bodenschonendes Rücken: `foerderung-th-ruecken-bodenschonend` / `th-foerderung-pferd-*`
- Weitere: `alltag-gebaeudeabstand-wald` / `recht-wald-gebaeudeabstand-wald-th`; `th-leitungstrasse-wald-max-breite` / `recht-wald-leitungstrasse-waldbreite-th`; `wt-klima-*` / `geo-klima-*` (DWD-Stationen); `wt-kyrill-kahlflaeche` / `kyrill-kahlflaeche-th`; `wt-eiche-gesund-anteil` / `eiche-gesund-2023-th`; `wt-natura2000-flaeche` / `pefc15-natura2000-flaeche`; `wt-eigentum-privat-ha` / `kauf-privatwald-flaeche-th`; `kauf-waldgenossenschaften-anzahl-th` / `th-wg-anzahl-2023`
- Gerundete Dubletten: `kauf-fbg-flaeche-th` 101.336 / `th-fbg-flaeche-2023` 101.340 ha; `kauf-waldgenossenschaften-flaeche-th` 29.122 / `th-wg-flaeche-2023` 29.120 ha.

## Berichtigungen

- `bvei-kamp-hauberge-umtrieb-he` (`wissen/zahlen/betriebsformen-versicherung-einnahmen.json`): Die Spanne [20, 25] schloss den Mittelwert 25,6 nicht ein; sie gab nur zwei Gemarkungen wieder. Spanne entfernt, Angabe in die Anmerkung verschoben.
- Geprüft und nicht geändert: `wt-baumart-anteil-sonst-nadelholz`. Kennung und Größe passen nicht zusammen (Größe: sonstiges Laubholz niedriger Lebensdauer); die Anmerkung erklärt das bereits, die Kennung bleibt aus Kompatibilitätsgründen.

## Lizenz

Der Parametersatz und die Texte stehen unter CC BY-SA 4.0. Die Werte aus den NW-FVA-Ertragstafeln (Albert et al. 2024) stehen unter CC BY-SA; bei Weitergabe sind Urheber und Lizenz zu nennen. Das Prüfwerkzeug steht unter AGPL-3.0.
