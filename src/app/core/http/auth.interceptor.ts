import {
  HttpErrorResponse,
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, finalize, Observable, throwError } from 'rxjs';
import notify from 'devextreme/ui/notify';
import { AuthService } from '../auth/auth.service';
import { ConfigService } from '../config/config.service';
import { InactivityService } from '../../services/inactivity.service';

@Injectable({ providedIn: 'root' })
export class AuthInterceptor implements HttpInterceptor {
  private activeRequests = 0;

  constructor(
    private authService: AuthService,
    private config: ConfigService,
    private inactivityService: InactivityService,
    private router: Router,
  ) {}

  intercept(
    request: HttpRequest<unknown>,
    next: HttpHandler,
  ): Observable<HttpEvent<unknown>> {
    const token = this.authService.isAuthenticated
      ? sessionStorage.getItem('AuthToken')
      : null;
    const apiRequest = this.isApiRequest(request.url);
    const outgoingRequest =
      token && apiRequest && !request.headers.has('Authorization')
        ? request.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
        : request;

    this.activeRequests++;
    this.inactivityService.setApiInProgress(true);

    return next.handle(outgoingRequest).pipe(
      catchError((error: unknown) => {
        this.handleHttpError(error);
        return throwError(() => error);
      }),
      finalize(() => {
        this.activeRequests--;
        if (this.activeRequests === 0) {
          this.inactivityService.setApiInProgress(false);
        }
      }),
    );
  }

  private isApiRequest(url: string): boolean {
    try {
      const apiOrigin = new URL(this.config.apiBaseUrl, window.location.origin).origin;
      const requestOrigin = new URL(url, window.location.origin).origin;
      return apiOrigin === requestOrigin;
    } catch {
      return false;
    }
  }

  private handleHttpError(error: unknown): void {
    if (!(error instanceof HttpErrorResponse)) return;

    if (error.status === 401 && this.authService.isAuthenticated) {
      this.authService.clearSession();
      if (this.router.url !== '/auth/login') {
        void this.router.navigate(['/auth/login']);
      }
    } else if (error.status === 403) {
      notify(
        {
          message: 'You do not have permission to perform this action.',
          position: { at: 'top right', my: 'top right' },
          displayTime: 4000,
        },
        'warning',
      );
    }
  }
}
