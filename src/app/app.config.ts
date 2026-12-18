import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideFormConfig } from '@core/providers/forms';
import { AuthInterceptor, ErrorInterceptor, URLInterceptor } from '@core/http/interceptors';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    // provideFormConfig()
    provideHttpClient(withInterceptors([URLInterceptor, AuthInterceptor, ErrorInterceptor])),
  ],
};
