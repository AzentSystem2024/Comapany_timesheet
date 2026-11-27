import { Routes } from '@angular/router';
import { routePermission } from '../../core/navigation/route-permission.data';
import { UserComponent } from './users/user/user.component';
import { UserLevelMasterComponent } from './user-roles/user-role-master/user-role-master.component';
import { SecurityPolicyComponent } from './security-policy/security-policy/security-policy.component';
import { ConfigurationComponent } from './configuration/configuration/configuration.component';

export const SYSTEM_ROUTES: Routes = [
  { path: 'users', component: UserComponent, data: routePermission('user') },
  { path: 'user-roles', component: UserLevelMasterComponent, data: routePermission('user-levels-Master') },
  { path: 'security-policy', component: SecurityPolicyComponent, data: routePermission('security-policy') },
  { path: 'configuration', component: ConfigurationComponent, data: routePermission('configuration') },
];
