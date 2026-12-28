import { CurrencyPipe } from '@angular/common';
import { Component, inject, input, linkedSignal, numberAttribute } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cart } from '../cart';
import { Catalog } from '../catalog';
import { Product } from '../product';
import { QuantityStepper } from '../quantity-stepper/quantity-stepper';

@Component({
  imports: [CurrencyPipe, QuantityStepper, RouterLink],
  selector: 'app-product-page',
  templateUrl: './product-page.html',
})
export class ProductPage {
  protected readonly cart = inject(Cart);

  readonly id = input.required({ transform: numberAttribute });
  protected readonly product = inject(Catalog).find(this.id);
  protected readonly quantity = linkedSignal({ source: this.id, computation: () => 1 });

  protected addToCart(product: Product): void {
    const line = this.cart.lines().find((item) => item.product.id === product.id);
    if (line) {
      line.quantity = line.quantity + this.quantity();
    } else {
      this.cart.add(product, this.quantity());
    }
  }
}
