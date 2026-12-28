import { createFeature, createReducer, on } from '@ngrx/store';
import { Order } from '../../order';
import { OrdersApiActions, OrdersPageActions } from './orders-actions';

interface OrdersState {
  orders: Order[];
  failed: boolean;
}

const initialState: OrdersState = { orders: [], failed: false };

export const ordersFeature = createFeature({
  name: 'orders',
  reducer: createReducer(
    initialState,
    on(OrdersPageActions.opened, (state) => ({ ...state, failed: false })),
    on(OrdersApiActions.ordersLoaded, (state, { orders }) => ({ ...state, orders })),
    on(OrdersApiActions.statusChanged, (state, { order }) => {
      const changed = state.orders.find((item) => item.id === order.id);
      if (changed) {
        changed.status = order.status;
      }
      return state;
    }),
    on(OrdersApiActions.requestFailed, (state) => ({ ...state, failed: true })),
  ),
});
