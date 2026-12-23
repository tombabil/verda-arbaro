# Kopplung des Wildmoduls an Kern und Wirtschaft

Das Wildmodul verändert weder Bäume noch Verjüngung. Es liefert Faktoren, die der Kern anwendet, und Mengen, die das Wirtschaftsmodul bewertet. Kosten von Zaun, Einzelschutz und Jagd rechnet das Wirtschaftsmodul.

## Was der Kern heute hat

`simulation/kern/verjuengung.js`, `verjuengungsJahr(verj, licht, anteile, ansamung)`: Kohorten je Art (`buche`, `fichte`, `kiefer`, `eiche`, `laerche`, `douglasie`, `tanne`, `alh`, `aln`) in fünf Höhenklassen 0,1–0,5 / 0,5–1,3 / 1,3–3 / 3–6 / 6 m bis Derbholzschwelle. Je Jahr und Klasse:

```
ueberlebt  = n · (1 − m(L))
aufsteiger = ueberlebt · min(1, iH(L, h) / Klassenbreite)
```

Eine Eingabe für Wild gibt es dort noch nicht.

## Was das Wildmodul liefert

`verbiss({ dichte, winter, angebotsfaktor, schutz })` bzw. `jahr(revier, eingaben).verbiss`:

```
arten[art][k] = {
  klasse,            // [lo, hi] in m, dieselben fünf Klassen wie im Kern
  verbiss,           // Anteil mit Leittriebverbiss im Jahr (0–1)
  zuwachsfaktor,     // Faktor auf den Höhenzuwachs (0–1)
  fegen,             // Anteil gefegter Pflanzen (0–1)
  zusatzsterberate,  // zusätzliche Sterberate je Jahr (0–1)
}
```

Mit `ort: 'oeffnung'` gilt die Verbissrate einer Lücke oder Freifläche (`sa-verbiss-oeffnung`; höher nur bei Buche, Tanne, Eiche und Edellaub). Ohne Angabe bleibt es beim Mittel aller Bestände. Der Kern nimmt den zweiten Wert als `optionen.wildOeffnung` und verwendet ihn nur in offenen Flecken der Verjüngung am Ort.

## Was der Kern dafür braucht

1. **Neuer optionaler Parameter** `wild` in `verjuengungsJahr(verj, licht, anteile, ansamung, wild)` mit genau der Struktur `arten` oben. Fehlt er, rechnet der Kern wie bisher (Faktor 1, Zusatzsterben 0).
2. **Anwendung je Art und Klasse k**:
   ```
   ueberlebt  = n · (1 − m(L)) · (1 − wild[art][k].zusatzsterberate)
   aufsteiger = ueberlebt · min(1, iH(L, h) · wild[art][k].zuwachsfaktor / Klassenbreite)
   ```
   Für `verjuengungGleichgewicht` dasselbe, damit Startbestände mit Wild im Gleichgewicht sind.
3. **Durchreichen** im Jahresschritt: `schritt(bestand, jahr, zufall, { wild })` reicht die Faktoren an `verjuengungsJahr` weiter. Der Kern muss das Wildmodul nicht importieren; das Spiel ruft erst `jahr(revier, …)` und gibt `ergebnis.verbiss.arten` an den Kern.
4. **Angebot (Verdünnung)**: Das Wildmodul braucht die Pflanzen in Äserhöhe (Klassen 1–2). Seit der Wildkopplung 2 (PRUEFBERICHT, Abschnitt 8) gilt `angebotsfaktorAusVerjuengung(bestand.verjuengung, referenzSumme) = (S + max(0, N_BWI − S_ref)) / N_BWI` mit S = Schicht in Äserhöhe, S_ref = `verjuengungReferenzAesung(standort)` des Kerns (Gleichgewichtsschicht des Standorts) und N_BWI = 8 106 gemessene Pflanzen 20–130 cm je ha (BWI 2022 Thüringen, `wi-bwi2022-aesungspflanzen-th`). Die Kernschicht führt nur Pflanzen, die bis zum Einwuchs überleben (Bezugsgröße S_ref seit 20.12.2026 rund 151/ha in Äserhöhe auf dem Thüringer BWI-Standard und 760/ha auf dem Hainich-Standort mit Ansamung für Buchen-Dauerwald, Kern-Prüfbericht 16.2; der Versuch ohne Licht-Untergrenze, Abschnitt 17, wurde verworfen und ändert sie nicht); die übrigen gemessenen Pflanzen zählen als Äsung mit (`sa-aesung-verborgene-pflanzen`). Der Verbiss hängt nach der BWI nur schwach vom Angebot ab (δ rund 0,1 statt 0,5). Eine Pflanzung von 2 750/ha ergibt Angebot etwa 1,3 und senkt den Verbiss um rund 3 %, statt ihn wie bisher auf ein Viertel zu verdünnen. Ohne Bezugsgröße gilt Angebot 1. Schnittstelle und Aufruf im Betriebsmodul bleiben unverändert.
5. **Gutachten-Gewichte**: `jahr(revier, { verjuengung: bestand.verjuengung })` gewichtet das Verbissgutachten mit den Pflanzenzahlen der Kernschicht.
6. **Schäle an Bäumen**: `schaelwahrscheinlichkeiten(bestand.baeume, ergebnis.schaele)` gibt je Baum (`id`, `art`, `bhd`) die Wahrscheinlichkeit, im Jahr neu geschält zu werden. Der Kern bräuchte ein Baummerkmal `geschaelt` (Jahr der Schäle) und würde mit seiner Zufallsfunktion ziehen; Zuwachs und Sterben lässt das Modul unverändert (keine belegte Wirkung auf den Zuwachs gelesen). Fäule und Wertverlust sind Sache des Wirtschaftsmoduls.
7. **Lage der Bäume** bleibt unverändert: Das Modul gibt keine Koordinaten zurück.

## Was das Wirtschaftsmodul bekommt

| Rückgabe | Bedeutung |
|---|---|
| `population.arten[art].abschuss`, `.abschussKlassen` | erlegte Stücke im Revier, nach Jung/weiblich/männlich |
| `population.arten[art].fallwild`, `.strecke` | Fallwild und Strecke (Stück) |
| `population.arten[art].wildbretKg` | Wildbret aufgebrochen, nur erlegte Stücke; Preise je kg stehen im Parametersatz (`wildbret_preis_reh` u. a.) |
| `population.arten[art].abschussQuelle` | `spieler` (Eigenjagd) oder `jagdgenossenschaft` – im zweiten Fall gehört das Wildbret dem Pächter |
| `schaele.arten[art]` | `anteilNeuJeJahr`, `bhdVon`/`bhdBis`, `folge.faeuleAnteil` (Anteil geschälter Bäume mit Fäule), `folge.wertverlustAnteil` |
| `PARAMETER.schaele.faeuleFortschrittCmJahr`, `.faeuleVolumenanteil` | Fäulefortschritt und Fäuleanteil am Schaftvolumen (Fichte) für eine genauere Sortenrechnung |
| `verbiss.zaunWirksamkeit` | Wirksamkeit des Zauns im Jahr; Kosten und Standdauer kalkuliert die Wirtschaft (`wi-zaun-standdauer` 5 Jahre) |

## Ereignisse und Spielsteuerung

- `praedation: { wolf, luchs }`: je Tier eine Stufe `'keine' | 'niedrig' | 'mittel' | 'hoch'` (seit 22.12.2026, praedation.js; Raten je Art aus der Frühjahrsdichte), eine Zahl (zusätzliche Sterblichkeit für alle Arten, wie bisher) oder ein Objekt je Art. Wolf und Luchs sind eine wählbare Annahme mit Spanne, keine Tatsache; Standard keine. Prüfsteine: Luchs auf Reh 11 %/a in Schweden (`wi-luchs-praedationsrate-reh`), Wolf rund 10 % der Huftiersterblichkeit in der Lausitz (`jagd-wolf-anteil-huftiermortalitaet-lausitz`). Rückgabe je Art: `praedation` (Rate), `praedationVerlust` (Stück).
- `wolfLage: 'keine' | 'kerngebiet' | 'ausweichgebiet'` in `jahr()` und `verbiss()`: Verlagerung des Verbisses im Wolfsterritorium, nur als Wahl.
- `landschaft: 'misch' | 'waldgebiet'` in `erzeugeRevier`: Reh-Streifgebiet und Abwanderungsanteil.
- Die Schnittstelle zum Kern (`verbiss.arten[art][k]`) ist unverändert; neu sind nur zusätzliche Felder (`druckGesamt`, `dichteExponent`, `wolfFaktor`) und je Art `austauschanteilKlassen`.
- `erzeugeParameter({}, { zuwachsfassung: 'gemessen', unbemerkteVerluste })`: zweite Eichung des Bestands (README, Zuwachsfassung). Der Parametersatz muss an alle Aufrufe gehen: `erzeugeRevier`, `wildJahr`, `verbiss`, `schaele`, `verbissgutachten`, `aktAnsitzErfolg`, `pirschErfolg`, `gesellschaftsjagdStrecke`, die Zählverfahren und `umlandDichten` des Zusatzmoduls. Sonst rechnet ein Teil mit einer anderen Referenzdichte. Das Betriebsmodul reicht bisher nur `optionen.schwarzwildStand` weiter, und zwar an `erzeugeRevier` und `wildJahr`. Gespeicherte Dichten sind absolut: Beim Umschalten eines laufenden Spiels sind Reh und Rotwild (Bestand, Umland, Altersklassen) mit dem Verhältnis der Referenzdichten malzunehmen (Stufe mittel: Reh 1,43, Rotwild 1,35, Schwarzwild 1).
- `umland`: Dichte im Umland je Art; das Spiel kann sie für Nachbarreviere oder Jagdgenossenschaften fortschreiben.
- `aesungsindex` (am Revier): Lebensraum, z. B. nach Kalamität höher; bisher Spielregler ohne Beleg. Seit der Verzahnung (22.12.2026) leitet das Betriebsmodul ihn aus dem Offenlandanteil ab, wenn der Betrieb Offenflächen hat und keinen Wert vorgibt (Winteräsung Grasland bzw. Schlagflur ÷ Waldmittel, `sa-aesungsindex-offenland` im Betriebsmodul), und führt ihn jedes Jahr nach.
- Betriebseinstellungen `praedation`, `wolfLage` und `landschaft` reicht das Betriebsmodul seit der Verzahnung an `wildJahr`, `verbiss` und `erzeugeRevier` weiter.
- `abschussGenossenschaft`: Abschuss des Gemeinschaftsjagdbezirks auf der Spielerfläche, wenn der Spieler keine Eigenjagd hat.

## Jagdarten für die Spielsteuerung (Stand 22.12.2026)

Alle Funktionen sind über `index.js` erreichbar, rein (ohne Seiteneffekte auf Reviere) und deterministisch; Zufall nur über das Argument `zufall` (Werte in [0, 1)). Texte für Spielende stehen in `text` bzw. `hinweise` in der Du-Form. Das Wildmodul ruft die Spielsteuerung nicht auf.

### Pirsch

`pirschErfolg(e, o?)` – Eingabe wie `aktAnsitzErfolg` ohne `ort`:
`{ art: 'reh'|'schwarz', beginn, dauer, sonnenaufgang, sonnenuntergang, monat, tag, dichte, bestand?, wetter?, jagddruck?: { stoerungen, tageSeitBewegungsjagd }, entfernung?, lage?, schusszeit? }`; `o = { anblick?, erlegung? }` überschreibt die beiden Spielannahmen.
Rückgabe wie `aktAnsitzErfolg` (`pAnblick`, `pErlegung`, `erwarteteAnblicke`, `faktoren`, `belegt`, `angenommen`, `treffer`, `flucht`, `hinweise` …), dazu `jagdart: 'pirsch'` und `stoerungAlsAnsitze` (Zahl). Bindung im Spiel: wie der Ansitz-Auftrag mit `W.dichten(revier)[art]`; nach dem Gang `stoerungAlsAnsitze` zu den Störungen der letzten 14 Tage im Umkreis zählen, die das Spiel an `jagddruck.stoerungen` übergibt. Wirft bei `ort`, `art` außer Reh und Schwarzwild, `dauer ≤ 0` und negativer Dichte.

### Gesellschaftsjagd

1. `gesellschaftsjagdPruefen(e)` vor der Planung:
   `e = { teilnehmer: [{ name?, alter?, langwaffe? (true), jugendjagdschein?, schiessnachweisAlterJahre? (null = keiner), haftpflichtPerson?, haftpflichtSach? }], form?: 'drueckjagd'|'treibjagd', wildarten?: string[], wildInBewegung? (true), hunde?: { anzahl?, brauchbar? }, ueberjagen?: { moeglich?, anzeigeTageVorher?, jagdenImJahr?, vereinbarung? }, jagdleiter? (true) }`.
   Rückgabe `{ gesellschaftsjagd: boolean, zulaessig: boolean, gruende: [{ regel, text, beleg, ordnungswidrigkeit, bussgeldMax? }], hinweise: string[] }`. Regeln: `treibjagd-schalenwild`, `jagdleiter`, `jugendjagdschein`, `schiessnachweis`, `haftpflicht`, `hunde`, `ueberjagen-anzeige`, `ueberjagen-zahl`. Mit höchstens vier Jägern ist `gesellschaftsjagd: false` und nur das Treibjagdverbot wird geprüft. Ob das Spiel bei `zulaessig: false` ablehnt oder die Jagd mit Ordnungswidrigkeit zulässt, entscheidet das Spiel.
2. `gesellschaftsjagdStrecke(e, zufall?)` am Jagdtag:
   `e = { flaeche_ha, dichte, schuetzen, treiber?, hunde?, hundefuehrer?, jagdform?: 'drueckjagd'|'stoeberjagd' ('drueckjagd'), dauer? (3 h), tageSeitLetzterJagd? (null), jagdenImJahr? (0), arten?, monat?, tag?, wetter?: { …aktWetterfaktor, starkregen?, sichtSchlecht?, tiefschnee? } }`.
   `dichte` ist die Frühjahrsdichte je 100 ha **Treibfläche** (Wald), weil die Bezüge (Pfälzerwald) je 100 ha Wald gelten. `W.dichten(revier)` liefert dagegen Stück je 100 ha Revierfläche (`revier.flaeche_ha`, beim Betriebsmodul Wald + Offenflächen), und die Startdichte eines Reviers ist die Referenzdichte je 100 ha Jagdfläche mit Feld. Ist die Treibfläche der Wald und steht das Wild tagsüber im Wald (Spielannahme des Aufrufers), ist `dichte[art] = W.dichten(revier)[art] · revier.flaeche_ha / Waldfläche` zu übergeben; ob ein reines Waldrevier mit einer höheren Startdichte beginnen soll, ist eine Frage der Spielwelt (Reh im Landeswald rund 2,1-mal die Landesstrecke je 100 ha: `jagd-streckendichte-rehwild-th-landesforst` gegen `wi-streckendichte-rehwild-th-gesamt-2022`).
   Rückgabe `{ abgebrochen, gruende, jagdform, arten: { [art]: { dichte, bestand, entnahmeanteilBezug, erwartet, erwartetSpanne? (nur Rehwild bei Stöberjagd), jung, alt, jungAnteil, faktoren, gezogen?, gezogenJung? } }, summe: { erwartet, gezogen? }, stundenJeStueck, aufwand: { teilnehmer, vorbereitungH, standkontrolleH, jagdH, stunden, treibergruppen, kennungen }, stoerung: { jagddruck: { tageSeitBewegungsjagd: 0 }, flucht: { schwarz?, rot? } }, risiken: { hundAngriffe, hundVerletzungen, hundTote, schuesse, nachsuchenSchwarz, nachsuchenSchwarzErfolgreich, weichschuesseUebrige, abbruchregel, kennungen }, hinweise }`.
   Bindung: `gezogen` (bzw. gerundet `erwartet`) je Art zum Jahresabschuss addieren, der an `wildJahr(revier, { abschuss })` geht, mit `{ jung: gezogenJung, … }` als Klassen (die Teilung weiblich/männlich der Alttiere ist nicht belegt; das Spiel nimmt `abschussGliederung` oder teilt hälftig). `jagddruck.letzteBewegungsjagd` = Jagdtag setzen; daraus `tageSeitBewegungsjagd` für spätere Ansitze und `tageSeitLetzterJagd` für die nächste Gesellschaftsjagd auf derselben Fläche. Arbeitsstunden aus `aufwand.stunden` an das Betriebsmodul, Geldbeträge rechnet die Wirtschaft (unten).
3. Hilfsfunktionen: `gesellschaftsjagdDaueranteil(stunden)`, `gesellschaftsjagdErholung(tage)`, `gesellschaftsjagdBezug(art)` (Rückgabe `{ p, staende, hundeJe100ha, staendeWirksam, kennungen, kennungenStaende }`; der zweite Parameter `P` entfällt), `JAGDFORMEN`; Parameter in `JAGDARTEN_PARAMETER` (seit 23.12.2026 `gesellschaftsjagd.entnahmeBezug`, `.hunde.jeStand`, `.stoeberReh`, `.pruefTreibenPolen`; entfallen sind `.schwarz` und `.streckeJe100ha`, `.hunde.jeHund` heißt jetzt `.hunde.beleg`).
4. Seit 23.12.2026 gilt bei der Hundezahl kein Nullpunkt mehr, unter dem Hunde die Strecke senken: Jede Hundezahl ≥ 0 bringt mindestens die Strecke ohne Hunde. Der Richtwert `jv-drueckjagd-hunde-je-100ha-oesterreich` ist bei Sauen die Hundedichte der Bezugsjagden, also annähernd neutral (bei 15 Ständen und 4,5 Hunden je 100 ha Faktor 0,96 gegenüber dem Bezug).

### Niederwild-Treibjagd

`treibjagdNiederwild(e, zufall?)` mit `e = { offenland_ha, feldhase: { fruehjahr, herbst }, rebhuhn?: { paareFruehjahr, herbst? }, regel?: 'wissenschaft'|'hessen'|'niedersachsen', schuetzen, treiber?, form?: 'streife'|'kessel', jagdenImJahr? }` (Dichten je 100 ha Offenland).
Rückgabe `{ feldhase: { besatz, flaeche_ha, hoechstJe100ha, hoechstStueck, bejagbar, erwartet, nachhaltig, regel, text, kennungen, gezogen? }, rebhuhn: { bejagbar, hoechstStueck, text, kennungen } | null, personal: { schuetzen, treiber, frontM, kennungen }, hinweise }`. Die Regel ist eine Spieleinstellung. `feldhaseHoechststrecke({ fruehjahr, herbst }, regel)` gibt nur die Höchststrecke je 100 ha.
Bindung an `niederwild.js`: Frühjahrsdichte `niederwildDichten(nwRevier).feldhase`; Herbstdichte vor dem Jahresschritt geschätzt als `fruehjahr · (1 + niederwildFeldhaseZuwachs(nwRevier.lebensraum))` (der Jahresschritt kennt sie erst nachher); die Strecke (`gezogen` oder `erwartet`) als `entnahme.feldhase` an `niederwildJahr` geben. Die Jagdzeit prüft das Spiel (keine Kennzahl im Modul).

### Kirrung

`kirrungenZulaessig(flaecheHa)` → Zahl; `pruefeKirrung({ flaeche_ha, anzahl, abstaendeGrenzeM?: number[], getreideKgTag?, andereKg?, schutzgebiet? })` → `{ zulaessig, hoechstzahl, gruende: [{ regel, text, beleg }] }` mit Regeln `anzahl`, `abstand`, `getreide`, `menge`, `schutzgebiet`. Für die Platzierung von Kirrungen im Spiel genügt `abstaendeGrenzeM` je Kirrung.

### Kosten von Ansitzeinrichtungen, Kirrung und Gesellschaftsjagd

Das Wildmodul gibt keine Euro-Beträge aus. Belegte Werte und ihr Ort:

| Kennung | Inhalt | Modul |
|---|---|---|
| `bw-kanzel-holz-herstellerpreis`, `bw-kanzel-stahl-herstellerpreis`, `bw-kanzel-faustpreis`, `bw-kanzel-fahrbar-preis`, `bw-offener-sitz-faustpreis`, `bw-leiter-faustpreis`, `bw-kanzel-montage`, `bw-kanzel-holz-afa`, `bw-kanzel-stahl-afa`, `bw-drueckjagdbock-eigenbau-material`, `bw-ansitz-erstausstattung-lampertheim`, `bw-ansitz-kontrolle-lampertheim` | Preise, Montage, Abschreibung von Kanzeln, Sitzen, Leitern, Böcken | Wirtschaft, Block `bauwerke` (Präfix `bw-`, schon erfasst) |
| `re-kirr-futterkosten-jahr-th-max` | Futterkosten einer Thüringer Kirrung bei voller Tageshöchstmenge, 60–113 € je Jahr (Schätzung) | Wirtschaft, Block `jagd`: noch in keinem Block, Kennung ergänzen |
| `ja-bj-drueckjagdbock-preis`, `ja-bj-standgeld-offenburg`, `ja-bj-schuetzengeld-thueringenforst-2013`, `ja-bj-teilnahme-hessenforst-hochwild`, `ja-bj-kosten-je-jagd-offenburg`, `jv-drueckjagd-teilnehmerbeitrag-nrw` | Bock, Stand- und Schützengeld, Teilnahme, Organisationskosten | Wirtschaft, Block `jagd` (schon erfasst über Präfix `ja-bj-` bzw. Kennungsliste) |
| `jv-hund-meute-tagessatz` | Hundegeld je Hund und Tag | Wirtschaft, Block `jagd`: Kennung ergänzen |
| `go-bock-kaufpreis`, `tn-teilnehmerbeitrag` | Drückjagdbock (Zweitwert), Teilnehmerbeitrag Niederwildjagd | Wirtschaft, Block `jagd`: Kennungen ergänzen; dafür muss `daten.js` `gesellschaftsjagd-organisation.json` und `treibjagd-niederwild.json` laden |
| `re-ansitz-kanzel-bauzeit`, `re-ansitz-kontrolle-zeit`, `re-ansitz-kombisitz-arbeitszeit`, `re-ansitz-drueckjagdstand-vorbereitung`, `nhb-bj-jagdleitung-ohne-standkontrolle` | Arbeitszeiten | Betrieb, `arbeiten.js` (Leistung `jagd`/`bewegungsjagd`) |
