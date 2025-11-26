import {Component, signal} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {Main} from "./main/main";
import {Header} from "./header/header";
import {Footer} from "./footer/footer";
import {EventBus} from "./EventBus";

@Component({
    selector: 'app-root',
    imports: [
        Main,
        Header,
        Footer
    ],
    templateUrl: './app.html',
    styleUrl: './app.scss'
})
export class App {
    public constructor(private eventBus: EventBus<boolean>) {
    }
}
