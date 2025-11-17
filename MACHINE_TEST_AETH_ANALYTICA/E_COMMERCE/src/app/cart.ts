import { Injectable, signal } from '@angular/core';

export interface CartItem {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {

  cart = signal<CartItem[]>([]);

  addToCart(product: any) {
    const items = this.cart();

    const existing = items.find(i => i.id === product.id);

    if (existing) {
      existing.quantity++;
      this.cart.set([...items]);
    } else {
      this.cart.set([
        ...items,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          thumbnail: product.thumbnail,
          quantity: 1
        }
      ]);
    }
  }

  removeFromCart(id: number) {
    this.cart.set(this.cart().filter(item => item.id !== id));
  }

  clearCart() {
    this.cart.set([]);
  }

  totalPrice() {
    return this.cart().reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  totalCount() {
    return this.cart().reduce((sum, item) => sum + item.quantity, 0);
  }
}
