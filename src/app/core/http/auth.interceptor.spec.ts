import {
  HttpErrorResponse,
  HttpHandler,
  HttpRequest,
  HttpResponse,
} from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { AuthInterceptor } from './auth.interceptor';

describe('AuthInterceptor', () => {
  let interceptor: AuthInterceptor;
  let authService: { isAuthenticated: boolean; clearSession: jasmine.Spy };
  let config: { apiBaseUrl: string };
  let inactivityService: { setApiInProgress: jasmine.Spy };
  let router: { url: string; navigate: jasmine.Spy };

  beforeEach(() => {
    sessionStorage.clear();
    authService = { isAuthenticated: true, clearSession: jasmine.createSpy('clearSession') };
    config = { apiBaseUrl: 'https://api.example.test/api/' };
    inactivityService = { setApiInProgress: jasmine.createSpy('setApiInProgress') };
    router = { url: '/timesheet', navigate: jasmine.createSpy('navigate') };
    interceptor = new AuthInterceptor(
      authService as any,
      config as any,
      inactivityService as any,
      router as any,
    );
  });

  afterEach(() => sessionStorage.clear());

  it('attaches the session token only to requests for the configured API origin', (done) => {
    sessionStorage.setItem('AuthToken', 'session-token');
    let apiRequest: HttpRequest<unknown> | undefined;
    const handler = {
      handle: (request: HttpRequest<unknown>) => {
        apiRequest = request;
        return of(new HttpResponse({ status: 200 }));
      },
    } as HttpHandler;

    interceptor.intercept(
      new HttpRequest('GET', 'https://api.example.test/api/Employee/list'),
      handler,
    ).subscribe(() => {
      expect(apiRequest?.headers.get('Authorization')).toBe('Bearer session-token');
      done();
    });
  });

  it('does not attach the session token to requests outside the configured API origin', (done) => {
    sessionStorage.setItem('AuthToken', 'session-token');
    let externalRequest: HttpRequest<unknown> | undefined;
    const handler = {
      handle: (request: HttpRequest<unknown>) => {
        externalRequest = request;
        return of(new HttpResponse({ status: 200 }));
      },
    } as HttpHandler;

    interceptor.intercept(new HttpRequest('GET', 'https://cdn.example.test/assets/data'), handler)
      .subscribe(() => {
        expect(externalRequest?.headers.has('Authorization')).toBeFalse();
        done();
      });
  });

  it('preserves an explicit Authorization header supplied for a temporary-token flow', (done) => {
    sessionStorage.setItem('AuthToken', 'session-token');
    let requestWithExplicitHeader: HttpRequest<unknown> | undefined;
    const handler = {
      handle: (request: HttpRequest<unknown>) => {
        requestWithExplicitHeader = request;
        return of(new HttpResponse({ status: 200 }));
      },
    } as HttpHandler;
    const request = new HttpRequest('GET', 'https://api.example.test/api/Employee/setup-2fa');
    const explicitRequest = request.clone({ setHeaders: { Authorization: 'Bearer temp-token' } });

    interceptor.intercept(explicitRequest, handler).subscribe(() => {
      expect(requestWithExplicitHeader?.headers.get('Authorization')).toBe('Bearer temp-token');
      done();
    });
  });

  it('clears the session and redirects to login after an API 401', (done) => {
    const handler = {
      handle: () => throwError(() => new HttpErrorResponse({ status: 401 })),
    } as HttpHandler;

    interceptor.intercept(
      new HttpRequest('GET', 'https://api.example.test/api/Employee/list'),
      handler,
    ).subscribe({
      error: () => {
        expect(authService.clearSession).toHaveBeenCalled();
        expect(router.navigate).toHaveBeenCalledWith(['/auth/login']);
        expect(inactivityService.setApiInProgress).toHaveBeenCalledWith(false);
        done();
      },
    });
  });

  it('preserves the session on an API 403 and propagates the error', (done) => {
    const handler = {
      handle: () => throwError(() => new HttpErrorResponse({ status: 403 })),
    } as HttpHandler;

    interceptor.intercept(
      new HttpRequest('GET', 'https://api.example.test/api/Employee/list'),
      handler,
    ).subscribe({
      error: (error: HttpErrorResponse) => {
        expect(error.status).toBe(403);
        expect(authService.clearSession).not.toHaveBeenCalled();
        expect(router.navigate).not.toHaveBeenCalled();
        expect(inactivityService.setApiInProgress).toHaveBeenCalledWith(false);
        done();
      },
    });
  });
});
