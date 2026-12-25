# Regeln der Wissensbasis

Diese Regeln gelten für jede Datei in `wissen/` und `quellen/`. Das Prüfwerkzeug `werkzeuge/pruefe_wissen.py` setzt die formalen Teile durch.

## Grundsätze

1. Keine Aussage ohne Quelle. Jede Tatsachenbehauptung verweist auf mindestens einen Quellen-Steckbrief.
2. Keine Zahl ohne Fundstelle. Zu jeder Zahl gehören Quelle, Seite, Tabelle oder Abschnitt, Bezugsjahr und Geltungsbereich.
3. Primärquellen haben Vorrang: begutachtete Fachartikel, Berichte forstlicher Versuchsanstalten, amtliche Statistik und Inventurdaten, Gesetzestexte. Praxisberichte, Verbandspapiere und Videos zählen als Praxismeinung und brauchen einen fachlichen Beleg, bevor eine Aussage als `belegt` gilt.
4. Wo die Fachwelt uneins ist, stehen die Positionen mit ihren Belegen nebeneinander. Der Eintrag bekommt den Status `umstritten`.
5. Eigene Formulierungen. Wörtlich übernommen wird nur, was die Lizenz der Quelle erlaubt (siehe unten), und dann als Zitat gekennzeichnet.
6. Was nicht geprüft werden konnte, wird nicht geschrieben oder als `offen` markiert und in `wissen/nachrecherche.md` eingetragen.
7. Sprache. Eigene Texte stehen in üblichem Deutsch ohne Gender-Formen: kein Stern, Doppelpunkt oder Binnen-I, keine Doppelnennungen, kein Partizip als Ersatz für die Personenbezeichnung (Waldbesitzer, Studenten, Mitarbeiter, Jäger; nicht „Waldbesitzende“). Das Partizip steht nur als Eigenschaftswort (jagende Hunde, waldbesitzende Körperschaften). Originaltitel, Eigennamen und wörtliche Zitate bleiben, wie sie sind.

## Einträge in `wissen/`

Eine Markdown-Datei pro Thema, Dateiname in Kleinbuchstaben mit Bindestrichen, ohne Umlaute (`plenterwald.md`). Kopf:

```
---
titel: Plenterwald
thema: waldbau
status: belegt
stand: 2026-12-18
geltung: Deutschland
quellen: [schuetz-2001-plenterwald, bwi4-2024]
---
```

- `status`: `belegt` (durch Primärquelle gestützt und gegengeprüft), `umstritten`, `schaetzung` (begründete Annahme, als solche erkennbar), `offen` (noch nicht ausreichend belegt).
- `stand`: Datum der letzten inhaltlichen Prüfung.
- `geltung`: räumlicher Geltungsbereich, zum Beispiel `Deutschland`, `Thüringen`, `Mitteleuropa`.
- `quellen`: Kennungen der Steckbriefe in `quellen/`.

Im Text steht hinter jeder Aussage die Quelle in eckigen Klammern mit Fundstelle: `[bwi4-2024, Tab. 2.1]`. Aufbau eines Eintrags: Kurzfassung, Grundlagen, Zahlen, Streitpunkte, Bedeutung für Waldbesitzer, Bedeutung für die Simulation, offene Fragen.

## Steckbriefe in `quellen/`

Eine Datei pro Quelle, Dateiname gleich Kennung (`bwi4-2024.md`). Kennung: Urheber, Jahr, Stichwort. Kopf:

```
---
id: bwi4-2024
titel: Vierte Bundeswaldinventur – Ergebnisse
autoren: Thünen-Institut
jahr: 2024
art: statistik
herausgeber: BMEL
url: https://...
abgerufen: 2026-12-18
zugang: frei
lizenz: dl-de-by-2.0
uebernahme: woertlich-erlaubt
verlaesslichkeit: hoch
---
```

- `art`: `fachartikel`, `bericht`, `statistik`, `gesetz`, `amtlich`, `buch`, `verband`, `praxis`, `presse`, `video`, `website`.
- `zugang`: `frei`, `bezahlschranke`, `nur-gedruckt`.
- `lizenz`: `gemeinfrei` (zum Beispiel amtliche Werke nach § 5 UrhG), `cc0`, `cc-by`, `cc-by-sa`, `dl-de-by-2.0`, `dl-de-zero-2.0`, `cc-by-nc`, `cc-by-nd`, `cc-by-nc-nd`, `cc-by-nc-sa`, `mit`, `apache-2.0` (die beiden letzten für Software und Modelle), `urheberrechtlich-geschuetzt`, `unbekannt`. Nur die tatsächlich an der Quelle angegebene Lizenz eintragen; im Zweifel `unbekannt`.
- `uebernahme`: `woertlich-erlaubt` nur bei `gemeinfrei`, `cc0`, `cc-by`, `cc-by-sa`, `dl-de-by-2.0`, `dl-de-zero-2.0`; sonst `nur-zusammenfassung` (auch bei `mit` und `apache-2.0`, deren Vereinbarkeit mit CC BY-SA für Textübernahmen nicht geprüft ist).
- `verlaesslichkeit`: `hoch` (begutachtet, amtlich, Versuchsanstalt), `mittel` (Fachverband, Fachpresse), `niedrig` (Einzelmeinung, Video, Werbung).

Im Text des Steckbriefs: wofür die Quelle taugt, Kernaussagen in eigenen Worten mit Seitenangabe, Grenzen der Quelle.

Eine Quelle, die nicht selbst geöffnet und gelesen wurde, bekommt keinen Steckbrief. Sie kommt auf die Literatur-Wunschliste.

## Kennzahlen in `wissen/zahlen/`

Eine JSON-Datei pro Themenblock (`wissen/zahlen/oekonomie.json`), Inhalt eine Liste von Einträgen:

```
{
  "id": "holzpreis-fichte-b-2b-2024-th",
  "groesse": "Holzpreis Fichte Stammholz B, Stärkeklasse 2b",
  "wert": 95,
  "spanne": [85, 105],
  "einheit": "EUR/Fm",
  "bezugsjahr": 2024,
  "geltung": "Thüringen",
  "quelle": "thueringenforst-2024-holzmarkt",
  "fundstelle": "S. 3, Tab. 1",
  "status": "belegt",
  "anmerkung": "ohne Umsatzsteuer, frei Waldstraße"
}
```

`wert` oder `spanne` muss vorhanden sein. `status` wie bei Einträgen. Jede Zahl, die im Text eines Eintrags vorkommt und für die Simulation taugt, steht auch hier.

## Nachrecherche

`wissen/nachrecherche.md` sammelt offene Fragen, unbelegte Aussagen und Widersprüche. Die Liste wird laufend abgearbeitet.

## Beschaffungsliste

`wissen/beschaffungsliste.md` nennt alle Werke, die gebraucht werden, aber noch nicht im Volltext vorliegen (Bezahlschranke, nur gedruckt, nicht veröffentlicht oder hinter einer Zugangsprüfung). Sie wird nach jeder Recherche fortgeschrieben; ausgewertete Werke werden gestrichen.

Stammdatei ist die maschinenlesbare Fassung `wissen/beschaffungsliste.json`: eine Liste von Objekten, genau ein Werk je Objekt. Felder:

- Pflicht: `id` (kebab-case, `erstautor-jahr-stichwort`), `abschnitt` (`waldbau`, `wachstum-standort`, `boden-wasser`, `stoerungen`, `wild-jagd`, `wildarten`, `voegel-klang`, `arten-naturschutz`, `recht-betrieb`, `amtlich-thueringen`), `vorrang` (true/false), `titel` (Originaltitel), `typ` (`zeitschriftenartikel`, `buch`, `buchkapitel`, `dissertation`, `bericht`, `amtlich`, `datensatz`, `sonstiges`), `sprache`, `hindernis` (`bezahlschranke`, `nur-gedruckt`, `frei-von-hand`, `nicht-veroeffentlicht`, `unbekannt`), `wofuer`, `suchhilfe` (fertige Suchzeichenfolge), `nachweis` (`verifiziert`, `teilweise`, `unbestaetigt`), dazu mindestens eines von `autoren`, `herausgeber` (Listen „Nachname, Vorname“) oder `koerperschaft`; `nachweis_quelle` (wo geprüft, mit Webadresse), außer bei `unbestaetigt`.
- Bibliografisch: `jahr`, `untertitel`, `zeitschrift`, `band`, `heft`, `seiten`, `verlag`, `ort`, `auflage`, `reihe`, `hochschule`, bei Kapiteln `in` (Objekt mit `herausgeber`, `titel`, `verlag`, `ort`).
- Kennungen und Fundorte: `doi`, `isbn`, `issn`, `urn`, `dnb_idn`, `zdb_id`, `openalex`, `pmid`, `url_verlag`, `url_frei` (nur legale freie Fassungen).
- Sonst: `hindernis_detail`, `anmerkung`.

Die Markdown-Datei wird nicht von Hand bearbeitet, sondern mit `python3 werkzeuge/baue_beschaffungsliste.py` aus der Stammdatei erzeugt (nach einer Fortschreibung mit `--stand JJJJ-MM-TT`). Das Skript prüft vorher Pflichtfelder, eindeutige Kennungen, zulässige Werte und die Form von DOI, ISBN (mit Prüfziffer) und ISSN. `--pruefen` meldet nur, ob die Markdown-Datei aktuell ist (Rückgabewert ≠ 0, wenn nicht).

## Lizenz der Inhalte

Die Wissensbasis steht unter CC BY-SA 4.0. Deshalb darf nichts hinein, was sich damit nicht verträgt: keine wörtlichen Übernahmen aus geschützten Werken über das Zitatrecht hinaus, kein Material mit Nicht-kommerziell- oder Keine-Bearbeitung-Klausel.
