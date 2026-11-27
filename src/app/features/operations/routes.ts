import { Routes } from '@angular/router';
export const OPERATIONS_ROUTES: Routes = [
  { path: 'timesheets', redirectTo: '../timesheet', pathMatch: 'full' },
  { path: 'user-log', redirectTo: '../user-log', pathMatch: 'full' },
  { path: 'calendar', redirectTo: '../calendar', pathMatch: 'full' },
];
