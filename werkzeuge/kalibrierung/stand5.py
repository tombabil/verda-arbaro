#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Tom Bombadil
"""Stand 5 der Kernkalibrierung (Aufruf über kalibriere_kern.py --exploratorien ORDNER --stand3 --stand4 --stand5).

Setzt auf Stand 4 auf und ändert nur das Bodenlicht der Verjüngungsschicht und die davon abhängigen Größen:
  - Licht L = max(L_sich, 100·exp(-c·G)) ohne Restlicht-Untergrenze unter Laubholz; L_sich = 0,5 % ist eine feste
    numerische Sicherung für jede Mischung (nicht kalibriert).
  - Lichtkoeffizient b der Buche (und der Tanne, Spielannahme wie Buche) auf einem festen Raster, gemeinsam mit dem
    Höhenzuwachsfaktor über 3 m (Ziel Pflanzen über 3 m im Buchenplenterwald) und der Ansamung buchendominierter
    Bestände (Verhältnisschätzer an den Exploratorien); Wahl nach der Poisson-Devianz des Buchen-Einwuchses.
  - danach die Ansamung der BWI (Verhältnisschätzer über die Thüringer Traktecken, Licht wie oben).
Die Einwuchsmodelle von Stand 2 (einwuchs.licht_c_je_art_stand2) bleiben unverändert.

Ergebnis 20.12.2026: verworfen (Prüfbericht des Kerns, Abschnitt 17); die Datei im Repository bleibt Stand 4, die
Option dient nur dem Nachrechnen.

Nur Standardbibliothek; deterministisch (sortierte Schleifen, keine Zufallszahlen).
"""
import math

B_RASTER = (0.090, 0.095, 0.100, 0.105, 0.110, 0.115, 0.120)  # je m²/ha, vor der Rechnung festgelegt
LICHT_SICHERUNG = 0.5  # % Freilandlicht, numerische Sicherung, nicht kalibriert
B_ARTEN = ("buche", "tanne")  # Tanne: Spielannahme wie Buche
B_KENNUNG = "kk-licht-grundflaeche-koeff-buche-stand5"


def licht5(G, c):
    return max(LICHT_SICHERUNG, 100.0 * math.exp(-c * G))


def kalibriere(st3, p, kz, expl_einwuchs, bwi, c_art4, anteil_mittel, mix):
    """Raster über b; je b Faktor f über 3 m (K1) und Ansamung buchendominiert (K3) wie in Stand 3, aber mit licht5.
    Gewählt: kleinste Poisson-Devianz der Exploratorien-Flächen (bei Gleichstand das kleinere b). Danach K4 (BWI)."""
    zeilen = [z for z in expl_einwuchs["zeilen_modell"] if z["anteil_buche"] >= 0.7]
    n3_ziel = kz["verjuengung-buchenplenterwald-th"]["wert"]
    g_hm = sum(kz["grundflaeche-buchenplenterwald-ziel-th"]["spanne"]) / 2
    hk = p["hoehenklassen_m"]

    def durchlass(b, f):
        return [st3.schicht_gleichgewicht(p, "buche", licht5(z["G"], b), f)[1] for z in zeilen]

    def ansamung(b, f):
        d = durchlass(b, f)
        return sum(z["rate_buche"] * z["t"] for z in zeilen) / sum(di * z["t"] for di, z in zip(d, zeilen)), d

    def n3(b, f):
        A, _ = ansamung(b, f)
        n, _ = st3.schicht_gleichgewicht(p, "buche", licht5(g_hm, b), f)
        return A * sum(nk for (lo, _), nk in zip(hk, n) if lo >= st3.GRENZE_HOCH_M)

    def loese_f(b):
        if n3(b, 1.0) >= n3_ziel:
            return 1.0
        lo, hi = 0.01, 1.0
        for _ in range(80):
            mi = (lo + hi) / 2
            if n3(b, mi) > n3_ziel:
                lo = mi
            else:
                hi = mi
        return (lo + hi) / 2

    raster = []
    for b in B_RASTER:
        f = loese_f(b)
        A, d = ansamung(b, f)
        raster.append({"b": b, "f_ueber_3m": f, "ansamung": A, "devianz": st3._devianz(zeilen, [A * x for x in d]),
                       "licht_23_8_prozent": licht5(g_hm, b)})
    best = min(raster, key=lambda r: (r["devianz"], r["b"]))
    b, f, A = best["b"], best["f_ueber_3m"], best["ansamung"]
    _, d = ansamung(b, f)
    klassen = []
    for lo, hi in ((15, 25), (25, 30), (30, 35), (35, 100)):
        k = [(z, di) for z, di in zip(zeilen, d) if lo <= z["G"] < hi]
        if k:
            klassen.append({"g_m2_ha": [lo, hi], "flaechen": len(k),
                            "einwuchs_buche_beob": sum(z["rate_buche"] for z, _ in k) / len(k),
                            "einwuchs_buche_vorh": A * sum(di for _, di in k) / len(k),
                            "licht_prozent_mittel": sum(licht5(z["G"], b) for z, _ in k) / len(k)})
    n_hm, _ = st3.schicht_gleichgewicht(p, "buche", licht5(g_hm, b), f)

    # K4: BWI-Ansamung, Licht und Artenmischung je Traktecke (c je Art mit dem neuen b)
    c_art = dict(c_art4)
    for a in B_ARTEN:
        c_art[a] = b
    c_mix = sum(c_art[a] * anteil_mittel[a] for a in sorted(anteil_mittel))
    alpha, hq = mix["alpha_oertlich"], mix["hintergrund_q"]

    def durchlass_ecke(anteile, G):
        summe = sum(anteile.values())
        c = sum(c_art[x] * pz for x, pz in sorted(anteile.items())) / summe if summe > 0 else c_mix
        L = licht5(G, c)
        return sum((alpha * (anteile.get(a, 0.0) / summe if summe > 0 else 0.0) + (1 - alpha if summe > 0 else 1.0) * hq[a])
                   * st3.schicht_gleichgewicht(p, a, L, f)[1] for a in sorted(hq))
    d_ecken = [durchlass_ecke(z["anteile"], z["G"]) for z in bwi["zeilen"]]
    A_bwi = sum(z["rate"] * z["t"] for z in bwi["zeilen"]) / sum(dd * z["t"] for dd, z in zip(d_ecken, bwi["zeilen"]))
    L_kal = licht5(bwi["g_mittel"], c_mix)
    q = {a: alpha * anteil_mittel.get(a, 0.0) + (1 - alpha) * hq[a] for a in sorted(hq)}

    def fluss(G):
        L = licht5(G, c_mix)
        return L, A_bwi * sum(q[a] * st3.schicht_gleichgewicht(p, a, L, f)[1] for a in sorted(q))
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
        "b": b, "f": f, "A": A, "A_bwi": A_bwi, "c_art": c_art,
        "kalibrierung": {
            "verfahren": "b auf dem festen Raster 0,090-0,120 (Schritt 0,005); je b wird f so gelöst, dass der "
                         "Gleichgewichtsbestand über 3 m bei der Ziel-Grundfläche die Kennzahl "
                         "verjuengung-buchenplenterwald-th trifft, die Ansamung als Verhältnisschätzer am "
                         "Exploratorien-Einwuchs; gewählt wird die kleinste Poisson-Devianz der Flächen. Licht ohne "
                         "Untergrenze, nur numerische Sicherung licht_sicherung_prozent",
            "ziel_pflanzen_ueber_3m": n3_ziel, "g_ziel_m2_ha": g_hm, "flaechen_exploratorien": len(zeilen),
            "raster": raster, "randloesung": b in (B_RASTER[0], B_RASTER[-1]),
            "exploratorien_nach_g": klassen,
            "buchenplenterwald_gleichgewicht_je_klasse": [A * x for x in n_hm],
            "buchenplenterwald_licht_prozent": licht5(g_hm, b),
            "bwi": {"verfahren": "Verhältnisschätzer über alle Thüringer Traktecken beider Perioden (Gewicht "
                                 "Periodenlänge), Licht und Artenmischung der Ansamung je Traktecke",
                    "einwuchs_beob_mittel": sum(z["rate"] for z in bwi["zeilen"]) / len(bwi["zeilen"]),
                    "einwuchs_vorh_mittel": A_bwi * sum(d_ecken) / len(d_ecken), "traktecken": len(bwi["zeilen"]),
                    "ziel_einwuchs": bwi["ziel"], "g_mittel": bwi["g_mittel"], "c_mischung": c_mix,
                    "licht_prozent": L_kal, "durchlass_gewichtet": dl, "vergleich_gleichgewicht_bwi": vergleich,
                    "nach_g_klasse": nach_g},
        },
    }


def staerke_stand5(aus, kk, st3, kz, expl, ein_zeilen, einwuchs_bwi, anteil_mittel):
    """Ergänzt die Koeffizienten (Stand 4) um Stand 5; verändert aus."""
    ein = aus["einwuchs"]
    vp = aus["verjuengung"]
    bwi = {"g_mittel": vp["ansamung_kalibrierung"]["g_mittel_m2_ha"],
           "ziel": vp["ansamung_kalibrierung"]["ziel_einwuchs_stamm_ha_a"],
           "bG": einwuchs_bwi["G"]["b"], "zeilen": ein_zeilen}
    erg = kalibriere(st3, kk.verjuengung_parameter(kz), kz, expl["einwuchs"], bwi, ein["licht_c_je_art"],
                     anteil_mittel, einwuchs_bwi["artenmischung"])
    kal = erg["kalibrierung"]
    k3 = vp["kalibrierung_stand3"]
    kal["vergleich_stand4"] = {"licht_untergrenze_prozent": ein["licht_untergrenze_prozent"],
                               "c_buche": ein["licht_c_je_art"]["buche"],
                               "devianz": min(r["devianz"] for r in k3["raster"]),
                               "f_ueber_3m": vp["hoehenzuwachs_faktor_ueber_3m"],
                               "ansamung_buchen_dauerwald": vp["ansamung_buchen_dauerwald"]["ansamung_pflanzen_ha_a"],
                               "ansamung_bwi": vp["ansamung_pflanzen_ha_a"]}
    # Licht
    ein["licht_stand4"] = {"licht_c_je_art": dict(ein["licht_c_je_art"]),
                           "licht_untergrenze_prozent": ein["licht_untergrenze_prozent"],
                           "licht_untergrenze_arten": ein.pop("licht_untergrenze_arten"),
                           "licht_form": ein["licht_form"]}
    ein["licht_c_je_art"] = erg["c_art"]
    for a in B_ARTEN:
        ein["licht_c_zuordnung"][a] = B_KENNUNG
    ein["licht_c_kennzahlen"] = sorted(set(ein["licht_c_kennzahlen"]) | {B_KENNUNG})
    ein["licht_c_spielannahmen"] = dict(ein["licht_c_spielannahmen"],
                                        tanne="wie Buche (kalibriertes b; kein Messwert für Tanne in der Wissensbasis)")
    ein["licht_untergrenze_prozent"] = None
    ein["licht_sicherung_prozent"] = LICHT_SICHERUNG
    ein["licht_form"] = ("Stand 5: L = max(licht_sicherung_prozent, 100 · exp(-c·G)), c grundflächengewichtet; keine "
                         "Restlicht-Untergrenze. c Buche (und Tanne) = b, kalibriert auf dem Raster 0,090-0,120 an den "
                         "Exploratorien (verjuengung.kalibrierung_stand5); licht_sicherung_prozent ist eine feste "
                         "numerische Sicherung, nicht kalibriert. Stand 4 in licht_stand4")
    # Verjüngungsschicht
    vp["hoehenzuwachs_faktor_ueber_3m_stand4"] = vp["hoehenzuwachs_faktor_ueber_3m"]
    vp["hoehenzuwachs_faktor_ueber_3m"] = erg["f"]
    bd = vp["ansamung_buchen_dauerwald"]
    bd["ansamung_pflanzen_ha_a_stand4"] = bd["ansamung_pflanzen_ha_a"]
    bd["ansamung_pflanzen_ha_a"] = erg["A"]
    bd["stand5"] = "gemeinsam mit b und Höhenzuwachsfaktor kalibriert (verjuengung.kalibrierung_stand5)"
    vp["ansamung_pflanzen_ha_a_stand4"] = vp["ansamung_pflanzen_ha_a"]
    vp["ansamung_pflanzen_ha_a"] = erg["A_bwi"]
    vp["ansamung_kalibrierung"]["c_mischung"] = kal["bwi"]["c_mischung"]
    vp["ansamung_kalibrierung"]["licht_prozent"] = kal["bwi"]["licht_prozent"]
    vp["ansamung_kalibrierung"]["durchlass_gewichtet"] = kal["bwi"]["durchlass_gewichtet"]
    vp["vergleich_gleichgewicht_bwi"] = kal["bwi"]["vergleich_gleichgewicht_bwi"]
    vp["kalibrierung_stand5"] = kal
    aus["erzeugt"]["stand"] = 5
    aus["erzeugt"]["hinweis"] = ("Zwei Läufe mit denselben Daten ergeben dieselbe Datei. Stand 5: BWI-Ordner, "
                                 "--exploratorien, --stand3, --stand4 und --stand5; ohne --stand5 entsteht Stand 4.")
    aus["stand5"] = {
        "teile": ["einwuchs.licht_c_je_art (Buche, Tanne), einwuchs.licht_sicherung_prozent (ohne Untergrenze)",
                  "verjuengung.hoehenzuwachs_faktor_ueber_3m, verjuengung.ansamung_buchen_dauerwald, "
                  "verjuengung.ansamung_pflanzen_ha_a, verjuengung.kalibrierung_stand5"],
        "kennzahlen": ["verjuengung-buchenplenterwald-th", "grundflaeche-buchenplenterwald-ziel-th"],
        "unveraendert": "einwuchs.licht_c_je_art_stand2 (Einwuchsmodelle Stand 2, Kennzahl "
                        "vm-licht-grundflaeche-koeff-buche)"}
    return aus
