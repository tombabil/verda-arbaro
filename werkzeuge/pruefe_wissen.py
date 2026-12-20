#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Tom Bombadil
"""Prüft die Wissensbasis: Form der Einträge, Quellenbezug, Lizenzen, Kennzahlen.

Aufruf: python3 werkzeuge/pruefe_wissen.py [--warnungen-als-fehler]
Kommt ohne Zusatzpakete aus.
"""
import json
import re
import sys
from pathlib import Path

WURZEL = Path(__file__).resolve().parent.parent
WISSEN = WURZEL / "wissen"
QUELLEN = WURZEL / "quellen"

STATUS = {"belegt", "umstritten", "schaetzung", "offen"}
ARTEN = {"fachartikel", "bericht", "statistik", "gesetz", "amtlich", "buch",
         "verband", "praxis", "presse", "video", "website"}
ZUGANG = {"frei", "bezahlschranke", "nur-gedruckt"}
LIZENZEN_FREI = {"gemeinfrei", "cc0", "cc-by", "cc-by-sa", "dl-de-by-2.0", "dl-de-zero-2.0"}
LIZENZEN = LIZENZEN_FREI | {"cc-by-nc", "cc-by-nd", "cc-by-nc-nd", "cc-by-nc-sa", "mit", "apache-2.0",
                            "urheberrechtlich-geschuetzt", "unbekannt"}
UEBERNAHME = {"woertlich-erlaubt", "nur-zusammenfassung"}
VERLAESSLICHKEIT = {"hoch", "mittel", "niedrig"}
OHNE_KOPF = {"README.md", "nachrecherche.md"}
DATUM = re.compile(r"^\d{4}-\d{2}-\d{2}$")
KENNUNG = re.compile(r"^[a-z0-9][a-z0-9-]*$")

fehler = []
warnungen = []


def kopf_lesen(pfad):
    """Liest den Kopf zwischen den ---‑Zeilen. Unterstützt 'schluessel: wert' und '[a, b]'."""
    text = pfad.read_text(encoding="utf-8")
    if not text.startswith("---\n"):
        return None, text
    ende = text.find("\n---", 4)
    if ende == -1:
        return None, text
    kopf = {}
    for zeile in text[4:ende].splitlines():
        if not zeile.strip() or zeile.lstrip().startswith("#"):
            continue
        if ":" not in zeile:
            fehler.append(f"{pfad.relative_to(WURZEL)}: Kopfzeile ohne Doppelpunkt: {zeile!r}")
            continue
        schluessel, wert = zeile.split(":", 1)
        wert = wert.strip()
        if wert.startswith("[") and wert.endswith("]"):
            wert = [w.strip().strip("'\"") for w in wert[1:-1].split(",") if w.strip()]
        else:
            wert = wert.strip("'\"")
        kopf[schluessel.strip()] = wert
    return kopf, text[ende + 4:]


def pruefe_feld(pfad, kopf, feld, erlaubt=None, muster=None):
    rel = pfad.relative_to(WURZEL)
    wert = kopf.get(feld)
    if wert in (None, "", []):
        fehler.append(f"{rel}: Feld '{feld}' fehlt")
        return
    if erlaubt and wert not in erlaubt:
        fehler.append(f"{rel}: Feld '{feld}' hat unzulässigen Wert {wert!r}")
    if muster and not muster.match(str(wert)):
        fehler.append(f"{rel}: Feld '{feld}' hat falsche Form: {wert!r}")


def pruefe_quellen():
    kennungen = {}
    if not QUELLEN.exists():
        return kennungen
    for pfad in sorted(QUELLEN.glob("*.md")):
        if pfad.name == "README.md":
            continue
        rel = pfad.relative_to(WURZEL)
        kopf, rumpf = kopf_lesen(pfad)
        if kopf is None:
            fehler.append(f"{rel}: Kopf fehlt")
            continue
        for feld in ("titel", "autoren", "jahr"):
            pruefe_feld(pfad, kopf, feld)
        pruefe_feld(pfad, kopf, "id", muster=KENNUNG)
        pruefe_feld(pfad, kopf, "art", erlaubt=ARTEN)
        pruefe_feld(pfad, kopf, "zugang", erlaubt=ZUGANG)
        pruefe_feld(pfad, kopf, "lizenz", erlaubt=LIZENZEN)
        pruefe_feld(pfad, kopf, "uebernahme", erlaubt=UEBERNAHME)
        pruefe_feld(pfad, kopf, "verlaesslichkeit", erlaubt=VERLAESSLICHKEIT)
        pruefe_feld(pfad, kopf, "abgerufen", muster=DATUM)
        if kopf.get("zugang") != "nur-gedruckt" and not str(kopf.get("url", "")).startswith("http"):
            fehler.append(f"{rel}: Feld 'url' fehlt oder ist keine Webadresse")
        if kopf.get("id") and kopf["id"] != pfad.stem:
            fehler.append(f"{rel}: Kennung {kopf['id']!r} passt nicht zum Dateinamen")
        if kopf.get("uebernahme") == "woertlich-erlaubt" and kopf.get("lizenz") not in LIZENZEN_FREI:
            fehler.append(f"{rel}: wörtliche Übernahme bei Lizenz {kopf.get('lizenz')!r} nicht zulässig")
        if len(rumpf.strip()) < 80:
            warnungen.append(f"{rel}: Steckbrief hat kaum Inhalt")
        kennungen[pfad.stem] = kopf
    return kennungen


def pruefe_eintraege(kennungen):
    benutzt = set()
    for pfad in sorted(WISSEN.rglob("*.md")):
        if pfad.name in OHNE_KOPF:
            continue
        rel = pfad.relative_to(WURZEL)
        kopf, rumpf = kopf_lesen(pfad)
        if kopf is None:
            fehler.append(f"{rel}: Kopf fehlt")
            continue
        for feld in ("titel", "thema", "geltung"):
            pruefe_feld(pfad, kopf, feld)
        pruefe_feld(pfad, kopf, "status", erlaubt=STATUS)
        pruefe_feld(pfad, kopf, "stand", muster=DATUM)
        quellen = kopf.get("quellen", [])
        if not isinstance(quellen, list):
            fehler.append(f"{rel}: Feld 'quellen' muss eine Liste sein")
            quellen = []
        if not quellen and kopf.get("status") != "offen":
            fehler.append(f"{rel}: Eintrag ohne Quellen (nur bei Status 'offen' erlaubt)")
        for q in quellen:
            benutzt.add(q)
            if q not in kennungen:
                fehler.append(f"{rel}: Quelle {q!r} hat keinen Steckbrief in quellen/")
        if kopf.get("status") == "belegt" and quellen:
            if not any(kennungen.get(q, {}).get("verlaesslichkeit") in ("hoch", "mittel") for q in quellen):
                fehler.append(f"{rel}: Status 'belegt', aber keine Quelle mit hoher oder mittlerer Verlässlichkeit")
        for bezug in re.findall(r"\[([a-z0-9][a-z0-9-]{3,})(?:,[^\]]*)?\]", rumpf):
            if bezug in kennungen:
                benutzt.add(bezug)
            elif re.search(r"-\d{4}", bezug):
                fehler.append(f"{rel}: Quellenverweis [{bezug}] ohne Steckbrief")
    return benutzt


def pruefe_zahlen(kennungen):
    benutzt = set()
    ordner = WISSEN / "zahlen"
    if not ordner.exists():
        return benutzt
    alle = {}
    for pfad in sorted(ordner.glob("*.json")):
        rel = pfad.relative_to(WURZEL)
        try:
            daten = json.loads(pfad.read_text(encoding="utf-8"))
        except json.JSONDecodeError as e:
            fehler.append(f"{rel}: kein gültiges JSON ({e})")
            continue
        if not isinstance(daten, list):
            fehler.append(f"{rel}: Inhalt muss eine Liste sein")
            continue
        for i, z in enumerate(daten):
            ort = f"{rel}[{i}]"
            if not isinstance(z, dict):
                fehler.append(f"{ort}: Eintrag ist kein Objekt")
                continue
            kennung = z.get("id")
            if not kennung or not KENNUNG.match(str(kennung)):
                fehler.append(f"{ort}: 'id' fehlt oder hat falsche Form")
            elif kennung in alle:
                fehler.append(f"{ort}: Kennung {kennung!r} doppelt (auch in {alle[kennung]})")
            else:
                alle[kennung] = ort
            for feld in ("groesse", "einheit", "geltung", "quelle", "fundstelle"):
                if z.get(feld) in (None, ""):
                    fehler.append(f"{ort} ({kennung}): Feld '{feld}' fehlt")
            if z.get("status") not in STATUS:
                fehler.append(f"{ort} ({kennung}): 'status' fehlt oder unzulässig")
            if z.get("wert") is None and not z.get("spanne"):
                fehler.append(f"{ort} ({kennung}): weder 'wert' noch 'spanne'")
            spanne = z.get("spanne")
            if spanne is not None and not (isinstance(spanne, list) and len(spanne) == 2):
                fehler.append(f"{ort} ({kennung}): 'spanne' muss [von, bis] sein")
            q = z.get("quelle")
            if q:
                benutzt.add(q)
                if q not in kennungen:
                    fehler.append(f"{ort} ({kennung}): Quelle {q!r} hat keinen Steckbrief")
    return benutzt


def main():
    kennungen = pruefe_quellen()
    benutzt = pruefe_eintraege(kennungen) | pruefe_zahlen(kennungen)
    for q in sorted(set(kennungen) - benutzt):
        warnungen.append(f"quellen/{q}.md: Steckbrief wird von keinem Eintrag benutzt")
    for w in warnungen:
        print(f"Warnung: {w}")
    for f in fehler:
        print(f"FEHLER:  {f}")
    eintraege = sum(1 for p in WISSEN.rglob("*.md") if p.name not in OHNE_KOPF)
    print(f"\n{eintraege} Einträge, {len(kennungen)} Quellen, "
          f"{len(fehler)} Fehler, {len(warnungen)} Warnungen")
    streng = "--warnungen-als-fehler" in sys.argv
    return 1 if fehler or (streng and warnungen) else 0


if __name__ == "__main__":
    sys.exit(main())
