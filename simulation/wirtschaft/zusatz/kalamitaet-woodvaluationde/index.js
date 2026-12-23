// SPDX-License-Identifier: AGPL-3.0-only AND MIT
// Copyright (C) 2026 Tom Bombadil
// Copyright (c) 2024 Jasper M. Fuchs (Faktoren aus woodValuationDE)
//
// Zusatzmodul Kalamitätsfaktoren nach woodValuationDE (MIT; HERKUNFT.md): Faktoren auf Holzerlös und Erntekosten bei
// Schadholz. Übernommen sind nur die Zahlen und ihre Quellen (faktoren.json); die Zuordnung von Ursache und Ausmaß ist eigen.

import D from './faktoren.json' with { type: 'json' };

export const NAME = 'kalamitaet-woodvaluationde';
export const FASSUNG = 'woodValuationDE 1.0.2-999 (3a5c020)';
export const LIZENZ = 'MIT';
export const FAKTOREN = D.faktoren;
export const AUSMASSE = ['klein', 'gross', 'rechtzeitig', 'bestand', 'regional', 'ueberregional'];

const NADEL = ['fichte', 'tanne', 'douglasie', 'kiefer', 'laerche'];
const NACH_AUSMASS = { bestand: 'stand.damage.fuchs.2022b', regional: 'regional.disturbance.fuchs.2022b', ueberregional: 'transregional.calamity.fuchs.2022b' };

function kennung(art, schadensart, ausmass) {
  if (NACH_AUSMASS[ausmass]) return NACH_AUSMASS[ausmass];
  if (schadensart === 'sturm' && ausmass !== 'rechtzeitig') return `storm.${ausmass === 'klein' ? 'small' : 'large'}.moellmann.2017`;
  if (schadensart === 'waldbrand' && ausmass !== 'rechtzeitig') return `fire.${ausmass === 'klein' ? 'small' : 'large'}.moellmann.2017`;
  if (schadensart === 'borkenkaefer') {
    if (art === 'fichte') return ausmass === 'rechtzeitig' ? 'ips.timely.fuchs.2022a' : 'ips.fuchs.2022a';
    if (ausmass !== 'rechtzeitig') return 'insects.moellmann.2017';
  }
  return null;
}

/**
 * Faktoren auf Holzerlös und Erntekosten bei Schadholz.
 * @param {string} art Baumart des Kerns
 * @param {string|null} schadensart Ursache des Kerns: sturm, waldbrand, borkenkaefer; andere sind nur über das Ausmaß belegt
 * @param {string} ausmass klein (einzelne Bäume), gross (mindestens ein Bestandesteil), rechtzeitig (Käferholz früh
 *   aufgearbeitet), bestand, regional, ueberregional (Schaden mit Wirkung auf den Holzmarkt)
 * @returns {{ erloesFaktor: number|null, kostenFaktor: number|null, kostenZuschlag_je_m3: number|null, kennung, quelle, hinweis }|null}
 *   null: keine Quelle für diese Verbindung; einzelne Felder null: in der Quelle nicht angegeben
 */
export function kalamitaet(art, schadensart, ausmass = 'bestand') {
  if (!AUSMASSE.includes(ausmass)) throw new Error(`Kalamität: unbekanntes Ausmaß „${ausmass}“ (erlaubt: ${AUSMASSE.join(', ')}).`);
  const k = kennung(art, schadensart, ausmass);
  if (!k) return null;
  const { werte, quelle, hinweis } = D.faktoren[k];
  const i = NADEL.includes(art) ? 0 : 1;
  const [erloesFaktor, kostenFaktor, kostenZuschlag_je_m3] = [werte[i], werte[2 + i], werte[4 + i]];
  if (erloesFaktor == null && kostenFaktor == null) return null;
  return { erloesFaktor, kostenFaktor, kostenZuschlag_je_m3, kennung: k, quelle, hinweis };
}
