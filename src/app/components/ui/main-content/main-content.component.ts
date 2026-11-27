import { Component, Input } from '@angular/core';


@Component({
  selector: 'app-main-content',
  template: '<section class="main-content" [class.main-content--padded]="padded"><ng-content></ng-content></section>',
  styleUrls: ['./main-content.component.scss'] })
export class MainContentComponent { @Input() padded = false; }
