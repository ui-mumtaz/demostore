import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Product } from '@demostore/models';
import { firstValueFrom } from 'rxjs';

@Service()
export class Catalog {
  private readonly http = inject(HttpClient);

  search(term: () => string) {
    return httpResource<Product[]>(() => ({ url: '/api/products', params: { q: term() } }));
  }

  find(id: () => number) {
    return httpResource<Product>(() => `/api/products/${id()}`);
  }

  saveStock(id: number, stock: number): Promise<Product> {
    return firstValueFrom(this.http.patch<Product>(`/api/products/${id}`, { stock }));
  }
}
