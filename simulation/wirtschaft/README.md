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
(`gelaende: { hangneigung, rueckeentfernung }` in Prozent bzw. m).

Optionale Baummerkmale (Stand 2): `ursache` und `schadform` (Schadholz aus dem Ereignismodul: borkenkaefer, duerre,
sturm, schneebruch, waldbrand, eschentriebsterben), `kaeferstadium` (frisch, fortgeschritten, trocken), `rotfaul`
(true). `geschaelt` wird gelesen, ändert aber nichts: Den Wertverlust geschälter Bäume setzt das Betriebsmodul als
Preisfaktor an.

Zusätzliche Felder von `hiebAuswerten` (Stand 2, alle optional; Rückgabe unverändert, Erlöszeilen zusätzlich mit
`marktfaktor`): `marktzustand` (`{ jahr }`, `{ stufe: 'normal' | 'kalamitaet' }` oder eine Zahl; wirkt zusätzlich
zum `preisFaktor`), `schadursache`/`kaeferstadium` für Bäume ohne eigenes Merkmal, `rotfaeuleAnteil` (Anteil
rotfauler Nadelbäume), `einzelbaum: true` (jeden Baum einzeln sortieren statt über Stellvertreter),
`buendelung: { bhdKlasse, hoehenKlasse }`. Für die Vermögensübersicht lebender Bäume ohne `volumen` wird die
Volumenfunktion des Kerns übergeben (`vermoegen(zahlen, betrieb, { volumen })`).

## Formeln

**Schaftform.** d(h) = BHD · ((H − h)/(H − 1,3))^p. Der Exponent p (0,05–3) wird je Baum per Bisektion so
bestimmt, dass das Volumen vom Boden bis zum Durchmesser 7 cm mit Rinde gleich dem Kernvolumen ist; geschlossene
Form V(h₁, h₂) = π/4 · (BHD/100)² · (H − 1,3) · (u₁^(2p+1) − u₂^(2p+1))/(2p+1) mit u = (H − h)/(H − 1,3).
Liegt das Kernvolumen außerhalb der Kurvenschar, werden alle Teilvolumen gleich skaliert. Das ist eine eigene
Näherung, kein BDAT (siehe `LIZENZEN-DRITTER.md`).

**Sortierung** (je Baum, `sortiereBaum`):

1. Stock bis zur Stockhöhe (`sa-stockhoehe`) ist Verlust.
2. Stammholz in Abschnitten (`sa-abschnittslaenge`; reicht sie nicht, in ganzen Metern gekürzt bis
   `sa-mindestlaenge-stammholz`), solange der Durchmesser ohne Rinde am oberen Ende den Mindestzopf erreicht
   (`sa-mindestzopf-stammholz`, nur Nadelholz: Fichte, Douglasie, Lärche 16 cm, Kiefer 15 cm) und die
   Stärkeklasse des Mittendurchmessers ohne Rinde (Grenzen `rvr-staerkeklasse-*`) mindestens die schwächste
   Stammholzklasse der Art erreicht (`sa-stammholz-mindestklasse`, aus den Verkaufsmengen Sachsen-Anhalt je
   Klasse abgelesen: Fichte, Tanne, Kiefer, Lärche, Douglasie 1b, Buche, Eiche, ALH 3a, ALN 1a). Laubholz endet am Kronenansatz nach Sharma u. a. 2017 (`ebm-sharma-kronenansatz-buche`,
   `sa-laub-stammholz-bis-kronenansatz`).
3. Durchmesser ohne Rinde = mit Rinde minus doppelte Rindenstärke nach AVZB je Stärkeklasse
   (`wm-avzb-rindenabzug`); Volumen ohne Rinde numerisch (Simpson).
   Stammholzausbeute (Stand 4, Stand 5 neu eingestellt; `sa-stammholzausbeute`, Feld `ausbeute_prozent`): Von jedem
   maßgerechten Abschnitt wird nur dieser Anteil Stammholz (Fichte-Gruppe 85,1 %, Kiefer/Lärche 91,1 %, Buche/ALH/ALN
   62,6 %, Eiche 100 %), der Rest Raumholz (Schritt 5). Die Anteile sind so eingestellt, dass das Modul auf der
   verdichteten Durchmesserverteilung der in der BWI 2012–2022 genutzten Thüringer Probebäume den Stammholzanteil der
   Thüringer Einschlagsstatistik 2013–2022 trifft (`wm-bwi-th-nutzung-bhd-verteilung`, `wm-th-stammholzanteil-*-2013-2022`;
   Eiche erreicht auch mit 100 % nur 33,75 statt 34,1 %). Die Kennzahlen `wm-th-stammholzausbeute-*` (Stand 4: 84,2 /
   87,4 / 61,3 / 96,6 %) sind laut Gegenprüfung vom 20.12.2026 veraltet und werden nicht mehr gelesen. Sie stehen für alles, was einen
   maßgerechten Abschnitt nicht zu Stammholz macht (Güte, Fäule, Krümmung, Schadholz, Absatz, Brennholz), und gelten
   nur zusammen mit den Aushaltungsregeln der Schritte 1–2.
4. Güte A–D je Abschnitt nach den Mengenanteilen der Güten in der Stärkegruppe des Abschnitts
   (`wm-gueteanteile-st-*`, `sa-gueteanteile-staerkegruppe`; nicht belegte Gruppen: über alle Stärken,
   `wm-holzverkauf-st-*`). Danach Mängel: Schadursache des Baums (`sa-schadholz-guete`: Käfer je Stadium höchstens
   B/C/D, Dürre, Brand, Eschentriebsterben D, Bruch eine Klasse tiefer), Rotkern bei Buche ab Klasse 7
   (`sa-buche-rotkern-starkholz`). Rotfaule Bäume: das Erdstück (`sa-rotfaeule-erdstueck`) wird Industrieholz.
5. Rest bis 7 cm: Raumholz. Davon bleibt nicht verwertetes Derbholz (NVD) im Bestand (Stand 3,
   `sa-nicht-verwertetes-derbholz`): 12,2 % (Fichte, Tanne, Douglasie), 6,0 % (Kiefer, Lärche), 12,5 % (Buche, ALH,
   ALN), 14,1 % (Eiche) des Raumholzes o. R. nach der amtlichen Einschlagsstatistik 2024/2025
   (`wm-destatis-nvd-anteil-raumholz-*`). Der Rest wird Industrie- und Energieholz im Verhältnis ihrer Mengenanteile
   (`sa-energieholzanteil-verkaufsmengen`).
6. Übermaß: Stammholz 1 % (`wm-avzb-laengenuebermass`), Industrie-/Energieholz 4 % (`avzb-raumuebermass`).

Volumenerhaltung: Stock + Rinde + Übermaß + NVD + Stammholz + Industrieholz + Energieholz = Derbholzvolumen des
Kerns (geprüft auf 10⁻⁹). „X-Holz“ im Sinne der Sortentafeln ist der nicht verwertbare Anteil; im Modell sind das
Stock, Rinde, Übermaß und NVD (`mengen.nvd`, Teil von `mengen.verlust`).

**Stellvertreter.** `hiebAuswerten` bündelt die entnommenen Bäume vor der Sortierung je Art, Schadmerkmal,
1-cm-BHD- und 1-m-Höhenklasse (`sa-stellvertreter-hieb`); Derbholz bleibt exakt erhalten, Erlös und Stammholz
weichen bei 10 000 Bäumen um rund 0,02 % von der Einzelbaumrechnung ab (`einzelbaum: true`).

**Erlös.** Σ Volumen (Fm ohne Rinde, nach Abzug des Übermaßes) × Preis × Preisfaktor. Preis: zuerst
`holzpreis-st-<art>-<güte>-<klasse>-2022-2024` bzw. `…-is-…`, `…-energieholz-…`, wenn im Parametersatz gewählt,
sonst die verdichtete Auswertung `wm-holzverkauf-st-<art>` (Mittel 2022–2024, Preisjahr 2024): Preis je Güte und
Stärkegruppe 1a–2a, 2b–3b, 4–6 (Klasse 7 und stärker zählt zu 4–6); ohne Verkauf einer Güte in der Gruppe gilt
der Preis der nächstliegenden Gruppe. Industrieholz = Mittel aus lang und kurz, Energieholz = Preis HSR/BR. `preisFaktor` (Zahl oder Funktion des Postens) ist die Schnittstelle von außen
(Betriebsmodul: Schadholz-Preisindex, Schälschäden). Zusätzlich und nur auf Verlangen `marktzustand`:
Faktor = Erzeugerpreisindex der Sorte im Marktjahr ÷ Mittel 2022–2024 (`holzpreisindex-*`, `pk-holzpreisindex-*`,
`sa-marktindex-sorten`; Stufe „kalamitaet“ = Jahr `sa-marktzustand-kalamitaetsjahr`, 2020: Fichte B ×0,68,
Industrieholz Fichte ×0,48, Buche B ×0,84). Wer den Schadholz-Preisfaktor des Betriebsmoduls nutzt, setzt
`marktzustand` nicht zusätzlich, sonst zählt der Marktabschlag doppelt.
`kalibrierfaktorThueringen` liefert nur zur Auskunft das Verhältnis zum Thüringer Mittelerlös 2024.

**Erntekosten** je Fm verkauften Holzes (frei Waldstraße, einschließlich Rücken), Verfahren je Hieb oder nach
`sa-verfahrenswahl`:

| Verfahren | Satz | Kennung |
|---|---|---|
| harvester | Kosten(Stückvolumen) × 1,2 × Preisanpassung (1,10), log-log zwischen 0,13 und 1,2 Fm und darunter fortgesetzt; höchstens motormanuelles Schwachholz (64,12 €/Fm); über 1,2 Fm kombiniertes Verfahren (15,93 €/Fm) | `wm-hf-gesamtkosten-sv-*`, `ve-hf-unternehmerzuschlag`, `sa-harvester-preisanpassung`, `sa-harvester-geltungsbereich`, `sa-fva-kostenstand` |
| motormanuell | 24,48 €/Fm Nadel, 23,31 €/Fm Laub, unter BHD 20 cm 64,12 €/Fm (FVA 21 / 20 / 55 €/Fm, Kostenstand 2004, × 1,166) | `erntekosten-fva-motormanuell-*`, `sa-fva-kostenstand`, `sa-motormanuell-schwachholz-bhd` |
| seilkran | 45,87 €/Efm | `pk-erntekosten-th-seilkran-gebirgsharvester-2023-mittel` (Thüringen 2023) |
| gebirgsharvester | Mitte von 20,95–30,12 €/Efm | `pk-erntekosten-th-gebirgsharvester-2025` |
| pferd | 36 €/Efm Gesamtverfahren | `th-pferd-gesamtverfahren-runkel` |

Grenzen mit Warnung: Radmaschinen über `ve-hang-grenze-radmaschinen`, Pferd über `ve-pferd-grenze-bhd`.

**Preis- und Kostenstand** (Stand 5). Harvester: Tafel 2011 × Preisanpassung = heutiger Dienstleistungssatz (244 €/h,
2023) ÷ Satz 2011 (Maschine 156,67 + Lohn des Harvesters 46,35 €/MAS, mit bzw. ohne 20 % Gewinn) = 1,00–1,20, Mitte 1,10.
Lohnkosten je Maschine getrennt (`lohnkostenJeMas`): Harvester 46,35 €/MAS (`wm-hf-lohnkosten-je-mas-2011`),
Tragschlepper 39,22 €/MAS (34,10 + 5,12; nur in der Anmerkung derselben Kennzahl, daher `sa-hf-lohnkosten-tragschlepper`);
mit beiden Sätzen ergibt sich die Tafel exakt. FVA-Sätze (`fvaSatz`, `sa-fva-kostenstand`) haben den Kostenstand ihrer
Referenzstudie (Bezugsjahr der Kennzahl) und werden auf 2023 gebracht: Faktor = 1,10^((2023 − Bezugsjahr)/12), also
2004 ×1,166, 2007 ×1,138, 2008 ×1,129, 2012 ×1,093, 2016 ×1,058. Ein belegter Kostenindex für diese Spanne fehlt; der
Faktor ist eher eine Untergrenze (lohnintensive Verfahren). Thüringer Vergabewerte und Pferd bleiben unverändert.

Zuschläge (`sa-erntekosten-zuschlaege`, nur harvester und motormanuell): Hangneigung über der Gassengrenze
(`ve-fe-gassen-hangneigung-max`) +7,83 €/Fm (Harvester: Hangvollernter 23,70 − Mittelblock 15,87) bzw. +3,93 / +5,10 €/Fm
(motormanuell Nadel/Laub: Starkholz am Hang 28,41 − 24,48 bzw. 23,31) nach umgerechneten FVA-Differenzen;
Rückeentfernung über 150 m: Rückeanteil der Kosten (aus der Leistungstafel, rund 26–31 %) +10 % je 100 m.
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
| `wm-hf-lohnkosten-je-mas-2011` | Lohnkosten je Maschinenstunde des Harvesters einschließlich Umsetzen (46,35 €/MAS; Gegenprüfung 20.12.2026, Tragschlepper 39,22 €/MAS in der Anmerkung) | LWF Bayern 2012, Tab. 1 |
| `wm-hf-dienstleistungssatz-harvester-2023` | Harvester-Dienstleistungssatz heute | Kalkulation VLÖ, Forstzeitung 2024 |
| `wm-gueteanteile-st-*` (8 Arten) | eigene Auswertung: Güteanteile je Stärkegruppe | Holzpreisstatistik Sachsen-Anhalt 2025 |
| `wm-mindestzopf-*` | Mindestzopf in Aushaltungsvorgaben (Praxisspanne) | Merkblatt FBG 2020, Sägewerk 2020 |
| `wm-rotfaeule-*`, `wm-buche-rotkernfrei-grosskronig` | Rotfäule-Schwellen (steuerlich), rotkernfreier Anteil starker Buchen | Merkblatt Finanzverwaltung BW 2025, FVA 2002 |
| `wm-frl-th-*` | Fristen, Höchstflächen, Bagatellgrenzen, Sondersätze | Thüringer Förderrichtlinie vom 29.07.2025 |
| `wm-destatis-nvd-anteil-raumholz-*`, `wm-destatis-stammholzanteil-*` (Stand 3) | nicht verwertetes Holz am Raumholz (im Modell), Stammholzanteil am verwerteten Einschlag (nur Prüfung); eigene Rechnung, Mittel 2024/2025 | Destatis, Holzeinschlag nach Holzsorten |
| `wm-th-stammholzanteil-*-2013-2022`, `wm-th-pw-stammholzanteil-*-normaljahre` (Stand 4) | Stammholzanteil am verwerteten Einschlag in Thüringen, alle Eigentumsarten 2013–2022 (Einstellung der Ausbeute) und Privatwald in Normaljahren (nur Prüfung); eigene Rechnung, mit Jahresreihe | Destatis, GENESIS 41261-0011 |
| `wm-bwi-th-nutzung-bhd-verteilung` (Stand 4) | Durchmesserverteilung des 2012–2022 in Thüringen genutzten Derbholzes je Holzartengruppe (Einstellung und Prüfung); eigene Auswertung | Thünen-Institut, BWI-Rohdaten |
| `wm-th-stammholzausbeute-*` (Stand 4) | Stammholzausbeute je Holzartengruppe; eigene Einstellung, Schätzung. Stand 5: veraltet (Gegenprüfung), nicht mehr gelesen; neu eingestellte Werte in `sa-stammholzausbeute` | aus den beiden Zeilen darüber |
| `wm-tbn-pw-*-erntekostenfrei-2024`, `wm-tbn-pw-gemischt-{stockverkauf, holzernte-osw, erloes-selbstwerber}-2024` (Stand 4) | erntekostenfreier Holzerlös des verwertbaren Holzes je Betriebsgruppe, Stockverkaufsanteil, Ernteaufwand ohne Selbstwerbung (nur Prüfung und Abgrenzung) | BMLEH, Tabellenteil der Testbetriebe Forst 2024 |
| `wm-tbn-pw-*` (Stand 3) | Testbetriebsnetz Forst 2024, Privatwald: Einschlag, Stammholzanteil, Erlös, Aufwand, Holzernte, Ertrag, Reinerträge je Größenklasse und führender Baumart, Baumartenanteile (nur Prüfung) | BMLEH, Buchführungsergebnisse der Testbetriebe Forst 2024 |

Welche genutzten Kennzahlen noch nicht im Parametersatz stehen, listet `FEHLENDE-PARAMETER.md`.

## Spielannahmen

Alle in `annahmen.json`, jede mit Begründung: Spannenmitte, Stockhöhe, Abschnittslänge, Mindestlänge,
Mindestzopf, Stammholz-Mindestklasse je Art, nicht verwertetes Derbholz (Stand 3), Stammholzausbeute (Stand 4, Werte Stand 5), Güteanteile je Stärkegruppe, Gütewirkung von Schadholz, rotfaules
Erdstück, Rotkern starker Buchen, Indexsorten und Kalamitätsjahr für den Marktzustand, Harvester-Preisanpassung,
Geltungsbereich der Harvestertafel, Lohnkosten Tragschlepper und Kostenstand der FVA-Sätze (Stand 5), Zuschläge Hang und Rückeentfernung, Stellvertreter-Bündelung, Laub-Stammholz bis Kronenansatz, Kronenansatz-Standardkontext, Güteanteile und
Energieholzanteil aus Verkaufsmengen, Artenzuordnung, Verfahrenswahl, Schwachholzgrenze motormanuell, Stückmasse
in Vfm, Harvester-Preisstand 2011, Pflanzkosten aus sächsischen Festbeträgen, Förderpauschale als Kosten, Zaun auf
quadratischer Fläche, Eigenlohn als Lohnsatz, Ersatz-Wegedichte, SVLFG über 5 ha, FBG-Beitrag Vogtland,
vereinfachter Abtriebswert.

## Grenzen

- Güte: Anteile je Stärkegruppe sind Marktanteile eines Landesbetriebs (einschließlich Kalamitätsholz der Jahre
  2022–2024), nicht Eigenschaften des Baums; Astigkeit, Wuchsform und Alter gehen nicht ein. Schadursache,
  Rotfäule und Rotkern ändern die Güte nach RVR-Merkmalen (Spielannahmen).
- Marktzustand nur über den bundesweiten Erzeugerpreisindex (Staatsforsten); der Preisdruck regionaler Kalamitäten
  kann stärker sein. Ohne Angabe von außen gibt es keinen Marktabschlag.
- Aushaltung: ein Mindestzopf je Art, keine Langholzaushaltung, keine Längenoptimierung nach Preis.
  Kiefer und Lärche um 20 cm liefern mehr Stammholz als die Sortentafeln von 1989; Eiche, Buche und starkes Nadelholz
  weniger.
- Sortimentsanteile (Stand 4, PRUEFBERICHT.md): Die Stammholzausbeute ist an der Thüringer Einschlagsstatistik
  eingestellt, die für Fichte und Kiefer deutlich mehr Stammholz ausweist als TBN und Bundesstatistik und Brennholz
  vermutlich untererfasst. Gegen das Testbetriebsnetz (gemischt 32,9 %, bezogen auf einen Einschlag mit 45 %
  Stockverkauf) liegt das Modell mit 54 % weiter darüber, der Holzerlös je Fm 11 % (Stand 3: 16 %). Welche Abschnitte
  kein Stammholz werden, ist nicht modelliert: Die Ausbeute ist ein fester Anteil je Holzartengruppe, unabhängig von
  Durchmesser, Schadursache und Markt (Schadursache und Markt wirken weiter über die Güte). Gegen die Sortentafeln
  von 1989 liefert das Modell bei starkem Holz jetzt weniger Stammholz. Wer Reinerträge vergleicht, muss den
  Einschlag der Vergleichsgruppe ansetzen.
- Fixkosten ohne eigenes Personal und Verwaltung eines größeren Betriebs; Betreuung zum verbilligten Kostenbeitrag.
- Preise aus Sachsen-Anhalt, nicht Thüringen; Harvesterkosten auf heute angepasst über einen österreichischen
  Stundensatz, FVA-Sätze (Kostenstand 2004–2016) mit derselben mittleren Jahressteigerung fortgeschrieben (kein
  belegter Index); Pflanzkosten aus sächsischen Förderbeträgen.
- Erntekosten: Rückeentfernung mit unbelegtem Zuschlag; Sortimentszahl und Bestandesdichte gehen nicht ein;
  Schwachholz motormanuell mit festem Satz.
- Förderung: höchstmöglicher Betrag; Antragsfristen (Anlage 2 der Richtlinie), Bewilligung, Budget, Auszahlungszeitpunkt und Rückforderung bei
  Bindungsverstoß sind Sache des Spiels. KWM und Waldumwelt sind nur mit Satz und Laufzeit abgebildet.
- Vermögen ohne Alterswertfaktoren; junge Bestände sind deutlich unterbewertet.
- Steuern nur als Hinweistext.
