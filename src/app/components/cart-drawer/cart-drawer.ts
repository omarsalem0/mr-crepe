import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart-drawer',
  imports: [CommonModule],
  templateUrl: './cart-drawer.html',
  styleUrl: './cart-drawer.scss',
})
export class CartDrawerComponent {
  protected readonly cartService = inject(CartService);
  private readonly router = inject(Router);

  closeDrawer(): void {
    this.cartService.closeDrawer();
  }

  goToCheckout(): void {
    this.closeDrawer();
    this.router.navigate(['/checkout']);
  }

  goToMenu(): void {
    this.closeDrawer();
    this.router.navigate(['/menu']);
  }
}
