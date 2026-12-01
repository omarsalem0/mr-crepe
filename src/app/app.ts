import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar';
import { FooterComponent } from './components/footer/footer';
import { CartDrawerComponent } from './components/cart-drawer/cart-drawer';
import { ProductCustomizeModalComponent } from './components/product-customize-modal/product-customize-modal';
import { MobileFloatingCartComponent } from './components/mobile-floating-cart/mobile-floating-cart';
import { SearchModalComponent } from './components/search-modal/search-modal';
import { ToastComponent } from './components/toast/toast';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    NavbarComponent,
    FooterComponent,
    CartDrawerComponent,
    ProductCustomizeModalComponent,
    MobileFloatingCartComponent,
    SearchModalComponent,
    ToastComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
