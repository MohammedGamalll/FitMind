import {
  Directive,
  ElementRef,
  HostBinding,
  Input,
  OnInit,
  OnDestroy,
  inject,
  PLATFORM_ID,
  Renderer2,
  Inject,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Directive({
  selector: '[appAnimateOnScroll]',
  standalone: true,
})
export class AnimateOnScrollDirective implements OnInit, OnDestroy {
  @Input('appAnimateOnScroll') animationType: string = 'zoom-in';

  @HostBinding('class.animate') animateClass = true;
  @HostBinding('class.visible') isVisible = false;

  private observer: IntersectionObserver | null = null;

  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId) && 'IntersectionObserver' in window) {
      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              this.isVisible = true;
              this.renderer.addClass(this.el.nativeElement, this.animationType);
              if (this.observer) {
                this.observer.unobserve(this.el.nativeElement);
              }
            }
          });
        },
        { threshold: 0.2 }
      );
      this.observer.observe(this.el.nativeElement);
    }
  }

  ngOnDestroy() {
    if (this.observer && isPlatformBrowser(this.platformId)) {
      this.observer.disconnect();
    }
  }

  @HostBinding('class')
  get classList() {
    return this.isVisible ? 'animate' : `animate ${this.animationType}`;
  }
}
