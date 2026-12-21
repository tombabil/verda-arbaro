---
titel: Beschaffungsliste – Literatur, die dem Projekt noch fehlt
thema: beschaffungsliste
status: offen
stand: 2026-12-21
geltung: Deutschland, Schwerpunkt Thüringen
quellen: []
---

# Beschaffungsliste

Diese Liste nennt alle Werke, die für die Wissensbasis gebraucht werden, dem Projekt aber noch nicht im Volltext vorliegen. Sie ist als Arbeitsliste für die Beschaffung gedacht: über Bibliothek, Fernleihe, Buchhandel oder einen Abruf von Hand. Je Eintrag steht genau ein Werk.

**Maschinenlesbare Fassung.** Stammdatei ist `wissen/beschaffungsliste.json` (eine Liste von Objekten, ein Werk je Objekt, mit Autoren, Titel, Fundstelle, DOI, ISBN, Webadressen, Hindernis, Suchzeichenfolge und Nachweisstatus). Diese Seite wird daraus mit `werkzeuge/baue_beschaffungsliste.py` erzeugt und nicht von Hand bearbeitet.

**Regel.** Die Liste wird nach jeder Recherche fortgeschrieben. Neue Lücken kommen hinzu; beschaffte und ausgewertete Werke werden gestrichen und erhalten einen Quellensteckbrief unter `quellen/`. Inhaltliche offene Fragen stehen weiter in `nachrecherche.md`; hier steht nur, was zu beschaffen ist.

**Stand:** 21.12.2026.

## Zählung

**Werke gesamt: 476**, davon 48 mit Vorrang; 248 mit DOI, 48 mit ISBN, 125 mit freier Fassung.

| Abschnitt | Werke | davon Vorrang |
|---|---:|---:|
| Waldbau, Dauerwald und Plenterwald | 54 | 14 |
| Wachstum, Ertrag, Standort und Relief | 40 | 0 |
| Boden, Wasser und Kohlenstoff | 28 | 2 |
| Störungen: Käfer, Sturm, Dürre, Klima | 61 | 8 |
| Wild, Jagd, Verbiss und Schäle | 82 | 9 |
| Wolf, Luchs, Muffelwild und weitere Wildarten | 58 | 7 |
| Vögel, Klanglandschaft und akustisches Monitoring | 33 | 2 |
| Arten, Totholz, Naturschutz und Rewilding | 51 | 0 |
| Recht, Betrieb, Ökonomie und Holzernte | 50 | 1 |
| Amtliche Dokumente, Daten und Landesrecht | 19 | 5 |

| Nachweis | Werke |
|---|---:|
| verifiziert | 299 |
| teilweise bestätigt | 119 |
| unbestätigt | 58 |

| Hindernis | Werke |
|---|---:|
| Bezahlschranke | 177 |
| nur gedruckt | 68 |
| frei, von Hand abrufbar | 152 |
| nicht veröffentlicht | 30 |
| Zugang ungeklärt | 49 |

| Typ | Werke |
|---|---:|
| amtlich | 57 |
| bericht | 36 |
| buch | 45 |
| buchkapitel | 8 |
| datensatz | 6 |
| dissertation | 9 |
| sonstiges | 30 |
| zeitschriftenartikel | 285 |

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
- **Bolte, Andreas; Höhl, M.; Hennig, Petra; Schad, Tobias; Kroiher, Franz; Seintsch, Björn; Englert, Hermann; Rosenkranz, Lydia (2021):** Zukunftsaufgabe Waldanpassung. *AFZ-DerWald*, Heft 4/2021: 12–16.
  Hindernis: Bezahlschranke (Fachzeitschrift, Heftarchiv kostenpflichtig). Wofür: Herleitung der 2,85 Mio. ha Risikobestände (Fichte, Buche), der nötigen Umbaufläche von rund 100.000 ha je Jahr und der Kosten bis 2050 (14–43 Mrd. €), die im Thünen Working Paper 306 nur übernommen werden.
  Nachweis: teilweise bestätigt – Zitiert im UBA-Indikator FW-R-1 (Fußnote 118) und in Thünen Working Paper 306 (Bolte et al. 2026), Literaturverzeichnis.
  Anmerkung: Vornamen teils nicht ermittelt.
  Suche: `"Zukunftsaufgabe Waldanpassung" AFZ-DerWald 4/2021 Bolte` · Kennung: `bolte-2021-zukunftsaufgabe-waldanpassung`
- **Emborg, Jens (1998):** Understorey light conditions and regeneration with respect to the structural dynamics of a near-natural temperate deciduous forest in Denmark. *Forest Ecology and Management* 106(2–3): 83–95.
  DOI [10.1016/S0378-1127(97)00299-5](<https://doi.org/10.1016/S0378-1127(97)00299-5>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/S0378-1127(97)00299-5>
  Hindernis: Bezahlschranke (Elsevier, kein freies Manuskript gefunden). Wofür: Gemessenes relatives Licht unter Buchen-Naturwald (Suserup, Dänemark) je Entwicklungsphase, Lichtwerte unter geschlossenem Dach (häufig als 'unter 6 %' zitiert) und Lichtschwellen der Buchenverjüngung; Prüfung der Untergrenze im Kern.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/S0378-1127(97)00299-5.
  Suche: `"Understorey light conditions and regeneration with respect to the structural dynamics" Emborg 1998` · Kennung: `emborg-1998-licht-verjuengung-naturwald`
- **Gerold, D.; Biehl, R. (1992):** Vergleich zwischen Buchenplenterwald und Buchenbetriebsklasse. *Allgemeine Forstzeitschrift (AFZ)*: 91–94.
  Hindernis: nur gedruckt (Jahrgang 1992 nicht online; Bibliothek oder Fernleihe). Wofür: Zielvorräte und Stammzahlkurven der Thüringer Buchenplenterwälder.
  Nachweis: teilweise bestätigt – Zitiert in Hessenmöller u. a. 2018, Literaturliste laut Crossref https://api.crossref.org/works/10.1080/02827581.2018.1453081.
  Anmerkung: Nur sekundär belegt; Jahrgangsband und Heft der AFZ 1992 nicht ermittelt. Vornamen nicht ermittelt.
  Suche: `"Vergleich zwischen Buchenplenterwald und Buchenbetriebsklasse" Gerold Biehl 1992 AFZ` · Kennung: `gerold-1992-buchenplenterwald-betriebsklasse`
- **Haywood, Andrew; Spiecker, Heinrich (2002):** A Methodology for the Retrospective Analysis of the Releasement Response of Old Aged European Beech Trees. In: von Gadow, Klaus; Nagel, Jürgen; Saborowski, Joachim (Hrsg.): *Continuous Cover Forestry*. Dordrecht, Springer Netherlands, S. 217–230.
  DOI [10.1007/978-94-015-9886-6_17](<https://doi.org/10.1007/978-94-015-9886-6_17>) · ISBN 978-90-481-6035-8 · Fundort <https://doi.org/10.1007/978-94-015-9886-6_17>
  Hindernis: Bezahlschranke (Springer-Buchkapitel). Wofür: Zuwachsreaktion 80–150-jähriger Buchen auf Freistellung in Abhängigkeit von Ausgangsgröße und Alter; Prüfung der Lübecker Aussage, Durchforstung fördere Buchen nur bis etwa 40 cm BHD merklich.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/978-94-015-9886-6_17.
  Anmerkung: Herausgeber des Sammelbands nach Kenntnis, nicht über Crossref geprüft.
  Suche: `Haywood Spiecker 2002 releasement response old aged European beech Continuous Cover Forestry` · Kennung: `haywood-spiecker-2002-freistellung-alte-buchen`
- **Heiri, Caroline; Wolf, Annett; Rohrer, Lisa; Bugmann, Harald (2009):** Forty years of natural dynamics in Swiss beech forests: structure, composition, and the influence of former management. *Ecological Applications* 19(7): 1920–1934.
  DOI [10.1890/08-0516.1](<https://doi.org/10.1890/08-0516.1>) · ISSN 1051-0761
  Hindernis: Bezahlschranke (Wiley, laut OpenAlex closed, keine Repositoriumsfassung gefunden). Wofür: Zeitreihen über rund 40 Jahre aus sechs Schweizer Buchenreservaten: Entwicklung der Stammzahl in kleinen Durchmessern, Grundfläche und Durchmesserverteilung nach Nutzungsaufgabe – Prüfgröße für den Einwuchsrückgang ohne Nutzung im Modell.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1890/08-0516.1 und OpenAlex https://api.openalex.org/works/doi:10.1890/08-0516.1.
  Suche: `"Forty years of natural dynamics in Swiss beech forests" Heiri 2009 Ecological Applications` · Kennung: `heiri-2009-buchenreservate-dynamik`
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
- **Kunstler, Georges; Curt, Thomas; Bouchaud, Monique; Lepart, Jacques (2005):** Growth, mortality, and morphological response of European beech and downy oak along a light gradient in sub-Mediterranean forest. *Canadian Journal of Forest Research* 35(7): 1657–1668.
  DOI [10.1139/x05-097](<https://doi.org/10.1139/x05-097>) · ISSN 0045-5067
  Hindernis: Bezahlschranke (Canadian Science Publishing; HAL-Eintrag hal-02586474 ohne Datei). Wofür: Verknüpfung von Licht-Wachstums- und Wachstums-Sterbe-Funktion (SORTIE-Ansatz) für Buche: Sterberate der Buchenverjüngung bei wenig Licht. Für eine Sterbefunktion der Buchenverjüngung in Abhängigkeit vom Licht.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1139/x05-097.
  Suche: `Kunstler Curt Bouchaud Lepart 2005 beech downy oak light gradient mortality` · Kennung: `kunstler-2005-buche-flaumeiche-licht-sterblichkeit`
- **Petriţan, Any Mary; von Lüpke, Burghard; Petriţan, Ion Catalin (2007):** Effects of shade on growth and mortality of maple (Acer pseudoplatanus), ash (Fraxinus excelsior) and beech (Fagus sylvatica) saplings. *Forestry* 80(4): 397–412.
  DOI [10.1093/forestry/cpm030](<https://doi.org/10.1093/forestry/cpm030>) · ISSN 0015-752X
  Hindernis: Bezahlschranke (Oxford Academic, kein freier Volltext gefunden; das Göttinger Repositorium blockt automatische Abrufe). Wofür: Sterberaten von Buche, Bergahorn und Esche bei wenig Licht (bis 33 % ISF) unter Buchenschirm bei Göttingen; einzige gefundene Quelle mit einer Sterbe-Licht-Beziehung für diese drei Arten in Mitteleuropa. Für die lichtabhängige Sterblichkeit der Verjüngung unter dichtem Schirm.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1093/forestry/cpm030.
  Anmerkung: Begleitstudie zu Petriţan u. a. 2009 (EJFR, Steckbrief petritan-2009-buche-ahorn-esche-licht).
  Suche: `"Effects of shade on growth and mortality of maple" Petritan 2007 Forestry` · Kennung: `petritan-2007-schatten-ahorn-esche-buche-sterblichkeit`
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
- **Stancioiu, Petru Tudor; O'Hara, Kevin L. (2006):** Regeneration growth in different light environments of mixed species, multiaged, mountainous forests of Romania. *European Journal of Forest Research* 125(2): 151–162.
  DOI [10.1007/s10342-005-0069-3](<https://doi.org/10.1007/s10342-005-0069-3>) · ISSN 1612-4669
  Hindernis: Bezahlschranke (Springer, nicht frei). Wofür: Höhenzuwachs von Buche, Tanne und Fichte gegen Licht und Grundfläche im Bergmischwald; für den Vergleich Tanne/Buche im Schatten und die Frage, ob der Kern Tanne im Schatten wie Buche behandeln darf.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10342-005-0069-3.
  Suche: `Stancioiu O'Hara 2006 "Regeneration growth in different light environments"` · Kennung: `stancioiu-2006-verjuengung-licht-karpaten`
- **Szwagrzyk, Jerzy; Szewczyk, Janusz; Bodziarczyk, Jan (2001):** Dynamics of seedling banks in beech forest: results of a 10-year study on germination, growth and survival. *Forest Ecology and Management* 141(3): 237–250.
  DOI [10.1016/S0378-1127(00)00332-7](<https://doi.org/10.1016/S0378-1127(00)00332-7>) · ISSN 0378-1127
  Hindernis: Bezahlschranke (Elsevier). Wofür: Zehnjährige Verfolgung von Keimung, Wachstum und Überleben einer Buchen-Sämlingsbank (mit Tanne/Fichte) in Polen in Abhängigkeit vom Licht; für getrennte Schwellen von Etablierung und Überleben und jährliche Sterberaten im tiefen Schatten.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/s0378-1127(00)00332-7.
  Suche: `"Dynamics of seedling banks in beech forest" Szwagrzyk 2001` · Kennung: `szwagrzyk-2001-buche-saemlingsbank-10-jahre`

### Boden, Wasser und Kohlenstoff

- **Forstliche Versuchs- und Forschungsanstalt Baden-Württemberg (FVA) (o. J.):** Auswertung der Bodenzustandserhebung BZE II Baden-Württemberg zu Verformungs- und Befahrungsschäden der Waldböden (Bericht oder Fachartikel, Titel nicht ermittelt).
  Hindernis: Zugang ungeklärt (Originalveröffentlichung der Zahl „nur etwa ein Drittel frei von Verformungsschäden“ nicht gefunden). Wofür: Anteil verformter Waldböden im Original mit Methode und Definition prüfen (FC-V17, Behauptung „70 % kaputt gefahren“); Startwert für Altschäden im Bodenmodell.
  Nachweis: unbestätigt.
  Anmerkung: Zitiert in hartmann-2017-aktive-regeneration-bodenschaeden (Einleitung). Verwandt, aber nicht gleich: vonwilpert-2006-soil-compaction-recovery steht bereits auf der Liste.
  Suche: `BZE II Baden-Württemberg Verformung Befahrung Anteil Waldboden FVA Schäffer von Wilpert` · Kennung: `fva-bw-bze2-verformungsschaeden-waldboeden`
- **Schulze, G. (1997):** Anweisung für die forstliche Standortserkundung in den Wäldern des Landes Mecklenburg-Vorpommern: SEA 95, Teil A – Standortsformen, Teil B – Praktisches Arbeitsverfahren, Teil C – Forstliche Auswertung und Teil D – Bodenformenkatalog. Landesamt für Forstplanung Mecklenburg-Vorpommern. Malchin: Landesamt für Forstplanung Mecklenburg-Vorpommern.
  DNB <https://d-nb.info/1075469783>
  Hindernis: nur gedruckt (Dienstanweisung, nur in Bibliotheken). Wofür: Definitionen der Nährkraft- und Feuchtestufen des ostdeutschen Standortserkundungsverfahrens.
  Nachweis: verifiziert – DNB https://d-nb.info/1075469783.
  Anmerkung: Die SEA 95 gilt für das nordostdeutsche Tiefland (Mecklenburg-Vorpommern), nicht für Thüringen; brauchbar nur für die gemeinsamen Grundbegriffe des ostdeutschen Verfahrens. Für Thüringen ist die Mittelgebirgsanleitung maßgeblich (siehe Kartieranleitung).
  Suche: `"SEA 95" Standortserkundung Anweisung Schulze Malchin` · Kennung: `schulze-1997-sea-95`

### Störungen: Käfer, Sturm, Dürre, Klima

- **Baier, Peter; Pennerstorfer, Josef; Schopf, Axel (2007):** PHENIPS—A comprehensive phenology model of Ips typographus (L.) (Col., Scolytinae) as a tool for hazard rating of bark beetle infestation. *Forest Ecology and Management* 249(3): 171–186.
  DOI [10.1016/j.foreco.2007.05.020](<https://doi.org/10.1016/j.foreco.2007.05.020>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2007.05.020>
  Hindernis: Bezahlschranke (Elsevier, nur über Bibliothekslizenz). Wofür: Parameter des Phänologiemodells PHENIPS im Original.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2007.05.020.
  Suche: `"PHENIPS - A comprehensive phenology model of Ips typographus" Baier 2007` · Kennung: `baier-2007-phenips`
- **Clasen, C.; Frischbier, N.; Zehner, T. (2008):** Ursachenanalyse zum Schadausmaß des Sturmes „Kyrill“ in Thüringen. *AFZ-DerWald* 63(14): 746–748.
  Hindernis: Bezahlschranke (Fachzeitschrift, Archiv nur für Abonnenten). Wofür: Thüringer Sturmschäden durch Kyrill nach Bestand und Gelände.
  Nachweis: teilweise bestätigt – Als „Clasen et al. 2008“ zitiert bei Arenhövel 2017 (LWF Wissen 80) https://lwg.bayern.de/mam/cms04/waldbau-bergwald/dateien/w80_arenh%C3%B6vel__fichte_in_th%C3%BCringen.pdf.
  Anmerkung: Existenz durch Zitate belegt; Titel, Band, Heft und Seiten aus der bisherigen Liste, nicht an einer Primärstelle bestätigt.
  Suche: `Clasen Frischbier Zehner 2008 AFZ-DerWald Kyrill Thüringen Ursachenanalyse` · Kennung: `clasen-2008-kyrill-thueringen`
- **Hoch, Gernot; Schopf, Axel; Weizer, Gerlinde (Hrsg.) (2019):** Der Buchdrucker: Biologie, Ökologie, Management. Wien: Bundesforschungszentrum für Wald (BFW).
  ISBN 978-3-903258-21-1 · DNB <https://d-nb.info/1236225856>
  Hindernis: nur gedruckt (Buch, Bezug über den BFW-Shop). Wofür: Temperaturschwellen, Generationen und Bekämpfung des Buchdruckers.
  Nachweis: verifiziert – DNB https://d-nb.info/1236225856.
  Anmerkung: Autoren laut DNB: Baier, Hoch, Kirisits, Netherer, Schebeck, Schopf, Wegensteiner, Weizer. 2. Auflage 2020, ISBN 978-3-903258-28-0 (DNB https://d-nb.info/1215362560); die neuere Auflage ist vorzuziehen.
  Suche: `"Der Buchdrucker" "Biologie, Ökologie, Management" Hoch Schopf Weizer BFW` · Kennung: `hoch-2019-buchdrucker`
- **Jactel, Hervé; Bauhus, Jürgen; Boberg, Johanna; Bonal, Damien; Castagneyrol, Bastien; Gardiner, Barry; Gonzalez-Olabarria, Jose Ramon; Koricheva, Julia; Meurisse, Nicolas; Brockerhoff, Eckehard G. (2017):** Tree Diversity Drives Forest Stand Resistance to Natural Disturbances. *Current Forestry Reports* 3(3): 223–243.
  DOI [10.1007/s40725-017-0064-1](<https://doi.org/10.1007/s40725-017-0064-1>) · ISSN 2198-6436 · Fundort <https://link.springer.com/article/10.1007/s40725-017-0064-1>
  Hindernis: Bezahlschranke (Verlagsseite verlangt Cookie-Anmeldung; HAL-Fassung (hal-01608422) hinter Bot-Schutz; OpenAlex meldet keine freie Fassung). Wofür: Übersicht, wie stark Baumartenmischung Bestände gegen Insekten (Buchdrucker), Sturm und Feuer schützt; Mischungseffekt im Käfermodul (FC-W06).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s40725-017-0064-1.
  Suche: `"Tree Diversity Drives Forest Stand Resistance to Natural Disturbances" Jactel 2017 doi:10.1007/s40725-017-0064-1` · Kennung: `jactel-2017-baumvielfalt-resistenz`
- **Meyer, P.; Spînu, A. P.; Mölder, A.; Bauhus, J. (2022):** Management alters drought-induced mortality patterns in European beech (Fagus sylvatica L.) forests. *Plant Biology* 24(7): 1157–1170.
  DOI [10.1111/plb.13396](<https://doi.org/10.1111/plb.13396>) · ISSN 1435-8603 · PMID 35137514 · Fundort <https://doi.org/10.1111/plb.13396> · freie Fassung <https://freidok.uni-freiburg.de/data/243608>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY-NC-ND); Wiley sperrt automatische Abrufe, NW-FVA-Kopie lieferte 404, Zweitkopie bei FreiDok (Universität Freiburg)). Wofür: Zentrale Gegenstudie zur Frage, ob Bewirtschaftung das dürrebedingte Buchensterben verstärkt.
  Nachweis: verifiziert – https://api.crossref.org/works/10.1111/plb.13396.
  Anmerkung: Frei abrufbar (Open Access).
  Suche: `"Management alters drought-induced mortality patterns in European beech" Meyer 2022 Plant Biology` · Kennung: `meyer-2022-management-buchensterben-duerre`
- **Stadelmann, Golo; Bugmann, Harald; Meier, Franz; Wermelinger, Beat; Bigler, Christof (2013):** Effects of salvage logging and sanitation felling on bark beetle (Ips typographus L.) infestations. *Forest Ecology and Management* 305: 273–281.
  DOI [10.1016/j.foreco.2013.06.003](<https://doi.org/10.1016/j.foreco.2013.06.003>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2013.06.003>
  Hindernis: Bezahlschranke (Elsevier, nur über Bibliothekslizenz). Wofür: Originaldaten zur Schwelle von etwa 80 % Räumung für die Befallsminderung; trägt die Spielregel zu Bekämpfungspflicht und Räumung.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2013.06.003; OpenAlex https://api.openalex.org/works/doi:10.1016/j.foreco.2013.06.003.
  Anmerkung: Nicht zu verwechseln mit Stadelmann u. a. 2013, Ecography („A predictive framework …“), die bereits in der Liste steht. Bisher nur Kurzfassung auf waldwissen.net gelesen.
  Suche: `"Effects of salvage logging and sanitation felling on bark beetle (Ips typographus L.) infestations" Stadelmann 2013` · Kennung: `stadelmann-2013-salvage-sanitation-buchdrucker`
- **Vitali, Valentina; Büntgen, Ulf; Bauhus, Jürgen (2017):** Silver fir and Douglas fir are more tolerant to extreme droughts than Norway spruce in south-western Germany. *Global Change Biology* 23(12): 5108–5119.
  DOI [10.1111/gcb.13774](<https://doi.org/10.1111/gcb.13774>) · ISSN 1354-1013 · PMID 28556403 · Fundort <https://doi.org/10.1111/gcb.13774>
  Hindernis: Bezahlschranke (Wiley, kostenpflichtig (Abruf mit 403 abgewiesen)). Wofür: Hauptbeleg für die höhere Trockenresistenz von Weißtanne und Douglasie gegenüber Fichte (Baumartenwahl).
  Nachweis: verifiziert – https://api.crossref.org/works/10.1111/gcb.13774.
  Suche: `"Silver fir and Douglas fir are more tolerant to extreme droughts than Norway spruce" Vitali 2017` · Kennung: `vitali-2017-tanne-douglasie-duerre`
- **Wermelinger, Beat; Seifert, Marc (1999):** Temperature-dependent reproduction of the spruce bark beetle Ips typographus, and analysis of the potential population growth. *Ecological Entomology* 24(1): 103–110.
  DOI [10.1046/j.1365-2311.1999.00175.x](<https://doi.org/10.1046/j.1365-2311.1999.00175.x>) · ISSN 0307-6946 · Fundort <https://doi.org/10.1046/j.1365-2311.1999.00175.x>
  Hindernis: Bezahlschranke (Wiley, nur über Bibliothekslizenz). Wofür: Originaltabellen zu Eizahl und Vermehrungspotenzial je Temperatur; Kernparameter des Käfermodells.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1046/j.1365-2311.1999.00175.x; OpenAlex https://api.openalex.org/works/doi:10.1046/j.1365-2311.1999.00175.x.
  Anmerkung: Eintrag im WSL-Repositorium DORA (wsl:3601) laut OpenAlex nicht frei.
  Suche: `"Temperature-dependent reproduction of the spruce bark beetle Ips typographus" Wermelinger Seifert 1999` · Kennung: `wermelinger-1999-reproduktion-buchdrucker`

### Wild, Jagd, Verbiss und Schäle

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
- **Gremse, Carl; Rieger, Siegfried (2014):** Ergänzende Untersuchungen zur Tötungswirkung bleifreier Geschosse. Hochschule für nachhaltige Entwicklung Eberswalde, Fachgebiet Wildbiologie, Wildtiermanagement und Jagdbetriebskunde; im Auftrag des BMELV.
  Hindernis: Zugang ungeklärt (Projektseite der Hochschule am 20.12.2026 nicht erreichbar (Zertifikatsfehler, Seite nicht gefunden); Kopien beim BfR lieferten Fehlerseiten). Wofür: Kapitel zu Ausschuss und Pirschzeichen bei bleifreien und bleihaltigen Geschossen (große Abschussstichprobe); entscheidet FC-L08.
  Nachweis: unbestätigt.
  Anmerkung: Titel und Jahr (2012 oder 2014) nicht an einem Katalog oder Literaturverzeichnis geprüft; Hinweis auf den Bericht aus der Webrecherche zur BMELV-Munitionsstudie.
  Suche: `Gremse Rieger 2014 "Tötungswirkung bleifreier Geschosse" Abschlussbericht Eberswalde` · Kennung: `gremse-rieger-2014-fwwj-geschosswirkung`
- **Kupferschmid, Andrea D.; Wasem, Ulrich; Bugmann, Harald (2014):** Light availability and ungulate browsing determine growth, height and mortality of Abies alba saplings. *Forest Ecology and Management* 318: 359–369.
  DOI [10.1016/j.foreco.2014.01.027](<https://doi.org/10.1016/j.foreco.2014.01.027>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2014.01.027>
  Hindernis: Bezahlschranke (Elsevier, nur über Bibliothekslizenz). Wofür: Sterberaten junger Tannen nach Verbiss.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2014.01.027.
  Anmerkung: Titel ermittelt (Autoren, Band 318 und Thema stimmen). Ob eine freie Autorfassung bei WSL/DORA existiert, nicht geprüft.
  Suche: `"Light availability and ungulate browsing determine growth, height and mortality of Abies alba saplings" Kupferschmid 2014` · Kennung: `kupferschmid-2014-abies-alba-mortalitaet`
- **Rüegg, Dani; Nigg, Heinz (2003):** Mehrstufige Verjüngungskontrollen und Grenzwerte für die Verbissintensität. *Schweizerische Zeitschrift für Forstwesen* 154(8): 314–321.
  DOI [10.3188/szf.2003.0314](<https://doi.org/10.3188/szf.2003.0314>) · ISSN 0036-7818 · Fundort <https://doi.org/10.3188/szf.2003.0314> · freie Fassung <https://www.e-periodica.ch/digbib/view?pid=szf-003:2003:154::708>
  Hindernis: frei, von Hand abrufbar (frei bei e-periodica; Seite war beim Prüfabruf ohne Zugangsprüfung erreichbar). Wofür: Klärt die Herkunft der Grenzwerte der Verbissintensität.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.3188/szf.2003.0314.
  Anmerkung: Zweite DOI bei e-periodica: 10.5169/seals-1098190.
  Suche: `"Mehrstufige Verjüngungskontrollen und Grenzwerte für die Verbissintensität" Rüegg Nigg 2003` · Kennung: `rueegg-2003-verjuengungskontrollen-grenzwerte`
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
  Anmerkung: Genaue amtliche Bezeichnung und Fassung nicht ermittelt; belegt ist nur das Verfahren (150-ha-Raster, Dreijahresturnus) laut PEFC-Waldbericht Thüringen 2015, S. 114. Titel ist Arbeitstitel.
  Suche: `Arbeitsanleitung forstliches Gutachten Thüringen Verbissinventur Schälinventur FFK Gotha` · Kennung: `thueringenforst-laufend-arbeitsanleitung-forstliches-gutachten`

### Wolf, Luchs, Muffelwild und weitere Wildarten

- **Kersting, Anna-Lena; Schönfeld, Fiona; Neumann, Matthias (2022):** Zur Situation der Moderhinke in ausgewählten Thüringer Muffelwildbeständen. *Beiträge zur Jagd- und Wildforschung* 47: 305–314.
  ISSN 1436-3895 · Fundort <https://agris.fao.org/search/en/records/67a0c58520478411b0270fc0>
  Hindernis: frei, von Hand abrufbar (Bände der Reihe als Digitalisat bei ZOBODAT, automatischer Abruf durch Bot-Schutz verhindert; sonst nur gedruckt). Wofür: Einzige Thüringer Quelle zu Häufigkeit und Verlauf der Moderhinke beim Muffelwild.
  Nachweis: verifiziert – AGRIS (FAO) https://agris.fao.org/search/en/records/67a0c58520478411b0270fc0 (Titel, Autoren, Bd. 47, S. 305–314, ISSN).
  Anmerkung: Genauer Titel ermittelt (bisher Arbeitstitel „Moderhinke in Thüringer Muffelbeständen“). ZOBODAT-Digitalisat vermutlich unter dem Muster Beitr-Jagd-Wildforschung_47_0305-0314, nicht geprüft.
  Suche: `"Zur Situation der Moderhinke in ausgewählten Thüringer Muffelwildbeständen" Kersting 2022 "Beiträge zur Jagd- und Wildforschung" 47` · Kennung: `kersting-2022-moderhinke-muffelwild`
- **Piegert, Holger; Uloth, Walter (2000):** Der Europäische Mufflon. 1. Auflage. Hamburg: DSV-Verlag. (Edition Natur life).
  ISBN 978-3-88412-347-8 · DNB <https://d-nb.info/962328464>
  Hindernis: nur gedruckt (Buchhandel vergriffen, antiquarisch oder Bibliothek). Wofür: Standardwerk zum Muffelwild: Bestände, Zuwachs, Lebensraum, Schäle.
  Nachweis: verifiziert – DNB https://d-nb.info/962328464.
  Anmerkung: Es gibt eine 2., überarbeitete und erweiterte Auflage (DSV-Verlag, Hamburg 2005, 277 S., DNB https://d-nb.info/976386216); die neuere Auflage ist für die Beschaffung vorzuziehen, wenn erhältlich.
  Suche: `"Der Europäische Mufflon" Piegert Uloth DSV-Verlag` · Kennung: `piegert-2000-europaeische-mufflon`
- **Robel, Robert J.; Barnes, Nancy A.; Fox, Lloyd B. (1990):** Raccoon Populations: Does Human Disturbance Increase Mortality? *Transactions of the Kansas Academy of Science* 93(1/2): 22–27.
  DOI [10.2307/3628125](<https://doi.org/10.2307/3628125>) · ISSN 0022-8443
  Hindernis: Bezahlschranke (Nur über JSTOR mit Zugang; kein freier Volltext gefunden). Wofür: Ursprung der These, Bejagung steigere die Fortpflanzung von Waschbären; prüfen, was die Studie tatsächlich zeigt und wie groß die Stichproben sind (Faktencheck FC-S18, FC-S19).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2307/3628125 (Titel, Autoren, Bd. 93, Heft 1/2, S. 22, ISSN).
  Anmerkung: Endseite 27 nach dem Frage-Antwort-Papier des DJV; Crossref nennt nur die Anfangsseite.
  Suche: `"Raccoon Populations: Does Human Disturbance Increase Mortality?" Robel 1990` · Kennung: `robel-1990-waschbaer-stoerung-sterblichkeit`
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
  Anmerkung: Hinweis auf zwei untersuchte Saale-Biber nicht elbischer Herkunft bei Nitsche 2009, S. 213 (mündliche Mitteilung). Titel ist Arbeitstitel.
  Suche: `Biber Thüringen Genetik Herkunft Castor fiber albicus Saale Werra` · Kennung: `tlubn-laufend-biber-genetik-thueringen`
- **Tomiczek, Herbert; Türcke, Friedrich (2003):** Das Muffelwild: Naturgeschichte, Hege und Jagd. 4. Auflage. Stuttgart: Kosmos.
  ISBN 978-3-440-09652-9 · DNB <https://d-nb.info/967624622>
  Hindernis: nur gedruckt (vergriffen, antiquarisch oder Bibliothek). Wofür: Standardwerk zum Muffelwild: Biologie, Hege, Krankheiten.
  Nachweis: verifiziert – DNB https://d-nb.info/967624622.
  Anmerkung: Ältere Auflagen: 3. Aufl. Parey 1995 (DNB 944893902), 2. Aufl. Parey 1982 (DNB 820716618).
  Suche: `"Das Muffelwild" Tomiczek Türcke Kosmos 2003` · Kennung: `tomiczek-2003-muffelwild`

### Vögel, Klanglandschaft und akustisches Monitoring

- **Frick, Stefan; Grimm, Herbert; Jaehne, Stefan; Unger, Christoph (2022):** Atlas der Brutvögel Thüringens. Jena: Verein Thüringer Ornithologen e. V.
  ISBN 978-3-944919-35-5 · DNB <https://d-nb.info/1323828761>
  Hindernis: nur gedruckt (Buch, Bezug über den Verein Thüringer Ornithologen). Wofür: Verbreitung und Häufigkeit je Brutvogelart in Thüringen; Grundlage der Klangkulisse.
  Nachweis: verifiziert – DNB https://d-nb.info/1323828761.
  Anmerkung: Titel berichtigt (bisher „Brutvogelatlas Thüringen“); Schreibweise des Autors laut DNB „Jaehne“. Bereits vorhanden ist nur eine Rezension (Pfeifer 2023).
  Suche: `"Atlas der Brutvögel Thüringens" Frick Grimm Jaehne Unger 2022` · Kennung: `frick-2022-atlas-brutvoegel-thueringen`
- **Südbeck, Peter (Hrsg.) (2025):** Methodenstandards zur Erfassung der Brutvögel Deutschlands. 1. überarbeitete Auflage. Münster: Dachverband Deutscher Avifaunisten e. V.
  ISBN 978-3-9819703-3-3 · DNB <https://d-nb.info/1350741620>
  Hindernis: nur gedruckt (Bezug über den DDA-Schriftenversand). Wofür: Erfassungszeiten, Gesangsperioden und Tageszeiten je Brutvogelart.
  Nachweis: teilweise bestätigt – DNB https://d-nb.info/1350741620.
  Anmerkung: Neuauflage gewählt. DNB nennt nur „P. Südbeck [und weitere]“; vollständige Herausgeberliste der Neuauflage nicht ermittelt. Erstausgabe: Südbeck, P.; Andretzke, H.; Fischer, S.; Gedeon, K.; Schikore, T.; Schröder, K.; Sudfeldt, C. (Hrsg.) 2005, Radolfzell, 792 S., ISBN 3-00-015261-X (DNB https://d-nb.info/975187376).
  Suche: `"Methodenstandards zur Erfassung der Brutvögel Deutschlands" Südbeck 2025 DDA` · Kennung: `suedbeck-2025-methodenstandards-brutvoegel`

### Recht, Betrieb, Ökonomie und Holzernte

- **Lüthy, C. (1997):** Holzrücken mit Forwarder. *Wald und Holz*, Heft 4: 33–35.
  Hindernis: nur gedruckt (Schweizer Fachzeitschrift (Waldwirtschaft Schweiz), nicht online; Bibliothek). Wofür: Originalquelle der Korrekturfaktoren der Forwarderleistung nach mittlerer Rückeentfernung (100–1000 m), die über cremer-2008-infor-107-industrieholzbereitstellung (Tab. 39) nur aus zweiter Hand vorliegen; Grundlage des Zuschlags Rückeentfernung (sa-erntekosten-zuschlaege).
  Nachweis: teilweise bestätigt – Literaturverzeichnis Cremer 2008, INFOR-Projekt 107 https://www.papierindustrie.de/fileadmin/0002-PAPIERINDUSTRIE/07_Dateien/2_Extranet/06_INFOR/INFOR_107_Lang.pdf.
  Anmerkung: Dort zitiert als „LÜTHY, C. (1997b): Holzrücken mit Forwarder. Wald und Holz, Nr. 4, S. 33–35“. Begleitend genannt: Lüthy, Näf, Thees, Lemm (1997): Kalkulationsgrundlage für das Holzrücken mit Forwarder (WSL, interner Bericht).
  Suche: `"Holzrücken mit Forwarder" Lüthy "Wald und Holz" 1997` · Kennung: `luethy-1997-holzruecken-forwarder`

### Amtliche Dokumente, Daten und Landesrecht

- **ThüringenForst AöR, Forstliches Forschungs- und Kompetenzzentrum Gotha (FFK) (o. J.):** Anleitung zur forstlichen Standortskartierung in Thüringen (Kartieranleitung mit Legendenheften zur Standortskarte).
  Hindernis: nicht veröffentlicht (interne Arbeitsunterlage; Legende fehlt dem Open-Data-Download). Wofür: Bedeutung der Kürzel der offenen Thüringer Standortskarte (STD_EINH, BOD_FORM, W_STUFE, MESOKLIMA), Nährkraft- und Feuchtestufen.
  Nachweis: teilweise bestätigt – Open-Data-Standortskarte mit codierten Feldern ohne Legende: WMS „FORST“ https://www.geoproxy.geoportal-th.de/geoproxy/services/forst/FORST?REQUEST=GetCapabilities&service=WMS&version=1.3.0.
  Anmerkung: Genaue Bezeichnung und Fassung der Thüringer Anleitung nicht ermittelt; Titel ist Arbeitstitel. Thüringen kartiert nach dem ostdeutschen Verfahren für Mittelgebirge/Hügelland.
  Suche: `Anleitung forstliche Standortskartierung Thüringen Legende Standortskarte Nährkraftstufe ThüringenForst FFK Gotha` · Kennung: `thueringenforst-laufend-kartieranleitung-standort`
- **Thüringer Ministerium für Infrastruktur und Landwirtschaft (TMIL) (2023):** Thüringer Richtlinie zur Förderung forstwirtschaftlicher Maßnahmen vom 1. April 2023, geändert am 1. August 2023 (mit Anlage 1 Fördersätze).
  Hindernis: Zugang ungeklärt (Richtlinientext in der Förderdatenbank des Bundes ohne Anlage 1; amtliche Fassung im Thüringer Staatsanzeiger 2023 nicht online gefunden). Wofür: Prüfen, ob 2024 Pflanzgut für die Wiederbewaldung in Thüringen zu 100 % gefördert wurde (Aussage der Landesregierung 2024, FC-Q01); Vergleich der Fördersätze 2023 und 2025.
  Nachweis: teilweise bestätigt – Förderdatenbank des Bundes, https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Land/Thueringen/forstwirtschaftliche-massnahmen.html.
  Anmerkung: Datum und Änderungsdatum laut Förderdatenbank; Staatsanzeiger-Fundstelle nicht ermittelt. Vorgänger: tmil-2021-frl-forst; Nachfolger: tmuenf-2025-frl-forst.
  Suche: `"Thüringer Richtlinie zur Förderung forstwirtschaftlicher Maßnahmen" "1. April 2023" Anlage 1 Staatsanzeiger` · Kennung: `tmil-2023-frl-forst`
- **Thüringer Ministerium für Landwirtschaft, Naturschutz und Umwelt (TMLNU), Landesforstverwaltung (2004):** Grundsatzerlass GE 3/2004 „Waldbaugrundsätze für den Staatswald Thüringens einschließlich der Behandlungsrichtlinien der Hauptbaumarten“.
  Hindernis: nicht veröffentlicht (interner Erlass, nur auf Anfrage bei ThüringenForst oder dem Ministerium). Wofür: Zielstärken und Behandlung je Hauptbaumart im Thüringer Staatswald.
  Nachweis: teilweise bestätigt – Genannt im PEFC-Waldbericht Thüringen 2015 https://www.pefc.de/media/filer_public/a0/80/a0802368-433c-48e7-a8a3-4cab01d19653/rag_thueringen_pefc-waldbericht_2015.pdf und in der Dienstordnung Waldbau ThüringenForst (S. 5) http://web.archive.org/web/20191015093854/https://www.thueringenforst.de/fileadmin/user_upload/Download/WaldGesetz/DO-Waldbau-ThueringenForst.pdf.
  Anmerkung: Vollständiger Titel nach BfN-Skripten 396 (Mund u. a. 2015). Die Dienstordnung Waldbau 2015 entwickelt den Erlass fort, hebt ihn aber nicht ausdrücklich auf.
  Suche: `"GE 3/2004" Waldbaugrundsätze Staatswald Thüringen Behandlungsrichtlinien Hauptbaumarten` · Kennung: `tmlnu-2004-ge-3-2004-waldbaugrundsaetze`
- **Thüringer Ministerium für Umwelt, Energie und Naturschutz (o. J.):** Richtlinie für die Gewährung von Zuwendungen und Billigkeitsleistungen zur Vermeidung oder Minderung wirtschaftlicher Belastungen durch den Wolf/Luchs (Richtlinie Wolf/Luchs), Fassungen vor Mai 2022 und Fassung vom 23. Mai 2022.
  Hindernis: Zugang ungeklärt (Ministeriums-PDF lieferte HTML statt Dokument; Thüringer Staatsanzeiger nicht frei durchsuchbar). Wofür: Förderbedingungen für Herdenschutzhunde (Mindestherdengröße, Hundezahl) und Zäune in Thüringen.
  Nachweis: teilweise bestätigt – Thüringer Landtag Drs. 7/6942 (Datum 23. Mai 2022) und 7/8205 (vormalige Fassungen).
  Suche: `"Richtlinie Wolf/Luchs" Thüringer Staatsanzeiger 2018 2019 2022` · Kennung: `tmuen-richtlinie-wolf-luchs-fruehere-fassungen`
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
- **Berner, C. (2016):** Wie wirkt sich eine starke Durchforstung ökonomisch aus? *Forstzeitung*, Heft 11: 14–15.
  Hindernis: nur gedruckt (Fachzeitschrift (Österreich), nur Abonnement bzw. Bibliothek). Wofür: Simulationsvergleich starker Durchforstung mit Altersklassen- und Dauerwaldverjüngung, im TAB-Bericht zitiert.
  Nachweis: teilweise bestätigt – Literaturverzeichnis TAB-Arbeitsbericht Nr. 212, https://publikationen.bibliothek.kit.edu/1000176608.
  Anmerkung: Aus Bündel aufgelöst. Nur über das Literaturverzeichnis des TAB-Berichts belegt; nicht in Crossref/DNB. Vorname nicht ermittelt. Laut TAB (Tab. 5.8) Simulation über 60 Jahre, kein Waldumbau.
  Suche: `"Wie wirkt sich eine starke Durchforstung ökonomisch aus" Berner Forstzeitung 2016` · Kennung: `berner-2016-starke-durchforstung`
- **Buiteveld, J.; Vendramin, G. G.; Leonardi, S.; Kamer, K.; Geburek, T. (2007):** Genetic diversity and differentiation in European beech (Fagus sylvatica L.) stands varying in management history. *Forest Ecology and Management* 247(1–3): 98–106.
  DOI [10.1016/j.foreco.2007.04.018](<https://doi.org/10.1016/j.foreco.2007.04.018>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2007.04.018>
  Hindernis: Bezahlschranke (Elsevier, kostenpflichtig). Wofür: Genetische Vielfalt bewirtschafteter gegen unbewirtschaftete Buchenbestände (Vorgängerstudie zu Piotti 2013).
  Nachweis: verifiziert – https://api.crossref.org/works/10.1016/j.foreco.2007.04.018.
  Suche: `"Genetic diversity and differentiation in European beech" "management history" Buiteveld 2007` · Kennung: `buiteveld-2007-genetik-buche-bewirtschaftung`
- **Burschel, Peter; Huss, Jürgen (2003):** Grundriss des Waldbaus: Ein Leitfaden für Studium und Praxis. 3., unveränderte Auflage. Stuttgart: Ulmer.
  ISBN 978-3-8001-4570-6 · DNB <https://d-nb.info/967890713> · Fundort <https://d-nb.info/967890713>
  Hindernis: nur gedruckt (Buchhandel/antiquarisch). Wofür: Lehrbuchdefinitionen zu Hiebsarten, Verjüngung, Durchforstung.
  Nachweis: verifiziert – DNB (Katalogeintrag IDN 967890713, SRU-Abfrage).
  Anmerkung: Jahr in der bisherigen Liste offen; neueste Auflage gewählt (3., unveränd. Aufl. 2003 = textgleich mit 2. Aufl., Parey 1997, ISBN 978-3-8263-3045-2, DNB https://d-nb.info/946120803).
  Suche: `"Grundriss des Waldbaus" Burschel Huss Ulmer 2003` · Kennung: `burschel-2003-grundriss-waldbau`
- **Collet, Catherine; Le Moguedec, Gilles (2007):** Individual seedling mortality as a function of size, growth and competition in naturally regenerated beech seedlings. *Forestry* 80(4): 359–370.
  DOI [10.1093/forestry/cpm016](<https://doi.org/10.1093/forestry/cpm016>) · ISSN 0015-752X
  Hindernis: Bezahlschranke (Oxford Academic; HAL-Eintrag hal-02663450 nur mit Zusammenfassung). Wofür: Logistische Sterbemodelle für Buchen-Naturverjüngung aus Größe, Zuwachs und Konkurrenz mit Parametern und Prüfung der Stabilität; die Kurzfassung ist als Steckbrief collet-2006-buche-sterblichkeit-schirm ausgewertet.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1093/forestry/cpm016.
  Suche: `"Individual seedling mortality as a function of size, growth and competition" Collet Le Moguedec` · Kennung: `collet-2007-buche-saemlingssterblichkeit-groesse`
- **Dittmar, O. (1990):** Untersuchungen im Buchen-Plenterwald Keula. *Forst und Holz*: 419–423.
  Hindernis: nur gedruckt (Fachzeitschrift, nur Bibliothek). Wofür: Frühe Strukturuntersuchung im Thüringer Buchenplenterwald.
  Nachweis: teilweise bestätigt – Literaturverzeichnis Hessenmöller u. a. 2018 (Crossref https://api.crossref.org/works/10.1080/02827581.2018.1453081, CIT0011).
  Anmerkung: Nur als Zitat bei Hessenmöller u. a. 2018 belegt; Jahrgang (vermutlich 45) und Heft nicht bestätigt; nicht in Crossref/DNB.
  Suche: `"Buchen-Plenterwald Keula" Dittmar 1990 "Forst und Holz"` · Kennung: `dittmar-1990-buchen-plenterwald-keula`
- **Halbe, Torben (2017):** Das wahre Leben der Bäume: Ein Buch gegen eingebildeten Umweltschutz. 1. Auflage. Schmallenberg: WOLL Verlag.
  ISBN 978-3-943681-75-8 · DNB <https://d-nb.info/1131580877> · Fundort <https://d-nb.info/1131580877>
  Hindernis: nur gedruckt (Buchhandel; E-Book (ISBN 978-3-943681-79-6) kostenpflichtig). Wofür: Gegenschrift zu populären Waldbüchern.
  Nachweis: verifiziert – DNB https://d-nb.info/1131580877.
  Anmerkung: Steckbrief waldwissen-2017-rezension-halbe betrifft nur eine Buchbesprechung.
  Suche: `"Das wahre Leben der Bäume" Halbe WOLL 2017` · Kennung: `halbe-2017-wahre-leben-baeume`
- **Hanewinkel, Marc (2002):** Comparative economic investigations of even-aged and uneven-aged silvicultural systems: a critical analysis of different methods. *Forestry* 75(4): 473–481.
  DOI [10.1093/forestry/75.4.473](<https://doi.org/10.1093/forestry/75.4.473>) · ISSN 0015-752X · Fundort <https://doi.org/10.1093/forestry/75.4.473>
  Hindernis: Bezahlschranke (Oxford University Press, Lizenz). Wofür: Methodenkritik des wirtschaftlichen Vergleichs.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1093/forestry/75.4.473.
  Suche: `"Comparative economic investigations of even-aged and uneven-aged silvicultural systems" Hanewinkel 2002` · Kennung: `hanewinkel-2002-comparative-economic`
- **Lieffers, Victor J.; Messier, Christian; Stadt, Kenneth J.; Gendron, France; Comeau, Philip G. (1999):** Predicting and managing light in the understory of boreal forests. *Canadian Journal of Forest Research* 29(6): 796–811.
  DOI [10.1139/x98-165](<https://doi.org/10.1139/x98-165>) · ISSN 0045-5067 · Fundort <https://doi.org/10.1139/x98-165>
  Hindernis: Bezahlschranke. Wofür: Übersicht zu Lichtmessverfahren und Modellen Licht ~ Grundfläche/LAI, Sättigung bei hoher Dichte und Lichtverteilung (Lichtflecken); methodische Grundlage für die Bewertung der Untergrenze.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1139/x98-165.
  Suche: `Lieffers Messier Stadt Gendron Comeau 1999 predicting and managing light understory boreal` · Kennung: `lieffers-1999-licht-unterstand-vorhersage`
- **Machado, José-Luis; Reich, Peter B. (1999):** Evaluation of several measures of canopy openness as predictors of photosynthetic photon flux density in deeply shaded conifer-dominated forest understory. *Canadian Journal of Forest Research* 29(9): 1438–1444.
  DOI [10.1139/x99-102](<https://doi.org/10.1139/x99-102>) · ISSN 0045-5067 · Fundort <https://doi.org/10.1139/x99-102>
  Hindernis: Bezahlschranke. Wofür: Prüft Hemisphärenfotos, LAI-2000 und Densiometer gegen PAR-Sensoren im tiefen Schatten (wenige Prozent Licht): Klärung, ob eine Lichtuntergrenze um 2–3 % ein Messartefakt ist.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1139/x99-102.
  Suche: `Machado Reich 1999 canopy openness predictors PPFD deeply shaded understory` · Kennung: `machado-reich-1999-kronenoffenheit-tiefschatten`
- **Madsen, Palle; Larsen, Jørgen Bo (1997):** Natural regeneration of beech (Fagus sylvatica L.) with respect to canopy density, soil moisture and soil carbon content. *Forest Ecology and Management* 97(2): 95–105.
  DOI [10.1016/S0378-1127(97)00091-1](<https://doi.org/10.1016/S0378-1127(97)00091-1>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/S0378-1127(97)00091-1>
  Hindernis: Bezahlschranke. Wofür: Beziehung relatives Licht ~ Kronendichte/Bestandesdichte in dänischen Buchen-Schirmschlägen mit Verjüngungserfolg; zweiter Messdatensatz für Licht ~ G unter Buche.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/S0378-1127(97)00091-1.
  Suche: `Madsen Larsen 1997 natural regeneration beech canopy density soil moisture` · Kennung: `madsen-larsen-1997-buchenverjuengung-kronendichte`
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
- **Möller, Alfred (1921):** Dauerwaldwirtschaft. 2. Auflage. Berlin: Julius Springer.
  DOI [10.1007/978-3-662-26470-6](<https://doi.org/10.1007/978-3-662-26470-6>) · ISBN 978-3-662-24353-4 · DNB <https://d-nb.info/1036598942> · Fundort <https://doi.org/10.1007/978-3-662-26470-6>
  Hindernis: Bezahlschranke (Springer Book Archive (Nachdigitalisat), Lizenz; Original vergriffen). Wofür: Erste Fassung des Dauerwaldbegriffs (Buchfassung).
  Nachweis: verifiziert – DNB https://d-nb.info/1036598942.
  Anmerkung: Aus Bündel aufgelöst. 54/55 S. ISBN der Nachdruck-Druckausgabe (Springer Book Archive), E-Book-ISBN 978-3-662-26470-6. Nicht verwechseln mit „Der Dauerwaldgedanke“ (1922, Steckbrief moeller-1922-dauerwaldgedanke).
  Suche: `Möller "Dauerwaldwirtschaft" 2. Auflage Springer 1921` · Kennung: `moeller-1921-dauerwaldwirtschaft`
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
- **Schütz, Jean-Philippe (2002):** Silvicultural tools to develop irregular and diverse forest structures. *Forestry* 75(4): 329–337.
  DOI [10.1093/forestry/75.4.329](<https://doi.org/10.1093/forestry/75.4.329>) · ISSN 0015-752X · Fundort <https://doi.org/10.1093/forestry/75.4.329>
  Hindernis: Bezahlschranke (Oxford University Press, Lizenz). Wofür: Plenterwald-Grundlagen.
  Nachweis: teilweise bestätigt – Crossref https://api.crossref.org/works/10.1093/forestry/75.4.329.
  Anmerkung: Titel bisher unsicher; einziger Beitrag von Schütz im Themenheft Forestry 75(4) zu ungleichaltrigem Waldbau; Zuordnung plausibel, aber nicht anhand der Zitierstelle geprüft.
  Suche: `"Silvicultural tools to develop irregular and diverse forest structures" Schütz 2002 Forestry` · Kennung: `schuetz-2002-silvicultural-tools`
- **Suchomel, Christian (2013):** Untersuchung zu Niederwald und Artenvielfalt.
  Hindernis: Zugang ungeklärt. Wofür: Ökologische Wirkung der Niederwaldnutzung.
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel aus der bisherigen Liste. Gesucht: Crossref (Suchomel 2013 coppice biodiversity), Websuche. „Suchomel et al. 2013“ wird bei Mölder & Schmidt 2023 (NW-FVA, Nieder- und Mittelwälder) zitiert; dort Vollzitat nachschlagen. Kandidaten ohne Biodiversitätsbezug: Pyttel, Fischer, Suchomel u. a. 2013, Forest Ecology and Management 289: 18–27 (DOI 10.1016/j.foreco.2012.09.046, Stockausschlag). Steckbrief moelder-schmidt-2023-nieder-mittelwaelder-hessen vorhanden.
  Suche: `Suchomel 2013 Niederwald coppice biodiversity` · Kennung: `suchomel-2013-niederwald-artenvielfalt`
- **Trotsiuk, Volodymyr; Hobi, Martina L.; Commarmot, Brigitte (2012):** Age structure and disturbance dynamics of the relic virgin beech forest Uholka (Ukrainian Carpathians). *Forest Ecology and Management* 265: 181–190.
  DOI [10.1016/j.foreco.2011.10.042](<https://doi.org/10.1016/j.foreco.2011.10.042>) · ISSN 0378-1127
  Hindernis: Bezahlschranke (Elsevier; im WSL-Repositorium keine freie Fassung gefunden). Wofür: Dauer der Unterdrückung von Buchen vor der ersten Freistellung (laut Petrovska 2022 im Mittel 65 Jahre, 21–177) und Zuwachsreaktion nach Freistellung im Buchenurwald; für Wartestellung und Freistellungsreaktion.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2011.10.042.
  Suche: `"Age structure and disturbance dynamics of the relic virgin beech forest Uholka"` · Kennung: `trotsiuk-2012-uholka-altersstruktur-stoerung`
- **Wagner, Sven; Collet, Catherine; Madsen, Palle; Nakashizuka, Tohru; Nyland, Ralph D.; Sagheb-Talebi, Khosro (2010):** Beech regeneration research: From ecological to silvicultural aspects. *Forest Ecology and Management* 259(11): 2172–2182.
  DOI [10.1016/j.foreco.2010.02.029](<https://doi.org/10.1016/j.foreco.2010.02.029>) · ISSN 0378-1127
  Hindernis: Bezahlschranke. Wofür: Übersicht zu Samenproduktion, Ausbreitung, Keimung, Licht-, Wurzel- und Verbisswirkung auf Buchenverjüngung – Einordnung der Einflussgrößen neben Licht.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2010.02.029.
  Suche: `"Beech regeneration research: From ecological to silvicultural aspects" Wagner 2010` · Kennung: `wagner-2010-buchenverjuengung-uebersicht`
- **Weber, Heinrich Wilhelm (1924):** Der Dauerwaldgedanke Möllers: Eine Erwiderung. *Forstwissenschaftliches Centralblatt* 46(1): 13–25.
  DOI [10.1007/BF02391471](<https://doi.org/10.1007/BF02391471>) · ISSN 0015-8003 · Fundort <https://doi.org/10.1007/BF02391471>
  Hindernis: Bezahlschranke (Springer, Lizenz). Wofür: Zeitgenössische Gegenposition zum Dauerwaldgedanken.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/BF02391471.
  Anmerkung: Zeitschrift, Band, Seiten und Vorname ergänzt.
  Suche: `"Der Dauerwaldgedanke Möllers" "Eine Erwiderung" Weber 1924 Forstwissenschaftliches Centralblatt` · Kennung: `weber-1924-dauerwaldgedanke-erwiderung`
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
- **Bergès, Laurent; Chevalier, Richard; Dumas, Yann; Franc, Alain; Gilbert, Jean-Michel (2005):** Sessile oak (Quercus petraea Liebl.) site index variations in relation to climate, topography and soil in even-aged high-forest stands in northern France. *Annals of Forest Science* 62(5): 391–402.
  DOI [10.1051/forest:2005035](<https://doi.org/10.1051/forest:2005035>) · ISSN 1286-4560 · Fundort <https://doi.org/10.1051/forest:2005035>
  Hindernis: Zugang ungeklärt (ältere Jahrgänge der Annals of Forest Science sind teils frei; nicht geprüft). Wofür: Wuchsleistung der Traubeneiche nach topographischer Lage.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1051/forest:2005035.
  Suche: `"Sessile oak (Quercus petraea Liebl.) site index variations in relation to climate, topography and soil in even-aged high-forest stands in northern France" Bergès 2005` · Kennung: `berges-2005-quercus-site-index`
- **Beven, Keith J.; Kirkby, Michael J. (1979):** A physically based, variable contributing area model of basin hydrology. *Hydrological Sciences Bulletin* 24(1): 43–69.
  DOI [10.1080/02626667909491834](<https://doi.org/10.1080/02626667909491834>) · Fundort <https://doi.org/10.1080/02626667909491834>
  Hindernis: Bezahlschranke (nur über Bibliothekslizenz). Wofür: Originalarbeit zum topographischen Feuchteindex (TOPMODEL).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1080/02626667909491834.
  Anmerkung: Titel zweisprachig (frz. Paralleltitel „Un modèle à base physique de zone d'appel variable de l'hydrologie du bassin versant“). Rückblick Beven u. a. 2021 bereits als Steckbrief beven-2021-topmodel-geschichte.
  Suche: `"A physically based, variable contributing area model of basin hydrology" Beven 1979` · Kennung: `beven-1979-variable-contributing-area`
- **Brang, Peter (1998):** Early seedling establishment of Picea abies in small forest gaps in the Swiss Alps. *Canadian Journal of Forest Research* 28(4): 626–639.
  DOI [10.1139/x98-035](<https://doi.org/10.1139/x98-035>) · ISSN 0045-5067 · Fundort <https://doi.org/10.1139/x98-035>
  Hindernis: Bezahlschranke (nur über Bibliothekslizenz). Wofür: Frost und Verjüngung in Lücken.
  Nachweis: teilweise bestätigt – Crossref https://api.crossref.org/works/10.1139/x98-035.
  Anmerkung: Einzige passende Brang-Arbeit von 1998 (Keimlingsetablierung in Lücken, Mikroklima); ob sie die gesuchten Frostangaben enthält, ist ungeprüft.
  Suche: `"Early seedling establishment of Picea abies in small forest gaps in the Swiss Alps" Brang 1998` · Kennung: `brang-1998-seedling-establishment`
- **Burse, Karl; Geiling, Siegfried; Minhardt, H.; Schramm, J. (2006):** Die forstlich-standörtlichen Verhältnisse Thüringens. Thüringer Landesanstalt für Wald, Jagd und Fischerei (TLWJF), Gotha. Provisorische Forstamtsausgabe. Gotha: Thüringer Landesanstalt für Wald, Jagd und Fischerei.
  DNB <https://d-nb.info/1194248896>
  Hindernis: nur gedruckt (Forstamtsausgabe, nicht im Handel). Wofür: Thüringer Standortsverhältnisse und natürliche Waldgesellschaften.
  Nachweis: verifiziert – DNB https://d-nb.info/1194248896 (Einführungsband), https://d-nb.info/1189683512 (Teil A).
  Anmerkung: Mehrbändig, redaktionelle Bearbeitung K. Burse: Einführungsband [2006]- (IDN 1194248896); Teil A 2006, 205 S. (IDN 1189683512); Teil B 2008, II, 142 S. (IDN 1189683407); Teil C 2006, III, 85 S. (IDN 118968344X). Vornamen Minhardt und Schramm nicht ermittelt.
  Suche: `"Die forstlich-standörtlichen Verhältnisse Thüringens" Burse Gotha` · Kennung: `burse-2006-forstlich-standoertliche-verhaeltnisse`
- **Böhner, Jürgen; Köthe, Rüdiger; Conrad, Olaf; Gross, Jürgen; Ringeler, Andre; Selige, Thomas (2002):** Soil regionalisation by means of terrain analysis and process parameterisation. In: Micheli, Erika; Nachtergaele, Freddy O.; Montanarella, Luca (Hrsg.): *Soil Classification 2001*. Luxemburg (European Soil Bureau Research Report 7, EUR 20398 EN).
  Hindernis: Zugang ungeklärt. Wofür: Originalarbeit zum SAGA-Feuchteindex.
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
- **Coomes, David A.; Grubb, Peter J. (2000):** Impacts of root competition in forests and woodlands: a theoretical framework and review of experiments. *Ecological Monographs* 70(2): 171–207.
  DOI [10.1890/0012-9615(2000)070\[0171:IORCIF\]2.0.CO;2](<https://doi.org/10.1890/0012-9615(2000)070[0171:IORCIF]2.0.CO;2>) · ISSN 0012-9615
  Hindernis: Bezahlschranke. Wofür: Übersicht der Wurzelkappungsversuche: unter welchen Licht- und Standortbedingungen die Wurzelkonkurrenz des Altbestands Überleben und Wachstum der Verjüngung begrenzt; Grundlage, um Wurzelkonkurrenz im Modell vom Licht zu trennen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1890/0012-9615(2000)070%5B0171:IORCIF%5D2.0.CO;2.
  Anmerkung: Nur sekundär zitiert in Petriţan et al. 2011 und Ammer et al. 2008.
  Suche: `"Impacts of root competition in forests and woodlands" Coomes Grubb 2000` · Kennung: `coomes-grubb-2000-wurzelkonkurrenz`
- **De Reu, Jeroen; Bourgeois, Jean; Bats, Machteld; Zwertvaegher, Ann; Gelorini, Vanessa; De Smedt, Philippe; Chu, Wei; Antrop, Marc; De Maeyer, Philippe; Finke, Peter; Van Meirvenne, Marc; Verniers, Jacques; Crombé, Philippe (2013):** Application of the topographic position index to heterogeneous landscapes. *Geomorphology* 186: 39–49.
  DOI [10.1016/j.geomorph.2012.12.015](<https://doi.org/10.1016/j.geomorph.2012.12.015>) · Fundort <https://doi.org/10.1016/j.geomorph.2012.12.015>
  Hindernis: Bezahlschranke (nur über Bibliothekslizenz). Wofür: topographischer Lageindex (TPI) aus dem Geländemodell.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.geomorph.2012.12.015.
  Suche: `"Application of the topographic position index to heterogeneous landscapes" De Reu 2013` · Kennung: `dereu-2013-topographic-position-index`
- **Diaci, Jurij (2014):** Verjüngung nach Exposition unter Schirm (Arbeitstitel).
  Hindernis: Zugang ungeklärt. Wofür: Keimung und Überleben der Verjüngung nach Nord- und Südhang unter Schirm.
  Nachweis: unbestätigt.
  Anmerkung: Crossref-Suche (Diaci 2014 regeneration gap north south / aspect shelterwood) ohne passenden Treffer 2014; nahe Kandidaten: Bílek, …, Diaci u. a. 2013, Dendrobiology 71: 59–71 (doi 10.12657/denbio.071.006); Diaci, Rozman, Rozman 2020, Forest Ecology and Management 455: 117688.
  Suche: `Diaci 2014 regeneration aspect north south slope shelterwood beech` · Kennung: `diaci-2014-verjuengung-exposition`
- **Diaconu, Daniela; Stangler, Dominik Florian; Kahle, Hans-Peter; Spiecker, Heinrich (2016):** Vessel plasticity of European beech in response to thinning and aspect. *Tree Physiology* 36(10): 1260–1271.
  DOI [10.1093/treephys/tpw053](<https://doi.org/10.1093/treephys/tpw053>) · ISSN 0829-318X · Fundort <https://doi.org/10.1093/treephys/tpw053>
  Hindernis: Bezahlschranke (nur über Bibliothekslizenz). Wofür: Buche nach Exposition im Versuch Tuttlingen.
  Nachweis: teilweise bestätigt – Crossref https://api.crossref.org/works/10.1093/treephys/tpw053.
  Anmerkung: Einzige Diaconu-Arbeit von 2016 zu Exposition bei Buche (Tuttlingen-Versuch). Verwandt und ebenfalls passend: Diaconu, Kahle, Spiecker 2017, „Thinning increases drought tolerance of European beech: a case study on two forested slopes on opposite sides of a valley“, European Journal of Forest Research 136(2): 319–328, doi 10.1007/s10342-017-1033-8.
  Suche: `"Vessel plasticity of European beech in response to thinning and aspect" Diaconu 2016` · Kennung: `diaconu-2016-vessel-plasticity-beech`
- **Dieler, Jochen; Uhl, Enno; Biber, Peter; Müller, Jörg; Rötzer, Thomas; Pretzsch, Hans (2017):** Effect of forest stand management on species composition, structural diversity, and productivity in the temperate zone of Europe. *European Journal of Forest Research* 136(4): 739–766.
  DOI [10.1007/s10342-017-1056-1](<https://doi.org/10.1007/s10342-017-1056-1>) · ISSN 1612-4669 · Fundort <https://doi.org/10.1007/s10342-017-1056-1>
  Hindernis: Bezahlschranke (Springer, kostenpflichtig; freie Fassung bei mediaTUM vermutet, nicht bestätigt). Wofür: Produktivität und Struktur bewirtschafteter gegenüber unbewirtschafteten Beständen.
  Nachweis: verifiziert – https://api.crossref.org/works/10.1007/s10342-017-1056-1.
  Anmerkung: OpenAlex führt keine freie Fassung.
  Suche: `"Effect of forest stand management on species composition, structural diversity, and productivity" Dieler 2017` · Kennung: `dieler-2017-bewirtschaftung-produktivitaet`
- **Dittmar (2006):** Verjüngung im Versuch Tuttlingen (Arbeitstitel).
  Hindernis: Zugang ungeklärt. Wofür: Verjüngung der Buche nach Exposition im Versuch Tuttlingen.
  Nachweis: unbestätigt.
  Anmerkung: Crossref-Suche (Dittmar 2006 Fagus sylvatica; beech regeneration Tuttlingen) ohne passenden Treffer. Autor und Jahr unsicher.
  Suche: `Dittmar 2006 Buche Verjüngung Tuttlingen Exposition` · Kennung: `dittmar-2006-tuttlingen-verjuengung`
- **Eiserhardt, Wolf L.; Borchsenius, Finn; Plum, Christoffer M.; Ordonez, Alejandro; Svenning, Jens-Christian (2015):** Climate-driven extinctions shape the phylogenetic structure of temperate tree floras. *Ecology Letters* 18(3): 263–272.
  DOI [10.1111/ele.12409](<https://doi.org/10.1111/ele.12409>) · ISSN 1461-023X · Fundort <https://doi.org/10.1111/ele.12409>
  Hindernis: Bezahlschranke (Wiley; Europe PMC ohne Volltext; nur Abstract über Crossref gelesen). Wofür: Regionale Baumgattungs- und Artenzahlen der gemäßigten Floren (Europa, Ost-Nordamerika, Ostasien) und Ausmaß des selektiven Aussterbens.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/ele.12409.
  Suche: `"Climate-driven extinctions shape the phylogenetic structure of temperate tree floras"` · Kennung: `eiserhardt-2015-aussterben-phylogenie-baumfloren`
- **Frischbier, Nico; Profft, Ingolf; Arenhövel, Wolfgang (2010):** Baumartenwahl in Thüringen im Klimawandel. *Forst und Holz* 65(2): 28–35.
  Hindernis: Bezahlschranke (Fachzeitschrift, nur Print bzw. Verlagsarchiv). Wofür: Methodik der Thüringer Baumartenempfehlungen.
  Nachweis: teilweise bestätigt – Literaturverzeichnis von Baumbach u. a. 2024, Waldökologie, Landschaftsforschung und Naturschutz 22: 5–24 (zitiert Frischbier et al. 2010, Forst und Holz 65(2)).
  Anmerkung: Titel ist Arbeitstitel: genauer Originaltitel nicht bestätigt (nicht in Crossref/DNB). Konferenzinhaltsverzeichnis nennt einen Beitrag derselben Autoren „Anpassung der Thüringer Baumartenempfehlungen an den Klimawandel“ – möglicherweise der gesuchte Titel.
  Suche: `Frischbier Profft Arenhövel 2010 "Forst und Holz" 65 Thüringen Baumarten Klimawandel` · Kennung: `frischbier-2010-baumartenwahl-thueringen`
- **Frischbier, Nico; Profft, Ingolf; Arenhövel, Wolfgang; Kahlert (2010):** Mitteilungen der Thüringer Landesanstalt für Wald, Jagd und Fischerei, Heft 30/2010 (forstliche Klimagliederung). Thüringer Landesanstalt für Wald, Jagd und Fischerei (TLWJF), Gotha. (Mitteilungen / Thüringer Landesanstalt für Wald, Jagd und Fischerei 30).
  ISSN 2196-1743
  Hindernis: nur gedruckt (Heft der Landesanstalt, online nicht gefunden). Wofür: Herleitung der Thüringer Klimabereiche mit Schwellen.
  Nachweis: unbestätigt.
  Anmerkung: Reihe in der DNB belegt (Mitteilungen / TLWJF, Gotha 2003–2011, ISSN 2196-1743, https://d-nb.info/025424394), Heft 30 selbst nicht. Nach bisheriger Notiz enthält es zwei Beiträge (Frischbier & Profft; Arenhövel & Kahlert); genaue Titel und Vorname Kahlert nicht ermittelt. Websuche ohne Treffer.
  Suche: `"Mitteilungen" "Thüringer Landesanstalt für Wald, Jagd und Fischerei" Heft 30 2010 Klimabereiche Frischbier Profft` · Kennung: `tlwjf-2010-mitteilungen-30-klimagliederung`
- **Gauer, Jürgen; Aldinger, Eberhard (Hrsg.) (2005):** Waldökologische Naturräume Deutschlands: Forstliche Wuchsgebiete und Wuchsbezirke – mit Karte 1:1.000.000. (Mitteilungen des Vereins für Forstliche Standortskunde und Forstpflanzenzüchtung 43). S. 1–324.
  Hindernis: nur gedruckt (Heft des Vereins, online nur Leseprobe). Wofür: Beschreibung der Thüringer Wuchsgebiete und Wuchsbezirke.
  Nachweis: teilweise bestätigt – Leseprobe beim AFSV https://www.afsv.de/images/download/literatur/Leseprobe%20Mitteilungen%20VFS%20Heft%2043.pdf; Verweis in Landbauforschung Sonderheft 359 https://www.thuenen.de/media/publikationen/landbauforschung-sonderhefte/lbf_sh359.pdf.
  Anmerkung: Nicht im DNB-Katalog über Titelsuche gefunden; Umfang 324 S. nach Sekundärangabe. Digitale Neubearbeitung Stand 2011 (Gauer & Kroiher 2012, Landbauforschung Sonderheft 359) ist frei und bereits als Steckbrief gauer-kroiher-2012-wuchsgebiete vorhanden, ersetzt aber nicht den Textband 2005.
  Suche: `"Waldökologische Naturräume Deutschlands" Gauer Aldinger 2005 "Mitteilungen des Vereins für Forstliche Standortskunde" 43` · Kennung: `gauer-2005-waldoekologische-naturraeume`
- **Guisan, Antoine; Weiss, Stuart B.; Weiss, Andrew D. (1999):** GLM versus CCA spatial modeling of plant species distribution. *Plant Ecology* 143(1): 107–122.
  DOI [10.1023/a:1009841519580](<https://doi.org/10.1023/a:1009841519580>) · Fundort <https://doi.org/10.1023/a:1009841519580>
  Hindernis: Bezahlschranke (nur über Bibliothekslizenz). Wofür: Expositions- und Lageindizes (u. a. Northness/Eastness) in Verbreitungsmodellen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1023/a:1009841519580.
  Suche: `"GLM versus CCA spatial modeling of plant species distribution" Guisan 1999` · Kennung: `guisan-1999-glm-cca`
- **Kopecký, Martin; Čížková, Štěpánka (2010):** Using topographic wetness index in vegetation ecology: does the algorithm matter? *Applied Vegetation Science* 13(4): 450–459.
  DOI [10.1111/j.1654-109x.2010.01083.x](<https://doi.org/10.1111/j.1654-109x.2010.01083.x>) · Fundort <https://doi.org/10.1111/j.1654-109x.2010.01083.x>
  Hindernis: Bezahlschranke (nur über Bibliothekslizenz). Wofür: Wahl des TWI-Algorithmus für vegetationsökologische Anwendungen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1654-109x.2010.01083.x.
  Suche: `"Using topographic wetness index in vegetation ecology: does the algorithm matter?" Kopecký 2010` · Kennung: `kopecky-2010-twi-vegetation`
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
- **Latham, Roger Earl; Ricklefs, Robert E. (1993):** Global Patterns of Tree Species Richness in Moist Forests: Energy-Diversity Theory Does Not Account for Variation in Species Richness. *Oikos* 67(2): 325–333.
  DOI [10.2307/3545479](<https://doi.org/10.2307/3545479>) · ISSN 0030-1299 · Fundort <https://doi.org/10.2307/3545479>
  Hindernis: Bezahlschranke (JSTOR). Wofür: Klassische Vergleichszahlen der Baumartenzahlen gemäßigter Feuchtwälder Europas, Nordamerikas und Ostasiens (Beleg Behauptung JB-8).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2307/3545479.
  Anmerkung: Crossref nennt nur die Anfangsseite 325; Endseite 333 nach üblicher Zitierweise, nicht geprüft.
  Suche: `Latham Ricklefs 1993 Oikos 67 Global patterns of tree species richness in moist forests` · Kennung: `latham-ricklefs-1993-baumartenreichtum`
- **Lundquist, Jessica D.; Pepin, Nicholas; Rochford, Caitlin (2008):** Automated algorithm for mapping regions of cold-air pooling in complex terrain. *Journal of Geophysical Research: Atmospheres* 113(D22).
  DOI [10.1029/2008jd009879](<https://doi.org/10.1029/2008jd009879>) · Fundort <https://doi.org/10.1029/2008jd009879>
  Hindernis: Zugang ungeklärt (AGU-Archiv; ältere Artikel teils frei, nicht geprüft). Wofür: Kaltluftseen und Frostmulden aus dem Geländemodell.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1029/2008jd009879.
  Anmerkung: Crossref nennt als Artikelnummer 2008JD009879; Zählung D22107 nicht bestätigt.
  Suche: `"Automated algorithm for mapping regions of cold-air pooling in complex terrain" Lundquist 2008` · Kennung: `lundquist-2008-cold-air-pooling`
- **Pinto, Paulina E.; Gégout, Jean-Claude; Hervé, Jean-Christophe; Dhôte, Jean-François (2008):** Respective importance of ecological conditions and stand composition on Abies alba Mill. dominant height growth. *Forest Ecology and Management* 255(3-4): 619–629.
  DOI [10.1016/j.foreco.2007.09.031](<https://doi.org/10.1016/j.foreco.2007.09.031>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2007.09.031>
  Hindernis: Bezahlschranke (nur über Bibliothekslizenz). Wofür: Wuchsleistung der Tanne nach Exposition in den Vogesen.
  Nachweis: teilweise bestätigt – Crossref https://api.crossref.org/works/10.1016/j.foreco.2007.09.031.
  Anmerkung: Passendster Kandidat (Tanne, Vogesen, Standortsfaktoren, 2008). Verwandt: Pinto u. a. 2007, Global Ecology and Biogeography 16: 472–484, doi 10.1111/j.1466-8238.2007.00310.x.
  Suche: `"Respective importance of ecological conditions and stand composition on Abies alba Mill. dominant height growth" Pinto 2008` · Kennung: `pinto-2008-abies-dominant-height`
- **Sayer, Emma J. (2006):** Using experimental manipulation to assess the roles of leaf litter in the functioning of forest ecosystems. *Biological Reviews* 81(1).
  DOI [10.1017/s1464793105006846](<https://doi.org/10.1017/s1464793105006846>) · ISSN 1464-7931 · Fundort <https://doi.org/10.1017/s1464793105006846>
  Hindernis: Bezahlschranke (nur über Bibliothekslizenz). Wofür: Übersicht zu Streu und Verjüngung (Laubverwehung).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1017/s1464793105006846.
  Anmerkung: Crossref: online 2005, Heft 81(1) 2006, Startseite 1; Endseite nicht bestätigt.
  Suche: `"Using experimental manipulation to assess the roles of leaf litter in the functioning of forest ecosystems" Sayer 2006` · Kennung: `sayer-2006-leaf-litter`
- **Schmidt, Matthias (2020):** Anhang zu: Standortsensitive und kalibrierbare Bonitätsfächer: Wachstumspotenziale wichtiger Baumarten unter Klimawandel (Effektgrößen der Wasserhaushaltsziffer). Nordwestdeutsche Forstliche Versuchsanstalt (NW-FVA). Allgemeine Forst- und Jagdzeitung 190(5/6). S. 136–160.
  DOI [10.23765/afjz0002043](<https://doi.org/10.23765/afjz0002043>)
  Hindernis: nicht veröffentlicht (Anhang nicht im frei bereitgestellten PDF; ggf. beim Verlag oder Autor erfragen). Wofür: Wirkung der Wasserhaushaltsziffer in den Standort-Leistungs-Modellen der NW-FVA.
  Nachweis: teilweise bestätigt – Steckbrief schmidt-2020-standortsensitive-bonitaetsfaecher (Hauptartikel, DOI 10.23765/afjz0002043; Anhang im freien PDF der NW-FVA nicht enthalten).
  Anmerkung: Der Hauptartikel ist frei (NW-FVA-PDF); Steckbrief schmidt-2020-standortsensitive-bonitaetsfaecher beruht nur auf der Zusammenfassung. Ob der Anhang in der Verlagsfassung enthalten ist, ist offen.
  Suche: `Schmidt 2020 "Standortsensitive und kalibrierbare Bonitätsfächer" Allgemeine Forst- und Jagdzeitung 190 Anhang` · Kennung: `schmidt-2020-anhang-bonitaetsfaecher`
- **Schober, Reinhard (1995):** Ertragstafeln wichtiger Baumarten bei verschiedener Durchforstung. 4. Auflage. Frankfurt am Main: Sauerländer.
  ISBN 978-3-7939-0730-5 · DNB <https://d-nb.info/942983769>
  Hindernis: nur gedruckt (Buch, nur im Handel bzw. antiquarisch). Wofür: klassische Ertragstafeln für Wachstum und Ertrag.
  Nachweis: verifiziert – DNB https://d-nb.info/942983769.
  Anmerkung: 4. Auflage 1995 gewählt (DNB: 166 S.); Erstausgabe 1975 (DNB https://d-nb.info/760045534), 3. Auflage 1987 (https://d-nb.info/880526238).
  Suche: `"Ertragstafeln wichtiger Baumarten bei verschiedener Durchforstung" Schober 1995` · Kennung: `schober-1995-ertragstafeln`
- **Seynave, Ingrid; Gégout, Jean-Claude; Hervé, Jean-Christophe; Dhôte, Jean-François; Drapier, Jacques; Bruno, Éric; Dumé, Gérard (2005):** Picea abies site index prediction by environmental factors and understorey vegetation: a two-scale approach based on survey databases. *Canadian Journal of Forest Research* 35(7): 1669–1678.
  DOI [10.1139/x05-088](<https://doi.org/10.1139/x05-088>) · ISSN 0045-5067 · Fundort <https://doi.org/10.1139/x05-088>
  Hindernis: Bezahlschranke (nur über Bibliothekslizenz). Wofür: Wuchsleistung der Fichte nach Relief (Wölbung) und Gründigkeit in Frankreich.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1139/x05-088.
  Anmerkung: Bisher nur Zusammenfassung gesehen; Zuordnung zum Inhalt (Wölbung, Gründigkeit) aus der bisherigen Notiz.
  Suche: `"Picea abies site index prediction by environmental factors and understorey vegetation: a two-scale approach based on survey databases" Seynave 2005` · Kennung: `seynave-2005-picea-site-index`
- **Svenning, Jens-Christian (2003):** Deterministic Plio-Pleistocene extinctions in the European cool-temperate tree flora. *Ecology Letters* 6(7): 646–653.
  DOI [10.1046/j.1461-0248.2003.00477.x](<https://doi.org/10.1046/j.1461-0248.2003.00477.x>) · ISSN 1461-023X · Fundort <https://doi.org/10.1046/j.1461-0248.2003.00477.x>
  Hindernis: Bezahlschranke (Wiley Online Library; keine freie Fassung gefunden (nur Abstract über Crossref gelesen)). Wofür: Gattungslisten und -zahlen der im Pliozän in Europa vorhandenen, heute ausgestorbenen, reliktischen und verbreiteten Baumgattungen; Beleg für die Aussage, Europa habe in vergleichbarem Klima nur einen Bruchteil der Baumarten Nordamerikas und Ostasiens.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1046/j.1461-0248.2003.00477.x.
  Anmerkung: Abstract nennt die europäische gemäßigte Baumflora im Vergleich zu Ost-Nordamerika und Ostasien verarmt; Zahlen nur im Volltext.
  Suche: `"Deterministic Plio-Pleistocene extinctions in the European cool-temperate tree flora" Svenning 2003` · Kennung: `svenning-2003-plio-pleistozaene-aussterben`
- **Sørensen, Rasmus; Seibert, Jan (2007):** Effects of DEM resolution on the calculation of topographical indices: TWI and its components. *Journal of Hydrology* 347(1-2): 79–89.
  DOI [10.1016/j.jhydrol.2007.09.001](<https://doi.org/10.1016/j.jhydrol.2007.09.001>) · ISSN 0022-1694 · Fundort <https://doi.org/10.1016/j.jhydrol.2007.09.001>
  Hindernis: Bezahlschranke (nur über Bibliothekslizenz). Wofür: Einfluss der Rasterauflösung auf den topographischen Feuchteindex.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.jhydrol.2007.09.001.
  Anmerkung: Nicht zu verwechseln mit Sørensen, Zinko, Seibert 2006 (HESS, frei; Steckbrief soerensen-2006-twi-berechnung).
  Suche: `"Effects of DEM resolution on the calculation of topographical indices: TWI and its components" Sørensen 2007` · Kennung: `soerensen-2007-dem-resolution-twi`
- **Thüringer Landesanstalt für Wald, Jagd und Fischerei (TLWJF), Gotha (o. J.):** Die Waldgesellschaften Thüringens.
  Hindernis: Zugang ungeklärt. Wofür: natürliche Waldgesellschaften Thüringens.
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel aus der bisherigen Liste. Gesucht in DNB (tit=Waldgesellschaften and tit=Thüringens / Thüringen) und Websuche ohne Treffer; möglicherweise Teil oder anderer Name des Werks „Die forstlich-standörtlichen Verhältnisse Thüringens“ oder eine Folge der TLWJF-Mitteilungen.
  Suche: `"Waldgesellschaften Thüringens" Landesanstalt für Wald Jagd und Fischerei Gotha` · Kennung: `tlwjf-laufend-waldgesellschaften-thueringens`

## 4. Boden, Wasser und Kohlenstoff

- **Cambi, Martina; Certini, Giacomo; Neri, Francesco; Marchi, Enrico (2015):** The impact of heavy traffic on forest soils: A review. *Forest Ecology and Management* 338: 124–138.
  DOI [10.1016/j.foreco.2014.11.022](<https://doi.org/10.1016/j.foreco.2014.11.022>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2014.11.022>
  Hindernis: Bezahlschranke (laut OpenAlex keine freie Fassung; Zugang über Bibliothek oder Fernleihe). Wofür: Standardübersicht zu Spurbildung, Bodenverdichtung und Schutzmaßnahmen (Reisigmatten) bei Befahrung.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2014.11.022.
  Suche: `"The impact of heavy traffic on forest soils: A review" Cambi 2015` · Kennung: `cambi-2015-schwerverkehr-waldboden`
- **DeArmond, Daniel; Emmert, Fabiano; Lima, Adriano José Nogueira; Higuchi, Niro (2019):** Impacts of soil compaction persist 30 years after logging operations in the Amazon Basin. *Soil and Tillage Research* 189: 207–216.
  DOI [10.1016/j.still.2019.01.010](<https://doi.org/10.1016/j.still.2019.01.010>) · ISSN 0167-1987 · Fundort <https://doi.org/10.1016/j.still.2019.01.010>
  Hindernis: Bezahlschranke (laut OpenAlex keine freie Fassung; Zugang über Bibliothek oder Fernleihe). Wofür: Langzeitbeleg zur ausbleibenden Erholung der Lagerungsdichte nach Befahrung.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.still.2019.01.010.
  Anmerkung: Zuordnung zur Angabe „DeArmond et al. 2019“ bei Nazari et al. 2021 nach Titel und Jahr; Fundstelle dort nicht gegengelesen. Tropischer Standort (Amazonas), Übertragbarkeit begrenzt.
  Suche: `"Impacts of soil compaction persist 30 years after logging operations in the Amazon Basin" DeArmond 2019` · Kennung: `dearmond-2019-verdichtung-30-jahre`
- **Ebeling, Corinna; Lang, Friederike; Gaertig, Thorsten (2016):** Structural recovery in three selected forest soils after compaction by forest machines in Lower Saxony, Germany. *Forest Ecology and Management* 359: 74–82.
  DOI [10.1016/j.foreco.2015.09.045](<https://doi.org/10.1016/j.foreco.2015.09.045>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2015.09.045>
  Hindernis: Bezahlschranke (nur über Bibliothekslizenz). Wofür: Messdaten zu Bodenverdichtung auf Rückegassen und ihrer Erholung.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2015.09.045.
  Suche: `"Structural recovery in three selected forest soils after compaction by forest machines in Lower Saxony, Germany" Ebeling 2016` · Kennung: `ebeling-2016-structural-recovery-skid-trails`
- **Fairfax, Emily; Whittle, Andrew (2020):** Smokey the Beaver: beaver-dammed riparian corridors stay green during wildfire throughout the western United States. *Ecological Applications* 30(8): e02225.
  DOI [10.1002/eap.2225](<https://doi.org/10.1002/eap.2225>)
  Hindernis: Bezahlschranke (Verlagsfassung nicht frei lizenziert). Wofür: Methode und Spannweite der Feuerresistenz von Biberkorridoren für ein mögliches Waldbrandmodul.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1002/eap.2225.
  Anmerkung: Steckbrief fairfax-whittle-2020-biber-waldbrand beruht nur auf der Zusammenfassung.
  Suche: `"Smokey the Beaver" Fairfax Whittle 2020 Ecological Applications` · Kennung: `fairfax-2020-smokey-the-beaver`
- **Forstamt Hachenburg (Landesforsten Rheinland-Pfalz) (o. J.):** Abflussmessungen am Sammelgraben vor und nach Grabenstau und Erlenpflanzung (Projekt Wasserrückhalt im Wald).
  Hindernis: nicht veröffentlicht (nur im Video erwähnt). Wofür: Prüfung der Aussage, ein Sammelgraben führe nach Grabenstau kein Wasser mehr; Wirkungsgröße für Grabenstau im Wassermodul.
  Nachweis: unbestätigt.
  Anmerkung: Titel ist Arbeitstitel.
  Suche: `Forstamt Hachenburg Wasserrückhalt Grabenstau Abflussmessung` · Kennung: `wald-allianz-laufend-abflussmessung-hachenburg`
- **Gundersen, Per; Thybring, Emil E.; Nord-Larsen, Thomas; Vesterdal, Lars; Nadelhoffer, Knute J.; Johannsen, Vivian K. (2021):** Old-growth forest carbon sinks overestimated. *Nature* 591(7851): E21–E23.
  DOI [10.1038/s41586-021-03266-z](<https://doi.org/10.1038/s41586-021-03266-z>) · Fundort <https://doi.org/10.1038/s41586-021-03266-z>
  Hindernis: Bezahlschranke (nur über Bibliothekslizenz). Wofür: Gegenposition zur Senkenleistung alter Wälder.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1038/s41586-021-03266-z.
  Anmerkung: Steckbrief gundersen-2021-old-growth-ueberschaetzt beruht nur auf der Zusammenfassung. Antwort: Luyssaert u. a. 2021, „Reply to: Old-growth forest carbon sinks overestimated“, doi 10.1038/s41586-021-03267-y.
  Suche: `"Old-growth forest carbon sinks overestimated" Gundersen 2021` · Kennung: `gundersen-2021-old-growth-overestimated`
- **Herbst, Mathias; Mund, Martina; Tamrakar, Rijan; Knohl, Alexander (2015):** Differences in carbon uptake and water use between a managed and an unmanaged beech forest in central Germany. *Forest Ecology and Management* 355: 101–108.
  DOI [10.1016/j.foreco.2015.05.034](<https://doi.org/10.1016/j.foreco.2015.05.034>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2015.05.034>
  Hindernis: Bezahlschranke (nur über Bibliothekslizenz). Wofür: Bewirtschaftung und Kohlenstoff in Buchenwäldern (Hainich gegen Leinefelde).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2015.05.034.
  Anmerkung: Bisher nur EGU-Abstract 2014 ausgewertet (Steckbrief herbst-2014-bewirtschaftung-buche-egu).
  Suche: `"Differences in carbon uptake and water use between a managed and an unmanaged beech forest in central Germany" Herbst 2015` · Kennung: `herbst-2015-managed-unmanaged-beech`
- **Hochschule Weihenstephan-Triesdorf (2024):** KliMoBay – Klimaschutz- und Anpassungspotenziale in Mooren Bayerns, Abschlussbericht.
  Hindernis: Zugang ungeklärt (Fundort und Zugang nicht geprüft). Wofür: Herleitung der 6,7 Mio. t CO2-Äquivalent aus bayerischen Mooren und Flächen entwässerter Moore.
  Nachweis: teilweise bestätigt – zitiert in Bayerischer Landtag Drs. 19/9645, S. 2.
  Anmerkung: Genauer Titel und Jahr nicht geprüft; Titel ist Arbeitstitel.
  Suche: `KliMoBay Abschlussbericht Hochschule Weihenstephan-Triesdorf Moore Bayern` · Kennung: `hswt-2024-klimobay-abschlussbericht`
- **Knohl, Alexander; Schulze, Ernst-Detlef; Kolle, Olaf; Buchmann, Nina (2003):** Large carbon uptake by an unmanaged 250-year-old deciduous forest in Central Germany. *Agricultural and Forest Meteorology* 118(3-4): 151–167.
  DOI [10.1016/s0168-1923(03)00115-1](<https://doi.org/10.1016/s0168-1923(03)00115-1>) · ISSN 0168-1923 · Fundort <https://doi.org/10.1016/s0168-1923(03)00115-1>
  Hindernis: Bezahlschranke (nur über Bibliothekslizenz). Wofür: Kohlenstoffbilanz des Hainich (Fachartikel).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/s0168-1923(03)00115-1.
  Anmerkung: Bisher nur Poster ausgewertet (Steckbrief knohl-2003-poster-hainich-senke).
  Suche: `"Large carbon uptake by an unmanaged 250-year-old deciduous forest in Central Germany" Knohl 2003` · Kennung: `knohl-2003-carbon-uptake-hainich`
- **Lutz, James A.; Furniss, Tucker J.; Johnson, Daniel J.; Davies, Stuart J.; Allen, David; Alonso, Alfonso; Anderson‐Teixeira, Kristina J.; Andrade, Ana; Baltzer, Jennifer; Becker, Kendall M. L.; Blomdahl, Erika M.; Bourg, Norman A.; Bunyavejchewin, Sarayudh; Burslem, David F. R. P.; Cansler, C. Alina; Cao, Ke; Cao, Min; Cárdenas, Dairon; Chang, Li‐Wan; Chao, Kuo‐Jung; Chao, Wei‐Chun; Chiang, Jyh‐Min; Chu, Chengjin; Chuyong, George B.; Clay, Keith; Condit, Richard; Cordell, Susan; Dattaraja, Handanakere S.; Duque, Alvaro; Ewango, Corneille E. N.; Fischer, Gunter A.; Fletcher, Christine; Freund, James A.; Giardina, Christian; Germain, Sara J.; Gilbert, Gregory S.; Hao, Zhanqing; Hart, Terese; Hau, Billy C. H.; He, Fangliang; Hector, Andrew; Howe, Robert W.; Hsieh, Chang‐Fu; Hu, Yue‐Hua; Hubbell, Stephen P.; Inman‐Narahari, Faith M.; Itoh, Akira; Janík, David; Kassim, Abdul Rahman; Kenfack, David; Korte, Lisa; Král, Kamil; Larson, Andrew J.; Li, YiDe; Lin, Yiching; Liu, Shirong; Lum, Shawn; Ma, Keping; Makana, Jean‐Remy; Malhi, Yadvinder; McMahon, Sean M.; McShea, William J.; Memiaghe, Hervé R.; Mi, Xiangcheng; Morecroft, Michael; Musili, Paul M.; Myers, Jonathan A.; Novotny, Vojtech; de Oliveira, Alexandre; Ong, Perry; Orwig, David A.; Ostertag, Rebecca; Parker, Geoffrey G.; Patankar, Rajit; Phillips, Richard P.; Reynolds, Glen; Sack, Lawren; Song, Guo‐Zhang M.; Su, Sheng‐Hsin; Sukumar, Raman; Sun, I‐Fang; Suresh, Hebbalalu S.; Swanson, Mark E.; Tan, Sylvester; Thomas, Duncan W.; Thompson, Jill; Uriarte, Maria; Valencia, Renato; Vicentini, Alberto; Vrška, Tomáš; Wang, Xugao; Weiblen, George D.; Wolf, Amy; Wu, Shu‐Hui; Xu, Han; Yamakura, Takuo; Yap, Sandra; Zimmerman, Jess K. (2018):** Global importance of large-diameter trees. *Global Ecology and Biogeography* 27(7): 849–864.
  DOI [10.1111/geb.12747](<https://doi.org/10.1111/geb.12747>) · ISSN 1466-822X · Fundort <https://doi.org/10.1111/geb.12747>
  Hindernis: Bezahlschranke (Verlagsfassung lizenzpflichtig; eine freie Manuskriptfassung wurde nicht geprüft. Zugang über Bibliothek oder Fernleihe). Wofür: Zweiter Beleg zum Anteil dicker Bäume an Biomasse und Kohlenstoff.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/geb.12747.
  Anmerkung: 98 Autoren laut Crossref. Nachrangig, da Keith et al. 2024 die Aussage bereits trägt. Wiley erlaubt das akzeptierte Manuskript nach 12 Monaten; eine Repositoriumsfassung ist möglich.
  Suche: `"Global importance of large-diameter trees" Lutz 2018` · Kennung: `lutz-2018-dicke-baeume-global`
- **Luyssaert, Sebastiaan; Schulze, Ernst-Detlef; Börner, Annett; Knohl, Alexander; Hessenmöller, Dominik; Law, Beverly E.; Ciais, Philippe; Grace, John (2008):** Old-growth forests as global carbon sinks. *Nature* 455(7210): 213–215.
  DOI [10.1038/nature07276](<https://doi.org/10.1038/nature07276>) · Fundort <https://doi.org/10.1038/nature07276>
  Hindernis: Bezahlschranke (nur über Bibliothekslizenz). Wofür: Kohlenstoffsenke alter Wälder.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1038/nature07276.
  Anmerkung: Steckbrief luyssaert-2008-old-growth-senken beruht nur auf der Zusammenfassung.
  Suche: `"Old-growth forests as global carbon sinks" Luyssaert 2008` · Kennung: `luyssaert-2008-old-growth-carbon-sinks`
- **Minasny, B.; McBratney, A. B. (2018):** Limited effect of organic matter on soil available water capacity. *European Journal of Soil Science* 69(1): 39–47.
  DOI [10.1111/ejss.12475](<https://doi.org/10.1111/ejss.12475>) · ISSN 1351-0754 · Fundort <https://doi.org/10.1111/ejss.12475>
  Hindernis: Bezahlschranke (Wiley, nur über Lizenz). Wofür: Wasserwirkung von Humus je Fläche (nutzbare Feldkapazität).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/ejss.12475.
  Anmerkung: Online 2017, Heft 2018. Im Faktencheck nur die Zusammenfassung gelesen. Vornamen in Crossref nur abgekürzt.
  Suche: `"Limited effect of organic matter on soil available water capacity" Minasny 2018 doi:10.1111/ejss.12475` · Kennung: `minasny-2018-humus-wasserkapazitaet`
- **von Wilpert, Klaus; Schäffer, Jürgen (2006):** Ecological effects of soil compaction and initial recovery dynamics: a preliminary study. *European Journal of Forest Research* 125(2): 129–138.
  DOI [10.1007/s10342-005-0108-0](<https://doi.org/10.1007/s10342-005-0108-0>) · ISSN 1612-4669 · Fundort <https://doi.org/10.1007/s10342-005-0108-0>
  Hindernis: Bezahlschranke (Springer, laut Verlagsseite nicht frei). Wofür: Verformung von Waldböden durch Befahrung und Regenerationszeiten.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10342-005-0108-0.
  Suche: `"Ecological effects of soil compaction and initial recovery dynamics: a preliminary study" von Wilpert 2006` · Kennung: `vonwilpert-2006-soil-compaction-recovery`
- **Walthert, Lorenz; Ganthaler, Andrea; Mayr, Stefan; Saurer, Matthias; Waldner, Peter; Walser, Marco; Zweifel, Roman; von Arx, Georg (2021):** From the comfort zone to crown dieback: Sequence of physiological stress thresholds in mature European beech trees across progressive drought. *Science of The Total Environment* 753: 141792.
  DOI [10.1016/j.scitotenv.2020.141792](<https://doi.org/10.1016/j.scitotenv.2020.141792>) · ISSN 0048-9697 · Fundort <https://doi.org/10.1016/j.scitotenv.2020.141792>
  Hindernis: Bezahlschranke. Wofür: Saugspannungsschwellen für vorzeitigen Laubfall und Kronenabsterben der Buche (Faktencheck FC-I10; Trockenstressmodul).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.scitotenv.2020.141792.
  Suche: `"From the comfort zone to crown dieback" Walthert` · Kennung: `walthert-2021-buche-stressschwellen`
- **Westbrook, Cherie J.; Ronnquist, Amanda; Bedard-Haughn, Angela (2020):** Hydrological functioning of a beaver dam sequence and regional dam persistence during an extreme rainstorm. *Hydrological Processes* 34(18): 3726–3737.
  DOI [10.1002/hyp.13828](<https://doi.org/10.1002/hyp.13828>) · ISSN 0885-6087 · Fundort <https://doi.org/10.1002/hyp.13828>
  Hindernis: Bezahlschranke (Wiley, nur über Lizenz). Wofür: Verhalten von Biberdämmen bei Extremniederschlag (Gegenposition zum Hochwasserrückhalt).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1002/hyp.13828.
  Anmerkung: Im Faktencheck nur die Zusammenfassung gelesen.
  Suche: `"Hydrological functioning of a beaver dam sequence and regional dam persistence during an extreme rainstorm" Westbrook 2020 doi:10.1002/hyp.13828` · Kennung: `westbrook-2020-biberdaemme-starkregen`

## 5. Störungen: Käfer, Sturm, Dürre, Klima

- **Altenkirch, Wolfgang (Hrsg.) (2002):** Waldschutz auf ökologischer Grundlage. Stuttgart (Hohenheim): Ulmer.
  ISBN 978-3-8001-3684-1 · DNB <https://d-nb.info/965082490> · Fundort <https://d-nb.info/965082490>
  Hindernis: nur gedruckt (gedrucktes Lehrbuch, 434 S., ggf. antiquarisch). Wofür: Schwellenwerte und Kritische Zahlen der forstlichen Schadinsekten.
  Nachweis: verifiziert – DNB https://d-nb.info/965082490.
  Anmerkung: DNB: „Hrsg. W. Altenkirch ... Unter Mitarb. von H. Bogenschütz ...“. Die bisherigen Mitautoren Majunke und Ohnesorge sind im DNB-Datensatz nicht aufgeführt (Titelblatt prüfen).
  Suche: `"Waldschutz auf ökologischer Grundlage" Altenkirch Ulmer 2002 ISBN 9783800136841` · Kennung: `altenkirch-2002-waldschutz`
- **Annila, E. (1969):** Influence of temperature upon the development and voltinism of Ips typographus L. (Coleoptera, Scolytidae). *Annales Zoologici Fennici* 6: 161 ff.
  Hindernis: Zugang ungeklärt (Jahrgang 1969 online nicht nachgewiesen; Bibliothek oder Fernleihe). Wofür: Temperatur- und Schwärmschwellen des Buchdruckers im Original.
  Nachweis: teilweise bestätigt – Literaturlisten laut Crossref https://api.crossref.org/works/10.1046/j.1365-2311.1999.00175.x und https://api.crossref.org/works/10.1111/j.1439-0418.2006.01123.x.
  Anmerkung: Nur sekundär belegt (Band 6, Anfangsseite 161); Endseite, Heft und Vorname nicht ermittelt.
  Suche: `"Influence of temperature upon the development and voltinism of Ips typographus" Annila 1969 Annales Zoologici Fennici 6` · Kennung: `annila-1969-temperatur-voltinismus-buchdrucker`
- **Apel, Karl-Heinz (1986):** Zur Biologie, Ökologie und zum Massenwechsel von Phaenops cyanea F., Ph. formaneki Jacob. und Melanophila acuminata Deg. (Coleoptera, Buprestidae). Dissertation, Akademie der Landwirtschaftswissenschaften der DDR, Berlin (Diss. A).
  DNB <https://d-nb.info/920324193> · Fundort <https://d-nb.info/920324193>
  Hindernis: nur gedruckt (ungedruckte Dissertation („Nicht für den Austausch“), nur in wenigen Bibliotheken). Wofür: Biologie und Massenwechsel des Blauen Kiefernprachtkäfers.
  Nachweis: verifiziert – DNB https://d-nb.info/920324193.
  Anmerkung: Bisher als Eberswalder Dissertation geführt; laut DNB Diss. A der Akademie der Landwirtschaftswissenschaften der DDR, Berlin 1986.
  Suche: `"Zur Biologie, Ökologie und zum Massenwechsel von Phaenops cyanea" Apel 1986 Dissertation` · Kennung: `apel-1986-phaenops-dissertation`
- **Aukema, Juliann E.; McCullough, Deborah G.; Von Holle, Betsy; Liebhold, Andrew M.; Britton, Kerry; Frankel, Susan J. (2010):** Historical Accumulation of Nonindigenous Forest Pests in the Continental United States. *BioScience* 60(11): 886-897.
  DOI [10.1525/bio.2010.60.11.5](<https://doi.org/10.1525/bio.2010.60.11.5>) · ISSN 0006-3568 · Fundort <https://doi.org/10.1525/bio.2010.60.11.5>
  Hindernis: Bezahlschranke. Wofür: Anteil schwerwiegender Schäden bei eingeschleppten Insekten gegenüber Pathogenen (Faktencheck FC-I07); Eintrittsraten invasiver Schaderreger.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1525/bio.2010.60.11.5.
  Suche: `"Historical Accumulation of Nonindigenous Forest Pests in the Continental United States" Aukema` · Kennung: `aukema-2010-forstschaedlinge-usa`
- **Dobbertin, Matthias (2002):** Influence of stand structure and site factors on wind damage comparing the storms Vivian and Lothar. *Forest Snow and Landscape Research* 77(1/2): 187-205.
  Hindernis: Zugang ungeklärt (Zeitschrift der WSL; ob eine freie Fassung im WSL-Archiv liegt, nicht geprüft). Wofür: Einfluss von Exposition und Standort auf Sturm- und Schneebruchschäden.
  Nachweis: teilweise bestätigt – Literaturzitat in Hanewinkel u. a. 2013 https://www.nw-fva.de/fileadmin/nwfva/publikationen/pdf/hanewinkel_2013_influence_of_stand.pdf (Websuche); nicht in Crossref.
  Anmerkung: Bisherige Angabe „Schneebruch und Exposition“ unsicher: ein Dobbertin-Artikel von 2002 zu Schnee wurde nicht gefunden; aufgenommen ist der Sturmschadensartikel (Standort, Exposition). Heftangabe 1/2 nach Zitat, nicht an der Quelle bestätigt.
  Suche: `"Influence of stand structure and site factors on wind damage comparing the storms Vivian and Lothar" Dobbertin 2002` · Kennung: `dobbertin-2002-sturmschaeden-vivian-lothar`
- **Dobor, Laura; Hlásny, Tomáš; Rammer, Werner; Zimová, Soňa; Barka, Ivan; Seidl, Rupert (2020):** Is salvage logging effectively dampening bark beetle outbreaks and preserving forest carbon stocks? *Journal of Applied Ecology* 57(1): 67-76.
  DOI [10.1111/1365-2664.13518](<https://doi.org/10.1111/1365-2664.13518>) · ISSN 0021-8901 · Fundort <https://doi.org/10.1111/1365-2664.13518>
  Hindernis: Bezahlschranke (nur über Verlag/Bibliothekslizenz). Wofür: Simulierte Wirkung der Sanitärhiebe auf Ausbreitung und Kohlenstoffvorrat.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/1365-2664.13518.
  Anmerkung: Auswahl nach Zweck (Wirkung der Bekämpfung); Dobor u. a. haben 2020 weitere Arbeiten veröffentlicht. Titel, Autoren, Band, Heft und Seiten in Crossref bestätigt.
  Suche: `"Is salvage logging effectively dampening bark beetle outbreaks and preserving forest carbon stocks?" Dobor 2020` · Kennung: `dobor-2020-salvage-logging`
- **Doležal, Petr; Sehnal, František (2007):** Effects of photoperiod and temperature on the development and diapause of the bark beetle Ips typographus. *Journal of Applied Entomology* 131(3): 165–173.
  DOI [10.1111/j.1439-0418.2006.01123.x](<https://doi.org/10.1111/j.1439-0418.2006.01123.x>) · ISSN 0931-2048 · Fundort <https://doi.org/10.1111/j.1439-0418.2006.01123.x>
  Hindernis: Bezahlschranke (Wiley, nur über Bibliothekslizenz). Wofür: Originalwerte der Tageslängenschwelle; klärt den Widerspruch im Merkblatt zum Schwärmbeginn.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1439-0418.2006.01123.x; OpenAlex https://api.openalex.org/works/doi:10.1111/j.1439-0418.2006.01123.x.
  Suche: `"Effects of photoperiod and temperature on the development and diapause of the bark beetle Ips typographus" Dolezal Sehnal 2007` · Kennung: `dolezal-2007-photoperiode-diapause-buchdrucker`
- **Fahse, Lorenz; Heurich, Marco (2011):** Simulation and analysis of outbreaks of bark beetle infestations and their management at the stand level. *Ecological Modelling* 222(11): 1833-1846.
  DOI [10.1016/j.ecolmodel.2011.03.014](<https://doi.org/10.1016/j.ecolmodel.2011.03.014>) · ISSN 0304-3800 · Fundort <https://doi.org/10.1016/j.ecolmodel.2011.03.014>
  Hindernis: Bezahlschranke (nur über Verlag/Bibliothekslizenz). Wofür: Simulationsmodell für Befallsausbreitung und Bekämpfung auf Bestandesebene.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.ecolmodel.2011.03.014.
  Suche: `"Simulation and analysis of outbreaks of bark beetle infestations and their management at the stand level" Fahse 2011` · Kennung: `fahse-2011-simulation-borkenkaefer`
- **Franić, Iva; Prospero, Simone; Hartmann, Martin; Allan, Eric; Auger-Rozenberg, Marie-Anne; Grünwald, Niklaus J.; Kenis, Marc; Roques, Alain; Schneider, Salome; Sniezko, Richard; Williams, Wyatt; Eschen, René (2019):** Are traded forest tree seeds a potential source of nonnative pests? *Ecological Applications* 29(7): e01971.
  DOI [10.1002/eap.1971](<https://doi.org/10.1002/eap.1971>) · ISSN 1051-0761 · Fundort <https://doi.org/10.1002/eap.1971>
  Hindernis: Bezahlschranke (Verlagsfassung nur mit Lizenz; Repositoriumsfassung (BORIS Bern) beim Abruf nicht erreichbar (HTTP 503)). Wofür: Tabellen zu Insekten- und Pilzbefall je Saatgutpartie und Baumart prüfen (Faktencheck FC-I25; Risiko eingeschleppter Schaderreger bei Saatgutimport im Ereignismodul).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1002/eap.1971.
  Suche: `"Are traded forest tree seeds a potential source of nonnative pests?" Franić 2019` · Kennung: `franic-2019-saatgut-schaderreger`
- **Griess, Verena C.; Acevedo, Ricardo; Härtl, Fabian; Staupendahl, Kai; Knoke, Thomas (2012):** Does mixing tree species enhance stand resistance against natural hazards? A case study for spruce. *Forest Ecology and Management* 267: 284-296.
  DOI [10.1016/j.foreco.2011.11.035](<https://doi.org/10.1016/j.foreco.2011.11.035>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2011.11.035>
  Hindernis: Bezahlschranke (nur über Verlag/Bibliothekslizenz). Wofür: Überlebensmodell der Fichte in Rein- und Mischbeständen (Weibull-Parameter).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2011.11.035.
  Suche: `"Does mixing tree species enhance stand resistance against natural hazards? A case study for spruce" Griess 2012` · Kennung: `griess-2012-mischung-resistenz`
- **Heering, Hellmut (1956):** Zur Biologie, Ökologie und zum Massenwechsel des Buchenprachtkäfers (Agrilus viridis L.). *Zeitschrift für Angewandte Entomologie* 38(3): 249-287.
  DOI [10.1111/j.1439-0418.1956.tb01606.x](<https://doi.org/10.1111/j.1439-0418.1956.tb01606.x>) · Fundort <https://doi.org/10.1111/j.1439-0418.1956.tb01606.x>
  Hindernis: Bezahlschranke (nur über Verlag/Bibliothekslizenz). Wofür: Biologie und Massenwechsel des Buchenprachtkäfers (Teil I).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1439-0418.1956.tb01606.x.
  Anmerkung: Crossref nennt als Jahr 2009 (Online-Digitalisat); Druckjahr 1956. Teil II siehe heering-1956-buchenprachtkaefer-2. ISSN nicht an Crossref geprüft.
  Suche: `"Zur Biologie, Ökologie und zum Massenwechsel des Buchenprachtkäfers (Agrilus viridis L.)" Heering 1956` · Kennung: `heering-1956-buchenprachtkaefer-1`
- **Heering, Hellmut (1956):** Zur Biologie, Ökologie und zum Massenwechsel des Buchenpracht-Käfers (Agrilus viridis L.): II. Teil. *Zeitschrift für Angewandte Entomologie* 39(1): 76-114.
  DOI [10.1111/j.1439-0418.1956.tb01244.x](<https://doi.org/10.1111/j.1439-0418.1956.tb01244.x>) · Fundort <https://doi.org/10.1111/j.1439-0418.1956.tb01244.x>
  Hindernis: Bezahlschranke (nur über Verlag/Bibliothekslizenz). Wofür: Biologie und Massenwechsel des Buchenprachtkäfers (Teil II).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1439-0418.1956.tb01244.x.
  Anmerkung: Crossref nennt als Jahr 2009 (Online-Digitalisat); Band 39 erschien 1956. Teil I siehe heering-1956-buchenprachtkaefer-1.
  Suche: `"Zur Biologie, Ökologie und zum Massenwechsel des Buchenpracht-Käfers (Agrilus viridis L.)" Heering 1956` · Kennung: `heering-1956-buchenprachtkaefer-2`
- **Indermühle, Martin; Raetz, P.; Volz, R. (2005):** LOTHAR – Ursächliche Zusammenhänge und Risikoentwicklung: Synthese des Teilprogramms 6. Bundesamt für Umwelt, Wald und Landschaft (BUWAL). Bern: BUWAL. (Umwelt-Materialien Nr. 184: Wald).
  DNB <https://d-nb.info/975335227> · Fundort <https://d-nb.info/975335227>
  Hindernis: Zugang ungeklärt (Vollbericht (145 S.) online nicht gefunden; Bibliothek oder Fernleihe, ggf. Publikationsarchiv des BAFU). Wofür: Zahlen zum Sturmschadenvergleich Plenterwald gegen gleichförmige Bestände nach Lothar (bisher nur die Kurzfassung gelesen).
  Nachweis: verifiziert – DNB-Katalog (SRU-Abfrage) https://d-nb.info/975335227.
  Anmerkung: DNB nennt als Verfasser „Martin Indermühle ...“; Mitautoren Raetz und Volz laut Faktencheck-Bericht, Vornamen nicht bestätigt. Kurzfassung bei waldwissen.net bereits ausgewertet.
  Suche: `"LOTHAR" "Ursächliche Zusammenhänge und Risikoentwicklung" Umwelt-Materialien 184 BUWAL 2005` · Kennung: `indermuehle-2005-lothar-ursaechliche-zusammenhaenge`
- **Jenkins, Michael J.; Runyon, Justin B.; Fettig, Christopher J.; Page, Wesley G.; Bentz, Barbara J. (2014):** Interactions among the Mountain Pine Beetle, Fires, and Fuels. *Forest Science* 60(3): 489–501.
  DOI [10.5849/forsci.13-017](<https://doi.org/10.5849/forsci.13-017>) · ISSN 0015-749X · Fundort <https://doi.org/10.5849/forsci.13-017>
  Hindernis: Bezahlschranke (Verlagsfassung nur über Bibliothekslizenz). Wofür: Brandverhalten nach Befallsphasen (rote und graue Phase) für die Brandmechanik auf Käferflächen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.5849/forsci.13-017; OpenAlex https://api.openalex.org/works/doi:10.5849/forsci.13-017.
  Anmerkung: Einträge im Repositorium der Utah State University (digitalcommons.usu.edu/barkbeetles/258) ohne erkennbaren freien Volltext.
  Suche: `"Interactions among the Mountain Pine Beetle, Fires, and Fuels" Jenkins 2014 Forest Science` · Kennung: `jenkins-2014-bergkiefernkaefer-feuer-brennstoff`
- **Jochem, Dominik; Weimar, Holger; Bösch, Matthias; Mantau, Udo; Dieter, Matthias (2015):** Estimation of wood removals and fellings in Germany: a calculation approach based on the amount of used roundwood. *European Journal of Forest Research* 134(5): 869-888.
  DOI [10.1007/s10342-015-0896-9](<https://doi.org/10.1007/s10342-015-0896-9>) · ISSN 1612-4669 · Fundort <https://doi.org/10.1007/s10342-015-0896-9>
  Hindernis: Bezahlschranke (nur über Verlag/Bibliothekslizenz). Wofür: Rückrechnung des tatsächlichen Holzeinschlags aus der Rohholzverwendung.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10342-015-0896-9.
  Suche: `"Estimation of wood removals and fellings in Germany: a calculation approach based on the amount of used roundwood" Jochem 2015` · Kennung: `jochem-2015-einschlagsschaetzung`
- **Jonášová, Magda; Prach, Karel (2004):** Central-European mountain spruce (Picea abies (L.) Karst.) forests: regeneration of tree species after a bark beetle outbreak. *Ecological Engineering* 23(1): 15-27.
  DOI [10.1016/j.ecoleng.2004.06.010](<https://doi.org/10.1016/j.ecoleng.2004.06.010>) · ISSN 0925-8574 · Fundort <https://doi.org/10.1016/j.ecoleng.2004.06.010>
  Hindernis: Bezahlschranke (nur über Verlag/Bibliothekslizenz). Wofür: Naturverjüngung nach Buchdruckerbefall ohne Räumung (Böhmerwald).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.ecoleng.2004.06.010.
  Suche: `"Central-European mountain spruce (Picea abies (L.) Karst.) forests: regeneration of tree species after a bark beetle outbreak" Jonášová 2004` · Kennung: `jonasova-2004-verjuengung-borkenkaefer`
- **Kautz, Markus; Schopf, Reinhard; Ohser, Joachim (2013):** The “sun-effect”: microclimatic alterations predispose forest edges to bark beetle infestations. *European Journal of Forest Research* 132(3): 453-465.
  DOI [10.1007/s10342-013-0685-2](<https://doi.org/10.1007/s10342-013-0685-2>) · ISSN 1612-4669 · Fundort <https://doi.org/10.1007/s10342-013-0685-2>
  Hindernis: Bezahlschranke (nur über Verlag/Bibliothekslizenz). Wofür: Einfluss von Bestandesrändern und Einstrahlung auf den Buchdruckerbefall.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10342-013-0685-2.
  Anmerkung: Auswahl nach Thema (Ränder, Einstrahlung); nicht zu verwechseln mit der Dissertation Kautz 2013 (Steckbrief kautz-2013-dissertation-ausbreitung).
  Suche: `"The “sun-effect”: microclimatic alterations predispose forest edges to bark beetle infestations" Kautz 2013` · Kennung: `kautz-2013-sun-effect`
- **Kirisits, Thomas; Offenthaler, Ivo (2002):** Xylem sap flow of Norway spruce after inoculation with the blue-stain fungus Ceratocystis polonica. *Plant Pathology* 51(3): 359-364.
  DOI [10.1046/j.1365-3059.2002.00722.x](<https://doi.org/10.1046/j.1365-3059.2002.00722.x>) · ISSN 0032-0862 · Fundort <https://doi.org/10.1046/j.1365-3059.2002.00722.x>
  Hindernis: Bezahlschranke. Wofür: Zeitverlauf des Saftflusszusammenbruchs nach Bläuepilzinfektion; Absterbedauer befallener Fichten im Ereignismodul (Faktencheck FC-I01, FC-I19).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1046/j.1365-3059.2002.00722.x.
  Suche: `"Xylem sap flow of Norway spruce after inoculation" Kirisits Offenthaler` · Kennung: `kirisits-offenthaler-2002-saftfluss-blaeuepilz`
- **Kohnle, Ulrich; Lenk, Elke; Freyler, Klaus; Keller, Oswald (2014):** Alter Wein in neuen Schläuchen? H/D-Wert und Schäden durch Schnee auf Kiefern- und Birken-Versuchsflächen. *AFZ-DerWald*, Heft 4/2014: 12-15.
  freie Fassung <https://www.waldwissen.net/de/waldwirtschaft/schadensmanagement/wind-schnee-und-eis/schneeschaeden-auf-versuchsflaechen>
  Hindernis: Bezahlschranke (Langfassung nur in der AFZ (Abo/Bibliothek); gekürzte Online-Fassung frei auf waldwissen.net). Wofür: H/D-Klassengrenzen und Schadanteile beim Schneebruch aus der Langfassung.
  Nachweis: teilweise bestätigt – waldwissen.net https://www.waldwissen.net/de/waldwirtschaft/schadensmanagement/wind-schnee-und-eis/schneeschaeden-auf-versuchsflaechen (Steckbrief kohnle-2014-hd-wert-schnee).
  Anmerkung: Steckbrief kohnle-2014-hd-wert-schnee beruht nur auf der gekürzten Online-Fassung; gebraucht wird die AFZ-Langfassung. Jahrgang (Band) der AFZ nicht bestätigt; url_frei ist die Kurzfassung.
  Suche: `"H/D-Wert und Schäden durch Schnee" Kohnle AFZ-DerWald 2014` · Kennung: `kohnle-2014-hd-wert-schnee`
- **Kramer, Kathrin; Brang, Peter; Bachofen, Hansheinrich; Bugmann, Harald; Wohlgemuth, Thomas (2014):** Site factors are more important than salvage logging for tree regeneration after wind disturbance in Central European forests. *Forest Ecology and Management* 331: 116-128.
  DOI [10.1016/j.foreco.2014.08.002](<https://doi.org/10.1016/j.foreco.2014.08.002>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2014.08.002>
  Hindernis: Bezahlschranke (nur über Verlag/Bibliothekslizenz). Wofür: Verjüngung nach Störung mit und ohne Räumung.
  Nachweis: teilweise bestätigt – Crossref https://api.crossref.org/works/10.1016/j.foreco.2014.08.002.
  Anmerkung: Bisherige Angabe unsicher („Verjüngung nach Borkenkäferbefall“). Einzige passende Kramer-2014-Arbeit in Crossref; sie behandelt Verjüngung nach Sturm, nicht nach Borkenkäferbefall. Zuordnung prüfen.
  Suche: `"Site factors are more important than salvage logging for tree regeneration after wind disturbance in Central European forests" Kramer 2014` · Kennung: `kramer-2014-verjuengung-wind`
- **Loarie, Scott R.; Duffy, Philip B.; Hamilton, Healy; Asner, Gregory P.; Field, Christopher B.; Ackerly, David D. (2009):** The velocity of climate change. *Nature* 462(7276): 1052–1055.
  DOI [10.1038/nature08649](<https://doi.org/10.1038/nature08649>) · ISSN 0028-0836 · PMID 20033047 · Fundort <https://doi.org/10.1038/nature08649>
  Hindernis: Bezahlschranke (Nature, kostenpflichtig). Wofür: Geschwindigkeit der Verschiebung der Klimazonen (km je Jahrzehnt) im Vergleich zur Wanderungsgeschwindigkeit von Baumarten.
  Nachweis: verifiziert – https://api.crossref.org/works/10.1038/nature08649.
  Suche: `"The velocity of climate change" Loarie 2009 Nature` · Kennung: `loarie-2009-velocity-climate-change`
- **Lobinger (1998):** Veröffentlichung zu Eichenausfällen nach Kombinationsfraß von Schwammspinner und Eichenwickler 1993 in Franken (Titel nicht ermittelt).
  Hindernis: Zugang ungeklärt (Titel, Zeitschrift und Zugang nicht ermittelt; vermutlich LWF-Bericht oder Forstzeitschrift). Wofür: Ausfallraten der Eiche auf sechs Beobachtungsflächen nach Kombinationsfraß (22–77 %) im Original prüfen; Grundlage für ein Kombinationsfraß-Ereignis im Spiel (FC-V02).
  Nachweis: unbestätigt.
  Anmerkung: Nur als Zitat „nach Lobinger 1998“ in lemme-2026-eichenkronen-2027 belegt; Vorname nicht ermittelt.
  Suche: `Lobinger 1998 Schwammspinner Eichenwickler Absterben Eiche Franken LWF` · Kennung: `lobinger-1998-schwammspinner-eichenausfall`
- **Mezei, Pavel; Grodzki, Wojciech; Blaženec, Miroslav; Jakuš, Rastislav (2014):** Factors influencing the wind–bark beetles’ disturbance system in the course of an Ips typographus outbreak in the Tatra Mountains. *Forest Ecology and Management* 312: 67-77.
  DOI [10.1016/j.foreco.2013.10.020](<https://doi.org/10.1016/j.foreco.2013.10.020>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2013.10.020>
  Hindernis: Bezahlschranke (nur über Verlag/Bibliothekslizenz). Wofür: Gelände- und Bestandesfaktoren (u. a. Hangposition, Einstrahlung) im Sturm-Käfer-System.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2013.10.020.
  Suche: `"Factors influencing the wind–bark beetles’ disturbance system in the course of an Ips typographus outbreak in the Tatra Mountains" Mezei 2014` · Kennung: `mezei-2014-wind-buchdrucker-tatra`
- **Montano, Valeria; Bertheau, Coralie; Doležal, Petr; Krumböck, Susanne; Okrouhlík, Jan; Stauffer, Christian; Moodley, Yoshan (2016):** How differential management strategies affect Ips typographus L. dispersal. *Forest Ecology and Management* 360: 195–204.
  DOI [10.1016/j.foreco.2015.10.037](<https://doi.org/10.1016/j.foreco.2015.10.037>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2015.10.037>
  Hindernis: Bezahlschranke (Elsevier, nur über Bibliothekslizenz). Wofür: Genetischer Beleg zur Richtung des Genflusses zwischen Wirtschaftswald und Schutzgebiet (Streit „Nationalpark als Käferquelle“).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2015.10.037; OpenAlex https://api.openalex.org/works/doi:10.1016/j.foreco.2015.10.037.
  Anmerkung: In Crossref sind Vor- und Nachnamen vertauscht erfasst; Namen hier nach OpenAlex. Fassung auf HAL (hal-01691131) hinter Bot-Schutz, laut OpenAlex nicht frei.
  Suche: `"How differential management strategies affect Ips typographus L. dispersal" Montano 2016` · Kennung: `montano-2016-ips-typographus-ausbreitung`
- **Obladen, Nora; Dechering, Pia; Skiadaresis, Georgios; Tegel, Willy; Keßler, Joachim; Höllerl, Sebastian; Kaps, Sven; Hertel, Martin; Dulamsuren, Choimaa; Seifert, Thomas; Hirsch, Mareike; Seim, Andrea (2021):** Tree mortality of European beech and Norway spruce induced by 2018-2019 hot droughts in central Germany. *Agricultural and Forest Meteorology* 307: 108482.
  DOI [10.1016/j.agrformet.2021.108482](<https://doi.org/10.1016/j.agrformet.2021.108482>) · ISSN 0168-1923 · Fundort <https://doi.org/10.1016/j.agrformet.2021.108482>
  Hindernis: Bezahlschranke (nur über Verlag/Bibliothekslizenz). Wofür: Absterberaten von Buche und Fichte nach den Dürrejahren 2018-2019 in Mitteldeutschland.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.agrformet.2021.108482.
  Anmerkung: Bisherige Angabe unsicher; durch Crossref eindeutig zugeordnet (Buche und Fichte, 2018-2019).
  Suche: `"Tree mortality of European beech and Norway spruce induced by 2018-2019 hot droughts in central Germany" Obladen 2021` · Kennung: `obladen-2021-mortalitaet-duerre`
- **Overbeck, Marc; Schmidt, Matthias (2012):** Modelling infestation risk of Norway spruce by Ips typographus (L.) in the Lower Saxon Harz Mountains (Germany). *Forest Ecology and Management* 266: 115-125.
  DOI [10.1016/j.foreco.2011.11.011](<https://doi.org/10.1016/j.foreco.2011.11.011>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2011.11.011>
  Hindernis: Bezahlschranke (nur über Verlag/Bibliothekslizenz). Wofür: Befallsrisiko des Buchdruckers in Abhängigkeit von Gelände und Bestand (Harz).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2011.11.011.
  Suche: `"Modelling infestation risk of Norway spruce by Ips typographus (L.) in the Lower Saxon Harz Mountains (Germany)" Overbeck 2012` · Kennung: `overbeck-2012-befallsrisiko-harz`
- **Potterf, Maria; Nikolov, Christo; Kočická, Eva; Ferenčík, Jozef; Mezei, Pavel; Jakuš, Rastislav (2019):** Landscape-level spread of beetle infestations from windthrown- and beetle-killed trees in the non-intervention zone of the Tatra National Park, Slovakia (Central Europe). *Forest Ecology and Management* 432: 489-500.
  DOI [10.1016/j.foreco.2018.09.050](<https://doi.org/10.1016/j.foreco.2018.09.050>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2018.09.050>
  Hindernis: Bezahlschranke (nur über Verlag/Bibliothekslizenz). Wofür: Ausbreitungsdistanzen und Nestgrößen des Buchdruckerbefalls ohne Bekämpfung (Methoden und Größenklassen im Volltext).
  Nachweis: verifiziert – Steckbrief potterf-2019-befallsausbreitung-tatra (Angaben nach DOI-Landingpage) https://doi.org/10.1016/j.foreco.2018.09.050.
  Anmerkung: Steckbrief potterf-2019-befallsausbreitung-tatra beruht nur auf der Zusammenfassung.
  Suche: `"Landscape-level spread of beetle infestations from windthrown- and beetle-killed trees in the non-intervention zone of the Tatra National Park, Slovakia (Central Europe)" Potterf 2019` · Kennung: `potterf-2019-befallsausbreitung-tatra`
- **Schmidt, Matthias; Hanewinkel, Marc; Kändler, Gerald; Kublin, Edgar; Kohnle, Ulrich (2010):** An inventory-based approach for modeling single-tree storm damage — experiences with the winter storm of 1999 in southwestern Germany. *Canadian Journal of Forest Research* 40(8): 1636-1652.
  DOI [10.1139/x10-099](<https://doi.org/10.1139/x10-099>) · ISSN 0045-5067 · Fundort <https://doi.org/10.1139/x10-099>
  Hindernis: Bezahlschranke (nur über Verlag/Bibliothekslizenz). Wofür: Wertespannen des Geländeindex im Einzelbaum-Sturmschadensmodell.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1139/x10-099.
  Anmerkung: Deutsche Kurzfassung als Steckbrief schmidt-2009-sturmrisiko-lothar-inventur vorhanden.
  Suche: `"An inventory-based approach for modeling single-tree storm damage — experiences with the winter storm of 1999 in southwestern Germany" Schmidt 2010` · Kennung: `schmidt-2010-sturmschaden-lothar`
- **Sjöström, Johan; Plathner, Frida Vermina; Granström, Anders (2019):** Wildfire ignition from forestry machines in boreal Sweden. *International Journal of Wildland Fire* 28(9): 666–677.
  DOI [10.1071/WF18229](<https://doi.org/10.1071/WF18229>) · ISSN 1049-8001 · Fundort <https://connectsci.au/wf/article/28/9/666/21476/Wildfire-ignition-from-forestry-machines-in-boreal>
  Hindernis: Bezahlschranke (Volltext beim Verlag nur gegen Gebühr; Zusammenfassung frei). Wofür: Häufigkeit und Ursachen von Bränden, die Forstmaschinen auslösen, als Ersatzgröße für das Brandrisiko von Holzernte bei Trockenheit (Faktencheck FC-K07); prüfen, ob auch Brände der Maschinen selbst behandelt werden.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1071/WF18229 und Verlagsseite https://connectsci.au/wf/article/28/9/666/21476/Wildfire-ignition-from-forestry-machines-in-boreal.
  Anmerkung: Zusammenfassung gelesen: geschätzt 330–480 Zündungen im Jahr in Schweden, meist Funken beim Bodenbearbeiten auf Steinen.
  Suche: `"Wildfire ignition from forestry machines in boreal Sweden" Sjöström 2019` · Kennung: `sjoestroem-2019-waldbrand-forstmaschinen`
- **Skatter, S.; Kučera, B. (1997):** Spiral grain – An adaptation of trees to withstand stem breakage caused by wind-induced torsion. *Holz als Roh- und Werkstoff* 55(2–4): 207–213.
  DOI [10.1007/BF02990549](<https://doi.org/10.1007/BF02990549>) · ISSN 0018-3768 · Fundort <https://doi.org/10.1007/BF02990549>
  Hindernis: Bezahlschranke (Springer-Archiv, kostenpflichtig). Wofür: Originalbeleg der These, Drehwuchs sei eine Anpassung gegen windbedingte Torsionsbrüche.
  Nachweis: verifiziert – https://api.crossref.org/works/10.1007/bf02990549.
  Anmerkung: Deutscher Paralleltitel: Drehwuchs – Eine Anpassung des Baumes an Wind-induzierte Torsionskräfte zum Vermeiden von Stammbrüchen.
  Suche: `"Spiral grain" "adaptation of trees to withstand stem breakage" Skatter Kucera 1997` · Kennung: `skatter-1997-spiral-grain-torsion`
- **Skatter, Sondre; Kucera, Bohumil (1998):** The cause of the prevalent directions of the spiral grain patterns in conifers. *Trees* 12(5): 265–273.
  DOI [10.1007/s004680050150](<https://doi.org/10.1007/s004680050150>) · ISSN 0931-1890 · Fundort <https://doi.org/10.1007/s004680050150>
  Hindernis: Bezahlschranke (Springer-Archiv, kostenpflichtig). Wofür: Erklärung der vorherrschenden Drehrichtung über Kronenasymmetrie und Westwind.
  Nachweis: verifiziert – https://api.crossref.org/works/10.1007/s004680050150.
  Anmerkung: Endseite 273 laut Sekundärquelle (Gymnosperm Database); Crossref nennt nur die Anfangsseite 265.
  Suche: `"The cause of the prevalent directions of the spiral grain patterns in conifers" Skatter Kucera 1998` · Kennung: `skatter-1998-spiral-grain-conifers`
- **Stadelmann, Golo; Bugmann, Harald; Wermelinger, Beat; Meier, Franz; Bigler, Christof (2013):** A predictive framework to assess spatio-temporal variability of infestations by the European spruce bark beetle. *Ecography* 36(11): 1208-1217.
  DOI [10.1111/j.1600-0587.2013.00177.x](<https://doi.org/10.1111/j.1600-0587.2013.00177.x>) · ISSN 0906-7590 · Fundort <https://doi.org/10.1111/j.1600-0587.2013.00177.x>
  Hindernis: Bezahlschranke (nur über Verlag/Bibliothekslizenz). Wofür: Vorhersage des Buchdruckerbefalls aus Standort-, Gelände- und Klimagrößen.
  Nachweis: teilweise bestätigt – Crossref https://api.crossref.org/works/10.1111/j.1600-0587.2013.00177.x.
  Anmerkung: Von zwei Stadelmann-u.-a.-2013-Artikeln der passendere zum Thema Gelände; der andere (Effects of salvage logging and sanitation felling on bark beetle (Ips typographus L.) infestations, Forest Ecology and Management 305: 273-281, DOI 10.1016/j.foreco.2013.06.003) behandelt die Bekämpfung.
  Suche: `"A predictive framework to assess spatio-temporal variability of infestations by the European spruce bark beetle" Stadelmann 2013` · Kennung: `stadelmann-2013-buchdrucker-vorhersage`
- **Thorn, Simon; Bässler, Claus; Bußler, Heinz; Lindenmayer, David B.; Schmidt, Stefan; Seibold, Sebastian; Wende, Beate; Müller, Jörg (2016):** Bark-scratching of storm-felled trees preserves biodiversity at lower economic costs compared to debarking. *Forest Ecology and Management* 364: 10–16.
  DOI [10.1016/j.foreco.2015.12.044](<https://doi.org/10.1016/j.foreco.2015.12.044>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2015.12.044>
  Hindernis: Bezahlschranke (Elsevier, nur über Bibliothekslizenz). Wofür: Wirkungsgrade von Rindenschlitzen und Entrinden gegen Buchdrucker samt Kosten und Artenschutz.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2015.12.044; OpenAlex https://api.openalex.org/works/doi:10.1016/j.foreco.2015.12.044.
  Anmerkung: Manuskript auf mediaTUM (1549579) laut OpenAlex nicht frei; mediaTUM mit Bot-Schutz.
  Suche: `"Bark-scratching of storm-felled trees preserves biodiversity at lower economic costs compared to debarking" Thorn 2016` · Kennung: `thorn-2016-rindenschlitzen-entrinden`
- **Thüringer Ministerium für Landwirtschaft, Naturschutz und Umwelt (TMLNU) (2008):** Forstbericht 2007. Erfurt. (Forstbericht Freistaat Thüringen).
  Fundort <https://d-nb.info/983140200>
  Hindernis: nur gedruckt (online nicht auffindbar; DNB führt die Reihe ab 2003). Wofür: amtliche Schadholzmenge nach Sturm Kyrill in Thüringen.
  Nachweis: teilweise bestätigt – DNB (Reihe) https://d-nb.info/983140200.
  Anmerkung: Nur die Reihe „Forstbericht Freistaat Thüringen“ (TMLNU, Erfurt 2003-) ist in der DNB nachgewiesen; der Einzelband 2007 und sein Erscheinungsjahr wurden nicht bestätigt.
  Suche: `"Forstbericht" 2007 Freistaat Thüringen Ministerium für Landwirtschaft, Naturschutz und Umwelt Erfurt` · Kennung: `tmlnu-2008-forstbericht-2007`
- **Wald-Allianz (2026):** Waldökosystembericht 2026.
  Hindernis: Zugang ungeklärt (Volltext bisher nicht auffindbar; vorgestellt am 23.11.2026 in der Bundespressekonferenz). Wofür: Herkunft der Aussage „0,6–1 °C kühler je 10 m Baumhöhe“ (Satellitenauswertung zu Vitalität und Bestandesklima).
  Nachweis: teilweise bestätigt – Bericht über die Vorstellung bei ZDFheute (23.11.2026) https://www.zdfheute.de/panorama/wald-hitze-duerre-deutschland-waldoekosystembericht-100.html.
  Anmerkung: Existenz nur über Presseberichterstattung belegt; genauer Titel, Autoren und Fundort des Berichts nicht ermittelt. Die Wald-Allianz versteht sich als Netzwerk für sozialökologische Waldbewirtschaftung.
  Suche: `"Waldökosystembericht" Wald-Allianz 2026` · Kennung: `wald-allianz-2026-waldoekosystembericht`
- **Wermelinger, Beat; Seifert, Marc (1998):** Analysis of the temperature dependent development of the spruce bark beetle Ips typographus (L) (Col., Scolytidae). *Journal of Applied Entomology* 122(1-5): 185-191.
  DOI [10.1111/j.1439-0418.1998.tb01482.x](<https://doi.org/10.1111/j.1439-0418.1998.tb01482.x>) · ISSN 0931-2048 · Fundort <https://doi.org/10.1111/j.1439-0418.1998.tb01482.x>
  Hindernis: Bezahlschranke (nur über Verlag/Bibliothekslizenz). Wofür: Entwicklungsschwellen und Temperatursummen des Buchdruckers im Original.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1439-0418.1998.tb01482.x.
  Anmerkung: Vornamen nach dem Folgeartikel Wermelinger & Seifert 1999 (Ecological Entomology). Eine Schautafel nach diesen Daten liegt als Steckbrief lwg-temperaturabhaengigkeit-buchdrucker vor, ersetzt aber nicht das Original.
  Suche: `"Analysis of the temperature dependent development of the spruce bark beetle Ips typographus (L) (Col., Scolytidae)" Wermelinger 1998` · Kennung: `wermelinger-1998-temperatur-buchdrucker`

## 6. Wild, Jagd, Verbiss und Schäle

- **AGDW – Die Waldeigentümer (Arbeitsgemeinschaft Deutscher Waldbesitzerverbände e. V.) (2020):** Stellungnahme zum Referentenentwurf eines Ersten Gesetzes zur Änderung des Bundesjagdgesetzes (Arbeitstitel).
  Hindernis: Zugang ungeklärt (Dokument nicht gefunden). Wofür: Position der Waldbesitzer zur Novelle des Bundesjagdgesetzes 2020/21.
  Nachweis: unbestätigt.
  Anmerkung: Referentenentwurf des BMEL vom 13.07.2020, Verbändeanhörung bis 20.08.2020. Gefunden wurden Stellungnahmen u. a. von DJV, BDF, NABU, BBV und eine gemeinsame Verbändestellungnahme vom 18.12.2020, jedoch keine der AGDW; im Lobbyregister nur eine AGDW-Stellungnahme vom 03.12.2025 zur Wolfsnovelle.
  Suche: `AGDW Stellungnahme Bundesjagdgesetz Referentenentwurf 13.07.2020` · Kennung: `agdw-2020-stellungnahme-bjagdg`
- **Ahrens, Manfred (2001):** Arbeit zur wildökologischen Lebensraumbewertung (Arbeitstitel).
  Hindernis: Zugang ungeklärt (Werk nicht ermittelt). Wofür: Äsungsangebot je Waldzustand und Bedarf je Schalenwildeinheit (Eberswalder Verfahren).
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel nach bisheriger Angabe „Ahrens (2001)“. Gesucht in DNB (per=Ahrens mit Schalenwild/Lebensraum) und Websuche: keine Arbeit von 2001 zur Lebensraumbewertung gefunden; zitiert wird „Ahrens 2001“ nur zu Feldhasendichten. Möglicherweise gemeint: Ahrens, Dobias, Hofmann, Paustian (1998), Beiträge für Forstwirtschaft und Landschaftsökologie 32(4): 183–187 (Steckbrief ahrens-1998-lebensraumbewertung beruht nur auf der Zusammenfassung).
  Suche: `Ahrens 2001 wildökologische Lebensraumbewertung Schalenwild Eberswalde` · Kennung: `ahrens-2001-lebensraumbewertung`
- **Ammer, Christian (1996):** Impact of ungulates on structure and dynamics of natural regeneration of mixed mountain forests in the Bavarian Alps. *Forest Ecology and Management* 88(1–2): 43–53.
  DOI [10.1016/S0378-1127(96)03808-X](<https://doi.org/10.1016/S0378-1127(96)03808-X>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/S0378-1127(96)03808-X>
  Hindernis: Bezahlschranke (nur über Verlagslizenz). Wofür: Verbiss und Verjüngung im Bergmischwald.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/S0378-1127(96)03808-X.
  Suche: `"Impact of ungulates on structure and dynamics of natural regeneration of mixed mountain forests in the Bavarian Alps" Ammer 1996` · Kennung: `ammer-1996-bergmischwald-verjuengung`
- **Arnold, W.; Ruf, T.; Reimoser, S.; Tataruch, F.; Onderscheka, K.; Schober, F. (2004):** Nocturnal hypometabolism as an overwintering strategy of red deer (Cervus elaphus). *American Journal of Physiology – Regulatory, Integrative and Comparative Physiology 286(1)*: R174–R181.
  DOI [10.1152/ajpregu.00593.2002](<https://doi.org/10.1152/ajpregu.00593.2002>)
  Hindernis: Bezahlschranke (Verlagsseite antwortete mit 403; kein freier Volltext gefunden). Wofür: Winterruhe des Rotwilds belegen oder widerlegen (FC-U11); Störwirkung von Jagd und Holzernte im Spätwinter.
  Nachweis: verifiziert – Crossref-Datensatz zur DOI, abgerufen 2026-12-21.
  Anmerkung: Faktencheck Runde 3, Block U.
  Suche: `DOI 10.1152/ajpregu.00593.2002; Forschungsinstitut für Wildtierkunde und Ökologie Wien` · Kennung: `arnold-2004-rothirsch-hypometabolismus`
- **Bayerische Landesanstalt für Wald und Forstwirtschaft (LWF) (o. J.):** Prüfberichte zu Verbissschutzmitteln.
  Hindernis: Zugang ungeklärt (kein bestimmter Bericht ermittelt). Wofür: Wirksamkeit und Kosten chemischer Verbissschutzmittel.
  Nachweis: unbestätigt.
  Anmerkung: Websuche ergab keinen Prüfbericht der LWF; als verwandte Quelle fand sich ein Katalog marktüblicher Wildschadensverhütungsmittel des Landeskompetenzzentrums Forst Eberswalde (https://forst.brandenburg.de/sixcms/media.php/9/fb_wilds.pdf).
  Suche: `LWF Bayern Versuch Verbissschutzmittel Wirksamkeit Wildverbiss` · Kennung: `lwf-laufend-pruefung-verbissschutzmittel`
- **Bundesforschungszentrum für Wald (BFW), Wien (o. J.):** Prüfberichte zu Verbissschutzmitteln.
  Hindernis: Zugang ungeklärt (kein bestimmter Bericht ermittelt). Wofür: Wirksamkeit chemischer Verbissschutzmittel.
  Nachweis: unbestätigt.
  Anmerkung: Websuche ohne Treffer auf einen bestimmten Bericht.
  Suche: `BFW Prüfung Wildschadenverhütungsmittel Verbissschutzmittel Prüfbericht` · Kennung: `bfw-laufend-pruefung-verbissschutzmittel`
- **Clasen, Christian; Heurich, Marco; Glaesener, Laurent; Kennel, Eckhard; Knoke, Thomas (2015):** What factors affect the survival of tree saplings under browsing, and how can a loss of admixed tree species be forecast? *Ecological Modelling* 305: 1–9.
  DOI [10.1016/j.ecolmodel.2015.03.002](<https://doi.org/10.1016/j.ecolmodel.2015.03.002>) · ISSN 0304-3800 · Fundort <https://doi.org/10.1016/j.ecolmodel.2015.03.002>
  Hindernis: Bezahlschranke (nur über Verlagslizenz). Wofür: Überleben verbissener Bäumchen und Prognose des Mischbaumartenverlusts als Grundlage der ökonomischen Bewertung.
  Nachweis: teilweise bestätigt – Crossref https://api.crossref.org/works/10.1016/j.ecolmodel.2015.03.002.
  Anmerkung: Einzige Arbeit Clasen u. a. 2015; die eigentliche finanzielle Bewertung steht in Clasen, Griess, Knoke 2011, Forest Policy and Economics 13(6), 503–511, doi 10.1016/j.forpol.2011.05.005 (ggf. mitbeschaffen). Bisher nur Kurzfassung bekannt.
  Suche: `"What factors affect the survival of tree saplings under browsing" Clasen 2015 Ecological Modelling` · Kennung: `clasen-2015-ueberleben-verbiss-mischbaumarten`
- **den Ouden, J.; Jansen, P. A.; Smit, R. (2005):** Jays, mice and oaks: predation and dispersal of Quercus robur and Q. petraea in North-western Europe. In: *Seed fate: predation, dispersal and seedling establishment*. CABI Publishing, S. 223–239.
  DOI [10.1079/9780851998060.0223](<https://doi.org/10.1079/9780851998060.0223>) · ISBN 978-0-85199-806-0 · Fundort <https://doi.org/10.1079/9780851998060.0223>
  Hindernis: Bezahlschranke (CABI-Buchkapitel). Wofür: Hähersaat und Eichelprädation durch Mäuse in Nordwesteuropa.
  Nachweis: teilweise bestätigt – Crossref https://api.crossref.org/works/10.1079/9780851998060.0223.
  Anmerkung: Bisher „den Ouden u. a. (2003/2005)“ – zusammengeführt; eine eigene Arbeit von 2003 wurde nicht gefunden (OpenAlex datiert das Kapitel auf 2004). Herausgeber des Sammelbands in Crossref nicht angegeben (nicht geprüft).
  Suche: `"Jays, mice and oaks: predation and dispersal of Quercus robur and Q. petraea" den Ouden Jansen Smit` · Kennung: `den-ouden-2005-jays-mice-oaks`
- **Familienbetriebe Land und Forst e. V. (2020):** Stellungnahme zum Referentenentwurf eines Ersten Gesetzes zur Änderung des Bundesjagdgesetzes (Arbeitstitel).
  Hindernis: Zugang ungeklärt (Dokument nicht gefunden). Wofür: Position privater Forstbetriebe zur Novelle des Bundesjagdgesetzes 2020/21.
  Nachweis: unbestätigt.
  Anmerkung: Nur belegt: Familienbetriebe Land und Forst Bayern wirkten an der Bewertung des Bayerischen Bauernverbands vom 20.08.2020 mit (https://www.bayerischerbauernverband.de/sites/default/files/2020-08/2020-08-20-bbv_stellungnahme_novelle_bjagdg.pdf).
  Suche: `Familienbetriebe Land und Forst Stellungnahme Bundesjagdgesetz 2020` · Kennung: `fblf-2020-stellungnahme-bjagdg`
- **Gaillard, J.-M.; Festa-Bianchet, M.; Yoccoz, N. G.; Loison, A.; Toïgo, C. (2000):** Temporal Variation in Fitness Components and Population Dynamics of Large Herbivores. *Annual Review of Ecology and Systematics* 31(1): 367–393.
  DOI [10.1146/annurev.ecolsys.31.1.367](<https://doi.org/10.1146/annurev.ecolsys.31.1.367>) · ISSN 0066-4162 · Fundort <https://doi.org/10.1146/annurev.ecolsys.31.1.367>
  Hindernis: Bezahlschranke (Annual Reviews, nur über Bibliothekslizenz). Wofür: Grundlage zu additiver und kompensatorischer Sterblichkeit für die Abschussmechanik.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1146/annurev.ecolsys.31.1.367; OpenAlex https://api.openalex.org/works/doi:10.1146/annurev.ecolsys.31.1.367.
  Anmerkung: Eintrag auf HAL (hal-00427050) laut OpenAlex nicht frei; HAL mit Bot-Schutz.
  Suche: `"Temporal Variation in Fitness Components and Population Dynamics of Large Herbivores" Gaillard 2000` · Kennung: `gaillard-2000-fitness-populationsdynamik-grossherbivoren`
- **Georg-August-Universität Göttingen, Abteilung Wildtierwissenschaften (o. J.):** Göttinger Schalenwildmonitoring – Ergebnisberichte (Arbeitstitel).
  Hindernis: nicht veröffentlicht. Wofür: Schalenwilddichten aus systematischem Monitoring als Vergleich.
  Nachweis: unbestätigt.
  Anmerkung: Nicht eindeutig, welches Göttinger Monitoring gemeint ist; möglicherweise identisch mit dem Schalenwildmonitoring im Thüringer Wald oder dem WiWaldI-Monitoring.
  Suche: `Schalenwildmonitoring Universität Göttingen Wildtierwissenschaften Fotofallen Bericht` · Kennung: `uni-goettingen-laufend-schalenwildmonitoring`
- **Georg-August-Universität Göttingen, Abteilung Wildtierwissenschaften (o. J.):** Schalenwildmonitoring im Thüringer Wald – Ergebnisberichte.
  Hindernis: nicht veröffentlicht (nur Projektseite ohne Ergebnisse). Wofür: Dichte und Aktivität von Reh- und Rotwild vor, während und nach der Luchsansiedlung im Thüringer Wald.
  Nachweis: teilweise bestätigt – Projektseite https://www.uni-goettingen.de/de/678194.html.
  Anmerkung: jahr null: laufendes Monitoring. Projektseite selbst als Steckbrief uni-goettingen-2026-schalenwildmonitoring-thueringer-wald vorhanden; die Ergebnisberichte fehlen.
  Suche: `Schalenwildmonitoring im Thüringer Wald Universität Göttingen Fotofallen Ergebnisse` · Kennung: `uni-goettingen-laufend-schalenwildmonitoring-thueringer-wald`
- **Gill, R. M. A. (1992):** A Review of Damage by Mammals in North Temperate Forests: 3. Impact on Trees and Forests. *Forestry* 65(4): 363–388.
  DOI [10.1093/forestry/65.4.363-a](<https://doi.org/10.1093/forestry/65.4.363-a>) · ISSN 0015-752X · Fundort <https://doi.org/10.1093/forestry/65.4.363-a>
  Hindernis: Bezahlschranke (nur über Verlagslizenz). Wofür: Übersicht über die Folgen von Wildschäden für Bäume und Bestände.
  Nachweis: teilweise bestätigt – Crossref https://api.crossref.org/works/10.1093/forestry/65.4.363-a.
  Anmerkung: Bibliografisch durch Crossref bestätigt; ob dieser Teil der bisherigen Angabe gemeint war, ist unsicher (ergänzend zu Teil 1). Teil 2 (Kleinsäuger) weggelassen.
  Suche: `"A Review of Damage by Mammals in North Temperate Forests: 3. Impact on Trees and Forests" Gill 1992` · Kennung: `gill-1992-wildschaeden-review-baeume`
- **Gill, R. M. A. (1992):** A Review of Damage by Mammals in North Temperate Forests: 1. Deer. *Forestry* 65(2): 145–169.
  DOI [10.1093/forestry/65.2.145](<https://doi.org/10.1093/forestry/65.2.145>) · ISSN 0015-752X · Fundort <https://doi.org/10.1093/forestry/65.2.145>
  Hindernis: Bezahlschranke (nur über Verlagslizenz). Wofür: Übersicht über Wildschäden durch Hirschartige (Verbiss, Schäle, Fegen).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1093/forestry/65.2.145.
  Anmerkung: Die Übersicht erschien 1992 in drei Teilen in Forestry 65; Teil 1 (Hirschartige) ist der gemeinte Hauptteil, Teil 3 (Wirkung auf Bäume) als eigenes Objekt.
  Suche: `"A Review of Damage by Mammals in North Temperate Forests: 1. Deer" Gill 1992 Forestry` · Kennung: `gill-1992-wildschaeden-review-deer`
- **Gill, R. M. A.; Morgan, G. (2010):** The effects of varying deer density on natural regeneration in woodlands in lowland Britain. *Forestry* 83(1): 53–63.
  DOI [10.1093/forestry/cpp031](<https://doi.org/10.1093/forestry/cpp031>) · ISSN 0015-752X · Fundort <https://doi.org/10.1093/forestry/cpp031>
  Hindernis: Bezahlschranke (nur über Verlagslizenz). Wofür: Wirkung unterschiedlicher Rehwild-/Hirschdichten auf die Naturverjüngung.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1093/forestry/cpp031.
  Suche: `"The effects of varying deer density on natural regeneration in woodlands in lowland Britain" Gill Morgan 2010` · Kennung: `gill-morgan-2010-wilddichte-naturverjuengung`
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
- **Gómez, José María (2003):** Spatial patterns in long-distance dispersal of Quercus ilex acorns by jays in a heterogeneous landscape. *Ecography* 26(5): 573–584.
  DOI [10.1034/j.1600-0587.2003.03586.x](<https://doi.org/10.1034/j.1600-0587.2003.03586.x>) · Fundort <https://doi.org/10.1034/j.1600-0587.2003.03586.x>
  Hindernis: Bezahlschranke (Wiley). Wofür: Hähersaat: Fernausbreitung von Eicheln und Zielorte.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1034/j.1600-0587.2003.03586.x.
  Suche: `"Spatial patterns in long-distance dispersal of Quercus ilex acorns by jays" Gómez 2003` · Kennung: `gomez-2003-eichelausbreitung-haeher`
- **Hammer, A. (2012):** Entscheidungshilfen zu: Zaun oder Einzelschutz mit Wuchshüllen? *AFZ-DerWald*, Heft 23: 19–21.
  Hindernis: Bezahlschranke (Zeitschriftenarchiv nur für Abonnenten). Wofür: Kostenformel für den Vergleich Zaun gegen Einzelschutz.
  Nachweis: teilweise bestätigt – Zitat in Helfenstein, Wuchshüllenrechner (Tagung Hochschule Rottenburg 2018) https://www.hs-rottenburg.net/fileadmin/user_upload/Aktuelles/Meldungen/2018/Wuchshuellen-Tagung/10-Helfenstein_wuchshuellenrechner_druck.pdf.
  Anmerkung: Nur über Zitate belegt; ein LWF-Projektbericht zitiert „Hammer 2013“. Vorname nicht ermittelt.
  Suche: `Hammer 2012 "Zaun oder Einzelschutz mit Wuchshüllen" AFZ-DerWald 23` · Kennung: `hammer-2012-zaun-oder-einzelschutz`
- **Hauser; Wittmann (2003):** Totholzverhau und Rotwild (Arbeitstitel).
  Hindernis: nicht veröffentlicht (Diplomarbeit, in Katalogen und im Netz nicht gefunden). Wofür: Wirkung von Totholzverhau auf Rotwild und Verbiss (Praxisaussage im Dauerwald-Umfeld).
  Nachweis: unbestätigt.
  Anmerkung: Nur aus einer Praxisquelle bekannt; Titel, Vornamen und Hochschule nicht ermittelt.
  Suche: `Hauser Wittmann 2003 Diplomarbeit Totholz Verhau Rotwild` · Kennung: `hauser-2003-totholzverhau-rotwild`
- **Hofmann, Gerhard; Pommer, Ulf; Jenssen, Martin (2008):** Wildökologische Lebensraumbewertung für die Bewirtschaftung des wiederkäuenden Schalenwildes im nordostdeutschen Tiefland. Ministerium für Ländliche Entwicklung, Umwelt und Verbraucherschutz des Landes Brandenburg (MLUV); Landesforstanstalt Eberswalde; Waldkunde-Institut Eberswalde. 1. Auflage. Potsdam: MLUV Brandenburg. (Eberswalder Forstliche Schriftenreihe, Bd. 39).
  DNB <https://d-nb.info/993361048>
  Hindernis: nur gedruckt (Druckschrift des Landes; PDF im Netz nicht gefunden, Bestellung beim Landesbetrieb Forst Brandenburg). Wofür: Äsungsangebot je Waldzustand und Bedarf je Schalenwildeinheit.
  Nachweis: verifiziert – DNB https://d-nb.info/993361048.
  Anmerkung: 207 S.; unter Mitarbeit von Manfred Ahrens und Kornelia Dobiáš.
  Suche: `"Wildökologische Lebensraumbewertung für die Bewirtschaftung des wiederkäuenden Schalenwildes" Hofmann Pommer Jenssen 2008` · Kennung: `hofmann-2008-wildoekologische-lebensraumbewertung`
- **Hothorn, Torsten; Müller, Jörg (2010):** Large-scale reduction of ungulate browsing by managed sport hunting. *Forest Ecology and Management* 260(9): 1416–1423.
  DOI [10.1016/j.foreco.2010.07.019](<https://doi.org/10.1016/j.foreco.2010.07.019>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2010.07.019>
  Hindernis: Bezahlschranke (nur über Verlagslizenz). Wofür: statistisches Verbissmodell aus Verbissgutachten und Wirkung der Bejagung.
  Nachweis: teilweise bestätigt – Crossref https://api.crossref.org/works/10.1016/j.foreco.2010.07.019.
  Anmerkung: Bisherige Angabe unsicher; einzige passende Arbeit Hothorn & Müller 2010 (in Clasen u. a. 2015 zitiert). Bibliografie durch Crossref bestätigt.
  Suche: `"Large-scale reduction of ungulate browsing by managed sport hunting" Hothorn Müller 2010` · Kennung: `hothorn-mueller-2010-jagd-verbissminderung`
- **Jarnemo, Anders; Wikenros, Camilla (2014):** Movement pattern of red deer during drive hunts in Sweden. *European Journal of Wildlife Research* 60(1): 77–84.
  DOI [10.1007/s10344-013-0753-4](<https://doi.org/10.1007/s10344-013-0753-4>) · Fundort <https://doi.org/10.1007/s10344-013-0753-4>
  Hindernis: Bezahlschranke (Springer). Wofür: Bewegungsmuster von Rotwild bei Drückjagden.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10344-013-0753-4.
  Anmerkung: Online 2013, Heft 2014.
  Suche: `"Movement pattern of red deer during drive hunts in Sweden" Jarnemo Wikenros` · Kennung: `jarnemo-2014-rotwild-drueckjagd`
- **Julius Kühn-Institut (JKI) (o. J.):** Prüfberichte zur Wirksamkeit von Wildschadensverhütungsmitteln (Verbissschutzmittel).
  Hindernis: Zugang ungeklärt (kein bestimmter Bericht ermittelt; Zulassung über BVL, Pflanzenschutzmittelverzeichnis Teil 4 (Forst)). Wofür: Wirksamkeit zugelassener Verbissschutzmittel.
  Nachweis: unbestätigt.
  Anmerkung: Websuche ohne Treffer auf einen bestimmten Bericht.
  Suche: `JKI Wirksamkeitsprüfung Wildschadensverhütungsmittel Verbiss Forst` · Kennung: `jki-laufend-pruefung-verbissschutzmittel`
- **Kennel, Eckhard (2003):** Die Überlebensprognose: Statistische Wertung von Verbissbefunden. *AFZ-DerWald* 58: 1302 ff.
  Hindernis: nur gedruckt (Fachzeitschrift, nur gedruckt bzw. über Bibliothek). Wofür: Überlebensprognose verbissener Verjüngung aus Verbissbefunden.
  Nachweis: teilweise bestätigt – Literaturverzeichnis von Clasen u. a. 2015 in Crossref https://api.crossref.org/works/10.1016/j.ecolmodel.2015.03.002 (Allg. Forst Z. 58, S. 1302).
  Anmerkung: Vorname aus DNB-Personendaten (Eckhard Kennel, LMU/TU München) erschlossen; Heft und Endseite nicht ermittelt. Eine Fassung aus dem Jahr 2000 wurde gesucht (DNB, Crossref, Websuche), aber nicht gefunden.
  Suche: `"Die Überlebensprognose" Kennel AFZ-DerWald 2003 Verbissbefunden` · Kennung: `kennel-2003-ueberlebensprognose`
- **Keuling, Oliver; Stier, Norman; Roth, Mechthild (2008):** How does hunting influence activity and spatial usage in wild boar Sus scrofa L.? *European Journal of Wildlife Research* 54(4): 729–737.
  DOI [10.1007/s10344-008-0204-9](<https://doi.org/10.1007/s10344-008-0204-9>) · Fundort <https://doi.org/10.1007/s10344-008-0204-9>
  Hindernis: Bezahlschranke (Springer). Wofür: Aktivität und Raumnutzung von Wildschweinen unter Jagddruck.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10344-008-0204-9.
  Suche: `"How does hunting influence activity and spatial usage in wild boar" Keuling 2008` · Kennung: `keuling-2008-jagd-aktivitaet-wildschwein`
- **Kollmann, Johannes; Schill, Hans-Peter (1996):** Spatial patterns of dispersal, seed predation and germination during colonization of abandoned grassland by Quercus petraea and Corylus avellana. *Vegetatio* 125(2): 193–205.
  DOI [10.1007/bf00044651](<https://doi.org/10.1007/bf00044651>) · Fundort <https://doi.org/10.1007/bf00044651>
  Hindernis: Bezahlschranke (Springer). Wofür: Hähersaat: Ausbreitungsentfernungen, Samenprädation und Keimung von Eiche und Hasel.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/bf00044651.
  Suche: `"Spatial patterns of dispersal, seed predation and germination" Kollmann Schill 1996 Vegetatio` · Kennung: `kollmann-1996-eiche-hasel-ausbreitung`
- **Kroth, Werner (1984):** Arbeit zur Bewertung von Schälschäden (Arbeitstitel).
  Hindernis: Zugang ungeklärt (Werk nicht eindeutig ermittelt). Wofür: Wertverlust geschälter Bestände (Bewertungsverfahren).
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel nach bisheriger Angabe „Kroth u. a. (1984)“. Gesucht in DNB (per=Kroth, jhr=1984), Crossref (Forstwissenschaftliches Centralblatt) und Websuche: kein Treffer zu Schäle. Sekundär belegt ist nur eine „Bewertungsmethode von Kroth, Sinner und Bartelheimer“ (Diplomarbeit Ungerböck 2010, BOKU Wien), ohne Jahr und Fundstelle. 1984 erschienen nachweislich Kroth/Bartelheimer „Die Walderkrankung als Problem der Waldbewertung“ (Forstwiss. Cbl. 103, 177–186, doi 10.1007/BF02744228) und Kroth/Fischer/Bartelheimer „Belastungen der Forstwirtschaft aus der Schutz- und Erholungsfunktion“ – beide nicht zur Schäle.
  Suche: `Kroth Sinner Bartelheimer 1984 Bewertung Schälschäden Rotwild` · Kennung: `kroth-1984-schaelschaeden-bewertung`
- **Kuijper, Dries P. J.; Cromsigt, Joris P. G. M.; Jędrzejewska, Bogumiła; Miścicki, Stanisław; Churski, Marcin; Jędrzejewski, Włodzimierz; Kweczlich, Iwona (2010):** Bottom-up versus top-down control of tree regeneration in the Białowieża Primeval Forest, Poland. *Journal of Ecology* 98(4): 888–899.
  DOI [10.1111/j.1365-2745.2010.01656.x](<https://doi.org/10.1111/j.1365-2745.2010.01656.x>) · ISSN 0022-0477 · Fundort <https://doi.org/10.1111/j.1365-2745.2010.01656.x>
  Hindernis: Bezahlschranke (nur über Verlagslizenz). Wofür: Zaunversuch Białowieża: Licht gegen Verbiss als Steuergröße der Verjüngung.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1365-2745.2010.01656.x.
  Suche: `"Bottom-up versus top-down control of tree regeneration in the Białowieża Primeval Forest" Kuijper 2010` · Kennung: `kuijper-2010-bialowieza-verjuengung`
- **Kupferschmid, Andrea D.; Bugmann, Harald (2005):** Effect of microsites, logs and ungulate browsing on Picea abies regeneration in a mountain forest. *Forest Ecology and Management* 205(1-3): 251–265.
  DOI [10.1016/j.foreco.2004.10.008](<https://doi.org/10.1016/j.foreco.2004.10.008>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2004.10.008>
  Hindernis: Bezahlschranke (Elsevier, nur über Bibliothekslizenz). Wofür: Gegenbeleg zur Annahme, liegendes Totholz schütze Verjüngung vor Verbiss.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2004.10.008; OpenAlex https://api.openalex.org/works/doi:10.1016/j.foreco.2004.10.008.
  Anmerkung: Erratum: Forest Ecology and Management 210 (2005), 477, doi:10.1016/j.foreco.2005.03.004.
  Suche: `"Effect of microsites, logs and ungulate browsing on Picea abies regeneration in a mountain forest" Kupferschmid Bugmann 2005` · Kennung: `kupferschmid-2005-mikrostandorte-totholz-verbiss-fichte`
- **Kupferschmid, Andrea D.; Bugmann, Harald (2013):** Timing, light availability and vigour determine the response of Abies alba saplings to leader shoot browsing. *European Journal of Forest Research* 132(1): 47–60.
  DOI [10.1007/s10342-012-0653-2](<https://doi.org/10.1007/s10342-012-0653-2>) · ISSN 1612-4669 · Fundort <https://doi.org/10.1007/s10342-012-0653-2>
  Hindernis: Bezahlschranke (nur über Verlagslizenz; eine freie Fassung (z. B. RERO DOC) ist möglich, wurde aber nicht festgestellt). Wofür: Reaktion junger Tannen auf Leittriebverbiss je Zeitpunkt, Licht und Vitalität.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10342-012-0653-2.
  Suche: `"Timing, light availability and vigour determine the response of Abies alba saplings to leader shoot browsing" Kupferschmid Bugmann 2013` · Kennung: `kupferschmid-2013-tanne-leittriebverbiss`
- **Kupferschmid, Andrea D.; Bütikofer, Lukas; Hothorn, Torsten; Schwyzer, Andreas; Brang, Peter (2019):** Quantifying the relative influence of terminal shoot browsing by ungulates on tree regeneration. *Forest Ecology and Management* 446: 331–344.
  DOI [10.1016/j.foreco.2019.05.009](<https://doi.org/10.1016/j.foreco.2019.05.009>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2019.05.009>
  Hindernis: Bezahlschranke (nur über Verlagslizenz). Wofür: relativer Einfluss des Gipfeltriebverbisses auf die Verjüngung neben anderen Faktoren.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2019.05.009.
  Suche: `"Quantifying the relative influence of terminal shoot browsing by ungulates on tree regeneration" Kupferschmid 2019` · Kennung: `kupferschmid-2019-gipfeltriebverbiss-einfluss`
- **Kupferschmid, Andrea Doris (2017):** The Compensation Capacity of Central European Tree Species in Response to Leader Shoot Browsing. In: Menendez, Abbey; Sands, Nieves (Hrsg.): *Ungulates: Evolution, Diversity and Ecology*. New York, Nova Science Publishers.
  ISBN 978-1-5361-2607-5
  Hindernis: Bezahlschranke (Sammelband im Buchhandel, kein freier Volltext bekannt). Wofür: Kompensationsvermögen je Baumart nach Leittriebverbiss.
  Nachweis: teilweise bestätigt – Buchhandelsangaben Lehmanns https://lehmanns.de/shop/naturwissenschaften/39831317-9781536126075-ungulates (Inhaltsverzeichnis); Amazon-Angaben zu ISBN 1536126071.
  Anmerkung: Kapitel 1 des Bandes; Seitenzahlen nicht ermittelt; Herausgeberangabe nur aus einer Buchhandelsquelle; nicht in DNB/Crossref.
  Suche: `"The Compensation Capacity of Central European Tree Species in Response to Leader Shoot Browsing" Kupferschmid Nova 2017` · Kennung: `kupferschmid-2017-kompensation-leittriebverbiss`
- **Kuratorium für Waldarbeit und Forsttechnik e. V. (KWF) (o. J.):** Kostenerhebungen zu Wildschutzzaun und Einzelschutz.
  Hindernis: nicht veröffentlicht (keine veröffentlichte Erhebung gefunden; ggf. Anfrage beim KWF). Wofür: Kostensätze für Zaunbau, Zaunkontrolle und Einzelschutz.
  Nachweis: unbestätigt.
  Anmerkung: Keine bestimmte Veröffentlichung ermittelt; Websuche ergab nur ältere Beiträge (Forsttechnische Informationen 1955) und Kostenvergleiche auf waldwissen.net.
  Suche: `KWF Kostenerhebung Wildschutzzaun Einzelschutz Kosten je laufender Meter (kwf-online.de)` · Kennung: `kwf-laufend-kosten-zaun-einzelschutz`
- **Kurzenhäuser, Luisa; Beimgraben, Thorsten (2024):** Beitrag zur Eigenbewirtschaftung der Jagd (Titel nicht ermittelt). *Ökojagd*, Heft 2/2024: 5–9.
  Hindernis: nur gedruckt (Verbandszeitschrift, nicht frei online gefunden). Wofür: veröffentlichte Ergebnisse der HFR-Erhebung zu Regiejagden (FC-L01, FC-L02).
  Nachweis: teilweise bestätigt – Literaturverzeichnis von hfr-2026-handbuch-regiejagd.
  Suche: `Kurzenhäuser Beimgraben Ökojagd 2024 Heft 2 Eigenbewirtschaftung` · Kennung: `kurzenhaeuser-beimgraben-2024-oekojagd-regiejagd`
- **Landesforstverwaltungen der Länder (o. J.):** Zaunkontrollberichte (Kontrolle von Wildschutzzäunen).
  Hindernis: nicht veröffentlicht (interne Verwaltungsunterlagen). Wofür: Ausfallquoten und Kontrollaufwand von Wildschutzzäunen.
  Nachweis: unbestätigt.
  Anmerkung: Keine veröffentlichten Berichte gefunden.
  Suche: `Zaunkontrolle Wildschutzzaun Bericht Landesforst Kontrollergebnis` · Kennung: `laender-laufend-zaunkontrollberichte`
- **Ligot, Gauthier; Gheysen, Thibaut; Lehaire, François; Hébert, Jacques; Licoppe, Alain; Lejeune, Philippe; Brostaux, Yves (2013):** Modeling recent bark stripping by red deer (Cervus elaphus) in South Belgium coniferous stands. *Annals of Forest Science* 70(3): 309–318.
  DOI [10.1007/s13595-012-0253-9](<https://doi.org/10.1007/s13595-012-0253-9>) · ISSN 1286-4560 · Fundort <https://doi.org/10.1007/s13595-012-0253-9>
  Hindernis: Bezahlschranke (nur über Verlagslizenz; freie Fassung nicht festgestellt). Wofür: Modell frischer Schäle durch Rotwild in Nadelholzbeständen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s13595-012-0253-9.
  Suche: `"Modeling recent bark stripping by red deer (Cervus elaphus) in South Belgium coniferous stands" Ligot 2013` · Kennung: `ligot-2013-schaele-modell-belgien`
- **Macdonald, David W.; Johnson, Paul J. (2008):** Sex ratio variation and mixed pairs in roe deer: evidence for control of sex allocation? *Oecologia* 158(2): 361–370.
  DOI [10.1007/s00442-008-1142-7](<https://doi.org/10.1007/s00442-008-1142-7>) · ISSN 0029-8549 · Fundort <https://doi.org/10.1007/s00442-008-1142-7>
  Hindernis: Bezahlschranke (Springer, nur über Bibliothekslizenz). Wofür: Steuerung des Geschlechterverhältnisses bei Rehkitzen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s00442-008-1142-7.
  Suche: `"Sex ratio variation and mixed pairs in roe deer: evidence for control of sex allocation?" Macdonald Johnson 2008` · Kennung: `macdonald-2008-reh-geschlechterverhaeltnis`
- **Meng, Winfried (1978):** Baumverletzungen durch Transportvorgänge bei der Holzernte: Ausmaß und Verteilung, Folgeschäden am Holz und Versuch ihrer Bewertung. Landesforstverwaltung Baden-Württemberg. Stuttgart: Landesforstverwaltung Baden-Württemberg. (Schriftenreihe der Landesforstverwaltung Baden-Württemberg, Bd. 53).
  DNB <https://d-nb.info/790571013>
  Hindernis: nur gedruckt (vergriffen, nur in Bibliotheken). Wofür: Fäuleausbreitung und Wertverlust nach Rindenverletzungen (Vergleich zur Schäle).
  Nachweis: verifiziert – DNB https://d-nb.info/790571013.
  Anmerkung: 159 S.; behandelt Rückeschäden, nicht Schäle, wird aber für Fäule nach Rindenwunden herangezogen.
  Suche: `"Baumverletzungen durch Transportvorgänge bei der Holzernte" Meng 1978` · Kennung: `meng-1978-baumverletzungen-holzernte`
- **Ministerium für Landwirtschaft, ländliche Räume, Europa und Verbraucherschutz Schleswig-Holstein (o. J.):** Richtlinie zur Hege und Bejagung des Schalenwildes in Schleswig-Holstein (Entwurf 2026).
  Hindernis: nicht veröffentlicht. Wofür: Rotwildzonen (Verdrängung, Korridor) als Vergleich zu Thüringer Einstandsgebieten.
  Nachweis: unbestätigt.
  Anmerkung: nur aus Verbands- und Presseberichten bekannt.
  Suche: `Schalenwilderlass Schleswig-Holstein 2026 Rotwild Korridor` · Kennung: `sh-schalenwildrichtlinie-entwurf-2026`
- **Mosandl, Reinhard; Kleinert, Andrea (1998):** Development of oaks (Quercus petraea (Matt.) Liebl.) emerged from bird-dispersed seeds under old-growth pine (Pinus silvestris L.) stands. *Forest Ecology and Management* 106(1): 35–44.
  DOI [10.1016/s0378-1127(97)00237-5](<https://doi.org/10.1016/s0378-1127(97)00237-5>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/s0378-1127(97)00237-5>
  Hindernis: Bezahlschranke (Elsevier). Wofür: Hähersaat: Entwicklung von Eichen aus Hähersaat unter Kiefernaltbeständen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/s0378-1127(97)00237-5.
  Suche: `"Development of oaks" "bird-dispersed seeds" Mosandl Kleinert 1998` · Kennung: `mosandl-1998-haehersaat-eiche-kiefer`
- **Pellerin, Maryline; Saïd, Sonia; Richard, Emmanuelle; Hamann, Jean-Luc; Dubois-Coli, Cécile; Hum, Philippe (2010):** Impact of deer on temperate forest vegetation and woody debris as protection of forest regeneration against browsing. *Forest Ecology and Management* 260(4): 429–437.
  DOI [10.1016/j.foreco.2010.04.031](<https://doi.org/10.1016/j.foreco.2010.04.031>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2010.04.031>
  Hindernis: Bezahlschranke (Elsevier, keine freie Fassung laut OpenAlex). Wofür: Verbiss und Äsungsangebot (Schutzwirkung von Schlagabraum für Verjüngung).
  Nachweis: teilweise bestätigt – Crossref https://api.crossref.org/works/10.1016/j.foreco.2010.04.031.
  Anmerkung: Bisherige Angabe unsicher. Zweiter Kandidat: Pellerin u. a. (2010), Habitat use by female western roe deer: influence of resource availability…, Canadian Journal of Zoology 88(11): 1052–1062, doi 10.1139/z10-070.
  Suche: `"Impact of deer on temperate forest vegetation and woody debris" Pellerin 2010` · Kennung: `pellerin-2010-verbiss-totholz-schutz`
- **Pesendorfer, Mario B.; Sillett, T. Scott; Koenig, Walter D.; Morrison, Scott A. (2016):** Scatter-hoarding corvids as seed dispersers for oaks and pines: A review of a widely distributed mutualism and its utility to habitat restoration. *The Condor* 118(2): 215–237.
  DOI [10.1650/condor-15-125.1](<https://doi.org/10.1650/condor-15-125.1>) · Fundort <https://doi.org/10.1650/condor-15-125.1>
  Hindernis: Bezahlschranke (laut OpenAlex keine freie Fassung). Wofür: Hähersaat: Überblick über Rabenvögel als Ausbreiter von Eichen und Kiefern, Nutzung für Wiederbewaldung.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1650/condor-15-125.1.
  Anmerkung: Zeitschrift heißt heute Ornithological Applications.
  Suche: `"Scatter-hoarding corvids as seed dispersers for oaks and pines" Pesendorfer 2016` · Kennung: `pesendorfer-2016-corviden-samenausbreitung`
- **Prien, Siegfried; Müller, Michael (2010):** Wildschäden im Wald: Ökologische Grundlagen und integrierte Schutzmaßnahmen. 2., überarbeitete und stark erweiterte Auflage. Melsungen: Neumann-Neudamm.
  ISBN 978-3-7888-1310-9 · DNB <https://d-nb.info/1000063909>
  Hindernis: nur gedruckt (Buch im Handel bzw. antiquarisch). Wofür: Toleranzgrenzen der Schäle (Thüringer Bezug, Bewertung tragbarer Schälschäden).
  Nachweis: teilweise bestätigt – DNB https://d-nb.info/1000063909.
  Anmerkung: Bisher „Prien, S. (2004): Thüringer Toleranzgrenzen der Schäle“; eine Prien-Veröffentlichung von 2004 war in DNB und Websuche nicht nachweisbar. Ersatzweise das Standardwerk von Prien gewählt (1. Auflage: Prien 1997, Parey, ISBN 978-3-8263-8486-8, DNB 950691011). Ob es Thüringer Toleranzgrenzen enthält, ist nicht geprüft.
  Suche: `"Wildschäden im Wald" Prien Müller 2010 Neumann-Neudamm` · Kennung: `prien-2010-wildschaeden-im-wald`
- **Putman, R. J.; Staines, B. W. (2004):** Supplementary winter feeding of wild red deer Cervus elaphus in Europe and North America: justifications, feeding practice and effectiveness. *Mammal Review* 34(4): 285–306.
  DOI [10.1111/j.1365-2907.2004.00044.x](<https://doi.org/10.1111/j.1365-2907.2004.00044.x>) · ISSN 0305-1838 · Fundort <https://doi.org/10.1111/j.1365-2907.2004.00044.x>
  Hindernis: Bezahlschranke (Wiley, nur über Bibliothekslizenz). Wofür: Wirkung der Winterfütterung auf Wald- und Schälschäden (Streit um Fütterung in Thüringen).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1365-2907.2004.00044.x; OpenAlex https://api.openalex.org/works/doi:10.1111/j.1365-2907.2004.00044.x.
  Suche: `"Supplementary winter feeding of wild red deer Cervus elaphus in Europe and North America" Putman Staines 2004` · Kennung: `putman-2004-winterfuetterung-rotwild`
- **Putman, Rory; Langbein, Jochen; Green, Peter; Watson, Peter (2011):** Identifying threshold densities for wild deer in the UK above which negative impacts may occur. *Mammal Review* 41(3): 175–196.
  DOI [10.1111/j.1365-2907.2010.00173.x](<https://doi.org/10.1111/j.1365-2907.2010.00173.x>) · ISSN 0305-1838 · Fundort <https://doi.org/10.1111/j.1365-2907.2010.00173.x>
  Hindernis: Bezahlschranke (nur über Verlagslizenz). Wofür: Schwellendichten von Hirschartigen, ab denen Schäden auftreten.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1365-2907.2010.00173.x.
  Suche: `"Identifying threshold densities for wild deer in the UK above which negative impacts may occur" Putman 2011` · Kennung: `putman-2011-schwellendichten-hirsche`
- **Ramirez, J. Ignacio; Jansen, Patrick A.; Poorter, Lourens (2018):** Effects of wild ungulates on the regeneration, structure and functioning of temperate forests: A semi-quantitative review. *Forest Ecology and Management* 424: 406–419.
  DOI [10.1016/j.foreco.2018.05.016](<https://doi.org/10.1016/j.foreco.2018.05.016>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2018.05.016>
  Hindernis: Bezahlschranke (nur über Verlagslizenz). Wofür: Dichteschwellen von Schalenwild für Wirkungen auf die Waldverjüngung.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2018.05.016.
  Anmerkung: Einzige Arbeit Ramirez u. a. 2018 in Forest Ecology and Management; nicht zu verwechseln mit Ramirez u. a. 2019 (FEM 432, bereits als Steckbrief ramirez-2019-ungulaten-langzeit-veluwe vorhanden).
  Suche: `"Effects of wild ungulates on the regeneration, structure and functioning of temperate forests" Ramirez 2018` · Kennung: `ramirez-2018-ungulaten-review`
- **Reimoser, Friedrich; Gossow, Hartmut (1996):** Impact of ungulates on forest vegetation and its dependence on the silvicultural system. *Forest Ecology and Management* 88(1-2): 107–119.
  DOI [10.1016/s0378-1127(96)03816-9](<https://doi.org/10.1016/s0378-1127(96)03816-9>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/s0378-1127(96)03816-9>
  Hindernis: Bezahlschranke (Elsevier, nur über Bibliothekslizenz). Wofür: Abhängigkeit des Verbisses von Bestandesstruktur und Waldbausystem.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/s0378-1127(96)03816-9; OpenAlex https://api.openalex.org/works/doi:10.1016/s0378-1127(96)03816-9.
  Suche: `"Impact of ungulates on forest vegetation and its dependence on the silvicultural system" Reimoser Gossow 1996` · Kennung: `reimoser-1996-huftiere-waldbausystem`
- **Roeder, Axel (1970):** Schälschäden des Rotwildes (Cervus elaphus L.) an der Fichte (Picea abies (L.) Karst.): Eine holzbiologische Untersuchung. Dissertation. Göttingen.
  DNB <https://d-nb.info/482071273>
  Hindernis: nur gedruckt (Hochschulschrift 1970, nur in Bibliotheken). Wofür: Fäule nach Schäle an Fichte und daraus folgender Wertverlust.
  Nachweis: verifiziert – DNB https://d-nb.info/482071273.
  Anmerkung: II, 146 S.; Hochschulschrift Göttingen laut Erscheinungsvermerk (Dissertationsvermerk nicht geprüft).
  Suche: `"Schälschäden des Rotwildes" Roeder 1970 Fichte holzbiologische Untersuchung` · Kennung: `roeder-1970-schaelschaeden-fichte`
- **Simon, J.; Kolář, C. (2001):** Economic evaluation of bark stripping by red deer on the basis of analysis on a time growth series of spruce stands in the Hrubý Jeseník Mts. *Journal of Forest Science* 47: 402–409.
  Hindernis: Zugang ungeklärt (Jahrgang 2001 im Online-Archiv der Zeitschrift nicht gefunden). Wofür: Wertverlust (Erlösminderung) geschälter Fichtenbestände.
  Nachweis: teilweise bestätigt – Literaturverzeichnis in Čermák, Glogar, Jankovský (2004), Journal of Forest Science 50(1): 24–30 https://jfs.agriculturejournals.cz/artkey/jfs-200401-0004_damage-by-deer-barking-and-browsing-and-subsequent-rots-in-norway-spruce-stands-of-forest-range-mop.php.
  Anmerkung: Nur über Zitate belegt; Titel in englischer Übersetzung wie zitiert, Originalsprache vermutlich Tschechisch (nicht geprüft). Vornamen nicht ermittelt.
  Suche: `Simon Kolář 2001 "bark stripping by red deer" "Hrubý Jeseník" Journal of Forest Science 47` · Kennung: `simon-2001-schaele-oekonomie-jesenik`
- **Sodeikat, Gunter; Pohlmeyer, Klaus (2003):** Escape movements of family groups of wild boar Sus scrofa influenced by drive hunts in Lower Saxony, Germany. *Wildlife Biology* 9(s1): 43–49.
  DOI [10.2981/wlb.2003.063](<https://doi.org/10.2981/wlb.2003.063>) · Fundort <https://doi.org/10.2981/wlb.2003.063>
  Hindernis: Bezahlschranke (laut OpenAlex keine freie Fassung). Wofür: Fluchtbewegungen von Wildschweinrotten bei Drückjagden.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2981/wlb.2003.063.
  Anmerkung: Wildlife Biology ist heute Open Access; ob der Jahrgang 2003 frei zugänglich ist, nicht geprüft.
  Suche: `"Escape movements of family groups of wild boar" Sodeikat Pohlmeyer 2003` · Kennung: `sodeikat-2003-fluchtbewegungen-wildschwein`
- **ThüringenForst – Anstalt öffentlichen Rechts (2023):** Präsentation im Obersten Jagdbeirat vom 20.03.2023 (Verbiss nach Mischungsform).
  Hindernis: nicht veröffentlicht (Sitzungsunterlage, ggf. Anfrage bei ThüringenForst oder der obersten Jagdbehörde). Wofür: Verbissreihe der Baumarten nach Mischungsform in Thüringen.
  Nachweis: unbestätigt.
  Anmerkung: Kein öffentlicher Beleg der Sitzung gefunden (Websuche, Parlamentsdokumentation Thüringen).
  Suche: `ThüringenForst Präsentation Oberster Jagdbeirat 20.03.2023 Verbiss` · Kennung: `thueringenforst-2023-praesentation-jagdbeirat`
- **Trisl, Oliver (1998):** Untersuchungen zur Entwicklung eines optimalen Stichprobenverfahrens für die langfristige Beobachtung der Schälschadensituation mit einem Fotoschlüssel zur Altersklassifikation von Schälschäden an Fichte und Buche. Dissertation. Göttingen; Braunschweig: Hainholz. (Hainholz Forstwissenschaften, Bd. 3).
  ISBN 978-3-932622-11-3 · DNB <https://d-nb.info/954247957>
  Hindernis: nur gedruckt (Buchausgabe, keine Online-Fassung gefunden). Wofür: Stichprobenverfahren und Altersansprache von Schälschäden an Fichte und Buche (Grundlage für Neuschäle-Inventuren).
  Nachweis: verifiziert – DNB https://d-nb.info/954247957.
  Anmerkung: Als Dissertation geführt (bisherige Angabe); Hochschulschriftenvermerk im DNB-Datensatz nicht ausgewiesen, Erscheinungsort Göttingen. VI, 230 S.
  Suche: `"Untersuchungen zur Entwicklung eines optimalen Stichprobenverfahrens" Trisl 1998 Hainholz` · Kennung: `trisl-1998-schaelschaden-stichprobe`
- **unbekannt (Landesjagdverbände oder Landesbehörden) (o. J.):** Erhebung von Jagdpachtpreisen je Hektar nach Revieren (Pachtpreisspiegel).
  Hindernis: Zugang ungeklärt. Wofür: Streuung der Pachtpreise für das Pachtmodul; Prüfung der Behauptung eines Faktors 10.
  Nachweis: unbestätigt.
  Anmerkung: Existenz offen.
  Suche: `Jagdpachtpreise Erhebung Euro je Hektar Landesjagdverband Pachtpreisspiegel` · Kennung: `jagdpachtpreise-erhebung`
- **Vacek, Zdeněk; Cukor, Jan; Linda, Rostislav; Vacek, Stanislav; Šimůnek, Václav; Brichta, Jakub; Gallo, Josef; Prokůpková, Anna (2020):** Bark stripping, the crucial factor affecting stem rot development and timber production of Norway spruce forests in Central Europe. *Forest Ecology and Management* 474: 118360.
  DOI [10.1016/j.foreco.2020.118360](<https://doi.org/10.1016/j.foreco.2020.118360>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2020.118360>
  Hindernis: Bezahlschranke (Elsevier, keine freie Fassung laut OpenAlex). Wofür: Stammfäule und Holzverlust nach Schäle in Fichtenbeständen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2020.118360.
  Suche: `"Bark stripping, the crucial factor affecting stem rot development" Vacek 2020` · Kennung: `vacek-2020-schaele-stammfaeule`
- **Verbundprojekt WiWaldI (Georg-August-Universität Göttingen, TU Dresden, TU München, ANW Deutschland); gefördert von BMEL und BMUV (o. J.):** Einfluss von Schalenwild und Jagd auf Entwicklung, Klimaresilienz und Ökosystemleistungen unserer Wälder (WiWaldI) – Ergebnisberichte.
  freie Fassung <https://tu-dresden.de/bu/umwelt/forst/wb/waldschutz/forschung/forschungsprojekte/laufende-projekte/wiwaldi>
  Hindernis: nicht veröffentlicht (Projekt läuft (Teilprojekt TU Dresden bis 06/2027); bisher nur Projektseiten und Poster). Wofür: Wirkung von Schalenwild und Jagd auf Verjüngung und Waldentwicklung.
  Nachweis: teilweise bestätigt – Projektseiten TU Dresden https://tu-dresden.de/bu/umwelt/forst/wb/waldschutz/forschung/forschungsprojekte/laufende-projekte/wiwaldi und TUM https://www.lss.ls.tum.de/en/ifm/research/ongoing-projects/wiwaldi/.
  Anmerkung: jahr null: laufendes Projekt; Abschlussbericht noch nicht erschienen. Thüringer Bezug: Thüringer Landtag Drs. 7/8217 (Steckbrief tlt-2023-drs-7-8217-wiwaldi).
  Suche: `WiWaldI "Einfluss von Schalenwild und Jagd auf Entwicklung, Klimaresilienz und Ökosystemleistungen" Ergebnisse` · Kennung: `wiwaldi-laufend-ergebnisberichte`
- **Verheyden, Hélène; Ballon, Philippe; Bernard, Valérie; Saint-Andrieux, Christine (2006):** Variations in bark-stripping by red deer Cervus elaphus across Europe. *Mammal Review* 36(3): 217–234.
  DOI [10.1111/j.1365-2907.2006.00085.x](<https://doi.org/10.1111/j.1365-2907.2006.00085.x>) · ISSN 0305-1838 · Fundort <https://doi.org/10.1111/j.1365-2907.2006.00085.x>
  Hindernis: Bezahlschranke (nur über Verlagslizenz). Wofür: Schäle durch Rotwild: Unterschiede in Europa nach Baumart, Jahreszeit und Ursachen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1365-2907.2006.00085.x.
  Suche: `"Variations in bark-stripping by red deer Cervus elaphus across Europe" Verheyden 2006` · Kennung: `verheyden-2006-schaele-europa`
- **Wauters, Luc A.; de Crombrugghe, Simon A.; Nour, Nadia; Matthysen, Erik (1995):** Do female roe deer in good condition produce more sons than daughters. *Behavioral Ecology and Sociobiology* 37(3): 189–193.
  DOI [10.1007/BF00176716](<https://doi.org/10.1007/BF00176716>) · ISSN 0340-5443 · Fundort <https://doi.org/10.1007/BF00176716>
  Hindernis: Bezahlschranke (Springer, nur über Bibliothekslizenz). Wofür: Geschlechterverhältnis der Kitze in Abhängigkeit von der Kondition der Geiß.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/BF00176716; OpenAlex https://api.openalex.org/works/doi:10.1007/BF00176716.
  Suche: `"Do female roe deer in good condition produce more sons than daughters" Wauters 1995` · Kennung: `wauters-1995-reh-geschlechterverhaeltnis-kondition`
- **Ökologischer Jagdverband e. V. (ÖJV) (2020):** Stellungnahme zum Referentenentwurf eines Ersten Gesetzes zur Änderung des Bundesjagdgesetzes (Arbeitstitel).
  Hindernis: Zugang ungeklärt (Dokument nicht gefunden). Wofür: Position des ökologischen Jagdverbands zur Novelle des Bundesjagdgesetzes 2020/21.
  Nachweis: unbestätigt.
  Anmerkung: Websuche fand nur ÖJV-Stellungnahmen zur BNatSchG-Änderung 2019 und zur Wolfsnovelle 2026.
  Suche: `ÖJV Stellungnahme Bundesjagdgesetz Novelle 2020 oejv.de` · Kennung: `oejv-2020-stellungnahme-bjagdg`

## 7. Wolf, Luchs, Muffelwild und weitere Wildarten

- **Andrén, Henrik; Linnell, John D. C.; Liberg, Olof; Andersen, Reidar; Danell, Anna; Karlsson, Jens (2006):** Survival rates and causes of mortality in Eurasian lynx (Lynx lynx) in multi-use landscapes. *Biological Conservation* 131: 23–32.
  DOI [10.1016/j.biocon.2006.01.025](<https://doi.org/10.1016/j.biocon.2006.01.025>)
  Hindernis: Bezahlschranke (Elsevier, keine freie Fassung gefunden). Wofür: Überlebensraten und Todesursachen des Luchses in Nutzlandschaften als Gegenprobe zu den Schweizer Werten.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.biocon.2006.01.025.
  Anmerkung: Vornamen teils ergänzt; Crossref nennt nur Nachnamen sicher.
  Suche: `"Survival rates and causes of mortality in Eurasian lynx" Andrén 2006` · Kennung: `andren-2006-luchs-ueberleben-skandinavien`
- **Baines, D.; Summers, R. W. (1997):** Assessment of Bird Collisions with Deer Fences in Scottish Forests. *Journal of Applied Ecology* 34(4): 941.
  DOI [10.2307/2405284](<https://doi.org/10.2307/2405284>)
  Hindernis: Bezahlschranke (über JSTOR bzw. Verlag nur gegen Gebühr). Wofür: Kollisionsraten von Auer- und Birkhuhn an Zäunen; Prüfung der Behauptung, Herdenschutzzäune auf Almen töteten Raufußhühner (Faktencheck FC-N20); Größe für ein Zaun-Verlustrisiko in der Simulation.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2307/2405284.
  Anmerkung: Folgearbeit zur Markierung: Baines & Andrew 2003, Biological Conservation 110(2): 169–176, doi:10.1016/S0006-3207(02)00185-4.
  Suche: `"Assessment of Bird Collisions with Deer Fences in Scottish Forests" Baines Summers 1997` · Kennung: `baines-1997-vogelkollision-wildzaeune`
- **Bocci, A.; Telford, M.; Laiolo, Paola (2013):** Determinants of the acoustic behaviour of red deer during breeding in a wild alpine population, and implications for species survey. *Ethology Ecology & Evolution* 25(1): 52–69.
  DOI [10.1080/03949370.2012.705331](<https://doi.org/10.1080/03949370.2012.705331>) · Fundort <https://doi.org/10.1080/03949370.2012.705331>
  Hindernis: Bezahlschranke (Taylor & Francis, nur über Lizenz). Wofür: Röhren des Rothirschs: Tages- und Jahresgang (Klanglandschaft).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1080/03949370.2012.705331.
  Suche: `"Determinants of the acoustic behaviour of red deer during breeding in a wild alpine population" Bocci 2013` · Kennung: `bocci-2013-rothirsch-roehren`
- **Briedermann, Lutz (1993):** Unser Muffelwild: aus meinen Erlebnissen bei Forschungen an europäischen Wildschafen. Morschen-Heina: Neumann-Neudamm. (JNN Wildbiologie).
  ISBN 978-3-7888-0653-8 · DNB <https://d-nb.info/930300769> · Fundort <https://d-nb.info/930300769>
  Hindernis: nur gedruckt (vergriffen, antiquarisch). Wofür: Muffelwild: Lebensweise und Nahrung (Forschungen in der DDR).
  Nachweis: verifiziert – DNB https://d-nb.info/930300769.
  Anmerkung: 175 S.
  Suche: `"Unser Muffelwild" Briedermann 1993 Neumann-Neudamm` · Kennung: `briedermann-1993-unser-muffelwild`
- **Coltman, David W.; O'Donoghue, Paul; Jorgenson, Jon T.; Hogg, John T.; Strobeck, Curtis; Festa-Bianchet, Marco (2003):** Undesirable evolutionary consequences of trophy hunting. *Nature* 426(6967): 655–658.
  DOI [10.1038/nature02177](<https://doi.org/10.1038/nature02177>) · ISSN 0028-0836
  Hindernis: Bezahlschranke (Nature-Bezahlschranke; kein freier Volltext gefunden). Wofür: Genetische Folgen selektiver Jagd auf starke Widder bei Wildschafen (Dickhornschaf); Einordnung der Behauptung, Trophäenjagd auf Muffelwidder habe keine Wirkung (Faktencheck FC-S09).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1038/nature02177 (Titel, Autoren, Bd. 426, Heft 6967, S. 655–658).
  Anmerkung: Nordamerikanisches Dickhornschaf, nicht Mufflon; Übertragbarkeit wäre zu prüfen.
  Suche: `"Undesirable evolutionary consequences of trophy hunting" Coltman 2003 Nature` · Kennung: `coltman-2003-trophaeenjagd-evolution`
- **Dobiáš, Kornelia (1990):** Beitrag zur Kenntnis der Ursachen des Schalenauswachsens beim Muffelwild. Dissertation, Akademie der Landwirtschaftswissenschaften der DDR, Berlin.
  DNB <https://d-nb.info/910311722> · Fundort <https://d-nb.info/910311722>
  Hindernis: nur gedruckt (Dissertation A, Maschinenschrift, nicht für den Austausch; nur in wenigen Bibliotheken). Wofür: Ursachen auswachsender Schalen (Schalenerkrankungen) beim Muffelwild.
  Nachweis: verifiziert – DNB https://d-nb.info/910311722.
  Anmerkung: 146, [51], 6 Bl.; Diss. A 1990.
  Suche: `"Beitrag zur Kenntnis der Ursachen des Schalenauswachsens beim Muffelwild" Dobiáš 1990` · Kennung: `dobias-1990-schalenauswachsen-muffelwild`
- **Edelhoff, Hendrik; Zachos, Frank E. (2020):** Genetische Untersuchung des Rotwilds in Schleswig-Holstein (Titel ungeprüft).
  Hindernis: Zugang ungeklärt. Wofür: Genfluss und effektive Populationsgröße des Rotwilds in Schleswig-Holstein; Vergleich mit Thüringer Einstandsgebieten.
  Nachweis: unbestätigt.
  Anmerkung: nur zitiert in ljv-sh-2022-rotwildmanagementplan, S. 20; weitere Autoren und Zeitschrift ungeprüft.
  Suche: `Edelhoff Zachos 2020 red deer Schleswig-Holstein genetic` · Kennung: `edelhoff-2020-rotwild-genetik-sh`
- **Fischer, Marietta L.; Sullivan, Martin J. P.; Greiser, Grit; Guerrero-Casado, José; Heddergott, Mike; Hohmann, Ulf; Keuling, Oliver; Lang, Johannes; Martin, Ina; Michler, Frank-Uwe; Winter, Armin; Klein, Roland (2016):** Assessing and predicting the spread of non-native raccoons in Germany using hunting bag data and dispersal weighted models. *Biological Invasions* 18(1): 57–71.
  DOI [10.1007/s10530-015-0989-x](<https://doi.org/10.1007/s10530-015-0989-x>) · Fundort <https://doi.org/10.1007/s10530-015-0989-x>
  Hindernis: Bezahlschranke (Springer, nur über Lizenz). Wofür: Ausbreitungsmodell des Waschbären in Deutschland nach Jagdstrecken.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10530-015-0989-x.
  Anmerkung: Bisher ohne Titel; eindeutig ermittelt (online 2015, Heft 2016).
  Suche: `"Assessing and predicting the spread of non-native raccoons in Germany" Fischer 2016 Biological Invasions` · Kennung: `fischer-2016-waschbaer-ausbreitung`
- **Guber, Steffen; Herzog, Sven (2017):** Die naturschutzrechtliche raum- und wirkungsbezogene Klassifikationssystematik von Arten sowie daraus folgende staatliche Handlungspflichten – erläutert an den Arten Mufflon (Ovis ammon musimon) und Wolf (Canis lupus). *Natur und Recht* 39(2): 73–88.
  DOI [10.1007/s10357-017-3133-0](<https://doi.org/10.1007/s10357-017-3133-0>) · ISSN 0172-1631 · Fundort <https://doi.org/10.1007/s10357-017-3133-0>
  Hindernis: Bezahlschranke (Springer, nur über Lizenz). Wofür: Rechtliche Stellung des Mufflons gegenüber dem Wolf und staatliche Handlungspflichten.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10357-017-3133-0.
  Anmerkung: Bisher ohne Jahr und Titel; eindeutig ermittelt. Verwandt: Herzog, S.; Guber, S. (2018), Natur und Recht 40(10): 682–688, doi 10.1007/s10357-018-3416-0 (Populationsbegriff am Beispiel Wolf).
  Suche: `"Die naturschutzrechtliche raum- und wirkungsbezogene Klassifikationssystematik von Arten" Guber Herzog 2017 Natur und Recht` · Kennung: `guber-2017-mufflon-wolf-recht`
- **Harms, Verena; Nowak, Carsten; Carl, Susanne; Muñoz-Fuentes, Violeta (2015):** Experimental evaluation of genetic predator identification from saliva traces on wildlife kills. *Journal of Mammalogy* 96: 138-143.
  DOI [10.1093/jmammal/gyu014](<https://doi.org/10.1093/jmammal/gyu014>) · Fundort <https://doi.org/10.1093/jmammal/gyu014>
  Hindernis: Bezahlschranke (laut OpenAlex closed access). Wofür: Zuverlässigkeit der genetischen Rissbestimmung (Speichelproben nach 1, 24, 48 h) für die Behauptung häufiger Fehlbestimmungen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1093/jmammal/gyu014.
  Suche: `"Experimental evaluation of genetic predator identification from saliva traces on wildlife kills"` · Kennung: `harms-2015-praedatorgenetik-speichel`
- **Hohmann, Ulf; Bartussek, Ingo (2018):** Der Waschbär. 4., aktualisierte Auflage. Reutlingen: Oertel + Spörer.
  ISBN 978-3-88627-319-5 · DNB <https://d-nb.info/1160333394> · Fundort <https://d-nb.info/1160333394>
  Hindernis: nur gedruckt (Buchhandel bzw. antiquarisch). Wofür: Biologie und Management des Waschbären in Deutschland.
  Nachweis: verifiziert – DNB https://d-nb.info/1160333394.
  Anmerkung: Neueste Auflage gewählt (4. Aufl. [2018], 200 S.; mit einem Beitrag von B. Böer). Frühere Auflagen 2001, 2005, 2011.
  Suche: `"Der Waschbär" Hohmann Bartussek 2018 Oertel Spörer` · Kennung: `hohmann-2018-waschbaer`
- **Imbert, Camille; Caniglia, Romolo; Fabbri, Elena; Milanesi, Pietro; Randi, Ettore; Serafini, Matteo; Torretta, Elisa; Meriggi, Alberto (2016):** Why do wolves eat livestock?: Factors influencing wolf diet in northern Italy. *Biological Conservation* 195: 156–168.
  DOI [10.1016/j.biocon.2016.01.003](<https://doi.org/10.1016/j.biocon.2016.01.003>) · ISSN 0006-3207 · Fundort <https://doi.org/10.1016/j.biocon.2016.01.003>
  Hindernis: Bezahlschranke (Elsevier, nur über Lizenz; frei verlinkte Kopie lieferte 404). Wofür: Nutztieranteil in der Wolfsnahrung: Durchzügler gegenüber etablierten Rudeln.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.biocon.2016.01.003.
  Anmerkung: Untertitel nach Faktencheck-Bericht; Crossref führt nur den Haupttitel.
  Suche: `"Why do wolves eat livestock?" Imbert 2016 doi:10.1016/j.biocon.2016.01.003` · Kennung: `imbert-2016-wolf-livestock-diet`
- **Jędrzejewski, Włodzimierz; Schmidt, Krzysztof; Theuerkauf, Jörn; Jędrzejewska, Bogumiła; Selva, Nuria; Zub, Karol; Szymura, Lucyna (2002):** Kill rates and predation by wolves on ungulate populations in Białowieża Primeval Forest (Poland). *Ecology* 83(5): 1341–1356.
  DOI [10.1890/0012-9658(2002)083\[1341:KRAPBW\]2.0.CO;2](<https://doi.org/10.1890/0012-9658(2002)083[1341:KRAPBW]2.0.CO;2>) · Fundort <https://doi.org/10.1890/0012-9658(2002)083[1341:KRAPBW]2.0.CO;2>
  Hindernis: Bezahlschranke (Wiley/ESA, nur über Lizenz). Wofür: Rissraten des Wolfs und Anteil an der Schalenwildsterblichkeit.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1890/0012-9658(2002)083[1341:KRAPBW]2.0.CO;2.
  Anmerkung: Daneben existiert eine JSTOR-DOI 10.2307/3071948 für denselben Aufsatz.
  Suche: `"Kill rates and predation by wolves on ungulate populations in Bialowieza Primeval Forest" Jedrzejewski 2002 Ecology` · Kennung: `jedrzejewski-2002-rissraten-wolf`
- **Kuijper, Dries P. J.; de Kleine, C.; Churski, Marcin; van Hooft, P.; Bubnicki, Jakub; Jędrzejewska, Bogumiła (2013):** Landscape of fear in Europe: wolves affect spatial patterns of ungulate browsing in Białowieża Primeval Forest, Poland. *Ecography* 36(12): 1263–1275.
  DOI [10.1111/j.1600-0587.2013.00266.x](<https://doi.org/10.1111/j.1600-0587.2013.00266.x>) · Fundort <https://doi.org/10.1111/j.1600-0587.2013.00266.x>
  Hindernis: Bezahlschranke (Wiley, nur über Lizenz). Wofür: Räumliches Verbissmuster im Wolfsgebiet (Landschaft der Furcht).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1600-0587.2013.00266.x.
  Anmerkung: Vornamen teils nur als Initialen in Crossref.
  Suche: `"Landscape of fear in Europe: wolves affect spatial patterns of ungulate browsing" Kuijper 2013 Ecography` · Kennung: `kuijper-2013-wolf-verbiss-landscape-of-fear`
- **Lippitsch, Paul; Kühl, Hjalmar; Reinhardt, Ilka; Kluth, Gesa; Böcker, Felix; Kruk, Maria; Michler, Frank-Uwe; Schumann, Heiner; Teubner, Jana; Teubner, Jens; Trost, Martin; Weber, Hannah (2024):** Feeding dynamics of the wolf (Canis lupus) in the anthropogenic landscape of Germany: a 20-year survey. *Mammalian Biology* 104(2): 151–163.
  DOI [10.1007/s42991-024-00399-2](<https://doi.org/10.1007/s42991-024-00399-2>) · ISSN 1616-5047 · Fundort <https://doi.org/10.1007/s42991-024-00399-2>
  Hindernis: Bezahlschranke (Springer, nur über Lizenz). Wofür: Wolfsnahrung in Deutschland über 20 Jahre (Beuteanteile Reh, Rothirsch, Wildschwein, Muffel).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s42991-024-00399-2.
  Suche: `"Feeding dynamics of the wolf (Canis lupus) in the anthropogenic landscape of Germany" Lippitsch 2024` · Kennung: `lippitsch-2024-wolf-nahrung`
- **Meißner (2020):** Muffelwild (Schalenerkrankungen) (Arbeitstitel).
  Hindernis: Zugang ungeklärt. Wofür: Muffelwild: Schalenerkrankungen (Moderhinke).
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel; weder in DNB, Crossref, der Publikationsliste der Wildökologie TU Dresden (dort Meißner, M. u. a. 2020 nur zu Rothirschen, BfN-Skripten 557) noch per Websuche gefunden. Der belegbare Thüringer Beitrag zur Moderhinke ist Kersting/Schönfeld/Neumann (2022), hier als eigenes Objekt geführt (kersting-2022-moderhinke-muffelwild-thueringen).
  Suche: `Meißner 2020 Muffelwild` · Kennung: `meissner-2020-muffelwild`
- **N. N. (2009):** Elch in Ostthüringen (Arbeitstitel). *Beiträge zur Jagd- und Wildforschung*.
  ISSN 1436-3895
  Hindernis: Zugang ungeklärt. Wofür: Zuwanderung von Elchen nach Thüringen.
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel; im Artikelverzeichnis der Reihe (Zobodat, Suche „Elch“) kein Beitrag zu Ostthüringen. Belegt ist eine Kurzmeldung: Schulenburg, J. (2010): „Altenberger“ Elch (Alces alces) wandert nach Hessen. Mitteilungen für sächsische Säugetierfreunde 2010: 45–46 (Elch 2009 u. a. in Ostthüringen und bei Friedrichroda), frei unter https://www.zobodat.at/pdf/Mitt-Saechs-Sauegetierfreunde_2010_0045-0046.pdf.
  Suche: `Elch Ostthüringen 2009 "Beiträge zur Jagd- und Wildforschung"` · Kennung: `beitraege-2009-elch-ostthueringen`
- **Nowak, Sabina; Jędrzejewski, Włodzimierz; Schmidt, Krzysztof; Theuerkauf, Jörn; Mysłajek, Robert W.; Jędrzejewska, Bogumiła (2007):** Howling activity of free-ranging wolves (Canis lupus) in the Białowieża Primeval Forest and the Western Beskidy Mountains (Poland). *Journal of Ethology* 25(3): 231–237.
  DOI [10.1007/s10164-006-0015-y](<https://doi.org/10.1007/s10164-006-0015-y>) · Fundort <https://doi.org/10.1007/s10164-006-0015-y>
  Hindernis: Bezahlschranke (Springer, nur über Lizenz). Wofür: Jahres- und Tagesgang des Wolfsheulens (Klanglandschaft).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10164-006-0015-y.
  Suche: `"Howling activity of free-ranging wolves (Canis lupus) in the Bialowieza Primeval Forest" Nowak 2007` · Kennung: `nowak-2007-wolfsheulen`
- **Reby, David; Cargnelutti, Bruno; Hewison, A. J. Mark (1999):** Contexts and possible functions of barking in roe deer. *Animal Behaviour* 57(5): 1121–1128.
  DOI [10.1006/anbe.1998.1056](<https://doi.org/10.1006/anbe.1998.1056>) · Fundort <https://doi.org/10.1006/anbe.1998.1056>
  Hindernis: Bezahlschranke (Elsevier, nur über Lizenz). Wofür: Bellen (Schrecken) des Rehs: Anlässe und Funktion.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1006/anbe.1998.1056.
  Anmerkung: Steckbrief reby-1999-reh-bellen beruht nur auf der Zusammenfassung.
  Suche: `"Contexts and possible functions of barking in roe deer" Reby 1999` · Kennung: `reby-1999-reh-bellen`
- **Salgado, Iván (2018):** Is the raccoon (Procyon lotor) out of control in Europe? *Biodiversity and Conservation* 27(9): 2243–2256.
  DOI [10.1007/s10531-018-1535-9](<https://doi.org/10.1007/s10531-018-1535-9>) · Fundort <https://doi.org/10.1007/s10531-018-1535-9>
  Hindernis: Bezahlschranke (Springer, nur über Lizenz). Wofür: Waschbär als invasive Art in Europa.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10531-018-1535-9.
  Suche: `"Is the raccoon (Procyon lotor) out of control in Europe?" Salgado 2018` · Kennung: `salgado-2018-waschbaer-europa`
- **Schröder, Oskar; Lieckfeldt, Dietmar; Lutz, Walburga; Rudloff, Cara; Frölich, Kai; Ludwig, Arne (2016):** Limited hybridization between domestic sheep and the European mouflon in Western Germany. *European Journal of Wildlife Research* 62(3): 307–314.
  DOI [10.1007/s10344-016-1003-3](<https://doi.org/10.1007/s10344-016-1003-3>) · Fundort <https://doi.org/10.1007/s10344-016-1003-3>
  Hindernis: Bezahlschranke (Springer, nur über Lizenz). Wofür: Hausschaf-Einkreuzung beim Mufflon.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10344-016-1003-3.
  Suche: `"Limited hybridization between domestic sheep and the European mouflon in Western Germany" Schröder 2016` · Kennung: `schroeder-2016-mufflon-hausschaf`
- **Staubach, Christoph; Hoffmann, Lothar; Schmid, Volker J.; Ziller, Mario; Tackmann, Kirsten; Conraths, Franz J. (2011):** Bayesian space–time analysis of Echinococcus multilocularis-infections in foxes. *Veterinary Parasitology* 179(1–3): 77–83.
  DOI [10.1016/j.vetpar.2011.01.065](<https://doi.org/10.1016/j.vetpar.2011.01.065>) · Fundort <https://doi.org/10.1016/j.vetpar.2011.01.065>
  Hindernis: Bezahlschranke (Elsevier, nur über Lizenz (Nachweis auch bei OpenAgrar)). Wofür: Ausbreitung des Fuchsbandwurms in Thüringen 1990–2009 (26 220 Füchse).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.vetpar.2011.01.065.
  Anmerkung: Thüringen-Bezug (Füchse 1990–2009) über die Zusammenfassung bestätigt; Nachweis auch https://www.openagrar.de/receive/fimport_mods_00000275 (Volltext dort nicht geprüft).
  Suche: `"Bayesian space-time analysis of Echinococcus multilocularis-infections in foxes" Staubach 2011` · Kennung: `staubach-2011-fuchsbandwurm-thueringen`
- **Thiele (1985):** Muffelwild (Nahrung, Schalenerkrankungen) (Arbeitstitel).
  Hindernis: Zugang ungeklärt. Wofür: Muffelwild: Nahrung bzw. Schalenerkrankungen.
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
  Hindernis: Zugang ungeklärt. Wofür: Krankheiten und Todesursachen bei Wild in Thüringen.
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
  Anmerkung: Arbeitstitel; Titel und Datum der Anfrage nicht ermittelt (ParlDok-Suche für Automaten gesperrt, Websuche ohne Treffer). Nach projektinterner Notiz eine Anfrage der AfD-Fraktion zu Strecken im Landesforst.
  Suche: `Thüringer Landtag Kleine Anfrage 8/3415` · Kennung: `tlt-2026-drs-8-3415-antwort`
- **Vannoni, Elisabetta; McElligott, Alan G. (2009):** Fallow bucks get hoarse: vocal fatigue as a possible signal to conspecifics. *Animal Behaviour* 78(1): 3–10.
  DOI [10.1016/j.anbehav.2009.03.015](<https://doi.org/10.1016/j.anbehav.2009.03.015>) · Fundort <https://doi.org/10.1016/j.anbehav.2009.03.015>
  Hindernis: Bezahlschranke (Elsevier, nur über Lizenz). Wofür: Brunftrufe (Rülpsen) des Damhirschs im Verlauf der Brunft.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.anbehav.2009.03.015.
  Suche: `"Fallow bucks get hoarse: vocal fatigue as a possible signal to conspecifics" Vannoni McElligott 2009` · Kennung: `vannoni-2009-damhirsch-heiserkeit`
- **Wagner, Carina; Holzapfel, Maika; Kluth, Gesa; Reinhardt, Ilka; Ansorge, Hermann (2012):** Wolf (Canis lupus) feeding habits during the first eight years of its occurrence in Germany. *Mammalian Biology* 77(3): 196–203.
  DOI [10.1016/j.mambio.2011.12.004](<https://doi.org/10.1016/j.mambio.2011.12.004>) · ISSN 1616-5047 · Fundort <https://doi.org/10.1016/j.mambio.2011.12.004>
  Hindernis: Bezahlschranke (Elsevier/Springer, nur über Lizenz). Wofür: Wolfsnahrung in Deutschland in den ersten Jahren der Wiederbesiedlung (Lausitz).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.mambio.2011.12.004.
  Anmerkung: Bisher nur mit Arbeitstitel „Wolfsnahrung in Deutschland“ geführt; Originaltitel ergänzt.
  Suche: `"Wolf (Canis lupus) feeding habits during the first eight years of its occurrence in Germany" Wagner 2012` · Kennung: `wagner-2012-wolf-nahrung`
- **Wotschikowsky, Ulrich (2013):** Rückkehr der Wölfe – werden die Jäger überflüssig?
  Hindernis: Zugang ungeklärt (Vortragsunterlage zum Wald-Wild-Kurs 2013 des Schweizerischen Forstvereins; frühere Webadresse beim Forstverein liefert 404). Wofür: Wolfszahlen und Wirkung auf Schalenwildstrecken in der Lausitz.
  Nachweis: teilweise bestätigt – Literaturverzeichnis von Kupferschmid & Bollmann 2016, https://www.dora.lib4ri.ch/wsl/dload/wsl:5484/PDF/view.
  Anmerkung: Nur sekundär belegt; Vortrag bzw. Tagungsunterlage, nicht als Publikation nachgewiesen. Verwandte Werke: Wotschikowsky, U. (2006): Wölfe, Jagd und Wald in der Oberlausitz (Gutachten im Auftrag des Staatlichen Museums für Naturkunde Görlitz, frei unter https://www.wolf.sachsen.de/download/WolfWaldJagd_Oberlausitz_2006.pdf); Wotschikowsky, U. ([2007]): Wölfe und Jäger in der Oberlausitz. Rietschen: Freundeskreis Wölfe in der Lausitz, 52 S. (DNB https://d-nb.info/1012941442).
  Suche: `"Rückkehr der Wölfe" "werden die Jäger überflüssig" Wotschikowsky 2013 Wald-Wild-Kurs Schweizerischer Forstverein` · Kennung: `wotschikowsky-2013-lausitz-wolfszahlen`

## 8. Vögel, Klanglandschaft und akustisches Monitoring

- **Albert, Donald G. (2001):** Acoustic waveform inversion with application to seasonal snow covers. *The Journal of the Acoustical Society of America* 109(1): 91-101.
  DOI [10.1121/1.1328793](<https://doi.org/10.1121/1.1328793>) · ISSN 0001-4966 · PMID 11206182 · Fundort <https://doi.org/10.1121/1.1328793>
  Hindernis: Bezahlschranke (Acoustical Society of America, nur über Lizenz). Wofür: Schallausbreitung über Schnee: Dämpfung im winterlichen Wald.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1121/1.1328793; OpenAlex https://openalex.org/W2006741511.
  Anmerkung: Steckbrief albert-2001-schneedecke-schall beruht nur auf der Zusammenfassung.
  Suche: `"Acoustic waveform inversion with application to seasonal snow covers" Albert 2001` · Kennung: `albert-2001-schneedecke-schall`
- **Bolin, Karl (2009):** Prediction Method for Wind-Induced Vegetation Noise. *Acta Acustica united with Acustica* 95(4): 607-619.
  DOI [10.3813/aaa.918189](<https://doi.org/10.3813/aaa.918189>) · ISSN 1610-1928 · Fundort <https://doi.org/10.3813/aaa.918189>
  Hindernis: Bezahlschranke (Acta Acustica united with Acustica (Ingenta), nur über Lizenz). Wofür: Windrauschen der Vegetation: Vorhersagemodell für Laub- und Nadelbäume.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.3813/aaa.918189; OpenAlex https://openalex.org/W1987866364.
  Anmerkung: Bisherige Angabe nur „Bolin (2009): Acta Acustica“. Inhaltlich verwandt mit der bereits ausgewerteten Lizentiatsarbeit (Steckbrief bolin-2006-vegetationsgeraeusch-wind, dort „Aufsatz A“).
  Suche: `"Prediction Method for Wind-Induced Vegetation Noise" Bolin 2009` · Kennung: `bolin-2009-vegetationsgeraeusch-wind`
- **Bruni, Adrianna; Mennill, Daniel J.; Foote, Jennifer R. (2014):** Dawn chorus start time variation in a temperate bird community: relationships with seasonality, weather, and ambient light. *Journal of Ornithology* 155(4): 877-890.
  DOI [10.1007/s10336-014-1071-7](<https://doi.org/10.1007/s10336-014-1071-7>) · ISSN 2193-7192 · Fundort <https://doi.org/10.1007/s10336-014-1071-7>
  Hindernis: Bezahlschranke (Springer, nur über Lizenz). Wofür: Morgenchor: Licht und Gesangsbeginn der Waldvögel.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10336-014-1071-7; OpenAlex https://openalex.org/W2030407035.
  Suche: `"Dawn chorus start time variation in a temperate bird community: relationships with seasonality, weather, and ambient light" Bruni 2014` · Kennung: `bruni-2014-morgenchor-beginn`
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
  Anmerkung: Mehrbändiges Werk, erschienen 1966–1997 (Register 1998); einzelne Bände mit Mitherausgebern (u. a. K. M. Bauer, E. Bezzel) und in Neuauflagen bei AULA (z. B. Bd. 6 3. Aufl. 1999). Für Gesang und Tagesgang der Singvögel sind die Bände 10–14 (Passeriformes) maßgeblich. Vollständige Fassung auch als CD-ROM (Wiebelsheim: Vogelzug-Verlag 2004, ISBN 978-3-923527-00-7, DNB 970797761). Jahr null, weil laufend über 31 Jahre erschienen; Bandliste nicht einzeln geprüft.
  Suche: `"Handbuch der Vögel Mitteleuropas" Glutz von Blotzheim Aula-Verlag` · Kennung: `glutz-von-blotzheim-1966-handbuch-voegel-mitteleuropas`
- **Köhler, Günter (2001):** Fauna der Heuschrecken (Ensifera et Caelifera) des Freistaates Thüringen. Thüringer Landesanstalt für Umwelt und Geologie (TLUG), Abteilung Ökologie und Naturschutz. Jena: Thüringer Landesanstalt für Umwelt und Geologie. (Naturschutzreport H. 17).
  DNB <https://d-nb.info/964389959>
  Hindernis: nur gedruckt (Schriftenreihe der Landesanstalt, Bibliothek oder antiquarisch). Wofür: Heuschrecken Thüringens: Arten, Verbreitung und Phänologie für die Klangkulisse.
  Nachweis: teilweise bestätigt – DNB https://d-nb.info/964389959.
  Anmerkung: Bisheriger Kurztitel „Die Heuschrecken Thüringens“. Titel, Jahr, Reihe und Umfang (378 S.) laut DNB; der DNB-Datensatz nennt nur die Redaktion (A. Nöllert u. a.), die Verfasserschaft von G. Köhler ist nicht am Datensatz bestätigt.
  Suche: `"Fauna der Heuschrecken (Ensifera et Caelifera) des Freistaates Thüringen" Naturschutzreport 17` · Kennung: `koehler-2001-heuschrecken-thueringen`
- **Pijanowski, Bryan C.; Villanueva-Rivera, Luis J.; Dumyahn, Sarah L.; Farina, Almo; Krause, Bernie L.; Napoletano, Brian M.; Gage, Stuart H.; Pieretti, Nadia (2011):** Soundscape Ecology: The Science of Sound in the Landscape. *BioScience* 61(3): 203-216.
  DOI [10.1525/bio.2011.61.3.6](<https://doi.org/10.1525/bio.2011.61.3.6>) · ISSN 1525-3244 · Fundort <https://doi.org/10.1525/bio.2011.61.3.6>
  Hindernis: Bezahlschranke (Oxford University Press, nur über Lizenz). Wofür: Akustische Indizes und passives akustisches Monitoring: Aussagekraft.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1525/bio.2011.61.3.6; OpenAlex https://openalex.org/W2136738044.
  Suche: `"Soundscape Ecology: The Science of Sound in the Landscape" Pijanowski 2011` · Kennung: `pijanowski-2011-soundscape-ecology`
- **Scheer, Georg (1952):** Beobachtungen und Untersuchungen über die Abhängigkeit des Frühgesanges der Vögel von inneren und äusseren Faktoren. Würzburg-Versbach: Bruns. (Biologische Abhandlungen H. 3/4).
  DNB <https://d-nb.info/454318510>
  Hindernis: nur gedruckt (Schriftenreihe von 1952, nur in Bibliotheken). Wofür: Morgenchor: Licht und Gesangsbeginn der Waldvögel (Helligkeitsschwellen je Art).
  Nachweis: verifiziert – DNB https://d-nb.info/454318510.
  Anmerkung: 68 S. Die Angabe „Scheer (1951/52)“ umfasst vermutlich auch die vorläufige Mitteilung Scheer, G. (1951), Die Vogelwarte 16: 13–15, zur Zeitdifferenz zwischen Erwachen und Gesangsbeginn (frei bei Zobodat: https://www.zobodat.at/pdf/Vogelwarte_16_1951_0013-0015.pdf) und die zugrunde liegende Darmstädter Dissertation „Der Frühgesang der Vögel in seiner Abhängigkeit von äusseren und inneren Faktoren“ (1952, Maschinenschrift, DNB https://d-nb.info/480269351).
  Suche: `Scheer "Abhängigkeit des Frühgesanges der Vögel" Biologische Abhandlungen 1952` · Kennung: `scheer-1952-fruehgesang`
- **Shannon, Graeme; McKenna, Megan F.; Angeloni, Lisa M.; Crooks, Kevin R.; Fristrup, Kurt M.; Brown, Emma; Warner, Katy A.; Nelson, Misty D.; White, Cecilia; Briggs, Jessica; McFarland, Scott; Wittemyer, George (2015):** A synthesis of two decades of research documenting the effects of noise on wildlife. *Biological Reviews* 91(4): 982-1005.
  DOI [10.1111/brv.12207](<https://doi.org/10.1111/brv.12207>) · ISSN 1464-7931 · PMID 26118691 · Fundort <https://doi.org/10.1111/brv.12207>
  Hindernis: Bezahlschranke (Wiley, nur über Lizenz). Wofür: Wirkung von Lärm auf Wildtiere (Übersicht).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/brv.12207; OpenAlex https://openalex.org/W1570829024.
  Anmerkung: Steckbrief shannon-2016-laerm-wildtiere beruht nur auf der Zusammenfassung.
  Suche: `"A synthesis of two decades of research documenting the effects of noise on wildlife" Shannon 2015` · Kennung: `shannon-2016-laerm-wildtiere`
- **Sueur, Jérôme; Farina, Almo; Gasc, Amandine; Pieretti, Nadia; Pavoine, Sandrine (2014):** Acoustic Indices for Biodiversity Assessment and Landscape Investigation. *Acta Acustica united with Acustica* 100(4): 772-781.
  DOI [10.3813/aaa.918757](<https://doi.org/10.3813/aaa.918757>) · ISSN 1610-1928 · Fundort <https://doi.org/10.3813/aaa.918757>
  Hindernis: Bezahlschranke (Acta Acustica united with Acustica (Ingenta), nur über Lizenz). Wofür: Akustische Indizes und passives akustisches Monitoring: Aussagekraft.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.3813/aaa.918757; OpenAlex https://openalex.org/W2327432707.
  Suche: `"Acoustic Indices for Biodiversity Assessment and Landscape Investigation" Sueur 2014` · Kennung: `sueur-2014-akustische-indizes`
- **Vellinga, Willem-Pier; Planqué, Robert; Pieterse, S.; Jongsma, J. (2017):** www.xeno-canto.org: a decade on. *Neotropical Birding* 21: 40–47.
  Hindernis: Zugang ungeklärt (Mitgliederzeitschrift des Neotropical Bird Club; freie Fassung nicht gefunden). Wofür: Geschichte, Umfang und Nutzungsbedingungen der Tonsammlung xeno-canto.
  Nachweis: teilweise bestätigt – Literaturangabe im GBIF-Datensatz „Xeno-canto – Bird sounds from around the world“ https://api.gbif.org/v1/dataset/b1047888-ae52-4179-9dd5-5448ea342a24.
  Anmerkung: Nur als Literaturangabe belegt, Inhaltsverzeichnis nicht geprüft. Vornamen der Mitautoren nicht ermittelt; „B. Planqué“ = Robert (Bob) Planqué. Neotropical Bird Club stellt ältere Hefte teils als PDF online (neotropicalbirdclub.org).
  Suche: `"www.xeno-canto.org: a decade on" Neotropical Birding 21` · Kennung: `vellinga-2017-xeno-canto-decade`

## 9. Arten, Totholz, Naturschutz und Rewilding

- **Birks, H. J. B. (2005):** Mind the gap: how open were European primeval forests? *Trends in Ecology & Evolution* 20(4): 154–156.
  DOI [10.1016/j.tree.2005.02.001](<https://doi.org/10.1016/j.tree.2005.02.001>) · ISSN 0169-5347 · Fundort <https://doi.org/10.1016/j.tree.2005.02.001>
  Hindernis: Bezahlschranke (Elsevier, nur über Lizenz). Wofür: Gegenposition zur Großherbivoren-Hypothese (Pollenbefunde).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.tree.2005.02.001.
  Suche: `"Mind the gap: how open were European primeval forests?" Birks 2005` · Kennung: `birks-2005-mind-the-gap`
- **Budde, S.; Schmidt, W. (2005):** Impact of introduced Pseudotsuga menziesii (Douglas fir) on understory vegetation: a comparison with native Fagus sylvatica (European Beech) and Pinus sylvestris (Scots Pine) forests. In: Nentwig, Wolfgang (Hrsg.): *Biological invasions: from ecology to control*. Berlin, NEOBIOTA (Neobiota Vol. 6), S. 79–88.
  Hindernis: nur gedruckt (Tagungsband; Bibliothek oder Fernleihe). Wofür: Beleg, dass Douglasienbestände keine geringere Pflanzenvielfalt aufweisen als Buchenwälder und Kiefernforsten.
  Nachweis: teilweise bestätigt – Literaturverzeichnis BfN-Skripten 352 https://epflicht.ulb.uni-bonn.de/download/pdf/134319; Band in der DNB https://d-nb.info/975298836.
  Anmerkung: Aufsatztitel und Seiten nur sekundär belegt; Band (Nentwig u. a. Hrsg., 195 S.) in der DNB bestätigt. Vornamen nicht ermittelt.
  Suche: `"Impact of introduced Pseudotsuga menziesii" "understory vegetation" Budde Schmidt 2005 Neobiota 6` · Kennung: `budde-2005-douglasie-bodenvegetation`
- **Bässler, Claus; Müller, Jörg (2010):** Importance of natural disturbance for recovery of the rare polypore Antrodiella citrinella Niemelä & Ryvarden. *Fungal Biology* 114(1): 129–133.
  DOI [10.1016/j.funbio.2009.11.001](<https://doi.org/10.1016/j.funbio.2009.11.001>) · ISSN 1878-6146 · Fundort <https://doi.org/10.1016/j.funbio.2009.11.001>
  Hindernis: Bezahlschranke (Elsevier, nur über Lizenz). Wofür: Totholz-Schwelle des Porlings Antrodiella citrinella.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.funbio.2009.11.001.
  Anmerkung: Titel bisher nur als „Arbeit zu Antrodiella citrinella“ angegeben; Fundstelle stimmt.
  Suche: `"Importance of natural disturbance for recovery of the rare polypore Antrodiella citrinella" Bässler Müller 2010` · Kennung: `baessler-2010-antrodiella-citrinella`
- **Courbaud, Benoit; Larrieu, Laurent; Kozak, Daniel; Kraus, Daniel; Lachat, Thibault; Ladet, Sylvie; Müller, Jörg; Paillet, Yoan; Sagheb-Talebi, Khosro; Schuck, Andreas; Stillhard, Jonas; Svoboda, Miroslav; Zudin, Sergey (2022):** Factors influencing the rate of formation of tree-related microhabitats and implications for biodiversity conservation and forest management. *Journal of Applied Ecology* 59(2): 492–503.
  DOI [10.1111/1365-2664.14068](<https://doi.org/10.1111/1365-2664.14068>) · ISSN 0021-8901 · Fundort <https://doi.org/10.1111/1365-2664.14068>
  Hindernis: Bezahlschranke (Wiley, laut Crossref keine offene Lizenz). Wofür: Bildungsraten der Mikrohabitate je Baumart und Durchmesser.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/1365-2664.14068.
  Suche: `"Factors influencing the rate of formation of tree-related microhabitats" Courbaud 2022` · Kennung: `courbaud-2022-mikrohabitat-bildungsraten`
- **Eckelt, Andreas; Müller, Jörg; Bense, Ulrich; Brustel, Hervé; Bußler, Heinz; Chittaro, Yannick; Cizek, Lukas; Frei, Adrienne; Holzer, Erwin; Kadej, Marcin; Kahlen, Manfred; Köhler, Frank; Möller, Georg; Mühle, Hans; Sanchez, Andreas; Schaffrath, Ulrich; Schmidl, Jürgen; Smolis, Adrian; Szallies, Alexander; Németh, Tamás; Wurst, Claus; Thorn, Simon; Christensen, Rune Haubo Bojesen; Seibold, Sebastian (2018):** “Primeval forest relict beetles” of Central Europe: a set of 168 umbrella species for the protection of primeval forest remnants. *Journal of Insect Conservation* 22(1): 15–28.
  DOI [10.1007/s10841-017-0028-6](<https://doi.org/10.1007/s10841-017-0028-6>) · ISSN 1366-638X · Fundort <https://doi.org/10.1007/s10841-017-0028-6>
  Hindernis: Bezahlschranke (Springer, nur über Lizenz). Wofür: aktuelle Liste der Urwaldreliktarten (ersetzt die Liste von 2005).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10841-017-0028-6.
  Anmerkung: Online 2017, Heft 2018.
  Suche: `"Primeval forest relict beetles" of Central Europe 168 umbrella species Eckelt 2018` · Kennung: `eckelt-2018-urwaldreliktkaefer`
- **Ellenberg, Heinz; Weber, Heinrich E.; Düll, Ruprecht; Wirth, Volkmar; Werner, Willy (2001):** Zeigerwerte von Pflanzen in Mitteleuropa. 3. Auflage. Göttingen: Goltze. (Scripta Geobotanica 18).
  Hindernis: nur gedruckt (Buch, antiquarisch oder Bibliothek). Wofür: Zeigerwerte (Licht, Feuchte, Reaktion, Stickstoff) der Waldpflanzen.
  Nachweis: teilweise bestätigt – DNB https://d-nb.info/941520161 (Ausgabe 1991) und https://d-nb.info/941552187 (2., verb. u. erw. Aufl. 1992).
  Anmerkung: Werk und Reihe in der DNB belegt (1991: 248 S.; 1992: „2., verb. und erw. Aufl.“, ISBN 978-3-88452-518-0). Eine Ausgabe 2001 (3., durchgesehene Auflage) ist in der DNB nicht nachgewiesen; Jahr und Auflage nach bisheriger Angabe, Mitautoren nach Inhaltsverzeichnis der Ausgabe 1991 laut Websuche. Jede Ausgabe ab 1991 ist inhaltlich brauchbar.
  Suche: `"Zeigerwerte von Pflanzen in Mitteleuropa" Ellenberg Scripta Geobotanica 18` · Kennung: `ellenberg-2001-zeigerwerte`
- **Fischer, Markus; Bossdorf, Oliver; Gockel, Sonja; Hänsel, Falk; Hemp, Andreas; Hessenmöller, Dominik; Korte, Gunnar; Nieschulze, Jens; Pfeiffer, Simone; Prati, Daniel; Renner, Swen; Schöning, Ingo; Schumacher, Uta; Wells, Konstans; Buscot, François; Kalko, Elisabeth K. V.; Linsenmair, Karl Eduard; Schulze, Ernst-Detlef; Weisser, Wolfgang W. (2010):** Implementing large-scale and long-term functional biodiversity research: The Biodiversity Exploratories. *Basic and Applied Ecology* 11(6): 473–485.
  DOI [10.1016/j.baae.2010.07.009](<https://doi.org/10.1016/j.baae.2010.07.009>) · ISSN 1439-1791 · Fundort <https://doi.org/10.1016/j.baae.2010.07.009>
  Hindernis: Bezahlschranke (Elsevier, nur über Lizenz). Wofür: Aufbau der Biodiversitäts-Exploratorien (Hainich-Dün).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.baae.2010.07.009.
  Suche: `"Implementing large-scale and long-term functional biodiversity research" Fischer 2010` · Kennung: `fischer-2010-biodiversitaets-exploratorien`
- **Frischbier, Nico (2013):** Frischbier et al. (2013) – Arbeit zur Fläche des Lebensraumtyps 9410 in Thüringen (Arbeitstitel).
  Hindernis: Zugang ungeklärt. Wofür: Fläche des FFH-Lebensraumtyps 9410 (montane Fichtenwälder) in Thüringen (479 ha).
  Nachweis: unbestätigt.
  Anmerkung: Nur als Zitat belegt: Arenhövel, Frischbier, Geißler (2017), LWF Wissen 80, S. 82 („Der Lebensraumtyp 9410 – Vaccinio Piceetum … auf 479 ha … (Frischbier et al. 2013)“); vollständige Angabe steht im Literaturverzeichnis dieses Beitrags. Gesucht in Crossref und per Websuche ohne Treffer. Vorname Nico nach dem zitierenden Beitrag angenommen.
  Suche: `Frischbier 2013 Thüringen Fichte Vaccinio-Piceetum 9410` · Kennung: `frischbier-2013-lrt-9410-thueringen`
- **Glaser, Frank Felix; Hauke, Ulf (2004):** Historisch alte Waldstandorte und Hudewälder in Deutschland: Ergebnisse bundesweiter Auswertungen. Bundesamt für Naturschutz. Münster: BfN-Schriftenvertrieb im Landwirtschaftsverlag. (Angewandte Landschaftsökologie, H. 61).
  ISBN 3-7843-3736-8 · DNB <https://d-nb.info/972826610>
  Hindernis: nur gedruckt (gedruckte BfN-Reihe; keine freie Volltextfassung gefunden). Wofür: bundesweite Hutewaldfläche 2004 je Land als Ausgangswert für Hutewald-Szenarien; Abgleich der im Video zitierten Zahl.
  Nachweis: verifiziert – DNB https://d-nb.info/972826610.
  Anmerkung: Zahlen bisher nur sekundär über den DBU-Endbericht (wolbeck-2025-dbu-hutewaelder, PDF-S. 4–5, 17).
  Suche: `"Historisch alte Waldstandorte und Hudewälder in Deutschland" Glaser Hauke 2004 Angewandte Landschaftsökologie 61` · Kennung: `glaser-hauke-2004-hudewaelder`
- **Larrieu, Laurent; Cabanettes, Alain (2012):** Species, live status, and diameter are important tree features for diversity and abundance of tree microhabitats in subnatural montane beech–fir forests. *Canadian Journal of Forest Research* 42(8): 1433–1445.
  DOI [10.1139/x2012-077](<https://doi.org/10.1139/x2012-077>) · ISSN 0045-5067 · Fundort <https://doi.org/10.1139/x2012-077>
  Hindernis: Bezahlschranke (Canadian Science Publishing, nur über Lizenz). Wofür: Mikrohabitate nach Baumart, Vitalität und Durchmesser; Empfehlung zu Habitatbaumflächen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1139/x2012-077.
  Suche: `"Species, live status, and diameter are important tree features" Larrieu Cabanettes 2012` · Kennung: `larrieu-2012-mikrohabitate-buche-tanne`
- **Larrieu, Laurent; Paillet, Yoan; Winter, Susanne; Bütler, Rita; Kraus, Daniel; Krumm, Frank; Lachat, Thibault; Michel, Alexa K.; Regnery, Baptiste; Vandekerkhove, Kris (2018):** Tree related microhabitats in temperate and Mediterranean European forests: A hierarchical typology for inventory standardization. *Ecological Indicators* 84: 194–207.
  DOI [10.1016/j.ecolind.2017.08.051](<https://doi.org/10.1016/j.ecolind.2017.08.051>) · ISSN 1470-160X · Fundort <https://doi.org/10.1016/j.ecolind.2017.08.051>
  Hindernis: Bezahlschranke (Elsevier, nur über Lizenz). Wofür: Typologie der Baummikrohabitate (bisher nur über den WSL-Taschenführer).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.ecolind.2017.08.051.
  Suche: `"Tree related microhabitats in temperate and Mediterranean European forests" Larrieu 2018` · Kennung: `larrieu-2018-mikrohabitat-typologie`
- **Lux, Andreas; Baierle, Heinz Ullrich; Boddenberg, Jürgen; Fritzlar, Frank; Rothgänger, Anke; Uthleb, Heiko; Westhus, Werner (2014):** Der Erhaltungszustand der Arten und Lebensraumtypen der Fauna-Flora-Habitat-Richtlinie in Thüringen 2007 bis 2012. *Landschaftspflege und Naturschutz in Thüringen* 51(2): 51–66.
  ISSN 0323-8253
  Hindernis: nur gedruckt (Heft des TLUBN; frei nur Leseprobe S. 51–54). Wofür: Erhaltungszustand und Flächen der Wald-Lebensraumtypen in Thüringen (Einzelergebnisse).
  Nachweis: teilweise bestätigt – Leseprobe (NABU Gera-Greiz) https://nabu-gera-greiz.de/media/pages/aktuelles/landschaftspflege-und-naturschutz-in-thuringen-2-2014-erschienen/43c0b6fdf6-1606125332/140812-leseprobe.pdf; ISSN der Zeitschrift laut DNB.
  Anmerkung: Steckbrief lux-2014-ehz-ffh-thueringen beruht nur auf der Leseprobe (S. 51–54). Endseite 66 nach Steckbrief, nicht am Heft bestätigt.
  Suche: `"Der Erhaltungszustand der Arten und Lebensraumtypen der Fauna-Flora-Habitat-Richtlinie in Thüringen 2007 bis 2012" Lux 2014` · Kennung: `lux-2014-ehz-ffh-thueringen`
- **Meschede, Angelika; Heller, Klaus-Gerhard (2000):** Ökologie und Schutz von Fledermäusen in Wäldern unter besonderer Berücksichtigung wandernder Arten: Teil 1. Deutscher Verband für Landschaftspflege e. V. im Auftrag des Bundesamtes für Naturschutz. Münster: BfN-Schriftenvertrieb im Landwirtschaftsverlag. (Schriftenreihe für Landschaftspflege und Naturschutz, H. 66).
  ISBN 978-3-7843-3605-3 · DNB <https://d-nb.info/960481710>
  Hindernis: nur gedruckt (BfN-Schriftenreihe, 374 S.). Wofür: Herleitung des Zielwerts Baumhöhlen/Höhlenbäume je ha für Waldfledermäuse.
  Nachweis: verifiziert – DNB https://d-nb.info/960481710.
  Anmerkung: Unter Mitarbeit von Rudolf Leitl. Das Praxisheft (dvl-2001-fledermaeuse-im-wald) ist bereits ausgewertet, enthält aber die Herleitung nicht. Teil II erschien 2002 als Heft 71 (DNB 96509684X).
  Suche: `"Ökologie und Schutz von Fledermäusen in Wäldern" Meschede Heller 2000 Heft 66` · Kennung: `meschede-2000-fledermaeuse-waelder`
- **Moning, Christoph; Müller, Jörg (2008):** Environmental key factors and their thresholds for the avifauna of temperate montane forests. *Forest Ecology and Management* 256(5): 1198–1208.
  DOI [10.1016/j.foreco.2008.06.018](<https://doi.org/10.1016/j.foreco.2008.06.018>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2008.06.018>
  Hindernis: Bezahlschranke (Elsevier, nur über Lizenz). Wofür: Totholz-Schwellen für Höhlenbrüter (141 m³/ha).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2008.06.018.
  Anmerkung: Bisheriger Sammelpunkt (2008; 2009) aufgeteilt. Deutschsprachiger DBU-Bericht moning-mueller-2010-schluesselwerte-bergmischwald ist bereits ausgewertet.
  Suche: `"Environmental key factors and their thresholds for the avifauna of temperate montane forests" Moning Müller 2008` · Kennung: `moning-2008-schwellen-avifauna`
- **Moning, Christoph; Müller, Jörg (2009):** Critical forest age thresholds for the diversity of lichens, molluscs and birds in beech (Fagus sylvatica L.) dominated forests. *Ecological Indicators* 9(5): 922–932.
  DOI [10.1016/j.ecolind.2008.11.002](<https://doi.org/10.1016/j.ecolind.2008.11.002>) · ISSN 1470-160X · Fundort <https://doi.org/10.1016/j.ecolind.2008.11.002>
  Hindernis: Bezahlschranke (Elsevier, nur über Lizenz). Wofür: kritische Bestandesalter für Flechten, Mollusken und Vögel in Buchenwäldern.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.ecolind.2008.11.002.
  Suche: `"Critical forest age thresholds for the diversity of lichens, molluscs and birds" Moning Müller 2009` · Kennung: `moning-2009-bestandesalter-buche`
- **Müller, Jörg; Bütler, Rita (2010):** A review of habitat thresholds for dead wood: a baseline for management recommendations in European forests. *European Journal of Forest Research* 129(6): 981–992.
  DOI [10.1007/s10342-010-0400-5](<https://doi.org/10.1007/s10342-010-0400-5>) · ISSN 1612-4669 · Fundort <https://doi.org/10.1007/s10342-010-0400-5>
  Hindernis: Bezahlschranke (Springer, nur über Lizenz). Wofür: Grundlage der Totholz-Schwellenwerte.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10342-010-0400-5.
  Anmerkung: Im Wissensbestand bisher nur indirekt über kraus-krumm-2013-integrative-ansaetze ausgewertet.
  Suche: `"A review of habitat thresholds for dead wood" Müller Bütler 2010` · Kennung: `mueller-2010-totholz-schwellen`
- **Müller, Jörg; Hothorn, Torsten; Yuan, Ye; Seibold, Sebastian; Mitesser, Oliver; Rothacher, Julia; Freund, Julia; Wild, Clara; Wolz, Marina; Menzel, Annette (2024):** Weather explains the decline and rise of insect biomass over 34 years. *Nature* 628(8007): 349–354.
  DOI [10.1038/s41586-023-06402-z](<https://doi.org/10.1038/s41586-023-06402-z>) · ISSN 0028-0836 · Fundort <https://doi.org/10.1038/s41586-023-06402-z>
  Hindernis: Bezahlschranke (Nature, nur über Lizenz). Wofür: Gegenposition zur Ursache des Insektenrückgangs (Wetter statt Landnutzung).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1038/s41586-023-06402-z.
  Anmerkung: Bisher als „Müller u. a. (2023)“ geführt: online 2023, Heft 2024. Zuordnung über die Angabe Nature 628: 349–354 im Wissensbestand.
  Suche: `"Weather explains the decline and rise of insect biomass over 34 years" Müller 2024` · Kennung: `mueller-2024-insektenbiomasse-wetter`
- **N. N. (2010):** Gassner u. a. (2010) – Arbeitstitel, Werk nicht ermittelt.
  Hindernis: Zugang ungeklärt. Wofür: Fledermäuse, Mikrohabitate oder Totholzvorräte (genauer Zweck unklar).
  Nachweis: unbestätigt.
  Anmerkung: Gesucht in Crossref (Gassner 2010 dead wood/bats; Gossner 2010), DNB (per=Gassner, jhr=2010) und Websuche. Kein passender Fachartikel. Mögliche Kandidaten: Gassner, Erich; Heugel, Michael (2010): Das neue Naturschutzrecht. München: Beck (DNB 997692774) – falls Artenschutzrecht für Höhlenbäume gemeint; oder Schreibfehler für Gossner (Martin M. Gossner, Totholzkäfer).
  Suche: `Gassner 2010 Totholz OR Habitatbäume OR Fledermäuse` · Kennung: `gassner-2010-arbeitstitel`
- **Naturstiftung David (Projektträger Naturschutzgroßprojekt Hohe Schrecke) (o. J.):** Pflege- und Entwicklungsplan für das Naturschutzgroßprojekt Hohe Schrecke, mit Fachgutachten zu Holzkäfern und Fledermäusen.
  Hindernis: Zugang ungeklärt (Projektzeitung nennt einen rund dreihundertseitigen Plan nach dreijährigen Arterhebungen; keine Veröffentlichung gefunden). Wofür: Artenlisten (Urwaldreliktarten, Fledermäuse), waldbauliche Eckpunkte und Ausgleichsregeln der Hohen Schrecke als Thüringer Fallbeispiel.
  Nachweis: teilweise bestätigt – Hohe Schrecke Journal Nr. 10, PDF-S. 2 https://www.naturstiftung-david.de/fileadmin/Medien/Downloads/Hohe_Schrecke/HS_Journal/Schrecke-Journal_10.pdf.
  Anmerkung: Anfrage beim Projektbüro wäre der Weg; die Evaluation des Bundes ist ebenfalls nicht gelesen.
  Suche: `Pflege- und Entwicklungsplan Hohe Schrecke Naturschutzgroßprojekt PEPL Naturstiftung David` · Kennung: `naturstiftung-david-pepl-hohe-schrecke`
- **Paillet, Yoan; Bergès, Laurent; Hjältén, Joakim; Ódor, Péter; Avon, Catherine; Bernhardt-Römermann, Markus (2010):** Biodiversity Differences between Managed and Unmanaged Forests: Meta-Analysis of Species Richness in Europe. *Conservation Biology* 24(1): 101–112.
  DOI [10.1111/j.1523-1739.2009.01399.x](<https://doi.org/10.1111/j.1523-1739.2009.01399.x>) · ISSN 0888-8892
  Hindernis: Bezahlschranke (Die von OpenAlex genannte freie Fassung (Universität Debrecen) ist nur die spätere Erwiderung auf Halme u. a., nicht die Metaanalyse). Wofür: Artenzahlen genutzter und ungenutzter Wälder nach Organismengruppe und Zeit seit Nutzungsaufgabe; Prüfung der Aussage „stillgelegte Buchenwälder werden artenarm“ (FC-W08).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/j.1523-1739.2009.01399.x.
  Anmerkung: Weitere Autoren laut Crossref (u. a. Bijlsma, De Bruyn, Fuhr, Grandin, Kanka, Lundin) hier gekürzt.
  Suche: `"Biodiversity Differences between Managed and Unmanaged Forests" Paillet 2010 Conservation Biology` · Kennung: `paillet-2010-metaanalyse-genutzt-ungenutzt`
- **Scherzinger, Wolfgang (1996):** Naturschutz im Wald: Qualitätsziele einer dynamischen Waldentwicklung. Stuttgart: Ulmer. (Praktischer Naturschutz).
  ISBN 978-3-8001-3356-7 · DNB <https://d-nb.info/946155127>
  Hindernis: nur gedruckt (nur gedruckt (447 S.); Bibliothek, Fernleihe oder Antiquariat). Wofür: Grundlagenwerk zu Prozessschutz und dynamischen Naturschutzzielen im Wald.
  Nachweis: verifiziert – DNB https://d-nb.info/946155127.
  Suche: `"Naturschutz im Wald" Scherzinger 1996 Ulmer ISBN 9783800133567` · Kennung: `scherzinger-1996-naturschutz-im-wald`
- **Seibold, Sebastian; Bässler, Claus; Brandl, Roland; Büche, Boris; Szallies, Alexander; Thorn, Simon; Ulyshen, Michael D.; Müller, Jörg (2016):** Microclimate and habitat heterogeneity as the major drivers of beetle diversity in dead wood. *Journal of Applied Ecology* 53(3): 934–943.
  DOI [10.1111/1365-2664.12607](<https://doi.org/10.1111/1365-2664.12607>) · ISSN 0021-8901 · Fundort <https://doi.org/10.1111/1365-2664.12607>
  Hindernis: Bezahlschranke (Wiley, nur über Lizenz). Wofür: Totholzqualität, Besonnung und Vielfalt holzbewohnender Käfer.
  Nachweis: teilweise bestätigt – Crossref https://api.crossref.org/works/10.1111/1365-2664.12607.
  Anmerkung: Bisher nur „Seibold u. a. (2016)“; Zuordnung zu dieser meistzitierten Totholz-Arbeit von 2016 ist eine Annahme. Bibliografische Angaben selbst verifiziert.
  Suche: `"Microclimate and habitat heterogeneity as the major drivers of beetle diversity in dead wood" Seibold 2016` · Kennung: `seibold-2016-mikroklima-totholzkaefer`
- **Seibold, Sebastian; Gossner, Martin M.; Simons, Nadja K.; Blüthgen, Nico; Müller, Jörg; Ambarlı, Didem; Ammer, Christian; Bauhus, Jürgen; Fischer, Markus; Habel, Jan C.; Linsenmair, Karl Eduard; Nauss, Thomas; Penone, Caterina; Prati, Daniel; Schall, Peter; Schulze, Ernst-Detlef; Vogt, Juliane; Wöllauer, Stephan; Weisser, Wolfgang W. (2019):** Arthropod decline in grasslands and forests is associated with landscape-level drivers. *Nature* 574(7780): 671–674.
  DOI [10.1038/s41586-019-1684-3](<https://doi.org/10.1038/s41586-019-1684-3>) · ISSN 0028-0836 · Fundort <https://doi.org/10.1038/s41586-019-1684-3>
  Hindernis: Bezahlschranke (Nature, nur über Lizenz). Wofür: Volltext zum Insektenrückgang in den Exploratorien (u. a. Hainich-Dün).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1038/s41586-019-1684-3.
  Anmerkung: Steckbrief seibold-2019-arthropodenrueckgang beruht nur auf der Zusammenfassung.
  Suche: `"Arthropod decline in grasslands and forests is associated with landscape-level drivers" Seibold 2019` · Kennung: `seibold-2019-arthropodenrueckgang`
- **Stringer, Andrew P.; Gaywood, Martin J. (2016):** The impacts of beavers Castor spp. on biodiversity and the ecological basis for their reintroduction to Scotland, UK. *Mammal Review* 46(4): 270–283.
  DOI [10.1111/mam.12068](<https://doi.org/10.1111/mam.12068>) · ISSN 0305-1838 · Fundort <https://doi.org/10.1111/mam.12068>
  Hindernis: Bezahlschranke (Wiley, nur über Lizenz). Wofür: Übersicht zur Wirkung des Bibers auf die Artenvielfalt.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/mam.12068.
  Suche: `"The impacts of beavers Castor spp. on biodiversity and the ecological basis for their reintroduction to Scotland, UK" Stringer 2016 doi:10.1111/mam.12068` · Kennung: `stringer-2016-biber-biodiversitaet`
- **Sturm, Knut (1993):** Prozeßschutz – ein Konzept für naturschutzgerechte Waldwirtschaft. *Zeitschrift für Ökologie und Naturschutz* 2: 181–192.
  Hindernis: nur gedruckt (Jahrgang 1993 nicht online; Bibliothek oder Fernleihe). Wofür: Herkunft des Begriffs Prozessschutz (Grundlage für „integrativer Prozessschutz“).
  Nachweis: teilweise bestätigt – Literaturverzeichnis der Waldnaturschutzkonzeption Baden-Württemberg, Handlungsfeld 6 https://mlr.baden-wuerttemberg.de/fileadmin/redaktion/m-mlr/intern/dateien/PDFs/Wald/wnks-3-hf6.pdf.
  Anmerkung: Nur sekundär belegt. Titelwortlaut uneinheitlich: Sekundärquelle nennt „Prozessschutz – ein Konzept für naturgerechte Waldwirtschaft“; vor Beschaffung am Heft prüfen. Vorname Knut nach weiterer Sekundärliteratur.
  Suche: `Sturm 1993 Prozeßschutz "Zeitschrift für Ökologie und Naturschutz" 2 181` · Kennung: `sturm-1993-prozessschutz`
- **Svenning, Jens-Christian (2002):** A review of natural vegetation openness in north-western Europe. *Biological Conservation* 104(2): 133–148.
  DOI [10.1016/S0006-3207(01)00162-8](<https://doi.org/10.1016/S0006-3207(01)00162-8>) · ISSN 0006-3207 · Fundort <https://doi.org/10.1016/S0006-3207(01)00162-8>
  Hindernis: Bezahlschranke (Elsevier, nur über Lizenz). Wofür: Gegenposition/Prüfung der Großherbivoren-Hypothese (Offenheit der Urlandschaft).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/s0006-3207(01)00162-8.
  Suche: `"A review of natural vegetation openness in north-western Europe" Svenning 2002` · Kennung: `svenning-2002-offenheit-vegetation`
- **Thiesmeier, Burkhard (2004):** Der Feuersalamander. 1. Auflage. Bielefeld: Laurenti. (Zeitschrift für Feldherpetologie, Supplement 4).
  ISBN 978-3-933066-21-3 · DNB <https://d-nb.info/992699223>
  Hindernis: nur gedruckt (Buch, Laurenti-Verlag). Wofür: Larvenzahl, Larvenzeit und Höchstalter des Feuersalamanders.
  Nachweis: verifiziert – DNB https://d-nb.info/992699223.
  Suche: `"Der Feuersalamander" Thiesmeier 2004 Laurenti` · Kennung: `thiesmeier-2004-feuersalamander`
- **ThüringenForst AöR (o. J.):** Raufußhühner in Thüringen – Jahresberichte zu den Artenschutzprojekten (ab Berichtsjahr 2017).
  Hindernis: nicht veröffentlicht (Folgeberichte nach 2016 öffentlich nicht auffindbar; Anfrage bei ThüringenForst). Wofür: Auerhuhnbestand und Auswilderung in Thüringen (aktuelle Jahre).
  Nachweis: teilweise bestätigt – Jahresbericht 2016 (ThüringenForst, 2017) https://nhz24.de/wp-content/uploads/2017/10/Auerhuhnbericht-2016_web.pdf.
  Anmerkung: Laufende Reihe, daher ohne Jahr. Der Jahresbericht 2016 ist bereits vollständig ausgewertet (thueringenforst-2017-raufusshuehner-jahresbericht-2016) und hier nicht mehr gesucht.
  Suche: `"Raufußhühner in Thüringen" Jahresbericht ThüringenForst Auerhuhn` · Kennung: `thueringenforst-laufend-raufusshuhnberichte`
- **Tree, Isabella (2018):** Wilding: The Return of Nature to a British Farm. London: Picador.
  ISBN 978-1-5098-0509-9
  Hindernis: nur gedruckt (Buch im Handel). Wofür: Erfahrungsbericht des Knepp-Rewilding-Projekts.
  Nachweis: verifiziert – Open Library https://openlibrary.org/isbn/9781509805099.
  Anmerkung: 365 S. Taschenbuch 2019 (Pan Macmillan, ISBN 978-1-5098-0510-5). Deutsche Ausgabe: „Wildes Land. Die Rückkehr der Natur auf unser Landgut“, DuMont, Köln 2022 (DNB https://d-nb.info/1245310534).
  Suche: `"Wilding" "Return of Nature to a British Farm" Isabella Tree 2018 Picador` · Kennung: `tree-2018-wilding`
- **Vera, Frans W. M. (2000):** Grazing Ecology and Forest History. CABI Publishing.
  DOI [10.1079/9780851994420.0000](<https://doi.org/10.1079/9780851994420.0000>) · ISBN 978-0-85199-442-0 · Fundort <https://doi.org/10.1079/9780851994420.0000>
  Hindernis: nur gedruckt (Buch bzw. CABI-E-Book nur über Lizenz). Wofür: Primärquelle der Großherbivoren-Hypothese.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1079/9780851994420.0000.
  Anmerkung: Crossref führt Vera als Herausgeber; tatsächlich Verfasser (Monografie).
  Suche: `"Grazing Ecology and Forest History" Vera 2000 CABI` · Kennung: `vera-2000-grazing-ecology`
- **Weigel, Andreas; Apfel, Wolfgang (2011):** Käfer im Nationalpark Hainich: eine Käferfauna unter besonderer Berücksichtigung der Holzkäfer (Insecta: Coleoptera); Thüringen (Unstrut-Hainich-Kreis, Wartburgkreis). Nationalpark-Verwaltung Hainich. Bad Langensalza: Nationalpark-Verwaltung Hainich. (Erforschen, Bd. 2).
  ISBN 978-3-9817221-1-6 · DNB <https://d-nb.info/1036608050>
  Hindernis: nur gedruckt (212 S., Bezug über die Nationalparkverwaltung). Wofür: vollständige Holzkäferliste des Nationalparks Hainich mit Rote-Liste-Status.
  Nachweis: verifiziert – DNB https://d-nb.info/1036608050.
  Suche: `"Käfer im Nationalpark Hainich" Weigel Apfel 2011 Erforschen 2` · Kennung: `weigel-2011-kaefer-hainich`
- **Winter, Susanne; Möller, Georg Christian (2008):** Microhabitats in lowland beech forests as monitoring tool for nature conservation. *Forest Ecology and Management* 255(3-4): 1251–1261.
  DOI [10.1016/j.foreco.2007.10.029](<https://doi.org/10.1016/j.foreco.2007.10.029>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2007.10.029>
  Hindernis: Bezahlschranke (Elsevier, nur über Lizenz). Wofür: Mikrohabitate in Tiefland-Buchenwäldern als Monitoringgröße.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2007.10.029.
  Suche: `"Microhabitats in lowland beech forests as monitoring tool for nature conservation" Winter Möller 2008` · Kennung: `winter-2008-mikrohabitate-buche`

## 10. Recht, Betrieb, Ökonomie und Holzernte

- **Bundesministerium der Finanzen (BMF) (2000):** Richtlinien für die Ermittlung und Prüfung des Verkehrswertes von Waldflächen und für Nebenentschädigungen (Waldwertermittlungsrichtlinien 2000 – WaldR 2000).
  Hindernis: Bezahlschranke (Beilage zum Bundesanzeiger Nr. 168; nur Bundesanzeiger-Archiv bzw. Datenbanken). Wofür: Bundesfassung der Waldwertermittlung (Verkehrswert, Nebenentschädigungen).
  Nachweis: teilweise bestätigt – NWB-Datenbank https://datenbank.nwb.de/Dokument/1344/.
  Anmerkung: Erlass vom 12.07.2000, veröffentlicht als Beilage zum Bundesanzeiger Nr. 168 (genaue Beilagennummer und Datum nicht bestätigt). Frei verfügbar ist die sächsische Landesfassung WaldwertR 2000 (Steckbrief smul-2000-waldwertr-sachsen).
  Suche: `"Waldwertermittlungsrichtlinien 2000" WaldR 2000 Bundesanzeiger 168 Beilage BMF 12.07.2000` · Kennung: `bmf-2000-waldr-2000`
- **Bundesministerium für Ernährung und Landwirtschaft (BMEL) (2023):** Referentenentwurf zur Änderung des Bundeswaldgesetzes (Fassung 2023).
  Hindernis: nicht veröffentlicht (nur inoffiziell bekannt gewordene Fassung, keine amtliche Veröffentlichung gefunden). Wofür: Entwicklung der geplanten Neufassung des Bundeswaldgesetzes.
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel („Neuordnung des Bundeswaldgesetzes“, Bearbeitungsstand November 2023). Ein Entwurf von 2023 wird in der Presse (Tagesspiegel Background, „Leak“) und im Schreiben des DStGB vom 22.02.2024 erwähnt; auf den Ministeriumsseiten ist nur der Entwurf vom 31.10.2024 veröffentlicht (ausgewertet, Steckbrief bmel-2024-refe-4-aend-bwaldg). Nur für die Vorgeschichte nötig, kein Vorrang.
  Suche: `Referentenentwurf Bundeswaldgesetz BMEL 2023 Entwurf Novelle` · Kennung: `bmel-2023-referentenentwurf-bwaldg`
- **Clemm, Hermann; Etzbach, Ernst; Faßbender, Hermann Josef; Messerschmidt, Burkhard; Schmidt-Räntsch, Johanna (Hrsg.) (o. J.):** Rechtshandbuch Vermögen und Investitionen in der ehemaligen DDR: RVI. München: C.H. Beck.
  DNB <https://d-nb.info/940512866>
  Hindernis: Bezahlschranke (Loseblatt (76. Erg.-Lfg., Rechtsstand April 2026), online über beck-online). Wofür: Kommentierung zu § 9 GBBerG (gesetzliche Leitungsrechte, Entschädigung).
  Nachweis: verifiziert – DNB https://d-nb.info/940512866.
  Anmerkung: Loseblattwerk seit 1991. Die bisherige Angabe „Zimmermann (Hrsg.)“ trifft nicht zu: Herausgeber sind laut DNB Clemm, Etzbach (DNB schreibt „Etzcach“), Faßbender, Messerschmidt und Schmidt-Räntsch; Zimmermann ist vermutlich Bearbeiter der Kommentierung zu § 9 GBBerG (nicht geprüft).
  Suche: `"Rechtshandbuch Vermögen und Investitionen in der ehemaligen DDR" § 9 GBBerG Beck Loseblatt` · Kennung: `clemm-laufend-rechtshandbuch-vermoegen-ddr`
- **Dienstbühl, Christian (2012):** Der Einsatz von „Wildkameras“ durch Privatpersonen: Zur Frage der datenschutzrechtlichen Zulässigkeit der Videoüberwachung im Wald. *Natur und Recht* 34(6): 395–400.
  DOI [10.1007/s10357-012-2276-2](<https://doi.org/10.1007/s10357-012-2276-2>) · ISSN 0172-1631 · Fundort <https://doi.org/10.1007/s10357-012-2276-2>
  Hindernis: Bezahlschranke (Springer, nur über Lizenz). Wofür: Datenschutzrechtliche Zulässigkeit von Wildkameras im Wald.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10357-012-2276-2.
  Anmerkung: Vorname bisher als „D.“ angegeben, richtig Christian. Derselbe Autor: „Anforderungen an den Einsatz von Wildkameras durch Privatpersonen“, Computer und Recht 35 (2019) 359–365, DOI 10.9785/cr-2019-350608.
  Suche: `"Der Einsatz von Wildkameras durch Privatpersonen" Dienstbühl Natur und Recht 2012` · Kennung: `dienstbuehl-2012-wildkameras`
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
- **DVGW Deutscher Verein des Gas- und Wasserfaches e. V. (2013):** DVGW GW 125 (M): Bäume, unterirdische Leitungen und Kanäle.
  Fundort <https://www.dinmedia.de/en/technical-rule/dvgw-gw-125/179282604>
  Hindernis: Bezahlschranke (kostenpflichtiges Regelwerk (DIN Media / DVGW)). Wofür: Abstände und Schutzstreifen zwischen Bäumen und Leitungen.
  Nachweis: teilweise bestätigt – DIN Media https://www.dinmedia.de/en/technical-rule/dvgw-gw-125/179282604.
  Anmerkung: Ausgabe 2013-02 (Merkblatt), inhaltsgleich mit DWA-M 162 und FGSV Nr. 939; Beiblatt GW 125-B1 (2016-03). Ob 2013-02 noch gültig ist, wurde nicht bestätigt.
  Suche: `DVGW GW 125 "Bäume, unterirdische Leitungen und Kanäle" 2013-02` · Kennung: `dvgw-2013-gw-125`
- **Edelmann (o. J.):** Trends in der Rechtsprechung zur Höhe der Entschädigung bei Leitungsdienstbarkeiten.
  Hindernis: Zugang ungeklärt. Wofür: Höhe der Entschädigung für Leitungsdienstbarkeiten auf Waldflächen.
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel aus der bisherigen Liste. Gesucht in Crossref (Edelmann Rechtsprechung Entschädigung Leitungsdienstbarkeiten), DNB (per=Edelmann and tit=Leitungsdienstbarkeiten; tit=Entschädigung and tit=Leitungsdienstbarkeiten) und Websuche (AUR, RdL): kein Treffer. Zeitschrift, Jahr und Vorname unbekannt; vermutlich nur in juris/beck-online nachweisbar.
  Suche: `Edelmann "Leitungsdienstbarkeiten" Entschädigung Rechtsprechung` · Kennung: `edelmann-laufend-entschaedigung-leitungsdienstbarkeiten`
- **Endres, Ewald (2022):** BWaldG Bundeswaldgesetz: Kommentar. 2., neu bearbeitete Auflage. Berlin: Erich Schmidt Verlag.
  ISBN 978-3-503-19432-2 · DNB <https://d-nb.info/1232937134> · Fundort <http://www.esv.info/978-3-503-19432-2>
  Hindernis: nur gedruckt (Buchhandel; E-Book (ISBN 978-3-503-19433-9) nur über Lizenz). Wofür: Kommentierung des Bundeswaldgesetzes (Betretungsrecht, Verkehrssicherung, Waldbegriff).
  Nachweis: verifiziert – DNB https://d-nb.info/1232937134.
  Anmerkung: 623 Seiten; E-Book-Ausgabe DNB https://d-nb.info/1247408612 (Jahr 2021).
  Suche: `"Bundeswaldgesetz" Kommentar Endres 2. Auflage Erich Schmidt 978-3-503-19432-2` · Kennung: `endres-2022-bwaldg-kommentar`
- **Forstliche Versuchs- und Forschungsanstalt Baden-Württemberg (FVA), Abteilung Waldnutzung (o. J.):** Untersuchung zu Unfallgeschehen und Sicherheitskultur in der Waldarbeit (Rolle der Führungskräfte), Titel nicht ermittelt.
  Hindernis: Zugang ungeklärt (Im Podcast der FVA erwähnt, Veröffentlichung nicht gefunden). Wofür: Unfallreihe ab etwa 2000 und Wirkung von Führungsentscheidungen auf das Unfallrisiko prüfen (FC-V28); Grundlage für eine Spielentscheidung „Sicherheit zuerst“.
  Nachweis: unbestätigt.
  Anmerkung: Herkunft: fva-bw-2025-astrein-21-arbeitssicherheit, 27:37–30:46.
  Suche: `FVA Arbeitssicherheit Waldarbeit Sicherheitskultur Führungskräfte Unfälle ForstBW Studie` · Kennung: `fva-bw-sicherheitskultur-waldarbeit-fuehrung`
- **Gebhard, Hugo (2008):** „Auf eigene Gefahr“ – Relevanz des §14 Abs. 1 Satz 3 Bundeswaldgesetz für die Verkehrssicherungspflicht im Wald. *Natur und Recht* 30(11): 754–764.
  DOI [10.1007/s10357-008-1566-1](<https://doi.org/10.1007/s10357-008-1566-1>) · ISSN 0172-1631 · Fundort <https://doi.org/10.1007/s10357-008-1566-1>
  Hindernis: Bezahlschranke (Springer, nur über Lizenz). Wofür: Verkehrssicherungspflicht im Wald und waldtypische Gefahren.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10357-008-1566-1.
  Anmerkung: Bisheriger Titel „Verkehrssicherungspflicht im Wald“ war ein Kurztitel. Ergänzend vom selben Autor: Natur und Recht 37 (2015) 361–374, DOI 10.1007/s10357-015-2838-1.
  Suche: `"Auf eigene Gefahr" Relevanz §14 Bundeswaldgesetz Verkehrssicherungspflicht Gebhard Natur und Recht 2008` · Kennung: `gebhard-2008-auf-eigene-gefahr`
- **Kaiser, B.; Sturm, K. (1999):** Betriebsvergleich Stadtwald Lübeck (Arbeitstitel).
  Hindernis: Zugang ungeklärt (Fundort und Veröffentlichungsform unbekannt). Wofür: Früher Wirtschaftlichkeitsvergleich des Lübecker Konzepts der naturnahen Waldnutzung.
  Nachweis: unbestätigt.
  Anmerkung: Nur mündlich in Videos genannt; weder in Crossref noch DNB noch per Websuche auffindbar. Titel ist ein Arbeitstitel; Vornamen nicht ermittelt.
  Suche: `Kaiser Sturm 1999 Betriebsvergleich Stadtwald Lübeck naturnahe Waldnutzung` · Kennung: `kaiser-1999-betriebsvergleich-luebeck`
- **Kallio, A. Maarit I.; Solberg, Birger (2018):** Leakage of forest harvest changes in a small open economy: case Norway. *Scandinavian Journal of Forest Research* 33(5): 502–510.
  DOI [10.1080/02827581.2018.1427787](<https://doi.org/10.1080/02827581.2018.1427787>) · ISSN 0282-7581 · Fundort <https://doi.org/10.1080/02827581.2018.1427787>
  Hindernis: Bezahlschranke (laut OpenAlex keine freie Fassung; Zugang über Bibliothek oder Fernleihe). Wofür: Leakage-Raten bei Einschlagsminderung (Verlagerung der Holzernte ins Ausland).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1080/02827581.2018.1427787.
  Suche: `"Leakage of forest harvest changes in a small open economy" Kallio Solberg 2018` · Kennung: `kallio-2018-leakage-norwegen`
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
- **Kuratorium für Technik und Bauwesen in der Landwirtschaft e. V. (KTBL), Darmstadt (o. J.):** KTBL-Daten zu Arbeitsverfahren und Maschinenkosten (Datensammlungen und Online-Anwendungen).
  Hindernis: Bezahlschranke (kostenpflichtige Datensammlungen bzw. Online-Anwendungen). Wofür: Kostensätze für Maschinen- und Erdarbeiten (u. a. Wasser- und Moormaßnahmen).
  Nachweis: unbestätigt.
  Anmerkung: Laufender Datenbestand, daher jahr null. Welche KTBL-Datensammlung gemeint ist, geht aus der bisherigen Angabe nicht hervor; nicht weiter geprüft.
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
- **Loewenheim, Ulrich; Leistner, Matthias; Ohly, Ansgar (Hrsg.) (2026):** Urheberrecht: Kommentar. Band 1: UrhG. 7., neu bearbeitete Auflage. München: C.H. Beck.
  ISBN 978-3-406-81251-4 · DNB <https://d-nb.info/1371734593>
  Hindernis: Bezahlschranke (gedruckt oder über beck-online (Lizenz)). Wofür: Tonträgerherstellerrecht (§ 85 UrhG) an Tier- und Naturaufnahmen.
  Nachweis: verifiziert – DNB https://d-nb.info/1371734593.
  Anmerkung: „Schricker/Loewenheim“; 7. Auflage des von Gerhard Schricker bis zur 3. Auflage herausgegebenen Werkes, XXVI, 3209 S. Benötigt wird die Kommentierung zu § 85 (Bearbeiter am Werk prüfen).
  Suche: `Schricker/Loewenheim Urheberrecht Kommentar 7. Auflage 2026 § 85 UrhG` · Kennung: `loewenheim-2026-urheberrecht-kommentar`
- **Lorenz, Martin; Elsasser, Peter (2018):** Arbeit zur Bewertung von Waldleistungen (Arbeitstitel).
  Hindernis: Zugang ungeklärt. Wofür: Kosten und Bewertung von Waldleistungen für das Betriebsmodell.
  Nachweis: unbestätigt.
  Anmerkung: In DNB (per=Elsasser and per=Lorenz), Crossref und DataCite keine Arbeit von 2018 gefunden. Nahe Kandidaten: Lorenz, Elsasser, Altenbrunn 2020, „Multitalent Wald: Rohholz als Ökosystemleistung“, Thünen à la carte 8-1 (doi 10.3220/CA1608114292000); Elsasser u. a. 2021, „Spatial Distribution of Forest Ecosystem Service Benefits in Germany“ (doi 10.14279/depositonce-11561). Laut Projektnotiz stammt der Punkt aus der Recherche „Betrieb und Menschen“, nicht aus Wasser/Moor.
  Suche: `Lorenz Elsasser 2018 Thünen Bewertung Waldleistungen` · Kennung: `lorenz-2018-elsasser-bewertung`
- **Moog, Martin (o. J.):** Bewertung von Wald und Waldwirtschaftsbetrieben.
  Hindernis: nur gedruckt. Wofür: Methoden der Waldbewertung.
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel. DNB (per=Moog, Martin; tit=Waldwirtschaftsbetrieben) ohne passenden Treffer; vermutlich ein Kapitel in einem Lehrbuch. Kandidaten von Martin Moog: „Bewertung von Wildschäden im Wald“ (Neumann-Neudamm 2008, ISBN 978-3-7888-1189-1, DNB 990418073) und Möhring/Moog „Modernes Forstmanagement“ (Vahlen 2025, ISBN 978-3-8006-5438-3, DNB 1115354825).
  Suche: `Moog "Bewertung von Wald" Waldwirtschaftsbetrieben` · Kennung: `moog-laufend-bewertung-wald`
- **Morat, Joachim; Forbrig, Andreas; Graupner, Jochen (1998):** Holzernteverfahren: Vergleichende Erhebung und Beurteilung der Holzernteverfahren in der Bundesrepublik Deutschland. Kuratorium für Waldarbeit und Forsttechnik e. V. (KWF). Groß-Umstadt: KWF. (KWF-Bericht Nr. 25).
  DNB <https://d-nb.info/955692172>
  Hindernis: nur gedruckt (KWF-Bericht, Bibliothek). Wofür: Vergleich der Holzernteverfahren (Leistung, Kosten, Pfleglichkeit).
  Nachweis: teilweise bestätigt – DNB https://d-nb.info/955692172.
  Anmerkung: Bisher als „Forbrig, A. (KWF) (2004)“ angegeben; in der DNB ist nur die Ausgabe 1998 (110 S.) mit Morat, Forbrig und Graupner nachgewiesen. Eine Fassung von 2004 wurde nicht gefunden; 2004 erschien der von Forbrig redigierte Tagungsführer zur 14. KWF-Tagung (DNB https://d-nb.info/977729990).
  Suche: `"Holzernteverfahren" vergleichende Erhebung Beurteilung Morat Forbrig Graupner KWF Bericht 25` · Kennung: `morat-1998-holzernteverfahren`
- **Möhring, Bernhard; Waldthausen, Albrecht von (2022):** Fortschreibung der Schadensbewertung der Extremwetterereignisse in der deutschen Forstwirtschaft unter Einbezug des Jahres 2021 (Arbeitstitel).
  Hindernis: Zugang ungeklärt. Wofür: Beleg der oft genannten rund 15 Mrd. € Kalamitätsschaden bis 2021 (FC-Q10, FC-Q11); Fortschreibung von moehring-2021-schadenssumme-hz.
  Nachweis: unbestätigt.
  Anmerkung: Nur als Zitat in einem Suchtreffer (openagrar, Abruf an Zugangsprüfung gescheitert) gesehen; Titel, Zeitschrift und Vorname des Zweitautors nicht geprüft.
  Suche: `Möhring Waldthausen 2022 Schadensbewertung Extremwetter Forstwirtschaft 15 Mrd` · Kennung: `moehring-2022-schadensbewertung-fortschreibung`
- **PricewaterhouseCoopers; ö:konzept (2013):** Gutachten zum potenziellen Nationalpark im Nordschwarzwald.
  Hindernis: Zugang ungeklärt (nur die Kurzfassung ist online auffindbar; Gesamtgutachten (Langfassung) nicht gefunden). Wofür: Methodik hinter den Holz- und Arbeitsplatzzahlen (Kapitel Forst- und Holzwirtschaft) bei Nationalparkausweisung.
  Nachweis: teilweise bestätigt – Kurzfassung (April 2013) https://www.nationalpark-schwarzwald.de/fileadmin/Mediendatenbank_Nationalpark/05_Mitmachen/Beteiligung/Gebietsgliederung/Anhang3_Gutachten_pwc_kurzfassung_BF.pdf.
  Anmerkung: Auftraggeber: Land Baden-Württemberg (Ministerium für Ländlichen Raum). Die Kurzfassung liegt als eigener Steckbrief vor; gebraucht wird das Gesamtgutachten.
  Suche: `"Gutachten zum potenziellen Nationalpark im Nordschwarzwald" PricewaterhouseCoopers ö:konzept 2013 Langfassung` · Kennung: `pwc-oekonzept-2013-gutachten-nationalpark-gesamt`
- **Sagl, Wolfgang (1995):** Bewertung in Forstbetrieben: mit 52 Tabellen. Berlin; Wien: Blackwell Wissenschafts-Verlag. (Pareys Studientexte 80).
  ISBN 978-3-8263-3060-5 · DNB <https://d-nb.info/944846688>
  Hindernis: nur gedruckt (vergriffen, antiquarisch/Bibliothek). Wofür: Methoden der Bewertung im Forstbetrieb.
  Nachweis: verifiziert – DNB https://d-nb.info/944846688.
  Suche: `"Bewertung in Forstbetrieben" Sagl 1995 Pareys Studientexte 80` · Kennung: `sagl-1995-bewertung-forstbetriebe`
- **Schmid, M. (2015):** Wirtschaftlichkeit des Stadtwald Lübeck.
  Hindernis: Zugang ungeklärt (Gutachten im Auftrag von Greenpeace e. V.; die zitierte Greenpeace-Webadresse leitet nur noch auf die Startseite um, im Webarchiv kein Abzug gefunden). Wofür: Gegenposition zur Kritik des Landesrechnungshofs Schleswig-Holstein am Lübecker Stadtwald: unterschiedliche Bilanzierung von Gemeinwohlleistungen im Vergleich zu den Kreisforsten Herzogtum Lauenburg.
  Nachweis: teilweise bestätigt – Literaturverzeichnis der Stellungnahme Öko-Institut/Naturwald Akademie vom 25.6.2018 https://www.oeko.de/fileadmin/oekodoc/Waldvision-Reaktion-Stellungnahme-WBW.pdf.
  Anmerkung: Im Text der Stellungnahme als „Schmidt (2015)“ und „Schmid 2015“ zitiert, im Literaturverzeichnis „Schmid M (2015)“; Vorname nicht ermittelt. Ursprüngliche Webadresse: greenpeace.de/sites/www.greenpeace.de/files/publications/greenpeace_gutachten_pruefbericht_stadtwald_luebeck.pdf (nicht mehr erreichbar).
  Suche: `"Wirtschaftlichkeit des Stadtwald Lübeck" Schmid 2015 Gutachten Greenpeace` · Kennung: `schmid-2015-wirtschaftlichkeit-stadtwald-luebeck`
- **Sozialversicherung für Landwirtschaft, Forsten und Gartenbau (SVLFG) (o. J.):** Gutachterliche Stellungnahme zum Beitragsmaßstab der landwirtschaftlichen Unfallversicherung.
  Hindernis: Zugang ungeklärt. Wofür: Begründung des Beitragsmaßstabs der LBG für Forstbetriebe.
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel. Websuche (svlfg.de, Lobbyregister, Landwirtschaftsministerien) fand nur Vorträge zum Beitragsmaßstab (z. B. SVLFG-Vortrag Forsten 09.09.2023, https://mleuv.brandenburg.de/sixcms/media.php/9/Vortrag-09-09-2023-SVLFG-Forsten.pdf), aber kein Gutachten. Verfasser und Jahr unbekannt.
  Suche: `SVLFG gutachterliche Stellungnahme Beitragsmaßstab landwirtschaftliche Berufsgenossenschaft Forsten` · Kennung: `svlfg-laufend-stellungnahme-beitragsmassstab`
- **ThüringenForst – Anstalt öffentlichen Rechts (o. J.):** Entgeltordnung für Betreuungsleistungen im Privat- und Körperschaftswald.
  Hindernis: Zugang ungeklärt. Wofür: Entgelte der Landesforstanstalt für Betreuung von Privat- und Körperschaftswald.
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel. Websuche nach Entgeltordnung/Entgeltverzeichnis von ThüringenForst ohne Treffer (nur NRW, Sachsen, BW). Ggf. beim Forstamt oder in der Zentrale Erfurt erfragen.
  Suche: `ThüringenForst Entgelte Betreuung Privatwald Körperschaftswald Entgeltordnung` · Kennung: `thueringenforst-laufend-entgelte-betreuung`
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
- **Wippel, Bernd (2015):** Praxisnahe Anhaltswerte für die mechanisierte Holzernte.
  Hindernis: Zugang ungeklärt (Abschlussbericht, im Netz nicht gefunden). Wofür: Leistungs- und Kostenwerte aus 48 Holzerntemaßnahmen in Baden-Württemberg (vollmechanisiert, mit Zufällen, mit Vorrücken) mit KWF-Kostensätzen (Harvester 188,04, Forwarder 119,16 €/MAS); bisher nur über kwf-lwf-unique-2022-bestharvest (S. 9, 12) belegt.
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

## 11. Amtliche Dokumente, Daten und Landesrecht

- **ThüringenForst AöR, Forstliches Forschungs- und Kompetenzzentrum Gotha (FFK) (o. J.):** Herkunftsversuch Bergahorn bei Gotha (Versuchsanlage ab 2021/22) – Versuchsbeschreibung und erste Ergebnisse (Arbeitstitel).
  Hindernis: nicht veröffentlicht (keine Veröffentlichung und kein Versuchsflächenverzeichnis frei auffindbar). Wofür: Herkünfte, Anlage und Anwuchs- bzw. Jugendwachstum europäischer Bergahorn-Herkünfte auf einer Thüringer Kalamitätsfläche (Faktencheck FC-J17); Herkunft als verdeckte Eigenschaft im Spiel.
  Nachweis: unbestätigt.
  Anmerkung: Nur durch ein Interview der FFK-Leitung (Lokalfernsehen, Januar 2026) belegt; Titel ist Arbeitstitel.
  Suche: `Bergahorn Herkunftsversuch Gotha ThüringenForst FFK Acer pseudoplatanus Herkünfte` · Kennung: `thueringenforst-laufend-herkunftsversuch-bergahorn-gotha`
- **ThüringenForst AöR, Forstliches Forschungs- und Kompetenzzentrum Gotha (FFK) (o. J.):** Versuche mit schmalkronigen Hochlagenfichten im Thüringer Wald – Versuchsbeschreibung und Ergebnisse (Arbeitstitel).
  Hindernis: nicht veröffentlicht (keine Veröffentlichung frei auffindbar; genetische Vorarbeit (Caré u. a. 2018) ist gelesen). Wofür: Wuchs, Schneebruch- und Überlebensraten von Hochlagen- gegenüber Tieflandherkünften der Fichte in Kammlagen (Faktencheck FC-J16).
  Nachweis: unbestätigt.
  Anmerkung: Existenz der Feldversuche nur durch ein Interview der FFK-Leitung (Januar 2026) belegt; Titel ist Arbeitstitel.
  Suche: `Hochlagenfichte Schlossbergfichte Thüringer Wald Versuch ThüringenForst Herkunft Fichte Kammlagen` · Kennung: `thueringenforst-laufend-hoehenfichten-versuche`
- **Thüringer Landesamt für Umwelt, Bergbau und Naturschutz (TLUBN) (2025):** Thüringer Landesbeitrag zum nationalen FFH-Bericht 2025 (Berichtszeitraum 2019–2024).
  Hindernis: Zugang ungeklärt. Wofür: Thüringer Fläche und Erhaltungszustand der Wald-LRT (z. B. 9180).
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel. Belegt ist nur das zugrunde liegende, unveröffentlichte Monitoring-Gutachten (PAN GmbH & IBIS Landschaftsplanung 2023, Endberichtsentwurf i. A. TLUBN, zitiert in BfN-Unterlagen). Ob der Landesbeitrag veröffentlicht ist, ist offen.
  Suche: `Thüringen Landesbeitrag FFH-Bericht 2025 TLUBN Erhaltungszustand Lebensraumtypen` · Kennung: `tlubn-2025-landesbeitrag-ffh-bericht`
- **Thüringer Landesanstalt für Umwelt und Geologie (TLUG), Jena (heute TLUBN) (2006):** Regionale Klimaprojektion für Thüringen bis 2050 (Arbeitstitel; Veröffentlichung der TLUG um 2006).
  Hindernis: Zugang ungeklärt (Titel und Fundort nicht ermittelt; weder im Netz noch über Folgeberichte gefunden). Wofür: Prüfung der in einem Podiumsgespräch zitierten Prognose wärmerer und nasserer Winter im mittleren Thüringer Wald bis 2050 (Faktencheck FC-J19) und Vergleich mit heutigen Projektionen.
  Nachweis: unbestätigt.
  Anmerkung: Existenz nur durch eine mündliche Angabe belegt; möglicherweise identisch mit WETTREG-Auswertungen für Thüringen aus 2006/2007 oder Grundlagen des Thüringer Klima- und Anpassungsprogramms 2009. Titel ist Arbeitstitel.
  Suche: `TLUG 2006 Klima Thüringen Szenarien 2050 Winterniederschlag Thüringer Wald` · Kennung: `tlug-2006-klimaszenarien-thueringen`

## 12. Frei, aber nicht automatisch abrufbar

Diese Werke und Dokumente sind öffentlich, liegen aber hinter einer Zugangsprüfung oder waren nicht erreichbar. Ein Abruf im Browser sollte genügen.

### Waldbau, Dauerwald und Plenterwald

- **Albrecht, Ludwig; Müller, Jörg (2008):** Ökologische Leistungen aktiver Mittelwälder. Bayerische Landesanstalt für Wald und Forstwirtschaft (LWF). *LWF aktuell* 62: 36–38.
  freie Fassung <https://lfl.bayern.de/mam/cms04/biodiversitaet/dateien/a62_oekologische_leistungen_aktiver_mittelwaelder.pdf>
  Hindernis: frei, von Hand abrufbar (frei auf bayerischer Behördenseite; bisheriger Link fehlerhaft). Wofür: Lichtwaldarten im Mittelwald.
  Nachweis: teilweise bestätigt – PDF auf lfl.bayern.de (über Websuche ermittelt) https://lfl.bayern.de/mam/cms04/biodiversitaet/dateien/a62_oekologische_leistungen_aktiver_mittelwaelder.pdf.
  Anmerkung: Bisheriger Titel „Mittelwald – mehr als Brennholz“ nicht gefunden; der Beitrag derselben Autoren in LWF aktuell 62/2008 heißt laut LWF-Datei „Ökologische Leistungen aktiver Mittelwälder“. Seiten laut Websuche, nicht selbst geprüft.
  Suche: `"Ökologische Leistungen aktiver Mittelwälder" Albrecht Müller LWF aktuell 62` · Kennung: `albrecht-2008-oekologische-leistungen-mittelwaelder`
- **Borchert, Herbert; Reitenspieß, Bernd (2009):** Organisation der Mittelwaldbewirtschaftung. *AFZ-DerWald*, Heft 6: 304–305.
  freie Fassung <https://lfl.bayern.de/mam/cms04/service/dateien/mittelwaldbewirtschaftung.pdf>
  Hindernis: frei, von Hand abrufbar (Sonderdruck frei auf bayerischer Behördenseite). Wofür: Kennzahlen bayerischer Mittelwaldbetriebe (Betriebsvergleich).
  Nachweis: teilweise bestätigt – Sonderdruck auf lfl.bayern.de https://lfl.bayern.de/mam/cms04/service/dateien/mittelwaldbewirtschaftung.pdf (über Websuche, Inhalt nicht selbst geprüft).
  Anmerkung: Bisher „Reitenspieß, A.; Borchert, H. (2007): Mittelwald – Betriebswirtschaft und Ökologie (LWF-Beiträge)“; eine solche Schrift von 2007 wurde nicht gefunden (DNB, Websuche). Gefunden wurde der Betriebsvergleich derselben Autoren (Vorname Bernd, nicht A.) in AFZ-DerWald 6/2009; Jahrgang (vermutlich 64) nicht bestätigt. Falls es zusätzlich eine LWF-Veröffentlichung 2007 gibt, bleibt sie unbestätigt.
  Suche: `"Organisation der Mittelwaldbewirtschaftung" Borchert Reitenspieß AFZ-DerWald 2009` · Kennung: `borchert-2009-organisation-mittelwaldbewirtschaftung`
- **Brang, P.; Spathelf, P.; Larsen, J. B.; Bauhus, J.; Bončina, A.; Chauvin, C.; Drössler, L.; García-Güemes, C.; Heiri, C.; Kerr, G.; Lexer, M. J.; Mason, B.; Mohren, F.; Mühlethaler, U.; Nocentini, S.; Svoboda, M. (2014):** Suitability of close-to-nature silviculture for adapting temperate European forests to climate change. *Forestry* 87(4): 492–503.
  DOI [10.1093/forestry/cpu018](<https://doi.org/10.1093/forestry/cpu018>) · ISSN 0015-752X · Fundort <https://doi.org/10.1093/forestry/cpu018> · freie Fassung <https://doi.org/10.1093/forestry/cpu018>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY) beim Verlag, automatischer Abruf abgewiesen). Wofür: Naturnaher Waldbau und Klimaanpassung.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1093/forestry/cpu018.
  Anmerkung: Titel bisher unsicher. Autorenliste aus Crossref (16 Autoren, dort nur Initialen; diakritische Zeichen ergänzt, Crossref schreibt „Bonc ina“, „Drossler“, „Garcia-Guemes“, „Muhlethaler“).
  Suche: `"Suitability of close-to-nature silviculture for adapting temperate European forests to climate change" Brang 2014` · Kennung: `brang-2014-close-to-nature-climate`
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
- **Pommerening, Arne; Widman, Ulrika; Szmyt, Janusz (2025):** The origin and beginnings of modern Continuous Cover Forestry in Europe. *Forest Ecosystems* 14: 100348.
  DOI [10.1016/j.fecs.2025.100348](<https://doi.org/10.1016/j.fecs.2025.100348>) · ISSN 2197-5620 · Fundort <https://doi.org/10.1016/j.fecs.2025.100348> · freie Fassung <https://doi.org/10.1016/j.fecs.2025.100348>
  Hindernis: frei, von Hand abrufbar (Open-Access-Zeitschrift, automatischer Abruf bisher abgewiesen). Wofür: Aktuelle Forschung zu Dauerwaldstrukturen und Herkunft des Dauerwaldgedankens.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.fecs.2025.100348.
  Anmerkung: Titel bisher unsicher; einziger Crossref-Treffer mit genau diesen drei Autoren in Forest Ecosystems 2025. Inhaltlich eher Geschichte des Dauerwalds als Strukturforschung.
  Suche: `"The origin and beginnings of modern Continuous Cover Forestry in Europe" Pommerening 2025` · Kennung: `pommerening-2025-continuous-cover-forestry`
- **Rautio, Pasi; Routa, Johanna; Huuskonen, Saija; Holmström, Emma; Cedergren, Jonas; Kuehne, Christian (Hrsg.) (2025):** Continuous Cover Forestry in Boreal Nordic Countries. Cham: Springer. (Managing Forest Ecosystems).
  DOI [10.1007/978-3-031-70484-0](<https://doi.org/10.1007/978-3-031-70484-0>) · ISBN 978-3-031-70484-0 · Fundort <https://doi.org/10.1007/978-3-031-70484-0> · freie Fassung <https://link.springer.com/content/pdf/10.1007/978-3-031-70484-0.pdf>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY 4.0); bei OAPEN wurde statt PDF eine Prüfseite ausgeliefert, beim Verlag direkt abrufbar). Wofür: Zuwachs- und Ertragsvergleiche Dauerwald/Plenterwald gegen Altersklassenwald.
  Nachweis: verifiziert – https://api.crossref.org/works/10.1007/978-3-031-70484-0.
  Anmerkung: Frei abrufbar: Verlags-PDF (ca. 20 MB) ließ sich automatisch laden. Druckausgabe ISBN 978-3-031-70483-3. OpenAlex nennt Erscheinungsjahr 2024 (online).
  Suche: `"Continuous Cover Forestry in Boreal Nordic Countries" Rautio 2025 Springer` · Kennung: `rautio-2025-continuous-cover-boreal`
- **Schall, Peter; Gossner, Martin M.; Heinrichs, Steffi; Fischer, Markus; Boch, Steffen; Prati, Daniel; Jung, Kirsten; Baumgartner, Vanessa; Blaser, Stefan; Böhm, Stefan; Buscot, François; Daniel, Rolf; Goldmann, Kezia; Kaiser, Kristin; Kahl, Tiemo; Lange, Markus; Müller, Jörg; Overmann, Jörg; Renner, Swen C.; Schulze, Ernst-Detlef; Sikorski, Johannes; Tschapka, Marco; Türke, Manfred; Weisser, Wolfgang W.; Wemheuer, Bernd; Wubet, Tesfaye; Ammer, Christian (2018):** The impact of even-aged and uneven-aged forest management on regional biodiversity of multiple taxa in European beech forests: Supporting Information (Ergänzungsmaterial). Journal of Applied Ecology 55(1). S. 267–278.
  DOI [10.1111/1365-2664.12950](<https://doi.org/10.1111/1365-2664.12950>) · Fundort <https://doi.org/10.1111/1365-2664.12950>
  Hindernis: frei, von Hand abrufbar (Ergänzungsdateien auf der Verlagsseite (Wiley), Abruf mit Bot-Schutz). Wofür: Aufnahmejahr der Strukturdaten.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/1365-2664.12950.
  Anmerkung: Gesucht ist nur das Ergänzungsmaterial; der Hauptartikel ist als Steckbrief schall-2018-bewirtschaftung-biodiversitaet-buche vorhanden.
  Suche: `"The impact of even-aged and uneven-aged forest management on regional biodiversity of multiple taxa in European beech forests" Schall 2018 Supporting Information` · Kennung: `schall-2018-supporting-information`
- **Schmidt, Uwe Eduard (2009):** Wie erfolgreich war das Dauerwaldkonzept bislang: eine historische Analyse. *Schweizerische Zeitschrift für Forstwesen* 160(6): 144–151.
  DOI [10.3188/szf.2009.0144](<https://doi.org/10.3188/szf.2009.0144>) · ISSN 0036-7818 · Fundort <https://doi.org/10.3188/szf.2009.0144>
  Hindernis: frei, von Hand abrufbar (frei im Archiv der Zeitschrift bzw. e-periodica, Zugangsprüfung). Wofür: Geschichte des Dauerwaldkonzepts.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.3188/szf.2009.0144.
  Anmerkung: Aus Bündel aufgelöst; bisher nur „Schmidt, U. E. (2009) im selben Jahrgang“. Gleiches Heft 160(6). Englischer Paralleltitel: Continuous cover forests – a success? A historical analysis.
  Suche: `"Wie erfolgreich war das Dauerwaldkonzept bislang" Schmidt 2009` · Kennung: `schmidt-2009-dauerwaldkonzept-historisch`
- **Schwappach, A. (1911):** Die weitere Entwicklung der Versuche mit fremdländischen Holzarten in Preußen. *Mitteilungen der Deutschen Dendrologischen Gesellschaft* 20: 3–37.
  freie Fassung <https://archive.org/details/mitteilungenderd1820deut>
  Hindernis: frei, von Hand abrufbar (gemeinfreier Scan im Internet Archive (Sammelband Nr. 18–20)). Wofür: Dritte Bilanz der preußischen Exotenanbauversuche auf Grundlage der Erhebung 1910 (Zahl der bewährten Arten).
  Nachweis: verifiziert – Titel im Scan bestätigt (Internet Archive, Volltext) https://archive.org/details/mitteilungenderd1820deut; Seiten laut Eberswalder Forstliche Schriftenreihe 70.
  Anmerkung: Frei abrufbar (Scan mit OCR-Text). Der Sammelband enthält auch Schwappach 1909 zu Douglasie und Sitkafichte (S. 94 ff.).
  Suche: `Schwappach 1911 "Die weitere Entwicklung der Versuche mit fremdländischen Holzarten in Preußen" Mitteilungen DDG 20` · Kennung: `schwappach-1911-versuche-fremdlaendische-holzarten`
- **Vollmuth, David (2021):** Die Nachhaltigkeit und der Mittelwald: Eine interdisziplinäre vegetationskundlich-forsthistorische Analyse – oder: Die pflanzensoziologisch-naturschutzfachlichen Folgen von Mythen, Macht und Diffamierungen. Dissertation, Georg-August-Universität Göttingen. Göttingen: Universitätsverlag Göttingen. (Göttinger Forstwissenschaften Band 10).
  DOI [10.17875/gup2021-1602](<https://doi.org/10.17875/gup2021-1602>) · ISBN 978-3-86395-492-5 · URN urn:nbn:de:gbv:7-isbn-978-3-86395-492-5-4 · DNB <https://d-nb.info/123634913X> · Fundort <https://doi.org/10.17875/gup2021-1602> · freie Fassung <https://doi.org/10.17875/gup2021-1602>
  Hindernis: frei, von Hand abrufbar (Open Access beim Universitätsverlag Göttingen). Wofür: Mittelwald-Waldbau und Ökonomie.
  Nachweis: verifiziert – DNB https://d-nb.info/123634913X.
  Anmerkung: Titel ermittelt (bisher nur „Dissertation zur Mittelwaldbewirtschaftung“). Schwerpunkt Vegetationskunde und Forstgeschichte, weniger Ökonomie.
  Suche: `"Die Nachhaltigkeit und der Mittelwald" Vollmuth 2021 Göttinger Forstwissenschaften 10` · Kennung: `vollmuth-2021-nachhaltigkeit-mittelwald`
- **Westergren, Marjana; Bozic, Gregor; Ferreira, Andreja; Kraigher, Hojka (2015):** Insignificant effect of management using irregular shelterwood system on the genetic diversity of European beech (Fagus sylvatica L.): A case study of managed stand and old growth forest in Slovenia. *Forest Ecology and Management* 335: 51–59.
  DOI [10.1016/j.foreco.2014.09.026](<https://doi.org/10.1016/j.foreco.2014.09.026>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2014.09.026> · freie Fassung <https://www.sciencedirect.com/science/article/pii/S0378112714005672/pdf>
  Hindernis: frei, von Hand abrufbar (Open Access beim Verlag (CC BY-NC-SA), Elsevier-Seiten für automatischen Abruf meist gesperrt; Zweitkopie im slowenischen Repositorium DiRROS). Wofür: Weiterer Befund zu genetischen Folgen der Buchenbewirtschaftung.
  Nachweis: verifiziert – https://api.crossref.org/works/10.1016/j.foreco.2014.09.026.
  Anmerkung: Frei abrufbar (Open Access). Im Faktencheck nur als „Westergren u. a. (2015): Genetic consequences of forest management in beech“ genannt; Zuordnung zu diesem Aufsatz über Crossref-Suche (einziger passender Aufsatz Westergren 2015 zu Bewirtschaftung und Buchengenetik), bitte beim Lesen bestätigen. Online 2014, Band 2015.
  Suche: `"Insignificant effect of management using irregular shelterwood system on the genetic diversity of European beech" Westergren 2015` · Kennung: `westergren-2015-genetik-buche-schirmschlag`
- **Zingg, Andreas; Frutig, Fritz; Bürgi, Anton; Lemm, Renato; Erni, Vinzenz; Bachofen, Hansheinrich (2009):** Ertragskundliche Leistung in den Plenterwald-Versuchsflächen der Schweiz. *Schweizerische Zeitschrift für Forstwesen* 160(6): 162–174.
  DOI [10.3188/szf.2009.0162](<https://doi.org/10.3188/szf.2009.0162>) · ISSN 0036-7818 · Fundort <https://doi.org/10.3188/szf.2009.0162>
  Hindernis: frei, von Hand abrufbar (frei im Archiv der Zeitschrift bzw. e-periodica, Zugangsprüfung). Wofür: Ertragskunde der Plenterwald-Versuchsflächen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.3188/szf.2009.0162.
  Anmerkung: Aus Bündel aufgelöst. Bachofen ist Letztautor desselben Beitrags (kein eigener Beitrag). Englischer Paralleltitel: Yield performance in the plenter forest research plots in Switzerland.
  Suche: `"Ertragskundliche Leistung in den Plenterwald-Versuchsflächen der Schweiz" Zingg 2009` · Kennung: `zingg-2009-plenterwald-versuchsflaechen`

### Wachstum, Ertrag, Standort und Relief

- **Brandl, Susanne; Mette, Tobias; Falk, Wolfgang; Vallet, Patrick; Rötzer, Thomas; Pretzsch, Hans (2018):** Static site indices from different national forest inventories: harmonization and prediction from site conditions. *Annals of Forest Science* 75(2): 56.
  DOI [10.1007/s13595-018-0737-3](<https://doi.org/10.1007/s13595-018-0737-3>) · ISSN 1286-4560 · Fundort <https://doi.org/10.1007/s13595-018-0737-3> · freie Fassung <https://link.springer.com/article/10.1007/s13595-018-0737-3>
  Hindernis: frei, von Hand abrufbar (laut Verlagsseite frei zugänglich). Wofür: Wuchsleistung und Standort aus Inventurdaten.
  Nachweis: teilweise bestätigt – Crossref https://api.crossref.org/works/10.1007/s13595-018-0737-3.
  Anmerkung: Seitenangabe ist Artikelnummer 56. Passendster Kandidat für „Brandl u. a. 2018“; verwandt: Brandl u. a. 2019, Forest Systems 28(2): e007, doi 10.5424/fs/2019282-14423.
  Suche: `"Static site indices from different national forest inventories: harmonization and prediction from site conditions" Brandl 2018` · Kennung: `brandl-2018-static-site-indices`
- **Etzold, Sophia; Sterck, Frank; Bose, Arun K.; Braun, Sabine; Buchmann, Nina; Eugster, Werner; Gessler, Arthur; Kahmen, Ansgar; Peters, Richard L.; Vitasse, Yann; Walthert, Lorenz; Ziemińska, Kasia; Zweifel, Roman (2022):** Number of growth days and not length of the growth period determines radial stem growth of temperate trees. *Ecology Letters* 25(2): 427-439.
  DOI [10.1111/ele.13933](<https://doi.org/10.1111/ele.13933>) · ISSN 1461-023X · Fundort <https://doi.org/10.1111/ele.13933>
  Hindernis: frei, von Hand abrufbar (Freie Fassung bei PMC hinter Zugangsprüfung (Captcha), nicht umgangen). Wofür: Wachstumstage je Baumart (Fichte gegen Ahorn, Buche) unter Trockenheit für das Zuwachsmodell (Faktencheck FC-I11).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/ele.13933.
  Anmerkung: Crossref nennt als Ausgabejahr 2021 (online), Heft 2/2022.
  Suche: `"Number of growth days and not length of the growth period" Etzold` · Kennung: `etzold-2022-wachstumstage-baeume`
- **Johann Heinrich von Thünen-Institut (o. J.):** Bundeswaldinventur – Ergebnisdatenbank (BWI 2022): Tabellen Totholz nach Zersetzungsgrad sowie Flächen von Nieder- und Mittelwald.
  freie Fassung <https://bwi.info>
  Hindernis: frei, von Hand abrufbar (interaktive Datenbank, Tabellen von Hand abfragen). Wofür: Totholz nach Zersetzungsgrad und Flächen von Nieder- und Mittelwald (Bund, Thüringen).
  Nachweis: verifiziert – Thünen-Institut https://bwi.info/Download/de/.
  Anmerkung: Laufender Datenbestand (Lizenz CC BY 4.0). Steckbrief thuenen-2026-bwi-ergebnisdatenbank belegt nur die Downloadseite, nicht die gesuchten Tabellen. Die BWI-Broschüre 2024 ist bereits ausgewertet (siehe Bericht).
  Suche: `bwi.info Ergebnisdatenbank BWI 2022 Totholz Zersetzungsgrad Niederwald Mittelwald` · Kennung: `thuenen-laufend-bwi-ergebnisdatenbank`
- **Schmidt, Martin; Lischeid, Gunnar; Nendel, Claas (2019):** Microclimate and matter dynamics in transition zones of forest to arable land. *Agricultural and Forest Meteorology* 268: 1–10.
  DOI [10.1016/j.agrformet.2019.01.001](<https://doi.org/10.1016/j.agrformet.2019.01.001>) · ISSN 0168-1923 · freie Fassung <https://www.sciencedirect.com/science/article/pii/S0168192319300012>
  Hindernis: frei, von Hand abrufbar (Laut OpenAlex frei (hybrid) bei ScienceDirect, der automatische Abruf wird aber vom Bot-Schutz des Verlags abgewiesen). Wofür: Gemessene Reichweite von Luftfeuchte- und Temperaturgradienten an Waldrändern in Brandenburg; Randeffekt um Windenergierodungen und Wege (FC-W07).
  Nachweis: verifiziert – Crossref-Suche https://api.crossref.org/works/10.1016/j.agrformet.2019.01.001; OpenAlex W2910217579.
  Suche: `"Microclimate and matter dynamics in transition zones of forest to arable land" Schmidt Lischeid Nendel 2019` · Kennung: `schmidt-2019-randklima-wald-acker`
- **Thüringer Landesamt für Bodenmanagement und Geoinformation (TLBG) (o. J.):** Digitales Geländemodell 1 m (DGM1) – Produktbeschreibung im Geoportal Thüringen (Kachelgröße, Genauigkeit, Befliegungsjahre).
  freie Fassung <https://www.geoportal-th.de>
  Hindernis: frei, von Hand abrufbar (Geoportal und TLBG-Seiten mit Captcha). Wofür: Technische Kenndaten des Thüringer Höhenmodells.
  Nachweis: teilweise bestätigt – GDI-DE-Metadaten (Steckbrief gdi-th-2026-metadaten-geobasisdaten) https://gdk.gdi-de.org/gdi-de/srv/eng/csw?service=CSW&request=GetRecordById&version=2.0.2&outputSchema=http://www.isotc211.org/2005/gmd&elementSetName=full&id=14418d25-fcd7-4a3f-99a9-e3059a2772af.
  Anmerkung: Laufend aktualisierter Datenbestand. Metadaten belegen DGM (Laserscanning seit 1996, EPSG:25832), nennen aber Kachelgröße, Befliegungsjahre und Rasterweite des offenen DGM1 nicht.
  Suche: `Geoportal Thüringen DGM1 Digitales Geländemodell 1m Download Kachel Genauigkeit TLBG` · Kennung: `tlbg-laufend-dgm1-beschreibung`
- **Thüringer Landesamt für Bodenmanagement und Geoinformation (TLBG) (2026):** Ankündigung des Lizenzwechsels für offene Geobasisdaten Thüringen.
  Hindernis: frei, von Hand abrufbar (Geoportal mit Captcha). Wofür: Gültige Lizenz (CC BY 4.0 oder Datenlizenz Deutschland) für DGM1 und weitere Geobasisdaten.
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel. Hinweis nur indirekt: SAGA-GIS-Dokumentation nennt im Text CC BY 4.0, unter Nutzungsbedingungen „Datenlizenz Deutschland – Namensnennung 2.0“ (Steckbrief saga-2025-dgm1-thueringen). Die Ankündigung selbst wurde nicht gefunden.
  Suche: `Geoportal Thüringen Lizenzwechsel Geobasisdaten Datenlizenz Deutschland 2026` · Kennung: `tlbg-2026-lizenzwechsel-geobasisdaten`

### Boden, Wasser und Kohlenstoff

- **Grüneberg, Erik; Ziche, Daniel; Wellbrock, Nicole (2014):** Organic carbon stocks and sequestration rates of forest soils in Germany. *Global Change Biology* 20(8): 2644–2662.
  DOI [10.1111/gcb.12558](<https://doi.org/10.1111/gcb.12558>) · ISSN 1354-1013 · Fundort <https://doi.org/10.1111/gcb.12558> · freie Fassung <https://onlinelibrary.wiley.com/doi/pdfdirect/10.1111/gcb.12558>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY-NC-ND 3.0) beim Verlag; der Verlagsserver verweigert automatische Abrufe (HTTP 403)). Wofür: Primärbeleg für Bodenkohlenstoffvorräte und -zunahme deutscher Waldböden (BZE).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/gcb.12558.
  Suche: `"Organic carbon stocks and sequestration rates of forest soils in Germany" Grüneberg 2014` · Kennung: `grueneberg-2014-bodenkohlenstoff-deutschland`
- **Hurmekoski, Elias; Smyth, Carolyn E.; Stern, Tobias; Verkerk, Pieter Johannes; Asada, Raphael (2021):** Substitution impacts of wood use at the market level: a systematic review. *Environmental Research Letters* 16(12): 123004.
  DOI [10.1088/1748-9326/ac386f](<https://doi.org/10.1088/1748-9326/ac386f>) · ISSN 1748-9326 · Fundort <https://doi.org/10.1088/1748-9326/ac386f> · freie Fassung <https://iopscience.iop.org/article/10.1088/1748-9326/ac386f/pdf>
  Hindernis: frei, von Hand abrufbar (Open Access beim Verlag). Wofür: Verdrängungsfaktor auf Marktebene (etwa 0,55) für die Substitutionswirkung von Holz.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1088/1748-9326/ac386f.
  Anmerkung: frei abrufbar: PDF beim Verlag automatisch abrufbar (Abruf gelang); kann direkt ausgewertet werden.
  Suche: `"Substitution impacts of wood use at the market level: a systematic review" Hurmekoski 2021` · Kennung: `hurmekoski-2021-substitution-marktebene`
- **Ilek, Anna; Kucza, Jarosław; Szostek, Małgorzata (2015):** The effect of stand species composition on water storage capacity of the organic layers of forest soils. *European Journal of Forest Research* 134(1): 187–197.
  DOI [10.1007/s10342-014-0842-2](<https://doi.org/10.1007/s10342-014-0842-2>) · ISSN 1612-4669 · Fundort <https://doi.org/10.1007/s10342-014-0842-2> · freie Fassung <https://link.springer.com/content/pdf/10.1007/s10342-014-0842-2.pdf>
  Hindernis: frei, von Hand abrufbar (frei, automatisch abrufbar (Open Access beim Verlag, CC BY)). Wofür: Wasserspeicherung der Humusauflage je cm unter Buche, Tanne und Fichte.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10342-014-0842-2.
  Anmerkung: Frei abrufbar (bei der Nachprüfung lieferte der Verlag das PDF ohne Anmeldung; im Faktencheck Weiterleitung auf Login). Im Bericht als „Kucza u. a.“ geführt; Erstautorin ist Ilek. Online 2014, Heft 2015.
  Suche: `"The effect of stand species composition on water storage capacity of the organic layers of forest soils" Ilek 2015 doi:10.1007/s10342-014-0842-2` · Kennung: `ilek-2015-humusauflage-wasserspeicher`
- **Lazar, Julia G.; Addy, Kelly; Gold, Arthur J.; Groffman, Peter M.; McKinney, Richard A.; Kellogg, Dorothy Q. (2015):** Beaver Ponds: Resurgent Nitrogen Sinks for Rural Watersheds in the Northeastern United States. *Journal of Environmental Quality* 44(5): 1684–1693.
  DOI [10.2134/jeq2014.12.0540](<https://doi.org/10.2134/jeq2014.12.0540>) · ISSN 0047-2425 · Fundort <https://doi.org/10.2134/jeq2014.12.0540> · freie Fassung <https://digitalcommons.uri.edu/nrs_facpubs/134>
  Hindernis: frei, von Hand abrufbar (Manuskriptfassung im Repositorium der University of Rhode Island; automatischer Abruf verweigert (HTTP 403)). Wofür: Stickstoffrückhalt in Biberteichen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2134/jeq2014.12.0540.
  Suche: `"Beaver Ponds: Resurgent Nitrogen Sinks for Rural Watersheds in the Northeastern United States" Lazar 2015 doi:10.2134/jeq2014.12.0540` · Kennung: `lazar-2015-biberteiche-stickstoff`
- **Meißner, M.; Köhler, M.; Schwendenmann, L.; Hölscher, D. (2012):** Partitioning of soil water among canopy trees during a soil desiccation period in a temperate mixed forest. *Biogeosciences* 9(8): 3465–3474.
  DOI [10.5194/bg-9-3465-2012](<https://doi.org/10.5194/bg-9-3465-2012>) · ISSN 1726-4189 · Fundort <https://doi.org/10.5194/bg-9-3465-2012> · freie Fassung <https://doi.org/10.5194/bg-9-3465-2012>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY 3.0), automatischer Abruf früher gescheitert). Wofür: Wasseraufnahmetiefe der Bäume im Hainich.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.5194/bg-9-3465-2012.
  Suche: `"Partitioning of soil water among canopy trees during a soil desiccation period in a temperate mixed forest" Meißner 2012` · Kennung: `meissner-2012-soil-water-partitioning`
- **Morgner, Nils; Pape, Ansgar; Landgraf, Dirk (2025):** Wasserrückhalt im Wald. *AFZ-DerWald*, Heft 15/2025.
  freie Fassung <https://www.fh-erfurt.de/fileadmin/Dokumente/Personen/LGF/Landgraf/Morgner_et_al_2025_AFZ_Wasserrueckhalt.pdf>
  Hindernis: frei, von Hand abrufbar (Autorenfassung auf der Seite der FH Erfurt). Wofür: Thüringer Praxisfall Wasserrückhalt (Ruhla, Thüringer Wald, etwa 2.000 ha).
  Nachweis: teilweise bestätigt – Autorenfassung auf der Website der FH Erfurt https://www.fh-erfurt.de/fileadmin/Dokumente/Personen/LGF/Landgraf/Morgner_et_al_2025_AFZ_Wasserrueckhalt.pdf (über Websuche gefunden).
  Anmerkung: Autoren und Heft nach Websuche; genauer Titel (evtl. mit Untertitel „Abflusswege verstehen und steuern“), Band und Seiten nicht bestätigt. Fallstudie Luthersgrund und Schlauchental bei Ruhla (Masterarbeit, GIS-Modelle).
  Suche: `Morgner Pape Landgraf 2025 AFZ-DerWald 15 Wasserrückhalt im Wald Ruhla` · Kennung: `morgner-2025-wasserrueckhalt-wald`
- **Poltorak, Benjamin J.; Labelle, Eric R.; Jaeger, Dirk (2018):** Soil displacement during ground-based mechanized forest operations using mixed-wood brush mats. *Soil and Tillage Research* 179: 96–104.
  DOI [10.1016/j.still.2018.02.005](<https://doi.org/10.1016/j.still.2018.02.005>) · ISSN 0167-1987 · Fundort <https://doi.org/10.1016/j.still.2018.02.005> · freie Fassung <https://www.sciencedirect.com/science/article/pii/S0167198718300527/pdf>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY-NC-ND 4.0) beim Verlag; der Verlagsserver verweigert automatische Abrufe (HTTP 403)). Wofür: Felddaten zur Reisigmenge (15–20 kg/m²) auf schluffigen Böden und zur Bodenverlagerung.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.still.2018.02.005.
  Suche: `"Soil displacement during ground-based mechanized forest operations using mixed-wood brush mats" Poltorak 2018` · Kennung: `poltorak-2018-reisigmatten-bodenverlagerung`
- **Schulze, Ernst Detlef; Bouriaud, Olivier; Irslinger, Roland; Valentini, Riccardo (2022):** The role of wood harvest from sustainably managed forests in the carbon cycle. *Annals of Forest Science* 79(1): 17.
  DOI [10.1186/s13595-022-01127-x](<https://doi.org/10.1186/s13595-022-01127-x>) · ISSN 1286-4560 · Fundort <https://doi.org/10.1186/s13595-022-01127-x> · freie Fassung <https://annforsci.biomedcentral.com/articles/10.1186/s13595-022-01127-x>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY 4.0), Verlagsserver mit Bot-Sperre). Wofür: Kohlenstoffbilanz bewirtschafteter gegen geschützter Wälder.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1186/s13595-022-01127-x.
  Anmerkung: Seitenangabe ist Artikelnummer 17.
  Suche: `"The role of wood harvest from sustainably managed forests in the carbon cycle" Schulze 2022` · Kennung: `schulze-2022-wood-harvest-carbon`
- **Soimakallio, Sampo; Kalliokoski, Tuomo; Lehtonen, Aleksi; Salminen, Olli (2021):** On the trade-offs and synergies between forest carbon sequestration and substitution. *Mitigation and Adaptation Strategies for Global Change* 26(1): 4.
  DOI [10.1007/s11027-021-09942-9](<https://doi.org/10.1007/s11027-021-09942-9>) · ISSN 1381-2386 · Fundort <https://doi.org/10.1007/s11027-021-09942-9> · freie Fassung <https://link.springer.com/article/10.1007/s11027-021-09942-9>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY 4.0), Verlagsserver mit Bot-Sperre). Wofür: Kohlenstoff- und Substitutionsbilanz der Waldnutzung.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s11027-021-09942-9.
  Anmerkung: Jahr berichtigt: erschienen 2021 (Bd. 26, Artikel 4), nicht 2022.
  Suche: `"On the trade-offs and synergies between forest carbon sequestration and substitution" Soimakallio 2021` · Kennung: `soimakallio-2021-sequestration-substitution`
- **Taylor, Jimmy D.; Singleton, Russell D. (2014):** The evolution of flow devices used to reduce flooding by beavers: A review. *Wildlife Society Bulletin* 38(1): 127–133.
  DOI [10.1002/wsb.363](<https://doi.org/10.1002/wsb.363>) · ISSN 2328-5540 · freie Fassung <https://digitalcommons.unl.edu/cgi/viewcontent.cgi?article=2420&context=icwdm_usdanwrc>
  Hindernis: frei, von Hand abrufbar (Freie Fassung im Repositorium der University of Nebraska (DigitalCommons) laut OpenAlex, aber hinter Cloudflare-Prüfung; im Browser von Hand abrufbar). Wofür: Wirksamkeit und Haltbarkeit von Durchlassrohren und Dammdrainagen gegen Biberstau; Parameter für Dammdrainage im Spiel (FC-W16).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1002/wsb.363; OpenAlex W2150075835.
  Anmerkung: Crossref datiert online 2013, Heft 2014.
  Suche: `"The evolution of flow devices used to reduce flooding by beavers" Taylor Singleton doi:10.1002/wsb.363` · Kennung: `taylor-2014-biber-durchlassrohre`
- **Yang, Jing; Schulte, Maximilian; Hurmekoski, Elias (2026):** Substitution impacts of wood construction in the EU: connecting building level substitution to upstream wood flows. *Journal of Industrial Ecology* 30(2): 683–695.
  DOI [10.1007/s44498-026-00049-5](<https://doi.org/10.1007/s44498-026-00049-5>) · ISSN 1088-1980 · Fundort <https://doi.org/10.1007/s44498-026-00049-5> · freie Fassung <https://link.springer.com/content/pdf/10.1007/s44498-026-00049-5.pdf>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY 4.0) beim Verlag; automatischer Abruf lieferte HTML statt PDF). Wofür: Ursprung der Substitutionsspanne 70–84 % für Holzbau.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s44498-026-00049-5.
  Suche: `"Substitution impacts of wood construction in the EU" Yang Schulte Hurmekoski 2026` · Kennung: `yang-2026-substitution-holzbau-eu`

### Störungen: Käfer, Sturm, Dürre, Klima

- **Blumröder, Jeanette S.; May, Felix; Härdtle, Werner; Ibisch, Pierre L. (2021):** Forestry contributed to warming of forest ecosystems in northern Germany during the extreme summers of 2018 and 2019. *Ecological Solutions and Evidence* 2(3): e12087.
  DOI [10.1002/2688-8319.12087](<https://doi.org/10.1002/2688-8319.12087>) · ISSN 2688-8319 · Fundort <https://doi.org/10.1002/2688-8319.12087> · freie Fassung <https://refubium.fu-berlin.de/handle/fub188/35319>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY 4.0); Wiley sperrt automatische Abrufe (403), Zweitkopie im Repositorium der FU Berlin). Wofür: Position der Hochschul-Waldökologie: Bewirtschaftung erhöhte die Bestandestemperatur in Dürresommern; Kühlwirkung von Bestandesstruktur und Durchforstung.
  Nachweis: verifiziert – https://api.crossref.org/works/10.1002/2688-8319.12087.
  Anmerkung: Frei abrufbar (Open Access, CC BY).
  Suche: `"Forestry contributed to warming of forest ecosystems in northern Germany" Blumröder 2021` · Kennung: `blumroeder-2021-forstwirtschaft-erwaermung`
- **Brandl, Susanne; Paul, Carola; Knoke, Thomas; Falk, Wolfgang (2020):** The influence of climate and management on survival probability for Germany’s most important tree species. *Forest Ecology and Management* 458: 117652.
  DOI [10.1016/j.foreco.2019.117652](<https://doi.org/10.1016/j.foreco.2019.117652>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2019.117652> · freie Fassung <http://mediatum.ub.tum.de/node?id=1533989>
  Hindernis: frei, von Hand abrufbar (Autorenfassung im TUM-Repositorium mediaTUM). Wofür: Klimaabhängige Überlebenswahrscheinlichkeiten der Hauptbaumarten.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2019.117652; OpenAlex (OA green).
  Suche: `"The influence of climate and management on survival probability for Germany’s most important tree species" Brandl 2020` · Kennung: `brandl-2020-ueberleben-baumarten`
- **Coker, Tim L. R.; Rozsypálek, Jiří; Edwards, Anne; Harwood, Tony P.; Butfoy, Louise; Buggs, Richard J. A. (2019):** Estimating mortality rates of European ash (Fraxinus excelsior) under the ash dieback (Hymenoscyphus fraxineus) epidemic. *Plants, People, Planet* 1(1): 48–58.
  DOI [10.1002/ppp3.11](<https://doi.org/10.1002/ppp3.11>) · ISSN 2572-2611 · Fundort <https://doi.org/10.1002/ppp3.11> · freie Fassung <https://nph.onlinelibrary.wiley.com/doi/pdfdirect/10.1002/ppp3.11>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY-NC-ND) beim Verlag; Wiley sperrt automatische Abrufe). Wofür: Primärquelle der Eschen-Mortalitätsraten in alten und jungen Beständen (70 bzw. 82 %).
  Nachweis: verifiziert – https://api.crossref.org/works/10.1002/ppp3.11.
  Anmerkung: Frei abrufbar (Open Access). Online 2018 erschienen, Heft 1/2019.
  Suche: `"Estimating mortality rates of European ash" Coker 2019 Plants People Planet` · Kennung: `coker-2019-eschen-mortalitaet`
- **Deutscher Wetterdienst (DWD) (o. J.):** Nutzungsbedingungen und Lizenzhinweise zum Deutschen Klimaatlas und zu den Projektionsdaten (Referenz-Ensemble).
  freie Fassung <https://www.dwd.de/copyright>
  Hindernis: frei, von Hand abrufbar (Lizenz für Klimaatlas/Projektionen nicht eindeutig auffindbar). Wofür: Lizenz der Klimaatlas- und Projektionswerte für die Wiedergabe.
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel. Bekannt ist nur die CDC-Open-Data-Lizenz CC BY 4.0 (Steckbrief dwd-2026-cdc-opendata); ob sie für Klimaatlas und Referenz-Ensemble gilt, ist offen (Steckbriefe dwd-2026-klimaatlas, dwd-2026-referenzensemble-v2026: lizenz unbekannt).
  Suche: `DWD Klimaatlas Nutzungsbedingungen Lizenz Referenz-Ensemble Projektionsdaten` · Kennung: `dwd-laufend-klimaatlas-nutzungsbedingungen`
- **Hart, Sarah J.; Schoennagel, Tania; Veblen, Thomas T.; Chapman, Teresa B. (2015):** Area burned in the western United States is unaffected by recent mountain pine beetle outbreaks. *Proceedings of the National Academy of Sciences* 112(14): 4375–4380.
  DOI [10.1073/pnas.1424037112](<https://doi.org/10.1073/pnas.1424037112>) · ISSN 0027-8424 · Fundort <https://doi.org/10.1073/pnas.1424037112> · freie Fassung <https://pmc.ncbi.nlm.nih.gov/articles/PMC4394269/>
  Hindernis: frei, von Hand abrufbar (Freie Fassung in PubMed Central; Direktabruf mit Browserprüfung, Verlagsseite verweigert automatischen Abruf). Wofür: Zusammenhang zwischen Käferbefall und Brandfläche; Gegenstück zur These „Totholz ist Zunder“.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1073/pnas.1424037112; OpenAlex https://api.openalex.org/works/doi:10.1073/pnas.1424037112.
  Anmerkung: Laut Europe PMC frei lesbar (PMC4394269).
  Suche: `"Area burned in the western United States is unaffected by recent mountain pine beetle outbreaks" Hart 2015` · Kennung: `hart-2015-bergkiefernkaefer-brandflaeche`
- **Hlásny, Tomáš; König, Louis; Krokene, Paal; Lindner, Marcus; Montagné-Huck, Claire; Müller, Jörg; Qin, Hua; Raffa, Kenneth F.; Schelhaas, Mart-Jan; Svoboda, Miroslav; Viiri, Heli; Seidl, Rupert (2021):** Bark Beetle Outbreaks in Europe: State of Knowledge and Ways Forward for Management. *Current Forestry Reports* 7(3): 138-165.
  DOI [10.1007/s40725-021-00142-x](<https://doi.org/10.1007/s40725-021-00142-x>) · ISSN 2198-6436 · Fundort <https://doi.org/10.1007/s40725-021-00142-x> · freie Fassung <https://hdl.handle.net/11250/2980108>
  Hindernis: frei, von Hand abrufbar (freie Fassung im Repositorium (NIBIO), Verlagsseite ohne Zugang). Wofür: Überblick über Ausbreitung von Buchdrucker-Massenvermehrungen und Wirksamkeit der Bekämpfung.
  Nachweis: teilweise bestätigt – Crossref https://api.crossref.org/works/10.1007/s40725-021-00142-x; OpenAlex W3186385928 (OA green).
  Anmerkung: Von mehreren Hlásny-u.-a.-2021-Arbeiten die passendste zum Zweck (Bekämpfung); alternativ Hlásny u. a. 2021, Forest Ecology and Management 490: 119075 (Tschechien), hier nicht aufgenommen.
  Suche: `"Bark Beetle Outbreaks in Europe: State of Knowledge and Ways Forward for Management" Hlásny 2021` · Kennung: `hlasny-2021-bark-beetle-europe`
- **Leverkus, Alexandro B.; Buma, Brian; Wagenbrenner, Joseph; Burton, Philip J.; Lingua, Emanuele; Marzano, Raffaella; Thorn, Simon (2021):** Tamm review: Does salvage logging mitigate subsequent forest disturbances? *Forest Ecology and Management* 481: 118721.
  DOI [10.1016/j.foreco.2020.118721](<https://doi.org/10.1016/j.foreco.2020.118721>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2020.118721> · freie Fassung <https://hdl.handle.net/10481/88647>
  Hindernis: frei, von Hand abrufbar (Eingereichte Fassung im Repositorium der Universität Granada (CC BY) hinter Bot-Schutz; Verlagsfassung Elsevier). Wofür: Übersicht, ob Räumung Folgestörungen (Käfer, Brand, Verbiss, Mikroklima) mindert; Grundlage für Räumungsentscheidungen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2020.118721; OpenAlex https://api.openalex.org/works/doi:10.1016/j.foreco.2020.118721.
  Anmerkung: Freie Fassung ist die eingereichte Manuskriptfassung (submittedVersion); weitere Ablagen Turin und Padua laut OpenAlex nicht frei.
  Suche: `"Tamm review: Does salvage logging mitigate subsequent forest disturbances?" Leverkus 2021` · Kennung: `leverkus-2021-tamm-review-salvage-logging`
- **Macek, Martin; Wild, Jan; Kopecký, Martin; Červenka, Jaroslav; Svoboda, Miroslav; Zenáhlíková, Jitka; Brůna, Josef; Mosandl, Reinhard; Fischer, Anton (2017):** Life and death of Picea abies after bark-beetle outbreak: ecological processes driving seedling recruitment. *Ecological Applications* 27(1): 156–167.
  DOI [10.1002/eap.1429](<https://doi.org/10.1002/eap.1429>) · ISSN 1051-0761 · Fundort <https://doi.org/10.1002/eap.1429> · freie Fassung <https://doi.org/10.1002/eap.1429>
  Hindernis: frei, von Hand abrufbar (Beim Verlag frei lesbar (ohne Lizenzangabe), automatischer Abruf mit HTTP 403 verweigert; Manuskript auf mediaTUM hinter Bot-Schutz). Wofür: Zwölf Jahre Sämlingsaufnahme im Nationalpark Bayerischer Wald; Überleben auf Totholz für Wiederbewaldung ohne Räumung.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1002/eap.1429; OpenAlex https://api.openalex.org/works/doi:10.1002/eap.1429.
  Suche: `"Life and death of Picea abies after bark-beetle outbreak" Macek 2017 Ecological Applications` · Kennung: `macek-2017-fichte-saemlinge-nach-borkenkaefer`
- **Marini, Lorenzo; Økland, Bjørn; Jönsson, Anna Maria; Bentz, Barbara; Carroll, Allan; Forster, Beat; Grégoire, Jean-Claude; Hurling, Rainer; Nageleisen, Louis Michel; Netherer, Sigrid; Ravn, Hans Peter; Weed, Aaron (2017):** Climate drivers of bark beetle outbreak dynamics in Norway spruce forests. *Ecography* 40(12): 1426-1435.
  DOI [10.1111/ecog.02769](<https://doi.org/10.1111/ecog.02769>) · ISSN 0906-7590 · Fundort <https://doi.org/10.1111/ecog.02769> · freie Fassung <https://onlinelibrary.wiley.com/doi/10.1111/ecog.02769>
  Hindernis: frei, von Hand abrufbar (beim Verlag frei lesbar (Bronze-OA)). Wofür: Klima- und Sturmeinfluss auf die Dynamik von Buchdrucker-Massenvermehrungen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/ecog.02769; OpenAlex (OA bronze).
  Suche: `"Climate drivers of bark beetle outbreak dynamics in Norway spruce forests" Marini 2017` · Kennung: `marini-2017-klima-borkenkaefer`
- **Netherer, Sigrid; Lehmanski, Linda; Bachlehner, Albert; Rosner, Sabine; Savi, Tadeja; Schmidt, Axel; Huang, Jianbei; Paiva, Maria Rosa; Mateus, Eduardo; Hartmann, Henrik; Gershenzon, Jonathan (2024):** Drought increases Norway spruce susceptibility to the Eurasian spruce bark beetle and its associated fungi. *New Phytologist* 242(3): 1000–1017.
  DOI [10.1111/nph.19635](<https://doi.org/10.1111/nph.19635>) · ISSN 0028-646X · Fundort <https://doi.org/10.1111/nph.19635> · freie Fassung <https://doi.org/10.1111/nph.19635>
  Hindernis: frei, von Hand abrufbar (Open Access beim Verlag (CC BY), automatischer Abruf mit HTTP 403 verweigert; Fassungen auch bei OpenAgrar und Göttingen). Wofür: Neuester Feldversuch zu Dürre und Abwehrkraft der Fichte gegen Buchdrucker.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/nph.19635; OpenAlex https://api.openalex.org/works/doi:10.1111/nph.19635.
  Anmerkung: CC BY lizenziert.
  Suche: `"Drought increases Norway spruce susceptibility to the Eurasian spruce bark beetle and its associated fungi" Netherer 2024` · Kennung: `netherer-2024-duerre-fichte-buchdrucker-pilze`
- **Ogris, Nikica; Ferlan, Mitja; Hauptman, Tine; Pavlin, Roman; Kavčič, Andreja; Jurc, Maja; de Groot, Maarten (2019):** RITY – A phenology model of Ips typographus as a tool for optimization of its monitoring. *Ecological Modelling* 410: 108775.
  DOI [10.1016/j.ecolmodel.2019.108775](<https://doi.org/10.1016/j.ecolmodel.2019.108775>) · ISSN 0304-3800 · Fundort <https://doi.org/10.1016/j.ecolmodel.2019.108775> · freie Fassung <http://dirros.openscience.si/IzpisGradiva.php?id=11031>
  Hindernis: frei, von Hand abrufbar (Zweitveröffentlichung im slowenischen Repositorium DiRROS (laut OpenAlex); Verlagsfassung nur über Lizenz). Wofür: Eichung von Flugschwelle und Wärmesumme für den Schwärmbeginn des Buchdruckers (Phänologiemodul).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.ecolmodel.2019.108775.
  Anmerkung: Rechenweg frei als Ogris 2020 (MethodsX), Steckbrief ogris-2020-rity-phenologiemodell; Repositoriumsfassung nicht geöffnet.
  Suche: `"RITY – A phenology model of Ips typographus as a tool for optimization of its monitoring" Ogris 2019` · Kennung: `ogris-2019-rity-phenologiemodell`
- **Rouet-Leduc, Julia; Pe'er, Guy; Moreira, Francisco; Bonn, Aletta; Helmer, Wouter; Shahsavan Zadeh, Shahin A. A.; Zizka, Alexander; van der Plas, Fons (2021):** Effects of large herbivores on fire regimes and wildfire mitigation. *Journal of Applied Ecology* 58(12): 2690–2702.
  DOI [10.1111/1365-2664.13972](<https://doi.org/10.1111/1365-2664.13972>) · ISSN 0021-8901 · Fundort <https://doi.org/10.1111/1365-2664.13972> · freie Fassung <https://doi.org/10.1111/1365-2664.13972>
  Hindernis: frei, von Hand abrufbar (Open Access beim Verlag (CC BY-NC-ND), automatischer Abruf mit HTTP 403 verweigert). Wofür: Europäische Übersicht zu Beweidung und Brandgeschehen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/1365-2664.13972; OpenAlex https://api.openalex.org/works/doi:10.1111/1365-2664.13972.
  Anmerkung: Frei lizenziert (CC BY-NC-ND); Inhalte nur in eigenen Worten übernehmen.
  Suche: `"Effects of large herbivores on fire regimes and wildfire mitigation" Rouet-Leduc 2021` · Kennung: `rouet-leduc-2021-grossherbivoren-feuer`
- **Staupendahl, Kai; Zucchini, Walter (2011):** Schätzung von Überlebensfunktionen der Hauptbaumarten auf der Basis von Zeitreihendaten der Rheinland-Pfälzischen Waldzustandserhebung. *Allgemeine Forst- und Jagdzeitung* 182(7/8): 129-145.
  freie Fassung <https://www.sauerlaender-verlag.com/en/download/03-staubendahl/>
  Hindernis: frei, von Hand abrufbar (Verlag Sauerländer bietet die Datei zum Herunterladen an). Wofür: Weibull-Parameter der Überlebensfunktionen der Hauptbaumarten am Original bestätigen.
  Nachweis: teilweise bestätigt – Downloadseite des Verlags https://www.sauerlaender-verlag.com/en/download/03-staubendahl/; Band/Heft/Seiten nach Literaturzitaten (Websuche).
  Anmerkung: Nicht in Crossref/DNB. Ein Universitätskatalog nennt 2010 statt 2011; Jahrgang 182 entspricht 2011. Vorname Zucchini (Walter) nicht an der Quelle bestätigt.
  Suche: `"Schätzung von Überlebensfunktionen der Hauptbaumarten" Staupendahl Zucchini Allgemeine Forst- und Jagdzeitung 2011` · Kennung: `staupendahl-2011-ueberlebensfunktionen`
- **Thüringer Landesamt für Umwelt, Bergbau und Naturschutz (TLUBN), Kompetenzzentrum Klima (o. J.):** KlimaZukunft Thüringen – Modul Temperatur und Modul Niederschlag.
  Hindernis: frei, von Hand abrufbar (Landesportal thueringen.de mit Captcha (Link11)). Wofür: Beobachtete und projizierte Klimaänderung in Thüringen.
  Nachweis: teilweise bestätigt – Umweltbundesamt https://www.umweltbundesamt.de/themen/klima-energie/klimafolgen-anpassung/folgen-des-klimawandels/klimafolgen-deutschland/regionale-klimafolgen-in-thueringen.
  Anmerkung: Interaktive Webanwendung, laufend aktualisiert. Ergänzend Vortrag „Klimazukunft Thüringen“ (Mark Schmidt, TLUBN, 20./21.02.2024) https://www.thega.de/fileadmin/user_upload/Publikationen/Effiziente_Stadt/WS_Klimavertr%C3%A4glichkeitspr%C3%BCfung_21.02.2024/Klimazukunft_Th%C3%BCringen_-_Mark_Schmidt_TLUBN.pdf.
  Suche: `"KlimaZukunft Thüringen" Modul Temperatur Niederschlag TLUBN` · Kennung: `tlubn-laufend-klimazukunft-thueringen`
- **Thüringer Ministerium für Infrastruktur und Landwirtschaft (TMIL) (2023):** Waldzustandsbericht 2023.
  freie Fassung <https://infrastruktur-landwirtschaft.thueringen.de/fileadmin/Forst_und_Jagd_Fischerei/Forstwirtschaft/2023_Waldzustandsbericht.pdf>
  Hindernis: frei, von Hand abrufbar (Landesportal thueringen.de mit Captcha (Link11)). Wofür: Kronenzustand und Waldschäden in Thüringen 2023.
  Nachweis: teilweise bestätigt – Thüringer Landtag, Antwort Drs. 7/9597 (verweist auf die PDF), https://parldok.thueringer-landtag.de/ParlDok/dokument/96125/fragen_zu_einer_mitteilung_des_thueringer_ministeriums_fuer_umwelt_energie_und_naturschutz_vom_8_dezember_2023.pdf.
  Anmerkung: URL nach Landtagsantwort (dort mit Trennstrich „infrastruktur-landwirt-schaft“); Ministeriumsseiten inzwischen umgezogen (umwelt.thueringen.de). Nicht geprüft, ob die Datei noch erreichbar ist.
  Suche: `Waldzustandsbericht 2023 Thüringen TMIL` · Kennung: `tmil-2023-waldzustandsbericht`
- **Thüringer Ministerium für Infrastruktur und Landwirtschaft (TMIL) bzw. Nachfolgeressort (2024):** Waldzustandsbericht 2024.
  Hindernis: frei, von Hand abrufbar (Landesportal thueringen.de mit Captcha (Link11)). Wofür: Kronenzustand und Waldschäden in Thüringen 2024, besonders Buchenwerte.
  Nachweis: teilweise bestätigt – Jährliche Veröffentlichung belegt durch Drs. 7/9597 https://parldok.thueringer-landtag.de/ParlDok/dokument/96125/fragen_zu_einer_mitteilung_des_thueringer_ministeriums_fuer_umwelt_energie_und_naturschutz_vom_8_dezember_2023.pdf.
  Anmerkung: URL nicht ermittelt; vermutlich nach dem Muster des Berichts 2025 (umwelt.thueringen.de/fileadmin/Forst_und_Jagd_Fischerei/Forstwirtschaft/…). Bericht 2025 liegt als Steckbrief tmuenf-2025-waldzustandsbericht-thueringen vor.
  Suche: `Waldzustandsbericht 2024 Thüringen PDF` · Kennung: `tmil-2024-waldzustandsbericht`
- **Wissenschaftlicher Beirat für Waldpolitik beim Bundesministerium für Ernährung und Landwirtschaft (WBW) (2019):** Stellungnahme des WBW zum Thema "Risikovorsorge und der Umgang mit Extremereignissen in der Forstwirtschaft". Berlin/Bonn.
  URN urn:nbn:de:bund-ibib-bmel-7338 · DNB <https://d-nb.info/1266449760> · freie Fassung <https://nbn-resolving.org/urn:nbn:de:bund-ibib-bmel-7338>
  Hindernis: frei, von Hand abrufbar (frei über Publikationsserver ibib (BMEL) und DNB-Archivkopie). Wofür: Instrumente der Risikovorsorge (Rücklagen, Versicherung, Krisenmanagement) nach Extremereignissen.
  Nachweis: verifiziert – DNB https://d-nb.info/1266449760.
  Anmerkung: Stand: Februar 2019. Bisher als „Gutachten“ geführt; es ist eine Stellungnahme. Weitere freie Kopie bei der NW-FVA (bauhus_2019_risikovorsorge_und_der.pdf).
  Suche: `"Risikovorsorge und der Umgang mit Extremereignissen in der Forstwirtschaft" Wissenschaftlicher Beirat für Waldpolitik 2019` · Kennung: `wbw-2019-risikovorsorge`

### Wild, Jagd, Verbiss und Schäle

- **Andersen, Johs. (1953):** Analysis of a Danish Roe-deer population (Capreolus capreolus (L.)) based upon the extermination of the total stock. *Danish Review of Game Biology* 2(2): 127–155.
  freie Fassung <https://dce2.au.dk/pub/vbs/DRGB2_2.pdf>
  Hindernis: frei, von Hand abrufbar (Gescannte Fassung im Archiv der Universität Aarhus (DCE), ohne Textebene). Wofür: Original zum Kalø-Totalabschuss: tatsächlicher Rehbestand gegenüber der Schätzung.
  Nachweis: verifiziert – Publikationsarchiv Vildtbiologisk Station, DCE Aarhus https://dce.au.dk/udgivelser/tidligere-udgivelser/vildtbiologisk-station/.
  Anmerkung: frei abrufbar (PDF automatisch ladbar, aber Scan ohne Text; Texterkennung nötig). Sekundärzitate nennen abweichende Seiten (131–153).
  Suche: `"Analysis of a Danish Roe-deer population" Andersen 1953 Danish Review of Game Biology` · Kennung: `andersen-1953-reh-kaloe-totalabschuss`
- **Bonnot, Nadège C.; Couriot, Ophélie; Berger, Anne; Cagnacci, Francesca; Ciuti, Simone; De Groeve, Johannes E.; Gehr, Benedikt; Heurich, Marco; Kjellander, Petter; Kröschel, Max; Morellet, Nicolas; Sönnichsen, Leif; Hewison, A. J. Mark (2020):** Fear of the dark? Contrasting impacts of humans versus lynx on diel activity of roe deer across Europe. *Journal of Animal Ecology* 89(1): 132–145.
  DOI [10.1111/1365-2656.13161](<https://doi.org/10.1111/1365-2656.13161>) · PMID 31799691 · Fundort <https://doi.org/10.1111/1365-2656.13161> · freie Fassung <https://hal.inrae.fr/hal-02609832v1>
  Hindernis: frei, von Hand abrufbar (Autorenfassung im Repositorium HAL INRAE). Wofür: Tagesaktivität von Rehwild unter menschlichem Druck (Jagd) und Luchspräsenz.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/1365-2656.13161 ; Autorenliste PubMed https://pubmed.ncbi.nlm.nih.gov/31799691/.
  Suche: `"Fear of the dark? Contrasting impacts of humans versus lynx on diel activity of roe deer" Bonnot 2020` · Kennung: `bonnot-2020-fear-of-the-dark`
- **Bossema, I. (1979):** Jays and Oaks: an Eco-Ethological Study of a Symbiosis. *Behaviour* 70(1–2): 1–116.
  DOI [10.1163/156853979x00016](<https://doi.org/10.1163/156853979x00016>) · Fundort <https://doi.org/10.1163/156853979x00016> · freie Fassung <https://research.rug.nl/en/publications/dc64a15d-a47b-459d-94d3-36ee96189986>
  Hindernis: frei, von Hand abrufbar (Fassung im Repositorium der Universität Groningen laut OpenAlex). Wofür: Hähersaat: Zahl versteckter Eicheln, Transportentfernungen, Keimerfolg.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1163/156853979x00016.
  Suche: `"Jays and Oaks: an Eco-Ethological Study of a Symbiosis" Bossema 1979 Behaviour` · Kennung: `bossema-1979-jays-and-oaks`
- **Freistaat Thüringen (zuständiges Ministerium) (2021):** Förderrichtlinie zur Unterstützung von Jagdausübungsberechtigten und Jagdhundehaltenden bei vorbeugenden Jagdmaßnahmen gegen die Afrikanische Schweinepest (FR-ASP-Jagd).
  Hindernis: frei, von Hand abrufbar (Landesportal thueringen.de mit Captcha (Link11)). Wofür: Regeln und Höhe der ASP-Aufwandspauschale für Schwarzwild.
  Nachweis: teilweise bestätigt – Thüringer Landtag Drs. 8/2210 (Antwort 4) https://parldok.thueringer-landtag.de/ParlDok/dokument/104425.
  Anmerkung: Seit 2021 in Kraft, 2022 geändert (Hundeförderung); vorher jährliche Bekanntmachungen 2018–2020. Genaue Fundstelle im Staatsanzeiger und aktuelle Fassung nicht ermittelt; Titel nach der Landtagsantwort.
  Suche: `"FR-ASP-Jagd" Thüringen Förderrichtlinie Afrikanische Schweinepest Aufwandspauschale Staatsanzeiger` · Kennung: `thueringen-2021-fr-asp-jagd`
- **Kupferschmid, Andrea D.; Bugmann, Harald (2008):** Ungulate browsing in winter reduces the growth of Fraxinus and Acer saplings in subsequent unbrowsed years. *Plant Ecology* 198(1): 121–134.
  DOI [10.1007/s11258-007-9390-x](<https://doi.org/10.1007/s11258-007-9390-x>) · ISSN 1385-0237 · Fundort <https://doi.org/10.1007/s11258-007-9390-x> · freie Fassung <https://doc.rero.ch/record/315040>
  Hindernis: frei, von Hand abrufbar (Volltext im Repositorium RERO DOC (doc.rero.ch/record/315040) gemeldet, Abruf scheiterte (HTTP 503)). Wofür: Nachwirkung von Winterverbiss auf das Wachstum junger Eschen und Ahorne.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s11258-007-9390-x.
  Suche: `"Ungulate browsing in winter reduces the growth of Fraxinus and Acer saplings in subsequent unbrowsed years" Kupferschmid 2008` · Kennung: `kupferschmid-2008-esche-ahorn-winterverbiss`
- **Kupferschmid, Andrea D.; Wasem, Ulrich; Bugmann, Harald (2015):** Browsing regime and growth response of Abies alba saplings planted along light gradients. *European Journal of Forest Research* 134(1): 75–87.
  DOI [10.1007/s10342-014-0834-2](<https://doi.org/10.1007/s10342-014-0834-2>) · ISSN 1612-4669 · Fundort <https://doi.org/10.1007/s10342-014-0834-2> · freie Fassung <https://doc.rero.ch/record/331558>
  Hindernis: frei, von Hand abrufbar (Volltext im Repositorium RERO DOC (doc.rero.ch/record/331558) gemeldet, Abruf scheiterte (HTTP 503)). Wofür: Reaktion junger Tannen auf Verbiss bei unterschiedlichem Lichtangebot.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10342-014-0834-2.
  Anmerkung: Freie Fassung laut Suchmaschinentreffer als Verlags-PDF bei RERO DOC; nicht selbst geöffnet.
  Suche: `"Browsing regime and growth response of Abies alba saplings planted along light gradients" Kupferschmid 2015` · Kennung: `kupferschmid-2015-tanne-lichtgradient`
- **Kupferschmid, Andrea D.; Beeli, Fadri; Thormann, Jean-Jacques (2018):** Effekte des Wolfrudels am Calanda auf die lokale Baumverjüngung. *Bündnerwald* 71(1): 37–44.
  Fundort <https://www.dora.lib4ri.ch/wsl/islandora/object/wsl:16524> · freie Fassung <https://www.dora.lib4ri.ch/wsl/dload/wsl:16524/PDF/view>
  Hindernis: frei, von Hand abrufbar (frei, automatisch abrufbar (Repositorium der WSL)). Wofür: Originalpublikation der Pilotstudie zu Wolf, Verbiss und Weißtannenverjüngung am Calanda.
  Nachweis: verifiziert – waldwissen.net (Literaturangabe) https://www.waldwissen.net/de/lebensraum-wald/wald-und-wild/wildtiermanagement/wolf-und-baumverjuengung; PDF im Repositorium DORA https://www.dora.lib4ri.ch/wsl/islandora/object/wsl:16524 (Titel und Autoren im PDF bestätigt).
  Anmerkung: Frei abrufbar (PDF im Repositorium der WSL). Band, Heft und Seiten nur nach waldwissen.net.
  Suche: `"Effekte des Wolfrudels am Calanda auf die lokale Baumverjüngung" Kupferschmid 2018 Bündnerwald` · Kennung: `kupferschmid-2018-wolf-calanda-verjuengung`
- **Kurek, Przemysław; Dobrowolska, Dorota; Wiatrowska, Blanka Maria; Dylewski, Łukasz (2018):** What if Eurasian jay Garrulus glandarius would larder acorns instead of scatter them? *iForest – Biogeosciences and Forestry* 11(5): 685–689.
  DOI [10.3832/ifor2793-011](<https://doi.org/10.3832/ifor2793-011>) · Fundort <https://doi.org/10.3832/ifor2793-011> · freie Fassung <https://iforest.sisef.org/pdf/?id=ifor2793-011>
  Hindernis: frei, von Hand abrufbar (Open-Access-Zeitschrift (Diamond OA)). Wofür: Hähersaat: Versteckverhalten des Eichelhähers und Folgen für die Eichenverjüngung.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.3832/ifor2793-011.
  Anmerkung: Bisher nur „Kurek u. a. (2018)“; Zuordnung über Autor, Jahr und Thema (einziger passender Treffer).
  Suche: `"What if Eurasian jay Garrulus glandarius would larder acorns" Kurek 2018 iForest` · Kennung: `kurek-2018-haeher-eicheln-larder`
- **Milner, Jos M.; van Beest, Floris M.; Schmidt, Karoline T.; Brook, Ryan K.; Storaas, Torstein (2014):** To feed or not to feed? Evidence of the intended and unintended effects of feeding wild ungulates. *The Journal of Wildlife Management* 78(8): 1322–1334.
  DOI [10.1002/jwmg.798](<https://doi.org/10.1002/jwmg.798>) · ISSN 0022-541X · Fundort <https://doi.org/10.1002/jwmg.798> · freie Fassung <https://pure.au.dk/ws/files/84424877/Milner_et_al_2014_JWM_To_feed_or_not_to_feed.pdf>
  Hindernis: frei, von Hand abrufbar (Verlagsfassung im Repositorium der Universität Aarhus frei). Wofür: Übersicht zu beabsichtigten und unbeabsichtigten Folgen der Fütterung, darunter Wald- und Wildschäden.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1002/jwmg.798; OpenAlex https://api.openalex.org/works/doi:10.1002/jwmg.798.
  Anmerkung: frei abrufbar (PDF der Verlagsfassung im Repositorium Aarhus, automatisch ladbar). Bisher nur die Datenbank-Zusammenfassung von Conservation Evidence ausgewertet.
  Suche: `"To feed or not to feed? Evidence of the intended and unintended effects of feeding wild ungulates" Milner 2014` · Kennung: `milner-2014-fuetterung-huftiere`
- **Pettorelli, Nathalie; Gaillard, Jean-Michel; Van Laere, Guy; Duncan, Patrick; Kjellander, Petter; Liberg, Olof; Delorme, Daniel; Maillard, Daniel (2002):** Variations in adult body mass in roe deer: the effects of population density at birth and of habitat quality. *Proceedings of the Royal Society of London. Series B: Biological Sciences* 269(1492): 747–753.
  DOI [10.1098/rspb.2001.1791](<https://doi.org/10.1098/rspb.2001.1791>) · ISSN 0962-8452 · Fundort <https://doi.org/10.1098/rspb.2001.1791> · freie Fassung <https://pmc.ncbi.nlm.nih.gov/articles/PMC1690952/>
  Hindernis: frei, von Hand abrufbar (Freie Fassung in PubMed Central; Direktabruf mit Browserprüfung, Europe-PMC-PDF mit HTTP 403). Wofür: Volltext mit Dichtewerten und Kitzgewichten für das Wildmodul; bisher nur die Zusammenfassung ausgewertet.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1098/rspb.2001.1791; OpenAlex https://api.openalex.org/works/doi:10.1098/rspb.2001.1791.
  Anmerkung: Ein Steckbrief zu diesem Werk existiert bereits, beruht aber nur auf der Zusammenfassung.
  Suche: `"Variations in adult body mass in roe deer: the effects of population density at birth and of habitat quality" Pettorelli 2002` · Kennung: `pettorelli-2002-reh-koerpermasse-dichte-volltext`
- **Pfeffer, Sabine E.; Singh, Navinder J.; Cromsigt, Joris P. G. M.; Kalén, Christer; Widemo, Fredrik (2021):** Predictors of browsing damage on commercial forests – A study linking nationwide management data. *Forest Ecology and Management* 479: 118597.
  DOI [10.1016/j.foreco.2020.118597](<https://doi.org/10.1016/j.foreco.2020.118597>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2020.118597> · freie Fassung <https://www.sciencedirect.com/science/article/pii/S0378112720313669>
  Hindernis: frei, von Hand abrufbar (Open Access beim Verlag (hybrid)). Wofür: Verbiss in Abhängigkeit von Äsungsangebot, Wilddichte und Schnee.
  Nachweis: teilweise bestätigt – Crossref https://api.crossref.org/works/10.1016/j.foreco.2020.118597.
  Anmerkung: Bisherige Angabe unsicher („Pfeffer (2021)“); als passendste Arbeit gewählt. Ob Schnee als Einflussgröße behandelt wird, nicht geprüft.
  Suche: `"Predictors of browsing damage on commercial forests" Pfeffer 2021` · Kennung: `pfeffer-2021-verbiss-praediktoren`
- **Saint-Andrieux, Christine; Bonenfant, Christophe; Toïgo, Carole; Basille, Mathieu; Klein, François (2009):** Factors Affecting Beech Fagus sylvatica Bark Stripping by Red Deer Cervus elaphus in a Mixed Forest. *Wildlife Biology* 15(2): 187–196.
  DOI [10.2981/07-100](<https://doi.org/10.2981/07-100>) · ISSN 1903-220X · Fundort <https://doi.org/10.2981/07-100> · freie Fassung <https://bioone.org/journals/wildlife-biology/volume-15/issue-2/07-100/Factors-Affecting-Beech-Fagus-sylvatica-Bark-Stripping-by-Red-Deer/10.2981/07-100.full>
  Hindernis: frei, von Hand abrufbar (Volltext bei BioOne frei lesbar gemeldet, Abruf durch Bot-Schutz verhindert). Wofür: Ursachen der Buchenschäle durch Rotwild im Mischwald.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.2981/07-100.
  Anmerkung: Wildlife Biology ist eine Open-Access-Zeitschrift; freie Lizenz für diesen Jahrgang nicht selbst bestätigt.
  Suche: `"Factors Affecting Beech Fagus sylvatica Bark Stripping by Red Deer Cervus elaphus in a Mixed Forest" Saint-Andrieux 2009` · Kennung: `saint-andrieux-2009-buchenschaele`
- **Thüringer Ministerium (oberste Jagdbehörde) (2024):** Jagdstrecke Thüringen Jagdjahr 2023/2024.
  Hindernis: frei, von Hand abrufbar (Landesportal thueringen.de mit Captcha (Link11)). Wofür: Amtliche Strecken aller Schalenwildarten, besonders Schwarz-, Dam- und Muffelwild.
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel; genaue Bezeichnung und Fundstelle nicht ermittelt (Ministeriumsseiten hinter Captcha, Websuche ohne Treffer). Bis 2024 TMIL, seit 2025 TMUENF zuständig.
  Suche: `Jagdstrecke Thüringen 2023/2024 Ministerium Streckenliste Schalenwild` · Kennung: `thueringen-2024-jagdstrecke-2023-24`
- **Thüringer Ministerium für Umwelt, Energie, Naturschutz und Forsten (TMUENF) (2025):** Jagdstrecke Thüringen Jagdjahr 2024/2025.
  Hindernis: frei, von Hand abrufbar (Landesportal thueringen.de mit Captcha (Link11)). Wofür: Amtliche Strecken aller Schalenwildarten, besonders Schwarz-, Dam- und Muffelwild.
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel; Fundstelle nicht ermittelt (Captcha). Bundesweite Länderzahlen als Ersatz im Steckbrief djv-2026-jahresstrecken-laender.
  Suche: `Jagdstrecke Thüringen 2024/2025 TMUENF Streckenliste Schalenwild` · Kennung: `thueringen-2025-jagdstrecke-2024-25`

### Wolf, Luchs, Muffelwild und weitere Wildarten

- **Baráth, Norbert; Bartha, Sándor; Házi, Judit; Wichmann, Barnabás; Penksza, Károly (2013):** A dolomitsziklagyepek degradációjának és a muflon (Ovis musimon) jelenlétének összefüggései a Budai-hegységben. *Vadbiológia* 15: 72–85.
  ISSN 0237-5710 · Fundort <https://real.mtak.hu/10738/> · freie Fassung <https://real.mtak.hu/10738/1/Barath_etal_BarthaS_Vadbiol_kezirat_2013.pdf>
  Hindernis: frei, von Hand abrufbar (Manuskriptfassung frei im Repositorium der Ungarischen Akademie der Wissenschaften (REAL); Kopie bei CORE verweigerte automatischen Abruf). Wofür: Mufflon, Tritt und Degradation von Dolomitrasen (Gegenstück zum Muffel-Hang-Fall).
  Nachweis: verifiziert – REAL (MTAK) https://real.mtak.hu/10738/.
  Anmerkung: Frei abrufbar (Manuskript, ungarisch). Englischer Paralleltitel: „The context of dolomite grassland degradation and the rate of moufflon (Ovis musimon) population in the Budai-mountains“. Bei Kárpáti & Náhlik 2023 als „Bartha 2013“ zitiert; weitere ungarische Arbeiten zum Thema nicht ermittelt.
  Suche: `"A dolomitsziklagyepek degradációjának" Baráth 2013 Vadbiológia 15` · Kennung: `barath-2013-mufflon-dolomitrasen`
- **Bijl, Hanna; Schally, Gergely; Heltai, Miklós; Márton, Mihály; Bőti, Szilvia; Csányi, Sándor (2026):** Spatiotemporal Population Growth Patterns and Interactions Among Sympatric Central European Mesocarnivores. *Life* 16(2): 261.
  DOI [10.3390/life16020261](<https://doi.org/10.3390/life16020261>) · Fundort <https://doi.org/10.3390/life16020261> · freie Fassung <https://doi.org/10.3390/life16020261>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY 4.0) bei MDPI). Wofür: Goldschakal, Fuchs und Dachs: Bestandsentwicklung und Wechselwirkungen.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.3390/life16020261.
  Anmerkung: Steckbrief bijl-2026-mesokarnivoren-goldschakal-ungarn beruht nur auf der Zusammenfassung.
  Suche: `"Spatiotemporal Population Growth Patterns and Interactions Among Sympatric Central European Mesocarnivores" Bijl 2026` · Kennung: `bijl-2026-mesokarnivoren-goldschakal`
- **Gleich, Egbert (2008):** Methodische Grenzen einer GPS-Telemetriestudie am Damwild im Biosphärenreservat Schorfheide-Chorin. *Beiträge zur Jagd- und Wildforschung* 33: 143–151.
  ISSN 1436-3895 · freie Fassung <https://www.zobodat.at/pdf/Beitr-Jagd-Wildforschung_33_0143-0151.pdf>
  Hindernis: frei, von Hand abrufbar (frei auf Zobodat; Archiv zeitweise mit Bot-Schutz). Wofür: Raumnutzung des Damwilds (Telemetrie).
  Nachweis: teilweise bestätigt – Zobodat-Artikelverzeichnis der Reihe https://www.zobodat.at/publikation_series.php?q=Jagd-+und+Wildforschung.
  Anmerkung: Bisher nur „Damwild-Telemetrie“ ohne Jahr; einziger passender Telemetriebeitrag zum Damwild im Artikelverzeichnis der Reihe. Zuordnung unsicher.
  Suche: `"Methodische Grenzen einer GPS-Telemetriestudie am Damwild" Gleich 2008` · Kennung: `gleich-2008-damwild-telemetrie`
- **Greinwald, Konrad; Treuter, Ludwig; Baumann, Yassine; Marinovic, Anna (2025):** European bison debarking is species-specific and influenced by bark chemistry. *Forest Ecology and Management* 597: 123116.
  DOI [10.1016/j.foreco.2025.123116](<https://doi.org/10.1016/j.foreco.2025.123116>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2025.123116> · freie Fassung <https://doi.org/10.1016/j.foreco.2025.123116>
  Hindernis: frei, von Hand abrufbar (Open Access beim Verlag (laut OpenAlex CC BY), automatischer Abruf verweigert (HTTP 403)). Wofür: Primärquelle zur baumartenspezifischen Wisent-Schäle.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2025.123116.
  Suche: `"European bison debarking is species-specific and influenced by bark chemistry" Greinwald 2025 doi:10.1016/j.foreco.2025.123116` · Kennung: `greinwald-2025-wisent-schaele-rindenchemie`
- **Kaczensky, Petra; Ranc, Nathan; Hatlauf, Jennifer; Payne, John C.; Acosta-Pankov, Ilya; Álvares, Francisco (2024):** Large carnivore distribution maps and population updates 2017 – 2022/23. IUCN/SSC Large Carnivore Initiative for Europe (LCIE) und Istituto di Ecologia Applicata (IEA), im Auftrag der Europäischen Kommission.
  Fundort <https://environment.ec.europa.eu/topics/nature-and-biodiversity/habitats-directive/large-carnivores/large-carnivore-populations-across-europe_en> · freie Fassung <https://environment.ec.europa.eu/topics/nature-and-biodiversity/habitats-directive/large-carnivores/large-carnivore-populations-across-europe_en>
  Hindernis: frei, von Hand abrufbar (Bericht frei auf den Seiten der EU-Kommission und bei NINA, nicht selbst abgerufen). Wofür: Verbreitung und Bestandsschätzung von Wolf und Luchs in Europa 2017–2022/23.
  Nachweis: teilweise bestätigt – DataCite (Begleitdatensatz) https://doi.org/10.5061/dryad.3xsj3txrc; Seite der EU-Kommission https://environment.ec.europa.eu/topics/nature-and-biodiversity/habitats-directive/large-carnivores/large-carnivore-populations-across-europe_en.
  Anmerkung: Bericht an die EU-Kommission (Vertrag 09.0201/2023/907799/SER/ENV.D.3, Aufgabe B.4), Fassung Juni 2024, später Version 1.1. Autorenliste hier nur die ersten sechs nach dem Dryad-Datensatz; vollständige Liste im Bericht. Zuordnung zu „Kaczensky u. a. (2024)“ aus dem Zweck (Habitat/Verbreitung) erschlossen.
  Suche: `"Large carnivore distribution maps and population updates 2017 – 2022/23" Kaczensky 2024` · Kennung: `kaczensky-2024-grossraubtiere-europa`
- **Kompaniyets, Lyudmyla; Evans, Marc A. (2017):** Modeling the relationship between wolf control and cattle depredation. *PLOS ONE* 12(10): e0187264.
  DOI [10.1371/journal.pone.0187264](<https://doi.org/10.1371/journal.pone.0187264>) · ISSN 1932-6203 · Fundort <https://doi.org/10.1371/journal.pone.0187264> · freie Fassung <https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0187264>
  Hindernis: frei, von Hand abrufbar (frei, automatisch abrufbar). Wofür: Zweite Gegenanalyse zu Wielgus & Peebles 2014 (Abschuss und Risse).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1371/journal.pone.0187264.
  Anmerkung: Frei abrufbar (Open Access, CC BY); im Faktencheck nur aus Zeitgründen nicht gelesen.
  Suche: `"Modeling the relationship between wolf control and cattle depredation" Kompaniyets 2017 doi:10.1371/journal.pone.0187264` · Kennung: `kompaniyets-2017-wolf-control-modell`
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
- **Müller, Karl-Heinz; Klein, Mario (2007):** Verkehrsinfrastrukturell bedingte Zerschneidungsbelastung der thüringischen Rotwildeinstandsgebiete. *Beiträge zur Jagd- und Wildforschung* 32: 111–126.
  ISSN 1436-3895 · freie Fassung <https://www.zobodat.at/pdf/Beitr-Jagd-Wildforschung_32_0111-0126.pdf>
  Hindernis: frei, von Hand abrufbar (frei auf Zobodat; Archiv zeitweise mit Bot-Schutz). Wofür: Rotwild-Hegegemeinschaften und Rotwildeinstandsgebiete in Thüringen (Karte Stand 2006) und ihre Zerschneidung.
  Nachweis: teilweise bestätigt – Zobodat-Artikelverzeichnis der Reihe https://www.zobodat.at/publikation_series.php?q=Jagd-+und+Wildforschung.
  Anmerkung: Bisher nur „Rotwild-Hegegemeinschaften in Thüringen (2007)“; als passendster Beitrag des Bandes 32 (2007) gewählt, weil er die Gebiete der Thüringer Rotwild-Hegegemeinschaften kartiert. Daneben im selben Band: Neumann u. a., Raumnutzung des Rotwildes im Thüringer Wald (GPS-Telemetrie), S. 143–156.
  Suche: `"Verkehrsinfrastrukturell bedingte Zerschneidungsbelastung der thüringischen Rotwildeinstandsgebiete" Müller Klein 2007` · Kennung: `mueller-2007-zerschneidung-rotwild-thueringen`
- **Nieszała, Angelika; Klich, Daniel; Perzanowski, Kajetan; Januszczak, Maciej; Wołoszyn-Gałęza, Aleksandra; Olech, Wanda (2022):** Debarking intensity of European bison in the Bieszczady Mountains in relation to forest habitat features. *Forest Ecology and Management* 508: 120057.
  DOI [10.1016/j.foreco.2022.120057](<https://doi.org/10.1016/j.foreco.2022.120057>) · ISSN 0378-1127 · Fundort <https://doi.org/10.1016/j.foreco.2022.120057> · freie Fassung <https://doi.org/10.1016/j.foreco.2022.120057>
  Hindernis: frei, von Hand abrufbar (Open Access beim Verlag (laut OpenAlex CC BY), automatischer Abruf verweigert (HTTP 403)). Wofür: Wisent-Schäle in Karpaten-Buchenwäldern (Polen) als Vergleich zum Rothaargebirge.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.foreco.2022.120057.
  Anmerkung: Im Faktencheck als Lücke benannt („Wisent-Schäle in Polen, Bieszczady“), Werk erst bei der Nachprüfung gefunden.
  Suche: `"Debarking intensity of European bison in the Bieszczady Mountains in relation to forest habitat features" Nieszała 2022 doi:10.1016/j.foreco.2022.120057` · Kennung: `nieszala-2022-wisent-schaele-bieszczady`
- **Oberlandesgericht Hamm, 5. Zivilsenat (2021):** OLG Hamm, Urteil vom 15.07.2021 – 5 U 153/15 (Wisente im Rothaargebirge).
  freie Fassung <https://www.justiz.nrw.de/nrwe/olgs/hamm/j2021/5_U_153_15_Urteil_20210715.html>
  Hindernis: frei, von Hand abrufbar (frei in NRWE (Rechtsprechungsdatenbank NRW)). Wofür: Duldungspflicht von Waldbesitzern gegenüber frei lebenden Wisenten.
  Nachweis: verifiziert – NRWE https://www.justiz.nrw.de/nrwe/olgs/hamm/j2021/5_U_153_15_Urteil_20210715.html.
  Anmerkung: ECLI:DE:OLGHAM:2021:0715.5U153.15.00. Parallelurteil 5 U 156/15 vom selben Tag; Revision zum BGH zugelassen.
  Suche: `ECLI:DE:OLGHAM:2021:0715.5U153.15.00` · Kennung: `olg-hamm-2021-5-u-153-15`
- **Oberlandesgericht Hamm, 5. Zivilsenat (2021):** OLG Hamm, Urteil vom 15.07.2021 – 5 U 156/15 (Wisente im Rothaargebirge).
  freie Fassung <https://www.justiz.nrw.de/nrwe/olgs/hamm/j2021/5_U_156_15_Urteil_20210715.html>
  Hindernis: frei, von Hand abrufbar (frei in NRWE (Rechtsprechungsdatenbank NRW)). Wofür: Duldungspflicht von Waldbesitzern gegenüber frei lebenden Wisenten.
  Nachweis: verifiziert – NRWE https://www.justiz.nrw.de/nrwe/olgs/hamm/j2021/5_U_156_15_Urteil_20210715.html.
  Anmerkung: ECLI:DE:OLGHAM:2021:0715.5U156.15.00. Parallelurteil zu 5 U 153/15.
  Suche: `ECLI:DE:OLGHAM:2021:0715.5U156.15.00` · Kennung: `olg-hamm-2021-5-u-156-15`
- **Peter, Norbert; Schantz, Anna V.; Dörge, Dorian D.; Steinhoff, Anne; Cunze, Sarah; Skaljic, Ajdin; Klimpel, Sven (2024):** Evidence of predation pressure on sensitive species by raccoons based on parasitological studies. *International Journal for Parasitology: Parasites and Wildlife* 24: 100935.
  DOI [10.1016/j.ijppaw.2024.100935](<https://doi.org/10.1016/j.ijppaw.2024.100935>) · Fundort <https://doi.org/10.1016/j.ijppaw.2024.100935> · freie Fassung <https://europepmc.org/article/PMC/PMC11024658>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY-NC-ND), automatischer Abruf scheiterte (Bot-Schutz/Serverfehler)). Wofür: Waschbär als Prädator von Amphibien und Reptilien.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.ijppaw.2024.100935.
  Anmerkung: Steckbrief peter-2024-waschbaer-praedation-parasiten beruht nur auf der Zusammenfassung.
  Suche: `"Evidence of predation pressure on sensitive species by raccoons based on parasitological studies" Peter 2024` · Kennung: `peter-2024-waschbaer-praedation-parasiten`
- **Santiago-Avila, Francisco J.; Cornman, Ari M.; Treves, Adrian (2018):** Killing wolves to prevent predation on livestock may protect one farm but harm neighbors. *PLOS ONE* 13(1): e0189729.
  DOI [10.1371/journal.pone.0189729](<https://doi.org/10.1371/journal.pone.0189729>) · ISSN 1932-6203 · Fundort <https://doi.org/10.1371/journal.pone.0189729> · freie Fassung <https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0189729>
  Hindernis: frei, von Hand abrufbar (frei, automatisch abrufbar). Wofür: Nachbarschaftseffekt von Wolfsabschüssen auf Nutztierrisse.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1371/journal.pone.0189729.
  Anmerkung: Frei abrufbar (Open Access, CC BY); im Faktencheck nur aus Zeitgründen nicht gelesen. Korrektur vom Dezember 2018 mitbeachten.
  Suche: `"Killing wolves to prevent predation on livestock may protect one farm but harm neighbors" Santiago-Avila 2018 doi:10.1371/journal.pone.0189729` · Kennung: `santiago-avila-2018-wolf-abschuss-nachbarn`
- **Schantz, Anna V.; Dörge, Dorian D.; Peter, Norbert; Klimpel, Sven (2023):** The hidden threat: Exploring the parasite burden and feeding habits of invasive raccoon dogs (Nyctereutes procyonoides) in central Europe. *International Journal for Parasitology: Parasites and Wildlife* 22: 155–166.
  DOI [10.1016/j.ijppaw.2023.10.004](<https://doi.org/10.1016/j.ijppaw.2023.10.004>) · Fundort <https://doi.org/10.1016/j.ijppaw.2023.10.004> · freie Fassung <https://europepmc.org/article/PMC/PMC10585636>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY-NC-ND), automatischer Abruf scheiterte). Wofür: Nahrung und Parasiten des Marderhunds in Deutschland.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.ijppaw.2023.10.004.
  Anmerkung: Steckbrief schantz-2023-marderhund-nahrung-parasiten beruht nur auf der Zusammenfassung.
  Suche: `"The hidden threat: Exploring the parasite burden and feeding habits of invasive raccoon dogs" Schantz 2023` · Kennung: `schantz-2023-marderhund-nahrung-parasiten`
- **Schröder, Felix; Oldorf, Melina A. P.; Heising, Kaja L. (2019):** Spatial relation between open landscapes and debarking hotspots by European bison (Bison bonasus) in the Rothaar Mountains. *European Bison Conservation Newsletter* 12: 5–16.
  Fundort <https://ojs.wisent.org/index.php/czasopismo/article/view/29> · freie Fassung <https://ojs.wisent.org/index.php/czasopismo/en/article/view/29/31>
  Hindernis: frei, von Hand abrufbar (CC BY 4.0; Artikelseite erreichbar, PDF-Download lieferte 404). Wofür: Lage der Schälschwerpunkte zu Fütterungen und Offenland im Rothaargebirge.
  Nachweis: verifiziert – Zeitschriftenseite https://ojs.wisent.org/index.php/czasopismo/article/view/29.
  Suche: `"Spatial relation between open landscapes and debarking hotspots by European bison (Bison bonasus) in the Rothaar Mountains" Schröder 2019 European Bison Conservation Newsletter` · Kennung: `schroeder-2019-wisent-schaele-rothaargebirge`
- **Treves, Adrian; Krofel, Miha; McManus, Jeannine (2016):** Predator control should not be a shot in the dark. *Frontiers in Ecology and the Environment* 14(7): 380–388.
  DOI [10.1002/fee.1312](<https://doi.org/10.1002/fee.1312>) · ISSN 1540-9295 · Fundort <https://doi.org/10.1002/fee.1312> · freie Fassung <https://onlinelibrary.wiley.com/doi/pdfdirect/10.1002/fee.1312>
  Hindernis: frei, von Hand abrufbar (beim Verlag frei lesbar (laut OpenAlex „bronze“), automatischer Abruf verweigert (HTTP 403); Autorenkopie mit Zertifikatsfehler). Wofür: Übersicht zur Belegqualität tödlicher und nicht tödlicher Methoden gegen Nutztierrisse.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1002/fee.1312.
  Suche: `"Predator control should not be a shot in the dark" Treves 2016 doi:10.1002/fee.1312` · Kennung: `treves-2016-predator-control`
- **Verwaltungsgericht Arnsberg, 8. Kammer (2025):** VG Arnsberg, Urteil vom 31.03.2025 – 8 K 4192/22 (Wisente im Rothaargebirge, tierschutzrechtliche Anordnungen).
  freie Fassung <https://www.justiz.nrw.de/nrwe/ovgs/vg_arnsberg/j2025/8_K_4192_22_Urteil_20250331.html>
  Hindernis: frei, von Hand abrufbar (frei in NRWE (Rechtsprechungsdatenbank NRW)). Wofür: Verantwortung für herrenlos erklärte Wisente nach Projektende.
  Nachweis: verifiziert – NRWE https://www.justiz.nrw.de/nrwe/ovgs/vg_arnsberg/j2025/8_K_4192_22_Urteil_20250331.html.
  Anmerkung: ECLI:DE:VGAR:2025:0331.8K4192.22.00. Steckbrief vg-arnsberg-2025-wisent beruht nur auf der Pressemitteilung vom 08.04.2025.
  Suche: `ECLI:DE:VGAR:2025:0331.8K4192.22.00` · Kennung: `vg-arnsberg-2025-8-k-4192-22`
- **Westekemper, Katharina (2022):** Impacts of landscape fragmentation on red deer (Cervus elaphus) and European wildcat (Felis silvestris silvestris): a nation-wide landscape genetic analysis. Dissertation, Georg-August-Universität Göttingen.
  URN urn:nbn:de:gbv:7-ediss-13992-0 · DNB <https://d-nb.info/1255847034> · Fundort <https://d-nb.info/1255847034> · freie Fassung <https://nbn-resolving.org/urn:nbn:de:gbv:7-ediss-13992-0>
  Hindernis: frei, von Hand abrufbar (frei auf eDiss Göttingen, automatischer Abruf früher abgewiesen). Wofür: Genetische Isolation von Rotwildvorkommen durch Zerschneidung (auch Thüringer Vorkommen).
  Nachweis: verifiziert – DNB https://d-nb.info/1255847034.
  Suche: `"Impacts of landscape fragmentation on red deer" Westekemper Dissertation Göttingen 2022` · Kennung: `westekemper-2022-landschaftsgenetik-rotwild`

### Vögel, Klanglandschaft und akustisches Monitoring

- **Buxton, Rachel T.; McKenna, Megan F.; Clapp, Mary; Meyer, Erik; Stabenau, Erik; Angeloni, Lisa M; Crooks, Kevin; Wittemyer, George (2018):** Efficacy of extracting indices from large-scale acoustic recordings to monitor biodiversity. *Conservation Biology* 32(5): 1174-1184.
  DOI [10.1111/cobi.13119](<https://doi.org/10.1111/cobi.13119>) · ISSN 0888-8892 · PMID 29676813 · Fundort <https://doi.org/10.1111/cobi.13119> · freie Fassung <https://conbio.onlinelibrary.wiley.com/doi/10.1111/cobi.13119>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY) bei Wiley). Wofür: Akustische Indizes und passives akustisches Monitoring: Aussagekraft.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/cobi.13119; OpenAlex https://openalex.org/W2799811907.
  Suche: `"Efficacy of extracting indices from large-scale acoustic recordings to monitor biodiversity" Buxton 2018` · Kennung: `buxton-2018-akustische-indizes-monitoring`
- **Da Silva, Arnaud; Samplonius, Jelmer M.; Schlicht, Emmi; Valcu, Mihai; Kempenaers, Bart (2014):** Artificial night lighting rather than traffic noise affects the daily timing of dawn and dusk singing in common European songbirds. *Behavioral Ecology* 25(5): 1037-1047.
  DOI [10.1093/beheco/aru103](<https://doi.org/10.1093/beheco/aru103>) · ISSN 1045-2249 · Fundort <https://doi.org/10.1093/beheco/aru103> · freie Fassung <https://pure.rug.nl/ws/files/90256460/Artificial_night_lighting_rather_than_traffic_noise_affects_the_daily_timing_of_dawn.pdf>
  Hindernis: frei, von Hand abrufbar (freie Autorenfassung im Repositorium der Universität Groningen). Wofür: Morgenchor: Licht und Gesangsbeginn der Waldvögel.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1093/beheco/aru103; OpenAlex https://openalex.org/W2167101654.
  Suche: `"Artificial night lighting rather than traffic noise affects the daily timing of dawn and dusk singing in common European songbirds" Da Silva 2014` · Kennung: `da-silva-2014-nachtbeleuchtung-verkehrslaerm`
- **Da Silva, Arnaud; Kempenaers, Bart (2017):** Singing from North to South: Latitudinal variation in timing of dawn singing under natural and artificial light conditions. *Journal of Animal Ecology* 86(6): 1286-1297.
  DOI [10.1111/1365-2656.12739](<https://doi.org/10.1111/1365-2656.12739>) · ISSN 0021-8790 · PMID 28796893 · Fundort <https://doi.org/10.1111/1365-2656.12739> · freie Fassung <https://besjournals.onlinelibrary.wiley.com/doi/10.1111/1365-2656.12739>
  Hindernis: frei, von Hand abrufbar (Verlagsfassung frei lesbar (Wiley, bronze)). Wofür: Morgenchor: Licht und Gesangsbeginn der Waldvögel.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/1365-2656.12739; OpenAlex https://openalex.org/W2743578328.
  Suche: `"Singing from North to South: Latitudinal variation in timing of dawn singing under natural and artificial light conditions" Da Silva 2017` · Kennung: `da-silva-2017-breitengrad-morgengesang`
- **Eldridge, Alice; Guyot, Patrice; Moscoso, Paola; Johnston, Alison; Eyre-Walker, Ying; Peck, Mika (2018):** Sounding out ecoacoustic metrics: Avian species richness is predicted by acoustic indices in temperate but not tropical habitats. *Ecological Indicators* 95: 939-952.
  DOI [10.1016/j.ecolind.2018.06.012](<https://doi.org/10.1016/j.ecolind.2018.06.012>) · ISSN 1470-160X · Fundort <https://doi.org/10.1016/j.ecolind.2018.06.012> · freie Fassung <http://oatao.univ-toulouse.fr/22642/>
  Hindernis: frei, von Hand abrufbar (freie Autorenfassung im Repositorium OATAO (Toulouse)). Wofür: Akustische Indizes und passives akustisches Monitoring: Aussagekraft.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.ecolind.2018.06.012; OpenAlex https://openalex.org/W2884602043.
  Suche: `"Sounding out ecoacoustic metrics: Avian species richness is predicted by acoustic indices in temperate but not tropical habitats" Eldridge 2018` · Kennung: `eldridge-2018-ecoacoustic-metrics`
- **Fairbrass, Alison J.; Rennert, Peter; Williams, Carol; Titheridge, Helena; Jones, Kate E. (2017):** Biases of acoustic indices measuring biodiversity in urban areas. *Ecological Indicators* 83: 169-177.
  DOI [10.1016/j.ecolind.2017.07.064](<https://doi.org/10.1016/j.ecolind.2017.07.064>) · ISSN 1470-160X · Fundort <https://doi.org/10.1016/j.ecolind.2017.07.064> · freie Fassung <https://www.sciencedirect.com/science/article/pii/S1470160X17304752>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY) bei Elsevier). Wofür: Akustische Indizes und passives akustisches Monitoring: Aussagekraft.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.ecolind.2017.07.064; OpenAlex https://openalex.org/W2740570950.
  Suche: `"Biases of acoustic indices measuring biodiversity in urban areas" Fairbrass 2017` · Kennung: `fairbrass-2017-akustische-indizes-stadt`
- **Gasc, Amandine; Francomano, Dante; Dunning, John B.; Pijanowski, Bryan C. (2017):** Future directions for soundscape ecology: The importance of ornithological contributions. *The Auk* 134(1): 215-228.
  DOI [10.1642/auk-16-124.1](<https://doi.org/10.1642/auk-16-124.1>) · ISSN 0004-8038 · Fundort <https://doi.org/10.1642/auk-16-124.1> · freie Fassung <https://academic.oup.com/auk/article-pdf/134/1/215/28214896/auk0215.pdf>
  Hindernis: frei, von Hand abrufbar (Verlagsfassung frei lesbar (The Auk, bronze)). Wofür: Akustische Indizes und passives akustisches Monitoring: Aussagekraft.
  Nachweis: teilweise bestätigt – Crossref https://api.crossref.org/works/10.1642/auk-16-124.1; OpenAlex https://openalex.org/W2563550206.
  Anmerkung: Zuordnung unsicher: Die bisherige Angabe nennt nur „Gasc u. a. (2017)“. Gewählt wurde der Übersichtsartikel in The Auk; ein weiterer Kandidat ist Gasc, A. u. a. (2017/2018) zu Soundscapes nach Waldbrand (Landscape Ecology).
  Suche: `"Future directions for soundscape ecology: The importance of ornithological contributions" Gasc 2017` · Kennung: `gasc-2017-soundscape-ornithologie`
- **Kahl, Stefan; Wood, Connor M.; Eibl, Maximilian; Klinck, Holger (2021):** BirdNET: A deep learning solution for avian diversity monitoring. *Ecological Informatics* 61: 101236.
  DOI [10.1016/j.ecoinf.2021.101236](<https://doi.org/10.1016/j.ecoinf.2021.101236>) · ISSN 1574-9541 · Fundort <https://doi.org/10.1016/j.ecoinf.2021.101236> · freie Fassung <https://www.sciencedirect.com/science/article/pii/S1574954121000273>
  Hindernis: frei, von Hand abrufbar (Verlagsfassung Open Access (Elsevier, hybrid); Verlagsseite sperrte den automatischen Abruf). Wofür: Grundlagenartikel BirdNET: Artenzahl und Erkennungsgüte im Original.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.ecoinf.2021.101236; OpenAlex https://openalex.org/W3121931845.
  Suche: `"BirdNET: A deep learning solution for avian diversity monitoring" Kahl 2021` · Kennung: `kahl-2021-birdnet`
- **Kempenaers, Bart; Borgström, Pernilla; Loës, Peter; Schlicht, Emmi; Valcu, Mihai (2010):** Artificial Night Lighting Affects Dawn Song, Extra-Pair Siring Success, and Lay Date in Songbirds. *Current Biology* 20(19): 1735-1739.
  DOI [10.1016/j.cub.2010.08.028](<https://doi.org/10.1016/j.cub.2010.08.028>) · ISSN 0960-9822 · PMID 20850324 · Fundort <https://doi.org/10.1016/j.cub.2010.08.028> · freie Fassung <https://www.cell.com/article/S0960982210010183/pdf>
  Hindernis: frei, von Hand abrufbar (Verlagsfassung frei (Cell Press, Open-Archive)). Wofür: Morgenchor: Licht und Gesangsbeginn der Waldvögel.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.cub.2010.08.028; OpenAlex https://openalex.org/W2030709414.
  Suche: `"Artificial Night Lighting Affects Dawn Song, Extra-Pair Siring Success, and Lay Date in Songbirds" Kempenaers 2010` · Kennung: `kempenaers-2010-nachtbeleuchtung-morgengesang`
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
- **Ross, Samuel R. P.-J.; O'Connell, Darren P.; Deichmann, Jessica L.; Desjonquères, Camille; Gasc, Amandine; Phillips, Jennifer N.; Sethi, Sarab S.; Wood, Connor M.; Burivalova, Zuzana (2023):** Passive acoustic monitoring provides a fresh perspective on fundamental ecological questions. *Functional Ecology* 37(4): 959-975.
  DOI [10.1111/1365-2435.14275](<https://doi.org/10.1111/1365-2435.14275>) · ISSN 0269-8463 · Fundort <https://doi.org/10.1111/1365-2435.14275> · freie Fassung <https://besjournals.onlinelibrary.wiley.com/doi/10.1111/1365-2435.14275>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY) bei Wiley). Wofür: Akustische Indizes und passives akustisches Monitoring: Aussagekraft.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1111/1365-2435.14275; OpenAlex https://openalex.org/W4317617284.
  Suche: `"Passive acoustic monitoring provides a fresh perspective on fundamental ecological questions" Ross 2023` · Kennung: `ross-2023-passives-akustisches-monitoring`
- **Stichting Xeno-canto voor Natuurgeluiden (Xeno-canto Foundation) (o. J.):** Xeno-canto: Liste der Arten mit eingeschränktem Zugang (restricted/sensitive species).
  Hindernis: frei, von Hand abrufbar (Website mit Bot-Schutz). Wofür: Welche empfindlichen Arten nicht frei abspielbar oder herunterladbar sind.
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel; genaue Seite nicht ermittelt (Bot-Schutz).
  Suche: `xeno-canto restricted species sensitive species list` · Kennung: `xeno-canto-laufend-gesperrte-arten`
- **Stichting Xeno-canto voor Natuurgeluiden (Xeno-canto Foundation) (o. J.):** Xeno-canto: Terms of use.
  freie Fassung <https://xeno-canto.org/about/terms>
  Hindernis: frei, von Hand abrufbar (Website mit Bot-Schutz). Wofür: Nutzungsbedingungen für Tonaufnahmen und Spektrogramme.
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel und vermutete URL, wegen Bot-Schutz nicht geprüft. Lizenzen je Aufnahme über GBIF belegt (Steckbrief gbif-2026-xeno-canto-datensaetze).
  Suche: `xeno-canto terms of use` · Kennung: `xeno-canto-laufend-nutzungsbedingungen`
- **Thomas, Robert J.; Székely, Tamás; Cuthill, Innes C.; Harper, David G. C.; Newson, Stuart E.; Frayling, Tim D.; Wallis, Paul D. (2002):** Eye size in birds and the timing of song at dawn. *Proceedings of the Royal Society of London. Series B: Biological Sciences* 269(1493): 831-837.
  DOI [10.1098/rspb.2001.1941](<https://doi.org/10.1098/rspb.2001.1941>) · ISSN 0962-8452 · PMID 11958715 · Fundort <https://doi.org/10.1098/rspb.2001.1941> · freie Fassung <https://pmc.ncbi.nlm.nih.gov/articles/PMC1690967/>
  Hindernis: frei, von Hand abrufbar (freie Fassung in PubMed Central). Wofür: Morgenchor: Licht und Gesangsbeginn der Waldvögel.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1098/rspb.2001.1941; OpenAlex https://openalex.org/W1976108536.
  Anmerkung: Crossref schreibt den Zweitautor fehlerhaft „Széskely“; richtig Székely (OpenAlex).
  Suche: `"Eye size in birds and the timing of song at dawn" Thomas 2002` · Kennung: `thomas-2002-augengroesse-gesangsbeginn`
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

- **Araújo, Miguel B.; Alagador, Diogo (2024):** Expanding European protected areas through rewilding. *Current Biology* 34(17): 3931–3940.e5.
  DOI [10.1016/j.cub.2024.07.045](<https://doi.org/10.1016/j.cub.2024.07.045>) · ISSN 0960-9822 · Fundort <https://doi.org/10.1016/j.cub.2024.07.045>
  Hindernis: frei, von Hand abrufbar (laut Europe PMC CC BY, aber kein PMC-Volltext; Verlagsseite und Repositorium der Universität Évora lieferten Abrufwerkzeugen keine PDF (HTTP 403 bzw. HTML)). Wofür: Anteil europäischer Schutzgebiete und Flächen, die sich für passives Rewilding eignen; Prüfung der Webinar-Angabe „rund 20 % der Schutzgebietsfläche“ (Faktencheck FC-N02).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.cub.2024.07.045.
  Suche: `"Expanding European protected areas through rewilding" Araújo Alagador 2024 Current Biology` · Kennung: `araujo-2024-rewilding-schutzgebiete-europa`
- **Bundesamt für Naturschutz (BfN) (2024):** FFH-Handbuch, Teilband 2: Wälder (Lebensraumtypen 9000).
  freie Fassung <https://www.bfn.de/sites/default/files/2024-05/FFH-Handbuch%20Teilband%202_9000_klein.pdf>
  Hindernis: frei, von Hand abrufbar (frei auf bfn.de). Wofür: Beschreibung und Bewertung der Wald-Lebensraumtypen in Deutschland.
  Nachweis: teilweise bestätigt – bfn.de https://www.bfn.de/sites/default/files/2024-05/FFH-Handbuch%20Teilband%202_9000_klein.pdf.
  Anmerkung: Titel nach Dateiname, Jahr nach Ablagepfad (05/2024); genauer Titel, Herausgeber und Reihe nicht bestätigt.
  Suche: `BfN FFH-Handbuch Teilband 2 Wälder 9000` · Kennung: `bfn-2024-ffh-handbuch-teilband-2-waelder`
- **Bundesamt für Naturschutz (BfN) (2025):** Nationaler FFH-Bericht 2025 (Art. 17) – Bewertungsübersicht der Lebensraumtypen, kontinentale Region.
  freie Fassung <https://www.bfn.de/sites/default/files/2025-08/Bewertungs%C3%BCbersicht_LRT_KON_bf.pdf>
  Hindernis: frei, von Hand abrufbar (frei auf bfn.de). Wofür: Erhaltungszustand der Wald-LRT in der kontinentalen Region 2025.
  Nachweis: teilweise bestätigt – bfn.de https://www.bfn.de/sites/default/files/2025-08/Bewertungs%C3%BCbersicht_LRT_KON_bf.pdf.
  Anmerkung: Titel nach Dateiname; Varianten für ATL/ALP und Arten auf bfn.de. Vergleich: FFH-Bericht 2019 als Steckbrief bmu-2020-ffh-bericht-2019-lrt.
  Suche: `BfN FFH-Bericht 2025 Bewertungsübersicht LRT KON` · Kennung: `bfn-2025-ffh-bericht-lrt-kon`
- **Bundesministerium für Umwelt, Naturschutz und nukleare Sicherheit (BMU); Bundesamt für Naturschutz (BfN) (2018):** Qualitätskriterien für großflächige Wildnisgebiete im Sinne der Nationalen Strategie zur biologischen Vielfalt.
  freie Fassung <https://www.bfn.de/sites/default/files/2021-09/BMU_BfN_Kriterien_Wildnisgebiete_Bund_Laender_20180503_barrierefrei%20%281%29.pdf>
  Hindernis: frei, von Hand abrufbar (frei auf bfn.de). Wofür: Kriterien für Wildnisgebiete (Größe, Zerschneidung, Nutzungsfreiheit).
  Nachweis: teilweise bestätigt – bfn.de (Datei Stand 03.05.2018) https://www.bfn.de/sites/default/files/2021-09/BMU_BfN_Kriterien_Wildnisgebiete_Bund_Laender_20180503_barrierefrei%20%281%29.pdf.
  Anmerkung: Mit den Ländern abgestimmte Fachposition, Stand 03.05.2018; Titel nach Zitat in BfN-PraxisInfo 8 (DNB https://d-nb.info/1370183038), Wortlaut des Titelblatts nicht geprüft.
  Suche: `Qualitätskriterien großflächige Wildnisgebiete BMU BfN 03.05.2018` · Kennung: `bmu-bfn-2018-qualitaetskriterien-wildnisgebiete`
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
- **Castro Monzon, Federico; Rödel, Mark-Oliver; Ruland, Florian; Parra-Olea, Gabriela; Jeschke, Jonathan M. (2022):** Batrachochytrium salamandrivorans' Amphibian Host Species and Invasion Range. *EcoHealth* 19(4): 475–486.
  DOI [10.1007/s10393-022-01620-9](<https://doi.org/10.1007/s10393-022-01620-9>) · ISSN 1612-9202 · Fundort <https://doi.org/10.1007/s10393-022-01620-9> · freie Fassung <https://doi.org/10.1007/s10393-022-01620-9>
  Hindernis: frei, von Hand abrufbar (CC BY; PubMed Central mit Captcha, Verlagsfassung frei). Wofür: Wirtsarten und Ausbreitungsgebiet von Bsal (Volltext).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10393-022-01620-9.
  Anmerkung: Steckbrief castro-monzon-2022-bsal-wirte beruht nur auf der Zusammenfassung.
  Suche: `"Batrachochytrium salamandrivorans' Amphibian Host Species and Invasion Range" Castro Monzon 2022` · Kennung: `castro-monzon-2022-bsal-wirte`
- **Christensen, Morten (2004):** Wood-inhabiting Fungi as Indicators of Nature Value in European Beech Forests. In: Marchetti, Marco (Hrsg.): *Monitoring and Indicators of Forest Biodiversity in Europe – From Ideas to Operationality*. European Forest Institute, S. 229.
  freie Fassung <https://efi.int/sites/default/files/files/publication-bank/2018/proc51_net.pdf>
  Hindernis: frei, von Hand abrufbar (Tagungsband als freies PDF beim European Forest Institute; bisher als nicht frei geführt). Wofür: Primärquelle der europäischen Indikatorliste holzbewohnender Pilze alter Buchenwälder.
  Nachweis: teilweise bestätigt – Inhaltsverzeichnis EFI Proceedings 51 https://efi.int/sites/default/files/files/publication-bank/2018/proc51_net.pdf.
  Anmerkung: Inhaltsverzeichnis nennt nur „Christensen et al.“, Beginn S. 229; Mitautoren (üblich zitiert: Heilmann-Clausen, J.; Walleyn, R.; Adamčík, S.) und Endseite nicht bestätigt.
  Suche: `"Wood-inhabiting Fungi as Indicators of Nature Value in European Beech Forests" Christensen EFI Proceedings 51` · Kennung: `christensen-2004-indikatorpilze-buche`
- **Goßner, Martin (2004):** Diversität und Struktur arborikoler Arthropodenzönosen fremdländischer und einheimischer Baumarten: ein Beitrag zur Bewertung des Anbaus von Douglasie (Pseudotsuga menziesii (Mirb.) Franco) und Roteiche (Quercus rubra L.). Dissertation, Technische Universität München. Berlin: NEOBIOTA. (Neobiota Bd. 5).
  URN urn:nbn:de:bvb:91-diss2004032911611 · DNB <https://d-nb.info/973685573> · Fundort <https://d-nb.info/973685573> · freie Fassung <https://d-nb.info/97204258X/34>
  Hindernis: frei, von Hand abrufbar (Dissertationsfassung frei als PDF (DNB-Archiv, mediaTUM)). Wofür: Originaldaten zur Insektenfauna auf Douglasie und Roteiche im Vergleich mit heimischen Baumarten.
  Nachweis: verifiziert – DNB https://d-nb.info/973685573 (Neobiota-Ausgabe) und https://d-nb.info/97204258X (Online-Dissertation).
  Anmerkung: Frei abrufbar: Die Dissertationsfassung (TU München 2004, DNB-IDN 97204258X, PDF ca. 25 MB) ließ sich automatisch laden; Untertitel der Dissertation abweichend („Untersuchung ausgewählter Arthropodengruppen für eine faunistisch-ökologische Bewertung …“). Inhaltsgleichheit mit Neobiota Bd. 5 (IV, 241, LXIX S.) nicht geprüft.
  Suche: `"Diversität und Struktur arborikoler Arthropodenzönosen fremdländischer und einheimischer Baumarten" Goßner 2004` · Kennung: `gossner-2004-arthropoden-douglasie-roteiche`
- **Großmann, Josef; Carlson, Lena; Kändler, Gerald; Pyttel, Patrick; Kleinschmit, Jörg R. G.; Bauhus, Jürgen (2023):** Evaluating retention forestry 10 years after its introduction in temperate forests regarding the provision of tree-related microhabitats and dead wood. *European Journal of Forest Research* 142(5): 1125–1147.
  DOI [10.1007/s10342-023-01581-w](<https://doi.org/10.1007/s10342-023-01581-w>) · ISSN 1612-4669 · Fundort <https://doi.org/10.1007/s10342-023-01581-w> · freie Fassung <https://doi.org/10.1007/s10342-023-01581-w>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY 4.0) beim Verlag; bisher irrtümlich als nicht frei geführt). Wofür: Wirkung von Habitatbaumgruppen/Alt- und Totholzkonzept auf Mikrohabitate und Totholz.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s10342-023-01581-w.
  Anmerkung: „Großmann u. a. (2023)“ ohne Titel angegeben; zugeordnet als passendste Arbeit zu Mikrohabitaten und Totholz (Unsicherheit der Zuordnung gering).
  Suche: `"Evaluating retention forestry 10 years after its introduction" Großmann 2023` · Kennung: `grossmann-2023-retention-mikrohabitate`
- **Henriksson, Nils; Marshall, John; Högberg, Mona N.; Högberg, Peter; Polle, Andrea; Franklin, Oskar; Näsholm, Torgny (2023):** Re-examining the evidence for the mother tree hypothesis – resource sharing among trees via ectomycorrhizal networks. *New Phytologist* 239(1): 19–28.
  DOI [10.1111/nph.18935](<https://doi.org/10.1111/nph.18935>) · ISSN 0028-646X · PMID 37149889 · Fundort <https://doi.org/10.1111/nph.18935> · freie Fassung <https://pure.iiasa.ac.at/id/eprint/18780/>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY-NC); Wiley sperrt automatische Abrufe (403), Kopien in Repositorien (IIASA, SLU)). Wofür: Dritte Primärquelle der Kritik an der Mutterbaum- und Mykorrhizanetz-These.
  Nachweis: verifiziert – https://api.crossref.org/works/10.1111/nph.18935.
  Anmerkung: Frei abrufbar (Open Access).
  Suche: `"Re-examining the evidence for the mother tree hypothesis" Henriksson 2023 New Phytologist` · Kennung: `henriksson-2023-mother-tree-hypothesis`
- **Klausnitzer, Bernhard (2012):** Rezension: Weigel, A. & Apfel, W. (2011): Käfer im Nationalpark Hainich. *Entomologische Nachrichten und Berichte* 56(2): 173.
  freie Fassung <https://www.zobodat.at/pdf/EntBer_56_0173.pdf>
  Hindernis: frei, von Hand abrufbar (frei auf Zobodat). Wofür: Einordnung der Hainich-Käfermonografie (Holzkäfer).
  Nachweis: teilweise bestätigt – Zobodat https://www.zobodat.at/pdf/EntBer_56_0173.pdf.
  Anmerkung: Zeitschrift heißt „Entomologische Nachrichten und Berichte“ (bisher „Entomologische Berichte“). Rezensent und Heft nach Suchtreffer, Rezensionstitel als Arbeitstitel. Die rezensierte Monografie selbst (Weigel & Apfel 2011) ist nicht Gegenstand dieses Eintrags.
  Suche: `Entomologische Nachrichten und Berichte 56 173 Klausnitzer Käfer im Nationalpark Hainich` · Kennung: `klausnitzer-2012-rezension-hainich-kaefer`
- **Law, Alan; Gaywood, Martin J.; Jones, Kevin C.; Ramsay, Paul; Willby, Nigel J. (2017):** Using ecosystem engineers as tools in habitat restoration and rewilding: beaver and wetlands. *Science of The Total Environment* 605–606: 1021–1030.
  DOI [10.1016/j.scitotenv.2017.06.173](<https://doi.org/10.1016/j.scitotenv.2017.06.173>) · ISSN 0048-9697 · Fundort <https://doi.org/10.1016/j.scitotenv.2017.06.173> · freie Fassung <https://doi.org/10.1016/j.scitotenv.2017.06.173>
  Hindernis: frei, von Hand abrufbar (Open Access beim Verlag (laut OpenAlex CC BY), automatischer Abruf verweigert (HTTP 403)). Wofür: Artenvielfalt an Biberfeuchtgebieten in Schottland.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.scitotenv.2017.06.173.
  Anmerkung: Bericht nennt „Law u. a. 2016/2017, Ecohydrology / STOTEN“ ohne genauen Titel; zugeordnet wurde die thematisch passende STOTEN-Arbeit. Möglich ist auch Law, McLean, Willby 2016, Freshwater Biology 61(4), 486–499, doi:10.1111/fwb.12721 (Biber in Agrarbächen, Schottland).
  Suche: `"Using ecosystem engineers as tools in habitat restoration and rewilding: beaver and wetlands" Law 2017 doi:10.1016/j.scitotenv.2017.06.173` · Kennung: `law-2017-biber-feuchtgebiete-rewilding`
- **Lötters, S.; Wagner, N.; Albaladejo, G.; Böning, P.; Dalbeck, L.; Düssel, H.; Feldmeier, S.; Guschal, M.; Kirst, K.; Ohlhoff, D.; Preissler, K.; Reinhardt, T.; Schlüpmann, M.; Schulte, U.; Schulz, V.; Steinfartz, S.; Twietmeyer, S.; Veith, M.; Vences, M.; Wegge, J. (2020):** The amphibian pathogen Batrachochytrium salamandrivorans in the hotspot of its European invasive range: past – present – future. *Salamandra* 56(3): 173–188.
  freie Fassung <https://www.salamandra-journal.com/index.php/contents/2020-vol-56/1979-loetters-s-n-wagner-g-albaladejo-p-boening-l-dalbeck-h-duessel-s-feldmeier-m-guschal-k-kirst-d-ohl-hoff-k-preissler-t-reinhardt-m-schluepmann-u-schulte-v-schulz-s-steinfartz-s-twietmeyer-m-veith-m-vences-j-wegge>
  Hindernis: frei, von Hand abrufbar (Open-Access-Zeitschrift der DGHT; Artikelseite leitete beim Abruf auf die Startseite um). Wofür: Übersicht zu Bsal in Deutschland (Ausbreitung, Wirte, Folgen für den Feuersalamander).
  Nachweis: teilweise bestätigt – Salamandra, Inhaltsverzeichnis Bd. 56 (2020) https://www.salamandra-journal.com/index.php/contents/2020-vol-56 (über Websuche bestätigt).
  Anmerkung: Bisheriger Titel war eine Umschreibung. Titel, Heft 3 und S. 173–188 über die Zeitschriftenseite (Suchmaschinenauszug) bestätigt; Autoren nur mit Initialen aus der Artikeladresse.
  Suche: `"The amphibian pathogen Batrachochytrium salamandrivorans in the hotspot of its European invasive range" Lötters 2020 Salamandra` · Kennung: `loetters-2020-bsal-hotspot`
- **Nehring, Stefan; Kowarik, Ingo; Rabitsch, Wolfgang; Essl, Franz (Hrsg.) (2013):** Naturschutzfachliche Invasivitätsbewertungen für in Deutschland wild lebende gebietsfremde Gefäßpflanzen. Bundesamt für Naturschutz (BfN). Bonn: Bundesamt für Naturschutz. (BfN-Skripten 352).
  ISBN 978-3-89624-087-3 · URN urn:nbn:de:hbz:b219-4487 · DNB <https://d-nb.info/1046821172> · freie Fassung <https://bfn.bsz-bw.de/frontdoor/index/index/docId/448>
  Hindernis: frei, von Hand abrufbar (frei im BfN-Repositorium). Wofür: Invasivitätseinstufung gebietsfremder Gehölze und Pflanzen im Wald.
  Nachweis: verifiziert – DNB https://d-nb.info/1046821172; Online-Ausgabe https://d-nb.info/1273115287.
  Anmerkung: Untertitel: unter Verwendung von Ergebnissen aus den F+E-Vorhaben FKZ 806-82-330, 3510-86-0500 und 3511-86-0300. 202 S.
  Suche: `BfN-Skripten 352 Invasivitätsbewertungen gebietsfremde Gefäßpflanzen Nehring 2013` · Kennung: `nehring-2013-bfn-skripten-352`
- **Nussbaumer, Anita; Meusburger, Katrin; Schmitt, Maria; Waldner, Peter; Gehrig, Regula; Haeni, Matthias; Rigling, Andreas; Brunner, Ivano; Thimonier, Anne (2020):** Extreme summer heat and drought lead to early fruit abortion in European beech. *Scientific Reports* 10: 5334.
  DOI [10.1038/s41598-020-62073-0](<https://doi.org/10.1038/s41598-020-62073-0>) · ISSN 2045-2322 · Fundort <https://doi.org/10.1038/s41598-020-62073-0> · freie Fassung <https://doi.org/10.1038/s41598-020-62073-0>
  Hindernis: frei, von Hand abrufbar (Open-Access-Zeitschrift; bisher irrtümlich als Bezahlschranke geführt). Wofür: Hitze und Trockenheit als „Veto“ gegen Buchenmast.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1038/s41598-020-62073-0.
  Anmerkung: Seitenangabe = Artikelnummer 5334.
  Suche: `"Extreme summer heat and drought lead to early fruit abortion in European beech" Nussbaumer 2020` · Kennung: `nussbaumer-2020-hitze-buchenmast`
- **Pates, Nell J.; Boyce, Benjamin B.; Crawley, Michael J.; de Klee, Ivan; Estrada, Catalina; Green, Penny; Hodge, Josh A.; Learmonth, Rona; Loughlin, Eimear K.; Moye, Thomas J.; Pearce, Saskia I. L.; Sherlock, Megan; Pearse, William D. (2025):** Using landscape biodiversity metrics to assess rewilding: A comparison of the Knepp Estate and an agricultural baseline at Boothby Wildland. *Ecological Solutions and Evidence* 6(3): e70090.
  DOI [10.1002/2688-8319.70090](<https://doi.org/10.1002/2688-8319.70090>) · ISSN 2688-8319 · Fundort <https://doi.org/10.1002/2688-8319.70090> · freie Fassung <https://doi.org/10.1002/2688-8319.70090>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY 4.0)). Wofür: weitere begutachtete Knepp-Studie (Pflanzenvielfalt im Vergleich).
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1002/2688-8319.70090.
  Suche: `"Using landscape biodiversity metrics to assess rewilding" Knepp Boothby` · Kennung: `pates-2025-knepp-boothby`
- **Rosenthal, Gert; Mengel, Andreas; Reif, Albert; Opitz, Stefanie; Schoof, Nicolas; Reppin, Nicole (2015):** Umsetzung des 2 % - Ziels für Wildnisgebiete aus der Nationalen Biodiversitätsstrategie: Abschlussbericht des gleichnamigen F+E-Vorhabens (FKZ 3512 85 0300 unter Integration von Zusatzauswertungen, FKZ 3515 85 0900). Bundesamt für Naturschutz (BfN). Bonn: Bundesamt für Naturschutz. (BfN-Skripten 422).
  ISBN 978-3-89624-158-0 · URN urn:nbn:de:101:1-201602123251 · DNB <https://d-nb.info/1082431079> · freie Fassung <http://www.bfn.de/fileadmin/BfN/service/Dokumente/skripten/Skript422.pdf>
  Hindernis: frei, von Hand abrufbar (freies PDF beim BfN; bfn.de mit Zeitüberschreitungen). Wofür: Wildnis- und Rewilding-Ziele in Deutschland (bisher als Bewertung extensiver Beweidung geführt).
  Nachweis: verifiziert – DNB https://d-nb.info/1082431079.
  Anmerkung: Bisheriger Titel falsch: BfN-Skripten 422 behandelt das 2-%-Wildnisziel, nicht die Beweidung. Falls ein Werk zur extensiven Beweidung gemeint war, kommt in Frage: Rosenthal, G.; Schrautzer, J.; Eichberg, C.: Low-intensity grazing with domestic herbivores: a tool for maintaining and restoring plant diversity in temperate Europe (online frei, DNB https://d-nb.info/1095769944; Zeitschrift und Jahr nicht bestätigt).
  Suche: `"Umsetzung des 2%-Ziels für Wildnisgebiete" BfN-Skripten 422 Rosenthal 2015` · Kennung: `rosenthal-2015-wildnisgebiete-2-prozent`
- **Sands, Bryony; Wall, Richard (2018):** Sustained parasiticide use in cattle farming affects dung beetle functional assemblages. *Agriculture, Ecosystems & Environment* 265: 226–235.
  DOI [10.1016/j.agee.2018.06.012](<https://doi.org/10.1016/j.agee.2018.06.012>) · ISSN 0167-8809 · Fundort <https://doi.org/10.1016/j.agee.2018.06.012> · freie Fassung <https://hdl.handle.net/1983/0e66e1b8-a756-4968-9546-f2a4f7cac1a3>
  Hindernis: frei, von Hand abrufbar (frei, automatisch abrufbar (Repositorium der Universität Bristol)). Wofür: Wirkung von Entwurmungsmitteln auf Abundanz und Funktionsgruppen der Dungkäfer.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1016/j.agee.2018.06.012.
  Anmerkung: Frei abrufbar (Verlagsfassung im Repositorium, CC BY-NC-ND; bei der Nachprüfung abrufbar, im Faktencheck HTTP 403). Im Faktencheck nur die Zusammenfassung gelesen.
  Suche: `"Sustained parasiticide use in cattle farming affects dung beetle functional assemblages" Sands 2018 doi:10.1016/j.agee.2018.06.012` · Kennung: `sands-2018-parasitizide-dungkaefer`

### Recht, Betrieb, Ökonomie und Holzernte

- **Bundesministerium für Verbraucherschutz, Ernährung und Landwirtschaft (BMVEL) (2002):** Verordnung über die Zulassung von Ausgangsmaterial für forstliches Vermehrungsgut (Forstvermehrungsgut-Zulassungsverordnung – FoVZV). (BGBl. I 2002, S. 4721 (2003 I S. 50)).
  freie Fassung <https://www.gesetze-im-internet.de/fovzv/>
  Hindernis: frei, von Hand abrufbar (frei bei gesetze-im-internet.de; Server antwortete bei mehreren Versuchen nicht). Wofür: Anlagen 1 und 2: Mindestanforderungen an Erntebestände (u. a. Mindestbaumzahl und Merkmale) für die Zulassung von forstlichem Vermehrungsgut.
  Nachweis: verifiziert – nu:legal, konsolidierte Fassung mit Fundstelle https://recht.nulegal.eu/gesetze/FoVZV/1.
  Anmerkung: Rechtsnorm, frei im Netz; kein Beschaffungsfall im engeren Sinn. Ausfertigungsdatum laut Fundstelle Dezember 2002.
  Suche: `Forstvermehrungsgut-Zulassungsverordnung FoVZV Anlage 1 Anlage 2 gesetze-im-internet` · Kennung: `bmvel-2002-fovzv`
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
- **Gutachterausschüsse für Grundstückswerte in Thüringen / TLBG (o. J.):** Erläuterungen zu den Bodenrichtwerten für forstwirtschaftliche Flächen (BORIS-TH).
  Hindernis: frei, von Hand abrufbar (Geoportal und TLBG-Seiten mit Captcha). Wofür: Bedeutung und Abgrenzung der forstlichen Bodenrichtwerte (mit/ohne Aufwuchs).
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel. Die Bodenrichtwertdienste selbst sind belegt (Steckbrief gdi-th-2026-boris-th-bodenrichtwerte), die Erläuterungsseite konnte wegen Captcha nicht gelesen werden.
  Suche: `BORIS-TH Erläuterungen Bodenrichtwerte forstwirtschaftliche Flächen Thüringen Gutachterausschuss` · Kennung: `gutachterausschuesse-th-laufend-forstliche-bodenrichtwerte`
- **Götz, Markus; Schaller, Stella; Wolters, Stephan (2018):** Freiwillige CO2-Kompensation durch Klimaschutzprojekte. Umweltbundesamt. Dessau-Roßlau: Umweltbundesamt. (Ratgeber).
  DOI [10.60810/openumwelt-3720](<https://doi.org/10.60810/openumwelt-3720>) · DNB <https://d-nb.info/1368516327> · Fundort <https://doi.org/10.60810/openumwelt-3720> · freie Fassung <https://openumwelt.de/bitstreams/d08f34e6-1c03-411b-b431-82b4f1e83280/download>
  Hindernis: frei, von Hand abrufbar (frei im Repositorium OpenUmwelt; die PDF-Adresse auf umweltbundesamt.de lieferte eine Abwehrseite). Wofür: Amtliche Haltung des UBA zu inländischen Waldprojekten in der freiwilligen Kompensation.
  Nachweis: verifiziert – DNB https://d-nb.info/1368516327.
  Anmerkung: frei abrufbar: PDF über OpenUmwelt automatisch abrufbar (Abruf gelang). Druckfassung Stand Juli 2018, 42 S. (DNB 1163366129).
  Suche: `"Freiwillige CO2-Kompensation durch Klimaschutzprojekte" Umweltbundesamt 2018 Ratgeber` · Kennung: `uba-2018-freiwillige-co2-kompensation`
- **Heindl, Ulrich; Pausch, Reinhard (2007):** Nadelstarkholz erwünscht. *LWF aktuell* 59: 6–7.
  freie Fassung <https://lfl.bayern.de/mam/cms04/service/dateien/a59_forsttechnik_im_dienste_der_nachhaltigkeit_gesamtheft.pdf>
  Hindernis: frei, von Hand abrufbar (Gesamtheft frei als PDF bei der Bayerischen Landesanstalt). Wofür: Ernte und Vermarktung von Nadelstarkholz.
  Nachweis: teilweise bestätigt – Inhaltsverzeichnis LWF aktuell 59 „Forsttechnik im Dienste der Nachhaltigkeit“ https://lfl.bayern.de/mam/cms04/service/dateien/a59_forsttechnik_im_dienste_der_nachhaltigkeit_gesamtheft.pdf.
  Anmerkung: Heftthema „Forsttechnik im Dienste der Nachhaltigkeit“; Inhaltsverzeichnis nennt S. 6, Endseite 7 nicht geprüft. Vornamen laut Inhaltsverzeichnis.
  Suche: `"Nadelstarkholz erwünscht" Heindl Pausch LWF aktuell 59 2007` · Kennung: `heindl-2007-nadelstarkholz`
- **Holzfeind, Thomas; Visser, Rien; Chung, Woodam; Holzleitner, Franz; Erber, Gernot (2020):** Development and Benefits of Winch-Assist Harvesting. *Current Forestry Reports* 6(3): 201–209.
  DOI [10.1007/s40725-020-00121-8](<https://doi.org/10.1007/s40725-020-00121-8>) · ISSN 2198-6436 · Fundort <https://doi.org/10.1007/s40725-020-00121-8> · freie Fassung <https://link.springer.com/content/pdf/10.1007/s40725-020-00121-8.pdf>
  Hindernis: frei, von Hand abrufbar (Open Access (CC BY 4.0) beim Verlag; automatischer Abruf wurde auf eine Anmeldeseite umgeleitet). Wofür: Einsatzgrenzen, Arbeitssicherheit und Bodenwirkung der Traktionswinde am Steilhang.
  Nachweis: verifiziert – Crossref https://api.crossref.org/works/10.1007/s40725-020-00121-8.
  Suche: `"Development and Benefits of Winch-Assist Harvesting" Holzfeind 2020` · Kennung: `holzfeind-2020-traktionswinde-uebersicht`
- **Kownatzki, Dierk; von Blomberg, Moritz; Demant, Laura (2018):** Status quo der Umsetzung von Naturschutz im Wald gegen Entgelt in Deutschland: Ergebnisse einer Befragung von Stiftungen. Thünen-Institut, Braunschweig. (Thünen Working Paper 82).
  DOI [10.3220/WP1513066749000](<https://doi.org/10.3220/WP1513066749000>) · DNB <https://d-nb.info/114983305X> · freie Fassung <http://literatur.thuenen.de/digbib_extern/dn059474.pdf>
  Hindernis: frei, von Hand abrufbar (frei beim Thünen-Institut). Wofür: Naturschutz im Wald gegen Entgelt und Stiftungen als Waldbesitzer.
  Nachweis: verifiziert – DNB https://d-nb.info/114983305X.
  Anmerkung: Inhalt passt nicht zu „Wasser- und Moormaßnahmen“; Zuordnung zur Recherche „Betrieb und Menschen“ (Stiftungen). Erscheinungsjahr laut DNB 2018 (Online-Bereitstellung Dez. 2017). Frei (bisher „nicht frei zugänglich“).
  Suche: `"Status quo der Umsetzung von Naturschutz im Wald gegen Entgelt" Thünen Working Paper 82` · Kennung: `kownatzki-2018-naturschutz-gegen-entgelt`
- **Müller, Niclas; Franz, Kristin; Seintsch, Björn (2024):** Testbetriebsnetz Forst des BMEL: Grundlagen, Status Quo und zukünftiger Informationsbedarf. Thünen-Institut, Braunschweig. (Thünen Working Paper 254).
  DOI [10.3220/WP1733128022000](<https://doi.org/10.3220/WP1733128022000>) · DNB <https://d-nb.info/1350610917> · freie Fassung <https://doi.org/10.3220/WP1733128022000>
  Hindernis: frei, von Hand abrufbar (frei beim Thünen-Institut). Wofür: Grundlagen des Testbetriebsnetzes Forst für Betriebskennzahlen.
  Nachweis: verifiziert – DNB https://d-nb.info/1350610917.
  Anmerkung: Inhalt passt nicht zu „Wasser- und Moormaßnahmen“; der Punkt stammt laut Projektnotiz aus der Recherche „Betrieb und Menschen“. Das Werk ist frei (bisher „nicht frei zugänglich“).
  Suche: `"Testbetriebsnetz Forst des BMEL" Thünen Working Paper 254` · Kennung: `mueller-2024-testbetriebsnetz-forst`
- **Statistisches Bundesamt (Destatis) (o. J.):** GENESIS-Online, Tabellen 61231: Erzeugerpreisindizes für Rohholz aus den Staatsforsten, lange Reihe (Jahreswerte seit Beginn der Erhebung).
  freie Fassung <https://www-genesis.destatis.de/datenbank/online/statistic/61231/table/61231-0001>
  Hindernis: frei, von Hand abrufbar (Abruf über die REST-Schnittstelle mit Gastzugang abgelehnt (keine Berechtigung); Tabelle von Hand über die Weboberfläche oder mit kostenloser Registrierung abrufen). Wofür: Deflationierte Holzpreisreihe seit den 1950er- bis 1970er-Jahren, um die Behauptung „Holzpreis real stark gefallen“ für Deutschland zu prüfen (FC-V23) und den Preistrend der Simulation zu eichen.
  Nachweis: teilweise bestätigt – Statistiknummer 61231 aus dem Steckbrief destatis-2026-erzeugerpreise-holz der Wissensbasis; Beginn der Reihe nicht ermittelt.
  Anmerkung: Kurze Reihe ab 2015 ist bereits ausgewertet; gebraucht wird die Langreihe samt älterer Basisjahre.
  Suche: `GENESIS 61231-0001 Erzeugerpreisindex Rohholz Staatsforsten Jahre` · Kennung: `destatis-laufend-genesis-61231-holzpreise-lange-reihe`
- **Thüringer Ministerium (oberste Forstbehörde) (2021):** Zweite Verwaltungsvorschrift zur Änderung der Verwaltungsvorschrift „Landeseinheitliche Kennzeichnung von Erholungswegen im Wald und in der freien Landschaft“.
  Fundort <https://www.dinmedia.de/en/administrative-provision/erholungswegkennzvvaendvv-th-2/350479286>
  Hindernis: frei, von Hand abrufbar (Thüringer Staatsanzeiger, Fundstelle nicht ermittelt). Wofür: Aktuelle Fassung der Kennzeichnungsregeln für Erholungswege.
  Nachweis: teilweise bestätigt – DIN Media https://www.dinmedia.de/en/administrative-provision/erholungswegkennzvvaendvv-th-2/350479286.
  Anmerkung: Datum 08.12.2021 laut DIN-Media-Verzeichnis; Staatsanzeiger-Fundstelle und erste Änderung nicht ermittelt.
  Suche: `Zweite Verwaltungsvorschrift Änderung Kennzeichnung Erholungswege Thüringen 08.12.2021 Staatsanzeiger` · Kennung: `tm-2021-zweite-aenderung-vwv-erholungswege`
- **Thüringer Ministerium für Infrastruktur und Landwirtschaft (TMIL) (2021):** Thüringer Richtlinie zur Förderung forstwirtschaftlicher Maßnahmen (Fassung vom 17.11.2020).
  Hindernis: frei, von Hand abrufbar (Thüringer Staatsanzeiger Nr. 1/2021, S. 27–53; keine dauerhafte freie Online-Adresse ermittelt). Wofür: Fördersätze der Thüringer Forstförderung 2021–2023.
  Nachweis: teilweise bestätigt – ThüringenForst, Forstförderung https://www.thueringenforst.de/angebote-produkte/forstamtsservice/forstfoerderung.
  Anmerkung: In Kraft 1.1.2021 bis 31.12.2023. Steckbrief tmil-2021-frl-forst beruht auf einer gelesenen PDF-Fassung des Richtlinientextes; benötigt wird nur die amtliche Staatsanzeiger-Fundstelle. Nachfolger: Fassung vom 1.4.2023 und vom 29.7.2025 (Steckbrief tmuenf-2025-frl-forst).
  Suche: `"Thüringer Richtlinie zur Förderung forstwirtschaftlicher Maßnahmen" Staatsanzeiger 1/2021 S. 27` · Kennung: `tmil-2021-frl-forst`
- **Thüringer Ministerium für Infrastruktur und Landwirtschaft (TMIL) (2024):** Thüringer Landesprogramm zur Bewältigung der Folgen von Extremwetterereignissen im Wald: Konsolidierte Fassung.
  freie Fassung <https://umwelt.thueringen.de/fileadmin/Forst_und_Jagd_Fischerei/Forstwirtschaft/Waldbesitzer/Thueringer_Landesprogramm_Wald_bf.pdf>
  Hindernis: frei, von Hand abrufbar (Landesportal thueringen.de mit Captcha (Link11)). Wofür: Förderung der Schadensbewältigung nach Extremwetter im Thüringer Wald.
  Nachweis: verifiziert – ThüringenForst, Forstförderung https://www.thueringenforst.de/angebote-produkte/forstamtsservice/forstfoerderung.
  Anmerkung: Konsolidierte Fassung in Kraft seit 26.06.2024, veröffentlicht im Thüringer Staatsanzeiger Nr. 30/2024 (Seiten nicht ermittelt). Seit dem Hinweisschreiben des TMUENF vom 05.02.2026 keine Antragsstichtage mehr für Maßnahme E der FRL Forst 2025.
  Suche: `"Thüringer Landesprogramm zur Bewältigung der Folgen von Extremwetterereignissen im Wald" ThürStAnz 30/2024` · Kennung: `tmil-2024-landesprogramm-extremwetter`
- **Thüringer Ministerium für Infrastruktur und Landwirtschaft (TMIL) (2024):** Richtlinie zur Förderung von Waldumweltmaßnahmen (Erhaltung und Entwicklung von Waldflächen mit besonderem Naturschutzwert) vom 24. Januar 2024, mit Anlagen 1–3.
  freie Fassung <https://umwelt.thueringen.de/fileadmin/Forst_und_Jagd_Fischerei/Forstwirtschaft/Waldbesitzer/Richtlinie_WUM_2024.pdf>
  Hindernis: frei, von Hand abrufbar (Landesportal thueringen.de mit Captcha (Link11)). Wofür: Fördersätze der Thüringer Waldumweltmaßnahmen (Anlage 3).
  Nachweis: verifiziert – ThüringenForst, Forstförderung https://www.thueringenforst.de/angebote-produkte/forstamtsservice/forstfoerderung; Förderdatenbank https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Land/Thueringen/waldumweltmassnahmen.html.
  Anmerkung: Genauer amtlicher Titel nicht bestätigt (Förderdatenbank: „Förderrichtlinie Waldumweltmaßnahmen“). Steckbrief foerderdatenbank-2026-waldumweltmassnahmen-thueringen enthält den Richtlinientext Nr. 1–12 ohne die Anlagen 1–3; benötigt werden vor allem die Anlagen.
  Suche: `Thüringen Richtlinie Waldumweltmaßnahmen 24.01.2024 Richtlinie_WUM_2024.pdf` · Kennung: `tmil-2024-richtlinie-waldumweltmassnahmen`
- **Thüringer Ministerium für Landwirtschaft, Forsten, Umwelt und Naturschutz (oberste Forstbehörde) (2012):** Verwaltungsvorschrift „Landeseinheitliche Kennzeichnung von Erholungswegen im Wald und in der freien Landschaft“.
  Fundort <https://dinmedia.de/en/administrative-provision/erholungswegkennzvv-th/154670786>
  Hindernis: frei, von Hand abrufbar (Thüringer Staatsanzeiger Nr. 22/2012, S. 701 ff.; Auszug im Praxisleitfaden des Wirtschaftsministeriums). Wofür: Kennzeichnung von Erholungswegen im Wald.
  Nachweis: teilweise bestätigt – DIN Media (ErholungswegKennzVV TH:2012-04-17) https://dinmedia.de/en/administrative-provision/erholungswegkennzvv-th/154670786; Praxisleitfaden https://wirtschaft.thueringen.de/fileadmin/user_upload/Publikationen/Pub-Praxisleitfaden-Touristische-Wanderwegekonzeption-022018.pdf.
  Anmerkung: Datum 17.04.2012; Rechtsgrundlage 1. DVO ThürWaldG. Ministeriumsbezeichnung nach Ressortzuschnitt 2012. Änderung siehe tm-2021-zweite-aenderung-vwv-erholungswege.
  Suche: `"Landeseinheitliche Kennzeichnung von Erholungswegen" Thüringer Staatsanzeiger 22/2012 S. 701` · Kennung: `tmlfun-2012-vwv-erholungswege`

### Amtliche Dokumente, Daten und Landesrecht

- **Amphibien- und Reptilienschutz in Thüringen e. V.; Thüringer Landesamt für Umwelt, Bergbau und Naturschutz (TLUBN) (2025):** Naturschutzreport Heft 31: Amphibien und Reptilien in Thüringen. Jena. (Naturschutzreport 31).
  Hindernis: frei, von Hand abrufbar (TLUBN-Seite mit Captcha; Druckausgabe ca. 500 S.). Wofür: Thüringer Amphibien und Reptilien, u. a. Feuersalamander und Phänologie.
  Nachweis: teilweise bestätigt – Lacerta-Bibliografie https://www.lacerta.de/AF/Bibliografie/BIB_17584.pdf.
  Anmerkung: Titel ist Arbeitstitel (Haupttitel nicht bestätigt). Enthält u. a. Beiträge zum Fadenmolch, zu Feuersalamander-Gewässern und zur Gefährdung durch den Klimawandel. Ob eine freie PDF-Fassung besteht, ist offen.
  Suche: `Naturschutzreport Heft 31 2025 Jena Amphibien Reptilien Thüringen` · Kennung: `ars-2025-naturschutzreport-31`
- **Thüringer Landesamt für Umwelt, Bergbau und Naturschutz (TLUBN) (o. J.):** Liste der FFH-Lebensraumtypen in Thüringen mit Flächenangaben (Wald-Lebensraumtypen).
  Hindernis: frei, von Hand abrufbar (TLUBN-PDF lieferte beim automatischen Abruf HTML statt PDF). Wofür: Flächen der Wald-Lebensraumtypen in Thüringen.
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel; ein früherer Abruf scheiterte, genaue Bezeichnung und URL nicht ermittelt. Websuche ohne Treffer.
  Suche: `TLUBN Lebensraumtypen Thüringen Liste Fläche Natura 2000 tlubn.thueringen.de` · Kennung: `tlubn-laufend-liste-wald-lrt-flaechen`
- **Thüringer Landesamt für Umwelt, Bergbau und Naturschutz (TLUBN) (o. J.):** Vergleich der Erhaltungszustände der FFH-Lebensraumtypen und Arten in Thüringen 2013 und 2019.
  Hindernis: frei, von Hand abrufbar (TLUBN-PDF lieferte beim automatischen Abruf HTML statt PDF). Wofür: Entwicklung der Erhaltungszustände der Wald-Lebensraumtypen in Thüringen.
  Nachweis: unbestätigt.
  Anmerkung: Arbeitstitel; genaue Bezeichnung und URL nicht ermittelt. Älterer Stand 2007–2012: Lux u. a. 2014 (Steckbrief lux-2014-ehz-ffh-thueringen, nur Leseprobe).
  Suche: `TLUBN Vergleich Erhaltungszustand FFH 2013 2019 Thüringen` · Kennung: `tlubn-laufend-vergleich-ehz-2013-2019`
- **Thüringer Landtag (Herausgeber); Freistaat Thüringen (2026):** Gesetz- und Verordnungsblatt für den Freistaat Thüringen 2026 Nr. 10.
  Hindernis: frei, von Hand abrufbar (frei über ParlDok des Thüringer Landtags; Suchseite für Automaten gesperrt (403)). Wofür: Neue Landesvorschriften August bis Dezember 2026 (Jagd, Wald, Naturschutz) prüfen.
  Nachweis: teilweise bestätigt – Nummernfolge belegt durch Nr. 6 (ausgegeben 23.07.2026) https://parldok.thueringer-landtag.de/ParlDok/dokument/108471 und Nr. 11 (ausgegeben 27.11.2026).
  Anmerkung: Ausgabedatum und Inhalt nicht ermittelt; liegt zwischen Nr. 6 (23.07.2026) und Nr. 11 (27.11.2026). Für das Projekt wichtige Änderungen dort suchen (z. B. Vierte Änderung ThürJZVO).
  Suche: `"Gesetz- und Verordnungsblatt" Thüringen 2026 "Nr. 10" parldok` · Kennung: `gvbl-th-2026-nr10`
- **Thüringer Landtag (Herausgeber); Freistaat Thüringen (2026):** Gesetz- und Verordnungsblatt für den Freistaat Thüringen 2026 Nr. 11.
  Hindernis: frei, von Hand abrufbar (frei über ParlDok des Thüringer Landtags; Suchseite für Automaten gesperrt (403)). Wofür: Neue Landesvorschriften August bis Dezember 2026 (Jagd, Wald, Naturschutz) prüfen.
  Nachweis: teilweise bestätigt – Websuche ParlDok-Treffer (ausgegeben 27.11.2026, enthält Thüringer Besoldungs- und Versorgungsanpassungsgesetz 2026–2028 vom 19.11.2026).
  Anmerkung: ParlDok-Dokumentnummer nicht ermittelt. Ob im Dezember 2026 weitere Ausgaben (Nr. 12 ff.) erschienen sind, ist offen.
  Suche: `"Gesetz- und Verordnungsblatt" Thüringen 2026 Nr. 11 27.11.2026` · Kennung: `gvbl-th-2026-nr11`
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
- **Thüringer Ministerium für Infrastruktur und Landwirtschaft (TMIL) (2023):** Waldzustandsbericht 2023 Thüringen.
  Hindernis: frei, von Hand abrufbar (Landesportal umwelt.thueringen.de liefert beim automatischen Abruf eine Captcha-Seite; nicht umgangen). Wofür: Vitalitätsstufen Thüringen 2022 und 2023 (gesund, leicht, deutlich) nach Baumarten aus der Originalquelle statt aus Zweitzitaten (Faktencheck FC-I21; Zeitreihe Waldzustand).
  Nachweis: teilweise bestätigt – Zitiert in ThüringenForst, Waldschutzinformation 2/2024 https://www.thueringenforst.de/fileadmin/user_upload/PDF/Waldschutzinformation/2024/Waldschutzinformation-2-2024-Eichenschaeden.pdf.
  Suche: `Waldzustandsbericht 2023 Thüringen pdf` · Kennung: `tmil-2023-waldzustandsbericht-thueringen`
- **Thüringer Ministerium für Umwelt, Energie, Naturschutz und Forsten (TMUENF) (2026):** Vierte Verordnung zur Änderung der Thüringer Jagdzeitenverordnung.
  Hindernis: frei, von Hand abrufbar (GVBl. über ParlDok bzw. Landesrechtsportal; Erlass nicht bestätigt). Wofür: Geänderte Jagdzeiten (Rehwild ab 1. April, Bachen, Goldschakal, Wolf).
  Nachweis: teilweise bestätigt – BUND Thüringen, Stellungnahme zum Entwurf vom 17.07.2026 https://www.bund-thueringen.de/fileadmin/thueringen/Verfahrensbeteiligung/2026-07-17-Stellungnahme-Jagdzeitenverordnung-BUND-Thueringen.pdf.
  Anmerkung: Belegt ist nur der Entwurf im Anhörungsverfahren (Juli 2026); ob und wann die Verordnung verkündet wurde, ist offen. Stammverordnung: ThürJZVO vom 8. Juni 1999 (GVBl. S. 381), Portalfassung Stand 2019 (Steckbrief thuerjzvo-2019).
  Suche: `"Vierte Verordnung zur Änderung der Thüringer Jagdzeitenverordnung" GVBl. 2026` · Kennung: `thuerjzvo-2026-vierte-aenderung`
