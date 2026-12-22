---
titel: Traktionshilfswinde – Harvester und Forwarder am Hang
thema: verfahren
status: belegt
stand: 2026-12-22
geltung: Deutschland, Hangübergangsgelände etwa 30–55 % (Bayern, Baden-Württemberg)
quellen: [lwf-2019-merkblatt-13-steilhang, lwf-2017-merkblatt-38-feinerschliessung, fva-2025-bewertungsmatrix-holzernte, pefc-2020-d-1002-1-standards, bml-2024-standardkosten-waldfonds]
---

# Traktionshilfswinde

## Kurzfassung

Eine Traktionshilfswinde ist eine Seilwinde, die synchron zum Fahrantrieb läuft. Sie ist entweder am Harvester oder Forwarder angebaut (integriert) oder steht auf einem eigenen Trägerfahrzeug (extern). Ihr Seil wird bergauf an einem Ankerbaum befestigt und unterstützt die Maschine beim Fahren am Hang, damit die Räder nicht durchdrehen [lwf-2019-merkblatt-13-steilhang, S. 4]. So können Radmaschinen Rückegassen im Hangübergangsgelände von etwa 30 bis 50–55 % Neigung befahren, wo sie sonst rutschen und den Boden aufreißen würden [lwf-2019-merkblatt-13-steilhang, S. 4; lwf-2017-merkblatt-38-feinerschliessung, S. 2]. Die FVA nennt für eine Starkholzernte mit motormanueller Fällung und windenunterstützten Schleppern im Übergangsgelände 26 €/Fm [fva-2025-bewertungsmatrix-holzernte, Zeile 7].

## Grundlagen

**Ablauf.** Vor dem Befahren wird das Seil oberhalb der Gasse an einem stabilen Ankerbaum (etwa 50 cm BHD) befestigt; die Winde läuft synchron zum Radantrieb. Die Seillänge von 300–500 m begrenzt die bearbeitbare Hanglänge. Der Hang wird in der Regel von oben nach unten bearbeitet, auf Gassen in der Falllinie [lwf-2019-merkblatt-13-steilhang, S. 4].

**Einsatzbereich.** Etwa 30–50 % Neigung (in der Praxis meist bis etwa 50 %), bei geeignetem Boden auch deutlich unter 30 % sinnvoll, um Schlupf und Bodenschäden zu verringern [lwf-2019-merkblatt-13-steilhang, S. 4]. Das Feinerschließungs-Merkblatt nennt 30–55 % [lwf-2017-merkblatt-38-feinerschliessung, S. 2]. Gassen verlaufen in der Falllinie [lwf-2017-merkblatt-38-feinerschliessung, S. 3].

**Boden.** Die Winde vermindert Schlupf und damit Bodenverwundung; bei zu nassem Boden muss trotzdem unterbrochen werden [lwf-2019-merkblatt-13-steilhang, S. 4]. PEFC nennt Traktionshilfswinden und -bänder als Mittel, die Gleisbildung in Hanglagen zu verringern [pefc-2020-d-1002-1-standards, Leitfaden 3 S. 20].

**Arbeitssicherheit.** Die Maschine muss bei einem Seilriss aus eigener Kraft stehen bleiben können; starke Blocküberlagerung (viele Felsblöcke auf der Fläche) kann den Einsatz ausschließen [lwf-2019-merkblatt-13-steilhang, S. 4].

**Dauerwald.** Wie Harvester und Forwarder in der Ebene; Gassen müssen gerade in der Falllinie liegen, was die Flexibilität einschränkt.

## Zahlen

| Größe | Wert | Fundstelle |
|---|---|---|
| Einsatzbereich | 30–50 % (Merkblatt 13) bzw. 30–55 % (Merkblatt 38) | [lwf-2019-merkblatt-13-steilhang, S. 4; lwf-2017-merkblatt-38-feinerschliessung, S. 2] |
| Seillänge | 300–500 m | [lwf-2019-merkblatt-13-steilhang, S. 4] |
| Ankerbaum | etwa 50 cm BHD | ebenda |
| Kosten motormanuelle Starkholzernte mit traktionswindenunterstütztem Forstspezial- und Tragschlepper, bis 50 % (Sauter et al. 2012) | 26 €/Fm; 2,2 Fm/MAS je Person; Investition 587 Tsd. € | [fva-2025-bewertungsmatrix-holzernte, Zeile 7] |
| Hangvollernter mit Hangtragschlepper (Schmitt et al. 2008) | 21 €/Fm; 3,7 Fm/MAS je Person | [fva-2025-bewertungsmatrix-holzernte, Zeile 18] |
| Ergänzung 22.12.2026: Österreich, Förder-Standardkosten Aufarbeitung von Käferbäumen im Seilgelände (Mehrkosten) | 17,50 €/Efm (ab 17.07.2023) | [bml-2024-standardkosten-waldfonds, S. 4 von 12] |

## Streitpunkte

- Begriff (Ergänzung 22.12.2026): Ein „Gebirgsharvester“ in Thüringer Vergaben und in der Untersuchung aus Baden-Württemberg ist eine Seilkrananlage mit Kranprozessor (siehe `seilkran-steilhang.md`), kein Harvester mit Traktionshilfswinde. Die Kosten beider Verfahren dürfen nicht gleichgesetzt werden.
- Die Obergrenze wird in zwei Merkblättern derselben Landesanstalt mit 50 % bzw. 55 % angegeben. Die gelesenen Quellen nennen keine Messdaten zu Bodenschäden mit und ohne Winde.

## Bedeutung für Waldbesitzer

Am Mittelgebirgshang (wie in Teilen des Thüringer Waldes) erweitert die Winde den Einsatz von Harvester und Forwarder und kann teure Seilkranbringung oder Rückewegebau ersetzen. Nicht jeder Unternehmer hat die Technik; Vertrag und Ankerpunkte sollten vorher geklärt werden.

## Bedeutung für die Simulation

- Option für Hangneigung 30–50 %: Kosten etwa wie Harvesterverfahren plus Zuschlag (Kennzahlen `ve-thw-*`); bei Nässe nicht einsetzbar.
- Ergänzung 22.12.2026, Rechenvorschlag: Harvester mit Traktionshilfswinde = Harvesterverfahren in der Ebene plus Hangzuschlag +10 €/Fm (Spanne +6 bis +14; aus `holzerntekosten-heute.md`, Hangvollernter gegen Mittelblock); als Gegenprobe Starkholz mit Windenunterstützung 26 €/Fm (Kostenstand 2012, fortgeschrieben rund 34 €/Fm). Güte niedrig: Eine deutsche Studie mit Zuschlag je Fm für Windenunterstützung wurde weiterhin nicht gefunden. Eine österreichische Zeitstudie zum Forwarder mit Winde ist als Wunschwerk vermerkt.

## Offene Fragen

- Eigene Kostenstudien zur Traktionshilfswinde (Zuschlag gegenüber Ebene) wurden nicht gefunden (erneut gesucht am 22.12.2026; frei zugänglich nur Förder-Mehrkostensätze aus Österreich).
- Bodenwirkung mit und ohne Winde nicht quantifiziert.
