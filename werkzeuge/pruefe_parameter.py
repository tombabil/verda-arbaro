#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Tom Bombadil
"""Prüft die Parametersätze der Simulation gegen die Kennzahlen der Wissensbasis.

Geprüft wird je Parameter: Schlüssel eindeutig und in snake_case, Güte gesetzt,
Kennzahl vorhanden, Wert, Spanne, Einheit, Bezugsjahr, Quelle und Status gleich
der Kennzahl (Abweichungen nur mit Begründung im Hinweis), Alternativen vorhanden.
Trägt die Kennzahl eine Reihe (Feld `reihe`, etwa eine Altersreihe der Ertragstafel),
muss der Parameter dieselbe Reihe mit derselben Einheit und demselben Bezugsalter haben.

Aufruf: python3 werkzeuge/pruefe_parameter.py [datei.json ...]
Ohne Angabe werden alle Parametersätze unter simulation/parameter/ geprüft
(ohne die Auswahllisten auswahl-*.json, aus denen werkzeuge/baue_parameter.py sie erzeugt).
Kommt ohne Zusatzpakete aus.
"""
import json
import re
import sys
from pathlib import Path

WURZEL = Path(__file__).resolve().parent.parent
ZAHLEN = WURZEL / "wissen" / "zahlen"
PARAMETER = WURZEL / "simulation" / "parameter"

GUETE = {"A", "B", "C"}
STATUS = {"belegt", "umstritten", "schaetzung", "offen", "rechenwert"}
SCHLUESSEL = re.compile(r"^[a-z][a-z0-9_]*$")
PFLICHT = ("schluessel", "einheit", "bezugsjahr", "kennzahl", "quelle", "status",
           "guete", "alternativen", "hinweis")
BEGRUENDUNG = re.compile(r"abweich|umgerechnet|gerundet", re.IGNORECASE)

fehler = []


def kennzahlen_laden():
    kz = {}
    for datei in sorted(ZAHLEN.glob("*.json")):
        try:
            for k in json.loads(datei.read_text(encoding="utf-8")):
                kz[k["id"]] = k
        except (json.JSONDecodeError, KeyError, TypeError) as e:
            fehler.append(f"{datei.name}: Kennzahlen nicht lesbar ({e})")
    return kz


def gleich(a, b):
    if isinstance(a, (int, float)) and isinstance(b, (int, float)):
        return abs(float(a) - float(b)) < 1e-9
    if isinstance(a, list) and isinstance(b, list):
        return len(a) == len(b) and all(gleich(x, y) for x, y in zip(a, b))
    return a == b


def leer(x):
    return x in (None, "")


def pruefe_parameter(ort, p, kz):
    for feld in PFLICHT:
        if feld not in p:
            fehler.append(f"{ort}: Feld '{feld}' fehlt")
    if "wert" not in p and "spanne" not in p:
        fehler.append(f"{ort}: weder 'wert' noch 'spanne'")
    if p.get("guete") not in GUETE:
        fehler.append(f"{ort}: Güte '{p.get('guete')}' ungültig (A, B oder C)")
    if p.get("status") not in STATUS:
        fehler.append(f"{ort}: Status '{p.get('status')}' ungültig")
    if "spanne" in p:
        s = p["spanne"]
        if not (isinstance(s, list) and len(s) == 2):
            fehler.append(f"{ort}: Spanne muss [von, bis] sein")
    hinweis = p.get("hinweis") or ""
    kid = p.get("kennzahl")
    if kid is None:
        if p.get("status") != "rechenwert":
            fehler.append(f"{ort}: keine Kennzahl, aber auch kein Rechenwert")
        elif not hinweis:
            fehler.append(f"{ort}: Rechenwert ohne Hinweis")
        if p.get("guete") == "A":
            fehler.append(f"{ort}: Rechenwert kann nicht Güte A haben")
        return
    k = kz.get(kid)
    if k is None:
        fehler.append(f"{ort}: Kennzahl '{kid}' gibt es nicht")
        return
    begruendet = bool(BEGRUENDUNG.search(hinweis))
    for feld in ("wert", "spanne", "einheit"):
        if feld in p or not leer(k.get(feld)):
            if not gleich(p.get(feld), k.get(feld)) and not begruendet:
                fehler.append(f"{ort}: {feld} {p.get(feld)!r} weicht von Kennzahl {kid} ({k.get(feld)!r}) ab")
    bj_p, bj_k = p.get("bezugsjahr"), k.get("bezugsjahr")
    if not (leer(bj_p) and leer(bj_k)) and not gleich(bj_p, bj_k) and not begruendet:
        fehler.append(f"{ort}: Bezugsjahr {bj_p!r} weicht von Kennzahl {kid} ({bj_k!r}) ab")
    if p.get("quelle") != k.get("quelle"):
        fehler.append(f"{ort}: Quelle {p.get('quelle')!r} passt nicht zu Kennzahl {kid} ({k.get('quelle')!r})")
    if p.get("status") != k.get("status"):
        fehler.append(f"{ort}: Status {p.get('status')!r} passt nicht zu Kennzahl {kid} ({k.get('status')!r})")
    if p.get("guete") == "A" and k.get("status") != "belegt":
        fehler.append(f"{ort}: Güte A verlangt Status belegt")
    if p.get("guete") == "A" and "thüringen" not in (k.get("geltung") or "").lower():
        fehler.append(f"{ort}: Güte A verlangt einen Thüringer Wert")
    if p.get("guete") == "A" and "am original geprüft" not in hinweis.lower():
        fehler.append(f"{ort}: Güte A ohne Vermerk der Prüfung am Original")
    if p.get("guete") != "C" and k.get("status") in {"schaetzung", "umstritten", "offen"}:
        fehler.append(f"{ort}: Status {k.get('status')} verlangt Güte C")
    for feld in ("reihe", "reihe_einheit", "bezugsalter"):
        if feld in p or k.get(feld) is not None:
            if not gleich(p.get(feld), k.get(feld)):
                fehler.append(f"{ort}: {feld} weicht von Kennzahl {kid} ab")
    r = p.get("reihe")
    if r is not None and not (isinstance(r, list) and all(isinstance(x, list) and len(x) == 2 for x in r)):
        fehler.append(f"{ort}: Reihe muss eine Liste von Paaren [x, Wert] sein")
    alt = p.get("alternativen")
    if not isinstance(alt, list):
        fehler.append(f"{ort}: 'alternativen' muss eine Liste sein")
    else:
        for a in alt:
            if a not in kz:
                fehler.append(f"{ort}: Alternative '{a}' gibt es nicht")
            if a == kid:
                fehler.append(f"{ort}: Alternative gleich der gewählten Kennzahl")


def pruefe_datei(datei, kz):
    try:
        daten = json.loads(datei.read_text(encoding="utf-8"))
    except json.JSONDecodeError as e:
        fehler.append(f"{datei.name}: kein gültiges JSON ({e})")
        return 0
    bloecke = daten.get("bloecke")
    if not isinstance(bloecke, dict) or not bloecke:
        fehler.append(f"{datei.name}: 'bloecke' fehlt oder ist leer")
        return 0
    gesehen = {}
    anzahl = 0
    for bname, block in bloecke.items():
        for i, p in enumerate(block.get("parameter", [])):
            anzahl += 1
            s = p.get("schluessel", "")
            ort = f"{datei.name}:{bname}:{s or i}"
            if not SCHLUESSEL.match(s or ""):
                fehler.append(f"{ort}: Schlüssel '{s}' nicht in snake_case")
            if s in gesehen:
                fehler.append(f"{ort}: Schlüssel doppelt (auch in {gesehen[s]})")
            gesehen[s] = bname
            pruefe_parameter(ort, p, kz)
    return anzahl


def main():
    kz = kennzahlen_laden()
    dateien = [Path(a) for a in sys.argv[1:]] or sorted(
        d for d in PARAMETER.glob("*.json") if not d.name.startswith("auswahl"))
    if not dateien:
        fehler.append("keine Parameterdatei gefunden")
    anzahl = sum(pruefe_datei(d, kz) for d in dateien)
    for f in fehler:
        print(f"FEHLER: {f}")
    print(f"{len(dateien)} Datei(en), {anzahl} Parameter, {len(kz)} Kennzahlen, {len(fehler)} Fehler")
    return 1 if fehler else 0


if __name__ == "__main__":
    sys.exit(main())
