import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { OrderStatus } from '@demostore/models';
import { OrdersPageActions } from './orders-actions';
import { ordersFeature } from './orders-reducer';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-classic-orders',
  templateUrl: './classic-orders.html',
})
export class ClassicOrders {
  private readonly store = inject(Store);
  protected readonly orders = this.store.selectSignal(ordersFeature.selectOrders);
  protected readonly failed = this.store.selectSignal(ordersFeature.selectFailed);

  constructor() {
    this.store.dispatch(OrdersPageActions.opened());
  }

  protected changeStatus(id: number, status: OrderStatus): void {
    this.store.dispatch(OrdersPageActions.statusButtonClicked({ id, status }));
  }
}
