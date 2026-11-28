import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-mobile-bottom-bar',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <!-- Floating Cart Bar if cart has items -->
    @if (cartService.totalItemsCount() > 0) {
      <div class="mobile-cart-float-bar d-lg-none fixed-bottom p-2 px-3">
        <button
          type="button"
          class="btn btn-brand-yellow w-100 shadow-lg py-2 px-3 rounded-pill d-flex justify-content-between align-items-center"
          (click)="cartService.openDrawer()"
        >
          <div class="d-flex align-items-center gap-2">
            <span class="badge bg-black text-warning rounded-pill px-2 py-1">
              {{ cartService.totalItemsCount() }}
            </span>
            <span class="fw-bold text-black text-sm">عرض السلة</span>
          </div>
          <div class="d-flex align-items-center gap-1">
            <span class="fw-bolder text-black font-heading fs-6">{{ cartService.total() }} ج.م</span>
            <i class="bi bi-chevron-right text-black"></i>
          </div>
        </button>
      </div>
    }

    <!-- Bottom Navigation Bar on Mobile -->
    <nav class="mobile-bottom-nav d-lg-none fixed-bottom bg-brand-black border-top border-dark py-2">
      <div class="container d-flex justify-content-around align-items-center">
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }" class="bottom-nav-item">
          <i class="bi bi-house-door-fill"></i>
          <span>الرئيسية</span>
        </a>
        <a routerLink="/menu" routerLinkActive="active" class="bottom-nav-item">
          <i class="bi bi-journal-text"></i>
          <span>المنيو</span>
        </a>
        <a routerLink="/offers" routerLinkActive="active" class="bottom-nav-item">
          <i class="bi bi-fire"></i>
          <span>جديدنا</span>
        </a>
        <a routerLink="/contact" routerLinkActive="active" class="bottom-nav-item">
          <i class="bi bi-geo-alt-fill"></i>
          <span>الفرع</span>
        </a>
        <button type="button" (click)="cartService.openDrawer()" class="bottom-nav-item border-0 bg-transparent position-relative">
          <i class="bi bi-bag-fill"></i>
          <span>السلة</span>
          @if (cartService.totalItemsCount() > 0) {
            <span class="mobile-nav-badge">{{ cartService.totalItemsCount() }}</span>
          }
        </button>
      </div>
    </nav>
  `,
  styles: [`
    .mobile-cart-float-bar {
      bottom: 58px;
      z-index: 1025;
      animation: slideUp 0.3s ease;
    }
    .mobile-bottom-nav {
      z-index: 1030;
      box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.4);
    }
    .bg-brand-black { background-color: #171717; }
    .bottom-nav-item {
      color: #a1a1aa;
      text-decoration: none;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;
      font-size: 0.72rem;
      font-weight: 600;
      transition: all 0.2s;

      i {
        font-size: 1.25rem;
      }

      &.active, &:hover {
        color: #FACC15;
      }
    }
    .mobile-nav-badge {
      position: absolute;
      top: -2px;
      right: 14px;
      background: #FACC15;
      color: #171717;
      font-size: 0.65rem;
      font-weight: 800;
      width: 17px;
      height: 17px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .text-sm { font-size: 0.875rem; }
    @keyframes slideUp {
      from { transform: translateY(20px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
  `],
})
export class MobileBottomBarComponent {
  protected readonly cartService = inject(CartService);
}
