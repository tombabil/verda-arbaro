---
id: lasch-born-2019-4c-modellbeschreibung
titel: 4C Model description
autoren: Petra Lasch-Born, Felicitas Suckow, Franz-W. Badeck, Jörg Schaber, Harald Bugmann, Cornelia Fürstenau, Martin Gutsch, Chris Kollas, Christopher P. O. Reyer
jahr: 2019
art: bericht
herausgeber: Potsdam-Institut für Klimafolgenforschung (PIK), doi:10.2312/pik.2018.006; Datei descriptions/4C_ description.pdf im Repositorium gitlab.pik-potsdam.de/foresee/4C
url: https://gitlab.pik-potsdam.de/foresee/4C
abgerufen: 2026-12-19
zugang: frei
lizenz: unbekannt
uebernahme: nur-zusammenfassung
verlaesslichkeit: hoch
---

## Wofür die Quelle taugt

Vollständige Beschreibung des prozessbasierten Waldmodells 4C (182 S.) mit Gleichungen und einer Tabelle der Artparameter, darunter ein Lichtmodell nach Beer-Lambert für geschichtete Mischbestände und eine Kronenradius-BHD-Beziehung. Lizenz: Das README des Repositoriums sagt, alle Quelltexte und Dokumente unterlägen dem Urheberrecht des PIK und alle Dateien stünden unter der „BSD 2-Clause License“; die LICENSE-Datei enthält diesen Text. Die BSD-2-Lizenz erlaubt Weitergabe und Bearbeitung mit Erhalt des Urheberrechtsvermerks. Weil das Kopffeld nur CC- und Datenlizenzen kennt, steht dort `unbekannt`; inhaltlich ist die Quelle frei übernehmbar mit Namensnennung und Lizenzvermerk. Der Steckbrief selbst fasst in eigenen Worten zusammen.

## Kernaussagen (eigene Worte)

- 4C ist für die fünf häufigsten Baumarten Mitteleuropas parametrisiert (Buche, Fichte, Kiefer, Stiel- und Traubeneiche, Sandbirke) sowie u. a. für Aspe, Douglasie und Robinie (S. 10).
- Bäume werden in Kohorten geführt, die um Licht, Wasser und Stickstoff konkurrieren; die Krone ist in Schichten geteilt (Kap. 1–2).
- Kronenschirmfläche einer Kohorte aus einem Kronenradius, der linear mit dem BHD steigt und durch einen Höchstwert begrenzt ist: Radius = min(a·BHD + b, c) (Gl. 2.1, S. 12; Parameter crown_a in m/cm, crown_b und crown_c in m, Tab. A 4).
- Licht: absorbierte photosynthetisch aktive Strahlung über das Beer-Lambert-Gesetz schichtweise von oben nach unten; vier Varianten. LM1 verteilt die Blattfläche über die ganze Fläche (klassisches Gap-Modell, relative Lichtintensität exp(−k·kumulierter Blattflächenindex), Gl. 3.18); LM2 bezieht die Blattfläche auf die Kronenschirmfläche jeder Kohorte und rechnet das Restlicht für die nächste Schicht aus den absorbierten Anteilen (Gl. 3.21–3.24); empfohlen wird LM4 mit mittlerem Sonnenstand (S. 29–38).
- Artparameter (Tab. A 4, S. 20 ff.): Lichtextinktionskoeffizient k Buche 0,4, Fichte 0,6, Kiefer 0,6, Eiche 0,5, Birke 0,54, Douglasie 0,3; Schattentoleranzklasse (1 intolerant bis 5 tolerant) Buche 5, Fichte 4, Kiefer 1, Eiche 2, Birke 1, Douglasie 4; Höchstalter Buche 430, Fichte 930, Kiefer 760, Eiche 1060, Birke 220, Douglasie 930 Jahre; Kronenparameter a/b/c Buche 0,09571/0,57732/15, Fichte 0,06383/0,33567/12, Kiefer 0,05213/0,48139/10, Eiche 0,095/0,5/15, Birke 0,0896/0,5716/6, Douglasie 0,081287/0,355485/5.
- Die Höchstalter folgen Bugmann (1994) als Mittel aus mittlerem und höchstem Literaturwert (Anhang 4, Tab. A 5).

## Grenzen

Prozessmodell mit vielen physiologischen Parametern; für ein Spiel nur in Teilen (Licht, Kronenfläche, Schattentoleranz) sinnvoll. Die Entwicklung ist laut README abgeschlossen. Die Parameter stammen aus unterschiedlichen Literaturquellen und sind nicht für Thüringen geprüft. Die Kronenradius-Höchstwerte (z. B. Douglasie 5 m) wirken für Altbäume knapp.
