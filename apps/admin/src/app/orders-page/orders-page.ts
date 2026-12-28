import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { OrdersStore } from '@demostore/data';

@Component({
  imports: [CurrencyPipe],
  selector: 'admin-orders-page',
  templateUrl: './orders-page.html',
})
export class OrdersPage {
  protected readonly store = inject(OrdersStore);
  protected readonly filters = ['all', 'new', 'packed', 'sent'] as const;

  constructor() {
    this.store.load();
  }
}
