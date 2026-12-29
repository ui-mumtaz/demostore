import { Component, computed, inject, input, output } from '@angular/core';
import { LiveStock } from '@demostore/data';
import { Button, Card, Price, StockBadge } from '@demostore/ui';
import { RouterLink } from '@angular/router';
import { Product } from '@demostore/models';

@Component({
  imports: [Button, Card, Price, RouterLink, StockBadge],
  selector: 'app-product-card',
  styleUrl: './product-card.css',
  templateUrl: './product-card.html',
})
export class ProductCard {
  readonly product = input.required<Product>();
  readonly add = output<Product>();
  private readonly liveStock = inject(LiveStock);
  protected readonly stock = computed(() => this.liveStock.of(this.product()));
}
