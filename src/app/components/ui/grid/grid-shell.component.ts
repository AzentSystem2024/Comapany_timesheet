import { Component, Input, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({ selector: 'app-grid-shell', template: '<section class="ui-grid-shell"><div class="ui-grid-shell__header"><div class="ui-grid-shell__title" *ngIf="title">{{ title }}</div><div class="ui-grid-shell__toolbar"><ng-content select="[grid-toolbar]"></ng-content></div></div><div class="ui-grid-shell__body"><ng-content></ng-content></div></section>', styleUrls: ['./grid-shell.component.scss'] })
export class GridShellComponent { @Input() title = ''; }

@NgModule({ imports: [CommonModule], declarations: [GridShellComponent], exports: [GridShellComponent] })
export class GridShellModule {}
