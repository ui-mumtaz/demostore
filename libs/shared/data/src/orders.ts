import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { firstValueFrom, Observable } from 'rxjs';
import { Order, OrderRequest, OrderStatus } from '@demostore/models';

@Service()
export class Orders {
  private readonly http = inject(HttpClient);

  load(): Observable<Order[]> {
    return this.http.get<Order[]>('/api/orders');
  }

  place(request: OrderRequest, orderKey: string): Promise<Order> {
    const headers = { 'Idempotency-Key': orderKey };
    return firstValueFrom(this.http.post<Order>('/api/orders', request, { headers }));
  }

  changeStatus(id: number, status: OrderStatus): Observable<Order> {
    return this.http.patch<Order>(`/api/orders/${id}`, { status });
  }
}
