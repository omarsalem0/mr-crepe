import { Component, inject, computed, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-customize-modal',
  imports: [CommonModule],
  templateUrl: './product-customize-modal.html',
  styleUrl: './product-customize-modal.scss',
})
export class ProductCustomizeModalComponent {
  protected readonly cartService = inject(CartService);

  readonly item = computed(() => this.cartService.customizingItem());

  readonly selectedSize = signal<string>('');
  readonly selectedCrust = signal<string>('');
  readonly selectedExtras = signal<{ name: string; price: number }[]>([]);
  readonly quantity = signal<number>(1);
  readonly isCombo = signal<boolean>(false);
  readonly isExtrasOpen = signal<boolean>(false);

  constructor() {
    effect(() => {
      const current = this.cartService.customizingItem();
      if (current) {
        if (current.sizes && current.sizes.length > 0) {
          this.selectedSize.set(current.sizes[0].name);
        } else {
          this.selectedSize.set('');
        }

        if (current.crustOptions && current.crustOptions.length > 0) {
          this.selectedCrust.set(current.crustOptions[0]);
        } else {
          this.selectedCrust.set('');
        }

        this.selectedExtras.set([]);
        this.quantity.set(1);
        this.isCombo.set(false);
        this.isExtrasOpen.set(false);
      }
    });
  }

  get currentItem() {
    return this.cartService.customizingItem();
  }

  selectSize(sizeName: string): void {
    this.selectedSize.set(sizeName);
  }

  selectCrust(crust: string): void {
    this.selectedCrust.set(crust);
  }

  toggleCombo(): void {
    this.isCombo.update((v) => !v);
  }

  toggleExtrasAccordion(): void {
    this.isExtrasOpen.update((v) => !v);
  }

  toggleExtra(extra: { name: string; price: number }): void {
    const current = this.selectedExtras();
    const exists = current.some((e) => e.name === extra.name);
    if (exists) {
      this.selectedExtras.set(current.filter((e) => e.name !== extra.name));
    } else {
      this.selectedExtras.set([...current, extra]);
    }
  }

  isExtraSelected(extraName: string): boolean {
    return this.selectedExtras().some((e) => e.name === extraName);
  }

  increaseQty(): void {
    this.quantity.update((q) => q + 1);
  }

  decreaseQty(): void {
    if (this.quantity() > 1) {
      this.quantity.update((q) => q - 1);
    }
  }

  calculateUnitTotal(): number {
    const item = this.currentItem;
    if (!item) return 0;
    let base = item.price;

    if (this.selectedSize() && item.sizes) {
      const sizeObj = item.sizes.find((s) => s.name === this.selectedSize());
      if (sizeObj) {
        base = sizeObj.price;
      }
    }

    if (this.isCombo()) {
      base += 25; // Combo meal addon
    }

    if (this.selectedCrust() && this.selectedCrust().includes('+5')) {
      base += 5;
    }

    const extrasSum = this.selectedExtras().reduce((s, e) => s + e.price, 0);
    return base + extrasSum;
  }

  calculateGrandTotal(): number {
    return this.calculateUnitTotal() * this.quantity();
  }

  addToCart(): void {
    const item = this.currentItem;
    if (!item) return;

    const extras = [...this.selectedExtras()];
    if (this.isCombo()) {
      extras.push({ name: 'كومبو (بطاطس + كولا)', price: 25 });
    }

    this.cartService.addToCart(
      item,
      this.selectedSize() || undefined,
      this.selectedCrust() || undefined,
      extras,
      this.quantity()
    );

    this.closeModal();
  }

  closeModal(): void {
    this.cartService.closeCustomizer();
  }
}
