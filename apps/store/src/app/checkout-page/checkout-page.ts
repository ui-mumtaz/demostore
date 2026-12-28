import { Button } from '@demostore/ui';
import { Component, inject, signal } from '@angular/core';
import {
  applyEach,
  form,
  FormField,
  FormRoot,
  pattern,
  required,
  validate,
} from '@angular/forms/signals';
import { Cart } from '../cart';
import { FieldErrors } from '../field-errors/field-errors';
import { Order, OrderRequest } from '@demostore/models';
import { Orders } from '@demostore/data';

@Component({
  imports: [Button, FieldErrors, FormField, FormRoot],
  selector: 'app-checkout-page',
  templateUrl: './checkout-page.html',
})
export class CheckoutPage {
  private readonly cart = inject(Cart);
  private readonly orders = inject(Orders);
  private readonly orderKey = crypto.randomUUID();
  protected readonly sendFailed = signal(false);
  protected readonly placedOrder = signal<Order | null>(null);

  protected readonly model = signal({
    name: '',
    delivery: 'home',
    address: '',
    postcode: '',
    phones: [{ number: '' }],
  });

  protected readonly checkout = form(
    this.model,
    (path) => {
      required(path.name, { message: 'Please enter your name.' });
      required(path.address, { message: 'Please enter your address.' });
      required(path.postcode, {
        message: 'Please enter your postcode.',
        when: ({ valueOf }) => valueOf(path.delivery) === 'home',
      });
      applyEach(path.phones, (phone) => {
        required(phone.number, { message: 'Please enter a phone number.' });
        pattern(phone.number, /^\+?[0-9 ]{7,15}$/, { message: 'Use 7 to 15 numbers.' });
      });
      validate(path.phones, ({ value }) => {
        const numbers = value().map((phone) => phone.number.replaceAll(' ', ''));
        const hasDouble = new Set(numbers).size < numbers.length;
        return hasDouble ? { kind: 'double', message: 'Each number must be different.' } : null;
      });
    },
    {
      submission: {
        action: async () => {
          this.sendFailed.set(false);
          try {
            const order = await this.orders.place(this.createRequest(), this.orderKey);
            this.placedOrder.set(order);
            this.cart.clear();
          } catch {
            this.sendFailed.set(true);
          }
        },
        onInvalid: (field) => {
          field().errorSummary()[0]?.fieldTree().focusBoundControl();
        },
      },
    },
  );

  private createRequest(): OrderRequest {
    const { name, address, phones } = this.model();
    return {
      customer: name,
      address,
      phones: phones.map((phone) => phone.number),
      total: this.cart.total(),
    };
  }

  protected addPhone(): void {
    this.checkout.phones().value.update((phones) => [...phones, { number: '' }]);
  }

  protected removePhone(index: number): void {
    this.checkout.phones().value.update((phones) => phones.filter((_, i) => i !== index));
  }
}
