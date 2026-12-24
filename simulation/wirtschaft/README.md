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
| `zusatz.js`, `zusatz/` | Zusatzmodule laden und einschalten (Vorgabe: aus); Übersicht in `simulation/ZUSATZMODULE.md` |
| `erntezeit.js` | Arbeitszeit eines Hiebs (Auskunft), mit Zusatzmodul oder aus Leistungszahlen |
| `bestandeswert.js` | Bestandeswert nach dem Alterswertfaktorenverfahren (Auskunft) |
| `werkzeug/stammholzausbeute.mjs` | stellt die Stammholzausbeute an der Einschlagsstatistik ein, mit `--schaftform` für das Zusatzmodul |
| `sortierung.js` | Aushaltung nach RVR: Stammholz (Güte, Stärkeklasse), Industrie-, Energieholz, Ernteverlust |
| `erloese.js` | Preise je Sortiment, Erlös, Preisfaktor als Schnittstelle |
| `kosten.js` | Erntekosten nach Verfahren, Kultur/Schutz/Pflege/Wege, jährliche Fixkosten, Personalkosten großer Betriebe (Auskunft), Steuerhinweis |
| `foerderung.js` | Förderregeln Thüringen (Richtlinie 2025, Landesprogramm Extremwetter), KWM, Waldumwelt; Antragspflicht, Bedingungen, Fristen, Bagatellgrenze; Fristenauskunft |
| `betrieb.js` | Hiebsauswertung (Absatzweg aufgearbeitet oder Stockverkauf), Jahresabschluss, Deckungsbeitrag je Bestand, Kasse, Vermögensübersicht |
| `kostenbloecke.js` | belegte Kosten und Erlöse für spätere Mechaniken (Bauwerke, Versicherungen, Rechtsstreit, Jagd, Weidehaltung, Nebennutzungen), nur Daten |
| `jagdkosten.js` | Kosten jagdlicher Vorgänge (Stand 9): Ansitzeinrichtungen je Bauart, Kirrfutter, Gesellschaftsjagd (Hundegeld, Drückjagdböcke, Schützengeld), Niederwild-Treibjagd; keine Buchung im Jahresabschluss |
| `FEHLENDE-PARAMETER.md` | genutzte Kennzahlen außerhalb des Parametersatzes und unbelegte Größen |
| `LIZENZEN-DRITTER.md` | Fremdcode (nur in Zusatzmodulen) und Lizenzlage der übernommenen Tabellen |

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
Näherung, kein BDAT (siehe `LIZENZEN-DRITTER.md`). Mit Zusatzmodul Schaftform gilt stattdessen die Schaftkurve von
TapeS (FVA Baden-Württemberg), auf das Volumen des Kerns skaliert (ab 20 cm BHD Faktor 0,83 bis 1,09); der Vorrat bleibt gleich,
und die Stammholzausbeute hat einen eigenen Satz. Der Rindenabzug beim Verkauf bleibt der vertragliche (AVZB); die
biologische Rindenstärke liefert `schaftform(art, bhd, hoehe).rinde(h)` als Auskunft.

**Erntezeit** (`erntezeitHieb`, mit Zusatzmodul auch im Feld `erntezeit` von `hiebAuswerten`): Arbeitsstunden und
Maschinenstunden je Arbeitsgang × verkaufte Menge. Ohne Zusatzmodul gelten
`maschinenzeit`, `motormanuellzeit` und `schlepperzeit` (Abschnitt Erntekosten). Verfahren ohne Zeitangabe
stehen in `mengeOhneZeit`.

**Schadholzaufarbeitung** (Zusatzmodul Kalamität): Hiebe mit `schadholz: true` bekommen den Kostenfaktor des Ausmaßes
(`schadausmass`, Vorgabe `bestand`: 1,15). Der Erlös bleibt, weil Markt und Güte schon eingerechnet sind.

**Bestandeswert** (`bestandeswert`): H = [(Au − c) · f + c] · B nach der sächsischen Richtlinie von 2000; f aus einer
eigenen Näherung über Alter/Umtriebszeit an die seit 01.04.2019 geltenden Faktoren (`sa-alterswertfaktor`); mit
`reihe: '1999'` an die überholte Reihe, für die das Rechenbeispiel der Richtlinie gilt (`sa-alterswertfaktor-1999`). Mindestens der heutige Abtriebswert, falls angegeben.
`vermoegen()` rechnet weiter mit dem Abtriebswert.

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
   maßgerechten Abschnitt wird nur dieser Anteil Stammholz (Fichte-Gruppe 84,6 %, Kiefer/Lärche 93,6 %, Buche/ALH/ALN
   60,8 %, Eiche 100 %; neu eingestellt am 23.12.2026), der Rest Raumholz (Schritt 5). Die Anteile sind so eingestellt, dass das Modul auf der
   verdichteten Durchmesserverteilung der in der BWI 2012–2022 genutzten Thüringer Probebäume den Stammholzanteil der
   Thüringer Einschlagsstatistik 2013–2022 trifft (`wm-bwi-th-nutzung-bhd-verteilung`, `wm-th-stammholzanteil-*-2013-2022`;
   Eiche erreicht auch mit 100 % nur 33,6 statt 34,1 %). Die Kennzahlen `wm-th-stammholzausbeute-*` (Stand 4: 84,2 /
   87,4 / 61,3 / 96,6 %) sind laut Gegenprüfung vom 20.12.2026 veraltet und werden nicht mehr gelesen. Sie stehen für alles, was einen
   maßgerechten Abschnitt nicht zu Stammholz macht (Güte, Fäule, Krümmung, Schadholz, Absatz, Brennholz), und gelten
   nur zusammen mit den Aushaltungsregeln der Schritte 1–2.
4. Güte A–D je Abschnitt nach den Mengenanteilen der Güten in der Stärkegruppe des Abschnitts
   (`wm-gueteanteile-st-*`, `sa-gueteanteile-staerkegruppe`; nicht belegte Gruppen: über alle Stärken,
   `wm-holzverkauf-st-*`). Danach Mängel: Schadursache des Baums (`sa-schadholz-guete`: Käfer je Stadium höchstens
   B/C/D, Dürre, Brand, Eschentriebsterben D, Bruch eine Klasse tiefer), Rotkern bei Buche ab Klasse 7
   (`sa-buche-rotkern-starkholz`). Rotfaule Bäume: das Erdstück (`sa-rotfaeule-erdstueck`) wird Industrieholz.
   Stand 8: Weist die Preistabelle der Artengruppe für Güte C oder D in keiner Stärkegruppe einen Verkauf aus (und wählt
   der Parametersatz keinen Einzelpreis), wird dieser Anteil Raumholz statt Stammholz (`sa-guete-ohne-stammholzabsatz`).
   Nach den Tabellen betrifft das nur ALN (Birkentabelle: Stammholz nur in Güte B verkauft), also abgestuftes Schadholz;
   die Menge steht in `mengen.raumholzOhneStammholzabsatz`. `abschnittsgueten()` liefert die Güten eines Abschnitts.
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
der Preis der nächstliegenden Gruppe; ohne Verkauf der Güte in allen Gruppen wirft `preis()`, solche Posten erzeugt die
Sortierung aber nicht (Stand 8, geprüft über alle Kombinationen aus Art, Güte, Klasse und Schadwirkung). Industrieholz = Mittel aus lang und kurz, Energieholz = Preis HSR/BR. `preisFaktor` (Zahl oder Funktion des Postens) ist die Schnittstelle von außen
(Betriebsmodul: Schadholz-Preisindex, Schälschäden). Zusätzlich und nur auf Verlangen `marktzustand`:
Faktor = Erzeugerpreisindex der Sorte im Marktjahr ÷ Mittel 2022–2024 (`holzpreisindex-*`, `pk-holzpreisindex-*`,
`sa-marktindex-sorten`; Stufe „kalamitaet“ = Jahr `sa-marktzustand-kalamitaetsjahr`, 2020: Fichte B ×0,68,
Industrieholz Fichte ×0,48, Buche B ×0,84). Wer den Schadholz-Preisfaktor des Betriebsmoduls nutzt, setzt
`marktzustand` nicht zusätzlich, sonst zählt der Marktabschlag doppelt.
`kalibrierfaktorThueringen` liefert nur zur Auskunft das Verhältnis zum Thüringer Mittelerlös 2024.

**Erntekosten** je Fm verkauften Holzes (frei Waldstraße, einschließlich Rücken), Verfahren je Hieb oder nach
`sa-verfahrenswahl`; Kostenstand 2023 (Stand 6), Gebirgsharvester 2025:

| Verfahren | Satz (Spanne) | Kennung |
|---|---|---|
| harvester | Kosten(Stückvolumen) × 1,2 × Preisanpassung (1,21; 1,10–1,32), log-log zwischen 0,13 und 1,2 Fm; schwaches Holz höchstens der Unternehmerpreis: 28 €/Fm (19–40) von 0,24 bis rund 0,43 Vfm, darunter steigend (35 €/Fm bei 17 cm, knapp 80 bei 10 cm), nie über motormanuellem Schwachholz (83,60 €/Fm); mindestens und über 1,2 Fm immer kombiniertes Verfahren (20,44 €/Fm); Spanne oben: Maschinenzeiten der Erhebungen × Sätze (rund 30 €/Fm im Starkholz) | `wm-hf-gesamtkosten-sv-*`, `ve-hf-unternehmerzuschlag`, `sa-harvester-preisanpassung`, `sa-harvester-geltungsbereich`, `sa-harvester-schwachholz`, `sa-harvester-untergrenze`, `sa-maschinenleistung`, `hk-kostenindex-holzernte-motormanuell-2004-2023`, `hk-kostenindex-holzernte-koenigsbronner-2007-2023` |
| motormanuell | 31,92 €/Fm Nadel, 30,40 €/Fm Laub, unter BHD 20 cm 83,60 €/Fm (FVA 21 / 20 / 55 €/Fm, Kostenstand 2004, × 1,52; Spanne × 1,45–1,61); ab BHD 20 cm höchstens Arbeitszeit × 39 €/h + Rücken: Laubholz ab rund 1,4 Vfm (BHD 37 cm) 23,57 €/Fm, Nadelholz 31,0 €/Fm; am Hang gilt der Hangsatz | `erntekosten-fva-motormanuell-*`, `sa-motormanuell-zeitkosten`, `nh-motormanuell-h-je-efm-*`, `hk-kostenindex-holzernte-motormanuell-2004-2023`, `sa-motormanuell-schwachholz-bhd` |
| seilkran | 45,87 €/Efm (43,7–52,0) | `pk-erntekosten-th-seilkran-gebirgsharvester-2023-mittel` (Thüringen 2023) |
| gebirgsharvester | Mitte von 20,95–30,12 €/Efm (Kostenstand 2025) | `pk-erntekosten-th-gebirgsharvester-2025` |
| pferd | 39 €/Efm Gesamtverfahren (36–62,21) | `sa-pferd-kostenstand` (36 €/Efm 2022 nach dem Eintrag fortgeschrieben), `th-pferd-gesamtverfahren-runkel`, `th-pferd-mittelblock-brieger` |

Jeder Satz kommt mit `spanne` (untere und obere Grenze der Eingangswerte) und `kostenstand`; `erntekosten()` summiert auch
die Spanne (Empfindlichkeit). Grenzen mit Warnung: Radmaschinen über `ve-hang-grenze-radmaschinen`, Pferd über `ve-pferd-grenze-bhd`.

**Preis- und Kostenstand** (Stand 6). FVA-Sätze (`fvaSatz`, `fvaSatzSpanne`) haben den Kostenstand ihrer Referenzstudie (Bezugsjahr
der Kennzahl) und werden mit dem belegten Kostenindex ihres Verfahrens auf 2023 gebracht (`KOSTENINDEX`, Kennzahlen
`hk-kostenindex-holzernte-*`, Status Schätzung; gewichtet nach dem Personalkostenanteil laut FVA-Matrix): motormanuell einschließlich
Schwachholz 2004 ×1,52 (1,45–1,61), Königsbronner 2007 ×1,46 (1,38–1,52), Hangvollernter 2008 ×1,40 (1,34–1,44), Starkholz am Hang
2012 ×1,29 (1,26–1,34), Harvester im Mittelblock 2016 ×1,29 (1,23–1,37). Das Modul bricht ab, wenn Index und Bezugsjahr des Satzes
nicht zusammenpassen. Harvester: Tafel 2011 × Preisanpassung; Untergrenze = heutiger Dienstleistungssatz (244 €/h, 2023) ÷ Satz 2011
(Maschine 156,67 + Lohn des Harvesters 46,35 €/MAS, Mitte aus mit und ohne 20 % Gewinn) = 1,10; Obergrenze = Kostenindex 2011 → 2023 bei
gleicher Leistung 1,32 (nur im Eintrag `wissen/oekonomie/holzerntekosten-heute.md`, Spielannahme); Faktor = Mitte 1,21. Lohnkosten je
Maschine getrennt (`lohnkostenJeMas`): Harvester 46,35 €/MAS (`wm-hf-lohnkosten-je-mas-2011`), Tragschlepper 39,22 €/MAS
(`hk-hf-lohnkosten-je-mas-tragschlepper-2011`); mit beiden Sätzen ergibt sich die Tafel exakt.

**Maschinen- und Arbeitszeiten** (23.12.2026; `maschinenzeit`, `motormanuellzeit`, `schlepperzeit`). Die Leistungstafel Bayern 2011
ist im Starkholz zu schnell: beim Harvester fast doppelt, beim Forwarder zwei- bis dreifach gegen deutsche Erhebungen. Ab 0,6 Efm
rechnet das Modul deshalb mit dem Mittel aus Tagesaufschrieben und Metaanalyse (`nh-harvester-mas-*`), beim Forwarder ab 0,2 Efm mit
der Metaanalyse (`nh-forwarder-mas-*`). Motormanuell gelten Betriebsdaten nach Stückmasse statt fester 1,5 Fm je Stunde.
Beim Laubholz bis 35 cm BHD widersprechen sich die Belege (0,12–0,9 h/Efm); dort bleibt der Kostensatz, und die Spanne zeigt die
Unsicherheit. `erntekostenNiedersachsen(zahlen, art, bhd)` liefert zum Vergleich die Ansätze der Niedersächsischen Landesforsten 2026.

Zuschläge (`sa-erntekosten-zuschlaege`, nur harvester und motormanuell): Hangneigung über der Gassengrenze
(`ve-fe-gassen-hangneigung-max`) +10,05 €/Fm (Harvester: Hangvollernter 29,40 − Mittelblock 19,35) bzw. +1,62 / +3,14 €/Fm
(motormanuell Nadel/Laub: Starkholz am Hang 33,54 − 31,92 bzw. 30,40), Differenzen der auf 2023 gebrachten FVA-Sätze;
Rückeentfernung über 150 m (`rueckeMehrkostenJe100m`): Rückeanteil der Kosten (aus den Maschinenzeiten, rund 27–42 %) je 100 m
+4 % bei Hangneigung bis 10 % (`hk-rueck-forwarder-mehrkosten-je-100m-ebene`, 3,5–5 %), +10 % bis 20 % (befahrbarer Hang), +20 %
darüber (steil; Obergrenze `hk-rueck-forwarder-mehrzeit-je-100m-steil-2007`, 22 % Mehrzeit). Hangsatz, Steilsatz und
Klassengrenzen nach dem Eintrag bzw. eigener Wahl (Spielannahme).
`kostenFaktor` ist die Schnittstelle für Preisanpassung. Kostenbeitrag Holzverkauf: Satz von außen
(`provisionProzent`), geprüft gegen `alltag-holzverkauf-provision`.

**Kostenstand je Größe** (Stand 6). Nicht umgerechnet heißt: Der Satz gilt mit dem Stand seiner Quelle; einen belegten Index für
die Umrechnung auf 2023 gibt es im Modul nicht.

| Größe | Kostenstand der Quelle | im Modul | Kennungen |
|---|---|---|---|
| Holzpreise (Erlöse) | Mittel 2022–2024 (Preisjahr-Kennung 2024) | nicht umgerechnet; Mitte des Zeitraums 2023 | `holzpreis-st-*-2022-2024`, `wm-holzverkauf-st-*` |
| Marktzustand (nur auf Verlangen) | Index ÷ Mittel 2022–2024 | relativ, kein Kostenstand | `holzpreisindex-*`, `pk-holzpreisindex-*` |
| Harvester/Forwarder | 2011; schwaches Holz 2024–2026 | auf 2023 (Preisanpassung 1,21); schwaches Holz nicht umgerechnet | `wm-hf-gesamtkosten-sv-*`, `sa-harvester-preisanpassung`, `sa-harvester-schwachholz` |
| motormanuell, Schwachholz, Königsbronner, Hangzuschläge | 2004 / 2007 / 2008 / 2012 / 2016 | auf 2023 (Kostenindex je Verfahren) | `erntekosten-fva-*`, `ve-fva-kosten-hangvollernter`, `hk-kostenindex-holzernte-*` |
| Seilkran | 2023 | 2023 | `pk-erntekosten-th-seilkran-gebirgsharvester-2023-mittel` |
| Gebirgsharvester | 2025 | **2025, offen**: kein Index 2023 → 2025 als Kennzahl (Anmerkung der Mittelblock-Kennzahl: rund +4 %) | `pk-erntekosten-th-gebirgsharvester-2025` |
| Pferd | 2022 | 2023 (39 €/Efm, nur Eintragstext) | `sa-pferd-kostenstand` |
| Rückeentfernung, Hangzuschlag in % | relativ | kein Kostenstand | `hk-rueck-*`, `sa-erntekosten-zuschlaege` |
| Vermarktung | Anteil am Erlös | folgt dem Erlös | `alltag-holzverkauf-provision` |
| Pflanzung | 2026 (sächsische Festbeträge) | nicht umgerechnet | `pk-foerderung-sn-pflanze-*` |
| Saatgut, Saat- und Bodenvorbereitungspauschale | 2022, 2025 | nicht umgerechnet | `pk-saatgut-th-*`, `foerderung-th-saat`, `foerderung-th-bodenvorbereitung` |
| Zaun, Zaunabbau | 2020 (netto) | nicht umgerechnet; Spanne 2016 bis 2022 (brutto) | `vb-sm-zaun-*`, `sa-zaun-kosten` |
| Einzelschutz (Wuchshülle mit Auf- und Abbau) | 2016 (brutto; Holzhülle 2021 netto) | nicht umgerechnet | `vb-sm-huelle-*`, `vb-sm-wuchshuelle-preis-holz-2021`, `sa-einzelschutz-kosten` |
| Hordengatter | 2021 (Schätzung) | nicht umgerechnet | `vb-sm-hordengatter-*`, `sa-hordengatter-kosten` |
| Stockpreis | 2024 (TBN) | Verhältnis zum Erlös bei eigener Aufarbeitung (dessen Preisstand) | `nl-tbn-pw-stockpreis-verhaeltnis-2024`, `nl-tbn-pw-erloes-selbstwerber-2024`, `sa-stockverkauf` |
| Kulturpflege; Jungbestandspflege | 2025; Zeitbedarf 2015 × Eigenlohn 2024 | nicht umgerechnet | `pk-kulturpflege-th-unternehmer-2025`, `ve-jp-zeitbedarf`, `kpw-by-eigenlohn-satz` |
| Wege: Unterhalt, Instandsetzung, Neubau | 2022, 2021, undatiert (Abruf 2026) | nicht umgerechnet | `ve-weg-pflege-regelmaessig`, `th-wege-instandsetzung-2021`, `th-wegeneubau-lkw-weg-kalkulation` |
| Fixkosten: Grundsteuer, SVLFG | 2025 (Rechtsstand) | Satz des Jahres | `rn-kosten-grundsteuer-*`, `alltag-svlfg-*` |
| Fixkosten: Betreuung, FBG, Verband | 2014, 2006, 2023 | nicht umgerechnet | `alltag-befoersterung-*`, `rn-kosten-fbg-*`, `rn-kosten-wbv-th-*` |
| Fixkosten: Versicherung, Zertifizierung | 2024 / 2027, 2026 | Satz des Jahres | `rn-kosten-haftpflicht-*`, `rn-kosten-waldbrand-*`, `rn-kosten-vsdw-*`, `rn-kosten-pefc-*`, `rn-kosten-fsc-gruppe` |
| Förderung | Richtlinie 2025 | Satz des Jahres | `foerderung-th-*`, `wm-frl-th-*` |
| Boden (Vermögen) | 2026 | nicht umgerechnet | `brw-forst-th-2026-median` |
| Prüfwerte TBN, DB I Staatswald | 2024 bzw. 2014–2024 | nur Prüfung | `wm-tbn-pw-*`, `th-db1-staatswald-*` |

**Kultur, Schutz, Pflege, Wege** (`massnahmenkosten`):

| Maßnahme | Rechnung | Kennungen |
|---|---|---|
| pflanzung | Stück × Festbetrag je Pflanze (Lieferung und Pflanzung) | `pk-foerderung-sn-pflanze-*`, `sa-pflanzkosten-ersatz-sachsen` |
| saat | kg × Saatgutpreis + ha × Pauschale | `pk-saatgut-th-*`, `foerderung-th-saat`, `sa-pauschale-als-kosten` |
| bodenvorbereitung | ha × Pauschale | `foerderung-th-bodenvorbereitung`, `sa-pauschale-als-kosten` |
| zaun | lfm × (Bau 7 + Rückbau 3 €/lfm) = 10 €/lfm, Spanne 5–14,50 €/lfm; mit `abbauSpaeter: true` nur Bau (7 €/lfm); Länge `lfm` oder 4·√Fläche (Stand 7; bis Stand 6 ha × 4 080 €) | `vb-sm-zaun-graf`, `vb-sm-zaun-rueckbau-graf`, `vb-sm-zaun-scherenzaun-gesamt-by`, `vb-sm-zaun-kosten-gesamt-lwf`, `sa-zaun-kosten`, `sa-zaun-quadratische-flaeche` |
| zaun mit `rotwild: true` | rotwildsicher: 10 €/lfm × 1,9 = 19 €/lfm, Spanne 14–25 €/lfm (Schätzung, Verzahnung 22.12.2026) | wie zaun, dazu `nl-zaun-rot-zu-reh-faktor` |
| offenlandpflege | Fläche × Kostensatz der Kennung (EUR/ha × Anzahl, EUR/(ha·a), EUR/m² × 10 000); andere Einheiten werden abgelehnt (Verzahnung 22.12.2026) | Kennung des Pflegeverfahrens (`olg-*`, `olm-*`, `ols-*`, `wl-*`, `gw-*` …), `sa-offenlandpflege-kosten` |
| zaunabbau | lfm × 3 € (Spanne 2,50–3 €) | `vb-sm-zaun-rueckbau-graf`, `vb-sm-zaun-kosten-abbau-lwf` |
| hordengatter | lfm × 15 € (Schätzung; Spanne ab 5,35 €) | `vb-sm-hordengatter-fva`, `vb-sm-hordengatter-kosten`, `sa-hordengatter-kosten` |
| einzelschutz | Stück × (Material + Aufbau 1,62 + Abbau 1,78 €): Kunststoffhülle mit Stab 3,29 € → 6,69 €, `material: 'holz'` 3,50 € → 6,90 €; `abbau: false` ohne Abbau; Spanne 4,00–12,50 € (Stand 7; bis Stand 6 2,77 € ohne Abbau). Im Jahresabschluss gilt bei Förderantrag ohne Materialangabe die Holzhülle | `vb-sm-huelle-*`, `vb-sm-wuchshuelle-preis-holz-2021`, `vb-sm-wuchshilfe-kosten-gesamt-lwf`, `sa-einzelschutz-kosten` |
| kulturpflege | ha × Mitte 762–940 € | `pk-kulturpflege-th-unternehmer-2025` |
| jungbestandspflege | ha × 27 h × 16 €/h | `ve-jp-zeitbedarf`, `kpw-by-eigenlohn-satz`, `sa-lohnsatz-eigenlohn` |
| wegeunterhalt | lfm × Mitte 0,5–1,0 € | `ve-weg-pflege-regelmaessig`; Länge sonst `ve-weg-dichte-privatwald-sachsen` (`sa-wegedichte-ersatz`) |
| wegeinstandsetzung / wegeneubau | lfm × 13 € / lfm × 45 € (Kalkulationsanhalt für Waldbesitzer, LKW-Weg; Spanne 30–55 €, unten der Staatswaldsatz 2013; bis 23.12.2026 30 €) | `th-wege-instandsetzung-2021`, `th-wegeneubau-lkw-weg-kalkulation`, `th-wegeneubau-staatswald-2013` |

**Fixkosten** (`fixkosten`, jährlich):

- Grundsteuer A = ha × Bewertungsfaktor des Wuchsgebiets × 18,6 × 0,55 ‰ × Hebesatz
  (`rn-kosten-grundsteuer-bewertungsfaktor-wg*`, `rn-kosten-grundsteuer-kapitalisierungsfaktor`,
  `kauf-grundsteuer-a-messzahl`, `rn-kosten-grundsteuer-a-hebesatz-th-2025` bzw. `…-gemeinden-unter-1000`).
- Berufsgenossenschaft (`berufsgenossenschaftTeile`, Stand 10) = Grundbeitrag + BER × Wert je BER × (1 − Bundesmittelquote),
  mindestens min(Beitrag ohne Bundesmittel, Untergrenze 305 €); bis 0,25 ha befreit. BER (`svlfgBer`): bis 5 ha
  ha × 0,3487; über 5 bis 100 ha Satzungsformel ((1,3655 + 2,648 · (ha + 95)^−0,4933 · (ha − 5)) · 1,33) · 0,96
  (`alltag-svlfg-ber-je-ha-spanne`, `sa-svlfg-ber-formel`); über 100 ha statt (ha − 5) der Term (ha − 5) + 0,047102 · (NS − 5) · (ha − 100)
  mit dem Nutzungssatz NS in Fm je ha und Jahr (mindestens 4; `nhb-svlfg-*`), ab 1.000 ha gleicher Satz je ha. NS kommt
  als `nutzungssatz` von außen; ohne Angabe 5 (`sa-svlfg-ber-ueber-100ha`), Spanne dann NS 4 bis 7,2. Grundbeitrag = BER × 7,49 € × 0,1496, zwischen 98,04 und 392,18 € (`sa-svlfg-grundbeitrag`).
  Ergebnis: 1 ha 127 €, 10 ha 330 €, 50 ha 1.094 € (Beispiele der Wissensbasis), 100 ha 1.818 €, 1.000 ha 7.405 €
  (Spanne 7.095–8.088 €), 1.600 ha 11.849 €. Bis Stand 9 galt über 5 ha der Satz bis 5 ha (`sa-svlfg-ber-ueber-5ha`).
- Betreuung durch die Landesforstanstalt nach Größenstaffel, für FBG-Mitglieder 30 % Nachlass
  (`alltag-befoersterung-*`).
- FBG-Beitrag 1,50 €/ha, mindestens 10 € (`rn-kosten-fbg-beitrag-vogtland*`, `sa-fbg-beitrag-ersatz`);
  Waldbesitzerverband 30 € + 1,50 €/ha über 10 ha (`rn-kosten-wbv-th-*`).
- Versicherung Haftpflicht 0,89 €/ha, Waldbrand 0,75 €/ha, Sturm 5,77 €/ha + 25 € (`rn-kosten-haftpflicht-…`,
  `rn-kosten-waldbrand-…`, `rn-kosten-vsdw-*`); Zertifizierung PEFC 10 € + 0,18 €/ha oder FSC 1 €/ha.
- Wegeunterhalt (wie oben), wenn `wegeunterhalt: true`.
- Grundsteuer außerhalb des Waldes: `nichtwald: [{ art, flaeche, zahl? }]` zusätzlich zu `flaeche` (`art`: forst, gruenland,
  acker, geringstland, unland, wasser; `zahl` = Grünland- oder Ackerzahl, ohne Angabe 40; `sa-grundsteuer-nichtwald`,
  `nhb-grst-*`). Grünland mit Zahl 40 kostet 14,64 €/ha. `forst` ist unbestockte Forstfläche (Waldweg, Waldwiese)
  und zahlt wie der Wald. Ohne `nichtwald` rechnet das Modul nur den Wald; der Betrieb übergibt seine Offenflächen.

**Personalkosten großer Betriebe** (`personalkosten(zahlen, flaeche)`, Stand 10, nur Auskunft, ab 200 ha): Klasse
unter 500 / 500 bis unter 1.000 / ab 1.000 ha (`sa-personal-tbn-klassen`); Lohnstunden = Akh/ha × ha (`bt-akh-pw-*`,
5,5 / 6,1 / 2,6, Bayern 2024); Lohnkosten = Stunden × 28,95 €/h (Mitte von `bt-lohnkosten-stunde`, Spanne 27,4–30,5);
Gehälter = Gehaltsanteil × Unternehmensaufwand je ha × ha (`bt-gehaltsanteil-pw-*` × `bt-aufwand-pw-*`, Deutschland
2024: 16,86 / 49,28 / 73,78 €/ha). 1.000 ha: 2.600 h, Lohn 75.270 €, Gehälter 73.784 €, zusammen 149.054 €. Für die
Lohnarbeit nennt `vollzeitkraefteLohn` eine Spanne (Stunden ÷ 1.819 bis ÷ 1.548 Jahresstunden; 1.000 ha: 1,4–1,7 Kräfte, ohne
Leitung und Büro); `vergleich` nennt die Arbeitskräfte je Betrieb der Klasse (`nhb-ak-je-betrieb-pw-*`: 0,8 / 1,7 / 4,5),
`bt-vak-je-betrieb-2012` (2 VAK bei 699 ha, alle Klassen 2012) und die Verwaltungskosten je ha (`bt-verwaltung-pw-*`, überschneiden sich mit den Gehältern).
Unternehmerleistungen sind nicht enthalten.

Steuern werden nicht gerechnet; `steuerhinweis()` liefert einen Hinweistext für die Oberfläche.

**Förderung** (`foerderbetrag`, `antrag`). Jede Regel in `REGELN` nennt Satzart (je Stück, ha, lfm, Fm, ha und
Jahr, Anteil der Ausgaben), Kennung, Antragsstelle, Frist (Zweckbindung, Abnahmezeitraum, Verpflichtungsdauer)
und Bedingungen. Ohne `antragVorBeginn: true` (Antrag vor Beginn des Vorhabens, Richtlinie VII.2) ist der Betrag 0 (der mögliche Betrag steht in `moeglich`),
Rechtsanspruch immer `false`. Geprüft werden: Laubholz mindestens 40 %, keine Art über 75 % bei mehr als 1 ha,
kein Kahlschlag ohne Schadereignis, keine Nachbesserung nach Wildverbiss, kein Einzelschutz aus Kunststoff,
Kultursicherung nur in den ersten 5 Jahren, Naturverjüngung höchstens 25 ha je Jahr, bodenschonendes Rücken
nur bis 2026 und höchstens 65 % der Ausgaben, Bagatellgrenzen je Maßnahmenbereich (A 700 €, E 500 €, sonst
1 000 €). Sätze: `foerderung-th-*`, `ve-foerderung-th-*`, `wm-frl-th-*`, `kwm-*`, `bvei-wum-th-*`.

Stand 7: Mit `programm: 'lp'` gelten die Regeln des Thüringer Landesprogramms Extremwetter (Gruppe `LP`, Sätze
`foerderung-th-lp-*`, Bagatellgrenze 700 €): nur nach Kalamität (`bedingungen.nachKalamitaet: true`), Waldbesitz bis
20 ha (`besitzflaeche`, im Jahresabschluss die Betriebsfläche), bis 2027, Laubholz mindestens 30 %, Fichte höchstens 30 %,
Einzelschutz ab 1,80 m 6,00 €. Waldumweltmaßnahmen (`waldumwelt_hiebsruhe`, `_baumarten`, `_niedermittelwald`, feste
Jahresbeträge `bvei-wum-th-*`) nehmen ab 2026 keine Erstanträge an; mit `laufendeVerpflichtung: true` wird weiter
ausgezahlt. Werte ohne Kennzahl in `sa-foerderung-programmstand-2026`. `foerderfristen(zahlen, jahr)` liefert die
Antrags- und Nachweisfristen (`kal-frist-*`) als Auskunft; 2026 sind die Stichtage der Bereiche A, D und E aufgehoben.
KWM PLUS und NALAP sind nicht anbietbar: `nichtAnbietbar(zahlen)` nennt sie mit Grund, `foerderbetrag()` lehnt sie ab.
Das KWM ohne Zusatz bleibt.

**Stockverkauf** (Stand 7). `hiebAuswerten(zahlen, { …, absatz: 'stockverkauf', stockpreis? })`: Der Käufer fällt,
arbeitet auf und rückt; der Betrieb hat keine Erntekosten. Erlös = verkaufte Menge (dieselbe Sortierung wie bei eigener
Aufarbeitung) × Stockpreis × Preisfaktor, wenn ein Stockpreis von außen kommt. Sonst (seit der Verzahnung
22.12.2026) Erlös desselben Postens bei eigener Aufarbeitung × 0,6 (`nl-tbn-pw-stockpreis-verhaeltnis-2024`:
Privatwald 2024 40,7 €/m³ Selbstwerberholz gegen 68,3 €/m³ aufgearbeitet, Spanne 0,49–0,68; Schätzung aus belegten
Werten). Bis dahin einheitlich 47,90 €/m³ (`wm-tbn-pw-gemischt-erloes-selbstwerber-2024`). Marktzustand wird nicht
angewandt, Kostenbeitrag nur mit `provisionProzent`. Das Ergebnis enthält `stockverkauf.vergleichAufgearbeitet`
(Erlös, Erntekosten und erntekostenfreien Erlös bei eigener Aufarbeitung) und Hinweise für Spielende: Selbstwerber sind
nicht gesetzlich unfallversichert, Haftung nach Mustererklärung der SVLFG (`svlfg-2026-merkblatt-selbstwerber`),
Stockpreise unveröffentlicht (Faktencheck FC-K06), Pflichten nach der EU-Entwaldungsverordnung (FC-H16). Im
Jahresabschluss wird der Erlös unter Holz/`stockverkauf` gebucht, ohne Holzernte. `stockpreisAuskunft(zahlen)` nennt
die Thüringer Brennholzpreise am Lagerplatz und die Untergrenze des Selbstwerberpreises je Rm (höchstens 50 % Ersparnis,
`pk-brennholz-th-*`; Umsatzsteuer in der Quelle nicht genannt).

**Kostenblöcke** (Stand 7, `kostenblock(zahlen, name)`, `kostenbloecke(zahlen)`). Nur Daten, keine Rechnung im
Jahresabschluss: je Block die Kennzahlen mit Status belegt oder Schätzung (Feld `schaetzung`), Wert oder Spanne,
Einheit, Preisstand (Bezugsjahr), Geltung und Quelle; Kennzahlen mit anderem Status stehen unter `ausgelassen`.
Blöcke: `bauwerke` (`bw-*`, Ansitz, Wildkammer), `versicherungen` (`rn-kosten-vsdw-*`, FBG-Gruppentarife, `vr-waldbrand-*`),
`rechtsstreit` (`vr-gkg-*`, `vr-rvg-*`, `vr-prozesskosten-*`, `vr-jagd-rechtsschutz-*`), `jagd` (`ja-bj-*`, `jv-ansitz-*`,
Jagdschein, Entgelte, Hundegeld, Wildkammer, Muffelwild-Trophäen; Stand 9 dazu Kirrfutter `re-kirr-futterkosten-jahr-th-max`,
Meutetagessatz `jv-hund-meute-tagessatz`, Drückjagdbock `go-bock-kaufpreis`, Teilnehmerbeitrag Niederwild `tn-teilnehmerbeitrag`),
`weidepflege` (`wt-pk-*`), `nebennutzungen` (`nn-wb-*`, `nn-saat-*`). Auswahl: `sa-kostenbloecke-auswahl`.

**Jagdkosten** (Stand 9, `jagdkosten(zahlen, vorgang)`). Rechnet einen jagdlichen Vorgang aus den Kennzahlen, gibt
`{ art, betrag, spanne, posten, einnahmen, durchlaufend, vergleich, nutzungsdauer?, kennungen, schaetzung, hinweise }`
zurück und bucht nichts (der Jahresabschluss kennt die Vorgänge nicht; das Spiel bucht sie selbst). Jeder Posten nennt
Kennung, Status, Preisstand und Spanne.

| Vorgang | Eingaben | Posten (Kennungen) |
|---|---|---|
| `einrichtung` | `typ`, `stueck` (1) | `kombisitz` Material Eigenbau (`re-ansitz-kombisitz-material`); `kanzel` Kauf (`bw-kanzel-faustpreis`); `kanzel_holz`, `kanzel_stahl` Herstellerpreis mit Nutzungsdauer (`bw-kanzel-holz-*`, `bw-kanzel-stahl-*`); `kanzel_fahrbar` (`bw-kanzel-fahrbar-preis`); `offener_sitz`, `leiter` (`bw-offener-sitz-faustpreis`, `bw-leiter-faustpreis`); `drueckjagdbock` Kauf (`ja-bj-drueckjagdbock-preis`, Spanne über `go-bock-kaufpreis`, `sa-jagdkosten-bock-spanne`); `drueckjagdbock_eigenbau` (`bw-drueckjagdbock-eigenbau-material`) |
| `kirrung` | `anzahl`, `tage` (365) | Futter höchstens 1 kg/Tag (`re-kirr-futterkosten-jahr-th-max`, Obergrenze), anteilig nach Tagen (`sa-jagdkosten-kirrung-tage`) |
| `gesellschaftsjagd` | `hunde`, `boeckeKauf`, `boeckeEigenbau`, `schuetzen`, `schuetzengeld?` | Hundegeld je Hund (`jv-hund-meute-tagessatz`), Böcke wie oben; Einnahme Schützengeld nur bei Eingabe (Hinweis außerhalb der belegten Spanne `ja-bj-schuetzengeld-thueringenforst-2013`, `ja-bj-teilnahme-hessenforst-hochwild`); durchlaufend Teilnehmerbeitrag (`jv-drueckjagd-teilnehmerbeitrag-nrw`); Vergleich Kosten je Jagd (`ja-bj-kosten-je-jagd-offenburg`) |
| `treibjagd_niederwild` | `schuetzen` | durchlaufend Teilnehmerbeitrag (`tn-teilnehmerbeitrag`); eigene Kosten nicht belegt |

Beiträge der Gäste sind durchlaufend (`sa-jagdkosten-beitraege-durchlaufend`): Sie decken Verpflegung und Ähnliches, die
nicht beziffert sind, und erscheinen weder als Kosten noch als Einnahme. Unbekannter Typ, negative Mengen oder
eine Kennzahl ohne Status belegt/Schätzung werfen einen Fehler.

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

Aus `wissen/zahlen/holzerntekosten.json` (Präfix `hk-`, Stand 6): Kostenindizes `hk-kostenindex-holzernte-*`, Lohnkosten
Tragschlepper `hk-hf-lohnkosten-je-mas-tragschlepper-2011`, Rückeentfernung `hk-rueck-forwarder-mehrkosten-je-100m-ebene` und
`hk-rueck-forwarder-mehrzeit-je-100m-steil-2007`.

Aus `wissen/zahlen/betrieb-organisation.json` (Präfix `bt-`, Stand 10): Arbeitsstunden, Lohnkosten je Stunde, Gehaltsanteil,
Unternehmensaufwand und Verwaltungskosten je Größenklasse des Testbetriebsnetzes, Vollarbeitskräfte je Testbetrieb 2012
(`personalkosten`). Die Datei wird ganz geladen; damit sind alle `bt-`-Kennzahlen über den Zahlenzugriff lesbar.

Aus den Nachrecherche-Dateien `wissen/zahlen/nachrecherche-holz-{ernte, betrieb, bewertung, volumen}.json` (Präfixe `nh-`, `nhb-`, `nhv-`,
23.12.2026): Erntezeiten und -kosten, Beitragsformel, Grundsteuer außerhalb des Waldes, Jahresstunden, Kirrmenge,
Alterswertfaktoren 2019, Weichlaubholz.

Welche genutzten Kennzahlen noch nicht im Parametersatz stehen, listet `FEHLENDE-PARAMETER.md`.

## Spielannahmen

Alle in `annahmen.json`, jede mit Begründung: Spannenmitte, Stockhöhe, Abschnittslänge, Mindestlänge,
Mindestzopf, Stammholz-Mindestklasse je Art, nicht verwertetes Derbholz (Stand 3), Stammholzausbeute (Stand 4, Werte Stand 5), Güteanteile je Stärkegruppe, Gütewirkung von Schadholz, rotfaules
Erdstück, Rotkern starker Buchen, Güten ohne Stammholzabsatz (Stand 8), Indexsorten und Kalamitätsjahr für den Marktzustand, Harvester-Preisanpassung (Stand 6:
Obergrenze Index), Geltungsbereich der Harvestertafel, Pferdeverfahren auf Kostenstand 2023 (Stand 6), Zuschläge Hang und
Rückeentfernung (Stand 6: Geländeklassen), Stellvertreter-Bündelung, Laub-Stammholz bis Kronenansatz, Kronenansatz-Standardkontext, Güteanteile und
Energieholzanteil aus Verkaufsmengen, Artenzuordnung, Verfahrenswahl, Schwachholzgrenze motormanuell, Stückmasse
in Vfm, Harvester-Preisstand 2011, Pflanzkosten aus sächsischen Festbeträgen, Förderpauschale als Kosten, Zaun auf
quadratischer Fläche, Zaun-, Einzelschutz- und Hordengatterkosten (Stand 7), Stockverkauf (Stand 7), Programmstand der
Förderung 2026 (Stand 7), Auswahl der Kostenblöcke (Stand 7), Spanne des Drückjagdbocks, durchlaufende Beiträge und
Kirrfutter nach Tagen (Stand 9), Eigenlohn als Lohnsatz, Ersatz-Wegedichte, SVLFG über 5 ha (bis Stand 9), SVLFG-Formel, Grundbeitrag und
Nutzungssatz über 100 ha, Klassen des Testbetriebsnetzes für Personalkosten (Stand 10), FBG-Beitrag Vogtland,
vereinfachter Abtriebswert, Arbeitszeit eines Hiebs, Kostenfaktor bei Schadholz, Alterswertfaktoren (Reihe 2019
und überholte Reihe 1999), Maschinenleistung, Untergrenze der Harvesterkosten, motormanuelle Zeitkosten, Kirrmenge und Grundsteuer
außerhalb des Waldes (23.12.2026).

## Grenzen

- Zusatzmodul Schaftform: Mit ihm liefert Eiche weniger Stammholz als die Statistik (31 statt 34 %), auch ohne
  Ausbeuteabzug; der Erlös der Eiche liegt 16 % unter dem Tafelerlös (ohne Modul 10 %). Der Vorrat ist mit
  und ohne Modul gleich, die Erlöse sind es nicht.
- Erntezeiten: an deutschen Erhebungen geprüft. Der einzige Thüringer Messfall (Schiefergebirge, 18 cm BHD) brauchte beim
  Harvester 0,21 statt 0,13 h/Efm. Beim Laubholz bis 35 cm BHD widersprechen sich die Belege; das Zusatzmodul liegt dort im
  unteren Bereich.
- Erntekosten in schwachem Nadelholz (BHD 20 cm) liegen mit rund 42 €/Fm fast doppelt so hoch wie die Ansätze der
  Niedersächsischen Landesforsten (23 €/Fm); der Thüringer Messfall stützt eher den höheren Wert.
- Bestandeswert: Umtriebszeit, Abtriebswert im Umtriebsalter und Kulturkosten müssen von außen kommen. Ein Abschlag auf
  den Marktpreis (Anpassungsfaktor) ist nicht belegt.
- Güte: Anteile je Stärkegruppe sind Marktanteile eines Landesbetriebs (einschließlich Kalamitätsholz der Jahre
  2022–2024), nicht Eigenschaften des Baums; Astigkeit, Wuchsform und Alter gehen nicht ein. Schadursache,
  Rotfäule und Rotkern ändern die Güte nach RVR-Merkmalen (Spielannahmen).
- ALN-Schadholz der Güten C und D wird Raumholz, weil die Birkentabelle dafür keinen Verkauf ausweist (Stand 8). Ob
  Birken- und Erlenstammholz C/D in Thüringen abgesetzt wird, ist nicht belegt; die Roterlentabelle derselben Quelle hat
  C-Preise.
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
  Personalkosten liefert `personalkosten()` getrennt (Lohn und Gehälter, ohne Unternehmer und ohne Kopfzahl).
- SVLFG über 100 ha ohne Angabe eines Nutzungssatzes mit 5 Fm/ha; Bundesmittel-Kappung, stillgelegter
  Wald (0,1 BER/ha) und Produktionsverfahrensfaktoren außer Forst nicht gerechnet. Grundsteuer für Offenland nur auf Angabe und
  ohne Abrundung des Grundsteuerwerts auf volle 100 € (höchstens rund 0,19 € je Betrieb und Gemeinde).
- Preise aus Sachsen-Anhalt, nicht Thüringen; Harvesterkosten auf 2023 angepasst zwischen einem österreichischen
  Stundensatz und einem Kostenindex bei gleicher Leistung (Leistungsentwicklung seit 2011 nicht belegt); FVA-Sätze mit
  Kostenindizes geschätzt (Personalkostenanteil, Lohn-, Maschinen-, Kraftstoffreihen); Pflanzkosten aus sächsischen
  Förderbeträgen. Kultur-, Wege- und Fixkosten haben den Stand ihrer Quelle (Tabelle „Kostenstand je Größe“).
- Erntekosten: Rückeentfernung eben belegt, am Hang nach dem Eintrag mit eigenen Geländeklassen; Sortimentszahl und
  Bestandesdichte gehen nicht ein; Schwachholz motormanuell mit festem Satz.
- Förderung: höchstmöglicher Betrag; Antragsfristen werden nur als Auskunft geliefert (`foerderfristen`), nicht geprüft;
  Bewilligung, Budget (Landesprogramm: Haushaltsansatz 4,0 Mio. € je Jahr 2026 und 2027; was davon frei ist, ist nicht belegt), Auszahlungszeitpunkt und Rückforderung bei
  Bindungsverstoß sind Sache des Spiels. KWM und Waldumwelt sind nur mit Satz und Laufzeit abgebildet. Die Sperre für
  Erstanträge der Waldumweltmaßnahmen ab 2026 stützt sich auf eine Quelle und ist in der Wissensbasis nicht gegengeprüft.
- Stockverkauf: ein bundesweiter Mittelpreis für alle Sortimente (TBN 2024, 15 Betriebe); Thüringer Stockpreise und
  Preise nach Sortiment sind nicht belegt. Wie viel Holz ein Selbstwerber tatsächlich nutzt und ob er Schäden am
  Bestand verursacht, ist nicht modelliert.
- Schutzkosten: netto und brutto gemischt (Quellen ohne einheitliche Steuerangabe); rotwildsicherer Zaun
  (Option `rotwild`) als Rehwildsatz × Kostenverhältnis 1,9 (Schätzung aus Förder- und Kostensätzen, darunter die
  Thüringer Pauschalen, die ausdrücklich auch für Rotwild gelten, und ForstBW); Zaununterhalt über die Standdauer nur in der Spanne (LWF).
- Seilkran (Schweier 2020: 32,17 bzw. 33,21 €/Fm, ohne Preisstand) und Pferd 2025 (39,5 €/Efm, eigene Fortschreibung)
  nur als Auskunft (`erntekostenAuskunft`); gerechnet wird weiter mit dem Thüringer Unternehmerpreis 2023 und
  `sa-pferd-kostenstand`. Saat ohne Saatgutpreis bucht nur die Förderpauschale (`sa-saatgut-ohne-preis`).
- Vermögen ohne Alterswertfaktoren; junge Bestände sind deutlich unterbewertet (`bestandeswert` nur als Auskunft).
- Steuern nur als Hinweistext.
