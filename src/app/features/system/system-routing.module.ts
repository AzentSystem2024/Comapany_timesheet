import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuardService } from '../../core/auth/auth.guard';
import { ConfigurationComponent } from './configuration/configuration.component';
import { SecurityPolicyComponent } from './security-policy/security-policy.component';

const routes: Routes = [
  { path: 'security-policy', component: SecurityPolicyComponent, canActivate: [AuthGuardService] },
  { path: 'configuration', component: ConfigurationComponent, canActivate: [AuthGuardService] },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SystemRoutingModule {}
