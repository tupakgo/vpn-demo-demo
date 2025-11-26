import {Component, OnInit} from '@angular/core';
import {EventType, EventBus} from "../EventBus";

@Component({
    selector: 'app-header',
    imports: [],
    templateUrl: './header.html',
    styleUrl: './header.scss',
})
export class Header {
    public constructor(
        private vpn: EventBus<boolean>
    ) {
    }

    public onToggleVPN(event: Event) {
        const checked = (event.target as HTMLInputElement).checked;
        if (checked) {
            this.vpn.publish(EventType.vpnEnable, true);
        } else {
            this.vpn.publish(EventType.vpnEnable, false);
        }
    }
}
