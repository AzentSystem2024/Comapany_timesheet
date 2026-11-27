import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-shell-header',
  template: '<app-header [menuToggleEnabled]="menuToggleEnabled" [title]="title" (menuToggle)="menuToggle.emit($event)"></app-header>' })
export class HeaderComponent {
  @Input() menuToggleEnabled = false;
  @Input() title = '';
  @Output() menuToggle = new EventEmitter<boolean>();
}
