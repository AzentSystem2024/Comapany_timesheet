import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import {
  DxButtonModule,
  DxCheckBoxModule,
  DxFormModule,
  DxLoadPanelModule,
  DxNumberBoxModule,
  DxRadioGroupModule,
  DxSwitchModule,
  DxTemplateModule,
} from 'devextreme-angular';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
import { SecurityPolicyComponent } from './security-policy/security-policy.component';

@NgModule({
  declarations: [SecurityPolicyComponent],
  imports: [
    CommonModule,
    DxButtonModule,
    DxCheckBoxModule,
    DxFormModule,
    DxLoadPanelModule,
    DxNumberBoxModule,
    DxRadioGroupModule,
    DxSwitchModule,
    DxTemplateModule,
    DxTextBoxModule,
  ],
  exports: [SecurityPolicyComponent],
})
export class SystemModule {}
