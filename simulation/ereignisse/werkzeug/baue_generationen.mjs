// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Buchdrucker-Generationen je Höhenstufe und Jahr aus gemessenen DWD-Tageswerten (CC BY 4.0). Grundlage für die
// Eichung des Käfermodells mit Tageswetter; schreibt zusatz/tageswetter-dwd/generationen.json.
//   node simulation/ereignisse/werkzeug/baue_generationen.mjs <Ordner historisch> <Ordner laufend> [--pruefen]
// Fehlende Tage einer Station werden aus der Ersatzstation mit dem mittleren Monatsunterschied ergänzt, fehlender
// Sonnenschein durch das Monatsmittel.

import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { liesStation } from './dwd_lesen.mjs';
import { buchdruckerPhaenologie } from '../phaenologie.js';
import { generationenDerLage } from '../kaeferTageswetter.js';
import { globalstrahlung } from '../wasserbilanz.js';

const ZIEL = fileURLToPath(new URL('../zusatz/tageswetter-dwd/generationen.json', import.meta.url));
const STUFEN = {
  planar_kollin: { station: 'Erfurt-Weimar', kennung: '01270', ersatz: '00198' },
  submontan: { station: 'Schleiz', kennung: '04464', ersatz: '03231' },
  montan: { station: 'Neuhaus am Rennweg', kennung: '03513', ersatz: '04501' },
};
const [VON, BIS] = [1995, 2026];
const mittel = (a) => a.reduce((x, y) => x + y, 0) / a.length;

function reihe(ordner, S) {
  const saison = (d) => d.jahr >= VON && d.jahr <= BIS && d.monat >= 3 && d.monat <= 10;
  const a = new Map(liesStation(ordner, S.kennung).filter(saison).map((d) => [`${d.jahr}-${d.tag}`, d]));
  const b = new Map(liesStation(ordner, S.ersatz).filter(saison).map((d) => [`${d.jahr}-${d.tag}`, d]));
  const diff = {}; const sonne = {};
  for (const [k, d] of a) {
    const e = b.get(k);
    if (e) for (const g of ['tmittel', 'tmax']) if (d[g] != null && e[g] != null) ((diff[g] ??= {})[d.monat] ??= []).push(d[g] - e[g]);
    if (d.sonne != null) (sonne[d.monat] ??= []).push(d.sonne);
  }
  let ergaenzt = 0;
  const jahre = {};
  for (const [k, e] of new Map([...b, ...a])) {
    const d = a.get(k) ?? { jahr: e.jahr, monat: e.monat, tag: e.tag, tmittel: null, tmax: null, sonne: null };
    const x = { tag: d.tag };
    for (const g of ['tmittel', 'tmax']) {
      x[g] = d[g];
      if (x[g] == null) { const f = b.get(k)?.[g]; if (f == null) throw new Error(`${S.station} ${k}: ${g} fehlt auch in der Ersatzstation`); x[g] = f + mittel(diff[g][d.monat]); if (g === 'tmittel') ergaenzt++; }
    }
    x.strahlung = globalstrahlung(d.sonne ?? b.get(k)?.sonne ?? mittel(sonne[d.monat]), d.tag);
    (jahre[d.jahr] ??= []).push(x);
  }
  return { jahre, ergaenzt };
}

const ordner = process.argv.slice(2).filter((a) => !a.startsWith('--'));
if (ordner.length < 2) { console.error('Ordner der historischen und der laufenden Tageswerte angeben'); process.exit(2); }
const aus = {
  _hinweis: 'Erzeugt von werkzeug/baue_generationen.mjs; nicht von Hand ändern. Wirksame Generationen des Buchdruckers je Höhenstufe (fertige + Anteil der begonnenen), Mittel über kühlere bis wärmere Lagen, Rinde so warm wie die Luft (Spielannahme kaefer-tageswetter-rinde).',
  _quelle: 'Datenbasis: Deutscher Wetterdienst, Climate Data Center, Tägliche Stationsbeobachtungen (KL) v24.3 und laufende Werte 2026, eigene Auswertung', _lizenz: 'CC BY 4.0',
  stationen: {}, generationen: {}, befallsbeginn: {},
};
for (const [k, S] of Object.entries(STUFEN)) {
  const { jahre, ergaenzt } = reihe(ordner, S);
  aus.stationen[k] = { station: S.station, ergaenzteTage: ergaenzt };
  for (let j = VON; j <= BIS; j++) {
    if (jahre[j].length !== 245) throw new Error(`${S.station} ${j}: ${jahre[j].length} statt 245 Tage`);
    (aus.generationen[j] ??= {})[k] = +generationenDerLage(jahre[j], k).toFixed(3);
    (aus.befallsbeginn[j] ??= {})[k] = buchdruckerPhaenologie(jahre[j], { hoehenstufe: k }).befallsbeginn;
  }
}
const text = `${JSON.stringify(aus, null, 1).replace(/\{\s+("planar_kollin": [\d.]+,)\s+("submontan": [\d.]+,)\s+("montan": [\d.]+)\s+\}/g, '{ $1 $2 $3 }')}\n`;
if (process.argv.includes('--pruefen')) {
  if (fs.readFileSync(ZIEL, 'utf8') !== text) { console.error('generationen.json ist nicht aktuell'); process.exit(1); }
  console.log('generationen.json ist aktuell');
} else { fs.writeFileSync(ZIEL, text); console.log('generationen.json geschrieben'); }
