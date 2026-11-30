import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import {
  LoginFormComponent,
  ResetPasswordFormComponent,
  CreateAccountFormComponent,
} from './shared';
import { AuthGuardService } from './core/auth/auth.guard';
import {
  SideNavOuterToolbarComponent,
  UnauthenticatedContentComponent,
} from './layouts';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'auth/login',
    pathMatch: 'full',
  },
  {
    path: 'auth',
    component: UnauthenticatedContentComponent,
    children: [
      {
        path: 'login',
        component: LoginFormComponent,
        canActivate: [AuthGuardService],
      },
      {
        path: 'reset-password',
        component: ResetPasswordFormComponent,
        canActivate: [AuthGuardService],
      },
      {
        path: 'create-account',
        component: CreateAccountFormComponent,
        canActivate: [AuthGuardService],
      },
      {
        path: '**',
        redirectTo: 'login',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '',
    component: SideNavOuterToolbarComponent,
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./features/master/master.module').then((module) => module.MasterModule),
      },
      {
        path: '',
        loadChildren: () =>
          import('./features/operations/operations.module').then((module) => module.OperationsModule),
      },
      {
        path: '',
        loadChildren: () =>
          import('./features/reports/reports.module').then((module) => module.ReportsModule),
      },
      {
        path: '',
        loadChildren: () =>
          import('./features/system/system.module').then((module) => module.SystemModule),
      },
      {
        path: '**',
        redirectTo: 'employee-master',
        pathMatch: 'full',
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true })],
  exports: [RouterModule],
  declarations: [],
})
export class AppRoutingModule {}
