import { httpResource } from '@angular/common/http';
import { Service } from '@angular/core';
import { Product } from './product';

@Service()
export class Catalog {
  search(term: () => string) {
    return httpResource<Product[]>(() => ({ url: '/api/products', params: { q: term() } }));
  }

  find(id: () => number) {
    return httpResource<Product>(() => `/api/products/${id()}`);
  }
}
