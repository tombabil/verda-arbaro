#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Tom Bombadil
"""Auswertung der Waldinventuren der Biodiversitäts-Exploratorien für den Simulationskern.

Wird von kalibriere_kern.py aufgerufen, wenn ein zweiter Datenordner angegeben ist
(Argument --exploratorien). Der Ordner enthält die Datenpakete des Biodiversity Exploratories
Information System (BExIS) als ZIP-Dateien oder entpackt; gesucht wird nach den Dateinamen
BExIS_<Kennung>_*_data.csv und BExIS_<Kennung>_*_metadata.txt. Verwendet werden:

  31718  1. Inventur (revidiert), Einzelbäume, 2008-2014
  21426  2. Inventur, Einzelbäume, 2014-2018
  31487  3. Inventur, Einzelbäume, 2020-2023
  23368  2. Inventur, stehende tote Bäume (zwischen 1. und 2. Inventur abgestorben)
  22846  Flächenwerte Zuwachs, Nutzung, Totholz, Mortalität, Einwuchs 1. -> 2. Inventur
  32375  Flächenwerte 2. -> 3. Inventur

Lizenz der Daten: CC BY 4.0 (laut Metadaten). Die Datenvereinbarung des Portals gilt nach ihrem
Wortlaut auch für abgeleitete Daten; Ergebnisse dieses Moduls tragen deshalb Zitat und Hinweis.

Teilauswertungen (Einzelheiten im Kopf jeder Funktion):
  1. Verknüpfung 1. -> 2. Inventur über die Baumkennung, Prüfung gegen die Flächenwerte (22846);
     Verknüpfung 2. -> 3. Inventur nur als Befund (mehrere Flächen mit neuen Kennungen).
  2. Konkurrenzbedingtes Sterben: zusätzliches Sterberisiko über dem BWI-Grundmodell
     (additive Hazards), geschätzt an den Hainich-Flächen ohne Nutzung in der Periode.
  3. Einwuchs über 7 cm je ha und Jahr nach Grundfläche und Nutzung, je Artengruppe.
  4. Vergleich abstandsabhängige Konkurrenz (Hegyi-Index) gegen BAL.

Nur Standardbibliothek. Keine Zufallszahlen; Ergebnisse sind bei gleichen Daten gleich.
"""
import csv
import io
import math
import os
import re
import zipfile
from collections import defaultdict

DATENSAETZE = {
    "31718": "inventur1", "21426": "inventur2", "31487": "inventur3",
    "23368": "tote2", "22846": "flaeche12", "32375": "flaeche23",
}
REGIONEN = {"HAI": "Hainich-Dün (Thüringen)", "ALB": "Schwäbische Alb", "SCH": "Schorfheide-Chorin"}
KALIBRIER_REGION = "HAI"

# Artengruppen wie in der BWI (bwi_zuwachs.gruppe). Zuordnung der lateinischen Namen der
# Exploratorien-Daten; Vogelkirsche und Vogelbeere als ALN (Spielannahme, siehe README).
ARTGRUPPE = {
    "Fagus": "buche", "Picea": "fichte", "Pinus": "kiefer", "Quercus": "eiche", "Larix": "laerche",
    "Pseudotsuga": "douglasie", "Abies": "tanne",
    "Fraxinus": "alh", "Acer": "alh", "Tilia": "alh", "Carpinus": "alh", "Ulmus": "alh", "Aesculus": "alh",
    "Carya": "alh", "Malus": "alh", "Pyrus": "alh", "Robinia": "alh",
    "Alnus": "aln", "Betula": "aln", "Populus": "aln", "Salix": "aln", "Prunus": "aln",
}
SORBUS = {"Sorbus_aucuparia": "aln", "Sorbus_aria": "alh", "Sorbus_torminalis": "alh"}

# Flächen, die laut Metadaten von 22846 keine oder nur teilweise Werte haben
AUSSCHLUSS_12 = {"HEW02": "Windwurf Winter 2015", "HEW17": "1. und 2. Inventur passen nicht zusammen"}
AUSSCHNITT_12 = {"HEW16": (-31.0, 49.0, -50.0, 10.0), "HEW18": (-20.0, 45.0, -50.0, 50.0)}  # x_min, x_max, y_min, y_max
FLAECHE_M2 = {"SEW36": 10080.0, "SEW49": 7320.0}  # sonst 10000 m² (Metadaten 31718)
HEGYI_RADIUS = 10.0


def artgruppe(name):
    if name in SORBUS:
        return SORBUS[name]
    return ARTGRUPPE.get(name.split("_")[0], "aln")


def zahl(text):
    try:
        v = float(text)
        return v if math.isfinite(v) else None
    except (TypeError, ValueError):
        return None


# ---------------------------------------------------------------------------------------------
# Laden
# ---------------------------------------------------------------------------------------------

def _metadaten(text):
    teile = re.split(r"\n(?=Metadata/)", text)
    m = {}
    for t in teile:
        schluessel, _, wert = t.partition(":\t")
        name = schluessel.split("/")[-1]
        if name in ("idType", "versionType", "titleType", "licenseType", "dataCreatorType",
                    "projectLeaderType", "dataLastModificationDateType"):
            wert = wert.strip()
            if name == "dataCreatorType":
                m.setdefault("datenurheber", []).append(wert)
            else:
                m[name[:-4]] = wert
    return m


def lade(ordner):
    """Liest die sechs Datensätze aus ZIP-Dateien oder entpackten Dateien im Ordner (rekursiv,
    sortiert). Rückgabe: {name: Zeilenliste}, {kennung: Metadaten}."""
    tabellen, meta = {}, {}
    muster_d = re.compile(r"BExIS_(\d+)_[^/]*_data\.csv$")
    muster_m = re.compile(r"BExIS_(\d+)_[^/]*_metadata\.txt$")

    def nimm(name, oeffne):
        md, mm = muster_d.search(name), muster_m.search(name)
        if md and md.group(1) in DATENSAETZE and DATENSAETZE[md.group(1)] not in tabellen:
            with oeffne() as f:
                tabellen[DATENSAETZE[md.group(1)]] = list(csv.DictReader(io.TextIOWrapper(f, encoding="utf-8")))
        elif mm and mm.group(1) in DATENSAETZE and mm.group(1) not in meta:
            with oeffne() as f:
                meta[mm.group(1)] = _metadaten(f.read().decode("utf-8", errors="replace"))

    for wurzel, ordner_liste, dateien in sorted(os.walk(ordner)):
        ordner_liste.sort()
        for d in sorted(dateien):
            pfad = os.path.join(wurzel, d)
            if d.lower().endswith(".zip"):
                with zipfile.ZipFile(pfad) as z:
                    for name in sorted(z.namelist()):
                        nimm(name, lambda n=name: z.open(n))
            else:
                nimm(d, lambda p=pfad: open(p, "rb"))
    fehlt = sorted(set(DATENSAETZE.values()) - set(tabellen))
    if fehlt:
        raise FileNotFoundError("Exploratorien-Datensätze fehlen: " + ", ".join(fehlt))
    return tabellen, meta


def zitate(meta):
    """Zitat je Datensatz aus den Metadaten (Kennung, Version, Titel, Lizenz)."""
    z = {}
    for kennung in sorted(DATENSAETZE):
        m = meta.get(kennung, {})
        urheber = ", ".join(m.get("datenurheber", [])) or "Biodiversity Exploratories"
        z[kennung] = {
            "kennung": kennung, "version": m.get("version"), "titel": m.get("title"), "lizenz": m.get("license"),
            "zitat": f"{urheber}: {m.get('title')}. Version {m.get('version')}. Biodiversity Exploratories "
                     f"Information System (BExIS), Datensatz {kennung}. https://www.bexis.uni-jena.de/",
        }
    return z


# ---------------------------------------------------------------------------------------------
# Flächen und Bäume
# ---------------------------------------------------------------------------------------------

def _baeume(zeilen):
    out = {}
    for r in zeilen:
        d = zahl(r["d"])
        if d is None or d < 7.0:
            continue
        out[r["tree"]] = {"id": r["tree"], "ep": r["EP"], "region": r["Exploratory"], "name": r["species"],
                          "art": artgruppe(r["species"]), "d": d, "h": zahl(r.get("h")),
                          "x": zahl(r["x"]), "y": zahl(r["y"]), "jahr": zahl(r["year"])}
    return out


def _im_ausschnitt(ep, b):
    a = AUSSCHNITT_12.get(ep)
    if a is None:
        return True
    return b["x"] is not None and a[0] <= b["x"] <= a[1] and a[2] <= b["y"] <= a[3]


def _flaeche_ha(ep):
    a = AUSSCHNITT_12.get(ep)
    if a is not None:
        return (a[1] - a[0]) * (a[3] - a[2]) / 10000.0
    return FLAECHE_M2.get(ep, 10000.0) / 10000.0


def g_m2(d):
    return math.pi / 4 * (d / 100.0) ** 2


def bestandeswerte(baeume, flaeche_ha):
    """G (m²/ha), N (/ha), Dq (cm), BAL je Baum (m²/ha, nur echt stärkere Bäume wie im Kern),
    Grundflächenanteile der Arten."""
    s = sorted(baeume, key=lambda b: (-b["d"], b["id"]))
    bal, summe, i = {}, 0.0, 0
    while i < len(s):
        j, gruppe = i, 0.0
        while j < len(s) and s[j]["d"] == s[i]["d"]:
            gruppe += g_m2(s[j]["d"])
            j += 1
        for k in range(i, j):
            bal[s[k]["id"]] = summe / flaeche_ha
        summe += gruppe
        i = j
    n = len(s) / flaeche_ha
    G = summe / flaeche_ha
    anteile = defaultdict(float)
    for b in s:
        anteile[b["art"]] += g_m2(b["d"]) / summe if summe else 0.0
    dq = math.sqrt(sum(b["d"] ** 2 for b in s) / len(s)) if s else 0.0
    return {"G": G, "N": n, "Dq": dq, "bal": bal, "anteile": dict(sorted(anteile.items()))}


def hegyi(baeume, radius=HEGYI_RADIUS, rand=None):
    """Hegyi-Index CI_i = Summe (d_j/d_i)/Abstand_ij über Nachbarn im Radius (m). Bäume näher als
    `radius` am Flächenrand erhalten None (Randausschluss); rand = (x_min, x_max, y_min, y_max)."""
    rand = rand or (-50.0, 50.0, -50.0, 50.0)
    gitter = defaultdict(list)
    for b in baeume:
        if b["x"] is None:
            continue
        gitter[(int(math.floor(b["x"] / radius)), int(math.floor(b["y"] / radius)))].append(b)
    ci = {}
    for b in baeume:
        if b["x"] is None or not (rand[0] + radius <= b["x"] <= rand[1] - radius
                                  and rand[2] + radius <= b["y"] <= rand[3] - radius):
            ci[b["id"]] = None
            continue
        gx, gy = int(math.floor(b["x"] / radius)), int(math.floor(b["y"] / radius))
        s = 0.0
        for dx in (-1, 0, 1):
            for dy in (-1, 0, 1):
                for c in gitter.get((gx + dx, gy + dy), ()):
                    if c["id"] == b["id"]:
                        continue
                    ab = math.hypot(c["x"] - b["x"], c["y"] - b["y"])
                    if 0 < ab <= radius:
                        s += c["d"] / b["d"] / ab
                    elif ab == 0:
                        s += c["d"] / b["d"] / 0.1
        ci[b["id"]] = s
    return ci


def flaechen_12(tab):
    """Flächenwerte 1. -> 2. Inventur aus 22846, je Fläche (EP)."""
    out = {}
    for r in tab["flaeche12"]:
        out[r["EP"]] = {k: zahl(v) for k, v in r.items() if k not in ("Exploratory", "EP_Plotid", "EP")}
        out[r["EP"]]["region"] = r["Exploratory"]
    return out


def flaechen_23(tab):
    out = {}
    for r in tab["flaeche23"]:
        ep = r["EP"]
        out[ep] = {k: zahl(v) for k, v in r.items() if k not in ("Exploratory", "EP_Plotid", "EP")}
        out[ep]["region"] = r["Exploratory"]
    return out


def verknuepfe_12(tab):
    """Bäume der 1. Inventur (BHD >= 7 cm) mit ihrem Schicksal bis zur 2. Inventur.

    Schicksal: 'ueberlebt' (Kennung in der 2. Inventur), 'tot_stehend' (Kennung in 23368),
    'verschwunden' (weder noch: genutzt, umgefallen tot oder nicht verknüpfbar). Flächen aus
    AUSSCHLUSS_12 fehlen; bei HEW16 und HEW18 nur der laut Metadaten passende Ausschnitt.
    Periodenlänge: Vegetationsperioden laut 22846 (dy), sonst Differenz der Aufnahmejahre.
    Bestandeswerte und BAL aus der Vollaufnahme der 1. Inventur, Hegyi-Index mit Randausschluss."""
    b1, b2 = _baeume(tab["inventur1"]), _baeume(tab["inventur2"])
    tote = {r["tree"]: r for r in tab["tote2"]}
    fl = flaechen_12(tab)
    je_ep = defaultdict(list)
    for k in sorted(b1):
        b = b1[k]
        if b["ep"] in AUSSCHLUSS_12 or not _im_ausschnitt(b["ep"], b):
            continue
        je_ep[b["ep"]].append(b)
    neu = defaultdict(list)
    for k in sorted(b2):
        b = b2[k]
        if k not in b1 and b["ep"] not in AUSSCHLUSS_12 and _im_ausschnitt(b["ep"], b):
            neu[b["ep"]].append(b)
    baeume, flaechen = [], {}
    for ep in sorted(je_ep):
        liste = je_ep[ep]
        fha = _flaeche_ha(ep)
        bw = bestandeswerte(liste, fha)
        rand = AUSSCHNITT_12.get(ep)
        ci = hegyi(liste, rand=rand)
        f = fl.get(ep, {})
        # nur Flächen mit Werten in 22846 (dort fehlen Flächen ohne verknüpfbare Baumlagen)
        t = f.get("dy")
        if not t or t <= 0:
            continue
        # Eingriff in der Periode: Entnahme (HiN > 0) oder Totholzeintrag ohne natürlichen Tod
        # (DWiN - DWDiN > 0,5 Stämme/ha/a, z. B. gefällt und liegen gelassen)
        genutzt = (f.get("HiN") or 0.0) > 0 or ((f.get("DWiN") or 0.0) - (f.get("DWDiN") or 0.0)) > 0.5
        dmax = max(b["d"] for b in liste)
        info = {"ep": ep, "region": liste[0]["region"], "t": t, "flaeche_ha": fha, "G": bw["G"], "N": bw["N"],
                "Dq": bw["Dq"], "anteile": bw["anteile"], "genutzt": genutzt, "hin": f.get("HiN"),
                "min": f.get("Min"), "inin": f.get("INiN"), "n1": len(liste),
                "n_klein": sum(1 for b in liste if b["d"] < 15.0) / fha, "dmax": dmax,
                "neu": [dict(b) for b in neu.get(ep, [])]}
        zaehler = defaultdict(int)
        for b in liste:
            if b["id"] in b2:
                fall, d1 = "ueberlebt", b2[b["id"]]["d"]
            elif b["id"] in tote:
                fall, d1 = "tot_stehend", None
            else:
                fall, d1 = "verschwunden", None
            zaehler[fall] += 1
            baeume.append({"ep": ep, "region": b["region"], "id": b["id"], "art": b["art"], "name": b["name"],
                           "d": b["d"], "d_ende": d1, "fall": fall, "t": t, "G": bw["G"], "Dq": bw["Dq"],
                           "bal": bw["bal"][b["id"]], "hegyi": ci[b["id"]], "genutzt": genutzt,
                           "rel_d": b["d"] / bw["Dq"], "rel_dmax": b["d"] / dmax})
        info["schicksal"] = dict(sorted(zaehler.items()))
        info["anteil_verknuepft"] = (zaehler["ueberlebt"] + zaehler["tot_stehend"]) / len(liste)
        if info["anteil_verknuepft"] < 0.5:  # Kennungen passen nicht (z. B. Alb-Flächen ohne Baumlagen)
            baeume = [b for b in baeume if b["ep"] != ep]
            continue
        flaechen[ep] = info
    return baeume, flaechen


def pruefe_verknuepfung(tab, baeume, flaechen):
    """Befunde zur Verknüpfbarkeit: Anteil verknüpfter Bäume, Zuwachs <= 0 (1. -> 2.), Vergleich
    der Einzelbaum-Sterberate mit dem Flächenwert Min (22846), Verknüpfung 2. -> 3. je Fläche."""
    b1, b2, b3 = _baeume(tab["inventur1"]), _baeume(tab["inventur2"]), _baeume(tab["inventur3"])
    erg = {}
    for reg in sorted(REGIONEN):
        v12 = [k for k in b1 if b1[k]["region"] == reg and k in b2]
        dd = [b2[k]["d"] - b1[k]["d"] for k in v12]
        n2 = [k for k in b2 if b2[k]["region"] == reg]
        v23 = [k for k in n2 if k in b3]
        dd23 = [b3[k]["d"] - b2[k]["d"] for k in v23]
        erg[reg] = {"baeume_inventur1": sum(1 for b in b1.values() if b["region"] == reg),
                    "baeume_inventur2": len(n2),
                    "baeume_inventur3": sum(1 for b in b3.values() if b["region"] == reg),
                    "verknuepft_1_2": len(v12), "zuwachs_1_2_negativ": sum(1 for x in dd if x < 0),
                    "zuwachs_1_2_null": sum(1 for x in dd if x == 0),
                    "verknuepft_2_3": len(v23), "zuwachs_2_3_negativ": sum(1 for x in dd23 if x < 0)}
    # 2. -> 3. je Hainich-Fläche
    anteil = {}
    for ep in sorted(set(b["ep"] for b in b2.values() if b["region"] == "HAI")):
        k2 = [k for k in b2 if b2[k]["ep"] == ep]
        k3n = [k for k in b3 if b3[k]["ep"] == ep and k not in b2]
        anteil[ep] = {"inventur2": len(k2), "davon_in_inventur3": sum(1 for k in k2 if k in b3),
                      "inventur3_ohne_kennung_aus_2": len(k3n)}
    nicht = [ep for ep, v in anteil.items() if v["inventur2"] and v["davon_in_inventur3"] == 0]
    # Einzelbaumrate gegen Flächenwert Min (natürlicher Tod, Stämme/ha/a) auf Flächen ohne Nutzung
    vergleich = []
    for ep, f in sorted(flaechen.items()):
        if f["genutzt"] or f["min"] is None or f["region"] != "HAI":
            continue
        tot = f["schicksal"].get("tot_stehend", 0) + f["schicksal"].get("verschwunden", 0)
        vergleich.append({"ep": ep, "einzelbaum_tot_ha_a": tot / f["flaeche_ha"] / f["t"], "flaechenwert_min": f["min"]})
    sa = sum(v["einzelbaum_tot_ha_a"] for v in vergleich)
    sb = sum(v["flaechenwert_min"] for v in vergleich)
    return {"je_region": erg, "hainich_2_3_ohne_verknuepfung": nicht,
            "hainich_2_3_je_flaeche": anteil,
            "hainich_ohne_nutzung_tote_einzelbaum_gegen_flaechenwert": {
                "flaechen": len(vergleich), "summe_einzelbaum_ha_a": sa, "summe_flaechenwert_ha_a": sb,
                "verhaeltnis": sa / sb if sb else None}}


# ---------------------------------------------------------------------------------------------
# Lineare Algebra (klein)
# ---------------------------------------------------------------------------------------------

def _loese(a, b):
    n = len(a)
    m = [list(r) + [v] for r, v in zip(a, b)]
    for i in range(n):
        p = max(range(i, n), key=lambda r: abs(m[r][i]))
        if abs(m[p][i]) < 1e-14:
            raise ValueError("singulär")
        m[i], m[p] = m[p], m[i]
        for r in range(n):
            if r != i:
                fk = m[r][i] / m[i][i]
                if fk:
                    m[r] = [x - fk * y for x, y in zip(m[r], m[i])]
    return [m[i][n] / m[i][i] for i in range(n)]


def _inv(a):
    n = len(a)
    return [list(c) for c in zip(*[_loese(a, [1.0 if i == j else 0.0 for i in range(n)]) for j in range(n)])]


# ---------------------------------------------------------------------------------------------
# 2. Konkurrenzbedingtes Sterben: additive Hazards über dem BWI-Grundmodell
# ---------------------------------------------------------------------------------------------

def bwi_hazard(b, mort):
    """Jährliche Grundsterblichkeit (Hazard) des BWI-Modells für einen Baum (gleiche Formel wie im Kern)."""
    k = mort["b"]
    eta = (k[f"art_{b['art']}"] + k["ln_bhd"] * math.log(b["d"]) + k["bhd_10"] * b["d"] / 10
           + k["bal_10"] * b["bal"] / 10 + k["g_10"] * b["G"] / 10)
    return math.exp(eta) * mort["faktor_grundsterblichkeit"]


KONKURRENZ_FORMEN = {
    "BAL": ["konstante", "bal_10"],
    "rel_BAL": ["konstante", "bal_rel"],
    "rel_d": ["konstante", "ln_rel_d"],
    "BAL_lnd": ["konstante", "bal_10", "ln_bhd"],
    "rel_d_G": ["konstante", "ln_rel_d", "g_10"],
    "BAL_G": ["konstante", "bal_10", "g_10"],
    "rel_BAL_G": ["konstante", "bal_rel", "g_10"],
    "rel_d_G_lnd": ["konstante", "ln_rel_d", "g_10", "ln_bhd"],
    "Hegyi": ["konstante", "ln_hegyi"],
    "Hegyi_lnd": ["konstante", "ln_hegyi", "ln_bhd"],
}


def konkurrenz_merkmal(b, name):
    if name == "konstante":
        return 1.0
    if name == "bal_10":
        return b["bal"] / 10.0
    if name == "bal_rel":
        return b["bal"] / b["G"] if b["G"] > 0 else 0.0
    if name == "ln_rel_d":
        return math.log(b["d"] / b["Dq"])
    if name == "ln_bhd":
        return math.log(b["d"])
    if name == "g_10":
        return b["G"] / 10.0
    if name == "ln_hegyi":
        return math.log(1.0 + b["hegyi"])
    if name.startswith("art_"):
        return 1.0 if b["art_gruppe"] == name[4:] else 0.0
    raise KeyError(name)


def fit_additiv(daten, namen, iterationen=80):
    """ML-Schätzung von P(Tod in t) = 1 - exp(-t·(lambda_BWI + exp(z·gamma))) mit Fisher-Scoring
    und Schrittweitenhalbierung. daten: Liste von (z, t, y, lambda_BWI, cluster). Zensierte Bäume
    (genutzt) gehen mit y = 0 und halber Periode ein. Rückgabe: gamma, se (modellbasiert und
    robust nach Flächen), log-Likelihood."""
    k = len(namen)

    def ll(g):
        s = 0.0
        for z, t, y, lb, _ in daten:
            lam = lb + math.exp(min(30.0, sum(gi * zi for gi, zi in zip(g, z))))
            if y:
                s += math.log(max(1e-300, 1 - math.exp(-t * lam)))
            else:
                s -= t * lam
        return s
    tote = sum(d[2] for d in daten)
    if FIT_START["g"] is not None:
        g = list(FIT_START["g"])
    else:
        g = [0.0] * k
        g[0] = math.log(1e-3)  # Start: Zusatz 0,1 %/a
    alt = ll(g)
    daempfung = 1e-6
    for _ in range(iterationen):
        U = [0.0] * k
        I = [[0.0] * k for _ in range(k)]
        for z, t, y, lb, _ in daten:
            mu = math.exp(min(30.0, sum(gi * zi for gi, zi in zip(g, z))))
            lam = lb + mu
            P = max(1e-300, 1 - math.exp(-t * lam))
            f = mu * t * ((y / P) - 1.0)
            w = (mu * t) ** 2 * (1 - P) / P
            for i in range(k):
                U[i] += f * z[i]
                for j in range(k):
                    I[i][j] += w * z[i] * z[j]
        spur = sum(I[i][i] for i in range(k)) / k or 1.0
        try:
            schritt = _loese([[I[i][j] + (daempfung * spur if i == j else 0.0) for j in range(k)] for i in range(k)], U)
        except ValueError:
            break
        fak = 1.0
        while fak > 1e-6:
            neu = [gi + fak * si for gi, si in zip(g, schritt)]
            v = ll(neu)
            if v >= alt - 1e-12:
                break
            fak /= 2
        diff = max(abs(a - b) for a, b in zip(neu, g))
        gewinn = v - alt
        g, alt = neu, v
        if diff < 1e-7 or 0 <= gewinn < 1e-9:
            break
    # Kovarianz: modellbasiert und robust nach Flächen
    I = [[0.0] * k for _ in range(k)]
    scores = defaultdict(lambda: [0.0] * k)
    for z, t, y, lb, cl in daten:
        mu = math.exp(min(30.0, sum(gi * zi for gi, zi in zip(g, z))))
        lam = lb + mu
        P = max(1e-300, 1 - math.exp(-t * lam))
        f = mu * t * ((y / P) - 1.0)
        w = (mu * t) ** 2 * (1 - P) / P
        for i in range(k):
            scores[cl][i] += f * z[i]
            for j in range(k):
                I[i][j] += w * z[i] * z[j]
    try:
        inv = _inv(I)
    except ValueError:  # Randlösung (Zusatz verschwindet): keine Standardfehler
        return {"gamma": dict(zip(namen, g)), "se": None, "se_flaechen_cluster": None, "loglik": alt,
                "n_baeume": len(daten), "n_tote": int(tote), "n_flaechen": len(set(d[4] for d in daten)),
                "randloesung": True}
    fleisch = [[0.0] * k for _ in range(k)]
    for cl in sorted(scores):
        s = scores[cl]
        for i in range(k):
            for j in range(k):
                fleisch[i][j] += s[i] * s[j]
    G = len(scores)
    v = [[sum(inv[i][a] * fleisch[a][b] * inv[b][j] for a in range(k) for b in range(k)) * G / max(1, G - 1)
          for j in range(k)] for i in range(k)]
    return {"gamma": dict(zip(namen, g)), "se": dict(zip(namen, [math.sqrt(max(0.0, inv[i][i])) for i in range(k)])),
            "se_flaechen_cluster": dict(zip(namen, [math.sqrt(max(0.0, v[i][i])) for i in range(k)])),
            "loglik": alt, "n_baeume": len(daten), "n_tote": int(tote), "n_flaechen": G}


def _ll_einzeln(z, t, y, lb, g):
    lam = lb + math.exp(min(30.0, sum(gi * zi for gi, zi in zip(g, z))))
    return math.log(max(1e-300, 1 - math.exp(-t * lam))) if y else -t * lam


def sterbedaten(baeume, flaechen, region, mort, nur_ungenutzt=True, mit_hegyi=False):
    """Beobachtungen für das Sterbemodell.

    Flächen ohne Nutzung in der Periode (22846: HiN = 0): tot = stehend tot oder verschwunden
    (dort gibt es keine Entnahme; verschwundene Bäume sind umgefallen; geprüft gegen Min).
    Flächen mit Nutzung: tot = stehend tot; verschwunden = genutzt oder umgefallen, als zensiert mit
    halber Periode (unterschätzt dort das Sterben um die umgefallenen Bäume)."""
    obs = []
    for b in baeume:
        if b["region"] != region or (nur_ungenutzt and b["genutzt"]):
            continue
        if mit_hegyi and b["hegyi"] is None:
            continue
        if b["art"] not in mort["b"] and f"art_{b['art']}" not in mort["b"]:
            continue
        if b["genutzt"]:
            y = 1 if b["fall"] == "tot_stehend" else 0
            t = b["t"] / 2 if b["fall"] == "verschwunden" else b["t"]
        else:
            y = 0 if b["fall"] == "ueberlebt" else 1
            t = b["t"]
        obs.append(dict(b, y=y, t_exp=t, lb=bwi_hazard(b, mort),
                        art_gruppe="buche" if b["art"] == "buche" else ("laub" if b["art"] in ("alh", "aln", "eiche") else "nadel")))
    return obs


def _zeilen(obs, namen):
    return [([konkurrenz_merkmal(o, n) for n in namen], o["t_exp"], o["y"], o["lb"], o["ep"]) for o in obs]


def kreuzvalidierung_flaechen(obs, namen, gruppen=10):
    """Log-Likelihood außerhalb der Stichprobe: Flächen in Gruppen weglassen (sortiert, reihum)."""
    eps = sorted(set(o["ep"] for o in obs))
    gruppe = {ep: i % gruppen for i, ep in enumerate(eps)}
    s = 0.0
    for gi in range(gruppen):
        lern = [o for o in obs if gruppe[o["ep"]] != gi]
        test = [o for o in obs if gruppe[o["ep"]] == gi]
        if not test or not lern:
            continue
        fit = fit_additiv(_zeilen(lern, namen), namen)
        g = [fit["gamma"][n] for n in namen]
        s += sum(_ll_einzeln(z, t, y, lb, g) for z, t, y, lb, _ in _zeilen(test, namen))
    return s


def ll_nur_bwi(obs):
    s = 0.0
    for o in obs:
        lam = o["lb"]
        s += math.log(max(1e-300, 1 - math.exp(-o["t_exp"] * lam))) if o["y"] else -o["t_exp"] * lam
    return s


def vorhersage_tote(obs, gamma, namen):
    """Erwartete Tote (Summe der Wahrscheinlichkeiten) nach BHD-Klasse und relativer Stellung."""
    g = [gamma[n] for n in namen] if gamma else None

    def p(o):
        lam = o["lb"] + (math.exp(sum(gi * konkurrenz_merkmal(o, n) for gi, n in zip(g, namen))) if g else 0.0)
        return 1 - math.exp(-o["t_exp"] * lam)
    tab = []
    for lo, hi in ((7, 10), (10, 15), (15, 25), (25, 40), (40, 60), (60, 200)):
        sel = [o for o in obs if lo <= o["d"] < hi]
        if sel:
            tab.append({"bhd_cm": [lo, hi], "n": len(sel), "tote_beob": sum(o["y"] for o in sel),
                        "tote_vorh": sum(p(o) for o in sel),
                        "rate_beob_prozent_a": 100 * sum(o["y"] for o in sel) / sum(o["t_exp"] for o in sel)})
    tab_rel = []
    for lo, hi in ((0, 0.5), (0.5, 0.75), (0.75, 1.0), (1.0, 1.5), (1.5, 10)):
        sel = [o for o in obs if lo <= o["rel_d"] < hi]
        if sel:
            tab_rel.append({"bhd_relativ_dq": [lo, hi], "n": len(sel), "tote_beob": sum(o["y"] for o in sel),
                            "tote_vorh": sum(p(o) for o in sel),
                            "rate_beob_prozent_a": 100 * sum(o["y"] for o in sel) / sum(o["t_exp"] for o in sel)})
    tab_g = []
    for lo, hi in ((0, 25), (25, 30), (30, 35), (35, 40), (40, 100)):
        sel = [o for o in obs if lo <= o["G"] < hi]
        if sel:
            klein = [o for o in sel if o["rel_d"] < 0.5]
            tab_g.append({"g_m2_ha": [lo, hi], "flaechen": len(set(o["ep"] for o in sel)), "n": len(sel),
                          "tote_beob": sum(o["y"] for o in sel), "tote_vorh": sum(p(o) for o in sel),
                          "unterdrueckt_rel_bhd_unter_0_5": {"n": len(klein), "tote_beob": sum(o["y"] for o in klein),
                                                             "tote_vorh": sum(p(o) for o in klein)}})
    return {"nach_bhd": tab, "nach_relativem_bhd": tab_rel, "nach_grundflaeche": tab_g,
            "gesamt": {"n": len(obs), "tote_beob": sum(o["y"] for o in obs), "tote_vorh": sum(p(o) for o in obs)}}


def eigenstaendiges_modell(obs):
    """Zum Vergleich: eigenes cloglog-Modell in der Form des BWI-Modells (Gruppenachsenabschnitte,
    ln BHD, BHD/10, BAL/10, G/10) nur an den Hainich-Flächen ohne Nutzung."""
    gruppen = ["buche", "laub", "nadel"]
    namen = [f"art_{g}" for g in gruppen] + ["ln_bhd", "bhd_10", "bal_10", "g_10"]
    zeilen = []
    for o in obs:
        z = [1.0 if o["art_gruppe"] == g else 0.0 for g in gruppen]
        z += [math.log(o["d"]), o["d"] / 10, o["bal"] / 10, o["G"] / 10]
        zeilen.append((z, o["t_exp"], o["y"], 0.0, o["ep"]))
    k = len(namen)
    g = [math.log(max(1e-6, sum(o["y"] for o in obs) / sum(o["t_exp"] for o in obs)))] * 3 + [0.0] * (k - 3)
    # Fisher-Scoring für reines cloglog (lambda_BWI = 0) mit derselben Routine
    fit = fit_additiv_start(zeilen, namen, g)
    return dict(fit, variablen=namen, form="lambda = exp(art_Gruppe + b·ln BHD + c·BHD/10 + d·BAL/10 + e·G/10)")


def fit_additiv_start(daten, namen, start):
    """Wie fit_additiv, aber mit vorgegebenem Startvektor (für Modelle ohne BWI-Anteil)."""
    alt = FIT_START.get("g")
    FIT_START["g"] = start
    try:
        return fit_additiv(daten, namen)
    finally:
        FIT_START["g"] = alt


FIT_START = {"g": None}


def niveaufaktor(obs):
    """ML-Schätzung eines Faktors exp(c) auf den BWI-Hazard (Newton in c, robuste SE nach Flächen)."""
    c = 0.0
    for _ in range(100):
        u = i = 0.0
        for o in obs:
            lam = math.exp(c) * o["lb"]
            P = max(1e-300, 1 - math.exp(-o["t_exp"] * lam))
            f = lam * o["t_exp"] * (o["y"] / P - 1.0)
            u += f
            i += (lam * o["t_exp"]) ** 2 * (1 - P) / P
        schritt = u / i
        c += schritt
        if abs(schritt) < 1e-10:
            break
    je = defaultdict(float)
    i = 0.0
    for o in obs:
        lam = math.exp(c) * o["lb"]
        P = max(1e-300, 1 - math.exp(-o["t_exp"] * lam))
        je[o["ep"]] += lam * o["t_exp"] * (o["y"] / P - 1.0)
        i += (lam * o["t_exp"]) ** 2 * (1 - P) / P
    G = len(je)
    se = math.sqrt(sum(v * v for v in je.values()) * G / max(1, G - 1)) / i
    return {"c": c, "faktor": math.exp(c), "se_c_flaechen_cluster": se, "flaechen": G}


def kalibriere_sterben(baeume, flaechen, mort):
    """Zusätzliches konkurrenzbedingtes Sterberisiko über dem BWI-Grundmodell.

    lambda = lambda_BWI(Art, BHD, BAL, G) · faktor_grundsterblichkeit + exp(gamma_0 + gamma_Gruppe + gamma·z).
    Das BWI-Modell bleibt unverändert (Grundsterblichkeit, vor allem der Oberschicht); geschätzt wird
    nur der Zusatz an den Hainich-Flächen ohne Nutzung in der Periode. So wird nichts doppelt
    gezählt: Wo das BWI-Modell das beobachtete Sterben schon erklärt, bleibt der Zusatz klein.
    Formwahl über die Log-Likelihood außerhalb der Stichprobe (Flächengruppen)."""
    obs = sterbedaten(baeume, flaechen, KALIBRIER_REGION, mort)
    gruppen = sorted(set(o["art_gruppe"] for o in obs))
    gr_dummies = [f"art_{g}" for g in gruppen if g != "buche" and sum(o["y"] for o in obs if o["art_gruppe"] == g) >= 10]
    erg = {"daten": {"region": REGIONEN[KALIBRIER_REGION], "flaechen": len(set(o["ep"] for o in obs)),
                     "baeume": len(obs), "tote": sum(o["y"] for o in obs),
                     "tote_stehend": sum(1 for o in obs if o["fall"] == "tot_stehend"),
                     "tote_verschwunden": sum(1 for o in obs if o["fall"] == "verschwunden"),
                     "baumjahre": sum(o["t_exp"] for o in obs),
                     "je_art": {a: {"baeume": sum(1 for o in obs if o["art"] == a),
                                    "tote": sum(o["y"] for o in obs if o["art"] == a)}
                                for a in sorted(set(o["art"] for o in obs))}},
           "loglik_nur_bwi": ll_nur_bwi(obs), "formen": {}}
    for name in ("BAL", "rel_d", "BAL_G", "rel_d_G", "rel_BAL_G"):
        namen = KONKURRENZ_FORMEN[name] + gr_dummies
        fit = fit_additiv(_zeilen(obs, namen), namen)
        cv = kreuzvalidierung_flaechen(obs, namen)
        erg["formen"][name] = dict(fit, variablen=namen, loglik_kreuzvalidierung=cv,
                                   aic=2 * len(namen) - 2 * fit["loglik"])
    wahl = max(erg["formen"], key=lambda n: erg["formen"][n]["loglik_kreuzvalidierung"])
    erg["wahl"] = wahl
    # Entscheidungsregel: Der Zusatz wird in den Kern übernommen, wenn die beste Form die
    # Log-Likelihood außerhalb der Stichprobe gegenüber dem BWI-Grundmodell allein (ohne geschätzte
    # Parameter) verbessert und keine Randlösung ist.
    erg["uebernommen"] = (erg["formen"][wahl]["loglik_kreuzvalidierung"] > erg["loglik_nur_bwi"]
                          and not erg["formen"][wahl].get("randloesung"))
    erg["regel"] = ("Zusatz übernehmen, wenn die beste Form die Log-Likelihood außerhalb der Stichprobe "
                    "(Flächengruppen) gegenüber dem BWI-Grundmodell verbessert")
    erg["eigenstaendig_hainich"] = eigenstaendiges_modell(obs)
    # Niveau: gemeinsamer Faktor auf das BWI-Grundmodell (lambda = exp(c) · lambda_BWI), nur als Befund
    erg["niveaufaktor_bwi"] = niveaufaktor(obs)
    namen = erg["formen"][wahl]["variablen"]
    gamma = erg["formen"][wahl]["gamma"]
    erg["vorhersage_kalibrierflaechen"] = {"mit_zusatz": vorhersage_tote(obs, gamma, namen),
                                           "nur_bwi": vorhersage_tote(obs, None, namen)}
    # Prüfung: Hainich-Flächen mit Nutzung (nur stehend tote Bäume als Tote; unabhängig von der Schätzung)
    gen = [o for o in sterbedaten(baeume, flaechen, KALIBRIER_REGION, mort, nur_ungenutzt=False) if o["genutzt"]]
    erg["pruefung_hainich_genutzt"] = {"mit_zusatz": vorhersage_tote(gen, gamma, namen)["gesamt"],
                                       "nur_bwi": vorhersage_tote(gen, None, namen)["gesamt"],
                                       "hinweis": "Tote = nur stehend tote Bäume; umgefallene tote Bäume sind auf "
                                                  "genutzten Flächen nicht von Entnahmen zu trennen (beobachtet ist "
                                                  "eine Untergrenze)."}
    # Zusatzregionen (nicht in der Kalibrierung, Region gekennzeichnet)
    erg["andere_regionen"] = {}
    for reg in ("ALB", "SCH"):
        o2 = sterbedaten(baeume, flaechen, reg, mort)
        if not o2:
            continue
        fit = fit_additiv(_zeilen(o2, namen), namen) if sum(o["y"] for o in o2) >= 20 else None
        erg["andere_regionen"][reg] = {"region": REGIONEN[reg], "baeume": len(o2), "tote": sum(o["y"] for o in o2),
                                       "vorhersage_mit_hainich_zusatz": vorhersage_tote(o2, gamma, namen)["gesamt"],
                                       "nur_bwi": vorhersage_tote(o2, None, namen)["gesamt"],
                                       "eigene_schaetzung": fit}
    return erg


def pruefe_sterben_2_3(tab, mort, sterben):
    """Prüfung an der Periode 2. -> 3. Inventur (enthält die Dürrejahre 2018-2020): Hainich-Flächen,
    die laut 32375 verknüpfbar sind und in der Periode nicht genutzt wurden (HiN = 0); Bäume der
    2. Inventur ohne Kennung in der 3. gelten dort als abgestorben. Nicht in der Kalibrierung."""
    b2, b3 = _baeume(tab["inventur2"]), _baeume(tab["inventur3"])
    fl = flaechen_23(tab)
    je_ep = defaultdict(list)
    for k in sorted(b2):
        b = b2[k]
        if b["region"] == KALIBRIER_REGION:
            je_ep[b["ep"]].append(b)
    obs = []
    flaechen_n = 0
    for ep in sorted(je_ep):
        f = fl.get(ep)
        if not f or f.get("Min") is None or (f.get("HiN") or 0) > 0:
            continue
        liste = je_ep[ep]
        if not any(b["id"] in b3 for b in liste):
            continue
        t = f.get("dy")
        if not t:
            continue
        flaechen_n += 1
        bw = bestandeswerte(liste, 1.0)
        for b in liste:
            o = dict(b, bal=bw["bal"][b["id"]], G=bw["G"], Dq=bw["Dq"], rel_d=b["d"] / bw["Dq"], t_exp=t,
                     y=0 if b["id"] in b3 else 1,
                     art_gruppe="buche" if b["art"] == "buche" else ("laub" if b["art"] in ("alh", "aln", "eiche") else "nadel"))
            if f"art_{o['art']}" not in mort["b"]:
                continue
            o["lb"] = bwi_hazard(o, mort)
            obs.append(o)
    namen = sterben["formen"][sterben["wahl"]]["variablen"]
    gamma = sterben["formen"][sterben["wahl"]]["gamma"]
    # Prüfung der Verknüpfung: Einzelbaum-Tote gegen den Flächenwert Min (32375)
    tote_ep = defaultdict(int)
    for o in obs:
        tote_ep[o["ep"]] += o["y"]
    sa = sum(tote_ep[ep] / fl[ep]["dy"] for ep in tote_ep)
    sb = sum(fl[ep]["Min"] for ep in tote_ep)
    # Befund (nicht im Kern): Zusatz über dem BWI-Modell, an dieser Periode geschätzt
    befund = {}
    for name in ("rel_d", "rel_d_G", "BAL_G"):
        nm = KONKURRENZ_FORMEN[name]
        fit = fit_additiv(_zeilen(obs, nm), nm)
        befund[name] = {"gamma": fit["gamma"], "se_flaechen_cluster": fit["se_flaechen_cluster"],
                        "loglik": fit["loglik"], "randloesung": fit.get("randloesung", False)}
    return {"flaechen": flaechen_n, "verknuepfung_tote_einzelbaum_ha_a": sa, "verknuepfung_tote_flaechenwert_ha_a": sb,
            "loglik_nur_bwi": ll_nur_bwi(obs), "zusatz_geschaetzt_an_2_3_nicht_im_kern": befund,
            "mit_zusatz": vorhersage_tote(obs, gamma, namen),
            "nur_bwi": vorhersage_tote(obs, None, namen)["gesamt"],
            "nur_bwi_ohne_faktor_grundsterblichkeit": sum(
                1 - math.exp(-o["t_exp"] * o["lb"] / mort["faktor_grundsterblichkeit"]) for o in obs),
            "hinweis": "Periode mit den Dürrejahren 2018-2020; Schadereignisse sind im Grundmodell nicht "
                       "enthalten, eine Unterschätzung ist deshalb zu erwarten."}


# ---------------------------------------------------------------------------------------------
# 3. Einwuchs
# ---------------------------------------------------------------------------------------------

def einwuchs_flaechen(flaechen, id_max_mm_a=8.0):
    """Einwuchs je Fläche (Stämme/ha/a) über 7 cm: Bäume der 2. Inventur ohne Kennung in der 1.,
    deren BHD höchstens 7 cm + Periode · id_max beträgt (größere neue Bäume sind übersehene oder
    neu nummerierte Bäume). Je Artengruppe und gesamt."""
    zeilen = []
    for ep, f in sorted(flaechen.items()):
        grenze = 7.0 + f["t"] * id_max_mm_a / 10.0
        echt = [b for b in f["neu"] if b["d"] <= grenze]
        je_art = defaultdict(float)
        for b in echt:
            je_art[b["art"]] += 1.0 / f["flaeche_ha"] / f["t"]
        zeilen.append({"ep": ep, "region": f["region"], "t": f["t"], "G": f["G"], "N": f["N"], "Dq": f["Dq"],
                       "genutzt": f["genutzt"], "anteile": f["anteile"], "n_klein": f["n_klein"],
                       "rate": len(echt) / f["flaeche_ha"] / f["t"], "rate_je_art": dict(sorted(je_art.items())),
                       "neu_gross_ausgeschlossen": len(f["neu"]) - len(echt), "flaechenwert_inin": f["inin"]})
    return zeilen


def _poisson(X, y, w, iterationen=100):
    """Quasi-Poisson (log) mit Gewichten; Rückgabe b, se (Quasi), Devianz, Null-Devianz."""
    k = len(X[0])
    m0 = sum(yi * wi for yi, wi in zip(y, w)) / sum(w)
    b = [math.log(max(m0, 1e-9))] + [0.0] * (k - 1)
    for _ in range(iterationen):
        A = [[0.0] * k for _ in range(k)]
        c = [0.0] * k
        for x, yi, wi in zip(X, y, w):
            mu = math.exp(min(30.0, sum(bj * xj for bj, xj in zip(b, x))))
            z = sum(bj * xj for bj, xj in zip(b, x)) + (yi - mu) / mu
            for i in range(k):
                c[i] += wi * mu * x[i] * z
                for j in range(k):
                    A[i][j] += wi * mu * x[i] * x[j]
        neu = _loese(A, c)
        if max(abs(a - bb) for a, bb in zip(neu, b)) < 1e-10:
            b = neu
            break
        b = neu
    mus = [math.exp(sum(bj * xj for bj, xj in zip(b, x))) for x in X]
    A = [[sum(wi * mu * x[i] * x[j] for x, mu, wi in zip(X, mus, w)) for j in range(k)] for i in range(k)]
    inv = _inv(A)
    phi = sum(wi * (yi - mu) ** 2 / mu for yi, mu, wi in zip(y, mus, w)) / max(1, len(y) - k) / (sum(w) / len(w))
    dev = sum(2 * wi * ((yi * math.log(yi / mu) if yi > 0 else 0.0) - (yi - mu)) for yi, mu, wi in zip(y, mus, w))
    dev0 = sum(2 * wi * ((yi * math.log(yi / m0) if yi > 0 else 0.0) - (yi - m0)) for yi, wi in zip(y, w))
    return {"b": b, "se": [math.sqrt(max(0.0, phi * inv[i][i])) for i in range(k)], "deviance": dev,
            "deviance_null": dev0, "dispersion": phi}


def kalibriere_einwuchs(flaechen):
    """Einwuchs in Abhängigkeit von Grundfläche und Nutzung (Hainich), je Artengruppe Buche und
    alle Arten; Flächen mit G < 15 m²/ha (junge Bestände, deren Bäume geschlossen über 7 cm
    wachsen) getrennt ausgewiesen und nicht im Modell."""
    zeilen = einwuchs_flaechen(flaechen)
    hai = [z for z in zeilen if z["region"] == KALIBRIER_REGION]
    modell = [z for z in hai if z["G"] >= 15.0]
    erg = {"flaechen_hainich": len(hai), "flaechen_modell": len(modell),
           "flaechen_jung_g_unter_15": [{"ep": z["ep"], "G": z["G"], "rate": z["rate"]} for z in hai if z["G"] < 15.0],
           "vergleich_flaechenwert_inin": {
               "summe_einzelbaum": sum(z["rate"] for z in hai if z["flaechenwert_inin"] is not None),
               "summe_flaechenwert": sum(z["flaechenwert_inin"] for z in hai if z["flaechenwert_inin"] is not None)},
           "modelle": {}}
    for art in ("alle", "buche"):
        y = [z["rate"] if art == "alle" else z["rate_je_art"].get(art, 0.0) for z in modell]
        w = [z["t"] for z in modell]
        for name, fx in (("G", lambda z: [1.0, z["G"] / 10]),
                         ("G_genutzt", lambda z: [1.0, z["G"] / 10, 1.0 if z["genutzt"] else 0.0]),
                         ("G_kleine", lambda z: [1.0, z["G"] / 10, math.log(1.0 + z["n_klein"] / 100.0)])):
            fit = _poisson([fx(z) for z in modell], y, w)
            erg["modelle"][f"{art}_{name}"] = fit
    tab = []
    for lo, hi in ((15, 25), (25, 30), (30, 35), (35, 100)):
        for gen in (False, True):
            sel = [z for z in modell if lo <= z["G"] < hi and z["genutzt"] == gen]
            if sel:
                tab.append({"g_klasse": [lo, hi], "genutzt": gen, "flaechen": len(sel),
                            "einwuchs_alle_ha_a": sum(z["rate"] for z in sel) / len(sel),
                            "einwuchs_buche_ha_a": sum(z["rate_je_art"].get("buche", 0.0) for z in sel) / len(sel),
                            "g_mittel": sum(z["G"] for z in sel) / len(sel)})
    erg["nach_g_und_nutzung"] = tab
    erg["artenanteile_einwuchs"] = {}
    summe = sum(z["rate"] for z in modell)
    for a in sorted(set(a for z in modell for a in z["rate_je_art"])):
        erg["artenanteile_einwuchs"][a] = sum(z["rate_je_art"].get(a, 0.0) for z in modell) / summe if summe else 0.0
    erg["zeilen_modell"] = [{"ep": z["ep"], "G": z["G"], "genutzt": z["genutzt"], "rate": z["rate"],
                             "rate_buche": z["rate_je_art"].get("buche", 0.0), "anteil_buche": z["anteile"].get("buche", 0.0),
                             "t": z["t"]} for z in modell]
    andere = {}
    for reg in ("ALB", "SCH"):
        sel = [z for z in zeilen if z["region"] == reg and z["G"] >= 15.0]
        if sel:
            andere[reg] = {"region": REGIONEN[reg], "flaechen": len(sel),
                           "einwuchs_alle_ha_a": sum(z["rate"] for z in sel) / len(sel),
                           "g_mittel": sum(z["G"] for z in sel) / len(sel)}
    erg["andere_regionen"] = andere
    b = erg["modelle"]["buche_G_kleine"]["b"]
    erg["buche_G_kleine_tabelle"] = [
        {"g_m2_ha": G, "n_unter_15cm_je_ha": n, "einwuchs_buche_ha_a": math.exp(b[0] + b[1] * G / 10 + b[2] * math.log(1 + n / 100))}
        for G in (20, 25, 30) for n in (50, 150, 300)]
    return erg


def ansamung_buchen_dauerwald(einwuchs, durchlass, c_buche, anteil_min=0.7):
    """Ansamung (Pflanzen/ha/a) für buchendominierte Bestände: Verhältnisschätzer
    A = Summe(t · Einwuchs Buche) / Summe(t · Durchlass(Licht(G))) über die Hainich-Flächen mit
    Buchenanteil >= anteil_min und G >= 15 m²/ha; Durchlass = Anteil der Ansamung, der im Gleichgewicht
    der Verjüngungsschicht die Derbholzschwelle erreicht (Funktion aus dem Kalibrierskript),
    Licht = 100 · exp(-c_Buche · G)."""
    sel = [z for z in einwuchs["zeilen_modell"] if z["anteil_buche"] >= anteil_min]
    erg = {"flaechen": len(sel), "anteil_buche_min": anteil_min}
    for name, teil in (("alle", sel), ("ungenutzt", [z for z in sel if not z["genutzt"]]),
                       ("genutzt", [z for z in sel if z["genutzt"]])):
        d = [durchlass(100 * math.exp(-c_buche * z["G"])) for z in teil]
        A = sum(z["rate_buche"] * z["t"] for z in teil) / sum(di * z["t"] for di, z in zip(d, teil))
        klassen = []
        for lo, hi in ((15, 25), (25, 30), (30, 35), (35, 100)):
            k = [(z, di) for z, di in zip(teil, d) if lo <= z["G"] < hi]
            if k:
                klassen.append({"g_m2_ha": [lo, hi], "flaechen": len(k),
                                "einwuchs_buche_beob": sum(z["rate_buche"] for z, _ in k) / len(k),
                                "einwuchs_buche_vorh": A * sum(di for _, di in k) / len(k)})
        erg[name] = {"flaechen": len(teil), "ansamung_pflanzen_ha_a": A,
                     "g_mittel": sum(z["G"] for z in teil) / len(teil),
                     "einwuchs_buche_mittel": sum(z["rate_buche"] for z in teil) / len(teil), "nach_g": klassen}
    erg["ansamung_pflanzen_ha_a"] = erg["alle"]["ansamung_pflanzen_ha_a"]
    return erg


# ---------------------------------------------------------------------------------------------
# 4. Abstandsabhängige Konkurrenz (nur Befund)
# ---------------------------------------------------------------------------------------------

def vergleich_hegyi(baeume, flaechen, mort):
    """Sterbemodell und Durchmesserzuwachs auf derselben Stichprobe (Bäume mit Randabstand
    >= 10 m, Hainich, Flächen ohne Nutzung): BAL gegen Hegyi-Index. Zuwachs 1. -> 2. Inventur nur
    als relativer Vergleich (die revidierte 1. Inventur hat keine negativen Zuwächse)."""
    obs = sterbedaten(baeume, flaechen, KALIBRIER_REGION, mort, mit_hegyi=True)
    erg = {"baeume": len(obs), "tote": sum(o["y"] for o in obs), "loglik_nur_bwi": ll_nur_bwi(obs), "sterben": {}}
    for name in ("BAL", "BAL_lnd", "rel_d", "Hegyi", "Hegyi_lnd"):
        namen = KONKURRENZ_FORMEN[name]
        fit = fit_additiv(_zeilen(obs, namen), namen)
        erg["sterben"][name] = {"gamma": fit["gamma"], "loglik": fit["loglik"],
                                "loglik_kreuzvalidierung": kreuzvalidierung_flaechen(obs, namen)}
    # Zuwachs: ln(ig) ~ ln d + BAL bzw. + ln(1+Hegyi), Buche, überlebende Bäume aller Hainich-Flächen
    zw = [b for b in baeume if b["region"] == KALIBRIER_REGION and b["art"] == "buche" and b["fall"] == "ueberlebt"
          and b["hegyi"] is not None and b["d_ende"] is not None and b["d_ende"] > b["d"]]
    y = [math.log(math.pi / 4 * (b["d_ende"] ** 2 - b["d"] ** 2) / b["t"]) for b in zw]
    aus = {}
    for name, fx in (("BAL", lambda b: [1.0, math.log(b["d"]), b["bal"], b["G"]]),
                     ("Hegyi", lambda b: [1.0, math.log(b["d"]), math.log(1 + b["hegyi"]), b["G"]]),
                     ("BAL_Hegyi", lambda b: [1.0, math.log(b["d"]), b["bal"], math.log(1 + b["hegyi"]), b["G"]])):
        X = [fx(b) for b in zw]
        k = len(X[0])
        A = [[sum(x[i] * x[j] for x in X) for j in range(k)] for i in range(k)]
        c = [sum(x[i] * yi for x, yi in zip(X, y)) for i in range(k)]
        bb = _loese(A, c)
        res = [yi - sum(a * v for a, v in zip(bb, x)) for x, yi in zip(X, y)]
        ym = sum(y) / len(y)
        aus[name] = {"b": bb, "r2_log": 1 - sum(r * r for r in res) / sum((v - ym) ** 2 for v in y),
                     "rmse_log": math.sqrt(sum(r * r for r in res) / len(res))}
    erg["zuwachs_buche_log_ols"] = dict(aus, n=len(zw))
    return erg


def auswerten(ordner, mort):
    """Alle Teilauswertungen; Rückgabe für koeffizienten.json."""
    tab, meta = lade(ordner)
    baeume, flaechen = verknuepfe_12(tab)
    pruef = pruefe_verknuepfung(tab, baeume, flaechen)
    sterben = kalibriere_sterben(baeume, flaechen, mort)
    sterben["pruefung_periode_2_3"] = pruefe_sterben_2_3(tab, mort, sterben)
    einwuchs = kalibriere_einwuchs(flaechen)
    hegyi_v = vergleich_hegyi(baeume, flaechen, mort)
    return {"zitate": zitate(meta), "verknuepfung": pruef, "sterben": sterben, "einwuchs": einwuchs,
            "abstandsabhaengig": hegyi_v, "flaechen_hainich": len([f for f in flaechen.values() if f["region"] == "HAI"])}
