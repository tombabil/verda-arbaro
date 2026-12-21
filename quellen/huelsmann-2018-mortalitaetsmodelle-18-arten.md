---
id: huelsmann-2018-mortalitaetsmodelle-18-arten
titel: How to kill a tree: empirical mortality models for 18 species and their performance in a dynamic forest model
autoren: Lisa Hülsmann, Harald Bugmann, Maxime Cailleret, Peter Brang
jahr: 2018
art: fachartikel
herausgeber: Ecological Applications 28(2), S. 522–540, Ecological Society of America; DOI 10.1002/eap.1668
url: https://www.dora.lib4ri.ch/wsl/dload/wsl:16655/PDF/view
abgerufen: 2026-12-19
zugang: frei
lizenz: urheberrechtlich-geschuetzt
uebernahme: nur-zusammenfassung
verlaesslichkeit: hoch
---

## Wofür die Quelle taugt

Artspezifische Einzelbaum-Mortalitätsmodelle (logistisch, aus BHD und relativem Grundflächenzuwachs) für 18 mitteleuropäische Baum- und Straucharten, kalibriert an Naturwaldreservaten der Schweiz und Niedersachsens. Wichtigste gelesene Grundlage für eine Mortalitätsfunktion im Einzelbaummodell. Verlagsfassung im WSL-Repositorium, Copyright der Ecological Society of America; daher nur Zusammenfassung, Modellform und Einzelwerte. Die artweisen Koeffizienten stehen nicht im Haupttext, sondern im Online-Anhang S1 (Tab. S4) beim Verlag; dieser war am 21.12.2026 nicht lesbar (siehe „Stand der Lektüre“).

## Kernaussagen (eigene Worte)

- Daten: 54 Naturwaldreservate (Schweiz und Niedersachsen), bis 14 Dauerflächen je Reservat, bis 60 Jahre, Wiederholungsintervalle 4–27 Jahre; Bäume ab 4 cm (Schweiz) bzw. 7 cm BHD (Deutschland); 197 Flächen, 93.022 Datensätze, davon 18.001 tote Bäume (S. 523–524, Tab. 1).
- Mittlere jährliche Mortalität aller Arten ab 7 cm BHD 1,5 %, zwischen Flächen 0–6,5 % (S. 524). Flächen mit Feuer- oder Borkenkäfer-Großereignis wurden ausgeschlossen.
- Modellform: jährliche Sterbewahrscheinlichkeit p = logit⁻¹(X·β), auf Intervalle von Δt Jahren umgerechnet mit p_Δt = 1 − (1 − p)^Δt; Einflussgrößen ln(BHD in mm) und log10 des relativen jährlichen Grundflächenzuwachses relBAI = (BA2/BA1)^(1/Δt) − 1, teils mit quadratischen Termen und Wechselwirkung, bei wenigen Arten zusätzlich Grundfläche, mittlerer BHD, Niederschlag oder Temperatur (S. 524–525, Gl. 1–3, Tab. 2).
- Beobachtete jährliche Mortalität je Art (Tab. 3, Spalte yΔt=1): Tanne 1,3 %, Feldahorn 2,2 %, Bergahorn 1,7 %, Grauerle 9,1 %, Birke 4,5 %, Hainbuche 2,2 %, Hasel 6,7 %, Buche 1,4 %, Esche 2,2 %, Fichte 1,5 %, Bergkiefer 1,2 %, Waldkiefer 1,7 %, Flaumeiche 1,6 %, Trauben-/Stieleiche 2,0 %, Mehlbeere 3,3 %, Winterlinde 1,5 %, Bergulme 1,8 % (S. 529).
- Trennschärfe (AUC) meist 0,72–0,85; schwach bei Fichte (0,62–0,66) und Bergulme (0,62) (Tab. 3).
- Mortalität sinkt mit Größe und Zuwachs; ein U-förmiger Verlauf (Wiederanstieg bei sehr dicken Bäumen) fand sich nicht, vermutlich weil die Reservate erst rund 60 Jahre ungenutzt sind (S. 533). Pioniere (Grauerle, Birke, Hasel, Mehlbeere) haben hohe, langlebige Schattbaumarten niedrige Raten; Höchstalter und Schattentoleranz ordnen die Muster (S. 533–534, Abb. 4).
- Eingebaut in das Waldmodell ForClim lieferten die neuen Funktionen Grundflächen und Artenanteile nahe an den Beobachtungen, aber schlechter als die alte grobe Formulierung; Probleme vor allem bei der Buche und in Langzeitläufen, ausgelöst durch Rückkopplungen zwischen simuliertem Wachstum und Mortalität sowie durch Extrapolation auf sehr kleine und sehr große Bäume (S. 522, Abstract).
- ForClim 3.3 rechnet Mortalität als konstante Hintergrundsterblichkeit aus dem artspezifischen Höchstalter plus Stressmortalität, wenn der Durchmesserzuwachs unter 3 mm oder 10 % des artspezifischen Höchstzuwachses fällt (S. 526).

## Grenzen

Naturwaldreservate ohne Nutzung, überwiegend Schweiz; Koeffizienten nur im nicht gelesenen Anhang. Ein Modell, das relBAI braucht, setzt ein Zuwachsmodell voraus, das auch für unterdrückte Bäume plausible Werte liefert. Die Kalibrierdaten liegen auf EnviDat (DOI 10.16904/envidat.27, „Calibration data for empirical mortality models of 18 European tree species“, eine CSV-Datei, Lizenz ODbL mit Database Contents License, am 21.12.2026 geprüft); sie enthalten Einzelbaumdaten, keine Koeffizienten.

## Ergänzungen aus dem Artikel (zweite Lesung 2026-12-19, ohne Anhang S1)

Gelesen wurde der Artikel S. 522–540 einschließlich Tab. 1–4 und der Abbildungsunterschriften; der Anhang S1 (Tab. S2–S6, Abb. S1–S6, darin die Koeffizienten) und die Anhänge S2–S3 nicht.

**Daten**

- Dauerflächen 0,03–3,47 ha; drei Flächen mit Großereignis (mindestens 80 % der Bäume in 10 Jahren tot, Ursache eindeutig) ausgeschlossen; nur Flächen mit mindestens 20 Bäumen der Art und Arten auf mindestens 10 Flächen (S. 523–524).
- Buche: 26.645 Datensätze (6.899 aus Niedersachsen, 19.746 aus der Schweiz), davon 4.018 tot, 40 Reservate, 118 Flächen; Fichte 12.965 / 2.209 tot; Esche 7.645 / 1.715; Hainbuche 5.789 / 1.283; Trauben-/Stieleiche 7.250 / 1.536 (S. 524, Tab. 1).
- 8,8 % der Datensätze haben einen relativen Grundflächenzuwachs von null; 26,5 % der Bäume gehen mehrfach ein (S. 524).
- Die meisten Reservate sind erst etwa 60 Jahre ungenutzt; nur Derborence und Scatle über 200 Jahre (S. 533).

**Ergebnisse**

- Am häufigsten gewählt: ln(BHD) + log10(relBAI) + quadratischer Zuwachsterm (10 Arten); bei keiner Art ein quadratischer BHD-Term, also keine U-Kurve, sondern umgekehrt J-förmig über BHD und Zuwachs (S. 527, S. 532–533).
- Vier Muster (S. 527, S. 532–533): (1) niedrige Sterblichkeit, schwacher Einfluss von Größe und Zuwachs: Tanne, Buche, Fichte, Winterlinde u. a. (langlebige Schattbaumarten); (2) hohe Sterblichkeit auch großer Bäume, starker Zuwachseinfluss: Pioniere (Grauerle, Birke, Hasel, Mehlbeere); (3) starker Einfluss von Größe und Zuwachs: Bergahorn, Waldkiefer, Flaum- und Trauben-/Stieleiche; (4) mittlerer Einfluss: Feldahorn, Hainbuche, Esche.
- Zusatzgrößen nur bei wenigen Arten; Grundfläche (Grauerle, Trauben-/Stieleiche) und mittlerer BHD (Fichte) erhöhen die Sterblichkeit (S. 527–529).
- Buche: AUC 0,814, mittlere absolute Abweichung der vorhergesagten von der beobachteten Jahresrate je Inventur 0,5 Prozentpunkte (relativ 0,36); über alle Arten 0,4–4,6 Prozentpunkte (S. 529–530, Tab. 3).
- Die Trennschärfe sinkt bei den meisten Arten mit dem BHD; die Modelle erfassen vor allem das konkurrenzbedingte Sterben kleiner Bäume (S. 530, S. 535).
- Im Waldmodell ForClim (28 Flächen in 13 Schweizer Reservaten, mindestens 35 Jahre Beobachtung): Buchen-Grundfläche um gut 30 % überschätzt (Fehler über 11 m²/ha) gegenüber 6 % mit der alten Formulierung; Zahl toter Buchen um rund 60 % unterschätzt, vor allem unter 20 cm BHD. Ursache nach den Autoren: Das Waldmodell überschätzt den relativen Zuwachs kleiner Buchen, und ein zuwachsgesteuertes Sterbemodell übernimmt diesen Fehler (S. 530, S. 536, Tab. 4).
- Schwierig sind Bäume unter 10 cm und über 60 cm BHD (Extrapolation; ForClim startet Bäume mit 1,27 cm, die Inventuren mit 4 bzw. 7 cm) (S. 526, S. 536).
- In 1500-jährigen Läufen erreichten Buchen über 280 cm BHD (Bern), Fichten wurden bei 115 cm gekappt; die Autoren empfehlen für Waldmodelle eine U-förmige Funktion mit theoretischer Ergänzung (zum Beispiel einem Höchst-BHD), damit sehr große Bäume nicht unbegrenzt überleben, und eine Verfeinerung für kleine Bäume aus Verjüngungsaufnahmen (S. 531, S. 536).

**Bedeutung für den Kern (eigene Wertung):** Wer das Sterben über den Zuwachs steuert, muss zuerst den Zuwachs unterdrückter Bäume treffen; sonst sterben sie zu selten. Für alte Buchen fehlt in Reservatsdaten das Ansteigen der Sterblichkeit, das Holzwarth u. a. 2013 im Hainich fanden. Kennzahlen: `slp-huelsmann-*` in `wissen/zahlen/sterben-licht-plenterwald.json`.

## Stand der Lektüre (21.12.2026)

- **Artikel S. 522–540 vollständig gelesen** (einschließlich Tab. 1–4 und Abbildungsunterschriften).
- **Anhänge S1–S3 nicht gelesen.** Die gelesene Fassung des Artikels enthält sie nicht; sie stehen nur als „Supporting Information“ auf der Verlagsseite (Hinweis S. 540). Die Verlagsseite verweigerte am 21.12.2026 den automatisierten Abruf (HTTP 403); die Repositorien (WSL-DORA, Universität Regensburg, HAL) führen nur den Artikel bzw. Metadaten. Damit fehlen weiter: die artweisen Koeffizienten (Anhang S1, Tab. S4), die Reservatsliste (Tab. S2), die Auswahl der Zusatzgrößen (Tab. S3), die Abbildungen S1–S6 sowie die Methodenergänzung S2 und die Diskussion zu U-förmigen Verläufen S3.
- **Kalibrierdaten** frei auf EnviDat (siehe Grenzen); ein eigenes Nachschätzen der Modelle aus diesen Daten wäre möglich (Lizenz ODbL: Namensnennung, Datenbank-Weitergabe unter gleichen Bedingungen), ist aber nicht geschehen.
- Eine spätere, offen lizenzierte Vergleichsarbeit derselben Arbeitsgruppe (Thrippleton u. a. 2021, Scientific Reports, CC BY) verweist für die Parameter ebenfalls nur auf die Originalarbeiten; ihr Zusatzmaterial enthält keine Koeffizienten (am 21.12.2026 geprüft).

## Gewählte Modellform je Art (Tab. 2–3, S. 525, S. 529)

Modellnummern nach Tab. 2: A = ohne Zusatzgröße, B = mit Zusatzgröße; 3 = nur log10(relBAI); 4 = log10(relBAI) mit quadratischem Term; 5 = ln(BHD) + log10(relBAI); 7 = ln(BHD) + log10(relBAI) + quadratischer Zuwachsterm; 9 und 11 = mit Wechselwirkung ln(BHD) × log10(relBAI) (11 zusätzlich quadratischer Zuwachsterm).

- A7: Tanne, Feldahorn, Birke, Hainbuche, Buche, Mehlbeere; B7 mit Grundfläche: Grauerle, Trauben-/Stieleiche; B7 mit Niederschlag: Hasel; B7 mit Jahresmitteltemperatur: Flaumeiche.
- A5: Bergahorn, Waldkiefer; B5 mit mittlerem BHD: Fichte.
- A3 (nur Zuwachs, kein BHD): Bergulme; B3 mit Niederschlag: Bergkiefer; die Alternativmodelle ohne Zusatzgröße sind bei Fichte und Bergkiefer ebenfalls A3.
- A4: Kornelkirsche (Cornus mas, beobachtete Rate 1,8 %/a); A9: Winterlinde; A11: Esche.
- Brier-Score der Kreuzvalidierung weicht höchstens um 0,0015 vom Wert der Kalibrierung ab; die Überanpassung ist gering (Tab. 3).

Für das Spiel heißt das: Bei Buche, Tanne, Hainbuche, Birke und Feldahorn genügt die Form mit ln(BHD), log10(relBAI) und quadratischem Zuwachsterm; die Zahlenwerte der Koeffizienten müssen aus dem Anhang oder durch eigenes Nachschätzen an den EnviDat-Daten kommen.
