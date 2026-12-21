#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Tom Bombadil
"""Verdichtet tägliche DWD-Stationsmessungen Thüringer Stationen zu Tageswetter-Statistiken.

Eigene Auswertung. Datengrundlage: Deutscher Wetterdienst, Climate Data Center,
„Tägliche Stationsbeobachtungen (Temperatur, Druck, Niederschlag, Sonnenscheindauer,
etc.) für Deutschland“, Verzeichnis observations_germany/climate/daily/kl/historical/,
Lizenz CC BY 4.0 (Quellenvermerk: Deutscher Wetterdienst). Die Rohdaten gehören nicht
ins Repository; das Skript lädt sie selbst in ein Zwischenverzeichnis außerhalb.

Ergebnis (JSON): je Station und Bezugszeitraum (1961–1990, 1991–2020) und Monat
Verteilungen von Tagesmittel, -minimum, -maximum, Niederschlag (Anteil nasser Tage,
Mengenverteilung, Gamma-Parameter, Übergangswahrscheinlichkeiten trocken/nass,
Länge von Trocken- und Nassperioden), Kenntage (Frost, Eis, Sommer, heiß, Schneedecke,
Böen über Schwellen), Sonnenscheindauer, Termine von letztem und erstem Frost.

Begriffe (Schwellen wie in der DWD-Klimatologie üblich):
  nasser Tag: RSK >= 1,0 mm; Frosttag: TNK < 0 °C; Eistag: TXK < 0 °C;
  Sommertag: TXK >= 25 °C; heißer Tag: TXK >= 30 °C; Schneedeckentag: SHK_TAG >= 1 cm;
  Böentage: FX >= 17,2 / 20,8 / 24,5 / 28,5 m/s (Untergrenzen Beaufort 8 / 9 / 10 / 11).
Monatswerte eines Jahres zählen nur, wenn mindestens 90 % der Tage gültig sind;
Kenntage werden dann auf die volle Monatslänge hochgerechnet.

Aufruf:
  python3 werkzeuge/tageswetter_dwd.py --cache VERZEICHNIS --aus ergebnis.json
  [--stationen 198,1270,...] [--offline] [--kennzahlen wissen/zahlen/tageswetter-dwd-stationen.json]
Kommt ohne Zusatzpakete aus.
"""
import argparse
import datetime as dt
import io
import json
import math
import re
import sys
import urllib.request
import zipfile
from pathlib import Path

BASIS = "https://opendata.dwd.de/climate_environment/CDC/observations_germany/climate/daily/kl/historical/"
STATIONEN = {
    198: ("Artern", "Thüringer Becken, Unstrutniederung"),
    1270: ("Erfurt-Weimar", "Thüringer Becken, Rand zum Hügelland"),
    3231: ("Meiningen", "Südthüringer Hügelland, Werratal"),
    3034: ("Bad Lobenstein", "Hügelland am Schiefergebirge (Ostthüringen)"),
    2618: ("Kleiner Inselsberg", "Gipfellage nordwestlicher Thüringer Wald"),
    3513: ("Neuhaus am Rennweg", "Kammlage Thüringer Schiefergebirge"),
    4501: ("Schmücke", "Kammlage Thüringer Wald"),
}
PERIODEN = {"1961-1990": (1961, 1990), "1991-2020": (1991, 2020)}
NASS = 1.0
BOEEN = [17.2, 20.8, 24.5, 28.5]
SPALTEN = ["FX", "FM", "RSK", "SDK", "SHK_TAG", "TMK", "TXK", "TNK", "TGK", "UPM"]


def lade(sid, cache, offline):
    ziel = Path(cache) / f"{sid:05d}"
    produkt = sorted(ziel.glob("produkt_klima_tag_*.txt")) if ziel.exists() else []
    if not produkt:
        if offline:
            sys.exit(f"Keine Daten für Station {sid} im Zwischenverzeichnis.")
        liste = urllib.request.urlopen(BASIS, timeout=60).read().decode("latin1")
        namen = sorted(set(re.findall(rf"tageswerte_KL_{sid:05d}_\d+_\d+_hist\.zip", liste)))
        if not namen:
            sys.exit(f"Station {sid} nicht im Verzeichnis gefunden.")
        daten = urllib.request.urlopen(BASIS + namen[-1], timeout=120).read()
        ziel.mkdir(parents=True, exist_ok=True)
        with zipfile.ZipFile(io.BytesIO(daten)) as z:
            for n in z.namelist():
                if n.startswith("produkt_") or n.startswith("Metadaten_Geographie"):
                    (ziel / n).write_bytes(z.read(n))
        produkt = sorted(ziel.glob("produkt_klima_tag_*.txt"))
    werte = {}
    with open(produkt[-1], encoding="latin1") as f:
        kopf = [k.strip() for k in f.readline().split(";")]
        idx = {k: kopf.index(k) for k in SPALTEN}
        for zeile in f:
            p = [x.strip() for x in zeile.split(";")]
            d = dt.date(int(p[1][:4]), int(p[1][4:6]), int(p[1][6:8]))
            rec = {}
            for k, i in idx.items():
                v = float(p[i])
                rec[k] = None if v == -999 else v
            werte[d] = rec
    hoehe = None
    geo = sorted(ziel.glob("Metadaten_Geographie_*.txt"))
    if geo:
        zeilen = geo[0].read_text(encoding="latin1").strip().splitlines()
        hoehe = float(zeilen[-1].split(";")[1])
    return werte, hoehe


def quantil(xs, q):
    if not xs:
        return None
    s = sorted(xs)
    pos = (len(s) - 1) * q
    lo = math.floor(pos)
    hi = min(lo + 1, len(s) - 1)
    return s[lo] + (s[hi] - s[lo]) * (pos - lo)


def mittel(xs):
    return sum(xs) / len(xs) if xs else None


def stabw(xs):
    if len(xs) < 2:
        return None
    m = mittel(xs)
    return math.sqrt(sum((x - m) ** 2 for x in xs) / (len(xs) - 1))


def r(x, n=2):
    return None if x is None else round(x, n)


def verteilung(xs, n=1):
    return {"mittel": r(mittel(xs), n), "sd": r(stabw(xs), n), "p05": r(quantil(xs, .05), n),
            "p50": r(quantil(xs, .5), n), "p95": r(quantil(xs, .95), n), "n": len(xs)}


def gamma_thom(xs):
    """Gamma-Parameter nach dem Näherungsschätzer von Thom (1958)."""
    xs = [x for x in xs if x > 0]
    if len(xs) < 10:
        return None, None
    m = mittel(xs)
    a = math.log(m) - mittel([math.log(x) for x in xs])
    form = (1 + math.sqrt(1 + 4 * a / 3)) / (4 * a)
    return round(form, 3), round(m / form, 3)


def tage(jahr, monat):
    nxt = dt.date(jahr + (monat == 12), monat % 12 + 1, 1)
    return (nxt - dt.date(jahr, monat, 1)).days


def kenn_monat(werte, jahre, monat, schluessel, bed):
    """Mittlere Zahl der Tage je Monat mit bed(wert), nur vollständige Monate (>= 90 %)."""
    je_jahr = []
    for j in jahre:
        n = tage(j, monat)
        gueltig = treffer = 0
        for t in range(1, n + 1):
            rec = werte.get(dt.date(j, monat, t))
            v = rec.get(schluessel) if rec else None
            if v is None:
                continue
            gueltig += 1
            treffer += bed(v)
        if gueltig >= 0.9 * n:
            je_jahr.append(treffer * n / gueltig)
    return (r(mittel(je_jahr), 2), len(je_jahr))


def summe_monat(werte, jahre, monat, schluessel):
    je_jahr = []
    for j in jahre:
        n = tage(j, monat)
        vs = [werte[d][schluessel] for d in (dt.date(j, monat, t) for t in range(1, n + 1))
              if d in werte and werte[d][schluessel] is not None]
        if len(vs) >= 0.9 * n:
            je_jahr.append(sum(vs) * n / len(vs))
    return je_jahr


def perioden_laengen(werte, j0, j1, nass):
    """Trocken- und Nassperioden (RSK < bzw. >= Schwelle); Fehlwert beendet eine Periode.
    Zuordnung zum Monat des ersten Tages."""
    ergebnis = {"trocken": {m: [] for m in range(1, 13)}, "nass": {m: [] for m in range(1, 13)}}
    d = dt.date(j0, 1, 1)
    ende = dt.date(j1, 12, 31)
    art = start = None
    laenge = 0
    while d <= ende:
        v = werte.get(d, {}).get("RSK")
        neu = None if v is None else ("nass" if v >= nass else "trocken")
        if neu != art:
            if art is not None and laenge:
                ergebnis[art][start.month].append(laenge)
            art, start, laenge = neu, d, 0
        if neu is not None:
            laenge += 1
        d += dt.timedelta(days=1)
    if art is not None and laenge:
        ergebnis[art][start.month].append(laenge)
    return ergebnis


def frosttermine(werte, jahre, schluessel, schwelle):
    """Letzter Tag mit Wert < Schwelle im ersten Halbjahr, erster im zweiten Halbjahr."""
    letzte, erste, frei = [], [], []
    for j in jahre:
        fh = [dt.date(j, 1, 1) + dt.timedelta(days=i) for i in range((dt.date(j, 7, 1) - dt.date(j, 1, 1)).days)]
        sh = [dt.date(j, 7, 1) + dt.timedelta(days=i) for i in range((dt.date(j + 1, 1, 1) - dt.date(j, 7, 1)).days)]
        def ok(ds):
            maerz_bis = [d for d in ds if d.month in (3, 4, 5, 6, 9, 10, 11)]
            return sum(1 for d in maerz_bis if werte.get(d, {}).get(schluessel) is not None) >= 0.95 * len(maerz_bis)
        l = e = None
        if ok(fh):
            fr = [d for d in fh if (werte.get(d, {}).get(schluessel) is not None and werte[d][schluessel] < schwelle)]
            l = fr[-1] if fr else None
            if l:
                letzte.append(l.timetuple().tm_yday)
        if ok(sh):
            fr = [d for d in sh if (werte.get(d, {}).get(schluessel) is not None and werte[d][schluessel] < schwelle)]
            e = fr[0] if fr else None
            if e:
                erste.append(e.timetuple().tm_yday)
        if l and e:
            frei.append((e - l).days - 1)

    def datum(doy):
        if doy is None:
            return None
        d = dt.date(2001, 1, 1) + dt.timedelta(days=round(doy) - 1)
        return f"{d.day:02d}.{d.month:02d}."

    def zus(xs):
        return {"median": datum(quantil(xs, .5)), "p10": datum(quantil(xs, .1)), "p90": datum(quantil(xs, .9)),
                "frueh": datum(min(xs)) if xs else None, "spaet": datum(max(xs)) if xs else None,
                "median_tag": r(quantil(xs, .5), 0), "p10_tag": r(quantil(xs, .1), 0),
                "p90_tag": r(quantil(xs, .9), 0), "n": len(xs)}
    return {"letzter": zus(letzte), "erster": zus(erste),
            "frostfrei_tage": {"median": r(quantil(frei, .5), 0), "p10": r(quantil(frei, .1), 0),
                               "p90": r(quantil(frei, .9), 0), "n": len(frei)}}


def auswerten(werte, j0, j1):
    jahre = range(j0, j1 + 1)
    tage_p = [d for d in werte if j0 <= d.year <= j1]
    laengen = perioden_laengen(werte, j0, j1, NASS)
    monate = []
    for m in range(1, 13):
        ds = [d for d in tage_p if d.month == m]
        rec = [werte[d] for d in ds]
        tm = [x["TMK"] for x in rec if x["TMK"] is not None]
        tn = [x["TNK"] for x in rec if x["TNK"] is not None]
        tx = [x["TXK"] for x in rec if x["TXK"] is not None]
        rr = [x["RSK"] for x in rec if x["RSK"] is not None]
        nass = [v for v in rr if v >= NASS]
        # Übergänge trocken/nass (Tag d-1 -> d, Monat von d)
        n01 = n00 = n11 = n10 = 0
        for d in ds:
            v = werte[d]["RSK"]
            vor = werte.get(d - dt.timedelta(days=1), {}).get("RSK")
            if v is None or vor is None:
                continue
            if vor < NASS:
                n01 += v >= NASS
                n00 += v < NASS
            else:
                n11 += v >= NASS
                n10 += v < NASS
        # Erhaltungsneigung der Temperatur: Autokorrelation der Abweichung vom Monatsmittel
        mt = mittel(tm)
        paare = [(werte[d - dt.timedelta(days=1)]["TMK"] - mt, werte[d]["TMK"] - mt) for d in ds
                 if werte[d]["TMK"] is not None and werte.get(d - dt.timedelta(days=1), {}).get("TMK") is not None]
        ac = None
        if len(paare) > 30:
            a = [p[0] for p in paare]
            b = [p[1] for p in paare]
            ma, mb = mittel(a), mittel(b)
            ac = sum((x - ma) * (y - mb) for x, y in paare) / math.sqrt(
                sum((x - ma) ** 2 for x in a) * sum((y - mb) ** 2 for y in b))
        tx_nass = [x["TXK"] for x in rec if x["TXK"] is not None and x["RSK"] is not None and x["RSK"] >= NASS]
        tx_tr = [x["TXK"] for x in rec if x["TXK"] is not None and x["RSK"] is not None and x["RSK"] < NASS]
        tn_nass = [x["TNK"] for x in rec if x["TNK"] is not None and x["RSK"] is not None and x["RSK"] >= NASS]
        tn_tr = [x["TNK"] for x in rec if x["TNK"] is not None and x["RSK"] is not None and x["RSK"] < NASS]
        shk = [x["SHK_TAG"] for x in rec if x["SHK_TAG"] is not None and x["SHK_TAG"] >= 1]
        sdk = [x["SDK"] for x in rec if x["SDK"] is not None]
        fx = [x["FX"] for x in rec if x["FX"] is not None]
        rsum = summe_monat(werte, jahre, m, "RSK")
        form, skala = gamma_thom(nass)
        tr = laengen["trocken"][m]
        na = laengen["nass"][m]
        eintrag = {
            "monat": m,
            "tmk": verteilung(tm), "tnk": verteilung(tn), "txk": verteilung(tx),
            "tmk_autokorrelation_lag1": r(ac, 3),
            "txk_nass_minus_trocken": r(mittel(tx_nass) - mittel(tx_tr), 2) if tx_nass and tx_tr else None,
            "tnk_nass_minus_trocken": r(mittel(tn_nass) - mittel(tn_tr), 2) if tn_nass and tn_tr else None,
            "niederschlag": {
                "monatssumme_mittel": r(mittel(rsum), 1), "monatssumme_sd": r(stabw(rsum), 1),
                "monatssumme_p10": r(quantil(rsum, .1), 1), "monatssumme_p90": r(quantil(rsum, .9), 1),
                "jahre": len(rsum),
                "anteil_nasse_tage": r(len(nass) / len(rr), 3) if rr else None,
                "anteil_tage_ab_0_1mm": r(sum(1 for v in rr if v >= 0.1) / len(rr), 3) if rr else None,
                "p_nass_nach_trocken": r(n01 / (n01 + n00), 3) if n01 + n00 else None,
                "p_nass_nach_nass": r(n11 / (n11 + n10), 3) if n11 + n10 else None,
                "menge_nasser_tag": {"mittel": r(mittel(nass), 1), "p50": r(quantil(nass, .5), 1),
                                     "p90": r(quantil(nass, .9), 1), "p99": r(quantil(nass, .99), 1),
                                     "max": r(max(nass), 1) if nass else None},
                "gamma_form": form, "gamma_skala_mm": skala,
                "tage_ab_10mm": kenn_monat(werte, jahre, m, "RSK", lambda v: v >= 10)[0],
                "tage_ab_20mm": kenn_monat(werte, jahre, m, "RSK", lambda v: v >= 20)[0],
                "trockenperiode": {"mittel": r(mittel(tr), 1), "p90": r(quantil(tr, .9), 0),
                                   "max": max(tr) if tr else None,
                                   "je_jahr_ab_11_tage": r(sum(1 for x in tr if x >= 11) / len(rsum), 2) if rsum else None,
                                   "je_jahr_ab_21_tage": r(sum(1 for x in tr if x >= 21) / len(rsum), 2) if rsum else None},
                "nassperiode": {"mittel": r(mittel(na), 1), "p90": r(quantil(na, .9), 0),
                                "max": max(na) if na else None},
            },
            "kenntage": {
                "nasse_tage": kenn_monat(werte, jahre, m, "RSK", lambda v: v >= NASS)[0],
                "frosttage": kenn_monat(werte, jahre, m, "TNK", lambda v: v < 0)[0],
                "eistage": kenn_monat(werte, jahre, m, "TXK", lambda v: v < 0)[0],
                "sommertage": kenn_monat(werte, jahre, m, "TXK", lambda v: v >= 25)[0],
                "heisse_tage": kenn_monat(werte, jahre, m, "TXK", lambda v: v >= 30)[0],
                "bodenfrosttage_5cm": kenn_monat(werte, jahre, m, "TGK", lambda v: v < 0)[0],
                "schneedecke_ab_1cm": kenn_monat(werte, jahre, m, "SHK_TAG", lambda v: v >= 1)[0],
                "schneedecke_ab_10cm": kenn_monat(werte, jahre, m, "SHK_TAG", lambda v: v >= 10)[0],
                "schneedecke_ab_30cm": kenn_monat(werte, jahre, m, "SHK_TAG", lambda v: v >= 30)[0],
            },
            "schneehoehe_an_schneetagen": {"mittel": r(mittel(shk), 0), "p90": r(quantil(shk, .9), 0),
                                           "max": max(shk) if shk else None},
            "sonnenschein_h_je_tag": {"mittel": r(mittel(sdk), 2), "p10": r(quantil(sdk, .1), 1),
                                      "p90": r(quantil(sdk, .9), 1), "n": len(sdk)},
            "boeen": {"max_m_s": max(fx) if fx else None, "n_tage": len(fx)},
        }
        for s in BOEEN:
            wert, nj = kenn_monat(werte, jahre, m, "FX", lambda v, s=s: v >= s)
            eintrag["boeen"][f"tage_ab_{s}".replace(".", "_")] = wert
            eintrag["boeen"]["jahre"] = nj
        monate.append(eintrag)
    # Jahreswerte zur Kontrolle gegen die amtlichen Normalwerte
    jahr = {}
    for name, sch, bed in [("frosttage", "TNK", lambda v: v < 0), ("eistage", "TXK", lambda v: v < 0),
                           ("sommertage", "TXK", lambda v: v >= 25), ("heisse_tage", "TXK", lambda v: v >= 30),
                           ("nasse_tage", "RSK", lambda v: v >= NASS),
                           ("schneedecke_ab_1cm", "SHK_TAG", lambda v: v >= 1),
                           ("boeen_ab_17_2", "FX", lambda v: v >= 17.2), ("boeen_ab_24_5", "FX", lambda v: v >= 24.5)]:
        werte_m = [kenn_monat(werte, jahre, m, sch, bed) for m in range(1, 13)]
        jahr[name] = r(sum(w[0] for w in werte_m), 1) if all(w[0] is not None for w in werte_m) else None
    jahr["temperatur_mittel"] = r(mittel([x["tmk"]["mittel"] for x in monate]), 2)
    jahr["niederschlag_mm"] = r(sum(x["niederschlag"]["monatssumme_mittel"] for x in monate), 0)
    jahr["sonnenschein_h"] = r(sum(x["sonnenschein_h_je_tag"]["mittel"] * tage(2001, x["monat"]) for x in monate), 0) \
        if all(x["sonnenschein_h_je_tag"]["mittel"] is not None for x in monate) else None
    # längste Hitzewelle (Folge von Tagen TXK >= 30) und längste Trockenperiode April–September
    hitze, trocken_vs = [], []
    for j in jahre:
        lauf = best = 0
        lt = bt = 0
        n_vs = (dt.date(j, 10, 1) - dt.date(j, 4, 1)).days
        sommer = [werte.get(dt.date(j, 4, 1) + dt.timedelta(days=i), {}) for i in range(n_vs)]
        if sum(1 for x in sommer if x.get("RSK") is not None and x.get("TXK") is not None) < 0.95 * n_vs:
            continue  # unvollständiges Sommerhalbjahr
        for i in range(n_vs):
            d = dt.date(j, 4, 1) + dt.timedelta(days=i)
            v = werte.get(d, {}).get("TXK")
            lauf = lauf + 1 if v is not None and v >= 30 else 0
            best = max(best, lauf)
            w = werte.get(d, {}).get("RSK")
            lt = lt + 1 if w is not None and w < NASS else 0
            bt = max(bt, lt)
        hitze.append(best)
        trocken_vs.append(bt)
    jahr["laengste_hitzeperiode_tage"] = {"mittel": r(mittel(hitze), 1), "max": max(hitze) if hitze else None,
                                          "jahre": len(hitze)}
    jahr["laengste_trockenperiode_apr_sep_tage"] = {"mittel": r(mittel(trocken_vs), 1),
                                                    "p90": r(quantil(trocken_vs, .9), 0),
                                                    "max": max(trocken_vs) if trocken_vs else None}
    # Spätfrosttage wie bei Traiser u. a. (Tagesminimum <= 0 °C vom 21.03. bis 31.07.)
    spaet = []
    for j in jahre:
        ds = [dt.date(j, 3, 21) + dt.timedelta(days=i) for i in range((dt.date(j, 8, 1) - dt.date(j, 3, 21)).days)]
        vs = [werte[d]["TNK"] for d in ds if d in werte and werte[d]["TNK"] is not None]
        if len(vs) >= 0.95 * len(ds):
            spaet.append(sum(1 for v in vs if v <= 0))
    jahr["spaetfrosttage_21_3_bis_31_7"] = {"mittel": r(mittel(spaet), 1), "p90": r(quantil(spaet, .9), 0),
                                            "jahre": len(spaet)}
    frost = {"luft_2m_unter_0": frosttermine(werte, jahre, "TNK", 0.0),
             "luft_2m_unter_minus2": frosttermine(werte, jahre, "TNK", -2.0),
             "boden_5cm_unter_0": frosttermine(werte, jahre, "TGK", 0.0)}
    return {"monate": monate, "jahr": jahr, "frosttermine": frost,
            "gueltige_tage": {k: sum(1 for d in tage_p if werte[d][k] is not None) for k in SPALTEN},
            "tage_im_zeitraum": (dt.date(j1, 12, 31) - dt.date(j0, 1, 1)).days + 1}


KURZ = {198: "artern", 1270: "erfurt", 3231: "meiningen", 3034: "lobenstein", 2618: "inselsberg",
        3513: "neuhaus", 4501: "schmuecke"}
QUELLE = "dwd-2026-tageswerte-kl-thueringen"
MONATSGROESSEN = [
    # (Schlüssel, Bezeichnung, Einheit, Abruf aus dem Monatsobjekt)
    ("tmk", "Tagesmitteltemperatur, Mittel", "°C", lambda m: m["tmk"]["mittel"]),
    ("tmk-sd", "Tagesmitteltemperatur, Standardabweichung der Tageswerte", "K", lambda m: m["tmk"]["sd"]),
    ("tnk", "Tagesminimum der Lufttemperatur (2 m), Mittel", "°C", lambda m: m["tnk"]["mittel"]),
    ("tnk-sd", "Tagesminimum der Lufttemperatur, Standardabweichung der Tageswerte", "K", lambda m: m["tnk"]["sd"]),
    ("txk-sd", "Tagesmaximum der Lufttemperatur, Standardabweichung der Tageswerte", "K", lambda m: m["txk"]["sd"]),
    ("txk", "Tagesmaximum der Lufttemperatur (2 m), Mittel", "°C", lambda m: m["txk"]["mittel"]),
    ("tmk-ac1", "Autokorrelation (1 Tag) der Abweichung des Tagesmittels vom Monatsmittel", "1",
     lambda m: m["tmk_autokorrelation_lag1"]),
    ("txk-nass", "Unterschied des Tagesmaximums nasser gegenüber trockener Tage", "K", lambda m: m["txk_nass_minus_trocken"]),
    ("rr-summe", "Monatssumme des Niederschlags, Mittel", "mm", lambda m: m["niederschlag"]["monatssumme_mittel"]),
    ("rr-summe-sd", "Monatssumme des Niederschlags, Standardabweichung zwischen den Jahren", "mm",
     lambda m: m["niederschlag"]["monatssumme_sd"]),
    ("p-nass", "Anteil nasser Tage (Niederschlag ab 1,0 mm)", "1", lambda m: m["niederschlag"]["anteil_nasse_tage"]),
    ("p01", "Wahrscheinlichkeit nasser Tag nach trockenem Tag (Schwelle 1,0 mm)", "1",
     lambda m: m["niederschlag"]["p_nass_nach_trocken"]),
    ("p11", "Wahrscheinlichkeit nasser Tag nach nassem Tag (Schwelle 1,0 mm)", "1",
     lambda m: m["niederschlag"]["p_nass_nach_nass"]),
    ("gamma-form", "Formparameter der Gammaverteilung der Tagesmengen nasser Tage (Schätzer nach Thom)", "1",
     lambda m: m["niederschlag"]["gamma_form"]),
    ("gamma-skala", "Skalenparameter der Gammaverteilung der Tagesmengen nasser Tage (Schätzer nach Thom)", "mm",
     lambda m: m["niederschlag"]["gamma_skala_mm"]),
    ("rr-p99", "99. Perzentil der Tagesmenge an nassen Tagen", "mm", lambda m: m["niederschlag"]["menge_nasser_tag"]["p99"]),
    ("trocken-mittel", "Mittlere Länge der Trockenperioden (Tage unter 1,0 mm), nach Beginnmonat", "Tage",
     lambda m: m["niederschlag"]["trockenperiode"]["mittel"]),
    ("frosttage", "Frosttage (Minimum unter 0 °C)", "Tage/Monat", lambda m: m["kenntage"]["frosttage"]),
    ("eistage", "Eistage (Maximum unter 0 °C)", "Tage/Monat", lambda m: m["kenntage"]["eistage"]),
    ("sommertage", "Sommertage (Maximum ab 25 °C)", "Tage/Monat", lambda m: m["kenntage"]["sommertage"]),
    ("heisse-tage", "Heiße Tage (Maximum ab 30 °C)", "Tage/Monat", lambda m: m["kenntage"]["heisse_tage"]),
    ("bodenfrost", "Tage mit Frost am Erdboden (Minimum in 5 cm Höhe unter 0 °C)", "Tage/Monat",
     lambda m: m["kenntage"]["bodenfrosttage_5cm"]),
    ("schnee1", "Schneedeckentage (Schneehöhe ab 1 cm)", "Tage/Monat", lambda m: m["kenntage"]["schneedecke_ab_1cm"]),
    ("schnee30", "Tage mit Schneehöhe ab 30 cm", "Tage/Monat", lambda m: m["kenntage"]["schneedecke_ab_30cm"]),
    ("sonne", "Sonnenscheindauer, Tagesmittel", "h/Tag", lambda m: m["sonnenschein_h_je_tag"]["mittel"]),
    ("boe8", "Tage mit Spitzenböe ab 17,2 m/s (Beaufort 8)", "Tage/Monat", lambda m: m["boeen"].get("tage_ab_17_2")),
    ("boe10", "Tage mit Spitzenböe ab 24,5 m/s (Beaufort 10)", "Tage/Monat", lambda m: m["boeen"].get("tage_ab_24_5")),
]


def kennzahlen(aus):
    """Kennzahlen im Format von wissen/zahlen/ (Monatsreihen als Feld `reihe` [Monat, Wert])."""
    liste = []
    for sid, st in aus["stationen"].items():
        kurz = KURZ.get(int(sid), sid)
        for per, x in st["perioden"].items():
            j0, j1 = PERIODEN[per]
            n_tage = x["tage_im_zeitraum"]
            geltung = f"Thüringen, Station {st['name']} ({st['hoehe_m']:.0f} m, {st['lage']})"
            for schl, groesse, einheit, f in MONATSGROESSEN:
                reihe = [[m["monat"], f(m)] for m in x["monate"]]
                if any(v is None for _, v in reihe):
                    continue
                spalte = {"tmk": "TMK", "tmk-sd": "TMK", "tnk": "TNK", "txk": "TXK", "tnk-sd": "TNK", "txk-sd": "TXK", "tmk-ac1": "TMK",
                          "txk-nass": "TXK, RSK", "sonne": "SDK", "boe8": "FX", "boe10": "FX",
                          "frosttage": "TNK", "eistage": "TXK", "sommertage": "TXK", "heisse-tage": "TXK",
                          "bodenfrost": "TGK", "schnee1": "SHK_TAG", "schnee30": "SHK_TAG"}.get(schl, "RSK")
                gueltig = max(x["gueltige_tage"][s.strip()] for s in spalte.split(","))
                wert = reihe[0][1]
                if einheit.startswith("Tage/Monat"):
                    wert = round(sum(v for _, v in reihe), 1)
                    einheit_k = "Tage/Jahr (Summe der Monatsreihe)"
                elif schl in ("rr-summe",):
                    wert = round(sum(v for _, v in reihe), 0)
                    einheit_k = "mm/Jahr (Summe der Monatsreihe)"
                else:
                    wert = round(sum(v for _, v in reihe) / 12, 3)
                    einheit_k = einheit + " (Mittel der Monatswerte)"
                liste.append({
                    "id": f"tw-{kurz}-{j0}-{j1}-{schl}",
                    "groesse": f"{groesse}, Monatsreihe {per}",
                    "wert": wert,
                    "einheit": einheit_k,
                    "reihe": reihe,
                    "reihe_einheit": einheit + " je Kalendermonat (x = Monat 1–12)",
                    "bezugsjahr": per,
                    "geltung": geltung,
                    "quelle": QUELLE,
                    "fundstelle": f"Tageswerte KL, Station {sid}, Spalte {spalte}; eigene Auswertung mit "
                                  f"werkzeuge/tageswetter_dwd.py",
                    "status": "belegt",
                    "anmerkung": f"Eigene Auswertung; gültige Tage {gueltig} von {n_tage}."
                                 + (" Bezugszeitraum lückenhaft, nur eingeschränkt vergleichbar."
                                    if gueltig < 0.9 * n_tage else ""),
                })
            for art, text in [("luft_2m_unter_0", "Lufttemperatur 2 m unter 0 °C"),
                              ("luft_2m_unter_minus2", "Lufttemperatur 2 m unter −2 °C"),
                              ("boden_5cm_unter_0", "Temperatur 5 cm über dem Erdboden unter 0 °C")]:
                ft = x["frosttermine"][art]
                for wann, wort in (("letzter", "Letzter Frosttag im Frühjahr"), ("erster", "Erster Frosttag im Herbst")):
                    z = ft[wann]
                    if not z["n"]:
                        continue
                    liste.append({
                        "id": f"tw-{kurz}-{j0}-{j1}-{wann}-{art.replace('_', '-')}",
                        "groesse": f"{wort} ({text}), Median; Spanne 10.–90. Perzentil, {per}",
                        "wert": z["median_tag"],
                        "spanne": [z["p10_tag"], z["p90_tag"]],
                        "einheit": "Tag des Jahres (1 = 1. Januar)",
                        "bezugsjahr": per,
                        "geltung": geltung,
                        "quelle": QUELLE,
                        "fundstelle": f"Tageswerte KL, Station {sid}, Spalte {'TGK' if 'boden' in art else 'TNK'}; "
                                      f"eigene Auswertung mit werkzeuge/tageswetter_dwd.py",
                        "status": "belegt",
                        "anmerkung": f"Eigene Auswertung; Median {z['median']}, 10.–90. Perzentil {z['p10']}–{z['p90']}, frühestens {z['frueh']}, "
                                     f"spätestens {z['spaet']}; {z['n']} Jahre."
                                     + (" Weniger als 25 Jahre, eingeschränkt vergleichbar." if z["n"] < 25 else ""),
                    })
            j = x["jahr"]
            sp = j["spaetfrosttage_21_3_bis_31_7"]
            if sp["mittel"] is not None:
                liste.append({
                    "id": f"tw-{kurz}-{j0}-{j1}-spaetfrosttage", "groesse": "Spätfrosttage (Tagesminimum der "
                    f"Lufttemperatur höchstens 0 °C vom 21. März bis 31. Juli), Mittel der Jahre; Spanne bis 90. Perzentil, {per}",
                    "wert": sp["mittel"], "spanne": [sp["mittel"], sp["p90"]], "einheit": "Tage/Jahr",
                    "bezugsjahr": per, "geltung": geltung, "quelle": QUELLE,
                    "fundstelle": f"Tageswerte KL, Station {sid}, Spalte TNK; eigene Auswertung mit werkzeuge/tageswetter_dwd.py",
                    "status": "belegt",
                    "anmerkung": f"Eigene Auswertung, Abgrenzung wie bei traiser-2026-klimawandel-bwi-standorte; {sp['jahre']} Jahre."
                                 + (" Weniger als 25 Jahre, eingeschränkt vergleichbar." if sp["jahre"] < 25 else "")})
            for schl, groesse, wert, einheit in [
                    ("laengste-trockenperiode", "Längste Folge von Tagen unter 1,0 mm Niederschlag im Sommerhalbjahr "
                     "(April–September), Mittel der Jahre; Spanne Mittel bis Höchstwert",
                     j["laengste_trockenperiode_apr_sep_tage"]["mittel"], "Tage"),
                    ("laengste-hitzeperiode", "Längste Folge heißer Tage (Maximum ab 30 °C) im Sommerhalbjahr, "
                     "Mittel der Jahre; Spanne Mittel bis Höchstwert", j["laengste_hitzeperiode_tage"]["mittel"], "Tage")]:
                hoechst = (j["laengste_trockenperiode_apr_sep_tage"] if "trocken" in schl else j["laengste_hitzeperiode_tage"])["max"]
                if wert is None:
                    continue
                liste.append({
                    "id": f"tw-{kurz}-{j0}-{j1}-{schl}", "groesse": f"{groesse}, {per}", "wert": wert,
                    "spanne": [wert, hoechst], "einheit": einheit, "bezugsjahr": per, "geltung": geltung,
                    "quelle": QUELLE, "fundstelle": f"Tageswerte KL, Station {sid}, Spalten RSK, TXK; eigene Auswertung "
                    "mit werkzeuge/tageswetter_dwd.py", "status": "belegt",
                    "anmerkung": "Eigene Auswertung; nur Jahre mit mindestens 95 % gültigen Tagen April–September."})
    return liste


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--cache", required=True, help="Zwischenverzeichnis für die Rohdaten (nicht im Repository)")
    ap.add_argument("--aus", required=True, help="Ausgabedatei (JSON)")
    ap.add_argument("--stationen", default=",".join(str(s) for s in STATIONEN))
    ap.add_argument("--kennzahlen", help="zusätzlich Kennzahlen im Format von wissen/zahlen/ schreiben")
    ap.add_argument("--offline", action="store_true", help="nichts laden, nur vorhandene Rohdaten nutzen")
    a = ap.parse_args()
    aus = {"hinweis": "Eigene Auswertung von DWD-Tageswerten (CDC, daily/kl/historical, CC BY 4.0, "
                      "Quelle: Deutscher Wetterdienst). Schwellen siehe Kopf des Skripts.",
           "nasser_tag_ab_mm": NASS, "stationen": {}}
    for sid in [int(s) for s in a.stationen.split(",")]:
        werte, hoehe = lade(sid, a.cache, a.offline)
        name, lage = STATIONEN.get(sid, (str(sid), ""))
        st = {"name": name, "lage": lage, "hoehe_m": hoehe, "perioden": {}}
        for pname, (j0, j1) in PERIODEN.items():
            st["perioden"][pname] = auswerten(werte, j0, j1)
        aus["stationen"][str(sid)] = st
        print(f"{sid} {name}: fertig", file=sys.stderr)
    Path(a.aus).write_text(json.dumps(aus, ensure_ascii=False, indent=1), encoding="utf-8")
    if a.kennzahlen:
        text = json.dumps(kennzahlen(aus), ensure_ascii=False, indent=2)
        text = re.sub(r"\[\s+(-?[\d.]+),\s+(-?[\d.]+|null)\s+\]", r"[\1, \2]", text)
        text = re.sub(r"\[\n\s+(\[\d+, [^\]]+\],?\n\s+)+\]",
                      lambda m: "[" + ", ".join(re.findall(r"\[\d+, [^\]]+\]", m.group(0))) + "]", text)
        Path(a.kennzahlen).write_text(text + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
