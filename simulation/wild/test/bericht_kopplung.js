// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Tabellen der gekoppelten Prüfläufe für PRUEFBERICHT.md, Abschnitt 8 (kein Test).
//   node simulation/wild/test/bericht_kopplung.js

import * as W from '../index.js';
import { buchenLauf, einzelversuch, wenigeHektar, angebotAlt, parameterAlt, BUCHENLAUF_ARTEN } from './kopplungslauf.js';

const P = W.PARAMETER;
const f = (x, d = 0) => (x == null ? '–' : x.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d }));
const ALT = { P: parameterAlt(), angebotFn: angebotAlt };
const NAMEN = { tanne: 'Tanne', eiche: 'Eiche', alh: 'Edellaubholz', buche: 'Buche' };

console.log('\n### Einzelversuch (Fichtenschirm, 1 000 Pflanzen/ha je Art, Wilddichte fest, gewarteter Zaun)\n');
console.log('Relatives Überleben ohne/mit Zaun nach 20 (6) Jahren; mittlere Höhe in der Schicht ohne/mit Zaun nach 20 Jahren (m).\n');
console.log('| Wild | Licht % | Kopplung | ' + Object.values(NAMEN).join(' | ') + ' |');
console.log('|---|---|---|---|---|---|---|');
const lagen = [
  ['Reh (Referenz)', { reh: P.arten.reh.referenzdichte }],
  ['Reh + Rot (Referenz)', { reh: P.arten.reh.referenzdichte, rot: P.arten.rot.referenzdichte }],
];
for (const [name, dichte] of lagen) {
  for (const licht of [5, 15]) {
    for (const [kop, o] of [['vorher', ALT], ['nachher', {}]]) {
      const arten = Object.keys(NAMEN);
      const r = (zaun, jahre) => einzelversuch({ arten, licht, dichte, zaun, jahre, ...o });
      const a20 = r(false, 20); const z20 = r(true, 20); const a6 = r(false, 6); const z6 = r(true, 6);
      const zellen = arten.map((a) => `${f(a20[a].leben / z20[a].leben, 2)} (${f(a6[a].leben / z6[a].leben, 2)}); ${f(a20[a].hoehe, 1)}/${f(z20[a].hoehe, 1)}`);
      console.log(`| ${name} | ${licht} | ${kop} | ${zellen.join(' | ')} |`);
    }
  }
}

console.log('\n### Buchen-Altbestand mit Naturverjüngung, 1 000 ha Eigenjagd, nur Rehwild\n');
console.log('Je Art: Pflanzen/ha (Schicht + eingewachsene Bäume), davon über 1,3 m, mittlere Höhe (m), Anteil an den Pflanzen über 1,3 m (%).\n');
console.log('| Abschuss | Rehe/100 ha | Zaun | Jahr | ' + BUCHENLAUF_ARTEN.map((a) => NAMEN[a]).join(' | ') + ' | Verbiss Ta/Ei/ALH/Bu % |');
console.log('|---|---|---|---|---|---|---|---|---|');
for (const af of [0.5, 1, 2]) {
  for (const zaun of [false, true]) {
    const r = buchenLauf({ zaun, abschussFaktor: af });
    for (const j of [10, 20]) {
      const s = r.stich[j];
      const z = BUCHENLAUF_ARTEN.map((a) => {
        const x = s.arten[a];
        return `${f(x.n + x.einwuchsBaeume)} / ${f(x.ueber13 + x.einwuchsBaeume)} / ${f(x.hoehe, 1)} / ${f(100 * x.anteilUeber13)}`;
      });
      const vb = ['tanne', 'eiche', 'alh', 'buche'].map((a) => f(100 * s.verbiss[a], 1)).join('/');
      console.log(`| ${af} × | ${f(s.rehdichte, 1)} | ${zaun ? 'ja' : 'nein'} | ${j} | ${z.join(' | ')} | ${vb} |`);
    }
  }
}

console.log('\n### Szenario „Wenige Hektar“, Fichtenbestand (je ha, Startwert 1)\n');
console.log('| Plan | Jahr | Tanne Pflanzen | Tanne über 1,3 m | Tanne Höhe m | Buche Pflanzen | Buche über 1,3 m |');
console.log('|---|---|---|---|---|---|---|');
for (const plan of ['fichtenumbau_zaun', 'fichtenumbau_ohne_zaun']) {
  const r = await wenigeHektar(plan);
  for (const j of [10, 20]) {
    const t = r[j].tanne; const b = r[j].buche;
    console.log(`| ${plan === 'fichtenumbau_zaun' ? 'mit Zaun' : 'ohne Zaun'} | ${j} | ${f(t.n + t.einwuchsBaeume)} | ${f(t.ueber13 + t.einwuchsBaeume)} | ${f(t.hoehe, 2)} | ${f(b.n + b.einwuchsBaeume)} | ${f(b.ueber13 + b.einwuchsBaeume)} |`);
  }
}
