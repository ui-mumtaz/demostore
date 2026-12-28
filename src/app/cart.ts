import { Service, signal } from '@angular/core';
import { Product } from './product';

@Service()
export class Cart {
  readonly items = signal<Product[]>([]);

  add(product: Product): void {
    this.items.update((items) => [...items, product]);
  }
}
