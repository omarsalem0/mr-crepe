import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MENU_ITEMS } from '../../data/menu.data';
import { MenuItem } from '../../models/food.model';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-offers',
  imports: [CommonModule],
  templateUrl: './offers.html',
  styleUrl: './offers.scss',
})
export class OffersComponent {
  protected readonly cartService = inject(CartService);

  readonly specials: MenuItem[] = MENU_ITEMS.filter(
    (i) => i.category === 'new-mix' || i.category === 'mix-crepe'
  ).slice(0, 9);

  customizeItem(item: MenuItem): void {
    this.cartService.openCustomizer(item);
  }
}
