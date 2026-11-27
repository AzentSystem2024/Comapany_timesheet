import { Routes } from '@angular/router';
import { routePermission } from '../../core/navigation/route-permission.data';
import { UserComponent } from '../../pages/MASTER PAGES/user/user.component';
import { UserLevelMasterComponent } from '../../pages/MASTER PAGES/user-role-master/user-role-master.component';
import { SecurityPolicyComponent } from '../../pages/SYSTEM PAGES/security-policy/security-policy.component';
import { ConfigurationComponent } from '../../pages/SYSTEM PAGES/configuration/configuration.component';

export const SYSTEM_ROUTES: Routes = [
  { path: 'users', component: UserComponent, data: routePermission('user') },
  { path: 'user-roles', component: UserLevelMasterComponent, data: routePermission('user-levels-Master') },
  { path: 'security-policy', component: SecurityPolicyComponent, data: routePermission('security-policy') },
  { path: 'configuration', component: ConfigurationComponent, data: routePermission('configuration') },
];
