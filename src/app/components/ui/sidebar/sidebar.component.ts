import { Component, EventEmitter, Input, NgModule, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SideNavigationMenuModule } from 'src/app/components/library/side-navigation-menu/side-navigation-menu.component';

@Component({
  selector: 'app-shell-sidebar',
  template: '<side-navigation-menu [compactMode]="compactMode" [selectedItem]="selectedItem" (selectedItemChanged)="selectedItemChanged.emit($event)" (openMenu)="openMenu.emit($event)"></side-navigation-menu>',
})
export class SidebarComponent {
  @Input() compactMode = false;
  @Input() selectedItem = '';
  @Output() selectedItemChanged = new EventEmitter<any>();
  @Output() openMenu = new EventEmitter<any>();
}

@NgModule({
  imports: [CommonModule, SideNavigationMenuModule],
  declarations: [SidebarComponent],
  exports: [SidebarComponent],
})
export class SidebarModule {}
