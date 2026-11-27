import { Routes } from '@angular/router';
import { routePermission } from '../../core/navigation/route-permission.data';
import { EmployeeMasterComponent } from '../../pages/MASTER PAGES/employee-master/employee-master.component';
import { ProjectsComponent } from '../../pages/MASTER PAGES/projects/projects.component';
import { DesignationComponent } from '../../pages/MASTER PAGES/designation/designation.component';

export const MASTER_ROUTES: Routes = [
  { path: 'employees', component: EmployeeMasterComponent, data: routePermission('employee-master') },
  { path: 'projects', component: ProjectsComponent, data: routePermission('projects') },
  { path: 'designations', component: DesignationComponent, data: routePermission('designation') },
];
