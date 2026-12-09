// Tests: werden nicht mitkompiliert, wenn das Paket als Erweiterung verwendet wird.
basic.forever(function () {
    if (lineFollower.detects(DigitalPin.C16, lineFollower.LineColor.Black)) {
        basic.showIcon(IconNames.Yes)
    } else {
        basic.showIcon(IconNames.No)
    }
    serial.writeValue("linie", lineFollower.readValue(DigitalPin.C16))
})
