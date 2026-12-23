#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Tom Bombadil
"""Lädt die Verjüngungsaufnahme der Bundeswaldinventur (Bäume ab 20 cm Höhe bis 6,9 cm BHD)
für die Probepunkte, die lade_bwi_api.py schon geladen hat, und schreibt je Land und Inventur
drei CSV-Dateien.

Datenquelle: Thünen-Institut, Bundeswaldinventur, https://ci.thuenen.de/rest/v1/
(Rohdaten und abgeleitete Daten unter CC BY-SA 4.0, siehe https://bwi.info/Download/de/).
Tabellen: inventory_archive.regeneration (Baumart, Größenklasse, Verbiss, Einzelschutz, Anzahl),
inventory_archive.subplots_relative_position (Radius des Probekreises für Pflanzen von 20–50 cm)
und derived.regeneration (Pflanzen je ha je Datensatz, vom Thünen-Institut berechnet).
Der Zaun steht am Probepunkt (plot.fence_regeneration, Datei von lade_bwi_api.py).

Aufruf:
    python3 lade_bwi_verjuengung.py PLOTORDNER ZIELORDNER LANDCODE [INVENTUR ...] [--nur-probekreise]
    PLOTORDNER: Ordner mit plot_<land>_<inventur>.csv (lade_bwi_api.py)
    INVENTUR: bwi2002 bwi2012 ci2017 bwi2022 (Vorgabe: bwi2012 bwi2022)
    --nur-probekreise: nur die Radien nachladen

Ergebnis: ZIELORDNER/regeneration_<land>_<inventur>.csv,
          ZIELORDNER/regeneration_derived_<land>_<inventur>.csv und
          ZIELORDNER/probekreis_<land>_<inventur>.csv.
Nur Standardbibliothek; Pakete von 80 Probepunkten bzw. 150 Datensätzen mit Pausen.
"""
import csv
import os
import sys
import time

from lade_bwi_api import abfrage, schreibe


def lade_probekreise(kennungen, datei):
    """Radius (m) des Probekreises für Pflanzen von 20–50 cm je Probepunkt; größere Pflanzen zählen immer auf 2 m."""
    kreise = []
    for i in range(0, len(kennungen), 80):
        kreise += abfrage("subplots_relative_position", {"plot_id": "in.(" + ",".join(kennungen[i:i + 80]) + ")",
                                                         "parent_table": "eq.regeneration",
                                                         "select": "plot_id,radius", "limit": 1000, "order": "plot_id"})
        time.sleep(0.5)
    schreibe(kreise, datei)
    return len(kreise)


def main():
    argumente = [a for a in sys.argv[1:] if a != "--nur-probekreise"]
    if len(argumente) < 3:
        print(__doc__)
        return 2
    quelle, ziel, land = argumente[:3]
    inventuren = argumente[3:] or ["bwi2012", "bwi2022"]
    nur_kreise = "--nur-probekreise" in sys.argv
    os.makedirs(ziel, exist_ok=True)
    for inv in inventuren:
        with open(os.path.join(quelle, f"plot_{land}_{inv}.csv"), encoding="utf-8") as f:
            kennungen = [z["id"] for z in csv.DictReader(f)]
        n_kreise = lade_probekreise(kennungen, os.path.join(ziel, f"probekreis_{land}_{inv}.csv"))
        if nur_kreise:
            print(f"{inv}: {len(kennungen)} Probepunkte, {n_kreise} Probekreise", file=sys.stderr)
            continue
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
              f"{len(abgeleitet)} abgeleitete, {n_kreise} Probekreise", file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())
