# Wildmodul: Schalenwild und Verbiss

Erste Stufe der Tiere in Verda Arbaro: ein Zahlenmodell, keine Jagdsimulation. Es rechnet je Revier und Jagdjahr die Dichte von Reh-, Rot-, Dam-, Muffel- und Schwarzwild und leitet daraus Verbiss, Fegen und Schäle je Baumart ab. Es gibt dem Simulationskern Faktoren für die Verjüngung zurück und dem Wirtschaftsmodul Strecke, Wildbret und Schälschäden. Bäume und Verjüngung verändert es nicht selbst (siehe [KOPPLUNG.md](KOPPLUNG.md)). Wie gut es trifft, steht in [PRUEFBERICHT.md](PRUEFBERICHT.md); was fehlt, in [FEHLENDE-PARAMETER.md](FEHLENDE-PARAMETER.md).

Reines JavaScript (ES-Module), ohne Abhängigkeiten, Node ab Version 22 und Browser. Kein `Math.random`, kein `Date`: Zufall nur über eine übergebene Funktion mit Werten in [0, 1).

## Aufbau

| Datei | Inhalt |
|---|---|
| `index.js` | öffentliche Schnittstelle, `jahr()` für einen ganzen Jahresschritt |
| `parameter.js` | lädt jede Zahl über ihre Kennung, baut den Parametersatz |
| `annahmen.json` | Spielannahmen (`sa-*`) mit Begründung |
| `population.js` | Bestand, Zuwachs, Abschuss, Fallwild, Prädation, Austausch mit dem Umland |
| `praedation.js` | Wolf und Luchs als wählbare Annahme in Stufen (Risse je Art, Prüfsteine, Verlagerung des Verbisses) |
| `aktivitaet.js` | Aktivität und Sichtbarkeit: Monats- und Tagesfaktoren, Wetter, Erfolg je Ansitz |
| `zaehlung.js` | Bestandsschätzung mit Unsicherheit (Wildkamera, Losung, Scheinwerfer, Streckenrückrechnung, Weisergatter) |
| `niederwild.js` | Fuchs, Dachs, Waschbär, Feldhase, Rebhuhn; Störung durch Besucher als Datentabelle |
| `verbiss.js` | Verbiss und Fegen je Baumart und Höhenklasse, Schutzmaßnahmen |
| `schaele.js` | Schälschäden je Baumart und BHD-Bereich |
| `jagdarten.js` | Pirsch, Gesellschaftsjagd auf Schalenwild (Rechtsprüfung, Strecke, Aufwand, Störung, Risiken), Niederwild-Treibjagd mit Besatzschwellen |
| `jagd.js` | Jagdrechtsform, Planart, Abschussplan-Prüfung, Gliederung, Wildbret, Kirrungsregeln |
| `zusatz/` | austauschbare Zusatzmodule: Rehbestand in Altersklassen, Wahrnehmung, Wilddichte je Region |
| `gutachten.js` | Verbissgutachten (Leittriebverbiss je Baumartengruppe) |
| `test/` | Tests (`node --test simulation/wild/test/`) |

## Herkunft der Zahlen

`parameter.js` sucht jede Kennung in dieser Reihenfolge: Parametersatz `simulation/parameter/thueringen.json` (Parameter mit dieser Kennzahl), Kennzahlen der Wissensbasis (`wissen/zahlen/wild-jagd.json`, `pefc-thueringen-2015.json`, `verjuengung-mortalitaet-modell.json`, `waldtypen-thueringen.json`, `wildmodul.json`), Spielannahmen (`annahmen.json`). Eine unbekannte Kennung ist ein Fehler. `herkunft(id)` sagt, woher ein Wert kommt; `BENUTZT` listet alle verwendeten Kennungen. Neue Kennzahlen dieses Moduls stehen in `wissen/zahlen/wildmodul.json` (Präfix `wi-`).

Messwerte (Verbiss- und Schälprozente, Gewichte, Strecken, Streifgebiete) werden als Tatsachen mit Fundstelle übernommen, auch aus Quellen ohne freie Lizenz. Formeln und geschätzte Modellkoeffizienten fremder Arbeiten sind nicht übernommen; die Gleichungen unten sind eigene Ansätze. Eine Quelle steht unter CC BY-NC (`cermak-strejcek-2007-schaelfaeule-fichte`); von ihr stammen nur drei Messwerte zur Fäule, kein Text und keine Formel.

| Größe | Kennung(en) | Herkunft |
|---|---|---|
| Zuwachsrate Reh 120 %, Rot/Dam/Muffel 75 % der Weibchen | `jagd-zuwachsrate-*-th` | ThJGAVO § 18 |
| Abschussgliederung | `jagd-abschussgliederung-*`, `wi-abschussgliederung-muffel-*`, `-damwild-*` | ThJGAVO § 20 |
| Zuwachs Schwarzwild 115 % des Bestands (seit 23.12.2026, vorher 200 %) | `wd-schwarz-nettozuwachs-polen` (vorher `wi-zuwachs-schwarzwild-gesamtbestand`) | Zähltreiben Nordostpolen, ein Jahr; Übertragung ist Annahme (`sa-schwarz-stand`) |
| Streckendichten Reh 2,94 (bis 23.12.2026 3,35, Landeswald doppelt gezählt), Rot 1,41 Stück/100 ha; Schwarz 2,37 (Mittel 2014/15–2024/25) auf 1,43 Mio. ha Jagdfläche | `wi-streckendichte-*`, `wd-schwarz-streckendichte-th-2014-2024` | Landtagsdrucksachen, DJV-Jahresstrecken; eigene Rechnung |
| Fallwildanteil an der Strecke | `wi-fallwild-anteil-strecke-*-ni` | Landesjagdbericht Niedersachsen 2023/24 |
| Streifgebiete (Kernel 95 %): Reh 69 ha Mischlandschaft bzw. 351 ha Waldgebiet, Rot 543 (weiblich) / 949 (männlich), Muffel 544, Schwarz 460 ha | `rn-reh-streifgebiet-kde95`, `wi-streifgebiet-reh-sommer`, `wi-streifgebiet-rothirsch-jahr`, `wa-muffel-aktionsraum-kernel95`, `rn-sw-streifgebiet-kde95-mv` | Telemetrie; Thüringer MCP-Werte (`rn-rot-streifgebiet-*-th`) nur als Prüfstein |
| Abwanderung junger Rehe: Anteil 34 % (Mischlandschaft) bzw. 12 % (Waldgebiet), mittlere Distanz 12,85 km | `rn-reh-abwanderung-anteil`, `rn-reh-abwanderung-distanz` | |
| Wolf: Dichte 1–3 Tiere/100 km², 42,3 Risse je Wolf und Jahr, Biomasseanteile Sachsen; Luchs: Rissintervall Reh 4,7–6,7 Tage | `wo-*`, `rn-luchs-*` | nur über Stufen, Spielannahme |
| Körpermasse für Verbissgewicht | `wi-koerpermasse-weiblich-alt-*` | eine Untersuchung für alle vier Wiederkäuer |
| Wildbret je Stück und Klasse | `wi-wildbret-*` | Forstamt Hinterweidenthal 1999–2006 |
| Leittriebverbiss BWI 2022 (Kalibrierziel) | `wi-bwi2022-leittriebverbiss-th-*`, `-6l-*` | BWI-Verjüngungsaufnahme, eigene Auswertung (`werkzeuge/kalibrierung/bwi_verjuengung.py`) |
| Pflanzen 20–130 cm je ha, Verdünnung, Zaun in der BWI | `wi-bwi2022-aesungspflanzen-th`, `wi-bwi2022-verbiss-elastizitaet-*`, `wi-bwi2022-leittriebverbiss-zaun-6l-*` | ebenso |
| Leittriebverbiss Thüringen 2013 (Vergleich) | `pefc15-verbiss-*`, `wi-leittriebverbiss-th-2013-*` | Thüringer Verbissinventur |
| Kontrollzaun Brandenburg (Prüfstein) | `wi-kontrollzaun-bb-*` | Lagebericht Forstwirtschaft Brandenburg 2007–2009 |
| Tanne/Buche Bayern 1991 und 2024 | `vm-leittriebverbiss-*-by-2024`, `wi-leittriebverbiss-*-by-1991` | Forstliches Gutachten Bayern |
| Höhenverlust je Verbiss 1 Jahr, Tanne 2 (Buche 0,7, Fichte und Douglasie 0,3: `sa-hoehenverlust-artweise`) | `vm-hoehenverlust-leittriebverbiss` | Forstverwaltung Bayern |
| Zusatzsterben bei Dauerverbiss 9,5 %/a | `wi-tanne-zusatzsterben-dauerverbiss`, `wi-tanne-verbissen-ohne-schutz` | Zaunversuch Bergmischwald; eigene Rechnung |
| Zaun neu 95,5 %, im BWI-Mittel 47 %, Standdauer 5 Jahre | `wi-zaun-wirksamkeit-versuch`, `wi-zaun-wirksamkeit-bwi3`, `wi-zaun-standdauer` | Ausschlussversuch Bayern, BWI 3, LWF |
| Schutzhöhe Reh 1,2 m, Rot/Dam 1,6 m | `wi-schutzhoehe-*` | LWF-Merkblatt 40 |
| Neue Schälschäden Fichte 5,2, Buche 1,6, Edellaub 14,1 %; Toleranz | `pefc15-schaele-*`, `wi-schaele-*` | Thüringer Schälinventur 2013 |
| Schälbereich 4–20 cm BHD | `wi-schaele-bhd-bereich-fichte` | Rotwildkonzeption Nordschwarzwald |
| Fäule 68 %, 17,4 cm/a, 42 % Volumen; Wertverlust 15 % je geschältem Baum (11–24; bis 23.12.2026 25 %) | `wi-schaele-faeule-*`, `nr3-sc-wertverlust-fichte-je-geschaeltem-baum` | Tschechien, Belgien (Fichte; eigene Rechnung) |
| Fegebereich 0,2–1,5 m, gefährdete Arten | `wi-fegen-*` | WSL |
| Eigenjagd 75 ha, Plan 3 Jahre ±30 %, 1 : 4 außerhalb | `jagd-eigenjagd-mindestgroesse-th`, `jagd-abschussplan-*`, `wi-abschuss-verhaeltnis-*` | ThJG, ThJGAVO |
| Ziel Mischbaumarten < 25 % | `wi-verbiss-ziel-mischbaumarten-th-2025` | PEFC-Bericht 2015 |
| Einstandsgebiete | `jagd-einstandsgebiet-rotwild-flaeche-*`, `wi-einstandsgebiete-*` | Landtag, ThürEGVO 2014 |

## Gleichungen

Dichten in Stück je 100 ha Revierfläche, Frühjahrsbestand zum 1. April, getrennt nach weiblich (W) und männlich (M). Feinere Alters- oder Geschlechtsklassen tragen die belegten Zuwachsraten nicht: Sie beziehen sich nur auf den weiblichen Frühjahrsbestand und sind schon um die Jungwildverluste bis zur Jagdzeit gekürzt.

**Bestand (population.js), je Art und Jagdjahr**

- (P1) Zuwachs `Z = r · W · k`, `k = max(0, 1 − (N/K)^θ)`, `K = c · N_ref · Äsungsindex`, N = W + M.
- (P2) Abschuss A in Stück je Revier, umgerechnet auf 100 ha und nach Gliederung auf Jungtiere, weibliche und männliche Stücke verteilt; was in einer Klasse fehlt, kommt aus den anderen, Rest als `nichtErfuellt`.
- (P3) Rest bis zum Frühjahr: `R = N + Z − A`, Fallwild `F = φ · R` (Teil der Strecke), Überleben `(1 − φ)(1 − m)(1 − π)` mit sonstiger Sterblichkeit m und Prädation π (Wolf + Luchs, Eingabe).
- (P3a) Prädation π je Art: Zahl (für alle Arten, wie bisher), Objekt je Art oder Stufe `keine | niedrig | mittel | hoch` (praedation.js): Wolf `Risse = Wölfe/100 ha · 42,3 · Stückanteil(Art)`, Stückanteil ∝ Biomasseanteil / Körpermasse, Luchs `Risse Reh = (100 ha / Fläche je Luchs) · 365 / Rissintervall`; `π = min(0,9; Risse / Frühjahrsdichte)`, Wolf + Luchs höchstens 0,9.
- (P4) Austausch je Geschlecht: `D ← D + e · (D_Umland − D)`, `e = 1 − (1 − e_Raum)(1 − e_Abw)`, `e_Raum = A_s / (A_s + A_Revier)`, A_s = Streifgebiet (Kernel 95 %) der Art und des Geschlechts; beim Reh `e_Abw = a · j · exp(−(√A/2)/d)` mit Abwanderungsanteil a, Jungtieranteil j des Restbestands und mittlerer Distanz d (A in km²).
- (P5) Referenzdichte aus der Streckendichte S: Im Gleichgewicht ist `S/N = r · w · k0 + 1 − 1/(1 − m)`, `k0 = 1 − c^(−θ)`, also `N_ref = S / (S/N)`.
- (P6) Fallwildrate aus dem Fallwildanteil f der Strecke: `x = f (1 − m) S/N`, `φ = x / (1 + x)`.
- Ohne Abschusseingabe gilt der landesübliche, bestandserhaltende Abschuss `A = N + Z − N / ((1 − φ)(1 − m))` mit gleichem Anteil beider Geschlechter am Altwild. Mit einer Zahl verteilt das Modul nach der Richtwert-Gliederung der Verordnung; als `{ jung, weiblich, maennlich }` genau so.

**Verbiss (verbiss.js), je Baumart des Kerns und Höhenklasse k**

- (V1) Verbissdruck `B_k = Σ_a D_a · g_a · R_a(k) / B_ref`, `g_a = (Masse_a / Masse_Reh)^0,75`, `R_a(k)` = Anteil der Klasse unter der Äserhöhe der Art. Schwarzwild verbeißt nicht (g = 0).
- (V2) `B_ref = N_ref,Reh + Flächenanteil der Rotwild-Einstandsgebiete · N_ref,Rot · g_Rot`: der Thüringer Mittelwert, an dem die Verbissprozente hängen (seit Wildkopplung 2: BWI 2022, Aufnahme 2021–2022, derselbe Zeitraum wie die Strecken der Referenzdichte).
- (V3) `p = 1 − exp(−λ_ref · B^ε · (B_k/B) · V · W · S · F_Wolf)` mit B = Gesamtdruck, ε = 0,15 (Spanne 0,04–0,25; ε = 1 ergibt die frühere Form `λ_ref · B_k`), unter B_u = 2 / Reh-Streckendichte (Untergrenze des belegten flachen Bereichs, rund 0,6) linear `B_u^ε · B_k/B_u`, F_Wolf = 1 oder Verlagerung im Wolfsterritorium (Kerngebiet 0,80, Ausweichgebiet 1/0,80), `λ_ref = −ln(1 − p_BWI2022,Art)`; V = Verdünnung `clamp(Angebot^(−δ); 0,25; 4)` mit δ = −Elastizität der BWI 2022 (rund 0,1), Angebot = `(S + max(0, N_BWI − S_ref)) / N_BWI` (KOPPLUNG.md, Punkt 4), W = Winter (mild 0,8 / normal 1 / streng 1,25), S = Schwerpunktbejagung 0,8.
- (V4) Schutz: Zaun `p · (1 − w(t))`, `w(t) = w0 (1 − u)^t`; Einzelschutz `p · (1 − Anteil · R_Schutzhöhe(k) · w_E)`.
- (V5) Wirkung: `Zuwachsfaktor = max(0, 1 − p · L)` (L = 1 Jahr, Buche 0,5, Fichte und Douglasie 0,3, Tanne 2), `Zusatzsterben = c_v · f · p² + Fegen · s_F` (f = 1, Buche 0,2), `c_v` so, dass bei p = 0,71 die zusätzliche Sterberate 9,5 %/a beträgt.
- (V6) Fegen an Arten der Fegeliste im Höhenbereich 0,2–1,5 m: `1 − exp(−λ_F · B_Fegen)` mit Reh und Rotwild.

**Schäle (schaele.js)**: `B = (D_Rot + Σ_{Dam, Muffel} D_a · g_a/g_Rot) / N_ref,Rot`, `p = 1 − (1 − p_2013)^B` neu geschälte Bäume je Jahr im BHD-Bereich 4–20 cm; Eiche, Kiefer, Lärche mit `p_Fichte`-Rate × Verhältnis ihres Schälanteils zur Fichte in der BWI 2022 Thüringen; Rückgabe mit Fäuleanteil, Fäulefortschritt und Wertverlust.

**Gutachten (gutachten.js)**: Leittriebverbiss je Gruppe als gewichtetes Mittel der Klassen zwischen 0,2 m und der Äserhöhe des Rehs; Gewichte = Pflanzenzahlen der Kernschicht, sonst gleich. Mischbaumarten = Eiche, Edellaub, sonstiges Laubholz, Lärche, Tanne, Douglasie. Optional Stichprobe mit binomialer Ziehung.

**Jagd (jagd.js)**: Eigenjagd ab 75 ha zusammenhängender Fläche, sonst Jagdgenossenschaft. Dann bestimmt der Pächter den Abschuss; der Abschusswunsch des Spielers (`abschuss`) wirkt nicht, nur `abschussGenossenschaft` (Vorgabe des Spiels). Rehwild: Mindestabschuss; Schwarzwild: ohne Plan; Rot-, Dam-, Muffelwild außerhalb der Einstandsgebiete: ohne Zahl im Verhältnis 1 : 4. Plan: drei Jahre, je Jahr ein Drittel ±30 %.

## Benutzung

```js
import { erzeugeRevier, jahr } from './simulation/wild/index.js';

const revier = erzeugeRevier({ flaeche_ha: 120, zusammenhaengend_ha: 120, rotwildgebiet: 'thueringer-wald' });
const e = jahr(revier, {
  abschuss: { reh: 8, rot: 3, schwarz: 2 },              // Stück im Revier (Eigenjagd)
  schutz: { zaun: { alterJahre: 2 }, einzelschutz: { tanne: 0.5 } },
  winter: 'streng',
  praedation: { wolf: 'mittel', luchs: 'niedrig' },      // wählbare Annahme, Standard keine
  wolfLage: 'kerngebiet',                                 // nur mit Wolf sinnvoll; Standard keine Verlagerung
});
e.verbiss.arten.eiche[0];    // { klasse, verbiss, zuwachsfaktor, fegen, zusatzsterberate }
e.population.arten.reh;      // Strecke, Fallwild, Wildbret (kg), Dichte vorher/nachher
e.schaele.arten.fichte;      // Anteil neu geschält je Jahr, BHD-Bereich, Fäule, Wertverlust
e.gutachten;                 // Leittriebverbiss je Gruppe, Mischbaumarten, Ziel 25 %
```

`erzeugeRevier({ …, landschaft: 'waldgebiet' })` wählt das große Reh-Streifgebiet geschlossener Waldgebiete geringer Dichte; Standard ist die Mischlandschaft.

Rotwild-Einstandsgebiete: `harz`, `zillbach-pless`, `schleiz-greiz-lobenstein`, `thueringer-wald`. Dam- und Muffelwild nur mit `damwildvorkommen` bzw. `muffelvorkommen` und einer vorgegebenen Dichte (`dichte`, `umland`), weil ihre Strecken bekannt sind, die Flächen der Einstandsgebiete aber nicht.

## Aktivität, Sichtbarkeit und Ansitz (aktivitaet.js)

Zusatzschicht für Karte, Tagesschritt und Einzeljagd. Sie liest die Dichte (Stück je 100 ha), ändert aber weder Bestand noch Verbiss noch Strecke des Jahresmodells. Jeder Faktor gibt an, ob er belegt ist (nur Kennzahlen), teilweise belegt ist (Kennzahl mit Spielannahme), angenommen ist oder neutral bleibt (kein Beleg, Faktor 1). Sonnenauf- und -untergang sind Eingaben.

| Größe | Kennung(en) | Herkunft |
|---|---|---|
| Monatsfaktor Sichtbarkeit Reh | `ja-sicht-reh-monatsfaktor-jan` … `-dez` | Beobachtungsfahrten Borgerhau, aus einer Kurve abgelesen (Schätzung) |
| Kitzscheu nach Jagdbeginn | `ja-sicht-kitze-nach-jagdbeginn-jan`, `sa-akt-kitze-scheu-oktober`, `sa-akt-kitze-scheu-verlauf` | Borgerhau; Oktoberwert nur in der Anmerkung |
| Dämmerungsanteil Reh 60 %, Fenster ±1 h | `wi-aktivitaet-reh-daemmerungsanteil`, `sa-akt-daemmerungsfenster` | Bonnot u. a. 2020 (Einzelwerte) |
| Tagesindex Reh ruhig / gestört, Jagdzeit, Luchs | `wi-aktivitaet-reh-tagesindex-ruhig`, `-gestoert`, `wi-aktivitaet-reh-jagdzeit-faktor`, `wi-aktivitaet-reh-luchs-faktor`, `sa-akt-reh-stoerung-interpolation` | Bonnot u. a. 2020 |
| Form Tagesgang Reh | `sa-akt-reh-tagesgang-form` | Spielannahme (stückweise konstant, Index als Stundenrate) |
| Schwarzwild: Aktivitätsanteil bei Tageslicht | `wi-aktivitaet-schwarzwild-tagaktivitaet-mv`, `sa-akt-sw-tagesgang-form` | Mecklenburg-Vorpommern (Schätzung) |
| Schwarzwild: aktiver Tagesanteil, aktive Stunden (getrennt, nicht verrechnet) | `wi-aktivitaet-schwarzwild-tagesanteil`, `rn-sw-aktivitaetsdauer` | Baden-Württemberg; Schaalsee |
| Muffel: aktiver Tagesanteil | `rn-muffel-aktiv-anteil` | Caroux |
| Wetter Reh (Ansitz) | `tw-reh-ansitz-rr-temperatur-sommer/-herbst/-winter`, `tw-reh-ansitz-rr-regenstunde-sommer`, `tw-reh-ansitz-rr-wind-sommer`, `sa-akt-wetter-regen-herbst-winter`, `sa-akt-wetter-wind-neutral`, `sa-akt-wetter-jahreszeiten`, `sa-akt-wetter-bezug-monatsmittel`, `sa-akt-wetter-grenzen` | Bayern, Strecke (Reh- und Jägerverhalten) |
| Wetter Reh (Bewegungsjagd, Winter) | `tw-reh-bewegungsjagd-rr-*` | Bayern |
| Wind auf den Wechsel | `sa-akt-wind-auf-wechsel` | Jägerwissen, Annahme |
| Schwarzwild Temperatur | `tw-sw-aktivitaet-temperatur-obergrenze`, `sa-akt-sw-hitze-abnahme` | Baden-Württemberg; Abnahme geschätzt |
| Schwarzwild Mond (umstritten, Standard neutral) | `tw-sw-nachtaktivitaet-himmelshelligkeit-schwelle`, `sa-akt-sw-mond-minderung` | Toskana; Gegenbefunde |
| Rotwild Mond und Niederschlag | `tw-rot-strecke-vollmond-spaet`, `tw-rot-strecke-niederschlag-10mm`, `sa-akt-rot-spaete-jagdzeit` | Westnorwegen, übertragen |
| Anblick im Eichzustand, Ansitzdauer | `jv-ansitz-anblick-reh-nrw`, `jv-ansitz-anblick-schwarzwild`, `jv-ansitz-dauer-mittel`, `sa-akt-ansitzdauer-uebertragen`, `sa-akt-ansitz-bezugsfenster` | Nordrhein-Westfalen; Böblingen |
| Ansitze je Stück (Erlegung nach Anblick) | `jv-ansitz-ansitze-je-reh-nrw`, `jv-ansitz-kirrung-ansitze-je-sau` | ebenda |
| Dichte linear, Bezugsdichte | `ja-aufwand-sichtung-dichte-elastizitaet`, `sa-akt-bezugsdichte` | Borgerhau; Bezug = Referenzdichte des Moduls |
| Ort | `jv-ansitz-kirrung-stunden-je-sau`, `jv-ansitz-feld-stunden-je-sau`, `jv-ansitz-ansitze-je-reh-kanzel-berlin`, `sa-akt-ort-reh-drueckjagdstand`, `sa-akt-ort-aesungsflaeche`, `sa-akt-ort-bezug` | Böblingen; Berlin; Annahme |
| Bestand | `sa-akt-sichtbarkeit-bestand` | übertragen aus der Luftzählung |
| Jagddruck | `sa-akt-jagddruck`, `jv-ansitz-intensitaet-nrw` | Form angenommen, Bezug Eichrevier |
| Treffer | `ja-schuss-trefferkurve-koeffizient`, `sa-akt-trefferkurve-konstante`, `ja-schuss-entfernung-reh-mittel`, `ja-schuss-entfernung-sau-mittel`, `sa-akt-treffer-lagefaktoren` | Großbritannien (CC BY), Deutschland |
| Flucht (nur Anzeige) | `ja-flucht-lungenschuss-koeffizient`, `sa-akt-flucht-form`, `ja-flucht-liegt-anteil-reh/-sau`, `wi-koerpermasse-weiblich-alt-reh`, `wi-wildbret-schwarz-bache` | Nordeuropa, Deutschland |

**Tagesgang Reh.** Dämmerungsfenster je ±h_D (1 h) um Sonnenauf- und -untergang tragen den Anteil a_D = 0,6, je zur Hälfte. Für den Rest gilt r_Tag / (r_Tag + r_Nacht) = I, mit r als Aktivität je Stunde:

    c = (1 − a_D) / (I · h_Tag + (1 − I) · h_Nacht),  r_Tag = I · c,  r_Nacht = (1 − I) · c
    I = I_ruhig + s · (I_gestört − I_ruhig);  Jagdzeit: I / 1,2;  Schonzeit mit hoher Luchsdichte: I · 1,2

**Tagesgang Schwarzwild.** a_T = 0,121 der Aktivität fällt gleichmäßig zwischen Sonnenauf- und -untergang, der Rest gleichmäßig auf die Nacht. `aktTagesgang` gibt die Dichte × 24 zurück, im Mittel also 1.

**Wetter Reh.** W = RR_T^(T − T_Monat) · RR_Regen^h_Regen · RR_Wind^(v − v_Monat) (Wind nur im Sommer), begrenzt auf 0,3–2. Außerhalb 1.5.–15.1. ist W = 1.

**Schwarzwild.** Temperatur: f = 1 bis 17 °C, dann linear auf 0,6 bei 28 °C, an Regentagen 1. Mond: f = 1 − k · clamp((H − 2,5) / (4 − 2,5)), Standard k = 0.

**Ansitz.**

    λ₀ = −ln(1 − p_A,Bezug) / t_Bezug          (Reh 0,168 je h, Sau an der Kirrung 0,068 je h)
    μ  = λ₀ · (D/D₀) · S · O · B · W · J · T · t
    T  = (Aktivität im Ansitzfenster / t) / (Aktivität im Bezugsfenster / t_Bezug)
    P(Anblick) = 1 − exp(−μ)
    q  = (1 / Ansitze je Stück) / p_A,Bezug   (Reh 0,32, Sau 0,56)
    R_Treffer = P_T(d) · L / P_T(d_Bezug),  P_T(d) = 57 / (57 + e^(0,01 · d))
    P(Erlegung) = (1 − exp(−μ · Schusszeitanteil)) · min(1, q · R_Treffer)

Im Eichzustand (D = D₀, Monat und übrige Faktoren 1, Abendansitz von 3,3 h) ergibt das genau die Eichwerte: Reh 42,5 % Anblick und 7,25 Ansitze je Stück, Sau 20 % Anblick und 9 Ansitze je Sau.

## Bestandsschätzung (zaehlung.js)

Das Modell kennt den wahren Bestand, der Spieler nie. Jedes Zählverfahren ist ein Messinstrument mit systematischem Fehler (Erfassungsfaktor, fest je Revier oder Jahr, dem Spieler unbekannt), zufälliger Streuung und Aufwand (Euro nur, wo als Kennzahl belegt; sonst Arbeitsstunden; Wartezeit bis zum Ergebnis). Ohne Zufallsfunktion gibt jede Funktion Erwartungswert und Streuung zurück, mit Zufallsfunktion eine gezogene Messung. Jede Rückgabe nennt ihre Kennungen und ob Fehler und Aufwand belegt oder angenommen sind. `zaehlVergleich()` stellt die Verfahren für eine Art nebeneinander (Kosten gegen Genauigkeit).

| Größe | Kennung(en) | Herkunft |
|---|---|---|
| REM-Streuung bei 20 Kameras Reh 0,42, Rothirsch 0,51, Mittel 0,45; Untergrenzen 0,24 / 0,39 | `wk-rem-cv-*` | Österreich, 19 Reviere (Wohlfahrt u. a. 2025) |
| Form der Streuung nach Kamerazahl, andere Arten | `sa-zaehl-kamera-cv-wurzel`, `sa-zaehl-kamera-cv-andere-arten` | eigene Annahme, an zwei Eichpunkten belegt |
| Verhaltensfehler ±19 %, Wechsel +24 % | `wk-verhalten-fehler-max`, `wk-wechsel-erfassung-hirsch`, `sa-zaehl-kamera-verhalten`, `sa-zaehl-kamera-wechsel-uebertragung` | Bayerischer Wald; Virginia (Weißwedelhirsch, übertragen) |
| Ausfall 12 %, Richtwert 30 Kameratage | `wk-ausfall-kameras`, `wk-kameratage-standort-min` | Österreich; Böhmerwald |
| Kamerapreis, Batterie, Funktarif, Kontrollen, Sichtung, Leerbilder, KI-Vorfilter | `wk-kamera-preis-*`, `wk-batterie-kosten-jahr`, `wk-funktarif-jahr`, `wk-kontrollen-jahr`, `wk-sichtung-min-je-foto`, `wk-leerbilder-anteil`, `wk-ki-vorfilter-einsparung`, `wk-tierbilder-je-kameratag-bergwald` (schaetzung), `sa-zaehl-kamera-besuch-stunden` | Böhmerwald, Handelspreise 2026, MegaDetector-Projekt; Besuchszeit Annahme |
| Defäkationsraten Eberswalde Reh 14, Rot 19, Dam 24; UK Reh 20 | `bs-losung-defaekation-*` | Voth/Meyer 2015 (sekundär), Mayle 1999 |
| Genauigkeit ±20 % bei 100 Haufen; Winter-Sprünge −60/+62 %; Freiwillige 68 % | `bs-losung-genauigkeit-100-haufen`, `bs-losung-jahresschwankung-rotwild`, `bs-losung-freiwillige-findrate`, `sa-zaehl-losung-*` | Mayle 1999; MV/BB 2002–2007; Büsching 2014 |
| Kosten Losung 0,50 €/ha, 0,5–1 Personentag je Revier | `bs-losung-kosten-ha`, `bs-losung-aufwand-revier-th` | Ehrhart 2016; Thüringen 1995 |
| Scheinwerfer: Kahlwild 0,6 (0,55–0,7), Hirsche 0,3, dritte Nacht 73 %, 0,5–1,3 €/ha, Team 2.000–4.000 ha | `bs-scheinwerfer-*`, `sa-zaehl-scheinwerfer-*` | DBU-Methodenvergleich (Graeber 2016) |
| Formblattfaktor 0,5 (0,33–0,8) | `bs-spiel-formblatt-erfassungsfaktor` (schaetzung), `sa-zaehl-formblatt-streuung` | Kalø, Pfälzerwald, Graubünden |
| Kotgenetik: Vertrauensbereich 2,5–4,4 um 3,3; 4–6 €/ha; Mindestfläche Rotwild 10.000 ha | `bs-genetik-rotwild-pfaelzerwald`, `bs-genetik-kosten-*`, `bs-genetik-mindestflaeche-rotwild`, `sa-zaehl-genetik-*` | Ebert u. a. 2021, Graeber 2016 |
| Wärmebild vom Fahrzeug: 58–88 % der Genetik, 1–3 €/ha | `bs-waermebild-boden-*`, `sa-zaehl-waermebild-*` | Graeber 2016 |
| Streckenrückrechnung: Zuwachsraten der Verordnung; Mindestfläche 10.000 ha, Kohortenverzug 7 Jahre | `jagd-zuwachsrate-*-th`, `wi-zuwachs-schwarzwild-gesamtbestand`, `bs-kohorte-mindestflaeche`, `bs-kohorte-verzug-jahre` | ThJGAVO § 18; Ehrhart 2016; Donini 2021 |
| Weisergatter: Bau 6–8 Personenstunden, Aufnahme 45–70 min, ≥ 30 Paare, intakt 90 % / 52 %, 600 € Förderpauschale | `bs-wg-*`, `sa-zaehl-wg-*` | Sachsen, Österreich, Bayern |
| Verbissaufnahme: 75 Pflanzen je Fläche; Stichproben 190/390/940 Pflanzen; Trakt 14 % gegen Raster 20 % | `bs-vi-*`, `sa-zaehl-vi-*` | Bayern, Nationalpark Bayerischer Wald, BaySF |

**Gleichungen**

- (Z1) Messwert `M = D · f · ε`, D wahre Dichte, f systematischer Faktor (mit Zufall log-gleichverteilt in seiner Spanne oder vom Aufrufer je Revier fest vorgegeben), ε lognormal mit Mittel 1 und Variationskoeffizient c: `σ² = ln(1 + c²)`, `μ = −σ²/2`. Angezeigter Bereich `M · exp(±1,96 σ)`; Faktorbereich zur Wahrheit `[f_min · e^(μ−1,96σ), f_max · e^(μ+1,96σ)]`.
- (Z2) Wildkamera: `c = max(c_min, c_20 · √(20/n_w))`, `n_w = n (1 − Ausfall)`; `f = Wechselfaktor · [1 − 0,19; 1 + 0,19]`. Bilder `= n · Tage · Tierbilder/(1 − Leeranteil)`, Sichtung `= Bilder · 1 min` (× 0,2 mit KI-Vorfilter); Besuche `= 2 + Kontrollen/Jahr · Tage/365`.
- (Z3) Losung: Haufen `H = D/10⁶ · 100 m² · Trakte · 100 d · R_Eberswalde · Fundrate`; `c_stat = (0,20/1,96) · √(100/H)`, `σ_Winter = (ln 1,62 − ln 0,40)/2/1,96/√2 ≈ 0,25`, `c = √((1+c_stat²)(1+c_W²)) − 1)`; `f ∈ [14/20; 20/14]` × Fundrate.
- (Z4) Scheinwerfer: `f = w · f_Kahl + (1 − w) · f_Hirsch` (w Weibchenanteil), `σ = |ln 0,73|/√2 / √Nächte`.
- (Z5) Kotgenetik: `f = 1`, `σ = ln(4,4/2,5)/(2 · 1,96) ≈ 0,14`.
- (Z6) Streckenrückrechnung: `N̂ = S̄ / (F/100) / (r · w)`. Im Modellgleichgewicht ist `S/N = r · w · k0` (Gl. P5, m = 0), also `N̂/N = k0 = 1 − c^(−θ) ≈ 0,89`: die Rückrechnung ergibt einen Mindestbestand, ohne dass ein Fehlerfaktor angesetzt wird.
- (Z7) Weisergatter: je Baumart p außen = Mittel der Klassen 0,2 m bis Äserhöhe Reh aus `verbiss()`; innen `p · (1 − w_Zaun(t, gewartet))`; Wildeinfluss `E = 1 − ZF_außen/ZF_innen` mit `ZF = 1 − p · L` (Gl. V5); Messung `E · (1 + 0,3/√m · z)`; Verbissprozente binomial aus `m · 10` Pflanzen, Wilson-Bereich. Ausfall je Jahr `1 − q^(1/T)` (q = 0,90, T = 10; Gebirge 0,52, 9).
- (Z8) Verbissaufnahme: `n = Flächen · 75 · Anteil`, `x ~ Bin(n, p · f_Auswahl)`, Standardfehler `√(p(1−p)/n)`, erkennbare Änderung `200/√n` Prozentpunkte.

## Niederwild und Raubwild (niederwild.js)

Eigenes Teilmodul mit eigenem Revierzustand (`erzeugeNiederwildRevier`, `niederwildJahr`), getrennt vom Schalenwild. Gleichungen nach dem Eintrag `praedatorenbejagung-wirkung` (Bedeutung für die Simulation), je 100 ha und Jahr: Raubwild je 100 ha Revierfläche, Feldhase und Rebhuhn je 100 ha Offenland. Jeder Wert trägt Kennung und Status in der Rückgabe (`grundlage`); `niederwildGrundlagen()` trennt belegt, Schätzung und Spielannahme.

| Größe | Kennung(en) | Herkunft |
|---|---|---|
| Fuchs λmax 1,56 (r = 0,56) einschließlich Zuwanderung | `wa-fuchs-lambda-max-frankreich` | Nordfrankreich, belegt |
| Fuchs K = 2,5 (2–3) | `sa-nw-fuchs-kapazitaet` | Spielannahme; Vergleich `wa-fuchs-tragfaehigkeit-frankreich` |
| Fuchs Start 1,8 Altfüchse | `wa-fuchs-altfuechse-je-100ha-th-schaetzung` | Geheckdichte × 2,5, Schätzung (Mindestwert) |
| Frühjahrsentnahme (Feb–Jun) voll ausgeglichen | `wa-fuchs-entnahme-erhalt-frankreich` | Frankreich, belegt (Anmerkung) |
| Untergrenze 0,28 (0,25–0,32) · K | `sa-nw-fuchs-untergrenze` | Messwert Lieury ohne eigene Kennzahl |
| Revierkopplung, volle Wirkung ab 500 ha | `sa-nw-fuchs-kopplung-vollflaeche` | Spielannahme (1,6-km-Umkreis, NLWKN) |
| Dachs Geburten 35 % des Bestands (30–40) | `nr3-dachs-zuwachs-hakel` | Hakel, belegt |
| Dachs sonstige Verluste 19 % beim Startbestand, Bestand ohne Jagd 1,52 | `sa-nw-dachs-gleichgewicht` | abgeleitet: Thüringer Jagdstrecke (0,13 je 100 ha ohne Fallwild) hält den Startbestand |
| Dachs Start 0,84 | `wa-dachs-gehecke-th-2019` × `sa-nw-dachs-altdachse-je-geheck` | Schätzung |
| Dachs Fall- und Unfallwild 28 % | `wa-fallwild-dachs-anteil-bund` | Bund, nur Hochrechnung der Strecke |
| Waschbär Zuwachs 20 %/Jahr, K 3,8–5,7 | `wa-waschbaer-zuwachs-unbejagt-mueritz`, `wa-waschbaer-dichte-mueritz` | Müritz, belegt |
| Waschbär K trocken × 0,5, Start = K | `sa-nw-waschbaer-kapazitaet-trocken`, `sa-nw-waschbaer-start` | Spielannahmen |
| Waschbär Jagdwirkung | `sa-nw-waschbaer-jagd-kopplung`, `wa-waschbaer-streifgebiet-floater-max` | Spielannahme |
| Höhlenbrüter 0,8–6,2 % | `wa-waschbaer-praedation-jungvoegel-anteil`, `sa-nw-waschbaer-hoehlenbrueter-form` | Müritz; Skalierung Annahme |
| Feldhase z0 = +0,151 (−0,24…+0,37), Start 7,88 | `wa-feldhase-dichte-referenz-th-{fruehjahr,herbst}-2020…2024` | Thüringer Referenzgebiete, eigene Rechnung |
| Feldhase Winterüberleben 0,85, Koeffizienten 0,1 / 0,005, Obergrenze 29,2 | `sa-nw-feldhase-*` | Spielannahmen |
| Rebhuhn Start 0,22 Paare | `wa-rebhuhn-paardichte-th-2021` | WILD, belegt (Widerspruch zu rund 0,39) |
| Rebhuhn λ-Stufen, Obergrenze, Zuschlag 1,4, Schwelle 0,6 K, 3 Jahre | `sa-nw-rebhuhn-*` | Spielannahmen (Göttingen; britische Versuche nur sekundär) |
| Nestüberleben 0,25 / 0,5 | `wa-rebhuhn-nestueberleben-hecke-rain`, `-bluehflaeche` | Göttingen, belegt (nur als Angabe) |
| Nestverlust p0 Bergwald 0,41, Offenland 0,595 (0,595–0,77) | `wa-kunstnest-raub-schwarzwald`, `wa-zaun-kiebitz-schlupf-aussen`, `wa-kiebitz-schlupf-havelland` | belegt |
| Fuchsanteil am Nestverlust 0,432 | `sa-nw-nestverlust-fuchsanteil` | Messwert nur in Anmerkung |
| Zaun: Schlupf 0,875 | `wa-zaun-kiebitz-schlupf-innen` | belegt |
| Fuchswirkung auf Bodenbrüter a = 0,25 (0–1) | `sa-nw-fuchswirkung-bodenbrueter` | **wählbar, streitig** |

Gleichungen:

- (N1) Fuchs: `N' = max(N + r·N·(1 − N/K) − k·E_JulJan, min(N + r·N·(1 − N/K), u·K))`, danach `× (1 − Seuche)`; `k = min(1, koordiniert_ha / 500)`; Entnahme Februar–Juni wirkt nicht. `kompensiert = E − wirksame Entnahme`.
- (N2) Dachs: `N' = max(0, N + b·N − s·N·(N/N0) − E)`; b Geburten, s sonstige Verluste beim Startbestand N0 (Alttiere, Straßenverkehr), E Abschuss und Fang. Gleichwertig mit `b·N·(1 − N/K)`, K = N0·b/s = 1,52. Nachhaltig höchstens b·K/4 = 0,133 je 100 ha und Jahr, kaum über der Thüringer Jagdstrecke; Zuwanderung fehlt.
- (N3) Waschbär: `N' = max(0, N + 0,2·N·(1 − N/K) − k_W·E)`, `K = K_Müritz·(0,5 + 0,5·Gewässer)`, `k_W = 1` an einer Insel, sonst `min(1, Fläche/3 824 ha)`.
- (N4) Feldhase: `Herbst = F·(1 + z)`, `z = z0 + 0,1·Blüh% − 0,005·Wald%`; `F' = min(29,2; Herbst·0,85 − Strecke)`. Mit Zufall ist z0 der Wert eines zufällig gezogenen Jahres 2020–2024.
- (N5) Rebhuhn: `P' = min(P·λ·Z, max(P, 100·Blüh%/100)) − Strecke/2`, λ linear zwischen (1 %; 1,0), (3 %; 1,2), (5 %; 1,2), (7 %; 2,1). `Z = 1 + a·(1,4 − 1)` nur, wenn der Fuchs im Frühjahr unter 0,6·K liegt, höchstens drei Jahre in Folge.
- (N6) Nestverlust: `p = p0·(1 − 0,432·a·(1 − N_Fuchs/K))`; bei a = 1 ist das die Formel des Eintrags `p0·(0,43·N/K + 0,57)`. Im Zaun gilt `1 − 0,875`.
- Feldhase: Für eine Prädatorenwirkung gibt es keinen Wert (`status: 'offen'`).

`BESUCHER_WILD_STOERUNG`: 32 wildbezogene Kennzahlen aus `besucher.json` (Störschwellen, Meidung durch Rotwild und Auerhuhn, Fluchtdistanz des Wildschweins, Hund, Wegedichte, Leinenverhalten, Tageszeit, Aufkommen je Zugang, Wochentag, Monat), eingefroren, `wirkungImModell: false`. Die Fluchtdistanz des Rehs ist nicht belegt.

## Pirsch, Gesellschaftsjagd und Niederwild-Treibjagd (jagdarten.js)

Stand 22.12.2026, Strecke der Gesellschaftsjagd nachgeführt am 23.12.2026. Alle Zahlen über Kennungen; Texte für Spielende in der Du-Form. Keine Euro-Beträge: Standgeld, Hundegeld, Drückjagdböcke und Kirrfutter rechnet das Wirtschaftsmodul (KOPPLUNG.md).

**Pirsch** (`pirschErfolg(e, o)`). Gleiche Kette wie der Ansitz (`aktEinzeljagdErfolg`, gemeinsamer Rechenkern; `aktAnsitzErfolg` rechnet unverändert). Statt des Ortsfaktors wirkt der Anblickfaktor a_P, nach dem Anblick der Erlegungsfaktor e_P:

```
μ = λ₀ · (D/D₀) · M · a_P · B · W · J · T · t
P(Erlegung) = (1 − e^(−μ·s)) · min(1, q · R_T · e_P)
```

| Größe | Kennung | Herkunft |
|---|---|---|
| Übertragung der Ansitzkette (Eichung, Tagesgang, Wetter, Treffer) | `sa-pirsch-uebertragung` | Spielannahme; Eintrag `pirsch` schlägt sie vor |
| a_P = 1,5 (1–2) | `sa-pirsch-anblickfaktor` | Spielannahme |
| e_P = 0,5 (0,3–0,7) | `sa-pirsch-erlegung-nach-anblick` | Spielannahme; mit a_P ergibt sich rund 0,7 der Ansitzleistung je Gang |
| Störung = 2 (1–3) Ansitze im Jagddruck | `sa-pirsch-stoerung` | Spielannahme (Störwirkung umstritten, nicht gemessen) |

Die Stunden je Stück auf der Pirsch sind nicht belegt; das Ergebnis ist deshalb ganz eine Übertragung.

**Gesellschaftsjagd: Recht** (`gesellschaftsjagdPruefen(e)`). Prüft, ob mehr als vier Jagdausübende teilnehmen (`go-gesellschaftsjagd-min-teilnehmer`), und dann je Teilnehmer den höchstens ein Jahr alten Schießnachweis bei Jagden mit bewegtem Wild (`go-schiessnachweis-max-alter`, ThJG § 29 Abs. 2), den Ausschluss von Jugendjagdscheininhabern (`go-jugendjagdschein-alter`), die Mindestdeckung der Jagdhaftpflicht (`go-haftpflicht-*`), brauchbare Hunde (ThJG § 39 Abs. 1), Anzeige und Zahl beim Überjagen (`go-ueberjagen-anzeige-vorlauf`, `go-ueberjagen-max-jagden-jahr`), den Jagdleiter (VSG 4.4) und das Verbot der Treibjagd auf Schalenwild außer Schwarzwild (ThJG § 29 Abs. 3 Nr. 2; gilt auch unter fünf Jägern). Jeder Grund hat `regel`, `text` (Du-Form), `beleg`, `ordnungswidrigkeit` und bei Ordnungswidrigkeit `bussgeldMax` (`go-bussgeld-max-thjg`).

**Gesellschaftsjagd: Strecke** (`gesellschaftsjagdStrecke(e, zufall)`), je Art (Stand 23.12.2026, Nachrecherche „Strecke von Bewegungsjagden“):

```
N = D · A / 100                                   D Frühjahrsdichte je 100 ha Treibfläche (Wald)
k = k_Bezug · (s / A·100 / s_Bezug)^ε · ((s + w · H_w) / s)^ε · F(t) · R(Tage) · W     k_Bezug = −ln(1 − p_Bezug)
E = N · (1 − e^(−k))
H_w = min(Hunde, h_max · A / 100)                 wirksame Hunde
F(t) = (1 − e^(−a·t)) / (1 − e^(−a·t_Bezug)),  F(t_Bezug/2) = 0,74
R = R₀ + (1 − R₀) · min(1, Tage / 28)
```

Die beiden Standfaktoren zusammen sind ((Stände + w · wirksame Hunde) / 100 ha / s_Bezug)^ε: Hunde zählen als Standäquivalente. Weil w ≥ 0 ist, mindern Hunde die Strecke nie, und bei gleicher Schützen- und Hundezahl wächst die Strecke mit der Fläche.

| Größe | Kennung | Herkunft |
|---|---|---|
| p_Bezug Reh 0,078, Rotwild 0,23, Schwarzwild 0,20 je Jagd | `bjs-pfalz-entnahme-je-jagd-{reh,rot,schwarz}` | Pfälzerwald: Strecke je 100 ha Treibfläche / gemessene Dichte je 100 ha Wald (Schätzung, Dichte und Strecke aus verschiedenen Jahren) |
| s_Bezug 16 Stände/100 ha | `bjs-pfalz-schuetzendichte` | Pfälzerwald, aus der Grafik abgelesen (13–20) |
| Schwarzwild: w = 1 (0–5), h_max 8,7/100 ha; Bezugsjagden mit 4,5 Hunden/100 ha, also s_Bezug = 16 + 4,5 | `sa-gj-hunde`, `jv-hund-strecke-je-hund-sw`, `jv-hund-hunde-je-100ha-vogesen`, `jv-drueckjagd-hunde-je-100ha-oesterreich` | Spielannahme: ein Stöberhund wie ein Stand; aus der Hundeelastizität in Kampanien (0,063 Sauen je Hund bei 1,81 Sauen und 8,2 Hunden je Jagd) mit ε; nicht ursächlich, im Apennin ohne Wirkung |
| Rehwild, Jagdform `stoeberjagd`: w ≈ 27 (20–41), h_max = Kastler Hundedichte 4,5/100 ha | `sa-gj-reh-stoeberjagd`, `bjs-kastl-rehe-je-100ha`, `bjs-kastl-rehe-je-jagd`, `bjs-kastl-streckendichte-jahr` | Spielannahme (Schätzung): w so, dass die Kastler Jagd (575 ha, 53,5 Schützen, 26 Hunde, 2,5 h) bei der geschätzten Dichte 16,5 (13–20) Rehe je 100 ha 5,6 Rehe je 100 ha liefert; die Enden der Dichte geben `erwartetSpanne` |
| Rehwild in der Drückjagd, Rotwild immer: w = 0 | – | Hundewirkung nicht belegt |
| ε = 0,8 | `ja-aufwand-strecke-elastizitaet-schweden`, `sa-gj-elastizitaet` | Rehe Schweden, auf Standdichte und alle Arten übertragen |
| Streckenverlauf, t_Bezug = 3 h | `ja-bj-streckenanteil-erste-haelfte`, `go-jagdzeit-max`, `sa-gj-dauerkurve`, `sa-gj-bezugsdauer` | Form Annahme; trifft „90 % der Schüsse in 2 h“ auf 86 % |
| Erholung R₀ = 0,3, 4 Wochen | `sa-akt-jagddruck`, `go-abstand-jagden-min`, `sa-gj-erholung` | Annahme |
| Starker Regen: 4 Schützen weniger (Sauen) | `tw-sw-drueckjagd-starkregen-schuetzenaequivalent` | belegt; ob es regnet, gibt der Aufrufer an (`wetter.starkregen`) |
| Wetter Reh im Winter | `tw-reh-bewegungsjagd-rr-*` über `aktWetterfaktor(…, jagdart: 'bewegungsjagd')` | belegt (Bayern) |
| Jungtieranteil | `jv-drueckjagd-{reh-kitz,rot-kaelber,schwarz-frischlings}anteil-baysf` | belegt |

Jagdform (`e.jagdform`): `drueckjagd` (Standard; Pfälzer Bezug, gilt auch für Standschnaller-Jagden mit wenigen Hunden wie in Niederösterreich) oder `stoeberjagd` (viele kurzjagende Hunde mit Durchgehern). Die Stöberjagd wirkt nur auf Rehwild; ihre Rehstrecke ist eine Schätzung an einem einzigen Revier, deshalb steht bei Rehwild zusätzlich `erwartetSpanne` und ein Hinweis in der Du-Form. Auf Flächen unter 550 ha und unter 3,7 Hunden je 100 ha gibt es je einen Hinweis; einen Abschlag für kleine Flächen rechnet das Modell nicht (nicht belegt).

Dichte: Die Bezüge gelten je 100 ha Wald (Pfälzerwald, Polen). `dichte` soll deshalb die Dichte in der Treibfläche sein, nicht die Dichte je 100 ha Jagdfläche mit Feld; die Referenzdichten des Moduls (Reh 5,51, Sau 2,31) sind Werte je 100 ha Jagdfläche (KOPPLUNG.md).

Bis 22.12.2026 stand für Sauen ein Summand h_S = 0,063 · (min(Hunde/100 ha; 8,7) − 4,5) · A/100 in der Rechnung. Er wurde unter 4,5 Hunden je 100 ha negativ und wuchs mit der Fläche; große Jagden mit wenigen Hunden ergaben null Sauen (PRUEFBERICHT 16).

Mit `zufall` zieht die Funktion je Art binomial aus dem gerundeten Bestand (`gezogen`, `gezogenJung`). Damwild und Muffelwild haben keine Drückjagdstrecke in der Wissensbasis und werden nicht gerechnet (Hinweis). Treiber wirken nur auf den Aufwand. Schlechte Sicht (`wetter.sichtSchlecht`) bricht die Jagd ab (VSG 4.4 § 4 Abs. 13); Tiefschnee, zu lange Jagdzeit und zu kurze Abstände ergeben Hinweise, kein Verbot.

Aufwand (`sa-gj-aufwand`): Teilnehmer × (Anstellen 0,5 h + Jagdzeit) + 25 h Jagdleitung ohne Standkontrolle + 20 min je Stand (`nhb-bj-jagdleitung-ohne-standkontrolle`, `ja-bj-standkontrolle-je-stand`, `go-anstellen-dauer`); Anfahrt, Bergen und Nachsuche fehlen. Störung: `stoerung.jagddruck = { tageSeitBewegungsjagd: 0 }` für `aktJagddruck`, dazu Fluchtstrecke und Rückkehrzeit von Sauen und Rotwild (`wi-flucht-*-drueckjagd-*`, Einzelwerte). Risiken als Erwartungswerte: Angriffe, Verletzungen und Tod von Hunden je Einsatz bei Sauen (`jv-hund-*-je-einsatz-sw`), Schüsse (`jv-drueckjagd-schuesse-je-stueck`), Nachsuchen auf Sauen (`jv-nachsuche-anteil-beschossen-sw-bewegungsjagd`, `jv-nachsuche-erfolg-schwarz`, `sa-gj-nachsuche`), Weichschüsse bei Reh und Rotwild (`ja-schuss-weichschuss-stoeberjagd`), Abbruchregel nach zwei ungeklärten Anschüssen (`go-abbruch-ungeklaerte-anschuesse`).

**Niederwild-Treibjagd** (`treibjagdNiederwild(e, zufall)`, `feldhaseHoechststrecke(d, regel)`). Die erlaubte Höchststrecke Feldhase je 100 ha Offenland nach einer wählbaren Regel:

| Regel | Rechnung | Kennungen |
|---|---|---|
| `wissenschaft` (Standard) | unter 15 Hasen/100 ha im Frühjahr keine Jagd; sonst 5 % des Herbstbesatzes, ab 45 10 %, ab 190 15 % | `tn-sb-*`, `sa-tn-sb-stufen` |
| `hessen` | Herbst unter 3 keine Jagd; 3–10: 70 % des Zuwachses; über 10: 90 % des Zuwachses, ohne Zuwachs 10 % des Herbstbesatzes | `tn-he-*`, `sa-tn-he-dichtegrenze` |
| `niedersachsen` | unter 10–15 im Frühjahr und 20 im Herbst keine Jagd; sonst Herbst − Frühjahr − 0,1 · Herbst | `tn-ljn-*` |

Erwartete Strecke: `min(Besatz der bejagten Fläche, Schützen · 2 · Herbstdichte / 28,4)` (`tn-strecke-je-gast`, `tn-he-hase-herbst-2024`, `sa-tn-strecke-dichte`); ein Kessel bejagt rund 79 ha (`tn-kessel-durchmesser-start`). Liegt die erwartete Strecke über der erlaubten, heißt das Ergebnis `nachhaltig: false` mit Begründung in der Du-Form; die Jagd wird nicht verboten. Mit den Thüringer Referenzdichten 2024 (Frühjahr 9,85, Herbst 13,53) ergibt die hessische Regel 3,3 Hasen je 100 ha (`tn-th-hessenregel-2024`), die beiden anderen keine Jagd. Rebhuhn: nur die hessische Schwelle (3 Paare/100 ha) und 15 % des Herbstbesatzes; die Bedingung „Herbstzuwachs über 250 %“ steht nur in einer Anmerkung und wird nicht geprüft. Jagdzeiten prüft das Modul nicht (keine Kennzahl).

**Kirrung** (`kirrungenZulaessig(flaecheHa)`, `pruefeKirrung(e)` in `jagd.js`): zwei Kirrungen auf den ersten 150 ha, je weitere volle 150 ha eine mehr; 100 m zur Reviergrenze; 1 kg Getreide am Tag, 5 kg andere Kirrmittel; keine Kirrung in Schutzgebieten (`jv-kirrung-*`, ThJGAVO §§ 15–16).

## Schwarzwildstand, Zuwachsfassung und Zusatzmodule (Stand 23.12.2026)

**Schwarzwild.** Die Referenzdichte ist 2,31 Stück/100 ha im Frühjahr, begründete Spanne 1,3–4,7 (`sa-schwarz-stand`). Zwei ältere Stände bleiben für gespeicherte Spiele wählbar und rechnen bitgleich wie damals. Ihre Zahlen sind in `annahmen.json` eingefroren und folgen den Kennzahlen nicht mehr. Sie umfassen auch die Rehstrecke und die Jagdfläche von damals:

```js
const P = erzeugeParameter({}, { schwarzwildStand: '2013' }); // als letztes Argument an erzeugeRevier, jahr, wildJahr … geben
```

| Stand | Annahme | Reh | Schwarzwild | gilt für Spielstände |
|---|---|---|---|---|
| `'2024'` (Standard) | laufende Kennzahlen | 5,51 | 2,31 | heute |
| `'2024-alt'` | `sa-altstand-2024-alt` | 6,28 | 2,09 | vom 23.12.2026, vor der Berichtigung der Jagdfläche |
| `'2013'` | `sa-altstand-2013` | 6,28 | 0,84 | vor dem 23.12.2026 |

**Zuwachsfassung.** Ohne Angabe rechnet das Modul mit dem Zuwachs der Jagdverordnung und ohne unbemerkte Verluste (`'verordnung'`). Die zweite Fassung nimmt gemessenen Zuwachs und zählt Tiere mit, die sterben, ohne je in einer Strecke zu erscheinen. Bestand und Verluste sind gemeinsam geeicht; die Strecke bleibt gleich (`sa-fassung-gemessen`, PRUEFBERICHT 21).

```js
const P = erzeugeParameter({}, { zuwachsfassung: 'gemessen' }); // als letztes Argument an alle Funktionen geben
erzeugeParameter({}, { zuwachsfassung: 'gemessen', unbemerkteVerluste: 'hoch' });       // 'niedrig' | 'mittel' | 'hoch'
erzeugeParameter({}, { zuwachsfassung: 'gemessen', unbemerkteVerluste: { reh: 0.25 } }); // Anteil je Art, übrige Arten 'mittel'
```

`S = (1 − u) · Z` und `N = S / ((1 − u) · z)`: S Strecke mit Fallwild, Z Zuwachs bis zum Beginn der Jagdzeit, z = Z je Stück im Frühjahr, u Anteil der Todesfälle nach Beginn der Jagdzeit, die niemand bemerkt. Im Modell steckt u in der sonstigen Sterblichkeit: `m/(1 − m) = u · z`.

| Frühjahrsdichte je 100 ha | Zuwachs | u niedrig / mittel / hoch | `'verordnung'` | `'gemessen'` niedrig / mittel / hoch |
|---|---|---|---|---|
| Reh | 90 % der weiblichen Tiere (Verordnung 120 %) | 0 / 0,17 / 0,335 | 5,51 | 6,53 / 7,87 / 9,82 |
| Rotwild | 60 % der weiblichen Tiere (Verordnung 75 %) | 0 / 0,175 / 0,44 | 4,23 | 4,70 / 5,70 / 8,39 |
| Schwarzwild | 115 % netto, 262 % brutto | 0,535 / 0,56 / 0,587 | 2,31 | 2,31 / 2,31 / 2,31 |

Beim Schwarzwild ist der gemessene Zuwachs schon um die unbemerkten Verluste gekürzt. Der Regler ändert dort nur, wie schnell sich der Bestand umsetzt. Dam- und Muffelwild bleiben unverändert. Mit den älteren Schwarzwildständen lässt sich die Fassung nicht verbinden. Verbiss, Schäle und Ansitz sind auf die Referenzdichte bezogen und ändern sich im Landesmittel nicht; eine feste Dichte wirkt in der zweiten Fassung schwächer.

**Zusatzmodule** liegen unter `zusatz/`. Das Wildmodul bindet sie nicht ein; wer eines nutzt, lädt es selbst und übergibt es. Ohne Ordner läuft alles wie bisher. Übersicht mit Lizenzen: `../ZUSATZMODULE.md`.

*Rehbestand in Altersklassen* (`zusatz/rehbestand`):

```js
import { REHKLASSEN, rehbestand } from './zusatz/rehbestand/index.js';
wildJahr(revier, { rehbestand: REHKLASSEN, abschuss: { reh: { kitz: 3, schmalreh: 2, geiss: 2, bock: 3 } } }); // Eigenjagd
const { klassen, kitze, erlegt, verluste } = rehbestand(klassenVorher, abschuss, luchseJe100km2, 'streng');   // für sich allein
```

Gezählt wird am 1. April: `schmalreh`, `geissErst` (vor dem ersten Setzen), `geiss`, `jaehrling`, `bock`. Gekoppelt steht der Stand in `revier.rehklassen`; Fallwild, Wolf, Luchs und Austausch rechnet weiter das Wildmodul. Der Satz „thueringen“ ist auf Strecke und Dichte des Wildmoduls geeicht, einzige Eichgröße ist das Kitzüberleben bis zur Jagdzeit: 0,95 in der Vorgabe, 0,73 mit der Zuwachsfassung `'gemessen'` (gemessen 0,66–0,78). Der Satz „norwegen“ enthält gemessene Raten und dient nur dem Vergleich.

*Wahrnehmung* (`zusatz/wahrnehmung`):

```js
import { wahrnehmung, zuwachs } from './zusatz/wahrnehmung/index.js';
const r = wahrnehmung('reh', { x: 0, y: 60 }, { x: 0, y: 0, bewegung: 'still', hochsitz: true }, { wind: { aus: 180, ms: 3 }, licht: 0.4, deckung: 0.5, laerm: 0 });
// r.bemerkt, r.reaktion { flucht, sichern, fluchtstreckeM }, r.leitsinn, r.hinweis
```

`P = 1 − exp(−(s/d)^n · (Sehen + Hören + Wittern))`. n = 2,7 aus Mittel und Streuung der Fluchtdistanz beim Rotwild, s aus der mittleren Fluchtdistanz der Art, der Anteil des Witterns aus den Fluchtdistanzen mit und gegen den Wind. Die Wahrscheinlichkeit gilt für eine Lage, nicht je Sekunde; bei Änderung der Lage liefert `zuwachs(vorher, jetzt)` den neuen Anteil. Der Jagderfolg kommt weiter aus `aktAnsitzErfolg`: Wer die Wahrnehmung auf der Karte nutzt, lässt dort den Windfaktor weg (`sa-akt-wind-auf-wechsel`), sonst zählt der Wind doppelt.

*Wilddichte je Region* (`zusatz/wilddichte-enetwild`):

```js
import { umlandDichten, REGIONEN } from './zusatz/wilddichte-enetwild/index.js';
erzeugeRevier({ flaeche_ha: 100, umland: umlandDichten('landschaft-thueringer-wald') }); // Reh 4,89 statt 5,51
```

Das Raster liefert nur das Verhältnis zum Landesmittel. Beim Reh fehlt ihm eine tragfähige Eichung; die Unterschiede sind ein Hinweis, keine Messung.

## Spielannahmen

Alle in `annahmen.json` mit Begründung und dem, was sie ersetzen würde. Die wichtigsten:

1. Leittriebverbiss der BWI 2022 gilt bei der aus den Strecken 2021/22–2022/23 abgeleiteten Referenzdichte (`sa-referenz-verbiss-dichte`, `sa-verbiss-referenz-bwi2022`); bis zur Wildkopplung 2 waren es die Verbissprozente 2013.
2. Form `p = 1 − exp(−λ · B^ε)` der Dichte-Verbiss-Beziehung mit flachem ε = 0,15 (`sa-dichte-verbiss-form`, `sa-verbiss-dichte-exponent`); Verbissgewicht nach Körpermasse^0,75; Höhenverlust und Zusatzsterben artweise (`sa-hoehenverlust-artweise`, `sa-zusatzsterben-artfaktor`). In einer Öffnung (`ort: 'oeffnung'`) wird λ bei Buche mit 1,3, Tanne 1,2, Eiche 1,15 und Edellaub 1,1 malgenommen, sonst mit 1 (`sa-verbiss-oeffnung`).
3. Austauschform `e = A_s/(A_s + A)` mit Kernel-95-Streifgebieten je Geschlecht und Abwanderung junger Rehe (`sa-austausch-form`, `sa-austausch-abwanderung`, `sa-austauschflaeche-reh-landschaft`, `sa-austauschflaeche-dam`).
4. Kapazität = 3 × Referenzdichte × Äsungsindex, θ = 2.
5. Keine unerfasste Sterblichkeit (m = 0), außer in der Zuwachsfassung `'gemessen'` (`sa-fassung-*`); Wolf und Luchs nur als gewählte Stufe (`sa-praedation-stufen`, `sa-praedation-wolf-stueckanteil`, `sa-praedation-luchs-flaeche-je-tier`), Verlagerung des Verbisses nur als Wahl (`sa-praedation-wolf-verbiss-verlagerung`).
6. Verdünnung: δ aus der BWI-Elastizität übertragen (`sa-verduennung-form-bwi`), Grenzen 0,25–4; Pflanzen, die die Kernschicht nicht führt, zählen als Äsung (`sa-aesung-verborgene-pflanzen`); Winterfaktoren; Schwerpunktbejagung 0,8.
7. Zaun verliert ohne Wartung jährlich 13 % seiner Wirksamkeit (aus Versuch, BWI 3 und Standdauer), mit Wartung 1 %; Einzelschutz 95 %.
8. Fegen 2 %/a im Fegebereich bei Referenzdruck, 30 % der gefegten Pflanzen sterben.
9. Zuordnungen: ALH = Edellaubholz, ALN = sonstiges Laubholz, Douglasie wie Fichte, Tanne aus dem bayerischen Verhältnis zu Buche; Schäle nur Fichte (auch Tanne, Douglasie), Buche, Edellaub (auch ALN).
10. Schälprozente 2013 als Jahresrate bei Rotwild-Referenzdichte; Schälbereich und Fäule der Fichte für alle Arten.
11. Gutachten: Höhenbereich ab 0,2 m, Gruppenbildung, Definition der Mischbaumarten.
12. Frischlingsanteil 60 % am Schwarzwildabschuss.
13. Pirsch und Gesellschaftsjagd: Übertragungen vom Ansitz und Rahmen der Bezugsjagden (`sa-pirsch-*`, `sa-gj-*`; Hundewirkung und Stöberjagd auf Rehwild als Schätzung); Niederwild: Dichtebezug der Strecke je Schütze und Stufen der Regeln aus Größenbezeichnungen (`sa-tn-*`).

## Grenzen

- Die Dichten sind aus Strecken zurückgerechnet (Verordnungslogik „Strecke = Zuwachs“), nicht gemessen. Gemessene Wilddichten für Thüringen fehlen.
- Die Kopplung Dichte → Verbiss hat keine belegte Funktion. Belegt sind die Verbissprozente selbst, die Präferenzreihe, die Wirkung des Abschusses in der richtigen Größenordnung (Weisergatter) und Gegenbelege, nach denen der Verbiss oft nicht von der Rehdichte abhängt.
- Die Verbissprozente der BWI 2022 liegen deutlich unter der Thüringer Verbissinventur 2013 (Edellaub 23,4 gegen 56,6 %). Ob das ein Rückgang ist (auch Bayern 2021 → 2024: 36,9 → 20,6 % über alle Arten) oder am Verfahren liegt, ist offen.
- Zusatzsterben durch Verbiss (`c · p²`) ist an einem Versuch geeicht; gegen den Brandenburger Kontrollzaun (36 % weniger Pflanzen in 6 Jahren) ist es bei Rehwild allein zu schwach (PRUEFBERICHT 8).
- Die Seltenheit einer Art erhöht ihren Verbiss in der BWI messbar (Elastizität des Anteils rund −0,13); das Modul bildet das nicht ab, weil die Kernschicht die Artenanteile der nicht geführten Pflanzen nicht kennt.
- Keine räumliche Verteilung im Revier, keine Saison innerhalb des Jahres im Bestandsmodell. Wolf und Luchs wirken als Sterblichkeit in wählbaren Stufen; die Verschiebung des Verbisses im Wolfsterritorium ist nur als Wahl `wolfLage` vorhanden, weil sie für Mitteleuropa nicht gesichert ist.
- Die Dichte-Verbiss-Beziehung ist im belegten Bereich flach (ε = 0,15), darunter linear (nicht belegt). Mehr Wild als im Landesmittel erhöht den Verbiss wenig; eine Absenkung unter rund 68 % der Thüringer Rehdichte senkt ihn stark. Die Studie fand die Stufe nur unter einem Jagdregime mit Ziel Verbissminderung; das Modell bildet das Regime nur über die Schwerpunktbejagung ab.
- Die Richtwert-Gliederung für Rotwild entnimmt mehr weibliches Wild; ohne höhere natürliche Sterblichkeit der Hirsche (nicht belegt) verschiebt sich im Modell das Geschlechterverhältnis.
- Dam- und Muffelwild ohne Referenzdichte.
- Pirsch ohne eigene Messung; Gesellschaftsjagd geeicht an den Pfälzer Drückjagden mit gemessener Dichte (alle drei Arten), die Stöberjagd auf Rehwild an Kastl mit geschätzter Dichte. Intensive Jagden in Berlin und revierübergreifende Jagden (Schönbuch) trifft das Modell weiterhin nicht; die Dichten dort sind unbekannt (PRUEFBERICHT 16).
- Wildbret der Dam- und Muffelklassen nur aus dem Gewicht alter weiblicher Tiere.

## Ausführen

```
node --test simulation/wild/test/
```

## Lizenz

Code: AGPL-3.0-only. Kennzahlen und Texte der Wissensbasis: CC BY-SA 4.0.
