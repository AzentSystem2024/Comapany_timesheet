import { Routes } from '@angular/router';
import { routePermission } from '../core/navigation/route-permission.data';

export const SYSTEM_ROUTES: Routes = [
  { path: 'users', redirectTo: '/user', pathMatch: 'full', data: routePermission('user') },
  { path: 'user-roles', redirectTo: '/user-levels-Master', pathMatch: 'full', data: routePermission('user-levels-Master') },
  { path: 'security-policy', redirectTo: '/security-policy', pathMatch: 'full', data: routePermission('security-policy') },
  { path: 'configuration', redirectTo: '/configuration', pathMatch: 'full', data: routePermission('configuration') },
];
