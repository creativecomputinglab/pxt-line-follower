/**
 * Grove Line Finder für den Calliope mini V3
 * (digitaler Ausgang: HIGH = schwarz, LOW = weiß).
 * Anschluss am Grove-Port A1 des Calliope mini V3 → Signal an Pin C16.
 */
//% weight=100 color=#1e90ff icon="\uf1b9" block="Linienfolger"
namespace lineFollower {

    export enum LineColor {
        //% block="schwarz"
        Black = 1,
        //% block="weiß"
        White = 0
    }

    /**
     * Gibt wahr zurück, wenn der Sensor die gewählte Farbe erkennt.
     * @param pin Pin, an dem der Sensor hängt, eg: DigitalPin.C16
     * @param color Farbe, die erkannt werden soll
     */
    //% blockId=linefollower_detect
    //% block="Sensor an %pin erkennt %color"
    //% pin.defl=DigitalPin.C16
    export function detects(pin: DigitalPin, color: LineColor): boolean {
        return pins.digitalReadPin(pin) == color;
    }

    /**
     * Liest den rohen Wert des Sensors (1 = schwarz, 0 = weiß).
     * @param pin Pin, an dem der Sensor hängt, eg: DigitalPin.C16
     */
    //% blockId=linefollower_read
    //% block="Linienwert an %pin"
    //% pin.defl=DigitalPin.C16
    export function readValue(pin: DigitalPin): number {
        return pins.digitalReadPin(pin);
    }
}
