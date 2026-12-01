import { Injectable, signal, effect } from '@angular/core';

const THEME_STORAGE_KEY = 'mrcrepe_theme_v2';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  // Dark Mode (Obsidian Black + #FACC15 Yellow + Crisp White) is the default matching Crepiano aesthetic
  readonly isDarkMode = signal<boolean>(true);

  constructor() {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light') {
        this.isDarkMode.set(false);
      } else {
        this.isDarkMode.set(true);
      }

      this.applyTheme(this.isDarkMode());

      effect(() => {
        const dark = this.isDarkMode();
        this.applyTheme(dark);
        localStorage.setItem(THEME_STORAGE_KEY, dark ? 'dark' : 'light');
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
        root.classList.add('dark-theme', 'dark');
        root.setAttribute('data-theme', 'dark');
        root.setAttribute('data-bs-theme', 'dark');
      } else {
        root.classList.remove('dark-theme', 'dark');
        root.setAttribute('data-theme', 'light');
        root.setAttribute('data-bs-theme', 'light');
      }
    }
  }
}
