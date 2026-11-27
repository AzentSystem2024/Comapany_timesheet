import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { UserModule } from './users/user/user.component';
import { UserLevelMasterModule } from './user-roles/user-role-master/user-role-master.component';
import { SecurityPolicyModule } from './security-policy/security-policy/security-policy.component';
import { ConfigurationModule } from './configuration/configuration/configuration.component';
import { SYSTEM_ROUTES } from './routes';

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(SYSTEM_ROUTES),
    UserModule,
    UserLevelMasterModule,
    SecurityPolicyModule,
    ConfigurationModule,
  ],
})
export class SystemFeatureModule {}
