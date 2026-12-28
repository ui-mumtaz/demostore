import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  debounceTime,
  distinctUntilChanged,
  filter,
  map,
  switchMap,
  startWith,
  Subject,
} from 'rxjs';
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
  protected readonly terms = new Subject<string>();
  protected readonly products = signal<Product[]>([]);
  protected readonly loaded = signal(false);
  protected readonly deliveryNote = signal('Checking delivery...');

  constructor() {
    setTimeout(() => {
      this.deliveryNote.set('Free delivery today');
    }, 2000);

    this.terms
      .pipe(
        map((text) => text.trim().toLowerCase()),
        filter((term) => term.length !== 1),
        debounceTime(300),
        startWith(''),
        distinctUntilChanged(),
        switchMap((term) => this.catalog.search(term)),
        takeUntilDestroyed(),
      )
      .subscribe((products) => {
        this.products.set(products);
        this.loaded.set(true);
      });
  }

  protected clearSearch(box: HTMLInputElement): void {
    box.value = '';
    box.focus();
    this.terms.next('');
  }
}
