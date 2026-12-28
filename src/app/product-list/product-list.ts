import { CurrencyPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { PRODUCTS } from '../products';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-product-list',
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})
export class ProductList {
  protected readonly cartCount = signal(0);

  protected readonly products = PRODUCTS;

  protected addToCart(): void {
    this.cartCount.update((count) => count + 1);
  }
}
