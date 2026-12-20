#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Tom Bombadil
"""Stand 3 der Kernkalibrierung (Aufruf über kalibriere_kern.py --exploratorien ORDNER --stand3).

Ergänzt die Koeffizienten von Stand 2 um:
  1. Verjüngungsschicht in wirklichen Pflanzen je ha (ab 0,1 m Höhe): Ansamung, Höhenzuwachs über 3 m
     und Lichtuntergrenze gemeinsam an zwei Thüringer Zielen kalibriert (Einwuchs je Fläche der
     Exploratorien, Pflanzen über 3 m im Buchenplenterwald), Selbstausdünnung der Schicht als Sicherung.
  2. Lichtkoeffizienten je Art (gemessene Werte unter Nadelholz) und Restlicht-Untergrenze.
  3. Sterben: stetiges Dichtesterben der Unterschicht (statt harter Grenze), Alterssterben dicker
     Buchen, Zuwachs stark unterdrückter Bäume (an BWI-Daten).
  5. Höhenfortschreibung: Korrekturfaktor je Art und Kurvenhöhe an wiederholt gemessenen BWI-Höhen.

Alle Formen sind eigene Formen; fremde Werte gehen nur als einzelne Kennzahlen (Kennung) ein.
Nur Standardbibliothek; deterministisch (sortierte Schleifen, keine Zufallszahlen).
"""
import math
from collections import defaultdict

# ---------------------------------------------------------------------------------------------
# 1./2. Licht und Verjüngungsschicht
# ---------------------------------------------------------------------------------------------

LICHT_KENNUNG = {
    "buche": "vm-licht-grundflaeche-koeff-buche",
    "eiche": "vm-licht-grundflaeche-koeff-eiche",
    "alh": "vm-licht-grundflaeche-koeff-eiche",
    "kiefer": "vm-licht-grundflaeche-koeff-kiefer",
    "aln": "vm-licht-grundflaeche-koeff-kiefer",
    "fichte": "slp-sonohat-b-fichte",
    "douglasie": "slp-sonohat-b-douglasie",
    "laerche": "slp-sonohat-b-laerche",
    "tanne": "vm-licht-grundflaeche-koeff-buche",
}
LICHT_SPIELANNAHMEN = {
    "tanne": "wie Buche (schattenertragende, dichte Krone; kein Messwert in der Wissensbasis)",
    "alh": "wie Eiche (Edellaubholz, kein eigener Messwert)",
    "aln": "wie Kiefer (lichte Kronen von Birke, Erle, Aspe; kein eigener Messwert)",
}
UNTERGRENZE_ARTEN = ("buche", "eiche", "alh", "aln")  # Restlicht-Untergrenze nur unter Laubholz (Beleg: Buchenurwald)
H_SCHWELLE = 9.0
GRENZE_HOCH_M = 3.0  # ab dieser Klassenuntergrenze wirkt der Höhenzuwachsfaktor


def licht_c_stand3(kz):
    c = {a: kz[k]["wert"] for a, k in sorted(LICHT_KENNUNG.items())}
    return c


def licht(G, c, lmin):
    return max(lmin, 100.0 * math.exp(-c * G))


def _wachstum(p, art, L, h):
    lz = p["ligot"][p["ligot_zuordnung"][art]]
    return lz["b"] * math.sqrt(h * 100) / (1 + math.exp(1 - L / lz["c"])) / 100.0


def _sterben(p, art, L):
    m_s = p["schattensterben_je_jahr"][p["schattensterben_zuordnung"][art]]
    komp = p["kompensation_licht_prozent"][p["kompensation_zuordnung"][art]]
    voll = p["licht_volle_ueberlebensrate_prozent"]
    m0 = p["sterben_bei_vollem_licht_je_jahr"]
    if L <= komp:
        return min(0.5, m_s * komp / max(L, komp / 2))
    if L >= voll:
        return m0
    return m_s + (m0 - m_s) * (L - komp) / (voll - komp)


def schicht_gleichgewicht(p, art, L, f):
    """Gleichgewicht je Einheit Ansamung (wie im Kern): Pflanzen je Klasse und Durchlass (Anteil, der
    die Derbholzschwelle erreicht). f = Faktor auf den Höhenzuwachs ab 3 m."""
    zufluss, n = 1.0, []
    for lo, hi in p["hoehenklassen_m"]:
        hi = H_SCHWELLE if hi is None else hi
        iH = _wachstum(p, art, L, (lo + hi) / 2) * (f if lo >= GRENZE_HOCH_M else 1.0)
        auf = min(1.0, iH / (hi - lo))
        s = 1 - _sterben(p, art, L)
        nk = zufluss / (1 - s * (1 - auf))
        n.append(nk)
        zufluss = nk * s * auf
    return n, zufluss


def _ansamung_expl(p, zeilen, c_buche, lmin, f):
    d = [schicht_gleichgewicht(p, "buche", licht(z["G"], c_buche, lmin), f)[1] for z in zeilen]
    A = sum(z["rate_buche"] * z["t"] for z in zeilen) / sum(di * z["t"] for di, z in zip(d, zeilen))
    return A, d


def _devianz(zeilen, mu):
    s = 0.0
    for z, m in zip(zeilen, mu):
        y = z["rate_buche"]
        s += 2 * z["t"] * ((y * math.log(y / m) if y > 0 else 0.0) - (y - m))
    return s


def kalibriere_schicht(p, kz, expl_einwuchs, bwi, c_art, anteil_mittel, mix):
    """Gemeinsame Kalibrierung von Lichtuntergrenze L_min, Höhenzuwachsfaktor über 3 m (f) und
    Ansamung (wirkliche Pflanzen je ha und Jahr, die 0,1 m erreichen).

    Ziel 1 (Fluss): Einwuchs der Buche über 7 cm je Hainich-Fläche der Exploratorien (Buchenanteil
    >= 70 %, G >= 15 m²/ha); Ansamung als Verhältnisschätzer, L_min über die Poisson-Devianz der
    Flächen (Raster im belegten Bereich vm-licht-tiefschatten-urwald).
    Ziel 2 (Bestand): Pflanzen über 3 m im Thüringer Buchenplenterwald (verjuengung-buchenplenterwald-th)
    bei der Ziel-Grundfläche (grundflaeche-buchenplenterwald-ziel-th, Mitte), Buche rein.
    Danach Ansamung für das BWI-Mittel (gleicher mittlerer Einwuchs wie bisher)."""
    zeilen = [z for z in expl_einwuchs["zeilen_modell"] if z["anteil_buche"] >= 0.7]
    n3_ziel = kz["verjuengung-buchenplenterwald-th"]["wert"]
    g_hm = sum(kz["grundflaeche-buchenplenterwald-ziel-th"]["spanne"]) / 2
    lmin_spanne = kz["vm-licht-tiefschatten-urwald"]["spanne"]
    c_b = c_art["buche"]

    def n3(lmin, f):
        A, _ = _ansamung_expl(p, zeilen, c_b, lmin, f)
        n, _ = schicht_gleichgewicht(p, "buche", licht(g_hm, c_b, lmin), f)
        return A * sum(nk for (lo, _), nk in zip(p["hoehenklassen_m"], n) if lo >= GRENZE_HOCH_M)

    def loese_f(lmin):
        if n3(lmin, 1.0) >= n3_ziel:
            return 1.0
        lo, hi = 0.01, 1.0
        for _ in range(80):
            mi = (lo + hi) / 2
            if n3(lmin, mi) > n3_ziel:
                lo = mi
            else:
                hi = mi
        return (lo + hi) / 2

    raster = []
    schritte = int(round((lmin_spanne[1] - lmin_spanne[0]) / 0.1))
    for i in range(schritte + 1):
        lmin = round(lmin_spanne[0] + 0.1 * i, 2)
        f = loese_f(lmin)
        A, d = _ansamung_expl(p, zeilen, c_b, lmin, f)
        raster.append({"l_min": lmin, "f_ueber_3m": f, "ansamung": A, "devianz": _devianz(zeilen, [A * x for x in d])})
    # Vergleich ohne Untergrenze (nur Befund)
    f0 = loese_f(0.0)
    A0, d0 = _ansamung_expl(p, zeilen, c_b, 0.0, f0)
    ohne = {"l_min": 0.0, "f_ueber_3m": f0, "ansamung": A0, "devianz": _devianz(zeilen, [A0 * x for x in d0])}
    best = min(raster, key=lambda r: (r["devianz"], r["l_min"]))
    lmin, f, A = best["l_min"], best["f_ueber_3m"], best["ansamung"]
    _, d = _ansamung_expl(p, zeilen, c_b, lmin, f)
    klassen = []
    for lo, hi in ((15, 25), (25, 30), (30, 35), (35, 100)):
        k = [(z, di) for z, di in zip(zeilen, d) if lo <= z["G"] < hi]
        if k:
            klassen.append({"g_m2_ha": [lo, hi], "flaechen": len(k),
                            "einwuchs_buche_beob": sum(z["rate_buche"] for z, _ in k) / len(k),
                            "einwuchs_buche_vorh": A * sum(di for _, di in k) / len(k),
                            "licht_prozent_mittel": sum(licht(z["G"], c_b, lmin) for z, _ in k) / len(k)})
    n_hm, _ = schicht_gleichgewicht(p, "buche", licht(g_hm, c_b, lmin), f)

    # BWI: Ansamung als Verhältnisschätzer über alle Thüringer Traktecken (Licht und Artenmischung je
    # Traktecke), so dass der mittlere vorhergesagte Einwuchs dem mittleren beobachteten gleicht
    c_mix = sum(c_art[a] * anteil_mittel[a] for a in sorted(anteil_mittel))
    alpha, hq = mix["alpha_oertlich"], mix["hintergrund_q"]

    def durchlass_ecke(anteile, G):
        summe = sum(anteile.values())
        c = sum(c_art[b] * pz for b, pz in sorted(anteile.items())) / summe if summe > 0 else c_mix
        laub = sum(pz for b, pz in anteile.items() if b in UNTERGRENZE_ARTEN) / summe if summe > 0 else 1.0
        L = licht(G, c, lmin * laub)
        return sum((alpha * (anteile.get(a, 0.0) / summe if summe > 0 else 0.0) + (1 - alpha if summe > 0 else 1.0) * hq[a])
                   * schicht_gleichgewicht(p, a, L, f)[1] for a in sorted(hq))
    d_ecken = [durchlass_ecke(z["anteile"], z["G"]) for z in bwi["zeilen"]]
    A_bwi = sum(z["rate"] * z["t"] for z in bwi["zeilen"]) / sum(d * z["t"] for d, z in zip(d_ecken, bwi["zeilen"]))
    L_kal = licht(bwi["g_mittel"], c_mix, lmin)
    q = {a: alpha * anteil_mittel.get(a, 0.0) + (1 - alpha) * hq[a] for a in sorted(hq)}

    def fluss(G):
        L = licht(G, c_mix, lmin)
        return L, A_bwi * sum(q[a] * schicht_gleichgewicht(p, a, L, f)[1] for a in sorted(q))
    durchlass = fluss(bwi["g_mittel"])[1] / A_bwi
    vergleich = [{"g_m2_ha": G, "licht_prozent": fluss(G)[0], "verjuengungsschicht_gleichgewicht": fluss(G)[1],
                  "bwi_modell_G": math.exp(bwi["bG"][0] + bwi["bG"][1] * G / 10)} for G in (5, 10, 15, 20, 25, 30, 35, 40)]
    nach_g = []
    for lo, hi in ((0, 12), (12, 20), (20, 28), (28, 36), (36, 200)):
        sel = [(z, d) for z, d in zip(bwi["zeilen"], d_ecken) if lo <= z["G"] < hi]
        if sel:
            nach_g.append({"g_klasse": [lo, hi], "traktecken": len(sel),
                           "einwuchs_beob": sum(z["rate"] for z, _ in sel) / len(sel),
                           "verjuengungsschicht_vorh": A_bwi * sum(d for _, d in sel) / len(sel)})
    # Selbstausdünnung (Sicherung): N_max(h) = N0 · (h / h0)^(-e), zwei Stützpunkte aus der Wissensbasis
    n0 = kz["waldbau-eichensaemlinge-ansamung-bw"]["wert"]
    n8 = kz["waldbau-eichen-ende-ruhephase-bw"]["wert"]
    h0, h8 = 0.1, 8.0
    expo = math.log(n0 / n8) / math.log(h8 / h0)
    return {
        "licht_untergrenze_prozent": lmin,
        "hoehenzuwachs_faktor_ueber_3m": f,
        "ansamung_buchen_dauerwald": A,
        "ansamung_bwi": A_bwi,
        "kalibrierung": {
            "verfahren": "L_min auf dem Raster 0,1 % im belegten Bereich vm-licht-tiefschatten-urwald; je L_min wird f so "
                         "gelöst, dass der Gleichgewichtsbestand über 3 m bei der Ziel-Grundfläche die Kennzahl "
                         "verjuengung-buchenplenterwald-th trifft, die Ansamung als Verhältnisschätzer am "
                         "Exploratorien-Einwuchs; gewählt wird die kleinste Poisson-Devianz der Flächen",
            "ziel_pflanzen_ueber_3m": n3_ziel, "g_ziel_m2_ha": g_hm, "flaechen_exploratorien": len(zeilen),
            "raster": raster, "ohne_untergrenze": ohne,
            "exploratorien_nach_g": klassen,
            "buchenplenterwald_gleichgewicht_je_klasse": [A * x for x in n_hm],
            "buchenplenterwald_licht_prozent": licht(g_hm, c_b, lmin),
            "bwi": {"verfahren": "Verhältnisschätzer über alle Thüringer Traktecken beider Perioden (Gewicht Periodenlänge), "
                               "Licht und Artenmischung der Ansamung je Traktecke",
                    "einwuchs_beob_mittel": sum(z["rate"] for z in bwi["zeilen"]) / len(bwi["zeilen"]),
                    "einwuchs_vorh_mittel": A_bwi * sum(d_ecken) / len(d_ecken), "traktecken": len(bwi["zeilen"]),
                    "ziel_einwuchs": bwi["ziel"], "g_mittel": bwi["g_mittel"], "c_mischung": c_mix, "licht_prozent": L_kal,
                    "durchlass_gewichtet": durchlass, "vergleich_gleichgewicht_bwi": vergleich, "nach_g_klasse": nach_g},
        },
        "selbstduennung": {"n_max_bei_h0": n0, "h0_m": h0, "exponent": expo,
                           "form": "N_max(h) = n_max_bei_h0 · (h/h0)^(-exponent); Belegung D = Summe über Arten und Klassen "
                                   "n/N_max(Klassenmitte); bei D > 1 überleben alle Pflanzen der Schicht zusätzlich mit 1/D",
                           "kennzahlen": ["waldbau-eichensaemlinge-ansamung-bw", "waldbau-eichen-ende-ruhephase-bw"],
                           "spielannahme": "Stützpunkte Eiche (Sämlinge nach Ansamung bei 0,1 m, Ende der Ruhephase bei "
                                           "8 m Oberhöhe) für alle Arten; nur Sicherung gegen unmögliche Dichten"},
    }


# ---------------------------------------------------------------------------------------------
# 3a. Dichtesterben der Unterschicht
# ---------------------------------------------------------------------------------------------

GMAX_ZUORDNUNG = {"buche": "buche", "alh": "buche", "aln": "buche", "tanne": "fichte", "fichte": "fichte",
                  "douglasie": "douglasie", "kiefer": "kiefer", "laerche": "kiefer", "eiche": "eiche"}


def _gmax(kz, art, ho):
    e = kz[f"vm-gmax-{GMAX_ZUORDNUNG[art]}"]
    lo, hi = e["spanne"][0], e["wert"]
    t = min(1.0, max(0.0, (ho - 20.0) / 10.0))
    return lo + t * (hi - lo)


def _ig(zuwachs, art, d, bal, G, unterdrueckt=None):
    z = zuwachs[art]
    x = {"konstante": 1.0, "ln_bhd": math.log(d), "bhd2": d * d, "bal": bal, "g": G, "bonitaet": 0.0,
         "submontan": 0.0, "montan": 0.0, "periode_2012_2022": 0.0, "ln_rel_bhd": 0.0,
         "bal_je_ln_bhd": bal / math.log(d + 1)}
    eta = sum(z["b"][n] * x[n] for n in z["variablen"])
    if unterdrueckt and unterdrueckt.get(art):
        eta += unterdrueckt[art] * unterdrueckung(d, bal, G)
    return math.exp(min(8.0, eta))


def unterdrueckung(d, bal, G):
    """Maß der starken Unterdrückung: u = max(0, (BAL/G - 0,7)/0,3) · 7/BHD (0 bei herrschenden und
    dicken Bäumen, 1 beim dünnsten Baum an der Derbholzschwelle unter vollem Schirm)."""
    if G <= 0:
        return 0.0
    return max(0.0, (bal / G - 0.7) / 0.3) * 7.0 / d


def kalibriere_dichtesterben(ex, ordner, mort, zuwachs, unterdrueckt, kz, ho_annahme=30.0, sicherung=1.1):
    """lambda_dichte = lambda_max · s · exp(q · (G/G_max - 1)), s = BAL/G (relative Stellung).

    lambda_max: Gleichgewicht an der Dichtegrenze – für jede ungenutzte Hainich-Fläche der Exploratorien
    wird der Bestand bei gleicher Struktur auf G = G_max verdichtet (Stammzahlen × G_max/G); lambda_max
    ist der Wert, bei dem das Dichtesterben den Netto-Grundflächenzuwachs (Zuwachs nach Kernmodell minus
    BWI-Grundsterblichkeit) genau aufzehrt; Mittel der Flächen.
    q: Maximum-Likelihood an den beobachteten Toten derselben Flächen (Raster 0,5), BWI-Grundsterblichkeit
    als fester Summand. G_max je Fläche aus den Grundflächenanteilen bei Oberhöhe ho_annahme."""
    tab, _ = ex.lade(ordner)
    baeume, flaechen = ex.verknuepfe_12(tab)
    obs = ex.sterbedaten(baeume, flaechen, ex.KALIBRIER_REGION, mort)
    eps = sorted(set(o["ep"] for o in obs))
    gmax_ep = {ep: sum(p * _gmax(kz, a if a in GMAX_ZUORDNUNG else "buche", ho_annahme)
                       for a, p in sorted(flaechen[ep]["anteile"].items())) for ep in eps}
    k = mort["b"]
    werte = []
    for ep in eps:
        f = flaechen[ep]
        sk = gmax_ep[ep] / f["G"]
        zuw = mor = nenner = 0.0
        for o in (o for o in obs if o["ep"] == ep):
            art = o["art"] if o["art"] in zuwachs else "buche"
            g = math.pi / 4 * (o["d"] / 100) ** 2
            bal, G = o["bal"] * sk, gmax_ep[ep]
            zuw += _ig(zuwachs, art, o["d"], bal, G, unterdrueckt) / 1e4
            eta = (k[f"art_{art}"] + k["ln_bhd"] * math.log(o["d"]) + k["bhd_10"] * o["d"] / 10
                   + k["bal_10"] * bal / 10 + k["g_10"] * G / 10)
            mor += g * math.exp(eta) * mort["faktor_grundsterblichkeit"]
            nenner += g * (o["bal"] / o["G"])
        werte.append({"ep": ep, "g": f["G"], "g_max": gmax_ep[ep], "lambda_max": (zuw - mor) / nenner})
    lam_max = sum(w["lambda_max"] for w in werte) / len(werte)

    def ll(q):
        s = 0.0
        for o in obs:
            lam = o["lb"] + lam_max * (o["bal"] / o["G"]) * math.exp(q * (o["G"] / gmax_ep[o["ep"]] - 1))
            s += math.log(max(1e-300, 1 - math.exp(-o["t_exp"] * lam))) if o["y"] else -o["t_exp"] * lam
        return s
    raster = [{"q": 0.5 * i, "loglik": ll(0.5 * i)} for i in range(0, 121)]
    best = max(raster, key=lambda r: (r["loglik"], -r["q"]))
    q = best["q"]

    def tote(qq):
        tab_g = []
        for lo, hi in ((0, 30), (30, 35), (35, 40), (40, 100)):
            sel = [o for o in obs if lo <= o["G"] < hi]
            if not sel:
                continue
            vor = 0.0
            for o in sel:
                lam = o["lb"] + (lam_max * (o["bal"] / o["G"]) * math.exp(qq * (o["G"] / gmax_ep[o["ep"]] - 1))
                                 if qq is not None else 0.0)
                vor += 1 - math.exp(-o["t_exp"] * lam)
            tab_g.append({"g_m2_ha": [lo, hi], "n": len(sel), "tote_beob": sum(o["y"] for o in sel), "tote_vorh": vor})
        return tab_g
    return {
        "form": "lambda_dichte = lambda_max · (BAL/G) · exp(q · (G/G_max - 1)); G_max wie die Dichtegrenze des Kerns "
                "(vm-gmax-*, grundflächengewichtet, Oberhöhe des Bestands); zusätzlich zur Grundsterblichkeit",
        "lambda_max": lam_max, "q": q, "sicherung_faktor": sicherung,
        "sicherung": "Die harte Grenze (schwächste Bäume entfernen) greift nur noch über sicherung_faktor · G_max "
                     "(Spielannahme, nur Schutz gegen unmögliche Dichten)",
        "oberhoehe_annahme_flaechen_m": ho_annahme,
        "gleichgewicht_je_flaeche": werte, "loglik_raster": raster, "loglik_nur_bwi": ex.ll_nur_bwi(obs),
        "flaechen": len(eps), "baeume": len(obs), "tote": sum(o["y"] for o in obs),
        "tote_nach_g": {"mit_dichtesterben": tote(q), "nur_bwi": tote(None)},
        "_obs": obs, "_gmax_ep": gmax_ep,
    }


# ---------------------------------------------------------------------------------------------
# 3b. Alterssterben dicker Buchen
# ---------------------------------------------------------------------------------------------

def kalibriere_buche_dick(kz, mort, dichte):
    """Zusätzliches Sterben dicker Buchen (Bruch und Wurf mit Fäule): lambda_alt = exp(a + b·(BHD - 80)/10),
    eigene log-lineare Form. Stützpunkte: Sterbewahrscheinlichkeiten bei 60, 80 und 100 cm
    (slp-holzwarth-buche-sterben-bhd060/080/100) als Hazard, abzüglich der BWI-Grundsterblichkeit eines
    herrschenden Baums (BAL 0) bei der Grundfläche des Bestands (slp-holzwarth-grundflaeche-1999);
    kleinste Quadrate auf der log-Skala über die Stützpunkte mit positivem Rest. Prüfung an den dicken
    Buchen der ungenutzten Exploratorien-Flächen."""
    k = mort["b"]
    G = kz["slp-holzwarth-grundflaeche-1999"]["wert"]
    punkte = []
    for d in (60, 80, 100):
        p = kz[f"slp-holzwarth-buche-sterben-bhd{d:03d}"]["wert"] / 100
        haz = -math.log(1 - p)
        eta = k["art_buche"] + k["ln_bhd"] * math.log(d) + k["bhd_10"] * d / 10 + k["g_10"] * G / 10
        bwi = math.exp(eta) * mort["faktor_grundsterblichkeit"]
        punkte.append({"bhd_cm": d, "hazard_holzwarth": haz, "hazard_bwi": bwi, "rest": haz - bwi})
    pos = [pt for pt in punkte if pt["rest"] > 0]
    x = [(pt["bhd_cm"] - 80) / 10 for pt in pos]
    y = [math.log(pt["rest"]) for pt in pos]
    if len(pos) >= 2:
        mx, my = sum(x) / len(x), sum(y) / len(y)
        b = sum((xi - mx) * (yi - my) for xi, yi in zip(x, y)) / sum((xi - mx) ** 2 for xi in x)
        a = my - b * mx
    else:
        a, b = (y[0], 0.0) if y else (-30.0, 0.0)
    # Prüfung an den Exploratorien (ungenutzte Hainich-Flächen, Buche ab 40 cm)
    obs = [o for o in dichte["_obs"] if o["art"] == "buche" and o["d"] >= 40]
    pruef = []
    for lo, hi in ((40, 60), (60, 80), (80, 200)):
        sel = [o for o in obs if lo <= o["d"] < hi]
        if not sel:
            continue
        ohne = sum(1 - math.exp(-o["t_exp"] * o["lb"]) for o in sel)
        mit = sum(1 - math.exp(-o["t_exp"] * (o["lb"] + math.exp(a + b * (o["d"] - 80) / 10))) for o in sel)
        pruef.append({"bhd_cm": [lo, hi], "n": len(sel), "tote_beob": sum(o["y"] for o in sel),
                      "tote_vorh_bwi": ohne, "tote_vorh_mit_dick": mit})
    return {"form": "lambda_dick = exp(a + b·(BHD - 80)/10), nur Buche, zusätzlich zur Grundsterblichkeit",
            "a": a, "b": b, "stuetzpunkte": punkte, "g_bestand_m2_ha": G,
            "kennzahlen": ["slp-holzwarth-buche-sterben-bhd060", "slp-holzwarth-buche-sterben-bhd080",
                           "slp-holzwarth-buche-sterben-bhd100", "slp-holzwarth-grundflaeche-1999"],
            "pruefung_exploratorien_ungenutzt": pruef}


# ---------------------------------------------------------------------------------------------
# 3c. Zuwachs stark unterdrückter Bäume (BWI)
# ---------------------------------------------------------------------------------------------

def kalibriere_unterdrueckung(kk, obs, zuwachs):
    """Faktor exp(gamma·u) auf den Grundflächenzuwachs, u = unterdrueckung(BHD, BAL, G).
    gamma je Art: Quasi-Poisson-PML mit dem bestehenden Zuwachsmodell als Offset (alle übrigen
    Koeffizienten fest), robuste Standardfehler nach Trakten. Übernommen nur, wenn gamma < 0 und
    |gamma| > 2 Standardfehler; sonst 0. Daten wie die Zuwachsschätzung."""
    erg = {}
    for art in sorted(zuwachs):
        z = zuwachs[art]
        beob = kk.zuwachs_daten_art(obs, art)
        sm = z["bonitaet_bezug_m"]
        reihen = []
        for o in beob:
            mu0 = math.exp(sum(z["b"][n] * kk.merkmal(o, n, sm) for n in z["variablen"]))
            u = unterdrueckung(o["d_fit"], o["bal"], o["G"])
            reihen.append((u, max(0.0, o["ig"]), mu0, o["trakt"]))
        g = 0.0
        for _ in range(100):
            s = sum(u * (y - m * math.exp(g * u)) for u, y, m, _ in reihen)
            h = sum(u * u * m * math.exp(g * u) for u, y, m, _ in reihen)
            if h <= 0:
                break
            schritt = s / h
            g += schritt
            if abs(schritt) < 1e-12:
                break
        h = sum(u * u * m * math.exp(g * u) for u, y, m, _ in reihen)
        cl = defaultdict(float)
        for u, y, m, t in reihen:
            cl[t] += u * (y - m * math.exp(g * u))
        se = math.sqrt(sum(v * v for v in cl.values())) / h if h > 0 else float("inf")
        n_u = sum(1 for r in reihen if r[0] > 0)
        uebernommen = g < 0 and abs(g) > 2 * se
        klassen = []
        for lo, hi in ((0.0, 0.01), (0.01, 0.4), (0.4, 0.7), (0.7, 2.0)):
            sel = [r for r in reihen if lo <= r[0] < hi]
            if len(sel) >= 10:
                klassen.append({"u": [lo, hi], "n": len(sel), "ig_beob": sum(r[1] for r in sel) / len(sel),
                                "ig_vorh_ohne": sum(r[2] for r in sel) / len(sel),
                                "ig_vorh_mit": sum(r[2] * math.exp((g if uebernommen else 0.0) * r[0]) for r in sel) / len(sel)})
        erg[art] = {"gamma_geschaetzt": g, "se_trakt": se, "baeume_mit_u_groesser_0": n_u,
                    "gamma": g if uebernommen else 0.0, "uebernommen": uebernommen, "nach_u": klassen}
    return erg


def schuetz_vergleich(zuwachs, unterdrueckt):
    """Durchmesserzuwachs eines 10-cm-Buche (BAL = G wie die unterste Stufe bei Schütz) nach dem Kern."""
    aus = []
    for G in (20, 22, 25, 27):
        for name, ud in (("ohne", None), ("mit", unterdrueckt)):
            ig = _ig(zuwachs, "buche", 10.0, float(G), float(G), ud)
            aus.append({"g_m2_ha": G, "variante": name, "id_mm_a": (math.sqrt(100 + 4 / math.pi * ig) - 10) * 10})
    return aus


# ---------------------------------------------------------------------------------------------
# 5. Höhenfortschreibung
# ---------------------------------------------------------------------------------------------

HOEHEN_KLASSEN = ((0, 15), (15, 22), (22, 28), (28, 60))
HOEHEN_ERSATZ = {"tanne": "fichte", "douglasie": "fichte"}


def kalibriere_hoehenkorrektur(kk, daten, si, hoehe, arten):
    """Faktor k auf die Kurvendifferenz der Höhenfortschreibung, stückweise linear in der Höhe der Höhenkurve
    am Jahresanfang (h_K = Kurvenhöhe beim alten BHD und den alten Bestandeswerten). Klassen nach h_K, nicht nach
    der gemessenen Höhe: Wer nach der gemessenen Höhe einteilt, sortiert Messfehler mit ein (zu niedrig gemessene
    Bäume landen in tieferen Klassen und "wachsen" bis zur nächsten Messung scheinbar schneller, Rückkehr zur
    Mitte); die Kurvenhöhe hängt nur am BHD und an den Bestandeswerten. Stützstellen: mittleres h_K je Klasse
    0–15, 15–22, 22–28, ab 28 m; Faktor = Summe beobachteter Höhenzuwachs / Summe Kurvendifferenz
    (Verhältnisschätzer; Thüringer Bäume mit Höhe in zwei Inventuren). Klassen mit weniger als 30 Bäumen:
    Faktor 1. Tanne und Douglasie nutzen die Fichte (zu wenige Thüringer Messpaare). Zum Vergleich wird die
    Einteilung nach der gemessenen Höhe mit ausgegeben (Befund des Betriebsjahrs)."""
    paare = defaultdict(list)
    for a_inv, b_inv in (("bwi2002", "bwi2012"), ("bwi2012", "bwi2022")):
        if ("16", a_inv) not in daten or ("16", b_inv) not in daten:
            continue
        ea, ba = daten[("16", a_inv)]
        eb, bb = daten[("16", b_inv)]
        sa, sb = kk.eckenstatistik(ba), kk.eckenstatistik(bb)
        for key in sorted(ba):
            x = ba[key]
            y = bb.get(key)
            if (y is None or x["status"] not in kk.LEBEND or y["status"] != "1" or x["h"] <= 1.3 or y["h"] <= 1.3
                    or x["d"] < 7 or y["d"] < x["d"] or x["dh"] != y["dh"] or x["art"] not in hoehe):
                continue
            e = x["ecke"]
            if e not in sa or e not in sb:
                continue
            t = kk.jahre(ea[e], eb[e])
            if t is None:
                continue
            h = hoehe[x["art"]]
            bv = [h["b"][n] for n in h["variablen"]]
            o0 = {"d": x["d"], "G": sa[e]["G"], "dq": sa[e]["dq"], "si": si.get((e, x["art"]))}
            o1 = {"d": y["d"], "G": sb[e]["G"], "dq": sb[e]["dq"], "si": si.get((e, x["art"]))}
            h0 = kk.hoehe_vorhersage(bv, o0, h["form"], h["exponent_p"], h["bonitaet_bezug_m"])
            h1 = kk.hoehe_vorhersage(bv, o1, h["form"], h["exponent_p"], h["bonitaet_bezug_m"])
            if h0 is None or h1 is None:
                continue
            paare[x["art"]].append((h0, (y["h"] - x["h"]) / t, max(0.0, h1 - h0) / t, x["h"]))
    erg = {}
    for art in arten:
        quelle = HOEHEN_ERSATZ.get(art, art)
        p = paare.get(quelle, [])
        stuetz, faktor, info, gemessen = [], [], [], []
        for lo, hi in HOEHEN_KLASSEN:
            sel = [v for v in p if lo <= v[0] < hi]
            selm = [v for v in p if lo <= v[3] < hi]
            if len(selm) >= 10:
                gemessen.append({"hoehe_gemessen_m": [lo, hi], "n": len(selm),
                                 "ih_beob": sum(v[1] for v in selm) / len(selm), "ih_kern": sum(v[2] for v in selm) / len(selm)})
            if len(sel) < 30 or sum(v[2] for v in sel) <= 0:
                info.append({"kurvenhoehe_m": [lo, hi], "n": len(sel), "faktor": 1.0, "hinweis": "zu wenige Paare"})
                continue
            hm = sum(v[0] for v in sel) / len(sel)
            fk = sum(v[1] for v in sel) / sum(v[2] for v in sel)
            stuetz.append(hm)
            faktor.append(fk)
            info.append({"kurvenhoehe_m": [lo, hi], "n": len(sel), "h_kurve_mittel": hm,
                         "ih_beob": sum(v[1] for v in sel) / len(sel), "ih_kern": sum(v[2] for v in sel) / len(sel),
                         "faktor": fk})
        if not stuetz:
            stuetz, faktor = [10.0], [1.0]
        erg[art] = {"quelle_art": quelle, "stuetz_hoehe_m": stuetz, "faktor": faktor, "klassen_kurvenhoehe": info,
                    "zum_vergleich_klassen_gemessene_hoehe": gemessen}
    return erg


# ---------------------------------------------------------------------------------------------
# Zusammenführen
# ---------------------------------------------------------------------------------------------

def staerke_stand3(aus, kk, ex, kz, ordner_expl, expl, obs, daten16, si, ein_zeilen, einwuchs_bwi, anteil_mittel):
    """Ergänzt die Koeffizienten (Stand 2) um Stand 3; verändert aus."""
    c_art = licht_c_stand3(kz)
    vp = aus["verjuengung"]
    bwi = {"g_mittel": vp["ansamung_kalibrierung"]["g_mittel_m2_ha"], "ziel": vp["ansamung_kalibrierung"]["ziel_einwuchs_stamm_ha_a"],
           "bG": einwuchs_bwi["G"]["b"], "zeilen": ein_zeilen}
    schicht = kalibriere_schicht(kk.verjuengung_parameter(kz), kz, expl["einwuchs"], bwi, c_art, anteil_mittel,
                                 einwuchs_bwi["artenmischung"])
    kal = schicht["kalibrierung"]
    # Licht
    ein = aus["einwuchs"]
    ein["licht_c_je_art_stand2"] = ein["licht_c_je_art"]
    ein["licht_c_je_art"] = c_art
    ein["licht_c_zuordnung"] = {a: LICHT_KENNUNG[a] for a in sorted(LICHT_KENNUNG)}
    ein["licht_c_kennzahlen"] = sorted(set(LICHT_KENNUNG.values()))
    ein["licht_c_spielannahmen"] = LICHT_SPIELANNAHMEN
    ein["licht_c_offen"] = ["tanne", "alh", "aln"]
    ein["licht_untergrenze_prozent"] = schicht["licht_untergrenze_prozent"]
    ein["licht_untergrenze_arten"] = list(UNTERGRENZE_ARTEN)
    ein["licht_form"] = ("L = max(licht_untergrenze_prozent · Laubholzanteil, 100 · exp(-c·G)), c und Laubholzanteil "
                         "(licht_untergrenze_arten) grundflächengewichtet; Untergrenze im belegten Bereich "
                         "vm-licht-tiefschatten-urwald (Buchenurwald) an den Exploratorien kalibriert (Flächen mit "
                         "mindestens 70 % Buche, als reine Laubwälder gerechnet; Feld verjuengung.kalibrierung_stand3); "
                         "unter Nadelholz gelten die gemessenen Koeffizienten ohne Untergrenze")
    # Verjüngungsschicht
    vp["einheit"] = ("wirkliche Pflanzen je ha ab 0,1 m Höhe (Stand 3); Ansamung = Pflanzen je ha und Jahr, die 0,1 m "
                     "erreichen. Gepflanzte Pflanzen zählen in derselben Einheit (Stück je ha).")
    vp["ansamung_pflanzen_ha_a_stand2"] = vp["ansamung_pflanzen_ha_a"]
    vp["ansamung_pflanzen_ha_a"] = schicht["ansamung_bwi"]
    vp["ansamung_kalibrierung"]["c_mischung"] = kal["bwi"]["c_mischung"]
    vp["ansamung_kalibrierung"]["licht_prozent"] = kal["bwi"]["licht_prozent"]
    vp["ansamung_kalibrierung"]["durchlass_gewichtet"] = kal["bwi"]["durchlass_gewichtet"]
    vp["ansamung_kalibrierung"]["bedeutung"] = (
        "Stand 3: wirkliche Pflanzen je ha und Jahr, die 0,1 m erreichen; Verhältnisschätzer über alle Thüringer "
        "Traktecken (mittlerer vorhergesagter Einwuchs = mittlerer BWI-Einwuchs). licht_prozent und "
        "artenanteile_mittel beschreiben den mittleren Zustand (Bezug der Äsungs-Referenz)")
    vp["vergleich_gleichgewicht_bwi"] = kal["bwi"]["vergleich_gleichgewicht_bwi"]
    bd = vp["ansamung_buchen_dauerwald"]
    bd["ansamung_pflanzen_ha_a_stand2"] = bd["ansamung_pflanzen_ha_a"]
    bd["ansamung_pflanzen_ha_a"] = schicht["ansamung_buchen_dauerwald"]
    bd["stand3"] = "gemeinsam mit Lichtuntergrenze und Höhenzuwachsfaktor kalibriert (verjuengung.kalibrierung_stand3)"
    vp["hoehenzuwachs_faktor_ueber_3m"] = schicht["hoehenzuwachs_faktor_ueber_3m"]
    vp["hoehenzuwachs_faktor_ab_m"] = GRENZE_HOCH_M
    vp["selbstduennung"] = schicht["selbstduennung"]
    vp["kalibrierung_stand3"] = kal
    vp["spielannahmen"] = vp["spielannahmen"] + [
        "Stand 3: Höhenzuwachs der Klassen ab 3 m = Ligot-Wert × hoehenzuwachs_faktor_ueber_3m (Form gesetzt, Faktor "
        "kalibriert am Bestand über 3 m im Thüringer Buchenplenterwald bei dessen Ziel-Grundfläche, Buche rein)",
        "Stand 3: Selbstausdünnung der Schicht mit Eichen-Stützpunkten für alle Arten (nur Sicherung)"]
    # Sterben, Zuwachs, Höhe
    zuw = aus["zuwachs"]["arten"]
    unt = kalibriere_unterdrueckung(kk, obs, zuw)
    gamma = {a: v["gamma"] for a, v in unt.items()}
    aus["zuwachs"]["unterdrueckung"] = {
        "form": "ig × exp(gamma_Art · u), u = max(0, (BAL/G - 0,7)/0,3) · 7/BHD",
        "regel": "gamma geschätzt mit dem Zuwachsmodell als Offset (Quasi-Poisson-PML, Trakt-Cluster); übernommen, "
                 "wenn gamma < 0 und |gamma| > 2 Standardfehler",
        "gamma": gamma, "schaetzung": unt, "vergleich_schuetz_buche_10cm": schuetz_vergleich(zuw, gamma)}
    dichte = kalibriere_dichtesterben(ex, ordner_expl, aus["mortalitaet"], zuw, gamma, kz)
    dick = kalibriere_buche_dick(kz, aus["mortalitaet"], dichte)
    dichte.pop("_obs")
    dichte.pop("_gmax_ep")
    aus["mortalitaet"]["dichtesterben"] = dict(dichte, datenquelle="Biodiversitäts-Exploratorien, Hainich-Dün; vm-gmax-*",
                                               lizenz=ex_lizenz())
    aus["mortalitaet"]["buche_dick"] = dick
    hk = kalibriere_hoehenkorrektur(kk, daten16, si, aus["hoehe"]["arten"], [a for a in kk.ARTEN])
    aus["hoehe"]["zuwachskorrektur"] = {
        "form": "Höhenzuwachs = max(0, Kurvendifferenz) · k(h_K); h_K = Höhe der Höhenkurve beim BHD und den "
                "Bestandeswerten am Jahresanfang; k stückweise linear zwischen den Stützstellen, außerhalb konstant",
        "aktiv": False,
        "begruendung_inaktiv": "Mit k steigt die Oberhöhe in den Ertragstafel-Läufen bei Fichte, Eiche, Kiefer und "
                               "Douglasie im Mittel um 8 bis 14 Prozentpunkte über die Tafel (unabhängige Prüfung), "
                               "ohne k liegt sie innerhalb von 3 %. Die BWI-Höhenpaare und die Tafeln widersprechen "
                               "sich hier; k bleibt als Befund stehen und wird nicht angewendet (Prüfbericht Stand 3).",
        "arten": hk}
    # Prüfwerte um die neuen Terme ergänzen (gleiche Rechnung wie im Kern)
    for f in aus["pruefwerte"]:
        if f.get("ig") is not None and gamma.get(f["art"]):
            f["ig"] *= math.exp(gamma[f["art"]] * unterdrueckung(f["bhd"], f["bal"], f["G"]))
        if f.get("p_tod") is not None and f["art"] == "buche":
            lam = -math.log(1 - f["p_tod"]) + math.exp(dick["a"] + dick["b"] * (f["bhd"] - 80) / 10)
            f["p_tod"] = 1 - math.exp(-lam)
    aus["erzeugt"]["stand"] = 3
    aus["erzeugt"]["hinweis"] = ("Zwei Läufe mit denselben Daten ergeben dieselbe Datei. Stand 3: BWI-Ordner, "
                                 "--exploratorien und --stand3; ohne --stand3 entsteht Stand 2, ohne --exploratorien "
                                 "Stand 1.")
    aus["stand3"] = {
        "teile": ["verjuengung (Einheit, Ansamung, Faktor über 3 m, Selbstausdünnung, kalibrierung_stand3)",
                  "einwuchs.licht_c_je_art, einwuchs.licht_untergrenze_prozent", "zuwachs.unterdrueckung",
                  "mortalitaet.dichtesterben", "mortalitaet.buche_dick", "hoehe.zuwachskorrektur"],
        "kennzahlen": sorted(set(LICHT_KENNUNG.values()) | {
            "verjuengung-buchenplenterwald-th", "grundflaeche-buchenplenterwald-ziel-th", "vm-licht-tiefschatten-urwald",
            "waldbau-eichensaemlinge-ansamung-bw", "waldbau-eichen-ende-ruhephase-bw"} | set(dick["kennzahlen"]))}
    return aus


def ex_lizenz():
    return "CC BY 4.0 (Exploratorien)"
