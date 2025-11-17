import { Component } from '@angular/core';
import { CartService } from '../cart';

@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  constructor(public cart: CartService) {}

  remove(id: number) {
    this.cart.removeFromCart(id);
  }
}
