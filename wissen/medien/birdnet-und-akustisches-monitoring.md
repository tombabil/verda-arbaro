---
titel: Akustisches Monitoring im Wald – akustische Indizes, BirdNET und freie Alternativen (Treffsicherheit, Lizenzen, Rolle im Spiel)
thema: medien
status: umstritten
stand: 2026-12-23
geltung: weltweit (Methodenlage); Europa und Deutschland (Validierungsstudien); Bayern (Waldversuch mit Indizes); Südengland, London und USA (Indexprüfungen)
quellen: [alcocer-2022-akustische-indizes-metaanalyse, bradfer-lawrence-2019-leitlinien-akustische-indizes, pijanowski-2011-soundscape-ecology, sueur-2014-akustische-indizes, buxton-2018-akustische-indizes-monitoring, eldridge-2018-ecoacoustic-metrics, fairbrass-2017-akustische-indizes-stadt, ross-2023-passives-akustisches-monitoring, kahl-2021-birdnet, sethi-2022-soundscapes-generalisierbarkeit, mitesser-2025-soundscape-insektizid-eichenwald, mueller-2023-soundscapes-tropenwald-erholung, birdnet-team-2026-birdnet-analyzer, fairbairn-2025-birdnet-experten-muenchen, funosas-2026-birdnet-weltweite-bewertung, sethi-2024-birdnet-vier-laender, araujo-2024-replik-birdnet, bick-2026-akustisches-monitoring-norwegen, bota-2023-birdnet-tannenmeise-gartenbaumlaeufer, golawski-2026-methodenwahl-artenlisten, google-2025-perch-modellkarte, vanmerrienboer-2026-perch-2, ghani-2025-avesecho-transferlernen, birdnet-pi-2026-repository, birdnet-go-2026-repository, birdnetlib-2026-repository, opensoundscape-2026-repository, kitzeslab-2026-bioacoustics-model-zoo, hawkears-2026-repository, koogu-2026-repository, gasc-2017-soundscape-ornithologie, asf-2026-apache-gpl-vereinbarkeit, fsf-2007-agpl-3-0]
---

# Akustisches Monitoring im Wald

## Kurzfassung

- **Akustische Indizes** (ACI, NDSI, ADI, AEI, H, BI und andere) fassen eine Aufnahme in eine Zahl. Als Maß für Artenvielfalt taugen sie nur bedingt:
  - Eine Meta-Analyse von 34 Studien findet im Mittel einen mäßigen Zusammenhang (r = 0,33) bei sehr großer Streuung [alcocer-2022-akustische-indizes-metaanalyse, Zusammenfassung].
  - Über verschiedene Ökosysteme hinweg sagen Indizes die Vogel-Artenzahl nicht verlässlich voraus [sethi-2022-soundscapes-generalisierbarkeit, Zusammenfassung].
  - In einem fränkischen Eichenwald-Versuch wurde der ACI vom Fraß- und Kotgeräusch der Schwammspinner-Raupen beherrscht, nicht vom Vogelgesang [mitesser-2025-soundscape-insektizid-eichenwald, Discussion].
  - In gemäßigten Wäldern und Agrarlandschaften Südenglands gingen alle 26 geprüften Indizes mit der Vogel-Artenzahl, in Ecuador kaum [eldridge-2018-ecoacoustic-metrics, Abschnitt 3.1.1]; in lauter Umgebung werden sie von Verkehr, Stimmen und Wetter verfälscht [fairbrass-2017-akustische-indizes-stadt, Zusammenfassung].
- **BirdNET** bestimmt Arten aus 3-Sekunden-Abschnitten. Das 2026 erschienene Modell 3.0 (Modelldateien 3.0.1 vom 19.11.2026) kennt 11.725 Klassen, darunter 9.788 Vogelarten. Die Artenliste lässt sich nach Standort und Kalenderwoche einschränken [birdnet-team-2026-birdnet-analyzer, README Abschnitt Models; Dokumentation Models].
- **Treffsicherheit:** Je Lautäußerung liegt die Präzision in Europa bei etwa 0,6 und der Recall bei etwa 0,5 (Modell 2.4, Konfidenzschwelle 0,1) [funosas-2026-birdnet-weltweite-bewertung, Tab. 1]. Mit Standardeinstellungen sind Artenlisten stark aufgebläht: In München wurden 93 Arten gemeldet, tatsächlich waren es 23. Mit passender Schwelle und Zusammenfassung über längere Zeit erreicht BirdNET dagegen fast Expertenniveau (F1 0,84) [fairbairn-2025-birdnet-experten-muenchen, Results; Tab. 3].
- **Lizenz (Stand 20.12.2026):**
  - Code von BirdNET-Analyzer: **MIT**.
  - Modellgewichte **BirdNET 3.0: Apache 2.0**, mit einer Nutzungsrichtlinie, die keine zusätzlichen Lizenzbedingungen setzt.
  - Modellgewichte **BirdNET 2.4 und älter: CC BY-NC-SA 4.0** [birdnet-team-2026-birdnet-analyzer, README Abschnitt License; MODEL_LICENSE.md].
  - Google **Perch 2.0**: Apache 2.0 [google-2025-perch-modellkarte, Abschnitt License].
  - BirdNET-Pi und BirdNET-Go stellen auch ihren **Programmcode** unter CC BY-NC-SA 4.0 [birdnet-pi-2026-repository; birdnet-go-2026-repository].
- **Für das Spiel:**
  - Eine „Horchbox“ wird als reine Simulation gebaut, ohne Erkennungscode. Grundlage sind die hier gesammelten Kennzahlen zur Erkennungsgüte.
  - Zum Prüfen der Artbestimmung eigener Testaufnahmen außerhalb des Spielcodes eignen sich BirdNET 3.0 oder Perch 2.0, weil beide Gewichte unter Apache 2.0 stehen. Modellgewichte gehören nicht ins Repository.

## Grundlagen

### Begriffe

- **Passives akustisches Monitoring:** Selbsttätige Rekorder nehmen über Tage bis Monate auf. Ausgewertet wird entweder ganzheitlich mit Indizes (Klanglandschaftsökologie) oder artweise mit Erkennern wie BirdNET.
- **Biophonie, Geophonie, Anthropophonie:** Laute von Tieren, von Wind, Regen und Wasser, und von Menschen und Maschinen [pijanowski-2011-soundscape-ecology]. Typische Bereiche: Verkehr und Maschinen überwiegend unter 4 kHz; Wind, Regen und Wasser 100 Hz–1 kHz, bei Wind oder starkem Regen bis 8 kHz; Insekten um 3–4 und 6–8 kHz; Froschchöre 2–5 kHz; die meisten Vogellaute 2–6 kHz, große Vögel bis 1 kHz [ebd., Abschnitt über die Schallquellen]. Indizes können diese Anteile nicht sauber trennen [bradfer-lawrence-2019-leitlinien-akustische-indizes, Tab. 1].
- **Grenzen des Verfahrens:** Nicht jede Art ruft hörbar; Abwesenheit ist schwer zu belegen, weil eine Art schweigen, überdeckt oder zu leise sein kann; Häufigkeiten sind schwer zu schätzen; Geräte und Versuchsanlagen unterscheiden sich, eine Kalibrierung fehlt meist [ross-2023-passives-akustisches-monitoring, Kasten 2, Abschnitt 4.2].
- **Präzision:** Anteil der Erkennermeldungen, die stimmen. **Recall:** Anteil der tatsächlich rufenden Arten oder Laute, die gefunden werden. **F1:** harmonisches Mittel aus beiden [fairbairn-2025-birdnet-experten-muenchen, Methods].
- **Konfidenz:** Der Ausgabewert des Erkenners. Er ist keine geeichte Trefferwahrscheinlichkeit. Bei Perch sind die Werte ausdrücklich unkalibriert, Schwellen sollen mit eigenen Daten bestimmt werden [google-2025-perch-modellkarte, Beschreibung]. In BirdNET-Analyzer sind die Werte von Perch Softmax-Anteile [birdnet-team-2026-birdnet-analyzer, Dokumentation Models].

### Akustische Indizes: Bedeutung, Befundlage, Kritik

Grundlagen: Sueur et al. zählten bis 2014 21 Indizes für einzelne Aufnahmen und 7 für Vergleiche zwischen Aufnahmen; sie nennen Hintergrundgeräusch und Entfernung der Quellen als Hauptfehler und raten, mehrere sich ergänzende Indizes zu nutzen [sueur-2014-akustische-indizes, Abschnitte 3–5, Tab. I]. Eine Literaturübersicht über 71 Arbeiten fand 69 verschiedene Indizes [buxton-2018-akustische-indizes-monitoring, Ergebnisse]. Ein Perspektivbeitrag aus Sicht der Vogelkunde ordnet die Klanglandschaft in Biophonie, Geophonie und Anthrophonie und nennt vier Grundsätze (Schalle beeinflussen einander, der Lebensraum formt die Ausbreitung, die Klanglandschaft spiegelt die Lebensgemeinschaft, sie ändert sich entlang von Störungsgradienten). Indizes seien attraktiv, weil automatisierbar, ihre Deutung bleibe aber ungenau, solange sie nicht an Artbestimmungen geprüft sind; Vögel seien dafür die geeignetste Gruppe [gasc-2017-soundscape-ornithologie, S. 216, S. 218–222]. Eigene Messreihen enthält der Beitrag nicht.

| Index | Was er misst | Befundlage | Kritik und Störgrößen |
|---|---|---|---|
| ACI (Acoustic Complexity Index) | Schwankung der Amplitude von Zeitschritt zu Zeitschritt je Frequenzband; spricht auf unregelmäßige Laute wie Vogelgesang an, kaum auf gleichförmigen Dauerlärm [bradfer-lawrence-2019-leitlinien-akustische-indizes, Tab. 1] | Signifikant positiv in der Meta-Analyse, mit H und NDSI unter den besten [alcocer-2022-akustische-indizes-metaanalyse, Ergebnisse; Tab. 4]. Gilt in gemäßigten Wäldern als am engsten mit Vogelaktivität verknüpft [mitesser-2025-soundscape-insektizid-eichenwald, Introduction] | Wird auch von Gewitter, abtropfendem Regen und Insekten hochgetrieben [bradfer-lawrence-2019-leitlinien-akustische-indizes, Tab. 1]. In fränkischen Eichenwäldern sank der ACI nach Insektizideinsatz wegen fehlender Raupengeräusche; zur Vogelgemeinschaft bestand kein Zusammenhang [mitesser-2025-soundscape-insektizid-eichenwald, Discussion]. In London stieg er mit Tierlauten, aber auch mit menschlichen Geräuschen; Bremsen, Verkehr und Elektrik verfälschten ihn [fairbrass-2017-akustische-indizes-stadt, Tab. 1 und 2] |
| H (akustische Entropie) | Gleichmäßigkeit der Energie über Frequenzen und Zeit, zwischen 0 und 1 | Bester Einzelindex der Meta-Analyse (r = 0,50; 0,36–0,62), aber die Vertrauensbereiche überlappen mit anderen Indizes [alcocer-2022-akustische-indizes-metaanalyse, Ergebnisse]. In Südengland dagegen negativ mit der Artenzahl verbunden (siehe Streitpunkte) [eldridge-2018-ecoacoustic-metrics, Abschnitt 3.1.1] | Hohe Werte auch bei fast stillen Aufnahmen; niedrige, wenn Insekten ein Band beherrschen [bradfer-lawrence-2019-leitlinien-akustische-indizes, Tab. 1] |
| NDSI (Normalised Difference Soundscape Index) | Verhältnis zwischen „biologischem“ und „menschlichem“ Band, Wert von −1 bis +1. Ursprünglich 2–8 kHz gegen 0,2–2 kHz [sueur-2014-akustische-indizes, Abschnitt 3.3]; in neueren Umsetzungen 2–11 kHz gegen 1–2 kHz [bradfer-lawrence-2019-leitlinien-akustische-indizes, Tab. 1]; [eldridge-2018-ecoacoustic-metrics, Abschnitt 2.5] | In der Meta-Analyse signifikant positiv [alcocer-2022-akustische-indizes-metaanalyse, Ergebnisse]. In London mit Tierlauten, aber auch mit menschlicher Aktivität verbunden [fairbrass-2017-akustische-indizes-stadt, Zusammenfassung] | Die feste Bandgrenze ist eine Annahme; Insekten im 1–2-kHz-Band verfälschen den Wert [bradfer-lawrence-2019-leitlinien-akustische-indizes, Tab. 1]. Tiefe Rufe wie die von Tauben, Eulen, Raufußhühnern oder Rothirschen fallen ins „menschliche“ Band (eigene Folgerung aus der Bandgrenze); dass tiefe Vogelrufe herausfallen, zeigt ein ecuadorianischer Vogel mit Rufen bis 300 Hz [eldridge-2018-ecoacoustic-metrics, Diskussion]. Sueur et al. nennen die Grenzen selbst etwas künstlich [sueur-2014-akustische-indizes, Abschnitt 3.3] |
| ADI (Acoustic Diversity Index) | Shannon-Entropie über Frequenzbänder | Signifikant positiv, aber schwächer als ACI [alcocer-2022-akustische-indizes-metaanalyse, Ergebnisse; Tab. 4]. In Südengland stark, aber negativ mit der Artenzahl verbunden (Betrag über 0,6) [eldridge-2018-ecoacoustic-metrics, Abschnitt 3.1.1] | Hohe Werte bei gleichmäßigem Wind- oder Verkehrsrauschen und bei Stille [bradfer-lawrence-2019-leitlinien-akustische-indizes, Tab. 1] |
| AEI (Acoustic Evenness Index) | Gini-Ungleichheit über Frequenzbänder, umgekehrt zu ADI | Deutlich schwächer als ACI (Koeffizient −0,28) [alcocer-2022-akustische-indizes-metaanalyse, Tab. 4]; in Südengland dagegen unter den stärksten (über 0,6) [eldridge-2018-ecoacoustic-metrics, Abschnitt 3.1.1] | Reagiert stark auf ein einzelnes lautes Insektenband [bradfer-lawrence-2019-leitlinien-akustische-indizes, Tab. 1] |
| BI (Bioacoustic Index) | Lautstärke und Zahl belegter Bänder zwischen 2 und 11 kHz | Nicht signifikant von ACI verschieden, Vertrauensbereich überlappt [alcocer-2022-akustische-indizes-metaanalyse, Tab. 4]. Bester Einzelvorhersager der Vogel-Artenzahl in Südengland (34 % erklärte Varianz) und Ecuador (13 %) [eldridge-2018-ecoacoustic-metrics, Abschnitt 3.2] | Wird von flächigem Insektenlärm hochgetrieben [bradfer-lawrence-2019-leitlinien-akustische-indizes, Tab. 1]. In London nur von menschlicher Sprache verfälscht [fairbrass-2017-akustische-indizes-stadt, Abschnitt 3.5] |
| M (Median der Amplitude), AR, NP (Zahl der Spektralspitzen) | Lautstärke bzw. Kombinationen; NP zählt Frequenzspitzen | Für AR, M und NP nur wenige Effektstärken [alcocer-2022-akustische-indizes-metaanalyse, Ergebnisse] | M spiegelt vor allem das Wetter [bradfer-lawrence-2019-leitlinien-akustische-indizes, Tab. 1] |

Gesamtbild:
- Indizes erfassen am ehesten die **Menge der Laute**, kaum die Artenzahl [alcocer-2022-akustische-indizes-metaanalyse, Zusammenfassung; Tab. 4].
- Innerhalb eines gut geeichten Gebiets können sie **Veränderungen** anzeigen [sethi-2022-soundscapes-generalisierbarkeit, Zusammenfassung].
- **Einzelne Indizes sind schwach, Kombinationen stärker:** In der Literatur zeigten Indizes in 26 % der Prüfungen keinen Zusammenhang; Random-Forest-Modelle aus 8–19 Indizes sagten an US-Landstandorten Artenzahl, Vielfalt und Lautzahl mit R² ≥ 0,94 voraus, im Meer nur mit R² ≤ 0,40. Über etwa 15 Arten bzw. 300 Laute je Aufnahme flachte die Vorhersage ab [buxton-2018-akustische-indizes-monitoring, Ergebnisse, Abb. 2A und 3]. In Südengland erklärten alle 26 Indizes zusammen 60 % der Artenzahl, in Ecuador 47 %; einfache Signalmaße wie Pegel (RMS) und Nulldurchgangsrate schnitten fast so gut ab wie die eigens entwickelten Indizes [eldridge-2018-ecoacoustic-metrics, Abschnitte 3.2, 4.4].
- **Lärm und Wetter:** In Londoner Grünflächen machte Straßenverkehr 56,5 % der Lautaktivität aus, Vögel 9,3 %; alle Hörschall-Indizes hingen auch mit Wind und Regen zusammen. Ohne vorheriges Erkennen und Entfernen der Störlaute taugen die Indizes dort nicht als Vielfaltsmaß [fairbrass-2017-akustische-indizes-stadt, Abschnitt 3.1, Zusammenfassung].
- In Ecuador spiegelte ein Modell aus mehreren Indizes einen Erholungsgradienten fast so gut wie eine Arterkennung per neuronalem Netz (bereinigtes R² 0,62 gegenüber 0,69). Abgebildet wurde dabei die Artenzusammensetzung, nicht die Artenzahl [mueller-2023-soundscapes-tropenwald-erholung, Zusammenfassung].

### Wälder in Deutschland

- **Franken (Bayern):** Der einzige gelesene mitteleuropäische Waldversuch mit Indizes. 44 Eichenflächen über drei Jahre, ACI kombiniert mit Expertenbestimmung der Vögel [mitesser-2025-soundscape-insektizid-eichenwald, Methods].
- **Biodiversitäts-Exploratorien (Hainich-Dün, Schwäbische Alb, Schorfheide):** Eine Studie, die Indizes oder BirdNET dort an Vogelzählungen prüft, wurde nicht gefunden. Die vorhandene Vogelstudie der Exploratorien beruht auf Punkt-Stopp-Zählungen (siehe ../arten/lebewelt-brutvoegel.md).
- **Nationalpark Bayerischer Wald:** Eine eigene Auswertung zu akustischem Monitoring oder BirdNET wurde nicht gefunden. Die Arbeitsgruppe von Jörg Müller (Würzburg, Nationalpark Bayerischer Wald) ist an beiden gelesenen Index-Studien beteiligt [mitesser-2025-soundscape-insektizid-eichenwald; mueller-2023-soundscapes-tropenwald-erholung].
- Nur über Suchergebnisse bekannt, nicht eingesehen: Wild et al. 2026, Current Biology, zu Strukturanreicherung und Fledermaus- und Vogelvielfalt (Bezahlschranke); Bauer et al. 2026, Ecology and Evolution, zu Biberteichen und Vogelvielfalt im Bergwald.

### BirdNET: Was es kann

- **Herkunft:** Entwickelt vom K. Lisa Yang Center for Conservation Bioacoustics am Cornell Lab of Ornithology mit der TU Chemnitz. Gefördert unter anderem von deutschen Bundesministerien und der Deutschen Bundesstiftung Umwelt [birdnet-team-2026-birdnet-analyzer, README Abschnitte About und Funding]. Das erste veröffentlichte Modell umfasste 984 nordamerikanische und europäische Vogelarten (aus 1.049 ausgewählten) und drei Klassen ohne Vogel; trainiert mit 226.078 Aufnahmen aus Xeno-canto und Macaulay Library (höchstens 500 je Art), 3-Sekunden-Abschnitte bei 48 kHz, 150 Hz–15 kHz [kahl-2021-birdnet, Abschnitte 2.1–2.2]. Güte damals: mittlere Präzision 0,791 an Einzelaufnahmen, F0,5 = 0,414 an annotierten Daueraufnahmen (0,395 im Morgenchor), mittlere Korrelation mit eBird-Beobachtungen r = 0,251 über 121 Arten [kahl-2021-birdnet, Abschnitte 3.1–3.3].
- **Programm BirdNET-Analyzer:**
  - Läuft als Desktop-Anwendung, auf der Kommandozeile und als Python-Paket.
  - Liest Aufnahmen ordnerweise ein, mit Mindestkonfidenz (Standard 0,1), Kalenderwoche (1–48) und Koordinaten als Filter.
  - Weitere Werkzeuge: Ausschneiden der Treffer zum Nachhören, artweise Schwellen, Training eigener Klassifikatoren, Gütevergleich gegen eigene Annotationen [birdnet-team-2026-birdnet-analyzer, README; fairbairn-2025-birdnet-experten-muenchen, Methods].
- **Modelle:**

| Modell | Klassen | Eingabe | Standortfilter | Lizenz der Gewichte |
|---|---|---|---|---|
| BirdNET 3.0 („BirdNET+ V3.0 Global 12K“, Dateien 3.0.1 vom 19.11.2026) | 11.725, davon 9.788 Vögel, 802 Insekten, 649 Amphibien, 419 Säugetiere | 3 s, 32 kHz | BirdNET+ Geomodel | Apache 2.0 und Nutzungsrichtlinie |
| BirdNET 2.4 (Juni 2023) | 6.522, davon 6.421 Vögel | 3 s, 48 kHz | Artareal-Modell aus eBird-Daten | CC BY-NC-SA 4.0 laut README; Zenodo-Lizenzfeld CC BY-NC 4.0 |
| Perch v2, in BirdNET-Analyzer wählbar | 14.795 | 5 s, 32 kHz | keiner in der Oberfläche | Apache 2.0 laut Modellseite |

Quellen der Tabelle: [birdnet-team-2026-birdnet-analyzer, Dokumentation Models; Zenodo-Datensätze] und [google-2025-perch-modellkarte, Variante perch_v2].

- **Herstellerangabe zur Güte:** Die mittlere Präzision auf dem Datensatz WABAD (945 Arten, 66 Orte) stieg von 0,272 (2.4) auf 0,552 (3.0). Ergebnisse beider Modelle sollen nicht gemischt werden [birdnet-team-2026-birdnet-analyzer, What's new in 3.0; README]. Unabhängige Prüfungen von 3.0 lagen am 20.12.2026 nicht vor; alle Validierungsstudien unten betreffen 2.4 oder älter.
- **Abdeckung Deutschland:** BirdNET 2.4 deckte 407 der 527 von der Deutschen Ornithologen-Gesellschaft geführten Vogelarten ab, einschließlich seltener Gäste [fairbairn-2025-birdnet-experten-muenchen, Introduction]. In der weltweiten Prüfung fehlten in Europa nur 1 % der annotierten Arten im Artenumfang [funosas-2026-birdnet-weltweite-bewertung, Tab. 1].

### BirdNET: Treffsicherheit laut Validierungsstudien

| Studie | Gebiet, Daten | Ergebnis |
|---|---|---|
| Funosas et al. 2026 | weltweit, 4.224 Minuten, 67 Orte; Europa 182 Arten | Europa bei Schwelle 0,1: Präzision 0,61 und Recall 0,51 je Lautäußerung; auf Ebene der Artenliste Präzision 0,28 und Recall 0,69; 82 % der Arten erkannt. Die optimale Schwelle schwankt stark je Art [funosas-2026-birdnet-weltweite-bewertung, Zusammenfassung; Tab. 1] |
| Fairbairn et al. 2025 | München, Stadt, 23 Arten | F1 je nach Einstellung 0,05–0,84. Mit Standardeinstellung 93 statt 23 Arten (Präzision 0,25, Recall 1,0). Optimal je Minute F1 0,62 (Schwelle 0,54), je Gesamtliste F1 0,84 (Schwelle 0,8). Der Wochenfilter hilft durchweg [fairbairn-2025-birdnet-experten-muenchen, Results; Tab. 2; Tab. 3] |
| Sethi et al. 2024 | Norwegen, Taiwan, Costa Rica, Brasilien; 152.376 h | Nach örtlicher Schwellen-Eichung 109 von 136 Arten mit über 90 % Präzision [sethi-2024-birdnet-vier-laender, Zusammenfassung] |
| Araújo 2024 (Erwiderung) | Brasilien | Hohe Präzision nur für wenige häufige Arten (16 bzw. 19 Arten mit ausreichend Treffern), weit unter der erwarteten Artenzahl [araujo-2024-replik-birdnet, Haupttext] |
| Bick et al. 2026 | Norwegen, 28 Rekorder | Bei Konfidenz über 0,80 erreichten 57 von 67 geprüften Arten mindestens 80 % Präzision, 30 Arten 100 % [bick-2026-akustisches-monitoring-norwegen, Results, Fig. 1d] |
| Bota et al. 2023 | Wälder Navarras | Tannenmeise 92,6 %, Gartenbaumläufer 87,8 % Präzision; Erkennung in 90,5 % bzw. 98,4 % der Aufnahmen mit der Art [bota-2023-birdnet-tannenmeise-gartenbaumlaeufer, Zusammenfassung] |
| Golawski & Dombrowski 2026 | Ostpolen, 111 Punkte, je 5 min | Ungeprüft übernommene Automatenlisten: Merlin stimmte zu 66,6 % mit dem Experten überein, BirdWeather (nutzt BirdNET) erfasste nur 15,3 % der Kombinationen aus Punkt und Art [golawski-2026-methodenwahl-artenlisten, Zusammenfassung] |

Nicht eingesehen (Verlagsseite sperrte den automatischen Abruf oder kein freier Volltext): Pérez-Granados 2023, „BirdNET: applications, performance, pitfalls and future opportunities“ (Ibis 165, CC BY-NC); Pérez-Granados et al. 2025 zu BirdNET-Einstellungen (Ibis); Toenies & Rich 2021; Manzano-Rubio et al. 2022.

**Spötter und seltene Arten.** Schon das erste BirdNET-Modell erkannte Arten schlecht, die fremde Laute in ihren Gesang einbauen, etwa Star (*Sturnus vulgaris*) und Spottdrossel; ein großes Repertoire allein schadet nicht, die Nachtigall wurde gut erkannt [kahl-2021-birdnet, Diskussion]. Eine Primärquelle zu Fehlbestimmungen beim Eichelhäher (*Garrulus glandarius*), der Greifvogelrufe nachahmt, wurde nicht gelesen; diese Frage bleibt offen. Belegt ist außerdem allgemein:
- Die Güte hängt stark von der Art ab [funosas-2026-birdnet-weltweite-bewertung, Zusammenfassung].
- Seltene Arten mit wenig Trainingsmaterial werden schlechter erkannt [araujo-2024-replik-birdnet, Haupttext; ghani-2025-avesecho-transferlernen, Ergebnisse].
- Perch nennt seine Werte für seltene Arten „möglicherweise unzuverlässig“ [google-2025-perch-modellkarte, Beschreibung].

### Lizenzlage von BirdNET und Verwandten im Wortlaut

Fundstellen, abgerufen am 20.12.2026:

- **BirdNET-Analyzer, Code.** README, Abschnitt „License“: „The source code for this project is licensed under the MIT License.“ Die Datei LICENSE enthält den MIT-Text mit „Copyright (c) 2024 birdnet-team“ [birdnet-team-2026-birdnet-analyzer, README; LICENSE].
- **BirdNET 3.0, Gewichte.**
  - README, Abschnitt „License“: „The BirdNET 3.0 models, the acoustic model and its geolocation model, are licensed under the Apache License 2.0 … and come with an acceptable use policy.“
  - Datei MODEL_LICENSE.md im Repository birdnet-team/model-converter: Apache 2.0 für Gewichte in allen umgewandelten Formaten. Die Nutzungsrichtlinie sei „guidance and does not add conditions to this license“.
  - Zenodo-Datensatz 3.0.1: Lizenzfeld Apache 2.0 [birdnet-team-2026-birdnet-analyzer, README; MODEL_LICENSE.md; Zenodo].
- **BirdNET 2.4 und älter, Gewichte.**
  - README: „licensed under the Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International License (CC BY-NC-SA 4.0)“.
  - Zusatz im README: „All educational and research purposes are considered non-commercial use“.
  - **Widerspruch:** Das Lizenzfeld des Zenodo-Datensatzes „BirdNET Model V2.4“ lautet CC BY-NC 4.0 [birdnet-team-2026-birdnet-analyzer, README; Zenodo].
- **Nutzungsrichtlinie BirdNET 3.0** (ACCEPTABLE_USE.md):
  - Unerwünscht sind unter anderem Hilfe zur Wilderei, gezieltes Aufspüren gefährdeter Arten zu schädlichen Zwecken und verdeckte Überwachung von Menschen.
  - Abgeleitete Anwendungen sollen den Namen „BirdNET“ nicht so führen, dass eine Billigung durch das Projekt nahegelegt wird [birdnet-team-2026-birdnet-analyzer, ACCEPTABLE_USE.md].
- **Folgeprojekte:**
  - BirdNET-Pi: Code und Modelle unter CC BY-NC-SA 4.0 [birdnet-pi-2026-repository].
  - BirdNET-Go: Code unter CC BY-NC-SA 4.0 [birdnet-go-2026-repository].
  - birdnetlib: Code unter Apache 2.0, Hinweis auf CC BY-NC-SA 4.0 der Modelle [birdnetlib-2026-repository].

### Alternativen mit freierer Lizenz

| Werkzeug | Code | Gewichte | Arten Europa | Fundstelle |
|---|---|---|---|---|
| Google Perch 2.0 | Apache 2.0 (google-research/perch, LICENSE) | Apache 2.0 („Copyright 2025 Google, LLC“) | rund 10.000 Vogelarten weltweit; Training unter anderem mit Xeno-canto und Tierstimmenarchiv | [google-2025-perch-modellkarte, Abschnitt License; vanmerrienboer-2026-perch-2, Abschnitt 2] |
| BirdNET 3.0 | MIT | Apache 2.0 und Nutzungsrichtlinie | 9.788 Vogelarten weltweit | [birdnet-team-2026-birdnet-analyzer, README Abschnitt License] |
| AvesEcho v1 (Naturalis, Xeno-canto) | im Artikel nicht genannt | nicht genannt; baut auf BirdNET-Merkmalen auf | 585 europäische Arten | [ghani-2025-avesecho-transferlernen, Methoden; Literatur] |
| HawkEars | MIT | MIT (BirdCODE, Earth Species Project) | keine; Kanada und nördliche USA, 381 Vogelarten | [hawkears-2026-repository] |
| OpenSoundscape | MIT | keine eigenen Vogelgewichte (Rahmenwerk) | – | [opensoundscape-2026-repository] |
| Bioacoustics Model Zoo | MIT | je Modell eigene Lizenz | – | [kitzeslab-2026-bioacoustics-model-zoo] |
| Koogu | GPL-3.0 | keine (Trainingswerkzeug) | – | [koogu-2026-repository] |
| Merlin Sound ID (Cornell) | proprietäre App; Lizenz nicht geprüft | – | – | nur als Vergleichsgröße in [golawski-2026-methodenwahl-artenlisten, Zusammenfassung] |

Die Prüfsätze BirdSet und BEANS wurden nur als Referenz in [vanmerrienboer-2026-perch-2, Tab. 3] gesehen. Ihre Lizenz ist nicht geprüft.

## Zahlen

Kennzahlen mit dem Präfix `kl-mon-` stehen in ../zahlen/klanglandschaft.json. Die wichtigsten:

- Meta-Analyse: Zusammenhang Index–Vielfalt r = 0,33 (0,23–0,43); H r = 0,50 [alcocer-2022-akustische-indizes-metaanalyse, Zusammenfassung; Ergebnisse].
- Richtwert für stabile Indexwerte: mindestens 120 h Aufnahme je Ort [bradfer-lawrence-2019-leitlinien-akustische-indizes, Zusammenfassung].
- BirdNET 3.0: 11.725 Klassen. BirdNET 2.4: 6.522 Klassen. Perch 2.0: 14.795 Klassen [birdnet-team-2026-birdnet-analyzer, Dokumentation Models; vanmerrienboer-2026-perch-2, Abschnitt 2].
- Europa, BirdNET 2.4, Schwelle 0,1: Präzision 0,61 und Recall 0,51 je Lautäußerung; Artenliste Präzision 0,28 und Recall 0,69 [funosas-2026-birdnet-weltweite-bewertung, Tab. 1].
- München: F1 0,05–0,84; Standardeinstellung 93 statt 23 Arten [fairbairn-2025-birdnet-experten-muenchen, Tab. 2; Tab. 3; Results].
- Mit örtlicher Eichung über 90 % Präzision für 109 von 136 Arten [sethi-2024-birdnet-vier-laender, Zusammenfassung].
- Erstes BirdNET-Modell: 984 Arten; mAP 0,791; F0,5 0,414; r = 0,251 gegen eBird [kahl-2021-birdnet, Abschnitte 2.1, 3.1–3.3].
- Indizes: 26 % der Literaturprüfungen ohne Zusammenhang; Index-Kombinationen an Land R² ≥ 0,94 [buxton-2018-akustische-indizes-monitoring, Ergebnisse]; BI allein 34 % (Südengland) [eldridge-2018-ecoacoustic-metrics, Abschnitt 3.2]; Verkehr 56,5 % der Lautaktivität in London [fairbrass-2017-akustische-indizes-stadt, Abschnitt 3.1].

## Streitpunkte

- **Taugen Indizes als Artenvielfalts-Maß?**
  - Dafür sprechen mäßige positive Mittelwerte, vor allem für H, ACI und NDSI [alcocer-2022-akustische-indizes-metaanalyse, Ergebnisse] und gute Ergebnisse bei Index-Kombinationen innerhalb eines Gebiets [mueller-2023-soundscapes-tropenwald-erholung, Zusammenfassung].
  - Dagegen sprechen: kaum Übertragbarkeit zwischen Ökosystemen [sethi-2022-soundscapes-generalisierbarkeit, Zusammenfassung], sinkende Effektstärken in neueren Studien [alcocer-2022-akustische-indizes-metaanalyse, Zusammenfassung] und Störungen durch nichtvokale Geräusche [mitesser-2025-soundscape-insektizid-eichenwald, Discussion].
  - Index-Kombinationen erreichten an US-Landstandorten R² ≥ 0,94 [buxton-2018-akustische-indizes-monitoring, Ergebnisse], aber geprüft per Kreuzvalidierung im selben Datensatz; über Ökosysteme hinweg fehlt die Übertragbarkeit [sethi-2022-soundscapes-generalisierbarkeit, Zusammenfassung]. Beides widerspricht sich nicht: Innerhalb eines Gebiets geeicht funktionieren Kombinationen, übertragen kaum.
  - In gemäßigten Lebensräumen mit vorwiegend Vogellauten deutlich besser als in den Tropen [eldridge-2018-ecoacoustic-metrics, Zusammenfassung].
  - Bewertung: Indizes sind ein grobes Aktivitäts- und Veränderungsmaß, kein Ersatz für Artbestimmung.
- **Richtung der Entropie-Indizes:** In der Meta-Analyse hängen H und ADI positiv mit der Vielfalt zusammen [alcocer-2022-akustische-indizes-metaanalyse, Ergebnisse], in Südengland negativ [eldridge-2018-ecoacoustic-metrics, Abschnitt 3.1.1]. Nach Eldridge et al. verhalten sich Entropie-Indizes zweigipflig: Fast stille und sehr volle Aufnahmen können ähnliche Werte haben, und ob der Wert mit mehr Lauten steigt oder fällt, hängt von Frequenzbereich und Dichte ab [ebd., Abschnitt 4.3.1]. Für das Spiel: Entropie nicht als monotones Vielfaltsmaß verwenden.
- **Artenumfang von BirdNET im Zitat:** Eine Übersicht nennt unter Verweis auf Kahl et al. 2021 über 3.000 Arten weltweit [ross-2023-passives-akustisches-monitoring, Abschnitte 3.1, 4.4]; der zitierte Artikel selbst beschreibt 984 Arten [kahl-2021-birdnet, Abschnitt 2.1]. Die größere Zahl bezieht sich vermutlich auf spätere Modellstände; maßgeblich sind die Modellangaben der Entwickler.
- **Ist BirdNET „so gut wie Experten“?**
  - Ja, mit Einschränkung: nur bei geeichter Schwelle, längerer Zusammenfassung und Stichprobenkontrolle [fairbairn-2025-birdnet-experten-muenchen, Zusammenfassung; sethi-2024-birdnet-vier-laender, Zusammenfassung].
  - Ungeprüfte Standardausgaben überschätzen die Artenzahl erheblich [fairbairn-2025-birdnet-experten-muenchen, Results]. Ungeprüfte Automatenlisten sollen nicht als bestätigte Nachweise gelten [golawski-2026-methodenwahl-artenlisten, Zusammenfassung].
  - Hohe Präzision kann über geringe Erfassungsbreite hinwegtäuschen [araujo-2024-replik-birdnet, Haupttext].
- **Lizenz BirdNET 2.4:** README (CC BY-NC-SA 4.0) und Zenodo-Lizenzfeld (CC BY-NC 4.0) widersprechen sich [birdnet-team-2026-birdnet-analyzer, README; Zenodo]. Für das Projekt hat das keine Folgen, wenn nur BirdNET 3.0 oder Perch genutzt wird.

## Bedeutung für Waldbesitzer

- Ein Rekorder mit BirdNET ergänzt die Revierkartierung. Er ersetzt sie nicht.
  - Sinnvoll sind Artenlisten und Gesangsphänologie häufiger Waldvögel über ganze Brutperioden. Die Präzision ist für Tannenmeise und Gartenbaumläufer hoch [bota-2023-birdnet-tannenmeise-gartenbaumlaeufer, Zusammenfassung].
  - Brutpaardichten liefert ein Rekorder nicht.
  - Seltene Arten müssen von Fachleuten bestätigt werden [funosas-2026-birdnet-weltweite-bewertung, Zusammenfassung; golawski-2026-methodenwahl-artenlisten, Zusammenfassung].
- Akustische Indizes eignen sich nicht als Erfolgsnachweis gegenüber Förderstellen oder Zertifizierern. Raupenfraß, Regen oder Wind können sie stärker bewegen als die Vögel [mitesser-2025-soundscape-insektizid-eichenwald, Discussion; bradfer-lawrence-2019-leitlinien-akustische-indizes, Tab. 1].
- Fundorte sensibler Arten aus Rekorderdaten nicht veröffentlichen. Darum bittet auch die Nutzungsrichtlinie von BirdNET 3.0 [birdnet-team-2026-birdnet-analyzer, ACCEPTABLE_USE.md].

## Bedeutung für die Simulation

**(a) BirdNET als Prüfwerkzeug außerhalb des Spielcodes.** Hinweis, keine Rechtsberatung:
- Erlaubter Zweck: Mit einem Erkenner lässt sich prüfen, ob eine im Spiel verwendete Aufnahme die angegebene Art enthält (Tonquellen siehe tonquellen-und-lizenzen.md).
- Wahl des Modells:
  - BirdNET 3.0 (Gewichte Apache 2.0) oder Perch 2.0 (Apache 2.0) verwenden [birdnet-team-2026-birdnet-analyzer, README Abschnitt License; google-2025-perch-modellkarte, Abschnitt License].
  - Dann stellt sich die Frage nach der NC-Klausel nicht.
  - Apache-2.0-Material darf nach Auskunft der Apache Software Foundation in GPLv3-Projekte aufgenommen werden, nicht umgekehrt [asf-2026-apache-gpl-vereinbarkeit]. Die AGPLv3 erlaubt in Abschnitt 13, AGPLv3- und GPLv3-Werke zu verbinden [fsf-2007-agpl-3-0]. Daraus folgt (eigene Folgerung, keine Rechtsberatung), dass Apache-2.0-Teile im AGPL-Spiel zulässig sind, wenn ihre Hinweise erhalten bleiben. Ausdrücklich nennt keine der beiden Quellen das Paar Apache/AGPL.
- Würde BirdNET 2.4 (CC BY-NC-SA 4.0) verwendet, entstünde ein Zielkonflikt: Nach dem README gilt Forschung und Bildung als nichtkommerziell [birdnet-team-2026-birdnet-analyzer, README]. Eine mögliche Doppellizenz des Projekts mit kommerziellem Zweig wäre damit aber nicht sicher gedeckt. Zu Lizenzfolgen siehe `tonquellen-und-lizenzen.md`.
- In jedem Fall gilt:
  - Keine Modellgewichte ins Repository oder ins Spiel.
  - Prüfergebnisse nur als interne Notiz mit Angabe von Modell und Version (README, Abschnitt Citation).
  - Kein Code aus BirdNET-Pi oder BirdNET-Go, weil dort auch der Code unter NC-Lizenz steht [birdnet-pi-2026-repository; birdnet-go-2026-repository].
- Das Ergebnis des Erkenners bleibt ein Hinweis. Die Artbestimmung von Spielaufnahmen sollte zusätzlich durch Nachhören oder durch die Metadaten der Tonquelle gestützt werden [golawski-2026-methodenwahl-artenlisten, Zusammenfassung].

**(b) Spielmechanik „Horchbox“ als reine Simulation.** Kein Erkennercode, nur Kennzahlen. Vorschlag (Schätzung, abgeleitet aus den Zahlen oben):
- **Anzeige 1, Artenliste der Woche:**
  - Erkennungswahrscheinlichkeit einer anwesenden, singenden Art je Woche: etwa 0,7 bei mittlerer Schwelle. Grundlage sind Recall-Werte von 0,69–0,77 auf Wochen- und Listenebene [funosas-2026-birdnet-weltweite-bewertung, Tab. 1; fairbairn-2025-birdnet-experten-muenchen, Tab. 3].
  - Fehlmeldungen bei niedriger Schwelle: viele, die Präzision der Liste liegt dann nur bei etwa 0,25–0,3.
  - Bei hoher Schwelle (0,8) steigt die Präzision auf etwa 0,9, dafür fehlen mehr Arten [fairbairn-2025-birdnet-experten-muenchen, Tab. 3].
  - Der Spieler kann die Schwelle einstellen und erlebt den Zielkonflikt zwischen Präzision und Recall.
- **Artabhängigkeit:**
  - Häufige, gut belegte Arten wie Tannenmeise oder Buchfink werden zuverlässig erkannt [bota-2023-birdnet-tannenmeise-gartenbaumlaeufer, Zusammenfassung].
  - Seltene Arten werden schlechter erkannt und brauchen eine „Bestätigung durch Fachleute“ als Spielhandlung (kostet Zeit oder Geld) [araujo-2024-replik-birdnet, Haupttext].
  - Spötter (Star; vermutlich auch Eichelhäher und Sumpfrohrsänger) erhalten einen Abschlag auf die Treffsicherheit; belegt ist die Richtung für den Star [kahl-2021-birdnet, Diskussion], die Größe ist offen.
- **Anzeige 2, Klangpegel als Index:** Nur als Aktivitätsmaß zeigen, nicht als Artenvielfalt. Regen, Wind und Insektengradationen sollen ihn verfälschen können [mitesser-2025-soundscape-insektizid-eichenwald, Discussion; bradfer-lawrence-2019-leitlinien-akustische-indizes, Tab. 1]; ebenso Maschinen, Straßenverkehr und Stimmen an Waldrändern [fairbrass-2017-akustische-indizes-stadt, Tab. 2]. Einfach umsetzbar als Energie je Frequenzband: Vögel 2–6 kHz, Insekten 3–4 und 6–8 kHz, Wind und Regen 0,1–1 kHz (bei Sturm bis 8 kHz), Maschinen unter 4 kHz [pijanowski-2011-soundscape-ecology].
- **Jahreslauf:** Gesangszeiten und Morgenchor kommen aus `../arten/klanglandschaft-wald.md`. Höchste Aktivität in den ersten zwei Stunden nach Sonnenaufgang [bota-2023-birdnet-tannenmeise-gartenbaumlaeufer, Zusammenfassung].
- Den Namen „BirdNET“ im Spiel nicht für die simulierte Box verwenden [birdnet-team-2026-birdnet-analyzer, ACCEPTABLE_USE.md, Abschnitt Branding].

## Offene Fragen

- Unabhängige Validierung von BirdNET 3.0 für mitteleuropäische Waldvögel: lag am 20.12.2026 nicht vor.
- Fehlbestimmungen durch Spötter: für den Star im ersten BirdNET-Modell belegt [kahl-2021-birdnet, Diskussion], für Eichelhäher und Sumpfrohrsänger und für aktuelle Modelle fehlen Primärquellen; artweise Schwellen für Thüringer Waldarten fehlen. Pérez-Granados 2023 (Ibis) war nicht abrufbar.
- Akustische Indizes oder BirdNET in den Biodiversitäts-Exploratorien (Hainich-Dün) und im Nationalpark Hainich: keine Studie gefunden.
- Lizenz der Gewichte von AvesEcho, Lizenzen der Datensätze BirdSet und BEANS sowie der Merlin-App: nicht geprüft.
- Ausdrückliche Aussage zur Vereinbarkeit von Apache 2.0 mit AGPL-3.0 (bisher nur über die GPLv3 gefolgert) und Bedeutung der NC-Klausel bei möglicher Doppellizenz: rechtlich prüfen lassen.
