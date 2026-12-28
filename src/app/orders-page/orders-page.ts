import { Component, inject } from '@angular/core';
import { Auth } from '../auth';

@Component({
  selector: 'app-orders-page',
  templateUrl: './orders-page.html',
})
export class OrdersPage {
  protected readonly auth = inject(Auth);
}
