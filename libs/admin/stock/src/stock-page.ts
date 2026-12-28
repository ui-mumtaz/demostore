import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { Catalog } from '@demostore/data';
import { Product } from '@demostore/models';

@Component({
  imports: [CurrencyPipe],
  selector: 'admin-stock-page',
  templateUrl: './stock-page.html',
})
export class StockPage {
  private readonly catalog = inject(Catalog);
  protected readonly products = this.catalog.search(() => '');
  protected readonly message = signal('');

  protected async save(product: Product, stock: number): Promise<void> {
    await this.catalog.saveStock(product.id, stock);
    this.message.set(`${product.name}: ${stock} left`);
    this.products.reload();
  }
}
