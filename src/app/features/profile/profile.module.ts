import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { DxButtonModule, DxDataGridModule, DxPopupModule, DxSwitchModule, DxTextBoxModule, DxValidationGroupModule, DxValidatorModule } from 'devextreme-angular';
import { UtilsModule } from 'src/app/components/utils/utils.module';
import { ChangePasswordComponent } from './change-password/change-password.component';

@NgModule({
  declarations: [ChangePasswordComponent],
  imports: [CommonModule, ReactiveFormsModule, UtilsModule, DxButtonModule, DxDataGridModule, DxPopupModule, DxSwitchModule, DxTextBoxModule, DxValidationGroupModule, DxValidatorModule],
  exports: [ChangePasswordComponent],
})
export class ProfileFeatureModule {}
