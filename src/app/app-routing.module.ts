import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { BrowserModule } from '@angular/platform-browser';
import {
  LoginFormComponent,
  ResetPasswordFormComponent,
  CreateAccountFormComponent,
  ChangePasswordFormComponent,
} from './components';
import { AuthGuardService } from './services';
import {
  SideNavOuterToolbarComponent,
  UnauthenticatedContentComponent,
} from './layouts';
import { AppSignInComponent } from './pages/sign-in-form/sign-in-form.component';
import { AppSignUpComponent } from './pages/sign-up-form/sign-up-form.component';
import { AppResetPasswordComponent } from './pages/reset-password-form/reset-password-form.component';
import { ChangePasswordComponent } from './pages/PROFILE PAGES/change-password/change-password.component';
import { TwoStepVerificationComponent } from './components/library/two-step-verification/two-step-verification.component';
import { AboutPageComponent } from './pages/about-page/about-page.component';
import { PermissionGuard } from './core/guards/permission.guard';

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
        path: 'change-password/:recoveryCode',
        component: ChangePasswordFormComponent,
        canActivate: [AuthGuardService],
      },
      {
        path: 'two-step-verification',
        component: TwoStepVerificationComponent,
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
        path: 'master',
        canActivate: [AuthGuardService],
        canActivateChild: [PermissionGuard],
        loadChildren: () => import('./features/master/master.module').then((m) => m.MasterFeatureModule),
      },
      {
        path: 'system',
        canActivate: [AuthGuardService],
        canActivateChild: [PermissionGuard],
        loadChildren: () => import('./features/system/system.module').then((m) => m.SystemFeatureModule),
      },
      {
        path: 'operations',
        canActivate: [AuthGuardService],
        canActivateChild: [PermissionGuard],
        loadChildren: () => import('./features/operations/operations.module').then((m) => m.OperationsFeatureModule),
      },
      {
        path: 'reports',
        canActivate: [AuthGuardService],
        canActivateChild: [PermissionGuard],
        loadChildren: () => import('./features/reports/reports.module').then((m) => m.ReportsFeatureModule),
      },
      {
        path: 'security-policy',
        redirectTo: 'system/security-policy',
        pathMatch: 'full',
      },
      {
        path: 'configuration',
        redirectTo: 'system/configuration',
        pathMatch: 'full',
      },
      {
        path: 'user-levels-Master',
        redirectTo: 'system/user-roles',
        pathMatch: 'full',
      },
      {
        path: 'timesheet',
        redirectTo: 'operations/timesheets',
        pathMatch: 'full',
      },
      {
        path: 'user',
        redirectTo: 'system/users',
        pathMatch: 'full',
      },
      {
        path: 'facility-page',
        redirectTo: 'master/employees',
        pathMatch: 'full',
      },
      {
        path: 'employee-master',
        redirectTo: 'master/employees',
        pathMatch: 'full',
      },
      {
        path: 'projects',
        redirectTo: 'master/projects',
        pathMatch: 'full',
      },
      {
        path: 'designation',
        redirectTo: 'master/designations',
        pathMatch: 'full',
      },
      {
        path: 'change-password',
        component: ChangePasswordComponent,
      },
      {
        path: 'user-log',
        redirectTo: 'operations/user-log',
        pathMatch: 'full',
      },
      {
        path: 'calendar',
        redirectTo: 'operations/calendar',
        pathMatch: 'full',
      },
      {
        path: 'speciality',
        redirectTo: 'projects',
        pathMatch: 'full'
      },
      {
        path: 'clinician-profession',
        redirectTo: 'timesheet',
        pathMatch: 'full'
      },
      {
        path: 'clinician-category',
        redirectTo: 'designation',
        pathMatch: 'full'
      },

      {
        path: 'analytics-dashboard',
        loadChildren: () => import('./features/home/analytics/analytics.module').then((m) => m.AnalyticsFeatureModule),
        canActivate: [AuthGuardService, PermissionGuard],
        data: { permission: { path: 'analytics-dashboard', action: 'view' } },
      },
      {
        path: 'sign-in-form',
        component: AppSignInComponent,
        canActivate: [AuthGuardService],
      },
      {
        path: 'sign-up-form',
        component: AppSignUpComponent,
        canActivate: [AuthGuardService],
      },
      {
        path: 'reset-password-form',
        component: AppResetPasswordComponent,
        canActivate: [AuthGuardService],
      },
      {
        path: 'about',
        component: AboutPageComponent,
        canActivate: [AuthGuardService],
      },
      {
        path: 'timesheet-summary',
        redirectTo: 'reports/timesheet-summary',
        pathMatch: 'full',
      },
      {
        path: 'attendance',
        redirectTo: 'reports/attendance-summary',
        pathMatch: 'full',
      },
      {
        path: 'report-designer',
        redirectTo: 'reports/designer',
        pathMatch: 'full',
      },
      {
        path: 'report-dashboard',
        redirectTo: 'reports/dashboard',
        pathMatch: 'full',
      },
      {
        path: 'report-viewer/:reportName',
        redirectTo: 'reports/viewer/:reportName',
        pathMatch: 'full',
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
  imports: [RouterModule.forRoot(routes, { useHash: true }), BrowserModule],
  providers: [AuthGuardService],
  exports: [RouterModule],
  declarations: [],
})
export class AppRoutingModule {}
