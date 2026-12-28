import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { Order, OrderRequest } from './order';

@Service()
export class Orders {
  private readonly http = inject(HttpClient);
  readonly list = httpResource<Order[]>(() => '/api/orders');

  async place(request: OrderRequest, orderKey: string): Promise<Order> {
    const order = await firstValueFrom(
      this.http.post<Order>('/api/orders', request, { headers: { 'Idempotency-Key': orderKey } }),
    );
    this.list.reload();
    return order;
  }
}
