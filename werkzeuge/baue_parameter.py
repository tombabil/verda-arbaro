#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Tom Bombadil
"""Erzeugt den Parametersatz der Simulation aus der Auswahlliste und den Kennzahlen.

Die Auswahlliste (simulation/parameter/auswahl-thueringen.json) legt je Parameter
Schlüssel, Kennzahl, Alternativen, Güte und Hinweis fest. Wert, Spanne, Einheit,
Bezugsjahr, Quelle, Status und gegebenenfalls die Reihe (Feld `reihe`) werden
unverändert aus der Kennzahl in wissen/zahlen/ übernommen. Abweichungen sind nur
über das Feld `abweichend` möglich und brauchen eine Begründung im Hinweis.
Rechenwerte (ohne Kennzahl) stehen mit Wert und Einheit in der Auswahlliste.

Vor dem Schreiben wird geprüft: Kennzahlen und Alternativen vorhanden, Schlüssel
eindeutig, Güte passt zu Status und Geltung (C bei Schätzung, umstritten, offen;
A nur für belegte Thüringer Werte mit Vermerk der Prüfung am Original).
Gleiche Eingaben ergeben byte-gleiche Ausgabe.

Aufruf: python3 werkzeuge/baue_parameter.py [--pruefen]
  --pruefen  nichts schreiben, nur melden, ob die Datei neu erzeugt werden müsste
Kommt ohne Zusatzpakete aus.
"""
import json
import re
import sys
from pathlib import Path

WURZEL = Path(__file__).resolve().parent.parent
ZAHLEN = WURZEL / "wissen" / "zahlen"
PARAMETER = WURZEL / "simulation" / "parameter"
AUSWAHL = PARAMETER / "auswahl-thueringen.json"
ZIEL = PARAMETER / "thueringen.json"

GUETE = {"A", "B", "C"}
BEGRUENDUNG = re.compile(r"abweich|umgerechnet|gerundet", re.IGNORECASE)
KOPF = ("titel", "stand", "lizenz", "hinweis")
REIHENFELDER = ("bezugsalter", "reihe_einheit", "reihe")

fehler = []


def kennzahlen_laden():
    kz = {}
    for datei in sorted(ZAHLEN.glob("*.json")):
        for k in json.loads(datei.read_text(encoding="utf-8")):
            kz[k["id"]] = k
    return kz


def leer(x):
    return x in (None, "")


def rechenwert(ort, a):
    if leer(a.get("hinweis")):
        fehler.append(f"{ort}: Rechenwert ohne Hinweis")
    if a.get("guete") == "A":
        fehler.append(f"{ort}: Rechenwert kann nicht Güte A haben")
    return {"schluessel": a["schluessel"], "wert": a.get("wert"), "einheit": a.get("einheit"),
            "bezugsjahr": None, "kennzahl": None, "quelle": None, "status": "rechenwert",
            "guete": a.get("guete"), "alternativen": [], "hinweis": a.get("hinweis", "")}


def parameter(ort, a, kz):
    kid = a.get("kennzahl")
    if kid is None:
        return rechenwert(ort, a)
    k = kz.get(kid)
    if k is None:
        fehler.append(f"{ort}: Kennzahl '{kid}' gibt es nicht")
        return None
    hinweis = a.get("hinweis", "")
    p = {"schluessel": a["schluessel"]}
    if k.get("wert") is not None:
        p["wert"] = k["wert"]
    if k.get("spanne") is not None:
        p["spanne"] = k["spanne"]
    p["einheit"] = k.get("einheit")
    p["bezugsjahr"] = None if leer(k.get("bezugsjahr")) else k["bezugsjahr"]
    abw = a.get("abweichend") or {}
    if abw and not BEGRUENDUNG.search(hinweis):
        fehler.append(f"{ort}: 'abweichend' gesetzt, aber keine Begründung im Hinweis")
    for feld in ("wert", "spanne", "einheit", "bezugsjahr"):
        if feld in abw:
            p[feld] = abw[feld]
    # Feldreihenfolge wie im Parametersatz: Wert vor Spanne vor Einheit
    p = {f: p[f] for f in ("schluessel", "wert", "spanne", "einheit", "bezugsjahr") if f in p}
    p["kennzahl"] = kid
    p["quelle"] = k.get("quelle")
    p["status"] = k.get("status")
    g = a.get("guete")
    p["guete"] = g
    alt = a.get("alternativen", [])
    for x in alt:
        if x not in kz:
            fehler.append(f"{ort}: Alternative '{x}' gibt es nicht")
        if x == kid:
            fehler.append(f"{ort}: Alternative gleich der gewählten Kennzahl")
    p["alternativen"] = alt
    p["hinweis"] = hinweis
    for feld in REIHENFELDER:
        if k.get(feld) is not None:
            p[feld] = k[feld]
    # Güte gegen Status und Geltung
    if g not in GUETE:
        fehler.append(f"{ort}: Güte {g!r} ungültig")
    if k.get("status") != "belegt" and g != "C":
        fehler.append(f"{ort}: Status {k.get('status')} verlangt Güte C")
    if g == "A":
        if "thüringen" not in (k.get("geltung") or "").lower():
            fehler.append(f"{ort}: Güte A verlangt einen Thüringer Wert")
        if "am original geprüft" not in hinweis.lower():
            fehler.append(f"{ort}: Güte A ohne Vermerk der Prüfung am Original")
    return p


def bauen(auswahl, kz):
    aus = {f: auswahl[f] for f in KOPF if f in auswahl}
    aus["bloecke"] = {}
    gesehen = {}
    for bkey, block in auswahl["bloecke"].items():
        liste = []
        for i, a in enumerate(block["parameter"]):
            s = a.get("schluessel", "")
            ort = f"{bkey}:{s or i}"
            if s in gesehen:
                fehler.append(f"{ort}: Schlüssel doppelt (auch in {gesehen[s]})")
            gesehen[s] = bkey
            p = parameter(ort, a, kz)
            if p is not None:
                liste.append(p)
        aus["bloecke"][bkey] = {"titel": block["titel"], "parameter": liste}
    return aus


def skalar(x):
    return x is None or isinstance(x, (str, int, float, bool))


def flach(x):
    """Listen aus Zahlen oder Zahlenpaaren werden in einer Zeile geschrieben."""
    return isinstance(x, list) and all(skalar(y) or (isinstance(y, list) and all(skalar(z) for z in y)) for y in x)


def schreibe(x, tiefe=0):
    ein = "  " * tiefe
    if isinstance(x, dict):
        if not x:
            return "{}"
        teile = [f'{ein}  {json.dumps(k, ensure_ascii=False)}: {schreibe(v, tiefe + 1)}' for k, v in x.items()]
        return "{\n" + ",\n".join(teile) + "\n" + ein + "}"
    if isinstance(x, list):
        if flach(x):
            return json.dumps(x, ensure_ascii=False, separators=(", ", ": "))
        teile = [f"{ein}  {schreibe(v, tiefe + 1)}" for v in x]
        return "[\n" + ",\n".join(teile) + "\n" + ein + "]"
    return json.dumps(x, ensure_ascii=False)


def main():
    kz = kennzahlen_laden()
    auswahl = json.loads(AUSWAHL.read_text(encoding="utf-8"))
    daten = bauen(auswahl, kz)
    for f in fehler:
        print(f"FEHLER: {f}")
    if fehler:
        print(f"{len(fehler)} Fehler, {ZIEL.relative_to(WURZEL)} nicht geschrieben")
        return 1
    text = schreibe(daten) + "\n"
    alt = ZIEL.read_text(encoding="utf-8") if ZIEL.exists() else None
    anzahl = sum(len(b["parameter"]) for b in daten["bloecke"].values())
    if "--pruefen" in sys.argv:
        if text != alt:
            print(f"{ZIEL.relative_to(WURZEL)} ist nicht aktuell; bitte neu erzeugen")
            return 1
        print(f"{ZIEL.relative_to(WURZEL)} ist aktuell ({anzahl} Parameter)")
        return 0
    ZIEL.write_text(text, encoding="utf-8")
    zaehler = {}
    for b in daten["bloecke"].values():
        for p in b["parameter"]:
            zaehler[p["guete"]] = zaehler.get(p["guete"], 0) + 1
    guete = ", ".join(f"{g}: {zaehler.get(g, 0)}" for g in sorted(GUETE))
    print(f"{ZIEL.relative_to(WURZEL)} geschrieben: {len(daten['bloecke'])} Blöcke, {anzahl} Parameter ({guete})"
          + ("" if text != alt else ", unverändert"))
    return 0


if __name__ == "__main__":
    sys.exit(main())
