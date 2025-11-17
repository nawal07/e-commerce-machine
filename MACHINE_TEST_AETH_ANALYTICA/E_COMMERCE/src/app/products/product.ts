import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ProductService {
  api = 'https://dummyjson.com/products';

  products = signal<any[]>([]);
  loading = signal<boolean>(false);

  constructor(private http: HttpClient) {}

  getProducts() {
    this.loading.set(true);
    this.http.get<any>(this.api).subscribe(res => {
      this.products.set(res.products);
      this.loading.set(false);
    });
  }

  getProduct(id: number) {
    return this.http.get<any>(`${this.api}/${id}`);
  }

  searchProducts(query: string) {
    return this.http.get<any>(`${this.api}/search?q=${query}`);
  }
}
