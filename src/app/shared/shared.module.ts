import { NgModule } from '@angular/core';
import { UiFoundationModule } from '../components/ui/ui-foundation.module';
import { HasPermissionDirective } from './directives/has-permission.directive';
import { CanPerformPipe } from './pipes/can-perform.pipe';

@NgModule({
  imports: [UiFoundationModule],
  declarations: [HasPermissionDirective, CanPerformPipe],
  exports: [UiFoundationModule, HasPermissionDirective, CanPerformPipe],
})
export class SharedModule {}
