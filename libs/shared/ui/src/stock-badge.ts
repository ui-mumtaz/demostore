import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-stock-badge',
  styles: `
    :host {
      font-weight: 600;
      color: var(--color-text-soft);
    }
    :host(.low) {
      color: var(--color-danger);
    }
  `,
  host: { '[class.low]': 'stock() <= 5' },
  template: '{{ text() }}',
})
export class StockBadge {
  readonly stock = input.required<number>();
  protected readonly text = computed(() => {
    const stock = this.stock();
    if (stock === 0) {
      return 'Out of stock';
    }
    return stock <= 5 ? `Only ${stock} left` : `${stock} in stock`;
  });
}
