#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Tom Bombadil
"""Schäden 2012–2022 nach Ursache, Bestand und Gelände aus den Rohdaten der Bundeswaldinventur.

Die BWI 2022 nennt je Traktecke die Nutzungsart seit 2012 und bei Kalamitäten die Ursache
(harvest_method, harvest_reason: 1 Sturm, 2 Insekten/Dürre, 3 sonstige, 4 und 5 ungewiss;
Aufnahmeanweisung BWI 2022, Abschnitt 5.1.6). Zusammen mit Geländeform, Neigung, Exposition
und natürlicher Höhenstufe lässt sich daraus rechnen:

1. Anteil der Ecken mit Sturm- bzw. Insekten-/Dürreschaden je Baumart, Höhe, Lage,
2. logistische Modelle dazu (Standardfehler robust nach Trakten),
3. Verlust und Absterben der Probebäume 2012–2022 je Baumart und Lage,
4. Verteilung von Holzboden und Fichte auf die Höhenstufen, Vorrat je Artengruppe.

Frisch abgestorbene Bäume (Merkmal damage_dead) zählen als tot (bwi_zuwachs.stand).
Die Ursache gilt für den Bestand, nicht für den einzelnen Baum; je Ecke gibt es nur die
überwiegende Ursache. Ecken mit ungewisser Ursache (4, 5) bleiben außen vor.

Aufruf: python3 bwi_schaeden.py DATENORDNER [--json AUSGABE.json]
Braucht numpy und die Dateien aus lade_bwi_api.py (Länder 3, 6, 9, 14, 15, 16).
"""
import argparse
import json
import math
from collections import defaultdict

import numpy as np

from bwi_zuwachs import LEBEND, gruppe, lade, stand, zahl

LAENDER = {"16": "Thüringen", "14": "Sachsen", "15": "Sachsen-Anhalt", "3": "Niedersachsen",
           "6": "Hessen", "9": "Bayern"}
NADEL = {"Fichte", "Kiefer", "Tanne", "Douglasie", "Lärche"}


def ecken_laden(ordner):
    """Eine Zeile je Traktecke mit lebenden Probebäumen 2012 und Aufnahme 2022."""
    zeilen = []
    for land in LAENDER:
        p12, b12 = lade(ordner, land, "bwi2012")
        p22, b22 = lade(ordner, land, "bwi2022")
        je = defaultdict(list)
        for (trakt, ecke, nr), b in b12.items():
            d = zahl(b["dbh"])
            if stand(b) in LEBEND and d and d >= 70 and b["tree_species"]:
                nach = b22.get((trakt, ecke, nr))
                je[(trakt, ecke)].append((gruppe(b["tree_species"]), d / 10,
                                          (zahl(b["tree_height"]) or 0) / 10,
                                          stand(nach) if nach else None))
        for k, baeume in je.items():
            p = p22.get(k)
            if p is None or p["harvest_reason"] == "":
                continue
            n = len(baeume)
            anteil = defaultdict(float)
            for a, *_ in baeume:
                anteil[a] += 1 / n
            hoehen = [h for _, _, h, _ in baeume if h > 0]
            q = p12.get(k, p)
            gon = zahl(p["terrain_exposure"])
            zeilen.append({
                "land": land, "trakt": land + "-" + k[0], "ecke": k[1],
                "grund": int(p["harvest_reason"]), "art_nutzung": int(p["harvest_method"]),
                "baeume": baeume, "G": 4 * n, "anteil": dict(anteil),
                "laub": sum(v for a, v in anteil.items() if a not in NADEL),
                "hmax": max(hoehen) if hoehen else None,
                "dq": math.sqrt(sum(d * d for _, d, _, _ in baeume) / n),
                "form": (p["terrain_form"] or "x")[0],
                "formfein": p["terrain_form"],
                "neigung": zahl(p["terrain_slope"]),
                "azimut": None if gon is None else gon * 0.9,
                "stufe": int(p["elevation_level"]) if p["elevation_level"] else None,
                "alter": zahl(q["stand_age"]),
            })
    return zeilen


def sektor(z):
    """N, O, S, W ab 5° Neigung; sonst eben."""
    if z["neigung"] is None or z["neigung"] < 5 or z["azimut"] is None:
        return "eben"
    return "NOSW"[int(((z["azimut"] + 45) % 360) // 90)]


def quote(zeilen, bedingung, ereignis):
    m = [z for z in zeilen if bedingung(z)]
    k = sum(1 for z in m if ereignis(z))
    if not m:
        return None
    trakte = defaultdict(lambda: [0, 0])
    for z in m:
        trakte[z["trakt"]][0] += ereignis(z)
        trakte[z["trakt"]][1] += 1
    r = k / len(m)
    var = sum((a - r * b) ** 2 for a, b in trakte.values()) / len(m) ** 2
    return {"n": len(m), "k": k, "anteil": round(r, 4), "se": round(math.sqrt(var), 4)}


def logit(y, X, namen, cluster):
    """Logistische Regression (IRLS) mit nach Trakten robusten Standardfehlern."""
    y, X = np.asarray(y, float), np.asarray(X, float)
    b = np.zeros(X.shape[1])
    for _ in range(60):
        p = 1 / (1 + np.exp(-X @ b))
        W = p * (1 - p)
        H = X.T @ (X * W[:, None]) + 1e-9 * np.eye(X.shape[1])
        schritt = np.linalg.solve(H, X.T @ (y - p))
        b += schritt
        if np.abs(schritt).max() < 1e-10:
            break
    p = 1 / (1 + np.exp(-X @ b))
    U = X * (y - p)[:, None]
    _, idx = np.unique(cluster, return_inverse=True)
    S = np.zeros((idx.max() + 1, X.shape[1]))
    np.add.at(S, idx, U)
    Hi = np.linalg.inv(H)
    V = Hi @ (S.T @ S) @ Hi
    se = np.sqrt(np.diag(V))
    ll = float((y * np.log(p) + (1 - y) * np.log(1 - p)).sum())
    p0 = y.mean()
    ll0 = float(len(y) * (p0 * math.log(p0) + (1 - p0) * math.log(1 - p0)))
    return {"n": len(y), "ereignisse": int(y.sum()), "devianz_erklaert": round(1 - ll / ll0, 4),
            "glieder": {n: {"b": round(float(v), 4), "se": round(float(s), 4),
                            "or": round(math.exp(v), 3),
                            "or_95": [round(math.exp(v - 1.96 * s), 3), round(math.exp(v + 1.96 * s), 3)]}
                        for n, v, s in zip(namen, b, se)}}


def modell(zeilen, ereignis, extra=()):
    """Ereignis ~ Land + Höhe + Laubanteil + Geländeform + Neigung + Exposition + Höhenstufe."""
    zeilen = [z for z in zeilen if z["hmax"] and z["neigung"] is not None and z["stufe"] and z["form"] != "x"]
    laender = sorted({z["land"] for z in zeilen} - {"16"})
    namen = ["konst"] + ["land_" + l for l in laender] + [
        "hoehe_je_10m", "laub_ab_10", "G_je_10", "form_huegelig", "form_tal", "form_hang", "form_kamm",
        "neigung_je_10", "expo_nord", "expo_sued", "expo_kosinus_west", "stufe_kollin", "stufe_montan"]
    X, y = [], []
    for z in zeilen:
        hang = z["neigung"] >= 5 and z["azimut"] is not None
        w = math.radians(z["azimut"]) if hang else 0
        s = sektor(z)
        X.append([1] + [z["land"] == l for l in laender] + [
            (z["hmax"] - 25) / 10, 0.1 <= z["laub"], (z["G"] - 28) / 10,
            z["form"] == "1", z["form"] == "2", z["form"] == "3", z["form"] == "4",
            z["neigung"] / 10, s == "N", s == "S", -math.sin(w) if hang else 0,
            z["stufe"] <= 2, z["stufe"] >= 4])
        y.append(ereignis(z))
    return logit(y, X, namen, [z["trakt"] for z in zeilen])


def artenmodell(zeilen, ereignis, bezug):
    """Ereignis ~ Land + Hauptart (ab 50 % der Probebäume) + Höhe; Chancenverhältnis gegen die Bezugsart."""
    arten = [a for a in ("Fichte", "Kiefer", "Tanne", "Douglasie", "Lärche", "Buche", "Eiche", "ALH", "ALN") if a != bezug]
    laender = sorted({z["land"] for z in zeilen} - {"16"})
    X, y, c = [], [], []
    for z in zeilen:
        haupt = [a for a, v in z["anteil"].items() if v >= 0.5]
        if not haupt or not z["hmax"]:
            continue
        X.append([1] + [z["land"] == l for l in laender] + [haupt[0] == a for a in arten] + [(z["hmax"] - 25) / 10])
        y.append(ereignis(z))
        c.append(z["trakt"])
    return logit(y, X, ["konst"] + ["land_" + l for l in laender] + arten + ["hoehe_je_10m"], c)


def baummodell(zeilen, art, ereignis, nenner):
    """Einzelbaum: Ereignis ~ Land + BHD-Klasse + Geländeform + Neigung + Exposition + Höhenstufe."""
    laender = sorted({z["land"] for z in zeilen} - {"16"})
    namen = ["konst"] + ["land_" + l for l in laender] + [
        "bhd_unter_15", "bhd_15_25", "bhd_ueber_45", "form_hang", "form_kamm", "neigung_je_10",
        "expo_nord", "expo_ost", "expo_sued", "expo_west", "stufe_kollin", "stufe_montan"]
    X, y, c = [], [], []
    for z in zeilen:
        if z["neigung"] is None or not z["stufe"] or z["form"] == "x":
            continue
        s = sektor(z)
        for a, d, _, st in z["baeume"]:
            if a != art or not nenner(st):
                continue
            X.append([1] + [z["land"] == l for l in laender] + [
                d < 15, 15 <= d < 25, d >= 45, z["form"] == "3", z["form"] == "4", z["neigung"] / 10,
                s == "N", s == "O", s == "S", s == "W", z["stufe"] <= 2, z["stufe"] >= 4])
            y.append(ereignis(st))
            c.append(z["trakt"])
    return logit(y, X, namen, c)


def bhdklassen(zeilen, art):
    """Verlust (tot oder entnommen) der Probebäume je BHD-Klasse und Ursache der Ecke."""
    r = {}
    for lo, hi in ((7, 15), (15, 20), (20, 25), (25, 30), (30, 40), (40, 50), (50, 200)):
        w = {}
        for name, g in (("ohne", 0), ("sturm", 1), ("insekten", 2)):
            st = [s for z in zeilen if z["grund"] == g for a, d, _, s in z["baeume"]
                  if a == art and lo <= d < hi and s in ("1", "4", "5", "12")]
            w[name] = {"n": len(st), "verlust": round(sum(s != "1" for s in st) / len(st), 3) if st else None}
        r[f"{lo}-{hi}"] = w
    return r


def aufgelichtet(ordner, zeilen):
    """Anteil der Probebäume von 2002, die 2012 fehlten, je Ecke (Grundflächenanteil der WZP)."""
    weg = {}
    for land in LAENDER:
        try:
            _, b02 = lade(ordner, land, "bwi2002")
        except FileNotFoundError:
            continue
        _, b12 = lade(ordner, land, "bwi2012")
        je = defaultdict(lambda: [0, 0])
        for k, b in b02.items():
            d = zahl(b["dbh"])
            if d and d >= 70:
                nach = b12.get(k)
                je[(land + "-" + k[0], k[1])][0] += 1
                je[(land + "-" + k[0], k[1])][1] += not (nach and stand(nach) in LEBEND)
        weg.update({k: v[1] / v[0] for k, v in je.items() if v[0] >= 4})
    for z in zeilen:
        z["weg0212"] = weg.get((z["trakt"], z["ecke"]))


def baumschicksal(zeilen, art, bedingung):
    """Verbleib der Probebäume 2012 bis 2022: lebend, tot (4, 5), entnommen (12), Trakt-robust."""
    je = defaultdict(lambda: [0, 0, 0])
    for z in zeilen:
        if not bedingung(z):
            continue
        for a, _, _, st in z["baeume"]:
            if a == art and st in ("1", "4", "5", "12"):
                je[z["trakt"]][0] += 1
                je[z["trakt"]][1] += st in ("4", "5")
                je[z["trakt"]][2] += st == "12"
    n = sum(v[0] for v in je.values())
    if not n:
        return None
    tot, weg = (sum(v[i] for v in je.values()) / n for i in (1, 2))
    se = [math.sqrt(sum((v[i] - r * v[0]) ** 2 for v in je.values())) / n for i, r in ((1, tot), (2, weg))]
    return {"n": n, "tot": round(tot, 4), "tot_se": round(se[0], 4),
            "entnommen": round(weg, 4), "entnommen_se": round(se[1], 4)}


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("ordner")
    ap.add_argument("--json")
    a = ap.parse_args()
    alle = ecken_laden(a.ordner)
    klar = [z for z in alle if z["grund"] not in (4, 5)]
    aus = {"ecken": {LAENDER[l]: sum(z["land"] == l for z in alle) for l in LAENDER},
           "ungewiss": sum(z["grund"] in (4, 5) for z in alle)}
    sturm, insekt = (lambda z: z["grund"] == 1), (lambda z: z["grund"] == 2)
    fichte = lambda z: z["anteil"].get("Fichte", 0) >= 0.5
    buche = lambda z: z["anteil"].get("Buche", 0) >= 0.5

    aus["ursache_je_hauptart"] = {
        geb: {art: {"sturm": quote(klar, lambda z: z["land"] in ls and z["anteil"].get(art, 0) >= .5, sturm),
                    "insekten_duerre": quote(klar, lambda z: z["land"] in ls and z["anteil"].get(art, 0) >= .5, insekt)}
              for art in ("Fichte", "Kiefer", "Tanne", "Douglasie", "Lärche", "Buche", "Eiche", "ALH", "ALN")}
        for geb, ls in (("Thüringen", {"16"}), ("sechs Länder", set(LAENDER)))}

    def lagen(m, ereignis):
        r = {}
        for f, n in (("0", "eben"), ("1", "hügelig"), ("2", "Tal"), ("3", "Hang"), ("4", "Kamm/Plateau")):
            r["form " + n] = quote(m, lambda z: z["form"] == f, ereignis)
        for f, n in (("31", "unterer Hang"), ("32", "mittlerer Hang"), ("33", "oberer Hang")):
            r["form " + n + " (NI, BY, SN, ST)"] = quote(m, lambda z: z["formfein"] == f, ereignis)
        for s in ("eben", "N", "O", "S", "W"):
            r["exposition " + s] = quote(m, lambda z: sektor(z) == s, ereignis)
        for lo, hi in ((0, 5), (5, 15), (15, 25), (25, 91)):
            r[f"neigung {lo}-{hi}"] = quote(m, lambda z: z["neigung"] is not None and lo <= z["neigung"] < hi, ereignis)
        for s in (1, 2, 3, 4, 5):
            r[f"stufe {s}"] = quote(m, lambda z: z["stufe"] == s, ereignis)
        for lo, hi in ((0, 15), (15, 20), (20, 25), (25, 30), (30, 60)):
            r[f"hoehe {lo}-{hi}"] = quote(m, lambda z: z["hmax"] and lo <= z["hmax"] < hi, ereignis)
        for lo, hi in ((0, .1), (.1, .2), (.2, .5)):
            r[f"laubanteil {lo}-{hi}"] = quote(m, lambda z: lo <= z["laub"] < hi, ereignis)
        return r

    for name, m, e in (("sturm_fichte", fichte, sturm), ("insekten_fichte", fichte, insekt),
                       ("insekten_duerre_buche", buche, insekt)):
        for geb, ls in (("Thüringen", {"16"}), ("sechs Länder", set(LAENDER))):
            t = [z for z in klar if m(z) and z["land"] in ls]
            aus.setdefault(name, {})[geb] = {"lagen": lagen(t, e), "modell": modell(t, e)}

    # Empfindlichkeit: ohne Sachsen-Anhalt (dort ist die Ursache auch ohne Nutzung sehr oft vergeben)
    ohne_st = [z for z in klar if z["land"] != "15"]
    aus["ohne_sachsen_anhalt"] = {
        "sturm_fichte": modell([z for z in ohne_st if fichte(z)], sturm),
        "insekten_fichte": modell([z for z in ohne_st if fichte(z)], insekt),
        "insekten_duerre_buche": modell([z for z in ohne_st if buche(z)], insekt)}

    aus["arten"] = {
        "sturm_gegen_fichte, sechs Länder": artenmodell(klar, sturm, "Fichte"),
        "sturm_gegen_fichte, ohne Sachsen-Anhalt": artenmodell(ohne_st, sturm, "Fichte"),
        "insekten_duerre_gegen_buche, sechs Länder": artenmodell(klar, insekt, "Buche"),
        "insekten_duerre_gegen_buche, ohne Sachsen-Anhalt": artenmodell(ohne_st, insekt, "Buche")}

    aufgelichtet(a.ordner, klar)
    aus["sturm_nach_auflichtung_2002_2012"] = {
        geb: {f"{lo}-{hi}": quote(klar, lambda z: z["land"] in ls and fichte(z) and z["hmax"] and z["hmax"] >= 20
                                  and z["weg0212"] is not None and lo <= z["weg0212"] < hi, sturm)
              for lo, hi in ((0, .001), (.001, .2), (.2, .4), (.4, 1.01))}
        for geb, ls in (("Thüringen", {"16"}), ("sechs Länder", set(LAENDER)))}

    lebt_oder_tot = lambda st: st in ("1", "4", "5")
    aus["baummodell"] = {}
    for geb, ls in (("Thüringen", {"16"}), ("sechs Länder", set(LAENDER)), ("ohne Sachsen-Anhalt", set(LAENDER) - {"15"})):
        t = [z for z in alle if z["land"] in ls]
        aus["baummodell"]["Buche tot, " + geb] = baummodell(t, "Buche", lambda s: s in ("4", "5"), lebt_oder_tot)
        aus["baummodell"]["Fichte tot oder entnommen, " + geb] = baummodell(
            t, "Fichte", lambda s: s != "1", lambda s: s in ("1", "4", "5", "12"))
    aus["fichte_verlust_je_bhd"] = {
        geb: bhdklassen([z for z in klar if z["land"] in ls], "Fichte")
        for geb, ls in (("Thüringen", {"16"}), ("sechs Länder", set(LAENDER)))}

    th = [z for z in alle if z["land"] == "16"]
    stufen = {}
    for s in (1, 2, 3, 4, 5):
        m = [z for z in th if z["stufe"] == s]
        fi = [d for z in m for a_, d, _, _ in z["baeume"] if a_ == "Fichte"]
        stufen[s] = {"ecken": len(m), "fichte_baeume": len(fi), "fichte_ab_25cm": sum(d >= 25 for d in fi)}
    aus["hoehenstufen_thueringen_2012"] = stufen

    aus["schicksal"] = {}
    for art in ("Fichte", "Buche", "Kiefer", "Eiche", "ALH"):
        for geb, ls in (("Thüringen", {"16"}), ("sechs Länder", set(LAENDER))):
            t = [z for z in alle if z["land"] in ls]
            r = {"alle": baumschicksal(t, art, lambda z: True)}
            for f, n in (("0", "eben"), ("1", "hügelig"), ("2", "Tal"), ("3", "Hang"), ("4", "Kamm/Plateau")):
                r["form " + n] = baumschicksal(t, art, lambda z: z["form"] == f)
            for s in ("eben", "N", "O", "S", "W"):
                r["exposition " + s] = baumschicksal(t, art, lambda z: sektor(z) == s)
            for s in (2, 3, 4):
                r[f"stufe {s}"] = baumschicksal(t, art, lambda z: z["stufe"] == s)
            aus["schicksal"][art + ", " + geb] = r

    text = json.dumps(aus, ensure_ascii=False, indent=1)
    if a.json:
        with open(a.json, "w", encoding="utf-8") as f:
            f.write(text + "\n")
    else:
        print(text)


if __name__ == "__main__":
    main()
