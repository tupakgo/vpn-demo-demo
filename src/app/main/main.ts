import {AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild, Renderer2} from '@angular/core';
import {EventBus, EventType} from "../EventBus";
import {Zooming} from "../Zooming";
import svgPanZoom from "svg-pan-zoom";
import Instance = SvgPanZoom.Instance;
import {NgClass} from "@angular/common";

@Component({
    selector: 'app-main',
    imports: [],
    templateUrl: './main.html',
    styleUrl: './main.scss',
})
export class Main implements OnInit, AfterViewInit, OnDestroy {
    @ViewChild('svgElement') svgElement!: ElementRef<SVGElement>;


    public isActiveVPN = false;
    private panZoomInstance!: Instance;
    private flujoElements: ElementRef[] = [];

    public constructor(
        private vpn: EventBus<boolean>,
        private zooming: EventBus<Zooming>,
        private renderer: Renderer2  // ✅ Para manipular DOM de forma segura
    ) {
    }

    ngAfterViewInit(): void {

        // Inicializar svg-pan-zoom
        this.panZoomInstance = svgPanZoom(this.svgElement.nativeElement, {
            viewportSelector: '.container',
            panEnabled: true,
            controlIconsEnabled: false,
            zoomEnabled: true,
            dblClickZoomEnabled: true,
            mouseWheelZoomEnabled: false,
            preventMouseEventsDefault: true,
            zoomScaleSensitivity: 0.3,
            minZoom: 0.5,
            maxZoom: 10,
            fit: true,
            contain: false,
            center: true,
            refreshRate: 'auto',
        });
        this.panZoomInstance.enableDblClickZoom();
        this.setupResizeListener();
    }
    opacity = 0
    // ✅ MÉTODO 1: Usando Renderer2 (Recomendado - SSR safe)
    async requestWithRenderer() {
        console.log("request - inicio");
        this.opacity = 1
        /*
                // 👉 IDA (0 → 6)
                for (let i = 0; i < this.flujoElements.length; i++) {
                    // Apagar todos
                    this.flujoElements.forEach(el => {
                        this.renderer.removeClass(el.nativeElement, 'enable');
                        this.renderer.addClass(el.nativeElement, 'disable');
                    });

                    // Encender el actual
                    this.renderer.removeClass(this.flujoElements[i].nativeElement, 'disable');
                    this.renderer.addClass(this.flujoElements[i].nativeElement, 'enable');

                    console.log(`Activando flujo ${i}`);
                    await this.delay(2000);
                }

                console.log("request - vuelta");

                // 👉 VUELTA (6 → 0)
                for (let i = this.flujoElements.length - 1; i >= 0; i--) {
                    // Apagar todos
                    this.flujoElements.forEach(el => {
                        this.renderer.removeClass(el.nativeElement, 'enable');
                        this.renderer.addClass(el.nativeElement, 'disable');
                    });

                    // Encender el actual
                    this.renderer.removeClass(this.flujoElements[i].nativeElement, 'disable');
                    this.renderer.addClass(this.flujoElements[i].nativeElement, 'enable');

                    console.log(`Activando flujo ${i}`);
                    await this.delay(2000);
                }

                console.log("request - fin");

                // Dejar el primero activo
                this.flujoElements.forEach((el, idx) => {
                    if (idx === 0) {
                        this.renderer.removeClass(el.nativeElement, 'disable');
                        this.renderer.addClass(el.nativeElement, 'enable');
                    } else {
                        this.renderer.removeClass(el.nativeElement, 'enable');
                        this.renderer.addClass(el.nativeElement, 'disable');
                    }
                });*/
    }

    delay(ms: number) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    public ngOnInit(): void {
        this.vpn.subscribe(EventType.vpnEnable, (payload) => {
            if (payload) {
                console.log("VPN enabled");
            } else {
                console.log("VPN disabled");
            }
            this.isActiveVPN = payload;
        });

        this.zooming.subscribe(EventType.zooming, (payload) => {
            if (payload.plus) {
                this.panZoomInstance.zoomIn();
            } else if (payload.minus) {
                this.panZoomInstance.zoomOut();
            } else if (payload.reset) {
                this.panZoomInstance.reset();
            } else if (payload.center) {
                this.panZoomInstance.center();
            } else if (payload.fit) {
                this.panZoomInstance.fit();
            } else if (payload.left) {
                this.panZoomInstance.panBy({x: -30, y: 0});
            } else if (payload.right) {
                this.panZoomInstance.panBy({x: 30, y: 0});
            } else if (payload.up) {
                this.panZoomInstance.panBy({x: 0, y: -30});
            } else if (payload.down) {
                this.panZoomInstance.panBy({x: 0, y: 30});
            }
        });
    }

    public ngOnDestroy(): void {
        window.removeEventListener('resize', this.handleResize);
        if (this.panZoomInstance) {
            this.panZoomInstance.destroy();
        }
        this.zooming.unsubscribe(EventType.zooming, () => {
        });
        this.vpn.unsubscribe(EventType.vpnEnable, () => {
        });
    }

    private setupResizeListener(): void {
        window.addEventListener('resize', this.handleResize);
    }

    private handleResize = (): void => {
        if (this.panZoomInstance) {
            this.panZoomInstance.resize();
            this.panZoomInstance.fit();
            this.panZoomInstance.center();
        }
    }
}