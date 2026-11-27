import { Routes } from '@angular/router';
import { routePermission } from '../../core/navigation/route-permission.data';
import { TimesheetSummaryComponent } from '../../pages/REPORT PAGES/timesheet-summary/timesheet-summary.component';
import { AttendanceComponent } from '../../pages/REPORT PAGES/attendance/attendance.component';

export const REPORTS_ROUTES: Routes = [
  { path: 'timesheet-summary', component: TimesheetSummaryComponent, data: routePermission('timesheet-summary') },
  { path: 'attendance-summary', component: AttendanceComponent, data: routePermission('attendance') },
  { path: 'designer', loadChildren: () => import('./report-designer.module').then((m) => m.ReportDesignerFeatureModule), data: routePermission('report-designer') },
  { path: 'viewer/:reportName', loadComponent: () => import('../../pages/viewer/viewer.component').then((m) => m.ViewerComponent), data: routePermission('report-viewer') },
  { path: 'dashboard', loadComponent: () => import('../../pages/dashboard/dashboard.component').then((m) => m.DashboardComponent), data: routePermission('report-dashboard') },
];
