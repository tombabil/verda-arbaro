# Prüfbericht Wirtschaftsmodul

## Stand 3 (20.12.2026)

`node --test simulation/wirtschaft/test/`: 39 Prüfungen, 39 bestanden, keine übersprungen (Kern ladbar).
Neu: Zerlegung der Überschätzung, nicht verwertetes Derbholz (NVD) nach der amtlichen Einschlagsstatistik,
Prüfbetriebe mit dem Einschlag ihrer Vergleichsgruppe, Reinertrag je Betriebsgröße, erntekostenfreier Erlös je
Baumart gegen das Testbetriebsnetz, Sortimentsanteile gegen die Einschlagsstatistik. Neue Kennzahlen
`wm-destatis-*` und `wm-tbn-pw-*`, neue Quelle `destatis-2026-holzeinschlag-holzsorten`, neue Spielannahme
`sa-nicht-verwertetes-derbholz`. Preise, Erntekosten und Fixkostensätze sind unverändert.

**Vorbehalt zur Aussagekraft.** Die Toleranzen der neuen Prüfungen (±10 % bei Ertrag und Erlös, ±10 Punkte beim
Stammholzanteil) wurden festgelegt, nachdem die ersten Ergebnisse vorlagen. Dass Werte „im Soll“ liegen, ist deshalb
ein schwächerer Beleg als bei vorab festgelegten Grenzen; mehrere Werte liegen nur knapp innerhalb. Dass der Reinertrag
des Prüfbetriebs trifft, entsteht aus Posten, die sich gegenseitig aufheben, und ist kein Beleg für die einzelnen Posten.

**Gemessen und angenommen.** Alle Zahlen in diesem Abschnitt sind mit dem Modell gerechnet oder stammen aus den
genannten Kennzahlen. Annahmen sind als solche bezeichnet: die Hiebsdurchmesser und Hiebsmischungen der
Prüfbetriebe, die Zuordnung des NVD zum Raumholz und die Lesart der TBN-Spalten (Verkaufserlös o. SW × Einschlag
als Holzerlös je ha).

### Übersicht Soll / Stand 2 / Stand 3

| Größe | Soll (Quelle, Toleranz) | Stand 2 | Stand 3 |
|---|---|---|---|
| Reinertrag I Thüringer Prüfbetrieb 250 ha | 50–130 €/ha (Wissensbasis); TBN 2024 gemischt 55 ± 43 (10 % des Ertrags) | 177 (bekannt), Einschlag 7,2 m³/ha | 63 (Einschlag gemischter Betriebe 4,9 m³/ha); mit Stand-2-Aufbau 182 |
| Reinertrag I je Betriebsgröße 200–500 / 500–1.000 / ab 1.000 ha | TBN 266 ± 69 / 51 ± 49 / 74 ± 50 | – | 293 / 122 (bekannt) / 103 |
| Erlös je Fm Prüfbetrieb gegen TBN gemischt | 66,8 ± 10 % | 76,80 | 77,56 (bekannt) |
| Stammholzanteil Prüfbetrieb gegen TBN gemischt | 32,9 ± 10 Punkte | 62,7 | 64,5 (bekannt) |
| Erntekostenfreier Erlös je Baumart Fichte / Kiefer / Buche-Eiche gegen TBN-Betriebsgruppen | 51,45 / 46,12 / 55,65 €/m³ ± 10 % des Erlöses | – | 57,19 / 40,19 / 62,01 (alle im Soll, Fichte und Buche-Eiche knapp) |
| Erntekostenfreier Erlös, Mischung Thüringen (gleiche Stammzahl) | DB I Thüringer Staatswald, Normaljahre 30,44–44,20 €/Fm | 66,2 (bekannt) | 67,3 (bekannt) |
| Stammholzanteil Hiebsmix Fichte / Kiefer / Buche / Eiche gegen Einschlagsstatistik | 68,8 / 54,6 / 25,1 / 38,0 ± 10 | – | 80,3 / 76,6 / 38,8 (bekannt) / 39,2 |
| Sortentafel Fichte 20 cm (Stammholz %) | Tafel 36, Hülle Zopf 13–18 cm ± 5 | 52 (in der Hülle) | 55 (in der Hülle) |
| Sortentafel-Punkte außerhalb der Hülle (von 40) | 0 | 12 | 9 (Kiefer 20/25, Lärche 20/25, Buche 25, Eiche 20/25/30/34) |
| Erlös gegen Tafelerlös Fichte / Kiefer / Buche / Eiche | Faktor 1 ± 0,10 | 0,98 / 1,03 / 0,97 / 0,87 | 0,98 / 1,03 / 0,98 / 0,90 |

### 1. Zerlegung der Überschätzung

**Reinertrag 250 ha (Stand 2: 177 gegen Soll 55).** Die Gegenprobe in Stand 2 ließ den Prüfbetrieb 7,2 m³/ha
ernten, den Einschlag aller Privatwaldbetriebe des Testbetriebsnetzes 2024, und verglich mit dem Reinertrag der
gemischten Betriebe. Diese ernteten aber nur 4,9 m³/ha (Übersicht 9; Hiebsatz 5,2). Der Mittelwert 7,2 wird von den
Fichtenbetrieben mit 15,1 m³/ha Schadholz-Einschlag getragen. Rechnung mit dem Stand-2-Modell (ohne NVD), sonst
gleicher Prüfbetrieb: 7,2 m³/ha → 177 €/ha, 4,9 m³/ha → 59 €/ha. Die Einschlagsmenge erklärt also 118 der 122 €/ha
Abstand; je zusätzlichem Festmeter bringt das Modell 76,80 − 21,94 = 54,86 € erntekostenfrei. Das ist ein Fehler
im Prüfaufbau, nicht im Modul. Stand 3 nimmt für jeden Vergleich den Einschlag der Vergleichsgruppe.

Bei gleichem Einschlag bleibt ein kleiner Abstand (Stand 3: 63 gegen 55), der aus sich aufhebenden Posten besteht
(Test `betriebsebene.test.js`, Zerlegung in €/ha, Summe = Abstand):

| Posten | Stand 3, Thüringer Mischung | Baumarten wie TBN gemischt | Ursache |
|---|---|---|---|
| Sortimente (Modell-Stammholzanteil 64,5 % statt 32,9 %, zu Modellpreisen) | +53 | +55 | Sortierung und Hiebsmix: zu viel Stammholz |
| Preis/Rest (Modell mit TBN-Stammholzanteil gegen 66,8 €/m³) | 0 | −5 | Preise je Sortiment treffen das Niveau |
| Erntekosten (21,9 €/Fm gegen 71 €/ha ÷ 4,9 = 14,5 €/m³) | −36 | −39 | Modell teurer; TBN-Wert je m³ durch Selbstwerbung gedrückt |
| übriger Aufwand (210 gegen 255 €/ha) | +45 | +45 | Fixkosten: kein eigenes Personal, keine Verwaltung |
| sonstige Erträge (Jagd, Nebennutzungen; im Modell 0) | −54 | −54 | nicht modelliert |
| Summe = Abstand | +8 | +3 | |

Die Übereinstimmung des Reinertrags ist damit kein Beleg für die Posten: Der Holzerlös je Fm liegt 16 % über dem
TBN-Wert und bleibt bekannte Abweichung, ebenso der Stammholzanteil.

**Sortierung.** Bei gleichem BHD liegt das Modell bei Fichte in der Sortentafel-Hülle, bei Kiefer und Lärche um
20–25 cm 22–36 Punkte darüber (Sortentafel-Prüfung). Im Hiebsmix der Prüfbetriebe (je halb Durchforstung und
Endnutzung, Testannahme) sortiert das Modell 80 % (Fichte), 77 % (Kiefer), 39 % (Buche) und 39 % (Eiche) Stammholz,
die Einschlagsstatistik 2024/2025 bundesweit 69 / 55 / 25 / 38 %, die TBN-Kieferbetriebe 29,5 %. Welcher Teil davon
an der Aushaltung und welcher an den angenommenen Hiebsdurchmessern liegt, lässt sich ohne belegte
Durchmesserverteilung der Einschläge nicht trennen. Fehlende Teile der Sortierung bis Stand 2: Industrieholz und
X-Holz waren vorhanden, nicht verwertetes Derbholz fehlte (jetzt ergänzt, siehe 2.); Rinde und Übermaß sind
Ernteverlust; Kalamitätsabschläge kommen nur auf Verlangen (`marktzustand`) und sind im Normaljahr 0.

**Preise.** Das Modul nimmt keine Leitsortimente, sondern Preise je Güte und Stärkegruppe mit den Güteanteilen der
Verkaufsmengen. Der Preisstand 2022–2024 liegt nahe am Preisstand 2024 (Erzeugerpreisindex 2024 ÷ Mittel 2022–2024:
Fichte B 0,989, Kiefer B 0,989, Buche B 0,993, Eiche B 0,995; Prüfbetrieb mit `marktzustand: { jahr: 2024 }`
177,6 statt 176,7 €/ha). Bewertet man den Modellhiebsmix mit dem Stammholzanteil der TBN-Gruppe, trifft der
Preis den TBN-Erlös (Posten Preis/Rest 0 bzw. −5 €/ha). Der Preis ist also nicht die Ursache, der Sortimentsanteil schon.

**Erntekosten.** Das Modell ist teurer als das Testbetriebsnetz (21,9 gegen 14,5 €/m³), aber billiger als der
Thüringer Staatswald (18,45 gegen 27,68 €/Fm im Plausibilitäts-Hiebsmix). Beide Vergleichswerte sind verzerrt
(Selbstwerbung im TBN-Einschlag ohne Ernteaufwand; Seilkran- und Schadholzanteil im Staatswald). Ohne einen
Vergleichswert gleicher Abgrenzung wurde an den Erntekosten nichts geändert.

**Fixkosten.** Fixkosten des 250-ha-Betriebs im Modell 49,7 €/ha (Grundsteuer 5,72, Berufsgenossenschaft 23,85,
Betreuung 17,50, FBG 1,50, Haftpflicht 0,89, PEFC 0,22), Vermarktung 19, übrige Aufwände (Ersatzwerte
Kleinprivatwald Bayern) 141 €/ha; zusammen 210 gegen 255 €/ha im TBN (gemischt, Aufwand ohne Holzernte). Das TBN
weist für gemischte Betriebe 17,2 % des Unternehmensaufwands als Gehälter und 14,8 % als Löhne aus; ein
Forstbetrieb ab 200 ha mit eigenem Personal hat diese Kosten, der Prüfbetrieb mit Betreuung durch die
Landesforstanstalt nicht. Wie hoch sie in Euro je ha sind, sagt die Quelle nicht (Bezugsgröße „Unternehmensaufwand“
nicht erläutert). Außerdem enthält der Reinertrag I des TBN die nicht bezahlte Betreuung als kalkulatorischen
Aufwand; das Modell rechnet den tatsächlich gezahlten, verbilligten Kostenbeitrag. Nicht ergänzt, weil kein Wert
belegt ist; als Grund für den Posten „übriger Aufwand“ dokumentiert.

**Erntekostenfreier Erlös gegen DB I Thüringen (67,3 gegen 30,44–44,20).** Zerlegung gegen 2024 (36,46): Erlös
85,76 gegen 64,14 (+21,62), Erntekosten 18,45 gegen 27,68 (+9,23). Davon (Rechnung mit dem Modell):
Hiebsmix gleiche Stammzahl statt gleicher Menge (Starkholz der Endnutzung überwiegt) −11,5 €/Fm (55,8);
Stammholzanteil der Einschlagsstatistik statt Modellsortierung −4,5 €/Fm (51,3); Rest +14,8 €/Fm, davon Erlös
+9,1 (Preise Sachsen-Anhalt 2022–2024 gegen Staatswald Thüringen 2024; gegen das Thüringer Mittel 2022–2024 von
69,0 €/Fm nur +4,3) und Erntekosten +5,7 (Staatswald teurer). Der Plausibilitäts-Hiebsmix ist eine Testannahme; er
bleibt unverändert, die Abweichung bleibt bekannt.

### 2. Nicht verwertetes Derbholz

Die amtliche Einschlagsstatistik (Destatis, Stand April 2026) weist nicht verwertetes Holz aus: Fichte-Gruppe 4,4 /
3,9 %, Kiefer/Lärche 3,0 / 2,7 %, Buche-Gruppe 9,8 / 9,5 %, Eiche 9,7 / 8,8 % des Einschlags (2024 / 2025). Bezogen
auf den Einschlag ohne Stammholz: 12,2 / 6,0 / 12,5 / 14,1 % (Mittel beider Jahre, `wm-destatis-nvd-anteil-raumholz-*`).
Umsetzung (`sa-nicht-verwertetes-derbholz`): Dieser Anteil des Raumholzes eines Baums wird nicht verkauft und zählt
zum Ernteverlust (`verlust.nvd`); Stammholz bleibt unverändert. Ein erster Ansatz (Anteil am ganzen Baum, vom
Raumholz abgezogen) ließ bei starken Nadelbäumen fast kein Raumholz übrig (Kiefer 60 cm 99,9 % Stammholz gegen
Tafel 93) und wurde verworfen.

Wirkung: Der Erlös je verkauftem Fm steigt (weniger billiges Raumholz), der Erlös je ha bei gleichem Derbholz sinkt.
Bei festem Verkaufsvolumen, wie in den Prüfbetrieben, steigt der Reinertrag leicht (Stand-2-Aufbau 177 → 182 €/ha);
die Überschätzung wird dadurch nicht kleiner. Die Sortentafel-Prüfung reagiert, weil sie Stammholz am Verkauf misst:
Buche 60 cm und Eiche 40/50 cm liegen jetzt in der Hülle, Eiche-Erlös im Soll (0,90). Ob die Tafelspalten X und R
nicht verwertetes Holz meinen, sagt die Quelle nicht; die Verbesserung bei Eiche ist deshalb teilweise eine Frage
der Bezugsgröße, nicht der Aushaltung.

### 3. Recherche

- Gefunden und genutzt: Testbetriebsnetz Forst 2024 mit Übersichten nach Größe und führender Baumart (Einschlag,
  Stammholzanteil, Erlös, Aufwand, Holzernte, Ertrag, Reinerträge; `wm-tbn-pw-*`); Destatis-Tabelle zum Einschlag nach
  Holzsorten (`wm-destatis-*`).
- Gesucht, nicht frei gefunden: Sortentafeln nach BHD für Kiefer, Lärche, Eiche, Buche über die vorhandene sächsische
  Tafel hinaus (die Kieferntafel der NW-FVA war unter der bekannten Adresse nicht abrufbar); Thüringer
  Sortimentspreise (die Geschäftsberichte nennen nur Durchschnittserlöse); eine aktuelle deutsche Harvester- und
  Forwarder-Kostentabelle nach Stückvolumen (nur die LWF-Tafel von 2012 und die FVA-Bewertungsmatrix mit
  Einzelwerten aus Studien 2004–2023).

### 4. Was nicht funktioniert hat

- Der Holzerlös je Fm bleibt 7–16 % über dem Testbetriebsnetz, weil Modell und Hiebsmix zu viel Stammholz liefern.
  Eine Korrektur der Aushaltung für Kiefer und Lärche (Güte, Krümmung, Ästigkeit) bräuchte belegte Anteile
  stammholztauglicher Abschnitte je Stärkeklasse; die gibt es in den frei zugänglichen Quellen nicht. An die
  Sortentafel oder die Statistik anzupassen hätte die Prüfung entwertet.
- 500–1.000 ha: Modell 122 gegen 51 €/ha. Erlös je Fm (+50 €/ha Preis/Rest bei TBN-Stammholzanteil) und
  übriger Aufwand (+37) tragen den Abstand; die TBN-Gruppe hat den niedrigsten Erlös (65,3 €/m³) und hohen
  Personalaufwand.
- 200–500 ha: Der Posten „sonstige Erträge“ wird positiv (+41 €/ha), d. h. Verkaufserlös o. SW × Einschlag ist dort
  größer als der Ertrag ohne Förderung. Ein Teil des Einschlags wird offenbar über Selbstwerbung billiger verkauft;
  die Zerlegung ist für diese Gruppe nur grob.
- Kiefer: erntekostenfreier Erlös 5,9 €/m³ unter dem TBN (Toleranz 6,1), weil die Harvesterkosten im schwachen
  Holz hoch sind (24,5 €/Fm).

## Stand 2 (20.12.2026, unverändert)

`node --test simulation/wirtschaft/test/`: 35 Prüfungen, 35 bestanden, keine übersprungen (Kern ladbar).
Neu: Aushaltung mit Mindestzopf, Güte je Stärkegruppe und nach Mängeln, Schadholz und Marktzustand, Erntekosten auf
heutigem Preisstand mit Geltungsbereich und Zuschlägen, Stellvertreter-Bündelung, Gegenprobe auf Betriebsebene.

**Toleranzen.** Anders als in Stand 1 sind die Toleranzen aus den Quellen hergeleitet, bevor das Ergebnis
angesehen wurde (Begründung je Zeile). Was danach außerhalb liegt, steht als bekannte Abweichung in den Prüfungen:
Sie erwarten den dokumentierten Wert und schlagen an, wenn er sich ändert (Sortentafel ±3 Punkte, Erlösfaktor
±0,05, erntekostenfreier Erlös ±5 €/Fm, Reinertrag ±25 €/ha). Wird eine Abweichung behoben, schlägt die Prüfung
ebenfalls an, damit der Eintrag gestrichen wird.

### Übersicht Soll / Stand 1 / Stand 2

| Größe | Soll (Quelle, Toleranz) | Stand 1 | Stand 2 |
|---|---|---|---|
| Sortentafel Nadelholz 20 cm (Stammholz %) Fichte / Kiefer / Lärche | Tafel 36 / 23 / 25; Tafel in der Hülle Zopf 13–18 cm ± 5 | 64 / 65 / 65 | 52 / 58 / 50 |
| Sortentafel Nadelholz 25 cm | Tafel 70 / 56 / 54 | 84 / 83 / 83 | 76 / 79 / 75 |
| Punkte außerhalb der Hülle (von 40) | 0 | – (Toleranz anders) | 12, alle dokumentiert |
| Erlös je Fm gegen Tafelerlös Fichte / Kiefer / Buche / Eiche | Faktor 1 ± 0,10 | ≈ 0,99 / 1,04 / 0,97 / 0,85 | 0,98 / 1,03 / 0,97 / 0,87 |
| Erlös je Fm, Modell (Fichte / Kiefer / Buche / Eiche) | Mittelerlös Sachsen-Anhalt 64,63 / 55,44 / 72,46 / 108,22 (nur Auskunft) | 86,02 / 69,89 / 79,88 / 130,13 | 84,56 / 69,10 / 79,77 / 132,53 |
| Erntekostenfreier Erlös, Mischung Thüringen (BWI 3) | DB I Thüringer Staatswald, Normaljahre 30,44–44,20 €/Fm | 68,8 | 66,2 (bekannt) |
| Erntekosten Hiebsmix Fichte / Kiefer / Buche / Eiche €/Fm | – | 14,67 / 15,41 / 20,17 / 20,13 | 17,53 / 18,25 / 20,17 / 20,13 |
| Harvester 0,47 Fm | FVA-Mittelblock 15 bis Thüringer Ausschreibung 2025 30,12 €/Fm | 21,80 | 24,40 |
| Reinertrag I Prüfbetrieb 250 ha Privatwald (Normaljahr) | 50–130 €/ha (Wissensbasis), TBN 2024 gemischt 55, alle 133; Prüfung: Jahresspanne 16–247 | 198 | 177 (bekannt) |
| Laufzeit Hieb 10 000 Bäume | – | 7,6 s | 0,74 s je Baum einzeln, 0,03–0,06 s mit Stellvertretern |

### 1. Aushaltung schwachen Nadelholzes

Umsetzung: Ein Stammholzabschnitt muss am oberen Ende den Mindestzopf ohne Rinde erreichen; reicht die Regellänge
(5 m) nicht, wird in ganzen Metern bis zur Mindestlänge (3 m) gekürzt. Die RVR (Anlage I/III) setzen keinen Zopf; die
Praxisspanne stammt aus dem Merkblatt einer FBG (14 cm mit Rinde ≈ 13 cm ohne Rinde) und den Einkaufsvorgaben
eines Sägewerks (Fichte 5 m ab 18 cm, Kiefer 4–5 m ab 15 cm, Lärche ab 18 cm ohne Rinde). Gewählt
(`sa-mindestzopf-stammholz`): 16 cm, Kiefer 15 cm. Laubholz unverändert bis zum Kronenansatz.

Stammholzanteil Modell (Zopf 13 / Standard / 18 cm) gegen Tafel:

| BHD | Fichte | Kiefer | Lärche |
|---|---|---|---|
| 15 | 31 / 7 / 1 — 11 | 31 / 17 / 1 — 4 | 31 / 11 / 1 — 5 |
| 20 | 72 / 52 / 34 — 36 | 70 / 58 / 34 — 23 | 70 / 50 / 34 — 25 |
| 25 | 86 / 76 / 65 — 70 | 85 / 79 / 64 — 56 | 85 / 75 / 64 — 54 |
| 30 | 92 / 86 / 78 — 87 | 92 / 89 / 80 — 80 | 92 / 87 / 80 — 78 |
| 34 | 95 / 90 / 85 — 91 | 95 / 93 / 87 — 87 | 95 / 91 / 87 — 88 |
| 40 | 97 / 93 / 91 — 95 | 97 / 96 / 93 — 90 | 97 / 95 / 93 — 94 |
| 50 | 98 / 97 / 95 — 96 | 98 / 98 / 96 — 92 | 98 / 97 / 96 — 95 |
| 60 | 99 / 98 / 97 — 97 | 99 / 99 / 98 — 93 | 99 / 98 / 98 — 96 |

Fichte liegt an allen Stützstellen in der Hülle. Kiefer und Lärche bei 20 und 25 cm darunter: Selbst mit 18 cm Zopf
liefert das Modell mehr Stammholz als die Tafel von 1989 (Kiefer 20 cm: 34 % gegen 23 %). Ursache vermutlich der
Markt von 1989 (schwache Kiefer überwiegend Industrieholz) und krumme oder astige Stämme, die das Modell nicht
kennt. Bekannte Abweichungen Sortentafel (Modell-Wert dokumentiert): Kiefer 20/25 cm, Lärche 20/25 cm, Buche 25 cm
(6 gegen 18) und 60 cm (66 gegen 76), Eiche 20–50 cm (Stammholz bis 29 Punkte zu wenig; Mindestklasse 3a und
Kronenansatz mit Buchenkoeffizienten). Buche und Eiche: Toleranz Modell ± 10 Punkte (kein Zopf, Kronenansatz).

### 2. Güte und Mängel

- Güteanteile je Stärkegruppe (`wm-gueteanteile-st-*`, eigene Auswertung der Holzpreisstatistik Sachsen-Anhalt
  2022–2024; `sa-gueteanteile-staerkegruppe`): z. B. Kiefer C 25 % in 1a–2a, 5 % in 4–6; Buche C 58 % in 2b–3b,
  64 % in 4–6; Eiche B 9 % → 20 %. Gruppen unter 200 Fm: Anteile über alle Stärken.
- Rotkern Buche ab Klasse 7: nur 30 % des B-Anteils bleiben B (`sa-buche-rotkern-starkholz`; FVA 2002: knapp 30 %
  großkroniger Buchen ohne Rotkern). Klassen bis 6 enthalten den Rotkern schon in den Verkaufsanteilen.
- Rotfäule Fichte: optionales Merkmal `rotfaul` bzw. `rotfaeuleAnteil`; Erdstück 3 m wird Industrieholz
  (`sa-rotfaeule-erdstueck`; RVR Anlage III-a: Fäule in B/C nicht zulässig). Keine Häufigkeit belegt; Standard keine.
- Schälschäden: `geschaelt` ändert im Wirtschaftsmodul nichts; geprüft, dass Sortierung und Erlös gleich bleiben und
  ein Preisfaktor von außen genau einmal wirkt (Betriebsmodul: 1 − 25 %).
- Astigkeit, Alter und Wuchsform: nicht modelliert (keine belegten Anteile je Baum).

### 3. Schadholz und Markt

Güte nach Schadursache (`sa-schadholz-guete`, RVR Anlage III-a): Käfer frisch höchstens B, fortgeschritten (Standard)
höchstens C, trocken D; Dürre D; Sturmbruch und Schneebruch eine Klasse tiefer, Wurf ohne Abschlag; Brand und
Eschentriebsterben D. Fichte 35 cm: Käfer (Standard) 86 % des Erlöses gesunden Holzes, trockenes Käferholz 77 %.
Marktzustand (neu, nur auf Verlangen; `marktfaktor`): Erzeugerpreisindex der Sorte im Marktjahr ÷ Mittel 2022–2024.
Stufe „kalamitaet“ = 2020: Fichte B ×0,68, Industrieholz Fichte ×0,48, Kiefer B ×0,81, Buche B ×0,84, Eiche B ×0,82.
Käferholz plus Kalamitätsmarkt: 58 % des Erlöses gesunden Holzes im Normalmarkt. Der Preisfaktor des
Betriebsmoduls bleibt unverändert; beide zusammen zählen den Marktabschlag doppelt (README).

### 4. Erntekosten

Preisanpassung der bayerischen Tafel von 2011 (`sa-harvester-preisanpassung`): heutiger Harvester-Dienstleistungssatz
(244 €/h, Kalkulation VLÖ 2023) ÷ Satz 2011 (Maschine 156,67 €/h + aus der Tafel zurückgerechneter Lohn 43,2 €/h,
mit bzw. ohne 20 % Gewinn) = 1,02–1,22, Mitte 1,12. Harvester 0,47 Fm: 24,40 €/Fm (Thüringer Ausschreibung 2025:
Baggerharvester 24,06, Gebirgsharvester 20,95–30,12). Außerhalb der Tafel (`sa-harvester-geltungsbereich`): Schwachholz
höchstens motormanuell 55 €/Fm (gilt heute schon ab rund 0,15 Fm abwärts, weil der Harvester dort teurer wäre),
über 1,2 Fm kombiniertes Verfahren 14 €/Fm. Zuschläge (`sa-erntekosten-zuschlaege`): Hang über der Gassengrenze
+6 €/Fm Harvester bzw. +5–6 €/Fm motormanuell (FVA-Differenzen); Rückeentfernung über 150 m +10 % der Rückekosten je
100 m (unbelegt).

Nicht erreicht: Kosten, die unter 0,13 Fm weiter steigen. Für motormanuelle Schwachholzernte gibt es nur einen
festen Satz; die Kosten bleiben deshalb unterhalb von rund 0,15 Fm konstant bei 55 €/Fm.

### 5. Gegenprobe auf Betriebsebene

Prüfbetrieb (Test `betriebsebene.test.js`): 250 ha Privatwald, Einschlag 7,2 m³/ha wie im Testbetriebsnetz 2024,
Baumarten nach den Thüringer Flächenanteilen der BWI 3, je Art halb Durchforstung, halb Endnutzung; Betreuung, FBG,
Haftpflicht, PEFC; übrige Aufwände (Kultur, Schutz, Pflege, Wege) ersatzweise aus dem Testbetriebsnetz Kleinprivatwald
Bayern 2024 ohne Eigenlohn. Keine Förderung, keine Kalibrierung.

| Posten €/ha | Modell | Testbetriebsnetz 2024 (Privatwald ab 200 ha) |
|---|---|---|
| Holzerlös | 553 (76,80 €/Fm) | 492 (68,3 €/m³ × 7,2) |
| Holzernte | 158 (21,94 €/Fm) | 119 (16,53 €/m³) |
| übriger Aufwand | 219 (Fixkosten 50, Vermarktung 28, übrige 141) | 260 |
| sonstige Erträge (Jagd, Nebennutzungen) | 0 | 20 |
| Reinertrag I | 177 | 133 (gemischt 55) |

Zerlegung des Abstands +44 €/ha zum Mittel aller Privatwaldbetriebe: Holzerlös +61, Erntekosten −39, übriger Aufwand
+42, sonstige Erträge −20. Tragende Annahmen: (1) Holzerlös: Preise Sachsen-Anhalt 2022–2024 statt bundesweitem
Privatwalderlös 2024, kein Schadholz und kein Marktabschlag im Normaljahr, Stammholzanteil nach Modell; (2) übriger
Aufwand: Ersatzwerte aus dem bayerischen Kleinprivatwald ohne Eigenlohn, keine Verwaltungs- und Personalkosten eines
Betriebs ab 200 ha; (3) Erntekosten über dem Testbetriebsnetz (Preisanpassung, Laubholz motormanuell). Gegen das
Soll für gemischte Betriebe (55 €/ha) liegt das Modell 122 €/ha zu hoch und über der oberen Grenze 130 €/ha der
Wissensbasis: bekannte Abweichung. Stand 1 lag bei 198 €/ha.

### 6. Laufzeit

Hieb mit 10 000 Bäumen (vier Arten, BHD 8,5–63,5 cm), Median aus drei Läufen auf der Entwicklungsmaschine:

| | Laufzeit |
|---|---|
| Stand 1 (jeder Baum einzeln, ohne Zwischenspeicher) | 7,6 s |
| Zwischenspeicher für Zahlenzugriff, Rindenabzug, Klassengrenzen, Güteanteile | 4,0 s (nur Zahlenzugriff), 0,74 s (alles) |
| Stellvertreter je Art × 1-cm-BHD × 1-m-Höhe × Schadmerkmal (Standard) | 0,03 s (Prüfung: 0,06 s) |

Abweichung Stellvertreter gegen Einzelbaumrechnung: Erlös 0,014–0,017 %, Erntekosten < 0,001 %, Stammholz
0,021–0,023 %, Verkaufsmenge 0,004 %; Derbholz exakt. Prüfgrenze 0,5 %.

### 7. Was nicht funktioniert hat

- Kiefer und Lärche um 20–25 cm bleiben auch mit dem strengsten Praxiszopf über den Sortentafeln.
- Eiche: Stammholzanteil bis 29 Punkte unter der Tafel; nicht angegangen (Mindestklasse, Kronenansatz).
- Kein aktueller deutscher Kostensatz für Harvester nach Stückvolumen und kein Preisindex für forstliche
  Dienstleistungen gefunden; die Preisanpassung beruht auf einem österreichischen Kalkulationsbeispiel.
- Häufigkeit der Rotfäule und Gütewirkung des Schadholzes in Mengenanteilen: nicht belegt.
- Betriebsebene: das Modell liegt über dem Soll; die übrigen Aufwände sind Ersatzwerte.

## Stand 1 (unverändert)

Stand: 19.12.2026, `node --test simulation/wirtschaft/test/`: 24 Prüfungen, 24 bestanden, keine übersprungen
(der Simulationskern war ladbar). Neu erzeugt nach dem Verdichten der Fremdtabellen: Preise je Güte nur noch
für drei Stärkegruppen, Güteanteile über alle Stärkeklassen, Sortentafelvergleich an 8 Stützstellen.

**Vorbemerkung zur Aussagekraft.** Die Toleranzen der Plausibilitätsprüfungen wurden festgelegt, nachdem die
Ist-Werte bekannt waren. Sie sichern den heutigen Stand gegen unbemerkte Verschlechterung ab, belegen aber keine
Genauigkeit. Die Stammholz-Mindestklassen (`sa-stammholz-mindestklasse`) wurden mit einer Schwelle abgelesen, die
nach dem Vergleich mit den Sortentafeln von 1 % auf 5 % gesetzt wurde; der Sortentafelvergleich ist dafür daher
nicht unabhängig. Die Monotonieprüfung erlaubt einen Rückgang von höchstens 3 Punkten (Buche 50 → 60 cm).

### 1. Exakte Prüfungen

| Prüfung | Soll | Ist |
|---|---|---|
| Volumenerhaltung, 9 Artengruppen × 6 Baumgrößen (BHD 9–80 cm) | Summe = Derbholz ± 10⁻⁹ | erfüllt |
| Volumenerhaltung, Kahlhieb eines Kernbestands (40 Bäume, Fichte und Buche) | Summe = Σ Kernvolumen × n × Fläche | erfüllt |
| Schaftform: Volumen, BHD in 1,3 m, 7 cm an der Derbholzgrenze, monoton | exakt | erfüllt |
| Güteanteile (gerundete Prozent, normiert) | Summe 1 | erfüllt |
| Grundsteuer A, 10 ha, Wuchsgebiet 53, Hebesatz 344 % | 57,14 € (Rechenbeispiel der Wissensbasis) | 57,19 € |
| Berufsgenossenschaft 1 ha | 127 € (SVLFG-Beispiel) | 127,05 € |
| Berufsgenossenschaft 10 ha | 330 € | 332,60 € (+0,8 %) |
| Harvester bei 0,47 Fm | 18,17 € × 1,2 | 21,80 € |
| Förderbeispiele (Pflanzung, Wegebau 70/90 %, NV-Höchstfläche, Deckel 65 %, Befristung, Bagatelle, Einzelschutz, Kunststoffverbot, Laubholzanteil) | nach Richtlinie | erfüllt |
| Jahresabschluss: Summen, Kasse, Deckungsbeiträge − Fixkosten = Ergebnis | Identität | erfüllt |

### 2. Plausibilität gegen belegte Vergleichswerte

Prüfbestände: Durchmesser um den Mittelwert (Variationskoeffizient 20 %), Höhen aus der Höhenkurve des Kerns
(Bonität 28 m, G 30 m²/ha), Volumen aus dem Kern.

#### Stammholzanteil gegen Bestandessortentafeln (Sachsen, Stand 1989)

Soll: ±30 Prozentpunkte ab 30 cm, steigend mit dem BHD (Rückgang höchstens 3 Punkte). Ist an den Stützstellen
(Modell / Tafel, % des verwertbaren Holzes; 35 cm ist nicht tabelliert, statt dessen 34 cm):

| BHD | Fichte | Kiefer | Lärche | Buche | Eiche |
|---|---|---|---|---|---|
| 15 | 28 / 11 | 26 / 4 | 26 / 5 | 0 / 0 | 0 / 3 |
| 20 | 64 / 36 | 65 / 23 | 65 / 25 | 0 / 6 | 0 / 16 |
| 25 | 84 / 70 | 83 / 56 | 83 / 54 | 6 / 18 | 1 / 31 |
| 30 | 92 / 87 | 92 / 80 | 92 / 78 | 28 / 34 | 19 / 48 |
| 34 | 94 / 91 | 94 / 87 | 94 / 88 | 46 / 46 | 34 / 59 |
| 40 | 96 / 95 | 97 / 90 | 97 / 94 | 55 / 57 | 49 / 65 |
| 50 | 98 / 96 | 98 / 92 | 98 / 95 | 68 / 69 | 56 / 69 |
| 60 | 99 / 97 | 99 / 93 | 99 / 96 | 66 / 76 | 62 / 72 |

Bewertung: Buche gut (≤ 12 Punkte, bei 60 cm −10 und leicht fallend, weil der Kronenansatz im Sharma-Modell bei
starken Buchen relativ tiefer liegt). Nadelholz ab 30 cm gut (≤ 14 Punkte), darunter deutlich zu viel Stammholz
(bis +42 Punkte bei 20 cm Kiefer): Das Modell schneidet jeden Abschnitt ab Klasse 1b als Stammholz aus, die
Tafeln von 1989 bilden einen Markt ab, in dem schwaches Nadelholz überwiegend Industrieholz war. Eiche zu wenig
Stammholz (−29 Punkte bei 30 cm, −25 bei 34 cm): Mindestklasse 3a und Kronenansatz mit Buchenkoeffizienten sind
für Eiche zu streng. Größte Abweichung ab 30 cm: 29 Punkte (Eiche 30 cm). Gegenüber dem Stand vor dem Verdichten
weichen die Werte um höchstens 2 Punkte ab; die Bewertung ändert sich nicht.

#### Erlös je Fm gegen Mittelerlös Sachsen-Anhalt 2022–2024

Typischer Hiebsmix: Durchforstung und Endnutzung mit gleicher Stammzahl (Fichte 22/38 cm, Kiefer 20/35, Buche 25/50,
Eiche 28/55). Soll: Faktor 0,8–1,4.

| Art | Modell €/Fm | Sachsen-Anhalt €/Fm | Faktor |
|---|---|---|---|
| Fichte | 86,02 (vorher 86,79) | 64,63 | 1,33 |
| Kiefer | 69,89 (69,77) | 55,44 | 1,26 |
| Buche | 79,88 (80,50) | 72,46 | 1,10 |
| Eiche | 130,13 (135,79) | 108,22 | 1,20 |

Die Werte in Klammern galten mit der vollständigen Tabelle (Preise und Güteanteile je Stärkeklasse). Durch das
Verdichten auf drei Stärkegruppen und Güteanteile über alle Stärken sinkt der Erlös leicht, bei Eiche um 4 %,
weil starke Eichenabschnitte jetzt nicht mehr den hohen A/B-Anteil der starken Klassen bekommen.

Bewertung: systematisch zu hoch. Hauptgrund: In den Verkaufsmengen Sachsen-Anhalt ist der Stammholzanteil
niedrig (Fichte 44 %, Kiefer 40 %, Buche 31 %, Eiche 43 %), weil dort Schadholz, Schwachholz und Kronenholz
enthalten sind; das Modell kennt weder Schäden noch Qualitätsmängel. Für Kalamitätsjahre muss der Preisfaktor
von außen kommen.

#### Erntekostenfreier Erlös gegen Thüringer Staatswald 2024

Soll: 1- bis 3,5-fach von 36,46 €/Fm (Erlös 64,14 − Erntekosten 27,68).

| Art | Erlös | Erntekosten | erntekostenfrei | Faktor |
|---|---|---|---|---|
| Fichte | 86,02 | 14,67 | 71,35 | 1,96 |
| Kiefer | 69,89 | 15,41 | 54,48 | 1,49 |
| Buche | 79,88 | 20,17 | 59,72 | 1,64 |
| Eiche | 130,13 | 20,13 | 109,99 | 3,02 |

Bewertung: deutlich zu hoch, die Toleranz ist entsprechend weit und schwach. Zum zu hohen Erlös (s. o.) kommen zu
niedrige Erntekosten: Harvester bei großen Stückmassen 11–12 €/Fm (Preisstand 2011), während der Landesbetrieb
2024 im Mittel 27,68 €/Fm aufwandte (einschließlich Seilkran- und Schadholzeinsatz). Der Thüringer Wert ist ein
Mittel über alle Arten, Verfahren und Schadlagen und daher nur grob vergleichbar.

#### Weitere

| Prüfung | Soll | Ist |
|---|---|---|
| Efm/Vfm (Faustwert 0,8) | 0,7–0,9 | Fichte 0,873, Kiefer 0,835, Buche 0,897, Eiche 0,795 |
| Harvester 0,47 Fm gegen FVA-Matrix 2025 (15 €/Fm, mit Vorrücken 20 €/Fm) | 1- bis 1,5-fach | 21,80 €/Fm (1,45) |
| Berufsgenossenschaft 50 ha (Beispiel 1 094 €) | ±20 % | 1 271 € (+16 %, Folge von `sa-svlfg-ber-ueber-5ha`) |

### 3. Beispieljahr 10-ha-Betrieb

Wuchsgebiet 53, Kasse 5 000 €, Betreuung, FBG, Haftpflicht- und Waldbrandversicherung, PEFC, Wegeunterhalt.
Bestand A 4 ha Fichte, Durchforstung (60 Stämme/ha um 28 cm); Bestand B 4 ha Buche, Zielstärkennutzung
(8 Stämme/ha um 55 cm, Verkauf über die Landesforstanstalt mit 5 % Kostenbeitrag); Bestand C 2 ha Schadfläche,
3 000 Buchen und 2 000 Eichen, Zaun, Kulturpflege, alles mit Förderantrag.

| Posten | € |
|---|---|
| Holz (A 130 Fm zu 82,32 €/Fm, B 120 Fm zu 82,36 €/Fm) | 20 607 |
| Förderung (Pflanzung 2 350, Zaun 3 055, Kultursicherung 1 100) | 6 505 |
| Holzernte (A 17,28 €/Fm, B 20,00 €/Fm) | −4 651 |
| Vermarktung | −494 |
| Kultur (Pflanzen) | −10 050 |
| Schutz (Zaun) | −8 160 |
| Pflege | −1 702 |
| Fixkosten (Grundsteuer, Berufsgenossenschaft, Betreuung, FBG, Versicherung, PEFC, Wege) | −563 |
| Ergebnis | 1 491 (149 €/ha; vor dem Verdichten 1 737) |
| Kasse | 5 000 → 6 491 |

Bewertung: Größenordnung plausibel. Das Ergebnis je ha liegt im Bereich des Reinertrags im Privatwald laut
Testbetriebsnetz 2024 (Reinertrag I 133 €/ha, Reinertrag II 180 €/ha Holzboden; `tbn-reinertrag*-privatwald-2024`), ist aber ein Einzeljahr mit Hieb und
Kulturbegründung und daher kein Vergleichswert. Die Kulturfläche bleibt trotz Förderung deutlich negativ
(Deckungsbeitrag C rund −13 400 €), weil die Pflanzenkosten (sächsische Festbeträge) über der Thüringer
Pflanzpauschale (0,47 €/Stück) liegen und der Zaun je ha teurer ist als die Förderung je lfm.

Vermögensübersicht (Probe): Boden 10 ha × 0,30 €/m² = 30 000 €; Fichte 30 cm, 500 Stämme/ha, rund 370 Vfm/ha:
Abtriebswert rund 22 300 €/ha.

### 4. Was nicht geprüft ist

- Keine Prüfung gegen BDAT-Sortierergebnisse (kein Fortran-Übersetzer verfügbar, BDAT nicht portiert).
- Keine Thüringer Sortimentspreise; die Übertragbarkeit der Preise aus Sachsen-Anhalt ist offen.
- Keine Prüfung der Kultur- und Pflegekosten gegen Thüringer Ist-Kosten (es gibt keine in der Wissensbasis).
- Förderung: nur Regeln und Sätze, keine Prüfung gegen echte Bewilligungsbescheide.
- Seilkran-, Gebirgsharvester- und Pferdekosten sind feste Sätze ohne Stückmassenabhängigkeit.
