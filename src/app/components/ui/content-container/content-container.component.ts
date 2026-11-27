import { Component, Input, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({ selector: 'app-content-container', template: '<div class="ui-content-container" [class.ui-content-container--card]="card"><ng-content></ng-content></div>', styleUrls: ['./content-container.component.scss'] })
export class ContentContainerComponent { @Input() card = false; }

@NgModule({ imports: [CommonModule], declarations: [ContentContainerComponent], exports: [ContentContainerComponent] })
export class ContentContainerModule {}
