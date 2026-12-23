#!/usr/bin/env python3
"""Verteilung des Luv-Topex (Summe zweier Horizontwinkel) aus einer Kachel des Copernicus-DEM GLO-30.

Aufruf:  python3 topex_verteilung.py KACHEL.tif [--breite 50.5] [--json AUSGABE.json]

KACHEL.tif: 1°-Kachel des Copernicus-DEM (z. B. Copernicus_DSM_COG_10_N50_00_E010_00_DEM.tif, 2400 x 3600 Punkte).
Braucht numpy und Pillow. Das DEM ist ein Oberflächenmodell (mit Baumkronen); vor der Rechnung wird es
mit einem 3x3-Fenster gemittelt. Gerechnet wird jeder dritte Punkt (etwa 90 m Abstand), Grenzdistanz 1.000 m.

Hinweis zu den Daten: produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and
Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.
"""
import argparse
import json
import math

import numpy as np
from PIL import Image

RICHTUNGEN = {"232,5 und 262,5 Grad": (232.5, 262.5), "240 und 270 Grad": (240, 270)}
QUANTILE = [1, 5, 10, 25, 50, 75, 90, 95, 99]


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("kachel")
    p.add_argument("--breite", type=float, default=50.5, help="mittlere geographische Breite der Kachel")
    p.add_argument("--json")
    a = p.parse_args()

    Image.MAX_IMAGE_PIXELS = None
    roh = np.array(Image.open(a.kachel)).astype("f4")
    g = sum(np.roll(np.roll(roh, i, 0), j, 1) for i in (-1, 0, 1) for j in (-1, 0, 1)) / 9
    zeilen, spalten = g.shape
    dy = 111240 / zeilen
    dx = 111320 * math.cos(math.radians(a.breite)) / spalten
    rand = int(1000 / min(dx, dy)) + 3
    I, J = np.mgrid[rand:zeilen - rand:3, rand:spalten - rand:3]
    z = g[I, J]

    def horizont(azimut, grenze=1000):
        steigung = np.full(z.shape, -9.0, "f4")
        w = math.radians(azimut)
        for d in range(30, grenze + 1, 30):
            i, j = I - d * math.cos(w) / dy, J + d * math.sin(w) / dx
            i0, j0 = np.floor(i).astype(int), np.floor(j).astype(int)
            u, v = i - i0, j - j0
            h = (g[i0, j0] * (1 - u) * (1 - v) + g[i0 + 1, j0] * u * (1 - v)
                 + g[i0, j0 + 1] * (1 - u) * v + g[i0 + 1, j0 + 1] * u * v)
            steigung = np.maximum(steigung, (h - z) / d)
        return np.degrees(np.arctan(steigung))

    aus = {}
    for name, (r1, r2) in RICHTUNGEN.items():
        t = horizont(r1) + horizont(r2)
        for ab in (0, 350, 500):
            x = t[z >= ab]
            q = np.percentile(x, QUANTILE)
            zeile = {"n": int(x.size), "quantile": {str(k): round(float(v), 1) for k, v in zip(QUANTILE, q)}}
            for k in (0.05, 0.062):
                f = np.clip(np.exp(-k * (x - q[4])), 0.5, 2)
                zeile[f"faktor_k_{k}"] = {"mittel": round(float(f.mean()), 3),
                                          "anteil_an_der_kappung": round(float(((f <= 0.5) | (f >= 2)).mean()), 3)}
            aus[f"{name}, ab {ab} m"] = zeile
    text = json.dumps(aus, ensure_ascii=False, indent=1)
    print(text)
    if a.json:
        with open(a.json, "w", encoding="utf-8") as f:
            f.write(text + "\n")


if __name__ == "__main__":
    main()
