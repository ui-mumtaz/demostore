import { IMAGE_LOADER, ImageLoaderConfig } from '@angular/common';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';
import { customerInterceptor, errorInterceptor } from './interceptors';
import { demoApi } from './online/demo-api';

export const appConfig: ApplicationConfig = {
  providers: [
    {
      provide: IMAGE_LOADER,
      useValue: ({ src, width }: ImageLoaderConfig) => `/images/${src}-${width ?? 1920}.webp`,
    },

    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withInterceptors([customerInterceptor, errorInterceptor, ...demoApi])),
    provideRouter(routes, withComponentInputBinding()),
  ],
};
