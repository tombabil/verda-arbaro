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
4. **Angebot (Verdünnung)**: Das Wildmodul braucht die Pflanzen in Äserhöhe (Klassen 1–2) relativ zu einem Normalwert. Die Kernschicht zählt seit Stand 3 wirkliche Pflanzen je ha ab 0,1 m (Kern-README, Verjüngungsschicht; bis Stand 2 waren es wirksame Zahlen). Das Modul bietet `angebotsfaktorAusVerjuengung(bestand.verjuengung, referenzSumme)` an. Als `referenzSumme` eignet sich die Summe der Klassen 1–2 der Gleichgewichtsschicht bei mittlerer Thüringer Grundfläche (31 m²/ha). Der Kern gibt diese Zahl als `kenngroessen(b).verjuengungReferenzAesung` bzw. `verjuengungReferenzAesung(standort)` aus; ohne sie gilt Angebot 1.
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

- `praedation: { wolf, luchs }`: zusätzliche Sterblichkeit (Anteil je Jahr). Orientierung: Luchs auf Reh 11 %/a in Schweden (`wi-luchs-praedationsrate-reh`), Wolf rund 10 % der Huftiersterblichkeit in der Lausitz (`jagd-wolf-anteil-huftiermortalitaet-lausitz`). Das Ereignismodul setzt die Werte, das Wildmodul baut Wolf und Luchs nicht aus.
- `umland`: Dichte im Umland je Art; das Spiel kann sie für Nachbarreviere oder Jagdgenossenschaften fortschreiben.
- `aesungsindex` (am Revier): Lebensraum, z. B. nach Kalamität höher; bisher Spielregler ohne Beleg.
- `abschussGenossenschaft`: Abschuss des Gemeinschaftsjagdbezirks auf der Spielerfläche, wenn der Spieler keine Eigenjagd hat.
