---
titel: Strecke von Bewegungsjagden – Messreihen, Entnahmeanteil je Jagd und Prüfung des Wildmoduls
thema: wild-jagd
status: umstritten
stand: 2026-12-26
geltung: Deutschland (Messwerte Rheinland-Pfalz, Bayern, Baden-Württemberg, Berlin, Sachsen); Vergleich Niederösterreich, Italien, Polen; Folgerungen für Thüringen
quellen: [hohmann-2018-jagdruhe-pfaelzerwald, lang-2010-bewegungsjagd-rehe-kastl, goll-2025-jagdkonzept-mottingeramt, scillitani-2010-drueckjagd-raumverhalten-wildschwein, bobek-2021-drueckjagd-dichte-wildschwein-polen, linderoth-2008-aufwand-schwarzwildjagd, bwlt-2025-drs-17-8691-drueckjagden-boeblingen, hupe-2020-bejagungsstrategien-berlin, varuzza-2023-hunde-strecke-wildschwein, bwlt-2011-drs-14-7438-bewegungsjagd, sachsenforst-2023-rotwildmanagement-pro-waldumbau, schoenfeld-mueller-2017-rehwild-zaehltreiben, deutz-pless-2006-oebf-stoeberjagd-wildbret, spichale-engel-2010-ansitzdrueckjagd, sigmund-2018-schwarzwildbewirtschaftung-bw, thueringenforst-2026-allgemeines-jagd, bylt-2020-drs-18-9322-saufang-nachtziel, heute-2022-rehwildprojekt-nrw, tlt-2017-drs-6-4860-jagd-suedthueringen, tlt-2023-drs-7-8489-rehwildstrecke, lanuv-2020-damwild-brachter-wald, nnz-2025-gesellschaftsjagden-thueringenforst, ljv-th-2026-jagdstrecke-2025-26, vajas-2020-jagdaufwand-wildschwein]
---

# Strecke von Bewegungsjagden: Messreihen und Modellprüfung

## Kurzfassung

Dieser Eintrag sammelt Strecken von Drück-, Stöber- und Ansitzdrückjagden, bei denen die Bedingungen bekannt sind: Fläche, Schützen, Hunde, Dauer und möglichst die Wilddichte. Ablauf, Kosten und Personal stehen in `bewegungsjagd-organisation-und-zahlen.md` und `../verfahren/bewegungsjagd-drueckjagd.md`.

- **Messreihen mit Wilddichte gibt es fast nicht.** Nur der Pfälzerwald liefert Strecke je 100 ha Treibfläche und eine gemessene Dichte für dasselbe Gebiet [hohmann-2018-jagdruhe-pfaelzerwald, S. 7, Kap. 4.2.3]. Daraus folgt je Jagd ein Entnahmeanteil von rund 8 % des Rehbestands, rund 23 % des Rotwilds und rund 20 % des Schwarzwilds (eigene Rechnung). Ämter erfassen Bewegungsjagden je Jagd in der Regel nicht zentral (Thüringen, Bayern, Bund; siehe Offene Fragen).
- **Die Spanne zwischen den Jagden ist groß.** Je 100 ha Treibfläche wurden erlegt:
  - Rehe: 0,3–0,8 (Standschnaller-Jagd Niederösterreich), rund 5,6 (Stöberjagd Kastl), 2,4–7,6 (Berlin);
  - Sauen: 1,0 (Pfälzerwald), 2,5 (Apennin), 4–5 (Berlin).
  [goll-2025-jagdkonzept-mottingeramt, Tab. 1–2; lang-2010-bewegungsjagd-rehe-kastl, Tab. 1–2; hupe-2020-bejagungsstrategien-berlin, S. 26–27; scillitani-2010-drueckjagd-raumverhalten-wildschwein, Ergebnisse]
- **Strecke je Schütze ist kein fester Wert.** Sie hängt von der Fläche je Schütze und von der Wildart ab:
  - Sauen: 0,07 (Polen, je Treiben), 0,12 (Italien), 0,24 (Böblingen), 0,28 (Schönbuch);
  - Rehe: 0,04–0,12 (Niederösterreich), 0,19 (Schönbuch), 0,53–0,73 (Kastl).
- **Berichtigung:** Die Angabe „0,1–0,5 Stück je Schütze“ (Kennzahl `ja-bj-strecke-je-schuetze`) vermischt Wildarten. Der Höchstwert 0,47 aus dem Schönbuch zählt Sauen und Rehe zusammen; Sauen allein sind es 0,28.
- **Bewertung des Wildmoduls:**
  - Das Modul trifft Jagden mit wenig Hunden und mäßigem Erfolg (Pfälzerwald, Niederösterreich).
  - Intensive Stöberjagden unterschätzt es stark: Kastl um rund das Zehnfache, Berlin um mindestens das Fünffache.
  - Für große Flächen mit wenigen Hunden rechnet es durch einen Fehler im Hundeterm gegen null.
  - Einzelheiten und Änderungsvorschläge unter „Bedeutung für die Simulation“.
- **Status `umstritten`:** Die Messungen widersprechen sich um eine Größenordnung, und die Ursachen sind nicht getrennt gemessen.

## Grundlagen

**Was die Strecke einer Jagd bestimmt.** Erlegt wird nur, was in der Treibfläche steht, vor einen Schützen kommt („Anlauf“), beschossen wird und fällt. Für jede dieser Stufen gibt es einzelne Messungen:

| Stufe | Messung | Fundstelle |
|---|---|---|
| Wild bleibt liegen | 24 % der besenderten Rotten in der Treibfläche blieben die ganze Jagd liegen; die übrigen zogen erst, als Hunde sie fanden | [scillitani-2010-drueckjagd-raumverhalten-wildschwein, Ergebnisse] |
| Wild verlässt die Fläche | 80 % der besenderten Rothirsche verließen bei 29 Drückjagden das Jagdgebiet. In 78 % der Fälle, in denen Stöberhunde nahe kamen, wich das Wild nicht aus | [sachsenforst-2023-rotwildmanagement-pro-waldumbau, Kap. 6.6, S. 82–83] |
| Wild bricht zurück | Bei einem Zähltreiben mit Treibern im 30-m-Abstand brachen 14 von 22 gesehenen Rehen nach hinten durch (eigene Rechnung, Doppelzählung möglich) | [schoenfeld-mueller-2017-rehwild-zaehltreiben, Abschn. 3.1] |
| Anblick je Stand | Kastl: 76–91 % der Schützen sahen Rehe. Niederösterreich: 18–19 von 25–26 Ständen hatten Anblick, rund 1 Stück je Schütze | [lang-2010-bewegungsjagd-rehe-kastl, S. 88; goll-2025-jagdkonzept-mottingeramt, S. 30, 33] |
| Gesehen → erlegt | Reh: 30 % (Kastl), 5–12 % (Niederösterreich), 8–20 % (Berlin). Rotwild: 13 von 67 gesehenen (19 %), 29 % der Freigabe (Salzburg) | [lang-2010-bewegungsjagd-rehe-kastl, Tab. 3; goll-2025-jagdkonzept-mottingeramt, eigene Rechnung; hupe-2020-bejagungsstrategien-berlin, S. 26–27; deutz-pless-2006-oebf-stoeberjagd-wildbret, S. 6] |
| Schüsse je Stück | 2,08 (Brandenburg, Ansitzdrückjagden); 1,64 (Kastl, eigene Rechnung) | [spichale-engel-2010-ansitzdrueckjagd; lang-2010-bewegungsjagd-rehe-kastl, Tab. 2] |

Den Anteil des anwesenden Wildes, der vor die Schützen kommt, hat keine gelesene Quelle gemessen. Eine Studie, die das für Sauen abhängig von Schützenzahl und Rottengröße bestimmt, war nicht frei lesbar (Wunschliste).

**Einflussgrößen.**
- *Schützendichte:* Im Apennin (rund 630 Jagden) erklärten Schützen-, Treiber- und Hundedichte zusammen nur 2,5 % der Streuung. Signifikant war nur die Schützendichte, und zwar schwach [scillitani-2010-drueckjagd-raumverhalten-wildschwein, Tab. 1]. In Südfrankreich war die Zahl der Schützen der wichtigste Einfluss (siehe `wetter-mond-wild-und-jagd.md`, vajas-2020). In Nordostfrankreich (361 Treiben) war die Zahl der Schützen ebenfalls die wichtigste Größe: Von 26 auf 57 Schützen stieg die erwartete Strecke von 2–4 auf 6–9 Sauen, ohne Sättigung [vajas-2020-jagdaufwand-wildschwein, S. 5].
- *Hunde:* In Kampanien brachte jeder zusätzliche Hund 0,063 Sauen je Jagd mehr, ohne Flächenbezug und nicht ursächlich [varuzza-2023-hunde-strecke-wildschwein, Tab. 3]. Im Apennin hatte die Hundedichte keine Wirkung. Für Rehe ist keine Hundewirkung gemessen. Die Autoren aus Kastl halten den Einsatz kurzläufiger Stöberhunde für den Hauptgrund ihres Erfolgs (Deutung, keine Messung) [lang-2010-bewegungsjagd-rehe-kastl, S. 90]. In Nordostfrankreich trug die Zahl der Hunde nichts bei; dort jagte aber jedes Treiben mit Hunden, im Mittel mit 14 [vajas-2020-jagdaufwand-wildschwein, S. 4, S. 7]. Das sagt nur etwas über mehr oder weniger Hunde, nicht über mit oder ohne.
- *Treiber:* ohne gemessene Wirkung (Apennin, Kampanien).
- *Wiederholung:* Im Apennin wurde dieselbe Fläche im Mittel 2,6-mal je Saison bejagt. Drei Rotten gaben ihr Gebiet auf, ein Streckenrückgang ist nicht beziffert [scillitani-2010-drueckjagd-raumverhalten-wildschwein, Ergebnisse]. In Kastl laufen die Jagden seit 1998 auf derselben Fläche, und die Strecke stieg [lang-2010-bewegungsjagd-rehe-kastl, S. 87–88].
- *Jagdregime:* Im sächsischen Forstbezirk Neudorf verdoppelte sich die Rotwildstrecke im Landeswald nach der Umstellung auf Bewegungsjagden von 208 auf 407 Stück im Jahr. Die Frühjahrsdichte sank dabei von 9–10 auf 4–5 Stück je 100 ha Wald [sachsenforst-2023-rotwildmanagement-pro-waldumbau, Kap. 5.2, S. 54–55].

**Strecke je Treiben oder je Jagdtag.** Bobeks „hunting plot“ ist ein einzelnes Treiben von 75–100 ha. Über alle Gesellschaftsjagden fielen in Nordostpolen rund 18–21 Sauen je Jagdtag, je standardisiertem Treiben dagegen 1,0–1,3 (eigene Rechnung) [bobek-2021-drueckjagd-dichte-wildschwein-polen, S. 935–937]. Die Zahl der Treiben je Tag nennt der Artikel nicht. Der Bezug „je Treiben“ entspricht deshalb eher einem Treiben von 75–100 ha als einer deutschen Jagd von 3 h auf mehreren hundert Hektar.

## Zahlen

### Jagden mit bekannten Bedingungen

| Jagd | Fläche, Personal, Dauer | Dichte | Strecke je Jagd | je 100 ha | je Schütze | Fundstelle |
|---|---|---|---|---|---|---|
| Pfälzerwald, Regie-Drückjagden 2007–2015 | rund 13–20 Schützen je 100 ha (Grafik) | Reh 4,5; Sau ca. 5; Rot 3,3–3,7 je 100 ha Wald (Frühjahr, Genotypisierung) | – | Reh 0,2–0,5; Sau ca. 1,0 (<0,5 bis >2); Rot 0,6–1,0 | Reh rund 0,02, Sau rund 0,06, Rot rund 0,05 (eigene Rechnung) | [hohmann-2018-jagdruhe-pfaelzerwald, S. 7, S. 58, Abb. 36–37] |
| Kastl (Bayern, Staatswald), Dezember 2006–2009 | 550–600 ha, 45–62 Schützen, 22–30 Stöberhunde, 2–4 Durchgeher, 2,5 h | nicht gemessen; Jahresstrecke 7,0 Rehe je 100 ha | 27–40 Rehe | 4,9–6,7 | 0,53–0,73 | [lang-2010-bewegungsjagd-rehe-kastl, Tab. 1–2, S. 86] |
| Niederösterreich, Nov. 2023 / Dez. 2024, dieselbe Fläche | 318 / 374 ha, 25 / 26 Schützen, 8 / 10 Hunde (Standschnaller), 3 h | Mindestbestand aus Anblick 6,0 / 6,7 Rehe je 100 ha | 1 Reh + 1 Rotwild / 3 Rehe | 0,63 / 0,80 | 0,08 / 0,12 | [goll-2025-jagdkonzept-mottingeramt, Tab. 1–2, S. 29–33] |
| Nördlicher Apennin, 2003–2005, rund 630 Jagden | im Mittel 165 ha (34–649), 23 Jäger, 8 Hunde, 3 h 40 min | nicht gemessen | 2,74 Sauen | 2,49 | 0,12 je Jäger | [scillitani-2010-drueckjagd-raumverhalten-wildschwein, Ergebnisse] |
| Châteauvillain (Nordostfrankreich), 361 Treiben 2009–2013 | Treiben 30–300 ha, 47 Schützen, 19 Treiber, 14 Hunde | nicht gemessen | 6,7 Sauen je Treiben | – | 0,14 (eigene Rechnung) | [vajas-2020-jagdaufwand-wildschwein, S. 4] |
| Nordostpolen, 2012–2014 | Treiben 75–100 ha, 15–20 Schützen, 8–12 Treiber, 3–5 Hunde | 6,5–12,2 Sauen je km² Wald (Februar) | 0,55–1,87 je Treiben; rund 18–21 je Jagdtag | 0,6–2,1 je Treiben | 0,03–0,11 je Treiben | [bobek-2021-drueckjagd-dichte-wildschwein-polen, Tab. 1, S. 935–937] |
| Böblingen, 67 Jagden 2002–2006 | 400–1.700 ha, 21 Schützen, 9 Treiber, 7 Hunde | nicht gemessen | 5 Sauen | 0,3–1,3 | 0,24 | [linderoth-2008-aufwand-schwarzwildjagd, S. 44] |
| Schönbuch 2024, 16 Reviere | 369 Schützen, 250 Treiber, 92 Hunde, Fläche nicht genannt | nicht gemessen | 103 Sauen, 70 Rehe | – | Sau 0,28, Reh 0,19 | [bwlt-2025-drs-17-8691-drueckjagden-boeblingen, S. 2] |
| Berlin, 2016 / 2017 | 500 ha, 53 / 57 Stände | nicht gemessen (Stadtwald) | 12 / 38 Rehe, 21 / 26 Sauen | Reh 2,4 / 7,6; Sau 4,2 / 5,2 | Reh 0,23 / 0,67; Sau 0,40 / 0,46 | [hupe-2020-bejagungsstrategien-berlin, S. 26–27] |
| Oberhof (ThüringenForst), 16 Jagden 2016–2017 | Fläche und Schützen nicht genannt | nicht gemessen | rund 15 Stück (4,4 Rotwild, 6,8 Rehe, 3,7 Sauen) | – | – | [tlt-2017-drs-6-4860-jagd-suedthueringen, S. 1–2] |

Alle Werte je 100 ha und je Schütze, die nicht wörtlich in der Quelle stehen, sind eigene Divisionen.

### Entnahmeanteil je Jagd (erlegt geteilt durch anwesend)

| Art | Wert | Grundlage |
|---|---|---|
| Reh | 0,08 (0,04–0,11) | Pfälzerwald: Strecke 0,2–0,5 / Dichte 4,5 [hohmann-2018-jagdruhe-pfaelzerwald] |
| Rotwild | 0,23 (0,16–0,30) | Pfälzerwald: 0,6–1,0 / 3,5 |
| Schwarzwild | 0,20 (0,1–0,4) | Pfälzerwald: ca. 1,0 / ca. 5 |
| Schwarzwild je Treiben | 0,15 | Bobek, Mitten der Spannen (Wildmodul, `sa-gj-bezug-bobek`) |
| Reh, Stöberjagd Kastl | 0,3–0,45 (Schätzung) | Kastl: 5,6 Rehe je 100 ha bei einer angenommenen Dichte von 13–20 Rehen je 100 ha. Diese Dichte ist aus der Jahresstrecke von 7,0 über das Gleichgewicht des Wildmoduls zurückgerechnet, nicht gemessen |

Dichte und Strecke stammen im Pfälzerwald aus verschiedenen Jahren. Die Werte sind Größenordnungen.

### Anteil der Bewegungsjagden an der Jahresstrecke

| Art | Anteil | Ort | Fundstelle |
|---|---|---|---|
| alle Schalenwildarten | etwa 40 % | Thüringer Landeswald (ohne Bezugsjahr) | [thueringenforst-2026-allgemeines-jagd] |
| Rotwild | 70–90 % (Erfahrungswert) | Baden-Württemberg | [bwlt-2011-drs-14-7438-bewegungsjagd, S. 3–4] |
| Schwarzwild | „die Hälfte“ (Erfahrungswert); 47 % Böblingen; 39 % BaySF 2019/20; 29 % Befragung BW 2016/17 | BW, Bayern | [bwlt-2011-drs-14-7438-bewegungsjagd; linderoth-2008-aufwand-schwarzwildjagd, S. 47; bylt-2020-drs-18-9322-saufang-nachtziel, S. 2; sigmund-2018-schwarzwildbewirtschaftung-bw, S. 41–42] |
| Rehwild | „ein gutes Drittel“ (BW); 29 % Kastl; 36–39 % Berlin; NRW-Projekt zuerst etwa die Hälfte, später ein Viertel | BW, Bayern, Berlin, NRW | [bwlt-2011-drs-14-7438-bewegungsjagd; lang-2010-bewegungsjagd-rehe-kastl, S. 86; hupe-2020-bejagungsstrategien-berlin, S. 27; heute-2022-rehwildprojekt-nrw, Tab. 4] |

**Zeitaufwand je Stück.** Gemessen sind: 4,9 Mannstunden je Reh in Kastl gegen 5,8–8,0 in Ansitzstudien [lang-2010-bewegungsjagd-rehe-kastl, Tab. 3] und 20 Mannstunden je Sau auf Böblinger Drückjagden (mit Treibern) gegen 30 am Kirrungsansitz [linderoth-2008-aufwand-schwarzwildjagd, Tab. 1]. Weitere Werte stehen in `jagdaufwand-und-erfolg.md`. Die Vorbereitung der Jagdleitung ist in keinem dieser Werte enthalten.

Maschinenwerte: `../zahlen/bewegungsjagd-strecke.json`, Kennungen `bjs-*`.

**Damwild (Ergänzung 23.12.2026).** Im eingezäunten Brachter Wald (Nordrhein-Westfalen, 855 ha, rund 40 Stück je 100 ha) brachten drei Jagden im Jahr mit im Schnitt 50 Schützen und 20 Hunden je 24 Stück Damwild und 2 Sauen [lanuv-2020-damwild-brachter-wald, S. 26–29]. Das sind 2,8 Stück Damwild je 100 ha, 0,5 je Schütze und rund 7 % des Bestands je Jagd (eigene Rechnung).

**Thüringer Landeswald.** Im Winter 2024/25 gab es rund 300 Ansitz-Drückjagden auf rund 190.000 ha. Sie brachten rund die Hälfte der Strecke, beim Schwarzwild bis zu 70 % [nnz-2025-gesellschaftsjagden-thueringenforst]. Bei 21.721 Stück Schalenwild im Fiskuswald 2024/25 [ljv-th-2026-jagdstrecke-2025-26, Tab. 3] ergibt das grob 36 Stück je Jagd (eigene Rechnung, obere Schätzung: Bundesforst und Fallwild sind enthalten).

## Berichtigungen

- `ja-bj-strecke-je-schuetze` (0,25; 0,1–0,5 Stück): Der Höchstwert 0,47 (Schönbuch) zählt 103 Sauen und 70 Rehe zusammen. Für Sauen allein: alt 0,47 → neu 0,28; für Rehe 0,19 [bwlt-2025-drs-17-8691-drueckjagden-boeblingen, S. 2]. Böblingen (0,24) bezieht sich auf 400–1.700 ha. Die Prüfung des Wildmoduls hat dagegen 140 ha angenommen.
- Pfälzer Strecken je 100 ha (`jv-drueckjagd-strecke-100ha-*-rlp`): Die Anmerkung „ohne Dichte“ ist überholt. Der Bericht nennt Dichten für Rehwild (4,5), Schwarzwild (ca. 5) und Rotwild (3,3–3,7) [hohmann-2018-jagdruhe-pfaelzerwald, S. 7] sowie eine Schützendichte von rund 13–20 je 100 ha (Abb. 36–37).
- Kastl: Die Tabellenwerte gelten je Jagd (eine Dezemberjagd je Jahr), nicht je zwei Jagden.

## Streitpunkte

- **Hohe oder niedrige Strecke?** Kastl und Berlin erlegen fünf- bis zehnmal so viel je 100 ha wie der Pfälzerwald oder Niederösterreich. Mögliche Ursachen, keine davon getrennt gemessen:
  - Dichte (Stadtwald Berlin; Kastl in einer Pionierphase der Rehe);
  - Hundeeinsatz (Kastl 1 Hund je 23 ha mit Durchgehern, Niederösterreich 1 Hund je 37–40 ha vom Stand);
  - über Jahre verbesserte Stände;
  - Freigabe und Schussdisziplin (gesehen → erlegt 30 % gegen 5–12 %);
  - Zielart: Im Pfälzerwald galten die Jagden vor allem Rot- und Schwarzwild.
- **Wirkung der Hunde.** Kampanien: positiv; Apennin: keine; Kastl: Deutung als Hauptgrund. Gemessen ist eine Hundewirkung nur für Sauen, und dort nicht ursächlich. In Nordostfrankreich zeigte die Hundezahl keine Wirkung [vajas-2020-jagdaufwand-wildschwein, S. 7].

## Bedeutung für Waldbesitzer

Eine Bewegungsjagd bringt je 100 ha meist weniger als ein Stück je Art, wenn wenig Hunde eingesetzt werden. Eingespielte Stöberjagden mit vielen kurzjagenden Hunden kommen bei Rehen auf ein Mehrfaches. Wer seine Strecke steigern will, sollte nach den Belegen eher auf Hunde, gute Stände und eine klare Freigabe setzen als auf viele Schützen. Auf kleinen Flächen verlassen die meisten Stücke das Gebiet (beim Rotwild 80 %). Gemeinsame Jagden mit den Nachbarn verringern diesen Verlust; dazu gehört in Thüringen die Anzeige überjagender Hunde. Für Sauen gilt das nur eingeschränkt: In Nordostfrankreich brachten vor allem mehr Schützen mehr Strecke, und im Februar fielen 28–40 % weniger Sauen als in den drei Monaten davor [vajas-2020-jagdaufwand-wildschwein, S. 5].

## Bedeutung für die Simulation

### Gegenrechnung des Wildmoduls

Die Rechnung lautet je Art $N \cdot (1 - e^{-k})$. Dabei ist $k = -\ln(1 - p_\text{Bezug}) \cdot (\text{Stände je 100 ha} / s_\text{Bezug})^{0{,}8} \cdot F(t) \cdot R \cdot W$, bei Sauen kommt der Hundeterm $h_S$ hinzu (README des Moduls). Die Tabelle nennt die Dichte, die das Modul mit den heutigen Parametern bräuchte, um die beobachtete Strecke zu liefern (eigene Rechnung mit `gesellschaftsjagdStrecke`):

| Jagd | beobachtet | nötige Modelldichte | gemessene oder plausible Dichte | Urteil |
|---|---|---|---|---|
| Pfälzerwald, Reh je 100 ha | 0,35 | 6,0 | 4,5 | passt (Modell rund 25 % zu niedrig) |
| Pfälzerwald, Rotwild je 100 ha | 0,8 | 4,0 | 3,3–3,7 | passt |
| Pfälzerwald, Sau je 100 ha | 1,0 | 7,7 | ca. 5 | Modell rund 35 % zu niedrig |
| Niederösterreich 2023 / 2024, Reh | 1 / 3 | 9,4 / 26 | Mindestbestand 6–7, Abschussplan 6,75 je 100 ha | plausibel bis zu niedrig |
| Kastl, Reh | 32 | 158 | etwa 13–20 (aus der Jahresstrecke rückgerechnet, nicht gemessen) | **rund 8- bis 12-fach zu niedrig** |
| Berlin 2017, Reh / Sau | 38 / 26 | 174 / 55 | unbekannt, aber nicht so hoch | **mindestens 5-fach zu niedrig** |
| Apennin, Sau (165 ha, 23 Jäger, 8 Hunde) | 2,74 | 13,8 | unbekannt | nicht entscheidbar |
| Böblingen, Sau (21 Schützen, 7 Hunde) | 5 | 400 ha: 27; 1.000 ha: kein Wert | 6,5–12 (polnischer Bereich) | **zu niedrig; ab etwa 600 ha liefert das Modell null** |

Das Modul liefert damit für Jagden nach Pfälzer oder niederösterreichischem Muster plausible Werte. Die Abweichung zu den „dokumentierten 0,1–0,5 je Schütze“ hat vier Ursachen:

1. **Flächenbezug im Test.** Die Böblinger Prüfung im Modul nimmt 140 ha an, die Jagden umfassten aber 400–1.700 ha. Der Vergleichswert 0,1–0,5 enthält außerdem Rehe (siehe Berichtigung).
2. **Fehler im Hundeterm (Schwarzwild).** $h_S = 0{,}063 \cdot (\min(H/100\,\text{ha}; 8{,}7) - 4{,}5) \cdot A/100$ wird negativ, sobald weniger als 4,5 Hunde je 100 ha jagen. Weil er mit der Fläche wächst, löscht er die Strecke großer Jagden aus. Beispiel: 21 Schützen, 7 Hunde, 5 Sauen je 100 ha ergeben auf 100 ha 0,92 Sauen, auf 400 ha 0,38 und auf 1.000 ha 0. Die belegte Größe (`jv-hund-strecke-je-hund-sw`) gilt je Hund und Jagd, nicht je Hund und 100 ha. Im Apennin war gar keine Hundewirkung messbar.
3. **Bezug je Treiben statt je Jagd (Schwarzwild).** $p_\text{Bezug}$ = 0,148 stammt aus einzelnen polnischen Treiben von 75–100 ha. Ein polnischer Jagdtag brachte rund 18–21 Sauen. Für eine dreistündige deutsche Jagd ist der Pfälzer Wert von rund 0,20 bei gemessener Dichte der bessere Bezug.
4. **Bezugsdichte (Reh, Rotwild).** Der Bezug teilt die Pfälzer Strecke durch die Thüringer Referenzdichte (damals 6,28 Rehe, seit der Berichtigung der Jagdstrecke 5,51; 4,23 Rotwild je 100 ha), nicht durch die Pfälzer Messung (4,5 bzw. 3,5). Dadurch ist $p_\text{Bezug}$ beim Reh um rund 30 % zu klein (0,056 statt 0,078) und beim Rotwild um rund 20 % (0,19 statt 0,23).

Die große Lücke bei Kastl und Berlin erklären diese vier Punkte nicht. Dort liegt die **Anlauf- und Schussquote** um ein Vielfaches über der Pfälzer Quote. Das Modul kennt für Rehe keinen Einfluss von Hunden oder Jagdform; die Schützendichte allein (Elastizität 0,8) kann den Unterschied nicht erzeugen. Kastl hatte sogar weniger Stände je 100 ha (9,2) als der Pfälzerwald.

**Flächenbezug der Dichte im Spiel.** Die Referenzdichten des Moduls beziehen sich auf 100 ha Jagdfläche einschließlich Feld (Reh: Thüringer Strecke 2,94 je 100 ha Jagdfläche). Im Landeswald, also fast nur Wald, liegt die Rehstrecke bei 5,8–6,3 je 100 ha [tlt-2023-drs-7-8489-rehwildstrecke, Anlage 2, Kennzahl `jagd-streckendichte-rehwild-th-landesforst`]. Die Drückjagd-Bezüge aus dem Pfälzerwald und aus Polen gelten je 100 ha Wald. Ein Waldrevier im Spiel, das mit der Thüringer Referenzdichte startet, hat damit für eine Drückjagd etwa halb so viel Wild, wie ein Thüringer Wald trägt. Bei Sauen ist der Abstand noch größer: Die Referenzdichte ist 0,84 je 100 ha, gemessen sind 5 im Pfälzerwald und 6,5–12 in Polen.

### Empfohlene Änderungen (Code nicht geändert)

1. **Bezug Reh und Rotwild** (`gesellschaftsjagdBezug`, Annahme `sa-gj-bezugsdichte`): Die Pfälzer Strecke durch die Pfälzer Dichte teilen, nicht durch `P.arten[art].referenzdichte`. Dann ist $p_\text{Bezug}$ für Reh 0,078 (`bjs-pfalz-entnahme-je-jagd-reh`, aus `jv-drueckjagd-strecke-100ha-reh-rlp` / `bjs-pfalz-dichte-reh-2011`) und für Rotwild 0,23 (`bjs-pfalz-entnahme-je-jagd-rot`). Standbezug `staendeBezug` = 16 statt Mitte 15 (`bjs-pfalz-schuetzendichte`; ersetzt `sa-gj-staende-bezug`).
2. **Bezug Schwarzwild:** $p_\text{Bezug}$ = 0,20 bei 16 Ständen je 100 ha und 3 h (`bjs-pfalz-entnahme-je-jagd-schwarz`) statt 0,148 bei 20 Ständen je 100 ha aus Bobek (`sa-gj-bezug-bobek`). Bobek bleibt Prüfpunkt für ein einzelnes Treiben.
3. **Hundeterm Schwarzwild** (`G.hunde`, `sa-gj-hunde`): Den additiven Term $h_S$ durch einen Faktor auf $k$ ersetzen, der nicht unter 1 fällt. Vorschlag (Spielannahme): $f_H = \min(1{,}3;\ 1 + 0{,}035 \cdot \max(0;\ H - 8))$ mit $H$ = Hunde je Jagd. 0,035 ist 0,063 / 1,81, die relative Zusatzstrecke je Hund in Kampanien (`jv-hund-strecke-je-hund-sw`, varuzza-2023, Abschn. 3.1). Die Obergrenze 1,3 ist eine Annahme, weil im Apennin keine Wirkung messbar war (`bjs-scillitani-r2-dichtefaktoren`). Damit fällt die Strecke großer Jagden nicht mehr auf null.
4. **Jagdform Reh** (neue Spielannahme, etwa `sa-gj-reh-stoeberjagd`): ein Faktor auf $k$ für Stöberjagden mit mindestens etwa 4 kurzjagenden Hunden je 100 ha und Durchgehern. Er sollte so gewählt sein, dass Kastl bei 13–20 Rehen je 100 ha getroffen wird: $p_\text{Bezug}$ bei 16 Ständen je 100 ha und 3 h etwa 0,4–0,6 statt 0,078, also ein Faktor auf $k$ von rund 6–11. Als `schaetzung` kennzeichnen, weil die Dichte in Kastl nicht gemessen ist. Für Standschnaller-Jagden mit wenigen Hunden (Niederösterreich) gilt der Pfälzer Bezug ohne Faktor.
5. **Prüfbericht und Test** (`test/jagdarten.test.js`, Fall Böblingen): Fläche 400–1.700 ha statt 140 ha. Als Sollwert die Sauen je Schütze (0,24, `bjs-boeblingen-sauen-je-schuetze`) statt `ja-bj-strecke-je-schuetze`. Zusätzliche Prüfpunkte: Pfälzerwald mit den gemessenen Dichten (`bjs-pfalz-*`), Kastl (`bjs-kastl-*`, erst nach Punkt 4), Niederösterreich (`bjs-goll-*`).
6. **Dichte an der Spielkopplung** (KOPPLUNG, `dichte: W.dichten(revier)`): Für Waldreviere die Dichte je 100 ha Wald übergeben. Die Startwerte eines Waldreviers sollten also nicht die Referenzdichte je 100 ha Jagdfläche sein. Das ist eine Frage der Spielwelt und bleibt offen. Frühjahrsdichte und Bezüge passen zusammen, denn auch die Pfälzer und polnischen Dichten sind Frühjahrs- bzw. Februarwerte.

Mit den Punkten 1–3 ergäbe eine Eigenjagd von 100 ha mit 12 Schützen und 3 h (eigene Rechnung, gleiche Formel):
- bei Thüringer Referenzdichte rund 0,4 Rehe und 0,14 Sauen (heute 0,29 bzw. 0,05; gerechnet mit den Referenzdichten vor dem 23.12.2026);
- bei Walddichten (Reh rund 11, Sau 5 je 100 ha) rund 0,7 Rehe und 0,8 Sauen.

### Kleine Flächen (75–150 ha Eigenjagd)

**Belegt:**
- Treiben von 75–100 ha liefern in Polen 0,6–2 Sauen bei 15–20 Schützen [bobek-2021-drueckjagd-dichte-wildschwein-polen, Tab. 1].
- Im Apennin waren Treibflächen ab 34 ha üblich, im Mittel 165 ha [scillitani-2010-drueckjagd-raumverhalten-wildschwein, Ergebnisse].
- Das NRW-Rehwildprojekt jagte gut 200 ha mit rund 40 Schützen [heute-2022-rehwildprojekt-nrw, S. 12–13].
- Wild flüchtet 1,5–1,8 km und verlässt oft die Fläche (Rotwild 80 %).

**Nicht belegt:**
- Strecke je 100 ha auf Flächen unter 200 ha in Deutschland;
- Verlust an Nachbarreviere;
- Wirkung einer zweiten Jagd im selben Winter.

**Folgerung für das Spiel:** Auf 100 ha mit 10–15 Schützen sind je Jagd weniger als ein Reh und weniger als eine Sau der Normalfall. Mehr ist nur bei hoher Dichte oder als revierübergreifende Stöberjagd mit vielen Hunden plausibel. Das Modul sollte für so kleine Flächen keinen eigenen Bonus erhalten.

## Offene Fragen

- Strecke je Bewegungsjagd im Thüringer Landeswald mit Fläche, Schützen, Hunden und Dichte. ThüringenForst meldet nur Summen (rund 300 Jagden im Winter 2024/25) und erfasst Rehböcke aus Gesellschaftsjagden nicht gesondert [tlt-2023-drs-7-8489-rehwildstrecke, Antwort zu 7–8]. Gesucht ist auch ein Beitrag des Forstamts Oberhof mit der TU Dresden (Wunschliste).
- Anteil des anwesenden Wildes, der vor die Schützen kommt, gemessen an besenderten Tieren. Für Sauen steht die Studie auf der Wunschliste, für Rotwild gibt es eine gesperrte Telemetriearbeit, für Rehe nichts.
- Rehdichte in Kastl und Berlin während der Jagden; ohne sie bleibt die Jagdform-Annahme eine Schätzung.
- Muffelwild: keine Strecke je Bewegungsjagd gefunden. Damwild: nur ein eingezäuntes Gebiet mit sehr hoher Dichte.
- Strecke einer zweiten Jagd auf derselben Fläche im selben Winter.
- Wirkung der Treiber auf die Strecke (Apennin und Kampanien ohne Effekt, sonst nichts).
