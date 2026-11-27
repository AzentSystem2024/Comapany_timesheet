import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { EmployeeMasterModule } from './employees/employee-master/employee-master.component';
import { ProjectsModule } from './projects/projects/projects.component';
import { DesignationModule } from './designations/designation/designation.component';
import { MASTER_ROUTES } from './routes';

@NgModule({
  imports: [CommonModule, RouterModule.forChild(MASTER_ROUTES), EmployeeMasterModule, ProjectsModule, DesignationModule],
})
export class MasterFeatureModule {}
