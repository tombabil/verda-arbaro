# Zusatzmodule

Zusatzmodule sind austauschbar. Jedes liegt in einem eigenen Ordner `simulation/<modul>/zusatz/<name>/` mit `HERKUNFT.md` (Urheber, Lizenz, Zitierweise). Das Hauptmodul läuft ohne sie gleich weiter, auch wenn der Ordner fehlt. Zulässig sind nur freie Lizenzen (Klasse A: MIT, BSD, Apache-2.0, ISC, zlib, CC0, CC BY, CC BY-SA für Inhalte, gemeinfrei).

| Zusatzmodul | Inhalt | Lizenz der Vorlage | Klasse | Schalter (Vorgabe aus) | Rückfall | Ausbau bricht Spielstände |
|---|---|---|---|---|---|---|
| `wild/zusatz/rehbestand` | Rehwild in Altersklassen, Abschuss je Klasse, Luchs nach Dichte | CC BY 4.0 (Carpentier u. a. 2026, Melis u. a. 2013); Code eigen, AGPL-3.0 | A | `wildJahr(revier, { rehbestand: REHKLASSEN })` | Rehwild nach Geschlecht wie bisher; `revier.rehklassen` wird nicht mehr gelesen | nein |
| `wild/zusatz/wahrnehmung` | Bemerkt das Wild den Jäger: Sehen, Hören, Wittern mit Wind | keine fremde Vorlage im Code; AGPL-3.0 | A | Aufruf `wahrnehmung(…)` | Windfaktor in `aktAnsitzErfolg` | nein |
| `wild/zusatz/wilddichte-enetwild` | Unterschiede der Wilddichte je Landkreis und Landschaft | CC BY 4.0 (ENETWILD 2026) | A | `erzeugeRevier({ umland: umlandDichten(region) })` | landesübliche Dichte | nein, gespeicherte Umlanddichten gelten weiter |
