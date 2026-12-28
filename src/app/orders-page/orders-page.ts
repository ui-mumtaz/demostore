import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Auth } from '../auth';
import { Orders } from '../orders';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-orders-page',
  templateUrl: './orders-page.html',
})
export class OrdersPage {
  protected readonly auth = inject(Auth);
  protected readonly orders = inject(Orders);
}
