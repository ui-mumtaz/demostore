import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged, filter, map, Subject } from 'rxjs';
import { Cart } from '../cart';
import { Catalog } from '../catalog';
import { ProductCard } from '../product-card/product-card';

@Component({
  imports: [ProductCard],
  selector: 'app-product-list',
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})
export class ProductList {
  protected readonly cart = inject(Cart);
  protected readonly terms = new Subject<string>();
  protected readonly term = signal('');
  protected readonly products = inject(Catalog).search(this.term);

  constructor() {
    this.terms
      .pipe(
        map((text) => text.trim().toLowerCase()),
        filter((term) => term.length !== 1),
        debounceTime(300),
        distinctUntilChanged(),
        takeUntilDestroyed(),
      )
      .subscribe((term) => this.term.set(term));
  }

  protected clearSearch(box: HTMLInputElement): void {
    box.value = '';
    box.focus();
    this.terms.next('');
  }
}
