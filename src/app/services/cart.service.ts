import { Injectable, signal, computed, effect } from '@angular/core';
import { MenuItem, CartItem, OrderDetails } from '../models/food.model';

const CART_STORAGE_KEY = 'mr_crepe_cart_items';
const ORDERS_STORAGE_KEY = 'mr_crepe_orders';

export interface ToastInfo {
  title: string;
  message: string;
  icon?: string;
}

@Injectable({
  providedIn: 'root',
})
export class CartService {
  readonly cartItems = signal<CartItem[]>(this.loadCartFromStorage());
  readonly isDrawerOpen = signal<boolean>(false);
  readonly isSearchOpen = signal<boolean>(false);
  readonly customizingItem = signal<MenuItem | null>(null);
  readonly toast = signal<ToastInfo | null>(null);
  readonly latestOrder = signal<OrderDetails | null>(this.loadLatestOrderFromStorage());

  private toastTimeout: any;

  readonly freeDeliveryThreshold = 200; // EGP
  readonly standardDeliveryFee = 15; // EGP

  readonly subtotal = computed(() => {
    return this.cartItems().reduce((sum, item) => sum + item.totalPrice, 0);
  });

  readonly deliveryFee = computed(() => {
    if (this.subtotal() <= 0) return 0;
    return this.subtotal() >= this.freeDeliveryThreshold ? 0 : this.standardDeliveryFee;
  });

  readonly freeDeliveryProgress = computed(() => {
    if (this.subtotal() >= this.freeDeliveryThreshold) return 100;
    return Math.min(100, Math.round((this.subtotal() / this.freeDeliveryThreshold) * 100));
  });

  readonly remainingForFreeDelivery = computed(() => {
    return Math.max(0, this.freeDeliveryThreshold - this.subtotal());
  });

  readonly total = computed(() => {
    if (this.subtotal() <= 0) return 0;
    return this.subtotal() + this.deliveryFee();
  });

  readonly totalItemsCount = computed(() => {
    return this.cartItems().reduce((count, item) => count + item.quantity, 0);
  });

  constructor() {
    // Persist cart whenever it changes
    effect(() => {
      try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(this.cartItems()));
      } catch (e) {
        console.warn('Could not save cart to localStorage', e);
      }
    });

    // Persist latest order
    effect(() => {
      try {
        if (this.latestOrder()) {
          localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(this.latestOrder()));
        }
      } catch (e) {
        console.warn('Could not save order to localStorage', e);
      }
    });
  }

  private loadCartFromStorage(): CartItem[] {
    try {
      const data = localStorage.getItem(CART_STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  private loadLatestOrderFromStorage(): OrderDetails | null {
    try {
      const data = localStorage.getItem(ORDERS_STORAGE_KEY);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  }

  addToCart(
    item: MenuItem,
    selectedSize?: string,
    selectedCrust?: string,
    selectedExtras?: { name: string; price: number }[],
    quantity: number = 1,
    notes?: string
  ): void {
    // Calculate unit price
    let unitPrice = item.price;
    if (selectedSize && item.sizes && item.sizes.length > 0) {
      const sizeObj = item.sizes.find((s) => s.name === selectedSize);
      if (sizeObj) {
        unitPrice = sizeObj.price;
      }
    }

    if (selectedCrust && selectedCrust.includes('+5')) {
      unitPrice += 5;
    }

    if (selectedExtras && selectedExtras.length > 0) {
      const extrasSum = selectedExtras.reduce((s, e) => s + e.price, 0);
      unitPrice += extrasSum;
    }

    // Build unique key
    const extrasKey = (selectedExtras || []).map((e) => e.name).sort().join('|');
    const noteKey = (notes || '').trim();
    const uniqueKey = `${item.id}_${selectedSize || 'default'}_${selectedCrust || 'default'}_${extrasKey}_${noteKey}`;

    const currentItems = [...this.cartItems()];
    const existingIndex = currentItems.findIndex((ci) => ci.uniqueKey === uniqueKey);

    if (existingIndex > -1) {
      const existing = currentItems[existingIndex];
      const newQty = existing.quantity + quantity;
      currentItems[existingIndex] = {
        ...existing,
        quantity: newQty,
        totalPrice: existing.unitPrice * newQty,
      };
    } else {
      currentItems.push({
        uniqueKey,
        item,
        quantity,
        selectedSize,
        selectedCrust,
        selectedExtras: selectedExtras || [],
        notes: noteKey || undefined,
        unitPrice,
        totalPrice: unitPrice * quantity,
      });
    }

    this.cartItems.set(currentItems);

    this.showToast(
      'تمت الإضافة للسلة! 🛒',
      `تمت إضافة ${quantity}x ${item.name} (${unitPrice * quantity} ج.م) بنجاح.`
    );
  }

  updateQuantity(uniqueKey: string, delta: number): void {
    const current = [...this.cartItems()];
    const index = current.findIndex((item) => item.uniqueKey === uniqueKey);
    if (index === -1) return;

    const item = current[index];
    const newQty = item.quantity + delta;

    if (newQty <= 0) {
      this.removeItem(uniqueKey);
    } else {
      current[index] = {
        ...item,
        quantity: newQty,
        totalPrice: item.unitPrice * newQty,
      };
      this.cartItems.set(current);
    }
  }

  removeItem(uniqueKey: string): void {
    const filtered = this.cartItems().filter((item) => item.uniqueKey !== uniqueKey);
    this.cartItems.set(filtered);
    this.showToast('تم حذف الصنف', 'تمت إزالة الصنف من سلة طلباتك.', 'bi-trash3');
  }

  clearCart(): void {
    this.cartItems.set([]);
  }

  openDrawer(): void {
    this.isDrawerOpen.set(true);
  }

  closeDrawer(): void {
    this.isDrawerOpen.set(false);
  }

  toggleDrawer(): void {
    this.isDrawerOpen.set(!this.isDrawerOpen());
  }

  openCustomizer(item: MenuItem): void {
    this.customizingItem.set(item);
  }

  openSearch(): void {
    this.isSearchOpen.set(true);
  }

  closeSearch(): void {
    this.isSearchOpen.set(false);
  }

  closeCustomizer(): void {
    this.customizingItem.set(null);
  }

  setLatestOrder(order: OrderDetails): void {
    this.latestOrder.set(order);
  }

  showToast(title: string, message: string, icon = 'bi-check-circle-fill'): void {
    if (this.toastTimeout) {
      clearTimeout(this.toastTimeout);
    }
    this.toast.set({ title, message, icon });
    this.toastTimeout = setTimeout(() => {
      this.toast.set(null);
    }, 3800);
  }

  dismissToast(): void {
    if (this.toastTimeout) clearTimeout(this.toastTimeout);
    this.toast.set(null);
  }
}
