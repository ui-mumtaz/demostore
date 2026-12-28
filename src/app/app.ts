import { Component, inject } from '@angular/core';
import { Cart } from './cart';
import { ProductList } from './product-list/product-list';

@Component({
  imports: [ProductList],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly cart = inject(Cart);
}
