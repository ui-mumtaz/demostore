import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, input, numberAttribute } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cart } from '../cart';
import { Catalog } from '../catalog';

@Component({
  imports: [CurrencyPipe, RouterLink],
  selector: 'app-product-page',
  templateUrl: './product-page.html',
})
export class ProductPage {
  private readonly catalog = inject(Catalog);
  protected readonly cart = inject(Cart);

  readonly id = input.required({ transform: numberAttribute });
  protected readonly product = computed(() => this.catalog.find(this.id()));
}
