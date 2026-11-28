import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-mobile-floating-cart',
  imports: [CommonModule],
  templateUrl: './mobile-floating-cart.html',
  styleUrl: './mobile-floating-cart.scss',
})
export class MobileFloatingCartComponent {
  protected readonly cartService = inject(CartService);

  openCart(): void {
    this.cartService.openDrawer();
  }
}
