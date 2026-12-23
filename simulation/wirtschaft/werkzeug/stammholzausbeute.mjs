// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Einstellung der Stammholzausbeute (sa-stammholzausbeute) an der Thüringer Einschlagsstatistik 2013–2022, angewandt auf
// die verdichtete Durchmesserverteilung der in der BWI 2012–2022 genutzten Thüringer Probebäume. Ein Stellvertreterbaum
// je Klasse und Art (Klassenmitte), Höhe aus der Höhenkurve des Kerns (Bonität 28 m, Grundfläche 30 m²/ha).
//
//   node simulation/wirtschaft/werkzeug/stammholzausbeute.mjs                 eigener Weg (ausbeute_prozent)
//   node simulation/wirtschaft/werkzeug/stammholzausbeute.mjs --schaftform    mit Zusatzmodul Schaftform
//                                                                              (ausbeute_prozent_zusatz_schaftform)
// Gibt die Werte aus und vergleicht mit annahmen.json; schreibt nichts.

import * as W from '../index.js';
import * as K from '../../kern/index.js';
import { parametersatz, annahmen } from '../daten.js';

const mitSchaftform = process.argv.includes('--schaftform');
const feld = mitSchaftform ? 'ausbeute_prozent_zusatz_schaftform' : 'ausbeute_prozent';
const zusatz = mitSchaftform ? await W.ladeZusatzmodule(['schaftform']) : {};
if (mitSchaftform && !zusatz.schaftform) throw new Error('Zusatzmodul Schaftform fehlt.');
const kennzahlen = Object.values(W.KENNZAHLENDATEIEN).flat();
const GRUPPEN = ['fichte', 'kiefer', 'buche', 'eiche'];

/** Zahlenzugriff mit einer angenommenen Ausbeute (Prozent) in allen Gruppen. */
function zahlenMit(p) {
  const satz = Object.fromEntries(GRUPPEN.map((g) => [g, p]));
  const z = W.erzeugeZahlen({ parametersatz, kennzahlen, annahmen: annahmen.map((a) => (a.id === 'sa-stammholzausbeute' ? { ...a, [feld]: satz } : a)) });
  W.aktiviereZusatzmodule({ zahlen: z, kern: K }, zusatz);
  return z;
}

/** Stammholzanteil am Verkauf (%) für die BWI-Nutzungsverteilung einer Gruppe. */
function anteil(z, gruppe) {
  const t = z.eintrag('wm-bwi-th-nutzung-bhd-verteilung').tabelle;
  let st = 0;
  let ve = 0;
  for (const [art, aAnteil] of Object.entries(t.artenanteil_volumen_prozent[gruppe])) {
    t.klassen_cm.forEach(([lo, hi], i) => {
      const w = (aAnteil / 100) * t.anteil_volumen_prozent[gruppe][i];
      const bhd = hi == null ? lo + 5 : (lo + hi) / 2;
      if (!(w > 0) || bhd <= 7.5) return;
      const hoehe = K.hoehenkurve(art, bhd, { bonitaet: 28, G: 30, Dq: bhd });
      const volumen = K.volumen(art, bhd, hoehe);
      const s = W.summen(W.sortiereBaum({ art, bhd, hoehe, volumen }, { zahlen: z, anzahl: w / volumen }));
      st += s.stammholz;
      ve += s.verkauf;
    });
  }
  return (100 * st) / ve;
}

const heute = annahmen.find((a) => a.id === 'sa-stammholzausbeute')[feld] ?? {};
for (const g of GRUPPEN) {
  const ziel = zahlenMit(100).wert(`wm-th-stammholzanteil-${g}-2013-2022`);
  let lo = 0;
  let hi = 100;
  if (anteil(zahlenMit(100), g) <= ziel) lo = 100;
  else for (let i = 0; i < 30; i++) {
    const m = (lo + hi) / 2;
    if (anteil(zahlenMit(m), g) > ziel) hi = m;
    else lo = m;
  }
  const p = Math.round(((lo + hi) / 2) * 10) / 10;
  console.log(`${g.padEnd(7)} Ausbeute ${p.toFixed(1)} % (annahmen.json: ${heute[g] ?? 'fehlt'}) – Modell ${anteil(zahlenMit(p), g).toFixed(2)} %, Statistik ${ziel} %, ohne Ausbeuteabzug ${anteil(zahlenMit(100), g).toFixed(1)} %`);
}
