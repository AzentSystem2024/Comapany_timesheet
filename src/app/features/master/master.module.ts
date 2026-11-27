import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { DevExtremeModule, DxButtonModule, DxDataGridModule, DxDateBoxModule, DxDropDownButtonModule, DxLookupModule, DxNumberBoxModule, DxPopupModule, DxSelectBoxModule, DxTextBoxModule, DxValidationGroupModule, DxValidatorModule } from 'devextreme-angular';
import { LibraryModule } from 'src/app/components/library/library.module';
import { UtilsModule } from 'src/app/components/utils/utils.module';
import { EmployeeMasterComponent } from './employees/employee-list/employee-master.component';
import { NewEmployeemasterComponent } from './employees/new-employeemaster/new-employeemaster.component';
import { EmployeemasterEditComponent } from './employees/employeemaster-edit/employeemaster-edit.component';
import { ProjectsComponent } from './projects/project-list/projects.component';
import { ProjectNewFormComponent } from './projects/project-new-form/project-new-form.component';
import { ProjectEditComponent } from './projects/project-edit/project-edit.component';
import { DesignationComponent } from './designations/designation-list/designation.component';
import { DesignationNewFormComponent } from './designations/designation-new-form/designation-new-form.component';
import { DesignationEditComponent } from './designations/designation-edit/designation-edit.component';
import { MASTER_ROUTES } from './routes';

@NgModule({
  declarations: [EmployeeMasterComponent, NewEmployeemasterComponent, EmployeemasterEditComponent, ProjectsComponent, ProjectNewFormComponent, ProjectEditComponent, DesignationComponent, DesignationNewFormComponent, DesignationEditComponent],
  imports: [CommonModule, RouterModule.forChild(MASTER_ROUTES), ReactiveFormsModule, LibraryModule, UtilsModule, DevExtremeModule, DxButtonModule, DxDataGridModule, DxDateBoxModule, DxDropDownButtonModule, DxLookupModule, DxNumberBoxModule, DxPopupModule, DxSelectBoxModule, DxTextBoxModule, DxValidationGroupModule, DxValidatorModule],
})
export class MasterFeatureModule {}
