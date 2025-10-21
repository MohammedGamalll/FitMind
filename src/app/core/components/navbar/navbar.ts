import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { signal } from '@angular/core';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.html',
  host: {
    class: 'block w-full',
  },
})
export class NavbarComponent {
  private themeService = inject(ThemeService);
  isMenuOpen = signal(false);

  get isDark() {
    return this.themeService.isDarkModeEnabled();
  }

  toggleMenu() {
    this.isMenuOpen.update((value) => !value);
  }

  closeMenu() {
    this.isMenuOpen.set(false);
  }

  toggleTheme() {
    this.themeService.toggleTheme();
  }
}
