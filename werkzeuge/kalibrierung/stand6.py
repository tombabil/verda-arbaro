#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Tom Bombadil
"""Stand 6 der Kernkalibrierung (Aufruf über kalibriere_kern.py --exploratorien ORDNER --stand3 --stand4 --stand6).

Setzt auf Stand 4 auf und ändert nur das Bodenlicht der Verjüngungsschicht oberhalb der Restlicht-Untergrenze:
  - Bis zu der Grundfläche G*, an der 100·exp(-c·G) die Untergrenze F = L_min·Laubholzanteil erreicht, bleibt alles
    wie in Stand 4 (c, L_min, Schirmhieb, Licht unter Nadelholz unverändert).
  - Darüber nimmt das Licht weiter ab: L = F·exp(-c2·(G - G*)) statt konstant F ("weiche Untergrenze").
    Grund: Sensormessungen unter dichter Buche sinken mit der Grundfläche weiter unter 3 % (Wissensbasis, Licht und
    Verjüngung unter Buchenschirm); die harte Untergrenze ist dort nicht belegt.
  - c2 auf einem vor der Rechnung festgelegten Raster 0,00-0,06 je m²/ha (Obergrenze etwa die Steigung, die 1,5 % PAR
    bei 36,55 m²/ha im Hainich ergäbe, lvb-licht-hainich-par-mittel mit slp-holzwarth-grundflaeche-*), gemeinsam mit
    dem Höhenzuwachsfaktor über 3 m (K1) und der Ansamung buchendominierter Bestände (K3); Wahl nach der
    Poisson-Devianz des Buchen-Einwuchses an den Exploratorien; danach die BWI-Ansamung (K4). c2 = 0 ist Stand 4.

Nur Standardbibliothek; deterministisch (sortierte Schleifen, keine Zufallszahlen).
"""
import math

C2_RASTER = (0.0, 0.01, 0.02, 0.03, 0.04, 0.05, 0.06)  # je m²/ha, vor der Rechnung festgelegt
C2_KENNUNG = "kk-licht-abnahme-ueber-untergrenze-stand6"


def licht6(G, c, F, c2):
    """Licht (%) mit weicher Untergrenze: max(100·exp(-c·G), F·exp(-c2·(G - G*))), G* = ln(100/F)/c."""
    L = 100.0 * math.exp(-c * G)
    if F <= 0:
        return L
    g_stern = math.log(100.0 / F) / c
    return max(L, F * math.exp(-c2 * max(0.0, G - g_stern)))


def kalibriere(st3, p, kz, expl_einwuchs, bwi, c_art, anteil_mittel, mix, lmin):
    zeilen = [z for z in expl_einwuchs["zeilen_modell"] if z["anteil_buche"] >= 0.7]
    n3_ziel = kz["verjuengung-buchenplenterwald-th"]["wert"]
    g_hm = sum(kz["grundflaeche-buchenplenterwald-ziel-th"]["spanne"]) / 2
    hk = p["hoehenklassen_m"]
    c_b = c_art["buche"]

    def ansamung(c2, f):
        d = [st3.schicht_gleichgewicht(p, "buche", licht6(z["G"], c_b, lmin, c2), f)[1] for z in zeilen]
        return sum(z["rate_buche"] * z["t"] for z in zeilen) / sum(di * z["t"] for di, z in zip(d, zeilen)), d

    def n3(c2, f):
        A, _ = ansamung(c2, f)
        n, _ = st3.schicht_gleichgewicht(p, "buche", licht6(g_hm, c_b, lmin, c2), f)
        return A * sum(nk for (lo, _), nk in zip(hk, n) if lo >= st3.GRENZE_HOCH_M)

    def loese_f(c2):
        if n3(c2, 1.0) >= n3_ziel:
            return 1.0
        lo, hi = 0.01, 1.0
        for _ in range(80):
            mi = (lo + hi) / 2
            if n3(c2, mi) > n3_ziel:
                lo = mi
            else:
                hi = mi
        return (lo + hi) / 2

    def klassen_expl(A, d, c2):
        out = []
        for lo, hi in ((15, 25), (25, 30), (30, 35), (35, 100)):
            k = [(z, di) for z, di in zip(zeilen, d) if lo <= z["G"] < hi]
            if k:
                out.append({"g_m2_ha": [lo, hi], "flaechen": len(k),
                            "einwuchs_buche_beob": sum(z["rate_buche"] for z, _ in k) / len(k),
                            "einwuchs_buche_vorh": A * sum(di for _, di in k) / len(k),
                            "licht_prozent_mittel": sum(licht6(z["G"], c_b, lmin, c2) for z, _ in k) / len(k)})
        return out

    raster = []
    for c2 in C2_RASTER:
        f = loese_f(c2)
        A, d = ansamung(c2, f)
        raster.append({"c2": c2, "f_ueber_3m": f, "ansamung": A, "devianz": st3._devianz(zeilen, [A * x for x in d]),
                       "licht_36_55_prozent": licht6(36.55, c_b, lmin, c2),
                       "exploratorien_nach_g": klassen_expl(A, d, c2)})
    best = min(raster, key=lambda r: (r["devianz"], r["c2"]))
    c2, f, A = best["c2"], best["f_ueber_3m"], best["ansamung"]
    n_hm, _ = st3.schicht_gleichgewicht(p, "buche", licht6(g_hm, c_b, lmin, c2), f)

    # K4: BWI-Ansamung, Licht und Artenmischung je Traktecke
    c_mix = sum(c_art[a] * anteil_mittel[a] for a in sorted(anteil_mittel))
    alpha, hq = mix["alpha_oertlich"], mix["hintergrund_q"]

    def licht_ecke(anteile, G):
        summe = sum(anteile.values())
        c = sum(c_art[x] * pz for x, pz in sorted(anteile.items())) / summe if summe > 0 else c_mix
        laub = sum(pz for x, pz in anteile.items() if x in st3.UNTERGRENZE_ARTEN) / summe if summe > 0 else 1.0
        return licht6(G, c, lmin * laub, c2)

    def durchlass_ecke(anteile, G):
        summe = sum(anteile.values())
        L = licht_ecke(anteile, G)
        return sum((alpha * (anteile.get(a, 0.0) / summe if summe > 0 else 0.0) + (1 - alpha if summe > 0 else 1.0) * hq[a])
                   * st3.schicht_gleichgewicht(p, a, L, f)[1] for a in sorted(hq))
    d_ecken = [durchlass_ecke(z["anteile"], z["G"]) for z in bwi["zeilen"]]
    A_bwi = sum(z["rate"] * z["t"] for z in bwi["zeilen"]) / sum(dd * z["t"] for dd, z in zip(d_ecken, bwi["zeilen"]))
    q = {a: alpha * anteil_mittel.get(a, 0.0) + (1 - alpha) * hq[a] for a in sorted(hq)}
    laub_mittel = sum(anteil_mittel.get(a, 0.0) for a in st3.UNTERGRENZE_ARTEN) / sum(anteil_mittel.values())

    def fluss(G):
        L = licht6(G, c_mix, lmin * laub_mittel, c2)
        return L, A_bwi * sum(q[a] * st3.schicht_gleichgewicht(p, a, L, f)[1] for a in sorted(q))
    L_kal = fluss(bwi["g_mittel"])[0]
    dl = fluss(bwi["g_mittel"])[1] / A_bwi
    vergleich = [{"g_m2_ha": G, "licht_prozent": fluss(G)[0], "verjuengungsschicht_gleichgewicht": fluss(G)[1],
                  "bwi_modell_G": math.exp(bwi["bG"][0] + bwi["bG"][1] * G / 10)} for G in (5, 10, 15, 20, 25, 30, 35, 40)]
    nach_g = []
    for lo, hi in ((0, 12), (12, 20), (20, 28), (28, 36), (36, 200)):
        sel = [(z, dd) for z, dd in zip(bwi["zeilen"], d_ecken) if lo <= z["G"] < hi]
        if sel:
            nach_g.append({"g_klasse": [lo, hi], "traktecken": len(sel),
                           "einwuchs_beob": sum(z["rate"] for z, _ in sel) / len(sel),
                           "verjuengungsschicht_vorh": A_bwi * sum(dd for _, dd in sel) / len(sel)})
    return {
        "c2": c2, "f": f, "A": A, "A_bwi": A_bwi,
        "kalibrierung": {
            "verfahren": "c2 auf dem festen Raster 0,00-0,06 (Schritt 0,01); je c2 wird f so gelöst, dass der "
                         "Gleichgewichtsbestand über 3 m bei der Ziel-Grundfläche die Kennzahl "
                         "verjuengung-buchenplenterwald-th trifft, die Ansamung als Verhältnisschätzer am "
                         "Exploratorien-Einwuchs; gewählt wird die kleinste Poisson-Devianz der Flächen. Licht wie "
                         "Stand 4 bis zur Untergrenze, darüber weiche Untergrenze F·exp(-c2·(G - G*))",
            "ziel_pflanzen_ueber_3m": n3_ziel, "g_ziel_m2_ha": g_hm, "flaechen_exploratorien": len(zeilen),
            "raster": raster, "randloesung": c2 in (C2_RASTER[0], C2_RASTER[-1]),
            "buchenplenterwald_gleichgewicht_je_klasse": [A * x for x in n_hm],
            "buchenplenterwald_licht_prozent": licht6(g_hm, c_b, lmin, c2),
            "bwi": {"verfahren": "Verhältnisschätzer über alle Thüringer Traktecken beider Perioden (Gewicht "
                                 "Periodenlänge), Licht und Artenmischung der Ansamung je Traktecke",
                    "einwuchs_beob_mittel": sum(z["rate"] for z in bwi["zeilen"]) / len(bwi["zeilen"]),
                    "einwuchs_vorh_mittel": A_bwi * sum(d_ecken) / len(d_ecken), "traktecken": len(bwi["zeilen"]),
                    "ziel_einwuchs": bwi["ziel"], "g_mittel": bwi["g_mittel"], "c_mischung": c_mix,
                    "licht_prozent": L_kal, "durchlass_gewichtet": dl, "vergleich_gleichgewicht_bwi": vergleich,
                    "nach_g_klasse": nach_g},
        },
    }


def staerke_stand6(aus, kk, st3, kz, expl, ein_zeilen, einwuchs_bwi, anteil_mittel):
    """Ergänzt die Koeffizienten (Stand 4) um Stand 6; verändert aus."""
    ein = aus["einwuchs"]
    vp = aus["verjuengung"]
    bwi = {"g_mittel": vp["ansamung_kalibrierung"]["g_mittel_m2_ha"],
           "ziel": vp["ansamung_kalibrierung"]["ziel_einwuchs_stamm_ha_a"],
           "bG": einwuchs_bwi["G"]["b"], "zeilen": ein_zeilen}
    erg = kalibriere(st3, kk.verjuengung_parameter(kz), kz, expl["einwuchs"], bwi, ein["licht_c_je_art"],
                     anteil_mittel, einwuchs_bwi["artenmischung"], ein["licht_untergrenze_prozent"])
    kal = erg["kalibrierung"]
    k3 = vp["kalibrierung_stand3"]
    kal["vergleich_stand4"] = {"devianz": min(r["devianz"] for r in k3["raster"]),
                               "f_ueber_3m": vp["hoehenzuwachs_faktor_ueber_3m"],
                               "ansamung_buchen_dauerwald": vp["ansamung_buchen_dauerwald"]["ansamung_pflanzen_ha_a"],
                               "ansamung_bwi": vp["ansamung_pflanzen_ha_a"]}
    ein["licht_untergrenze_abnahme"] = erg["c2"]
    ein["licht_untergrenze_abnahme_kennung"] = C2_KENNUNG
    ein["licht_form"] = ("Stand 6: L = max(100 · exp(-c·G), F · exp(-c2 · (G - G*))) mit F = licht_untergrenze_prozent · "
                         "Laubholzanteil und G* = ln(100/F)/c (Grundfläche, an der die Exponentialform F erreicht); "
                         "c2 = licht_untergrenze_abnahme, kalibriert auf dem Raster 0-0,06 an den Exploratorien "
                         "(verjuengung.kalibrierung_stand6). Unterhalb von G* und unter reinem Nadelholz wie Stand 4. "
                         "Stand 4: " + ein["licht_form"])
    vp["hoehenzuwachs_faktor_ueber_3m_stand4"] = vp["hoehenzuwachs_faktor_ueber_3m"]
    vp["hoehenzuwachs_faktor_ueber_3m"] = erg["f"]
    bd = vp["ansamung_buchen_dauerwald"]
    bd["ansamung_pflanzen_ha_a_stand4"] = bd["ansamung_pflanzen_ha_a"]
    bd["ansamung_pflanzen_ha_a"] = erg["A"]
    bd["stand6"] = "gemeinsam mit c2 und Höhenzuwachsfaktor kalibriert (verjuengung.kalibrierung_stand6)"
    vp["ansamung_pflanzen_ha_a_stand4"] = vp["ansamung_pflanzen_ha_a"]
    vp["ansamung_pflanzen_ha_a"] = erg["A_bwi"]
    vp["ansamung_kalibrierung"]["licht_prozent"] = kal["bwi"]["licht_prozent"]
    vp["ansamung_kalibrierung"]["durchlass_gewichtet"] = kal["bwi"]["durchlass_gewichtet"]
    vp["vergleich_gleichgewicht_bwi"] = kal["bwi"]["vergleich_gleichgewicht_bwi"]
    vp["kalibrierung_stand6"] = kal
    aus["erzeugt"]["stand"] = 6
    aus["erzeugt"]["hinweis"] = ("Zwei Läufe mit denselben Daten ergeben dieselbe Datei. Stand 6: BWI-Ordner, "
                                 "--exploratorien, --stand3, --stand4 und --stand6; ohne --stand6 entsteht Stand 4.")
    aus["stand6"] = {
        "teile": ["einwuchs.licht_untergrenze_abnahme (weiche Restlicht-Untergrenze)",
                  "verjuengung.hoehenzuwachs_faktor_ueber_3m, verjuengung.ansamung_buchen_dauerwald, "
                  "verjuengung.ansamung_pflanzen_ha_a, verjuengung.kalibrierung_stand6"],
        "kennzahlen": ["verjuengung-buchenplenterwald-th", "grundflaeche-buchenplenterwald-ziel-th",
                       "lvb-licht-hainich-par-mittel"],
        "unveraendert": "einwuchs.licht_c_je_art, einwuchs.licht_untergrenze_prozent, einwuchs.licht_c_je_art_stand2"}
    return aus
