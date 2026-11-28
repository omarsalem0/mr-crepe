import { Component, Input, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuItem } from '../../models/food.model';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-card',
  imports: [CommonModule],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
})
export class ProductCardComponent {
  @Input({ required: true }) item!: MenuItem;
  protected readonly cartService = inject(CartService);

  readonly isJustAdded = signal(false);

  onQuickAdd(event: Event): void {
    event.stopPropagation();
    if (this.item.sizes && this.item.sizes.length > 0) {
      // Open customizer so user can pick size
      this.cartService.openCustomizer(this.item);
    } else {
      this.cartService.addToCart(this.item);
      this.isJustAdded.set(true);
      setTimeout(() => this.isJustAdded.set(false), 1500);
    }
  }

  openCustomize(): void {
    this.cartService.openCustomizer(this.item);
  }
}
