import { Routes } from '@angular/router';
export const MASTER_ROUTES: Routes = [
  { path: 'employees', redirectTo: '../employee-master', pathMatch: 'full' },
  { path: 'projects', redirectTo: '../projects', pathMatch: 'full' },
  { path: 'designations', redirectTo: '../designation', pathMatch: 'full' },
];
