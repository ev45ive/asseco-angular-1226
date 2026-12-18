// HttpClient.handler = IntA
// IntA.next = IntB
// IntB.next = IntC
// ...
// IntN.next = HttpHandler

import { HttpInterceptorFn } from '@angular/common/http';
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
      setHeaders: auth.getAuthHeaders(),
    }),
  );
};

import { MatSnackBar } from '@angular/material/snack-bar';
import { catchError } from 'rxjs';

export const ErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const notifications = inject(MatSnackBar);

  return next(req).pipe(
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
