#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Tom Bombadil
"""Auswertung der Verjüngungsaufnahme der Bundeswaldinventur: Pflanzen je ha und Verbiss nach Baumart,
Größenklasse, Zaun, Grundfläche und Bestandestyp; Abhängigkeit des Verbisses von der Pflanzenzahl am
Trakteck (Verdünnung) und vom Anteil der Art (Seltenheit).

Datenquelle: Thünen-Institut, Bundeswaldinventur, Rohdaten der Web-API https://ci.thuenen.de/rest/v1/
(CC BY-SA 4.0, https://bwi.info/Download/de/). Abgeleitete Tabellen stehen unter derselben Lizenz.

Aufruf:
    python3 bwi_verjuengung.py PLOTORDNER VERJUENGUNGSORDNER [--json DATEI] [--laender 16,6,9,14,15,3]
    PLOTORDNER: plot_/tree_-Dateien von lade_bwi_api.py
    VERJUENGUNGSORDNER: regeneration_- und probekreis_-Dateien von lade_bwi_verjuengung.py
    --kreise ORDNER: probekreis_-Dateien, falls sie woanders liegen
    --kreis-fest: alle Größen auf 2 m hochrechnen (Fassung vor dem 23.12.2026, nur zum Vergleich)

Grundgesamtheit: begehbarer Holzboden (plot.forest_status = 5, accessibility = 1). Pflanzen je ha aus der
Zählung und der Fläche des Probekreises: ab 50 cm Höhe r = 2 m (795,8/ha je Pflanze). Pflanzen von 20–50 cm
zählt die Aufnahme auf r = 1 m (3.183,1/ha je Pflanze) und nur bei weniger als vier Pflanzen auf r = 2 m
(Aufnahmeanweisung BWI 2022, Abschnitt 5.4.2). Welcher Radius galt, steht je Punkt in
subplots_relative_position.radius. Die abgeleitete Spalte derived.regeneration.trees_per_hectare rechnet
immer mit 2 m und unterschätzt die Klasse 20–50 cm; sie dient hier nur noch zum Vergleich.
Verbissprozente: gezählte Pflanzen (jede gleich) und daneben je Pflanze mit der Fläche ihres Probekreises
gewichtet („_je_ha“); nur die gewichteten beziehen sich auf alle Pflanzen von 20–130 cm.
Leittriebverbiss: BWI 2022 Schlüssel 1 oder 4 (Terminalknospe in den letzten 12 Monaten), BWI 2012
Schlüssel 1; „mehrfach“ (2012: 2) und „Seitentriebe“ (2022: 3) getrennt ausgewiesen.
Nur Standardbibliothek; deterministisch (sortierte Schlüssel, feste Rundung).
"""
import argparse
import csv
import json
import math
import os
import sys
from collections import defaultdict

from bwi_zuwachs import gruppe as bwi_gruppe, stand as bwi_stand

ARTEN = ["buche", "fichte", "kiefer", "eiche", "laerche", "douglasie", "tanne", "alh", "aln"]
NAME = {"Buche": "buche", "Fichte": "fichte", "Kiefer": "kiefer", "Eiche": "eiche", "Lärche": "laerche",
        "Douglasie": "douglasie", "Tanne": "tanne", "ALH": "alh", "ALN": "aln"}
KLASSEN = {"0": "20-50cm", "1": "50-130cm", "2": "130cm-4.9cmBHD", "5": "5-6.9cmBHD", "6": "5-6.9cmBHD"}
AESER = ("0", "1")  # 20–130 cm: Äserhöhe Reh, Verbiss nur hier aufgenommen
LEITTRIEB = {"bwi2012": {"1"}, "bwi2022": {"1", "4"}}
WEITERER = {"bwi2012": {"2"}, "bwi2022": {"3"}}
G_KLASSEN = [(0, 0.01), (0.01, 12), (12, 20), (20, 28), (28, 36), (36, 1e9)]
ZF = 4.0


def je_pflanze(radius):
    """Pflanzen je ha, für die eine gezählte Pflanze auf einem Kreis mit diesem Radius (m) steht."""
    return 1e4 / (math.pi * radius ** 2)


def r(x, n=1):
    return None if x is None else round(x, n)


def lade_radien(ordner, land, inv):
    with open(os.path.join(ordner, f"probekreis_{land}_{inv}.csv"), encoding="utf-8") as f:
        return {z["plot_id"]: float(z["radius"]) for z in csv.DictReader(f)}


def lade(plotordner, vordner, land, inv, kreise=None):
    """kreise: Ordner der Probekreise; None: alle Pflanzen auf 2 m (alte Fassung)."""
    pp = os.path.join(plotordner, f"plot_{land}_{inv}.csv")
    pr = os.path.join(vordner, f"regeneration_{land}_{inv}.csv")
    if not (os.path.exists(pp) and os.path.exists(pr)):
        return None
    radien = lade_radien(kreise, land, inv) if kreise else None
    with open(pp, encoding="utf-8") as f:
        punkte = {p["id"]: p for p in csv.DictReader(f)
                  if p["forest_status"] == "5" and p["accessibility"] == "1"}
    G = defaultdict(float)
    Gart = defaultdict(lambda: defaultdict(float))
    pt = os.path.join(plotordner, f"tree_{land}_{inv}.csv")
    with open(pt, encoding="utf-8") as f:
        for b in csv.DictReader(f):
            if b["plot_id"] in punkte and bwi_stand(b) in ("0", "1") and b["tree_species"]:
                try:
                    d = float(b["dbh"]) / 10.0
                except ValueError:
                    continue
                if d >= 7.0:
                    G[b["plot_id"]] += ZF
                    Gart[b["plot_id"]][NAME[bwi_gruppe(b["tree_species"])]] += ZF
    zeilen = []
    with open(pr, encoding="utf-8") as f:
        for z in csv.DictReader(f):
            if z["plot_id"] not in punkte or not z["tree_species"]:
                continue
            n = int(z["tree_count"] or 0)
            # Klasse 0 (20–50 cm): aufgenommener Radius; ein Punkt ohne Angabe bricht ab, statt still 2 m anzunehmen
            radius = radien[z["plot_id"]] if radien is not None and z["tree_size_class"] == "0" else 2.0
            zeilen.append({"plot": z["plot_id"], "art": NAME[bwi_gruppe(z["tree_species"])],
                           "kl": z["tree_size_class"], "n": n, "ha": n * je_pflanze(radius),
                           "verbiss": z["browsing"], "einzel": z["protection_individual"] == "True"})
    return punkte, zeilen, G, Gart


def bestandestyp(gart, g):
    if g <= 0:
        return "ohne_oberstand"
    a = max(sorted(gart), key=lambda k: gart[k])
    return a if gart[a] / g >= 0.5 else "misch"


def pflanzen(punkte, zeilen, auswahl):
    """Mittlere Pflanzen je ha über die ausgewählten Traktecken je Art und Klasse."""
    ids = [p for p in sorted(punkte) if auswahl(p)]
    s = defaultdict(float)
    menge = set(ids)
    for z in zeilen:
        if z["plot"] in menge:
            s[(z["art"], KLASSEN.get(z["kl"], z["kl"]))] += z["ha"]
    n = len(ids)
    aus = {"ecken": n}
    if n == 0:
        return aus
    tab = {}
    for a in ARTEN:
        tab[a] = {k: r(s[(a, k)] / n, 0) for k in ("20-50cm", "50-130cm", "130cm-4.9cmBHD", "5-6.9cmBHD")}
    tab["summe"] = {k: r(sum(s[(a, k)] for a in ARTEN) / n, 0)
                    for k in ("20-50cm", "50-130cm", "130cm-4.9cmBHD", "5-6.9cmBHD")}
    aus["je_art_klasse"] = tab
    aus["aesung_20_130cm"] = r(sum(s[(a, k)] for a in ARTEN for k in ("20-50cm", "50-130cm")) / n, 0)
    aus["anteil_ecken_mit_aesungspflanzen"] = r(len({z["plot"] for z in zeilen if z["plot"] in menge and z["kl"] in AESER}) / n, 3)
    return aus


def verbiss(zeilen, inv, auswahl):
    zahl = defaultdict(int)
    lt = defaultdict(int)
    we = defaultdict(int)
    ha, lt_ha = defaultdict(float), defaultdict(float)
    for z in zeilen:
        if z["kl"] not in AESER or not auswahl(z):
            continue
        for key in ((z["art"], "20-130cm"), (z["art"], KLASSEN[z["kl"]]), ("alle", "20-130cm")):
            zahl[key] += z["n"]
            ha[key] += z["ha"]
            if z["verbiss"] in LEITTRIEB[inv]:
                lt[key] += z["n"]
                lt_ha[key] += z["ha"]
            if z["verbiss"] in WEITERER[inv]:
                we[key] += z["n"]
    aus = {}
    for key in sorted(zahl):
        n = zahl[key]
        aus.setdefault(key[0], {})[key[1]] = {"pflanzen": n, "leittrieb_prozent": r(100 * lt[key] / n),
                                              "leittrieb_prozent_je_ha": r(100 * lt_ha[key] / ha[key]),
                                              "weiterer_verbiss_prozent": r(100 * we[key] / n)}
    return aus


# ------------------------------------------------------------------------------------------------
# Logistische Regression (IRLS) mit nach Traktecke geclusterten Standardfehlern
# ------------------------------------------------------------------------------------------------
def loese(A, b):
    n = len(b)
    M = [list(A[i]) + [b[i]] for i in range(n)]
    for i in range(n):
        p = max(range(i, n), key=lambda k: abs(M[k][i]))
        M[i], M[p] = M[p], M[i]
        for k in range(i + 1, n):
            f = M[k][i] / M[i][i]
            for j in range(i, n + 1):
                M[k][j] -= f * M[i][j]
    x = [0.0] * n
    for i in range(n - 1, -1, -1):
        x[i] = (M[i][n] - sum(M[i][j] * x[j] for j in range(i + 1, n))) / M[i][i]
    return x


def invers(A):
    n = len(A)
    return [list(c) for c in zip(*[loese(A, [1.0 if i == j else 0.0 for i in range(n)]) for j in range(n)])]


def logit(daten, k):
    """daten: [(x[k], y_verbissen, n_gesamt, cluster)] → Koeffizienten, robuste Standardfehler."""
    beta = [0.0] * k
    for _ in range(50):
        H = [[0.0] * k for _ in range(k)]
        g = [0.0] * k
        for x, y, n, _c in daten:
            eta = sum(b * xi for b, xi in zip(beta, x))
            p = 1 / (1 + math.exp(-eta))
            w = n * p * (1 - p)
            for i in range(k):
                g[i] += x[i] * (y - n * p)
                for j in range(k):
                    H[i][j] += w * x[i] * x[j]
        d = loese(H, g)
        beta = [b + di for b, di in zip(beta, d)]
        if max(abs(v) for v in d) < 1e-10:
            break
    Hi = invers(H)
    cl = defaultdict(lambda: [0.0] * k)
    for x, y, n, c in daten:
        p = 1 / (1 + math.exp(-sum(b * xi for b, xi in zip(beta, x))))
        for i in range(k):
            cl[c][i] += x[i] * (y - n * p)
    B = [[sum(cl[c][i] * cl[c][j] for c in cl) for j in range(k)] for i in range(k)]
    V = [[sum(Hi[i][a] * B[a][b2] * Hi[b2][j] for a in range(k) for b2 in range(k)) for j in range(k)] for i in range(k)]
    return beta, [math.sqrt(V[i][i]) for i in range(k)]


def verduennung(sammlung, inv, arten):
    """Leittriebverbiss ~ Art + ln(Pflanzen 20–130 cm am Trakteck / 10 000) + ln(Anteil der Art)."""
    daten = []
    for land, (punkte, zeilen, G, Gart) in sammlung:
        nplot = defaultdict(float)
        nart = defaultdict(float)
        zaun = {p for p in punkte if punkte[p]["fence_regeneration"] == "True"}
        for z in zeilen:
            if z["kl"] in AESER:
                nplot[z["plot"]] += z["ha"]
                nart[(z["plot"], z["art"])] += z["ha"]
        agg = defaultdict(lambda: [0, 0])
        for z in zeilen:
            if z["kl"] not in AESER or z["einzel"] or z["plot"] in zaun or z["art"] not in arten:
                continue
            key = (z["plot"], z["art"])
            agg[key][0] += z["n"] * (z["verbiss"] in LEITTRIEB[inv])
            agg[key][1] += z["n"]
        for (pl, a), (y, n) in sorted(agg.items()):
            if n == 0:
                continue
            x = [1.0 if a == b else 0.0 for b in arten]
            x.append(math.log(nplot[pl] / 1e4))
            x.append(math.log(nart[(pl, a)] / nplot[pl]))
            daten.append((x, y, n, land + pl))
    if len(daten) < 50:
        return None
    k = len(arten) + 2
    beta, se = logit(daten, k)
    aus = {"datensaetze": len(daten), "pflanzen": sum(d[2] for d in daten),
           "elastizitaet_pflanzenzahl": r(beta[-2], 3), "se_pflanzenzahl": r(se[-2], 3),
           "elastizitaet_anteil_art": r(beta[-1], 3), "se_anteil_art": r(se[-1], 3),
           "achsenabschnitt_je_art": {a: r(beta[i], 3) for i, a in enumerate(arten)}}
    # Einfach: nur Pflanzenzahl, ohne Anteil
    daten2 = [(x[:-1], y, n, c) for x, y, n, c in daten]
    b2, s2 = logit(daten2, k - 1)
    aus["nur_pflanzenzahl"] = {"elastizitaet": r(b2[-1], 3), "se": r(s2[-1], 3)}
    return aus


def verbiss_nach_dichte(sammlung, inv):
    """Leittriebverbiss (alle Arten, ungezäunt, ohne Einzelschutz) nach Klassen der Pflanzenzahl am Trakteck."""
    grenzen = [0, 2000, 5000, 10000, 20000, 50000, 1e12]
    zahl = defaultdict(int)
    lt = defaultdict(int)
    for land, (punkte, zeilen, G, Gart) in sammlung:
        nplot = defaultdict(float)
        for z in zeilen:
            if z["kl"] in AESER:
                nplot[z["plot"]] += z["ha"]
        for z in zeilen:
            if z["kl"] not in AESER or z["einzel"] or punkte[z["plot"]]["fence_regeneration"] == "True":
                continue
            i = max(j for j in range(len(grenzen) - 1) if nplot[z["plot"]] >= grenzen[j])
            for key in ((i, z["art"]), (i, "alle")):
                zahl[key] += z["n"]
                lt[key] += z["n"] * (z["verbiss"] in LEITTRIEB[inv])
    aus = {}
    for (i, a) in sorted(zahl):
        if zahl[(i, a)] >= 30:
            aus.setdefault(f"{int(grenzen[i])}-{int(grenzen[i + 1]) if grenzen[i + 1] < 1e11 else 'mehr'}", {})[a] = {
                "pflanzen": zahl[(i, a)], "leittrieb_prozent": r(100 * lt[(i, a)] / zahl[(i, a)])}
    return aus


def auswerten(plotordner, vordner, laender, kreise=None):
    ergebnis = {"_quelle": "Thünen-Institut, Bundeswaldinventur, Rohdaten der Web-API https://ci.thuenen.de/rest/v1/ "
                           "(Tabellen plot, tree, regeneration, subplots_relative_position), CC BY-SA 4.0",
                "_lizenz": "CC BY-SA 4.0 (abgeleitet aus den BWI-Rohdaten), Namensnennung Thünen-Institut",
                "laender": {}, "verduennung": {}, "verbiss_nach_pflanzenzahl": {}}
    for inv in ("bwi2012", "bwi2022"):
        sammlung = []
        for land in laender:
            d = lade(plotordner, vordner, land, inv, kreise)
            if d is None:
                continue
            punkte, zeilen, G, Gart = d
            sammlung.append((land, d))
            zaun = {p for p in punkte if punkte[p]["fence_regeneration"] == "True"}
            e = {}
            e["pflanzen_alle"] = pflanzen(punkte, zeilen, lambda p: True)
            e["pflanzen_ungezaeunt"] = pflanzen(punkte, zeilen, lambda p: p not in zaun)
            e["pflanzen_gezaeunt"] = pflanzen(punkte, zeilen, lambda p: p in zaun)
            e["pflanzen_nach_grundflaeche"] = {
                f"{lo:g}-{hi:g}" if hi < 1e8 else f"ab {lo:g}": pflanzen(punkte, zeilen, lambda p, lo=lo, hi=hi: lo <= G.get(p, 0) < hi and p not in zaun)
                for lo, hi in G_KLASSEN}
            typen = sorted({bestandestyp(Gart[p], G.get(p, 0)) for p in punkte})
            e["pflanzen_nach_bestandestyp"] = {
                t: pflanzen(punkte, zeilen, lambda p, t=t: bestandestyp(Gart[p], G.get(p, 0)) == t and p not in zaun) for t in typen}
            e["verbiss_ungezaeunt_ohne_einzelschutz"] = verbiss(zeilen, inv, lambda z: z["plot"] not in zaun and not z["einzel"])
            e["verbiss_gezaeunt"] = verbiss(zeilen, inv, lambda z: z["plot"] in zaun)
            e["verbiss_einzelschutz"] = verbiss(zeilen, inv, lambda z: z["einzel"] and z["plot"] not in zaun)
            e["verbiss_alle"] = verbiss(zeilen, inv, lambda z: True)
            ergebnis["laender"].setdefault(land, {})[inv] = e
        arten = ["buche", "fichte", "kiefer", "eiche", "laerche", "douglasie", "tanne", "alh", "aln"]
        th = [s for s in sammlung if s[0] == "16"]
        if th:
            ergebnis["verduennung"].setdefault("16", {})[inv] = verduennung(th, inv, [a for a in arten if a not in ("douglasie", "tanne")])
            ergebnis["verbiss_nach_pflanzenzahl"].setdefault("16", {})[inv] = verbiss_nach_dichte(th, inv)
        if len(sammlung) > 1:
            ergebnis["verduennung"].setdefault("alle", {})[inv] = verduennung(sammlung, inv, arten)
            ergebnis["verbiss_nach_pflanzenzahl"].setdefault("alle", {})[inv] = verbiss_nach_dichte(sammlung, inv)
            # gepoolt: gezäunt gegen ungezäunt
            pool_z, pool_u = defaultdict(lambda: [0, 0]), defaultdict(lambda: [0, 0])
            pool_ha = defaultdict(lambda: [0.0, 0.0])
            pz, pu = defaultdict(float), defaultdict(float)
            ez, eu = 0, 0
            for land, (punkte, zeilen, G, Gart) in sammlung:
                zaun = {p for p in punkte if punkte[p]["fence_regeneration"] == "True"}
                ez += len(zaun)
                eu += len(punkte) - len(zaun)
                for z in zeilen:
                    gez = z["plot"] in zaun
                    if z["kl"] in AESER and not z["einzel"]:
                        h = pool_ha[(z["art"], gez)]
                        h[0] += z["ha"] * (z["verbiss"] in LEITTRIEB[inv])
                        h[1] += z["ha"]
                        t = (pool_z if gez else pool_u)[z["art"]]
                        t[0] += z["n"] * (z["verbiss"] in LEITTRIEB[inv])
                        t[1] += z["n"]
                    (pz if gez else pu)[(z["art"], KLASSEN.get(z["kl"], z["kl"]))] += z["ha"]
            ergebnis.setdefault("zaun_gepoolt", {})[inv] = {
                "ecken_gezaeunt": ez, "ecken_ungezaeunt": eu,
                "leittrieb_prozent": {a: {"gezaeunt": r(100 * pool_z[a][0] / pool_z[a][1]) if pool_z[a][1] >= 30 else None,
                                          "ungezaeunt": r(100 * pool_u[a][0] / pool_u[a][1]) if pool_u[a][1] else None,
                                          "pflanzen_gezaeunt": pool_z[a][1],
                                          "ungezaeunt_je_ha": r(100 * pool_ha[(a, False)][0] / pool_ha[(a, False)][1]) if pool_ha[(a, False)][1] else None,
                                          "gezaeunt_je_ha": r(100 * pool_ha[(a, True)][0] / pool_ha[(a, True)][1]) if pool_z[a][1] >= 30 else None} for a in arten},
                "pflanzen_je_ha": {a: {k: {"gezaeunt": r(pz[(a, k)] / ez, 0) if ez else None, "ungezaeunt": r(pu[(a, k)] / eu, 0)}
                                       for k in ("20-50cm", "50-130cm", "130cm-4.9cmBHD", "5-6.9cmBHD")} for a in arten}}
    return ergebnis


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("plotordner")
    ap.add_argument("verjuengungsordner")
    ap.add_argument("--json")
    ap.add_argument("--laender", default="16,6,9,14,15,3")
    ap.add_argument("--kreise")
    ap.add_argument("--kreis-fest", action="store_true")
    a = ap.parse_args()
    kreise = None if a.kreis_fest else a.kreise or a.verjuengungsordner
    erg = auswerten(a.plotordner, a.verjuengungsordner, a.laender.split(","), kreise)
    text = json.dumps(erg, ensure_ascii=False, indent=1, sort_keys=True)
    if a.json:
        with open(a.json, "w", encoding="utf-8") as f:
            f.write(text + "\n")
    else:
        print(text)
    return 0


if __name__ == "__main__":
    sys.exit(main())
