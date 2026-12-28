import { Routes } from '@angular/router';
import { provideEffects } from '@ngrx/effects';
import { provideState } from '@ngrx/store';
import { ClassicOrders } from './classic-orders';
import * as ordersEffects from './orders-effects';
import { ordersFeature } from './orders-reducer';

// The store itself lives in app.config.ts. This page adds only its own part.
export const classicOrdersRoutes: Routes = [
  {
    path: '',
    component: ClassicOrders,
    title: 'Classic Store | DemoStore',
    providers: [provideState(ordersFeature), provideEffects(ordersEffects)],
  },
];
