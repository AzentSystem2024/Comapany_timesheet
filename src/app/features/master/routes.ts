import { Routes } from '@angular/router';
import { routePermission } from '../../core/navigation/route-permission.data';
import { EmployeeMasterComponent } from './employees/employee-list/employee-master.component';
import { ProjectsComponent } from './projects/project-list/projects.component';
import { DesignationComponent } from './designations/designation-list/designation.component';

export const MASTER_ROUTES: Routes = [
  { path: 'employees', component: EmployeeMasterComponent, data: routePermission('employee-master') },
  { path: 'projects', component: ProjectsComponent, data: routePermission('projects') },
  { path: 'designations', component: DesignationComponent, data: routePermission('designation') },
];
