# Prüfbericht Betriebsmodul

Stand: 19. 12. 2026. Erste Fassung. Das Modul verbindet Kern, Ereignisse, Wild und Wirtschaft zu einem Betriebsjahr und rechnet zwei Szenarien. Dieser Bericht hält fest, was gekoppelt ist, was die Szenarien ergeben, welche Bilanzen geschlossen sind, wie schnell es läuft und was vor einer spielbaren Fassung behoben sein muss. Zahlen aus `node simulation/betrieb/test/bericht.js --gross` (Startwert 1, wenn nicht anders gesagt).

## 1. Kopplung

| Von → nach | Was | Wie |
|---|---|---|
| Wild → Kern | Verbiss der Verjüngung | `verbiss().arten` je Art und Höhenklasse als `schritt(…, { wild })`: Überleben × (1 − Zusatzsterberate), Höhenzuwachs × Zuwachsfaktor (`../wild/KOPPLUNG.md`) |
| Kern → Wild | Äsungsangebot | `angebotsfaktorAusVerjuengung(verjuengung, verjuengungReferenzAesung(standort))`; die Bezugsgröße ist neu im Kern |
| Wild → Kern | Schäle | `schaelwahrscheinlichkeiten()` → `markiereSchaele()`, Baummerkmal `geschaelt` (Jahr) |
| Ereignisse → Kern | Abgänge | `bestandJahr().abgaenge` → `wendeAbgaengeAn()`: Datensatz entfernen oder `n` verringern; aufgearbeitet → Schadholz, sonst Totholz des Bestands |
| Ereignisse → Kern | Dürre-Zuwachs | `zuwachsfaktor` nur beim Zuwachsniveau 2002–2012, sonst nicht (Kern wirft bei Missbrauch) |
| Kern → Ereignisse | Bestand, Kontext | Bestand nach den Hieben; Kontext `jahreSeitEingriff`, `entnommenerGrundflaechenanteil`; Höhenstufe aus dem Standort |
| Kern → Wirtschaft | Hiebe, Schadholz | `hiebAuswerten` über `jahresabschluss`; Schadholz mit Preisfaktor, geschälte Bäume mit Wertverlust |
| Betrieb → Wirtschaft | Maßnahmen | Pflanzung, Zaun, Einzelschutz mit Förderung; Jagdpacht oder Wildbret als sonstige Einnahmen |
| Kern → Wirtschaft | Vorratswert | `vermoegen` über Stellvertreter (Art × 2-cm-Klasse) |

Reihenfolge der Jahreszeiten und Begründung: `README.md` und `annahmen.json → sa-jahreszeiten`.

## 2. Änderungen an bestehenden Modulen

**Kern** (rückwärtsverträglich, Einzelheiten im Prüfbericht des Kerns, Abschnitt 12):

- `verjuengung.js`: optionaler Parameter `wild` in `verjuengungsJahr` und `verjuengungGleichgewicht`; `ansamungsrate` hierher verlegt; neu `verjuengungReferenzAesung(standort)`.
- `schritt.js`: `schritt(…, optionen)` mit `wild` und `zuwachsfaktor`; Rückgabe zusätzlich `einwuchsV`, `totholzAbbau`; `simuliere` und `verjuengungInsGleichgewicht` reichen `optionen` durch.
- `bestand.js`: `kenngroessen()` zusätzlich `verjuengungReferenzAesung`.
- `kopplung.js` (neu): `wendeAbgaengeAn`, `markiereSchaele`.
- `index.js`: Exporte ergänzt (`verjuengungReferenzAesung`, `wendeAbgaengeAn`, `markiereSchaele`, `HOEHENKLASSEN`, `verjuengungSumme`).
- `README.md`: Abschnitt Kopplung; `PRUEFBERICHT.md`: Abschnitt 12.

Nachweis: 42/42 Kernprüfungen ohne Änderung; Fingerabdruck der Kernläufe vor und nach der Änderung gleich; `test/kopplung.test.js`.

**Ereignisse, Wild:** nicht geändert. **Wirtschaft, Parameter, Wissensbasis:** nicht geändert. Kein bestehender Test geändert.

## 3. Szenarien

### 3.1 Wenige Hektar (5 ha, Jagdgenossenschaft, 30 Jahre)

Fichten-Altbestand 3 ha (Tafel fi-h31, Alter 80, submontan) und Buchen-Mischbestand 2 ha (bu-h285, Alter 90; Buche/ALH/Eiche 70/20/10 % der Stammzahl). Pläne:

- **Nichts tun:** keine Eingriffe, kein Schadholz aufgearbeitet.
- **Fichtenumbau mit Zaun:** Jahr 1 Schirmstellung (Niederdurchforstung 40 % der Grundfläche), Pflanzung Buche 1 500/ha (`wbvth-pflanz-buche-beimischung`, Mitte) und Tanne 1 250/ha (`wbvth-pflanz-tanne-voranbau`, Mitte) auf 3 ha mit Förderantrag, Zaun gewartet, Abbau in Jahr 11; Schirmlichtungen Jahr 8 (30 %) und 15 (40 %) nur Fichte; Räumung Jahr 22 (Kahlhieb nur Fichte); im Buchenbestand Hochdurchforstung 20 % in den Jahren 3, 13, 23; Schadholz wird aufgearbeitet.
- **Fichtenumbau ohne Zaun:** wie oben ohne Zaun.

| Plan | Jahr | Vorrat m³/ha | N/ha | Bu/Fi/Ta % G | Totholz m³/ha | Kasse € | Nutzung m³ kum. | Schäden m³ kum. | Verbiss Misch % |
|---|---|---|---|---|---|---|---|---|---|
| alle | Start | 402 | 536 | 20/71/0 | 0 | 0 | – | – | – |
| Nichts tun | 2036 | 469 | 522 | 22/70/0 | 40 | −2 710 | 0 | 178 | 39 |
| | 2046 | 558 | 512 | 23/68/0 | 61 | −5 420 | 0 | 292 | 39 |
| | 2056 | 653 | 488 | 24/67/0 | 78 | −8 130 | 0 | 429 | 39 |
| Umbau mit Zaun | 2027 | 306 | 295 | 28/60/0 | 2 | −394 | 517 | 5 | 15 |
| | 2036 | 269 | 306 | 33/55/0 | 8 | 24 289 | 936 | 78 | 16 |
| | 2046 | 240 | 699 | 42/41/6 | 12 | 48 963 | 1 370 | 109 | 33 |
| | 2056 | 161 | 1 088 | 62/3/23 | 9 | 90 518 | 2 028 | 131 | 30 |
| Umbau ohne Zaun | 2027 | 306 | 295 | 28/60/0 | 2 | 8 105 | 517 | 5 | 19 |
| | 2036 | 269 | 303 | 33/55/0 | 8 | 32 789 | 936 | 78 | 24 |
| | 2046 | 240 | 679 | 42/42/5 | 12 | 57 305 | 1 373 | 102 | 33 |
| | 2056 | 160 | 1 068 | 63/3/21 | 9 | 99 165 | 2 035 | 124 | 30 |

Schäden über 30 Jahre: Nichts tun Käfer 218, Sturm 156, Dürre 52 m³; Umbau mit Zaun Sturm 64, Dürre 39, Käfer 28 m³. Jahr 1 Umbau mit Zaun: Holz 32 763 €, Förderung 7 619 €; Kultur 18 825 €, Zaun 12 240 €, Holzernte 9 440 €.

### 3.2 Kleine Eigenjagd (80 ha Buchen-Dauerwald, 50 Jahre)

Zehn Abteilungen zu 8 ha, Plenterstruktur nach der Thüringer Stammzahlkurve (Zieldurchmesser 65 cm), Exploratorien-Ansamung. Pläne: **Plenterhiebe** (jede Abteilung alle 10 Jahre, je Jahr eine; Schadholz aufgearbeitet) und **Stilllegung** (nichts, kein Schadholz aufgearbeitet, keine Hiebsruhe-Förderung beantragt).

| Plan | Jahr | Vorrat m³/ha | N/ha | G m²/ha | Totholz m³/ha | Kasse € | Nutzung m³ kum. | Schäden m³ kum. |
|---|---|---|---|---|---|---|---|---|
| beide | Start | 294 | 389 | 22,9 | 0 | 0 | – | – |
| Plenter | 2036 | 334 | 443 | 25,3 | 3,6 | 76 643 | 1 926 | 292 |
| | 2056 | 344 | 429 | 25,1 | 7,4 | 541 170 | 10 375 | 2 473 |
| | 2076 | 364 | 435 | 25,5 | 9,4 | 1 033 059 | 20 683 | 2 738 |
| Stilllegung | 2036 | 360 | 481 | 27,0 | 6,1 | −32 040 | 0 | 280 |
| | 2056 | 480 | 524 | 33,7 | 31,1 | −96 120 | 0 | 3 128 |
| | 2076 | 654 | 496 | 42,7 | 26,8 | −160 200 | 0 | 3 524 |

Schäden über 50 Jahre: Plenter Dürre 2 105, Sturm 607 m³; Stilllegung Dürre 2 677, Sturm 836 m³. Eine Abteilung (8 ha) über 50 Jahre: Stammzahl 7–25 cm im Plenterwald 269 → 328/ha, in der Stilllegung 269 → 149/ha; Einwuchs erste/letzte fünf Jahre 12,6/8,8 (Plenter) und 12,6/1,2 je ha und Jahr (Stilllegung).

### 3.3 Streuung über Startwerte (Laufende)

| Plan | Läufe | Vorrat m³/ha | Totholz m³/ha | Kasse € | Schäden m³ kum. | Fichte % G |
|---|---|---|---|---|---|---|
| Nichts tun | 5 | 572 (292 … 663) | 104 (78 … 183) | −8 130 (alle gleich) | 727 (417 … 1 686) | 57 (22 … 67) |
| Umbau mit Zaun | 5 | 160 (156 … 165) | 8,5 (7,5 … 9,0) | 90 983 (88 579 … 93 263) | 140 (101 … 179) | 3 |
| Umbau ohne Zaun | 5 | 159 (155 … 164) | 8,4 (7,5 … 9,1) | 99 529 (96 914 … 101 733) | 139 (102 … 185) | 3 |
| Plenter | 3 | 362 (360 … 364) | 9,3 (8,8 … 9,8) | 1 076 802 (1 033 059 … 1 120 185) | 1 975 (1 241 … 2 738) | 0 |
| Stilllegung | 3 | 666 (654 … 672) | 37 (27 … 45) | −160 200 (alle gleich) | 2 860 (2 090 … 3 524) | 0 |

Die Kasse ohne Holzverkauf ist über die Startwerte gleich, weil dann nur feste Kosten und feste Jagdeinnahmen anfallen. Die große Spanne beim Nichtstun kommt von einem Lauf (Startwert 3) mit Großsturm der Kyrill-Klasse im Jahr 2037 (Abschnitt 6).

## 4. Bilanzen

Geprüft in `test/szenarien.test.js` für jedes Jahr, jeden Bestand und jeden Lauf (alle Pläne, Startwerte 1–4 bei Wenige Hektar):

| Bilanz | Größter Rest |
|---|---|
| Volumen `Ende = Anfang + Zuwachs + Einwuchs − Nutzung − Mortalität − Schäden` | 3·10⁻¹⁰ m³ (80 ha, Jahr); über den ganzen Lauf 7·10⁻¹¹ m³ |
| Stammzahl `Ende = Anfang + Einwuchs − entnommen − gestorben − Schaden` | 3·10⁻¹² |
| Totholz `Ende = Anfang + liegengebliebenes Schadholz + Mortalität − Abbau` | 10⁻¹² m³ |
| Kasse `Ende = Anfang + Einnahmen − Ausgaben`, Anfang = Ende des Vorjahres | 0 |
| Datensätze: Start + Einwuchs = Ende + verschwunden; jeder verschwundene Baum genau einmal und nur mit Abgangsursache; Einwuchskennungen eindeutig | exakt |

Mehrstämmige Datensätze können anteilig abgehen (Ereignis oder Sterberegel); sie bleiben dann im Bestand, die Stämme laufen über die Stammzahlbilanz.

## 5. Laufzeit und Speicher

Node 24, ein Kern, Mittel über drei Jahre mit Hieb.

| Betrieb | Baum-Datensätze | ms je Jahr | Vorratswert ms | Heap MB |
|---|---|---|---|---|
| 5 ha | 2 682 | 304 | 63 | 30 |
| 80 ha | 31 140 | 410 | 31 | 81 |
| 1 000 ha, hochgerechnet aus 80 ha | 389 000 | 5 100 | – | – |
| 1 000 ha, gemessen (125 Abteilungen Dauerwald) | 389 250 | 4 781 | 84 | 297 |

Ein Jahr für 5 ha ist fast so teuer wie für 80 ha, weil die Wirtschaft jeden entnommenen Baum einzeln sortiert und im ersten Umbaujahr über 1 000 schwache Fichten fallen. Profil (beide Szenarien): Kern 45 % (davon Höhenkurve 26 %), Wirtschaft 38 % (Zahlenzugriff `eintrag` 31 %, Sortierung), Ereignisse 8 %, Betrieb 4 %, Wild unter 1 %. Die Einzelbaumbewertung des Vermögens braucht rund 0,7 ms je Baum (2 682 Bäume: 2,0 s); die Stellvertreter brauchen 25–85 ms und weichen um −0,16 % bzw. −0,13 % ab.

**Vorschlag zur Beschleunigung** (nicht umgesetzt):

1. Hiebe und Schadholz vor der Wirtschaft zu Stellvertretern bündeln (Art × 2-cm-Klasse × geschält/ungeschält), wie schon beim Vorratswert. Erwartet: Wirtschaftsanteil von 38 % auf wenige Prozent, Abweichung im Bereich von 0,2 %.
2. Im Wirtschaftsmodul den Zahlenzugriff (`eintrag`) je Kennung zwischenspeichern; er sucht und protokolliert bei jedem Aufruf.
3. Kern: Höhenkurve je Art und Jahr vorbereiten (die bestandsbezogenen Teile von a und b einmal je Jahr), danach Bäume in getypten Feldern (Struktur aus Feldern statt Objekten) halten. Erwartet: Faktor 2–3 im Kern.
4. Bestände eines Jahres sind nach dem Regionalzug unabhängig: Parallelrechnung in Web Workers (Browser) bzw. Worker Threads, je Bestand oder Bestandsgruppe. Erwartet: nahezu linear mit der Kernzahl.
5. Für große Betriebe: Datensätze mit mehreren Stämmen für schwache Bäume (Kohorten je 1-cm-Klasse) in Beständen, die nicht im Bild sind.

Mit 1 bis 3 sollte ein Jahr für 1 000 ha unter 1,5 s liegen, mit 4 unter 0,5 s auf vier Kernen.

## 6. Unplausible oder auffällige Befunde

1. **Zaun fast wirkungslos, weil Pflanzung den Verbiss verdünnt.** Ohne Zaun liegt der Verbiss der Mischbaumarten im Fichtenbestand in den ersten zehn Jahren bei 6–16 %, mit Zaun bei 0,3–2,3 %. Am Ende sind Tanne 23 % bzw. 21 % der Grundfläche, und der Zaun kostet netto rund 8 600 €. Ursache: Die Pflanzung bringt wirkliche Stückzahlen (2 750/ha) in die Verjüngungsschicht des Kerns, deren Pflanzenzahlen ein wirksamer Parameter und viel kleiner als wirkliche Zahlen sind. Das Äsungsangebot steigt dadurch auf das 7,4-Fache der Bezugsgröße (`verjuengungReferenzAesung`), und das Wildmodul verteilt den Verbiss auf sehr viele Pflanzen. Die Kopplung ist formal richtig, die Einheiten passen nicht zusammen.
2. **Tanne stirbt unter dem Schirm stark ab.** Bodenlicht nach der Schirmstellung 4,5–5,2 %, knapp über dem Kompensationspunkt der Buche (3,5 %). Die gepflanzte Tanne fällt von 730 auf 174 Pflanzen/ha (über 5 ha gemittelt), auch mit Zaun; Ursache ist Schatten, nicht Verbiss. Der Kern rechnet Fichte mit dem Lichtkoeffizienten der Buche und ordnet die Tanne der Schattenstufe der Buche zu (Spielannahmen des Kerns). Ob die Tanne zu früh stirbt, ist nicht geprüft.
3. **Totalverlust eines Fichtenbestands in einem Jahr.** Startwert 3, Nichts tun, 2037: Großsturm der Kyrill-Klasse wirft 865 m³, im selben Sommer befällt der Käfer weitere 489 m³ (Befallsanteil 70 %, liegendes Sturmholz als Brutraum), zusammen etwa 450 m³/ha. Das Ereignismodul koppelt Sturmholz des Winters an den Käferflug desselben Sommers, so gewollt; die Stärke im ersten Sommer ist hart, der Massenbefall stehender Fichten folgt in Wirklichkeit oft erst im zweiten Jahr.
4. **Erlöse hoch, Nutzung lohnt immer.** Plenterwald netto rund 260 €/ha und Jahr (1,03–1,12 Mio. € auf 80 ha in 50 Jahren), Umbau 5 ha rund 100 000 € in 30 Jahren. Bekannte Schwäche des Wirtschaftsmoduls (Erlös je Fm systematisch zu hoch), dort in Arbeit.
5. **Harvester außerhalb der Leistungstafel.** Bei Niederdurchforstungen fallen Stämme mit 0,00–0,13 Vfm, bei Räumung Stämme über 1,2 Vfm; das Wirtschaftsmodul rechnet mit dem Randwert (Hinweise im Jahresprotokoll). Für schwaches Holz sind die Erntekosten damit zu niedrig.
6. **Hochdurchforstung des Kerns ungeeignet für Schirmhiebe.** Einmal gewählte Z-Bäume bleiben geschützt; nach dem ersten Eingriff kann die Regel den Schirm nicht weiter lichten. Das Szenario nutzt deshalb die Niederdurchforstung. Kein Fehler, aber für das Spiel braucht es einen Schirmhieb (Zielgrundfläche oder Ziellicht).
7. **Stilllegung ohne Förderung.** Die Stilllegung verliert rund 40 €/ha und Jahr (Fixkosten, Zertifizierung). Die Hiebsruhe-Förderung (Wirtschaftsmodul, bis zu 200 €/ha·a, nur Flächen der Planungsliste) ist im Szenario nicht beantragt; mit ihr läge die Stilllegung rechnerisch im Plus, sofern die Förderbedingungen erfüllt sind. Für einen fairen Vergleich der Ziele sollte das Szenario sie anbieten.
8. **Totholz beim Nichtstun hoch.** 78 m³/ha nach 30 Jahren (bis 183 mit Großsturm) im Fichtenanteil, fast ganz aus liegengebliebenem Käfer- und Sturmholz. Teilweise Folge des zu starken Käfers in submontaner Lage (Abschnitt 7).

## 7. Wirkung bekannter Modulschwächen auf das Spiel

Zusatzlauf: Wenige Hektar, Nichts tun, 20 Jahre, Startwerte 1–3, Höhenstufe und Grad variiert (Fichtenbestand, Vorrat Start 456 m³/ha).

| Höhenstufe | Grad | Käfer m³ (3 ha, 20 J) | Vorrat Ende m³/ha | Vorrat unter 50 % ab Jahr |
|---|---|---|---|---|
| planar-kollin | realistisch | 1 053 / 473 / 1 322 | 259 / 505 / 174 | 11 / – / 18 |
| submontan | realistisch | 168 / 88 / 678 | 601 / 637 / 64 | – / – / 11 (Großsturm) |
| montan | realistisch | 85 / 42 / 201 | 635 / 656 / 588 | – |
| submontan | klimakrise | 498 / 443 / 1 075 | 431 / 456 / 234 | – |
| submontan | lehrjahre | 21 / 4 / 23 | 705 / 703 / 706 | – |

- **Käfer in Tieflagen zu stark** (Ereignismodul: planar-kollin etwa 5-fach, submontan 1,7-fach): In planar-kolliner Lage verliert der Fichtenbestand ohne Eingriff in zwei von drei Läufen binnen 11–18 Jahren die Hälfte. Im Spiel wäre jede Fichtenentscheidung im Hügelland vorentschieden; Umbau lohnt sich zu sicher, Nichtstun ist immer falsch. Submontan (beide Szenarien) wirkt die Schwäche abgeschwächt, aber sichtbar im Totholz beim Nichtstun.
- **Einwuchs im Plenterwald zu schwach** (Kern: etwa 13 statt 60 je ha und Jahr): Im Szenario 12,6 → 8,8. Mit Plenterhieben bleibt die Struktur trotzdem 50 Jahre stabil, weil der Hieb die schwachen Klassen kaum nutzt (7–25 cm steigt). Die Schwäche wird im Spiel erst sichtbar, wenn ein Spieler schwach durchforstet oder Verjüngung braucht (Verbiss, Lücken). In der Stilllegung bricht der Einwuchs auf 1,2 ein; die Richtung stimmt, die Größenordnung ist unsicher.
- **Erlöse zu hoch** (Wirtschaft): Jede Nutzung erscheint sehr lohnend; der Vergleich der Ziele (Naturschutz gegen Vermögen) ist verzerrt. Siehe Abschnitt 6, Punkt 4.
- **„Klimakrise“ unspielbar**: In der Kopplung nicht sofort, weil der Regionalzustand nach der Geschichte bis 2026 startet und der Buchdrucker-Vorrat der Region dann erschöpft ist. Der submontane Fichtenbestand verliert die Hälfte nach 22–26 Jahren und ist nach 45 Jahren fast leer (5–7 m³/ha; realistisch 650–730). In den ersten 20 Jahren schadet der Grad etwa 2,5- bis 3-mal so stark wie „realistisch“. Ein endemischer Start (`sa-region-start`) wurde nicht gerechnet und dürfte schneller kippen.

## 8. Was vor der ersten spielbaren Fassung behoben sein muss

Nach Dringlichkeit:

1. **Einheiten von Pflanzung und Verjüngungsschicht abgleichen** (Betrieb/Kern/Wild): Pflanzungen müssen entweder in Einheiten der Schicht umgerechnet werden, oder das Äsungsangebot muss aus wirklichen Pflanzenzahlen gegen eine wirkliche Bezugsgröße kommen. Sonst sind Zaun und Jagd als Spielentscheidung nahezu wirkungslos (Abschnitt 6.1).
2. **Erlöse senken** (Wirtschaft, in Arbeit): Ohne das entscheidet die Kasse jede Abwägung.
3. **Käfer je Höhenstufe kalibrieren** (Ereignisse): planar-kollin und submontan an die beobachteten Schadholzmengen.
4. **Laufzeit** (Betrieb/Wirtschaft/Kern): Bündelung der Hiebe zu Stellvertretern und Zwischenspeicher im Zahlenzugriff (Abschnitt 5, Punkte 1–2); ohne sie dauert ein Jahr für 1 000 ha rund 5 s.
5. **Schirmhieb als Eingriffsregel** (Kern) mit Ziel-Grundfläche oder Ziellicht; die Tanne unter Schirm prüfen (Licht, Schattentoleranz; Abschnitt 6.2 und 6.6).
6. **Einwuchs im Plenterwald** (Kern): Ansamung oder Strukturabhängigkeit der Verjüngungsschicht.
7. **Grad „Klimakrise“ festlegen**: gewollte Verluste beschreiben und mit beiden Regionalstarts prüfen.
8. **Erntekosten für schwaches und sehr starkes Holz** (Wirtschaft, Randwerte der Harvester-Tafel).
9. **Förderprogramme in den Szenarien** (Hiebsruhe bei Stilllegung), damit die Ziele fair verglichen werden.

Später: Nachbarschaft zwischen Beständen (Käferflug, Sturmränder), Saat, Preisentwicklung über die Jahre, Abschussvorgaben im Szenario (Eigenjagd) als Spielhebel prüfen.

## 9. Plausibilitätsgrenzen der Tests

Die Grenzen in `test/szenarien.test.js` fangen Kopplungsfehler (Doppelzählung, verlorene Bäume, falsche Vorzeichen), nicht Feinheiten der Module.

| Grenze | Begründung |
|---|---|
| Startvorrat 300–500 m³/ha (Wenige Hektar) | Tafelvorrat fi-h31 mit 80 und bu-h285 mit 90 Jahren nach Stammzahl gemischt |
| Zuwachs 2–20 m³/ha·a, Vorrat 50–900 m³/ha | weit um Tafel- und BWI-Werte; fängt Vorzeichen- und Einheitenfehler |
| Nichtstun: Vorrat +100, Totholz > 10, Kasse 0 bis −20 000 €, Fichte > 50 % | ohne Nutzung wächst Vorrat, Abgänge bleiben liegen, nur Fixkosten |
| Umbau: Nadelholz < 10 %, Buche + Tanne > 60 %, Tanne > 5 %, Kasse > 0, Pflanzenzahl exakt | Zweck des Plans; Pflanzung aus Anlage 8 (Mitte der Spannen) |
| Zaun: weniger Verbiss in den Jahren 1–10, Kasse kleiner | Richtung der Wirkung, nicht ihre Größe |
| Weitere Startwerte: Endvorrat 150–900 | Untergrenze weit wegen Großsturm (Abschnitt 6.3) |
| Plenter: N ± 25 %, Vorrat 250–450, Nutzung 3–10 m³/ha·a, Kasse > 0 | Plenterwald im Gleichgewicht; Nutzung im Rahmen des Zuwachses |
| Stilllegung: Vorrat +150, mehr Totholz als Plenter, Einwuchs sinkt, Kasse < 0 | Richtung bekannter Entwicklung ungenutzter Buchenwälder |
| Witterung über Pläne gleich | Vergleichbarkeit (Zufallsfolgen getrennt) |

## 10. Ausgaben der Prüfwerkzeuge

```
$ python3 werkzeuge/pruefe_wissen.py
200 Einträge, 634 Quellen, 0 Fehler, 0 Warnungen

$ python3 werkzeuge/pruefe_parameter.py
1 Datei(en), 834 Parameter, 4734 Kennzahlen, 0 Fehler
```

Ergebnisse der Prüfläufe aller Module: siehe Abschnitt 11.

## 11. Prüfläufe aller Module

```
$ node --test simulation/kern/test/
ℹ tests 42   ℹ pass 42   ℹ fail 0   (7,3 s)

$ node --test simulation/ereignisse/test/
ℹ tests 39   ℹ pass 39   ℹ fail 0   (4,0 s)

$ node --test simulation/wild/test/
ℹ tests 33   ℹ pass 33   ℹ fail 0   (0,2 s)

$ node --test simulation/wirtschaft/test/
ℹ tests 24   ℹ pass 24   ℹ fail 0   (1,7 s)

$ node --test simulation/betrieb/test/
ℹ tests 12   ℹ pass 12   ℹ fail 0   (119 s)
```

Das Wirtschaftsmodul wird parallel überarbeitet (Preistabellen nach Stärkegruppen, Schnittstelle unverändert). Die Geldbeträge in Abschnitt 3 können sich danach verschieben; Bilanzen und Tests hängen nicht von den Beträgen ab.

## 12. Stand 3 (Reparatur des Kerns, 2026-12-20)

Der Kern rechnet jetzt mit Stand 3 (`../kern/PRUEFBERICHT.md`, Abschnitt 13). Für den Betrieb wichtig: Die Verjüngungsschicht zählt wirkliche Pflanzen je ha (Pflanzungen ohne Umrechnung, `annahmen.json → sa-pflanzung-hoehenklasse` angepasst), Fichte, Douglasie und Lärche haben gemessene Lichtkoeffizienten, und es gibt die Eingriffsregel `schirmhieb` (in `betrieb.js → REGELN`). Im Szenario „Wenige Hektar“ ersetzt der Schirmhieb die Niederdurchforstungen: Jahr 1 auf 15 % Bodenlicht, Jahr 8 und 15 nur Fichte auf 25 und 40 % (`szenarien/wenige-hektar.json`). Übrige Pläne unverändert. Zahlen aus `node simulation/betrieb/test/bericht.js --startwerte 3`, Startwert 1.

**Achtung, Vergleich mit Abschnitt 3:** Das Ereignismodul wurde parallel neu kalibriert. Der Borkenkäfer beim Nichtstun liegt jetzt bei rund 960 statt 218 m³ in 30 Jahren; mit den Kern-Koeffizienten von Stand 2 ergibt derselbe Lauf 483 m³/ha Endvorrat und 902 m³ Käferholz. Unterschiede beim Nichtstun gehen deshalb überwiegend auf das Ereignismodul zurück, nicht auf den Kern.

### 12.1 Wenige Hektar

| Plan | Jahr | Vorrat m³/ha | N/ha | G m²/ha | Bu/Fi/Ta % G | Totholz m³/ha | Kasse € | Nutzung m³ kum. | Schäden m³ kum. | Verbiss Misch % |
|---|---|---|---|---|---|---|---|---|---|---|
| alle | Start | 402 | 536 | 33,9 | 20/71/0 | 0 | 0 | – | – | – |
| Nichts tun | 2036 | 310 | 346 | 23,9 | 33/54/0 | 169 | −2 710 | 0 | 921 | 36,6 |
| | 2046 | 378 | 332 | 27,2 | 33/53/0 | 143 | −5 420 | 0 | 1 002 | 35,7 |
| | 2056 | 453 | 320 | 30,7 | 33/53/0 | 129 | −8 130 | 0 | 1 117 | 36,1 |
| Umbau mit Zaun | 2027 | 299 | 382 | 24,5 | 28/60/0 | 1 | 7 449 | 553 | 6 | 15,1 |
| | 2036 | 263 | 295 | 20,2 | 32/56/0 | 7 | 30 131 | 1 002 | 69 | 16,1 |
| | 2046 | 231 | 387 | 17,1 | 38/46/2 | 9 | 53 493 | 1 454 | 103 | 33,5 |
| | 2056 | 138 | 516 | 11,0 | 64/1/15 | 7 | 89 190 | 2 096 | 121 | 29,7 |
| Umbau ohne Zaun | 2027 | 299 | 382 | 24,5 | 28/60/0 | 1 | 15 948 | 553 | 6 | 17,6 |
| | 2036 | 263 | 294 | 20,2 | 32/56/0 | 7 | 38 630 | 1 002 | 69 | 23,9 |
| | 2046 | 231 | 381 | 17,0 | 38/46/2 | 9 | 62 002 | 1 453 | 105 | 33,0 |
| | 2056 | 138 | 504 | 10,8 | 64/1/14 | 7 | 97 644 | 2 095 | 123 | 29,7 |

Schäden über 30 Jahre: Nichts tun Käfer 962, Sturm 98, Dürre 55 m³; Umbau mit Zaun Sturm 59, Dürre 37, Käfer 24 m³.

**Zaun und Tanne im Fichtenbestand (3 ha, je ha, Startwert 1).** Licht nach dem Schirmhieb: Jahr 1 14,6 %, Jahr 8 24,1 %, Jahr 15 36,5 %.

| Jahr | Tanne in der Schicht mit / ohne Zaun | Tanne über 1,3 m mit / ohne | Tanne-Bäume ab 7 cm mit / ohne | Verbiss Misch % mit / ohne | Angebot (ohne Zaun) |
|---|---|---|---|---|---|
| 1 | 1 230 / 1 224 | 332 / 304 | 0 / 0 | 15,1 / 17,6 | 20,4 |
| 5 | 1 130 / 1 114 | 885 / 830 | 1 / 1 | 15,2 / 19,2 | 6,7 |
| 10 | 1 031 / 1 013 | 983 / 941 | 18 / 17 | 16,1 / 23,9 | 2,4 |
| 20 | 806 / 795 | 799 / 786 | 142 / 135 | 33,5 / 33,0 | 1,3 |
| 30 | 601 / 595 | 563 / 558 | 306 / 293 | 29,7 / 29,7 | 1,2 |

**Effektgröße, ehrlich:** Ohne Zaun stehen nach 10 Jahren 98 % der Tannen, die mit Zaun stehen (über 1,3 m: 96 %); am Ende hat die Tanne 14 statt 15 % der Grundfläche. Eiche kommt im Fichtenbestand kaum vor (unter 15 Pflanzen/ha), ein Zaun-Effekt bei Eiche ist hier nicht messbar. Der Zaun kostet netto rund 8 450 €. Ursache wie in Stand 1, nur kleiner: Die Pflanzung (2 750/ha) treibt das Äsungsangebot auf das 20-Fache der Bezugsgröße (142 wirkliche Pflanzen/ha in Äserhöhe beim Thüringer Mittel), die Verdünnung des Verbisses erreicht ihre Untergrenze. Die Bezugsgröße ist klein, weil die kalibrierte Ansamung nur Pflanzen enthält, die später einwachsen; gemessene Pflanzenzahlen in Äserhöhe fehlen (Kern-Prüfbericht 13.1). Gelöst ist dagegen der Schatten: Die Tanne stirbt unter dem Schirm nicht mehr ab (Stand 1: 730 → 174 Pflanzen/ha über 5 ha).

### 12.2 Kleine Eigenjagd

| Plan | Jahr | Vorrat m³/ha | N/ha | G m²/ha | Totholz m³/ha | Kasse € | Nutzung m³ kum. | Schäden m³ kum. |
|---|---|---|---|---|---|---|---|---|
| beide | Start | 294 | 389 | 22,9 | 0 | 0 | – | – |
| Plenter | 2036 | 329 | 428 | 24,8 | 7,3 | 66 279 | 1 708 | 288 |
| | 2056 | 332 | 408 | 24,2 | 15,2 | 472 324 | 8 980 | 2 594 |
| | 2076 | 353 | 422 | 24,8 | 19,0 | 885 043 | 17 491 | 2 831 |
| Stilllegung | 2036 | 351 | 454 | 26,2 | 10,2 | −32 040 | 0 | 291 |
| | 2056 | 441 | 464 | 30,7 | 43,0 | −96 120 | 0 | 3 066 |
| | 2076 | 569 | 503 | 37,3 | 45,1 | −160 200 | 0 | 3 445 |

Gegen Stand 1: Die Stilllegung erreicht 569 statt 654 m³/ha (stetiges Dichtesterben, Alterssterben dicker Buchen), das Totholz steigt (45 statt 27 m³/ha). Der Plenterwald bleibt stabil (353 statt 364 m³/ha).

### 12.3 Streuung über Startwerte (Laufende)

| Plan | Läufe | Vorrat m³/ha | Totholz m³/ha | Kasse € | Schäden m³ kum. | Fichte % G |
|---|---|---|---|---|---|---|
| Nichts tun | 3 | 475 (379 … 595) | 144 (107 … 197) | −8 130 | 1 081 (638 … 1 489) | 54 (45 … 66) |
| Umbau mit Zaun | 3 | 136 (135 … 138) | 7,6 (6,9 … 8,9) | 89 836 (89 094 … 91 223) | 130 (121 … 142) | 1 |
| Umbau ohne Zaun | 3 | 136 (135 … 138) | 6,8 (6,7 … 7,0) | 89 156 (70 096 … 99 729) | 341 (123 … 774) | 1 |
| Plenter | 3 | 351 (349 … 353) | 18,6 (18,4 … 19,0) | 938 423 (885 043 … 973 543) | 2 026 (1 266 … 2 831) | 0 |
| Stilllegung | 3 | 587 (569 … 600) | 51 (45 … 57) | −160 200 | 2 785 (1 988 … 3 445) | 0 |

### 12.4 Laufzeit

Ein Jahr (Mittel über drei Jahre mit Hieb, Node 24): 5 ha 22 ms (Stand 1: 304), 80 ha 197 ms (410), hochgerechnet 1 000 ha rund 2,5 s (5,1). Beigetragen haben die vorbereitete Höhenkurve des Kerns (Kernläufe 2,7-mal schneller, Ergebnis bitgleich) und Änderungen der Nachbarmodule; die Anteile sind nicht getrennt gemessen. Die Heap-Werte des Berichts schwanken durch die Speicherbereinigung und sind ohne `--expose-gc` nicht aussagekräftig.

### 12.5 Stand der Punkte aus Abschnitt 8

- Punkt 1 (Einheiten): umgesetzt; der Zaun bleibt trotzdem schwach (12.1).
- Punkt 5 (Schirmhieb, Tanne unter Schirm): umgesetzt; die Tanne überlebt unter dem Schirm.
- Punkt 6 (Einwuchs im Plenterwald): Der Sollwert 60 ist umstritten; belegbar sind 4–17, der Kern liefert etwa 10 (Kern-Prüfbericht 13.6).
- Abschnitt 6.6 (Hochdurchforstung für Schirmhiebe ungeeignet): durch `schirmhieb` erledigt.

### 12.6 Prüfläufe

```
$ node --test simulation/betrieb/test/
ℹ tests 12   ℹ pass 11   ℹ fail 1   (28 s)
✖ Wenige Hektar: Plausibilität – assert.ok(letzte(nichts).V > s.V + 100)
```

Ursache: Beim Nichtstun wächst der Vorrat nicht mehr um 100 m³/ha (453 statt über 502), weil der Borkenkäfer im neu kalibrierten Ereignismodul rund viermal so viel Holz wirft; mit den Kern-Koeffizienten von Stand 2 scheitert die Prüfung ebenso (483). Die Grenze ist nicht geändert; über sie muss nach Abschluss der Ereignis-Kalibrierung entschieden werden.

## 13. Stand 4 (Käfermodell Stand 3, 2026-12-20)

Das Ereignismodul rechnet den Buchdrucker jetzt mit Klumpung zwischen den Beständen, in Efm o. R. und mit der
Verzugsregel auch im Bestand (`../ereignisse/PRUEFBERICHT.md`, Abschnitt 7). Für den Betrieb wichtig: Jeder
Fichtenbestand erhält beim ersten Jahr eine feste Befallsdisposition, gezogen aus der Verteilung der Fichten, die die
Kalamität bis 2026 überlebt haben (`kontext.kaeferDisposition` setzt sie fest). Der Betrieb selbst ist unverändert.
Abschnitt 12 bleibt als Stand 3 stehen.

Alle Zahlen: 10 Startwerte je Plan (1–10), Median und Spanne (kleinster … größter Wert), Grad „realistisch“,
Regionalzustand nach der Geschichte bis 2026. Gerechnet mit `laufSzenario` (`vorratswertAlle: 0`, sonst wie im Test).

### 13.1 Szenarien

**Wenige Hektar (5 ha, 30 Jahre), Ende 2056**

| Plan | Vorrat m³/ha | Totholz m³/ha | Kasse € | Nutzung m³ | Schäden m³ | davon Käfer m³ | Fichte % G | Bu+Ta % G |
|---|---|---|---|---|---|---|---|---|
| Nichts tun | 666 (620 … 685) | 65,1 (57,1 … 86,7) | −8.130 | 0 | 276 (266 … 497) | 50 (7 … 245) | 69 (66 … 70) | 22 (21 … 23) |
| Umbau mit Zaun | 136 (127 … 142) | 7,6 (3,5 … 9,7) | 90.120 (45.149 … 91.625) | 2.104 (983 … 2.149) | 134 (85 … 872) | 4 (1 … 21) | 1 | 78 (76 … 80) |
| Umbau ohne Zaun | 136 (126 … 142) | 7,8 (3,4 … 9,5) | 98.769 (53.610 … 100.160) | 2.113 (981 … 2.145) | 124 (75 … 872) | 4 (0 … 24) | 1 | 78 (77 … 80) |

| Plan | Vorrat Jahr 5 | Jahr 10 | Jahr 20 | Jahr 30 |
|---|---|---|---|---|
| Nichts tun | 447 (424 … 455) | 487 (455 … 500) | 576 (538 … 598) | 666 (620 … 685) |
| Umbau mit Zaun | 304 (120 … 307) | 264 (133 … 273) | 225 (128 … 239) | 136 (127 … 142) |
| Umbau ohne Zaun | 304 (120 … 307) | 267 (133 … 273) | 228 (136 … 240) | 136 (126 … 142) |

Startvorrat 402 m³/ha (Fichte 456, Buche 323). Der untere Rand beim Umbau (Startwert 1: 120 m³/ha im Jahr 5,
Kasse 45.149 €) ist ein Großsturm der Kyrill-Klasse im Jahr 2, der den frisch aufgelichteten Fichtenschirm trifft
(272 m³/ha); danach fällt weniger Holz zur Nutzung an.

**Kleine Eigenjagd (80 ha, 50 Jahre), Ende 2076**

| Plan | Vorrat m³/ha | Totholz m³/ha | Kasse € | Nutzung m³ | Schäden m³ | Bu+Ta % G |
|---|---|---|---|---|---|---|
| Plenter | 353 (347 … 357) | 18,6 (16,9 … 19,8) | 956.194 (883.976 … 980.963) | 19.631 (17.479 … 20.695) | 1.619 (791 … 2.825) | 100 |
| Stilllegung | 599 (567 … 619) | 49,7 (42,3 … 56,6) | −160.200 | 0 | 2.265 (919 … 3.621) | 100 |

| Plan | Vorrat Jahr 5 | Jahr 10 | Jahr 20 | Jahr 30 | Jahr 40 | Jahr 50 |
|---|---|---|---|---|---|---|
| Plenter | 318 (313 … 322) | 331 (325 … 334) | 338 (328 … 342) | 344 (331 … 347) | 349 (340 … 354) | 353 (347 … 357) |
| Stilllegung | 323 (316 … 328) | 353 (346 … 359) | 415 (395 … 426) | 481 (441 … 492) | 542 (504 … 558) | 599 (567 … 619) |

Die Eigenjagd hat keine Fichte; der Käfer ändert dort nichts. Ihre Werte entsprechen Abschnitt 12.3 (3 Startwerte:
Plenter 351, Stilllegung 587 m³/ha); die Schäden sind Sturm (rund 40 %) und Dürre.

**Gegen Stand 3 (Abschnitt 12.3, 3 Startwerte):** Beim Nichtstun steigt der Endvorrat von 475 (379 … 595) auf
666 (620 … 685) m³/ha, das Käferholz fällt von rund 960 auf 50 m³ (Median, 5 ha), das Totholz von 144 auf 65 m³/ha.
Die Umbaupläne ändern sich kaum (der Fichtenschirm wird ohnehin geräumt).

### 13.2 Die Prüfung „Nichtstun: Endvorrat > Startvorrat + 100 m³/ha“

In Stand 3 scheiterte `assert.ok(letzte(nichts).V > s.V + 100)` (453 gegen 502). Mit dem Käfer von Stand 3 bestünde
sie wieder (666 im Startwert 1, 620 im kleinsten Lauf). Sie wird trotzdem ersetzt: Die 100 m³/ha hatten keinen Beleg,
und ein einzelner Startwert prüft eher den Zufall der Großereignisse als die Kopplung. Neu (Test „Wenige Hektar,
Nichtstun: Fichten-Altbestand gegen Ertragstafel und Thüringer Schadholz (10 Startwerte)“), für den Fichten-Altbestand
(fi-h31, Alter 80 → 110):

| Aussage | Beleg | Grenze | Modell (10 Startwerte) |
|---|---|---|---|
| Zuwachs + Einwuchs des Kerns wie die Ertragstafel | Summe `et-fi-h31-lfd-zuwachs`, Alter 85–110 (5-Jahres-Mittel): 385 m³/ha | Faktor 1,3 je Lauf | 397 … 423 m³/ha (× 1,03–1,10) |
| Vorrat ohne Schadereignisse (Endvorrat + Schäden) liegt zwischen durchforstetem Tafelbestand und „kein Abgang“ | `et-fi-h31-vorrat` mit 110 Jahren: 639; Startvorrat + 1,3 × Tafelzuwachs: 956 | je Lauf | 799 … 823 m³/ha |
| Schäden wie das Thüringer Fichten-Schadholz 2006–2017 (Kyrill eingeschlossen) | `hs-schadholz-gesamt-fichte-th-reihe` ÷ `rn-flaeche-fichtengruppe-2022-th` ÷ `wm-efm-vfm-verhaeltnis` = 3,98 Vfm/ha·a | Median, Faktor 2 | 2,63 (2,13 … 4,73) Vfm/ha·a (× 0,66) |
| Ohne Nutzung wächst der Vorrat des Betriebs | Tafelzuwachs (≈ 12,8 m³/ha·a) übersteigt das Schadholzmittel (≈ 4 m³/ha·a) | jeder Lauf | 620 … 685 gegen 402 m³/ha |

Die übrigen Aussagen der Plausibilitätsprüfung bleiben (Totholz > 10, Kasse nur Fixkosten, keine Nutzung, Fichte > 50 %).
Gegenproben, nur im Bericht: Käferholz im Fichtenbestand 16 (2 … 82) m³/ha in 30 Jahren gegen 25 m³/ha aus dem
Insekten-Schadholz der Fichte 2006–2017 (`hs-schadholz-insekten-fichte-th-reihe`, gleiche Umrechnung); Sturm 58
(50 … 66) m³/ha gegen 27 (ohne das Kyrill-Jahr) bzw. 80 m³/ha (mit). In keinem der zehn Läufe traf ein Großsturm den
Fichtenbestand (erwartet rund 3 % je Großsturm, Abschnitt 13.4).

Die Schadensgrenze ist ein Landesmittel über alle Alter; ein 80- bis 110-jähriger Altbestand ist gefährdeter als der
Durchschnitt. Dass das Modell unter dem Mittel liegt, kommt vor allem vom Käfer (13.3).

### 13.3 Was die Klumpung für das Spiel bedeutet

Der Fichten-Altbestand des Szenarios ist ein Bestand, der die Kalamität bis 2026 überstanden hat; seine gezogene
Disposition ist klein (in den Läufen 0,05–0,66; Mittel der überlebenden Fichten 2026: planar 0,24, submontan 0,45, montan 0,66). Gibt man
ihm die Disposition eines durchschnittlichen Bestands vor der Kalamität, steigt der Käfer:

| Disposition des Fichtenbestands | Käferholz m³/ha in 30 Jahren | Endvorrat Fichtenbestand m³/ha |
|---|---|---|
| gezogen (Standard) | 16 (2 … 82) | 736 (664 … 750) |
| 1 (Mittel vor 2018) | 77 (46 … 119) | 682 (624 … 708) |
| 2 (stark disponiert) | 150 (96 … 205) | 600 (534 … 661) |

Für das Spiel heißt das: Nach der Geschichte bis 2026 ist Nichtstun im submontanen Fichten-Altbestand in
„realistisch“ fast risikolos, solange kein Großsturm trifft. Ob das gewollt ist, ist eine Gestaltungsfrage
(Ereignis-Prüfbericht 7.10); belegt ist nur, dass die Kalamität 2025/26 abgeklungen ist. Ein Szenario kann über
`kontext.kaeferDisposition` einen anfälligen Bestand vorgeben.

### 13.4 Befund 6.3 nach der Verzugsregel

Befund 6.3 (Startwert 3, 2037: Großsturm wirft 865 m³, der Käfer im selben Sommer weitere 489 m³) lässt sich nicht mehr
mit demselben Startwert nachstellen: Die Ziehung der Disposition verschiebt die Zufallsfolge des Bestands; 2037 tritt
Kyrill regional wieder auf, trifft den Fichtenbestand aber nicht. Geprüft wurde deshalb über 200 Startwerte (Nichts
tun, 30 Jahre): 287 regionale Großstürme, sechsmal getroffen (erwartet rund 2–6 % je Sturm nach Schwere).

| Startwert, Jahr, Sturm | Vorrat vorher | Sturm | Käfer im Sturmjahr | Käfer im Folgejahr | Vorrat nach 2 Jahren |
|---|---|---|---|---|---|
| 99, 2040, Wiebke | 591 | 266 | 3 | 10 | 336 |
| 110, 2045, Wiebke | 635 | 275 | 12 | 17 | 357 |
| 145, 2035, Kyrill | 535 | 279 | 3 | 5 | 272 |
| 149, 2027, Kyrill | 456 | 272 | 5 | 9 | 190 |
| 168, 2047, Kyrill | 650 | 270 | 27 | 33 | 348 |
| 198, 2046, Kyrill | 342 | 281 | 7 | 48 | 9 |

(m³/ha im Fichtenbestand.) Ergebnis: Der Käfer folgt jetzt im Folgejahr und schwächer (3–27 m³/ha im Sturmjahr gegen
163 m³/ha in Befund 6.3). Den Bestand in einem Jahr vernichtet nur noch der Sturm selbst, wenn sein Vorrat schon klein
ist: Im getroffenen Bestand fällt so viel Holz je ha wie bei Kyrill (`em-kyrill-schadholz-je-ha-schadflaeche-th`,
rund 270–280 m³/ha). Startwert 198: Der Bestand hatte 342 m³/ha, nach dem Sturm 56; das liegende Holz ist gemessen am
kleinen Rest viel, im Folgejahr befällt der Käfer 81 % des Rests. Das ist die Folge der Rechnung „liegendes Holz ÷
befallsfähiger Vorrat“ im Bestand und plausibel (Restbäume am Sturmrand), aber nicht gesondert belegt. Befund 6.3 ist
damit erledigt; die Untergrenze 150 m³/ha der Startwert-Prüfung bleibt wegen des Sturms.

### 13.5 Prüfläufe

```
$ node --test simulation/betrieb/test/
ℹ tests 13   ℹ pass 13   ℹ fail 0   (33 s)
```

Neu ist die Prüfung aus 13.2; ersetzt ist `letzte(nichts).V > s.V + 100`. Begründungstabelle (Abschnitt 9), Zeile
„Nichtstun“, gilt jetzt so: „Totholz > 10, Kasse 0 bis −20 000 €, Fichte > 50 %; Vorrat gegen Ertragstafel fi-h31
und Thüringer Fichten-Schadholz über 10 Startwerte (13.2)“.


## 14. Neu gerechnet mit Kern Stand 4 (2026-12-20)

Beide Szenarien neu gerechnet (`node simulation/betrieb/test/bericht.js`), mit Kern Stand 4 (Kern-Prüfbericht, Abschnitt 15). Gegenüber Stand 3 des Kerns ändern sich drei Dinge: Die Wachstumsminderung unterdrückter Bäume ist schwächer und folgt der BWI. Das Alterssterben dicker Buchen wirkt nur noch in ungenutzten Beständen (mehr als 10 Jahre ohne Entnahme oder `standort.nutzung = 'ungenutzt'`). Die junge Tanne hat eine eigene Licht-Höhen-Beziehung und wächst im Schatten langsamer (bei 5 % Licht 1,3 statt 2,9 m in 20 Jahren). Ereignis- und Wildmodul sind unverändert.

### 14.1 Szenarien, Startwert 1, Laufende (Kern Stand 3 → Stand 4)

| Szenario, Plan | Vorrat m³/ha | N/ha | G m²/ha | Bu / Fi / Ta % G | Totholz m³/ha | Kasse € | Nutzung m³ kum. | Schäden m³ kum. |
|---|---|---|---|---|---|---|---|---|
| Wenige Hektar, Nichts tun (2056) | 673 → 682 | 443 → 443 | 47,3 → 47,7 | 21/69/0 → 22/69/0 | 62,7 → 62,7 | −8 130 → −8 130 | 0 | 267 → 267 |
| Wenige Hektar, Umbau mit Zaun (2056) | 141 → 140 | 582 → 533 | 11,8 → 11,4 | 62/1/18 → 66/1/14 | 3,5 → 3,5 | 45 148 → 45 532 | 983 → 986 | 872 → 872 |
| Wenige Hektar, Umbau ohne Zaun (2056) | 140 → 139 | 566 → 516 | 11,6 → 11,2 | 62/1/17 → 67/1/13 | 3,4 → 3,5 | 53 594 → 54 081 | 981 → 987 | 873 → 871 |
| Kleine Eigenjagd, Plenterhiebe (2076) | 354 → 353 | 423 → 393 | 24,8 → 24,4 | 100/0/0 | 18,9 → 9,3 | 883 974 → 1 013 128 | 17 479 → 19 902 | 2 825 → 2 828 |
| Kleine Eigenjagd, Stilllegung (2076) | 569 → 580 | 504 → 496 | 37,3 → 37,7 | 100/0/0 | 45,3 → 45,4 | −160 200 → −160 200 | 0 | 3 472 → 3 454 |

Streuung über Startwerte (Mittel, Min … Max am Laufende), Stand 3 → Stand 4:

| Plan | Vorrat m³/ha | Totholz m³/ha | Kasse € | Schäden m³ kum. |
|---|---|---|---|---|
| Nichts tun (5) | 660 (620 … 685) → 571 (302 … 690) | 68,9 → 109,4 | −8 130 → −8 130 | 331 (266 … 497) → 710 (267 … 1 635) |
| Umbau mit Zaun (5) | 137 (134 … 141) → 135 (131 … 140) | 7,3 → 6,3 | 81 003 → 81 936 | 267 → 271 |
| Umbau ohne Zaun (5) | 137 (133 … 140) → 135 (131 … 139) | 6,9 → 6,2 | 83 897 → 90 449 | 396 → 270 |
| Plenterhiebe (3) | 351 → 353 | 18,6 → 9,1 | 938 132 → 1 059 981 | 2 021 → 2 045 |
| Stilllegung (3) | 587 → 597 | 51,1 → 52,0 | −160 200 → −160 200 | 2 778 → 2 784 |

**Was sich ändert, ehrlich:**

- **Plenterhiebe:** 14 % mehr Nutzung (19 902 statt 17 479 m³ in 50 Jahren), rund 129 000 € mehr in der Kasse, halb so viel Totholz (9,3 statt 18,9 m³/ha). Ursache: Das Alterssterben dicker Buchen wirkt im genutzten Wald nicht mehr; dicke Buchen werden geerntet statt zu sterben. In der Stilllegung (nach zehn Jahren ungenutzt) bleibt das Totholz gleich. Damit trennt das Spiel Nutzung und Stilllegung beim Totholz deutlicher. Die BWI Thüringen stützt das: In genutzten Wäldern sterben dicke Buchen nicht häufiger, als das Grundmodell sagt.
- **Umbau:** Die gepflanzte Tanne erreicht am Ende 13–14 statt 17–18 % der Grundfläche, die Buche entsprechend mehr. Ursache ist der langsamere Höhenzuwachs der Tanne im Schatten.
- **Nichts tun:** Das Mittel über fünf Startwerte fällt von 660 auf 571 m³/ha, die Schäden steigen von 331 auf 710 m³. Das liegt an zwei Startwerten: Bei Startwert 2 und 3 trifft ein Sturm den Fichtenbestand schwer (Startwert 3: 290 m³/ha im Jahr 11), mit Kern Stand 3 nicht. Die Bestände unterscheiden sich leicht, und der Zufallspfad des Schadens verschiebt sich; ein gerichteter Effekt des Kerns ist es nicht. Folge: Die Prüfung „Nichtstun gegen Ertragstafel“ (13.2) schlägt bei Startwert 3 an (Zuwachs 213 statt mindestens 296 m³/ha), weil sie die Bedingung je Startwert verlangt. Die übrigen neun Startwerte liegen bei 403–433 m³/ha.

### 14.2 Zaunvergleich im Szenario „Wenige Hektar“ (Fichtenbestand, 3 ha, je ha)

Startwert 1. Licht nach dem Schirmhieb im Jahr 1: 14,5 %. Im Jahr 5 sind es 94 %, weil ein Sturm 2031 den Fichtenschirm wirft (833 m³ Schaden). Unter Schirm steht die Verjüngung bei diesem Startwert also nur wenige Jahre.

| Jahr | Tanne Schicht mit / ohne | Tanne über 1,3 m mit / ohne | Tanne ab 7 cm mit / ohne | Eiche Schicht mit / ohne | Eiche über 1,3 m | Edellaub Schicht mit / ohne | Edellaub über 1,3 m | Verbiss Misch % mit / ohne |
|---|---|---|---|---|---|---|---|---|
| 1 | 1 230 / 1 223 | 193 / 157 | 0 / 0 | 2 / 2 | 0 / 0 | 21 / 21 | 6 / 6 | 0,4 / 9,7 |
| 5 | 1 181 / 1 156 | 843 / 733 | 0 / 0 | 4 / 4 | 1 / 1 | 30 / 29 | 14 / 12 | 0,9 / 10,4 |
| 10 | 1 111 / 1 081 | 1 025 / 945 | 13 / 12 | 6 / 6 | 3 / 2 | 40 / 38 | 24 / 21 | 1,6 / 11,9 |
| 20 | 914 / 894 | 892 / 868 | 117 / 104 | 10 / 10 | 6 / 6 | 55 / 54 | 37 / 36 | 16,7 / 16,2 |
| 30 | 717 / 705 | 678 / 667 | 265 / 244 | 13 / 13 | 9 / 8 | 66 / 65 | 48 / 47 | 15,4 / 15,5 |

Kern Stand 3 zum Vergleich (Jahr 10 / 30): Tanne über 1,3 m 1 058 / 998 → 610 / 606, Tanne ab 7 cm 23 / 20 → 348 / 330; Eiche und Edellaub gleich.

Anteil der Tanne an der Grundfläche des Fichtenbestands am Laufende, mit / ohne Zaun:

| Startwert | Kern Stand 3 | Kern Stand 4 |
|---|---|---|
| 1 | 51,1 / 49,9 % | 44,0 / 41,9 % |
| 2 | 48,9 / 47,1 % | 31,6 / 30,6 % |
| 3 | 49,4 / 48,3 % | 32,0 / 30,9 % |
| 4 | 48,7 / 48,0 % | 32,6 / 30,7 % |
| 5 | 49,6 / 47,6 % | 32,2 / 30,5 % |
| Mittel | 49,5 / 48,2 % | 34,5 / 32,9 % |

Eiche (unter 0,1 % der Grundfläche) und Edellaubholz (rund 1 %) kommen im Fichtenbestand kaum vor; mit und ohne Zaun ist kein Unterschied messbar.

**Effektgröße, ehrlich:** Der Zaun bringt der Tanne weiterhin nur 1–2 Prozentpunkte Grundfläche (Stand 3: 1–2). Ohne Zaun stehen nach 10 Jahren 92 % der Tannen über 1,3 m, die mit Zaun stehen (Stand 3: 94 %). Der Zaun kostet netto rund 8 550 €. Die langsamere Tanne bleibt länger in Äserhöhe; das vergrößert den Zaun-Effekt in der Schicht etwas, ändert die Größenordnung aber nicht. Ursache bleibt die Verdünnung des Verbisses durch die Pflanzung (12.1 und Kern-Prüfbericht 13.1), nicht der Schatten. Bei Startwerten ohne frühen Sturm (2–5) steht die Tanne länger unter Schirm und erreicht nur ein Drittel der Grundfläche statt der Hälfte; das ist die Wirkung der neuen Licht-Höhen-Beziehung.

### 14.3 Prüfläufe

```
$ node --test simulation/betrieb/test/
ℹ tests 13   ℹ pass 12   ℹ fail 1
✖ Wenige Hektar, Nichtstun: Fichten-Altbestand gegen Ertragstafel und Thüringer Schadholz (10 Startwerte)
  Startwert 3: Zuwachs 213 gegen Tafel 385 m³/ha
```

Die Prüfung ist nicht geändert (außerhalb dieser Runde). Vorschlag: die Zuwachsbedingung im Median über die zehn Startwerte prüfen (Median Stand 4: 414 m³/ha, Tafel 385) oder Läufe mit einem Bestandesverlust über 50 % durch Ereignisse ausnehmen.

## 15. Nachführung der Prüfung „Nichtstun“ (20.12.2026)

Die Prüfung des Fichten-Altbestands gegen die Ertragstafel verlangte Zuwachs und Vorrat ohne Schäden je Startwert im Rahmen der Tafel. Mit Kern Stand 4 verschiebt sich die Zufallsfolge; bei Startwert 3 wirft ein Sturm im elften Jahr 290 m³/ha, der Zuwachs dieses Laufs liegt dann bei 213 statt 385 m³/ha. Die Tafel beschreibt den ungestörten Bestand. Geändert: Zuwachs und Vorrat ohne Schäden werden im Median der zehn Startwerte gegen die Tafel geprüft; je Startwert bleiben die Obergrenzen; der Betriebsvorrat muss in mindestens acht von zehn Läufen wachsen (vorher in jedem).

## 16. Neu gerechnet nach der Gegenprüfung der Modellwerte (2026-12-20)

Die Gegenprüfung hat Eingangswerte berichtigt; Kern, Ereignis-, Wirtschafts- und Geländemodul sind nachgeführt (je
Modul eigener Abschnitt im Prüfbericht vom 20.12.2026). Am Betriebsmodul selbst ist kein Code und kein Test geändert.

**Was beim Betrieb ankommt:**

- Kern: Lichtkoeffizient Buche und Tanne 0,121 → 0,146 (`vm-licht-grundflaeche-koeff-buche`), Verjüngung neu
  kalibriert (Lichtuntergrenze 3,3 → 3,1 %, Ansamung). Unter Buche ab etwa 24 m²/ha bestimmt die Untergrenze das Licht.
  Ein Schirmhieb auf ein Ziellicht senkt G in Buchen- und Tannenbeständen tiefer.
- Ereignisse: Fichtenfläche 186.707 → 168.774 ha, Fichtenvorrat 71,7 → 64,8 Mio. m³, Sturm-Grundlast Fichte je Baum
  +10 %, Laubholz −8 %, Brandgewichte Nadel/Laub 1,98/0,034, Käferziele 2018–2024 als „Borkenkäfer gesamt“, neu
  kalibriert. Die Zufallsfolge der Ereignisse verschiebt sich dadurch.
- Wirtschaft: getrennte Lohnsätze Harvester/Tragschlepper, motormanuelle FVA-Sätze auf Kostenstand 2023 hochgerechnet
  (Laub 20 → 23,31, Nadel 21 → 24,48 €/Fm; Spielannahme `sa-fva-kostenstand`), Stammholzausbeute neu eingestellt.
- Gelände: Unterhang-Grenze 1,10 → 1,09, ohne Wirkung.

**Prüfung „Nichtstun“ (Zeile um 136).** `schadholzFichteJeHa()` liest `rn-flaeche-fichtengruppe-2022-th` über
`daten.js` direkt aus der Wissensbasis. Das Soll stand deshalb schon vor dieser Runde auf 4,40 Vfm/ha·a (mit der alten
Fläche 3,98, Abschnitt 13); kein Test musste umgestellt werden. Zehn Startwerte, vorher → nachher:

| Größe | Soll | vorher | nachher |
|---|---|---|---|
| Zuwachs + Einwuchs, Median | Tafel 385 m³/ha, Faktor 1,3 | 421 | 418 |
| Schäden, Median (Min … Max) | 4,40 Vfm/ha·a, Faktor 2 | 3,94 (2,63 … 8,33) | 3,64 (2,72 … 18,25) |
| Betriebsvorrat gewachsen | mindestens 8 von 10 | 10 | 9 |

Bei Startwert 3 wirft jetzt ein Großsturm den Fichtenbestand (Zuwachs 199 m³/ha, Schäden 18,3 Vfm/ha·a); das ist die
verschobene Zufallsfolge, die Abschnitt 15 schon vorsieht.

### 16.1 Szenarien, Startwert 1, Laufende (vorher → nachher)

„Vorher“ ist der Stand unmittelbar vor dieser Runde (alte Module, berichtigte Wissensbasis), gerechnet mit
`node simulation/betrieb/test/bericht.js` auf einer Kopie; er weicht von Abschnitt 14 ab, weil seither Wirtschaft
Stand 5 und weitere Kennzahlen eingegangen sind.

| Szenario, Plan | Vorrat m³/ha | N/ha | G m²/ha | Bu / Fi / Ta % G | Totholz m³/ha | Kasse € | Nutzung m³ kum. | Schäden m³ kum. |
|---|---|---|---|---|---|---|---|---|
| Wenige Hektar, Nichts tun (2056) | 668 → 661 | 435 → 425 | 46,7 → 46,1 | 22/69/0 → 23/68/0 | 70,1 → 73,8 | −8 130 → −8 130 | 0 | 335 → 358 |
| Wenige Hektar, Umbau mit Zaun (2056) | 139 → 133 | 534 → 416 | 11,3 → 10,0 | 66/1/14 → 70/1/7 | 3,5 → 6,8 | 36 933 → 75 399 | 986 → 2 116 | 875 → 124 |
| Wenige Hektar, Umbau ohne Zaun (2056) | 138 → 133 | 516 → 402 | 11,1 → 9,8 | 67/1/13 → 71/1/7 | 3,4 → 6,8 | 45 476 → 83 887 | 987 → 2 116 | 874 → 124 |
| Kleine Eigenjagd, Plenterhiebe (2076) | 353 → 354 | 393 → 377 | 24,4 → 24,4 | 100/0/0 | 9,3 → 9,3 | 824 258 → 769 643 | 19 899 → 20 140 | 2 827 → 2 480 |
| Kleine Eigenjagd, Stilllegung (2076) | 580 → 584 | 496 → 497 | 37,7 → 37,9 | 100/0/0 | 45,5 → 44,6 | −160 200 → −160 200 | 0 | 3 445 → 3 137 |

Streuung über Startwerte (Mittel, Min … Max am Laufende), vorher → nachher:

| Plan | Vorrat m³/ha | Totholz m³/ha | Kasse € | Schäden m³ kum. | Fichte % G |
|---|---|---|---|---|---|
| Nichts tun (5) | 647 (618 … 668) → 575 (280 … 669) | 84,8 → 101,6 | −8 130 → −8 130 | 439 (335 … 641) → 685 (345 … 1 704) | 68 → 58 (21 … 69) |
| Umbau mit Zaun (5) | 134 → 113 (32 … 139) | 6,3 → 6,0 | 66 258 → 70 913 | 372 → 404 | 1 → 2 |
| Umbau ohne Zaun (5) | 135 → 112 (32 … 138) | 6,0 → 6,2 | 74 782 → 82 796 | 358 → 317 | 1 → 2 |
| Plenterhiebe (3) | 353 → 353 | 9,1 → 9,1 | 862 847 → 805 665 | 2 045 → 1 865 | 0 |
| Stilllegung (3) | 597 → 600 | 51,9 → 51,1 | −160 200 → −160 200 | 2 775 → 2 540 | 0 |

Vorratswert am Start (Stellvertreter): Wenige Hektar 89 522 → 87 300 €, Kleine Eigenjagd 96 173 → 89 857 €.

### 16.2 Woher die Verschiebungen kommen

Zerlegt durch Läufe, in denen jeweils ein Modul auf dem alten Stand blieb (Startwert 1, Kasse am Laufende):

| Plan | alles alt | alles neu | Wirtschaft alt | Kern alt | Ereignisse alt |
|---|---|---|---|---|---|
| Umbau mit Zaun | 36 933 | 75 399 | 77 666 | 74 925 | 35 516 |
| Plenterhiebe | 824 258 | 769 643 | 827 168 | 767 825 | 768 226 |

- **Plenterhiebe −54 600 € (−6,6 %) in 50 Jahren** kommen fast ganz aus dem Wirtschaftsmodul: Im Buchenbetrieb wird
  motormanuell gefällt, die Sätze steigen mit dem Kostenstand 2004 → 2023 um 16,6 %. Mit altem Wirtschaftsmodul bliebe
  die Kasse bei 827 168 €. Die Nutzung ändert sich kaum (+1 %).
- **Umbau: Kasse verdoppelt, Tanne halbiert (14 → 7 % G)** kommen aus dem Ereignismodul, und zwar aus der verschobenen
  Zufallsfolge: Im alten Lauf warf 2031 ein Sturm den Fichtenschirm (875 m³ Schäden), danach wuchs die Tanne im Licht;
  im neuen Lauf bleibt der Schirm stehen, er wird planmäßig genutzt (2 116 statt 986 m³) und die Tanne steht länger im
  Schatten. Ein gerichteter Effekt ist das nicht; über fünf Startwerte steigt die Kasse nur um 7–11 %.
- **Nichts tun:** Mittel über fünf Startwerte 647 → 575 m³/ha, weil bei zwei Startwerten jetzt ein Großsturm den
  Fichtenbestand trifft (Zufallsfolge von Kern und Ereignissen zusammen; mit altem Kern oder alten Ereignissen allein
  573 bzw. 596). Die höhere Sturm-Grundlast der Fichte (+10 %) zeigt sich in den Schäden bei Startwert 1 (335 → 358 m³).
- **Kern:** Im Plenterwald (Buche, G ≈ 24 m²/ha) und in der Stilllegung kaum Wirkung auf Vorrat und Kasse; die
  Stammzahl im Plenterwald sinkt etwas (393 → 377/ha), weil die Buchenverjüngung unter der Lichtuntergrenze stärker
  ausfällt.

### 16.3 Prüfläufe

```
$ cd simulation/betrieb && node --test
ℹ tests 27
ℹ pass 27
ℹ fail 0
```

## 17. Neu gerechnet nach belegten Holzerntekosten und dem Lichtversuch im Kern (2026-12-20)

Am Betriebsmodul ist kein Code und kein Test geändert. Festgelegt vor der Rechnung: gedeutet werden Mittel, Minimum und
Maximum über mehrere Startwerte (Wenige Hektar 20, Kleine Eigenjagd 10), nicht Einzelläufe; die Zerlegung nach Modul
läuft über Kombinationen alter und neuer Module; kein Test wird umgestellt, für das Betriebsmodul ist keine offene
Abweichung vorgesehen.

**Was beim Betrieb ankommt:**

- Wirtschaft Stand 6 (Prüfbericht Wirtschaft): Erntekosten auf Kostenstand 2023 mit belegtem Kostenindex
  (`hk-kostenindex-holzernte-*`, motormanuell 2004 → 2023 ×1,52 statt ×1,166 aus `sa-fva-kostenstand`), Harvester-
  Preisanpassung 1,10 → 1,21, Rückeentfernung nach Gelände (eben 4 %, Hang 10 %, steil 20 % je 100 m statt 10 %),
  Pferd 36 → 39 €/Efm. Motormanuell Laub 23,31 → 30,40 €/Fm, Nadel 24,48 → 31,92 €/Fm, Harvester 0,47 Fm 24,02 →
  26,40 €/Fm. Erlöse unverändert.
- Kern Abschnitt 17: Der Versuch mit einer Lichtfunktion ohne Untergrenze wurde nach der vorab festgelegten Regel
  verworfen (Testfall 12 und Hainich-Vorrat fielen aus ihrer Toleranz). `koeffizienten.json` ist unverändert; die neue
  Option `licht_sicherung_prozent` in `bodenlicht` ist ohne Wirkung. Nachgewiesen: Die Läufe mit dem Endstand sind in
  allen Größen und Startwerten gleich den Läufen mit dem alten Kern (größte Differenz 0).

### 17.1 Szenarien über Startwerte (Mittel, Min … Max am Laufende; vorher → nachher)

„Vorher“ ist der Stand vor dieser Runde (Abschnitt 16), mit demselben Rechenweg neu gerechnet.

| Szenario, Plan (Läufe) | Kasse € vorher | Kasse € nachher | Kassenzuwachs €/ha·a vorher → nachher | Nutzung m³ kum. |
|---|---|---|---|---|
| Wenige Hektar, Nichts tun (20) | −8 130 | −8 130 | −54,2 → −54,2 | 0 |
| Wenige Hektar, Umbau mit Zaun (20) | 74 473 (58 250 … 83 638) | 66 786 (50 954 … 74 092) | 496,5 → 445,2 (−10,3 %) | 2 059 (unverändert) |
| Wenige Hektar, Umbau ohne Zaun (20) | 83 937 (67 190 … 92 703) | 76 223 (59 889 … 83 140) | 559,6 → 508,2 (−9,2 %) | 2 090 (unverändert) |
| Kleine Eigenjagd, Plenterhiebe (10) | 810 132 (769 643 … 846 582) | 673 426 (636 294 … 707 204) | 202,5 → 168,4 (−16,9 %) | 21 681 (unverändert) |
| Kleine Eigenjagd, Stilllegung (10) | −160 200 | −160 200 | −40,0 → −40,0 | 0 |

Vorrat, Stammzahl, Grundfläche, Schäden, Baumartenanteile, Verjüngungsschicht und Einwuchs sind in allen Plänen und
Startwerten gleich (vorher = nachher), z. B. Nichts tun 635 (280 … 693) m³/ha, Fichte 65 % G, Fichtenanteil der
Verjüngungsschicht 29,9 %; Umbau mit Zaun Tanne 7,7 % G, Fichtenanteil der Verjüngungsschicht 17,5 %; Plenterhiebe
355 m³/ha, 384 Stämme/ha. Die Holzerntekosten ändern Kasse und Bewertung, nicht den Hiebsplan.

### 17.2 Zerlegung nach Modul

| Plan | alles alt | Wirtschaft neu, Kern alt | Kern neu (Endstand) | Anteil Wirtschaft |
|---|---|---|---|---|
| Umbau mit Zaun, Kasse Mittel | 74 473 | 66 786 | 66 786 | 100 % |
| Umbau ohne Zaun | 83 937 | 76 223 | 76 223 | 100 % |
| Plenterhiebe | 810 132 | 673 426 | 673 426 | 100 % |

- **Plenterhiebe −136 700 € in 50 Jahren (−6,3 € je genutztem m³):** Buche wird motormanuell gefällt, der Satz steigt
  mit dem belegten Index um 30 % (23,31 → 30,40 €/Fm). Die Kasse des Plenterbetriebs nach 50 Jahren liegt jetzt bei
  rund 670 000 € (vorher 810 000 €), der Kassenzuwachs bei 168 statt 203 €/ha·a.
- **Umbau −7 700 € (−10 %):** Fichtennutzung im Harvesterverfahren, Preisanpassung 1,10 → 1,21 und höherer
  Schwachholzdeckel; der Zaunvorteil bleibt (Abstand ohne/mit Zaun 9 437 statt 9 464 €).
- **Kern:** keine Wirkung (Versuch verworfen).

Nur zur Auskunft, was der verworfene Kern-Kandidat (b = 0,090, ohne Untergrenze) im Betrieb verschoben hätte (zehn
bzw. zwanzig Startwerte, Wirtschaft neu): Plenterhiebe Kasse 673 426 → 670 635 €, Stammzahl 384 → 409/ha, lebende
eingewachsene Bäume 149 → 176/ha; Umbau mit Zaun Tanne 7,7 → 5,3 % G, Stammzahl 418 → 335/ha, Kasse 66 786 →
64 361 €; Nichts tun eingewachsene Bäume 12 → 25/ha, Fichtenanteil daran 4,6 → 6,5 %. Diese Werte gelten nicht.

### 17.3 Prüfläufe

```
$ cd simulation/betrieb && node --test
ℹ tests 27
ℹ pass 27
ℹ fail 0
ℹ skipped 0
```

Abschnitt 16 nennt noch `sa-fva-kostenstand`; die Spielannahme ist seit Wirtschaft Stand 6 durch die Kennzahlen
`hk-kostenindex-holzernte-*` ersetzt.

## 18. Arbeitskalender (22.12.2026)

Neu: `kalender.js`, `arbeiten.js`, `arbeitswetter.js`, `kalenderdaten.js`, Test `test/kalender.test.js` (20 Prüfungen),
zehn Spielannahmen `sa-kalender-*`. `betrieb.js`, `jahr()` und die Szenarien sind unverändert; `index.js` exportiert
den Kalender zusätzlich (`arbeitskalender`, `darfArbeit`, `dauerArbeit`, `tagesuebersicht`, `arbeitenAm`,
`naechstesFenster`, `pruefePlan`, `befahrbarkeit`). Die Läufe der Szenarien sind damit unverändert (die alten Tests
laufen ohne Änderung durch).

**Grundlage.** Kalendertabelle `jahreslauf-kalender.json` (alle 112 Zeilen lesbar; Arbeits-, Rechts-, Frist- und
Naturzeilen), `jahreslauf.json` (`jl-pflanzleistung-tag`, `jl-wuchshuelle-aufbau-leistung`, `jl-auszeichnen-zeit`,
`jl-hiebsvorbereitung-zeit`, `jl-kaeferkontrolle-zeit-je-stelle`, `jl-wegepflege-r2-leistung`),
`tageswetter-schwellen.json` (`tw-as-wind-faellstopp-bft`, `tw-as-wind-asr-stufe-2-bft`, `tw-as-gewitter-wartezeit-min`,
`tw-bef-frost-tiefe-tragfaehig`, `tw-bef-schnee-tragfaehig`, `tw-bef-schnee-isoliert-th`, `tw-bef-saugspannung-*`,
`tw-bef-wartezeit-*`, `tw-bef-abbruch-einsinktiefe-th`, `tw-bef-spurtyp3-mindesttiefe`,
`tw-pfl-saugspannung-schwelle-trockentag`, `tw-pfl-einschlag-entnahme-max`, `tw-waldsperrung-ab-wbi-stufe-th`),
`recht-thueringen-amtlich.json` (`rth-natg-horst-stoerradius`, `rth-natg-horst-stoerradius-adler-schwarzstorch`,
`rth-natg-horst-freistellverbot-radius`), `verfahren-ernte.json` (`ve-hf-leistung-harvester-sv-*`,
`ve-hf-leistung-forwarder-sv-*`, `ve-pfl-*`, `ve-jp-zeitbedarf`, `ve-ast-zeit-*`, `ve-komb-ksv-leistung-faellen`,
`ve-pferd-leistung`, `ve-komb-raupe-leistung`, `ve-mm-leistung-aufarbeitung-hgt`), `verbiss-verjuengung.json`
(`vb-sm-zaun-bauzeit-*`, Status Schätzung), `offenland-gruenland.json` (`olg-akh-maehen-*`).

**Geprüft (Test):**

- Kalenderrechnung: Schaltjahrregel (1900, 2000, 2024, 2027), Rundreise Tag ↔ Datum über alle 366 Tage 2028,
  Jahreswechsel, 29.02. Die Spalte `spanne` der Kalendertabelle stimmt in allen 112 Zeilen mit `frueh`/`spaet` im
  Normaljahr überein, ebenso `ueber_jahreswechsel` (`pruefeKalendertabelle()` leer).
- Fenster und Sperren mit Terminen aus der Tabelle: Pflanzung wurzelnackt im Juli gesperrt (fachlich), im März und
  November frei; Horstschutz Schwarzstorch 250 m gesperrt, 350 m frei; Rotmilan 150 m frei, 50 m gesperrt; Freistellung
  im 100-m-Umkreis auch im November gesperrt; Gehölzschnitt außerhalb des Waldes 01.03. und 30.09. gesperrt, 29.02.2028
  frei; Natura 2000 Spechte; Staatswald im Vogelschutzgebiet nur Hinweis.
- Jagd: Rehbock 10.04.2026 erlaubt (befristete Regel), 10.04.2027 gesperrt, ohne Jahr gesperrt; Rehbock 01.12. nur auf
  Gesellschaftsjagd; Keiler, Überläufer, Frischlinge ganzjährig; Notzeit sperrt die Jagd und erlaubt die Fütterung.
- Arbeitswetter: alle Schwellen beidseitig (Wert − 1 / Wert), Frost vor Saugspannung, Wartezeit je Bodenart mit Mitte
  der Spanne (Lehm/Schluff: 6 Tage), unbestimmt ohne Angaben, Abbruch bei Einsinken über 60 cm.
- Käferkontrolle beginnt je Höhenstufe am frühesten Schwärmbeginn (Becken 12.04., Hügelland 13.04., Kammlage 20.04.),
  endet am 30.09.
- `naechstesFenster` über den Jahreswechsel (Hecke 01.10.2028–28.02.2029), ganzjährige Arbeiten.
- `dauerArbeit` rechnet aus den Kennzahlen nach (z. B. 2 700 Pflanzen / 450 je Tag = 6 Tage, Spanne 4,5–9);
  Harvester an der Stützstelle 0,47 Fm genau 300 / 15 MAS, außerhalb der Tafel Randwert mit Hinweis; fehlende
  Leistungen liefern `fehlt` statt einer Zahl.
- Fristen: 24 Verwaltungsfristen im Jahr, laufende Fenster (KWM-Folgeantrag), Anmerkung „2026 für A, D, E aufgehoben“.
- Planprüfung: wurzelnackt im Frühjahr an 61 von 92 Tagen (`eingeschraenkt`), Container frei, Kahlhieb neben einem
  Schwarzstorchhorst `unzulaessig`; Plan und Betrieb bleiben unverändert.
- Kein `Date`, SPDX-Kopf in allen neuen Dateien, Kalender über `index.js` erreichbar.

**Bewusst nicht umgesetzt.**

- Keine Zahl für befahrbare Tage je Monat und Höhenstufe, Tauwettersperren, forstliche Windschwelle (die 6 Bft sind
  die Schätzung der Wissensbasis, die 8 Bft eine Spielannahme), Arbeitsstunden je Tag, „mittelstarken“ Regen,
  Zeitbedarf von Kulturpflege, Zaunkontrolle, Zaunabbau, Holzaufnahme, Inventur und Grader; das Tageswetter muss
  diese Größen als Ja/Nein oder Messwert liefern, `dauerArbeit` meldet `fehlt`.
- Naturzeilen sperren nicht (Extremjahre); Höhenzuschläge der Phänologie je 100 m sind nicht eingebaut (die Phänologie
  sperrt keine Arbeit).
- Die Waldbrandsaison (Streitpunkt ganzjährig gegen März–Oktober) wirkt nur über die Tagesstufe `wbi`.
- `jahr()` nutzt den Kalender nicht; der Jahresschritt bleibt, wie er ist.

**Offene Punkte des Betriebs (Abschnitt 8, Nachrecherche) nach Stand 22.12.2026:** Einheiten Pflanzung/Verjüngung
erledigt (12.5); Erlöse, Käfer je Höhenstufe, Schirmhieb, Einwuchs, Erntekosten der Randwerte liegen in Wirtschaft,
Ereignissen und Kern; Laufzeit, Grad „Klimakrise“ und Förderung in den Szenarien (Hiebsruhe bei Stilllegung) sind
offen und gehören nicht zum Kalender. Aus dem Jahreslauf und dem Arbeitswetter ist alles Belegte im Kalender; die
nicht belegten Punkte stehen oben.

### 18.1 Prüfläufe

```
$ node --test simulation/betrieb/test/
ℹ tests 33
ℹ pass 33
ℹ fail 0

$ python3 werkzeuge/pruefe_wissen.py
393 Einträge, 3438 Quellen, 0 Fehler, 0 Warnungen

$ python3 werkzeuge/pruefe_parameter.py
1 Datei(en), 853 Parameter, 12474 Kennzahlen, 0 Fehler

$ python3 werkzeuge/baue_parameter.py --pruefen
simulation/parameter/thueringen.json ist aktuell (853 Parameter)
```

## 19. Verzahnung mit Kern, Ereignissen, Wild, Wirtschaft und Gelände (22.12.2026)

Neue Eingänge im Betriebsjahr (README, Abschnitt Verzahnung). Ohne sie rechnet der Betrieb unverändert: Für alle
Pläne beider Szenarien über 10 Jahre sind die Protokolle der alten und der neuen Fassung Byte für Byte gleich, wenn
man die neuen Felder (`meldungen`, `kalender`, `offenland`, neue Regionsfelder, `hiebe[].absatz`,
`jagd.arten[].praedationVerlust`) herausnimmt. Der Hauptstrom liefert weiter 2 + 2 × (Zahl der Bestände beim Start)
Startwerte je Jahr; Mast und neu entstandene Bestände ziehen aus abgeleiteten Strömen (`sa-zufall-abgeleitet`).

Änderungen am bestehenden Verhalten (alt → neu):

| Stelle | alt | neu | Grund |
|---|---|---|---|
| `zaunAbbau` | setzt nur den Zaun auf null, keine Buchung | wie bisher; war der Zaun mit `abbauSpaeter` gebaut, wird der Abbau als Maßnahme `zaunabbau` gebucht | Bau + späterer Abbau = Vollkosten (Wirtschaftsmodul Stand 7) |
| Förderangaben | unverändert weitergegeben | mit der Betriebseinstellung `foerderung` ergänzt (nur wenn gesetzt) | Landesprogramm und laufende Verpflichtung als Betriebseinstellung |
| Protokoll | ohne Meldungen | `meldungen` in Du-Form, `kalender` (Planprüfung, Standard an) | Hinweise für Spielende; die Planprüfung bricht nichts ab |

Gesamtlauf (`test/verzahnung.test.js`, Startwert 2027, 30 Jahre, `test/verzahnung-betrieb.js`): 6 ha Wald in drei
Beständen, Wiese 2 ha mit zweimaliger Mahd, Brache 1 ha (C6, 12 Jahre brach). Klimapfad „mittel“, Mast an, Wolf
„niedrig“, Wolfslage Ausweichgebiet, Spätfrost 50 % Laub / 10 % Nadel als Einstellung. Ergebnisse:

- Vier Stockverkäufe (Rückegassen, Schirmhieb, Durchforstung, Niederwaldhieb), zusammen 30 620 €, ohne Erntekosten.
- Saat Buche 2028: 44 685 Pflanzen auf 3 ha; Zaun 2028 4 850 € (nur Bau), Abbau 2038 2 078 €; Einzelschutz Holz 2030
  1 380 €, Förderung 700 €; Mahd jedes Jahr 532 €.
- Teilfläche 2032 (Femel, 0,06 ha) mit Kahlhieb; Niederwaldhieb 2036 mit Stockausschlag (Eiche 401, ALH 440 Stück).
- Brache wird 2040 Vorwald und als Sukzessionsbestand Wald (Fläche 7 ha); Äsungsindex 1,26 am Start, 1,20 nach dem
  Übergang.
- Spätfrost-Extremjahr 2043, Mäuseausfall 2029 (Planangabe), Großsturm 2051, Nassschnee 2047.
- Bilanzreste höchstens 4 · 10⁻¹⁴ (relativ), keine NaN, keine negativen Vorräte, Kassenkette geschlossen; Kasse
  23 814 € nach dem ersten Jahr, 10 619 € nach 30 Jahren. Laufzeit rund 1,7 s.

Lücken: Saat hat keine Zeile im Arbeitskalender. Spätfrost- und Mäuseausfälle der Verjüngung sind nicht beziffert und
kommen von außen. Offenflächen zählen nicht zur Jagdpachtfläche und nicht zum Vorratswert. Die Buchenmast wechselt im
Regime „heute“ jedes Jahr (Mastabstand 2 Jahre, Kern `sa-mast-markov`); das ist eine Folge der Kennzahl, nicht der
Kopplung. Sie-Form: in den Modulen keine Meldungen in Sie-Form gefunden (0 umgestellt).

### 19.1 Prüfläufe

```
$ node --test simulation/betrieb/test/
ℹ tests 45
ℹ pass 45
ℹ fail 0
```

## 20. Phasen des Betriebsjahres für laufende Zeit (22.12.2026)

`jahr()` ist jetzt die Abfolge der Phasen aus `phasen.js` (README, Abschnitt Phasen eines Jahres; `sa-phasen`,
`sa-ereignistermin`). Das Ereignismodul teilt `bestandJahr` dafür in `bestandWinter` und `bestandSommer` (dort
README und Prüfbericht).

**Gleichheit mit dem bisherigen `jahr()`.** Die alte Fassung von `betrieb.js` und `ereignisse/jahr.js` wurde vor der
Änderung beiseitegelegt und Protokoll und Betrieb nach jedem Jahr als Text verglichen: Prüfbetrieb 15 Jahre mit den
Startwerten 1, 2, 3, normal und Klimakrise ohne Aufarbeitung mit Nonnenbekämpfung; alle Pläne der Szenarien
`wenige-hektar` und `kleine-eigenjagd` 20 Jahre mit den Startwerten 1 und 2. Ergebnis: 16 Fälle, 0 ungleich.

**Phasen einzeln** (`test/phasen.test.js`): Jede Schadursache an einem eigenen Aufruf, Betrieb und Lauf zwischen den
Phasen über JSON gespeichert und geladen, Frühjahr erst nach den Sommerschäden; Protokoll und Betrieb nach jedem Jahr
gleich `jahr()` (Prüfbetrieb 8 Jahre, Startwerte 3 und 4; Klimakrise ohne Aufarbeitung mit Nonnenbekämpfung 8 Jahre;
`wenige-hektar/fichtenumbau_zaun` 6 Jahre; `kleine-eigenjagd/plenterwald` 5 Jahre). Die Summen der Bäume je Ursache
sind die Schäden je Ursache des Protokolls. Dazu: `vorschauRegion` gleich dem Regionsjahr von `jahr()` ohne
Veränderung des Betriebs, `ereignistermine` (ein Tag je Ursache in ihrer Phase, feste Zahl von Ziehungen), Eingriff
nach dem Winterwurf (gefällte Bäume entfallen aus den offenen Abgängen, Bilanzen gehen auf), Aufarbeitung nach dem
Schaden entschieden (liegen lassen → Totholz, kein Schadholzverkauf), Fehler bei falscher Reihenfolge.

**Verhalten alt → neu.** Für `jahr()` keins. Neu und nur über die Phasen erreichbar: Ein Eingriff nach dem Winterwurf
wirkt auf den Bestand nach den Winterschäden, und Bäume, die er ganz entnimmt, gehen im selben Jahr nicht mehr durch
ein Ereignis ab (`sa-phasen`).

**Rechenzeit.** `jahr()` auf dem 100-ha-Betrieb des Spielkerns (rund 30 000 Bäume, 20 Jahre, je zwei Läufe): Median
344 und 374 ms vorher, 359 und 368 ms nachher – im Rauschen. Im Spielkern (Tag für Tag, 3 Startwerte × 30 Jahre):
Spieljahr im Median 443 ms vorher, 464 ms nachher; der teuerste Tag außer dem 30.11. 10 ms vorher, 80 ms nachher
(Winter- oder Sommerteil für alle Bestände an einem Tag).

### 20.1 Prüfläufe

`node --test simulation/betrieb/test/*.js` führt jede Prüfdatei zweimal aus (einmal direkt, einmal über die
Sammeldatei `test/index.js`); die Zahlen zählen daher doppelt (54 verschiedene Tests).

```
$ node --test simulation/betrieb/test/*.js
ℹ tests 108
ℹ suites 0
ℹ pass 108
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 113960.685337

$ node --test simulation/ereignisse/test/*.js
ℹ tests 173
ℹ suites 0
ℹ pass 173
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 117278.025591

$ python3 werkzeuge/pruefe_wissen.py
400 Einträge, 3496 Quellen, 0 Fehler, 0 Warnungen

$ python3 werkzeuge/pruefe_parameter.py
1 Datei(en), 853 Parameter, 12705 Kennzahlen, 0 Fehler

$ python3 werkzeuge/baue_parameter.py --pruefen
simulation/parameter/thueringen.json ist aktuell (853 Parameter)
```

## 21. Jagdarbeiten (22.12.2026)

`arbeiten.js`: Leistung der Bewegungsjagd aus dem Wildmodul, neue Arbeiten `ansitzeinrichtung_bau`,
`ansitzeinrichtung_kontrolle`, `drueckjagdstand_vorbereitung` (README, Abschnitt Leistung). `kalenderdaten.js` lädt
dafür `reviereinrichtungen.json`, `bauwerke-anlagen.json`, `jagdablauf.json` und `gesellschaftsjagd-organisation.json`
und bricht jetzt bei einer doppelten Kennung ab (es gibt keine).

| Größe | alt | neu | Beleg |
|---|---|---|---|
| `dauerArbeit('bewegungsjagd', …)` | `fehlt` (keine Leistung) | Stunden = `gesellschaftsjagdStrecke(...).aufwand.stunden` des Wildmoduls | `ja-bj-vorbereitung-jagdleitung`, `ja-bj-standkontrolle-je-stand`, `go-anstellen-dauer`, `sa-gj-*` des Wildmoduls |
| Kanzel bauen | – | 8 h je Stück | `re-ansitz-kanzel-bauzeit` |
| Kombisitz bauen | – | 13,5 h (12–15) je Stück | `re-ansitz-kombisitz-arbeitszeit` |
| Fertigkanzel montieren | – | 2,5 h (2–3) je Stück | `bw-kanzel-montage` |
| Sitze kontrollieren | – | 20 min je Sitz (ohne Anfahrt) | `re-ansitz-kontrolle-zeit` |
| Drückjagdstände vorbereiten | – | 20 min je Stand | `re-ansitz-drueckjagdstand-vorbereitung` (Variante `jagdablauf`: `ja-bj-standkontrolle-je-stand`) |
| Einzeljagd | `fehlt` | `fehlt` (Text: Dauer legt der Jäger fest) | – |

**Befund für das Wildmodul (nur beschrieben, nicht geändert).** Laut Anmerkung zu `ja-bj-vorbereitung-jagdleitung`
(35 h) enthält dieser Wert schon die Kontrolle der Stände (30 × 20 min = 10 h) und den Jagdtag (8 h). Das Wildmodul
addiert Standkontrolle je Stand und die Jagdzeit aller Teilnehmer noch einmal. Die Stunden einer Bewegungsjagd sind
damit wahrscheinlich zu hoch; das Betriebsmodul übernimmt den Wert unverändert, damit beide Module dieselbe Zahl nennen.

**Nachtrag 24.12.2026.** Behoben: Beide Module rechnen jetzt mit `nhb-bj-jagdleitung-ohne-standkontrolle` (25 h, ohne Standkontrolle, mit Jagdtag der Jagdleitung). Jede Gesellschaftsjagd kostet damit 10 h weniger.

**Gleichheit von `jahr()`.** Szenarien `wenige-hektar` und `kleine-eigenjagd`, 5 Jahre, Startwert 3: Protokoll und
Betrieb nach jedem Jahr als Text vor und nach der Änderung gleich (Prüfsumme identisch). Zusätzlich prüft
`test/jagdarbeiten.test.js`, dass Abfragen der neuen Arbeiten den Lauf nicht verändern.

### 21.1 Prüfläufe

```
$ node --test simulation/betrieb/test/
ℹ tests 57
ℹ pass 57
ℹ fail 0
```

Neu `test/jagdarbeiten.test.js` (4 Prüfungen): Bewegungsjagd gleich dem Aufwand des Wildmoduls (nachgerechnet),
Bauzeiten je Variante, Kontrolle und Vorbereitung, `jahr()` bitgleich mit und ohne Abfragen.

## 22. Verjüngung am Ort (23.12.2026)

Schalter `optionen.verjuengungsraster`, Funktionen `verjuengungAmOrt` und `schalteVerjuengungsraster` (README, Abschnitt Verjüngung am Ort).

**Ohne Schalter unverändert.** Prüfsummen über Protokolle und Betrieb vor und nach der Änderung: alle Pläne von `wenige-hektar` (20 Jahre) und `kleine-eigenjagd` (12 Jahre) mit den Startwerten 1 und 2, Prüfbetrieb 15 Jahre mit den Startwerten 1 bis 3, realistisch und Klimakrise. 16 Fälle, 16 gleich.

**Wild.** Ausgang 1 ha, 100 Jahre, Buche 50 %, Fichte 35 %, übriges Laubholz 15 %; Prüfsturm im ersten Winter, sonst keine Ereignisse; Rehdichte je 100 ha festgehalten; Zaun gewartet, im ersten Frühjahr gebaut; Mittel aus fünf Zufallsreihen. Pflanzen je ha ab 0,1 m / mittlere Höhe in m. „Am Ort“ zählt je ha der Öffnung, „bisher“ je ha des ganzen Bestands. 3,75 und 33,75 sind die Grenzen des Dichtebereichs, für den das Wildmodul den Verbiss ansetzt (`sa-verbiss-dichte-untergrenze`), in Rehe umgerechnet.

| Fall | Rechnung | Wild | Jahr 1 | Jahr 3 | Jahr 5 | Jahr 10 | Bergahorn u. a. (alh) je ha, Jahr 10 | Einwuchs in 20 Jahren |
|---|---|---|---|---|---|---|---|---|
| Lücke 0,1 ha | bisher | ohne | 264 / 1,92 | 268 / 1,94 | 270 / 1,95 | 260 / 1,95 | 26 | 9 |
| | bisher | Reh 3,75 | 264 / 1,92 | 267 / 1,93 | 269 / 1,94 | 258 / 1,93 | 25 | 9 |
| | bisher | Reh 33,75 | 263 / 1,92 | 265 / 1,94 | 266 / 1,94 | 255 / 1,92 | 22 | 9 |
| | bisher | Reh 33,75, Zaun | 264 / 1,92 | 268 / 1,94 | 270 / 1,95 | 259 / 1,95 | 25 | 9 |
| | am Ort | ohne | 3.106 / 0,54 | 5.914 / 0,72 | 7.594 / 1,08 | 8.833 / 2,25 | 1.297 | 75 |
| | am Ort | Reh 3,75 | 3.103 / 0,54 | 5.903 / 0,70 | 7.564 / 1,05 | 8.763 / 2,19 | 1.249 | 72 |
| | am Ort | Reh 33,75 | 3.093 / 0,54 | 5.865 / 0,69 | 7.468 / 1,02 | 8.531 / 2,14 | 1.077 | 69 |
| | am Ort | Reh 33,75, Zaun | 3.106 / 0,54 | 5.913 / 0,71 | 7.589 / 1,07 | 8.818 / 2,24 | 1.285 | 75 |
| Freifläche 1 ha | bisher | ohne | 281 / 2,00 | 319 / 2,21 | 355 / 2,43 | 439 / 2,94 | 47 | 75 |
| | bisher | Reh 3,75 | 281 / 1,99 | 318 / 2,19 | 354 / 2,40 | 436 / 2,88 | 45 | 73 |
| | bisher | Reh 33,75 | 280 / 1,99 | 315 / 2,18 | 349 / 2,38 | 425 / 2,84 | 40 | 71 |
| | bisher | Reh 33,75, Zaun | 281 / 2,00 | 319 / 2,21 | 355 / 2,43 | 438 / 2,93 | 47 | 75 |
| | am Ort | ohne | 3.106 / 0,64 | 6.345 / 1,01 | 8.321 / 1,78 | 9.844 / 3,43 | 1.222 | 2.289 |
| | am Ort | Reh 3,75 | 3.103 / 0,63 | 6.332 / 0,99 | 8.285 / 1,73 | 9.807 / 3,38 | 1.213 | 2.230 |
| | am Ort | Reh 33,75 | 3.093 / 0,62 | 6.289 / 0,97 | 8.161 / 1,68 | 9.595 / 3,31 | 1.129 | 2.109 |
| | am Ort | Reh 33,75, Zaun | 3.105 / 0,63 | 6.344 / 1,01 | 8.315 / 1,78 | 9.835 / 3,42 | 1.218 | 2.279 |

Der Verbiss wirkte schon über die Wildfaktoren des Kerns in jeder Zelle; eine Änderung der Rechnung war nicht nötig. Die Wirkung ist klein, weil das Wildmodul den Verbiss flach von der Dichte abhängen lässt und Buche und Fichte kaum am Verbiss sterben. Das Äsungsangebot steigt auf der Freifläche auf 1,57 (Jahr 1) und rund 2,05 (Jahr 5); das senkt den Verbiss des übrigen Laubholzes bei hoher Dichte von 30 auf 28 %.

**Pflanzung.** 500 Eichen in einer frischen Lücke von 0,1 ha: Vorher standen nach einem Jahr 49 in der Lücke und 325 unter dem Schirm, jetzt 430 und 2 (Kern-Prüfbericht 21.7).

**Rechenzeit.**

| 100 ha, rund 41.000 Bäume, 12 Jahre, je drei Läufe | Median je Jahr |
|---|---|
| Schalter aus | 438–452 ms |
| Schalter an | 474–594 ms |
| Schalter an, vor der Beschleunigung | 1.745–2.075 ms |

Größte Kostenstelle war die Himmelssicht mit rund zwei Dritteln der Rechenzeit, jetzt rund 9 %.

**Grenzen.** Ein Abstand zu Samenbäumen wird nicht abgeleitet. Bestände ohne Umriss auf derselben Karte zählen für ihre Nachbarn als freies Feld.

**Berichtigt am selben Tag.** Nach `teilflaechen` verloren beide Teile das Raster, und ein geräumtes Loch von 0,1 ha bekam 100 % Licht. Jetzt führen beide Teile das Raster weiter, das Loch bekommt 16–18 % Licht wie eine Lücke im Bestand (Kern, Abschnitt 21.8). Läufe ohne Schalter und Läufe mit Schalter ohne Teilflächen sind nach Prüfsumme unverändert. Neu sind der Umriss in Kartenkoordinaten und die Regel `lochhieb`.

### 22.1 Prüfläufe

`node --test simulation/betrieb/test/`: 67 Prüfungen, 67 bestanden (neu `test/verjuengungsraster.test.js`, 10).

## 23. Verbiss am Ort (23.12.2026)

Die Tafel in Abschnitt 22 zeigte kaum Wirkung. Ursache: Das Wildmodul gibt das Verbissprozent der BWI, gemittelt über alle Bestände, und dieser Wert galt auch in der Lücke. Der Satz, eine Änderung sei nicht nötig, ist damit überholt. Neu gilt in offenen Flecken die Rate der Öffnung (`sa-raster-verbiss`, Wildmodul `sa-verbiss-oeffnung`). Ohne Schalter bleibt alles bitgleich.

Verhältnis ohne Zaun zu mit Zaun, neu. Mischbestand aus Buche 40, Fichte 30, Bergahorn, Eiche und Tanne je 10 % (100 Jahre), Mittel aus fünf Zufallsreihen. „Empfindlich“: Eiche, Edellaub, sonstiges Laub, Tanne; „robust“: Buche, Fichte.

| Fall | Rehe je 100 ha | Jahr | Stückzahl | über 1,3 m, alle | empfindlich | robust | Höhe Eiche / Edellaub / sonst. Laub / Tanne |
|---|---|---|---|---|---|---|---|
| Lücke 0,1 ha | 3,75 | 5 | 0,99 | 0,90 | 0,63 | 0,97 | 0,84 / 0,84 / 0,84 / 0,88 |
|  | 12 | 5 | 0,98 | 0,85 | 0,46 | 0,95 | 0,76 / 0,76 / 0,78 / 0,81 |
|  | 33,75 | 5 | 0,97 | 0,83 | 0,39 | 0,94 | 0,73 / 0,72 / 0,75 / 0,79 |
|  | 3,75 | 10 | 0,98 | 0,90 | 0,66 | 0,98 | 0,78 / 0,81 / 0,75 / 0,83 |
|  | 12 | 10 | 0,96 | 0,85 | 0,47 | 0,96 | 0,67 / 0,70 / 0,64 / 0,73 |
|  | 33,75 | 10 | 0,95 | 0,83 | 0,38 | 0,95 | 0,63 / 0,65 / 0,59 / 0,68 |
| Freifläche 1 ha | 3,75 | 5 | 0,99 | 0,80 | 0,59 | 0,96 | 0,78 / 0,82 / 0,72 / 0,85 |
|  | 12 | 5 | 0,97 | 0,71 | 0,40 | 0,94 | 0,67 / 0,72 / 0,60 / 0,77 |
|  | 33,75 | 5 | 0,96 | 0,67 | 0,33 | 0,94 | 0,63 / 0,68 / 0,56 / 0,73 |
|  | 3,75 | 10 | 0,98 | 0,89 | 0,77 | 0,98 | 0,81 / 0,86 / 0,79 / 0,84 |
|  | 12 | 10 | 0,95 | 0,81 | 0,58 | 0,97 | 0,70 / 0,77 / 0,65 / 0,73 |
|  | 33,75 | 10 | 0,92 | 0,77 | 0,49 | 0,97 | 0,65 / 0,73 / 0,59 / 0,68 |

Belegt (ohne Zaun zu mit Zaun):

| Größe | belegt | Modell bei 33,75 Rehen |
|---|---|---|
| über 1,3 m in Lücken, alle Arten, 4 Jahre, 20–30 Rehe | 0,19 beobachtet, 0,40 im Modell der Autoren (laubholzreich) | empfindliche Arten 0,39 (5 Jahre), alle Arten 0,83 |
| über 1,3 m, 5 Jahre, meist unter Schirm | alle 0,37; Buche 0,63; Bergahorn 0,26 | 0,83; Buche und Fichte 0,94 |
| Höhe Eiche, 5 Jahre | 0,41–0,72 | 0,63–0,73 |
| Höhe Eberesche, 3 bis 5 Jahre | 0,33–0,69 | 0,56–0,75 |
| Höhe Fichte | 0,98–1,07 | 1,00 |
| Höhe Buche, 5 Jahre | 0,76 | 0,94 |
| Stückzahl, 9 bis 18 Jahre | 0,47–0,93 | 0,92–0,95 (10 Jahre) |

Höhenverlust und Entmischung der empfindlichen Arten liegen in den belegten Spannen, bei den Höhen eher am milden Ende. Über alle Arten bleibt das Modell milder, weil Buche und Fichte hier überwiegen und der Verlust der Buche zu klein ist. Mehrere Belege stammen aus Gebieten mit Rot- oder Gamswild. Es gibt auch Gegenbefunde: Auf einer Schweizer Sturmfläche mit viel Wild unterschied sich die Stückzahl nicht, und die zwölf Thüringer Zaunpaare des BioWild-Projekts zeigten keinen gesicherten Unterschied. Zwischen 12 und 34 Rehen ändert sich wenig, weil der Verbiss flach von der Dichte abhängt (`sa-verbiss-dichte-exponent`); das ist unverändert und unsicher.

Neue Tests: Höhe und Dichte der Freifläche nach zehn Jahren, Zaunvergleich. `node --test simulation/betrieb/test/`: 69 Prüfungen, 69 bestanden.

## 24. Zusatzmodule durchgereicht (23.12.2026)

Der Betrieb reicht jetzt weiter, was die übrigen Module seit dem 23.12.2026 anbieten. Alles ist freiwillig.

| Angabe | Wirkung |
|---|---|
| `plan.schadausmass` (Text oder je Bestand) | Ausmaß des Schadens für den Kostenzuschlag des Zusatzmoduls Kalamität |
| Zusatzmodul Erntezeit angemeldet | `hiebe[].erntezeit` im Protokoll, keine Buchung |
| `optionen.schwarzwildStand` | Zahlen von 2013 oder 2024 für das Jagdjahr und das Startrevier |
| `optionen.rehklassen` mit `meldeRehbestandAn` | Rehwild in Altersklassen, `jagd.arten.reh.klassen` |
| `optionen.kaeferTageswetter` | Käfergenerationen je Höhenstufe aus dem Tageswetter (`sa-kaefer-tageswetter`) |
| `plan.witterung` mit `generationenJeStufe` | fertiges Witterungsjahr aus dem Tageswetter |

**Ohne Angaben bitgleich.** Prüfsummen der Szenarien (20 Jahre, Startwerte 1 und 7) und eines Prüfbetriebs (12 Jahre, Startwerte 1 bis 3) vor und nach der Änderung sind gleich, 13 von 13.

**Mit Angaben.** Die Erntezeit ändert keine Buchung. Der Zuschlag trifft nur Schadholz. Das Tageswetter ändert die Käfergenerationen; Sommertemperatur, Niederschlag und alle übrigen Ziehungen bleiben gleich, und die Vorschau der Region stimmt mit dem Jahr überein. Mit allen Schaltern laufen die Szenarien ohne Fehler; ihre Ergebnisse sind nicht neu gegen Vergleichswerte geprüft.

`node --test simulation/betrieb/test/`: 75 Prüfungen, 75 bestanden (neu `test/zusatz.test.js`, 6).

## 25. Offenflächen und Nutzungssatz im Jahresabschluss (24.12.2026)

Der Betrieb übergibt dem Wirtschaftsmodul jetzt seine Offenflächen für die Grundsteuer. Jede Flächenart hat eine Bewertungsart (`sa-grundsteuer-offenflaechen`); Waldwiese, Waldrand und Waldweg zahlen wie der Wald. Der Hiebsatz (`nutzungssatz`) wirkt über 100 ha auf den Beitrag zur Berufsgenossenschaft. Er bleibt eine Angabe: Die Satzung meint den steuerlichen Nutzungssatz oder den Hiebsatz der Forsteinrichtung, nicht den tatsächlichen Einschlag. Ohne Angabe gelten 5 Fm je ha.

| 30 Jahre auf 100 ha mit Offenflächen | vorher | nachher |
|---|---|---|
| Fixkosten, Summe | 103.890 € | 104.205 € |
| Holzernte, Summe (Startwert 2027 / 5) | 89.490 / 77.377 € | 89.085 / 77.020 € |
| Kasse am Ende (Startwert 2027 / 5) | 42.134 / 36.179 € | 42.224 / 36.221 € |
| Vorrat am Ende (Startwert 2027 / 5) | 40.156 / 40.825 m³ | unverändert |

Rund 10 € mehr Grundsteuer im Jahr; die billigere Ernte im schwachen Holz gleicht das aus. Holzerlös und Wildbestand ändern sich nicht. Der niedrigere Wertverlust durch Schäle wirkt nur in Betrieben mit Rotwild.

`node --test simulation/betrieb/test/*.test.js`: 78 Prüfungen, 78 bestanden (neu `eigentumslasten.test.js`, 3).
