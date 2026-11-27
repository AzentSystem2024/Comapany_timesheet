import { Component, Input, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({ selector: 'app-ui-state', template: '<div class="ui-state" [attr.data-state]="state" role="status"><div class="ui-state__title">{{ title }}</div><div *ngIf="message" class="ui-state__message">{{ message }}</div><ng-content></ng-content></div>', styleUrls: ['./ui-state.component.scss'] })
export class UiStateComponent { @Input() state: 'loading' | 'empty' | 'error' = 'empty'; @Input() title = ''; @Input() message = ''; }

@NgModule({ imports: [CommonModule], declarations: [UiStateComponent], exports: [UiStateComponent] })
export class UiStateModule {}
