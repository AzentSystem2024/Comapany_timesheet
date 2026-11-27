import { Routes } from '@angular/router';
import { routePermission } from '../core/navigation/route-permission.data';

export const REPORTS_ROUTES: Routes = [
  { path: 'timesheet-summary', redirectTo: '/timesheet-summary', pathMatch: 'full', data: routePermission('timesheet-summary') },
  { path: 'attendance-summary', redirectTo: '/attendance', pathMatch: 'full', data: routePermission('attendance') },
  { path: 'designer', redirectTo: '/report-designer', pathMatch: 'full', data: routePermission('report-designer') },
  { path: 'viewer/:reportName', redirectTo: '/report-viewer/:reportName', pathMatch: 'full', data: routePermission('report-viewer') },
  { path: 'dashboard', redirectTo: '/report-dashboard', pathMatch: 'full', data: routePermission('report-dashboard') },
];
