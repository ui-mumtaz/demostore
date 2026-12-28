import { PopularChart } from '../popular-chart/popular-chart';
import { NgOptimizedImage } from '@angular/common';
import { Button } from '@demostore/ui';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged, filter, map, Subject } from 'rxjs';
import { Cart } from '../cart';
import { Catalog } from '@demostore/data';
import { ProductCard } from '../product-card/product-card';

@Component({
  imports: [PopularChart, NgOptimizedImage, Button, ProductCard],
  selector: 'app-product-list',
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})
export class ProductList {
  protected readonly cart = inject(Cart);
  protected readonly terms = new Subject<string>();
  private readonly term = toSignal(
    this.terms.pipe(
      map((text) => text.trim().toLowerCase()),
      filter((term) => term.length !== 1),
      debounceTime(300),
      distinctUntilChanged(),
    ),
    { initialValue: '' },
  );
  protected readonly products = inject(Catalog).search(this.term);

  protected clearSearch(box: HTMLInputElement): void {
    box.value = '';
    box.focus();
    this.terms.next('');
  }
}
