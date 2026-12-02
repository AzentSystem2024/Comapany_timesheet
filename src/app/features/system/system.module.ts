import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import {
  DxButtonModule,
  DxCheckBoxModule,
  DxFormModule,
  DxLoadPanelModule,
  DxNumberBoxModule,
  DxRadioGroupModule,
  DxSelectBoxModule,
  DxSwitchModule,
  DxTemplateModule,
} from 'devextreme-angular';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
import { SecurityPolicyComponent } from './security-policy/security-policy.component';
import { ConfigurationComponent } from './configuration/configuration.component';
import { SystemRoutingModule } from './system-routing.module';

@NgModule({
  declarations: [SecurityPolicyComponent, ConfigurationComponent],
  imports: [
    CommonModule,
    DxButtonModule,
    DxCheckBoxModule,
    DxFormModule,
    DxLoadPanelModule,
    DxNumberBoxModule,
    DxRadioGroupModule,
    DxSelectBoxModule,
    DxSwitchModule,
    DxTemplateModule,
    DxTextBoxModule,
    SystemRoutingModule,
  ],
  exports: [SecurityPolicyComponent, ConfigurationComponent],
})
export class SystemModule {}
