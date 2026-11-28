import { Injectable, signal, effect } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  readonly isDarkMode = signal<boolean>(false);

  constructor() {
    // Check saved preference or system preference
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('mrcrepe_theme');
      if (saved) {
        this.isDarkMode.set(saved === 'dark');
      } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        this.isDarkMode.set(false); // default to light as in reference screenshot
      }

      this.applyTheme(this.isDarkMode());

      effect(() => {
        const dark = this.isDarkMode();
        this.applyTheme(dark);
        localStorage.setItem('mrcrepe_theme', dark ? 'dark' : 'light');
      });
    }
  }

  toggleTheme(): void {
    this.isDarkMode.update((dark) => !dark);
  }

  private applyTheme(dark: boolean): void {
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      if (dark) {
        root.classList.add('dark-theme');
        root.setAttribute('data-theme', 'dark');
        root.setAttribute('data-bs-theme', 'dark');
      } else {
        root.classList.remove('dark-theme');
        root.setAttribute('data-theme', 'light');
        root.setAttribute('data-bs-theme', 'light');
      }
    }
  }
}
