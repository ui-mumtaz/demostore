import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Order, OrderStatus } from '@demostore/models';

export const OrdersPageActions = createActionGroup({
  source: 'Orders Page',
  events: {
    Opened: emptyProps(),
    'Status Button Clicked': props<{ id: number; status: OrderStatus }>(),
  },
});

export const OrdersApiActions = createActionGroup({
  source: 'Orders API',
  events: {
    'Orders Loaded': props<{ orders: Order[] }>(),
    'Status Changed': props<{ order: Order }>(),
    'Request Failed': emptyProps(),
  },
});
