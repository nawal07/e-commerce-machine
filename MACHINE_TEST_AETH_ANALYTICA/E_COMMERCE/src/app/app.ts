import { Component, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CartService } from './cart';
import { Auth } from './auth/auth';

@Component({
  selector: 'app-root',
  imports: [RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {

  constructor(public cart: CartService, public auth: Auth) {}

  protected readonly title = signal('E_COMMERCE');
}
