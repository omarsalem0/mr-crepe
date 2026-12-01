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
  @Input() animIndex = 0;

  private readonly cartService = inject(CartService);

  readonly isJustAdded = signal<boolean>(false);

  openCustomize(): void {
    this.cartService.openCustomizer(this.item);
  }

  onQuickAdd(event: Event): void {
    event.stopPropagation();

    // If item has multiple sizes (like Pizza: صغير / وسط / كبير), open Quick Add sheet
    if (this.item.sizes && this.item.sizes.length > 0) {
      this.openCustomize();
      return;
    }

    const defaultCrust = this.item.crustOptions?.[0];
    this.cartService.addToCart(this.item, undefined, defaultCrust, [], 1);

    this.isJustAdded.set(true);
    setTimeout(() => {
      this.isJustAdded.set(false);
    }, 950);
  }
}
