import { CurrencyPipe } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-price',
  styles: ':host { font-weight: 600; font-variant-numeric: tabular-nums; }',
  template: '{{ amount() | currency }}',
})
export class Price {
  readonly amount = input.required<number>();
}
