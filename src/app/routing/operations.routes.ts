import { Routes } from '@angular/router';
import { routePermission } from '../core/navigation/route-permission.data';

export const OPERATIONS_ROUTES: Routes = [
  { path: 'timesheets', redirectTo: '/timesheet', pathMatch: 'full', data: routePermission('timesheet') },
  { path: 'user-log', redirectTo: '/user-log', pathMatch: 'full', data: routePermission('user-log') },
  { path: 'calendar', redirectTo: '/calendar', pathMatch: 'full', data: routePermission('calendar') },
];
