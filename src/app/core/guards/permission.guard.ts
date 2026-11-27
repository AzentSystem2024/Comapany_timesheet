import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, CanActivateChild, Router, UrlTree } from '@angular/router';
import { AuthorizationService } from '../permissions/authorization.service';

@Injectable({ providedIn: 'root' })
export class PermissionGuard implements CanActivate, CanActivateChild {
  constructor(private readonly authorization: AuthorizationService, private readonly router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean | UrlTree {
    return this.check(route);
  }

  canActivateChild(childRoute: ActivatedRouteSnapshot): boolean | UrlTree {
    return this.check(childRoute);
  }

  private check(route: ActivatedRouteSnapshot): boolean | UrlTree {
    return this.authorization.canActivateRoute(route) || this.router.parseUrl('/timesheet');
  }
}
