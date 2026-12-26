---
titel: Wildkameras (Fotofallen) – was sie über den Wildbestand verraten und was nicht
thema: wild-jagd
status: belegt
stand: 2026-12-26
geltung: Mitteleuropa (Deutschland, Tschechien, Österreich, Schweiz); Methoden international
quellen: [howe-2017-camera-trap-distance-sampling, palencia-2022-rem-zuverlaessigkeit, henrich-2022-rem-ctds-rotwild-reh-bayerwald, henrich-2021-rotwildmonitoring-boehmerwald, wohlfahrt-2025-rem-kleine-reviere, smith-2026-wildschweindichte-europa, palmero-2021-luchs-scr-boehmerwald, port-2024-luchs-scr-pfaelzerwald, anders-middelhoff-2016-luchs-fotofallen-harz, le-grand-2022-kora-luchs-jura-nord, zimmermann-2021-kora-luchs-surselva, maronde-2020-wildkatze-scr-jura, hofmeester-2019-erfassung-kamerafallen, reinhardt-2015-bfn-skript-413-monitoring-wolf-luchs-baer, fiederer-heurich-2023-huftiermonitoring-nlp-bw, uni-goettingen-2026-schalenwildmonitoring-thueringer-wald, wearn-glover-kapfer-2017-kamerafallen-leitfaden, franke-2023-lwf-anleitung-fotofalle, imesch-2023-sgw-leitfaden-monitoring-huftiere, edelhoff-2025-lwf-fotofallen-bergwald, meek-2016-kamerahoehe-erfassung, meek-2014-kamerafallen-licht-schall, kolowski-forrester-2017-kamerastandort-wechsel, meek-2019-kamerafallen-diebstahl-vandalismus, reconyx-2024-hyperfire2-handbuecher, zeiss-2026-secacam-preise, norouzzadeh-2018-deep-learning-kamerafallen, beery-2019-megadetector-pipeline, megadetector-2026-repository, rigoudy-2023-deepfaune, deepfaune-2026-repository, speciesnet-2026-repository, wildlife-insights-2026-ki-modell, agouti-2026-dokumentation, trapper-2026-repository, timelapse-2026-repository, bubnicki-2024-camtrap-dp, tlfdi-2025-7-tb-wildkameras, graeber-strauss-2021-unterschaetztes-reh, bubnicki-2016-trapper, moeller-2018-ste-tte-kamerafallen, mackenzie-2002-besetzungsmodell, meek-2014-berichtsstandards-kamerafallen, hofmeester-2017-wirksame-erfassungsdistanz, henrich-2020-blitztyp-rotwild-reh, jacobs-2018-kamerafallen-leistung-hoehe, ferreira-rodriguez-2019-koeder-kamerafallen, enetwild-2018-leitfaden-wildschweindichte, kroeschel-2022-rotwild-fotofallen-nordschwarzwald, kery-2011-wildkatze-genetik-scr, rowcliffe-2008-random-encounter-model, nakashima-2018-rest-modell, palencia-2021-kamerafallen-methodenvergleich, rowcliffe-2014-aktivitaet-kamerafallen, peris-2019-koeder-wildschwein-kamera]
---

# Wildkameras (Fotofallen) – was sie über den Wildbestand verraten und was nicht

## Kurzfassung

Eine Wildkamera beweist, dass eine Art da ist, und zeigt, wann sie aktiv ist. Zählen kann sie den Bestand nicht. Eine Dichte lässt sich nur mit einem Netz vieler Kameras an zufällig gewählten Punkten und mit einem Rechenmodell schätzen. Bei Reh und Rothirsch, die man nicht einzeln erkennt, sind das vor allem das Random Encounter Model (REM) und die Kamera-Distanzstichprobe (CTDS). Mit rund 20 Kameras je Revier liegt der Variationskoeffizient der Dichte dabei typischerweise um 0,45 [wohlfahrt-2025-rem-kleine-reviere, Tab. 2]. Das heißt: Das 95-%-Intervall reicht ungefähr von der Hälfte bis zum Doppelten des Schätzwerts. Arten mit individuellem Fellmuster wie Luchs und Wildkatze lassen sich mit Fang-Wiederfang-Modellen genauer schätzen [port-2024-luchs-scr-pfaelzerwald, Tab. 3; maronde-2020-wildkatze-scr-jura, Abschn. 3.1].

Die Kamera des Jägers an der Kirrung ist dafür ungeeignet. Gezielte Standorte an Wechsel, Kirrung oder Losungsplatz liefern viel mehr Bilder, führen aber zu überschätzten Dichten [palencia-2022-rem-zuverlaessigkeit, S. 677–678; imesch-2023-sgw-leitfaden-monitoring-huftiere, S. 14–15]. Für das Spiel heißt das: Die Kamera ist ein Messgerät mit Fehler, und welcher Fehler entsteht, hängt davon ab, wie der Spieler sie einsetzt.

## Grundlagen

### Was eine einzelne Kamera leistet

- **Artnachweis.** Ein brauchbares Foto ist im Großraubtier-Monitoring ein eindeutiger Nachweis (SCALP-Kategorie C1). Sichtbeobachtungen ohne Foto gelten nur als unbestätigter Hinweis (C3), auch wenn Fachleute sie melden [reinhardt-2015-bfn-skript-413-monitoring-wolf-luchs-baer, S. 19–20]. Für ein Luchsfoto als C1 müssen mindestens zwei Merkmale deutlich sein; Bilder Dritter sind wegen möglicher Fälschungen am Standort zu prüfen [reinhardt-2015-bfn-skript-413-monitoring-wolf-luchs-baer, S. 43, 59].
- **Aktivitätszeiten.** In bejagten Zonen des Nationalparks Bayerischer Wald zeigten Kameras weniger Tag- und mehr Nachtaktivität bei Rothirsch und Wildschwein als in Ruhezonen [fiederer-heurich-2023-huftiermonitoring-nlp-bw, S. 12].
- **Geschlechter- und Altersaufbau.** Aus Kamerabildern lassen sich Verhältnisse ablesen, etwa Rothirsch 1 : 1,35 und Reh 1 : 1,36 zugunsten weiblicher Tiere im Bayerischen Wald [fiederer-heurich-2023-huftiermonitoring-nlp-bw, S. 10]. Jungtiere werden schlechter erfasst als Alttiere; Kälber waren in der Strecke stärker vertreten als auf den Bildern [henrich-2021-rotwildmonitoring-boehmerwald, Diskussion S. 183, 185].
- **Relative Häufigkeit.** Ereignisse je 100 Kameratage sind ein Index, keine Dichte. Beispiele: Rothirsch 5,4–16,2, Reh 1,6–3,2, Wildschwein 0,5–3,0 im Böhmerwald [henrich-2021-rotwildmonitoring-boehmerwald, Tab. 2]; im Karwendel Gams 17,3, Rotwild 7, Reh 2,2 [edelhoff-2025-lwf-fotofallen-bergwald, S. 9–10]. Im Rotwildgebiet Nordschwarzwald (1.050 km², 1.054 Standorte) waren es 2.881 Rotwildereignisse an über 57.000 Kameratagen, also rund 5 je 100 Kameratage (eigene Rechnung). Die Verfasser geben bewusst nur diesen relativen Index an und keine Dichte [kroeschel-2022-rotwild-fotofallen-nordschwarzwald, S. 15–17].

### Wovon abhängt, ob ein Tier auf dem Bild landet

Erfassung ist das Produkt aus drei Wahrscheinlichkeiten: Das Tier kommt vorbei, es löst den Wärme-Bewegungsmelder aus, und es ist auf dem Bild bestimmbar [hofmeester-2019-erfassung-kamerafallen, Abschnitt „Framework“]. Große Tiere und ein großer Temperaturunterschied zur Umgebung erhöhen die Auslösung; Hitze, dichte Vegetation und Entfernung senken sie. Lockmittel und Wege erhöhen Kontakt und Verweildauer [hofmeester-2019-erfassung-kamerafallen, Tab. 1, 4]. Der wirksame Erfassungsradius liegt bei Schalenwild meist bei 3–9 m, etwa Reh 4,9 m, Rothirsch 4,5–4,6 m [palencia-2022-rem-zuverlaessigkeit, Tab. 2]; im Beispiel von Howe u. a. wurde bis 5 m fast jedes Tier erfasst, bei 15 m nur noch jedes zwanzigste [howe-2017-camera-trap-distance-sampling, Results, Tab. 1]. Die Herstellerangabe für die Reichweite des Bewegungsmelders (bis etwa 30 m) [reconyx-2024-hyperfire2-handbuecher] liegt weit darüber.

**Erfassungsweite je Art (Ergänzung 26.12.2026).** In niederländischen Wäldern wuchs die wirksame Weite mit der Körpermasse und war in dichtem Unterwuchs um rund ein Fünftel kleiner [hofmeester-2017-wirksame-erfassungsdistanz, Tab. 3]:

| Art | dichter Unterwuchs | offener Unterwuchs |
|---|---|---|
| Fuchs | 3,8 m | 4,6 m |
| Dachs | 4,5 m | 5,4 m |
| Reh | 5,0 m | 6,1 m |
| Damwild | 5,9 m | 7,1 m |
| Schwarzwild | 6,3 m | 7,6 m |
| Rotwild | 7,6 m | 8,9 m |

**Tier da, aber kein Bild.** In Idaho standen zwei Kameras auf dieselbe Stelle gerichtet. Bei rund 20 % der Ereignisse nahm nur eine von beiden das Tier auf (eigene Rechnung: 432 von 2.210). Meist hatte die andere gar nicht ausgelöst. Kleine Tiere wurden häufiger verpasst als große. Weil niemand weiß, was beide verpassten, ist das eine Untergrenze [jacobs-2018-kamerafallen-leistung-hoehe, Ergebnisse, Tab. 4–5].

### Dichteschätzung ohne Individualerkennung

| Methode | braucht | Kernannahmen | Fundstelle |
|---|---|---|---|
| Random Encounter Model (REM) | Begegnungen je Kameratag, Tageslaufstrecke, Erfassungsradius und -winkel, Gruppengröße | Kameras zufällig zur Tierverteilung; Tageslaufstrecke richtig geschätzt | [palencia-2022-rem-zuverlaessigkeit, S. 673] |
| Kamera-Distanzstichprobe (CTDS) | Entfernungen der Tiere zu festen Zeitpunkten, Bildwinkel, Laufzeit, Aktivitätsanteil | sichere Erfassung direkt vor der Kamera; ruhende Tiere über den Aktivitätsanteil berücksichtigt; keine Laufgeschwindigkeit nötig | [howe-2017-camera-trap-distance-sampling, Assumptions] |
| Zeit bis zum Ereignis (TTE) | Zeit bis zum ersten Tier je Kamera, Sichtfläche, Laufgeschwindigkeit | wie REM; dazu zufällig verteilte Einzeltiere | [moeller-2018-ste-tte-kamerafallen, S. 3–7] |
| Raum bis zum Ereignis (STE) | Zeitrafferbilder aller Kameras zum selben Zeitpunkt, Sichtfläche | zufällig verteilte Einzeltiere, sichere Erkennung im Sichtfeld; weder Geschwindigkeit noch Kopfzahl nötig | [moeller-2018-ste-tte-kamerafallen, S. 5–7] |
| Momentaufnahme (IS) | Zeitrafferbilder mit genauer Kopfzahl, Sichtfläche | sichere Erkennung im Sichtfeld; Gruppen erlaubt | [moeller-2018-ste-tte-kamerafallen, S. 6–7] |
| Besetzungsmodell (Occupancy) | Nachweis ja/nein je Standort und Zeitabschnitt | Besetzung bleibt gleich, keine Fehlbestimmung; liefert den **Anteil besetzter Orte, keine Dichte** | [mackenzie-2002-besetzungsmodell, S. 2249–2250] |
| REST (Verweildauer) | Durchgänge und Verweildauer in einem ausgemessenen Kernfeld, Aktivitätsanteil; Videos | zufällig aufgestellte Kameras, sichere Erfassung im Kernfeld, keine Reaktion auf die Kamera; keine Laufgeschwindigkeit nötig | [nakashima-2018-rest-modell, Methoden] |

**Treffsicherheit.** In 13 Feldvergleichen in Spanien stimmten REM-Dichten weitgehend mit Referenzmethoden überein (Scheinwerfer-Distanzstichprobe, Totalzählung, Fang-Wiederfang, Drückjagdzählung). Die Abweichung hing nicht von Kamerazahl oder Tierart ab, sondern davon, wie gut Tageslaufstrecke und Erfassungsbereich bestimmt waren [palencia-2022-rem-zuverlaessigkeit, S. 675–677].

**Die Verfahren am Original (Ergänzung 26.12.2026).**
- *REM:* Dichte = Aufnahmen je Kameratag × π ÷ (Tagesstrecke × Erfassungsweite × (2 + Erfassungswinkel)). Im englischen Tierpark Whipsnade lag die Schätzung bei drei von vier Arten innerhalb von 22 % der Zählung. Bei der vierten war sie 86 % zu niedrig, weil die Kameras deren Aufenthaltsorte mieden [rowcliffe-2008-random-encounter-model, S. 1230–1232]. Genannt werden mindestens 20 Standorte, besser 40, und mindestens 10 Aufnahmen, besser 20.
- *REST:* In der Simulation unverzerrt, auch wenn Tiere zu zweit laufen. Mehr Kameras helfen bis etwa 100, längere Laufzeit nur bis etwa 20 Tage [nakashima-2018-rest-modell, Ergebnisse].
- *Vergleich an sechs Beständen in Spanien (Rothirsch, Wildschwein, Fuchs):* In fünf unterschieden sich REM, REST und Distanzstichprobe nicht gesichert. Der Variationskoeffizient lag im Mittel bei 0,28 (REST), 0,36 (REM) und 0,42 (Distanzstichprobe); REST brauchte am wenigsten Auswertezeit [palencia-2021-kamerafallen-methodenvergleich, Zusammenfassung]. Das Reh wurde nicht geprüft.
- *Aktivitätsanteil:* Er lässt sich aus den Uhrzeiten der Aufnahmen schätzen, wenn zur stärksten Stunde alle Tiere aktiv sind. Mit rund 40 Aufnahmen beträgt der Variationskoeffizient etwa 21 %, mit 100 etwa 10 % [rowcliffe-2014-aktivitaet-kamerafallen, Ergebnisse].

**Präzision.** Der Fehler ergibt sich fast vollständig daraus, dass die Kameras unterschiedlich oft auslösen. Bei CTDS erklärten die Unterschiede der Begegnungsrate zwischen den Standorten 99,8 % der Varianz [howe-2017-camera-trap-distance-sampling, Results], bei REM im Bayerischen Wald mindestens 65 % [henrich-2022-rem-ctds-rotwild-reh-bayerwald, S. 8]. Mehr Standorte helfen deshalb mehr als längere Laufzeit [howe-2017-camera-trap-distance-sampling, Discussion]. Die erreichten Werte:

- REM in Spanien: mittlerer Variationskoeffizient 0,47 (0,34–0,75), Referenzmethoden 0,25; für einen Variationskoeffizienten unter 0,20 rund 60 Standorte [palencia-2022-rem-zuverlaessigkeit, S. 670, 676].
- REM in 19 kleinen österreichischen Revieren (115–1.046 ha, je 20 Kameras, 21–32 Tage): Reh 0,42, Rothirsch 0,51, alle Arten im Mittel 0,45. Größe und Form des Reviers spielten keine Rolle. Selbst mit 60 Standorten wurde 0,20 nicht erreicht (Reh 0,24; Rothirsch bleibt bei etwa 0,39) [wohlfahrt-2025-rem-kleine-reviere, Tab. 2, S. 10–11].
- CTDS-Beispiel mit 23 Kameras: 0,27–0,40 [howe-2017-camera-trap-distance-sampling, Tab. 1].
- Raum-Zeit-Modelle: In der Simulation trafen STE und IS den wahren Bestand unabhängig von der Laufgeschwindigkeit; TTE unterschätzte ihn. Im Feldversuch mit 80 Kameras an Wapitis in offenem Gelände in Idaho ergab STE 1.718 Tiere, IS 1.613 und TTE 2.217 (Variationskoeffizient rund 13, 33 und 10 %, eigene Rechnung). Eine sieben Jahre ältere Befliegung hatte 2.272 gezählt [moeller-2018-ste-tte-kamerafallen, Tab. 1, S. 10]. Die Kameras sahen dort 50 m weit; im Wald mit 5–10 m Sicht braucht es weit mehr Bilder (eigene Folgerung).

**Besetzung statt Dichte.** Wer nur zählt, an wie vielen Standorten eine Art auftauchte, unterschätzt ihre Verbreitung: Bei der Amerikanischen Kröte waren es 34 % der Tümpel mit Nachweis, geschätzt aber 49 % besetzte. Verlässlich wird die Schätzung ab etwa fünf Durchgängen und einer Nachweiswahrscheinlichkeit von 0,3 je Durchgang; bei zwei Durchgängen erst ab 0,5 [mackenzie-2002-besetzungsmodell, S. 2251–2253].

**Mitteleuropäische Dichtewerte.** Bayerischer Wald und Šumava (230 km², 108 Kameras, ein Jahr): Rothirsch je nach Jahreszeit 1,2–3,2 Tiere/km² nach REM und 1,1–3,2 nach CTDS. Beim Reh dagegen 0,38–1,21 nach REM, aber nur 0,20–0,47 nach CTDS [henrich-2022-rem-ctds-rotwild-reh-bayerwald, Tab. 2]. Österreich: Reh im Mittel 17,6 ± 4,1 Tiere/km² (2,5–80,5), Rothirsch 4,5 ± 1,4 [wohlfahrt-2025-rem-kleine-reviere, Tab. 2]. Wildschwein: Die nach dem ENETWILD-Protokoll erhobenen REM-Dichten in Europa reichen von 0,18 bis 74 Tieren/km² [smith-2026-wildschweindichte-europa, S. 2].

### Fang-Wiederfang bei Luchs und Wildkatze

Luchse und Wildkatzen lassen sich an ihrem Fellmuster einzeln erkennen. Für den Luchs empfiehlt das BfN-Skript 600–1.000 km² Untersuchungsgebiet mit einem Kamerapaar je 10–15 km², also 48–80 Standorte, mindestens zwei Monate im Früh- oder Spätwinter, 4–5 Personenmonate Aufwand je Jahr. Bei höchstens 10 Luchsen ist Fang-Wiederfang nicht robust; dann bleibt nur eine Mindestzählung [reinhardt-2015-bfn-skript-413-monitoring-wolf-luchs-baer, S. 52–54].

| Gebiet | Aufwand | Ergebnis | Fundstelle |
|---|---|---|---|
| Harz (Referenzgebiet 741 km²) | 62 Standorte, 6.182 Fallennächte | 17 selbständige Luchse (16–31), 2,3 je 100 km²; mit Jungtieren 3,8 | [anders-middelhoff-2016-luchs-fotofallen-harz, Tab. 3] |
| Pfälzerwald (1.000 km²) | 80 Standorte, zwei Winter | 0,52 je 100 km² (0,27–1,01), Variationskoeffizient 0,34 | [port-2024-luchs-scr-pfaelzerwald, Tab. 3] |
| Bayerischer Wald / Böhmerwald | 48.677 Fallennächte | 0,69–2,36 je 100 km² je nach Modell und Jahr | [palmero-2021-luchs-scr-boehmerwald, Tab. 1–2] |
| Schweizer Jura Nord | 60 Standorte, 60 Nächte | 2,87 je 100 km² geeigneten Lebensraums (2,19–3,55) | [le-grand-2022-kora-luchs-jura-nord, S. 8–9] |
| Schweizer Jura, Wildkatze | 64 Standorte auf 100 km², 3.840 Fallennächte | 26 je 100 km² geeigneten Lebensraums (17–36) | [maronde-2020-wildkatze-scr-jura, Abschn. 3.1] |
| Schweizer Jura (Blauen), Wildkatze mit Lockstöcken statt Kameras | 132 Lockstöcke auf 66 km², 19 Kontrollen alle zwei Wochen, Haar-DNA | 29 je 100 km² (19–42), Mischlinge möglich | [kery-2011-wildkatze-genetik-scr, S. 358, Tab. 1] |

Im Harz erschweren schwach gefleckte Luchse die Erkennung; sicher ist sie nur mit Bildern beider Flanken, deshalb stehen die Kameras paarweise [anders-middelhoff-2016-luchs-fotofallen-harz, Abschn. 2.6]. Beim Wolf ersetzen Kameras die Hinweissuche selten, liefern aber inzwischen die meisten Reproduktionsnachweise [reinhardt-2015-bfn-skript-413-monitoring-wolf-luchs-baer, S. 17, 68–69].

**Kamera gegen Lockstock bei der Wildkatze (Ergänzung 26.12.2026).** Beide Verfahren kommen im Schweizer Jura auf ähnliche Dichten (26 und 29 je 100 km²), aber in verschiedenen Gebieten und Jahren. Der Lockstock liefert die Erbprobe gleich mit. Er weist eine Katze aber selten nach: rund 2–3 % je Stock und zwei Wochen, am ehesten Ende März. Stöcke in der Mitte der Rasterzelle waren etwas ergiebiger als von Ortskundigen ausgesuchte Plätze [kery-2011-wildkatze-genetik-scr, S. 361–362].

### Thüringen

Im Thüringer Wald erfasst die Universität Göttingen mit Fotofallen Dichte und Aktivität von Reh und Rothirsch vor, während und nach der Luchsansiedlung; veröffentlichte Dichten liegen nicht vor [uni-goettingen-2026-schalenwildmonitoring-thueringer-wald]. Zum Luchs- und Wolfsmonitoring siehe `wolf-und-luchs-thueringen.md` und `wolf-thueringen.md`. Eine Thüringer Studie, die Kamera und Lockstock bei der Wildkatze vergleicht, wurde nicht gefunden.

### Aufstellung in der Praxis

- **Standort.** Für Dichteschätzungen Raster mit zufälligem Ursprung, Kamera in der Zellmitte; fällt der Punkt auf Gewässer oder unzugängliches Gelände, wird neu gelost [franke-2023-lwf-anleitung-fotofalle, S. 1–2]. Wer die Kamera auf einen Wechsel richtet, bekommt je nach Art bis zum 9,7-Fachen an Aufnahmen; beim Weißwedelhirsch stieg die Erfassungswahrscheinlichkeit am Wechsel um 24 % [kolowski-forrester-2017-kamerastandort-wechsel, S. 1, 13]. Für den Artnachweis ist das sinnvoll, für die Dichte nicht [imesch-2023-sgw-leitfaden-monitoring-huftiere, S. 14–15].
- **Ausrichtung und Höhe.** Nach Norden (±10°) gegen Gegenlicht, mindestens 5 m freie Sicht, Höhe 50 cm, im Hang parallel zum Gelände geneigt [franke-2023-lwf-anleitung-fotofalle, S. 2–3]. Der Bayerische Nationalpark verlangte mindestens 8 m freie Sicht [fiederer-heurich-2023-huftiermonitoring-nlp-bw, S. 6]. Leitfäden nennen meist 30–70 cm [meek-2016-kamerahoehe-erfassung, Tab. 1], für den Abstand zum Zielbereich 2–3 m, bei langsamer Auslösung 3–5 m [wearn-glover-kapfer-2017-kamerafallen-leitfaden, S. 128–131]. Bei rund 3,5 m Montagehöhe, wie sie manche gegen Diebstahl wählen, werden signifikant weniger Tiere erfasst [meek-2016-kamerahoehe-erfassung, S. 5]. Eine zweite Studie fand das nicht: In 3 m Höhe wurden ähnlich viele Tiere erfasst wie in 0,6 m, bei weniger als halb so vielen Leerbildern [jacobs-2018-kamerafallen-leistung-hoehe, Ergebnisse]. Die Datenschutzaufsicht verlangt in Thüringen höchstens 1 m und Ausrichtung auf den Boden [tlfdi-2025-7-tb-wildkameras, S. 96]; die üblichen Forschungshöhen liegen darunter.
- **Einstellungen.** Kürzeste Pause, lange Bildserien, ein Zeitrafferbild pro Tag, damit sich Ausfälle datieren lassen [franke-2023-lwf-anleitung-fotofalle, S. 4]. Serienbilder sind Video meist vorzuziehen, weil Video mehr Strom braucht und langsamer auslöst [wearn-glover-kapfer-2017-kamerafallen-leitfaden, S. 38–39].
- **Störung.** Auch „No-Glow“-Infrarot (um 940 nm) können manche Arten wahrnehmen, und die Geräte sind hörbar [meek-2014-kamerafallen-licht-schall, S. 14]. An Luchsrissen nur Infrarotblitz, weil Weißblitz zur Aufgabe des Risses führen kann [reinhardt-2015-bfn-skript-413-monitoring-wolf-luchs-baer, S. 53]. **Messung an Rotwild und Reh (Ergänzung 26.12.2026):**
  - Schwarzblitz (940 nm) wirkte wie gar kein Blitz. Beim gewöhnlichen Infrarotblitz (850 nm) sahen die Tiere häufiger zur Kamera und flohen öfter, Rotwild in etwa 14 % der Ereignisse statt 3 % (abgelesen).
  - Seltener kamen sie deshalb nicht: Die Fangrate sank bei keinem Blitztyp über 26 Tage, auch nicht bei Weißblitz.
  - Wie stark Weißblitz im Augenblick erschreckt, ließ sich nicht messen [henrich-2020-blitztyp-rotwild-reh, Tab. 2–3, S. 5, Abb. 2].
- **Köder.** In Nordwestspanien änderten vier Köder die Nachweisrate insgesamt nicht gesichert; die Wirkung hing von der Art ab. Schwarzwild wurde ohne Köder am Wechsel häufiger aufgenommen als an Fleisch oder Fisch [ferreira-rodriguez-2019-koeder-kamerafallen, Tab. 2–3]. Mais wurde dort nicht geprüft.
- **Mais vor der Kamera (Ergänzung 26.12.2026).** In Katalonien brachten 300 g Mais zweimal je Woche im Mittel das 2,4-Fache an Schwarzwildaufnahmen, und die gesehenen Rotten waren 1,8-mal so groß (eigene Umrechnung der Modellwerte) [peris-2019-koeder-wildschwein-kamera, Ergebnisse, Tab. 3]. Je Durchgang schwankte die Wirkung zwischen keiner und dem Fünffachen (Tab. 1). Es war ein Gebiet mit neun Kameras.
- **Laufzeit und Kontrolle.** Mindestens 30 Kameratage je Standort [henrich-2021-rotwildmonitoring-boehmerwald, Diskussion S. 183]; mit Alkalibatterien etwa drei Monate, mit Lithium etwa doppelt so lange [franke-2023-lwf-anleitung-fotofalle, S. 6]. Schnell wachsende Vegetation vor der Linse löst Fehlauslösungen aus und erzwingt frühere Kontrollen [franke-2023-lwf-anleitung-fotofalle, S. 6].
- **Was zu einem Standort notiert gehört.** Gerät, Auslösezeit, Pause, Bildzahl je Auslösung und Blitzart; Höhe, Ausrichtung, Winkel zum Wechsel und Abstand zum Zielpunkt; Köder mit Art, Höhe und Erneuerung; wie der Standort ausgewählt und ob Bewuchs entfernt wurde; Laufzeit ohne Ausfalltage, Leerbilder und der Abstand, ab dem zwei Bilder als getrennte Ereignisse zählen (üblich 10–60 Minuten, nie gemessen). Für Hirsche kann 1 m Höhe oder mehr besser sein als die üblichen 20–50 cm [meek-2014-berichtsstandards-kamerafallen, Abschnitte „Camera trap placement“ bis „Camera trap days or nights“].
- **Technik.** Auslösezeit 0,1–4 s, über 1 s gilt als langsam [wearn-glover-kapfer-2017-kamerafallen-leitfaden, S. 38]. Funkkameras brauchen je Gerät eine SIM-Karte und einen Tarif und senden verkleinerte Bilder [wearn-glover-kapfer-2017-kamerafallen-leitfaden, S. 35]. Herstellerangabe: ohne Mobilfunk 40.000–80.000 Bilder je Lithium-Batteriesatz, mit Mobilfunk nur 3.500–9.000 [reconyx-2024-hyperfire2-handbuecher].

### Ausfälle, Diebstahl, Kosten

- **Ausfälle.** In Österreich fielen 7 % der Kameras ganz aus (Technik 6 %, Diebstahl 1 %), weitere 5 % vorzeitig; die Autoren raten zu rund 12 % Reserve [wohlfahrt-2025-rem-kleine-reviere, S. 4, 12]. Im Pfälzerwald gingen im ersten Winter 24 % des Aufwands durch Technikprobleme verloren, im zweiten wurden vier Kameras gestohlen [port-2024-luchs-scr-pfaelzerwald, S. 5]. Im Schweizer Luchsmonitoring liefen 84,2–99,9 % der Fallennächte [zimmermann-2021-kora-luchs-surselva, S. 3, 6].
- **Diebstahl.** In einer internationalen Befragung hatten 74 % von 398 Kameranutzern schon Diebstahl erlebt, 42 % Vandalismus; 96 % der Diebstähle geschahen weniger als 50 km von Siedlungen. Ein Zusammenhang mit Wegnähe zeigte sich nicht. Gegenmittel: Tarnung (73 %), Ketten (63 %), Schutzkästen (43 %) [meek-2019-kamerafallen-diebstahl-vandalismus, S. 160, 163–165]. Eine Verlustquote je Kamera und Jahr lässt sich daraus nicht ableiten.
- **Kosten.** Forschungskamera mit Gehäuse 250–300 €, Batterien rund 10 € je Kamera und Jahr, 3–4 Kontrollen im Jahr, etwa 1 min Sichtung je Foto (ohne Personalkosten) [henrich-2021-rotwildmonitoring-boehmerwald, Tab. 4]. BfN 2015: 200–600 € je Gerät; für 20 Kameras 400–800 € Ersatz und 1.000 € Batterien und Zubehör im Jahr [reinhardt-2015-bfn-skript-413-monitoring-wolf-luchs-baer, S. 52–53]. Handelspreise 2026 für eine Funkkamera: 124,99–249,99 €, Metallgehäuse und Kabelschloss je 49,99 €, Bildtarif 28,68–143,88 € im Jahr [zeiss-2026-secacam-preise]. Herstellerangaben, nicht repräsentativ.

### Bildauswertung

- **Bildmengen.** Ein großer Teil der Bilder ist leer: rund 70 % [beery-2019-megadetector-pipeline, S. 1], 75 % im Serengeti-Datensatz [norouzzadeh-2018-deep-learning-kamerafallen]. Im bayerischen Bergwald fielen über 180.000 Tierbilder in 56.752 Kameratagen an [edelhoff-2025-lwf-fotofallen-bergwald, S. 9], also rund 3 je Kameratag (eigene Rechnung).
- **Automatische Erkennung.** MegaDetector (MIT-Lizenz) trennt Tier, Mensch und Fahrzeug, bestimmt aber keine Art; auf einem Laptop schafft er 30.000–50.000 Bilder am Tag [megadetector-2026-repository]. Mit dem Vorfilter entfielen in einem Projekt rund 80 % der Bilder aus der Handsichtung [beery-2019-megadetector-pipeline, S. 2]. DeepFaune bestimmt europäische Arten; auf unabhängigen Testdaten lag es je Bild bei 93,6 % und je Serie bei 96,7 % richtig. Präzision und Trefferquote je Art: Rothirsch 0,96/0,96, Reh 0,95/0,95, Wildschwein 0,98/0,99 (Validierung) [rigoudy-2023-deepfaune, S. 10, 12]. Für Wildlife Insights nennt der Anbieter niedrigere Werte (Reh Präzision 0,71) [wildlife-insights-2026-ki-modell].
- **Lizenzen (an den Repositorien gelesen).** MegaDetector MIT [megadetector-2026-repository]; SpeciesNet Apache-2.0 [speciesnet-2026-repository]; DeepFaune Code CeCILL 2.1, Modellgewichte heute CC BY-SA 4.0 (2023 noch mit Nicht-kommerziell-Klausel) [deepfaune-2026-repository]; TRAPPER GPL-3.0 [trapper-2026-repository]; Camtrap DP (Datenstandard) MIT [bubnicki-2024-camtrap-dp]; Timelapse widersprüchlich angegeben [timelapse-2026-repository]; Agouti kostenlos für Forschung, Code nicht offen [agouti-2026-dokumentation]. TRAPPER fasst Bildfolgen nach einem wählbaren Zeitabstand zu Ereignissen zusammen, braucht aber einen eigenen Server und gute IT-Kenntnisse [bubnicki-2016-trapper, S. 1213, 1215].

## Zahlen

Kennzahlen: `../zahlen/wildkameras.json` (Kennungen `wk-*`). Die wichtigsten:

| Größe | Wert | Fundstelle |
|---|---|---|
| Variationskoeffizient REM, 20 Kameras je Revier | Reh 0,42; Rothirsch 0,51; Mittel 0,45 | [wohlfahrt-2025-rem-kleine-reviere, Tab. 2] |
| Untergrenze Variationskoeffizient bei 60 Kameras | Reh 0,24; Rothirsch ≈ 0,39 | [wohlfahrt-2025-rem-kleine-reviere, S. 10–11] |
| Kamerastandorte für Variationskoeffizient < 0,20 (REM) | ≈ 60 | [palencia-2022-rem-zuverlaessigkeit, S. 670] |
| wirksamer Erfassungsradius | Reh 4,9 m; Rothirsch 4,5–4,6 m | [palencia-2022-rem-zuverlaessigkeit, Tab. 2] |
| Kameratage je Standort, Richtwert | ≥ 30 | [henrich-2021-rotwildmonitoring-boehmerwald, S. 183] |
| Reserve für Kameraausfälle | ≈ 12 % | [wohlfahrt-2025-rem-kleine-reviere, S. 4, 12] |
| Leerbildanteil | ≈ 70–75 % | [beery-2019-megadetector-pipeline, S. 1; norouzzadeh-2018-deep-learning-kamerafallen] |
| Kamera mit Gehäuse (Forschung) | 250–300 € | [henrich-2021-rotwildmonitoring-boehmerwald, Tab. 4] |

## Streitpunkte

- **REM gegen CTDS beim Reh.** Im Bayerischen Wald lagen die CTDS-Dichten des Rehs durchweg um den Faktor 2–3 unter den REM-Dichten; eine unabhängige Referenz fehlt [henrich-2022-rem-ctds-rotwild-reh-bayerwald, Tab. 2]. Welche Methode näher an der Wahrheit liegt, ist offen.
- **Kamera oder Genetik.** Die Autoren der Böhmerwaldstudie erwarten die genaueste Dichte- und Strukturschätzung beim Rothirsch von frischer Kotgenetik und empfehlen, Methoden zu kombinieren; Kameras seien im Betrieb sehr günstig [henrich-2021-rotwildmonitoring-boehmerwald, S. 185–186]. Beim Luchs halten die BfN-Standards Fotofallen für wirksamer und billiger als Genetik [reinhardt-2015-bfn-skript-413-monitoring-wolf-luchs-baer, S. 54–55].
- **Erfassungsweite beim Rotwild.** Die spanischen Studien geben 4,5–4,6 m an [palencia-2022-rem-zuverlaessigkeit, Tab. 2], die niederländische 7,6–8,9 m [hofmeester-2017-wirksame-erfassungsdistanz, Tab. 3]. Beim Reh liegen beide nah beieinander (4,9 gegen 5,0–6,1 m). Gerät, Gelände und Rechenweg unterscheiden sich. Da die errechnete Dichte umgekehrt zur Weite steht, muss sie für jede Untersuchung aus den eigenen Bildern bestimmt werden.
- **Schadet eine hohe Aufhängung?** Ja nach [meek-2016-kamerahoehe-erfassung, S. 5], nein nach [jacobs-2018-kamerafallen-leistung-hoehe, Ergebnisse]. Nicht geklärt.
- **Bestände unterschätzt?** Ein Praxisbericht stützt sich auf Vergleichsuntersuchungen mit Distanzzählung, Wärmebild, Fotofallen und Genetik und folgert, Rehbestände würden tendenziell unterschätzt, nennt aber keine Zahlen [graeber-strauss-2021-unterschaetztes-reh, S. 13]. Die hier gelesenen Kamerastudien prüfen keine Abschussplanbestände und können das weder bestätigen noch widerlegen.

## Bedeutung für Waldbesitzer

- Eine einzelne Kamera an der Kirrung sagt, welche Arten kommen und wann, nicht wie viele im Revier stehen.
- Eine belastbare Dichte braucht ein Raster mit mindestens etwa 20 Kameras an zufälligen Punkten und eine Auswertung nach REM oder CTDS; auch dann bleibt die Schätzung unscharf. Für die Frage, ob der Wald sich verjüngt, liefert das Verbissgutachten die direktere Antwort (siehe `verbiss-und-schaelgutachten-thueringen.md`).
- Datenschutzauflagen in Thüringen siehe `../alltag/wildkameras-datenschutz.md`.

## Bedeutung für die Simulation

Vorschlag, die Kamera als **Messgerät mit Fehler** abzubilden. Der wahre Bestand bleibt verborgen; der Spieler sieht nur Beobachtungen.

1. **Einzelkamera (Nachweis und Index).** Je Kamera und Tag entstehen Ereignisse mit der Rate λ = D · v · r · (2 + θ) / π je Art (REM-Gleichung rückwärts) [palencia-2022-rem-zuverlaessigkeit, S. 673]. Die Ereigniszahlen schwanken zwischen Standorten stärker als zufällig (negative Binomialverteilung); Klumpungsparameter k beim Reh etwa 1,0, beim Rothirsch etwa 0,5 [wohlfahrt-2025-rem-kleine-reviere, S. 8–11]. Eingangsgrößen: wirksamer Radius r ≈ 4,5–4,9 m, Winkel θ 0,38–0,96 rad, Tageslaufstrecke v 1,8–15,8 km/Tag je Art und Gebiet [palencia-2022-rem-zuverlaessigkeit, Tab. 2].
2. **Standorttyp als Spielerentscheidung.** „Raster“ = unverzerrt. „Wechsel“, „Kirrung“, „Suhle“ = höhere Ereignisrate und damit Überschätzung, wenn der Spieler daraus eine Dichte rechnet [palencia-2022-rem-zuverlaessigkeit, S. 677–678]. Belegt sind für Hirsche am Wechsel +24 % Erfassungswahrscheinlichkeit gegenüber einem Zufallspunkt, über alle Arten bis zum 9,7-Fachen an Aufnahmen (Weißwedelhirsch und andere Arten in Virginia) [kolowski-forrester-2017-kamerastandort-wechsel, S. 1, 13]. Für Schwarzwild an Mais nennt eine Studie das 2,4-Fache (1,0 bis 5,3 je Durchgang) und 1,8-mal so große Rotten [peris-2019-koeder-wildschwein-kamera, Tab. 1, Tab. 3]; für eine deutsche Kirrung bleibt das eine Schätzung (`wk-koeder-mais-*`).
3. **Dichteschätzung aus einem Kameranetz.** Ergebnis = wahre Dichte × Fehlerfaktor, lognormal mit Variationskoeffizient CV = max(CV_min, CV_20 · √(20/n)), n = Zahl der Standorte. CV_20 Reh 0,42, Rothirsch 0,51; CV_min Reh 0,24, Rothirsch 0,39 [wohlfahrt-2025-rem-kleine-reviere, Tab. 2, S. 10–11]. Die Wurzelformel ist eine eigene Annahme, an den Eichpunkten belegt.
4. **Systematischer Fehler bei sauberem Vorgehen:** verhaltensbedingt je Jahreszeit bis ±19 % [henrich-2022-rem-ctds-rotwild-reh-bayerwald, S. 7, 10–11], als zufälliger Saisonfaktor. Radius nach Herstellerangabe statt aus Bildern geschätzt: Unterschätzung [palencia-2022-rem-zuverlaessigkeit, S. 678].
5. **Luchs und Wildkatze:** Fang-Wiederfang mit Variationskoeffizient um 0,34 [port-2024-luchs-scr-pfaelzerwald, Tab. 3]; bei höchstens 10 Tieren nur Mindestzahl [reinhardt-2015-bfn-skript-413-monitoring-wolf-luchs-baer, S. 52].
6. **Betrieb:** Anschaffung 125–300 € je Kamera, Gehäuse und Schloss rund 100 €, Funktarif 29–144 € im Jahr; Ausfall rund 12 % der Kameras je Durchgang, davon Diebstahl rund 1 % [wohlfahrt-2025-rem-kleine-reviere, S. 4]; Auswertung etwa 1 min je Foto ohne KI-Vorfilter [henrich-2021-rotwildmonitoring-boehmerwald, Tab. 4], mit Vorfilter rund 80 % weniger Handarbeit [beery-2019-megadetector-pipeline, S. 2].
7. **Kopplung an den Datenschutz:** Kameras an Wegen erzeugen ein Bußgeldrisiko; tagsüber abgeschaltete Kameras haben weniger wirksame Kameratage (siehe `../alltag/wildkameras-datenschutz.md`).

## Offene Fragen

- Pfeffer u. a. 2018 und die späteren ENETWILD-Berichte konnten nicht gelesen werden (Zugangssperren). REM und REST sind seit dem 26.12.2026 am Original belegt; vom Methodenvergleich in Spanien fehlen die Werte je Bestand. Die Raum-Zeit-Modelle sind seit dem 26.12.2026 am Original belegt; ein Test im mitteleuropäischen Wald ist nicht gelesen. Der Leitfaden von 2018 ist gelesen: Für Schwarzwild empfiehlt er mindestens 5 × 5 Kameras im Abstand von 1,5 km, einen Monat lang, ohne Köder [enetwild-2018-leitfaden-wildschweindichte, Abschn. 5.2].
- Ergebnisse des Göttinger Schalenwildmonitorings im Thüringer Wald.
- Wie stark eine Kirrung die Ereignisrate in Mitteleuropa erhöht; für Mais liegt nur ein katalanisches Gebiet vor [peris-2019-koeder-wildschwein-kamera]. Die zweite gelesene Köderstudie prüfte Fleisch, Fisch, Erdnussbutter und Katzenurin, keinen Mais [ferreira-rodriguez-2019-koeder-kamerafallen].
- Verlustquote durch Diebstahl je Kamera und Jahr in Deutschland. Aus Idaho ist nur bekannt, dass in mindestens 2,5 m Höhe eine von 207 Kameras gestohlen wurde [jacobs-2018-kamerafallen-leistung-hoehe, Diskussion].
- Effekt der Datenschutzauflagen (Höhe ≤ 1 m, Ausrichtung auf den Boden) auf den wirksamen Erfassungsradius.
