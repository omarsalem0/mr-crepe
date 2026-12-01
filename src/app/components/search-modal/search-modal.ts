import { Component, inject, signal, computed, effect, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { MENU_ITEMS } from '../../data/menu.data';
import { MenuItem } from '../../models/food.model';

@Component({
  selector: 'app-search-modal',
  imports: [CommonModule, FormsModule],
  templateUrl: './search-modal.html',
  styleUrl: './search-modal.scss',
})
export class SearchModalComponent {
  protected readonly cartService = inject(CartService);

  @ViewChild('searchInput') searchInput?: ElementRef<HTMLInputElement>;

  readonly query = signal<string>('');

  readonly results = computed<MenuItem[]>(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) return [];
    return MENU_ITEMS.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        (item.arabicName && item.arabicName.toLowerCase().includes(q)) ||
        item.description.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q)
    ).slice(0, 14);
  });

  constructor() {
    effect(() => {
      if (this.cartService.isSearchOpen()) {
        this.query.set('');
        setTimeout(() => {
          this.searchInput?.nativeElement?.focus();
        }, 60);
      }
    });
  }

  close(): void {
    this.cartService.closeSearch();
  }

  selectItem(item: MenuItem): void {
    this.close();
    this.cartService.openCustomizer(item);
  }

  quickAdd(event: Event, item: MenuItem): void {
    event.stopPropagation();
    if (item.sizes && item.sizes.length > 0) {
      this.selectItem(item);
      return;
    }
    this.cartService.addToCart(item, undefined, item.crustOptions?.[0], [], 1);
  }
}
