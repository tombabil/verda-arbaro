#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Tom Bombadil
"""Lädt die Verjüngungsaufnahme der Bundeswaldinventur (Bäume ab 20 cm Höhe bis 6,9 cm BHD)
für die Probepunkte, die lade_bwi_api.py schon geladen hat, und schreibt je Land und Inventur
zwei CSV-Dateien.

Datenquelle: Thünen-Institut, Bundeswaldinventur, https://ci.thuenen.de/rest/v1/
(Rohdaten und abgeleitete Daten unter CC BY-SA 4.0, siehe https://bwi.info/Download/de/).
Tabellen: inventory_archive.regeneration (Baumart, Größenklasse, Verbiss, Einzelschutz, Anzahl)
und derived.regeneration (Pflanzen je ha je Datensatz, vom Thünen-Institut berechnet).
Der Zaun steht am Probepunkt (plot.fence_regeneration, Datei von lade_bwi_api.py).

Aufruf:
    python3 lade_bwi_verjuengung.py PLOTORDNER ZIELORDNER LANDCODE [INVENTUR ...]
    PLOTORDNER: Ordner mit plot_<land>_<inventur>.csv (lade_bwi_api.py)
    INVENTUR: bwi2002 bwi2012 ci2017 bwi2022 (Vorgabe: bwi2012 bwi2022)

Ergebnis: ZIELORDNER/regeneration_<land>_<inventur>.csv und
          ZIELORDNER/regeneration_derived_<land>_<inventur>.csv.
Nur Standardbibliothek; Pakete von 80 Probepunkten bzw. 150 Datensätzen mit Pausen.
"""
import csv
import os
import sys
import time

from lade_bwi_api import abfrage, schreibe


def main():
    if len(sys.argv) < 4:
        print(__doc__)
        return 2
    quelle, ziel, land = sys.argv[1], sys.argv[2], sys.argv[3]
    inventuren = sys.argv[4:] or ["bwi2012", "bwi2022"]
    os.makedirs(ziel, exist_ok=True)
    for inv in inventuren:
        with open(os.path.join(quelle, f"plot_{land}_{inv}.csv"), encoding="utf-8") as f:
            kennungen = [z["id"] for z in csv.DictReader(f)]
        zeilen = []
        for i in range(0, len(kennungen), 80):
            zeilen += abfrage("regeneration", {"plot_id": "in.(" + ",".join(kennungen[i:i + 80]) + ")",
                                               "limit": 20000, "order": "id"})
            time.sleep(0.5)
        schreibe(zeilen, os.path.join(ziel, f"regeneration_{land}_{inv}.csv"))
        abgeleitet = []
        ids = [z["id"] for z in zeilen]
        for i in range(0, len(ids), 150):
            abgeleitet += abfrage("regeneration", {"regeneration_id": "in.(" + ",".join(ids[i:i + 150]) + ")",
                                                   "select": "regeneration_id,dbh,trees_per_hectare",
                                                   "limit": 1000}, schema="derived")
            time.sleep(0.5)
        if abgeleitet:
            schreibe(abgeleitet, os.path.join(ziel, f"regeneration_derived_{land}_{inv}.csv"))
        print(f"{inv}: {len(kennungen)} Probepunkte, {len(zeilen)} Verjüngungsdatensätze, "
              f"{len(abgeleitet)} abgeleitete", file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())
