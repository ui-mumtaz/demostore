import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { Auth } from './auth';

// Adds the customer name to every request.
export const customerInterceptor: HttpInterceptorFn = (request, next) => {
  const name = inject(Auth).userName();
  return next(name ? request.clone({ setHeaders: { 'X-Customer': name } }) : request);
};

// Writes every failed request to one place.
export const errorInterceptor: HttpInterceptorFn = (request, next) =>
  next(request).pipe(
    catchError((error: HttpErrorResponse) => {
      console.error(`${request.method} ${request.url} failed with status ${error.status}`);
      return throwError(() => error);
    }),
  );
