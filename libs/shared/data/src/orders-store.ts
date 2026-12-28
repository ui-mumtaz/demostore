import { computed, inject } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { firstValueFrom } from 'rxjs';
import { Order, OrderStatus } from '@demostore/models';
import { Orders } from './orders';

interface OrdersState {
  orders: Order[];
  filter: OrderStatus | 'all';
  loading: boolean;
  failed: boolean;
}

const initialState: OrdersState = { orders: [], filter: 'all', loading: false, failed: false };

export const OrdersStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed(({ orders, filter }) => ({
    visibleOrders: computed(() =>
      orders().filter((order) => filter() === 'all' || order.status === filter()),
    ),
    newCount: computed(() => orders().filter((order) => order.status === 'new').length),
  })),
  withMethods((store, api = inject(Orders)) => ({
    async load(): Promise<void> {
      patchState(store, { loading: true, failed: false });
      try {
        patchState(store, { orders: await firstValueFrom(api.load()), loading: false });
      } catch {
        patchState(store, { loading: false, failed: true });
      }
    },
    showOnly(filter: OrdersState['filter']): void {
      patchState(store, { filter });
    },
    async changeStatus(id: number, status: OrderStatus): Promise<void> {
      const changed = await firstValueFrom(api.changeStatus(id, status));
      patchState(store, ({ orders }) => ({
        orders: orders.map((order) => (order.id === id ? changed : order)),
      }));
    },
  })),
);
