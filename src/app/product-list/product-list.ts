import { Component, signal } from '@angular/core';
import { Product } from '../product';

@Component({
  imports: [],
  selector: 'app-product-list',
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})
export class ProductList {
  protected readonly cartCount = signal(0);

  protected readonly product: Product = {
    id: 1,
    name: 'Canvas Backpack',
    price: 49,
    image: 'images/backpack.svg',
    stock: 8,
  };

  protected addToCart(): void {
    this.cartCount.update((count) => count + 1);
  }
}
