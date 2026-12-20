#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Tom Bombadil
"""Erzeugt die Beschaffungsliste (Markdown) aus ihrer maschinenlesbaren Fassung.

Stammdatei ist wissen/beschaffungsliste.json: eine Liste von Objekten, genau ein
Werk je Objekt (Felder siehe FELDER unten und wissen/README.md). Daraus wird
wissen/beschaffungsliste.md geschrieben: Kopf, Einleitung, Zählung, Legende,
Vorrang, Themenabschnitte und „Frei, aber nicht automatisch abrufbar“.

Vor dem Schreiben wird geprüft: Pflichtfelder, eindeutige Kennungen, zulässige
Werte, keine unbekannten Felder, Form von DOI, ISBN (samt Prüfziffer), ISSN und
Webadressen. Gleiche Eingaben ergeben byte-gleiche Ausgabe. Das Datum im Kopf
(`stand`) wird aus der vorhandenen Markdown-Datei übernommen, wenn nicht mit
--stand ein neues angegeben wird.

Aufruf: python3 werkzeuge/baue_beschaffungsliste.py [--pruefen] [--stand JJJJ-MM-TT]
  --pruefen  nichts schreiben, nur melden, ob die Markdown-Datei aktuell ist
             (Rückgabewert 1, wenn nicht, oder wenn die Stammdatei Fehler hat)
  --stand    Datum für Kopf und Einleitung setzen (nach einer Fortschreibung)
Kommt ohne Zusatzpakete aus.
"""
import json
import re
import sys
from collections import Counter
from pathlib import Path

WURZEL = Path(__file__).resolve().parent.parent
STAMM = WURZEL / "wissen" / "beschaffungsliste.json"
ZIEL = WURZEL / "wissen" / "beschaffungsliste.md"

ABSCHNITTE = {
    "waldbau": "Waldbau, Dauerwald und Plenterwald",
    "wachstum-standort": "Wachstum, Ertrag, Standort und Relief",
    "boden-wasser": "Boden, Wasser und Kohlenstoff",
    "stoerungen": "Störungen: Käfer, Sturm, Dürre, Klima",
    "wild-jagd": "Wild, Jagd, Verbiss und Schäle",
    "wildarten": "Wolf, Luchs, Muffelwild und weitere Wildarten",
    "voegel-klang": "Vögel, Klanglandschaft und akustisches Monitoring",
    "arten-naturschutz": "Arten, Totholz, Naturschutz und Rewilding",
    "recht-betrieb": "Recht, Betrieb, Ökonomie und Holzernte",
    "amtlich-thueringen": "Amtliche Dokumente, Daten und Landesrecht",
}
TYPEN = {"zeitschriftenartikel", "buch", "buchkapitel", "dissertation", "bericht",
         "amtlich", "datensatz", "sonstiges"}
HINDERNISSE = {
    "bezahlschranke": "Bezahlschranke",
    "nur-gedruckt": "nur gedruckt",
    "frei-von-hand": "frei, von Hand abrufbar",
    "nicht-veroeffentlicht": "nicht veröffentlicht",
    "unbekannt": "Zugang ungeklärt",
}
NACHWEIS = {
    "verifiziert": "verifiziert",
    "teilweise": "teilweise bestätigt",
    "unbestaetigt": "unbestätigt",
}
PFLICHT = ("id", "abschnitt", "vorrang", "titel", "typ", "sprache", "hindernis",
           "wofuer", "suchhilfe", "nachweis")
TEXTFELDER = {"id", "abschnitt", "titel", "untertitel", "typ", "zeitschrift", "band", "heft",
              "seiten", "verlag", "ort", "auflage", "reihe", "hochschule", "koerperschaft",
              "doi", "isbn", "issn", "urn", "url_verlag", "url_frei", "dnb_idn", "zdb_id",
              "openalex", "pmid", "sprache", "hindernis", "hindernis_detail", "wofuer",
              "suchhilfe", "nachweis", "nachweis_quelle", "anmerkung"}
LISTENFELDER = {"autoren", "herausgeber"}
FELDER = TEXTFELDER | LISTENFELDER | {"vorrang", "jahr", "in"}
IN_FELDER = {"herausgeber", "titel", "verlag", "ort", "auflage", "reihe"}

KENNUNG = re.compile(r"^[a-z0-9][a-z0-9-]*$")
DOI = re.compile(r"^10\.\d{4,9}/\S+$")
ISSN = re.compile(r"^\d{4}-\d{3}[\dX]$")
DATUM = re.compile(r"^\d{4}-\d{2}-\d{2}$")
SPRACHE = re.compile(r"^[a-z]{2,3}$")

fehler = []


def isbn_gueltig(wert):
    z = wert.replace("-", "").replace(" ", "").upper()
    if len(z) == 13 and z.isdigit():
        s = sum(int(c) * (1 if i % 2 == 0 else 3) for i, c in enumerate(z[:12]))
        return (10 - s % 10) % 10 == int(z[12])
    if len(z) == 10 and z[:9].isdigit() and (z[9].isdigit() or z[9] == "X"):
        s = sum(int(c) * (10 - i) for i, c in enumerate(z[:9]))
        p = 10 if z[9] == "X" else int(z[9])
        return (s + p) % 11 == 0
    return False


def pruefe(werke):
    if not isinstance(werke, list):
        fehler.append("Stammdatei: Inhalt muss eine Liste sein")
        return []
    gesehen = {}
    dois = {}
    gut = []
    for i, w in enumerate(werke):
        ort = f"[{i}]"
        if not isinstance(w, dict):
            fehler.append(f"{ort}: Eintrag ist kein Objekt")
            continue
        ort = f"[{i}] {w.get('id', '?')}"
        for feld in PFLICHT:
            if w.get(feld) in (None, "", []):
                fehler.append(f"{ort}: Pflichtfeld '{feld}' fehlt")
        for feld, wert in w.items():
            if feld not in FELDER:
                fehler.append(f"{ort}: unbekanntes Feld '{feld}'")
            elif feld in TEXTFELDER and wert is not None and (not isinstance(wert, str) or not wert.strip()):
                fehler.append(f"{ort}: Feld '{feld}' muss eine nicht leere Zeichenfolge sein")
            elif feld in LISTENFELDER and wert is not None and (
                    not isinstance(wert, list) or not all(isinstance(a, str) and a.strip() for a in wert)):
                fehler.append(f"{ort}: Feld '{feld}' muss eine Liste von Namen sein")
        kennung = w.get("id")
        if isinstance(kennung, str):
            if not KENNUNG.match(kennung):
                fehler.append(f"{ort}: 'id' hat falsche Form")
            elif kennung in gesehen:
                fehler.append(f"{ort}: Kennung doppelt (auch {gesehen[kennung]})")
            else:
                gesehen[kennung] = f"[{i}]"
        if w.get("abschnitt") not in ABSCHNITTE:
            fehler.append(f"{ort}: unzulässiger Abschnitt {w.get('abschnitt')!r}")
        if not isinstance(w.get("vorrang"), bool):
            fehler.append(f"{ort}: 'vorrang' muss true oder false sein")
        if w.get("typ") not in TYPEN:
            fehler.append(f"{ort}: unzulässiger Typ {w.get('typ')!r}")
        if w.get("hindernis") not in HINDERNISSE:
            fehler.append(f"{ort}: unzulässiges Hindernis {w.get('hindernis')!r}")
        if w.get("nachweis") not in NACHWEIS:
            fehler.append(f"{ort}: unzulässiger Nachweis {w.get('nachweis')!r}")
        elif w["nachweis"] != "unbestaetigt" and not w.get("nachweis_quelle"):
            fehler.append(f"{ort}: 'nachweis_quelle' fehlt")
        if w.get("sprache") and not SPRACHE.match(str(w["sprache"])):
            fehler.append(f"{ort}: 'sprache' hat falsche Form")
        jahr = w.get("jahr")
        if jahr is not None and not (isinstance(jahr, int) and 1700 <= jahr <= 2100):
            fehler.append(f"{ort}: 'jahr' muss eine Jahreszahl oder null sein")
        if not (w.get("autoren") or w.get("herausgeber") or w.get("koerperschaft")) \
                and w.get("nachweis") != "unbestaetigt":
            fehler.append(f"{ort}: weder 'autoren' noch 'herausgeber' noch 'koerperschaft'")
        doi = w.get("doi")
        if isinstance(doi, str):
            if not DOI.match(doi):
                fehler.append(f"{ort}: DOI hat falsche Form: {doi!r}")
            elif doi.lower() in dois:
                fehler.append(f"{ort}: DOI doppelt (auch {dois[doi.lower()]})")
            else:
                dois[doi.lower()] = ort
        isbn = w.get("isbn")
        if isinstance(isbn, str) and not isbn_gueltig(isbn):
            fehler.append(f"{ort}: ISBN ungültig (Form oder Prüfziffer): {isbn!r}")
        issn = w.get("issn")
        if isinstance(issn, str) and not ISSN.match(issn):
            fehler.append(f"{ort}: ISSN hat falsche Form: {issn!r}")
        for feld in ("url_verlag", "url_frei"):
            if isinstance(w.get(feld), str) and not w[feld].startswith(("http://", "https://")):
                fehler.append(f"{ort}: '{feld}' ist keine Webadresse")
        if w.get("typ") == "buchkapitel" and not isinstance(w.get("in"), dict):
            fehler.append(f"{ort}: Buchkapitel ohne 'in'")
        if "in" in w and w["in"] is not None:
            if not isinstance(w["in"], dict) or not w["in"].get("titel"):
                fehler.append(f"{ort}: 'in' muss ein Objekt mit 'titel' sein")
            else:
                for k in w["in"]:
                    if k not in IN_FELDER:
                        fehler.append(f"{ort}: unbekanntes Feld 'in.{k}'")
        gut.append(w)
    return gut


def namen(liste):
    return "; ".join(liste)


def punkt(text):
    text = text.rstrip()
    return text if text.endswith((".", "?", "!", "…")) else text + "."


def zitat(w):
    """Vollständige Zitierzeile ohne Kennungen."""
    if w.get("autoren"):
        wer = namen(w["autoren"])
    elif w.get("herausgeber"):
        wer = namen(w["herausgeber"]) + " (Hrsg.)"
    else:
        wer = w.get("koerperschaft") or "N. N."
    jahr = w.get("jahr") or "o. J."
    titel = w["titel"]
    if w.get("untertitel"):
        titel = f"{titel.rstrip()}: {w['untertitel']}"
    teile = [f"**{wer} ({jahr}):** {punkt(titel)}"]
    if w.get("autoren") and w.get("herausgeber") and w["typ"] != "buchkapitel":
        teile.append(f"Hrsg. von {namen(w['herausgeber'])}.")
    if w.get("koerperschaft") and (w.get("autoren") or w.get("herausgeber")):
        teile.append(punkt(w["koerperschaft"]))
    typ = w["typ"]
    if typ == "zeitschriftenartikel" and w.get("zeitschrift"):
        z = f"*{w['zeitschrift']}*"
        if w.get("band"):
            z += f" {w['band']}"
        if w.get("heft"):
            z += f"({w['heft']})" if w.get("band") else f", Heft {w['heft']}"
        if w.get("seiten"):
            z += f": {w['seiten']}"
        teile.append(punkt(z))
    else:
        if typ == "buchkapitel" and w.get("in"):
            b = w["in"]
            z = "In: "
            if b.get("herausgeber"):
                z += f"{namen(b['herausgeber'])} (Hrsg.): "
            z += f"*{b['titel']}*"
            if b.get("auflage"):
                z += f", {b['auflage']}"
            ov = ", ".join(x for x in (b.get("ort"), b.get("verlag")) if x)
            if ov:
                z += f". {ov}"
            if b.get("reihe"):
                z += f" ({b['reihe']})"
            if w.get("seiten"):
                z += f", S. {w['seiten']}"
            teile.append(punkt(z))
        else:
            if typ == "dissertation":
                teile.append(punkt("Dissertation" + (f", {w['hochschule']}" if w.get("hochschule") else "")))
            if w.get("zeitschrift"):
                z = w["zeitschrift"] + (f" {w['band']}" if w.get("band") else "") + \
                    (f"({w['heft']})" if w.get("heft") else "")
                teile.append(punkt(z))
            if w.get("auflage"):
                teile.append(punkt(w["auflage"]))
            ov = ": ".join(x for x in (w.get("ort"), w.get("verlag")) if x)
            if ov:
                teile.append(punkt(ov))
            if w.get("reihe"):
                teile.append(f"({w['reihe']}).")
            if w.get("seiten"):
                teile.append(punkt(f"S. {w['seiten']}" if w["seiten"][:1].isdigit() else w["seiten"]))
    return " ".join(teile)


def kennungen(w):
    k = []
    if w.get("doi"):
        text = w["doi"].replace("[", "\\[").replace("]", "\\]")
        k.append(f"DOI [{text}](<https://doi.org/{w['doi']}>)")
    if w.get("isbn"):
        k.append(f"ISBN {w['isbn']}")
    if w.get("issn"):
        k.append(f"ISSN {w['issn']}")
    if w.get("urn"):
        k.append(f"URN {w['urn']}")
    if w.get("dnb_idn"):
        k.append(f"DNB <https://d-nb.info/{w['dnb_idn']}>")
    if w.get("zdb_id"):
        k.append(f"ZDB {w['zdb_id']}")
    if w.get("pmid"):
        k.append(f"PMID {w['pmid']}")
    if w.get("url_verlag"):
        k.append(f"Fundort <{w['url_verlag']}>")
    if w.get("url_frei"):
        k.append(f"freie Fassung <{w['url_frei']}>")
    return k


def eintrag(w):
    zeilen = [f"- {zitat(w)}"]
    k = kennungen(w)
    if k:
        zeilen.append("  " + " · ".join(k))
    h = HINDERNISSE[w["hindernis"]]
    if w.get("hindernis_detail"):
        h += f" ({w['hindernis_detail']})"
    zeilen.append(f"  Hindernis: {h}. Wofür: {punkt(w['wofuer'])}")
    n = f"  Nachweis: {NACHWEIS[w['nachweis']]}"
    if w.get("nachweis_quelle"):
        n += f" – {w['nachweis_quelle']}"
    zeilen.append(punkt(n))
    if w.get("anmerkung"):
        zeilen.append(f"  Anmerkung: {punkt(w['anmerkung'])}")
    zeilen.append(f"  Suche: `{w['suchhilfe'].replace('`', '')}` · Kennung: `{w['id']}`")
    return "\n".join(zeilen)


def sortierschluessel(w):
    erst = (w.get("autoren") or w.get("herausgeber") or [w.get("koerperschaft") or "N. N."])[0]
    return (erst.casefold(), w.get("jahr") or 0, w["id"])


def gruppe(werke, mit_unterabschnitten, ebene="###"):
    aus = []
    if mit_unterabschnitten:
        for schluessel, name in ABSCHNITTE.items():
            teil = sorted((w for w in werke if w["abschnitt"] == schluessel), key=sortierschluessel)
            if teil:
                aus.append(f"{ebene} {name}\n")
                aus.extend(eintrag(w) for w in teil)
                aus.append("")
    else:
        aus.extend(eintrag(w) for w in sorted(werke, key=sortierschluessel))
        aus.append("")
    return aus


def zaehlung(werke):
    n = len(werke)
    zeilen = [f"**Werke gesamt: {n}**, davon {sum(1 for w in werke if w['vorrang'])} mit Vorrang; "
              f"{sum(1 for w in werke if w.get('doi'))} mit DOI, "
              f"{sum(1 for w in werke if w.get('isbn'))} mit ISBN, "
              f"{sum(1 for w in werke if w.get('url_frei'))} mit freier Fassung.", ""]
    zeilen += ["| Abschnitt | Werke | davon Vorrang |", "|---|---:|---:|"]
    for schluessel, name in ABSCHNITTE.items():
        teil = [w for w in werke if w["abschnitt"] == schluessel]
        if teil:
            zeilen.append(f"| {name} | {len(teil)} | {sum(1 for w in teil if w['vorrang'])} |")
    zeilen += ["", "| Nachweis | Werke |", "|---|---:|"]
    nz = Counter(w["nachweis"] for w in werke)
    for k, name in NACHWEIS.items():
        zeilen.append(f"| {name} | {nz.get(k, 0)} |")
    zeilen += ["", "| Hindernis | Werke |", "|---|---:|"]
    hz = Counter(w["hindernis"] for w in werke)
    for k, name in HINDERNISSE.items():
        zeilen.append(f"| {name} | {hz.get(k, 0)} |")
    zeilen += ["", "| Typ | Werke |", "|---|---:|"]
    tz = Counter(w["typ"] for w in werke)
    for k in sorted(TYPEN):
        if tz.get(k):
            zeilen.append(f"| {k} | {tz[k]} |")
    return zeilen


def datum_deutsch(stand):
    j, m, t = stand.split("-")
    return f"{int(t)}.{int(m)}.{j}"


def erzeuge(werke, stand):
    vorrang = [w for w in werke if w["vorrang"]]
    frei = [w for w in werke if not w["vorrang"] and w["hindernis"] == "frei-von-hand"]
    rest = [w for w in werke if not w["vorrang"] and w["hindernis"] != "frei-von-hand"]
    aus = [
        "---",
        "titel: Beschaffungsliste – Literatur, die dem Projekt noch fehlt",
        "thema: beschaffungsliste",
        "status: offen",
        f"stand: {stand}",
        "geltung: Deutschland, Schwerpunkt Thüringen",
        "quellen: []",
        "---",
        "",
        "# Beschaffungsliste",
        "",
        "Diese Liste nennt alle Werke, die für die Wissensbasis gebraucht werden, dem Projekt aber "
        "noch nicht im Volltext vorliegen. Sie ist als Arbeitsliste für die Beschaffung gedacht: über "
        "Bibliothek, Fernleihe, Buchhandel oder einen Abruf von Hand. Je Eintrag steht genau ein Werk.",
        "",
        "**Maschinenlesbare Fassung.** Stammdatei ist `wissen/beschaffungsliste.json` (eine Liste von "
        "Objekten, ein Werk je Objekt, mit Autoren, Titel, Fundstelle, DOI, ISBN, Webadressen, Hindernis, "
        "Suchzeichenfolge und Nachweisstatus). Diese Seite wird daraus mit "
        "`werkzeuge/baue_beschaffungsliste.py` erzeugt und nicht von Hand bearbeitet.",
        "",
        "**Regel.** Die Liste wird nach jeder Recherche fortgeschrieben. Neue Lücken kommen hinzu; "
        "beschaffte und ausgewertete Werke werden gestrichen und erhalten einen Quellensteckbrief unter "
        "`quellen/`. Inhaltliche offene Fragen stehen weiter in `nachrecherche.md`; hier steht nur, was "
        "zu beschaffen ist.",
        "",
        f"**Stand:** {datum_deutsch(stand)}.",
        "",
        "## Zählung",
        "",
    ]
    aus += zaehlung(werke)
    aus += [
        "",
        "## Legende",
        "",
        "Jeder Eintrag nennt die vollständige Zitierangabe, darunter die Kennungen (DOI, ISBN, ISSN, "
        "DNB-Katalog, Fundort, freie Fassung), das Hindernis, den Zweck, den Nachweisstatus, gegebenenfalls "
        "eine Anmerkung, eine fertige Suchzeichenfolge und die Kennung in der Stammdatei.",
        "",
        "**Hindernisse**",
        "",
        "- **Bezahlschranke** – Fachartikel oder Verlagswerk, online nur gegen Entgelt oder über eine Bibliothekslizenz.",
        "- **nur gedruckt** – Buch, Heft oder graue Literatur ohne Online-Fassung.",
        "- **frei, von Hand abrufbar** – frei zugänglich, aber hinter einer Zugangsprüfung (Captcha, "
        "Bot-Schutz) oder zeitweise nicht erreichbar; ein Abruf im Browser sollte genügen.",
        "- **nicht veröffentlicht** – internes oder nur auf Anfrage erhältliches Dokument.",
        "- **Zugang ungeklärt** – Werk oder Bezugsweg noch nicht ermittelt.",
        "",
        "**Nachweis**",
        "",
        "- **verifiziert** – Titel, Autoren, Jahr und Fundstelle an verlässlicher Stelle bestätigt "
        "(Crossref, Deutsche Nationalbibliothek, Verlag, Inhaltsverzeichnis, Behördenseite).",
        "- **teilweise bestätigt** – das Werk ist nachgewiesen, einzelne Angaben (Heft, Seiten, Auflage, "
        "genaue Zuordnung) sind noch offen.",
        "- **unbestätigt** – nicht nachgewiesen; die Angabe stammt aus zweiter Hand und ist vor der Bestellung zu prüfen.",
        "",
    ]
    nr = 1
    if vorrang:
        aus += [f"## {nr}. Vorrang", "",
                "Diese Werke bringen für die erste Thüringer Fassung den größten Nutzen. Sie stehen weiter "
                "unten nicht noch einmal.", ""]
        aus += gruppe(vorrang, True)
        nr += 1
    for schluessel, name in ABSCHNITTE.items():
        teil = [w for w in rest if w["abschnitt"] == schluessel]
        if teil:
            aus += [f"## {nr}. {name}", ""]
            aus += gruppe(teil, False)
            nr += 1
    if frei:
        aus += [f"## {nr}. Frei, aber nicht automatisch abrufbar", "",
                "Diese Werke und Dokumente sind öffentlich, liegen aber hinter einer Zugangsprüfung oder "
                "waren nicht erreichbar. Ein Abruf im Browser sollte genügen.", ""]
        aus += gruppe(frei, True)
    while aus and aus[-1] == "":
        aus.pop()
    return "\n".join(aus) + "\n"


def stand_lesen():
    if ZIEL.exists():
        m = re.search(r"^stand: (\d{4}-\d{2}-\d{2})$", ZIEL.read_text(encoding="utf-8"), re.M)
        if m:
            return m.group(1)
    return None


def main():
    args = sys.argv[1:]
    pruefen = "--pruefen" in args
    stand = None
    if "--stand" in args:
        i = args.index("--stand")
        stand = args[i + 1] if i + 1 < len(args) else ""
        if not DATUM.match(stand):
            print("FEHLER:  --stand braucht ein Datum JJJJ-MM-TT")
            return 2
    stand = stand or stand_lesen()
    if not stand:
        print("FEHLER:  kein Stand bekannt; bitte --stand JJJJ-MM-TT angeben")
        return 2
    try:
        werke = json.loads(STAMM.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as e:
        print(f"FEHLER:  {STAMM.relative_to(WURZEL)} nicht lesbar ({e})")
        return 1
    werke = pruefe(werke)
    for f in fehler:
        print(f"FEHLER:  {f}")
    if fehler:
        print(f"\n{len(fehler)} Fehler in {STAMM.relative_to(WURZEL)}; nichts geschrieben")
        return 1
    text = erzeuge(werke, stand)
    rel = ZIEL.relative_to(WURZEL)
    alt = ZIEL.read_text(encoding="utf-8") if ZIEL.exists() else None
    if pruefen:
        if alt == text:
            print(f"{rel} ist aktuell ({len(werke)} Werke)")
            return 0
        print(f"{rel} ist nicht aktuell; bitte werkzeuge/baue_beschaffungsliste.py ausführen")
        return 1
    if alt != text:
        ZIEL.write_text(text, encoding="utf-8")
        print(f"{rel} geschrieben ({len(werke)} Werke)")
    else:
        print(f"{rel} unverändert ({len(werke)} Werke)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
