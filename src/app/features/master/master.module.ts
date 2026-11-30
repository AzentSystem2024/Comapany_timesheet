import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { MasterRoutingModule } from './master-routing.module';
import {
  DxButtonModule,
  DxCheckBoxModule,
  DxDataGridModule,
  DxDateBoxModule,
  DxDropDownButtonModule,
  DxLookupModule,
  DxNumberBoxModule,
  DxPopupModule,
  DxSelectBoxModule,
  DxSwitchModule,
  DxTextAreaModule,
  DxTextBoxModule,
  DxValidationGroupModule,
  DxValidatorModule,
} from 'devextreme-angular';
import { SharedModule } from '../../shared/shared.module';
import { DesignationEditComponent } from './designation/designation-edit/designation-edit.component';
import { DesignationNewFormComponent } from './designation/designation-new-form/designation-new-form.component';
import { DesignationComponent } from './designation/designation-list/designation.component';
import { EmployeemasterEditComponent } from './employee/employeemaster-edit/employeemaster-edit.component';
import { EmployeeMasterComponent } from './employee/employee-master/employee-master.component';
import { NewEmployeemasterComponent } from './employee/new-employeemaster/new-employeemaster.component';
import { ProjectEditComponent } from './project/project-edit/project-edit.component';
import { ProjectNewFormComponent } from './project/project-new-form/project-new-form.component';
import { ProjectsComponent } from './project/project-list/projects.component';

@NgModule({
  declarations: [
    EmployeeMasterComponent,
    NewEmployeemasterComponent,
    EmployeemasterEditComponent,
    ProjectsComponent,
    ProjectNewFormComponent,
    ProjectEditComponent,
    DesignationComponent,
    DesignationNewFormComponent,
    DesignationEditComponent,
  ],
  imports: [
    CommonModule,
    DxButtonModule,
    DxCheckBoxModule,
    DxDataGridModule,
    DxDateBoxModule,
    DxDropDownButtonModule,
    DxLookupModule,
    DxNumberBoxModule,
    DxPopupModule,
    DxSelectBoxModule,
    DxSwitchModule,
    DxTextAreaModule,
    DxTextBoxModule,
    DxValidationGroupModule,
    DxValidatorModule,
    MasterRoutingModule,
    SharedModule,
  ],
  exports: [EmployeeMasterComponent, ProjectsComponent, DesignationComponent],
})
export class MasterModule {}
