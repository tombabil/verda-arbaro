---
titel: Beschaffungsliste – Literatur, die dem Projekt noch fehlt
thema: beschaffungsliste
status: offen
stand: 2026-12-25
geltung: Deutschland, Schwerpunkt Thüringen
quellen: []
---

# Beschaffungsliste

Diese Liste nennt alle Werke, die für die Wissensbasis gebraucht werden, dem Projekt aber noch nicht im Volltext vorliegen. Sie ist als Arbeitsliste für die Beschaffung gedacht: über Bibliothek, Fernleihe, Buchhandel oder einen Abruf von Hand. Je Eintrag steht genau ein Werk.

**Maschinenlesbare Fassung.** Stammdatei ist `wissen/beschaffungsliste.json` (eine Liste von Objekten, ein Werk je Objekt, mit Autoren, Titel, Fundstelle, DOI, ISBN, Webadressen, Hindernis, Suchzeichenfolge und Nachweisstatus). Diese Seite wird daraus mit `werkzeuge/baue_beschaffungsliste.py` erzeugt und nicht von Hand bearbeitet.

**Regel.** Die Liste wird nach jeder Recherche fortgeschrieben. Neue Lücken kommen hinzu; beschaffte und ausgewertete Werke werden gestrichen und erhalten einen Quellensteckbrief unter `quellen/`. Inhaltliche offene Fragen stehen weiter in `nachrecherche.md`; hier steht nur, was zu beschaffen ist.

**Stand:** 25.12.2026.

## Zählung

**Werke gesamt: 881**, davon 298 mit Vorrang; 372 mit DOI, 84 mit ISBN, 136 mit freier Fassung.

| Abschnitt | Werke | davon Vorrang |
|---|---:|---:|
| Waldbau, Dauerwald und Plenterwald | 55 | 15 |
| Wachstum, Ertrag, Standort und Relief | 37 | 8 |
| Boden, Wasser und Kohlenstoff | 44 | 14 |
| Störungen: Käfer, Sturm, Dürre, Klima | 61 | 22 |
| Wild, Jagd, Verbiss und Schäle | 253 | 108 |
| Wolf, Luchs, Muffelwild und weitere Wildarten | 92 | 35 |
| Vögel, Klanglandschaft und akustisches Monitoring | 25 | 5 |
| Arten, Totholz, Naturschutz und Rewilding | 129 | 40 |
| Recht, Betrieb, Ökonomie und Holzernte | 107 | 18 |
| Amtliche Dokumente, Daten und Landesrecht | 78 | 33 |

| Nachweis | Werke |
|---|---:|
| verifiziert | 483 |
| teilweise bestätigt | 303 |
| unbestätigt | 95 |

| Hindernis | Werke |
|---|---:|
| Bezahlschranke | 278 |
| nur gedruckt | 188 |
| frei, von Hand abrufbar | 291 |
| nicht veröffentlicht | 60 |
| Zugang ungeklärt | 64 |

| Typ | Werke |
|---|---:|
| amtlich | 122 |
| bericht | 85 |
| buch | 88 |
| buchkapitel | 21 |
| datensatz | 20 |
| dissertation | 22 |
| sonstiges | 50 |
| zeitschriftenartikel | 473 |

## Legende

Jeder Eintrag nennt die vollständige Zitierangabe, darunter die Kennungen (DOI, ISBN, ISSN, DNB-Katalog, Fundort, freie Fassung), das Hindernis, den Zweck, den Nachweisstatus, gegebenenfalls eine Anmerkung, eine fertige Suchzeichenfolge und die Kennung in der Stammdatei.

**Hindernisse**

- **Bezahlschranke** – Fachartikel oder Verlagswerk, online nur gegen Entgelt oder über eine Bibliothekslizenz.
- **nur gedruckt** – Buch, Heft oder graue Literatur ohne Online-Fassung.
- **frei, von Hand abrufbar** – frei zugänglich, aber hinter einer Zugangsprüfung (Captcha, Bot-Schutz) oder zeitweise nicht erreichbar; ein Abruf im Browser sollte genügen.
- **nicht veröffentlicht** – internes oder nur auf Anfrage erhältliches Dokument.
- **Zugang ungeklärt** – Werk oder Bezugsweg noch nicht ermittelt.

**Nachweis**

- **verifiziert** – Titel, Autoren, Jahr und Fundstelle an verlässlicher Stelle bestätigt (Crossref, Deutsche Nationalbibliothek, Verlag, Inhaltsverzeichnis, Behördenseite).
- **teilweise bestätigt** – das Werk ist nachgewiesen, einzelne Angaben (Heft, Seiten, Auflage, genaue Zuordnung) sind noch offen.
- **unbestätigt** – nicht nachgewiesen; die Angabe stammt aus zweiter Hand und ist vor der Bestellung zu prüfen.

## 1. Vorrang

Diese Werke bringen für die erste Thüringer Fassung den größten Nutzen. Sie stehen weiter unten nicht noch einmal.

### Waldbau, Dauerwald und Plenterwald

- **Balandier, Philippe; Marquier, André; Perret, Sandrine; Collet, Catherine; Courbaud, Benoît (2010):** Comment estimer la lumière dans le sous-bois forestier à partir des caractéristiques dendrométriques des peuplements. *Rendez-vous techniques ONF*: 52–58.
  freie Fassung <https://hal.inrae.fr/hal-02642817v1/document>
  Hindernis: frei, von Hand abrufbar (Volltext im Repositorium HAL INRAE (hal-02642817), automatischer Abruf durch Bot-Prüfung gesperrt; im Browser von Hand abrufbar). Wofür: Gemessene Beziehungen Lichtdurchlass ~ Grundfläche für französische Laub- und Nadelbestände (vermutlich mit Buche, Eiche, Tanne): Koeffizienten b je Baumart als direkter Ersatz bzw. Prüfung des Buchenkoeffizienten 0,146 und des Tannenkoeffizienten im Kern.
  Nachweis: teilweise bestätigt – Literaturangabe in Gaudio-Arbeiten und HAL-Eintrag https://hal.inrae.fr/hal-02642817 (Seite selbst nicht abrufbar, Bot-Prüfung).
  Anmerkung: Heftnummer (vermutlich 27–28) nicht verifiziert.
  Suche: `Balandier Marquier Perret Collet Courbaud 2010 "Comment estimer la lumière dans le sous-bois forestier"` · Kennung: `balandier-2010-licht-sous-bois-dendrometrie`
- **Beloiu Schwenke, Mirela; Schönlau, Valeska; Beierkuhnlein, Carl (2023):** Tree sapling vitality and recovery following the unprecedented 2018 drought in central Europe. *Forest Ecosystems* 10: 100140.
  DOI [10.1016/j.fecs.2023.100140](<https://doi.org/10.1016/j.fecs.2023.100140>) · ISSN 2197-5620 · Fundort <https://doi.org/10.1016/j.fecs.2023.100140> · freie Fassung <https://www.sciencedirect.com/science/article/pii/S2197562023000714>
  Hindernis: frei, von Hand abrufbar (laut Crossref CC BY-NC-ND; automatischer Abruf beim Verlag abgelehnt (HTTP 403)). Wofür: Vitalität und Ausfall junger Bäume je Baumart in den Jahren nach 2018: Grundlage für eine Wirkung von Trockenjahren auf die Verjüngung im Kern.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.fecs.2023.100140.
  Anmerkung: Nur Titel, Autoren und Lizenz geprüft; Inhalt nicht gelesen.
  Suche: `"Tree sapling vitality and recovery following the unprecedented 2018 drought in central Europe" Beloiu Schwenke 2023` · Kennung: `beloiu-schwenke-2023-baeumchen-duerre-2018`
- **Bolte, A. (1999):** Canopy thinning, light climate and distribution of Calamagrostis epigejos (L.) Roth in a Scots pine forest (Pinus sylvestris L.). *Verhandlungen der Gesellschaft für Ökologie 29, 9–18*.
  Hindernis: nur gedruckt (Kein freier Volltext gefunden; Bibliothek). Wofür: Gemessene Lichtschwelle des Land-Reitgrases unter Kiefer.
  Nachweis: teilweise bestätigt – Literaturverzeichnis in Rebele 2014, Tuexenia 34.
  Suche: `"Canopy thinning, light climate" Bolte Verhandlungen Gesellschaft für Ökologie 29` · Kennung: `bolte-1999-landreitgras-lichtklima`
- **Bolte, Andreas; Höhl, M.; Hennig, Petra; Schad, Tobias; Kroiher, Franz; Seintsch, Björn; Englert, Hermann; Rosenkranz, Lydia (2021):** Zukunftsaufgabe Waldanpassung. *AFZ-DerWald*, Heft 4/2021: 12–16.
  Hindernis: Bezahlschranke (Fachzeitschrift, Heftarchiv kostenpflichtig). Wofür: Herleitung der 2,85 Mio. ha Risikobestände (Fichte, Buche), der nötigen Umbaufläche von rund 100.000 ha je Jahr und der Kosten bis 2050 (14–43 Mrd. €), die im Thünen Working Paper 306 nur übernommen werden.
  Nachweis: teilweise bestätigt – Zitiert im UBA-Indikator FW-R-1 (Fußnote 118) und in Thünen Working Paper 306 (Bolte et al. 2026), Literaturverzeichnis.
  Anmerkung: Vornamen teils nicht ermittelt.
  Suche: `"Zukunftsaufgabe Waldanpassung" AFZ-DerWald 4/2021 Bolte` · Kennung: `bolte-2021-zukunftsaufgabe-waldanpassung`
- **Forrester, David I.; Guisasola, Rubén; Tang, Xiaolu; Albrecht, Axel T.; Dong, Tran Lam; le Maire, Guerric (2014):** Using a stand-level model to predict light absorption in stands with vertically and horizontally heterogeneous canopies. *Forest Ecosystems* 1(1).
  DOI [10.1186/s40663-014-0017-0](<https://doi.org/10.1186/s40663-014-0017-0>) · freie Fassung <https://doi.org/10.1186/s40663-014-0017-0>
  Hindernis: frei, von Hand abrufbar (Offen unter CC BY 4.0, aber die Server schließen automatisierten Abruf aus). Wofür: Extinktionskoeffizienten und Lichtaufnahme in Beständen aus Tanne, Fichte und Buche in Südwestdeutschland.
  Nachweis: verifiziert – https://api.crossref.org/works/10.1186/s40663-014-0017-0.
  Suche: `"Using a stand-level model to predict light absorption in stands with vertically and horizontally heterogeneous canopies"` · Kennung: `forrester-2014-light-absorption-stand-model`
- **Gerold, D.; Biehl, R. (1992):** Vergleich zwischen Buchenplenterwald und Buchenbetriebsklasse. *Allgemeine Forstzeitschrift (AFZ)*: 91–94.
  Hindernis: nur gedruckt (Jahrgang 1992 nicht online; Bibliothek oder Fernleihe). Wofür: Zielvorräte und Stammzahlkurven der Thüringer Buchenplenterwälder.
  Nachweis: teilweise bestätigt – Zitiert in Hessenmöller u. a. 2018, Literaturliste laut Crossref https://api.crossref.org/works/10.1080/02827581.2018.1453081.
  Anmerkung: Nur sekundär belegt; Jahrgangsband und Heft der AFZ 1992 nicht ermittelt. Vornamen nicht ermittelt.
  Suche: `"Vergleich zwischen Buchenplenterwald und Buchenbetriebsklasse" Gerold Biehl 1992 AFZ` · Kennung: `gerold-1992-buchenplenterwald-betriebsklasse`
- **Hajek, Peter; Link, Roman M.; Nock, Charles A.; Bauhus, Jürgen; Gebauer, Tobias; Gessler, Arthur (2022):** Mutually inclusive mechanisms of drought-induced tree mortality. *Global Change Biology* 28(10): 3365–3378.
  DOI [10.1111/gcb.16146](<https://doi.org/10.1111/gcb.16146>) · freie Fassung <https://www.biorxiv.org/content/10.1101/2020.12.17.423038>
  Hindernis: frei, von Hand abrufbar (Vorabdruck auf bioRxiv (10.1101/2020.12.17.423038); der Server weist automatisierten Abruf ab). Wofür: Absterben junger Bäume von zwölf Arten im Trockenjahr 2018 in einem Pflanzversuch.
  Nachweis: verifiziert – https://api.crossref.org/works/10.1111/gcb.16146.
  Anmerkung: Weitere Autoren laut Crossref nicht aufgeführt.
  Suche: `"Mutually inclusive mechanisms of drought-induced tree mortality"` · Kennung: `hajek-2022-drought-mortality-ident`
- **Haywood, Andrew; Spiecker, Heinrich (2002):** A Methodology for the Retrospective Analysis of the Releasement Response of Old Aged European Beech Trees. In: von Gadow, Klaus; Nagel, Jürgen; Saborowski, Joachim (Hrsg.): *Continuous Cover Forestry*. Dordrecht, Springer Netherlands, S. 217–230.
  DOI [10.1007/978-94-015-9886-6_17](<https://doi.org/10.1007/978-94-015-9886-6_17>) · ISBN 978-90-481-6035-8 · Fundort <https://doi.org/10.1007/978-94-015-9886-6_17>
  Hindernis: Bezahlschranke (Springer-Buchkapitel). Wofür: Zuwachsreaktion 80–150-jähriger Buchen auf Freistellung in Abhängigkeit von Ausgangsgröße und Alter; Prüfung der Lübecker Aussage, Durchforstung fördere Buchen nur bis etwa 40 cm BHD merklich.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/978-94-015-9886-6_17.
  Anmerkung: Herausgeber des Sammelbands nach Kenntnis, nicht über Crossref geprüft.
  Suche: `Haywood Spiecker 2002 releasement response old aged European beech Continuous Cover Forestry` · Kennung: `haywood-spiecker-2002-freistellung-alte-buchen`
- **Hessenmöller, Dominik; Fritzlar, Dirk; Schulze, Ernst-Detlef (2012):** Buchenplenterwälder in Thüringen. *AFZ-DerWald*, Heft 12/2012: 4–7.
  Hindernis: Bezahlschranke (Fachzeitschrift, Archiv nur für Abonnenten). Wofür: Inventur- und Strukturdaten der Thüringer Buchenplenterwälder.
  Nachweis: teilweise bestätigt – Zitiert in Hessenmöller u. a. 2018, Literaturliste laut Crossref https://api.crossref.org/works/10.1080/02827581.2018.1453081 („Beech selection forests in Thuringia. AFZ-DerWald, 12/2012, p. 4–7“).
  Anmerkung: Deutscher Originaltitel nicht bestätigt; „Buchenplenterwälder in Thüringen“ ist Arbeitstitel, die Sekundärquelle gibt nur eine englische Übersetzung. Heft und Seiten nur sekundär.
  Suche: `Hessenmöller Fritzlar Schulze 2012 AFZ-DerWald Heft 12 Buchenplenterwald Thüringen` · Kennung: `hessenmoeller-2012-buchenplenterwaelder-thueringen`
- **Janßen, Alwin; Hamberger, Joachim; Pretzsch, Hans; Göttlein, Axel; Wolf, Heino; Meyer, Matthias; Profft, Ingolf; Šeho, Muhidin; Mellert, Karl H.; Fussi, Barbara (2024):** sensFORclim – Klimasensitivität von Forstgenressourcen in Deutschland: Hauptbaumarten des (herzynischen) Bergmischwaldes; Schlussbericht zum Vorhaben. Hannover: Technische Informationsbibliothek.
  DOI [10.34657/25425](<https://doi.org/10.34657/25425>) · DNB <https://d-nb.info/1392223156> · Fundort <https://doi.org/10.34657/25425> · freie Fassung <https://oa.tib.eu/renate/handle/123456789/26408>
  Hindernis: frei, von Hand abrufbar (frei im TIB-Repositorium (CC BY-ND)). Wofür: Ergebnisse zu Tannenherkünften (Schalkau, Rumänien, Kalabrien) und zur Thüringer Weißtanne.
  Nachweis: verifiziert – DNB-Katalog (SRU-Abfrage) https://d-nb.info/1392223156; OpenAlex https://api.openalex.org/works/doi:10.34657/25425.
  Anmerkung: Frei abrufbar (Open Access). Förderkennzeichen laut Faktencheck 2218WK14A4 (im Katalog nicht geprüft); Verbund u. a. mit ThüringenForst. Reihenfolge der Mitautoren nach DNB-Datensatz.
  Suche: `"sensFORclim" Schlussbericht Klimasensitivität von Forstgenressourcen 2024 TIB` · Kennung: `janssen-2024-sensforclim-schlussbericht`
- **Leder, Bertram (2017):** Verjüngungspotenzial auf ehemaligen Windwurfflächen – Dokumentation einer 10-jährigen Beobachtungsreihe. *Forstarchiv* 88(3): 136 ff.
  DOI [10.4432/0300-4112-88-136](<https://doi.org/10.4432/0300-4112-88-136>)
  Hindernis: frei, von Hand abrufbar (Vortrags- bzw. Aufsatzfassung laut Suchmaschine unter https://www.wald-und-holz.nrw.de/fileadmin/Waldbau/Sektionstagung_201609/LEDER.pdf; Server am 23. und 25.12.2026 ohne Antwort (Zeitüberschreitung).). Wofür: Zehnjährige Zeitreihe der Dichte und Höhe je Baumart auf Kyrill-Flächen; unabhängige Prüfung der Freiflächen-Verjüngung im Kern.
  Nachweis: teilweise bestätigt – Titel, Heft und DOI aus einem Suchergebnis; DOI bei Crossref nicht verzeichnet.
  Suche: `"Verjüngungspotenzial auf ehemaligen Windwurfflächen" Leder Forstarchiv 88` · Kennung: `leder-2017-verjuengungspotenzial-windwurf`
- **Matula, Radim; Svátek, Martin; Kůrová, Jana; Úradníček, Luboš; Kadavý, Jan; Kneifl, Michal (2012):** The sprouting ability of the main tree species in Central European coppices: implications for coppice restoration. *European Journal of Forest Research* 131(5): 1501–1511.
  DOI [10.1007/s10342-012-0618-5](<https://doi.org/10.1007/s10342-012-0618-5>)
  Hindernis: Bezahlschranke (Es fehlt: der Volltext mit den Ausschlagprozenten (Steckbrief matula-2012-stockausschlag-niederwaldarten beruht nur auf der Kurzfassung). Verlagsseite schließt automatisierten Abruf aus.). Wofür: Ausschlagwahrscheinlichkeit von Eiche, Hainbuche und Linde über dem Stockdurchmesser.
  Nachweis: verifiziert – https://api.crossref.org/works/10.1007/s10342-012-0618-5.
  Suche: `"The sprouting ability of the main tree species in Central European coppices: implications for coppice restoration"` · Kennung: `matula-2012-sprouting-ability-coppices`
- **Rozenbergar, Dušan; Mikac, Stjepan; Anić, Igor; Diaci, Jurij (2007):** Gap regeneration patterns in relationship to light heterogeneity in two old-growth beech–fir forest reserves in South East Europe. *Forestry* 80(4): 431–443.
  DOI [10.1093/forestry/cpm037](<https://doi.org/10.1093/forestry/cpm037>) · ISSN 0015-752X · Fundort <https://doi.org/10.1093/forestry/cpm037>
  Hindernis: Bezahlschranke (Oxford Academic; Kopie im Repositorium der Universität Zagreb hinter Bot-Prüfung). Wofür: Gemessene Lichtverteilung (Hemisphärenfotos) in Lücken und unter geschlossenem Dach der Buchen-Tannen-Urwälder Rajhenavski Rog und Čorkova Uvala; Lichtwerte unter Tannen-Buchen-Schirm für den Tannenkoeffizienten.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1093/forestry/cpm037.
  Suche: `Rozenbergar Mikac Anic Diaci 2007 gap regeneration light heterogeneity beech-fir Forestry` · Kennung: `rozenbergar-2007-luecken-licht-buche-tanne-urwald`
- **Schütz, Jean-Philippe (2001):** Der Plenterwald und weitere Formen strukturierter und gemischter Wälder. Berlin: Parey.
  ISBN 978-3-8263-3347-7 · DNB <https://d-nb.info/961384719>
  Hindernis: nur gedruckt (vergriffen, antiquarisch oder Bibliothek). Wofür: Gleichgewichtstheorie, Plentermodelle und Überführung.
  Nachweis: verifiziert – DNB https://d-nb.info/961384719.
  Suche: `"Der Plenterwald und weitere Formen strukturierter und gemischter Wälder" Schütz 2001 Parey` · Kennung: `schuetz-2001-plenterwald`
- **Šplíchalová, Markéta; Adamec, Zdeněk; Kadavý, Jan; Kneifl, Michal (2012):** Probability model of sessile oak (Quercus petraea (Matt.) Liebl.) stump sprouting in the Czech Republic. *European Journal of Forest Research* 131(5): 1611–1618.
  DOI [10.1007/s10342-012-0628-3](<https://doi.org/10.1007/s10342-012-0628-3>)
  Hindernis: Bezahlschranke (Verlagsseite schließt automatisierten Abruf aus; Volltext nicht geprüft). Wofür: Ausschlagkurve der Traubeneiche nach Alter (31–97 Jahre) und Durchmesser an 862 Stöcken.
  Nachweis: verifiziert – https://api.crossref.org/works/10.1007/s10342-012-0628-3.
  Suche: `"Probability model of sessile oak (Quercus petraea (Matt.) Liebl.) stump sprouting in the Czech Republic"` · Kennung: `splichalova-2012-stump-sprouting-oak`

### Wachstum, Ertrag, Standort und Relief

- **Forrester, David I. (2017):** Specific leaf area, biomass equations and leaf area equations for European tree species.
  DOI [10.17632/4jytx9s44j.1](<https://doi.org/10.17632/4jytx9s44j.1>) · Fundort <https://doi.org/10.17632/4jytx9s44j.1>
  Hindernis: frei, von Hand abrufbar (Mendeley Data, CC BY 4.0; der automatische Abruf liefert nur eine Webseite, im Browser ladbar (Forrester_etal_AppendixA.xlsx)). Wofür: Blattfläche je Baumart aus Durchmesser und Bestandesgrößen; fehlende Umrechnung für das Lichtmodell.
  Nachweis: verifiziert – DataCite https://api.datacite.org/dois/10.17632/4jytx9s44j.1.
  Suche: `Forrester_etal_AppendixA.xlsx Mendeley Data 4jytx9s44j` · Kennung: `forrester-2017-blattflaeche-datensatz`
- **Hein, Sebastian; Spiecker, Heinrich (2008):** Crown and tree allometry of open-grown ash (Fraxinus excelsior L.) and sycamore (Acer pseudoplatanus L.). *Agroforestry Systems* 73(3): 205–218.
  DOI [10.1007/s10457-008-9145-2](<https://doi.org/10.1007/s10457-008-9145-2>)
  Hindernis: Bezahlschranke (Springer, laut OpenAlex nicht frei (closed)). Wofür: Kronenansatzhöhe, Kronenanteil und Kronenbreite des Bergahorns aus BHD und Höhe (freistehende Bäume); einzige gefundene artspezifische Kronenansatzfunktion für Bergahorn außerhalb von TreeGrOSS, für die Artvorlage Bergahorn.
  Nachweis: verifiziert – OpenAlex https://api.openalex.org/works/doi:10.1007/s10457-008-9145-2.
  Anmerkung: Freistehende Bäume; Übertragung auf Bestandesbäume prüfen.
  Suche: `"Crown and tree allometry of open-grown ash" Hein Spiecker Agroforestry Systems 2008` · Kennung: `hein-spiecker-2008-kronen-esche-bergahorn`
- **Hülsmann, Lisa; Bugmann, Harald; Cailleret, Maxime; Brang, Peter (2018):** How to kill a tree: empirical mortality models for 18 species and their performance in a dynamic forest model: Supporting Information, Appendix S1 (Tab. S2–S6, Abb. S1–S6) sowie Appendix S2 und S3. Ecological Applications 28(2). S. 522–540.
  DOI [10.1002/eap.1668](<https://doi.org/10.1002/eap.1668>) · Fundort <https://esajournals.onlinelibrary.wiley.com/doi/full/10.1002/eap.1668>
  Hindernis: frei, von Hand abrufbar (Es fehlt: Anhang S1 mit den Koeffizienten der Mortalitätsmodelle (Steckbrief huelsmann-2018-mortalitaetsmodelle-18-arten beruht auf dem Haupttext). Zusatzmaterial nur auf der Verlagsseite (Wiley); sie verweigerte am 21.12.2026 den automatisierten Abruf (HTTP 403).). Wofür: Artweise Koeffizienten (Tab. S4) der logistischen Einzelbaum-Mortalitätsmodelle aus ln(BHD) und relativem Grundflächenzuwachs für 18 Arten, darunter Buche, Fichte, Tanne, Eiche, Esche, Hainbuche – Kern der Sterbefunktion im Einzelbaummodell. Lizenz des Zusatzmaterials prüfen; bei Verlags-Copyright nur Form und Einzelwerte übernehmbar.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1002/eap.1668; Hinweis auf Supporting Information im Artikel S. 540.
  Suche: `"How to kill a tree" Hülsmann 2018 eap1668 Appendix S1 Supporting Information` · Kennung: `huelsmann-2018-mortalitaetsmodelle-anhang-s1`
- **Schorn, Markus Erhard; Bauhus, Jürgen; Wirth, Christian; Rüger, Nadja (2026):** Repeated large-scale forest inventory data from an unmanaged European beech forest at Hainich National Park, Germany (Datensatz).
  freie Fassung <https://hdl.handle.net/21.11116/0000-0013-7F1B-0>
  Hindernis: frei, von Hand abrufbar (Ablage bei der Max-Planck-Gesellschaft weist automatische Abrufe ab (403)). Wofür: Einzelbaumdaten der 28-ha-Fläche für eigene Auswertung: Mortalität, Einwuchs, Totholzzustand.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1038/s41597-026-08215-x.
  Anmerkung: Kennung nur aus einem Suchtreffer bekannt; beim Laden prüfen Datensatz, nicht der gleichnamige Artikel (schorn-2026-hainich-wiederholungsinventur).
  Suche: `"Hainich" "Repeated large-scale forest inventory data" Schorn 2026` · Kennung: `schorn-2026-hainich-inventur-datensatz`
- **Schorn, Markus Erhard; Bauhus, Jürgen; Wirth, Christian; Rüger, Nadja (2026):** Repeated large-scale forest inventory data from an unmanaged European beech forest at Hainich National Park, Germany. *Scientific Data* 13(1): Artikel 1247.
  DOI [10.1038/s41597-026-08215-x](<https://doi.org/10.1038/s41597-026-08215-x>) · ISSN 2052-4463 · freie Fassung <https://www.nature.com/articles/s41597-026-08215-x>
  Hindernis: frei, von Hand abrufbar (frei (CC BY 4.0), aber robots.txt des Verlags schließt automatische Abrufe aus). Wofür: Sterberaten nach Baumart und Durchmesser vor und nach der Dürre in einem Thüringer Buchennaturwald; stehend oder liegend, ganz oder gebrochen: Eichung von Mortalität und Totholzbildung.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1038/s41597-026-08215-x.
  Anmerkung: Der zugehörige Datensatz ist ein eigener Eintrag (schorn-2026-hainich-inventur-datensatz).
  Suche: `"Hainich" "Repeated large-scale forest inventory data" Schorn 2026` · Kennung: `schorn-2026-hainich-wiederholungsinventur`
- **Schwanecke, Walther (1994):** Merkmalstabellen für Haupt- und Lokalbodenformen der forstlichen Standortserkundung in den Standortsregionen Mittelgebirge und Hügelland der ostdeutschen Länder (Bodenformenkatalog). Weimar.
  Hindernis: nur gedruckt (275 Seiten). Wofür: Bodenmerkmale, Nährkraft- und Substratfeuchtestufe je Lokalbodenform der Thüringer Standortskarte.
  Nachweis: teilweise bestätigt – Zitiert in Petzold u. a. 2016, https://publikationen.ub.uni-frankfurt.de/files/45438/petzold_et_al_2016_mittelgebirge.pdf.
  Suche: `Schwanecke 1994 Merkmalstabellen Lokalbodenformen Mittelgebirge Hügelland Weimar` · Kennung: `schwanecke-1994-merkmalstabellen`
- **Thüringer Landesamt für Bodenmanagement und Geoinformation (TLBG) (2026):** README Höhendaten 2020–2025 (Begleitdatei zum Download von DGM1 und DOM1).
  freie Fassung <https://geoportal.geoportal-th.de/hoehendaten/Uebersichten/README_Hoehendaten_2020-2025.pdf>
  Hindernis: frei, von Hand abrufbar (Server lieferte am 23.12.2026 nur eine Ausfallseite). Wofür: Rasterweite, Kachelgröße, Höhengenauigkeit und Flugjahre des DGM1.
  Nachweis: teilweise bestätigt – Suchtreffer, Datei selbst nicht gelesen.
  Anmerkung: Ergänzt den vorhandenen Eintrag tlbg-laufend-dgm1-beschreibung um die genaue Adresse.
  Suche: `README_Hoehendaten_2020-2025.pdf Geoportal Thüringen` · Kennung: `tlbg-2026-readme-hoehendaten-2020-2025`
- **VEB Forstprojektierung Potsdam (1974):** Anweisung für die forstliche Standortserkundung in der DDR (Standortserkundungs-Anweisung SEA 74).
  Hindernis: nur gedruckt. Wofür: Definition der Feuchte- und Nährkraftstufen und der reliefbedingten Stufen für Mittelgebirge und Hügelland; gilt in Thüringen weiter.
  Nachweis: teilweise bestätigt – Zitiert in Petzold u. a. 2016, https://publikationen.ub.uni-frankfurt.de/files/45438/petzold_et_al_2016_mittelgebirge.pdf.
  Anmerkung: Nur über Literaturverzeichnisse belegt.
  Suche: `"Standortserkundungsanweisung" "SEA 74" VEB Forstprojektierung Potsdam 1974` · Kennung: `vebforstprojektierung-1974-sea-74`

### Boden, Wasser und Kohlenstoff

- **Aljes, Maria; Küchler, Philipp (2024):** Waldmoore in Hessen (Abschlussbericht). Nordwestdeutsche Forstliche Versuchsanstalt.
  Hindernis: Zugang ungeklärt (Adresse https://www.nw-fva.de/fileadmin/nwfva/publikationen/pdf/Abschlussbericht_Waldmoore-in-Hessen.pdf liefert 404. Auch die Publikationsseite der NW-FVA nennt ihn nicht (25.12.2026); laut Suchauszug Aljes, Küchler, Schmidt (2023), 50 S. Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.). Wofür: Stückkosten von Stauen und Plomben, Bauweisen, Wasserstände in Mittelgebirgsmooren.
  Nachweis: unbestätigt.
  Suche: `auf nw-fva.de nach „Waldmoore in Hessen“ suchen oder dort anfragen` · Kennung: `nw-fva-waldmoore-hessen-abschlussbericht`
- **Badoux, Alexandre; Jeisy, Michel; Kienholz, Hans; Lüscher, Peter; Weingartner, Rolf; Witzig, Jonas; Hegg, Christoph (2006):** Influence of storm damage on the runoff generation in two sub-catchments of the Sperbelgraben, Swiss Emmental. *European Journal of Forest Research* 125(1): 27–41.
  DOI [10.1007/s10342-005-0102-6](<https://doi.org/10.1007/s10342-005-0102-6>)
  Hindernis: frei, von Hand abrufbar (Freie Fassung im Repositorium der Universität Bern hinter einer Bot-Prüfung; nicht automatisch abrufbar). Wofür: Gemessene Abflussbildung nach Sturmschaden (Lothar) im klassischen Emmentaler Waldvergleichsgebiet; Wirkung von Windwurf und Räumung auf Hochwasser.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10342-005-0102-6.
  Suche: `"Influence of storm damage on the runoff generation" Sperbelgraben Badoux` · Kennung: `badoux-2006-sturmschaden-sperbelgraben`
- **Bring, Arvid; Thorslund, Josefin; Rosén, Lars; Tonderski, Karin; Åberg, Charlotte; Envall, Ida; Laudon, Hjalmar (2022):** Effects on groundwater storage of restoring, constructing or draining wetlands in temperate and boreal climates: a systematic review. *Environmental Evidence* 11(1): 38.
  DOI [10.1186/s13750-022-00289-5](<https://doi.org/10.1186/s13750-022-00289-5>) · ISSN 2047-2382 · freie Fassung <https://doi.org/10.1186/s13750-022-00289-5>
  Hindernis: frei, von Hand abrufbar (frei lesbar, automatischer Abruf durch robots.txt untersagt). Wofür: Gemessene Grundwasseranhebung nach Grabenverschluss in Abhängigkeit vom Abstand; Trennung nach Torf und Mineralboden.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1186/s13750-022-00289-5.
  Suche: `Zusammenfassung, Ergebnisteil und Zusatzdateien; nach „mineral soil“ suchen` · Kennung: `bring-2022-feuchtgebiete-grundwasser`
- **Deutsche Vereinigung für Wasserwirtschaft, Abwasser und Abfall (DWA), Arbeitsgruppe HW-4.3 „Dezentraler Hochwasserschutz“ (2015):** Merkblatt DWA-M 550: Dezentrale Maßnahmen zur Hochwasserminderung. Hennef: DWA.
  ISBN 978-3-88721-262-9 · DNB <https://d-nb.info/1078444129>
  Hindernis: Bezahlschranke (Kostenpflichtiges Regelwerk (Ladenpreis laut DNB 97 €); laut DNB auch eine Ausgabe 2022 (IDN 1270400584)). Wofür: Deutsches Regelwerk mit Wirksamkeitseinschätzung dezentraler Maßnahmen einschließlich Wald und Wegen; Abgleich der Schwellenwerte (2–3 mm).
  Nachweis: verifiziert – DNB SRU-Abfrage, IDN 1078444129 und 1270400584.
  Suche: `DWA-M 550 Dezentrale Maßnahmen zur Hochwasserminderung` · Kennung: `dwa-2015-m550-dezentrale-hochwasserminderung`
- **Forstliche Versuchs- und Forschungsanstalt Baden-Württemberg (FVA) (o. J.):** Auswertung der Bodenzustandserhebung BZE II Baden-Württemberg zu Verformungs- und Befahrungsschäden der Waldböden (Bericht oder Fachartikel, Titel nicht ermittelt).
  Hindernis: Zugang ungeklärt (Originalveröffentlichung der Zahl „nur etwa ein Drittel frei von Verformungsschäden“ nicht gefunden. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Anteil verformter Waldböden im Original mit Methode und Definition prüfen (FC-V17, Behauptung „70 % kaputt gefahren“); Startwert für Altschäden im Bodenmodell.
  Nachweis: unbestätigt.
  Anmerkung: Zitiert in hartmann-2017-aktive-regeneration-bodenschaeden (Einleitung). Verwandt, aber nicht gleich: vonwilpert-2006-soil-compaction-recovery steht bereits auf der Liste.
  Suche: `BZE II Baden-Württemberg Verformung Befahrung Anteil Waldboden FVA Schäffer von Wilpert` · Kennung: `fva-bw-bze2-verformungsschaeden-waldboeden`
- **Nordwestdeutsche Forstliche Versuchsanstalt (2025):** Auswirkungen einer klimaangepassten Baumartenwahl auf die Grundwasserneubildungsmenge (KliBW-GW), Abschlussbericht.
  Hindernis: Zugang ungeklärt (Unter der bekannten Adresse der NW-FVA nicht abrufbar (Seite nicht gefunden); Projekt 01.12.2021–30.11.2024. Laut Suchauszug Schlussbericht Mai 2025, Förderkennzeichen 2220WK39A4; die Datei lieferte am 25.12.2026 HTTP 404. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Gemessene Transpiration und Tiefensickerung von Douglasie, Kiefer, Buche, Fichte, Stiel- und Roteiche; Grundwasserneubildung nach Baumart.
  Nachweis: teilweise bestätigt – Projektname und Laufzeit in den Vortragsfolien https://www.nw-fva.de/fileadmin/nwfva/news/aktuelles/pdf/2024_Vortrag_WuWTagung_Fleck.pdf.
  Anmerkung: Titel aus den Vortragsfolien; Erscheinen des Berichts nicht bestätigt.
  Suche: `KliBW-GW Abschlussbericht NW-FVA Grundwasserneubildung Baumartenwahl` · Kennung: `nwfva-2025-klibw-gw-abschlussbericht`
- **Salmivaara, Aura; Launiainen, Samuli; Perttunen, Jari; Nevalainen, Paavo; Pohjankukka, Jonne; Ala-Ilomäki, Jari; Sirén, Matti; Laurén, Ari; Tuominen, Sakari; Uusitalo, Jori; Pahikkala, Tapio; Heikkonen, Jukka; Finér, Leena (2020):** Towards dynamic forest trafficability prediction using open spatial data, hydrological modelling and sensor technology. *Forestry: An International Journal of Forest Research* 93(5): 662–674.
  DOI [10.1093/forestry/cpaa010](<https://doi.org/10.1093/forestry/cpaa010>)
  Hindernis: frei, von Hand abrufbar (Verlagsseite und Universitätsrepositorium (Turku, Luke) hinter Bot-Prüfung; nicht automatisch abrufbar). Wofür: Tagesgenaue Spurtiefenkarte (16-m-Raster) aus hydrologischem Bodenfeuchtemodell, Bestandes- und Geländedaten; Vorlage für die Kopplung Tageswetter → Bodenfeuchte → Befahrbarkeit in der Simulation.
  Nachweis: verifiziert – Crossref, https://api.crossref.org/works/10.1093/forestry/cpaa010.
  Suche: `"Towards dynamic forest trafficability prediction" Salmivaara 2020 Forestry` · Kennung: `salmivaara-2020-dynamic-trafficability`
- **Schulze, G. (1997):** Anweisung für die forstliche Standortserkundung in den Wäldern des Landes Mecklenburg-Vorpommern: SEA 95, Teil A – Standortsformen, Teil B – Praktisches Arbeitsverfahren, Teil C – Forstliche Auswertung und Teil D – Bodenformenkatalog. Landesamt für Forstplanung Mecklenburg-Vorpommern. Malchin: Landesamt für Forstplanung Mecklenburg-Vorpommern.
  DNB <https://d-nb.info/1075469783>
  Hindernis: nur gedruckt (Dienstanweisung, nur in Bibliotheken). Wofür: Definitionen der Nährkraft- und Feuchtestufen des ostdeutschen Standortserkundungsverfahrens.
  Nachweis: verifiziert – DNB https://d-nb.info/1075469783.
  Anmerkung: Die SEA 95 gilt für das nordostdeutsche Tiefland (Mecklenburg-Vorpommern), nicht für Thüringen; brauchbar nur für die gemeinsamen Grundbegriffe des ostdeutschen Verfahrens. Für Thüringen ist die Mittelgebirgsanleitung maßgeblich (siehe Kartieranleitung).
  Suche: `"SEA 95" Standortserkundung Anweisung Schulze Malchin` · Kennung: `schulze-1997-sea-95`
- **Schwärzel, Kai; Menzer, Alexander; Clausnitzer, Falko; Spank, Uwe; Häntzschel, Janet; Grünwald, Thomas; Köstner, Barbara; Bernhofer, Christian; Feger, Karl-Heinz (2009):** Soil water content measurements deliver reliable estimates of water fluxes: A comparative study in a beech and a spruce stand in the Tharandt forest (Saxony, Germany). *Agricultural and Forest Meteorology* 149(11): 1994–2006.
  DOI [10.1016/j.agrformet.2009.07.006](<https://doi.org/10.1016/j.agrformet.2009.07.006>)
  Hindernis: Bezahlschranke (Verlagsfassung kostenpflichtig; eine Repositoriumskopie lag hinter einem Cloudflare-Schutz). Wofür: Gemessener Wasserhaushalt Buche gegen Fichte im sächsischen Mittelgebirge (Tharandter Wald), Thüringen nah; Interzeption, Sickerung.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.agrformet.2009.07.006.
  Suche: `Schwärzel 2009 Tharandt beech spruce water fluxes` · Kennung: `schwaerzel-2009-buche-fichte-tharandt`
- **Schüler, Gebhard; Müller, Eva Verena (2023):** Bedeutung des Wasserrückhaltes im Wald für die Risikovorsorge gegen die Entstehung von Sturzfluten und für eine nachhaltigere Grundwasserneubildung. *Der Dauerwald*, Heft 67: 22–32.
  Hindernis: nur gedruckt (Mitgliederzeitschrift der ANW; kein freies PDF gefunden. Seitenangabe uneinheitlich (S. 22–32 bzw. 22–31).). Wofür: Primärquelle für die viel zitierten Pfälzerwald-Werte (Gassen bis +126 %, Wege +36 % Oberflächenabfluss) und Empfehlungen zur wasserfreundlichen Erschließung.
  Nachweis: teilweise bestätigt – Zitiert in Runkel 2025, Der Dauerwald 71, Literatur S. 19, und in Puhlmann 2023, Wasserwirtschaft 11/2023 (Literatur); kein Katalognachweis gefunden.
  Suche: `"Der Dauerwald" 67 Schüler Müller 2023 Wasserrückhalt Sturzfluten` · Kennung: `schueler-mueller-2023-dauerwald-67-wasserrueckhalt`
- **Tempel, Michael (2006):** Abflussverhalten kleiner, forstlich genutzter Bacheinzugsgebiete am Beispiel des Einzugsgebietes des Oberen Gräfenbaches im Soonwald/Hunsrück. Dissertation, Johannes Gutenberg-Universität Mainz.
  freie Fassung <https://openscience.ub.uni-mainz.de/bitstream/20.500.12030/2392/1/402.pdf>
  Hindernis: frei, von Hand abrufbar (Repositorium liefert bei automatischem Abruf nur eine Skriptseite statt der PDF-Datei; im Browser vermutlich frei). Wofür: Belegt laut Seibert und Auerswald 2020, dass Wege und Wegseitengräben im Wald den Abfluss stärker prägen als die Bestandeszusammensetzung; Messungen vor und nach Grabenrückbau.
  Nachweis: teilweise bestätigt – Literaturliste Seibert und Auerswald 2020, Kap. 6, Nr. 67 (doi:10.1007/978-3-662-61033-6); Repositoriumseintrag Universität Mainz (Titelblatt über Suchmaschine gesichtet).
  Suche: `Tempel 2006 Abflussverhalten Gräfenbach Soonwald Dissertation Mainz` · Kennung: `tempel-2006-diss-graefenbach-soonwald`
- **Tong, Cheuk Hei Marcus; Nilsson, Mats B.; Drott, Andreas; Peichl, Matthias (2022):** Drainage Ditch Cleaning Has No Impact on the Carbon and Greenhouse Gas Balances in a Recent Forest Clear-Cut in Boreal Sweden. *Forests* 13(6): 842.
  DOI [10.3390/f13060842](<https://doi.org/10.3390/f13060842>) · ISSN 1999-4907 · freie Fassung <https://doi.org/10.3390/f13060842>
  Hindernis: frei, von Hand abrufbar (frei lesbar, der Verlag weist automatische Abrufe ab (403)). Wofür: Gemessene Grundwasserabsenkung durch Grabenräumung auf Mineralboden, also der Umkehrfall zum Grabenverschluss.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.3390/f13060842.
  Suche: `Ergebnisteil „water table“` · Kennung: `tong-2022-grabenraeumung-kahlflaeche`
- **Wenzel, Robert; Reinhardt-Imjela, Christian; Schulte, Achim; Bölscher, Jens (2014):** The potential of in-channel large woody debris in transforming discharge hydrographs in headwater areas (Ore Mountains, Southeastern Germany). *Ecological Engineering* 71: 1–9.
  DOI [10.1016/j.ecoleng.2014.07.004](<https://doi.org/10.1016/j.ecoleng.2014.07.004>)
  Hindernis: Bezahlschranke (Elsevier; laut OpenAlex keine freie Fassung). Wofür: Einzige Feldmessung mit künstlicher Hochwasserwelle zu Totholz im Bach in einem Mittelgebirge nahe Thüringen (Spitzenminderung etwa 2 %, sekundär).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.ecoleng.2014.07.004; OpenAlex W2164947162 (closed).
  Suche: `Wenzel 2014 large woody debris Ore Mountains hydrograph` · Kennung: `wenzel-2014-grossholz-erzgebirge-ganglinien`
- **Winter, Carolin; Müller, Sarina; Kattenborn, Teja; Stahl, Kerstin; Szillat, Kathrin; Weiler, Markus; Schnabel, Florian (2025):** Forest Dieback in Drinking Water Protection Areas—A Hidden Threat to Water Quality. *Earth's Future*, Heft 13, e2025EF006078.
  DOI [10.1029/2025EF006078](<https://doi.org/10.1029/2025EF006078>) · freie Fassung <https://doi.org/10.1029/2025EF006078>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY 4.0), die Verlagsseite blockiert aber automatisierte Abrufe (HTTP 403); von Hand im Browser laden). Wofür: Bundesweite Belege, ab welchem Waldverlust das Nitrat im Grundwasser von Trinkwasserschutzgebieten steigt (Schwelle etwa 25 %, Anstieg etwa 5 → 11 mg/l); Auswertung nach Ländern, ggf. Thüringer Schutzgebiete; Regel für die Simulation.
  Nachweis: verifiziert – Crossref-Metadaten zu DOI 10.1029/2025EF006078; Kurzfassung im Abstractband (Steckbrief fva-2026-abstractband-wald-und-wasser, S. 43–44).
  Anmerkung: CC BY 4.0 – nach dem Laden voll verwendbar.
  Suche: `Winter Kattenborn Stahl 2025 Earth's Future forest dieback drinking water protection areas nitrate` · Kennung: `winter-2025-waldsterben-trinkwasserschutzgebiete`

### Störungen: Käfer, Sturm, Dürre, Klima

- **Baier, Ulf (1995):** Massenvermehrung von Lymantria monacha L. in den Fichtenwäldern Thüringens. Landesanstalt für Wald und Forstwirtschaft Gotha. *Mitteilungen der Landesanstalt für Wald und Forstwirtschaft*, Heft 9: 7–16.
  ISSN 0942-475X
  Hindernis: nur gedruckt (Schriftenreihe der Landesanstalt Gotha (Verlag Kirchner), nicht online gefunden; Bibliothek oder Fernleihe). Wofür: Thüringer Primärbericht zur Nonnen-Massenvermehrung 1994/95 (Fraßflächen, Zwangsnutzung, Überwachung); Gegenprüfung der Zahlen im Ereigniseintrag ereignis-nonne-1994-1996.
  Nachweis: teilweise bestätigt – Zitiert in Uhlíková u. a. 2011, Šumarski list 135, S. 482, https://hrcak.srce.hr/file/111440; Reihe in der DNB (ISSN 0942-475X, Gotha: Kirchner, 1993–2001) https://d-nb.info/017033926.
  Anmerkung: Ob Heft 9 im Jahr 1995 erschien, nur sekundär belegt. Inhaltlich wohl ähnlich dem gelesenen Symposiumsbeitrag Baier 1996 (Mitt. BBA 322, S. 145–152); Vorrang deshalb mäßig.
  Suche: `Baier "Massenvermehrung von Lymantria monacha" Fichtenwäldern Thüringens Mitteilungen Landesanstalt Wald Forstwirtschaft Gotha 9 1995` · Kennung: `baier-1995-lymantria-fichtenwaelder-thueringen`
- **Baier, Ulf (1997):** Waldschutzsituation 1996/97 in Thüringen. *AFZ/Der Wald* 52(7): 365–369.
  Hindernis: nur gedruckt (Jahrgang 1997 der AFZ/Der Wald nicht frei online; Bibliothek oder Fernleihe). Wofür: Originalbeleg für die 1996 behandelte Fichtenfläche in Thüringen (171 ha, bisher nur sekundär) und für das Absterben von Fichten-Althölzern in unbehandelten Trinkwasserschutzgebieten; Ende der Gradation.
  Nachweis: teilweise bestätigt – Literaturverzeichnis in Majunke, Möller & Funke 2004, Waldschutz-Merkblatt 52, S. 23, https://forst.brandenburg.de/sixcms/media.php/9/nonne.pdf.
  Anmerkung: Bandzählung 52 für 1997 nicht am Original geprüft; die Sekundärquelle nennt nur Heft 7 (1997).
  Suche: `Baier "Waldschutzsituation 1996/97 in Thüringen" AFZ Der Wald 1997 Heft 7 365` · Kennung: `baier-1997-waldschutzsituation-thueringen`
- **Bozzini, Aurora; Missoni, Michele; Santoiemma, Giacomo; Bernardinelli, Iris; Comino, Rinaldo; Faccoli, Massimo (2026):** Sanitation felling against the European spruce bark beetle: A matter of intensity and forest type. *Agricultural and Forest Entomology* 28(3): 382-397.
  DOI [10.1111/afe.70039](<https://doi.org/10.1111/afe.70039>) · ISSN 1461-9555 · Fundort <https://doi.org/10.1111/afe.70039>
  Hindernis: Bezahlschranke (Es fehlt: der Volltext mit Methode, Tabellen und Streuungsmaßen (Steckbrief bozzini-2026-sanitaerhieb-suedostalpen beruht nur auf der Kurzfassung). Zugang nur über Verlag oder Bibliothekslizenz.). Wofür: Gemessene Wirkungskurve Entnahmequote gegen Folgeschaden.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/afe.70039.
  Suche: `"Sanitation felling against the European spruce bark beetle: A matter of intensity and forest type" Bozzini 2026` · Kennung: `bozzini-2026-sanitaerhieb-suedostalpen`
- **Clasen, C.; Frischbier, N.; Zehner, T. (2008):** Ursachenanalyse zum Schadausmaß des Sturmes „Kyrill“ in Thüringen. *AFZ-DerWald* 63(14): 746–748.
  Hindernis: Bezahlschranke (Fachzeitschrift, Archiv nur für Abonnenten). Wofür: Thüringer Sturmschäden durch Kyrill nach Bestand und Gelände.
  Nachweis: teilweise bestätigt – Als „Clasen et al. 2008“ zitiert bei Arenhövel 2017 (LWF Wissen 80) https://lwg.bayern.de/mam/cms04/waldbau-bergwald/dateien/w80_arenh%C3%B6vel__fichte_in_th%C3%BCringen.pdf.
  Anmerkung: Existenz durch Zitate belegt; Titel, Band, Heft und Seiten aus der bisherigen Liste, nicht an einer Primärstelle bestätigt.
  Suche: `Clasen Frischbier Zehner 2008 AFZ-DerWald Kyrill Thüringen Ursachenanalyse` · Kennung: `clasen-2008-kyrill-thueringen`
- **Demme, [Vorname nicht ermittelt] (1948):** Beitrag zum Forstschutz 1948 in der Sowjetischen Besatzungszone (Originaltitel nicht ermittelt). *Nachrichtenblatt für den Deutschen Pflanzenschutzdienst*, Heft 10/11.
  freie Fassung <https://www.openagrar.de/servlets/MCRFileNodeServlet/openagrar_derivate_00009607/1948_Heft_10-11.pdf>
  Hindernis: frei, von Hand abrufbar (Frei auf OpenAgrar, der Server antwortete am 21.12.2026 aber nicht (Zeitüberschreitung); von Hand herunterladen). Wofür: Jahresmengen der Borkenkäfer- und Sturmholzaufarbeitung im Thüringer Wald 1945–1948, Fläche, Einsatz eines Sonderbeauftragten für forstliche Großschäden; Zeitquelle für ereignis-sturm-borkenkaefer-thueringer-wald-1946.
  Nachweis: teilweise bestätigt – Suchmaschinen-Treffer auf https://www.openagrar.de/servlets/MCRFileNodeServlet/openagrar_derivate_00009607/1948_Heft_10-11.pdf (Text selbst nicht geöffnet).
  Anmerkung: Verfasser laut Suchtreffer „Landforstmeister Demme, Berlin“; Vorname, Titel, Band und Seiten nicht geprüft. Nach dem Suchtreffer: Thüringer Wald 1945 100.000 fm, 1946 145.000 fm aufgearbeitet; bis Ende 1948 rund 2,5 Mio. fm auf etwa 9.500 ha – unbestätigt, nicht verwendet.
  Suche: `Nachrichtenblatt für den Deutschen Pflanzenschutzdienst 1948 Heft 10-11 Demme Forstschutz Thüringer Wald` · Kennung: `demme-1948-forstschutz-sbz-nachrichtenblatt`
- **Fuchs, Jasper M.; v. Bodelschwingh, Hilmar; Lange, Alexander; Paul, Carola; Husmann, Kai (2022):** Quantifying the consequences of disturbances on wood revenues with Impulse Response Functions. *Forest Policy and Economics* 140: 102738.
  DOI [10.1016/j.forpol.2022.102738](<https://doi.org/10.1016/j.forpol.2022.102738>) · Fundort <https://doi.org/10.1016/j.forpol.2022.102738>
  Hindernis: frei, von Hand abrufbar (laut OpenAlex Vorabfassung bei SSRN, https://doi.org/10.2139/ssrn.4011837 (nicht abgerufen)). Wofür: Erlös- und Kostenfaktoren bei Schäden mit regionaler und überregionaler Marktwirkung (HessenForst); der angewandte Kostenfaktor 1,15 stammt daraus.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.forpol.2022.102738.
  Suche: `"Quantifying the consequences of disturbances on wood revenues with Impulse Response Functions" Fuchs 2022` · Kennung: `fuchs-2022-stoerungen-holzerloese`
- **Gardiner, Barry (2021):** Wind damage to forests and trees: a review with an emphasis on planted and managed forests. *Journal of Forest Research* 26(4): 248–266.
  DOI [10.1080/13416979.2021.1940665](<https://doi.org/10.1080/13416979.2021.1940665>) · ISSN 1341-6979 · Fundort <https://doi.org/10.1080/13416979.2021.1940665>
  Hindernis: frei, von Hand abrufbar (laut OpenAlex frei zugänglich (hybrid, Lizenz CC BY-NC-ND); die Verlagsseite lehnte den automatisierten Abruf ab (HTTP 403), nicht umgangen). Wofür: Übersicht kritischer Windgeschwindigkeiten für Wurf und Bruch und Böen-Schadschwellen (ForestGALES, HWIND) als Tagesschwelle für Sturmschäden je Baumart und Höhe.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1080/13416979.2021.1940665; OpenAlex https://api.openalex.org/works/doi:10.1080/13416979.2021.1940665.
  Suche: `Gardiner 2021 "Wind damage to forests and trees" Journal of Forest Research 26(4) 248` · Kennung: `gardiner-2021-wind-damage-review`
- **Gärtner, Sigmund (1987):** Untersuchungen zur Schneebruchgefährdung der Fichtenbestände des Thüringer Waldes in Abhängigkeit vom Standort. Dissertation, Technische Universität Dresden. S. 144, [35] Bl.
  DNB <https://d-nb.info/881330329> · Fundort <https://d-nb.info/881330329>
  Hindernis: nur gedruckt (Dissertation A, TU Dresden 1987, „nicht für den Austausch“; keine Online-Fassung gefunden). Wofür: Primärquelle zum Schneebruch Dezember 1981 im Thüringer Wald: Ablauf (4.–10.12.1981), Schadmenge (5,4 Mio. Efm laut Freise 2005), Gefährdung nach Standort, Höhenlage, Bestand; klärt die Spanne 4–5,4 Mio. im Eintrag ereignis-schneebruch-1980-1981.
  Nachweis: verifiziert – DNB SRU-Katalog, IDN 881330329 (https://d-nb.info/881330329); zitiert bei Freise 2005, S. 23 und Literaturverzeichnis.
  Anmerkung: Ein Exemplar vermutlich in der SLUB Dresden / Bibliothek Tharandt; nicht geprüft.
  Suche: `"Untersuchungen zur Schneebruchgefährdung der Fichtenbestände des Thüringer Waldes" Gärtner 1987 Dresden` · Kennung: `gaertner-1987-schneebruchgefaehrdung-thueringer-wald`
- **Hlásny, Tomáš; Křístek, Štěpán; Holuša, Jaroslav; Trombik, Jiří; Urbaňcová, Naděžda (2011):** Snow disturbances in allochtonous Norway spruce forests: an application of Neural Networks based regression modeling. *Forest Ecology and Management*: 2151–2161.
  Hindernis: Bezahlschranke. Wofür: Schneebruch in Fichtenforsten nach Höhenlage und Bestandesmerkmalen; Grundlage für den Lagefaktor.
  Nachweis: teilweise bestätigt – Literaturverzeichnis in Křístek und Holuša 2014, https://reference-global.com/download/article/10.1515/forj-2015-0003.pdf.
  Anmerkung: Vornamen der letzten beiden Autoren nicht geprüft.
  Suche: `doi oder Titel; Forest Ecology and Management 262(12) 2151–2161` · Kennung: `hlasny-2011-snow-disturbances-spruce`
- **Hoch, Gernot; Schopf, Axel; Weizer, Gerlinde (Hrsg.) (2019):** Der Buchdrucker: Biologie, Ökologie, Management. Wien: Bundesforschungszentrum für Wald (BFW).
  ISBN 978-3-903258-21-1 · DNB <https://d-nb.info/1236225856>
  Hindernis: nur gedruckt (Buch, Bezug über den BFW-Shop). Wofür: Temperaturschwellen, Generationen und Bekämpfung des Buchdruckers.
  Nachweis: verifiziert – DNB https://d-nb.info/1236225856.
  Anmerkung: Autoren laut DNB: Baier, Hoch, Kirisits, Netherer, Schebeck, Schopf, Wegensteiner, Weizer. 2. Auflage 2020, ISBN 978-3-903258-28-0 (DNB https://d-nb.info/1215362560); die neuere Auflage ist vorzuziehen. Gemeint ist das Fachbuch über den Borkenkäfer; nicht zu verwechseln mit buchgeschichtlichen Titeln über das Druckerhandwerk und deren Rezensionen.
  Suche: `"Der Buchdrucker" "Biologie, Ökologie, Management" Hoch Schopf Weizer BFW` · Kennung: `hoch-2019-buchdrucker`
- **Klopčič, Matija; Poljanec, Aleš; Dolinar, Mojca; Kastelec, Damijana; Bončina, Andrej (2020):** Ice-storm damage to trees in mixed Central European forests: damage patterns, predictors and susceptibility of tree species. *Forestry*: 430–443.
  Hindernis: frei, von Hand abrufbar (Es fehlt: der Volltext mit der Definition des Index und den Streuungsmaßen (Steckbrief klopcic-2020-eisbruch-baumarten beruht nur auf der Zusammenfassung). PDF im Repositorium; der Dateipfad ist dort für automatische Abrufe ausgeschlossen.). Wofür: Anfälligkeit gegen Eisanhang je Baumart mit Streuung, Einfluss von Durchmesser, Höhenlage und Eisstärke; gelesen ist nur die Zusammenfassung.
  Nachweis: verifiziert – https://repozitorij.uni-lj.si/IzpisGradiva.php?id=114878.
  Suche: `doi 10.1093/forestry/cpz068` · Kennung: `klopcic-2020-ice-storm-damage`
- **Konôpka, Jozef; Konôpka, Bohdan; Nikolov, Christo; Raši, Rastislav (2007):** Damage to forest stands by snow with regard to altitude in Orava, Pohronie and Kysuce regions. *Lesnícky časopis – Forestry Journal* 53: 173–190.
  Hindernis: nur gedruckt (Zeitschrift des Nationalen Forstzentrums Zvolen; Band 53 im Netz nicht gefunden (25.12.2026).). Wofür: Schneebruch nach Höhenstufen in den Westkarpaten; Höhenverteilung für den Lagefaktor.
  Nachweis: teilweise bestätigt – Literaturverzeichnis in Křístek und Holuša 2014, https://reference-global.com/download/article/10.1515/forj-2015-0003.pdf.
  Anmerkung: Vornamen nicht geprüft; Sprache des Aufsatzes vermutlich slowakisch mit englischer Zusammenfassung.
  Suche: `Konôpka 2007 Lesnícky časopis Forestry Journal 53(3) 173–190 snow altitude Orava` · Kennung: `konopka-2007-snow-damage-altitude`
- **Mulock, Peter; Christiansen, Erik (1986):** The threshold of successful attack by Ips typographus on Picea abies: A field experiment. *Forest Ecology and Management* 14(2): 125–132.
  DOI [10.1016/0378-1127(86)90097-6](<https://doi.org/10.1016/0378-1127(86)90097-6>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/0378-1127(86)90097-6>
  Hindernis: Bezahlschranke (Elsevier, kein freier Volltext gefunden). Wofür: Originalbeleg für die Angriffsdichte (Einbohrungen je m²), ab der Buchdrucker vitale Fichten töten; Grundlage für die Umrechnung in Käfer je Baum (FC-Y02) und die Abwehrschwelle im Simulationsmodell.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/0378-1127(86)90097-6.
  Anmerkung: Wird in den frei gelesenen Arbeiten (Lahr & Krokene 2013, Zhao et al. 2011) für Schwellenwerte zitiert.
  Suche: `"threshold of successful attack" Ips typographus Mulock Christiansen 1986` · Kennung: `mulock-1986-angriffsschwelle-buchdrucker`
- **Nationalparkverwaltung Harz (2021):** Nationalparkplan für den Nationalpark Harz 2021–2030.
  Hindernis: nicht veröffentlicht (Im September 2022 laut niedersächsischen Erhaltungszielen noch in Bearbeitung; eine fertige Fassung wurde nicht gefunden.). Wofür: Zonierung, Borkenkäfermanagement im Sicherungsstreifen, Verlagerung des 500-m-Streifens (FC-Y09), Pflanzungen und Waldentwicklungsziele des Nationalparks Harz (FC-Y04, FC-Y10).
  Nachweis: unbestätigt.
  Anmerkung: Abschnitt passt nicht genau (kein Thüringer Dokument); näher an „amtlich“ als an den übrigen Abschnitten. Dazu gehört die Pressemitteilung des Landes Niedersachsen vom 12.06.2018 zum Sicherungsstreifen. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.
  Suche: `"Nationalparkplan" Nationalpark Harz 2021 2030 Borkenkäfer Managementzone` · Kennung: `nlp-harz-2021-nationalparkplan`
- **Príncipe, Adriana; van der Maaten, Ernst; van der Maaten-Theunissen, Marieke; Struwe, Thomas; Wilmking, Martin; Kreyling, Jürgen (2017):** Low resistance but high resilience in growth of a major deciduous forest tree (Fagus sylvatica L.) in response to late spring frost in southern Germany. *Trees*: 743–751.
  Hindernis: Bezahlschranke. Wofür: Zuwachsverlust der Buche 2011 und Dauer der Erholung, Süddeutschland.
  Nachweis: teilweise bestätigt – Literaturverzeichnis in Meyer u. a. 2023, https://bg.copernicus.org/preprints/bg-2023-139/bg-2023-139.pdf.
  Suche: `doi 10.1007/s00468-016-1505-3` · Kennung: `principe-2017-beech-late-frost`
- **Schreiber, A.; Elmer, W.; Erlbeck, G. (1996):** Die Orkankatastrophe und Borkenkäferkalamität im Thüringer Wald: 1946 - 1956 ; Entstehung, Schadensbewältigung und Wiederbewaldung der Kahlflächenlandschaft im mittleren Thüringer Wald. Landesanstalt für Wald und Forstwirtschaft Gotha. Gotha: Landesanstalt für Wald und Forstwirtschaft. (Mitteilungen der Landesanstalt für Wald und Forstwirtschaft (Sonderdruck)). S. 98 S.
  DNB <https://d-nb.info/953229467>
  Hindernis: nur gedruckt (Kein Digitalisat gefunden; Bibliothek oder Fernleihe). Wofür: Hauptquelle zur Nachkriegskalamität im Thüringer Wald: Datum und Wetterlage des Sturms 1946, Schadholz je Jahr (Abgleich 2 gegen 5 Mio. fm), Schadfläche (26.000 ha), Aufarbeitung, Herkünfte der Wiederaufforstung; für den Eintrag ereignis-sturm-borkenkaefer-thueringer-wald-1946.
  Nachweis: teilweise bestätigt – DNB-Katalog IDN 953229467 (https://d-nb.info/953229467); Autoren, Erscheinungsort Erfurt und 99 S. nach der Literaturliste bei Arenhövel et al. 2017 (LWF Wissen 80, S. 86).
  Anmerkung: DNB nennt Gotha, 98 S., Zeitraum 1946–1956 und keine Verfasser; Arenhövel et al. zitieren Schreiber, Elmer, Erlbeck, Erfurt, 99 S., Zeitraum 1946–1954. Gewidmet dem Andenken des thüringischen Oberlandforstmeisters Dr. Ernst Brückner (laut DNB-Titelaufnahme).
  Suche: `"Orkankatastrophe und Borkenkäferkalamität im Thüringer Wald" 1996 Gotha` · Kennung: `schreiber-1996-orkankatastrophe-thueringer-wald`
- **Schroeder, Martin; Knape, Jonas; Kärvemo, Simon (2025):** Rise and fall of a spruce bark beetle outbreak – Importance of colonisation density and reproductive success. *Forest Ecology and Management* 586: 122695.
  DOI [10.1016/j.foreco.2025.122695](<https://doi.org/10.1016/j.foreco.2025.122695>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2025.122695>
  Hindernis: Bezahlschranke (Es fehlt: der Volltext mit Methode, Tabellen und Streuungsmaßen (Steckbrief schroeder-2025-ausbruch-reproduktion beruht nur auf der Kurzfassung). Zugang nur über Verlag oder Bibliothekslizenz.). Wofür: Töchter je Mutterkäfer je Ausbruchsjahr; Obergrenze der Vermehrung im Käfermodell.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2025.122695.
  Suche: `"Rise and fall of a spruce bark beetle outbreak – Importance of colonisation density and reproductive success" Schroeder 2025` · Kennung: `schroeder-2025-ausbruch-reproduktion`
- **Schroeder, Martin; Knape, Jonas; Kärvemo, Simon (2026):** From drought and storm-felling to bark beetle outbreak – The role of colonisation density and reproductive success in killed trees. *Forest Ecology and Management* 620: 124164.
  DOI [10.1016/j.foreco.2026.124164](<https://doi.org/10.1016/j.foreco.2026.124164>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2026.124164>
  Hindernis: Bezahlschranke (nur Titel bekannt; Zugang nicht geprüft). Wofür: Vermehrung nach Dürre gegen Sturm; Auslöser der Welle 2018.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2026.124164.
  Suche: `"From drought and storm-felling to bark beetle outbreak – The role of colonisation density and reproductive success in killed trees" Schroeder 2026` · Kennung: `schroeder-2026-duerre-sturm-ausbruch`
- **Stadelmann, Catrin; Grottian, Line; Natkhin, Marco; Sanders, Tanja G. M. (2025):** Improving the predictive capacity of the windthrow risk model ForestGALES with long-term monitoring data – A statistical calibration approach. *Forest Ecology and Management* 576: 122389.
  DOI [10.1016/j.foreco.2024.122389](<https://doi.org/10.1016/j.foreco.2024.122389>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2024.122389>
  Hindernis: frei, von Hand abrufbar (laut OpenAlex Open Access unter CC BY (Verlag und OpenAgrar); Verlagsseite lehnte den automatisierten Abruf ab (HTTP 403), das Repositorium OpenAgrar antwortete nicht; nicht umgangen). Wofür: Für Deutschland kalibrierte ForestGALES-Parameter und kritische Windgeschwindigkeiten für Fichte, Buche und Douglasie (Level-II-Daten) als Sturmschwellen im Tagesschritt.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2024.122389; OpenAlex https://api.openalex.org/works/doi:10.1016/j.foreco.2024.122389.
  Suche: `Stadelmann Grottian Natkhin Sanders ForestGALES calibration Forest Ecology and Management 576 122389` · Kennung: `stadelmann-2025-forestgales-kalibrierung`
- **Vošvrdová, N.; Johansson, A.; Turčáni, M.; Jakuš, R.; Tyšer, D.; Schlyter, F.; Modlinger, R. (2023):** Dogs trained to recognise a bark beetle pheromone locate recently attacked spruces better than human experts. *Forest Ecology and Management* 528: 120626.
  DOI [10.1016/j.foreco.2022.120626](<https://doi.org/10.1016/j.foreco.2022.120626>)
  Hindernis: Bezahlschranke (Crossref nennt keine offene Lizenz). Wofür: Direkter Vergleich Spürhund und Mensch bei der Suche nach frisch befallenen Fichten: Trefferquote und Zeitaufwand.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2022.120626.
  Suche: `"Dogs trained to recognise a bark beetle pheromone" 120626` · Kennung: `vosvrdova-2023-spuerhunde-buchdrucker`
- **Wermelinger, Beat (2004):** Ecology and management of the spruce bark beetle Ips typographus—a review of recent research. *Forest Ecology and Management* 202(1–3): 67–82.
  DOI [10.1016/j.foreco.2004.07.018](<https://doi.org/10.1016/j.foreco.2004.07.018>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2004.07.018>
  Hindernis: Bezahlschranke (Elsevier; im Repositorium der WSL (DORA, wsl:2513) nur Metadaten gefunden; eine archivierte Kopie lieferte HTML statt PDF). Wofür: Standardübersicht zu Angriffsschwelle, Ausbreitung, Gegenspielern und Bekämpfung des Buchdruckers; Gegenprüfung von FC-Y01, FC-Y02 und FC-Y14.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2004.07.018.
  Suche: `Wermelinger 2004 "Ecology and management of the spruce bark beetle"` · Kennung: `wermelinger-2004-buchdrucker-review`
- **Wernicke, Jakob (o. J.):** Schlussbericht zum Verbundvorhaben: Bewirtschaftung der Fichte im Mittelgebirge unter Berücksichtigung des aktuellen Wachstumsgangs und Risikoabschätzung.
  Hindernis: frei, von Hand abrufbar. Wofür: Risiko der Fichte im Thüringer Wald nach Höhenlage, auch Schneebruch.
  Nachweis: teilweise bestätigt – Verlinkt in einem Beitrag auf https://www.waldwissen.net.
  Anmerkung: Verfasserangabe und Jahr nicht geprüft.
  Suche: `doi 10.13140/RG.2.2.19056.12804` · Kennung: `wernicke-firis-schlussbericht`

### Wild, Jagd, Verbiss und Schäle

- **Ahrens, M. (1994):** Untersuchungen zur Reproduktion beim Rotwild Cervus elaphus (L. 1758). *Beiträge zur Jagd- und Wildforschung* 19: 57–63.
  Hindernis: nur gedruckt (Unter der üblichen Adresse bei Zobodat nicht vorhanden (404, 23.12.2026).). Wofür: Trächtigkeit nach Alter; Grundlage der deutschen Zuwachsannahmen von 60 bis 80 %.
  Nachweis: teilweise bestätigt – Literaturverzeichnis von Eckhardt und Gärtner 2002, https://www.zobodat.at/pdf/Beitr-Jagd-Wildforschung_27_0157-0163.pdf.
  Suche: `"Untersuchungen zur Reproduktion beim Rotwild Cervus elaphus (L. 1758)" Ahrens 1994` · Kennung: `ahrens-1994-reproduktion-rotwild`
- **Baker, Philip J.; Harris, Stephen (2006):** Does culling reduce fox (Vulpes vulpes) density in commercial forests in Wales, UK? *European Journal of Wildlife Research* 52(2): 99–108.
  DOI [10.1007/s10344-005-0018-y](<https://doi.org/10.1007/s10344-005-0018-y>) · ISSN 1612-4642
  Hindernis: Bezahlschranke. Wofür: Einzige gezielte Studie zur Wirkung von Fuchsbejagung auf die Dichte in Wirtschaftswäldern (Forstbetrieb mit Fuchsbekämpfung vs. ohne): Dichtevergleich und Strecke je Fläche, direkt übertragbar auf das Spielszenario Waldrevier.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10344-005-0018-y.
  Anmerkung: Online erschienen Dezember 2005, Heft 2006.
  Suche: `"Does culling reduce fox" Baker Harris 2006 European Journal of Wildlife Research commercial forests Wales` · Kennung: `baker-harris-2006-fuchsbejagung-wales`
- **Bastianelli, Matteo Luca; von Hoermann, Christian; Kirchner, Katrin; Signer, Johannes; Dupke, Claudia; Henrich, Maik; Wielgus, Elodie; Fiderer, Christian; Belotti, Elisa; Bufka, Luděk; Ciuti, Simone; Dormann, Carsten F.; Kuemmerle, Tobias; Storch, Ilse; Grilo, Clara; Heurich, Marco (2024):** Risk response towards roads is consistent across multiple species in a temperate forest ecosystem. *Oikos* 2024(7): e10433.
  DOI [10.1111/oik.10433](<https://doi.org/10.1111/oik.10433>) · Fundort <https://doi.org/10.1111/oik.10433>
  Hindernis: frei, von Hand abrufbar (Laut Crossref unter CC BY 3.0 frei; das Verlags-PDF verweigert den automatischen Abruf (HTTP 403); nicht in Europe PMC.). Wofür: GPS-Daten von Rotwild, Reh, Schwarzwild und Luchs im Böhmerwald: Meidung von Straßen, Querungszeiten in der Dämmerung, Unterschiede nach Verkehrsaufkommen. Nötig für Querungsraten und Straßenwirkung im Wildmodul (Thema Barrieren), für die keine Rotwild-Zahl vorliegt.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/oik.10433 (Titel, Autoren, Artikelnummer, Lizenz).
  Suche: `"Risk response towards roads is consistent across multiple species" Bastianelli Oikos 2024` · Kennung: `bastianelli-2024-strassen-risiko-huftiere`
- **Bauling, Steffen; Saborowski, Joachim; Rühe, Ferdinand (2013):** Das Rotwild (Cervus elaphus L.) im Solling: Dynamik, Produktivität, Mortalität und Struktur von 1981 bis 1991. *Forstarchiv* 84: 131–143.
  DOI [10.4432/0300-4112-84-131](<https://doi.org/10.4432/0300-4112-84-131>)
  Hindernis: Bezahlschranke (Forstarchiv; laut OpenAlex keine freie Fassung (25.12.2026).). Wofür: Zuwachs und Kälber je Alttier beim Rotwild in einem deutschen Mittelgebirge, abhängig von der Dichte; ersetzt den Verordnungszuwachs von 75 %.
  Nachweis: verifiziert – OpenAlex https://api.openalex.org/works/https://doi.org/10.4432/0300-4112-84-131 (Titel, Autoren, Jahr, Seiten).
  Suche: `"Das Rotwild (Cervus elaphus L.) im Solling: Dynamik, Produktivität, Mortalität und Struktur von 1981 bis 1991" Bauling 2013` · Kennung: `bauling-2013-rotwild-solling-dynamik`
- **Bieber, Claudia; Ruf, Thomas (2005):** Population dynamics in wild boar Sus scrofa: ecology, elasticity of growth rate and implications for the management of pulsed resource consumers. *Journal of Applied Ecology* 42(6): 1203–1213.
  DOI [10.1111/j.1365-2664.2005.01094.x](<https://doi.org/10.1111/j.1365-2664.2005.01094.x>) · freie Fassung <https://onlinelibrary.wiley.com/doi/pdfdirect/10.1111/j.1365-2664.2005.01094.x>
  Hindernis: frei, von Hand abrufbar (Verlagsfassung frei (bronze), automatischer Abruf lieferte Cloudflare-Prüfseite). Wofür: Lebenstafeln (Überleben, Reproduktion) für schlechte/mittlere/gute Bedingungen; Matrixmodell des Wildmoduls; Empfehlung gegen Zufütterung.
  Nachweis: verifiziert – https://api.openalex.org/works/W2122002252.
  Suche: `"Population dynamics in wild boar Sus scrofa: ecology, elasticity of growth rate" Bieber Ruf 2005` · Kennung: `bieber-ruf-2005-populationsdynamik-wildschwein`
- **Bojarska, Katarzyna; Gerber, Nina; Herzog, Sven; Isselstein, Johannes; Meißner, Marcus; Riesch, Friederike; Signer, Johannes; van Beeck Calkoen, Suzanne; Zetsche, Maria; Balkenhol, Niko (2024):** Red deer responses to drive hunts are related to habitat and landscape characteristics. *The Journal of Wildlife Management* 88(5): e22583.
  DOI [10.1002/jwmg.22583](<https://doi.org/10.1002/jwmg.22583>) · ISSN 0022-541X
  Hindernis: frei, von Hand abrufbar (laut OpenAlex frei lizenziert (CC BY), der Verlagsserver verweigert aber automatische Abrufe (HTTP 403)). Wofür: Anteil besenderter Rothirsche, die während großer Drückjagden (63 Jagden, im Mittel 18,8 km²) in der Treibfläche blieben oder sie verließen; Anlaufquote Rotwild für das Streckenmodell der Gesellschaftsjagd.
  Nachweis: verifiziert – Crossref, https://api.crossref.org/works/10.1002/jwmg.22583.
  Suche: `"Red deer responses to drive hunts are related to habitat and landscape characteristics"` · Kennung: `bojarska-2024-rotwild-drueckjagd-habitat`
- **Borkowski, Jakub (2001):** Flight behaviour and observability in human-disturbed sika deer. *Acta Theriologica* 46: 195–206.
  DOI [10.4098/at.arch.01-21](<https://doi.org/10.4098/at.arch.01-21>) · Fundort <https://doi.org/10.4098/at.arch.01-21>
  Hindernis: Bezahlschranke (Freie Fassung nicht gefunden; ResearchGate abgelehnt (23.12.2026).). Wofür: Einziger gefundener Vergleich zwischen stehenbleibendem und weitergehendem Beobachter; prüft za-sinn-bewegung.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.4098/at.arch.01-21.
  Suche: `"Flight behaviour and observability in human-disturbed sika deer" Borkowski 2001` · Kennung: `borkowski-2001-sikahirsch-fluchtverhalten`
- **Borowik, Tomasz; Wawrzyniak, Piotr; Jędrzejewska, Bogumiła (2016):** Red deer (Cervus elaphus) fertility and survival of young in a low-density population subject to predation and hunting. *Journal of Mammalogy* 97(6): 1671–1681.
  DOI [10.1093/jmammal/gyw133](<https://doi.org/10.1093/jmammal/gyw133>)
  Hindernis: frei, von Hand abrufbar (BioOne sperrt automatische Abrufe.). Wofür: Kälberüberleben und Nachwuchs je 100 weibliche Tiere bei geringer Dichte (laut Suchtext 73 % und 52).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1093/jmammal/gyw133.
  Suche: `"Red deer (Cervus elaphus) fertility and survival of young in a low-density population subject to predation and hunting"` · Kennung: `borowik-2016-rotwild-fertilitaet-ueberleben-polen`
- **Brivio, Francesca; Grignolio, Stefano; Brogi, R.; Benazzi, M.; Bertolucci, Cristiano; Apollonio, Marco (2017):** An analysis of intrinsic and extrinsic factors affecting the activity of a nocturnal species: The wild boar. *Mammalian Biology* 84: 73–81.
  DOI [10.1016/j.mambio.2017.01.007](<https://doi.org/10.1016/j.mambio.2017.01.007>) · ISSN 1616-5047 · Fundort <https://doi.org/10.1016/j.mambio.2017.01.007>
  Hindernis: Bezahlschranke. Wofür: Telemetrie-Aktivität von Wildschweinen (Italien) gegen Temperatur, Niederschlag, Luftfeuchte, Tageslänge und Mondphase; laut Sekundärzitat mehr Aktivität in hellen Nächten – Gegenposition zu gordigiani-2021-mondlicht-wildschwein; Effektgrößen für den Tageswetter- und Mondfaktor Schwarzwild.
  Nachweis: verifiziert – Crossref-Metadaten https://api.crossref.org/works/10.1016/j.mambio.2017.01.007.
  Anmerkung: Vornamen nach Crossref nur als Initialen angegeben; ausgeschrieben nach Mitautorenschaften in anderen gelesenen Arbeiten (Brivio Francesca, Grignolio Stefano, Bertolucci Cristiano, Apollonio Marco); Brogi und Benazzi nur mit Initialen.
  Suche: `"An analysis of intrinsic and extrinsic factors affecting the activity of a nocturnal species" Brivio 2017` · Kennung: `brivio-2017-aktivitaet-wildschwein-faktoren`
- **Brodowski, G.; Beutling, D. (1998):** Der Einfluss exogener Faktoren auf die Wildbretqualität von Dam-, Reh- und Schwarzwild. *Fleischwirtschaft* 78: 1298–1300.
  Hindernis: nur gedruckt (Kein freier Volltext gefunden; nicht in Crossref.). Wofür: Originalquelle der Reihe guter Schüsse nach Jagdart (Pirsch 86 %, Ansitz 83 %, Ansitzdrückjagd 70 %, Drückjagd 27 %) und pH24 nach Jagdart; bisher nur sekundär über deutz-pless-2006-oebf-stoeberjagd-wildbret (S. 11). Stichprobengrößen und Definition prüfen.
  Nachweis: teilweise bestätigt – Literaturverzeichnis in Deutz & Pless 2006, ÖBf-Endbericht S. 16, https://wildtier.at/wp-content/uploads/2021/09/GWL-Projektbericht-Wildfleisch-OeBf-V4e.pdf; Crossref-Suche ohne Treffer (21.12.2026).
  Anmerkung: Vornamen und Heft nicht ermittelt. Begleitarbeit derselben Autoren: Fleischwirtschaft 78 (1998), 1208–1210 (hygienische Gewinnung unter jagdlichen Bedingungen, Sachsen-Anhalt).
  Suche: `Brodowski Beutling 1998 "exogener Faktoren" Wildbretqualität Fleischwirtschaft 78 1298` · Kennung: `brodowski-beutling-1998-exogene-faktoren-wildbretqualitaet`
- **Calenge, Clément; Maillard, Daniel; Fournier, Pascal; Fouque, Carole (2004):** Efficiency of spreading maize in the garrigues to reduce wild boar (Sus scrofa) damage to Mediterranean vineyards. *European Journal of Wildlife Research* 50: 112–120.
  DOI [10.1007/s10344-004-0047-y](<https://doi.org/10.1007/s10344-004-0047-y>)
  Hindernis: Bezahlschranke (OpenAlex closed, kein Abstract). Wofür: Feldversuch zur französischen Ablenkfütterung (agrainage) mit Maisstreuung; Wirksamkeit gegen Weinbergschäden.
  Nachweis: verifiziert – https://api.openalex.org/works/W2025198916.
  Suche: `"Efficiency of spreading maize in the garrigues" Calenge 2004` · Kennung: `calenge-2004-ablenkfuetterung-mais-weinberge`
- **Campbell, D.; Swanson, G. M.; Sales, J. (2004):** Comparing the precision and cost-effectiveness of faecal pellet group count methods. *Journal of Applied Ecology* 41(6): 1185–1196.
  DOI [10.1111/j.0021-8901.2004.00964.x](<https://doi.org/10.1111/j.0021-8901.2004.00964.x>) · ISSN 0021-8901 · Fundort <https://doi.org/10.1111/j.0021-8901.2004.00964.x>
  Hindernis: Bezahlschranke (Wiley-PDF beim Abruf am 21.12.2026 hinter Cloudflare-Prüfung, nicht umgangen; freie Fassung nicht bekannt). Wofür: Direkter Vergleich von Räumungszählung (FAR) und einmaliger Zählung (FSC) nach Genauigkeit und Kosten; Grundlage für Kosten und Fehlerspanne des Messinstruments Losungszählung.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.0021-8901.2004.00964.x.
  Suche: `"Comparing the precision and cost-effectiveness of faecal pellet group count methods" Campbell Swanson Sales` · Kennung: `campbell-2004-pellet-count-precision-cost`
- **Cellina, Sandra (2008):** Effects of supplemental feeding on the body condition and reproductive state of wild boar Sus scrofa in Luxembourg. Dissertation, University of Sussex.
  Hindernis: nur gedruckt (Dissertation University of Sussex; kein freier Volltext gefunden (25.12.2026), nur Katalogeinträge.). Wofür: Größte Studie zu Kirr-/Futteranteil im Mageninhalt (1.200 Mägen, 40,6 Vol.-%) zusammen mit Kondition und Fortpflanzung (740 Trakte); Primärbeleg für 'kein Fütterungseffekt auf Fortpflanzung'.
  Nachweis: teilweise bestätigt – EFSA 2018 Literaturverzeichnis (https://europepmc.org/article/PMC/PMC7009363); Katalogeintrag openaccess.library.uitm.edu.my Record ndltd-bl.uk-oai-ethos.bl.uk-444361.
  Anmerkung: Auftrag nannte Univ. Sunderland; laut EFSA und Katalog University of Sussex. Zahlen bisher nur sekundär (Linderoth et al. 2010, S. 133, 137–138).
  Suche: `Cellina 2008 "Effects of supplemental feeding on the body condition and reproductive state of wild boar" Sussex` · Kennung: `cellina-2008-zufuetterung-luxemburg`
- **Chatzimisios, Kyriakos; Tselekis, Dimitrios P.; Angelou, Vasileia N.; Tsioli, Vassiliki; Papazoglou, Lysimachos G.; Kazakos, George M. (2026):** Wild Boar-Inflicted Injuries in Hunting Dogs: A Study of 237 Cases. *Journal of the American Animal Hospital Association* 62(5): 223–229.
  DOI [10.5326/JAAHA-MS-7557](<https://doi.org/10.5326/JAAHA-MS-7557>) · ISSN 0587-2871 · PMID 43180181
  Hindernis: Bezahlschranke (Verlagsseite (jaaha.kglmeridian.com) und AAHA-Zusammenfassung lieferten HTTP 403; laut OpenAlex keine freie Fassung.). Wofür: Größte klinische Fallserie (237 Hunde, 10 Jahre) zu Wildschweinverletzungen: Verletzungsschwere-Score, Sterblichkeit, Körperregionen, Ausfallzeit – Eichung der Verletzungs- und Todesraten je Hundeeinsatz (jv-hund-…) neben der tschechischen Erhebung.
  Nachweis: verifiziert – PubMed eSummary PMID 43180181 https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&id=43180181 und OpenAlex https://api.openalex.org/works/doi:10.5326/jaaha-ms-7557.
  Anmerkung: Erweiterte Fassung der Posterstudie Kokkinos u. a. 2019 (Steckbrief kokkinos-2019-wildschwein-verletzungen-jagdhunde).
  Suche: `"Wild Boar-Inflicted Injuries in Hunting Dogs" Chatzimisios 2026 JAAHA` · Kennung: `chatzimisios-2026-wildschwein-verletzungen-jagdhunde`
- **Chiron, François; Julliard, Romain (2013):** Assessing the effects of trapping on pest bird species at the country level. *Biological Conservation* 158: 98–106.
  DOI [10.1016/j.biocon.2012.08.001](<https://doi.org/10.1016/j.biocon.2012.08.001>) · ISSN 0006-3207
  Hindernis: Bezahlschranke (Elsevier; HAL-Eintrag ohne frei zugängliche Datei). Wofür: Landesweite Prüfung, ob Bekämpfung von Rabenkrähe, Elster u. a. in Frankreich die Bestände senkt; Wirkung der Krähenbejagung auf Bestände.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.biocon.2012.08.001; HAL https://hal.science/hal-01545575.
  Suche: `"Assessing the effects of trapping on pest bird species at the country level" Chiron Julliard` · Kennung: `chiron-julliard-2013-fallenfang-schadvoegel-frankreich`
- **Cifuni, Giulia Francesca; Amici, Andrea; Contò, Michela; Viola, Paolo; Failla, Sebastiana (2014):** Effects of the hunting method on meat quality from fallow deer and wild boar and preliminary studies for predicting lipid oxidation using visible reflectance spectra. *European Journal of Wildlife Research* 60(3): 519–526.
  DOI [10.1007/s10344-014-0814-3](<https://doi.org/10.1007/s10344-014-0814-3>) · ISSN 1612-4642 · Fundort <https://doi.org/10.1007/s10344-014-0814-3>
  Hindernis: Bezahlschranke (Springer, keine freie Fassung gefunden). Wofür: Direkter Vergleich Hundedrückjagd gegen Einzelabschuss bei Damhirsch und Wildschwein: pH, Farbe, Kochverlust, Scherkraft; bisher nur sekundär über Fabijanić et al. 2023.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10344-014-0814-3.
  Suche: `"Effects of the hunting method on meat quality from fallow deer and wild boar" Cifuni 2014` · Kennung: `cifuni-2014-jagdmethode-fleischqualitaet`
- **Colino-Rabanal, Victor J.; Langen, Tom A.; Peris, Salvador J.; Lizana, Miguel (2018):** Ungulate: vehicle collision rates are associated with the phase of the moon. *Biodiversity and Conservation* 27(3): 681–694.
  DOI [10.1007/s10531-017-1458-x](<https://doi.org/10.1007/s10531-017-1458-x>) · ISSN 0960-3115 · Fundort <https://doi.org/10.1007/s10531-017-1458-x>
  Hindernis: Bezahlschranke. Wofür: Mondphase und Wildunfälle mit Reh und Wildschwein (Spanien); Effektgröße Vollmond gegen Neumond für den Wildunfall-Faktor; bisher nur Richtung aus Österreich und Slowenien.
  Nachweis: verifiziert – Crossref-Metadaten https://api.crossref.org/works/10.1007/s10531-017-1458-x.
  Suche: `"Ungulate: vehicle collision rates are associated with the phase of the moon" Colino-Rabanal` · Kennung: `colino-rabanal-2018-mond-huftier-verkehrsunfaelle`
- **Comte, Sébastien; Umhang, Gérald; Raton, Vincent; Raoul, Francis; Giraudoux, Patrick; Combes, Benoît; Boué, Franck (2017):** Echinococcus multilocularis management by fox culling: An inappropriate paradigm. *Preventive Veterinary Medicine* 147: 178–185.
  DOI [10.1016/j.prevetmed.2017.09.010](<https://doi.org/10.1016/j.prevetmed.2017.09.010>) · ISSN 0167-5877
  Hindernis: Bezahlschranke (Verlagsfassung kostenpflichtig; Eintrag im Archiv HAL (hal-01676612) ohne Volltextdatei). Wofür: Experiment in Lothringen: intensive Fuchsbejagung (Strecke je km², Dichteverlauf, Befallsrate Fuchsbandwurm) – Primärbeleg für Kompensation und Wirkungslosigkeit der Bejagung gegen den Fuchsbandwurm; Gegenstück zu Lieury et al. 2015 und König et al. 2019 für die Bestandsgleichung Fuchs.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.prevetmed.2017.09.010; HAL https://hal.science/hal-01676612v1.
  Suche: `"Echinococcus multilocularis management by fox culling" Comte 2017 Preventive Veterinary Medicine` · Kennung: `comte-2017-fuchsbejagung-fuchsbandwurm`
- **Daniels, Mike J. (2006):** Estimating red deer Cervus elaphus populations: an analysis of variation and cost-effectiveness of counting methods. *Mammal Review* 36(3): 235–247.
  DOI [10.1111/j.1365-2907.2006.00091.x](<https://doi.org/10.1111/j.1365-2907.2006.00091.x>) · ISSN 0305-1838
  Hindernis: Bezahlschranke. Wofür: Variationskoeffizienten und Kosten verschiedener Rotwild-Zählmethoden (Zählungen vom Boden und aus der Luft) in Schottland; Vergleichswerte für Präzision und Kosten je Hektar.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1365-2907.2006.00091.x; OpenAlex meldet keinen freien Zugang.
  Suche: `"Estimating red deer Cervus elaphus populations" Daniels 2006 Mammal Review cost-effectiveness` · Kennung: `daniels-2006-rotwild-zaehlmethoden-kosten`
- **de Boer, Hanneke Y.; van Breukelen, Leo; Hootsmans, Michiel J. M.; van Wieren, Sipke E. (2004):** Flight distance in roe deer Capreolus capreolus and fallow deer Dama dama as related to hunting and other factors. *Wildlife Biology* 10(1): 35-41.
  DOI [10.2981/wlb.2004.007](<https://doi.org/10.2981/wlb.2004.007>) · ISSN 1903-220X · Fundort <https://doi.org/10.2981/wlb.2004.007>
  Hindernis: frei, von Hand abrufbar (Es fehlt: der Volltext mit Werten je Gebiet und je Tierart (Steckbrief deboer-2004-fluchtdistanz-reh-damwild beruht nur auf der Zusammenfassung). Laut Verlag frei zugänglich, die Seite war nur hinter einer Browser-Prüfung erreichbar.). Wofür: Gemessene Fluchtdistanzen des Rehs gegenüber Fußgängern in vier niederländischen Gebieten nach Jagdregime, Deckung und Wind – für die Fluchtschwelle im Störmodell (Fußgänger).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2981/wlb.2004.007.
  Suche: `"Flight distance in roe deer" de Boer 2004 Wildlife Biology` · Kennung: `deboer-2004-reh-damwild-fluchtdistanz`
- **Degenhardt, A.; Blaško, L.; Dobiáš, K.; Stähr, F. (2011):** Der Einfluss des Wildes auf die Entwicklung der Naturverjüngung im Landeswald Brandenburgs – Ergebnisse aus dem Kontrollzaunverfahren. *Archiv für Forstwesen und Landschaftsökologie* 45: 73–81.
  Hindernis: nur gedruckt (kein freier Volltext gefunden; Zeitschrift nicht in Crossref; Bibliothek oder Fernleihe). Wofür: Einzige gefundene ostdeutsche Auswertung eines landesweiten Kontrollzaunverfahrens (Kiefern- und Mischwald, Brandenburg): Anzahl der Zäune, Effektgrößen, Ausfälle – nächster Vergleich für Thüringer Flachlandreviere.
  Nachweis: teilweise bestätigt – Literaturangabe [2] in Meyer & Richter 2013, AFZ-DerWald 3/2013, https://www.nw-fva.de/fileadmin/nwfva/publikationen/pdf/meyer_2013_einfluss_des.pdf.
  Anmerkung: Vornamen nicht ermittelt; Crossref-Suche am 21.12.2026 ohne Treffer.
  Suche: `"Einfluss des Wildes auf die Entwicklung der Naturverjüngung im Landeswald Brandenburgs" Degenhardt 2011` · Kennung: `degenhardt-2011-kontrollzaunverfahren-brandenburg`
- **Drechsler, Heinrich (1998):** Die Harzer Rotwildmarkierung.
  Hindernis: nur gedruckt (Eigenverlag, Herzberg, 114 S.). Wofür: Todesursachen und Lebensdaten von 281 markierten Stück Rotwild; Grundlage für unbemerkte Verluste.
  Nachweis: teilweise bestätigt – Zitiert im Literaturverzeichnis von Siefke und Stubbe 2012, https://www.zobodat.at/pdf/Beitr-Jagd-Wildforschung_37_0237-0260.pdf.
  Anmerkung: Vorname nicht am Werk geprüft.
  Suche: `"Die Harzer Rotwildmarkierung" Drechsler 1998` · Kennung: `drechsler-1998-harzer-rotwildmarkierung`
- **Duschner, Sebastian (2025):** Vom Welpen zum fertigen Jagdhund: So teuer ist die Ausbildung wirklich. *PIRSCH (online)*.
  Fundort <https://www.pirsch.de/jagdpraxis/jagdhunde/vom-welpen-zum-fertigen-jagdhund-so-teuer-ist-die-ausbildung-wirklich-41662>
  Hindernis: Bezahlschranke (PIRSCH Plus; frei nur der Vorspann (Kostenaufstellung Vorstehhund bis VGP, Erfahrungs- und Durchschnittswerte)). Wofür: Kostenaufstellung Welpe bis Verbandsgebrauchsprüfung (Kauf, Kurse, Prüfungen, Unterhalt) als Praxisangabe zum Abgleich mit den belegten Einzelposten.
  Nachweis: verifiziert – Verlagsseite (Kopf mit Autor und Datum 16.08.2025, aktualisiert 09.09.2026) https://www.pirsch.de/jagdpraxis/jagdhunde/vom-welpen-zum-fertigen-jagdhund-so-teuer-ist-die-ausbildung-wirklich-41662.
  Anmerkung: Praxisartikel; als Praxismeinung einzustufen.
  Suche: `"Vom Welpen zum fertigen Jagdhund" Duschner PIRSCH 2025` · Kennung: `duschner-2025-welpe-jagdhund-ausbildungskosten`
- **Ebert, Cornelia; Klamm, Alisa (2022):** Untersuchung der Bestände von Rothirsch (Cervus elaphus) und Damhirsch (Dama dama) mittels Kotgenotypisierung im Nationalpark Hainich. In: *Wildbiologische Forschungsberichte 2022*. Kessel (Schriftenreihe der Vereinigung der Wildbiologen und Jagdwissenschaftler Deutschlands (VWJD), Band 4), S. 19–26.
  ISBN 978-3-945941-91-1 · Fundort <https://www.forstbuch.de/wp-content/uploads/2022/06/VWJD_2022_Leseprobe.pdf>
  Hindernis: nur gedruckt (Es fehlt: der Ergebnisteil S. 21–26 (Konfidenzintervall, Erfolgsquote der Genotypisierung, Kosten) (Steckbrief ebert-klamm-2022-kotgenotypisierung-hainich beruht nur auf der Leseprobe S. 19–20). Tagungsband nur gedruckt.). Wofür: Ergebnisteil (S. 21–26) der einzigen gefundenen genetischen Rot-/Damwild-Bestandsschätzung in Thüringen: Konfidenzintervall, Genotypisierungserfolg, Vergleich mit Strecke. Der Anfang (S. 19–20) ist über die Verlags-Leseprobe gelesen und im Steckbrief ebert-klamm-2022-kotgenotypisierung-hainich ausgewertet.
  Nachweis: verifiziert – Inhaltsverzeichnis der Verlags-Leseprobe https://www.forstbuch.de/wp-content/uploads/2022/06/VWJD_2022_Leseprobe.pdf.
  Anmerkung: Titel, Autoren, Seiten und ISBN nach Inhaltsverzeichnis und Beitragsbeginn der Leseprobe.
  Suche: `Ebert Klamm Kotgenotypisierung Nationalpark Hainich VWJD 2022` · Kennung: `ebert-klamm-2022-kotgenotypisierung-hainich-volltext`
- **Eiberle, Kurt; Nigg, Heinz (1987):** Grundlagen zur Beurteilung des Wildverbisses im Gebirgswald. *Schweizerische Zeitschrift für Forstwesen* 138(9): 747–785.
  DOI [10.5169/seals-766065](<https://doi.org/10.5169/seals-766065>) · ISSN 0036-7818 · Fundort <https://www.e-periodica.ch/digbib/view?pid=szf-003:1987:138::1294> · freie Fassung <https://www.e-periodica.ch/digbib/view?pid=szf-003:1987:138::1294>
  Hindernis: frei, von Hand abrufbar (frei bei e-periodica; Seite war beim Prüfabruf ohne Zugangsprüfung erreichbar). Wofür: Primärquelle der Grenzwerte der Verbissintensität; bisher nur sekundär belegt.
  Nachweis: verifiziert – e-periodica (Metadaten citation_*) https://www.e-periodica.ch/digbib/view?pid=szf-003:1987:138::1294; DataCite https://api.datacite.org/dois/10.5169/seals-766065.
  Suche: `"Grundlagen zur Beurteilung des Wildverbisses im Gebirgswald" Eiberle Nigg 1987` · Kennung: `eiberle-1987-wildverbiss-gebirgswald`
- **Eiberle, Kurt (1989):** Über den Einfluss des Wildverbisses auf die Mortalität von jungen Waldbäumen in der oberen Montanstufe. *Schweizerische Zeitschrift für Forstwesen* 140(12): 1031–1042.
  DOI [10.5169/seals-764275](<https://doi.org/10.5169/seals-764275>) · ISSN 0036-7818 · Fundort <https://www.e-periodica.ch/digbib/view?pid=szf-003:1989:140::1353> · freie Fassung <https://www.e-periodica.ch/digbib/view?pid=szf-003:1989:140::1353>
  Hindernis: frei, von Hand abrufbar (frei bei e-periodica; Seite war beim Prüfabruf ohne Zugangsprüfung erreichbar). Wofür: Sterblichkeit junger Bäume nach Verbiss je Baumart.
  Nachweis: verifiziert – e-periodica (Inhaltsverzeichnis Bd. 140 und Metadaten) https://www.e-periodica.ch/digbib/view?pid=szf-003:1989:140::1353.
  Anmerkung: Titel ermittelt; einziger Eiberle-Beitrag zur Mortalität in Bd. 140 (daneben zwei Arbeiten mit A. Lanz zur Dispersion und Stichprobenerhebung des Verbisses).
  Suche: `"Über den Einfluss des Wildverbisses auf die Mortalität von jungen Waldbäumen in der oberen Montanstufe" Eiberle 1989` · Kennung: `eiberle-1989-verbiss-mortalitaet`
- **Eidmann, F. E. (1952):** Wertminderung von Fichtenbeständen durch den Schälschaden des Rotwildes. *Forstarchiv* 23(4): 65–69.
  Hindernis: nur gedruckt. Wofür: Primärer Bestandeswertverlust 8–28 % (Sauerland, Teutoburger Wald).
  Nachweis: teilweise bestätigt – Literaturverzeichnis cermak-2004-schaele-morkov, S. 28.
  Suche: `"Wertminderung von Fichtenbeständen durch den Schälschaden des Rotwildes" Eidmann 1952` · Kennung: `eidmann-1952-wertminderung-schaele`
- **Fachhochschule Erfurt (Begleitung) mit Thüringer Infrastrukturministerium, Landesjagdverband Thüringen, ThüringenForst u. a. (2024):** Einsatz von Drohnentechnologie im Wildtiermanagement einschließlich Jagd in Thüringen (Handreichung, Stand 19.09.2024).
  Hindernis: Zugang ungeklärt (Die in Suchmaschinen gelistete Adresse https://fh-erfurt.de/fileadmin/Dokumente/Personen/LGF/Schoenfeld/Handreichung_Drohnen_Thueringen_20240919.pdf lieferte am 21.12.2026 Fehler 404. Am 25.12.2026 mit und ohne www erneut HTTP 404; Anfrage bei der Hochschule. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Gemeinsame Thüringer Haltung zum Drohneneinsatz bei Wildmonitoring und Bestandsermittlung (Abgrenzung Aufklärungsflug gegen jagdliche Unterstützung); einziger Thüringen-spezifischer Beleg zur Drohnenzählung.
  Nachweis: teilweise bestätigt – Nur Suchmaschinen-Auszug (Titel, Datum, Beteiligte) am 21.12.2026; Dokument selbst nicht geöffnet.
  Anmerkung: Titel und Beteiligte nur aus dem Suchtreffer-Auszug; vor Aufnahme prüfen.
  Suche: `"Einsatz von Drohnentechnologie im Wildtiermanagement einschließlich Jagd in Thüringen" Handreichung FH Erfurt 2024` · Kennung: `fh-erfurt-2024-handreichung-drohnen-thueringen`
- **Fernandez-de-Simon, Javier; Ferreres, Javier; Gortázar, Christian (2023):** The number of hunters and wild boar group size drive wild boar control efficacy in driven hunts. *European Journal of Wildlife Research* 69(2): Art. 35.
  DOI [10.1007/s10344-023-01661-7](<https://doi.org/10.1007/s10344-023-01661-7>) · ISSN 1612-4642
  Hindernis: Bezahlschranke (Verlag verlangt Anmeldung; ein Zweitexemplar im Repositorium des CSIC liegt hinter einer Bot-Abwehr). Wofür: Anteil der anwesenden bzw. gesehenen Sauen, der je Drückjagd erlegt wird, abhängig von Schützenzahl und Rottengröße; würde den Entnahmeanteil p_Bezug Schwarzwild (bjs-pfalz-entnahme-je-jagd-schwarz, sa-gj-bezug-bobek) und die Elastizität der Schützenzahl (sa-gj-elastizitaet) im Wildmodul ersetzen.
  Nachweis: verifiziert – Crossref, https://api.crossref.org/works/10.1007/s10344-023-01661-7.
  Suche: `"The number of hunters and wild boar group size drive wild boar control efficacy in driven hunts"` · Kennung: `fernandez-de-simon-2023-jaegerzahl-rottengroesse-drueckjagd`
- **Focardi, S.; De Marinis, A. M.; Rizzotto, M.; Pucci, A. (2001):** Comparative evaluation of thermal infrared imaging and spotlighting to survey wildlife. *Wildlife Society Bulletin* 29(1): 133–139.
  Hindernis: Bezahlschranke (Wildlife Society Bulletin 2001, nicht frei gefunden (JSTOR); keine DOI über Crossref-Suche ermittelt.). Wofür: Direkter Vergleich Wärmebild gegen Scheinwerfer bei Damwild/Huftieren (Entdeckungsraten, Distanzschätzung); Grundlage für das Verhältnis der Erfassbarkeit beider Bodenverfahren im Spiel.
  Nachweis: teilweise bestätigt – Literaturverzeichnis von Franke et al. 2012, Animal Biodiversity and Conservation 35.2, S. 293 (https://doi.org/10.32800/abc.2012.35.0285); Vornamen-Initialen von De Marinis nicht geprüft.
  Anmerkung: Nur sekundär belegt; Crossref-Suche am 21.12.2026 ohne Treffer.
  Suche: `"Comparative evaluation of thermal infrared imaging and spotlighting to survey wildlife" Focardi 2001` · Kennung: `focardi-2001-waermebild-scheinwerfer`
- **Garel, Mathieu; Bonenfant, Christophe; Hamann, Jean-Luc; Klein, François; Gaillard, Jean-Michel (2010):** Are abundance indices derived from spotlight counts reliable to monitor red deer Cervus elaphus populations? *Wildlife Biology* 16(1): 77–84.
  DOI [10.2981/09-022](<https://doi.org/10.2981/09-022>) · ISSN 1903-220X
  Hindernis: frei, von Hand abrufbar (Laut OpenAlex frei (Wiley pdfdirect, HAL hal-00428308, hal-00539468, hal-02303683); am 21.12.2026 lieferten Wiley eine Cloudflare-Prüfung und HAL eine Bot-Sperre (Anubis). Nicht umgangen; im Browser von Hand abrufbar.). Wofür: Prüft, ob Scheinwerferindizes Rotwild-Bestandsänderungen (gegen bekannte Bestände/Fang-Wiederfang) korrekt anzeigen; Beleg für Fehlerspanne und Trendtauglichkeit der Scheinwerfertaxation im Spiel.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2981/09-022; OpenAlex https://api.openalex.org/works/doi:10.2981/09-022.
  Suche: `"Are abundance indices derived from spotlight counts reliable to monitor red deer" Garel 2010 Wildlife Biology` · Kennung: `garel-2010-scheinwerfer-indizes-rotwild`
- **Geisser, Hannes; Reyer, Heinz-Ulrich (2004):** Efficacy of hunting, feeding, and fencing to reduce crop damage by wild boars. *Journal of Wildlife Management* 68(4): 939–946.
  DOI [10.2193/0022-541X(2004)068\[0939:EOHFAF\]2.0.CO;2](<https://doi.org/10.2193/0022-541X(2004)068[0939:EOHFAF]2.0.CO;2>)
  Hindernis: Bezahlschranke (OpenAlex oa_status closed; kein freier Volltext gefunden). Wofür: Einzige Feldstudie (44 Reviere Thurgau, 1994–96), die Ablenk-/Kirrfütterung, Zäune und Abschuss gegen Feldschäden vergleicht; Effektgrößen für Ablenkfütterung im Wildschadensmodul.
  Nachweis: verifiziert – https://api.openalex.org/works/W2175316078.
  Anmerkung: Abstract gelesen: nur Abschuss senkte Schäden. Zaun-Ergebnis (+27 % Gesamtschaden) sekundär über EFSA 2018 Tab. A.4.
  Suche: `"Efficacy of hunting, feeding, and fencing to reduce crop damage by wild boars" Geisser Reyer 2004` · Kennung: `geisser-2004-schwarzwildschaeden-schweiz`
- **Graf, Yannic; Hein, Sebastian; Schnabl, Anton Sebastian (2022):** A review of challenges and future pathways for decision making with treeshelters – A German and European perspective. *Journal of Forest Research* 27(3): 191–199.
  DOI [10.1080/13416979.2022.2029281](<https://doi.org/10.1080/13416979.2022.2029281>)
  Hindernis: frei, von Hand abrufbar (Open Access beim Verlag, die Verlagsseite sperrt automatische Abrufe (Botschutz); im Browser von Hand laden). Wofür: Übersicht über Wirkung, Nebenwirkungen, Abbau und Entscheidungshilfen für Wuchshüllen in Europa; möglicher Fundort für Verbissvergleiche mit und ohne Hülle.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1080/13416979.2022.2029281.
  Anmerkung: Lizenz laut Verlag CC BY-NC-ND, daher nur Zusammenfassung.
  Suche: `"A review of challenges and future pathways for decision making with treeshelters" Graf Hein Schnabl 2022` · Kennung: `graf-2022-review-treeshelters`
- **Gremse, Carl; Rieger, Siegfried (2014):** Ergänzende Untersuchungen zur Tötungswirkung bleifreier Geschosse. Hochschule für nachhaltige Entwicklung Eberswalde, Fachgebiet Wildbiologie, Wildtiermanagement und Jagdbetriebskunde; im Auftrag des BMELV.
  Hindernis: Zugang ungeklärt (Projektseite der Hochschule am 20.12.2026 nicht erreichbar (Zertifikatsfehler, Seite nicht gefunden); Kopien beim BfR lieferten Fehlerseiten. Laut Suchauszug Endbericht 09HS023 vom 25.02.2014. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Kapitel zu Ausschuss und Pirschzeichen bei bleifreien und bleihaltigen Geschossen (große Abschussstichprobe); entscheidet FC-L08.
  Nachweis: unbestätigt.
  Anmerkung: Titel und Jahr (2012 oder 2014) nicht an einem Katalog oder Literaturverzeichnis geprüft; Hinweis auf den Bericht aus der Webrecherche zur BMELV-Munitionsstudie.
  Suche: `Gremse Rieger 2014 "Tötungswirkung bleifreier Geschosse" Abschlussbericht Eberswalde` · Kennung: `gremse-rieger-2014-fwwj-geschosswirkung`
- **Grignolio, Stefano; Merli, Enrico; Bongi, Paolo; Ciuti, Simone; Apollonio, Marco (2011):** Effects of hunting with hounds on a non-target species living on the edge of a protected area. *Biological Conservation* 144(1): 641–649.
  DOI [10.1016/j.biocon.2010.10.022](<https://doi.org/10.1016/j.biocon.2010.10.022>) · ISSN 0006-3207 · Fundort <https://doi.org/10.1016/j.biocon.2010.10.022>
  Hindernis: Bezahlschranke (Elsevier; Repositorium Sassari ohne Datei; Kopie auf einer Parlamentsseite bewusst nicht genutzt). Wofür: Wirkung der Hundejagd auf Sauen und Hasen auf Rehe (62 besenderte Tiere): Streifgebietsvergrößerung, Schutzgebiet als Refugium, Jährlinge empfindlicher.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.biocon.2010.10.022.
  Suche: `"Effects of hunting with hounds on a non-target species" Grignolio 2011` · Kennung: `grignolio-2011-hundejagd-reh-schutzgebiet`
- **Guerrasio, Tancredi; Acevedo, Pelayo; Apollonio, Marco (2023):** Wild ungulate density data generated by camera trapping in 37 European areas: first output of the European Observatory of Wildlife (EOW). ENETWILD consortium. EFSA Supporting Publications 20(3). EN-7892.
  DOI [10.2903/sp.efsa.2023.EN-7892](<https://doi.org/10.2903/sp.efsa.2023.EN-7892>) · ISSN 2397-8325 · Fundort <https://doi.org/10.2903/sp.efsa.2023.EN-7892>
  Hindernis: frei, von Hand abrufbar (EFSA/Wiley hinter Cloudflare; Zweitfassung im eLib der TiHo Hannover antwortete nicht (Zeitüberschreitung)). Wofür: REM-Dichten von Wildschwein, Reh, Rothirsch u. a. aus 37 europäischen Gebieten mit Variationskoeffizienten (mittlerer CV laut Wohlfahrt u. a. 2025 bei 0,49), möglicherweise mit deutschen Gebieten.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2903/sp.efsa.2023.en-7892; OpenAlex (Lizenz cc-by) https://api.openalex.org/works/doi:10.2903/sp.efsa.2023.en-7892.
  Anmerkung: Autorenliste bei Crossref sehr lang; hier nur die ersten drei.
  Suche: `"Wild ungulate density data generated by camera trapping in 37 European areas"` · Kennung: `enetwild-2023-huftierdichten-37-gebiete`
- **Gundersen, Hege; Andreassen, Harry P.; Storaas, Torstein (2004):** Supplemental feeding of migratory moose Alces alces: forest damage at two spatial scales. *Wildlife Biology* 10(3): 213–223.
  DOI [10.2981/wlb.2004.027](<https://doi.org/10.2981/wlb.2004.027>) · ISSN 1903-220X · Fundort <https://doi.org/10.2981/wlb.2004.027>
  Hindernis: frei, von Hand abrufbar (bei BioOne als Open Access ausgewiesen; automatischer Abruf durch Bot-Schutz (Incapsula) gesperrt, nicht umgangen). Wofür: Waldschäden um Elchfütterungen in zwei Maßstäben (Nahbereich unter 200 m, 1–2 km, 3–7 km); Entfernungsparameter für Fütterungswirkung in der Simulation.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2981/wlb.2004.027.
  Suche: `"Supplemental feeding of migratory moose" Gundersen 2004 Wildlife Biology` · Kennung: `gundersen-2004-elchfuetterung-waldschaeden`
- **Hammer, Anton; Hein, Sebastian (2014):** Zum manuellen Abbau von Wuchshüllen – Handlungsalternativen am Ende der Funktionsdauer. *AFZ-DerWald*, Heft 20: 6–8.
  Hindernis: Bezahlschranke (Zeitschriftenarchiv nur für Abonnenten). Wofür: Primärquelle des Rückbausatzes 0,80 € je Hülle und der Abbauverfahren.
  Nachweis: teilweise bestätigt – Literaturverzeichnis in Graf u. a. 2022, Allg. Forst- u. J.-Ztg. 192, DOI 10.23765/afjz0002081.
  Anmerkung: Nicht in Crossref.
  Suche: `Hammer Hein 2014 "Zum manuellen Abbau von Wuchshüllen" AFZ-DerWald 20` · Kennung: `hammer-2014-abbau-wuchshuellen`
- **Hein, Sebastian; Graf, Yannic; Kindervater, R.; Schweizer, M.; Szegedi, M. (2019):** Umfrage zu Wuchshüllen in Baden-Württemberg: Kundenwünsche, Einsatz und Rückbau. *Holzzentralblatt*, Heft 31: 692–693.
  Hindernis: Bezahlschranke (Holzzentralblatt-Archiv nur für Abonnenten). Wofür: Primärbeleg der Rückbauquote unter 50 % und der Einsatzmengen von Wuchshüllen.
  Nachweis: teilweise bestätigt – Literaturangabe [5] in Hein u. a. 2021, AFZ-DerWald 17/2021 https://theforestcleanup.de/wp-content/uploads/2021/09/AFZ_Graf_Wuchshuellen_05_2021.pdf.
  Anmerkung: Nicht in Crossref.
  Suche: `"Umfrage zu Wuchshüllen in Baden-Württemberg" Holzzentralblatt 2019` · Kennung: `hein-2019-umfrage-wuchshuellen-bw`
- **Henrich, Maik; Niederlechner, Sandra; Kröschel, Max; Thoma, Stefanie; Dormann, Carsten F.; Hartig, Florian; Heurich, Marco (2020):** The influence of camera trap flash type on the behavioural reactions and trapping rates of red deer and roe deer. *Remote Sensing in Ecology and Conservation* 6(3): 399–410.
  DOI [10.1002/rse2.150](<https://doi.org/10.1002/rse2.150>) · ISSN 2056-3485 · Fundort <https://doi.org/10.1002/rse2.150> · freie Fassung <https://onlinelibrary.wiley.com/doi/pdfdirect/10.1002/rse2.150>
  Hindernis: frei, von Hand abrufbar (Verlagsseite (Wiley) und Repositorien mit Cloudflare-Prüfung („Just a moment“); nicht umgangen). Wofür: Ob Infrarot- oder Weißlicht-Blitz Rotwild und Reh vergrämt und die Fangraten verändert (Bayerischer Wald); Beleg für Kamera-Scheu als Verzerrung. Zusätzlich: Einzige gefundene Messung, wie Rothirsch und Reh auf Weißlicht-, Infrarot- und No-Glow-Blitz reagieren und ob sich die Erfassungsrate ändert; Grundlage für die Spielregel zur Störung durch Wildkameras.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1002/rse2.150.
  Suche: `"The influence of camera trap flash type on the behavioural reactions and trapping rates of red deer and roe deer"` · Kennung: `henrich-2020-blitztyp-rotwild-reh`
- **Heyninck, C. (2014):** Pertes en volume et en valeur d’épicéas adultes touchés par des dégâts de cervidés. *Forêt Wallonne* 132: 24–30.
  Hindernis: nur gedruckt (Forêt Wallonne 132: 24–30; in ORBi (Lüttich) sind andere Hefte frei, dieser Beitrag wurde am 25.12.2026 nicht gefunden.). Wofür: Gemessener Volumen- und Wertverlust erwachsener geschälter Fichten.
  Nachweis: teilweise bestätigt – Literaturverzeichnis candaele-2021-schaele-wallonien.
  Suche: `"Pertes en volume et en valeur d’épicéas adultes touchés par des dégâts de cervidés" Heyninck 2014` · Kennung: `heyninck-2014-wertverlust-fichte`
- **Jarnemo, Anders (2002):** Roe deer Capreolus capreolus fawns and mowing - mortality rates and countermeasures. *Wildlife Biology* 8(3): 211–218.
  DOI [10.2981/wlb.2002.035](<https://doi.org/10.2981/wlb.2002.035>) · Fundort <https://doi.org/10.2981/wlb.2002.035>
  Hindernis: frei, von Hand abrufbar (Zeitschrift frei zugänglich; Verlagsseite beim automatischen Abruf durch Zugangsprüfung gesperrt, nicht umgangen). Wofür: Primärbeleg für den Anteil vermähter Kitze (25–44 % des Jahreszuwachses, bisher nur sekundär über lfl-2020-wildtierrettung-maehtod) und die Wirkung von Plastiksack-Scheuchen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2981/wlb.2002.035.
  Suche: `Jarnemo 2002 "fawns and mowing" Wildlife Biology 8 211` · Kennung: `jarnemo-2002-rehkitze-mahd-mortalitaet`
- **Jarnemo, Anders; Liberg, Olof (2005):** Red fox removal and roe deer fawn survival – a 14-year study. *Journal of Wildlife Management* 69(3): 1090–1098.
  DOI [10.2193/0022-541x(2005)069\[1090:rfrard\]2.0.co;2](<https://doi.org/10.2193/0022-541x(2005)069[1090:rfrard]2.0.co;2>) · Fundort <https://doi.org/10.2193/0022-541x(2005)069[1090:rfrard]2.0.co;2>
  Hindernis: Bezahlschranke (Verlag Wiley, Abruf gesperrt (23.12.2026).). Wofür: Längste Reihe zum Kitzüberleben mit und ohne Fuchs; Streuung zwischen den Jahren für das Rehmodell.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2193/0022-541x(2005)069[1090:rfrard]2.0.co;2.
  Suche: `"Red fox removal and roe deer fawn survival – a 14-year study" Jarnemo 2005` · Kennung: `jarnemo-liberg-2005-fuchs-rehkitz-ueberleben`
- **Jerina, Klemen; Dajčman, Matjaž; Adamič, Miha (2008):** Red deer (Cervus elaphus) bark stripping on spruce with regard to spatial distribution of supplemental feeding places. *Zbornik gozdarstva in lesarstva* 86: 33–43.
  freie Fassung <https://www.dlib.si/details/URN:NBN:SI:DOC-WD37WQST>
  Hindernis: frei, von Hand abrufbar (Frei bei dLib.si (PDF 598 kB); die Datei leitet automatische Abrufe auf die Beschreibungsseite um.). Wofür: Slowenische Messung an über 2300 Fichten zur Abhängigkeit der Schäle von der Entfernung zu Fütterungsplätzen (laut Suchtreffer: kein Zusammenhang); Gegenprobe zu österreichischen Praxisregeln.
  Nachweis: teilweise bestätigt – dLib.si https://www.dlib.si/details/URN:NBN:SI:DOC-WD37WQST (Titel gesehen); Band und Seiten aus Suchauszug.
  Suche: `Jerina Dajčman Adamič 2008 lupljenje smreke krmišča Pohorje Zbornik gozdarstva in lesarstva` · Kennung: `jerina-2008-schaele-fuetterungsplaetze-pohorje`
- **Keuling, Oliver; Stier, Norman; Roth, Mechthild (2009):** Commuting, shifting or remaining? *Mammalian Biology* 74(2): 145–152.
  DOI [10.1016/j.mambio.2008.05.007](<https://doi.org/10.1016/j.mambio.2008.05.007>) · ISSN 1616-5047 · Fundort <https://doi.org/10.1016/j.mambio.2008.05.007>
  Hindernis: Bezahlschranke (Elsevier, keine freie Fassung geprüft). Wofür: Anteile der Rotten, die im Sommer zwischen Wald und Feld pendeln, ins Feld umziehen oder im Wald bleiben; Kern des Feld-Wald-Wechsels im Modell.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.mambio.2008.05.007.
  Anmerkung: Crossref führt nur den Kurztitel; ein Untertitel zu Wald- und Feldnutzung im Sommer ist beim Verlag zu prüfen.
  Suche: `"Commuting, shifting or remaining" Keuling Stier Roth 2009` · Kennung: `keuling-2009-wildschwein-feld-wald-sommer`
- **Keuling, Oliver; Baubet, Eric; Duscher, Andreas; Ebert, Cornelia; Fischer, Claude; Monaco, Andrea; Podgórski, Tomasz; Prevot, Céline; Ronnenberg, Katrin; Sodeikat, Gunter; Stier, Norman; Thurfjell, Henrik (2013):** Mortality rates of wild boar Sus scrofa L. in central Europe. *European Journal of Wildlife Research* 59(6): 805–814.
  DOI [10.1007/s10344-013-0733-8](<https://doi.org/10.1007/s10344-013-0733-8>) · ISSN 1612-4642 · Fundort <https://doi.org/10.1007/s10344-013-0733-8>
  Hindernis: Bezahlschranke (Laut OpenAlex keine freie Fassung (23.12.2026).). Wofür: Gemessene Sterblichkeit nach Altersklassen; damit ließe sich der Nettozuwachs der Sauen ohne den polnischen Wert herleiten.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10344-013-0733-8.
  Suche: `"Mortality rates of wild boar Sus scrofa L. in central Europe" Keuling 2013` · Kennung: `keuling-2013-wildschwein-mortalitaet-mitteleuropa`
- **Keuling, Oliver; Sange, Marie; Acevedo, Pelayo; Podgorski, Tomasz; Smith, Graham; Scandura, Massimo; Apollonio, Marco; Ferroglio, Ezio; Vicente, Joaquín (2018):** Guidance on estimation of wild boar population abundance and density: methods, challenges, possibilities. ENETWILD consortium. EFSA Supporting Publications 15(7). EN-1449.
  DOI [10.2903/sp.efsa.2018.EN-1449](<https://doi.org/10.2903/sp.efsa.2018.EN-1449>) · ISSN 2397-8325 · Fundort <https://doi.org/10.2903/sp.efsa.2018.EN-1449>
  Hindernis: frei, von Hand abrufbar (EFSA-Seiten und Wiley (EFSA Supporting Publications) hinter Cloudflare; Zweitfassungen bei IRIS Torino ebenfalls Cloudflare). Wofür: Europäischer Methodenleitfaden zur Wildschweindichte (Kamerafallen, Drückjagdzählung, Genetik, Strecke) mit Bewertung von Aufwand und Genauigkeit; Referenz für die Standards.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2903/sp.efsa.2018.en-1449.
  Suche: `"Guidance on estimation of wild boar population abundance and density" ENETWILD 2018` · Kennung: `enetwild-2018-leitfaden-wildschweindichte`
- **Laing, S. E.; Buckland, S. T.; Burn, R. W.; Lambie, D.; Amphlett, A. (2003):** Dung and nest surveys: estimating decay rates. *Journal of Applied Ecology* 40(6): 1102–1111.
  DOI [10.1111/j.1365-2664.2003.00861.x](<https://doi.org/10.1111/j.1365-2664.2003.00861.x>) · ISSN 0021-8901 · Fundort <https://doi.org/10.1111/j.1365-2664.2003.00861.x>
  Hindernis: Bezahlschranke (nach OpenAlex keine freie Fassung; Wiley-Seite beim Abruf hinter Bot-Prüfung). Wofür: Methode und Werte zum Zerfall von Losungshaufen (Zerfallszeit je Jahreszeit und Lebensraum) für die einmalige Losungszählung (FSC); bisher nur über Mayle 1999 und Buesching 2014 belegt.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1365-2664.2003.00861.x.
  Suche: `"Dung and nest surveys: estimating decay rates" Laing Buckland 2003` · Kennung: `laing-2003-dung-decay-rates`
- **Lang, Johannes (2011):** Hundeeinsatz auf Bewegungsjagden: Jäger oder Kleber? *Wild und Hund*, Heft 24: 66–71.
  Hindernis: Bezahlschranke (Heftarchiv der Zeitschrift nur kostenpflichtig bzw. gedruckt). Wofür: Gemessene Abdeckung der Treibfläche durch Stöberhunde (GPS) – fehlt als Beleg für die in der Wissensbasis angenommene Hundezahl von 4–15 je 100 ha.
  Nachweis: teilweise bestätigt – Zitiert in Lang 2014, Beitr. Jagd- u. Wildforsch. 39, Literaturliste S. 344–345, https://www.zobodat.at/pdf/Beitr-Jagd-Wildforschung_39_0337-0345.pdf.
  Anmerkung: Nur sekundär belegt.
  Suche: `"Jäger oder Kleber" Lang Wild und Hund 2011` · Kennung: `lang-2011-hundeeinsatz-jaeger-oder-kleber`
- **Lang, Johannes; Huckschlag, Ditmar; Simon, Olaf (2016):** Möglichkeiten und Grenzen der Wildbestandsschätzung für Rotwild mittels retrospektiver Kohortenanalyse am Beispiel des Rotwildgebietes „Pfälzerwald“. *Beiträge zur Jagd- und Wildforschung* 41: 351–360.
  freie Fassung <https://www.zobodat.at/pdf/Beitr-Jagd-Wildforschung_41_0351-0360.pdf>
  Hindernis: frei, von Hand abrufbar (zobodat.at liefert eine Bot-Prüfung (Anubis-Rechenaufgabe), WebFetch HTTP 403; nicht umgangen). Wofür: Deutsche Primärquelle zur Kohortenanalyse beim Rotwild (Pfälzerwald) mit Vergleich zu Genetik (vgl. ebert-2021); Routineanwendung in hessischen Rotwildgebieten; Zeitverzug und Mindestbestand.
  Nachweis: teilweise bestätigt – zobodat-Dateiname und Suchtreffer mit Titel und Autoren (Websuche 21.12.2026); Zitat „Lang et al. (2016)“ in ebert-2021 (Eur J Wildl Res 67:27).
  Suche: `"Möglichkeiten und Grenzen der Wildbestandsschätzung für Rotwild" Lang Huckschlag Simon` · Kennung: `lang-2016-rotwild-kohortenanalyse-pfaelzerwald`
- **Lemel, Jonas; Truvé, Johan; Söderberg, Bo (2003):** Variation in ranging and activity behaviour of European wild boar Sus scrofa in Sweden. *Wildlife Biology* 9(s1): 29–36.
  DOI [10.2981/wlb.2003.061](<https://doi.org/10.2981/wlb.2003.061>) · ISSN 1903-220X · Fundort <https://doi.org/10.2981/wlb.2003.061>
  Hindernis: frei, von Hand abrufbar (wie Truvé & Lemel 2003: automatischer Abruf gesperrt, von Hand prüfen). Wofür: Streifgebiete und Aktivität im Jahreslauf aus Skandinavien; Vergleich mit mitteleuropäischen Werten.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2981/wlb.2003.061.
  Suche: `"Variation in ranging and activity behaviour of European wild boar" Lemel 2003` · Kennung: `lemel-2003-wildschwein-streifgebiet-aktivitaet`
- **Ligot, Gauthier; Gheysen, Thibaut; Perin, Jérôme; Candaele, Romain; de Coligny, François; Licoppe, Alain; Lejeune, Philippe (2023):** From the simulation of forest plantation dynamics to the quantification of bark-stripping damage by ungulates. *European Journal of Forest Research* 142(4): 899–916.
  DOI [10.1007/s10342-023-01565-w](<https://doi.org/10.1007/s10342-023-01565-w>) · Fundort <https://link.springer.com/article/10.1007/s10342-023-01565-w> · freie Fassung <https://link.springer.com/content/pdf/10.1007/s10342-023-01565-w.pdf>
  Hindernis: frei, von Hand abrufbar. Wofür: Vollständige Kostenfunktion nach Schälrate, Wuchsleistung und Zins.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10342-023-01565-w.
  Suche: `"From the simulation of forest plantation dynamics to the quantification of bark-stripping damage by ungulates"` · Kennung: `ligot-2023-ejfr-schaelkosten`
- **Massei, Giovanna; Cowan, Dave P.; Coats, Julia (2021):** A Novel Method for Detecting Wild Boar Presence. *Human–Wildlife Interactions* 15(1).
  DOI [10.26077/168b-a33c](<https://doi.org/10.26077/168b-a33c>) · Fundort <https://digitalcommons.usu.edu/hwi/vol15/iss1/14> · freie Fassung <https://digitalcommons.usu.edu/hwi/vol15/iss1/14>
  Hindernis: frei, von Hand abrufbar (laut Verlagsseite CC BY 4.0; der PDF-Abruf wurde beim Prüfabruf mit 403 abgewiesen). Wofür: Einzige gefundene Feldprüfung eines Holzteer-Lockstoffs (Birkenteer) am Wildschwein mit Kamerafallen; Belegfrage zu Teer-Lockmitteln (Buchenholzteer) bei der Lockjagd auf Schwarzwild.
  Nachweis: verifiziert – Verlagsseite (Metadaten bepress_citation_*) https://digitalcommons.usu.edu/hwi/vol15/iss1/14; OpenAlex https://openalex.org/W3192283318.
  Anmerkung: Seitenzählung: Artikel 14 in Bd. 15(1); Seitenangaben nicht ermittelt.
  Suche: `"A Novel Method for Detecting Wild Boar Presence" Massei Human-Wildlife Interactions 2021` · Kennung: `massei-2021-wildschwein-birkenteer`
- **Mateo-Tomás, Patricia; Olea, Pedro P.; Moleón, Marcos; Vicente, Joaquín; Botella, Francisco; Selva, Nuria; Viñuela, Javier; Sánchez-Zapata, José Antonio (2015):** From regional to global patterns in vertebrate scavenger communities subsidized by big game hunting. *Diversity and Distributions* 21(8): 913–924.
  DOI [10.1111/ddi.12330](<https://doi.org/10.1111/ddi.12330>) · ISSN 1366-9516 · Fundort <https://doi.org/10.1111/ddi.12330>
  Hindernis: Bezahlschranke (OpenAlex: closed). Wofür: Artenspektrum und Verzehranteile an Jagdresten (Aufbruch) in Europa und weltweit, inkl. Mitteleuropa; Besucherwahrscheinlichkeiten für Luderplätze.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/ddi.12330.
  Suche: `"vertebrate scavenger communities subsidized by big game hunting"` · Kennung: `mateo-tomas-2015-aasfresser-jagdreste`
- **Meier; u. a. (2025):** Hunter movement and habitat use affect observation rate of white-tailed deer (Odocoileus virginianus). *Wildlife Research* 52(4).
  DOI [10.1071/WR24114](<https://doi.org/10.1071/WR24114>)
  Hindernis: frei, von Hand abrufbar (Verlagsseite und Hochschulserver weisen automatische Abrufe ab (403).). Wofür: Sichtungen je Ansitz oder Pirschgang nach Gehtempo und Deckung; möglicher Ersatz für den Anblickfaktor der Pirsch.
  Nachweis: teilweise bestätigt – https://doi.org/10.1071/WR24114.
  Suche: `"Hunter movement and habitat use affect observation rate of white-tailed deer (Odocoileus virginianus)"` · Kennung: `meier-2025-jaegerbewegung-sichtungsrate`
- **Moeller, Anna K.; Lukacs, Paul M.; Horne, Jon S. (2018):** Three novel methods to estimate abundance of unmarked animals using remote cameras. *Ecosphere* 9(8): e02331.
  DOI [10.1002/ecs2.2331](<https://doi.org/10.1002/ecs2.2331>) · ISSN 2150-8925 · Fundort <https://doi.org/10.1002/ecs2.2331> · freie Fassung <https://onlinelibrary.wiley.com/doi/pdfdirect/10.1002/ecs2.2331>
  Hindernis: frei, von Hand abrufbar (Verlagsseite (Wiley) und Repositorien mit Cloudflare-Prüfung („Just a moment“); nicht umgangen; CC BY laut OpenAlex; Dissertation der Erstautorin (ScholarWorks Montana) ebenfalls hinter Cloudflare). Wofür: Raum-Zeit-Modelle ohne Individualerkennung (space-to-event, time-to-event, instantaneous sampling): Annahmen, nötige Eingaben (Sichtfläche, Momentaufnahmen), Genauigkeit in Simulation und Feld (Wapiti).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1002/ecs2.2331; OpenAlex (Lizenz cc-by) https://api.openalex.org/works/doi:10.1002/ecs2.2331.
  Suche: `"Three novel methods to estimate abundance of unmarked animals using remote cameras" Moeller Lukacs Horne` · Kennung: `moeller-2018-ste-tte-kamerafallen`
- **Mols, Bjorn; Lambers, Evert; Cromsigt, Joris P. G. M.; Kuijper, Dries P. J.; Smit, Christian (2022):** Recreation and hunting differentially affect deer behaviour and sapling performance. *Oikos* 2022(1): e08448.
  DOI [10.1111/oik.08448](<https://doi.org/10.1111/oik.08448>) · Fundort <https://doi.org/10.1111/oik.08448>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY 3.0) beim Verlag; Verlagsseite beim Abruf hinter Bot-Prüfung). Wofür: Einziger gefundener Beleg, wie Erholungsnutzung über das Verhalten von Hirschen den Verbiss an Jungbäumen verändert – im Vergleich zur Jagd. Kernstück für die Spielkette Besucher → Wildverteilung → Verjüngung.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/oik.08448.
  Anmerkung: Crossref nennt Erscheinen online am 02.12.2021, Jahrgang 2022.
  Suche: `"Recreation and hunting differentially affect deer behaviour and sapling performance" Mols Oikos` · Kennung: `mols-2022-erholung-jagd-verbiss-jungbaeume`
- **Morelle, Kevin; Podgórski, Tomasz; Prévot, Céline; Keuling, Oliver; Lehaire, François; Lejeune, Philippe (2015):** Towards understanding wild boar Sus scrofa movement: a synthetic movement ecology approach. *Mammal Review* 45(1): 15–29.
  DOI [10.1111/mam.12028](<https://doi.org/10.1111/mam.12028>) · ISSN 0305-1838 · Fundort <https://doi.org/10.1111/mam.12028>
  Hindernis: Bezahlschranke (Wiley, keine freie Fassung geprüft). Wofür: Übersicht über Streifgebiete, Tagesstrecken und Bewegungszustände aus vielen Studien; Rahmen für Zustandsmodell Ruhen/Äsen/Ziehen/Flucht.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/mam.12028.
  Anmerkung: Online 2014, Heft 2015.
  Suche: `"Towards understanding wild boar Sus scrofa movement" Morelle 2015 Mammal Review` · Kennung: `morelle-2015-wildschwein-bewegungsoekologie-review`
- **Morellet, Nicolas; Gaillard, Jean-Michel; Hewison, A. J. Mark; Ballon, Philippe; Boscardin, Yves; Duncan, Patrick; Klein, François; Maillard, Daniel (2007):** Indicators of ecological change: new tools for managing populations of large herbivores. *Journal of Applied Ecology* 44(3): 634–643.
  DOI [10.1111/j.1365-2664.2007.01307.x](<https://doi.org/10.1111/j.1365-2664.2007.01307.x>) · ISSN 0021-8901 · Fundort <https://doi.org/10.1111/j.1365-2664.2007.01307.x>
  Hindernis: Bezahlschranke (Wiley-Volltext beim Abruf gesperrt (HTTP 403); HAL hal-00185966 ohne Datei (openAccess false)). Wofür: Wissenschaftliche Begründung des französischen ICE-Systems (Körperweiser, Abundanzindizes, Verbissindizes statt Zählung); Zeitverzug und Störgrößen der Weiser; Grundlage für das Spiel-Messinstrument Körperweiser.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1365-2664.2007.01307.x; HAL https://hal.inrae.fr/hal-00185966.
  Suche: `"Indicators of ecological change: new tools for managing populations of large herbivores" Morellet 2007` · Kennung: `morellet-2007-indicators-ecological-change`
- **Morellet, Nicolas; Klein, François; Solberg, Erling; Andersen, Reidar (2011):** The census and management of populations of ungulates in Europe. In: Putman, Rory; Apollonio, Marco; Andersen, Reidar (Hrsg.): *Ungulate Management in Europe: Problems and Practices*. Cambridge, Cambridge University Press, S. 106–143.
  DOI [10.1017/CBO9780511974137.006](<https://doi.org/10.1017/CBO9780511974137.006>) · ISBN 9780521760591
  Hindernis: Bezahlschranke. Wofür: Europäische Übersicht der Zählverfahren (Zähltreiben, Ansitz, Fährten, Rückrechnung) mit der italienischen Fang-Wiederfang-Prüfung der Zähltreiben (Übersehrate 20–25 %, bisher nur sekundär über ehrhart-2016).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1017/CBO9780511974137.006.
  Suche: `"The census and management of populations of ungulates in Europe" Morellet Klein Solberg Andersen` · Kennung: `morellet-2011-census-management-ungulates-europe`
- **Morse, Marius A.; Balser, Donald S. (1961):** Fox Calling as a Hunting Technique. *The Journal of Wildlife Management* 25(2): 148–154.
  DOI [10.2307/3798672](<https://doi.org/10.2307/3798672>) · ISSN 0022-541X · Fundort <https://www.jstor.org/stable/3798672>
  Hindernis: Bezahlschranke (JSTOR). Wofür: Klassische Messung der Ansprechrate von Füchsen auf Reizrufe (Hasenklage) mit Tages- und Jahreszeit; Kernquelle für Erfolgsquote und Zeitfenster der Reizjagd.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2307/3798672 (Startseite 148); Endseite 154 nach Literaturliste in sumner-hill-1980-praedatorenruf-duftstationen-alabama.
  Suche: `"Fox Calling as a Hunting Technique" Morse Balser 1961 Journal of Wildlife Management` · Kennung: `morse-balser-1961-fuchs-reizjagd`
- **Moser, Barbara; Schütz, Martin; Hindenlang, Karin E. (2008):** Resource selection by roe deer: Are windthrow gaps attractive feeding places? *Forest Ecology and Management* 255(3-4): 1179-1185.
  DOI [10.1016/j.foreco.2007.10.023](<https://doi.org/10.1016/j.foreco.2007.10.023>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2007.10.023>
  Hindernis: Bezahlschranke (Laut OpenAlex keine freie Fassung (23.12.2026); Zugang beim Verlag nicht geprüft.). Wofür: Gegenbeleg zur Annahme sa-verbiss-oeffnung: Laut Schwegmann u. a. 2026 abweichende Ergebnisse zur Vorliebe des Rehs für Lücken; bisher nur über Dritte bekannt.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2007.10.023.
  Suche: `"Are windthrow gaps attractive feeding places" Moser 2008` · Kennung: `moser-2008-reh-windwurfluecken-aesung`
- **Murton, R. K.; Westwood, N. J.; Isaacson, A. J. (1974):** A Study of Wood-Pigeon Shooting: The Exploitation of a Natural Animal Population. *The Journal of Applied Ecology* 11(1).
  DOI [10.2307/2402005](<https://doi.org/10.2307/2402005>) · ISSN 0021-8901 · Fundort <https://www.jstor.org/stable/2402005>
  Hindernis: Bezahlschranke (JSTOR). Wofür: Versuche zur Lockbildjagd auf Ringeltauben (Zahl der Lockbilder, Anflüge, Strecke) und Wirkung der Bejagung auf den Bestand; Kernquelle für die Taubenjagd.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2307/2402005.
  Anmerkung: Startseite 61; Endseite uneinheitlich angegeben (OpenAlex 65), nicht geprüft.
  Suche: `"A Study of Wood-Pigeon Shooting" Murton Westwood Isaacson 1974` · Kennung: `murton-1974-ringeltaube-bejagung`
- **Mysterud, Atle; Meisingset, Erling L.; Veiberg, Vebjørn; Langvatn, Rolf; Solberg, Erling J.; Loe, Leif Egil; Stenseth, Nils Chr. (2007):** Monitoring population size of red deer Cervus elaphus: an evaluation of two types of census data from Norway. *Wildlife Biology* 13(3): 285–298.
  DOI [10.2981/0909-6396(2007)13\[285:MPSORD\]2.0.CO;2](<https://doi.org/10.2981/0909-6396(2007)13[285:MPSORD]2.0.CO;2>) · ISSN 0909-6396 · Fundort <https://doi.org/10.2981/0909-6396(2007)13[285:MPSORD]2.0.CO;2>
  Hindernis: frei, von Hand abrufbar (Open Access bei BioOne, aber der Abruf lief auf eine Skript-/Bot-Prüfung; nicht umgangen). Wofür: Vergleich von „gesehenen Hirschen“ der Jäger und Frühjahrszählungen mit Kohortenanalyse beim Rotwild; Genauigkeit der Jägerbeobachtung als Messinstrument.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works?query.bibliographic=Mysterud+Monitoring+population+size+of+red+deer.
  Suche: `"Monitoring population size of red deer" Mysterud 2007 Wildlife Biology` · Kennung: `mysterud-2007-rotwild-zensusdaten-norwegen`
- **Mäck, Ulrich; Jürgens, Maria-Elisabeth (1999):** Aaskrähe, Elster und Eichelhäher in Deutschland: Bericht über den Kenntnisstand und die Diskussionen zur Rolle von Aaskrähe (Corvus corone), Elster (Pica pica) und Eichelhäher (Garrulus glandarius) im Naturhaushalt sowie die Notwendigkeit eines Bestandsmanagements. Bundesamt für Naturschutz. Münster: BfN-Schriftenvertrieb im Landwirtschaftsverlag.
  ISBN 978-3-7843-3804-0 · DNB <https://d-nb.info/958396493>
  Hindernis: nur gedruckt (kein freies PDF gefunden; Bibliothek). Wofür: Deutsche Gesamtschau zu Rabenvogeldichten, Bejagungsstrecken und Wirkung der Bejagung auf Bestand und Schäden; Grundlage für Krähenjagd im Spiel.
  Nachweis: verifiziert – DNB https://d-nb.info/958396493.
  Suche: `"Aaskrähe, Elster und Eichelhäher in Deutschland" Mäck Jürgens 1999` · Kennung: `maeck-juergens-1999-aaskraehe-elster-eichelhaeher`
- **N. N. (o. J.):** Masterarbeit zur Revierbefragung Schwarzwildbewirtschaftung Baden-Württemberg, Jagdjahr 2016/17 (Arbeitstitel; Titel und Verfasser nicht ermittelt).
  Hindernis: Zugang ungeklärt (Werk nicht bibliografisch nachgewiesen; nur als Grundlage der Tagungsbandbeiträge zur WILD-Befragung Baden-Württemberg genannt. Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.). Wofür: Zeitaufwand je erlegtem Stück nach Jagdart, insbesondere Stunden je Stück auf der Pirsch (im Tagungsband nur als nicht ablesbare Abbildung); würde die Spielannahmen sa-pirsch-anblickfaktor und sa-pirsch-erlegung-nach-anblick des Wildmoduls ersetzen.
  Nachweis: unbestätigt – Hinweis in Sigmund, Arnold, Bauch (2018): Schwarzwildbewirtschaftung im Wandel, Wildforschung in Baden-Württemberg Bd. 13, S. 39–43.
  Anmerkung: Werk nicht ermittelt: Websuche am 25.12.2026 sowie Crossref und DNB ohne Treffer auf eine solche Masterarbeit. Bisher: Alternativ die Tabellenwerte zu Abb. 3 des Tagungsbeitrags bei der Wildforschungsstelle Aulendorf erfragen (Anfrage).
  Suche: `Fachhochschule Erfurt Masterarbeit Schwarzwild Baden-Württemberg Befragung Jagdarten Zeitaufwand 2017 OR 2018 Wildforschungsstelle Aulendorf` · Kennung: `fh-erfurt-oj-masterarbeit-schwarzwildbewirtschaftung-bw`
- **Nadjafzadeh, Mirjam; Hofer, Heribert; Krone, Oliver (2013):** The link between feeding ecology and lead poisoning in white-tailed eagles. *The Journal of Wildlife Management* 77(1): 48–57.
  DOI [10.1002/jwmg.440](<https://doi.org/10.1002/jwmg.440>) · ISSN 0022-541X · Fundort <https://doi.org/10.1002/jwmg.440>
  Hindernis: Bezahlschranke (OpenAlex: closed). Wofür: Begutachtete Fassung des Zusammenhangs zwischen Aufbruch/Aas jagdbarer Säuger in der Seeadlernahrung und Bleivergiftung; Ergänzung zu krone-2010-seeadler-blei-schlussbericht.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1002/jwmg.440.
  Suche: `"The link between feeding ecology and lead poisoning in white-tailed eagles"` · Kennung: `nadjafzadeh-2013-seeadler-nahrung-blei`
- **NatureScot (o. J.):** NatureScot Research Report 1311 – Tierschutzfragen beim Nachtabschuss mit Bildverstärker- und Wärmebildtechnik.
  freie Fassung <https://www.nature.scot/doc/naturescot-research-report-1311-study-determine-deer-welfare-issues-relating-use-image-intensifying>
  Hindernis: frei, von Hand abrufbar (Server weist automatische Abrufe ab (403); im Browser frei.). Wofür: Verwundungen und Schussabstände nachts mit Wärmebildtechnik im Vergleich zum Tag.
  Nachweis: teilweise bestätigt – https://www.nature.scot/doc/naturescot-research-report-1311-study-determine-deer-welfare-issues-relating-use-image-intensifying.
  Suche: `"NatureScot Research Report 1311 – Tierschutzfragen beim Nachtabschuss mit Bildverstärker- und Wärmebildtechnik"` · Kennung: `naturescot-rr1311-nachtabschuss-technik`
- **NatureScot (o. J.):** NatureScot Research Report 1333.
  Hindernis: frei, von Hand abrufbar (Server weist automatische Abrufe ab (403); im Browser frei.). Wofür: Personentage je erlegtem Hirsch in Schottland für Pirsch und Bergung (Suchmaschinentext: rund ein halber Tag je Stück).
  Nachweis: teilweise bestätigt – Trefferliste einer Websuche vom 23.12.2026; Volltext nicht geöffnet.
  Suche: `"NatureScot Research Report 1333"` · Kennung: `naturescot-rr1333-stunden-je-hirsch`
- **Newsome, Thomas M.; Dellinger, Justin A.; Pavey, Chris R.; Ripple, William J.; Shores, Carolyn R.; Wirsing, Aaron J.; Dickman, Christopher R. (2015):** The ecological effects of providing resource subsidies to predators. *Global Ecology and Biogeography* 24(1): 1–11.
  DOI [10.1111/geb.12236](<https://doi.org/10.1111/geb.12236>) · ISSN 1466-822X · Fundort <https://doi.org/10.1111/geb.12236> · freie Fassung <https://onlinelibrary.wiley.com/doi/pdfdirect/10.1111/geb.12236>
  Hindernis: frei, von Hand abrufbar (OpenAlex: bronze (beim Verlag frei); automatischer Abruf HTTP 403 (Bot-Schutz), nicht umgangen). Wofür: Übersicht, wie Nahrungssubventionen (Luder, Aufbruch, Abfälle) Dichte und Verhalten von Prädatoren und deren Beutetiere verändern; Grundlage für Luderplatz-Wirkung auf Fuchs und Bodenbrüter.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/geb.12236.
  Suche: `"The ecological effects of providing resource subsidies to predators"` · Kennung: `newsome-2015-nahrungssubventionen-praedatoren`
- **Nilsen, Erlend B.; Linnell, John D. C.; Odden, John; Andersen, Reidar (2009):** Climate, season, and social status modulate the functional response of an efficient stalking predator: the Eurasian lynx. *Journal of Animal Ecology* 78(4): 741-751.
  DOI [10.1111/j.1365-2656.2009.01547.x](<https://doi.org/10.1111/j.1365-2656.2009.01547.x>) · ISSN 0021-8790 · Fundort <https://doi.org/10.1111/j.1365-2656.2009.01547.x>
  Hindernis: Bezahlschranke (Zugang beim Verlag nicht geprüft; keine freie Fassung gelesen.). Wofür: Risse je Luchs in Abhängigkeit von der Rehdichte, mit Halbsättigung und getrennt nach Luchsin, führender Luchsin und Kuder; ersetzt die Annahme za-reh-luchs-halbsaettigung im Zusatzmodul Rehbestand.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1365-2656.2009.01547.x.
  Suche: `"functional response of an efficient stalking predator" Nilsen 2009` · Kennung: `nilsen-2009-luchs-funktionelle-reaktion`
- **Nilsen, Erlend B.; Gaillard, Jean-Michel; Andersen, Reidar; Odden, John; Delorme, Daniel; Van Laere, Guy; Linnell, John D. C. (2009):** A slow life in hell or a fast life in heaven: demographic analyses of contrasting roe deer populations. *Journal of Animal Ecology* 78(3): 585-594.
  DOI [10.1111/j.1365-2656.2009.01523.x](<https://doi.org/10.1111/j.1365-2656.2009.01523.x>) · ISSN 0021-8790 · Fundort <https://doi.org/10.1111/j.1365-2656.2009.01523.x>
  Hindernis: Bezahlschranke (Zugang beim Verlag nicht geprüft; keine freie Fassung gelesen.). Wofür: Überlebens- und Fortpflanzungsraten von Rehen in gegensätzlichen Beständen; Prüfstein für das Kitzüberleben im Satz Thüringen des Zusatzmoduls Rehbestand.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1365-2656.2009.01523.x.
  Suche: `"A slow life in hell or a fast life in heaven" roe deer` · Kennung: `nilsen-2009-reh-demografie-vergleich`
- **Norum, Jørgen Kvernhaugen; Lone, Karen; Linnell, John D. C.; Odden, John; Loe, Leif Egil; Mysterud, Atle (2015):** Landscape of risk to roe deer imposed by lynx and different human hunting tactics. *European Journal of Wildlife Research* 61(6): 831-840.
  DOI [10.1007/s10344-015-0959-8](<https://doi.org/10.1007/s10344-015-0959-8>) · ISSN 1612-4642
  Hindernis: Bezahlschranke. Wofür: Schussentfernungen beim Reh getrennt nach Drückjagd mit Flinte, Drückjagd mit Büchse, Pirsch und Ansitz sowie Vegetationsdichte am Erlegungsort; einzige gefundene Studie mit Schussdistanz je Jagdtaktik.
  Nachweis: verifiziert – Crossref, https://api.crossref.org/works/10.1007/s10344-015-0959-8.
  Anmerkung: Im Auftrag oft als „Lone et al.“ zitiert; Erstautor laut Crossref Norum. Die Doktorarbeit von K. Lone (NMBU 2015) könnte das Manuskript enthalten; der Abruf brach ab.
  Suche: `Norum Lone Linnell Odden Loe Mysterud 2015 "Landscape of risk to roe deer"` · Kennung: `norum-2015-reh-risikolandschaft-luchs-jagd`
- **Oja, Ragne; Kaasik, Ants; Valdmann, Harri (2014):** Winter severity or supplementary feeding—which matters more for wild boar? *Acta Theriologica* 59(4): 553–559.
  DOI [10.1007/s13364-014-0190-0](<https://doi.org/10.1007/s13364-014-0190-0>)
  Hindernis: Bezahlschranke (OpenAlex closed, kein Abstract verfügbar). Wofür: Direkter Vergleich Winterhärte gegen Fütterungsmenge als Treiber des Bestandswachstums (Estland); Größe für einen Fütterungseffekt im Wildmodul.
  Nachweis: verifiziert – https://api.openalex.org/works/W2016108699.
  Suche: `"Winter severity or supplementary feeding" Oja Kaasik Valdmann 2014` · Kennung: `oja-2014-winterhaerte-fuetterung`
- **Palencia, Pablo; Rowcliffe, J. Marcus; Vicente, Joaquín; Acevedo, Pelayo (2021):** Assessing the camera trap methodologies used to estimate density of unmarked populations. *Journal of Applied Ecology* 58(8): 1583–1592.
  DOI [10.1111/1365-2664.13913](<https://doi.org/10.1111/1365-2664.13913>) · ISSN 0021-8901 · Fundort <https://doi.org/10.1111/1365-2664.13913> · freie Fassung <https://onlinelibrary.wiley.com/doi/pdfdirect/10.1111/1365-2664.13913>
  Hindernis: frei, von Hand abrufbar (Verlagsseite (Wiley) und Repositorien mit Cloudflare-Prüfung („Just a moment“); nicht umgangen; Zweitfassungen bei Digital.CSIC (Serverfehler 502), UCL Discovery (Cloudflare) und RUIdeRA (403)). Wofür: Direkter Vergleich REM, Kamerafallen-Distanzstichprobe und REST an Wildschwein, Reh und Rotfuchs in Europa: Abweichungen zwischen den Methoden, Präzision, Aufwand; Kernstudie für die Simulationsgröße Messfehler.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/1365-2664.13913; OpenAlex (Lizenz cc-by-nc-nd) https://api.openalex.org/works/doi:10.1111/1365-2664.13913.
  Suche: `"Assessing the camera trap methodologies used to estimate density of unmarked populations" Palencia` · Kennung: `palencia-2021-kamerafallen-methodenvergleich`
- **Pallemaerts, Lynn; Vercammen, Jan; Boone, Niko; Devisscher, Sander; D'hondt, Bram; Esprit, Marc; Gelaude, Emilie; Goessens, Stefaan; Huysentruyt, Frank; Neukermans, Axel; Rutten, Anneleen; Van de Kerckhove, Peter; Van der Aa, Beatrijs; Engels, Patrick; Casaer, Jim (2026):** Integrating hunter-collected effort data and ecological indicators for adaptive roe deer Capreolus capreolus management in northern Belgium. *Wildlife Biology*: e01660.
  DOI [10.1002/wlb3.01660](<https://doi.org/10.1002/wlb3.01660>) · ISSN 1903-220X · Fundort <https://doi.org/10.1002/wlb3.01660>
  Hindernis: frei, von Hand abrufbar (CC BY 4.0, aber Wiley-Seite verlangt eine Browserprüfung; nicht automatisch abrufbar). Wofür: Jägertagebücher (Ansitzstunden, Sichtungen und Erlegungen je Aufwand) über mehrere Jahre in zwei Wäldern; Verlauf von Sichtungen/Erlegungen je Stunde bei sinkendem Bestand, Tages- und Jahreszeit.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1002/wlb3.01660.
  Suche: `Pallemaerts 2026 "hunter-collected effort data" roe deer Belgium` · Kennung: `pallemaerts-2026-jaegeraufwand-reh-flandern`
- **Peris, Albert; Closa-Sebastià, Francesc; Marco, Ignasi; Serrano, Emmanuel; Casas-Díaz, Encarna (2019):** Baiting improves wild boar population size estimates by camera trapping. *Mammalian Biology* 98: 28–35.
  DOI [10.1016/j.mambio.2019.07.005](<https://doi.org/10.1016/j.mambio.2019.07.005>) · Fundort <https://doi.org/10.1016/j.mambio.2019.07.005>
  Hindernis: Bezahlschranke (Verlag Elsevier, heute bei Springer; dort gesperrt, nicht abgerufen). Wofür: Um welchen Faktor Köder die Ereignisrate und die geschätzte Rottengröße beim Wildschwein erhöhen; ersetzt den fehlenden Kirrungsfaktor im Kameramodell.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.mambio.2019.07.005.
  Suche: `"Baiting improves wild boar population size estimates by camera trapping"` · Kennung: `peris-2019-koeder-wildschwein-kamera`
- **Pfeffer, Sabine E.; Spitzer, Robert; Allen, Andrew M.; Hofmeester, Tim R.; Ericsson, Göran; Widemo, Fredrik; Singh, Navinder J.; Cromsigt, Joris P. G. M. (2018):** Pictures or pellets? Comparing camera trapping and dung counts as methods for estimating population densities of ungulates. *Remote Sensing in Ecology and Conservation* 4(2): 173–183.
  DOI [10.1002/rse2.67](<https://doi.org/10.1002/rse2.67>) · ISSN 2056-3485 · Fundort <https://doi.org/10.1002/rse2.67> · freie Fassung <https://zslpublications.onlinelibrary.wiley.com/doi/pdfdirect/10.1002/rse2.67>
  Hindernis: frei, von Hand abrufbar (Verlagsseite (Wiley) und Repositorien mit Cloudflare-Prüfung („Just a moment“); nicht umgangen; Manuskripte bei SLU Epsilon und WUR eDepot ebenfalls hinter Cloudflare). Wofür: Vergleich REM-Kameradichten mit Losungszählung für Reh, Rothirsch, Elch und Wildschwein (Schweden): Abweichung, Präzision, Aufwand; einzige Validierung an Reh und Rothirsch gegen Losung.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1002/rse2.67; OpenAlex (Lizenz cc-by-nc) https://api.openalex.org/works/doi:10.1002/rse2.67.
  Anmerkung: Gebiet in Schweden, nicht Mitteleuropa.
  Suche: `"Pictures or pellets? Comparing camera trapping and dung counts" Pfeffer 2018` · Kennung: `pfeffer-2018-kamerafallen-losungszaehlung`
- **Podgórski, Tomasz; Baś, Grzegorz; Jędrzejewska, Bogumiła; Sönnichsen, Leif; Śnieżko, Stanisław; Jędrzejewski, Włodzimierz; Okarma, Henryk (2013):** Spatiotemporal behavioral plasticity of wild boar (Sus scrofa) under contrasting conditions of human pressure: primeval forest and metropolitan area. *Journal of Mammalogy* 94(1): 109–119.
  DOI [10.1644/12-MAMM-A-038.1](<https://doi.org/10.1644/12-MAMM-A-038.1>) · ISSN 0022-2372 · Fundort <https://doi.org/10.1644/12-MAMM-A-038.1>
  Hindernis: Bezahlschranke (Oxford University Press; laut OpenAlex keine freie Fassung (25.12.2026)). Wofür: Tagesstrecken, Aktivität und Tag-Nacht-Verschiebung im Urwald Białowieża gegenüber Stadtrand Krakau; mitteleuropäischer Vergleichswert zu Menschendruck.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1644/12-MAMM-A-038.1.
  Suche: `"Spatiotemporal behavioral plasticity of wild boar" Podgórski 2013` · Kennung: `podgorski-2013-wildschwein-verhalten-stadt-urwald`
- **Reimoser, F.; Suchant, R. (1992):** Systematische Kontrollzäune zur Feststellung des Wildeinflusses auf die Waldvegetation. *Allgemeine Forst- und Jagdzeitung* 163: 27–31.
  Hindernis: nur gedruckt (Jahrgang 1992 nicht frei online gefunden; weder bei Crossref noch bei OpenAlex verzeichnet; Bibliothek oder Fernleihe). Wofür: Grundverfahren der Vergleichsflächenpaare (Weisergatter), auf das sich BioWild, Hessen-Forst und das Brandenburger Kontrollzaunverfahren berufen; Primärbeleg für Anlage, Paarung und Auswertung.
  Nachweis: teilweise bestätigt – Literaturverzeichnis in Ammer u. a. 2010, Der Wald-Wild-Konflikt, https://doi.org/10.17875/gup2010-280; zitiert im BioWild-Schlussbericht (Abb. 4), https://www.anw-deutschland.de/eip/eip_media.php?f=Biowild+Schlussbericht+Endf.pdf&m=1164&i=0&d=5e0&fl=43072105.
  Anmerkung: Crossref- und OpenAlex-Suche am 21.12.2026 ohne Treffer; Vornamen nicht am Original geprüft.
  Suche: `"Systematische Kontrollzäune zur Feststellung des Wildeinflusses auf die Waldvegetation" Reimoser Suchant 1992` · Kennung: `reimoser-1992-systematische-kontrollzaeune`
- **Rowcliffe, J. Marcus; Field, Juliet; Turvey, Samuel T.; Carbone, Chris (2008):** Estimating animal density using camera traps without the need for individual recognition. *Journal of Applied Ecology* 45(4): 1228–1236.
  DOI [10.1111/j.1365-2664.2008.01473.x](<https://doi.org/10.1111/j.1365-2664.2008.01473.x>) · ISSN 0021-8901 · Fundort <https://doi.org/10.1111/j.1365-2664.2008.01473.x> · freie Fassung <https://onlinelibrary.wiley.com/doi/pdfdirect/10.1111/j.1365-2664.2008.01473.x>
  Hindernis: frei, von Hand abrufbar (Verlagsseite (Wiley) und Repositorien mit Cloudflare-Prüfung („Just a moment“); nicht umgangen; Zweitfassung bei UCL Discovery ebenfalls hinter Cloudflare). Wofür: Primärquelle des Random Encounter Model: Formel, Annahmen (Gasmodell, zufällige Kamerastandorte), Mindestaufwand (Begegnungen, Kameratage) und die ursprüngliche Validierung im Gehege; bisher nur sekundär über Palencia u. a. 2022 und Wohlfahrt u. a. 2025 belegt.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1365-2664.2008.01473.x; OpenAlex (OA-Status bronze) https://api.openalex.org/works/doi:10.1111/j.1365-2664.2008.01473.x.
  Suche: `"Estimating animal density using camera traps without the need for individual recognition" Rowcliffe 2008` · Kennung: `rowcliffe-2008-random-encounter-model`
- **Rüegg, Dani; Nigg, Heinz (2003):** Mehrstufige Verjüngungskontrollen und Grenzwerte für die Verbissintensität. *Schweizerische Zeitschrift für Forstwesen* 154(8): 314–321.
  DOI [10.3188/szf.2003.0314](<https://doi.org/10.3188/szf.2003.0314>) · ISSN 0036-7818 · Fundort <https://doi.org/10.3188/szf.2003.0314> · freie Fassung <https://www.e-periodica.ch/digbib/view?pid=szf-003:2003:154::708>
  Hindernis: frei, von Hand abrufbar (frei bei e-periodica; Seite war beim Prüfabruf ohne Zugangsprüfung erreichbar). Wofür: Klärt die Herkunft der Grenzwerte der Verbissintensität.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.3188/szf.2003.0314.
  Anmerkung: Zweite DOI bei e-periodica: 10.5169/seals-1098190.
  Suche: `"Mehrstufige Verjüngungskontrollen und Grenzwerte für die Verbissintensität" Rüegg Nigg 2003` · Kennung: `rueegg-2003-verjuengungskontrollen-grenzwerte`
- **Schröder, W. (1976):** Zur Populationsökologie und zum Management des Rothirsches (Cervus elaphus L.): Dargestellt an einem Simulationsmodell und der Reproduktionsleistung des Rothirschbestandes im Harz.
  Hindernis: nur gedruckt (Habilitationsschrift; Crossref, DNB ohne Treffer, daher nur Hochschulbibliothek (vermutet).). Wofür: Fruchtbarkeit nach Alter im Harz.
  Nachweis: teilweise bestätigt – Literaturverzeichnis von Bauling und Rühe 2012, https://www.zobodat.at/pdf/Beitr-Jagd-Wildforschung_37_0273-0281.pdf.
  Anmerkung: Habilitationsschrift.
  Suche: `"Zur Populationsökologie und zum Management des Rothirsches (Cervus elaphus L.): Dargestellt an einem Simulationsmodell und der Reproduktionsleistung des Rothirschbestandes im Harz" Schröder 1976` · Kennung: `schroeder-1976-populationsoekologie-rothirsch-harz`
- **Schulze, Ernst-Detlef; u. a. (2014):** Ungulate browsing causes species loss in deciduous forests independent of community dynamics and silvicultural management in Central and Southeastern Europe. *Annals of Forest Research*.
  DOI [10.15287/afr.2014.273](<https://doi.org/10.15287/afr.2014.273>)
  Hindernis: frei, von Hand abrufbar (Zeitschrift und Repositorium sperren automatische Abrufe; von Hand im Browser frei.). Wofür: Verbiss und Artenverlust in Thüringer Laubwäldern; möglicher Beitrag zum Widerspruch zwischen Zaunversuchen und Leittriebverbiss.
  Nachweis: teilweise bestätigt – https://doi.org/10.15287/afr.2014.273.
  Suche: `"Ungulate browsing causes species loss in deciduous forests independent of community dynamics and silvicultural management in Central and Southeastern Europe" Schulze 2014` · Kennung: `schulze-2014-verbiss-thueringen-rumaenien`
- **Stankowich, Theodore; Coss, Richard G. (2006):** Effects of risk assessment, predator behavior, and habitat on escape behavior in Columbian black-tailed deer. *Behavioral Ecology* 18(2): 358–367.
  DOI [10.1093/beheco/arl086](<https://doi.org/10.1093/beheco/arl086>) · Fundort <https://doi.org/10.1093/beheco/arl086>
  Hindernis: Bezahlschranke (Verlagsseite lehnte den Abruf ab (403, 23.12.2026).). Wofür: Einfluss von Geschwindigkeit und Richtung der Annäherung auf die Fluchtdistanz; prüft za-sinn-bewegung.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1093/beheco/arl086.
  Anmerkung: Online 13.12.2006, Heft 2 von 2007.
  Suche: `"Effects of risk assessment, predator behavior, and habitat on escape behavior in Columbian black-tailed deer" Stankowich 2006` · Kennung: `stankowich-coss-2007-schwarzwedelhirsch-flucht`
- **Stankowich, Theodore (2008):** Ungulate flight responses to human disturbance: A review and meta-analysis. *Biological Conservation* 141(9): 2159–2173.
  DOI [10.1016/j.biocon.2008.06.026](<https://doi.org/10.1016/j.biocon.2008.06.026>) · Fundort <https://doi.org/10.1016/j.biocon.2008.06.026>
  Hindernis: Bezahlschranke (Elsevier, kein freier Volltext gefunden). Wofür: Standard-Metaanalyse zu Fluchtdistanzen von Huftieren (Einfluss von Jagd, Hund, Annäherungsart, Abseits des Weges); Grundlage für Spielwerte der Fluchtdistanz Reh/Rothirsch/Gämse.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.biocon.2008.06.026.
  Suche: `"Ungulate flight responses to human disturbance" Stankowich 2008` · Kennung: `stankowich-2008-huftiere-fluchtreaktion-metaanalyse`
- **Stehr, Ferdinand Paul; Kauffert, Johanna; Baumgartner, Elias; Wiesel, Tamara; Thurner, Stefan; Mačuhová, Juliana; Menzel, Annette; König, Andreas (2025):** Visual-acoustic wildlife deterrents as a supporting measure to prevent mowing-related mortality in roe deer fawns. *Ecological Solutions and Evidence* 6(3): e70100.
  DOI [10.1002/2688-8319.70100](<https://doi.org/10.1002/2688-8319.70100>) · Fundort <https://doi.org/10.1002/2688-8319.70100>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY 4.0 laut Crossref); Verlagsseite beim automatischen Abruf durch Zugangsprüfung gesperrt, nicht umgangen). Wofür: Neuere bayerische Feldmessung zur Wirkung von Vergrämung und zur Zahl vermähter Kitze; Fortsetzung von lfl-2020-wildtierrettung-maehtod.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1002/2688-8319.70100.
  Suche: `"Visual-acoustic wildlife deterrents" roe deer fawns Stehr 2025` · Kennung: `stehr-2025-vergraemung-maehtod-rehkitze`
- **Stubbe, Christoph; Zörner, H. (1986):** Der Populationsumsatz des Rehwildes im Wildforschungsgebiet Hakel. *Beiträge zur Jagd- und Wildforschung* 14: 182–194.
  Hindernis: nur gedruckt (Unter der üblichen Adresse bei Zobodat nicht vorhanden (23.12.2026).). Wofür: Sterberaten und Verbleib markierter Rehe nahe Thüringen; Originaldaten zur Hälfte, die nicht auf der Strecke erscheint.
  Nachweis: teilweise bestätigt – Zitiert im Literaturverzeichnis von Siefke und Stubbe 2012, https://www.zobodat.at/pdf/Beitr-Jagd-Wildforschung_37_0237-0260.pdf.
  Suche: `"Der Populationsumsatz des Rehwildes im Wildforschungsgebiet Hakel" Stubbe 1986` · Kennung: `stubbe-zoerner-1986-populationsumsatz-reh-hakel`
- **Stubbe, Christoph; Mehlitz, S.; Peukert, R.; Goretzki, J.; Stubbe, W.; Meynhardt, H. (1989):** Lebensraumnutzung und Populationsumsatz des Schwarzwildes in der DDR. *Beiträge zur Jagd- und Wildforschung* 16: 212–230.
  Hindernis: nur gedruckt (Unter der üblichen Adresse bei Zobodat nicht vorhanden (23.12.2026).). Wofür: Verbleib von 3.344 markierten Sauen; Sterblichkeit für einen deutschen Nettozuwachs.
  Nachweis: teilweise bestätigt – Zitiert im Literaturverzeichnis von Siefke und Stubbe 2012, https://www.zobodat.at/pdf/Beitr-Jagd-Wildforschung_37_0237-0260.pdf.
  Suche: `"Lebensraumnutzung und Populationsumsatz des Schwarzwildes in der DDR" Stubbe 1989` · Kennung: `stubbe-1989-populationsumsatz-schwarzwild-ddr`
- **Stubbe, Christoph; Goretzki, Jürgen (1991):** Höhe und Bedeutung der Defäkationsrate beim Damwild zur Ermittlung der Wilddichte. *Zeitschrift für Jagdwissenschaft* 37(4): 273–277.
  DOI [10.1007/bf02239734](<https://doi.org/10.1007/bf02239734>) · ISSN 0044-2887 · Fundort <https://doi.org/10.1007/bf02239734>
  Hindernis: Bezahlschranke. Wofür: Herkunft der im Eberswalder Losungszählverfahren (Thüringen, Mecklenburg-Vorpommern) verwendeten Defäkationsraten; klärt den Widerspruch zu den britischen Werten (Damwild 24 gegenüber 21,4–25).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/bf02239734.
  Suche: `"Höhe und Bedeutung der Defäkationsrate beim Damwild" Stubbe Goretzki` · Kennung: `stubbe-goretzki-1991-defaekationsrate-damwild`
- **Thurfjell, Henrik; Spong, Göran; Ericsson, Göran (2013):** Effects of hunting on wild boar Sus scrofa behaviour. *Wildlife Biology* 19(1): 87–93.
  DOI [10.2981/12-027](<https://doi.org/10.2981/12-027>) · ISSN 1903-220X · Fundort <https://doi.org/10.2981/12-027>
  Hindernis: frei, von Hand abrufbar (Open Access bei BioOne, aber Bot-Schutz (Incapsula); CORE und SLU-Repositorium hinter Cloudflare-Prüfung – nicht umgangen). Wofür: GPS-Reaktion von Bachen auf Drückjagd mit Hunden gegenüber Ansitz in Schweden (Flucht oder Verstecken), Fluchtstrecken bis 6 km.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2981/12-027.
  Suche: `"Effects of hunting on wild boar Sus scrofa behaviour" Thurfjell 2013` · Kennung: `thurfjell-2013-jagd-verhalten-wildschwein`
- **ThüringenForst AöR (untere Forstbehörden; Inventursteuerung durch das Forstliche Forschungs- und Kompetenzzentrum Gotha) für die Landkreise (2016):** Forstliches Gutachten nach § 32 Abs. 1 ThJG (Verbiss- und Schälgutachten) 2016, Berichte je Landkreis mit Werten je Baumart.
  Hindernis: nicht veröffentlicht (Berichte gehen an die unteren Jagdbehörden; nur auf Anfrage). Wofür: Verbiss- und Schälwerte je Baumart und Kreis 2016 als Eichziel des Wildmoduls nach 2013.
  Nachweis: teilweise bestätigt – Existenz und Dreijahresturnus belegt: Open-Data-Datensatz „Schäl- und Verbissgutachten“ (GDI-Th) http://www.geoproxy.geoportal-th.de/download-service/opendata/forst/FORSTLICHES_GUTACHTEN.zip; Große Anfrage Drs. 6/5775 https://parldok.thueringer-landtag.de/ParlDok/dokument/67334/6_5775_wildtiere_und_deren_bejagung_in_thueringen.pdf.
  Anmerkung: Der Open-Data-Datensatz enthält Geodaten; die textlichen Kreisberichte mit Bewertung sind nicht veröffentlicht. Die Pflicht zum dreijährigen Gutachten wurde durch das Haushaltsbegleitgesetz 2026/2027 aus § 32 Abs. 1 ThJG gestrichen.
  Suche: `Forstliches Gutachten 2016 Thüringen Verbiss Schäle Landkreis ThüringenForst FFK Gotha § 32 ThJG` · Kennung: `thueringenforst-2016-forstliches-gutachten`
- **ThüringenForst AöR (untere Forstbehörden; Inventursteuerung durch das Forstliche Forschungs- und Kompetenzzentrum Gotha) für die Landkreise (2019):** Forstliches Gutachten nach § 32 Abs. 1 ThJG (Verbiss- und Schälgutachten) 2019, Berichte je Landkreis mit Werten je Baumart.
  Hindernis: nicht veröffentlicht (Berichte gehen an die unteren Jagdbehörden; nur auf Anfrage). Wofür: Verbiss- und Schälwerte je Baumart und Kreis 2019 als Eichziel des Wildmoduls nach 2013.
  Nachweis: teilweise bestätigt – Existenz und Dreijahresturnus belegt: Open-Data-Datensatz „Schäl- und Verbissgutachten“ (GDI-Th) http://www.geoproxy.geoportal-th.de/download-service/opendata/forst/FORSTLICHES_GUTACHTEN.zip; Große Anfrage Drs. 6/5775 https://parldok.thueringer-landtag.de/ParlDok/dokument/67334/6_5775_wildtiere_und_deren_bejagung_in_thueringen.pdf.
  Anmerkung: Der Open-Data-Datensatz enthält Geodaten; die textlichen Kreisberichte mit Bewertung sind nicht veröffentlicht. Die Pflicht zum dreijährigen Gutachten wurde durch das Haushaltsbegleitgesetz 2026/2027 aus § 32 Abs. 1 ThJG gestrichen.
  Suche: `Forstliches Gutachten 2019 Thüringen Verbiss Schäle Landkreis ThüringenForst FFK Gotha § 32 ThJG` · Kennung: `thueringenforst-2019-forstliches-gutachten`
- **ThüringenForst AöR (untere Forstbehörden; Inventursteuerung durch das Forstliche Forschungs- und Kompetenzzentrum Gotha) für die Landkreise (2022):** Forstliches Gutachten nach § 32 Abs. 1 ThJG (Verbiss- und Schälgutachten) 2022, Berichte je Landkreis mit Werten je Baumart.
  Hindernis: nicht veröffentlicht (Berichte gehen an die unteren Jagdbehörden; nur auf Anfrage). Wofür: Verbiss- und Schälwerte je Baumart und Kreis 2022 als Eichziel des Wildmoduls nach 2013.
  Nachweis: teilweise bestätigt – Existenz und Dreijahresturnus belegt: Open-Data-Datensatz „Schäl- und Verbissgutachten“ (GDI-Th) http://www.geoproxy.geoportal-th.de/download-service/opendata/forst/FORSTLICHES_GUTACHTEN.zip; Große Anfrage Drs. 6/5775 https://parldok.thueringer-landtag.de/ParlDok/dokument/67334/6_5775_wildtiere_und_deren_bejagung_in_thueringen.pdf.
  Anmerkung: Der Open-Data-Datensatz enthält Geodaten; die textlichen Kreisberichte mit Bewertung sind nicht veröffentlicht. Die Pflicht zum dreijährigen Gutachten wurde durch das Haushaltsbegleitgesetz 2026/2027 aus § 32 Abs. 1 ThJG gestrichen.
  Suche: `Forstliches Gutachten 2022 Thüringen Verbiss Schäle Landkreis ThüringenForst FFK Gotha § 32 ThJG` · Kennung: `thueringenforst-2022-forstliches-gutachten`
- **ThüringenForst AöR, Forstliches Forschungs- und Kompetenzzentrum Gotha (FFK) (o. J.):** Arbeitsanleitung zur Erstellung des forstlichen Gutachtens (Verbiss- und Schälinventur, 150-ha-Raster).
  Hindernis: nicht veröffentlicht (interne Dienstanweisung, nur auf Anfrage). Wofür: Aufnahmeverfahren und Bewertungsmaßstäbe des forstlichen Gutachtens als Grundlage der Eichung des Wildmoduls.
  Nachweis: unbestätigt.
  Anmerkung: Genaue amtliche Bezeichnung und Fassung nicht ermittelt; belegt ist nur das Verfahren (150-ha-Raster, Dreijahresturnus) laut PEFC-Waldbericht Thüringen 2015, S. 114. Titel ist Arbeitstitel. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.
  Suche: `Arbeitsanleitung forstliches Gutachten Thüringen Verbissinventur Schälinventur FFK Gotha` · Kennung: `thueringenforst-laufend-arbeitsanleitung-forstliches-gutachten`
- **Truvé, Johan; Lemel, Jonas (2003):** Timing and distance of natal dispersal for wild boar Sus scrofa in Sweden. *Wildlife Biology* 9(s1): 51–57.
  DOI [10.2981/wlb.2003.056](<https://doi.org/10.2981/wlb.2003.056>) · ISSN 1903-220X · Fundort <https://doi.org/10.2981/wlb.2003.056>
  Hindernis: frei, von Hand abrufbar (Zeitschrift gilt als frei zugänglich; automatischer Abruf über BioOne (Bot-Schutz) und Wiley (HTTP 403) gesperrt, von Hand prüfen). Wofür: Alter beim Abwandern und Abwanderungsdistanzen nach Geschlecht (Primärquelle der sekundär zitierten Werte ♂ 16,6 km, ♀ 4,5 km); für Ausbreitung junger Keiler im Modell.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2981/wlb.2003.056.
  Suche: `"Timing and distance of natal dispersal for wild boar" Truvé Lemel 2003 Wildlife Biology` · Kennung: `truve-2003-wildschwein-abwanderung`
- **Ueckermann, Erhard (1971):** Ergebnisse 17jähriger Versuche mit technischen Schälschutzmaßnahmen in der Revierförsterei Gauchsberg, Forstamt Sobernheim. *Zeitschrift für Jagdwissenschaft* 17(4): 243–246.
  DOI [10.1007/BF01901784](<https://doi.org/10.1007/BF01901784>)
  Hindernis: Bezahlschranke. Wofür: Langzeitwirkung von Schälschutzverfahren (Kratzen, Hobeln, Grüneinband, chemisch) an Fichte; Wirkungsgrade für den Schälschutz im Spiel.
  Nachweis: verifiziert – OpenAlex https://api.openalex.org/works/doi:10.1007/BF01901784.
  Anmerkung: Zeitschrift heute European Journal of Wildlife Research. Inhaltliche Angaben aus Suchmaschinenauszügen (rund 60 % Belag nach 17 Jahren) ungeprüft.
  Suche: `Ueckermann 1971 "technischen Schälschutzmaßnahmen" Gauchsberg Sobernheim` · Kennung: `ueckermann-1971-schaelschutz-gauchsberg`
- **Vajas, Pablo; Calenge, Clément; Richard, Emmanuelle; Fattebert, Julien; Rousset, Cyril; Saïd, Sonia; Baubet, Eric (2020):** Many, large and early: Hunting pressure on wild boar relates to simple metrics of hunting effort. *Science of The Total Environment* 698: 134251.
  DOI [10.1016/j.scitotenv.2019.134251](<https://doi.org/10.1016/j.scitotenv.2019.134251>) · ISSN 0048-9697 · Fundort <https://doi.org/10.1016/j.scitotenv.2019.134251>
  Hindernis: Bezahlschranke (Elsevier; HAL-Eintrag hal-03485475 ohne Datei). Wofür: Strecke je Drückjagd in Abhängigkeit von Schützenzahl, Fläche, Datum und Hunden (Frankreich); Gegenbeleg zur Hundewirkung bei Varuzza et al. 2023.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.scitotenv.2019.134251.
  Suche: `"Many, large and early" Vajas 2020 wild boar` · Kennung: `vajas-2020-jagdaufwand-wildschwein`
- **Vajas, Pablo; Fattebert, Julien; Gamelon, Marlène (2024):** Weather and hunting efficiency: Unraveling the factors impacting wild boar drive hunting. *European Journal of Wildlife Research* 70(6): 104.
  DOI [10.1007/s10344-024-01858-4](<https://doi.org/10.1007/s10344-024-01858-4>) · ISSN 1612-4642 · Fundort <https://doi.org/10.1007/s10344-024-01858-4>
  Hindernis: Bezahlschranke. Wofür: Effektgrößen von Regen, Kälte, Frost und Schneefall auf Erfolg und Aufwand von Bewegungsjagden auf Schwarzwild (rund 330.000 Jagdtage, Südfrankreich); laut Zusammenfassung mehr Erfolg bei Frost und Schneefall – Widerspruch zur Dissertation desselben Autors (vajas-2020-diss-jagderfolg-wildschwein) klären.
  Nachweis: verifiziert – Verlagsseite (Metadaten citation_*) https://link.springer.com/article/10.1007/s10344-024-01858-4; Crossref-Metadaten https://api.crossref.org/works/10.1007/s10344-024-01858-4.
  Anmerkung: Zusammenfassung auf der Verlagsseite gelesen; Artikelnummer 104.
  Suche: `"Weather and hunting efficiency: Unraveling the factors impacting wild boar drive hunting"` · Kennung: `vajas-2024-wetter-drueckjagd-wildschwein`
- **van Beest, Floris M.; Gundersen, Hege; Mathisen, Karen Marie; Milner, Jos M.; Skarpe, Christina (2010):** Long-term browsing impact around diversionary feeding stations for moose in Southern Norway. *Forest Ecology and Management* 259(10): 1900–1911.
  DOI [10.1016/j.foreco.2010.02.002](<https://doi.org/10.1016/j.foreco.2010.02.002>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2010.02.002>
  Hindernis: Bezahlschranke (OpenAlex weist keinen freien Ort aus). Wofür: Primärmessung des Verbissgradienten um Elchfütterungen (Entfernungsklassen, Ausdehnung von 0,2 auf 1 km in 10 Jahren); bisher nur sekundär über Mathisen et al. 2014 und Milner et al. 2014 belegt.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2010.02.002.
  Suche: `"Long-term browsing impact around diversionary feeding stations for moose" van Beest 2010` · Kennung: `van-beest-2010-elchfuetterung-verbiss-langzeit`
- **Van Deelen, Timothy R.; Etter, Dwayne R. (2003):** Effort and the Functional Response of Deer Hunters. *Human Dimensions of Wildlife* 8(2): 97-108.
  DOI [10.1080/10871200304306](<https://doi.org/10.1080/10871200304306>) · ISSN 1087-1209 · Fundort <https://doi.org/10.1080/10871200304306>
  Hindernis: Bezahlschranke (Taylor & Francis; keine freie Fassung gefunden). Wofür: Funktionale Form Aufwand je gesehenem/erlegtem Hirsch gegen Wilddichte (nach Suchtreffer hyperbolisch, stärkste Änderung bei etwa 5–20 Stück/km²); Grundlage für eine Dichte-Aufwand-Kurve im Ansitzmodell.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1080/10871200304306.
  Suche: `"Effort and the Functional Response of Deer Hunters" Van Deelen Etter 2003` · Kennung: `van-deelen-etter-2003-aufwand-funktionale-reaktion-jaeger`
- **Vasiliauskas, R.; Stenlid, J. (1998):** Discoloration following bark stripping wounds on Fraxinus excelsior. *European Journal of Forest Pathology* 28(6): 383–390.
  DOI [10.1111/j.1439-0329.1998.tb01192.x](<https://doi.org/10.1111/j.1439-0329.1998.tb01192.x>)
  Hindernis: Bezahlschranke. Wofür: Einzige gefundene Messung der Folgen von Schäle an Edellaubholz.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1439-0329.1998.tb01192.x.
  Suche: `"Discoloration following bark stripping wounds on Fraxinus excelsior"` · Kennung: `vasiliauskas-stenlid-1998-esche-schaelwunden`
- **Vereinigung der Wildbiologen und Jagdwissenschaftler Deutschlands (VWJD) (2026):** Wildtiere – zwischen Ideologie und Empirie. Wildbiologische Forschungsberichte 2026. Kessel. (Schriftenreihe der VWJD, Bd. 6).
  Hindernis: nur gedruckt (Verlagsausgabe; ein Eintrag bei ResearchGate wurde nicht abgerufen; ISBN nicht ermittelt). Wofür: Beitrag des Forstamts Oberhof (ThüringenForst) mit der TU Dresden zu Bewegungsjagden auf Rotwild (laut Suchausschnitt 205 auf Bewegungsjagden erlegte Kälber); einzige Spur zu einer Thüringer Messreihe der Strecke je Bewegungsjagd.
  Nachweis: teilweise bestätigt – Suchtreffer ResearchGate, https://www.researchgate.net/publication/402648343 (nicht geöffnet).
  Suche: `VWJD Schriftenreihe Band 6 "Wildtiere zwischen Ideologie und Empirie" 2026 Oberhof Bewegungsjagd` · Kennung: `vwjd-2026-wildbiologische-forschungsberichte`
- **Vogler, Thomas; Thorsen, Neri H.; Pedersen, Simen (2025):** Saving Bambi from the mower? Using a drone with thermal camera to evaluate a low-tech scaring technique to reduce roe deer fawn mortality during grass harvest. *Wildlife Biology* 2026(5): e01450.
  DOI [10.1002/wlb3.01450](<https://doi.org/10.1002/wlb3.01450>) · Fundort <https://doi.org/10.1002/wlb3.01450>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY 3.0 laut Crossref); Verlagsseite beim automatischen Abruf durch Zugangsprüfung gesperrt (HTTP 403), nicht umgangen). Wofür: Gemessene Wirkung einfacher Scheuchen gegen Mähtod mit Drohnenkontrolle; Vergleichswert zur Drohnensuche für das Spielereignis Kitzrettung.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1002/wlb3.01450.
  Suche: `"Saving Bambi from the mower" Vogler Thorsen Pedersen Wildlife Biology` · Kennung: `vogler-2025-kitzrettung-scheuche-drohne`
- **Völk, Friedrich (1999):** Äsungsflächen als Wildschadensprophylaxe? In: Bundesanstalt für alpenländische Landwirtschaft Gumpenstein (Hrsg.): *Tagung für die Jägerschaft 1999 (Tagungsband)*.
  Hindernis: nur gedruckt (Tagungsband der Tagung für die Jägerschaft 1999 (Bundesanstalt für alpenländische Landwirtschaft Gumpenstein); kein frei abrufbarer Volltext gefunden). Wofür: Österreichische Übersicht, ob Äsungsflächen Verbiss und Schäle mindern; Nahrungsmengen im Wald (Prossholz, Verbissgehölze) aus der Primärquelle statt nur sekundär.
  Nachweis: teilweise bestätigt – Literaturliste in Hettich & Hohmann 2014, FAWF Rheinland-Pfalz, S. 8: https://fawf.wald.rlp.de/index.php?eID=dumpFile&t=f&f=5075&token=30829128599f8ca5da41b5c5e4742949fd90c760.
  Suche: `Völk 1999 Äsungsflächen als Wildschadensprophylaxe Tagung für die Jägerschaft Gumpenstein` · Kennung: `voelk-1999-aesungsflaechen-wildschadensprophylaxe`
- **Welch, David; Scott, David (2008):** An estimate of timber degrade in Sitka spruce due to bark stripping by deer in a Scottish plantation. *Forestry* 81: 489–497.
  DOI [10.1093/forestry/cpn016](<https://doi.org/10.1093/forestry/cpn016>)
  Hindernis: Bezahlschranke (Oxford University Press; laut OpenAlex keine freie Fassung (25.12.2026)). Wofür: Gemessener Wertverlust in Prozent.
  Nachweis: verifiziert – Metadatenseite im NERC Open Research Archive (eprint 5760).
  Suche: `"An estimate of timber degrade in Sitka spruce due to bark stripping by deer in a Scottish plantation" Welch 2008` · Kennung: `welch-scott-2008-timber-degrade-sitka`
- **Westekemper, Katharina; Reinecke, Horst; Signer, Johannes; Meißner, Marcus; Herzog, Sven; Balkenhol, Niko (2018):** Stay on trails – effects of human recreation on the spatiotemporal behavior of red deer Cervus elaphus in a German national park. *Wildlife Biology* 2018(1): 1–9.
  DOI [10.2981/wlb.00403](<https://doi.org/10.2981/wlb.00403>) · Fundort <https://doi.org/10.2981/wlb.00403>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY 4.0), Verlagsseite beim Abruf hinter Bot-Prüfung; im Browser frei). Wofür: Deutscher Nationalpark: Abstand des Rotwilds zu Wegen und zeitliche Verschiebung bei Besucherbetrieb; wichtigster deutscher Beleg für Wegemeidung im Wald.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2981/wlb.00403.
  Anmerkung: Lizenz laut Crossref CC BY 4.0; nach Beschaffung Steckbrief mit wörtlicher Übernahme möglich.
  Suche: `"Stay on trails" Westekemper red deer Wildlife Biology 2018` · Kennung: `westekemper-2018-rotwild-wege-nationalpark`
- **Widén, Anna; Jarnemo, Anders; Månsson, Johan; Lilja, Johan; Morel, Julien; Felton, Annika M. (2022):** Nutrient balancing or spring flush – What determines spruce bark stripping level by red deer? *Forest Ecology and Management* 520: 120414.
  DOI [10.1016/j.foreco.2022.120414](<https://doi.org/10.1016/j.foreco.2022.120414>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2022.120414>
  Hindernis: frei, von Hand abrufbar (OpenAlex: hybrid (beim Verlag frei); ScienceDirect-Abruf HTTP 403 (Bot-Schutz), nicht umgangen). Wofür: Messung, ob Ergänzungsfutter (Nährstoffbalance) oder Frühjahrsaustrieb die Fichtenschäle durch Rotwild steuert; klärt den Widerspruch Putman/Milner zur Wirkung faserarmen Futters.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2022.120414.
  Suche: `"Nutrient balancing or spring flush" bark stripping red deer` · Kennung: `widen-2022-schaele-naehrstoffbalance-fruehjahr`

### Wolf, Luchs, Muffelwild und weitere Wildarten

- **Baines, David (2025):** Ten years on from a predator removal experiment in the English uplands: Changes in numbers of ground-nesting birds and predators. *Journal for Nature Conservation* 84: 126788.
  DOI [10.1016/j.jnc.2024.126788](<https://doi.org/10.1016/j.jnc.2024.126788>) · ISSN 1617-1381
  Hindernis: Bezahlschranke. Wofür: Rückfall nach Ende der Prädatorenkontrolle (Otterburn, zehn Jahre danach): Bestandsabnahmen der Watvögel und Prädatorenzahlen; Grundlage für die Spielregel „Wirkung endet mit der Kontrolle“.
  Nachweis: verifiziert – Crossref-Metadaten, https://api.crossref.org/works/10.1016/j.jnc.2024.126788.
  Anmerkung: Sekundär genannte Rückgänge (GWCT): Goldregenpfeifer −81 %, Bekassine −76 %, Brachvogel −24 %, Kiebitz −58 % bzw. −49 %; Widerspruch in den Sekundärangaben.
  Suche: `"Ten years on from a predator removal experiment in the English uplands: Changes in numbers of ground-nesting birds and predators" Baines 2025` · Kennung: `baines-2025-otterburn-zehn-jahre`
- **Bolton, Mark; Tyler, Glen; Smith, Ken; Bamford, Roy (2007):** The impact of predator control on lapwing Vanellus vanellus breeding success on wet grassland nature reserves. *Journal of Applied Ecology* 44(3): 534–544.
  DOI [10.1111/j.1365-2664.2007.01288.x](<https://doi.org/10.1111/j.1365-2664.2007.01288.x>) · ISSN 0021-8901 · freie Fassung <https://onlinelibrary.wiley.com/doi/pdfdirect/10.1111/j.1365-2664.2007.01288.x>
  Hindernis: frei, von Hand abrufbar (Beim Verlag frei lesbar (Bronze-OA laut Semantic Scholar), automatischer Abruf durch Bot-Schutz gesperrt; von Hand im Browser laden). Wofür: Achtjähriger Kreuzversuch auf 11 Feuchtgrünland-Reservaten: Fuchs −40 %, Krähe −56 %, Wirkung auf Nestverluste nur bei hoher Prädatorendichte; Bedingung „wirkt nur, wo viele Prädatoren sind“ für das Spielmodell.
  Nachweis: verifiziert – Crossref-Metadaten, https://api.crossref.org/works/10.1111/j.1365-2664.2007.01288.x.
  Suche: `"The impact of predator control on lapwing Vanellus vanellus breeding success on wet grassland nature reserves" Bolton 2007` · Kennung: `bolton-2007-kiebitz-praedatorenkontrolle`
- **Borkowski, Jakub; Pudełko, Marta (2007):** Forest habitat use and home-range size in radio-collared fallow deer. *Annales Zoologici Fennici* 44: 107–114.
  ISSN 0003-455X · Fundort <https://www.annzool.net/> · freie Fassung <https://www.annzool.net/AnZF_allVolumes.php>
  Hindernis: frei, von Hand abrufbar (Laut Zeitschriftenseite sind PDF ab Band 15 (1978) über die Artikelsuche frei: https://www.annzool.net/AnZF_allVolumes.php. Die alte Dateiadresse lieferte am 25.12.2026 HTTP 404.). Wofür: Streifgebiete und 24-Stunden-Habitatnutzung von freilebendem Damwild in einem rund 4 000 ha großen Waldgebiet in Polen; Vergleich mit Sichtbeobachtungen. Ergänzt die Brandenburger Damwildstudien für waldreiche Gebiete.
  Nachweis: teilweise bestätigt – Suchtreffer mit Titelangaben (Ann. Zool. Fennici 44: 107–114, ISSN 0003-455X, 25. April 2007) zur Verlagsadresse https://www.annzool.net/PDF/anzf44/anzf44-107.pdf; Volltext nicht erreichbar.
  Anmerkung: Vorname der Zweitautorin nicht geprüft.
  Suche: `"Forest habitat use and home-range size in radio-collared fallow deer" Borkowski Pudełko 2007` · Kennung: `borkowski-2007-damwild-streifgebiet-wald`
- **Bos, Daan; Ydenberg, Ron (2011):** Evaluation of alternative management strategies of muskrat Ondatra zibethicus population control using a population model. *Wildlife Biology* 17(2): 143–155.
  DOI [10.2981/09-115](<https://doi.org/10.2981/09-115>) · ISSN 1903-220X · Fundort <https://doi.org/10.2981/09-115>
  Hindernis: frei, von Hand abrufbar (Verlagsplattform BioOne hinter Bot-Schutz (Incapsula); automatischer Abruf nicht möglich). Wofür: Populationsmodell des Bisams mit Zuwachs-, Sterblichkeits- und Fangraten; Grundlage einer Bestandsgleichung Bisam mit Fangaufwand.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2981/09-115.
  Suche: `"Evaluation of alternative management strategies of muskrat" Bos Ydenberg 2011 Wildlife Biology` · Kennung: `bos-2011-bisam-populationsmodell`
- **Breitenmoser-Würsten, Christine; Zimmermann, Fridolin; Molinari-Jobin, Anja; Molinari, Paolo; Capt, Simon; Vandel, Jean-Michel; Stahl, Philippe; Breitenmoser, Urs (2007):** Spatial and social stability of a Eurasian lynx Lynx lynx population: an assessment of 10 years of observation in the Jura Mountains. *Wildlife Biology* 13(4): 365–380.
  DOI [10.2981/0909-6396(2007)13\[365:SASSOA\]2.0.CO;2](<https://doi.org/10.2981/0909-6396(2007)13[365:SASSOA]2.0.CO;2>) · ISSN 0909-6396 · Fundort <https://doi.org/10.2981/0909-6396(2007)13[365:SASSOA]2.0.CO;2>
  Hindernis: frei, von Hand abrufbar (Verlagsplattform beim Prüfabruf hinter Bot-Schutz). Wofür: Streifgebiete, Überlappung von Jahr zu Jahr und Standorttreue des Luchses im Schweizer Jura (Mittelgebirge, Reh und Gämse); westeuropäischer Vergleich zu Böhmerwald und Białowieża.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2981/0909-6396(2007)13%5B365:SASSOA%5D2.0.CO;2.
  Suche: `"Spatial and social stability of a Eurasian lynx" Jura Breitenmoser-Würsten 2007` · Kennung: `breitenmoser-wuersten-2007-luchs-jura-raumstabilitaet`
- **Cagnacci, Francesca; Focardi, Stefano; Heurich, Marco; Stache, Anja; Hewison, A. J. Mark; Morellet, Nicolas; Kjellander, Petter; Linnell, John D. C.; Mysterud, Atle; Neteler, Markus; Delucchi, Luca; Ossi, Federico (2011):** Partial migration in roe deer: migratory and resident tactics are end points of a behavioural gradient determined by ecological factors. *Oikos* 120(12): 1790-1802.
  DOI [10.1111/j.1600-0706.2011.19441.x](<https://doi.org/10.1111/j.1600-0706.2011.19441.x>) · ISSN 0030-1299 · Fundort <https://doi.org/10.1111/j.1600-0706.2011.19441.x>
  Hindernis: Bezahlschranke (Verlagsseite kostenpflichtig; HAL nur Nachweis.). Wofür: Anteil wandernder Rehe, Wanderdistanzen und Zeitpunkte zwischen Sommer- und Wintergebiet in Mitteleuropa (u. a. Bayerischer Wald) und Auslöser (Schnee, Gelände) – für saisonale Ortswechsel im Bewegungsmodell.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1600-0706.2011.19441.x.
  Suche: `"Partial migration in roe deer" Cagnacci 2011 Oikos` · Kennung: `cagnacci-2011-reh-teilwanderung`
- **Cunze, Sarah; Schneider, Gaby; Peter, Norbert; Klimpel, Sven (2025):** Linking patterns to processes: Using hunting bag data to classify raccoon (Procyon lotor) invasion stages. *Ecological Indicators* 175: 113568.
  DOI [10.1016/j.ecolind.2025.113568](<https://doi.org/10.1016/j.ecolind.2025.113568>) · ISSN 1470-160X · Fundort <https://doi.org/10.1016/j.ecolind.2025.113568>
  Hindernis: frei, von Hand abrufbar (Laut Crossref CC BY 4.0; Volltextschnittstelle verlangt Zugangsschlüssel, Verlagsseite nicht automatisch abrufbar). Wofür: Einordnung der Thüringer Landkreise in Invasionsstadien nach Jagdstrecken; Streckenverlauf als Bestandsanzeiger.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.ecolind.2025.113568.
  Suche: `"Using hunting bag data to classify raccoon" Cunze 2025` · Kennung: `cunze-2025-waschbaer-strecken-invasionsstadien`
- **Devenish-Nelson, Eleanor S.; Harris, Stephen; Soulsbury, Carl D.; Richards, Shane A.; Stephens, Philip A. (2013):** Demography of a carnivore, the red fox, Vulpes vulpes: what have we learnt from 70 years of published studies? *Oikos* 122(5): 705–716.
  DOI [10.1111/j.1600-0706.2012.20706.x](<https://doi.org/10.1111/j.1600-0706.2012.20706.x>) · ISSN 0030-1299
  Hindernis: Bezahlschranke. Wofür: Zusammenstellung von Wurfgrößen, Fortpflanzungsanteilen und altersabhängigem Überleben aus 70 Jahren Fuchsstudien – Standardwerte für Fortpflanzung und Sterblichkeit in der Bestandsgleichung Fuchs.
  Nachweis: verifiziert – Crossref-Suche https://api.crossref.org/works?query.bibliographic=Devenish-Nelson+demography+red+fox.
  Anmerkung: Online erschienen Oktober 2012, Heft Mai 2013.
  Suche: `"Demography of a carnivore, the red fox" Devenish-Nelson Oikos 2013` · Kennung: `devenish-nelson-2013-fuchsdemografie-uebersicht`
- **Fletcher, Kathy; Aebischer, Nicholas J.; Baines, David; Foster, Robin; Hoodless, Andrew N. (2010):** Changes in breeding success and abundance of ground-nesting moorland birds in relation to the experimental deployment of legal predator control. *Journal of Applied Ecology* 47(2): 263–272.
  DOI [10.1111/j.1365-2664.2010.01793.x](<https://doi.org/10.1111/j.1365-2664.2010.01793.x>) · ISSN 0021-8901
  Hindernis: Bezahlschranke. Wofür: Otterburn-Kreuzversuch (Fuchs und Krähe) mit Bruterfolg und Brutbestandsänderung von Kiebitz, Brachvogel, Goldregenpfeifer, Moorschneehuhn und Wiesenpieper; Effektgröße, Fangaufwand je Fläche und Verzögerung der Wirkung.
  Nachweis: verifiziert – Crossref-Metadaten, https://api.crossref.org/works/10.1111/j.1365-2664.2010.01793.x.
  Suche: `"Changes in breeding success and abundance of ground-nesting moorland birds in relation to the experimental deployment of legal predator control" Fletcher 2010` · Kennung: `fletcher-2010-otterburn-praedatorenkontrolle`
- **Jerosch, Saskia; Götz, Malte; Roth, Mechthild (2017):** Spatial organisation of European wildcats (Felis silvestris silvestris) in an agriculturally dominated landscape in Central Europe. *Mammalian Biology* 82: 8–16.
  DOI [10.1016/j.mambio.2016.10.003](<https://doi.org/10.1016/j.mambio.2016.10.003>) · ISSN 1616-5047 · Fundort <https://doi.org/10.1016/j.mambio.2016.10.003>
  Hindernis: Bezahlschranke (keine freie Fassung nachgewiesen (OpenAlex ohne Open-Access-Fundort)). Wofür: Streifgebiete beider Geschlechter, Überlappung und Raumnutzung besenderter Wildkatzen in einer Agrarlandschaft am Harzrand (Mitteldeutschland); fehlende Kätzinnen-Werte und Bewegungsdaten für Thüringen-nahe Verhältnisse.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.mambio.2016.10.003.
  Suche: `"Spatial organisation of European wildcats" Jerosch Götz Roth 2017` · Kennung: `jerosch-2017-wildkatze-raumorganisation`
- **Jędrzejewski, Włodzimierz; Schmidt, Krzysztof; Theuerkauf, Jörn; Jędrzejewska, Bogumiła; Okarma, Henryk (2001):** Daily movements and territory use by radio-collared wolves (Canis lupus) in Bialowieza Primeval Forest in Poland. *Canadian Journal of Zoology* 79(11): 1993–2004.
  DOI [10.1139/z01-147](<https://doi.org/10.1139/z01-147>) · ISSN 0008-4301 · Fundort <https://doi.org/10.1139/z01-147>
  Hindernis: Bezahlschranke (Verlagsangebot kostenpflichtig; keine freie Fassung beim Institut gefunden). Wofür: Primärquelle der Tagesstrecken von Wölfen in Mitteleuropa (Jahresmittel und Paarungszeit, nach Geschlecht), Rotation durch das Territorium und Anteil des Territoriums je Tag; bisher nur sekundär über schmidt-2008-wolf-fortpflanzung-bialowieza belegt.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1139/z01-147.
  Suche: `"Daily movements and territory use by radio-collared wolves" Jedrzejewski 2001 Canadian Journal of Zoology` · Kennung: `jedrzejewski-2001-wolf-tageswege-bialowieza`
- **Jędrzejewski, Włodzimierz; Spaedtke, Holger; Kamler, Jan F.; Jędrzejewska, Bogumiła; Stenkewitz, Ute (2006):** Group Size Dynamics of Red Deer in Białowieża Primeval Forest, Poland. *Journal of Wildlife Management* 70(4): 1054–1059.
  DOI [10.2193/0022-541X(2006)70\[1054:GSDORD\]2.0.CO;2](<https://doi.org/10.2193/0022-541X(2006)70[1054:GSDORD]2.0.CO;2>) · Fundort <https://doi.org/10.2193/0022-541X(2006)70[1054:GSDORD]2.0.CO;2>
  Hindernis: Bezahlschranke (Bei Wiley/BioOne nur gegen Bezahlung; keine freie Fassung gefunden.). Wofür: Rudelgrößen von Rotwild nach Monat und Geschlecht in einem großen Waldgebiet mit Wolf (1986–2003). Für die Rudelgrößen im Jahreslauf fehlt bisher jede gemessene Zahl; nötig für Gruppenbildung und Sichtbarkeit im Wildmodul.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2193/0022-541x(2006)70[1054:gsdord]2.0.co;2 (Titel, Autoren, Band, Heft, Seiten).
  Suche: `"Group Size Dynamics of Red Deer in Białowieża Primeval Forest" Journal of Wildlife Management 2006` · Kennung: `jedrzejewski-2006-rotwild-rudelgroesse-bialowieza`
- **Kersting, Anna-Lena; Schönfeld, Fiona; Neumann, Matthias (2022):** Zur Situation der Moderhinke in ausgewählten Thüringer Muffelwildbeständen. *Beiträge zur Jagd- und Wildforschung* 47: 305–314.
  ISSN 1436-3895 · Fundort <https://agris.fao.org/search/en/records/67a0c58520478411b0270fc0>
  Hindernis: frei, von Hand abrufbar (Bände der Reihe als Digitalisat bei ZOBODAT, automatischer Abruf durch Bot-Schutz verhindert; sonst nur gedruckt). Wofür: Einzige Thüringer Quelle zu Häufigkeit und Verlauf der Moderhinke beim Muffelwild.
  Nachweis: verifiziert – AGRIS (FAO) https://agris.fao.org/search/en/records/67a0c58520478411b0270fc0 (Titel, Autoren, Bd. 47, S. 305–314, ISSN).
  Anmerkung: Genauer Titel ermittelt (bisher Arbeitstitel „Moderhinke in Thüringer Muffelbeständen“). ZOBODAT-Digitalisat vermutlich unter dem Muster Beitr-Jagd-Wildforschung_47_0305-0314, nicht geprüft.
  Suche: `"Zur Situation der Moderhinke in ausgewählten Thüringer Muffelwildbeständen" Kersting 2022 "Beiträge zur Jagd- und Wildforschung" 47` · Kennung: `kersting-2022-moderhinke-muffelwild`
- **Kämmerle, Jim-Lino; Coppes, Joy; Ciuti, Simone; Suchant, Rudi; Storch, Ilse (2017):** Range loss of a threatened grouse species is related to the relative abundance of a mesopredator. *Ecosphere* 8(9): e01934.
  DOI [10.1002/ecs2.1934](<https://doi.org/10.1002/ecs2.1934>) · ISSN 2150-8925 · freie Fassung <https://doi.org/10.1002/ecs2.1934>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY), Wiley-Seiten durch Bot-Schutz gesperrt; von Hand laden). Wofür: Zusammenhang von Fuchshäufigkeit und Arealverlust des Auerhuhns im Schwarzwald; Fuchsdichte als Faktor im Auerhuhnmodul.
  Nachweis: verifiziert – Crossref-Metadaten, https://api.crossref.org/works/10.1002/ecs2.1934.
  Suche: `"Range loss of a threatened grouse species is related to the relative abundance of a mesopredator" Kämmerle 2017` · Kennung: `kaemmerle-2017-fuchs-auerhuhn-arealverlust`
- **Kämmerle, Jim-Lino; Storch, Ilse (2019):** Predation, predator control and grouse populations: a review. *Wildlife Biology* 2019(1).
  DOI [10.2981/wlb.00464](<https://doi.org/10.2981/wlb.00464>) · ISSN 0909-6396 · freie Fassung <https://doi.org/10.2981/wlb.00464>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY), Verlagsseiten (BioOne, Wiley) durch Bot-Schutz gesperrt; von Hand laden). Wofür: Übersicht und Metaanalyse zur Prädatorenkontrolle bei Raufußhühnern (Auerhuhn, Birkhuhn); mittlere Effektgröße (Suchergebnis: 1,43-fach, 95-%-KI 1,22–1,68) und Bedingungen; für Auerhuhnmodul Thüringen.
  Nachweis: verifiziert – Crossref-Metadaten, https://api.crossref.org/works/10.2981/wlb.00464.
  Suche: `"Predation, predator control and grouse populations: a review" Kämmerle 2019` · Kennung: `kaemmerle-storch-2019-praedatorenkontrolle-raufusshuehner`
- **Langgemach, Torsten; Bellebaum, Jochen (2005):** Prädation und der Schutz bodenbrütender Vogelarten in Deutschland. *Vogelwelt* 126: 259–298.
  Hindernis: nur gedruckt. Wofür: Deutsche Standardübersicht zu Prädation und Prädationsmanagement bei Bodenbrütern (Kleinsäugerdichte, Wasserstand, Jagd, Zäune); in fast allen gelesenen deutschen Quellen zitiert.
  Nachweis: teilweise bestätigt – Zitiert in Geertz u. a. 2024 (Corax 25) und Wildtierschutz Deutschland 2025, Literaturlisten; https://www.wildtierschutz-deutschland.de/_files/ugd/173a38_f52d66fdf63b44158a5bdc29ff8f0e54.pdf.
  Suche: `"Prädation und der Schutz bodenbrütender Vogelarten in Deutschland" Langgemach Bellebaum Vogelwelt 126` · Kennung: `langgemach-bellebaum-2005-praedation-bodenbrueter`
- **Le Pendu, Yvonnick; Maublanc, Marie-Line; Briedermann, Lutz; Dubois, Michel (1996):** Spatial structure and activity in groups of Mediterranean mouflon (Ovis gmelini): a comparative study. *Applied Animal Behaviour Science* 46(3-4): 201–216.
  DOI [10.1016/0168-1591(95)00660-5](<https://doi.org/10.1016/0168-1591(95)00660-5>) · ISSN 0168-1591 · Fundort <https://doi.org/10.1016/0168-1591(95)00660-5>
  Hindernis: Bezahlschranke (Elsevier, keine freie Fassung geprüft). Wofür: Vergleich von Gruppenstruktur und Aktivität mehrerer Mufflonbestände; Lücke Gruppengrößen und Aktivität mitteleuropäischer Mufflons.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/0168-1591(95)00660-5.
  Suche: `"Spatial structure and activity in groups of Mediterranean mouflon" Le Pendu 1996` · Kennung: `le-pendu-1996-mufflon-gruppen-aktivitaet`
- **Madden, Christine F.; Arroyo, Beatriz; Amar, Arjun (2015):** A review of the impacts of corvids on bird productivity and abundance. *Ibis* 157(1): 1–16.
  DOI [10.1111/ibi.12223](<https://doi.org/10.1111/ibi.12223>) · ISSN 0019-1019 · freie Fassung <https://digital.csic.es/handle/10261/141755>
  Hindernis: frei, von Hand abrufbar (Freie Fassung im Repositorium des CSIC (digital.csic.es, Handle 10261/141755); am 21.12.2026 Serverfehler 502). Wofür: Übersicht zur Wirkung von Krähe, Elster und anderen Rabenvögeln auf Bruterfolg und Bestand anderer Vögel, inklusive Entnahmeversuchen nur gegen Rabenvögel; Grundlage für das Ereignis Krähen-/Elsterbejagung.
  Nachweis: verifiziert – Crossref-Metadaten, https://api.crossref.org/works/10.1111/ibi.12223.
  Anmerkung: Online-Erstveröffentlichung Dezember 2014, Heft Januar 2015.
  Suche: `"A review of the impacts of corvids on bird productivity and abundance" Madden 2015` · Kennung: `madden-2015-rabenvoegel-review`
- **McComb, Karen (1987):** Roaring by red deer stags advances the date of oestrus in hinds. *Nature* 330(6149): 648–649.
  DOI [10.1038/330648a0](<https://doi.org/10.1038/330648a0>) · ISSN 0028-0836 · PMID 3683584 · Fundort <https://www.nature.com/articles/330648a0>
  Hindernis: Bezahlschranke (Nature-Archiv, nicht frei). Wofür: Primärbeleg, dass Röhren den Eisprung der Alttiere vorverlegt (bisher nur sekundär über charlton-2007-rotwild-tiere-roehren-vorliebe); Wirkung des Hirschrufs auf Kahlwild in der Rufjagd.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1038/330648a0; OpenAlex https://openalex.org/W2089484631.
  Suche: `"Roaring by red deer stags advances the date of oestrus in hinds" McComb 1987 Nature` · Kennung: `mccomb-1987-roehren-oestrus`
- **Mysterud, Atle; Bjørnsen, Bjørn Helge; Østbye, Eivind (1997):** Effects of snow depth on food and habitat selection by roe deer Capreolus capreolus along an altitudinal gradient in south-central Norway. *Wildlife Biology* 3(1): 27–33.
  DOI [10.2981/wlb.1997.004](<https://doi.org/10.2981/wlb.1997.004>) · ISSN 1903-220X · Fundort <https://doi.org/10.2981/wlb.1997.004>
  Hindernis: frei, von Hand abrufbar (Zeitschrift ist Open Access; die Verlagsplattform (Wiley) verweigerte den automatischen Abruf (HTTP 403).). Wofür: Schneehöhen, ab denen Rehe Nahrung und Einstand wechseln; Grundlage für Schwellen im Tageswetterfaktor Schnee (bisher offen).
  Nachweis: verifiziert – Crossref-Metadaten https://api.crossref.org/works/10.2981/wlb.1997.004.
  Suche: `"Effects of snow depth on food and habitat selection by roe deer" Mysterud 1997` · Kennung: `mysterud-1997-reh-schneehoehe`
- **Pagon, Nives; Grignolio, Stefano; Pipia, Anna; Bongi, Paolo; Bertolucci, Cristiano; Apollonio, Marco (2013):** Seasonal variation of activity patterns in roe deer in a temperate forested area. *Chronobiology International* 30(6): 772–785.
  DOI [10.3109/07420528.2013.765887](<https://doi.org/10.3109/07420528.2013.765887>) · ISSN 0742-0528 · Fundort <https://doi.org/10.3109/07420528.2013.765887>
  Hindernis: Bezahlschranke. Wofür: Rehwild-Aktivität (Halsband-Sensoren, Apennin) gegen Temperatur, Niederschlag und Mondphase; Effektgrößen für den Tageswetterfaktor Reh, der bisher nur über Streckendaten (Bayern) belegt ist.
  Nachweis: verifiziert – Crossref-Metadaten https://api.crossref.org/works/10.3109/07420528.2013.765887.
  Suche: `"Seasonal variation of activity patterns in roe deer in a temperate forested area" Pagon` · Kennung: `pagon-2013-reh-aktivitaet-jahreszeit`
- **Panzacchi, Manuela; Cocchi, Roberto; Genovesi, Piero; Bertolino, Sandro (2007):** Population control of coypu Myocastor coypus in Italy compared to eradication in UK: a cost-benefit analysis. *Wildlife Biology* 13(2): 159–171.
  DOI [10.2981/0909-6396(2007)13\[159:PCOCMC\]2.0.CO;2](<https://doi.org/10.2981/0909-6396(2007)13[159:PCOCMC]2.0.CO;2>) · ISSN 0909-6396 · Fundort <https://doi.org/10.2981/0909-6396(2007)13[159:PCOCMC]2.0.CO;2>
  Hindernis: frei, von Hand abrufbar (Verlagsplattform BioOne hinter Bot-Schutz (Incapsula)). Wofür: Kosten je gefangener Nutria und Wirkung dauerhafter Bekämpfung im Vergleich zur Ausrottung in England; Kostenwerte für das Spiel.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2981/0909-6396(2007)13%5B159:pcocmc%5D2.0.co;2.
  Suche: `"Population control of coypu Myocastor coypus in Italy compared to eradication in UK"` · Kennung: `panzacchi-2007-nutria-kosten-nutzen`
- **Piegert, Holger; Uloth, Walter (2000):** Der Europäische Mufflon. 1. Auflage. Hamburg: DSV-Verlag. (Edition Natur life).
  ISBN 978-3-88412-347-8 · DNB <https://d-nb.info/962328464>
  Hindernis: nur gedruckt (Buchhandel vergriffen, antiquarisch oder Bibliothek). Wofür: Standardwerk zum Muffelwild: Bestände, Zuwachs, Lebensraum, Schäle.
  Nachweis: verifiziert – DNB https://d-nb.info/962328464.
  Anmerkung: Es gibt eine 2., überarbeitete und erweiterte Auflage (DSV-Verlag, Hamburg 2005, 277 S., DNB https://d-nb.info/976386216); die neuere Auflage ist für die Beschaffung vorzuziehen, wenn erhältlich.
  Suche: `"Der Europäische Mufflon" Piegert Uloth DSV-Verlag` · Kennung: `piegert-2000-europaeische-mufflon`
- **Potts, G. R.; Aebischer, Nicholas J. (1995):** Population dynamics of the Grey Partridge Perdix perdix 1793–1993: monitoring, modelling and management. *Ibis* 137(s1).
  DOI [10.1111/j.1474-919x.1995.tb08454.x](<https://doi.org/10.1111/j.1474-919x.1995.tb08454.x>)
  Hindernis: Bezahlschranke. Wofür: Populationsmodell des Rebhuhns mit Kükenüberleben in Abhängigkeit von Insekten (Herbizide), Nestprädation und Herbstbesatz: Grundgleichung und Parameter für die Bestandsgleichung Rebhuhn.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1474-919x.1995.tb08454.x (Seitenzahlen dort nicht angegeben).
  Suche: `Potts Aebischer 1995 "Population dynamics of the Grey Partridge" Ibis 137 Suppl` · Kennung: `potts-1995-rebhuhn-populationsdynamik`
- **Roos, Staffan; Smart, Jennifer; Gibbons, David W.; Wilson, Jeremy D. (2018):** A review of predation as a limiting factor for bird populations in mesopredator-rich landscapes: a case study of the UK. *Biological Reviews* 93(4): 1915–1937.
  DOI [10.1111/brv.12426](<https://doi.org/10.1111/brv.12426>) · ISSN 1464-7931
  Hindernis: Bezahlschranke. Wofür: Umfassendste Übersicht zur Frage, wann Prädation Vogelbestände begrenzt (Arten, Prädatoren, Lebensraum); Streitstand mit Belegen.
  Nachweis: verifiziert – Crossref-Metadaten, https://api.crossref.org/works/10.1111/brv.12426.
  Anmerkung: Corrigendum: doi 10.1111/brv.12813 (Biological Reviews 97: 600–603).
  Suche: `"A review of predation as a limiting factor for bird populations in mesopredator-rich landscapes: a case study of the UK" Roos 2018` · Kennung: `roos-2018-praedation-review-uk`
- **Smith, Rebecca K.; Vaughan Jennings, Nancy; Harris, Stephen (2005):** A quantitative analysis of the abundance and demography of European hares Lepus europaeus in relation to habitat type, intensity of agriculture and climate. *Mammal Review* 35(1): 1-24.
  DOI [10.1111/j.1365-2907.2005.00057.x](<https://doi.org/10.1111/j.1365-2907.2005.00057.x>)
  Hindernis: Bezahlschranke. Wofür: Meta-Analyse der Feldhasendichte und -demografie nach Lebensraumtyp (Acker, Grünland, Wald), Intensität der Landwirtschaft und Klima: Dichte je 100 ha und Zuwachs je Lebensraum für die Bestandsgleichung Feldhase.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1365-2907.2005.00057.x.
  Suche: `"A quantitative analysis of the abundance and demography of European hares" Smith Jennings Harris Mammal Review 2005` · Kennung: `smith-2005-feldhase-metaanalyse`
- **Smith, Rebecca K.; Pullin, Andrew S.; Stewart, Gavin B.; Sutherland, William J. (2010):** Effectiveness of Predator Removal for Enhancing Bird Populations. *Conservation Biology* 24(3): 820–829.
  DOI [10.1111/j.1523-1739.2009.01421.x](<https://doi.org/10.1111/j.1523-1739.2009.01421.x>) · ISSN 0888-8892
  Hindernis: Bezahlschranke. Wofür: Metaanalyse zur Wirkung der Prädatorenentnahme auf Schlupferfolg, Bruterfolg und Brutbestand von Vögeln; Durchschnittseffekte und Moderatoren (Prädatorart, Habitat) für die Parametrierung.
  Nachweis: verifiziert – Crossref-Metadaten, https://api.crossref.org/works/10.1111/j.1523-1739.2009.01421.x.
  Suche: `"Effectiveness of Predator Removal for Enhancing Bird Populations" Smith 2010` · Kennung: `smith-2010-praedatorenentnahme-metaanalyse`
- **Stache, Anja; Heller, Elizabeth; Hothorn, Torsten; Heurich, Marco (2013):** Activity patterns of European roe deer (Capreolus capreolus) are strongly influenced by individual behaviour. *Folia Zoologica* 62(1): 67-75.
  DOI [10.25225/fozo.v62.i1.a10.2013](<https://doi.org/10.25225/fozo.v62.i1.a10.2013>) · ISSN 0139-7893 · Fundort <https://doi.org/10.25225/fozo.v62.i1.a10.2013>
  Hindernis: frei, von Hand abrufbar (Verlagsseite hinter Browser-Prüfung; im Universitätsrepositorium nur Nachweis ohne Volltext.). Wofür: Stündliche Aktivitätsanteile des Rehs je Jahreszeit aus Aktivitätssensoren im Nationalpark Bayerischer Wald, Einfluss von Geschlecht, Alter und Wetter – Kern der Tageskurve im Bewegungsmodell.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.25225/fozo.v62.i1.a10.2013.
  Suche: `"Activity patterns of European roe deer" Stache Heurich 2013 Folia Zoologica` · Kennung: `stache-2013-reh-aktivitaet-nlp-bw`
- **Summers, R. W.; Green, R. E.; Proctor, R.; Dugan, D.; Lambie, D.; Moncrieff, R.; Moss, R.; Baines, D. (2004):** An experimental study of the effects of predation on the breeding productivity of capercaillie and black grouse. *Journal of Applied Ecology* 41(3): 513–525.
  DOI [10.1111/j.0021-8901.2004.00891.x](<https://doi.org/10.1111/j.0021-8901.2004.00891.x>) · ISSN 0021-8901
  Hindernis: Bezahlschranke. Wofür: Einziger Kreuzversuch zur Prädatorenkontrolle bei Auerhuhn und Birkhuhn (Schottland); Effektgröße für das Auerhuhnmodul.
  Nachweis: verifiziert – Crossref-Metadaten, https://api.crossref.org/works/10.1111/j.0021-8901.2004.00891.x.
  Suche: `"An experimental study of the effects of predation on the breeding productivity of capercaillie and black grouse" Summers 2004` · Kennung: `summers-2004-auerhuhn-praedationsversuch`
- **Tapper, S. C.; Potts, G. R.; Brockless, M. H. (1996):** The Effect of an Experimental Reduction in Predation Pressure on the Breeding Success and Population Density of Grey Partridges Perdix perdix. *Journal of Applied Ecology* 33(5): 965 ff.
  DOI [10.2307/2404678](<https://doi.org/10.2307/2404678>) · ISSN 0021-8901
  Hindernis: Bezahlschranke (JSTOR, ohne freie Fassung). Wofür: Klassischer Kreuzversuch (Salisbury Plain) zur Wirkung von Fuchs-, Marder- und Krähenkontrolle auf Bruterfolg, Herbstbesatz und Brutpaardichte des Rebhuhns; Effektgrößen und Aufwand für das Niederwildmodell, bisher nur sekundär (2,6- bis 3,5-fach) belegt.
  Nachweis: verifiziert – Crossref-Metadaten, https://api.crossref.org/works/10.2307/2404678.
  Anmerkung: Endseite in Crossref nicht angegeben.
  Suche: `"The Effect of an Experimental Reduction in Predation Pressure on the Breeding Success and Population Density of Grey Partridges Perdix perdix" Tapper 1996` · Kennung: `tapper-1996-rebhuhn-praedationsversuch`
- **Thüringer Jagdbehörden (oberste Jagdbehörde im Thüringer Ministerium für Umwelt, Energie, Naturschutz und Forsten; untere Jagdbehörden der Landkreise) (o. J.):** Jagdstrecke Muffelwild je Landkreis (Thüringer Jagdstatistik).
  Hindernis: nicht veröffentlicht (kreisweise Strecken nur auf Anfrage; landesweite Summen veröffentlicht). Wofür: Muffelwildstrecke je Kreis in Thüringen als Maß für Verbreitung und Entwicklung.
  Nachweis: teilweise bestätigt – Kreisbezogene Streckenangaben in Kleiner Anfrage Drs. 8/2194 https://parldok.thueringer-landtag.de/ParlDok/dokument/104351/entwicklung_und_steuerung_der_muffelwildpopulation_im_saale_orla_kreis_nachgefragt.pdf.
  Anmerkung: Laufender Datenbestand, daher kein Jahr. Landesweite Strecken liegen über DJV-Jahresstrecken bereits vor.
  Suche: `Jagdstrecke Muffelwild Thüringen Landkreis Jagdjahr – Anfrage bei der obersten Jagdbehörde (TMUENF)` · Kennung: `thueringen-laufend-muffelwild-strecke-kreise`
- **Thüringer Jagdbehörden (oberste Jagdbehörde im Thüringer Ministerium für Umwelt, Energie, Naturschutz und Forsten; untere Jagdbehörden der Landkreise) und Hegegemeinschaften der Muffelwild-Einstandsgebiete (o. J.):** Aktuelle Bestände (Schätzungen) und Flächen je Muffelwild-Einstandsgebiet nach der Thüringer Einstandsgebietsverordnung (ThürEGVO).
  Hindernis: nicht veröffentlicht (nur auf Anfrage bei Jagdbehörden oder Hegegemeinschaften). Wofür: Aktuelle Muffelwildbestände und Einstandsflächen in Thüringen; bekannt sind nur Werte um 2001/02.
  Nachweis: teilweise bestätigt – Einstandsgebiete festgelegt durch ThürEGVO vom 2.8.2014, GVBl. Nr. 8/2014 https://parldok.thueringer-landtag.de/ParlDok/dokument/53420/gesetz_und_verordnungsblatt_nr_8_2014.pdf.
  Anmerkung: Laufender Datenbestand, daher kein Jahr. Teilwerte für einzelne Kreise in Landtags-Drucksachen (z. B. 8/1758, 8/2194).
  Suche: `Muffelwild Einstandsgebiete Thüringen Bestand Fläche Hegegemeinschaft ThürEGVO – Anfrage beim TMUENF (oberste Jagdbehörde)` · Kennung: `thueringen-laufend-muffelwild-einstandsgebiete`
- **Thüringer Landesamt für Umwelt, Bergbau und Naturschutz (Kompetenzzentrum Wolf, Biber, Luchs) (o. J.):** Genetische Herkunft der Thüringer Biber (Untersuchungen zu Elbe- und Mischpopulationen).
  Hindernis: nicht veröffentlicht (keine Veröffentlichung gefunden; ggf. Anfrage beim Landesamt). Wofür: klärt, ob Thüringen vom Elbebiber, von der bayerisch-hessischen Mischpopulation oder von beiden besiedelt wird; nötig für Ausbreitungsrichtung im Biber-Modul.
  Nachweis: unbestätigt.
  Anmerkung: Hinweis auf zwei untersuchte Saale-Biber nicht elbischer Herkunft bei Nitsche 2009, S. 213 (mündliche Mitteilung). Titel ist Arbeitstitel. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.
  Suche: `Biber Thüringen Genetik Herkunft Castor fiber albicus Saale Werra` · Kennung: `tlubn-laufend-biber-genetik-thueringen`
- **Tomiczek, Herbert; Türcke, Friedrich (2003):** Das Muffelwild: Naturgeschichte, Hege und Jagd. 4. Auflage. Stuttgart: Kosmos.
  ISBN 978-3-440-09652-9 · DNB <https://d-nb.info/967624622>
  Hindernis: nur gedruckt (vergriffen, antiquarisch oder Bibliothek). Wofür: Standardwerk zum Muffelwild: Biologie, Hege, Krankheiten.
  Nachweis: verifiziert – DNB https://d-nb.info/967624622.
  Anmerkung: Ältere Auflagen: 3. Aufl. Parey 1995 (DNB 944893902), 2. Aufl. Parey 1982 (DNB 820716618). Nicht zu verwechseln mit van Haaften 1974, „Das Muffelwild des Mittelmeergebietes“ (Z. Jagdwiss. 20: 181–184), der bereits ausgewertet ist; gesucht ist das Buch.
  Suche: `"Das Muffelwild" Tomiczek Türcke Kosmos 2003` · Kennung: `tomiczek-2003-muffelwild`
- **Vorel, Aleš; Kadlec, Ivo; Toulec, Tadeáš; Selimovic, Aldin; Horníček, Jan; Vojtěch, Oldřich; Mokrý, Jan; Pavlačík, Lukáš; Arnold, Walter; Cornils, Jessica; Kutal, Miroslav; Duľa, Martin; Žák, Lukáš; Barták, Vojtěch (2024):** Home range and habitat selection of wolves recolonising central European human-dominated landscapes. *Wildlife Biology* 2024(6).
  DOI [10.1002/wlb3.01245](<https://doi.org/10.1002/wlb3.01245>) · ISSN 1903-220X · Fundort <https://doi.org/10.1002/wlb3.01245>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY), Verlagsseite und Vorabfassung beim Prüfabruf hinter Bot-Schutz (HTTP 403 bzw. Browserprüfung)). Wofür: Streifgebiete und Habitatwahl (Siedlungs- und Straßenabstand) GPS-besenderter Wölfe in Tschechien, Deutschland, Österreich und der Slowakei; mitteleuropäischer Vergleich zur Lausitz.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1002/wlb3.01245.
  Suche: `"Home range and habitat selection of wolves recolonising central European human-dominated landscapes" Wildlife Biology 2024` · Kennung: `vorel-2024-wolf-streifgebiet-mitteleuropa`

### Vögel, Klanglandschaft und akustisches Monitoring

- **Frick, Stefan; Grimm, Herbert; Jaehne, Stefan; Unger, Christoph (2022):** Atlas der Brutvögel Thüringens. Jena: Verein Thüringer Ornithologen e. V.
  ISBN 978-3-944919-35-5 · DNB <https://d-nb.info/1323828761>
  Hindernis: nur gedruckt (Buch, Bezug über den Verein Thüringer Ornithologen). Wofür: Verbreitung und Häufigkeit je Brutvogelart in Thüringen; Grundlage der Klangkulisse.
  Nachweis: verifiziert – DNB https://d-nb.info/1323828761.
  Anmerkung: Titel berichtigt (bisher „Brutvogelatlas Thüringen“); Schreibweise des Autors laut DNB „Jaehne“. Bereits vorhanden ist nur eine Rezension (Pfeifer 2023).
  Suche: `"Atlas der Brutvögel Thüringens" Frick Grimm Jaehne Unger 2022` · Kennung: `frick-2022-atlas-brutvoegel-thueringen`
- **Görner, Martin (2009):** Haben Waschbären (Procyon lotor) einen Einfluss auf den Reproduktionserfolg heimischer Vögel? *Acta ornithoecologica* 6(4): 197–209.
  Hindernis: nur gedruckt. Wofür: Thüringer Daten zu Waschbären an Uhu- und Greifvogelhorsten (Zahl kontrollierter Horste, Brutausfall).
  Nachweis: teilweise bestätigt – Literaturverzeichnis Görner 2011, Beitr. Jagd- u. Wildforsch. 36, S. 518, https://www.zobodat.at/pdf/Beitr-Jagd-Wildforschung_36_0515-0519.pdf.
  Suche: `"Haben Waschbären (Procyon lotor) einen Einfluss auf den Reproduktionserfolg heimischer Vögel" Görner` · Kennung: `goerner-2009-waschbaer-reproduktionserfolg-voegel`
- **Singer, D.; Kamp, J.; Hondong, H.; Schuldt, A.; Hagge, J. (2025):** Diel and seasonal vocal activity patterns revealed by passive acoustic monitoring suggest expert recommendations for breeding bird surveys need adjustment. *Journal of Ornithology 167, 165–180*.
  Hindernis: frei, von Hand abrufbar (Verlagsseite per robots.txt für den automatischen Abruf gesperrt; Aufsatz und Ergänzungsmaterial von Hand laden). Wofür: Gemessener Tages- und Jahresgang der Waldvogelstimmen; Aufsatz samt Ergänzungsmaterial.
  Nachweis: verifiziert – Crossref-Metadaten https://api.crossref.org/works/10.1007/s10336-025-02307-y.
  Suche: `doi 10.1007/s10336-025-02307-y` · Kennung: `singer-2025-diel-seasonal-vocal-activity`
- **Suva (o. J.):** Schallpegeltabelle für die Forstwirtschaft (Suva 86291).
  Hindernis: frei, von Hand abrufbar (PDF-Dateien per robots.txt gesperrt; im Browser frei). Wofür: Pegel von Harvester, Forwarder und Motorsäge.
  Nachweis: teilweise bestätigt – Downloadseite https://www.suva.ch/86291.dfi; PDF nicht gelesen.
  Suche: `suva.ch 86291` · Kennung: `suva-86291-schallpegeltabelle-forst`
- **Südbeck, Peter (Hrsg.) (2025):** Methodenstandards zur Erfassung der Brutvögel Deutschlands. 1. überarbeitete Auflage. Münster: Dachverband Deutscher Avifaunisten e. V.
  ISBN 978-3-9819703-3-3 · DNB <https://d-nb.info/1350741620>
  Hindernis: nur gedruckt (Bezug über den DDA-Schriftenversand). Wofür: Erfassungszeiten, Gesangsperioden und Tageszeiten je Brutvogelart.
  Nachweis: teilweise bestätigt – DNB https://d-nb.info/1350741620.
  Anmerkung: Neuauflage gewählt. DNB nennt nur „P. Südbeck [und weitere]“; vollständige Herausgeberliste der Neuauflage nicht ermittelt. Erstausgabe: Südbeck, P.; Andretzke, H.; Fischer, S.; Gedeon, K.; Schikore, T.; Schröder, K.; Sudfeldt, C. (Hrsg.) 2005, Radolfzell, 792 S., ISBN 3-00-015261-X (DNB https://d-nb.info/975187376).
  Suche: `"Methodenstandards zur Erfassung der Brutvögel Deutschlands" Südbeck 2025 DDA` · Kennung: `suedbeck-2025-methodenstandards-brutvoegel`

### Arten, Totholz, Naturschutz und Rewilding

- **Baines, David; Andrew, Mark (2003):** Marking of deer fences to reduce frequency of collisions by woodland grouse. *Biological Conservation* 110(2): 169–176.
  DOI [10.1016/s0006-3207(02)00185-4](<https://doi.org/10.1016/s0006-3207(02)00185-4>) · ISSN 0006-3207
  Hindernis: Bezahlschranke (Elsevier; OpenAlex meldet keinen freien Volltext (closed)). Wofür: Primärbeleg für die Wirkung der Zaunmarkierung (sekundär: −64 % Auerhuhn, −91 % Birkhuhn), Versuchsaufbau, Kollisionsraten vor und nach Markierung je km; Wirkungsgrad einer Spielmaßnahme ‚Zaun markieren‘.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/s0006-3207(02)00185-4; OpenAlex https://api.openalex.org/works/doi:10.1016/s0006-3207(02)00185-4.
  Anmerkung: Wirkungszahlen derzeit nur aus trout-kortland-2012-zaunmarkierung-raufusshuehner (S. 2) und nopp-mayr-2016-kollisionen-raufusshuehner (S. 62).
  Suche: `"Marking of deer fences to reduce frequency of collisions by woodland grouse" Baines Andrew 2003` · Kennung: `baines-2003-zaunmarkierung-raufusshuehner`
- **Bakker, E. S.; Olff, H.; Vandenberghe, C.; De Maeyer, K.; Smit, R.; Gleichman, J. M.; Vera, F. W. M. (2004):** Ecological anachronisms in the recruitment of temperate light-demanding tree species in wooded pastures. *Journal of Applied Ecology* 41(3): 571–582.
  DOI [10.1111/j.0021-8901.2004.00908.x](<https://doi.org/10.1111/j.0021-8901.2004.00908.x>) · ISSN 0021-8901 · Fundort <https://doi.org/10.1111/j.0021-8901.2004.00908.x>
  Hindernis: frei, von Hand abrufbar (Beim Verlag als frei lesbar geführt, Verlagsseite und Hochschulrepositorium mit Browserprüfung (HTTP 403); nicht umgangen). Wofür: Überleben und Wuchs von Stieleichen-Sämlingen in Weiderasen, am Rand und innerhalb von Schlehengebüschen und in Gattern unter Rinder- und Pferdeweide sowie Kaninchen (Niederlande); Schutzfaktor Dornstrauch für Eiche.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.0021-8901.2004.00908.x.
  Suche: `"Ecological anachronisms in the recruitment of temperate light-demanding tree species in wooded pastures" Bakker 2004` · Kennung: `bakker-2004-ecological-anachronisms`
- **Britschgi, A.; Spaar, R.; Arlettaz, R. (2006):** Impact of grassland farming intensification on the breeding ecology of an indicator insectivorous passerine, the Whinchat Saxicola rubetra: Lessons for overall Alpine meadowland management. *Biological Conservation* 130(2): 193–205.
  DOI [10.1016/j.biocon.2005.12.013](<https://doi.org/10.1016/j.biocon.2005.12.013>) · ISSN 0006-3207
  Hindernis: Bezahlschranke. Wofür: Gemessener Bruterfolg des Braunkehlchens bei frühem und spätem Schnitt in Bergwiesen; fehlende Zahl für die Mahdregel.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works?query.bibliographic=Britschgi+Whinchat+grassland+farming+intensification.
  Suche: `Britschgi Spaar Arlettaz 2006 Whinchat grassland intensification Biological Conservation` · Kennung: `britschgi-2006-braunkehlchen-intensivierung`
- **Bundesamt für Naturschutz (2025):** Nationaler FFH-Bericht 2025, Bewertungsdaten der Offenland-Lebensraumtypen (u. a. 6510, 6520) mit Länderanteilen.
  Hindernis: Zugang ungeklärt (bfn.de antwortete automatisierten Abrufen nicht (Zeitüberschreitung); Bundeswerte wurden über eine hessische Vergleichstabelle gelesen, Thüringer Anteile fehlen. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Fläche und Erhaltungszustand der Mähwiesen-LRT in Thüringen für die Startwerte der Wiesenzustände.
  Nachweis: teilweise bestätigt – Bundeswerte 2025 in der HLNUG-Vergleichstabelle (Steckbrief hlnug-2025-lrt-vergleich-he-de).
  Suche: `FFH-Bericht 2025 Lebensraumtypen Bewertung kontinentale Region Länderanteile 6510 6520 BfN` · Kennung: `bfn-2025-ffh-bericht-laenderdaten-offenland-lrt`
- **Bunzel-Drüke, Margret (2019):** Naturnahe Beweidung und NATURA 2000: Ganzjahresbeweidung im Management von Lebensraumtypen und Arten im europäischen Schutzgebietssystem NATURA 2000. Arbeitsgemeinschaft Biologischer Umweltschutz im Kreis Soest e.V. (ABU Biologische Station). 2. Auflage. Bad Sassendorf-Lohne: Arbeitsgemeinschaft Biologischer Umweltschutz im Kreis Soest e.V. S. 411.
  ISBN 978-3-00-063945-6 · DNB <https://d-nb.info/1227339100>
  Hindernis: nur gedruckt (Kein freier Volltext gefunden; nur Inhaltsverzeichnis online. Bezug über den Herausgeber oder Bibliothek.). Wofür: Besatzstärken (Kap. 3.4), Wirkung von Ganzjahresweiden auf Lebensraumtypen, Tagfalter, Vögel und Dungfauna; Hauptquelle für Wirkungsparameter der Ganzjahresweide in der Simulation. Die 1. Auflage 2015 erschien mit Förderung des Thüringer Umweltministeriums.
  Nachweis: verifiziert – DNB https://d-nb.info/1227339100.
  Suche: `"Naturnahe Beweidung und NATURA 2000" Bunzel-Drüke 2019 ABU ISBN 978-3-00-063945-6` · Kennung: `bunzel-druke-2019-naturnahe-beweidung-natura2000`
- **Catt, D. C.; Dugan, D.; Green, R. E.; Moncrieff, R.; Moss, R.; Picozzi, N.; Summers, R. W.; Tyler, G. A. (1994):** Collisions against Fences by Woodland Grouse in Scotland. *Forestry* 67(2): 105–118.
  DOI [10.1093/forestry/67.2.105](<https://doi.org/10.1093/forestry/67.2.105>) · ISSN 0015-752X
  Hindernis: Bezahlschranke (Oxford University Press, Abonnement). Wofür: Erste Erhebung von Zaunkollisionen bei Auer- und Birkhuhn in Schottland mit Schätzung des Anteils der Zaunverluste an der Sterblichkeit besenderter Auerhühner (laut Baines & Summers 1997 rund 32 % je Jahr); Grundlage für eine Spielregel ‚Zaun tötet Auerhühner‘.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1093/forestry/67.2.105.
  Anmerkung: Inhalt nur sekundär bekannt (baines-1997-vogelkollision-wildzaeune, S. 941; nopp-mayr-2016-kollisionen-raufusshuehner, Literatur).
  Suche: `"Collisions against fences by woodland grouse in Scotland" Catt 1994 Forestry 67` · Kennung: `catt-1994-zaunkollisionen-raufusshuehner`
- **Conrady, D.; Rees, U. (2007):** Entwicklung lichter Waldlebensräume am Beispiel der Leitart Kreuzotter (Vipera berus L.). In: Haupt, R.; Nöllert, A. (Hrsg.): *Kleine Schritte – große Wirkung: Artenschutz in der alltäglichen Waldbewirtschaftung*. Jena, S. 66–87.
  DNB <https://d-nb.info/985954345>
  Hindernis: nur gedruckt (Beitrag im Naturschutzreport 24; freie Fassung bei der Websuche am 25.12.2026 nicht gefunden.). Wofür: Thüringer Vorschläge zur Pflege lichter Waldlebensräume für die Kreuzotter; direkt für Waldbesitzer und Spielregeln zu Lichtungen und Säumen.
  Nachweis: verifiziert – Band: DNB-Katalog IDN 985954345; Beitrag laut Literaturverzeichnis in: Rote Listen Thüringen 2021 (Naturschutzreport 30), Kapitel Kriechtiere.
  Suche: `Conrady Rees 2007 Kreuzotter lichte Waldlebensräume Naturschutzreport 24` · Kennung: `conrady-2007-kreuzotter-lichte-waldlebensraeume`
- **Eckstein, Jan; Preußing, Markus (2025):** Ergebnisse des Torfmoosmonitorings in Thüringen. *Landschaftspflege und Naturschutz in Thüringen* 61(1): 3–10.
  ISSN 0323-8253 · DNB <https://d-nb.info/1367963435>
  Hindernis: frei, von Hand abrufbar (Die Heftseite des Thüringer Landesamts für Umwelt, Bergbau und Naturschutz zeigt automatisierten Abrufen eine Link11-Bot-Prüfung; nicht umgangen. Eine Kopie auf einer Drittseite wurde bewusst nicht ausgewertet.). Wofür: Zustand und Entwicklung der Torfmoos-Bestände Thüringer Moore, mögliche Folgen der Dürrejahre 2018–2020 und 2022, Wachstumsangaben für Kammlagen – Grundlage für die Moor-Zustände der Simulation (Eintrag offene-moore-und-suempfe).
  Nachweis: teilweise bestätigt – DNB-Titelsatz des Heftes Jg. 61.2025, H. 1 (IDN 1367963435, ISSN 0323-8253) über die SRU-Schnittstelle der DNB; Autoren, Titel und Seiten aus einem Literaturhinweis, nicht beim Herausgeber geprüft.
  Anmerkung: Vornamen aus dem Literaturhinweis; Seitenzahlen nicht am Original geprüft.
  Suche: `"Ergebnisse des Torfmoosmonitorings in Thüringen" Eckstein Preußing 2025 Landschaftspflege und Naturschutz in Thüringen 61` · Kennung: `eckstein-preussing-2025-torfmoosmonitoring-thueringen`
- **Elias, Daniel; Mann, Sandra; Necker, Matthias; Tischew, Sabine (Hrsg.) (2019):** Praxisleitfaden Ziegenbeweidung: Einsatz von Ziegen zur Beweidung verbuschter Trockenstandorte im Unteren Saaletal. Bernburg: Hochschule Anhalt. S. 64 S.
  ISBN 978-3-96057-091-2 · DNB <https://d-nb.info/1198717327> · freie Fassung <https://www.opendata.uni-halle.de/bitstream/1981185920/14276/1/Praxisleitfaden_Ziegenbeweidung.pdf>
  Hindernis: frei, von Hand abrufbar (Freie PDF auf dem Hochschul-Repositorium, beim automatischen Abruf hinter einer Bot-Prüfung; von Hand herunterladen). Wofür: Kosten, Arbeitsaufwand, Zaunbau und Besatz der Ziegenbeweidung auf Trockenrasen (Aufschlüsselung der 1.800–2.500 €/ha·a aus Elias u. a. 2020).
  Nachweis: verifiziert – DNB-Katalog (SRU-Abfrage), IDN 1198717327, https://d-nb.info/1198717327.
  Suche: `"Praxisleitfaden Ziegenbeweidung" Elias Mann Necker Tischew 2019 Hochschule Anhalt` · Kennung: `elias-2019-praxisleitfaden-ziegenbeweidung`
- **Forschungsgesellschaft für Straßen- und Verkehrswesen (FGSV) (2022):** Merkblatt zur Anlage von Querungshilfen für Tiere und zur Vernetzung von Lebensräumen an Straßen (M AQ). Köln: FGSV Verlag. (FGSV 261).
  ISBN 978-3-86446-334-1 · Fundort <https://www.fgsv-verlag.de/m-aq>
  Hindernis: Bezahlschranke (89 € (Druckausgabe) laut Verlagsseite). Wofür: Technisches Regelwerk für Amphibienleiteinrichtungen und Kleintierdurchlässe (Maße, Abstände, Unterhaltung); ersetzt nach Sekundärangabe das Merkblatt zum Amphibienschutz an Straßen (MAmS 2000).
  Nachweis: teilweise bestätigt – Verlagsseite https://www.fgsv-verlag.de/m-aq (Titel, Ausgabe, Nummer, ISBN, Preis).
  Anmerkung: Herausgebendes Gremium nicht auf der Verlagsseite geprüft; Ablösung des MAmS nur aus einem Vortrag (herpetofauna-nrw.de) ersichtlich.
  Suche: `"M AQ" FGSV 261 Querungshilfen für Tiere 2022` · Kennung: `fgsv-2022-m-aq-querungshilfen`
- **Gerken, Bernd; Krannich, Ralf; Sonnenburg, Holger; Krawczynski, René; Wagner, Hans-Georg (2008):** Hutelandschaftspflege und Artenschutz mit großen Weidetieren im Naturpark Solling-Vogler. Münster: BfN-Schriftenvertrieb im Landwirtschaftsverlag. (Naturschutz und Biologische Vielfalt 57). S. 1–267.
  ISBN 978-3-7843-3957-3 · DNB <https://d-nb.info/98770818X>
  Hindernis: nur gedruckt (Kaufband der BfN-Schriftenreihe; keine freie Online-Fassung gefunden). Wofür: Hauptbericht und wissenschaftliche Begleitung des E+E-Vorhabens Hutewald Solling (2000–2006): Besatz, Verjüngungsinventuren 1999–2005, Artengruppen, Betriebswirtschaft – Kennzahlen für Waldweide mit Heckrind und Exmoor-Pony.
  Nachweis: verifiziert – DNB https://d-nb.info/98770818X.
  Anmerkung: Herausgeber: Bundesamt für Naturschutz (Bonn-Bad Godesberg). Zitiert in Mölder u. a. 2021 und 2026 als Hauptquelle der Ergebnisse 2000–2005.
  Suche: `"Hutelandschaftspflege und Artenschutz mit großen Weidetieren im Naturpark Solling-Vogler" Naturschutz und Biologische Vielfalt 57` · Kennung: `gerken-2008-hutelandschaftspflege-solling`
- **Görner, M. (2005):** Zur Lage und Situation des Uhus (Bubo bubo) in Thüringen. *Artenschutzreport* 17: 44–56.
  Hindernis: nur gedruckt (Heft nicht online gefunden; Bibliothek oder Herausgeber (Arbeitsgruppe Artenschutz Thüringen)). Wofür: Thüringer Uhu-Bestand, Brutplatztypen (Fels, Steinbruch) und Verluste; ersetzt die Verbandszahl von 2005.
  Nachweis: teilweise bestätigt – Literaturverzeichnis in Lindner 2006, Eulen-Rundblick 55/56, S. 45 https://www.zobodat.at/pdf/Eulen-Rundblick_55-56_0040-0046.pdf.
  Suche: `Görner 2005 "Uhus" Thüringen Artenschutzreport 17` · Kennung: `goerner-2005-uhu-thueringen-lage`
- **Görner, M. (2016):** Zur Ökologie des Uhus (Bubo bubo) in Thüringen – Eine Langzeitstudie. *Acta ornithoecologica* 8(3–4).
  Hindernis: nur gedruckt (Zeitschrift nicht online; Bibliothek). Wofür: Langzeitdaten zu Bestand, Bruterfolg, Brutplatzwahl und Störungen des Uhus in Thüringen; Grundlage der Felsbrüter-Regeln.
  Nachweis: teilweise bestätigt – Literaturverzeichnis der EGE-Stellungnahme Uhu und Windenergie https://egeeulen.de/ege-archiv/files/uhu_u_wea_ege_position.pdf.
  Anmerkung: Dort als „Acta ornitholoecologica, Band 8, Heft 3-4, S. 165“ zitiert; Schreibweise und Seitenumfang ungeprüft.
  Suche: `Görner 2016 Ökologie des Uhus Thüringen Langzeitstudie Acta ornithoecologica` · Kennung: `goerner-2016-oekologie-uhu-thueringen`
- **Heinrich, Wolfgang (2007):** Zur Populationsentwicklung des Helm-Knabenkrautes (Orchis militaris) – 25-jährige Untersuchungen auf Dauerflächen im NSG „Leutratal“ bei Jena (Thüringen). *Journal Europäischer Orchideen* 39(2): 199–271.
  Hindernis: nur gedruckt. Wofür: Einzige gefundene Thüringer Langzeitreihe einer Orchidee auf Dauerflächen; Schwankung, Ruhephasen und Pflegewirkung für die Orchideen der Kalkrasen.
  Nachweis: teilweise bestätigt – Literaturverzeichnis in Heinrich, Marstaller & Voigt 2016, Veröffentlichungen des Naturkundemuseums Erfurt 35.
  Suche: `Heinrich 2007 Helm-Knabenkraut Leutratal Journal Europäischer Orchideen 39 (2)` · Kennung: `heinrich-2007-orchis-militaris-leutratal`
- **Henning, Katrin; Lorenz, Antje; von Oheimb, Goddert; Härdtle, Werner; Tischew, Sabine (2017):** Year-round cattle and horse grazing supports the restoration of abandoned, dry sandy grassland and heathland communities by supressing Calamagrostis epigejos and enhancing species richness. *Journal for Nature Conservation* 40: 120–130.
  DOI [10.1016/j.jnc.2017.10.009](<https://doi.org/10.1016/j.jnc.2017.10.009>) · ISSN 1617-1381
  Hindernis: Bezahlschranke (Verlagsfassung kostenpflichtig; eine Fassung als Teil einer Dissertation liegt auf einem Hochschulserver, der automatische Abrufe mit einer Bot-Prüfung abweist.). Wofür: Messwerte zur Rückdrängung von Land-Reitgras durch Rinder- und Pferde-Ganzjahresweide auf Sandtrockenrasen und Heiden (Oranienbaumer Heide); Parameter für Problemgras-Dynamik je Tierart.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.jnc.2017.10.009.
  Suche: `Henning 2017 "Year-round cattle and horse grazing" Calamagrostis epigejos Journal for Nature Conservation 40` · Kennung: `henning-2017-calamagrostis-ganzjahresweide`
- **Hood, Glynnis A.; Manaloor, Varghese; Dzioba, Brendan (2018):** Mitigating infrastructure loss from beaver flooding: A cost–benefit analysis. *Human Dimensions of Wildlife* 23(2): 146–159.
  DOI [10.1080/10871209.2017.1402223](<https://doi.org/10.1080/10871209.2017.1402223>) · ISSN 1087-1209 · Fundort <https://doi.org/10.1080/10871209.2017.1402223>
  Hindernis: Bezahlschranke. Wofür: Einzige gefundene Kosten-Nutzen-Rechnung zu Dammdrainagen (Pond Leveler) gegenüber Dammbeseitigung; Kosten je Anlage und Wartung.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1080/10871209.2017.1402223; zitiert in der Biber-Praxisfibel Niederösterreich 2018.
  Anmerkung: Online erschienen Dezember 2017, Heft 2018.
  Suche: `"Mitigating infrastructure loss from beaver flooding" Hood` · Kennung: `hood-2018-beaver-flooding-cost-benefit`
- **Kahmen, Stefanie; Poschlod, Peter (2000):** Population size, plant performance, and genetic variation in the rare plant Arnica montana L. in the Rhön, Germany. *Basic and Applied Ecology* 1(1): 43–51.
  DOI [10.1078/1439-1791-00007](<https://doi.org/10.1078/1439-1791-00007>)
  Hindernis: Bezahlschranke. Wofür: Arnika-Populationen der Rhön (Nachbarraum Thüringer Rhön): Populationsgröße, Fitness und Mindestgröße für Samenbildung; Schwelle, unterhalb der ein Vorkommen in der Simulation erlischt.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1078/1439-1791-00007.
  Suche: `Kahmen Poschlod 2000 Arnica montana Rhön Basic and Applied Ecology` · Kennung: `kahmen-poschlod-2000-arnika-rhoen`
- **Kahmen, Stefanie; Poschlod, Peter; Schreiber, Karl-Friedrich (2002):** Conservation management of calcareous grasslands. Changes in plant species composition and response of functional traits during 25 years. *Biological Conservation* 104: 319–328.
  DOI [10.1016/S0006-3207(01)00197-5](<https://doi.org/10.1016/S0006-3207(01)00197-5>)
  Hindernis: Bezahlschranke. Wofür: Wirkung von Brache, Mulchen, Brennen und Beweidung auf Kalkmagerrasen über 25 Jahre (Offenhaltungsversuche); Artenverlust je Pflegevariante für die Pflegeaktionen der Simulation.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/S0006-3207(01)00197-5.
  Suche: `Kahmen Poschlod Schreiber 2002 "Conservation management of calcareous grasslands" Biological Conservation 104` · Kennung: `kahmen-2002-kalkmagerrasen-25-jahre`
- **Meyer, Stefan; Wesche, Karsten; Krause, Benjamin; Leuschner, Christoph (2013):** Dramatic losses of specialist arable plants in Central Germany since the 1950s/60s – a cross-regional analysis. *Diversity and Distributions* 19(9): 1175–1187.
  DOI [10.1111/ddi.12102](<https://doi.org/10.1111/ddi.12102>)
  Hindernis: Bezahlschranke. Wofür: Ausführliche Auswertung der Ackerwiederholungsaufnahmen einschließlich der Thüringer Kalkäcker; Verlust je Art (Adonisröschen, Frauenspiegel) und Rolle von Düngung und Herbizid.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/ddi.12102.
  Suche: `Meyer Wesche Krause Leuschner 2013 specialist arable plants Diversity and Distributions 19` · Kennung: `meyer-2013-ackerarten-verluste`
- **Müller, Roland (2019):** Die Fischfauna Thüringens: Verbreitungsgeschichte, Beschreibung und Schutz der Fische (Pisces) und Rundmäuler (Cyclostomata) in Thüringen. Jena: Thüringer Landesamt für Umwelt, Bergbau und Naturschutz. (Naturschutzreport, Heft 29).
  DNB <https://d-nb.info/1193066522>
  Hindernis: nur gedruckt (Festeinband (DNB, 223 S.); Seiten des Landesamts hinter Bot-Prüfung (Link11), freie PDF nicht gefunden.). Wofür: Verbreitung der Bachfische (Bachforelle, Groppe, Bachneunauge, Elritze, Äsche) nach Naturräumen und Fischregionen in Thüringen; Grundlage für Besiedlungswahrscheinlichkeiten der Bachabschnitte in der Simulation.
  Nachweis: verifiziert – DNB https://d-nb.info/1193066522.
  Anmerkung: 220 S. laut Literaturangabe der Roten Liste.
  Suche: `Müller 2019 "Die Fischfauna Thüringens" Naturschutzreport 29` · Kennung: `mueller-2019-fischfauna-thueringens`
- **Novák, Jan; Prach, Karel (2003):** Vegetation succession in basalt quarries: Pattern on a landscape scale. *Applied Vegetation Science* 6(2): 111–116.
  DOI [10.1111/j.1654-109x.2003.tb00570.x](<https://doi.org/10.1111/j.1654-109x.2003.tb00570.x>) · ISSN 1402-2001 · Fundort <https://doi.org/10.1111/j.1654-109x.2003.tb00570.x>
  Hindernis: Bezahlschranke (Wiley, laut OpenAlex keine freie Fassung; Verlagsseite mit Bot-Schutz). Wofür: Sukzession in 56 Basaltbrüchen eines warm-trockenen Gebiets (Wald oder verbuschtes Grasland als Endstadium): Gegenstück zu den Silikatbrüchen bei Trnková et al. 2010 für trockene Brüche, z. B. Basalt der Rhön.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1654-109x.2003.tb00570.x.
  Suche: `"Vegetation succession in basalt quarries" Novák Prach 2003 Applied Vegetation Science` · Kennung: `novak-prach-2003-basalt-quarries`
- **Nöllert, A. (2004):** Verbreitung, Lebensraum und Bestandssituation der Kreuzotter Vipera berus berus (Linnaeus, 1758) im Freistaat Thüringen. In: Joger, U.; Wollesen, R. (Hrsg.): *Verbreitung, Ökologie und Schutz der Kreuzotter (Vipera berus)*. Rheinbach, S. 52–90.
  ISBN 3-9806577-6-0 · DNB <https://d-nb.info/974319821>
  Hindernis: nur gedruckt (Tagungsband der DGHT; Bibliothek oder Antiquariat). Wofür: Thüringer Lebensräume (Moore, Bergwiesen, Lichtungen, Kahlflächen) und Höhenverbreitung der Kreuzotter als Grundlage für Zeigerbedingungen.
  Nachweis: verifiziert – Band: DNB-Katalog IDN 974319821; Beitrag laut Literaturverzeichnis in: Rote Listen Thüringen 2021 (Naturschutzreport 30), Kapitel Kriechtiere.
  Suche: `Mertensiella 15 Kreuzotter Thüringen Nöllert 2004` · Kennung: `noellert-2004-kreuzotter-thueringen`
- **Olff, H.; Vera, F. W. M.; Bokdam, J.; Bakker, E. S.; Gleichman, J. M.; de Maeyer, K.; Smit, R. (1999):** Shifting Mosaics in Grazed Woodlands Driven by the Alternation of Plant Facilitation and Competition. *Plant Biology* 1(2): 127–137.
  DOI [10.1111/j.1438-8677.1999.tb00236.x](<https://doi.org/10.1111/j.1438-8677.1999.tb00236.x>) · ISSN 1435-8603 · Fundort <https://doi.org/10.1111/j.1438-8677.1999.tb00236.x>
  Hindernis: Bezahlschranke (Wiley; laut OpenAlex keine freie Fassung (25.12.2026)). Wofür: Grundmodell der zyklischen Abfolge Weiderasen – Dornstrauch – Baumgruppe – Lichtung unter Großherbivoren; Gerüst für die Mosaikdynamik in der Simulation.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1438-8677.1999.tb00236.x.
  Suche: `"Shifting mosaics in grazed woodlands driven by the alternation of plant facilitation and competition" Olff 1999 Plant Biology` · Kennung: `olff-1999-shifting-mosaics-grazed-woodlands`
- **Poschlod, Peter (Hrsg.) (2025):** 50 Jahre Offenhaltungsversuche in Baden-Württemberg: Landnutzungsgeschichte, Landschaftspflege und Renaturierung von artenreichem Grünland.
  DOI [10.3813/9783777635927](<https://doi.org/10.3813/9783777635927>) · ISBN 9783777635927
  Hindernis: Bezahlschranke (Frei ist nur das Inhaltsverzeichnis bei der DNB (d-nb.info/1363205684/04).). Wofür: Aktuelle 50-Jahres-Bilanz der Brache- und Pflegeversuche (Kapitel Vegetationsentwicklung S. 40 ff., Renaturierung nach Verbuschung S. 113 ff.): Gehölzdeckung und Höhen je Parzelle nach 50 Jahren für die Simulationsübergänge Grünlandbrache → Gebüsch → Vorwald und Kosten/Wirkung von Mulchen, Beweidung, Brennen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.3813/9783777635927 und OpenAlex https://openalex.org/W7208759535; Inhaltsverzeichnis https://d-nb.info/1363205684/04.
  Anmerkung: Verlag laut Crossref „DAV“; Verlagsname nicht weiter geprüft.
  Suche: `"50 Jahre Offenhaltungsversuche in Baden-Württemberg" Poschlod 2025` · Kennung: `poschlod-2025-50-jahre-offenhaltungsversuche`
- **Prach, Karel; Lencová, Kamila; Řehounková, Klára; Dvořáková, Helena; Jírová, Alena; Konvalinková, Petra; Mudrák, Ondřej; Novák, Jan; Trnková, Romana (2013):** Spontaneous vegetation succession at different central European mining sites: a comparison across seres. *Environmental Science and Pollution Research* 20(11): 7680–7685.
  DOI [10.1007/s11356-013-1563-7](<https://doi.org/10.1007/s11356-013-1563-7>) · ISSN 0944-1344 · Fundort <https://doi.org/10.1007/s11356-013-1563-7>
  Hindernis: Bezahlschranke (Springer, laut OpenAlex keine freie Fassung). Wofür: Vergleich von 19 Sukzessionsreihen auf Bergbauflächen (Halden, Steinbrüche, Sand-/Kiesgruben, Torf): Zeitpunkt der Gehölzdominanz (sekundär: Wald meist nach etwa 20 Jahren) am Original prüfen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s11356-013-1563-7; OpenAlex (is_oa false).
  Suche: `"Spontaneous vegetation succession at different central European mining sites: a comparison across seres" Prach 2013` · Kennung: `prach-2013-mining-sites-seres`
- **Pschonny, Sandra; Leidinger, Jan; Leitl, Rudolf; Weisser, Wolfgang W. (2022):** What makes a good bat box? How box occupancy depends on box characteristics and landscape-level variables. *Ecological Solutions and Evidence* 3(1): e12136.
  DOI [10.1002/2688-8319.12136](<https://doi.org/10.1002/2688-8319.12136>) · ISSN 2688-8319 · Fundort <https://doi.org/10.1002/2688-8319.12136>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY 4.0), aber Verlagsseite beim Prüfabruf hinter einer Browser-Prüfung; Universitätsrepositorium ebenfalls mit Zugangsprüfung). Wofür: Peer-reviewte Belegungsraten von Fledermauskästen in bayerischen Wäldern nach Kastentyp, Gruppengröße und Landschaft; ergänzt Zahn & Hammer 2017.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1002/2688-8319.12136.
  Suche: `"What makes a good bat box" Pschonny 2022` · Kennung: `pschonny-2022-bat-box-occupancy`
- **Rahmann, Gerold (2000):** Biotoppflege als neue Funktion und Leistung der Tierhaltung: dargestellt am Beispiel der Entbuschung von Kalkmagerrasen durch Ziegenbeweidung. Hamburg: Kovač. (Agraria 28).
  ISBN 978-3-8300-0109-6 · DNB <https://d-nb.info/959213708>
  Hindernis: Bezahlschranke (Habilitationsschrift im Buchhandel; keine freie Fassung gefunden). Wofür: Ausführliche Kalkulationsdaten (Kosten, Arbeitszeit, Erlöse je Mutterziege und je ha) der Entbuschung von Kalkmagerrasen mit Ziegen; Grundlage der Kurzfassung Rahmann 2003.
  Nachweis: verifiziert – DNB-Katalog (SRU-Abfrage), IDN 959213708, https://d-nb.info/959213708.
  Suche: `"Biotoppflege als neue Funktion und Leistung der Tierhaltung" Rahmann 2000` · Kennung: `rahmann-2000-biotoppflege-ziegen`
- **Rosenthal, Gert (1992):** Erhaltung und Regeneration von Feuchtwiesen: Vegetationsökologische Untersuchungen auf Dauerflächen. Berlin, Stuttgart: Borntraeger. (Dissertationes Botanicae 182). S. 283 S.
  Hindernis: nur gedruckt (Buchreihe, nicht online; Bibliothek oder Fernleihe.). Wofür: Dauerflächen-Zeitreihen zu Verbrachung, Gehölzansiedlung und Regeneration von Feuchtwiesen; die Wissensbasis kennt die Ergebnisse bisher nur aus zweiter Hand (Landschaftspflegekonzept Bayern) – Zeitskalen der Zustandsübergänge im Eintrag feuchtwiesen-und-hochstaudenfluren.
  Nachweis: teilweise bestätigt – Literaturverzeichnis von Müller u. a. 1992, Tuexenia 12 (Steckbrief mueller-1992-feuchtgruenlandbrachen); Personenname bei OpenAlex (Rosenthal, Gert) mit späteren Niedermoor-Arbeiten.
  Anmerkung: ISBN nicht ermittelt; Crossref und DNB lieferten keinen Treffer.
  Suche: `Rosenthal 1992 "Erhaltung und Regeneration von Feuchtwiesen" Dissertationes Botanicae 182` · Kennung: `rosenthal-1992-erhaltung-regeneration-feuchtwiesen`
- **Schellenberg, M. (2017):** Die Gelbbauchunke Bombina v. variegata (Linnaeus, 1758) im Nationalpark „Hainich“ – Populationsökologie und Habitatnutzung. *Landschaftspflege und Naturschutz in Thüringen* 54(3): 114–121.
  Hindernis: nur gedruckt (Heft der Reihe Landschaftspflege und Naturschutz in Thüringen; freie Fassung bei der Suche am 25.12.2026 nicht gefunden, Seiten des Landesamts hinter Bot-Sperre.). Wofür: Thüringer Messwerte zu Wanderdistanzen, Gewässernutzung und Bestand der Gelbbauchunke in Offenland-Kleingewässern eines Waldnationalparks.
  Nachweis: teilweise bestätigt – Literaturverzeichnis in: Rote Listen Thüringen 2021 (Naturschutzreport 30), Kapitel Lurche.
  Anmerkung: Vorname nicht ermittelt.
  Suche: `Schellenberg 2017 Gelbbauchunke Nationalpark Hainich Populationsökologie Habitatnutzung` · Kennung: `schellenberg-2017-gelbbauchunke-hainich`
- **Schreiber, Karl-Friedrich; Brauckmann, Hans-Jörg; Broll, Gabriele; Krebs, Stephan; Poschlod, Peter (2009):** Artenreiches Grünland in der Kulturlandschaft: 35 Jahre Offenhaltungsversuche Baden-Württemberg. verlag regionalkultur. (Naturschutz-Spectrum, Themen 97).
  ISBN 978-3-89735-583-5
  Hindernis: nur gedruckt (Nur Titelei als Verlagsleseprobe frei; Buch im Handel bzw. bei der LUBW). Wofür: Sukzessionszeiträume (Gehölzdeckung, Höhe je Jahr) und Wirkung von Mulchen, Brennen, Beweidung auf 14 Brachflächen über 35 Jahre; Kalibrierung der Übergänge Rasen → Gebüsch → Vorwald im Offenland-Modell.
  Nachweis: verifiziert – Titelei des Verlags mit ISBN und Reihenangabe: https://verlag-regionalkultur.de/presse/bib/bib_35-583-5.pdf.
  Suche: `"Artenreiches Grünland in der Kulturlandschaft" Schreiber 2009 Offenhaltungsversuche ISBN 978-3-89735-583-5` · Kennung: `schreiber-2009-offenhaltungsversuche-35-jahre`
- **Serfling, C.; Serfling, C. (2017):** Untersuchungen zur Bestandssituation der Kreuzotter Vipera berus im Thüringer Wald und seinen Randbereichen im Jahr 2015. *Landschaftspflege und Naturschutz in Thüringen* 54(1): 3–9.
  Hindernis: nur gedruckt (Heft der Reihe Landschaftspflege und Naturschutz in Thüringen; freie Fassung bei der Suche am 25.12.2026 nicht gefunden, Seiten des Landesamts hinter Bot-Sperre.). Wofür: Aktuelle Thüringer Bestandsdaten der Kreuzotter und Lebensraumansprüche im Mittelgebirge.
  Nachweis: teilweise bestätigt – Literaturverzeichnis in: Rote Listen Thüringen 2021 (Naturschutzreport 30), Kapitel Kriechtiere.
  Anmerkung: Vornamen der beiden Autoren nicht sicher ermittelt.
  Suche: `Serfling Serfling 2017 Kreuzotter Thüringer Wald Bestandssituation 2015` · Kennung: `serfling-2017-kreuzotter-thueringer-wald`
- **Serfling, Christianna; Nöllert, Andreas (Hrsg.) (2011):** Amphibien in Thüringen. Berichte über ausgewählte Arten und Themen. Thüringer Landesanstalt für Umwelt und Geologie (TLUG). *Landschaftspflege und Naturschutz in Thüringen* 48(4 (Sonderheft)): 166–221.
  DNB <https://d-nb.info/102084700X>
  Hindernis: nur gedruckt (Geheftet, 5 Euro (DNB); Bibliothek oder Bestellung beim Landesamt.). Wofür: Thüringer Daten zur Gelbbauchunke (Rückgang), zum Kammmolch in den FFH-Gebieten 2002–2007 und zu Amphibien an Straßen; Grundlage für Thüringer Schwellen im Spiel.
  Nachweis: verifiziert – DNB-Katalog IDN 102084700X (Heft mit S. 166–221); Einzelbeiträge Mey & Serfling (S. 184–191), Serfling 2011a (S. 174–181) und Serfling 2011b (S. 210–217) laut Literaturverzeichnis in: Rote Listen Thüringen 2021 (Naturschutzreport 30), Kapitel Lurche.
  Anmerkung: Enthält u. a. Mey, D. & Serfling, C.: Die Gelbbauchunke in Thüringen – eine Art auf dem Rückzug; Serfling, C.: Bestandssituation des Nördlichen Kammmolches in den thüringischen FFH-Gebieten; Serfling, C.: Dauerkonflikt Amphibien und Straßen.
  Suche: `"Amphibien in Thüringen" Landschaftspflege und Naturschutz in Thüringen 48 Heft 4 2011 Sonderheft Serfling Nöllert` · Kennung: `serfling-2011-amphibien-in-thueringen-sonderheft`
- **Sternberg, Klaus; Buchwald, Rainer (2000):** Die Libellen Baden-Württembergs, Bd. 2: Großlibellen (Anisoptera), Literatur. Stuttgart (Hohenheim): Ulmer.
  ISBN 3-8001-3514-0 · DNB <https://d-nb.info/959638857>
  Hindernis: nur gedruckt (Bibliothek oder antiquarisch). Wofür: Flugzeiten, Ausbreitung und Gewässeransprüche von Kleiner und Großer Moosjungfer, Quelljungfern und Grüner Flussjungfer; offene Fragen des Zeigerarten-Eintrags.
  Nachweis: verifiziert – DNB https://d-nb.info/959638857.
  Suche: `Sternberg Buchwald "Die Libellen Baden-Württembergs" Band 2 Großlibellen 2000` · Kennung: `sternberg-buchwald-2000-libellen-baden-wuerttembergs-2`
- **Thüringer Landesanstalt für Umwelt und Geologie (o. J.):** Monitoring der Lebensraumtypen und Arten der FFH-Richtlinie in Thüringen 2016–2018.
  Hindernis: Zugang ungeklärt (Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Fläche und Erhaltungszustand der Stillgewässer-LRT 3130, 3140, 3150, 3160 in Thüringen.
  Nachweis: unbestätigt.
  Anmerkung: Nur als Zitat in einem Suchergebnis gesehen; Bearbeiter, Jahr und Titel ungeprüft.
  Suche: `Monitoring Lebensraumtypen Arten FFH-Richtlinie Thüringen 2016-2018 TLUG` · Kennung: `tlug-2019-ffh-monitoring-lrt`
- **Treß, Johannes; Biedermann, Martin; Geiger, Hartmut; Prüger, Julia; Schorcht, Wigbert; Treß, Christoph; Welsch, Klaus-Peter (2012):** Fledermäuse in Thüringen. Hrsg. von Meschede, Angelika. Thüringer Landesanstalt für Umwelt und Geologie, Abteilung Naturschutz. Jena: Thüringer Landesanstalt für Umwelt und Geologie. (Naturschutzreport 27).
  DNB <https://d-nb.info/1034365517>
  Hindernis: nur gedruckt (Pappband (DNB, 654 S.); ob das Landesamt eine PDF anbietet, ist wegen der Bot-Sperre nicht prüfbar.). Wofür: Landesweite Zahl und Typen der bekannten Fledermaus-Winterquartiere (Höhlen, Stollen, Keller), Winterbestände von Mausohr, Bechstein- und Mopsfledermaus, Schutzmaßnahmen an Winterquartieren in Thüringen.
  Nachweis: verifiziert – DNB SRU https://services.dnb.de/sru/dnb (IDN 1034365517); Reihenangabe nach Literaturverzeichnis in Sauerbier & Petrat 2019 und Biedermann et al. 2018.
  Suche: `"Fledermäuse in Thüringen" Naturschutzreport 27 Tress 2012` · Kennung: `tress-2012-fledermaeuse-thueringen`
- **Tyler, G. A.; Green, R. E.; Casey, C. (1998):** Survival and behaviour of Corncrake Crex crex chicks during the mowing of agricultural grassland. *Bird Study* 45(1): 35–50.
  DOI [10.1080/00063659809461076](<https://doi.org/10.1080/00063659809461076>) · ISSN 0006-3657
  Hindernis: frei, von Hand abrufbar (Als frei zugänglich verzeichnet, Verlagsseite verweigert automatischen Abruf; im Browser von Hand laden). Wofür: Primärbeleg für Kükenverluste des Wachtelkönigs bei der Mahd und für wildtierfreundliche Mähweise (von innen nach außen); Grundlage der Mahdregel im Spiel.
  Nachweis: verifiziert – Crossref-Eintrag https://api.crossref.org/works?query.bibliographic=Survival+and+behaviour+of+Corncrake+chicks+mowing.
  Anmerkung: Im Aktionsplan Koffijberg & Schäffer 2006 als Quelle der Verlustraten zitiert.
  Suche: `"Survival and behaviour of Corncrake Crex crex chicks during the mowing" Bird Study 1998` · Kennung: `tyler-1998-wachtelkoenig-kueken-mahd`
- **Walker, Kevin J.; Pinches, Clare E. (2011):** Reduced grazing and the decline of Pulsatilla vulgaris Mill. (Ranunculaceae) in England, UK. *Biological Conservation* 144(12): 3098–3105.
  DOI [10.1016/j.biocon.2011.10.006](<https://doi.org/10.1016/j.biocon.2011.10.006>)
  Hindernis: Bezahlschranke. Wofür: Rückgang der Küchenschelle bei nachlassender Beweidung, mit Zeitreihe und Grasnarbenhöhe; quantitative Abgangsrate nach Weideende für die Simulation.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.biocon.2011.10.006.
  Suche: `Walker Pinches 2011 Pulsatilla vulgaris reduced grazing Biological Conservation 144` · Kennung: `walker-pinches-2011-pulsatilla-beweidung`
- **Zimmermann, Wolfgang; Petzold, Frank; Fritzlar, Frank (2005):** Verbreitungsatlas der Libellen (Odonata) im Freistaat Thüringen. Thüringer Landesanstalt für Umwelt und Geologie (TLUG). Jena: Thüringer Landesanstalt für Umwelt und Geologie. (Naturschutzreport H. 22).
  DNB <https://d-nb.info/97859147X>
  Hindernis: nur gedruckt (Schriftenreihe der Landesanstalt, Bibliothek oder antiquarisch). Wofür: Verbreitung, Häufigkeit und Lebensräume der Thüringer Libellen (Moosjungfern, Helm-Azurjungfer, Quell- und Flussjungfern) als Landesgrundlage für die Zeigerarten.
  Nachweis: teilweise bestätigt – DNB https://d-nb.info/97859147X.
  Anmerkung: DNB nennt Titel, Jahr und Redaktion (A. Nöllert); Autoren und Heftnummer 22 nur aus Zitaten in Fachartikeln.
  Suche: `"Verbreitungsatlas der Libellen (Odonata) im Freistaat Thüringen" Naturschutzreport 22` · Kennung: `zimmermann-2005-verbreitungsatlas-libellen-thueringen`
- **Zweckverband Naturpark Solling-Vogler (2021):** Weidetiere gestalten Landschaften: 20 Jahre Beweidungsprojekte im Naturpark Solling-Vogler – Impulse, Wirkung und Erfolge. Holzminden: Mitzkat. S. 252 S.
  Hindernis: nur gedruckt (nur einzelne Beiträge als Sonderdrucke frei (Mölder u. a.); Gesamtband nicht online). Wofür: Beiträge zu Beweidungsmanagement (Schwerdtfeger, S. 122–137: Rinderrassen und Exmoor-Ponys), forstlicher Bewirtschaftung des Hutewalds (Kiens), Neue Hute (Thiery) und Artenschutz (Conrad) – Praxiszahlen zu Tierbestand, Arbeit und Kosten.
  Nachweis: teilweise bestätigt – Zitiert in Mölder u. a. 2026, AFZ-DerWald 2/2026, Literaturliste https://www.nw-fva.de/fileadmin/nwfva/publikationen/pdf/moelder_2026_25_jahre_wissenschaftliche_begleitung_im_hutewald-SAWXV57R.pdf.
  Anmerkung: In der DNB unter dem Titel nicht gefunden; ISBN nicht ermittelt.
  Suche: `"Weidetiere gestalten Landschaften" "20 Jahre Beweidungsprojekte im Naturpark Solling-Vogler" 2021` · Kennung: `naturpark-solling-vogler-2021-weidetiere-gestalten-landschaften`
- **Řehounková, Klára; Lencová, Kamila; Prach, Karel (2018):** Spontaneous establishment of woodland during succession in a variety of central European disturbed sites. *Ecological Engineering* 111: 94–99.
  DOI [10.1016/j.ecoleng.2017.11.016](<https://doi.org/10.1016/j.ecoleng.2017.11.016>) · ISSN 0925-8574 · Fundort <https://doi.org/10.1016/j.ecoleng.2017.11.016>
  Hindernis: Bezahlschranke (Elsevier, laut OpenAlex keine freie Fassung). Wofür: Gehölzdeckung und Waldbildung über mindestens 80 Jahre in zehn Sukzessionsreihen (Halden, Brüche, Gruben): Kernzahlen für Jahre bis Gehölzdeckung X % in der Sukzessionsfunktion von Abbauflächen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.ecoleng.2017.11.016; OpenAlex (is_oa false).
  Suche: `"Spontaneous establishment of woodland during succession in a variety of central European disturbed sites" Řehounková Lencová Prach 2018` · Kennung: `rehounkova-2018-woodland-establishment`

### Recht, Betrieb, Ökonomie und Holzernte

- **Bach-Ferrante, Tamara (2024):** Sichere Weidezäune. Bundesinformationszentrum Landwirtschaft (BZL) in der Bundesanstalt für Landwirtschaft und Ernährung.
  DNB <https://d-nb.info/1334304300> · freie Fassung <https://www.ble-medienservice.de/simpledownloadable/freedownload/link/hash/dac34d1e41897219cc51b67d87cc6c33>
  Hindernis: frei, von Hand abrufbar (Kostenloser Download beim BLE-Medienservice, der automatische Abruf lieferte am 25.12.2026 eine leere Antwort. Eine ältere Ausgabe des aid (88 PDF-Seiten) ist frei: https://mleuv.brandenburg.de/sixcms/media.php/9/Sichere-Weidezaeune-BLE.pdf). Wofür: Zaunbauarten je Tierart, Höhen, Pfahlabstände, Warnschilder, Kontrollpflichten und Haftung; Grundlage für Zauntypen und Ausbruchsrisiko in der Simulation.
  Nachweis: verifiziert – DNB https://d-nb.info/1334304300 (Ausgabe 2023, 103 S.).
  Anmerkung: DNB verzeichnet die Ausgabe mit 103 Seiten unter 2023, die Leitlinien der TVT zitieren sie mit 2024.
  Suche: `BZL "Sichere Weidezäune" 2024 103 Seiten ble-medienservice` · Kennung: `bzl-2024-sichere-weidezaeune`
- **Bartelheimer, Peter; Baier, Matthias (1991):** Belastungen der Forstbetriebe aus der Schutz- und Erholungsfunktion des Waldes. Münster-Hiltrup: Landwirtschaftsverlag. (Angewandte Wissenschaft 399). S. 150.
  ISBN 3-7843-0399-4 · DNB <https://d-nb.info/920741053>
  Hindernis: nur gedruckt (kein Digitalisat gefunden; Bibliothek). Wofür: Mehrkosten und Mindererträge aus Erholungsnutzung getrennt nach Verdichtungsräumen, Kurz- und Ferienerholungsgebieten und sonstigen Gebieten; nach Dög u. a. 2016 Spannen 17–24 €/ha·a (Privatwald) und 33–153 €/ha·a (Körperschaftswald), 70–78 % der Erholung zugeordnet. Würde einen Zuschlag für stadtnahe Reviere im Spiel begründen.
  Nachweis: verifiziert – DNB https://d-nb.info/920741053.
  Anmerkung: Zitiert in doeg-2016-belastungen-schutz-erholung, S. 84–85 und Literaturverzeichnis.
  Suche: `"Belastungen der Forstbetriebe aus der Schutz- und Erholungsfunktion des Waldes" Bartelheimer Baier 1991 Angewandte Wissenschaft 399` · Kennung: `bartelheimer-baier-1991-belastungen-schutz-erholung`
- **Belau, Till; Fröba, Norbert; Klug, Uwe; Köhler, Kristof; Krön, Katharina; Lange, Kurt; Lüttmann, Ralf; Oelkers, Bernd; Sauer, Norbert; Schroers, Jan Ole; Seils, Nils; Strübbe, Holger; Uhte, Ralf (2019):** Weihnachtsbaumanbau: Betriebswirtschaftliche und produktionstechnische Kalkulationen. Kuratorium für Technik und Bauwesen in der Landwirtschaft e. V. (KTBL), Darmstadt. Darmstadt: KTBL. (KTBL-Datensammlung).
  Fundort <https://www.ktbl.de/>
  Hindernis: Bezahlschranke (Gedruckte Datensammlung (rund 280 Seiten, laut Fachpresse 2019 für 26 € beim KTBL); frei ist nur eine 15-seitige Leseprobe. Die begleitende Excel-Anwendung soll kostenlos auf ktbl.de liegen, wurde aber nicht gefunden.). Wofür: Leistungen, Direktkosten, Arbeitserledigungskosten, direktkostenfreie Leistung und Annuität je ha für Nordmanntanne und Blaufichte (konventionell, ökologisch, Hanglage) als Grundlage der Simulationsoption Weihnachtsbaumkultur und der Schnittgrünerlöse; laufende Pflegekosten der Kulturjahre 2–10.
  Nachweis: teilweise bestätigt – Leseprobe des Verlags mit Titelei und Impressum (© KTBL 2019): https://www.ktbl.de/fileadmin/produkte/leseprobe/19525excerpt.pdf; Umfang und Preis laut TASPO 29.3.2019: https://www.ktbl.de/fileadmin/user_upload/Artikel/Datensammlung/TASPO_2019.pdf.
  Anmerkung: Leseprobe ausgewertet (Steckbrief ktbl-2019-weihnachtsbaumanbau-leseprobe). ISBN nicht ermittelt, der Katalog der Nationalbibliothek war nicht erreichbar. Produktnummer beim KTBL vermutlich 19525 (Dateiname der Leseprobe).
  Suche: `KTBL Datensammlung "Weihnachtsbaumanbau" Betriebswirtschaftliche und produktionstechnische Kalkulationen 2019` · Kennung: `belau-2019-ktbl-weihnachtsbaumanbau`
- **Dietz, Peter; Knigge, Wolfgang; Löffler, Hans (2011):** Walderschließung: Ein Lehrbuch für Studium und Praxis unter besonderer Berücksichtigung des Waldwegebaus. Remagen: Kessel.
  ISBN 978-3-941300-39-2 · DNB <https://d-nb.info/1009937146>
  Hindernis: Bezahlschranke (Lehrbuch im Handel; Bibliothek oder Kauf). Wofür: Standardwerk zu Bauweisen, Leistungs- und Kostengrößen des Waldwegebaus (Erdbau, Oberbau, Durchlässe, Brücken, Unterhaltung) und zur optimalen Wegedichte; Grundlage für Bauzeit- und Aufwandsgrößen je Laufmeter.
  Nachweis: verifiziert – DNB-Katalog, IDN 1009937146 (https://d-nb.info/1009937146).
  Anmerkung: Erstausgabe Parey, Hamburg/Berlin 1984 (DNB 840758936).
  Suche: `Dietz Knigge Löffler Walderschließung Kessel 2011 ISBN 978-3-941300-39-2` · Kennung: `dietz-2011-walderschliessung`
- **Dunger, Karsten; u. a. (2025):** Waldentwicklung und Holzaufkommen – Modellierungen für die Jahre 2023 bis 2062 (WEHAM-Basisszenario auf Grundlage der BWI 2022).
  Hindernis: frei, von Hand abrufbar (Thünen-Server leitet automatische Abrufe auf eine Zugangsprüfung (/challenge) um; im Browser vermutlich frei). Wofür: Fichtenvorrat je Jahrzehnt bis 2062 und nachhaltiges Rohholzpotenzial je ha, um die Videoangabe „500 Mio. m³ Fichte bis 2050“ (FC-AA05) und den Hiebsatz im Spiel zu prüfen.
  Nachweis: teilweise bestätigt – Pressemitteilung https://www.thuenen.de/media/ti/Newsroom/Presse/Pressemitteilungen/2025/20250701_WEHAM/20250702_PM_WEHAM.pdf (nicht abrufbar); Fachpresse top agrar 03.07.2025.
  Anmerkung: Autorenschaft und genauer Titel nicht am Original geprüft.
  Suche: `Thünen WEHAM 2022 Basisszenario "2023 bis 2062" Waldentwicklung Holzaufkommen` · Kennung: `dunger-2025-weham-2023-2062`
- **Elsasser, Peter; Weller, Priska (2013):** Aktuelle und potentielle Erholungsleistung der Wälder in Deutschland: monetärer Nutzen der Erholung im Wald aus Sicht der Bevölkerung. *Allgemeine Forst- und Jagdzeitung* 184(3-4): 84–96.
  Hindernis: Bezahlschranke (Verlagszeitschrift (Sauerländer), kein freier Volltext gefunden). Wofür: Primärquelle der bundesweit repräsentativen Befragung 2011: Anteil Waldbesucher (rund drei Viertel), Besuchshäufigkeit (knapp einmal pro Monat), Entfernung zum Wald; bisher nur sekundär über Thünen Working Paper 152 belegt. Zugleich Ausgangsbefragung der Zahlungsbereitschaft (2,4 Mrd. €/a; 2023 3,9 Mrd. €/a).
  Nachweis: teilweise bestätigt – Literaturverzeichnis von Thünen Working Paper 152 (doi 10.3220/WP1598533026000) und Publikationsliste Elsasser am Thünen-Institut https://thuenen.de/de/fachinstitute/waldwirtschaft/personal/wissenschaftliches-personal/dir-und-prof-dr-peter-elsasser/referierte-artikel-von-dr-peter-elsasser-am-thuenen-institut; Crossref ohne Treffer; Literaturverzeichnis kempe-2026-thuenen-wp300-waldleistungen (184(3-4):84–96); elsasser-2021-forest-ecosystem-services-germany nennt S. 83–95.
  Anmerkung: Seitenangaben der Thünen-Zitate weichen um eine Seite ab (84–96 bzw. 83–95). Vorname der Zweitautorin nicht an bibliografischer Quelle geprüft.
  Suche: `"Aktuelle und potentielle Erholungsleistung der Wälder in Deutschland" Elsasser Weller 2013` · Kennung: `elsasser-weller-2013-erholungsleistung`
- **Evangelische Stiftung Pflege Schönau (2026):** Jahresbericht 2025.
  freie Fassung <https://stiftungschoenau.de/app/uploads/2026/09/Stiftung-Schoenau_Jahresbericht-2025_26-08_rz_Web_Boegen.pdf>
  Hindernis: frei, von Hand abrufbar (Frei auf der Seite der Stiftung; dort auch die Berichte ab 2011 (https://stiftungschoenau.de/service/service-jahresberichte/).). Wofür: Aktuelle Zahlen zu Personal, Holzerlös und Schäden im kirchlichen Stiftungswald; bisher nur Stand 2014.
  Nachweis: verifiziert – Titelseite und Inhaltsverzeichnis des PDF.
  Anmerkung: Erscheinungsjahr nach Dateipfad (September 2026).
  Suche: `Stiftung Schönau Jahresbericht 2025 Forst` · Kennung: `pflege-schoenau-geschaeftsbericht-aktuell`
- **Gutachterausschuss im Landkreis Traunstein (2025):** Immobilienmarktbericht Wald 2025 (mit Auswertung Flächengröße und Kaufpreis 2019–2025).
  Hindernis: Zugang ungeklärt (Bisherige Download-Adressen auf traunstein.com liefern HTTP 404 (Dokument entfernt oder verschoben). Auch die in Suchmaschinen gelisteten Adressen lieferten am 25.12.2026 HTTP 404; Anfrage beim Gutachterausschuss. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Einziger gefundener amtlicher Bericht mit Preis je m² nach Flächengröße; prüft, ob Kleinflächen teurer sind (FC-Q06, FC-AA10).
  Nachweis: teilweise bestätigt – https://www.traunstein.com/sites/default/files/marktbericht_wald.pdf (HTTP 404 am 21.12.2026).
  Anmerkung: Oberbayerische Verhältnisse; für Thüringen nur als Methodenvorbild.
  Suche: `Traunstein Gutachterausschuss "Marktbericht Wald" 2025` · Kennung: `gutachterausschuss-traunstein-2025-marktbericht-wald`
- **HessenForst (2026):** Vergabeunterlagen zur Rahmenvereinbarung mechanisierte Holzernte (TED 364152-2026).
  Fundort <https://ted.europa.eu/de/notice/-/detail/364152-2026>
  Hindernis: frei, von Hand abrufbar (Bekanntmachung frei bei TED; Unterlagen auf der verlinkten Vergabeplattform, nicht abgerufen.). Wofür: Preisblatt nach Durchmesserstufen für die Harvesterkosten im schwachen Holz.
  Nachweis: teilweise bestätigt – Bekanntmachung gelesen.
  Suche: `364152-2026 Holzernte HessenForst Preisblatt` · Kennung: `hessenforst-2026-vergabeunterlagen-364152`
- **Lüthy, C. (1997):** Holzrücken mit Forwarder. *Wald und Holz*, Heft 4: 33–35.
  Hindernis: nur gedruckt (Schweizer Fachzeitschrift (Waldwirtschaft Schweiz), nicht online; Bibliothek). Wofür: Originalquelle der Korrekturfaktoren der Forwarderleistung nach mittlerer Rückeentfernung (100–1000 m), die über cremer-2008-infor-107-industrieholzbereitstellung (Tab. 39) nur aus zweiter Hand vorliegen; Grundlage des Zuschlags Rückeentfernung (sa-erntekosten-zuschlaege).
  Nachweis: teilweise bestätigt – Literaturverzeichnis Cremer 2008, INFOR-Projekt 107 https://www.papierindustrie.de/fileadmin/0002-PAPIERINDUSTRIE/07_Dateien/2_Extranet/06_INFOR/INFOR_107_Lang.pdf.
  Anmerkung: Dort zitiert als „LÜTHY, C. (1997b): Holzrücken mit Forwarder. Wald und Holz, Nr. 4, S. 33–35“. Begleitend genannt: Lüthy, Näf, Thees, Lemm (1997): Kalkulationsgrundlage für das Holzrücken mit Forwarder (WSL, interner Bericht).
  Suche: `"Holzrücken mit Forwarder" Lüthy "Wald und Holz" 1997` · Kennung: `luethy-1997-holzruecken-forwarder`
- **Reinhardt, Michael; Czychowski, Manfred (2023):** Wasserhaushaltsgesetz unter Berücksichtigung der Landeswassergesetze: Kommentar. München: C.H. Beck.
  ISBN 978-3-406-80457-1 · DNB <https://d-nb.info/1286612829>
  Hindernis: Bezahlschranke. Wofür: Auslegung von Gewässerausbau (§ 67), Benutzung durch Grundwasserstau (§ 9 Abs. 2 Nr. 1), § 37 WHG und Ausnahmen kleiner Gräben (§ 2 Abs. 2) – die offenen Streitpunkte beim Grabenverschluss.
  Nachweis: verifiziert – DNB https://d-nb.info/1286612829.
  Anmerkung: Neueste bei der DNB gefundene Ausgabe (XXXI, 1582 S.); begründet von Paul Gieseke und Werner Wiedemann.
  Suche: `Czychowski Reinhardt Wasserhaushaltsgesetz Kommentar C.H.Beck neueste Auflage` · Kennung: `czychowski-reinhardt-whg-kommentar`
- **Sauter, Philipp A.; Möllmann, Torsten B.; Anastassiadis, Friederike; Mußhoff, Oliver; Möhring, Bernhard (2016):** To insure or not to insure? Analysis of foresters' willingness-to-pay for fire and storm insurance. *Forest Policy and Economics* 73: 78–89.
  DOI [10.1016/j.forpol.2016.08.005](<https://doi.org/10.1016/j.forpol.2016.08.005>) · ISSN 1389-9341 · Fundort <https://www.sciencedirect.com/science/article/pii/S1389934116302532>
  Hindernis: Bezahlschranke (Elsevier-Abonnement; keine freie Fassung bei IDEAS/RePEc verzeichnet). Wofür: Einzige deutsche Studie zur Zahlungsbereitschaft von Forstbetrieben (137 Befragte) für Brand- und Sturmversicherung; Wirkung von Prämienzuschüssen und Katastrophenhilfen auf die Abschlussbereitschaft; möglicherweise Angaben zur Versicherungsdichte in Deutschland (alltag/versicherungen.md).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.forpol.2016.08.005; IDEAS https://ideas.repec.org/a/eee/forpol/v73y2016icp78-89.html.
  Anmerkung: Zusammenfassung gelesen: geringe Zahlungsbereitschaft, Brand höher als Sturm, bedingungslose Hilfen senken, Prämienzuschüsse erhöhen die Bereitschaft.
  Suche: `"To insure or not to insure" Sauter Möhring 2016 Forest Policy and Economics` · Kennung: `sauter-2016-insure-or-not`
- **Schütte, Johan (2023):** Typology of German sheep farms – Differences in structure, characteristics, challenges and the provision of goods and services. *Small Ruminant Research* 226: 107022.
  DOI [10.1016/j.smallrumres.2023.107022](<https://doi.org/10.1016/j.smallrumres.2023.107022>) · ISSN 0921-4488 · freie Fassung <https://www.sciencedirect.com/science/article/pii/S0921448823001189/pdf>
  Hindernis: frei, von Hand abrufbar (Offen zugänglich (CC BY-NC-ND), Verlagsseite weist automatischen Abruf mit HTTP 403 ab; Repositorium OpenAgrar beim Abruf nicht erreichbar). Wofür: Bundesweite Typologie der Schafbetriebe (359 Betriebe, Clusteranalyse): Anteile Hüte-/Koppelhaltung, Landschaftspflege als Leistung, wirtschaftliche Lage – Grundlage für die Weideverfahren Hüteschaf und Koppelschaf.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.smallrumres.2023.107022.
  Anmerkung: Wegen ND-Lizenz nur zusammenfassen, keine Tabellen übernehmen.
  Suche: `"Typology of German sheep farms" Schütte Small Ruminant Research 2023` · Kennung: `schuette-2023-typologie-schafbetriebe`
- **Stadt Schwäbisch Hall (2025):** Forstbetrieb Stiftung Hospital – 10-Jahres-Planung, Forsteinrichtungserneuerung 2025–2034.
  freie Fassung <https://ratsinfo.schwaebischhall.de/img_auth.php/5/5e/56-25_A1-Forstbetrieb-Stiftung-Hospital_10-Jahres-Planung_Forsteinrichtungserneuerung-2025-2034.pdf>
  Hindernis: frei, von Hand abrufbar (Server antwortete am 23.12.2026 nicht rechtzeitig). Wofür: Fläche, Hiebssatz und Planung eines kommunalen Stiftungswaldes.
  Nachweis: teilweise bestätigt – Suchtreffer mit Titel und Adresse; Dokument nicht gelesen.
  Anmerkung: Titel aus dem Dateinamen; Herausgeber angenommen.
  Suche: `"Stiftung Hospital" Schwäbisch Hall Forsteinrichtungserneuerung 2025-2034` · Kennung: `hospital-schwaebisch-hall-2025-forsteinrichtung`
- **Säglitz (1991):** Perspektiven für die künftige Entwicklung der Forstwirtschaft in den neuen Bundesländern. Holz-Zentralblatt Nr. 92/1991, S. 1446.
  Hindernis: nur gedruckt. Wofür: Ende der staatlichen Bewirtschaftung zum Jahresende 1990 und Rückgabe an die Eigentümer.
  Nachweis: teilweise bestätigt – Literaturangabe bei Schurr 2006 (Dissertation Freiburg), Kapitel DDR.
  Suche: `Literaturverzeichnis der Dissertation Schurr 2006 unter Säglitz 1991` · Kennung: `saeglitz-1991-privatwald-neue-laender`
- **Tierärztliche Vereinigung für Tierschutz e. V. (TVT), Arbeitskreis Nutztiere (2006):** Merkblatt Nr. 85 – Ganzjährige Freilandhaltung von Rindern.
  Hindernis: Zugang ungeklärt (Frei lesbare Fassung nicht gefunden; TVT-Merkblätter werden teils nur gegen Entgelt abgegeben. In der Merkblattliste der TVT am 25.12.2026 nicht mehr aufgeführt; dort stehen die Tierwohl-Leitlinien Ganzjahresbeweidung (2025). Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.). Wofür: Von Veterinärbehörden zitierter Maßstab für Witterungsschutz, Liegeflächen, Kontrolle und Winterfütterung bei Ganzjahresweide (Spielregeln Halterpflichten).
  Nachweis: teilweise bestätigt – Literaturverzeichnis in tvt-naturstiftung-david-2025-leitlinien-ganzjahresweide (Kap. 7) und lbt-bw-2025-witterungsschutz-weidetiere (S. 3).
  Suche: `TVT Merkblatt Nr. 85 "Ganzjährige Freilandhaltung von Rindern" Belm 2006, 21 S.` · Kennung: `tvt-2006-merkblatt-85-freilandhaltung-rinder`
- **Weidermann, Klaus (1990):** Zur Frage des Waldeigentums auch in Thüringen. *Allgemeine Forstzeitschrift*, Heft 33-34: 864.
  Hindernis: nur gedruckt. Wofür: Lage des Privatwalds in Thüringen im Jahr der Rückgabe.
  Nachweis: teilweise bestätigt – Literaturangabe bei Schurr 2006 (Dissertation Freiburg), Kapitel DDR; am Werk selbst nicht geprüft.
  Suche: `AFZ 1990, Heft 33-34` · Kennung: `weidermann-1990-waldeigentum-thueringen`
- **Witticke; Heinze (2009):** Forstausbildung in Thüringen. Schwarzburg 1946–2008. Bürgel: EchinoMedia.
  ISBN 978-3-937107-18-9
  Hindernis: nur gedruckt (Kein freier Volltext gefunden; Bibliothek oder Antiquariat). Wofür: Jahrgangsstärken, Studienablauf, Zugang und Verbleib der Absolventen von Ingenieurschule und Fachhochschule Schwarzburg.
  Nachweis: teilweise bestätigt – Literaturangabe bei Wikipedia, Artikel „Fachhochschule für Forstwirtschaft“ https://de.wikipedia.org/wiki/Fachhochschule_für_Forstwirtschaft.
  Anmerkung: Vornamen der Autoren nicht geprüft.
  Suche: `Witticke Heinze "Forstausbildung in Thüringen" Schwarzburg EchinoMedia 9783937107189` · Kennung: `witticke-heinze-2009-forstausbildung-schwarzburg`

### Amtliche Dokumente, Daten und Landesrecht

- **Archivbestand, Archiv nicht ermittelt (Hrsg.) (o. J.):** Waldbewirtschaftung im Genossenschafts- und Privatwald (Archivakte).
  Hindernis: nur gedruckt (Nur Erschließungsangabe in der Deutschen Digitalen Bibliothek; Einsicht im Archiv nötig). Wofür: Primärbeleg, auf welcher Rechtsgrundlage die Staatlichen Forstbetriebe Bauernwald bewirtschafteten.
  Nachweis: unbestätigt – Suchtreffer der Deutschen Digitalen Bibliothek; Datensatz selbst nicht gelesen.
  Anmerkung: Archiv, Signatur und Laufzeit sind zu ermitteln. Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.
  Suche: `"Waldbewirtschaftung im Genossenschafts- und Privatwald" Deutsche Digitale Bibliothek` · Kennung: `ddr-akte-waldbewirtschaftung-genossenschaftswald`
- **Baier, U.; Stürtz, M. (2000):** Der Forstschutzmeldedienst in Thüringen. *Mitteilungen der Landesanstalt für Wald und Forstwirtschaft*, Heft 17: 7-26.
  Hindernis: nur gedruckt (keine Netzfassung gefunden, nicht gezielt in Bibliothekskatalogen gesucht). Wofür: Befallszahlen und Meldeverfahren vor 2000 als Tabelle statt Grafik; Käferjahr oder Kalenderjahr.
  Nachweis: teilweise bestätigt – Literaturverzeichnis in Baier, Majunke & Otto 2006, https://www.waldwissen.net/assets/waldwirtschaft/schaden/sbs_fsmw/download/sbs_fsmw_originalartikel.pdf.
  Suche: `Baier Stürtz "Der Forstschutzmeldedienst in Thüringen" Mitteilungen Landesanstalt Gotha Heft 17 2000` · Kennung: `baier-2000-forstschutzmeldedienst-thueringen`
- **Freistaat Thüringen (o. J.):** Thüringer Wassergesetz (ThürWG) – amtliche Gesamtausgabe, aktuelle Fassung 2026. Landesrechtsportal Thüringen (landesrecht.thueringen.de).
  Hindernis: frei, von Hand abrufbar. Wofür: Bestätigung der aus Gesamtausgabe 2021 und Änderungsgesetzen 2024/2026 rekonstruierten Fassung, insbesondere §§ 1, 28, 61, 67.
  Nachweis: teilweise bestätigt – Portal im Bestand für das ThürWaldG genutzt (Steckbrief thuerwaldg-2026-amtlich); für diese Recherche gesperrt.
  Anmerkung: Zugangssperre, nicht umgangen; von Hand abrufbar.
  Suche: `landesrecht.thueringen.de Thüringer Wassergesetz Gesamtausgabe` · Kennung: `thueringen-landesrecht-thuerwg-gesamtausgabe-2026`
- **Freistaat Thüringen (1995):** Thüringer Ausbildungs- und Prüfungsordnung für die Laufbahn des gehobenen Forstdienstes (ThürAPOgFD) vom 13. Januar 1995.
  Hindernis: frei, von Hand abrufbar (GVBl. 1995 S. 75; über die freie Suche nicht als Datei gefunden, Parlamentsdokumentation von Hand durchsuchen). Wofür: Dauer, Zugang, Wehrdienst- und Übernahmeregeln der Forstinspektoranwärter um 1999 im Thüringer Wortlaut.
  Nachweis: teilweise bestätigt – Zitiert in § 15 der Sächsischen APrOgFD https://www.revosax.sachsen.de/vorschrift_gesamt/3646/31664.pdf.
  Suche: `GVBl. Thüringen 1995 S. 75 ThürAPOgFD gehobener Forstdienst` · Kennung: `thueringen-1995-thuerapogfd`
- **John, Jürgen (2023):** Die „Ära Paul“ in Thüringen 1945 bis 1947, Teilband 2. Böhlau, Wien und Köln.
  Hindernis: nur gedruckt. Wofür: Waldfläche der Bodenreform nur für Thüringen: Abschnitt „Aufteilung des Bodenreformwaldes“ (S. 910) und Tabelle „Bodenreform im Land Thüringen“ (S. 1595).
  Nachweis: verifiziert – Deutsche Nationalbibliothek, https://d-nb.info/1306953596 und Inhaltsverzeichnis https://d-nb.info/1306953596/04.
  Suche: `Deutsche Nationalbibliothek, Datensatz 1306953596` · Kennung: `john-2023-aera-paul-thueringen-tb2`
- **Land Thüringen (o. J.):** Bodenreformstatistik Thüringen mit Waldflächen (Bodenfonds und Verteilung 1945–1950).
  Hindernis: nicht veröffentlicht. Wofür: Waldfläche der Bodenreform nur für Thüringen.
  Nachweis: unbestätigt.
  Anmerkung: Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.
  Suche: `Hauptstaatsarchiv Weimar, Bestände Land Thüringen, Ministerium für Land- und Forstwirtschaft / Landesbodenkommission` · Kennung: `thueringen-bodenreform-waldstatistik`
- **Lauser, Peter; Howein, Heike; Rothgänger, Anke; Hengel, Ulrich van; Westhus, Werner (2015):** Gesetzlich geschützte Biotope in Thüringen. Thüringer Landesanstalt für Umwelt und Geologie (TLUG). Jena: Thüringer Landesanstalt für Umwelt und Geologie. (Naturschutzreport, Heft 28).
  DNB <https://d-nb.info/1100381147>
  Hindernis: nur gedruckt (Keine freie elektronische Fassung gefunden (Websuche 21.12.2026); die TLUG/TLUBN-Publikationsseiten zeigen automatisierten Abrufen eine Bot-Prüfung (nicht umgangen). Ob das Heft je als PDF erschien, ist unklar.). Wofür: Flächen und Zahl der geschützten Biotope Thüringens je Biotoptyp (Quellbereiche, naturnahe Fließ- und Stillgewässer, Altwasser, Röhrichte, Großseggenriede, Nasswiesen, Moore, Sümpfe) aus der Offenland-Biotopkartierung 1996–2013, als Startwerte für die Flächenanteile der Gewässer- und Feuchtflächenarten im Spiel; Beschreibung und Erfassungsschwellen der Thüringer Biotoptypen.
  Nachweis: verifiziert – DNB-Katalog (SRU-Abfrage, IDN 1100381147), https://d-nb.info/1100381147; Hinweis auf Heft 28 im TLUG-Faltblatt Offenland-Biotopkartierung (2017): https://umwelt.jena.de/system/files/2019-01/faltblatt_obk.pdf.
  Anmerkung: Der Vorname des Erstautors steht im DNB-Datensatz uneinheitlich (Titelangabe Peter, Personenfeld Rolf); hier nach der Titelangabe.
  Suche: `Lauser Howein Rothgänger van Hengel Westhus 2015 Gesetzlich geschützte Biotope in Thüringen Naturschutzreport 28` · Kennung: `lauser-2015-gesetzlich-geschuetzte-biotope-thueringen`
- **Ministerium für Ernährung, Land- und Forstwirtschaft der DDR (1990):** Grundsätze für die Beendigung der Vertragsverhältnisse zwischen StFB und LPGen (bestätigt am 12.9.1990), abgedruckt in der Niederschrift der Konsultation vom 20.9.1990; dazu Runderlass Az. 611-0074 vom 5.11.1990.
  Hindernis: Zugang ungeklärt (Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.). Wofür: Rechtsgrundlage der Rückgabe des Kleinprivatwalds.
  Nachweis: unbestätigt.
  Suche: `Gesetzblatt der DDR 1990 und Verfügungen des Ministeriums; Bundesarchiv, Bestand DK 1` · Kennung: `ddr-1990-anordnung-ende-stfb-privatwald`
- **ThüringenForst AöR (o. J.):** Grundsätze der Walderschließung (Merkblatt) mit Steckbrief LKW-Weg.
  Hindernis: nicht veröffentlicht (Nicht frei auffindbar; bei ThüringenForst-Zentrale oder Forstlichem Forschungs- und Kompetenzzentrum Gotha anfragen). Wofür: Thüringer Ausbaustandards für LKW-Wege, Maschinenwege, Wendeanlagen und Holzlagerplätze; Maßstab für Förderfähigkeit und Spielwerte in Thüringen.
  Nachweis: teilweise bestätigt – Landesforsten Rheinland-Pfalz, Handbuch Walderschließung 1.2 (2022), Tab. 1 „Quelle THÜRINGENFORST“ (https://lms.wald.rlp.de/pluginfile.php/9097/mod_resource/content/1/20220826_Handbuch_Walderschlie%C3%9Fung_1.2_freigegeben.pdf).
  Anmerkung: Titel als Arbeitstitel aus der Wissensbasis (wegebau-und-wegeunterhaltung); Jahr und genaue Bezeichnung unbekannt.
  Suche: `ThüringenForst "Grundsätze der Walderschließung" Steckbrief LKW-Weg` · Kennung: `thueringenforst-walderschliessung-grundsaetze`
- **ThüringenForst AöR, Forstliches Forschungs- und Kompetenzzentrum Gotha (FFK) (o. J.):** Anleitung zur forstlichen Standortskartierung in Thüringen (Kartieranleitung mit Legendenheften zur Standortskarte).
  Hindernis: nicht veröffentlicht (interne Arbeitsunterlage; Legende fehlt dem Open-Data-Download). Wofür: Bedeutung der Kürzel der offenen Thüringer Standortskarte (STD_EINH, BOD_FORM, W_STUFE, MESOKLIMA), Nährkraft- und Feuchtestufen.
  Nachweis: teilweise bestätigt – Open-Data-Standortskarte mit codierten Feldern ohne Legende: WMS „FORST“ https://www.geoproxy.geoportal-th.de/geoproxy/services/forst/FORST?REQUEST=GetCapabilities&service=WMS&version=1.3.0.
  Anmerkung: Genaue Bezeichnung und Fassung der Thüringer Anleitung nicht ermittelt; Titel ist Arbeitstitel. Thüringen kartiert nach dem ostdeutschen Verfahren für Mittelgebirge/Hügelland.
  Suche: `Anleitung forstliche Standortskartierung Thüringen Legende Standortskarte Nährkraftstufe ThüringenForst FFK Gotha` · Kennung: `thueringenforst-laufend-kartieranleitung-standort`
- **ThüringenForst – Anstalt öffentlichen Rechts (o. J.):** Dienstordnung Jagd (DO Jagd) der Landesforstanstalt, geltende Fassung, insbesondere Anlage 5 (Entgelte für Jagderlaubnisse, Pirschbezirke und Abschussentgelte).
  Hindernis: nicht veröffentlicht (Frei liegt nur die Fassung vom 26.03.2013 als Anlage zu Drs. 6/4860; die Internetseite der Landesforstanstalt nennt 2026 keine Preise und verweist auf die Forstämter.). Wofür: Heutige Entgelte für Pirschbezirke, Jagderlaubnisse, Bewegungsjagd-Standgeld und Trophäenträger im Thüringer Staatswald sowie Vergaberegeln (Jungjägerpaket, Waldläufer); Preisanker für Begehungsscheine im Spiel.
  Nachweis: teilweise bestätigt – Fassung 2013 in Thüringer Landtag Drs. 6/4860, Anlage https://parldok.thueringer-landtag.de/ParlDok/dokument/65136/situation-der-jagd-und-waldbewirtschaftung-in-s; Angebotsformen 2026 https://www.thueringenforst.de/angebote-produkte/jagdmoeglichkeiten.
  Anmerkung: Ergänzt den vorhandenen Wunsch thueringenforst-2013-do-jagd-anlage-8a-jagdhundeaufwand (andere Anlage). Erhältlich vermutlich über ThürIFG-Antrag.
  Suche: `ThüringenForst "Dienstordnung Jagd" Entgelte Pirschbezirk Jagderlaubnis Abschussentgelt` · Kennung: `thueringenforst-do-jagd-aktuell-entgelte`
- **ThüringenForst – Anstalt öffentlichen Rechts (o. J.):** Interne Vorgaben zu Holzernte, Befahrung und Bodenschutz im Staatswald (Dienstordnung, Merkblatt oder Qualitätsanforderungen an Unternehmer; Titel nicht ermittelt).
  Hindernis: nicht veröffentlicht (Weder auf thueringenforst.de noch in Archivfassungen gefunden; Vergabeunterlagen nur über die Zentrale Vergabestelle). Wofür: Thüringer Vorgaben zu Gassenbreite, Spurtiefe, Abbruch, Bändern und Befahrbarkeit nach Standort; die DO Waldbau regelt nur das Arbeitsfeld von 20 m (Eintrag verfahren/feinerschliessung-richtlinien-laendervergleich).
  Nachweis: unbestätigt.
  Anmerkung: Existenz nicht belegt; Vergleichsstücke: Sachsenforst QA_HE&RUE 2.0 (2018), Wald und Holz NRW Bodenschutzrichtlinie (2013). Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.
  Suche: `ThüringenForst Bodenschutz Holzernte Rückegasse Spurtiefe Dienstordnung Qualitätsanforderungen Unternehmer` · Kennung: `thueringenforst-vorgaben-holzernte-bodenschutz`
- **ThüringenForst – Anstalt öffentlichen Rechts (2013):** Dienstordnung Jagd (DO Jagd), Anlage 8a: Abgeltung des Jagdaufwandes und des Jagdhundeaufwandes (mit Anlage 8b: Antrag auf Abgeltung des jährlichen Jagdhundeaufwandes).
  Hindernis: nicht veröffentlicht (In der als Anlage zu Drs. 6/4860 veröffentlichten DO Jagd (Stand 26.03.2013) sind Anlage 7, 8a und 8b nur als „Interne Regelung der LFA“ ausgewiesen, ohne Text; eine aktuelle Fassung oder ein Merkblatt für externe Hundeführer wurde frei nicht gefunden.). Wofür: Originalbeleg der ThüringenForst-Hundeentschädigung (Tagessatz je Hund, Pauschalen bei Tod nach Alter, Tierarztkostenbeteiligung), die bisher nur aus der Presse (walch-2023-pirsch-hundeentschaedigung) bekannt ist; Kosten der Bewegungsjagd im Staatswald für die Simulation.
  Nachweis: teilweise bestätigt – Thüringer Landtag Drs. 6/4860, Anlage DO Jagd, Nr. 5.2.2 und S. 31 https://parldok.thueringer-landtag.de/ParlDok/dokument/65136/situation-der-jagd-und-waldbewirtschaftung-in-s.
  Anmerkung: Vermutlich nur über ThüringenForst (Zentrale Erfurt) oder Anfrage nach ThürIFG erhältlich. Ob die DO Jagd 2013 noch gilt, ist offen.
  Suche: `ThüringenForst "DO Jagd" Anlage 8a "Jagdhundeaufwand" Hundeführer Entschädigung Bewegungsjagd` · Kennung: `thueringenforst-2013-do-jagd-anlage-8a-jagdhundeaufwand`
- **Thüringer Kultusministerium (1997):** Verwaltungsvorschrift des Thüringer Kultusministeriums zum Schülerbetriebspraktikum vom 8. April 1997, geändert 14. Juli 1998.
  Hindernis: nur gedruckt (Verwaltungsvorschrift, vermutlich nur im Amtsblatt des Kultusministeriums 1997; Crossref und DNB ohne Treffer.). Wofür: Klassenstufen, Dauer und Aufsicht beim Schülerpraktikum im Forstbetrieb; Geltung heute.
  Nachweis: unbestätigt.
  Anmerkung: Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.
  Suche: `Gemeinsames Amtsblatt Nr. 5/1997 S. 250; Nachfrage beim Bildungsministerium` · Kennung: `th-1997-vwv-betriebspraktikum`
- **Thüringer Landesamt für Umwelt, Bergbau und Naturschutz (TLUBN) (2022):** Grundwasserneubildung in Thüringen nach Landnutzung und hydrogeologischem Teilraum (RUBINFLUX / J2000g / ArcEGMO), Karten und Tabellen.
  Hindernis: nicht veröffentlicht (Kein veröffentlichter Bericht mit Werten unter Wald je Teilraum gefunden; Anfrage beim Landesamt.). Wofür: Regionale Grundwasserneubildung unter Wald je Substrat (Buntsandstein, Muschelkalk, Grundgebirge) als Steuergröße der Simulation; derzeit nur Landesmittel 134 mm/a belegt.
  Nachweis: teilweise bestätigt – Folien Peters 2022 (Steckbrief peters-2022-tlubn-grundwasser-niedrigwasser): Modell mit 391 Teileinzugsgebieten, jährlich fortgeschrieben.
  Anmerkung: Ggf. über den Kartendienst des Landes (Geoportal) als Rasterdaten erhältlich; Lizenz prüfen.
  Suche: `TLUBN Grundwasserneubildung RUBINFLUX Thüringen Karte Landnutzung Wald 1991-2020` · Kennung: `tlubn-grundwasserneubildung-landnutzung-thueringen`
- **Thüringer Landesamt für Umwelt, Bergbau und Naturschutz (TLUBN), Geologischer Dienst (o. J.):** Lagerstättenwirtschaftliche Jahresanalyse (Gewinnungsstellen mineralischer Rohstoffe in Thüringen).
  Hindernis: frei, von Hand abrufbar (laut Landesregierung ab Ausgabe 2012 auf der TLUBN-Website als Download; tlubn.thueringen.de liefert beim automatischen Abruf eine Captcha-Seite (Link11), nicht umgangen). Wofür: Anzahl der genehmigten Gewinnungsstellen (Steinbrüche, Kies-, Sand-, Tongruben) nach Rohstoff, Fördermengen und ggf. Flächen in Thüringen; derzeit nur Kiesunternehmen (43) und ALKIS-Fläche (3843 ha) belegt.
  Nachweis: teilweise bestätigt – Erwähnt in Antwort der Landesregierung, Thüringer Landtag Drs. 8/112, Antwort zu Frage 2 https://parldok.thueringer-landtag.de/ParlDok/dokument/99693.
  Anmerkung: Genauer Titel einzelner Jahrgänge und Erscheinungsweise nicht geprüft.
  Suche: `TLUBN "Lagerstättenwirtschaftliche Jahresanalyse" Thüringen Gewinnungsstellen` · Kennung: `tlubn-laufend-lagerstaettenwirtschaftliche-jahresanalyse`
- **Thüringer Landesanstalt für Umwelt und Geologie (TLUG) (2007):** Fließgewässertypen (Typenkarte der Thüringer Fließgewässer). Jena.
  Hindernis: Zugang ungeklärt (früher auf den TLUG-Internetseiten; Nachfolger TLUBN hinter Bot-Prüfung; Kartendienst nicht geprüft. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Zuordnung der Thüringer Bäche zu LAWA-Typen (5, 5.1, 6, 7, 9, 9.1) und Längenanteile je Typ; ersetzt die eigene Ableitung aus der Geologie im Eintrag „Waldbäche und kleine Flüsse“.
  Nachweis: teilweise bestätigt – Zitiert als [10] im Arbeitspapier Hydromorphologie an Schwerpunktgewässern in Thüringen (https://aktion-fluss.de/wp-content/uploads/20201217_Arbeitspapier_Hydromorphologie_final_klein.pdf).
  Suche: `TLUG 2007 Fließgewässertypen Thüringen Typenkarte LAWA` · Kennung: `tlug-2007-fliessgewaessertypen-thueringen`
- **Thüringer Landesanstalt für Umwelt und Geologie (TLUG), Jena (2015):** Naturschutzreport Heft 28: Darstellung der gesetzlich geschützten Biotope in Thüringen (Ergebnisse der Offenland-Biotopkartierung; genauer Titel nicht ermittelt). (Naturschutzreport, Heft 28).
  ISSN 0863-2448
  Hindernis: frei, von Hand abrufbar (Publikationsseiten des TLUBN (Nachfolger der TLUG) zeigen automatisierten Abrufen eine Link11-Captcha-Prüfung; nicht umgangen. Ob das Heft frei als PDF vorliegt, ist ungeklärt.). Wofür: Amtliche Beschreibung, Flächen und Zustand der gesetzlich geschützten Offenlandbiotope Thüringens (Trockenrasen, Bergwiesen, Borstgrasrasen, Heiden, Felsen, Streuobst) als Ergänzung zur selbst ausgewerteten OBK-Geodatei; Kennarten und Verbreitung je Biotoptyp für die Steckbriefe in wissen/offenland/.
  Nachweis: teilweise bestätigt – TLUG-Faltblatt Offenland-Biotopkartierung (Stand Juni 2017), Hinweis auf Heft 28 (2015): https://umwelt.jena.de/system/files/2019-01/faltblatt_obk.pdf.
  Anmerkung: Titel, Autoren und Seitenzahl in DNB/ZDB nicht geprüft.
  Suche: `Naturschutzreport 28 2015 TLUG geschützte Biotope Thüringen Offenland-Biotopkartierung` · Kennung: `tlug-2015-naturschutzreport-28-geschuetzte-biotope`
- **Thüringer Landtag (2011):** Gesetzentwurf der Landesregierung: Thüringer Gesetz über die Reform der Forstverwaltung (Drucksache 5/2871).
  Hindernis: frei, von Hand abrufbar (Direktadresse führt auf einen Dienst mit Zugangsprüfung). Wofür: Begründung zu Personal, Beamtenanteil, Revierzahl und Abbauzielen der Anstaltsgründung.
  Nachweis: teilweise bestätigt – Gesetzentwurf genannt im Protokoll der 68. Plenarsitzung vom 14.10.2011, https://parldok.thueringer-landtag.de/ParlDok/dokument/42884/68_plenarsitzung.pdf (nur im Suchauszug gesehen).
  Suche: `Thüringer Landtag Drucksache 5/2871 Reform der Forstverwaltung ThüringenForst` · Kennung: `tlt-2011-drs-5-2871-forstreform`
- **Thüringer Landtag (2025):** Antwort der Landesregierung auf die Kleine Anfrage 8/1575 (Förderrichtlinie 2025 und Holzvermarktung durch ThüringenForst).
  Fundort <https://parldok.thueringer-landtag.de/>
  Hindernis: frei, von Hand abrufbar (Drucksachennummer der Antwort nicht gefunden (23.12.2026); über die Suche im Dokumentenportal). Wofür: Amtlicher Beleg für Zeitpunkt, Zahl und Größe der beendeten Verträge über 100 ha.
  Nachweis: teilweise bestätigt – Anfrage im Dokumentenportal, Dokument 104258.
  Suche: `Kleine Anfrage 8/1575` · Kennung: `tlt-2025-antwort-ka-8-1575`
- **Thüringer Ministerium für Infrastruktur und Landwirtschaft (o. J.):** Richtlinie zur Förderung von Agrarumwelt- und Klimamaßnahmen, Maßnahmen des ökologischen Landbaus sowie Tierschutzmaßnahmen (KULAP 2022) samt Maßnahmenübersicht und Fördersätzen.
  Hindernis: frei, von Hand abrufbar (Landesseiten (wirtschaft.thueringen.de, infrastruktur-landwirtschaft.thueringen.de) zeigen automatisierten Abrufen eine Link11-Bot-Prüfung; die Förderdatenbank des Bundes einen Bot-Manager; beides nicht umgangen. Genauer amtlicher Titel und Datum nicht ermittelt.). Wofür: Fördersätze je ha und Jahr für Feuchtwiesenmahd, Biotopgrünland, Hutung und Ganzjahresweide in Thüringen – Einnahmeseite der Grünlandpflege im Spiel (Eintrag feuchtwiesen-und-hochstaudenfluren).
  Nachweis: teilweise bestätigt – Thüringer Landtag, Drucksache 7/7997 (2023), S. 2 nennt KULAP 2022 und die Maßnahme Ganzjahresweide (Steckbrief tlt-2023-drs-7-7997-kulap-ganzjahresweide).
  Anmerkung: Titel sinngemäß; vor Beschaffung den amtlichen Titel prüfen.
  Suche: `KULAP 2022 Thüringen Richtlinie Anlage Fördersätze Biotopgrünland Ganzjahresweide` · Kennung: `th-kulap-2022-richtlinie-anlagen`
- **Thüringer Ministerium für Infrastruktur und Landwirtschaft (o. J.):** Thüringer Verwaltungskostenordnung für den Geschäftsbereich des Ministeriums für Infrastruktur und Landwirtschaft – Gebührenverzeichnis, Abschnitt Jagdwesen (Jagdschein, Jägerprüfung, Falknerprüfung).
  Hindernis: frei, von Hand abrufbar (Amtliches Landesrecht-Portal für automatischen Abruf gesperrt; im Gesetzblatt-Archiv der Landtagsdokumentation die einschlägige Änderungsverordnung nicht gefunden.). Wofür: Prüfungsgebühr der Jägerprüfung in Thüringen (bisher nicht belegt) und Aufteilung der Jagdscheingebühr in Verwaltungsgebühr und Jagdabgabe; Kostenposten „Jäger ausbilden“ im Spiel.
  Nachweis: teilweise bestätigt – Als Rechtsgrundlage genannt in der Thüringer Leistungsbeschreibung „Jagdschein Erteilung für Ausländer beantragen“ https://verwaltung.bund.de/leistungsverzeichnis/de/leistung/99067009001000/herausgeber/TH-212288437/region/160000000000.
  Anmerkung: Genaues Datum und GVBl-Fundstelle der geltenden Fassung nicht ermittelt; Name des Ministeriums hat seit 2024 gewechselt (Digitales und Infrastruktur).
  Suche: `"Thüringer Verwaltungskostenordnung" Infrastruktur Landwirtschaft Gebührenverzeichnis Jägerprüfung Jagdschein` · Kennung: `thueringen-vwkosto-mil-jagdwesen`
- **Thüringer Ministerium für Infrastruktur und Landwirtschaft (2022):** Richtlinie zur Förderung von umwelt- und klimagerechter Landwirtschaft, Erhaltung der Kulturlandschaft, Naturschutz und Landschaftspflege (Förderrichtlinie KULAP 2022) mit Anlagen (Maßnahmen, Prämien, Kombinationen, Maßnahmenwechsel).
  Hindernis: frei, von Hand abrufbar (Die Landesseite infrastruktur-landwirtschaft.thueringen.de zeigt automatisierten Abrufen eine Link11-Captcha-Prüfung; die Förderdatenbank des Bundes sperrt automatisierte Abrufe ebenfalls. Nicht umgangen.). Wofür: Prämien je ha und Jahr für Biotopgrünland (Mahd, Weide, Hüteschafhaltung, Ganzjahresbeweidung), Streuobstschnitt, Ackerrandstreifen und Blühstreifen am Original prüfen (bisher nur sekundär aus der DVS-Zusammenstellung 2023); Schnittzeitpunkte, Besatzgrenzen und Kombinationsregeln für die Pflegeaktionen der Offenland-Flächenarten im Spiel; spätere Änderungen 2024–2026.
  Nachweis: teilweise bestätigt – Landtagsdrucksachen 7/7997 (https://parldok.thueringer-landtag.de/ParlDok/dokument/92723) und 7/10508 (https://parldok.thueringer-landtag.de/ParlDok/dokument/99248) nennen die Richtlinie KULAP 2022 und ihre Anlage 4; DVS-Maßnahmensteckbriefe 2023, S. 28 (https://www.dvs-gap-netzwerk.de/fileadmin/Redaktion/Seiten/Foerderung/Agrar_Umwelt/Agrarumweltmassnahmen_GAP_2023_DVS.pdf).
  Anmerkung: Fundstelle im Thüringer Staatsanzeiger nicht ermittelt.
  Suche: `Förderrichtlinie KULAP 2022 Thüringen Anlage Maßnahmen Prämien Biotopgrünland Hüteschafhaltung` · Kennung: `tmil-2022-richtlinie-kulap-2022`
- **Thüringer Ministerium für Infrastruktur und Landwirtschaft (heute zuständiges Landwirtschaftsministerium) (o. J.):** Thüringer Verwaltungsvorschrift zur Gewährung der Ausgleichszulage in benachteiligten Gebieten (ThürVVAGZ).
  freie Fassung <https://wirtschaft.thueringen.de/fileadmin/Landwirtschaft/Agrarfoerderung/ThuerVVAGZ.pdf>
  Hindernis: frei, von Hand abrufbar (PDF auf wirtschaft.thueringen.de zeigt automatischen Abrufen eine Captcha-Prüfung). Wofür: Staffelung der Thüringer Ausgleichszulage je ha (nach Ertragsmesszahl, Futterflächenanteil, Degression) – bisher nur Durchschnitt 75,61 €/ha (2023) aus der GAK-Berichterstattung.
  Nachweis: teilweise bestätigt – Fundstelle und Titel aus Suchmaschinentreffer der Landesseite https://wirtschaft.thueringen.de/fileadmin/Landwirtschaft/Agrarfoerderung/ThuerVVAGZ.pdf (Inhalt wegen Captcha nicht geprüft).
  Anmerkung: Stand und Fassung unbekannt.
  Suche: `ThürVVAGZ Ausgleichszulage benachteiligte Gebiete Thüringen Verwaltungsvorschrift` · Kennung: `tmil-laufend-thuervvagz-ausgleichszulage`
- **Thüringer Ministerium für Infrastruktur und Landwirtschaft (TMIL) (2023):** Thüringer Richtlinie zur Förderung forstwirtschaftlicher Maßnahmen vom 1. April 2023, geändert am 1. August 2023 (mit Anlage 1 Fördersätze).
  Hindernis: nur gedruckt (Amtliche Fassung mit Anlage 1 im Thüringer Staatsanzeiger 2023, online nicht gefunden; die Förderdatenbank des Bundes zeigt den Text ohne Anlage 1.). Wofür: Prüfen, ob 2024 Pflanzgut für die Wiederbewaldung in Thüringen zu 100 % gefördert wurde (Aussage der Landesregierung 2024, FC-Q01); Vergleich der Fördersätze 2023 und 2025.
  Nachweis: teilweise bestätigt – Förderdatenbank des Bundes, https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Land/Thueringen/forstwirtschaftliche-massnahmen.html.
  Anmerkung: Datum und Änderungsdatum laut Förderdatenbank; Staatsanzeiger-Fundstelle nicht ermittelt. Vorgänger: tmil-2021-frl-forst; Nachfolger: tmuenf-2025-frl-forst.
  Suche: `"Thüringer Richtlinie zur Förderung forstwirtschaftlicher Maßnahmen" "1. April 2023" Anlage 1 Staatsanzeiger` · Kennung: `tmil-2023-frl-forst`
- **Thüringer Ministerium für Landwirtschaft, Naturschutz und Umwelt (TMLNU), Landesforstverwaltung (2004):** Grundsatzerlass GE 3/2004 „Waldbaugrundsätze für den Staatswald Thüringens einschließlich der Behandlungsrichtlinien der Hauptbaumarten“.
  Hindernis: nicht veröffentlicht (interner Erlass, nur auf Anfrage bei ThüringenForst oder dem Ministerium). Wofür: Zielstärken und Behandlung je Hauptbaumart im Thüringer Staatswald.
  Nachweis: teilweise bestätigt – Genannt im PEFC-Waldbericht Thüringen 2015 https://www.pefc.de/media/filer_public/a0/80/a0802368-433c-48e7-a8a3-4cab01d19653/rag_thueringen_pefc-waldbericht_2015.pdf und in der Dienstordnung Waldbau ThüringenForst (S. 5) http://web.archive.org/web/20191015093854/https://www.thueringenforst.de/fileadmin/user_upload/Download/WaldGesetz/DO-Waldbau-ThueringenForst.pdf.
  Anmerkung: Vollständiger Titel nach BfN-Skripten 396 (Mund u. a. 2015). Die Dienstordnung Waldbau 2015 entwickelt den Erlass fort, hebt ihn aber nicht ausdrücklich auf.
  Suche: `"GE 3/2004" Waldbaugrundsätze Staatswald Thüringen Behandlungsrichtlinien Hauptbaumarten` · Kennung: `tmlnu-2004-ge-3-2004-waldbaugrundsaetze`
- **Thüringer Ministerium für Umwelt, Energie und Naturschutz (o. J.):** Richtlinie für die Gewährung von Zuwendungen und Billigkeitsleistungen zur Vermeidung oder Minderung wirtschaftlicher Belastungen durch den Wolf/Luchs (Richtlinie Wolf/Luchs), Fassungen vor Mai 2022 und Fassung vom 23. Mai 2022.
  Hindernis: nur gedruckt (Frühere Fassungen im Thüringer Staatsanzeiger (nicht frei durchsuchbar); Ministeriums-PDF lieferte eine Webseite statt des Dokuments.). Wofür: Förderbedingungen für Herdenschutzhunde (Mindestherdengröße, Hundezahl) und Zäune in Thüringen.
  Nachweis: teilweise bestätigt – Thüringer Landtag Drs. 7/6942 (Datum 23. Mai 2022) und 7/8205 (vormalige Fassungen).
  Suche: `"Richtlinie Wolf/Luchs" Thüringer Staatsanzeiger 2018 2019 2022` · Kennung: `tmuen-richtlinie-wolf-luchs-fruehere-fassungen`
- **Thüringer Ministerium für Umwelt, Energie und Naturschutz (bzw. Nachfolgeressort) (o. J.):** Handlungskonzept Streuobst Thüringen (mit Flächen- und Zustandsbilanz der Streuobstbestände).
  Hindernis: frei, von Hand abrufbar (Die Landesseiten (umwelt.thueringen.de) zeigen automatisierten Abrufen eine Link11-Bot-Prüfung; nicht umgangen. Im Browser vermutlich frei.). Wofür: Amtliche Streuobstfläche und Baumzahl Thüringens, Altersstruktur, Pflegezustand und Förderkulisse für die Streuobst-Zustände der Simulation; bisher nur aus eigener OBK-Auswertung (10.624 ha) und Sekundärangaben (rund 10.000 ha).
  Nachweis: teilweise bestätigt – Mehrfach in Presse- und Vereinsmitteilungen erwähnt; Jahr der aktuellen Fassung nicht ermittelt.
  Anmerkung: Fassungsjahr offen (vermutlich 2020 mit Fortschreibung).
  Suche: `Handlungskonzept Streuobst Thüringen Streuobstwiesen Bilanz Umweltministerium` · Kennung: `tmuen-laufend-handlungskonzept-streuobst-thueringen`
- **Thüringer Ministerium für Umwelt, Energie und Naturschutz (TMUEN) mit Thüringer Landesamt für Umwelt, Bergbau und Naturschutz (TLUBN) (2023):** Zweiter Monitoringbericht zu den Folgen des Klimawandels in Thüringen (Monitoringbericht 2023 Klimawandelfolgen).
  ISSN 2941-4024 · freie Fassung <https://umwelt.thueringen.de/fileadmin/001_TMUEN/Unsere_Themen/Klima/Klimaanpassung/Monitoringbericht_2023_Klimawandelfolgen.pdf>
  Hindernis: frei, von Hand abrufbar (Landesportal umwelt.thueringen.de mit Captcha (Link11); nicht umgangen; im DNB-Katalog die Reihe (ISSN 2941-4024, ab 2022) nachgewiesen). Wofür: Thüringer Indikatoren für Wald und Klima: beobachtete Tage hoher Waldbrandgefahr (I-FW-6), Bodenwasservorrat unter Wald (I-BO-1+2), Waldklima/Wasserbilanz, Buchdruckerentwicklung – bisher nur über sächsische Nachbarindikatoren abgedeckt.
  Nachweis: teilweise bestätigt – Verweis und Link im sächsischen Indikator I-Bo-2 Bodenwasser (LfULG 2025) https://klima.sachsen.de/download/I-Bo-2_Bodenwasser_2025.pdf.
  Anmerkung: Titelangabe im sächsischen Dokument: „Zweiter Monitoringbericht Thüringen LUBN“; genaue Herausgeberschaft und Erscheinungsjahr am Original prüfen.
  Suche: `"Monitoringbericht 2023 Klimawandelfolgen" Thüringen TMUEN` · Kennung: `tmuen-2023-monitoringbericht-klimawandelfolgen`
- **Thüringer Ministerium für Umwelt, Energie, Naturschutz und Forsten (2024):** Richtlinie über die Gewährung von Zuwendungen zur Förderung der Aquakultur und Fischwirtschaft in Thüringen (ThürFRL-EMFAF) vom 11. September 2024. Thüringer Staatsanzeiger(42/2024). S. 1499.
  Hindernis: nur gedruckt (Staatsanzeiger nicht frei online gefunden; Förderdatenbank des Bundes mit Bot-Prüfung (nicht umgangen)). Wofür: Fördersätze je ha für Teichpflege und extensive Karpfenteichwirtschaft (Nr. 4.2) für das Teichmodul der Simulation.
  Nachweis: verifiziert – Thüringer Landtag Drs. 8/2388, S. 1 (https://parldok.thueringer-landtag.de/ParlDok/dokument/104742) und Drs. 8/1334, S. 1.
  Suche: `"ThürFRL-EMFAF" Staatsanzeiger 42/2024 Aquakultur Fischwirtschaft Thüringen` · Kennung: `tmuenf-2024-thuerfrl-emfaf`
- **Thüringer Ministerium für Umwelt, Energie, Naturschutz und Forsten (2026):** Nachfolge oder Verlängerung der NALAP-Richtlinie nach dem 31.05.2026.
  Fundort <https://umwelt.thueringen.de/themen/natur-artenschutz/foerderung/>
  Hindernis: frei, von Hand abrufbar (Server verlangt ein Captcha). Wofür: Ob der Vertragsnaturschutz 2027 im Spiel angeboten werden darf und mit welchen Sätzen.
  Nachweis: teilweise bestätigt – Haushaltsplan 2026/2027 Epl. 09 S. 129–130 plant Mittel ein; eine Fassung ist nicht belegt.
  Suche: `NALAP Richtlinie 2026 Thüringer Staatsanzeiger` · Kennung: `th-nalap-richtlinie-ab-2026`
- **Thüringer Ministerium für Umwelt, Energie, Naturschutz und Forsten (TMUENF) (2026):** Hinweisschreiben zur Forstförderung 2026 vom 05.02.2026.
  Fundort <https://www.thueringenforst.de/>
  Hindernis: frei, von Hand abrufbar (Dokumentablage der Landesforstanstalt ist in der robots.txt für automatische Abrufe gesperrt (23.12.2026).). Wofür: Aufhebung der Stichtage 2026, Stand der Waldumweltmaßnahmen und verfügbare Mittel; prüft sa-foerderung-programmstand-2026.
  Nachweis: teilweise bestätigt – Genannt auf der Förderseite von ThüringenForst (Steckbrief thueringenforst-2026-forstfoerderung).
  Suche: `ThüringenForst Forstförderung Hinweisschreiben 05.02.2026` · Kennung: `tmuenf-2026-hinweisschreiben-forstfoerderung`
- **Thüringer Ministerium für Umwelt, Energie, Naturschutz und Forsten (TMUENF), Kompetenzzentrum Wolf, Biber, Luchs (o. J.):** Monitoringbericht Wolf und Luchs in Thüringen (halbjährlich).
  Hindernis: frei, von Hand abrufbar (Veröffentlichung auf umwelt.thueringen.de; die Seite ist für automatischen Abruf durch eine Zugangsprüfung (Captcha) gesperrt). Wofür: Territorien, Individuen, Totfunde mit Ursache, Nutztier- und Wildtierrisse in Thüringen je Halbjahr; Abgleich mit DBBW-Zahlen; amtliche Webfassung des Managementplans 2025 bei derselben Stelle prüfen (FC-T01 bis FC-T07).
  Nachweis: teilweise bestätigt – Managementplan für den Wolf in Thüringen 2025, S. 13 und 45 (halbjährlicher Bericht auf der KWBL-Seite angekündigt): https://www.dbb-wolf.de/files/media/Management/Managementplaene/TH_Wolfsmanagementplan_2025.pdf.
  Anmerkung: Genauer Titel und Erscheinungsdaten nicht ermittelt; Titel ist Arbeitstitel.
  Suche: `Monitoringbericht Wolf Luchs Thüringen Kompetenzzentrum Wolf Biber Luchs umwelt.thueringen.de` · Kennung: `tmuenf-laufend-monitoringbericht-wolf-luchs`

## 2. Waldbau, Dauerwald und Plenterwald

- **Bartsch, Norbert; Lüpke, Burghard von; Röhrig, Ernst (2020):** Waldbau auf ökologischer Grundlage. 8., vollständig überarbeitete und erweiterte Auflage. Stuttgart: Verlag Eugen Ulmer. (UTB 8310).
  ISBN 978-3-8252-8754-2 · DNB <https://d-nb.info/1180867084> · Fundort <https://d-nb.info/1180867084>
  Hindernis: nur gedruckt (Buchhandel; E-Book (UTB, ISBN 978-3-8385-8754-7) kostenpflichtig). Wofür: Schlagweise Verfahren und Verjüngung.
  Nachweis: verifiziert – DNB https://d-nb.info/1180867084.
  Anmerkung: Jahr in der bisherigen Liste offen; neueste Auflage gewählt. In der 8. Auflage ist die Autorenreihenfolge Bartsch, von Lüpke, Röhrig (bisher Röhrig zuerst). Vorauflage: 7. Aufl. 2006, ISBN 978-3-8252-8310-0.
  Suche: `"Waldbau auf ökologischer Grundlage" Bartsch von Lüpke Röhrig 8. Auflage 2020` · Kennung: `roehrig-2020-waldbau-oekologische-grundlage`
- **Beloiu, Mirela; Stahlmann, Reinhold; Beierkuhnlein, Carl (2022):** Drought impacts in forest canopy and deciduous tree saplings in Central European forests. *Forest Ecology and Management* 509: 120075.
  DOI [10.1016/j.foreco.2022.120075](<https://doi.org/10.1016/j.foreco.2022.120075>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2022.120075>
  Hindernis: Bezahlschranke (laut Crossref keine freie Lizenz; Zugang beim Verlag nicht geprüft). Wofür: Dürreschäden an Bäumchen je Baumart im Vergleich zum Altbestand darüber: Schutz oder Konkurrenz durch den Schirm.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2022.120075.
  Anmerkung: Inhalt nicht gelesen.
  Suche: `"Drought impacts in forest canopy and deciduous tree saplings in Central European forests" Beloiu 2022` · Kennung: `beloiu-2022-duerre-kronendach-baeumchen`
- **Berner, C. (2016):** Wie wirkt sich eine starke Durchforstung ökonomisch aus? *Forstzeitung*, Heft 11: 14–15.
  Hindernis: nur gedruckt (Fachzeitschrift (Österreich), nur Abonnement bzw. Bibliothek). Wofür: Simulationsvergleich starker Durchforstung mit Altersklassen- und Dauerwaldverjüngung, im TAB-Bericht zitiert.
  Nachweis: teilweise bestätigt – Literaturverzeichnis TAB-Arbeitsbericht Nr. 212, https://publikationen.bibliothek.kit.edu/1000176608.
  Anmerkung: Aus Bündel aufgelöst. Nur über das Literaturverzeichnis des TAB-Berichts belegt; nicht in Crossref/DNB. Vorname nicht ermittelt. Laut TAB (Tab. 5.8) Simulation über 60 Jahre, kein Waldumbau.
  Suche: `"Wie wirkt sich eine starke Durchforstung ökonomisch aus" Berner Forstzeitung 2016` · Kennung: `berner-2016-starke-durchforstung`
- **Burschel, Peter; Huss, Jürgen (2003):** Grundriss des Waldbaus: Ein Leitfaden für Studium und Praxis. 3., unveränderte Auflage. Stuttgart: Ulmer.
  ISBN 978-3-8001-4570-6 · DNB <https://d-nb.info/967890713> · Fundort <https://d-nb.info/967890713>
  Hindernis: nur gedruckt (Buchhandel/antiquarisch). Wofür: Lehrbuchdefinitionen zu Hiebsarten, Verjüngung, Durchforstung.
  Nachweis: verifiziert – DNB (Katalogeintrag IDN 967890713, SRU-Abfrage).
  Anmerkung: Jahr in der bisherigen Liste offen; neueste Auflage gewählt (3., unveränd. Aufl. 2003 = textgleich mit 2. Aufl., Parey 1997, ISBN 978-3-8263-3045-2, DNB https://d-nb.info/946120803).
  Suche: `"Grundriss des Waldbaus" Burschel Huss Ulmer 2003` · Kennung: `burschel-2003-grundriss-waldbau`
- **Collet, C.; Piboule, A.; Leroy, O.; Frochot, H. (2008):** Advance Fagus sylvatica and Acer pseudoplatanus seedlings dominate tree regeneration in a mixed broadleaved former coppice-with-standards forest. *Forestry* 81(2): 135-150.
  DOI [10.1093/forestry/cpn004](<https://doi.org/10.1093/forestry/cpn004>) · ISSN 0015-752X · Fundort <https://doi.org/10.1093/forestry/cpn004>
  Hindernis: Bezahlschranke (Laut OpenAlex keine freie Fassung (23.12.2026); Zugang beim Verlag nicht geprüft.). Wofür: Anteil der Vorausverjüngung in Lücken von Laubmischwäldern des Tieflands; bisher stammen die Startwerte aus den Schweizer Sturmflächen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1093/forestry/cpn004.
  Suche: `"Advance Fagus sylvatica and Acer pseudoplatanus seedlings" Collet 2008` · Kennung: `collet-2008-vorausverjuengung-buche-bergahorn`
- **Dittmar, O. (1990):** Untersuchungen im Buchen-Plenterwald Keula. *Forst und Holz*: 419–423.
  Hindernis: nur gedruckt (Fachzeitschrift, nur Bibliothek). Wofür: Frühe Strukturuntersuchung im Thüringer Buchenplenterwald.
  Nachweis: teilweise bestätigt – Literaturverzeichnis Hessenmöller u. a. 2018 (Crossref https://api.crossref.org/works/10.1080/02827581.2018.1453081, CIT0011).
  Anmerkung: Nur als Zitat bei Hessenmöller u. a. 2018 belegt; Jahrgang (vermutlich 45) und Heft nicht bestätigt; nicht in Crossref/DNB.
  Suche: `"Buchen-Plenterwald Keula" Dittmar 1990 "Forst und Holz"` · Kennung: `dittmar-1990-buchen-plenterwald-keula`
- **Erzeugergemeinschaft für Qualitätsforstpflanzen Süddeutschland e.V. (EZG) (2025):** Tipps zur Pflanzung. (EZG InfoBrief aktuell 2/2025).
  Hindernis: Zugang ungeklärt (Über die Suche nicht gefunden; Website des Verbands nicht in den Treffern. Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.). Wofür: Praxisregeln der Baumschulseite zu Lagerung, Kühlhaus, Transport und Pflanzwetter; Abgleich mit LWF- und Landesbetriebsangaben.
  Nachweis: teilweise bestätigt – Literaturhinweis im LWF-Merkblatt 26 (Mai 2026), https://www.lwf.bayern.de/mam/cms04/service/dateien/mb26_voranbau-2026_rz_web_bf.pdf, S. 4.
  Suche: `EZG InfoBrief aktuell 2/2025 "Tipps zur Pflanzung" ezg-forstpflanzen.de` · Kennung: `ezg-2025-infobrief-tipps-pflanzung`
- **Forbrig, Andreas (2000):** Konzeption und Anwendung eines Informationssystems über Forstmaschinen auf der Grundlage von Maschinenbuchführung, Leistungsnachweisen und technischen Daten. Dissertation, Technische Universität München. Groß-Umstadt: KWF.
  ISBN 978-3-00-006092-2 · DNB <https://d-nb.info/960074767>
  Hindernis: nur gedruckt. Wofür: Leistung von Harvestern und Forwardern aus hiebsweisen Betriebsdaten in Hessen, Niedersachsen und Rheinland-Pfalz; Prüfstein für die Erntezeiten nach HeProMo.
  Nachweis: verifiziert – DNB https://d-nb.info/960074767.
  Suche: `"Informationssystems über Forstmaschinen" Forbrig 2000 KWF` · Kennung: `forbrig-2000-informationssystem-forstmaschinen`
- **Halbe, Torben (2017):** Das wahre Leben der Bäume: Ein Buch gegen eingebildeten Umweltschutz. 1. Auflage. Schmallenberg: WOLL Verlag.
  ISBN 978-3-943681-75-8 · DNB <https://d-nb.info/1131580877> · Fundort <https://d-nb.info/1131580877>
  Hindernis: nur gedruckt (Buchhandel; E-Book (ISBN 978-3-943681-79-6) kostenpflichtig). Wofür: Gegenschrift zu populären Waldbüchern.
  Nachweis: verifiziert – DNB https://d-nb.info/1131580877.
  Anmerkung: Steckbrief waldwissen-2017-rezension-halbe betrifft nur eine Buchbesprechung.
  Suche: `"Das wahre Leben der Bäume" Halbe WOLL 2017` · Kennung: `halbe-2017-wahre-leben-baeume`
- **Harmer, R.; Boswell, Roger; Robertson, Malcolm (2005):** Survival and growth of tree seedlings in relation to changes in the ground flora during natural regeneration of an oak shelterwood. *Forestry* 78(1): 21–32.
  DOI [10.1093/forestry/cpi003](<https://doi.org/10.1093/forestry/cpi003>) · ISSN 0015-752X · Fundort <https://doi.org/10.1093/forestry/cpi003>
  Hindernis: Bezahlschranke (Oxford University Press; laut OpenAlex keine freie Fassung (25.12.2026)). Wofür: Überleben von Sämlingen je Deckung der Bodenvegetation, besonders Brombeere: zweite Zahlenquelle neben Kuehne u. a. 2020 für einen Deckungsfaktor (sa-raster-adlerfarn).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1093/forestry/cpi003.
  Anmerkung: Mitautoren nach OpenAlex; Crossref nennt nur den Erstautor.
  Suche: `"Survival and growth of tree seedlings in relation to changes in the ground flora during natural regeneration of an oak shelterwood" Harmer 2005` · Kennung: `harmer-2005-eiche-schirmschlag-brombeere`
- **Harmer, R.; Morgan, G. (2007):** Development of Quercus robur advance regeneration following canopy reduction in an oak woodland. *Forestry* 80(2): 137–149.
  DOI [10.1093/forestry/cpm006](<https://doi.org/10.1093/forestry/cpm006>) · ISSN 0015-752X · Fundort <https://doi.org/10.1093/forestry/cpm006>
  Hindernis: Bezahlschranke (Oxford University Press; laut OpenAlex keine freie Fassung (25.12.2026)). Wofür: Entwicklung der Vorausverjüngung nach Auflichtung unter Brombeere, mit Zahl und Höhe.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1093/forestry/cpm006.
  Anmerkung: Inhalt nicht gelesen; zitiert in Kuehne u. a. 2020 und Laurent u. a. 2017.
  Suche: `"Development of Quercus robur advance regeneration following canopy reduction in an oak woodland" Harmer 2007` · Kennung: `harmer-morgan-2007-eiche-vorausverjuengung`
- **Kublin, Edgar; Breidenbach, Johannes; Kändler, Gerald (2013):** A flexible stem taper and volume prediction method based on mixed-effects B-spline regression. *European Journal of Forest Research* 132(5-6): 983–997.
  DOI [10.1007/s10342-013-0715-0](<https://doi.org/10.1007/s10342-013-0715-0>) · Fundort <https://doi.org/10.1007/s10342-013-0715-0>
  Hindernis: Bezahlschranke (Verlag; laut OpenAlex keine freie Fassung). Wofür: Güte der Schaftkurven, die dem Zusatzmodul Schaftform zugrunde liegen: Zahl der Probestämme, Fehler je Baumart.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10342-013-0715-0.
  Suche: `"A flexible stem taper and volume prediction method based on mixed-effects B-spline regression" Kublin 2013` · Kennung: `kublin-2013-schaftkurve-bspline`
- **Leonardsson, Jenny; Götmark, Frank (2015):** Differential survival and growth of stumps in 14 woody species after conservation thinning in mixed oak-rich temperate forests. *European Journal of Forest Research* 134(1): 199–209.
  DOI [10.1007/s10342-014-0843-1](<https://doi.org/10.1007/s10342-014-0843-1>)
  Hindernis: Bezahlschranke (Verlagsseite schließt automatisierten Abruf aus; Volltext nicht geprüft). Wofür: Überleben der Stöcke von 14 Gehölzarten nach dem Hieb.
  Nachweis: verifiziert – https://api.crossref.org/works/10.1007/s10342-014-0843-1.
  Anmerkung: Online erschienen 2014.
  Suche: `"Differential survival and growth of stumps in 14 woody species after conservation thinning in mixed oak-rich temperate forests"` · Kennung: `leonardsson-goetmark-2015-stump-survival`
- **Mathes (1910):** Der gemischte Buchenplenterwald auf Muschelkalk in Thüringen. *Allgemeine Forst- und Jagdzeitung*, Heft 21: 149–164.
  Hindernis: nur gedruckt (historische Zeitschrift; ggf. Digitalisat in Bibliotheken (Archive.org/BHL) prüfen). Wofür: Historische Grundlagenarbeit zum Thüringer Buchenplenterwald.
  Nachweis: teilweise bestätigt – Literaturverzeichnis Hessenmöller u. a. 2018 (Crossref https://api.crossref.org/works/10.1080/02827581.2018.1453081, CIT0027).
  Anmerkung: Nur als Zitat bei Hessenmöller u. a. 2018 belegt; Vorname und Jahrgang (Band) nicht ermittelt; „Heft 21“ ungewöhnlich für die AFJZ und ggf. als Band/Jahrgang zu prüfen.
  Suche: `"gemischte Buchenplenterwald auf Muschelkalk" Mathes 1910 Allgemeine Forst- und Jagdzeitung` · Kennung: `mathes-1910-buchenplenterwald-muschelkalk`
- **Möller, Alfred (1920):** Kieferndauerwaldwirtschaft. *Zeitschrift für Forst- und Jagdwesen*, Heft Januar 1920.
  Hindernis: nur gedruckt (historische Zeitschrift, Bibliothek). Wofür: Erste Fassung des Dauerwaldbegriffs.
  Nachweis: teilweise bestätigt – DNB https://d-nb.info/1036598942 (2. Auflage „Dauerwaldwirtschaft“ 1921 als Folgeausgabe belegt).
  Anmerkung: Aus Bündel aufgelöst. Zeitschriftenaufsatz selbst in keiner abgefragten Quelle bestätigt; Band (vermutlich 52) und Seiten nicht ermittelt. Vollständiger Titel möglicherweise mit Untertitel zu Bärenthoren – nicht geprüft.
  Suche: `Möller 1920 "Kieferndauerwaldwirtschaft" "Zeitschrift für Forst- und Jagdwesen"` · Kennung: `moeller-1920-kieferndauerwaldwirtschaft`
- **Pausch, Reinhard (2005):** Ein System-Ansatz zur Darstellung des Zusammenhangs zwischen Waldstruktur, Arbeitsvolumen und Kosten in naturnahen Wäldern Bayerns. Wissenschaftszentrum Weihenstephan der TU München; Bayerische Landesanstalt für Wald und Forstwirtschaft (LWF). München: Frank. (Forstliche Forschungsberichte München Nr. 199).
  ISBN 978-3-933506-30-6 · DNB <https://d-nb.info/979220467> · Fundort <https://d-nb.info/979220467>
  Hindernis: nur gedruckt (Schriftenreihe, Bibliothek). Wofür: Holzerntekosten im Dauerwald; bei Knoke einzige Quelle für höhere Erntekosten.
  Nachweis: teilweise bestätigt – DNB (Katalogeintrag IDN 979220467, SRU-Abfrage).
  Anmerkung: Bibliografie gesichert; dass Knoke (2009) genau diese Schrift zitiert, ist nicht am Literaturverzeichnis von Knoke geprüft. Zugrunde liegende Dissertation (TU München 2002) frei: „Ein System-Ansatz zur Untersuchung von Zusammenhängen zwischen Waldstruktur, Arbeitsvolumina und Kosten …“, urn:nbn:de:bvb:91-diss2002101510175, DNB https://d-nb.info/969621574.
  Suche: `"Ein System-Ansatz zur Darstellung des Zusammenhangs zwischen Waldstruktur, Arbeitsvolumen und Kosten" Pausch 2005 Forstliche Forschungsberichte München 199` · Kennung: `pausch-2005-system-ansatz-waldstruktur`
- **Reininger, Heinrich (2000):** Das Plenterprinzip oder die Überführung des Altersklassenwaldes. Graz, Stuttgart: Stocker. (Praxisbuch).
  ISBN 978-3-7020-0874-1 · DNB <https://d-nb.info/958709769> · Fundort <https://d-nb.info/958709769>
  Hindernis: nur gedruckt (vermutlich vergriffen, antiquarisch). Wofür: Praxis der Überführung von Altersklassenwald.
  Nachweis: verifiziert – DNB https://d-nb.info/958709769.
  Anmerkung: Vollständiger Titel ergänzt (bisher nur „Das Plenterprinzip“).
  Suche: `"Das Plenterprinzip oder die Überführung des Altersklassenwaldes" Reininger 2000` · Kennung: `reininger-2000-plenterprinzip`
- **Rohmeder, Ernst (1961):** Zur Frage der Kühlhauslagerung forstlicher Jungpflanzen. *Allgemeine Forstzeitschrift* 16: 463.
  Hindernis: nur gedruckt (Jahrgang 1961 nicht online gefunden; Bibliothek oder Fernleihe). Wofür: Deutsche Grundlagen zu Temperatur und Dauer der Kühlhauslagerung von Forstpflanzen (Frühjahrsauslieferung); bisher nur tschechische Versuchswerte (pantova-2021-ueberwinterung-pflanzgut) und die Sachsen-Anhalter Kennzeichnungsregel ab drei Wochen.
  Nachweis: unbestätigt.
  Anmerkung: Nur als Literaturangabe in einem Suchmaschinenauszug gesehen; Vorname, Heft und Seiten nicht geprüft. Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.
  Suche: `"Kühlhauslagerung forstlicher Jungpflanzen" Rohmeder 1961 Allgemeine Forstzeitschrift` · Kennung: `rohmeder-1961-kuehlhauslagerung-jungpflanzen`
- **Ruppert, Ottmar; Rothkegel, Wolfram; Stimm, Bernd (2020):** Qualitätssicherung bei der Kulturbegründung. Bayerische Landesanstalt für Wald und Forstwirtschaft (LWF). Freising. (LWF-Merkblatt Nr. 30).
  Hindernis: Zugang ungeklärt (Die bekannte Adresse der Fassung 2020 (lwf.bayern.de/mam/cms04/waldschutz/bilder/mb30_kulturbegruendung_2020_bf.pdf) liefert am 21.12.2026 den Fehler 404; die Web-Fassung der Ausgabe 2013 auf waldwissen.net enthält keine Angaben zu Pflanzzeit oder Lagerung. Am 25.12.2026 auf lwf.bayern.de und lwg.bayern.de erneut HTTP 404, obwohl Suchmaschinen die Datei führen. Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.). Wofür: Übernahmeprotokoll, Frische- und Lagerregeln der LWF für Forstpflanzen; Abgleich mit BaySF-Richtlinie und Sachsen-Anhalter Merkblatt.
  Nachweis: teilweise bestätigt – Literaturhinweis im LWF-Merkblatt 26 (Mai 2026), https://www.lwf.bayern.de/mam/cms04/service/dateien/mb26_voranbau-2026_rz_web_bf.pdf, S. 4; Ausgabe 2013 auf https://www.waldwissen.net/de/waldwirtschaft/waldbau/waldverjuengung/kulturbegruendung-mit-qualitaet.
  Anmerkung: Autorenschaft nach der waldwissen-Fassung 2013; ob die Fassung 2020 dieselben Autoren hat, ist nicht geprüft.
  Suche: `LWF Merkblatt 30 "Qualitätssicherung bei der Kulturbegründung" 2020` · Kennung: `lwf-2020-merkblatt-30-kulturbegruendung`
- **Schwappach, A. (1891):** Denkschrift betreffend die Ergebnisse der in den Jahren 1881–1890 in den Preußischen Staatsforsten ausgeführten Anbauversuche mit fremdländischen Holzarten. *Zeitschrift für Forst- und Jagdwesen* 23: 18–34, 81–102, 148–164.
  Hindernis: nur gedruckt (Jahrgang 1891 in Online-Archiven (Internet Archive) nicht gefunden; Bibliothek oder Fernleihe). Wofür: Erste Bilanz der preußischen Anbauversuche mit fremdländischen Baumarten (Zahl der bewährten Arten).
  Nachweis: teilweise bestätigt – Literaturverzeichnis in Eberswalder Forstliche Schriftenreihe 70 https://forst.brandenburg.de/sixcms/media.php/9/efs_70.pdf.
  Anmerkung: Nur sekundär belegt; dort als Sonderabdruck aus der Zeitschrift für Forst- und Jagdwesen geführt (Schwappach 1891a).
  Suche: `Schwappach 1891 "Anbauversuche mit fremdländischen Holzarten" Zeitschrift für Forst- und Jagdwesen 23` · Kennung: `schwappach-1891-denkschrift-anbauversuche`
- **Schwappach, A. (1901):** Die Ergebnisse der in den Jahren 1881–1890 in den preußischen Staatsforsten ausgeführten Anbauversuche mit fremdländischen Holzarten. *Zeitschrift für Forst- und Jagdwesen* 33: 137–169, 195–225, 261–292.
  Hindernis: nur gedruckt (Jahrgang 1901 in Online-Archiven (Internet Archive) nicht gefunden; Bibliothek oder Fernleihe). Wofür: Zweite Bilanz der preußischen Exotenanbauversuche auf Grundlage der Erhebung 1900.
  Nachweis: teilweise bestätigt – Literaturverzeichnis in Eberswalder Forstliche Schriftenreihe 70 https://forst.brandenburg.de/sixcms/media.php/9/efs_70.pdf.
  Anmerkung: Nur sekundär belegt. Der Faktencheck nannte zusätzlich das Forstwissenschaftliche Centralblatt 1902 – nicht nachgeprüft.
  Suche: `Schwappach 1901 "Anbauversuche mit fremdländischen Holzarten" Zeitschrift für Forst- und Jagdwesen 33` · Kennung: `schwappach-1901-ergebnisse-anbauversuche`
- **Suchomel, Christian (2013):** Untersuchung zu Niederwald und Artenvielfalt.
  Hindernis: Zugang ungeklärt (Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Ökologische Wirkung der Niederwaldnutzung.
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel aus der bisherigen Liste. Gesucht: Crossref (Suchomel 2013 coppice biodiversity), Websuche. „Suchomel et al. 2013“ wird bei Mölder & Schmidt 2023 (NW-FVA, Nieder- und Mittelwälder) zitiert; dort Vollzitat nachschlagen. Kandidaten ohne Biodiversitätsbezug: Pyttel, Fischer, Suchomel u. a. 2013, Forest Ecology and Management 289: 18–27 (DOI 10.1016/j.foreco.2012.09.046, Stockausschlag). Steckbrief moelder-schmidt-2023-nieder-mittelwaelder-hessen vorhanden.
  Suche: `Suchomel 2013 Niederwald coppice biodiversity` · Kennung: `suchomel-2013-niederwald-artenvielfalt`
- **Tiebel, K.; Leinemann, L.; Hosius, B.; Schlicht, R.; Frischbier, N.; Wagner, S. (2019):** Seed dispersal capacity of Salix caprea L. assessed by seed trapping and parentage analysis. *European Journal of Forest Research* 138(3): 495–511.
  DOI [10.1007/s10342-019-01186-2](<https://doi.org/10.1007/s10342-019-01186-2>)
  Hindernis: Bezahlschranke (Springer; laut OpenAlex keine freie Fassung (25.12.2026)). Wofür: Samenflug der Salweide je Abstand auf Thüringer Sturmflächen; Grundlage der abstandsunabhängigen Ansamung.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10342-019-01186-2.
  Suche: `"Seed dispersal capacity of Salix caprea"` · Kennung: `tiebel-2019-salweide-samenausbreitung`
- **Wagner, Sven; Fischer, Holger; Huth, Franka (2011):** Canopy effects on vegetation caused by harvesting and regeneration treatments. *European Journal of Forest Research* 130(1): 17–40.
  DOI [10.1007/s10342-010-0378-z](<https://doi.org/10.1007/s10342-010-0378-z>) · Fundort <https://doi.org/10.1007/s10342-010-0378-z>
  Hindernis: Bezahlschranke (Springer; laut OpenAlex keine freie Fassung (25.12.2026)). Wofür: Lichtschwelle für Reitgras und Begleitvegetation nach Auflichtung.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10342-010-0378-z.
  Anmerkung: Online erschienen 2010, Heft 2011.
  Suche: `Wagner Fischer Huth 2011 "Canopy effects on vegetation caused by harvesting and regeneration treatments"` · Kennung: `wagner-2011-canopy-effects-vegetation`
- **Welle, Torsten; Kreft, Stefan; Sturm, Knut; Katz, C. (2022):** Ökonomische Aspekte des naturnahen Waldumbaus. Naturwald Akademie; Stadtwald Lübeck; diversu e. V. (Gutachten im Auftrag des Büros für Technikfolgen-Abschätzung beim Deutschen Bundestag, TAB). Lübeck/Lüneburg.
  Hindernis: nicht veröffentlicht (Gutachten für das TAB, nicht veröffentlicht; ggf. Anfrage beim TAB). Wofür: Kennzahlen der Betriebssimulation Dauerwald gegen Altersklassenwald.
  Nachweis: teilweise bestätigt – TAB-Arbeitsbericht Nr. 212 (Kehl, Revermann 2024), Kap. 7.1 „In Auftrag gegebene Gutachten“, https://publikationen.bibliothek.kit.edu/1000176608.
  Anmerkung: Genaue Angabe aus dem Verzeichnis der Gutachten im TAB-Arbeitsbericht 212 („Naturgemäßer Waldumbau in Zeiten des Klimawandels“); Ergebnisse dort in Kap. 5 zusammengefasst (Tab. 5.8). Vornamen Welle, Kreft, Sturm nach Naturwald Akademie bzw. Alternativem Waldzustandsbericht; Katz nur mit Initial.
  Suche: `"Ökonomische Aspekte des naturnahen Waldumbaus" Welle Kreft Sturm Katz 2022 Gutachten TAB` · Kennung: `welle-2022-oekonomische-aspekte-waldumbau`
- **Wilhelm, Georg Josef; Rieger, Helmut (2018):** Naturnahe Waldwirtschaft mit der QD-Strategie: Eine Strategie für den qualitätsgeleiteten und schonenden Gebrauch des Waldes unter Achtung der gesamten Lebewelt. 2., aktualisierte und erweiterte Auflage. Stuttgart: Verlag Eugen Ulmer.
  ISBN 978-3-8186-0354-0 · DNB <https://d-nb.info/1147508712> · Fundort <https://d-nb.info/1147508712>
  Hindernis: nur gedruckt (Buchhandel; E-Book (ISBN 978-3-8186-0445-5) kostenpflichtig). Wofür: Primärquelle der QD-Strategie.
  Nachweis: verifiziert – DNB https://d-nb.info/1147508712.
  Anmerkung: 2. Auflage gewählt (Druckausgabe [2018], 224 S.). 1. Auflage 2013: ISBN 978-3-8001-7858-2, DNB https://d-nb.info/1028761031. Eine bisher genannte Ausgabe 2017 ist im DNB nur als französische Übersetzung („Stratégie QD“, 2017) nachgewiesen.
  Suche: `"Naturnahe Waldwirtschaft mit der QD-Strategie" Wilhelm Rieger Ulmer 2018` · Kennung: `wilhelm-2018-qd-strategie`
- **Winter, Maria-Barbara; Baier, Roland; Ammer, Christian (2015):** Regeneration dynamics and resilience of unmanaged mountain forests in the Northern Limestone Alps following bark beetle-induced spruce dieback. *European Journal of Forest Research* 134(6): 949-968.
  DOI [10.1007/s10342-015-0901-3](<https://doi.org/10.1007/s10342-015-0901-3>) · ISSN 1612-4669 · Fundort <https://doi.org/10.1007/s10342-015-0901-3>
  Hindernis: Bezahlschranke (Laut OpenAlex keine freie Fassung (23.12.2026); Zugang beim Verlag nicht geprüft.). Wofür: Dichte und Höhe der Verjüngung auf ungeräumten Käferflächen; weiterer Vergleich für die Verjüngung am Ort neben den Schweizer Sturmflächen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10342-015-0901-3.
  Suche: `"Regeneration dynamics and resilience of unmanaged mountain forests" Winter 2015` · Kennung: `winter-2015-verjuengung-kalkalpen-borkenkaefer`
- **Wäldchen, Jana; Schulze, Ernst-Detlef; Schöning, Ingo; Schrumpf, Marion; Sierra, Carlos (2013):** The influence of changes in forest management over the past 200 years on present soil organic carbon stocks. *Forest Ecology and Management* 289: 243–254.
  DOI [10.1016/j.foreco.2012.10.014](<https://doi.org/10.1016/j.foreco.2012.10.014>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2012.10.014>
  Hindernis: Bezahlschranke (Elsevier, Lizenz). Wofür: Fläche des Buchenplenterwalds im Hainich-Dün (5.000 oder 10.000 ha).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2012.10.014.
  Anmerkung: Titel bisher unsicher. Zuordnung: Hessenmöller u. a. 2018 nennen für 5000 ha Plenterwald Hainich/Dün „Wäldchen et al. 2013“; einziger passender Artikel dieser Gruppe in Forest Ecology and Management 2013. Kein Artikel speziell zur Plenterwirtschaft.
  Suche: `"The influence of changes in forest management over the past 200years on present soil organic carbon stocks" Wäldchen 2013` · Kennung: `waeldchen-2013-forest-management-soc`

## 3. Wachstum, Ertrag, Standort und Relief

- **Arbeitskreis Standortskartierung in der Arbeitsgemeinschaft Forsteinrichtung (2016):** Forstliche Standortsaufnahme: Begriffe, Definitionen, Einteilungen, Kennzeichnungen, Erläuterungen. 7. Auflage. Eching bei München: IHW-Verlag.
  ISBN 978-3-930167-80-7 · DNB <https://d-nb.info/1084599503>
  Hindernis: nur gedruckt (Buch, nur im Handel). Wofür: Begriffe und Schwellen der Standortsansprache.
  Nachweis: verifiziert – DNB https://d-nb.info/1084599503.
  Anmerkung: 7. Auflage 2016 (400 S.) gewählt; bisher ebenfalls genannt: 6. Auflage 2003, IHW-Verlag, 352 S., ISBN 978-3-930167-55-5 (DNB https://d-nb.info/968703356). Für Zitate aus älteren Kartieranleitungen ggf. die 6. Auflage beschaffen.
  Suche: `"Forstliche Standortsaufnahme" Arbeitskreis Standortskartierung 7. Auflage 2016 IHW` · Kennung: `ak-standortskartierung-2016-forstliche-standortsaufnahme`
- **Beers, Thomas W.; Dress, Peter E.; Wensel, Lee C. (1966):** Aspect Transformation in Site Productivity Research. *Journal of Forestry* 64(10): 691–692.
  DOI [10.1093/jof/64.10.691](<https://doi.org/10.1093/jof/64.10.691>) · Fundort <https://doi.org/10.1093/jof/64.10.691>
  Hindernis: Bezahlschranke (nur über Bibliothekslizenz). Wofür: Expositionstransformation für Wuchsleistungsmodelle.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1093/jof/64.10.691.
  Anmerkung: Crossref-Titel mit Rubrik „Notes and Observations:“.
  Suche: `"Aspect Transformation in Site Productivity Research" Beers 1966` · Kennung: `beers-1966-aspect-transformation`
- **Burse, Karl; Geiling, Siegfried; Minhardt, H.; Schramm, J. (2006):** Die forstlich-standörtlichen Verhältnisse Thüringens. Thüringer Landesanstalt für Wald, Jagd und Fischerei (TLWJF), Gotha. Provisorische Forstamtsausgabe. Gotha: Thüringer Landesanstalt für Wald, Jagd und Fischerei.
  DNB <https://d-nb.info/1194248896>
  Hindernis: nur gedruckt (Forstamtsausgabe, nicht im Handel). Wofür: Thüringer Standortsverhältnisse und natürliche Waldgesellschaften.
  Nachweis: verifiziert – DNB https://d-nb.info/1194248896 (Einführungsband), https://d-nb.info/1189683512 (Teil A).
  Anmerkung: Mehrbändig, redaktionelle Bearbeitung K. Burse: Einführungsband [2006]- (IDN 1194248896); Teil A 2006, 205 S. (IDN 1189683512); Teil B 2008, II, 142 S. (IDN 1189683407); Teil C 2006, III, 85 S. (IDN 118968344X). Vornamen Minhardt und Schramm nicht ermittelt.
  Suche: `"Die forstlich-standörtlichen Verhältnisse Thüringens" Burse Gotha` · Kennung: `burse-2006-forstlich-standoertliche-verhaeltnisse`
- **Böhner, Jürgen; Köthe, Rüdiger; Conrad, Olaf; Gross, Jürgen; Ringeler, Andre; Selige, Thomas (2002):** Soil regionalisation by means of terrain analysis and process parameterisation. In: Micheli, Erika; Nachtergaele, Freddy O.; Montanarella, Luca (Hrsg.): *Soil Classification 2001*. Luxemburg (European Soil Bureau Research Report 7, EUR 20398 EN).
  Hindernis: Zugang ungeklärt (Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Originalarbeit zum SAGA-Feuchteindex.
  Nachweis: unbestätigt.
  Anmerkung: Titel und Autoren als Arbeitstitel nach geläufigem Zitat der SAGA-Literatur (erschienen vermutlich in: Micheli, Nachtergaele, Montanarella (Hrsg.), Soil Classification 2001, European Soil Bureau Research Report 7, EUR 20398 EN, Luxemburg); in Crossref, DNB und Websuche nicht nachgewiesen.
  Suche: `"Soil regionalisation by means of terrain analysis and process parameterisation" Böhner 2002` · Kennung: `boehner-2002-soil-regionalisation`
- **Böhner, Jürgen; Selige, Thomas (2006):** Spatial prediction of soil attributes using terrain analysis and climate regionalisation. In: Böhner, Jürgen; McCloy, Keith R.; Strobl, Josef (Hrsg.): *SAGA – Analysis and Modelling Applications*. Göttingen, Goltze, S. 13–28.
  ISBN 978-3-88452-115-1 · DNB <https://d-nb.info/980486548>
  Hindernis: nur gedruckt (Sammelband, online nur Inhaltsverzeichnis gefunden). Wofür: Originalarbeit zum SAGA-Feuchteindex.
  Nachweis: teilweise bestätigt – DNB https://d-nb.info/980486548 (Band); Kapitel und Seiten nach Bibliothekskatalog (Websuche).
  Anmerkung: Band in der DNB bestätigt; Kapiteltitel und Seiten 13–28 nur aus Sekundärangaben. Vornamen McCloy und Strobl nicht an DNB geprüft.
  Suche: `"Spatial prediction of soil attributes using terrain analysis and climate regionalisation" Böhner Selige 2006` · Kennung: `boehner-2006-spatial-prediction-soil`
- **Böhner, Jürgen; Antonić, Oleg (2009):** Land-Surface Parameters Specific to Topo-Climatology. In: *Geomorphometry: Concepts, Software, Applications*. Elsevier, S. 195–226.
  DOI [10.1016/s0166-2481(08)00008-1](<https://doi.org/10.1016/s0166-2481(08)00008-1>) · ISBN 978-0-12-374345-9 · Fundort <https://doi.org/10.1016/s0166-2481(08)00008-1>
  Hindernis: Bezahlschranke (Elsevier-Buchkapitel). Wofür: Geländeklimatologie in SAGA (Frostmulden, Kaltluft).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/s0166-2481(08)00008-1.
  Anmerkung: Kapitel 8. Herausgeber des Bandes (Hengl, Reuter) nicht in Crossref, daher nicht eingetragen.
  Suche: `"Land-Surface Parameters Specific to Topo-Climatology" Böhner Antonić 2009` · Kennung: `boehner-2009-topo-climatology`
- **Diaci, Jurij (2014):** Verjüngung nach Exposition unter Schirm (Arbeitstitel).
  Hindernis: Zugang ungeklärt (Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Keimung und Überleben der Verjüngung nach Nord- und Südhang unter Schirm.
  Nachweis: unbestätigt.
  Anmerkung: Crossref-Suche (Diaci 2014 regeneration gap north south / aspect shelterwood) ohne passenden Treffer 2014; nahe Kandidaten: Bílek, …, Diaci u. a. 2013, Dendrobiology 71: 59–71 (doi 10.12657/denbio.071.006); Diaci, Rozman, Rozman 2020, Forest Ecology and Management 455: 117688.
  Suche: `Diaci 2014 regeneration aspect north south slope shelterwood beech` · Kennung: `diaci-2014-verjuengung-exposition`
- **Dittmar (2006):** Verjüngung im Versuch Tuttlingen (Arbeitstitel).
  Hindernis: Zugang ungeklärt (Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Verjüngung der Buche nach Exposition im Versuch Tuttlingen.
  Nachweis: unbestätigt.
  Anmerkung: Crossref-Suche (Dittmar 2006 Fagus sylvatica; beech regeneration Tuttlingen) ohne passenden Treffer. Autor und Jahr unsicher.
  Suche: `Dittmar 2006 Buche Verjüngung Tuttlingen Exposition` · Kennung: `dittmar-2006-tuttlingen-verjuengung`
- **Frischbier, Nico; Profft, Ingolf; Arenhövel, Wolfgang (2010):** Baumartenwahl in Thüringen im Klimawandel. *Forst und Holz* 65(2): 28–35.
  Hindernis: Bezahlschranke (Fachzeitschrift, nur Print bzw. Verlagsarchiv). Wofür: Methodik der Thüringer Baumartenempfehlungen.
  Nachweis: teilweise bestätigt – Literaturverzeichnis von Baumbach u. a. 2024, Waldökologie, Landschaftsforschung und Naturschutz 22: 5–24 (zitiert Frischbier et al. 2010, Forst und Holz 65(2)).
  Anmerkung: Titel ist Arbeitstitel: genauer Originaltitel nicht bestätigt (nicht in Crossref/DNB). Konferenzinhaltsverzeichnis nennt einen Beitrag derselben Autoren „Anpassung der Thüringer Baumartenempfehlungen an den Klimawandel“ – möglicherweise der gesuchte Titel.
  Suche: `Frischbier Profft Arenhövel 2010 "Forst und Holz" 65 Thüringen Baumarten Klimawandel` · Kennung: `frischbier-2010-baumartenwahl-thueringen`
- **Frischbier, Nico; Profft, Ingolf; Arenhövel, Wolfgang; Kahlert (2010):** Mitteilungen der Thüringer Landesanstalt für Wald, Jagd und Fischerei, Heft 30/2010 (forstliche Klimagliederung). Thüringer Landesanstalt für Wald, Jagd und Fischerei (TLWJF), Gotha. (Mitteilungen / Thüringer Landesanstalt für Wald, Jagd und Fischerei 30).
  ISSN 2196-1743
  Hindernis: nur gedruckt (Heft der Landesanstalt, online nicht gefunden). Wofür: Herleitung der Thüringer Klimabereiche mit Schwellen.
  Nachweis: unbestätigt.
  Anmerkung: Reihe in der DNB belegt (Mitteilungen / TLWJF, Gotha 2003–2011, ISSN 2196-1743, https://d-nb.info/025424394), Heft 30 selbst nicht. Nach bisheriger Notiz enthält es zwei Beiträge (Frischbier & Profft; Arenhövel & Kahlert); genaue Titel und Vorname Kahlert nicht ermittelt. Websuche ohne Treffer. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.
  Suche: `"Mitteilungen" "Thüringer Landesanstalt für Wald, Jagd und Fischerei" Heft 30 2010 Klimabereiche Frischbier Profft` · Kennung: `tlwjf-2010-mitteilungen-30-klimagliederung`
- **Gauer, Jürgen; Aldinger, Eberhard (Hrsg.) (2005):** Waldökologische Naturräume Deutschlands: Forstliche Wuchsgebiete und Wuchsbezirke – mit Karte 1:1.000.000. (Mitteilungen des Vereins für Forstliche Standortskunde und Forstpflanzenzüchtung 43). S. 1–324.
  Hindernis: nur gedruckt (Heft des Vereins, online nur Leseprobe). Wofür: Beschreibung der Thüringer Wuchsgebiete und Wuchsbezirke.
  Nachweis: teilweise bestätigt – Leseprobe beim AFSV https://www.afsv.de/images/download/literatur/Leseprobe%20Mitteilungen%20VFS%20Heft%2043.pdf; Verweis in Landbauforschung Sonderheft 359 https://www.thuenen.de/media/publikationen/landbauforschung-sonderhefte/lbf_sh359.pdf.
  Anmerkung: Nicht im DNB-Katalog über Titelsuche gefunden; Umfang 324 S. nach Sekundärangabe. Digitale Neubearbeitung Stand 2011 (Gauer & Kroiher 2012, Landbauforschung Sonderheft 359) ist frei und bereits als Steckbrief gauer-kroiher-2012-wuchsgebiete vorhanden, ersetzt aber nicht den Textband 2005.
  Suche: `"Waldökologische Naturräume Deutschlands" Gauer Aldinger 2005 "Mitteilungen des Vereins für Forstliche Standortskunde" 43` · Kennung: `gauer-2005-waldoekologische-naturraeume`
- **Hasenauer, Hubert; Monserud, Robert A. (1996):** A crown ratio model for Austrian forests. *Forest Ecology and Management* 84(1-3): 49–60.
  DOI [10.1016/0378-1127(96)03768-1](<https://doi.org/10.1016/0378-1127(96)03768-1>)
  Hindernis: Bezahlschranke (Elsevier, laut OpenAlex nicht frei (closed)). Wofür: Kronenverhältnismodell aus der Österreichischen Waldinventur, mutmaßlich mit Tanne und Laubbaumgruppen; Ersatz für die fehlende freie Kronenansatzfunktion für Weißtanne und Bergahorn.
  Nachweis: verifiziert – OpenAlex https://openalex.org/W2042814090.
  Anmerkung: Enthaltene Baumarten nicht geprüft.
  Suche: `"A crown ratio model for Austrian forests" Hasenauer Monserud 1996` · Kennung: `hasenauer-monserud-1996-kronenverhaeltnis-oesterreich`
- **Hemery, Gabriel E.; Savill, P.; Pryor, S. N. (2005):** Applications of the crown diameter–stem diameter relationship for different species of broadleaved trees. *Forest Ecology and Management* 215(1-3): 285–294.
  DOI [10.1016/j.foreco.2005.05.016](<https://doi.org/10.1016/j.foreco.2005.05.016>)
  Hindernis: Bezahlschranke (Elsevier, laut OpenAlex nicht frei (closed)). Wofür: Kronendurchmesser-BHD-Beziehung u. a. für Bergahorn als Vergleich zur eigenen Anpassung aus der Tallo-Datenbank.
  Nachweis: verifiziert – OpenAlex https://openalex.org/W1971492281.
  Anmerkung: Artenliste aus dem Titel nicht ersichtlich; Bergahorn als enthalten nicht geprüft.
  Suche: `"Applications of the crown diameter-stem diameter relationship" Hemery Savill Pryor 2005` · Kennung: `hemery-2005-kronendurchmesser-laubbaeume`
- **Kopecký, Martin; Macek, Martin; Wild, Jan (2021):** Topographic Wetness Index calculation guidelines based on measured soil moisture and plant species composition. *Science of The Total Environment* 757: 143785.
  DOI [10.1016/j.scitotenv.2020.143785](<https://doi.org/10.1016/j.scitotenv.2020.143785>) · Fundort <https://doi.org/10.1016/j.scitotenv.2020.143785>
  Hindernis: Bezahlschranke (nur über Bibliothekslizenz). Wofür: TWI-Algorithmen in Wäldern, geprüft an gemessener Bodenfeuchte.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.scitotenv.2020.143785.
  Anmerkung: Seitenangabe ist Artikelnummer 143785.
  Suche: `"Topographic Wetness Index calculation guidelines based on measured soil moisture and plant species composition" Kopecký 2021` · Kennung: `kopecky-2021-twi-guidelines`
- **Kopp, Dietrich; Schwanecke, Walther (1994):** Standörtlich-naturräumliche Grundlagen ökologiegerechter Forstwirtschaft: Grundzüge von Verfahren und Ergebnissen der forstlichen Standortserkundung in den fünf ostdeutschen Bundesländern. Berlin: Deutscher Landwirtschaftsverlag.
  ISBN 978-3-331-00666-8 · DNB <https://d-nb.info/941708934>
  Hindernis: nur gedruckt (vergriffen; Nachdruck 2003 im Verlag Dr. Kessel). Wofür: ostdeutsches Standortsverfahren (Schwellen für sonnseitig, schattseitig, hängig).
  Nachweis: verifiziert – DNB https://d-nb.info/941708934.
  Anmerkung: Reprint der Originalausgabe von 1994: Remagen, Verlag Dr. Kessel 2003, ISBN 3-935638-29-9 (DNB https://d-nb.info/1080072012).
  Suche: `"Standörtlich-naturräumliche Grundlagen ökologiegerechter Forstwirtschaft" Kopp Schwanecke` · Kennung: `kopp-1994-standoertlich-naturraeumliche-grundlagen`
- **Kölling, Christian (2007):** Klimahüllen für 27 Waldbaumarten. *AFZ-DerWald* 62(23): 1242–1245.
  Hindernis: Bezahlschranke (AFZ-Archiv; möglicherweise Nachdruck auf LWF-/LfL-Seiten (nicht geprüft)). Wofür: Originalarbeit der Klimahüllen.
  Nachweis: teilweise bestätigt – Zitat in LWF-Veröffentlichungen, z. B. https://lfl.bayern.de/mam/cms04/boden-klima/dateien/a69_klimah__llen.pdf (Fundstelle laut Websuche: AFZ/Der Wald 62, 23/2007, S. 1242–1245).
  Anmerkung: Nicht in Crossref. Die LfL-Datei a69_klimahüllen.pdf könnte ein LWF-aktuell-Beitrag oder Nachdruck sein; nicht geöffnet.
  Suche: `"Klimahüllen für 27 Waldbaumarten" Kölling AFZ-DerWald 2007` · Kennung: `koelling-2007-klimahuellen`
- **Nagel, Jürgen (1985):** Wachstumsmodell für Bergahorn in Schleswig-Holstein. Dissertation, Universität Göttingen. S. 124 S.
  DNB <https://d-nb.info/860021343>
  Hindernis: nur gedruckt (Dissertation 1985, keine freie digitale Fassung gefunden). Wofür: Bonitätsfächer und Ertragstafel des Bergahorns (Höhe, BHD nach Alter und Bonität); die Bonitätsfunktion ist in TreeGrOSS nur unter CC BY-ND dokumentiert.
  Nachweis: verifiziert – DNB https://d-nb.info/860021343.
  Suche: `Nagel 1985 "Wachstumsmodell für Bergahorn in Schleswig-Holstein" Dissertation Göttingen` · Kennung: `nagel-1985-wachstumsmodell-bergahorn`
- **Schmidt, Matthias (2020):** Anhang zu: Standortsensitive und kalibrierbare Bonitätsfächer: Wachstumspotenziale wichtiger Baumarten unter Klimawandel (Effektgrößen der Wasserhaushaltsziffer). Nordwestdeutsche Forstliche Versuchsanstalt (NW-FVA). Allgemeine Forst- und Jagdzeitung 190(5/6). S. 136–160.
  DOI [10.23765/afjz0002043](<https://doi.org/10.23765/afjz0002043>)
  Hindernis: nicht veröffentlicht (Es fehlt: der Anhang (Steckbrief schmidt-2020-standortsensitive-bonitaetsfaecher beruht auf dem Haupttext). Der Anhang steht nicht im frei bereitgestellten PDF; ggf. beim Verlag oder Autor erfragen.). Wofür: Wirkung der Wasserhaushaltsziffer in den Standort-Leistungs-Modellen der NW-FVA.
  Nachweis: teilweise bestätigt – Steckbrief schmidt-2020-standortsensitive-bonitaetsfaecher (Hauptartikel, DOI 10.23765/afjz0002043; Anhang im freien PDF der NW-FVA nicht enthalten).
  Anmerkung: Der Hauptartikel ist frei (NW-FVA-PDF) und ausgewertet. Ob der Anhang in der Verlagsfassung enthalten ist, ist offen.
  Suche: `Schmidt 2020 "Standortsensitive und kalibrierbare Bonitätsfächer" Allgemeine Forst- und Jagdzeitung 190 Anhang` · Kennung: `schmidt-2020-anhang-bonitaetsfaecher`
- **Schober, Reinhard (1995):** Ertragstafeln wichtiger Baumarten bei verschiedener Durchforstung. 4. Auflage. Frankfurt am Main: Sauerländer.
  ISBN 978-3-7939-0730-5 · DNB <https://d-nb.info/942983769>
  Hindernis: nur gedruckt (Buch, nur im Handel bzw. antiquarisch). Wofür: klassische Ertragstafeln für Wachstum und Ertrag.
  Nachweis: verifiziert – DNB https://d-nb.info/942983769.
  Anmerkung: 4. Auflage 1995 gewählt (DNB: 166 S.); Erstausgabe 1975 (DNB https://d-nb.info/760045534), 3. Auflage 1987 (https://d-nb.info/880526238).
  Suche: `"Ertragstafeln wichtiger Baumarten bei verschiedener Durchforstung" Schober 1995` · Kennung: `schober-1995-ertragstafeln`
- **Schwanecke, Walther (1970):** Richtlinie für die Bildung und Kartierung der Standortseinheiten im Hügelland und Mittelgebirge der DDR. VEB Forstprojektierung Potsdam.
  Hindernis: nur gedruckt. Wofür: Vermutlich die Kartierregeln für sonnseitig, schattseitig und hängig.
  Nachweis: teilweise bestätigt – Zitiert in Petzold u. a. 2016, https://publikationen.ub.uni-frankfurt.de/files/45438/petzold_et_al_2016_mittelgebirge.pdf.
  Suche: `Schwanecke 1970 Richtlinie Bildung Kartierung Standortseinheiten Hügelland Mittelgebirge DDR` · Kennung: `schwanecke-1970-standortseinheiten-huegelland-mittelgebirge`
- **Thüringer Landesanstalt für Wald, Jagd und Fischerei (TLWJF), Gotha (o. J.):** Die Waldgesellschaften Thüringens.
  Hindernis: Zugang ungeklärt (Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: natürliche Waldgesellschaften Thüringens.
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel aus der bisherigen Liste. Gesucht in DNB (tit=Waldgesellschaften and tit=Thüringens / Thüringen) und Websuche ohne Treffer; möglicherweise Teil oder anderer Name des Werks „Die forstlich-standörtlichen Verhältnisse Thüringens“ oder eine Folge der TLWJF-Mitteilungen.
  Suche: `"Waldgesellschaften Thüringens" Landesanstalt für Wald Jagd und Fischerei Gotha` · Kennung: `tlwjf-laufend-waldgesellschaften-thueringens`

## 4. Boden, Wasser und Kohlenstoff

- **Brown, Alice E.; Zhang, Lu; McMahon, Thomas A.; Western, Andrew W.; Vertessy, Robert A. (2005):** A review of paired catchment studies for determining changes in water yield resulting from alterations in vegetation. *Journal of Hydrology* 310(1-4): 28–61.
  DOI [10.1016/j.jhydrol.2004.12.010](<https://doi.org/10.1016/j.jhydrol.2004.12.010>)
  Hindernis: Bezahlschranke. Wofür: Weltweite Übersicht zu Abflussänderung und Erholungszeit nach Kahlschlag und Aufforstung; Zeitverlauf für die Simulation.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.jhydrol.2004.12.010.
  Suche: `Brown Zhang 2005 review paired catchment water yield` · Kennung: `brown-2005-paired-catchments-review`
- **Butzen, V.; Seeger, M.; Wirtz, S.; Huemann, M.; Mueller, C.; Casper, M.; Ries, J. B. (2014):** Quantification of Hortonian overland flow generation and soil erosion in a Central European low mountain range using rainfall experiments. *CATENA* 113: 202–212.
  DOI [10.1016/j.catena.2013.07.008](<https://doi.org/10.1016/j.catena.2013.07.008>)
  Hindernis: Bezahlschranke (Elsevier; laut OpenAlex keine freie Fassung). Wofür: Beregnungsversuche zu Oberflächenabfluss auf Wald, Wegen und Gassen im deutschen Mittelgebirge als Vergleich zu Zemke 2015.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.catena.2013.07.008; OpenAlex W2087032881 (closed).
  Suche: `Butzen 2014 Hortonian overland flow rainfall experiments low mountain range` · Kennung: `butzen-2014-hortonscher-abfluss-beregnung`
- **Croke, Jacky; Mockler, Simon; Fogarty, Peter; Takken, Ingrid (2005):** Sediment concentration changes in runoff pathways from a forest road network and the resultant spatial pattern of catchment connectivity. *Geomorphology* 68(3–4): 257–268.
  DOI [10.1016/j.geomorph.2004.11.020](<https://doi.org/10.1016/j.geomorph.2004.11.020>)
  Hindernis: Bezahlschranke (Elsevier; laut OpenAlex keine freie Fassung). Wofür: Wie weit Wegewasser unterhalb von Ausläufen fließt, bevor es versickert; Grundlage für Ausleitungsabstände.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.geomorph.2004.11.020.
  Suche: `Croke 2005 forest road network connectivity runoff pathways` · Kennung: `croke-2005-forstwege-sediment-konnektivitaet`
- **Fairfax, Emily; Whittle, Andrew (2020):** Smokey the Beaver: beaver-dammed riparian corridors stay green during wildfire throughout the western United States. *Ecological Applications* 30(8): e02225.
  DOI [10.1002/eap.2225](<https://doi.org/10.1002/eap.2225>)
  Hindernis: Bezahlschranke (Es fehlt: der Volltext mit Methode und Werten je Brand (Steckbrief fairfax-whittle-2020-biber-waldbrand beruht nur auf der Zusammenfassung). Verlagsfassung nicht frei lizenziert.). Wofür: Methode und Spannweite der Feuerresistenz von Biberkorridoren für ein mögliches Waldbrandmodul.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1002/eap.2225.
  Anmerkung: Steckbrief fairfax-whittle-2020-biber-waldbrand beruht nur auf der Zusammenfassung.
  Suche: `"Smokey the Beaver" Fairfax Whittle 2020 Ecological Applications` · Kennung: `fairfax-2020-smokey-the-beaver`
- **Forstamt Hachenburg (Landesforsten Rheinland-Pfalz) (o. J.):** Abflussmessungen am Sammelgraben vor und nach Grabenstau und Erlenpflanzung (Projekt Wasserrückhalt im Wald).
  Hindernis: nicht veröffentlicht (nur im Video erwähnt). Wofür: Prüfung der Aussage, ein Sammelgraben führe nach Grabenstau kein Wasser mehr; Wirkungsgröße für Grabenstau im Wassermodul.
  Nachweis: unbestätigt.
  Anmerkung: Titel ist Arbeitstitel. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.
  Suche: `Forstamt Hachenburg Wasserrückhalt Grabenstau Abflussmessung` · Kennung: `wald-allianz-laufend-abflussmessung-hachenburg`
- **Gebhardt, Timo; Häberle, Karl-Heinz; Matyssek, Rainer; Schulz, Christoph; Ammer, Christian (2014):** The more, the better? Water relations of Norway spruce stands after progressive thinning. *Agricultural and Forest Meteorology* 197: 235–243.
  DOI [10.1016/j.agrformet.2014.05.013](<https://doi.org/10.1016/j.agrformet.2014.05.013>)
  Hindernis: Bezahlschranke. Wofür: Begutachtete Fassung des Durchforstungsversuchs Pfeffenhausen mit längerer Messreihe; Dauer der Durchforstungswirkung auf Wasserhaushalt.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.agrformet.2014.05.013.
  Suche: `"The more, the better?" Norway spruce thinning Gebhardt` · Kennung: `gebhardt-2014-durchforstung-fichte-wasser`
- **Glenz, C.; Schlaepfer, R.; Iorgulescu, I.; Kienast, F. (2006):** Flooding tolerance of Central European tree and shrub species. *Forest Ecology and Management* 235(1–3): 1–13.
  DOI [10.1016/j.foreco.2006.05.065](<https://doi.org/10.1016/j.foreco.2006.05.065>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2006.05.065>
  Hindernis: Bezahlschranke (Elsevier). Wofür: Wie lange Fichte, Buche und andere Arten Überstau aushalten; Folgen von Grabenverschluss, Biberdamm und Rückhalt.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2006.05.065.
  Suche: `"Flooding tolerance of Central European tree and shrub species"` · Kennung: `glenz-2006-ueberflutungstoleranz-baeume`
- **Hümann, Marco; Schüler, Gebhard; Müller, Christoph; Schneider, Raimund; Johst, Margret; Caspari, Thomas (2011):** Identification of runoff processes – The impact of different forest types and soil properties on runoff formation and floods. *Journal of Hydrology* 409(3-4): 637–649.
  DOI [10.1016/j.jhydrol.2011.08.067](<https://doi.org/10.1016/j.jhydrol.2011.08.067>)
  Hindernis: Bezahlschranke. Wofür: Beregnungen in Wäldern Rheinland-Pfalz (Mittelgebirge): Abflussbildung nach Waldtyp und Boden; nächstliegende Mittelgebirgsmessung zu Thüringen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.jhydrol.2011.08.067.
  Suche: `Hümann Schüler 2011 runoff processes forest types` · Kennung: `huemann-2011-abflussprozesse-waldtypen`
- **Jones, D. A.; Wilson, C. A. M. E. (2025):** Flood performance and degradation of channel-spanning instream woody barriers over time. In: *River Flow 2024*. CRC Press, S. 990–993.
  Hindernis: Bezahlschranke (Tagungsband bei CRC Press; das Repositorium ORCA (Cardiff) führt laut Suchauszug keinen Volltext und weist automatische Abrufe ab (403).). Wofür: Haltbarkeit und nachlassender Rückhalt von Holzbarrieren über fünf Jahre.
  Nachweis: teilweise bestätigt – ORCA https://orca.cardiff.ac.uk/183365/ (nur im Suchauszug gesehen).
  Anmerkung: Zuordnung über Untersuchungsgebiet Corvedale und fünf Jahre Messdauer.
  Suche: `https://orca.cardiff.ac.uk/id/eprint/183365 von Hand öffnen` · Kennung: `jones-wilson-2025-leaky-barriers-corvedale`
- **Kempe, Stephan; Vladi, Firouz (Hrsg.) (2022):** Karst und Höhlen des Südharzes: neue und alte Forschungen in Erinnerung an Reinhard Völker (12.11.1944–19.8.2020). München: Verband der deutschen Höhlen- und Karstforscher e. V. (Abhandlungen zur Karst- und Höhlenkunde 40).
  ISSN 0179-3969 · DNB <https://d-nb.info/1254659161>
  Hindernis: nur gedruckt (Broschur, 287 S., über den VdHK). Wofür: Höhlenzahlen, Erdfalldichte und Erdfallereignisse im Südharzer Gipskarst einschließlich des Thüringer Teils; Höhlen als Lebensraum (LRT 8310) und Fledermausquartiere.
  Nachweis: verifiziert – DNB SRU https://services.dnb.de/sru/dnb (IDN 1254659161); Reihe und ISSN nach Literaturliste in Kempe et al. 2024 (https://www.vdhk.de/fileadmin/pdf/news/2024/Gips_in_D_St_Kempe.pdf).
  Suche: `"Karst und Höhlen des Südharzes" Kempe Vladi 2022 Abhandlungen Karst- und Höhlenkunde 40` · Kennung: `kempe-2022-karst-hoehlen-suedharz`
- **Kong, Xiangzhen; Ghaffar, Salman; Determann, Maria; Friese, Kurt; Jomaa, Seifeddine; Mi, Chenxi; Shatwell, Tom; Rinke, Karsten; Rode, Michael (2022):** Reservoir water quality deterioration due to deforestation emphasizes the indirect effects of global change. *Water Research*, Heft 221, 118721.
  DOI [10.1016/j.watres.2022.118721](<https://doi.org/10.1016/j.watres.2022.118721>)
  Hindernis: Bezahlschranke (Verlagsseite verweigert den Abruf (HTTP 403); keine freie Fassung gefunden). Wofür: Modellkette Waldverlust → Nährstoffexport → Trophie einer Trinkwasser-Vorsperre im Harz; Übertragbarkeit auf Thüringer Talsperren (Ohra, Schmalwasser, Leibis/Lichte) und Kennzahlen für die Simulation (Wasserleistung Talsperren-Einzugsgebiet).
  Nachweis: verifiziert – Crossref-Metadaten zu DOI 10.1016/j.watres.2022.118721; Kurzfassung EGU23-5239 (Steckbrief rode-2023-egu-talsperre-entwaldung).
  Anmerkung: Kurzfassung ist frei und ausgewertet; der Artikel liefert Zahlen zu Nährstoffflüssen je Waldverlustszenario.
  Suche: `Kong Rode 2022 Water Research 221 118721 deforestation reservoir water quality` · Kennung: `kong-2022-talsperre-entwaldung-wasserqualitaet`
- **La Marche, Jonathan L.; Lettenmaier, Dennis P. (2001):** Effects of forest roads on flood flows in the Deschutes River, Washington. *Earth Surface Processes and Landforms* 26: 115–134.
  DOI [10.1002/1096-9837(200102)26:2<115::AID-ESP166>3.0.CO;2-O](<https://doi.org/10.1002/1096-9837(200102)26:2<115::AID-ESP166>3.0.CO;2-O>)
  Hindernis: Bezahlschranke (Wiley). Wofür: Modellierte Zunahme von Jahres- und 10-jährlichen Hochwassern durch Forstwege (bisher nur sekundär: +2,2–9,5 % bzw. +2,9–12,2 %).
  Nachweis: verifiziert – Crossref-Suche, DOI 10.1002/1096-9837(200102)26:2<115::aid-esp166>3.0.co;2-o.
  Suche: `La Marche Lettenmaier 2001 forest roads flood flows Deschutes` · Kennung: `lamarche-lettenmaier-2001-forstwege-hochwasser`
- **Niedersächsische Landesforsten (NLF) (o. J.):** Bodenschutzmerkblatt der Niedersächsischen Landesforsten (Titel und Jahr nicht ermittelt).
  Hindernis: nicht veröffentlicht (Betriebsinterne Vorgabe; im Netz nicht gefunden, nur in der LÖWE-Bilanz 2016 erwähnt). Wofür: Höchste tolerierbare Spurtiefe je der vier Befahrungsrisikostufen und Abbruchregeln im Landeswald Niedersachsen; Vorlage für Befahrbarkeitsklassen und Abbruchwahrscheinlichkeit in der Simulation (Eintrag verfahren/feinerschliessung-richtlinien-laendervergleich).
  Nachweis: teilweise bestätigt – Erwähnt in: Niedersächsische Landesforsten (2016), 25 Jahre ökologische Waldentwicklung, Aus dem Walde Heft 60, S. 15 und S. 67, https://www.ml.niedersachsen.de/download/109760/.
  Anmerkung: Ebenda genannt: Merkblatt zur Vermeidung von Wasserschäden im Bergland.
  Suche: `Niedersächsische Landesforsten Bodenschutzmerkblatt Risikostufen Spurtiefe Befahrungsrisikokarte` · Kennung: `nlf-bodenschutzmerkblatt-befahrung`
- **Pickering, Catherine Marina; Hill, Wendy; Newsome, David; Leung, Yu-Fai (2010):** Comparing hiking, mountain biking and horse riding impacts on vegetation and soils in Australia and the United States of America. *Journal of Environmental Management* 91(3): 551–562.
  DOI [10.1016/j.jenvman.2009.09.025](<https://doi.org/10.1016/j.jenvman.2009.09.025>) · Fundort <https://doi.org/10.1016/j.jenvman.2009.09.025>
  Hindernis: Bezahlschranke (Elsevier, kein freier Volltext gefunden). Wofür: Vergleich der Trittschäden durch Wandern, Mountainbiken und Reiten; Grundlage für unterschiedliche Abnutzungsraten je Nutzerart im Spiel.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.jenvman.2009.09.025.
  Suche: `"Comparing hiking, mountain biking and horse riding impacts on vegetation and soils"` · Kennung: `pickering-2010-wandern-mtb-reiten-vergleich`
- **Reichardt, M. (2002):** Bodenschäden durch Forstmaschinen: Erfassung von natürlichen Regenerationsprozessen auf einer befahrenen Fläche.
  Hindernis: nicht veröffentlicht (Abschlussarbeit, nicht im Handel; ggf. über die Universität Trier). Wofür: Primärwerte zur Minderung der Versickerung nach einer und fünf Überfahrten (−26 % / −58 %, bisher nur sekundär).
  Nachweis: teilweise bestätigt – Literaturverzeichnis in Müller 2024, Mitteilungen FAWF Nr. 90/23 (https://repository.publisso.de/resource/frl:6483926/data); Vorname nicht ermittelt.
  Suche: `Reichardt 2002 Bodenschäden Forstmaschinen Regenerationsprozesse befahrene Fläche Trier` · Kennung: `reichardt-2002-bodenschaeden-forstmaschinen-trier`
- **Sohn, Julia A.; Saha, Somidh; Bauhus, Jürgen (2016):** Potential of forest thinning to mitigate drought stress: A meta-analysis. *Forest Ecology and Management* 380: 261–273.
  DOI [10.1016/j.foreco.2016.07.046](<https://doi.org/10.1016/j.foreco.2016.07.046>)
  Hindernis: Bezahlschranke. Wofür: Wie lange und wie stark Durchforstung Wasserversorgung und Trockenresistenz verbessert; Abklingzeit für die Simulation.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2016.07.046.
  Suche: `Sohn Saha Bauhus 2016 thinning drought meta-analysis` · Kennung: `sohn-2016-durchforstung-trockenstress-metaanalyse`
- **Sächsisches Staatsministerium für Energie, Klimaschutz, Umwelt und Landwirtschaft (SMEKUL) (2021):** Erlass zu Rückegassenabständen im Landeswald – Umstellung auf einen einheitlichen Gassenabstand von 40 Metern (m) vom 15. Januar 2021 (Az.: 36-8533/2/12).
  Hindernis: nicht veröffentlicht (Nicht frei veröffentlicht gefunden; ein Folgeerlass von 2024 liegt in einem zugangsgeschützten Bereich von natur.sachsen.de). Wofür: Wortlaut, Begründung und Ausnahmen der 40-m-Regel im sächsischen Landeswald als Vergleich für Thüringen (Eintrag verfahren/feinerschliessung-richtlinien-laendervergleich).
  Nachweis: teilweise bestätigt – Titel, Datum und Aktenzeichen aus dem Suchmaschinen-Auszug des Folgeerlasses „Rückegassenabstand bei Artenschutzmaßnahmen“ (2024), https://www.natur.sachsen.de/extranet/birkhuhnschutz/SMEKUL-Erlass_Rueckegassenabstand-bei-Artenschutzmassnahmen_240920.pdf (zugangsgeschützt, nicht gelesen).
  Anmerkung: Dazu der Folgeerlass von 2024 zu Ausnahmen bei Artenschutzmaßnahmen (z. B. Birkhuhn), ebenfalls nicht gelesen.
  Suche: `"Rückegassenabständen im Landeswald" Erlass 2021 SMEKUL 40 Meter 36-8533/2/12` · Kennung: `smekul-2021-erlass-rueckegassenabstand-40m`
- **Wahren, A.; Schwärzel, K.; Feger, K.-H. (2012):** Potentials and limitations of natural flood retention by forested land in headwater catchments: evidence from experimental and model studies. *Journal of Flood Risk Management* 5(4): 321–335.
  DOI [10.1111/j.1753-318X.2012.01152.x](<https://doi.org/10.1111/j.1753-318X.2012.01152.x>)
  Hindernis: Bezahlschranke (Wiley; laut OpenAlex keine freie Fassung (25.12.2026)). Wofür: Zusammenfassung von Messung und Modell zur Grenze des Hochwasserrückhalts durch Wald im Erzgebirge nach 2002.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1753-318x.2012.01152.x.
  Suche: `Wahren Schwärzel Feger 2012 natural flood retention forested headwater` · Kennung: `wahren-2012-hochwasserrueckhalt-wald`
- **Westbrook, Cherie J.; Ronnquist, Amanda; Bedard-Haughn, Angela (2020):** Hydrological functioning of a beaver dam sequence and regional dam persistence during an extreme rainstorm. *Hydrological Processes* 34(18): 3726–3737.
  DOI [10.1002/hyp.13828](<https://doi.org/10.1002/hyp.13828>) · ISSN 0885-6087 · Fundort <https://doi.org/10.1002/hyp.13828>
  Hindernis: Bezahlschranke (Wiley, nur über Lizenz). Wofür: Verhalten von Biberdämmen bei Extremniederschlag (Gegenposition zum Hochwasserrückhalt).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1002/hyp.13828.
  Anmerkung: Im Faktencheck nur die Zusammenfassung gelesen.
  Suche: `"Hydrological functioning of a beaver dam sequence and regional dam persistence during an extreme rainstorm" Westbrook 2020 doi:10.1002/hyp.13828` · Kennung: `westbrook-2020-biberdaemme-starkregen`
- **Wullschleger, Stan D.; Meinzer, Frederick C.; Vertessy, Robert A. (1998):** A review of whole-plant water use studies in trees. *Tree Physiology* 18(8-9): 499–512.
  DOI [10.1093/treephys/18.8-9.499](<https://doi.org/10.1093/treephys/18.8-9.499>) · ISSN 0829-318X · Fundort <https://doi.org/10.1093/treephys/18.8-9.499>
  Hindernis: Bezahlschranke (Verlagsartikel ohne freie Fassung gefunden). Wofür: Übersicht gemessener Tageswasserverbräuche einzelner Bäume (Liter je Baum und Tag) nach Art und Größe; Maßstab für Praxisangaben wie „Birke über 100 l, Buche 30–40 l am Tag“ (Faktencheck FC-AB06).
  Nachweis: verifiziert – Crossref DOI 10.1093/treephys/18.8-9.499 (Autoren, Band, Heft, Seiten, ISSN).
  Suche: `"A review of whole-plant water use studies in trees" Tree Physiology 18 1998 499` · Kennung: `wullschleger-1998-baumwasserverbrauch-review`
- **Ziegler, A. D.; Negishi, J. N.; Sidle, R. C.; Gomi, T.; Noguchi, S.; Nik, A. R. (2007):** Persistence of road runoff generation in a logged catchment in Peninsular Malaysia. *Earth Surface Processes and Landforms* 32: 1947–1970.
  DOI [10.1002/esp.1508](<https://doi.org/10.1002/esp.1508>)
  Hindernis: Bezahlschranke (Wiley; laut OpenAlex keine freie Fassung). Wofür: Messungen zur Erholung der Wasserleitfähigkeit aufgelassener Wege und Gassen über Jahrzehnte (bisher nur sekundär).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1002/esp.1508; OpenAlex W2093352980 (closed).
  Suche: `Ziegler 2007 persistence road runoff logged catchment Malaysia` · Kennung: `ziegler-2007-wegeabfluss-malaysia`

## 5. Störungen: Käfer, Sturm, Dürre, Klima

- **Altenkirch, Wolfgang (Hrsg.) (2002):** Waldschutz auf ökologischer Grundlage. Stuttgart (Hohenheim): Ulmer.
  ISBN 978-3-8001-3684-1 · DNB <https://d-nb.info/965082490> · Fundort <https://d-nb.info/965082490>
  Hindernis: nur gedruckt (gedrucktes Lehrbuch, 434 S., ggf. antiquarisch). Wofür: Schwellenwerte und Kritische Zahlen der forstlichen Schadinsekten.
  Nachweis: verifiziert – DNB https://d-nb.info/965082490.
  Anmerkung: DNB: „Hrsg. W. Altenkirch ... Unter Mitarb. von H. Bogenschütz ...“. Die bisherigen Mitautoren Majunke und Ohnesorge sind im DNB-Datensatz nicht aufgeführt (Titelblatt prüfen).
  Suche: `"Waldschutz auf ökologischer Grundlage" Altenkirch Ulmer 2002 ISBN 9783800136841` · Kennung: `altenkirch-2002-waldschutz`
- **Annila, E. (1969):** Influence of temperature upon the development and voltinism of Ips typographus L. (Coleoptera, Scolytidae). *Annales Zoologici Fennici* 6: 161 ff.
  Hindernis: Bezahlschranke (Laut Zeitschriftenseite (https://www.annzool.net/AnZF_allVolumes.php) bei JSTOR ab Band 1; freie PDF der Zeitschrift erst ab Band 15 (1978).). Wofür: Temperatur- und Schwärmschwellen des Buchdruckers im Original.
  Nachweis: teilweise bestätigt – Literaturlisten laut Crossref https://api.crossref.org/works/10.1046/j.1365-2311.1999.00175.x und https://api.crossref.org/works/10.1111/j.1439-0418.2006.01123.x.
  Anmerkung: Nur sekundär belegt (Band 6, Anfangsseite 161); Endseite, Heft und Vorname nicht ermittelt.
  Suche: `"Influence of temperature upon the development and voltinism of Ips typographus" Annila 1969 Annales Zoologici Fennici 6` · Kennung: `annila-1969-temperatur-voltinismus-buchdrucker`
- **Apel, Karl-Heinz (1986):** Zur Biologie, Ökologie und zum Massenwechsel von Phaenops cyanea F., Ph. formaneki Jacob. und Melanophila acuminata Deg. (Coleoptera, Buprestidae). Dissertation, Akademie der Landwirtschaftswissenschaften der DDR, Berlin (Diss. A).
  DNB <https://d-nb.info/920324193> · Fundort <https://d-nb.info/920324193>
  Hindernis: nur gedruckt (ungedruckte Dissertation („Nicht für den Austausch“), nur in wenigen Bibliotheken). Wofür: Biologie und Massenwechsel des Blauen Kiefernprachtkäfers.
  Nachweis: verifiziert – DNB https://d-nb.info/920324193.
  Anmerkung: Bisher als Eberswalder Dissertation geführt; laut DNB Diss. A der Akademie der Landwirtschaftswissenschaften der DDR, Berlin 1986.
  Suche: `"Zur Biologie, Ökologie und zum Massenwechsel von Phaenops cyanea" Apel 1986 Dissertation` · Kennung: `apel-1986-phaenops-dissertation`
- **Beier, Christian; Ziegler, Katrin; Paeth, Heiko; Pinto, Joaquim G.; Sieck, Kevin; Buntemeyer, Lars; Geyer, Beate; Xoplaki, Elena; Espitia, Edgar; Braun, Christoph; Ehmele, Florian; Feldmann, Hendrik; Kadow, Christopher; Trachte, Katja (2026):** NUKLEUS—A First Convection-Permitting Multimodel Ensemble for Germany: Assessment of Future Changes in Temperature and Precipitation Extremes. *Journal of Climate* 39(21): 6145–6168.
  DOI [10.1175/JCLI-D-25-0613.1](<https://doi.org/10.1175/JCLI-D-25-0613.1>) · ISSN 0894-8755 · Fundort <https://journals.ametsoc.org/view/journals/clim/39/21/JCLI-D-25-0613.1.xml>
  Hindernis: Bezahlschranke (OpenAlex: oa_status closed, keine freie Fassung; Verlagsseite lieferte beim Prüfabruf HTTP 403). Wofür: Zukunftssignale (+2 K und +3 K, SSP3-7.0) der 3-km-Simulationen NUKLEUS für Temperatur- und Niederschlagsextreme, u. a. in der Pilotregion Thüringen/Sachsen/Sachsen-Anhalt; einzige konvektionserlaubende CMIP6-Projektion mit Thüringen-Bezug.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1175/JCLI-D-25-0613.1; OpenAlex https://api.openalex.org/works/doi:10.1175/JCLI-D-25-0613.1.
  Anmerkung: Im Preprint Braun u. a. 2026 (egusphere-2026-2517) noch als „under review“ zitiert.
  Suche: `"NUKLEUS" "Convection-Permitting Multimodel Ensemble for Germany" Beier 2026 Journal of Climate` · Kennung: `beier-2026-nukleus-zukunft-extreme`
- **DDR-Behörden (Bundesarchiv, Bestand DC 14) (o. J.):** Umfang der Sturmschäden an den Waldbeständen der DDR (BArch DC 14/708).
  Hindernis: nicht veröffentlicht. Wofür: Schadholz des Orkans vom November 1972, möglichst nach Bezirken.
  Nachweis: unbestätigt.
  Anmerkung: Nur aus einem Suchauszug bekannt; Laufzeit der Akte nicht geprüft. Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.
  Suche: `invenio Bundesarchiv „DC 14/708“` · Kennung: `bundesarchiv-dc14-708-sturmschaeden-ddr`
- **Dieter, Matthias (2001):** Land expectation values for spruce and beech calculated with Monte Carlo modelling techniques. *Forest Policy and Economics* 2(2): 157–166.
  DOI [10.1016/s1389-9341(01)00045-4](<https://doi.org/10.1016/s1389-9341(01)00045-4>) · Fundort <https://doi.org/10.1016/s1389-9341(01)00045-4>
  Hindernis: Bezahlschranke (Verlag; laut OpenAlex keine freie Fassung). Wofür: Herkunft des Faktors 0,5 auf den erntekostenfreien Erlös bei Kalamitäten; bisher nur nach woodValuationDE.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/s1389-9341(01)00045-4.
  Suche: `"Land expectation values for spruce and beech calculated with Monte Carlo modelling techniques" Dieter 2001` · Kennung: `dieter-2001-bodenertragswerte-risiko`
- **Faccoli, Massimo; Bernardinelli, Iris (2011):** Breeding performance of the second generation in some bivoltine populations of Ips typographus (Coleoptera Curculionidae) in the south-eastern Alps. *Journal of Pest Science* 84(1): 15-23.
  DOI [10.1007/s10340-010-0320-7](<https://doi.org/10.1007/s10340-010-0320-7>) · ISSN 1612-4758 · Fundort <https://doi.org/10.1007/s10340-010-0320-7>
  Hindernis: Bezahlschranke (Verlagsseite schließt automatische Abrufe aus; nicht gelesen). Wofür: Vermehrung der zweiten Generation im Vergleich zur ersten.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10340-010-0320-7.
  Anmerkung: Online erschienen 2010, Heft 2011.
  Suche: `"Breeding performance of the second generation in some bivoltine populations of Ips typographus (Coleoptera Curculionidae) in the south-eastern Alps" Faccoli 2011` · Kennung: `faccoli-2011-zweite-generation-alpen`
- **Franić, Iva; Prospero, Simone; Hartmann, Martin; Allan, Eric; Auger-Rozenberg, Marie-Anne; Grünwald, Niklaus J.; Kenis, Marc; Roques, Alain; Schneider, Salome; Sniezko, Richard; Williams, Wyatt; Eschen, René (2019):** Are traded forest tree seeds a potential source of nonnative pests? *Ecological Applications* 29(7): e01971.
  DOI [10.1002/eap.1971](<https://doi.org/10.1002/eap.1971>) · ISSN 1051-0761 · Fundort <https://doi.org/10.1002/eap.1971>
  Hindernis: Bezahlschranke (Verlagsfassung nur mit Lizenz; Repositoriumsfassung (BORIS Bern) beim Abruf nicht erreichbar (HTTP 503)). Wofür: Tabellen zu Insekten- und Pilzbefall je Saatgutpartie und Baumart prüfen (Faktencheck FC-I25; Risiko eingeschleppter Schaderreger bei Saatgutimport im Ereignismodul).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1002/eap.1971.
  Suche: `"Are traded forest tree seeds a potential source of nonnative pests?" Franić 2019` · Kennung: `franic-2019-saatgut-schaderreger`
- **Freistaat Thüringen, Forstverwaltung (o. J.):** Thüringer Waldzustands- und Waldschutzberichte für die Jahre 2003 bis 2006.
  Hindernis: Zugang ungeklärt (Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.). Wofür: Regionale Verteilung der Käfer- und Trockenschäden nach dem Sommer 2003.
  Nachweis: unbestätigt.
  Suche: `Archiv des Forstlichen Forschungs- und Kompetenzzentrums Gotha` · Kennung: `tlwjf-2004-waldzustandsbericht-2003-th`
- **Hedgren, Per Olof; Schroeder, Leif Martin (2004):** Reproductive success of the spruce bark beetle Ips typographus (L.) and occurrence of associated species: a comparison between standing beetle-killed trees and cut trees. *Forest Ecology and Management* 203(1-3): 241-250.
  DOI [10.1016/j.foreco.2004.07.055](<https://doi.org/10.1016/j.foreco.2004.07.055>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2004.07.055>
  Hindernis: Bezahlschranke (Es fehlt: der Volltext mit Methode, Tabellen und Streuungsmaßen (Steckbrief hedgren-2004-reproduktion-stehend-gefaellt beruht nur auf der Kurzfassung). Zugang nur über Verlag oder Bibliothekslizenz.). Wofür: Töchter je Mutter in stehenden und gefällten Fichten.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2004.07.055.
  Suche: `"Reproductive success of the spruce bark beetle Ips typographus (L.) and occurrence of associated species: a comparison between standing beetle-killed trees and cut trees" Hedgren 2004` · Kennung: `hedgren-2004-reproduktion-stehend-gefaellt`
- **Huff, Tobias (2015):** Natur und Industrie im Sozialismus: Eine Umweltgeschichte der DDR. Göttingen: Vandenhoeck & Ruprecht.
  ISBN 978-3-525-31717-4 · DNB <https://d-nb.info/106337457X>
  Hindernis: Bezahlschranke (Verlagsbuch, E-Book über den Verlag kostenpflichtig). Wofür: Waldschäden durch Immissionen und die verdeckte Waldsterbens-Debatte in der DDR (Bezirke Erfurt, Gera, Suhl): Erhebungen vor 1987, Geheimhaltung, Rauchschadzonen; für den Eintrag ereignis-immissionsschaeden-waldsterben-1989.
  Nachweis: verifiziert – DNB-Katalog IDN 106337457X (https://d-nb.info/106337457X).
  Anmerkung: Zugleich Dissertation Freiburg 2012 unter dem Titel „Hinter vorgehaltener Hand – Debatten über Wald und Umwelt in der DDR“ (laut DNB).
  Suche: `Huff "Natur und Industrie im Sozialismus" 2015 Vandenhoeck` · Kennung: `huff-2015-natur-industrie-sozialismus`
- **Indermühle, Martin; Raetz, P.; Volz, R. (2005):** LOTHAR – Ursächliche Zusammenhänge und Risikoentwicklung: Synthese des Teilprogramms 6. Bundesamt für Umwelt, Wald und Landschaft (BUWAL). Bern: BUWAL. (Umwelt-Materialien Nr. 184: Wald).
  DNB <https://d-nb.info/975335227> · Fundort <https://d-nb.info/975335227>
  Hindernis: nur gedruckt (DNB verzeichnet eine gedruckte Ausgabe (kartoniert, 20 Franken); Vollbericht online nicht gefunden. Bibliothek, Fernleihe oder Anfrage beim BAFU.). Wofür: Zahlen zum Sturmschadenvergleich Plenterwald gegen gleichförmige Bestände nach Lothar (bisher nur die Kurzfassung gelesen).
  Nachweis: verifiziert – DNB-Katalog (SRU-Abfrage) https://d-nb.info/975335227.
  Anmerkung: DNB nennt als Verfasser „Martin Indermühle ...“; Mitautoren Raetz und Volz laut Faktencheck-Bericht, Vornamen nicht bestätigt. Kurzfassung bei waldwissen.net bereits ausgewertet.
  Suche: `"LOTHAR" "Ursächliche Zusammenhänge und Risikoentwicklung" Umwelt-Materialien 184 BUWAL 2005` · Kennung: `indermuehle-2005-lothar-ursaechliche-zusammenhaenge`
- **Kautz, Markus; Schopf, Reinhard; Ohser, Joachim (2013):** The “sun-effect”: microclimatic alterations predispose forest edges to bark beetle infestations. *European Journal of Forest Research* 132(3): 453-465.
  DOI [10.1007/s10342-013-0685-2](<https://doi.org/10.1007/s10342-013-0685-2>) · ISSN 1612-4669 · Fundort <https://doi.org/10.1007/s10342-013-0685-2>
  Hindernis: Bezahlschranke (nur über Verlag/Bibliothekslizenz). Wofür: Einfluss von Bestandesrändern und Einstrahlung auf den Buchdruckerbefall.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10342-013-0685-2.
  Anmerkung: Auswahl nach Thema (Ränder, Einstrahlung); nicht zu verwechseln mit der Dissertation Kautz 2013 (Steckbrief kautz-2013-dissertation-ausbreitung). Benötigt wird der Artikel selbst (DOI 10.1007/s10342-013-0685-2), nicht das einseitige Erratum (DOI 10.1007/s10342-013-0686-1).
  Suche: `"The “sun-effect”: microclimatic alterations predispose forest edges to bark beetle infestations" Kautz 2013` · Kennung: `kautz-2013-sun-effect`
- **Kohnle, Ulrich; Lenk, Elke; Freyler, Klaus; Keller, Oswald (2014):** Alter Wein in neuen Schläuchen? H/D-Wert und Schäden durch Schnee auf Kiefern- und Birken-Versuchsflächen. *AFZ-DerWald*, Heft 4/2014: 12-15.
  freie Fassung <https://www.waldwissen.net/de/waldwirtschaft/schadensmanagement/wind-schnee-und-eis/schneeschaeden-auf-versuchsflaechen>
  Hindernis: Bezahlschranke (Es fehlt: die Langfassung in AFZ-DerWald 4/2014, S. 12–15 (Steckbrief kohnle-2014-hd-wert-schnee beruht auf der gekürzten Online-Fassung). Langfassung nur über Abonnement oder Bibliothek.). Wofür: H/D-Klassengrenzen und Schadanteile beim Schneebruch aus der Langfassung.
  Nachweis: teilweise bestätigt – waldwissen.net https://www.waldwissen.net/de/waldwirtschaft/schadensmanagement/wind-schnee-und-eis/schneeschaeden-auf-versuchsflaechen (Steckbrief kohnle-2014-hd-wert-schnee).
  Anmerkung: Steckbrief kohnle-2014-hd-wert-schnee beruht nur auf der gekürzten Online-Fassung; gebraucht wird die AFZ-Langfassung. Jahrgang (Band) der AFZ nicht bestätigt; url_frei ist die Kurzfassung.
  Suche: `"H/D-Wert und Schäden durch Schnee" Kohnle AFZ-DerWald 2014` · Kennung: `kohnle-2014-hd-wert-schnee`
- **Komonen, A.; Schroeder, L. M.; Weslien, J. (2011):** Ips typographus population development after a severe storm in a nature reserve in southern Sweden. *Journal of Applied Entomology* 135(1-2): 132-141.
  DOI [10.1111/j.1439-0418.2010.01520.x](<https://doi.org/10.1111/j.1439-0418.2010.01520.x>) · ISSN 0931-2048 · Fundort <https://doi.org/10.1111/j.1439-0418.2010.01520.x>
  Hindernis: Bezahlschranke (Es fehlt: der Volltext mit Methode, Tabellen und Streuungsmaßen (Steckbrief komonen-2011-populationsentwicklung-sturm beruht nur auf der Kurzfassung). Zugang nur über Verlag oder Bibliothekslizenz.). Wofür: Käfer je m² Rinde in Sturmholz und stehenden Bäumen; Brutwert von Sturmholz.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1439-0418.2010.01520.x.
  Suche: `"Ips typographus population development after a severe storm in a nature reserve in southern Sweden" Komonen 2011` · Kennung: `komonen-2011-populationsentwicklung-sturm`
- **Kärvemo, Simon; Rogell, Björn; Schroeder, Martin (2014):** Dynamics of spruce bark beetle infestation spots: Importance of local population size and landscape characteristics after a storm disturbance. *Forest Ecology and Management* 334: 232-240.
  DOI [10.1016/j.foreco.2014.09.011](<https://doi.org/10.1016/j.foreco.2014.09.011>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2014.09.011>
  Hindernis: Bezahlschranke (nur über Verlag/Bibliothekslizenz; bisher nur Kurzfassung gelesen). Wofür: Wachstum der Nester nach Sturm; wie viel Sturmholz wie viele stehende Bäume kostet.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2014.09.011.
  Suche: `"Dynamics of spruce bark beetle infestation spots: Importance of local population size and landscape characteristics after a storm disturbance" Kärvemo 2014` · Kennung: `kaervemo-2014-nester-nach-sturm`
- **Lobinger (1998):** Veröffentlichung zu Eichenausfällen nach Kombinationsfraß von Schwammspinner und Eichenwickler 1993 in Franken (Titel nicht ermittelt).
  Hindernis: Zugang ungeklärt (Titel, Zeitschrift und Zugang nicht ermittelt; vermutlich LWF-Bericht oder Forstzeitschrift. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Ausfallraten der Eiche auf sechs Beobachtungsflächen nach Kombinationsfraß (22–77 %) im Original prüfen; Grundlage für ein Kombinationsfraß-Ereignis im Spiel (FC-V02).
  Nachweis: unbestätigt.
  Anmerkung: Nur als Zitat „nach Lobinger 1998“ in lemme-2026-eichenkronen-2027 belegt; Vorname nicht ermittelt.
  Suche: `Lobinger 1998 Schwammspinner Eichenwickler Absterben Eiche Franken LWF` · Kennung: `lobinger-1998-schwammspinner-eichenausfall`
- **Ministerium für Land-, Forst- und Nahrungsgüterwirtschaft der DDR (Bundesarchiv, Bestand DK 1) (o. J.):** Windbruch und Sturmschäden, Band 4 (BArch DK 1/12943), 1972–1974.
  Hindernis: nicht veröffentlicht. Wofür: Schadholz des Orkans vom November 1972, möglichst nach Bezirken.
  Nachweis: unbestätigt.
  Anmerkung: Nur aus einem Suchauszug bekannt. Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.
  Suche: `invenio Bundesarchiv „DK 1/12943“` · Kennung: `bundesarchiv-dk1-12943-windbruch`
- **Pfauch, Wolfgang (Hrsg.) (1999):** Die Orkankatastrophe und Borkenkäferkalamität im Thüringer Wald 1946 bis 1945 - 50 Jahre danach. Thüringer Forstverein e. V. Erfurt: Thüringer Forstverein. S. 168 S.
  DNB <https://d-nb.info/957124988>
  Hindernis: nur gedruckt (Vereinsschrift, kein Digitalisat gefunden). Wofür: Rückblick 50 Jahre nach der Nachkriegskalamität: Entwicklung der Wiederaufforstungen, Zeitzeugenberichte, Lehren; Ergänzung zu Schreiber et al. 1996.
  Nachweis: verifiziert – DNB-Katalog IDN 957124988 (https://d-nb.info/957124988).
  Anmerkung: Titel wörtlich nach DNB, dort „1946 bis 1945“ (offensichtlicher Katalogfehler, gemeint wohl 1946 bis 1949 oder 1956). Redaktion laut DNB W. Pfauch und Michael Kolbe.
  Suche: `"Orkankatastrophe und Borkenkäferkalamität im Thüringer Wald" "50 Jahre danach" Thüringer Forstverein 1999` · Kennung: `pfauch-1999-orkankatastrophe-50-jahre-danach`
- **Rottmann, Michael (1985):** Schneebruchschäden in Nadelholzbeständen: Beiträge zur Beurteilung der Schneebruchgefährdung, zur Schadensvorbeugung und zur Behandlung schneegeschädigter Nadelholzbestände. Frankfurt am Main: Sauerländer. V, 159 S.
  ISBN 3-7939-0680-9 · DNB <https://d-nb.info/860022951> · Fundort <https://d-nb.info/860022951>
  Hindernis: nur gedruckt (Buch 1985, keine freie Online-Fassung gefunden). Wofür: Standardwerk zur Schneebruchgefährdung (Höhenlage, Exposition, Bestandesmerkmale) und zur Behandlung geschädigter Bestände; Grundlage für Gefährdungsfunktion und Folgeschäden im Ereignismodul Schneebruch; vielfach zitiert (u. a. Nykänen 1997, Müller 2002).
  Nachweis: verifiziert – DNB SRU-Katalog, IDN 860022951 (https://d-nb.info/860022951).
  Suche: `Rottmann 1985 "Schneebruchschäden in Nadelholzbeständen" Sauerländer` · Kennung: `rottmann-1985-schneebruchschaeden-nadelholz`
- **Sakai, Akira; Larcher, Walter (1987):** Frost Survival of Plants. Berlin, Heidelberg: Springer. (Ecological Studies).
  DOI [10.1007/978-3-642-71745-1](<https://doi.org/10.1007/978-3-642-71745-1>) · ISBN 978-3-642-71747-5 · ISSN 0070-8356 · Fundort <https://doi.org/10.1007/978-3-642-71745-1>
  Hindernis: Bezahlschranke (Springer-Buch, Kapitel kostenpflichtig; keine freie Fassung gefunden). Wofür: Kritische Temperaturen (LT50) frisch ausgetriebener Triebe und Nadeln von Fichte, Weißtanne und Douglasie nach dem Austrieb; in den frei gelesenen Quellen nur für Laubbäume belegt (Spätfrostschwelle je Baumart für den Tagesschritt).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/978-3-642-71745-1 (Titel, Autoren, Verlag, Jahr, ISBN, ISSN der Reihe).
  Suche: `Sakai Larcher 1987 "Frost Survival of Plants" Ecological Studies Springer` · Kennung: `sakai-1987-frost-survival`
- **Sangüesa-Barreda, G.; Di Filippo, A.; Piovesan, G.; Rozas, V.; Di Fiore, L.; García-Hidalgo, M.; García-Cervigón, A. I.; Muñoz-Garachana, D.; Baliva, M.; Olano, J. M. (2021):** Warmer springs have increased the frequency and extension of late-frost defoliations in southern European beech forests. *Science of the Total Environment*.
  Hindernis: Bezahlschranke. Wofür: Häufigkeit von Spätfrost-Entlaubungen der Buche nach Höhenlage.
  Nachweis: teilweise bestätigt – Literaturverzeichnis in Meyer u. a. 2023, https://bg.copernicus.org/preprints/bg-2023-139/bg-2023-139.pdf.
  Suche: `doi 10.1016/j.scitotenv.2021.145860` · Kennung: `sangueesa-barreda-2021-late-frost-beech`
- **Sjöström, Johan; Plathner, Frida Vermina; Granström, Anders (2019):** Wildfire ignition from forestry machines in boreal Sweden. *International Journal of Wildland Fire* 28(9): 666–677.
  DOI [10.1071/WF18229](<https://doi.org/10.1071/WF18229>) · ISSN 1049-8001 · Fundort <https://connectsci.au/wf/article/28/9/666/21476/Wildfire-ignition-from-forestry-machines-in-boreal>
  Hindernis: Bezahlschranke (Volltext beim Verlag nur gegen Gebühr; Zusammenfassung frei). Wofür: Häufigkeit und Ursachen von Bränden, die Forstmaschinen auslösen, als Ersatzgröße für das Brandrisiko von Holzernte bei Trockenheit (Faktencheck FC-K07); prüfen, ob auch Brände der Maschinen selbst behandelt werden.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1071/WF18229 und Verlagsseite https://connectsci.au/wf/article/28/9/666/21476/Wildfire-ignition-from-forestry-machines-in-boreal.
  Anmerkung: Zusammenfassung gelesen: geschätzt 330–480 Zündungen im Jahr in Schweden, meist Funken beim Bodenbearbeiten auf Steinen.
  Suche: `"Wildfire ignition from forestry machines in boreal Sweden" Sjöström 2019` · Kennung: `sjoestroem-2019-waldbrand-forstmaschinen`
- **Stříbrská, B.; Hradecký, J.; Čepl, J.; Tomášková, I.; Jakuš, R.; Modlinger, R.; Netherer, S.; Jirošová, A. (2022):** Forest margins provide favourable microclimatic niches to swarming bark beetles, but Norway spruce trees were not attacked by Ips typographus shortly after edge creation in a field experiment. *Forest Ecology and Management* 506: 119950.
  DOI [10.1016/j.foreco.2021.119950](<https://doi.org/10.1016/j.foreco.2021.119950>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2021.119950>
  Hindernis: Bezahlschranke (Es fehlt: der Volltext mit Methode, Tabellen und Streuungsmaßen (Steckbrief stribrska-2022-frische-raender beruht nur auf der Kurzfassung). Zugang nur über Verlag oder Bibliothekslizenz.). Wofür: Rindentemperatur am frischen Rand gegen Bestandesinneres.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2021.119950.
  Suche: `"Forest margins provide favourable microclimatic niches to swarming bark beetles, but Norway spruce trees were not attacked by Ips typographus shortly after edge creation in a field experiment" Stříbrská 2022` · Kennung: `stribrska-2022-frische-raender`
- **Thüringer Ministerium für Landwirtschaft, Naturschutz und Umwelt (TMLNU) (2008):** Forstbericht 2007. Erfurt. (Forstbericht Freistaat Thüringen).
  Fundort <https://d-nb.info/983140200>
  Hindernis: nur gedruckt (online nicht auffindbar; DNB führt die Reihe ab 2003). Wofür: amtliche Schadholzmenge nach Sturm Kyrill in Thüringen.
  Nachweis: teilweise bestätigt – DNB (Reihe) https://d-nb.info/983140200.
  Anmerkung: Nur die Reihe „Forstbericht Freistaat Thüringen“ (TMLNU, Erfurt 2003-) ist in der DNB nachgewiesen; der Einzelband 2007 und sein Erscheinungsjahr wurden nicht bestätigt.
  Suche: `"Forstbericht" 2007 Freistaat Thüringen Ministerium für Landwirtschaft, Naturschutz und Umwelt Erfurt` · Kennung: `tmlnu-2008-forstbericht-2007`
- **Wald-Allianz (2026):** Waldökosystembericht 2026.
  Hindernis: Zugang ungeklärt (Volltext bisher nicht auffindbar; vorgestellt am 23.11.2026 in der Bundespressekonferenz. Websuche am 25.12.2026 fand nur Presseberichte. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Herkunft der Aussage „0,6–1 °C kühler je 10 m Baumhöhe“ (Satellitenauswertung zu Vitalität und Bestandesklima).
  Nachweis: teilweise bestätigt – Bericht über die Vorstellung bei ZDFheute (23.11.2026) https://www.zdfheute.de/panorama/wald-hitze-duerre-deutschland-waldoekosystembericht-100.html.
  Anmerkung: Existenz nur über Presseberichterstattung belegt; genauer Titel, Autoren und Fundort des Berichts nicht ermittelt. Die Wald-Allianz versteht sich als Netzwerk für sozialökologische Waldbewirtschaftung.
  Suche: `"Waldökosystembericht" Wald-Allianz 2026` · Kennung: `wald-allianz-2026-waldoekosystembericht`
- **Weslien, Jan; Öhrn, Petter; Rosenberg, Olle; Schroeder, Martin (2024):** Effects of sanitation logging in winter on the Eurasian spruce bark beetle and predatory long-legged flies. *Forest Ecology and Management* 554: 121665.
  DOI [10.1016/j.foreco.2023.121665](<https://doi.org/10.1016/j.foreco.2023.121665>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2023.121665>
  Hindernis: Bezahlschranke (Es fehlt: der Volltext mit Methode, Tabellen und Streuungsmaßen (Steckbrief weslien-2024-winteraufarbeitung beruht nur auf der Kurzfassung). Zugang nur über Verlag oder Bibliothekslizenz.). Wofür: Gemessene Wirkung der Winteraufarbeitung.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2023.121665.
  Suche: `"Effects of sanitation logging in winter on the Eurasian spruce bark beetle and predatory long-legged flies" Weslien 2024` · Kennung: `weslien-2024-winteraufarbeitung`

## 6. Wild, Jagd, Verbiss und Schäle

- **AGDW – Die Waldeigentümer (Arbeitsgemeinschaft Deutscher Waldbesitzerverbände e. V.) (2020):** Stellungnahme zum Referentenentwurf eines Ersten Gesetzes zur Änderung des Bundesjagdgesetzes (Arbeitstitel).
  Hindernis: Zugang ungeklärt (Dokument nicht gefunden. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Position der Waldbesitzer zur Novelle des Bundesjagdgesetzes 2020/21.
  Nachweis: unbestätigt.
  Anmerkung: Referentenentwurf des BMEL vom 13.07.2020, Verbändeanhörung bis 20.08.2020. Gefunden wurden Stellungnahmen u. a. von DJV, BDF, NABU, BBV und eine gemeinsame Verbändestellungnahme vom 18.12.2020, jedoch keine der AGDW; im Lobbyregister nur eine AGDW-Stellungnahme vom 03.12.2025 zur Wolfsnovelle. Eigenes Werk: Drei Verbände (AGDW, Familienbetriebe Land und Forst, ÖJV) nahmen zum selben Entwurf Stellung; dieser Eintrag meint die des Verbands AGDW.
  Suche: `AGDW Stellungnahme Bundesjagdgesetz Referentenentwurf 13.07.2020` · Kennung: `agdw-2020-stellungnahme-bjagdg`
- **Ahrens, M. (1984):** Untersuchungen zur Reproduktion beim Schwarzwild. *Beiträge zur Jagd- und Wildforschung* 13: 231–243.
  Hindernis: nur gedruckt (Beiträge zur Jagd- und Wildforschung 13; die Websuche bei Zobodat fand nur Bände ab 20 (25.12.2026).). Wofür: Ostdeutsche Vergleichswerte zur Fortpflanzung.
  Nachweis: teilweise bestätigt – Literaturverzeichnis von Keuling u. a. 2014, https://www.biologie.uni-bonn.de/biob/de/biob/biob-ii/forschung/dr-joerg-bruen/medien/swmn_ab_final.pdf.
  Suche: `"Untersuchungen zur Reproduktion beim Schwarzwild" Ahrens 1984` · Kennung: `ahrens-1984-reproduktion-schwarzwild`
- **Ahrens, Manfred (2001):** Arbeit zur wildökologischen Lebensraumbewertung (Arbeitstitel).
  Hindernis: Zugang ungeklärt (Werk nicht ermittelt. Möglicher Kandidat laut AGRIS: Ahrens, Dobiáš, Hofmann, Paustian, „Die wildökologische Lebensraumbewertung als eine wissenschaftliche Grundlage für die Schalenwildbewirtschaftung“, S. 183–187 (1998 oder 2000). Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Äsungsangebot je Waldzustand und Bedarf je Schalenwildeinheit (Eberswalder Verfahren).
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel nach bisheriger Angabe „Ahrens (2001)“. Gesucht in DNB (per=Ahrens mit Schalenwild/Lebensraum) und Websuche: keine Arbeit von 2001 zur Lebensraumbewertung gefunden; zitiert wird „Ahrens 2001“ nur zu Feldhasendichten. Möglicherweise gemeint: Ahrens, Dobias, Hofmann, Paustian (1998), Beiträge für Forstwirtschaft und Landschaftsökologie 32(4): 183–187 (Steckbrief ahrens-1998-lebensraumbewertung beruht nur auf der Zusammenfassung).
  Suche: `Ahrens 2001 wildökologische Lebensraumbewertung Schalenwild Eberswalde` · Kennung: `ahrens-2001-lebensraumbewertung`
- **Akashi, N.; Terazawa, K. (2005):** Bark stripping damage to conifer plantations in relation to the abundance of sika deer in Hokkaido, Japan. *Forest Ecology and Management* 208: 77–83.
  Hindernis: Bezahlschranke. Wofür: Dosis-Wirkung für Sikawild.
  Nachweis: teilweise bestätigt – Literaturverzeichnis cukor-2019-sika-schaele-fichte.
  Suche: `"Bark stripping damage to conifer plantations in relation to the abundance of sika deer in Hokkaido, Japan" Akashi 2005` · Kennung: `akashi-terazawa-2005-sika-schaele`
- **Appelius, Malte (1995):** Einflüsse auf die Populationsdynamik von weiblichen Schwarzwild-Frischlingen aus dem nördlichen Regierungsbezirk Braunschweig und dem Forstamt Saupark. Dissertation, Tierärztliche Hochschule Hannover.
  DNB <https://d-nb.info/946988595>
  Hindernis: nur gedruckt (Dissertation, 134 S. (DNB); keine Online-Fassung verzeichnet.). Wofür: Beteiligung der Frischlingsbachen an der Vermehrung.
  Nachweis: verifiziert – DNB https://d-nb.info/946988595.
  Suche: `"Einflüsse auf die Populationsdynamik von weiblichen Schwarzwild-Frischlingen aus dem nördlichen Regierungsbezirk Braunschweig und dem Forstamt Saupark" Appelius 1995` · Kennung: `appelius-1995-diss-schwarzwild-frischlinge`
- **Arbeitsstelle Thüringische Dialektforschung, Universität Jena (Hrsg.) (o. J.):** Thüringisches Wörterbuch (6 Bände).
  Hindernis: nur gedruckt. Wofür: Belegte Wald-, Jagd- und Pilzwörter aus dem Südostthüringischen.
  Nachweis: teilweise bestätigt – Webseiten der Arbeitsstelle Thüringische Dialektforschung, Universität Jena.
  Suche: `Universitätsbibliothek Jena; Arbeitsstelle Thüringische Dialektforschung` · Kennung: `thueringisches-woerterbuch`
- **Bayerische Landesanstalt für Wald und Forstwirtschaft (LWF) (o. J.):** Prüfberichte zu Verbissschutzmitteln.
  Hindernis: Zugang ungeklärt (kein bestimmter Bericht ermittelt. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Wirksamkeit und Kosten chemischer Verbissschutzmittel.
  Nachweis: unbestätigt.
  Anmerkung: Websuche ergab keinen Prüfbericht der LWF; als verwandte Quelle fand sich ein Katalog marktüblicher Wildschadensverhütungsmittel des Landeskompetenzzentrums Forst Eberswalde (https://forst.brandenburg.de/sixcms/media.php/9/fb_wilds.pdf). Gleicher Titel wie der Eintrag der anderen Einrichtung (BFW Wien, LWF Bayern), aber anderer Herausgeber.
  Suche: `LWF Bayern Versuch Verbissschutzmittel Wirksamkeit Wildverbiss` · Kennung: `lwf-laufend-pruefung-verbissschutzmittel`
- **Bayerische Staatsforsten AöR (o. J.):** Jagdnutzungsanweisung (JNA) der Bayerischen Staatsforsten, insbesondere Nr. 2.3.3 und Anhang 5 Nr. 4 (Entschädigung bei Verletzung oder Tod von Jagdhunden).
  Hindernis: nicht veröffentlicht (Interne Anweisung; ein Forstbetriebs-Merkblatt verweist darauf, der Text ist nicht frei abrufbar.). Wofür: Höhe und Voraussetzungen der Entschädigung für verletzte oder getötete Hunde externer Hundeführer im bayerischen Staatswald; Vergleichswert zu Thüringen und Sachsen.
  Nachweis: teilweise bestätigt – Forstbetrieb Schnaittenbach, Einsatz von Hundeführern 2025/2026 https://www.baysf.de/system/files/doc/forstbetrieb-schnaittenbach-einsatz-hundefuehrer.pdf.
  Anmerkung: Jahr und Fassung nicht ermittelt.
  Suche: `Bayerische Staatsforsten "Jagdnutzungsanweisung" JNA Anhang 5 Hunde Entschädigung` · Kennung: `baysf-jna-jagdnutzungsanweisung`
- **Bonenfant, Christophe; Gaillard, Jean-Michel; Klein, François; Loison, Anne (2002):** Sex- and age-dependent effects of population density on life history traits of red deer Cervus elaphus in a temperate forest. *Ecography* 25: 446–458.
  DOI [10.1034/j.1600-0587.2002.250407.x](<https://doi.org/10.1034/j.1600-0587.2002.250407.x>) · Fundort <https://doi.org/10.1034/j.1600-0587.2002.250407.x>
  Hindernis: Bezahlschranke (Wiley; laut OpenAlex keine freie Fassung (25.12.2026)). Wofür: Kälber- und Jährlingsgewichte beim Rotwild (La Petite Pierre) in Abhängigkeit von der Dichte; Rotwild-Gegenstück zu pettorelli-2002 für den Körperweiser.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1034/j.1600-0587.2002.250407.x.
  Suche: `"Sex- and age-dependent effects of population density on life history traits of red deer" Bonenfant` · Kennung: `bonenfant-2002-rotwild-dichte-lebenslauf`
- **Bonnot, Nadège C.; Hewison, A. J. Mark; Morellet, Nicolas; Gaillard, Jean-Michel; Debeffe, Lucie; Couriot, Ophélie; Cargnelutti, Bruno; Chaval, Yannick; Lourtet, Bruno; Kjellander, Petter; Vanpé, Cécile (2017):** Stick or twist: roe deer adjust their flight behaviour to the perceived trade-off between risk and reward. *Animal Behaviour* 124: 35-46.
  DOI [10.1016/j.anbehav.2016.11.031](<https://doi.org/10.1016/j.anbehav.2016.11.031>) · ISSN 0003-3472 · Fundort <https://doi.org/10.1016/j.anbehav.2016.11.031>
  Hindernis: Bezahlschranke. Wofür: Entdeckungs- und Fluchtauslösedistanzen besenderter Rehe bei Annäherung eines Menschen, abhängig von Offenheit, Nähe zu Straßen/Häusern und Äsungsqualität.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.anbehav.2016.11.031.
  Suche: `"Stick or twist: roe deer adjust their flight behaviour" Bonnot 2017` · Kennung: `bonnot-2017-reh-fluchtverhalten`
- **Bradshaw, Elizabeth L.; Bateson, Patrick (2000):** Welfare implications of culling red deer (Cervus elaphus). *Animal Welfare* 9: 3-24.
  DOI [10.1017/S0962728600022211](<https://doi.org/10.1017/S0962728600022211>)
  Hindernis: Bezahlschranke. Wofür: Anteil Rotwild mit zwei oder mehr Schüssen, Zeit bis zum Verenden und Anteil verletzt entkommener Stücke bei der Pirsch (nach Hinweis rund 11 %, 7 %, 2 %); Abgleich mit Aebischer 2014.
  Nachweis: teilweise bestätigt – Crossref, https://api.crossref.org/works?query.bibliographic=Welfare+implications+of+culling+red+deer+Bradshaw+Bateson.
  Anmerkung: Crossref nennt nur die Nachnamen; Vornamen nicht am Katalog geprüft. Die genannten Prozentwerte stammen aus einem Hinweis, nicht am Werk gelesen.
  Suche: `Bradshaw Bateson 2000 "Welfare implications of culling red deer" Animal Welfare 9` · Kennung: `bradshaw-bateson-2000-rotwild-tierschutz-abschuss`
- **Bubnicki, Jakub W.; Churski, Marcin; Kuijper, Dries P. J. (2016):** trapper: an open source web-based application to manage camera trapping projects. *Methods in Ecology and Evolution* 7(10): 1209–1216.
  DOI [10.1111/2041-210x.12571](<https://doi.org/10.1111/2041-210x.12571>) · ISSN 2041-210X · Fundort <https://doi.org/10.1111/2041-210x.12571>
  Hindernis: Bezahlschranke. Wofür: Zitierpflichtige Beschreibung von TRAPPER mit Arbeitsabläufen der Bildklassifikation; nur nötig, falls TRAPPER im Spiel oder in der Wissensbasis näher beschrieben werden soll.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/2041-210x.12571.
  Suche: `"trapper: an open source web-based application to manage camera trapping projects" Bubnicki 2016` · Kennung: `bubnicki-2016-trapper`
- **Bundesforschungszentrum für Wald (BFW), Wien (o. J.):** Prüfberichte zu Verbissschutzmitteln.
  Hindernis: Zugang ungeklärt (kein bestimmter Bericht ermittelt. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Wirksamkeit chemischer Verbissschutzmittel.
  Nachweis: unbestätigt.
  Anmerkung: Websuche ohne Treffer auf einen bestimmten Bericht. Gleicher Titel wie der Eintrag der anderen Einrichtung (BFW Wien, LWF Bayern), aber anderer Herausgeber.
  Suche: `BFW Prüfung Wildschadenverhütungsmittel Verbissschutzmittel Prüfbericht` · Kennung: `bfw-laufend-pruefung-verbissschutzmittel`
- **Bülow, G. G. v. (2011):** Erfahrungen mit Bewegungsjagden aus der Sicht der unteren Forstbehörde. (Wildforschung in Baden-Württemberg).
  Hindernis: nur gedruckt (Reihe Wildforschung in Baden-Württemberg; keine freie Fassung gefunden. Bezug über die Wildforschungsstelle Aulendorf (vermutet).). Wofür: Primärbeleg für den Richtwert 10–20 Drückjagdstände je 100 ha (bisher nur sekundär über den BioWild-Schlussbericht).
  Nachweis: teilweise bestätigt – Literaturverzeichnis des BioWild-Schlussberichts (Steckbrief goltz-2022-biowild-schlussbericht), https://www.anw-deutschland.de/eip/eip_media.php?f=Biowild+Schlussbericht+Endf.pdf&m=1164&i=0&d=5e0&fl=43072105.
  Anmerkung: Band, Heft und Seiten nicht ermittelt; Vornamen nur als Initialen.
  Suche: `"Erfahrungen mit Bewegungsjagden aus der Sicht der unteren Forstbehörde" Bülow 2011 Wildforschung in Baden-Württemberg` · Kennung: `buelow-2011-bewegungsjagden-untere-forstbehoerde`
- **de Crombrugghe, Simon A. (1965):** Bewährung einiger chemischer Präparate zum Schutz von Buche gegen Schälschäden des Rotwildes. *Zeitschrift für Jagdwissenschaft* 11(3): 151–154.
  DOI [10.1007/BF01964744](<https://doi.org/10.1007/BF01964744>)
  Hindernis: Bezahlschranke. Wofür: Einziger gefundener Wirkungsvergleich chemischer Schälschutzmittel an Buche.
  Nachweis: verifiziert – OpenAlex https://api.openalex.org/works/doi:10.1007/BF01964744.
  Anmerkung: Die geprüften Präparate sind heute kaum noch zugelassen; nur für Wirkungsgrößenordnung.
  Suche: `de Crombrugghe 1965 chemischer Präparate Buche Schälschäden Rotwild` · Kennung: `crombrugghe-1965-schaelschutz-buche-chemisch`
- **den Ouden, J.; Jansen, P. A.; Smit, R. (2005):** Jays, mice and oaks: predation and dispersal of Quercus robur and Q. petraea in North-western Europe. In: *Seed fate: predation, dispersal and seedling establishment*. CABI Publishing, S. 223–239.
  DOI [10.1079/9780851998060.0223](<https://doi.org/10.1079/9780851998060.0223>) · ISBN 978-0-85199-806-0 · Fundort <https://doi.org/10.1079/9780851998060.0223>
  Hindernis: Bezahlschranke (CABI-Buchkapitel). Wofür: Hähersaat und Eichelprädation durch Mäuse in Nordwesteuropa.
  Nachweis: teilweise bestätigt – Crossref https://api.crossref.org/works/10.1079/9780851998060.0223.
  Anmerkung: Bisher „den Ouden u. a. (2003/2005)“ – zusammengeführt; eine eigene Arbeit von 2003 wurde nicht gefunden (OpenAlex datiert das Kapitel auf 2004). Herausgeber des Sammelbands in Crossref nicht angegeben (nicht geprüft).
  Suche: `"Jays, mice and oaks: predation and dispersal of Quercus robur and Q. petraea" den Ouden Jansen Smit` · Kennung: `den-ouden-2005-jays-mice-oaks`
- **Deutscher Jagdverband e. V. (2026):** DJV-Handbuch Jagd 2026. Bonn: DJV.
  DNB <https://d-nb.info/1394218710> · ZDB 2831292-2
  Hindernis: nur gedruckt (Jahrbuch nur gedruckt im Handel bzw. über den Verband; frei sind nur einzelne Infografiken daraus.). Wofür: Vollständige Länder-Zeitreihe der Jagdscheininhaber (Thüringen 2016–2025 jahresgenau; frei belegt sind nur 2016, 2017 und 2025), Jägerprüfungen je Land über mehrere Jahre und Erläuterung, welche Länderzahlen geschätzt sind; Grundlage für die Jägerzahl im Spiel.
  Nachweis: verifiziert – DNB-Katalog, Bandaufführung 2026 (IDN 1394218710) zur Reihe IDN 1075338182, abgefragt über https://services.dnb.de/sru/dnb.
  Anmerkung: Herausgeberort laut DNB-Reihensatz Bonn; der Verband sitzt heute in Berlin.
  Suche: `"DJV-Handbuch Jagd" 2026 Deutscher Jagdverband Jagdscheininhaber Länder` · Kennung: `djv-2026-handbuch-jagd`
- **Deutz, A.; Völk, F.; Pless, P.; Fötschl, H.; Wagner, P. (2006):** Wildfleischhygienische Aspekte zu Stöberjagden auf Rot- und Rehwild. *Archiv für Lebensmittelhygiene* 57: 198–202.
  Hindernis: nur gedruckt (Kein freier Volltext gefunden; Zeitschrift online nicht frei). Wofür: Originalzahlen zu pH-Wert und Keimbelastung nach Jagdart; die Trefferlage (rund 70 % gute Schüsse auf Stöberjagden) ist inzwischen frei belegt, der Vergleichswert von rund 27 % stammt aus einer anderen Studie (Brodowski und Beutling 1998).
  Nachweis: teilweise bestätigt – Literaturliste in Speck 2014, Beitr. Jagd- u. Wildforsch. 39: 336, https://www.zobodat.at/pdf/Beitr-Jagd-Wildforschung_39_0333-0336.pdf.
  Anmerkung: Vornamen und Heft nicht ermittelt; nicht in Crossref gefunden.
  Suche: `"Wildfleischhygienische Aspekte zu Stöberjagden" Deutz 2006 Archiv für Lebensmittelhygiene` · Kennung: `deutz-2006-stoeberjagd-wildfleischhygiene`
- **DIN Deutsches Institut für Normung e. V. (2016):** DIN EN 350:2016-12 Dauerhaftigkeit von Holz und Holzprodukten – Prüfung und Klassifizierung der Dauerhaftigkeit von Holz und Holzprodukten gegen biologischen Angriff.
  Fundort <https://www.dinmedia.de/de/norm/din-en-350/249162590>
  Hindernis: Bezahlschranke (kostenpflichtige Norm (DIN Media)). Wofür: Dauerhaftigkeitsklassen von Douglasie, Lärche, Kiefer, Fichte, Eiche, Robinie (Anhang B) als Grundlage für die Haltbarkeit von Hochsitzen und anderen Holzbauten im Revier.
  Nachweis: verifiziert – DIN Media https://www.dinmedia.de/de/norm/din-en-350/249162590.
  Anmerkung: Ersetzt DIN EN 350-1 und -2:1994-10; Berichtigung 1:2017-05. Anhang B ist laut DIN informativ und keine Gewähr für die Gebrauchsdauer.
  Suche: `"DIN EN 350" 2016-12 Dauerhaftigkeit von Holz und Holzprodukten Anhang B` · Kennung: `din-2016-en-350-dauerhaftigkeit-holz`
- **DIN Deutsches Institut für Normung e. V. (2019):** DIN 68800-1:2019-06 Holzschutz – Teil 1: Allgemeines.
  Fundort <https://www.dinmedia.de/de/norm/din-68800-1/302767659>
  Hindernis: Bezahlschranke (kostenpflichtige Norm (DIN Media)). Wofür: Gebrauchsklassen (Erdkontakt, bewittert ohne Erdkontakt) und Zuordnung von Holzarten und Schutzmaßnahmen für Hochsitze, Leitern und Erdanker.
  Nachweis: verifiziert – DIN Media https://www.dinmedia.de/de/norm/din-68800-1/302767659.
  Anmerkung: 34 Seiten; ersetzt DIN 68800-1:2011-10.
  Suche: `"DIN 68800-1" 2019-06 Holzschutz Allgemeines Gebrauchsklassen` · Kennung: `din-2019-68800-1-holzschutz-allgemeines`
- **Eisfeld, D.; Hahn, N. (1998):** Raumnutzung und Ernährungsbasis von Schwarzwild. Arbeitsbereich Wildökologie und Jagdwirtschaft, Forstzoologisches Institut, Universität Freiburg.
  Hindernis: nicht veröffentlicht (Unveröffentlichter Abschlussbericht an das Ministerium Ländlicher Raum Baden-Württemberg). Wofür: Landesweite Mageninhalte Baden-Württemberg (Kirrmais 7–58 Vol.-% je Region; 31–59 % in Drückjagdmägen).
  Nachweis: unbestätigt – Literaturverzeichnis Linderoth et al. 2010 (Schwarzwildprojekt Böblingen), https://fortbildung-lazbw.lgl-bw.de/lazbw/webbasys/download/Shop/Schwarzwildprojekt_Boeblingen.pdf.
  Anmerkung: Vornamen nicht ermittelt. Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.
  Suche: `Eisfeld Hahn 1998 "Raumnutzung und Ernährungsbasis von Schwarzwild"` · Kennung: `eisfeld-hahn-1998-raumnutzung-ernaehrung-schwarzwild`
- **Elliger, A.; Linderoth, P.; Pegel, M.; Seitler, S. (2001):** Ergebnisse einer landesweiten Befragung zur Schwarzwildbewirtschaftung. *WFS-Mitteilungen*: 1–4.
  Hindernis: nur gedruckt (WFS-Mitteilungen 4/2001, S. 1–4; im Netz nicht gefunden (23. und 25.12.2026). Anfrage bei der Wildforschungsstelle Aulendorf.). Wofür: Kirrmengen je 100 ha in Staats- und Privatjagden aus einer Befragung; bisher nur aus zweiter Hand (147 und 406 kg).
  Nachweis: teilweise bestätigt – Literaturverzeichnis Hohmann und Huckschlag 2010 http://download.maisfakten.de/Feldmais_Kirrmais.pdf.
  Anmerkung: WFS-Mitteilungen Nr. 4/2001, S. 1–4; Vornamen dort nur als Initialen.
  Suche: `"Ergebnisse einer landesweiten Befragung zur Schwarzwildbewirtschaftung" WFS-Mitteilungen 4/2001` · Kennung: `elliger-2001-befragung-schwarzwildbewirtschaftung`
- **Fabijanić, Nera (o. J.):** Utjecaj tehnike lova na razinu kortizola u krvnom serumu i fizikalne pokazatelje kakvoće mesa divlje svinje (Sus scrofa). Dissertation, Sveučilište u Zagrebu, Agronomski fakultet. Zagreb.
  Hindernis: nur gedruckt (Im Repositorium laut früherer Prüfung nur die Zusammenfassung frei; Repositorium und CroRIS mit Bot-Sperre. Dissertation vermutlich gedruckt in der Hochschulbibliothek.). Wofür: Serum-Cortisol und Fleischqualität von 402 bzw. 373 Wildschweinen nach Drückjagd im Gatter, Drückjagd im offenen Revier und Einzeljagd (2018–2021).
  Nachweis: teilweise bestätigt – Zusammenfassung der Fakultät https://www.agr.unizg.hr/upload/nastava/doktorski_rad_sazetak_fabijanic_nera2.pdf.
  Anmerkung: Jahr der Verteidigung nicht ermittelt (Kennung daher mit oj); Tagungsbeitrag 2021 (CROSBI 1108894) mit 312,57 gegen 33,70 nmol/L ebenfalls nicht gelesen.
  Suche: `Fabijanić "Utjecaj tehnike lova na razinu kortizola" doktorski rad Zagreb` · Kennung: `fabijanic-oj-jagdtechnik-kortisol-wildschwein`
- **Familienbetriebe Land und Forst e. V. (2020):** Stellungnahme zum Referentenentwurf eines Ersten Gesetzes zur Änderung des Bundesjagdgesetzes (Arbeitstitel).
  Hindernis: Zugang ungeklärt (Dokument nicht gefunden. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Position privater Forstbetriebe zur Novelle des Bundesjagdgesetzes 2020/21.
  Nachweis: unbestätigt.
  Anmerkung: Nur belegt: Familienbetriebe Land und Forst Bayern wirkten an der Bewertung des Bayerischen Bauernverbands vom 20.08.2020 mit (https://www.bayerischerbauernverband.de/sites/default/files/2020-08/2020-08-20-bbv_stellungnahme_novelle_bjagdg.pdf). Eigenes Werk: Drei Verbände (AGDW, Familienbetriebe Land und Forst, ÖJV) nahmen zum selben Entwurf Stellung; dieser Eintrag meint die des Verbands Familienbetriebe Land und Forst.
  Suche: `Familienbetriebe Land und Forst Stellungnahme Bundesjagdgesetz 2020` · Kennung: `fblf-2020-stellungnahme-bjagdg`
- **Feifel, Silke; Rumberg, M.; Hein, Sebastian (2023):** Ökobilanzielle Analyse von Verbissschutz am Beispiel von Zäunen. *AFZ-DerWald*, Heft 10.
  Hindernis: Bezahlschranke (Zeitschriftenarchiv nur für Abonnenten). Wofür: Klimabilanz von Pfostenzaun, Hordengatter und Wuchshülle je ha; begutachtete Fassung der Tagungsfolien hfr-2023-wuchshuellen-tagung.
  Nachweis: teilweise bestätigt – Literaturliste im Vortrag Feifel, Wuchshüllen-Tagung Rottenburg 10.10.2023, Folie 19 https://www.hs-rottenburg.net/fileadmin/user_upload/Aktuelles/Meldungen/2023/wuchshuellentagung/.
  Anmerkung: Seitenzahlen und Vorname des Zweitautors nicht ermittelt; AFZ nicht bei Crossref.
  Suche: `Feifel Rumberg Hein 2023 "Ökobilanzielle Analyse von Verbissschutz" AFZ-DerWald 10/2023` · Kennung: `feifel-2023-oekobilanz-verbissschutz-zaeune`
- **Ferreira-Rodríguez, Noé; Pombal, Manuel A. (2019):** Bait effectiveness in camera trap studies in the Iberian Peninsula. *Mammal Research* 64(2): 155–164.
  DOI [10.1007/s13364-018-00414-1](<https://doi.org/10.1007/s13364-018-00414-1>) · Fundort <https://doi.org/10.1007/s13364-018-00414-1>
  Hindernis: Bezahlschranke (Springer, für automatischen Abruf gesperrt). Wofür: Wirkung von Ködern auf die Ereignisrate je Tierart; Vergleichswert für Kirrungen und Lockmittel.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s13364-018-00414-1.
  Suche: `"Bait effectiveness in camera trap studies in the Iberian Peninsula"` · Kennung: `ferreira-rodriguez-2019-koeder-kamerafallen`
- **Georg-August-Universität Göttingen, Abteilung Wildtierwissenschaften (o. J.):** Göttinger Schalenwildmonitoring – Ergebnisberichte (Arbeitstitel).
  Hindernis: nicht veröffentlicht. Wofür: Schalenwilddichten aus systematischem Monitoring als Vergleich.
  Nachweis: unbestätigt.
  Anmerkung: Nicht eindeutig, welches Göttinger Monitoring gemeint ist; möglicherweise identisch mit dem Schalenwildmonitoring im Thüringer Wald oder dem WiWaldI-Monitoring. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.
  Suche: `Schalenwildmonitoring Universität Göttingen Wildtierwissenschaften Fotofallen Bericht` · Kennung: `uni-goettingen-laufend-schalenwildmonitoring`
- **Georg-August-Universität Göttingen, Abteilung Wildtierwissenschaften (o. J.):** Schalenwildmonitoring im Thüringer Wald – Ergebnisberichte.
  Hindernis: nicht veröffentlicht (nur Projektseite ohne Ergebnisse). Wofür: Dichte und Aktivität von Reh- und Rotwild vor, während und nach der Luchsansiedlung im Thüringer Wald.
  Nachweis: teilweise bestätigt – Projektseite https://www.uni-goettingen.de/de/678194.html.
  Anmerkung: jahr null: laufendes Monitoring. Projektseite selbst als Steckbrief uni-goettingen-2026-schalenwildmonitoring-thueringer-wald vorhanden; die Ergebnisberichte fehlen.
  Suche: `Schalenwildmonitoring im Thüringer Wald Universität Göttingen Fotofallen Ergebnisse` · Kennung: `uni-goettingen-laufend-schalenwildmonitoring-thueringer-wald`
- **Gethöffer, F.; Sodeikat, G.; Pohlmeyer, K. (2007):** Reproductive parameters of wild boar (Sus scrofa) in three different parts of Germany. *European Journal of Wildlife Research* 53: 287–297.
  Hindernis: Bezahlschranke (Verlagsseite sperrt automatische Abrufe.). Wofür: Trächtigkeit und Fetenzahl in drei deutschen Gebieten, darunter die Eifel.
  Nachweis: teilweise bestätigt – Literaturverzeichnis von Keuling u. a. 2014, https://www.biologie.uni-bonn.de/biob/de/biob/biob-ii/forschung/dr-joerg-bruen/medien/swmn_ab_final.pdf.
  Suche: `"Reproductive parameters of wild boar (Sus scrofa) in three different parts of Germany" Gethöffer 2007` · Kennung: `gethoeffer-2007-reproduktion-wildschwein-drei-gebiete`
- **Grunewald (2023):** Bachelorarbeit zur Eigenbewirtschaftung der Jagd durch Jagdgenossenschaften in Bayern (Titel nicht ermittelt).
  Hindernis: nicht veröffentlicht (Abschlussarbeit, nur über die Hochschule). Wofür: Kosten und Erträge bayerischer Genossenschafts-Regiejagden; Grundlage der Kostenaussage im HFR-Handbuch (FC-L02).
  Nachweis: teilweise bestätigt – Literaturverzeichnis von hfr-2026-handbuch-regiejagd.
  Anmerkung: Vorname und Titel im Handbuch gekürzt bzw. nicht vollständig erfasst.
  Suche: `Grunewald 2023 Bachelorarbeit HFR Rottenburg Regiejagd Jagdgenossenschaft Bayern` · Kennung: `grunewald-2023-regiejagd-bayern`
- **Gärtner, S.; Noack, R. (2009):** Populationsentwicklung und Schälschäden des Rothirsches in den nordostsächsischen Wolfsgebieten. *Artenschutzreport* 23: 27–32.
  Hindernis: nur gedruckt (Heft nicht online gefunden; Bibliothek oder Fernleihe). Wofür: Schälschäden innerhalb und außerhalb der Lausitzer Wolfsstreifgebiete und Anteil des Wolfs an der Huftiersterblichkeit.
  Nachweis: teilweise bestätigt – Literaturverzeichnis von Kupferschmid & Bollmann 2016, SZF 167(1): 3–12, https://www.dora.lib4ri.ch/wsl/dload/wsl:5484/PDF/view.
  Anmerkung: Nur sekundär belegt (Literaturverzeichnisse von Kupferschmid & Bollmann 2016 und Kupferschmid, Beeli & Thormann 2018); Heft selbst nicht eingesehen. Vornamen nicht ermittelt.
  Suche: `"Populationsentwicklung und Schälschäden des Rothirsches in den nordostsächsischen Wolfsgebieten" Gärtner Noack 2009 Artenschutzreport 23` · Kennung: `gaertner-2009-lausitz-wolf`
- **Haseder, Ilse; Stinglwagner, Gerhard (1999):** Knaurs großes Jagdlexikon. Augsburg: Weltbild.
  ISBN 3-8289-1579-5 · DNB <https://d-nb.info/958036381>
  Hindernis: nur gedruckt (antiquarisch oder Bibliothek; die Wikipedia nennt eine Ausgabe 2000). Wofür: Primärbeleg für Ablauf und Maße von Kesseltreiben (1.000 m → 400 m), Streife und Buschieren, bisher nur über Wikipedia belegt (verfahren/treibjagd-niederwild.md).
  Nachweis: verifiziert – DNB SRU-Abfrage num=3828915795, https://d-nb.info/958036381.
  Suche: `"Knaurs großes Jagdlexikon" Haseder Stinglwagner` · Kennung: `haseder-1999-knaurs-jagdlexikon`
- **Hauser; Wittmann (2003):** Totholzverhau und Rotwild (Arbeitstitel).
  Hindernis: nicht veröffentlicht (Diplomarbeit, in Katalogen und im Netz nicht gefunden). Wofür: Wirkung von Totholzverhau auf Rotwild und Verbiss (Praxisaussage im Dauerwald-Umfeld).
  Nachweis: unbestätigt.
  Anmerkung: Nur aus einer Praxisquelle bekannt; Titel, Vornamen und Hochschule nicht ermittelt. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.
  Suche: `Hauser Wittmann 2003 Diplomarbeit Totholz Verhau Rotwild` · Kennung: `hauser-2003-totholzverhau-rotwild`
- **Hein, Sebastian; Graf, Yannic (2019):** Marktanalyse: Wuchshüllen in Deutschland. *Holzzentralblatt*, Heft 32: 707–708.
  Hindernis: Bezahlschranke (Holzzentralblatt-Archiv nur für Abonnenten). Wofür: Ersterhebung 2019 der Hüllenmodelle (161 Modelle) mit Materialtypen; Vergleichsbasis zur Marktanalyse 2023.
  Nachweis: teilweise bestätigt – Literaturangabe [4] in Hein u. a. 2021, AFZ-DerWald 17/2021 https://theforestcleanup.de/wp-content/uploads/2021/09/AFZ_Graf_Wuchshuellen_05_2021.pdf.
  Anmerkung: Nicht in Crossref.
  Suche: `Hein Graf 2019 "Marktanalyse: Wuchshüllen in Deutschland" Holzzentralblatt` · Kennung: `hein-graf-2019-marktanalyse-wuchshuellen`
- **Heydon, Matthew J.; Reynolds, Jonathan C. (2000):** Demography of rural foxes (Vulpes vulpes) in relation to cull intensity in three contrasting regions of Britain. *Journal of Zoology* 251(2): 265–276.
  DOI [10.1111/j.1469-7998.2000.tb00609.x](<https://doi.org/10.1111/j.1469-7998.2000.tb00609.x>) · ISSN 0952-8369
  Hindernis: Bezahlschranke. Wofür: Wurfgröße, Anteil fortpflanzender Fähen, Altersaufbau und Sterblichkeit von Landfüchsen bei unterschiedlicher Bejagungsintensität – Parameter für Fortpflanzung und Überleben in der Bestandsgleichung Fuchs.
  Nachweis: verifiziert – Crossref-Suche https://api.crossref.org/works?query.bibliographic=Heydon+Reynolds+demography+rural+foxes.
  Suche: `"Demography of rural foxes" Heydon Reynolds 2000 Journal of Zoology cull intensity` · Kennung: `heydon-reynolds-2000-fuchsdemografie-bejagung`
- **Hofmann, Gerhard; Pommer, Ulf; Jenssen, Martin (2008):** Wildökologische Lebensraumbewertung für die Bewirtschaftung des wiederkäuenden Schalenwildes im nordostdeutschen Tiefland. Ministerium für Ländliche Entwicklung, Umwelt und Verbraucherschutz des Landes Brandenburg (MLUV); Landesforstanstalt Eberswalde; Waldkunde-Institut Eberswalde. 1. Auflage. Potsdam: MLUV Brandenburg. (Eberswalder Forstliche Schriftenreihe, Bd. 39).
  DNB <https://d-nb.info/993361048>
  Hindernis: nur gedruckt (Druckschrift des Landes; PDF im Netz nicht gefunden, Bestellung beim Landesbetrieb Forst Brandenburg). Wofür: Äsungsangebot je Waldzustand und Bedarf je Schalenwildeinheit.
  Nachweis: verifiziert – DNB https://d-nb.info/993361048.
  Anmerkung: 207 S.; unter Mitarbeit von Manfred Ahrens und Kornelia Dobiáš.
  Suche: `"Wildökologische Lebensraumbewertung für die Bewirtschaftung des wiederkäuenden Schalenwildes" Hofmann Pommer Jenssen 2008` · Kennung: `hofmann-2008-wildoekologische-lebensraumbewertung`
- **Hofmann, R. R. (1989):** Evolutionary steps of ecophysiological adaptation and diversification of ruminants: a comparative view of their digestive system. *Oecologia* 78(4): 443–457.
  DOI [10.1007/BF00378733](<https://doi.org/10.1007/BF00378733>) · ISSN 0029-8549 · Fundort <https://doi.org/10.1007/BF00378733>
  Hindernis: Bezahlschranke (Springer, kein freier Volltext gefunden). Wofür: Primärquelle der Äsungstypen (Konzentratselektierer, Mischäser, Grasfresser) für Reh und Rothirsch; Prüfung der Behauptung, beide seien ursprünglich Offenlandtiere (FC-Y21).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/BF00378733.
  Suche: `Hofmann 1989 Oecologia ruminants concentrate selectors intermediate feeders` · Kennung: `hofmann-1989-aesungstypen-wiederkaeuer`
- **Hothorn, Torsten; Müller, Jörg; Held, Leonhard; Möst, Lisa; Mysterud, Atle (2015):** Temporal patterns of deer–vehicle collisions consistent with deer activity pattern and density increase but not general accident risk. *Accident Analysis & Prevention* 81: 143-152.
  DOI [10.1016/j.aap.2015.04.037](<https://doi.org/10.1016/j.aap.2015.04.037>) · ISSN 0001-4575 · Fundort <https://doi.org/10.1016/j.aap.2015.04.037>
  Hindernis: Bezahlschranke. Wofür: Rehwildunfälle in Bayern nach Uhrzeit, Wochentag und Jahreszeit im Vergleich zur Aktivität – für die stündliche Unfallwahrscheinlichkeit bei Straßenquerung.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.aap.2015.04.037.
  Anmerkung: Ergänzend: Steiner, Leisch, Hackländer 2014, Accident Analysis & Prevention 66:168–181, doi 10.1016/j.aap.2014.01.020 (Übersicht zu Monat, Tageszeit, Mond).
  Suche: `"Temporal patterns of deer-vehicle collisions consistent with deer activity pattern" Hothorn 2015` · Kennung: `hothorn-2015-wildunfall-tageszeit-reh`
- **Hupe, K.; Lang, Johannes (2012):** Stöberhunde im Einsatz: Schützenlust und Hundefrust. *Unsere Jagd*, Heft 12: 40–43.
  Hindernis: nur gedruckt (Zeitschriftenjahrgang 2012 nicht frei online gefunden). Wofür: GPS-Auswertung von Stöberhunden und Schützenverhalten auf Bewegungsjagden; Hundezahl und Rückkehrzeiten für die Simulation.
  Nachweis: teilweise bestätigt – Zitiert in Lang 2014, Beitr. Jagd- u. Wildforsch. 39, Literaturliste S. 344, https://www.zobodat.at/pdf/Beitr-Jagd-Wildforschung_39_0337-0345.pdf.
  Anmerkung: Vorname Hupe nicht ermittelt.
  Suche: `"Schützenlust und Hundefrust" Hupe Lang Unsere Jagd 2012` · Kennung: `hupe-2012-stoeberhunde-im-einsatz`
- **Inglis, I. R.; Isaacson, A. J. (1984):** The Responses of Woodpigeons (Columba Palumbus) To Pigeon Decoys in Various Postures: a Quest for a Super-Normal Alarm Stimulus. *Behaviour* 90(4): 224–240.
  DOI [10.1163/156853984X00155](<https://doi.org/10.1163/156853984X00155>) · ISSN 0005-7959
  Hindernis: Bezahlschranke (Brill). Wofür: Wirkung von Haltung und Anordnung der Lockbilder auf anfliegende Ringeltauben (Lock- gegen Warnwirkung).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1163/156853984x00155.
  Suche: `"responses of woodpigeons" "pigeon decoys in various postures" Inglis Isaacson 1984` · Kennung: `inglis-isaacson-1984-ringeltaube-lockbilder`
- **Ježek, Miloš; Holá, Michaela; Kušta, Tomáš; Červený, Jaroslav (2016):** Creeping into a wild boar stomach to find traces of supplementary feeding. *Wildlife Research* 43(7): 590–598.
  DOI [10.1071/WR16065](<https://doi.org/10.1071/WR16065>)
  Hindernis: Bezahlschranke (OpenAlex closed; Abstract gelesen). Wofür: Anteil von Futter aus Kirrung/Fütterung in 345 Mägen (Tschechien, nach Jahreszeit, Alter, Geschlecht).
  Nachweis: verifiziert – https://api.openalex.org/works/W2552667547.
  Suche: `"Creeping into a wild boar stomach" Ježek 2016` · Kennung: `jezek-2016-mageninhalt-zufuetterung-tschechien`
- **Julius Kühn-Institut (JKI) (o. J.):** Prüfberichte zur Wirksamkeit von Wildschadensverhütungsmitteln (Verbissschutzmittel).
  Hindernis: Zugang ungeklärt (kein bestimmter Bericht ermittelt; Zulassung über BVL, Pflanzenschutzmittelverzeichnis Teil 4 (Forst). Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Wirksamkeit zugelassener Verbissschutzmittel.
  Nachweis: unbestätigt.
  Anmerkung: Websuche ohne Treffer auf einen bestimmten Bericht.
  Suche: `JKI Wirksamkeitsprüfung Wildschadensverhütungsmittel Verbiss Forst` · Kennung: `jki-laufend-pruefung-verbissschutzmittel`
- **Kanstrup, Niels; Balsby, Thorsten J. S.; Thomas, Vernon G. (2016):** Efficacy of non-lead rifle ammunition for hunting in Denmark. *European Journal of Wildlife Research* 62(3): 333-340.
  DOI [10.1007/s10344-016-1006-0](<https://doi.org/10.1007/s10344-016-1006-0>) · ISSN 1612-4642 · Fundort <https://link.springer.com/article/10.1007/s10344-016-1006-0>
  Hindernis: Bezahlschranke. Wofür: Schussentfernung und Fluchtstrecke nach Trefferlage bei 657 auf normaler Jagd in Dänemark erlegten Rehen und Rothirschen (Ansitz/Pirsch und Bewegungsjagd); Vergleichswerte zu Martin 2017 und Kanstrup & Balsby 2021 für Fluchtstrecken im Spiel.
  Nachweis: verifiziert – Crossref, https://api.crossref.org/works/10.1007/s10344-016-1006-0.
  Suche: `Kanstrup Balsby Thomas 2016 "Efficacy of non-lead rifle ammunition for hunting in Denmark"` · Kennung: `kanstrup-2016-bleifreie-munition-daenemark`
- **Karger, B.; Wissmann, F.; Gerlach, D.; Brinkmann, B. (1996):** Firearm fatalities and injuries from hunting accidents in Germany. *International Journal of Legal Medicine* 108: 252–255.
  DOI [10.1007/bf01369820](<https://doi.org/10.1007/bf01369820>) · Fundort <https://doi.org/10.1007/bf01369820>
  Hindernis: Bezahlschranke. Wofür: Deutsche Auswertung von Schussunfällen bei der Jagd (Anteile Schrot/Einzelgeschoss, Tödlichkeit, Abpraller, Unfallsituationen, Anteil Gesellschaftsjagd); bisher nur sekundär über eine Dissertation belegt (Eintrag gesellschaftsjagd-ablauf-und-organisation, Abschnitt Unfälle).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/bf01369820; OpenAlex https://api.openalex.org/works/doi:10.1007/bf01369820 (oa_status closed).
  Suche: `"Firearm fatalities and injuries from hunting accidents in Germany" Karger Wissmann Gerlach Brinkmann 1996` · Kennung: `karger-1996-jagdunfaelle-deutschland`
- **Kennel, Eckhard (2003):** Die Überlebensprognose: Statistische Wertung von Verbissbefunden. *AFZ-DerWald* 58: 1302 ff.
  Hindernis: nur gedruckt (Fachzeitschrift, nur gedruckt bzw. über Bibliothek). Wofür: Überlebensprognose verbissener Verjüngung aus Verbissbefunden.
  Nachweis: teilweise bestätigt – Literaturverzeichnis von Clasen u. a. 2015 in Crossref https://api.crossref.org/works/10.1016/j.ecolmodel.2015.03.002 (Allg. Forst Z. 58, S. 1302).
  Anmerkung: Vorname aus DNB-Personendaten (Eckhard Kennel, LMU/TU München) erschlossen; Heft und Endseite nicht ermittelt. Eine Fassung aus dem Jahr 2000 wurde gesucht (DNB, Crossref, Websuche), aber nicht gefunden.
  Suche: `"Die Überlebensprognose" Kennel AFZ-DerWald 2003 Verbissbefunden` · Kennung: `kennel-2003-ueberlebensprognose`
- **Keuling, O.; Stier, N. (2006):** Schwarzwild. Untersuchungen zu Raum- und Habitatnutzung des Schwarzwildes (Sus scrofa L. 1758) in Südwest-Mecklenburg.
  Hindernis: nicht veröffentlicht (Projektzwischenbericht ohne Verlagsangabe; Crossref und DNB ohne Treffer.). Wofür: Kirrmenge laut Jagdpächtern (1.000 kg je 100 ha, bisher nur aus zweiter Hand).
  Nachweis: teilweise bestätigt – Literaturverzeichnis Hohmann und Huckschlag 2010 http://download.maisfakten.de/Feldmais_Kirrmais.pdf.
  Anmerkung: Verlag in der Vorlage nicht genannt.
  Suche: `Keuling Stier 2006 Schwarzwild Raum- und Habitatnutzung Südwest-Mecklenburg` · Kennung: `keuling-stier-2006-schwarzwild-suedwest-mecklenburg`
- **Keuling, Oliver; Stier, Norman; Roth, Mechthild (2008):** How does hunting influence activity and spatial usage in wild boar Sus scrofa L.? *European Journal of Wildlife Research* 54(4): 729–737.
  DOI [10.1007/s10344-008-0204-9](<https://doi.org/10.1007/s10344-008-0204-9>) · Fundort <https://doi.org/10.1007/s10344-008-0204-9>
  Hindernis: Bezahlschranke (Springer). Wofür: Aktivität und Raumnutzung von Wildschweinen unter Jagddruck.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10344-008-0204-9.
  Suche: `"How does hunting influence activity and spatial usage in wild boar" Keuling 2008` · Kennung: `keuling-2008-jagd-aktivitaet-wildschwein`
- **Keuling, Oliver; Stier, Norman; Roth, Mechthild (2008):** Annual and seasonal space use of different age classes of female wild boar Sus scrofa L. *European Journal of Wildlife Research* 54(3): 403–412.
  DOI [10.1007/s10344-007-0157-4](<https://doi.org/10.1007/s10344-007-0157-4>) · ISSN 1612-4642 · Fundort <https://doi.org/10.1007/s10344-007-0157-4>
  Hindernis: Bezahlschranke (Springer, keine freie Fassung geprüft). Wofür: Begutachtete Fassung der Streifgebietswerte aus dem Abschlussbericht Mecklenburg; zur Prüfung der dort genannten Zahlen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10344-007-0157-4.
  Anmerkung: Online 2007, Heft 2008.
  Suche: `"Annual and seasonal space use of different age classes of female wild boar" Keuling` · Kennung: `keuling-2008-wildschwein-streifgebiete-bachen`
- **Keuling, Oliver; Lauterbach, Kirstin; Stier, Norman; Roth, Mechthild (2010):** Hunter feedback of individually marked wild boar Sus scrofa L.: dispersal and efficiency of hunting in northeastern Germany. *European Journal of Wildlife Research* 56(2): 159–167.
  DOI [10.1007/s10344-009-0296-x](<https://doi.org/10.1007/s10344-009-0296-x>) · ISSN 1612-4642 · Fundort <https://doi.org/10.1007/s10344-009-0296-x>
  Hindernis: Bezahlschranke (Springer, keine freie Fassung geprüft). Wofür: Abwanderungsdistanzen markierter Sauen; begutachtete Fassung der Berichtswerte.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10344-009-0296-x.
  Anmerkung: Online 2009, Heft 2010.
  Suche: `"Hunter feedback of individually marked wild boar" Keuling 2010` · Kennung: `keuling-2010-wildschwein-rueckmeldung-abwanderung`
- **Kroth, Werner (1984):** Arbeit zur Bewertung von Schälschäden (Arbeitstitel).
  Hindernis: Zugang ungeklärt (Werk nicht eindeutig ermittelt. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Wertverlust geschälter Bestände (Bewertungsverfahren).
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel nach bisheriger Angabe „Kroth u. a. (1984)“. Gesucht in DNB (per=Kroth, jhr=1984), Crossref (Forstwissenschaftliches Centralblatt) und Websuche: kein Treffer zu Schäle. Sekundär belegt ist nur eine „Bewertungsmethode von Kroth, Sinner und Bartelheimer“ (Diplomarbeit Ungerböck 2010, BOKU Wien), ohne Jahr und Fundstelle. 1984 erschienen nachweislich Kroth/Bartelheimer „Die Walderkrankung als Problem der Waldbewertung“ (Forstwiss. Cbl. 103, 177–186, doi 10.1007/BF02744228) und Kroth/Fischer/Bartelheimer „Belastungen der Forstwirtschaft aus der Schutz- und Erholungsfunktion“ – beide nicht zur Schäle.
  Suche: `Kroth Sinner Bartelheimer 1984 Bewertung Schälschäden Rotwild` · Kennung: `kroth-1984-schaelschaeden-bewertung`
- **Kupferschmid, Andrea D.; Bugmann, Harald (2013):** Timing, light availability and vigour determine the response of Abies alba saplings to leader shoot browsing. *European Journal of Forest Research* 132(1): 47–60.
  DOI [10.1007/s10342-012-0653-2](<https://doi.org/10.1007/s10342-012-0653-2>) · ISSN 1612-4669 · Fundort <https://doi.org/10.1007/s10342-012-0653-2>
  Hindernis: Bezahlschranke (nur über Verlagslizenz; eine freie Fassung (z. B. RERO DOC) ist möglich, wurde aber nicht festgestellt). Wofür: Reaktion junger Tannen auf Leittriebverbiss je Zeitpunkt, Licht und Vitalität.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10342-012-0653-2.
  Suche: `"Timing, light availability and vigour determine the response of Abies alba saplings to leader shoot browsing" Kupferschmid Bugmann 2013` · Kennung: `kupferschmid-2013-tanne-leittriebverbiss`
- **Kupferschmid, Andrea Doris (2017):** The Compensation Capacity of Central European Tree Species in Response to Leader Shoot Browsing. In: Menendez, Abbey; Sands, Nieves (Hrsg.): *Ungulates: Evolution, Diversity and Ecology*. New York, Nova Science Publishers.
  ISBN 978-1-5361-2607-5
  Hindernis: Bezahlschranke (Sammelband im Buchhandel, kein freier Volltext bekannt). Wofür: Kompensationsvermögen je Baumart nach Leittriebverbiss.
  Nachweis: teilweise bestätigt – Buchhandelsangaben Lehmanns https://lehmanns.de/shop/naturwissenschaften/39831317-9781536126075-ungulates (Inhaltsverzeichnis); Amazon-Angaben zu ISBN 1536126071.
  Anmerkung: Kapitel 1 des Bandes; Seitenzahlen nicht ermittelt; Herausgeberangabe nur aus einer Buchhandelsquelle; nicht in DNB/Crossref.
  Suche: `"The Compensation Capacity of Central European Tree Species in Response to Leader Shoot Browsing" Kupferschmid Nova 2017` · Kennung: `kupferschmid-2017-kompensation-leittriebverbiss`
- **Kuratorium für Waldarbeit und Forsttechnik (KWF) (o. J.):** KWF-Praxistest Wuchs- und Schutzhüllen (Ergebnisse).
  Hindernis: Zugang ungeklärt (Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.). Wofür: Vergleichende Praxisprüfung von Hüllentypen (Aufbauzeit, Haltbarkeit, Schäden).
  Nachweis: unbestätigt.
  Anmerkung: Nur erwähnt im Handout Reetz 2018 (Folie 2); ob Ergebnisse veröffentlicht wurden, ist unbekannt.
  Suche: `KWF Praxistest Wuchshüllen Schutzhüllen Reetz Hachenburg` · Kennung: `kwf-praxistest-wuchshuellen`
- **Kuratorium für Waldarbeit und Forsttechnik e. V. (KWF) (o. J.):** Kostenerhebungen zu Wildschutzzaun und Einzelschutz.
  Hindernis: nicht veröffentlicht (keine veröffentlichte Erhebung gefunden; ggf. Anfrage beim KWF). Wofür: Kostensätze für Zaunbau, Zaunkontrolle und Einzelschutz.
  Nachweis: unbestätigt.
  Anmerkung: Keine bestimmte Veröffentlichung ermittelt; Websuche ergab nur ältere Beiträge (Forsttechnische Informationen 1955) und Kostenvergleiche auf waldwissen.net. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.
  Suche: `KWF Kostenerhebung Wildschutzzaun Einzelschutz Kosten je laufender Meter (kwf-online.de)` · Kennung: `kwf-laufend-kosten-zaun-einzelschutz`
- **Kurzenhäuser, Luisa; Beimgraben, Thorsten (2024):** Beitrag zur Eigenbewirtschaftung der Jagd (Titel nicht ermittelt). *Ökojagd*, Heft 2/2024: 5–9.
  Hindernis: nur gedruckt (Verbandszeitschrift, nicht frei online gefunden). Wofür: veröffentlichte Ergebnisse der HFR-Erhebung zu Regiejagden (FC-L01, FC-L02).
  Nachweis: teilweise bestätigt – Literaturverzeichnis von hfr-2026-handbuch-regiejagd.
  Suche: `Kurzenhäuser Beimgraben Ökojagd 2024 Heft 2 Eigenbewirtschaftung` · Kennung: `kurzenhaeuser-beimgraben-2024-oekojagd-regiejagd`
- **Landesforsten Rheinland-Pfalz (2020):** Wildmanagementanweisung (WILMA) vom 1. April 2020, Anlage 6 (zu § 20 Abs. 1): Haltung von brauchbaren Jagdhunden; Anlage 7: Einsatz als anerkannter Schweißhundeführer.
  Hindernis: nicht veröffentlicht (Die frei gefundene PDF-Fassung der WILMA enthält nur das Anlagenverzeichnis, nicht die Anlagen.). Wofür: Zuschusssätze für Dienst-Jagdhunde im Staatswald Rheinland-Pfalz als Vergleich zur sächsischen VwV Jagd (smul-2014-vwv-jagd).
  Nachweis: teilweise bestätigt – WILMA, Anlagenverzeichnis S. 24 https://lms.wald.rlp.de/pluginfile.php/9092/mod_resource/content/1/Grundsatzanweisung%20zum%20Wildtiermanagement%20-%20WILMA.pdf.
  Suche: `Landesforsten Rheinland-Pfalz WILMA Anlage 6 "Haltung von brauchbaren Jagdhunden"` · Kennung: `landesforsten-rlp-2020-wilma-anlage-6`
- **Landesforstverwaltungen der Länder (o. J.):** Zaunkontrollberichte (Kontrolle von Wildschutzzäunen).
  Hindernis: nicht veröffentlicht (interne Verwaltungsunterlagen). Wofür: Ausfallquoten und Kontrollaufwand von Wildschutzzäunen.
  Nachweis: unbestätigt.
  Anmerkung: Keine veröffentlichten Berichte gefunden. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.
  Suche: `Zaunkontrolle Wildschutzzaun Bericht Landesforst Kontrollergebnis` · Kennung: `laender-laufend-zaunkontrollberichte`
- **Lang, Johannes (2010):** Stöberhunde auf Bewegungsjagden: Kurze Läufe – Lange Wege. *Wild und Hund*, Heft 23: 76–81.
  Hindernis: Bezahlschranke (Heftarchiv der Zeitschrift nur kostenpflichtig bzw. gedruckt). Wofür: GPS-Laufleistungen von Stöberhunden nach Rasse (Deutsche Bracke, Westfälische Dachsbracke) als Grundlage für abgedeckte Fläche je Hund und damit Hundezahl je 100 ha bei Bewegungsjagden.
  Nachweis: teilweise bestätigt – Zitiert in Lang 2014, Beitr. Jagd- u. Wildforsch. 39, Literaturliste S. 344–345, https://www.zobodat.at/pdf/Beitr-Jagd-Wildforschung_39_0337-0345.pdf.
  Anmerkung: Nur sekundär belegt; Heftnummer nicht gegengeprüft.
  Suche: `"Kurze Läufe – Lange Wege" Lang Wild und Hund 2010 Heft 23` · Kennung: `lang-2010-stoeberhunde-kurze-laeufe`
- **Langgemach, Torsten; Ditscherlein, E. (2004):** Zum aktuellen Stand der Bejagung von Aaskrähe (Corvus corone), Elster (Pica pica) und Eichelhäher (Garrulus glandarius) in Deutschland. *Berichte zum Vogelschutz* 41: 17–44.
  Hindernis: nur gedruckt (Berichte zum Vogelschutz 41: 17–44; Websuche am 25.12.2026 ohne freie Fassung.). Wofür: Primärquelle der Streckenzahlen (u. a. Nordrhein-Westfalen rund 78.000 Krähen jährlich, geschätzt 39 % des Bestands) ohne erkennbaren Bestandsrückgang; bisher nur sekundär über weissmair-uhl-2009-corviden-monitoring-ooe.
  Nachweis: teilweise bestätigt – Literaturliste in weissmair-uhl-2009-corviden-monitoring-ooe, S. 29 https://www.land-oberoesterreich.gv.at/files/naturschutz_db/Endbericht%20Corviden_2009.pdf.
  Anmerkung: Vorname des Zweitautors nur als Initial belegt; Verfügbarkeit nicht geprüft.
  Suche: `"Zum aktuellen Stand der Bejagung von Aaskrähe" Langgemach Ditscherlein Berichte zum Vogelschutz 41` · Kennung: `langgemach-ditscherlein-2004-bejagung-rabenvoegel`
- **Lavelle, Michael J.; Snow, Nathan P.; Fischer, Justin W.; Halseth, Joe M.; VanNatta, Eric H.; VerCauteren, Kurt C. (2017):** Attractants for wild pigs: current use, availability, needs, and future potential. *European Journal of Wildlife Research* 63(6): Artikel 86.
  DOI [10.1007/s10344-017-1144-z](<https://doi.org/10.1007/s10344-017-1144-z>) · ISSN 1612-4642
  Hindernis: Bezahlschranke (Springer; Repositoriumseintrag ohne geprüften Volltext). Wofür: Übersicht über Lockmittel für Wildschweine (Futter, Duft, Teer, Pheromone) mit Bewertung der Beleglage; Lockstoffe bei der Schwarzwildjagd.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10344-017-1144-z.
  Suche: `"Attractants for wild pigs: current use, availability, needs, and future potential" Lavelle 2017` · Kennung: `lavelle-2017-lockmittel-wildschwein`
- **Lehmann, Bernd (2009):** Einzelschutz kontra Zaun – Entscheidungskriterien für die Auswahl technischer Wildschadensabwehrmittel gegen Wildverbiss. Landesbetrieb Forst Brandenburg, Landeskompetenzzentrum Forst Eberswalde. In: Landesbetrieb Forst Brandenburg (Hrsg.): *Eberswalder Forstliche Schriftenreihe, Band 40*. Eberswalde, Landesbetrieb Forst Brandenburg, Landeskompetenzzentrum Forst Eberswalde, S. 60–66.
  Hindernis: nur gedruckt (Band 40 der Reihe nicht unter der erwarteten Adresse auf forst.brandenburg.de; Bibliothek oder Anfrage in Eberswalde.). Wofür: Rechenweg hinter den Brandenburger Schwellen (Einzelschutz billiger bis etwa 1.000 bzw. 3.000 Pflanzen je ha).
  Nachweis: teilweise bestätigt – Literaturangabe im Faltblatt lfe-2009-einzelschutz-kontra-zaun https://forst.brandenburg.de/sixcms/media.php/9/fb_wilds.pdf.
  Anmerkung: Titel des Sammelbands nicht ermittelt; im Feld in.titel steht ersatzweise Reihe und Band.
  Suche: `Eberswalder Forstliche Schriftenreihe Band 40 Lehmann "Einzelschutz kontra Zaun"` · Kennung: `lehmann-2009-einzelschutz-kontra-zaun`
- **Maillard, Daniel; Gaillard, Jean-Michel; Hewison, Mark A. J.; Ballon, Philippe; Duncan, Patrick; Loison, Anne; Toïgo, Carole; Baubet, Éric (2010):** Ungulates and their management in France. In: Apollonio, Marco; Andersen, Reidar; Putman, Rory (Hrsg.): *European Ungulates and their Management in the 21st Century*. Cambridge, Cambridge University Press, S. 441–474.
  Hindernis: Bezahlschranke. Wofür: Beleg, dass Zähltreiben in Frankreich mit steigender Dichte zunehmend unterschätzten und deshalb durch ICE ersetzt wurden (bisher nur sekundär über ehrhart-2016 und chevrier-2015).
  Nachweis: verifiziert – OpenAlex https://api.openalex.org/works/W828869123; Sammelband W429885054.
  Anmerkung: Mitautoren nach OpenAlex (dort die ersten acht erfasst, weitere möglich).
  Suche: `"Ungulates and their management in France" Maillard 2010 European Ungulates` · Kennung: `maillard-2010-ungulates-management-france`
- **Marques, Fernanda F. C.; Buckland, Stephen T.; Goffin, David; Dixon, Camilla E.; Borchers, David L.; Mayle, Brenda A.; Peace, Andrew J. (2001):** Estimating deer abundance from line transect surveys of dung: sika deer in southern Scotland. *Journal of Applied Ecology* 38(2): 349–363.
  DOI [10.1046/j.1365-2664.2001.00584.x](<https://doi.org/10.1046/j.1365-2664.2001.00584.x>) · ISSN 0021-8901 · Fundort <https://doi.org/10.1046/j.1365-2664.2001.00584.x>
  Hindernis: Bezahlschranke (nach OpenAlex keine freie Fassung). Wofür: Losungszählung als Linientransekt mit Distance Sampling, mit Fehlerzerlegung (Zerfall, Defäkationsrate, Zählung); Beleg für Variationskoeffizienten.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1046/j.1365-2664.2001.00584.x.
  Suche: `"Estimating deer abundance from line transect surveys of dung" Marques 2001` · Kennung: `marques-2001-sika-dung-line-transect`
- **Meek, P. D.; Ballard, G.; Claridge, A.; Kays, R.; Moseby, K.; O’Brien, T.; O’Connell, A.; Sanderson, J.; Swann, D. E.; Tobler, M.; Townsend, S. (2014):** Recommended guiding principles for reporting on camera trapping research. *Biodiversity and Conservation* 23(9): 2321–2343.
  DOI [10.1007/s10531-014-0712-8](<https://doi.org/10.1007/s10531-014-0712-8>) · ISSN 0960-3115 · Fundort <https://doi.org/10.1007/s10531-014-0712-8>
  Hindernis: Bezahlschranke. Wofür: Standardliste, welche Aufstellangaben (Höhe, Ausrichtung, Einstellungen, Köder) dokumentiert werden sollen; Vorlage für die Felder eines Kamerastandorts im Spiel.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10531-014-0712-8.
  Suche: `"Recommended guiding principles for reporting on camera trapping research" Meek 2014` · Kennung: `meek-2014-berichtsstandards-kamerafallen`
- **Meier, Miriam; Stöhr, Dieter; Walde, Janette; Tasser, Erich (2017):** Influence of ungulates on the vegetation composition and diversity of mixed deciduous and coniferous mountain forest in Austria. *European Journal of Wildlife Research* 63(1).
  DOI [10.1007/s10344-017-1087-4](<https://doi.org/10.1007/s10344-017-1087-4>) · ISSN 1612-4642 · Fundort <https://doi.org/10.1007/s10344-017-1087-4>
  Hindernis: Bezahlschranke (Laut OpenAlex keine freie Fassung (23.12.2026); Zugang beim Verlag nicht geprüft.). Wofür: Mögliche weitere Vergleichswerte zum Einfluss des Schalenwilds auf die Verjüngung nach Baumart.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10344-017-1087-4.
  Anmerkung: Artikelnummer bei Crossref nicht angegeben. Ob Zaunpaare ausgewertet wurden, ist nicht geprüft.
  Suche: `"Influence of ungulates on the vegetation composition" Meier 2017` · Kennung: `meier-2017-verbiss-bergmischwald-tirol`
- **Meng, Winfried (1978):** Baumverletzungen durch Transportvorgänge bei der Holzernte: Ausmaß und Verteilung, Folgeschäden am Holz und Versuch ihrer Bewertung. Landesforstverwaltung Baden-Württemberg. Stuttgart: Landesforstverwaltung Baden-Württemberg. (Schriftenreihe der Landesforstverwaltung Baden-Württemberg, Bd. 53).
  DNB <https://d-nb.info/790571013>
  Hindernis: nur gedruckt (vergriffen, nur in Bibliotheken). Wofür: Fäuleausbreitung und Wertverlust nach Rindenverletzungen (Vergleich zur Schäle).
  Nachweis: verifiziert – DNB https://d-nb.info/790571013.
  Anmerkung: 159 S.; behandelt Rückeschäden, nicht Schäle, wird aber für Fäule nach Rindenwunden herangezogen.
  Suche: `"Baumverletzungen durch Transportvorgänge bei der Holzernte" Meng 1978` · Kennung: `meng-1978-baumverletzungen-holzernte`
- **Ministerium für Landwirtschaft, ländliche Räume, Europa und Verbraucherschutz Schleswig-Holstein (o. J.):** Richtlinie zur Hege und Bejagung des Schalenwildes in Schleswig-Holstein (Entwurf 2026).
  Hindernis: nicht veröffentlicht. Wofür: Rotwildzonen (Verdrängung, Korridor) als Vergleich zu Thüringer Einstandsgebieten.
  Nachweis: unbestätigt.
  Anmerkung: nur aus Verbands- und Presseberichten bekannt Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.
  Suche: `Schalenwilderlass Schleswig-Holstein 2026 Rotwild Korridor` · Kennung: `sh-schalenwildrichtlinie-entwurf-2026`
- **Ministerium für Umwelt, Landwirtschaft, Natur- und Verbraucherschutz des Landes Nordrhein-Westfalen (2021):** Richtlinien über die Gewährung von Zuwendungen zur Förderung von Maßnahmen zur Bewältigung der durch Extremwetterereignisse verursachten Folgen im Wald (FöRl Extremwetterfolgen), Fassung 2021, Nr. 2.4.8 Ansitzeinrichtungen.
  Hindernis: Zugang ungeklärt (Fassung 2021 nicht gefunden; die gelesenen Fassungen vom 01.07.2023 und 18.02.2025 auf recht.nrw.de enthalten den Fördertatbestand nicht mehr. Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.). Wofür: Amtlicher Wortlaut des Fördersatzes 150 € je Ansitzeinrichtung an Wiederaufforstungen (bisher nur Pressebericht topagrar-2021-foerderung-ansitzeinrichtungen-nrw).
  Nachweis: teilweise bestätigt – top agrar 09.06.2021 https://www.topagrar.com/jagd-und-wald/news/neue-foerderrichtlinien-150-euro-pro-hochsitz-privaten-waeldern-70808.html.
  Anmerkung: Fundstelle im Ministerialblatt 2021 nicht ermittelt.
  Suche: `FöRl Extremwetterfolgen 2021 "2.4.8" Ansitzeinrichtung Ministerialblatt NRW recht.nrw.de` · Kennung: `mulnv-nrw-2021-foerl-extremwetterfolgen`
- **Mitchell, B.; Rowe, Judith J.; Ratcliffe, P.; Hinge, M. (1985):** Defecation frequency in Roe deer (Capreolus capreolus) in relation to the accumulation rates of faecal deposits. *Journal of Zoology* 207(1): 1–7.
  DOI [10.1111/j.1469-7998.1985.tb04910.x](<https://doi.org/10.1111/j.1469-7998.1985.tb04910.x>) · ISSN 0952-8369 · Fundort <https://doi.org/10.1111/j.1469-7998.1985.tb04910.x>
  Hindernis: Bezahlschranke (Wiley; laut OpenAlex keine freie Fassung (25.12.2026)). Wofür: Primärquelle der Reh-Defäkationsrate (17 bzw. 17–23 Haufen je Tag, bisher nur über Mayle 1999 und Buesching 2014 übernommen).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1469-7998.1985.tb04910.x.
  Suche: `"Defecation frequency in Roe deer" Mitchell Rowe Ratcliffe Hinge 1985` · Kennung: `mitchell-1985-defecation-roe-deer`
- **Moseby, Katherine E.; Selfe, Robert; Freeman, Andrew (2004):** Attraction of auditory and olfactory lures to Feral Cats, Red Foxes, European Rabbits and Burrowing Bettongs. *Ecological Management & Restoration* 5(3): 228–231.
  DOI [10.1111/j.1442-8903.2004.209-8.x](<https://doi.org/10.1111/j.1442-8903.2004.209-8.x>) · ISSN 1442-7001
  Hindernis: Bezahlschranke (Wiley). Wofür: Feldversuch zur Lockwirkung akustischer und olfaktorischer Lockmittel auf Rotfüchse; Ansprechrate von Füchsen auf Rufe außerhalb Nordamerikas.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1442-8903.2004.209-8.x.
  Suche: `"Attraction of auditory and olfactory lures to feral cats, red foxes" Moseby 2004` · Kennung: `moseby-2004-lockmittel-fuchs-katze`
- **Naef-Daenzer, Luzia (1984):** Versuch zum Verjagen von Rabenkrähen (Corvus corone corone) von sprießenden Maisfeldern. *Zeitschrift für Jagdwissenschaft* 30(3): 184–192.
  DOI [10.1007/BF02241771](<https://doi.org/10.1007/BF02241771>) · ISSN 0044-2887
  Hindernis: Bezahlschranke (Springer). Wofür: Versuch zur Wirkung von Vergrämung und aufgehängten toten Krähen auf Maisfeldern; bisher nur sekundär über weissmair-uhl-2009-corviden-monitoring-ooe.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/bf02241771.
  Suche: `"Versuch zum Verjagen von Rabenkrähen" Naef-Daenzer 1984` · Kennung: `naef-daenzer-1984-rabenkraehe-maisfelder`
- **Osmers, N.; Jordan-Fragstein, C.; Müller, M. (2018):** (Titel nicht ermittelt) – Untersuchung von Ansitzeinrichtungen für Bewegungsjagden, TU Dresden.
  Hindernis: Zugang ungeklärt (Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.). Wofür: Auswertung von 2.452 Ansitzeinrichtungen nach Lage, Eignung und Zustand; mögliche Quelle für Standdichte, Bauart und Zustand nach Alter.
  Nachweis: unbestätigt.
  Anmerkung: Nur als Kurzzitat im BioWild-Schlussbericht S. 35; im dortigen Literaturverzeichnis nicht gefunden.
  Suche: `Osmers Jordan-Fragstein Müller 2018 Ansitzeinrichtungen Bewegungsjagd TU Dresden BioWild` · Kennung: `osmers-2018-ansitzeinrichtungen-bewegungsjagd`
- **Prien, Siegfried; Müller, Michael (2010):** Wildschäden im Wald: Ökologische Grundlagen und integrierte Schutzmaßnahmen. 2., überarbeitete und stark erweiterte Auflage. Melsungen: Neumann-Neudamm.
  ISBN 978-3-7888-1310-9 · DNB <https://d-nb.info/1000063909>
  Hindernis: nur gedruckt (Buch im Handel bzw. antiquarisch). Wofür: Toleranzgrenzen der Schäle (Thüringer Bezug, Bewertung tragbarer Schälschäden).
  Nachweis: teilweise bestätigt – DNB https://d-nb.info/1000063909.
  Anmerkung: Bisher „Prien, S. (2004): Thüringer Toleranzgrenzen der Schäle“; eine Prien-Veröffentlichung von 2004 war in DNB und Websuche nicht nachweisbar. Ersatzweise das Standardwerk von Prien gewählt (1. Auflage: Prien 1997, Parey, ISBN 978-3-8263-8486-8, DNB 950691011). Ob es Thüringer Toleranzgrenzen enthält, ist nicht geprüft.
  Suche: `"Wildschäden im Wald" Prien Müller 2010 Neumann-Neudamm` · Kennung: `prien-2010-wildschaeden-im-wald`
- **Reisinger, Felix; Klug, Hermann (2025):** Spatial-temporal analysis of roe deer vehicle collisions in Bavaria. *Journal of Environmental Management* 394: 127507.
  DOI [10.1016/j.jenvman.2025.127507](<https://doi.org/10.1016/j.jenvman.2025.127507>) · ISSN 0301-4797 · Fundort <https://doi.org/10.1016/j.jenvman.2025.127507>
  Hindernis: Bezahlschranke. Wofür: Zeit- und Raummuster von Rehwildunfällen in Bayern als nächstgelegene deutsche Vergleichsgröße zu Thüringen (Tageszeit, Jahreszeit, ggf. Wetter).
  Nachweis: verifiziert – Crossref-Metadaten https://api.crossref.org/works/10.1016/j.jenvman.2025.127507.
  Anmerkung: Ob Wetter- oder Mondgrößen ausgewertet sind, nicht geprüft.
  Suche: `"Spatial-temporal analysis of roe deer vehicle collisions in Bavaria"` · Kennung: `reisinger-2025-rehwildunfaelle-bayern`
- **Roeder, Axel (1970):** Schälschäden des Rotwildes (Cervus elaphus L.) an der Fichte (Picea abies (L.) Karst.): Eine holzbiologische Untersuchung. Dissertation. Göttingen.
  DNB <https://d-nb.info/482071273>
  Hindernis: nur gedruckt (Hochschulschrift 1970, nur in Bibliotheken). Wofür: Fäule nach Schäle an Fichte und daraus folgender Wertverlust.
  Nachweis: verifiziert – DNB https://d-nb.info/482071273.
  Anmerkung: II, 146 S.; Hochschulschrift Göttingen laut Erscheinungsvermerk (Dissertationsvermerk nicht geprüft).
  Suche: `"Schälschäden des Rotwildes" Roeder 1970 Fichte holzbiologische Untersuchung` · Kennung: `roeder-1970-schaelschaeden-fichte`
- **Rovero, Francesco; Zimmermann, Fridolin (Hrsg.) (2016):** Camera Trapping for Wildlife Research. Exeter: Pelagic Publishing.
  ISBN 9781784270483
  Hindernis: Bezahlschranke. Wofür: Handbuch zu Planung, Aufbau und Auswertung von Kamerafallenstudien (Standortwahl, Kamerazahl, Fang-Wiederfang, Besetzungsmodelle, REM); Bemessungsregeln für Mindestaufwand.
  Nachweis: teilweise bestätigt – Open Library https://openlibrary.org/works/OL26744145W.
  Anmerkung: Verlagsort und Zuordnung der ISBN zur Ausgabe (gebunden/broschiert) nicht geprüft.
  Suche: `"Camera Trapping for Wildlife Research" Rovero Zimmermann Pelagic 2016` · Kennung: `rovero-zimmermann-2016-camera-trapping`
- **Simon, Olaf (2014):** Wildäsungsflächen im Rotwildgebiet. *AFZ-DerWald*, Heft 1.
  Hindernis: Bezahlschranke. Wofür: Beurteilung und Behandlung bestehender Wildäsungsflächen (Biotopschutz, Neueinsaat) im Rotwildgebiet.
  Nachweis: teilweise bestätigt – Literaturliste in Hettich & Hohmann 2014, FAWF Rheinland-Pfalz, S. 8 (nur Erstautor und „et al.“ angegeben).
  Anmerkung: Mitautoren nicht ermittelt.
  Suche: `Simon Wildäsungsflächen im Rotwildgebiet AFZ Der Wald 2014 Heft 1` · Kennung: `simon-2014-wildaesungsflaechen-rotwildgebiet`
- **Smart, James C. R.; Ward, Alastair I.; White, Piran C. L. (2004):** Monitoring woodland deer populations in the UK: an imprecise science. *Mammal Review* 34(1–2): 99–114.
  DOI [10.1046/j.0305-1838.2003.00026.x](<https://doi.org/10.1046/j.0305-1838.2003.00026.x>) · ISSN 0305-1838 · Fundort <https://doi.org/10.1046/j.0305-1838.2003.00026.x>
  Hindernis: Bezahlschranke (nach OpenAlex keine freie Fassung; Crossref nennt als Erscheinungsdatum online 18.11.2003, Heft 2004). Wofür: Übersicht zu Genauigkeit und Aufwand der Wald-Hirschzählverfahren, auch Losungszählung; Vergleichsmaßstab für Fehlerspannen im Spiel.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1046/j.0305-1838.2003.00026.x.
  Suche: `"Monitoring woodland deer populations in the UK: an imprecise science" Smart Ward White` · Kennung: `smart-2004-monitoring-woodland-deer-uk`
- **Sodeikat, Gunter; Pohlmeyer, Klaus (2003):** Escape movements of family groups of wild boar Sus scrofa influenced by drive hunts in Lower Saxony, Germany. *Wildlife Biology* 9(s1): 43–49.
  DOI [10.2981/wlb.2003.063](<https://doi.org/10.2981/wlb.2003.063>) · Fundort <https://doi.org/10.2981/wlb.2003.063>
  Hindernis: Bezahlschranke (laut OpenAlex keine freie Fassung). Wofür: Fluchtbewegungen von Wildschweinrotten bei Drückjagden.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2981/wlb.2003.063.
  Anmerkung: Wildlife Biology ist heute Open Access; ob der Jahrgang 2003 frei zugänglich ist, nicht geprüft.
  Suche: `"Escape movements of family groups of wild boar" Sodeikat Pohlmeyer 2003` · Kennung: `sodeikat-2003-fluchtbewegungen-wildschwein`
- **Steiner, Wolfgang; Leisch, Friedrich; Hackländer, Klaus (2014):** A review on the temporal pattern of deer–vehicle accidents: Impact of seasonal, diurnal and lunar effects in cervids. *Accident Analysis & Prevention* 66: 168–181.
  DOI [10.1016/j.aap.2014.01.020](<https://doi.org/10.1016/j.aap.2014.01.020>) · ISSN 0001-4575 · Fundort <https://doi.org/10.1016/j.aap.2014.01.020>
  Hindernis: Bezahlschranke. Wofür: Übersicht über Jahres-, Tages- und Mondmuster von Wildunfällen mit Hirschartigen; Spannweite der Mondeffekte für den Wildunfall-Faktor.
  Nachweis: verifiziert – Crossref-Metadaten https://api.crossref.org/works/10.1016/j.aap.2014.01.020.
  Suche: `"A review on the temporal pattern of deer-vehicle accidents" Steiner 2014` · Kennung: `steiner-2014-wildunfaelle-zeitmuster-review`
- **Stiftung Warentest (2025):** Hundehalterhaftpflicht (Tarifvergleich, 157 Tarife von 73 Anbietern). *Stiftung Warentest Finanzen*, Heft 10/2025.
  Fundort <https://www.test.de/hundehaftpflicht>
  Hindernis: Bezahlschranke (Testergebnisse auf test.de nur gegen Bezahlung; frei nur die Pressemitteilung vom 17.09.2025 (als Steckbrief stiftung-warentest-2025-hundehaftpflicht-pm ausgewertet)). Wofür: Beitragsspannen der Hundehalter-Haftpflicht nach Hundegröße und Leistungsumfang als Kostenparameter für den Spielerhund; prüfen, ob Jagdeinsatz ausgeschlossen oder über die Jagdhaftpflicht gedeckt ist.
  Nachweis: teilweise bestätigt – Pressemitteilung Stiftung Warentest vom 17.09.2025 https://www.test.de/presse/pressemitteilungen/Hundehalterhaftpflicht-So-guenstig-sind-Policen-fuer-Labrador-und-Jack-Russel-6246233-0/.
  Anmerkung: Titel des Heftbeitrags nicht genau ermittelt; Seitenzahlen unbekannt.
  Suche: `Stiftung Warentest Finanzen Oktober 2025 Hundehalterhaftpflicht Test 157 Tarife` · Kennung: `stiftung-warentest-2025-hundehalterhaftpflicht`
- **Strandgaard, Hans (1972):** The roe deer (Capreolus capreolus) population at Kalø and the factors regulating its size. *Danish Review of Game Biology* 7.
  Hindernis: nur gedruckt. Wofür: Langzeitstudie Kalø nach dem Totalabschuss 1950 (Wiederbesiedlung, Zählmethoden gegen bekannten Bestand); Ergänzung zu andersen-1953.
  Nachweis: teilweise bestätigt – Rezensionen in J. Wildl. Manage. (doi 10.2307/3800756) und J. Appl. Ecol. (doi 10.2307/2401889) über Crossref.
  Anmerkung: Band 7 nach geläufigem Zitat; Heft und Seiten nicht geprüft.
  Suche: `Strandgaard 1972 "roe deer population at Kalø" Danish Review of Game Biology` · Kennung: `strandgaard-1972-reh-kaloe-bestand`
- **Szukiel, E. (1978):** Relation between the extent of bark peeling, red deer (Cervus elaphus) density and the estimated carrying capacity of a forest. *Sylwan* 122(10): 37–43.
  Hindernis: nur gedruckt (Sylwan 122 (10): 37–43; Jahrgang 1978 im Netz nicht gefunden (25.12.2026).). Wofür: Dosis-Wirkung in polnischen Wäldern.
  Nachweis: teilweise bestätigt – Literaturverzeichnis cermak-2004-schaele-morkov, S. 28.
  Suche: `"Relation between the extent of bark peeling, red deer (Cervus elaphus) density and the estimated carrying capacity of a forest" Szukiel 1978` · Kennung: `szukiel-1978-schaele-rotwilddichte`
- **Sächsische Landesanstalt für Forsten (LAF) (o. J.):** Modifiziertes Kontrollzaunverfahren. S. 19 S.
  Hindernis: nur gedruckt (ohne Jahr; Anleitung der aufgelösten Landesanstalt, online nicht gefunden). Wofür: Sächsische Arbeitsanleitung für Kontrollzäune mit Arbeitszeit (3–4 Personen, ½ Tag) und Aufnahmeschema; Primärbeleg für die bisher nur sekundär belegte Aufwandsangabe.
  Nachweis: teilweise bestätigt – Literaturangabe [2] in Ullrich & Martens, Weiserflächen machen den Wildeinfluss sichtbar, https://www.sbs.sachsen.de/download/sbs/43_WeiserflaechenMachenWildeinflussSichtbar.pdf.
  Anmerkung: Erscheinungsjahr unbekannt (o. D.).
  Suche: `"Modifiziertes Kontrollzaunverfahren" Landesanstalt für Forsten Sachsen` · Kennung: `laf-sachsen-modifiziertes-kontrollzaunverfahren`
- **Technische Universität Dresden, Fachrichtung Forstwissenschaften, Professur Forstschutz (o. J.):** Projekt zur Effektivierung der Bewegungsjagden in Thüringer Rehwild-Hegegemeinschaften (Arbeitstitel, Ergebnisbericht).
  Hindernis: nicht veröffentlicht (Nur aus einem Rückblick bekannt; kein Bericht und kein Titel gefunden.). Wofür: Thüringer Messwerte zu Strecke, Aufwand und Klassenverteilung von Bewegungsjagden; Grundlage der Verlängerung der Bockjagdzeit auf Bewegungsjagden bis 15. Januar.
  Nachweis: unbestätigt.
  Anmerkung: Erwähnt bei Müller & Klein 2016, Beitr. Jagd- u. Wildforsch. 41: 423, https://www.zobodat.at/pdf/Beitr-Jagd-Wildforschung_41_0415-0428.pdf Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.
  Suche: `TU Dresden Forstschutz Bewegungsjagd Thüringen Rehwild Hegegemeinschaft Jagdzeit Bock 15. Januar` · Kennung: `tud-laufend-bewegungsjagden-thueringen-rehwild`
- **ThüringenForst – Anstalt öffentlichen Rechts (2023):** Präsentation im Obersten Jagdbeirat vom 20.03.2023 (Verbiss nach Mischungsform).
  Hindernis: nicht veröffentlicht (Sitzungsunterlage, ggf. Anfrage bei ThüringenForst oder der obersten Jagdbehörde). Wofür: Verbissreihe der Baumarten nach Mischungsform in Thüringen.
  Nachweis: unbestätigt.
  Anmerkung: Kein öffentlicher Beleg der Sitzung gefunden (Websuche, Parlamentsdokumentation Thüringen). Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.
  Suche: `ThüringenForst Präsentation Oberster Jagdbeirat 20.03.2023 Verbiss` · Kennung: `thueringenforst-2023-praesentation-jagdbeirat`
- **Trinogga, Anna; Fritsch, Guido; Hofer, Heribert; Krone, Oliver (2013):** Are lead-free hunting rifle bullets as effective at killing wildlife as conventional lead bullets? A comparison based on wound size and morphology. *Science of The Total Environment* 443: 226-232.
  DOI [10.1016/j.scitotenv.2012.10.084](<https://doi.org/10.1016/j.scitotenv.2012.10.084>) · ISSN 0048-9697
  Hindernis: Bezahlschranke. Wofür: Wundkanalgröße (CT) und Fluchtstrecken von 34 Stück Schalenwild aus Deutschland; ergänzt die Fluchtstreckenmodelle (Stokke 2018) um deutsche Messwerte.
  Nachweis: verifiziert – Crossref, https://api.crossref.org/works/10.1016/j.scitotenv.2012.10.084.
  Suche: `Trinogga Fritsch Hofer Krone 2013 lead-free bullets wound size morphology` · Kennung: `trinogga-2013-bleifrei-wundgroesse`
- **Trisl, O.; Wode, L.; Akça, A. (1999):** Sechs Jahre Schälschadeninventuren im Niedersächsischen Forstamt Winnefeld. *Forst und Holz* 54(14): 425–428.
  Hindernis: nur gedruckt (Forst und Holz 54; Zeitschrift ohne frei gefundenes Archiv, Websuche am 25.12.2026 ohne Treffer.). Wofür: Beziehung Rotwildstrecke zu Schälrate in Deutschland; gefährdete Alter.
  Nachweis: teilweise bestätigt – Literaturverzeichnis cermak-2004-schaele-morkov, S. 28; candaele-2021-schaele-wallonien.
  Suche: `"Sechs Jahre Schälschadeninventuren im Niedersächsischen Forstamt Winnefeld" Trisl 1999` · Kennung: `trisl-1999-sechs-jahre-schaelinventur`
- **Trisl, Oliver (1998):** Untersuchungen zur Entwicklung eines optimalen Stichprobenverfahrens für die langfristige Beobachtung der Schälschadensituation mit einem Fotoschlüssel zur Altersklassifikation von Schälschäden an Fichte und Buche. Dissertation. Göttingen; Braunschweig: Hainholz. (Hainholz Forstwissenschaften, Bd. 3).
  ISBN 978-3-932622-11-3 · DNB <https://d-nb.info/954247957>
  Hindernis: nur gedruckt (Buchausgabe, keine Online-Fassung gefunden). Wofür: Stichprobenverfahren und Altersansprache von Schälschäden an Fichte und Buche (Grundlage für Neuschäle-Inventuren).
  Nachweis: verifiziert – DNB https://d-nb.info/954247957.
  Anmerkung: Als Dissertation geführt (bisherige Angabe); Hochschulschriftenvermerk im DNB-Datensatz nicht ausgewiesen, Erscheinungsort Göttingen. VI, 230 S.
  Suche: `"Untersuchungen zur Entwicklung eines optimalen Stichprobenverfahrens" Trisl 1998 Hainholz` · Kennung: `trisl-1998-schaelschaden-stichprobe`
- **Ueckermann, E.; Orthwein, L.; Ueckermann, D. (1988):** Modifizierung der mechanisch-biologischen Maßnahmen zum Schälschutz der jüngsten Fichtenaltersstufe. *Zeitschrift für Jagdwissenschaft* 34(1): 36–46.
  DOI [10.1007/BF02241278](<https://doi.org/10.1007/BF02241278>)
  Hindernis: Bezahlschranke. Wofür: Zeitaufwand und Wirkung von Kratzen und Hobeln mit begrenzter Vorästung bei junger Fichte.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/BF02241278.
  Suche: `Ueckermann Orthwein 1988 Schälschutz jüngste Fichtenaltersstufe` · Kennung: `ueckermann-1988-schaelschutz-jungfichte`
- **Ueckermann, Erhard (1981):** Versuche zur Ablenkung der Schäle des Rotwildes (Cervus elaphus L.) von stehenden auf liegende Fichtenstämme, auf aufgeastete Fichtenstämme des Nebenbestandes und auf aufgeastete Stämme auf Rückeschneisen. *Zeitschrift für Jagdwissenschaft* 27(3): 175–189.
  DOI [10.1007/BF02243712](<https://doi.org/10.1007/BF02243712>)
  Hindernis: Bezahlschranke. Wofür: Ob Vorlage liegender Stämme Schäle ablenkt; die LANUV-Broschüre verneint, dass Vorlage Schälschutz ersetzt.
  Nachweis: verifiziert – OpenAlex https://api.openalex.org/works/doi:10.1007/BF02243712.
  Suche: `Ueckermann 1981 Ablenkung der Schäle Rotwild liegende Fichtenstämme` · Kennung: `ueckermann-1981-ablenkung-schaele`
- **unbekannt (Landesjagdverbände oder Landesbehörden) (o. J.):** Erhebung von Jagdpachtpreisen je Hektar nach Revieren (Pachtpreisspiegel).
  Hindernis: Zugang ungeklärt (Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Streuung der Pachtpreise für das Pachtmodul; Prüfung der Behauptung eines Faktors 10.
  Nachweis: unbestätigt.
  Anmerkung: Existenz offen.
  Suche: `Jagdpachtpreise Erhebung Euro je Hektar Landesjagdverband Pachtpreisspiegel` · Kennung: `jagdpachtpreise-erhebung`
- **Urquhart, K. A.; McKendrick, I. J. (2003):** Survey of permanent wound tracts in the carcases of culled wild red deer in Scotland. *Veterinary Record* 152(16): 497-501.
  DOI [10.1136/vr.152.16.497](<https://doi.org/10.1136/vr.152.16.497>)
  Hindernis: Bezahlschranke. Wofür: Trefferlagen und Anteil mehrfach getroffener Stücke an Wildkörpern beim Wildhändler (unabhängig von Selbstangaben der Jäger); Kalibrierung der Trefferlagen-Verteilung im Spiel.
  Nachweis: verifiziert – Crossref, https://api.crossref.org/works?query.bibliographic=Urquhart+McKendrick+permanent+wound+tracts.
  Suche: `Urquhart McKendrick 2003 "permanent wound tracts" culled wild red deer Scotland Veterinary Record` · Kennung: `urquhart-mckendrick-2003-wundkanaele-rotwild`
- **Vasiliauskas, R. (1998):** Patterns of wounding and decay in stems of Quercus robur due to bark peeling. *Scandinavian Journal of Forest Research* 13: 437–441.
  Hindernis: Bezahlschranke. Wofür: Fäule nach Schäle an Eiche; bisher kein Wert.
  Nachweis: teilweise bestätigt – Literaturverzeichnis cukor-2019-sika-schaele-fichte.
  Suche: `"Patterns of wounding and decay in stems of Quercus robur due to bark peeling" Vasiliauskas 1998` · Kennung: `vasiliauskas-1998-eiche-schaelwunden`
- **Vassant, J. (1994):** L'agrainage dissuasif: résultats d'expériences. *Bulletin Mensuel de l'Office National de la Chasse* 191: 101–105.
  Hindernis: nur gedruckt (kein Online-Nachweis gesucht/gefunden; Sonderheft). Wofür: Primärquelle der französischen Ablenkfütterungsversuche (Bedingungen: Dichte, Abstand, Zeitraum).
  Nachweis: unbestätigt – Literaturverzeichnis Linderoth et al. 2010, https://fortbildung-lazbw.lgl-bw.de/lazbw/webbasys/download/Shop/Schwarzwildprojekt_Boeblingen.pdf.
  Anmerkung: Vorname nicht ermittelt. Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.
  Suche: `Vassant 1994 "agrainage dissuasif" Bulletin Mensuel ONC 191` · Kennung: `vassant-1994-ablenkfuetterung-agrainage`
- **Verbundprojekt WiWaldI (Georg-August-Universität Göttingen, TU Dresden, TU München, ANW Deutschland); gefördert von BMEL und BMUV (o. J.):** Einfluss von Schalenwild und Jagd auf Entwicklung, Klimaresilienz und Ökosystemleistungen unserer Wälder (WiWaldI) – Ergebnisberichte.
  freie Fassung <https://tu-dresden.de/bu/umwelt/forst/wb/waldschutz/forschung/forschungsprojekte/laufende-projekte/wiwaldi>
  Hindernis: nicht veröffentlicht (Projekt läuft (Teilprojekt TU Dresden bis 06/2027); bisher nur Projektseiten und Poster). Wofür: Wirkung von Schalenwild und Jagd auf Verjüngung und Waldentwicklung.
  Nachweis: teilweise bestätigt – Projektseiten TU Dresden https://tu-dresden.de/bu/umwelt/forst/wb/waldschutz/forschung/forschungsprojekte/laufende-projekte/wiwaldi und TUM https://www.lss.ls.tum.de/en/ifm/research/ongoing-projects/wiwaldi/.
  Anmerkung: jahr null: laufendes Projekt; Abschlussbericht noch nicht erschienen. Thüringer Bezug: Thüringer Landtag Drs. 7/8217 (Steckbrief tlt-2023-drs-7-8217-wiwaldi).
  Suche: `WiWaldI "Einfluss von Schalenwild und Jagd auf Entwicklung, Klimaresilienz und Ökosystemleistungen" Ergebnisse` · Kennung: `wiwaldi-laufend-ergebnisberichte`
- **Weber, Darius (1988):** Wie und wann Füchse ihre Baue benutzen. *Deutsche Jagd-Zeitung*, Heft 12: 50–56.
  Hindernis: nur gedruckt (Jagdzeitschrift 1988, nicht digital gefunden). Wofür: Einzige genannte Beobachtung, dass intensive Baujagd die Baunutzung der Füchse senkt; bisher nur sekundär über ein Positionspapier eines Tierschutzvereins.
  Nachweis: unbestätigt.
  Anmerkung: Angaben nur aus einem Literaturverzeichnis eines Positionspapiers Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.
  Suche: `Weber 1988 "Wie und wann Füchse ihre Baue benutzen" Deutsche Jagd-Zeitung 12` · Kennung: `weber-1988-fuchs-baunutzung`
- **Weis, Georg Bernd (1997):** Anlage und Pflege von Wildäsungsflächen: ein Leitfaden für die Revierpraxis. Suderburg: Nimrod-Verlag.
  ISBN 978-3-927848-15-3 · DNB <https://d-nb.info/959181911>
  Hindernis: nur gedruckt. Wofür: Kosten, Saatmischungen und Pflegeaufwand von Wildäsungsflächen; Primärquelle für ältere Flächenanteilswerte (Müller/Neumann).
  Nachweis: verifiziert – Deutsche Nationalbibliothek, SRU-Abfrage: https://services.dnb.de/sru/dnb?version=1.1&operation=searchRetrieve&query=tit%3DWild%C3%A4sungsfl%C3%A4chen.
  Suche: `Weis Anlage und Pflege von Wildäsungsflächen Nimrod 1997` · Kennung: `weis-1997-wildaesungsflaechen`
- **Westerkamp, Andre (2025):** Praxishandbuch Fangjagd: Fangplätze, Köder, Fallenbau. Stuttgart: Kosmos. S. 192 S.
  ISBN 978-3-440-18424-0 · DNB <https://d-nb.info/1359873856>
  Hindernis: nur gedruckt (Fachbuch im Handel, keine freie digitale Fassung). Wofür: Kapitel Kunstbaue (Bauweise, Standortwahl, Kosten, Kontrolle) und Einschätzung eines Praktikers zur Wirksamkeit der Bauhundjagd an Kunstbauen; bisher nur Praxisfolien und ein niedersächsischer Kostenansatz.
  Nachweis: verifiziert – DNB https://d-nb.info/1359873856.
  Suche: `Westerkamp "Praxishandbuch Fangjagd" Kosmos 2025 Kunstbaue` · Kennung: `westerkamp-2025-praxishandbuch-fangjagd`
- **Wissmann, Frank (1993):** Multifaktorielle Analyse von Schussverletzungen durch Jagdwaffen. Dissertation.
  DNB <https://d-nb.info/940452715>
  Hindernis: nur gedruckt (keine elektronische Fassung gefunden). Wofür: Primärquelle der Unfallanteile durch Abpraller (13,6 %) sowie Schrot gegen Einzelgeschoss und der Unfallsituationen bei Treib- und Drückjagden (257 Unfälle 1961–1992); bisher nur sekundär zitiert.
  Nachweis: teilweise bestätigt – DNB-Katalog (SRU-Abfrage, IDN 940452715) https://d-nb.info/940452715; Hochschule nicht ermittelt; in einer Dissertation von 2015 als Eigenverlag 1994 zitiert.
  Anmerkung: DNB nennt 1993, die zitierende Arbeit 1994.
  Suche: `Wissmann "Multifaktorielle Analyse von Schussverletzungen durch Jagdwaffen"` · Kennung: `wissmann-1993-schussverletzungen-jagdwaffen`
- **Zannèse, Audrey; Baïsse, Alain; Gaillard, Jean-Michel; Hewison, A. J. Mark; Saint-Hilaire, Karine; Toïgo, Carole; Van Laere, Guy; Morellet, Nicolas (2006):** Hind foot length: an indicator for monitoring roe deer populations at a landscape scale. *Wildlife Society Bulletin* 34(2): 351–358.
  DOI [10.2193/0091-7648(2006)34\[351:HFLAIF\]2.0.CO;2](<https://doi.org/10.2193/0091-7648(2006)34[351:HFLAIF]2.0.CO;2>) · ISSN 0091-7648 · Fundort <https://doi.org/10.2193/0091-7648(2006)34[351:HFLAIF]2.0.CO;2>
  Hindernis: Bezahlschranke (HAL hal-02664369 ohne Datei (openAccess false); eine Kopie auf einer Drittseite ohne erkennbares Recht wurde nicht genutzt). Wofür: Effektgröße Dichte → Hinterlauflänge der Kitze über 13 Jahre und Einfluss nasser/kalter Frühjahre (Störgröße Witterung) für den Körperweiser im Spiel.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2193/0091-7648(2006)34%5B351:HFLAIF%5D2.0.CO;2; HAL https://hal.inrae.fr/hal-02664369.
  Suche: `"Hind foot length: an indicator for monitoring roe deer populations at a landscape scale"` · Kennung: `zannese-2006-hinterlauflaenge-reh`
- **Ökologischer Jagdverband e. V. (ÖJV) (2020):** Stellungnahme zum Referentenentwurf eines Ersten Gesetzes zur Änderung des Bundesjagdgesetzes (Arbeitstitel).
  Hindernis: Zugang ungeklärt (Dokument nicht gefunden. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Position des ökologischen Jagdverbands zur Novelle des Bundesjagdgesetzes 2020/21.
  Nachweis: unbestätigt.
  Anmerkung: Websuche fand nur ÖJV-Stellungnahmen zur BNatSchG-Änderung 2019 und zur Wolfsnovelle 2026. Eigenes Werk: Drei Verbände (AGDW, Familienbetriebe Land und Forst, ÖJV) nahmen zum selben Entwurf Stellung; dieser Eintrag meint die des Verbands ÖJV.
  Suche: `ÖJV Stellungnahme Bundesjagdgesetz Novelle 2020 oejv.de` · Kennung: `oejv-2020-stellungnahme-bjagdg`

## 7. Wolf, Luchs, Muffelwild und weitere Wildarten

- **Baines, D.; Moss, R.; Dugan, D. (2004):** Capercaillie breeding success in relation to forest habitat and predator abundance. *Journal of Applied Ecology* 41(1): 59–71.
  DOI [10.1111/j.1365-2664.2004.00875.x](<https://doi.org/10.1111/j.1365-2664.2004.00875.x>) · ISSN 0021-8901
  Hindernis: Bezahlschranke. Wofür: Bruterfolg des Auerhuhns in Abhängigkeit von Waldstruktur und Fuchs- und Krähenhäufigkeit; Verknüpfung Habitat und Prädation im Auerhuhnmodul.
  Nachweis: verifiziert – Crossref-Metadaten, https://api.crossref.org/works/10.1111/j.1365-2664.2004.00875.x.
  Suche: `"Capercaillie breeding success in relation to forest habitat and predator abundance" Baines 2004` · Kennung: `baines-2004-auerhuhn-bruterfolg-praedatoren`
- **Bellebaum, Jochen; Bock, Christoph (2009):** Influence of ground predators and water levels on Lapwing Vanellus vanellus breeding success in two continental wetlands. *Journal of Ornithology* 150(1): 221–230.
  DOI [10.1007/s10336-008-0341-7](<https://doi.org/10.1007/s10336-008-0341-7>) · ISSN 2193-7192
  Hindernis: Bezahlschranke. Wofür: Ostdeutsche Messung zu Bodenprädatoren und Wasserstand beim Kiebitz; Wasserstand als Stellgröße gegen Prädation im Feuchtwiesenmodul.
  Nachweis: verifiziert – Crossref-Metadaten, https://api.crossref.org/works/10.1007/s10336-008-0341-7.
  Anmerkung: Online 2008, Heft 2009.
  Suche: `"Influence of ground predators and water levels on Lapwing Vanellus vanellus breeding success in two continental wetlands" Bellebaum 2009` · Kennung: `bellebaum-bock-2009-kiebitz-bodenpraedatoren`
- **Briedermann, Lutz (1993):** Unser Muffelwild: aus meinen Erlebnissen bei Forschungen an europäischen Wildschafen. Morschen-Heina: Neumann-Neudamm. (JNN Wildbiologie).
  ISBN 978-3-7888-0653-8 · DNB <https://d-nb.info/930300769> · Fundort <https://d-nb.info/930300769>
  Hindernis: nur gedruckt (vergriffen, antiquarisch). Wofür: Muffelwild: Lebensweise und Nahrung (Forschungen in der DDR).
  Nachweis: verifiziert – DNB https://d-nb.info/930300769.
  Anmerkung: 175 S.
  Suche: `"Unser Muffelwild" Briedermann 1993 Neumann-Neudamm` · Kennung: `briedermann-1993-unser-muffelwild`
- **BUND Landesverband Thüringen mit Albert-Ludwigs-Universität Freiburg (Wildtierökologie) (2021):** Ausbreitungsmodell (individuenbasierte Simulation) zur Luchsbesiedlung des Thüringer Waldes mit und ohne Wiederansiedlung – Ergebnisbericht.
  Hindernis: nicht veröffentlicht (nur Kurzdarstellungen in Verbandsmedien und Landtagsantworten gefunden; Modellbericht mit Wahrscheinlichkeiten nicht online). Wofür: Besiedlungswahrscheinlichkeit des Thüringer Waldes ohne Ansiedlung (im Video rund 11 %) und mit Ansiedlung; Annahmen zur Weibchenabwanderung (FC-X01).
  Nachweis: teilweise bestätigt – BUNDmagazin Thüringen 3/2021 https://www.bund-thueringen.de/fileadmin/thueringen/BUND_Magazin/BUND_Thueringen_0321_final.pdf; Thüringer Landtag Drs. 7/6103 und 7/9668.
  Anmerkung: Titel erschlossen; der genaue Titel des Berichts ist unbekannt. Das Video nennt zusätzlich das IZW als Partner.
  Suche: `Luchs Thüringen Ausbreitungsmodell Simulation Universität Freiburg BUND 25 Jahre Wahrscheinlichkeit Besiedlung Thüringer Wald` · Kennung: `bund-th-uni-freiburg-2021-ausbreitungsmodell-luchs-thueringen`
- **Champagnon, Jocelyn; Guillemain, Matthieu; Elmberg, Johan; Massez, Grégoire; Cavallo, Francois; Gauthier-Clerc, Michel (2011):** Low survival after release into the wild: assessing “the burden of captivity” on Mallard physiology and behaviour. *European Journal of Wildlife Research* 58: 255-267.
  DOI [10.1007/s10344-011-0573-3](<https://doi.org/10.1007/s10344-011-0573-3>)
  Hindernis: Bezahlschranke. Wofür: Überlebensrate ausgesetzter Zuchtstockenten gegenüber wilden Stockenten als Parameter für eine Spielregel „Aussetzen von Enten“.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10344-011-0573-3.
  Suche: `Champagnon "Low survival after release into the wild" Mallard European Journal of Wildlife Research 2012 58 255` · Kennung: `champagnon-2011-stockente-aussetzen-ueberleben`
- **Côté, Isabelle M.; Sutherland, William J. (1997):** The Effectiveness of Removing Predators to Protect Bird Populations. *Conservation Biology* 11(2): 395–405.
  DOI [10.1046/j.1523-1739.1997.95410.x](<https://doi.org/10.1046/j.1523-1739.1997.95410.x>) · ISSN 0888-8892
  Hindernis: Bezahlschranke. Wofür: Erste Metaanalyse: Entnahme erhöht Schlupferfolg und Herbstbestand, Brutbestand weniger; Unterscheidung Bruterfolg gegen Bestand für das Spielmodell.
  Nachweis: verifiziert – Crossref-Metadaten, https://api.crossref.org/works/10.1046/j.1523-1739.1997.95410.x.
  Suche: `"The Effectiveness of Removing Predators to Protect Bird Populations" Côté 1997` · Kennung: `cote-sutherland-1997-praedatorenentnahme`
- **Dobiáš, Kornelia (1990):** Beitrag zur Kenntnis der Ursachen des Schalenauswachsens beim Muffelwild. Dissertation, Akademie der Landwirtschaftswissenschaften der DDR, Berlin.
  DNB <https://d-nb.info/910311722> · Fundort <https://d-nb.info/910311722>
  Hindernis: nur gedruckt (Dissertation A, Maschinenschrift, nicht für den Austausch; nur in wenigen Bibliotheken). Wofür: Ursachen auswachsender Schalen (Schalenerkrankungen) beim Muffelwild.
  Nachweis: verifiziert – DNB https://d-nb.info/910311722.
  Anmerkung: 146, [51], 6 Bl.; Diss. A 1990.
  Suche: `"Beitrag zur Kenntnis der Ursachen des Schalenauswachsens beim Muffelwild" Dobiáš 1990` · Kennung: `dobias-1990-schalenauswachsen-muffelwild`
- **Dubois, Michel; Gerard, Jean-François; Maublanc, Marie-Line (1992):** Seasonal movements of female Corsican mouflon (Ovis ammon) in a Mediterranean mountain range, southern France. *Behavioural Processes* 26(2-3): 155–165.
  DOI [10.1016/0376-6357(92)90010-B](<https://doi.org/10.1016/0376-6357(92)90010-B>) · ISSN 0376-6357 · Fundort <https://doi.org/10.1016/0376-6357(92)90010-B>
  Hindernis: Bezahlschranke (Elsevier, keine freie Fassung geprüft). Wofür: Jahreszeitliche Verlagerungen der Mufflonschafe; Vergleich mit den Wechseln zwischen Sommer- und Wintereinständen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/0376-6357(92)90010-B.
  Suche: `"Seasonal movements of female Corsican mouflon" Dubois 1992` · Kennung: `dubois-1992-mufflon-saisonale-wanderungen`
- **Gosling, L. M. (1981):** Climatic determinants of spring littering by feral coypus, Myocastor coypus. *Journal of Zoology* 195(3): 281–288.
  DOI [10.1111/j.1469-7998.1981.tb03465.x](<https://doi.org/10.1111/j.1469-7998.1981.tb03465.x>) · ISSN 0952-8369 · Fundort <https://doi.org/10.1111/j.1469-7998.1981.tb03465.x>
  Hindernis: Bezahlschranke (Wiley). Wofür: Einfluss kalter Winter auf Würfe und Überleben der Nutria; Kälteereignis in der Bestandsgleichung.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1469-7998.1981.tb03465.x.
  Suche: `"Climatic determinants of spring littering by feral coypus"` · Kennung: `gosling-1981-nutria-klima-wurf`
- **Gottschalk, Eckhard; Beeke, Werner (2014):** Wie ist der drastische Rückgang des Rebhuhns (Perdix perdix) aufzuhalten? Erfahrungen aus zehn Jahren mit dem Rebhuhnschutzprojekt im Landkreis Göttingen. *Berichte zum Vogelschutz* 51: 95-116.
  Hindernis: nur gedruckt (Keine Verlags-Freifassung gefunden; Abschriften auf Drittseiten wurden nicht genutzt). Wofür: Ausführliche Auswertung des Göttinger Projekts: Nestüberleben je Struktur, Kükenüberleben, Wintersterblichkeit und Schwellenwert Blühstreifenanteil für die Bestandsgleichung Rebhuhn (Kurzfassung gottschalk-2013-rebhuhnschutzprojekt-goettingen gelesen).
  Nachweis: teilweise bestätigt – Titelangabe des Aufsatzes im Suchauszug (25.12.2026); an keinem Katalog gesehen.
  Suche: `Gottschalk Beeke 2014 "Berichte zum Vogelschutz" 51 Rebhuhn Göttingen` · Kennung: `gottschalk-2014-rebhuhn-rueckgang-goettingen`
- **Hohmann, Ulf; Bartussek, Ingo (2018):** Der Waschbär. 4., aktualisierte Auflage. Reutlingen: Oertel + Spörer.
  ISBN 978-3-88627-319-5 · DNB <https://d-nb.info/1160333394> · Fundort <https://d-nb.info/1160333394>
  Hindernis: nur gedruckt (Buchhandel bzw. antiquarisch). Wofür: Biologie und Management des Waschbären in Deutschland.
  Nachweis: verifiziert – DNB https://d-nb.info/1160333394.
  Anmerkung: Neueste Auflage gewählt (4. Aufl. [2018], 200 S.; mit einem Beitrag von B. Böer). Frühere Auflagen 2001, 2005, 2011.
  Suche: `"Der Waschbär" Hohmann Bartussek 2018 Oertel Spörer` · Kennung: `hohmann-2018-waschbaer`
- **Kurt, Fred (2002):** Das Reh in der Kulturlandschaft: Ökologie, Sozialverhalten, Jagd und Hege. Stuttgart: Kosmos.
  ISBN 978-3-440-09397-9 · DNB <https://d-nb.info/964667363>
  Hindernis: nur gedruckt (Buchhandel oder Bibliothek). Wofür: Feldbiologische Darstellung von Brunftverhalten und Lautgebung des Rehs (Fiepen, Sprengfiep) und der Blattjagd; keine Messstudie zur Blattjagd gefunden, daher Fachbuch als nächstbeste Quelle.
  Nachweis: verifiziert – DNB https://d-nb.info/964667363.
  Suche: `"Das Reh in der Kulturlandschaft" Kurt 2002 Kosmos` · Kennung: `kurt-2002-reh-kulturlandschaft`
- **Kéry, Marc; Gardner, Beth; Stoeckle, Tabea; Weber, Darius; Royle, J. Andrew (2011):** Use of Spatial Capture-Recapture Modeling and DNA Data to Estimate Densities of Elusive Animals. *Conservation Biology* 25(2): 356–364.
  DOI [10.1111/j.1523-1739.2010.01616.x](<https://doi.org/10.1111/j.1523-1739.2010.01616.x>) · ISSN 0888-8892 · Fundort <https://doi.org/10.1111/j.1523-1739.2010.01616.x>
  Hindernis: Bezahlschranke. Wofür: Wildkatzendichte aus Lockstock-Genetik mit räumlichem Fang-Wiederfang (Basler Jura, 29 je 100 km² laut Maronde u. a. 2020); Gegenstück zur Kamera-Methode.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1523-1739.2010.01616.x; USGS-Nachweis https://pubs.usgs.gov/publication/70004016.
  Anmerkung: Freie Fassung nicht geprüft; ggf. über USGS Publications Warehouse.
  Suche: `"Use of Spatial Capture-Recapture Modeling and DNA Data to Estimate Densities of Elusive Animals" Kéry` · Kennung: `kery-2011-wildkatze-genetik-scr`
- **Lippitsch, Paul; Kühl, Hjalmar; Reinhardt, Ilka; Kluth, Gesa; Böcker, Felix; Kruk, Maria; Michler, Frank-Uwe; Schumann, Heiner; Teubner, Jana; Teubner, Jens; Trost, Martin; Weber, Hannah (2024):** Feeding dynamics of the wolf (Canis lupus) in the anthropogenic landscape of Germany: a 20-year survey. *Mammalian Biology* 104(2): 151–163.
  DOI [10.1007/s42991-024-00399-2](<https://doi.org/10.1007/s42991-024-00399-2>) · ISSN 1616-5047 · Fundort <https://doi.org/10.1007/s42991-024-00399-2>
  Hindernis: Bezahlschranke (Springer, nur über Lizenz). Wofür: Wolfsnahrung in Deutschland über 20 Jahre (Beuteanteile Reh, Rothirsch, Wildschwein, Muffel).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s42991-024-00399-2.
  Suche: `"Feeding dynamics of the wolf (Canis lupus) in the anthropogenic landscape of Germany" Lippitsch 2024` · Kennung: `lippitsch-2024-wolf-nahrung`
- **Marboutin, E.; Bray, Y.; Péroux, R.; Mauvy, B.; Lartiges, A. (2003):** Population dynamics in European hare: breeding parameters and sustainable harvest rates. *Journal of Applied Ecology* 40(3): 580–591.
  DOI [10.1046/j.1365-2664.2003.00813.x](<https://doi.org/10.1046/j.1365-2664.2003.00813.x>) · ISSN 0021-8901
  Hindernis: Bezahlschranke (OpenAlex meldet keinen frei zugänglichen Volltext (oa_status closed)). Wofür: Primärquelle des Populationsmodells, aus dem Hessen die Feldhasen-Entnahmeanteile (70/90 % des Zuwachses, 10 % des Herbstbesatzes) ableitet; Prüfung der Bejagungsschwellen im Eintrag verfahren/treibjagd-niederwild.md.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1046/j.1365-2664.2003.00813.x; OpenAlex https://api.openalex.org/works/doi:10.1046/j.1365-2664.2003.00813.x.
  Suche: `"Population dynamics in European hare: breeding parameters and sustainable harvest rates" Marboutin 2003` · Kennung: `marboutin-2003-feldhase-nachhaltige-entnahme`
- **McComb, Karen E. (1991):** Female choice for high roaring rates in red deer, Cervus elaphus. *Animal Behaviour* 41(1): 79–88.
  DOI [10.1016/S0003-3472(05)80504-4](<https://doi.org/10.1016/S0003-3472(05)80504-4>) · ISSN 0003-3472
  Hindernis: Bezahlschranke (Elsevier, nicht frei). Wofür: Abspielversuch zur Bevorzugung hoher Röhrraten durch Alttiere; Frage, ob häufiges Rufen beim Hirschruf mehr Wild bringt.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/S0003-3472(05)80504-4; OpenAlex https://openalex.org/W2001484180.
  Suche: `"Female choice for high roaring rates in red deer" McComb 1991 Animal Behaviour` · Kennung: `mccomb-1991-roehrrate-partnerwahl`
- **Meißner (2020):** Muffelwild (Schalenerkrankungen) (Arbeitstitel).
  Hindernis: Zugang ungeklärt (Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Muffelwild: Schalenerkrankungen (Moderhinke).
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel; weder in DNB, Crossref, der Publikationsliste der Wildökologie TU Dresden (dort Meißner, M. u. a. 2020 nur zu Rothirschen, BfN-Skripten 557) noch per Websuche gefunden. Der belegbare Thüringer Beitrag zur Moderhinke ist Kersting/Schönfeld/Neumann (2022), hier als eigenes Objekt geführt (kersting-2022-moderhinke-muffelwild-thueringen).
  Suche: `Meißner 2020 Muffelwild` · Kennung: `meissner-2020-muffelwild`
- **Michler, F.-U.; Köhnemann, B. A. (2009):** Maskierte Langfinger auf dem Vormarsch – Waschbären in Mecklenburg-Vorpommern. Aktueller Wissensstand über potentielle Auswirkungen der Waschbärenbesiedlung und Hinweise zur Bejagung. In: Stubbe, M.; Böhning, V. (Hrsg.): *Neubürger und Heimkehrer in der Wildtierfauna*. Halle, S. 51–61.
  Hindernis: nur gedruckt. Wofür: Quelle der oft zitierten Aussage, Einzelentnahmen könnten die Waschbärdichte kurzfristig erhöhen; Prüfung am Original für den Streitpunkt Bejagungswirkung.
  Nachweis: teilweise bestätigt – Literaturverzeichnis Görner 2011, Beitr. Jagd- u. Wildforsch. 36, S. 518, https://www.zobodat.at/pdf/Beitr-Jagd-Wildforschung_36_0515-0519.pdf.
  Anmerkung: Vornamen nur als Initialen belegt; Verlag nicht ermittelt.
  Suche: `"Maskierte Langfinger auf dem Vormarsch" Michler Köhnemann 2009` · Kennung: `michler-koehnemann-2009-waschbaer-mv`
- **Morellet, Nicolas; Bonenfant, Christophe; Börger, Luca; Ossi, Federico; Cagnacci, Francesca; Heurich, Marco; Kjellander, Petter; Linnell, John D. C.; Nicoloso, Sandro; Sustr, Pavel; Urbano, Ferdinando; Mysterud, Atle (2013):** Seasonality, weather and climate affect home range size in roe deer across a wide latitudinal gradient within Europe. *Journal of Animal Ecology* 82(6): 1326–1339.
  DOI [10.1111/1365-2656.12105](<https://doi.org/10.1111/1365-2656.12105>) · ISSN 0021-8790 · Fundort <https://doi.org/10.1111/1365-2656.12105>
  Hindernis: Bezahlschranke. Wofür: Wirkung von Temperatur, Schnee und Niederschlag auf Streifgebietsgröße des Rehs in europäischen Populationen (u. a. Nationalpark Bayerischer Wald); Schneehöhen-Schwelle für reduzierte Bewegung.
  Nachweis: verifiziert – Crossref-Metadaten https://api.crossref.org/works/10.1111/1365-2656.12105.
  Anmerkung: Verlagsseite (Wiley) verweigerte den automatischen Abruf; ob eine freie Fassung existiert, nicht geprüft.
  Suche: `"Seasonality, weather and climate affect home range size in roe deer" Morellet 2013` · Kennung: `morellet-2013-reh-streifgebiet-wetter-europa`
- **N. N. (2009):** Elch in Ostthüringen (Arbeitstitel). *Beiträge zur Jagd- und Wildforschung*.
  ISSN 1436-3895
  Hindernis: Zugang ungeklärt (Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Zuwanderung von Elchen nach Thüringen.
  Nachweis: unbestätigt.
  Anmerkung: Werk nicht ermittelt: Websuche am 25.12.2026 sowie Crossref, OpenAlex und DNB ohne passenden Beitrag. Bisher: Arbeitstitel; im Artikelverzeichnis der Reihe (Zobodat, Suche „Elch“) kein Beitrag zu Ostthüringen. Belegt ist eine Kurzmeldung: Schulenburg, J. (2010): „Altenberger“ Elch (Alces alces) wandert nach Hessen. Mitteilungen für sächsische Säugetierfreunde 2010: 45–46 (Elch 2009 u. a. in Ostthüringen und bei Friedrichroda), frei unter https://www.zobodat.at/pdf/Mitt-Saechs-Sauegetierfreunde_2010_0045-0046.pdf.
  Suche: `Elch Ostthüringen 2009 "Beiträge zur Jagd- und Wildforschung"` · Kennung: `beitraege-2009-elch-ostthueringen`
- **Nehring, Stefan (2018):** Warum der gebietsfremde Waschbär naturschutzfachlich eine invasive Art ist – trotz oder gerade wegen aktueller Forschungsergebnisse. *Natur und Landschaft* 93(9/10): 453–461.
  DOI [10.17433/9.2018.50153629.453-461](<https://doi.org/10.17433/9.2018.50153629.453-461>) · DNB <https://d-nb.info/123746885X>
  Hindernis: Bezahlschranke (Kohlhammer; die Nationalbibliothek gibt die Datei nur an ihren Lesesaalrechnern frei (25.12.2026).). Wofür: Gegenposition zu Michler 2016/2020 (Lager „erheblich invasiv“) mit Fallbelegen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.17433/9.2018.50153629.453-461; DNB https://d-nb.info/123746885X.
  Suche: `"Warum der gebietsfremde Waschbär naturschutzfachlich eine invasive Art ist" Nehring 2018` · Kennung: `nehring-2018-waschbaer-invasiv`
- **Pipia, Anna; Ciuti, Simone; Grignolio, Stefano; Luchetti, Sara; Madau, Rossana; Apollonio, Marco (2008):** Influence of sex, season, temperature and reproductive status on daily activity patterns in Sardinian mouflon (Ovis orientalis musimon). *Behaviour* 145(12): 1723–1745.
  DOI [10.1163/156853908786279628](<https://doi.org/10.1163/156853908786279628>) · ISSN 0005-7959 · Fundort <https://doi.org/10.1163/156853908786279628>
  Hindernis: Bezahlschranke. Wofür: Temperaturwirkung auf die Tagesaktivität von Muffelwild; bisher keine Wetter- oder Aktivitätskurve für Muffel in der Wissensbasis.
  Nachweis: verifiziert – Crossref-Metadaten https://api.crossref.org/works/10.1163/156853908786279628.
  Anmerkung: Autorenreihenfolge nach Literaturangabe in Ensing et al. 2014 (PLoS ONE); Crossref führt die Namen in anderer Reihenfolge.
  Suche: `"daily activity patterns in Sardinian mouflon" Pipia 2008 Behaviour` · Kennung: `pipia-2008-mufflon-aktivitaet-temperatur`
- **Salgado, Iván (2018):** Is the raccoon (Procyon lotor) out of control in Europe? *Biodiversity and Conservation* 27(9): 2243–2256.
  DOI [10.1007/s10531-018-1535-9](<https://doi.org/10.1007/s10531-018-1535-9>) · Fundort <https://doi.org/10.1007/s10531-018-1535-9>
  Hindernis: Bezahlschranke (Springer, nur über Lizenz). Wofür: Waschbär als invasive Art in Europa.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10531-018-1535-9.
  Suche: `"Is the raccoon (Procyon lotor) out of control in Europe?" Salgado 2018` · Kennung: `salgado-2018-waschbaer-europa`
- **Schwarz, S.; Sutor, A.; Litzbarski, H. (2005):** Bejagung des Rotfuchses Vulpes vulpes im NSG Havelländisches Luch zugunsten der Großtrappe Otis tarda. *Vogelwelt* 126: 341–345.
  Hindernis: nur gedruckt. Wofür: Einzige gefundene deutsche Auswertung eines Fuchsprämienprogramms (1992–2002, rund 12.000 ha) mit Strecken und Wirkung auf den Großtrappen-Bruterfolg; Aufwandszahlen für das Spiel.
  Nachweis: teilweise bestätigt – Literaturverzeichnis in Litzbarski, Borchert & Watzke 2022, Otis 29, https://www.zobodat.at/pdf/Otis_29_0057-0075.pdf.
  Suche: `"Bejagung des Rotfuchses" Havelländisches Luch Großtrappe Schwarz Sutor Litzbarski Vogelwelt 2005` · Kennung: `schwarz-2005-fuchsbejagung-havellaendisches-luch`
- **Smith, Rebecca K.; Pullin, Andrew S.; Stewart, Gavin B.; Sutherland, William J. (2011):** Is nest predator exclusion an effective strategy for enhancing bird populations? *Biological Conservation* 144(1): 1–10.
  DOI [10.1016/j.biocon.2010.05.008](<https://doi.org/10.1016/j.biocon.2010.05.008>) · ISSN 0006-3207
  Hindernis: Bezahlschranke. Wofür: Metaanalyse zu Zäunen und Nestkörben als Gegenstück zur Bejagung; Effektgröße Zaun gegen Jagd im Spielmodell.
  Nachweis: verifiziert – Crossref-Metadaten, https://api.crossref.org/works/10.1016/j.biocon.2010.05.008.
  Suche: `"Is nest predator exclusion an effective strategy for enhancing bird populations?" Smith 2011` · Kennung: `smith-2011-nestschutz-praedatorenausschluss`
- **Thiele (1985):** Muffelwild (Nahrung, Schalenerkrankungen) (Arbeitstitel).
  Hindernis: Zugang ungeklärt (Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Muffelwild: Nahrung bzw. Schalenerkrankungen.
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel; in DNB (tit=Muffelwild/Mufflon, jhr=1985), Crossref und Websuche nicht gefunden. Möglicherweise eine unveröffentlichte Abschlussarbeit (DDR).
  Suche: `Thiele 1985 Muffelwild` · Kennung: `thiele-1985-muffelwild`
- **Thüringer Landesamt für Umwelt, Bergbau und Naturschutz (TLUBN) (2024):** Marderhund in Thüringen (Arbeitstitel). *Landschaftspflege und Naturschutz in Thüringen* 60(1): 38–42.
  ISSN 0323-8253 · DNB <https://d-nb.info/1352617056> · Fundort <https://d-nb.info/1352617056>
  Hindernis: nur gedruckt (Heft gedruckt; Zeitschriftenseite des TLUBN hinter Captcha, ob frei als PDF nicht prüfbar). Wofür: Verbreitung und Ausbreitung des Marderhunds in Thüringen.
  Nachweis: teilweise bestätigt – DNB (Heft) https://d-nb.info/1352617056.
  Anmerkung: Heft 60(1) 2024 in der DNB nachgewiesen; Autor und genauer Titel des Beitrags S. 38–42 nicht ermittelt (Inhaltsverzeichnis nicht erreichbar).
  Suche: `"Landschaftspflege und Naturschutz in Thüringen" 60 Heft 1 2024 Marderhund` · Kennung: `tlubn-2024-marderhund-thueringen`
- **Thüringer Landesamt für Verbraucherschutz (TLV) (o. J.):** Jahresberichte des Thüringer Landesamtes für Verbraucherschutz (Untersuchungen an Wild- und Fallwild).
  Hindernis: Zugang ungeklärt (Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Krankheiten und Todesursachen bei Wild in Thüringen.
  Nachweis: unbestätigt.
  Anmerkung: Laufende Reihe; kein Jahresbericht mit Wilddiagnostik per Websuche gefunden. Verwandter Beleg aus dem Haus: Bocklisch, H. u. a. (2011): Krankheiten und Todesursachen bei Marderartigem Raubwild in Thüringen. Beiträge zur Jagd- und Wildforschung 36: 489–499 (frei unter https://www.zobodat.at/pdf/Beitr-Jagd-Wildforschung_36_0489-0499.pdf).
  Suche: `Thüringer Landesamt für Verbraucherschutz Jahresbericht Wild Fallwild Tiergesundheit verbraucherschutz.thueringen.de` · Kennung: `tlv-laufend-jahresberichte-wilddiagnostik`
- **Thüringer Landtag, 8. Wahlperiode; Antwort der Landesregierung (2026):** Antwort der Landesregierung auf die Kleine Anfrage 8/3294 „Zukunft des Muffelwilds in Thüringen: Auswirkungen der Wolfsrückkehr und Perspektiven eines angepassten Wolfsmanagements (Teil I)“.
  Hindernis: nicht veröffentlicht (Antwort am 20.12.2026 noch nicht veröffentlicht). Wofür: Amtliche Angaben zu Bestand und Schutz des Muffelwilds bei Wolfspräsenz.
  Nachweis: teilweise bestätigt – Kleine Anfrage 8/3294 https://parldok.thueringer-landtag.de/ParlDok/dokument/109960/8_3294_zukunft_des_muffelwilds_in_thueringen_auswirkungen_der_wolfsrueckkehr_und_perspektiven_eines_angepassten_wolfsmanagements_teil_i.pdf.
  Anmerkung: Anfrage vom 27.10.2026 belegt (Steckbrief tlt-2026-ka-8-3294-muffelwild-wolf); Antwort erscheint als eigene Drucksache.
  Suche: `Thüringer Landtag Kleine Anfrage 8/3294 Muffelwild Wolf Antwort` · Kennung: `tlt-2026-drs-8-3294-antwort`
- **Thüringer Landtag, 8. Wahlperiode; Antwort der Landesregierung (2026):** Antwort der Landesregierung auf die Kleine Anfrage 8/3306 „Zukunft des Muffelwilds in Thüringen: Auswirkungen der Wolfsrückkehr und Perspektiven eines angepassten Wolfsmanagements (Teil II)“.
  Hindernis: nicht veröffentlicht (Antwort am 20.12.2026 noch nicht veröffentlicht). Wofür: Amtliche Angaben zu Bestand und Schutz des Muffelwilds bei Wolfspräsenz.
  Nachweis: teilweise bestätigt – Kleine Anfrage 8/3294 (Teil I, verweist auf Teil II) https://parldok.thueringer-landtag.de/ParlDok/dokument/109960/8_3294_zukunft_des_muffelwilds_in_thueringen_auswirkungen_der_wolfsrueckkehr_und_perspektiven_eines_angepassten_wolfsmanagements_teil_i.pdf.
  Anmerkung: Anfrage vom 27.10.2026 laut Steckbrief tlt-2026-ka-8-3294-muffelwild-wolf.
  Suche: `Thüringer Landtag Kleine Anfrage 8/3306 Muffelwild Wolf Teil II Antwort` · Kennung: `tlt-2026-drs-8-3306-antwort`
- **Thüringer Landtag, 8. Wahlperiode; Antwort der Landesregierung (2026):** Antwort der Landesregierung auf die Kleine Anfrage 8/3415 (Strecken im Landesforst, Muffelwild).
  Hindernis: nicht veröffentlicht (Antwort am 20.12.2026 noch nicht veröffentlicht). Wofür: Strecken von Muffelwild und weiteren Schalenwildarten im Staatswald.
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel; Titel und Datum der Anfrage nicht ermittelt (ParlDok-Suche für Automaten gesperrt, Websuche ohne Treffer). Vermutlich eine Anfrage der AfD-Fraktion zu Strecken im Landesforst. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.
  Suche: `Thüringer Landtag Kleine Anfrage 8/3415` · Kennung: `tlt-2026-drs-8-3415-antwort`
- **van Loon, E. Emiel; Bos, Daan; van Hellenberg Hubar, Caspara J.; Ydenberg, Ron C. (2017):** A historical perspective on the effects of trapping and controlling the muskrat (Ondatra zibethicus) in the Netherlands. *Pest Management Science* 73(2): 305–312.
  DOI [10.1002/ps.4270](<https://doi.org/10.1002/ps.4270>) · ISSN 1526-498X · Fundort <https://doi.org/10.1002/ps.4270>
  Hindernis: Bezahlschranke (Wiley, Lizenz nur Nutzungsbedingungen). Wofür: Langjährige Fangzahlen und Fangaufwand beim Bisam als Grundlage für den Zusammenhang Aufwand–Bestand.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1002/ps.4270.
  Anmerkung: Online 2016 erschienen, Heft 2017.
  Suche: `"A historical perspective on the effects of trapping and controlling the muskrat"` · Kennung: `vanloon-2017-bisam-fang-historisch`
- **Wahlström, L. Kjell; Liberg, Olof (1995):** Patterns of dispersal and seasonal migration in roe deer (Capreolus capreolus). *Journal of Zoology* 235(3): 455-467.
  DOI [10.1111/j.1469-7998.1995.tb01762.x](<https://doi.org/10.1111/j.1469-7998.1995.tb01762.x>) · ISSN 0952-8369 · Fundort <https://doi.org/10.1111/j.1469-7998.1995.tb01762.x>
  Hindernis: Bezahlschranke. Wofür: Klassische Werte zu Abwanderungsanteil, -alter und -distanz von Jährlingen nach Geschlecht sowie saisonaler Wanderung (Schweden) – Vergleich zu den französischen Werten.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1469-7998.1995.tb01762.x.
  Suche: `"Patterns of dispersal and seasonal migration in roe deer" Wahlström Liberg 1995 Journal of Zoology` · Kennung: `wahlstroem-liberg-1995-reh-abwanderung-wanderung`
- **Wotschikowsky, Ulrich (2013):** Rückkehr der Wölfe – werden die Jäger überflüssig?
  Hindernis: nicht veröffentlicht (Vortragsunterlage zum Wald-Wild-Kurs 2013 des Schweizerischen Forstvereins; frühere Webadresse beim Forstverein liefert 404). Wofür: Wolfszahlen und Wirkung auf Schalenwildstrecken in der Lausitz.
  Nachweis: teilweise bestätigt – Literaturverzeichnis von Kupferschmid & Bollmann 2016, https://www.dora.lib4ri.ch/wsl/dload/wsl:5484/PDF/view.
  Anmerkung: Nur sekundär belegt; Vortrag bzw. Tagungsunterlage, nicht als Publikation nachgewiesen. Verwandte Werke: Wotschikowsky, U. (2006): Wölfe, Jagd und Wald in der Oberlausitz (Gutachten im Auftrag des Staatlichen Museums für Naturkunde Görlitz, frei unter https://www.wolf.sachsen.de/download/WolfWaldJagd_Oberlausitz_2006.pdf); Wotschikowsky, U. ([2007]): Wölfe und Jäger in der Oberlausitz. Rietschen: Freundeskreis Wölfe in der Lausitz, 52 S. (DNB https://d-nb.info/1012941442).
  Suche: `"Rückkehr der Wölfe" "werden die Jäger überflüssig" Wotschikowsky 2013 Wald-Wild-Kurs Schweizerischer Forstverein` · Kennung: `wotschikowsky-2013-lausitz-wolfszahlen`
- **Zalewski, Andrzej; Jędrzejewski, Włodzimierz (2006):** Spatial organisation and dynamics of the pine marten Martes martes population in Białowieża Forest (E Poland) compared with other European woodlands. *Ecography* 29(1): 31–43.
  DOI [10.1111/j.2005.0906-7590.04313.x](<https://doi.org/10.1111/j.2005.0906-7590.04313.x>) · ISSN 0906-7590
  Hindernis: Bezahlschranke. Wofür: Baummarderdichten (laut Katalogangabe 3,6–7,6 Tiere je 10 km² in Białowieża) und Vergleich europäischer Wälder, Abhängigkeit von Waldmäusen – Grundlage für eine Baummarder-Hintergrundpopulation im Waldspiel.
  Nachweis: verifiziert – Crossref-Suche https://api.crossref.org/works?query.bibliographic=Zalewski+Jedrzejewski+pine+marten+Bialowieza.
  Suche: `"Spatial organisation and dynamics of the pine marten" Zalewski Jedrzejewski Ecography 2006` · Kennung: `zalewski-jedrzejewski-2006-baummarder-bialowieza`

## 8. Vögel, Klanglandschaft und akustisches Monitoring

- **Fischer, Jürgen; Steinlechner, Daniela; Zehm, Andreas; Poniatowski, Dominik; Fartmann, Thomas; Beckmann, Armin; Stettmer, Christian (2020):** Die Heuschrecken Deutschlands und Nordtirols: bestimmen – beobachten – schützen. 2., korrigierte Auflage. Wiebelsheim: Quelle & Meyer.
  ISBN 978-3-494-01795-2 · DNB <https://d-nb.info/1175307890>
  Hindernis: nur gedruckt (im Buchhandel lieferbar). Wofür: Heuschrecken: Gesänge, Phänologie und Lebensräume (Bestimmungsbuch).
  Nachweis: verifiziert – DNB https://d-nb.info/1175307890.
  Anmerkung: Neueste Auflage gewählt; 1. Auflage 2016 (ISBN 978-3-494-01670-2, DNB 1073260046, hrsg. von der Bayerischen Akademie für Naturschutz und Landespflege).
  Suche: `"Die Heuschrecken Deutschlands und Nordtirols" Fischer Quelle & Meyer` · Kennung: `fischer-2020-heuschrecken-deutschlands`
- **Flade, Martin (1994):** Die Brutvogelgemeinschaften Mittel- und Norddeutschlands: Grundlagen für den Gebrauch vogelkundlicher Daten in der Landschaftsplanung. Eching: IHW-Verlag.
  ISBN 978-3-930167-00-5 · DNB <https://d-nb.info/941074765>
  Hindernis: nur gedruckt (vergriffen, antiquarisch oder Bibliothek). Wofür: Leitarten und Vogelgemeinschaften je Lebensraum (Waldtypen).
  Nachweis: verifiziert – DNB https://d-nb.info/941074765.
  Anmerkung: 879 S.
  Suche: `"Die Brutvogelgemeinschaften Mittel- und Norddeutschlands" Flade 1994` · Kennung: `flade-1994-brutvogelgemeinschaften`
- **Fünfstück, Hans-Joachim (2014):** Gesangskalender. *Der Falke*.
  Hindernis: nur gedruckt (Zeitschrift Der Falke (AULA-Verlag), Heft und Seiten unbekannt). Wofür: Gesangs- und Balzperioden je Vogelart in Monatsdritteln.
  Nachweis: teilweise bestätigt – Literaturverzeichnis der LANUV-NRW-Arbeitsanleitung für Brutvogel-Revierkartierungen (2016): „FÜNFSTÜCK, H.-J.: Gesangskalender in Der Falke 2014“, https://methoden.naturschutzinformationen.nrw.de/methoden/web/babel/media/Arbeitsanleitung_fuer_Brutvogel_Revierkartierungen_NRW.pdf.
  Anmerkung: Nur als Sekundärzitat belegt; Heft, Seiten und genauer Titel nicht bestätigt. Möglicherweise eine Beilage oder Serie in Der Falke 61 (2014); im Inhaltsverzeichnis des Jahrgangs prüfen. Vorname aus anderen Falke-Beiträgen (Hans-Joachim Fünfstück).
  Suche: `Fünfstück "Gesangskalender" "Der Falke" 2014` · Kennung: `fuenfstueck-2014-gesangskalender`
- **Glutz von Blotzheim, Urs N. (Hrsg.) (o. J.):** Handbuch der Vögel Mitteleuropas. Akademische Verlagsgesellschaft (Frankfurt am Main); später AULA-Verlag (Wiesbaden).
  DNB <https://d-nb.info/950010855>
  Hindernis: nur gedruckt (14 Bände in 23 Teilbänden (1966–1997), nur gedruckt oder als CD-ROM; Bibliotheksbestand). Wofür: Gesang, Phänologie und Tagesgang der Waldvogelarten (vor allem Passeriformes, Bd. 10–14).
  Nachweis: teilweise bestätigt – DNB https://d-nb.info/950010855 (Bd. 14/1, 1997); DNB https://d-nb.info/954302907 (Register zu Bd. 1–14, 1998); DNB https://d-nb.info/970797761 (CD-ROM-Ausgabe, Vogelzug-Verlag 2004, ISBN 978-3-923527-00-7).
  Anmerkung: Mehrbändiges Werk, erschienen 1966–1997 (Register 1998); einzelne Bände mit Mitherausgebern (u. a. K. M. Bauer, E. Bezzel) und in Neuauflagen bei AULA (z. B. Bd. 6 3. Aufl. 1999). Für Gesang und Tagesgang der Singvögel sind die Bände 10–14 (Passeriformes) maßgeblich. Vollständige Fassung auch als CD-ROM (Wiebelsheim: Vogelzug-Verlag 2004, ISBN 978-3-923527-00-7, DNB 970797761). Jahr null, weil laufend über 31 Jahre erschienen; Bandliste nicht einzeln geprüft. Benötigt werden die Bände 10–14 (Passeriformes); Band 1 (Seetaucher bis Flamingos) hilft nicht.
  Suche: `"Handbuch der Vögel Mitteleuropas" Glutz von Blotzheim Aula-Verlag` · Kennung: `glutz-von-blotzheim-1966-handbuch-voegel-mitteleuropas`
- **Köhler, Günter (2001):** Fauna der Heuschrecken (Ensifera et Caelifera) des Freistaates Thüringen. Thüringer Landesanstalt für Umwelt und Geologie (TLUG), Abteilung Ökologie und Naturschutz. Jena: Thüringer Landesanstalt für Umwelt und Geologie. (Naturschutzreport H. 17).
  DNB <https://d-nb.info/964389959>
  Hindernis: nur gedruckt (Schriftenreihe der Landesanstalt, Bibliothek oder antiquarisch). Wofür: Heuschrecken Thüringens: Arten, Verbreitung und Phänologie für die Klangkulisse.
  Nachweis: teilweise bestätigt – DNB https://d-nb.info/964389959.
  Anmerkung: Bisheriger Kurztitel „Die Heuschrecken Thüringens“. Titel, Jahr, Reihe und Umfang (378 S.) laut DNB; der DNB-Datensatz nennt nur die Redaktion (A. Nöllert u. a.), die Verfasserschaft von G. Köhler ist nicht am Datensatz bestätigt.
  Suche: `"Fauna der Heuschrecken (Ensifera et Caelifera) des Freistaates Thüringen" Naturschutzreport 17` · Kennung: `koehler-2001-heuschrecken-thueringen`
- **Köhler, Martina; Hiller, Georg; Tischew, Sabine (2016):** Year-round horse grazing supports typical vascular plant species, orchids and rare bird communities in a dry calcareous grassland. *Agriculture, Ecosystems & Environment* 234: 48–57.
  DOI [10.1016/j.agee.2016.03.020](<https://doi.org/10.1016/j.agee.2016.03.020>) · ISSN 0167-8809
  Hindernis: Bezahlschranke. Wofür: Brutvogelgemeinschaften unter Konik-Ganzjahresweide; Belege für Vogelwirkungen der Pferdeweide, die im Eintrag noch nur sekundär belegt sind.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.agee.2016.03.020.
  Suche: `Köhler Hiller Tischew 2016 "Year-round horse grazing" rare bird communities Agriculture Ecosystems Environment` · Kennung: `koehler-2016-horse-grazing-orchids-birds`
- **Prange, H. (1984):** Der Kranichzug in Thüringen und seine Einordnung in die mitteleuropäische Flugroute. *Thüringer Ornithologische Mitteilungen* 32: 1–16.
  Hindernis: nur gedruckt (Kein freier Volltext gefunden; Bibliothek oder Fernleihe (Verein Thüringer Ornithologen).). Wofür: Zeiten (Monate, Gipfel) und Mengen des Kranich-Herbst- und Frühjahrszugs über Thüringen, Nord-Süd-Gefälle im Land; für den Jahreskalender Vogelzug.
  Nachweis: teilweise bestätigt – Zitiert in Grimm 1994, Thüringer Faunistische Abhandlungen 1, S. 24 (Literatur), https://www.zobodat.at/pdf/Thueringer-faun-Abh_1_0023-0024.pdf.
  Anmerkung: Nur aus Literaturliste belegt; Vorname nicht ermittelt.
  Suche: `"Der Kranichzug in Thüringen" Prange 1984 "Thüringer Ornithologische Mitteilungen" 32` · Kennung: `prange-1984-kranichzug-thueringen`
- **Scheer, Georg (1952):** Beobachtungen und Untersuchungen über die Abhängigkeit des Frühgesanges der Vögel von inneren und äusseren Faktoren. Würzburg-Versbach: Bruns. (Biologische Abhandlungen H. 3/4).
  DNB <https://d-nb.info/454318510>
  Hindernis: nur gedruckt (Schriftenreihe von 1952, nur in Bibliotheken). Wofür: Morgenchor: Licht und Gesangsbeginn der Waldvögel (Helligkeitsschwellen je Art).
  Nachweis: verifiziert – DNB https://d-nb.info/454318510.
  Anmerkung: 68 S. Die Angabe „Scheer (1951/52)“ umfasst vermutlich auch die vorläufige Mitteilung Scheer, G. (1951), Die Vogelwarte 16: 13–15, zur Zeitdifferenz zwischen Erwachen und Gesangsbeginn (frei bei Zobodat: https://www.zobodat.at/pdf/Vogelwarte_16_1951_0013-0015.pdf) und die zugrunde liegende Darmstädter Dissertation „Der Frühgesang der Vögel in seiner Abhängigkeit von äusseren und inneren Faktoren“ (1952, Maschinenschrift, DNB https://d-nb.info/480269351).
  Suche: `Scheer "Abhängigkeit des Frühgesanges der Vögel" Biologische Abhandlungen 1952` · Kennung: `scheer-1952-fruehgesang`
- **Thiel, Dominik; Jenni-Eiermann, Susanne; Braunisch, Veronika; Palme, Rupert; Jenni, Lukas (2008):** Ski tourism affects habitat use and evokes a physiological stress response in capercaillie Tetrao urogallus: a new methodological approach. *Journal of Applied Ecology* 45(3): 845–853.
  DOI [10.1111/j.1365-2664.2008.01465.x](<https://doi.org/10.1111/j.1365-2664.2008.01465.x>) · Fundort <https://doi.org/10.1111/j.1365-2664.2008.01465.x>
  Hindernis: Bezahlschranke (Wiley, Abonnement). Wofür: Meidungsabstände und Stresshormone des Auerhuhns gegenüber Wintersport im Schwarzwald; Primärquelle für Werte, die Coppes 2018 aufgreift.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1365-2664.2008.01465.x.
  Suche: `"Ski tourism affects habitat use and evokes a physiological stress response in capercaillie"` · Kennung: `thiel-2008-skitourismus-auerhuhn`
- **Vellinga, Willem-Pier; Planqué, Robert; Pieterse, S.; Jongsma, J. (2017):** www.xeno-canto.org: a decade on. *Neotropical Birding* 21: 40–47.
  Hindernis: nur gedruckt (Mitgliederzeitschrift des Neotropical Bird Club; freie Fassung nicht gefunden.). Wofür: Geschichte, Umfang und Nutzungsbedingungen der Tonsammlung xeno-canto.
  Nachweis: teilweise bestätigt – Literaturangabe im GBIF-Datensatz „Xeno-canto – Bird sounds from around the world“ https://api.gbif.org/v1/dataset/b1047888-ae52-4179-9dd5-5448ea342a24.
  Anmerkung: Nur als Literaturangabe belegt, Inhaltsverzeichnis nicht geprüft. Vornamen der Mitautoren nicht ermittelt; „B. Planqué“ = Robert (Bob) Planqué. Neotropical Bird Club stellt ältere Hefte teils als PDF online (neotropicalbirdclub.org).
  Suche: `"www.xeno-canto.org: a decade on" Neotropical Birding 21` · Kennung: `vellinga-2017-xeno-canto-decade`

## 9. Arten, Totholz, Naturschutz und Rewilding

- **Albrecht, K. (2015):** Leistungsbeschreibungen für faunistische Untersuchungen im Zusammenhang mit landschaftsplanerischen Fachbeiträgen und Artenschutzbeitrag. (Forschung Straßenbau und Straßenverkehrstechnik, Heft 1115).
  Hindernis: nur gedruckt (Forschung Straßenbau und Straßenverkehrstechnik, Heft 1115 (Verkaufsreihe); Volltext nicht frei gefunden.). Wofür: Methodenblätter mit Zeitbedarf je Kartierung (Brutvögel, Fledermäuse, Baumhöhlen); Grundlage für Gutachterkosten je Hektar im Spiel.
  Nachweis: teilweise bestätigt – Zitiert als Albrecht et al. 2014 in Hessen Mobil, Kartiermethodenleitfaden, 3. Fassung 2020; Heftnummer nur aus Suchergebnis.
  Suche: `"Leistungsbeschreibungen für faunistische Untersuchungen" Heft 1115` · Kennung: `albrecht-2015-leistungsbeschreibungen-faunistische-untersuchungen`
- **Anthes, Nils; Fartmann, Thomas; Hermann, Gabriel; Kaule, Giselher (2003):** Combining larval habitat quality and metapopulation structure – the key for successful management of pre-alpine Euphydryas aurinia colonies. *Journal of Insect Conservation* 7(3): 175–185.
  DOI [10.1023/A:1027330422958](<https://doi.org/10.1023/A:1027330422958>)
  Hindernis: Bezahlschranke (Verlagsseite kostenpflichtig). Wofür: Messbare Larvalhabitate, Mahdanteile und Metapopulationsabstände beim Goldenen Scheckenfalter.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1023/A:1027330422958.
  Suche: `doi:10.1023/A:1027330422958` · Kennung: `anthes-2003-euphydryas-aurinia-larvalhabitat`
- **Biedermann, E.; Rether, B. (2000):** Zur Entwicklung von Populationen des Dreizähnigen Knabenkrautes (Orchis tridentata) am Südwestrand des Thüringer Waldes. In: Arbeitskreis Heimische Orchideen Thüringen (Hrsg.): *Heimische Orchideen. Artenmonitoring und Langzeitbeobachtung, Populationsdynamik und Artenschutz – Grundlagen für gezielte Biotoppflege*. Uhlstädt, S. 49–54.
  Hindernis: nur gedruckt. Wofür: Thüringer Bestandsentwicklung einer Orchidee der Kalkrasen; ergänzt Pflegewirkung und Zeitspannen.
  Nachweis: teilweise bestätigt – Literaturverzeichnis in Heinrich, Marstaller & Voigt 2016, Veröffentlichungen des Naturkundemuseums Erfurt 35.
  Suche: `Biedermann Rether 2000 Orchis tridentata Heimische Orchideen Artenmonitoring Arbeitskreis Heimische Orchideen Thüringen Uhlstädt` · Kennung: `biedermann-rether-2000-orchis-tridentata`
- **Bontadina, F.; Schofield, H.; Naef-Daenzer, B. (2002):** Radio-tracking reveals that lesser horseshoe bats (Rhinolophus hipposideros) forage in woodland. *Journal of Zoology* 258: 281–290.
  DOI [10.1017/s0952836902001401](<https://doi.org/10.1017/s0952836902001401>)
  Hindernis: Bezahlschranke (Verlagsseite Wiley / Cambridge). Wofür: Jagdentfernungen und Waldbindung der Kleinen Hufeisennase (Primärbeleg zum Laubwaldanteil um Wochenstuben).
  Nachweis: verifiziert – https://api.crossref.org/works/10.1017/s0952836902001401.
  Suche: `"Radio-tracking reveals that lesser horseshoe bats"` · Kennung: `bontadina-2002-hufeisennase-jagdhabitat`
- **Brunet, Jörg; von Oheimb, Goddert (1998):** Migration of vascular plants to secondary woodlands in southern Sweden. *Journal of Ecology* 86(3): 429–438.
  DOI [10.1046/j.1365-2745.1998.00269.x](<https://doi.org/10.1046/j.1365-2745.1998.00269.x>) · ISSN 0022-0477 · Fundort <https://doi.org/10.1046/j.1365-2745.1998.00269.x>
  Hindernis: Bezahlschranke (Wiley, nicht abgerufen; nur sekundär bekannt). Wofür: Ausbreitung von Altwaldpflanzen in Metern je Jahr; die Annahme 0,3–0,5 m je Jahr beruht bisher auf einer Sekundärangabe.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1046/j.1365-2745.1998.00269.x.
  Suche: `"Migration of vascular plants to secondary woodlands in southern Sweden"` · Kennung: `brunet-von-oheimb-1998-waldpflanzen-ausbreitung`
- **Bubb, D. H.; Thom, T. J.; Lucas, M. C. (2004):** Movement and dispersal of the invasive signal crayfish Pacifastacus leniusculus in upland rivers. *Freshwater Biology* 49(3): 357–368.
  DOI [10.1111/j.1365-2426.2003.01178.x](<https://doi.org/10.1111/j.1365-2426.2003.01178.x>)
  Hindernis: Bezahlschranke (Verlagsseite Wiley). Wofür: Ausbreitungsgeschwindigkeit des Signalkrebses in Mittelgebirgsbächen (km je Jahr) für die Krebspest-Ausbreitung im Spiel.
  Nachweis: verifiziert – https://api.crossref.org/works/10.1111/j.1365-2426.2003.01178.x.
  Suche: `"Movement and dispersal of the invasive signal crayfish" Bubb 2004` · Kennung: `bubb-2004-signalkrebs-ausbreitung`
- **Bubb, D. H.; Thom, T. J.; Lucas, M. C. (2006):** Movement patterns of the invasive signal crayfish determined by PIT telemetry. *Canadian Journal of Zoology* 84(8): 1202–1209.
  DOI [10.1139/z06-100](<https://doi.org/10.1139/z06-100>)
  Hindernis: Bezahlschranke (Verlagsseite Canadian Science Publishing). Wofür: Bewegungsraten einzelner Signalkrebse (Ergänzung zu 2004).
  Nachweis: verifiziert – https://api.crossref.org/works/10.1139/z06-100.
  Suche: `"Movement patterns of the invasive signal crayfish determined by PIT telemetry"` · Kennung: `bubb-2006-signalkrebs-pit-telemetrie`
- **Budde, S.; Schmidt, W. (2005):** Impact of introduced Pseudotsuga menziesii (Douglas fir) on understory vegetation: a comparison with native Fagus sylvatica (European Beech) and Pinus sylvestris (Scots Pine) forests. In: Nentwig, Wolfgang (Hrsg.): *Biological invasions: from ecology to control*. Berlin, NEOBIOTA (Neobiota Vol. 6), S. 79–88.
  Hindernis: nur gedruckt (Tagungsband; Bibliothek oder Fernleihe). Wofür: Beleg, dass Douglasienbestände keine geringere Pflanzenvielfalt aufweisen als Buchenwälder und Kiefernforsten.
  Nachweis: teilweise bestätigt – Literaturverzeichnis BfN-Skripten 352 https://epflicht.ulb.uni-bonn.de/download/pdf/134319; Band in der DNB https://d-nb.info/975298836.
  Anmerkung: Aufsatztitel und Seiten nur sekundär belegt; Band (Nentwig u. a. Hrsg., 195 S.) in der DNB bestätigt. Vornamen nicht ermittelt.
  Suche: `"Impact of introduced Pseudotsuga menziesii" "understory vegetation" Budde Schmidt 2005 Neobiota 6` · Kennung: `budde-2005-douglasie-bodenvegetation`
- **Bunzel-Drüke, Margret; Böhm, C.; Finck, P.; Kämmer, G.; Luick, R.; Reisinger, E.; Riecken, U.; Riedl, J.; Scharf, M.; Zimball, O. (2009):** Wilde Weiden: Praxisleitfaden für Ganzjahresbeweidung in Naturschutz und Landschaftsentwicklung. Arbeitsgemeinschaft Biologischer Umweltschutz im Kreis Soest e.V. (ABU). Bad Sassendorf-Lohne; Schleswig: ABU; Bunde Wischen. S. 203.
  ISBN 978-3-00-024385-1 · DNB <https://d-nb.info/998635960>
  Hindernis: nur gedruckt (Kein freier Volltext gefunden; Bibliothek oder antiquarisch.). Wofür: Praxiswerte zu Besatz, Tierarten und Rassen, Winterfütterung und Flächengröße naturnaher Ganzjahresweiden; wird in den bayerischen Handbuchkapiteln vielfach zitiert (Fraß von Land-Reitgras und Pfeifengras durch Pferde).
  Nachweis: verifiziert – DNB https://d-nb.info/998635960.
  Anmerkung: Autorenliste nach einer Buchbesprechung (DNB-IDN 1080370358); Vornamen der Mitautoren nicht ermittelt; die Besprechung schreibt „P. Fink“. Erstausgabe 2008 laut Zitaten, DNB weist 2009 aus.
  Suche: `"Wilde Weiden" Praxisleitfaden Ganzjahresbeweidung Bunzel-Drüke ISBN 978-3-00-024385-1` · Kennung: `bunzel-druke-2009-wilde-weiden`
- **Ciucci, P.; Gervasi, V.; Boitani, L.; Boulanger, J.; Paetkau, D.; Prive, R.; Tosoni, E. (2015):** Estimating abundance of the remnant Apennine brown bear population using multiple noninvasive genetic data sources. *Journal of Mammalogy* 96(1): 206-220.
  DOI [10.1093/jmammal/gyu029](<https://doi.org/10.1093/jmammal/gyu029>) · Fundort <https://doi.org/10.1093/jmammal/gyu029>
  Hindernis: Bezahlschranke (Oxford University Press; laut OpenAlex keine freie Fassung (25.12.2026)). Wofür: Primärquelle der Bärenzahl im Zentralapennin (Rewilding-Europe-Gebiet).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1093/jmammal/gyu029.
  Suche: `Ciucci 2015 Apennine brown bear abundance` · Kennung: `ciucci-2015-apennin-baer-bestand`
- **Courbaud, Benoit; Pupin, Cyrille; Letort, Anthony; Cabanettes, Alain; Larrieu, Laurent (2017):** Modelling the probability of microhabitat formation on trees using cross-sectional data. *Methods in Ecology and Evolution* 8(10): 1347–1359.
  DOI [10.1111/2041-210x.12773](<https://doi.org/10.1111/2041-210x.12773>) · ISSN 2041-210X · Fundort <https://doi.org/10.1111/2041-210x.12773>
  Hindernis: Bezahlschranke (Wiley, Volltext nicht maschinell lesbar; nur Zusammenfassung gelesen). Wofür: Bildungsrate der Mikrohabitate je Hektar und Jahr für Buche und Tanne; Eichung des Habitatbaummodells.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/2041-210x.12773.
  Suche: `"Modelling the probability of microhabitat formation on trees using cross-sectional data"` · Kennung: `courbaud-2017-mikrohabitat-bildungswahrscheinlichkeit`
- **Courbaud, Benoit; Larrieu, Laurent; Kozak, Daniel; Kraus, Daniel; Lachat, Thibault; Ladet, Sylvie; Müller, Jörg; Paillet, Yoan; Sagheb-Talebi, Khosro; Schuck, Andreas; Stillhard, Jonas; Svoboda, Miroslav; Zudin, Sergey (2022):** Factors influencing the rate of formation of tree-related microhabitats and implications for biodiversity conservation and forest management. *Journal of Applied Ecology* 59(2): 492–503.
  DOI [10.1111/1365-2664.14068](<https://doi.org/10.1111/1365-2664.14068>) · ISSN 0021-8901 · Fundort <https://doi.org/10.1111/1365-2664.14068>
  Hindernis: Bezahlschranke (Wiley, laut Crossref keine offene Lizenz). Wofür: Bildungsraten der Mikrohabitate je Baumart und Durchmesser.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/1365-2664.14068.
  Suche: `"Factors influencing the rate of formation of tree-related microhabitats" Courbaud 2022` · Kennung: `courbaud-2022-mikrohabitat-bildungsraten`
- **DBU Naturerbe GmbH (2026):** Vergleich der Artenvielfalt von 64 DBU-Naturerbeflächen mit zufällig gewählten Umgebungsflächen (Arbeitstitel; Studie zum Jahresbericht 2025).
  Hindernis: nicht veröffentlicht (Nur Pressemitteilung gefunden, kein Fachartikel (gesucht 23. und 25.12.2026).). Wofür: Studiendesign und Statistik zu +22 % Pflanzenarten und +32 % Rote-Liste-Arten.
  Nachweis: unbestätigt.
  Anmerkung: Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.
  Suche: `Anfrage bei der DBU Naturerbe GmbH oder Jahresbericht 2025 unter https://www.dbu.de/ne-jahresbericht/jahr-2025/` · Kennung: `dbu-naturerbe-artenvielfaltsstudie-64-gebiete`
- **Detzel, Peter (1998):** Die Heuschrecken Baden-Württembergs. Stuttgart (Hohenheim): Ulmer.
  ISBN 3-8001-3507-8 · DNB <https://d-nb.info/954974832>
  Hindernis: nur gedruckt (Bibliothek oder antiquarisch). Wofür: Flächenbedarf, Ausbreitung und Pflegewirkungen bei Warzenbeißer, Sumpfgrashüpfer und Heidegrashüpfern; Quelle des 10-ha-Richtwerts beim Warzenbeißer.
  Nachweis: verifiziert – DNB https://d-nb.info/954974832.
  Suche: `Detzel "Die Heuschrecken Baden-Württembergs" 1998 Ulmer` · Kennung: `detzel-1998-heuschrecken-baden-wuerttembergs`
- **Elias, Daniel; Tischew, Sabine (2016):** Goat pasturing—A biological solution to counteract shrub encroachment on abandoned dry grasslands in Central Europe? *Agriculture, Ecosystems & Environment* 234: 98–106.
  DOI [10.1016/j.agee.2016.02.023](<https://doi.org/10.1016/j.agee.2016.02.023>) · ISSN 0167-8809
  Hindernis: Bezahlschranke. Wofür: Gehölzartenspezifischer Verbiss und Absterberaten unter Ziegenweide; ergänzt die Deckungsreihen aus Tuexenia 2018 um Wirkung je Strauchart.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.agee.2016.02.023.
  Suche: `Elias Tischew 2016 "Goat pasturing" shrub encroachment Agriculture Ecosystems Environment 234` · Kennung: `elias-tischew-2016-goat-pasturing-shrub-encroachment`
- **Ellenberg, Heinz; Weber, Heinrich E.; Düll, Ruprecht; Wirth, Volkmar; Werner, Willy (2001):** Zeigerwerte von Pflanzen in Mitteleuropa. 3. Auflage. Göttingen: Goltze. (Scripta Geobotanica 18).
  Hindernis: nur gedruckt (Buch, antiquarisch oder Bibliothek). Wofür: Zeigerwerte (Licht, Feuchte, Reaktion, Stickstoff) der Waldpflanzen.
  Nachweis: teilweise bestätigt – DNB https://d-nb.info/941520161 (Ausgabe 1991) und https://d-nb.info/941552187 (2., verb. u. erw. Aufl. 1992).
  Anmerkung: Werk und Reihe in der DNB belegt (1991: 248 S.; 1992: „2., verb. und erw. Aufl.“, ISBN 978-3-88452-518-0). Eine Ausgabe 2001 (3., durchgesehene Auflage) ist in der DNB nicht nachgewiesen; Jahr und Auflage nach bisheriger Angabe, Mitautoren nach Inhaltsverzeichnis der Ausgabe 1991 laut Websuche. Jede Ausgabe ab 1991 ist inhaltlich brauchbar. Benötigt wird das Werk selbst, nicht eine Buchbesprechung. Die 3. Auflage erschien 1991 (Scripta Geobotanica 18, 248 S.); das Jahr 2001 ist vermutlich ein Nachdruck und noch zu prüfen.
  Suche: `"Zeigerwerte von Pflanzen in Mitteleuropa" Ellenberg Scripta Geobotanica 18` · Kennung: `ellenberg-2001-zeigerwerte`
- **Elliott, J. M.; Elliott, J. A. (2010):** Temperature requirements of Atlantic salmon Salmo salar, brown trout Salmo trutta and Arctic charr Salvelinus alpinus: predicting the effects of climate change. *Journal of Fish Biology* 77(8): 1793–1817.
  DOI [10.1111/j.1095-8649.2010.02762.x](<https://doi.org/10.1111/j.1095-8649.2010.02762.x>)
  Hindernis: Bezahlschranke (Verlagsseite Wiley). Wofür: Primäre Temperaturgrenzen der Bachforelle (Wachstum, Laichen, Eientwicklung, tödliche Grenze) statt Sekundärzitat.
  Nachweis: verifiziert – https://api.crossref.org/works/10.1111/j.1095-8649.2010.02762.x.
  Suche: `"Temperature requirements of Atlantic salmon" Elliott 2010` · Kennung: `elliott-elliott-2010-temperatur-salmoniden`
- **Fischer, Markus; Matthies, Diethart (1998):** Effects of population size on performance in the rare plant Gentianella germanica. *Journal of Ecology* 86(2): 195–204.
  DOI [10.1046/j.1365-2745.1998.00246.x](<https://doi.org/10.1046/j.1365-2745.1998.00246.x>)
  Hindernis: Bezahlschranke. Wofür: Mindestpopulationsgröße des Deutschen Kranzenzians für Samenbildung und Überleben; Erlöschensschwelle in der Simulation.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1046/j.1365-2745.1998.00246.x.
  Suche: `Fischer Matthies 1998 Gentianella germanica population size Journal of Ecology 86` · Kennung: `fischer-matthies-1998-gentianella-populationsgroesse`
- **Frischbier, Nico (2013):** Frischbier et al. (2013) – Arbeit zur Fläche des Lebensraumtyps 9410 in Thüringen (Arbeitstitel).
  Hindernis: Zugang ungeklärt (Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Fläche des FFH-Lebensraumtyps 9410 (montane Fichtenwälder) in Thüringen (479 ha).
  Nachweis: unbestätigt.
  Anmerkung: Nur als Zitat belegt: Arenhövel, Frischbier, Geißler (2017), LWF Wissen 80, S. 82 („Der Lebensraumtyp 9410 – Vaccinio Piceetum … auf 479 ha … (Frischbier et al. 2013)“); vollständige Angabe steht im Literaturverzeichnis dieses Beitrags. Gesucht in Crossref und per Websuche ohne Treffer. Vorname Nico nach dem zitierenden Beitrag angenommen.
  Suche: `Frischbier 2013 Thüringen Fichte Vaccinio-Piceetum 9410` · Kennung: `frischbier-2013-lrt-9410-thueringen`
- **Glaser, Frank Felix; Hauke, Ulf (2004):** Historisch alte Waldstandorte und Hudewälder in Deutschland: Ergebnisse bundesweiter Auswertungen. Bundesamt für Naturschutz. Münster: BfN-Schriftenvertrieb im Landwirtschaftsverlag. (Angewandte Landschaftsökologie, H. 61).
  ISBN 3-7843-3736-8 · DNB <https://d-nb.info/972826610>
  Hindernis: nur gedruckt (gedruckte BfN-Reihe; keine freie Volltextfassung gefunden). Wofür: bundesweite Hutewaldfläche 2004 je Land als Ausgangswert für Hutewald-Szenarien; Abgleich der im Video zitierten Zahl.
  Nachweis: verifiziert – DNB https://d-nb.info/972826610.
  Anmerkung: Zahlen bisher nur sekundär über den DBU-Endbericht (wolbeck-2025-dbu-hutewaelder, PDF-S. 4–5, 17).
  Suche: `"Historisch alte Waldstandorte und Hudewälder in Deutschland" Glaser Hauke 2004 Angewandte Landschaftsökologie 61` · Kennung: `glaser-hauke-2004-hudewaelder`
- **Grosse, W.-R.; Teufert, S.; Nöllert, A. (2014):** Zum Vorkommen der Schlingnatter (Coronella austriaca) in Sachsen-Anhalt, Sachsen und Thüringen. *ophidia (AG Schlangen der DGHT)* 8(2): 12–32.
  Hindernis: nur gedruckt (Mitgliederzeitschrift der DGHT-AG Schlangen). Wofür: Verbreitung und Lebensräume der Glattnatter in Thüringen.
  Nachweis: teilweise bestätigt – Literaturverzeichnis in: Rote Listen Thüringen 2021 (Naturschutzreport 30), Kapitel Kriechtiere.
  Suche: `Grosse Teufert Nöllert 2014 Schlingnatter Sachsen-Anhalt Sachsen Thüringen ophidia` · Kennung: `grosse-2014-schlingnatter-mitteldeutschland`
- **Hensen, Isabell; Oberprieler, Christoph; Wesche, Karsten (2005):** Genetic structure, population size, and seed production of Pulsatilla vulgaris Mill. (Ranunculaceae) in Central Germany. *Flora* 200(1): 3–14.
  DOI [10.1016/j.flora.2004.05.001](<https://doi.org/10.1016/j.flora.2004.05.001>)
  Hindernis: Bezahlschranke. Wofür: Populationsgrößen und Samenproduktion der Küchenschelle in Mitteldeutschland (auch Thüringen); Mindestgröße reproduktiver Bestände.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.flora.2004.05.001.
  Suche: `Hensen Oberprieler Wesche 2005 Pulsatilla vulgaris Central Germany Flora 200` · Kennung: `hensen-2005-pulsatilla-mitteldeutschland`
- **Jandt, Ute (1999):** Kalkmagerrasen am Südharzrand und im Kyffhäuser: Gliederung im überregionalen Kontext, Verbreitung, Standortsverhältnisse und Flora. Dissertation. Stuttgart. (Dissertationes Botanicae 322).
  Hindernis: nur gedruckt. Wofür: Kennarten, Verbreitung und Standorte der Steppen- und Kalkmagerrasen am Kyffhäuser (FFH 6240/6210) für den Steckbrief Steppenrasen.
  Nachweis: teilweise bestätigt – Literaturverzeichnis von Roscher & Heinrich 2001, Tuexenia 21, https://www.tuexenia.de/publications/tuexenia/Tuexenia_2001_NS_021_0113-0131.pdf; zitiert auch in Hiekel et al. 2004, S. 341.
  Suche: `Jandt 1999 "Kalkmagerrasen am Südharzrand und im Kyffhäuser" Dissertationes Botanicae 322` · Kennung: `jandt-1999-kalkmagerrasen-suedharz-kyffhaeuser`
- **Lemke, Tristan (2011):** The situation of Trollius europaeus L. (Ranunculaceae) in the north-east of Central Europe — history, current changes and conservation. *Plant Diversity and Evolution* 129(3-4): 219–228.
  DOI [10.1127/1869-6155/2011/0129-0039](<https://doi.org/10.1127/1869-6155/2011/0129-0039>)
  Hindernis: Bezahlschranke. Wofür: Rückgangsgeschichte der Trollblume mit Ursachen (Entwässerung, Brache, Düngung).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1127/1869-6155/2011/0129-0039.
  Suche: `Lemke 2011 Trollius europaeus Plant Diversity and Evolution 129` · Kennung: `lemke-2011-trollius-mitteleuropa`
- **Lemke, Tristan; Janßen, Anne; Porembski, Stefan (2014):** Multiple limitations to the persistence of Trollius europaeus in a fragmented agricultural landscape in the context of metapopulation theory. *Plant Ecology* 216(2): 319–330.
  DOI [10.1007/s11258-014-0439-3](<https://doi.org/10.1007/s11258-014-0439-3>)
  Hindernis: Bezahlschranke. Wofür: Aussterbe- und Besiedlungsraten der Trollblume in einer fragmentierten Landschaft; Zeitspanne bis zum Erlöschen nach Brache.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s11258-014-0439-3.
  Suche: `Lemke Janßen Porembski 2014 Trollius europaeus metapopulation Plant Ecology 216` · Kennung: `lemke-2014-trollius-metapopulation`
- **Lux, Andreas; Baierle, Heinz Ullrich; Boddenberg, Jürgen; Fritzlar, Frank; Rothgänger, Anke; Uthleb, Heiko; Westhus, Werner (2014):** Der Erhaltungszustand der Arten und Lebensraumtypen der Fauna-Flora-Habitat-Richtlinie in Thüringen 2007 bis 2012. *Landschaftspflege und Naturschutz in Thüringen* 51(2): 51–66.
  ISSN 0323-8253
  Hindernis: nur gedruckt (Es fehlt: der Ergebnisteil S. 55–66 mit den Bewertungen je Lebensraumtyp (Steckbrief lux-2014-ehz-ffh-thueringen beruht nur auf der Leseprobe S. 51–54). Heft der Thüringer Landesanstalt nur gedruckt.). Wofür: Erhaltungszustand und Flächen der Wald-Lebensraumtypen in Thüringen (Einzelergebnisse).
  Nachweis: teilweise bestätigt – Leseprobe (NABU Gera-Greiz) https://nabu-gera-greiz.de/media/pages/aktuelles/landschaftspflege-und-naturschutz-in-thuringen-2-2014-erschienen/43c0b6fdf6-1606125332/140812-leseprobe.pdf; ISSN der Zeitschrift laut DNB.
  Anmerkung: Steckbrief lux-2014-ehz-ffh-thueringen beruht nur auf der Leseprobe (S. 51–54). Endseite 66 nach Steckbrief, nicht am Heft bestätigt.
  Suche: `"Der Erhaltungszustand der Arten und Lebensraumtypen der Fauna-Flora-Habitat-Richtlinie in Thüringen 2007 bis 2012" Lux 2014` · Kennung: `lux-2014-ehz-ffh-thueringen`
- **Menard, Catherine; Duncan, Patrick; Fleurance, Geraldine; Georges, Jean-Yves; Lila, Marc (2002):** Comparative foraging and nutrition of horses and cattle in European wetlands. *Journal of Applied Ecology* 39(1): 120–133.
  DOI [10.1046/j.1365-2664.2002.00693.x](<https://doi.org/10.1046/j.1365-2664.2002.00693.x>) · ISSN 0021-8901
  Hindernis: Bezahlschranke. Wofür: Vergleich der Nahrungswahl von Pferden und Rindern in Feuchtgebieten (Gräser, Seggen, Röhricht); Grundlage für unterschiedliche Fraßparameter der beiden Arten auf Nassflächen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1046/j.1365-2664.2002.00693.x.
  Suche: `Menard 2002 "Comparative foraging and nutrition of horses and cattle in European wetlands"` · Kennung: `menard-2002-horses-cattle-wetlands`
- **Meschede, Angelika; Heller, Klaus-Gerhard (2000):** Ökologie und Schutz von Fledermäusen in Wäldern unter besonderer Berücksichtigung wandernder Arten: Teil 1. Deutscher Verband für Landschaftspflege e. V. im Auftrag des Bundesamtes für Naturschutz. Münster: BfN-Schriftenvertrieb im Landwirtschaftsverlag. (Schriftenreihe für Landschaftspflege und Naturschutz, H. 66).
  ISBN 978-3-7843-3605-3 · DNB <https://d-nb.info/960481710>
  Hindernis: nur gedruckt (BfN-Schriftenreihe, 374 S.). Wofür: Herleitung des Zielwerts Baumhöhlen/Höhlenbäume je ha für Waldfledermäuse.
  Nachweis: verifiziert – DNB https://d-nb.info/960481710.
  Anmerkung: Unter Mitarbeit von Rudolf Leitl. Das Praxisheft (dvl-2001-fledermaeuse-im-wald) ist bereits ausgewertet, enthält aber die Herleitung nicht. Teil II erschien 2002 als Heft 71 (DNB 96509684X).
  Suche: `"Ökologie und Schutz von Fledermäusen in Wäldern" Meschede Heller 2000 Heft 66` · Kennung: `meschede-2000-fledermaeuse-waelder`
- **Moog, D.; Poschlod, P.; Kahmen, S.; Schreiber, K.-F. (2002):** Comparison of species composition between different grassland management treatments after 25 years. *Applied Vegetation Science* 5: 99–106.
  Hindernis: Bezahlschranke (Verlagsangebot (Wiley); freie Fassung nicht geprüft.). Wofür: Artenzusammensetzung unter Mulchen, Brennen, Beweidung und Brache nach 25 Jahren (Offenhaltungsversuche) für die Wirkungstabelle der Pflegeaktionen.
  Nachweis: teilweise bestätigt – Zitiert in Schreiber 2009, ANLIEGEN NATUR 33 (Steckbrief schreiber-2009-weinbergsbrachen-offenhaltung).
  Suche: `Moog Poschlod Kahmen Schreiber 2002 Applied Vegetation Science 5 99-106` · Kennung: `moog-2002-grassland-management-25-years`
- **Moss, R.; Picozzi, N.; Summers, R. W.; Baines, D. (2000):** Capercaillie Tetrao urogallus in Scotland – demography of a declining population. *Ibis* 142(2): 259–267.
  DOI [10.1111/j.1474-919x.2000.tb04865.x](<https://doi.org/10.1111/j.1474-919x.2000.tb04865.x>) · ISSN 0019-1019
  Hindernis: Bezahlschranke (Wiley; laut OpenAlex keine freie Fassung (25.12.2026)). Wofür: Anteil der Zaunkollisionen an der Sterblichkeit einer Auerhuhnpopulation im Verhältnis zu Bruterfolg und anderen Ursachen; Gewicht der Zaunmortalität in einem Populationsmodell.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1474-919X.2000.tb04865.x.
  Anmerkung: Zitiert in nopp-mayr-2016-kollisionen-raufusshuehner als Beleg, dass Wildzäune eine bedeutende Todesursache waldbewohnender Raufußhühner sind.
  Suche: `Moss Picozzi Summers Baines 2000 "Capercaillie Tetrao urogallus in Scotland" demography Ibis 142` · Kennung: `moss-2000-auerhuhn-demografie-schottland`
- **Müller, Jörg; Hothorn, Torsten; Yuan, Ye; Seibold, Sebastian; Mitesser, Oliver; Rothacher, Julia; Freund, Julia; Wild, Clara; Wolz, Marina; Menzel, Annette (2024):** Weather explains the decline and rise of insect biomass over 34 years. *Nature* 628(8007): 349–354.
  DOI [10.1038/s41586-023-06402-z](<https://doi.org/10.1038/s41586-023-06402-z>) · ISSN 0028-0836 · Fundort <https://doi.org/10.1038/s41586-023-06402-z>
  Hindernis: Bezahlschranke (Nature, nur über Lizenz). Wofür: Gegenposition zur Ursache des Insektenrückgangs (Wetter statt Landnutzung).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1038/s41586-023-06402-z.
  Anmerkung: Bisher als „Müller u. a. (2023)“ geführt: online 2023, Heft 2024. Zuordnung über die Angabe Nature 628: 349–354 im Wissensbestand.
  Suche: `"Weather explains the decline and rise of insect biomass over 34 years" Müller 2024` · Kennung: `mueller-2024-insektenbiomasse-wetter`
- **N. N. (2010):** Gassner u. a. (2010) – Arbeitstitel, Werk nicht ermittelt.
  Hindernis: Zugang ungeklärt (Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Fledermäuse, Mikrohabitate oder Totholzvorräte (genauer Zweck unklar).
  Nachweis: unbestätigt.
  Anmerkung: Werk nicht ermittelt: Websuche am 25.12.2026 sowie Crossref, OpenAlex und DNB ohne passendes Werk. Bisher: Gesucht in Crossref (Gassner 2010 dead wood/bats; Gossner 2010), DNB (per=Gassner, jhr=2010) und Websuche. Kein passender Fachartikel. Mögliche Kandidaten: Gassner, Erich; Heugel, Michael (2010): Das neue Naturschutzrecht. München: Beck (DNB 997692774) – falls Artenschutzrecht für Höhlenbäume gemeint; oder Schreibfehler für Gossner (Martin M. Gossner, Totholzkäfer).
  Suche: `Gassner 2010 Totholz OR Habitatbäume OR Fledermäuse` · Kennung: `gassner-2010-arbeitstitel`
- **Naturstiftung David (Projektträger Naturschutzgroßprojekt Hohe Schrecke) (o. J.):** Pflege- und Entwicklungsplan für das Naturschutzgroßprojekt Hohe Schrecke, mit Fachgutachten zu Holzkäfern und Fledermäusen.
  Hindernis: nicht veröffentlicht (Rund 300-seitiger Plan laut Projektzeitung; keine Veröffentlichung gefunden (21. und 25.12.2026). Anfrage beim Projektbüro.). Wofür: Artenlisten (Urwaldreliktarten, Fledermäuse), waldbauliche Eckpunkte und Ausgleichsregeln der Hohen Schrecke als Thüringer Fallbeispiel.
  Nachweis: teilweise bestätigt – Hohe Schrecke Journal Nr. 10, PDF-S. 2 https://www.naturstiftung-david.de/fileadmin/Medien/Downloads/Hohe_Schrecke/HS_Journal/Schrecke-Journal_10.pdf.
  Anmerkung: Anfrage beim Projektbüro wäre der Weg; die Evaluation des Bundes ist ebenfalls nicht gelesen.
  Suche: `Pflege- und Entwicklungsplan Hohe Schrecke Naturschutzgroßprojekt PEPL Naturstiftung David` · Kennung: `naturstiftung-david-pepl-hohe-schrecke`
- **Nöllert, A.; Naumann, E.; Scheidt, U. (2003):** Verbreitung, Lebensraum und Bestandssituation der Wechselkröte, Bufo v. viridis Laurenti, 1768, in Thüringen. In: Podloucky, R.; Manzke, U. (Hrsg.): *Verbreitung, Ökologie und Schutz der Wechselkröte (Bufo viridis)*. Rheinbach, S. 53–71.
  ISBN 3-9806577-5-2 · DNB <https://d-nb.info/968543057>
  Hindernis: nur gedruckt (Tagungsband der DGHT; Bibliothek oder Antiquariat). Wofür: Thüringer Lebensräume, Laichgewässertypen und Höhenverbreitung der Wechselkröte.
  Nachweis: verifiziert – Band: DNB-Katalog IDN 968543057; Beitrag laut Literaturverzeichnis in: Rote Listen Thüringen 2021 (Naturschutzreport 30), Kapitel Lurche.
  Suche: `Mertensiella 14 Wechselkröte Thüringen Nöllert Naumann Scheidt 2003` · Kennung: `noellert-2003-wechselkroete-thueringen`
- **Oostermeijer, J. G. B.; Luijten, S. H.; Ellis-Adam, A. C.; den Nijs, J. C. M. (2002):** Future prospects for the rare, late-flowering Gentianella germanica and Gentianopsis ciliata in Dutch nutrient-poor calcareous grasslands. *Biological Conservation* 104(3): 339–350.
  DOI [10.1016/S0006-3207(01)00199-9](<https://doi.org/10.1016/S0006-3207(01)00199-9>)
  Hindernis: Bezahlschranke. Wofür: Populationsmodelle beider Herbstenziane mit Wirkung von Pflege und Witterung; Aussterbewahrscheinlichkeit je Jahr.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/S0006-3207(01)00199-9.
  Suche: `Oostermeijer 2002 Gentianella germanica Gentianopsis ciliata Biological Conservation 104` · Kennung: `oostermeijer-2002-herbstenziane-niederlande`
- **Rannap, R.; Lõhmus, A.; Briggs, L. (2009):** Restoring ponds for amphibians: a success story. *Hydrobiologia* 634: 87–95.
  DOI [10.1007/s10750-009-9884-8](<https://doi.org/10.1007/s10750-009-9884-8>)
  Hindernis: Bezahlschranke (Springer, laut OpenAlex nicht frei). Wofür: Erfolgskontrolle von Teichneuanlage und -wiederherstellung für Amphibien in Estland; erwartet werden Angaben, wie schnell neue Gewässer besiedelt werden (Grundlage für Besiedlungsraten im Spiel).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10750-009-9884-8.
  Anmerkung: Inhalt nur nach Titel eingeschätzt; Zusammenfassung nicht gelesen.
  Suche: `Rannap Lõhmus Briggs 2009 Restoring ponds for amphibians a success story Hydrobiologia` · Kennung: `rannap-2009-restoring-ponds-amphibians`
- **Rivers, N. M.; Butlin, R. K.; Altringham, J. D. (2006):** Autumn swarming behaviour of Natterer's bats in the UK: Population size, catchment area and dispersal. *Biological Conservation* 127: 215–226.
  DOI [10.1016/j.biocon.2005.08.010](<https://doi.org/10.1016/j.biocon.2005.08.010>)
  Hindernis: Bezahlschranke (Verlagsseite Elsevier). Wofür: Einzugsgebiet und Größe von Schwärmquartieren der Fransenfledermaus.
  Nachweis: verifiziert – https://api.crossref.org/works/10.1016/j.biocon.2005.08.010.
  Suche: `"Autumn swarming behaviour of Natterer's bats"` · Kennung: `rivers-2006-schwaermen-fransenfledermaus`
- **Rueegger, Niels (2016):** Bat Boxes — A Review of Their Use and Application, Past, Present and Future. *Acta Chiropterologica* 18(1): 279–299.
  DOI [10.3161/15081109ACC2016.18.1.017](<https://doi.org/10.3161/15081109ACC2016.18.1.017>) · ISSN 1508-1109 · Fundort <https://doi.org/10.3161/15081109ACC2016.18.1.017>
  Hindernis: Bezahlschranke. Wofür: Internationaler Überblick über Belegungsraten, Lebensdauer und Wartung von Fledermauskästen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.3161/15081109acc2016.18.1.017.
  Suche: `"Bat Boxes" "A Review of Their Use and Application" Rueegger 2016` · Kennung: `rueegger-2016-bat-boxes-review`
- **Rupp, Mattias; Michiels, Hans-Gerhard (2020):** Waldweide im Waldnaturschutz. *standort.wald (Mitteilungen des Vereins für Forstliche Standortskunde und Forstpflanzenzüchtung)* 51: 153–172.
  Hindernis: nur gedruckt (Vereinsmitteilungen; keine Online-Fassung gefunden). Wofür: Übersicht zu Waldweideprojekten in Baden-Württemberg und Richtwerten der Besatzstärke für lichte Wälder (0,15–0,2 GVE/ha, sekundär zitiert).
  Nachweis: teilweise bestätigt – Zitiert in Mölder u. a. 2021, Fußnote 5 und 25, https://www.nw-fva.de/fileadmin/nwfva/publikationen/pdf/moelder_2021_forschung_und_monitoring_im_hutewald_reiherbachtal-4SHCECI2.pdf.
  Suche: `Rupp Michiels 2020 "Waldweide im Waldnaturschutz" standort.wald 51` · Kennung: `rupp-2020-waldweide-waldnaturschutz`
- **Sacher, G. (1993):** Zu Vorkommen und Brutbiologie des Braunkehlchens, Saxicola rubetra, im Thüringer Schiefergebirge. *Anzeiger des Vereins Thüringer Ornithologen* 2: 29–45.
  Hindernis: nur gedruckt (Nicht online gefunden; Bibliothek oder Verein Thüringer Ornithologen). Wofür: Thüringer Brutbiologie, Dichten und Bruterfolg des Braunkehlchens in Mittelgebirgslage.
  Nachweis: teilweise bestätigt – Literaturverzeichnis in Rost 1996, Mauritiana 16, S. 109 https://www.zobodat.at/pdf/Mauritiana_16_1996_0105-0109.pdf.
  Suche: `Sacher 1993 Braunkehlchen Thüringer Schiefergebirge Anzeiger Verein Thüringer Ornithologen` · Kennung: `sacher-1993-braunkehlchen-schiefergebirge`
- **Scherzinger, Wolfgang (1996):** Naturschutz im Wald: Qualitätsziele einer dynamischen Waldentwicklung. Stuttgart: Ulmer. (Praktischer Naturschutz).
  ISBN 978-3-8001-3356-7 · DNB <https://d-nb.info/946155127>
  Hindernis: nur gedruckt (nur gedruckt (447 S.); Bibliothek, Fernleihe oder Antiquariat). Wofür: Grundlagenwerk zu Prozessschutz und dynamischen Naturschutzzielen im Wald.
  Nachweis: verifiziert – DNB https://d-nb.info/946155127.
  Anmerkung: Benötigt wird das Buch (Ulmer, 447 S.), nicht eine Buchbesprechung.
  Suche: `"Naturschutz im Wald" Scherzinger 1996 Ulmer ISBN 9783800133567` · Kennung: `scherzinger-1996-naturschutz-im-wald`
- **Schneeweiß, Norbert; Wolf, M. (2009):** Neozoen – eine neue Gefahr für die Reliktpopulationen der Europäischen Sumpfschildkröte in Nordostdeutschland. *Zeitschrift für Feldherpetologie* 16: 163–182.
  Hindernis: nur gedruckt. Wofür: Belegte Verluste der Sumpfschildkröte durch Waschbär und Marderhund (Zahlen, Altersklassen).
  Nachweis: teilweise bestätigt – Literaturverzeichnis des LANA-Managementblatts Waschbär 2018, S. 12, https://lfu.brandenburg.de/sixcms/media.php/9/Waschbaer_MMB.pdf.
  Anmerkung: Vorname des Zweitautors nicht ermittelt.
  Suche: `"Neozoen – eine neue Gefahr für die Reliktpopulationen der Europäischen Sumpfschildkröte"` · Kennung: `schneeweiss-2009-sumpfschildkroete-neozoen`
- **Schneeweiß, Norbert (2016):** Waschbären (Procyon lotor) erbeuten Erdkröten (Bufo bufo) in großer Zahl am Laichgewässer. *Zeitschrift für Feldherpetologie* 23: 203–212.
  Hindernis: nur gedruckt. Wofür: Zahl getöteter Erdkröten je Laichgewässer und Nacht; Prädationsereignis „Laichgewässer“.
  Nachweis: teilweise bestätigt – Literaturverzeichnis des LANA-Managementblatts Waschbär 2018, S. 12, https://lfu.brandenburg.de/sixcms/media.php/9/Waschbaer_MMB.pdf.
  Suche: `"Waschbären (Procyon lotor) erbeuten Erdkröten (Bufo bufo) in großer Zahl"` · Kennung: `schneeweiss-2016-waschbaer-erdkroeten`
- **Schreiber, Karl-Friedrich (1997):** Sukzessionen – Eine Bilanz der Grünland-Bracheversuche in Baden-Württemberg. Landesanstalt für Umweltschutz Baden-Württemberg. Karlsruhe. (Veröffentlichungen Projekt „Angewandte Ökologie“ 23).
  Hindernis: nur gedruckt (Kein freier Volltext gefunden.). Wofür: Gehölzhöhen und Deckungsgrade je Versuchsfläche über gut 20 Jahre für die Sukzessionszeiten Grünlandbrache → Vorwald.
  Nachweis: teilweise bestätigt – Zitiert in Schreiber 2009, ANLIEGEN NATUR 33, S. 32.
  Suche: `Schreiber 1997 Sukzessionen Bilanz Grünland-Bracheversuche Baden-Württemberg PAÖ 23` · Kennung: `schreiber-1997-sukzessionen-bracheversuche`
- **Stampfli, Andreas; Zeiter, Michaela (1999):** Plant species decline due to abandonment of meadows cannot easily be reversed by mowing. *Journal of Vegetation Science* 10(2): 151–164.
  DOI [10.2307/3237137](<https://doi.org/10.2307/3237137>)
  Hindernis: Bezahlschranke (Wiley; OpenAlex nennt einen Eintrag im Repositorium BORIS der Universität Bern (https://doi.org/10.7892/boris.82780), dort war am 25.12.2026 keine Datei zu erkennen.). Wofür: Wie dauerhaft der Artenverlust nach Wiesenbrache ist und wie langsam Mahd ihn rückgängig macht (Rückweg Brache → artenreiche Wiese).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2307/3237137.
  Suche: `Stampfli Zeiter 1999 abandonment of meadows mowing Journal of Vegetation Science` · Kennung: `stampfli-zeiter-1999-meadow-abandonment`
- **Sternberg, Klaus; Buchwald, Rainer (1999):** Die Libellen Baden-Württembergs, Bd. 1: Allgemeiner Teil; Kleinlibellen (Zygoptera). Stuttgart (Hohenheim): Ulmer.
  ISBN 3-8001-3508-6 · DNB <https://d-nb.info/956320171>
  Hindernis: nur gedruckt (Bibliothek oder antiquarisch). Wofür: Messbare Habitatansprüche, Flugzeiten und Ausbreitung der Helm- und Speer-Azurjungfer sowie der Prachtlibellen.
  Nachweis: verifiziert – DNB https://d-nb.info/956320171.
  Suche: `Sternberg Buchwald "Die Libellen Baden-Württembergs" Band 1 1999 Ulmer` · Kennung: `sternberg-buchwald-1999-libellen-baden-wuerttembergs-1`
- **Sturm, Knut (1993):** Prozeßschutz – ein Konzept für naturschutzgerechte Waldwirtschaft. *Zeitschrift für Ökologie und Naturschutz* 2: 181–192.
  Hindernis: nur gedruckt (Jahrgang 1993 nicht online; Bibliothek oder Fernleihe). Wofür: Herkunft des Begriffs Prozessschutz (Grundlage für „integrativer Prozessschutz“).
  Nachweis: teilweise bestätigt – Literaturverzeichnis der Waldnaturschutzkonzeption Baden-Württemberg, Handlungsfeld 6 https://mlr.baden-wuerttemberg.de/fileadmin/redaktion/m-mlr/intern/dateien/PDFs/Wald/wnks-3-hf6.pdf.
  Anmerkung: Nur sekundär belegt. Titelwortlaut uneinheitlich: Sekundärquelle nennt „Prozessschutz – ein Konzept für naturgerechte Waldwirtschaft“; vor Beschaffung am Heft prüfen. Vorname Knut nach weiterer Sekundärliteratur.
  Suche: `Sturm 1993 Prozeßschutz "Zeitschrift für Ökologie und Naturschutz" 2 181` · Kennung: `sturm-1993-prozessschutz`
- **Summers, R. W.; Dugan, D. (2001):** An Assessment of Methods Used to Mark Fences to Reduce Bird Collisions in Pinewoods. *Scottish Forestry* 55(1): 23–29.
  Hindernis: nur gedruckt (Verbandszeitschrift (Royal Scottish Forestry Society), online nicht gefunden). Wofür: Vergleich von Markierungsmaterialien und Lage der Anflüge am Zaun (meist obere Zaunhälfte); Auswahl der Markierungsart in der Simulation.
  Nachweis: teilweise bestätigt – Literaturliste in Nopp-Mayr et al. 2016, BOKU-Berichte zur Wildtierforschung 21 https://boku.ac.at/fileadmin/data/H03000/H83000/H83200/Publikationen/BOKU_BerichteWildtierforschung21_2016.pdf.
  Anmerkung: In Crossref nicht gefunden.
  Suche: `Summers Dugan 2001 "mark fences to reduce bird collisions in pinewoods" Scottish Forestry 55` · Kennung: `summers-2001-zaunmarkierung-kiefernwaelder`
- **Thiesmeier, Burkhard (2004):** Der Feuersalamander. 1. Auflage. Bielefeld: Laurenti. (Zeitschrift für Feldherpetologie, Supplement 4).
  ISBN 978-3-933066-21-3 · DNB <https://d-nb.info/992699223>
  Hindernis: nur gedruckt (Buch, Laurenti-Verlag). Wofür: Larvenzahl, Larvenzeit und Höchstalter des Feuersalamanders.
  Nachweis: verifiziert – DNB https://d-nb.info/992699223.
  Suche: `"Der Feuersalamander" Thiesmeier 2004 Laurenti` · Kennung: `thiesmeier-2004-feuersalamander`
- **Thomas, D. W. (1995):** Hibernating bats are sensitive to nontactile human disturbance. *Journal of Mammalogy* 76: 940.
  DOI [10.2307/1382764](<https://doi.org/10.2307/1382764>)
  Hindernis: Bezahlschranke (Verlagsseite Oxford University Press / JSTOR). Wofür: Messung, wie stark Besuche im Winterquartier Fledermäuse wecken (Zeiträume für die Störwirkung im Spiel).
  Nachweis: verifiziert – https://api.crossref.org/works/10.2307/1382764.
  Suche: `"Hibernating bats are sensitive to nontactile human disturbance"` · Kennung: `thomas-1995-stoerung-winterschlaf`
- **Thomas, J. A.; Simcox, D. J.; Clarke, R. T. (2009):** Successful Conservation of a Threatened Maculinea Butterfly. *Science* 325(5936): 80–83.
  DOI [10.1126/science.1175726](<https://doi.org/10.1126/science.1175726>)
  Hindernis: Bezahlschranke (Verlagsseite kostenpflichtig). Wofür: Zeitraum der Erholung des Thymian-Ameisenbläulings nach Wiederaufnahme der Beweidung; Schwellen für Rasenhöhe und Wirtsameise.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1126/science.1175726.
  Suche: `doi:10.1126/science.1175726` · Kennung: `thomas-2009-maculinea-arion-schutz`
- **ThüringenForst AöR (o. J.):** Raufußhühner in Thüringen – Jahresberichte zu den Artenschutzprojekten (ab Berichtsjahr 2017).
  Hindernis: nicht veröffentlicht (Folgeberichte nach 2016 öffentlich nicht auffindbar; Anfrage bei ThüringenForst). Wofür: Auerhuhnbestand und Auswilderung in Thüringen (aktuelle Jahre).
  Nachweis: teilweise bestätigt – Jahresbericht 2016 (ThüringenForst, 2017) https://nhz24.de/wp-content/uploads/2017/10/Auerhuhnbericht-2016_web.pdf.
  Anmerkung: Laufende Reihe, daher ohne Jahr. Der Jahresbericht 2016 ist bereits vollständig ausgewertet (thueringenforst-2017-raufusshuehner-jahresbericht-2016) und hier nicht mehr gesucht.
  Suche: `"Raufußhühner in Thüringen" Jahresbericht ThüringenForst Auerhuhn` · Kennung: `thueringenforst-laufend-raufusshuhnberichte`
- **Tielkes, Louise; Mölder, Andreas; Wolbeck, Dario; Schmidt, Marcus; Plieninger, Tobias (2025):** Ziele, Herausforderungen und Zukunftsperspektiven von Beweidungsprojekten im Wald: Eine Interviewstudie mit Tierhaltern aus Niedersachsen und Hessen. *Naturschutz und Landschaftsplanung* 57(8): 20–29.
  DOI [10.1399/NuL.150551](<https://doi.org/10.1399/NuL.150551>) · ISSN 0940-6808
  Hindernis: Bezahlschranke. Wofür: Praxisangaben von Tierhaltern zu Waldweide: Besatz, Weidezeiten, Zufütterung, Aufwand, Hindernisse – für Arbeitszeit- und Risikoannahmen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1399/NuL.150551.
  Suche: `Tielkes 2025 "Beweidungsprojekten im Wald" Naturschutz und Landschaftsplanung` · Kennung: `tielkes-2025-beweidungsprojekte-wald-interviews`
- **Tree, Isabella (2018):** Wilding: The Return of Nature to a British Farm. London: Picador.
  ISBN 978-1-5098-0509-9
  Hindernis: nur gedruckt (Buch im Handel). Wofür: Erfahrungsbericht des Knepp-Rewilding-Projekts.
  Nachweis: verifiziert – Open Library https://openlibrary.org/isbn/9781509805099.
  Anmerkung: 365 S. Taschenbuch 2019 (Pan Macmillan, ISBN 978-1-5098-0510-5). Deutsche Ausgabe: „Wildes Land. Die Rückkehr der Natur auf unser Landgut“, DuMont, Köln 2022 (DNB https://d-nb.info/1245310534).
  Suche: `"Wilding" "Return of Nature to a British Farm" Isabella Tree 2018 Picador` · Kennung: `tree-2018-wilding`
- **Trout, R.; Quine, C.; Dugan, D.; Summers, R. (2001):** Alternative deer fences in core Capercaillie and Black Grouse habitats. An interim best guidance note. Forestry Commission Forest Research; Royal Society for the Protection of Birds (RSPB). S. 10 S.
  Hindernis: Zugang ungeklärt (graue Literatur, online nicht gefunden. Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.). Wofür: Primärangabe zur Wirkung von Holzlatten-Markierung (sekundär: über 24 Monate keine Kollisionen an markierten Abschnitten); Wirkungsgrad hölzerner Markierung.
  Nachweis: teilweise bestätigt – Literaturliste in Nopp-Mayr et al. 2016, BOKU-Berichte zur Wildtierforschung 21 https://boku.ac.at/fileadmin/data/H03000/H83000/H83200/Publikationen/BOKU_BerichteWildtierforschung21_2016.pdf; zitiert auch in Trout & Pepper 2006 (Forest Fencing, S. 17).
  Suche: `Trout Quine Dugan Summers 2001 "Alternative deer fences in core Capercaillie and Black Grouse habitats"` · Kennung: `trout-2001-alternative-wildzaeune-auerhuhn`
- **Utzinger, J.; Roth, C.; Peter, A. (1998):** Effects of environmental parameters on the distribution of bullhead Cottus gobio with particular consideration of the effects of obstructions. *Journal of Applied Ecology* 35(6): 882–892.
  DOI [10.1111/j.1365-2664.1998.tb00006.x](<https://doi.org/10.1111/j.1365-2664.1998.tb00006.x>)
  Hindernis: Bezahlschranke (Verlagsseite Wiley, kein freier Volltext gefunden). Wofür: Passierbare Absturzhöhen und Ausbreitung der Groppe oberhalb von Hindernissen (Zeigerbedingung Groppe).
  Nachweis: verifiziert – https://api.crossref.org/works/10.1111/j.1365-2664.1998.tb00006.x.
  Suche: `"Effects of environmental parameters on the distribution of bullhead" Utzinger 1998` · Kennung: `utzinger-1998-groppe-wanderhindernisse`
- **Vera, Frans W. M. (2000):** Grazing Ecology and Forest History. CABI Publishing.
  DOI [10.1079/9780851994420.0000](<https://doi.org/10.1079/9780851994420.0000>) · ISBN 978-0-85199-442-0 · Fundort <https://doi.org/10.1079/9780851994420.0000>
  Hindernis: nur gedruckt (Buch bzw. CABI-E-Book nur über Lizenz). Wofür: Primärquelle der Großherbivoren-Hypothese.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1079/9780851994420.0000.
  Anmerkung: Crossref führt Vera als Herausgeber; tatsächlich Verfasser (Monografie).
  Suche: `"Grazing Ecology and Forest History" Vera 2000 CABI` · Kennung: `vera-2000-grazing-ecology`
- **Vera, Frans W. M.; Bakker, Elisabeth S.; Olff, Han (2006):** Large herbivores: missing partners of western European light-demanding tree and shrub species? In: *Large Herbivore Ecology, Ecosystem Dynamics and Conservation*. Cambridge University Press, S. 203–231.
  DOI [10.1017/CBO9780511617461.009](<https://doi.org/10.1017/CBO9780511617461.009>) · ISBN 978-0-521-83005-8 · Fundort <https://doi.org/10.1017/CBO9780511617461.009>
  Hindernis: Bezahlschranke (Cambridge-Buchkapitel). Wofür: Zusammenfassung der Belege zur Etablierung von Eiche und Hasel unter Dornsträuchern bei Großherbivoren; Gegenposition zu waldbaulichen Verbisstoleranzangaben.
  Nachweis: teilweise bestätigt – Crossref https://api.crossref.org/works/10.1017/cbo9780511617461.009.
  Anmerkung: Herausgeber des Sammelbands (Danell, Bergström, Duncan, Pastor) in Crossref nicht angegeben, nicht geprüft.
  Suche: `"Large herbivores: missing partners of western European light-demanding tree and shrub species" Vera Bakker Olff` · Kennung: `vera-2006-large-herbivores-missing-partners`
- **Warren, R. D.; Waters, D. A.; Altringham, J. D.; Bullock, D. J. (2000):** The distribution of Daubenton's bats (Myotis daubentonii) and pipistrelle bats (Pipistrellus pipistrellus) (Vespertilionidae) in relation to small-scale variation in riverine habitat. *Biological Conservation* 92: 85–91.
  DOI [10.1016/s0006-3207(99)00062-2](<https://doi.org/10.1016/s0006-3207(99)00062-2>)
  Hindernis: Bezahlschranke (Verlagsseite Elsevier). Wofür: Primärbeleg für die Bindung der Wasserfledermaus an glatte, gehölzgesäumte Wasserflächen (bisher nur sekundär zitiert).
  Nachweis: verifiziert – https://api.crossref.org/works/10.1016/s0006-3207(99)00062-2.
  Suche: `"distribution of Daubenton's bats" Warren 2000 riverine habitat` · Kennung: `warren-2000-wasserfledermaus-ufergehoelz`
- **Weigel, Andreas; Apfel, Wolfgang (2011):** Käfer im Nationalpark Hainich: eine Käferfauna unter besonderer Berücksichtigung der Holzkäfer (Insecta: Coleoptera); Thüringen (Unstrut-Hainich-Kreis, Wartburgkreis). Nationalpark-Verwaltung Hainich. Bad Langensalza: Nationalpark-Verwaltung Hainich. (Erforschen, Bd. 2).
  ISBN 978-3-9817221-1-6 · DNB <https://d-nb.info/1036608050>
  Hindernis: nur gedruckt (212 S., Bezug über die Nationalparkverwaltung). Wofür: vollständige Holzkäferliste des Nationalparks Hainich mit Rote-Liste-Status.
  Nachweis: verifiziert – DNB https://d-nb.info/1036608050.
  Suche: `"Käfer im Nationalpark Hainich" Weigel Apfel 2011 Erforschen 2` · Kennung: `weigel-2011-kaefer-hainich`
- **Řehounková, Klára; Prach, Karel (2006):** Spontaneous vegetation succession in disused gravel-sand pits: Role of local site and landscape factors. *Journal of Vegetation Science* 17(5): 583–590.
  DOI [10.1111/j.1654-1103.2006.tb02482.x](<https://doi.org/10.1111/j.1654-1103.2006.tb02482.x>) · ISSN 1100-9233 · Fundort <https://doi.org/10.1111/j.1654-1103.2006.tb02482.x>
  Hindernis: Bezahlschranke (Wiley, laut OpenAlex keine freie Fassung). Wofür: Sukzessionszeiten in Sand- und Kiesgruben nach Nässe und Umgebung (Kiefer früh, Weiden/Erlen nass): Parameter für Kiesgruben im Thüringer Becken und an der Saale.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1654-1103.2006.tb02482.x.
  Suche: `"Spontaneous vegetation succession in disused gravel-sand pits" Řehounková Prach 2006` · Kennung: `rehounkova-prach-2006-gravel-sand-pits`

## 10. Recht, Betrieb, Ökonomie und Holzernte

- **Bayerisches Staatsministerium für Ernährung, Landwirtschaft und Forsten (2022):** Holzmarktbericht zum IV. Quartal 2021 und zum I. Quartal 2022 in Bayern.
  Hindernis: Zugang ungeklärt (Unter https://www.stmelf.bayern.de/mam/cms01/wald/holz/dateien/quartal4_2021.pdf bzw. quartal1_2022.pdf am 21.12.2026 nicht vorhanden (404); ob die Reihe nach Quartal II 2021 fortgeführt wurde, ist offen. Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.). Wofür: Amtliche bayerische Preisspannen Fichte/Kiefer/Papierholz für Januar 2022 (Faktencheck FC-AA32).
  Nachweis: unbestätigt.
  Anmerkung: Existenz der Ausgaben nicht nachgewiesen; Reihe belegt bis Quartal II 2021 (Steckbrief stmelf-2021-holzmarktberichte-quartal).
  Suche: `StMELF Holzmarktbericht I. Quartal 2022 Bayern` · Kennung: `stmelf-2022-holzmarktbericht-q4-2021-q1-2022`
- **BKI Baukosteninformationszentrum Deutscher Architektenkammern (2025):** BKI Baukosten Gebäude Neubau 2025: Statistische Kostenkennwerte – Teil 1 Gebäude. Köln: Rudolf Müller.
  ISBN 978-3-481-04924-9 · DNB <https://d-nb.info/1358867062>
  Hindernis: Bezahlschranke (Kaufwerk (Listenpreis laut DNB 119 €)). Wofür: Deutsche Kostenkennwerte je m² BGF für einfache Lager-, Werkstatt- und Betriebsgebäude (Forstbetriebshof, Geräteschuppen) mit aktuellem Preisstand; Ersatz für die NHK-2010-Werte.
  Nachweis: verifiziert – DNB https://d-nb.info/1358867062.
  Suche: `"BKI Baukosten Gebäude Neubau 2025" Teil 1` · Kennung: `bki-2025-baukosten-gebaeude-neubau-teil1`
- **BKI Baukosteninformationszentrum Deutscher Architektenkammern (2025):** BKI Objektdaten Freianlagen F10: Kosten abgerechneter Außenanlagen und Freiflächen und statistische Kostenkennwerte. Köln: Rudolf Müller.
  ISBN 978-3-481-04752-8 · DNB <https://d-nb.info/1316944409>
  Hindernis: Bezahlschranke (Kaufwerk (Listenpreis laut DNB 109 €)). Wofür: Abgerechnete Kosten für Bänke, Sitzgruppen, Schutzdächer, Beschilderung, Poller und Parkplatzflächen; bislang keine frei lesbaren deutschen Stückkosten für Erholungsausstattung gefunden.
  Nachweis: verifiziert – DNB https://d-nb.info/1316944409.
  Suche: `"BKI Objektdaten Freianlagen F10"` · Kennung: `bki-2025-objektdaten-freianlagen-f10`
- **Brunette, M.; Holecy, J.; Sedliak, M.; Tucek, J.; Hanewinkel, M. (2015):** An actuarial model of forest insurance against multiple natural hazards in fir (Abies Alba Mill.) stands in Slovakia. *Forest Policy and Economics* 55: 46–57.
  DOI [10.1016/j.forpol.2015.03.001](<https://doi.org/10.1016/j.forpol.2015.03.001>) · ISSN 1389-9341
  Hindernis: Bezahlschranke. Wofür: Primärbeleg für die Aussage, in Deutschland sei der versicherte Waldanteil ähnlich gering wie in Frankreich (< 4 %); versicherungsmathematisches Prämienmodell für mehrere Naturgefahren (alltag/versicherungen.md, Kennzahl vr-versicherte-privatwaldflaeche-de).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.forpol.2015.03.001.
  Suche: `Brunette Holecy Hanewinkel 2015 actuarial model forest insurance Slovakia` · Kennung: `brunette-2015-actuarial-forest-insurance`
- **Bundesministerium der Finanzen (BMF) (2000):** Richtlinien für die Ermittlung und Prüfung des Verkehrswertes von Waldflächen und für Nebenentschädigungen (Waldwertermittlungsrichtlinien 2000 – WaldR 2000).
  Hindernis: Bezahlschranke (Beilage zum Bundesanzeiger Nr. 168; nur Bundesanzeiger-Archiv bzw. Datenbanken). Wofür: Bundesfassung der Waldwertermittlung (Verkehrswert, Nebenentschädigungen).
  Nachweis: teilweise bestätigt – NWB-Datenbank https://datenbank.nwb.de/Dokument/1344/.
  Anmerkung: Erlass vom 12.07.2000, veröffentlicht als Beilage zum Bundesanzeiger Nr. 168 (genaue Beilagennummer und Datum nicht bestätigt). Frei verfügbar ist die sächsische Landesfassung WaldwertR 2000 (Steckbrief smul-2000-waldwertr-sachsen).
  Suche: `"Waldwertermittlungsrichtlinien 2000" WaldR 2000 Bundesanzeiger 168 Beilage BMF 12.07.2000` · Kennung: `bmf-2000-waldr-2000`
- **Bundesministerium für Ernährung und Landwirtschaft (BMEL) (2023):** Referentenentwurf zur Änderung des Bundeswaldgesetzes (Fassung 2023).
  Hindernis: nicht veröffentlicht (nur inoffiziell bekannt gewordene Fassung, keine amtliche Veröffentlichung gefunden). Wofür: Entwicklung der geplanten Neufassung des Bundeswaldgesetzes.
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel („Neuordnung des Bundeswaldgesetzes“, Bearbeitungsstand November 2023). Ein Entwurf von 2023 wird in der Presse (Tagesspiegel Background, „Leak“) und im Schreiben des DStGB vom 22.02.2024 erwähnt; auf den Ministeriumsseiten ist nur der Entwurf vom 31.10.2024 veröffentlicht (ausgewertet, Steckbrief bmel-2024-refe-4-aend-bwaldg). Nur für die Vorgeschichte nötig, kein Vorrang. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.
  Suche: `Referentenentwurf Bundeswaldgesetz BMEL 2023 Entwurf Novelle` · Kennung: `bmel-2023-referentenentwurf-bwaldg`
- **Clemm, Hermann; Etzbach, Ernst; Faßbender, Hermann Josef; Messerschmidt, Burkhard; Schmidt-Räntsch, Johanna (Hrsg.) (o. J.):** Rechtshandbuch Vermögen und Investitionen in der ehemaligen DDR: RVI. München: C.H. Beck.
  DNB <https://d-nb.info/940512866>
  Hindernis: Bezahlschranke (Loseblatt (76. Erg.-Lfg., Rechtsstand April 2026), online über beck-online). Wofür: Kommentierung zu § 9 GBBerG (gesetzliche Leitungsrechte, Entschädigung).
  Nachweis: verifiziert – DNB https://d-nb.info/940512866.
  Anmerkung: Loseblattwerk seit 1991. Die bisherige Angabe „Zimmermann (Hrsg.)“ trifft nicht zu: Herausgeber sind laut DNB Clemm, Etzbach (DNB schreibt „Etzcach“), Faßbender, Messerschmidt und Schmidt-Räntsch; Zimmermann ist vermutlich Bearbeiter der Kommentierung zu § 9 GBBerG (nicht geprüft).
  Suche: `"Rechtshandbuch Vermögen und Investitionen in der ehemaligen DDR" § 9 GBBerG Beck Loseblatt` · Kennung: `clemm-laufend-rechtshandbuch-vermoegen-ddr`
- **Dahm, Stefan; Elsasser, Peter; Englert, Hermann; Küppers, Johannes-Gustav; Thoroe, Carsten (1999):** Belastungen der Forstbetriebe aus der Schutz- und Erholungsfunktion des Waldes. Münster-Hiltrup: Landwirtschaftsverlag. (Angewandte Wissenschaft 478). S. 75.
  ISBN 3-7843-0478-8 · DNB <https://d-nb.info/95644511X>
  Hindernis: nur gedruckt (kein Digitalisat gefunden; Bibliothek). Wofür: Zwischenstand der Belastungsrechnung Ende der 1990er-Jahre (nach Dög u. a. 2016 rund 3,4–3,8 €/ha); erklärt den methodischen Bruch zu den älteren Studien.
  Nachweis: verifiziert – DNB https://d-nb.info/95644511X.
  Anmerkung: Autorenliste nach dem Literaturverzeichnis von Dög u. a. 2016; DNB nennt nur Dahm als Mitwirkenden.
  Suche: `"Belastungen der Forstbetriebe aus der Schutz- und Erholungsfunktion des Waldes" Dahm Elsasser Englert Küppers Thoroe 1999` · Kennung: `dahm-1999-belastungen-schutz-erholung`
- **Deutsche Vereinigung für Wasserwirtschaft, Abwasser und Abfall (DWA) (o. J.):** Arbeitsblatt DWA-A 904-1: Richtlinien für den Ländlichen Wegebau (RLW), Teil 1. DWA, Hennef.
  Hindernis: Bezahlschranke. Wofür: Technische Regeln für Wegeentwässerung, Durchlässe, Mulden und Querabschläge, auf die GAK-Rahmenplan und Förderrichtlinien verweisen.
  Nachweis: teilweise bestätigt – GAK-Rahmenplan 2026–2029, FB 5 B 1.4.2 (S. 138) verweist auf „DWA-A 904“.
  Anmerkung: Ausgabejahr und Teilung in Teile nicht am Verlagsnachweis geprüft.
  Suche: `"DWA-A 904" Richtlinien ländlicher Wegebau DWA-Shop` · Kennung: `dwa-2016-a-904-1-laendlicher-wegebau`
- **DIN Deutsches Institut für Normung e. V., NA 005-57-04 AA (2026):** DIN 1076:2026-01 Ingenieurbauwerke im Zuge von Straßen und Wegen – Prüfung und Überwachung. Berlin: DIN Media.
  Hindernis: Bezahlschranke (Norm nur kostenpflichtig bei DIN Media; ersetzt DIN 1076:1999-11). Wofür: Prüfpflichten, Prüfintervalle und Prüfumfang für Brücken, große Durchlässe und Stützbauwerke an Wald- und Wirtschaftswegen; klärt, ab welcher Größe ein Bauwerk prüfpflichtig ist.
  Nachweis: teilweise bestätigt – DIN-Normenausschuss Bauwesen, Veröffentlichungsliste (https://www.din.de/en/wdc-beuth:din21:394559449).
  Anmerkung: Ausgabe 1999 laut Berliner Einführungserlass vom 03.02.2026 dort noch vertraglich zugrunde gelegt. Ob die Norm private Waldbesitzer bindet, ist offen.
  Suche: `"DIN 1076" 2026-01 Ingenieurbauwerke Straßen Wege Prüfung Überwachung` · Kennung: `din-2026-1076-ingenieurbauwerke`
- **DIN; DKE Deutsche Kommission Elektrotechnik Elektronik Informationstechnik (2015):** DIN VDE 0105-100 (VDE 0105-100):2015-10 Betrieb von elektrischen Anlagen – Teil 100: Allgemeine Festlegungen.
  Fundort <https://www.dinmedia.de/de/norm/din-vde-0105-100/238330555>
  Hindernis: Bezahlschranke (kostenpflichtige Norm (DIN Media / VDE Verlag)). Wofür: Schutzabstände an Freileitungen bei Arbeiten im Wald.
  Nachweis: teilweise bestätigt – DIN Media https://www.dinmedia.de/de/norm/din-vde-0105-100/238330555.
  Anmerkung: Gültig mit Änderung A1:2017-06 (Wiederkehrende Prüfungen) und Berichtigung 1; Entwurf einer Neuausgabe 2026-10 im Einspruchsverfahren (laut DIN-Seite).
  Suche: `"DIN VDE 0105-100" 2015-10 "Betrieb von elektrischen Anlagen" Teil 100` · Kennung: `din-vde-2015-0105-100`
- **Dreier, Thomas; Raue, Benjamin; Mantz, Reto; Specht-Riemenschneider, Louisa (2025):** Urheberrechtsgesetz: Urheberrechts-Diensteanbieter-Gesetz, Verwertungsgesellschaftengesetz, Nebenurheberrecht, Portabilitätsverordnung, Marrakeschverordnung, Kunsturhebergesetz. Kommentar. 8. Auflage. München: C.H. Beck.
  ISBN 978-3-406-79302-8 · DNB <https://d-nb.info/1328703169>
  Hindernis: Bezahlschranke (gedruckt oder über beck-online (Lizenz)). Wofür: Tonträgerherstellerrecht (§ 85 UrhG) an Tier- und Naturaufnahmen.
  Nachweis: verifiziert – DNB https://d-nb.info/1328703169.
  Anmerkung: „Dreier/Schulze“, begründet von Thomas Dreier und Gernot Schulze; XXXVII, 2961 S. Alternative zum Schricker/Loewenheim – eines der beiden genügt.
  Suche: `Dreier/Schulze Urheberrechtsgesetz Kommentar 8. Auflage 2025 § 85` · Kennung: `dreier-2025-urheberrechtsgesetz-kommentar`
- **DVGW Deutscher Verein des Gas- und Wasserfaches e. V. (o. J.):** DVGW-Arbeitsblatt G 463: Gashochdruckleitungen aus Stahlrohren für mehr als 16 bar.
  Hindernis: Bezahlschranke (kostenpflichtiges Regelwerk (DVGW)). Wofür: Schutzstreifenbreite von Gasleitungen nach Nennweite, Regeln zum Bewuchs.
  Nachweis: teilweise bestätigt – Niedersächsischer Landtag Drs. 17/3974, S. 1–2.
  Anmerkung: Titel sinngemäß, Ausgabe und Jahr nicht geprüft.
  Suche: `DVGW G 463 Schutzstreifen Gashochdruckleitungen` · Kennung: `dvgw-g-463`
- **DVGW Deutscher Verein des Gas- und Wasserfaches e. V. (o. J.):** DVGW-Arbeitsblatt W 400-1: Technische Regeln Wasserverteilungsanlagen, Teil 1 Planung.
  Hindernis: Bezahlschranke (kostenpflichtiges Regelwerk (DVGW)). Wofür: Schutzstreifenbreite von Wasserleitungen nach Nennweite, Regeln zum Bewuchs.
  Nachweis: teilweise bestätigt – Zweckverband Wasserwerke Westerzgebirge, Technische Bedingungen 07/2018, Nr. 4.2.
  Anmerkung: Titel sinngemäß, Ausgabe und Jahr nicht geprüft.
  Suche: `DVGW W 400-1 Schutzstreifen Wasserverteilungsanlagen` · Kennung: `dvgw-w-400-1`
- **DVGW Deutscher Verein des Gas- und Wasserfaches e. V. (2013):** DVGW GW 125 (M): Bäume, unterirdische Leitungen und Kanäle.
  Fundort <https://www.dinmedia.de/en/technical-rule/dvgw-gw-125/179282604>
  Hindernis: Bezahlschranke (kostenpflichtiges Regelwerk (DIN Media / DVGW)). Wofür: Abstände und Schutzstreifen zwischen Bäumen und Leitungen.
  Nachweis: teilweise bestätigt – DIN Media https://www.dinmedia.de/en/technical-rule/dvgw-gw-125/179282604.
  Anmerkung: Ausgabe 2013-02 (Merkblatt), inhaltsgleich mit DWA-M 162 und FGSV Nr. 939; Beiblatt GW 125-B1 (2016-03). Ob 2013-02 noch gültig ist, wurde nicht bestätigt.
  Suche: `DVGW GW 125 "Bäume, unterirdische Leitungen und Kanäle" 2013-02` · Kennung: `dvgw-2013-gw-125`
- **Edelmann (o. J.):** Trends in der Rechtsprechung zur Höhe der Entschädigung bei Leitungsdienstbarkeiten.
  Hindernis: Zugang ungeklärt (Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Höhe der Entschädigung für Leitungsdienstbarkeiten auf Waldflächen.
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel aus der bisherigen Liste. Gesucht in Crossref (Edelmann Rechtsprechung Entschädigung Leitungsdienstbarkeiten), DNB (per=Edelmann and tit=Leitungsdienstbarkeiten; tit=Entschädigung and tit=Leitungsdienstbarkeiten) und Websuche (AUR, RdL): kein Treffer. Zeitschrift, Jahr und Vorname unbekannt; vermutlich nur in juris/beck-online nachweisbar.
  Suche: `Edelmann "Leitungsdienstbarkeiten" Entschädigung Rechtsprechung` · Kennung: `edelmann-laufend-entschaedigung-leitungsdienstbarkeiten`
- **Endres, Ewald (2022):** BWaldG Bundeswaldgesetz: Kommentar. 2., neu bearbeitete Auflage. Berlin: Erich Schmidt Verlag.
  ISBN 978-3-503-19432-2 · DNB <https://d-nb.info/1232937134> · Fundort <http://www.esv.info/978-3-503-19432-2>
  Hindernis: nur gedruckt (Buchhandel; E-Book (ISBN 978-3-503-19433-9) nur über Lizenz). Wofür: Kommentierung des Bundeswaldgesetzes (Betretungsrecht, Verkehrssicherung, Waldbegriff).
  Nachweis: verifiziert – DNB https://d-nb.info/1232937134.
  Anmerkung: 623 Seiten; E-Book-Ausgabe DNB https://d-nb.info/1247408612 (Jahr 2021).
  Suche: `"Bundeswaldgesetz" Kommentar Endres 2. Auflage Erich Schmidt 978-3-503-19432-2` · Kennung: `endres-2022-bwaldg-kommentar`
- **Forschungsbeirat für Fragen der Wiedervereinigung Deutschlands beim Bundesminister für gesamtdeutsche Fragen (Hrsg.) (1969):** Die Forst- und Holzwirtschaft in Mitteldeutschland (Wirtschaft und Gesellschaft in Mitteldeutschland, Band 7). Berlin: Duncker & Humblot.
  ISBN 978-3-428-41890-9
  Hindernis: Bezahlschranke (Es fehlt: der Textteil außerhalb der Leseprobe, vor allem die Jahreszahlen der Auflösung (Steckbrief forschungsbeirat-1969-forstwirtschaft-mitteldeutschland beruht nur auf Titelei, Inhaltsverzeichnis und S. 13–15). Volltext nur kostenpflichtig (E-Book oder Neudruck).). Wofür: Jahre der Auflösung der Waldwirtschafts- und Bewirtschaftungsgemeinschaften im DDR-Bauernwald (S. 88–99), um FC-AA21 („um 1975“) abzuschließen; Hintergrund für Thüringer Kleinprivatwald.
  Nachweis: verifiziert – Verlagsleseprobe https://duncker-humblot.de/_files_media/leseproben/9783428418909.pdf.
  Anmerkung: Leseprobe hat Steckbrief forschungsbeirat-1969-forstwirtschaft-mitteldeutschland; westdeutsche Darstellung von 1968.
  Suche: `"Die Forst- und Holzwirtschaft in Mitteldeutschland" 1969 Duncker Humblot` · Kennung: `forschungsbeirat-1969-forstwirtschaft-mitteldeutschland-volltext`
- **Forstliche Versuchs- und Forschungsanstalt Baden-Württemberg (FVA), Abteilung Waldnutzung (o. J.):** Untersuchung zu Unfallgeschehen und Sicherheitskultur in der Waldarbeit (Rolle der Führungskräfte), Titel nicht ermittelt.
  Hindernis: Zugang ungeklärt (Im Podcast der FVA erwähnt, Veröffentlichung nicht gefunden. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Unfallreihe ab etwa 2000 und Wirkung von Führungsentscheidungen auf das Unfallrisiko prüfen (FC-V28); Grundlage für eine Spielentscheidung „Sicherheit zuerst“.
  Nachweis: unbestätigt.
  Anmerkung: Herkunft: fva-bw-2025-astrein-21-arbeitssicherheit, 27:37–30:46.
  Suche: `FVA Arbeitssicherheit Waldarbeit Sicherheitskultur Führungskräfte Unfälle ForstBW Studie` · Kennung: `fva-bw-sicherheitskultur-waldarbeit-fuehrung`
- **Hein, Sebastian; Hafner, Manuel; Schurr, Christoph; Graf, Yannic (2020):** Zur rechtlichen Situation von Wuchshüllen in der Waldbewirtschaftung in Deutschland, Teil I: Definitionen, Rechtsrahmen, kreislaufwirtschaftsrechtliche Sicht und Bundesbodenschutzgesetz; Teil II: Forst- und naturschutzrechtliche Sicht, Lösungsansätze und Folgerungen. *Allgemeine Forst- und Jagdzeitung* 191(1/2): 22–30 und 31–36.
  Hindernis: Bezahlschranke (Abonnementzeitschrift; Crossref und DNB ohne Treffer, freie Verlagsfassung bei Websuche am 25.12.2026 nicht gefunden (vermutet, Verlagsseite nicht geprüft).). Wofür: Ausführliche Rechtslage zum Rückbau von Hüllen (Langfassung von hein-2021-verbleib-wuchshuellen-recht).
  Nachweis: teilweise bestätigt – Literaturangaben [6] und [7] in Hein u. a. 2021, AFZ-DerWald 17/2021 https://theforestcleanup.de/wp-content/uploads/2021/09/AFZ_Graf_Wuchshuellen_05_2021.pdf; Band, Heft und Seiten nur aus Suchmaschinenauszug.
  Anmerkung: In Crossref nicht gefunden; Autorenliste von Teil II möglicherweise kürzer.
  Suche: `"Zur rechtlichen Situation von Wuchshüllen in der Waldbewirtschaftung" Allgemeine Forst- und Jagdzeitung 191` · Kennung: `hein-2020-rechtliche-situation-wuchshuellen`
- **Holecy, Jan; Hanewinkel, Marc (2006):** A forest management risk insurance model and its application to coniferous stands in southwest Germany. *Forest Policy and Economics* 8(2): 161–174.
  DOI [10.1016/j.forpol.2004.05.009](<https://doi.org/10.1016/j.forpol.2004.05.009>) · ISSN 1389-9341 · Fundort <https://ideas.repec.org/a/eee/forpol/v8y2006i2p161-174.html>
  Hindernis: Bezahlschranke. Wofür: Risikogerechte Versicherungsprämien für Nadelholzbestände in Südwestdeutschland nach Alter und Baumart; Grundlage für eine Prämienkalkulation in der Simulation (alltag/versicherungen.md).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.forpol.2004.05.009.
  Suche: `Holecy Hanewinkel 2006 forest management risk insurance model southwest Germany` · Kennung: `holecy-2006-forest-risk-insurance-model`
- **Holzfeind, Thomas; Stampfer, Karl; Holzleitner, Franz (2018):** Productivity, setup time and costs of a winch-assisted forwarder. *Journal of Forest Research* 23(4): 196–203.
  DOI [10.1080/13416979.2018.1483131](<https://doi.org/10.1080/13416979.2018.1483131>) · ISSN 1341-6979 · Fundort <https://doi.org/10.1080/13416979.2018.1483131>
  Hindernis: Bezahlschranke (Taylor & Francis, Lizenz). Wofür: Kosten je Fm und Rüstzeit eines Forwarders mit Traktionshilfswinde im Steilhang; Grundlage für einen belegten Windenzuschlag gegenüber dem Verfahren in der Ebene (verfahren/traktionshilfswinde.md).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1080/13416979.2018.1483131.
  Anmerkung: Österreichische Zeitstudie; eine deutsche Kostenstudie zur Windenunterstützung wurde frei nicht gefunden.
  Suche: `"Productivity, setup time and costs of a winch-assisted forwarder" Holzfeind Stampfer Holzleitner 2018` · Kennung: `holzfeind-2018-winch-assisted-forwarder`
- **Job, Hubert; Woltering, Manuel; Harrer, Bernhard (2009):** Regionalökonomische Effekte des Tourismus in deutschen Nationalparken. Münster: BfN-Schriftenvertrieb im Landwirtschaftsverlag. (Naturschutz und Biologische Vielfalt 76).
  ISBN 978-3-7843-3976-4 · DNB <https://d-nb.info/999172530>
  Hindernis: nur gedruckt (Verkaufsband (DNB: kart., 18 EUR); kein freier Volltext gefunden). Wofür: Ausführliche Ergebnisse der Zählung und Befragung 2007 im Nationalpark Hainich (Standorte, Tagesgang, Wochenende, Hochrechnung auf 290.000 Besuchstage), die BfN-Skripten 431 nur zusammengefasst wiedergibt.
  Nachweis: verifiziert – DNB SRU https://services.dnb.de/sru/dnb?version=1.1&operation=searchRetrieve&recordSchema=oai_dc&query=tit%3D%22Regional%C3%B6konomische%20Effekte%20des%20Tourismus%20in%20deutschen%20Nationalparken%22.
  Suche: `"Regionalökonomische Effekte des Tourismus in deutschen Nationalparken" Job Woltering Harrer 2009` · Kennung: `job-2009-regionaloekonomische-effekte-nationalparke`
- **Kaiser, B.; Sturm, K. (1999):** Betriebsvergleich Stadtwald Lübeck (Arbeitstitel).
  Hindernis: Zugang ungeklärt (Fundort und Veröffentlichungsform unbekannt. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Früher Wirtschaftlichkeitsvergleich des Lübecker Konzepts der naturnahen Waldnutzung.
  Nachweis: unbestätigt.
  Anmerkung: Nur mündlich in Videos genannt; weder in Crossref noch DNB noch per Websuche auffindbar. Titel ist ein Arbeitstitel; Vornamen nicht ermittelt.
  Suche: `Kaiser Sturm 1999 Betriebsvergleich Stadtwald Lübeck naturnahe Waldnutzung` · Kennung: `kaiser-1999-betriebsvergleich-luebeck`
- **Kallio, A. Maarit I.; Solberg, Birger (2018):** Leakage of forest harvest changes in a small open economy: case Norway. *Scandinavian Journal of Forest Research* 33(5): 502–510.
  DOI [10.1080/02827581.2018.1427787](<https://doi.org/10.1080/02827581.2018.1427787>) · ISSN 0282-7581 · Fundort <https://doi.org/10.1080/02827581.2018.1427787>
  Hindernis: Bezahlschranke (laut OpenAlex keine freie Fassung; Zugang über Bibliothek oder Fernleihe). Wofür: Leakage-Raten bei Einschlagsminderung (Verlagerung der Holzernte ins Ausland).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1080/02827581.2018.1427787.
  Suche: `"Leakage of forest harvest changes in a small open economy" Kallio Solberg 2018` · Kennung: `kallio-2018-leakage-norwegen`
- **Kienitz (1958):** Denkschrift über forstwirtschaftsorganisatorische Reformen, insbesondere des Bauernwaldes der DDR. TH Dresden 1958.
  Hindernis: nur gedruckt. Wofür: Zustand und Betreuung des Privatwalds in den 1950er Jahren.
  Nachweis: teilweise bestätigt – Literaturangabe bei Schurr 2006 (Dissertation Freiburg), Kapitel DDR.
  Suche: `Literaturverzeichnis der Dissertation Schurr 2006 unter Kienitz 1958` · Kennung: `kienitz-1958-privatwald-ddr`
- **Klose, Franz; Günther-Dieng, Klaus (2026):** Forstrecht: Kommentar zum Waldrecht des Bundes und der Länder. 3. Auflage. Berlin: Agricola-Verlag.
  ISBN 978-3-948248-14-7 · DNB <https://d-nb.info/1417080779>
  Hindernis: nur gedruckt (Buchhandel/Bibliothek). Wofür: Verkehrssicherung und waldtypische Gefahren im Waldrecht.
  Nachweis: verifiziert – DNB https://d-nb.info/1417080779.
  Anmerkung: Begründet von Franz Klose und Siegfried Orf, 3. Auflage bearbeitet von Klaus Günther-Dieng. Bisher genannt war die 2., neubearb. und erw. Auflage 1998 (Aschendorff, Münster / O. Schmidt, Köln; Reihe Aschendorffs juristische Handbücher; ISBN 978-3-920009-16-2; DNB https://d-nb.info/953817555); die aktuelle Auflage wurde gewählt, die 2. Auflage genügt ersatzweise. Titel lautet „Waldrecht“, nicht „Waldgesetz“.
  Suche: `"Forstrecht" Kommentar Waldrecht Bund Länder Klose Günther-Dieng 2026 ISBN 978-3-948248-14-7` · Kennung: `klose-2026-forstrecht`
- **Kolodziejcok, Karl-Günther (o. J.):** Naturschutz, Landschaftspflege und einschlägige Regelungen des Jagd- und Forstrechts: Ergänzbare Kommentierung und Sammlung der nationalen und internationalen Rechtsgrundlagen der Sicherung von Natur und Landschaft, des Artenschutzes, des Wildschutzes sowie der Erhaltung des Waldes (NLJ). Berlin: Erich Schmidt Verlag.
  DNB <https://d-nb.info/550388222>
  Hindernis: Bezahlschranke (Loseblattwerk, online nur über Lizenz). Wofür: Kommentierung des Naturschutz-, Jagd- und Forstrechts.
  Nachweis: verifiziert – DNB https://d-nb.info/550388222.
  Anmerkung: Loseblattsammlung seit 1977, laufend ergänzt (zuletzt 2026, Lfg. 1, DNB 1428161163). DNB nennt „Karl-Günther Kolodziejcok [und 5 weitere]“; laut bisheriger Angabe gehören Endres, Krohn und Bendomir-Kahlo zu den Bearbeitern (Vornamen nicht geprüft).
  Suche: `"Naturschutz, Landschaftspflege und einschlägige Regelungen des Jagd- und Forstrechts" Kolodziejcok Loseblatt Erich Schmidt` · Kennung: `kolodziejcok-laufend-naturschutz-jagd-forstrecht`
- **Kroth, Werner; Fischer, Hubert; Bartelheimer, Peter (1984):** Belastungen der Forstwirtschaft aus der Schutz- und Erholungsfunktion: Untersuchung der Belastungen der Forstbetriebe aus der Schutz- und Erholungsfunktion des Waldes. Münster-Hiltrup: Landwirtschaftsverlag. (Angewandte Wissenschaft 298). S. 83.
  ISBN 3-7843-0298-X · DNB <https://d-nb.info/840940610>
  Hindernis: nur gedruckt (kein Digitalisat gefunden; Bibliothek). Wofür: Erste bundesweite Erhebung der Belastungen aus Erholungs- und Schutzfunktion; Vergleichspunkt für die Entwicklung seit den 1980er-Jahren.
  Nachweis: verifiziert – DNB https://d-nb.info/840940610.
  Anmerkung: Nicht identisch mit dem Eintrag kroth-1984-schaelschaeden-bewertung (dort nur in der Anmerkung erwähnt).
  Suche: `"Belastungen der Forstwirtschaft aus der Schutz- und Erholungsfunktion" Kroth Fischer Bartelheimer 1984 Angewandte Wissenschaft 298` · Kennung: `kroth-1984-belastungen-schutz-erholung`
- **Kuratorium für Technik und Bauwesen in der Landwirtschaft e. V. (KTBL) (2018):** Faustzahlen für die Landwirtschaft. Darmstadt: KTBL.
  ISBN 978-3-945088-59-3 · DNB <https://d-nb.info/1168921643>
  Hindernis: Bezahlschranke (Kaufwerk (Listenpreis laut DNB 30 €); XIV, 1385 Seiten). Wofür: Investitionsbedarf und Nutzungsdauer landwirtschaftlicher Betriebsgebäude (Maschinenhalle, Lagerhalle, Unterstand) als deutsche Vergleichswerte zu NHK 2010 und den österreichischen Pauschalkostensätzen.
  Nachweis: verifiziert – DNB https://d-nb.info/1168921643.
  Anmerkung: Ob das Werk einen Baukostenteil enthält, wurde nicht am Inhaltsverzeichnis geprüft.
  Suche: `"Faustzahlen für die Landwirtschaft" KTBL 2018` · Kennung: `ktbl-2018-faustzahlen-landwirtschaft`
- **Kuratorium für Technik und Bauwesen in der Landwirtschaft e. V. (KTBL), Darmstadt (o. J.):** KTBL-Daten zu Arbeitsverfahren und Maschinenkosten (Datensammlungen und Online-Anwendungen).
  Hindernis: Bezahlschranke (kostenpflichtige Datensammlungen bzw. Online-Anwendungen). Wofür: Kostensätze für Maschinen- und Erdarbeiten (u. a. Wasser- und Moormaßnahmen).
  Nachweis: unbestätigt.
  Anmerkung: Laufender Datenbestand, daher jahr null. Welche KTBL-Datensammlung gemeint ist, geht aus der bisherigen Angabe nicht hervor; nicht weiter geprüft. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.
  Suche: `KTBL Datensammlung Betriebsplanung Maschinenkosten ktbl.de` · Kennung: `ktbl-laufend-kostendaten`
- **Kuratorium für Waldarbeit und Forsttechnik e. V. (KWF) (2008):** Holz heiß begehrt, eine Branche macht mobil: Tagungsführer zur 15. KWF-Tagung 2008, Schmallenberg, Nordrhein-Westfalen. Groß-Umstadt: KWF. (Tagungsführer 15).
  DNB <https://d-nb.info/997157089>
  Hindernis: nur gedruckt. Wofür: Holzernteverfahren und Forsttechnik (Fachexkursion).
  Nachweis: verifiziert – DNB https://d-nb.info/997157089.
  Anmerkung: 157 S.
  Suche: `KWF Tagungsführer 15. KWF-Tagung 2008 Schmallenberg "Holz heiß begehrt"` · Kennung: `kwf-2008-tagungsfuehrer-15`
- **Kuratorium für Waldarbeit und Forsttechnik e. V. (KWF) (2012):** Messeführer KWF-Tagung: Fachexkursion, Fachkongress, KWF-Expo. Berlin: Deutscher Landwirtschaftsverlag.
  DNB <https://d-nb.info/1022925326>
  Hindernis: nur gedruckt. Wofür: Holzernteverfahren und Forsttechnik (Fachexkursion).
  Nachweis: teilweise bestätigt – DNB https://d-nb.info/1022925326.
  Anmerkung: Führer zur 16. KWF-Tagung 2012; DNB-Datensatz ohne Tagungsnummer und Ort, Zuordnung zur 16. Tagung nicht bestätigt. Die Reihe „Tagungsführer“ des KWF endet laut DNB 2012 (https://d-nb.info/017915201).
  Suche: `Messeführer KWF-Tagung 2012 Fachexkursion Fachkongress KWF-Expo Bopfingen` · Kennung: `kwf-2012-messefuehrer-16`
- **Kuratorium für Waldarbeit und Forsttechnik e. V. (KWF) (2016):** 17. KWF-Tagung: Tagungsführer: 9.–12. Juni in Roding/Bayern. München: Deutscher Landwirtschaftsverlag. (AFZ-DerWald 71 (2016) Heft 10/11).
  DNB <https://d-nb.info/1103695991>
  Hindernis: nur gedruckt. Wofür: Holzernteverfahren und Forsttechnik (Fachexkursion).
  Nachweis: verifiziert – DNB https://d-nb.info/1103695991.
  Anmerkung: Sonderheft der AFZ-DerWald vom 30.05.2016, 119 S.
  Suche: `17. KWF-Tagung Tagungsführer Roding 2016 AFZ-DerWald 10/11` · Kennung: `kwf-2016-tagungsfuehrer-17`
- **Landesbetrieb HessenForst (2016):** Geschäftsanweisung 04/2016 (Abschnitt N 55.7: Veranstaltungen im Staatswald, Kostenpauschalen).
  Hindernis: nicht veröffentlicht (interne Dienstanweisung; nur auszugsweise in einem Rechtsgutachten wiedergegeben). Wofür: Original der Veranstaltungspauschalen (60/100/250 €) im hessischen Staatswald; prüfen, ob noch gültig.
  Nachweis: teilweise bestätigt – erdel-2023-rechtsgutachten-wanderveranstaltungen-hessen, S. 1–2 (wörtliche Wiedergabe).
  Anmerkung: Eventuell über Anfrage nach dem Hessischen Informationsfreiheitsrecht oder eine Landtagsanfrage zugänglich.
  Suche: `HessenForst Geschäftsanweisung 04/2016 N 55.7 Veranstaltungen Pauschale` · Kennung: `hessenforst-2016-ga-04-2016-veranstaltungen`
- **Landesforsten Rheinland-Pfalz (2022):** Standardkostensätze Wegeinstandsetzung je Schadstufe (Anlage 2 zum Handbuch Walderschließung 1.2).
  Hindernis: nicht veröffentlicht (Im veröffentlichten Handbuch nicht abgedruckt; interne Anlage). Wofür: Kostensätze je Laufmeter für Instandsetzung nach Wegezustand; würde die Lücke zwischen Zustandsklassen (KWF-Merkblatt 26) und Kosten schließen.
  Nachweis: teilweise bestätigt – Handbuch Walderschließung 1.2, S. 38–39 (https://lms.wald.rlp.de/pluginfile.php/9097/mod_resource/content/1/20220826_Handbuch_Walderschlie%C3%9Fung_1.2_freigegeben.pdf).
  Suche: `Landesforsten Rheinland-Pfalz Handbuch Walderschließung Anlage 2 Standardkostensätze` · Kennung: `landesforsten-rlp-2022-standardkostensaetze-wege`
- **Landgericht Erfurt; Thüringer Oberlandesgericht (o. J.):** Schadensersatzverfahren der Sägeindustrie gegen den Freistaat Thüringen wegen gemeinsamer Holzvermarktung (Entscheidungen LG Erfurt und Thüringer OLG).
  Hindernis: nicht veröffentlicht (In zwei Rechtsdatenbanken und per Websuche keine Entscheidung und kein Aktenzeichen gefunden). Wofür: Stand und Ausgang des Thüringer Verfahrens.
  Nachweis: teilweise bestätigt – Suchauszüge der Fachpresse, https://www.topagrar.com/jagd-und-wald/news/verfahren-wegen-gebuendelter-holz-vermarktung-in-thueringen-13374824.html (nicht gelesen, Server gesperrt).
  Suche: `LG Erfurt Kartellschadensersatz Rundholz Freistaat Thüringen Ausgleichsgesellschaft Sägeindustrie` · Kennung: `lg-erfurt-holzvermarktung-schadensersatz`
- **Landtag Brandenburg; Ministerium für Landwirtschaft, Umwelt und Klimaschutz Brandenburg (Antwort) (2022):** Antwort der Landesregierung auf eine Kleine Anfrage zu Holzdiebstahl in Brandenburgs Wäldern (7. Wahlperiode).
  Hindernis: Zugang ungeklärt (Drucksachennummer nicht ermittelt; in Suchmaschinen nicht auffindbar, nur aus Pressebericht bekannt. Websuche am 25.12.2026 fand nur eine Antwort aus Mecklenburg-Vorpommern (Drs. 8/1766). Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.). Wofür: Polizeiliche Fallzahl (laut Presse 74 Fälle 2021) und Schadenssumme (über 65.000 €) für Holzdiebstahl in einem ostdeutschen Flächenland; Vergleichswert für das Ereignis Holzdiebstahl in alltag/walddelikte-fallzahlen.md.
  Nachweis: unbestätigt.
  Anmerkung: Titel ist Arbeitstitel; Existenz nur aus einem Zeitungsbericht (taz, 2022) abgeleitet.
  Suche: `Landtag Brandenburg Kleine Anfrage Holzdiebstahl 2022 Antwort Vogel Brennholz Polizei 74 Fälle` · Kennung: `lt-bb-2022-holzdiebstahl-brandenburg`
- **Landwirtschaftskammer Österreich (2022):** Holzmarktbericht der LK Österreich, Oktober 2022 (mit Preistabelle nach Bundesländern).
  Hindernis: Zugang ungeklärt (Ältere Holzmarktberichte auf lko.at nicht mehr auffindbar (ooe.lko.at liefert HTTP 410); nur Nutzerabschrift gelesen. Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.). Wofür: Originalwerte für Kiefer 2a+ je Bundesland 2022 als Vergleichsbasis zu Dezember 2026 (FC-AA04, österreichische Lesart).
  Nachweis: teilweise bestätigt – Wiedergabe mit Quellenangabe LKO Forst in https://www.meinbezirk.at/gmuend/c-regionauten-community/holzpreise_a5666200.
  Suche: `"Holzmarktbericht der LK Österreich" Oktober 2022 Preistabelle Kiefer 2a+` · Kennung: `lk-oesterreich-2022-holzmarktbericht-oktober`
- **Loewenheim, Ulrich; Leistner, Matthias; Ohly, Ansgar (Hrsg.) (2026):** Urheberrecht: Kommentar. Band 1: UrhG. 7., neu bearbeitete Auflage. München: C.H. Beck.
  ISBN 978-3-406-81251-4 · DNB <https://d-nb.info/1371734593>
  Hindernis: Bezahlschranke (gedruckt oder über beck-online (Lizenz)). Wofür: Tonträgerherstellerrecht (§ 85 UrhG) an Tier- und Naturaufnahmen.
  Nachweis: verifiziert – DNB https://d-nb.info/1371734593.
  Anmerkung: „Schricker/Loewenheim“; 7. Auflage des von Gerhard Schricker bis zur 3. Auflage herausgegebenen Werkes, XXVI, 3209 S. Benötigt wird die Kommentierung zu § 85 (Bearbeiter am Werk prüfen).
  Suche: `Schricker/Loewenheim Urheberrecht Kommentar 7. Auflage 2026 § 85 UrhG` · Kennung: `loewenheim-2026-urheberrecht-kommentar`
- **Lorenz, Martin; Elsasser, Peter (2018):** Arbeit zur Bewertung von Waldleistungen (Arbeitstitel).
  Hindernis: Zugang ungeklärt (Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Kosten und Bewertung von Waldleistungen für das Betriebsmodell.
  Nachweis: unbestätigt.
  Anmerkung: In DNB (per=Elsasser and per=Lorenz), Crossref und DataCite keine Arbeit von 2018 gefunden. Nahe Kandidaten: Lorenz, Elsasser, Altenbrunn 2020, „Multitalent Wald: Rohholz als Ökosystemleistung“, Thünen à la carte 8-1 (doi 10.3220/CA1608114292000); Elsasser u. a. 2021, „Spatial Distribution of Forest Ecosystem Service Benefits in Germany“ (doi 10.14279/depositonce-11561). Laut Projektnotiz stammt der Punkt aus der Recherche „Betrieb und Menschen“, nicht aus Wasser/Moor.
  Suche: `Lorenz Elsasser 2018 Thünen Bewertung Waldleistungen` · Kennung: `lorenz-2018-elsasser-bewertung`
- **Moog, Martin (o. J.):** Bewertung von Wald und Waldwirtschaftsbetrieben.
  Hindernis: nur gedruckt. Wofür: Methoden der Waldbewertung.
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel. DNB (per=Moog, Martin; tit=Waldwirtschaftsbetrieben) ohne passenden Treffer; vermutlich ein Kapitel in einem Lehrbuch. Kandidaten von Martin Moog: „Bewertung von Wildschäden im Wald“ (Neumann-Neudamm 2008, ISBN 978-3-7888-1189-1, DNB 990418073) und Möhring/Moog „Modernes Forstmanagement“ (Vahlen 2025, ISBN 978-3-8006-5438-3, DNB 1115354825). Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.
  Suche: `Moog "Bewertung von Wald" Waldwirtschaftsbetrieben` · Kennung: `moog-laufend-bewertung-wald`
- **Morat, Joachim; Forbrig, Andreas; Graupner, Jochen (1998):** Holzernteverfahren: Vergleichende Erhebung und Beurteilung der Holzernteverfahren in der Bundesrepublik Deutschland. Kuratorium für Waldarbeit und Forsttechnik e. V. (KWF). Groß-Umstadt: KWF. (KWF-Bericht Nr. 25).
  DNB <https://d-nb.info/955692172>
  Hindernis: nur gedruckt (KWF-Bericht, Bibliothek). Wofür: Vergleich der Holzernteverfahren (Leistung, Kosten, Pfleglichkeit).
  Nachweis: teilweise bestätigt – DNB https://d-nb.info/955692172.
  Anmerkung: Bisher als „Forbrig, A. (KWF) (2004)“ angegeben; in der DNB ist nur die Ausgabe 1998 (110 S.) mit Morat, Forbrig und Graupner nachgewiesen. Eine Fassung von 2004 wurde nicht gefunden; 2004 erschien der von Forbrig redigierte Tagungsführer zur 14. KWF-Tagung (DNB https://d-nb.info/977729990).
  Suche: `"Holzernteverfahren" vergleichende Erhebung Beurteilung Morat Forbrig Graupner KWF Bericht 25` · Kennung: `morat-1998-holzernteverfahren`
- **Möhring, Bernhard; Waldthausen, Albrecht von (2022):** Fortschreibung der Schadensbewertung der Extremwetterereignisse in der deutschen Forstwirtschaft unter Einbezug des Jahres 2021 (Arbeitstitel).
  Hindernis: Zugang ungeklärt (Das Holz-Zentralblatt vom 2.12.2022 zitiert „Möhring und Waldthausen 2022“ als Fortschreibung. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Beleg der oft genannten rund 15 Mrd. € Kalamitätsschaden bis 2021 (FC-Q10, FC-Q11); Fortschreibung von moehring-2021-schadenssumme-hz.
  Nachweis: unbestätigt.
  Anmerkung: Nur als Zitat in einem Suchtreffer (openagrar, Abruf an Zugangsprüfung gescheitert) gesehen; Titel, Zeitschrift und Vorname des Zweitautors nicht geprüft.
  Suche: `Möhring Waldthausen 2022 Schadensbewertung Extremwetter Forstwirtschaft 15 Mrd` · Kennung: `moehring-2022-schadensbewertung-fortschreibung`
- **Oberlandesgericht Stuttgart (1976):** Urteil vom 12.11.1976 – 2 U 117/76 (Verkehrssicherungspflicht an Hochsitzen gegenüber Unbefugten).
  Hindernis: nur gedruckt (In nu:legal nicht als Volltext; Urteil von 1976, vermutlich nur in Fachzeitschriften abgedruckt.). Wofür: Grundentscheidung, auf die sich das OLG Frankfurt 2026 für die fehlende Haftung gegenüber erwachsenen Unbefugten stützt.
  Nachweis: teilweise bestätigt – zitiert in OLG Frankfurt, Beschluss vom 05.02.2026 – 11 U 9/25, Rn. 8–9, https://recht.nulegal.eu/rechtsprechung/olg-frankfurt-main/2026-02-05/11-u-9-25.
  Anmerkung: Fundstelle in Zeitschriften nicht ermittelt.
  Suche: `OLG Stuttgart 2 U 117/76 Hochsitz Verkehrssicherungspflicht` · Kennung: `olg-stuttgart-1976-2-u-117-76-hochsitz`
- **Offer (2013):** Waldgrundstücksmarktbericht Hessen. *AFZ-DerWald*: 27–39.
  Hindernis: nur gedruckt (AFZ-DerWald 68, S. 27–39). Wofür: Kaufpreise und Marktanpassung von Wald.
  Nachweis: teilweise bestätigt – Literaturliste zur Waldbewertung, HessenForst.
  Anmerkung: Jahrgang 68; Vorname und Heft nicht ermittelt.
  Suche: `AFZ-DerWald 68 (2013) S. 27–39` · Kennung: `offer-2013-waldgrundstuecksmarktbericht-hessen`
- **Offer (2014):** Marktkonforme Verkehrswertermittlung von Waldgrundstücken. *Wertermittlungsforum*: 148–159.
  Hindernis: nur gedruckt (Wertermittlungsforum 32, S. 148–159). Wofür: Marktanpassung von Sachwerten bei Wald.
  Nachweis: teilweise bestätigt – Literaturliste zur Waldbewertung, HessenForst.
  Anmerkung: Jahrgang 32; Vorname und Heft nicht ermittelt.
  Suche: `Wertermittlungsforum 32 (2014) S. 148–159` · Kennung: `offer-2014-marktkonforme-verkehrswertermittlung`
- **Offer; Raschka; Staupendahl (2015):** Aktualisierung der Alterswertfaktoren – Anlass und Methodik. *AFZ-DerWald*: 15–17.
  Hindernis: nur gedruckt (AFZ-DerWald 70, S. 15–17). Wofür: Begründung der seit 2019 geltenden Alterswertfaktoren.
  Nachweis: teilweise bestätigt – Literaturliste zur Waldbewertung, HessenForst.
  Anmerkung: Jahrgang 70; Heft und Vornamen nicht ermittelt.
  Suche: `AFZ-DerWald 70 (2015) S. 15–17` · Kennung: `offer-2015-alterswertfaktoren`
- **PricewaterhouseCoopers; ö:konzept (2013):** Gutachten zum potenziellen Nationalpark im Nordschwarzwald.
  Hindernis: Zugang ungeklärt (nur die Kurzfassung ist online auffindbar; Gesamtgutachten (Langfassung) nicht gefunden. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Methodik hinter den Holz- und Arbeitsplatzzahlen (Kapitel Forst- und Holzwirtschaft) bei Nationalparkausweisung.
  Nachweis: teilweise bestätigt – Kurzfassung (April 2013) https://www.nationalpark-schwarzwald.de/fileadmin/Mediendatenbank_Nationalpark/05_Mitmachen/Beteiligung/Gebietsgliederung/Anhang3_Gutachten_pwc_kurzfassung_BF.pdf.
  Anmerkung: Auftraggeber: Land Baden-Württemberg (Ministerium für Ländlichen Raum). Die Kurzfassung liegt als eigener Steckbrief vor; gebraucht wird das Gesamtgutachten.
  Suche: `"Gutachten zum potenziellen Nationalpark im Nordschwarzwald" PricewaterhouseCoopers ö:konzept 2013 Langfassung` · Kennung: `pwc-oekonzept-2013-gutachten-nationalpark-gesamt`
- **Sagl, Wolfgang (1995):** Bewertung in Forstbetrieben: mit 52 Tabellen. Berlin; Wien: Blackwell Wissenschafts-Verlag. (Pareys Studientexte 80).
  ISBN 978-3-8263-3060-5 · DNB <https://d-nb.info/944846688>
  Hindernis: nur gedruckt (vergriffen, antiquarisch/Bibliothek). Wofür: Methoden der Bewertung im Forstbetrieb.
  Nachweis: verifiziert – DNB https://d-nb.info/944846688.
  Suche: `"Bewertung in Forstbetrieben" Sagl 1995 Pareys Studientexte 80` · Kennung: `sagl-1995-bewertung-forstbetriebe`
- **Schmid, M. (2015):** Wirtschaftlichkeit des Stadtwald Lübeck.
  Hindernis: Zugang ungeklärt (Gutachten im Auftrag von Greenpeace e. V.; die zitierte Greenpeace-Webadresse leitet nur noch auf die Startseite um, im Webarchiv kein Abzug gefunden. Anfrage bei Greenpeace. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Gegenposition zur Kritik des Landesrechnungshofs Schleswig-Holstein am Lübecker Stadtwald: unterschiedliche Bilanzierung von Gemeinwohlleistungen im Vergleich zu den Kreisforsten Herzogtum Lauenburg.
  Nachweis: teilweise bestätigt – Literaturverzeichnis der Stellungnahme Öko-Institut/Naturwald Akademie vom 25.6.2018 https://www.oeko.de/fileadmin/oekodoc/Waldvision-Reaktion-Stellungnahme-WBW.pdf.
  Anmerkung: Im Text der Stellungnahme als „Schmidt (2015)“ und „Schmid 2015“ zitiert, im Literaturverzeichnis „Schmid M (2015)“; Vorname nicht ermittelt. Ursprüngliche Webadresse: greenpeace.de/sites/www.greenpeace.de/files/publications/greenpeace_gutachten_pruefbericht_stadtwald_luebeck.pdf (nicht mehr erreichbar).
  Suche: `"Wirtschaftlichkeit des Stadtwald Lübeck" Schmid 2015 Gutachten Greenpeace` · Kennung: `schmid-2015-wirtschaftlichkeit-stadtwald-luebeck`
- **Schmitt, Julia; Hartebrodt, Christoph (2019):** Visualisierung von Walddienstleistungen (ViWalDi). Forstliche Versuchs- und Forschungsanstalt Baden-Württemberg (FVA). (Berichte Freiburger Forstliche Forschung). S. 53 S.
  Hindernis: Zugang ungeklärt (Keine frei erreichbare PDF-Fassung gefunden; nur die Kurzfassung auf waldwissen.net (Steckbrief schmitt-hartebrodt-2020-waldwissen-mehraufwand) gelesen. Möglicherweise über die FVA-Publikationsseite erhältlich. Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.). Wofür: Zeitaufwand der Revierleitung je Hektar für Hiebsplanung, Auszeichnen und Holzaufnahme sowie Mehrkosten durch Verkehrssicherung, Erholung und Naturschutz; die Kurzfassung nennt Euro-Werte nur in nicht lesbaren Abbildungen. Gebraucht für den Arbeitszeitbedarf im Jahreskalender.
  Nachweis: teilweise bestätigt – Quellenangabe der Kurzfassung auf waldwissen.net (Heft 103, 53 S., 2019) https://www.waldwissen.net/de/waldwirtschaft/holz-und-markt/mehrkosten-bei-der-holzernte; Eintrag in DNB/OpenAlex nicht gefunden.
  Anmerkung: Titelfassung aus der Quellenangabe der Kurzfassung; genaue Schreibweise des Reihentitels nicht an einem Katalog geprüft.
  Suche: `"Visualisierung von Walddienstleistungen" Schmitt Hartebrodt 2019 "Berichte Freiburger Forstliche Forschung" 103` · Kennung: `schmitt-2019-viwaldi-walddienstleistungen`
- **Schnabl, Anton Sebastian; Hein, Sebastian (2022):** Rechtliche Bewertung von Kunststoffen als Betriebsmittel in der Waldwirtschaft – Vorschläge für die Praxis. *Naturschutz und Landschaftsplanung* 54(11): 32–37.
  DOI [10.1399/nul.2022.11.03](<https://doi.org/10.1399/nul.2022.11.03>)
  Hindernis: Bezahlschranke. Wofür: Rechtslage für Kunststoff im Wald (Hüllen, Netze, Spiralen, Bindedraht) und Praxisvorschläge.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1399/nul.2022.11.03.
  Suche: `Schnabl Hein 2022 "Rechtliche Bewertung von Kunststoffen als Betriebsmittel in der Waldwirtschaft"` · Kennung: `schnabl-2022-kunststoffe-waldwirtschaft`
- **Schwartz, Ekkehard (1992):** Bodenreform und Waldeigentum. *Der Wald* 42: 123–125.
  Hindernis: nur gedruckt. Wofür: Wald in der Bodenreform, möglichst nach Ländern.
  Nachweis: teilweise bestätigt – Literaturangabe bei Schurr 2006 (Dissertation Freiburg), Kapitel DDR; am Werk selbst nicht geprüft.
  Suche: `Der Wald 1992, S. 123` · Kennung: `schwartz-1992-bodenreform-waldeigentum`
- **Sozialversicherung für Landwirtschaft, Forsten und Gartenbau (SVLFG) (o. J.):** Gutachterliche Stellungnahme zum Beitragsmaßstab der landwirtschaftlichen Unfallversicherung.
  Hindernis: Zugang ungeklärt (Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Begründung des Beitragsmaßstabs der LBG für Forstbetriebe.
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel. Websuche (svlfg.de, Lobbyregister, Landwirtschaftsministerien) fand nur Vorträge zum Beitragsmaßstab (z. B. SVLFG-Vortrag Forsten 09.09.2023, https://mleuv.brandenburg.de/sixcms/media.php/9/Vortrag-09-09-2023-SVLFG-Forsten.pdf), aber kein Gutachten. Verfasser und Jahr unbekannt.
  Suche: `SVLFG gutachterliche Stellungnahme Beitragsmaßstab landwirtschaftliche Berufsgenossenschaft Forsten` · Kennung: `svlfg-laufend-stellungnahme-beitragsmassstab`
- **ThüringenForst – Anstalt öffentlichen Rechts (o. J.):** Entgeltordnung für Betreuungsleistungen im Privat- und Körperschaftswald.
  Hindernis: Zugang ungeklärt (Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Entgelte der Landesforstanstalt für Betreuung von Privat- und Körperschaftswald.
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel. Websuche nach Entgeltordnung/Entgeltverzeichnis von ThüringenForst ohne Treffer (nur NRW, Sachsen, BW). Ggf. beim Forstamt oder in der Zentrale Erfurt erfragen.
  Suche: `ThüringenForst Entgelte Betreuung Privatwald Körperschaftswald Entgeltordnung` · Kennung: `thueringenforst-laufend-entgelte-betreuung`
- **Thüringer Finanzministerium (o. J.):** Bestimmung der Thüringer Stelle für die amtliche Anerkennung von Betriebsgutachten nach § 68 Abs. 3 EStDV.
  Hindernis: Zugang ungeklärt (Weder Fundstelle noch Titel bekannt; Auskunft beim Finanzministerium oder bei den Forstsachverständigen im Finanzamt Erfurt. Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.). Wofür: Wer in Thüringen Betriebsgutachten und Betriebswerke steuerlich anerkennt.
  Nachweis: unbestätigt – § 68 Abs. 3 EStDV: Das Land bestimmt die Stelle.
  Anmerkung: Arbeitstitel; ob es einen veröffentlichten Erlass gibt, ist offen.
  Suche: `Thüringen Anerkennung Betriebsgutachten Betriebswerk § 68 Abs. 3 EStDV Forstsachverständige Finanzamt Erfurt` · Kennung: `thueringen-estdv-68-anerkennungsstelle`
- **Verlag C. H. Beck (Hrsg.) (2015):** Erbs/Kohlhaas, Strafrechtliche Nebengesetze, Kommentierung zu § 22 BJagdG (Metzger).
  Hindernis: Bezahlschranke (Loseblattwerk und Datenbank, kostenpflichtig). Wofür: Dauer des Elterntierschutzes beim Rehwild im September und Oktober.
  Nachweis: teilweise bestätigt – Zitiert in OLG Hamm, Beschluss vom 9.6.2015, 5 RVs 64/15 (201. Ergänzungslieferung, Januar 2015).
  Anmerkung: Neuere Lieferung bevorzugen.
  Suche: `Erbs Kohlhaas BJagdG § 22 Metzger` · Kennung: `erbs-kohlhaas-bjagdg-22-metzger`
- **Verwaltungsgericht Gera (2026):** VG Gera, Beschluss (Eilverfahren) Az. 1 E 488/26 – Aufhebung des Nachtjagdverbots für Muffelwild im Saale-Orla-Kreis.
  Hindernis: nicht veröffentlicht (nicht in frei zugänglichen Datenbanken gefunden; Abschrift beim Gericht anfordern). Wofür: Rechtslage zur Nachtjagd auf Muffelwild in Thüringen.
  Nachweis: teilweise bestätigt – LJV Thüringen https://ljv-thueringen.de/zank-ums-muffelwild/ (Meldung vom 24.03.2026).
  Anmerkung: Aktenzeichen nach Darstellung des Landesjagdverbands; Datum vor dem 24.03.2026, genaues Datum nicht ermittelt. Gegenstand: vorläufige Aussetzung der Aufhebung des Nachtjagdverbots (Allgemeinverfügung des Saale-Orla-Kreises vom November 2025). Auf dejure.org (VG Gera) nicht gelistet.
  Suche: `VG Gera 1 E 488/26 Nachtjagd Muffelwild Saale-Orla-Kreis Beschluss 2026` · Kennung: `vg-gera-2026-1-e-488-26`
- **Vogl, Robert; Mandl, Heinz; Meixner, Marina; Klatt, Stefanie (2015):** Innovative Waldprojekte: Bildung für nachhaltige Entwicklung in der Grundschule. München: oekom.
  ISBN 978-3-86581-717-4 · DNB <https://d-nb.info/1065401965>
  Hindernis: Bezahlschranke (Bildungsmappe im Buchhandel; E-Book-Fassung ISBN 978-3-86581-925-3 ebenfalls kostenpflichtig). Wofür: Einzelergebnisse und Signifikanzen der BNE-Begleitstudie (389 Schüler) für die Wirkung von Waldpädagogik im Spiel.
  Nachweis: verifiziert – DNB https://d-nb.info/1065401965.
  Anmerkung: Kurzfassungen gelesen: vogl-2015-innovative-waldprojekte-lwf, vogl-2023-waldpaedagogik-25-jahre-lwf.
  Suche: `"Innovative Waldprojekte" Vogl Mandl Meixner Klatt oekom 2015` · Kennung: `vogl-2015-innovative-waldprojekte-buch`
- **Wagner (2010):** Bestimmungsgründe von Waldgrundstückspreisen in Hessen. Sauerländer.
  ISBN 978-3-7939-7037-8
  Hindernis: nur gedruckt (Sauerländer, XVI+137 S.). Wofür: Gemessene Einflüsse auf Kaufpreise, möglicher Marktabschlag gegen Sachwert.
  Nachweis: teilweise bestätigt – Literaturliste zur Waldbewertung, HessenForst.
  Anmerkung: Schriften zur Forst- und Umweltökonomie 37; Vorname nicht ermittelt.
  Suche: `ISBN 978-3-7939-7037-8, Schriften zur Forst- und Umweltökonomie 37` · Kennung: `wagner-2010-waldgrundstueckspreise-hessen`
- **Weyhrauch, Willy (2026):** Holzdiebstahl im Wald in Sachsen-Anhalt (Bericht in der Ostdeutschen Allgemeinen, 27.10.2026).
  Fundort <https://www.berliner-zeitung.de/article/sachsen-anhalt-holzdiebstahl-harz-wald-10534931>
  Hindernis: Bezahlschranke (Es fehlt: der Artikel hinter der Bezahlschranke (Steckbrief oaz-2026-holzdiebstahl-sachsen-anhalt beruht nur auf dem frei sichtbaren Anfang).). Wofür: Vollständige Angaben des Wirtschaftsministeriums und der Polizei Sachsen-Anhalt (Fallzahlen, Schaden 2022/2023, betroffene Region, Gegenmaßnahmen); bisher nur der frei lesbare Anfang ausgewertet.
  Nachweis: teilweise bestätigt – Artikelseite selbst geöffnet (Vorspann frei): https://www.berliner-zeitung.de/article/sachsen-anhalt-holzdiebstahl-harz-wald-10534931.
  Anmerkung: Titel sinngemäß; genaue Überschrift hinter der Bezahlschranke nicht geprüft.
  Suche: `Ostdeutsche Allgemeine Holzdiebstahl Sachsen-Anhalt Harz Wirtschaftsministerium Festmeter Oktober 2026` · Kennung: `weyhrauch-2026-holzdiebstahl-sachsen-anhalt`
- **Wippel, Bernd (2015):** Praxisnahe Anhaltswerte für die mechanisierte Holzernte.
  Hindernis: Zugang ungeklärt (Abschlussbericht, im Netz nicht gefunden. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Leistungs- und Kostenwerte aus 48 Holzerntemaßnahmen in Baden-Württemberg (vollmechanisiert, mit Zufällen, mit Vorrücken) mit KWF-Kostensätzen (Harvester 188,04, Forwarder 119,16 €/MAS); bisher nur über kwf-lwf-unique-2022-bestharvest (S. 9, 12) belegt.
  Nachweis: teilweise bestätigt – Literaturverzeichnis des BestHarvest-Schlussberichts (KWF 2022) https://kwf2020.kwf-online.de/wp-content/uploads/2022/04/Abschlussbericht-BestHarvest-2022-02-28.pdf.
  Anmerkung: Dort zitiert als „Wippel, Bernd, et al. Praxisnahe Anhaltswerte für die mechanisierte Holzernte. 2015. Abschlussbericht.“ Mitautoren und Herausgeber unbekannt.
  Suche: `"Praxisnahe Anhaltswerte für die mechanisierte Holzernte" Wippel 2015` · Kennung: `wippel-2015-anhaltswerte-mechanisierte-holzernte`
- **Wirth, Julia (2007):** Pferde in der modernen Forstwirtschaft.
  Hindernis: nicht veröffentlicht (Diplomarbeit, ggf. Hochschulbibliothek Rottenburg). Wofür: Schadprozente beim Vorliefern mit Pferd und Seilschlepper.
  Nachweis: teilweise bestätigt – waldwissen.net https://www.waldwissen.net/de/technik-und-planung/forsttechnik-und-holzernte/waldarbeit/vergleich-von-vorliefermethoden.
  Anmerkung: Titel ist Arbeitstitel aus der bisherigen Liste; Existenz der Diplomarbeit an der HFR (Zeitstudie Feb.–März 2007) belegt. Veröffentlichte Fassung: wirth-2008-vorliefern-pferd-seilschlepper.
  Suche: `Wirth Diplomarbeit 2007 Hochschule für Forstwirtschaft Rottenburg Pferd Seilschlepper Vorliefern` · Kennung: `wirth-2007-pferde-diplomarbeit`
- **Wirth, Julia; Wolff, Dirk (2008):** Vergleich von Pferde- und Seilschleppereinsatz beim Vorliefern von Vollbäumen. *AFZ-DerWald* 63(18): 968–971.
  Hindernis: Bezahlschranke (AFZ-DerWald, Bibliothek; Kurzfassung frei auf waldwissen.net). Wofür: Schadprozente beim Vorliefern mit Pferd (5,6 %) und Seilschlepper (11,5 %).
  Nachweis: teilweise bestätigt – waldwissen.net (Originalartikel-Angabe) https://www.waldwissen.net/de/technik-und-planung/forsttechnik-und-holzernte/waldarbeit/vergleich-von-vorliefermethoden.
  Anmerkung: Veröffentlichte Fassung der Diplomarbeit; neu ergänzt, weil die Diplomarbeit selbst nicht veröffentlicht ist.
  Suche: `"Vergleich von Pferde- und Seilschleppereinsatz beim Vorliefern von Vollbäumen" Wirth Wolff AFZ 2008` · Kennung: `wirth-2008-vorliefern-pferd-seilschlepper`
- **Wood Resources International LLC (2022):** Ukrainian war fallout – disruptions in global trade of forest products.
  Hindernis: Bezahlschranke (Kostenpflichtiger Branchenbericht; frei nur als Pressekurzfassung (woodbusiness.ca, 6.9.2022)). Wofür: Aufschlüsselung der 8,5 Mio. m³ Nadelschnittholz aus Belarus, Russland und der Ukraine nach Zielländern 2021 (Faktencheck FC-AA29).
  Nachweis: teilweise bestätigt – Titel genannt in der Pressekurzfassung, Steckbrief woodbusiness-2022-ukrainekrieg-schnittholzhandel.
  Anmerkung: Autoren und Umfang nicht ermittelt.
  Suche: `"Ukrainian war fallout" Wood Resources International 2022` · Kennung: `wri-2022-ukrainian-war-fallout`
- **Wüstenberg (2023):** Rechtswidrigkeit der Fuchsbaujagd. *Nordrhein-Westfälische Verwaltungsblätter (NWVBl.)*, Heft 10/2023: 400 ff.
  Hindernis: Bezahlschranke (juristische Fachzeitschrift, nur über Datenbanken oder Bibliothek). Wofür: Juristische Begründung des Lagers, das die Baujagd für unvereinbar mit Weidgerechtigkeit und Tierschutzgesetz hält; bisher nur in einem Positionspapier zitiert.
  Nachweis: unbestätigt.
  Anmerkung: Vorname nicht bekannt; Angaben aus einer Fußnote eines Positionspapiers Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.
  Suche: `"Rechtswidrigkeit der Fuchsbaujagd" NWVBl 2023 S. 400` · Kennung: `wuestenberg-2023-rechtswidrigkeit-fuchsbaujagd`

## 11. Amtliche Dokumente, Daten und Landesrecht

- **Deutsche Bundespost POSTDIENST / Deutsche Post AG (o. J.):** Zahl der Postfilialen in Thüringen 1990–2000 (Direktions- oder Länderstatistik).
  Hindernis: nicht veröffentlicht. Wofür: Schließung der Poststellen in Thüringer Dörfern.
  Nachweis: unbestätigt.
  Anmerkung: Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.
  Suche: `Parlamentsdokumentation des Thüringer Landtags, 1. und 2. Wahlperiode; Bundesarchiv, Post` · Kennung: `post-1990er-filialnetz-thueringen`
- **Freistaat Thüringen, Umweltministerium (o. J.):** Thüringer Verwaltungskostenordnung für den Geschäftsbereich Umwelt (Gebühren für wasserrechtliche Erlaubnisse, Genehmigungen nach § 28 ThürWG und Plangenehmigungen).
  Hindernis: Zugang ungeklärt (Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Verfahrenskosten je Maßnahmentyp für die Simulation.
  Nachweis: unbestätigt.
  Anmerkung: Genaue Bezeichnung der Verordnung nicht ermittelt.
  Suche: `Thüringer Verwaltungskostenordnung Umwelt Wasserrecht Gebührenverzeichnis` · Kennung: `thueringen-verwaltungskosten-umwelt`
- **Freistaat Thüringen; Deutscher Wetterdienst (o. J.):** Verwaltungsvereinbarung über die Waldbrandgefahrenstufe (Waldbrandgefahrenindex des DWD als amtliche Stufe in Thüringen).
  Hindernis: nicht veröffentlicht (Nur aus Landtagsdrucksache 7/6142 (Antwort 11) bekannt; Titel, Datum und Fundstelle nicht ermittelt.). Wofür: Rechtsgrundlage und Geltungszeitraum (1. März bis 31. Oktober) der amtlichen Waldbrandgefahrenstufen in Thüringen; Folgen der Stufen.
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel; der genaue Titel ist nicht bekannt. Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.
  Suche: `Verwaltungsvereinbarung Waldbrandgefahrenindex Deutscher Wetterdienst Thüringen amtliche Waldbrandgefahrenstufe` · Kennung: `dwd-th-verwaltungsvereinbarung-waldbrandgefahrenstufe`
- **Landesarchiv Thüringen (o. J.):** Akten der Staatlichen Forstwirtschaftsbetriebe und Räte der Kreise in den Bezirken Erfurt, Gera und Suhl zu Pacht- und Bewirtschaftungsverträgen über Privatwald.
  Hindernis: nicht veröffentlicht. Wofür: Wann und in welchem Umfang der Staatsbetrieb den Kleinprivatwald in Thüringen übernahm.
  Nachweis: unbestätigt.
  Anmerkung: Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.
  Suche: `Archivportal Thüringen, Suchwörter Staatlicher Forstwirtschaftsbetrieb, Privatwald, Pachtvertrag` · Kennung: `stfb-bezirk-gera-privatwald-akten`
- **ThüringenForst AöR (o. J.):** FA_016 – Fachanweisung Waldbrandschutz.
  Hindernis: nicht veröffentlicht (Interne Fachanweisung der Landesforstanstalt; nur über ihre Nennung in der Förderrichtlinie Forst 2025 (E 4.4) bekannt.). Wofür: Waldbrandüberwachung, Maßnahmen je Waldbrandgefahrenstufe, Sperrungen und Waldschutzplanung in Thüringen.
  Nachweis: teilweise bestätigt – Genannt in der Richtlinie zur Förderung forstwirtschaftlicher Maßnahmen vom 29.07.2025, E 4.4, https://www.thueringenforst.de/fileadmin/user_upload/PDF/Forstfoerderung__Thueringer_Richtlinie/Richtlinie_Forstwirtschaftliche_Massnahmen.pdf.
  Anmerkung: Stand und Jahr unbekannt.
  Suche: `"Fachanweisung Waldbrandschutz" ThüringenForst FA_016` · Kennung: `thueringenforst-fa016-waldbrandschutz`
- **ThüringenForst AöR, Forstliches Forschungs- und Kompetenzzentrum Gotha (FFK) (o. J.):** Herkunftsversuch Bergahorn bei Gotha (Versuchsanlage ab 2021/22) – Versuchsbeschreibung und erste Ergebnisse (Arbeitstitel).
  Hindernis: nicht veröffentlicht (keine Veröffentlichung und kein Versuchsflächenverzeichnis frei auffindbar). Wofür: Herkünfte, Anlage und Anwuchs- bzw. Jugendwachstum europäischer Bergahorn-Herkünfte auf einer Thüringer Kalamitätsfläche (Faktencheck FC-J17); Herkunft als verdeckte Eigenschaft im Spiel.
  Nachweis: unbestätigt.
  Anmerkung: Nur durch ein Interview der FFK-Leitung (Lokalfernsehen, Januar 2026) belegt; Titel ist Arbeitstitel. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.
  Suche: `Bergahorn Herkunftsversuch Gotha ThüringenForst FFK Acer pseudoplatanus Herkünfte` · Kennung: `thueringenforst-laufend-herkunftsversuch-bergahorn-gotha`
- **ThüringenForst AöR, Forstliches Forschungs- und Kompetenzzentrum Gotha (FFK) (o. J.):** Versuche mit schmalkronigen Hochlagenfichten im Thüringer Wald – Versuchsbeschreibung und Ergebnisse (Arbeitstitel).
  Hindernis: nicht veröffentlicht (keine Veröffentlichung frei auffindbar; genetische Vorarbeit (Caré u. a. 2018) ist gelesen). Wofür: Wuchs, Schneebruch- und Überlebensraten von Hochlagen- gegenüber Tieflandherkünften der Fichte in Kammlagen (Faktencheck FC-J16).
  Nachweis: unbestätigt.
  Anmerkung: Existenz der Feldversuche nur durch ein Interview der FFK-Leitung (Januar 2026) belegt; Titel ist Arbeitstitel. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.
  Suche: `Hochlagenfichte Schlossbergfichte Thüringer Wald Versuch ThüringenForst Herkunft Fichte Kammlagen` · Kennung: `thueringenforst-laufend-hoehenfichten-versuche`
- **ThüringenForst AöR, Forstliches Forschungs- und Kompetenzzentrum Gotha, mit DWD Agrarmeteorologie Leipzig (2018):** Bodenfeuchte im Wald – Monats-Informationen 2018 bis 2020 (bes. August bis Oktober 2018, 2019, 2020).
  Hindernis: Zugang ungeklärt (Unter dem Adressmuster der späteren Hefte (…/PDF/Bodenfeuchte/Bodenfeuchte-<Monat>-<Jahr>.pdf) liefert der Server für 2018–2020 HTTP 404; Hefte ab 2022 sind abrufbar. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Direkter Stationsvergleich der Bodenfeuchte im Dürrejahr 2018 mit 2022; Kalibrierung des Dürrejahr-Verlaufs in der Simulation.
  Nachweis: teilweise bestätigt – Die Hefte von 2022 verweisen auf Vergleichswerte 2018/19 (Steckbrief ffk-gotha-2022-bodenfeuchte-september).
  Anmerkung: Eventuell bei ThüringenForst auf Anfrage erhältlich.
  Suche: `ThüringenForst Bodenfeuchte Monats-Information September 2018 FFK Gotha Chmara Böttcher` · Kennung: `ffk-gotha-bodenfeuchte-2018-2020`
- **Thüringer Landesamt für Umwelt, Bergbau und Naturschutz (o. J.):** Subrosionskataster Thüringen (Erdfälle).
  Hindernis: Zugang ungeklärt (Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Zahl, Fläche und Wasserführung der Erdfälle bzw. Erdfallseen in Thüringen.
  Nachweis: unbestätigt.
  Anmerkung: Existenz nur aus einer Sekundärquelle erschlossen.
  Suche: `Subrosionskataster Thüringen Erdfälle TLUBN` · Kennung: `tlubn-laufend-subrosionskataster`
- **Thüringer Landesamt für Umwelt, Bergbau und Naturschutz (TLUBN) (o. J.):** Kartieranleitung der Offenland-Biotopkartierung Thüringen mit Biotoptypenschlüssel und Definitionen der gesetzlich geschützten Biotope (Mindestgrößen, Erfassungsschwellen).
  Hindernis: Zugang ungeklärt (Weder auf erreichbaren Seiten noch über Suchmaschinen gefunden; Landesseiten hinter Captcha. Möglicherweise nur intern oder auf Anfrage. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Schlüssel der vierstelligen Biotoptyp-Codes (z. B. 4211, 4221, 6510) zur sauberen Zuordnung der selbst ausgewerteten OBK-Flächen zu FFH-Lebensraumtypen und Spiel-Flächenarten; Mindestgrößen geschützter Biotope (Schwelle, ab der eine Spielfläche als geschützt gilt).
  Nachweis: unbestätigt.
  Anmerkung: Existenz aus der Struktur der OBK-Daten erschlossen (Biotoptyp-Codes mit Klartext); Titel und Jahr unbekannt.
  Suche: `Kartieranleitung Offenlandbiotopkartierung Thüringen Biotoptypenschlüssel TLUG TLUBN` · Kennung: `tlubn-laufend-kartieranleitung-offenlandbiotope`
- **Thüringer Landesamt für Umwelt, Bergbau und Naturschutz (TLUBN) (2025):** Thüringer Landesbeitrag zum nationalen FFH-Bericht 2025 (Berichtszeitraum 2019–2024).
  Hindernis: nicht veröffentlicht (Belegt ist nur das zugrunde liegende, unveröffentlichte Monitoring-Gutachten; Anfrage beim Landesamt.). Wofür: Thüringer Fläche und Erhaltungszustand der Wald-LRT (z. B. 9180).
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel. Belegt ist nur das zugrunde liegende, unveröffentlichte Monitoring-Gutachten (PAN GmbH & IBIS Landschaftsplanung 2023, Endberichtsentwurf i. A. TLUBN, zitiert in BfN-Unterlagen). Ob der Landesbeitrag veröffentlicht ist, ist offen. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.
  Suche: `Thüringen Landesbeitrag FFH-Bericht 2025 TLUBN Erhaltungszustand Lebensraumtypen` · Kennung: `tlubn-2025-landesbeitrag-ffh-bericht`
- **Thüringer Landesanstalt für Umwelt und Geologie (TLUG), Jena (heute TLUBN) (2006):** Regionale Klimaprojektion für Thüringen bis 2050 (Arbeitstitel; Veröffentlichung der TLUG um 2006).
  Hindernis: Zugang ungeklärt (Titel und Fundort nicht ermittelt; weder im Netz noch über Folgeberichte gefunden. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Prüfung der in einem Podiumsgespräch zitierten Prognose wärmerer und nasserer Winter im mittleren Thüringer Wald bis 2050 (Faktencheck FC-J19) und Vergleich mit heutigen Projektionen.
  Nachweis: unbestätigt.
  Anmerkung: Existenz nur durch eine mündliche Angabe belegt; möglicherweise identisch mit WETTREG-Auswertungen für Thüringen aus 2006/2007 oder Grundlagen des Thüringer Klima- und Anpassungsprogramms 2009. Titel ist Arbeitstitel.
  Suche: `TLUG 2006 Klima Thüringen Szenarien 2050 Winterniederschlag Thüringer Wald` · Kennung: `tlug-2006-klimaszenarien-thueringen`
- **Thüringer Landesregierung (Forstministerium) (2019):** Aktionsplan Wald 2030ff.
  Hindernis: Zugang ungeklärt (Dokument bei Websuche am 21.12.2026 nicht gefunden; nur aus einer Regierungspressekonferenz 2024 und einem Landtagsprotokoll bekannt. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Klären, ob der Aktionsplan das Landeswaldprogramm von 2006 als landesweite forstpolitische Grundsatzschrift abgelöst hat, und welche waldbaulichen Ziele und Fördermittel (rund 500 Mio. € über zehn Jahre laut Ministerin) er festlegt.
  Nachweis: teilweise bestätigt – Regierungsmedienkonferenz vom 16.08.2024 (Steckbrief tsk-2024-regierungsmedienkonferenz-aktionsplan-wald, https://regierungsmedienkonferenz-des-freistaats-thueringen.podigee.io/feed/mp3); Erwähnung im Plenarprotokoll-Auszug https://forum.thueringer-landtag.de/fileadmin/odf/downloads/Auszug%20Plenarprotokoll_9.pdf.
  Anmerkung: Kein Landeswaldprogramm im Sinne von § 7 ThürWaldG belegt; eventuell identisch mit oder Nachfolger des „10-Punkte-Aktionsplans für einen gesunden und resilienten Wald“ vom August 2019.
  Suche: `"Aktionsplan Wald 2030ff" Thüringen` · Kennung: `tmil-2019-aktionsplan-wald-2030ff`
- **Thüringer Ministerium für Infrastruktur und Landwirtschaft (2020):** Thüringer Landesprogramm zur Bewältigung der Folgen von Extremwetterereignissen im Wald (Fassung vom 28.10.2020). Thüringer Staatsanzeiger(47/2020). S. 1468.
  Hindernis: nur gedruckt (Online nicht gefunden; Internet Archive am 21.12.2026 offline; Staatsanzeiger 2020 nicht frei). Wofür: Prüfen, ob das Landesprogramm 2020–2024 neben der Forstförderrichtlinie eigene Festbeträge je Festmeter für Schadholz vorsah (Faktencheck FC-AA39).
  Nachweis: teilweise bestätigt – Ersetzungsvermerk im Landesprogramm 2024, Nr. 11 (https://umwelt.thueringen.de/fileadmin/Forst_und_Jagd_Fischerei/Forstwirtschaft/Waldbesitzer/Thueringer_Landesprogramm_Wald_bf.pdf).
  Anmerkung: Geändert 23.11.2022. Die Seite 1468 ist nur über den Ersetzungsvermerk belegt.
  Suche: `"Landesprogramm" Extremwetterereignisse Wald Thüringer Staatsanzeiger 47/2020 1468` · Kennung: `tmil-2020-landesprogramm-extremwetter`
- **Thüringer Ministerium für Landwirtschaft und Forsten (Hrsg.) (1991):** Vorläufige Jägerprüfungsordnung vom 1. Juni 1991.
  Hindernis: nur gedruckt (Kein Volltext im Netz gefunden). Wofür: Bedingungen der Jägerprüfung 1991/92 (Lehrgang, Fächer, Zulassung).
  Nachweis: teilweise bestätigt – Müller und Klein 2014, S. 87, https://www.zobodat.at/pdf/Beitr-Jagd-Wildforschung_39_0081-0099.pdf.
  Anmerkung: Veröffentlichungsort nicht ermittelt.
  Suche: `"Vorläufige Jägerprüfungsordnung" Thüringen 1991` · Kennung: `thueringen-1991-vorlaeufige-jaegerpruefungsordnung`
- **Thüringer Ministerium für Landwirtschaft, Naturschutz und Umwelt (1995):** Waldzustandsbericht 1995 des Freistaates Thüringen. Erfurt: Thüringer Ministerium für Landwirtschaft, Naturschutz und Umwelt, Ref. Öffentlichkeitsarbeit.
  Hindernis: nur gedruckt (Broschüre, nicht online gefunden (auch nicht in der Parlamentsdokumentation des Landtags)). Wofür: Amtliche Thüringer Angaben zu Nonne, Fichtengespinstblattwespe und Luftbehandlungen 1995 (Flächen, Forstämter, Ausgang).
  Nachweis: teilweise bestätigt – Reihe in der DNB (Waldzustandsbericht ... des Freistaates Thüringen, Erfurt: TMLNU, 1994–2000, ZDB 1235269-X) https://d-nb.info/017610109; Ausgabe 1995 zitiert in Landtagsdrucksache 2/687, S. 3, https://parldok.thueringer-landtag.de/ParlDok/dokument/12822/2_0687_einsatz_des_pflanzenschutzmittels_dimilin_kleine_anfrage_176.pdf.
  Anmerkung: Genauer Titel der Einzelausgabe nicht geprüft.
  Suche: `"Waldzustandsbericht" 1995 "Freistaat Thüringen" Ministerium für Landwirtschaft Naturschutz und Umwelt Erfurt` · Kennung: `tmlnu-1995-waldzustandsbericht-thueringen`
- **Thüringer Ministerium für Landwirtschaft, Naturschutz und Umwelt (1996):** Waldzustandsbericht 1996 des Freistaates Thüringen. Erfurt: Thüringer Ministerium für Landwirtschaft, Naturschutz und Umwelt, Ref. Öffentlichkeitsarbeit.
  Hindernis: nur gedruckt (Broschüre, nicht online gefunden; im Landtag nur als Ausschussvorlage 2/804 ohne Volltext verzeichnet). Wofür: Amtliche Thüringer Behandlungsfläche Nonne 1996 und Ausgang der Gradation (bisher nur sekundär 171 ha).
  Nachweis: teilweise bestätigt – Reihe in der DNB https://d-nb.info/017610109; Ausgabe als Broschüre „Waldzustandsbericht 1996 des Freistaates Thüringen“ in der Parlamentsdokumentation des Thüringer Landtags (Ausschussvorlage 2/804 vom 08.10.1996) verzeichnet, https://parldok.thueringer-landtag.de/ParlDok/.
  Anmerkung: Titel nach dem Vorlagentitel der Parlamentsdokumentation.
  Suche: `"Waldzustandsbericht 1996 des Freistaates Thüringen" Erfurt TMLNU` · Kennung: `tmlnu-1996-waldzustandsbericht-thueringen`
- **Thüringer Ministerium für Landwirtschaft, Naturschutz und Umwelt; Thüringer Landesanstalt für Umwelt (1997):** Binnensalzstellen in Thüringen: Situation, Gefährdung und Schutz. Jena: Thüringer Landesanstalt für Umwelt, Abt. Naturschutz und Landschaftspflege. (Naturschutzreport, H. 12). S. 193 S.
  DNB <https://d-nb.info/951463497>
  Hindernis: nur gedruckt (Keine Online-Fassung gefunden; Bibliothek oder Fernleihe.). Wofür: Zahl, Fläche und Zustand der Thüringer Binnensalzstellen (LRT 1340*), für die Thüringen bundesweit besondere Verantwortung trägt (Eintrag offene-moore-und-suempfe, Abschnitt Binnensalzstellen).
  Nachweis: verifiziert – DNB-Titelsatz IDN 951463497 über die SRU-Schnittstelle der DNB (abgerufen 21.12.2026).
  Anmerkung: Bearbeiter laut Katalog nicht genannt; Stand 1997, daher nur als Ausgangslage.
  Suche: `"Binnensalzstellen in Thüringen" Naturschutzreport 12 1997 Jena` · Kennung: `tlu-1997-binnensalzstellen-thueringen`
- **Thüringer Ministerium für Umwelt, Energie, Naturschutz und Forsten (TMUENF) (2026):** Hinweise zur Umsetzung der Forstförderung im Jahr 2026.
  Hindernis: nicht veröffentlicht (Schreiben vom 05.02.2026, auf der Förderseite von ThüringenForst erwähnt; ein frei lesbarer Volltext wurde nicht gefunden.). Wofür: Wortlaut der Aufhebung der Antragsstichtage für die Maßnahmen A, D und E der Förderrichtlinie Forst 2025 und etwaige weitere Fristen 2026 (Jahreskalender Förderung).
  Nachweis: teilweise bestätigt – Erwähnt auf https://www.thueringenforst.de/angebote-produkte/forstamtsservice/forstfoerderung (gelesen 21.12.2026).
  Anmerkung: Titel und Datum nur aus der Erwähnung auf der Behördenseite.
  Suche: `"Hinweise zur Umsetzung der Forstförderung im Jahr 2026" TMUENF` · Kennung: `tmuenf-2026-hinweise-forstfoerderung-2026`
- **Thüringer Umweltministerium bzw. TLUBN (o. J.):** Verwaltungsvorschrift, Erlass oder Leitfaden zur Abgrenzung von Gräben „von wasserwirtschaftlich untergeordneter Bedeutung“ (§ 1 Abs. 2 ThürWG).
  Hindernis: Zugang ungeklärt (Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.). Wofür: Entscheidet, ob ein Grabenverschluss im Wald ohne wasserrechtliches Verfahren möglich ist.
  Nachweis: unbestätigt.
  Anmerkung: Existenz nicht belegt; ggf. Anfrage bei einer unteren Wasserbehörde.
  Suche: `Thüringen "untergeordneter Bedeutung" Gräben Wassergesetz Erlass Leitfaden` · Kennung: `thueringen-vv-gewaesser-untergeordneter-bedeutung`
- **Westhus, Werner; van Hengel, Ute (1995):** Biotope in Thüringen. Situation, Gefährdung und Schutz. Thüringer Landesanstalt für Umwelt. Jena. (Naturschutzreport 9). S. 5–255.
  Hindernis: nur gedruckt (Heft der Landesanstalt; Websuche am 25.12.2026 ohne PDF, Landesseiten hinter Captcha.). Wofür: Thüringer Flächenbilanzen und Gefährdung der Trocken- und Magerrasen, Heiden und Borstgrasrasen um 1995; Ausgangswerte für Flächenverluste seit der Hutungsaufgabe.
  Nachweis: teilweise bestätigt – Literaturverzeichnis von Roscher & Heinrich 2001, Tuexenia 21, https://www.tuexenia.de/publications/tuexenia/Tuexenia_2001_NS_021_0113-0131.pdf.
  Anmerkung: Vorname der Zweitautorin nicht geprüft.
  Suche: `Westhus van Hengel 1995 "Biotope in Thüringen" Naturschutzreport 9` · Kennung: `westhus-1995-biotope-thueringen`
- **Zweckverband Tierkörperbeseitigung Thüringen (2026):** Gebühren- bzw. Entgeltregelung für die Beseitigung von Tierkörpern in Thüringen, Bemessungszeitraum ab 2026.
  Hindernis: Zugang ungeklärt (Aktuelle Thüringer Gebühren je Tier online nicht gefunden; Landesrecht-Portal gesperrt. Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.). Wofür: Kosten je totem Weidetier für Halter ab 2026 und Fortgeltung des Landesdrittels nach 31.12.2026.
  Nachweis: unbestätigt – Erwähnung dreijähriger Kalkulationszeiträume in tlt-2024-drs-7-9421-tierkoerperbeseitigung (Begründung).
  Suche: `Zweckverband Tierkörperbeseitigung Thüringen Gebührensatzung 2026 Rind Schaf Pferd; ThürTierNebAG § 4 Abs. 2` · Kennung: `zvtkb-th-2026-entgelte-tierkoerperbeseitigung`

## 12. Frei, aber nicht automatisch abrufbar

Diese Werke und Dokumente sind öffentlich, liegen aber hinter einer Zugangsprüfung oder waren nicht erreichbar. Ein Abruf im Browser sollte genügen.

### Waldbau, Dauerwald und Plenterwald

- **Albrecht, Ludwig; Müller, Jörg (2008):** Ökologische Leistungen aktiver Mittelwälder. Bayerische Landesanstalt für Wald und Forstwirtschaft (LWF). *LWF aktuell* 62: 36–38.
  freie Fassung <https://lfl.bayern.de/mam/cms04/biodiversitaet/dateien/a62_oekologische_leistungen_aktiver_mittelwaelder.pdf>
  Hindernis: frei, von Hand abrufbar (frei auf bayerischer Behördenseite; bisheriger Link fehlerhaft). Wofür: Lichtwaldarten im Mittelwald.
  Nachweis: teilweise bestätigt – PDF auf lfl.bayern.de (über Websuche ermittelt) https://lfl.bayern.de/mam/cms04/biodiversitaet/dateien/a62_oekologische_leistungen_aktiver_mittelwaelder.pdf.
  Anmerkung: Bisheriger Titel „Mittelwald – mehr als Brennholz“ nicht gefunden; der Beitrag derselben Autoren in LWF aktuell 62/2008 heißt laut LWF-Datei „Ökologische Leistungen aktiver Mittelwälder“. Seiten laut Websuche, nicht selbst geprüft.
  Suche: `"Ökologische Leistungen aktiver Mittelwälder" Albrecht Müller LWF aktuell 62` · Kennung: `albrecht-2008-oekologische-leistungen-mittelwaelder`
- **Bessaad, Abdelwahab; Terreaux, Jean-Philippe; Korboulewsky, Nathalie (2021):** Assessing the land expectation value of even-aged vs coppice-with-standards stand management and long-term effects of whole-tree harvesting on forest productivity and profitability. *Annals of Forest Science* 78(3): 57.
  DOI [10.1007/s13595-021-01071-2](<https://doi.org/10.1007/s13595-021-01071-2>) · Fundort <https://doi.org/10.1007/s13595-021-01071-2> · freie Fassung <https://hal.inrae.fr/hal-03347409v1/document>
  Hindernis: frei, von Hand abrufbar (Frei bei HAL; laut OpenAlex eingereichte Fassung (Preprint).). Wofür: begutachtete Wirtschaftlichkeit des Mittelwalds statt Vortragsfolien von 2006.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s13595-021-01071-2.
  Suche: `Bessaad 2021 coppice-with-standards land expectation value` · Kennung: `bessaad-2021-mittelwald-bodenertragswert`
- **Duda, Henriette Abigail Aline (2006):** Vergleich forstlicher Managementstrategien: Umsetzung verschiedener Waldbaukonzepte in einem Waldwachstumssimulator. Dissertation, Georg-August-Universität Göttingen. Norderstedt: Books on Demand.
  ISBN 978-3-8334-6618-2 · URN urn:nbn:de:gbv:7-webdoc-1300-5 · DNB <https://d-nb.info/994664176> · Fundort <https://d-nb.info/994664176> · freie Fassung <http://webdoc.sub.gwdg.de/diss/2006/duda/>
  Hindernis: frei, von Hand abrufbar (frei als Online-Dissertation der SUB Göttingen). Wofür: Simulationsvergleich der Wirtschaftlichkeit von Waldbaukonzepten (ERTRAG, LÖWE, PROZESS), im TAB-Bericht zitiert.
  Nachweis: verifiziert – DNB https://d-nb.info/994664176.
  Anmerkung: Aus Bündel aufgelöst; Identität über das Literaturverzeichnis des TAB-Arbeitsberichts 212 bestätigt. Weitere freie Kopie bei der NW-FVA (nw-fva.de, duda_2006_vergleich_forstlicher.pdf).
  Suche: `"Vergleich forstlicher Managementstrategien" Duda 2006` · Kennung: `duda-2006-managementstrategien`
- **Knoke, Thomas (2009):** Zur finanziellen Attraktivität von Dauerwaldwirtschaft und Überführung: eine Literaturanalyse. *Schweizerische Zeitschrift für Forstwesen* 160(6): 152–161.
  DOI [10.3188/szf.2009.0152](<https://doi.org/10.3188/szf.2009.0152>) · ISSN 0036-7818 · Fundort <https://doi.org/10.3188/szf.2009.0152>
  Hindernis: frei, von Hand abrufbar (frei im Archiv der Zeitschrift bzw. e-periodica, Zugangsprüfung). Wofür: Ökonomischer Vergleich Dauerwald und Altersklassenwald.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.3188/szf.2009.0152.
  Anmerkung: Titel vervollständigt (Untertitel „eine Literaturanalyse“). Englischer Paralleltitel: On the financial attractiveness of continuous cover forest management and transformation: a review. Steckbrief knoke-2010-dauerwald-oekonomie betrifft ein anderes Werk (Waldforschung aktuell 33/2010).
  Suche: `"Zur finanziellen Attraktivität von Dauerwaldwirtschaft und Überführung" Knoke 2009` · Kennung: `knoke-2009-finanzielle-attraktivitaet-dauerwald`
- **Leiter, Mathias; Pucher, Christoph; Kessler, Michael; Hönigsberger, Ferdinand; Lexer, Manfred J.; Vacik, Harald; Hasenauer, Hubert (2025):** Identifying suitable areas for plenter forest management. *Forest Ecosystems* 12: 100267.
  DOI [10.1016/j.fecs.2024.100267](<https://doi.org/10.1016/j.fecs.2024.100267>) · ISSN 2197-5620 · freie Fassung <https://www.sciencedirect.com/science/article/pii/S2197562024001039>
  Hindernis: frei, von Hand abrufbar (Gold-Open-Access (CC BY-NC-ND 4.0), aber ScienceDirect liefert automatisierten Abrufen HTTP 403; von Hand im Browser herunterladen). Wofür: Methode und Kriterien (Tanneneignung, zweite Schattbaumart, Hangneigung ≤ 30 %, Rückedistanz ≤ 100 m) für das Plenterwaldpotenzial der Steiermark (28,1 % bzw. 305.349 ha heute; 286.098 ha unter RCP 4.5, 208.421 ha unter RCP 8.5 für 2071–2100); Prüfung der Video-Behauptung zum Plenterwaldpotenzial in Österreich auf Grundlage der dynamischen Waldtypisierung.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.fecs.2024.100267 und OpenAlex https://api.openalex.org/works/doi:10.1016/j.fecs.2024.100267 (Abstract, Lizenz cc-by-nc-nd, oa_status gold).
  Anmerkung: Abstract und zwei Verbandsartikel der Autoren gelesen (Steckbrief leiter-2025-waldverband-plenterwald-steiermark); Volltext nicht.
  Suche: `"Identifying suitable areas for plenter forest management" Leiter 2025 Forest Ecosystems` · Kennung: `leiter-2025-plenter-forest-suitable-areas`
- **Mayer, A. C.; Stöckli, V.; Konold, W.; Kreuzer, M. (2006):** Influence of Cattle Stocking Rate on Browsing of Norway Spruce in Subalpine Wood Pastures. *Agroforestry Systems* 66(2): 143–149.
  DOI [10.1007/s10457-005-5460-z](<https://doi.org/10.1007/s10457-005-5460-z>) · ISSN 0167-4366 · Fundort <https://doi.org/10.1007/s10457-005-5460-z> · freie Fassung <https://doc.rero.ch/record/322091>
  Hindernis: frei, von Hand abrufbar (Freie Fassung im Repositorium RERO DOC verzeichnet, Server am Abruftag wiederholt nicht erreichbar (HTTP 503)). Wofür: Besatzstärke (GV/ha) und Verbissanteil an Fichte auf mehreren bestehenden Weidewäldern; Ergänzung zum Besatzversuch von Mayer et al. 2005.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10457-005-5460-z.
  Suche: `"Influence of cattle stocking rate on browsing of Norway spruce in subalpine wood pastures" Mayer 2006` · Kennung: `mayer-2006-besatz-fichtenverbiss-weidewald`
- **Paluch, Jarosław G. (2011):** Ground seed density patterns under conditions of strongly overlapping seed shadows in Abies alba Mill. stands. *European Journal of Forest Research* 130(6): 1009–1022.
  DOI [10.1007/s10342-011-0486-4](<https://doi.org/10.1007/s10342-011-0486-4>) · freie Fassung <https://doi.org/10.1007/s10342-011-0486-4>
  Hindernis: frei, von Hand abrufbar (Laut OpenAlex Open Access (CC BY-NC); Springer schließt automatischen Abruf aus.). Wofür: Gemessener Samenfall der Weißtanne je m² und Streuweite.
  Nachweis: verifiziert – https://api.crossref.org/works/10.1007/s10342-011-0486-4.
  Suche: `"Ground seed density patterns under conditions of strongly overlapping seed shadows in Abies alba Mill. stands"` · Kennung: `paluch-2011-seed-density-abies`
- **Pommerening, Arne; Widman, Ulrika; Szmyt, Janusz (2025):** The origin and beginnings of modern Continuous Cover Forestry in Europe. *Forest Ecosystems* 14: 100348.
  DOI [10.1016/j.fecs.2025.100348](<https://doi.org/10.1016/j.fecs.2025.100348>) · ISSN 2197-5620 · Fundort <https://doi.org/10.1016/j.fecs.2025.100348> · freie Fassung <https://doi.org/10.1016/j.fecs.2025.100348>
  Hindernis: frei, von Hand abrufbar (Open-Access-Zeitschrift, automatischer Abruf bisher abgewiesen). Wofür: Aktuelle Forschung zu Dauerwaldstrukturen und Herkunft des Dauerwaldgedankens.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.fecs.2025.100348.
  Anmerkung: Titel bisher unsicher; einziger Crossref-Treffer mit genau diesen drei Autoren in Forest Ecosystems 2025. Inhaltlich eher Geschichte des Dauerwalds als Strukturforschung.
  Suche: `"The origin and beginnings of modern Continuous Cover Forestry in Europe" Pommerening 2025` · Kennung: `pommerening-2025-continuous-cover-forestry`
- **Schall, Peter; Gossner, Martin M.; Heinrichs, Steffi; Fischer, Markus; Boch, Steffen; Prati, Daniel; Jung, Kirsten; Baumgartner, Vanessa; Blaser, Stefan; Böhm, Stefan; Buscot, François; Daniel, Rolf; Goldmann, Kezia; Kaiser, Kristin; Kahl, Tiemo; Lange, Markus; Müller, Jörg; Overmann, Jörg; Renner, Swen C.; Schulze, Ernst-Detlef; Sikorski, Johannes; Tschapka, Marco; Türke, Manfred; Weisser, Wolfgang W.; Wemheuer, Bernd; Wubet, Tesfaye; Ammer, Christian (2018):** The impact of even-aged and uneven-aged forest management on regional biodiversity of multiple taxa in European beech forests: Supporting Information (Ergänzungsmaterial). Journal of Applied Ecology 55(1). S. 267–278.
  DOI [10.1111/1365-2664.12950](<https://doi.org/10.1111/1365-2664.12950>) · Fundort <https://doi.org/10.1111/1365-2664.12950>
  Hindernis: frei, von Hand abrufbar (Es fehlt: das Ergänzungsmaterial mit Tab. S1 (Strukturdaten und Aufnahmejahr) (Steckbrief schall-2018-bewirtschaftung-biodiversitaet-buche beruht auf dem Haupttext). Ergänzungsdateien auf der Verlagsseite (Wiley), Abruf mit Bot-Schutz.). Wofür: Aufnahmejahr der Strukturdaten.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/1365-2664.12950.
  Anmerkung: Gesucht ist nur das Ergänzungsmaterial; der Hauptartikel ist als Steckbrief schall-2018-bewirtschaftung-biodiversitaet-buche vorhanden. Benötigt wird das Ergänzungsmaterial (Supporting Information mit Tab. S1), nicht der Hauptartikel.
  Suche: `"The impact of even-aged and uneven-aged forest management on regional biodiversity of multiple taxa in European beech forests" Schall 2018 Supporting Information` · Kennung: `schall-2018-supporting-information`
- **Schattenberg, Christian; Stritih, Ana; Thom, Dominik (2024):** More water, less light: how to improve silver fir seeding to convert Norway spruce monocultures into mixed stands in a drier region of Germany. *Forestry: An International Journal of Forest Research* 97(4): 615-624.
  DOI [10.1093/forestry/cpad069](<https://doi.org/10.1093/forestry/cpad069>) · Fundort <https://doi.org/10.1093/forestry/cpad069>
  Hindernis: frei, von Hand abrufbar (Verlagsseite liefert beim automatischen Abruf nur eine Webseite). Wofür: Keimlingsdichte nach Tannensaat unter Fichte (103 Saat-, 25 Vergleichsflächen).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1093/forestry/cpad069.
  Suche: `"More water, less light" silver fir seeding Schattenberg 2024` · Kennung: `schattenberg-2024-tannensaat-fichte`
- **Schmidt, Uwe Eduard (2009):** Wie erfolgreich war das Dauerwaldkonzept bislang: eine historische Analyse. *Schweizerische Zeitschrift für Forstwesen* 160(6): 144–151.
  DOI [10.3188/szf.2009.0144](<https://doi.org/10.3188/szf.2009.0144>) · ISSN 0036-7818 · Fundort <https://doi.org/10.3188/szf.2009.0144>
  Hindernis: frei, von Hand abrufbar (frei im Archiv der Zeitschrift bzw. e-periodica, Zugangsprüfung). Wofür: Geschichte des Dauerwaldkonzepts.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.3188/szf.2009.0144.
  Anmerkung: Aus Bündel aufgelöst; bisher nur „Schmidt, U. E. (2009) im selben Jahrgang“. Gleiches Heft 160(6). Englischer Paralleltitel: Continuous cover forests – a success? A historical analysis.
  Suche: `"Wie erfolgreich war das Dauerwaldkonzept bislang" Schmidt 2009` · Kennung: `schmidt-2009-dauerwaldkonzept-historisch`
- **Zingg, Andreas; Frutig, Fritz; Bürgi, Anton; Lemm, Renato; Erni, Vinzenz; Bachofen, Hansheinrich (2009):** Ertragskundliche Leistung in den Plenterwald-Versuchsflächen der Schweiz. *Schweizerische Zeitschrift für Forstwesen* 160(6): 162–174.
  DOI [10.3188/szf.2009.0162](<https://doi.org/10.3188/szf.2009.0162>) · ISSN 0036-7818 · Fundort <https://doi.org/10.3188/szf.2009.0162>
  Hindernis: frei, von Hand abrufbar (frei im Archiv der Zeitschrift bzw. e-periodica, Zugangsprüfung). Wofür: Ertragskunde der Plenterwald-Versuchsflächen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.3188/szf.2009.0162.
  Anmerkung: Aus Bündel aufgelöst. Bachofen ist Letztautor desselben Beitrags (kein eigener Beitrag). Englischer Paralleltitel: Yield performance in the plenter forest research plots in Switzerland.
  Suche: `"Ertragskundliche Leistung in den Plenterwald-Versuchsflächen der Schweiz" Zingg 2009` · Kennung: `zingg-2009-plenterwald-versuchsflaechen`

### Wachstum, Ertrag, Standort und Relief

- **Etzold, Sophia; Sterck, Frank; Bose, Arun K.; Braun, Sabine; Buchmann, Nina; Eugster, Werner; Gessler, Arthur; Kahmen, Ansgar; Peters, Richard L.; Vitasse, Yann; Walthert, Lorenz; Ziemińska, Kasia; Zweifel, Roman (2022):** Number of growth days and not length of the growth period determines radial stem growth of temperate trees. *Ecology Letters* 25(2): 427-439.
  DOI [10.1111/ele.13933](<https://doi.org/10.1111/ele.13933>) · ISSN 1461-023X · Fundort <https://doi.org/10.1111/ele.13933>
  Hindernis: frei, von Hand abrufbar (Freie Fassung bei PMC hinter Zugangsprüfung (Captcha), nicht umgangen). Wofür: Wachstumstage je Baumart (Fichte gegen Ahorn, Buche) unter Trockenheit für das Zuwachsmodell (Faktencheck FC-I11).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/ele.13933.
  Anmerkung: Crossref nennt als Ausgabejahr 2021 (online), Heft 2/2022.
  Suche: `"Number of growth days and not length of the growth period" Etzold` · Kennung: `etzold-2022-wachstumstage-baeume`
- **Evans, Matthew R. (2015):** Data from: Allometry and growth of eight tree taxa in United Kingdom woodlands.
  DOI [10.5061/dryad.2c1s7](<https://doi.org/10.5061/dryad.2c1s7>) · freie Fassung <https://doi.org/10.5061/dryad.2c1s7>
  Hindernis: frei, von Hand abrufbar (Dryad, Lizenz CC0 1.0 (API-Metadaten); Dateidownload über die API verlangt eine Anmeldung, der Weblink lieferte HTTP 403; von Hand im Browser laden.). Wofür: Datensatz 2 (BHD, Höhe, Kronenlänge, Kronenradius erwachsener Bäume, darunter Bergahorn) für eine eigene Kronenansatz- bzw. Kronenanteilsfunktion des Bergahorns unter CC0.
  Nachweis: verifiziert – Dryad-API https://datadryad.org/api/v2/datasets/doi%3A10.5061%2Fdryad.2c1s7; Datenbeschreibung Evans u. a. 2015, Scientific Data 2, 150006 (Europe PMC PMC4413227, CC BY 4.0).
  Anmerkung: Weitere Autoren des Datensatzes in den Dryad-Metadaten; hier nur der Erstautor geprüft. Stichprobe Bergahorn je Datensatz nicht ermittelt (insgesamt 297 erwachsene Bäume aus acht Taxa).
  Suche: `Evans 2015 Dryad "Allometry and growth of eight tree taxa in United Kingdom woodlands" doi:10.5061/dryad.2c1s7` · Kennung: `evans-2015-daten-baumallometrie-uk`
- **Holzwarth, Frederic; Kahl, Anja; Bauhus, Jürgen; Wirth, Christian (2013):** Many ways to die – partitioning tree mortality dynamics in a near-natural mixed deciduous forest: Supporting Information, Appendix S1 (Gl. S12), Abb. S1–S3, Tab. S1–S4. Journal of Ecology 101(1). S. 220–230.
  DOI [10.1111/1365-2745.12015](<https://doi.org/10.1111/1365-2745.12015>) · Fundort <https://besjournals.onlinelibrary.wiley.com/doi/full/10.1111/1365-2745.12015>
  Hindernis: frei, von Hand abrufbar (Es fehlt: Anhang S1 mit der Zuwachs-Hilfsgleichung (Gl. S12) (Steckbrief holzwarth-2013-mortalitaet-hainich beruht auf dem Haupttext). Zusatzmaterial nur auf der Verlagsseite (Wiley); sie verweigerte am 21.12.2026 den automatisierten Abruf (HTTP 403).). Wofür: Zuwachs-Hilfsgleichung S12 (Durchmesserzuwachs der Buche aus dem BHD), mit der die größenabhängigen Sterbekurven gezeichnet sind; ersetzt die eigenen Zuwachsannahmen in den Stützpunkten slp-holzwarth-buche-sterben-bhd*. Dazu Tab. S4 (Parameter aller Kandidatenmodelle) und Tab. S1 (Kriterien der Todesarten).
  Nachweis: verifiziert – OpenAlex https://api.openalex.org/works/doi:10.1111/1365-2745.12015; Verzeichnis der Supporting Information im Artikel S. 230 (Seite 11 der Fassung).
  Suche: `"Many ways to die" Holzwarth 2013 Journal of Ecology Supporting Information Appendix S1` · Kennung: `holzwarth-2013-many-ways-to-die-anhang-s1`
- **Johann Heinrich von Thünen-Institut (o. J.):** Bundeswaldinventur – Ergebnisdatenbank (BWI 2022): Tabellen Totholz nach Zersetzungsgrad sowie Flächen von Nieder- und Mittelwald.
  freie Fassung <https://bwi.info>
  Hindernis: frei, von Hand abrufbar (interaktive Datenbank, Tabellen von Hand abfragen). Wofür: Totholz nach Zersetzungsgrad und Flächen von Nieder- und Mittelwald (Bund, Thüringen).
  Nachweis: verifiziert – Thünen-Institut https://bwi.info/Download/de/.
  Anmerkung: Laufender Datenbestand (Lizenz CC BY 4.0). Steckbrief thuenen-2026-bwi-ergebnisdatenbank belegt nur die Downloadseite, nicht die gesuchten Tabellen. Die BWI-Broschüre 2024 ist bereits ausgewertet (siehe Bericht). Gemeint sind die Ergebnistabellen der Datenbank selbst, nicht die Kurzanleitung zum Ergebnisportal.
  Suche: `bwi.info Ergebnisdatenbank BWI 2022 Totholz Zersetzungsgrad Niederwald Mittelwald` · Kennung: `thuenen-laufend-bwi-ergebnisdatenbank`
- **Pretzsch, Hans; Biber, Peter; Uhl, Enno; Dahlhausen, Jens; Rötzer, Thomas (2015):** Crown size and growing space requirement of common tree species in urban centres, parks, and forests. *Urban Forestry & Urban Greening* 14(3): 466–479.
  DOI [10.1016/j.ufug.2015.04.006](<https://doi.org/10.1016/j.ufug.2015.04.006>) · freie Fassung <https://www.sciencedirect.com/science/article/pii/S1618866715000473>
  Hindernis: frei, von Hand abrufbar (Open Access unter CC BY-NC-ND 4.0 (Crossref), ScienceDirect liefert automatisierten Abrufen HTTP 403, Repositoriumskopie hinter Zugangsprüfung; von Hand im Browser laden. Wegen NC/ND nur beschreibend nutzbar.). Wofür: Kronenradius und Standraum nach BHD für Wald- und Stadtbäume; Vergleich der Waldfunktionen mit den eigenen Tallo-Anpassungen; prüfen, ob Bergahorn enthalten ist.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.ufug.2015.04.006; OpenAlex https://openalex.org/W2044904134.
  Suche: `"Crown size and growing space requirement of common tree species" Pretzsch 2015` · Kennung: `pretzsch-2015-kronengroesse-stadt-wald`
- **Schelhaas, M.-J.; u. a. (2018):** Species-specific, pan-European diameter increment models based on data of 2.3 million trees – Additional file 3: Sensitivity of predicted diameter increment per species. Forest Ecosystems.
  Hindernis: frei, von Hand abrufbar (Zusatzdatei (ZIP, 364 kB) auf der Artikelseite frei verlinkt; die robots.txt des Dateiservers schließt automatische Abrufe aus). Wofür: Referenzkurven, um die Einheiten der Klimagrößen im Durchmesserzuwachsmodell zu prüfen.
  Nachweis: verifiziert – https://link.springer.com/article/10.1186/s40663-018-0133-3.
  Anmerkung: Artikel selbst liegt als Steckbrief vor (schelhaas-2018-durchmesserzuwachs-europa). Zusatzdatei 4 (Daten und angepasste Werte) ebenfalls nützlich.
  Suche: `Artikelseite https://doi.org/10.1186/s40663-018-0133-3, Abschnitt Additional files, Datei 3 und 4` · Kennung: `schelhaas-2018-zusatzdatei-3`
- **Thüringer Landesamt für Bodenmanagement und Geoinformation (TLBG) (o. J.):** Digitales Geländemodell 1 m (DGM1) – Produktbeschreibung im Geoportal Thüringen (Kachelgröße, Genauigkeit, Befliegungsjahre).
  freie Fassung <https://www.geoportal-th.de>
  Hindernis: frei, von Hand abrufbar (Geoportal und TLBG-Seiten mit Captcha). Wofür: Technische Kenndaten des Thüringer Höhenmodells.
  Nachweis: teilweise bestätigt – GDI-DE-Metadaten (Steckbrief gdi-th-2026-metadaten-geobasisdaten) https://gdk.gdi-de.org/gdi-de/srv/eng/csw?service=CSW&request=GetRecordById&version=2.0.2&outputSchema=http://www.isotc211.org/2005/gmd&elementSetName=full&id=14418d25-fcd7-4a3f-99a9-e3059a2772af.
  Anmerkung: Laufend aktualisierter Datenbestand. Metadaten belegen DGM (Laserscanning seit 1996, EPSG:25832), nennen aber Kachelgröße, Befliegungsjahre und Rasterweite des offenen DGM1 nicht.
  Suche: `Geoportal Thüringen DGM1 Digitales Geländemodell 1m Download Kachel Genauigkeit TLBG` · Kennung: `tlbg-laufend-dgm1-beschreibung`
- **Thüringer Landesamt für Bodenmanagement und Geoinformation (TLBG) (2026):** Ankündigung des Lizenzwechsels für offene Geobasisdaten Thüringen.
  Hindernis: frei, von Hand abrufbar (Geoportal mit Captcha). Wofür: Gültige Lizenz (CC BY 4.0 oder Datenlizenz Deutschland) für DGM1 und weitere Geobasisdaten.
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel. Hinweis nur indirekt: SAGA-GIS-Dokumentation nennt im Text CC BY 4.0, unter Nutzungsbedingungen „Datenlizenz Deutschland – Namensnennung 2.0“ (Steckbrief saga-2025-dgm1-thueringen). Die Ankündigung selbst wurde nicht gefunden. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.
  Suche: `Geoportal Thüringen Lizenzwechsel Geobasisdaten Datenlizenz Deutschland 2026` · Kennung: `tlbg-2026-lizenzwechsel-geobasisdaten`

### Boden, Wasser und Kohlenstoff

- **Chen, Mufeng; Jomaa, Seifeddine; Lausch, Angela; Beudert, Burkhard; Ghaffar, Salman; Jia, Wenhao; Rode, Michael (2024):** Impact of Forest Dieback on Hydrology and Nitrogen Export Using a New Dynamic Water Quality Model. *Water Resources Research*, Heft 60, e2024WR037341.
  DOI [10.1029/2024WR037341](<https://doi.org/10.1029/2024WR037341>) · freie Fassung <https://doi.org/10.1029/2024WR037341>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY 4.0) laut Crossref; nicht abgerufen, da Verlagsseiten (Wiley) automatisierte Abrufe sperren). Wofür: Gemessene und modellierte Wirkung großflächigen Waldsterbens (Bayerischer Wald, Große Ohe, fast 60 % Waldverlust) auf Abfluss und Stickstoffaustrag; Vergleichsfall für Thüringer Kalamitätsgebiete in Talsperren-Einzugsgebieten.
  Nachweis: verifiziert – Crossref-Metadaten zu DOI 10.1029/2024WR037341.
  Anmerkung: Angabe „fast 60 % Waldverlust“ aus einem UFZ-Vortrag 2024, nicht aus dem Artikel geprüft.
  Suche: `Chen Jomaa Rode 2024 Water Resources Research forest dieback nitrogen export Große Ohe` · Kennung: `chen-2024-waldsterben-stickstoffexport-modell`
- **Eeronheimo, Olli (1991):** Suometsien puunkorjuu – Forest harvesting on peatlands. The Finnish Forest Research Institute. (Folia Forestalia 779). S. 29 S.
  freie Fassung <https://core.ac.uk/download/pdf/52273561.pdf>
  Hindernis: frei, von Hand abrufbar (freie Fassung bei CORE hinter Cloudflare-Prüfung). Wofür: Herkunft der Regel „20 cm Bodenfrost oder 40 cm Schnee“ für die Befahrbarkeit; Grundlage und Geltungsbereich der Schwelle prüfen.
  Nachweis: teilweise bestätigt – Literaturverzeichnis von Lehtonen et al. 2019, HESS 23: 1611–1631, https://doi.org/10.5194/hess-23-1611-2019.
  Anmerkung: Nur aus dem Literaturverzeichnis belegt; Sprache vermutlich überwiegend Finnisch mit englischer Zusammenfassung.
  Suche: `Eeronheimo 1991 Suometsien puunkorjuu Folia Forestalia 779` · Kennung: `eeronheimo-1991-forest-harvesting-peatlands`
- **Klatt, Janina; Schlaipfer, Martina; Meyer, Heta; Brehier, Clarisse; Friedrich, Sebastian; Drösler, Matthias (2023):** Abschlussbericht Klimaschutz- und Anpassungspotenziale in Mooren Bayerns (KliMoBay). Hochschule Weihenstephan-Triesdorf.
  DOI [10.5281/zenodo.10202687](<https://doi.org/10.5281/zenodo.10202687>) · freie Fassung <https://zenodo.org/records/10202687>
  Hindernis: frei, von Hand abrufbar (Frei bei Zenodo; das PDF ist größer als 40 MB, Inhalt nicht geprüft.). Wofür: Herleitung der 6,7 Mio. t CO2-Äquivalent aus bayerischen Mooren und Flächen entwässerter Moore.
  Nachweis: verifiziert – Zenodo https://zenodo.org/records/10202687.
  Anmerkung: 27 Autoren, hier die ersten fünf und der letzte. Bei Zenodo am 24.11.2023 veröffentlicht; die Kennung nennt noch 2024.
  Suche: `KliMoBay Abschlussbericht Hochschule Weihenstephan-Triesdorf Moore Bayern` · Kennung: `hswt-2024-klimobay-abschlussbericht`
- **Kowalczyk, T.; Orzepowski, W.; Pokładek, R.; Dąbek, P.; Pęczkowski, G. (2019):** Ocena efektów kształtowania retencji na zalesionych gruntach porolnych we Wrocławiu. *Sylwan* 163(2): 111–120.
  Hindernis: frei, von Hand abrufbar (Datei 2019_02_111au.pdf bei agro.icm.edu.pl; Abruf endet in einer Weiterleitungsschleife). Wofür: Gemessene Wasserstände nach Rückhaltemaßnahmen auf aufgeforsteten früheren Äckern bei Breslau.
  Nachweis: teilweise bestätigt – Zitierangabe des PDF 2019_02_111au.pdf bei agro.icm.edu.pl, nur im Suchauszug gesehen.
  Suche: `Sylwan 2019, Heft 2, S. 111 ff.; „mała retencja“` · Kennung: `kowalczyk-2019-mala-retencja-sylwan`
- **Macher, Christian (2008):** Wenn Bäumen das Wasser bis zum Hals steht. *LWF aktuell*, Heft 66.
  ISSN 1435-4098 · freie Fassung <https://lfl.bayern.de/mam/cms04/service/dateien/a66_wasser_web.pdf>
  Hindernis: frei, von Hand abrufbar (Im frei abrufbaren Gesamtheft LWF aktuell 66, Beitrag ab S. 26.). Wofür: Umfrage unter bayerischen Forstleuten zur Dauer, die Buche und Fichte Überflutung aushalten.
  Nachweis: verifiziert – Heft LWF aktuell 66 (5/2008), Beitrag im Heft gesehen.
  Suche: `LWF aktuell 66 (2008)` · Kennung: `macher-2008-baeume-hochwassertoleranz`
- **Robichaud, P. R.; Wagenbrenner, J. W.; Brown, R. E.; Wohlgemuth, P. M.; Beyers, J. L. (2008):** Evaluating the effectiveness of contour-felled log erosion barriers as a post-fire runoff and erosion mitigation treatment in the western United States. *International Journal of Wildland Fire* 17(2): 255–273.
  DOI [10.1071/wf07032](<https://doi.org/10.1071/wf07032>) · ISSN 1049-8001
  Hindernis: frei, von Hand abrufbar (Fassung bei www.fs.usda.gov; robots.txt nicht abrufbar). Wofür: Messwerte zur Bremswirkung quer liegender Stämme am Hang.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1071/wf07032.
  Suche: `Titel in Anführungszeichen und „Robichaud“` · Kennung: `robichaud-2008-konturstaemme`
- **Schönauer, Marian (2022):** Prediction of forest soil trafficability by topography-based algorithms and in-situ test procedures. Dissertation, Georg-August-Universität Göttingen.
  DOI [10.53846/goediss-9099](<https://doi.org/10.53846/goediss-9099>) · freie Fassung <https://ediss.uni-goettingen.de/handle/11858/13918>
  Hindernis: frei, von Hand abrufbar (Repositorium eDiss hinter einer Bot-Prüfung (HTTP 403); im Browser frei). Wofür: Deutsche Feldversuche zu Spurtiefe, Eindringtiefe und Geländeindizes (DTW, TWI) in Laubbeständen; Schwellen für Befahrbarkeit nach Bodenfeuchte und Prüfverfahren vor Ort.
  Nachweis: verifiziert – Crossref, https://api.crossref.org/works/10.53846/goediss-9099.
  Suche: `"Prediction of forest soil trafficability by topography-based algorithms" Schönauer Göttingen` · Kennung: `schoenauer-2022-diss-befahrbarkeit`
- **Schüler, Gebhard (2006):** Identification of flood-generating forest areas and forestry measures for water retention. *Forest Snow and Landscape Research* 80(1): 99–114.
  freie Fassung <https://www.dora.lib4ri.ch/wsl/dload/wsl:15461/PDF/view>
  Hindernis: frei, von Hand abrufbar (Frei im Repositorium DORA der WSL, automatisch abrufbar.). Wofür: Methode, abflussbildende Waldflächen zu erkennen und Maßnahmen zu verorten (Pfälzerwald); Hintergrund der rheinland-pfälzischen Praxis.
  Nachweis: verifiziert – Titelseite des PDF und OpenAlex https://api.openalex.org/works/W2183676972.
  Suche: `Schüler 2006 flood-generating forest areas Forest Snow Landscape Research 80` · Kennung: `schueler-2006-hochwasserentstehung-waldflaechen-fslr`
- **Schütz, Jean-Philippe; Götz, Michael; Schmid, Willi; Mandallaz, Daniel (2006):** Vulnerability of spruce (Picea abies) and beech (Fagus sylvatica) forest stands to storms and consequences for silviculture. *European Journal of Forest Research* 125(3): 291–302.
  DOI [10.1007/s10342-006-0111-0](<https://doi.org/10.1007/s10342-006-0111-0>) · ISSN 1612-4669 · freie Fassung <https://www.research-collection.ethz.ch/bitstreams/8c6f2e1a-37d9-41d5-89e0-44c8a8045d17/download>
  Hindernis: frei, von Hand abrufbar (Verlagsfassung frei in der ETH Research Collection (DOI 10.3929/ethz-b-000412899).). Wofür: Einfluss der Entfernung zum Waldrand auf Sturmschäden nach Lothar; bisher nur sekundär belegt.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10342-006-0111-0.
  Suche: `Titel und „Mandallaz“; nach „forest edge“ suchen` · Kennung: `schuetz-2006-sturmanfaelligkeit-lothar`

### Störungen: Käfer, Sturm, Dürre, Klima

- **Blumröder, Jeanette S.; May, Felix; Härdtle, Werner; Ibisch, Pierre L. (2021):** Forestry contributed to warming of forest ecosystems in northern Germany during the extreme summers of 2018 and 2019. *Ecological Solutions and Evidence* 2(3): e12087.
  DOI [10.1002/2688-8319.12087](<https://doi.org/10.1002/2688-8319.12087>) · ISSN 2688-8319 · Fundort <https://doi.org/10.1002/2688-8319.12087> · freie Fassung <https://refubium.fu-berlin.de/handle/fub188/35319>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY 4.0); Wiley sperrt automatische Abrufe (403), Zweitkopie im Repositorium der FU Berlin). Wofür: Position der Hochschul-Waldökologie: Bewirtschaftung erhöhte die Bestandestemperatur in Dürresommern; Kühlwirkung von Bestandesstruktur und Durchforstung.
  Nachweis: verifiziert – https://api.crossref.org/works/10.1002/2688-8319.12087.
  Anmerkung: Frei abrufbar (Open Access, CC BY).
  Suche: `"Forestry contributed to warming of forest ecosystems in northern Germany" Blumröder 2021` · Kennung: `blumroeder-2021-forstwirtschaft-erwaermung`
- **Dobbertin, Matthias (2002):** Influence of stand structure and site factors on wind damage comparing the storms Vivian and Lothar. *Forest Snow and Landscape Research* 77(1/2): 187–205.
  freie Fassung <https://www.dora.lib4ri.ch/wsl/dload/wsl:15306/PDF/view>
  Hindernis: frei, von Hand abrufbar (Frei im Repositorium DORA der WSL, automatisch abrufbar.). Wofür: Einfluss von Exposition und Standort auf Sturm- und Schneebruchschäden.
  Nachweis: verifiziert – Titelseite des PDF und OpenAlex https://api.openalex.org/works/W2113283903.
  Anmerkung: Bisherige Angabe „Schneebruch und Exposition“ unsicher: ein Dobbertin-Artikel von 2002 zu Schnee wurde nicht gefunden; aufgenommen ist der Sturmschadensartikel (Standort, Exposition). Heftangabe 1/2 nach Zitat, nicht an der Quelle bestätigt.
  Suche: `"Influence of stand structure and site factors on wind damage comparing the storms Vivian and Lothar" Dobbertin 2002` · Kennung: `dobbertin-2002-sturmschaeden-vivian-lothar`
- **Fuchs, Jasper M; Hittenbeck, Anika; Brandl, Susanne; Schmidt, Matthias; Paul, Carola (2022):** Adaptation strategies for spruce forests—economic potential of bark beetle management and Douglas fir cultivation in future tree species portfolios. *Forestry: An International Journal of Forest Research* 95(2): 229–246.
  DOI [10.1093/forestry/cpab040](<https://doi.org/10.1093/forestry/cpab040>) · Fundort <https://doi.org/10.1093/forestry/cpab040>
  Hindernis: frei, von Hand abrufbar (Verlag antwortet auf Abrufe mit 403; laut OpenAlex Manuskriptfassung im Repositorium Göttingen, https://resolver.sub.uni-goettingen.de/purl?gro-2/112451 (nicht abgerufen)). Wofür: Preisabschlag und Mehrkosten bei Buchdruckerbefall, auch bei rechtzeitiger Aufarbeitung; bisher nur nach woodValuationDE.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1093/forestry/cpab040.
  Anmerkung: Online 2021 erschienen, Heft 2022.
  Suche: `"Adaptation strategies for spruce forests—economic potential of bark beetle management and Douglas fir cultivation in future tree species portfolios" Fuchs 2021` · Kennung: `fuchs-2022-anpassung-fichte-borkenkaefer`
- **Lindman, Ly; Ranius, Thomas; Schroeder, Martin (2023):** Regional climate affects habitat preferences and thermal sums required for development of the Eurasian spruce bark beetle, Ips typographus. *Forest Ecology and Management* 544: 121216.
  DOI [10.1016/j.foreco.2023.121216](<https://doi.org/10.1016/j.foreco.2023.121216>) · Fundort <https://doi.org/10.1016/j.foreco.2023.121216>
  Hindernis: frei, von Hand abrufbar (Hochschulablage liefert beim automatischen Abruf nur eine Webseite). Wofür: Befall und Entwicklung an besonnten und schattigen Fichten.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2023.121216.
  Suche: `Lindman Ranius Schroeder 2023 Ips typographus thermal sums habitat preferences` · Kennung: `lindman-2023-buchdrucker-waermesumme-habitat`
- **Menzel, Annette; Helm, Raimund; Zang, Christian (2015):** Patterns of late spring frost leaf damage and recovery in a European beech (Fagus sylvatica L.) stand in south-eastern Germany based on repeated digital photographs. *Frontiers in Plant Science*.
  Hindernis: frei, von Hand abrufbar (Es fehlt: der gleichnamige Zeitschriftenaufsatz (Steckbrief menzel-2015-egu-spaetfrost-buche beruht nur auf der Tagungskurzfassung EGU2015-14026). Automatischer Abruf durch reCAPTCHA abgewiesen.). Wofür: Blattverlust und Erholung je Baum nach dem Frost vom Mai 2011.
  Nachweis: teilweise bestätigt – https://meetingorganizer.copernicus.org/EGU2015/EGU2015-14026.pdf.
  Suche: `doi 10.3389/fpls.2015.00110` · Kennung: `menzel-2015-spring-frost-beech-photographs`
- **Münder, Kristian; Seltmann, Christian Torsten; Wernicke, Jakob (2022):** Schlussbericht zum Verbundvorhaben: Bewirtschaftung der Fichte im Mittelgebirge unter Berücksichtigung des aktuellen Wachstumsgangs und Risikoabschätzung (FIRIS).
  DOI [10.13140/RG.2.2.19056.12804](<https://doi.org/10.13140/RG.2.2.19056.12804>)
  Hindernis: frei, von Hand abrufbar (Nur über ResearchGate (DOI), dort Anmeldung/Bot-Schutz; nicht umgangen. Kein Exemplar bei TIB/FNR gefunden.). Wofür: Einzige thüringisch-sächsische Auswertung zu Buchdrucker-Prädisposition (PAS, rasterbasiert), Fichtenwachstum nach Höhe (Feuchte- vs. Temperaturlimitierung um etwa 600 m) – Grundlage für eine Thüringer Höhenschwelle des Buchdruckerrisikos.
  Nachweis: verifiziert – DataCite-Eintrag https://api.datacite.org/dois/10.13140/RG.2.2.19056.12804 ; verlinkt im waldwissen-Beitrag https://www.waldwissen.net/de/waldwirtschaft/waldbau/bestandespflege/risiken-und-chancen-der-fichte-in-den-mittelgebirgen-thueringens-und-sachsens.
  Anmerkung: Projektlaufzeit 2016–2021, Partner Sachsenforst und ThüringenForst (FFK Gotha).
  Suche: `FIRIS Schlussbericht Fichte Mittelgebirge Münder Seltmann Wernicke; FNR-Förderkennzeichen 22030613, 22030614` · Kennung: `muender-2022-firis-schlussbericht-fichte`
- **Netherer, Sigrid; Lehmanski, Linda; Bachlehner, Albert; Rosner, Sabine; Savi, Tadeja; Schmidt, Axel; Huang, Jianbei; Paiva, Maria Rosa; Mateus, Eduardo; Hartmann, Henrik; Gershenzon, Jonathan (2024):** Drought increases Norway spruce susceptibility to the Eurasian spruce bark beetle and its associated fungi. *New Phytologist* 242(3): 1000–1017.
  DOI [10.1111/nph.19635](<https://doi.org/10.1111/nph.19635>) · ISSN 0028-646X · Fundort <https://doi.org/10.1111/nph.19635> · freie Fassung <https://doi.org/10.1111/nph.19635>
  Hindernis: frei, von Hand abrufbar (Open Access beim Verlag (CC BY), automatischer Abruf mit HTTP 403 verweigert; Fassungen auch bei OpenAgrar und Göttingen). Wofür: Neuester Feldversuch zu Dürre und Abwehrkraft der Fichte gegen Buchdrucker.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/nph.19635; OpenAlex https://api.openalex.org/works/doi:10.1111/nph.19635.
  Anmerkung: CC BY lizenziert.
  Suche: `"Drought increases Norway spruce susceptibility to the Eurasian spruce bark beetle and its associated fungi" Netherer 2024` · Kennung: `netherer-2024-duerre-fichte-buchdrucker-pilze`
- **Rouet-Leduc, Julia; Pe'er, Guy; Moreira, Francisco; Bonn, Aletta; Helmer, Wouter; Shahsavan Zadeh, Shahin A. A.; Zizka, Alexander; van der Plas, Fons (2021):** Effects of large herbivores on fire regimes and wildfire mitigation. *Journal of Applied Ecology* 58(12): 2690–2702.
  DOI [10.1111/1365-2664.13972](<https://doi.org/10.1111/1365-2664.13972>) · ISSN 0021-8901 · Fundort <https://doi.org/10.1111/1365-2664.13972> · freie Fassung <https://doi.org/10.1111/1365-2664.13972>
  Hindernis: frei, von Hand abrufbar (Open Access beim Verlag (CC BY-NC-ND), automatischer Abruf mit HTTP 403 verweigert). Wofür: Europäische Übersicht zu Beweidung und Brandgeschehen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/1365-2664.13972; OpenAlex https://api.openalex.org/works/doi:10.1111/1365-2664.13972.
  Anmerkung: Frei lizenziert (CC BY-NC-ND); Inhalte nur in eigenen Worten übernehmen.
  Suche: `"Effects of large herbivores on fire regimes and wildfire mitigation" Rouet-Leduc 2021` · Kennung: `rouet-leduc-2021-grossherbivoren-feuer`
- **Stadelmann, Catrin; Grottian, Line; Natkhin, Marco (2025):** Storm damage in forests: modeling the windthrow risk for Germany with ForestGALES. Johann Heinrich von Thünen-Institut, Braunschweig. (Project brief 2025/19a).
  DOI [10.3220/253-2025-129](<https://doi.org/10.3220/253-2025-129>) · freie Fassung <https://www.thuenen.de/media/publikationen/project_brief/Project_brief_2025_19a.pdf>
  Hindernis: frei, von Hand abrufbar (frei als PDF; der Server antwortete beim Abruf mit HTTP 429 bzw. Weiterleitungsschleife (Zugangsschutz), nicht umgangen. Deutsche Fassung Project brief 2025/19 vermutlich gleich betroffen.). Wofür: Kurzfassung der ForestGALES-Kalibrierung für Deutschland (Fichte, Buche, Douglasie; 1.259 Probeflächen) mit Gütemaßen; Einstieg für Sturmschwellen der Simulation.
  Nachweis: teilweise bestätigt – OpenAlex https://api.openalex.org/works/doi:10.3220/253-2025-129 (Titel, Autoren, Jahr, DOI); Reihenbezeichnung aus dem Dateinamen erschlossen.
  Suche: `Thünen Project brief 2025/19a ForestGALES Stadelmann Grottian Natkhin` · Kennung: `stadelmann-2025-project-brief-forestgales`
- **Thüringer Landesamt für Umwelt, Bergbau und Naturschutz (TLUBN), Kompetenzzentrum Klima (o. J.):** KlimaZukunft Thüringen – Modul Temperatur und Modul Niederschlag.
  Hindernis: frei, von Hand abrufbar (Landesportal thueringen.de mit Captcha (Link11)). Wofür: Beobachtete und projizierte Klimaänderung in Thüringen.
  Nachweis: teilweise bestätigt – Umweltbundesamt https://www.umweltbundesamt.de/themen/klima-energie/klimafolgen-anpassung/folgen-des-klimawandels/klimafolgen-deutschland/regionale-klimafolgen-in-thueringen.
  Anmerkung: Interaktive Webanwendung, laufend aktualisiert. Ergänzend Vortrag „Klimazukunft Thüringen“ (Mark Schmidt, TLUBN, 20./21.02.2024) https://www.thega.de/fileadmin/user_upload/Publikationen/Effiziente_Stadt/WS_Klimavertr%C3%A4glichkeitspr%C3%BCfung_21.02.2024/Klimazukunft_Th%C3%BCringen_-_Mark_Schmidt_TLUBN.pdf.
  Suche: `"KlimaZukunft Thüringen" Modul Temperatur Niederschlag TLUBN` · Kennung: `tlubn-laufend-klimazukunft-thueringen`
- **Thüringer Ministerium für Infrastruktur und Landwirtschaft (TMIL) (2023):** Waldzustandsbericht 2023.
  freie Fassung <https://infrastruktur-landwirtschaft.thueringen.de/fileadmin/Forst_und_Jagd_Fischerei/Forstwirtschaft/2023_Waldzustandsbericht.pdf>
  Hindernis: frei, von Hand abrufbar (Landesportal thueringen.de mit Captcha (Link11)). Wofür: Kronenzustand und Waldschäden in Thüringen 2023; Vitalitätsstufen Thüringen 2022 und 2023 (gesund, leicht, deutlich) nach Baumarten aus der Originalquelle statt aus Zweitzitaten (Faktencheck FC-I21; Zeitreihe Waldzustand).
  Nachweis: teilweise bestätigt – Thüringer Landtag, Antwort Drs. 7/9597 (verweist auf die PDF), https://parldok.thueringer-landtag.de/ParlDok/dokument/96125/fragen_zu_einer_mitteilung_des_thueringer_ministeriums_fuer_umwelt_energie_und_naturschutz_vom_8_dezember_2023.pdf; zitiert in ThüringenForst, Waldschutzinformation 2/2024 https://www.thueringenforst.de/fileadmin/user_upload/PDF/Waldschutzinformation/2024/Waldschutzinformation-2-2024-Eichenschaeden.pdf.
  Anmerkung: URL nach Landtagsantwort (dort mit Trennstrich „infrastruktur-landwirt-schaft“); Ministeriumsseiten inzwischen umgezogen (umwelt.thueringen.de). Nicht geprüft, ob die Datei noch erreichbar ist.
  Suche: `Waldzustandsbericht 2023 Thüringen TMIL` · Kennung: `tmil-2023-waldzustandsbericht`
- **Thüringer Ministerium für Infrastruktur und Landwirtschaft (TMIL) bzw. Nachfolgeressort (2024):** Waldzustandsbericht 2024.
  Hindernis: frei, von Hand abrufbar (Landesportal thueringen.de mit Captcha (Link11)). Wofür: Kronenzustand und Waldschäden in Thüringen 2024, besonders Buchenwerte.
  Nachweis: teilweise bestätigt – Jährliche Veröffentlichung belegt durch Drs. 7/9597 https://parldok.thueringer-landtag.de/ParlDok/dokument/96125/fragen_zu_einer_mitteilung_des_thueringer_ministeriums_fuer_umwelt_energie_und_naturschutz_vom_8_dezember_2023.pdf.
  Anmerkung: URL nicht ermittelt; vermutlich nach dem Muster des Berichts 2025 (umwelt.thueringen.de/fileadmin/Forst_und_Jagd_Fischerei/Forstwirtschaft/…). Bericht 2025 liegt als Steckbrief tmuenf-2025-waldzustandsbericht-thueringen vor.
  Suche: `Waldzustandsbericht 2024 Thüringen PDF` · Kennung: `tmil-2024-waldzustandsbericht`

### Wild, Jagd, Verbiss und Schäle

- **Acevedo, P.; Aleksovski, V.; Apollonio, M. (2022):** Wild boar density data generated by camera trapping in nineteen European areas. ENETWILD consortium. EFSA Supporting Publications 19(3). EN-7214.
  DOI [10.2903/sp.efsa.2022.EN-7214](<https://doi.org/10.2903/sp.efsa.2022.EN-7214>) · ISSN 2397-8325 · Fundort <https://doi.org/10.2903/sp.efsa.2022.EN-7214>
  Hindernis: frei, von Hand abrufbar (EFSA/Wiley hinter Cloudflare; Digital.CSIC lieferte Serverfehler 502, Digitum (Murcia) 403). Wofür: REM-Wildschweindichten aus 19 Gebieten mit Präzision und Aufwand; Spanne laut Suchergebnis 0,35–15,25 Tiere/km² (nicht selbst gelesen).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2903/sp.efsa.2022.en-7214.
  Suche: `"Wild boar density data generated by camera trapping in nineteen European areas"` · Kennung: `enetwild-2022-wildschweindichten-19-gebiete`
- **Augustsson, Evelina (2024):** Boar feeding grounds: how wild boar populations affect localised landscapes and ecosystems. Dissertation, Swedish University of Agricultural Sciences (SLU). (Acta Universitatis Agriculturae Sueciae).
  DOI [10.54612/a.6geiu7s7u6](<https://doi.org/10.54612/a.6geiu7s7u6>) · freie Fassung <https://pub.epsilon.slu.se/35967/1/augustsson-e-20241218.pdf>
  Hindernis: frei, von Hand abrufbar (frei (CC BY laut OpenAlex), automatischer Abruf lieferte Cloudflare-Prüfseite). Wofür: Wirkungen von Wildschwein-Futterplätzen auf Umgebung und Ökosystem (Schweden); möglicher Beleg für Nebenwirkungen um Kirrungen.
  Nachweis: verifiziert – https://api.openalex.org/works/W4405542976.
  Anmerkung: Inhalt nicht geprüft; Relevanz nach Titel.
  Suche: `Augustsson 2024 "Boar feeding grounds" SLU` · Kennung: `augustsson-2024-futterplaetze-wildschwein`
- **Biosphärengebiet Schwäbische Alb (2020):** Schwarzwildproblematik im Umfeld von Schutzgebieten, Forschungsbericht 2020, weitere Teile (Ergebnisse, Kapitel 6.5 Grünlandschäden).
  freie Fassung <https://www.biosphaerengebiet-alb.de/fileadmin/projekte/Naturschutz_Schwarzwild/Forschungsbericht_Schwarzwildproblematik_2020_Teil_2.pdf>
  Hindernis: frei, von Hand abrufbar (Teil 2 (ab Kapitel 6 Ergebnisse, 68 PDF-Seiten) frei abrufbar. Es fehlte bisher der Ergebnisteil; gelesen ist nur Teil 1.). Wofür: Wühlschäden auf Grünland am Waldrand: Fläche, Jahreszeit, Entfernung zum Wald.
  Nachweis: verifiziert – PDF von Teil 2 gesehen (Kapitel 6 Ergebnisse).
  Suche: `Forschungsbericht Schwarzwildproblematik 2020 Biosphärengebiet Schwäbische Alb Teil 2` · Kennung: `wfs-schwarzwildproblematik-schutzgebiete-teil-2`
- **Bundesforschungszentrum für Wald (BFW), Wien (2025):** BFW-Praxisinformation Nr. 57 (Wildeinflussmonitoring 2022–2024). (BFW-Praxisinformation).
  Hindernis: frei, von Hand abrufbar (Frühere Hefte frei; der Server www.bfw.ac.at war am 25.12.2026 automatisch nicht erreichbar (Verschlüsselungsfehler), PDF bei Websuche nicht gefunden.). Wofür: Aktuelle WEM-Methode: Zahl der Probeflächen je Bezirk, Bewertungsschlüssel und statistische Absicherung – Vorbild für ein bezirksweites Monitoring ohne Zäune.
  Nachweis: teilweise bestätigt – Wildschadensbericht 2025 (BMLUK), S. 17–21, https://www.bmluk.gv.at/dam/jcr:3caa0f2c-6acb-4324-8d78-4ce70fee8023/Wildschadensbericht%202025.pdf.
  Anmerkung: Genauer Titel nicht ermittelt; vermutlich frei, dann von der Liste streichen.
  Suche: `BFW-Praxisinformation 57 Wildeinflussmonitoring 2022-2024` · Kennung: `bfw-2025-praxisinformation-57-wem`
- **Cerri, Jacopo; Stendardi, Laura; Bužan, Elena; Pokorny, Boštjan (2023):** Accounting for cloud cover and circannual variation puts the effect of lunar phase on deer–vehicle collisions into perspective. *Journal of Applied Ecology* 60(8): 1698–1707.
  DOI [10.1111/1365-2664.14432](<https://doi.org/10.1111/1365-2664.14432>) · ISSN 0021-8901 · Fundort <https://doi.org/10.1111/1365-2664.14432>
  Hindernis: frei, von Hand abrufbar (Es fehlt: die begutachtete Fassung zum Abgleich, vor allem Zahlen zur Stärke des Mondeffekts (Steckbrief cerri-2022-mond-bewoelkung-rehwildunfaelle beruht auf der Vorabfassung). Laut Crossref frei unter CC BY-NC-ND 4.0; die Verlagsplattform (Wiley) verweigerte den automatischen Abruf (HTTP 403).). Wofür: Begutachtete Endfassung prüfen; gelesen ist bisher nur die Vorabfassung (cerri-2022-mond-bewoelkung-rehwildunfaelle). Ziel: Zahlen zur Stärke des Mond-Bewölkungs-Effekts.
  Nachweis: verifiziert – Crossref-Metadaten https://api.crossref.org/works/10.1111/1365-2664.14432.
  Suche: `"Accounting for cloud cover and circannual variation puts the effect of lunar phase" Journal of Applied Ecology 2023` · Kennung: `cerri-2023-mond-bewoelkung-rehwildunfaelle`
- **Comte, S.; Thomas, E.; Bengsen, A. J.; Bennett, A.; Davis, N. E.; Brown, D.; Forsyth, D. M. (2023):** Cost-effectiveness of volunteer and contract ground-based shooting of sambar deer in Australia. *Wildlife Research*.
  DOI [10.1071/WR22030](<https://doi.org/10.1071/WR22030>)
  Hindernis: frei, von Hand abrufbar (Verlagsseite weist automatische Abrufe ab (403)). Wofür: Stunden je Stück mit und ohne Wärmebildtechnik; einziger gefundener Stundenwert nach Technik.
  Nachweis: teilweise bestätigt – Titelangaben der Verlagsseite; DOI nicht gesondert geprüft.
  Suche: `"Cost-effectiveness of volunteer and contract ground-based shooting of sambar deer in Australia"` · Kennung: `comte-2023-sambar-abschuss-aufwand`
- **Conraths, Franz J.; Deplazes, Peter (2015):** Echinococcus multilocularis: Epidemiology, surveillance and state-of-the-art diagnostics from a veterinary public health perspective. *Veterinary Parasitology* 213(3–4): 149–161.
  DOI [10.1016/j.vetpar.2015.07.027](<https://doi.org/10.1016/j.vetpar.2015.07.027>) · ISSN 0304-4017
  Hindernis: frei, von Hand abrufbar (Laut Crossref unter CC BY-NC-ND frei; die Verlagsseite verweigerte den automatischen Abruf (HTTP 403), in Europe PMC kein Volltext). Wofür: Übersicht über Befallsraten des Fuchsbandwurms in Deutschland und Mitteleuropa, Zusammenhang mit Fuchsdichte und Bekämpfung (Köder statt Jagd) – ergänzt die Thüringer Reihe von Staubach et al. 2011.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.vetpar.2015.07.027; Europe PMC Suche DOI.
  Anmerkung: Lizenz CC BY-NC-ND: nur Einzelwerte mit Fundstelle übernehmen.
  Suche: `"Echinococcus multilocularis: Epidemiology, surveillance and state-of-the-art diagnostics" Conraths Deplazes 2015` · Kennung: `conraths-deplazes-2015-fuchsbandwurm-uebersicht`
- **Ellenberg, Hermann (1975):** Die Körpergrösse des Rehes als Bioindikator. In: *Verhandlungen der Gesellschaft für Ökologie Erlangen 1974*. Springer Netherlands, S. 141–154.
  DOI [10.1007/978-94-017-4521-5_12](<https://doi.org/10.1007/978-94-017-4521-5_12>) · freie Fassung <https://www.zobodat.at/pdf/Verh-Ges-Oekologie_4_1975_0141-0154.pdf>
  Hindernis: frei, von Hand abrufbar (zobodat.at mit Bot-Prüfung; Verlagsfassung kostenpflichtig). Wofür: Frühe deutsche Begründung des Körpergewichts als Dichteweiser beim Reh (Vorläufer der ICE).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/978-94-017-4521-5_12.
  Suche: `"Die Körpergrösse des Rehes als Bioindikator" Ellenberg` · Kennung: `ellenberg-1975-koerpergroesse-reh-bioindikator`
- **Ellenberg, Hermann (1978):** Zur Populationsökologie des Rehes (Capreolus capreolus L., Cervidae) in Mitteleuropa. *Spixiana, Supplement* 2: 1–211.
  freie Fassung <https://www.zobodat.at/pdf/SpixSupp_002_0001-0211.pdf>
  Hindernis: frei, von Hand abrufbar (zobodat.at mit Bot-Prüfung (Anubis); nicht umgangen). Wofür: Rehgatter Stammham: bekannter Bestand im Gatter gegen Beobachtungen/Schätzungen; deutsches Gegenstück zu Kalø; Körpergröße als Bioindikator.
  Nachweis: teilweise bestätigt – zobodat-Dateiname und Suchtreffer (Spixiana Supplement 2, München, 15.12.1978) über Websuche 21.12.2026.
  Anmerkung: Genauer Untertitel (Artzusatz) nicht am Original geprüft.
  Suche: `Ellenberg 1978 "Zur Populationsökologie des Rehes" Spixiana Supplement 2` · Kennung: `ellenberg-1978-populationsoekologie-reh`
- **Ericsson, Göran; Wallin, Kjell (1999):** Hunter observations as an index of moose Alces alces population parameters. *Wildlife Biology* 5(3): 177-185.
  DOI [10.2981/wlb.1999.022](<https://doi.org/10.2981/wlb.1999.022>) · ISSN 1903-220X · Fundort <https://doi.org/10.2981/wlb.1999.022>
  Hindernis: frei, von Hand abrufbar (Verlagsseiten (Wiley/BioOne) verlangen eine Browserprüfung; automatischer Abruf nicht möglich). Wofür: Beobachtungen je Jägertag als Dichteindex (Schweden): Form des Zusammenhangs Sichtungen je Aufwand gegen Dichte, als Vergleich zu den Rehwerten aus Borgerhau.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2981/wlb.1999.022.
  Suche: `"Hunter observations as an index of moose" Ericsson Wallin 1999` · Kennung: `ericsson-wallin-1999-jaegerbeobachtungen-elch`
- **Freistaat Thüringen (zuständiges Ministerium) (2021):** Förderrichtlinie zur Unterstützung von Jagdausübungsberechtigten und Jagdhundehaltenden bei vorbeugenden Jagdmaßnahmen gegen die Afrikanische Schweinepest (FR-ASP-Jagd).
  Hindernis: frei, von Hand abrufbar (Landesportal thueringen.de mit Captcha (Link11)). Wofür: Regeln und Höhe der ASP-Aufwandspauschale für Schwarzwild.
  Nachweis: teilweise bestätigt – Thüringer Landtag Drs. 8/2210 (Antwort 4) https://parldok.thueringer-landtag.de/ParlDok/dokument/104425.
  Anmerkung: Seit 2021 in Kraft, 2022 geändert (Hundeförderung); vorher jährliche Bekanntmachungen 2018–2020. Genaue Fundstelle im Staatsanzeiger und aktuelle Fassung nicht ermittelt; Titel nach der Landtagsantwort.
  Suche: `"FR-ASP-Jagd" Thüringen Förderrichtlinie Afrikanische Schweinepest Aufwandspauschale Staatsanzeiger` · Kennung: `thueringen-2021-fr-asp-jagd`
- **Fukasawa, Keita; Osada, Yutaka; Iijima, Hayato (2020):** Is harvest size a valid indirect measure of abundance for evaluating the population size of game animals using harvest-based estimation? *Wildlife Biology* 2020(4): 1-7.
  DOI [10.2981/wlb.00708](<https://doi.org/10.2981/wlb.00708>) · ISSN 1903-220X · Fundort <https://doi.org/10.2981/wlb.00708>
  Hindernis: frei, von Hand abrufbar (CC BY 4.0, BioOne-Seite verlangt eine Browserprüfung). Wofür: Prüfung, ob Strecke bzw. Strecke je Aufwand proportional zur Abundanz ist (Sikahirsch/Wildschwein, Japan); Form der Fangbarkeitsfunktion für das Jagdmodell.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2981/wlb.00708.
  Suche: `"Is harvest size a valid indirect measure of abundance" Fukasawa 2020` · Kennung: `fukasawa-2020-strecke-als-abundanzmass`
- **Gadot, Tomer; Istrate, Ștefan; Kim, Hyungwon; Morris, Dan; Beery, Sara; Birch, Tanya; Ahumada, Jorge (2024):** To crop or not to crop: Comparing whole-image and cropped classification on a large dataset of camera trap images. *IET Computer Vision* 18(8): 1193–1208.
  DOI [10.1049/cvi2.12318](<https://doi.org/10.1049/cvi2.12318>) · ISSN 1751-9632 · Fundort <https://doi.org/10.1049/cvi2.12318>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY 4.0), Verlagsseite beim automatischen Abruf hinter einer Browserprüfung). Wofür: Einzige Quelle für Genauigkeitswerte von SpeciesNet (Google), das im Repository selbst keine Werte nennt.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1049/cvi2.12318.
  Suche: `"To crop or not to crop" camera trap Gadot 2024 IET Computer Vision` · Kennung: `gadot-2024-speciesnet-crop-classification`
- **Gethöffer, F. (2005):** Reproduktionsparameter und Saisonalität der Fortpflanzung des Wildschweins (Sus scrofa) in drei Untersuchungsgebieten Deutschlands. Dissertation.
  Hindernis: frei, von Hand abrufbar (Hochschulserver sperrt automatische Abrufe; freie Fassung nicht geprüft.). Wofür: Rohwerte zur Fortpflanzung nach Alter und Gebiet.
  Nachweis: teilweise bestätigt – Literaturverzeichnis von Keuling u. a. 2014, https://www.biologie.uni-bonn.de/biob/de/biob/biob-ii/forschung/dr-joerg-bruen/medien/swmn_ab_final.pdf.
  Suche: `"Reproduktionsparameter und Saisonalität der Fortpflanzung des Wildschweins (Sus scrofa) in drei Untersuchungsgebieten Deutschlands" Gethöffer 2005` · Kennung: `gethoeffer-2005-diss-reproduktion-wildschwein`
- **Girompaire, Lionel; Ballon, Philippe (1992):** Conséquences de l’écorçage du cerf élaphe dans le massif des Vosges alsaciennes. *Revue Forestière Française* 44(6): 501–511.
  DOI [10.4267/2042/26354](<https://doi.org/10.4267/2042/26354>) · freie Fassung <https://hal.science/hal-03443809/document>
  Hindernis: frei, von Hand abrufbar (Frei bei HAL.). Wofür: Wundgrößen und gefährdetes Alter von Fichte, Kiefer und Douglasie.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.4267/2042/26354 und Deckblatt bei HAL.
  Suche: `"Conséquences de l’écorçage du cerf élaphe dans le massif des Vosges alsaciennes" Girompaire 1992` · Kennung: `girompaire-ballon-1992-vosges`
- **Hofmeester, Tim R.; Rowcliffe, J. Marcus; Jansen, Patrick A. (2017):** A simple method for estimating the effective detection distance of camera traps. *Remote Sensing in Ecology and Conservation* 3(2): 81–89.
  DOI [10.1002/rse2.25](<https://doi.org/10.1002/rse2.25>) · ISSN 2056-3485 · Fundort <https://doi.org/10.1002/rse2.25> · freie Fassung <https://zslpublications.onlinelibrary.wiley.com/doi/pdfdirect/10.1002/rse2.25>
  Hindernis: frei, von Hand abrufbar (Verlagsseite (Wiley) und Repositorien mit Cloudflare-Prüfung („Just a moment“); nicht umgangen; Fassung bei WUR ebenfalls hinter Cloudflare). Wofür: Wirksame Erfassungsdistanz je Art in Abhängigkeit von Körpergröße und Lebensraum (Zahlenwerte für Auslöseweite), für die Spielregel Kameraradius je Wildart.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1002/rse2.25.
  Anmerkung: Crossref nennt als Erscheinungsdatum 2016 (online), Band 3 von 2017.
  Suche: `"A simple method for estimating the effective detection distance of camera traps" Hofmeester` · Kennung: `hofmeester-2017-wirksame-erfassungsdistanz`
- **Isomursu, Marja; Koivusaari, Juhani; Stjernberg, Torsten; Hirvelä-Koski, Varpu; Venäläinen, Eija-Riitta (2018):** Lead poisoning and other human-related factors cause significant mortality in white-tailed eagles. *Ambio* 47(8): 858–868.
  DOI [10.1007/s13280-018-1052-9](<https://doi.org/10.1007/s13280-018-1052-9>) · ISSN 0044-7447 · Fundort <https://doi.org/10.1007/s13280-018-1052-9> · freie Fassung <https://pmc.ncbi.nlm.nih.gov/articles/PMC6230332/>
  Hindernis: frei, von Hand abrufbar (frei in PMC; automatischer Abruf durch reCAPTCHA gesperrt, Europe-PMC-Volltext nicht verfügbar; nicht umgangen). Wofür: Neuere Vergleichszahl (Finnland) zum Anteil der Bleivergiftung an den Todesursachen des Seeadlers; Abgleich mit 23 % aus krone-2009.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s13280-018-1052-9.
  Suche: `"Lead poisoning and other human-related factors cause significant mortality in white-tailed eagles"` · Kennung: `isomursu-2018-seeadler-blei-todesursachen`
- **Jacobs, Caitlin E.; Ausband, David E. (2018):** An evaluation of camera trap performance – What are we missing and does deployment height matter? *Remote Sensing in Ecology and Conservation* 4(4): 352–360.
  DOI [10.1002/rse2.81](<https://doi.org/10.1002/rse2.81>) · ISSN 2056-3485 · Fundort <https://doi.org/10.1002/rse2.81>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY-NC-ND 4.0), Verlagsseite beim automatischen Abruf hinter einer Browserprüfung). Wofür: Anteil der vorbeiziehenden Tiere, die eine Kamera tatsächlich auslösen, und Einfluss der Montagehöhe; für eine Fehlerquote 'Tier da, aber kein Bild'.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1002/rse2.81.
  Suche: `"An evaluation of camera trap performance" Jacobs Ausband 2018` · Kennung: `jacobs-2018-kamerafallen-leistung-hoehe`
- **Jayakody, Sevvandi; Sibbald, Angela M.; Gordon, Iain J.; Lambin, Xavier (2008):** Red deer Cervus elephus vigilance behaviour differs with habitat and type of human disturbance. *Wildlife Biology* 14(1): 81–91.
  DOI [10.2981/0909-6396(2008)14\[81:RDCEVB\]2.0.CO;2](<https://doi.org/10.2981/0909-6396(2008)14[81:RDCEVB]2.0.CO;2>) · Fundort <https://doi.org/10.2981/0909-6396(2008)14[81:RDCEVB]2.0.CO;2>
  Hindernis: frei, von Hand abrufbar (Wildlife Biology ist seit Langem frei zugänglich; die Plattform BioOne verweigert aber den automatischen Abruf (Bot-Schutz). Lizenz in Crossref nicht angegeben.). Wofür: Wachsamkeit und Reaktion von Rotwild auf Wanderer, Fahrzeuge und andere Störquellen nach Habitattyp (Schottland). Ergänzt meisingset-2022 und sibbald-2011 um Werte für unterschiedliche Störungsarten, besonders Fahrzeuge.
  Nachweis: verifiziert – Crossref-Suche https://api.crossref.org/works/10.2981/0909-6396(2008)14[81:rdcevb]2.0.co;2 (Titel, Autoren, Band, Heft, Seiten).
  Anmerkung: Schreibfehler „elephus“ steht so im Originaltitel.
  Suche: `"Red deer Cervus elephus vigilance behaviour differs with habitat and type of human disturbance" Jayakody 2008` · Kennung: `jayakody-2008-rotwild-wachsamkeit-stoerung`
- **Kanton St. Gallen (2020):** Handbuch Wildschadenverhütungsmassnahmen.
  Hindernis: frei, von Hand abrufbar (Server sg.ch antwortete auf automatische Abrufe nicht (Zeitüberschreitung); von Hand versuchen). Wofür: Kosten und Haltbarkeiten von Einzelschutzmitteln aus Schweizer Praxis, Ergänzung zu Zürcher Wald 2014 und Aargau 2025.
  Nachweis: unbestätigt.
  Anmerkung: Titel und Jahr nur aus Suchtreffer. Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.
  Suche: `St. Gallen "Handbuch Wildschadenverhütungsmassnahmen" 2020` · Kennung: `sg-2020-handbuch-wildschadenverhuetung`
- **Katona, Krisztián; Gál-Bélteki, Anikó; Terhes, Attila; Bartucz, Kálmán; Szemethy, László (2014):** How important is supplementary feed in the winter diet of red deer? A test in Hungary. *Wildlife Biology* 20(6): 326–334.
  DOI [10.2981/wlb.00053](<https://doi.org/10.2981/wlb.00053>) · ISSN 1903-220X · Fundort <https://doi.org/10.2981/wlb.00053> · freie Fassung <https://onlinelibrary.wiley.com/doi/pdfdirect/10.2981/wlb.00053>
  Hindernis: frei, von Hand abrufbar (OpenAlex: gold; nicht automatisch abgerufen (Verlagsseite sperrt automatische Abrufe mit HTTP 403)). Wofür: Anteil des Ergänzungsfutters an der Winternahrung von Rotwild in Mitteleuropa (Kotanalyse); Kalibrierung, wie viel natürliche Äsung trotz Fütterung genutzt wird.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2981/wlb.00053.
  Suche: `"How important is supplementary feed in the winter diet of red deer"` · Kennung: `katona-2014-ergaenzungsfutter-rotwild-ungarn`
- **Kupferschmid, Andrea D.; Wasem, Ulrich; Bugmann, Harald (2015):** Browsing regime and growth response of Abies alba saplings planted along light gradients. *European Journal of Forest Research* 134(1): 75–87.
  DOI [10.1007/s10342-014-0834-2](<https://doi.org/10.1007/s10342-014-0834-2>) · ISSN 1612-4669 · Fundort <https://doi.org/10.1007/s10342-014-0834-2> · freie Fassung <https://doc.rero.ch/record/331558>
  Hindernis: frei, von Hand abrufbar (Volltext im Repositorium RERO DOC (doc.rero.ch/record/331558) gemeldet, Abruf scheiterte (HTTP 503)). Wofür: Reaktion junger Tannen auf Verbiss bei unterschiedlichem Lichtangebot.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10342-014-0834-2.
  Anmerkung: Freie Fassung laut Suchmaschinentreffer als Verlags-PDF bei RERO DOC; nicht selbst geöffnet.
  Suche: `"Browsing regime and growth response of Abies alba saplings planted along light gradients" Kupferschmid 2015` · Kennung: `kupferschmid-2015-tanne-lichtgradient`
- **LANUV Nordrhein-Westfalen (o. J.):** Waldentwicklung und Nahrungspräferenzen des Damwildes.
  freie Fassung <https://www.lanuv.nrw.de/fileadmin/lanuv/natur/jagd/Waldentwicklung_und_Nahrugspr%C3%A4ferenzen_des_Damwildes.pdf>
  Hindernis: frei, von Hand abrufbar. Wofür: Mögliche Mengenangaben zu Damwildschäle.
  Nachweis: teilweise bestätigt – Suchmaschinentreffer; Server antwortete beim Abruf nicht.
  Suche: `"Waldentwicklung und Nahrungspräferenzen des Damwildes" LANUV Nordrhein-Westfalen None` · Kennung: `lanuv-damwild-waldentwicklung-nahrung`
- **MacKenzie, Darryl I.; Nichols, James D.; Lachman, Gideon B.; Droege, Sam; Royle, J. Andrew; Langtimm, Catherine A. (2002):** Estimating site occupancy rates when detection probabilities are less than one. *Ecology* 83(8): 2248–2255.
  DOI [10.1890/0012-9658(2002)083\[2248:ESORWD\]2.0.CO;2](<https://doi.org/10.1890/0012-9658(2002)083[2248:ESORWD]2.0.CO;2>) · ISSN 0012-9658 · Fundort <https://doi.org/10.1890/0012-9658(2002)083[2248:ESORWD]2.0.CO;2>
  Hindernis: frei, von Hand abrufbar (Verlag (Wiley/ESA) hinter Cloudflare; eine archivierte USGS-Kopie existiert nur in einem Webarchiv und wurde als Spiegel nicht genutzt). Wofür: Grundlage der Besetzungsmodelle (Occupancy): Anteil besetzter Standorte bei unvollständiger Erfassung; Annahmen und Grenzen gegenüber Dichteschätzungen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1890%2F0012-9658%282002%29083%5B2248%3AESORWD%5D2.0.CO%3B2; USGS-Nachweis https://pubs.usgs.gov/publication/5224176.
  Suche: `"Estimating site occupancy rates when detection probabilities are less than one" MacKenzie 2002` · Kennung: `mackenzie-2002-besetzungsmodell`
- **Maier, Markus; Maier, Leonard P. N.; Hackl, Simon; Eckermann, Nathalie J.; Maffulli, Nicola; Barapatre, Nirav; Schmitz, Christoph (2026):** At Times, Hunters Should Beware. Trauma from Wild Boar Encounters During Hunting: A Nationwide Survey in Germany with a Systematic Literature Review. Preprints.org.
  DOI [10.20944/preprints202601.1661.v2](<https://doi.org/10.20944/preprints202601.1661.v2>) · Fundort <https://www.preprints.org/manuscript/202601.1661>
  Hindernis: frei, von Hand abrufbar (Preprint unter CC BY 4.0 (laut Crossref), Seite und PDF hinter einer automatischen Zugangsprüfung; nicht umgangen.). Wofür: Einzige gefundene deutsche Erhebung zu Verletzungen von Jägern durch Wildschweine (101 Fälle): Anteil nach Jagdsituation (Nachsuche, Drückjagd), Schwere, Hundeführer als Risikogruppe – für Unfallrisiko je Jagdart und Nachsuche im Spiel.
  Nachweis: verifiziert – Crossref, https://api.crossref.org/works/10.20944/preprints202601.1661.v2 (Version 2 vom 25.02.2026; Version 1 vom 23.01.2026 mit anderem Titel).
  Anmerkung: Nicht begutachteter Preprint; nach Zusammenfassung meist erfahrene Hundeführer bei Nachsuchen auf kurze Distanz, Verletzungen vor allem an den Beinen (nur aus Suchtreffern, nicht gelesen).
  Suche: `"Trauma from Wild Boar Encounters During Hunting" Maier Schmitz preprint` · Kennung: `maier-2026-wildschwein-verletzungen-jaeger`
- **Massei, Giovanna; Roy, Sugoto S.; Bunting, Richard (2011):** Too many hogs? A review of methods to mitigate impact by wild boar and feral hogs. *Human–Wildlife Interactions* 5(1).
  DOI [10.26077/aeda-p853](<https://doi.org/10.26077/aeda-p853>) · freie Fassung <https://digitalcommons.usu.edu/context/hwi/article/1254/viewcontent/MasseiEtAlSpring2011.pdf>
  Hindernis: frei, von Hand abrufbar (frei (DOAJ), automatischer Abruf lieferte Cloudflare-Prüfseite). Wofür: Übersicht über Abwehrmethoden inkl. Ablenkfütterung und Kirrung mit Wirksamkeitsangaben.
  Nachweis: verifiziert – https://api.openalex.org/works/W2596598393.
  Anmerkung: Seitenzahlen nicht geprüft (OpenAlex nennt nur Startseite 10).
  Suche: `"Too many hogs" Massei 2011 Human-Wildlife Interactions` · Kennung: `massei-2011-methoden-wildschweinschaeden`
- **Mysterud, Atle (2010):** Still walking on the wild side? Management actions as steps towards ‘semi-domestication’ of hunted ungulates. *Journal of Applied Ecology* 47(4): 920–925.
  DOI [10.1111/j.1365-2664.2010.01836.x](<https://doi.org/10.1111/j.1365-2664.2010.01836.x>) · ISSN 0021-8901 · Fundort <https://doi.org/10.1111/j.1365-2664.2010.01836.x> · freie Fassung <https://onlinelibrary.wiley.com/doi/pdfdirect/10.1111/j.1365-2664.2010.01836.x>
  Hindernis: frei, von Hand abrufbar (OpenAlex: bronze; automatischer Abruf HTTP 403 (Bot-Schutz), nicht umgangen). Wofür: Einordnung von Fütterung, Wintergatter und selektiver Bejagung als Schritte zur Halbdomestikation; Argumentationsrahmen für Beraterfiguren und Lager.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1365-2664.2010.01836.x.
  Suche: `"Still walking on the wild side" Mysterud 2010` · Kennung: `mysterud-2010-halbdomestikation-huftiere`
- **Nakashima, Yoshihiro; Fukasawa, Keita; Samejima, Hiromitsu (2018):** Estimating animal density without individual recognition using information derivable exclusively from camera traps. *Journal of Applied Ecology* 55(2): 735–744.
  DOI [10.1111/1365-2664.13059](<https://doi.org/10.1111/1365-2664.13059>) · ISSN 0021-8901 · Fundort <https://doi.org/10.1111/1365-2664.13059> · freie Fassung <https://besjournals.onlinelibrary.wiley.com/doi/pdfdirect/10.1111/1365-2664.13059>
  Hindernis: frei, von Hand abrufbar (Verlagsseite (Wiley) und Repositorien mit Cloudflare-Prüfung („Just a moment“); nicht umgangen; Fassung bei IGES ebenfalls hinter Cloudflare). Wofür: REST-Modell (Verweildauer im Erfassungsbereich statt Laufgeschwindigkeit): Annahmen, Eingaben, Vergleich mit REM.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/1365-2664.13059.
  Suche: `"Estimating animal density without individual recognition using information derivable exclusively from camera traps" Nakashima` · Kennung: `nakashima-2018-rest-modell`
- **Oja, Ragne (2017):** Consequences of supplementary feeding of wild boar – concern for ground-nesting birds and endoparasite infection. Dissertation, Universität Tartu.
  freie Fassung <http://hdl.handle.net/10062/57026>
  Hindernis: frei, von Hand abrufbar (Repositorium dspace.ut.ee am 21.12.2026 nicht erreichbar (Zeitüberschreitung bei zwei Abrufen)). Wofür: Zusammenfassung der estnischen Fütterungsstudien inkl. Oja 2014 (Winterhärte vs. Fütterung) und Parasiten an Futterstellen.
  Nachweis: teilweise bestätigt – OpenAlex-Suche (Landing page http://hdl.handle.net/10062/57026).
  Suche: `Oja 2017 "Consequences of supplementary feeding of wild boar" Tartu` · Kennung: `oja-2017-fuetterung-bodenbrueter-diss`
- **Pellikka, Jani; Rita, Hannu; Lindén, Harto (2005):** Monitoring wildlife richness – Finnish applications based on wildlife triangle censuses. *Annales Zoologici Fennici* 42: 123–134.
  Hindernis: frei, von Hand abrufbar (frühere freie Adresse annzool.net/PDF/anzf42/anzf42-123.pdf liefert 404; Luke-Repositorium verlangt Anmeldung). Wofür: Aufwand und Organisation der finnischen Schneefährten-Dreiecke (Freiwillige, Zahl der Dreiecke); Ergänzung zu luke-2026-wildlife-triangle-schneespur.
  Nachweis: teilweise bestätigt – Suchtreffer mit Titel, Autoren, Band und Seiten (Websuche 21.12.2026); in Crossref nicht gefunden.
  Suche: `"Monitoring wildlife richness" Pellikka Rita Lindén 2005 Annales Zoologici Fennici` · Kennung: `pellikka-2005-wildlife-triangle-finnland`
- **Rovero, Francesco; Zimmermann, Fridolin; Berzi, Duccio; Meek, Paul D. (2013):** "Which camera trap type and how many do I need?" A review of camera features and study designs for a range of wildlife research applications. *Hystrix, the Italian Journal of Mammalogy* 24(2): 148–156.
  DOI [10.4404/hystrix-24.2-8789](<https://doi.org/10.4404/hystrix-24.2-8789>) · Fundort <https://doi.org/10.4404/hystrix-24.2-8789>
  Hindernis: frei, von Hand abrufbar (Open Access (laut OpenAlex CC BY-NC); Zeitschriftenseite antwortete beim Abruf nicht (Zeitüberschreitung), Repositoriumskopie (UNE) lieferte statt PDF eine Webseite). Wofür: Übersicht zu Kameratypen (Blitzart, Auslösezeit) und nötiger Kamerazahl je Fragestellung, mit Mitautor von KORA; ergänzt den WWF-Leitfaden.
  Nachweis: verifiziert – OpenAlex https://api.openalex.org/works/doi:10.4404/hystrix-24.2-8789; DOI-Auflösung https://doi.org/10.4404/hystrix-24.2-8789.
  Anmerkung: Eine ältere DOI-Form 10.4404/hystrix-24.2-6316 löst nicht auf.
  Suche: `"Which camera trap type and how many do I need" Rovero Zimmermann Berzi Meek 2013 Hystrix` · Kennung: `rovero-2013-kamerafallen-typ-anzahl`
- **Rowcliffe, J. Marcus; Kays, Roland; Kranstauber, Bart; Carbone, Chris; Jansen, Patrick A. (2014):** Quantifying levels of animal activity using camera trap data. *Methods in Ecology and Evolution* 5(11): 1170–1179.
  DOI [10.1111/2041-210X.12278](<https://doi.org/10.1111/2041-210X.12278>) · ISSN 2041-210X · Fundort <https://doi.org/10.1111/2041-210X.12278> · freie Fassung <https://besjournals.onlinelibrary.wiley.com/doi/pdfdirect/10.1111/2041-210X.12278>
  Hindernis: frei, von Hand abrufbar (Verlagsseite (Wiley) und Repositorien mit Cloudflare-Prüfung („Just a moment“); nicht umgangen). Wofür: Schätzung des Aktivitätsanteils aus Aufnahmezeiten, Eingangsgröße für REM und Kamerafallen-Distanzstichprobe; Genauigkeit gegenüber Telemetrie.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/2041-210X.12278.
  Suche: `"Quantifying levels of animal activity using camera trap data" Rowcliffe` · Kennung: `rowcliffe-2014-aktivitaet-kamerafallen`
- **Santilli, Francesco; Mazzoni della Stella, Roberto; Meriggi, Alberto (2025):** Comparative evaluation of infrared thermography and spotlight counts for European hare surveys in farmland habitats. *Journal of Vertebrate Biology* 74: 25016.
  DOI [10.25225/jvb.25016](<https://doi.org/10.25225/jvb.25016>) · ISSN 2694-7684
  Hindernis: frei, von Hand abrufbar (Laut OpenAlex Open Access (BioOne-PDF); am 21.12.2026 lieferte BioOne eine Bot-Prüfseite. Nicht umgangen.). Wofür: Aktueller Vergleich Wärmebild gegen Scheinwerfer bei der Feldhasenzählung; Methodenvorbild für den Aufschlag der Wärmebildzählung gegenüber dem Scheinwerfer.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.25225/jvb.25016.
  Suche: `"Comparative evaluation of infrared thermography and spotlight counts for European hare" Santilli 2025` · Kennung: `santilli-2025-waermebild-scheinwerfer-feldhase`
- **Servanty, Sabrina; Gaillard, Jean-Michel; Toïgo, Carole; Brandt, Serge; Baubet, Éric (2009):** Pulsed resources and climate-induced variation in the reproductive traits of wild boar under high hunting pressure. *Journal of Animal Ecology* 78(6): 1278–1290.
  DOI [10.1111/j.1365-2656.2009.01579.x](<https://doi.org/10.1111/j.1365-2656.2009.01579.x>) · freie Fassung <https://onlinelibrary.wiley.com/doi/pdfdirect/10.1111/j.1365-2656.2009.01579.x>
  Hindernis: frei, von Hand abrufbar (Verlagsfassung frei (bronze), automatischer Abruf lieferte Cloudflare-Prüfseite). Wofür: Schwellenmasse für Erstbrunft (27–33 kg) und Abhängigkeit der Rauschebereitschaft von Mast und Klima; Grundlage für Fortpflanzung in Abhängigkeit vom Futter.
  Nachweis: verifiziert – https://api.openalex.org/works/W2049839416.
  Suche: `"Pulsed resources and climate-induced variation in the reproductive traits of wild boar" Servanty 2009` · Kennung: `servanty-2009-mast-fortpflanzung`
- **Simon, J.; Kolář, C. (2001):** Economic evaluation of bark stripping by red deer on the basis of analysis on a time growth series of spruce stands in the Hrubý Jeseník Mts. *Journal of Forest Science* 47(9): 402–409.
  freie Fassung <https://jfs.agriculturejournals.cz/contents/jfs/2001/09.pdf>
  Hindernis: frei, von Hand abrufbar (Im frei abrufbaren Gesamtheft 9/2001 der Zeitschrift.). Wofür: Wertverlust (Erlösminderung) geschälter Fichtenbestände.
  Nachweis: verifiziert – Gesamtheft Journal of Forest Science 47 (9), Beitrag S. 402–409 gesehen.
  Anmerkung: Vornamen nicht ermittelt; Titel und Zusammenfassung englisch, Sprache des Haupttexts nicht geprüft.
  Suche: `Simon Kolář 2001 "bark stripping by red deer" "Hrubý Jeseník" Journal of Forest Science 47` · Kennung: `simon-2001-schaele-oekonomie-jesenik`
- **Stehr, Ferdinand Paul; Baur, Sophie; Peters, Wibke; König, Andreas (2025):** Deriving birth timing of roe deer fawns from body measurements to limit mowing mortality. *Wildlife Biology* 2025(4): e01268.
  DOI [10.1002/wlb3.01268](<https://doi.org/10.1002/wlb3.01268>) · Fundort <https://doi.org/10.1002/wlb3.01268>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY 3.0 laut Crossref); Verlagsseite beim automatischen Abruf durch Zugangsprüfung gesperrt, nicht umgangen). Wofür: Setzzeitverteilung der Rehkitze in Bayern gegen Mahdtermine; Zeitfenster des Spielereignisses Kitzrettung.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1002/wlb3.01268.
  Suche: `"Deriving birth timing of roe deer fawns from body measurements"` · Kennung: `stehr-2025-setzzeitpunkt-kitze-maehtod`
- **Sullivan, J. D.; Ditchkoff, S. S.; Collier, B. A.; Ruth, C. R.; Raglin, J. B. (2018):** Recognizing the danger zone: response of female white-tailed deer to discrete hunting events. *Wildlife Biology*.
  DOI [10.2981/wlb.00455](<https://doi.org/10.2981/wlb.00455>)
  Hindernis: frei, von Hand abrufbar (Zeitschriftenportal sperrt automatische Abrufe; im Browser frei.). Wofür: Begutachtete Fassung der Masterarbeit; Dauer der Meidung am Hochsitz und richtige Vertrauensbereiche.
  Nachweis: teilweise bestätigt – https://doi.org/10.2981/wlb.00455.
  Suche: `"Recognizing the danger zone: response of female white-tailed deer to discrete hunting events"` · Kennung: `sullivan-2018-danger-zone`
- **Sunde, Peter; Olesen, Carsten R.; Madsen, Torben L.; Haugaard, Lars (2009):** Behavioural Responses of GPS-Collared Female Red Deer Cervus elaphus to Driven Hunts. *Wildlife Biology* 15(4): 454–460.
  DOI [10.2981/09-012](<https://doi.org/10.2981/09-012>) · ISSN 1903-220X · Fundort <https://doi.org/10.2981/09-012>
  Hindernis: frei, von Hand abrufbar (BioOne mit Bot-Schutz, nicht umgangen). Wofür: Rotwild-Alttiere bei 21 Drückjagden in Dänemark: Anteil Verlassen des Streifgebiets, Fluchtstrecke, Abwesenheitsdauer (laut Katalogeinträgen 53 %, ca. 4 km, ca. 6 Tage – ungeprüft).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2981/09-012.
  Suche: `"Behavioural Responses of GPS-Collared Female Red Deer" Sunde 2009` · Kennung: `sunde-2009-rotwild-drueckjagd-gps`
- **Thüringer Ministerium (oberste Jagdbehörde) (2024):** Jagdstrecke Thüringen Jagdjahr 2023/2024.
  Hindernis: frei, von Hand abrufbar (Landesportal thueringen.de mit Captcha (Link11)). Wofür: Amtliche Strecken aller Schalenwildarten, besonders Schwarz-, Dam- und Muffelwild.
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel; genaue Bezeichnung und Fundstelle nicht ermittelt (Ministeriumsseiten hinter Captcha, Websuche ohne Treffer). Bis 2024 TMIL, seit 2025 TMUENF zuständig. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.
  Suche: `Jagdstrecke Thüringen 2023/2024 Ministerium Streckenliste Schalenwild` · Kennung: `thueringen-2024-jagdstrecke-2023-24`
- **Thüringer Ministerium für Umwelt, Energie, Naturschutz und Forsten (TMUENF) (2025):** Jagdstrecke Thüringen Jagdjahr 2024/2025.
  Hindernis: frei, von Hand abrufbar (Landesportal thueringen.de mit Captcha (Link11)). Wofür: Amtliche Strecken aller Schalenwildarten, besonders Schwarz-, Dam- und Muffelwild.
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel; Fundstelle nicht ermittelt (Captcha). Bundesweite Länderzahlen als Ersatz im Steckbrief djv-2026-jahresstrecken-laender. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.
  Suche: `Jagdstrecke Thüringen 2024/2025 TMUENF Streckenliste Schalenwild` · Kennung: `thueringen-2025-jagdstrecke-2024-25`
- **Underwood, Fiona M.; Recchia, David; Hutchinson, Charles; Harrower, Ben (2026):** NatureScot Research Report 1410 – Assessment of deer survey methods. NatureScot.
  freie Fassung <https://www.nature.scot/doc/naturescot-research-report-1410-assessment-deer-survey-methods>
  Hindernis: frei, von Hand abrufbar (Frei als Webseite; am 25.12.2026 ohne Sperre abrufbar.). Wofür: Aktueller amtlicher Vergleich britischer Rotwild-Zählverfahren (Boden-, Hubschrauber-, Wärmebildzählung) mit Kosten und Präzision.
  Nachweis: teilweise bestätigt – Berichtsseite bei nature.scot (Titel gesehen); Autoren und Jahr aus der Zitierempfehlung laut Suchauszug.
  Suche: `"Research Report 1410" "Assessment of deer survey methods" NatureScot` · Kennung: `naturescot-rr1410-deer-survey-methods`
- **Wilmers, Christopher C.; Stahler, Daniel R.; Crabtree, Robert L.; Smith, Douglas W.; Getz, Wayne M. (2003):** Resource dispersion and consumer dominance: scavenging at wolf- and hunter-killed carcasses in Greater Yellowstone, USA. *Ecology Letters* 6(11): 996–1003.
  DOI [10.1046/j.1461-0248.2003.00522.x](<https://doi.org/10.1046/j.1461-0248.2003.00522.x>) · ISSN 1461-023X · Fundort <https://doi.org/10.1046/j.1461-0248.2003.00522.x> · freie Fassung <https://escholarship.org/content/qt4w12t8gz/qt4w12t8gz.pdf>
  Hindernis: frei, von Hand abrufbar (freie Fassung bei eScholarship; automatischer Abruf durch AWS-WAF-Challenge gesperrt, nicht umgangen). Wofür: Vergleich, welche Aasfresser an Wolfsrissen bzw. an gebündelt anfallenden Jagdresten dominieren (Kolkrabe, Adler, Kojote); Wirkung räumlich-zeitlich geballter Aufbrüche.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1046/j.1461-0248.2003.00522.x.
  Suche: `"scavenging at wolf- and hunter-killed carcasses" Wilmers 2003` · Kennung: `wilmers-2003-aasfresser-wolf-jagdreste`
- **Zweckverband Veterinär- und Lebensmittelüberwachung Jena–Saale-Holzland (2025):** Trichinenprobenahme durch den Jäger (Merkblatt Nr. 4).
  freie Fassung <https://zvl.jena.de/system/files/2025-03/4%20Trichinenprobenahme%20durch%20den%20J%C3%A4ger.pdf>
  Hindernis: frei, von Hand abrufbar (Die PDF-Adresse liefert automatischen Abrufen eine Seite mit Bot-Schutz statt der Datei; im Browser vermutlich frei.). Wofür: Thüringer Gebührensätze für Trichinenuntersuchung je Probe und für die Erlaubnis zur Probenahme durch Jäger (laut Suchmaschinen-Auszug 11 € je Probe und 20 € je Erlaubnis, nicht am Original geprüft) sowie Ablauf und Fristen bis zur Freigabe.
  Nachweis: teilweise bestätigt – Suchtreffer mit Dateiname und Ablageort (März 2025) auf https://zvl.jena.de; Inhalt nicht geöffnet.
  Anmerkung: Name der Körperschaft aus der Domain abgeleitet, nicht am Dokument geprüft.
  Suche: `zvl.jena.de "Trichinenprobenahme durch den Jäger"` · Kennung: `zvl-2025-trichinenprobenahme-jaeger`

### Wolf, Luchs, Muffelwild und weitere Wildarten

- **Anders, Ole; Middelhoff, Tomma Lilli (2021):** The development of the Harz lynx population. *CATnews*, Heft Special Issue 14: 24–28.
  freie Fassung <https://www.catsg.org/_files/ugd/7a07e2_2ef66269a9fc49f7929ad2473f6a1088.pdf>
  Hindernis: frei, von Hand abrufbar (Im frei abrufbaren Sonderheft 14 der CATnews.). Wofür: Primärquelle der 100-km-Grenze für reproduzierende Weibchen und der Abwanderungsdistanzen (FC-X10); Entwicklung der Harzer Population.
  Nachweis: verifiziert – Sonderheft CATnews SI 14 (2021), Beitrag S. 24–28 im Heft gesehen.
  Suche: `"The development of the Harz lynx population" Anders Middelhoff CATnews Special Issue 14 2021` · Kennung: `anders-middelhoff-2021-harz-lynx-population`
- **Bijl, Hanna; Schally, Gergely; Heltai, Miklós; Márton, Mihály; Bőti, Szilvia; Csányi, Sándor (2026):** Spatiotemporal Population Growth Patterns and Interactions Among Sympatric Central European Mesocarnivores. *Life* 16(2): 261.
  DOI [10.3390/life16020261](<https://doi.org/10.3390/life16020261>) · Fundort <https://doi.org/10.3390/life16020261> · freie Fassung <https://doi.org/10.3390/life16020261>
  Hindernis: frei, von Hand abrufbar (Es fehlt: der Volltext mit Modellen und Tabellen (Steckbrief bijl-2026-mesokarnivoren-goldschakal-ungarn beruht nur auf der Zusammenfassung). Open Access (CC BY 4.0) bei MDPI.). Wofür: Goldschakal, Fuchs und Dachs: Bestandsentwicklung und Wechselwirkungen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.3390/life16020261.
  Anmerkung: Steckbrief bijl-2026-mesokarnivoren-goldschakal-ungarn beruht nur auf der Zusammenfassung.
  Suche: `"Spatiotemporal Population Growth Patterns and Interactions Among Sympatric Central European Mesocarnivores" Bijl 2026` · Kennung: `bijl-2026-mesokarnivoren-goldschakal`
- **Bundesamt für Naturschutz (BfN) (2021):** Luchs – kommentierte Vorkommenskarte Deutschland, Monitoringjahr 2019/20.
  freie Fassung <https://www.bfn.de/sites/default/files/2021-04/2021_02_25_BfN_Luchs_kommentierte_Vorkommenskarte_bf.pdf>
  Hindernis: frei, von Hand abrufbar (Server antwortete beim Abruf nicht (Zeitüberschreitung bei zwei Versuchen)). Wofür: Bundesweite Bestandszahl und Trend der Luchsvorkommen 2019/20 als Vergleich zu 2022/23 (FC-X16); Bestandsangabe für den Harz, die die Genetikstudie zitiert.
  Nachweis: teilweise bestätigt – Suchauszug des PDF auf bfn.de mit Angaben zum Monitoringjahr 2019/2020 (25.12.2026); Datei selbst nicht gesehen.
  Anmerkung: Titel aus dem Dateinamen erschlossen.
  Suche: `BfN Luchs kommentierte Vorkommenskarte 2019/20 2021_02_25` · Kennung: `bfn-2021-luchs-kommentierte-vorkommenskarte`
- **Cayuela, Hugo; Olgun, Kurtuluş; Angelini, Claudio; Üzüm, Nazan; Peyronel, Olivier; Miaud, Claude; Avcı, Aziz; Lemaitre, Jean-François; Schmidt, Benedikt R. (2019):** Slow life-history strategies are associated with negligible actuarial senescence in western Palaearctic salamanders. *Proceedings of the Royal Society B: Biological Sciences* 286(1909): 20191498.
  DOI [10.1098/rspb.2019.1498](<https://doi.org/10.1098/rspb.2019.1498>) · Fundort <https://doi.org/10.1098/rspb.2019.1498> · freie Fassung <https://pmc.ncbi.nlm.nih.gov/articles/PMC6732381/>
  Hindernis: frei, von Hand abrufbar (Frei bei PubMed Central; automatischer Abruf durch reCAPTCHA abgewiesen, Verlagsseite 403.). Wofür: Lebensdauer und Sterblichkeit des Feuersalamanders.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1098/rspb.2019.1498.
  Suche: `Cayuela 2019 salamander negligible senescence` · Kennung: `cayuela-2019-salamander-seneszenz`
- **Douhard, Mathieu; Bonenfant, Christophe; Gaillard, Jean-Michel; Hamann, Jean-Luc; Garel, Mathieu; Michallet, Jacques; Klein, François (2013):** Roaring counts are not suitable for the monitoring of red deer Cervus elaphus population abundance. *Wildlife Biology* 19(1): 94–101.
  DOI [10.2981/12-037](<https://doi.org/10.2981/12-037>) · ISSN 1903-220X · Fundort <https://doi.org/10.2981/12-037>
  Hindernis: frei, von Hand abrufbar (laut OpenAlex frei (bronze), Verlagsseiten (Wiley, BioOne) antworteten beim Prüfabruf mit Zugangsprüfung bzw. 403). Wofür: Röhraktivität im Brunftverlauf und ihre Witterungs- und Dichteabhängigkeit in französischen Beständen; Zeitfenster der Rufjagd.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2981/12-037; OpenAlex https://api.openalex.org/works/doi:10.2981/12-037.
  Suche: `"Roaring counts are not suitable for the monitoring of red deer" Douhard 2013 Wildlife Biology` · Kennung: `douhard-2013-roehrzaehlung-rotwild`
- **Edelhoff, Hendrik; Zachos, Frank E.; Fickel, Jörns; Epps, Clinton W.; Balkenhol, Niko (2020):** Genetic analysis of red deer (Cervus elaphus) administrative management units in a human-dominated landscape. *Conservation Genetics* 21(2): 261–276.
  DOI [10.1007/s10592-020-01248-8](<https://doi.org/10.1007/s10592-020-01248-8>) · freie Fassung <https://doi.org/10.1007/s10592-020-01248-8>
  Hindernis: frei, von Hand abrufbar (Laut OpenAlex frei beim Verlag (Springer, hybrid); robots.txt des Verlags schließt automatische Abrufe aus.). Wofür: Genfluss und effektive Populationsgröße des Rotwilds in Schleswig-Holstein; Vergleich mit Thüringer Einstandsgebieten.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10592-020-01248-8.
  Anmerkung: Zuordnung über Autoren, Jahr und Untersuchungsgebiet Schleswig-Holstein; zitiert in ljv-sh-2022-rotwildmanagementplan, S. 20.
  Suche: `Edelhoff Zachos 2020 red deer Schleswig-Holstein genetic` · Kennung: `edelhoff-2020-rotwild-genetik-sh`
- **Greinwald, Konrad; Treuter, Ludwig; Baumann, Yassine; Marinovic, Anna (2025):** European bison debarking is species-specific and influenced by bark chemistry. *Forest Ecology and Management* 597: 123116.
  DOI [10.1016/j.foreco.2025.123116](<https://doi.org/10.1016/j.foreco.2025.123116>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2025.123116> · freie Fassung <https://doi.org/10.1016/j.foreco.2025.123116>
  Hindernis: frei, von Hand abrufbar (Open Access beim Verlag (laut OpenAlex CC BY), automatischer Abruf verweigert (HTTP 403)). Wofür: Primärquelle zur baumartenspezifischen Wisent-Schäle.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2025.123116.
  Suche: `"European bison debarking is species-specific and influenced by bark chemistry" Greinwald 2025 doi:10.1016/j.foreco.2025.123116` · Kennung: `greinwald-2025-wisent-schaele-rindenchemie`
- **Jędrzejewski, Włodzimierz; Schmidt, Krzysztof; Okarma, Henryk; Kowalczyk, Rafał (2002):** Movement pattern and home range use by the Eurasian lynx in Bialowieza Primeval Forest (Poland). *Annales Zoologici Fennici* 39: 29–41.
  ISSN 0003-455X · Fundort <https://www.sekj.org/PDF/anzf39/anzf39-029p.pdf> · freie Fassung <https://www.annzool.net/AnZF_allVolumes.php>
  Hindernis: frei, von Hand abrufbar (Laut Zeitschriftenseite sind PDF ab Band 15 (1978) über die Artikelsuche frei: https://www.annzool.net/AnZF_allVolumes.php. Die alte Dateiadresse lieferte am 25.12.2026 HTTP 404.). Wofür: Tagesstrecken, Geschwindigkeit und täglich genutzter Anteil des Streifgebiets des Luchses nach Jahreszeit und Riss; einzige bekannte Primärquelle zur Tagesstrecke des Luchses in Mitteleuropa.
  Nachweis: teilweise bestätigt – Suchtreffer mit Verlagsadresse https://www.sekj.org/PDF/anzf39/anzf39-029p.pdf; Crossref ohne DOI-Eintrag.
  Suche: `"Movement pattern and home range use by the Eurasian lynx" Annales Zoologici Fennici 39 2002` · Kennung: `jedrzejewski-2002-luchs-bewegung-bialowieza`
- **Kaczensky, Petra; Ranc, Nathan; Hatlauf, Jennifer; Payne, John C.; Acosta-Pankov, Ilya; Álvares, Francisco (2024):** Large carnivore distribution maps and population updates 2017 – 2022/23. IUCN/SSC Large Carnivore Initiative for Europe (LCIE) und Istituto di Ecologia Applicata (IEA), im Auftrag der Europäischen Kommission.
  Fundort <https://environment.ec.europa.eu/topics/nature-and-biodiversity/habitats-directive/large-carnivores/large-carnivore-populations-across-europe_en> · freie Fassung <https://environment.ec.europa.eu/topics/nature-and-biodiversity/habitats-directive/large-carnivores/large-carnivore-populations-across-europe_en>
  Hindernis: frei, von Hand abrufbar (Bericht frei auf den Seiten der EU-Kommission und bei NINA, nicht selbst abgerufen). Wofür: Verbreitung und Bestandsschätzung von Wolf und Luchs in Europa 2017–2022/23.
  Nachweis: teilweise bestätigt – DataCite (Begleitdatensatz) https://doi.org/10.5061/dryad.3xsj3txrc; Seite der EU-Kommission https://environment.ec.europa.eu/topics/nature-and-biodiversity/habitats-directive/large-carnivores/large-carnivore-populations-across-europe_en.
  Anmerkung: Bericht an die EU-Kommission (Vertrag 09.0201/2023/907799/SER/ENV.D.3, Aufgabe B.4), Fassung Juni 2024, später Version 1.1. Autorenliste hier nur die ersten sechs nach dem Dryad-Datensatz; vollständige Liste im Bericht. Zuordnung zu „Kaczensky u. a. (2024)“ aus dem Zweck (Habitat/Verbreitung) erschlossen.
  Suche: `"Large carnivore distribution maps and population updates 2017 – 2022/23" Kaczensky 2024` · Kennung: `kaczensky-2024-grossraubtiere-europa`
- **Karp, Denise; Gehr, Benedikt (2020):** Bad hare day: very low survival rate in brown hare leverets. *Wildlife Biology* 2020.
  DOI [10.2981/wlb.00645](<https://doi.org/10.2981/wlb.00645>)
  Hindernis: frei, von Hand abrufbar (Verlagsseite (Wildlife Biology) mit Bot-Schutz (Incapsula), automatisch nicht abrufbar; Zeitschrift ist Open Access). Wofür: Telemetrie-Überleben von Junghasen in der Schweiz (18 % nach einem Monat laut Sekundärzitat) als zweiter Wert neben Voigt & Siebert 2020 für die Junghasen-Sterblichkeit.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2981/wlb.00645.
  Suche: `"Bad hare day" Karp Gehr Wildlife Biology 2020 wlb.00645` · Kennung: `karp-2020-junghasen-schweiz`
- **Kauhala, Kaarina; Helle, Eero (1995):** Population ecology of the raccoon dog in Finland – a synthesis. *Wildlife Biology* 1(1): 3–9.
  DOI [10.2981/wlb.1995.004](<https://doi.org/10.2981/wlb.1995.004>) · ISSN 1903-220X · Fundort <https://doi.org/10.2981/wlb.1995.004>
  Hindernis: frei, von Hand abrufbar (Verlagsplattform BioOne hinter Bot-Schutz (Incapsula)). Wofür: Wurfgröße, Sterblichkeit und Dichte des Marderhunds als Kennzahlen für eine Bestandsgleichung.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2981/wlb.1995.004.
  Suche: `"Population ecology of the raccoon dog in Finland" Kauhala Helle 1995` · Kennung: `kauhala-1995-marderhund-populationsoekologie`
- **Kramer-Schadt, Stephanie; Wenzler, Moritz; Gras, Pierre; Knauer, Felix (2020):** Habitatmodellierung und Abschätzung der potenziellen Anzahl von Wolfsterritorien in Deutschland. Bundesamt für Naturschutz (BfN). Bonn: Bundesamt für Naturschutz. (BfN-Skripten 556).
  ISBN 978-3-89624-294-5 · URN urn:nbn:de:101:1-2020080512442018671803 · DNB <https://d-nb.info/1215226128> · Fundort <https://d-nb.info/1215226128> · freie Fassung <https://www.bfn.de/fileadmin/BfN/service/Dokumente/skripten/Skript556.pdf>
  Hindernis: frei, von Hand abrufbar (frei als PDF beim BfN und in der DNB). Wofür: Habitatmodell und mögliche Zahl der Wolfsterritorien in Deutschland (auch Thüringen).
  Nachweis: verifiziert – DNB https://d-nb.info/1215226128.
  Suche: `"Habitatmodellierung und Abschätzung der potenziellen Anzahl von Wolfsterritorien in Deutschland" BfN-Skripten 556` · Kennung: `kramer-schadt-2020-habitatmodell-wolf`
- **Linnell, John D. C.; Kovtun, Ekaterina; Rouart, Ive (2021):** Wolf attacks on humans: an update for 2002–2020. Trondheim: Norwegian Institute for Nature Research (NINA). (NINA Report 1944).
  ISBN 978-82-426-4721-4 · ISSN 1504-3312 · Fundort <https://hdl.handle.net/11250/2729772> · freie Fassung <https://hdl.handle.net/11250/2729772>
  Hindernis: frei, von Hand abrufbar (frei im Repositorium von NINA; Repositoriumsseite nur per Skript, PDF-Server verweigerte automatischen Abruf (HTTP 403)). Wofür: Originalzahlen zu Wolfsangriffen auf Menschen 2002–2020 statt der Verbandszusammenfassung.
  Nachweis: verifiziert – AGRIS (FAO) https://agris.fao.org/search/en/records/6748e5337625988a3721cfb8; Handle https://hdl.handle.net/11250/2729772.
  Anmerkung: Ort Trondheim laut Faktencheck-Bericht, nicht an maßgeblicher Stelle bestätigt.
  Suche: `"Wolf attacks on humans: an update for 2002–2020" Linnell NINA Report 1944` · Kennung: `linnell-2021-wolf-attacks-update`
- **Michler, Frank-Uwe Fritz (2018):** Säugetierkundliche Freilandforschung zur Populationsbiologie des Waschbären (Procyon lotor Linnaeus, 1758) in einem naturnahen Tieflandbuchenwald im Müritz-Nationalpark (Mecklenburg-Vorpommern). Dissertation, Technische Universität Dresden.
  URN urn:nbn:de:bsz:14-qucosa-229110 · DNB <https://d-nb.info/115468010X> · Fundort <https://d-nb.info/115468010X> · freie Fassung <https://nbn-resolving.org/urn:nbn:de:bsz:14-qucosa-229110>
  Hindernis: frei, von Hand abrufbar (frei auf Qucosa (SLUB Dresden)). Wofür: Populationsbiologie des Waschbären im Buchenwald: Raumnutzung, Dichte, Fortpflanzung.
  Nachweis: verifiziert – DNB https://d-nb.info/115468010X.
  Anmerkung: Online veröffentlicht 2018 (Qucosa); bisher als 2016 geführt (vermutlich Jahr der Promotion). Steckbrief michler-2016-waschbaer-populationsbiologie-mueritz beruht nur auf der Kurzfassung.
  Suche: `"Säugetierkundliche Freilandforschung zur Populationsbiologie des Waschbären" Michler` · Kennung: `michler-2018-waschbaer-populationsbiologie`
- **Molinari-Jobin, Anja; Molinari, Paolo; Breitenmoser-Würsten, Christine; Breitenmoser, Urs (2002):** Significance of lynx Lynx lynx predation for roe deer Capreolus capreolus and chamois Rupicapra rupicapra mortality in the Swiss Jura Mountains. *Wildlife Biology* 8(2): 109–115.
  DOI [10.2981/wlb.2002.015](<https://doi.org/10.2981/wlb.2002.015>) · ISSN 1903-220X
  Hindernis: frei, von Hand abrufbar (Zeitschrift frei zugänglich; der Verlagsserver (BioOne) zeigte beim Abruf eine Bot-Prüfung (Incapsula), die nicht umgangen wurde). Wofür: Anteil der Luchsbeute an der Sterblichkeit von Reh und Gämse bei hoher Luchsdichte; Primärbeleg zur Bejagbarkeit von Gamswild unter Luchseinfluss (FC-X14).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2981/wlb.2002.015.
  Suche: `"Significance of lynx Lynx lynx predation for roe deer" Molinari-Jobin 2002 Wildlife Biology` · Kennung: `molinari-jobin-2002-luchs-reh-gams-jura`
- **Nieszała, Angelika; Klich, Daniel; Perzanowski, Kajetan; Januszczak, Maciej; Wołoszyn-Gałęza, Aleksandra; Olech, Wanda (2022):** Debarking intensity of European bison in the Bieszczady Mountains in relation to forest habitat features. *Forest Ecology and Management* 508: 120057.
  DOI [10.1016/j.foreco.2022.120057](<https://doi.org/10.1016/j.foreco.2022.120057>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2022.120057> · freie Fassung <https://doi.org/10.1016/j.foreco.2022.120057>
  Hindernis: frei, von Hand abrufbar (Open Access beim Verlag (laut OpenAlex CC BY), automatischer Abruf verweigert (HTTP 403)). Wofür: Wisent-Schäle in Karpaten-Buchenwäldern (Polen) als Vergleich zum Rothaargebirge.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2022.120057.
  Anmerkung: Im Faktencheck als Lücke benannt („Wisent-Schäle in Polen, Bieszczady“), Werk erst bei der Nachprüfung gefunden.
  Suche: `"Debarking intensity of European bison in the Bieszczady Mountains in relation to forest habitat features" Nieszała 2022 doi:10.1016/j.foreco.2022.120057` · Kennung: `nieszala-2022-wisent-schaele-bieszczady`
- **Schantz, Anna V.; Dörge, Dorian D.; Peter, Norbert; Klimpel, Sven (2023):** The hidden threat: Exploring the parasite burden and feeding habits of invasive raccoon dogs (Nyctereutes procyonoides) in central Europe. *International Journal for Parasitology: Parasites and Wildlife* 22: 155–166.
  DOI [10.1016/j.ijppaw.2023.10.004](<https://doi.org/10.1016/j.ijppaw.2023.10.004>) · Fundort <https://doi.org/10.1016/j.ijppaw.2023.10.004> · freie Fassung <https://europepmc.org/article/PMC/PMC10585636>
  Hindernis: frei, von Hand abrufbar (Es fehlt: der Volltext mit Herkunft der Tiere, Jahreszeiten und Nahrungstabellen (Steckbrief schantz-2023-marderhund-nahrung-parasiten beruht nur auf der Zusammenfassung). Open Access (CC BY-NC-ND), automatischer Abruf scheiterte.). Wofür: Nahrung und Parasiten des Marderhunds in Deutschland.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.ijppaw.2023.10.004.
  Anmerkung: Steckbrief schantz-2023-marderhund-nahrung-parasiten beruht nur auf der Zusammenfassung.
  Suche: `"The hidden threat: Exploring the parasite burden and feeding habits of invasive raccoon dogs" Schantz 2023` · Kennung: `schantz-2023-marderhund-nahrung-parasiten`
- **Schröder, Felix; Oldorf, Melina A. P.; Heising, Kaja L. (2019):** Spatial relation between open landscapes and debarking hotspots by European bison (Bison bonasus) in the Rothaar Mountains. *European Bison Conservation Newsletter* 12: 5–16.
  Fundort <https://ojs.wisent.org/index.php/czasopismo/article/view/29> · freie Fassung <https://ojs.wisent.org/index.php/czasopismo/en/article/view/29/31>
  Hindernis: frei, von Hand abrufbar (CC BY 4.0; Artikelseite erreichbar, PDF-Download lieferte 404). Wofür: Lage der Schälschwerpunkte zu Fütterungen und Offenland im Rothaargebirge.
  Nachweis: verifiziert – Zeitschriftenseite https://ojs.wisent.org/index.php/czasopismo/article/view/29.
  Suche: `"Spatial relation between open landscapes and debarking hotspots by European bison (Bison bonasus) in the Rothaar Mountains" Schröder 2019 European Bison Conservation Newsletter` · Kennung: `schroeder-2019-wisent-schaele-rothaargebirge`
- **Sinsch, Ulrich (2024):** Environmental Drivers of Local Demography and Size Plasticity in Fire Salamanders (Salamandra salamandra). *Animals* 14(19): 2869.
  DOI [10.3390/ani14192869](<https://doi.org/10.3390/ani14192869>) · Fundort <https://doi.org/10.3390/ani14192869>
  Hindernis: frei, von Hand abrufbar (Open Access; automatischer Abruf über PMC durch Captcha gesperrt). Wofür: Alter, Geschlechtsreife und Höchstalter des Feuersalamanders aus Primärdaten.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.3390/ani14192869.
  Suche: `Sinsch 2024 fire salamander demography Animals` · Kennung: `sinsch-2024-feuersalamander-demografie`
- **Wening, Harald; Werner, Lynne; Waltert, Matthias; Port, Markus (2019):** Using camera traps to study the elusive European Wildcat Felis silvestris silvestris Schreber, 1777 (Carnivora: Felidae) in central Germany: what makes a good camera trapping site? *Journal of Threatened Taxa* 11(4): 13421–13431.
  DOI [10.11609/jott.4498.11.4.13421-13431](<https://doi.org/10.11609/jott.4498.11.4.13421-13431>) · ISSN 0974-7907 · Fundort <https://doi.org/10.11609/jott.4498.11.4.13421-13431> · freie Fassung <https://threatenedtaxa.org/index.php/JoTT/article/view/4498>
  Hindernis: frei, von Hand abrufbar (Verlagsserver antwortete auf den automatischen Abruf mit 403 Forbidden). Wofür: Göttinger Kamerafallenstudie zur Wildkatze in einem mitteldeutschen Mittelgebirgswald (25 Standorte): Eignung von Forstwegen als Standorte, Kosten von Genetik gegenüber Kamera.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.11609/jott.4498.11.4.13421-13431.
  Suche: `"Using camera traps to study the elusive European Wildcat" Wening 2019` · Kennung: `wening-2019-wildkatze-kamerastandorte`
- **Westekemper, Katharina (2022):** Impacts of landscape fragmentation on red deer (Cervus elaphus) and European wildcat (Felis silvestris silvestris): a nation-wide landscape genetic analysis. Dissertation, Georg-August-Universität Göttingen.
  URN urn:nbn:de:gbv:7-ediss-13992-0 · DNB <https://d-nb.info/1255847034> · Fundort <https://d-nb.info/1255847034> · freie Fassung <https://nbn-resolving.org/urn:nbn:de:gbv:7-ediss-13992-0>
  Hindernis: frei, von Hand abrufbar (frei auf eDiss Göttingen, automatischer Abruf früher abgewiesen). Wofür: Genetische Isolation von Rotwildvorkommen durch Zerschneidung (auch Thüringer Vorkommen).
  Nachweis: verifiziert – DNB https://d-nb.info/1255847034.
  Suche: `"Impacts of landscape fragmentation on red deer" Westekemper Dissertation Göttingen 2022` · Kennung: `westekemper-2022-landschaftsgenetik-rotwild`
- **Černe, Blaž; Hafner, Miran (2015):** Vplivi okoljskih dejavnikov na velikost skupin jelenjadi (Cervus elaphus L.) v vzhodnih Karavankah in Kamniško-Savinjskih Alpah: Impacts of environmental factors of red deer (Cervus elaphus L.) group size in the eastern Karavanke and the Kamnik Savinian Alps. *Gozdarski vestnik* 73(3): 155–169.
  ISSN 0017-2723 · URN URN:NBN:SI:DOC-RSVSZ6YI · Fundort <https://www.dlib.si/details/URN:NBN:SI:DOC-RSVSZ6YI>
  Hindernis: frei, von Hand abrufbar (Digitalisat in der Slowenischen Digitalen Bibliothek (dLib), Rechtehinweis „In Copyright“; der PDF-Link liefert beim automatischen Abruf nur eine HTML-Seite.). Wofür: 3 695 Rudelbeobachtungen von Rotwild in den Ostalpen: Rudelgrößen nach Jahreszeit und Rudeltyp (Kahlwild, Hirsche, gemischt) und Einflussgrößen (Äsung, Deckung, Dichte, Jagd). Liefert Rudelgrößen im Jahreslauf, die bisher fehlen.
  Nachweis: verifiziert – dLib-Metadaten https://dlib.si/URN:NBN:SI:DOC-RSVSZ6YI/EDM/JSON (Titel, Autoren, Band 73, Heft 3, S. 155–169, ISSN, Rechtehinweis).
  Anmerkung: Reihenfolge der Autoren in den dLib-Metadaten alphabetisch, im Artikel möglicherweise Hafner vor Černe; Kennung bei Bedarf anpassen.
  Suche: `"velikost skupin jelenjadi" Gozdarski vestnik 2015 Karavanke` · Kennung: `cerne-2015-rotwild-rudelgroesse-slowenien`

### Vögel, Klanglandschaft und akustisches Monitoring

- **Abrahams, C. (2019):** Comparison between lek counts and bioacoustic recording for monitoring Western Capercaillie.
  Hindernis: frei, von Hand abrufbar (Verlag und Hochschulrepositorium für den automatischen Abruf gesperrt). Wofür: Rufzeiten des Auerhahns aus Dauertonaufnahmen.
  Nachweis: teilweise bestätigt – Literaturverzeichnis in Ludwig u. a. 2023; Titel dort getrennt gesetzt, Ende nicht geprüft.
  Suche: `Abrahams 2019 lek counts bioacoustic recording capercaillie` · Kennung: `abrahams-2019-auerhuhn-bioakustik`
- **Bayerische Landesanstalt für Wald und Forstwirtschaft (2007):** Vogelmonitoring im bayerischen Staatswald (LWF Wissen 56), Ergebniskapitel. Freising. (LWF Wissen 56).
  Fundort <https://www.lwf.bayern.de/mam/cms04/service/dateien/w56-ergebnisse.pdf>
  Hindernis: frei, von Hand abrufbar (Kapitel-PDF lieferte beim Abruf 404; Zusammenfassungskapitel abrufbar). Wofür: Belegungsprozente von Vogelnistkästen im Wald nach Höhenlage und Bestandstyp.
  Nachweis: teilweise bestätigt – Zusammenfassungskapitel https://www.lwf.bayern.de/mam/cms04/service/dateien/w56-zusammenfassung.pdf.
  Suche: `"LWF Wissen 56" Vogelmonitoring Staatswald Nistkästen` · Kennung: `lwf-2007-wissen-56-ergebnisse`
- **Klaus, Siegfried; Hoffmann, Hartmuth; Reuß, Heinrich XII. Prinz (2009):** Haselhuhn Bonasa bonasia – Wiederansiedlung im Thüringer Frankenwald. *Ornithologischer Anzeiger* 48(1): 83–87.
  freie Fassung <https://www.zobodat.at/pdf/Anzeiger-Ornith-Ges-Bayerns_48_1_0083-0087.pdf>
  Hindernis: frei, von Hand abrufbar (frei bei Zobodat, automatischer Abruf mit 403 gesperrt). Wofür: Haselhuhn in Thüringen: Wiederansiedlung im Frankenwald, Lebensraum und Stimme.
  Nachweis: teilweise bestätigt – Zobodat-PDF https://www.zobodat.at/pdf/Anzeiger-Ornith-Ges-Bayerns_48_1_0083-0087.pdf (Kopfzeile „Ornithol. Anz., 48: 83-87“, über Suchmaschinen-Auszug); englischer Titel „Hazel Grouse Bonasa bonasia – reintroduction in the Thuringian Frankenwald (Germany)“.
  Anmerkung: Bisherige Angabe „Klaus (2009): Haselhuhn“ war unsicher; gewählt wurde die Thüringer Arbeit von 2009 mit S. Klaus als Erstautor. Deutscher Titel ist ein Arbeitstitel nach dem englischen Titel, am Original prüfen. Alternative: Wiesner, J. & Klaus, S. (2009): „Das Waldhuhn mit dem Goldhähnchengesang – Ost-West-Kooperation bei der Erforschung des Haselhuhns“, Osnabrücker Naturwissenschaftliche Mitteilungen 35: 171–178, frei: https://publikationen.ub.uni-frankfurt.de/files/22026/ONM_2009_Klaus_Haselhuhn.pdf (Autorenreihenfolge unbestätigt). Für Gesang und Habitat ferner Bergmann u. a. (1996): Die Haselhühner, Neue Brehm-Bücherei 77, 4. Aufl., ISBN 978-3-89432-499-5 (DNB 946147388).
  Suche: `Klaus Hoffmann Reuß 2009 Haselhuhn Frankenwald "Ornithologischer Anzeiger" 48: 83-87` · Kennung: `klaus-2009-haselhuhn-frankenwald`
- **Manzano-Rubio, Robert; Bota, Gerard; Brotons, Lluís; Soto-Largo, Eduardo; Pérez-Granados, Cristian (2022):** Low-cost open-source recorders and ready-to-use machine learning approaches provide effective monitoring of threatened species. *Ecological Informatics* 72: 101910.
  DOI [10.1016/j.ecoinf.2022.101910](<https://doi.org/10.1016/j.ecoinf.2022.101910>) · ISSN 1574-9541 · Fundort <https://doi.org/10.1016/j.ecoinf.2022.101910> · freie Fassung <https://www.sciencedirect.com/science/article/pii/S1574954122003600>
  Hindernis: frei, von Hand abrufbar (Open Access bei Elsevier). Wofür: Akustische Indizes und passives akustisches Monitoring: Aussagekraft (kostengünstige Rekorder und BirdNET).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.ecoinf.2022.101910; OpenAlex https://openalex.org/W4308782115.
  Suche: `"Low-cost open-source recorders and ready-to-use machine learning approaches provide effective monitoring of threatened species" Manzano-Rubio 2022` · Kennung: `manzano-rubio-2022-kostenguenstige-rekorder`
- **Pérez-Granados, Cristian (2023):** BirdNET: applications, performance, pitfalls and future opportunities. *Ibis* 165(3): 1068-1075.
  DOI [10.1111/ibi.13193](<https://doi.org/10.1111/ibi.13193>) · ISSN 0019-1019 · Fundort <https://doi.org/10.1111/ibi.13193> · freie Fassung <https://onlinelibrary.wiley.com/doi/10.1111/ibi.13193>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY-NC) bei Wiley; Verlagsseite sperrte den automatischen Abruf). Wofür: Validierung der automatischen Vogelstimmenerkennung (BirdNET).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/ibi.13193; OpenAlex https://openalex.org/W4322630137.
  Suche: `"BirdNET: applications, performance, pitfalls and future opportunities" Pérez-Granados 2023` · Kennung: `perez-granados-2023-birdnet-uebersicht`
- **Pérez-Granados, Cristian; Funosas, David; Morant, Jon; Marín Gómez, Oscar H.; Mendoza, Irene; Mohedano-Munoz, Miguel A.; Santamaría, Eduardo; Bastianelli, Giulia; Márquez-Rodríguez, Alba; Budka, Michał; Bota, Gerard; De la Peña-Rubio, José M.; García De La Morena, Eladio; Santa-Cruz, Manu; De la Nava, Pablo; Fernández-Tizón, Mario; Sánchez-Mateos, Hugo; Barrero, Adrián; Traba, Juan; Osiejuk, Tomasz S.; Hart, Patrick J.; Navine, Amanda K.; Montoya Muñoz, Andrés F.; De Araújo, Carlos B.; Rosa, Gabriel L. M.; Torres, Ingrid M. D.; Catalano, Ana L. C.; Simões, Cassio Rachid; Llusia, Diego; Morales, Manuel B.; Acebes, Pablo; Medina, Juan A.; Brown, Nicholas; Astaras, Christos; Karmiris, Ilias; Navarrete, Elizabeth; Cauchoix, Maxime; Barbaro, Luc; Arend, Dominik; Müeller, Sandra; González-García, Fernando; González-Romero, Alberto; Mammides, Christos; Pontikis, Michaelangelo; Jacuzzi, Giordano; Olden, Julian D.; Bombaci, Sara P.; Marcacci, Gabriel; Jacot, Alain; Zurano, Juan P.; Gangenova, Elena; Varela, Diego; Di Sallo, Facundo; Zurita, Gustavo A.; Atemasov, Andrey; Tremblay, Junior A.; Hutschenreiter, Anja; Monroy-Ojeda, Alan; Díaz-Vallejo, Mauricio; Chaparro-Herrera, Sergio; Briers, Robert A.; Sousa-Lima, Renata; Pinheiro, Thiago; Da Silva, Wigna C.; Calvente, Alice; Dal Molin, Anamaria; Antonelli, Alexandre; Gogoleva, Svetlana; Palko, Igor; Trong, Hiếu V.; Duarte, Marina H. L.; Saturnino, Natalia Dos Santos; Silva, Samuel R.; Rainho, Ana; Lopes, Paula; Schuchmann, Karl-L.; Marques, Marinêz I.; De Oliverira Tissiani, Ana S.; Littlewood, Nick A.; Tuanmu, Mao-Ning; Cheng, Yi-Ru; Chao, Hsuan; Kepfer-Rojas, Sebastian; Aguilera, Andrea L.; Brotons, Lluís; Feldman, Mariano J.; Imbeau, Louis; Panwar, Pooja; Weed, Aaron S.; Dehwal, Anant; Attisano, Alfredo; Theuerkauf, Jörn; Oliveira-Júnior, Dorgival D.; Lima-Santos, Cicero S.; Salustio-Gomes, Carlos; Paz, Raiane V.; Pichorim, Mauro; Goodale, Eben; Sebastián-González, Esther (2025):** Optimization of passive acoustic bird surveys: a global assessment of BirdNET settings. *Ibis* 168(2): 785-798.
  DOI [10.1111/ibi.70013](<https://doi.org/10.1111/ibi.70013>) · ISSN 0019-1019 · Fundort <https://doi.org/10.1111/ibi.70013> · freie Fassung <https://onlinelibrary.wiley.com/doi/10.1111/ibi.70013>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY-NC-ND) bei Wiley). Wofür: Validierung der automatischen Vogelstimmenerkennung (BirdNET): Einstellungen Konfidenzschwelle, Overlap, Sensitivität.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/ibi.70013; OpenAlex https://openalex.org/W4416577875.
  Anmerkung: Online erschienen am 24.11.2025, Heftzuordnung Ibis 168(2) (2026) laut Crossref; Crossref-Jahr 2025. Der bisherige Arbeitstitel war nur „Pérez-Granados u. a. (2025), Ibis“; zugeordnet über den Zweck (BirdNET-Einstellungen).
  Suche: `"Optimization of passive acoustic bird surveys: a global assessment of BirdNET settings" Pérez-Granados 2025` · Kennung: `perez-granados-2025-birdnet-einstellungen`
- **Stichting Xeno-canto voor Natuurgeluiden (Xeno-canto Foundation) (o. J.):** Xeno-canto: Liste der Arten mit eingeschränktem Zugang (restricted/sensitive species).
  Hindernis: frei, von Hand abrufbar (Website mit Bot-Schutz). Wofür: Welche empfindlichen Arten nicht frei abspielbar oder herunterladbar sind.
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel; genaue Seite nicht ermittelt (Bot-Schutz). Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.
  Suche: `xeno-canto restricted species sensitive species list` · Kennung: `xeno-canto-laufend-gesperrte-arten`
- **Stichting Xeno-canto voor Natuurgeluiden (Xeno-canto Foundation) (o. J.):** Xeno-canto: Terms of use.
  freie Fassung <https://xeno-canto.org/about/terms>
  Hindernis: frei, von Hand abrufbar (Website mit Bot-Schutz). Wofür: Nutzungsbedingungen für Tonaufnahmen und Spektrogramme.
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel und vermutete URL, wegen Bot-Schutz nicht geprüft. Lizenzen je Aufnahme über GBIF belegt (Steckbrief gbif-2026-xeno-canto-datensaetze). Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.
  Suche: `xeno-canto terms of use` · Kennung: `xeno-canto-laufend-nutzungsbedingungen`
- **Toenies, Matthew; Rich, Lindsey (2021):** Advancing bird survey efforts through novel recorder technology and automated species identification. *California Fish and Wildlife Journal* 107(2): 56-70.
  DOI [10.51492/cfwj.107.5](<https://doi.org/10.51492/cfwj.107.5>) · ISSN 2689-4203 · Fundort <https://doi.org/10.51492/cfwj.107.5> · freie Fassung <https://doi.org/10.51492/cfwj.107.5>
  Hindernis: frei, von Hand abrufbar (Open Access (California Fish and Wildlife Journal)). Wofür: Akustische Indizes und passives akustisches Monitoring: Aussagekraft (Rekorder und automatische Artbestimmung im Vergleich zu Zählungen).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.51492/cfwj.107.5; OpenAlex https://openalex.org/W3191931759.
  Suche: `"Advancing bird survey efforts through novel recorder technology and automated species identification" Toenies 2021` · Kennung: `toenies-2021-rekorder-artbestimmung`
- **Wild, Clara; Chao, Anne; Chuang, Po-Yen; Cadotte, Marc; Daume, Nico; Decker, Orsi; Hausmann, Ronja; Hochrein, Sophia; Junginger, Michael; Kortmann, Mareike; Kümmet, Sonja; Mallick, Soumen; Mitesser, Oliver; Pickert, Ruth; Rothacher, Julia; Sattler, Kai; Schlüter, Jens; Thorn, Simon; Müller, Jörg (2026):** Restoring structural complexity in temperate forests increases bat and bird diversity. *Current Biology* 36(11): 2840-2852.e4.
  DOI [10.1016/j.cub.2026.04.058](<https://doi.org/10.1016/j.cub.2026.04.058>) · ISSN 0960-9822 · PMID 42167241 · Fundort <https://doi.org/10.1016/j.cub.2026.04.058> · freie Fassung <https://doi.org/10.1016/j.cub.2026.04.058>
  Hindernis: frei, von Hand abrufbar (Open Access bei Elsevier (Cell Press)). Wofür: Strukturanreicherung im Wald und Fledermaus- und Vogelvielfalt (akustisch erfasst).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.cub.2026.04.058; OpenAlex https://openalex.org/W7161791207.
  Suche: `"Restoring structural complexity in temperate forests increases bat and bird diversity" Wild 2026` · Kennung: `wild-2026-strukturanreicherung-fledermaeuse-voegel`

### Arten, Totholz, Naturschutz und Rewilding

- **Andrew, Carrie; Heegaard, Einar; Gange, Alan C.; Senn-Irlet, Beatrice; Egli, Simon; Kirk, Paul M.; Büntgen, Ulf; Kauserud, Håvard; Boddy, Lynne (2018):** Congruency in fungal phenology patterns across dataset sources and scales. *Fungal Ecology* 32: 9–17.
  DOI [10.1016/j.funeco.2017.11.009](<https://doi.org/10.1016/j.funeco.2017.11.009>) · freie Fassung <https://www.sciencedirect.com/science/article/am/pii/S1754504817301745>
  Hindernis: frei, von Hand abrufbar (Laut OpenAlex Autorenfassung frei beim Verlag; nicht abgerufen.). Wofür: Fruchtungszeit der Pilze in Europa.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.funeco.2017.11.009.
  Suche: `"Congruency in fungal phenology patterns"` · Kennung: `andrew-2018-congruency-fungal-phenology`
- **Araújo, Miguel B.; Alagador, Diogo (2024):** Expanding European protected areas through rewilding. *Current Biology* 34(17): 3931–3940.e5.
  DOI [10.1016/j.cub.2024.07.045](<https://doi.org/10.1016/j.cub.2024.07.045>) · ISSN 0960-9822 · Fundort <https://doi.org/10.1016/j.cub.2024.07.045>
  Hindernis: frei, von Hand abrufbar (laut Europe PMC CC BY, aber kein PMC-Volltext; Verlagsseite und Repositorium der Universität Évora lieferten Abrufwerkzeugen keine PDF (HTTP 403 bzw. HTML)). Wofür: Anteil europäischer Schutzgebiete und Flächen, die sich für passives Rewilding eignen; Prüfung der Webinar-Angabe „rund 20 % der Schutzgebietsfläche“ (Faktencheck FC-N02).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.cub.2024.07.045.
  Suche: `"Expanding European protected areas through rewilding" Araújo Alagador 2024 Current Biology` · Kennung: `araujo-2024-rewilding-schutzgebiete-europa`
- **Arndt, Erik; Müller, Sarah; Ehrle, Antje; Gröger-Arndt, Helke; Willenberg, Arne; Döll, Franziska (2020):** Ersterfassung der makrozoobenthischen Fauna von Kalktuffquellen im Eichsfeld (Thüringen). *Veröffentlichungen des Naturkundemuseums Erfurt (VERNATE)* 39: 133–152.
  freie Fassung <https://www.zobodat.at/pdf/Veroeff-Natmus-Erfurt_39_0133-0152.pdf>
  Hindernis: frei, von Hand abrufbar (PDF bei zobodat.at hinter automatischer Bot-Prüfung (Anubis); von Hand im Browser frei abrufbar). Wofür: Einzige gefundene Thüringer Erhebung zu Kalktuffquellen (LRT 7220*): Zahl der untersuchten Quellen, Quellfauna, Gefährdung; für den Eintrag „Quellen und Quellfluren“ und den Quelltyp Kalktuffquelle in der Simulation.
  Nachweis: teilweise bestätigt – Titel, Autoren, Band und Seiten nach Suchergebnis und Dateiname bei zobodat (https://www.zobodat.at/pdf/Veroeff-Natmus-Erfurt_39_0133-0152.pdf); Volltext nicht geöffnet.
  Suche: `"Kalktuffquellen im Eichsfeld" Arndt 2020 Naturkundemuseum Erfurt 39` · Kennung: `arndt-2020-kalktuffquellen-eichsfeld`
- **Bernardo, J. M.; Costa, A. M.; Bruxelas, S.; Teixeira, A. (2011):** Dispersal and coexistence of two non-native crayfish species (Pacifastacus leniusculus and Procambarus clarkii) in NE Portugal over a 10-year period.
  Hindernis: frei, von Hand abrufbar (Hochschulrepositorium rdpc.uevora.pt am 23.12.2026 mit fehlerhaftem Sicherheitszertifikat nicht abrufbar). Wofür: Ausbreitungsgeschwindigkeit des Signalkrebses in km je Jahr, flussauf und flussab.
  Nachweis: teilweise bestätigt – Suchtreffer des Repositoriums rdpc.uevora.pt.
  Anmerkung: Autorenliste und Titel aus Suchtreffer und Literaturkenntnis, vor Gebrauch am Original prüfen.
  Suche: `"Dispersal and coexistence of two non-native crayfish species" Bernardo 2011` · Kennung: `bernardo-2011-signalkrebs-portugal`
- **Bevanger, Kjetil; Brøseth, Henrik (2000):** Reindeer Rangifer tarandus fences as a mortality factor for ptarmigan Lagopus spp. *Wildlife Biology* 6(2): 121–127.
  DOI [10.2981/wlb.2000.001](<https://doi.org/10.2981/wlb.2000.001>) · ISSN 1903-220X · freie Fassung <https://bioone.org/journals/wildlife-biology/volume-6/issue-2/wlb.2000.001/Reindeer-Rangifer-tarandus-fences-as-a-mortality-factor-for-ptarmigan/10.2981/wlb.2000.001.pdf>
  Hindernis: frei, von Hand abrufbar (frei lesbar (OpenAlex: bronze), aber BioOne und Wiley liefern automatisierten Abrufen nur eine Cloudflare-Prüfseite; im Browser von Hand laden). Wofür: Kollisionsrate an Zäunen mit Fundwahrscheinlichkeitskorrektur (sekundär: 1,4 ± 0,5 Schneehühner je km und Jahr; rund 64 % der Winteropfer bei Frühjahrsbegängen gefunden) und Befund, dass Zauntyp und -höhe keinen Einfluss hatten; Korrekturfaktor für unentdeckte Zaunopfer.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2981/wlb.2000.001; OpenAlex https://api.openalex.org/works/doi:10.2981/wlb.2000.001.
  Suche: `Bevanger Brøseth 2000 "Reindeer fences as a mortality factor for ptarmigan" Wildlife Biology 6` · Kennung: `bevanger-2000-rentierzaeune-schneehuehner`
- **Bokdam, Jan; Gleichman, J. Maurits (2000):** Effects of grazing by free-ranging cattle on vegetation dynamics in a continental north-west European heathland. *Journal of Applied Ecology* 37(3): 415–431.
  DOI [10.1046/j.1365-2664.2000.00507.x](<https://doi.org/10.1046/j.1365-2664.2000.00507.x>) · ISSN 0021-8901 · Fundort <https://doi.org/10.1046/j.1365-2664.2000.00507.x>
  Hindernis: frei, von Hand abrufbar (Beim Verlag als frei lesbar geführt, Verlagsseite mit Browserprüfung (HTTP 403); nicht umgangen). Wofür: Zeitreihe der Gehölz- und Grasausbreitung unter Ganzjahresweide mit Rindern in einer Heidelandschaft (Besatz, Jahre, Flächenanteile).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1046/j.1365-2664.2000.00507.x.
  Suche: `"Effects of grazing by free-ranging cattle on vegetation dynamics in a continental north-west European heathland" Bokdam Gleichman 2000` · Kennung: `bokdam-gleichman-2000-rinder-heide-vegetationsdynamik`
- **Bubb, D. H.; Thom, T. J.; Lucas, M. C. (2005):** The within-catchment invasion of the non-indigenous signal crayfish Pacifastacus leniusculus (Dana), in upland rivers. *Bulletin Français de la Pêche et de la Pisciculture*, Heft 376-377: 665–673.
  DOI [10.1051/kmae:2005023](<https://doi.org/10.1051/kmae:2005023>)
  Hindernis: frei, von Hand abrufbar (Zeitschrift ist frei zugänglich (heute Knowledge and Management of Aquatic Ecosystems), automatischer PDF-Abruf abgewiesen). Wofür: Ausbreitungsfront des Signalkrebses im Einzugsgebiet über Jahre.
  Nachweis: verifiziert – https://api.crossref.org/works/10.1051/kmae:2005023.
  Suche: `"within-catchment invasion of the non-indigenous signal crayfish"` · Kennung: `bubb-2005-signalkrebs-einzugsgebiet`
- **Bundesamt für Naturschutz (2026):** FFH-Bericht 2025, Lebensraumtypen der Binnengewässer, kontinentale Region.
  freie Fassung <https://www.bfn.de/sites/default/files/2026-01/Binnengewaesser_KON_FFH%20Bericht%202025_1.pdf>
  Hindernis: frei, von Hand abrufbar (Frei auf bfn.de laut Suchmaschine (25.12.2026); der Server antwortete automatischen Abrufen nicht (Zeitüberschreitung).). Wofür: Bundesbewertung der Stillgewässer-LRT 3130–3160 (Erhaltungszustand und Trend) als Vergleich für Thüringen.
  Nachweis: teilweise bestätigt – Suchergebnis mit Adresse der Datei.
  Suche: `Binnengewaesser KON FFH Bericht 2025 BfN` · Kennung: `bfn-2025-ffh-bericht-binnengewaesser-kon`
- **Bundesamt für Naturschutz (BfN) (2024):** FFH-Handbuch, Teilband 2: Wälder (Lebensraumtypen 9000).
  freie Fassung <https://www.bfn.de/sites/default/files/2024-05/FFH-Handbuch%20Teilband%202_9000_klein.pdf>
  Hindernis: frei, von Hand abrufbar (frei auf bfn.de). Wofür: Beschreibung und Bewertung der Wald-Lebensraumtypen in Deutschland.
  Nachweis: teilweise bestätigt – bfn.de https://www.bfn.de/sites/default/files/2024-05/FFH-Handbuch%20Teilband%202_9000_klein.pdf.
  Anmerkung: Titel nach Dateiname, Jahr nach Ablagepfad (05/2024); genauer Titel, Herausgeber und Reihe nicht bestätigt. Nicht zu verwechseln mit den Berichtsdaten des Nationalen FFH-Berichts 2019 zu einzelnen Lebensraumtypen.
  Suche: `BfN FFH-Handbuch Teilband 2 Wälder 9000` · Kennung: `bfn-2024-ffh-handbuch-teilband-2-waelder`
- **Burrell, Nancy C.; Jeffers, Elizabeth S.; Macias-Fauria, Marc; Willis, Kathy J. (2024):** The inadequacy of current carbon storage assessment methods for rewilding: A Knepp Estate case study. *Ecological Solutions and Evidence* 5(1): e12301.
  DOI [10.1002/2688-8319.12301](<https://doi.org/10.1002/2688-8319.12301>) · ISSN 2688-8319 · Fundort <https://doi.org/10.1002/2688-8319.12301> · freie Fassung <https://doi.org/10.1002/2688-8319.12301>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY 4.0)). Wofür: begutachtete Knepp-Studie (Kohlenstoff im beweideten Gebüsch).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1002/2688-8319.12301.
  Anmerkung: „Jeffers u. a. (2024)“: einzige gefundene Knepp-Arbeit von 2024 mit Jeffers (Zweitautorin); Erstautorin Burrell.
  Suche: `"The inadequacy of current carbon storage assessment methods for rewilding" Knepp 2024` · Kennung: `burrell-2024-knepp-kohlenstoff`
- **Burrell, Nancy C.; Macias-Fauria, Marc; Jeffers, Elizabeth; Willis, Katherine J. (2026):** Rewilded scrubland as a carbon sink: allometric models to improve biomass estimation under herbivory. *Environmental Research Letters* 21(13): 134039.
  DOI [10.1088/1748-9326/ae83cc](<https://doi.org/10.1088/1748-9326/ae83cc>) · ISSN 1748-9326 · Fundort <https://doi.org/10.1088/1748-9326/ae83cc> · freie Fassung <https://doi.org/10.1088/1748-9326/ae83cc>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY 4.0)). Wofür: weitere begutachtete Knepp-Studie (Gebüschbiomasse unter Beweidung).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1088/1748-9326/ae83cc.
  Suche: `"Rewilded scrubland as a carbon sink" Burrell 2026` · Kennung: `burrell-2026-knepp-gebuesch-biomasse`
- **Christensen, Morten (2004):** Wood-inhabiting Fungi as Indicators of Nature Value in European Beech Forests. In: Marchetti, Marco (Hrsg.): *Monitoring and Indicators of Forest Biodiversity in Europe – From Ideas to Operationality*. European Forest Institute, S. 229.
  freie Fassung <https://efi.int/sites/default/files/files/publication-bank/2018/proc51_net.pdf>
  Hindernis: frei, von Hand abrufbar (Tagungsband als freies PDF beim European Forest Institute; bisher als nicht frei geführt). Wofür: Primärquelle der europäischen Indikatorliste holzbewohnender Pilze alter Buchenwälder.
  Nachweis: teilweise bestätigt – Inhaltsverzeichnis EFI Proceedings 51 https://efi.int/sites/default/files/files/publication-bank/2018/proc51_net.pdf.
  Anmerkung: Inhaltsverzeichnis nennt nur „Christensen et al.“, Beginn S. 229; Mitautoren (üblich zitiert: Heilmann-Clausen, J.; Walleyn, R.; Adamčík, S.) und Endseite nicht bestätigt.
  Suche: `"Wood-inhabiting Fungi as Indicators of Nature Value in European Beech Forests" Christensen EFI Proceedings 51` · Kennung: `christensen-2004-indikatorpilze-buche`
- **Denisow, Bożena; Wrzesień, Małgorzata; Cwener, Anna (2008):** The estimation of Adonis vernalis populations in chosen patches of Lublin Upland. *Acta Agrobotanica* 61(1): 3–11.
  DOI [10.5586/aa.2008.001](<https://doi.org/10.5586/aa.2008.001>)
  Hindernis: frei, von Hand abrufbar. Wofür: Einzige gefundene Studie zu Bestandsentwicklung des Frühlings-Adonisröschens unter Brand, Brache und Verbuschung; Zeitspannen für den Steppenrasen der Simulation.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.5586/aa.2008.001.
  Suche: `Denisow Wrzesień Cwener Adonis vernalis Lublin Upland Acta Agrobotanica 61 (1)` · Kennung: `denisow-2008-adonis-vernalis-lublin`
- **Dierschke, Hartmut (2006):** Sekundär-progressive Sukzession eines aufgelassenen Kalkmagerrasens – Dauerflächenuntersuchungen 1987–2002. *Hercynia N. F.* 39: 223–245.
  Hindernis: frei, von Hand abrufbar (Laut Suchtreffer frei (CC BY-ND 4.0) auf opendata.uni-halle.de; der Server verlangt eine Bot-Prüfung, nicht umgangen.). Wofür: Verbuschungszeiten aufgelassener Kalkmagerrasen bei Göttingen als Beleg für die Sukzessionsgeschwindigkeit von Hutungen.
  Nachweis: teilweise bestätigt – Repository-Eintrag https://opendata.uni-halle.de/handle/1981185920/95300 (nicht geöffnet).
  Suche: `Dierschke 2006 Sekundär-progressive Sukzession aufgelassener Kalkmagerrasen Hercynia 39` · Kennung: `dierschke-2006-sukzession-kalkmagerrasen`
- **Dunn-Capper, Rowan; Giergiczny, Marek; Fernández, Néstor; Marder, Fabian; Pereira, Henrique M. (2024):** Public preference for the rewilding framework: A choice experiment in the Oder Delta. *People and Nature* 6(2): 610-626.
  DOI [10.1002/pan3.10582](<https://doi.org/10.1002/pan3.10582>) · Fundort <https://doi.org/10.1002/pan3.10582>
  Hindernis: frei, von Hand abrufbar (Ablage der Universität Halle mit Bot-Prüfung). Wofür: begutachtete Akzeptanzdaten zum Oderdelta.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1002/pan3.10582.
  Suche: `Dunn-Capper 2024 rewilding choice experiment Oder Delta` · Kennung: `dunn-capper-2024-oderdelta-praeferenzen`
- **Gervasi, V.; Ciucci, P. (2018):** Demographic projections of the Apennine brown bear population Ursus arctos marsicanus. *The European Zoological Journal* 85(1): 242-252.
  DOI [10.1080/24750263.2018.1478003](<https://doi.org/10.1080/24750263.2018.1478003>) · Fundort <https://doi.org/10.1080/24750263.2018.1478003> · freie Fassung <https://www.tandfonline.com/doi/pdf/10.1080/24750263.2018.1478003>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY 4.0) laut Crossref und OpenAlex; Hochschulablage wies den Abruf ab (403).). Wofür: Aussterberisiko 17 % in 100 Jahren, bisher nur über ISPRA zitiert.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1080/24750263.2018.1478003.
  Suche: `Gervasi Ciucci 2018 demographic projections bear` · Kennung: `gervasi-2018-apennin-baer-projektion`
- **Giergiczny, Marek; Dunn-Capper, Rowan; Budziński, Wiktor; Fernandez, Nestor; Pereira, Henrique M. (2025):** The political dimensions of rewilding preference. *iScience* 28(9): 113349.
  DOI [10.1016/j.isci.2025.113349](<https://doi.org/10.1016/j.isci.2025.113349>) · Fundort <https://doi.org/10.1016/j.isci.2025.113349>
  Hindernis: frei, von Hand abrufbar (Ablage der Universität Halle mit Bot-Prüfung). Wofür: politische Lagerung der Zustimmung zu Rewilding.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.isci.2025.113349.
  Suche: `Giergiczny 2025 rewilding preference iScience` · Kennung: `giergiczny-2025-politik-rewilding`
- **Kowarsch, Norbert R.; Ziegenhagen, Birgit; Liepelt, Sascha; Mengel, Christina; Titze, Andreas; Wrede, Katharina; Fichna, Nicole; Schubert, Werner (2022):** Ex-situ-/In-situ-Erhaltungsmaßnahmen für gefährdete Bestände der Trollblume an ihrem nordwestlichen Verbreitungsrand. *Naturschutz und Landschaftsplanung* 54(5): 20–29.
  DOI [10.1399/nul.2022.05.02](<https://doi.org/10.1399/nul.2022.05.02>)
  Hindernis: frei, von Hand abrufbar. Wofür: Erfahrungen mit Wiederansiedlung und Pflege der Trollblume in Hessen; Zeit bis zur Etablierung neuer Bestände.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1399/nul.2022.05.02.
  Suche: `Kowarsch 2022 Trollblume Naturschutz und Landschaftsplanung 54 (5)` · Kennung: `kowarsch-2022-trollblume-erhaltung`
- **Lötters, S.; Wagner, N.; Albaladejo, G.; Böning, P.; Dalbeck, L.; Düssel, H.; Feldmeier, S.; Guschal, M.; Kirst, K.; Ohlhoff, D.; Preissler, K.; Reinhardt, T.; Schlüpmann, M.; Schulte, U.; Schulz, V.; Steinfartz, S.; Twietmeyer, S.; Veith, M.; Vences, M.; Wegge, J. (2020):** The amphibian pathogen Batrachochytrium salamandrivorans in the hotspot of its European invasive range: past – present – future. *Salamandra* 56(3): 173–188.
  freie Fassung <https://www.salamandra-journal.com/index.php/contents/2020-vol-56/1979-loetters-s-n-wagner-g-albaladejo-p-boening-l-dalbeck-h-duessel-s-feldmeier-m-guschal-k-kirst-d-ohl-hoff-k-preissler-t-reinhardt-m-schluepmann-u-schulte-v-schulz-s-steinfartz-s-twietmeyer-m-veith-m-vences-j-wegge>
  Hindernis: frei, von Hand abrufbar (Open-Access-Zeitschrift der DGHT; Artikelseite leitete beim Abruf auf die Startseite um). Wofür: Übersicht zu Bsal in Deutschland (Ausbreitung, Wirte, Folgen für den Feuersalamander).
  Nachweis: teilweise bestätigt – Salamandra, Inhaltsverzeichnis Bd. 56 (2020) https://www.salamandra-journal.com/index.php/contents/2020-vol-56 (über Websuche bestätigt).
  Anmerkung: Bisheriger Titel war eine Umschreibung. Titel, Heft 3 und S. 173–188 über die Zeitschriftenseite (Suchmaschinenauszug) bestätigt; Autoren nur mit Initialen aus der Artikeladresse.
  Suche: `"The amphibian pathogen Batrachochytrium salamandrivorans in the hotspot of its European invasive range" Lötters 2020 Salamandra` · Kennung: `loetters-2020-bsal-hotspot`
- **Mannstedt (2015):** Biotoppflege mit Pferden: Ganzjährige Beweidung mit Exmoor-Ponys auf halboffenen Weidelandschaften am Beispiel Süd-Langeland. Dissertation, Georg-August-Universität Göttingen.
  freie Fassung <https://ediss.uni-goettingen.de/handle/11858/00-1735-0000-0022-5FAD-3>
  Hindernis: frei, von Hand abrufbar (Frei im Dokumentenserver eDiss, automatischer Abruf mit HTTP 403 abgewiesen). Wofür: Besatz, Kosten und Pflegewirkung von Robustpferden (u. a. Exmoor-Ponys in Ganzjahresweide) – für Pferde fehlt bisher jede Wirtschaftlichkeitszahl.
  Nachweis: teilweise bestätigt – Eintrag im Dokumentenserver eDiss https://ediss.uni-goettingen.de/handle/11858/00-1735-0000-0022-5FAD-3 (Titel, Untertitel; Verfassername und Jahr aus dem Dateinamen der Volltextdatei).
  Anmerkung: Vorname der Verfasserin und Seitenzahl nicht ermittelt; Gutachter laut eDiss R. Willmann und E. Bergmeier.
  Suche: `"Biotoppflege mit Pferden" Dissertation Göttingen ediss` · Kennung: `mannstedt-2015-biotoppflege-pferde`
- **Massenberg, Julian R. (2025):** Economic valuation of a holistic rewilding approach in multifunctional landscapes: Evidence from the German Oder Delta. *Ambio* 54(7): 1213-1236.
  DOI [10.1007/s13280-025-02143-7](<https://doi.org/10.1007/s13280-025-02143-7>) · Fundort <https://doi.org/10.1007/s13280-025-02143-7> · freie Fassung <https://doi.org/10.1007/s13280-025-02143-7>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY 4.0) laut Crossref; Springer schließt automatischen Abruf aus.). Wofür: Fachartikel hinter dem UFZ-Schlussbericht: Zahlungsbereitschaft und Vorbehalte im Oderdelta.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s13280-025-02143-7.
  Suche: `Massenberg 2025 Ambio rewilding Oder Delta` · Kennung: `massenberg-2025-oderdelta-bewertung`
- **Nehring, Stefan; Kowarik, Ingo; Rabitsch, Wolfgang; Essl, Franz (Hrsg.) (2013):** Naturschutzfachliche Invasivitätsbewertungen für in Deutschland wild lebende gebietsfremde Gefäßpflanzen. Bundesamt für Naturschutz (BfN). Bonn: Bundesamt für Naturschutz. (BfN-Skripten 352).
  ISBN 978-3-89624-087-3 · URN urn:nbn:de:hbz:b219-4487 · DNB <https://d-nb.info/1046821172> · freie Fassung <https://bfn.bsz-bw.de/frontdoor/index/index/docId/448>
  Hindernis: frei, von Hand abrufbar (Es fehlt: alle Artbewertungen außer der Douglasie (Steckbrief nehring-2013-bfn-skript-352-invasivitaet-pflanzen beruht auf Übersichtstabelle und S. 159–160). Frei im BfN-Repositorium und als Pflichtexemplar bei der ULB Bonn (https://epflicht.ulb.uni-bonn.de/download/pdf/134319).). Wofür: Invasivitätseinstufung gebietsfremder Gehölze und Pflanzen im Wald.
  Nachweis: verifiziert – DNB https://d-nb.info/1046821172; Online-Ausgabe https://d-nb.info/1273115287.
  Anmerkung: Untertitel: unter Verwendung von Ergebnissen aus den F+E-Vorhaben FKZ 806-82-330, 3510-86-0500 und 3511-86-0300. 202 S.
  Suche: `BfN-Skripten 352 Invasivitätsbewertungen gebietsfremde Gefäßpflanzen Nehring 2013` · Kennung: `nehring-2013-bfn-skripten-352`
- **Pakkala; Peltonen; Lindberg; Hjältén; Kouki (2024):** The intensity of forest management affects the nest cavity production of woodpeckers and tits in mature boreal forests. *European Journal of Forest Research*: 143: 617–634.
  Hindernis: frei, von Hand abrufbar (robots.txt des Verlags lässt automatische Abrufe nicht zu; im Browser prüfen). Wofür: Neue Spechthöhlen je Fläche und Jahr nach Nutzungsstärke; ergänzt die Raten aus dem Harz.
  Nachweis: teilweise bestätigt – https://doi.org/10.1007/s10342-023-01645-x.
  Anmerkung: Nur über die Suche bekannt; Vornamen nicht ermittelt.
  Suche: `doi 10.1007/s10342-023-01645-x` · Kennung: `pakkala-2024-spechthoehlen-bildung`
- **Rosenthal, Gert; Mengel, Andreas; Reif, Albert; Opitz, Stefanie; Schoof, Nicolas; Reppin, Nicole (2015):** Umsetzung des 2 % - Ziels für Wildnisgebiete aus der Nationalen Biodiversitätsstrategie: Abschlussbericht des gleichnamigen F+E-Vorhabens (FKZ 3512 85 0300 unter Integration von Zusatzauswertungen, FKZ 3515 85 0900). Bundesamt für Naturschutz (BfN). Bonn: Bundesamt für Naturschutz. (BfN-Skripten 422).
  ISBN 978-3-89624-158-0 · URN urn:nbn:de:101:1-201602123251 · DNB <https://d-nb.info/1082431079> · freie Fassung <http://www.bfn.de/fileadmin/BfN/service/Dokumente/skripten/Skript422.pdf>
  Hindernis: frei, von Hand abrufbar (freies PDF beim BfN; bfn.de mit Zeitüberschreitungen). Wofür: Wildnis- und Rewilding-Ziele in Deutschland (bisher als Bewertung extensiver Beweidung geführt).
  Nachweis: verifiziert – DNB https://d-nb.info/1082431079.
  Anmerkung: Bisheriger Titel falsch: BfN-Skripten 422 behandelt das 2-%-Wildnisziel, nicht die Beweidung. Falls ein Werk zur extensiven Beweidung gemeint war, kommt in Frage: Rosenthal, G.; Schrautzer, J.; Eichberg, C.: Low-intensity grazing with domestic herbivores: a tool for maintaining and restoring plant diversity in temperate Europe (online frei, DNB https://d-nb.info/1095769944; Zeitschrift und Jahr nicht bestätigt).
  Suche: `"Umsetzung des 2%-Ziels für Wildnisgebiete" BfN-Skripten 422 Rosenthal 2015` · Kennung: `rosenthal-2015-wildnisgebiete-2-prozent`
- **Schwab, Gerhard (2014):** Handbuch für den Biberberater. Bund Naturschutz in Bayern e. V. (Auftraggeber).
  Hindernis: frei, von Hand abrufbar (Webfassung laut Linkliste unter https://biberhandbuch.de/Biberhandbuch_Komplett/Handbuch_Biberberater_Webversion.pdf; Server am 25.12.2026 mit fehlerhafter Verschlüsselung, von Hand versuchen.). Wofür: Bayerische Bauanleitungen und Erfahrungswerte für Dammdrainagen und Baumschutz, möglicherweise mit Kosten.
  Nachweis: unbestätigt – Literaturverzeichnis der Biber-Praxisfibel (Hölzler & Parz-Gollner 2018), Literaturverzeichnis.
  Anmerkung: Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.
  Suche: `"Handbuch für den Biberberater" Schwab 2014` · Kennung: `schwab-2014-handbuch-biberberater`
- **Stone, E. L.; Jones, G.; Harris, S. (2009):** Street lighting disturbs commuting bats. *Current Biology* 19: 1123–1127.
  DOI [10.1016/j.cub.2009.05.058](<https://doi.org/10.1016/j.cub.2009.05.058>) · freie Fassung <https://www.cell.com/article/S0960982209011932/pdf>
  Hindernis: frei, von Hand abrufbar (Laut OpenAlex frei lesbar beim Verlag (ohne offene Lizenz); nicht abgerufen.). Wofür: Wirkung von Beleuchtung auf Flugwege lichtscheuer Fledermäuse (Lichtschwellen für Gewässer und Wege).
  Nachweis: verifiziert – https://api.crossref.org/works/10.1016/j.cub.2009.05.058.
  Suche: `"Street lighting disturbs commuting bats"` · Kennung: `stone-2009-strassenlicht-fledermaeuse`
- **Thünen-Institut für Lebensverhältnisse in ländlichen Räumen (Projekt CatchHedge) (2024):** Hackschnitzel aus (Feld-)Hecken – Möglichkeiten und Grenzen.
  freie Fassung <https://thuenen.de/media/institute/lv/Projekt-Downloads-pdf/CatchHedge/2024-04a__Hackschnitzel_aus__Feld-_Hecken-Moeglichkeiten_und_Grenzen.pdf>
  Hindernis: frei, von Hand abrufbar (Server antwortete automatisierten Abrufen mit HTTP 429 bzw. Weiterleitungsschleife; im Browser vermutlich frei.). Wofür: Hackschnitzelertrag je 100 m Hecke (Suchauszug nennt 20 srm und Literaturwerte bis 80 srm), Energiegehalt und Erlös €/srm als bundesweiter Vergleich zu den Werten aus Vogelsberg (35 srm) und Münsterland (1 m³/a je 100 m); dazu das Schwesterblatt 2024-01 „Rechtlicher Status von Hecken“.
  Nachweis: teilweise bestätigt – Suchmaschinentreffer mit Dateipfad auf thuenen.de (Abruf 21.12.2026 fehlgeschlagen).
  Anmerkung: Autorenschaft und genaues Datum nicht ermittelt.
  Suche: `Thünen CatchHedge "Hackschnitzel aus (Feld-) Hecken" 2024` · Kennung: `thuenen-2024-catchhedge-hackschnitzel-hecken`
- **Tropek, Robert; Kadlec, Tomas; Karesova, Petra; Spitzer, Lukas; Kocarek, Petr; Malenovsky, Igor; Banar, Petr; Tuf, Ivan H.; Hejda, Martin; Konvicka, Martin (2010):** Spontaneous succession in limestone quarries as an effective restoration tool for endangered arthropods and plants. *Journal of Applied Ecology* 47(1): 139–147.
  DOI [10.1111/j.1365-2664.2009.01746.x](<https://doi.org/10.1111/j.1365-2664.2009.01746.x>) · ISSN 0021-8901 · Fundort <https://doi.org/10.1111/j.1365-2664.2009.01746.x>
  Hindernis: frei, von Hand abrufbar (laut OpenAlex frei lesbar (bronze) bei Wiley, PDF-Abruf scheiterte an Cloudflare-Prüfung; nicht umgangen). Wofür: Kalksteinbrüche Böhmischer Karst: Anteil gefährdeter Arten in unrekultivierten gegenüber rekultivierten Brüchen, Rolle offener Sukzessionsstadien; Beleg für Muschelkalkbrüche in Thüringen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1365-2664.2009.01746.x; OpenAlex oa_status bronze.
  Suche: `"Spontaneous succession in limestone quarries as an effective restoration tool" Tropek 2010` · Kennung: `tropek-2010-limestone-quarries-restoration`

### Recht, Betrieb, Ökonomie und Holzernte

- **Altenbrunn, Kerstin; Elsasser, Peter (2021):** Technische Dokumentation des Modells ReWaLe (Thünen Working Paper 178). (Thünen Working Paper 178).
  Hindernis: frei, von Hand abrufbar (frei bei openagrar.de bzw. thuenen.de; beim Abruf Zeitüberschreitung bzw. 429). Wofür: Abschnitt zur ReWaLe-Befragung zum Erholungsverhalten (Besuchshäufigkeit, Entfernungsverteilung der Waldbesuche) für ein Modell der Besucher je Wald aus dem Einzugsgebiet.
  Nachweis: teilweise bestätigt – Websuche (Kurzbeschreibung auf thuenen.de/openagrar.de); Titel sinngemäß, nicht am Dokument geprüft.
  Anmerkung: Titel sinngemäß aus der Kurzbeschreibung.
  Suche: `Thünen Working Paper 178 Altenbrunn Elsasser ReWaLe` · Kennung: `altenbrunn-2021-thuenen-wp-178-rewale`
- **Bacher-Winterhalter, Manuela (2004):** Optimierungsmöglichkeiten und Restriktionen eines mechanisierten Holzerntesystems bei der Umsetzung moderner Waldbaukonzepte am Beispiel des Südschwarzwaldes. Dissertation, Albert-Ludwigs-Universität Freiburg im Breisgau.
  URN urn:nbn:de:bsz:25-opus-20999 · DNB <https://d-nb.info/97696872X> · freie Fassung <https://d-nb.info/97696872X/34>
  Hindernis: frei, von Hand abrufbar (Frei im Archiv der Deutschen Nationalbibliothek (228 PDF-Seiten).). Wofür: Leistung und Kosten motormanueller Ernte aus 86 Hieben, möglichst nach Baumart und Stückmasse.
  Nachweis: verifiziert – DNB https://d-nb.info/97696872X.
  Anmerkung: Dissertation, mündliche Prüfung 12.11.2004; online 2005.
  Suche: `Bacher-Winterhalter 2004 Dissertation Freiburg Holzerntesystem Südschwarzwald` · Kennung: `bacher-winterhalter-2004-mechanisierte-holzernte-suedschwarzwald`
- **Bayerisches Staatsministerium für Umwelt und Verbraucherschutz / StMELF (2022):** Vertragsnaturschutzprogramm Wald – Merkblatt mit Fördersätzen (Biotopbäume, Totholz, Nutzungsverzicht).
  Hindernis: frei, von Hand abrufbar (Merkblatt-PDF liefert bei automatischem Abruf HTML; Förderdatenbank leitet auf eine Bot-Prüfung um). Wofür: Euro-Beträge je Biotopbaum nach Baumart und BHD prüfen (FC-AA22) und mit Thüringer Vertragsnaturschutz vergleichen.
  Nachweis: teilweise bestätigt – Richtlinie VNPWaldR 2021 (Steckbrief stmuv-stmelf-2021-vnpwaldr) verweist auf die Beträge.
  Suche: `"VNP Wald" Merkblatt Biotopbaum Fördersatz Euro BHD` · Kennung: `stmuv-vnp-wald-merkblatt-biotopbaeume`
- **Colliers International Deutschland (2023):** Forst-Marktbericht 2023/2024.
  freie Fassung <https://www.colliers.de/wp-content/uploads/2023/06/Forst-Marktbericht-2023_24.pdf>
  Hindernis: frei, von Hand abrufbar (PDF-Link leitet auf eine neue Domain um und antwortet automatischen Abrufen mit HTTP 403). Wofür: Waldpreise je ha nach Bundesland und Flächengröße aus Maklersicht als Gegenprobe zu den amtlichen Werten (FC-AA10 bis FC-AA12, FC-AA16).
  Nachweis: teilweise bestätigt – Suchauszug des PDF auf colliers.de (25.12.2026); Datei selbst nicht gesehen.
  Anmerkung: Maklerauswertung, Methode offenlegen lassen.
  Suche: `Colliers "Forst-Marktbericht" 2023 2024 PDF` · Kennung: `colliers-2023-forst-marktbericht`
- **Deutscher Forstwirtschaftsrat (DFWR) (2024):** DFWR-Information Werksvermessung (Werksmaß ist nicht gleich Werksmaß).
  Hindernis: frei, von Hand abrufbar (PDF-Link auf dstgb.de lieferte am 21.12.2026 eine Webseite statt des Dokuments; auf dfwr.de am 25.12.2026 unter Publikationen und Positionen nicht gelistet.). Wofür: Welche Nachteile der Industriestandard Werksvermessung 1.0 gegenüber der RVWV für Waldbesitzer hat (FC-Z23).
  Nachweis: verifiziert – Meldung des DStGB vom 27.06.2024 (Steckbrief dstgb-2024-werksmass), https://www.dstgb.de/themen/kommunalwald/aktuelles/werksmass-ist-nicht-gleich-werksmass/.
  Anmerkung: Möglicherweise auch über dfwr.de abrufbar.
  Suche: `DFWR Information Werksvermessung 2024 Industriestandard Werksvermessung 1.0` · Kennung: `dfwr-2024-information-werksvermessung`
- **Elsasser, Peter (2020):** Thünen Report 79 (regionalisierte Bewertung der Waldleistungen in Deutschland). Johann Heinrich von Thünen-Institut. (Thünen Report 79).
  freie Fassung <https://www.thuenen.de/media/publikationen/thuenen-report/Thuenen_Report_79.pdf>
  Hindernis: frei, von Hand abrufbar (Server des Thünen-Instituts antwortete beim Abruf mit 429 (zu viele Anfragen) bzw. Weiterleitungsschleife; Repositorium openagrar.de nicht erreichbar (Zeitüberschreitung)). Wofür: Anteil der Waldbesucher an der Bevölkerung, Besuchshäufigkeit und Entfernung zum Wald je Gemeinde; Grundlage für Besucherzahlen je Wald aus der Bevölkerung im Umkreis.
  Nachweis: teilweise bestätigt – Adresse und Kurzbeschreibung aus Websuche (thuenen.de, Thuenen_Report_79.pdf); Titel und Autorenliste nicht am Dokument geprüft.
  Anmerkung: Genauer Titel und weitere Autoren offen.
  Suche: `Thünen Report 79 Elsasser 2020 Waldleistungen Bewertung` · Kennung: `elsasser-2020-thuenen-report-79`
- **Europäische Kommission (2026):** Frequently Asked Questions: Implementation of the EU Deforestation Regulation: Version 5 – April 2026.
  freie Fassung <https://transition-pathways.europa.eu/system/files/media/document/2026-08/FAQ-UPDATE-5th-Iteration-EN.pdf>
  Hindernis: frei, von Hand abrufbar (frei auf einem Portal der Europäischen Kommission). Wofür: Antworten der Kommissionsdienststellen zu Pflichten von Waldbesitzern und Zusammenschlüssen nach EUDR.
  Nachweis: verifiziert – Titelblatt der PDF-Fassung https://transition-pathways.europa.eu/system/files/media/document/2026-08/FAQ-UPDATE-5th-Iteration-EN.pdf.
  Anmerkung: frei abrufbar (automatischer Abruf gelang, 95 S.). Arbeitsdokument der Kommissionsdienststellen, rechtlich nicht bindend.
  Suche: `"Frequently Asked Questions" "Implementation of the EU Deforestation Regulation" "Version 5"` · Kennung: `eu-kom-2026-eudr-faq-v5`
- **Europäische Kommission (2026):** Bekanntmachung der Kommission — Leitlinien zur Verordnung (EU) 2023/1115 über entwaldungsfreie Erzeugnisse. (Amtsblatt der Europäischen Union, C/2026/3896 (20.7.2026)).
  freie Fassung <https://eur-lex.europa.eu/eli/C/2026/3896/oj>
  Hindernis: frei, von Hand abrufbar (frei bei EUR-Lex; automatischer Abruf von eur-lex.europa.eu lieferte leere Antworten). Wofür: Rolle von Waldbesitzern nach EUDR (Stockverkauf, Brennholz an Privatleute, Verkauf über Zusammenschlüsse).
  Nachweis: verifiziert – EUR-Lex/CELLAR https://eur-lex.europa.eu/eli/C/2026/3896/oj.
  Anmerkung: CELEX 52026XC03896; Berichtigung 52026XC03896R(01) vom 7.8.2026 (nicht die deutsche Fassung). Frühere Fassungen: C/2024/6789, C/2025/4524.
  Suche: `CELEX 52026XC03896 Leitlinien Verordnung (EU) 2023/1115` · Kennung: `eu-kom-2026-eudr-leitlinien`
- **Fachverband der Holzindustrie Österreichs (2026):** Branchenbericht der österreichischen Holzindustrie 2025/2026 (Schnittholzproduktion, Export nach Zielregionen).
  Fundort <https://www.holzindustrie.at/infothek/publikationen>
  Hindernis: frei, von Hand abrufbar (Publikationsseite des Verbands (https://www.holzindustrie.at/infothek/publikationen) lädt ihre Liste erst im Browser; von Hand öffnen.). Wofür: Schnittholzmenge, Exportanteil nach Übersee und Ertragslage der Sägeindustrie (FC-AA02, FC-AA03).
  Nachweis: unbestätigt – Fachpresse Timber-Online, Januar 2026 (Steckbrief timber-online-2026-einschnitt-oesterreich).
  Anmerkung: Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.
  Suche: `Fachverband Holzindustrie Branchenbericht Schnittholz Export 2025` · Kennung: `fvholz-at-2026-branchenbericht`
- **Freistaat Thüringen (2005):** Thüringer Verordnung über die öffentliche Bestellung von Sachverständigen in der Land- und Forstwirtschaft (LwSachBestV TH).
  Hindernis: frei, von Hand abrufbar (nur über das Landesrechtsportal nachgewiesen, dort nicht abrufbar). Wofür: Zuständige Stelle, Voraussetzungen und Dauer der öffentlichen Bestellung von Forstsachverständigen.
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel nach Suchauszug; amtlicher Titel und Fundstelle nicht bestätigt. Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.
  Suche: `LwSachBestV TH 2005 öffentliche Bestellung Sachverständige Landwirtschaft Forstwirtschaft Thüringen` · Kennung: `thueringen-2005-lwsachbestv`
- **Gutachterausschüsse für Grundstückswerte in Thüringen / TLBG (o. J.):** Erläuterungen zu den Bodenrichtwerten für forstwirtschaftliche Flächen (BORIS-TH).
  Hindernis: frei, von Hand abrufbar (Geoportal und TLBG-Seiten mit Captcha). Wofür: Bedeutung und Abgrenzung der forstlichen Bodenrichtwerte (mit/ohne Aufwuchs).
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel. Die Bodenrichtwertdienste selbst sind belegt (Steckbrief gdi-th-2026-boris-th-bodenrichtwerte), die Erläuterungsseite konnte wegen Captcha nicht gelesen werden. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.
  Suche: `BORIS-TH Erläuterungen Bodenrichtwerte forstwirtschaftliche Flächen Thüringen Gutachterausschuss` · Kennung: `gutachterausschuesse-th-laufend-forstliche-bodenrichtwerte`
- **Land- und Forstwirtschaftliche Arbeitgebervereinigung (Bereich Rheinischer Landwirtschafts-Verband), IG BAU, Bund Deutscher Forstleute NRW (2023):** Tarifvertrag für Forstangestellte in privaten Forstbetrieben in Nordrhein-Westfalen, Entgelte ab 1. Oktober 2023.
  Hindernis: frei, von Hand abrufbar (Übersicht im Tarifregister NRW, Abruf mit Zeitüberschreitung). Wofür: Tarifentgelte von Förstern im Privatdienst.
  Nachweis: teilweise bestätigt – https://www.tarifregister.nrw.de/material/forstbetriebe3.pdf (nur Suchauszug gesehen).
  Anmerkung: Arbeitstitel; genauer Titel des Tarifvertrags nicht bestätigt.
  Suche: `Tarifregister NRW "Forstbetriebe, private" Oberförster Forstverwalter Entgelt` · Kennung: `lfav-nrw-tarifvertrag-private-forstbetriebe`
- **Landesbetrieb Wald und Holz Nordrhein-Westfalen (2026):** Anlage 5 zur Waldbewertung: Preise 2026 (Druckvorlage).
  Hindernis: frei, von Hand abrufbar (Server fachportal.wald-und-holz.nrw.de antwortete am 23.12.2026 mehrfach nicht; im Browser versuchen). Wofür: Aktuelle Stammholzpreise für Birke und Erle je Güte und Stärke aus einem großen Landesbetrieb (Wirtschaftsjahre 2023–2025).
  Nachweis: teilweise bestätigt – Treffer der Websuche mit Titel und Kopfzeile, 23.12.2026; Dokument nicht geöffnet.
  Suche: `https://fachportal.wald-und-holz.nrw.de/system/files/media/document/file/anl05_druckvorlage_preise_2026.pdf` · Kennung: `wald-und-holz-nrw-2026-waldbewertung-anlage-5-preise`
- **Statistisches Bundesamt (Destatis) (o. J.):** GENESIS-Online, Tabelle 61231-0002: Erzeugerpreisindizes der Produkte des Holzeinschlags aus den Staatsforsten, Monate, nach Holzart und Sorte (2021–2026).
  freie Fassung <https://genesis.destatis.de/datenbank/online?sequenz=tabelleErgebnis&selectionname=61231-0002>
  Hindernis: frei, von Hand abrufbar (REST-Abruf mit Gastzugang abgelehnt (Code 15); Weboberfläche nur per JavaScript; von Hand oder mit kostenloser Registrierung abrufen). Wofür: Monatswerte Kiefer (Stammholz, B, C) 2022–2026, um „Kiefernrundholz heute rund 30 % teurer als 2022“ direkt zu prüfen (FC-AA04); Fichte-Monatswerte ab 2021 für die Simulation.
  Nachweis: verifiziert – Tabellennummer und Link auf der Destatis-Themenseite https://www.destatis.de/DE/Themen/Wirtschaft/Preise/Landwirtschaftspreisindex-Forstwirtschaftspreisindex/_inhalt.html.
  Anmerkung: Ergänzt den bestehenden Eintrag destatis-laufend-genesis-61231-holzpreise-lange-reihe (Jahreswerte).
  Suche: `GENESIS 61231-0002 Erzeugerpreisindex Holzeinschlag Monate Kiefer` · Kennung: `destatis-laufend-genesis-61231-0002-monate-sorten`
- **Statistisches Bundesamt (Destatis) (o. J.):** GENESIS-Online, Tabellen 61231: Erzeugerpreisindizes für Rohholz aus den Staatsforsten, lange Reihe (Jahreswerte seit Beginn der Erhebung).
  freie Fassung <https://www-genesis.destatis.de/datenbank/online/statistic/61231/table/61231-0001>
  Hindernis: frei, von Hand abrufbar (Abruf über die REST-Schnittstelle mit Gastzugang abgelehnt (keine Berechtigung); Tabelle von Hand über die Weboberfläche oder mit kostenloser Registrierung abrufen). Wofür: Deflationierte Holzpreisreihe seit den 1950er- bis 1970er-Jahren, um die Behauptung „Holzpreis real stark gefallen“ für Deutschland zu prüfen (FC-V23) und den Preistrend der Simulation zu eichen.
  Nachweis: teilweise bestätigt – Statistiknummer 61231 aus dem Steckbrief destatis-2026-erzeugerpreise-holz der Wissensbasis; Beginn der Reihe nicht ermittelt.
  Anmerkung: Kurze Reihe ab 2015 ist bereits ausgewertet; gebraucht wird die Langreihe samt älterer Basisjahre.
  Suche: `GENESIS 61231-0001 Erzeugerpreisindex Rohholz Staatsforsten Jahre` · Kennung: `destatis-laufend-genesis-61231-holzpreise-lange-reihe`
- **Statistisches Bundesamt (Destatis) (o. J.):** GENESIS-Online, Tabellen 61241: Erzeugerpreisindex gewerblicher Produkte, Monatswerte für Nadelschnittholz (GP 16 10 10 350), 2015–2026.
  freie Fassung <https://genesis.destatis.de/datenbank/online?sequenz=statistikTabellen&selectionname=61241>
  Hindernis: frei, von Hand abrufbar (REST-Schnittstelle nur mit Anmeldung (Gastzugang abgelehnt); Fachserie 17 Reihe 2 nur bis Dezember 2022). Wofür: Lückenlose Monatsreihe Nadelschnittholz gegen Rohholzindex 2017–2026 (FC-AA30).
  Nachweis: teilweise bestätigt – Güternummer aus Fachserie 17 Reihe 2, Heft 12/2022, Tabelle 1.1 (Steckbrief destatis-2023-fachserie17-r2-nadelschnittholz).
  Anmerkung: Welche Tabellennummer die Monatswerte je Güterposition enthält, ist nicht geprüft.
  Suche: `GENESIS 61241 Nadelschnittholz 16 10 10 350 Monate` · Kennung: `destatis-laufend-genesis-61241-nadelschnittholz-monate`
- **Thünen-Institut (2025):** Thünen Project Brief 2025/23 (Wirtschaftlichkeit von Karpfenteichbetrieben).
  freie Fassung <https://www.thuenen.de/media/publikationen/project_brief/Project_brief_2025_23.pdf>
  Hindernis: frei, von Hand abrufbar (Abruf lieferte HTTP 429 (Ratenbegrenzung), nicht wiederholt). Wofür: Aktuelle Kosten und Erlöse typischer Karpfenteichbetriebe in Ostdeutschland für das Teichmodul.
  Nachweis: teilweise bestätigt – Dateiadresse auf thuenen.de.
  Anmerkung: Genauer Titel und Autoren nicht ermittelt.
  Suche: `Thünen Project brief 2025/23 Karpfen` · Kennung: `thuenen-2025-project-brief-karpfen`
- **Thüringer Ministerium (oberste Forstbehörde) (2021):** Zweite Verwaltungsvorschrift zur Änderung der Verwaltungsvorschrift „Landeseinheitliche Kennzeichnung von Erholungswegen im Wald und in der freien Landschaft“.
  Fundort <https://www.dinmedia.de/en/administrative-provision/erholungswegkennzvvaendvv-th-2/350479286>
  Hindernis: frei, von Hand abrufbar (Thüringer Staatsanzeiger, Fundstelle nicht ermittelt). Wofür: Aktuelle Fassung der Kennzeichnungsregeln für Erholungswege.
  Nachweis: teilweise bestätigt – DIN Media https://www.dinmedia.de/en/administrative-provision/erholungswegkennzvvaendvv-th-2/350479286.
  Anmerkung: Datum 08.12.2021 laut DIN-Media-Verzeichnis; Staatsanzeiger-Fundstelle und erste Änderung nicht ermittelt. Benötigt wird der Wortlaut der Änderungsvorschrift (Staatsanzeiger oder Fassung des Ministeriums).
  Suche: `Zweite Verwaltungsvorschrift Änderung Kennzeichnung Erholungswege Thüringen 08.12.2021 Staatsanzeiger` · Kennung: `tm-2021-zweite-aenderung-vwv-erholungswege`
- **Thüringer Ministerium für Landwirtschaft, Forsten, Umwelt und Naturschutz (oberste Forstbehörde) (2012):** Verwaltungsvorschrift „Landeseinheitliche Kennzeichnung von Erholungswegen im Wald und in der freien Landschaft“.
  Fundort <https://dinmedia.de/en/administrative-provision/erholungswegkennzvv-th/154670786>
  Hindernis: frei, von Hand abrufbar (Thüringer Staatsanzeiger Nr. 22/2012, S. 701 ff.; Auszug im Praxisleitfaden des Wirtschaftsministeriums). Wofür: Kennzeichnung von Erholungswegen im Wald.
  Nachweis: teilweise bestätigt – DIN Media (ErholungswegKennzVV TH:2012-04-17) https://dinmedia.de/en/administrative-provision/erholungswegkennzvv-th/154670786; Praxisleitfaden https://wirtschaft.thueringen.de/fileadmin/user_upload/Publikationen/Pub-Praxisleitfaden-Touristische-Wanderwegekonzeption-022018.pdf.
  Anmerkung: Datum 17.04.2012; Rechtsgrundlage 1. DVO ThürWaldG. Ministeriumsbezeichnung nach Ressortzuschnitt 2012. Änderung siehe tm-2021-zweite-aenderung-vwv-erholungswege. Benötigt wird der Wortlaut der Verwaltungsvorschrift (Staatsanzeiger oder Fassung des Ministeriums).
  Suche: `"Landeseinheitliche Kennzeichnung von Erholungswegen" Thüringer Staatsanzeiger 22/2012 S. 701` · Kennung: `tmlfun-2012-vwv-erholungswege`
- **Unabhängiges Landeszentrum für Datenschutz Schleswig-Holstein (ULD) (o. J.):** Hinweise Wildkameras.
  freie Fassung <https://www.datenschutzzentrum.de/uploads/video/Hinweise_Wildkameras.pdf>
  Hindernis: frei, von Hand abrufbar (PDF frei verlinkt, automatischer Abruf am 21.12.2026 mit HTTP 403 abgewiesen; von Hand im Browser abrufen). Wofür: Vierte Aufsichtsbehörde (neben Thüringen, Hessen, Niedersachsen, Mecklenburg-Vorpommern) zu Wildkameras im Wald; Vergleich der Auflagen und Speicherfristen im Eintrag alltag/wildkameras-datenschutz.
  Nachweis: teilweise bestätigt – Suchergebnis mit Titel und Adresse https://www.datenschutzzentrum.de/uploads/video/Hinweise_Wildkameras.pdf (Inhalt und Jahr nicht geprüft).
  Anmerkung: Erscheinungsjahr unbekannt.
  Suche: `"Hinweise Wildkameras" datenschutzzentrum.de ULD` · Kennung: `uld-sh-laufend-hinweise-wildkameras`
- **Zentrale Geschäftsstelle der Gutachterausschüsse für Immobilienwerte des Landes Hessen (2026):** Immobilienmarktbericht Hessen 2026 (Abschnitt forstwirtschaftliche Flächen).
  Hindernis: frei, von Hand abrufbar (Downloadcenter skriptgesteuert; direkter PDF-Link liefert HTTP 404). Wofür: Waldpreise je m² in Hessen und im Odenwald, um die Angebotspreise 1–3 €/m² (FC-AA10) mit Kaufpreisen zu vergleichen.
  Nachweis: teilweise bestätigt – Downloadcenter https://gds.hessen.de (Eintrag sichtbar, Datei nicht abrufbar).
  Suche: `"Immobilienmarktbericht Hessen 2026" forstwirtschaftliche Flächen` · Kennung: `gutachterausschuss-he-2026-immobilienmarktbericht`
- **Zhang, Daowei; Stenger, Anne (2014):** Timber insurance: perspectives from a legal case and a preliminary review of practices throughout the world. *New Zealand Journal of Forestry Science* 44(Suppl 1): S9.
  DOI [10.1186/1179-5395-44-S1-S9](<https://doi.org/10.1186/1179-5395-44-S1-S9>) · ISSN 1179-5395
  Hindernis: frei, von Hand abrufbar (Zeitschrift ist frei zugänglich, die Verlagsseite leitet automatische Abrufe aber auf eine Anmeldeseite um). Wofür: Länderübersicht zum versicherten Waldanteil und zu Versicherungsmodellen weltweit; prüfen, ob Deutschland mit einer Zahl vorkommt (alltag/versicherungen.md).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1186/1179-5395-44-S1-S9.
  Suche: `Zhang Stenger 2014 Timber insurance preliminary review of practices throughout the world` · Kennung: `zhang-2014-timber-insurance-review`

### Amtliche Dokumente, Daten und Landesrecht

- **Amphibien- und Reptilienschutz in Thüringen e. V.; Thüringer Landesamt für Umwelt, Bergbau und Naturschutz (TLUBN) (2025):** Naturschutzreport Heft 31: Amphibien und Reptilien in Thüringen. Jena. (Naturschutzreport 31).
  Hindernis: frei, von Hand abrufbar (TLUBN-Seite mit Captcha; Druckausgabe ca. 500 S.). Wofür: Thüringer Amphibien und Reptilien, u. a. Feuersalamander und Phänologie.
  Nachweis: teilweise bestätigt – Lacerta-Bibliografie https://www.lacerta.de/AF/Bibliografie/BIB_17584.pdf.
  Anmerkung: Titel ist Arbeitstitel (Haupttitel nicht bestätigt). Enthält u. a. Beiträge zum Fadenmolch, zu Feuersalamander-Gewässern und zur Gefährdung durch den Klimawandel. Ob eine freie PDF-Fassung besteht, ist offen.
  Suche: `Naturschutzreport Heft 31 2025 Jena Amphibien Reptilien Thüringen` · Kennung: `ars-2025-naturschutzreport-31`
- **Freistaat Thüringen (1994):** Thüringer Forstfachhochschulgesetz vom 23. März 1994.
  Hindernis: frei, von Hand abrufbar (GVBl. 1994 S. 320; nicht als Datei gefunden). Wofür: Errichtung, Rechtsform und Aufgaben der Fachhochschule Schwarzburg.
  Nachweis: teilweise bestätigt – Aufhebung in Art. 23 des Gesetzes vom 25.10.2011 https://parldok.thueringer-landtag.de/ParlDok/dokument/42945/gesetz_und_verordnungsblatt_nr_9_2011.pdf.
  Suche: `GVBl. Thüringen 1994 S. 320 Forstfachhochschulgesetz Schwarzburg` · Kennung: `thueringen-1994-forstfachhochschulgesetz`
- **Freistaat Thüringen (2010):** Thüringer Ausbildungs- und Prüfungsordnung für den gehobenen technischen Forstdienst vom 15. November 2010.
  Hindernis: frei, von Hand abrufbar (GVBl. 2010 S. 384; Landesrechtsportal für den automatischen Abruf gesperrt). Wofür: Wortlaut des heutigen zwölfmonatigen Anwärterdienstes.
  Nachweis: teilweise bestätigt – Zitiert in GVBl. 2014 Nr. 11 S. 724 https://parldok.thueringer-landtag.de/ParlDok/dokument/53727/gesetz-und-verordnungsblatt-nr-11-2014.pdf.
  Suche: `ThürAPOgtFD 15. November 2010 GVBl. S. 384` · Kennung: `thueringen-2010-thuerapogtfd`
- **Freistaat Thüringen (2014):** Thüringer Verordnung über die Ausübung der Jagd im Nationalpark Hainich (ThürJagdNPHVO) vom 18. Juli 2014.
  freie Fassung <https://parldok.thueringer-landtag.de/ParlDok/dokument/53420/gesetz_und_verordnungsblatt_nr_8_2014.pdf>
  Hindernis: frei, von Hand abrufbar (Im GVBl. 8/2014, frei in der Parlamentsdokumentation; der Server schließt automatische Abrufe aus.). Wofür: Ob und wo im Nationalpark Hainich Hochsitze und Drückjagdstände errichtet werden dürfen.
  Nachweis: teilweise bestätigt – Nationalparkplan Hainich 2023, S. 75 (Steckbrief nlp-hainich-2023-nationalparkplan), https://www.nationalpark-hainich.de/fileadmin/Medien/Downloads/Veroeffentlichungen/Fachpublikationen/NLP-Plan-Hainich-2023-final.pdf.
  Anmerkung: Bezeichnung aus dem Inhaltsverzeichnis des GVBl. 8/2014, nur im Suchauszug gesehen; Seite nicht ermittelt.
  Suche: `Jagdverordnung Nationalpark Hainich 18. Juli 2014 GVBl Thüringen` · Kennung: `thueringen-2014-jagdverordnung-nationalpark-hainich`
- **Freistaat Thüringen (2016):** Thüringer Ausbildungs- und Prüfungsordnung für Jäger, Falkner und Jagdaufseher (ThürAPOJ) vom 6. Dezember 2016.
  Hindernis: frei, von Hand abrufbar. Wofür: Umfang und Inhalte der Jagdaufseher- und Falknerprüfung, Zugang mit eingeschränkter Jägerprüfung.
  Nachweis: teilweise bestätigt – https://ljv-thueringen.de/bildung/jaegerpruefung/.
  Suche: `Gesetz- und Verordnungsblatt für den Freistaat Thüringen, Ausgabe vom 30.12.2016; auch über das Landesrechtsportal` · Kennung: `thuerapoj-2016`
- **Freistaat Thüringen (2026):** Gesetz- und Verordnungsblatt für den Freistaat Thüringen 2026, ab Nr. 12.
  Fundort <https://parldok.thueringer-landtag.de/>
  Hindernis: frei, von Hand abrufbar (Ausgaben bei der Suche am 23.12.2026 nicht gefunden). Wofür: Ob die Vierte Änderung der Thüringer Jagdzeitenverordnung verkündet ist.
  Nachweis: unbestätigt – Nr. 11 (ausgegeben 27.11.2026) ist die letzte belegte Ausgabe.
  Anmerkung: Die Nummern 7 bis 10 stehen als eigene Einträge in dieser Liste. Ob 2026 weitere Ausgaben erschienen sind, ist nicht belegt.
  Suche: `Gesetz- und Verordnungsblatt Thüringen 2026 Jagdzeitenverordnung` · Kennung: `th-gvbl-2026-ab-nr12`
- **Freistaat Thüringen, oberste Jagdbehörde bzw. Landesjagdverband Thüringen (o. J.):** Thüringer Prüfungsordnung zur Durchführung von Brauchbarkeitsprüfungen für Jagdhunde (JagdBrauchPrO TH).
  Hindernis: frei, von Hand abrufbar (Amtliches Landesrechtsportal Thüringen für automatisierte Abrufe gesperrt (nicht umgangen); Fundstelle und Fassung nicht ermittelt). Wofür: Anforderungen an brauchbare Jagdhunde in Thüringen (Fächer, Prüfungsstellen) für die Hunde-Infrastruktur im Spiel.
  Nachweis: teilweise bestätigt – Inhaltsverzeichnis eines Thüringer Jagdrechtskommentars (Leseprobe): https://www.lehmanns.ch/media/13326/1.
  Suche: `JagdBrauchPrO TH Brauchbarkeitsprüfung Jagdhunde Thüringen Prüfungsordnung` · Kennung: `ljv-th-jagdbrauchpro-th`
- **Freistaat Thüringen, Wirtschaftsministerium (2018):** Praxisleitfaden Touristische Wanderwegekonzeption (Februar 2018).
  Hindernis: frei, von Hand abrufbar (Server verlangt ein Captcha; von Hand zu laden). Wofür: Mögliche Kostensätze für Bänke, Tafeln, Wegweiser und Wegepflege in Thüringen.
  Nachweis: teilweise bestätigt – Titel nur aus einem Suchtreffer auf wirtschaft.thueringen.de; Inhalt nicht gesehen.
  Anmerkung: Ob Kostensätze enthalten sind, ist nicht geprüft.
  Suche: `"Praxisleitfaden" "Touristische Wanderwegekonzeption" Thüringen 2018` · Kennung: `tmwwdg-2018-praxisleitfaden-wanderwegekonzeption`
- **Stadt Jena (2024):** Satzung über die Erhebung der Hundesteuer in der Stadt Jena (aktuelle Fassung, Ortsrecht B 2).
  Fundort <https://rathaus.jena.de/system/files/2024-12/b02.pdf>
  Hindernis: frei, von Hand abrufbar (Abruf lieferte die Seite „Zugriff verweigert“ (Schutz gegen automatischen Abruf, nicht umgangen); ältere Fassung vom 03.04.2017 war frei, enthält aber noch keine Jagdhundregel). Wofür: Steuersatz und die laut Suchauszug enthaltene Ermäßigung für brauchbare Jagdhunde mit festgestellter Brauchbarkeitsstufe nach § 1 Abs. 4 ThürJHVO (Jena als großstädtischer Vergleich).
  Nachweis: teilweise bestätigt – Suchmaschinenauszug zur Datei https://rathaus.jena.de/system/files/2024-12/b02.pdf.
  Anmerkung: Genaues Datum der geltenden Fassung nicht ermittelt; jahr nach Ablageordner 2024-12 geschätzt.
  Suche: `Jena Hundesteuersatzung b02.pdf Jagdhund ThürJHVO Brauchbarkeit` · Kennung: `jena-2024-hundesteuersatzung`
- **ThüringenForst – Anstalt öffentlichen Rechts (2014):** Geschäftsbericht 2013.
  Hindernis: frei, von Hand abrufbar (Kein Original online gefunden; Herausgeber oder Landesbibliothek anfragen). Wofür: Rückgang von 299 auf 282 Reviere, neue Forstamtsstruktur ab 2014, Beamte und Tarifbeschäftigte 2012–2014.
  Nachweis: unbestätigt.
  Anmerkung: Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.
  Suche: `ThüringenForst Geschäftsbericht 2013 Reviere 299 282` · Kennung: `thueringenforst-2014-geschaeftsbericht-2013`
- **Thüringer Landesamt für Statistik (2000):** Studierende an Hochschulen in Thüringen, Ausgaben 1998 bis 2002.
  Hindernis: frei, von Hand abrufbar (Ausgaben 2005 und 2007 sind online, die älteren nicht; Anfrage beim Landesamt). Wofür: Absolventen und Frauenanteil in Schwarzburg um 1999.
  Nachweis: teilweise bestätigt – Reihe belegt durch https://statistik.thueringen.de/webshop/pdf/2005/02301_2005_00.pdf.
  Suche: `Thüringer Landesamt für Statistik Studierende an Hochschulen 1999 Schwarzburg` · Kennung: `tls-2000-studierende-hochschulen`
- **Thüringer Landesamt für Umwelt, Bergbau und Naturschutz (o. J.):** Kartieranleitung der Offenland-Biotopkartierung Thüringen (OBK 2) mit Biotoptypenschlüssel und Kartierergebnissen nach Biotoptyp.
  Hindernis: frei, von Hand abrufbar (Landesamtsseite mit Link11-Bot-Prüfung; nicht umgangen. Ob Kartieranleitung und Flächenstatistik je Biotoptyp öffentlich sind, ist ungeklärt.). Wofür: Getrennte Thüringer Flächen für Röhrichte, Großseggenriede, Nasswiesen, Kleinseggenriede und Moortypen sowie die amtlichen Erfassungsschwellen – ersetzt die zusammengefassten Werte im Lagebericht.
  Nachweis: teilweise bestätigt – Lage der Natur in Thüringen 2024, S. 29 (Basisdurchgang 1996–2013, OBK 2 seit 2017; Steckbrief tmuen-2024-lage-der-natur-thueringen).
  Anmerkung: Jahr und genauer Titel der aktuellen Kartieranleitung nicht ermittelt.
  Suche: `Offenland-Biotopkartierung Thüringen OBK Kartieranleitung Biotoptypen TLUBN` · Kennung: `tlubn-offenland-biotopkartierung-kartieranleitung`
- **Thüringer Landesamt für Umwelt, Bergbau und Naturschutz (2022):** Register der Thüringer Talsperren, Hochwasserrückhaltebecken und Stauteiche.
  Hindernis: frei, von Hand abrufbar (tlubn.thueringen.de zeigt Link11-Bot-Prüfung; Pfad aus einer gekürzten Endnote erschlossen). Wofür: Stauraum, Fläche und Zweck aller Thüringer Talsperren und Stauteiche für die Objektart See/Talsperre.
  Nachweis: teilweise bestätigt – Thüringer Landtag Drs. 7/6725, Antwort 10 (https://parldok.thueringer-landtag.de/ParlDok/dokument/89579/klassifizierung_von_stauanlagen_respektive_wasserwirtschaftlichen_anlagen_in_thueringen.pdf).
  Suche: `Talsperrenregister ThuerWG 2022 TLUBN` · Kennung: `tlubn-2022-talsperrenregister`
- **Thüringer Landesamt für Umwelt, Bergbau und Naturschutz (TLUBN) (o. J.):** Liste der FFH-Lebensraumtypen in Thüringen mit Flächenangaben (Wald-Lebensraumtypen).
  Hindernis: frei, von Hand abrufbar (TLUBN-PDF lieferte beim automatischen Abruf HTML statt PDF). Wofür: Flächen der Wald-Lebensraumtypen in Thüringen.
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel; ein früherer Abruf scheiterte, genaue Bezeichnung und URL nicht ermittelt. Websuche ohne Treffer. Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.
  Suche: `TLUBN Lebensraumtypen Thüringen Liste Fläche Natura 2000 tlubn.thueringen.de` · Kennung: `tlubn-laufend-liste-wald-lrt-flaechen`
- **Thüringer Landesamt für Umwelt, Bergbau und Naturschutz (TLUBN) (o. J.):** Vergleich der Erhaltungszustände der FFH-Lebensraumtypen und Arten in Thüringen 2013 und 2019.
  Hindernis: frei, von Hand abrufbar (TLUBN-PDF lieferte beim automatischen Abruf HTML statt PDF). Wofür: Entwicklung der Erhaltungszustände der Wald-Lebensraumtypen in Thüringen.
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel; genaue Bezeichnung und URL nicht ermittelt. Älterer Stand 2007–2012: Lux u. a. 2014 (Steckbrief lux-2014-ehz-ffh-thueringen, nur Leseprobe). Titelsuche am 25.12.2026 in Crossref, OpenAlex, DNB ohne passenden Treffer.
  Suche: `TLUBN Vergleich Erhaltungszustand FFH 2013 2019 Thüringen` · Kennung: `tlubn-laufend-vergleich-ehz-2013-2019`
- **Thüringer Landtag (2011):** Beschlussempfehlung zum Thüringer Gesetz über die Reform der Forstverwaltung (Drucksache 5/3375).
  Hindernis: frei, von Hand abrufbar (Direktadresse führt auf einen Dienst mit Zugangsprüfung). Wofür: Änderungen des Landtags an Personal- und Strukturregeln.
  Nachweis: teilweise bestätigt – Beschlussempfehlung genannt im Protokoll der 68. Plenarsitzung vom 14.10.2011, https://parldok.thueringer-landtag.de/ParlDok/dokument/42884/68_plenarsitzung.pdf (nur im Suchauszug gesehen).
  Suche: `Thüringer Landtag Drucksache 5/3375 Forstverwaltung Beschlussempfehlung` · Kennung: `tlt-2011-drs-5-3375-forstreform`
- **Thüringer Landtag (Herausgeber); Freistaat Thüringen (2026):** Gesetz- und Verordnungsblatt für den Freistaat Thüringen 2026 Nr. 10.
  Hindernis: frei, von Hand abrufbar (frei über ParlDok des Thüringer Landtags; Suchseite für Automaten gesperrt (403)). Wofür: Neue Landesvorschriften August bis Dezember 2026 (Jagd, Wald, Naturschutz) prüfen.
  Nachweis: teilweise bestätigt – Nummernfolge belegt durch Nr. 6 (ausgegeben 23.07.2026) https://parldok.thueringer-landtag.de/ParlDok/dokument/108471 und Nr. 11 (ausgegeben 27.11.2026).
  Anmerkung: Ausgabedatum und Inhalt nicht ermittelt; liegt zwischen Nr. 6 (23.07.2026) und Nr. 11 (27.11.2026). Für das Projekt wichtige Änderungen dort suchen (z. B. Vierte Änderung ThürJZVO).
  Suche: `"Gesetz- und Verordnungsblatt" Thüringen 2026 "Nr. 10" parldok` · Kennung: `gvbl-th-2026-nr10`
- **Thüringer Landtag (Herausgeber); Freistaat Thüringen (2026):** Gesetz- und Verordnungsblatt für den Freistaat Thüringen 2026 Nr. 7.
  Hindernis: frei, von Hand abrufbar (frei über ParlDok des Thüringer Landtags; Suchseite für Automaten gesperrt (403)). Wofür: Neue Landesvorschriften August bis Dezember 2026 (Jagd, Wald, Naturschutz) prüfen.
  Nachweis: teilweise bestätigt – Nummernfolge belegt durch Nr. 6 (ausgegeben 23.07.2026) https://parldok.thueringer-landtag.de/ParlDok/dokument/108471 und Nr. 11 (ausgegeben 27.11.2026).
  Anmerkung: Ausgabedatum und Inhalt nicht ermittelt; liegt zwischen Nr. 6 (23.07.2026) und Nr. 11 (27.11.2026). Für das Projekt wichtige Änderungen dort suchen (z. B. Vierte Änderung ThürJZVO).
  Suche: `"Gesetz- und Verordnungsblatt" Thüringen 2026 "Nr. 7" parldok` · Kennung: `gvbl-th-2026-nr7`
- **Thüringer Landtag (Herausgeber); Freistaat Thüringen (2026):** Gesetz- und Verordnungsblatt für den Freistaat Thüringen 2026 Nr. 8.
  Hindernis: frei, von Hand abrufbar (frei über ParlDok des Thüringer Landtags; Suchseite für Automaten gesperrt (403)). Wofür: Neue Landesvorschriften August bis Dezember 2026 (Jagd, Wald, Naturschutz) prüfen.
  Nachweis: teilweise bestätigt – Nummernfolge belegt durch Nr. 6 (ausgegeben 23.07.2026) https://parldok.thueringer-landtag.de/ParlDok/dokument/108471 und Nr. 11 (ausgegeben 27.11.2026).
  Anmerkung: Ausgabedatum und Inhalt nicht ermittelt; liegt zwischen Nr. 6 (23.07.2026) und Nr. 11 (27.11.2026). Für das Projekt wichtige Änderungen dort suchen (z. B. Vierte Änderung ThürJZVO).
  Suche: `"Gesetz- und Verordnungsblatt" Thüringen 2026 "Nr. 8" parldok` · Kennung: `gvbl-th-2026-nr8`
- **Thüringer Landtag (Herausgeber); Freistaat Thüringen (2026):** Gesetz- und Verordnungsblatt für den Freistaat Thüringen 2026 Nr. 9.
  Hindernis: frei, von Hand abrufbar (frei über ParlDok des Thüringer Landtags; Suchseite für Automaten gesperrt (403)). Wofür: Neue Landesvorschriften August bis Dezember 2026 (Jagd, Wald, Naturschutz) prüfen.
  Nachweis: teilweise bestätigt – Nummernfolge belegt durch Nr. 6 (ausgegeben 23.07.2026) https://parldok.thueringer-landtag.de/ParlDok/dokument/108471 und Nr. 11 (ausgegeben 27.11.2026).
  Anmerkung: Ausgabedatum und Inhalt nicht ermittelt; liegt zwischen Nr. 6 (23.07.2026) und Nr. 11 (27.11.2026). Für das Projekt wichtige Änderungen dort suchen (z. B. Vierte Änderung ThürJZVO).
  Suche: `"Gesetz- und Verordnungsblatt" Thüringen 2026 "Nr. 9" parldok` · Kennung: `gvbl-th-2026-nr9`
- **Thüringer Ministerium für Infrastruktur und Landwirtschaft bzw. Nachfolgeressort (Forsten) (2025):** Förderrichtlinie „Waldumweltmaßnahmen“ in der 2025 geänderten Fassung (mit Fördergegenstand „Verzicht auf die Nutzung von Habitatbäumen und stehendem Totholz“) samt Anlagen.
  Hindernis: frei, von Hand abrufbar (Die Landesseiten (umwelt.thueringen.de, infrastruktur-landwirtschaft.thueringen.de) zeigen automatisierten Abrufen eine Link11-Bot-Prüfung; nicht umgangen. Förderdatenbank des Bundes führt nur die Fassung vom 24.01.2024 ohne Anlagen. Datum und Fundstelle der Änderung nicht ermittelt; möglicherweise nur im Portal PORTIA oder bei ThüringenForst als Dokument.). Wofür: Fördersatz (je Baum oder je ha und Jahr), Qualitätskriterien und Bindungsdauer des neuen Fördergegenstands Habitatbäume/stehendes Totholz (Laubbäume ab 35 cm BHD) für die Einnahmeseite eines Thüringer Waldbetriebs im Spiel; prüfen, ob die Sätze 50/200/130 €/ha·a der Fassung 2024 unverändert gelten.
  Nachweis: teilweise bestätigt – Mitgliederinformation des Waldbesitzerverbands Thüringen 2025, S. 2: https://wbv-thueringen.de/wp-content/uploads/2025/06/Beantragung-der-Forstlichen-Foerderung.pdf; Fassung 2024: https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Land/Thueringen/waldumweltmassnahmen.html.
  Anmerkung: Fassung vom 24.01.2024 ist vollständig ausgewertet (Steckbrief tmil-2024-richtlinie-waldumweltmassnahmen). Laut einem Hinweis in der Wissensbasis (foerderung-thueringen-und-bund.md, offene Fragen) sind seit 2026 keine Erstanträge mehr möglich; dann wäre das Werk für das Spiel nur noch für bestehende Verpflichtungen bis 2027 relevant.
  Suche: `Förderrichtlinie Waldumweltmaßnahmen Thüringen 2025 Habitatbäume stehendes Totholz Anlage Zuwendung` · Kennung: `tmil-2025-richtlinie-waldumweltmassnahmen-aenderung`
- **Thüringer Ministerium für Landwirtschaft, Naturschutz und Umwelt (2006):** Forstbericht 2006.
  Hindernis: frei, von Hand abrufbar (Kein Original online gefunden; Herausgeber oder Landesbibliothek anfragen). Wofür: Reviere vor und nach der Neuordnung 2005, Personal, Altersstruktur.
  Nachweis: unbestätigt.
  Anmerkung: Titelsuche am 25.12.2026 in Crossref, DNB ohne passenden Treffer.
  Suche: `"Forstbericht 2006" Thüringen Ministerium für Landwirtschaft, Naturschutz und Umwelt` · Kennung: `tmlnu-2006-forstbericht-thueringen`
- **Thüringer Ministerium für Umwelt, Energie, Naturschutz und Forsten (TMUENF) (2026):** Vierte Verordnung zur Änderung der Thüringer Jagdzeitenverordnung.
  Hindernis: frei, von Hand abrufbar (GVBl. über ParlDok bzw. Landesrechtsportal; Erlass nicht bestätigt). Wofür: Geänderte Jagdzeiten (Rehwild ab 1. April, Bachen, Goldschakal, Wolf).
  Nachweis: teilweise bestätigt – BUND Thüringen, Stellungnahme zum Entwurf vom 17.07.2026 https://www.bund-thueringen.de/fileadmin/thueringen/Verfahrensbeteiligung/2026-07-17-Stellungnahme-Jagdzeitenverordnung-BUND-Thueringen.pdf.
  Anmerkung: Belegt ist nur der Entwurf im Anhörungsverfahren (Juli 2026); ob und wann die Verordnung verkündet wurde, ist offen. Stammverordnung: ThürJZVO vom 8. Juni 1999 (GVBl. S. 381), Portalfassung Stand 2019 (Steckbrief thuerjzvo-2019).
  Suche: `"Vierte Verordnung zur Änderung der Thüringer Jagdzeitenverordnung" GVBl. 2026` · Kennung: `thuerjzvo-2026-vierte-aenderung`
