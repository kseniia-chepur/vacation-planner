import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { catchError, throwError } from 'rxjs';
import { ERROR_MESSAGES } from '../constants';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const snackBar = inject(MatSnackBar);
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      const isUnavailable = error.status === 0;

      const message = isUnavailable
        ? ERROR_MESSAGES.SERVER_UNAVAILABLE
        : error.error?.message || ERROR_MESSAGES.GENERIC_ERROR;

      snackBar.open(message, 'Close', { duration: 5000 });

      return throwError(() => error);
    }),
  );
};
