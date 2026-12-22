// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Form: Kopfzeilen, keine lokalen Pfade, kein Zufall, Spielannahmen vollständig, alle Kennungen vorhanden,
// keine Koeffizienten aus Quellen ohne geklärte Lizenz.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as G from '../index.js';

const MODUL = new URL('../', import.meta.url);
const ORDNER = [MODUL, new URL('./', import.meta.url), new URL('../werkzeug/', import.meta.url)];
const LOKAL = new RegExp(['/ho' + 'me/', '/t' + 'mp/', 'C:' + '\\\\', 'in' + 'tern/'].join('|'));
const dateien = (endung) => ORDNER.flatMap((o) => fs.readdirSync(o).filter((d) => d.endsWith(endung)).map((d) => new URL(d, o)));

test('Jede Quelldatei trägt Lizenz- und Urheberzeile und keine lokalen Pfade', () => {
  for (const u of [...dateien('.js'), ...dateien('.mjs')]) {
    const text = fs.readFileSync(u, 'utf8');
    assert.ok(text.startsWith('// SPDX-License-Identifier: AGPL-3.0-only\n// Copyright (C) 2026 Tom Bombadil'), u.pathname);
    assert.ok(!LOKAL.test(text), `${u.pathname} enthält einen lokalen Pfad`);
  }
  for (const u of [...dateien('.md'), ...dateien('.json')]) assert.ok(!LOKAL.test(fs.readFileSync(u, 'utf8')), u.pathname);
});

test('Modul nutzt weder Zufall noch Uhrzeit', () => {
  for (const u of dateien('.js')) {
    if (u.pathname.includes('/test/')) continue;
    const text = fs.readFileSync(u, 'utf8');
    assert.ok(!/Math\.random\(|Date\.now\(|new Date\(/.test(text), u.pathname);
  }
});

test('Spielannahmen: Kennung sa-…, Wert, Begründung, Status; Belege auflösbar', () => {
  const ids = new Set();
  const quellen = new Set(fs.readdirSync(new URL('../../../quellen/', import.meta.url)).map((d) => d.replace(/\.md$/, '')));
  for (const a of G.ANNAHMEN) {
    assert.match(a.id, /^sa-[a-z0-9-]+$/);
    assert.ok(!ids.has(a.id), `doppelt: ${a.id}`);
    ids.add(a.id);
    assert.ok('wert' in a, `${a.id} ohne wert`);
    assert.ok(typeof a.begruendung === 'string' && a.begruendung.length > 40, `${a.id} ohne Begründung`);
    assert.ok(['spielannahme', 'konstante'].includes(a.status), `${a.id}: Status ${a.status}`);
    for (const b of a.belege ?? []) assert.ok(G.hat(b) || quellen.has(b), `${a.id}: Beleg ${b} unbekannt`);
  }
});

test('Jede im Code genannte Kennung gibt es; jede Spielannahme wird verwendet', () => {
  const code = dateien('.js').filter((u) => !u.pathname.includes('/test/')).map((u) => fs.readFileSync(u, 'utf8')).join('\n');
  const genannt = new Set(code.match(/'(?:sr|rs|ve|sa|ol[a-z]|gw|wt|zg|wl|vb)-[a-z0-9-]+'/g).map((s) => s.slice(1, -1)));
  for (const k of genannt) assert.ok(G.hat(k), `Kennung fehlt: ${k}`);
  for (const a of G.ANNAHMEN) assert.ok(genannt.has(a.id) || a.id === 'sa-spanne-mitte' || code.includes(a.id), `unbenutzt: ${a.id}`);
});

test('Keine Koeffizienten aus Quellen ohne geklärte Lizenz im Code (Lothar-Koeffizient, Heat Load Index)', () => {
  const code = dateien('.js').filter((u) => !u.pathname.includes('/test/')).map((u) => fs.readFileSync(u, 'utf8')).join('\n');
  assert.ok(!code.includes('rs-sturm-topex-koeffizient-luv'));
  assert.ok(!code.includes('rs-sturm-topex-chancenverhaeltnis'));
  assert.ok(!/0\.0622|0\.00622/.test(code));
  // Die Annahmendatei verweist nicht auf den Koeffizienten als Wertquelle
  const an = fs.readFileSync(new URL('annahmen.json', MODUL), 'utf8');
  assert.ok(!an.includes('rs-sturm-topex-koeffizient-luv'));
});

test('Im Modellcode stehen keine freien Zahlen außer 0, 1, 2 und Rechenhilfen', () => {
  // grobe Prüfung: Zahlen mit Dezimalpunkt oder zweistellige Zahlen außerhalb von Kommentaren
  const erlaubt = new Set(['0.5', '10', '90', '180', '360', '100', '255', '4000', '3999', '10000', '60000']);
  for (const datei of ['relief.js', 'strahlung.js', 'faktoren.js', 'gelaende.js', 'raster.js', 'zahlen.js', 'kaltluftsee.js', 'flaechenarten.js', 'flaechenarten-daten.js']) {
    const text = fs.readFileSync(new URL(datei, MODUL), 'utf8').split('\n')
      .map((z) => z.replace(/\/\*.*?\*\//g, '').replace(/\/\/.*$/, '').replace(/^\s*\/?\*.*$/, '').replace(/'[^']*'|`[^`]*`|"[^"]*"/g, '')).join('\n');
    for (const m of text.matchAll(/(?<![\w.])(\d+\.\d+|\d{2,})(?![\w.])/g)) {
      if (/^1e-\d+$/.test(m[1])) continue;
      assert.ok(erlaubt.has(m[1]), `${datei}: freie Zahl ${m[1]}`);
    }
  }
});
