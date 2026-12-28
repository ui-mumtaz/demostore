import { Routes } from '@angular/router';
import { CartPage } from './cart-page/cart-page';
import { ProductList } from './product-list/product-list';
import { ProductPage } from './product-page/product-page';

export const routes: Routes = [
  { path: '', component: ProductList, title: 'DemoStore' },
  { path: 'products/:id', component: ProductPage, title: 'Product | DemoStore' },
  { path: 'cart', component: CartPage, title: 'Cart | DemoStore' },
];
