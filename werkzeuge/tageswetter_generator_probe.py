#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Tom Bombadil
"""Probelauf des vorgeschlagenen einfachen Tageswetter-Generators gegen die Stationsstatistik.

Liest nur die Kennzahlen aus wissen/zahlen/tageswetter-dwd-stationen.json (keine Rohdaten).
Generator (Vorschlag aus wissen/klima-schaeden/tageswetter-thueringen.md):
  - nasser Tag (ab 1,0 mm): Markow-Kette erster Ordnung mit p01, p11 je Monat;
  - Tagesmenge an nassen Tagen: Gammaverteilung (Form, Skala) je Monat;
  - Tagesmittel: Monatsmittel + AR(1)-Abweichung (Standardabweichung und Autokorrelation je Monat);
    Maximum und Minimum: Monatsmittel + dieselbe Abweichung, skaliert mit ihrer eigenen Streuung,
    beim Maximum zusätzlich ein Zuschlag für nasse bzw. trockene Tage;
  - Schnee: Gradtagverfahren mit Spielannahmen (Schneefall bei Tagesmittel unter SCHNEE_GRENZE,
    Schmelze SCHMELZ_FAKTOR mm je Kelvin und Tag, Schneehöhe = Wasserwert / DICHTE);
  - Böentage: unabhängige Zufallstage mit der Monatshäufigkeit.
Monatsparameter gelten für den ganzen Monat (kein Glätten an Monatsgrenzen).

Aufruf: python3 werkzeuge/tageswetter_generator_probe.py [--station erfurt] [--zeitraum 1991-2020]
        [--jahre 2000] [--dt 0] [--saat 1]
  --dt  Temperaturzuschlag in Kelvin auf alle Tage (Probe der Kopplung an einen Klimapfad)
Kommt ohne Zusatzpakete aus.
"""
import argparse
import json
import math
import random
from pathlib import Path

WURZEL = Path(__file__).resolve().parent.parent
KENNZAHLEN = WURZEL / "wissen" / "zahlen" / "tageswetter-dwd-stationen.json"
TAGE = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
# Spielannahmen (nicht belegt, siehe Eintrag):
SCHNEE_GRENZE = 1.0     # °C Tagesmittel
SCHMELZ_FAKTOR = 3.0    # mm Wasserwert je K und Tag
DICHTE = 0.25           # Wasserwert-mm je mm Schneehöhe (Schneedichte 250 kg/m³)


def lade(station, zeitraum):
    kz = {z["id"]: z for z in json.loads(KENNZAHLEN.read_text(encoding="utf-8"))}
    p = {}
    for schl in ["tmk", "tmk-sd", "tnk", "txk", "tnk-sd", "txk-sd", "tmk-ac1", "txk-nass", "p-nass", "p01", "p11", "gamma-form",
                 "gamma-skala", "rr-summe", "rr-summe-sd", "frosttage", "eistage", "sommertage", "heisse-tage",
                 "schnee1", "boe8", "boe10"]:
        z = kz.get(f"tw-{station}-{zeitraum}-{schl}")
        p[schl] = [v for _, v in z["reihe"]] if z else None
    return p


def lauf(p, jahre, dt, saat):
    rnd = random.Random(saat)
    nass = False
    a = 0.0
    swe = 0.0
    erg = {"frosttage": 0, "eistage": 0, "sommertage": 0, "heisse_tage": 0, "schneedeckentage": 0,
           "nasse_tage": 0, "boe8": 0, "boe10": 0}
    monatssummen = [[] for _ in range(12)]
    laengste_trocken = []
    for _ in range(jahre):
        lauf_t = best_t = 0
        for m in range(12):
            summe = 0.0
            for _t in range(TAGE[m]):
                q = p["p11"][m] if nass else p["p01"][m]
                nass = rnd.random() < q
                rr = rnd.gammavariate(p["gamma-form"][m], p["gamma-skala"][m]) if nass else 0.0
                summe += rr
                rho, sd = p["tmk-ac1"][m], p["tmk-sd"][m]
                a = rho * a + math.sqrt(1 - rho * rho) * sd * rnd.gauss(0, 1)
                pn = p["p-nass"][m]
                zuschlag = p["txk-nass"][m] * ((1 if nass else 0) - pn)
                tm = p["tmk"][m] + a + dt
                tx = p["txk"][m] + a * p["txk-sd"][m] / sd + zuschlag + dt
                tn = p["tnk"][m] + a * p["tnk-sd"][m] / sd + dt
                erg["frosttage"] += tn < 0
                erg["eistage"] += tx < 0
                erg["sommertage"] += tx >= 25
                erg["heisse_tage"] += tx >= 30
                erg["nasse_tage"] += nass
                if tm < SCHNEE_GRENZE:
                    swe += rr
                else:
                    swe = max(0.0, swe - SCHMELZ_FAKTOR * (tm - SCHNEE_GRENZE))
                erg["schneedeckentage"] += swe / DICHTE >= 10  # Schneehöhe ab 1 cm = 10 mm
                if p["boe8"]:
                    erg["boe8"] += rnd.random() < p["boe8"][m] / TAGE[m]
                    erg["boe10"] += rnd.random() < p["boe10"][m] / TAGE[m]
                if 3 <= m <= 8:
                    lauf_t = 0 if nass else lauf_t + 1
                    best_t = max(best_t, lauf_t)
            monatssummen[m].append(summe)
        laengste_trocken.append(best_t)
    aus = {k: round(v / jahre, 1) for k, v in erg.items()}
    mittel = [sum(x) / len(x) for x in monatssummen]
    sd = [math.sqrt(sum((v - mu) ** 2 for v in x) / (len(x) - 1)) for x, mu in zip(monatssummen, mittel)]
    aus["niederschlag_mm"] = round(sum(mittel))
    aus["monatssumme_sd_verhaeltnis"] = round(sum(sd) / sum(p["rr-summe-sd"]), 2)
    aus["laengste_trockenperiode_apr_sep"] = round(sum(laengste_trocken) / jahre, 1)
    return aus


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--station", default="erfurt")
    ap.add_argument("--zeitraum", default="1991-2020")
    ap.add_argument("--jahre", type=int, default=2000)
    ap.add_argument("--dt", type=float, default=0.0)
    ap.add_argument("--saat", type=int, default=1)
    a = ap.parse_args()
    p = lade(a.station, a.zeitraum)
    sim = lauf(p, a.jahre, a.dt, a.saat)
    beob = {"frosttage": sum(p["frosttage"]), "eistage": sum(p["eistage"]), "sommertage": sum(p["sommertage"]),
            "heisse_tage": sum(p["heisse-tage"]), "schneedeckentage": sum(p["schnee1"]) if p["schnee1"] else None,
            "nasse_tage": round(sum(pn * t for pn, t in zip(p["p-nass"], TAGE)), 1),
            "niederschlag_mm": round(sum(p["rr-summe"])),
            "boe8": round(sum(p["boe8"]), 1) if p["boe8"] else None,
            "boe10": round(sum(p["boe10"]), 1) if p["boe10"] else None}
    print(f"Station {a.station}, Parameter {a.zeitraum}, {a.jahre} Jahre, Temperaturzuschlag {a.dt} K")
    print(f"{'Größe':34s} {'Generator':>10s} {'Station':>10s}")
    for k, v in sim.items():
        b = beob.get(k)
        print(f"{k:34s} {v:>10} {'' if b is None else round(b, 1):>10}")


if __name__ == "__main__":
    main()
