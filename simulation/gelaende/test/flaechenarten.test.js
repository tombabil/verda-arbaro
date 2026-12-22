// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Tom Bombadil
//
// Nichtwald-Flächenarten: Katalog, Sukzessionspfade gegen die Belege, Pflegewirkung, Zeigerarten, Streitpunkte.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../index.js';

/** Einfacher deterministischer Zufall für Prüfungen (lineare Kongruenz). */
function zufallAus(saat) {
  let s = saat;
  return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
}
const mitte = () => 0.5;

function lauf(art, standort, massnahmen, jahre, o = {}) {
  let z = G.neuerZustand(art, { zufall: o.zufall ?? mitte, ...o });
  const log = [];
  for (let j = 1; j <= jahre; j++) {
    const r = G.jahrNichtwald(z, standort, typeof massnahmen === 'function' ? massnahmen(j) : massnahmen, o.optionen ?? {});
    z = r.zustand;
    for (const e of r.ereignisse) log.push({ jahr: j, ...e });
  }
  return { z, log, erster: (nach) => log.find((e) => e.art === 'uebergang' && e.nach === nach)?.jahr ?? null };
}

test('Katalog: 38 Offenland- und 56 Gewässer-/Feuchtflächenarten, keine Siedlungsflächen, alle Kennungen auflösbar', () => {
  const alle = Object.values(G.FLAECHENARTEN);
  assert.equal(alle.length, 94);
  const offen = alle.filter((f) => /^[A-E]\d/.test(f.kennung));
  assert.equal(offen.length, 38);
  assert.equal(alle.filter((f) => f.kennung.startsWith('Q')).length, 15);
  assert.equal(alle.filter((f) => f.kennung.startsWith('S')).length, 22);
  assert.equal(alle.filter((f) => f.kennung.startsWith('F')).length, 19);
  for (const f of alle) {
    assert.ok(f.name && f.gruppe && f.eintrag, f.kennung);
    assert.ok(!/siedlung|dorfteich|garten/i.test(f.name), f.kennung);
    if (f.pfad) assert.ok(G.PFADE[f.pfad], `${f.kennung}: Pfad ${f.pfad}`);
    for (const p of f.pflege) assert.ok(G.PFLEGEVERFAHREN[p], `${f.kennung}: Pflege ${p}`);
  }
  assert.deepEqual(G.fehlendeKennungen(), []);
  // Wald im Rechtssinn
  for (const k of ['A1', 'C1', 'C7', 'D3', 'D5', 'D6']) assert.equal(G.flaechenart(k).rechtsstatus, 'wald', k);
  assert.equal(G.flaechenart('Q10').vorkommen, 'vernichtet');
  assert.throws(() => G.flaechenart('X9'));
});

test('Jede Stufe zeigt auf eine bekannte Flächenart oder den Kern', () => {
  for (const [name, p] of Object.entries(G.PFADE)) {
    for (const s of p.stufen) {
      if (s.nach) assert.ok(s.nach === G.KERN || s.nach === 'ursprung' || G.FLAECHENARTEN[s.nach], `${name}: ${s.nach}`);
      else assert.ok(s.ereignis, `${name}: Stufe ohne Ziel und Ereignis`);
      assert.ok(s.zeit || s.gehoelz, `${name}: Stufe ohne Auslöser`);
    }
  }
});

test('Zufall ist Pflicht und wirkt nur beim Anlegen', () => {
  assert.throws(() => G.neuerZustand('A2'));
  const a = lauf('A2', { naehrstoff: 'reich' }, [], 40, { zufall: zufallAus(7) });
  const b = lauf('A2', { naehrstoff: 'reich' }, [], 40, { zufall: zufallAus(7) });
  assert.deepEqual(a.log, b.log);
  assert.deepEqual(a.z, b.z);
});

test('Grünlandbrache (wüchsig): Staudenbrache, dann Vorwald im belegten Zeitraum und Übergabe an den Kern', () => {
  const [lo, hi] = G.spanne('olg-sukz-vorwald-jahre');
  for (const q of [0, 0.5, 0.99]) {
    const r = lauf('A2', { naehrstoff: 'reich' }, [], 60, { zufall: () => q });
    assert.equal(r.erster('C6'), G.annahme('sa-ofl-brache-artenarm').jahre);
    const t = r.erster('C8');
    assert.ok(t >= Math.floor(lo) && t <= Math.ceil(hi), `Vorwald nach ${t} Jahren`);
    assert.ok(r.log.some((e) => e.art === 'wiederbewaldung' && e.an === 'kern'));
  }
});

test('Magere Brache und Bergwiese bleiben mindestens die belegte Zeit gehölzfrei', () => {
  const mager = lauf('A2', { naehrstoff: 'arm' }, [], 100);
  assert.ok(mager.erster('C8') >= G.annahme('sa-ofl-brache-mager').von);
  assert.equal(mager.erster('C6'), null);
  const berg = lauf('A3', {}, [], 100, { zufall: () => 0 });
  assert.ok(berg.erster('C8') >= G.wert('olg-sukz-gehoelzfrei-montan'));
});

test('Magerrasen: Verbuschung mit belegter Rate; geschlossenes Gebüsch nach 30–40 Jahren (Teck)', () => {
  const r = lauf('B1', { kalk: true, gruendigkeit: 'mittel' }, [], 60);
  const t = r.erster('C4');
  const [lo, hi] = G.spanne('olm-teck-gebuesch-alter');
  assert.ok(t >= lo - 5 && t <= hi, `Gebüsch nach ${t} Jahren`);
  // flachgründiger Wellenkalk: Leutratal, 36 Jahre bis 10–16 % Deckung, Kiefernwald rund 20 Jahre später
  const f = lauf('B1', { kalk: true, gruendigkeit: 'flach' }, [], 36, { gehoelz: G.wert('olm-leutra-gehoelz-1972') });
  const [g1, g2] = G.spanne('olm-leutra-gehoelz-2008');
  assert.ok(f.z.gehoelz >= g1 && f.z.gehoelz <= g2, `Deckung ${f.z.gehoelz}`);
  const f2 = lauf('B1', { kalk: true, gruendigkeit: 'flach' }, [], 70);
  assert.equal(f2.erster('C8'), 36 + G.wert('olm-leutra-kiefernwald-prognose'));
});

test('Ackerbrache durchläuft Grasland/Staudenflur, Strauchstadium und Pionierwald', () => {
  const r = lauf('D1', {}, [], 30);
  assert.ok(r.erster('C6') <= G.spanne('ols-ackerbrache-annuellenstadium')[1]);
  const t4 = r.erster('C4');
  assert.ok(t4 >= G.spanne('ols-ackerbrache-strauchstadium')[0] && t4 <= G.spanne('ols-ackerbrache-strauchstadium')[1]);
  const t8 = r.erster('C8');
  assert.ok(t8 >= G.spanne('ols-ackerbrache-pionierwald')[0] && t8 <= G.spanne('ols-ackerbrache-pionierwald')[1]);
  // Bestellung hält den Acker
  assert.equal(lauf('D1', {}, [{ verfahren: 'ackerbau' }], 30).log.length, 0);
});

test('Feuchtwiese: Hochstaudenbrache; Gebüsch nur mit Samenquelle in der Nähe', () => {
  const ohne = lauf('F5', {}, [], 60);
  const [lo, hi] = G.spanne('gw-fe-brache-feuchtwiese-hochstauden');
  const t = ohne.erster('F10');
  assert.ok(t >= lo && t <= hi);
  assert.equal(ohne.erster('F12'), null);
  const mit = lauf('F5', { samenquelle_m: 10 }, [], 60);
  assert.equal(mit.erster('F12'), G.wert('gw-fe-brache-dauerstadium'));
  assert.equal(ohne.log.filter((e) => e.art === 'maedesuess').length, 1, 'Ereignis nur einmal');
});

test('Rückweg: zweimalige Mahd führt eine junge Hochstaudenbrache zur Feuchtwiese zurück, eine alte nicht', () => {
  let z = lauf('F5', {}, [], 8).z;
  assert.equal(z.art, 'F10');
  let r = null;
  for (let j = 0; j < 10 && z.art === 'F10'; j++) { r = G.jahrNichtwald(z, {}, [{ verfahren: 'mahd', anzahl: 2 }]); z = r.zustand; }
  assert.equal(z.art, 'F5');
  let alt = lauf('F5', {}, [], 20).z;
  for (let j = 0; j < 12; j++) alt = G.jahrNichtwald(alt, {}, [{ verfahren: 'mahd', anzahl: 2 }]).zustand;
  assert.equal(alt.art, 'F10', 'nach mehr als 10 Jahren Brache nicht mehr regenerierbar');
});

test('Tümpel: Verlandung nach der Spanne (Standard) oder nach der Verfahrenslesart; Pflege setzt zurück', () => {
  const [lo, hi] = G.spanne('gw-st-tuempel-verlandung-spiel');
  const s = lauf('S3', {}, [], 30);
  assert.ok(s.erster('F1') >= lo && s.erster('F1') <= hi);
  const v = lauf('S3', {}, [], 30, { optionen: { tuempelVerlandung: 'verfahren' } });
  assert.equal(v.erster('F1'), G.annahme('sa-ofl-tuempel-verlandung-verfahren').jahre);
  const p = lauf('S3', {}, (j) => (j % 4 === 0 ? [{ verfahren: 'tuempelpflege' }] : []), 60);
  assert.equal(p.erster('F1'), null);
  // ohne Pflege später Bruchwald im Kern
  const k = lauf('S3', {}, [], 100);
  assert.ok(k.log.some((e) => e.nach === G.KERN));
});

test('Moor: Entwässerung führt zum Degenerationsstadium, Grabenverschluss zurück', () => {
  const r = lauf('F16', { entwaessert: true }, [], 10);
  assert.equal(r.erster('F17'), G.annahme('sa-ofl-moor-degradation').jahre);
  let z = r.z;
  for (let j = 0; j < 10; j++) z = G.jahrNichtwald(z, {}, [{ verfahren: 'grabenverschluss' }]).zustand;
  assert.equal(z.art, 'F16');
});

test('Beweidung: angemessen hält, Unterbeweidung bremst nur, Ziegen drängen Gehölze zurück', () => {
  const ang = lauf('B1', { kalk: true }, [{ verfahren: 'beweidung', tierart: 'schaf', besatz_gve: 0.5 }], 40, { gehoelz: 10 });
  assert.equal(ang.z.gehoelz, 10);
  assert.equal(ang.erster('C4'), null);
  const unter = lauf('B1', { kalk: true }, [{ verfahren: 'beweidung', tierart: 'schaf', besatz_gve: 0.1 }], 20, { gehoelz: 10 });
  const brache = lauf('B1', { kalk: true }, [], 20, { gehoelz: 10 });
  assert.ok(unter.z.gehoelz > 10 && unter.z.gehoelz < brache.z.gehoelz);
  const ziege = G.jahrNichtwald(G.neuerZustand('B1', { zufall: mitte, gehoelz: 30 }), { kalk: true },
    [{ verfahren: 'beweidung', tierart: 'ziege', besatz_gve: 0.5, zeitraum: 'fruehjahr' }]);
  assert.equal(ziege.zustand.gehoelz, 30 + G.wert('wt-ab-ziege-koehler-rate-fruehjahr'));
  const dicht = G.jahrNichtwald(G.neuerZustand('B1', { zufall: mitte, gehoelz: 80 }), { kalk: true },
    [{ verfahren: 'beweidung', tierart: 'ziege', besatz_gve: 0.5, zeitraum: 'fruehjahr' }]);
  assert.equal(dicht.zustand.gehoelz, 80);
  assert.ok(dicht.hinweise.some((h) => /vorpflegen/.test(h)));
  const ueber = G.jahrNichtwald(G.neuerZustand('A2', { zufall: mitte }), {}, [{ verfahren: 'beweidung', tierart: 'mutterkuh', besatz_gve: 3 }]);
  assert.ok(ueber.zustand.ueberbeweidet);
  const berg = G.jahrNichtwald(G.neuerZustand('A3', { zufall: mitte }), {}, [{ verfahren: 'beweidung', tierart: 'schaf', besatz_gve: 1 }]);
  assert.ok(berg.hinweise.some((h) => /Lebensraumtyp/.test(h)));
});

test('Entbuschen nur bis zur Deckungsgrenze; Roden in der Sperrzeit und auf Trockengebüsch gesperrt; Nachpflege', () => {
  const st = G.annahme('sa-ofl-deckungsstufen');
  const zu = G.jahrNichtwald(G.neuerZustand('B1', { zufall: mitte, gehoelz: st.entbuschbar + 10 }), { kalk: true }, [{ verfahren: 'entbuschen', monat: 11 }]);
  assert.ok(zu.zustand.gehoelz >= st.entbuschbar + 10);
  assert.ok(zu.hinweise.some((h) => /gerodet/.test(h)));
  let r = G.jahrNichtwald(G.neuerZustand('B1', { zufall: mitte, gehoelz: 30 }), { kalk: true }, [{ verfahren: 'entbuschen', monat: 11 }]);
  assert.equal(r.zustand.gehoelz, 0);
  // ohne Nachpflege Wiederaufwuchs
  let ohne = r.zustand;
  for (let j = 0; j < 3; j++) ohne = G.jahrNichtwald(ohne, { kalk: true }, []).zustand;
  assert.ok(ohne.gehoelz > 0);
  // mit Nachpflege (zwei Schnitte je Jahr) bleibt die Fläche frei
  let mit = r.zustand;
  for (let j = 0; j < 5; j++) mit = G.jahrNichtwald(mit, { kalk: true }, [{ verfahren: 'mahd', anzahl: 2 }]).zustand;
  assert.equal(mit.gehoelz, 0);
  assert.equal(mit.wiederaufwuchs, null);
  const sperr = G.jahrNichtwald(G.neuerZustand('C4', { zufall: mitte, gehoelz: 80, ursprung: 'B1' }), {}, [{ verfahren: 'roden', monat: 6 }]);
  assert.equal(sperr.zustand.art, 'C4');
  const winter = G.jahrNichtwald(G.neuerZustand('C4', { zufall: mitte, gehoelz: 80, ursprung: 'B1' }), {}, [{ verfahren: 'roden', monat: 12 }]);
  assert.equal(winter.zustand.art, 'B1');
  const b9 = G.jahrNichtwald(G.neuerZustand('B9', { zufall: mitte, gehoelz: 80 }), {}, [{ verfahren: 'roden', monat: 12 }]);
  assert.equal(b9.zustand.art, 'B9');
  assert.ok(b9.hinweise.length > 0);
});

test('Mahd: hält offen; nach zu langer Pause sind Gehölze zu alt', () => {
  const r = lauf('A2', { naehrstoff: 'reich' }, [{ verfahren: 'mahd', anzahl: 2 }], 50);
  assert.equal(r.log.filter((e) => e.art === 'uebergang').length, 0);
  let z = lauf('B1', { kalk: false }, [], 6).z;
  const g = z.gehoelz;
  const m = G.jahrNichtwald(z, { kalk: false }, [{ verfahren: 'mahd' }]);
  assert.ok(m.hinweise.some((h) => /zu alt/.test(h)));
  assert.equal(m.zustand.gehoelz, g);
});

test('Waldfrist: Aufwuchs auf aufgegebener Fläche wird nach der Frist rechtlich Wald', () => {
  const r = lauf('B1', { kalk: true }, [], 20, { gehoelz: G.annahme('sa-ofl-deckungsstufen').verbuscht });
  const e = r.log.find((x) => x.art === 'rechtlich-wald');
  assert.equal(e.jahr, G.wert('olr-thuerwaldg-sukzession-wald-jahre'));
});

test('Drohender Übergang: Zeit und Auslöser stimmen mit dem Jahresschritt überein', () => {
  const z = G.neuerZustand('D1', { zufall: mitte });
  const d = G.drohenderUebergang(z, {});
  assert.equal(d.nach, 'C6');
  const r = lauf('D1', {}, [], 5);
  assert.equal(r.erster('C6'), d.inJahren);
  const kein = G.drohenderUebergang(G.neuerZustand('E1', { zufall: mitte }), {});
  assert.equal(kein.nach, null);
});

test('Zeigerarten: Eignung 1/0,5/0 nach Kriterien; fehlende Größen werden gemeldet', () => {
  assert.ok(Object.keys(G.ZEIGERARTEN).length >= 50);
  for (const za of Object.values(G.ZEIGERARTEN)) for (const a of Object.keys(za.rollen)) assert.ok(G.FLAECHENARTEN[a], `${za.id}: ${a}`);
  const spaet = G.zeigerEignung('wachtelkoenig', 'A2', { flaeche_ha: 20, vegetationshoehe_mai_cm: 30, erste_mahd_tag: G.wert('zg-vog-wachtelkoenig-mahd-nach') });
  assert.equal(spaet.E, 1);
  const frueh = G.zeigerEignung('wachtelkoenig', 'A2', { flaeche_ha: 20, vegetationshoehe_mai_cm: 30, erste_mahd_tag: G.wert('zg-vog-wiesenbrueter-mahd-frueheste-foerderung') });
  assert.equal(frueh.E, 0, 'Mahd ab Mitte Juli reicht für den Wachtelkönig nicht');
  assert.equal(G.zeigerEignung('braunkehlchen', 'A3', { erste_mahd_tag: G.wert('zg-vog-wiesenbrueter-mahd-frueheste-foerderung') }).E, 1);
  const c = G.zeigerEignung('kammmolch', 'S3', { fische: false, gewaesser_m2: 500, beschattung: 20, flachwasser: 5 });
  assert.equal(c.E, G.annahme('sa-zeiger-b-c-grenze').eignung_c);
  const f = G.zeigerEignung('kammmolch', 'S3', { fische: true });
  assert.equal(f.E, 0);
  assert.ok(f.sofort);
  assert.ok(f.fehlend.length > 0);
  assert.equal(G.zeigerEignung('kammmolch', 'A2', {}).E, 0, 'keine Rolle');
  // Verfallszeiger
  assert.equal(G.zeigerEignung('land-reitgras', 'A2', { brachejahre: G.annahme('sa-zeiger-verfall-ab').jahre }).E, 1);
  assert.equal(G.zeigerEignung('land-reitgras', 'A2', { brachejahre: 0 }).E, 0);
});

test('Streitpunkt Gelbbauchunke: strenger Wert als Standard, Verfahrenswert nur als Option', () => {
  const w = { gewaesserzahl: 10, gewaesser_m2: 5, wasserdauer_wochen: 5 };
  assert.equal(G.zeigerEignung('gelbbauchunke', 'S1', w).E, 0);
  assert.equal(G.zeigerEignung('gelbbauchunke', 'S1', w, { gelbbauchunkeWasserdauer: 'verfahren' }).E, 1);
  for (const k of ['tuempel-verlandung', 'gelbbauchunke-wasserdauer', 'mahdtermin', 'b-c-grenze', 'zahl-flaechenarten']) assert.ok(G.STREITPUNKTE[k], k);
});

test('Zeiger erwartet und gefährdet aus dem Zustand; Besiedlung und Verschwinden', () => {
  const z = G.neuerZustand('B1', { zufall: mitte, gehoelz: 20 });
  const e = G.zeigerErwartet(z, { kalk: true }, {});
  assert.ok(e.some((x) => x.id === 'orchideen-kalkrasen'));
  const g = G.zeigerGefaehrdet(z, { kalk: true }, {}, [{ verfahren: 'verfuellen' }]);
  assert.ok(g.some((x) => x.id === 'zauneidechse' && x.gruende.some((t) => /Fortpflanzung/.test(t))));
  assert.throws(() => G.zeigerJahr({}, e, {}));
  // Besiedlung nur in Reichweite
  const eig = [{ id: 'zauneidechse', E: 1, sofort: false }];
  const nah = G.zeigerJahr({}, eig, { abstand_m: { zauneidechse: 100 } }, () => 0);
  assert.equal(nah.vorkommen.zauneidechse.da, true);
  const fern = G.zeigerJahr({}, eig, { abstand_m: { zauneidechse: G.ausbreitung_m('zauneidechse') + 1 } }, () => 0);
  assert.equal(fern.vorkommen.zauneidechse.da, false);
  assert.equal(G.ausbreitung_m('gelbbauchunke'), G.wert('zg-amph-gelbbauchunke-vorkommen-b'));
  assert.equal(G.ausbreitung_m('heller-wiesenknopf-ameisenblaeuling'), G.wert('zg-ins-heller-wab-ausbreitung-max') * G.annahme('sa-einheit-km').m);
  // Verschwinden nach belegten Jahren (Schlingnatter 7) oder sofort
  let v = { schlingnatter: { da: true, jahreOhneEignung: 0 } };
  const null0 = [{ id: 'schlingnatter', E: 0, sofort: false }];
  for (let j = 1; j < G.wert('zg-amph-glattnatter-erloschen'); j++) v = G.zeigerJahr(v, null0, {}, () => 0.9).vorkommen;
  assert.equal(v.schlingnatter.da, true);
  v = G.zeigerJahr(v, null0, {}, () => 0.9).vorkommen;
  assert.equal(v.schlingnatter.da, false);
  const sofort = G.zeigerJahr({ kammmolch: { da: true, jahreOhneEignung: 0 } }, [{ id: 'kammmolch', E: 0, sofort: true }], {}, () => 0.9);
  assert.equal(sofort.vorkommen.kammmolch.da, false);
});

test('Pflegeverfahren tragen Kosten nur als Kennungen; Entbuschungssatz nur für lockeren Jungwuchs', () => {
  assert.ok(G.PFLEGEVERFAHREN.entbuschen.kosten.includes('olm-entbuschen-jung-40'));
  assert.ok(!G.PFLEGEVERFAHREN.roden.kosten.includes('olm-entbuschen-jung-40'));
  assert.ok(G.PFLEGEVERFAHREN.roden.kosten.includes('olm-roden-gebuesch-geschlossen'));
  for (const v of Object.values(G.PFLEGEVERFAHREN)) for (const k of [...v.kosten, ...(v.foerderung ?? [])]) assert.equal(typeof k, 'string');
});

// Verzahnung 22.12.2026: jahrNichtwald meldet die tatsächlich ausgeführten Verfahren (Grundlage der Pflegekosten)
test('jahrNichtwald: durchgefuehrt enthält nur ausgeführte Verfahren', () => {
  const z = G.neuerZustand('A2', { zufall: () => 0.5 });
  const r = G.jahrNichtwald(z, { naehrstoff: 'mittel' }, [{ verfahren: 'mahd', anzahl: 2 }]);
  assert.deepEqual(r.durchgefuehrt, ['mahd']);
  const leer = G.jahrNichtwald(r.zustand, { naehrstoff: 'mittel' }, []);
  assert.deepEqual(leer.durchgefuehrt, []);
});
