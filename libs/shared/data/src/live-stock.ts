import { DestroyRef, inject, Service, signal } from '@angular/core';
import { Product } from '@demostore/models';

@Service()
export class LiveStock {
  private readonly numbers = signal<Record<number, number>>({});

  constructor() {
    const connection = new EventSource('/api/stock-changes');
    connection.onmessage = (event) => {
      this.numbers.update((numbers) => ({ ...numbers, ...JSON.parse(event.data) }));
    };
    inject(DestroyRef).onDestroy(() => connection.close());
  }

  of(product: Product): number {
    return this.numbers()[product.id] ?? product.stock;
  }
}
