import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ThemeService } from '../../core/services/theme.service';
import { icons } from './home.icons';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { AnimateOnScrollDirective } from '../../shared/directives/animate-on-scroll.directive';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, AnimateOnScrollDirective],
  templateUrl: './home.html',
  host: {
    class: 'block',
  },
})
export class Home {
  private themeService = inject(ThemeService);
  private sanitizer = inject(DomSanitizer);

  activeTestimonial = signal(0);
  isDark = this.themeService.isDarkModeEnabled;

  // SVG Icons map with type safety
  icons: Record<string, SafeHtml> = Object.fromEntries(
    Object.entries(icons).map(([key, value]) => [
      key,
      this.sanitizer.bypassSecurityTrustHtml(value),
    ])
  );
  readonly features = [
    {
      title: 'AI-Powered Workouts',
      description: 'Personalized training plans that adapt to your progress in real-time',
      icon: 'workout',
    },
    {
      title: 'Smart Nutrition Guide',
      description: 'Customized meal plans and recipes based on your preferences and goals',
      icon: 'nutrition',
    },
    {
      title: 'Progress Analytics',
      description: 'Advanced tracking and insights to optimize your fitness journey',
      icon: 'analytics',
    },
    {
      title: 'Virtual Coach',
      description: '24/7 guidance and motivation from your AI fitness companion',
      icon: 'coach',
    },
  ];

  readonly testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Software Engineer',
      image: 'testimonial1.jpg',
      quote:
        'FitMind transformed my approach to fitness. The AI coach feels like having a personal trainer available 24/7.',
      achievement: 'Lost 20 lbs in 3 months',
    },
    {
      name: 'Michael Chen',
      role: 'Business Analyst',
      image: 'testimonial2.jpg',
      quote:
        'The personalized workout plans and nutrition guidance helped me achieve results I never thought possible.',
      achievement: 'Gained 15 lbs muscle mass',
    },
    {
      name: 'Emma Rodriguez',
      role: 'Graphic Designer',
      image: 'testimonial3.jpg',
      quote:
        "As someone with a busy schedule, FitMind's flexibility and adaptive programs are exactly what I needed.",
      achievement: 'Improved strength by 60%',
    },
  ];

  nextTestimonial() {
    this.activeTestimonial.update((current) =>
      current === this.testimonials.length - 1 ? 0 : current + 1
    );
  }

  prevTestimonial() {
    this.activeTestimonial.update((current) =>
      current === 0 ? this.testimonials.length - 1 : current - 1
    );
  }
}
