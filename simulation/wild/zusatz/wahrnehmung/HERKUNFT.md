# Herkunft: Wahrnehmung des Wildes

Eigener Code unter AGPL-3.0-only. Es wurde kein fremder Code und keine fremde Zahlentabelle übernommen.

**Anregung zum Aufbau.** Getrennte Sinne mit Windrichtung und Reaktion gibt es auch im Spiel Wild Frame (MIT-Lizenz, Stand 4.12.2026). Übernommen ist nur dieser Gedanke, weder Programmzeilen noch Zahlen.

**Zahlen.** Einzelne Messwerte mit Fundstelle als Kennzahlen (`wissen/zahlen/wilddichten.json`, `raumnutzung.json`):

| Größe | Quelle |
|---|---|
| Fluchtdistanz Reh und Damwild mit Wind, gegen Wind, windstill | de Boer u. a. 2004, doi 10.2981/wlb.2004.007 (Zusammenfassung) |
| Fluchtdistanz, Streuung, Fluchtanteil, Fluchtstrecke, Jagdzeit Rotwild | Meisingset u. a. 2022, doi 10.1002/ecs2.4281 (CC BY 4.0) |
| Fluchtdistanz Muffelwild | Martinetto u. a. 2001 (`rn-muffel-fid`) |
| Fluchtdistanz, Fluchtanteil, Fluchtstrecke Schwarzwild | Wielgus u. a. 2024, doi 10.1002/2688-8319.12331 (Zusammenfassung) |

Alles andere steht als Annahme in `annahmen.json`.
