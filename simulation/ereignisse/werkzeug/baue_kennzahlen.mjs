// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Baut simulation/ereignisse/kennzahlen.json aus dem Parametersatz und der Wissensbasis.
// Jede Zahl des Ereignismoduls kommt über ihre Kennung hierher; Vorrang hat der Parametersatz
// (simulation/parameter/thueringen.json, Feld "kennzahl"), danach wissen/zahlen/*.json.
// Aufruf:  node simulation/ereignisse/werkzeug/baue_kennzahlen.mjs            (schreibt)
//          node simulation/ereignisse/werkzeug/baue_kennzahlen.mjs --pruefen  (meldet nur, ob aktuell)

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HIER = path.dirname(fileURLToPath(import.meta.url));
const WURZEL = path.resolve(HIER, '..', '..', '..');
const ZIEL = path.join(HIER, '..', 'kennzahlen.json');

/** Kennungen, die das Modul (Modell und Tests) braucht, nach Verwendung gruppiert. */
// Kreise mit GERICS-Klimaausblick (Pfade „schwach“ und „mittel“, klimapfade.js)
export const GERICS_KREISE = [
  'altenburger-land', 'eichsfeld', 'erfurt', 'gera', 'gotha', 'greiz', 'hildburghausen', 'ilm-kreis', 'jena',
  'kyffhaeuser', 'nordhausen', 'saale-holzland', 'saale-orla', 'saalfeld-rudolstadt', 'schmalkalden-meiningen',
  'soemmerda', 'sonneberg', 'suhl', 'unstrut-hainich', 'wartburgkreis', 'weimar', 'weimarer-land',
];
const JAHRZEHNTE = ['2020er', '2030er', '2040er', '2050er', '2060er', '2070er', '2080er'];

export const BENOETIGT = {
  klima: [
    'em-dwd-th-niederschlag-sommer-reihe', 'em-dwd-th-temperatur-sommer-reihe',
    'em-dwd-th-niederschlag-sommer-sd-1991-2020', 'em-dwd-th-temperatur-sommer-sd-1991-2020',
    'em-hti-trockenjahre-1991-2020-th', 'em-hti-trockenjahre-1990-2026-th',
    'geo-klima-th-temp-1991-2020', 'geo-klima-th-temp-1961-1990', 'geo-nr-1-3-2-temperatur', 'wt-hainich-temperatur',
    'cmip6-th-temp-jahr-2021-2050',
  ],
  klimapfade: [
    ...JAHRZEHNTE.flatMap((d) => [`klp-pfad-ssp370-th-temp-jahr-${d}`, `klp-pfad-ssp370-th-niederschlag-sommer-${d}`]),
    ...GERICS_KREISE.flatMap((k) => ['rcp26', 'rcp45', 'rcp85'].flatMap((r) => [
      `klp-gerics-${k}-${r}-temp-2036-2065`, `klp-gerics-${k}-${r}-temp-2069-2098`, `klp-gerics-${k}-${r}-nieder-sommer-2069-2098`,
    ])),
    'klp-obs-th-temp-sommer-1991-2020', 'klp-obs-th-niederschlag-sommer-1991-2020',
  ],
  sturm: [
    'rn-wind-je-ha-fichte-2020-2025-th', 'rn-wind-je-ha-kiefer-2020-2025-th', 'rn-wind-je-ha-buche-slh-2020-2025-th',
    'rn-sturm-oberhoehe-zunahme', 'rn-sturm-oberhoehe-plateau', 'rn-sturm-laubholzbeimischung-stabil',
    'rn-wind-je-ha-holzboden-2020-2025-th', 'rn-kyrill-flaechenanteil-holzboden-th', 'em-grosssturm-haeufigkeit-1946-2025-th', 'em-kyrill-schadholz-je-ha-schadflaeche-th', 'em-kyrill-fichtenanteil-schadholz-th',
    'sturm-1990-schadholz-th', 'sturm-2007-kyrill-schadholz-th', 'sturm-2018-friederike-schadholz-th', 'sturm-2022-februar-schadholz-th',
    'wt-fichte-vorrat-bwi3', 'vorrat-bwi4-th', 'rn-flaeche-fichtengruppe-2022-th', 'rn-flaeche-kiefer-laerche-2022-th',
    'rn-flaeche-buche-slh-2022-th', 'em-nadelholzanteil-holzboden-th',
    'rs-bwi-sturm-fichte-laubanteil-or', 'rs-bwi-sturm-fichte-auflichtung', 'rs-bwi-sturm-fichte-entnahme-or', 'rs-bwi-sturm-fichte-hoehenfunktion-exponent',
  ],
  kaefer: [
    'rs-bwi-fichte-ab-25cm-hoehenstufen-th',
    'em-buchdrucker-befall-endemisch-anteil-th', 'em-fichtenvorrat-th-2022', 'zuwachs-bwi4-th-fichte',
    'buchdrucker-gradtage-befallsbeginn', 'buchdrucker-netto-reproduktion-25c', 'buchdrucker-gradtage-generation', 'buchdrucker-generationen-pro-jahr',
    'buchdrucker-gradtage-schwaermbeginn', 'buchdrucker-entwicklung-untergrenze', 'buchdrucker-entwicklung-obergrenze',
    'buchdrucker-flugschwelle', 'buchdrucker-geschwisterbrut-waermesumme', 'buchdrucker-ueberwinterung-mindestentwicklung',
    'buchdrucker-diapause-tageslaenge', 'fc-c-buchdrucker-diapause-krit-tageslaenge-tiefland',
    'buchdrucker-befall-2002-th', 'buchdrucker-befall-2003-th', 'buchdrucker-befall-2018-th', 'buchdrucker-befall-2019-th',
    'buchdrucker-befall-jan-okt-2026-th', 'buchdrucker-vermehrung-3-generationen',
    'schadholz-insekten-2020-th', 'schadholz-insekten-2021-th', 'schadholz-insekten-2022-th', 'schadholz-insekten-2023-th',
    'schadholz-insekten-2024-th', 'schadholz-insekten-2025-th', 'em-kalamitaet-insektenholz-2018-2025-summe-th',
    'rn-insekten-anteil-vorrat-fichte-2020-2025-th',
    'em-buchdrucker-stehendbefall-reihe-th', 'em-buchdrucker-befall-2003-grafik-th', 'em-buchdrucker-befall-2017-th',
    'em-buchdrucker-befall-2018-gb-th', 'em-buchdrucker-befall-2019-gb-th', 'em-buchdrucker-befall-2020-th',
    'em-buchdrucker-befall-2021-th', 'em-buchdrucker-befall-2022-th', 'em-buchdrucker-befall-2023-th',
    'em-buchdrucker-befall-2024-th', 'em-buchdrucker-befall-2025-jan-sep-th', 'em-buchdrucker-befall-anteil-jan-sep-th',
    'em-buchdrucker-befall-2018-2025-summe-th', 'em-befall-nach-sturm-verzoegerung-th', 'em-borkenkaefer-fichte-schadholz-reihe-th',
    'em-wze-ausfallrate-fichte-reihe-th', 'em-wze-fichte-ueberlebend-2017-2025-th', 'em-phenips-dritte-generation-neuhaus-th', 'em-phenips-dritte-generation-schleiz-th',
    'hs-schadholz-insekten-fichte-th-reihe', 'hs-schadholz-insekten-th-reihe', 'hs-amtliche-statistik-erfassungsgrad-de',
    'wm-efm-vfm-verhaeltnis', 'hs-gesamteinschlag-fichte-th-reihe', 'hs-schadholz-gesamt-fichte-th-reihe', 'hs-schadholz-wind-fichte-th-reihe',
    'em-buchdrucker-befall-2016-th', 'em-schadflaeche-2018-2023-th', 'em-forstaemter-anzahl-th',
    'em-buchdrucker-befall-2026-anteil-fuenf-forstaemter-th', 'em-fichte-regulaere-nutzung-2018-2025-th', 'hs-summe-schadholz-insekten-fichte-2018-2025-th',
    'em-buchdrucker-neubefall-anteil-100m-npbw', 'em-buchdrucker-neubefall-anteil-500m-npbw', 'em-buchdrucker-flugdistanz-max-sumava',
    'em-buchdrucker-nester-unter-100m2-tatra', 'em-buchdrucker-nester-unter-500m2-tatra', 'em-buchdrucker-nester-bis-10-baeume-schweden',
    'em-buchdrucker-nest-weiterwachsen-anteil-npbw', 'em-kaefer-wellen-abstand-mitteleuropa', 'em-kaefer-wellen-dauer-mitteleuropa',
  ],
  duerre: ['em-trockenheit-je-ha-buche-slh-reihe-th', 'buche-altbuchen-duerre-2019-th',
    'rn-trockenheit-je-ha-buche-slh-2020-2025-th',
    'schadholz-trockenheit-2020-th', 'schadholz-trockenheit-2021-th', 'schadholz-trockenheit-2022-th',
    'schadholz-trockenheit-2023-th', 'schadholz-trockenheit-2024-th', 'schadholz-trockenheit-2025-th',
    'et-zuwachsanomalie-2019-spanne', 'et-zuwachsanomalie-douglasie-2022',
    'et-trockenstress-swb-schwelle-fi', 'et-trockenstress-swb-schwelle-bu', 'et-trockenstress-swb-schwelle-ei', 'et-trockenstress-swb-schwelle-ki',
    'rn-absterberate-buche-max-bis-2019-st', 'rn-absterberate-buche-2020-st', 'rn-absterberate-kiefer-mittel-st',
    'rn-absterberate-kiefer-max-2021-st', 'rn-absterberate-eiche-mittel-st', 'rn-absterberate-alle-mittel-st',
    'rn-absterberate-fichte-mittel-bis-2017-st',
    'kk-sterben-hainich-2016-2022-verhaeltnis-bwi', 'kk-sterberate-hainich-ungenutzt-2009-2016', 'kk-sterben-hainich-faktor-bwi-grundmodell',
    'rs-bwi-buche-tot-neigung-or', 'rs-bwi-buche-neigung-bezug-th', 'rs-bwi-buche-neigung-p99-th', 'rs-bwi-buche-tot-sued-or',
  ],
  brand: [
    'rn-waldbrand-je-1000ha-2010-2025-th', 'rn-waldbrand-flaechenanteil-2010-2025-th', 'rn-waldbrand-flaeche-je-brand-2010-2025-th',
    'waldbrand-einzelbrand-max-th', 'em-waldbrand-nadelholzanteil-flaeche-2025-th', 'em-hti-mittel-2010-2017-th', 'em-hti-mittel-2018-2025-th',
    'rn-waldbrand-flaechenanteil-1991-2025-de',
    ...['ost', 'uebrig'].flatMap((g) => [1, 2, 3, 4, 5].map((s) => `wbg-brandrate-stufe${s}-${g}`)).filter((id) => id !== 'wbg-brandrate-stufe5-uebrig'),
    ...[2, 3, 4, 5].map((s) => `wbg-fwi-grenze-stufe${s}-ost`), 'wbg-waldflaeche-ost', 'wbg-waldflaeche-uebrig',
  ],
  weitere: [
    'em-grossschnee-haeufigkeit-1946-2025-th', 'em-holzboden-th', 'schneebruch-1980-schadholz-th', 'schneebruch-1981-schadholz-th',
    'rn-schnee-je-ha-holzboden-2024-2025-th', 'schneebruch-hoehenlage', 'schneebruch-gefaehrdete-baumhoehe',
    'rn-esche-zusammenbruch-jaehrlich', 'spaetfrost-anteil-laubholz-2020-sn', 'spaetfrost-schadflaeche-2020-sn',
  ],
  grossereignisse: [
    'schneebruch-1981-schadholz-th-spanne', 'schneebruch-1981-stirnberg-schadholz-je-ha', 'schneebruch-1981-schadholz-je-ha-holzboden-th',
    'gx-mittelsturm-haeufigkeit-2010-2020-th', 'gx-mittelsturm-spanne-2010-2020-th', 'gx-sturmjahre-250tm3-2006-2025-th',
    'gx-2020-sabine-wurfbruch-th', 'gx-2022-februar-meldung-th',
    'nonne-wiederkehr-fichte-th', 'nonne-warnschwelle-falter', 'nonne-gefaehrdete-bestaende-mischanteil-max', 'nonne-gefaehrdetes-alter',
    'nonne-1994-frassflaeche-fichte-th', 'nonne-1994-kahlfrass-th', 'nonne-1994-zwangsnutzung-je-ha-th',
    'gx-1946-sturmwurf-juni-thw', 'gx-1946-schadholz-1948-thw', 'gx-1946-schadflaeche-1954-th',
    'gx-ddr-schadflaeche-bez-suhl-1989', 'gx-wse-deutlich-th-1992', 'gx-sulfat-eintrag-thw-1990er',
  ],
  ausloeser: [
    'tw-feuerverbot-ab-wbi-stufe-th', 'tw-waldsperrung-ab-wbi-stufe-th', 'tw-wbi-karte-saison-th',
    'tw-wbi-ge4-tage-gera-1961-1990', 'tw-wbi-ge4-tage-gera-1991-2020', 'tw-wbi-ge4-tage-gera-2011-2025',
    'tw-schnee-akkumulation-temperatur', 'tw-schnee-niederschlag-maessig', 'tw-schnee-niederschlag-schwer', 'tw-schnee-wind-abwurf',
    'tw-raureif-eis-lastzuschlag', 'tw-schneelast-schaden-nadelholz', 'tw-schneelast-schaden-laubholz',
    'schneebruch-1980-niederschlag-gera-2-tage', 'schneebruch-1981-niederschlag-schmuecke-15-tage',
    'tw-dwd-warn-schwere-sturmboeen', 'tw-dwd-warn-orkanartige-boeen', 'tw-dwd-warn-orkanboeen', 'tw-boee-steiler-schadanstieg-lothar',
    'tw-sturm-relativrisiko-fichte-buche-30ms',
    'tw-spaetfrost-lt50-buche-austrieb', 'spaetfrost-buche-schwelle-lufttemperatur-2m', 'tw-spaetfrost-lt50-esche-blattaustritt', 'tw-spaetfrost-lt50-knospenaufbruch-spaetaustreiber',
    'tw-spaetfrost-lt50-blattaustritt-laubbaum',
    'tw-ufz-nfk-beginnender-trockenstress', 'tw-ufz-nfk-trockenstress', 'tw-smi-schwere-duerre', 'tw-smi-extreme-duerre',
  ],
  pruefung: ['geo-proj-mdl-rcp85-temp-2071-2100', 'geo-proj-mdl-rcp85-nieder-sommer-2071-2100', 'schneebruch-birke-anteil-gebogen', 'eingriffsstaerke-max-th', 'lagerverzoegerung-schadholz-max', 'rn-bruchholz-massenverlust', 'cmip6-th-temp-sommer-2071-2100', 'schadholz-langfristig-je-ha', 'rn-sturm-anteil-nutzung-langfristig', 'zufaellige-nutzung-anteil-th'],
};

function liesJson(p) { return JSON.parse(fs.readFileSync(p, 'utf8')); }

export function baue() {
  const satz = liesJson(path.join(WURZEL, 'simulation', 'parameter', 'thueringen.json'));
  const ausSatz = new Map();
  for (const block of Object.values(satz.bloecke)) {
    for (const p of block.parameter) if (p.kennzahl) ausSatz.set(p.kennzahl, p);
  }
  const ordner = path.join(WURZEL, 'wissen', 'zahlen');
  const ausWissen = new Map();
  for (const datei of fs.readdirSync(ordner).filter((d) => d.endsWith('.json')).sort()) {
    for (const e of liesJson(path.join(ordner, datei))) ausWissen.set(e.id, { ...e, _datei: datei });
  }
  const kennzahlen = {};
  const fehlt = [];
  const alle = [...new Set(Object.values(BENOETIGT).flat())].sort();
  for (const id of alle) {
    const w = ausWissen.get(id);
    const p = ausSatz.get(id);
    if (!w && !p) { fehlt.push(id); continue; }
    const q = p || w;
    const e = {
      wert: q.wert ?? null,
      spanne: q.spanne ?? null,
      einheit: q.einheit,
      quelle: q.quelle,
      status: q.status,
      herkunft: p ? `simulation/parameter/thueringen.json#${p.schluessel}` : `wissen/zahlen/${w._datei}#${id}`,
    };
    if (w && w.fundstelle) e.fundstelle = w.fundstelle;
    if (p && p.guete) e.guete = p.guete;
    const reihe = (p && p.reihe) || (w && w.reihe);
    if (reihe) e.reihe = reihe;
    kennzahlen[id] = e;
  }
  if (fehlt.length) throw new Error(`Kennzahlen fehlen in Parametersatz und Wissensbasis: ${fehlt.join(', ')}`);
  return {
    _hinweis: 'Erzeugt von simulation/ereignisse/werkzeug/baue_kennzahlen.mjs; nicht von Hand bearbeiten.',
    _lizenz: 'CC BY-SA 4.0 (Wissensbasis und Parametersatz); Quellenangabe je Kennzahl',
    kennzahlen,
  };
}

export function text(daten) { return `${JSON.stringify(daten, null, 1)}\n`; }

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const neu = text(baue());
  if (process.argv.includes('--pruefen')) {
    const alt = fs.existsSync(ZIEL) ? fs.readFileSync(ZIEL, 'utf8') : '';
    if (alt === neu) { console.log('kennzahlen.json ist aktuell'); process.exit(0); }
    console.log('kennzahlen.json ist NICHT aktuell'); process.exit(1);
  }
  fs.writeFileSync(ZIEL, neu);
  console.log(`kennzahlen.json geschrieben (${Object.keys(JSON.parse(neu).kennzahlen).length} Kennzahlen)`);
}
