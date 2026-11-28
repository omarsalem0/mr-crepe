import { Component, inject, signal, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class NavbarComponent implements OnInit {
  protected readonly cartService = inject(CartService);
  protected readonly themeService = inject(ThemeService);
  private readonly router = inject(Router);

  readonly isScrolled = signal<boolean>(false);
  isMobileMenuOpen = false;

  ngOnInit(): void {
    if (typeof window !== 'undefined') {
      this.isScrolled.set(window.scrollY > 20);
    }
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    if (typeof window !== 'undefined') {
      this.isScrolled.set(window.scrollY > 20);
    }
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen = false;
  }

  openCart(): void {
    this.closeMobileMenu();
    this.cartService.openDrawer();
  }

  goToSearch(): void {
    this.closeMobileMenu();
    this.router.navigate(['/menu']).then(() => {
      setTimeout(() => {
        const searchInput = document.querySelector('input[placeholder*="بحث"]') as HTMLInputElement;
        if (searchInput) {
          searchInput.focus();
        }
      }, 200);
    });
  }
}
