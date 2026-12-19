#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Tom Bombadil
"""Lädt Probepunkte (plot) und Probebäume (tree) eines Bundeslandes aus der
Web-API der Bundeswaldinventur und schreibt je Inventur zwei CSV-Dateien.

Datenquelle: Thünen-Institut, Bundeswaldinventur, https://ci.thuenen.de/rest/v1/
(Rohdaten und abgeleitete Daten unter CC BY-SA 4.0, siehe https://bwi.info/Download/de/).
Der API-Schlüssel unten ist der öffentliche Schlüssel aus der API-Dokumentation
(https://thuenen-forest-ecosystems.github.io/TFM-Documentation/api/general-api.html).

Aufruf:
    python3 lade_bwi_api.py ZIELORDNER LANDCODE [INVENTUR ...]
    LANDCODE: 16 = Thüringen, 6 = Hessen, 9 = Bayern, 14 = Sachsen, 15 = Sachsen-Anhalt
    INVENTUR: bwi2002 bwi2012 ci2017 bwi2022 (Vorgabe: bwi2002 bwi2012 bwi2022)

Ergebnis: ZIELORDNER/plot_<land>_<inventur>.csv und tree_<land>_<inventur>.csv.
Nur Standardbibliothek. Die Abfrage läuft in Paketen von 80 Probepunkten,
damit die API nicht überlastet wird (Hinweis der Dokumentation zu Schleifen).
"""
import csv
import json
import os
import sys
import time
import urllib.parse
import urllib.request

BASIS = "https://ci.thuenen.de/rest/v1/"
SCHLUESSEL = ("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoiYW5vbiIsImlzcyI6InN1cGFiYXNlIiwi"
              "aWF0IjoxNzQ1NzkxMjAwLCJleHAiOjE5MDM1NTc2MDB9.hXiYlA_168hHZ6fk3zPgABQUpEcqkYRMzu0A5W5PtYU")


def abfrage(pfad, parameter, schema="inventory_archive"):
    url = BASIS + pfad + "?" + urllib.parse.urlencode(parameter, safe="(),.!*")
    kopf = {"apikey": SCHLUESSEL, "Accept-Profile": schema, "Accept": "application/json"}
    for versuch in range(5):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=kopf), timeout=180) as r:
                return json.load(r)
        except Exception as fehler:  # Netzfehler, Zeitüberschreitung
            print(f"Fehler {fehler}, Versuch {versuch + 1}", file=sys.stderr)
            time.sleep(5 * (versuch + 1))
    raise RuntimeError("Abfrage fehlgeschlagen: " + url)


def schreibe(zeilen, datei):
    spalten = sorted({k for z in zeilen for k in z})
    with open(datei, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, spalten)
        w.writeheader()
        for z in zeilen:
            w.writerow({k: (json.dumps(v) if isinstance(v, (list, dict)) else v) for k, v in z.items()})


def main():
    if len(sys.argv) < 3:
        print(__doc__)
        return 2
    ziel, land = sys.argv[1], sys.argv[2]
    inventuren = sys.argv[3:] or ["bwi2002", "bwi2012", "bwi2022"]
    os.makedirs(ziel, exist_ok=True)
    for inv in inventuren:
        punkte, versatz = [], 0
        while True:
            seite = abfrage("plot", {"federal_state": "eq." + land, "interval_name": "eq." + inv,
                                     "limit": 2000, "offset": versatz, "order": "id"})
            punkte += seite
            if len(seite) < 2000:
                break
            versatz += 2000
        schreibe(punkte, os.path.join(ziel, f"plot_{land}_{inv}.csv"))
        kennungen = [p["id"] for p in punkte]
        baeume = []
        for i in range(0, len(kennungen), 80):
            baeume += abfrage("tree", {"plot_id": "in.(" + ",".join(kennungen[i:i + 80]) + ")",
                                       "limit": 10000})
            time.sleep(0.3)
        schreibe(baeume, os.path.join(ziel, f"tree_{land}_{inv}.csv"))
        print(f"{inv}: {len(punkte)} Probepunkte, {len(baeume)} Probebäume", file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())
