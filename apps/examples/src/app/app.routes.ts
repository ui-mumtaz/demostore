import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'checks' },
  { path: 'checks', loadComponent: () => import('./checks').then((file) => file.Checks) },
  {
    path: 'live-stock',
    loadComponent: () => import('./live-stock').then((file) => file.LiveStock),
  },
  {
    path: 'update-bugs',
    loadComponent: () => import('./update-bugs').then((file) => file.UpdateBugs),
  },
  {
    path: 'reactive-phones',
    loadComponent: () => import('./reactive-phones').then((file) => file.ReactivePhones),
  },
  {
    path: 'classic-orders',
    loadChildren: () => import('./classic-orders/routes').then((file) => file.classicOrdersRoutes),
  },
];
