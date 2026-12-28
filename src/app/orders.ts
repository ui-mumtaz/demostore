import { Service, signal } from '@angular/core';
import { Order, OrderRequest } from './order';

@Service()
export class Orders {
  readonly list = signal<Order[]>([]);

  // Waits like a slow server. Chapter 7 replaces it with a real request.
  async place(request: OrderRequest): Promise<Order> {
    await new Promise((done) => setTimeout(done, 1500));
    const order = { ...request, id: this.list().length + 1 };
    this.list.update((orders) => [...orders, order]);
    return order;
  }
}
