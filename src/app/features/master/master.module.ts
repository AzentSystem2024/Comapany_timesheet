import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { EmployeeMasterModule } from '../../pages/MASTER PAGES/employee-master/employee-master.component';
import { ProjectsModule } from '../../pages/MASTER PAGES/projects/projects.component';
import { DesignationModule } from '../../pages/MASTER PAGES/designation/designation.component';
import { MASTER_ROUTES } from './routes';

@NgModule({
  imports: [CommonModule, RouterModule.forChild(MASTER_ROUTES), EmployeeMasterModule, ProjectsModule, DesignationModule],
})
export class MasterFeatureModule {}
