// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Gibt die Vergleichstabellen für PRUEFBERICHT.md als Markdown aus:
//   node simulation/kern/test/bericht.js

import { KOEFFIZIENTEN as K } from '../arten.js';
import * as S from '../index.js';
import { TAFELN, tafelLauf, abweichung, hainichLauf, keulaLauf, wert } from './hilfen.js';

const f = (x, n = 1) => (x == null ? '–' : x.toFixed(n).replace('.', ','));
const p = (x) => (x == null ? '–' : `${x >= 0 ? '+' : ''}${x.toFixed(0)}`);
const zeilen = [];
const aus = (s = '') => zeilen.push(s);

aus('### Ertragstafelvergleich (Zuwachsniveau 2002–2012, Ertragsklasse I)');
aus();
for (const t of TAFELN) {
  const { a0, zeilen: z } = tafelLauf(t);
  aus(`**${t.art}** (Tafel ${t.t}, H100 ${f(t.h100)} m, Start im Alter ${a0})`);
  aus();
  aus('| Alter | Oberhöhe Modell/Tafel (m) | % | G Modell/Tafel (m²/ha) | % | Vorrat Modell/Tafel (m³/ha) | % | lfd. Zuwachs Modell/Tafel (m³/ha/a) | % |');
  aus('|---|---|---|---|---|---|---|---|---|');
  for (const r of z) {
    if ((r.alter - a0) % 10 !== 0 && r !== z[z.length - 1]) continue;
    const m = r.modell;
    const ta = r.tafel;
    aus(`| ${r.alter} | ${f(m.ho)} / ${f(ta.ho)} | ${p(abweichung(m.ho, ta.ho))} | ${f(m.G)} / ${f(ta.G)} | ${p(abweichung(m.G, ta.G))} | ${f(m.V, 0)} / ${f(ta.V, 0)} | ${p(abweichung(m.V, ta.V))} | ${f(m.iv)} / ${f(ta.iv)} | ${p(abweichung(m.iv, ta.iv))} |`);
  }
  aus();
}

aus('### Alle Ertragsklassen: mittlere Abweichung über den Lauf (%)');
aus();
aus('| Art | H100 | Oberhöhe | G | Vorrat | lfd. Zuwachs |');
aus('|---|---|---|---|---|---|');
const KLASSEN = {
  buche: [['h245', 24.5], ['h285', 28.5], ['h325', 32.5], ['h365', 36.5], ['h405', 40.5]],
  fichte: [['h27', 27], ['h31', 31], ['h35', 35], ['h39', 39], ['h43', 43]],
  eiche: [['h21', 21], ['h24', 24], ['h27', 27], ['h30', 30], ['h33', 33]],
  kiefer: [['h21', 21], ['h25', 25], ['h29', 29], ['h33', 33], ['h37', 37]],
  douglasie: [['h35', 35], ['h40', 40], ['h45', 45], ['h50', 50]],
};
for (const t of TAFELN) {
  for (const [h, h100] of KLASSEN[t.art]) {
    const { zeilen: z } = tafelLauf({ ...t, h, h100 });
    const mittel = (g) => z.reduce((s, r) => s + abweichung(r.modell[g], r.tafel[g]), 0) / z.length;
    aus(`| ${t.art} | ${f(h100)} | ${p(mittel('ho'))} | ${p(mittel('G'))} | ${p(mittel('V'))} | ${p(mittel('iv'))} |`);
  }
}
aus();

aus('### Ertragstafel mit Zuwachsniveau 2012–2022 (Ertragsklasse I, mittlere Abweichung %)');
aus();
aus('| Art | Oberhöhe | G | Vorrat | lfd. Zuwachs |');
aus('|---|---|---|---|---|');
for (const t of TAFELN) {
  const { zeilen: z } = tafelLauf(t, { zuwachsniveau: '2012-2022' });
  const mittel = (g) => z.reduce((s, r) => s + abweichung(r.modell[g], r.tafel[g]), 0) / z.length;
  aus(`| ${t.art} | ${p(mittel('ho'))} | ${p(mittel('G'))} | ${p(mittel('V'))} | ${p(mittel('iv'))} |`);
}
aus();

aus('### Dauerwald');
aus();
const h = hainichLauf();
const basis = S.ansamungsrate({ ansamungQuelle: 'buchen_dauerwald' });
const ansamung = (basis * 60) / h.einwuchs;
const hk = hainichLauf({ standort: { ansamung } });
const ohne = keulaLauf({ nutzung: false, jahre: 45 });
const mit = keulaLauf({ nutzung: true, jahre: 54 });
const erst = ohne.verlauf[0].einwuchs5;
const sv = ohne.verlauf.find((v) => v.einwuchs5 < 0.25 * erst);
aus('| Fall | Größe | Soll | Ist |');
aus('|---|---|---|---|');
aus(`| Hainich | Zuwachs (m³/ha/a) | 7,2 (6,7–7,7) | ${f(h.zuwachs, 2)} |`);
const quelle = K.verjuengung.ansamung_buchen_dauerwald ? 'Exploratorien-Ansamung' : 'BWI-Ansamung';
aus(`| Hainich | Einwuchs (Bäume/ha/a), ${quelle} (${f(basis, 0)} Pflanzen/ha/a) | etwa 60 | ${f(h.einwuchs)} |`);
aus(`| Hainich | Einwuchs, Ansamung an den Fall kalibriert (${f(ansamung, 0)} Pflanzen/ha/a) | etwa 60 | ${f(hk.einwuchs)} |`);
aus(`| Hainich | Vorrat Start → 50 Jahre (m³/ha) | stabil ± 10 % | ${f(h.start.V, 0)} → ${f(h.ende.V, 0)} |`);
aus(`| Hainich | Stammzahl Start → 50 Jahre (/ha) | stabil ± 10 % | ${f(h.start.N, 0)} → ${f(h.ende.N, 0)} |`);
aus(`| Hainich | Nutzung je 10 Jahre 7–24 / 25–49 / ab 50 cm | 132 / 22 / 5 | ${h.nutzungKlassenJeJahrzehnt.map((x) => f(x, 0)).join(' / ')} |`);
aus(`| Hainich | Nutzung (m³/ha/a) | – | ${f(h.nutzungV)} |`);
aus(`| Hainich | Sterberate (%/a) | – | ${f(h.mortalitaetProzent, 2)} |`);
aus(`| Keula ohne Nutzung | Start (rekonstruiert) N / V | 324 / 296 | ${f(ohne.start.N, 0)} / ${f(ohne.start.V, 0)} |`);
aus(`| Keula ohne Nutzung | nach 45 Jahren V (m³/ha) | ${wert('vorrat-keula-ungenutzt-2008').wert} | ${f(ohne.ende.V, 0)} |`);
aus(`| Keula ohne Nutzung | nach 45 Jahren N (/ha) | 232 | ${f(ohne.ende.N, 0)} |`);
aus(`| Keula ohne Nutzung | Einwuchs erste / letzte 5 Jahre | bricht ein | ${f(erst)} / ${f(ohne.verlauf[ohne.verlauf.length - 1].einwuchs5)} |`);
aus(`| Keula ohne Nutzung | Sterberate (%/a) | 1,0–2,0 | ${f(ohne.mortalitaetProzent, 2)} |`);
aus(`| Strukturverlust | Jahr, in dem der Einwuchs unter 25 % fällt | 20–50 | ${sv ? sv.jahr : '–'} |`);
aus(`| Keula mit Plenternutzung | nach 54 Jahren V (m³/ha) | 377 | ${f(mit.ende.V, 0)} |`);
aus(`| Keula mit Plenternutzung | nach 54 Jahren N (/ha) | 262 | ${f(mit.ende.N, 0)} |`);
aus();
aus('Verlauf Keula ohne Nutzung:');
aus();
aus('| Jahr | N (/ha) | N 7–24 cm | G (m²/ha) | V (m³/ha) | Einwuchs (/ha/a, 5 Jahre) |');
aus('|---|---|---|---|---|---|');
for (const v of ohne.verlauf) aus(`| ${v.jahr} | ${f(v.N, 0)} | ${f(v.N7bis24, 0)} | ${f(v.G)} | ${f(v.V, 0)} | ${f(v.einwuchs5)} |`);

console.log(zeilen.join('\n'));
