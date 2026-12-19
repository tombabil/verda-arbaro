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
