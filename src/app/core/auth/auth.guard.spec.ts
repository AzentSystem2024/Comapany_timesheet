import { Router } from '@angular/router';
import { AuthGuardService } from './auth.guard';

describe('AuthGuardService', () => {
  let guard: AuthGuardService;
  let router: jasmine.SpyObj<Router>;
  let authService: { isAuthenticated: boolean };

  beforeEach(() => {
    router = jasmine.createSpyObj<Router>('Router', ['navigate']);
    authService = { isAuthenticated: false };
    guard = new AuthGuardService(router, authService as any);
  });

  it('does not allow the removed client-side OTP route without a session', () => {
    const route = { routeConfig: { path: 'two-step-verification' } } as any;

    expect(guard.canActivate(route)).toBeFalse();
    expect(router.navigate).toHaveBeenCalledWith(['/auth/login']);
  });

  it('redirects protected routes to login when unauthenticated', () => {
    const route = { routeConfig: { path: 'timesheet' } } as any;

    expect(guard.canActivate(route)).toBeFalse();
    expect(router.navigate).toHaveBeenCalledWith(['/auth/login']);
  });

  it('allows protected routes for an authenticated session', () => {
    authService.isAuthenticated = true;
    const route = { routeConfig: { path: 'timesheet' } } as any;

    expect(guard.canActivate(route)).toBeTrue();
    expect(router.navigate).not.toHaveBeenCalled();
  });
});
