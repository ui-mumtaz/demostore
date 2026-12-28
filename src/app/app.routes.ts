import { Routes } from '@angular/router';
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
];
