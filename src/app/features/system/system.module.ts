import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { UserModule } from '../../pages/MASTER PAGES/user/user.component';
import { UserLevelMasterModule } from '../../pages/MASTER PAGES/user-role-master/user-role-master.component';
import { SecurityPolicyModule } from '../../pages/SYSTEM PAGES/security-policy/security-policy.component';
import { ConfigurationModule } from '../../pages/SYSTEM PAGES/configuration/configuration.component';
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
