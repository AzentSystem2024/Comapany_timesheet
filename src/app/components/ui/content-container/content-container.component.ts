import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({ selector: 'app-content-container', template: '<div class="ui-content-container" [class.ui-content-container--card]="card"><ng-content></ng-content></div>', styleUrls: ['./content-container.component.scss'] })
export class ContentContainerComponent { @Input() card = false; }
