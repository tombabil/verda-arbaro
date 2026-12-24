#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 Tom Bombadil
"""Gemessener Zuwachs der Bundeswaldinventur gegen die Ertragstafeln der NW-FVA (Volumen und Grundfläche).

Aufruf: python3 bwi_tafelvergleich.py DATENORDNER

DATENORDNER enthält die Dateien von lade_bwi_api.py (plot_*, tree_*) für die Länder 16, 15, 6, 3 und 14 mit bwi2002,
bwi2012 und bwi2022. Braucht numpy. Grundlage der Kennzahlen et-tafelverhaeltnis-bwi-g-th-* und -v-th-*.

Verfahren: annähernd reine, gleichaltrige Traktecken (Anteil der Art >= 80 %, Alter 30 bis 110 oder 150 Jahre, mindestens
drei überlebende Bäume des Hauptbestands). Volumen je Baum nach der Volumenfunktion des Kerns; Höhen nicht gemessener
Bäume über die Höhenkurve des Kerns, auf die Höhenmessbäume der Ecke gestellt. Tafelwert: Bonität aus der gemessenen Höhe
(als Oberhöhe oder als Mittelhöhe gedeutet), nach dem Bestockungsgrad korrigiert und mit dem Verhältnis Volumenfunktion
zu Tafel am Mittelstamm umgerechnet; zum Vergleich auch mit der Tafelformzahl. Bereich: 90 % aus 500 Ziehungen über Trakte.
Fester Startwert, daher wiederholbar.
"""
import collections
import csv
import datetime
import json
import math
import os
import sys

import numpy as np

from bwi_zuwachs import stand
from kalibriere_kern import formzahl

HIER = os.path.dirname(os.path.abspath(__file__))
D = ''
KW = {e['id']: e for e in json.load(open(os.path.join(HIER, '../../wissen/zahlen/ertragstafeln-wachstum.json'), encoding='utf-8'))}
KO = json.load(open(os.path.join(HIER, '../../simulation/kern/koeffizienten.json'), encoding='utf-8'))
K = {i: e for i, e in KW.items() if 'reihe' in e}
ART = {'Eiche': ({'110', '111'}, 'eiche', 'ei', [33, 30, 27, 24, 21]), 'Buche': ({'100'}, 'buche', 'bu', [40.5, 36.5, 32.5, 28.5, 24.5]), 'Fichte': ({'10'}, 'fichte', 'fi', [43, 39, 35, 31, 27]), 'Kiefer': ({'20'}, 'kiefer', 'ki', [37, 33, 29, 25, 21])}
# Tafelzuwachs bei Bestockungsgrad 0,8 und 1,2 (et-bestockungsgrad-zuwachsfaktor-*)
KORR = {'Eiche': (0.86, 1.12), 'Buche': (0.87, 1.1), 'Fichte': (0.87, 1.12), 'Kiefer': (0.87, 1.08)}
# Klimafaktoren der NW-FVA (Praxistest 2025, Tab. 2), nur zum Vergleich ausgegeben
NWFVA = {'Eiche': dict(ST=1, HE=1, NI=1), 'Buche': dict(ST=0.65, HE=0.74, NI=0.77), 'Fichte': dict(ST=0.8, NI=0.89), 'Kiefer': dict(ST=0.84, NI=0.8)}
LAND = {'16': 'TH', '15': 'ST', '6': 'HE', '3': 'NI', '14': 'SN'}
f = lambda x: float(x) if x not in ('', None) else None


def tz(s, h, g, a):
    k = 'et-{}-h{}-{}'.format(s, str(h).replace('.', ''), g)
    r = K[k]['reihe']
    return float(np.interp(a, [q[0] for q in r], [q[1] for q in r]))


def tafelform(art, d, h):
    """Stammvolumen im Maß der Ertragstafel (Anpassung an Vorrat, Grundfläche und Höhe der Tafeln)."""
    v = KO['volumen']['tafelformzahl'][KO['arten'][art]['tafel']]
    b, g = (v['b'], v['gueltigkeit'])
    d_ = min(max(d, g['dg_cm'][0]), g['dg_cm'][1])
    h_ = min(max(h, g['hg_m'][0]), g['hg_m'][1])
    return (b[0] + b[1] / d_ + b[2] / h_ + b[3] * d_ / h_) * math.pi * (d / 200) ** 2 * h


def kernform(art, d, h):
    """Stammvolumen nach der Volumenfunktion des Kerns (TreeGrOSS, NW-FVA)."""
    return formzahl(KO['volumen'], art, d, h) * math.pi * (d / 200) ** 2 * h


VOL = {'treegross': kernform, 'tafelform': tafelform}


# Höhenkurve des Kerns bei mittlerer Bonität; nur als Form für die Übertragung auf ungemessene Bäume
def kurve(art, d, G, dq):
    h = KO['hoehe']['arten'][art]
    x = {'0': 1, 'bonitaet': 0, 'g': G, 'ln_rel_bhd': math.log(d / dq)}
    a = b = 0
    for n, w in h['b'].items():
        t, r = n.split('_', 1)
        if t == 'a':
            a += w * x[r]
        else:
            b += w * x[r]
    return 1.3 + (d / (a + b * d)) ** h['exponent_p'] if a + b * d > 0 else None


def lade(l, j):
    P = {p['id']: p for p in csv.DictReader(open(os.path.join(D, f'plot_{l}_bwi{j}.csv')))}
    E = collections.defaultdict(dict)
    for t in csv.DictReader(open(os.path.join(D, f'tree_{l}_bwi{j}.csv'))):
        k = t['intkey'].rsplit('_', 1)[0]
        E[k.rsplit('-', 2)[0]][k] = t
    return (P, E)
C = {}


def inv(l, j):
    if (l, j) not in C:
        C[l, j] = lade(l, j)
    return C[l, j]
steht = lambda t: stand(t) in ('0', '1') and t['stand_layer'] in ('1', '2', '3') and ((f(t['dbh']) or 0) >= 70)


def hoehenfaktor(E, codes, art, G, dq):
    q = []
    for t in E.values():
        if steht(t) and t['tree_species'] in codes and t['tree_height'] and (t['stand_layer'] == '1'):
            h = kurve(art, f(t['dbh']) / 10, G, dq)
            if h:
                q.append((f(t['tree_height']) / 10 - 1.3) / (h - 1.3))
    return (float(np.median(q)) if len(q) > 2 else float(np.mean(q)), len(q)) if q else (None, 0)


def ernte(l, a, b, name, hg, form='treegross', hmin=1):
    codes, art, s, hs = ART[name]
    P1, E1 = inv(l, a)
    P2, E2 = inv(l, b)
    out = []
    for e, T1 in E1.items():
        T2 = E2.get(e)
        if not T2:
            continue
        alle = [t for t in T1.values() if steht(t)]
        if not alle or sum((t['tree_species'] in codes for t in alle)) / len(alle) < 0.8:
            continue
        G = 4 * len(alle)
        dq = math.sqrt(1 / np.mean([1 / (f(t['dbh']) / 10) ** 2 for t in alle]))
        a2 = [t for t in T2.values() if steht(t)]
        if not a2:
            continue
        G2 = 4 * len(a2)
        dq2 = math.sqrt(1 / np.mean([1 / (f(t['dbh']) / 10) ** 2 for t in a2]))
        rs = []
        for k, t2 in T2.items():
            t1 = T1.get(k)
            if not t1 or stand(t2) != '1' or stand(t1) not in ('0', '1') or (t1['tree_species'] != t2['tree_species']) or (t1['tree_species'] not in codes) or (t1['stand_layer'] != '1'):
                continue
            d1, d2, al = (f(t1['dbh']), f(t2['dbh']), f(t1['tree_age']))
            if not d1 or not d2 or (not al) or (d1 < 70) or (t1['dbh_height'] not in ('', '130')) or (t2['dbh_height'] not in ('', '130')):
                continue
            dt = 10.0
            q1, q2 = (P1.get(t1['plot_id'], {}).get('acquisition_date'), P2.get(t2['plot_id'], {}).get('acquisition_date'))
            if q1 and q2:
                v = (datetime.date.fromisoformat(q2[:10]) - datetime.date.fromisoformat(q1[:10])).days / 365.25
                if 7 < v < 13:
                    dt = v
            r = (d2 * d2 / d1 / d1 - 1) / dt
            if -0.02 < r < 0.5:
                rs.append((d1 / 10, d2 / 10, al, dt, f(t1['tree_height']), r))
        if len(rs) < 3:
            continue
        alter = float(np.median([r[2] for r in rs]))
        if not 30 <= alter <= (150 if name in ('Eiche', 'Buche') else 110) or np.ptp([r[2] for r in rs]) > 40:
            continue
        f1, n1 = hoehenfaktor(T1, codes, art, G, dq)
        f2, n2 = hoehenfaktor(T2, codes, art, G2, dq2)
        if n1 < hmin or n2 < hmin:
            continue
        hm = [r[4] / 10 for r in rs if r[4]]
        if not hm:
            continue
        hm = np.mean(hm)
        H = [tz(s, h, hg, alter) for h in hs][::-1]
        ix = float(np.interp(hm, H, range(len(H))))
        j = min(int(ix), len(H) - 2)
        w = ix - j
        BB = hs[::-1]
        F = lambda g, x: (1 - w) * tz(s, BB[j], g, x) + w * tz(s, BB[j + 1], g, x)
        V = VOL[form]
        rel = []
        relg = []
        for d1, d2, _, dt, _, r in rs:
            k1, k2 = (kurve(art, d1, G, dq), kurve(art, d2, G2, dq2))
            if not k1 or not k2:
                continue
            h1, h2 = (1.3 + (k1 - 1.3) * f1, 1.3 + (k2 - 1.3) * f2)
            rel.append((V(art, d2, h2) - V(art, d1, h1)) / dt / (math.pi * (d1 / 200) ** 2))
            relg.append(r)
        if not rel:
            continue
        gt = F('grundflaeche', alter)
        lo, hi = KORR[name]
        b0 = G / gt
        kor = float(np.interp(b0, [0.2, 0.8, 1, 1.2, 1.5], [lo - (1 - lo) * 3 * 0.9, lo, 1, hi, hi + 0.1]))
        dg, h_ = (F('dg', alter + 5), F('mittelhoehe', alter + 5))
        um = F('grundflaeche', alter + 5) / (math.pi * (dg / 200) ** 2) * V(art, dg, h_) / F('vorrat', alter + 5) if form == 'treegross' else 1
        iv = (F('lfd-zuwachs', alter + 5) + F('lfd-zuwachs', alter + 10)) / 2 * kor
        ig = (F('lfd-g-zuwachs', alter + 5) + F('lfd-g-zuwachs', alter + 10)) / 2 * kor
        out.append((e.split('-')[2], G * np.mean(rel), iv * um, G * np.mean(relg), ig, b0, alter, um, f2, f1, iv))
    return out


def boot(o, m, t, rng):
    cl = [x[0] for x in o]
    u = sorted(set(cl))
    ix = {q: [i for i, c in enumerate(cl) if c == q] for q in u}
    A = np.array([[x[m], x[t]] for x in o])
    R = []
    for _ in range(500):
        s = [i for q in rng.choice(u, len(u)) for i in ix[q]]
        z = A[s].sum(0)
        R.append(z[0] / z[1])
    z = A.sum(0)
    return (z[0] / z[1], *np.percentile(R, [5, 95]))


if __name__ == '__main__':
    D = sys.argv[1]
    rng = np.random.default_rng(3)
    print('Verhältnis gemessen/Tafel (90-%-Bereich, Trakt-Bootstrap); V=Volumen, G=Grundfläche, dieselben Ecken')
    for hg in ('oberhoehe', 'mittelhoehe'):
        for form in ('treegross', 'tafelform'):
            print('##', hg, form)
            for name in ART:
                for l, n in LAND.items():
                    z = []
                    for a, b in (('2002', '2012'), ('2012', '2022')):
                        o = ernte(l, a, b, name, hg, form)
                        if len(o) < 15:
                            z.append(f'n={len(o)} zu wenig')
                            continue
                        v = boot(o, 1, 2, rng)
                        g = boot(o, 3, 4, rng)
                        z.append(f'n={len(o)} V {v[0]:.2f} ({v[1]:.2f}-{v[2]:.2f}) G {g[0]:.2f} ({g[1]:.2f}-{g[2]:.2f}) um={np.mean([x[7] for x in o]):.2f}')
                    print(name, n, 'NWFVA', NWFVA[name].get(n, '-'), '|', ' | '.join(z), flush=True)
