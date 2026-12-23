#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Tom Bombadil
"""Sterberaten 2012–2022, Kohlenstoff je Waldtyp, Streuung der Verjüngung und lichte Fichten
aus den Rohdaten der Bundeswaldinventur.

1. Sterben je Baumartengruppe: Probebäume von 2012, die 2022 abgestorben sind (Kennziffern 4 und 5)
   oder als frisch abgestorben (weniger als 12 Monate) noch unter den Probebäumen stehen
   (damage_dead). Jährliche Rate bei zugleich wirkender Entnahme:
   r = −ln(1 − tot − entnommen) / T · tot / (tot + entnommen), T = mittlerer Abstand der Aufnahmen.
   Anteile nach Zahl der Probebäume (= Grundfläche) und nach Stammzahl (Gewicht 1/BHD²).
   Für Thüringen zusätzlich 2012–2017 und 2017–2022 an der Unterstichprobe der Kohlenstoffinventur.
2. Kohlenstoff in lebenden Bäumen ab 7 cm BHD je Hauptbaumart und Altersklasse (Thüringen 2022):
   Biomasse aus der abgeleiteten Tabelle der Inventur, 50 % Kohlenstoff in der Trockenmasse.
3. Streuung der Pflanzenzahlen zwischen Punkten nach Öffnung (Quantile, Klumpungsmaß k).
4. Fichten ab 25 cm auf licht gewordenen Punkten je Höhenstufe (grober Ersatz für besonnte Stämme).

Aufruf: python3 bwi_sterben_kohlenstoff.py DATENORDNER VERJUENGUNGSORDNER KREISORDNER DERIVED_16_BWI2022.csv [--json DATEI]
Standardfehler robust nach Trakten; Bereiche aus Bootstrap über Trakte (fester Startwert).
"""
import argparse
import csv
import json
import math
import random
from collections import defaultdict

from bwi_verjuengung import lade as lade_verjuengung
from bwi_zuwachs import gruppe, jahre, lade, zahl

LAENDER = {"16": "Thüringen", "14": "Sachsen", "15": "Sachsen-Anhalt", "3": "Niedersachsen",
           "6": "Hessen", "9": "Bayern"}
ARTEN = ("Fichte", "Kiefer", "Buche", "Eiche", "ALH", "ALN", "Lärche", "Douglasie", "Tanne")
STUFE = {"1": "planar_kollin", "2": "planar_kollin", "3": "submontan", "4": "montan", "5": "montan"}


def rate(tot, weg, n, t):
    if not n or not tot:
        return 0.0
    return -math.log(1 - (tot + weg) / n) / t * tot / (tot + weg)


def bootstrap(je_trakt, funktion, laeufe=1000):
    """95-%-Bereich über gezogene Trakte."""
    schluessel = sorted(je_trakt)
    zufall = random.Random(20261223)
    werte = []
    for _ in range(laeufe):
        wahl = [je_trakt[zufall.choice(schluessel)] for _ in schluessel]
        w = funktion(wahl)
        if w is not None:
            werte.append(w)
    werte.sort()
    return [werte[int(.025 * len(werte))], werte[int(.975 * len(werte)) - 1]] if werte else None


def paare(ordner, land, von, bis):
    """Je lebender Probebaum der ersten Aufnahme: Trakt, Art, BHD, Schicksal, Jahre, Ecke."""
    pa, ba = lade(ordner, land, von)
    pb, bb = lade(ordner, land, bis)
    for (trakt, ecke, nr), b in ba.items():
        d = zahl(b["dbh"])
        if b["tree_status"] not in ("0", "1") or b["damage_dead"] == "True" or not d or d < 70 or not b["tree_species"]:
            continue
        nach, punkt = bb.get((trakt, ecke, nr)), pb.get((trakt, ecke))
        if nach is None or punkt is None:
            continue
        s = nach["tree_status"]
        if s in ("4", "5"):
            was = "tot"
        elif s in ("0", "1"):
            was = "frisch" if nach["damage_dead"] == "True" else "lebt"
        elif s == "12":
            was = "weg"
        else:
            continue
        yield {"trakt": trakt, "art": gruppe(b["tree_species"]), "d": d / 10, "was": was,
               "t": jahre(pa[(trakt, ecke)], punkt), "stufe": STUFE.get(punkt["elevation_level"])}


def sterben(baeume, stammzahl=False):
    je = defaultdict(lambda: [0.0, 0.0, 0.0, 0.0, 0.0])   # n, tot (mit frischen), weg, frisch, Summe Jahre
    zaehler = 0
    for b in baeume:
        w = 1e3 / b["d"] ** 2 if stammzahl else 1.0
        z = je[b["trakt"]]
        z[0] += w
        z[1] += w * (b["was"] in ("tot", "frisch"))
        z[2] += w * (b["was"] == "weg")
        z[3] += w * (b["was"] == "frisch")
        z[4] += w * b["t"]
        zaehler += 1
    if zaehler < 30:
        return {"baeume": zaehler}
    summe = lambda wahl: [sum(z[i] for z in wahl) for i in range(5)]
    def r(wahl):
        s = summe(wahl)
        return 100 * rate(s[1], s[2], s[0], s[4] / s[0]) if s[0] else None
    s = summe(je.values())
    return {"baeume": zaehler, "trakte": len(je), "jahre": round(s[4] / s[0], 2),
            "tot_prozent": round(100 * s[1] / s[0], 2), "davon_frisch": round(100 * s[3] / s[0], 2),
            "entnommen_prozent": round(100 * s[2] / s[0], 2),
            "rate_prozent_je_jahr": round(r(je.values()), 3),
            "bereich_95": [round(x, 3) for x in bootstrap(je, r)]}


def kohlenstoff(ordner, derived):
    punkte, baeume = lade(ordner, "16", "bwi2022")
    mass = {z["intkey"]: z for z in csv.DictReader(open(derived, encoding="utf-8"))}
    ecken = {k: {"p": p, "c": 0.0, "wurzel": 0.0, "v": 0.0, "art": defaultdict(float)}
             for k, p in punkte.items() if p["forest_status"] == "5" and p["accessibility"] == "1"}
    fehlt = 0
    for (trakt, ecke, _), b in baeume.items():
        z = ecken.get((trakt, ecke))
        if z is None or b["tree_status"] not in ("0", "1") or b["damage_dead"] == "True":
            continue
        m = mass.get(b["intkey"])
        if m is None or not m["above_ground_biomass"]:
            fehlt += 1
            continue
        n = float(m["trees_per_hectare"])
        z["c"] += float(m["above_ground_biomass"]) * n * .5 / 1000
        z["wurzel"] += float(m["below_ground_biomass"] or 0) * n * .5 / 1000
        z["v"] += float(m["volume_with_bark"] or 0) * n
        z["art"][gruppe(b["tree_species"])] += 4
    gruppen = defaultdict(lambda: defaultdict(list))
    for (trakt, _), z in ecken.items():
        G = sum(z["art"].values())
        haupt = max(sorted(z["art"]), key=z["art"].get) if G else None
        typ = "ohne Bäume" if not G else haupt if z["art"][haupt] / G >= .5 else "Mischung ohne Hauptart"
        alter = zahl(z["p"]["stand_age"])
        klasse = "ohne Alter" if not alter else f"{int(alter // 40) * 40}-{int(alter // 40) * 40 + 39}" if alter < 160 else "ab 160"
        for schl in (("alle", "alle"), (typ, "alle"), (typ, klasse), ("alle", klasse)):
            gruppen[schl][trakt].append((z["c"], z["wurzel"], z["v"]))
    aus = {"baeume_ohne_masse": fehlt}
    for (typ, klasse), je in sorted(gruppen.items()):
        alle = [x for v in je.values() for x in v]
        if len(alle) < 20:
            continue
        m = lambda wahl, i: sum(x[i] for v in wahl for x in v) / sum(len(v) for v in wahl)
        aus[f"{typ} | {klasse}"] = {
            "punkte": len(alle), "oberirdisch_tC_ha": round(m(je.values(), 0), 1),
            "unterirdisch_tC_ha": round(m(je.values(), 1), 1), "vorrat_m3_ha": round(m(je.values(), 2)),
            "summe_bereich_95": [round(x, 1) for x in bootstrap(je, lambda w: m(w, 0) + m(w, 1))]}
    return aus


def quantil(x, q):
    x = sorted(x)
    i = q * (len(x) - 1)
    a = int(i)
    return x[a] + (i - a) * (x[min(a + 1, len(x) - 1)] - x[a])


def streuung(plotordner, vordner, kreise, laender, inv, vor):
    """Pflanzen je ha und Punkt nach Öffnung von mindestens 20 auf 0–4 bzw. 8–12 m²/ha, ohne Zaun und Einzelschutz."""
    werte = {"offen": defaultdict(list), "licht": defaultdict(list)}
    for land in laender:
        satz = lade_verjuengung(plotordner, vordner, land, inv, kreise)
        punkte, zeilen, G, _ = satz
        _, vb = lade(plotordner, land, vor)
        Gv = defaultdict(float)
        for (trakt, ecke, _), b in vb.items():
            d = zahl(b["dbh"])
            if b["tree_status"] in ("0", "1") and d and d >= 70:
                Gv[(trakt, ecke)] += 4
        summe = defaultdict(lambda: defaultdict(float))
        geschuetzt = {z["plot"] for z in zeilen if z["einzel"]}
        for z in zeilen:
            summe[z["plot"]][z["kl"]] += z["ha"]
        for pid, p in punkte.items():
            if Gv[(p["cluster_name"], p["plot_name"])] < 20 or p["fence_regeneration"] == "True" or pid in geschuetzt:
                continue
            g = G[pid]
            lage = "offen" if g <= 4 else "licht" if 8 <= g <= 12 else None
            if lage:
                s = summe[pid]
                for name, kl in (("ab20", ("0", "1", "2", "3")), ("ab50", ("1", "2", "3")), ("ab130", ("2", "3"))):
                    werte[lage][name].append(sum(s[k] for k in kl))
    aus = {}
    for lage, je in werte.items():
        for name, x in je.items():
            n = len(x)
            m = sum(x) / n
            v = sum((a - m) ** 2 for a in x) / (n - 1)
            e = 1e4 / (math.pi * 4)          # eine Pflanze auf 2 m Radius
            zm, zv = m / e, v / e ** 2         # in Pflanzen je Kreis
            aus[f"{lage} {name}"] = {
                "punkte": n, "mittel": round(m), "median": round(quantil(x, .5)),
                "quartile": [round(quantil(x, .25)), round(quantil(x, .75))], "p90": round(quantil(x, .9)),
                "variationskoeffizient": round(math.sqrt(v) / m, 2) if m else None,
                "leer_prozent": round(100 * sum(a == 0 for a in x) / n, 1),
                "klumpung_k_momente": round(zm ** 2 / (zv - zm), 2) if zv > zm else None}
    return aus


def fichte_licht(ordner, land, inv):
    punkte, baeume = lade(ordner, land, inv)
    je = defaultdict(list)
    for (trakt, ecke, _), b in baeume.items():
        d = zahl(b["dbh"])
        if b["tree_status"] in ("0", "1") and b["damage_dead"] != "True" and d and d >= 70:
            je[(trakt, ecke)].append((gruppe(b["tree_species"]), d / 10))
    aus = {}
    for s in ("planar_kollin", "submontan", "montan", "alle"):
        z = defaultdict(lambda: [0, 0, 0])
        for (trakt, ecke), v in je.items():
            if s != "alle" and STUFE.get(punkte[(trakt, ecke)]["elevation_level"]) != s:
                continue
            fi = sum(a == "Fichte" and d >= 25 for a, d in v)
            z[trakt][0] += fi
            z[trakt][1] += fi * (4 * len(v) <= 12)
            z[trakt][2] += fi * (4 * len(v) <= 20)
        n = sum(x[0] for x in z.values())
        if n < 30:
            continue
        anteil = lambda i: lambda wahl: 100 * sum(x[i] for x in wahl) / sum(x[0] for x in wahl) if sum(x[0] for x in wahl) else None
        aus[s] = {"fichten_ab_25cm": n,
                  "G_bis_12_prozent": round(anteil(1)(z.values()), 1), "bereich_12": [round(x, 1) for x in bootstrap(z, anteil(1))],
                  "G_bis_20_prozent": round(anteil(2)(z.values()), 1), "bereich_20": [round(x, 1) for x in bootstrap(z, anteil(2))]}
    return aus


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    for n in ("ordner", "verjuengung", "kreise", "derived"):
        ap.add_argument(n)
    ap.add_argument("--json")
    a = ap.parse_args()
    aus = {"sterben_2012_2022": {}, "sterben_nach_bhd": {}, "sterben_nach_stufe": {}}
    alle = {l: list(paare(a.ordner, l, "bwi2012", "bwi2022")) for l in LAENDER}
    gebiete = {name: alle[l] for l, name in LAENDER.items()}
    gebiete["sechs Länder"] = [b for v in alle.values() for b in v]
    for g, menge in gebiete.items():
        aus["sterben_2012_2022"][g] = {}
        for art in ARTEN:
            t = [b for b in menge if b["art"] == art]
            aus["sterben_2012_2022"][g][art] = {"grundflaeche": sterben(t), "stammzahl": sterben(t, True)}
    for g in ("Thüringen", "sechs Länder"):
        for art in ARTEN[:5]:
            t = [b for b in gebiete[g] if b["art"] == art]
            aus["sterben_nach_bhd"][f"{art}, {g}"] = {f"{lo}-{hi}": sterben([b for b in t if lo <= b["d"] < hi])
                for lo, hi in ((7, 15), (15, 25), (25, 45), (45, 200))}
            aus["sterben_nach_stufe"][f"{art}, {g}"] = {s: sterben([b for b in t if b["stufe"] == s])
                for s in ("planar_kollin", "submontan", "montan")}
    aus["sterben_teilperioden_thueringen"] = {}
    for von, bis in (("bwi2012", "ci2017"), ("ci2017", "bwi2022")):
        t = list(paare(a.ordner, "16", von, bis))
        aus["sterben_teilperioden_thueringen"][f"{von}-{bis}"] = {
            art: sterben([b for b in t if b["art"] == art]) for art in ("Fichte", "Kiefer", "Buche", "Eiche", "ALH")}
    aus["kohlenstoff_thueringen_2022"] = kohlenstoff(a.ordner, a.derived)
    aus["verjuengung_streuung"] = {
        f"{g}, {inv}": streuung(a.ordner, a.verjuengung, a.kreise, ls, inv, vor)
        for g, ls in (("Thüringen", ["16"]), ("sechs Länder", list(LAENDER)))
        for inv, vor in (("bwi2012", "bwi2002"), ("bwi2022", "bwi2012"))}
    aus["fichte_auf_lichten_punkten"] = {f"{LAENDER[l]}, {inv}": fichte_licht(a.ordner, l, inv)
                                         for l in ("16", "14", "6", "3") for inv in ("bwi2012", "bwi2022")}
    text = json.dumps(aus, ensure_ascii=False, indent=1)
    if a.json:
        with open(a.json, "w", encoding="utf-8") as f:
            f.write(text + "\n")
    else:
        print(text)


if __name__ == "__main__":
    main()
