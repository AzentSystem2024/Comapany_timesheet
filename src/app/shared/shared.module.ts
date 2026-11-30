import { CommonModule } from '@angular/common';
import { HttpClientModule, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import {
  DxButtonModule,
  DxDropDownButtonModule,
  DxFormModule,
  DxListModule,
  DxLoadIndicatorModule,
  DxLoadPanelModule,
  DxPopupModule,
  DxTextBoxModule,
  DxValidationGroupModule,
  DxValidatorModule,
} from 'devextreme-angular';
import { AppFooterComponent } from './library/app-footer/app-footer.component';
import { CardAuthComponent } from './library/card-auth/card-auth.component';
import { CreateAccountFormComponent } from './library/create-account-form/create-account-form.component';
import { LoginFormComponent } from './library/login-form/login-form.component';
import { LoginOauthComponent } from './library/login-oauth/login-oauth.component';
import { ResetPasswordFormComponent } from './library/reset-password-form/reset-password-form.component';
import { StatusIndicatorComponent } from './library/status-indicator/status-indicator.component';
import { ThemeSwitcherComponent } from './library/theme-switcher/theme-switcher.component';
import { UserMenuSectionComponent } from './library/user-menu-section/user-menu-section.component';
import { UserPanelComponent } from './library/user-panel/user-panel.component';
import { FormPopupComponent } from './utils/form-popup/form-popup.component';
import { FormTextboxComponent } from './utils/form-textbox/form-textbox.component';
import { ApplyPipeModule } from '../pipes/apply.pipe';

@NgModule({
  declarations: [
    AppFooterComponent,
    CardAuthComponent,
    CreateAccountFormComponent,
    FormPopupComponent,
    FormTextboxComponent,
    LoginFormComponent,
    LoginOauthComponent,
    ResetPasswordFormComponent,
    StatusIndicatorComponent,
    ThemeSwitcherComponent,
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
    DxDropDownButtonModule,
    DxFormModule,
    DxListModule,
    DxLoadIndicatorModule,
    DxLoadPanelModule,
    DxPopupModule,
    DxTextBoxModule,
    DxValidationGroupModule,
    DxValidatorModule,
  ],
  exports: [
    AppFooterComponent,
    CardAuthComponent,
    CreateAccountFormComponent,
    FormPopupComponent,
    FormTextboxComponent,
    LoginFormComponent,
    LoginOauthComponent,
    ResetPasswordFormComponent,
    StatusIndicatorComponent,
    ThemeSwitcherComponent,
    UserMenuSectionComponent,
    UserPanelComponent,
  ],
  providers: [provideHttpClient(withInterceptorsFromDi())],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class SharedModule {}
