import { Routes } from '@angular/router';
export const SYSTEM_ROUTES: Routes = [
  { path: 'users', redirectTo: '../user', pathMatch: 'full' },
  { path: 'user-roles', redirectTo: '../user-levels-Master', pathMatch: 'full' },
  { path: 'security-policy', redirectTo: '../security-policy', pathMatch: 'full' },
  { path: 'configuration', redirectTo: '../configuration', pathMatch: 'full' },
];
