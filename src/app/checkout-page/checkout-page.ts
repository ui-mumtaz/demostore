import { Component, inject, signal } from '@angular/core';
import { form, FormField, FormRoot } from '@angular/forms/signals';
import { Cart } from '../cart';
import { Order } from '../order';
import { Orders } from '../orders';

@Component({
  imports: [FormField, FormRoot],
  selector: 'app-checkout-page',
  templateUrl: './checkout-page.html',
})
export class CheckoutPage {
  private readonly cart = inject(Cart);
  private readonly orders = inject(Orders);
  protected readonly placedOrder = signal<Order | null>(null);

  protected readonly model = signal({
    name: '',
    delivery: 'home',
    address: '',
    postcode: '',
  });

  protected readonly checkout = form(this.model);
}
