import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router } from '@angular/router';
import { AuthService } from './auth.service';

const publicAuthRoutes = new Set([
  'login',
  'reset-password',
  'create-account',
]);

@Injectable({ providedIn: 'root' })
export class AuthGuardService implements CanActivate {
  constructor(
    private router: Router,
    private authService: AuthService,
  ) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const routePath = route.routeConfig?.path || '';
    if (publicAuthRoutes.has(routePath)) return true;

    if (!this.authService.isAuthenticated) {
      void this.router.navigate(['/auth/login']);
      return false;
    }

    return true;
  }
}
