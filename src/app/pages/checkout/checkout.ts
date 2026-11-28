import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { OrderDetails } from '../../models/food.model';

@Component({
  selector: 'app-checkout',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './checkout.html',
  styleUrl: './checkout.scss',
})
export class CheckoutComponent {
  protected readonly cartService = inject(CartService);
  private readonly router = inject(Router);

  isSubmitting = signal<boolean>(false);
  orderPlaced = signal<boolean>(false);
  confirmedOrder = signal<OrderDetails | null>(null);

  customerName = '';
  phoneNumber = '';
  governorate = 'المنوفية';
  area = 'جنزور - شارع حسيب';
  streetAddress = '';
  buildingAndApartment = '';
  notes = '';

  readonly areas = [
    'جنزور - شارع حسيب',
    'جنزور - محطة القطار والميدان',
    'جنزور - طريق شبين الكوم',
    'جنزور - مدخل البلد والقرى المجاورة',
    'منطقة شبين الكوم القريبة',
    'المناطق المجاورة لجنزور',
  ];

  placeDemoOrder(): void {
    if (!this.customerName.trim() || !this.phoneNumber.trim() || !this.streetAddress.trim()) {
      return;
    }

    this.isSubmitting.set(true);

    // Simulate realistic dispatch delay
    setTimeout(() => {
      const orderId = `EG-${Math.floor(10000 + Math.random() * 90000)}`;
      const order: OrderDetails = {
        orderId,
        customerName: this.customerName.trim(),
        phoneNumber: this.phoneNumber.trim(),
        city: this.governorate,
        area: this.area,
        streetAddress: this.streetAddress.trim(),
        buildingAndApartment: this.buildingAndApartment.trim(),
        notes: this.notes.trim() || undefined,
        paymentMethod: 'Cash on Delivery',
        items: [...this.cartService.cartItems()],
        subtotal: this.cartService.subtotal(),
        deliveryFee: this.cartService.deliveryFee(),
        total: this.cartService.total(),
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        estimatedDeliveryMinutes: 35,
      };

      this.cartService.setLatestOrder(order);
      this.confirmedOrder.set(order);
      this.cartService.clearCart();
      this.isSubmitting.set(false);
      this.orderPlaced.set(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1200);
  }

  printReceipt(): void {
    window.print();
  }

  orderAgain(): void {
    this.orderPlaced.set(false);
    this.confirmedOrder.set(null);
    this.router.navigate(['/menu']);
  }
}
