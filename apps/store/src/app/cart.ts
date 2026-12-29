import { computed, effect, Service, signal, Signal } from '@angular/core';
import { Product } from '@demostore/models';
import { readStorage, writeStorage } from './storage';

export interface CartLine {
  product: Product;
  quantity: number;
}

const DISCOUNTS: Record<string, number> = { SAVE10: 0.01 };
const STORAGE_KEY = 'demostore-cart';

function isCart(data: unknown): data is CartLine[] {
  return (
    Array.isArray(data) &&
    data.every(
      (line) => typeof line?.quantity === 'number' && typeof line?.product?.price === 'number',
    )
  );
}

@Service()
export class Cart {
  private readonly linesState = signal<CartLine[]>(readStorage(STORAGE_KEY, isCart, []));
  private readonly messageState = signal('');

  readonly lines: Signal<readonly Readonly<CartLine>[]> = this.linesState.asReadonly();
  readonly message = this.messageState.asReadonly();

  readonly count = computed(() => this.lines().reduce((sum, line) => sum + line.quantity, 0));
  readonly discountCode = signal('');

  readonly subtotal = computed(() =>
    this.lines().reduce((sum, line) => sum + line.product.price * line.quantity, 0),
  );
  readonly discount = computed(() => {
    const code = this.discountCode().trim().toUpperCase();
    return this.subtotal() * (DISCOUNTS[code] ?? 0);
  });
  readonly total = computed(() => this.subtotal() - this.discount());

  constructor() {
    effect(() => writeStorage(STORAGE_KEY, this.lines()));
  }

  add(product: Product, quantity = 1): void {
    const line = this.lines().find((item) => item.product.id === product.id);
    if (line) {
      this.setQuantity(product.id, line.quantity + quantity);
    } else {
      this.linesState.update((lines) => [...lines, { product, quantity }]);
    }
    this.messageState.set(`${product.name} added. Your total is now $${this.total().toFixed(2)}.`);
  }

  setQuantity(productId: number, quantity: number): void {
    this.linesState.update((lines) =>
      lines
        .map((line) => (line.product.id === productId ? { ...line, quantity } : line))
        .filter((line) => line.quantity > 0),
    );
  }

  clear(): void {
    this.linesState.set([]);
    this.discountCode.set('');
    this.messageState.set('');
  }
}
