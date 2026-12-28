import { CurrencyPipe } from '@angular/common';
import { Component, inject, input, linkedSignal, numberAttribute } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cart } from '../cart';
import { Catalog } from '@demostore/data';
import { Wishlist } from '../wishlist';
import { QuantityStepper } from '@demostore/ui';

@Component({
  imports: [CurrencyPipe, QuantityStepper, RouterLink],
  selector: 'app-product-page',
  templateUrl: './product-page.html',
})
export class ProductPage {
  protected readonly cart = inject(Cart);
  protected readonly wishlist = inject(Wishlist);

  readonly id = input.required({ transform: numberAttribute });
  protected readonly product = inject(Catalog).find(this.id);
  protected readonly quantity = linkedSignal({ source: this.id, computation: () => 1 });
}
