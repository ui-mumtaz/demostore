import { Component, computed, inject, input, linkedSignal, numberAttribute } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cart } from '../cart';
import { Catalog, LiveStock } from '@demostore/data';
import { Wishlist } from '../wishlist';
import { ProductReviews } from '../product-reviews/product-reviews';
import { Button, QuantityStepper, Price, StockBadge } from '@demostore/ui';

@Component({
  imports: [Button, Price, ProductReviews, QuantityStepper, RouterLink, StockBadge],
  selector: 'app-product-page',
  templateUrl: './product-page.html',
})
export class ProductPage {
  protected readonly cart = inject(Cart);
  protected readonly wishlist = inject(Wishlist);

  readonly id = input.required({ transform: numberAttribute });
  protected readonly product = inject(Catalog).find(this.id);
  private readonly liveStock = inject(LiveStock);
  protected readonly stock = computed(() =>
    this.product.hasValue() ? this.liveStock.of(this.product.value()) : 0,
  );
  protected readonly quantity = linkedSignal({ source: this.id, computation: () => 1 });
}
