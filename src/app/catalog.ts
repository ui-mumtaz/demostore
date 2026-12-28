import { Service } from '@angular/core';
import { Product } from './product';
import { PRODUCTS } from './products';

@Service()
export class Catalog {
  readonly products: Product[] = PRODUCTS;

  find(id: number): Product | undefined {
    return this.products.find((product) => product.id === id);
  }
}
