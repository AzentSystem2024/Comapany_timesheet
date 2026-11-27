import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { DevExtremeModule, DxButtonModule, DxCheckBoxModule, DxDataGridModule, DxDateBoxModule, DxDropDownButtonModule, DxFileUploaderModule, DxListModule, DxLookupModule, DxNumberBoxModule, DxPopupModule, DxRadioGroupModule, DxSelectBoxModule, DxSwitchModule, DxTextBoxModule, DxTreeViewModule, DxValidationGroupModule, DxValidatorModule } from 'devextreme-angular';
import { LibraryModule } from 'src/app/components/library/library.module';
import { UtilsModule } from 'src/app/components/utils/utils.module';
import { UserComponent } from './users/user/user.component';
import { UserNewFormComponent } from './users/user-new-form/user-new-form.component';
import { UserEditFormComponent } from './users/user-edit-form/user-edit-form.component';
import { UserLevelMasterComponent } from './user-roles/user-role-master/user-role-master.component';
import { UserLevelNewFormComponent } from './user-roles/user-level-new-form/user-level-new-form.component';
import { SecurityPolicyComponent } from './security-policy/security-policy/security-policy.component';
import { ConfigurationComponent } from './configuration/configuration/configuration.component';
import { ResetPasswordComponent } from '../auth/reset-password/reset-password.component';
import { AuthFeatureModule } from '../auth/auth.module';
import { SYSTEM_ROUTES } from './routes';

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(SYSTEM_ROUTES),
    ReactiveFormsModule, LibraryModule, UtilsModule,
    DevExtremeModule, DxButtonModule, DxCheckBoxModule, DxDataGridModule, DxDateBoxModule, DxDropDownButtonModule, DxFileUploaderModule, DxListModule,
    DxLookupModule, DxNumberBoxModule, DxPopupModule, DxRadioGroupModule, DxSelectBoxModule,
    DxSwitchModule, DxTextBoxModule, DxTreeViewModule, DxValidationGroupModule,
    DxValidatorModule, AuthFeatureModule,
  ],
  declarations: [UserComponent, UserNewFormComponent, UserEditFormComponent, UserLevelMasterComponent, UserLevelNewFormComponent, SecurityPolicyComponent, ConfigurationComponent],
})
export class SystemFeatureModule {}
