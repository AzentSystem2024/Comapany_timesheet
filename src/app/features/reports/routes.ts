import { Routes } from '@angular/router';
export const REPORTS_ROUTES: Routes = [
  { path: 'timesheet-summary', redirectTo: '../timesheet-summary', pathMatch: 'full' },
  { path: 'attendance-summary', redirectTo: '../attendance', pathMatch: 'full' },
  { path: 'designer', redirectTo: '../report-designer', pathMatch: 'full' },
  { path: 'viewer/:reportName', redirectTo: '../report-viewer/:reportName', pathMatch: 'full' },
  { path: 'dashboard', redirectTo: '../report-dashboard', pathMatch: 'full' },
];
