// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Daten der Nichtwald-Flächenarten: Katalog, Sukzessionspfade, Pflegeverfahren, Zeigerarten, Streitpunkte.
// Reine Daten. Zahlen stehen hier nicht; jede Schwelle und jeder Zeitraum ist eine Kennung (Kennzahl der
// Wissensbasis oder Spielannahme `sa-…` in annahmen.json). Die Rechnung steht in flaechenarten.js.
//
// Grundlage:
//   wissen/offenland/ueberblick-flaechenarten-thueringen.md (Tabellen A–E, Übergangstabelle) und die
//   Gruppeneinträge unter wissen/offenland/;
//   wissen/wasser-landschaft/ueberblick-gewaesser-und-feuchtflaechen.md (Liste der Gewässer- und Feuchtflächen)
//   und die Gruppeneinträge unter wissen/wasser-landschaft/;
//   wissen/arten/zeigerarten-flaechenarten-simulation.md und die Teileinträge wissen/arten/zeigerarten-*.md.
// Siedlungsflächen und Siedlungsgewässer gehören nicht dazu.

const OFL = 'wissen/offenland/';
const GW = 'wissen/wasser-landschaft/';

// ---------------------------------------------------------------------------------------------------------------
// Flächenarten
// ---------------------------------------------------------------------------------------------------------------

/**
 * Eine Flächenart.
 *   kennung   Kürzel: A1–E7 wie im Offenland-Überblick; Q (Quellen, Fließgewässer), S (Stillgewässer),
 *             F (Verlandungs-, Feucht- und Moorflächen) in der Reihenfolge des Gewässer-Überblicks
 *   gruppe    gruenland | magerrasen | gehoelz-saum-brache | acker-weg-trasse | fels-abbau |
 *             quelle-fliessgewaesser | stillgewaesser | feucht-moor
 *   objekt    flaeche | linie | punkt
 *   biotop    Thüringer Biotoptyp (OBK-Code oder Name der Roten Liste)
 *   ffh, rl, bestand, schutz   wie im Überblick (Rote Liste der Biotoptypen Thüringens 2021)
 *   rechtsstatus  offenland | wald (Wald nach § 2 ThürWaldG: Waldwiese, Wildacker, Weg, Trasse bis 10 m, Waldrand)
 *   vorkommen     regulaer | selten | sonderfall | vernichtet | nachbar (nur Nachbarfläche)
 *   standort      Bedingungen der Flächenart (Wasser, Nährstoff, Kalk, Lage), beschreibend
 *   pfad          Sukzessionspfad (PFADE) oder null (keine belegte Sukzession; bleibt, solange nichts eingreift)
 *   pflege        anwendbare Pflegeverfahren (PFLEGEVERFAHREN)
 *   weidegruppe   mager | maessig | feucht | flutrasen | null (Richtwert der Besatzstärke)
 *   herkunft      Kennungen, die die Flächenart in der Wissensbasis tragen (Flächen, Raten, Recht)
 *   eintrag       Wissenseintrag mit den Einzelheiten
 */
function fa(kennung, name, gruppe, objekt, d) {
  return Object.freeze({
    kennung, name, gruppe, objekt,
    biotop: d.biotop ?? null, ffh: d.ffh ?? [], rl: d.rl ?? null, bestand: d.bestand ?? null,
    schutz: d.schutz ?? [], rechtsstatus: d.rechtsstatus ?? 'offenland', vorkommen: d.vorkommen ?? 'regulaer',
    standort: Object.freeze(d.standort ?? {}), pfad: d.pfad ?? null, pflege: Object.freeze(d.pflege ?? []),
    weidegruppe: d.weidegruppe ?? null, herkunft: Object.freeze(d.herkunft ?? []), eintrag: d.eintrag,
    hinweis: d.hinweis ?? null,
  });
}

const WIESE = ['mahd', 'mulchen', 'beweidung', 'duengung', 'entbuschen', 'roden', 'brennen'];
const RASEN = ['beweidung', 'mahd', 'mulchen', 'entbuschen', 'roden', 'brennen'];
const FEUCHT = ['mahd', 'mulchen', 'beweidung', 'entbuschen', 'roden'];
const GEHOELZ = ['entbuschen', 'roden', 'beweidung'];

const LISTE = [
  // A. Grünland und Lichtungen
  fa('A1', 'Waldwiese, Lichtung, Wildwiese', 'gruenland', 'flaeche', {
    ffh: ['6510', '6520'], schutz: ['Wald nach § 2 ThürWaldG', '§ 30 Nr. 7, wenn FFH-Mähwiese'], rechtsstatus: 'wald',
    standort: { wasser: 'frisch' }, pfad: 'gruenland', pflege: WIESE, weidegruppe: 'maessig',
    herkunft: ['vb-ae-winteraesung-grasland'], eintrag: OFL + 'maehwiesen-bergwiesen-waldwiesen.md' }),
  fa('A2', 'Magere Flachland-Mähwiese, mesophiles Grünland', 'gruenland', 'flaeche', {
    biotop: '4222, 4223', ffh: ['6510'], rl: '3', schutz: ['§ 30 Nr. 7 (nur FFH-Ausprägung)'],
    standort: { wasser: 'frisch', hoehenlage: 'tief- und huegelland' }, pfad: 'gruenland', pflege: WIESE, weidegruppe: 'maessig',
    herkunft: ['olu-obk-mesophiles-gruenland-trocken', 'olu-obk-mesophiles-gruenland-feucht', 'olg-rl-maehwiese-tief'],
    eintrag: OFL + 'maehwiesen-bergwiesen-waldwiesen.md' }),
  fa('A3', 'Bergwiese', 'gruenland', 'flaeche', {
    biotop: '4221', ffh: ['6520'], rl: '3', schutz: ['§ 30 Nr. 7', '§ 15 ThürNatG'],
    standort: { wasser: 'frisch', hoehenlage: 'montan' }, pfad: 'bergwiese', pflege: WIESE, weidegruppe: 'maessig',
    herkunft: ['olg-obk-bergwiese-flaeche', 'olg-rl-maehwiese-hoch', 'olg-sukz-gehoelzfrei-montan'],
    eintrag: OFL + 'maehwiesen-bergwiesen-waldwiesen.md',
    hinweis: 'Beweidung statt Mahd verändert Bergwiesen; der Lebensraumtyp kann verloren gehen.' }),
  fa('A4', 'Artenreiche Weide, Mähweide', 'gruenland', 'flaeche', {
    biotop: 'in 4221–4223', rl: '*', standort: { wasser: 'frisch' }, pfad: 'gruenland', pflege: WIESE, weidegruppe: 'maessig',
    eintrag: OFL + 'weiden-hutungen-streuobst.md' }),
  fa('A5', 'Hutung, Trift (Schaf- oder Ziegenweide auf Magerrasen)', 'gruenland', 'flaeche', {
    biotop: 'in 4211', ffh: ['6210'], rl: '2', schutz: ['§ 30 Nr. 3'], standort: { wasser: 'trocken', kalk: true, naehrstoff: 'arm' },
    pfad: 'rasen', pflege: RASEN, weidegruppe: 'mager', eintrag: OFL + 'weiden-hutungen-streuobst.md' }),
  fa('A6', 'Streuobstwiese', 'gruenland', 'flaeche', {
    biotop: '6510, 6530, 6540, 6550 (Streuobst)', rl: 'V', schutz: ['§ 30 Nr. 7', '§ 15 ThürNatG'], standort: { wasser: 'frisch' },
    pfad: 'gruenland', pflege: WIESE, weidegruppe: 'maessig',
    herkunft: ['olg-obk-streuobst-gruenland-flaeche', 'olg-obk-streuobst-brache-flaeche', 'olg-obk-streuobst-verbuscht-flaeche', 'olg-rl-streuobst', 'olg-obk-streuobst-ueberaltert-anteil'],
    eintrag: OFL + 'weiden-hutungen-streuobst.md' }),
  fa('A7', 'Intensivgrünland, Einsaat', 'gruenland', 'flaeche', {
    biotop: '4250, 4260', rl: '*', schutz: ['Grünlanderhalt nach GAP'], standort: { wasser: 'frisch', naehrstoff: 'reich' },
    pfad: 'gruenland', pflege: WIESE, weidegruppe: 'maessig',
    herkunft: ['olg-aushagerung-intensiv-jahre', 'olg-duengestopp-erholung-jahre'], eintrag: OFL + 'maehwiesen-bergwiesen-waldwiesen.md' }),
  // B. Magerrasen, Heiden, Säume
  fa('B1', 'Kalk-Halbtrocken- und Trockenrasen, Orchideenrasen', 'magerrasen', 'flaeche', {
    biotop: '4211', ffh: ['6210'], rl: '2 (Halbtrockenrasen), 3 (Trockenrasen)', schutz: ['§ 30 Nr. 3'],
    standort: { wasser: 'trocken', kalk: true, naehrstoff: 'arm' }, pfad: 'rasen', pflege: RASEN, weidegruppe: 'mager',
    herkunft: ['olu-obk-trockenrasen-basiphil', 'olm-obk-4211-anteil-verbuscht'], eintrag: OFL + 'trockenrasen-magerrasen-heiden.md' }),
  fa('B2', 'Steppenrasen', 'magerrasen', 'flaeche', {
    biotop: 'in 4211', ffh: ['6240'], rl: '2', schutz: ['§ 30 Nr. 3'], vorkommen: 'selten',
    standort: { wasser: 'trocken', kalk: true, naehrstoff: 'arm' }, pfad: 'rasen', pflege: RASEN, weidegruppe: 'mager',
    herkunft: ['olm-de-flaeche-6240-2025'], eintrag: OFL + 'trockenrasen-magerrasen-heiden.md' }),
  fa('B3', 'Kalk-Pionierrasen', 'magerrasen', 'flaeche', {
    biotop: 'in 4211', ffh: ['6110'], schutz: ['§ 30 Nr. 3'], standort: { wasser: 'trocken', kalk: true, gruendigkeit: 'flach' },
    pfad: 'rasen', pflege: RASEN, weidegruppe: 'mager', herkunft: ['olm-de-flaeche-6110-2025'], eintrag: OFL + 'trockenrasen-magerrasen-heiden.md' }),
  fa('B4', 'Wacholderheide', 'magerrasen', 'flaeche', {
    biotop: 'in 4211', ffh: ['5130'], rl: '2', schutz: ['§ 30 Nr. 3'], standort: { wasser: 'trocken', kalk: true, naehrstoff: 'arm' },
    pfad: 'rasen', pflege: RASEN, weidegruppe: 'mager', herkunft: ['olm-obk-4211-anteil-wacholder'], eintrag: OFL + 'trockenrasen-magerrasen-heiden.md' }),
  fa('B5', 'Silikat-Trocken- und Halbtrockenrasen, Silikatfelskuppen', 'magerrasen', 'flaeche', {
    biotop: '4212', ffh: ['8230'], rl: '2', schutz: ['§ 30 Nr. 3'], standort: { wasser: 'trocken', kalk: false, naehrstoff: 'arm' },
    pfad: 'rasen', pflege: RASEN, weidegruppe: 'mager', herkunft: ['olu-obk-trockenrasen-bodensauer'], eintrag: OFL + 'trockenrasen-magerrasen-heiden.md' }),
  fa('B6', 'Borstgrasrasen', 'magerrasen', 'flaeche', {
    biotop: '4213', ffh: ['6230'], rl: '2 (trocken bis frisch), 1 (feucht)', schutz: ['§ 30 Nr. 3'],
    standort: { wasser: 'frisch', kalk: false, naehrstoff: 'arm', hoehenlage: 'montan' }, pfad: 'rasen', pflege: RASEN, weidegruppe: 'mager',
    herkunft: ['olu-obk-borstgrasrasen'], eintrag: OFL + 'trockenrasen-magerrasen-heiden.md' }),
  fa('B7', 'Zwergstrauch- und Ginsterheide, Bergheide', 'magerrasen', 'flaeche', {
    biotop: '5610', ffh: ['4030'], rl: '2 (Calluna-Heide), 3 (Bergheide)', schutz: ['§ 30 Nr. 3'],
    standort: { wasser: 'trocken', kalk: false, naehrstoff: 'arm' }, pfad: 'heide', pflege: RASEN, weidegruppe: 'mager',
    herkunft: ['olu-obk-zwergstrauchheide', 'olm-obk-5610-anteil-kiefer'], eintrag: OFL + 'trockenrasen-magerrasen-heiden.md' }),
  fa('B8', 'Trockenwarmer Saum, trockenwarme Staudenflur', 'magerrasen', 'linie', {
    biotop: '4731', rl: 'V (kalkreich), 3 (kalkarm)', schutz: ['§ 15 ThürNatG'], standort: { wasser: 'trocken' },
    pfad: 'rasen', pflege: ['mahd', 'mulchen', 'beweidung', 'entbuschen'], weidegruppe: 'mager',
    herkunft: ['olu-obk-staudenflur-trockenwarm'], eintrag: OFL + 'trockenrasen-magerrasen-heiden.md',
    hinweis: 'Rodung trockenwarmer Staudenfluren ist gesperrt.' }),
  fa('B9', 'Trocken- und Felsgebüsch', 'magerrasen', 'flaeche', {
    biotop: '6223', rl: '*', schutz: ['§ 30 Nr. 3'], standort: { wasser: 'trocken', kalk: true }, pfad: null, pflege: ['beweidung'],
    herkunft: ['olu-obk-trockengebuesch'], eintrag: OFL + 'trockenrasen-magerrasen-heiden.md',
    hinweis: 'Rodung trockenwarmer Gebüsche ist gesperrt (geschütztes Biotop).' }),
  fa('B10', 'Sand- und Schwermetallrasen', 'magerrasen', 'flaeche', {
    biotop: 'in 4212', ffh: ['6120', '6130'], rl: '1 (Sand), 2 (Schwermetall)', bestand: 'es', schutz: ['§ 30 Nr. 3'], vorkommen: 'sonderfall',
    standort: { wasser: 'trocken', naehrstoff: 'arm' }, pfad: 'rasen', pflege: RASEN, weidegruppe: 'mager',
    herkunft: ['olf-sukzession-schwermetall-birkenwald'], eintrag: OFL + 'trockenrasen-magerrasen-heiden.md' }),
  // C. Gehölzstrukturen, Säume, Brachen, Schlagfluren
  fa('C1', 'Waldaußen- und Waldinnenrand mit Mantel und Saum', 'gehoelz-saum-brache', 'linie', {
    rechtsstatus: 'wald', pfad: null, pflege: ['entbuschen', 'mahd', 'mulchen'], herkunft: ['wl-rand-folgeeingriff', 'wl-rand-artenmaximum'],
    eintrag: 'wissen/verfahren/waldrand-lichtung-waldwiese.md' }),
  fa('C2', 'Feldhecke (Nieder-, Hoch-, Baumhecke)', 'gehoelz-saum-brache', 'linie', {
    biotop: '6110, 6120', rl: '*', schutz: ['Landschaftselement (GLÖZ 8, ab olr-gapkond-hecke-mindestlaenge)'],
    pfad: 'hecke', pflege: ['stockhieb'], herkunft: ['olu-obk-feldhecken', 'ols-obk-feldhecken-linienlaenge', 'olr-gapkond-hecke-mindestlaenge'],
    eintrag: OFL + 'hecken-feldgehoelze-saeume-brachen.md',
    hinweis: 'Ob Hecken in Thüringen gesetzlich geschützte Biotope sind, ist streitig; im Modell gelten sie als Landschaftselement mit Schnittzeiten.' }),
  fa('C3', 'Feldgehölz', 'gehoelz-saum-brache', 'flaeche', {
    biotop: '6211–6215', rl: '*', schutz: ['Landschaftselement (olr-gapkond-feldgehoelz-flaeche)'], pfad: null, pflege: [],
    herkunft: ['olu-obk-feldgehoelze', 'olr-gapkond-feldgehoelz-flaeche'], eintrag: OFL + 'hecken-feldgehoelze-saeume-brachen.md' }),
  fa('C4', 'Sonstiges Gebüsch, Brombeergestrüpp', 'gehoelz-saum-brache', 'flaeche', {
    biotop: '6224', rl: '*', pfad: null, pflege: GEHOELZ, eintrag: OFL + 'hecken-feldgehoelze-saeume-brachen.md' }),
  fa('C5', 'Baumreihe, Allee, Einzelbaum', 'gehoelz-saum-brache', 'linie', {
    biotop: '63xx', rl: 'V', schutz: ['Alleen nach § 14 Abs. 3 ThürNatG', 'Landschaftselement'], pfad: null, pflege: [],
    herkunft: ['ols-obk-baumreihen-laub-linienlaenge', 'ols-obk-obstbaumreihen-linienlaenge'], eintrag: OFL + 'hecken-feldgehoelze-saeume-brachen.md' }),
  fa('C6', 'Staudenflur, Brache, Ruderalflur frischer Standorte', 'gehoelz-saum-brache', 'flaeche', {
    biotop: '4710', rl: '*', standort: { wasser: 'frisch' }, pfad: 'gruenland', pflege: ['mahd', 'mulchen', 'beweidung', 'entbuschen', 'roden'],
    weidegruppe: 'maessig', herkunft: ['olu-obk-staudenflur-brache-frisch'], eintrag: OFL + 'hecken-feldgehoelze-saeume-brachen.md' }),
  fa('C7', 'Schlagflur, Lichtungsflur', 'gehoelz-saum-brache', 'flaeche', {
    rl: 'V (kalkreich), * (kalkarm)', rechtsstatus: 'wald', pfad: null, pflege: [],
    herkunft: ['vb-ae-winteraesung-schlagflur'], eintrag: 'wissen/waldtypen/kalamitaetsflaeche-sukzession.md',
    hinweis: 'Die Sukzession der Schlagflur gehört zum Kern (Kalamitätsfläche); hier nur als Zielfläche der Zeigerarten.' }),
  fa('C8', 'Vorwald, Pionierwald auf Brache', 'gehoelz-saum-brache', 'flaeche', {
    biotop: '7900', rl: '*', schutz: ['nach olr-thuerwaldg-sukzession-wald-jahre Gehölzaufwuchs Wald'], pfad: null, pflege: ['roden'],
    herkunft: ['ols-ackerbrache-pionierwald-baumdeckung', 'olr-thuerwaldg-sukzession-wald-jahre'], eintrag: OFL + 'hecken-feldgehoelze-saeume-brachen.md',
    hinweis: 'Endstufe der Nichtwald-Sukzession; die Fläche geht als Wiederbewaldung an den Kern.' }),
  // D. Äcker, Wege, Trassen
  fa('D1', 'Acker am Waldrand (intensiv)', 'acker-weg-trasse', 'flaeche', {
    biotop: '4110', rl: '*', pfad: 'acker', pflege: ['ackerbau'], herkunft: ['ols-acker-randzone-biomasse'], eintrag: OFL + 'aecker-wege-trassen.md' }),
  fa('D2', 'Acker mit artenreicher Ackerwildkrautflora', 'acker-weg-trasse', 'flaeche', {
    biotop: '4110', rl: '1', vorkommen: 'selten', pfad: 'acker', pflege: ['ackerbau'],
    herkunft: ['zg-pfl-acker-artenzahl-median-heute', 'zg-pfl-ackerrand-flaeche-th'], eintrag: OFL + 'aecker-wege-trassen.md' }),
  fa('D3', 'Wildacker, Wildäsungsfläche im Wald', 'acker-weg-trasse', 'flaeche', {
    rechtsstatus: 'wald', pfad: 'acker', pflege: ['ackerbau', 'mulchen'], eintrag: OFL + 'aecker-wege-trassen.md' }),
  fa('D4', 'Ackerrandstreifen, Blühstreifen, Feldrain', 'acker-weg-trasse', 'linie', {
    schutz: ['Landschaftselement (Rain ab olr-gapkond-feldrain-mindestbreite)'], pfad: 'acker', pflege: ['ackerbau', 'mulchen'],
    herkunft: ['olr-gapkond-feldrain-mindestbreite', 'olr-kulap-ackerrandstreifen-basis', 'olr-kulap-bluehstreifen'], eintrag: OFL + 'aecker-wege-trassen.md' }),
  fa('D5', 'Unbefestigter Feld- oder Forstweg mit Bankett und Saum', 'acker-weg-trasse', 'linie', {
    biotop: '9214', rl: 'V', rechtsstatus: 'wald', pfad: null, pflege: ['mulchen'],
    herkunft: ['ols-waldwegsaum-arten', 'ols-waldwegsaum-mulch-leistung'], eintrag: OFL + 'aecker-wege-trassen.md' }),
  fa('D6', 'Leitungstrasse (Strom, Gas)', 'acker-weg-trasse', 'flaeche', {
    rechtsstatus: 'wald', schutz: ['bis olr-thuerwaldg-trasse-wald-breite Breite Wald'], pfad: 'trasse', pflege: ['roden', 'entbuschen', 'stockhieb'],
    herkunft: ['olr-thuerwaldg-trasse-wald-breite', 'ols-trasse-gehoelzanteil'], eintrag: OFL + 'aecker-wege-trassen.md' }),
  // E. Fels, Schutt, Höhlen, Abbau, Kleinstrukturen
  fa('E1', 'Kalk- und Gipsfelsen', 'fels-abbau', 'flaeche', {
    biotop: '5810, 5820', ffh: ['8210'], rl: '* (Kalk), V (Gips)', schutz: ['§ 30 Nr. 5', '§ 15 ThürNatG'], pfad: null, pflege: [],
    herkunft: ['olf-obk-felsbildungen-flaeche'], eintrag: OFL + 'felsen-halden-hoehlen-steinbrueche.md' }),
  fa('E2', 'Silikatfelsen, Felskuppen', 'fels-abbau', 'flaeche', {
    biotop: '5810, 5820', ffh: ['8220', '8230'], rl: '*', schutz: ['§ 30 Nr. 5'], pfad: null, pflege: [],
    herkunft: ['olf-obk-felsbildungen-flaeche'], eintrag: OFL + 'felsen-halden-hoehlen-steinbrueche.md' }),
  fa('E3', 'Schutt- und Blockhalde (Kalk, Gips, Silikat)', 'fels-abbau', 'flaeche', {
    biotop: '5710, 5720', ffh: ['8160', '8150'], rl: '3 (Karbonat-Blockhalde), V (Silikat)', schutz: ['§ 30 Nr. 3'], pfad: null, pflege: ['entbuschen'],
    herkunft: ['olf-obk-schutthalden-flaeche', 'olf-obk-schutthalde-verbuschung-nennung'], eintrag: OFL + 'felsen-halden-hoehlen-steinbrueche.md',
    hinweis: 'Verbuschung ist für einen Teil der Halden genannt, eine Zeitspanne nicht; keine Sukzession im Modell.' }),
  fa('E4', 'Höhle, Stollen, Erdfall, Doline', 'fels-abbau', 'punkt', {
    ffh: ['8310'], rl: 'V (Höhlen)', schutz: ['§ 30 Nr. 5', '§ 15 ThürNatG (Erdfälle, Dolinen)'], pfad: null, pflege: ['quartiergitter'],
    herkunft: ['olf-hoehlen-kataster-anzahl', 'olf-erdfall-durchmesser-typisch', 'olf-erdfall-verlandung'], eintrag: OFL + 'felsen-halden-hoehlen-steinbrueche.md' }),
  fa('E5', 'Aufgelassener Steinbruch, Kies-, Sand- oder Tongrube, Halde', 'fels-abbau', 'flaeche', {
    biotop: '8101, 8201', schutz: ['§ 15 ThürNatG'], pfad: 'steinbruch', pflege: ['entbuschen', 'roden'],
    herkunft: ['olu-obk-steinbrueche-gruben', 'olf-obk-8101-komplex-trockenrasen'], eintrag: OFL + 'felsen-halden-hoehlen-steinbrueche.md' }),
  fa('E6', 'Lesesteinwall, Steinriegel, Trockenmauer, Hohlweg', 'fels-abbau', 'linie', {
    biotop: '5510, 5520, 5530', rl: '3 (Trockenmauern, Lesesteinwälle)', schutz: ['§ 30 Nr. 7 (Steinriegel, Trockenmauern)', '§ 15 ThürNatG', 'Landschaftselement'],
    pfad: null, pflege: ['entbuschen'], herkunft: ['olf-obk-steinriegel-flaeche', 'olf-obk-lesesteinhaufen-anzahl', 'olf-kosten-steinhaufen-anlegen'],
    eintrag: OFL + 'felsen-halden-hoehlen-steinbrueche.md' }),
  fa('E7', 'Lehm- und Lösswand', 'fels-abbau', 'flaeche', {
    rl: 'V', schutz: ['§ 30 Nr. 3'], pfad: null, pflege: [], eintrag: OFL + 'felsen-halden-hoehlen-steinbrueche.md' }),

  // Q. Quellen und Fließgewässer
  fa('Q1', 'Sicker- und Sumpfquelle', 'quelle-fliessgewaesser', 'punkt', {
    biotop: 'Sicker- und Sumpfquellen', rl: '*', bestand: 'sh', schutz: ['§ 30'], standort: { wasser: 'quelle' },
    herkunft: ['gw-fl-quellbereiche-flaeche'], eintrag: GW + 'quellen-und-quellfluren.md' }),
  fa('Q2', 'Sturzquelle', 'quelle-fliessgewaesser', 'punkt', {
    biotop: 'Sturzquellen', rl: '*', bestand: 'h', schutz: ['§ 30'], standort: { wasser: 'quelle' }, eintrag: GW + 'quellen-und-quellfluren.md' }),
  fa('Q3', 'Grund- oder Tümpelquelle', 'quelle-fliessgewaesser', 'punkt', {
    biotop: 'Grundquellen', rl: '3', bestand: 's', schutz: ['§ 30'], standort: { wasser: 'quelle' }, eintrag: GW + 'quellen-und-quellfluren.md' }),
  fa('Q4', 'Kalktuffquelle', 'quelle-fliessgewaesser', 'punkt', {
    ffh: ['7220'], schutz: ['§ 30'], standort: { wasser: 'quelle', kalk: true }, eintrag: GW + 'quellen-und-quellfluren.md' }),
  fa('Q5', 'Salz- und Solquelle', 'quelle-fliessgewaesser', 'punkt', {
    biotop: 'Salzquellen', ffh: ['1340'], rl: '2', bestand: 'ss', schutz: ['§ 30'], vorkommen: 'selten', standort: { wasser: 'quelle', salz: true },
    eintrag: GW + 'quellen-und-quellfluren.md' }),
  fa('Q6', 'Gefasste Quelle', 'quelle-fliessgewaesser', 'punkt', {
    biotop: 'künstlich gefasste Quellen', rl: '*', bestand: 'mh', standort: { wasser: 'quelle' }, pflege: ['fassung_rueckbauen'],
    herkunft: ['wl-bach-quellfassung-rueckbau'], eintrag: GW + 'quellen-und-quellfluren.md' }),
  fa('Q7', 'Quellbach, Waldbach, kleiner Fluss (naturnah)', 'quelle-fliessgewaesser', 'linie', {
    biotop: 'natürliche/naturnahe Fließgewässer', ffh: ['3260'], rl: '2', bestand: 'mh', schutz: ['§ 30'], standort: { wasser: 'fliessend' },
    herkunft: ['gw-fl-netz-laenge'], eintrag: GW + 'waldbaeche-und-kleine-fluesse.md' }),
  fa('Q8', 'Bach, mäßig oder stark verbaut', 'quelle-fliessgewaesser', 'linie', {
    biotop: 'anthropogen mäßig/stark beeinträchtigte Fließgewässer', rl: '*', bestand: 'sh', schutz: ['mäßig beeinträchtigt laut Roter Liste geschützt'],
    standort: { wasser: 'fliessend' }, eintrag: GW + 'waldbaeche-und-kleine-fluesse.md' }),
  fa('Q9', 'Zeitweilig wasserführender Bach, Karst- und Versinkungsstrecke', 'quelle-fliessgewaesser', 'linie', {
    biotop: 'temporäre Fließgewässer', rl: '3', bestand: 's', schutz: ['§ 30, wenn naturnah'], standort: { wasser: 'zeitweilig' },
    eintrag: GW + 'waldbaeche-und-kleine-fluesse.md' }),
  fa('Q10', 'Salzbach', 'quelle-fliessgewaesser', 'linie', {
    biotop: 'Salzbäche', rl: '0', vorkommen: 'vernichtet', standort: { wasser: 'fliessend', salz: true }, eintrag: GW + 'ueberblick-gewaesser-und-feuchtflaechen.md' }),
  fa('Q11', 'Graben', 'quelle-fliessgewaesser', 'linie', {
    biotop: 'Gräben', rl: '*', bestand: 'h', standort: { wasser: 'fliessend' }, pflege: ['grabenraeumung'], eintrag: GW + 'waldbaeche-und-kleine-fluesse.md' }),
  fa('Q12', 'Kies-, Sand- und Schlammbank am Fließgewässer', 'quelle-fliessgewaesser', 'flaeche', {
    biotop: 'trockenfallende Sand- und Schlammflächen; Geröll- und Kiesflächen', ffh: ['3270'], rl: 'V / *', schutz: ['§ 30 als Teil des Ufers'],
    standort: { wasser: 'wechselnd' }, eintrag: GW + 'waldbaeche-und-kleine-fluesse.md', hinweis: 'Ob der Lebensraumtyp 3270 in Thüringen vorkommt, ist offen.' }),
  fa('Q13', 'Wasserfall, Kaskade', 'quelle-fliessgewaesser', 'punkt', {
    schutz: ['als Teil des Gewässers'], standort: { wasser: 'fliessend' }, eintrag: GW + 'waldbaeche-und-kleine-fluesse.md' }),
  fa('Q14', 'Staustrecke hinter Wehr oder Teichdamm', 'quelle-fliessgewaesser', 'linie', {
    standort: { wasser: 'gestaut' }, eintrag: GW + 'waldbaeche-und-kleine-fluesse.md' }),
  fa('Q15', 'Höhlenbach, Höhlensee', 'quelle-fliessgewaesser', 'punkt', {
    biotop: 'Höhlenbäche, Höhlenseen', ffh: ['8310'], rl: 'R', bestand: 'es', schutz: ['§ 30 (Höhlen)'], vorkommen: 'selten',
    standort: { wasser: 'hoehle', kalk: true }, eintrag: GW + 'ueberblick-gewaesser-und-feuchtflaechen.md' }),

  // S. Stillgewässer
  fa('S1', 'Fahrspur-, Wildsuhlen- und Kleinstgewässer', 'stillgewaesser', 'punkt', {
    standort: { wasser: 'temporaer' }, pflege: ['tuempelpflege'], herkunft: ['wl-tuempel-fahrspur-erfolg'], eintrag: GW + 'tuempel-kleingewaesser-und-altwasser.md' }),
  fa('S2', 'Tümpel, oligotroph', 'stillgewaesser', 'flaeche', {
    ffh: ['3130'], rl: '1', bestand: 'ss', schutz: ['§ 30'], standort: { wasser: 'temporaer', trophie: 'oligotroph' }, pfad: 'tuempel',
    pflege: ['tuempelpflege'], herkunft: ['wl-tuempel-pflegeintervall', 'wl-tuempel-mindestgroesse'], eintrag: GW + 'tuempel-kleingewaesser-und-altwasser.md' }),
  fa('S3', 'Tümpel, mesotroph', 'stillgewaesser', 'flaeche', {
    ffh: ['3130', '3150'], rl: '2', bestand: 's', schutz: ['§ 30'], standort: { wasser: 'temporaer', trophie: 'mesotroph' }, pfad: 'tuempel',
    pflege: ['tuempelpflege'], herkunft: ['wl-tuempel-pflegeintervall'], eintrag: GW + 'tuempel-kleingewaesser-und-altwasser.md' }),
  fa('S4', 'Tümpel, eutroph bis polytroph', 'stillgewaesser', 'flaeche', {
    ffh: ['3150'], rl: '*', bestand: 'mh', schutz: ['§ 30'], standort: { wasser: 'temporaer', trophie: 'eutroph' }, pfad: 'tuempel',
    pflege: ['tuempelpflege'], herkunft: ['wl-tuempel-pflegeintervall'], eintrag: GW + 'tuempel-kleingewaesser-und-altwasser.md' }),
  fa('S5', 'Tümpel, dystroph (Moorgewässer)', 'stillgewaesser', 'flaeche', {
    ffh: ['3160'], rl: '3', bestand: 'ss', schutz: ['§ 30'], standort: { wasser: 'temporaer', trophie: 'dystroph' }, pfad: 'tuempel',
    pflege: ['tuempelpflege'], herkunft: ['wl-tuempel-pflegeintervall'], eintrag: GW + 'tuempel-kleingewaesser-und-altwasser.md' }),
  fa('S6', 'Weiher, oligotroph', 'stillgewaesser', 'flaeche', {
    ffh: ['3130'], rl: '1', bestand: 'es', schutz: ['§ 30'], vorkommen: 'selten', standort: { wasser: 'dauerhaft', trophie: 'oligotroph' },
    eintrag: GW + 'tuempel-kleingewaesser-und-altwasser.md' }),
  fa('S7', 'Weiher oder naturnaher Teich, mesotroph', 'stillgewaesser', 'flaeche', {
    ffh: ['3130', '3140', '3150'], rl: '1', bestand: 's', schutz: ['§ 30'], standort: { wasser: 'dauerhaft', trophie: 'mesotroph' },
    eintrag: GW + 'tuempel-kleingewaesser-und-altwasser.md' }),
  fa('S8', 'Weiher oder Teich, eutroph', 'stillgewaesser', 'flaeche', {
    ffh: ['3150'], rl: '*', bestand: 'h', schutz: ['§ 30, wenn naturnah'], standort: { wasser: 'dauerhaft', trophie: 'eutroph' },
    eintrag: GW + 'teiche-und-teichwirtschaft.md' }),
  fa('S9', 'Weiher, dystroph', 'stillgewaesser', 'flaeche', {
    ffh: ['3160'], rl: '2', bestand: 's', schutz: ['§ 30'], standort: { wasser: 'dauerhaft', trophie: 'dystroph' }, eintrag: GW + 'tuempel-kleingewaesser-und-altwasser.md' }),
  fa('S10', 'Bewirtschafteter Fischteich (Karpfen, Forelle)', 'stillgewaesser', 'flaeche', {
    biotop: 'eutrophe Teiche', ffh: ['3150'], rl: '*', schutz: ['nur naturnahe Teile'], standort: { wasser: 'dauerhaft', trophie: 'eutroph' },
    pfad: 'teich', pflege: ['teichwirtschaft', 'winterung', 'soemmerung', 'roehrichtschnitt'],
    herkunft: ['gw-st-teichflaeche-karpfen-2023', 'gw-st-schlammdicke-karpfenteich', 'gw-st-naturertrag-speisekarpfen', 'gw-st-teichpflege-kosten', 'gw-st-festkosten-teich'],
    eintrag: GW + 'teiche-und-teichwirtschaft.md' }),
  fa('S11', 'Altarm (einseitig angebunden)', 'stillgewaesser', 'flaeche', {
    ffh: ['3150'], rl: '1', bestand: 'ss', schutz: ['§ 30'], vorkommen: 'selten', standort: { wasser: 'dauerhaft' }, eintrag: GW + 'tuempel-kleingewaesser-und-altwasser.md' }),
  fa('S12', 'Altwasser, mesotroph', 'stillgewaesser', 'flaeche', {
    rl: '0', vorkommen: 'vernichtet', standort: { wasser: 'dauerhaft', trophie: 'mesotroph' }, eintrag: GW + 'tuempel-kleingewaesser-und-altwasser.md' }),
  fa('S13', 'Altwasser, eutroph', 'stillgewaesser', 'flaeche', {
    ffh: ['3150'], rl: 'V', bestand: 's', schutz: ['§ 30'], standort: { wasser: 'dauerhaft', trophie: 'eutroph' }, eintrag: GW + 'tuempel-kleingewaesser-und-altwasser.md',
    hinweis: 'Altwasser verlanden „schnell“; eine Zeitspanne fehlt, daher keine Sukzession im Modell.' }),
  fa('S14', 'Erdfall- und Gipsgewässer', 'stillgewaesser', 'flaeche', {
    biotop: 'gipshaltige stehende Gewässer', ffh: ['3140', '3150'], rl: '3', bestand: 'ss', schutz: ['§ 30', '§ 15 ThürNatG (Erdfälle)'],
    standort: { wasser: 'dauerhaft', kalk: true }, herkunft: ['gw-st-erdfaelle-anzahl', 'gw-st-erdfaelle-neu-je-jahr'], eintrag: GW + 'tuempel-kleingewaesser-und-altwasser.md' }),
  fa('S15', 'Salztümpel', 'stillgewaesser', 'flaeche', {
    ffh: ['1340'], rl: '2', bestand: 'es', schutz: ['§ 30'], vorkommen: 'selten', standort: { wasser: 'temporaer', salz: true }, eintrag: GW + 'tuempel-kleingewaesser-und-altwasser.md' }),
  fa('S16', 'See, natürlich mesotroph', 'stillgewaesser', 'flaeche', {
    ffh: ['3140'], rl: '1', bestand: 'es', schutz: ['§ 30'], vorkommen: 'selten', standort: { wasser: 'dauerhaft', trophie: 'mesotroph' }, eintrag: GW + 'seen-talsperren-und-abbaugewaesser.md' }),
  fa('S17', 'See, natürlich eutroph', 'stillgewaesser', 'flaeche', {
    ffh: ['3150'], rl: 'R', bestand: 'es', schutz: ['§ 30'], vorkommen: 'selten', standort: { wasser: 'dauerhaft', trophie: 'eutroph' }, eintrag: GW + 'seen-talsperren-und-abbaugewaesser.md' }),
  fa('S18', 'Abbaugewässer (Kies-, Sand-, Ton-, Steinbruchsee), oligotroph', 'stillgewaesser', 'flaeche', {
    ffh: ['3130', '3140'], rl: '1', bestand: 'es', schutz: ['§ 30, wenn naturnah'], vorkommen: 'selten', standort: { wasser: 'dauerhaft', trophie: 'oligotroph' },
    eintrag: GW + 'seen-talsperren-und-abbaugewaesser.md' }),
  fa('S19', 'Abbaugewässer, sich selbst überlassen, meso- oder eutroph', 'stillgewaesser', 'flaeche', {
    ffh: ['3150'], rl: 'V (mesotroph), * (eutroph)', schutz: ['§ 30'], standort: { wasser: 'dauerhaft' }, eintrag: GW + 'seen-talsperren-und-abbaugewaesser.md' }),
  fa('S20', 'Abbaugewässer in Betrieb', 'stillgewaesser', 'flaeche', {
    rl: '*', bestand: 'mh', standort: { wasser: 'dauerhaft' }, eintrag: GW + 'seen-talsperren-und-abbaugewaesser.md' }),
  fa('S21', 'Talsperre, Speicher, Rückhaltebecken', 'stillgewaesser', 'flaeche', {
    rl: '*', bestand: 'mh', vorkommen: 'nachbar', standort: { wasser: 'dauerhaft' }, eintrag: GW + 'seen-talsperren-und-abbaugewaesser.md' }),
  fa('S22', 'Zeitweilig trockenfallendes Ufer, Teichboden', 'stillgewaesser', 'flaeche', {
    ffh: ['3130'], rl: '2', bestand: 'mh', schutz: ['§ 30'], standort: { wasser: 'wechselnd' }, herkunft: ['gw-st-soemmerung-intervall'],
    eintrag: GW + 'teiche-und-teichwirtschaft.md' }),

  // F. Verlandungs-, Feucht- und Moorflächen
  fa('F1', 'Schilf-, Rohrkolben-, Rohrglanzgras-, Teichsimsenröhricht', 'feucht-moor', 'flaeche', {
    rl: '*', bestand: 'h', schutz: ['§ 30', '§ 15 ThürNatG (uferferne Landröhrichte)'], standort: { wasser: 'nass' }, pfad: 'roehricht',
    pflege: ['roehrichtschnitt', 'beweidung'], weidegruppe: 'feucht', herkunft: ['gw-fe-suempfe-roehrichte-geschuetzt-th', 'gw-fe-roehrichtschnitt-sperrzeit'],
    eintrag: GW + 'roehrichte-und-grossseggenriede.md' }),
  fa('F2', 'Wasserschwadenröhricht', 'feucht-moor', 'flaeche', {
    rl: '3', bestand: 's', schutz: ['§ 30'], standort: { wasser: 'nass', naehrstoff: 'reich' }, pfad: 'roehricht', pflege: ['roehrichtschnitt'],
    eintrag: GW + 'roehrichte-und-grossseggenriede.md' }),
  fa('F3', 'Schneidenröhricht', 'feucht-moor', 'flaeche', {
    ffh: ['7210'], rl: '2', bestand: 'es', schutz: ['§ 30'], vorkommen: 'selten', standort: { wasser: 'nass', kalk: true }, pfad: 'roehricht',
    pflege: ['roehrichtschnitt'], eintrag: GW + 'roehrichte-und-grossseggenriede.md' }),
  fa('F4', 'Großseggenried', 'feucht-moor', 'flaeche', {
    rl: '*', bestand: 'mh (nährstoffarm), h (nährstoffreich)', schutz: ['§ 30'], standort: { wasser: 'nass' }, pfad: 'roehricht',
    pflege: ['mahd', 'roehrichtschnitt'], weidegruppe: 'feucht', eintrag: GW + 'roehrichte-und-grossseggenriede.md' }),
  fa('F5', 'Feucht- und Nasswiese (tiefe und höhere Lagen)', 'feucht-moor', 'flaeche', {
    rl: '2', bestand: 'mh', schutz: ['§ 30, wenn seggen- oder binsenreich'], standort: { wasser: 'feucht' }, pfad: 'feuchtwiese', pflege: FEUCHT,
    weidegruppe: 'feucht', herkunft: ['gw-fe-nasswiesen-geschuetzt-th'], eintrag: GW + 'feuchtwiesen-und-hochstaudenfluren.md' }),
  fa('F6', 'Feucht- und Nassweide', 'feucht-moor', 'flaeche', {
    rl: '3', schutz: ['§ 30, wenn seggen- oder binsenreich'], standort: { wasser: 'feucht' }, pfad: 'feuchtwiese', pflege: FEUCHT, weidegruppe: 'feucht',
    eintrag: GW + 'feuchtwiesen-und-hochstaudenfluren.md' }),
  fa('F7', 'Flutrasen', 'feucht-moor', 'flaeche', {
    rl: '3', bestand: 'mh', schutz: ['laut Roter Liste geschützt'], standort: { wasser: 'wechselnass' }, pfad: 'feuchtwiese', pflege: FEUCHT,
    weidegruppe: 'flutrasen', eintrag: GW + 'feuchtwiesen-und-hochstaudenfluren.md' }),
  fa('F8', 'Pfeifengraswiese (kalkreich, kalkarm)', 'feucht-moor', 'flaeche', {
    ffh: ['6410'], rl: '1', bestand: 's', schutz: ['§ 30'], standort: { wasser: 'wechselfeucht', naehrstoff: 'arm' }, pfad: 'streuwiese',
    pflege: FEUCHT, weidegruppe: 'mager', eintrag: GW + 'feuchtwiesen-und-hochstaudenfluren.md' }),
  fa('F9', 'Brenndolden-Auenwiese', 'feucht-moor', 'flaeche', {
    ffh: ['6440'], rl: '1', bestand: 'es', schutz: ['§ 30'], vorkommen: 'selten', standort: { wasser: 'ueberflutet' }, pfad: 'feuchtwiese',
    pflege: FEUCHT, weidegruppe: 'feucht', herkunft: ['gw-fe-6440-ueberflutung'], eintrag: GW + 'feuchtwiesen-und-hochstaudenfluren.md' }),
  fa('F10', 'Feuchte Hochstaudenflur, Mädesüßflur, krautiger Ufersaum', 'feucht-moor', 'flaeche', {
    ffh: ['6430'], rl: '*', bestand: 'sh', schutz: ['laut Roter Liste geschützt'], standort: { wasser: 'feucht' }, pfad: 'feuchtwiese',
    pflege: FEUCHT, weidegruppe: 'feucht', herkunft: ['gw-fe-brache-dauerstadium'], eintrag: GW + 'feuchtwiesen-und-hochstaudenfluren.md' }),
  fa('F11', 'Neophyten-Staudenflur am Ufer (Springkraut, Staudenknöterich)', 'feucht-moor', 'flaeche', {
    rl: '*', bestand: 'sh', standort: { wasser: 'feucht' }, pflege: ['mahd'], eintrag: GW + 'feuchtwiesen-und-hochstaudenfluren.md' }),
  fa('F12', 'Feuchtgebüsch (Weiden, Faulbaum)', 'feucht-moor', 'flaeche', {
    rl: '*', bestand: 'mh', schutz: ['laut Roter Liste geschützt'], standort: { wasser: 'feucht' }, pflege: ['entbuschen', 'roden'],
    eintrag: GW + 'feuchtwiesen-und-hochstaudenfluren.md', hinweis: 'Weiter zum Bruch- oder Erlenwald (Kern); eine Zeitspanne fehlt.' }),
  fa('F13', 'Niedermoor oder Sumpf, kalkarm', 'feucht-moor', 'flaeche', {
    ffh: ['7140'], rl: '2', bestand: 'mh', schutz: ['§ 30'], standort: { wasser: 'nass', kalk: false }, pfad: 'moor',
    pflege: ['grabenverschluss', 'mahd', 'entbuschen'], herkunft: ['gw-fe-moore-offen-geschuetzt-th'], eintrag: GW + 'offene-moore-und-suempfe.md' }),
  fa('F14', 'Kalkflachmoor, kalkreicher Sumpf', 'feucht-moor', 'flaeche', {
    ffh: ['7230'], rl: '1', bestand: 's', schutz: ['§ 30'], standort: { wasser: 'nass', kalk: true }, pfad: 'kalkflachmoor',
    pflege: ['mahd', 'entbuschen', 'roden'], herkunft: ['gw-fe-ziegenried-rueckschnitt'], eintrag: GW + 'offene-moore-und-suempfe.md' }),
  fa('F15', 'Übergangs- und Schwingrasenmoor', 'feucht-moor', 'flaeche', {
    ffh: ['7140', '7150'], rl: '2', bestand: 's', schutz: ['§ 30'], standort: { wasser: 'nass', naehrstoff: 'arm' }, pfad: 'moor',
    pflege: ['grabenverschluss', 'entbuschen'], eintrag: GW + 'offene-moore-und-suempfe.md' }),
  fa('F16', 'Hochmoor (intakt)', 'feucht-moor', 'flaeche', {
    ffh: ['7110'], rl: '2', bestand: 'es', schutz: ['§ 30'], vorkommen: 'selten', standort: { wasser: 'nass', naehrstoff: 'arm' }, pfad: 'moor',
    pflege: ['grabenverschluss', 'entbuschen'], herkunft: ['gw-fe-hochmoor-hoehenwachstum'], eintrag: GW + 'offene-moore-und-suempfe.md' }),
  fa('F17', 'Moordegenerationsstadium', 'feucht-moor', 'flaeche', {
    ffh: ['7120'], rl: '*', schutz: ['§ 30'], standort: { wasser: 'feucht', naehrstoff: 'arm' }, pfad: 'moor',
    pflege: ['grabenverschluss', 'entbuschen'], herkunft: ['gw-fe-7120-regenerationsfrist'], eintrag: GW + 'offene-moore-und-suempfe.md' }),
  fa('F18', 'Moor- und Sumpfheide', 'feucht-moor', 'flaeche', {
    rl: '2', bestand: 's', schutz: ['§ 30'], standort: { wasser: 'feucht', naehrstoff: 'arm' }, pflege: ['entbuschen'], eintrag: GW + 'offene-moore-und-suempfe.md' }),
  fa('F19', 'Binnensalzstelle, Salzgrünland', 'feucht-moor', 'flaeche', {
    ffh: ['1340'], rl: '2', bestand: 's', schutz: ['§ 30'], vorkommen: 'selten', standort: { wasser: 'feucht', salz: true }, pflege: ['mahd', 'beweidung'],
    weidegruppe: 'feucht', eintrag: GW + 'ueberblick-gewaesser-und-feuchtflaechen.md' }),
];

export const FLAECHENARTEN = Object.freeze(Object.fromEntries(LISTE.map((f) => [f.kennung, f])));

/** Endstufe außerhalb dieses Moduls: Übergabe an den Kern (Wiederbewaldung). */
export const KERN = 'WALD';

// ---------------------------------------------------------------------------------------------------------------
// Sukzessionspfade
// ---------------------------------------------------------------------------------------------------------------
//
// Ein Pfad ist eine Folge von Stufen, die ohne Nutzung bzw. Pflege durchlaufen wird. Jede Stufe nennt die
// Zielflächenart (`nach`; KERN = Übergabe an den Kern) und den Auslöser:
//   zeit     Zeitpunkt in Jahren seit Beginn der Brache (bzw. seit der letzten Pflege, beim Moor seit Beginn der
//            Entwässerung oder Vernässung, siehe `zaehler`): { kennung } (Spanne oder Wert einer Kennzahl),
//            { annahme } (Spielannahme mit von/bis), { summe: [...] } oder { rechnung: 'leutra' }
//   gehoelz  Schwelle der Gehölzdeckung: Schlüssel in `sa-ofl-deckungsstufen`
// `wenn` schränkt auf Standorte ein (Werte der Standortangabe); `samenquelle: true` verlangt Gehölze als
// Samenquelle in der Nähe (`sa-ofl-gehoelz-samenquelle`). `ziel` = Deckung, auf die die Gehölze bis zu dieser Stufe
// linear wachsen, wenn für den Pfad keine gemessene Rate vorliegt (`sa-ofl-gehoelz-linear`).

export const PFADE = Object.freeze({
  gruenland: {
    name: 'Grünlandbrache', eintrag: OFL + 'maehwiesen-bergwiesen-waldwiesen.md',
    stufen: [
      { nach: 'C6', zeit: { annahme: 'sa-ofl-brache-artenarm' }, wenn: { naehrstoff: ['reich', 'mittel'] },
        hinweis: 'artenarme Brache (Artenzahl einer nährstoffreichen Wiese 48 → 22 in 9 Jahren)' },
      { nach: 'C8', zeit: { kennung: 'olg-sukz-vorwald-jahre' }, wenn: { naehrstoff: ['reich', 'mittel'] }, ziel: 'pionierwald',
        hinweis: '(Vor-)Wald auf wüchsiger Grünlandbrache; andere Parzellen blieben über 30 Jahre fast gehölzfrei' },
      { nach: 'C8', zeit: { annahme: 'sa-ofl-brache-mager' }, wenn: { naehrstoff: ['arm'] }, ziel: 'pionierwald',
        hinweis: 'magere, nasse oder streureiche Brache: über 30 Jahre oder gar nicht' },
    ],
  },
  bergwiese: {
    name: 'Bergwiesenbrache', eintrag: OFL + 'maehwiesen-bergwiesen-waldwiesen.md',
    stufen: [
      { nach: 'C8', zeit: { annahme: 'sa-ofl-brache-mager' }, mindestens: 'olg-sukz-gehoelzfrei-montan', ziel: 'pionierwald',
        hinweis: 'montane Brache bleibt mindestens 25 Jahre gehölzfrei, oft dauerhaft Hochstaudenbrache' },
    ],
  },
  rasen: {
    name: 'Magerrasenbrache (Versaumung, Verbuschung)', eintrag: OFL + 'trockenrasen-magerrasen-heiden.md',
    rate: { flach: { rechnung: 'leutra' }, sonst: { kennung: 'wt-ab-brache-gehoelz-rate' } },
    stufen: [
      { nach: 'C4', gehoelz: 'geschlossen', wenn: { gruendigkeit: ['mittel', 'tief'] },
        hinweis: 'geschlossenes Gebüsch (Deckung über 70 %), auf Kalkmagerrasen nach 30–40 Jahren; als sonstiges Gebüsch geführt, nicht als geschütztes Trockengebüsch' },
      { nach: 'C8', zeit: { kennung: 'olg-sukz-vorwald-jahre' }, wenn: { gruendigkeit: ['tief'] },
        hinweis: 'Vorwald auf tiefgründigem Boden nach rund 20–30 Jahren' },
      { nach: 'C8', zeit: { rechnung: 'leutra' }, wenn: { gruendigkeit: ['flach'] },
        hinweis: 'Wellenkalk-Steilhang: Gehölzdeckung 3 → 10–16 % in 36 Jahren, lichter Kiefernwald nach weiteren rund 20 Jahren' },
    ],
  },
  heide: {
    name: 'Heidebrache', eintrag: OFL + 'trockenrasen-magerrasen-heiden.md',
    stufen: [{ nach: 'C8', zeit: { kennung: 'olm-proesa-vorwald-alter' }, ziel: 'pionierwald', hinweis: 'spontaner Vorwald im Mittel nach 25 Jahren' }],
  },
  acker: {
    name: 'Ackerbrache', eintrag: OFL + 'hecken-feldgehoelze-saeume-brachen.md',
    stufen: [
      { nach: 'C6', zeit: { kennung: 'ols-ackerbrache-annuellenstadium' }, hinweis: 'nach dem Stadium der Einjährigen: Grasland, Staudenflur' },
      { nach: 'C4', zeit: { kennung: 'ols-ackerbrache-strauchstadium' }, ziel: 'geschlossen', hinweis: 'Strauchstadium' },
      { nach: 'C8', zeit: { kennung: 'ols-ackerbrache-pionierwald' }, ziel: 'pionierwald', hinweis: 'Pionierwald (Baumschicht rund 70 %)' },
    ],
  },
  trasse: {
    name: 'Trassenaufwuchs', eintrag: OFL + 'aecker-wege-trassen.md',
    stufen: [{ ereignis: 'wuchshoehe', zeit: { kennung: 'ols-trasse-konventionell-intervall' }, ziel: 'geschlossen',
      hinweis: 'zulässige Wuchshöhe erreicht: Freistellung nötig' }],
  },
  steinbruch: {
    name: 'Sukzession im aufgelassenen Steinbruch', eintrag: OFL + 'felsen-halden-hoehlen-steinbrueche.md',
    stufen: [
      { ereignis: 'erste-baeume', zeit: { kennung: 'olf-sukzession-silikatbruch-erste-baeume' }, hinweis: 'erste Bäume (Birke, Aspe)' },
      { nach: 'C4', zeit: { kennung: 'olf-sukzession-silikatbruch-gehoelzdominanz' }, ziel: 'geschlossen', hinweis: 'Gehölze dominieren' },
      { nach: 'C8', zeit: { kennung: 'olf-sukzession-optimum-gebuesch-wald' }, ziel: 'pionierwald', hinweis: 'Gebüsch und Wald im Mittel nach 38 Jahren' },
    ],
  },
  hecke: {
    name: 'Durchwachsen der Hecke', eintrag: OFL + 'hecken-feldgehoelze-saeume-brachen.md',
    stufen: [{ ereignis: 'baumhecke', zeit: { annahme: 'sa-ofl-hecke-durchwachsen' }, hinweis: 'Niederhecke wird ohne Stockhieb zur Baumhecke' }],
  },
  feuchtwiese: {
    name: 'Feuchtwiesenbrache', eintrag: GW + 'feuchtwiesen-und-hochstaudenfluren.md',
    stufen: [
      { ereignis: 'maedesuess', zeit: { kennung: 'gw-fe-maedesuess-stadium' }, hinweis: 'Mädesüß-Stadium' },
      { nach: 'F10', zeit: { kennung: 'gw-fe-brache-feuchtwiese-hochstauden' }, hinweis: 'Hochstauden- oder Röhrichtbrache' },
      { nach: 'F12', zeit: { kennung: 'gw-fe-brache-dauerstadium' }, samenquelle: true, ziel: 'geschlossen',
        hinweis: 'Hochstaudenbrachen bleiben oft über 30 Jahre gehölzfrei; Gebüsch nur mit Weiden oder Birken in der Nähe' },
    ],
  },
  streuwiese: {
    name: 'Streuwiesenbrache', eintrag: GW + 'feuchtwiesen-und-hochstaudenfluren.md',
    stufen: [
      { nach: 'C8', zeit: { kennung: 'gw-fe-streuwiese-birkenbewaldung' }, wenn: { kalk: [false, null] }, samenquelle: true, ziel: 'pionierwald',
        hinweis: 'saure Pfeifengraswiese: fast geschlossener Moorbirkenwald, nur mit Samenbäumen in der Nähe' },
      { nach: 'F12', zeit: { kennung: 'gw-fe-streuwiese-gebuesch' }, ziel: 'geschlossen',
        hinweis: 'artenarme Birkenvorwälder, Gebüsche oder Hochstaudenfluren' },
    ],
  },
  kalkflachmoor: {
    name: 'Kalkflachmoor ohne Mahd', eintrag: GW + 'offene-moore-und-suempfe.md',
    stufen: [{ nach: 'F12', zeit: { kennung: 'gw-fe-streuwiese-gebuesch' }, ziel: 'geschlossen', hinweis: 'Gebüsch in 5–20 Jahren' }],
  },
  roehricht: {
    name: 'Röhricht ohne Schnitt', eintrag: GW + 'roehrichte-und-grossseggenriede.md',
    stufen: [{ nach: 'F12', zeit: { annahme: 'sa-ofl-roehricht-gebuesch' }, samenquelle: true, ziel: 'geschlossen',
      hinweis: 'Weidengebüsch nur mit Weiden in der Nähe; Röhrichtbrachen ohne Gehölzsamen über 30 Jahre offen' }],
  },
  tuempel: {
    name: 'Verlandung des Tümpels', eintrag: GW + 'tuempel-kleingewaesser-und-altwasser.md',
    stufen: [
      { nach: 'F1', zeit: { tuempel: true }, hinweis: 'Verlandung zu Röhricht oder Seggenried (Zeitraum Spielannahme, streitig)' },
      { nach: KERN, zeit: { summe: [{ tuempel: true }, { annahme: 'sa-ofl-tuempel-bruchwald' }] }, hinweis: 'Weiden- oder Erlenbruch' },
    ],
  },
  teich: {
    name: 'Aufgabe der Teichwirtschaft', eintrag: GW + 'teiche-und-teichwirtschaft.md',
    stufen: [
      { nach: 'F1', zeit: { annahme: 'sa-ofl-teich-aufgabe', teil: 'roehricht' }, hinweis: 'nach wenigen Jahren nicht mehr nutzbar, Röhricht' },
      { nach: 'F12', zeit: { annahme: 'sa-ofl-teich-aufgabe', teil: 'gehoelz' }, ziel: 'geschlossen', hinweis: 'Gehölz, wenn der Damm offen ist' },
    ],
  },
  moor: {
    name: 'Entwässerung und Wiedervernässung', eintrag: GW + 'offene-moore-und-suempfe.md',
    stufen: [
      { nach: 'F17', zaehler: 'entwaessert', zeit: { annahme: 'sa-ofl-moor-degradation' }, nur: ['F13', 'F15', 'F16'],
        hinweis: 'Wasserstand dauerhaft tief: Pfeifengras, Zwergsträucher, Birke' },
      { nach: 'ursprung', zaehler: 'vernaesst', zeit: { kennung: 'gw-fe-wiederbesiedlung-torfmoosdecke' }, nur: ['F17'],
        hinweis: 'geschlossene Torfmoosdecke nach der Vernässung (Modellwert)' },
    ],
  },
});

// Rückwege durch Wiederaufnahme der Pflege (Jahre fortgesetzter Pflege)
export const RUECKWEGE = Object.freeze([
  { von: 'C6', nach: 'ursprung', pflege: 'mahd', zeit: { kennung: 'olg-wiederherstellung-brache-jahre' }, wennUrsprung: ['A1', 'A2', 'A4', 'A6'],
    hinweis: 'Mahd wieder aufnehmen: nach 5–8 Jahren wieder lückig und artenreicher (mittlere Standorte)' },
  { von: 'F10', nach: 'ursprung', pflege: 'mahd', mahdAnzahl: 'zweimal', zeit: { kennung: 'gw-fe-regeneration-mahd' }, wennUrsprung: ['F5', 'F6', 'F7', 'F9'],
    hoechstensBrache: 'gw-fe-regeneration-nach-brache-moeglich', hinweis: 'zweimalige Mahd ohne Düngung; nur bis etwa 10 Jahre Brache möglich' },
  { von: 'A7', nach: 'A2', pflege: 'mahd', ohneDuengung: true, samenquelle: true, zeit: { kennung: 'olg-aushagerung-intensiv-jahre' },
    hinweis: 'Aushagerung ohne Düngung; nur mit artenreicher Wiese als Samenquelle in der Nähe; Artenzahl nach etwa 5, Artengefüge erst nach etwa 20 Jahren' },
]);

// ---------------------------------------------------------------------------------------------------------------
// Pflegeverfahren
// ---------------------------------------------------------------------------------------------------------------
//
// wirkung   was das Verfahren am Übergang ändert: haelt (hält die Sukzession auf), setzt-zurueck (Gehölze oder
//           Verlandung weg, Pfad beginnt neu), verschiebt (bremst oder beschleunigt), rueckweg (führt zurück)
// kosten, foerderung, arbeit   Kennungen als Daten; die Rechnung gehört ins Wirtschaftsmodul.

export const PFLEGEVERFAHREN = Object.freeze({
  mahd: {
    name: 'Mahd mit Abfuhr', wirkung: ['haelt', 'setzt-zurueck (Jungwuchs)', 'rueckweg'],
    beschreibung: '1–2 Schnitte; hält artenreich und offen. Jungwuchs wird entfernt, solange zwischen zwei Schnitten nicht mehr als das Mulchintervall liegt; auf Schlehenstandorten jedes Jahr.',
    kennungen: ['ols-mulchen-max-intervall-gehoelzfrei', 'olg-pflege-mulchen-3j', 'olg-artenzahl-2x-maehen', 'olg-ertrag-bergwiese-1x-maehen', 'olg-ertrag-bergwiese-2x-maehen'],
    kosten: ['olg-mahd-kosten-balken-eben', 'olg-mahd-kosten-kreisel-eben', 'olg-mahd-kosten-hand', 'olg-pflegemahd-netto-eben', 'wl-rand-mahd-hand'],
    ertrag: ['olg-ertrag-bergmaehwiese-0n-2s', 'olg-heupreis-landschaftspflege'],
    arbeit: ['olg-akh-maehen-gross', 'olg-akh-maehen-bergwiese-hand'],
    foerderung: ['olr-kulap-mahd-hang-unter15', 'olr-kulap-mahd-hang-15-25', 'olr-kulap-mahd-hang-ab25', 'olr-kulap-erschwerniszuschlag', 'olr-oer4-extensives-gruenland-2026', 'olr-oer5-kennarten-2026'],
  },
  mulchen: {
    name: 'Mulchen', wirkung: ['haelt', 'setzt-zurueck (Jungwuchs)'],
    beschreibung: 'Hält gehölzfrei, liefert kein Futter. Intervalle bis zum Mulchintervall verhindern Baumaufwuchs, nicht aber die Schlehe auf Kalk.',
    kennungen: ['ols-mulchen-max-intervall-gehoelzfrei', 'olg-pflege-mulchen-3j'],
    kosten: ['olg-mulchen-kosten'], arbeit: ['ols-waldwegsaum-mulch-leistung'], foerderung: [],
  },
  beweidung: {
    name: 'Beweidung', wirkung: ['haelt', 'verschiebt (Unterbeweidung)', 'setzt-zurueck (Ziegen: Gehölzdeckung sinkt)'],
    beschreibung: 'Tierart, Besatz (GVE/ha) und Weidezeitraum. Besatz unter der Schwelle der Flächenart: Unterbeweidung; darüber: Überbeweidung. Ziegen drängen Gehölze bis 60 % Deckung zurück, darüber erst nach mechanischer Vorpflege.',
    kennungen: ['wt-ab-besatz-magergruenland', 'wt-ab-besatz-feuchtwiese', 'wt-ab-besatz-flutrasen', 'wt-ab-besatz-maessig-extensiv', 'wt-ab-oer4-spanne',
      'wt-ab-ziege-verbuschung-grenze', 'wt-ab-ziege-koehler-rate-fruehjahr', 'wt-ab-ziege-koehler-rate-herbst', 'wt-ab-sim-ziege-gehoelz-rate', 'wt-ab-sim-pferd-gehoelz-rate',
      'wt-ab-weiderest-min', 'wt-ab-ueberbeweidung-offenboden', 'wt-ab-wiesenbrueter-max-rinder', 'wt-ab-wiesenbrueter-max-schafe'],
    kosten: ['olm-schafhutung-zuschuss', 'olm-ktbl-koppelschafe-defizit', 'olg-mutterkuh-unterdeckung-ha', 'olg-schafe-streuobst-unterdeckung-ha'],
    arbeit: ['olm-schafhutung-arbeit'],
    foerderung: ['olr-kulap-weide-hang-unter15', 'olr-kulap-weide-hang-15-25', 'olr-kulap-weide-hang-ab25', 'olr-kulap-huete-hang-unter15',
      'olr-kulap-huete-hang-15-25', 'olr-kulap-huete-hang-ab25', 'olr-kulap-ganzjahresweide', 'olg-hueteschaf-mindestbesatz'],
  },
  entbuschen: {
    name: 'Entbuschen (lockerer Jungwuchs, Freischneider)', wirkung: ['setzt-zurueck', 'rueckweg (mit Nachpflege)'],
    beschreibung: 'Nur für lockeren Jungwuchs bis etwa 40 % Deckung; danach mehrere Jahre zweimal jährlich mähen oder mulchen, sonst schlägt der Aufwuchs wieder aus.',
    kennungen: ['olm-entbuschen-jung-40', 'olg-pflege-rueckfuehrung-gebuesch', 'zg-pfl-wiederaufwuchs-nach-entbuschung'],
    kosten: ['olm-entbuschen-jung-40', 'olf-kosten-entbuschen-freischneider', 'wl-rand-entbuschen'],
    kostenHinweis: 'Der Satz von rund 595 €/ha gilt nur für lockeren Jungwuchs (0,8–2,5 m, 40 % Deckung); geschlossenes Gebüsch siehe „roden“.',
    arbeit: [], foerderung: [],
  },
  roden: {
    name: 'Roden geschlossenen Gebüschs', wirkung: ['setzt-zurueck', 'rueckweg (mit Nachpflege)'],
    beschreibung: 'Für jede Deckung; danach Nachpflege wie beim Entbuschen. Auf geschützten Trockengebüschen und trockenwarmen Staudenfluren gesperrt; Schnitt außerhalb des Waldes nur von Oktober bis Februar.',
    kennungen: ['olg-pflege-rueckfuehrung-gebuesch'],
    kosten: ['olm-roden-gebuesch-geschlossen', 'olf-kosten-roden-gebueschflaeche', 'olf-kosten-roden-astschere-bagger', 'olm-entbuschen-sachsen-spanne', 'olf-kosten-entbuschung-sachsen'],
    kostenHinweis: 'Geschlossenes Gebüsch (100 % Deckung, 2–4 m) mit Motorsäge und Seilwinde 20.000–31.000 €/ha (2010).',
    arbeit: ['ols-gelenkte-sukzession-aufwand-max'], foerderung: [],
  },
  brennen: {
    name: 'Kontrolliertes Brennen (Winter, jährlich)', wirkung: ['haelt'],
    beschreibung: 'Hält Brachen über Jahrzehnte gehölzfrei; die Schlehe dringt nach etwa 20 Jahren dennoch ein. Zulassung nötig, Kosten offen.',
    kennungen: ['olm-brennen-gehoelzfrei', 'ols-brennen-schlehe-wirkdauer'], kosten: [], arbeit: [], foerderung: [],
  },
  stockhieb: {
    name: 'Auf den Stock setzen (Hecke, Trasse)', wirkung: ['setzt-zurueck'],
    beschreibung: 'Abschnittsweise alle 8–15 Jahre; setzt die Hecke auf die Niederhecke zurück.',
    kennungen: ['ols-hecke-stockhieb-intervall', 'ols-hecke-pflegeabschnitt-laenge'],
    kosten: ['ols-hecke-stockhieb-kosten-m2-25', 'ols-hecke-stockhieb-faktor-100', 'ols-hecke-stockhieb-kosten-lfm'],
    ertrag: ['ols-hecke-hackschnitzel-100m', 'ols-hackschnitzel-preis-2009'], arbeit: [], foerderung: [],
  },
  duengung: {
    name: 'Düngung', wirkung: ['verschiebt (Intensivierung)'],
    beschreibung: 'Ertrag steigt, Artenzahl sinkt langfristig; Zeiger magerer Wiesen verschwinden. Festmist in kleinen Gaben gilt als verträglich.',
    kennungen: ['olg-festmist-max', 'olg-duengung-artenzahl-n200', 'olg-intensivierung-artenverlust'], kosten: [], arbeit: [], foerderung: [],
  },
  ackerbau: {
    name: 'Ackerbau (Bestellung)', wirkung: ['haelt'], beschreibung: 'Hält den Acker; ohne Herbizid und Mineraldünger bleibt die Ackerwildkrautflora.',
    kennungen: ['zg-pfl-acker-artenzahl-median-frueher', 'zg-pfl-acker-artenzahl-median-heute'],
    kosten: [], arbeit: [], foerderung: ['zg-pfl-ackerrand-praemie-th', 'olr-kulap-ackerrandstreifen-basis', 'olr-kulap-bluehstreifen'],
  },
  tuempelpflege: {
    name: 'Tümpel entlanden (ausbaggern, Spätherbst)', wirkung: ['setzt-zurueck', 'rueckweg'],
    beschreibung: 'Setzt die Verlandung zurück; Pflege alle 3–5 Jahre. Räumen im Spätherbst, wenn Amphibien nachgewiesen sind.',
    kennungen: ['wl-tuempel-pflegeintervall', 'zg-amph-gelbbauchunke-pflegeintervall', 'zg-amph-kreuzkroete-pflegeintervall'],
    kosten: ['wl-tuempel-kosten-bagger', 'wl-tuempel-baggerstunden'], arbeit: [], foerderung: [],
  },
  teichwirtschaft: {
    name: 'Teichwirtschaft (bespannen, abfischen)', wirkung: ['haelt'],
    beschreibung: 'Hält den Teich als Fischteich. Ohne Winterung nimmt der Schlamm zu.',
    kennungen: ['gw-st-besatz-max-plothen', 'gw-st-naturertrag-speisekarpfen'],
    kosten: ['gw-st-teichpflege-kosten', 'gw-st-festkosten-teich', 'gw-st-arbeitszeit-teich'],
    ertrag: ['gw-st-naturertrag-speisekarpfen', 'gw-st-erzeugerpreis-speisekarpfen', 'gw-st-db-speisekarpfen-2019'], arbeit: ['gw-st-arbeitszeit-teich'], foerderung: [],
  },
  winterung: {
    name: 'Winterung (Teich über Winter trocken)', wirkung: ['setzt-zurueck (Schlamm)'],
    beschreibung: 'Senkt die Schlammschicht.', kennungen: ['gw-st-winterung-schlammrueckgang', 'gw-st-teich-verschlammung-spiel'], kosten: [], arbeit: [], foerderung: [],
  },
  soemmerung: {
    name: 'Sömmerung (Teich ein Jahr trocken)', wirkung: ['haelt (Teichbodenflora)'],
    beschreibung: 'Mindestens einmal in zehn Jahren für die Teichbodenflora.', kennungen: ['gw-st-soemmerung-intervall'], kosten: [], arbeit: [], foerderung: [],
  },
  roehrichtschnitt: {
    name: 'Röhrichtschnitt (Winter)', wirkung: ['haelt'],
    beschreibung: 'Winterschnitt hält den Zustand; vom 1. März bis 30. September gesperrt.', kennungen: ['gw-fe-roehrichtschnitt-sperrzeit'], kosten: [], arbeit: [], foerderung: [],
  },
  grabenverschluss: {
    name: 'Gräben verschließen (Moor vernässen)', wirkung: ['rueckweg'],
    beschreibung: 'Beendet die Entwässerung; nach einigen Jahren geschlossene Torfmoosdecke. Fichten entnehmen ohne Grabenverschluss bringt nichts.',
    kennungen: ['gw-fe-wiederbesiedlung-torfmoosdecke', 'gw-fe-hochmoor-hoehenverlust-entwaessert', 'gw-fe-hochmoor-hoehenwachstum'],
    kosten: [], arbeit: [], foerderung: [],
  },
  grabenraeumung: { name: 'Grabenräumung (abschnittsweise)', wirkung: [], beschreibung: 'Ganze Strecke zu oft geräumt: Helm-Azurjungfer verschwindet.', kennungen: ['zg-ins-helm-azurjungfer-sohlraeumung-abstand'], kosten: [], arbeit: [], foerderung: [] },
  quartiergitter: { name: 'Fledermausgerechter Stollenverschluss', wirkung: [], beschreibung: 'Gitter mit waagrechten Stäben.', kennungen: ['zg-fle-gitter-abstand', 'zg-fle-gitter-stuetzen'], kosten: ['olf-kosten-stollenverschluss'], arbeit: [], foerderung: [] },
  fassung_rueckbauen: { name: 'Quellfassung zurückbauen', wirkung: ['rueckweg'], beschreibung: 'Wasser sofort, Besiedlung über Jahre (Zeit nicht belegt).', kennungen: [], kosten: ['wl-bach-quellfassung-rueckbau'], arbeit: [], foerderung: [] },
});

// Tierarten der Beweidung: Gehölzwirkung (Prozentpunkte Deckung je Jahr; negativ = Rückgang)
export const WEIDETIERE = Object.freeze({
  ziege: { name: 'Ziege', rate: { fruehjahr: { kennung: 'wt-ab-ziege-koehler-rate-fruehjahr' }, herbst: { kennung: 'wt-ab-ziege-koehler-rate-herbst' }, sonst: { kennung: 'wt-ab-sim-ziege-gehoelz-rate' } },
    grenze: 'wt-ab-ziege-verbuschung-grenze' },
  pferd: { name: 'Pferd (Ganzjahresweide)', rate: { sonst: { kennung: 'wt-ab-sim-pferd-gehoelz-rate' } } },
  rind_ganzjahr: { name: 'Rind (Ganzjahresweide)', rate: { sonst: { kennung: 'wt-ab-sim-pferd-gehoelz-rate' } } },
  schaf: { name: 'Schaf (Hutung oder Koppel)', rate: { sonst: { annahme: 'sa-ofl-weide-gehoelzrate', teil: 'schaf' } } },
  mutterkuh: { name: 'Mutterkuh (Standweide)', rate: { sonst: { annahme: 'sa-ofl-weide-gehoelzrate', teil: 'mutterkuh' } } },
  bueffel: { name: 'Wasserbüffel', rate: { sonst: { annahme: 'sa-ofl-weide-gehoelzrate', teil: 'bueffel' } } },
  esel: { name: 'Esel', rate: { sonst: { annahme: 'sa-ofl-weide-gehoelzrate', teil: 'esel' } } },
});

// Richtwert der Besatzstärke je Weidegruppe (GVE/ha·a)
export const ZIELBESATZ = Object.freeze({
  mager: 'wt-ab-besatz-magergruenland', feucht: 'wt-ab-besatz-feuchtwiese', flutrasen: 'wt-ab-besatz-flutrasen', maessig: 'wt-ab-besatz-maessig-extensiv',
});

// ---------------------------------------------------------------------------------------------------------------
// Zeigerarten
// ---------------------------------------------------------------------------------------------------------------
//
// Je Art: rollen (Flächenart → P Pionier, O Optimum, V Verfallszeiger), bedingungen, Verschwinden, Ausbreitung.
// Bedingung: { g: Größe, op: '>=' | '<=' | '<' | '>' | '==', k: Kennzahl | a: Spielannahme, teil: 'unten'|'oben'|Schlüssel,
//              v: fester Wahrheitswert (nur bei '=='), stufe: 'aus' (Ausschluss: E = 0) | 'b' (nur Stufe C: E = 0,5),
//              sofort: true (Ereignis wirkt sofort), wenn: { Größe: Wert } }
// Ob eine Schwelle belegt oder angenommen ist, ergibt sich aus dem Status der Kennzahl (belegt, schaetzung, …)
// bzw. aus der Kennung `sa-…`; das Datenmodell trennt beides damit wie der Wissenseintrag.
// Verfallszeiger (Rolle V) haben `erwartetWenn` statt Bedingungen.
// schutz: streng (Anhang IV FFH-RL), vsr (Anhang I Vogelschutzrichtlinie), besonders (europäische Vogelart oder
// besonders geschützt), null. lebensdauer: Klasse für die Verschwindensdauer (sa-zeiger-verschwinden).

function zg(id, name, klasse, rollen, d) {
  return Object.freeze({ id, name, klasse, rollen: Object.freeze(rollen), bedingungen: Object.freeze(d.b ?? []), erwartetWenn: d.erwartetWenn ?? null,
    verschwinden: d.verschwinden ?? null, lebensdauer: d.lebensdauer ?? 'mittel', ausbreitung: d.ausbreitung ?? null, besiedlung: d.besiedlung ?? null,
    sichtbar: d.sichtbar ?? null, schutz: d.schutz ?? null, rl: d.rl ?? null, fortpflanzungsstaette: d.fs ?? [], streit: d.streit ?? null,
    eintrag: d.eintrag, hinweis: d.hinweis ?? null });
}
const ZA = 'wissen/arten/';
const AMPH = ZA + 'zeigerarten-amphibien-reptilien-offenland.md', INS = ZA + 'zeigerarten-libellen-tagfalter-heuschrecken.md',
  VOG = ZA + 'zeigerarten-voegel-offenland-gewaesser-fels.md', FLE = ZA + 'zeigerarten-fledermaeuse-gewaesser-hoehlen.md',
  FIS = ZA + 'zeigerarten-fische-krebse-baeche.md', PFL = ZA + 'zeigerarten-pflanzen-offenland.md';
const NICHT_GESCHLOSSEN = { g: 'gehoelz', op: '<', a: 'sa-ofl-deckungsstufen', teil: 'geschlossen', stufe: 'aus' };
const OHNE_FISCHE = { g: 'fische', op: '==', v: false, stufe: 'aus', sofort: true };
const NICHT_ENTWAESSERT = { g: 'entwaessert', op: '==', v: false, stufe: 'aus' };
const UNGEDUENGT = { g: 'duengung', op: '==', v: false, stufe: 'aus' };

const ZLISTE = [
  // A. Grünland
  zg('braunkehlchen', 'Braunkehlchen', 'vogel', { A3: 'O', F5: 'O', F6: 'O', C6: 'O' }, {
    b: [{ g: 'erste_mahd_tag', op: '>=', k: 'zg-vog-wiesenbrueter-mahd-frueheste-foerderung', stufe: 'aus' },
      { g: 'rinder_je_ha', op: '<=', k: 'wt-ab-wiesenbrueter-max-rinder', stufe: 'b' },
      { g: 'schafe_je_ha', op: '<=', k: 'wt-ab-wiesenbrueter-max-schafe', stufe: 'b' }],
    schutz: 'besonders', rl: 'olg-rl-braunkehlchen', fs: ['mahd_brutzeit', 'aufforsten'], eintrag: VOG }),
  zg('wiesenpieper', 'Wiesenpieper', 'vogel', { A3: 'O', A1: 'O' }, {
    b: [{ g: 'hoehe_m', op: '>=', k: 'zg-vog-wiesenpieper-hoehe-min-thueringer-wald', stufe: 'aus' },
      { g: 'erste_mahd_tag', op: '>=', k: 'zg-vog-wiesenpieper-erste-mahd-ueber-600m', stufe: 'aus' },
      { g: 'jungwuchs_hoehe_m', op: '<=', k: 'zg-vog-wiesenpieper-kahlschlag-fichtenhoehe-max', stufe: 'aus' }, NICHT_ENTWAESSERT],
    schutz: 'besonders', fs: ['mahd_brutzeit', 'aufforsten'], eintrag: VOG }),
  zg('wachtelkoenig', 'Wachtelkönig', 'vogel', { A2: 'O', A3: 'O', F5: 'O', F10: 'O' }, {
    b: [{ g: 'flaeche_ha', op: '>=', k: 'zg-vog-wachtelkoenig-raumbedarf-rufer', stufe: 'aus' },
      { g: 'vegetationshoehe_mai_cm', op: '>=', k: 'zg-vog-wachtelkoenig-vegetationshoehe-ankunft', stufe: 'b' },
      { g: 'erste_mahd_tag', op: '>=', k: 'zg-vog-wachtelkoenig-mahd-nach', stufe: 'aus' },
      { g: 'erste_mahd_tag', op: '>=', k: 'zg-vog-wachtelkoenig-mahd-empfehlung-gebirge', stufe: 'b', wenn: { gebirge: true } }],
    schutz: 'vsr', fs: ['mahd_brutzeit'], streit: 'mahdtermin', eintrag: VOG }),
  zg('arnika', 'Arnika', 'pflanze', { B6: 'O', A3: 'O' }, {
    b: [UNGEDUENGT, NICHT_ENTWAESSERT, { g: 'erste_mahd_tag', op: '>=', k: 'zg-pfl-arnika-mahd-ab', teil: 'unten', stufe: 'b' },
      { g: 'brachejahre', op: '<=', k: 'zg-pfl-arnika-brache-stabil', stufe: 'aus' }],
    lebensdauer: 'lang', sichtbar: 'zg-pfl-arnika-bluete-monate', eintrag: PFL }),
  zg('trollblume', 'Trollblume', 'pflanze', { A3: 'O', F5: 'O' }, {
    b: [UNGEDUENGT, NICHT_ENTWAESSERT], lebensdauer: 'lang', sichtbar: 'zg-pfl-bluete-trollius', eintrag: PFL,
    hinweis: 'Wann die Trollblume nach Brache erlischt, ist nicht belegt.' }),
  zg('dunkler-wiesenknopf-ameisenblaeuling', 'Dunkler Wiesenknopf-Ameisenbläuling (mit Großem Wiesenknopf)', 'insekt', { A2: 'O', F5: 'O' }, {
    b: [{ g: 'wiesenknopf_je_ha', op: '>=', k: 'zg-ins-dunkler-wab-wiesenknopf-dichte', stufe: 'aus' },
      { g: 'sommermahd_anteil', op: '<=', k: 'zg-ins-dunkler-wab-mahd-sperrzeit-anteil-a', stufe: 'b' },
      { g: 'brachejahre', op: '<=', k: 'zg-ins-dunkler-wab-brache-erloeschen', stufe: 'aus' }],
    verschwinden: { k: 'zg-ins-dunkler-wab-brache-erloeschen' }, lebensdauer: 'kurz', ausbreitung: { k: 'zg-ins-dunkler-wab-ausbreitung-regelmaessig', teil: 'oben' },
    sichtbar: 'zg-pfl-bluete-sanguisorba', schutz: 'streng', streit: 'mahdtermin', eintrag: INS,
    hinweis: 'Die Schwelle der Sommermahd ist der Wert der Stufe A; die B/C-Grenze steht im Eintrag ohne Kennzahl.' }),
  zg('heller-wiesenknopf-ameisenblaeuling', 'Heller Wiesenknopf-Ameisenbläuling', 'insekt', { A2: 'O', F5: 'O' }, {
    b: [{ g: 'wiesenknopf_je_ha', op: '>=', k: 'zg-ins-dunkler-wab-wiesenknopf-dichte', stufe: 'aus' },
      { g: 'sommermahd_anteil', op: '<=', k: 'zg-ins-heller-wab-mahd-sperrzeit-anteil-a', stufe: 'b' },
      { g: 'brachejahre', op: '<=', k: 'zg-ins-heller-wab-brache-rueckgang', stufe: 'b' }],
    lebensdauer: 'kurz', ausbreitung: { k: 'zg-ins-heller-wab-ausbreitung-max' }, schutz: 'streng', streit: 'mahdtermin', eintrag: INS }),
  zg('warzenbeisser', 'Warzenbeißer', 'insekt', { A3: 'O', A4: 'O', A5: 'O' }, {
    b: [{ g: 'flaeche_ha', op: '>=', k: 'zg-ins-warzenbeisser-flaechenrichtwert', stufe: 'b' },
      { g: 'ungemaeht_anteil', op: '>=', k: 'zg-ins-warzenbeisser-ungemaeht-anteil', stufe: 'b' }],
    lebensdauer: 'kurz', eintrag: INS }),
  zg('land-reitgras', 'Land-Reitgras', 'pflanze', { A1: 'V', A2: 'V', A3: 'V', A4: 'V', C6: 'V', D6: 'V' }, {
    erwartetWenn: [{ g: 'brachejahre', op: '>=', a: 'sa-zeiger-verfall-ab', teil: 'jahre' }], lebensdauer: 'lang', eintrag: PFL }),
  zg('brennnessel', 'Brennnessel', 'pflanze', { A1: 'V', A2: 'V', A4: 'V', A6: 'V', C6: 'V', F10: 'V' }, {
    erwartetWenn: [{ g: 'brachejahre', op: '>=', a: 'sa-zeiger-verfall-ab', teil: 'jahre' }, { g: 'duengung', op: '==', v: true }], lebensdauer: 'lang', eintrag: PFL,
    hinweis: 'Erwartet bei Brache oder Nährstoffanreicherung (eine der Bedingungen genügt).' }),
  // B. Magerrasen, Heiden, Säume
  zg('orchideen-kalkrasen', 'Orchideen der Kalkrasen', 'pflanze', { B1: 'O', B8: 'O' }, {
    b: [{ g: 'gehoelz', op: '<', a: 'sa-zeiger-orchideen', teil: 'gehoelz_max', stufe: 'aus' },
      { g: 'pflegeabstand', op: '<=', k: 'zg-pfl-mahd-intervall-orchideen', stufe: 'b' }],
    verschwinden: { a: 'sa-zeiger-orchideen', teil: 'verschwinden_jahre' }, lebensdauer: 'lang', sichtbar: 'zg-pfl-bluete-orchis-militaris', eintrag: PFL,
    hinweis: 'Blüte 1–3 Jahre nach Auflichtung (zg-pfl-orchideen-bluete-nach-auflichtung).' }),
  zg('herbstenziane', 'Herbstenziane', 'pflanze', { B1: 'O', B6: 'O' }, {
    b: [{ g: 'brachejahre', op: '<', a: 'sa-zeiger-verfall-ab', teil: 'jahre', stufe: 'aus' }], lebensdauer: 'kurz', sichtbar: 'zg-pfl-gentianella-bluete-monate', eintrag: PFL,
    hinweis: 'Bricht in Trockenjahren ein; zwei feuchte Jahre bis zum Bestandsmaximum (zg-pfl-gentianella-feuchtjahre-fuer-maximum).' }),
  zg('kuechenschelle', 'Küchenschelle', 'pflanze', { B1: 'O', B2: 'O' }, {
    b: [{ g: 'brachejahre', op: '<', a: 'sa-zeiger-verfall-ab', teil: 'jahre', stufe: 'aus' },
      { g: 'schafweide', op: '==', v: true, stufe: 'b' }, { g: 'ziegenweide', op: '==', v: false, stufe: 'b' }],
    lebensdauer: 'lang', sichtbar: 'zg-pfl-bluete-pulsatilla', streit: 'ziegen-kuechenschelle', eintrag: PFL }),
  zg('thymian-ameisenblaeuling', 'Thymian-Ameisenbläuling', 'insekt', { B1: 'O', B3: 'O', B4: 'O', B5: 'O', A5: 'O' }, {
    b: [{ g: 'gehoelz', op: '<=', k: 'zg-ins-thymian-ameisenblaeuling-gehoelz-c', stufe: 'aus' },
      { g: 'krautschicht_cm', op: '<=', k: 'zg-ins-thymian-ameisenblaeuling-krautschicht-a', stufe: 'b' },
      { g: 'offenboden', op: '>=', k: 'zg-ins-thymian-ameisenblaeuling-offenboden-a', teil: 'unten', stufe: 'b' }],
    lebensdauer: 'kurz', schutz: 'streng', eintrag: INS, hinweis: 'Krautschicht und Offenboden: Werte der Stufe A.' }),
  zg('rotfluegelige-oedlandschrecke', 'Rotflügelige Ödlandschrecke', 'insekt', { B1: 'O', B3: 'P', E5: 'P', E3: 'O' }, {
    b: [{ g: 'flaeche_m2', op: '>=', k: 'zg-ins-oedlandschrecke-habitatflaeche', teil: 'unten', stufe: 'aus' },
      { g: 'vegetationsdeckung', op: '<=', k: 'zg-ins-oedlandschrecke-vegetationsdeckung-mittel', stufe: 'b' },
      { g: 'gehoelzzuwachs', op: '<', k: 'zg-ins-oedlandschrecke-gehoelzsukzession', stufe: 'aus' }],
    lebensdauer: 'kurz', eintrag: INS, hinweis: 'Thüringer Messreihe: schon 0,1 % Gehölzzunahme je Jahr ließ ein Vorkommen erlöschen.' }),
  zg('kleiner-heidegrashuepfer', 'Kleiner Heidegrashüpfer', 'insekt', { B1: 'O', B5: 'O', B6: 'O', B7: 'O', A5: 'O' }, {
    b: [{ g: 'brachejahre', op: '<', a: 'sa-zeiger-verfall-ab', teil: 'jahre', stufe: 'aus' }], lebensdauer: 'kurz', eintrag: INS }),
  zg('zauneidechse', 'Zauneidechse', 'reptil', { B1: 'O', B8: 'O', B9: 'O', A5: 'O', A6: 'O', A1: 'O', C1: 'O', C7: 'O', E5: 'O', E6: 'O' }, {
    b: [{ g: 'besonnt', op: '>=', k: 'zg-amph-zauneidechse-besonnt-b', teil: 'unten', stufe: 'aus' },
      { g: 'mulchhoehe_cm', op: '>=', k: 'zg-amph-zauneidechse-schnitthoehe-mulchen', teil: 'unten', stufe: 'b' }],
    lebensdauer: 'lang', ausbreitung: { k: 'zg-amph-zauneidechse-vorkommen-b' }, schutz: 'streng', fs: ['aufforsten', 'verfuellen'], eintrag: AMPH }),
  zg('schlingnatter', 'Schlingnatter', 'reptil', { B1: 'O', B9: 'O', E1: 'O', E2: 'O', E3: 'O', E6: 'O', C1: 'O', C7: 'O' }, {
    b: [{ g: 'sonnenplaetze_je_ha', op: '>=', k: 'zg-amph-glattnatter-sonnenplaetze-b', teil: 'unten', stufe: 'b' },
      { g: 'flaeche_ha', op: '>=', k: 'zg-amph-glattnatter-aktionsraum', teil: 'unten', stufe: 'b' }, NICHT_GESCHLOSSEN],
    verschwinden: { k: 'zg-amph-glattnatter-erloschen' }, lebensdauer: 'lang', ausbreitung: { k: 'zg-amph-glattnatter-vorkommen-b' }, schutz: 'streng', eintrag: AMPH }),
  zg('kreuzotter', 'Kreuzotter', 'reptil', { A1: 'O', C1: 'O', C7: 'O', F17: 'O', F18: 'O' }, {
    b: [{ g: 'freiflaeche_m2', op: '>=', k: 'zg-amph-kreuzotter-freiflaeche', stufe: 'aus' },
      { g: 'mahd_schnitthoehe_cm', op: '>=', k: 'zg-amph-kreuzotter-schnitthoehe', teil: 'unten', stufe: 'b' }],
    lebensdauer: 'lang', fs: ['aufforsten', 'kirrung'], eintrag: AMPH }),
  zg('goldener-scheckenfalter', 'Goldener Scheckenfalter', 'insekt', { B1: 'O', B6: 'O', F8: 'O' }, {
    b: [{ g: 'teufelsabbiss_je_ha', op: '>=', k: 'zg-ins-scheckenfalter-teufelsabbiss-a', stufe: 'aus' },
      { g: 'gehoelz', op: '<=', k: 'zg-ins-scheckenfalter-verbuschte-brache-c', stufe: 'aus' }],
    lebensdauer: 'kurz', ausbreitung: { k: 'zg-ins-scheckenfalter-wiederbesiedlung', teil: 'oben' }, streit: 'scheckenfalter-schutz', eintrag: INS,
    hinweis: 'Teufelsabbiss-Dichte: Wert der Stufe A (Feuchtstandorte).' }),
  zg('fiederzwenke', 'Fiederzwenke', 'pflanze', { B1: 'V', B2: 'V', A5: 'V' }, {
    erwartetWenn: [{ g: 'brachejahre', op: '>=', a: 'sa-zeiger-verfall-ab', teil: 'jahre' }], lebensdauer: 'lang', eintrag: PFL }),
  zg('schlehe', 'Schlehe', 'pflanze', { B1: 'V', B2: 'V', A5: 'V', C2: 'O', C4: 'O' }, {
    erwartetWenn: [{ g: 'gehoelz', op: '>=', a: 'sa-ofl-deckungsstufen', teil: 'verbuscht' }, { g: 'brachejahre', op: '>=', k: 'olm-teck-brache-schlehe-alter', teil: 'unten' }],
    lebensdauer: 'lang', eintrag: PFL, hinweis: 'Jungbusch nach 9–13 Jahren Brache; die Front rückt 0,3–1 m je Jahr vor (olg-sukz-schlehe-rate).' }),
  // C./D. Gehölze, Äcker, Trassen
  zg('neuntoeter', 'Neuntöter', 'vogel', { C2: 'O', C4: 'O', C7: 'O', D6: 'O', A5: 'O', A6: 'O' }, {
    b: [{ g: 'dornstraeucher', op: '>=', k: 'zg-vog-neuntoeter-dornstraeucher-je-revier', stufe: 'b' },
      { g: 'abstand_wald_m', op: '>=', k: 'zg-vog-neuntoeter-abstand-waldrand-min', stufe: 'b' }, NICHT_GESCHLOSSEN,
      { g: 'brachejahre', op: '<=', k: 'ols-trasse-offenlandvoegel-bestandesalter', teil: 'oben', stufe: 'aus', wenn: { flaechenart: ['D6', 'C7'] } }],
    schutz: 'vsr', fs: ['hecke_roden_brutzeit'], eintrag: VOG }),
  zg('rebhuhn', 'Rebhuhn', 'vogel', { D2: 'O', D4: 'O', C6: 'O' }, {
    b: [{ g: 'streifenbreite_m', op: '>=', k: 'zg-vog-rebhuhn-bluehstreifen-breite', stufe: 'b' },
      { g: 'abstand_wald_m', op: '>=', k: 'zg-vog-rebhuhn-abstand-waldrand', stufe: 'b' },
      { g: 'mahd_brutzeit', op: '==', v: false, stufe: 'aus' }],
    ausbreitung: { k: 'zg-vog-rebhuhn-ausbreitung-max' }, schutz: 'besonders', eintrag: VOG }),
  zg('feldlerche', 'Feldlerche', 'vogel', { D1: 'O', D2: 'O', C7: 'O' }, {
    b: [{ g: 'flaeche_ha', op: '>=', a: 'sa-zeiger-feldlerche-flaeche', teil: 'ha', stufe: 'b' },
      { g: 'abstand_wald_m', op: '>=', k: 'zg-vog-feldlerche-abstand-kulisse', teil: 'oben', stufe: 'b' },
      { g: 'brachejahre', op: '<=', k: 'zg-vog-feldlerche-kahlschlag-dauer', stufe: 'aus', wenn: { flaechenart: ['C7'] } }],
    ausbreitung: { k: 'zg-vog-feldlerche-ausbreitung-max' }, schutz: 'besonders', eintrag: VOG }),
  zg('sommer-adonisroeschen', 'Sommer-Adonisröschen, Frauenspiegel', 'pflanze', { D2: 'O' }, {
    b: [{ g: 'herbizid', op: '==', v: false, stufe: 'aus', sofort: true }, UNGEDUENGT], lebensdauer: 'kurz', sichtbar: 'zg-pfl-bluete-adonis-aestivalis', eintrag: PFL,
    hinweis: 'Die Samenbank ist nach Herbizid oder Düngung in kurzer Zeit erschöpft.' }),
  // E. Fels, Höhlen, Abbau
  zg('uhu', 'Uhu', 'vogel', { E1: 'O', E2: 'O', E5: 'O' }, {
    b: [{ g: 'brutplatz_ruhe', op: '==', v: true, stufe: 'aus' }, { g: 'abstand_stoerung_m', op: '>=', k: 'zg-vog-uhu-effektdistanz', stufe: 'b' }],
    lebensdauer: 'lang', schutz: 'vsr', fs: ['klettern', 'weg_an_wand', 'verfuellen'], streit: 'uhu-wanderfalke', eintrag: VOG }),
  zg('wanderfalke', 'Wanderfalke', 'vogel', { E1: 'O', E2: 'O', E5: 'O' }, {
    b: [{ g: 'brutplatz_ruhe', op: '==', v: true, stufe: 'aus' }, { g: 'abstand_stoerung_m', op: '>=', k: 'zg-vog-wanderfalke-fluchtdistanz', stufe: 'b' }],
    lebensdauer: 'lang', schutz: 'vsr', fs: ['klettern', 'sprengen'], streit: 'uhu-wanderfalke', eintrag: VOG }),
  zg('kleine-hufeisennase', 'Kleine Hufeisennase (Winterquartier)', 'fledermaus', { E4: 'O' }, {
    b: [{ g: 'quartier_offen', op: '==', v: true, stufe: 'aus', sofort: true }, { g: 'quartier_ungestoert', op: '==', v: true, stufe: 'aus' },
      { g: 'gitter_abstand_mm', op: '>=', k: 'zg-fle-gitter-abstand', stufe: 'aus', sofort: true }],
    lebensdauer: 'lang', schutz: 'streng', fs: ['quartier_verschliessen'], eintrag: FLE }),
  zg('grosses-mausohr', 'Großes Mausohr (Winterquartier)', 'fledermaus', { E4: 'O' }, {
    b: [{ g: 'quartier_offen', op: '==', v: true, stufe: 'aus', sofort: true }, { g: 'quartier_ungestoert', op: '==', v: true, stufe: 'aus' },
      { g: 'gitter_abstand_mm', op: '>=', k: 'zg-fle-gitter-abstand', stufe: 'aus', sofort: true }],
    lebensdauer: 'lang', schutz: 'streng', fs: ['quartier_verschliessen'], eintrag: FLE }),
  zg('mopsfledermaus', 'Mopsfledermaus (Winterquartier)', 'fledermaus', { E4: 'O' }, {
    b: [{ g: 'quartier_offen', op: '==', v: true, stufe: 'aus', sofort: true }, { g: 'quartier_ungestoert', op: '==', v: true, stufe: 'aus' }],
    lebensdauer: 'lang', schutz: 'streng', fs: ['quartier_verschliessen'], eintrag: FLE }),
  // F. Stillgewässer
  zg('gelbbauchunke', 'Gelbbauchunke', 'amphibie', { S1: 'P', S2: 'P', D5: 'P', E5: 'P' }, {
    b: [{ g: 'gewaesserzahl', op: '>=', k: 'zg-amph-gelbbauchunke-gewaesserzahl-b', teil: 'unten', stufe: 'b' },
      { g: 'gewaesser_m2', op: '>=', k: 'zg-amph-gelbbauchunke-tuempelflaeche', teil: 'unten', stufe: 'b' },
      { g: 'gewaesser_m2', op: '<=', k: 'zg-amph-gelbbauchunke-tuempelflaeche', teil: 'oben', stufe: 'b' },
      { g: 'wasserdauer_wochen', op: '>=', k: 'zg-amph-gelbbauchunke-wasserdauer', stufe: 'aus', streitig: 'gelbbauchunke-wasserdauer' }],
    lebensdauer: 'lang', ausbreitung: { k: 'zg-amph-gelbbauchunke-vorkommen-b' }, besiedlung: 'zg-amph-gelbbauchunke-besiedlung-spiel',
    schutz: 'streng', fs: ['verfuellen', 'weg_instandsetzen_sommer'], streit: 'gelbbauchunke-wasserdauer', eintrag: AMPH }),
  zg('kreuzkroete', 'Kreuzkröte', 'amphibie', { S2: 'P', S22: 'P', E5: 'P', D5: 'P' }, {
    b: [OHNE_FISCHE, { g: 'beschattung', op: '<=', k: 'zg-amph-kreuzkroete-beschattung-b-max', stufe: 'aus' },
      { g: 'wassertiefe_cm', op: '<=', k: 'zg-amph-kreuzkroete-gewaessertiefe', teil: 'oben', stufe: 'b' },
      { g: 'wasserdauer_wochen', op: '>=', k: 'zg-amph-kreuzkroete-wasserdauer', teil: 'unten', stufe: 'aus' }],
    lebensdauer: 'mittel', ausbreitung: { k: 'zg-amph-kreuzkroete-abstand-vorkommen', teil: 'oben' }, schutz: 'streng', fs: ['verfuellen'], eintrag: AMPH }),
  zg('wechselkroete', 'Wechselkröte', 'amphibie', { S18: 'P', S19: 'P', E5: 'P' }, {
    b: [{ g: 'gewaesser_m2', op: '>=', k: 'zg-amph-wechselkroete-gewaesser-min', stufe: 'aus' },
      { g: 'beschattung', op: '<=', k: 'zg-amph-wechselkroete-beschattung-b-max', stufe: 'aus' },
      { g: 'hoehe_m', op: '<=', k: 'zg-amph-wechselkroete-hoehe', teil: 'oben', stufe: 'b' }],
    schutz: 'streng', fs: ['verfuellen'], eintrag: AMPH }),
  zg('laubfrosch', 'Laubfrosch', 'amphibie', { S3: 'O', S7: 'O' }, {
    b: [OHNE_FISCHE, { g: 'gewaesserzahl', op: '>=', k: 'zg-amph-laubfrosch-gewaesserzahl-b', teil: 'unten', stufe: 'b' }],
    ausbreitung: { k: 'zg-amph-laubfrosch-besiedlung-distanz', teil: 'oben' }, schutz: 'streng', fs: ['verfuellen'], eintrag: AMPH }),
  zg('kammmolch', 'Kammmolch', 'amphibie', { S3: 'O', S7: 'O', S8: 'O', S10: 'O' }, {
    b: [OHNE_FISCHE, { g: 'gewaesser_m2', op: '>=', k: 'zg-amph-kammmolch-gewaesser-b', teil: 'unten', stufe: 'aus' },
      { g: 'beschattung', op: '<=', k: 'zg-amph-kammmolch-beschattung-b-max', stufe: 'aus' },
      { g: 'flachwasser', op: '>=', k: 'zg-amph-kammmolch-flachwasser-b', teil: 'unten', stufe: 'b' }],
    ausbreitung: { k: 'zg-amph-kammmolch-vorkommen-b' }, besiedlung: 'zg-amph-kammmolch-erstbesiedlung-spiel', schutz: 'streng', fs: ['verfuellen', 'fischbesatz'], eintrag: AMPH }),
  zg('plattbauch', 'Plattbauch', 'insekt', { S2: 'P', S22: 'P' }, {
    b: [{ g: 'gewaesseralter', op: '>=', k: 'zg-ins-plattbauch-schlupf-ab-jahr', stufe: 'b' }],
    lebensdauer: 'kurz', ausbreitung: { k: 'zg-ins-neuweiher-abstand-spendergewaesser' }, eintrag: INS }),
  zg('grosse-moosjungfer', 'Große Moosjungfer', 'insekt', { S5: 'O', S9: 'O', F15: 'O' }, {
    b: [OHNE_FISCHE, { g: 'besonnung_wasser', op: '>=', k: 'zg-ins-grosse-moosjungfer-besonnung-a', stufe: 'b' },
      { g: 'wasserpflanzen', op: '>=', k: 'zg-ins-grosse-moosjungfer-vegetationsdeckung-a', teil: 'unten', stufe: 'b' },
      { g: 'wasserpflanzen', op: '<=', k: 'zg-ins-grosse-moosjungfer-vegetationsdeckung-a', teil: 'oben', stufe: 'b' },
      { g: 'gewaesseralter', op: '>=', k: 'zg-ins-moorgewaesser-neuanlage-exuvien-moosjungfern-jahr', stufe: 'b' }],
    lebensdauer: 'kurz', ausbreitung: { k: 'zg-ins-grosse-moosjungfer-ausbreitung-max' }, schutz: 'streng', fs: ['fischbesatz'], streit: 'moosjungfer-nachweis', eintrag: INS }),
  zg('kleine-moosjungfer', 'Kleine Moosjungfer', 'insekt', { S5: 'O', F15: 'O', F16: 'O' }, {
    b: [OHNE_FISCHE, { g: 'gewaesseralter', op: '>=', k: 'zg-ins-moorgewaesser-neuanlage-exuvien-moosjungfern-jahr', stufe: 'b' }],
    lebensdauer: 'kurz', ausbreitung: { k: 'zg-ins-kleine-moosjungfer-streuflug', teil: 'oben' }, eintrag: INS }),
  zg('zwergtaucher', 'Zwergtaucher', 'vogel', { S7: 'O', S8: 'O', S10: 'O' }, {
    b: [{ g: 'hecht', op: '==', v: false, stufe: 'aus' }, { g: 'flachwasser_tiefe_m', op: '>=', k: 'zg-vog-zwergtaucher-flachwasser', teil: 'unten', stufe: 'b' },
      { g: 'flachwasser_tiefe_m', op: '<=', k: 'zg-vog-zwergtaucher-flachwasser', teil: 'oben', stufe: 'b' }],
    schutz: 'besonders', eintrag: VOG, hinweis: 'Besiedlung neuer Gewässer nach 1–5 Jahren (zg-vog-zwergtaucher-wirksamkeit).' }),
  zg('wasserfledermaus', 'Wasserfledermaus (Jagd)', 'fledermaus', { S7: 'O', S8: 'O', S10: 'O' }, {
    b: [{ g: 'ufergehoelz', op: '==', v: true, stufe: 'b' }, { g: 'licht_lux', op: '<', k: 'zg-fle-licht-lux', stufe: 'aus' }],
    lebensdauer: 'lang', schutz: 'streng', eintrag: FLE }),
  // G. Fließgewässer
  zg('bachforelle', 'Bachforelle', 'fisch', { Q7: 'O', Q8: 'O' }, {
    b: [{ g: 'sommertemp_c', op: '<=', k: 'zg-fis-temp-forellenregion-sommer', stufe: 'aus' },
      { g: 'sauerstoff_mgl', op: '>=', k: 'zg-fis-o2-typ5', stufe: 'aus' },
      { g: 'wasser_dauernd', op: '==', v: true, stufe: 'aus', sofort: true }, { g: 'kolmation', op: '==', v: false, stufe: 'b' }],
    eintrag: FIS, hinweis: 'Besatz kann den Bestand verschleiern.' }),
  zg('westgroppe', 'Westgroppe', 'fisch', { Q7: 'O' }, {
    b: [{ g: 'absturz_cm', op: '<', k: 'zg-fis-groppe-absturz', stufe: 'aus' }, { g: 'sohle_naturnah', op: '==', v: true, stufe: 'b' }],
    verschwinden: { a: 'sa-zeiger-groppe-absturz' }, streit: 'durchgaengigkeit-krebssperre', eintrag: FIS }),
  zg('bachneunauge', 'Bachneunauge', 'fisch', { Q7: 'O' }, {
    b: [{ g: 'absturz_cm', op: '<', k: 'zg-fis-groppe-absturz', stufe: 'aus' }, { g: 'sohle_naturnah', op: '==', v: true, stufe: 'b' }],
    verschwinden: { a: 'sa-zeiger-groppe-absturz' }, eintrag: FIS }),
  zg('steinkrebs', 'Steinkrebs', 'krebs', { Q7: 'O' }, {
    b: [{ g: 'wasser_dauernd', op: '==', v: true, stufe: 'aus', sofort: true },
      { g: 'sommertemp_c', op: '<=', k: 'zg-fis-steinkrebs-sommertemp', teil: 'oben', stufe: 'aus' },
      { g: 'sauerstoff_mgl', op: '>=', k: 'zg-fis-steinkrebs-o2-grenze', stufe: 'aus' },
      { g: 'signalkrebs', op: '==', v: false, stufe: 'aus', sofort: true }],
    streit: 'durchgaengigkeit-krebssperre', eintrag: FIS, hinweis: 'Krebspest wirkt sofort.' }),
  zg('signalkrebs', 'Signalkrebs (gebietsfremd)', 'krebs', { Q7: 'V', Q8: 'V' }, {
    erwartetWenn: [{ g: 'signalkrebs', op: '==', v: true }], eintrag: FIS, hinweis: 'Wandert flussauf bis zum nächsten Hindernis.' }),
  zg('eisvogel', 'Eisvogel', 'vogel', { Q7: 'O', Q8: 'O', S8: 'O' }, {
    b: [{ g: 'steilwand_m', op: '>=', k: 'zg-vog-eisvogel-brutwand-flaeche-min', stufe: 'aus' },
      { g: 'bachlaenge_km', op: '>=', k: 'zg-vog-eisvogel-revier-bach', teil: 'unten', stufe: 'b' }],
    schutz: 'vsr', fs: ['brutwand_abtragen', 'uferverbau'], eintrag: VOG }),
  zg('wasseramsel', 'Wasseramsel', 'vogel', { Q7: 'O' }, {
    b: [{ g: 'nischen', op: '==', v: true, stufe: 'aus' }, { g: 'verrohrt', op: '==', v: false, stufe: 'aus' }], schutz: 'besonders', eintrag: VOG }),
  zg('gebirgsstelze', 'Gebirgsstelze', 'vogel', { Q7: 'O' }, {
    b: [{ g: 'nischen', op: '==', v: true, stufe: 'aus' }, { g: 'verrohrt', op: '==', v: false, stufe: 'aus' }], schutz: 'besonders', eintrag: VOG }),
  zg('helm-azurjungfer', 'Helm-Azurjungfer', 'insekt', { Q11: 'O', Q8: 'O' }, {
    b: [{ g: 'submerse_vegetation', op: '>=', k: 'zg-ins-helm-azurjungfer-submerse-vegetation-b', teil: 'unten', stufe: 'aus' },
      { g: 'besonnung_wasser', op: '>=', k: 'zg-ins-helm-azurjungfer-besonnung-a', stufe: 'b' },
      { g: 'raeumungsabstand', op: '>=', k: 'zg-ins-helm-azurjungfer-sohlraeumung-abstand', stufe: 'b' }],
    lebensdauer: 'kurz', ausbreitung: { k: 'zg-ins-helm-azurjungfer-nachbarvorkommen-radius' }, schutz: 'streng', eintrag: INS,
    hinweis: 'Besonnung: Wert der Stufe A; die B/C-Grenze (50 %) steht im Eintrag ohne Kennzahl.' }),
  zg('zweigestreifte-quelljungfer', 'Zweigestreifte Quelljungfer', 'insekt', { Q7: 'O' }, {
    b: [{ g: 'verbau', op: '==', v: false, stufe: 'aus' }, { g: 'verschlammt', op: '==', v: false, stufe: 'aus' }], lebensdauer: 'kurz', eintrag: INS }),
  zg('gruene-flussjungfer', 'Grüne Flussjungfer', 'insekt', { Q7: 'O' }, {
    b: [{ g: 'kies_sand', op: '>=', k: 'zg-ins-gruene-flussjungfer-kies-sand-a', teil: 'unten', stufe: 'b' },
      { g: 'besonnung_wasser', op: '>=', k: 'zg-ins-gruene-flussjungfer-besonnung-a', stufe: 'b' }, { g: 'verbau', op: '==', v: false, stufe: 'aus' }],
    lebensdauer: 'kurz', schutz: 'streng', eintrag: INS }),
  // H. Feucht-, Verlandungs- und Moorflächen
  zg('breitblaettriges-knabenkraut', 'Breitblättriges Knabenkraut', 'pflanze', { F5: 'O' }, {
    b: [UNGEDUENGT, NICHT_ENTWAESSERT, { g: 'erste_mahd_tag', op: '>=', k: 'zg-pfl-dactylorhiza-erstmahd-empfohlen', teil: 'unten', stufe: 'b' }],
    lebensdauer: 'lang', sichtbar: 'zg-pfl-bluete-dactylorhiza', eintrag: PFL,
    hinweis: 'Auf 70 % der Brachflächen verschwunden (zg-pfl-dactylorhiza-verlust-brache); eine Dauer fehlt.' }),
  zg('sumpfschrecke', 'Sumpfschrecke', 'insekt', { F5: 'O', F7: 'O', Q11: 'O', F1: 'O' }, {
    b: [NICHT_ENTWAESSERT, { g: 'grabenrand_ungemaeht_m', op: '>=', k: 'zg-ins-sumpfschrecke-grabenrand-ungemaeht', teil: 'unten', stufe: 'b' }],
    lebensdauer: 'kurz', eintrag: INS }),
  zg('sumpfgrashuepfer', 'Sumpfgrashüpfer', 'insekt', { F5: 'O', F7: 'O', Q11: 'O' }, {
    b: [NICHT_ENTWAESSERT], lebensdauer: 'kurz', eintrag: INS, hinweis: 'Besiedelt nur angrenzende Flächen.' }),
  zg('wollgras', 'Scheidiges Wollgras', 'pflanze', { F15: 'O', F16: 'O' }, {
    b: [NICHT_ENTWAESSERT, { g: 'moor_wachsend', op: '==', v: true, stufe: 'b' }], lebensdauer: 'lang', sichtbar: 'zg-pfl-bluete-eriophorum-vaginatum', eintrag: PFL }),
  zg('sonnentau', 'Rundblättriger Sonnentau', 'pflanze', { F15: 'O', F16: 'O' }, {
    b: [NICHT_ENTWAESSERT, { g: 'moor_wachsend', op: '==', v: true, stufe: 'b' }], lebensdauer: 'lang', sichtbar: 'zg-pfl-bluete-drosera', eintrag: PFL }),
];

export const ZEIGERARTEN = Object.freeze(Object.fromEntries(ZLISTE.map((z) => [z.id, z])));

// ---------------------------------------------------------------------------------------------------------------
// Streitpunkte (nicht entschieden; Wahl über Optionen, Standard ausdrücklich genannt)
// ---------------------------------------------------------------------------------------------------------------

export const STREITPUNKTE = Object.freeze({
  'tuempel-verlandung': {
    text: 'Verlandungszeit von Tümpeln: im Verfahrenseintrag etwa 10 Jahre, im Eintrag „Tümpel, Kleingewässer und Altwasser“ 10–20 Jahre; beide sind Spielannahmen und sollen vereinheitlicht werden.',
    kennungen: ['gw-st-tuempel-verlandung-spiel', 'sa-ofl-tuempel-verlandung-verfahren'],
    wahl: { option: 'tuempelVerlandung', werte: ['spanne', 'verfahren'], standard: 'spanne' },
    quellen: ['wissen/wasser-landschaft/ueberblick-gewaesser-und-feuchtflaechen.md', 'wissen/verfahren/tuempel-anlage-und-pflege.md', 'wissen/nachrecherche.md'],
  },
  'gelbbauchunke-wasserdauer': {
    text: 'Wasserführung für die Gelbbauchunke: mindestens 8 Wochen nach dem Praxismerkblatt, Spanne 6–8 Wochen; die früher genannten 4–6 Wochen sind die Larvenzeit, nicht die nötige Wasserführung. Standard ist der strengere Wert, der untere Wert der Spanne ist wählbar.',
    kennungen: ['zg-amph-gelbbauchunke-wasserdauer', 'wl-tuempel-gelbbauchunke-wasserdauer'],
    wahl: { option: 'gelbbauchunkeWasserdauer', werte: ['streng', 'verfahren'], standard: 'streng' },
    quellen: ['wissen/arten/zeigerarten-flaechenarten-simulation.md', 'wissen/verfahren/tuempel-anlage-und-pflege.md', 'wissen/nachrecherche.md'],
  },
  mahdtermin: {
    text: 'Mahdtermin: „Späte Mahd ab Mitte Juli“ im Eintrag zu Mähwiesen reicht für das Braunkehlchen, nicht für den Wachtelkönig (nicht vor 15. August, im Gebirge 1. September). Für die Wiesenknopf-Ameisenbläulinge wird dagegen eine erste Mahd vom 20. Mai bis 15. Juni empfohlen; auf derselben Fläche geht beides nur mit Teilflächen. Das Modell setzt keinen allgemeinen Spätmahdtermin; jede Art prüft ihren eigenen.',
    kennungen: ['zg-vog-wiesenbrueter-mahd-frueheste-foerderung', 'zg-vog-wachtelkoenig-mahd-nach', 'zg-vog-wachtelkoenig-mahd-empfehlung-gebirge', 'zg-ins-wab-erste-mahd-beginn', 'zg-ins-wab-erste-mahd-ende'],
    wahl: null, quellen: ['wissen/arten/zeigerarten-flaechenarten-simulation.md', 'wissen/offenland/maehwiesen-bergwiesen-waldwiesen.md', 'wissen/nachrecherche.md'],
  },
  'ziegen-kuechenschelle': {
    text: 'Ziegen drängen Gehölze stark zurück, fressen aber die Küchenschelle bevorzugt – gerade dort, wo sie zum Entbuschen empfohlen werden.',
    kennungen: ['wt-ab-ziege-fresszeit-gehoelz'], wahl: null, quellen: ['wissen/arten/zeigerarten-flaechenarten-simulation.md'],
  },
  'durchgaengigkeit-krebssperre': {
    text: 'Abstürze ab 20 cm halten Groppen auf; an Steinkrebsbächen wird geraten, Hindernisse gegen den Signalkrebs zu erhalten.',
    kennungen: ['zg-fis-groppe-absturz'], wahl: null, quellen: ['wissen/arten/zeigerarten-flaechenarten-simulation.md'],
  },
  'uhu-wanderfalke': {
    text: 'Uhu und Wanderfalke konkurrieren an denselben Felsen; der Zeigerarten-Eintrag lässt beide nicht gleichzeitig am selben Brutplatz zu (Spielannahme). Das Modell bewertet beide Arten getrennt; die Ausschlussregel gehört in die Spielsteuerung.',
    kennungen: [], wahl: null, quellen: ['wissen/arten/zeigerarten-flaechenarten-simulation.md'],
  },
  'moosjungfer-nachweis': {
    text: 'Große Moosjungfer: „einziger Thüringer Fortpflanzungsnachweis“ im Naturraum-Steckbrief, kurzfristige Zunahme in der Roten Liste 2021; die Aussage im Steckbrief ist vermutlich veraltet.',
    kennungen: [], wahl: null, quellen: ['wissen/arten/zeigerarten-flaechenarten-simulation.md', 'wissen/nachrecherche.md'],
  },
  'scheckenfalter-schutz': {
    text: 'Schutzstatus des Goldenen Scheckenfalters ist in der Nachrecherche als Widerspruch vermerkt; das Modell führt keinen Schutzstatus für die Art.',
    kennungen: [], wahl: null, quellen: ['wissen/nachrecherche.md'],
  },
  'b-c-grenze': {
    text: 'Die FFH-Bewertungsschemata bewerten Erhaltungsgrade, sie sagen nicht, ab wann eine Art fehlt. Der Zeigerarten-Eintrag nimmt die Grenze von B zu C als Verschwindensschwelle; das ist eine Ableitung, keine Aussage der Quelle.',
    kennungen: ['sa-zeiger-b-c-grenze'], wahl: null, quellen: ['wissen/arten/zeigerarten-flaechenarten-simulation.md'],
  },
  'zahl-flaechenarten': {
    text: 'Der Offenland-Überblick spricht von 37 Flächenarten; seine Tabellen A–E führen 38 (A1–A7, B1–B10, C1–C8, D1–D6, E1–E7). Das Modell übernimmt alle 38.',
    kennungen: [], wahl: null, quellen: ['wissen/offenland/ueberblick-flaechenarten-thueringen.md'],
  },
});
