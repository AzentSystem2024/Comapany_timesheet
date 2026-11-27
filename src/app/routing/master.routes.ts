import { Routes } from '@angular/router';
import { routePermission } from '../core/navigation/route-permission.data';

export const MASTER_ROUTES: Routes = [
  { path: 'employees', redirectTo: '/employee-master', pathMatch: 'full', data: routePermission('employee-master') },
  { path: 'projects', redirectTo: '/projects', pathMatch: 'full', data: routePermission('projects') },
  { path: 'designations', redirectTo: '/designation', pathMatch: 'full', data: routePermission('designation') },
];
