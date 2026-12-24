#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Tom Bombadil
"""Kalibrierung des Simulationskerns (Einzelbaummodell) an den Rohdaten der Bundeswaldinventur.

Erzeugt simulation/kern/koeffizienten.json reproduzierbar (zwei Läufe ergeben dieselbe Datei).

Aufruf:
    python3 werkzeuge/kalibrierung/kalibriere_kern.py DATENORDNER [--aus PFAD] [--datum JJJJ-MM-TT]

DATENORDNER enthält die CSV-Dateien, die lade_bwi_api.py schreibt (plot_<land>_<inventur>.csv,
tree_<land>_<inventur>.csv). Thüringen (16) ist Pflicht; liegen die Nachbarländer Hessen (6),
Bayern (9), Sachsen (14), Sachsen-Anhalt (15) und Niedersachsen (3) im Ordner, werden ihre Bäume
für Douglasie und Tanne hinzugenommen (in Thüringen zu wenige Bäume).

Teilmodelle (Herleitung im Kopf der jeweiligen Funktion, Ergebnisse in der JSON-Datei):
  1. Standortgüte: Oberhöhenbonität H100 aus Baumhöhe und Alter über eine an die
     NW-FVA-Ertragstafeln angepasste Oberhöhenfächer-Funktion (Chapman-Richards, anamorph).
  2. Grundflächenzuwachs: E[ig] = exp(x b) mit x aus ln(BHD), BHD², BAL, G, Bonität, Höhenstufe,
     Periode; Quasi-Poisson-PML auf der Originalskala (keine Rücktransformation nötig; Vergleich mit
     log-OLS und Duan-Faktor); Auswahl der Modellform durch Kreuzvalidierung nach Trakten;
     robuste Standardfehler über Trakt-Cluster.
  3. Höhe: Höhenkurve nach Petterson/Näslund, linearisiert, mit Bonität und Bestandesgrößen;
     Vergleich mit dem h/d-Modell von Sharma u. a. 2019 (Kennzahl ebm-sharma-hd-verhaeltnis).
  4. Mortalität: jährliche Sterberate (cloglog mit Expositionszeit) aus BWI 2012-2022,
     Nutzung als Zensierung; Grundsterblichkeit über die Unterstichprobe 2012-2017 (vor 2018).
  5. Einwuchs: Rate über die Derbholzschwelle je ha und Jahr (Quasi-Poisson) in Abhängigkeit
     von der Grundfläche; Artenzusammensetzung als Mischung aus örtlichem Samenbaumanteil und
     Hintergrund (EM-Schätzung); Ansamungsrate der Verjüngungsschicht so, dass deren
     Gleichgewichtsfluss den BWI-Einwuchs trifft.
  6. Volumen: Derbholzformzahl f(BHD, H) der NW-FVA (TreeGrOSS-Modelleinstellungen 2019, CC BY 4.0), nicht
     angepasst, sondern übernommen; Vergleich mit den Ertragstafeln und untere Höhengrenze aus den Tafeln.
  7. Prüfung: Kreuzvalidierung nach Trakten, Rückvorhersage zwischen den Perioden
     2002-2012 und 2012-2022.

Nur Standardbibliothek. Lizenz der erzeugten Koeffizienten: CC BY-SA 4.0 (abgeleitet aus den
BWI-Rohdaten des Thünen-Instituts, CC BY-SA 4.0, und den NW-FVA-Ertragstafeln, CC BY 4.0).
"""
import argparse
import csv
import datetime
import json
import math
import os
import sys
from collections import defaultdict

HIER = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.normpath(os.path.join(HIER, "..", ".."))
sys.path.insert(0, HIER)
from bwi_zuwachs import gruppe as bwi_gruppe, stand as bwi_stand  # noqa: E402

FRISCHTOTE = True  # frisch abgestorbene Bäume (damage_dead) zählen als tot; --ohne-frischtote rechnet wie bis 24.12.2026

KALIBRIERDATUM = "2026-12-19"
ZF = 4.0  # Zählfaktor der Winkelzählprobe (m²/ha je Probebaum), Aufnahmeanweisung BWI 2022, 2.5.1
LEBEND = ("0", "1")
GENUTZT = ("2", "3", "12")
ABGESTORBEN = ("4", "5")
NACHBARN = ("6", "9", "14", "15", "3")

ARTEN = ["buche", "fichte", "kiefer", "eiche", "laerche", "douglasie", "tanne", "alh", "aln"]
NAME = {"Buche": "buche", "Fichte": "fichte", "Kiefer": "kiefer", "Eiche": "eiche", "Lärche": "laerche",
        "Douglasie": "douglasie", "Tanne": "tanne", "ALH": "alh", "ALN": "aln"}
ANZEIGE = {"buche": "Buche", "fichte": "Fichte", "kiefer": "Kiefer", "eiche": "Eiche", "laerche": "Lärche",
           "douglasie": "Douglasie", "tanne": "Tanne", "alh": "Andere Laubbäume hoher Lebensdauer",
           "aln": "Andere Laubbäume niedriger Lebensdauer"}
# Ertragstafel, deren Oberhöhenfächer und Formzahl eine Art nutzt (Spielannahme für Arten ohne Tafel)
TAFEL = {"buche": "bu", "fichte": "fi", "kiefer": "ki", "eiche": "ei", "douglasie": "dgl",
         "tanne": "fi", "laerche": "ki", "alh": "bu", "aln": "ki"}
MIT_NACHBARN = ("douglasie", "tanne")
PERIODENNAME = {"bwi2002": "2002-2012", "bwi2012": "2012-2022"}


# ---------------------------------------------------------------------------------------------
# Hilfsfunktionen: Zahlen runden, lineare Algebra
# ---------------------------------------------------------------------------------------------

def r6(x):
    """Auf 6 signifikante Stellen runden (stabile, lesbare JSON-Ausgabe)."""
    if x is None or isinstance(x, bool) or isinstance(x, int):
        return x
    if not math.isfinite(x):
        return None
    if x == 0:
        return 0.0
    return float(f"{x:.6g}")


def rund(obj):
    if isinstance(obj, dict):
        return {k: rund(v) for k, v in obj.items()}
    if isinstance(obj, (list, tuple)):
        return [rund(v) for v in obj]
    if isinstance(obj, float):
        return r6(obj)
    return obj


class SingulaerError(ValueError):
    """Spalte i ist (nahezu) linear abhängig von den vorherigen."""

    def __init__(self, spalte):
        super().__init__(f"singuläre Matrix (Spalte {spalte})")
        self.spalte = spalte


def invertiere(a):
    k = len(a)
    skala = [abs(a[i][i]) or 1.0 for i in range(k)]
    m = [list(r) + [1.0 if i == j else 0.0 for j in range(k)] for i, r in enumerate(a)]
    for i in range(k):
        piv = max(range(i, k), key=lambda r: abs(m[r][i]))
        if abs(m[piv][i]) < 1e-9 * skala[i]:
            raise SingulaerError(i)
        m[i], m[piv] = m[piv], m[i]
        f = m[i][i]
        m[i] = [v / f for v in m[i]]
        mi = m[i]
        for r in range(k):
            if r != i and m[r][i] != 0.0:
                fr = m[r][i]
                m[r] = [vr - fr * vi for vr, vi in zip(m[r], mi)]
    return [r[k:] for r in m]


def matvec(a, v):
    return [sum(x * y for x, y in zip(r, v)) for r in a]


def kq(X, y, w=None, cluster=None):
    """Gewichtete kleinste Quadrate (Normalgleichungen). Rückgabe: b, se, se_cluster, Residuen, s."""
    k_voll = len(X[0])
    aktiv = [j for j in range(k_voll) if j == 0 or schaetzbar([x[j] for x in X])]
    if len(aktiv) < k_voll:  # Spalten ohne Werte (z. B. Höhenstufe nicht besetzt): Koeffizient 0
        b, se, se_c, res, s = kq([[x[j] for j in aktiv] for x in X], y, w, cluster)
        bv, sev = [0.0] * k_voll, [0.0] * k_voll
        sec = [0.0] * k_voll if se_c is not None else None
        for i, j in enumerate(aktiv):
            bv[j], sev[j] = b[i], se[i]
            if sec is not None:
                sec[j] = se_c[i]
        return bv, sev, sec, res, s
    k = k_voll
    n = len(y)
    if w is None:
        w = [1.0] * n
    xtx = [[0.0] * k for _ in range(k)]
    xty = [0.0] * k
    for x, yi, wi in zip(X, y, w):
        for i in range(k):
            xi = x[i] * wi
            xty[i] += xi * yi
            row = xtx[i]
            for j in range(i, k):
                row[j] += xi * x[j]
    for i in range(k):
        for j in range(i):
            xtx[i][j] = xtx[j][i]
    try:
        inv = invertiere(xtx)
    except SingulaerError as fehler:  # abhängige Spalte weglassen, Koeffizient 0
        j = fehler.spalte
        b, se, se_c, res, s = kq([x[:j] + x[j + 1:] for x in X], y, w, cluster)
        ein = lambda v: v[:j] + [0.0] + v[j:] if v is not None else None  # noqa: E731
        return ein(b), ein(se), ein(se_c), res, s
    b = matvec(inv, xty)
    res = [yi - sum(bi * xi for bi, xi in zip(b, x)) for x, yi in zip(X, y)]
    sse = sum(wi * r * r for r, wi in zip(res, w))
    s2 = sse / max(1, n - k)
    se = [math.sqrt(max(0.0, s2 * inv[i][i])) for i in range(k)]
    se_c = None
    if cluster is not None:
        se_c = sandwich(X, [wi * r for wi, r in zip(w, res)], inv, cluster, n, k)
    return b, se, se_c, res, math.sqrt(s2)


def schaetzbar(spalte):
    """Spalte mit Werten; 0/1-Spalten (Höhenstufen) brauchen je Ausprägung mindestens 10 Fälle."""
    if all(v in (0.0, 1.0) for v in spalte):
        eins = sum(spalte)
        return min(eins, len(spalte) - eins) >= 10
    return any(v != 0.0 for v in spalte)


def aktive_spalten(X):
    """Spalten, die schätzbar und nicht linear abhängig sind (Prüfung über X'X)."""
    aktiv = [j for j in range(len(X[0])) if j == 0 or schaetzbar([x[j] for x in X])]
    while True:
        k = len(aktiv)
        xtx = [[sum(x[aktiv[i]] * x[aktiv[j]] for x in X) for j in range(k)] for i in range(k)]
        try:
            invertiere(xtx)
            return aktiv
        except SingulaerError as fehler:
            aktiv = aktiv[:fehler.spalte] + aktiv[fehler.spalte + 1:]


def sandwich(X, score_faktor, brot, cluster, n, k):
    """Cluster-robuste Kovarianz (Liang-Zeger) mit Kleinstichprobenfaktor; gibt Standardfehler."""
    summen = {}
    reihenfolge = []
    for x, u, g in zip(X, score_faktor, cluster):
        if g not in summen:
            summen[g] = [0.0] * k
            reihenfolge.append(g)
        s = summen[g]
        for i in range(k):
            s[i] += x[i] * u
    fleisch = [[0.0] * k for _ in range(k)]
    for g in reihenfolge:
        s = summen[g]
        for i in range(k):
            for j in range(k):
                fleisch[i][j] += s[i] * s[j]
    G = len(reihenfolge)
    faktor = G / max(1, G - 1) * (n - 1) / max(1, n - k)
    tmp = [[sum(brot[i][m] * fleisch[m][j] for m in range(k)) for j in range(k)] for i in range(k)]
    v = [[sum(tmp[i][m] * brot[m][j] for m in range(k)) * faktor for j in range(k)] for i in range(k)]
    return [math.sqrt(max(0.0, v[i][i])) for i in range(k)]


def glm(X, y, familie, offset=None, gewicht=None, cluster=None, iterationen=60, start_spalten=1):
    """IRLS für 'cloglog' (Bernoulli, P = 1 - exp(-exp(eta))) und 'poisson' (log, Quasi-Poisson).

    eta = X b + offset. Rückgabe: b, se (modellbasiert), se_cluster, mu, Gütemaße.
    Nicht schätzbare oder linear abhängige Spalten erhalten den Koeffizienten 0."""
    aktiv = aktive_spalten(X)
    if len(aktiv) < len(X[0]):
        b, se, se_c, mus, gf = glm([[x[j] for j in aktiv] for x in X], y, familie, offset, gewicht, cluster,
                                   iterationen, min(start_spalten, len(aktiv)))
        voll = lambda v: None if v is None else [v[aktiv.index(j)] if j in aktiv else 0.0  # noqa: E731
                                                 for j in range(len(X[0]))]
        return voll(b), voll(se), voll(se_c), mus, gf
    n, k = len(y), len(X[0])
    if offset is None:
        offset = [0.0] * n
    if gewicht is None:
        gewicht = [1.0] * n
    b = [0.0] * k
    if familie == "poisson":
        m0 = sum(yi * wi for yi, wi in zip(y, gewicht)) / sum(gewicht)
        b[0] = math.log(max(m0, 1e-9))
    else:
        m0 = max(1e-6, sum(y) / n)
        for j in range(start_spalten):  # Achsenabschnitte (je Art) gleich vorbelegen
            b[j] = math.log(-math.log(1 - m0)) - sum(offset) / n
    for _ in range(iterationen):
        Wz, W = [], []
        for x, yi, oi, gi in zip(X, y, offset, gewicht):
            eta = sum(bj * xj for bj, xj in zip(b, x)) + oi
            if familie == "poisson":
                mu = math.exp(min(eta, 50))
                dmu, var = mu, max(mu, 1e-12)
            else:
                e = math.exp(min(eta, 30))
                mu = min(1 - 1e-12, max(1e-12, 1 - math.exp(-e)))
                dmu, var = max(e * math.exp(-e), 1e-300), mu * (1 - mu)
            W.append(gi * dmu * dmu / var)
            Wz.append(eta - oi + (yi - mu) / dmu)
        bneu, _, _, _, _ = kq(X, Wz, W)
        diff = max(abs(a - c) for a, c in zip(b, bneu))
        b = bneu
        if diff < 1e-10:
            break
    xtwx = [[0.0] * k for _ in range(k)]
    scores, mus = [], []
    dev, dev0 = 0.0, 0.0
    ybar = sum(yi * gi for yi, gi in zip(y, gewicht)) / sum(gewicht)
    for x, yi, oi, gi in zip(X, y, offset, gewicht):
        eta = sum(bj * xj for bj, xj in zip(b, x)) + oi
        if familie == "poisson":
            mu = math.exp(min(eta, 50))
            dmu, var = mu, max(mu, 1e-12)
            dev += 2 * gi * ((yi * math.log(yi / mu) if yi > 0 else 0.0) - (yi - mu))
            mu0 = ybar * math.exp(oi)
            dev0 += 2 * gi * ((yi * math.log(yi / mu0) if yi > 0 else 0.0) - (yi - mu0))
        else:
            e = math.exp(min(eta, 30))
            mu = min(1 - 1e-12, max(1e-12, 1 - math.exp(-e)))
            dmu, var = max(e * math.exp(-e), 1e-300), mu * (1 - mu)
            dev += -2 * (yi * math.log(mu) + (1 - yi) * math.log(1 - mu))
        mus.append(mu)
        wi = gi * dmu * dmu / var
        for i in range(k):
            for j in range(k):
                xtwx[i][j] += x[i] * wi * x[j]
        scores.append(gi * (yi - mu) * dmu / var)
    inv = invertiere(xtwx)
    phi = 1.0
    if familie == "poisson":  # Quasi-Poisson: Überdispersion schätzen
        phi = sum(gi * (yi - mu) ** 2 / max(mu, 1e-12) for yi, mu, gi in zip(y, mus, gewicht)) / max(1, n - k)
    se = [math.sqrt(max(0.0, phi * inv[i][i])) for i in range(k)]
    se_c = sandwich(X, scores, inv, cluster, n, k) if cluster is not None else None
    return b, se, se_c, mus, {"deviance": dev, "deviance_null": dev0 if familie == "poisson" else None,
                              "dispersion": phi}


def quantile(v):
    v = sorted(x for x in v if x is not None)
    if not v:
        return None

    def q(p):
        return v[min(len(v) - 1, int(p * (len(v) - 1) + 0.5))]
    return {"min": v[0], "p01": q(0.01), "p50": q(0.5), "p99": q(0.99), "max": v[-1]}


def fehlermasse(paare):
    """paare: Liste (beobachtet, vorhergesagt)."""
    n = len(paare)
    if n == 0:
        return None
    ob = [p[0] for p in paare]
    om = sum(ob) / n
    pm = sum(p[1] for p in paare) / n
    sse = sum((p[1] - p[0]) ** 2 for p in paare)
    sst = sum((v - om) ** 2 for v in ob)
    return {"n": n, "mittel_beob": om, "mittel_vorh": pm, "bias": pm - om, "rmse": math.sqrt(sse / n),
            "r2": 1 - sse / sst if sst > 0 else None, "bias_prozent": 100 * (pm - om) / om if om else None}


# ---------------------------------------------------------------------------------------------
# Daten
# ---------------------------------------------------------------------------------------------

def zahl(text):
    try:
        v = float(text)
        return v if math.isfinite(v) else None
    except (TypeError, ValueError):
        return None


def g_m2(d_cm):
    return math.pi / 4 * (d_cm / 100.0) ** 2


def lade_inventur(ordner, land, inv):
    pfad_p = os.path.join(ordner, f"plot_{land}_{inv}.csv")
    pfad_t = os.path.join(ordner, f"tree_{land}_{inv}.csv")
    if not (os.path.exists(pfad_p) and os.path.exists(pfad_t)):
        return None
    punkte = {}
    with open(pfad_p, encoding="utf-8") as f:
        for p in csv.DictReader(f):
            punkte[p["id"]] = p
    ecken, baeume = {}, {}
    for p in punkte.values():
        ecken[(land, p["cluster_name"], p["plot_name"])] = p
    with open(pfad_t, encoding="utf-8") as f:
        for b in csv.DictReader(f):
            p = punkte.get(b["plot_id"])
            if p is None or not b["tree_species"]:
                continue
            e = (land, p["cluster_name"], p["plot_name"])
            baeume[e + (b["tree_number"],)] = {
                "ecke": e, "art": NAME[bwi_gruppe(b["tree_species"])], "status": bwi_stand(b) if FRISCHTOTE else b["tree_status"],
                "d": (zahl(b["dbh"]) or 0) / 10.0, "dh": b["dbh_height"], "h": (zahl(b["tree_height"]) or 0) / 10.0,
                "alter": zahl(b["tree_age"]), "schicht": b["stand_layer"]}
    return ecken, baeume


def jahre(pa, pb):
    try:
        a = datetime.date.fromisoformat(pa["acquisition_date"])
        b = datetime.date.fromisoformat(pb["acquisition_date"])
        t = (b - a).days / 365.25
        return t if 3 <= t <= 15 else None
    except (TypeError, ValueError, KeyError):
        return None


def eckenstatistik(baeume):
    """Lebende WZP-Probebäume je Trakteck (BHD ab 7 cm) mit Bestandesgrößen."""
    je = defaultdict(list)
    for key in sorted(baeume):
        b = baeume[key]
        if b["status"] in LEBEND and b["d"] >= 7.0:
            je[b["ecke"]].append(b)
    stat = {}
    for e in sorted(je):
        bl = je[e]
        n_ha = sum(ZF / g_m2(b["d"]) for b in bl)
        G = ZF * len(bl)
        dq = math.sqrt(G / n_ha / (math.pi / 4)) * 100
        anteile = defaultdict(float)
        for b in bl:
            anteile[b["art"]] += 1.0 / len(bl)
        klein = sum(ZF / g_m2(b["d"]) for b in bl if b["d"] < 15.0)
        stat[e] = {"G": G, "N": n_ha, "dq": dq, "baeume": bl, "anteile": dict(sorted(anteile.items())),
                   "n_klein": klein}
    return stat


def bal(stat_e, d):
    return ZF * sum(1 for b in stat_e["baeume"] if b["d"] > d)


# ---------------------------------------------------------------------------------------------
# 1. Standortgüte: Oberhöhenfächer aus den Ertragstafeln
# ---------------------------------------------------------------------------------------------

def lade_kennzahlen():
    alle = {}
    ordner = os.path.join(REPO, "wissen", "zahlen")
    for name in sorted(os.listdir(ordner)):
        if name.endswith(".json"):
            with open(os.path.join(ordner, name), encoding="utf-8") as f:
                for e in json.load(f):
                    alle[e["id"]] = e
    return alle


def tafelbonitaeten(kz, kuerzel):
    boni = []
    for kid in sorted(kz):
        if kid.startswith(f"et-{kuerzel}-h") and kid.endswith("-oberhoehe"):
            teil = kid.split("-")[2][1:]
            boni.append(float(teil) / 10 if len(teil) == 3 else float(teil))
    return sorted(boni)


def tafelkennung(kuerzel, h100, groesse):
    t = f"{h100:.1f}"
    t = t[:-2] if t.endswith(".0") else t.replace(".", "")
    return f"et-{kuerzel}-h{t}-{groesse}"


def oberhoehenfaecher(kz):
    """Anamorphe Chapman-Richards-Funktion je Tafel: ho(a,S) = 1,3 + (S-1,3)·((1-e^(-k a))/(1-e^(-100 k)))^c.

    Eigene Anpassung (Gitter- und Feinsuche über k und c) an alle Oberhöhenreihen der
    NW-FVA-Ertragstafeln (Kennzahlen et-*-h*-oberhoehe). ho(100, S) = S gilt exakt."""
    erg = {}
    for kuerzel in ("bu", "fi", "ki", "ei", "dgl"):
        punkte, ids = [], []
        for h100 in tafelbonitaeten(kz, kuerzel):
            kid = tafelkennung(kuerzel, h100, "oberhoehe")
            ids.append(kid)
            for a, h in kz[kid]["reihe"]:
                punkte.append((a, h, h100))

        def sse(k, c):
            s = 0.0
            nenner = 1 - math.exp(-100 * k)
            for a, h, S in punkte:
                p = 1.3 + (S - 1.3) * ((1 - math.exp(-k * a)) / nenner) ** c
                s += (p - h) ** 2
            return s
        best = None
        for i in range(1, 60):
            k = 0.002 * i
            for j in range(1, 41):
                c = 0.1 * j
                v = sse(k, c)
                if best is None or v < best[0]:
                    best = (v, k, c)
        _, k, c = best
        sk, sc = 0.001, 0.05
        for _ in range(80):
            verbessert = False
            for dk, dc in ((sk, 0), (-sk, 0), (0, sc), (0, -sc)):
                kn, cn = k + dk, c + dc
                if kn <= 0 or cn <= 0:
                    continue
                v = sse(kn, cn)
                if v < best[0]:
                    best = (v, kn, cn)
                    k, c = kn, cn
                    verbessert = True
            if not verbessert:
                sk /= 2
                sc /= 2
        erg[kuerzel] = {"k": k, "c": c, "rmse_m": math.sqrt(best[0] / len(punkte)), "n_punkte": len(punkte),
                        "alter_bereich": [min(p[0] for p in punkte), max(p[0] for p in punkte)],
                        "kennzahlen": ids}
    return erg


def bonitaet(faecher, kuerzel, alter, hoehe):
    f = faecher[kuerzel]
    k, c = f["k"], f["c"]
    if alter is None or alter < 15 or hoehe <= 2.0:
        return None
    r = (1 - math.exp(-k * alter)) / (1 - math.exp(-100 * k))
    return 1.3 + (hoehe - 1.3) / r ** c


def standortguete(daten, faecher):
    """Bonität je Trakteck und Art: stärkster Baum der Art mit gemessener Höhe, Mittel über die
    Inventuren. Werte außerhalb 8-55 m verworfen."""
    werte = defaultdict(list)
    for (land, inv) in sorted(daten):
        _, baeume = daten[(land, inv)]
        beste = {}
        for key in sorted(baeume):
            b = baeume[key]
            if b["status"] not in LEBEND or b["h"] <= 0 or b["d"] < 7 or not b["alter"]:
                continue
            k2 = (b["ecke"], b["art"])
            if k2 not in beste or b["d"] > beste[k2]["d"]:
                beste[k2] = b
        for k2 in sorted(beste):
            b = beste[k2]
            si = bonitaet(faecher, TAFEL[b["art"]], b["alter"], b["h"])
            if si is not None and 8 <= si <= 55:
                werte[(b["ecke"], b["art"])].append(si)
    return {k: sum(v) / len(v) for k, v in werte.items()}


ANTEIL_OBERSCHICHT = 0.8  # Höhenmessbäume mit BHD >= 0,8 · größter gemessener BHD der Art am Trakteck


def bonitaet_messungen(daten, faecher):
    """Alle Bonitätswerte je Trakteck und Art: {(ecke, art): {baumnummer: [(inventur, bhd, si)]}}
    und der größte BHD der Höhenmessbäume je Trakteck, Art und Inventur."""
    mess = defaultdict(lambda: defaultdict(list))
    dmax = defaultdict(float)
    for (land, inv) in sorted(daten):
        _, baeume = daten[(land, inv)]
        for key in sorted(baeume):
            b = baeume[key]
            if b["status"] not in LEBEND or b["h"] <= 0 or b["d"] < 7 or not b["alter"]:
                continue
            si = bonitaet(faecher, TAFEL[b["art"]], b["alter"], b["h"])
            if si is None or not 8 <= si <= 55:
                continue
            mess[(b["ecke"], b["art"])][key[-1]].append((inv, b["d"], si))
            dmax[(b["ecke"], b["art"], inv)] = max(dmax[(b["ecke"], b["art"], inv)], b["d"])
    return mess, dmax


def bonitaet_varianzkomponenten(mess):
    """Fehlervarianz einer Bonitätsschätzung je Art aus Wiederholungen (eigene Rechnung):
    sigma2_einzelbaum = Var(si Baum 1 - si Baum 2)/2 für die zwei stärksten Höhenmessbäume derselben
    Art am selben Trakteck in derselben Inventur; sigma2_wiederholung = Var(Differenz)/2 für denselben
    Baum in zwei Inventuren; sigma2_baum = Differenz beider (baumeigene Abweichung von H100).
    Fehler, die alle Bäume eines Traktecks teilen (vor allem das je Schicht vergebene Alter), sind
    darin nicht enthalten; die Reliabilität ist deshalb eine Obergrenze, die Korrektur eine Untergrenze."""
    erg = {}
    for art in ARTEN:
        d_baeume, d_wdh, mittel = [], [], []
        for (e, a) in sorted(mess):
            if a != art:
                continue
            je_inv = defaultdict(list)
            for tn in sorted(mess[(e, a)]):
                ms = sorted(mess[(e, a)][tn])
                for inv, d, si in ms:
                    je_inv[inv].append((d, si))
                for i in range(len(ms) - 1):
                    d_wdh.append(ms[i + 1][2] - ms[i][2])
            for inv in sorted(je_inv):
                v = sorted(je_inv[inv], key=lambda x: (-x[0], x[1]))
                if len(v) >= 2:
                    d_baeume.append(v[0][1] - v[1][1])
        if len(d_baeume) < 30 or len(d_wdh) < 30:
            continue

        def var(x):
            m = sum(x) / len(x)
            return sum((v - m) ** 2 for v in x) / len(x)
        s_tot, s_eps = var(d_baeume) / 2, var(d_wdh) / 2
        erg[art] = {"sigma2_einzelbaum_m2": s_tot, "sigma2_wiederholung_m2": s_eps,
                    "sigma2_baum_m2": max(0.0, s_tot - s_eps), "paare_baeume": len(d_baeume),
                    "paare_wiederholung": len(d_wdh), "drift_gleicher_baum_m_je_inventur": sum(d_wdh) / len(d_wdh)}
    return erg


def standortguete_mehrbaum(mess, dmax, vk):
    """Bonität W je Trakteck und Art als Mittel über alle Höhenmessbäume der Oberschicht
    (BHD >= ANTEIL_OBERSCHICHT · größter gemessener BHD der Inventur) und alle Inventuren; je Baum zuerst
    über seine Messungen gemittelt. Fehlervarianz des Mittels aus den Varianzkomponenten:
    (1/m²) · Summe_Bäume (sigma2_baum + sigma2_wiederholung / k_Baum)."""
    W, EV, M = {}, {}, {}
    for (e, a) in sorted(mess):
        if a not in vk:
            continue
        baum_mittel, fehler = [], 0.0
        for tn in sorted(mess[(e, a)]):
            ok = [si for inv, d, si in mess[(e, a)][tn] if d >= ANTEIL_OBERSCHICHT * dmax[(e, a, inv)]]
            if ok:
                baum_mittel.append(sum(ok) / len(ok))
                fehler += vk[a]["sigma2_baum_m2"] + vk[a]["sigma2_wiederholung_m2"] / len(ok)
        if baum_mittel:
            m = len(baum_mittel)
            W[(e, a)] = sum(baum_mittel) / m
            EV[(e, a)] = fehler / m ** 2
            M[(e, a)] = m
    return W, EV, M


def regressionskalibrierung(W, EV):
    """Regressionskalibrierung (Carroll u. a., Fehler-in-Variablen; eigene Rechnung): Ersetzt die
    gemessene Bonität W durch ihren Erwartungswert bei gegebener Messung,
    E[S | W] = mu + lambda · (W - mu) mit lambda = Var(S) / (Var(S) + Fehlervarianz des Traktecks),
    Var(S) = Var(W) - mittlere Fehlervarianz, je Art. Mit der kalibrierten Bonität geschätzte
    Koeffizienten gelten für die wahre Bonität (Eingabe H100 im Kern) statt für die verrauschte."""
    si, info = {}, {}
    for art in ARTEN:
        k = [x for x in sorted(W) if x[1] == art]
        if len(k) < 30:
            continue
        mu = sum(W[x] for x in k) / len(k)
        var_w = sum((W[x] - mu) ** 2 for x in k) / len(k)
        ev = sum(EV[x] for x in k) / len(k)
        var_s = max(1e-6, var_w - ev)
        lam = {x: var_s / (var_s + EV[x]) for x in k}
        for x in k:
            si[x] = mu + lam[x] * (W[x] - mu)
        info[art] = {"traktecken": len(k), "mittel_m": mu, "var_w_m2": var_w, "mittlere_fehlervarianz_m2": ev,
                     "var_s_m2": var_s, "lambda_mittel": sum(lam.values()) / len(k),
                     "lambda_min": min(lam.values()), "lambda_max": max(lam.values())}
    return si, info


def ecken_merkmale(daten):
    """Wuchsbezirk, Exposition und Neigung je Trakteck (erste Inventur mit Wert)."""
    info = {}
    for (land, inv) in sorted(daten):
        ecken, _ = daten[(land, inv)]
        for e in sorted(ecken):
            p = ecken[e]
            z = info.setdefault(e, {})
            for f in ("growth_district", "terrain_exposure", "terrain_slope"):
                if p.get(f) not in ("", None) and f not in z:
                    z[f] = p[f]
    return info


# ---------------------------------------------------------------------------------------------
# Datensätze je Periode
# ---------------------------------------------------------------------------------------------

def perioden_daten(daten, si, laender):
    """Bäume, die zu Periodenbeginn lebten, mit Konkurrenz am Start und Schicksal am Ende."""
    obs, ecken_info = [], []
    for land in laender:
        for a, b in (("bwi2002", "bwi2012"), ("bwi2012", "bwi2022")):
            if (land, a) not in daten or (land, b) not in daten:
                continue
            ecken_a, baeume_a = daten[(land, a)]
            ecken_b, baeume_b = daten[(land, b)]
            stat_a = eckenstatistik(baeume_a)
            stat_b = eckenstatistik(baeume_b)
            ecken_mit_b = set(bb["ecke"] for bb in baeume_b.values())
            schluessel = defaultdict(list)
            for key in sorted(baeume_a):
                schluessel[baeume_a[key]["ecke"]].append(key)
            for e in sorted(stat_a):
                if e not in ecken_mit_b or e not in ecken_b:
                    continue
                t = jahre(ecken_a[e], ecken_b[e])
                if t is None:
                    continue
                st = stat_a[e]
                p = ecken_a[e]
                hs = int(p["elevation_level"]) if p["elevation_level"] not in ("", None) else 2
                ecken_info.append({"land": land, "ecke": e, "periode": a, "t": t, "G": st["G"], "N": st["N"],
                                   "anteile": st["anteile"], "n_klein": st["n_klein"], "hs": hs,
                                   "G_ende": stat_b[e]["G"] if e in stat_b else 0.0})
                for key in schluessel[e]:
                    bt = baeume_a[key]
                    if bt["status"] not in LEBEND or bt["d"] < 7.0:
                        continue
                    o = {"land": land, "ecke": e, "trakt": (land, e[1]), "periode": a, "t": t, "hs": hs,
                         "art": bt["art"], "d": bt["d"], "dh": bt["dh"], "h": bt["h"], "alter": bt["alter"],
                         "schicht": bt["schicht"], "G": st["G"], "N": st["N"], "dq": st["dq"],
                         "bal": bal(st, bt["d"]), "si": si.get((e, bt["art"]))}
                    bb = baeume_b.get(key)
                    if bb is None:
                        o["fall"] = "ohne_kennung"
                    elif bb["status"] == "1":
                        o.update(fall="ueberlebt", d_ende=bb["d"], dh_ende=bb["dh"], h_ende=bb["h"])
                    elif bb["status"] in GENUTZT:
                        o["fall"] = "genutzt"
                    elif bb["status"] in ABGESTORBEN:
                        o["fall"] = "abgestorben"
                    else:
                        o["fall"] = "sonstig_" + bb["status"]
                    obs.append(o)
    return obs, ecken_info


# ---------------------------------------------------------------------------------------------
# 2. Grundflächenzuwachs
# ---------------------------------------------------------------------------------------------

ZUWACHS_FORMEN = {
    "A": ["konstante", "ln_bhd", "bhd2", "bal", "g", "submontan", "montan", "periode_2012_2022"],
    "B": ["konstante", "ln_bhd", "bhd2", "bal", "g", "bonitaet", "submontan", "montan", "periode_2012_2022"],
    "C": ["konstante", "ln_bhd", "bhd2", "bal", "g", "bonitaet", "ln_rel_bhd", "submontan", "montan",
          "periode_2012_2022"],
    "D": ["konstante", "ln_bhd", "bhd2", "bal", "bal_je_ln_bhd", "g", "bonitaet", "submontan", "montan",
          "periode_2012_2022"],
}


def merkmal(o, name, si_mittel):
    d = o.get("d_fit", o["d"])  # bei der Schätzung: BHD in Periodenmitte (Jahreszuwachs zum aktuellen BHD)
    if name == "konstante":
        return 1.0
    if name == "ln_bhd":
        return math.log(d)
    if name == "bhd2":
        return d * d
    if name == "bal":
        return o["bal"]
    if name == "g":
        return o["G"]
    if name == "bonitaet":
        return (o["si"] if o["si"] is not None else si_mittel) - si_mittel
    if name == "submontan":
        return 1.0 if o["hs"] == 3 else 0.0
    if name == "montan":
        return 1.0 if o["hs"] >= 4 else 0.0
    if name == "periode_2012_2022":
        return 1.0 if o["periode"] == "bwi2012" else 0.0
    if name == "ln_rel_bhd":
        return math.log(d / o["dq"])
    if name == "bal_je_ln_bhd":
        return o["bal"] / math.log(d + 1.0)
    # nur für die Standortdiagnose (Stand 2), nicht im Kern
    if name == "ln_alter":
        return math.log(max(10.0, o["alter"] or 80.0))
    if name == "neigung":
        return o.get("neigung", 0.0)
    if name == "nordhang":
        return o.get("nordhang", 0.0)
    raise KeyError(name)


def zuwachs_beob(obs, art):
    z = []
    for o in obs:
        if o["art"] != art or o["fall"] != "ueberlebt" or not o.get("d_ende"):
            continue
        if o["dh"] != o.get("dh_ende"):
            continue  # Messhöhe geändert
        dd = (o["d_ende"] - o["d"]) * 10 / o["t"]
        if dd < -1.0 or dd > 25.0:
            continue
        ig = math.pi / 4 * (o["d_ende"] ** 2 - o["d"] ** 2) / o["t"]
        z.append(dict(o, ig=ig, id_mm=dd, d_fit=(o["d"] + o["d_ende"]) / 2))
    return z


def fold(o):
    land, trakt = o["trakt"]
    return (int(land) * 7919 + int(trakt)) % 10


def zuwachs_fit(beob, form, si_mittel, cluster=True, verfahren="ppml"):
    """Schätzung des Grundflächenzuwachses ig (cm²/a) mit log-Verknüpfung.

    verfahren "ppml": Quasi-Poisson-Pseudo-Maximum-Likelihood auf der Originalskala (E[ig] = exp(x b));
    keine Rücktransformation nötig, nicht positive Zuwächse gehen als 0 ein. Vergleich "log_ols":
    kleinste Quadrate für ln(ig) (nur ig > 0) mit Rücktransformation nach Duan (smearing)."""
    if verfahren == "ppml":
        X = [[merkmal(o, n, si_mittel) for n in ZUWACHS_FORMEN[form]] for o in beob]
        y = [max(0.0, o["ig"]) for o in beob]
        b, se, se_c, mus, gf = glm(X, y, "poisson", cluster=[o["trakt"] for o in beob] if cluster else None)
        return {"b": b, "se": se, "se_cluster": se_c, "smearing": 1.0, "dispersion": gf["dispersion"],
                "pseudo_r2_deviance": 1 - gf["deviance"] / gf["deviance_null"], "n": len(beob),
                "n_nichtpositiv": sum(1 for o in beob if o["ig"] <= 0), "verfahren": verfahren}
    pos = [o for o in beob if o["ig"] > 0]
    X = [[merkmal(o, n, si_mittel) for n in ZUWACHS_FORMEN[form]] for o in pos]
    y = [math.log(o["ig"]) for o in pos]
    b, se, se_c, res, s = kq(X, y, cluster=[o["trakt"] for o in pos] if cluster else None)
    smear = sum(math.exp(r) for r in res) / len(res)
    ym = sum(y) / len(y)
    ss_tot = sum((v - ym) ** 2 for v in y)
    return {"b": b, "se": se, "se_cluster": se_c, "smearing": smear, "s_log": s,
            "r2_log": 1 - sum(r * r for r in res) / ss_tot, "n": len(pos), "n_nichtpositiv": len(beob) - len(pos),
            "verfahren": verfahren}


def zuwachs_vorhersage(fit, o, form, si_mittel, periode2=None):
    x = []
    for n in ZUWACHS_FORMEN[form]:
        if n == "periode_2012_2022" and periode2 is not None:
            x.append(periode2)
        else:
            x.append(merkmal(o, n, si_mittel))
    return math.exp(min(8.0, sum(b * v for b, v in zip(fit["b"], x)))) * fit["smearing"]


def kreuzvalidierung_zuwachs(beob, form, si_mittel, verfahren="ppml"):
    paare, paare_id = [], []
    for f in range(10):
        lern = [o for o in beob if fold(o) != f]
        test = [o for o in beob if fold(o) == f]
        if not test or len(lern) < 50:
            continue
        fit = zuwachs_fit(lern, form, si_mittel, cluster=False, verfahren=verfahren)
        for o in test:
            d1 = integration_jaehrlich(fit, o, form, si_mittel, None)
            paare.append((o["ig"], math.pi / 4 * (d1 * d1 - o["d"] ** 2) / o["t"]))
            paare_id.append((o["id_mm"], (d1 - o["d"]) * 10 / o["t"]))
    return fehlermasse(paare), fehlermasse(paare_id)


def residuen_nach_klasse(beob, vorh, schluessel, grenzen):
    tab = []
    for lo, hi in grenzen:
        sel = [(o["ig"], p) for o, p in zip(beob, vorh) if lo <= schluessel(o) < hi]
        if len(sel) < 10:
            tab.append({"klasse": [lo, hi], "n": len(sel)})
            continue
        ob = sum(s[0] for s in sel) / len(sel)
        pr = sum(s[1] for s in sel) / len(sel)
        tab.append({"klasse": [lo, hi], "n": len(sel), "ig_beob_cm2_a": ob, "ig_vorh_cm2_a": pr,
                    "verhaeltnis_vorh_beob": pr / ob if ob > 0 else None})
    return tab


def integration_jaehrlich(fit, o, form, si_mittel, periode2):
    """Jahresschritte über die Periode: BHD wächst, BAL und G bleiben auf dem Startwert."""
    d = o["d"]
    t = o["t"]
    schritte = int(math.floor(t))
    rest = t - schritte
    for i in range(schritte + 1):
        dt = 1.0 if i < schritte else rest
        if dt <= 0:
            break
        oo = dict(o, d=d)
        oo.pop("d_fit", None)
        ig = zuwachs_vorhersage(fit, oo, form, si_mittel, periode2)
        d = math.sqrt(d * d + 4 / math.pi * ig * dt)
    return d


def zuwachs_daten_art(obs, art):
    beob = zuwachs_beob(obs, art)
    if art not in MIT_NACHBARN:
        beob = [o for o in beob if o["land"] == "16"]
    return beob


def kalibriere_zuwachs(obs, si_mittel):
    erg = {}
    for art in ARTEN:
        beob = zuwachs_daten_art(obs, art)
        if len(beob) < 30:
            continue
        cv = {}
        for form in ZUWACHS_FORMEN:
            m_ig, m_id = kreuzvalidierung_zuwachs(beob, form, si_mittel[art])
            cv[form] = {"ig_cm2_a": m_ig, "id_mm_a": m_id}
        wahl = "A"
        for form in ("B", "C", "D"):
            if cv[form]["ig_cm2_a"]["rmse"] < cv[wahl]["ig_cm2_a"]["rmse"] * 0.995:
                wahl = form
        cv_ols = dict(zip(("ig_cm2_a", "id_mm_a"), kreuzvalidierung_zuwachs(beob, wahl, si_mittel[art], "log_ols")))
        fit_ols = zuwachs_fit(beob, wahl, si_mittel[art], cluster=False, verfahren="log_ols")
        fit = zuwachs_fit(beob, wahl, si_mittel[art])
        d_int = [integration_jaehrlich(fit, o, wahl, si_mittel[art], None) for o in beob]
        vorh = [math.pi / 4 * (d1 * d1 - o["d"] ** 2) / o["t"] for o, d1 in zip(beob, d_int)]
        integ = [(o["d_ende"], d1) for o, d1 in zip(beob, d_int)]
        unterstand = [(o["ig"], p) for o, p in zip(beob, vorh) if o["schicht"] == "2"]
        rel_klein = [(o["ig"], p) for o, p in zip(beob, vorh) if o["d"] / o["dq"] < 0.6]
        bal_hoch = [(o["ig"], p) for o, p in zip(beob, vorh) if o["bal"] >= 28]
        b = dict(zip(ZUWACHS_FORMEN[wahl], fit["b"]))
        erg[art] = {
            "form": wahl, "variablen": ZUWACHS_FORMEN[wahl], "b": b,
            "se_klassisch": dict(zip(ZUWACHS_FORMEN[wahl], fit["se"])),
            "se_trakt_cluster": dict(zip(ZUWACHS_FORMEN[wahl], fit["se_cluster"])),
            "verfahren": "Quasi-Poisson-PML (log-Verknüpfung, Originalskala)", "dispersion": fit["dispersion"],
            "pseudo_r2_deviance": fit["pseudo_r2_deviance"],
            "n_baeume": fit["n"], "n_nichtpositiv_als_null": fit["n_nichtpositiv"],
            "vergleich_log_ols_duan": {"b": dict(zip(ZUWACHS_FORMEN[wahl], fit_ols["b"])),
                                       "smearing_duan": fit_ols["smearing"], "r2_log": fit_ols["r2_log"],
                                       "s_log": fit_ols["s_log"], "kreuzvalidierung": cv_ols},
            "n_traktecken": len(set(o["ecke"] for o in beob)), "n_trakte": len(set(o["trakt"] for o in beob)),
            "laender": sorted(set(o["land"] for o in beob)), "bonitaet_bezug_m": si_mittel[art],
            "periodenfaktor_2012_2022": math.exp(b["periode_2012_2022"]),
            "kreuzvalidierung_trakte_10fach": cv,
            "bhd_ende_cm_jahresschritte": fehlermasse(integ),
            "residuen_bhd_klasse": residuen_nach_klasse(beob, vorh, lambda o: o["d"],
                                                        [(7, 15), (15, 25), (25, 35), (35, 45), (45, 60), (60, 200)]),
            "residuen_bal_klasse": residuen_nach_klasse(beob, vorh, lambda o: o["bal"],
                                                        [(0, 4), (4, 12), (12, 20), (20, 28), (28, 36), (36, 200)]),
            "unterstand_schicht2": fehlermasse(unterstand),
            "relativer_bhd_unter_0_6": fehlermasse(rel_klein),
            "bal_ab_28": fehlermasse(bal_hoch),
            "gueltigkeit": {
                "bhd_cm": quantile([o["d"] for o in beob]), "bal_m2_ha": quantile([o["bal"] for o in beob]),
                "g_m2_ha": quantile([o["G"] for o in beob]),
                "bonitaet_m": quantile([o["si"] for o in beob if o["si"] is not None]),
                "rel_bhd": quantile([o["d"] / o["dq"] for o in beob])},
        }
        if art in MIT_NACHBARN:
            erg[art]["nur_thueringer_baeume"] = fehlermasse([(o["ig"], p) for o, p in zip(beob, vorh)
                                                              if o["land"] == "16"])
    return erg


def rueckvorhersage_zuwachs(obs, si_mittel, wahl_je_art):
    """Kalibrieren auf einer Periode (ohne Periodenterm), prüfen auf der anderen."""
    erg = {}
    for art in ARTEN:
        if art not in wahl_je_art:
            continue
        beob = zuwachs_daten_art(obs, art)
        form = wahl_je_art[art]
        form_ohne = form + "_ohne_periode"
        ZUWACHS_FORMEN[form_ohne] = [n for n in ZUWACHS_FORMEN[form] if n != "periode_2012_2022"]
        aus = {}
        for lern, test in (("bwi2002", "bwi2012"), ("bwi2012", "bwi2002")):
            lr = [o for o in beob if o["periode"] == lern]
            ts = [o for o in beob if o["periode"] == test]
            if len(lr) < 30 or len(ts) < 30:
                continue
            fit = zuwachs_fit(lr, form_ohne, si_mittel[art], cluster=False)
            dpaare = [(o["d_ende"], integration_jaehrlich(fit, o, form_ohne, si_mittel[art], None)) for o in ts]
            paare = [(o["ig"], math.pi / 4 * (d1 * d1 - o["d"] ** 2) / o["t"]) for o, (_, d1) in zip(ts, dpaare)]
            aus[f"kalibriert_{PERIODENNAME[lern]}_geprueft_{PERIODENNAME[test]}"] = {
                "ig_cm2_a": fehlermasse(paare), "bhd_ende_cm_jahresschritte": fehlermasse(dpaare)}
        del ZUWACHS_FORMEN[form_ohne]
        erg[art] = aus
    return erg


def rueckvorhersage_bestand(obs, zuwachs, si_mittel):
    """Grundfläche der Überlebenden je Trakteck nach zehn Jahren: Modell (Jahresschritte, Zuwachsniveau
    der jeweils anderen Periode nicht bekannt -> beide Niveaus) gegen Messung, Thüringen."""
    erg = {}
    for per in ("bwi2002", "bwi2012"):
        je = defaultdict(lambda: [0.0, 0.0, 0.0, 0.0])
        for art in ARTEN:
            if art not in zuwachs:
                continue
            k = zuwachs[art]
            fit = {"b": [k["b"][n] for n in k["variablen"]], "smearing": 1.0}
            for o in zuwachs_daten_art(obs, art):
                if o["periode"] != per or o["land"] != "16":
                    continue
                d0 = integration_jaehrlich(fit, o, k["form"], si_mittel[art], 0.0)
                d1 = integration_jaehrlich(fit, o, k["form"], si_mittel[art], 1.0)
                s = je[o["ecke"]]
                s[0] += ZF / g_m2(o["d"]) * g_m2(o["d_ende"])
                s[1] += ZF / g_m2(o["d"]) * g_m2(d0)
                s[2] += ZF / g_m2(o["d"]) * g_m2(d1)
                s[3] += ZF
        p0 = [(v[0] - v[3], v[1] - v[3]) for v in je.values()]
        p1 = [(v[0] - v[3], v[2] - v[3]) for v in je.values()]
        erg[PERIODENNAME[per]] = {"g_zuwachs_ueberlebende_m2_ha_10a_niveau_2002_2012": fehlermasse(p0),
                                  "g_zuwachs_ueberlebende_m2_ha_10a_niveau_2012_2022": fehlermasse(p1)}
    return erg


HAUPTARTEN = ("buche", "fichte", "kiefer", "eiche")


def bezirk_instrument(W, info):
    """Mittel der Bonität W der anderen Traktecken desselben Wuchsbezirks (ohne das eigene Trakteck,
    mindestens 5 andere). Als Instrument frei vom eigenen Messfehler (einschließlich Altersfehler)."""
    je = defaultdict(list)
    for (e, a) in sorted(W):
        bz = info.get(e, {}).get("growth_district")
        if bz:
            je[(bz, a)].append(((e, a), W[(e, a)]))
    out = {}
    for k in sorted(je):
        v = je[k]
        s = sum(w for _, w in v)
        for x, w in v:
            if len(v) - 1 >= 5:
                out[x] = (s - w) / (len(v) - 1)
    return out


def standort_diagnose(obs, varianten, info, formen):
    """Bonitätskoeffizient des Zuwachsmodells je Bonitätsvariante, und zwei Prüfungen weiterer
    Größen (Alter; Neigung und Nordhanglage), je mit 10-facher Kreuzvalidierung nach Trakten."""
    for o in obs:
        z = info.get(o["ecke"], {})
        try:
            neig = float(z["terrain_slope"]) / 100.0
            o["neigung"] = neig
            o["nordhang"] = neig * math.cos(float(z["terrain_exposure"]) * math.pi / 200.0)
        except (KeyError, ValueError):
            o["neigung"], o["nordhang"] = 0.0, 0.0
    erg = {}
    for art in HAUPTARTEN:
        form = formen[art]
        zeile = {"form": form, "bonitaet_varianten": {}}
        for name, si in varianten.items():
            beob = [dict(o, si=si.get((o["ecke"], art))) for o in zuwachs_daten_art(obs, art)]
            beob = [o for o in beob if o["si"] is not None]
            sm = sum(o["si"] for o in beob) / len(beob)
            fit = zuwachs_fit(beob, form, sm)
            i = ZUWACHS_FORMEN[form].index("bonitaet")
            zeile["bonitaet_varianten"][name] = {"b_bonitaet": fit["b"][i], "se_trakt_cluster": fit["se_cluster"][i],
                                                 "n_baeume": len(beob)}
        beob = [o for o in zuwachs_daten_art(obs, art) if o["si"] is not None]
        sm = sum(o["si"] for o in beob) / len(beob)
        for zusatz, extra in (("alter", ["ln_alter"]), ("neigung", ["neigung", "nordhang"])):
            name = f"{form}+{zusatz}"
            ZUWACHS_FORMEN[name] = ZUWACHS_FORMEN[form] + extra
            cv0, _ = kreuzvalidierung_zuwachs(beob, form, sm)
            cv1, _ = kreuzvalidierung_zuwachs(beob, name, sm)
            fit = zuwachs_fit(beob, name, sm)
            b = dict(zip(ZUWACHS_FORMEN[name], fit["b"]))
            se = dict(zip(ZUWACHS_FORMEN[name], fit["se_cluster"]))
            zeile[zusatz] = {"rmse_kv_ohne": cv0["rmse"], "rmse_kv_mit": cv1["rmse"],
                             "aenderung_prozent": 100 * (cv1["rmse"] / cv0["rmse"] - 1),
                             "b": {n: b[n] for n in extra + ["bonitaet"]}, "se_trakt_cluster": {n: se[n] for n in extra}}
            del ZUWACHS_FORMEN[name]
        erg[art] = zeile
    return erg


def tafel_relativ(kz, kuerzel, S, alter):
    """Laufender Grundflächenzuwachs (m²/ha/a, Bruttowert der Tafel) und Grundfläche einer
    NW-FVA-Tafel bei Bonität S und Alter, linear interpoliert; None außerhalb der Tafel."""
    boni = tafelbonitaeten(kz, kuerzel)

    def wert(h, groesse):
        r = dict(kz[tafelkennung(kuerzel, h, groesse)]["reihe"])
        al = sorted(r)
        if alter < al[0] or alter > al[-1]:
            return None
        for i in range(1, len(al)):
            if alter <= al[i]:
                x0, x1 = al[i - 1], al[i]
                return r[x0] + (r[x1] - r[x0]) * (alter - x0) / (x1 - x0)
        return r[al[-1]]
    S = min(max(S, boni[0]), boni[-1])
    h0, h1, w = boni[0], boni[1], 0.0
    for i in range(1, len(boni)):
        if S <= boni[i]:
            h0, h1 = boni[i - 1], boni[i]
            w = (S - h0) / (h1 - h0)
            break
    out = []
    for g in ("lfd-g-zuwachs", "grundflaeche"):
        v0, v1 = wert(h0, g), wert(h1, g)
        if v0 is None or v1 is None:
            return None
        out.append(v0 + (v1 - v0) * w)
    return out


BON_KLASSEN = {"buche": [22.5, 26.5, 30.5, 34.5], "fichte": [25.0, 29.0, 33.0, 37.0],
               "kiefer": [19.0, 23.0, 27.0, 31.0], "eiche": [19.5, 22.5, 25.5, 28.5]}
ALTERS_KLASSEN = [40, 60, 80, 100, 120, 160]


def bwi_gegen_tafel(obs, W, rc_info, modelle, kz):
    """Beobachteter Grundflächenzuwachs der Überlebenden (m²/ha/a) an nahezu reinen Thüringer
    Traktecken (Art >= 70 % der Grundfläche, G >= 12 m²/ha) je Bonitätsklasse (nach W) und
    Altersklasse (Median des Baumalters der Art), daneben die Vorhersage der Zuwachsmodelle für
    dieselben Bäume (Stand 1, Stand 2) und der Tafelwert bei der Klassenbonität W und bei der
    erwarteten wahren Bonität E[S|W]. Der Tafelwert ist brutto (einschließlich der während der Periode
    ausscheidenden Bäume) und gilt für die Tafeldichte; der BWI-Wert enthält nur die Überlebenden."""
    erg = {}
    for art in HAUPTARTEN:
        anteil = defaultdict(float)
        gesamt = defaultdict(float)
        for o in obs:
            if o["land"] != "16":
                continue
            gesamt[(o["ecke"], o["periode"])] += ZF
            if o["art"] == art:
                anteil[(o["ecke"], o["periode"])] += ZF
        zb = {}
        for o in zuwachs_daten_art(obs, art):
            zb[(o["ecke"], o["periode"], o["d"], o["dh"])] = o
        ecken = defaultdict(lambda: {"g0": 0.0, "beob": 0.0, "alter": [], "n": 0,
                                     **{m: 0.0 for m in modelle}})
        for o in obs:
            k = (o["ecke"], o["periode"])
            if o["art"] != art or o["land"] != "16" or gesamt[k] < 12 or anteil[k] / gesamt[k] < 0.7:
                continue
            e = ecken[k]
            e["g0"] += ZF
            e["G"] = gesamt[k]
            if o["alter"]:
                e["alter"].append(o["alter"])
            oo = zb.get((o["ecke"], o["periode"], o["d"], o["dh"]))
            if o["fall"] != "ueberlebt" or oo is None:
                continue
            w = ZF / g_m2(o["d"]) / (anteil[k] / gesamt[k])
            e["beob"] += w * (g_m2(oo["d_ende"]) - g_m2(o["d"])) / o["t"]
            for m in modelle:
                fit, form, bezug, si_quelle = modelle[m][art]
                o2 = dict(oo, si=si_quelle.get((o["ecke"], art)))
                d1 = integration_jaehrlich(fit, o2, form, bezug, None)
                e[m] += w * (g_m2(d1) - g_m2(o["d"])) / o["t"]
            e["n"] += 1
        tab = defaultdict(list)
        for (ec, per) in sorted(ecken):
            e = ecken[(ec, per)]
            w = W.get((ec, art))
            if w is None or not e["alter"] or e["n"] < 3:
                continue
            a = sorted(e["alter"])[len(e["alter"]) // 2]
            kb = sum(1 for g in BON_KLASSEN[art] if w >= g)
            ka = sum(1 for g in ALTERS_KLASSEN if a >= g)
            if 1 <= ka < len(ALTERS_KLASSEN):
                tab[(kb, ka)].append((w, a, e))
        info = rc_info.get(art, {})
        zeilen = []
        for (kb, ka) in sorted(tab):
            v = tab[(kb, ka)]
            if len(v) < 15:
                continue
            wm = sum(x[0] for x in v) / len(v)
            am = sum(x[1] for x in v) / len(v)
            s_erw = info["mittel_m"] + info["lambda_mittel"] * (wm - info["mittel_m"]) if info else wm
            z = {"bonitaetsklasse_w": [BON_KLASSEN[art][kb - 1] if kb else None,
                                       BON_KLASSEN[art][kb] if kb < len(BON_KLASSEN[art]) else None],
                 "altersklasse": [ALTERS_KLASSEN[ka - 1], ALTERS_KLASSEN[ka]], "traktecken": len(v),
                 "w_mittel_m": wm, "bonitaet_erwartet_m": s_erw, "alter_mittel": am,
                 "g_mittel_m2_ha": sum(x[2]["G"] for x in v) / len(v),
                 "bwi_beob_m2_ha_a": sum(x[2]["beob"] for x in v) / len(v)}
            for m in modelle:
                z[f"modell_{m}_m2_ha_a"] = sum(x[2][m] for x in v) / len(v)
            for name, s in (("tafel_bei_w", wm), ("tafel_bei_erwarteter_bonitaet", s_erw)):
                t = tafel_relativ(kz, TAFEL[art], s, am)
                z[f"{name}_m2_ha_a"] = t[0] if t else None
                if name == "tafel_bei_w":
                    z["tafel_g_m2_ha"] = t[1] if t else None
            zeilen.append(z)
        erg[art] = zeilen
    return erg


def pruefe_hoehenzuwachs(daten, si, hoehe, si_mittel):
    """Höhenzuwachs der in zwei Inventuren gemessenen Thüringer Bäume gegen die Höhenfortschreibung
    des Kerns (Differenz der Höhenkurve zwischen altem BHD mit den Bestandeswerten am Anfang und neuem
    BHD mit den Bestandeswerten am Ende, nie negativ)."""
    erg = {}
    for a_inv, b_inv in (("bwi2002", "bwi2012"), ("bwi2012", "bwi2022")):
        if ("16", a_inv) not in daten or ("16", b_inv) not in daten:
            continue
        ea, ba = daten[("16", a_inv)]
        eb, bb = daten[("16", b_inv)]
        sa, sb = eckenstatistik(ba), eckenstatistik(bb)
        for key in sorted(ba):
            x = ba[key]
            y = bb.get(key)
            if (y is None or x["status"] not in LEBEND or y["status"] != "1" or x["h"] <= 1.3 or y["h"] <= 1.3
                    or x["d"] < 7 or y["d"] < x["d"] or x["dh"] != y["dh"] or x["art"] not in hoehe):
                continue
            e = x["ecke"]
            if e not in sa or e not in sb:
                continue
            t = jahre(ea[e], eb[e])
            if t is None:
                continue
            h = hoehe[x["art"]]
            bv = [h["b"][n] for n in h["variablen"]]
            o0 = {"d": x["d"], "G": sa[e]["G"], "dq": sa[e]["dq"], "si": si.get((e, x["art"]))}
            o1 = {"d": y["d"], "G": sb[e]["G"], "dq": sb[e]["dq"], "si": si.get((e, x["art"]))}
            h0 = hoehe_vorhersage(bv, o0, h["form"], h["exponent_p"], h["bonitaet_bezug_m"])
            h1 = hoehe_vorhersage(bv, o1, h["form"], h["exponent_p"], h["bonitaet_bezug_m"])
            if h0 is None or h1 is None:
                continue
            z = erg.setdefault(x["art"], {"paare": []})
            z["paare"].append((x["h"], (y["h"] - x["h"]) / t, max(0.0, h1 - h0) / t))
    aus = {}
    for art in ARTEN:
        if art not in erg:
            continue
        p = erg[art]["paare"]
        if len(p) < 30:
            continue
        klassen = []
        for lo, hi in ((0, 15), (15, 22), (22, 28), (28, 60)):
            sel = [v for v in p if lo <= v[0] < hi]
            if len(sel) >= 10:
                klassen.append({"hoehe_m": [lo, hi], "n": len(sel), "ih_beob_m_a": sum(v[1] for v in sel) / len(sel),
                                "ih_kern_m_a": sum(v[2] for v in sel) / len(sel)})
        aus[art] = {"n": len(p), "ih_beob_m_a": sum(v[1] for v in p) / len(p),
                    "ih_kern_m_a": sum(v[2] for v in p) / len(p),
                    "anteil_beob_negativ": sum(1 for v in p if v[1] < 0) / len(p), "nach_hoehe": klassen}
    return aus


# ---------------------------------------------------------------------------------------------
# 3. Höhe
# ---------------------------------------------------------------------------------------------

HOEHEN_FORMEN = {
    "H0": ["0"],
    "H1": ["0", "bonitaet"],
    "H2": ["0", "bonitaet", "g"],
    "H3": ["0", "bonitaet", "g", "ln_rel_bhd"],
}


def hoehen_werte(o, si_mittel):
    si = (o["si"] if o["si"] is not None else si_mittel) - si_mittel
    return {"0": 1.0, "bonitaet": si, "g": o["G"], "ln_rel_bhd": math.log(o["d"] / o["dq"])}


def hoehen_x(o, form, si_mittel):
    w = hoehen_werte(o, si_mittel)
    xa = [w[n] for n in HOEHEN_FORMEN[form]]
    return xa + [v * o["d"] for v in xa]


def hoehen_namen(form):
    return ["a_" + n for n in HOEHEN_FORMEN[form]] + ["b_" + n for n in HOEHEN_FORMEN[form]]


def hoehe_vorhersage(b, o, form, p, si_mittel):
    x = hoehen_x(o, form, si_mittel)
    nenner = sum(bi * xi for bi, xi in zip(b, x))
    if nenner <= 0:
        return None
    return 1.3 + (o["d"] / nenner) ** p


def hoehen_daten(daten, si, laender):
    z = []
    for land in laender:
        for inv in ("bwi2002", "bwi2012", "bwi2022"):
            if (land, inv) not in daten:
                continue
            _, baeume = daten[(land, inv)]
            stat = eckenstatistik(baeume)
            for key in sorted(baeume):
                b = baeume[key]
                if b["status"] not in LEBEND or b["d"] < 7 or b["h"] <= 1.3 or b["ecke"] not in stat:
                    continue
                st = stat[b["ecke"]]
                z.append({"land": land, "inv": inv, "trakt": (land, b["ecke"][1]), "ecke": b["ecke"],
                          "art": b["art"], "d": b["d"], "h": b["h"], "G": st["G"], "N": st["N"], "dq": st["dq"],
                          "si": si.get((b["ecke"], b["art"])), "stat": st})
    return z


def hoehen_daten_art(hdaten, art):
    beob = [o for o in hdaten if o["art"] == art and o["si"] is not None]
    if art not in MIT_NACHBARN:
        beob = [o for o in beob if o["land"] == "16"]
    return beob


def kalibriere_hoehe(hdaten, si_mittel):
    erg = {}
    for art in ARTEN:
        beob = hoehen_daten_art(hdaten, art)
        if len(beob) < 30:
            continue
        cv = {}
        for p in (2.0, 2.5, 3.0):
            for form in HOEHEN_FORMEN:
                paare = []
                for f in range(10):
                    lern = [o for o in beob if fold(o) != f]
                    test = [o for o in beob if fold(o) == f]
                    if not test:
                        continue
                    b, _, _, _, _ = kq([hoehen_x(o, form, si_mittel[art]) for o in lern],
                                       [o["d"] / (o["h"] - 1.3) ** (1 / p) for o in lern])
                    for o in test:
                        hp = hoehe_vorhersage(b, o, form, p, si_mittel[art])
                        paare.append((o["h"], hp if hp is not None and hp < 80 else 1.3))
                cv[f"{form}_p{p}"] = fehlermasse(paare)
        wahl = None
        for p in (2.0, 2.5, 3.0):
            for form in HOEHEN_FORMEN:
                key = f"{form}_p{p}"
                if wahl is None or cv[key]["rmse"] < cv[wahl]["rmse"] * 0.995:
                    wahl = key
        form, p = wahl.split("_p")[0], float(wahl.split("_p")[1])
        b, se, se_c, _, s = kq([hoehen_x(o, form, si_mittel[art]) for o in beob],
                               [o["d"] / (o["h"] - 1.3) ** (1 / p) for o in beob],
                               cluster=[o["trakt"] for o in beob])
        namen = hoehen_namen(form)
        erg[art] = {"form": form, "exponent_p": p, "variablen": namen, "b": dict(zip(namen, b)),
                    "se_trakt_cluster": dict(zip(namen, se_c)), "n_baeume": len(beob),
                    "n_trakte": len(set(o["trakt"] for o in beob)), "laender": sorted(set(o["land"] for o in beob)),
                    "bonitaet_bezug_m": si_mittel[art], "auswahl": wahl,
                    "kreuzvalidierung_trakte_10fach": cv,
                    "gueltigkeit": {"bhd_cm": quantile([o["d"] for o in beob]),
                                    "hoehe_m": quantile([o["h"] for o in beob]),
                                    "g_m2_ha": quantile([o["G"] for o in beob]),
                                    "bonitaet_m": quantile([o["si"] for o in beob]),
                                    "rel_bhd": quantile([o["d"] / o["dq"] for o in beob])}}
    return erg


SHARMA_ART = {"fichte": None, "douglasie": None, "kiefer": "a8", "laerche": "a9", "tanne": "a10",
              "buche": "a11", "alh": "a11", "eiche": "a12", "aln": "a13"}


def sharma_vergleich(hdaten, kz, hoehe, si_mittel):
    """Sharma u. a. 2019: h/d = b1·exp(-0,1823·√BHD); Bestandesgrößen je Trakteck aus der WZP:
    HDOM = Mittel der gemessenen Höhen unter den 250 stärksten Stämmen/ha, DDOM deren Dq,
    Kronenschicht nach Höhe relativ zur größten gemessenen Höhe am Trakteck. Verglichen auf den
    Trakten der Kreuzvalidierungsgruppen 0 und 5 (eigenes Modell dort außerhalb der Stichprobe
    nicht neu geschätzt: in-sample, daher leicht begünstigt)."""
    a = kz["ebm-sharma-hd-verhaeltnis"]["koeffizienten"]
    eckwerte = {}
    erg = {}
    for art in ARTEN:
        if art not in hoehe:
            continue
        h_eig, h_sh = [], []
        fit = hoehe[art]
        bvec = [fit["b"][n] for n in fit["variablen"]]
        for o in hoehen_daten_art(hdaten, art):
            if fold(o) not in (0, 5):
                continue
            e = o["ecke"] + (o["inv"],)
            if e not in eckwerte:
                bl = sorted(o["stat"]["baeume"], key=lambda b: -b["d"])
                n, hs, ds = 0.0, [], []
                for b in bl:
                    if n >= 250:
                        break
                    nh = ZF / g_m2(b["d"])
                    n += nh
                    ds.append((b["d"], nh))
                    if b["h"] > 1.3:
                        hs.append(b["h"])
                hmax = max([b["h"] for b in bl if b["h"] > 1.3], default=None)
                if not hs or hmax is None:
                    eckwerte[e] = None
                else:
                    nn = sum(w for _, w in ds)
                    eckwerte[e] = {"hdom": sum(hs) / len(hs), "hmax": hmax,
                                   "ddom": math.sqrt(sum(d * d * w for d, w in ds) / nn)}
            ew = eckwerte[e]
            if ew is None:
                continue
            rel = o["h"] / ew["hmax"]
            cc1 = 1.0 if 0.33 <= rel < 0.66 else 0.0
            cc2 = 1.0 if rel < 0.33 else 0.0
            rs = math.sqrt(10000 / o["N"]) / ew["hdom"]
            b1 = (a["a1"] * cc1 + a["a2"] * cc2 + a["a3"] * ew["hdom"] ** a["a4"] + a["a5"] * ew["ddom"]
                  + a["a6"] * rs + a["a7"] * (o["d"] / o["dq"]))
            if SHARMA_ART[art]:
                b1 += a[SHARMA_ART[art]]
            h_sh.append((o["h"], b1 * math.exp(-a["b2"] * o["d"] ** a["b3"]) * o["d"]))
            hp = hoehe_vorhersage(bvec, o, fit["form"], fit["exponent_p"], si_mittel[art])
            h_eig.append((o["h"], hp if hp else 1.3))
        erg[art] = {"sharma_2019": fehlermasse(h_sh), "eigene_hoehenkurve": fehlermasse(h_eig),
                    "hinweis": "Sharma mit gemessener Kronenschicht und HDOM aus gemessenen Höhen (begünstigt "
                               "Sharma); eigenes Modell nur mit Bonität und Bestandesgrößen"}
    return erg


# ---------------------------------------------------------------------------------------------
# 4. Mortalität
# ---------------------------------------------------------------------------------------------

MORT_VARIABLEN = ["ln_bhd", "bhd_10", "bal_10", "g_10"]


def mort_x(o, arten):
    x = [1.0 if o["art"] == a else 0.0 for a in arten]
    return x + [math.log(o["d"]), o["d"] / 10.0, o["bal"] / 10.0, o["G"] / 10.0]


def kalibriere_mortalitaet(obs, daten, laender):
    """Jährliche Sterberate lambda = exp(x b); P(tot in e Jahren) = 1 - exp(-lambda·e).

    Datengrundlage 2012-2022 (nur dort sind Nutzung und Absterben getrennt). Überlebende: e = t,
    tot (Kennziffer 4, 5; dazu frisch abgestorbene nach damage_dead): e = t, genutzt (2, 3, 12):
    zensiert mit e = t/2 (Zeitpunkt unbekannt), sonstige und ohne Kennung: ausgeschlossen. Gemeinsame Steigungen, Achsenabschnitt je Art."""
    z = [o for o in obs if o["periode"] == "bwi2012" and o["fall"] in ("ueberlebt", "abgestorben", "genutzt")
         and (o["land"] == "16" or o["art"] in MIT_NACHBARN)]
    arten = [a for a in ARTEN if any(o["art"] == a for o in z)]
    X = [mort_x(o, arten) for o in z]
    y = [1.0 if o["fall"] == "abgestorben" else 0.0 for o in z]
    expo = [o["t"] if o["fall"] != "genutzt" else o["t"] / 2 for o in z]
    b, se, se_c, mus, gf = glm(X, y, "cloglog", offset=[math.log(e) for e in expo],
                               cluster=[o["trakt"] for o in z], start_spalten=len(arten))
    namen = [f"art_{a}" for a in arten] + MORT_VARIABLEN
    raten = {}
    for a in arten:
        idx = [i for i, o in enumerate(z) if o["art"] == a]
        exp_j = sum(expo[i] for i in idx)
        tote = sum(y[i] for i in idx)
        w = {i: ZF / g_m2(z[i]["d"]) for i in idx}
        exp_w = sum(w[i] * expo[i] for i in idx)
        tote_w = sum(w[i] * y[i] for i in idx)
        raten[a] = {"probebaeume": len(idx), "abgestorben": int(tote),
                    "rate_je_jahr_probebaeume": tote / exp_j if exp_j else None,
                    "rate_je_jahr_stammzahl": tote_w / exp_w if exp_w else None,
                    "laender": sorted(set(z[i]["land"] for i in idx))}
    teil = teilperioden_mortalitaet(daten)
    alle = teil.get("alle", {})
    faktor = None
    if alle.get("rate_2012_2017") and alle.get("rate_2012_2022"):
        faktor = alle["rate_2012_2017"] / alle["rate_2012_2022"]
    klassen = []
    for lo, hi in ((7, 15), (15, 25), (25, 40), (40, 60), (60, 200)):
        sel = [(yy, mu) for o, yy, mu in zip(z, y, mus) if lo <= o["d"] < hi]
        if sel:
            klassen.append({"bhd_cm": [lo, hi], "n": len(sel), "tote_beob": sum(s[0] for s in sel),
                            "tote_vorh": sum(s[1] for s in sel)})
    return {
        "form": "lambda = exp(art_* + b_ln_bhd·ln(BHD cm) + b_bhd_10·BHD/10 + b_bal_10·BAL/10 + b_g_10·G/10); "
                "P(Tod in einem Jahr) = 1 - exp(-lambda); Grundsterblichkeit = lambda · faktor_grundsterblichkeit",
        "variablen": namen, "b": dict(zip(namen, b)), "se_klassisch": dict(zip(namen, se)),
        "se_trakt_cluster": dict(zip(namen, se_c)), "n_baeume": len(z), "n_tote": int(sum(y)),
        "deviance": gf["deviance"], "raten_beobachtet_2012_2022": raten, "tote_nach_bhd_klasse": klassen,
        "teilperioden_ci2017": teil, "faktor_grundsterblichkeit": faktor,
        "gueltigkeit": {"bhd_cm": quantile([o["d"] for o in z]), "bal_m2_ha": quantile([o["bal"] for o in z]),
                        "g_m2_ha": quantile([o["G"] for o in z])},
    }


def teilperioden_mortalitaet(daten):
    """Gleiche Bäume (Unterstichprobe CI 2017, Thüringen): Sterberate 2012-2017 gegen 2017-2022."""
    if ("16", "ci2017") not in daten:
        return {}
    e12, b12 = daten[("16", "bwi2012")]
    e17, b17 = daten[("16", "ci2017")]
    e22, b22 = daten[("16", "bwi2022")]
    zaehler = defaultdict(lambda: {"tote1": 0, "exp1": 0.0, "tote2": 0, "exp2": 0.0, "tote_g": 0, "exp_g": 0.0,
                                   "genutzt1": 0, "genutzt2": 0, "baeume": 0})
    for key in sorted(b17):
        b = b17[key]
        a12 = b12.get(key)
        if a12 is None or a12["status"] not in LEBEND or a12["d"] < 7:
            continue
        e = key[:3]
        t1 = jahre(e12[e], e17[e]) if e in e12 and e in e17 else None
        t2 = jahre(e17[e], e22[e]) if e in e17 and e in e22 else None
        if t1 is None or t2 is None:
            continue
        for gr in (a12["art"], "alle"):
            zz = zaehler[gr]
            zz["baeume"] += 1
            if b["status"] in ABGESTORBEN:
                zz["tote1"] += 1
                zz["exp1"] += t1
                zz["tote_g"] += 1
                zz["exp_g"] += t1
            elif b["status"] in GENUTZT:
                zz["genutzt1"] += 1
                zz["exp1"] += t1 / 2
                zz["exp_g"] += t1 / 2
            elif b["status"] == "1":
                zz["exp1"] += t1
                b4 = b22.get(key)
                if b4 is None:
                    zz["exp_g"] += t1
                    continue
                if b4["status"] in ABGESTORBEN:
                    zz["tote2"] += 1
                    zz["exp2"] += t2
                    zz["tote_g"] += 1
                    zz["exp_g"] += t1 + t2
                elif b4["status"] in GENUTZT:
                    zz["genutzt2"] += 1
                    zz["exp2"] += t2 / 2
                    zz["exp_g"] += t1 + t2 / 2
                elif b4["status"] == "1":
                    zz["exp2"] += t2
                    zz["exp_g"] += t1 + t2
                else:
                    zz["exp_g"] += t1
    erg = {}
    for gr in sorted(zaehler):
        zz = zaehler[gr]
        erg[gr] = {"baeume": zz["baeume"], "tote_2012_2017": zz["tote1"], "tote_2017_2022": zz["tote2"],
                   "genutzt_2012_2017": zz["genutzt1"], "genutzt_2017_2022": zz["genutzt2"],
                   "rate_2012_2017": zz["tote1"] / zz["exp1"] if zz["exp1"] else None,
                   "rate_2017_2022": zz["tote2"] / zz["exp2"] if zz["exp2"] else None,
                   "rate_2012_2022": zz["tote_g"] / zz["exp_g"] if zz["exp_g"] else None}
    return erg


# ---------------------------------------------------------------------------------------------
# 5. Einwuchs
# ---------------------------------------------------------------------------------------------

def einwuchs_daten(daten, ecken_info, id_klein):
    """Je Trakteck (in beiden Inventuren mit Probebäumen) die Einwuchsrate in Stämmen/ha/a:
    neue Probebäume (Kennziffer 0) mit BHD ab 7 cm am Ende, deren zurückgerechneter BHD am Anfang
    (BHD_Ende - t · mittlerer Durchmesserzuwachs der Art bei 7-15 cm) unter 7 cm lag.
    Jeder Baum zählt mit ZF/g (Stämme/ha) am Periodenende."""
    neu = defaultdict(list)
    for (land, inv), (_, baeume) in sorted(daten.items()):
        if land != "16" or inv not in ("bwi2012", "bwi2022"):
            continue
        for key in sorted(baeume):
            b = baeume[key]
            if b["status"] == "0" and b["d"] >= 7.0:
                neu[(b["ecke"], inv)].append(b)
    zeilen = []
    for ei in ecken_info:
        if ei["land"] != "16":
            continue
        nach = {"bwi2002": "bwi2012", "bwi2012": "bwi2022"}[ei["periode"]]
        rate, arten = 0.0, []
        for b in neu.get((ei["ecke"], nach), []):
            d_anf = b["d"] - ei["t"] * id_klein.get(b["art"], 3.0) / 10.0
            if d_anf < 7.0:
                rate += ZF / g_m2(b["d"]) / ei["t"]
                arten.append(b["art"])
        zeilen.append(dict(ei, rate=rate, einwuchs_arten=arten))
    return zeilen


def licht_c(anteile, c_art):
    return sum(c_art[a] * p for a, p in anteile.items())


def kalibriere_einwuchs(zeilen, c_art):
    erg = {}
    formen = {"G": lambda z: [1.0, z["G"] / 10.0],
              "lnT": lambda z: [1.0, -licht_c(z["anteile"], c_art) * z["G"]],
              "G_kleine_baeume": lambda z: [1.0, z["G"] / 10.0, math.log(1.0 + z["n_klein"] / 100.0)]}
    for name, fx in formen.items():
        b, se, se_c, mus, gf = glm([fx(z) for z in zeilen], [z["rate"] for z in zeilen], "poisson",
                                   gewicht=[z["t"] for z in zeilen],
                                   cluster=[(z["land"], z["ecke"][1]) for z in zeilen])
        erg[name] = {"b": b, "se_klassisch": se, "se_trakt_cluster": se_c, "deviance": gf["deviance"],
                     "deviance_null": gf["deviance_null"], "dispersion": gf["dispersion"]}
    erg["G"]["form"] = "Einwuchs (Stämme/ha/a) = exp(b0 + b1·G/10)"
    erg["lnT"]["form"] = "Einwuchs = exp(b0 + b1·ln T), T = exp(-c_mischung·G)"
    erg["G_kleine_baeume"]["form"] = "Einwuchs = exp(b0 + b1·G/10 + b2·ln(1 + N_unter_15cm/100))"
    tab = []
    for lo, hi in ((0, 12), (12, 20), (20, 28), (28, 36), (36, 200)):
        for per in ("bwi2002", "bwi2012"):
            sel = [z for z in zeilen if lo <= z["G"] < hi and z["periode"] == per]
            if sel:
                tab.append({"g_klasse": [lo, hi], "periode": PERIODENNAME[per], "traktecken": len(sel),
                            "einwuchs_stamm_ha_a": sum(z["rate"] for z in sel) / len(sel)})
    tab_klein = []
    for lo, hi in ((0, 1), (1, 200), (200, 600), (600, 100000)):
        sel = [z for z in zeilen if lo <= z["n_klein"] < hi]
        if sel:
            tab_klein.append({"n_unter_15cm_je_ha": [lo, hi], "traktecken": len(sel),
                              "einwuchs_stamm_ha_a": sum(z["rate"] for z in sel) / len(sel),
                              "g_mittel": sum(z["G"] for z in sel) / len(sel)})
    gesamt = {}
    for per in ("bwi2002", "bwi2012"):
        sel = [z for z in zeilen if z["periode"] == per]
        gesamt[PERIODENNAME[per]] = {"traktecken": len(sel),
                                     "einwuchs_stamm_ha_a": sum(z["rate"] for z in sel) / len(sel),
                                     "g_mittel": sum(z["G"] for z in sel) / len(sel)}
    rv = {}
    for lern, test in (("bwi2002", "bwi2012"), ("bwi2012", "bwi2002")):
        lr = [z for z in zeilen if z["periode"] == lern]
        ts = [z for z in zeilen if z["periode"] == test]
        b, _, _, _, _ = glm([[1.0, z["G"] / 10] for z in lr], [z["rate"] for z in lr], "poisson",
                            gewicht=[z["t"] for z in lr])
        vorh = sum(math.exp(b[0] + b[1] * z["G"] / 10) for z in ts) / len(ts)
        beob = sum(z["rate"] for z in ts) / len(ts)
        rv[f"kalibriert_{PERIODENNAME[lern]}_geprueft_{PERIODENNAME[test]}"] = {
            "beob": beob, "vorh": vorh, "bias_prozent": 100 * (vorh - beob) / beob}
    faelle = [(z["anteile"], a) for z in zeilen for a in z["einwuchs_arten"]]
    alpha = 0.5
    q = {a: 1.0 / len(ARTEN) for a in ARTEN}
    for _ in range(2000):
        rs = []
        for ant, a in faelle:
            lok = alpha * ant.get(a, 0.0)
            hin = (1 - alpha) * q[a]
            rs.append(lok / (lok + hin) if lok + hin > 0 else 0.0)
        alpha_neu = sum(rs) / len(rs)
        qn = defaultdict(float)
        for (_, a), r in zip(faelle, rs):
            qn[a] += 1 - r
        summe = sum(qn.values())
        q = {a: (qn[a] / summe if summe > 0 else 0.0) for a in ARTEN}
        fertig = abs(alpha_neu - alpha) < 1e-12
        alpha = alpha_neu
        if fertig:
            break
    beob_anteile = defaultdict(int)
    for _, a in faelle:
        beob_anteile[a] += 1
    erg.update({"nach_g_klasse": tab, "nach_kleinen_baeumen": tab_klein, "gesamt": gesamt,
                "rueckvorhersage": rv,
                "artenmischung": {"form": "P(Art) = alpha·Grundflächenanteil der Art am Trakteck + (1 - alpha)·q_Art",
                                  "alpha_oertlich": alpha, "hintergrund_q": q, "n_einwuchsbaeume": len(faelle),
                                  "anteile_beobachtet": {a: beob_anteile[a] / len(faelle) for a in ARTEN}}})
    return erg


# ---------------------------------------------------------------------------------------------
# Verjüngungsschicht: Gleichgewichtsfluss und Ansamungsrate (gleiche Formeln wie im Kern)
# ---------------------------------------------------------------------------------------------

def verjuengung_parameter(kz):
    ahorn3 = sum(kz["vm-sterben-3j-ahorn-schatten"]["spanne"]) / 2 / 100
    return {
        "hoehenklassen_m": [[0.1, 0.5], [0.5, 1.3], [1.3, 3.0], [3.0, 6.0], [6.0, None]],
        "ligot": {
            "buche": {"b": kz["vm-hoehe-licht-b-buche"]["wert"], "c": kz["vm-hoehe-licht-c-buche"]["wert"],
                      "kennzahlen": ["vm-hoehe-licht-b-buche", "vm-hoehe-licht-c-buche"]},
            "eiche": {"b": kz["vm-hoehe-licht-b-eiche"]["wert"], "c": kz["vm-hoehe-licht-c-eiche"]["spanne"][1],
                      "kennzahlen": ["vm-hoehe-licht-b-eiche", "vm-hoehe-licht-c-eiche (Wert überwachsen)"]},
        },
        "ligot_zuordnung": {"buche": "buche", "tanne": "buche", "fichte": "buche", "douglasie": "buche",
                            "alh": "buche", "eiche": "eiche", "kiefer": "eiche", "laerche": "eiche", "aln": "eiche"},
        "schattensterben_je_jahr": {
            "buche": kz["vm-sterben-jaehrlich-buche-schatten"]["wert"] / 100,
            "ahorn": 1 - (1 - ahorn3) ** (1 / 3),
            "kennzahlen": ["vm-sterben-jaehrlich-buche-schatten", "vm-sterben-3j-ahorn-schatten (Mitte, auf 1 Jahr)"]},
        "schattensterben_zuordnung": {"buche": "buche", "tanne": "buche", "fichte": "ahorn", "douglasie": "ahorn",
                                      "alh": "ahorn", "eiche": "ahorn", "kiefer": "ahorn", "laerche": "ahorn",
                                      "aln": "ahorn"},
        "kompensation_licht_prozent": {
            "buche": sum(kz["vm-kompensation-buche"]["spanne"]) / 2, "eiche": kz["vm-kompensation-eiche"]["wert"],
            "kennzahlen": ["vm-kompensation-buche (Mitte)", "vm-kompensation-eiche"]},
        "kompensation_zuordnung": {"buche": "buche", "tanne": "buche", "fichte": "buche", "douglasie": "buche",
                                   "alh": "buche", "eiche": "eiche", "kiefer": "eiche", "laerche": "eiche",
                                   "aln": "eiche"},
        "sterben_bei_vollem_licht_je_jahr": 0.01,
        "licht_volle_ueberlebensrate_prozent": 20.0,
        "spielannahmen": ["Zuordnung der Arten zu Buche/Eiche bzw. Buche/Ahorn nach Schattentoleranz",
                          "Sterberate 1 %/a ab 20 % Licht, linear zwischen Kompensationspunkt und 20 %",
                          "unter dem Kompensationspunkt steigt die Sterberate bis zum Doppelten",
                          "Ligot-Funktion mit alpha = 0 und über 3 m Höhe extrapoliert",
                          "Höhenklassen 0,1-0,5-1,3-3-6 m und Derbholzschwelle bei der Höhe der Höhenkurve für 7 cm"],
    }


def verjuengung_wachstum(p, art, licht, h_m):
    lz = p["ligot"][p["ligot_zuordnung"][art]]
    return lz["b"] * math.sqrt(h_m * 100) / (1 + math.exp(1 - licht / lz["c"])) / 100.0  # m/a


def verjuengung_sterben(p, art, licht):
    m_s = p["schattensterben_je_jahr"][p["schattensterben_zuordnung"][art]]
    komp = p["kompensation_licht_prozent"][p["kompensation_zuordnung"][art]]
    voll = p["licht_volle_ueberlebensrate_prozent"]
    m0 = p["sterben_bei_vollem_licht_je_jahr"]
    if licht <= komp:
        return min(0.5, m_s * komp / max(licht, komp / 2))
    if licht >= voll:
        return m0
    return m_s + (m0 - m_s) * (licht - komp) / (voll - komp)


def verjuengung_durchlass(p, art, licht, h7):
    """Anteil der Ansamung, der im Gleichgewicht die Derbholzschwelle erreicht (diskrete Jahresschritte
    wie im Kern: erst Überleben (1-m), dann Aufstieg mit Anteil min(1, iH/Klassenbreite))."""
    tau = 1.0
    for lo, hi in p["hoehenklassen_m"]:
        hi = h7 if hi is None else hi
        auf = min(1.0, verjuengung_wachstum(p, art, licht, (lo + hi) / 2) / (hi - lo))
        m = verjuengung_sterben(p, art, licht)
        tau *= (1 - m) * auf / (1 - (1 - m) * (1 - auf))
    return tau


# ---------------------------------------------------------------------------------------------
# 6. Volumen
# ---------------------------------------------------------------------------------------------

# Derbholzfunktionen aus den TreeGrOSS-Modelleinstellungen der NW-FVA (Fassung 19.12.2019, CC BY 4.0,
# quellen/nwfva-2019-treegross-modelleinstellungen.md), umgeschrieben auf die Formzahl f = Summe b_i·x_i; V = f·g·H.
# Bis Stand 6 stand hier eine eigene Anpassung an V/(G·Hg) der Ertragstafeln.
VOLUMEN_FUNKTIONEN = {
    "buche": ("Buche, Bergel 1973", {"konstante": 0.4039, "h": 0.0017335, "1/h": 1.1267, "1/d3": -118.188, "d2": 0.0000042}),
    "eiche": ("Eiche, Bergel 1974", {"konstante": 0.4786, "1/d": -1.011176, "1/h": 2.10428, "1/(d·h2)": -203.1997}),
    "fichte": ("Fichte, Bergel 1987", {"konstante": 0.04016, "1/d2": -27.56211, "1/ln(d)": 1.36195, "h/d": 0.057654}),
    "douglasie": ("Douglasie, Bergel 1987", {"konstante": 0.46155, "1/(h·d2)": -200.31914, "1/d": 0.8734, "ln(d)2": -0.0052,
                                             "1/(h·d)": 7.3594}),
    "kiefer": ("Kiefer, Bergel 1987", {"konstante": 0.40804, "1/(h·d2)": -318.3342, "1/(h·d)": 36.90522, "1/d2": -4.05292}),
    "laerche": ("Europäische Lärche, Bergel 1974", {"konstante": 0.583, "1/h2": 4.52132, "1/(h·d)": -5.59827, "lg(d)": -0.2101,
                                                    "lg(h)": 0.12363, "1/(d·h2)": 21.92938}),
    # 0,88·(0,482·(h − 1) + 0,1145·h·(d − 12)/(1,8·d − 10))·g, durch g·h geteilt
    "birke": ("Birke, Gerold", {"konstante": 0.42416, "1/h": -0.42416, "(d-12)/(1,8·d-10)": 0.10076}),
}
VOLUMEN_ZUORDNUNG = {"buche": "buche", "fichte": "fichte", "kiefer": "kiefer", "eiche": "eiche", "laerche": "laerche",
                     "douglasie": "douglasie", "tanne": "fichte", "alh": "buche", "aln": "birke"}
VOLUMEN_TERME = {
    "konstante": lambda d, h: 1.0, "h": lambda d, h: h, "1/h": lambda d, h: 1 / h, "1/h2": lambda d, h: 1 / h ** 2,
    "1/d": lambda d, h: 1 / d, "1/d2": lambda d, h: 1 / d ** 2, "1/d3": lambda d, h: 1 / d ** 3, "d2": lambda d, h: d * d,
    "1/(h·d)": lambda d, h: 1 / (h * d), "1/(h·d2)": lambda d, h: 1 / (h * d * d), "1/(d·h2)": lambda d, h: 1 / (d * h * h),
    "h/d": lambda d, h: h / d, "1/ln(d)": lambda d, h: 1 / math.log(d), "ln(d)2": lambda d, h: math.log(d) ** 2,
    "lg(d)": lambda d, h: math.log10(d), "lg(h)": lambda d, h: math.log10(h),
    "(d-12)/(1,8·d-10)": lambda d, h: (d - 12) / (1.8 * d - 10),
}


def formzahl(volumen, art, d, h):
    """Derbholzformzahl wie im Kern (simulation/kern/volumen.js): Höhe nach unten begrenzt, nie negativ."""
    h = max(h, volumen["hoehe_min_m"][art])
    b = volumen["funktionen"][volumen["zuordnung"][art]]["b"]
    return max(0.0, sum(w * VOLUMEN_TERME[t](d, h) for t, w in b.items()))


def tafelformzahl(kz):
    """Derbholzformzahl f = V/(G·Hg) aus den NW-FVA-Ertragstafeln (verbleibender Bestand),
    angepasst als f = b0 + b1/Dg + b2/Hg + b3·Dg/Hg (Dg cm, Hg m). Bis Stand 6 die Volumenfunktion des Kerns; seit
    Stand 7 nur noch Volumenmaß der Tafeln für die Auslese der Durchforstung in den Tafelprüfungen."""
    erg = {}
    for kuerzel in ("bu", "fi", "ki", "ei", "dgl"):
        X, y = [], []
        boni = tafelbonitaeten(kz, kuerzel)
        for h100 in boni:
            rv = {a: v for a, v in kz[tafelkennung(kuerzel, h100, "vorrat")]["reihe"]}
            rg = {a: v for a, v in kz[tafelkennung(kuerzel, h100, "grundflaeche")]["reihe"]}
            rh = {a: v for a, v in kz[tafelkennung(kuerzel, h100, "mittelhoehe")]["reihe"]}
            rd = {a: v for a, v in kz[tafelkennung(kuerzel, h100, "dg")]["reihe"]}
            for a in sorted(rv):
                if a in rg and a in rh and a in rd and rg[a] > 0 and rh[a] > 0:
                    d, h = rd[a], rh[a]
                    X.append([1.0, 1 / d, 1 / h, d / h])
                    y.append(rv[a] / (rg[a] * h))
        b, se, _, _, s = kq(X, y)
        vorh = [sum(bi * xi for bi, xi in zip(b, x)) for x in X]
        erg[kuerzel] = {"form": "f = b0 + b1/BHD + b2/H + b3·BHD/H; V = f·g·H (Derbholz mit Rinde, m³)",
                        "b": b, "se": se, "rmse_formzahl": s, "n_tafelwerte": len(y),
                        "fehler_formzahl": fehlermasse(list(zip(y, vorh))),
                        "gueltigkeit": {"dg_cm": [min(1 / x[1] for x in X), max(1 / x[1] for x in X)],
                                        "hg_m": [min(1 / x[2] for x in X), max(1 / x[2] for x in X)]},
                        "kennzahlen": [tafelkennung(kuerzel, h, g) for h in boni
                                       for g in ("vorrat", "grundflaeche", "mittelhoehe", "dg")]}
    return erg


def volumen_treegross(kz):
    """Übernommene Funktionen, untere Höhengrenze je Artengruppe (kleinste Mittelhöhe ihrer Ertragstafel) und Vergleich:
    Volumen des Mittelstamms (Dg, Hg) mal Stammzahl gegen den Tafelvorrat, ab Dg 10 cm."""
    hoehe_min, tafeln = {}, {}
    for kuerzel in ("bu", "fi", "ki", "ei", "dgl"):
        zeilen = []
        for h100 in tafelbonitaeten(kz, kuerzel):
            r = {g: dict(map(tuple, kz[tafelkennung(kuerzel, h100, g)]["reihe"]))
                 for g in ("vorrat", "grundflaeche", "mittelhoehe", "dg")}
            zeilen += [(r["dg"][a], r["mittelhoehe"][a], r["grundflaeche"][a], v) for a, v in sorted(r["vorrat"].items())
                       if all(a in r[g] for g in r) and r["grundflaeche"][a] > 0]
        hoehe_min[kuerzel] = min(z[1] for z in zeilen)
        tafeln[kuerzel] = [z for z in zeilen if z[0] >= 10]
    vol = {"form": "V = f·g·H (Derbholz mit Rinde, m³), g = π/4·(BHD/100)², f = Summe b_i·x_i mit d = BHD (cm), h = Höhe (m), "
                   "h in f mindestens hoehe_min_m, f mindestens 0",
           "funktionen": {n: {"herkunft": q, "b": b} for n, (q, b) in VOLUMEN_FUNKTIONEN.items()},
           "zuordnung": VOLUMEN_ZUORDNUNG,
           "zuordnung_begruendung": "Tanne ohne eigene Funktion der Quelle, wie Fichte. ALH wie Buche: an 1.461 Thüringer "
                                    "Probebäumen der BWI 2022 +5,7 % gegen +10,7 % mit der Eichengleichung, die die Quelle für "
                                    "Esche und Ahorn führt. ALN wie Birke: +0,4 % an 900 Bäumen (Spielannahme).",
           "hoehe_min_m": {a: hoehe_min[TAFEL[a]] for a in ARTEN}}
    vol["vergleich_ertragstafel_mittelstamm_prozent"] = {}
    for kuerzel, art in (("bu", "buche"), ("fi", "fichte"), ("ki", "kiefer"), ("ei", "eiche"), ("dgl", "douglasie")):
        abw = [100 * (g * h * formzahl(vol, art, d, h) / v - 1) for d, h, g, v in tafeln[kuerzel]]
        vol["vergleich_ertragstafel_mittelstamm_prozent"][art] = {"n": len(abw), "mittel": sum(abw) / len(abw),
                                                                  "min": min(abw), "max": max(abw)}
    vol["tafelformzahl"] = {"zweck": "Volumenmaß der Ertragstafeln, nur für die Tafelprüfungen (Auslese der Durchforstung); "
                                     "der Kern rechnet nicht damit", **tafelformzahl(kz)}
    return vol


# ---------------------------------------------------------------------------------------------
# Hauptprogramm
# ---------------------------------------------------------------------------------------------

LITERATUR_IDS = [
    "vm-gmax-buche", "vm-gmax-eiche", "vm-gmax-fichte", "vm-gmax-douglasie", "vm-gmax-kiefer",
    "vm-licht-grundflaeche-koeff-buche", "vm-licht-grundflaeche-koeff-eiche", "vm-licht-grundflaeche-koeff-kiefer",
    "vm-totholz-k-buche", "vm-totholz-k-fichte", "vm-totholz-k-kiefer", "vm-totholz-k-frueh-eiche",
    "vm-totholz-k-frueh-birke", "vm-totholz-k-frueh-ahorn",
    "vm-totholz-halbwert-buche", "vm-totholz-halbwert-fichte", "vm-totholz-halbwert-kiefer",
    "vm-hoechstalter-modell-buche", "vm-hoechstalter-modell-eiche", "vm-hoechstalter-modell-fichte",
    "vm-hoechstalter-modell-kiefer", "vm-hoechstalter-modell-douglasie", "vm-hoechstalter-modell-laerche",
    "vm-hoechstalter-modell-esche", "vm-hoechstalter-modell-moorbirke",
    "vm-mortalitaet-buche-ch", "vm-mortalitaet-fichte-ch", "vm-mortalitaet-kiefer-ch", "vm-mortalitaet-eiche-ch",
    "vm-mortalitaet-tanne-ch", "vm-mortalitaet-alle-ch", "vm-mortalitaet-nwr-alle",
    "vm-mortalitaet-nwr-buche", "vm-mortalitaet-nwr-fichte", "vm-mortalitaet-nwr-eiche",
    "et-erstdurchforstung-oberhoehe",
    "et-zielstaerke-bu", "et-zielstaerke-fi", "et-zielstaerke-ki", "et-zielstaerke-ei", "et-zielstaerke-dgl",
    "et-z-baum-zahl-bu", "et-z-baum-zahl-fi", "et-z-baum-zahl-ki", "et-z-baum-zahl-ei", "et-z-baum-zahl-dgl",
    "stammzahlkurve-parameter-a-zd65-th", "stammzahlkurve-parameter-a-zd70-th",
    "eingriffsturnus-buchenplenterwald-hainich", "grundflaeche-buchenplenterwald-ziel-th",
]


def pruefwerte(zuwachs, hoehe, mort, si_mittel, volumen):
    """Vorhersagen für feste Beispielbäume, mit denen die Tests des Kerns prüfen, dass der Kern die
    Gleichungen genau so rechnet wie dieses Skript."""
    faelle = []
    for art in ARTEN:
        for d, bal_, G, dsi, hs, dq in ((12.0, 30.0, 36.0, -3.0, 2, 30.0), (35.0, 10.0, 28.0, 0.0, 3, 32.0),
                                       (60.0, 0.0, 24.0, 4.0, 4, 40.0)):
            fall = {"art": art, "bhd": d, "bal": bal_, "G": G, "bonitaet": si_mittel[art] + dsi,
                    "hoehenstufe": {2: "planar_kollin", 3: "submontan", 4: "montan"}[hs], "Dq": dq}
            o = {"d": d, "bal": bal_, "G": G, "si": si_mittel[art] + dsi, "hs": hs, "periode": "bwi2002", "dq": dq}
            if art in zuwachs:
                z = zuwachs[art]
                fit = {"b": [z["b"][n] for n in z["variablen"]], "smearing": 1.0}
                fall["ig"] = zuwachs_vorhersage(fit, dict(o, si=si_mittel[art] + dsi), z["form"], z["bonitaet_bezug_m"])
            if art in hoehe:
                h = hoehe[art]
                fall["hoehe"] = hoehe_vorhersage([h["b"][n] for n in h["variablen"]], o, h["form"], h["exponent_p"],
                                                 h["bonitaet_bezug_m"])
            if f"art_{art}" in mort["b"]:
                eta = mort["b"][f"art_{art}"] + sum(mort["b"][n] * x for n, x in
                                                     zip(MORT_VARIABLEN, [math.log(d), d / 10, bal_ / 10, G / 10]))
                lam = math.exp(eta) * mort["faktor_grundsterblichkeit"]
                zus = mort.get("zusatz_exploratorien")
                if zus and zus["aktiv"]:
                    z = {"konstante": 1.0, "bal_10": bal_ / 10, "g_10": G / 10, "ln_rel_d": math.log(d / dq),
                         "bal_rel": bal_ / G, "ln_bhd": math.log(d),
                         "art_laub": 1.0 if art in ("alh", "aln", "eiche") else 0.0,
                         "art_nadel": 1.0 if art not in ("alh", "aln", "eiche", "buche") else 0.0}
                    lam += math.exp(sum(zus["gamma"][n] * z[n] for n in zus["variablen"]))
                fall["p_tod"] = 1 - math.exp(-lam)
            hv = fall.get("hoehe") or 20.0
            fall["volumen_hoehe"] = hv
            fall["volumen"] = formzahl(volumen, art, d, hv) * math.pi / 4 * (d / 100) ** 2 * hv
            faelle.append(fall)
    return faelle


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("ordner", help="Ordner mit den CSV-Dateien der BWI-Web-API")
    ap.add_argument("--aus", default=os.path.join(REPO, "simulation", "kern", "koeffizienten.json"))
    ap.add_argument("--datum", default=KALIBRIERDATUM)
    ap.add_argument("--exploratorien", metavar="ORDNER", default=None,
                    help="Ordner mit den Exploratorien-Datensätzen (ZIP oder entpackte CSV); erzeugt Stand 2 "
                         "(Bonität aus mehreren Höhenmessbäumen mit Regressionskalibrierung, Sterbe- und "
                         "Einwuchsauswertung der Exploratorien). Ohne das Argument entsteht Stand 1.")
    ap.add_argument("--stand3", action="store_true",
                    help="nur mit --exploratorien: erzeugt Stand 3 (Verjüngungsschicht in wirklichen Pflanzen, "
                         "Licht unter Nadelholz und Untergrenze, Dichte- und Alterssterben, Zuwachs unterdrückter "
                         "Bäume, Korrektur der Höhenfortschreibung; werkzeuge/kalibrierung/stand3.py)")
    ap.add_argument("--stand4", action="store_true",
                    help="nur mit --stand3: erzeugt Stand 4 (Skala und Form der Wachstumsminderung unterdrückter Bäume, "
                         "Alterssterben dicker Buchen nur ungenutzt, Licht-Höhenzuwachs der Verjüngung je Art; "
                         "werkzeuge/kalibrierung/stand4.py)")
    ap.add_argument("--stand5", action="store_true",
                    help="nur mit --stand4: erzeugt Stand 5 (Licht der Verjüngungsschicht ohne Restlicht-Untergrenze, "
                         "Lichtkoeffizient Buche und Tanne auf einem Raster gemeinsam mit Ansamung und Höhenzuwachsfaktor "
                         "über 3 m kalibriert; werkzeuge/kalibrierung/stand5.py; Versuch verworfen, Prüfbericht des Kerns 17)")
    ap.add_argument("--stand6", action="store_true",
                    help="nur mit --stand4, nicht mit --stand5: erzeugt Stand 6 (weiche Restlicht-Untergrenze: über der "
                         "Untergrenze sinkt das Licht der Verjüngungsschicht mit der Grundfläche weiter; Abnahme c2 "
                         "gemeinsam mit Ansamung und Höhenzuwachsfaktor über 3 m kalibriert; werkzeuge/kalibrierung/stand6.py)")
    ap.add_argument("--ohne-frischtote", action="store_true",
                    help="frisch abgestorbene Bäume (damage_dead) wie bis 24.12.2026 als lebend zählen; erzeugt die gültige "
                         "koeffizienten.json des Kerns (Prüfbericht des Kerns, Abschnitt 25)")
    arg = ap.parse_args()
    global FRISCHTOTE
    FRISCHTOTE = not arg.ohne_frischtote
    stand2 = arg.exploratorien is not None
    if arg.stand6 and (not arg.stand4 or arg.stand5):
        print("--stand6 braucht --stand4 und schließt --stand5 aus", file=sys.stderr)
        return 2
    if arg.stand5 and not arg.stand4:
        print("--stand5 braucht --stand4", file=sys.stderr)
        return 2
    if arg.stand4 and not arg.stand3:
        print("--stand4 braucht --stand3", file=sys.stderr)
        return 2
    if arg.stand3 and not stand2:
        print("--stand3 braucht --exploratorien", file=sys.stderr)
        return 2

    kz = lade_kennzahlen()
    daten = {}
    for land in ("16",) + NACHBARN:
        for inv in ("bwi2002", "bwi2012", "ci2017", "bwi2022"):
            if land != "16" and inv == "ci2017":
                continue
            r = lade_inventur(arg.ordner, land, inv)
            if r is not None:
                daten[(land, inv)] = r
    if ("16", "bwi2012") not in daten or ("16", "bwi2022") not in daten or ("16", "bwi2002") not in daten:
        print("Thüringer Daten (Land 16, BWI 2002, 2012, 2022) fehlen im Ordner.", file=sys.stderr)
        return 2
    laender = ["16"] + [l for l in NACHBARN if all((l, i) in daten for i in ("bwi2002", "bwi2012", "bwi2022"))]
    print("Länder:", laender, file=sys.stderr)
    ohne_ci = {k: v for k, v in daten.items() if k[1] != "ci2017"}

    faecher = oberhoehenfaecher(kz)
    si = standortguete(ohne_ci, faecher)
    si1 = si
    if stand2:
        mess, dmax = bonitaet_messungen(ohne_ci, faecher)
        vk = bonitaet_varianzkomponenten(mess)
        W, EV, M_baeume = standortguete_mehrbaum(mess, dmax, vk)
        si_rk, rk_info = regressionskalibrierung(W, EV)
        si = dict(si1)
        si.update(si_rk)
        print("Bonität Stand 2:", len(si_rk), "Traktecken-Arten kalibriert", file=sys.stderr)
    obs, ecken_info = perioden_daten(daten, si, laender)
    print("Beobachtungen:", len(obs), file=sys.stderr)

    si_mittel = {}
    for art in ARTEN:
        v_th = [o["si"] for o in obs if o["art"] == art and o["si"] is not None and o["land"] == "16"]
        v = [o["si"] for o in obs if o["art"] == art and o["si"] is not None]
        si_mittel[art] = round(sum(v_th) / len(v_th), 1) if len(v_th) >= 20 else round(sum(v) / len(v), 1)

    zuwachs = kalibriere_zuwachs(obs, si_mittel)
    print("Zuwachs fertig", file=sys.stderr)
    rv_zuwachs = rueckvorhersage_zuwachs(obs, si_mittel, {a: zuwachs[a]["form"] for a in zuwachs})
    rv_bestand = rueckvorhersage_bestand(obs, zuwachs, si_mittel)
    hdaten = hoehen_daten(ohne_ci, si, laender)
    hoehe = kalibriere_hoehe(hdaten, si_mittel)
    print("Höhe fertig", file=sys.stderr)
    sharma = sharma_vergleich(hdaten, kz, hoehe, si_mittel)
    mort = kalibriere_mortalitaet(obs, daten, laender)
    print("Mortalität fertig", file=sys.stderr)

    id_klein = {}
    for art in ARTEN:
        v = [o["id_mm"] for o in zuwachs_beob(obs, art) if o["d"] < 15 and o["land"] == "16"]
        id_klein[art] = sum(v) / len(v) if len(v) >= 10 else 3.0
    c_art = {"buche": kz["vm-licht-grundflaeche-koeff-buche"]["wert"],
             "eiche": kz["vm-licht-grundflaeche-koeff-eiche"]["wert"],
             "kiefer": kz["vm-licht-grundflaeche-koeff-kiefer"]["wert"]}
    c_zuordnung = {"buche": "buche", "eiche": "eiche", "kiefer": "kiefer", "fichte": "buche", "tanne": "buche",
                   "douglasie": "buche", "alh": "eiche", "laerche": "kiefer", "aln": "kiefer"}
    c_voll = {a: c_art[c_zuordnung[a]] for a in ARTEN}
    ein_zeilen = einwuchs_daten(daten, ecken_info, id_klein)
    einwuchs = kalibriere_einwuchs(ein_zeilen, c_voll)
    print("Einwuchs fertig", file=sys.stderr)

    vp = verjuengung_parameter(kz)
    g_mittel = mittelwert([e["g_mittel"] for e in einwuchs["gesamt"].values()])
    ziel = mittelwert([e["einwuchs_stamm_ha_a"] for e in einwuchs["gesamt"].values()])
    anteil_mittel = defaultdict(float)
    for z in ein_zeilen:
        for a, p in z["anteile"].items():
            anteil_mittel[a] += p / len(ein_zeilen)
    c_mix = sum(c_voll[a] * anteil_mittel[a] for a in ARTEN)
    mix = einwuchs["artenmischung"]

    def fluss(G, ansamung):
        lt = 100 * math.exp(-c_mix * G)
        return lt, ansamung * sum(
            (mix["alpha_oertlich"] * anteil_mittel[a] + (1 - mix["alpha_oertlich"]) * mix["hintergrund_q"][a])
            * verjuengung_durchlass(vp, a, lt, 9.0) for a in ARTEN)
    licht, durchlass = fluss(g_mittel, 1.0)
    ansamung = ziel / durchlass
    vp["ansamung_pflanzen_ha_a"] = ansamung
    vp["ansamung_kalibrierung"] = {
        "ziel_einwuchs_stamm_ha_a": ziel, "g_mittel_m2_ha": g_mittel, "licht_prozent": licht,
        "c_mischung": c_mix, "hoehe_derbholzschwelle_m_annahme": 9.0, "durchlass_gewichtet": durchlass,
        "artenanteile_mittel": dict(sorted(anteil_mittel.items())),
        "bedeutung": "Pflanzen je ha und Jahr, die in die Höhenklasse 0,1-0,5 m eintreten, verteilt nach der "
                     "Artenmischung des Einwuchses; so kalibriert, dass der Gleichgewichtsfluss der "
                     "Verjüngungsschicht bei mittlerer Thüringer Grundfläche und Artenmischung den mittleren "
                     "BWI-Einwuchs beider Perioden trifft"}
    bG = einwuchs["G"]["b"]
    vp["vergleich_gleichgewicht_bwi"] = [
        {"g_m2_ha": G, "licht_prozent": fluss(G, ansamung)[0],
         "verjuengungsschicht_gleichgewicht": fluss(G, ansamung)[1],
         "bwi_modell_G": math.exp(bG[0] + bG[1] * G / 10)} for G in (5, 10, 15, 20, 25, 30, 35, 40)]

    volumen = volumen_treegross(kz)
    print("Volumen fertig", file=sys.stderr)

    literatur = {}
    for i in LITERATUR_IDS:
        e = kz[i]
        literatur[i] = {"wert": e.get("wert"), "spanne": e.get("spanne"), "einheit": e.get("einheit"),
                        "quelle": e.get("quelle")}
        if e.get("reihe") is not None:
            literatur[i]["reihe"] = e["reihe"]

    expl = None
    if stand2:
        if HIER not in sys.path:
            sys.path.insert(0, HIER)  # auch bei python3 -I (isoliert)
        import exploratorien as ex
        print("Exploratorien ...", file=sys.stderr)
        expl = ex.auswerten(arg.exploratorien, mort)
        st = expl["sterben"]
        fw = st["formen"][st["wahl"]]
        mort["zusatz_exploratorien"] = {
            "aktiv": bool(st["uebernommen"]), "form_name": st["wahl"], "variablen": fw["variablen"],
            "gamma": fw["gamma"], "randloesung": bool(fw.get("randloesung")),
            "form": "lambda = lambda_BWI · faktor_grundsterblichkeit + exp(Summe gamma_i · z_i); z: konstante = 1, "
                    "bal_10 = BAL/10, ln_rel_d = ln(BHD/Dq), g_10 = G/10, bal_rel = BAL/G, art_laub = 1 für "
                    "übriges Laubholz (alh, aln, eiche); im Kern nur, wenn aktiv",
            "regel": st["regel"],
            "begruendung": "Zusätzliches Risiko über dem unveränderten BWI-Grundmodell, geschätzt mit dem BWI-Hazard "
                           "als festem Summanden (keine Doppelzählung). Nicht aktiv: keine Form verbessert die "
                           "Vorhersage außerhalb der Stichprobe gegenüber dem BWI-Modell allein."}
        vp_ex = verjuengung_parameter(kz)
        an = ex.ansamung_buchen_dauerwald(expl["einwuchs"], lambda L: verjuengung_durchlass(vp_ex, "buche", L, 9.0),
                                          c_voll["buche"])
        an["bedeutung"] = ("Ansamung (Pflanzen/ha/a) für buchendominierte Bestände (Standortoption "
                           "ansamungQuelle = 'buchen_dauerwald'); Verhältnisschätzer an den Hainich-Flächen der "
                           "Exploratorien (Einwuchs Buche über 7 cm, 1. -> 2. Inventur) mit demselben "
                           "Gleichgewichtsfluss der Verjüngungsschicht wie im Kern; ersetzt dort den BWI-Wert "
                           "ansamung_pflanzen_ha_a")
        an["c_buche"] = c_voll["buche"]
        vp["ansamung_buchen_dauerwald"] = an

        formen = {a: zuwachs[a]["form"] for a in HAUPTARTEN}
        info = ecken_merkmale(ohne_ci)
        z_iv = bezirk_instrument(W, info)
        si_iv = {}
        for art in HAUPTARTEN:
            k = [x for x in sorted(z_iv) if x[1] == art]
            if len(k) < 30:
                continue
            mz = sum(z_iv[x] for x in k) / len(k)
            mw = sum(W[x] for x in k) / len(k)
            b1 = (sum((z_iv[x] - mz) * (W[x] - mw) for x in k) / sum((z_iv[x] - mz) ** 2 for x in k))
            for x in k:
                si_iv[x] = mw + b1 * (z_iv[x] - mz)
        diagnose = standort_diagnose(obs, {"stand1_staerkster_baum": si1, "mehrbaum_W_naiv": W,
                                           "mehrbaum_regressionskalibriert": si_rk,
                                           "instrument_wuchsbezirk_zweistufig": si_iv}, info, formen)
        print("Standortdiagnose fertig", file=sys.stderr)
        obs1 = [dict(o, si=si1.get((o["ecke"], o["art"]))) for o in obs]
        modelle = {}
        for name, oo, quelle in (("stand1", obs1, si1), ("stand2", obs, si)):
            modelle[name] = {}
            for art in HAUPTARTEN:
                beob = zuwachs_daten_art(oo, art)
                v = [o["si"] for o in oo if o["art"] == art and o["si"] is not None and o["land"] == "16"]
                sm = round(sum(v) / len(v), 1)
                modelle[name][art] = (zuwachs_fit(beob, formen[art], sm, cluster=False), formen[art], sm, quelle)
        bwi_tafel = bwi_gegen_tafel(obs, W, rk_info, modelle, kz)
        hoehenzuwachs = pruefe_hoehenzuwachs(ohne_ci, si, hoehe, si_mittel)
        print("Tafel- und Höhenvergleich fertig", file=sys.stderr)

    pruef = pruefwerte(zuwachs, hoehe, mort, si_mittel, volumen)

    aus = {
        "_lizenz": "CC BY-SA 4.0. Abgeleitet aus den Rohdaten der Bundeswaldinventur (BWI 2002, 2012, 2022, "
                   "Kohlenstoffinventur 2017), Thünen-Institut, CC BY-SA 4.0, sowie aus den NW-FVA-Ertragstafeln "
                   "2024 (Albert u. a., CC BY 4.0) und weiteren Kennzahlen der Wissensbasis (Kennungen je Wert). "
                   "Weitergabe nur unter gleicher Lizenz mit Namensnennung.",
        "_namensnennung": "Datenquelle: Thünen-Institut, Bundeswaldinventur, Rohdaten über die Web-API "
                          "https://ci.thuenen.de/rest/v1/ (CC BY-SA 4.0, https://bwi.info/Download/de/); "
                          "NW-FVA-Ertragstafeln 2024, Albert, Nagel, Schmidt, Nagel, Spellmann (CC BY 4.0). "
                          "Volumenfunktionen: NW-FVA, TreeGrOSS-Modelleinstellungen 2019, Sprauer, Nagel "
                          "(CC BY 4.0, https://nw-fva.de/TgRest/api.html), auf Formzahlen umgeschrieben.",
        "erzeugt": {"skript": "werkzeuge/kalibrierung/kalibriere_kern.py", "datum": arg.datum,
                    "laender": laender,
                    "datensaetze_probebaeume": {f"{l}_{i}": len(b) for (l, i), (_, b) in sorted(daten.items())},
                    "hinweis": "Zwei Läufe mit denselben Daten ergeben dieselbe Datei."},
        "arten": {a: {"name": ANZEIGE[a], "tafel": TAFEL[a], "bonitaet_mittel_thueringen_m": si_mittel[a]}
                  for a in ARTEN},
        "standort": {"oberhoehenfaecher": faecher,
                     "bonitaet_herleitung": "H100 (m) aus Höhe und Alter des stärksten gemessenen Baums der Art am "
                                            "Trakteck über den Oberhöhenfächer, Mittel über die Inventuren; Arten "
                                            "ohne eigene Tafel nutzen die Tafel im Feld arten.*.tafel (Spielannahme)."},
        "zuwachs": {"modell": "ig = exp(Summe b_i·x_i) (cm²/a, Erwartungswert, geschätzt als Quasi-Poisson-PML); BHD neu = "
                              "sqrt(BHD² + 4/π·ig) je Jahr; geschätzt mit dem BHD in Periodenmitte, geprüft durch Jahresschritte über die Periode; BHD in cm, BAL und G in m²/ha, bonitaet = H100 - "
                              "bonitaet_bezug_m, Höhenstufen gegen planar/kollin, periode_2012_2022 = 1 für "
                              "das Zuwachsniveau 2012-2022, ln_rel_bhd = ln(BHD/Dq), bal_je_ln_bhd = BAL/ln(BHD+1)",
                    "auswahlregel": "Formen A-D, 10-fache Kreuzvalidierung nach Trakten; komplexere Form nur bei "
                                    "mindestens 0,5 % kleinerem RMSE (cm²/a)",
                    "arten": zuwachs, "rueckvorhersage_perioden": rv_zuwachs,
                    "rueckvorhersage_traktecken_grundflaeche": rv_bestand},
        "hoehe": {"modell": "H = 1,3 + (BHD/(a + b·BHD))^p; a = Summe a_i·x_i, b = Summe b_i·x_i; x: 1, "
                            "bonitaet (H100 - Bezug), G (m²/ha), ln(BHD/Dq); im Kern wächst jeder Baum um die "
                            "Differenz der Kurve zwischen altem BHD (alte G, Dq) und neuem BHD (neue G, Dq)",
                  "arten": hoehe, "vergleich_sharma_2019": sharma},
        "mortalitaet": mort,
        "einwuchs": {"daten": "Thüringen, Traktecken mit Probebäumen in beiden Inventuren",
                     "modelle": einwuchs, "zuwachs_7_15cm_mm_a": id_klein,
                     "licht_c_je_art": c_voll, "licht_c_zuordnung": c_zuordnung,
                     "licht_c_kennzahlen": ["vm-licht-grundflaeche-koeff-buche", "vm-licht-grundflaeche-koeff-eiche",
                                            "vm-licht-grundflaeche-koeff-kiefer"],
                     "licht_c_offen": ["fichte", "tanne", "douglasie", "alh", "laerche", "aln"]},
        "verjuengung": vp,
        "volumen": volumen,
        "literatur": literatur,
        "pruefwerte": pruef,
    }
    if stand2:
        staerke_stand2(aus, expl, vk, rk_info, M_baeume, diagnose, bwi_tafel, hoehenzuwachs)
    if arg.stand3:
        import stand3
        import exploratorien as ex
        hz4 = None
        if arg.stand4:
            import stand4
            hz4 = stand4.verjuengung_hoehenzuwachs(kz)
            stand4.installiere_hoehenzuwachs(stand3, hz4)
        print("Stand 3 ...", file=sys.stderr)
        stand3.staerke_stand3(aus, sys.modules[__name__], ex, kz, arg.exploratorien, expl, obs,
                              {k: v for k, v in ohne_ci.items() if k[0] == "16"}, si, ein_zeilen, einwuchs,
                              dict(sorted(anteil_mittel.items())))
    if arg.stand4:
        print("Stand 4 ...", file=sys.stderr)
        stand4.staerke_stand4(aus, sys.modules[__name__], kz, obs, W, stand3._gmax, hz4)
    if arg.stand5:
        import stand5
        print("Stand 5 ...", file=sys.stderr)
        stand5.staerke_stand5(aus, sys.modules[__name__], stand3, kz, expl, ein_zeilen, einwuchs,
                              dict(sorted(anteil_mittel.items())))
    if arg.stand6:
        import stand6
        print("Stand 6 ...", file=sys.stderr)
        stand6.staerke_stand6(aus, sys.modules[__name__], stand3, kz, expl, ein_zeilen, einwuchs,
                              dict(sorted(anteil_mittel.items())))
    gerundet = rund(aus)
    gerundet["volumen"]["funktionen"] = volumen["funktionen"]  # übernommene Werte ungerundet
    text = json.dumps(gerundet, ensure_ascii=False, indent=1) + "\n"
    os.makedirs(os.path.dirname(arg.aus), exist_ok=True)
    with open(arg.aus, "w", encoding="utf-8") as f:
        f.write(text)
    print("geschrieben:", arg.aus, file=sys.stderr)
    return 0


def mittelwert(v):
    return sum(v) / len(v)


BWI_QUELLE = ("Bundeswaldinventur (BWI 2002, 2012, 2022, Kohlenstoffinventur 2017), Rohdaten der Web-API "
              "des Thünen-Instituts; Thüringen, für Douglasie und Tanne mit Nachbarländern")
BWI_LIZENZ = "CC BY-SA 4.0"
EXPL_LIZENZ = "CC BY 4.0"
EXPL_HINWEIS = ("Abgeleitet aus Daten der Biodiversitäts-Exploratorien (DFG-Schwerpunktprogramm 1374), "
                "lizenziert CC BY 4.0. Die Datenvereinbarung der Exploratorien (Namensnennung, Zitat der "
                "Datensätze, Dank) gilt auch für abgeleitete Daten wie die Koeffizienten in dieser Datei.")


def staerke_stand2(aus, expl, vk, rk_info, m_baeume, diagnose, bwi_tafel, hoehenzuwachs):
    """Ergänzungen von Stand 2: Datenquelle und Lizenz je Teilmodell, Exploratorien-Auswertung,
    Standortdiagnose."""
    zit = expl["zitate"]
    zitate_text = "; ".join(z["zitat"] for z in zit.values())
    aus["_lizenz"] = (aus["_lizenz"] + " Stand 2 enthält zusätzlich aus den Biodiversitäts-Exploratorien "
                      "abgeleitete Werte (CC BY 4.0, Datensätze im Feld exploratorien.zitate); die Gesamtdatei "
                      "bleibt wegen der BWI-Anteile CC BY-SA 4.0. " + EXPL_HINWEIS)
    aus["_namensnennung"] = aus["_namensnennung"] + " Biodiversitäts-Exploratorien: " + zitate_text
    aus["erzeugt"]["stand"] = 2
    aus["erzeugt"]["hinweis"] = ("Zwei Läufe mit denselben Daten ergeben dieselbe Datei. Stand 2: BWI-Ordner und "
                                 "--exploratorien; ohne das Argument entsteht Stand 1.")
    bwi = {"datenquelle": BWI_QUELLE, "lizenz": BWI_LIZENZ}
    for teil in ("standort", "zuwachs", "hoehe", "mortalitaet", "einwuchs"):
        aus[teil].update(bwi)
    aus["verjuengung"]["datenquelle"] = ("Literaturkennzahlen der Wissensbasis (Kennungen je Wert); Ansamung "
                                         "ansamung_pflanzen_ha_a an den BWI-Einwuchs, ansamung_buchen_dauerwald an "
                                         "den Exploratorien-Einwuchs kalibriert")
    aus["verjuengung"]["lizenz"] = "BWI-Anteil CC BY-SA 4.0; ansamung_buchen_dauerwald CC BY 4.0 (Exploratorien)"
    aus["verjuengung"]["ansamung_buchen_dauerwald"].update(
        {"datenquelle": "Biodiversitäts-Exploratorien, Hainich-Dün, Datensätze 31718, 21426, 22846",
         "lizenz": EXPL_LIZENZ, "hinweis_lizenz": EXPL_HINWEIS})
    aus["mortalitaet"]["zusatz_exploratorien"].update(
        {"datenquelle": "Biodiversitäts-Exploratorien, Hainich-Dün, Datensätze 31718, 21426, 22846, 23368",
         "lizenz": EXPL_LIZENZ, "hinweis_lizenz": EXPL_HINWEIS})
    aus["volumen"].update({"datenquelle": "NW-FVA, TreeGrOSS-Modelleinstellungen Nordwestdeutschland, S. Sprauer und J. Nagel, "
                                          "Fassung 19.12.2019 (nwfva-2019-treegross-modelleinstellungen); Höhengrenze und "
                                          "Vergleich: NW-FVA-Ertragstafeln 2024 (Kennzahlen et-*)", "lizenz": "CC BY 4.0"})
    aus["standort"]["bonitaet_herleitung"] = (
        "Stand 2: H100 (m) je Höhenmessbaum aus Höhe und Alter über den Oberhöhenfächer; Bonität W des Traktecks "
        "= Mittel über alle Höhenmessbäume der Oberschicht (BHD >= 0,8 · größter gemessener BHD der Art in der "
        "Inventur) und alle Inventuren; danach Regressionskalibrierung E[S|W] = mu + lambda·(W - mu) mit "
        "eckenspezifischem lambda aus den Varianzkomponenten (Felder bonitaet_*). Arten ohne Varianzkomponenten "
        "wie Stand 1 (stärkster Baum). Arten ohne eigene Tafel nutzen die Tafel im Feld arten.*.tafel "
        "(Spielannahme).")
    aus["standort"]["bonitaet_varianzkomponenten"] = vk
    aus["standort"]["bonitaet_regressionskalibrierung"] = rk_info
    aus["standort"]["bonitaet_messbaeume_je_traktecke"] = {
        a: quantile([m for (e, x), m in m_baeume.items() if x == a]) for a in HAUPTARTEN}
    aus["standort"]["bonitaet_grenzen"] = (
        "Das Baumalter wird in der BWI je Bestandesschicht vergeben (an den meisten Traktecken ein Alter je Art und "
        "Inventur, zwischen den Inventuren fortgeschrieben). Sein Fehler ist allen Messbäumen gemeinsam und in den "
        "Wiederholungen nicht sichtbar: lambda ist eine Obergrenze, die Korrektur eine Untergrenze.")
    aus["standort"]["diagnose_zuwachs"] = diagnose
    aus["standort"]["bwi_gegen_tafel_thueringen"] = {
        "beschreibung": "Grundflächenzuwachs der überlebenden Bäume der Art (m²/ha/a, durch den Grundflächenanteil "
                        "der Art geteilt) an Thüringer Traktecken mit Art >= 70 % der Grundfläche und G >= 12 m²/ha, "
                        "je Klasse der gemessenen Bonität W und des Alters (Median der Art am Trakteck); Modell "
                        "Stand 1 und Stand 2 für dieselben Bäume; Tafelwert brutto (mit ausscheidenden Bäumen) bei "
                        "W und bei E[S|W]. Mindestens 15 Traktecken je Zelle.",
        "arten": bwi_tafel}
    aus["hoehe"]["pruefung_hoehenzuwachs_wiederholungsmessung"] = {
        "beschreibung": "Thüringer Bäume mit gemessener Höhe in zwei Inventuren (2002/2012, 2012/2022): beobachteter "
                        "Höhenzuwachs gegen die Fortschreibung im Kern (Kurvendifferenz, nie negativ), m/a",
        "arten": hoehenzuwachs}
    e = dict(expl)
    e["einwuchs"] = {k: v for k, v in expl["einwuchs"].items() if k != "zeilen_modell"}
    e["lizenz"] = EXPL_LIZENZ
    e["hinweis_lizenz"] = EXPL_HINWEIS
    e["dank"] = ("This work is based on data obtained within the DFG Priority Program 1374 ‘Biodiversity "
                 "Exploratories’. We thank the staff of the three Exploratories, the BE central office and the "
                 "BExIS team for their work in maintaining the plot and project infrastructure, and Markus "
                 "Fischer, the late Elisabeth Kalko, Eduard Linsenmair, Dominik Hessenmöller, Jens Nieschulze, "
                 "Daniel Prati, Ingo Schöning, François Buscot, Ernst-Detlef Schulze and Wolfgang W. Weisser for "
                 "their role in setting up the Biodiversity Exploratories project.")
    aus["exploratorien"] = e


if __name__ == "__main__":
    sys.exit(main())
