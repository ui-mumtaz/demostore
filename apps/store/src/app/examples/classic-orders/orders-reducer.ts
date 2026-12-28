import { createFeature, createReducer, on } from '@ngrx/store';
import { Order } from '@demostore/models';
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
    on(OrdersApiActions.statusChanged, (state, { order }) => ({
      ...state,
      orders: state.orders.map((item) => (item.id === order.id ? order : item)),
    })),
    on(OrdersApiActions.requestFailed, (state) => ({ ...state, failed: true })),
  ),
});
