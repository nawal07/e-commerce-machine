import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { authGuard } from './auth/auth-guard';
import { ProductListComponent } from './products/product-list/product-list';
import { ProductDetailComponent } from './products/product-detail/product-detail';
import { Cart } from './cart/cart';

export const routes: Routes = [
    {path: 'login' , component: Login},
    {
    path: 'products',
    canActivate: [authGuard],
    children: [
      { path: '', component: ProductListComponent },
      { path: ':id', component: ProductDetailComponent }
    ]
  },
  { path: 'cart', component: Cart },
  { path: '', redirectTo: 'products', pathMatch: 'full' },
];
