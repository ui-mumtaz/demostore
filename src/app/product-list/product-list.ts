import { Component, signal } from '@angular/core';
import { ProductCard } from '../product-card/product-card';
import { PRODUCTS } from '../products';

@Component({
  imports: [ProductCard],
  selector: 'app-product-list',
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})
export class ProductList {
  protected readonly cartCount = signal(0);

  protected readonly products = PRODUCTS;
  protected readonly deliveryNote = signal('Checking delivery...');

  constructor() {
    setTimeout(() => {
      this.deliveryNote.set('Free delivery today');
    }, 2000);
  }

  protected addToCart(): void {
    this.cartCount.update((count) => count + 1);
  }
}
