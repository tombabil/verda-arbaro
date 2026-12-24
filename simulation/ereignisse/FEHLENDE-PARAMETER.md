# Fehlende Parameter des Ereignismoduls

Für diese Größen hat die Wissensbasis keinen frei verwendbaren Beleg. Das Modul überbrückt sie mit einer
Spielannahme aus `annahmen.json`; die Kennung steht in Klammern. Wer einen Beleg findet, trägt ihn als
Kennzahl ein (Präfix `em-` in `wissen/zahlen/ereignismodul.json` oder im passenden Themenfeld), ersetzt den
Verweis im Code und löscht die Annahme.

## Sturm

| Größe | Bedarf | Überbrückung |
|---|---|---|
| Stärke des Höheneinflusses auf das Sturmrisiko | Faktor je Baumhöhe oder Oberhöhe; die Schwellen 20 m und 30 m sind belegt, die Stärke nicht | linear von 0,5 auf 1 (`sturm-hoehenfaktor-unten`, `sturm-hoehenfaktor-landesmittel`) |
| Risikofaktoren vernässt, frisch aufgelichtet, Rand, Laubholzbeimischung | Faktoren mit freier Lizenz (die Koeffizienten von Albrecht 2009 haben keine geklärte Lizenz) | vernässt 1,5; aufgelichtet und Rand 1,35 (Bundeswaldinventur, Rand ohne Beleg); Laubholz 1 (kein Effekt nachweisbar) (`sturm-faktor-*`) |
| Anteil Wurf und Bruch je Baumart | für die Schadform und das liegende Brutmaterial | nicht unterschieden (`sturm-schadform`) |
| Sturmholz je ha Eiche | eigene Gruppe der Einschlagsstatistik | wie Buche/sonstiges Laubholz (`sturm-artgruppen`) |
| Hektarvorrat Kiefer/Lärche und Buche/Laubholz in Thüringen | Nenner der Raten je ha | mittlerer Vorrat aller Arten (`vorrat-bezug-nicht-fichte`) |
| Rindenabzug | Umrechnung m³ o. R. ↔ m³ m. R. für Sturm, Schnee, Dürre | nicht berücksichtigt (`rindenabzug-vernachlaessigt`); Stand 3: beim Buchdrucker mit `wm-efm-vfm-verhaeltnis` (0,8, Faustwert) |
| Schadholz je ha Schadfläche anderer Großstürme als Kyrill | Schwere je getroffenem Bestand | wie Kyrill (`sturm-schadflaeche-wie-kyrill`) |

## Buchdrucker

| Größe | Bedarf | Überbrückung |
|---|---|---|
| Mischung schattiger und besonnter Fichten je Höhenstufe | Generationen aus Tageswetter | Stand 7: Rinde so warm wie die Luft (geschlossener Bestand nach Baier u. a. 2007), Mittel über vier gesetzte Temperaturabstände (`kaefer-tageswetter-rinde`); der besonnte Anteil an Rändern und Lücken fehlt |
| Grenze Tiefland/Bergland der kritischen Tageslänge | Winterruhe je Höhenstufe | planar-kollin 15 h, sonst 14,5 h (`diapause-tageslaenge-hoehenstufe`) |
| Dritte Generation an weiteren Thüringer Stationen | Prüfung der Phänologie | Stand 6: Rechenweg gegen `em-phenips-dritte-generation-*` geprüft (Schleiz 4 von 5 Jahren, Neuhaus getroffen); diese Werte sind selbst gerechnet, nicht beobachtet. Stand 7, Rinde = Luft: 2018 dritte Generation unter der Kammlage, 2021, 2024 und 2025 keine; auf der Kammlage fehlt sie 2018 |
| Generationenzahl je Jahr in Thüringen aus der Sommertemperatur (oder Gradtagsummen 1990–2026) | Eingang der Vermehrung | linear zwischen Mittel 1991–2020 (2 Generationen) und 2018 (3) (`generationen-bezug`) |
| Temperaturgradient mit der Höhe in Thüringen | örtliche Generationenzahl | Abstand Beispielstandorte zum Landesmittel (`temperatur-offset-hoehenstufe`) |
| Anteil der vor dem Ausflug sanierten Käferbäume im Landesmittel | Wirkung der Spieleraktion | 0,5 (`kaefer-sanierung-referenz`) |
| Wirkung rechtzeitiger Aufarbeitung (Thüringen oder Mitteleuropa, frei lizenziert) | Dämpfung je Prozent sanierter Bäume | linear über (1 − s); die Modellrechnung von Dobor et al. 2020 (über 95 % Sanierung nötig) ist nur als Kurzfassung bekannt |
| Anteil des Befalls aus dem eigenen Bestand gegenüber Zuflug | Kopplung Bestand ↔ Umgebung | 0,5 (`kaefer-anteil-eigenpopulation`) |
| BHD-Schwelle der Befallsbereitschaft | welche Fichten befallen werden | 0 unter 15 cm, 1 ab 25 cm (`kaefer-bhd-befallsfaehig`) |
| Brutwert liegenden Sturmholzes je m³ | Kopplung Sturm → Käfer | wie stehende befallene Fichte (`kaefer-sturmholz-brutwert`) |
| Zeit zwischen Befall und Einschlag | Vergleich mit der Einschlagsstatistik | Stand 2: aus den Reihen geschätzt (27 % im Folgejahr, `kaefer-einschlag-vergleich`); `kaefer-ernteverzug` nur noch Rückfall |
| Befall 2020–2025 als Befallsmenge (nicht Schadholz) | saubere Nachrechnung | Stand 2: erledigt (Geschäftsberichte 2020–2024, Waldzustandsbericht 2025) |
| Nachwachsen befallsfähiger Fichten | Wiederkehr der Kalamität | 30 Jahre Wartezeit, dann Zuwachs ÷ Vorrat (`kaefer-wiederaufbau-*`) |
| Befallsmengen 2004–2017 in Thüringen | Prüfung der ruhigen Jahre und der Kyrill-Folge 2007/08 | Stand 2: aus Grafik abgelesen (`em-buchdrucker-stehendbefall-reihe-th`) und amtliche Einschlagsreihe 2006–2025; eine Tabelle fehlt |
| Fichtenvorrat (befallsfähig) je Höhenstufe in Thüringen | Aufteilung der Regionaldynamik | seit Stand 8 belegt: 0,02 / 0,40 / 0,58 (`kaefer-fichtenanteil-hoehenstufe`, Stand 2012; ein Wert nach der Kalamität fehlt) |
| Anteil des Sturmholzes, der schon im Sturmjahr brutwirksam ist | Verzug Sturm → Massenbefall | 0,25 (`kaefer-sturmholz-brut-sofortanteil`); belegt ist nur „meist im Folgejahr“ |
| Erneuerung der Befallsdisposition (wie schnell nach einer Kalamität wieder anfällige Fichten entstehen) | Zeitverlauf, neue Wellen | Stand 4: ρ = 0,1/a (`kaefer-dispositionserneuerung`); belegt sind nur Wellenabstände 8–16 Jahre und Nestfortsetzung rund 36 % |
| Ausbreitungskern und Nestgrößen in bewirtschafteten Thüringer Fichtenwäldern | Nester, Nachbarbefall | Stand 4: Werte aus Nationalparks (Bayerischer Wald, Tatra) und Schweden (`kaefer-ausbreitung-kern`, `kaefer-nestgroesse`, `kaefer-nest-anteil-nahe-quelle`); Napfgebiet (bewirtschaftet) flacher |
| Wirkungskurve Sanierungsanteil → Folgebefall | Spieleraktion Sanierung | nicht belegt; Feld- und Modellstudien widersprechen sich |
| Befall bei Trockenstress über dem beobachteten Maximum (HTI > 2018) | Pfad Klimakrise | gedeckelt auf den HTI 2018 (`gefahren-hti-deckel`) |
| Einheit der Befallsmeldungen (Fm: Vfm m. R. oder Efm o. R.?) und Erfassungsgrad der Thüringer Einschlagsstatistik | Deutung des Verhältnisses Befall ÷ Einschlag (0,93; bis 20.12.2026 0,94) | Stand 3: Efm o. R. (`kaefer-befall-einheit`); als Vfm m. R. gelesen läge der erfasste Einschlag über dem befallenen Holz |
| Verteilung des Befallsrisikos zwischen Beständen (Form, räumliche Korrelation, Beständigkeit über die Jahre) | Klumpung, Anteil verschonter und ganz gefallener Bestände | Gammaverteilung, Form an Befallsreihe und WZE kalibriert, fest über die Zeit (`kaefer-klumpung`); belegt sind nur Kahlflächen 2018–2023 und die Bündelung 2026 auf fünf Forstämter |
| Befall getrennt nach Buchdrucker und Kupferstecher für 2020–2026 und die ruhigen Jahre | einheitliche Zielreihe; der Kupferstecher ist nicht abgebildet | 20.12.2026: Kalibrierziel 2018–2024 „Borkenkäfer an Fichte gesamt“ (`em-borkenkaefer-fichte-schadholz-reihe-th` 2018–2020, `em-buchdrucker-befall-2021…2024-th`), ohne Abschlag; ruhige Jahre, 2025 und 2026 Buchdrucker allein. Getrennt belegt sind nur 2018 und 2019 (Kupferstecher 11 % und 8 % des Gesamtbefalls) |
| Kahlflächen nach Ursache und Baumart (Anteil Fichte an den 110.963 ha) | Prüfung der Klumpung | nur qualitativ verwendet |
| Fichtenvorrat und -fläche 2017 (vor der Kalamität) | Bezug für Überleben und BWI-Vergleich | BWI-3-Hektarvorrat × BWI-4-Fläche; Vorrat 2022 belegt (`em-fichtenvorrat-th-2022`, 64,9 Mio. m³) |
| Zuwachs des überlebenden befallsfähigen Vorrats in der Region | Höhe des befallsfähigen Vorrats 2017 | nicht abgebildet; der Regionalvorrat sinkt 1995–2017 um 18 % (Kyrill, Befall 2003–2008) |

## Dürre und Hitze

| Größe | Bedarf | Überbrückung |
|---|---|---|
| Gewichtung Niederschlag/Temperatur im Trockenheitsmaß | Hitze-Trocken-Index | gleich (`hti-gewichte`) |
| Absterben je Art in Abhängigkeit vom Trockenheitsmaß (Thüringen) | Artgewichte | Verhältnis der BWI-Teilperioden (`duerre-artgewichte`, sehr kleine Stichproben) |
| Wirkung der Standortswasserbilanz auf das Absterben | Standortfaktor | 0,5 / 1 / 2 (`duerre-swb-faktoren`) |
| Lagefaktor Buche: Dürresterben nach Hangneigung in Dürrejahren getrennt von anderen Jahren | Standortfaktor | 1,31 je 10° aus 2012–2022 (`duerre-neigung-buche`); Exposition und Hangposition 1 (`duerre-faktor-exposition-buche`) |
| Douglasie und Tanne: Absterben bei Dürre | Artgewicht | wie Kiefer |
| Zuwachsreaktion der Fichte | Zuwachsfaktor | wie die übrigen Arten (`zuwachs-duerre-linear`) |
| Dürre-Übersterben unterdrückter Bäume je Größenklasse (Anteil der Bäume unter 0,5·Dq, Rate je Klasse) | Größenabhängigkeit des Dürreabgangs | ganzes Übersterben des Hainichs auf die Klasse unter 0,5·Dq, für alle Arten (`duerre-unterdrueckte`) |
| Sommertemperatur je Klimapfad (Thüringen) | Generator | Änderung der Jahresmitteltemperatur (`klima-sommerdelta-aus-jahresdelta`) |
| Umrechnung GERICS 1971–2000 → 1991–2020 als Kennzahl | Pfade schwach/mittel | 0,79 K aus dem Wissenseintrag (`klimapfad-umrechnung-1971-2000`) |
| SSP1-2.6 des DWD für Thüringen | Pfad „schwach“ auf CMIP6 | GERICS RCP2.6 (CMIP5) |
| Glättung und Fortschreibung der Pfade nach 2085 | Generator | `klimapfad-niederschlag-glaettung`, `klimapfad-fortschreibung` |

## Waldbrand

| Größe | Bedarf | Überbrückung |
|---|---|---|
| Schadgrad in der Brandfläche (Boden-/Kronenfeuer) | Abgang je Brand | Vollschaden (`brand-vollschaden`) |
| Verteilung der Brandflächen in Thüringen | Größe eines Brands | exponentiell (`brand-flaechenverteilung`) |
| Anteil Nadel/Laub an der Brandfläche über mehrere Jahre | Artgewicht | nur 2025 (`brand-nadel-laub-gewicht`) |
| Zusammenhang Gefahrentage → Zahl der Brände in Thüringen | Waldbrand aus dem Brandwetter | Stand 7: belegt (`wbg-brandrate-*`), wahlweise umgesetzt |
| Nadelholzanteil Ostthüringens und des übrigen Landes | Trennung von Region und Baumart in den Brandraten | nicht getrennt; Nadelbestände im Bergland zählen teils doppelt (`brandzahl-raten`) |
| Amtliche Karte der Gefährdungsregionen des Waldbrandgefahrenindex | Stufengrenzen je Region | Bergland = Ostthüringen, aus Daten erschlossen (`brandwetter-gefaehrdungsregion`) |
| Waldanteile der Wetterregionen außerhalb Ostthüringens | Landesmittel der Brandzahl | 0,1 / 0,6 / 0,3 (`brandzahl-landesgewichte`) |

## Schnee- und Eisbruch, Esche, Spätfrost

| Größe | Bedarf | Überbrückung |
|---|---|---|
| Anteil des Holzbodens in 350–900 m Höhe | Schadfläche großer Schneebrüche | 0,5 (`schnee-gefaehrdeter-flaechenanteil`) |
| Faktoren Baumhöhe, Lage, Laubholz, h/d | Verteilung im Bestand | `schnee-*` |
| Mittleres Schneebruchgewicht des Landesmittels | Bezug der Grundlast | 0,5 (`schnee-gewicht-landesmittel`) |
| Häufigkeit von Eisanhang (Raureif, Eisregen) getrennt von Schnee | eigener Ereignistyp | nicht getrennt |
| Eschenanteil innerhalb der Artengruppe ALH | Esche im Kern als eigene Art | Kennzeichen `baumart: 'esche'` am Baum |
| Wirkung vernässter Standorte auf das Eschentriebsterben (Zahl) | Standortfaktor | 1,5 (`esche-faktor-vernaesst`) |
| Schadanteil Spätfrost je Bestand | Spätfrost als Abgang | nur Schnittstelle; Extremjahr 1/30 als Meldung (`spaetfrost-extremjahr`, Schätzung) |
| Frosthärte der Nadelbäume nach Austrieb | Spätfrostschwelle | keine (`spaetfrost-schwelle-art`) |
| Schadholz je ha im Schneebruch April 1980 | Schwere je getroffenem Bestand | Wert von 1981, 180 fm/ha (`nassschnee-typen`) |
| Zuordnung Tagesklasse (Nassschnee, Böe) → Landesereignis | Ereignisse aus Tageswerten | Stand 6: umgekehrt gelöst, das Jahresereignis setzt den Tag (`tageswetter-ereignistage`) |

## Nonne, mittelstarker Sturm

| Größe | Bedarf | Überbrückung |
|---|---|---|
| Gefährdeter Anteil der Fichtenfläche | Trefferwahrscheinlichkeit im Fraßjahr | 0,1 (`nonne-ablauf`) |
| Verlauf ohne Bekämpfung, Lichtfraß-Zuwachsverlust | Folgejahre, Zuwachs | ein Fraßjahr, Lichtfraß ohne Wirkung (`nonne-ablauf`) |
| Verteilung mittelstarker Stürme auf Bestände | Schadbild | Zuschlag auf die Grundlast, erwartungstreu (`sturm-grundlast-mittelsturm`) |

## Allgemein

| Größe | Bedarf | Überbrückung |
|---|---|---|
| Derbholzformzahl ohne Kern | Notbehelf für Volumen | 0,5 (`formzahl-ersatz`), nur ohne Volumenfunktion des Kerns |
