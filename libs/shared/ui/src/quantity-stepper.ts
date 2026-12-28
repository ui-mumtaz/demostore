import { Component, input, model } from '@angular/core';
import { StockPage } from '@demostore/admin-stock';

@Component({
  selector: 'app-quantity-stepper',
  styles: `
    :host {
      display: inline-flex;
      gap: 0.75rem;
      align-items: center;
    }
    button {
      width: 2.25rem;
      height: 2.25rem;
      font: inherit;
      cursor: pointer;
    }
  `,
  template: `
    <button type="button" [attr.aria-label]="'One less ' + name()" (click)="change(-1)">-</button>
    <span>{{ quantity() }}</span>
    <button type="button" [attr.aria-label]="'One more ' + name()" (click)="change(1)">+</button>
  `,
})
export class QuantityStepper {
  protected readonly stockPage = StockPage;

  readonly name = input.required<string>();
  readonly min = input(0);
  readonly quantity = model.required<number>();

  protected change(step: number): void {
    this.quantity.update((quantity) => Math.max(this.min(), quantity + step));
  }
}
