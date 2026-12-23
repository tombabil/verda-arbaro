#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Tom Bombadil
"""Schadenswetter je Höhenlage aus den Tageswerten (KL) des Deutschen Wetterdienstes.

1. Nassschnee: Ereignisse mit Niederschlag über 5 Tage ab 40 bzw. 60 mm, gezählt nur an Tagen mit
   Tagesmittel −3 bis +0,6 °C (Schnee haftet) und Windmittel unter 9 m/s (fehlt der Wind, zählt der Tag mit);
   zum Vergleich mit Obergrenze +1,0 °C, weil im April 1980 in Bad Lobenstein 59 mm bei 0,5 und 0,7 °C fielen.
   Ereignisse mit weniger als 5 Tagen Abstand gelten als eines.
2. Eisanhang-Verdacht: Tage mit reinem Regen (Niederschlagsform 6) ab 1 mm bei Tageshöchstwert unter 0 °C.
   Der Tageswert ist nur ein Ersatz für unterkühlten Regen; kurze Lagen mit Warmluft fehlen. Form 1 bleibt außen vor (am Kleinen
   Inselsberg stand sie in den 1970er Jahren für fast jeden Frostniederschlag); Tage mit Form 4 (unbekannt) werden mitgezählt.
3. Spätfrost: Anteil der Jahre mit Luft- bzw. Bodenminimum unter Schwellen nach festen Stichtagen; −1,65 °C gilt für die
   Luft in 2 m (Buche, an Jahrringen kalibriert), −3,2 und −4,8 °C sind Blatttemperaturen aus dem Labor.
4. Böentage ab 14 / 17 / 21 / 25 m/s (Beaufort 7 bis 10).

Aufruf: python3 wetter_schadtage.py ORDNER_KL [--json DATEI]     Nur Standardbibliothek.
"""
import argparse
import csv
import datetime
import glob
import json
import os
from collections import defaultdict

STATIONEN = {"00198": ("Artern", 164), "01270": ("Erfurt-Weimar", 317), "03231": ("Meiningen", 450),
             "04464": ("Schleiz", 501), "03034": ("Bad Lobenstein", 496), "02618": ("Kleiner Inselsberg", 732),
             "03513": ("Neuhaus am Rennweg", 845), "04501": ("Schmücke", 938)}
PERIODEN = ((1961, 1990), (1991, 2020), (1996, 2025))


def lies(datei):
    tage = {}
    with open(datei, encoding="latin-1") as f:
        kopf = [s.strip() for s in f.readline().split(";")]
        for z in csv.reader(f, delimiter=";"):
            d = dict(zip(kopf, (x.strip() for x in z)))
            t = datetime.date(int(d["MESS_DATUM"][:4]), int(d["MESS_DATUM"][4:6]), int(d["MESS_DATUM"][6:]))
            tage[t] = {k: (None if float(d[k]) == -999 else float(d[k]))
                       for k in ("FX", "FM", "RSK", "RSKF", "TMK", "TXK", "TNK", "TGK")}
    return tage


def volle_jahre(tage, von, bis, felder, monate=range(1, 13), quote=.98):
    """Jahre, in denen alle Felder an mindestens 98 % der Tage der genannten Monate vorliegen."""
    da, soll = defaultdict(int), defaultdict(int)
    t = datetime.date(von, 1, 1)
    while t.year <= bis:
        if t.month in monate:
            soll[t.year] += 1
            w = tage.get(t)
            da[t.year] += bool(w and all(w[f] is not None for f in felder))
        t += datetime.timedelta(1)
    return {j for j in soll if da[j] >= quote * soll[j]}


def nassschnee(tage, jahre, grenze, oben=.6):
    ereignisse, letzter = [], None
    for t in sorted(t for t in tage if t.year in jahre):
        s = 0
        for i in range(5):
            w = tage.get(t - datetime.timedelta(i))
            if w and w["RSK"] and w["TMK"] is not None and -3 <= w["TMK"] <= oben and (w["FM"] is None or w["FM"] < 9):
                s += w["RSK"]
        if s >= grenze:
            if letzter is None or (t - letzter).days >= 5:
                ereignisse.append([t.isoformat(), s])
            else:
                ereignisse[-1][1] = max(ereignisse[-1][1], s)
            letzter = t
    return ereignisse


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("ordner")
    ap.add_argument("--json")
    a = ap.parse_args()
    aus = {}
    for nr, (name, hoehe) in STATIONEN.items():
        tage = lies(glob.glob(os.path.join(a.ordner, f"produkt_klima_tag_*_{nr}.txt"))[0])
        st = aus[name] = {"hoehe_m": hoehe}
        for von, bis in PERIODEN:
            p = st[f"{von}-{bis}"] = {}
            j = volle_jahre(tage, von, bis, ("RSK", "TMK"))
            if len(j) >= 20:
                p["jahre_niederschlag"] = len(j)
                for g in (40, 60):
                    e = nassschnee(tage, j, g)
                    p[f"nassschnee_ab_{g}mm_je_10_jahre"] = round(10 * len(e) / len(j), 2)
                    p[f"nassschnee_ab_{g}mm_bis_1_grad_je_10_jahre"] = round(10 * len(nassschnee(tage, j, g, 1.0)) / len(j), 2)
                    if g == 40:
                        p["nassschnee_ab_40mm_bis_1_grad_groesste"] = sorted(
                            ([round(x[1]), x[0]] for x in nassschnee(tage, j, g, 1.0)), reverse=True)[:3]
                    if g == 60:
                        p["nassschnee_ab_60mm_monate"] = dict(sorted(
                            (m, sum(int(x[0][5:7]) == m for x in e)) for m in {int(x[0][5:7]) for x in e}))
                        p["nassschnee_groesste"] = sorted(([round(x[1]), x[0]] for x in e), reverse=True)[:3]
            j = volle_jahre(tage, von, bis, ("RSK", "RSKF", "TXK"))
            if len(j) >= 20:
                t = [(w["RSK"], d.isoformat()) for d, w in tage.items() if d.year in j and w["RSKF"] == 6
                     and w["RSK"] and w["RSK"] >= 1 and w["TXK"] is not None and w["TXK"] < 0]
                unklar = sum(1 for d, w in tage.items() if d.year in j and w["RSKF"] in (1, 4)
                             and w["RSK"] and w["RSK"] >= 1 and w["TXK"] is not None and w["TXK"] < 0)
                p["eisregen_verdacht"] = {"jahre": len(j), "tage_mit_unklarer_form_je_10_jahre": round(10 * unklar / len(j), 1), "tage_je_10_jahre": round(10 * len(t) / len(j), 2),
                                          "ab_10mm_je_10_jahre": round(10 * sum(x[0] >= 10 for x in t) / len(j), 2),
                                          "groesste": sorted(t, reverse=True)[:3]}
            p["spaetfrost_jahre_prozent"] = {}
            for feld in ("TNK", "TGK"):
                j = volle_jahre(tage, von, bis, (feld,), (4, 5, 6))
                if len(j) < 20:
                    continue
                for m, d in ((4, 20), (5, 1), (5, 10), (5, 20)):
                    for g in (-1.65, -2, -3.2, -4.8):
                        n = sum(any((w := tage.get(datetime.date(y, 1, 1) + datetime.timedelta(i))) and w[feld] is not None
                                    and w[feld] <= g for i in range((datetime.date(y, m, d) - datetime.date(y, 1, 1)).days, 181))
                                for y in j)
                        p["spaetfrost_jahre_prozent"][f"{feld} ab {d}.{m}. bis {g}"] = [round(100 * n / len(j)), len(j)]
            j = volle_jahre(tage, von, bis, ("FX",), quote=.95)
            if len(j) >= 15:
                p["boeentage_je_jahr"] = {"jahre": len(j), **{
                    f"ab_{g}": round(sum(1 for d, w in tage.items() if d.year in j and (w["FX"] or 0) >= g) / len(j), 1)
                    for g in (13.9, 17.2, 20.8, 24.5)}}
    text = json.dumps(aus, ensure_ascii=False, indent=1)
    if a.json:
        with open(a.json, "w", encoding="utf-8") as f:
            f.write(text + "\n")
    else:
        print(text)


if __name__ == "__main__":
    main()
