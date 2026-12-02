# Leuchtfeuer Inseln

Logikrätsel als Single-HTML, `index.html` im Browser öffnen.

**Regeln:** Auf jede farbige Insel kommt genau ein Leuchtfeuer. In jeder Zeile und Spalte steht genau einer. Zwei Türme dürfen sich nie berühren, auch nicht diagonal.

**Steuerung:** Tippen schaltet leer → Kreuz → Leuchtfeuer → leer. Wischen malt Kreuze. Gesperrte Felder werden optional automatisch markiert (Level-Menü).

**Level:** 15 Stück von 5×5 bis 10×10, erzeugt mit `node tools/level-generator.js`. Jedes Level hat genau eine Lösung (Solver-geprüft, Mehrdeutigkeiten werden durch Umfärben einzelner Felder repariert).
