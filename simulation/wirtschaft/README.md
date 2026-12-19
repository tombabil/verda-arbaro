# Wirtschaftsmodul

Rechnet aus den Bäumen, die der Simulationskern entnimmt, Sortimente, Erlöse und Erntekosten; dazu Kultur-,
Pflege-, Wege- und Fixkosten, Förderung nach Regeln, einen Jahresabschluss je Betrieb und eine
Vermögensübersicht. Ohne Abhängigkeiten, ES-Module für Node (ab 22) und Browser, kein Zufall, keine Uhrzeit.

```js
import { standardZahlen, hiebAuswerten, jahresabschluss } from './simulation/wirtschaft/index.js';
const zahlen = standardZahlen();
const hieb = hiebAuswerten(zahlen, { bestand: 'A', flaeche: bestand.flaeche, entnommen }); // entnommen: Rückgabe eines Kern-Eingriffs
```

Prüfungen: `node --test simulation/wirtschaft/test/` (Ergebnisse und Bewertung in `PRUEFBERICHT.md`).

## Aufbau

| Datei | Inhalt |
|---|---|
| `zahlen.js` | Zahlenzugriff über Kennungen: Parametersatz → Kennzahl → Spielannahme; Fehler bei fehlender Zahl; Protokoll der Herkunft |
| `daten.js` | lädt Parametersatz Thüringen, die benötigten Kennzahlendateien und `annahmen.json` |
| `annahmen.json` | alle Spielannahmen (`sa-…`) mit Begründung |
| `schaftform.js` | Schaftkurve je Baum, an das Kernvolumen angepasst |
| `sortierung.js` | Aushaltung nach RVR: Stammholz (Güte, Stärkeklasse), Industrie-, Energieholz, Ernteverlust |
| `erloese.js` | Preise je Sortiment, Erlös, Preisfaktor als Schnittstelle |
| `kosten.js` | Erntekosten nach Verfahren, Kultur/Schutz/Pflege/Wege, jährliche Fixkosten, Steuerhinweis |
| `foerderung.js` | Förderregeln Thüringen, KWM, Waldumwelt; Antragspflicht, Bedingungen, Fristen, Bagatellgrenze |
| `betrieb.js` | Hiebsauswertung, Jahresabschluss, Deckungsbeitrag je Bestand, Kasse, Vermögensübersicht |
| `FEHLENDE-PARAMETER.md` | genutzte Kennzahlen außerhalb des Parametersatzes und unbelegte Größen |
| `LIZENZEN-DRITTER.md` | Fremdcode (keiner) und Lizenzlage der übernommenen Tabellen |

## Kopplung an den Kern

Das Modul liest nur Felder, die der Kern liefert, und importiert ihn nicht (die Prüfungen laden ihn dynamisch).

| Feld | Bedeutung | genutzt für |
|---|---|---|
| `art` | Artengruppe des Kerns (fichte, tanne, douglasie, kiefer, laerche, buche, eiche, alh, aln) | Preis-, Rinden-, Sortentafelgruppe (`sa-artzuordnung`) |
| `bhd` | cm mit Rinde | Schaftform, Verfahrensgrenzen, Kronenansatz |
| `hoehe` | m | Schaftform, Kronenansatz |
| `volumen` | m³ Derbholz mit Rinde je Stamm (Kern: `volumen(art, bhd, hoehe)`, an entnommenen Bäumen gesetzt) | Schaftform, Volumenerhaltung |
| `n` | Stämme je ha, die der Datensatz vertritt | Stückzahl = `n · bestand.flaeche` |
| `bestand.flaeche` | ha | Stückzahl, Kosten je ha |

Optional: Bestandeskontext für das Kronenansatzmodell (`kontext: { bal, hdom, anteil }`), Gelände
(`gelaende: { hangneigung }` in Prozent). Für die Vermögensübersicht lebender Bäume ohne `volumen` wird die
Volumenfunktion des Kerns übergeben (`vermoegen(zahlen, betrieb, { volumen })`).

## Formeln

**Schaftform.** d(h) = BHD · ((H − h)/(H − 1,3))^p. Der Exponent p (0,05–3) wird je Baum per Bisektion so
bestimmt, dass das Volumen vom Boden bis zum Durchmesser 7 cm mit Rinde gleich dem Kernvolumen ist; geschlossene
Form V(h₁, h₂) = π/4 · (BHD/100)² · (H − 1,3) · (u₁^(2p+1) − u₂^(2p+1))/(2p+1) mit u = (H − h)/(H − 1,3).
Liegt das Kernvolumen außerhalb der Kurvenschar, werden alle Teilvolumen gleich skaliert. Das ist eine eigene
Näherung, kein BDAT (siehe `LIZENZEN-DRITTER.md`).

**Sortierung** (je Baum, `sortiereBaum`):

1. Stock bis zur Stockhöhe (`sa-stockhoehe`) ist Verlust.
2. Stammholz in Abschnitten (`sa-abschnittslaenge`, mindestens `sa-mindestlaenge-stammholz`), solange die
   Stärkeklasse des Mittendurchmessers ohne Rinde (Grenzen `rvr-staerkeklasse-*`) mindestens die schwächste
   Stammholzklasse der Art erreicht (`sa-stammholz-mindestklasse`, aus den Verkaufsmengen Sachsen-Anhalt je
   Klasse abgelesen: Fichte, Tanne, Kiefer, Lärche, Douglasie 1b, Buche, Eiche, ALH 3a, ALN 1a). Laubholz endet am Kronenansatz nach Sharma u. a. 2017 (`ebm-sharma-kronenansatz-buche`,
   `sa-laub-stammholz-bis-kronenansatz`).
3. Durchmesser ohne Rinde = mit Rinde minus doppelte Rindenstärke nach AVZB je Stärkeklasse
   (`wm-avzb-rindenabzug`); Volumen ohne Rinde numerisch (Simpson).
4. Güte A–D je Abschnitt nach den Mengenanteilen der Güten am Stammholz der Art, gleich für alle Stärkeklassen
   (`wm-holzverkauf-st-*`, `sa-gueteanteile-verkaufsmengen`).
5. Rest bis 7 cm: Industrie- und Energieholz im Verhältnis ihrer Mengenanteile (`sa-energieholzanteil-verkaufsmengen`).
6. Übermaß: Stammholz 1 % (`wm-avzb-laengenuebermass`), Industrie-/Energieholz 4 % (`avzb-raumuebermass`).

Volumenerhaltung: Stock + Rinde + Übermaß + Stammholz + Industrieholz + Energieholz = Derbholzvolumen des Kerns
(geprüft auf 10⁻⁹). „X-Holz“ im Sinne der Sortentafeln ist der nicht verwertbare Anteil; im Modell sind das
Stock, Rinde und Übermaß, denn eine Gütebeurteilung für faules oder zerbrochenes Holz gibt es nicht.

**Erlös.** Σ Volumen (Fm ohne Rinde, nach Abzug des Übermaßes) × Preis × Preisfaktor. Preis: zuerst
`holzpreis-st-<art>-<güte>-<klasse>-2022-2024` bzw. `…-is-…`, `…-energieholz-…`, wenn im Parametersatz gewählt,
sonst die verdichtete Auswertung `wm-holzverkauf-st-<art>` (Mittel 2022–2024, Preisjahr 2024): Preis je Güte und
Stärkegruppe 1a–2a, 2b–3b, 4–6 (Klasse 7 und stärker zählt zu 4–6); ohne Verkauf einer Güte in der Gruppe gilt
der Preis der nächstliegenden Gruppe. Industrieholz = Mittel aus lang und kurz, Energieholz = Preis HSR/BR. `preisFaktor` (Zahl oder Funktion des Postens) ist die Schnittstelle für
Marktschwankung, Kalamitätsabschlag und Preisindex; das Modul ändert Preise nie selbst.
`kalibrierfaktorThueringen` liefert nur zur Auskunft das Verhältnis zum Thüringer Mittelerlös 2024.

**Erntekosten** je Fm verkauften Holzes (frei Waldstraße, einschließlich Rücken), Verfahren je Hieb oder nach
`sa-verfahrenswahl`:

| Verfahren | Satz | Kennung |
|---|---|---|
| harvester | Kosten(Stückvolumen) × 1,2, log-log zwischen 0,13 und 1,2 Fm, außerhalb Randwert mit Warnung | `wm-hf-gesamtkosten-sv-*`, `ve-hf-unternehmerzuschlag` (Bayern 2011) |
| motormanuell | 21 €/Fm Nadel, 20 €/Fm Laub, unter BHD 20 cm 55 €/Fm | `erntekosten-fva-motormanuell-*`, `sa-motormanuell-schwachholz-bhd` |
| seilkran | 45,87 €/Efm | `pk-erntekosten-th-seilkran-gebirgsharvester-2023-mittel` (Thüringen 2023) |
| gebirgsharvester | Mitte von 20,95–30,12 €/Efm | `pk-erntekosten-th-gebirgsharvester-2025` |
| pferd | 36 €/Efm Gesamtverfahren | `th-pferd-gesamtverfahren-runkel` |

Grenzen mit Warnung: Radmaschinen über `ve-hang-grenze-radmaschinen`, Pferd über `ve-pferd-grenze-bhd`.
`kostenFaktor` ist die Schnittstelle für Preisanpassung. Kostenbeitrag Holzverkauf: Satz von außen
(`provisionProzent`), geprüft gegen `alltag-holzverkauf-provision`.

**Kultur, Schutz, Pflege, Wege** (`massnahmenkosten`):

| Maßnahme | Rechnung | Kennungen |
|---|---|---|
| pflanzung | Stück × Festbetrag je Pflanze (Lieferung und Pflanzung) | `pk-foerderung-sn-pflanze-*`, `sa-pflanzkosten-ersatz-sachsen` |
| saat | kg × Saatgutpreis + ha × Pauschale | `pk-saatgut-th-*`, `foerderung-th-saat`, `sa-pauschale-als-kosten` |
| bodenvorbereitung | ha × Pauschale | `foerderung-th-bodenvorbereitung`, `sa-pauschale-als-kosten` |
| zaun | ha × 4 080 €; Länge für die Förderung 4·√Fläche | `jagd-schutz-stuetzenzaun-je-ha`, `sa-zaun-quadratische-flaeche` |
| einzelschutz | Stück × 2,77 € | `jagd-schutz-wuchshuelle-ohne-abbau` |
| kulturpflege | ha × Mitte 762–940 € | `pk-kulturpflege-th-unternehmer-2025` |
| jungbestandspflege | ha × 27 h × 16 €/h | `ve-jp-zeitbedarf`, `kpw-by-eigenlohn-satz`, `sa-lohnsatz-eigenlohn` |
| wegeunterhalt | lfm × Mitte 0,5–1,0 € | `ve-weg-pflege-regelmaessig`; Länge sonst `ve-weg-dichte-privatwald-sachsen` (`sa-wegedichte-ersatz`) |
| wegeinstandsetzung / wegeneubau | lfm × 13 € / m × 30 € | `th-wege-instandsetzung-2021`, `th-wegeneubau-staatswald-2013` |

**Fixkosten** (`fixkosten`, jährlich):

- Grundsteuer A = ha × Bewertungsfaktor des Wuchsgebiets × 18,6 × 0,55 ‰ × Hebesatz
  (`rn-kosten-grundsteuer-bewertungsfaktor-wg*`, `rn-kosten-grundsteuer-kapitalisierungsfaktor`,
  `kauf-grundsteuer-a-messzahl`, `rn-kosten-grundsteuer-a-hebesatz-th-2025` bzw. `…-gemeinden-unter-1000`).
- Berufsgenossenschaft = Grundbeitrag + ha × BER/ha × Wert je BER × (1 − Bundesmittelquote), mindestens
  min(Beitrag ohne Bundesmittel, Untergrenze); bis 0,25 ha befreit (`alltag-svlfg-*`, `sa-svlfg-ber-ueber-5ha`).
- Betreuung durch die Landesforstanstalt nach Größenstaffel, für FBG-Mitglieder 30 % Nachlass
  (`alltag-befoersterung-*`).
- FBG-Beitrag 1,50 €/ha, mindestens 10 € (`rn-kosten-fbg-beitrag-vogtland*`, `sa-fbg-beitrag-ersatz`);
  Waldbesitzerverband 30 € + 1,50 €/ha über 10 ha (`rn-kosten-wbv-th-*`).
- Versicherung Haftpflicht 0,89 €/ha, Waldbrand 0,75 €/ha, Sturm 5,77 €/ha + 25 € (`rn-kosten-haftpflicht-…`,
  `rn-kosten-waldbrand-…`, `rn-kosten-vsdw-*`); Zertifizierung PEFC 10 € + 0,18 €/ha oder FSC 1 €/ha.
- Wegeunterhalt (wie oben), wenn `wegeunterhalt: true`.

Steuern werden nicht gerechnet; `steuerhinweis()` liefert einen Hinweistext für die Oberfläche.

**Förderung** (`foerderbetrag`, `antrag`). Jede Regel in `REGELN` nennt Satzart (je Stück, ha, lfm, Fm, ha und
Jahr, Anteil der Ausgaben), Kennung, Antragsstelle, Frist (Zweckbindung, Abnahmezeitraum, Verpflichtungsdauer)
und Bedingungen. Ohne `antragVorBeginn: true` (Antrag vor Beginn des Vorhabens, Richtlinie VII.2) ist der Betrag 0 (der mögliche Betrag steht in `moeglich`),
Rechtsanspruch immer `false`. Geprüft werden: Laubholz mindestens 40 %, keine Art über 75 % bei mehr als 1 ha,
kein Kahlschlag ohne Schadereignis, keine Nachbesserung nach Wildverbiss, kein Einzelschutz aus Kunststoff,
Kultursicherung nur in den ersten 5 Jahren, Naturverjüngung höchstens 25 ha je Jahr, bodenschonendes Rücken
nur bis 2026 und höchstens 65 % der Ausgaben, Bagatellgrenzen je Maßnahmenbereich (A 700 €, E 500 €, sonst
1 000 €). Sätze: `foerderung-th-*`, `ve-foerderung-th-*`, `wm-frl-th-*`, `kwm-*`, `bvei-wum-th-*`.

**Jahresabschluss** (`jahresabschluss`). Alle Vorgänge werden Buchungen (Einnahme/Ausgabe, Gruppe, Bestand,
Kennungen). Einnahmen: Holz, Förderung, sonstige. Ausgaben: Holzernte, Vermarktung, Kultur, Schutz, Pflege,
Wege, Fixkosten, sonstige. Deckungsbeitrag je Bestand = Einnahmen − Ausgaben des Bestands ohne Fixkosten;
Ergebnis = Σ Deckungsbeiträge − Fixkosten (sofern alle übrigen Buchungen einem Bestand zugeordnet sind); Kasse
Ende = Anfang + Einnahmen − Ausgaben. Mitgeliefert: Hinweise (abgelehnte Förderung, Verfahrenswarnungen),
Steuerhinweis, Herkunft jeder verwendeten Zahl.

**Vermögen** (`vermoegen`). Boden = Fläche × Bodenrichtwert (`brw-forst-th-2026-median`, 0,30 €/m²).
Holzvorrat je Bestand = Abtriebswert: Erlös minus Erntekosten bei Ernte aller lebenden Bäume mit dem
Standardverfahren, nicht negativ (`sa-abtriebswert-vereinfacht`).

## Herkunft der Zahlen

Jede Zahl hat eine Kennung; Wert, Quelle und Fundstelle stehen im Parametersatz bzw. in `wissen/zahlen/`.
Eigene neue Kennzahlen des Moduls liegen in `wissen/zahlen/wirtschaftsmodul.json` (Präfix `wm-`):

| Kennungen | Inhalt | Quelle |
|---|---|---|
| `wm-holzverkauf-st-*` (12 Arten) | eigene Auswertung: Preise je Güte und Stärkegruppe, Industrie- und Energieholzpreis, Mengenanteile in Prozent (Güten, Sortimentsgruppen), Durchschnittspreis; Mittel 2022–2024, ohne Mengen | Holzpreisstatistik Sachsen-Anhalt 2025 |
| `wm-avzb-rindenabzug`, `wm-avzb-laengenuebermass` | Rindenabzüge je Baumartengruppe und Stärkeklasse, Längenübermaß | Verkaufsbedingungen ThüringenForst |
| `wm-sortentafel-{fichte, kiefer, laerche, buche, eiche}` | Auszug aus den Bestandessortentafeln an 8 Stützstellen, vier Sammelgrößen (nur Prüfung) | Waldwertermittlungsrichtlinie Sachsen 2000, Anlage 1 |
| `wm-efm-vfm-verhaeltnis` | Faustwert Erntefestmeter/Vorratsfestmeter 0,8 (nur Prüfung) | Glossar BWI 2 |
| `wm-hf-gesamtkosten-sv-*` | Harvester- und Forwarderkosten nach Stückvolumen | LWF Bayern 2012, Tab. 1 |
| `wm-frl-th-*` | Fristen, Höchstflächen, Bagatellgrenzen, Sondersätze | Thüringer Förderrichtlinie vom 29.07.2025 |

Welche genutzten Kennzahlen noch nicht im Parametersatz stehen, listet `FEHLENDE-PARAMETER.md`.

## Spielannahmen

Alle in `annahmen.json`, jede mit Begründung: Spannenmitte, Stockhöhe, Abschnittslänge, Mindestlänge,
Stammholz-Mindestklasse je Art, Laub-Stammholz bis Kronenansatz, Kronenansatz-Standardkontext, Güteanteile und
Energieholzanteil aus Verkaufsmengen, Artenzuordnung, Verfahrenswahl, Schwachholzgrenze motormanuell, Stückmasse
in Vfm, Harvester-Preisstand 2011, Pflanzkosten aus sächsischen Festbeträgen, Förderpauschale als Kosten, Zaun auf
quadratischer Fläche, Eigenlohn als Lohnsatz, Ersatz-Wegedichte, SVLFG über 5 ha, FBG-Beitrag Vogtland,
vereinfachter Abtriebswert.

## Grenzen

- Kein Gütemodell: Güteanteile sind Marktanteile eines Landesbetriebs, nicht Eigenschaften des Baums. Kalamitäts-
  und Schadholz gibt es nur über den Preisfaktor von außen. Deshalb liegen die Erlöse je Fm über den Mittelwerten
  der Statistik (siehe Prüfbericht).
- Nadelholz unter etwa 25 cm BHD liefert deutlich mehr Stammholz als die Sortentafeln von 1989; Eiche weniger.
- Preise aus Sachsen-Anhalt, nicht Thüringen; Harvesterkosten Preisstand 2011; Pflanzkosten aus sächsischen
  Förderbeträgen.
- Erntekosten hängen nur beim Harvester von der Stückmasse ab; Rückeentfernung, Sortimentszahl und
  Bestandesdichte gehen nicht ein.
- Förderung: höchstmöglicher Betrag; Antragsfristen (Anlage 2 der Richtlinie), Bewilligung, Budget, Auszahlungszeitpunkt und Rückforderung bei
  Bindungsverstoß sind Sache des Spiels. KWM und Waldumwelt sind nur mit Satz und Laufzeit abgebildet.
- Vermögen ohne Alterswertfaktoren; junge Bestände sind deutlich unterbewertet.
- Steuern nur als Hinweistext.
