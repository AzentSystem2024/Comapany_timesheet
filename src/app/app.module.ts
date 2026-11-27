import { APP_INITIALIZER, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { DxSelectBoxModule } from 'devextreme-angular';
import { AppComponent } from './app.component';
import { SideNavOuterToolbarModule, SingleCardModule } from './layouts';
import {
  AppFooterModule,
  ResetPasswordFormModule,
  CreateAccountFormModule,
  ChangePasswordFormModule,
  LoginFormModule,
} from './components';
import { DxReportDesignerModule } from 'devexpress-reporting-angular';
import { ReportDesignerComponent } from './report-designer/report-designer.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { AuthService, ScreenService, AppInfoService } from './services';
import { UnauthenticatedContentModule } from './layouts/unauthenticated-content/unauthenticated-content';
import { AppRoutingModule } from './app-routing.module';

import { AnalyticsDashboardModule } from './pages/HOME/analytics-dashboard/analytics-dashboard.component';
import { ThemeService } from './services';
import { DxFormModule } from 'devextreme-angular';
import { ReactiveFormsModule } from '@angular/forms';
import { TaskListModule } from 'src/app/components/library/task-list-grid/task-list-grid.component';
import { UserModule } from './pages/MASTER PAGES/user/user.component';
import { TimeSheetModule } from './pages/MASTER PAGES/time-sheet/time-sheet.component';
import { EmployeeMasterModule } from './pages/MASTER PAGES/employee-master/employee-master.component';
import { ProjectsModule } from './pages/MASTER PAGES/projects/projects.component';
import { DesignationModule } from './pages/MASTER PAGES/designation/designation.component';
import { UserNewFormModule } from './pages/POP-UP_PAGES/user-new-form/user-new-form.component';
import { TimeSheetNewFormModule } from './pages/POP-UP_PAGES/time-sheet-new-form/time-sheet-new-form.component';
import { UserEditFormModule } from './pages/POP-UP_PAGES/user-edit-form/user-edit-form.component';
import { TimeSheetEditFormModule } from './pages/POP-UP_PAGES/time-sheet-edit-form/time-sheet-edit-form.component';
import { ResetPasswordModule } from './pages/POP-UP_PAGES/reset-password/reset-password.component';
import { ChangePasswordModule } from './pages/PROFILE PAGES/change-password/change-password.component';
import { RouteReuseStrategy } from '@angular/router';
import { CustomReuseStrategy } from './custom-reuse-strategy';
import { AuthInterceptor } from './services/auth.interceptor';
import { ConfigService } from './services/config.service';
import { TimesheetSummaryModule } from './pages/REPORT PAGES/timesheet-summary/timesheet-summary.component';
import { AttendanceModule } from './pages/REPORT PAGES/attendance/attendance.component';
import { UserLogModule } from './pages/REPORT PAGES/user-log/user-log.component';
import { CalendarModule } from './pages/calendar/calendar.component';
import { SecurityPolicyModule } from './pages/SYSTEM PAGES/security-policy/security-policy.component';
import { ConfigurationModule } from './pages/SYSTEM PAGES/configuration/configuration.component';
import { UiFoundationModule } from './components/ui/ui-foundation.module';
import { SharedModule } from './shared/shared.module';

export function initializeApp(configService: ConfigService) {
  return () => configService.load(); 
}
@NgModule({
  declarations: [AppComponent, ReportDesignerComponent],
  imports: [
    TaskListModule,
    BrowserModule,
    SideNavOuterToolbarModule,
    SingleCardModule,
    AppFooterModule,
    ResetPasswordFormModule,
    CreateAccountFormModule,
    ChangePasswordFormModule,
    LoginFormModule,
    UnauthenticatedContentModule,
    DxSelectBoxModule,
    AnalyticsDashboardModule,
    DxFormModule,
    ReactiveFormsModule,
    AppRoutingModule,
    HttpClientModule,
    UserModule,
    TimeSheetModule,
    EmployeeMasterModule,
    ProjectsModule,
    DesignationModule,
    UserNewFormModule,
    TimeSheetNewFormModule,
    UserEditFormModule,
    TimeSheetEditFormModule,
    ResetPasswordModule,
    ChangePasswordModule,
    TimesheetSummaryModule,
    AttendanceModule,
    UserLogModule,
    CalendarModule,
    SecurityPolicyModule,
    ConfigurationModule,
    UiFoundationModule,
    SharedModule,
    DxReportDesignerModule,
  ],
  providers: [
    AuthService,
    ScreenService,
    AppInfoService,
    ThemeService,
    { provide: RouteReuseStrategy, useClass: CustomReuseStrategy },
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
    ConfigService,
    {
      provide: APP_INITIALIZER,
      useFactory: initializeApp,
      deps: [ConfigService],
      multi: true,
    },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
