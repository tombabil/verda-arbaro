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

Artspezifische Einzelbaum-Mortalitätsmodelle (logistisch, aus BHD und relativem Grundflächenzuwachs) für 18 mitteleuropäische Baum- und Straucharten, kalibriert an Naturwaldreservaten der Schweiz und Niedersachsens. Wichtigste gelesene Grundlage für eine Mortalitätsfunktion im Einzelbaummodell. Verlagsfassung im WSL-Repositorium, Copyright der Ecological Society of America; daher nur Zusammenfassung, Modellform und Einzelwerte. Die artweisen Koeffizienten stehen nicht im Haupttext, sondern im Online-Anhang S1 (Tab. S4), der nicht gelesen wurde.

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

Naturwaldreservate ohne Nutzung, überwiegend Schweiz; Koeffizienten nur im nicht gelesenen Anhang. Ein Modell, das relBAI braucht, setzt ein Zuwachsmodell voraus, das auch für unterdrückte Bäume plausible Werte liefert. Die Kalibrierdaten liegen nach Suchergebnis auf EnviDat (nicht geprüft).
