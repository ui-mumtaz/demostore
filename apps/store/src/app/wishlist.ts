import { computed, effect, Service, signal } from '@angular/core';
import { Product } from '@demostore/models';
import { readStorage, writeStorage } from './storage';

const STORAGE_KEY = 'demostore-wishlist';

function isIdList(data: unknown): data is number[] {
  return Array.isArray(data) && data.every((id) => typeof id === 'number');
}

@Service()
export class Wishlist {
  private readonly idsState = signal<number[]>(readStorage(STORAGE_KEY, isIdList, []));

  readonly ids = this.idsState.asReadonly();
  readonly count = computed(() => this.ids().length);

  constructor() {
    effect(() => writeStorage(STORAGE_KEY, this.ids()));
  }

  has(product: Product): boolean {
    return this.ids().includes(product.id);
  }

  toggle(product: Product): void {
    this.idsState.update((ids) =>
      ids.includes(product.id) ? ids.filter((id) => id !== product.id) : [...ids, product.id],
    );
  }
}
