import { AdminOffline } from './admin-offline/admin-offline';
import { loadRemoteModule } from '@angular-architects/native-federation';
import { Routes } from '@angular/router';
import { loginGuard } from './login-guard';
import { ProductList } from './product-list/product-list';

export const routes: Routes = [
  { path: '', component: ProductList, title: 'DemoStore' },
  {
    path: 'products/:id',
    loadComponent: () => import('./product-page/product-page').then((file) => file.ProductPage),
    title: 'Product | DemoStore',
  },
  {
    path: 'cart',
    loadComponent: () => import('./cart-page/cart-page').then((file) => file.CartPage),
    title: 'Cart | DemoStore',
  },
  {
    path: 'checkout',
    loadComponent: () => import('./checkout-page/checkout-page').then((file) => file.CheckoutPage),
    title: 'Checkout | DemoStore',
  },
  {
    path: 'login',
    loadComponent: () => import('./login-page/login-page').then((file) => file.LoginPage),
    title: 'Log in | DemoStore',
  },
  {
    path: 'orders',
    canActivate: [loginGuard],
    loadComponent: () => import('./orders-page/orders-page').then((file) => file.OrdersPage),
    title: 'Orders | DemoStore',
  },
  {
    path: 'examples/reactive-phones',
    loadComponent: () => import('./examples/reactive-phones').then((file) => file.ReactivePhones),
    title: 'Reactive Forms | DemoStore',
  },
  {
    path: 'examples/checks',
    loadComponent: () => import('./examples/checks').then((file) => file.Checks),
    title: 'Checks | DemoStore',
  },
  {
    path: 'examples/live-stock',
    loadComponent: () => import('./examples/live-stock').then((file) => file.LiveStock),
    title: 'Live stock | DemoStore',
  },
  {
    path: 'examples/update-bugs',
    loadComponent: () => import('./examples/update-bugs').then((file) => file.UpdateBugs),
    title: 'Update bugs | DemoStore',
  },
  {
    path: 'examples/classic-orders',
    loadChildren: () =>
      import('./examples/classic-orders/routes').then((file) => file.classicOrdersRoutes),
  },
  {
    path: 'admin',
    loadChildren: () =>
      loadRemoteModule('admin', './routes')
        .then((file) => file.routes)
        .catch(() => [{ path: '**', component: AdminOffline }]),
  },
  {
    path: '**',
    loadComponent: () => import('./not-found/not-found').then((file) => file.NotFound),
    title: 'Page not found | DemoStore',
  },
];
