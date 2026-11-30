import { CommonModule } from '@angular/common';
import { HttpClientModule, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import {
  DxButtonModule,
  DxDataGridModule,
  DxDropDownButtonModule,
  DxFormModule,
  DxListModule,
  DxLoadIndicatorModule,
  DxLoadPanelModule,
  DxPopupModule,
  DxSelectBoxModule,
  DxTabPanelModule,
  DxTextBoxModule,
  DxToolbarModule,
  DxValidationGroupModule,
  DxValidatorModule,
} from 'devextreme-angular';
import { DxScrollViewModule } from 'devextreme-angular/ui/scroll-view';
import { DxTreeViewModule } from 'devextreme-angular/ui/tree-view';
import { AppFooterComponent } from './library/app-footer/app-footer.component';
import { CardAuthComponent } from './library/card-auth/card-auth.component';
import { ChangePasswordFormComponent } from './library/change-password-form/change-password-form.component';
import { CreateAccountFormComponent } from './library/create-account-form/create-account-form.component';
import { LoginFormComponent } from './library/login-form/login-form.component';
import { LoginOauthComponent } from './library/login-oauth/login-oauth.component';
import { ResetPasswordFormComponent } from './library/reset-password-form/reset-password-form.component';
import { SideNavigationMenuComponent } from './library/side-navigation-menu/side-navigation-menu.component';
import { StatusIndicatorComponent } from './library/status-indicator/status-indicator.component';
import { ThemeSwitcherComponent } from './library/theme-switcher/theme-switcher.component';
import { TwoStepVerificationComponent } from './library/two-step-verification/two-step-verification.component';
import { UserMenuSectionComponent } from './library/user-menu-section/user-menu-section.component';
import { UserPanelComponent } from './library/user-panel/user-panel.component';
import { FormPopupComponent } from './utils/form-popup/form-popup.component';
import { FormTextboxComponent } from './utils/form-textbox/form-textbox.component';
import { TaskListGridComponent } from './library/task-list-grid/task-list-grid.component';
import { ApplyPipeModule } from '../pipes/apply.pipe';

@NgModule({
  declarations: [
    AppFooterComponent,
    CardAuthComponent,
    ChangePasswordFormComponent,
    CreateAccountFormComponent,
    FormPopupComponent,
    FormTextboxComponent,
    LoginFormComponent,
    LoginOauthComponent,
    ResetPasswordFormComponent,
    SideNavigationMenuComponent,
    StatusIndicatorComponent,
    TaskListGridComponent,
    ThemeSwitcherComponent,
    TwoStepVerificationComponent,
    UserMenuSectionComponent,
    UserPanelComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    RouterModule,
    ApplyPipeModule,
    DxButtonModule,
    DxDataGridModule,
    DxDropDownButtonModule,
    DxFormModule,
    DxListModule,
    DxLoadIndicatorModule,
    DxLoadPanelModule,
    DxPopupModule,
    DxScrollViewModule,
    DxSelectBoxModule,
    DxTabPanelModule,
    DxTextBoxModule,
    DxToolbarModule,
    DxTreeViewModule,
    DxValidationGroupModule,
    DxValidatorModule,
  ],
  exports: [
    AppFooterComponent,
    CardAuthComponent,
    ChangePasswordFormComponent,
    CreateAccountFormComponent,
    FormPopupComponent,
    FormTextboxComponent,
    LoginFormComponent,
    LoginOauthComponent,
    ResetPasswordFormComponent,
    SideNavigationMenuComponent,
    StatusIndicatorComponent,
    TaskListGridComponent,
    ThemeSwitcherComponent,
    TwoStepVerificationComponent,
    UserMenuSectionComponent,
    UserPanelComponent,
  ],
  providers: [provideHttpClient(withInterceptorsFromDi())],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class SharedModule {}
