#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Tom Bombadil
"""Machbarkeitsprobe: Einzelbaum-Zuwachs, Abgang und Einwuchs aus BWI-Wiederholungsaufnahmen.

Eigene Rechnung, kein fertiges Modell. Liest die CSV-Dateien, die lade_bwi_api.py
schreibt, verknüpft Probebäume über Trakt, Trakteck und Baumnummer und rechnet:

1. Zahl der wiederholt gemessenen Bäume je Baumartengruppe und Periode,
2. mittleren jährlichen Durchmesser- und Grundflächenzuwachs je Baumart und BHD-Klasse,
3. Abgang (Nutzung, abgestorben, sonstiger Ausfall) und Einwuchs je Periode,
4. eine Regression ln(Grundflächenzuwachs) ~ ln(BHD) + BHD² + BAL + G + Höhenstufe + Periode
   für Buche und Fichte (Kleinste Quadrate über Normalgleichungen),
5. Vergleich mit den NW-FVA-Ertragstafeln (optional, JSON der Wissensbasis),
6. Teilperioden 2012-2017-2022 an der Unterstichprobe der Kohlenstoffinventur 2017,
   falls tree_<land>_ci2017.csv im Datenordner liegt.

Aufruf:
    python3 bwi_zuwachs.py DATENORDNER [--land 16] [--tafeln PFAD/ertragstafeln-wachstum.json]
                           [--json AUSGABE.json]

Nur Standardbibliothek.

Grundlagen der Rechnung (Aufnahmeanweisung BWI 2022, Abschnitt 2.5.1 und 5.3.1):
Probebäume ab 7 cm BHD werden mit einer Winkelzählprobe mit Zählfaktor 4 gewählt.
Jeder Probebaum steht daher für 4 m²/ha Grundfläche und für 4/g Stämme je ha
(g = Grundfläche des Baumes in m²). Bestandesgrundfläche am Trakteck G = 4 · n,
Grundfläche der stärkeren Bäume BAL = 4 · (Zahl der Probebäume mit größerem BHD).
Anteile nach Zahl der Probebäume sind damit zugleich Anteile an der Grundfläche.
"""
import argparse
import csv
import datetime
import json
import math
import os
import sys
from collections import defaultdict

ZF = 4.0  # Zählfaktor der Winkelzählprobe, m²/ha je Probebaum
LEBEND = {"0", "1"}  # neuer bzw. wiederholt aufgenommener Probebaum
GENUTZT = {"2", "3", "12"}
ABGESTORBEN = {"4", "5"}
FRISCH_TOT = "5"  # so zählt stand() Bäume, die laut damage_dead in den letzten zwölf Monaten abgestorben sind
SONSTIG = {"9", "11"}  # nicht auffindbar; ausgeschieden außerhalb der Stichprobe
KLASSEN = [(70, 200), (200, 300), (300, 400), (400, 500), (500, 600), (600, 2000)]  # BHD in mm
PERIODEN = [("bwi2002", "bwi2012"), ("bwi2012", "bwi2022")]


def gruppe(code):
    c = int(code)
    if 10 <= c <= 19 or c in (92, 914, 927, 930, 932, 933):
        return "Fichte"
    if 20 <= c <= 29 or c in (918, 928, 937):
        return "Kiefer"
    if 30 <= c <= 39 or c in (920, 931):
        return "Tanne"
    if c in (40, 907):
        return "Douglasie"
    if c in (50, 51, 910, 916, 921):
        return "Lärche"
    if c in (100, 906):
        return "Buche"
    if 110 <= c <= 114 or c in (908, 924):
        return "Eiche"
    if 120 <= c <= 199 or c in (901, 902, 904, 912, 913, 915, 917, 922, 925, 926, 934):
        return "ALH"
    return "ALN"


def zahl(text):
    try:
        return float(text)
    except (TypeError, ValueError):
        return None


def stand(b):
    """Kennziffer des Probebaums; ein frisch abgestorbener (Merkmal damage_dead, weniger als 12 Monate tot) behält in
    den Rohdaten die Kennziffer eines lebenden Baums (0, 1) und zählt hier als abgestorben."""
    s = b["tree_status"]
    return FRISCH_TOT if s in LEBEND and b.get("damage_dead") == "True" else s


def lade(ordner, land, inv):
    punkte = {}
    with open(os.path.join(ordner, f"plot_{land}_{inv}.csv"), encoding="utf-8") as f:
        for p in csv.DictReader(f):
            punkte[p["id"]] = p
    baeume = {}
    with open(os.path.join(ordner, f"tree_{land}_{inv}.csv"), encoding="utf-8") as f:
        for b in csv.DictReader(f):
            p = punkte.get(b["plot_id"])
            if p is None:
                continue
            b["_ecke"] = (p["cluster_name"], p["plot_name"])
            baeume[(p["cluster_name"], p["plot_name"], b["tree_number"])] = b
    ecken = {(p["cluster_name"], p["plot_name"]): p for p in punkte.values()}
    return ecken, baeume


def lebende_wzp(baeume):
    """Lebende Probebäume der WZP/ZF 4 je Trakteck (BHD ab 70 mm)."""
    je_ecke = defaultdict(list)
    for b in baeume.values():
        d = zahl(b["dbh"])
        if stand(b) in LEBEND and d and d >= 70:
            je_ecke[b["_ecke"]].append(d)
    return je_ecke


def jahre(p_a, p_b):
    try:
        a = datetime.date.fromisoformat(p_a["acquisition_date"])
        b = datetime.date.fromisoformat(p_b["acquisition_date"])
        t = (b - a).days / 365.25
        return t if 5 <= t <= 15 else 10.0
    except (TypeError, ValueError, KeyError):
        return 10.0


def g_m2(d_mm):
    return math.pi / 4 * (d_mm / 1000.0) ** 2


def kq(zeilen, y):
    """Kleinste Quadrate über Normalgleichungen; gibt b, Standardfehler, R², s zurück."""
    k = len(zeilen[0])
    xtx = [[0.0] * k for _ in range(k)]
    xty = [0.0] * k
    for x, yi in zip(zeilen, y):
        for i in range(k):
            xty[i] += x[i] * yi
            for j in range(k):
                xtx[i][j] += x[i] * x[j]
    # Inverse durch Gauß-Jordan
    a = [r[:] + [1.0 if i == j else 0.0 for j in range(k)] for i, r in enumerate(xtx)]
    for i in range(k):
        piv = max(range(i, k), key=lambda r: abs(a[r][i]))
        a[i], a[piv] = a[piv], a[i]
        f = a[i][i]
        a[i] = [v / f for v in a[i]]
        for r in range(k):
            if r != i and a[r][i]:
                fr = a[r][i]
                a[r] = [vr - fr * vi for vr, vi in zip(a[r], a[i])]
    inv = [r[k:] for r in a]
    b = [sum(inv[i][j] * xty[j] for j in range(k)) for i in range(k)]
    res = [yi - sum(bi * xi for bi, xi in zip(b, x)) for x, yi in zip(zeilen, y)]
    n = len(y)
    sse = sum(r * r for r in res)
    ym = sum(y) / n
    sst = sum((yi - ym) ** 2 for yi in y)
    s2 = sse / (n - k)
    se = [math.sqrt(s2 * inv[i][i]) for i in range(k)]
    return b, se, 1 - sse / sst, math.sqrt(s2), res


def klasse(d):
    for lo, hi in KLASSEN:
        if lo <= d < hi:
            return f"{lo // 10}-{hi // 10 if hi < 2000 else ''}"
    return None


def tafelwert(tafeln, kennung, alter):
    reihe = tafeln.get(kennung, {}).get("reihe")
    if not reihe:
        return None
    for (a0, v0), (a1, v1) in zip(reihe, reihe[1:]):
        if a0 <= alter <= a1:
            return v0 + (v1 - v0) * (alter - a0) / (a1 - a0)
    return None


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("ordner")
    ap.add_argument("--land", default="16")
    ap.add_argument("--tafeln")
    ap.add_argument("--json")
    arg = ap.parse_args()

    daten = {inv: lade(arg.ordner, arg.land, inv) for inv in ("bwi2002", "bwi2012", "bwi2022")}
    erg = {"land": arg.land, "perioden": {}}
    beob = []  # Beobachtungen für die Regression

    for a, b in PERIODEN:
        ecken_a, baeume_a = daten[a]
        ecken_b, baeume_b = daten[b]
        wzp_a = lebende_wzp(baeume_a)
        ecken_mit_b = {bb["_ecke"] for bb in baeume_b.values()}
        per = {"wiederholt": defaultdict(int), "schicksal": defaultdict(lambda: defaultdict(float)),
               "zuwachs": defaultdict(lambda: defaultdict(list)), "relG": defaultdict(list),
               "einwuchs": defaultdict(float), "ausgeschlossen": 0, "nichtpositiv": defaultdict(int)}
        ecken_beide = set()
        for key, ba in baeume_a.items():
            d_a = zahl(ba["dbh"])
            if stand(ba) not in LEBEND or not d_a or d_a < 70:
                continue
            if ba["_ecke"] not in ecken_mit_b:
                continue  # Trakteck in der Folgeinventur ohne Probebäume (z. B. Kahlfläche, nicht aufgenommen)
            ecken_beide.add(ba["_ecke"])
            art = gruppe(ba["tree_species"])
            n_ha = ZF / g_m2(d_a)
            bb = baeume_b.get(key)
            st = stand(bb) if bb else None
            if bb is None:
                fall = "abgang_ohne_kennung"
            elif st == "1":
                fall = "ueberlebt"
            elif st in GENUTZT:
                fall = "genutzt"
            elif st in ABGESTORBEN:
                fall = "abgestorben"
            elif st in SONSTIG:
                fall = "sonstiger_ausfall"
            else:
                fall = "anderes"
            per["schicksal"][art][fall + "_n"] += 1
            per["schicksal"][art][fall + "_nha"] += n_ha
            if fall != "ueberlebt":
                continue
            d_b = zahl(bb["dbh"])
            if not d_b:
                per["ausgeschlossen"] += 1
                continue
            t = jahre(ecken_a[ba["_ecke"]], ecken_b[ba["_ecke"]])
            dd = (d_b - d_a) / t
            if dd < -1.0 or dd > 25.0:  # Messfehler oder Verwechslung
                per["ausgeschlossen"] += 1
                continue
            per["wiederholt"][art] += 1
            ig = (math.pi / 4 * ((d_b / 10) ** 2 - (d_a / 10) ** 2)) / t  # cm²/a
            k = klasse(d_a)
            per["zuwachs"][art][k].append((dd, ig))
            per["zuwachs"][art]["alle"].append((dd, ig))
            dl = wzp_a[ba["_ecke"]]
            bal = ZF * sum(1 for x in dl if x > d_a)
            gst = ZF * len(dl)
            p = ecken_a[ba["_ecke"]]
            hs = int(p["elevation_level"]) if p["elevation_level"] else 2
            per["relG"][art].append((ba["_ecke"], ig / 1e4 / g_m2(d_a)))
            if ig > 0:
                beob.append({"art": art, "d": d_a / 10, "ig": ig, "bal": bal, "g": gst, "hs": hs,
                             "periode2": 1 if a == "bwi2012" else 0, "ecke": ba["_ecke"],
                             "alter": zahl(ba["tree_age"]) or zahl(p["stand_age"]), "periode": a})
            else:
                per["nichtpositiv"][art] += 1
        # Einwuchs: neue Probebäume (Kennziffer 0) an Ecken, die in beiden Inventuren Probebäume hatten
        for bb in baeume_b.values():
            d_b = zahl(bb["dbh"])
            if stand(bb) == "0" and bb["_ecke"] in ecken_beide and d_b and d_b >= 70:
                art = gruppe(bb["tree_species"])
                t = jahre(ecken_a[bb["_ecke"]], ecken_b[bb["_ecke"]]) if bb["_ecke"] in ecken_a else 10.0
                schl = "unter10cm" if d_b < 100 else "ab10cm"
                per["einwuchs"][art + "_" + schl + "_nha_a"] += ZF / g_m2(d_b) / t
                per["einwuchs"][art + "_" + schl + "_n"] += 1
        n_ecken = len(ecken_beide)
        # Zusammenfassen
        aus = {"ecken_in_beiden_inventuren": n_ecken, "ausgeschlossen_messfehler": per["ausgeschlossen"],
               "nicht_positiver_zuwachs": dict(per["nichtpositiv"]), "wiederholt": dict(per["wiederholt"]),
               "schicksal": {}, "zuwachs": {}, "relativer_g_zuwachs": {}, "einwuchs_je_ha_und_jahr": {}}
        for art, s in per["schicksal"].items():
            n = sum(v for k2, v in s.items() if k2.endswith("_n"))
            nha = sum(v for k2, v in s.items() if k2.endswith("_nha"))
            aus["schicksal"][art] = {"probebaeume_start": int(n)}
            for fall in ("ueberlebt", "genutzt", "abgestorben", "sonstiger_ausfall",
                         "abgang_ohne_kennung", "anderes"):
                aus["schicksal"][art][fall + "_anteil_grundflaeche"] = round(s[fall + "_n"] / n, 4)
                aus["schicksal"][art][fall + "_anteil_stammzahl"] = round(s[fall + "_nha"] / nha, 4)
        for art, kl in per["zuwachs"].items():
            aus["zuwachs"][art] = {}
            for k2, werte in kl.items():
                dds = sorted(w[0] for w in werte)
                igs = [w[1] for w in werte]
                aus["zuwachs"][art][k2] = {"n": len(werte), "id_mm_a": round(sum(dds) / len(dds), 2),
                                           "id_median_mm_a": round(dds[len(dds) // 2], 2),
                                           "ig_cm2_a": round(sum(igs) / len(igs), 2)}
        for art, werte in per["relG"].items():
            # je Ecke: Grundflächenzuwachs der Überlebenden / Grundfläche der Überlebenden am Start
            aus["relativer_g_zuwachs"][art] = round(sum(w[1] for w in werte) / len(werte), 4)
        flaeche = n_ecken  # jedes Trakteck mit Probebäumen = ein Stichprobenpunkt im bestockten Wald
        for k2, v in per["einwuchs"].items():
            if k2.endswith("_nha_a"):
                aus["einwuchs_je_ha_und_jahr"][k2] = round(v / flaeche, 2)
            else:
                aus["einwuchs_je_ha_und_jahr"][k2] = int(v)
        erg["perioden"][f"{a}-{b}"] = aus

    # Teilperioden 2012-2017-2022 an der Unterstichprobe der Kohlenstoffinventur 2017 (falls geladen)
    if os.path.exists(os.path.join(arg.ordner, f"tree_{arg.land}_ci2017.csv")):
        e3, b3 = daten["bwi2012"]
        e7, b7 = lade(arg.ordner, arg.land, "ci2017")
        e4, b4 = daten["bwi2022"]
        erg["teilperioden_ci2017"] = {}
        for art in ("Buche", "Fichte", "Kiefer", "Eiche"):
            r1, r2 = [], []
            for k, b in b7.items():
                if k not in b3 or k not in b4 or stand(b) != "1" or stand(b4[k]) != "1":
                    continue
                if gruppe(b3[k]["tree_species"]) != art:
                    continue
                d3, d7, d4 = zahl(b3[k]["dbh"]), zahl(b["dbh"]), zahl(b4[k]["dbh"])
                if not all((d3, d7, d4)) or min(d3, d7, d4) < 70:
                    continue
                try:
                    t3 = datetime.date.fromisoformat(e3[k[:2]]["acquisition_date"])
                    t7 = datetime.date.fromisoformat(e7[k[:2]]["acquisition_date"])
                    t4 = datetime.date.fromisoformat(e4[k[:2]]["acquisition_date"])
                except (TypeError, ValueError, KeyError):
                    continue
                j1, j2 = (t7 - t3).days / 365.25, (t4 - t7).days / 365.25
                if j1 < 3 or j2 < 3:
                    continue
                i1, i2 = (d7 - d3) / j1, (d4 - d7) / j2
                if -1 < i1 < 25 and -1 < i2 < 25:
                    r1.append(i1)
                    r2.append(i2)
            if len(r1) < 30:
                continue
            n = len(r1)
            dif = [y - x for x, y in zip(r1, r2)]
            md = sum(dif) / n
            sd = math.sqrt(sum((v - md) ** 2 for v in dif) / (n - 1))
            erg["teilperioden_ci2017"][art] = {"n": n, "id_2012_2017_mm_a": round(sum(r1) / n, 2),
                                               "id_2017_2022_mm_a": round(sum(r2) / n, 2),
                                               "differenz_se_mm_a": round(sd / math.sqrt(n), 3)}

    # Regression je Baumart
    erg["regression"] = {}
    namen = ["konstante", "ln_bhd", "bhd2", "bal", "g", "submontan", "montan", "periode_2012_2022"]
    for art in ("Buche", "Fichte", "Kiefer", "Eiche"):
        z = [o for o in beob if o["art"] == art]
        if len(z) < 200:
            continue
        x = [[1.0, math.log(o["d"]), o["d"] ** 2, o["bal"], o["g"], 1.0 if o["hs"] == 3 else 0.0,
              1.0 if o["hs"] >= 4 else 0.0, float(o["periode2"])] for o in z]
        y = [math.log(o["ig"]) for o in z]
        b, se, r2, s, res = kq(x, y)
        smear = sum(math.exp(r) for r in res) / len(res)  # Duan-Faktor für die Rücktransformation
        pred = [math.exp(sum(bi * xi for bi, xi in zip(b, xr))) * smear for xr in x]
        obs = [o["ig"] for o in z]
        om = sum(obs) / len(obs)
        r2o = 1 - sum((p - o) ** 2 for p, o in zip(pred, obs)) / sum((o - om) ** 2 for o in obs)
        rmse = math.sqrt(sum((p - o) ** 2 for p, o in zip(pred, obs)) / len(obs))
        erg["regression"][art] = {
            "n": len(z), "ecken": len({o["ecke"] for o in z}),
            "koeffizienten": {nm: {"b": round(bi, 6), "se": round(si, 6)} for nm, bi, si in zip(namen, b, se)},
            "r2_log": round(r2, 3), "s_log": round(s, 3), "smearing": round(smear, 3),
            "r2_original": round(r2o, 3), "rmse_cm2_a": round(rmse, 2), "mittel_beob_cm2_a": round(om, 2),
            "mittel_vorhersage_cm2_a": round(sum(pred) / len(pred), 2)}
        erg["regression"][art]["_b"] = b
        erg["regression"][art]["_smear"] = smear

    # Vergleich mit Ertragstafeln: Modellbestand nach Tafel (N, Dg, G) mit 15 Durchmesserquantilen
    if arg.tafeln:
        with open(arg.tafeln, encoding="utf-8") as f:
            tafeln = {e["id"]: e for e in json.load(f)}
        erg["tafelvergleich"] = []
        z_norm = [-1.83, -1.28, -0.97, -0.73, -0.52, -0.34, -0.17, 0.0, 0.17, 0.34, 0.52, 0.73, 0.97, 1.28, 1.83]
        for art, kuerzel, boni in (("Buche", "bu", ("h325", "h285")), ("Fichte", "fi", ("h35", "h31"))):
            reg = erg["regression"].get(art)
            if not reg:
                continue
            for bon in boni:
                for alter in (60, 80, 100):
                    n_ha = tafelwert(tafeln, f"et-{kuerzel}-{bon}-stammzahl", alter)
                    dg = tafelwert(tafeln, f"et-{kuerzel}-{bon}-dg", alter)
                    g_t = tafelwert(tafeln, f"et-{kuerzel}-{bon}-grundflaeche", alter)
                    ig_t = tafelwert(tafeln, f"et-{kuerzel}-{bon}-lfd-g-zuwachs", alter)
                    if None in (n_ha, dg, g_t, ig_t):
                        continue
                    ds = [dg * (1 + 0.2 * q) for q in z_norm]  # Variationskoeffizient 20 % angenommen
                    fak = g_t / sum(math.pi / 4 * (d / 100) ** 2 * n_ha / len(ds) for d in ds)
                    ds = [d * math.sqrt(fak) for d in ds]  # auf Tafelgrundfläche skalieren
                    summe = 0.0
                    for i, d in enumerate(ds):
                        bal = g_t * sum(1 for d2 in ds if d2 > d) / len(ds)
                        for per2 in (0.0, 1.0):
                            x = [1.0, math.log(d), d * d, bal, g_t, 0.0, 0.0, per2]
                            ig = math.exp(sum(bi * xi for bi, xi in zip(reg["_b"], x))) * reg["_smear"]
                            summe += ig * n_ha / len(ds) / 1e4 / 2  # Mittel beider Perioden
                    erg["tafelvergleich"].append({"art": art, "bonitaet": bon, "alter": alter,
                                                  "tafel_lfd_g_zuwachs": round(ig_t, 2),
                                                  "modell_g_zuwachs_ueberlebende": round(summe, 2)})
        # Beobachteter relativer Zuwachs je Altersklasse gegen Tafel (ig/G)
        erg["tafel_relativ"] = []
        for art, kuerzel, bon in (("Buche", "bu", "h325"), ("Fichte", "fi", "h35")):
            for lo, hi in ((40, 60), (60, 80), (80, 100), (100, 120), (120, 160)):
                for per_name in ("bwi2002", "bwi2012"):
                    z = [o for o in beob if o["art"] == art and o["periode"] == per_name and o["alter"]
                         and lo <= o["alter"] < hi]
                    if len(z) < 30:
                        continue
                    rel = sum(o["ig"] / 1e4 / g_m2(o["d"] * 10) for o in z) / len(z)
                    mitte = (lo + hi) / 2
                    ig_t = tafelwert(tafeln, f"et-{kuerzel}-{bon}-lfd-g-zuwachs", mitte)
                    g_t = tafelwert(tafeln, f"et-{kuerzel}-{bon}-grundflaeche", mitte)
                    erg["tafel_relativ"].append({"art": art, "alter": f"{lo}-{hi}", "periode": per_name,
                                                 "n": len(z), "beob_rel_g_zuwachs": round(rel, 4),
                                                 "tafel_rel_g_zuwachs": round(ig_t / g_t, 4) if ig_t else None})
    for reg in erg["regression"].values():
        reg.pop("_b", None)
        reg.pop("_smear", None)
    text = json.dumps(erg, ensure_ascii=False, indent=1)
    if arg.json:
        with open(arg.json, "w", encoding="utf-8") as f:
            f.write(text)
    print(text)
    return 0


if __name__ == "__main__":
    sys.exit(main())
