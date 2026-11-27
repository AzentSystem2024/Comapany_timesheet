import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LibraryModule } from 'src/app/components/library/library.module';
import { DxButtonModule, DxPopupModule, DxTextBoxModule, DxTooltipModule, DxValidatorModule } from 'devextreme-angular';
import { CardAuthComponent } from 'src/app/components/library/card-auth/card-auth.component';
import { AppSignInComponent } from './sign-in-form/sign-in-form.component';
import { AppSignUpComponent } from './sign-up-form/sign-up-form.component';
import { AppResetPasswordComponent } from './reset-password-form/reset-password-form.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';

@NgModule({
  declarations: [AppSignInComponent, AppSignUpComponent, AppResetPasswordComponent, ResetPasswordComponent],
  imports: [CommonModule, RouterModule, LibraryModule, DxButtonModule, DxPopupModule, DxTextBoxModule, DxTooltipModule, DxValidatorModule],
  exports: [AppSignInComponent, AppSignUpComponent, AppResetPasswordComponent, ResetPasswordComponent, CardAuthComponent],
})
export class AuthFeatureModule {}
