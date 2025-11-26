export class Zooming {
    private constructor(
        public plus: boolean,
        public minus: boolean,
        public reset: boolean,
        public center: boolean,
        public fit: boolean,
        public left: boolean,
        public right: boolean,
        public up: boolean,
        public down: boolean
    ) {
    }

    public static zoomPlus() {
        return new Zooming(true, false, false, false, false
            , false, false, false, false);
    }

    public static zoomMinus() {
        return new Zooming(false, true, false, false, false
            , false, false, false, false);
    }

    public static zoomReset() {
        return new Zooming(false, false, true, false, false
            , false, false, false, false);
    }

    public static zoomCenter() {
        return new Zooming(false, false, false, true, false
            , false, false, false, false);
    }

    public static zoomFit() {
        return new Zooming(false, false, false, false, true
            , false, false, false, false);
    }

    public static zoomLeft() {
        return new Zooming(false, false, false, false, false,
            true, false, false, false);
    }

    public static zoomRight() {
        return new Zooming(false, false, false, false, false,
            false, true, false, false);

    }

    public static zoomUp() {
        return new Zooming(false, false, false, false, false,
            false, false, true, false);

    }

    public static zoomDown() {
        return new Zooming(false, false, false, false, false,
            false, false, false, true)
    }

}