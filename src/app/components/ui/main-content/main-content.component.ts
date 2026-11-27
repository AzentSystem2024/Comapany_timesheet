import { Component, Input, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-main-content',
  template: '<section class="main-content" [class.main-content--padded]="padded"><ng-content></ng-content></section>',
  styleUrls: ['./main-content.component.scss'],
})
export class MainContentComponent { @Input() padded = false; }

@NgModule({
  imports: [CommonModule],
  declarations: [MainContentComponent],
  exports: [MainContentComponent],
})
export class MainContentModule {}
