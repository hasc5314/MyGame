# Wackelturm

Ein kleines Browserspiel: Ein Kran schwingt Kisten hin und her, du lässt sie im richtigen Moment fallen und baust einen möglichst hohen Turm. Der Turm hat echte Physik, also wackelt er, wenn du schief stapelst.

## Spielen

`index.html` im Browser öffnen. Kein Build, kein Server nötig.

- **Tippen, Klicken oder Leertaste:** Kiste fallen lassen
- **Perfekt gesetzt** (fast genau mittig auf der Kiste darunter): Bonuspunkte, die Kiste rastet ein und der Turm beruhigt sich. Mehrere Perfekte hintereinander geben eine Combo.
- Fällt eine Kiste runter, ist die Runde vorbei. Der Rekord wird im Browser gespeichert.

Mit der Zeit schwingt der Kran schneller und weiter, ab 5 Punkten pendelt die Kiste zusätzlich am Seil.

## Technik

- Eine einzige `index.html` mit Canvas, ohne Framework
- Physik: [Matter.js](https://brm.io/matter-js/) 0.19.0, lokal in `vendor/` (MIT-Lizenz, siehe `vendor/matter-LICENSE`)
- Sounds werden per WebAudio erzeugt, es gibt keine Audiodateien
