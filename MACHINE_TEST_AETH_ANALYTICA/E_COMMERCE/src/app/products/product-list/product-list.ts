import { Component, OnInit } from '@angular/core';
import { ProductService } from '../product';
import { RouterModule } from '@angular/router';
import { CartService } from '../../cart';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.html',
  imports:[RouterModule ],
  styleUrl: './product-list.css' 
})
export class ProductListComponent implements OnInit {
  constructor(public ps: ProductService,private cart: CartService) {}

  ngOnInit() {
    this.ps.getProducts();
  }

  search(event: any) {
    const q = event.target.value;
    if (q.trim().length === 0) {
      this.ps.getProducts();
      return;
    }

    this.ps.searchProducts(q).subscribe(res => {
      this.ps.products.set(res.products);
    });
  }

  addToCart(p: any) {
  this.cart.addToCart(p);
}

}
