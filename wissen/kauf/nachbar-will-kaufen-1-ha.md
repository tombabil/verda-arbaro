---
titel: Der Nachbar will kaufen – Preis, Kosten und Hürden bei 1 ha Wald in Thüringen
thema: kauf
status: belegt
stand: 2026-12-23
geltung: Thüringen
quellen: [gutachterausschuss-th-2026-umsatz-preisuebersichten, gnotkg-2026, grestg-2026, thueringen-2023-gvbl-grest-steuersatz, grdstvg-2026, dnoti-2019-freigrenzen, thuerwaldg-2026-amtlich, dnoti-2026-vorkaufsrechte, tlt-2019-drs-6-7613-grundeigentum, bgb-2026, svlfg-2026-beitrag-lbg-2025]
---

# Der Nachbar will kaufen

Zusammenführung der Einträge `waldpreise.md`, `nebenkosten.md`, `vorkaufsrechte.md` und `grundstueckverkehr-genehmigung.md` für einen Hektar. Keine Rechtsberatung.

## Kurzfassung

Ein Hektar Wald brachte in Thüringen 2025 im Median **5.500 €**; 90 % der ausgewerteten Verkäufe lagen zwischen 2.200 und 14.200 €/ha [gutachterausschuss-th-2026-umsatz-preisuebersichten, Blatt 4.3.5 T4-18]. Dazu kommen für den Käufer rund 470 € Steuer und Gebühren (eigene Rechnung). Ein Vorkaufsrecht hat der Nachbar **nicht** [dnoti-2026-vorkaufsrechte, S. 3]. Ab 0,25 ha braucht der Verkauf eine Genehmigung [dnoti-2019-freigrenzen, S. 2].

## Grundlagen

1. **Preis:** Der Median umfasst Boden und Bestand, sagt aber nichts über Baumart und Alter. Ein hiebsreifer Bestand kann mehr wert sein, eine Kahlfläche weniger. Kreiswerte stehen in `waldpreise.md`.
2. **Form:** Nur ein notarieller Vertrag bindet; Handschlag oder Vorvertrag auf Papier reichen nicht [bgb-2026, § 311b Abs. 1].
3. **Genehmigung:** 1 ha liegt über der Freigrenze, der Verkauf muss also nach dem Grundstückverkehrsgesetz genehmigt werden [grdstvg-2026, § 2; dnoti-2019-freigrenzen, S. 2].
4. **Vorkaufsrechte:** Gemeinde und Land können aus Gründen des Allgemeinwohls eintreten [thuerwaldg-2026-amtlich, § 17]. Das Vorkaufsrecht angrenzender Waldbesitzer ist seit 1.7.2008 weg [dnoti-2026-vorkaufsrechte, S. 3]. Der Thüringer Verfassungsgerichtshof hielt es 2010 für unvereinbar mit der Eigentumsgarantie, so die Landesregierung [tlt-2019-drs-6-7613-grundeigentum, S. 33].
5. **Miterben:** Gehört der Wald mehreren Erben, müssen alle zustimmen, siehe `../alltag/wald-erben-ablauf.md`.

## Zahlen

**Rechenbeispiel (eigene Rechnung, Status schaetzung): Kaufpreis 5.500 €**

| Posten | Betrag | Grundlage |
|---|---|---|
| Grunderwerbsteuer 5 % | 275,00 € | [thueringen-2023-gvbl-grest-steuersatz, S. 271]; Preis liegt über der Freigrenze von 2.500 € [grestg-2026, § 3 Nr. 1] |
| Beurkundung, Vollzug, Eintragung | 196,50 € | 120 + 25,50 + 51 €, Rechenweg wie in `nebenkosten.md` [gnotkg-2026] |
| Summe | 471,50 € | 8,6 % des Preises; ohne Umsatzsteuer und Auslagen des Notars und ohne Genehmigungsgebühr |

**Behalten oder verkaufen?** Ohne Holzverkauf kostet 1 ha im Jahr rund 127 € Berufsgenossenschaft [svlfg-2026-beitrag-lbg-2025] und 2–6 € Grundsteuer. Dem stehen höchstens etwa 4–25 € Jagdpachtanteil gegenüber. Es bleibt ein Minus von rund 105–130 € im Jahr. Der Median-Kaufpreis entspricht damit etwa 40 bis 50 solchen Jahren (eigene Rechnung, ohne Zinsen, Holz und Wertänderung).

## Streitpunkte

Keine zwischen den Quellen. Der Medianpreis gilt für den Markt, nicht für ein einzelnes Angebot.

## Bedeutung für Waldbesitzer

Der Nachbar spart Wege und Grenzlänge; für ihn kann die Fläche mehr wert sein als für Fremde. Ein belegter Aufschlag dafür wurde nicht gefunden. Vor einer Antwort lohnt ein Blick auf Baumart, Alter und Zufahrt.

## Bedeutung für die Simulation

- **Angebot des Nachbarn:** Spanne 2.200–14.200 € für 1 ha, Mitte 5.500 €. Ein Eröffnungsangebot unter dem Median ist eine Spielannahme.
- **Ablauf:** Angebot, Notar, Genehmigung und Vorkaufsprüfung (etwa ein bis drei Monate, siehe `grundstueckverkehr-genehmigung.md`), Zahlung.
- **Annehmen beendet die Geschichte**, ablehnen führt in die ersten drei Jahre mit rund 105–130 € Kosten je Jahr.
- Kennzahlen: `../zahlen/prolog-erbe.json` (`pe-kauf-*`, `pe-saldo-*`).

## Offene Fragen

- Aufschlag oder Abschlag beim Verkauf an Angrenzer.
- Bestandeswert je Baumart und Alter für Kleinflächen in Thüringen.
