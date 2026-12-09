# Linienfolger für den Calliope mini V3

> Diese Seite online öffnen: [https://creativecomputinglab.github.io/pxt-line-follower-extension/](https://creativecomputinglab.github.io/pxt-line-follower-extension/)

MakeCode-Erweiterung für den **Grove Line Finder** (Linienfolger-Sensor) am **Calliope mini V3**.
Der Sensor erkennt, ob er über einer schwarzen Linie oder über weißem Untergrund steht –
ideal für Roboter, die einer Linie folgen sollen.

## Anschluss

Schließe den Grove Line Finder mit einem Grove-Kabel an den **rechten Grove-Anschluss A1** des
Calliope mini V3 an. Das Signal liegt dann an **Pin C16** – das ist auch die Voreinstellung in
allen Blöcken.

| Sensor erkennt | Wert |
| -------------- | ---- |
| schwarz        | 1    |
| weiß           | 0    |

Tipp: Die Empfindlichkeit lässt sich mit dem kleinen Drehpotentiometer auf dem Sensor einstellen.
Der Sensor sollte etwa 1–2 cm über dem Boden sein.

## Als Erweiterung verwenden

Dieses Repository kann in MakeCode als **Erweiterung** hinzugefügt werden.

* öffne [https://makecode.calliope.cc/](https://makecode.calliope.cc/)
* klicke auf **Neues Projekt**
* klicke im Zahnrad-Menü auf **Erweiterungen**
* suche nach **https://github.com/creativecomputinglab/pxt-line-follower-extension** und importiere sie

Danach erscheint in der Werkzeugleiste die Kategorie **Linienfolger**.

## Blöcke

### Sensor erkennt Farbe

```blocks
if (lineFollower.detects(DigitalPin.C16, lineFollower.LineColor.Black)) {
    basic.showIcon(IconNames.Yes)
}
```

Gibt `wahr` zurück, wenn der Sensor am gewählten Pin die gewählte Farbe (**schwarz** oder **weiß**) erkennt.

### Linienwert

```blocks
basic.showNumber(lineFollower.readValue(DigitalPin.C16))
```

Liefert den Rohwert des Sensors: `1` für schwarz, `0` für weiß.

## Beispiel

Zeigt ein Häkchen, solange der Sensor über einer schwarzen Linie steht, sonst ein Kreuz:

```blocks
basic.forever(function () {
    if (lineFollower.detects(DigitalPin.C16, lineFollower.LineColor.Black)) {
        basic.showIcon(IconNames.Yes)
    } else {
        basic.showIcon(IconNames.No)
    }
})
```

## Dieses Projekt bearbeiten ![Build-Status](https://github.com/creativecomputinglab/pxt-line-follower-extension/workflows/MakeCode/badge.svg)

So bearbeitest du dieses Repository in MakeCode:

* öffne [https://makecode.calliope.cc/](https://makecode.calliope.cc/)
* klicke auf **Importieren** und dann auf **URL importieren**
* füge **https://github.com/creativecomputinglab/pxt-line-follower-extension** ein und klicke auf Importieren

## Blockvorschau

Dieses Bild zeigt den Blockcode des letzten Commits im Master-Branch.
Es kann ein paar Minuten dauern, bis das Bild aktualisiert wird.

![Eine Ansicht der Blöcke](https://github.com/creativecomputinglab/pxt-line-follower-extension/raw/master/.github/makecode/blocks.png)

## Lizenz

MIT

#### Metadaten (für Suche und Darstellung)

* für PXT/calliopemini
<script src="https://makecode.com/gh-pages-embed.js"></script><script>makeCodeRender("{{ site.makecode.home_url }}", "{{ site.github.owner_name }}/{{ site.github.repository_name }}");</script>
