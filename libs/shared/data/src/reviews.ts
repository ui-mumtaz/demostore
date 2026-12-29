import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Review, ReviewRequest } from '@demostore/models';
import { firstValueFrom } from 'rxjs';

@Service()
export class Reviews {
  private readonly http = inject(HttpClient);

  list(productId: () => number) {
    return httpResource<Review[]>(() => `/api/products/${productId()}/reviews`);
  }

  add(productId: number, review: ReviewRequest, key: string): Promise<Review> {
    const headers = { 'Idempotency-Key': key };
    return firstValueFrom(
      this.http.post<Review>(`/api/products/${productId}/reviews`, review, { headers }),
    );
  }
}
