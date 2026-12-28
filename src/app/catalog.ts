import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from './product';
import { PRODUCTS } from './products';

@Service()
export class Catalog {
  private readonly http = inject(HttpClient);

  search(term: string): Observable<Product[]> {
    return this.http.get<Product[]>('/api/products', { params: { q: term } });
  }

  find(id: number): Product | undefined {
    return PRODUCTS.find((product) => product.id === id);
  }
}
