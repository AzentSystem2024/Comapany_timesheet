import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-shell-sidebar',
  template: '<side-navigation-menu [compactMode]="compactMode" [selectedItem]="selectedItem" (selectedItemChanged)="selectedItemChanged.emit($event)" (openMenu)="openMenu.emit($event)"></side-navigation-menu>' })
export class SidebarComponent {
  @Input() compactMode = false;
  @Input() selectedItem = '';
  @Output() selectedItemChanged = new EventEmitter<any>();
  @Output() openMenu = new EventEmitter<any>();
}
