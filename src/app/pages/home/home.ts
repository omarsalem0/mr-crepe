import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MENU_ITEMS, SINGLE_BRANCH } from '../../data/menu.data';
import { MenuItem } from '../../models/food.model';
import { CartService } from '../../services/cart.service';
import { ProductCardComponent } from '../../components/product-card/product-card';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink, ProductCardComponent],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomeComponent {
  protected readonly cartService = inject(CartService);
  private readonly router = inject(Router);

  readonly allItems = MENU_ITEMS;
  readonly branch = SINGLE_BRANCH;

  readonly featuredItems: MenuItem[] = [
    this.allItems.find((i) => i.id === 'crepe-mohanad')!,
    this.allItems.find((i) => i.id === 'pizza-super-supreme')!,
    this.allItems.find((i) => i.id === 'crepe-el-wahsh')!,
    this.allItems.find((i) => i.id === 'crepe-bazez')!,
    this.allItems.find((i) => i.id === 'crepe-ganzouri')!,
    this.allItems.find((i) => i.id === 'crepe-el-kadya-momken')!,
  ].filter(Boolean);

  readonly newMixItems: MenuItem[] = this.allItems.filter((i) => i.category === 'new-mix').slice(0, 3);

  scrollToMenu(): void {
    this.router.navigate(['/menu']);
  }
}
