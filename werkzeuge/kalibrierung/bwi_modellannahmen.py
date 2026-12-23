#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Tom Bombadil
"""Nachrechnung zu Annahmen des Ereignismoduls mit der Bundeswaldinventur 2012–2022.

Setzt auf bwi_schaeden.py auf (gleiche Auswahl, gleiche Modelle mit nach Trakten geschätzten Fehlern):

1. Sturm und Baumhöhe: Passt die Höhenfunktion des Moduls (0,5 bis 20 m, linear auf 1 bei 30 m)? Geschätzt wird der
   Exponent auf den Faktor; 1 heißt, die Funktion trifft die Abstufung.
2. Sturm nach Auflichtung: Entnahme 2002–2012 gegen Sturm 2012–2022 in Fichtenbeständen ab 20 m Höhe.
3. Abgestorbene Buchen und Hangneigung: Gesamtheit, stärkere Bäume, Ecken ohne Entnahme, bis 25 Grad; Bezugsneigung.
4. Buchen nach Entnahme 2002–2012.
5. Fichte nach Höhenstufen der BWI in Thüringen (Grundfläche, Bereitschaft 0 bei 15 cm bis 1 bei 25 cm BHD).

Aufruf: python3 bwi_modellannahmen.py DATENORDNER [--json AUSGABE.json]      (numpy; Dateien von lade_bwi_api.py
für Thüringen und die Nachbarländer 3, 6, 9, 14 und 15). Ergebnisse unter CC BY-SA 4.0, Thünen-Institut.
"""
import argparse
import json
import math
from collections import defaultdict

import numpy as np

import bwi_schaeden as S
from bwi_zuwachs import LEBEND, gruppe, lade, zahl

TOT = {"4", "5"}
LEBEND_TOT = {"1"} | TOT
ENTNOMMEN = {"2", "3", "12"}
FEHLT = {"9", "11"}
GEBIETE = {"sechs_laender": lambda z: True, "ohne_sachsen_anhalt": lambda z: z["land"] != "15",
           "thueringen": lambda z: z["land"] == "16"}


def modell(zeilen, merkmale, ereignis, zeigen):
    laender = sorted({z["land"] for z in zeilen} - {"16"})
    namen = ["konst"] + ["land_" + l for l in laender] + list(merkmale)
    X = [[1.0] + [float(z["land"] == l) for l in laender] + [float(f(z)) for f in merkmale.values()] for z in zeilen]
    m = S.logit([bool(ereignis(z)) for z in zeilen], X, namen, [z["trakt"] for z in zeilen])
    return {"n": m["n"], "ereignisse": m["ereignisse"], **{k: m["glieder"][k] for k in zeigen}}


def sturm(z):
    return z["grund"] == 1


def hoehenfaktor(h):
    return 0.5 + 0.5 * min(1, max(0, (h - 20) / 10))


def buchen(ordner):
    """Ecken 2012 mit Schicksal der Probebäume ab 7 cm bis 2022."""
    aus = []
    for land in S.LAENDER:
        plot, baum12 = lade(ordner, land, "bwi2012")
        _, baum22 = lade(ordner, land, "bwi2022")
        je = defaultdict(list)
        for k, x in baum12.items():
            d = zahl(x["dbh"])
            if x["tree_status"] in LEBEND and d and d >= 70 and x["tree_species"] and k in baum22:
                je[k[:2]].append((gruppe(x["tree_species"]), d / 10, baum22[k]["tree_status"]))
        plot22 = lade(ordner, land, "bwi2022")[0]
        for k, baeume in je.items():
            p = plot22.get(k)
            if p is None or not p["terrain_form"] or not p["elevation_level"]:
                continue
            neigung, gon = zahl(p["terrain_slope"]), zahl(p["terrain_exposure"])
            if neigung is None:
                continue
            aus.append({"land": land, "trakt": land + "-" + k[0], "ecke": k[1], "b": baeume, "form": p["terrain_form"][0],
                        "neigung": neigung, "azimut": None if gon is None else gon * 0.9, "stufe": int(p["elevation_level"])})
    return aus


def buche_tot(ecken, zeigen, zusatz=None, ab=0):
    baeume = [{**z, "d": d, "tot": st in TOT, "sektor": S.sektor(z)} for z in ecken for art, d, st in z["b"]
              if art == "Buche" and st in LEBEND_TOT and d >= ab]
    merkmale = {"unter_15": lambda z: z["d"] < 15, "15_25": lambda z: 15 <= z["d"] < 25, "ab_45": lambda z: z["d"] >= 45,
                "neigung_10_grad": lambda z: z["neigung"] / 10,
                **{"sektor_" + s: (lambda z, s=s: z["sektor"] == s) for s in "NOSW"},
                "kamm": lambda z: z["form"] == "4", "kollin": lambda z: z["stufe"] <= 2, "montan": lambda z: z["stufe"] >= 4,
                **(zusatz or {})}
    return modell(baeume, merkmale, lambda z: z["tot"], zeigen)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("ordner")
    ap.add_argument("--json")
    a = ap.parse_args()
    alle = S.ecken_laden(a.ordner)
    klar = [z for z in alle if z["grund"] not in (4, 5)]
    S.aufgelichtet(a.ordner, klar)
    fichte = [z for z in klar if z["anteil"].get("Fichte", 0) >= 0.5 and z["hmax"]]
    ecken = buchen(a.ordner)
    S.aufgelichtet(a.ordner, ecken)
    aus = {k: {} for k in ("sturm_hoehenfunktion", "sturm_auflichtung", "buche_neigung", "buche_entnahme")}
    grund = {"hoehe": lambda z: z["hmax"] / 10, "G": lambda z: z["G"] / 10, "laub": lambda z: z["laub"] >= 0.1}
    for name, gilt in GEBIETE.items():
        t = [z for z in fichte if gilt(z)]
        m = modell(t, {"ln_faktor": lambda z: math.log(hoehenfaktor(z["hmax"]))}, sturm, ["ln_faktor"])
        aus["sturm_hoehenfunktion"][name] = {"n": m["n"], "ereignisse": m["ereignisse"],
                                             "exponent": round(math.log(m["ln_faktor"]["or"]), 2),
                                             "exponent_95": [round(math.log(x), 2) for x in m["ln_faktor"]["or_95"]]}
        t = [z for z in t if z["hmax"] >= 20 and z["weg0212"] is not None]
        aus["sturm_auflichtung"][name] = {
            "irgendeine": modell(t, {**grund, "entnahme": lambda z: z["weg0212"] > 0}, sturm, ["entnahme"]),
            "nach_staerke": modell(t, {**grund, "bis_40": lambda z: 0 < z["weg0212"] < 0.4, "ab_40": lambda z: z["weg0212"] >= 0.4},
                                   sturm, ["bis_40", "ab_40"]),
            "ab_20_prozent": modell(t, {**grund, "entnahme": lambda z: z["weg0212"] >= 0.2}, sturm, ["entnahme"])}
        t = [z for z in ecken if gilt(z)]
        n = ["neigung_10_grad"]
        ohne = [z for z in t if not any(st in ENTNOMMEN | FEHLT for _, _, st in z["b"])]
        aus["buche_neigung"][name] = {
            "alle": buche_tot(t, n + ["sektor_S", "sektor_W", "kamm"]), "ab_25_cm": buche_tot(t, n, ab=25),
            "ohne_entnahme_2012_2022": buche_tot(ohne, n), "bis_25_grad": buche_tot([z for z in t if z["neigung"] <= 25], n)}
        aus["buche_entnahme"][name] = buche_tot([z for z in t if z["weg0212"] is not None], ["entnahme"],
                                                {"entnahme": lambda z: z["weg0212"] > 0})
    # Bezugsneigung: Mittel des Neigungsfaktors über die Thüringer Buchen (Winkelzählprobe, je Baum gleiche Grundfläche) = 1
    neig = np.array([z["neigung"] for z in ecken if z["land"] == "16" for art, _, _ in z["b"] if art == "Buche"], float)
    r = math.log(aus["buche_neigung"]["sechs_laender"]["alle"]["neigung_10_grad"]["or"])
    aus["buche_neigung"]["bezug_thueringen_grad"] = round(10 * math.log(float(np.exp(r * neig / 10).mean())) / r, 1)
    aus["buche_neigung"]["p99_thueringen_grad"] = float(np.quantile(neig, 0.99))
    stufen = defaultdict(float)
    for z in alle:
        if z["land"] == "16" and z["stufe"] is not None:
            for art, d, *_ in z["baeume"]:
                if art == "Fichte":
                    stufen["planar_kollin" if z["stufe"] <= 2 else "submontan" if z["stufe"] == 3 else "montan"] += min(1, max(0, (d - 15) / 10))
    summe = sum(stufen.values())
    aus["fichte_hoehenstufen_thueringen"] = {k: round(v / summe, 3) for k, v in sorted(stufen.items())}
    text = json.dumps(aus, ensure_ascii=False, indent=1)
    if a.json:
        with open(a.json, "w", encoding="utf-8") as f:
            f.write(text + "\n")
    print(text)


if __name__ == "__main__":
    main()
