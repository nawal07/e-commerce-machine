import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ProductService } from '../product';
import { CartService } from '../../cart';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.html',
  imports: [RouterModule],
  styleUrl: './product-detail.css' 
})
export class ProductDetailComponent implements OnInit {
  product: any;

  constructor(private route: ActivatedRoute, private ps: ProductService, private cart: CartService) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.ps.getProduct(id).subscribe((res: any) => {
      this.product = res;
    });
  }

  addToCart(product: any) {
  this.cart.addToCart(product);
}
}
