---
id: lundquist-2008-cold-air-pooling
titel: Automated algorithm for mapping regions of cold-air pooling in complex terrain
autoren: Jessica D. Lundquist, Nicholas Pepin, Caitlin Rochford
jahr: 2008
art: fachartikel
herausgeber: Journal of Geophysical Research: Atmospheres 113, D22107; doi:10.1029/2008JD009879 (American Geophysical Union)
url: https://doi.org/10.1029/2008JD009879
abgerufen: 2026-12-21
zugang: bezahlschranke
lizenz: urheberrechtlich-geschuetzt
uebernahme: nur-zusammenfassung
verlaesslichkeit: hoch
---
Begutachteter Fachartikel, ganz gelesen (15 Seiten, Artikelnummer D22107).

## Wofür die Quelle taugt

Einfache, veröffentlichte Regel, mit der sich Kaltluftseen (cold-air pooling, CAP) aus einem Höhenmodell kartieren lassen, geprüft an Temperaturmessnetzen in drei Gebirgen. Füllt die Lücke „Schwellen für Frostmulden aus dem Geländemodell“ im Eintrag `wissen/waldbau/standort-aus-dem-relief.md`.

## Kernaussagen (eigene Worte)

- **Messnetze.** Loch Vale (Rocky Mountains, 15 km², 3.100–3.400 m, 17 Fühler), Ostpyrenäen (400 km², 1.400–2.200 m, 26 Fühler) und Yosemite (Sierra Nevada, 7.500 km², 1.200–3.200 m, 51 Stationen); Temperatur in etwa 2 m Höhe, meist in Nadelbäumen (S. 2–4, Tab. 1).
- **Kaltluftstellen aus den Messungen.** Die erste Hauptkomponente (EOF) der Tagesminima erklärte 75 %, 59 % bzw. 30 % der örtlichen Abweichungen und hing mit klarem, windschwachem Hochdruckwetter zusammen. In den Pyrenäen waren Kaltluftstellen an solchen Tagen 2–6 °C kälter als das Gebietsmittel. Die breiten, flachen Täler (Cerdagne, Capcir) bildeten Kaltluftseen, das steile Kerbtal (Conflent, 20–30° Hangneigung) nicht (S. 4–6, Abb. 2).
- **Regel aus dem Höhenmodell** (S. 6, 9):
  - Drei Größen je Zelle: Neigung, Perzentil der Höhe (Anteil tieferer Zellen) in einem Quadrat mit Radius r, und Krümmung über den Abstand r.
  - Radius r = halber mittlerer Abstand zweier Gipfel über ein Tal hinweg (hier 375 m, 3.500 m, rund 1.500 m).
  - Kein Kaltluftsee: Neigung über 30° oder Krümmung über 0 (konvex).
  - Sonst Kaltluftsee, wenn das Perzentil unter der Linie Perzentil = −Neigung/60 + 0,5 liegt (Neigung in Grad, Perzentil als Anteil); darüber „kein Signal“. In ebener Lage gilt also: untere Hälfte der Umgebung; bei 15° Neigung: unteres Viertel.
- **Abfließen oder Stauen.** Ob ein Talboden Kaltluft staut, prüft der topographische Verstärkungsfaktor (TAF) entlang der Talachse: Nimmt er talabwärts ab, fließt die Kaltluft ab; nimmt er zu (Talverengung, Moränenriegel), staut sie sich (S. 2, 6–10, Gl. 1, Abb. 8). Die Trendbeurteilung erfolgte von Auge.
- **Trefferquote gegenüber den Messungen.** Nur Geländeregel: 82 % (Rockies), 69 % (Pyrenäen), 59 % (Yosemite); mit TAF-Korrektur 94 %, 77 % bzw. 76 % (S. 9–10).
- **Nutzen für Temperaturkarten.** Mit zwei Bezugsstationen sank der mittlere Fehler (RMSE) der Tagesminima gegenüber einfacher Mittelung um 0,4–0,8 °C (nur Geländeregel) bzw. 0,6–0,9 °C (mit TAF-Korrektur); mit der Einteilung aus den Messungen selbst um 0,6–1,1 °C, an einzelnen Kaltluftstellen um 2–3 °C (S. 9–11, Tab. 2).
- **Empfindlichkeit.** Die Rasterweite war zweitrangig (10–100 m gut, 500 m nur in breiten Tälern); entscheidend war der Radius: Halbieren oder Verdoppeln kostete zwei bis drei Fehlzuordnungen je Gebiet (S. 10–12).
- **Fehlerquellen.** Kleinrelief unter der Rasterweite und Sättel an Pässen, wo kanalisierter Wind die Kaltluft durchmischt (S. 12–13).
- **Nicht enthalten.** Die Stärke und Dauer eines Kaltluftereignisses; dafür braucht es ein eigenes Verfahren (S. 2, 13).

## Grenzen

- Hochgebirge im Westen der USA und Pyrenäen, Temperatur in 2 m statt in Pflanzenhöhe; keine Mittelgebirge, keine Spätfrostschäden.
- Schwellenlinie aus nur zwei Messnetzen von Auge festgelegt; die Übertragung auf flache Mittelgebirgsmulden (z. B. Muschelkalk-Hochflächen) ist ungeprüft.
