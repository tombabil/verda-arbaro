// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Sammeldatei, damit `node --test simulation/gelaende/test/` alle Prüfdateien dieses Ordners ausführt
// (Node löst einen Ordner über index.js auf). Läuft `node --test` ohne Pfad im Modulordner, findet Node die
// Prüfdateien selbst; dann lädt diese Datei nichts, damit keine Prüfung doppelt läuft.

import fs from 'node:fs';

const aufgerufen = process.argv[1] ?? '';
if (!aufgerufen.endsWith('index.js')) {
  const ordner = new URL('./', import.meta.url);
  for (const datei of fs.readdirSync(ordner).filter((d) => d.endsWith('.test.js')).sort()) {
    await import(new URL(datei, ordner));
  }
}
