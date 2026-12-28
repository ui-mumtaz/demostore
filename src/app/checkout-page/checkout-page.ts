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
import { Order } from '../order';
import { Orders } from '../orders';

@Component({
  imports: [FieldErrors, FormField, FormRoot],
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
    phones: [{ number: '' }],
  });

  protected readonly checkout = form(this.model, (path) => {
    required(path.name, { message: 'Please enter your name.' });
    required(path.address, { message: 'Please enter your address.' });
    required(path.postcode, { message: 'Please enter your postcode.' });
    applyEach(path.phones, (phone) => {
      required(phone.number, { message: 'Please enter a phone number.' });
      pattern(phone.number, /^\+?[0-9 ]{7,15}$/, { message: 'Use 7 to 15 numbers.' });
    });
    validate(path.phones, ({ value }) => {
      const numbers = value().map((phone) => phone.number.replaceAll(' ', ''));
      const hasDouble = new Set(numbers).size < numbers.length;
      return hasDouble ? { kind: 'double', message: 'Each number must be different.' } : null;
    });
  });

  protected addPhone(): void {
    this.checkout.phones().value.update((phones) => [...phones, { number: '' }]);
  }

  protected removePhone(index: number): void {
    this.checkout.phones().value.update((phones) => phones.filter((_, i) => i !== index));
  }
}
