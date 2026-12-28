import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('@demostore/admin-stock').then((file) => file.StockPage),
    title: 'Stock | DemoStore Admin',
  },
  {
    path: 'orders',
    loadComponent: () => import('./orders-page/orders-page').then((file) => file.OrdersPage),
    title: 'Orders | DemoStore Admin',
  },
];
