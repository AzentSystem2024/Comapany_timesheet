import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuardService } from '../../core/auth/auth.guard';
import { DesignationComponent } from './designation/designation-list/designation.component';
import { EmployeeMasterComponent } from './employee/employee-master/employee-master.component';
import { ProjectsComponent } from './project/project-list/projects.component';

const routes: Routes = [
  { path: 'facility-page', component: EmployeeMasterComponent, canActivate: [AuthGuardService] },
  { path: 'employee-master', component: EmployeeMasterComponent, canActivate: [AuthGuardService] },
  { path: 'projects', component: ProjectsComponent, canActivate: [AuthGuardService] },
  { path: 'designation', component: DesignationComponent, canActivate: [AuthGuardService] },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MasterRoutingModule {}
