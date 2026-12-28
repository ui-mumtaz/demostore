import { Button } from '@demostore/ui';
import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Auth } from '../auth';
import { OrdersStore } from '@demostore/data';

@Component({
  imports: [Button, CurrencyPipe],
  selector: 'app-orders-page',
  templateUrl: './orders-page.html',
})
export class OrdersPage {
  protected readonly auth = inject(Auth);
  protected readonly store = inject(OrdersStore);
  protected readonly filters = ['all', 'new', 'packed', 'sent'] as const;

  constructor() {
    this.store.load();
  }
}
