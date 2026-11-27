import { Component, EventEmitter, Input, NgModule, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppHeaderModule } from 'src/app/components/library/app-header/app-header.component';

@Component({
  selector: 'app-shell-header',
  template: '<app-header [menuToggleEnabled]="menuToggleEnabled" [title]="title" (menuToggle)="menuToggle.emit($event)"></app-header>',
})
export class HeaderComponent {
  @Input() menuToggleEnabled = false;
  @Input() title = '';
  @Output() menuToggle = new EventEmitter<boolean>();
}

@NgModule({
  imports: [CommonModule, AppHeaderModule],
  declarations: [HeaderComponent],
  exports: [HeaderComponent],
})
export class HeaderModule {}
