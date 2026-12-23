#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Tom Bombadil
"""Windrichtung der Stürme Kyrill (18.1.2007) und Friederike (18.1.2018) an Thüringer Stationen.

Liest die stündlichen Stationsmessungen Wind des Deutschen Wetterdienstes (Climate Data Center,
hourly/wind/historical, entpackte Dateien produkt_ff_stunde_*.txt; Spalten F = Stundenmittel m/s,
D = Windrichtung Grad, −999 = Fehlwert) und rechnet je Station:

1. Sturmstunden = Stunden des Zeitfensters mit mindestens 75 % des höchsten Stundenmittels,
2. mittlere Richtung als Vektormittel, Gewicht F² (Winddruck), und die Spannweite der Stunden,
3. zum Vergleich dasselbe für die stärksten Stunden 1991–2020 (oberstes Tausendstel).

Das Landesmittel ist das Vektormittel der Stationsrichtungen (jede Station gleich).
Gemessen ist die Richtung in rund 10 m Höhe im Offenen; Täler und Kämme lenken den Wind ab.

Aufruf: python3 dwd_sturmwind.py ORDNER [--json AUSGABE.json]      (nur Standardbibliothek)
"""
import argparse
import glob
import json
import math
import os
import re

STATIONEN = {"00198": ("Artern", 164), "01270": ("Erfurt-Weimar", 317), "01612": ("Gera-Leumnitz", 311),
             "02925": ("Leinefelde", 356), "03231": ("Meiningen", 450), "03513": ("Neuhaus am Rennweg", 845),
             "04464": ("Schleiz", 501), "04501": ("Schmücke", 938), "07368": ("Eisenach", 312)}
STUERME = {"Kyrill": ("2007011812", "2007011906"), "Friederike": ("2018011806", "2018011823")}
ANTEIL = 0.75


def lies(datei):
    werte = {}
    with open(datei, encoding="latin-1") as f:
        next(f)
        for zeile in f:
            t = [x.strip() for x in zeile.split(";")]
            v, r = float(t[3]), float(t[4])
            if v >= 0 and 0 <= r <= 360:
                werte[t[1]] = (v, r)
    return werte


def vektormittel(paare):
    """Mittlere Richtung (Grad) und Bündelung 0..1 aus [(Gewicht, Richtung)]."""
    g = sum(w for w, _ in paare)
    x = sum(w * math.sin(math.radians(r)) for w, r in paare) / g
    y = sum(w * math.cos(math.radians(r)) for w, r in paare) / g
    return math.degrees(math.atan2(x, y)) % 360, math.hypot(x, y)


def auswertung(stunden):
    vmax = max(v for v, _ in stunden.values())
    s = {k: w for k, w in stunden.items() if w[0] >= ANTEIL * vmax}
    r, b = vektormittel([(v * v, d) for v, d in s.values()])
    spitze = max(stunden, key=lambda k: stunden[k][0])
    return {"stunden": len(s), "groesstes_stundenmittel_m_s": vmax, "spitze_utc": spitze,
            "richtung_spitze": stunden[spitze][1], "richtung_mittel": round(r, 1), "buendelung": round(b, 3),
            "richtungen": [min(d for _, d in s.values()), max(d for _, d in s.values())]}


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("ordner")
    ap.add_argument("--json")
    a = ap.parse_args()
    aus = {"stationen": {}, "land": {}}
    for datei in sorted(glob.glob(os.path.join(a.ordner, "produkt_ff_stunde_*.txt"))):
        nr = re.search(r"_(\d{5})\.txt$", datei).group(1)
        name, hoehe = STATIONEN[nr]
        w = lies(datei)
        e = aus["stationen"][name] = {"kennung": nr, "hoehe_m": hoehe}
        for sturm, (von, bis) in STUERME.items():
            h = {k: x for k, x in w.items() if von <= k <= bis}
            soll = 19 if sturm == "Kyrill" else 18
            e[sturm] = {"gueltige_stunden": len(h), **auswertung(h)} if len(h) >= soll - 3 else None
        lang = sorted((v, d) for k, (v, d) in w.items() if "1991" <= k[:4] <= "2020")
        if len(lang) > 200000:
            top = lang[-len(lang) // 1000:]
            r, b = vektormittel([(v * v, d) for v, d in top])
            e["staerkste_stunden_1991_2020"] = {"stunden": len(top), "ab_m_s": top[0][0], "richtung_mittel": round(r, 1), "buendelung": round(b, 3)}
    for was in (*STUERME, "staerkste_stunden_1991_2020"):
        r = {n: e[was]["richtung_mittel"] for n, e in aus["stationen"].items() if e.get(was)}
        m, b = vektormittel([(1, x) for x in r.values()])
        abw = [(x - m + 180) % 360 - 180 for x in r.values()]
        s = math.sqrt(sum(x * x for x in abw) / (len(r) - 1))
        aus["land"][was] = {"stationen": len(r), "richtung": round(m, 1), "streuung": round(s, 1),
                            "standardfehler": round(s / math.sqrt(len(r)), 1), "von_bis": [min(r.values()), max(r.values())]}
    text = json.dumps(aus, ensure_ascii=False, indent=1)
    if a.json:
        with open(a.json, "w", encoding="utf-8") as f:
            f.write(text + "\n")
    print(text)


if __name__ == "__main__":
    main()
