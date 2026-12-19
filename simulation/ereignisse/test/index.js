// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Sammeldatei, damit `node --test simulation/ereignisse/test/` alle Prüfdateien dieses Ordners ausführt
// (Node löst einen Ordner über index.js auf). Einzeln: node --test simulation/ereignisse/test/<datei>.test.js

import fs from 'node:fs';

const ordner = new URL('./', import.meta.url);
for (const datei of fs.readdirSync(ordner).filter((d) => d.endsWith('.test.js')).sort()) {
  await import(new URL(datei, ordner));
}
