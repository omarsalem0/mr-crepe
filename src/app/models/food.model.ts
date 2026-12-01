export interface MenuItem {
  id: string;
  name: string;
  arabicName?: string;
  description: string;
  price: number; // Base price (for pizza: small, for crepe: normal)
  category: 'offers' | 'pizza' | 'chicken-crepe' | 'meat-crepe' | 'mix-crepe' | 'new-mix' | 'breakfast' | 'waffle' | 'sides';
  categoryLabel: string;
  imageUrl: string;
  badge?: string;
  isPopular?: boolean;
  isNew?: boolean;
  isSpicy?: boolean;
  rating?: number;
  reviewCount?: number;
  prepTime?: string;
  calories?: string;
  sizes?: { name: string; price: number; label: string }[];
  crustOptions?: string[];
  availableExtras?: { name: string; price: number }[];
}

export interface CartItem {
  uniqueKey: string;
  item: MenuItem;
  quantity: number;
  selectedSize?: string;
  selectedCrust?: string;
  selectedExtras?: { name: string; price: number }[];
  notes?: string;
  unitPrice: number;
  totalPrice: number;
}

export interface OrderDetails {
  orderId: string;
  customerName: string;
  phoneNumber: string;
  city: string;
  area: string;
  streetAddress: string;
  buildingAndApartment: string;
  notes?: string;
  paymentMethod: 'Cash on Delivery';
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  createdAt: string;
  estimatedDeliveryMinutes: number;
}
