# Leuchtfeuer

Logikrätsel als Single-HTML. `index.html` im Browser öffnen, fertig.

**Regeln:** Jeder Leuchtturm schickt gerade Strahlen (hoch, runter, links, rechts) und beleuchtet insgesamt so viele Felder, wie seine Zahl sagt. Jedes Wasserfeld muss von genau einem Strahl getroffen werden. Felsen, Türme und der Rand stoppen das Licht.

**Steuerung:** Vom Turm wischen zieht einen Strahl. Tippen auf ein Strahlfeld kürzt ihn, Tippen auf den Turm löscht seine Strahlen. Tippen auf ein dunkles Feld verlängert den passenden Turm, wenn es nur einen gibt.

**Level:** 12 Stück von 4×4 bis 8×8, erzeugt mit `tools/level-generator.js` (`node tools/level-generator.js`). Jedes Level ist per Solver auf genau eine Lösung geprüft.

Ausbaustufen (noch nicht drin): Spiegel, farbige Türme, Riffe.
