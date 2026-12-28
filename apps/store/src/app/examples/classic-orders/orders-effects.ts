import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, concatMap, map, of, switchMap } from 'rxjs';
import { Orders } from '@demostore/data';
import { OrdersApiActions, OrdersPageActions } from './orders-actions';

export const loadOrders = createEffect(
  (actions = inject(Actions), api = inject(Orders)) =>
    actions.pipe(
      ofType(OrdersPageActions.opened),
      switchMap(() =>
        api.load().pipe(
          map((orders) => OrdersApiActions.ordersLoaded({ orders })),
          catchError(() => of(OrdersApiActions.requestFailed())),
        ),
      ),
    ),
  { functional: true },
);

export const changeStatus = createEffect(
  (actions = inject(Actions), api = inject(Orders)) =>
    actions.pipe(
      ofType(OrdersPageActions.statusButtonClicked),
      concatMap(({ id, status }) =>
        api.changeStatus(id, status).pipe(
          map((order) => OrdersApiActions.statusChanged({ order })),
          catchError(() => of(OrdersApiActions.requestFailed())),
        ),
      ),
    ),
  { functional: true },
);
