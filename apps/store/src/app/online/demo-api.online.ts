import { HttpErrorResponse, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { createShopApi } from '@demostore/demo-api';
import { PRODUCTS } from '@demostore/demo-products';
import { delay, of, switchMap, throwError, timer } from 'rxjs';

const handle = createShopApi(structuredClone(PRODUCTS));

// The online demo has no server. The same rules answer inside the browser.
const answerInBrowser: HttpInterceptorFn = (request, next) => {
  if (!request.url.startsWith('/api')) {
    return next(request);
  }
  const answer = handle({
    method: request.method,
    path: request.url,
    query: new URLSearchParams(request.params.toString()),
    body: request.body,
    orderKey: request.headers.get('Idempotency-Key') ?? undefined,
  });
  const body = structuredClone(answer.body);
  if (answer.status >= 400) {
    const error = new HttpErrorResponse({ status: answer.status, url: request.url, error: body });
    return timer(answer.delay).pipe(switchMap(() => throwError(() => error)));
  }
  return of(new HttpResponse({ status: answer.status, url: request.url, body })).pipe(
    delay(answer.delay),
  );
};

export const demoApi: HttpInterceptorFn[] = [answerInBrowser];
