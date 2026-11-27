import { Component, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({ selector: 'app-action-toolbar', template: '<div class="ui-toolbar"><ng-content></ng-content></div>', styleUrls: ['./toolbar.component.scss'] })
export class ActionToolbarComponent {}

@Component({ selector: 'app-filter-toolbar', template: '<div class="ui-filter-toolbar"><ng-content></ng-content></div>', styleUrls: ['./toolbar.component.scss'] })
export class FilterToolbarComponent {}

@NgModule({
  imports: [CommonModule],
  declarations: [ActionToolbarComponent, FilterToolbarComponent],
  exports: [ActionToolbarComponent, FilterToolbarComponent],
})
export class ToolbarModule {}
