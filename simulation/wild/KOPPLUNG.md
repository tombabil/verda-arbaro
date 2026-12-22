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

## Was der Kern dafür braucht

1. **Neuer optionaler Parameter** `wild` in `verjuengungsJahr(verj, licht, anteile, ansamung, wild)` mit genau der Struktur `arten` oben. Fehlt er, rechnet der Kern wie bisher (Faktor 1, Zusatzsterben 0).
2. **Anwendung je Art und Klasse k**:
   ```
   ueberlebt  = n · (1 − m(L)) · (1 − wild[art][k].zusatzsterberate)
   aufsteiger = ueberlebt · min(1, iH(L, h) · wild[art][k].zuwachsfaktor / Klassenbreite)
   ```
   Für `verjuengungGleichgewicht` dasselbe, damit Startbestände mit Wild im Gleichgewicht sind.
3. **Durchreichen** im Jahresschritt: `schritt(bestand, jahr, zufall, { wild })` reicht die Faktoren an `verjuengungsJahr` weiter. Der Kern muss das Wildmodul nicht importieren; das Spiel ruft erst `jahr(revier, …)` und gibt `ergebnis.verbiss.arten` an den Kern.
4. **Angebot (Verdünnung)**: Das Wildmodul braucht die Pflanzen in Äserhöhe (Klassen 1–2). Seit der Wildkopplung 2 (PRUEFBERICHT, Abschnitt 8) gilt `angebotsfaktorAusVerjuengung(bestand.verjuengung, referenzSumme) = (S + max(0, N_BWI − S_ref)) / N_BWI` mit S = Schicht in Äserhöhe, S_ref = `verjuengungReferenzAesung(standort)` des Kerns (Gleichgewichtsschicht des Standorts) und N_BWI = 5 043 gemessene Pflanzen 20–130 cm je ha (BWI 2022 Thüringen, `wi-bwi2022-aesungspflanzen-th`). Die Kernschicht führt nur Pflanzen, die bis zum Einwuchs überleben (Bezugsgröße S_ref seit 20.12.2026 rund 151/ha in Äserhöhe auf dem Thüringer BWI-Standard und 760/ha auf dem Hainich-Standort mit Ansamung für Buchen-Dauerwald, Kern-Prüfbericht 16.2; der Versuch ohne Licht-Untergrenze, Abschnitt 17, wurde verworfen und ändert sie nicht); die übrigen gemessenen Pflanzen zählen als Äsung mit (`sa-aesung-verborgene-pflanzen`). Der Verbiss hängt nach der BWI nur schwach vom Angebot ab (δ rund 0,1 statt 0,5). Eine Pflanzung von 2 750/ha ergibt Angebot etwa 1,5 und senkt den Verbiss um rund 5 %, statt ihn wie bisher auf ein Viertel zu verdünnen. Ohne Bezugsgröße gilt Angebot 1. Schnittstelle und Aufruf im Betriebsmodul bleiben unverändert.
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
- `umland`: Dichte im Umland je Art; das Spiel kann sie für Nachbarreviere oder Jagdgenossenschaften fortschreiben.
- `aesungsindex` (am Revier): Lebensraum, z. B. nach Kalamität höher; bisher Spielregler ohne Beleg. Seit der Verzahnung (22.12.2026) leitet das Betriebsmodul ihn aus dem Offenlandanteil ab, wenn der Betrieb Offenflächen hat und keinen Wert vorgibt (Winteräsung Grasland bzw. Schlagflur ÷ Waldmittel, `sa-aesungsindex-offenland` im Betriebsmodul), und führt ihn jedes Jahr nach.
- Betriebseinstellungen `praedation`, `wolfLage` und `landschaft` reicht das Betriebsmodul seit der Verzahnung an `wildJahr`, `verbiss` und `erzeugeRevier` weiter.
- `abschussGenossenschaft`: Abschuss des Gemeinschaftsjagdbezirks auf der Spielerfläche, wenn der Spieler keine Eigenjagd hat.
