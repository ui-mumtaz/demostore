import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cart } from '../cart';

@Component({
  imports: [CurrencyPipe, RouterLink],
  providers: [Cart],
  selector: 'app-cart-page',
  templateUrl: './cart-page.html',
})
export class CartPage {
  protected readonly cart = inject(Cart);
}
