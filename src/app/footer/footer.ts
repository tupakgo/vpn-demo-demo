import {Component, OnInit} from '@angular/core';
import {EventBus, EventType} from "../EventBus";
import {Zooming} from "../Zooming";

@Component({
    selector: 'app-footer',
    imports: [],
    templateUrl: './footer.html',
    styleUrl: './footer.scss',
})
export class Footer implements OnInit {
    constructor(
        private zooming: EventBus<Zooming>
    ) {
    }

    ngOnInit(): void {
    }

    zoomIn(): void {
        this.zooming.publish(EventType.zooming, Zooming.zoomPlus());
    }

    zoomOut(): void {
        this.zooming.publish(EventType.zooming, Zooming.zoomMinus());
    }

    reset(): void {
        this.zooming.publish(EventType.zooming, Zooming.zoomReset());
    }

    center(): void {
        this.zooming.publish(EventType.zooming, Zooming.zoomCenter());
    }

    fit(): void {
        this.zooming.publish(EventType.zooming, Zooming.zoomFit());
    }

    left(): void {
        this.zooming.publish(EventType.zooming, Zooming.zoomLeft());
    }

    right(): void {
        this.zooming.publish(EventType.zooming, Zooming.zoomRight());
    }

    up(): void {
        this.zooming.publish(EventType.zooming, Zooming.zoomUp());
    }

    down(): void {
        this.zooming.publish(EventType.zooming, Zooming.zoomDown());
    }
}
