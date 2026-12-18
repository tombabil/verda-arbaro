---
titel: Waldzustandserhebung – Kronenzustand in Deutschland und Thüringen
thema: klima-schaeden
status: umstritten
stand: 2026-12-18
geltung: Deutschland und Thüringen
quellen: [bmleh-2026-wze-2025, bmel-2025-wze-2024, thueringenforst-2020-geschaeftsbericht-2019, thueringenforst-2024-waldschutzinfo-eichenprachtkaefer]
---

# Waldzustandserhebung

## Kurzfassung

Die **Waldzustandserhebung (WZE)** schätzt jedes Jahr im Sommer an Stichprobenbäumen, wie licht die Krone ist. Diese **Kronenverlichtung**, also der Nadel- oder Blattverlust gegenüber einem voll belaubten Baum, gilt als Weiser für die Vitalität. 2025 hatten in Deutschland 35 % der Bäume eine deutliche Kronenverlichtung. Vor der Dürre 2018 waren es 23 % (2017) [bmleh-2026-wze-2025, S. 56–57]. Thüringen liegt über dem Bundesschnitt: 41 % im Jahr 2025, nach 48 % im Jahr 2024 [bmleh-2026-wze-2025, S. 71, Tab. 10; bmel-2025-wze-2024, Ländertabelle]. Die Eiche ist die am stärksten verlichtete Hauptbaumart.

## Grundlagen

- **Schadstufen:** 0 = 0–10 % Verlichtung, 1 = 11–25 % („Warnstufe“), 2 = 26–60 %, 3 = 61–99 %, 4 = abgestorben. Als „deutliche Kronenverlichtung“ gelten die Stufen 2–4 [bmleh-2026-wze-2025, S. 8, Tab. 1].
- **Stichprobe Bund 2025:** 8 × 8-km-Netz (bis 2024 16 × 16 km), 1.889 Punkte, 46.531 Bäume, 38 Baumarten. Ein knappes Drittel der Bäume ist jünger als 60 Jahre [bmleh-2026-wze-2025, S. 9].
- Die Länder erheben auf eigenen, teils dichteren Netzen; Thüringen auf 4 × 4 km [bmleh-2026-wze-2025, S. 71, Tab. 10].

## Zahlen

### Deutschland, alle Baumarten, Anteil deutlicher Verlichtung

| 1984 | 2017 | 2018 | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 |
|---|---|---|---|---|---|---|---|---|---|
| 23 % | 23 % | 29 % | 36 % | 37 % | 35 % | 35 % | 36 % | 36 % | 35 % |

Quelle: [bmleh-2026-wze-2025, S. 56–57, Anhangtabelle]. 2025: Warnstufe 44 %, ohne Verlichtung 21 %; Bäume unter 60 Jahren 17 %, über 60 Jahren 44 % deutlich verlichtet. Mittlere Verlichtung 25,2 % [bmleh-2026-wze-2025, S. 6, S. 56–57].

### Nach Baumarten 2025 (Deutschland, deutliche Verlichtung)

- Fichte 38 % (2024: 39 %), Kiefer 31 % (24 %), Buche 38 % (46 %), Eiche 51 % (51 %) [bmleh-2026-wze-2025, S. 7].
- Absterberate aller Baumarten 0,3 % (2024: 0,86 %), Fichte 0,64 % [bmleh-2026-wze-2025, S. 46].

### Thüringen (Anteil Schadstufen 2–4)

| Baumart | 2024 | 2025 |
|---|---|---|
| alle | 48 % | 41 % |
| Fichte | 41 % | 28 % |
| Kiefer | 48 % | 49 % |
| Buche | 58 % | 45 % |
| Eiche | 79 % | 68 % |

Quellen: [bmel-2025-wze-2024, Ländertabelle; bmleh-2026-wze-2025, S. 71, Tab. 10].

- 2019 galten in Thüringen nur 15 % der Bäume als gesund, 53 % als stark beeinträchtigt oder geschädigt [thueringenforst-2020-geschaeftsbericht-2019, Vorwort].
- Eiche Thüringen 2023: zwei Drittel mit deutlichem Vitalitätsverlust, nur 9 % gesund. Auf 46 % der Eichenfläche wurden Trockenschäden festgestellt (nach dem Waldzustandsbericht 2023, zitiert in [thueringenforst-2024-waldschutzinfo-eichenprachtkaefer, PDF-S. 2]).

## Streitpunkte

- **Deutschland 2025: 33 % oder 35 %?** Die Ländertabelle des Bundesberichts nennt 33 % (−2 Punkte), die Anhangtabelle 35 % [bmleh-2026-wze-2025, S. 71 und S. 56–57]. Vermutlich liegt der Unterschied an den Netzen (Länder- gegenüber Bundesnetz). Erklärt wird er im Bericht nicht.
- **Thüringen 2024: 48 % oder 36,6 %?** Ein Suchmaschinen-Auszug nannte für den Thüringer Landesbericht 36,6 %. Die Quelle selbst war nicht abrufbar (Zugangssperre). Gesichert ist hier nur der Bundesbericht mit 48 % [bmel-2025-wze-2024, Ländertabelle].
- **Sinkende Fichtenwerte sind keine Erholung.** Abgestorbene Altfichten der Stichprobe werden durch jüngere Bäume ersetzt. Das senkt Verlichtung und Absterberate rechnerisch [bmleh-2026-wze-2025, S. 7].
- Der Wechsel auf das dichtere 8 × 8-km-Netz 2025 schränkt den Vergleich mit den Vorjahren ein [bmleh-2026-wze-2025, S. 9].

## Bedeutung für Waldbesitzer

Die WZE zeigt den Trend, nicht den Zustand des eigenen Bestands. Für Eiche und Buche ist sie ein Frühwarnsignal: In Jahren mit hoher Verlichtung steigt das Risiko für Folgeschädlinge wie den Eichenprachtkäfer [thueringenforst-2024-waldschutzinfo-eichenprachtkaefer, PDF-S. 4].

## Bedeutung für die Simulation

- Ein Vitalitätswert je Baumart kann an den WZE-Anteilen geeicht werden (Kennungen `wze-*` in `wissen/zahlen/klima-schaeden.json`).
- Ältere Bäume sind deutlich stärker betroffen als jüngere (44 % gegenüber 17 % im Jahr 2025). Der Vitalitätswert sollte deshalb vom Alter abhängen.
- Absterberaten (0,3–0,86 % pro Jahr bundesweit) eignen sich als Grundmortalität in Stressjahren.

## Offene Fragen

- Der Waldzustandsbericht Thüringen 2024/2025 des TMIL konnte nicht gelesen werden (CAPTCHA-Sperre).
- Seitenzahlen des Bundesberichts 2024 wurden nicht notiert.
