import { IMAGE_LOADER, ImageLoaderConfig } from '@angular/common';
import { provideEffects } from '@ngrx/effects';
import { provideStore } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { ApplicationConfig, provideBrowserGlobalErrorListeners, isDevMode } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';
import { customerInterceptor, errorInterceptor } from './interceptors';

export const appConfig: ApplicationConfig = {
  providers: [
    {
      provide: IMAGE_LOADER,
      useValue: ({ src, width }: ImageLoaderConfig) => `/images/${src}-${width ?? 1920}.webp`,
    },
    provideStore(),
    provideEffects(),
    provideStoreDevtools({ logOnly: !isDevMode() }),
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withInterceptors([customerInterceptor, errorInterceptor])),
    provideRouter(routes, withComponentInputBinding()),
  ],
};
