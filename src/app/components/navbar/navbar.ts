import { Component, inject, signal, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule, RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class NavbarComponent implements OnInit {
  protected readonly cartService = inject(CartService);
  protected readonly themeService = inject(ThemeService);
  private readonly router = inject(Router);

  readonly isScrolled = signal<boolean>(false);

  ngOnInit(): void {
    if (typeof window !== 'undefined') {
      this.isScrolled.set(window.scrollY > 24);
    }
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    if (typeof window !== 'undefined') {
      this.isScrolled.set(window.scrollY > 24);
    }
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  openSearch(): void {
    this.cartService.openSearch();
  }

  scrollToSection(sectionId: string): void {
    const doScroll = () => {
      const el = document.getElementById(sectionId);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 76;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    };

    if (this.router.url !== '/' && !this.router.url.startsWith('/#') && !this.router.url.startsWith('/?')) {
      this.router.navigate(['/']).then(() => setTimeout(doScroll, 120));
    } else {
      doScroll();
    }
  }
}
