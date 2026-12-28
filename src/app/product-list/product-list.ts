import { Component, inject, signal } from '@angular/core';
import { Cart } from '../cart';
import { Catalog } from '../catalog';
import { Product } from '../product';
import { ProductCard } from '../product-card/product-card';

@Component({
  imports: [ProductCard],
  selector: 'app-product-list',
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})
export class ProductList {
  private readonly catalog = inject(Catalog);
  protected readonly cart = inject(Cart);
  protected readonly products = signal<Product[]>([]);
  protected readonly deliveryNote = signal('Checking delivery...');

  constructor() {
    setTimeout(() => {
      this.deliveryNote.set('Free delivery today');
    }, 2000);
    this.search('');
  }

  protected search(term: string): void {
    this.catalog.search(term).subscribe((products) => this.products.set(products));
  }
}
