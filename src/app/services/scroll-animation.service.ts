import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ScrollAnimationService {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private observer: IntersectionObserver | null = null;

  init(options: IntersectionObserverInit = {}) {
    if (!isPlatformBrowser(this.platformId)) return;

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            this.observer?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, ...options }
    );

    setTimeout(() => {
      this.document.querySelectorAll('[data-animation]').forEach((el) => {
        el.classList.add('animate-on-scroll');
        if (this.observer) {
          this.observer.observe(el);
        }
      });
    }, 0);
  }

  cleanup() {
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
  }
}
