// HttpClient.handler = IntA
// IntA.next = IntB
// IntB.next = IntC
// ...
// IntN.next = HttpHandler

import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Auth } from '@core/api/deals-api';

const API_URL = 'http://localhost:3000/api';

export const URLInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.url.match(/^https?:/)) return next(req);

  return next(
    req.clone({
      url: API_URL + req.url,
    }),
  );
};

export const AuthInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.headers.has('Authorization')) return next(req);

  const auth = inject(Auth);

  return next(
    req.clone({
      //   setHeaders: auth.getAuthHeaders(),
    }),
  ).pipe(
    // error = 401 -> refresh token -> switchMap -> retry
  )
};

import { MatSnackBar } from '@angular/material/snack-bar';
import { catchError, pipe, retry, timeout, timer } from 'rxjs';
import { Router } from '@angular/router';

export const ErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const notifications = inject(MatSnackBar);

  return next(req).pipe(
    httpErrorHandler(),
    catchError((error) => {
      notifications.open(error.message, 'Dismiss', {
        horizontalPosition: 'right',
        verticalPosition: 'top',
      });

      // return new Observable()
      // return EMPTY
      throw error;
    }),
  );
};

export const httpErrorHandler = <T>() => {
  // `inject()` function must be called from an injection context such as a constructor, a factory function, a field initializer, or a function used with `runInInjectionContext`. Find more at https://v22.angular.dev/errors/NG0203
  const router = inject(Router);

  return pipe(
    retry<T>({
      count: 3,
      delay(error, retryCount) {
        if (!(error instanceof HttpErrorResponse)) throw error;
        if (!RETRYABLE_HTTP_CODES.includes(error.status)) throw error;

        // y = 500 * x^2 + r*200
        return timer(500 * retryCount ** 2 + Math.random() * 200); // Exponential Backoff + Jitter
      },
    }),
    timeout(5_000),
    catchError((error) => {
      if (!(error instanceof HttpErrorResponse)) throw new Error('Unexpected Error');

      if (error.status == 401) {
        router.navigateByUrl('/login');
      }

      const message = error.error.error?.message ?? 'Unexpected Server Error';

      throw new Error(message);
    }),
  );
};

const RETRYABLE_HTTP_CODES = [
  0, // No response
  408, // Request Timeout
  429, // Too Many Requests
  500, // Internal Server Error
  502, // Bad Gateway
  503, // Service Unavailable
  504, // Gateway Timeout
];
