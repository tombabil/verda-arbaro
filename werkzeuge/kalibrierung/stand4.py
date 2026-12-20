#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Tom Bombadil
"""Stand 4 der Kernkalibrierung (Aufruf über kalibriere_kern.py --exploratorien ORDNER --stand3 --stand4).

Setzt auf Stand 3 auf und ändert:
  1. Wachstumsminderung unterdrückter Bäume: Die relative Stellung BAL/G wird bei der Schätzung auf die Skala
     vollständiger Baumlisten gebracht (BAL/(G - ZF), siehe unterdrueckung_wzp), und die Form exp(gamma·max(0, u - u0))
     wird über die Kreuzvalidierung nach Trakten gewählt (u0 auf einem Raster, gemeinsam für die Hauptarten).
  2. Alterssterben dicker Buchen (Holzwarth, ungenutzter Nationalpark) nur in ungenutzten Beständen; Prüfung an den
     BWI-Toten Thüringens (genutzter Wald).
  3. Prüfungen ohne Änderung: Dichtesterben gegen die BWI-Toten nach G/Gmax, Grundflächenzuwachs der Überlebenden
     reiner Bestände je Bonität (BWI gegen Kern Stand 2/3/4 und Tafel), Struktur der BWI-Bestände je Alter.
  4. Verjüngung: eigene Licht-Höhenzuwachs-Beziehung der jungen Tanne aus belegten Stützpunkten
     (verjuengung_hoehenzuwachs, Eintrag verjuengung.hoehenzuwachs_stand4); geht über installiere_hoehenzuwachs
     auch in die Ansamungskalibrierung von Stand 3 ein.

Nur Standardbibliothek; deterministisch (sortierte Schleifen, keine Zufallszahlen).
"""
import math
from collections import defaultdict

HAUPTARTEN = ("buche", "fichte", "kiefer", "eiche")
SCHWELLE_RASTER = (0.0, 0.1, 0.2, 0.3, 0.4, 0.5)
RUHE_JAHRE = 10  # Spielannahme: ungenutzt nach mehr als einer BWI-Periode ohne Entnahme


def unterdrueckung_wzp(d, bal, G, zf):
    """u auf der Skala vollständiger Baumlisten aus Winkelzählprobe-Werten. Bedingt darauf, dass ein Baum in der
    Probe steht, zählt er selbst immer mit dem Zählfaktor zur Grundfläche des Traktecks: E[G_WZP | Baum gezählt]
    ≈ G + ZF, während BAL (Zahl stärkerer Bäume · ZF) erwartungstreu bleibt. BAL/(G - ZF) schätzt deshalb das BAL/G,
    das der Kern aus der vollständigen Baumliste rechnet (dort trägt ein Baum nur seine eigene Kreisfläche bei)."""
    gg = G - zf
    if gg <= 0:
        return 0.0
    return max(0.0, (bal / gg - 0.7) / 0.3) * 7.0 / d


def _u_stand3(d, bal, G):
    return max(0.0, (bal / G - 0.7) / 0.3) * 7.0 / d if G > 0 else 0.0


def _fit_gamma(reihen):
    g = 0.0
    for _ in range(200):
        s = sum(u * (y - m * math.exp(g * u)) for u, y, m, _ in reihen)
        h = sum(u * u * m * math.exp(g * u) for u, y, m, _ in reihen)
        if h <= 0:
            break
        st = s / h
        g += st
        if abs(st) < 1e-12:
            break
    return g


def _devianz(reihen, g):
    s = 0.0
    for u, y, m, _ in reihen:
        mu = m * math.exp(g * u)
        s += 2 * ((y * math.log(y / mu) if y > 0 else 0.0) - (y - mu))
    return s


def kalibriere_unterdrueckung(kk, obs, zuwachs):
    """gamma je Art und gemeinsame Schwelle u0. Quasi-Poisson-PML mit dem Zuwachsmodell als Offset (wie Stand 3);
    u auf Kern-Skala (unterdrueckung_wzp). Formwahl: Summe der Poisson-Devianz außerhalb der Stichprobe (10 Faltungen
    nach Trakten) über die Hauptarten, Raster SCHWELLE_RASTER; Stand-3-Form zum Vergleich. gamma übernommen, wenn
    gamma < 0 und |gamma| > 2 Standardfehler (Trakt-Cluster)."""
    daten = {}
    for art in sorted(zuwachs):
        z = zuwachs[art]
        sm = z["bonitaet_bezug_m"]
        reihen = []
        for o in kk.zuwachs_daten_art(obs, art):
            mu0 = math.exp(sum(z["b"][n] * kk.merkmal(o, n, sm) for n in z["variablen"]))
            reihen.append((o, max(0.0, o["ig"]), mu0))
        daten[art] = reihen

    def reihen_form(art, u0, stand3=False):
        out = []
        for o, y, m in daten[art]:
            if stand3:
                u = _u_stand3(o["d_fit"], o["bal"], o["G"])
            else:
                u = max(0.0, unterdrueckung_wzp(o["d_fit"], o["bal"], o["G"], kk.ZF) - u0)
            out.append((u, y, m, kk.fold(o)))
        return out

    def cv(reihen):
        s = 0.0
        for k in range(10):
            g = _fit_gamma([r for r in reihen if r[3] != k])
            s += _devianz([r for r in reihen if r[3] == k], g)
        return s

    formen = []
    for u0 in SCHWELLE_RASTER:
        je = {a: cv(reihen_form(a, u0)) for a in HAUPTARTEN}
        formen.append({"schwelle_u": u0, "skala": "BAL/(G - ZF)", "cv_devianz_je_art": je, "cv_devianz_summe": sum(je.values())})
    je3 = {a: cv(reihen_form(a, 0.0, stand3=True)) for a in HAUPTARTEN}
    stand3 = {"schwelle_u": 0.0, "skala": "BAL/G (WZP, Stand 3)", "cv_devianz_je_art": je3, "cv_devianz_summe": sum(je3.values())}
    ohne = {a: _devianz([(0.0, y, m, 0) for _, y, m in daten[a]], 0.0) for a in HAUPTARTEN}
    wahl = min(formen, key=lambda f: (f["cv_devianz_summe"], f["schwelle_u"]))
    u0 = wahl["schwelle_u"]

    erg = {}
    for art in sorted(daten):
        reihen = reihen_form(art, u0)
        if not reihen:
            continue
        g = _fit_gamma(reihen)
        h = sum(u * u * m * math.exp(g * u) for u, y, m, _ in reihen)
        cl = defaultdict(float)
        for (u, y, m, _), (o, _, _) in zip(reihen, daten[art]):
            cl[o["trakt"]] += u * (y - m * math.exp(g * u))
        se = math.sqrt(sum(v * v for v in cl.values())) / h if h > 0 else float("inf")
        uebernommen = g < 0 and abs(g) > 2 * se
        ge = g if uebernommen else 0.0
        klassen = []
        for lo, hi in ((0.0, 0.01), (0.01, 0.2), (0.2, 0.4), (0.4, 0.7), (0.7, 9.0)):
            sel = [(o, y, m) for o, y, m in daten[art] if lo <= unterdrueckung_wzp(o["d_fit"], o["bal"], o["G"], kk.ZF) < hi]
            if len(sel) < 10:
                continue
            g3 = zuwachs_gamma_stand3.get(art, 0.0)
            klassen.append({"u_kernskala": [lo, hi], "n": len(sel),
                            "ig_beob": sum(y for _, y, _ in sel) / len(sel),
                            "ig_ohne": sum(m for _, _, m in sel) / len(sel),
                            "ig_stand3": sum(m * math.exp(g3 * _u_stand3(o["d_fit"], o["bal"], o["G"])) for o, _, m in sel) / len(sel),
                            "ig_stand4": sum(m * math.exp(ge * max(0.0, unterdrueckung_wzp(o["d_fit"], o["bal"], o["G"], kk.ZF) - u0)) for o, _, m in sel) / len(sel)})
        erg[art] = {"gamma_geschaetzt": g, "se_trakt": se, "gamma": ge, "uebernommen": uebernommen,
                    "baeume": len(reihen), "baeume_mit_u_ueber_schwelle": sum(1 for r in reihen if r[0] > 0),
                    "nach_u": klassen}
    return {"schwelle_u": u0, "formwahl": formen, "stand3_form": stand3, "devianz_ohne_term_in_stichprobe": ohne,
            "arten": erg}


zuwachs_gamma_stand3 = {}


# ---------------------------------------------------------------------------------------------
# BWI-Prüfungen (genutzter Wald, Thüringen 2012-2022)
# ---------------------------------------------------------------------------------------------

def _lam_bwi(mort, o):
    b = mort["b"]
    return math.exp(b[f"art_{o['art']}"] + b["ln_bhd"] * math.log(o["d"]) + b["bhd_10"] * o["d"] / 10
                    + b["bal_10"] * o["bal"] / 10 + b["g_10"] * o["G"] / 10)


def _p(lam, o):
    e = o["t"] if o["fall"] != "genutzt" else o["t"] / 2
    return 1 - math.exp(-lam * e)


def pruefe_buche_dick(obs, mort, dick):
    """Tote Buchen der BWI Thüringen 2012-2022 nach BHD gegen das BWI-Grundmodell (wie geschätzt, ohne Faktor) und
    gegen das Grundmodell plus Alterssterben dicker Buchen. Genutzte Bäume zensiert (halbe Periode)."""
    z = [o for o in obs if o["periode"] == "bwi2012" and o["land"] == "16" and o["art"] == "buche"
         and o["fall"] in ("ueberlebt", "abgestorben", "genutzt")]
    tab = []
    for lo, hi in ((7, 20), (20, 40), (40, 60), (60, 80), (80, 300)):
        sel = [o for o in z if lo <= o["d"] < hi]
        if not sel:
            continue
        zus = lambda o: math.exp(dick["a"] + dick["b"] * (o["d"] - 80) / 10)
        tab.append({"bhd_cm": [lo, hi], "baeume": len(sel), "genutzt": sum(o["fall"] == "genutzt" for o in sel),
                    "tote_beob": sum(o["fall"] == "abgestorben" for o in sel),
                    "tote_grundmodell": sum(_p(_lam_bwi(mort, o), o) for o in sel),
                    "tote_grundmodell_plus_dick": sum(_p(_lam_bwi(mort, o) + zus(o), o) for o in sel)})
    return tab


def pruefe_dichtesterben(obs, mort, dichte, kz, gmax_fn):
    """BWI-Tote aller Arten 2012-2022 nach G/Gmax (Gmax wie in der Kalibrierung bei 30 m Oberhöhe, G des Traktecks auf
    Kern-Skala G - ZF) gegen Grundmodell und Grundmodell plus Dichtesterben (Zusatz durch den Faktor der
    Grundsterblichkeit geteilt, weil das Grundmodell hier mit den Kalamitätsjahren geschätzt ist). Nur Befund: die
    Grundfläche einer einzelnen Winkelzählprobe streut stark."""
    z = [o for o in obs if o["periode"] == "bwi2012" and o["land"] == "16" and o["fall"] in ("ueberlebt", "abgestorben", "genutzt")]
    ant = defaultdict(lambda: defaultdict(float))
    for o in z:
        ant[o["ecke"]][o["art"]] += 1.0
    gm = {}
    for e in sorted(ant):
        s = sum(ant[e].values())
        gm[e] = sum(v / s * gmax_fn(kz, a, 30.0) for a, v in sorted(ant[e].items()))
    f = mort["faktor_grundsterblichkeit"]
    tab = []
    for lo, hi in ((0, 0.6), (0.6, 0.8), (0.8, 0.9), (0.9, 1.0), (1.0, 99)):
        sel = [o for o in z if lo <= (o["G"] - 4.0) / gm[o["ecke"]] < hi]
        if not sel:
            continue
        def zus(o):
            g = max(1.0, o["G"] - 4.0)
            return dichte["lambda_max"] * min(1.0, o["bal"] / g) * math.exp(dichte["q"] * (g / gm[o["ecke"]] - 1)) / f
        tab.append({"g_je_gmax": [lo, hi], "baeume": len(sel), "tote_beob": sum(o["fall"] == "abgestorben" for o in sel),
                    "tote_grundmodell": sum(_p(_lam_bwi(mort, o), o) for o in sel),
                    "tote_mit_dichtesterben": sum(_p(_lam_bwi(mort, o) + zus(o), o) for o in sel)})
    return tab


def bwi_bestaende(kk, obs, W, zuwachs, gamma3, gamma4, u0, kz):
    """Reine Bestände Thüringens (Art >= 70 % der Grundfläche, G >= 12 m²/ha) je Bonitätsklasse und je Altersklasse:
    Stammzahl, Grundfläche, Dq, Anteil stark unterdrückter Stämme (u > 0,4 auf Kern-Skala), Grundflächenzuwachs der
    überlebenden Bäume der Art (je ha, durch den Anteil geteilt) beobachtet und nach dem Kern (Stand 2 ohne, Stand 3
    und Stand 4 mit Wachstumsminderung, jeweils mit u auf Kern-Skala, Jahresschritte), Tafelwert bei W."""
    zf = kk.ZF

    def ig(art, o, d, gamma, schwelle, stand3):
        z = zuwachs[art]
        oo = dict(o, d=d)
        oo.pop("d_fit", None)
        eta = sum(z["b"][n] * kk.merkmal(oo, n, z["bonitaet_bezug_m"]) for n in z["variablen"])
        if gamma:
            u = unterdrueckung_wzp(d, o["bal"], o["G"], zf)
            eta += gamma * (u if stand3 else max(0.0, u - schwelle))
        return math.exp(min(8.0, eta))

    def d_ende(art, o, gamma, schwelle, stand3):
        d, t = o["d"], o["t"]
        n = int(math.floor(t))
        for i in range(n + 1):
            dt = 1.0 if i < n else t - n
            if dt <= 0:
                break
            d = math.sqrt(d * d + 4 / math.pi * ig(art, o, d, gamma, schwelle, stand3) * dt)
        return d

    erg = {}
    for art in ("buche", "kiefer"):
        beob = {(o["ecke"], o["periode"], o["d"], o["dh"]): o for o in kk.zuwachs_daten_art(obs, art)}
        ecken = defaultdict(list)
        for o in obs:
            if o["land"] == "16":
                ecken[(o["ecke"], o["periode"])].append(o)
        zeilen = []
        for k in sorted(ecken):
            bl = ecken[k]
            G = bl[0]["G"]
            ga = sum(zf for o in bl if o["art"] == art)
            if G < 12 or ga / G < 0.7:
                continue
            w = W.get((k[0], art))
            alt = sorted(o["alter"] for o in bl if o["art"] == art and o["alter"])
            if w is None or not alt:
                continue
            N = sum(zf / kk.g_m2(o["d"]) for o in bl)
            e = {"w": w, "alter": alt[len(alt) // 2], "N": N, "G": G, "dq": bl[0]["dq"],
                 "u04": sum(zf / kk.g_m2(o["d"]) for o in bl if unterdrueckung_wzp(o["d"], o["bal"], G, zf) > 0.4) / N,
                 "beob": 0.0, "s2": 0.0, "s3": 0.0, "s4": 0.0, "n": 0}
            for o in bl:
                oo = beob.get((o["ecke"], o["periode"], o["d"], o["dh"]))
                if o["art"] != art or o["fall"] != "ueberlebt" or oo is None:
                    continue
                wg = zf / kk.g_m2(o["d"]) / (ga / G)
                e["beob"] += wg * (kk.g_m2(oo["d_ende"]) - kk.g_m2(o["d"])) / o["t"]
                for name, gm, sw, s3 in (("s2", 0.0, 0.0, False), ("s3", gamma3.get(art, 0.0), 0.0, True),
                                         ("s4", gamma4.get(art, 0.0), u0, False)):
                    e[name] += wg * (kk.g_m2(d_ende(art, oo, gm, sw, s3)) - kk.g_m2(o["d"])) / o["t"]
                e["n"] += 1
            if e["n"] >= 3:
                zeilen.append(e)

        def verdichte(gruppen, schluessel):
            tab = []
            for g in sorted(gruppen):
                v = gruppen[g]
                if len(v) < 15:
                    continue
                m = lambda f: sum(f(x) for x in v) / len(v)
                wm, am = m(lambda x: x["w"]), m(lambda x: x["alter"])
                t = kk.tafel_relativ(kz, kk.TAFEL[art], wm, am)
                tab.append({schluessel: g, "traktecken": len(v), "bonitaet_w_m": wm, "alter": am, "n_ha": m(lambda x: x["N"]),
                            "g_m2_ha": m(lambda x: x["G"]), "dq_cm": m(lambda x: x["dq"]),
                            "anteil_n_u_ueber_0_4": m(lambda x: x["u04"]),
                            "ig_beob_m2_ha_a": m(lambda x: x["beob"]), "ig_stand2": m(lambda x: x["s2"]),
                            "ig_stand3": m(lambda x: x["s3"]), "ig_stand4": m(lambda x: x["s4"]),
                            "tafel_ig_m2_ha_a": t[0] if t else None, "tafel_g_m2_ha": t[1] if t else None})
            return tab
        nach_bon, nach_alter = defaultdict(list), defaultdict(list)
        for e in zeilen:
            nach_bon[sum(1 for g in kk.BON_KLASSEN[art] if e["w"] >= g)].append(e)
            nach_alter[min(5, int(e["alter"] // 20)) * 20].append(e)
        erg[art] = {"nach_bonitaetsklasse": verdichte(nach_bon, "bonitaetsklasse"),
                    "nach_alter": verdichte(nach_alter, "altersklasse_ab")}
    return erg


# ---------------------------------------------------------------------------------------------
# Zusammenführen
# ---------------------------------------------------------------------------------------------

def staerke_stand4(aus, kk, kz, obs, W, gmax_fn, verjuengung_hoehe=None):
    """Ergänzt die Koeffizienten (Stand 3) um Stand 4; verändert aus."""
    zuw = aus["zuwachs"]["arten"]
    ud = aus["zuwachs"]["unterdrueckung"]
    gamma3 = dict(ud["gamma"])
    zuwachs_gamma_stand3.clear()
    zuwachs_gamma_stand3.update(gamma3)
    unt = kalibriere_unterdrueckung(kk, obs, zuw)
    gamma4 = {a: v["gamma"] for a, v in sorted(unt["arten"].items())}
    u0 = unt["schwelle_u"]
    aus["zuwachs"]["unterdrueckung"] = {
        "form": "ig × exp(gamma_Art · max(0, u - schwelle_u)), u = max(0, (BAL/G - 0,7)/0,3) · 7/BHD mit BAL/G aus der "
                "vollständigen Baumliste",
        "regel": "Schätzung mit dem Zuwachsmodell als Offset (Quasi-Poisson-PML), BAL/G der Winkelzählprobe als "
                 "BAL/(G - ZF) auf Kern-Skala gebracht; schwelle_u gemeinsam für die Hauptarten nach der Devianz außerhalb "
                 "der Stichprobe (10 Faltungen nach Trakten); gamma übernommen, wenn gamma < 0 und |gamma| > 2 SE",
        "gamma": gamma4, "schwelle_u": u0, "schaetzung": unt,
        "stand3": {"gamma": gamma3, "form": ud["form"], "befund": "Stand 3 rechnete u mit BAL/G der Winkelzählprobe; dort "
                   "zählt der Baum selbst mit dem Zählfaktor zu G, BAL/G ist deshalb kleiner als in der vollständigen "
                   "Liste des Kerns. Im Kern war u für dünne Bäume dadurch bis etwa 1,6-mal so groß wie bei der Schätzung."}}
    dick = aus["mortalitaet"]["buche_dick"]
    dick["nur_ungenutzt"] = True
    dick["ruhe_jahre"] = RUHE_JAHRE
    dick["regel_stand4"] = ("nur in ungenutzten Beständen (Kern: standort.nutzung = 'ungenutzt' oder mehr als ruhe_jahre "
                            "ohne Entnahme durch einen Eingriff); im genutzten Wald gilt das BWI-Grundmodell allein")
    dick["pruefung_bwi_thueringen_2012_2022"] = pruefe_buche_dick(obs, aus["mortalitaet"], dick)
    aus["mortalitaet"]["dichtesterben"]["pruefung_bwi_thueringen_2012_2022"] = pruefe_dichtesterben(
        obs, aus["mortalitaet"], aus["mortalitaet"]["dichtesterben"], kz, gmax_fn)
    # Prüfwerte: ig mit der neuen Form; p_tod ohne Alterssterben (Prüfwerte gelten für den genutzten Wald)
    for f in aus["pruefwerte"]:
        if f.get("ig") is not None:
            u = _u_stand3(f["bhd"], f["bal"], f["G"])
            ig2 = f["ig"] / math.exp(gamma3.get(f["art"], 0.0) * u)
            f["ig"] = ig2 * math.exp(gamma4.get(f["art"], 0.0) * max(0.0, u - u0))
        if f.get("p_tod") is not None and f["art"] == "buche":
            lam = -math.log(1 - f["p_tod"]) - math.exp(dick["a"] + dick["b"] * (f["bhd"] - 80) / 10)
            f["p_tod"] = 1 - math.exp(-lam)
    if verjuengung_hoehe is not None:
        aus["verjuengung"]["hoehenzuwachs_stand4"] = verjuengung_hoehe
    aus["stand4"] = {
        "teile": ["zuwachs.unterdrueckung (Skala, Schwelle, gamma)", "mortalitaet.buche_dick (nur ungenutzt)",
                  "verjuengung.hoehenzuwachs_stand4"],
        "pruefung_bwi_bestaende": bwi_bestaende(kk, obs, W, zuw, gamma3, gamma4, u0, kz)}
    aus["erzeugt"]["stand"] = 4
    aus["erzeugt"]["hinweis"] = ("Zwei Läufe mit denselben Daten ergeben dieselbe Datei. Stand 4: BWI-Ordner, "
                                 "--exploratorien, --stand3 und --stand4; ohne --stand4 entsteht Stand 3.")
    return aus


# ---------------------------------------------------------------------------------------------
# 4. Licht-Höhenzuwachs der Verjüngung je Art
# ---------------------------------------------------------------------------------------------

def _logistisch(x, a, b, c):
    return a / (1 + math.exp(b - c * x))


def _passe_an(punkte, e_fest=None):
    """Kleinste Quadrate auf der log-Skala für iH = b · H^e · L/(L + k) (H in cm, L in %, iH in cm/a): k auf dem Raster
    0,1 … 200, b und e je k geschlossen (e fest, wenn nur eine Ausgangshöhe belegt ist)."""
    best = None
    for i in range(1, 2001):
        k = 0.1 * i
        X = [math.log(H) for H, L, y in punkte]
        Y = [math.log(y) - math.log(L / (L + k)) for H, L, y in punkte]
        mx, my = sum(X) / len(X), sum(Y) / len(Y)
        sxx = sum((x - mx) ** 2 for x in X)
        if e_fest is None and sxx > 0:
            e = sum((x - mx) * (y - my) for x, y in zip(X, Y)) / sxx
        else:
            e = e_fest
        lb = my - e * mx
        ss = sum((y - lb - e * x) ** 2 for x, y in zip(X, Y))
        if best is None or ss < best[0] - 1e-15:
            best = (ss, math.exp(lb), e, k)
    ss, b, e, k = best
    return {"b": b, "e": e, "k": k, "rmse_log": math.sqrt(ss / len(punkte)), "stuetzpunkte": len(punkte)}


def verjuengung_hoehenzuwachs(kz, vp=None):
    """Eigene Form iH = b · H^e · L/(L + k) (cm/a; H Ausgangshöhe in cm, L Bodenlicht in %) für die Tanne, die bis Stand 3
    den Höhenzuwachs der Buche lieh. Stützpunkte: die veröffentlichte Gleichung kk-hoehe-licht-tanne-* (Terminaltrieb =
    a · H^b · PACL^c, Ardennen, 52 Tannen), ausgewertet nur innerhalb ihres Datenbereichs (H 20–400 cm, PACL 2–20 %);
    a als Mittel aus vorwüchsigen und unterdrückten Pflanzen. Die Sättigungsform L/(L + k) ersetzt die Potenz, die über
    den Datenbereich hinaus unbegrenzt wüchse. Buche und Eiche behalten die Ligot-Form (vm-hoehe-licht-*); übrige Arten
    unverändert (Spielannahme)."""
    w = lambda i: kz[i]["wert"]
    hoehen = (20, 50, 100, 200, 400)
    licht = (2, 5, 10, 15, 20)
    a = w("kk-hoehe-licht-tanne-a") + w("kk-hoehe-licht-tanne-a-unterdrueckt") / 2
    b, c = w("kk-hoehe-licht-tanne-b"), w("kk-hoehe-licht-tanne-c")
    pk = [(H, L, a * H ** b * L ** c) for H in hoehen for L in licht]
    f = _passe_an(pk)
    f = {k: (round(v, 6) if isinstance(v, float) else v) for k, v in f.items()}
    return {"form": "iH (cm/a) = b · H^e · L/(L + k), H = Höhe in cm (Klassenmitte), L = Bodenlicht in %; ab 3 m mal "
                    "hoehenzuwachs_faktor_ueber_3m wie bei allen Arten",
            "arten": {"tanne": dict(f, kennzahlen=["kk-hoehe-licht-tanne-a", "kk-hoehe-licht-tanne-a-unterdrueckt",
                                                   "kk-hoehe-licht-tanne-b", "kk-hoehe-licht-tanne-c"],
                                    bereich_licht_prozent=[licht[0], licht[-1]], bereich_hoehe_cm=[hoehen[0], hoehen[-1]])},
            "uebrige": "Buche und Eiche: Ligot-Form (vm-hoehe-licht-*); Fichte, Douglasie, Edellaubholz wie Buche, Kiefer, "
                       "Lärche und ALN wie Eiche (Spielannahme, unverändert; für Edellaubholz fand sich keine frei "
                       "zugängliche Messreihe mit Zahlen)"}


def installiere_hoehenzuwachs(stand3, hz):
    """Ersetzt die Wachstumsfunktion der Stand-3-Kalibrierung, damit Ansamung und Gleichgewichte mit dem Höhenzuwachs
    von Stand 4 gerechnet werden (gleiche Rechnung wie im Kern, verjuengung.js → hoehenzuwachs)."""
    alt = stand3._wachstum

    def neu(p, art, L, h):
        f = hz["arten"].get(art)
        if f is None:
            return alt(p, art, L, h)
        return f["b"] * (h * 100) ** f["e"] * L / (L + f["k"]) / 100.0  # wie verjuengung.js
    stand3._wachstum = neu
